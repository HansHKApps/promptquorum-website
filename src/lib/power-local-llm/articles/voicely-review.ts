// Voicely Review: proprietary dictation app for Mac and Windows. Hybrid: cloud by default, on-device Privacy Mode in Pro.
// Slug: voicely-review
// Facts read 2026-12-21 from voicely.de/en (home, features, privacy-mode, privacy-policy, pricing, terms, imprint, faq, download). Re-read 2027-01-01 (home, privacy-mode, faq, download, pricing, privacy-policy).
// Version 0.5.0 = installer file names behind the maker's /api/download links; date = file last-modified 2026-11-25. Not hands-on tested.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-en.webp",
    title: "Voicely Review: On-Device Dictation and Cleanup in Pro",
    seoTitle: "Voicely Review: On-Device Dictation and Cleanup in Pro",
    intro: "Voicely types what you say into any text field on Mac and Windows. This review covers setup, local models, where your audio goes, what it costs, common mistakes and how it compares.",
    metaDescription: "Voicely is a dictation app for Mac and Windows. In Pro’s Privacy Mode, speech recognition and text cleanup run on your computer. Setup, price, data flow.",
    twitterDescription: "Voicely review: dictation for Mac and Windows with on-device speech recognition and text cleanup in Pro. Setup, price and data flow.",
    audience: "Mac and Windows users who want dictation in any app and need to know what runs on their own computer.",
    readTime: "3 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voicely review",
    targetKeywords: [
      "voicely review",
      "voicely",
      "local dictation app",
      "offline voice typing",
      "voicely privacy mode"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voicely’s Privacy Mode, part of the paid Pro plan, runs both speech recognition and text cleanup on your Mac or Windows PC.** The default is Cloud Mode, and login, plan and update checks still need the internet.",
    quickAnswerTop: {
      en: {
        question: "Does Voicely work fully offline?",
        answer: "Not fully. In Privacy Mode, speech recognition and text cleanup run on your computer, but login, plan checks, update checks and model downloads need the internet.",
        bullets: [
          "Privacy Mode is part of Pro, not Free.",
          "Mac (Apple Silicon and Intel) and Windows (x64 and ARM64).",
          "The company is registered in Cyprus."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Voicely",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Voicely Does",
        anchor: "what-is-voicely"
      },
      {
        label: "How to Set Up Voicely and Privacy Mode",
        anchor: "setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Local Models and Hardware",
        anchor: "local-models"
      },
      {
        label: "What Stays Local and What Does Not",
        anchor: "local-or-cloud"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely vs. Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voicely turns speech into cleaned-up text in whichever app you are typing in."
          },
          {
            type: "plain-terms",
            text: "You press a shortcut, talk, and the text appears without the ums and with fixed grammar."
          }
        ],
        items: [
          "Shortcut dictation: right Option on Mac, Ctrl+Win on Windows.",
          "Removes filler words, corrects grammar and offers several tones.",
          "Includes a personal dictionary and spoken snippets.",
          "In Privacy Mode (Pro), speech recognition and text cleanup run on your computer."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested by PromptQuorum. Based on the maker’s website, privacy policy and terms, read on 1 January 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Voicely",
        content: [
          "**Download the installer for your computer from the maker.** A new account is needed, and local models are a separate download after setup."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[voicely.de](https://www.voicely.de/en)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://www.voicely.de/en/privacy-policy)"
          },
          {
            Item: "macOS",
            Link: "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            Item: "Windows",
            Link: "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            Item: "Pricing",
            Link: "[Pricing](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "Installer version 0.5.0, dated November 25, 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Voicely"
        ],
        rows: [
          {
            Attribute: "Version",
            Voicely: "0.5.0"
          },
          {
            Attribute: "Last updated",
            Voicely: "November 25, 2026"
          },
          {
            Attribute: "Licence",
            Voicely: "Proprietary, closed source"
          },
          {
            Attribute: "Platform",
            Voicely: "macOS, Windows"
          },
          {
            Attribute: "Processing",
            Voicely: "Cloud by default; local in Privacy Mode (Pro)"
          },
          {
            Attribute: "Languages",
            Voicely: "50+ (maker figure, Pro)"
          },
          {
            Attribute: "Real-time",
            Voicely: "Live transcription in Cloud Mode"
          },
          {
            Attribute: "Free plan",
            Voicely: "5,000 words in total"
          },
          {
            Attribute: "Pro",
            Voicely: "€12 a month, or €9 a month billed yearly, plus VAT"
          },
          {
            Attribute: "Enterprise",
            Voicely: "€15 a month, or €12 a month billed yearly, plus VAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "What Voicely Does",
        content: [
          "**You dictate into email, chat, a browser or a code editor, and Voicely inserts the finished text.** It drops filler words and fixes grammar. Tones can keep your wording, make it formal or casual, or turn it into a prompt for an AI coding tool.",
          "The free allowance is a lifetime total with no monthly reset, according to the terms. Teams can share dictionaries and snippets, and an admin can require Privacy Mode for every member."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Voicely and Privacy Mode",
        content: [
          "**The order follows the maker’s download and Privacy Mode pages.**"
        ],
        numberedItems: [
          "Download the installer for your computer from the [download page](https://www.voicely.de/en/download) and create an account.",
          "Dictate into a text field: press right Option on Mac or Ctrl+Win on Windows and speak.",
          "For local use (Pro), sign in while online, open the Privacy Mode setup and select local speech recognition and text improvement.",
          "Download the models completely, finish encryption and choose a local storage location.",
          "Turn on Privacy Mode and dictate a harmless test sentence before you go offline ([Privacy Mode page](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Email.** Say the message with pauses and filler words; Voicely inserts cleaned-up text.",
          "**Names and terms.** Add them to the personal dictionary so they are spelled your way.",
          "**Teams.** An admin can turn on “Enforce Privacy Mode” for every member."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Models and Hardware",
        content: [
          "**Local models run in Privacy Mode and need RAM and free disk space.**"
        ],
        items: [
          "Available for Apple Silicon and Intel Macs and for Windows x64 and ARM64.",
          "The maker’s setup recommends embedded text improvement on Apple Silicon and a small model when RAM is limited.",
          "The maker gives no minimum RAM figure and says larger models can overload the computer."
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "What Stays Local and What Does Not",
        content: [
          "**The default Cloud Mode sends your recordings to outside providers.** The privacy policy names ElevenLabs for transcription, Deepgram as a fallback and Nebius for text cleanup, using EU endpoints. It adds that ElevenLabs may in individual cases access data from outside the EU. Cloud dictation text is kept as history in your account. The policy also says ElevenLabs keeps its own processing log in live transcription."
        ],
        columns: [
          "Function",
          "Where it runs"
        ],
        rows: [
          {
            Function: "Speech recognition, Cloud Mode",
            "Where it runs": "ElevenLabs or Deepgram"
          },
          {
            Function: "Text cleanup, Cloud Mode",
            "Where it runs": "Nebius"
          },
          {
            Function: "Speech and cleanup, Privacy Mode",
            "Where it runs": "On your computer"
          },
          {
            Function: "History, Privacy Mode",
            "Where it runs": "On your computer"
          },
          {
            Function: "Login and plan checks",
            "Where it runs": "Supabase"
          },
          {
            Function: "Update checks",
            "Where it runs": "[voicely.de](https://www.voicely.de)"
          },
          {
            Function: "Model downloads",
            "Where it runs": "Hugging Face or GitHub"
          }
        ],
        items: [
          "The policy also lists PostHog (usage analytics) and Sentry (error reports), both in the USA, for the app. It does not say that Privacy Mode turns them off.",
          "The maker says Privacy Mode is not an air-gapped system."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting Privacy Mode in the Free plan.** It is part of Pro.",
          "**Going offline before setup.** Model downloads and sign-in need the internet.",
          "**Forgetting the target app.** Text you dictate into a cloud notes app follows that app’s storage rules ([Privacy Mode page](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely vs. Alternatives",
        content: [
          "These dictation apps are also in the directory."
        ],
        columns: [
          "App",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            App: "Voicely",
            "Pick it when": "You want Mac or Windows dictation with a local mode inside a team plan",
            Price: "Freemium"
          },
          {
            App: "[Amical](/power-local-llm/amical-review)",
            "Pick it when": "You want open-source dictation with local Whisper for free",
            Price: "Freemium"
          },
          {
            App: "[Sprich](/power-local-llm/sprich-review)",
            "Pick it when": "You want a German-made app with a separate local Mac version",
            Price: "Freemium"
          },
          {
            App: "[AquaVoice](/power-local-llm/aquavoice-review)",
            "Pick it when": "You want cloud dictation that also runs on phones",
            Price: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Voicely free?",
            a: "Only to try it: the Free plan ends after 5,000 words and does not include Privacy Mode."
          },
          {
            q: "Does Voicely store my audio?",
            a: "The privacy policy says Voicely itself stores no audio recordings. Outside providers process audio in Cloud Mode."
          },
          {
            q: "Can I set up Privacy Mode without internet?",
            a: "No. Sign in and download the local models first."
          },
          {
            q: "Does it run on Linux or on phones?",
            a: "The maker lists only macOS and Windows."
          },
          {
            q: "Which law applies to the contract?",
            a: "The terms name German law, although the provider, RelationFlow Ltd., is based in Paphos, Cyprus."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Voicely suits people who like polished cloud dictation and want the option to switch to on-device processing for sensitive text.",
          "For local processing, plan for Pro, set up the models while online and expect login and update checks to keep using the internet."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Website](https://www.voicely.de/en): home page and features.",
          "[Privacy Mode](https://www.voicely.de/en/privacy-mode): what runs locally.",
          "[Privacy policy](https://www.voicely.de/en/privacy-policy): data flow and providers.",
          "[Pricing](https://www.voicely.de/en/pricing): plans and prices.",
          "[Terms](https://www.voicely.de/en/terms): free allowance and licence.",
          "[Imprint](https://www.voicely.de/en/imprint): company details.",
          "[Download](https://www.voicely.de/en/download), [FAQ](https://www.voicely.de/en/faq): installers, languages and storage."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local Voice and Audio AI Compared](/power-local-llm/local-llm-voice-audio-compared)",
          "[Local AI App Directory](/directory)"
        ]
      }
    },
    nugget: {
      angle: "On-device dictation and cleanup in Pro",
      fact: "In Privacy Mode (Pro), speech recognition and text improvement both run on the user's device (maker claim).",
      sourceUrl: "https://www.voicely.de/en/privacy-mode",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-de.webp",
    title: "Voicely Review: Diktat und Textglättung lokal mit Pro",
    seoTitle: "Voicely Review: Diktat und Textglättung lokal mit Pro",
    intro: "Voicely tippt Gesprochenes in jedes Textfeld unter Mac und Windows. Dieses Review behandelt Einrichtung, lokale Modelle, den Weg Ihrer Audiodaten, Kosten, häufige Fehler und den Vergleich.",
    metaDescription: "Voicely ist eine Diktat-App für Mac und Windows. Im Privacy Mode von Pro laufen Spracherkennung und Textkorrektur auf dem Rechner. Setup, Preis, Daten.",
    twitterDescription: "Voicely im Review: Diktat für Mac und Windows mit lokaler Spracherkennung und Textkorrektur in Pro. Setup, Preis und Datenfluss.",
    audience: "Mac- und Windows-Nutzer, die in jeder App diktieren und wissen wollen, was auf dem eigenen Rechner läuft.",
    readTime: "3 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voicely test",
    targetKeywords: [
      "voicely test",
      "voicely",
      "diktiersoftware lokale ki",
      "offline diktieren",
      "voicely privacy mode"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Im Privacy Mode von Voicely, Teil des bezahlten Pro-Tarifs, laufen Spracherkennung und Textkorrektur auf Ihrem Mac oder Windows-PC.** Voreingestellt ist der Cloud Mode, und Anmeldung, Tarif- und Updateprüfung brauchen weiterhin Internet.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Voicely komplett offline?",
        answer: "Nicht vollständig. Im Privacy Mode laufen Spracherkennung und Textkorrektur auf Ihrem Rechner, doch Anmeldung, Tarifprüfung, Updateprüfung und Modell-Download brauchen Internet.",
        bullets: [
          "Der Privacy Mode gehört zu Pro, nicht zum Gratistarif.",
          "Mac (Apple Silicon und Intel) und Windows (x64 und ARM64).",
          "Die Firma ist in Zypern registriert."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Voicely herunterladen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Voicely macht",
        anchor: "what-is-voicely"
      },
      {
        label: "Voicely und den Privacy Mode einrichten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Lokale Modelle und Hardware",
        anchor: "local-models"
      },
      {
        label: "Was lokal bleibt und was nicht",
        anchor: "local-or-cloud"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voicely macht aus Sprache bereinigten Text in der App, in der Sie gerade schreiben."
          },
          {
            type: "plain-terms",
            text: "Sie drücken eine Taste, sprechen, und der Text erscheint ohne Ähs und mit korrigierter Grammatik."
          }
        ],
        items: [
          "Diktat per Tastenkürzel: rechte Wahltaste am Mac, Strg+Win unter Windows.",
          "Entfernt Füllwörter, korrigiert Grammatik und bietet mehrere Tonlagen.",
          "Mit persönlichem Wörterbuch und gesprochenen Textbausteinen.",
          "Im Privacy Mode (Pro) laufen Spracherkennung und Textkorrektur auf Ihrem Rechner."
        ],
        callouts: [
          {
            type: "note",
            text: "Von PromptQuorum nicht praktisch getestet. Grundlage sind Website, Datenschutzerklärung und Nutzungsbedingungen des Anbieters, gelesen am 1. Januar 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Voicely herunterladen",
        content: [
          "**Laden Sie das Installationsprogramm für Ihren Rechner beim Anbieter.** Ein Konto ist nötig, lokale Modelle werden nach der Einrichtung separat geladen."
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Website",
            Link: "[voicely.de](https://www.voicely.de/de)"
          },
          {
            Eintrag: "Datenschutz",
            Link: "[Datenschutz](https://www.voicely.de/de/privacy-policy)"
          },
          {
            Eintrag: "macOS",
            Link: "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            Eintrag: "Windows",
            Link: "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            Eintrag: "Preise",
            Link: "[Preise](https://www.voicely.de/de/pricing)"
          }
        ],
        note: "Installer-Version 0.5.0 vom 25. November 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Voicely"
        ],
        rows: [
          {
            Merkmal: "Version",
            Voicely: "0.5.0"
          },
          {
            Merkmal: "Letzte Aktualisierung",
            Voicely: "25. November 2026"
          },
          {
            Merkmal: "Lizenz",
            Voicely: "Proprietär, Quellcode nicht offen"
          },
          {
            Merkmal: "Plattform",
            Voicely: "macOS, Windows"
          },
          {
            Merkmal: "Verarbeitung",
            Voicely: "Standard Cloud; lokal im Privacy Mode (Pro)"
          },
          {
            Merkmal: "Sprachen",
            Voicely: "50+ (Anbieterangabe, Pro)"
          },
          {
            Merkmal: "Echtzeit",
            Voicely: "Live-Transkription im Cloud Mode"
          },
          {
            Merkmal: "Gratistarif",
            Voicely: "insgesamt 5.000 Wörter"
          },
          {
            Merkmal: "Pro",
            Voicely: "12 € pro Monat oder 9 € bei Jahreszahlung, zzgl. MwSt."
          },
          {
            Merkmal: "Enterprise",
            Voicely: "15 € pro Monat oder 12 € bei Jahreszahlung, zzgl. MwSt."
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "Was Voicely macht",
        content: [
          "**Sie diktieren in E-Mail, Chat, Browser oder Code-Editor, und Voicely fügt den fertigen Text ein.** Füllwörter fallen weg, die Grammatik wird korrigiert. Tonlagen behalten Ihre Formulierung, machen sie förmlich oder locker oder wandeln sie in einen Prompt für KI-Programmierwerkzeuge um.",
          "Das Gratiskontingent gilt laut AGB einmalig und wird nicht monatlich erneuert. Teams können Wörterbücher und Textbausteine teilen, und Admins können den Privacy Mode für alle vorschreiben."
        ]
      },
      setup: {
        id: "setup",
        title: "Voicely und den Privacy Mode einrichten",
        content: [
          "**Die Reihenfolge folgt den Download- und Privacy-Mode-Seiten des Anbieters.**"
        ],
        numberedItems: [
          "Installer für Ihren Rechner von der [Download-Seite](https://www.voicely.de/en/download) laden und ein Konto anlegen.",
          "In einem Textfeld diktieren: rechte Wahltaste am Mac oder Strg+Win unter Windows drücken und sprechen.",
          "Für lokale Nutzung (Pro) online anmelden, die Einrichtung des Privacy Mode öffnen und lokale Spracherkennung und Textverbesserung wählen.",
          "Modelle vollständig laden, Verschlüsselung abschließen und einen lokalen Speicherort wählen.",
          "Privacy Mode aktivieren und vor dem Offline-Gehen einen harmlosen Testsatz diktieren ([Privacy-Mode-Seite](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**E-Mail.** Mit Pausen und Füllwörtern sprechen; Voicely fügt bereinigten Text ein.",
          "**Namen und Begriffe.** Ins persönliche Wörterbuch eintragen, damit die Schreibweise stimmt.",
          "**Teams.** Ein Admin kann „Enforce Privacy Mode“ für alle Mitglieder aktivieren."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle und Hardware",
        content: [
          "**Lokale Modelle laufen im Privacy Mode und brauchen Arbeitsspeicher und freien Plattenplatz.**"
        ],
        items: [
          "Verfügbar für Macs mit Apple Silicon und Intel sowie Windows x64 und ARM64.",
          "Die Einrichtung des Anbieters empfiehlt eingebettete Textverbesserung auf Apple Silicon und bei wenig RAM ein kleines Modell.",
          "Eine Mindestmenge an RAM nennt der Anbieter nicht; größere Modelle können den Rechner überlasten."
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "Was lokal bleibt und was nicht",
        content: [
          "**Der voreingestellte Cloud Mode sendet Ihre Aufnahmen an externe Dienste.** Die Datenschutzerklärung nennt ElevenLabs für die Transkription, Deepgram als Ersatz und Nebius für die Textkorrektur, jeweils über EU-Endpunkte. Sie ergänzt, dass ElevenLabs in Einzelfällen von außerhalb der EU auf Daten zugreifen kann. Texte aus Cloud-Diktaten bleiben als Verlauf in Ihrem Konto. Laut Erklärung führt ElevenLabs bei der Live-Transkription zudem ein eigenes Verarbeitungsprotokoll."
        ],
        columns: [
          "Funktion",
          "Wo sie läuft"
        ],
        rows: [
          {
            Funktion: "Spracherkennung, Cloud Mode",
            "Wo sie läuft": "ElevenLabs oder Deepgram"
          },
          {
            Funktion: "Textkorrektur, Cloud Mode",
            "Wo sie läuft": "Nebius"
          },
          {
            Funktion: "Erkennung und Korrektur, Privacy Mode",
            "Wo sie läuft": "Auf Ihrem Rechner"
          },
          {
            Funktion: "Verlauf, Privacy Mode",
            "Wo sie läuft": "Auf Ihrem Rechner"
          },
          {
            Funktion: "Anmeldung und Tarifprüfung",
            "Wo sie läuft": "Supabase"
          },
          {
            Funktion: "Updateprüfung",
            "Wo sie läuft": "[voicely.de](https://www.voicely.de)"
          },
          {
            Funktion: "Modell-Download",
            "Wo sie läuft": "Hugging Face oder GitHub"
          }
        ],
        items: [
          "Die Erklärung nennt für die App auch PostHog (Nutzungsanalyse) und Sentry (Fehlerberichte), beide in den USA. Dass der Privacy Mode sie abschaltet, sagt sie nicht.",
          "Laut Anbieter ist der Privacy Mode kein vollständig vom Netz getrenntes System."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Den Privacy Mode im Gratistarif erwarten.** Er gehört zu Pro.",
          "**Vor der Einrichtung offline gehen.** Modell-Downloads und Anmeldung brauchen Internet.",
          "**Die Ziel-App vergessen.** Text in einer Cloud-Notizen-App folgt deren Speicherregeln ([Privacy-Mode-Seite](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely und Alternativen",
        content: [
          "Diese Diktat-Apps stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "App",
          "Passt, wenn",
          "Preis"
        ],
        rows: [
          {
            App: "Voicely",
            "Passt, wenn": "Sie auf Mac oder Windows diktieren und einen lokalen Modus samt Teamtarif wollen",
            Preis: "Freemium"
          },
          {
            App: "[Amical](/de/power-local-llm/amical-review)",
            "Passt, wenn": "Sie kostenloses Open-Source-Diktat mit lokalem Whisper wollen",
            Preis: "Freemium"
          },
          {
            App: "[Sprich](/de/power-local-llm/sprich-review)",
            "Passt, wenn": "Sie eine deutsche App mit eigener lokaler Mac-Version wollen",
            Preis: "Freemium"
          },
          {
            App: "[AquaVoice](/de/power-local-llm/aquavoice-review)",
            "Passt, wenn": "Sie Cloud-Diktat auch auf dem Smartphone wollen",
            Preis: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Voicely kostenlos?",
            a: "Nur zum Ausprobieren: Der Gratistarif endet nach 5.000 Wörtern und enthält den Privacy Mode nicht."
          },
          {
            q: "Speichert Voicely meine Audiodaten?",
            a: "Laut Datenschutzerklärung speichert Voicely selbst keine Audioaufnahmen. Im Cloud Mode verarbeiten externe Anbieter das Audio."
          },
          {
            q: "Kann ich den Privacy Mode ohne Internet einrichten?",
            a: "Nein. Melden Sie sich zuerst an und laden Sie die lokalen Modelle."
          },
          {
            q: "Läuft es unter Linux oder auf dem Smartphone?",
            a: "Der Anbieter nennt nur macOS und Windows."
          },
          {
            q: "Welches Recht gilt für den Vertrag?",
            a: "Die AGB nennen deutsches Recht, obwohl der Anbieter RelationFlow Ltd. in Paphos auf Zypern sitzt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Voicely passt zu Menschen, die komfortables Cloud-Diktat mögen und für vertrauliche Texte auf Verarbeitung im Gerät umschalten möchten.",
          "Für lokale Verarbeitung brauchen Sie Pro, richten die Modelle online ein und rechnen damit, dass Anmeldung und Updateprüfung weiter das Internet nutzen."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website](https://www.voicely.de/de): Startseite und Funktionen.",
          "[Privacy Mode](https://www.voicely.de/de/privacy-mode): was lokal läuft.",
          "[Datenschutz](https://www.voicely.de/de/privacy-policy): Datenfluss und Anbieter.",
          "[Preise](https://www.voicely.de/de/pricing): Tarife und Preise.",
          "[AGB](https://www.voicely.de/de/terms): Gratiskontingent und Lizenz.",
          "[Impressum](https://www.voicely.de/de/imprint): Angaben zur Firma.",
          "[Download](https://www.voicely.de/en/download), [FAQ](https://www.voicely.de/en/faq): Installer, Sprachen und Speicherung."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale Sprach- und Audio-KI im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-es.webp",
    title: "Voicely Reseña: dictado y corrección locales con Pro",
    seoTitle: "Voicely Reseña: dictado y corrección locales con Pro",
    intro: "Voicely escribe lo que dices en cualquier campo de texto en Mac y Windows. Esta reseña trata la instalación, los modelos locales, el recorrido de tu audio, los precios, los errores comunes y la comparación.",
    metaDescription: "Voicely es una app de dictado para Mac y Windows. En el modo privado de Pro, el reconocimiento y la corrección se ejecutan en tu equipo. Precio y datos.",
    twitterDescription: "Reseña de Voicely: dictado para Mac y Windows con reconocimiento y corrección en local en Pro. Instalación, precio y datos.",
    audience: "Usuarios de Mac y Windows que quieren dictar en cualquier app y saber qué se ejecuta en su equipo.",
    readTime: "3 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voicely reseña",
    targetKeywords: [
      "voicely reseña",
      "voicely",
      "dictado ia local",
      "dictado sin conexión",
      "voicely modo privacidad"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**El Privacy Mode de Voicely, incluido en el plan de pago Pro, ejecuta el reconocimiento de voz y la corrección del texto en tu Mac o PC con Windows.** Por defecto está el Cloud Mode, y el inicio de sesión y las comprobaciones de plan y actualizaciones siguen necesitando internet.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Voicely totalmente sin conexión?",
        answer: "No del todo. En el modo de privacidad, el reconocimiento y la corrección se ejecutan en tu equipo, pero el inicio de sesión, la comprobación del plan, las actualizaciones y la descarga de modelos necesitan internet.",
        bullets: [
          "El modo de privacidad está en Pro, no en el plan gratuito.",
          "Mac (Apple Silicon e Intel) y Windows (x64 y ARM64).",
          "La empresa está registrada en Chipre."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Descargar Voicely",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Voicely",
        anchor: "what-is-voicely"
      },
      {
        label: "Cómo instalar Voicely y el Privacy Mode",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Modelos locales y hardware",
        anchor: "local-models"
      },
      {
        label: "Qué se queda en local y qué no",
        anchor: "local-or-cloud"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voicely convierte la voz en texto limpio dentro de la app en la que estés escribiendo."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo, hablas y el texto aparece sin muletillas y con la gramática corregida."
          }
        ],
        items: [
          "Dictado con atajo: Opción derecha en Mac, Ctrl+Win en Windows.",
          "Quita muletillas, corrige la gramática y ofrece varios tonos.",
          "Incluye diccionario personal y fragmentos activados por voz.",
          "En Privacy Mode (Pro), el reconocimiento y la corrección se ejecutan en tu equipo."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no lo ha probado en la práctica. Basado en la web, la política de privacidad y los términos del fabricante, leídos el 1 de enero de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descargar Voicely",
        content: [
          "**Descarga el instalador para tu equipo desde el fabricante.** Hace falta una cuenta y los modelos locales se descargan aparte tras la configuración."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[voicely.de](https://www.voicely.de/en)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad](https://www.voicely.de/en/privacy-policy)"
          },
          {
            Elemento: "macOS",
            Enlace: "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            Elemento: "Windows",
            Enlace: "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            Elemento: "Precios",
            Enlace: "[Precios](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "Instalador versión 0.5.0, con fecha 25 de noviembre de 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Voicely"
        ],
        rows: [
          {
            Atributo: "Versión",
            Voicely: "0.5.0"
          },
          {
            Atributo: "Última actualización",
            Voicely: "25 de noviembre de 2026"
          },
          {
            Atributo: "Licencia",
            Voicely: "Propietaria, código cerrado"
          },
          {
            Atributo: "Plataforma",
            Voicely: "macOS, Windows"
          },
          {
            Atributo: "Procesamiento",
            Voicely: "Nube por defecto; local en modo privacidad (Pro)"
          },
          {
            Atributo: "Idiomas",
            Voicely: "Más de 50 (cifra del fabricante, Pro)"
          },
          {
            Atributo: "Tiempo real",
            Voicely: "Transcripción en directo en modo nube"
          },
          {
            Atributo: "Plan gratuito",
            Voicely: "5.000 palabras en total"
          },
          {
            Atributo: "Pro",
            Voicely: "12 € al mes, o 9 € al mes con pago anual, más IVA"
          },
          {
            Atributo: "Enterprise",
            Voicely: "15 € al mes, o 12 € al mes con pago anual, más IVA"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "Qué hace Voicely",
        content: [
          "**Dictas en el correo, el chat, el navegador o un editor de código y Voicely inserta el texto terminado.** Elimina muletillas y corrige la gramática. Los tonos pueden respetar tus palabras, hacerlas formales o informales, o convertirlas en un prompt para herramientas de programación con IA.",
          "Según las condiciones, la cuota gratuita es un total de por vida y no se renueva cada mes. Los equipos pueden compartir diccionarios y fragmentos, y un administrador puede exigir el modo de privacidad a todos."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Voicely y el Privacy Mode",
        content: [
          "**El orden sigue las páginas de descarga y del Privacy Mode del fabricante.**"
        ],
        numberedItems: [
          "Descarga el instalador desde la [página de descarga](https://www.voicely.de/en/download) y crea una cuenta.",
          "Dicta en un campo: tecla Opción derecha en Mac o Ctrl+Win en Windows y habla.",
          "Para uso local (Pro), inicia sesión en línea, abre la configuración del Privacy Mode y elige reconocimiento y mejora locales.",
          "Descarga los modelos por completo, termina el cifrado y elige una ubicación local.",
          "Activa el Privacy Mode y dicta una frase de prueba sin datos sensibles antes de desconectarte ([página del modo](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Correo.** Habla con pausas y muletillas; Voicely inserta el texto limpio.",
          "**Nombres y términos.** Añádelos al diccionario personal para fijar la grafía.",
          "**Equipos.** Un administrador puede activar «Enforce Privacy Mode» para todos."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales y hardware",
        content: [
          "**Los modelos locales funcionan en Privacy Mode y necesitan RAM y espacio en disco.**"
        ],
        items: [
          "Disponible para Mac con Apple Silicon e Intel y para Windows x64 y ARM64.",
          "La configuración del fabricante recomienda la mejora integrada en Apple Silicon y un modelo pequeño si hay poca RAM.",
          "El fabricante no indica RAM mínima y advierte que los modelos grandes pueden saturar el equipo."
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "Qué se queda en local y qué no",
        content: [
          "**El modo nube predeterminado envía tus grabaciones a proveedores externos.** La política de privacidad cita a ElevenLabs para transcribir, Deepgram como respaldo y Nebius para corregir el texto, con puntos de acceso en la UE. Añade que ElevenLabs puede, en casos concretos, acceder a datos desde fuera de la UE. El texto dictado en la nube se guarda como historial en tu cuenta. La política añade que ElevenLabs lleva su propio registro de procesamiento en la transcripción en directo."
        ],
        columns: [
          "Función",
          "Dónde se ejecuta"
        ],
        rows: [
          {
            "Función": "Reconocimiento, modo nube",
            "Dónde se ejecuta": "ElevenLabs o Deepgram"
          },
          {
            "Función": "Corrección, modo nube",
            "Dónde se ejecuta": "Nebius"
          },
          {
            "Función": "Voz y corrección, modo privacidad",
            "Dónde se ejecuta": "En tu equipo"
          },
          {
            "Función": "Historial, modo privacidad",
            "Dónde se ejecuta": "En tu equipo"
          },
          {
            "Función": "Sesión y comprobación del plan",
            "Dónde se ejecuta": "Supabase"
          },
          {
            "Función": "Comprobación de actualizaciones",
            "Dónde se ejecuta": "[voicely.de](https://www.voicely.de)"
          },
          {
            "Función": "Descarga de modelos",
            "Dónde se ejecuta": "Hugging Face o GitHub"
          }
        ],
        items: [
          "La política cita además para la app PostHog (analítica de uso) y Sentry (informes de errores), ambos en EE. UU. No dice que el Privacy Mode los desactive.",
          "El fabricante indica que el modo de privacidad no es un sistema aislado de la red."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar el Privacy Mode en el plan gratuito.** Forma parte de Pro.",
          "**Desconectarse antes de configurar.** Descargar modelos e iniciar sesión requiere internet.",
          "**Olvidar la app de destino.** Lo que dictes en una app de notas en la nube sigue sus reglas de almacenamiento ([página del modo](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely y alternativas",
        content: [
          "Estas apps de dictado también están en el directorio."
        ],
        columns: [
          "App",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            App: "Voicely",
            "Elígela si": "Quieres dictar en Mac o Windows con modo local y plan para equipos",
            Precio: "Freemium"
          },
          {
            App: "[Amical](/es/power-local-llm/amical-review)",
            "Elígela si": "Quieres dictado de código abierto y gratuito con Whisper local",
            Precio: "Freemium"
          },
          {
            App: "[Sprich](/es/power-local-llm/sprich-review)",
            "Elígela si": "Quieres una app alemana con versión local aparte para Mac",
            Precio: "Freemium"
          },
          {
            App: "[AquaVoice](/es/power-local-llm/aquavoice-review)",
            "Elígela si": "Quieres dictado en la nube también en el móvil",
            Precio: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Voicely es gratis?",
            a: "Solo para probar: el plan gratuito termina a las 5.000 palabras y no incluye el modo de privacidad."
          },
          {
            q: "¿Voicely guarda mi audio?",
            a: "La política de privacidad dice que Voicely no almacena grabaciones. En modo nube, proveedores externos procesan el audio."
          },
          {
            q: "¿Puedo configurar el modo de privacidad sin internet?",
            a: "No. Primero inicia sesión y descarga los modelos locales."
          },
          {
            q: "¿Funciona en Linux o en el móvil?",
            a: "El fabricante solo indica macOS y Windows."
          },
          {
            q: "¿Qué ley rige el contrato?",
            a: "Las condiciones indican el derecho alemán, aunque el proveedor, RelationFlow Ltd., tiene sede en Pafos (Chipre)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Voicely encaja con quien quiere un dictado en la nube cuidado y la opción de procesar en el dispositivo los textos delicados.",
          "Para procesar en local, cuenta con Pro, configura los modelos en línea y ten presente que el inicio de sesión y las actualizaciones siguen usando internet."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web](https://www.voicely.de/en): portada y funciones.",
          "[Modo de privacidad](https://www.voicely.de/en/privacy-mode): qué se ejecuta en local.",
          "[Política de privacidad](https://www.voicely.de/en/privacy-policy): flujo de datos y proveedores.",
          "[Precios](https://www.voicely.de/en/pricing): planes y precios.",
          "[Condiciones](https://www.voicely.de/en/terms): cuota gratuita y licencia.",
          "[Aviso legal](https://www.voicely.de/en/imprint): datos de la empresa.",
          "[Descarga](https://www.voicely.de/en/download), [FAQ](https://www.voicely.de/en/faq): instaladores, idiomas y almacenamiento."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Comparativa de IA local de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-fr.webp",
    title: "Voicely Avis : dictée et correction en local avec Pro",
    seoTitle: "Voicely Avis : dictée et correction en local avec Pro",
    intro: "Voicely saisit ce que vous dites dans tout champ de texte sur Mac et Windows. Cet avis couvre l’installation, les modèles locaux, le parcours de votre audio, les prix, les erreurs courantes et la comparaison.",
    metaDescription: "Voicely est une app de dictée pour Mac et Windows. En mode confidentiel (Pro), reconnaissance et correction tournent sur votre ordinateur. Prix, données.",
    twitterDescription: "Avis sur Voicely : dictée pour Mac et Windows avec reconnaissance et correction en local dans l’offre Pro. Installation, prix, données.",
    audience: "Utilisateurs Mac et Windows qui veulent dicter partout et savoir ce qui s’exécute sur leur ordinateur.",
    readTime: "3 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis voicely",
    targetKeywords: [
      "avis voicely",
      "voicely",
      "dictée ia locale",
      "dictée hors ligne",
      "voicely mode confidentiel"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Le Privacy Mode de Voicely, inclus dans l’offre payante Pro, exécute la reconnaissance vocale et la correction du texte sur votre Mac ou PC Windows.** Le Cloud Mode est activé par défaut, et la connexion, la vérification de l’offre et des mises à jour demandent toujours Internet.",
    quickAnswerTop: {
      fr: {
        question: "Voicely fonctionne-t-il entièrement hors ligne ?",
        answer: "Pas entièrement. En mode confidentiel, la reconnaissance et la correction tournent sur votre ordinateur, mais la connexion au compte, la vérification de l’offre, les mises à jour et le téléchargement des modèles exigent internet.",
        bullets: [
          "Le mode confidentiel fait partie de Pro, pas de l’offre gratuite.",
          "Mac (Apple Silicon et Intel) et Windows (x64 et ARM64).",
          "La société est immatriculée à Chypre."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Télécharger Voicely",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Voicely",
        anchor: "what-is-voicely"
      },
      {
        label: "Installer Voicely et le Privacy Mode",
        anchor: "setup"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Modèles locaux et matériel",
        anchor: "local-models"
      },
      {
        label: "Ce qui reste local et ce qui ne l’est pas",
        anchor: "local-or-cloud"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely et ses alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voicely transforme la parole en texte propre dans l’application où vous écrivez."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci, vous parlez, et le texte apparaît sans hésitations et avec la grammaire corrigée."
          }
        ],
        items: [
          "Dictée par raccourci : Option droite sur Mac, Ctrl+Win sous Windows.",
          "Supprime les mots de remplissage, corrige la grammaire et propose plusieurs tons.",
          "Comprend un dictionnaire personnel et des extraits déclenchés à la voix.",
          "En Privacy Mode (Pro), la reconnaissance et la correction tournent sur votre ordinateur."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé en pratique par PromptQuorum. Fondé sur le site, la politique de confidentialité et les conditions de l’éditeur, lus le 1er janvier 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Télécharger Voicely",
        content: [
          "**Téléchargez l’installateur pour votre ordinateur chez l’éditeur.** Un compte est nécessaire et les modèles locaux se téléchargent à part après la configuration."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[voicely.de](https://www.voicely.de/en)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité](https://www.voicely.de/en/privacy-policy)"
          },
          {
            "Élément": "macOS",
            Lien: "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            "Élément": "Windows",
            Lien: "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            "Élément": "Tarifs",
            Lien: "[Tarifs](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "Installateur en version 0.5.0, daté du 25 novembre 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Critère",
          "Voicely"
        ],
        rows: [
          {
            "Critère": "Version",
            Voicely: "0.5.0"
          },
          {
            "Critère": "Dernière mise à jour",
            Voicely: "25 novembre 2026"
          },
          {
            "Critère": "Licence",
            Voicely: "Propriétaire, code fermé"
          },
          {
            "Critère": "Plateforme",
            Voicely: "macOS, Windows"
          },
          {
            "Critère": "Traitement",
            Voicely: "Cloud par défaut ; local en mode confidentiel (Pro)"
          },
          {
            "Critère": "Langues",
            Voicely: "Plus de 50 (chiffre de l’éditeur, Pro)"
          },
          {
            "Critère": "Temps réel",
            Voicely: "Transcription en direct en mode cloud"
          },
          {
            "Critère": "Offre gratuite",
            Voicely: "5 000 mots au total"
          },
          {
            "Critère": "Pro",
            Voicely: "12 € par mois, ou 9 € par mois en annuel, hors TVA"
          },
          {
            "Critère": "Enterprise",
            Voicely: "15 € par mois, ou 12 € par mois en annuel, hors TVA"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "Ce que fait Voicely",
        content: [
          "**Vous dictez dans un e-mail, une messagerie, un navigateur ou un éditeur de code, et Voicely insère le texte fini.** Les hésitations disparaissent et la grammaire est corrigée. Les tons peuvent garder votre formulation, la rendre formelle ou détendue, ou la transformer en prompt pour un outil de code assisté par IA.",
          "Selon les conditions, le quota gratuit est un total à vie, sans remise à zéro mensuelle. Les équipes peuvent partager dictionnaires et extraits, et un administrateur peut imposer le mode confidentiel à tous."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Voicely et le Privacy Mode",
        content: [
          "**L’ordre suit les pages de téléchargement et du Privacy Mode de l’éditeur.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur depuis la [page de téléchargement](https://www.voicely.de/en/download) et créez un compte.",
          "Dictez dans un champ : touche Option droite sur Mac ou Ctrl+Win sous Windows, puis parlez.",
          "Pour l’usage local (Pro), connectez-vous en ligne, ouvrez la configuration du Privacy Mode et choisissez la reconnaissance et l’amélioration locales.",
          "Téléchargez entièrement les modèles, terminez le chiffrement et choisissez un emplacement local.",
          "Activez le Privacy Mode et dictez une phrase d’essai sans enjeu avant de couper le réseau ([page du mode](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**E-mail.** Parlez avec pauses et hésitations ; Voicely insère un texte nettoyé.",
          "**Noms et termes.** Ajoutez-les au dictionnaire personnel pour garder votre orthographe.",
          "**Équipes.** Un administrateur peut imposer « Enforce Privacy Mode » à tous."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux et matériel",
        content: [
          "**Les modèles locaux fonctionnent en Privacy Mode et demandent de la RAM et de l’espace disque.**"
        ],
        items: [
          "Disponible pour Mac Apple Silicon et Intel et pour Windows x64 et ARM64.",
          "La configuration de l’éditeur conseille l’amélioration intégrée sur Apple Silicon et un petit modèle si la RAM est limitée.",
          "L’éditeur ne donne pas de RAM minimale et signale que les gros modèles peuvent saturer l’ordinateur."
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "Ce qui reste local et ce qui ne l’est pas",
        content: [
          "**Le mode cloud par défaut envoie vos enregistrements à des prestataires externes.** La politique de confidentialité cite ElevenLabs pour la transcription, Deepgram en secours et Nebius pour la correction, via des points d’accès dans l’UE. Elle précise qu’ElevenLabs peut, dans des cas particuliers, accéder aux données depuis l’extérieur de l’UE. Le texte dicté en mode cloud est conservé en historique dans votre compte. La politique précise aussi qu’ElevenLabs tient son propre journal de traitement en transcription en direct."
        ],
        columns: [
          "Fonction",
          "Lieu d’exécution"
        ],
        rows: [
          {
            Fonction: "Reconnaissance, mode cloud",
            "Lieu d’exécution": "ElevenLabs ou Deepgram"
          },
          {
            Fonction: "Correction, mode cloud",
            "Lieu d’exécution": "Nebius"
          },
          {
            Fonction: "Voix et correction, mode confidentiel",
            "Lieu d’exécution": "Sur votre ordinateur"
          },
          {
            Fonction: "Historique, mode confidentiel",
            "Lieu d’exécution": "Sur votre ordinateur"
          },
          {
            Fonction: "Connexion et vérification de l’offre",
            "Lieu d’exécution": "Supabase"
          },
          {
            Fonction: "Recherche de mises à jour",
            "Lieu d’exécution": "[voicely.de](https://www.voicely.de)"
          },
          {
            Fonction: "Téléchargement des modèles",
            "Lieu d’exécution": "Hugging Face ou GitHub"
          }
        ],
        items: [
          "La politique cite aussi pour l’application PostHog (analyse d’usage) et Sentry (rapports d’erreur), tous deux aux États-Unis. Elle ne dit pas que le Privacy Mode les désactive.",
          "L’éditeur précise que le mode confidentiel n’est pas un système isolé du réseau."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Attendre le Privacy Mode en offre gratuite.** Il fait partie de Pro.",
          "**Passer hors ligne avant la configuration.** Téléchargement des modèles et connexion exigent Internet.",
          "**Oublier l’application cible.** Un texte dicté dans une app de notes cloud suit ses règles de stockage ([page du mode](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely et ses alternatives",
        content: [
          "Ces applications de dictée figurent aussi dans l’annuaire."
        ],
        columns: [
          "Application",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Application: "Voicely",
            "À choisir si": "Vous voulez dicter sur Mac ou Windows avec un mode local et une offre d’équipe",
            Prix: "Freemium"
          },
          {
            Application: "[Amical](/fr/power-local-llm/amical-review)",
            "À choisir si": "Vous voulez une dictée open source gratuite avec Whisper en local",
            Prix: "Freemium"
          },
          {
            Application: "[Sprich](/fr/power-local-llm/sprich-review)",
            "À choisir si": "Vous voulez une application allemande avec une version Mac locale distincte",
            Prix: "Freemium"
          },
          {
            Application: "[AquaVoice](/fr/power-local-llm/aquavoice-review)",
            "À choisir si": "Vous voulez la dictée cloud aussi sur mobile",
            Prix: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Voicely est-il gratuit ?",
            a: "Seulement pour l’essayer : l’offre gratuite s’arrête à 5 000 mots et n’inclut pas le mode confidentiel."
          },
          {
            q: "Voicely conserve-t-il mon audio ?",
            a: "La politique de confidentialité indique que Voicely ne stocke aucun enregistrement. En mode cloud, des prestataires traitent l’audio."
          },
          {
            q: "Peut-on configurer le mode confidentiel sans internet ?",
            a: "Non. Connectez-vous d’abord et téléchargez les modèles locaux."
          },
          {
            q: "Fonctionne-t-il sous Linux ou sur mobile ?",
            a: "L’éditeur ne cite que macOS et Windows."
          },
          {
            q: "Quel droit régit le contrat ?",
            a: "Les conditions désignent le droit allemand, alors que le prestataire, RelationFlow Ltd., est établi à Paphos, à Chypre."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Voicely convient à qui apprécie une dictée cloud soignée et veut pouvoir traiter les textes sensibles sur l’appareil.",
          "Pour un traitement local, prévoyez Pro, configurez les modèles en ligne et comptez sur le fait que la connexion et les mises à jour utilisent toujours Internet."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site web](https://www.voicely.de/en): accueil et fonctions.",
          "[Mode confidentiel](https://www.voicely.de/en/privacy-mode): ce qui tourne en local.",
          "[Politique de confidentialité](https://www.voicely.de/en/privacy-policy): flux de données et prestataires.",
          "[Tarifs](https://www.voicely.de/en/pricing): offres et prix.",
          "[Conditions](https://www.voicely.de/en/terms): quota gratuit et licence.",
          "[Mentions légales](https://www.voicely.de/en/imprint): informations sur la société.",
          "[Téléchargement](https://www.voicely.de/en/download), [FAQ](https://www.voicely.de/en/faq) : installateurs, langues et stockage."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Comparatif des IA vocales et audio locales](/fr/power-local-llm/local-llm-voice-audio-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-ja.webp",
    title: "Voicelyレビュー：Proなら端末内で音声入力",
    seoTitle: "Voicelyレビュー：Proなら端末内で音声入力",
    intro: "VoicelyはMacとWindowsの任意のテキスト欄に話した内容を入力します。このレビューでは導入、ローカルモデル、音声データの行き先、料金、よくある間違い、比較を扱います。",
    metaDescription: "VoicelyはMacとWindows向けの音声入力アプリ。ProのPrivacy Modeでは音声認識と文章の整形が自分のPCで動きます。導入手順、料金、データの流れを解説。",
    twitterDescription: "Voicelyレビュー：ProのPrivacy Modeで認識も整形も端末内で動くMac・Windows向け音声入力。導入手順と料金を解説。",
    audience: "どのアプリでも音声入力したく、自分のPCで何が動くかを知りたいMac・Windowsユーザー。",
    readTime: "3分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voicely レビュー",
    targetKeywords: [
      "voicely レビュー",
      "voicely",
      "音声入力 ローカルai",
      "オフライン 音声入力",
      "voicely privacy mode"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**有料のProプランに含まれるVoicelyのPrivacy Modeは、音声認識と文章の整形の両方をMacまたはWindowsのPC上で行います。** 標準はCloud Modeで、ログイン、プラン確認、更新確認には引き続きインターネットが必要です。",
    quickAnswerTop: {
      ja: {
        question: "Voicelyは完全にオフラインで使えますか？",
        answer: "完全ではありません。Privacy Modeでは音声認識と文章の整形は自分のPCで行われますが、ログイン、プラン確認、更新確認、モデルのダウンロードにはインターネットが必要です。",
        bullets: [
          "Privacy Modeは無料プランではなくProの機能です。",
          "Mac（Apple SiliconとIntel）とWindows（x64とARM64）に対応。",
          "運営会社はキプロスで登記されています。"
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "Voicelyを入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "Voicelyでできること",
        anchor: "what-is-voicely"
      },
      {
        label: "VoicelyとPrivacy Modeの導入手順",
        anchor: "setup"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "ローカルモデルとハードウェア",
        anchor: "local-models"
      },
      {
        label: "端末内に残るものと送られるもの",
        anchor: "local-or-cloud"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "Voicelyと代替アプリ",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voicelyは、入力中のアプリに話した内容を整えた文章として入力します。"
          },
          {
            type: "plain-terms",
            text: "ショートカットを押して話すと、言いよどみが除かれ、文法が直された文章が表示されます。"
          }
        ],
        items: [
          "ショートカットで起動：Macは右Option、WindowsはCtrl+Win。",
          "つなぎ言葉を除き、文法を直し、複数の文体を選べます。",
          "個人辞書と音声で呼び出す定型文があります。",
          "Privacy Mode（Pro）では、音声認識と整形が自分のPCで動きます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumによる実機テストは行っていません。2027年1月1日に読んだ開発元のサイト、プライバシーポリシー、利用規約に基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Voicelyを入手",
        content: [
          "**お使いのPC向けのインストーラーを開発元から入手します。** アカウントが必要で、ローカルモデルは初期設定後に別途ダウンロードします。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[voicely.de](https://www.voicely.de/en)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.voicely.de/en/privacy-policy)"
          },
          {
            "項目": "macOS",
            "リンク": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            "項目": "Windows",
            "リンク": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            "項目": "料金",
            "リンク": "[料金](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "インストーラーのバージョンは0.5.0、日付は2026年11月25日です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Voicely"
        ],
        rows: [
          {
            "項目": "バージョン",
            Voicely: "0.5.0"
          },
          {
            "項目": "最終更新",
            Voicely: "2026年11月25日"
          },
          {
            "項目": "ライセンス",
            Voicely: "プロプライエタリ（非公開ソース）"
          },
          {
            "項目": "対応環境",
            Voicely: "macOS、Windows"
          },
          {
            "項目": "処理場所",
            Voicely: "標準はクラウド、Privacy Mode（Pro）は端末内"
          },
          {
            "項目": "対応言語",
            Voicely: "50以上（開発元の数値、Pro）"
          },
          {
            "項目": "リアルタイム",
            Voicely: "Cloud Modeでライブ文字起こし"
          },
          {
            "項目": "無料プラン",
            Voicely: "合計5,000語まで"
          },
          {
            "項目": "Pro",
            Voicely: "月12ユーロ、年払いは月9ユーロ（VAT別）"
          },
          {
            "項目": "Enterprise",
            Voicely: "月15ユーロ、年払いは月12ユーロ（VAT別）"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "Voicelyでできること",
        content: [
          "**メール、チャット、ブラウザー、コードエディターで話すと、整った文章が挿入されます。** つなぎ言葉を除き、文法を直します。文体は、言い回しを保つ、丁寧にする、くだけた調子にする、AIコーディングツール向けの指示文にする、などを選べます。",
          "利用規約によると無料枠は通算の上限で、毎月リセットされません。チームでは辞書と定型文を共有でき、管理者は全員にPrivacy Modeを必須にできます。"
        ]
      },
      setup: {
        id: "setup",
        title: "VoicelyとPrivacy Modeの導入手順",
        content: [
          "**順番は開発元のダウンロードページとPrivacy Modeページに従っています。**"
        ],
        numberedItems: [
          "[ダウンロードページ](https://www.voicely.de/en/download)からPC用インストーラーを入手し、アカウントを作ります。",
          "テキスト欄で入力：Macは右Option、WindowsはCtrl+Winを押して話します。",
          "ローカル利用（Pro）は、オンラインでログインしてPrivacy Modeの設定を開き、ローカルの音声認識と文章改善を選びます。",
          "モデルを最後までダウンロードし、暗号化を済ませてローカルの保存先を選びます。",
          "Privacy Modeを有効にし、オフラインにする前に機密でない文で試します（[説明](https://www.voicely.de/en/privacy-mode)）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**メール。** 間やつなぎ言葉を含めて話すと、整えた文章が入力されます。",
          "**名前や用語。** 個人辞書に登録すると表記がそろいます。",
          "**チーム。** 管理者は「Enforce Privacy Mode」で全員に適用できます。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルとハードウェア",
        content: [
          "**ローカルモデルはPrivacy Modeで動き、メモリと空き容量が必要です。**"
        ],
        items: [
          "Apple SiliconとIntelのMac、x64とARM64のWindowsに対応します。",
          "開発元の設定では、Apple Siliconは内蔵の文章改善、メモリが少ない場合は小さなモデルを推奨しています。",
          "最低メモリ容量は示されていません。大きなモデルはPCに負荷をかける可能性があります。"
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "端末内に残るものと送られるもの",
        content: [
          "**標準のCloud Modeでは、録音が外部事業者に送られます。** プライバシーポリシーは、文字起こしにElevenLabs、予備にDeepgram、文章の整形にNebiusを挙げ、いずれもEUのエンドポイントを使うとしています。あわせて、ElevenLabsが個別の場合にEU外からデータにアクセスする可能性があると記しています。クラウドで入力した文章はアカウントに履歴として残ります。ポリシーによると、ライブ文字起こしではElevenLabsが独自の処理ログも保持します。"
        ],
        columns: [
          "機能",
          "処理場所"
        ],
        rows: [
          {
            "機能": "音声認識（Cloud Mode）",
            "処理場所": "ElevenLabsまたはDeepgram"
          },
          {
            "機能": "文章の整形（Cloud Mode）",
            "処理場所": "Nebius"
          },
          {
            "機能": "認識と整形（Privacy Mode）",
            "処理場所": "自分のPC"
          },
          {
            "機能": "履歴（Privacy Mode）",
            "処理場所": "自分のPC"
          },
          {
            "機能": "ログインとプラン確認",
            "処理場所": "Supabase"
          },
          {
            "機能": "更新確認",
            "処理場所": "[voicely.de](https://www.voicely.de)"
          },
          {
            "機能": "モデルのダウンロード",
            "処理場所": "Hugging FaceまたはGitHub"
          }
        ],
        items: [
          "ポリシーはアプリについてPostHog（利用分析）とSentry（エラー報告）も挙げています（いずれも米国）。Privacy Modeで無効になるとは書かれていません。",
          "開発元は、Privacy Modeはネットワークから完全に隔離された仕組みではないとしています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**無料プランでPrivacy Modeを期待する。** Proの機能です。",
          "**設定前にオフラインにする。** モデルの取得とログインには通信が必要です。",
          "**入力先を忘れる。** クラウドのメモアプリに入力した文章は、そのアプリの保存ルールに従います（[説明](https://www.voicely.de/en/privacy-mode)）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicelyと代替アプリ",
        content: [
          "次の音声入力アプリもディレクトリに掲載しています。"
        ],
        columns: [
          "アプリ",
          "向いている人",
          "料金"
        ],
        rows: [
          {
            "アプリ": "Voicely",
            "向いている人": "MacかWindowsで、ローカルモードとチームプランの両方が欲しい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
            "向いている人": "ローカルのWhisperを使う無料のオープンソースが欲しい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Sprich](/ja/power-local-llm/sprich-review)",
            "向いている人": "Mac用ローカル版が別にあるドイツ製アプリが欲しい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[AquaVoice](/ja/power-local-llm/aquavoice-review)",
            "向いている人": "スマートフォンでもクラウド音声入力を使いたい",
            "料金": "フリーミアム"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Voicelyは無料ですか？",
            a: "お試し用です。無料プランは5,000語で終了し、Privacy Modeは含まれません。"
          },
          {
            q: "音声は保存されますか？",
            a: "プライバシーポリシーによると、Voicely自体は録音を保存しません。Cloud Modeでは外部事業者が音声を処理します。"
          },
          {
            q: "Privacy Modeはインターネットなしで設定できますか？",
            a: "できません。先にログインし、ローカルモデルをダウンロードしてください。"
          },
          {
            q: "Linuxやスマートフォンで使えますか？",
            a: "開発元が挙げているのはmacOSとWindowsのみです。"
          },
          {
            q: "契約に適用される法律は？",
            a: "利用規約はドイツ法を指定していますが、提供会社RelationFlow Ltd.の所在地はキプロスのパフォスです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "完成度を重視したクラウド音声入力を使いつつ、機密性の高い文章は端末内処理に切り替えたい人に向いています。",
          "ローカル処理を使うにはProが必要です。モデルはオンラインで準備し、ログインと更新確認は引き続き通信する前提で使ってください。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[公式サイト](https://www.voicely.de/en): トップページと機能。",
          "[Privacy Mode](https://www.voicely.de/en/privacy-mode): 端末内で動く処理。",
          "[プライバシーポリシー](https://www.voicely.de/en/privacy-policy): データの流れと事業者。",
          "[料金](https://www.voicely.de/en/pricing): プランと料金。",
          "[利用規約](https://www.voicely.de/en/terms): 無料枠とライセンス。",
          "[事業者情報](https://www.voicely.de/en/imprint): 会社情報。",
          "[ダウンロード](https://www.voicely.de/en/download)、[FAQ](https://www.voicely.de/en/faq)：インストーラー、対応言語、保存。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカル音声AIの比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
          "[ローカルAIアプリ ディレクトリ](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-zh.webp",
    title: "Voicely 评测：Pro 版可在本机完成听写与润色",
    seoTitle: "Voicely 评测：Pro 版可在本机完成听写与润色",
    intro: "Voicely 把你说的话输入到 Mac 和 Windows 的任意文本框中。本评测涵盖安装、本地模型、音频去向、价格、常见错误和对比。",
    metaDescription: "Voicely 是适用于 Mac 和 Windows 的听写应用。Pro 版隐私模式下，语音识别和文字润色都在你的电脑上运行。本文介绍安装步骤、价格和数据流向。",
    twitterDescription: "Voicely 评测：Pro 版可在本机完成语音识别与文字润色的 Mac 和 Windows 听写应用，附安装步骤与价格。",
    audience: "想在任意应用中听写、并想知道哪些处理在自己电脑上完成的 Mac 和 Windows 用户。",
    readTime: "阅读约3分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voicely 评测",
    targetKeywords: [
      "voicely 评测",
      "voicely",
      "本地ai语音输入",
      "离线听写",
      "voicely 隐私模式"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Voicely 付费 Pro 套餐的隐私模式（Privacy Mode）让语音识别和文字润色都在你的 Mac 或 Windows 电脑上完成。** 默认是云端模式，登录、套餐检查和更新检查仍需要联网。",
    quickAnswerTop: {
      zh: {
        question: "Voicely 能完全离线使用吗？",
        answer: "不能完全离线。隐私模式下语音识别和文字润色在电脑上完成，但登录、套餐校验、更新检查和模型下载仍需联网。",
        bullets: [
          "隐私模式属于 Pro，免费套餐不包含。",
          "支持 Mac（Apple Silicon 和 Intel）与 Windows（x64 和 ARM64）。",
          "运营公司注册于塞浦路斯。"
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "简要回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Voicely",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "Voicely 的功能",
        anchor: "what-is-voicely"
      },
      {
        label: "安装 Voicely 并启用隐私模式",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "本地模型与硬件",
        anchor: "local-models"
      },
      {
        label: "哪些留在本地，哪些不是",
        anchor: "local-or-cloud"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely 与替代应用",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voicely 把语音整理成通顺文字，直接输入到你正在使用的应用里。"
          },
          {
            type: "plain-terms",
            text: "按下快捷键开口说话，文字随即出现，去掉了语气词并修正了语法。"
          }
        ],
        items: [
          "快捷键听写：Mac 为右 Option 键，Windows 为 Ctrl+Win。",
          "去除口头语、修正语法，并提供多种语气。",
          "带个人词典和语音触发的常用语片段。",
          "在隐私模式（Pro）下，语音识别和润色在你的电脑上运行。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未进行实机测试。内容依据 2027 年 1 月 1 日阅读的开发商官网、隐私政策和条款。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Voicely",
        content: [
          "**从开发商处下载适合你电脑的安装程序。** 需要注册账户，本地模型在设置后另行下载。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[voicely.de](https://www.voicely.de/en)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.voicely.de/en/privacy-policy)"
          },
          {
            "项目": "macOS",
            "链接": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            "项目": "Windows",
            "链接": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            "项目": "价格",
            "链接": "[价格](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "安装包版本 0.5.0，日期为 2026 年 11 月 25 日。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Voicely"
        ],
        rows: [
          {
            "项目": "版本",
            Voicely: "0.5.0"
          },
          {
            "项目": "最近更新",
            Voicely: "2026年11月25日"
          },
          {
            "项目": "许可证",
            Voicely: "专有软件，闭源"
          },
          {
            "项目": "平台",
            Voicely: "macOS、Windows"
          },
          {
            "项目": "处理方式",
            Voicely: "默认云端；隐私模式（Pro）下本地处理"
          },
          {
            "项目": "语言",
            Voicely: "50 种以上（开发商数据，Pro）"
          },
          {
            "项目": "实时",
            Voicely: "云端模式支持实时转写"
          },
          {
            "项目": "免费套餐",
            Voicely: "累计 5,000 词"
          },
          {
            "项目": "Pro",
            Voicely: "每月 12 欧元，按年付每月 9 欧元（不含增值税）"
          },
          {
            "项目": "Enterprise",
            Voicely: "每月 15 欧元，按年付每月 12 欧元（不含增值税）"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "Voicely 的功能",
        content: [
          "**你可以在邮件、聊天、浏览器或代码编辑器中听写，Voicely 会插入整理好的文字。** 它去掉语气词并修正语法。语气选项可以保留原话、改为正式或随意风格，或整理成给 AI 编程工具的提示词。",
          "根据服务条款，免费额度为终身总量，不按月重置。团队可共享词典和片段，管理员可要求全员启用隐私模式。"
        ]
      },
      setup: {
        id: "setup",
        title: "安装 Voicely 并启用隐私模式",
        content: [
          "**步骤顺序依据开发商的下载页和隐私模式页面。**"
        ],
        numberedItems: [
          "从[下载页](https://www.voicely.de/en/download)下载适合你电脑的安装包并注册账户。",
          "在文本框中听写：Mac 按右 Option 键，Windows 按 Ctrl+Win，然后说话。",
          "本地使用（Pro）时，先联网登录，打开隐私模式设置，选择本地语音识别和文本改进。",
          "完整下载模型，完成加密设置并选择本地存储位置。",
          "启用隐私模式，断网前先用无敏感内容的句子试一次（[说明](https://www.voicely.de/en/privacy-mode)）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**邮件。** 带停顿和口头语说话，Voicely 插入整理后的文字。",
          "**姓名和术语。** 加入个人词典，固定写法。",
          "**团队。** 管理员可为所有成员开启“Enforce Privacy Mode”。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型与硬件",
        content: [
          "**本地模型在隐私模式下运行，需要内存和磁盘空间。**"
        ],
        items: [
          "支持 Apple Silicon 和 Intel 的 Mac，以及 x64 和 ARM64 的 Windows。",
          "开发商的设置建议在 Apple Silicon 上使用内置文本改进，内存有限时选小模型。",
          "开发商未给出最低内存要求，并称较大模型可能让电脑不堪重负。"
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "哪些留在本地，哪些不是",
        content: [
          "**默认的云端模式会把录音发送给外部服务商。** 隐私政策列出 ElevenLabs 负责转写、Deepgram 作为备用、Nebius 负责文字润色，均使用欧盟端点。政策同时说明，ElevenLabs 在个别情况下可能从欧盟以外访问数据。云端听写的文字会作为历史记录保存在账户中。政策还说明，实时转写时 ElevenLabs 会保留自己的处理日志。"
        ],
        columns: [
          "功能",
          "运行位置"
        ],
        rows: [
          {
            "功能": "语音识别（云端模式）",
            "运行位置": "ElevenLabs 或 Deepgram"
          },
          {
            "功能": "文字润色（云端模式）",
            "运行位置": "Nebius"
          },
          {
            "功能": "识别与润色（隐私模式）",
            "运行位置": "你的电脑"
          },
          {
            "功能": "历史记录（隐私模式）",
            "运行位置": "你的电脑"
          },
          {
            "功能": "登录与套餐校验",
            "运行位置": "Supabase"
          },
          {
            "功能": "更新检查",
            "运行位置": "[voicely.de](https://www.voicely.de)"
          },
          {
            "功能": "模型下载",
            "运行位置": "Hugging Face 或 GitHub"
          }
        ],
        items: [
          "政策还列出应用使用 PostHog（使用分析）和 Sentry（错误报告），两者均在美国。政策并未说明隐私模式会关闭它们。",
          "开发商表示，隐私模式并非与网络完全隔离的系统。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为免费版包含隐私模式。** 它属于 Pro。",
          "**未设置就断网。** 下载模型和登录都需要联网。",
          "**忽略目标应用。** 听写到云笔记应用里的文字按该应用的存储规则处理（[说明](https://www.voicely.de/en/privacy-mode)）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely 与替代应用",
        content: [
          "以下听写应用同样收录在目录中。"
        ],
        columns: [
          "应用",
          "适合情况",
          "价格"
        ],
        rows: [
          {
            "应用": "Voicely",
            "适合情况": "需要在 Mac 或 Windows 上听写，并要本地模式和团队套餐",
            "价格": "免费增值"
          },
          {
            "应用": "[Amical](/zh/power-local-llm/amical-review)",
            "适合情况": "想要使用本地 Whisper 的免费开源听写",
            "价格": "免费增值"
          },
          {
            "应用": "[Sprich](/zh/power-local-llm/sprich-review)",
            "适合情况": "想要另有 Mac 本地版的德国应用",
            "价格": "免费增值"
          },
          {
            "应用": "[AquaVoice](/zh/power-local-llm/aquavoice-review)",
            "适合情况": "希望在手机上也能使用云端听写",
            "价格": "免费增值"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Voicely 免费吗？",
            a: "只适合试用：免费套餐用满 5,000 词即结束，且不含隐私模式。"
          },
          {
            q: "Voicely 会保存我的音频吗？",
            a: "隐私政策称 Voicely 自身不保存录音。云端模式下由外部服务商处理音频。"
          },
          {
            q: "没有网络能设置隐私模式吗？",
            a: "不能。需先登录并下载本地模型。"
          },
          {
            q: "能在 Linux 或手机上用吗？",
            a: "开发商只列出了 macOS 和 Windows。"
          },
          {
            q: "合同适用哪国法律？",
            a: "条款指定德国法律，而服务提供方 RelationFlow Ltd. 位于塞浦路斯帕福斯。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "适合喜欢成熟的云端听写、并希望在处理敏感文字时切换到本机处理的人。",
          "要在本地处理，需要 Pro；请联网完成模型设置，并预期登录和更新检查仍会联网。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[官网](https://www.voicely.de/en): 首页与功能。",
          "[隐私模式](https://www.voicely.de/en/privacy-mode): 本地运行的内容。",
          "[隐私政策](https://www.voicely.de/en/privacy-policy): 数据流向与服务商。",
          "[价格](https://www.voicely.de/en/pricing): 套餐与价格。",
          "[服务条款](https://www.voicely.de/en/terms): 免费额度与许可。",
          "[法律声明](https://www.voicely.de/en/imprint): 公司信息。",
          "[下载](https://www.voicely.de/en/download)、[FAQ](https://www.voicely.de/en/faq)：安装包、语言与存储。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地语音与音频 AI 对比](/zh/power-local-llm/local-llm-voice-audio-compared)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-pt.webp",
    title: "Voicely Análise: ditado e correção locais no Pro",
    seoTitle: "Voicely Análise: ditado e correção locais no Pro",
    intro: "O Voicely digita o que você fala em qualquer campo de texto no Mac e no Windows. Esta análise aborda instalação, modelos locais, o caminho do seu áudio, preços, erros comuns e comparação.",
    metaDescription: "Voicely é um app de ditado para Mac e Windows. No modo privado do Pro, reconhecimento e correção rodam no seu computador. Instalação, preço e dados.",
    twitterDescription: "Análise do Voicely: ditado para Mac e Windows com reconhecimento e correção locais no Pro. Instalação, preço e fluxo de dados.",
    audience: "Usuários de Mac e Windows que querem ditar em qualquer app e saber o que roda no próprio computador.",
    readTime: "3 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voicely análise",
    targetKeywords: [
      "voicely análise",
      "voicely",
      "ditado ia local",
      "ditado offline",
      "voicely modo privacidade"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Privacy Mode do Voicely, parte do plano pago Pro, executa o reconhecimento de fala e a correção do texto no seu Mac ou PC com Windows.** O padrão é o Cloud Mode, e o login e as verificações de plano e atualização continuam precisando de internet.",
    quickAnswerTop: {
      pt: {
        question: "O Voicely funciona totalmente offline?",
        answer: "Não totalmente. No modo de privacidade, o reconhecimento e a correção rodam no computador, mas login, verificação do plano, atualizações e download de modelos precisam de internet.",
        bullets: [
          "O modo de privacidade faz parte do Pro, não do plano gratuito.",
          "Mac (Apple Silicon e Intel) e Windows (x64 e ARM64).",
          "A empresa é registrada no Chipre."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Baixar o Voicely",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Voicely faz",
        anchor: "what-is-voicely"
      },
      {
        label: "Como instalar o Voicely e o Privacy Mode",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Modelos locais e hardware",
        anchor: "local-models"
      },
      {
        label: "O que fica local e o que não fica",
        anchor: "local-or-cloud"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Voicely transforma fala em texto limpo no app em que você está escrevendo."
          },
          {
            type: "plain-terms",
            text: "Você pressiona um atalho, fala, e o texto aparece sem vícios de linguagem e com a gramática corrigida."
          }
        ],
        items: [
          "Ditado por atalho: Option direita no Mac, Ctrl+Win no Windows.",
          "Remove palavras de preenchimento, corrige a gramática e oferece vários tons.",
          "Inclui dicionário pessoal e trechos acionados por voz.",
          "No Privacy Mode (Pro), o reconhecimento e a correção rodam no seu computador."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática pela PromptQuorum. Baseado no site, na política de privacidade e nos termos do fabricante, lidos em 1 de janeiro de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o Voicely",
        content: [
          "**Baixe o instalador para o seu computador no site do fabricante.** É preciso ter conta, e os modelos locais são baixados à parte depois da configuração."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[voicely.de](https://www.voicely.de/en)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade](https://www.voicely.de/en/privacy-policy)"
          },
          {
            Item: "macOS",
            Link: "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            Item: "Windows",
            Link: "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            Item: "Preços",
            Link: "[Preços](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "Instalador na versão 0.5.0, de 25 de novembro de 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Voicely"
        ],
        rows: [
          {
            Atributo: "Versão",
            Voicely: "0.5.0"
          },
          {
            Atributo: "Última atualização",
            Voicely: "25 de novembro de 2026"
          },
          {
            Atributo: "Licença",
            Voicely: "Proprietária, código fechado"
          },
          {
            Atributo: "Plataforma",
            Voicely: "macOS, Windows"
          },
          {
            Atributo: "Processamento",
            Voicely: "Nuvem por padrão; local no modo de privacidade (Pro)"
          },
          {
            Atributo: "Idiomas",
            Voicely: "Mais de 50 (número do fabricante, Pro)"
          },
          {
            Atributo: "Tempo real",
            Voicely: "Transcrição ao vivo no modo nuvem"
          },
          {
            Atributo: "Plano gratuito",
            Voicely: "5.000 palavras no total"
          },
          {
            Atributo: "Pro",
            Voicely: "12 € por mês, ou 9 € por mês no anual, mais IVA"
          },
          {
            Atributo: "Enterprise",
            Voicely: "15 € por mês, ou 12 € por mês no anual, mais IVA"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "O que o Voicely faz",
        content: [
          "**Você dita no e-mail, no chat, no navegador ou num editor de código, e o Voicely insere o texto pronto.** Ele tira vícios de linguagem e corrige a gramática. Os tons podem manter suas palavras, deixá-las formais ou descontraídas, ou virar um prompt para ferramentas de programação com IA.",
          "Segundo os termos, a cota gratuita é um total vitalício, sem renovação mensal. Equipes podem compartilhar dicionários e trechos, e um administrador pode exigir o modo de privacidade de todos."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Voicely e o Privacy Mode",
        content: [
          "**A ordem segue as páginas de download e do Privacy Mode do fabricante.**"
        ],
        numberedItems: [
          "Baixe o instalador na [página de download](https://www.voicely.de/en/download) e crie uma conta.",
          "Dite em um campo: tecla Option direita no Mac ou Ctrl+Win no Windows e fale.",
          "Para uso local (Pro), faça login online, abra a configuração do Privacy Mode e escolha reconhecimento e melhoria locais.",
          "Baixe os modelos por completo, conclua a criptografia e escolha um local de armazenamento.",
          "Ative o Privacy Mode e dite uma frase de teste sem dados sensíveis antes de ficar offline ([página do modo](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**E-mail.** Fale com pausas e vícios de linguagem; o Voicely insere o texto limpo.",
          "**Nomes e termos.** Adicione-os ao dicionário pessoal para manter a grafia.",
          "**Equipes.** Um administrador pode ativar \"Enforce Privacy Mode\" para todos."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais e hardware",
        content: [
          "**Os modelos locais rodam no Privacy Mode e precisam de RAM e espaço em disco.**"
        ],
        items: [
          "Disponível para Macs com Apple Silicon e Intel e para Windows x64 e ARM64.",
          "A configuração do fabricante recomenda a melhoria embutida no Apple Silicon e um modelo pequeno quando a RAM é limitada.",
          "O fabricante não informa RAM mínima e avisa que modelos grandes podem sobrecarregar o computador."
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "O que fica local e o que não fica",
        content: [
          "**O modo nuvem padrão envia suas gravações a fornecedores externos.** A política de privacidade cita a ElevenLabs para transcrição, a Deepgram como reserva e a Nebius para correção, com endpoints na UE. Ela acrescenta que a ElevenLabs pode, em casos específicos, acessar dados de fora da UE. O texto ditado na nuvem fica no histórico da sua conta. A política diz ainda que a ElevenLabs mantém um registro próprio de processamento na transcrição ao vivo."
        ],
        columns: [
          "Função",
          "Onde roda"
        ],
        rows: [
          {
            "Função": "Reconhecimento, modo nuvem",
            "Onde roda": "ElevenLabs ou Deepgram"
          },
          {
            "Função": "Correção, modo nuvem",
            "Onde roda": "Nebius"
          },
          {
            "Função": "Voz e correção, modo de privacidade",
            "Onde roda": "No seu computador"
          },
          {
            "Função": "Histórico, modo de privacidade",
            "Onde roda": "No seu computador"
          },
          {
            "Função": "Login e verificação do plano",
            "Onde roda": "Supabase"
          },
          {
            "Função": "Busca de atualizações",
            "Onde roda": "[voicely.de](https://www.voicely.de)"
          },
          {
            "Função": "Download de modelos",
            "Onde roda": "Hugging Face ou GitHub"
          }
        ],
        items: [
          "A política também cita para o app a PostHog (análise de uso) e a Sentry (relatórios de erro), ambas nos EUA. Ela não diz que o Privacy Mode as desliga.",
          "O fabricante diz que o modo de privacidade não é um sistema isolado da rede."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar o Privacy Mode no plano gratuito.** Ele faz parte do Pro.",
          "**Ficar offline antes de configurar.** Baixar modelos e fazer login exigem internet.",
          "**Esquecer o app de destino.** O que você dita em um app de notas na nuvem segue as regras de armazenamento dele ([página do modo](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely e alternativas",
        content: [
          "Estes apps de ditado também estão no diretório."
        ],
        columns: [
          "App",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            App: "Voicely",
            "Escolha se": "Você quer ditar no Mac ou Windows com modo local e plano para equipes",
            "Preço": "Freemium"
          },
          {
            App: "[Amical](/pt/power-local-llm/amical-review)",
            "Escolha se": "Você quer ditado de código aberto e gratuito com Whisper local",
            "Preço": "Freemium"
          },
          {
            App: "[Sprich](/pt/power-local-llm/sprich-review)",
            "Escolha se": "Você quer um app alemão com versão local separada para Mac",
            "Preço": "Freemium"
          },
          {
            App: "[AquaVoice](/pt/power-local-llm/aquavoice-review)",
            "Escolha se": "Você quer ditado na nuvem também no celular",
            "Preço": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Voicely é grátis?",
            a: "Só para experimentar: o plano gratuito acaba em 5.000 palavras e não inclui o modo de privacidade."
          },
          {
            q: "O Voicely guarda meu áudio?",
            a: "A política de privacidade diz que o Voicely não armazena gravações. No modo nuvem, fornecedores externos processam o áudio."
          },
          {
            q: "Dá para configurar o modo de privacidade sem internet?",
            a: "Não. Primeiro faça login e baixe os modelos locais."
          },
          {
            q: "Roda no Linux ou no celular?",
            a: "O fabricante cita apenas macOS e Windows."
          },
          {
            q: "Que lei rege o contrato?",
            a: "Os termos indicam a lei alemã, embora o fornecedor, RelationFlow Ltd., fique em Pafos, no Chipre."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Voicely combina com quem gosta de um ditado na nuvem bem acabado e quer a opção de processar textos sensíveis no aparelho.",
          "Para processar localmente, conte com o Pro, configure os modelos online e saiba que login e atualizações continuam usando a internet."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site](https://www.voicely.de/en): página inicial e recursos.",
          "[Modo de privacidade](https://www.voicely.de/en/privacy-mode): o que roda localmente.",
          "[Política de privacidade](https://www.voicely.de/en/privacy-policy): fluxo de dados e fornecedores.",
          "[Preços](https://www.voicely.de/en/pricing): planos e preços.",
          "[Termos](https://www.voicely.de/en/terms): cota gratuita e licença.",
          "[Impressum](https://www.voicely.de/en/imprint): dados da empresa.",
          "[Download](https://www.voicely.de/en/download), [FAQ](https://www.voicely.de/en/faq): instaladores, idiomas e armazenamento."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Comparativo de IA local de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-ar.webp",
    title: "مراجعة Voicely: إملاء وتنقيح على جهازك مع Pro",
    seoTitle: "مراجعة Voicely: إملاء وتنقيح على جهازك مع Pro",
    intro: "يكتب Voicely ما تقوله في أي حقل نصي على Mac وWindows. تتناول هذه المراجعة الإعداد والنماذج المحلية ومسار الصوت والأسعار والأخطاء الشائعة والمقارنة.",
    metaDescription: "Voicely تطبيق إملاء لأجهزة Mac وWindows. في وضع الخصوصية ضمن Pro يعمل التعرف على الكلام وتنقيح النص على حاسوبك. خطوات الإعداد والسعر ومسار البيانات.",
    twitterDescription: "مراجعة Voicely: إملاء لأجهزة Mac وWindows مع تعرف وتنقيح على الجهاز في Pro. الإعداد والسعر ومسار البيانات.",
    audience: "مستخدمو Mac وWindows الذين يريدون الإملاء في أي تطبيق ومعرفة ما يعمل على أجهزتهم.",
    readTime: "3 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة voicely",
    targetKeywords: [
      "مراجعة voicely",
      "voicely",
      "إملاء بالذكاء الاصطناعي المحلي",
      "إملاء دون إنترنت",
      "وضع الخصوصية voicely"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**وضع الخصوصية في Voicely، ضمن خطة Pro المدفوعة، ينفّذ التعرف على الكلام وتنقيح النص على جهاز Mac أو Windows لديك.** الوضع الافتراضي سحابي، ويظل تسجيل الدخول والتحقق من الخطة والتحديثات يتطلب الإنترنت.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Voicely دون اتصال تمامًا؟",
        answer: "ليس تمامًا. في وضع الخصوصية يجري التعرف على الكلام وتحسين النص على حاسوبك، لكن تسجيل الدخول والتحقق من الخطة والتحديثات وتنزيل النماذج تحتاج إلى الإنترنت.",
        bullets: [
          "وضع الخصوصية ضمن خطة Pro وليس في الخطة المجانية.",
          "يدعم Mac (Apple Silicon وIntel) وWindows (x64 وARM64).",
          "الشركة مسجلة في قبرص."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Voicely",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل Voicely",
        anchor: "what-is-voicely"
      },
      {
        label: "إعداد Voicely ووضع الخصوصية",
        anchor: "setup"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "النماذج المحلية والعتاد",
        anchor: "local-models"
      },
      {
        label: "ما يبقى محليًا وما لا يبقى",
        anchor: "local-or-cloud"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يحوّل Voicely الكلام إلى نص منقّح داخل التطبيق الذي تكتب فيه."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا وتتحدث فيظهر النص دون كلمات الحشو وبقواعد مصححة."
          }
        ],
        items: [
          "إملاء باختصار: مفتاح Option الأيمن على Mac وCtrl+Win على Windows.",
          "يحذف كلمات الحشو ويصحح القواعد ويوفر عدة أساليب.",
          "يتضمن قاموسًا شخصيًا ومقاطع نصية تُستدعى بالصوت.",
          "في وضع الخصوصية (Pro) يعمل التعرف على الكلام والتنقيح على حاسوبك."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبره PromptQuorum عمليًا. يستند إلى موقع المطور وسياسة الخصوصية والشروط كما قُرئت في 1 يناير 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Voicely",
        content: [
          "**نزّل برنامج التثبيت المناسب لحاسوبك من المطور.** يلزم حساب، وتُنزَّل النماذج المحلية بشكل منفصل بعد الإعداد."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[voicely.de](https://www.voicely.de/en)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.voicely.de/en/privacy-policy)"
          },
          {
            "العنصر": "macOS",
            "الرابط": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            "العنصر": "Windows",
            "الرابط": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[الأسعار](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "إصدار المثبّت 0.5.0 بتاريخ 25 نوفمبر 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "الخاصية",
          "Voicely"
        ],
        rows: [
          {
            "الخاصية": "الإصدار",
            Voicely: "0.5.0"
          },
          {
            "الخاصية": "آخر تحديث",
            Voicely: "25 نوفمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            Voicely: "احتكاري مغلق المصدر"
          },
          {
            "الخاصية": "المنصة",
            Voicely: "macOS وWindows"
          },
          {
            "الخاصية": "المعالجة",
            Voicely: "سحابية افتراضيًا، ومحلية في وضع الخصوصية (Pro)"
          },
          {
            "الخاصية": "اللغات",
            Voicely: "أكثر من 50 (حسب المطور، Pro)"
          },
          {
            "الخاصية": "الوقت الفعلي",
            Voicely: "نسخ مباشر في الوضع السحابي"
          },
          {
            "الخاصية": "الخطة المجانية",
            Voicely: "5,000 كلمة إجمالًا"
          },
          {
            "الخاصية": "Pro",
            Voicely: "12 يورو شهريًا، أو 9 يورو شهريًا عند الدفع سنويًا، دون ضريبة القيمة المضافة"
          },
          {
            "الخاصية": "Enterprise",
            Voicely: "15 يورو شهريًا، أو 12 يورو شهريًا عند الدفع سنويًا، دون ضريبة القيمة المضافة"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "ماذا يفعل Voicely",
        content: [
          "**تملي في البريد أو المحادثة أو المتصفح أو محرر الشيفرة، فيدرج Voicely النص جاهزًا.** يحذف كلمات الحشو ويصحح القواعد. ويمكن للأساليب أن تحافظ على صياغتك أو تجعلها رسمية أو عفوية أو تحولها إلى موجّه لأدوات البرمجة بالذكاء الاصطناعي.",
          "وفقًا للشروط، الحصة المجانية مجموع مدى الحياة ولا تتجدد شهريًا. ويمكن للفرق مشاركة القواميس والمقاطع، ويمكن للمسؤول فرض وضع الخصوصية على الجميع."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد Voicely ووضع الخصوصية",
        content: [
          "**الترتيب يتبع صفحتي التنزيل ووضع الخصوصية لدى المطور.**"
        ],
        numberedItems: [
          "نزّل المثبّت المناسب من [صفحة التنزيل](https://www.voicely.de/en/download) وأنشئ حسابًا.",
          "أملِ في حقل نصي: اضغط Option الأيمن على Mac أو Ctrl+Win على Windows ثم تكلّم.",
          "للاستخدام المحلي (Pro) سجّل الدخول وأنت متصل، وافتح إعداد وضع الخصوصية واختر التعرف والتحسين المحليين.",
          "نزّل النماذج كاملة وأكمل التشفير واختر موقع تخزين محليًا.",
          "فعّل وضع الخصوصية وأملِ جملة تجريبية غير حساسة قبل قطع الاتصال ([صفحة الوضع](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**البريد.** تكلّم مع التوقفات وكلمات الحشو؛ فيُدرج Voicely نصًا منقّحًا.",
          "**الأسماء والمصطلحات.** أضفها إلى القاموس الشخصي لتثبيت كتابتها.",
          "**الفرق.** يمكن للمسؤول تفعيل «Enforce Privacy Mode» للجميع."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية والعتاد",
        content: [
          "**تعمل النماذج المحلية في وضع الخصوصية وتحتاج إلى ذاكرة ومساحة تخزين.**"
        ],
        items: [
          "متاح لأجهزة Mac بمعالجات Apple Silicon وIntel ولـ Windows بمعماريتي x64 وARM64.",
          "يوصي إعداد المطور بالتحسين المدمج على Apple Silicon وبنموذج صغير عند محدودية الذاكرة.",
          "لا يذكر المطور حدًا أدنى للذاكرة، ويقول إن النماذج الكبيرة قد ترهق الجهاز."
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "ما يبقى محليًا وما لا يبقى",
        content: [
          "**يرسل الوضع السحابي الافتراضي تسجيلاتك إلى مزودين خارجيين.** تذكر سياسة الخصوصية ElevenLabs للنسخ وDeepgram احتياطًا وNebius لتحسين النص، عبر نقاط وصول في الاتحاد الأوروبي. وتضيف أن ElevenLabs قد تطّلع في حالات فردية على البيانات من خارج الاتحاد الأوروبي. ويُحفظ نص الإملاء السحابي سجلًا في حسابك. وتذكر السياسة أن ElevenLabs يحتفظ أيضًا بسجل معالجة خاص به أثناء النسخ المباشر."
        ],
        columns: [
          "الوظيفة",
          "مكان التنفيذ"
        ],
        rows: [
          {
            "الوظيفة": "التعرف على الكلام، الوضع السحابي",
            "مكان التنفيذ": "ElevenLabs أو Deepgram"
          },
          {
            "الوظيفة": "تحسين النص، الوضع السحابي",
            "مكان التنفيذ": "Nebius"
          },
          {
            "الوظيفة": "التعرف والتحسين، وضع الخصوصية",
            "مكان التنفيذ": "على حاسوبك"
          },
          {
            "الوظيفة": "السجل، وضع الخصوصية",
            "مكان التنفيذ": "على حاسوبك"
          },
          {
            "الوظيفة": "تسجيل الدخول والتحقق من الخطة",
            "مكان التنفيذ": "Supabase"
          },
          {
            "الوظيفة": "التحقق من التحديثات",
            "مكان التنفيذ": "[voicely.de](https://www.voicely.de)"
          },
          {
            "الوظيفة": "تنزيل النماذج",
            "مكان التنفيذ": "Hugging Face أو GitHub"
          }
        ],
        items: [
          "تذكر السياسة أيضًا للتطبيق PostHog (تحليلات الاستخدام) وSentry (تقارير الأخطاء)، وكلاهما في الولايات المتحدة. ولا تقول إن وضع الخصوصية يوقفهما.",
          "يقول المطور إن وضع الخصوصية ليس نظامًا معزولًا تمامًا عن الشبكة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع وضع الخصوصية في الخطة المجانية.** إنه ضمن Pro.",
          "**قطع الاتصال قبل الإعداد.** تنزيل النماذج وتسجيل الدخول يحتاجان الإنترنت.",
          "**نسيان التطبيق الهدف.** النص المُملى في تطبيق ملاحظات سحابي يخضع لقواعد تخزينه ([صفحة الوضع](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely والبدائل",
        content: [
          "تطبيقات الإملاء التالية مدرجة أيضًا في الدليل."
        ],
        columns: [
          "التطبيق",
          "اختره إذا",
          "السعر"
        ],
        rows: [
          {
            "التطبيق": "Voicely",
            "اختره إذا": "أردت الإملاء على Mac أو Windows مع وضع محلي وخطة للفرق",
            "السعر": "مجاني مع ترقيات"
          },
          {
            "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
            "اختره إذا": "أردت إملاءً مجانيًا مفتوح المصدر مع Whisper محليًا",
            "السعر": "مجاني مع ترقيات"
          },
          {
            "التطبيق": "[Sprich](/ar/power-local-llm/sprich-review)",
            "اختره إذا": "أردت تطبيقًا ألمانيًا بإصدار محلي مستقل لـ Mac",
            "السعر": "مجاني مع ترقيات"
          },
          {
            "التطبيق": "[AquaVoice](/ar/power-local-llm/aquavoice-review)",
            "اختره إذا": "أردت إملاءً سحابيًا على الهاتف أيضًا",
            "السعر": "مجاني مع ترقيات"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Voicely مجاني؟",
            a: "للتجربة فقط: تنتهي الخطة المجانية عند 5,000 كلمة ولا تشمل وضع الخصوصية."
          },
          {
            q: "هل يخزّن Voicely صوتي؟",
            a: "تقول سياسة الخصوصية إن Voicely نفسه لا يخزّن التسجيلات. وفي الوضع السحابي يعالج مزودون خارجيون الصوت."
          },
          {
            q: "هل يمكن إعداد وضع الخصوصية دون إنترنت؟",
            a: "لا. سجّل الدخول ونزّل النماذج المحلية أولًا."
          },
          {
            q: "هل يعمل على Linux أو الهواتف؟",
            a: "يذكر المطور نظامي macOS وWindows فقط."
          },
          {
            q: "ما القانون المطبق على العقد؟",
            a: "تنص الشروط على القانون الألماني، مع أن المزود RelationFlow Ltd. مقره بافوس في قبرص."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Voicely من يفضل إملاءً سحابيًا متقنًا مع إمكانية التحول إلى المعالجة على الجهاز للنصوص الحساسة.",
          "للمعالجة المحلية تحتاج إلى Pro، وأعدّ النماذج وأنت متصل، وتوقّع أن يظل تسجيل الدخول والتحديثات يستخدمان الإنترنت."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الموقع](https://www.voicely.de/en): الصفحة الرئيسية والميزات.",
          "[وضع الخصوصية](https://www.voicely.de/en/privacy-mode): ما يعمل محليًا.",
          "[سياسة الخصوصية](https://www.voicely.de/en/privacy-policy): تدفق البيانات والمزودون.",
          "[الأسعار](https://www.voicely.de/en/pricing): الخطط والأسعار.",
          "[الشروط](https://www.voicely.de/en/terms): الحصة المجانية والترخيص.",
          "[البيانات القانونية](https://www.voicely.de/en/imprint): بيانات الشركة.",
          "[التنزيل](https://www.voicely.de/en/download) و[الأسئلة الشائعة](https://www.voicely.de/en/faq): المثبّتات واللغات والتخزين."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة الذكاء الاصطناعي المحلي للصوت](/ar/power-local-llm/local-llm-voice-audio-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Voice, Speech & Multimodal",
    heroImage: "/images/voicely-review-hero-ko.webp",
    title: "Voicely 리뷰: Pro에서 기기 안 받아쓰기와 교정",
    seoTitle: "Voicely 리뷰: Pro에서 기기 안 받아쓰기와 교정",
    intro: "Voicely는 말한 내용을 Mac과 Windows의 모든 입력란에 입력합니다. 이 리뷰는 설치, 로컬 모델, 음성의 전송 경로, 가격, 흔한 실수, 비교를 다룹니다.",
    metaDescription: "Voicely는 Mac과 Windows용 받아쓰기 앱입니다. Pro의 프라이버시 모드에서는 음성 인식과 문장 교정이 내 컴퓨터에서 실행됩니다. 설치, 가격, 데이터 흐름.",
    twitterDescription: "Voicely 리뷰: Pro에서 음성 인식과 교정이 기기 안에서 실행되는 Mac·Windows 받아쓰기. 설치와 가격 안내.",
    audience: "모든 앱에서 받아쓰기를 하면서 내 컴퓨터에서 무엇이 실행되는지 알고 싶은 Mac·Windows 사용자.",
    readTime: "3분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "voicely 리뷰",
    targetKeywords: [
      "voicely 리뷰",
      "voicely",
      "로컬 ai 받아쓰기",
      "오프라인 음성 입력",
      "voicely 프라이버시 모드"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**유료 Pro 요금제에 포함된 Voicely의 프라이버시 모드는 음성 인식과 문장 교정을 모두 내 Mac 또는 Windows PC에서 처리합니다.** 기본값은 클라우드 모드이며, 로그인과 요금제·업데이트 확인에는 계속 인터넷이 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "Voicely는 완전히 오프라인으로 작동하나요?",
        answer: "완전히는 아닙니다. 프라이버시 모드에서는 음성 인식과 문장 다듬기가 내 컴퓨터에서 실행되지만 로그인, 요금제 확인, 업데이트 확인, 모델 다운로드에는 인터넷이 필요합니다.",
        bullets: [
          "프라이버시 모드는 무료가 아닌 Pro 기능입니다.",
          "Mac(Apple Silicon, Intel)과 Windows(x64, ARM64)를 지원합니다.",
          "운영 회사는 키프로스에 등록되어 있습니다."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Voicely 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Voicely의 기능",
        anchor: "what-is-voicely"
      },
      {
        label: "Voicely와 프라이버시 모드 설치 방법",
        anchor: "setup"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "로컬 모델과 하드웨어",
        anchor: "local-models"
      },
      {
        label: "로컬에 남는 것과 그렇지 않은 것",
        anchor: "local-or-cloud"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "Voicely와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Voicely는 말한 내용을 다듬어 지금 쓰고 있는 앱에 입력해 줍니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 말하면 군더더기가 빠지고 문법이 고쳐진 글이 나타납니다."
          }
        ],
        items: [
          "단축키 받아쓰기: Mac은 오른쪽 Option, Windows는 Ctrl+Win.",
          "군말을 없애고 문법을 고치며 여러 말투를 제공합니다.",
          "개인 사전과 음성으로 부르는 상용구를 지원합니다.",
          "프라이버시 모드(Pro)에서는 음성 인식과 교정이 내 컴퓨터에서 실행됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 직접 테스트하지 않았습니다. 2027년 1월 1일에 읽은 개발사 웹사이트, 개인정보처리방침, 약관을 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Voicely 받기",
        content: [
          "**개발사에서 내 컴퓨터용 설치 파일을 내려받으십시오.** 계정이 필요하며 로컬 모델은 설정 후 별도로 내려받습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[voicely.de](https://www.voicely.de/en)"
          },
          {
            "항목": "개인정보처리방침",
            "링크": "[개인정보처리방침](https://www.voicely.de/en/privacy-policy)"
          },
          {
            "항목": "macOS",
            "링크": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
          },
          {
            "항목": "Windows",
            "링크": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
          },
          {
            "항목": "가격",
            "링크": "[가격](https://www.voicely.de/en/pricing)"
          }
        ],
        note: "설치 프로그램 버전은 0.5.0, 날짜는 2026년 11월 25일입니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Voicely"
        ],
        rows: [
          {
            "항목": "버전",
            Voicely: "0.5.0"
          },
          {
            "항목": "최근 업데이트",
            Voicely: "2026년 11월 25일"
          },
          {
            "항목": "라이선스",
            Voicely: "독점, 비공개 소스"
          },
          {
            "항목": "플랫폼",
            Voicely: "macOS, Windows"
          },
          {
            "항목": "처리 방식",
            Voicely: "기본 클라우드, 프라이버시 모드(Pro)는 로컬"
          },
          {
            "항목": "언어",
            Voicely: "50개 이상(개발사 수치, Pro)"
          },
          {
            "항목": "실시간",
            Voicely: "클라우드 모드에서 실시간 전사"
          },
          {
            "항목": "무료 요금제",
            Voicely: "총 5,000단어"
          },
          {
            "항목": "Pro",
            Voicely: "월 12유로, 연간 결제 시 월 9유로(VAT 별도)"
          },
          {
            "항목": "Enterprise",
            Voicely: "월 15유로, 연간 결제 시 월 12유로(VAT 별도)"
          }
        ]
      },
      whatIs: {
        id: "what-is-voicely",
        title: "Voicely의 기능",
        content: [
          "**이메일, 채팅, 브라우저, 코드 편집기에서 말하면 완성된 글이 삽입됩니다.** 군말을 없애고 문법을 고칩니다. 말투 설정으로 원래 표현 유지, 격식체, 편한 말투, AI 코딩 도구용 프롬프트를 고를 수 있습니다.",
          "약관에 따르면 무료 분량은 평생 합산 한도로 매달 초기화되지 않습니다. 팀은 사전과 상용구를 공유할 수 있고 관리자는 모든 구성원에게 프라이버시 모드를 의무화할 수 있습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Voicely와 프라이버시 모드 설치 방법",
        content: [
          "**순서는 개발사의 다운로드 페이지와 프라이버시 모드 페이지를 따릅니다.**"
        ],
        numberedItems: [
          "[다운로드 페이지](https://www.voicely.de/en/download)에서 컴퓨터에 맞는 설치 파일을 받고 계정을 만듭니다.",
          "입력란에서 받아쓰기: Mac은 오른쪽 Option, Windows는 Ctrl+Win을 누르고 말합니다.",
          "로컬 사용(Pro)은 온라인에서 로그인하고 프라이버시 모드 설정을 열어 로컬 음성 인식과 문장 개선을 선택합니다.",
          "모델을 끝까지 내려받고 암호화를 마친 뒤 로컬 저장 위치를 고릅니다.",
          "프라이버시 모드를 켜고 오프라인으로 전환하기 전에 민감하지 않은 문장으로 시험합니다([설명](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**이메일.** 멈춤과 군말을 섞어 말해도 정리된 글이 입력됩니다.",
          "**이름과 용어.** 개인 사전에 넣으면 표기가 유지됩니다.",
          "**팀.** 관리자는 \"Enforce Privacy Mode\"를 모든 구성원에게 적용할 수 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델과 하드웨어",
        content: [
          "**로컬 모델은 프라이버시 모드에서 실행되며 메모리와 저장 공간이 필요합니다.**"
        ],
        items: [
          "Apple Silicon 및 Intel Mac, x64 및 ARM64 Windows를 지원합니다.",
          "개발사 설정은 Apple Silicon에서는 내장 문장 개선을, 메모리가 적으면 작은 모델을 권합니다.",
          "최소 RAM은 제시하지 않으며, 큰 모델은 컴퓨터에 과부하를 줄 수 있다고 합니다."
        ]
      },
      details: {
        id: "local-or-cloud",
        title: "로컬에 남는 것과 그렇지 않은 것",
        content: [
          "**기본 클라우드 모드는 녹음을 외부 업체로 보냅니다.** 개인정보처리방침은 전사에 ElevenLabs, 예비로 Deepgram, 문장 다듬기에 Nebius를 명시하며 모두 EU 엔드포인트를 사용한다고 밝힙니다. 또한 ElevenLabs가 개별적인 경우 EU 밖에서 데이터에 접근할 수 있다고 적고 있습니다. 클라우드로 받아쓴 글은 계정에 기록으로 남습니다. 방침은 실시간 전사에서 ElevenLabs가 자체 처리 로그를 보관한다고도 밝힙니다."
        ],
        columns: [
          "기능",
          "실행 위치"
        ],
        rows: [
          {
            "기능": "음성 인식(클라우드 모드)",
            "실행 위치": "ElevenLabs 또는 Deepgram"
          },
          {
            "기능": "문장 다듬기(클라우드 모드)",
            "실행 위치": "Nebius"
          },
          {
            "기능": "인식과 다듬기(프라이버시 모드)",
            "실행 위치": "내 컴퓨터"
          },
          {
            "기능": "기록(프라이버시 모드)",
            "실행 위치": "내 컴퓨터"
          },
          {
            "기능": "로그인과 요금제 확인",
            "실행 위치": "Supabase"
          },
          {
            "기능": "업데이트 확인",
            "실행 위치": "[voicely.de](https://www.voicely.de)"
          },
          {
            "기능": "모델 다운로드",
            "실행 위치": "Hugging Face 또는 GitHub"
          }
        ],
        items: [
          "방침은 앱에 대해 PostHog(이용 분석)와 Sentry(오류 보고)도 명시하며 둘 다 미국에 있습니다. 프라이버시 모드가 이를 끈다고는 쓰여 있지 않습니다.",
          "개발사는 프라이버시 모드가 네트워크와 완전히 분리된 시스템은 아니라고 밝힙니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**무료 요금제에서 프라이버시 모드를 기대하기.** Pro 기능입니다.",
          "**설정 전에 오프라인으로 전환하기.** 모델 내려받기와 로그인에는 인터넷이 필요합니다.",
          "**입력 대상 앱을 잊기.** 클라우드 메모 앱에 입력한 글은 그 앱의 저장 규칙을 따릅니다([설명](https://www.voicely.de/en/privacy-mode))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Voicely와 대안",
        content: [
          "다음 받아쓰기 앱도 디렉터리에 있습니다."
        ],
        columns: [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "앱": "Voicely",
            "이럴 때 선택": "Mac이나 Windows에서 로컬 모드와 팀 요금제를 함께 원할 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Amical](/ko/power-local-llm/amical-review)",
            "이럴 때 선택": "로컬 Whisper를 쓰는 무료 오픈소스를 원할 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Sprich](/ko/power-local-llm/sprich-review)",
            "이럴 때 선택": "별도의 Mac 로컬 버전이 있는 독일 앱을 원할 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[AquaVoice](/ko/power-local-llm/aquavoice-review)",
            "이럴 때 선택": "휴대폰에서도 클라우드 받아쓰기를 원할 때",
            "가격": "부분 유료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Voicely는 무료인가요?",
            a: "체험용입니다. 무료 요금제는 5,000단어에서 끝나며 프라이버시 모드가 없습니다."
          },
          {
            q: "내 음성을 저장하나요?",
            a: "개인정보처리방침에 따르면 Voicely 자체는 녹음을 저장하지 않습니다. 클라우드 모드에서는 외부 업체가 음성을 처리합니다."
          },
          {
            q: "인터넷 없이 프라이버시 모드를 설정할 수 있나요?",
            a: "아니요. 먼저 로그인하고 로컬 모델을 내려받아야 합니다."
          },
          {
            q: "Linux나 휴대폰에서 쓸 수 있나요?",
            a: "개발사는 macOS와 Windows만 명시합니다."
          },
          {
            q: "계약에는 어느 나라 법이 적용되나요?",
            a: "약관은 독일법을 지정하지만 제공사 RelationFlow Ltd.는 키프로스 파포스에 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "잘 다듬어진 클라우드 받아쓰기를 쓰되 민감한 글은 기기 내 처리로 바꾸고 싶은 사람에게 맞습니다.",
          "로컬 처리를 원하면 Pro가 필요하며, 모델은 온라인에서 준비하고 로그인과 업데이트 확인은 계속 인터넷을 쓴다고 예상하십시오."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[웹사이트](https://www.voicely.de/en): 홈페이지와 기능.",
          "[프라이버시 모드](https://www.voicely.de/en/privacy-mode): 로컬에서 실행되는 것.",
          "[개인정보처리방침](https://www.voicely.de/en/privacy-policy): 데이터 흐름과 업체.",
          "[가격](https://www.voicely.de/en/pricing): 요금제와 가격.",
          "[이용약관](https://www.voicely.de/en/terms): 무료 분량과 라이선스.",
          "[법적 고지](https://www.voicely.de/en/imprint): 회사 정보.",
          "[다운로드](https://www.voicely.de/en/download), [FAQ](https://www.voicely.de/en/faq): 설치 파일, 언어, 저장."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 음성·오디오 AI 비교](/ko/power-local-llm/local-llm-voice-audio-compared)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
