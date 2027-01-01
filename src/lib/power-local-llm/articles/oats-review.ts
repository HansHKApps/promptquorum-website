// OATS Review
// Slug: oats-review
// Sources read 2027-01-01, no hands-on testing. Fact file: docs/name-search-facts/oats.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-en.webp",
    "originalSource": "https://ariso.ai/oats",
    "nugget": {
      "angle": "the Local mode, and that the Ariso cloud is the default",
      "fact": "The README says the default transcription backend is Ariso, which receives the audio; the Local backend must be selected in Settings. The product page says nothing goes to a third-party cloud.",
      "sourceUrl": "https://github.com/ariso-ai/oats#readme",
      "readDate": "2027-01-01"
    },
    "title": "OATS Review: Meeting Notes With a One-Switch Local Mode",
    "seoTitle": "OATS Review: Open-Source Meeting Notes With a Local Mode",
    "intro": "OATS is an open-source menu bar recorder by Ariso that turns a meeting into a transcript, speaker labels and notes on macOS and Windows. The newest release we found is version 0.31.0 of 31 December 2026 ([releases](https://github.com/ariso-ai/oats/releases)), and the repository was last updated on 1 January 2027. PromptQuorum read the maker’s material on 1 January 2027 and has not installed or run the app.",
    "metaDescription": "OATS review: open-source meeting notes for macOS and Windows. Ariso cloud by default, Local mode on device, requirements, privacy and alternatives.",
    "twitterDescription": "OATS records meetings without a bot and writes notes. The cloud is the default; a Local mode keeps the work on your computer.",
    "audience": "People who want meeting notes without a bot in the call and can choose where the audio is processed",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS Review",
    "targetKeywords": [
      "oats review",
      "oats",
      "oats meeting notes",
      "ariso oats",
      "local meeting notes mac",
      "open source meeting recorder",
      "offline meeting transcription",
      "oats app"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATS is a free, open-source meeting recorder that writes a transcript and notes from your menu bar.** **Before a private meeting, switch the backend to Local: the default is the maker’s cloud.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does OATS keep meetings on your computer?",
        "answer": "Only in Local mode. By default the audio streams to Ariso’s own cloud for transcription; Local mode is a setting you switch on.",
        "bullets": [
          "No bot joins the call.",
          "Notes are saved as Markdown in Local mode.",
          "MIT licence, free in both modes."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install OATS",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OATS?",
        "anchor": "what-is-oats"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Local or Cloud",
        "anchor": "privacy"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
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
            "text": "OATS is an MIT-licensed desktop recorder from Ariso that produces meeting transcripts and notes in the cloud or on the device."
          },
          {
            "type": "plain-terms",
            "text": "You press record, and afterwards you get a written version of the meeting and a short summary."
          }
        ],
        "items": [
          "Default backend: Ariso cloud, with sign-in.",
          "Local backend: no account, and the README says nothing leaves the machine.",
          "Maker: Ariso, Austin, Texas, United States ([privacy page](https://ariso.ai/privacy)).",
          "Windows support is a release preview."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OATS",
        "content": "**Check four things: the selected backend, your system, your language and the model download.**",
        "items": [
          "The [product page](https://ariso.ai/oats) says “nothing goes to a third-party cloud”. Read that precisely: in the default mode your audio does go to a cloud, the one run by Ariso, the maker of the app.",
          "macOS needs Apple Silicon and macOS 14 or newer. The [README](https://github.com/ariso-ai/oats#readme) calls Windows 11 a release preview and describes local transcription there as meant for internal testing.",
          "Local mode is not multi-language according to the README’s comparison table; the cloud mode is.",
          "Local mode needs a one-time download of a speech model and a language model in Settings."
        ],
        "note": "Read on 1 January 2027."
      },
      "overview": {
        "id": "what-is-oats",
        "title": "What Is OATS?",
        "content": [
          "**OATS lives in the menu bar: you record, and it returns a transcript with speaker names, a Markdown summary and action items, kept in a library.** It listens to the computer’s audio, so no bot joins the call.",
          "Ariso is a company that also sells an AI management product; OATS is its open-source notes app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Download the installer from the maker’s page, or use Homebrew on a Mac.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Details": "[oats.dmg](https://ariso.ai/oats), signed and notarized according to the README; also a Homebrew cask"
          },
          {
            "Item": "Windows",
            "Details": "[Windows installer](https://ariso.ai/oats), marked beta"
          },
          {
            "Item": "Website",
            "Details": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "Item": "Source code",
            "Details": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "Installing takes no terminal."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local or Cloud",
        "content": "**Two modes, two data paths.** With the Ariso backend, audio streams to Ariso, which transcribes it and keeps the meetings; the README says it is not used for model training. With the Local backend, the [README](https://github.com/ariso-ai/oats#readme) says recording, transcription, speaker labels and notes all run offline. The app also lets you pick an OpenAI, Gemini or Anthropic model, or your own endpoint, for notes; choosing a remote provider sends meeting text to it. Error reports are off unless you turn them on, and the [source code](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) keeps them off in Local mode.",
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the maker’s material, not from monitoring network traffic."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": "**These functions come from the maker’s pages and repository; none has been tested here.**",
        "items": [
          "**Live transcription** while people speak.",
          "**Speaker labels** for who said what.",
          "**Notes and action items**, with Markdown files and Obsidian tasks in Local mode.",
          "**Local notes model:** Gemma 3 1B by default, per the source code."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Price and Licence",
        "content": "**The README lists both modes as free, and the code is under the MIT licence.**",
        "items": [
          "No paid tier is named for OATS.",
          "A provider key you add yourself is billed by that provider."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prices and terms are as published on 1 January 2027 and can change. This is not legal advice."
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
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free and paid tiers",
            "Key difference": "Local by design; also Linux"
          },
          {
            "App": "[Minutes](/power-local-llm/minutes-review)",
            "Platforms": "macOS, Windows, Linux (CLI)",
            "Price / licence": "Free / MIT",
            "Key difference": "Keeps meetings as Markdown and offers MCP"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free and paid tiers",
            "Key difference": "A notepad that records on the device"
          },
          {
            "App": "[Humla](/power-local-llm/humla-review)",
            "Platforms": "macOS",
            "Price / licence": "Free and paid tiers",
            "Key difference": "Apple Silicon only; can run fully offline"
          }
        ],
        "note": "Facts from the PromptQuorum directory records. None of these apps was tested against OATS."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an account?",
            "a": "For the cloud backend, yes. The Local backend needs none."
          },
          {
            "q": "Does a bot join the meeting?",
            "a": "No. The app records the audio your computer hears."
          },
          {
            "q": "Can I use it for a confidential call?",
            "a": "Use Local mode, check the setting before you record, and follow the consent rules that apply to recording where you are."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OATS suits Mac users who want open-source meeting notes and are willing to choose the mode on purpose: Local for private talks, cloud for sharing and several languages. If you want local processing with no cloud option at all, compare Meetily."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Product page](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[Notes model list](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [Diagnostics code](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local AI Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Open-Source Meeting Notes Apps](/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Meetily Review](/power-local-llm/meetily-review)",
          "[Minutes Review](/power-local-llm/minutes-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OATS Review: Meeting Notes With a One-Switch Local Mode",
      "description": "OATS review: open-source meeting notes for macOS and Windows. Ariso cloud by default, Local mode on device, requirements, privacy and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/oats-review",
      "inLanguage": "en",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want meeting notes without a bot in the call and can choose where the audio is processed"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "OATS"
        },
        {
          "@type": "Thing",
          "name": "Meeting notes"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/oats-review"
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
          "name": "OATS Review",
          "item": "https://www.promptquorum.com/power-local-llm/oats-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-de.webp",
    "title": "OATS Review: Meeting-Notizen mit lokalem Modus per Schalter",
    "seoTitle": "OATS Review: Open-Source-Notizen mit lokalem Modus",
    "intro": "OATS ist ein Open-Source-Rekorder von Ariso in der Menüleiste, der aus einem Meeting unter macOS und Windows Transkript, Sprecherkennzeichnung und Notizen erstellt. Die neueste Version, die wir gefunden haben, ist 0.31.0 vom 31. Dezember 2026 ([Releases](https://github.com/ariso-ai/oats/releases)); das Repository wurde zuletzt am 1. Januar 2027 aktualisiert. PromptQuorum hat das Material des Herstellers am 1. Januar 2027 gelesen und die App weder installiert noch ausgeführt.",
    "metaDescription": "OATS Review: Open-Source-Meeting-Notizen für macOS und Windows. Standard ist die Ariso-Cloud, lokaler Modus, Anforderungen, Datenschutz, Alternativen.",
    "twitterDescription": "OATS zeichnet Meetings ohne Bot auf und schreibt Notizen. Standard ist die Cloud; ein lokaler Modus lässt alles auf dem Rechner.",
    "audience": "Für alle, die Meeting-Notizen ohne Bot im Gespräch möchten und selbst wählen wollen, wo das Audio verarbeitet wird",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS Review",
    "targetKeywords": [
      "oats review",
      "oats",
      "oats meeting notizen",
      "ariso oats",
      "lokale meeting notizen mac",
      "open source meeting rekorder",
      "meeting offline transkribieren",
      "oats app"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATS ist ein kostenloser Open-Source-Rekorder, der aus der Menüleiste Transkript und Notizen erstellt.** **Stellen Sie vor vertraulichen Gesprächen das Backend auf Local: Standard ist die Cloud des Herstellers.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben Meetings bei OATS auf dem Rechner?",
        "answer": "Nur im lokalen Modus. Standardmäßig wird das Audio zur Transkription in die Cloud von Ariso gestreamt; den lokalen Modus müssen Sie selbst einschalten.",
        "bullets": [
          "Kein Bot nimmt am Gespräch teil.",
          "Im lokalen Modus werden Notizen als Markdown gespeichert.",
          "MIT-Lizenz, in beiden Modi kostenlos."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von OATS",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OATS?",
        "anchor": "what-is-oats"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Lokal oder Cloud",
        "anchor": "privacy"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Alternativen",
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
            "text": "OATS ist ein MIT-lizenzierter Desktop-Rekorder von Ariso, der Transkripte und Notizen in der Cloud oder auf dem Gerät erzeugt."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken auf Aufnahme und erhalten danach das Gespräch in Schriftform mit einer kurzen Zusammenfassung."
          }
        ],
        "items": [
          "Standard-Backend: Ariso-Cloud mit Anmeldung.",
          "Local-Backend: kein Konto; laut README verlässt nichts den Rechner.",
          "Hersteller: Ariso, Austin, Texas, USA ([Datenschutzseite](https://ariso.ai/privacy)).",
          "Die Windows-Version ist eine Vorabfassung."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OATS",
        "content": "**Prüfen Sie vier Dinge: gewähltes Backend, Betriebssystem, Sprache und Modell-Download.**",
        "items": [
          "Auf der [Produktseite](https://ariso.ai/oats) steht „nothing goes to a third-party cloud“, also: nichts geht an eine Cloud von Dritten. Genau gelesen heißt das: Im Standardmodus geht Ihr Audio sehr wohl in eine Cloud, und zwar in die von Ariso, dem Hersteller der App.",
          "Unter macOS sind Apple Silicon und macOS 14 oder neuer nötig. Das [README](https://github.com/ariso-ai/oats#readme) nennt Windows 11 eine Vorabversion und die lokale Transkription dort für interne Tests gedacht.",
          "Laut Vergleichstabelle im README ist der lokale Modus nicht mehrsprachig, der Cloud-Modus schon.",
          "Der lokale Modus braucht einmalig den Download eines Sprach- und eines Sprachmodells in den Einstellungen."
        ],
        "note": "Gelesen am 1. Januar 2027."
      },
      "overview": {
        "id": "what-is-oats",
        "title": "Was ist OATS?",
        "content": [
          "**OATS sitzt in der Menüleiste: Sie nehmen auf und bekommen Transkript mit Sprechern, eine Markdown-Zusammenfassung und Aufgaben in einer Bibliothek.** Die App hört das Audio des Computers mit, deshalb tritt kein Bot dem Gespräch bei.",
          "Ariso verkauft auch ein KI-Managementprodukt; OATS ist die Open-Source-Notiz-App der Firma."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**Laden Sie den Installer von der Herstellerseite oder nutzen Sie auf dem Mac Homebrew.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Details": "[oats.dmg](https://ariso.ai/oats), laut README signiert und notarisiert; auch als Homebrew-Cask"
          },
          {
            "Punkt": "Windows",
            "Details": "[Windows-Installer](https://ariso.ai/oats), als Beta gekennzeichnet"
          },
          {
            "Punkt": "Website",
            "Details": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "Punkt": "Datenschutz",
            "Details": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "Für die Installation ist kein Terminal nötig."
      },
      "privacy": {
        "id": "privacy",
        "title": "Lokal oder Cloud",
        "content": "**Zwei Modi, zwei Datenwege.** Beim Ariso-Backend wird das Audio zu Ariso gestreamt, dort transkribiert und gespeichert; laut README wird es nicht zum Modelltraining verwendet. Beim Local-Backend laufen laut [README](https://github.com/ariso-ai/oats#readme) Aufnahme, Transkription, Sprecherkennung und Notizen offline. Für die Notizen lassen sich auch Modelle von OpenAI, Gemini oder Anthropic oder ein eigener Endpunkt wählen; bei einem externen Anbieter geht der Meetingtext an diesen. Fehlerberichte sind aus, solange Sie sie nicht einschalten, und der [Quellcode](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) hält sie im lokalen Modus deaktiviert.",
        "callouts": [
          {
            "type": "note",
            "text": "Diese Angaben stammen aus dem Material des Herstellers, nicht aus einer Messung des Netzwerkverkehrs."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": "**Diese Funktionen stammen aus den Seiten und dem Repository des Herstellers; keine wurde hier getestet.**",
        "items": [
          "**Live-Transkription** während des Gesprächs.",
          "**Sprecherkennzeichnung:** wer was gesagt hat.",
          "**Notizen und Aufgaben**, im lokalen Modus als Markdown-Dateien und Obsidian-Tasks.",
          "**Lokales Notizmodell:** laut Quellcode standardmäßig Gemma 3 1B."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": "**Das README führt beide Modi als kostenlos; der Code steht unter der MIT-Lizenz.**",
        "items": [
          "Eine Bezahlstufe für OATS ist nicht genannt.",
          "Ein selbst eingetragener Anbieter-Schlüssel wird von diesem Anbieter abgerechnet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Preise und Bedingungen mit Stand 1. Januar 2027; Änderungen sind möglich. Keine Rechtsberatung."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlose und bezahlte Stufen",
            "Wichtigster Unterschied": "Von Grund auf lokal; auch Linux"
          },
          {
            "App": "[Minutes](/de/power-local-llm/minutes-review)",
            "Plattformen": "macOS, Windows, Linux (CLI)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Speichert Meetings als Markdown und bietet MCP"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlose und bezahlte Stufen",
            "Wichtigster Unterschied": "Notizblock, der auf dem Gerät aufnimmt"
          },
          {
            "App": "[Humla](/de/power-local-llm/humla-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlose und bezahlte Stufen",
            "Wichtigster Unterschied": "Nur Apple Silicon; vollständig offline möglich"
          }
        ],
        "note": "Angaben aus dem PromptQuorum-Verzeichnis. Keine dieser Apps wurde gegen OATS getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich ein Konto?",
            "a": "Für das Cloud-Backend ja, für das Local-Backend nicht."
          },
          {
            "q": "Nimmt ein Bot am Meeting teil?",
            "a": "Nein. Die App zeichnet das Audio auf, das der Computer hört."
          },
          {
            "q": "Eignet sich die App für vertrauliche Gespräche?",
            "a": "Nutzen Sie den lokalen Modus, prüfen Sie die Einstellung vor der Aufnahme und beachten Sie die Einwilligungsregeln für Aufzeichnungen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OATS passt zu Mac-Nutzern, die Open-Source-Notizen möchten und den Modus bewusst wählen: lokal für Vertrauliches, Cloud zum Teilen und für mehrere Sprachen. Wer gar keine Cloud-Option will, sollte Meetily vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[Liste der Notizmodelle](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [Diagnose-Code](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Lokale KI-Apps für Meeting-Notizen](/de/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Open-Source-Apps für Meeting-Notizen](/de/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Meetily Review](/de/power-local-llm/meetily-review)",
          "[Minutes Review](/de/power-local-llm/minutes-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory)"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-es.webp",
    "title": "OATS: reseña de las notas de reunión con modo local",
    "seoTitle": "OATS reseña: notas de reunión abiertas con modo local",
    "intro": "OATS es una grabadora de código abierto de Ariso que vive en la barra de menús y convierte una reunión en transcripción, hablantes y notas en macOS y Windows. La versión más reciente que encontramos es la 0.31.0 del 31 de diciembre de 2026 ([publicaciones](https://github.com/ariso-ai/oats/releases)) y el repositorio se actualizó por última vez el 1 de enero de 2027. PromptQuorum leyó el material del fabricante el 1 de enero de 2027 y no ha instalado ni ejecutado la app.",
    "metaDescription": "Reseña de OATS: notas de reunión de código abierto para macOS y Windows. Nube de Ariso por defecto, modo local, requisitos, privacidad y opciones.",
    "twitterDescription": "OATS graba reuniones sin bot y redacta notas. Por defecto usa la nube; con el modo local el trabajo se queda en tu equipo.",
    "audience": "Personas que quieren notas de reunión sin un bot en la llamada y decidir dónde se procesa el audio",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS reseña",
    "targetKeywords": [
      "oats reseña",
      "oats",
      "oats notas de reunión",
      "ariso oats",
      "notas de reunión local mac",
      "grabadora de reuniones código abierto",
      "transcribir reuniones sin internet",
      "oats app"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATS es una grabadora de reuniones gratuita y de código abierto que genera transcripción y notas desde la barra de menús.** **Antes de una reunión privada, cambia el backend a Local: el predeterminado es la nube del fabricante.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿OATS mantiene las reuniones en tu equipo?",
        "answer": "Solo en modo local. Por defecto el audio se envía a la nube de Ariso para transcribirlo; el modo local hay que activarlo.",
        "bullets": [
          "Ningún bot entra en la llamada.",
          "En modo local las notas se guardan en Markdown.",
          "Licencia MIT, gratis en ambos modos."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar OATS",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OATS?",
        "anchor": "what-is-oats"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Local o nube",
        "anchor": "privacy"
      },
      {
        "label": "Funciones según el fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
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
            "text": "OATS es una grabadora de escritorio de Ariso con licencia MIT que crea transcripciones y notas en la nube o en el dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas grabar y después tienes la reunión por escrito con un resumen breve."
          }
        ],
        "items": [
          "Backend predeterminado: nube de Ariso, con inicio de sesión.",
          "Backend local: sin cuenta; según el README, nada sale del equipo.",
          "Fabricante: Ariso, Austin, Texas, Estados Unidos ([página de privacidad](https://ariso.ai/privacy)).",
          "En Windows es una versión preliminar."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OATS",
        "content": "**Revisa cuatro cosas: el backend elegido, tu sistema, tu idioma y la descarga de modelos.**",
        "items": [
          "La [página del producto](https://ariso.ai/oats) dice “nothing goes to a third-party cloud” (nada va a una nube de terceros). Léelo con precisión: en el modo predeterminado tu audio sí va a una nube, la de Ariso, que es quien hace la app.",
          "En macOS se necesitan Apple Silicon y macOS 14 o posterior. El [README](https://github.com/ariso-ai/oats#readme) llama versión preliminar a la de Windows 11 y describe allí la transcripción local como destinada a pruebas internas.",
          "Según la tabla del README, el modo local no es multilingüe; el de nube sí.",
          "El modo local exige descargar una vez un modelo de voz y uno de lenguaje desde Ajustes."
        ],
        "note": "Leído el 1 de enero de 2027."
      },
      "overview": {
        "id": "what-is-oats",
        "title": "¿Qué es OATS?",
        "content": [
          "**OATS vive en la barra de menús: grabas y obtienes la transcripción con hablantes, un resumen en Markdown y tareas, guardados en una biblioteca.** Escucha el audio del ordenador, así que ningún bot se une a la llamada.",
          "Ariso también vende un producto de gestión con IA; OATS es su app de notas de código abierto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**Descarga el instalador desde la página del fabricante o usa Homebrew en Mac.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Detalles": "[oats.dmg](https://ariso.ai/oats), firmado y notarizado según el README; también como cask de Homebrew"
          },
          {
            "Elemento": "Windows",
            "Detalles": "[Instalador para Windows](https://ariso.ai/oats), marcado como beta"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "La instalación no requiere terminal."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local o nube",
        "content": "**Dos modos, dos recorridos de datos.** Con el backend de Ariso, el audio se envía a Ariso, que lo transcribe y guarda las reuniones; el README afirma que no se usa para entrenar modelos. Con el backend local, según el [README](https://github.com/ariso-ai/oats#readme), grabación, transcripción, hablantes y notas funcionan sin conexión. La app permite elegir un modelo de OpenAI, Gemini o Anthropic, o un endpoint propio, para las notas; con un proveedor remoto, el texto de la reunión se le envía. Los informes de errores están desactivados salvo que los actives, y el [código](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) los mantiene apagados en modo local.",
        "callouts": [
          {
            "type": "note",
            "text": "Esto procede del material del fabricante, no de un análisis del tráfico de red."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el fabricante",
        "content": "**Estas funciones proceden de las páginas y el repositorio del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Transcripción en directo** mientras se habla.",
          "**Etiquetas de hablante:** quién dijo qué.",
          "**Notas y tareas**, con archivos Markdown y tareas de Obsidian en modo local.",
          "**Modelo local de notas:** Gemma 3 1B por defecto, según el código."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Precio y licencia",
        "content": "**El README presenta los dos modos como gratuitos y el código usa la licencia MIT.**",
        "items": [
          "No se menciona ningún plan de pago para OATS.",
          "Una clave de proveedor que añadas la cobra ese proveedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Precios y condiciones publicados a 1 de enero de 2027; pueden cambiar. Esto no es asesoramiento legal."
          }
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
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Planes gratis y de pago",
            "Diferencia principal": "Local por diseño; también en Linux"
          },
          {
            "App": "[Minutes](/es/power-local-llm/minutes-review)",
            "Plataformas": "macOS, Windows, Linux (CLI)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Guarda las reuniones en Markdown y ofrece MCP"
          },
          {
            "App": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Planes gratis y de pago",
            "Diferencia principal": "Un bloc de notas que graba en el dispositivo"
          },
          {
            "App": "[Humla](/es/power-local-llm/humla-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Planes gratis y de pago",
            "Diferencia principal": "Solo Apple Silicon; puede funcionar sin conexión"
          }
        ],
        "note": "Datos del directorio de PromptQuorum. Ninguna de estas apps se ha comparado con OATS en pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una cuenta?",
            "a": "Para el backend en la nube, sí. El local no la pide."
          },
          {
            "q": "¿Entra un bot en la reunión?",
            "a": "No. La app graba el audio que oye tu ordenador."
          },
          {
            "q": "¿Sirve para una llamada confidencial?",
            "a": "Usa el modo local, comprueba el ajuste antes de grabar y respeta las normas de consentimiento para grabaciones."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OATS encaja con usuarios de Mac que quieren notas de código abierto y eligen el modo a conciencia: local para lo privado, nube para compartir y para varios idiomas. Si no quieres ninguna opción en la nube, compara Meetily."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[Lista de modelos de notas](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [Código de diagnóstico](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Apps locales para notas de reunión](/es/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Apps de código abierto para notas de reunión](/es/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Reseña de Meetily](/es/power-local-llm/meetily-review)",
          "[Reseña de Minutes](/es/power-local-llm/minutes-review)",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-fr.webp",
    "title": "OATS : notes de réunion avec un mode local en un réglage",
    "seoTitle": "OATS avis : notes de réunion open source et mode local",
    "intro": "OATS est un enregistreur open source d’Ariso, logé dans la barre des menus, qui transforme une réunion en transcription, identification des intervenants et notes sous macOS et Windows. La version la plus récente trouvée est la 0.31.0 du 31 décembre 2026 ([versions](https://github.com/ariso-ai/oats/releases)) ; le dépôt a été mis à jour pour la dernière fois le 1er janvier 2027. PromptQuorum a lu les documents de l’éditeur le 1er janvier 2027 sans installer ni lancer l’application.",
    "metaDescription": "Avis OATS : notes de réunion open source pour macOS et Windows. Cloud Ariso par défaut, mode local, prérequis, confidentialité et alternatives.",
    "twitterDescription": "OATS enregistre les réunions sans bot et rédige des notes. Le cloud est le réglage par défaut ; le mode local garde tout sur votre machine.",
    "audience": "Pour qui veut des notes de réunion sans bot dans l’appel et choisir où l’audio est traité",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS avis",
    "targetKeywords": [
      "oats avis",
      "oats",
      "oats notes de réunion",
      "ariso oats",
      "notes de réunion en local mac",
      "enregistreur de réunion open source",
      "transcription de réunion hors ligne",
      "oats app"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATS est un enregistreur de réunions gratuit et open source qui produit transcription et notes depuis la barre des menus.** **Avant une réunion confidentielle, passez sur Local : le réglage par défaut est le cloud de l’éditeur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OATS garde-t-il les réunions sur votre ordinateur ?",
        "answer": "Seulement en mode local. Par défaut, l’audio est envoyé au cloud d’Ariso pour la transcription ; le mode local doit être activé.",
        "bullets": [
          "Aucun bot ne rejoint l’appel.",
          "En mode local, les notes sont des fichiers Markdown.",
          "Licence MIT, gratuit dans les deux modes."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer OATS",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OATS ?",
        "anchor": "what-is-oats"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Local ou cloud",
        "anchor": "privacy"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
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
            "text": "OATS est un enregistreur de bureau d’Ariso sous licence MIT qui crée transcriptions et notes dans le cloud ou sur l’appareil."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez l’enregistrement, puis vous obtenez la réunion par écrit avec un court résumé."
          }
        ],
        "items": [
          "Moteur par défaut : cloud Ariso, avec connexion.",
          "Moteur local : sans compte ; selon le README, rien ne quitte la machine.",
          "Éditeur : Ariso, Austin, Texas, États-Unis ([page de confidentialité](https://ariso.ai/privacy)).",
          "La version Windows est une préversion."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OATS",
        "content": "**Vérifiez quatre points : le moteur choisi, votre système, votre langue et le téléchargement des modèles.**",
        "items": [
          "La [page produit](https://ariso.ai/oats) affirme que « nothing goes to a third-party cloud » (rien ne part vers un cloud tiers). À lire précisément : dans le mode par défaut, votre audio part bien dans un cloud, celui d’Ariso, l’éditeur de l’application.",
          "Sur macOS, il faut une puce Apple Silicon et macOS 14 ou plus. Le [README](https://github.com/ariso-ai/oats#readme) qualifie Windows 11 de préversion et dit que la transcription locale y sert aux tests internes.",
          "D’après le tableau du README, le mode local n’est pas multilingue, contrairement au mode cloud.",
          "Le mode local demande de télécharger une fois un modèle vocal et un modèle de langage dans les réglages."
        ],
        "note": "Lu le 1er janvier 2027."
      },
      "overview": {
        "id": "what-is-oats",
        "title": "Qu’est-ce que OATS ?",
        "content": [
          "**OATS reste dans la barre des menus : vous enregistrez et obtenez une transcription avec les intervenants, un résumé Markdown et les actions à mener, rangés dans une bibliothèque.** Il écoute le son de l’ordinateur, donc aucun bot ne rejoint l’appel.",
          "Ariso vend aussi un produit de management à base d’IA ; OATS est son application de notes open source."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**Téléchargez l’installateur sur la page de l’éditeur, ou passez par Homebrew sur Mac.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Détails": "[oats.dmg](https://ariso.ai/oats), signé et notarisé selon le README ; aussi en cask Homebrew"
          },
          {
            "Élément": "Windows",
            "Détails": "[Installateur Windows](https://ariso.ai/oats), indiqué en bêta"
          },
          {
            "Élément": "Site web",
            "Détails": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "Élément": "Code source",
            "Détails": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "L’installation ne demande pas de terminal."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local ou cloud",
        "content": "**Deux modes, deux trajets de données.** Avec le moteur Ariso, l’audio est envoyé à Ariso, qui le transcrit et conserve les réunions ; le README indique qu’il ne sert pas à entraîner des modèles. Avec le moteur local, le [README](https://github.com/ariso-ai/oats#readme) indique que l’enregistrement, la transcription, les intervenants et les notes fonctionnent hors ligne. On peut aussi choisir un modèle OpenAI, Gemini ou Anthropic, ou un point d’accès personnel, pour les notes ; avec un fournisseur distant, le texte de la réunion lui est envoyé. Les rapports d’erreur sont désactivés tant que vous ne les activez pas, et le [code](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) les coupe en mode local.",
        "callouts": [
          {
            "type": "note",
            "text": "Ces informations viennent des documents de l’éditeur, pas d’une analyse du trafic réseau."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": "**Ces fonctions viennent des pages et du dépôt de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Transcription en direct** pendant la réunion.",
          "**Intervenants identifiés :** qui a dit quoi.",
          "**Notes et actions**, en fichiers Markdown et tâches Obsidian en mode local.",
          "**Modèle local pour les notes :** Gemma 3 1B par défaut, d’après le code."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Prix et licence",
        "content": "**Le README présente les deux modes comme gratuits ; le code est sous licence MIT.**",
        "items": [
          "Aucune offre payante n’est indiquée pour OATS.",
          "Une clé fournisseur que vous ajoutez est facturée par ce fournisseur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prix et conditions publiés au 1er janvier 2027 ; ils peuvent changer. Ceci n’est pas un conseil juridique."
          }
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
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Offres gratuites et payantes",
            "Différence principale": "Local par conception ; aussi sous Linux"
          },
          {
            "Application": "[Minutes](/fr/power-local-llm/minutes-review)",
            "Plateformes": "macOS, Windows, Linux (CLI)",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Conserve les réunions en Markdown et propose MCP"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Offres gratuites et payantes",
            "Différence principale": "Un bloc-notes qui enregistre sur l’appareil"
          },
          {
            "Application": "[Humla](/fr/power-local-llm/humla-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Offres gratuites et payantes",
            "Différence principale": "Apple Silicon uniquement ; peut fonctionner hors ligne"
          }
        ],
        "note": "Données de l’annuaire PromptQuorum. Aucune de ces applications n’a été testée face à OATS."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il un compte ?",
            "a": "Pour le moteur cloud, oui. Le moteur local n’en demande pas."
          },
          {
            "q": "Un bot rejoint-il la réunion ?",
            "a": "Non. L’application enregistre le son que l’ordinateur entend."
          },
          {
            "q": "Convient-il à un appel confidentiel ?",
            "a": "Utilisez le mode local, vérifiez le réglage avant d’enregistrer et respectez les règles de consentement à l’enregistrement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OATS convient aux utilisateurs de Mac qui veulent des notes open source et choisissent leur mode en connaissance de cause : local pour le confidentiel, cloud pour partager et pour plusieurs langues. Sans aucune option cloud, comparez Meetily."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[Liste des modèles de notes](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [Code de diagnostic](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Applications locales de notes de réunion](/fr/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Applications open source de notes de réunion](/fr/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Avis Meetily](/fr/power-local-llm/meetily-review)",
          "[Avis Minutes](/fr/power-local-llm/minutes-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-ja.webp",
    "title": "OATSレビュー：ローカルモードに切り替えられる議事録アプリ",
    "seoTitle": "OATSレビュー：ローカル対応のオープンソース議事録アプリ",
    "intro": "OATSはAriso社のオープンソース録音アプリで、macOSとWindowsのメニューバーから会議の文字起こし、話者ラベル、議事録を作成します。確認できた最新版は2026年12月31日公開のバージョン0.31.0（[リリース](https://github.com/ariso-ai/oats/releases)）で、リポジトリの最終更新は2027年1月1日です。PromptQuorumは2027年1月1日に開発元の資料を読みましたが、アプリのインストールや実行はしていません。",
    "metaDescription": "OATSレビュー：macOSとWindows向けのオープンソース議事録アプリ。標準はArisoのクラウドで、ローカルモードもあります。要件、プライバシー、代替を解説。",
    "twitterDescription": "OATSはボットを参加させずに会議を録音して議事録を作ります。標準はクラウド処理で、ローカルモードなら端末内で完結します。",
    "audience": "通話にボットを入れずに議事録を作り、音声の処理場所を自分で選びたい人",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS レビュー",
    "targetKeywords": [
      "oats レビュー",
      "oats",
      "oats 議事録",
      "ariso oats",
      "ローカル 議事録 mac",
      "オープンソース 会議録音",
      "オフライン 文字起こし",
      "oats アプリ"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATSはメニューバーから文字起こしと議事録を作る、無料のオープンソース録音アプリです。** **機密の会議の前にはバックエンドをLocalに切り替えてください。標準は開発元のクラウドです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OATSは会議を端末内にとどめますか？",
        "answer": "ローカルモードの場合だけです。標準では音声がArisoのクラウドに送られて文字起こしされます。ローカルモードは自分で切り替えます。",
        "bullets": [
          "会議にボットは参加しません。",
          "ローカルモードの議事録はMarkdownで保存されます。",
          "MITライセンスで、両モードとも無料です。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OATSをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OATSとは？",
        "anchor": "what-is-oats"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルかクラウドか",
        "anchor": "privacy"
      },
      {
        "label": "開発元が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "価格とライセンス",
        "anchor": "price"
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
            "text": "OATSは、クラウドか端末内で文字起こしと議事録を作成する、Ariso社のMITライセンスのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音ボタンを押すと、あとで会議の文章版と短い要約が手に入ります。"
          }
        ],
        "items": [
          "標準のバックエンド：サインインが必要なArisoクラウド。",
          "ローカル：アカウント不要。READMEによると何も端末の外に出ません。",
          "開発元：Ariso（米国テキサス州オースティン、[プライバシーページ](https://ariso.ai/privacy)）。",
          "Windows版はプレビュー段階です。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OATSをインストールする前に",
        "content": "**確認点は4つ：選択中のバックエンド、OS、言語、モデルのダウンロードです。**",
        "items": [
          "[製品ページ](https://ariso.ai/oats)には「nothing goes to a third-party cloud（第三者のクラウドには送らない）」とあります。正確に読む必要があります。標準モードでは音声はクラウドに送られます。そのクラウドはアプリの開発元Arisoのものです。",
          "macOSではApple SiliconとmacOS 14以降が必要です。[README](https://github.com/ariso-ai/oats#readme)はWindows 11版をプレビューとし、そこでのローカル文字起こしは社内テスト向けと説明しています。",
          "READMEの比較表では、ローカルモードは多言語非対応、クラウドモードは対応とされています。",
          "ローカルモードは、設定画面で音声モデルと言語モデルを一度ダウンロードする必要があります。"
        ],
        "note": "2027年1月1日に確認。"
      },
      "overview": {
        "id": "what-is-oats",
        "title": "OATSとは？",
        "content": [
          "**OATSはメニューバーに常駐し、録音すると話者付きの文字起こし、Markdownの要約、アクション項目がライブラリに残ります。** パソコンの音声を聞くため、会議にボットは参加しません。",
          "Ariso社はAIマネジメント製品も販売しており、OATSは同社のオープンソースのメモアプリです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**開発元のページからインストーラーを入手します。MacではHomebrewも使えます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "内容": "[oats.dmg](https://ariso.ai/oats)（READMEによると署名・公証済み）。Homebrew caskもあり"
          },
          {
            "項目": "Windows",
            "内容": "[Windows用インストーラー](https://ariso.ai/oats)（ベータ表記）"
          },
          {
            "項目": "公式サイト",
            "内容": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "インストールにターミナルは不要です。"
      },
      "privacy": {
        "id": "privacy",
        "title": "ローカルかクラウドか",
        "content": "**モードは2つ、データの流れも2つです。** Arisoバックエンドでは音声がArisoに送られ、文字起こしされて会議が保存されます。READMEはモデル学習には使わないとしています。ローカルでは、[README](https://github.com/ariso-ai/oats#readme)によると録音、文字起こし、話者ラベル、議事録がオフラインで動きます。議事録作成にOpenAI、Gemini、Anthropicのモデルや独自のエンドポイントも選べますが、外部の事業者を選ぶと会議の文章がそこへ送られます。エラー報告は有効にしない限りオフで、[ソースコード](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts)上はローカルモードでは無効です。",
        "callouts": [
          {
            "type": "note",
            "text": "開発元の資料を読んだ内容であり、通信内容を監視した結果ではありません。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "開発元が説明する機能",
        "content": "**以下の機能は開発元のページとリポジトリに基づくもので、当サイトでは検証していません。**",
        "items": [
          "**リアルタイム文字起こし**。",
          "**話者ラベル**で発言者を区別。",
          "**議事録とアクション項目**。ローカルではMarkdownファイルとObsidianタスク。",
          "**ローカル要約モデル**はソースコード上、標準でGemma 3 1Bです。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "価格とライセンス",
        "content": "**READMEは両モードを無料としており、コードはMITライセンスです。**",
        "items": [
          "OATSの有料プランは記載がありません。",
          "自分で登録した事業者のキーは、その事業者から課金されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "価格と条件は2027年1月1日時点の公開情報で、変更される場合があります。法的助言ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料版と有料版",
            "主な違い": "ローカル前提でLinuxにも対応"
          },
          {
            "アプリ": "[Minutes](/ja/power-local-llm/minutes-review)",
            "対応OS": "macOS, Windows, Linux (CLI)",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "会議をMarkdownで保存しMCPに対応"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料版と有料版",
            "主な違い": "端末内で録音するメモアプリ"
          },
          {
            "アプリ": "[Humla](/ja/power-local-llm/humla-review)",
            "対応OS": "macOS",
            "価格・ライセンス": "無料版と有料版",
            "主な違い": "Apple Silicon専用で完全オフラインも可"
          }
        ],
        "note": "PromptQuorumディレクトリの登録情報です。OATSとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "アカウントは必要ですか？",
            "a": "クラウドのバックエンドには必要です。ローカルには不要です。"
          },
          {
            "q": "会議にボットが参加しますか？",
            "a": "いいえ。パソコンで聞こえる音声を録音します。"
          },
          {
            "q": "機密の通話に使えますか？",
            "a": "ローカルモードを選び、録音前に設定を確認し、録音の同意に関するルールを守ってください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OATSは、オープンソースの議事録アプリを求め、モードを意識して選べるMacユーザーに向きます。機密はローカル、共有や多言語はクラウドです。クラウドの選択肢自体が不要ならMeetilyと比べてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[製品ページ](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[議事録モデル一覧](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [診断コード](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAI議事録アプリおすすめ](/ja/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[オープンソースの議事録アプリ](/ja/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review)",
          "[Minutesレビュー](/ja/power-local-llm/minutes-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-pt.webp",
    "title": "OATS: notas de reunião com modo local em um ajuste",
    "seoTitle": "OATS review: notas de reunião abertas com modo local",
    "intro": "O OATS é um gravador de código aberto da Ariso que fica na barra de menus e transforma uma reunião em transcrição, identificação de falantes e notas no macOS e no Windows. A versão mais recente que encontramos é a 0.31.0, de 31 de dezembro de 2026 ([lançamentos](https://github.com/ariso-ai/oats/releases)), e o repositório foi atualizado pela última vez em 1 de janeiro de 2027. A PromptQuorum leu o material do fabricante em 1 de janeiro de 2027 e não instalou nem executou o app.",
    "metaDescription": "Review do OATS: notas de reunião de código aberto para macOS e Windows. Nuvem da Ariso por padrão, modo local, requisitos, privacidade e opções.",
    "twitterDescription": "O OATS grava reuniões sem bot e escreve notas. A nuvem é o padrão; no modo local o trabalho fica no seu computador.",
    "audience": "Quem quer notas de reunião sem bot na chamada e escolher onde o áudio é processado",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS review",
    "targetKeywords": [
      "oats review",
      "oats",
      "oats notas de reunião",
      "ariso oats",
      "notas de reunião local mac",
      "gravador de reunião código aberto",
      "transcrever reunião offline",
      "oats app"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**O OATS é um gravador de reuniões grátis e de código aberto que gera transcrição e notas pela barra de menus.** **Antes de uma reunião sigilosa, mude o backend para Local: o padrão é a nuvem do fabricante.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OATS mantém as reuniões no seu computador?",
        "answer": "Só no modo local. Por padrão o áudio é enviado à nuvem da Ariso para transcrição; o modo local precisa ser ativado.",
        "bullets": [
          "Nenhum bot entra na chamada.",
          "No modo local as notas são salvas em Markdown.",
          "Licença MIT, grátis nos dois modos."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o OATS",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OATS?",
        "anchor": "what-is-oats"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Local ou nuvem",
        "anchor": "privacy"
      },
      {
        "label": "Recursos descritos pelo fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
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
            "text": "O OATS é um gravador de desktop da Ariso, sob licença MIT, que cria transcrições e notas na nuvem ou no aparelho."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta gravar e depois recebe a reunião por escrito com um resumo curto."
          }
        ],
        "items": [
          "Backend padrão: nuvem da Ariso, com login.",
          "Backend local: sem conta; segundo o README, nada sai do computador.",
          "Fabricante: Ariso, Austin, Texas, Estados Unidos ([página de privacidade](https://ariso.ai/privacy)).",
          "No Windows é uma versão prévia."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OATS",
        "content": "**Confira quatro pontos: o backend escolhido, o sistema, o idioma e o download dos modelos.**",
        "items": [
          "A [página do produto](https://ariso.ai/oats) diz “nothing goes to a third-party cloud” (nada vai para nuvem de terceiros). Leia com precisão: no modo padrão o seu áudio vai, sim, para uma nuvem, a da Ariso, que faz o app.",
          "No macOS são necessários Apple Silicon e macOS 14 ou mais novo. O [README](https://github.com/ariso-ai/oats#readme) chama o Windows 11 de versão prévia e descreve a transcrição local ali como voltada a testes internos.",
          "Pela tabela do README, o modo local não é multilíngue; o da nuvem é.",
          "O modo local exige baixar uma vez um modelo de fala e um de linguagem nas configurações."
        ],
        "note": "Lido em 1 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-oats",
        "title": "O que é o OATS?",
        "content": [
          "**O OATS fica na barra de menus: você grava e recebe transcrição com falantes, resumo em Markdown e tarefas, guardados em uma biblioteca.** Ele ouve o áudio do computador, então nenhum bot entra na chamada.",
          "A Ariso também vende um produto de gestão com IA; o OATS é o app de notas de código aberto da empresa."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Baixe o instalador na página do fabricante ou use o Homebrew no Mac.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Detalhes": "[oats.dmg](https://ariso.ai/oats), assinado e notarizado segundo o README; também como cask do Homebrew"
          },
          {
            "Item": "Windows",
            "Detalhes": "[Instalador para Windows](https://ariso.ai/oats), marcado como beta"
          },
          {
            "Item": "Site",
            "Detalhes": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "A instalação não exige terminal."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local ou nuvem",
        "content": "**Dois modos, dois caminhos para os dados.** No backend da Ariso, o áudio é enviado à Ariso, que transcreve e guarda as reuniões; o README diz que não é usado para treinar modelos. No backend local, segundo o [README](https://github.com/ariso-ai/oats#readme), gravação, transcrição, falantes e notas rodam offline. Para as notas também é possível escolher um modelo da OpenAI, Gemini ou Anthropic, ou um endpoint próprio; com um provedor remoto, o texto da reunião é enviado a ele. Os relatórios de erro ficam desligados a menos que você os ative, e o [código](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) os mantém desligados no modo local.",
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura do material do fabricante, não de monitoramento do tráfego de rede."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo fabricante",
        "content": "**Estes recursos vêm das páginas e do repositório do fabricante; nenhum foi testado aqui.**",
        "items": [
          "**Transcrição ao vivo** durante a conversa.",
          "**Identificação de falantes:** quem disse o quê.",
          "**Notas e tarefas**, com arquivos Markdown e tarefas do Obsidian no modo local.",
          "**Modelo local de notas:** Gemma 3 1B por padrão, segundo o código."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preço e licença",
        "content": "**O README apresenta os dois modos como grátis, e o código usa a licença MIT.**",
        "items": [
          "Nenhum plano pago é citado para o OATS.",
          "Uma chave de provedor que você adicionar é cobrada por ele."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Preços e condições publicados em 1 de janeiro de 2027; podem mudar. Isto não é aconselhamento jurídico."
          }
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
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Planos grátis e pagos",
            "Principal diferença": "Local por padrão; também no Linux"
          },
          {
            "App": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Plataformas": "macOS, Windows, Linux (CLI)",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Guarda reuniões em Markdown e oferece MCP"
          },
          {
            "App": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Planos grátis e pagos",
            "Principal diferença": "Um bloco de notas que grava no aparelho"
          },
          {
            "App": "[Humla](/pt/power-local-llm/humla-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Planos grátis e pagos",
            "Principal diferença": "Só Apple Silicon; pode rodar totalmente offline"
          }
        ],
        "note": "Dados do diretório da PromptQuorum. Nenhum destes apps foi testado contra o OATS."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de conta?",
            "a": "No backend em nuvem, sim. O local não pede."
          },
          {
            "q": "Um bot entra na reunião?",
            "a": "Não. O app grava o áudio que o computador ouve."
          },
          {
            "q": "Serve para uma chamada sigilosa?",
            "a": "Use o modo local, confira o ajuste antes de gravar e siga as regras de consentimento para gravações."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OATS serve a usuários de Mac que querem notas de código aberto e escolhem o modo de propósito: local para o sigiloso, nuvem para compartilhar e para vários idiomas. Se você não quer nenhuma opção em nuvem, compare o Meetily."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[Lista de modelos de notas](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [Código de diagnóstico](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Apps locais de notas de reunião](/pt/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Apps de código aberto para notas de reunião](/pt/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Review do Meetily](/pt/power-local-llm/meetily-review)",
          "[Review do Minutes](/pt/power-local-llm/minutes-review)",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-ar.webp",
    "title": "مراجعة OATS: ملاحظات اجتماعات مع وضع محلي بمفتاح واحد",
    "seoTitle": "مراجعة OATS: ملاحظات اجتماعات مفتوحة المصدر بوضع محلي",
    "intro": "OATS مسجّل مفتوح المصدر من Ariso يعمل من شريط القوائم على macOS وويندوز، ويحوّل الاجتماع إلى نص مفرّغ مع تمييز المتحدثين وملاحظات. أحدث إصدار وجدناه هو 0.31.0 بتاريخ 31 ديسمبر 2026 ([الإصدارات](https://github.com/ariso-ai/oats/releases))، وآخر تحديث للمستودع كان في 1 يناير 2027. قرأت PromptQuorum مواد المطوّر في 1 يناير 2027 ولم تثبّت التطبيق أو تشغّله.",
    "metaDescription": "مراجعة OATS: ملاحظات اجتماعات مفتوحة المصدر لنظامي macOS وويندوز. سحابة Ariso هي الافتراضية، ووضع محلي، مع المتطلبات والخصوصية والبدائل.",
    "twitterDescription": "يسجّل OATS الاجتماعات دون روبوت ويكتب الملاحظات. السحابة هي الإعداد الافتراضي، والوضع المحلي يُبقي العمل على حاسوبك.",
    "audience": "لمن يريد ملاحظات اجتماعات دون روبوت في المكالمة ويريد اختيار مكان معالجة الصوت",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS مراجعة",
    "targetKeywords": [
      "oats مراجعة",
      "oats",
      "ملاحظات اجتماعات oats",
      "ariso oats",
      "ملاحظات اجتماعات محلية ماك",
      "مسجل اجتماعات مفتوح المصدر",
      "تفريغ الاجتماعات دون إنترنت",
      "تطبيق oats"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATS مسجّل اجتماعات مجاني ومفتوح المصدر ينتج النص المفرّغ والملاحظات من شريط القوائم.** **قبل أي اجتماع خاص، بدّل الخلفية إلى Local: الافتراضي هو سحابة المطوّر.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي OATS الاجتماعات على حاسوبك؟",
        "answer": "في الوضع المحلي فقط. افتراضيًا يُرسل الصوت إلى سحابة Ariso لتفريغه، والوضع المحلي تفعّله أنت.",
        "bullets": [
          "لا ينضم روبوت إلى المكالمة.",
          "تُحفظ الملاحظات بصيغة Markdown في الوضع المحلي.",
          "رخصة MIT، ومجاني في الوضعين."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت OATS",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OATS؟",
        "anchor": "what-is-oats"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "محلي أم سحابي",
        "anchor": "privacy"
      },
      {
        "label": "الميزات كما يصفها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OATS مسجّل لسطح المكتب من Ariso برخصة MIT ينشئ النصوص والملاحظات في السحابة أو على الجهاز."
          },
          {
            "type": "plain-terms",
            "text": "تضغط زر التسجيل، ثم تحصل على الاجتماع مكتوبًا مع ملخص قصير."
          }
        ],
        "items": [
          "الخلفية الافتراضية: سحابة Ariso مع تسجيل الدخول.",
          "الخلفية المحلية: دون حساب، ويقول ملف README إن لا شيء يغادر الجهاز.",
          "المطوّر: Ariso، أوستن، تكساس، الولايات المتحدة ([صفحة الخصوصية](https://ariso.ai/privacy)).",
          "دعم ويندوز ما زال إصدارًا تمهيديًا."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OATS",
        "content": "**تحقّق من أربعة أمور: الخلفية المختارة، ونظامك، ولغتك، وتنزيل النماذج.**",
        "items": [
          "تقول [صفحة المنتج](https://ariso.ai/oats) «nothing goes to a third-party cloud» أي لا شيء يذهب إلى سحابة طرف ثالث. اقرأها بدقة: في الوضع الافتراضي يذهب صوتك فعلًا إلى سحابة، هي سحابة Ariso صانعة التطبيق.",
          "على macOS يلزم معالج Apple Silicon ونظام macOS 14 أو أحدث. يصف [ملف README](https://github.com/ariso-ai/oats#readme) نسخة ويندوز 11 بأنها تمهيدية، وأن التفريغ المحلي فيها مخصص للاختبار الداخلي.",
          "بحسب جدول المقارنة في README، الوضع المحلي غير متعدد اللغات، بينما السحابي متعدد اللغات.",
          "يتطلب الوضع المحلي تنزيل نموذج للكلام ونموذج لغوي مرة واحدة من الإعدادات."
        ],
        "note": "قُرئت في 1 يناير 2027."
      },
      "overview": {
        "id": "what-is-oats",
        "title": "ما هو OATS؟",
        "content": [
          "**يقيم OATS في شريط القوائم: تسجّل فتحصل على نص مع المتحدثين وملخص Markdown ومهام محفوظة في مكتبة.** وهو يلتقط صوت الحاسوب، فلا ينضم أي روبوت إلى المكالمة.",
          "تبيع Ariso أيضًا منتجًا إداريًا بالذكاء الاصطناعي، وOATS تطبيقها المفتوح المصدر للملاحظات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**نزّل المثبّت من صفحة المطوّر، أو استخدم Homebrew على ماك.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS",
            "التفاصيل": "[oats.dmg](https://ariso.ai/oats)، موقّع وموثّق بحسب README، ويتوفر أيضًا عبر Homebrew"
          },
          {
            "البند": "ويندوز",
            "التفاصيل": "[مثبّت ويندوز](https://ariso.ai/oats)، مشار إليه بأنه تجريبي"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "لا يحتاج التثبيت إلى سطر أوامر."
      },
      "privacy": {
        "id": "privacy",
        "title": "محلي أم سحابي",
        "content": "**وضعان ومساران للبيانات.** مع خلفية Ariso يُرسل الصوت إلى Ariso فتفرّغه وتحفظ الاجتماعات، ويقول README إنه لا يُستخدم لتدريب النماذج. ومع الخلفية المحلية يقول [ملف README](https://github.com/ariso-ai/oats#readme) إن التسجيل والتفريغ وتمييز المتحدثين والملاحظات تعمل كلها دون إنترنت. ويمكنك أيضًا اختيار نموذج من OpenAI أو Gemini أو Anthropic أو نقطة وصول خاصة بك للملاحظات، وعند اختيار مزوّد بعيد يُرسل نص الاجتماع إليه. تقارير الأخطاء متوقفة ما لم تفعّلها، و[الشيفرة](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) تبقيها متوقفة في الوضع المحلي.",
        "callouts": [
          {
            "type": "note",
            "text": "هذه المعلومات من قراءة مواد المطوّر، لا من مراقبة حركة الشبكة."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يصفها المطوّر",
        "content": "**هذه الوظائف مأخوذة من صفحات المطوّر ومستودعه، ولم يُختبر أيٌّ منها هنا.**",
        "items": [
          "**تفريغ مباشر** أثناء الحديث.",
          "**تمييز المتحدثين:** من قال ماذا.",
          "**ملاحظات ومهام**، بملفات Markdown ومهام Obsidian في الوضع المحلي.",
          "**نموذج الملاحظات المحلي:** Gemma 3 1B افتراضيًا بحسب الشيفرة."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": "**يعرض README الوضعين على أنهما مجانيان، والشيفرة برخصة MIT.**",
        "items": [
          "لا تُذكر خطة مدفوعة لـ OATS.",
          "مفتاح أي مزوّد تضيفه تُحاسَب عليه لدى ذلك المزوّد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "الأسعار والشروط كما نُشرت في 1 يناير 2027 وقد تتغير. هذا ليس استشارة قانونية."
          }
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
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "خطط مجانية ومدفوعة",
            "الفرق الأبرز": "محلي بالتصميم ويدعم لينكس أيضًا"
          },
          {
            "التطبيق": "[Minutes](/ar/power-local-llm/minutes-review)",
            "المنصات": "macOS, Windows, Linux (CLI)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "يحفظ الاجتماعات بصيغة Markdown ويدعم MCP"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "خطط مجانية ومدفوعة",
            "الفرق الأبرز": "مفكرة تسجّل على الجهاز"
          },
          {
            "التطبيق": "[Humla](/ar/power-local-llm/humla-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "خطط مجانية ومدفوعة",
            "الفرق الأبرز": "Apple Silicon فقط، ويمكنه العمل دون إنترنت"
          }
        ],
        "note": "البيانات من دليل PromptQuorum. لم يُختبر أيٌّ من هذه التطبيقات مقارنةً بـ OATS."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "نعم للخلفية السحابية، ولا يلزم للخلفية المحلية."
          },
          {
            "q": "هل ينضم روبوت إلى الاجتماع؟",
            "a": "لا. يسجّل التطبيق الصوت الذي يسمعه حاسوبك."
          },
          {
            "q": "هل يصلح لمكالمة سرية؟",
            "a": "استخدم الوضع المحلي وتحقّق من الإعداد قبل التسجيل والتزم بقواعد الموافقة على التسجيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OATS مستخدمي ماك الذين يريدون ملاحظات مفتوحة المصدر ويختارون الوضع عن قصد: محلي للخصوصية، وسحابي للمشاركة وتعدد اللغات. وإن كنت لا تريد خيارًا سحابيًا أصلًا فقارن مع Meetily."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المنتج](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[قائمة نماذج الملاحظات](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [شيفرة التشخيص](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل تطبيقات ملاحظات الاجتماعات المحلية](/ar/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[تطبيقات ملاحظات اجتماعات مفتوحة المصدر](/ar/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review)",
          "[مراجعة Minutes](/ar/power-local-llm/minutes-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-zh.webp",
    "title": "OATS 评测：一键切换本地模式的会议纪要应用",
    "seoTitle": "OATS 评测：支持本地运行模式的开源会议纪要应用",
    "intro": "OATS 是 Ariso 推出的开源录音应用，常驻菜单栏，在 macOS 和 Windows 上把会议整理成转写稿、说话人标注和纪要。我们查到的最新版本是 2026年12月31日发布的 0.31.0（[发布页](https://github.com/ariso-ai/oats/releases)），代码仓库最后更新于 2027年1月1日。PromptQuorum 于 2027年1月1日阅读了开发方资料，未安装或运行该应用。",
    "metaDescription": "OATS 评测：适用于 macOS 和 Windows 的开源会议纪要应用。默认使用 Ariso 云端，也可切换本地模式。本文介绍系统要求、隐私与同类替代。",
    "twitterDescription": "OATS 无需机器人入会即可录音并生成纪要。默认走云端，本地模式则在电脑上完成处理。",
    "audience": "希望通话中没有机器人、又想自己决定音频在哪里处理的人",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS 评测",
    "targetKeywords": [
      "oats 评测",
      "oats",
      "oats 会议纪要",
      "ariso oats",
      "本地会议纪要 mac",
      "开源会议录音",
      "离线会议转写",
      "oats 应用"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATS 是免费开源的会议录音应用，可从菜单栏生成转写稿和纪要。** **开私密会议前请把后端切换为 Local：默认使用的是开发方的云端。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OATS 会把会议留在你的电脑上吗？",
        "answer": "只有本地模式会。默认情况下音频会上传到 Ariso 自己的云端做转写；本地模式需要手动开启。",
        "bullets": [
          "不会有机器人加入通话。",
          "本地模式下纪要保存为 Markdown。",
          "MIT 许可证，两种模式均免费。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 OATS 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 OATS？",
        "anchor": "what-is-oats"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "本地还是云端",
        "anchor": "privacy"
      },
      {
        "label": "开发方描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "价格与许可证",
        "anchor": "price"
      },
      {
        "label": "同类替代",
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
            "text": "OATS 是 Ariso 采用 MIT 许可的桌面录音应用，可在云端或设备上生成会议转写与纪要。"
          },
          {
            "type": "plain-terms",
            "text": "按下录音，会后就能拿到文字版会议记录和简短总结。"
          }
        ],
        "items": [
          "默认后端：需要登录的 Ariso 云端。",
          "本地后端：无需账号；README 称数据不离开电脑。",
          "开发方：Ariso，位于美国得克萨斯州奥斯汀（[隐私页面](https://ariso.ai/privacy)）。",
          "Windows 版仍是预览版。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OATS 之前",
        "content": "**请核对四点：所选后端、操作系统、语言和模型下载。**",
        "items": [
          "[产品页](https://ariso.ai/oats)写着“nothing goes to a third-party cloud”（不会发往第三方云）。需要准确理解：默认模式下音频确实会上云，只是这个云由应用开发方 Ariso 自己运营。",
          "macOS 需要 Apple Silicon 和 macOS 14 或更高版本。[README](https://github.com/ariso-ai/oats#readme) 称 Windows 11 版为预览版，其本地转写面向内部测试。",
          "README 对比表显示：本地模式不支持多语言，云端模式支持。",
          "本地模式需要在设置中一次性下载语音模型和语言模型。"
        ],
        "note": "查阅日期：2027年1月1日。"
      },
      "overview": {
        "id": "what-is-oats",
        "title": "什么是 OATS？",
        "content": [
          "**OATS 常驻菜单栏：录音后即可得到带说话人的转写稿、Markdown 总结和待办事项，并保存在资料库中。** 它直接收录电脑声音，因此不需要机器人入会。",
          "Ariso 还销售一款 AI 管理产品；OATS 是该公司的开源笔记应用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**从开发方页面下载安装包，Mac 用户也可用 Homebrew。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "macOS",
            "详情": "[oats.dmg](https://ariso.ai/oats)，README 称已签名并公证；另有 Homebrew cask"
          },
          {
            "项目": "Windows",
            "详情": "[Windows 安装包](https://ariso.ai/oats)，标注为测试版"
          },
          {
            "项目": "官网",
            "详情": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "项目": "隐私政策",
            "详情": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "安装无需使用终端。"
      },
      "privacy": {
        "id": "privacy",
        "title": "本地还是云端",
        "content": "**两种模式，两条数据路径。** 使用 Ariso 后端时，音频传到 Ariso 进行转写并保存会议；README 称不会用于训练模型。使用本地后端时，[README](https://github.com/ariso-ai/oats#readme) 称录音、转写、说话人标注和纪要全部离线完成。纪要也可改用 OpenAI、Gemini、Anthropic 的模型或自定义接口；选择远程服务商时，会议文字会发送给它。错误报告默认关闭，且[源代码](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts)显示本地模式下不会启用。",
        "callouts": [
          {
            "type": "note",
            "text": "以上来自对开发方资料的阅读，并非网络流量监测结果。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发方描述的功能",
        "content": "**以下功能来自开发方的页面和代码仓库，本站未做任何测试。**",
        "items": [
          "**实时转写**。",
          "**说话人标注**，分清谁说了什么。",
          "**纪要与待办**，本地模式下生成 Markdown 文件和 Obsidian 任务。",
          "**本地纪要模型**：源代码中默认是 Gemma 3 1B。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "价格与许可证",
        "content": "**README 表示两种模式均免费，代码采用 MIT 许可证。**",
        "items": [
          "未见 OATS 的付费档位。",
          "自行添加的服务商密钥由该服务商计费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "价格和条款以2027年1月1日公开内容为准，可能变化。本文不构成法律建议。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类替代",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费版与付费版",
            "主要区别": "以本地运行为设计前提，支持 Linux"
          },
          {
            "应用": "[Minutes](/zh/power-local-llm/minutes-review)",
            "平台": "macOS, Windows, Linux (CLI)",
            "价格/许可证": "免费 / MIT",
            "主要区别": "会议保存为 Markdown，并支持 MCP"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费版与付费版",
            "主要区别": "在设备上录音的笔记应用"
          },
          {
            "应用": "[Humla](/zh/power-local-llm/humla-review)",
            "平台": "macOS",
            "价格/许可证": "免费版与付费版",
            "主要区别": "仅限 Apple Silicon，可完全离线"
          }
        ],
        "note": "数据来自 PromptQuorum 目录。这些应用均未与 OATS 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要账号吗？",
            "a": "云端后端需要，本地后端不需要。"
          },
          {
            "q": "会有机器人加入会议吗？",
            "a": "不会。应用录制电脑听到的声音。"
          },
          {
            "q": "可以用于保密通话吗？",
            "a": "请使用本地模式，录音前确认设置，并遵守当地关于录音须征得同意的规定。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OATS 适合想要开源会议纪要、并愿意主动选择模式的 Mac 用户：私密内容用本地，分享和多语言用云端。如果完全不需要云端选项，可以对比 Meetily。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[产品页](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[纪要模型列表](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [诊断代码](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 会议纪要应用推荐](/zh/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[开源会议纪要应用](/zh/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Meetily 评测](/zh/power-local-llm/meetily-review)",
          "[Minutes 评测](/zh/power-local-llm/minutes-review)",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/oats-review-hero-ko.webp",
    "title": "OATS 리뷰: 로컬 모드로 전환할 수 있는 회의록 앱",
    "seoTitle": "OATS 리뷰: 로컬 모드를 갖춘 회의록 앱",
    "intro": "OATS는 Ariso가 만든 오픈소스 녹음 앱으로, macOS와 Windows의 메뉴 막대에서 회의를 전사문, 화자 구분, 회의록으로 정리합니다. 확인한 최신 버전은 2026년 12월 31일의 0.31.0([릴리스](https://github.com/ariso-ai/oats/releases))이며 저장소의 마지막 업데이트는 2027년 1월 1일입니다. PromptQuorum은 2027년 1월 1일에 개발사 자료를 읽었을 뿐 앱을 설치하거나 실행하지 않았습니다.",
    "metaDescription": "OATS 리뷰: macOS·Windows용 오픈소스 회의록 앱입니다. 기본은 Ariso 클라우드이며 로컬 모드도 있습니다. 요구 사항, 개인정보, 대안을 정리했습니다.",
    "twitterDescription": "OATS는 봇 없이 회의를 녹음해 회의록을 만듭니다. 기본값은 클라우드이며, 로컬 모드에서는 컴퓨터 안에서 처리합니다.",
    "audience": "통화에 봇을 들이지 않고 회의록을 만들며 음성 처리 위치를 직접 정하려는 사용자",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OATS 리뷰",
    "targetKeywords": [
      "oats 리뷰",
      "oats",
      "oats 회의록",
      "ariso oats",
      "맥 로컬 회의록",
      "오픈소스 회의 녹음",
      "오프라인 회의 전사",
      "oats 앱"
    ],
    "current_models_mentioned": [
      "Gemma 3 1B",
      "Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows 11"
    ],
    "leadAnswerBlock": "**OATS는 메뉴 막대에서 전사문과 회의록을 만드는 무료 오픈소스 녹음 앱입니다.** **비공개 회의 전에는 백엔드를 Local로 바꾸십시오. 기본값은 개발사의 클라우드입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OATS는 회의를 내 컴퓨터에만 보관합니까?",
        "answer": "로컬 모드에서만 그렇습니다. 기본 설정에서는 음성이 Ariso의 클라우드로 전송되어 전사되며, 로컬 모드는 직접 켜야 합니다.",
        "bullets": [
          "통화에 봇이 참여하지 않습니다.",
          "로컬 모드의 회의록은 Markdown으로 저장됩니다.",
          "MIT 라이선스이며 두 모드 모두 무료입니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "OATS 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "OATS란?",
        "anchor": "what-is-oats"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "로컬인가 클라우드인가",
        "anchor": "privacy"
      },
      {
        "label": "개발사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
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
            "text": "OATS는 클라우드나 기기에서 전사문과 회의록을 만드는 Ariso의 MIT 라이선스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음을 누르면 회의 후 글로 된 기록과 짧은 요약을 받습니다."
          }
        ],
        "items": [
          "기본 백엔드: 로그인이 필요한 Ariso 클라우드.",
          "로컬 백엔드: 계정이 필요 없고, README에 따르면 어떤 데이터도 컴퓨터를 벗어나지 않습니다.",
          "개발사: 미국 텍사스주 오스틴의 Ariso([개인정보 페이지](https://ariso.ai/privacy)).",
          "Windows 지원은 프리뷰 단계입니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OATS 설치 전 확인 사항",
        "content": "**네 가지를 확인하십시오: 선택한 백엔드, 운영체제, 언어, 모델 다운로드입니다.**",
        "items": [
          "[제품 페이지](https://ariso.ai/oats)에는 “nothing goes to a third-party cloud(제3자 클라우드로 가지 않음)”라고 적혀 있습니다. 정확히 읽어야 합니다. 기본 모드에서는 음성이 클라우드로 전송되며, 그 클라우드는 앱 개발사인 Ariso의 것입니다.",
          "macOS는 Apple Silicon과 macOS 14 이상이 필요합니다. [README](https://github.com/ariso-ai/oats#readme)는 Windows 11 버전을 프리뷰로, 그곳의 로컬 전사를 내부 테스트용으로 설명합니다.",
          "README 비교표에 따르면 로컬 모드는 다국어를 지원하지 않고 클라우드 모드는 지원합니다.",
          "로컬 모드는 설정에서 음성 모델과 언어 모델을 한 번 내려받아야 합니다."
        ],
        "note": "2027년 1월 1일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-oats",
        "title": "OATS란?",
        "content": [
          "**OATS는 메뉴 막대에 상주하며, 녹음하면 화자가 표시된 전사문, Markdown 요약, 할 일이 라이브러리에 남습니다.** 컴퓨터의 소리를 받으므로 통화에 봇이 들어오지 않습니다.",
          "Ariso는 AI 경영 관리 제품도 판매하며, OATS는 이 회사의 오픈소스 노트 앱입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**개발사 페이지에서 설치 파일을 받거나 Mac에서는 Homebrew를 사용하십시오.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS",
            "내용": "[oats.dmg](https://ariso.ai/oats), README에 따르면 서명·공증됨. Homebrew cask도 제공"
          },
          {
            "항목": "Windows",
            "내용": "[Windows 설치 파일](https://ariso.ai/oats), 베타로 표시"
          },
          {
            "항목": "웹사이트",
            "내용": "[ariso.ai/oats](https://ariso.ai/oats)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[ariso.ai/privacy](https://ariso.ai/privacy)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/ariso-ai/oats)"
          }
        ],
        "note": "설치에 터미널은 필요 없습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "로컬인가 클라우드인가",
        "content": "**모드가 둘이면 데이터 경로도 둘입니다.** Ariso 백엔드에서는 음성이 Ariso로 전송되어 전사되고 회의가 보관됩니다. README는 모델 학습에 쓰지 않는다고 밝힙니다. 로컬 백엔드에서는 [README](https://github.com/ariso-ai/oats#readme)에 따르면 녹음, 전사, 화자 구분, 회의록이 모두 오프라인으로 작동합니다. 회의록용으로 OpenAI, Gemini, Anthropic 모델이나 직접 지정한 엔드포인트를 고를 수도 있으며, 원격 업체를 고르면 회의 텍스트가 그곳으로 전송됩니다. 오류 보고는 켜지 않는 한 꺼져 있고 [소스 코드](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts)상 로컬 모드에서는 비활성화됩니다.",
        "callouts": [
          {
            "type": "note",
            "text": "개발사 자료를 읽고 정리한 것이며 네트워크 트래픽을 관찰한 결과가 아닙니다."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 설명하는 기능",
        "content": "**아래 기능은 개발사의 페이지와 저장소에 근거한 것이며, 본 사이트에서는 테스트하지 않았습니다.**",
        "items": [
          "**실시간 전사**.",
          "**화자 구분**으로 누가 말했는지 표시.",
          "**회의록과 할 일**, 로컬 모드에서는 Markdown 파일과 Obsidian 작업.",
          "**로컬 요약 모델**은 소스 코드 기준 기본값이 Gemma 3 1B입니다."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": "**README는 두 모드를 무료로 안내하며 코드는 MIT 라이선스입니다.**",
        "items": [
          "OATS의 유료 요금제는 언급되어 있지 않습니다.",
          "직접 추가한 업체 키 사용료는 해당 업체가 청구합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "가격과 약관은 2027년 1월 1일 공개 내용 기준이며 바뀔 수 있습니다. 법률 자문이 아닙니다."
          }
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
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 및 유료 요금제",
            "주요 차이": "처음부터 로컬 방식이며 Linux도 지원"
          },
          {
            "앱": "[Minutes](/ko/power-local-llm/minutes-review)",
            "플랫폼": "macOS, Windows, Linux (CLI)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "회의를 Markdown으로 저장하고 MCP 지원"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 및 유료 요금제",
            "주요 차이": "기기에서 녹음하는 노트 앱"
          },
          {
            "앱": "[Humla](/ko/power-local-llm/humla-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 및 유료 요금제",
            "주요 차이": "Apple Silicon 전용이며 완전 오프라인 가능"
          }
        ],
        "note": "PromptQuorum 디렉터리 정보입니다. OATS와 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "계정이 필요합니까?",
            "a": "클라우드 백엔드에는 필요하고 로컬 백엔드에는 필요 없습니다."
          },
          {
            "q": "회의에 봇이 참여합니까?",
            "a": "아닙니다. 컴퓨터에서 들리는 소리를 녹음합니다."
          },
          {
            "q": "기밀 통화에 써도 됩니까?",
            "a": "로컬 모드를 사용하고 녹음 전에 설정을 확인하며 녹음 동의 규정을 지키십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OATS는 오픈소스 회의록을 원하고 모드를 의식적으로 고를 Mac 사용자에게 맞습니다. 비공개 대화는 로컬, 공유와 다국어는 클라우드입니다. 클라우드 선택지 자체가 필요 없다면 Meetily와 비교하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[제품 페이지](https://ariso.ai/oats) · [README](https://github.com/ariso-ai/oats#readme) · [releases](https://github.com/ariso-ai/oats/releases)",
          "[회의록 모델 목록](https://github.com/ariso-ai/oats/blob/main/src/notesModels.ts) · [진단 코드](https://github.com/ariso-ai/oats/blob/main/src/composables/useDiagnostics.ts) · [ariso.ai/privacy](https://ariso.ai/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 회의록 앱 추천](/ko/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[오픈소스 회의록 앱](/ko/power-local-llm/best-local-ai-meeting-notes-apps-open-source)",
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review)",
          "[Minutes 리뷰](/ko/power-local-llm/minutes-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
