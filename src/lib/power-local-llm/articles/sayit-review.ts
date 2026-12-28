// SayIt review
// Slug: sayit-review
// Facts read 2026-12-25 from henjicc.com/t/sayit/ (robots.txt allows all), github.com/henjicc/say-it (README, CHANGELOG, LICENSE, UI strings, release v2.2.12, issue 72).
// Not hands-on tested. No founder badge. No privacy policy page found on the site or repository.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://henjicc.com/t/sayit/',
    nugget: {"angle": "free offline voice input that recognises speech and polishes text with local models", "fact": "SayIt is a free GPL-3.0 voice tool for Windows and Apple Silicon Macs that can recognise speech and polish text with downloaded local models.", "sourceUrl": "https://github.com/henjicc/say-it/blob/main/README.en.md", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt Review: Free Offline Voice Input for Windows, Mac",
    seoTitle: "SayIt Review: Free Offline Voice Input for Windows, Mac",
    intro: "SayIt, shown as 说吧! in Chinese, is an open-source desktop voice tool for dictation, voice rewriting, subtitles and meeting transcripts. This review covers what runs on your own computer, what can leave it, what to check before installing and how it compares.",
    metaDescription: "SayIt is free GPL-3.0 voice input for Windows and Apple Silicon Macs that recognises speech and polishes text with local models. Setup and data flow.",
    twitterDescription: "SayIt is free GPL-3.0 voice input for Windows and Apple Silicon Macs that recognises speech and polishes text with local models. Setup and data flow.",
    audience: "People who want free dictation and subtitles that can run offline on Windows or an Apple Silicon Mac.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit review",
    targetKeywords: [
      "sayit review",
      "sayit voice input",
      "offline dictation app",
      "say-it henjicc",
      "local speech to text"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt is a free GPL-3.0 voice tool for Windows and Apple Silicon Macs that can recognise speech and polish text with downloaded local models.** It also connects to online providers. This review rests on the maker’s page and repository, not on hands-on testing.",
    quickAnswerTop: {
      "en": {
        "question": "Does SayIt work offline?",
        "answer": "Yes, according to the README, once you have downloaded a local speech model and, for text polishing, a SayIt-Polish model. Online providers are optional.",
        "bullets": [
          "Free and open source under GPL-3.0.",
          "Windows 10/11 and Apple Silicon Macs with macOS 15.5 or newer.",
          "Release 2.2.12 is dated December 21, 2026."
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
        "label": "Get SayIt",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install SayIt",
        "anchor": "before-you-install"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What SayIt Does",
        "anchor": "what-is"
      },
      {
        "label": "What Stays Local and What Does Not",
        "anchor": "details"
      },
      {
        "label": "SayIt vs. Alternatives",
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
            "text": "SayIt turns speech into text in any app, using local models or online services that you configure."
          },
          {
            "type": "plain-terms",
            "text": "Press a key, talk, and cleaned-up text appears where you type. It can also make subtitles from audio or video."
          }
        ],
        "items": [
          "Free, open source under GPL-3.0.",
          "Local speech recognition and local polish models.",
          "Local polishing is easier with a graphics card.",
          "Screen text can go to a cloud model if you use one.",
          "The Mac build is not notarized by Apple.",
          "No privacy policy was found on the product page or repository."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get SayIt",
        "content": [
          "**Download the installer from the product page or GitHub Releases.** The current release has a Windows x64 setup file, a macOS arm64 DMG and a checksum file."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "Item": "Download",
            "Link": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "Item": "README",
            "Link": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "Item": "Source code",
            "Link": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "Item": "License",
            "Link": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayIt is free. Online providers you connect with your own key bill you directly. Checked December 25, 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install SayIt",
        "content": "**Check the signing, the hardware and the data route before you install.**",
        "items": [
          "What the download buttons do not say: the [README](https://github.com/henjicc/say-it/blob/main/README.en.md) states that the Mac installer is ad-hoc signed and not notarized, so macOS warns on first launch.",
          "Known limit: the README recommends 4 GB of video memory or more for the smallest local polish model, and a [user report](https://github.com/henjicc/say-it/issues/72) from December 2026 describes dictated text being sent before it was complete.",
          "Be careful: PromptQuorum found no privacy policy on the product page or in the repository; local model packs are downloaded from ModelScope.",
          "Alternatives: [Handy](/power-local-llm/handy-review), [OpenWhispr](/power-local-llm/openwhispr-review) or [Amical](/power-local-llm/amical-review).",
          "What this page adds: offline setup, data routes, hardware needs and signing in one place."
        ],
        "note": "Read on December 25, 2026; PromptQuorum has not installed or tested SayIt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "SayIt"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "SayIt": "2.2.12, December 21, 2026"
          },
          {
            "Attribute": "License",
            "SayIt": "GPL-3.0"
          },
          {
            "Attribute": "Platform",
            "SayIt": "Windows 10/11 (64-bit); macOS 15.5+ on Apple Silicon"
          },
          {
            "Attribute": "Runs",
            "SayIt": "Local models or online providers"
          },
          {
            "Attribute": "Real-time transcription",
            "SayIt": "Yes, live bilingual subtitles"
          },
          {
            "Attribute": "CPU-only use",
            "SayIt": "Yes for some speech models, per the maker"
          },
          {
            "Attribute": "Price",
            "SayIt": "Free"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What SayIt Does",
        "content": [
          "**SayIt types dictated text into the active field and removes filler words.** A floating ball appears when you shake the mouse, and selected text can be rewritten by voice.",
          "Local speech models include Qwen3-ASR, Fun-ASR, SenseVoice and Cohere Transcribe 2. The polish models, named SayIt-Polish, come in three sizes.",
          "It also creates SRT or VTT subtitles from audio and video, shows live bilingual subtitles and records meetings with summaries.",
          "Plugins add online services and local models; the README says they run in a sandbox with signature checks."
        ]
      },
      "details": {
        "id": "details",
        "title": "What Stays Local and What Does Not",
        "content": [
          "**With local models, the README says the app works without a network connection.** The points below come from the README and the app’s own interface text; PromptQuorum did not inspect network traffic."
        ],
        "columns": [
          "Setup",
          "What happens (maker)"
        ],
        "rows": [
          {
            "Setup": "Local models",
            "What happens (maker)": "Recognition and polishing run on your computer"
          },
          {
            "Setup": "Online recognition",
            "What happens (maker)": "Audio goes to the provider you set"
          },
          {
            "Setup": "Online model with screen context",
            "What happens (maker)": "Text from the active window is sent with requests"
          },
          {
            "Setup": "Screen questions with a vision model",
            "What happens (maker)": "Screenshots of the current window are sent"
          },
          {
            "Setup": "Protection",
            "What happens (maker)": "Password fields and blocklisted apps are skipped; common sensitive data is redacted by default"
          },
          {
            "Setup": "History option",
            "What happens (maker)": "Can store the full prompt, including on-screen text"
          }
        ],
        "items": [
          "Screen context can be turned off; the app shows a notice when you switch to an online model.",
          "No account or paid tier is described for the app itself.",
          "Check consent and company rules before recording meetings or reading screen text; this is not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt vs. Alternatives",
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
            "App": "SayIt",
            "Pick it when": "You want dictation, subtitles and meeting transcripts in one app",
            "Price": "Free"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want a smaller MIT tool focused on offline dictation",
            "Price": "Free"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Pick it when": "You also need Linux or iPhone support",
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
            "q": "Is SayIt free?",
            "a": "Yes, it is open source under GPL-3.0. Online providers may charge for their own services."
          },
          {
            "q": "Does SayIt run on Linux?",
            "a": "No Linux installer is listed. The releases cover Windows and Apple Silicon Macs."
          },
          {
            "q": "Why does macOS warn about the app?",
            "a": "The README says the installer is not signed with an Apple Developer certificate or notarized. Decide whether you trust the source before allowing it, and verify the published checksum."
          },
          {
            "q": "Who makes SayIt?",
            "a": "The repository and website belong to the developer who publishes as henjicc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SayIt offers a wide set of voice functions with local models, free of charge.",
          "Against it: the Mac build is not notarized, local polishing wants capable hardware, and no privacy policy was found. PromptQuorum has not tested accuracy or speed.",
          "Choose it if you want offline dictation and subtitles on one Windows or Mac machine and accept those points."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SayIt product page](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Changelog](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[License file](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Release 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Interface text on screen data](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72: user report](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt im Check: Gratis-Spracheingabe offline",
    seoTitle: "SayIt im Check: Gratis-Spracheingabe offline",
    intro: "SayIt, auf Chinesisch 说吧!, ist ein quelloffenes Sprachwerkzeug für den Desktop: Diktat, Umschreiben per Stimme, Untertitel und Besprechungsprotokolle. Dieser Beitrag zeigt, was auf Ihrem Rechner läuft, was ihn verlassen kann, worauf Sie vor der Installation achten sollten und wie es sich vergleicht.",
    metaDescription: "SayIt ist eine kostenlose GPL-3.0-Spracheingabe für Windows und Apple-Silicon-Macs, die Sprache erkennt und Text mit lokalen Modellen glättet.",
    twitterDescription: "SayIt ist eine kostenlose GPL-3.0-Spracheingabe für Windows und Apple-Silicon-Macs, die Sprache erkennt und Text mit lokalen Modellen glättet.",
    audience: "Alle, die kostenloses Diktat und Untertitel suchen, die offline auf Windows oder einem Mac mit Apple Silicon laufen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit review",
    targetKeywords: [
      "sayit review",
      "sayit spracheingabe",
      "offline diktiersoftware",
      "say-it henjicc",
      "lokale spracherkennung"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt ist ein kostenloses Sprachwerkzeug unter GPL-3.0 für Windows und Macs mit Apple Silicon, das Sprache mit heruntergeladenen lokalen Modellen erkennen und Text glätten kann.** Es lässt sich auch mit Online-Anbietern verbinden. Grundlage sind Herstellerseite und Repository, keine eigene Erprobung.",
    quickAnswerTop: {
      "de": {
        "question": "Funktioniert SayIt offline?",
        "answer": "Laut README ja, sobald ein lokales Sprachmodell und für die Textglättung ein SayIt-Polish-Modell heruntergeladen sind. Online-Anbieter sind optional.",
        "bullets": [
          "Kostenlos und quelloffen unter GPL-3.0.",
          "Windows 10/11 und Macs mit Apple Silicon ab macOS 15.5.",
          "Version 2.2.12 stammt vom 21. Dezember 2026."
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
        "label": "SayIt herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Bevor Sie SayIt installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was SayIt macht",
        "anchor": "what-is"
      },
      {
        "label": "Was lokal bleibt und was nicht",
        "anchor": "details"
      },
      {
        "label": "SayIt und Alternativen",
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
            "text": "SayIt wandelt Sprache in jeder Anwendung in Text um, mit lokalen Modellen oder von Ihnen eingerichteten Online-Diensten."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken eine Taste, sprechen, und bereinigter Text erscheint dort, wo Sie tippen. Aus Audio oder Video entstehen auch Untertitel."
          }
        ],
        "items": [
          "Kostenlos und quelloffen unter GPL-3.0.",
          "Lokale Spracherkennung und lokale Glättungsmodelle.",
          "Lokale Glättung läuft mit Grafikkarte leichter.",
          "Bildschirmtext kann an ein Cloud-Modell gehen, wenn Sie eines nutzen.",
          "Die Mac-Version ist nicht von Apple notarisiert.",
          "Auf Produktseite und im Repository fand sich keine Datenschutzerklärung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SayIt herunterladen",
        "content": [
          "**Laden Sie den Installer von der Produktseite oder aus den GitHub Releases.** Die aktuelle Version bietet ein Windows-Setup (x64), ein macOS-DMG (arm64) und eine Prüfsummendatei."
        ],
        "columns": [
          "Punkt",
          "Link"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Link": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "Punkt": "Download",
            "Link": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "Punkt": "README",
            "Link": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "Punkt": "Quellcode",
            "Link": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "Punkt": "Lizenz",
            "Link": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayIt ist kostenlos. Online-Anbieter, die Sie mit eigenem Schlüssel anbinden, rechnen direkt ab. Stand: 25. Dezember 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie SayIt installieren",
        "content": "**Prüfen Sie vor der Installation Signatur, Hardware und Datenweg.**",
        "items": [
          "Was die Download-Schaltflächen nicht sagen: Laut [README](https://github.com/henjicc/say-it/blob/main/README.en.md) ist der Mac-Installer nur ad hoc signiert und nicht notarisiert, macOS warnt deshalb beim ersten Start.",
          "Bekannte Grenze: Das README empfiehlt für das kleinste lokale Glättungsmodell mindestens 4 GB Grafikspeicher, und eine [Nutzermeldung](https://github.com/henjicc/say-it/issues/72) vom Dezember 2026 beschreibt, dass diktierter Text unvollständig abgeschickt wurde.",
          "Vorsicht: PromptQuorum fand weder auf der Produktseite noch im Repository eine Datenschutzerklärung; lokale Modellpakete werden von ModelScope geladen.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review), [OpenWhispr](/de/power-local-llm/openwhispr-review) oder [Amical](/de/power-local-llm/amical-review).",
          "Was dieser Beitrag ergänzt: Offline-Einrichtung, Datenwege, Hardwarebedarf und Signatur an einem Ort."
        ],
        "note": "Stand: 25. Dezember 2026; PromptQuorum hat SayIt weder installiert noch getestet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "SayIt"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "SayIt": "2.2.12, 21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "SayIt": "GPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "SayIt": "Windows 10/11 (64 Bit); macOS 15.5+ auf Apple Silicon"
          },
          {
            "Merkmal": "Ausführung",
            "SayIt": "Lokale Modelle oder Online-Anbieter"
          },
          {
            "Merkmal": "Echtzeit-Transkription",
            "SayIt": "Ja, zweisprachige Live-Untertitel"
          },
          {
            "Merkmal": "Betrieb nur mit CPU",
            "SayIt": "Laut Hersteller bei einigen Sprachmodellen"
          },
          {
            "Merkmal": "Preis",
            "SayIt": "Kostenlos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was SayIt macht",
        "content": [
          "**SayIt schreibt Diktiertes in das aktive Feld und entfernt Füllwörter.** Ein schwebender Ball erscheint beim Schütteln der Maus, markierter Text lässt sich per Stimme umschreiben.",
          "Zu den lokalen Sprachmodellen gehören Qwen3-ASR, Fun-ASR, SenseVoice und Cohere Transcribe 2. Die Glättungsmodelle SayIt-Polish gibt es in drei Größen.",
          "Außerdem entstehen SRT- oder VTT-Untertitel aus Audio und Video, zweisprachige Live-Untertitel und Besprechungsmitschriften mit Zusammenfassung.",
          "Plugins ergänzen Online-Dienste und lokale Modelle; laut README laufen sie in einer Sandbox mit Signaturprüfung."
        ]
      },
      "details": {
        "id": "details",
        "title": "Was lokal bleibt und was nicht",
        "content": [
          "**Mit lokalen Modellen arbeitet die App laut README ohne Netzverbindung.** Die Angaben stammen aus README und Oberflächentexten der App; PromptQuorum hat den Netzwerkverkehr nicht geprüft."
        ],
        "columns": [
          "Einrichtung",
          "Was geschieht (Hersteller)"
        ],
        "rows": [
          {
            "Einrichtung": "Lokale Modelle",
            "Was geschieht (Hersteller)": "Erkennung und Glättung laufen auf Ihrem Rechner"
          },
          {
            "Einrichtung": "Online-Erkennung",
            "Was geschieht (Hersteller)": "Audio geht an den eingestellten Anbieter"
          },
          {
            "Einrichtung": "Online-Modell mit Bildschirmkontext",
            "Was geschieht (Hersteller)": "Text des aktiven Fensters wird mitgesendet"
          },
          {
            "Einrichtung": "Bildschirmfragen mit Bildmodell",
            "Was geschieht (Hersteller)": "Screenshots des aktuellen Fensters werden gesendet"
          },
          {
            "Einrichtung": "Schutz",
            "Was geschieht (Hersteller)": "Passwortfelder und gesperrte Apps werden übersprungen; übliche sensible Daten standardmäßig geschwärzt"
          },
          {
            "Einrichtung": "Verlaufsoption",
            "Was geschieht (Hersteller)": "Kann den vollständigen Prompt samt Bildschirmtext speichern"
          }
        ],
        "items": [
          "Der Bildschirmkontext lässt sich abschalten; beim Wechsel auf ein Online-Modell zeigt die App einen Hinweis.",
          "Für die App selbst wird weder ein Konto noch ein Bezahltarif beschrieben.",
          "Klären Sie Einwilligung und Firmenregeln, bevor Sie Besprechungen aufnehmen oder Bildschirmtext auslesen; dies ist keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt und Alternativen",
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
            "App": "SayIt",
            "Die richtige Wahl, wenn": "Sie Diktat, Untertitel und Protokolle in einer App möchten",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Die richtige Wahl, wenn": "Sie ein schlankeres MIT-Werkzeug für Offline-Diktat möchten",
            "Preis": "Kostenlos"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Die richtige Wahl, wenn": "Sie auch Linux oder iPhone brauchen",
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
            "q": "Ist SayIt kostenlos?",
            "a": "Ja, es ist quelloffen unter GPL-3.0. Online-Anbieter können für ihre Dienste Geld verlangen."
          },
          {
            "q": "Läuft SayIt unter Linux?",
            "a": "Ein Linux-Installer ist nicht aufgeführt. Die Versionen decken Windows und Macs mit Apple Silicon ab."
          },
          {
            "q": "Warum warnt macOS vor der App?",
            "a": "Laut README ist der Installer weder mit einem Apple-Entwicklerzertifikat signiert noch notarisiert. Entscheiden Sie, ob Sie der Quelle vertrauen, und prüfen Sie die veröffentlichte Prüfsumme."
          },
          {
            "q": "Wer entwickelt SayIt?",
            "a": "Repository und Website gehören dem Entwickler, der unter dem Namen henjicc veröffentlicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "SayIt bietet viele Sprachfunktionen mit lokalen Modellen, und das kostenlos.",
          "Dagegen spricht: Die Mac-Version ist nicht notarisiert, die lokale Glättung verlangt passende Hardware, und es fand sich keine Datenschutzerklärung. PromptQuorum hat Genauigkeit und Tempo nicht geprüft.",
          "Wählen Sie die App, wenn Sie Offline-Diktat und Untertitel auf einem Windows- oder Mac-Rechner möchten und diese Punkte akzeptieren."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[SayIt Produktseite](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Änderungsprotokoll](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Lizenzdatei](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Version 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Oberflächentexte zu Bildschirmdaten](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72: Nutzermeldung](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt : saisie vocale gratuite hors ligne",
    seoTitle: "SayIt : saisie vocale gratuite hors ligne",
    intro: "SayIt, 说吧! en chinois, est un outil vocal open source pour ordinateur : dictée, réécriture à la voix, sous-titres et transcription de réunions. Cet article explique ce qui tourne sur votre machine, ce qui peut en sortir, quoi vérifier avant l’installation et comment il se compare.",
    metaDescription: "SayIt est une saisie vocale gratuite GPL-3.0 pour Windows et Mac Apple Silicon qui reconnaît la parole et peaufine le texte avec des modèles locaux.",
    twitterDescription: "SayIt est une saisie vocale gratuite GPL-3.0 pour Windows et Mac Apple Silicon qui reconnaît la parole et peaufine le texte avec des modèles locaux.",
    audience: "Les personnes qui cherchent une dictée et des sous-titres gratuits, utilisables hors ligne sur Windows ou un Mac Apple Silicon.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit review",
    targetKeywords: [
      "sayit review",
      "sayit saisie vocale",
      "dictée hors ligne",
      "say-it henjicc",
      "reconnaissance vocale locale"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt est un outil vocal gratuit sous GPL-3.0 pour Windows et les Mac Apple Silicon, capable de reconnaître la parole et de mettre le texte au propre avec des modèles locaux téléchargés.** Il se connecte aussi à des services en ligne. Cet article s’appuie sur la page de l’éditeur et le dépôt, sans test pratique.",
    quickAnswerTop: {
      "fr": {
        "question": "SayIt fonctionne-t-il hors ligne ?",
        "answer": "Oui selon le README, une fois téléchargés un modèle vocal local et, pour la mise au propre, un modèle SayIt-Polish. Les services en ligne sont facultatifs.",
        "bullets": [
          "Gratuit et open source sous GPL-3.0.",
          "Windows 10/11 et Mac Apple Silicon sous macOS 15.5 ou plus récent.",
          "La version 2.2.12 date du 21 décembre 2026."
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
        "label": "Obtenir SayIt",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer SayIt",
        "anchor": "before-you-install"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait SayIt",
        "anchor": "what-is"
      },
      {
        "label": "Ce qui reste local et ce qui sort",
        "anchor": "details"
      },
      {
        "label": "SayIt et ses alternatives",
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
            "text": "SayIt transforme la parole en texte dans toute application, avec des modèles locaux ou des services en ligne que vous configurez."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur une touche, vous parlez, et le texte nettoyé apparaît là où vous écrivez. Il crée aussi des sous-titres à partir d’audio ou de vidéo."
          }
        ],
        "items": [
          "Gratuit et open source sous GPL-3.0.",
          "Reconnaissance vocale et mise au propre en local.",
          "La mise au propre locale est plus à l’aise avec une carte graphique.",
          "Le texte à l’écran peut partir vers un modèle cloud si vous en utilisez un.",
          "La version Mac n’est pas notariée par Apple.",
          "Aucune politique de confidentialité trouvée sur la page produit ni dans le dépôt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir SayIt",
        "content": [
          "**Téléchargez l’installateur depuis la page produit ou les GitHub Releases.** La version actuelle propose un installateur Windows x64, un DMG macOS arm64 et un fichier de sommes de contrôle."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "Élément": "README",
            "Lien": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "Élément": "Code source",
            "Lien": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "Élément": "Licence",
            "Lien": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayIt est gratuit. Les services en ligne reliés par votre clé vous facturent directement. Vérifié le 25 décembre 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer SayIt",
        "content": "**Vérifiez la signature, le matériel et le trajet des données avant d’installer.**",
        "items": [
          "Ce que les boutons de téléchargement ne disent pas : selon le [README](https://github.com/henjicc/say-it/blob/main/README.en.md), l’installateur Mac n’est signé qu’en mode ad hoc et n’est pas notarié ; macOS affiche donc un avertissement au premier lancement.",
          "Limite connue : le README recommande au moins 4 Go de mémoire vidéo pour le plus petit modèle de mise au propre, et un [signalement](https://github.com/henjicc/say-it/issues/72) de décembre 2026 décrit un texte dicté envoyé avant d’être complet.",
          "À surveiller : PromptQuorum n’a trouvé de politique de confidentialité ni sur la page produit ni dans le dépôt ; les modèles locaux se téléchargent depuis ModelScope.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review), [OpenWhispr](/fr/power-local-llm/openwhispr-review) ou [Amical](/fr/power-local-llm/amical-review).",
          "Ce que cette page ajoute : usage hors ligne, trajets des données, matériel et signature au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SayIt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "SayIt"
        ],
        "rows": [
          {
            "Critère": "Version",
            "SayIt": "2.2.12, 21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "SayIt": "GPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "SayIt": "Windows 10/11 (64 bits) ; macOS 15.5+ sur Apple Silicon"
          },
          {
            "Critère": "Exécution",
            "SayIt": "Modèles locaux ou services en ligne"
          },
          {
            "Critère": "Transcription en temps réel",
            "SayIt": "Oui, sous-titres bilingues en direct"
          },
          {
            "Critère": "Usage sur CPU seul",
            "SayIt": "Oui pour certains modèles vocaux, selon l’éditeur"
          },
          {
            "Critère": "Prix",
            "SayIt": "Gratuit"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait SayIt",
        "content": [
          "**SayIt écrit la dictée dans le champ actif et retire les mots de remplissage.** Une bulle flottante apparaît quand on secoue la souris, et un texte sélectionné peut être réécrit à la voix.",
          "Les modèles vocaux locaux comprennent Qwen3-ASR, Fun-ASR, SenseVoice et Cohere Transcribe 2. Les modèles SayIt-Polish existent en trois tailles.",
          "L’outil crée aussi des sous-titres SRT ou VTT à partir d’audio et de vidéo, affiche des sous-titres bilingues en direct et transcrit les réunions avec résumé.",
          "Des modules ajoutent services en ligne et modèles locaux ; selon le README, ils s’exécutent dans un bac à sable avec vérification de signature."
        ]
      },
      "details": {
        "id": "details",
        "title": "Ce qui reste local et ce qui sort",
        "content": [
          "**Avec des modèles locaux, l’application fonctionne sans réseau selon le README.** Les points ci-dessous viennent du README et des textes de l’interface ; PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "columns": [
          "Configuration",
          "Ce qui se passe (éditeur)"
        ],
        "rows": [
          {
            "Configuration": "Modèles locaux",
            "Ce qui se passe (éditeur)": "Reconnaissance et mise au propre sur votre ordinateur"
          },
          {
            "Configuration": "Reconnaissance en ligne",
            "Ce qui se passe (éditeur)": "L’audio va au service choisi"
          },
          {
            "Configuration": "Modèle en ligne avec contexte d’écran",
            "Ce qui se passe (éditeur)": "Le texte de la fenêtre active est envoyé"
          },
          {
            "Configuration": "Questions sur l’écran avec modèle visuel",
            "Ce qui se passe (éditeur)": "Des captures de la fenêtre active sont envoyées"
          },
          {
            "Configuration": "Protection",
            "Ce qui se passe (éditeur)": "Champs de mot de passe et applications bloquées ignorés ; données sensibles courantes masquées par défaut"
          },
          {
            "Configuration": "Option d’historique",
            "Ce qui se passe (éditeur)": "Peut conserver l’invite complète, texte d’écran compris"
          }
        ],
        "items": [
          "Le contexte d’écran se désactive ; l’application affiche un avis lors du passage à un modèle en ligne.",
          "Aucun compte ni formule payante n’est décrit pour l’application elle-même.",
          "Vérifiez le consentement et les règles de l’entreprise avant d’enregistrer une réunion ou de lire l’écran ; ceci n’est pas un avis juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt et ses alternatives",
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
            "Application": "SayIt",
            "À choisir si": "Vous voulez dictée, sous-titres et réunions dans une seule application",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez un outil MIT plus léger, centré sur la dictée hors ligne",
            "Prix": "Gratuit"
          },
          {
            "Application": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "À choisir si": "Vous avez aussi besoin de Linux ou de l’iPhone",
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
            "q": "SayIt est-il gratuit ?",
            "a": "Oui, il est open source sous GPL-3.0. Les services en ligne peuvent facturer leurs propres prestations."
          },
          {
            "q": "SayIt fonctionne-t-il sous Linux ?",
            "a": "Aucun installateur Linux n’est indiqué. Les versions couvrent Windows et les Mac Apple Silicon."
          },
          {
            "q": "Pourquoi macOS affiche-t-il un avertissement ?",
            "a": "Selon le README, l’installateur n’est ni signé avec un certificat de développeur Apple ni notarié. Décidez si vous faites confiance à la source et vérifiez la somme de contrôle publiée."
          },
          {
            "q": "Qui développe SayIt ?",
            "a": "Le dépôt et le site appartiennent au développeur qui publie sous le nom henjicc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SayIt réunit de nombreuses fonctions vocales avec des modèles locaux, gratuitement.",
          "En face : la version Mac n’est pas notariée, la mise au propre locale demande du matériel adapté et aucune politique de confidentialité n’a été trouvée. PromptQuorum n’a testé ni précision ni vitesse.",
          "Choisissez-le pour dicter et sous-titrer hors ligne sur une machine Windows ou Mac si ces points vous conviennent."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit SayIt](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Journal des modifications](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Fichier de licence](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Version 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Textes d’interface sur les données d’écran](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Ticket 72 : signalement](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt: voz a texto gratis y sin conexión",
    seoTitle: "SayIt: voz a texto gratis y sin conexión",
    intro: "SayIt, 说吧! en chino, es una herramienta de voz de código abierto para escritorio: dictado, reescritura por voz, subtítulos y transcripción de reuniones. Este análisis explica qué se ejecuta en tu equipo, qué puede salir de él, qué revisar antes de instalar y cómo se compara.",
    metaDescription: "SayIt es una entrada de voz gratuita GPL-3.0 para Windows y Mac con Apple Silicon que reconoce voz y pule el texto con modelos locales.",
    twitterDescription: "SayIt es una entrada de voz gratuita GPL-3.0 para Windows y Mac con Apple Silicon que reconoce voz y pule el texto con modelos locales.",
    audience: "Quienes buscan dictado y subtítulos gratuitos que funcionen sin conexión en Windows o en un Mac con Apple Silicon.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit review",
    targetKeywords: [
      "sayit review",
      "sayit dictado por voz",
      "dictado sin conexión",
      "say-it henjicc",
      "voz a texto local"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt es una herramienta de voz gratuita con licencia GPL-3.0 para Windows y Mac con Apple Silicon que puede reconocer el habla y pulir el texto con modelos locales descargados.** También se conecta a proveedores en línea. Este análisis se basa en la página del autor y el repositorio, sin prueba práctica.",
    quickAnswerTop: {
      "es": {
        "question": "¿SayIt funciona sin conexión?",
        "answer": "Sí, según el README, una vez descargados un modelo de voz local y, para pulir el texto, un modelo SayIt-Polish. Los proveedores en línea son opcionales.",
        "bullets": [
          "Gratis y de código abierto con GPL-3.0.",
          "Windows 10/11 y Mac con Apple Silicon con macOS 15.5 o posterior.",
          "La versión 2.2.12 es del 21 de diciembre de 2026."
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
        "label": "Descargar SayIt",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar SayIt",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace SayIt",
        "anchor": "what-is"
      },
      {
        "label": "Qué se queda en local y qué no",
        "anchor": "details"
      },
      {
        "label": "SayIt frente a las alternativas",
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
            "text": "SayIt convierte la voz en texto en cualquier app, con modelos locales o servicios en línea que tú configuras."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas una tecla, hablas y el texto limpio aparece donde escribes. También crea subtítulos a partir de audio o vídeo."
          }
        ],
        "items": [
          "Gratis y de código abierto con GPL-3.0.",
          "Reconocimiento de voz y pulido en local.",
          "El pulido local va mejor con tarjeta gráfica.",
          "El texto en pantalla puede ir a un modelo en la nube si usas uno.",
          "La versión para Mac no está notarizada por Apple.",
          "No se encontró política de privacidad en la página del producto ni en el repositorio."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar SayIt",
        "content": [
          "**Descarga el instalador desde la página del producto o GitHub Releases.** La versión actual ofrece un instalador de Windows x64, un DMG de macOS arm64 y un archivo de sumas de verificación."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "Elemento": "README",
            "Enlace": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayIt es gratuito. Los proveedores en línea que conectes con tu clave te cobran directamente. Revisado el 25 de diciembre de 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar SayIt",
        "content": "**Revisa la firma, el equipo y la ruta de los datos antes de instalar.**",
        "items": [
          "Lo que los botones de descarga no dicen: según el [README](https://github.com/henjicc/say-it/blob/main/README.en.md), el instalador para Mac solo lleva firma ad hoc y no está notarizado, por lo que macOS avisa en el primer arranque.",
          "Límite conocido: el README recomienda al menos 4 GB de memoria de vídeo para el modelo local de pulido más pequeño, y un [aviso de un usuario](https://github.com/henjicc/say-it/issues/72) de diciembre de 2026 describe texto dictado que se envió incompleto.",
          "Cuidado: PromptQuorum no encontró política de privacidad en la página del producto ni en el repositorio; los modelos locales se descargan de ModelScope.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review), [OpenWhispr](/es/power-local-llm/openwhispr-review) o [Amical](/es/power-local-llm/amical-review).",
          "Lo que añade esta página: uso sin conexión, rutas de datos, requisitos de equipo y firma en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SayIt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "SayIt"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "SayIt": "2.2.12, 21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "SayIt": "GPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "SayIt": "Windows 10/11 (64 bits); macOS 15.5+ en Apple Silicon"
          },
          {
            "Atributo": "Ejecución",
            "SayIt": "Modelos locales o proveedores en línea"
          },
          {
            "Atributo": "Transcripción en tiempo real",
            "SayIt": "Sí, subtítulos bilingües en directo"
          },
          {
            "Atributo": "Uso solo con CPU",
            "SayIt": "Sí en algunos modelos de voz, según el autor"
          },
          {
            "Atributo": "Precio",
            "SayIt": "Gratis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace SayIt",
        "content": [
          "**SayIt escribe lo dictado en el campo activo y quita las muletillas.** Una bola flotante aparece al agitar el ratón y el texto seleccionado se puede reescribir por voz.",
          "Los modelos de voz locales incluyen Qwen3-ASR, Fun-ASR, SenseVoice y Cohere Transcribe 2. Los modelos de pulido SayIt-Polish tienen tres tamaños.",
          "También genera subtítulos SRT o VTT a partir de audio y vídeo, muestra subtítulos bilingües en directo y transcribe reuniones con resumen.",
          "Los complementos añaden servicios en línea y modelos locales; según el README, se ejecutan en un entorno aislado con comprobación de firma."
        ]
      },
      "details": {
        "id": "details",
        "title": "Qué se queda en local y qué no",
        "content": [
          "**Con modelos locales, la app funciona sin red según el README.** Los datos proceden del README y de los textos de la interfaz; PromptQuorum no ha inspeccionado el tráfico de red."
        ],
        "columns": [
          "Configuración",
          "Qué ocurre (según el autor)"
        ],
        "rows": [
          {
            "Configuración": "Modelos locales",
            "Qué ocurre (según el autor)": "El reconocimiento y el pulido se ejecutan en tu equipo"
          },
          {
            "Configuración": "Reconocimiento en línea",
            "Qué ocurre (según el autor)": "El audio va al proveedor elegido"
          },
          {
            "Configuración": "Modelo en línea con contexto de pantalla",
            "Qué ocurre (según el autor)": "Se envía el texto de la ventana activa"
          },
          {
            "Configuración": "Preguntas sobre la pantalla con modelo visual",
            "Qué ocurre (según el autor)": "Se envían capturas de la ventana actual"
          },
          {
            "Configuración": "Protección",
            "Qué ocurre (según el autor)": "Se omiten campos de contraseña y apps bloqueadas; los datos sensibles habituales se ocultan por defecto"
          },
          {
            "Configuración": "Opción de historial",
            "Qué ocurre (según el autor)": "Puede guardar la instrucción completa, con el texto de pantalla"
          }
        ],
        "items": [
          "El contexto de pantalla se puede desactivar; la app muestra un aviso al cambiar a un modelo en línea.",
          "Para la app en sí no se describe ninguna cuenta ni plan de pago.",
          "Revisa el consentimiento y las normas de tu empresa antes de grabar reuniones o leer la pantalla; esto no es asesoramiento legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt frente a las alternativas",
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
            "Aplicación": "SayIt",
            "Elígela si": "Quieres dictado, subtítulos y reuniones en una sola app",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres una herramienta MIT más ligera centrada en dictado sin conexión",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Elígela si": "También necesitas Linux o iPhone",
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
            "q": "¿SayIt es gratis?",
            "a": "Sí, es de código abierto con GPL-3.0. Los proveedores en línea pueden cobrar por sus servicios."
          },
          {
            "q": "¿Funciona SayIt en Linux?",
            "a": "No figura ningún instalador para Linux. Las versiones cubren Windows y Mac con Apple Silicon."
          },
          {
            "q": "¿Por qué macOS muestra un aviso?",
            "a": "Según el README, el instalador no está firmado con un certificado de desarrollador de Apple ni notarizado. Decide si confías en el origen y comprueba la suma de verificación publicada."
          },
          {
            "q": "¿Quién desarrolla SayIt?",
            "a": "El repositorio y la web pertenecen al desarrollador que publica como henjicc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "SayIt reúne muchas funciones de voz con modelos locales y sin coste.",
          "En contra: la versión para Mac no está notarizada, el pulido local pide un equipo capaz y no se encontró política de privacidad. PromptQuorum no ha probado precisión ni velocidad.",
          "Elígela si quieres dictado y subtítulos sin conexión en un equipo Windows o Mac y aceptas esos puntos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto SayIt](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Registro de cambios](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Archivo de licencia](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Versión 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Textos de la interfaz sobre datos de pantalla](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Incidencia 72: aviso de un usuario](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt: entrada de voz grátis e offline para Windows e Mac",
    seoTitle: "SayIt: entrada de voz grátis e offline para Windows e Mac",
    intro: "SayIt, 说吧! em chinês, é uma ferramenta de voz de código aberto para desktop: ditado, reescrita por voz, legendas e transcrição de reuniões. Esta análise mostra o que roda no seu computador, o que pode sair dele, o que conferir antes de instalar e como se compara.",
    metaDescription: "SayIt é uma entrada de voz gratuita GPL-3.0 para Windows e Macs com Apple Silicon que reconhece fala e refina o texto com modelos locais.",
    twitterDescription: "SayIt é uma entrada de voz gratuita GPL-3.0 para Windows e Macs com Apple Silicon que reconhece fala e refina o texto com modelos locais.",
    audience: "Quem procura ditado e legendas grátis que funcionem offline no Windows ou em um Mac com Apple Silicon.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit review",
    targetKeywords: [
      "sayit review",
      "sayit ditado por voz",
      "ditado offline",
      "say-it henjicc",
      "fala para texto local"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt é uma ferramenta de voz grátis sob a GPL-3.0 para Windows e Macs com Apple Silicon que reconhece fala e lapida o texto com modelos locais baixados.** Também se conecta a provedores on-line. Esta análise se baseia na página do autor e no repositório, sem teste prático.",
    quickAnswerTop: {
      "pt": {
        "question": "O SayIt funciona offline?",
        "answer": "Sim, segundo o README, depois de baixar um modelo de voz local e, para ajustar o texto, um modelo SayIt-Polish. Provedores on-line são opcionais.",
        "bullets": [
          "Grátis e de código aberto sob GPL-3.0.",
          "Windows 10/11 e Macs com Apple Silicon com macOS 15.5 ou mais novo.",
          "A versão 2.2.12 é de 21 de dezembro de 2026."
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
        "label": "Baixar o SayIt",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar o SayIt",
        "anchor": "before-you-install"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o SayIt faz",
        "anchor": "what-is"
      },
      {
        "label": "O que fica local e o que não fica",
        "anchor": "details"
      },
      {
        "label": "SayIt e as alternativas",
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
            "text": "O SayIt transforma fala em texto em qualquer app, com modelos locais ou serviços on-line que você configura."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta uma tecla, fala, e o texto limpo aparece onde está digitando. Ele também cria legendas de áudio ou vídeo."
          }
        ],
        "items": [
          "Grátis e de código aberto sob GPL-3.0.",
          "Reconhecimento de voz e ajuste de texto locais.",
          "O ajuste local roda melhor com placa de vídeo.",
          "O texto na tela pode ir a um modelo na nuvem, se você usar um.",
          "A versão para Mac não é notarizada pela Apple.",
          "Não foi encontrada política de privacidade na página do produto nem no repositório."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o SayIt",
        "content": [
          "**Baixe o instalador na página do produto ou no GitHub Releases.** A versão atual traz um instalador Windows x64, um DMG macOS arm64 e um arquivo de checksums."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "Item": "Download",
            "Link": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "Item": "README",
            "Link": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "Item": "Licença",
            "Link": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "O SayIt é grátis. Provedores on-line conectados com a sua chave cobram de você diretamente. Conferido em 25 de dezembro de 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o SayIt",
        "content": "**Confira a assinatura, o hardware e o caminho dos dados antes de instalar.**",
        "items": [
          "O que os botões de download não dizem: segundo o [README](https://github.com/henjicc/say-it/blob/main/README.en.md), o instalador para Mac tem apenas assinatura ad hoc e não é notarizado, então o macOS avisa na primeira abertura.",
          "Limite conhecido: o README recomenda pelo menos 4 GB de memória de vídeo para o menor modelo local de ajuste, e um [relato de usuário](https://github.com/henjicc/say-it/issues/72) de dezembro de 2026 descreve texto ditado enviado antes de estar completo.",
          "Atenção: o PromptQuorum não encontrou política de privacidade na página do produto nem no repositório; os modelos locais são baixados do ModelScope.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review), [OpenWhispr](/pt/power-local-llm/openwhispr-review) ou [Amical](/pt/power-local-llm/amical-review).",
          "O que esta página acrescenta: uso offline, caminhos dos dados, exigência de hardware e assinatura em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o SayIt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "SayIt"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "SayIt": "2.2.12, 21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "SayIt": "GPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "SayIt": "Windows 10/11 (64 bits); macOS 15.5+ em Apple Silicon"
          },
          {
            "Atributo": "Execução",
            "SayIt": "Modelos locais ou provedores on-line"
          },
          {
            "Atributo": "Transcrição em tempo real",
            "SayIt": "Sim, legendas bilíngues ao vivo"
          },
          {
            "Atributo": "Uso só com CPU",
            "SayIt": "Sim em alguns modelos de voz, segundo o autor"
          },
          {
            "Atributo": "Preço",
            "SayIt": "Grátis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o SayIt faz",
        "content": [
          "**O SayIt digita o que você dita no campo ativo e remove vícios de fala.** Uma bolha flutuante aparece ao sacudir o mouse, e o texto selecionado pode ser reescrito por voz.",
          "Os modelos de voz locais incluem Qwen3-ASR, Fun-ASR, SenseVoice e Cohere Transcribe 2. Os modelos de ajuste SayIt-Polish têm três tamanhos.",
          "Ele também gera legendas SRT ou VTT de áudio e vídeo, mostra legendas bilíngues ao vivo e transcreve reuniões com resumo.",
          "Plugins acrescentam serviços on-line e modelos locais; segundo o README, rodam em uma sandbox com verificação de assinatura."
        ]
      },
      "details": {
        "id": "details",
        "title": "O que fica local e o que não fica",
        "content": [
          "**Com modelos locais, o app funciona sem rede segundo o README.** As informações vêm do README e dos textos da interface; o PromptQuorum não inspecionou o tráfego de rede."
        ],
        "columns": [
          "Configuração",
          "O que acontece (segundo o autor)"
        ],
        "rows": [
          {
            "Configuração": "Modelos locais",
            "O que acontece (segundo o autor)": "Reconhecimento e ajuste rodam no seu computador"
          },
          {
            "Configuração": "Reconhecimento on-line",
            "O que acontece (segundo o autor)": "O áudio vai ao provedor escolhido"
          },
          {
            "Configuração": "Modelo on-line com contexto de tela",
            "O que acontece (segundo o autor)": "O texto da janela ativa é enviado"
          },
          {
            "Configuração": "Perguntas sobre a tela com modelo visual",
            "O que acontece (segundo o autor)": "Capturas da janela atual são enviadas"
          },
          {
            "Configuração": "Proteção",
            "O que acontece (segundo o autor)": "Campos de senha e apps bloqueados são ignorados; dados sensíveis comuns são ocultados por padrão"
          },
          {
            "Configuração": "Opção de histórico",
            "O que acontece (segundo o autor)": "Pode guardar o prompt completo, inclusive o texto da tela"
          }
        ],
        "items": [
          "O contexto de tela pode ser desligado; o app mostra um aviso ao trocar para um modelo on-line.",
          "Não há descrição de conta nem plano pago para o app em si.",
          "Verifique consentimento e regras da empresa antes de gravar reuniões ou ler a tela; isto não é orientação jurídica."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt e as alternativas",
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
            "Aplicativo": "SayIt",
            "Escolha quando": "Você quer ditado, legendas e reuniões em um só app",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer uma ferramenta MIT mais enxuta, focada em ditado offline",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Escolha quando": "Você também precisa de Linux ou iPhone",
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
            "q": "O SayIt é grátis?",
            "a": "Sim, é de código aberto sob GPL-3.0. Provedores on-line podem cobrar pelos próprios serviços."
          },
          {
            "q": "O SayIt roda no Linux?",
            "a": "Não há instalador para Linux listado. As versões cobrem Windows e Macs com Apple Silicon."
          },
          {
            "q": "Por que o macOS mostra um aviso?",
            "a": "Segundo o README, o instalador não é assinado com certificado de desenvolvedor da Apple nem notarizado. Decida se confia na origem e confira o checksum publicado."
          },
          {
            "q": "Quem desenvolve o SayIt?",
            "a": "O repositório e o site pertencem ao desenvolvedor que publica como henjicc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O SayIt reúne muitas funções de voz com modelos locais, sem custo.",
          "Contra: a versão para Mac não é notarizada, o ajuste local pede hardware adequado e não foi encontrada política de privacidade. O PromptQuorum não testou precisão nem velocidade.",
          "Escolha-o se quiser ditado e legendas offline em um computador Windows ou Mac e aceitar esses pontos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto SayIt](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Registro de mudanças](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Arquivo de licença](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Versão 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Textos da interface sobre dados de tela](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72: relato de usuário](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt：WindowsとMacの無料オフライン音声入力",
    seoTitle: "SayIt：WindowsとMacの無料オフライン音声入力",
    intro: "SayIt（中国語名は说吧!）は、音声入力、声での書き換え、字幕作成、会議の文字起こしを行うオープンソースのデスクトップツールです。端末内で動く範囲、外に出るデータ、インストール前の確認点、他アプリとの違いをまとめます。",
    metaDescription: "SayItはWindowsとApple Silicon Mac向けの無料GPL-3.0音声入力で、ローカルモデルで音声認識とテキスト整形を行います。セットアップとデータの流れを解説。",
    twitterDescription: "SayItはWindowsとApple Silicon Mac向けの無料GPL-3.0音声入力で、ローカルモデルで音声認識とテキスト整形を行います。セットアップとデータの流れを解説。",
    audience: "WindowsかApple Silicon搭載Macで、オフラインでも使える無料の音声入力と字幕作成を探している方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit レビュー",
    targetKeywords: [
      "sayit レビュー",
      "sayit 音声入力",
      "オフライン 文字起こし",
      "say-it henjicc",
      "ローカル音声認識"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayItはWindowsとApple Silicon搭載Mac向けの無料音声ツール（GPL-3.0）で、ダウンロードしたローカルモデルで音声認識と文章整形ができます。** オンラインの事業者にも接続できます。本記事は公式ページとリポジトリに基づくもので、実機検証はしていません。",
    quickAnswerTop: {
      "ja": {
        "question": "SayItはオフラインで使えますか？",
        "answer": "READMEによると、ローカル音声モデルと、文章整形用のSayIt-Polishモデルをダウンロードすれば使えます。オンラインの事業者は任意です。",
        "bullets": [
          "無料で、GPL-3.0のオープンソースです。",
          "Windows 10/11と、macOS 15.5以降のApple Silicon Macに対応します。",
          "バージョン2.2.12は2026年12月21日公開です。"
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
        "label": "SayItの入手先",
        "anchor": "get-it"
      },
      {
        "label": "SayItをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ひと目でわかる概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "SayItでできること",
        "anchor": "what-is"
      },
      {
        "label": "端末内に残るものと外に出るもの",
        "anchor": "details"
      },
      {
        "label": "SayItと代替ツール",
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
            "text": "SayItは、ローカルモデルか自分で設定したオンラインサービスを使い、どのアプリでも話した内容を文字にします。"
          },
          {
            "type": "plain-terms",
            "text": "キーを押して話すと、整えた文章が入力位置に表示されます。音声や動画から字幕も作れます。"
          }
        ],
        "items": [
          "無料のGPL-3.0オープンソースです。",
          "音声認識と整形をローカルモデルで行えます。",
          "ローカル整形はグラフィックカードがあると快適です。",
          "クラウドモデルを使うと画面上の文字が送られることがあります。",
          "Mac版はAppleの公証を受けていません。",
          "製品ページとリポジトリにプライバシーポリシーは見当たりませんでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SayItの入手先",
        "content": [
          "**製品ページかGitHub Releasesからインストーラーを入手します。** 現行版にはWindows x64のセットアップ、macOS arm64のDMG、チェックサムファイルがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "項目": "README",
            "リンク": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayItは無料です。自分のAPIキーで接続するオンライン事業者の料金は直接支払います。2026年12月25日確認。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SayItをインストールする前に",
        "content": "**インストール前に、署名、必要な性能、データの経路を確認してください。**",
        "items": [
          "ダウンロードボタンに書かれていない点として、[README](https://github.com/henjicc/say-it/blob/main/README.en.md)によるとMac版はアドホック署名のみで公証がなく、初回起動時にmacOSが警告します。",
          "既知の制限として、READMEは最小のローカル整形モデルにもビデオメモリ4GB以上を推奨しています。また2026年12月の[ユーザー報告](https://github.com/henjicc/say-it/issues/72)では、音声入力した文章が途中で送信されたと述べられています。",
          "注意点として、PromptQuorumは製品ページにもリポジトリにもプライバシーポリシーを確認できませんでした。ローカルモデルはModelScopeから取得します。",
          "代替候補は[Handy](/ja/power-local-llm/handy-review)、[OpenWhispr](/ja/power-local-llm/openwhispr-review)、[Amical](/ja/power-local-llm/amical-review)です。",
          "本記事では、オフライン構成、データの経路、必要な性能、署名の状態をまとめて確認できます。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはSayItをインストールも検証もしていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "ひと目でわかる概要",
        "columns": [
          "項目",
          "SayIt"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "SayIt": "2.2.12（2026年12月21日）"
          },
          {
            "項目": "ライセンス",
            "SayIt": "GPL-3.0"
          },
          {
            "項目": "対応OS",
            "SayIt": "Windows 10/11（64ビット）、Apple Silicon搭載のmacOS 15.5以降"
          },
          {
            "項目": "実行場所",
            "SayIt": "ローカルモデルまたはオンライン事業者"
          },
          {
            "項目": "リアルタイム文字起こし",
            "SayIt": "対応（二言語のライブ字幕）"
          },
          {
            "項目": "CPUのみでの利用",
            "SayIt": "開発者によると一部の音声モデルで可能"
          },
          {
            "項目": "料金",
            "SayIt": "無料"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "SayItでできること",
        "content": [
          "**SayItは口述した文章を入力欄に書き込み、言いよどみを取り除きます。** マウスを振るとフローティングボールが現れ、選択した文章を声で書き換えられます。",
          "ローカル音声モデルにはQwen3-ASR、Fun-ASR、SenseVoice、Cohere Transcribe 2があります。整形モデルのSayIt-Polishは3サイズです。",
          "音声や動画からSRT・VTT字幕を作り、二言語のライブ字幕を表示し、会議を文字起こしして要約します。",
          "プラグインでオンラインサービスやローカルモデルを追加できます。製品ページと説明は中国語と英語が中心で、日本語版は確認できませんでした。"
        ]
      },
      "details": {
        "id": "details",
        "title": "端末内に残るものと外に出るもの",
        "content": [
          "**READMEによると、ローカルモデルを使えばネットワークなしで動作します。** 以下はREADMEとアプリ画面の文言に基づく内容で、PromptQuorumは通信内容を調査していません。"
        ],
        "columns": [
          "構成",
          "処理内容（開発者の説明）"
        ],
        "rows": [
          {
            "構成": "ローカルモデル",
            "処理内容（開発者の説明）": "認識と整形をパソコン内で実行"
          },
          {
            "構成": "オンライン認識",
            "処理内容（開発者の説明）": "音声を指定した事業者に送信"
          },
          {
            "構成": "画面コンテキスト＋オンラインモデル",
            "処理内容（開発者の説明）": "使用中ウィンドウの文字を送信"
          },
          {
            "構成": "画像対応モデルで画面に質問",
            "処理内容（開発者の説明）": "現在のウィンドウのスクリーンショットを送信"
          },
          {
            "構成": "保護機能",
            "処理内容（開発者の説明）": "パスワード欄と除外アプリは対象外。一般的な機密情報は既定で伏せ字"
          },
          {
            "構成": "履歴の設定",
            "処理内容（開発者の説明）": "画面の文字を含む完全なプロンプトを保存できる"
          }
        ],
        "items": [
          "画面コンテキストはオフにできます。オンラインモデルに切り替えると通知が表示されます。",
          "アプリ自体のアカウントや有料プランの記載はありません。",
          "会議の録音や画面の読み取りの前に、同意と社内規則を確認してください。本記事は法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayItと代替ツール",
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
            "アプリ": "SayIt",
            "選ぶ場面": "音声入力、字幕、会議の文字起こしを1つにまとめたい",
            "料金": "無料"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "選ぶ場面": "オフライン入力に絞った軽いMITツールがほしい",
            "料金": "無料"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "選ぶ場面": "LinuxやiPhoneでも使いたい",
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
            "q": "SayItは無料ですか？",
            "a": "はい。GPL-3.0のオープンソースです。オンライン事業者は独自に料金を請求する場合があります。"
          },
          {
            "q": "Linuxで使えますか？",
            "a": "Linux用インストーラーは掲載されていません。WindowsとApple Silicon Mac向けです。"
          },
          {
            "q": "macOSが警告を出すのはなぜですか？",
            "a": "READMEによると、インストーラーはAppleの開発者証明書による署名も公証もありません。提供元を信頼できるか判断し、公開されたチェックサムを確認してください。"
          },
          {
            "q": "誰が開発していますか？",
            "a": "リポジトリとサイトは、henjiccの名前で公開している開発者のものです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": [
          "SayItは、ローカルモデルで多くの音声機能を無料で使えるツールです。",
          "一方で、Mac版に公証がなく、ローカル整形には相応の性能が必要で、プライバシーポリシーは確認できませんでした。精度と速度は検証していません。",
          "これらを許容できるなら、WindowsやMacでオフラインの音声入力と字幕作成をしたい方に向いています。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[SayIt製品ページ](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[変更履歴](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[ライセンスファイル](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[リリース2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[画面データに関する画面の文言](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72：ユーザー報告](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt：Windows 与 Mac 的免费离线语音输入",
    seoTitle: "SayIt：Windows 与 Mac 的免费离线语音输入",
    intro: "SayIt（中文名“说吧!”）是一款开源桌面语音工具，支持听写、语音改写、字幕和会议转录。本文说明哪些功能在本机运行、哪些数据可能外发、安装前要确认什么，以及与同类应用的区别。",
    metaDescription: "SayIt 是适用于 Windows 和 Apple 芯片 Mac 的免费 GPL-3.0 语音输入，用本地模型识别语音并润色文字。介绍设置与数据流向。",
    twitterDescription: "SayIt 是适用于 Windows 和 Apple 芯片 Mac 的免费 GPL-3.0 语音输入，用本地模型识别语音并润色文字。介绍设置与数据流向。",
    audience: "想在 Windows 或 Apple 芯片 Mac 上使用可离线的免费听写和字幕工具的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit review",
    targetKeywords: [
      "sayit review",
      "说吧 语音输入",
      "离线听写软件",
      "say-it henjicc",
      "本地语音识别"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt 是一款面向 Windows 和 Apple 芯片 Mac 的免费语音工具（GPL-3.0），可以用下载到本地的模型识别语音并润色文字。** 也可以连接在线服务商。本文依据开发者页面和代码仓库，未经实机试用。",
    quickAnswerTop: {
      "zh": {
        "question": "SayIt 能离线使用吗？",
        "answer": "README 称可以：下载本地语音识别模型，以及用于润色的 SayIt-Polish 模型后即可离线使用。在线服务商是可选项。",
        "bullets": [
          "免费开源，采用 GPL-3.0 许可证。",
          "支持 Windows 10/11 和 macOS 15.5 及以上的 Apple 芯片 Mac。",
          "2.2.12 版发布于 2026 年 12 月 21 日。"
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
        "label": "获取 SayIt",
        "anchor": "get-it"
      },
      {
        "label": "安装 SayIt 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "SayIt 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "哪些留在本机，哪些会外发",
        "anchor": "details"
      },
      {
        "label": "SayIt 与替代工具",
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
            "text": "SayIt 用本地模型或你配置的在线服务，在任意软件里把语音变成文字。"
          },
          {
            "type": "plain-terms",
            "text": "按下按键说话，整理好的文字就出现在光标处。它还能从音视频生成字幕。"
          }
        ],
        "items": [
          "免费开源，GPL-3.0 许可证。",
          "语音识别和润色都可用本地模型。",
          "本地润色有独立显卡会更顺畅。",
          "使用云端模型时，屏幕上的文字可能会被发送。",
          "Mac 版未经苹果公证。",
          "产品页和代码仓库中未找到隐私政策。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 SayIt",
        "content": [
          "**从产品页面或 GitHub Releases 下载安装包。** 当前版本提供 Windows x64 安装程序、macOS arm64 DMG 和校验和文件。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "项目": "下载",
            "链接": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "项目": "README",
            "链接": "[README](https://github.com/henjicc/say-it/blob/main/README.md)"
          },
          {
            "项目": "源代码",
            "链接": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "项目": "许可证",
            "链接": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayIt 免费。用你自己的密钥连接的在线服务商会直接收费。核对日期为 2026 年 12 月 25 日。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 SayIt 之前",
        "content": "**安装前请确认签名、硬件和数据路径。**",
        "items": [
          "下载按钮没有说明的一点：[README](https://github.com/henjicc/say-it/blob/main/README.md)称 Mac 安装包只用 ad-hoc 签名、没有公证，首次打开时 macOS 会发出警告。",
          "已知限制：README 建议即使最小的本地润色模型也需要 4 GB 以上显存；另有一条 2026 年 12 月的[用户反馈](https://github.com/henjicc/say-it/issues/72)称听写文字未完整就被发送。",
          "请注意：PromptQuorum 在产品页和仓库中都没有找到隐私政策；本地模型包从 ModelScope 下载。",
          "替代选择：[Handy](/zh/power-local-llm/handy-review)、[OpenWhispr](/zh/power-local-llm/openwhispr-review) 或 [Amical](/zh/power-local-llm/amical-review)。",
          "本页集中说明离线配置、数据路径、硬件要求和签名情况。"
        ],
        "note": "资料读取于 2026 年 12 月 25 日；PromptQuorum 未安装或试用 SayIt。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "SayIt"
        ],
        "rows": [
          {
            "属性": "版本",
            "SayIt": "2.2.12（2026 年 12 月 21 日）"
          },
          {
            "属性": "许可证",
            "SayIt": "GPL-3.0"
          },
          {
            "属性": "平台",
            "SayIt": "Windows 10/11（64 位）；Apple 芯片上的 macOS 15.5 及以上"
          },
          {
            "属性": "运行方式",
            "SayIt": "本地模型或在线服务商"
          },
          {
            "属性": "实时转写",
            "SayIt": "支持（实时双语字幕）"
          },
          {
            "属性": "仅用 CPU 运行",
            "SayIt": "开发者称部分语音模型可以"
          },
          {
            "属性": "价格",
            "SayIt": "免费"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "SayIt 能做什么",
        "content": [
          "**SayIt 把听写内容输入到当前输入框，并去掉口头语。** 晃动鼠标可呼出悬浮球，选中的文字可以用语音改写。",
          "本地语音模型包括 Qwen3-ASR、Fun-ASR、SenseVoice 和 Cohere Transcribe 2。润色模型 SayIt-Polish 有三种大小。",
          "它还能从音视频生成 SRT 或 VTT 字幕，显示实时双语字幕，并转录会议、生成纪要。",
          "插件可添加在线服务和本地模型；README 称插件在带签名校验的沙箱中运行。"
        ]
      },
      "details": {
        "id": "details",
        "title": "哪些留在本机，哪些会外发",
        "content": [
          "**README 称使用本地模型时无需联网即可运行。** 以下内容来自 README 和应用界面文字；PromptQuorum 未检查网络流量。"
        ],
        "columns": [
          "配置方式",
          "处理方式（开发者说明）"
        ],
        "rows": [
          {
            "配置方式": "本地模型",
            "处理方式（开发者说明）": "识别和润色都在本机完成"
          },
          {
            "配置方式": "在线识别",
            "处理方式（开发者说明）": "音频发给你设置的服务商"
          },
          {
            "配置方式": "在线模型加屏幕上下文",
            "处理方式（开发者说明）": "当前窗口的文字随请求发送"
          },
          {
            "配置方式": "用视觉模型针对屏幕提问",
            "处理方式（开发者说明）": "发送当前窗口的截图"
          },
          {
            "配置方式": "保护措施",
            "处理方式（开发者说明）": "跳过密码框和黑名单应用；默认遮盖常见敏感信息"
          },
          {
            "配置方式": "历史记录选项",
            "处理方式（开发者说明）": "可保存含屏幕文字的完整提示词"
          }
        ],
        "items": [
          "屏幕上下文可以关闭；切换到在线模型时应用会弹出提示。",
          "应用本身没有提到账户或付费方案。",
          "录制会议或读取屏幕文字前，请确认取得同意并符合单位规定；本文不构成法律建议。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt 与替代工具",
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
            "应用": "SayIt",
            "适合的情况": "想用一个应用完成听写、字幕和会议转录",
            "价格": "免费"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想要专注离线听写的轻量 MIT 工具",
            "价格": "免费"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "适合的情况": "还需要 Linux 或 iPhone 版本",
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
            "q": "SayIt 免费吗？",
            "a": "免费，采用 GPL-3.0 许可证开源。在线服务商可能对其服务另行收费。"
          },
          {
            "q": "能在 Linux 上运行吗？",
            "a": "没有列出 Linux 安装包。发布版本覆盖 Windows 和 Apple 芯片 Mac。"
          },
          {
            "q": "macOS 为什么弹出警告？",
            "a": "README 称安装包没有用苹果开发者证书签名，也没有公证。请自行判断来源是否可信，并核对公开的校验和。"
          },
          {
            "q": "开发者是谁？",
            "a": "仓库和网站属于以 henjicc 名义发布项目的开发者。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "SayIt 用本地模型提供多种语音功能，且免费。",
          "不足在于：Mac 版未公证，本地润色需要较好的硬件，也没有找到隐私政策。PromptQuorum 未核实准确度和速度。",
          "如果能接受这些，想在 Windows 或 Mac 上离线听写和做字幕，可以考虑它。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[SayIt 产品页面](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.md)",
          "[更新日志](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[许可证文件](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[2.2.12 版本](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[关于屏幕数据的界面文字](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[问题 72：用户反馈](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt: إدخال صوتي مجاني دون إنترنت لويندوز وماك",
    seoTitle: "SayIt: إدخال صوتي مجاني دون إنترنت لويندوز وماك",
    intro: "SayIt، واسمه بالصينية 说吧!، أداة صوتية مفتوحة المصدر للحاسوب: إملاء وإعادة صياغة بالصوت وترجمات مرئية وتفريغ اجتماعات. تبيّن هذه المراجعة ما يعمل على جهازك، وما قد يغادره، وما ينبغي فحصه قبل التثبيت، ومقارنته بغيره.",
    metaDescription: "SayIt إدخال صوتي مجاني بترخيص GPL-3.0 لويندوز وأجهزة ماك بشريحة Apple، يتعرف على الكلام ويحسّن النص بنماذج محلية. الإعداد وتدفق البيانات.",
    twitterDescription: "SayIt إدخال صوتي مجاني بترخيص GPL-3.0 لويندوز وأجهزة ماك بشريحة Apple، يتعرف على الكلام ويحسّن النص بنماذج محلية. الإعداد وتدفق البيانات.",
    audience: "من يبحثون عن إملاء وترجمات مجانية تعمل دون إنترنت على Windows أو Mac بمعالج Apple Silicon.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة sayit",
    targetKeywords: [
      "مراجعة sayit",
      "sayit إدخال صوتي",
      "إملاء دون إنترنت",
      "say-it henjicc",
      "تحويل الكلام إلى نص محليًا"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt أداة صوتية مجانية برخصة GPL-3.0 لنظام Windows وأجهزة Mac بمعالج Apple Silicon، تتعرف على الكلام وتنقّح النص بنماذج محلية تنزّلها.** ويمكن ربطها بمزودين عبر الإنترنت. تستند المراجعة إلى صفحة المطوّر والمستودع دون تجربة عملية.",
    quickAnswerTop: {
      "ar": {
        "question": "هل يعمل SayIt دون إنترنت؟",
        "answer": "نعم بحسب ملف README، بعد تنزيل نموذج صوتي محلي ونموذج SayIt-Polish لتنقيح النص. والمزودون عبر الإنترنت اختياريون.",
        "bullets": [
          "مجاني ومفتوح المصدر برخصة GPL-3.0.",
          "يدعم Windows 10/11 وأجهزة Mac بمعالج Apple Silicon بنظام macOS 15.5 فأحدث.",
          "الإصدار 2.2.12 مؤرخ في 21 ديسمبر 2026."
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
        "label": "الحصول على SayIt",
        "anchor": "get-it"
      },
      {
        "label": "قبل تثبيت SayIt",
        "anchor": "before-you-install"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله SayIt",
        "anchor": "what-is"
      },
      {
        "label": "ما يبقى محليًا وما لا يبقى",
        "anchor": "details"
      },
      {
        "label": "SayIt مقارنةً بالبدائل",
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
            "text": "يحوّل SayIt الكلام إلى نص في أي تطبيق بنماذج محلية أو خدمات عبر الإنترنت تضبطها بنفسك."
          },
          {
            "type": "plain-terms",
            "text": "تضغط مفتاحًا وتتحدث فيظهر نص مرتّب حيث تكتب. ويصنع ترجمات مرئية من الصوت أو الفيديو."
          }
        ],
        "items": [
          "مجاني ومفتوح المصدر برخصة GPL-3.0.",
          "التعرف على الكلام والتنقيح بنماذج محلية.",
          "التنقيح المحلي أيسر مع بطاقة رسومية.",
          "قد يُرسل نص الشاشة إلى نموذج سحابي إن استخدمته.",
          "نسخة Mac غير موثّقة من Apple.",
          "لم نجد سياسة خصوصية في صفحة المنتج أو المستودع."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على SayIt",
        "content": [
          "**نزّل المثبّت من صفحة المنتج أو من GitHub Releases.** يتضمن الإصدار الحالي مثبّت Windows x64 وملف DMG لنظام macOS arm64 وملف تحقق."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "العنصر": "README",
            "الرابط": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayIt مجاني. أما المزودون عبر الإنترنت الذين تربطهم بمفتاحك فيحاسبونك مباشرة. روجعت في 25 ديسمبر 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت SayIt",
        "content": "**تحقّق من التوقيع والعتاد ومسار البيانات قبل التثبيت.**",
        "items": [
          "ما لا تقوله أزرار التنزيل: بحسب [ملف README](https://github.com/henjicc/say-it/blob/main/README.en.md)، مثبّت Mac موقّع توقيعًا مخصصًا فقط وغير موثّق، فيعرض النظام تحذيرًا عند أول تشغيل.",
          "قيد معروف: يوصي README بذاكرة رسومية لا تقل عن 4 جيجابايت لأصغر نموذج تنقيح محلي، ويصف [بلاغ مستخدم](https://github.com/henjicc/say-it/issues/72) من ديسمبر 2026 إرسال النص المملى قبل اكتماله.",
          "انتبه: لم يجد PromptQuorum سياسة خصوصية في صفحة المنتج ولا في المستودع، وتُنزّل النماذج المحلية من ModelScope.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review) أو [OpenWhispr](/ar/power-local-llm/openwhispr-review) أو [Amical](/ar/power-local-llm/amical-review).",
          "ما تضيفه هذه الصفحة: العمل دون إنترنت ومسارات البيانات ومتطلبات العتاد والتوقيع في مكان واحد."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026، ولم يقم PromptQuorum بتثبيت SayIt أو تجربته."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "SayIt"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "SayIt": "2.2.12، 21 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "SayIt": "GPL-3.0"
          },
          {
            "الخاصية": "المنصة",
            "SayIt": "Windows 10/11 (64 بت)، وmacOS 15.5 فأحدث على Apple Silicon"
          },
          {
            "الخاصية": "مكان التشغيل",
            "SayIt": "نماذج محلية أو مزودون عبر الإنترنت"
          },
          {
            "الخاصية": "النسخ الفوري",
            "SayIt": "نعم، ترجمة مباشرة بلغتين"
          },
          {
            "الخاصية": "التشغيل على المعالج فقط",
            "SayIt": "نعم لبعض نماذج الصوت بحسب المطوّر"
          },
          {
            "الخاصية": "السعر",
            "SayIt": "مجاني"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله SayIt",
        "content": [
          "**يكتب SayIt ما تمليه في الحقل النشط ويزيل كلمات الحشو.** وتظهر كرة عائمة عند هز الفأرة، ويمكن إعادة صياغة النص المحدد بالصوت.",
          "تشمل نماذج الصوت المحلية Qwen3-ASR وFun-ASR وSenseVoice وCohere Transcribe 2، وتأتي نماذج التنقيح SayIt-Polish بثلاثة أحجام.",
          "وينشئ أيضًا ملفات ترجمة SRT أو VTT من الصوت والفيديو، ويعرض ترجمة مباشرة بلغتين، ويفرّغ الاجتماعات مع ملخص.",
          "تضيف الإضافات خدمات عبر الإنترنت ونماذج محلية، وبحسب README تعمل داخل بيئة معزولة مع التحقق من التوقيع."
        ]
      },
      "details": {
        "id": "details",
        "title": "ما يبقى محليًا وما لا يبقى",
        "content": [
          "**بحسب README يعمل التطبيق دون شبكة عند استخدام النماذج المحلية.** المعلومات مأخوذة من README ونصوص واجهة التطبيق، ولم يفحص PromptQuorum حركة الشبكة."
        ],
        "columns": [
          "الإعداد",
          "ما يحدث (بحسب المطوّر)"
        ],
        "rows": [
          {
            "الإعداد": "نماذج محلية",
            "ما يحدث (بحسب المطوّر)": "التعرف والتنقيح على حاسوبك"
          },
          {
            "الإعداد": "تعرف عبر الإنترنت",
            "ما يحدث (بحسب المطوّر)": "يُرسل الصوت إلى المزود المحدد"
          },
          {
            "الإعداد": "نموذج عبر الإنترنت مع سياق الشاشة",
            "ما يحدث (بحسب المطوّر)": "يُرسل نص النافذة النشطة"
          },
          {
            "الإعداد": "أسئلة عن الشاشة بنموذج بصري",
            "ما يحدث (بحسب المطوّر)": "تُرسل لقطات للنافذة الحالية"
          },
          {
            "الإعداد": "الحماية",
            "ما يحدث (بحسب المطوّر)": "تُتجاوز حقول كلمات المرور والتطبيقات المحظورة، وتُحجب البيانات الحساسة الشائعة افتراضيًا"
          },
          {
            "الإعداد": "خيار السجل",
            "ما يحدث (بحسب المطوّر)": "قد يحفظ الطلب كاملًا ومعه نص الشاشة"
          }
        ],
        "items": [
          "يمكن إيقاف سياق الشاشة، ويعرض التطبيق تنبيهًا عند الانتقال إلى نموذج عبر الإنترنت.",
          "لا يُذكر حساب أو خطة مدفوعة للتطبيق نفسه.",
          "تحقّق من الموافقة وقواعد جهة العمل قبل تسجيل الاجتماعات أو قراءة الشاشة، وهذه ليست مشورة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt مقارنةً بالبدائل",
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
            "التطبيق": "SayIt",
            "اختره عندما": "تريد الإملاء والترجمات وتفريغ الاجتماعات في تطبيق واحد",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "اختره عندما": "تريد أداة أخف برخصة MIT تركّز على الإملاء دون إنترنت",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "اختره عندما": "تحتاج أيضًا إلى Linux أو iPhone",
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
            "q": "هل SayIt مجاني؟",
            "a": "نعم، وهو مفتوح المصدر برخصة GPL-3.0. وقد يتقاضى المزودون عبر الإنترنت مقابل خدماتهم."
          },
          {
            "q": "هل يعمل على Linux؟",
            "a": "لا يوجد مثبّت مدرج لنظام Linux، فالإصدارات لنظام Windows وأجهزة Apple Silicon."
          },
          {
            "q": "لماذا يحذّر macOS من التطبيق؟",
            "a": "بحسب README لم يُوقّع المثبّت بشهادة مطوّر من Apple ولم يُوثّق. قرّر ما إذا كنت تثق بالمصدر وتحقّق من قيمة التحقق المنشورة."
          },
          {
            "q": "من يطوّر SayIt؟",
            "a": "المستودع والموقع يعودان إلى المطوّر الذي ينشر باسم henjicc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم النهائي",
        "content": [
          "يقدّم SayIt وظائف صوتية كثيرة بنماذج محلية دون مقابل.",
          "وفي المقابل: نسخة Mac غير موثّقة، والتنقيح المحلي يتطلب عتادًا مناسبًا، ولم نجد سياسة خصوصية. ولم يختبر PromptQuorum الدقة أو السرعة.",
          "اختره إن أردت الإملاء والترجمات دون إنترنت على جهاز Windows أو Mac وقبلت هذه النقاط."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج SayIt](https://henjicc.com/t/sayit/)",
          "[ملف README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[سجل التغييرات](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[ملف الرخصة](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[الإصدار 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[نصوص الواجهة بشأن بيانات الشاشة](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[المشكلة 72: بلاغ مستخدم](https://github.com/henjicc/say-it/issues/72)"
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
    title: "SayIt: Windows·Mac용 무료 오프라인 음성 입력",
    seoTitle: "SayIt: Windows·Mac용 무료 오프라인 음성 입력",
    intro: "SayIt(중국어 이름 说吧!)는 받아쓰기, 음성 고쳐쓰기, 자막, 회의 전사를 지원하는 오픈소스 데스크톱 음성 도구입니다. 내 컴퓨터에서 실행되는 범위, 외부로 나갈 수 있는 데이터, 설치 전 확인할 점, 다른 앱과의 차이를 정리합니다.",
    metaDescription: "SayIt은 Windows와 Apple Silicon Mac용 무료 GPL-3.0 음성 입력으로, 로컬 모델로 음성을 인식하고 글을 다듬습니다. 설정과 데이터 흐름을 다룹니다.",
    twitterDescription: "SayIt은 Windows와 Apple Silicon Mac용 무료 GPL-3.0 음성 입력으로, 로컬 모델로 음성을 인식하고 글을 다듬습니다. 설정과 데이터 흐름을 다룹니다.",
    audience: "Windows나 Apple Silicon Mac에서 오프라인으로도 쓸 수 있는 무료 받아쓰기와 자막 도구를 찾는 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "sayit 리뷰",
    targetKeywords: [
      "sayit 리뷰",
      "sayit 음성 입력",
      "오프라인 받아쓰기",
      "say-it henjicc",
      "로컬 음성 인식"
    ],
    current_models_mentioned: [
      "Qwen3-ASR",
      "SenseVoice",
      "Fun-ASR",
      "Cohere Transcribe 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**SayIt는 Windows와 Apple Silicon Mac용 무료 음성 도구(GPL-3.0)로, 내려받은 로컬 모델로 음성을 인식하고 문장을 다듬을 수 있습니다.** 온라인 업체에도 연결할 수 있습니다. 이 글은 개발자 페이지와 저장소에 근거하며 직접 테스트하지 않았습니다.",
    quickAnswerTop: {
      "ko": {
        "question": "SayIt는 오프라인에서 작동합니까?",
        "answer": "README에 따르면 로컬 음성 모델과 문장 다듬기용 SayIt-Polish 모델을 내려받으면 작동합니다. 온라인 업체는 선택 사항입니다.",
        "bullets": [
          "GPL-3.0 무료 오픈소스입니다.",
          "Windows 10/11과 macOS 15.5 이상의 Apple Silicon Mac을 지원합니다.",
          "2.2.12 버전은 2026년 12월 21일에 나왔습니다."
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
        "label": "SayIt 받기",
        "anchor": "get-it"
      },
      {
        "label": "SayIt 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "SayIt의 기능",
        "anchor": "what-is"
      },
      {
        "label": "로컬에 남는 것과 나가는 것",
        "anchor": "details"
      },
      {
        "label": "SayIt와 대안 비교",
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
            "text": "SayIt는 로컬 모델이나 직접 설정한 온라인 서비스로 어느 앱에서든 말을 글로 바꿉니다."
          },
          {
            "type": "plain-terms",
            "text": "키를 누르고 말하면 정리된 글이 입력 위치에 나타납니다. 음성이나 영상에서 자막도 만듭니다."
          }
        ],
        "items": [
          "GPL-3.0 무료 오픈소스입니다.",
          "음성 인식과 다듬기를 로컬 모델로 할 수 있습니다.",
          "로컬 다듬기는 그래픽 카드가 있으면 수월합니다.",
          "클라우드 모델을 쓰면 화면의 글자가 전송될 수 있습니다.",
          "Mac 버전은 Apple 공증을 받지 않았습니다.",
          "제품 페이지와 저장소에서 개인정보 처리방침을 찾지 못했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SayIt 받기",
        "content": [
          "**제품 페이지나 GitHub Releases에서 설치 파일을 받습니다.** 현재 버전에는 Windows x64 설치 프로그램, macOS arm64 DMG, 체크섬 파일이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "항목": "다운로드",
            "링크": "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "항목": "README",
            "링크": "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "항목": "소스 코드",
            "링크": "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "항목": "라이선스",
            "링크": "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        "note": "SayIt는 무료입니다. 본인 키로 연결한 온라인 업체의 요금은 직접 부담합니다. 2026년 12월 25일 확인."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SayIt 설치 전에",
        "content": "**설치 전에 서명, 하드웨어, 데이터 경로를 확인하십시오.**",
        "items": [
          "다운로드 버튼이 말하지 않는 점: [README](https://github.com/henjicc/say-it/blob/main/README.en.md)에 따르면 Mac 설치 파일은 애드혹 서명만 되어 있고 공증되지 않아, 처음 실행할 때 macOS가 경고합니다.",
          "알려진 한계: README는 가장 작은 로컬 다듬기 모델에도 비디오 메모리 4GB 이상을 권장합니다. 2026년 12월의 [사용자 보고](https://github.com/henjicc/say-it/issues/72)는 받아쓴 글이 완성되기 전에 전송되었다고 설명합니다.",
          "주의: PromptQuorum은 제품 페이지와 저장소에서 개인정보 처리방침을 찾지 못했습니다. 로컬 모델 패키지는 ModelScope에서 내려받습니다.",
          "대안: [Handy](/ko/power-local-llm/handy-review), [OpenWhispr](/ko/power-local-llm/openwhispr-review), [Amical](/ko/power-local-llm/amical-review).",
          "이 글의 추가 정보: 오프라인 구성, 데이터 경로, 하드웨어 요건, 서명 상태를 한곳에서 확인합니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 SayIt를 설치하거나 테스트하지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "SayIt"
        ],
        "rows": [
          {
            "속성": "버전",
            "SayIt": "2.2.12, 2026년 12월 21일"
          },
          {
            "속성": "라이선스",
            "SayIt": "GPL-3.0"
          },
          {
            "속성": "플랫폼",
            "SayIt": "Windows 10/11(64비트), Apple Silicon의 macOS 15.5 이상"
          },
          {
            "속성": "실행 위치",
            "SayIt": "로컬 모델 또는 온라인 업체"
          },
          {
            "속성": "실시간 받아쓰기",
            "SayIt": "지원(실시간 이중 언어 자막)"
          },
          {
            "속성": "CPU 전용 사용",
            "SayIt": "개발자에 따르면 일부 음성 모델은 가능"
          },
          {
            "속성": "가격",
            "SayIt": "무료"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "SayIt의 기능",
        "content": [
          "**SayIt는 받아쓴 글을 활성 입력란에 넣고 군말을 지웁니다.** 마우스를 흔들면 떠 있는 버튼이 나타나고, 선택한 글을 음성으로 고칠 수 있습니다.",
          "로컬 음성 모델에는 Qwen3-ASR, Fun-ASR, SenseVoice, Cohere Transcribe 2가 있습니다. 다듬기 모델 SayIt-Polish는 세 가지 크기입니다.",
          "음성과 영상에서 SRT나 VTT 자막을 만들고, 실시간 이중 언어 자막을 표시하며, 회의를 전사해 요약합니다.",
          "플러그인으로 온라인 서비스와 로컬 모델을 추가합니다. 제품 페이지와 문서는 중국어와 영어 중심이며 한국어판은 확인되지 않았습니다."
        ]
      },
      "details": {
        "id": "details",
        "title": "로컬에 남는 것과 나가는 것",
        "content": [
          "**README에 따르면 로컬 모델을 쓰면 네트워크 없이 작동합니다.** 아래 내용은 README와 앱 화면 문구에 근거하며, PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "columns": [
          "구성",
          "처리 방식(개발자 설명)"
        ],
        "rows": [
          {
            "구성": "로컬 모델",
            "처리 방식(개발자 설명)": "인식과 다듬기가 내 컴퓨터에서 실행"
          },
          {
            "구성": "온라인 인식",
            "처리 방식(개발자 설명)": "설정한 업체로 음성 전송"
          },
          {
            "구성": "온라인 모델과 화면 맥락",
            "처리 방식(개발자 설명)": "활성 창의 글자를 요청에 포함"
          },
          {
            "구성": "시각 모델로 화면 질문",
            "처리 방식(개발자 설명)": "현재 창의 스크린샷 전송"
          },
          {
            "구성": "보호 장치",
            "처리 방식(개발자 설명)": "비밀번호 입력란과 차단 앱은 제외, 흔한 민감 정보는 기본으로 가림"
          },
          {
            "구성": "기록 옵션",
            "처리 방식(개발자 설명)": "화면 글자를 포함한 전체 프롬프트 저장 가능"
          }
        ],
        "items": [
          "화면 맥락은 끌 수 있으며, 온라인 모델로 바꾸면 안내가 표시됩니다.",
          "앱 자체의 계정이나 유료 요금제는 설명되어 있지 않습니다.",
          "회의를 녹음하거나 화면 글자를 읽기 전에 동의와 회사 규정을 확인하십시오. 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SayIt와 대안 비교",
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
            "앱": "SayIt",
            "이럴 때 선택": "받아쓰기, 자막, 회의 전사를 한 앱에서 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "오프라인 받아쓰기에 집중한 가벼운 MIT 도구를 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "이럴 때 선택": "Linux나 iPhone도 필요할 때",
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
            "q": "SayIt는 무료입니까?",
            "a": "네, GPL-3.0 오픈소스입니다. 온라인 업체는 자체 서비스 요금을 받을 수 있습니다."
          },
          {
            "q": "Linux에서 실행됩니까?",
            "a": "Linux 설치 파일은 안내되어 있지 않습니다. Windows와 Apple Silicon Mac용입니다."
          },
          {
            "q": "macOS가 경고하는 이유는 무엇입니까?",
            "a": "README에 따르면 설치 파일은 Apple 개발자 인증서 서명도 공증도 없습니다. 출처를 신뢰할지 판단하고 공개된 체크섬을 확인하십시오."
          },
          {
            "q": "개발자는 누구입니까?",
            "a": "저장소와 웹사이트는 henjicc라는 이름으로 공개하는 개발자의 것입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "SayIt는 로컬 모델로 다양한 음성 기능을 무료로 제공합니다.",
          "반면 Mac 버전은 공증이 없고, 로컬 다듬기에는 충분한 사양이 필요하며, 개인정보 처리방침을 찾지 못했습니다. 정확도와 속도는 테스트하지 않았습니다.",
          "이 점을 받아들일 수 있고 Windows나 Mac에서 오프라인 받아쓰기와 자막을 원한다면 고려할 만합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[SayIt 제품 페이지](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[변경 기록](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[라이선스 파일](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[2.2.12 릴리스](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[화면 데이터 관련 화면 문구](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[이슈 72: 사용자 보고](https://github.com/henjicc/say-it/issues/72)"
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
