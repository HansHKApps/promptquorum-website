// Sandbook Review: offline text to speech for iPhone, iPad and Mac
// Slug: sandbook-review. Companion to: localtext2voice-review, univocal-review, audiosmith-review
// Sources (read 2026-12-25, no hands-on testing): sandbook.app, sandbook.app/privacy, sandbook.app/whats-new, the App Store listing id6745732885 and Apple's iTunes lookup for it
// (version 1.1.8, released 2026-12-23). Free app, so no storefront prices. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://sandbook.app",
    "nugget": {
      "angle": "screen-locked reading can pause on older chips",
      "fact": "On iPhone XS, XR, 11 or SE (2nd generation) and A12/A13 iPads, reading with the screen locked at about 2x and faster can pause briefly between sentences.",
      "sourceUrl": "https://sandbook.app",
      "readDate": "2026-12-25"
    },
    "title": "Sandbook Review: Limits to Check on Older iPhones",
    "seoTitle": "Sandbook Review: Limits to Check on Older iPhones",
    "intro": "Sandbook is a free app for iPhone, iPad and Mac that reads books, PDFs and articles aloud. Its maker says the voices come from the open Kokoro-82M model, bundled in the app and run on your device.",
    "metaDescription": "Sandbook review: free on-device read-aloud app for iPhone, iPad, Mac. Check pauses on older chips, the single French voice and the App Store data label.",
    "twitterDescription": "Sandbook review: free on-device read-aloud app for iPhone, iPad, Mac. Check pauses on older chips, the single French voice and the App Store data label.",
    "audience": "iPhone, iPad and Mac users who want documents read aloud and want to know the device limits and data handling before installing.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "sandbook review",
    "targetKeywords": [
      "sandbook review",
      "sandbook text to speech",
      "sandbook app offline tts",
      "kokoro tts iphone app",
      "offline pdf reader aloud mac"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbook is a free text-to-speech reader whose voices run on the device, according to its maker.** **The catch worth knowing first: on older chips, reading with the screen locked at higher speed can pause between sentences.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Sandbook work without an internet connection?",
        "answer": "According to the maker, yes for books, documents, scanned pages and typed text. Only adding a web page needs a connection, and the app fetches that page straight from the site hosting it.",
        "bullets": [
          "The listing calls it free, with no account or in-app purchase.",
          "42 voices across six languages, per the site.",
          "Needs iOS 18.2 or macOS 15.2 or later."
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
        "label": "Before You Install Sandbook",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Sandbook?",
        "anchor": "what-is-sandbook"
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
            "text": "Sandbook turns EPUB, PDF, Word and web text into speech on your own iPhone, iPad or Mac."
          },
          {
            "type": "plain-terms",
            "text": "You add a file or paste a link, press play, and the device itself produces the voice, so what you read is not sent to a speech server, per the maker."
          }
        ],
        "items": [
          "Maintenance: version 1.1.8 was released on the App Store on 23 December 2026, so no stale-project warning applies.",
          "Input: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, scans, photos and pasted links.",
          "Output: a chapter or a whole book can be exported as one M4A file.",
          "Maker: SmashMelon LLC is named as the seller on the App Store."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s published pages, read on 25 December 2026. PromptQuorum has not installed or tested Sandbook."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Sandbook",
        "content": "**Check your device and your language before you move your reading list over.**",
        "items": [
          "Older chips: on an iPhone XS, XR, 11 or SE (2nd generation), or an A12 or A13 iPad, screen-locked reading at around 2x and faster can pause briefly, the [site](https://sandbook.app) says.",
          "Voice choice is uneven: 28 English voices, 4 Spanish, 4 Hindi, 3 Brazilian Portuguese, 2 Italian and 1 French. No other languages are listed.",
          "Missing: no MOBI files, no sync between devices, no Android or Windows version and no Intel Mac support.",
          "Data label: the [App Store listing](https://apps.apple.com/app/id6745732885) reports a device ID and crash data, not linked to your identity.",
          "Alternatives: [LocalText2Voice](/power-local-llm/localtext2voice-review) for audiobooks on Windows, [Univocal](/power-local-llm/univocal-review) for reading selected text on a Mac."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "What Is Sandbook?",
        "content": [
          "**Sandbook is a reader app: it shows your book or document and speaks it while highlighting the current sentence and word.** The app is closed source as far as we found; the speech model it uses, Kokoro-82M, is open.",
          "Speed runs from 0.5x to 2.5x, each book keeps its own voice and position, and you can tell the app how to pronounce a name. The listing also mentions beta voices that can change between updates."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**Sandbook is one free App Store listing covering iPhone, iPad and Mac.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "iPhone and iPad",
            "Details": "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, A12 chip or later"
          },
          {
            "Option": "Mac",
            "Details": "Same listing, Apple silicon and macOS 15.2+"
          },
          {
            "Option": "Price",
            "Details": "Free; no subscription or in-app purchase listed"
          },
          {
            "Option": "Website",
            "Details": "[sandbook.app](https://sandbook.app)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "Option": "Version history",
            "Details": "[What’s new](https://sandbook.app/whats-new)"
          }
        ],
        "note": "The listing gives the size as 160.2 MB and also names Apple Vision as compatible; the maker’s site describes only iPhone, iPad and Mac."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the site, the privacy policy and the store listing; none was tested here.**"
        ],
        "items": [
          "**Scans and photos.** Text in camera scans, pictures and scanned PDFs is recognized on the device; camera scanning is iPhone and iPad only.",
          "**Audio export.** M4A with chapter markers and cover; the listing says the audio may be used commercially without attribution.",
          "**Dialogue voice.** In supported novels a second voice reads the dialogue.",
          "**Car and widgets.** CarPlay on iPhone, plus Home Screen and Lock Screen widgets.",
          "**Accessibility.** The maker says it works with VoiceOver, Voice Control and Switch Control."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [privacy policy](https://sandbook.app/privacy) says Sandbook does not collect your personal data and has no account and no ads.** Files, reading position and voice settings are stored on the device, and the speech model is bundled inside the app.",
          "The same policy says the app receives anonymous crash and diagnostic information. That fits the store label’s crash data, while the label also lists a device ID. The policy page names no company or country."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the developer’s declarations; Apple states it has not verified the store label, and PromptQuorum has not inspected the app’s network traffic."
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
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[LocalText2Voice](/power-local-llm/localtext2voice-review)",
            "Platforms": "Windows, Linux from source",
            "Price / license": "Free, MIT",
            "Key difference": "Turns long texts into audiobooks; optional cloud APIs"
          },
          {
            "App": "[Univocal](/power-local-llm/univocal-review)",
            "Platforms": "Mac (Apple silicon)",
            "Price / license": "One-time purchase, closed source",
            "Key difference": "Reads selected text and also takes dictation"
          },
          {
            "App": "[AudioSmith](/power-local-llm/audiosmith-review)",
            "Platforms": "Mac (Apple silicon)",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Voice studio with cloning and dubbing"
          }
        ],
        "note": "Compare price, license and platforms on each app’s own page; none of these was tested against Sandbook."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Sandbook run on iOS 17 or an Intel Mac?",
            "a": "No. The maker states iOS 18.2 or later and, on the Mac, Apple silicon with macOS 15.2 or later."
          },
          {
            "q": "Is there a browser version?",
            "a": "The site offers a separate, simpler browser reader; the app itself does not run in a browser."
          },
          {
            "q": "How do I report a problem?",
            "a": "The site and privacy policy give support@sandbook.app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Sandbook suits Apple device owners who want a free reader with on-device voices and can live without sync and with a short list of languages. Check the chip in an older iPhone or iPad before relying on screen-locked listening at high speed. Voice quality, offline behaviour and the pauses were not tested here, so try your own book first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Sandbook website](https://sandbook.app) — features, limits and requirements, read 25 December 2026.",
          "[Privacy policy](https://sandbook.app/privacy) — data handling.",
          "[What’s new](https://sandbook.app/whats-new) — dated changes.",
          "[App Store listing](https://apps.apple.com/app/id6745732885) — version, date, seller, size and data label."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LocalText2Voice Review](/power-local-llm/localtext2voice-review) — local audiobook production.",
          "[Univocal Review](/power-local-llm/univocal-review) — read-aloud and dictation on the Mac.",
          "[AudioSmith Review](/power-local-llm/audiosmith-review) — a Mac voice studio.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Sandbook Review: Limits to Check on Older iPhones",
      "description": "Sandbook review: free on-device read-aloud app for iPhone, iPad, Mac. Check pauses on older chips, the single French voice and the App Store data label.",
      "url": "https://www.promptquorum.com/power-local-llm/sandbook-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
          "name": "Sandbook"
        },
        {
          "@type": "Thing",
          "name": "Text to speech"
        },
        {
          "@type": "Thing",
          "name": "Kokoro-82M"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sandbook-review"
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
          "name": "Sandbook Review",
          "item": "https://www.promptquorum.com/power-local-llm/sandbook-review"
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
    "title": "Sandbook im Test: Grenzen auf älteren iPhones prüfen",
    "seoTitle": "Sandbook im Test: Grenzen auf älteren iPhones prüfen",
    "intro": "Sandbook ist eine kostenlose App für iPhone, iPad und Mac, die Bücher, PDFs und Artikel vorliest. Laut Hersteller stammen die Stimmen vom offenen Modell Kokoro-82M, das in der App steckt und auf Ihrem Gerät läuft.",
    "metaDescription": "Sandbook geprüft: Gratis-Vorlese-App mit Stimmen auf dem Gerät für Apple. Beachten Sie Pausen bei älteren Chips, nur eine FR-Stimme und das Datenlabel.",
    "twitterDescription": "Sandbook geprüft: Gratis-Vorlese-App mit Stimmen auf dem Gerät für Apple. Beachten Sie Pausen bei älteren Chips, nur eine FR-Stimme und das Datenlabel.",
    "audience": "Nutzer von iPhone, iPad und Mac, die Dokumente vorlesen lassen möchten und vor der Installation Gerätegrenzen und Datenumgang kennen wollen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "sandbook test",
    "targetKeywords": [
      "sandbook test",
      "sandbook vorlese app",
      "sandbook offline tts",
      "kokoro tts iphone app",
      "pdf vorlesen offline mac"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbook ist eine kostenlose Vorlese-App, deren Stimmen laut Hersteller auf dem Gerät erzeugt werden.** **Vorab wichtig: Bei älteren Chips kann das Lesen mit gesperrtem Bildschirm bei höherem Tempo zwischen Sätzen stocken.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Sandbook ohne Internetverbindung?",
        "answer": "Laut Hersteller ja, für Bücher, Dokumente, gescannte Seiten und getippten Text. Nur das Hinzufügen einer Webseite braucht eine Verbindung; die App holt die Seite dann direkt von der Website.",
        "bullets": [
          "Laut Store-Eintrag kostenlos, ohne Konto und In-App-Kauf.",
          "42 Stimmen in sechs Sprachen, so die Website.",
          "Benötigt iOS 18.2 oder macOS 15.2 oder neuer."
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
        "label": "Vor der Installation von Sandbook",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Sandbook?",
        "anchor": "what-is-sandbook"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch die Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "Sandbook wandelt EPUB, PDF, Word und Webtexte auf Ihrem iPhone, iPad oder Mac in Sprache um."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen eine Datei hinzu oder setzen einen Link ein, drücken auf Wiedergabe, und das Gerät selbst erzeugt die Stimme. Laut Hersteller geht Ihr Lesestoff an keinen Sprachserver."
          }
        ],
        "items": [
          "Pflege: Version 1.1.8 erschien am 23. Dezember 2026 im App Store; eine Veraltet-Warnung ist daher nicht nötig.",
          "Eingabe: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, Scans, Fotos und eingefügte Links.",
          "Ausgabe: Ein Kapitel oder ein ganzes Buch lässt sich als eine M4A-Datei exportieren.",
          "Anbieter: Im App Store ist SmashMelon LLC als Verkäufer genannt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die veröffentlichten Seiten des Herstellers, gelesen am 25. Dezember 2026. PromptQuorum hat Sandbook nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Sandbook",
        "content": "**Prüfen Sie Gerät und Sprache, bevor Sie Ihre Leseliste umziehen.**",
        "items": [
          "Ältere Chips: Auf iPhone XS, XR, 11 oder SE (2. Generation) sowie iPads mit A12 oder A13 kann das Lesen bei gesperrtem Bildschirm ab etwa 2x kurz stocken, so die [Website](https://sandbook.app).",
          "Ungleiche Stimmenauswahl: 28 englische, 4 spanische, 4 Hindi-, 3 brasilianisch-portugiesische, 2 italienische und 1 französische Stimme. Deutsch ist nicht aufgeführt.",
          "Es fehlen: MOBI-Dateien, Synchronisation zwischen Geräten, Versionen für Android und Windows sowie Unterstützung für Intel-Macs.",
          "Datenlabel: Der [App-Store-Eintrag](https://apps.apple.com/app/id6745732885) nennt Geräte-ID und Absturzdaten, nicht mit Ihrer Identität verknüpft.",
          "Alternativen: [LocalText2Voice](/de/power-local-llm/localtext2voice-review) für Hörbücher unter Windows, [Univocal](/de/power-local-llm/univocal-review) zum Vorlesen markierter Texte am Mac."
        ],
        "note": "Alle Angaben stammen von den Seiten, die unter Quellen genannt sind."
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "Was ist Sandbook?",
        "content": [
          "**Sandbook ist eine Lese-App: Sie zeigt Buch oder Dokument an, liest vor und hebt dabei Satz und Wort hervor.** Einen Quellcode der App haben wir nicht gefunden; das verwendete Sprachmodell Kokoro-82M ist offen.",
          "Das Tempo reicht von 0,5x bis 2,5x, jedes Buch merkt sich Stimme und Position, und Sie können die Aussprache eines Namens vorgeben. Der Store-Eintrag nennt außerdem Beta-Stimmen, die sich mit Updates ändern können."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Sandbook gibt es als einen kostenlosen App-Store-Eintrag für iPhone, iPad und Mac.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "iPhone und iPad",
            "Angaben": "[App Store](https://apps.apple.com/app/id6745732885), ab iOS 18.2, A12 oder neuer"
          },
          {
            "Option": "Mac",
            "Angaben": "Derselbe Eintrag, Apple Silicon, ab macOS 15.2"
          },
          {
            "Option": "Preis",
            "Angaben": "Kostenlos; kein Abo, kein In-App-Kauf gelistet"
          },
          {
            "Option": "Website",
            "Angaben": "[sandbook.app](https://sandbook.app)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Angaben": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "Option": "Versionsverlauf",
            "Angaben": "[Neuerungen](https://sandbook.app/whats-new)"
          }
        ],
        "note": "Der Eintrag nennt 160,2 MB Größe und führt auch Apple Vision als kompatibel; die Website beschreibt nur iPhone, iPad und Mac."
      },
      "features": {
        "id": "key-features",
        "title": "Durch die Quellen belegte Funktionen",
        "content": [
          "**Diese Angaben stammen von Website, Datenschutzerklärung und Store-Eintrag; nichts davon wurde hier getestet.**"
        ],
        "items": [
          "**Scans und Fotos.** Text aus Kamerascans, Bildern und gescannten PDFs wird auf dem Gerät erkannt; Scannen per Kamera nur auf iPhone und iPad.",
          "**Audio-Export.** M4A mit Kapitelmarken und Cover; laut Eintrag darf das Audio ohne Namensnennung kommerziell genutzt werden.",
          "**Dialogstimme.** In unterstützten Romanen liest eine zweite Stimme die Dialoge.",
          "**Auto und Widgets.** CarPlay auf dem iPhone sowie Widgets für Home- und Sperrbildschirm.",
          "**Bedienungshilfen.** Laut Hersteller funktioniert die App mit VoiceOver, Sprachsteuerung und Schaltersteuerung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://sandbook.app/privacy) erhebt Sandbook keine personenbezogenen Daten und hat weder Konto noch Werbung.** Dateien, Leseposition und Stimmeinstellungen bleiben auf dem Gerät, und das Sprachmodell liegt in der App.",
          "Dieselbe Erklärung sagt, dass anonyme Absturz- und Diagnoseinformationen eingehen. Das passt zu den Absturzdaten im Store-Label, das zusätzlich eine Geräte-ID nennt. Ein Unternehmen oder Land nennt die Seite nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Entwicklers; Apple weist darauf hin, das Store-Label nicht geprüft zu haben, und PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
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
            "App": "[LocalText2Voice](/de/power-local-llm/localtext2voice-review)",
            "Plattformen": "Windows, Linux aus Quellcode",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Macht aus langen Texten Hörbücher; Cloud-APIs optional"
          },
          {
            "App": "[Univocal](/de/power-local-llm/univocal-review)",
            "Plattformen": "Mac (Apple Silicon)",
            "Preis / Lizenz": "Einmalkauf, Closed Source",
            "Wichtigster Unterschied": "Liest markierten Text und nimmt Diktate auf"
          },
          {
            "App": "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            "Plattformen": "Mac (Apple Silicon)",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Sprachstudio mit Klonen und Synchronisation"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine wurde gegen Sandbook getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Sandbook unter iOS 17 oder auf einem Intel-Mac?",
            "a": "Nein. Der Hersteller verlangt iOS 18.2 oder neuer und am Mac Apple Silicon mit macOS 15.2 oder neuer."
          },
          {
            "q": "Gibt es eine Browser-Version?",
            "a": "Die Website bietet einen getrennten, einfacheren Vorleser im Browser; die App selbst läuft nicht im Browser."
          },
          {
            "q": "Wie melde ich ein Problem?",
            "a": "Website und Datenschutzerklärung nennen support@sandbook.app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Sandbook passt zu Besitzern von Apple-Geräten, die kostenlos mit Stimmen auf dem Gerät vorlesen lassen wollen und ohne Synchronisation und mit wenigen Sprachen auskommen. Prüfen Sie den Chip älterer iPhones oder iPads, bevor Sie sich bei hohem Tempo auf das Hören mit gesperrtem Bildschirm verlassen. Klang, Offline-Verhalten und die Pausen wurden hier nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Sandbook](https://sandbook.app) — Funktionen, Grenzen und Anforderungen, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://sandbook.app/privacy) — Umgang mit Daten.",
          "[Neuerungen](https://sandbook.app/whats-new) — datierte Änderungen.",
          "[App-Store-Eintrag](https://apps.apple.com/app/id6745732885) — Version, Datum, Verkäufer, Größe und Datenlabel."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LocalText2Voice im Test](/de/power-local-llm/localtext2voice-review) — Hörbücher lokal erzeugen.",
          "[Univocal im Test](/de/power-local-llm/univocal-review) — Vorlesen und Diktieren am Mac.",
          "[AudioSmith im Test](/de/power-local-llm/audiosmith-review) — Sprachstudio für den Mac.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "title": "Sandbook, notre avis : limites sur les anciens iPhone",
    "seoTitle": "Sandbook, notre avis : limites sur les anciens iPhone",
    "intro": "Sandbook est une application gratuite pour iPhone, iPad et Mac qui lit à voix haute livres, PDF et articles. Selon l’éditeur, les voix viennent du modèle ouvert Kokoro-82M, intégré à l’application et exécuté sur votre appareil.",
    "metaDescription": "Sandbook passé en revue : lecture vocale gratuite, voix sur l’appareil, iPhone et Mac. Pauses sur anciennes puces, une seule voix française, données.",
    "twitterDescription": "Sandbook passé en revue : lecture vocale gratuite, voix sur l’appareil, iPhone et Mac. Pauses sur anciennes puces, une seule voix française, données.",
    "audience": "Utilisateurs d’iPhone, d’iPad et de Mac qui veulent écouter leurs documents et connaître les limites matérielles et le traitement des données avant d’installer.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "sandbook avis",
    "targetKeywords": [
      "sandbook avis",
      "sandbook synthèse vocale",
      "sandbook tts hors ligne",
      "kokoro tts iphone",
      "lire un pdf à voix haute mac"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbook est un lecteur vocal gratuit dont les voix sont produites sur l’appareil, selon l’éditeur.** **À savoir avant tout : sur les puces anciennes, la lecture écran verrouillé à vitesse élevée peut marquer des pauses entre les phrases.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Sandbook fonctionne-t-il sans connexion internet ?",
        "answer": "Selon l’éditeur, oui pour les livres, documents, pages scannées et textes saisis. Seul l’ajout d’une page web demande une connexion ; l’application la récupère alors directement sur le site qui l’héberge.",
        "bullets": [
          "La fiche indique : gratuit, sans compte ni achat intégré.",
          "42 voix dans six langues, selon le site.",
          "Exige iOS 18.2 ou macOS 15.2 ou version ultérieure."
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
        "label": "Avant d’installer Sandbook",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Sandbook ?",
        "anchor": "what-is-sandbook"
      },
      {
        "label": "Se le procurer",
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
            "text": "Sandbook transforme en parole les EPUB, PDF, fichiers Word et pages web sur votre iPhone, iPad ou Mac."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez un fichier ou collez un lien, lancez la lecture, et l’appareil produit lui-même la voix ; d’après l’éditeur, ce que vous lisez n’est pas envoyé à un serveur vocal."
          }
        ],
        "items": [
          "Suivi : la version 1.1.8 a été publiée sur l’App Store le 23 décembre 2026 ; aucune alerte de projet délaissé.",
          "Entrées : EPUB, PDF, Word, TXT, RTF, Markdown, HTML, numérisations, photos et liens collés.",
          "Sortie : un chapitre ou un livre entier peut être exporté en un seul fichier M4A.",
          "Éditeur : l’App Store désigne SmashMelon LLC comme vendeur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les pages publiées par l’éditeur, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Sandbook."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Sandbook",
        "content": "**Vérifiez votre appareil et votre langue avant d’y transférer vos lectures.**",
        "items": [
          "Puces anciennes : sur iPhone XS, XR, 11 ou SE (2e génération), ou iPad A12 ou A13, la lecture écran verrouillé vers 2x et plus peut s’interrompre brièvement, indique le [site](https://sandbook.app).",
          "Choix de voix inégal : 28 voix anglaises, 4 espagnoles, 4 en hindi, 3 en portugais du Brésil, 2 italiennes et 1 seule française.",
          "Absents : fichiers MOBI, synchronisation entre appareils, versions Android et Windows, et prise en charge des Mac Intel.",
          "Étiquette de données : la [fiche App Store](https://apps.apple.com/app/id6745732885) mentionne un identifiant d’appareil et des données de plantage, non reliés à votre identité.",
          "Alternatives : [LocalText2Voice](/fr/power-local-llm/localtext2voice-review) pour les livres audio sous Windows, [Univocal](/fr/power-local-llm/univocal-review) pour lire une sélection sur Mac."
        ],
        "note": "Chaque affirmation ci-dessus vient des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "Qu’est-ce que Sandbook ?",
        "content": [
          "**Sandbook est une application de lecture : elle affiche le livre ou le document et le lit en surlignant la phrase et le mot en cours.** Nous n’avons pas trouvé de code source pour l’application ; le modèle vocal Kokoro-82M est ouvert.",
          "La vitesse va de 0,5x à 2,5x, chaque livre garde sa voix et sa position, et vous pouvez corriger la prononciation d’un nom. La fiche mentionne aussi des voix en bêta susceptibles de changer d’une mise à jour à l’autre."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Se le procurer",
        "content": [
          "**Sandbook se trouve sous une seule fiche App Store gratuite pour iPhone, iPad et Mac.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "iPhone et iPad",
            "Détails": "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, puce A12 ou plus"
          },
          {
            "Option": "Mac",
            "Détails": "Même fiche, puce Apple et macOS 15.2+"
          },
          {
            "Option": "Prix",
            "Détails": "Gratuit ; aucun abonnement ni achat intégré"
          },
          {
            "Option": "Site web",
            "Détails": "[sandbook.app](https://sandbook.app)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "Option": "Historique",
            "Détails": "[Nouveautés](https://sandbook.app/whats-new)"
          }
        ],
        "note": "La fiche indique 160,2 Mo et cite aussi Apple Vision comme compatible ; le site ne décrit que l’iPhone, l’iPad et le Mac."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du site, de la politique de confidentialité et de la fiche ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Numérisations et photos.** Le texte des scans, images et PDF numérisés est reconnu sur l’appareil ; le scan par caméra concerne l’iPhone et l’iPad.",
          "**Export audio.** M4A avec chapitres et couverture ; la fiche dit que l’audio peut servir à des fins commerciales sans attribution.",
          "**Voix de dialogue.** Dans les romans pris en charge, une seconde voix lit les dialogues.",
          "**Voiture et widgets.** CarPlay sur iPhone, widgets d’écran d’accueil et de verrouillage.",
          "**Accessibilité.** Selon l’éditeur, l’application fonctionne avec VoiceOver, le contrôle vocal et le contrôle de sélection."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [politique de confidentialité](https://sandbook.app/privacy) indique que Sandbook ne collecte pas vos données personnelles et n’a ni compte ni publicité.** Fichiers, position de lecture et réglages de voix restent sur l’appareil, et le modèle vocal est intégré.",
          "La même politique dit que l’éditeur reçoit des informations anonymes de plantage et de diagnostic. Cela concorde avec l’étiquette de la boutique, qui cite en plus un identifiant d’appareil. La page ne nomme ni société ni pays."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations du développeur ; Apple précise ne pas avoir vérifié l’étiquette, et PromptQuorum n’a pas analysé le trafic réseau."
          }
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
            "Application": "[LocalText2Voice](/fr/power-local-llm/localtext2voice-review)",
            "Plateformes": "Windows, Linux depuis le code",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Crée des livres audio ; API cloud en option"
          },
          {
            "Application": "[Univocal](/fr/power-local-llm/univocal-review)",
            "Plateformes": "Mac (puce Apple)",
            "Prix / licence": "Achat unique, code fermé",
            "Différence principale": "Lit une sélection et prend aussi la dictée"
          },
          {
            "Application": "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            "Plateformes": "Mac (puce Apple)",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Studio vocal avec clonage et doublage"
          }
        ],
        "note": "Vérifiez prix, licence et plateformes sur la page de chaque application ; aucune n’a été testée face à Sandbook."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Sandbook tourne-t-il sous iOS 17 ou sur un Mac Intel ?",
            "a": "Non. L’éditeur exige iOS 18.2 ou plus et, sur Mac, une puce Apple avec macOS 15.2 ou plus."
          },
          {
            "q": "Existe-t-il une version navigateur ?",
            "a": "Le site propose un lecteur web distinct et plus simple ; l’application elle-même ne fonctionne pas dans un navigateur."
          },
          {
            "q": "Comment signaler un problème ?",
            "a": "Le site et la politique de confidentialité donnent support@sandbook.app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Sandbook convient aux possesseurs d’appareils Apple qui veulent un lecteur gratuit avec des voix locales, sans synchronisation et avec peu de langues. Vérifiez la puce d’un ancien iPhone ou iPad avant de compter sur l’écoute écran verrouillé à grande vitesse. La qualité des voix, le mode hors ligne et les pauses n’ont pas été testés ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Sandbook](https://sandbook.app) — fonctions, limites et configuration, lu le 25 décembre 2026.",
          "[Politique de confidentialité](https://sandbook.app/privacy) — traitement des données.",
          "[Nouveautés](https://sandbook.app/whats-new) — changements datés.",
          "[Fiche App Store](https://apps.apple.com/app/id6745732885) — version, date, vendeur, taille et étiquette de données."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur LocalText2Voice](/fr/power-local-llm/localtext2voice-review) — livres audio produits en local.",
          "[Avis sur Univocal](/fr/power-local-llm/univocal-review) — lecture et dictée sur Mac.",
          "[Avis sur AudioSmith](/fr/power-local-llm/audiosmith-review) — un studio vocal pour Mac.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "title": "Sandbook a examen: límites en los iPhone antiguos",
    "seoTitle": "Sandbook a examen: límites en los iPhone antiguos",
    "intro": "Sandbook es una aplicación gratuita para iPhone, iPad y Mac que lee en voz alta libros, PDF y artículos. Según el desarrollador, las voces salen del modelo abierto Kokoro-82M, incluido en la app y ejecutado en tu dispositivo.",
    "metaDescription": "Sandbook analizado: lectura gratis con voces en el dispositivo, iPhone y Mac. Revisa las pausas en chips antiguos, la única voz francesa y datos.",
    "twitterDescription": "Sandbook analizado: lectura gratis con voces en el dispositivo, iPhone y Mac. Revisa las pausas en chips antiguos, la única voz francesa y datos.",
    "audience": "Usuarios de iPhone, iPad y Mac que quieren escuchar sus documentos y conocer los límites de hardware y el trato de datos antes de instalar.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "sandbook opiniones",
    "targetKeywords": [
      "sandbook opiniones",
      "sandbook texto a voz",
      "sandbook tts sin conexión",
      "kokoro tts iphone",
      "leer pdf en voz alta mac"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbook es un lector de texto a voz gratuito cuyas voces se generan en el dispositivo, según su desarrollador.** **Lo primero que conviene saber: en chips antiguos, la lectura con la pantalla bloqueada a velocidad alta puede hacer pausas entre frases.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Sandbook sin conexión a internet?",
        "answer": "Según el desarrollador, sí con libros, documentos, páginas escaneadas y texto escrito. Solo añadir una página web requiere conexión, y la app la descarga directamente del sitio que la aloja.",
        "bullets": [
          "La ficha la describe como gratuita, sin cuenta ni compras.",
          "42 voces en seis idiomas, según la web.",
          "Requiere iOS 18.2 o macOS 15.2 o posterior."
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
        "label": "Antes de instalar Sandbook",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Sandbook?",
        "anchor": "what-is-sandbook"
      },
      {
        "label": "Cómo conseguirlo",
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
            "text": "Sandbook convierte en voz EPUB, PDF, Word y texto web en tu propio iPhone, iPad o Mac."
          },
          {
            "type": "plain-terms",
            "text": "Añades un archivo o pegas un enlace, pulsas reproducir y el propio dispositivo genera la voz; según el desarrollador, lo que lees no se envía a un servidor de voz."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.1.8 salió en el App Store el 23 de diciembre de 2026, así que no corresponde aviso de proyecto abandonado.",
          "Entrada: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, escaneos, fotos y enlaces pegados.",
          "Salida: un capítulo o un libro entero puede exportarse como un único archivo M4A.",
          "Responsable: el App Store indica a SmashMelon LLC como vendedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas publicadas por el fabricante, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Sandbook."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Sandbook",
        "content": "**Comprueba tu dispositivo y tu idioma antes de trasladar allí tus lecturas.**",
        "items": [
          "Chips antiguos: en iPhone XS, XR, 11 o SE (2.ª generación), o en iPad con A12 o A13, la lectura con pantalla bloqueada a unas 2x o más puede pausarse brevemente, avisa la [web](https://sandbook.app).",
          "Voces desiguales: 28 en inglés, 4 en español, 4 en hindi, 3 en portugués de Brasil, 2 en italiano y 1 en francés. No figuran otros idiomas.",
          "Faltan: archivos MOBI, sincronización entre dispositivos, versiones para Android y Windows y compatibilidad con Mac Intel.",
          "Etiqueta de datos: la [ficha del App Store](https://apps.apple.com/app/id6745732885) declara un identificador de dispositivo y datos de fallos, no vinculados a tu identidad.",
          "Alternativas: [LocalText2Voice](/es/power-local-llm/localtext2voice-review) para audiolibros en Windows, [Univocal](/es/power-local-llm/univocal-review) para leer texto seleccionado en Mac."
        ],
        "note": "Todo lo anterior procede de las páginas indicadas en Fuentes."
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "¿Qué es Sandbook?",
        "content": [
          "**Sandbook es una app de lectura: muestra el libro o documento y lo pronuncia resaltando la frase y la palabra en curso.** No encontramos código fuente de la app; el modelo de voz que usa, Kokoro-82M, es abierto.",
          "La velocidad va de 0,5x a 2,5x, cada libro conserva su voz y posición, y puedes indicar cómo pronunciar un nombre. La ficha menciona además voces en beta que pueden cambiar entre actualizaciones."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**Sandbook es una sola ficha gratuita del App Store para iPhone, iPad y Mac.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "iPhone y iPad",
            "Detalles": "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, chip A12 o posterior"
          },
          {
            "Opción": "Mac",
            "Detalles": "La misma ficha, Apple silicon y macOS 15.2+"
          },
          {
            "Opción": "Precio",
            "Detalles": "Gratis; sin suscripción ni compras en la app"
          },
          {
            "Opción": "Web",
            "Detalles": "[sandbook.app](https://sandbook.app)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "Opción": "Historial",
            "Detalles": "[Novedades](https://sandbook.app/whats-new)"
          }
        ],
        "note": "La ficha indica 160,2 MB y también cita Apple Vision como compatible; la web solo describe iPhone, iPad y Mac."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Proceden de la web, la política de privacidad y la ficha; no se ha probado ninguna aquí.**"
        ],
        "items": [
          "**Escaneos y fotos.** El texto de escaneos, imágenes y PDF escaneados se reconoce en el dispositivo; escanear con la cámara es solo para iPhone y iPad.",
          "**Exportación de audio.** M4A con marcas de capítulo y portada; la ficha dice que el audio puede usarse comercialmente sin atribución.",
          "**Voz de diálogo.** En las novelas compatibles, una segunda voz lee los diálogos.",
          "**Coche y widgets.** CarPlay en el iPhone y widgets de pantalla de inicio y bloqueo.",
          "**Accesibilidad.** Según el desarrollador, funciona con VoiceOver, Control por voz y Control por botón."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [política de privacidad](https://sandbook.app/privacy) dice que Sandbook no recoge tus datos personales y no tiene cuenta ni anuncios.** Los archivos, la posición de lectura y los ajustes de voz quedan en el dispositivo, y el modelo de voz va dentro de la app.",
          "La misma política indica que llega información anónima de fallos y diagnóstico. Coincide con los datos de fallos de la etiqueta de la tienda, que añade un identificador de dispositivo. La página no nombra empresa ni país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador; Apple advierte que no ha verificado la etiqueta y PromptQuorum no ha inspeccionado el tráfico de red."
          }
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
            "Aplicación": "[LocalText2Voice](/es/power-local-llm/localtext2voice-review)",
            "Plataformas": "Windows, Linux desde código",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Convierte textos largos en audiolibros; API en la nube opcionales"
          },
          {
            "Aplicación": "[Univocal](/es/power-local-llm/univocal-review)",
            "Plataformas": "Mac (Apple silicon)",
            "Precio / licencia": "Pago único, código cerrado",
            "Diferencia principal": "Lee texto seleccionado y también dicta"
          },
          {
            "Aplicación": "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac (Apple silicon)",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Estudio de voz con clonación y doblaje"
          }
        ],
        "note": "Compara precio, licencia y plataformas en la página de cada aplicación; ninguna se ha probado frente a Sandbook."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona en iOS 17 o en un Mac Intel?",
            "a": "No. El desarrollador exige iOS 18.2 o posterior y, en Mac, Apple silicon con macOS 15.2 o posterior."
          },
          {
            "q": "¿Hay versión para el navegador?",
            "a": "La web ofrece un lector aparte y más sencillo; la aplicación no se ejecuta en el navegador."
          },
          {
            "q": "¿Cómo informo de un problema?",
            "a": "La web y la política de privacidad dan support@sandbook.app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Sandbook encaja con quienes tienen dispositivos Apple y quieren un lector gratuito con voces locales, sin sincronización y con pocos idiomas. Comprueba el chip de un iPhone o iPad antiguo antes de confiar en la escucha a alta velocidad con la pantalla bloqueada. La calidad de voz, el modo sin conexión y las pausas no se han probado aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Sandbook](https://sandbook.app) — funciones, límites y requisitos, leída el 25 de diciembre de 2026.",
          "[Política de privacidad](https://sandbook.app/privacy) — tratamiento de datos.",
          "[Novedades](https://sandbook.app/whats-new) — cambios fechados.",
          "[Ficha del App Store](https://apps.apple.com/app/id6745732885) — versión, fecha, vendedor, tamaño y etiqueta de datos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de LocalText2Voice](/es/power-local-llm/localtext2voice-review) — audiolibros en local.",
          "[Análisis de Univocal](/es/power-local-llm/univocal-review) — lectura y dictado en Mac.",
          "[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review) — un estudio de voz para Mac.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "title": "Sandbook analisado: limites em iPhones mais antigos",
    "seoTitle": "Sandbook analisado: limites em iPhones mais antigos",
    "intro": "O Sandbook é um aplicativo gratuito para iPhone, iPad e Mac que lê em voz alta livros, PDFs e artigos. Segundo o desenvolvedor, as vozes vêm do modelo aberto Kokoro-82M, incluído no app e executado no seu aparelho.",
    "metaDescription": "Sandbook analisado: leitura grátis com vozes no aparelho, iPhone, iPad e Mac. Veja pausas em chips antigos, a única voz francesa e os dados coletados.",
    "twitterDescription": "Sandbook analisado: leitura grátis com vozes no aparelho, iPhone, iPad e Mac. Veja pausas em chips antigos, a única voz francesa e os dados coletados.",
    "audience": "Usuários de iPhone, iPad e Mac que querem ouvir documentos e saber os limites do aparelho e o tratamento de dados antes de instalar.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "sandbook análise",
    "targetKeywords": [
      "sandbook análise",
      "sandbook texto para fala",
      "sandbook tts offline",
      "kokoro tts iphone",
      "ler pdf em voz alta mac"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**O Sandbook é um leitor de texto para fala gratuito cujas vozes são geradas no próprio aparelho, segundo o desenvolvedor.** **O que vale saber primeiro: em chips mais antigos, a leitura com a tela bloqueada em velocidade alta pode pausar entre frases.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Sandbook funciona sem internet?",
        "answer": "Segundo o desenvolvedor, sim para livros, documentos, páginas digitalizadas e texto digitado. Só adicionar uma página da web exige conexão, e o app a busca diretamente no site que a hospeda.",
        "bullets": [
          "A ficha informa: grátis, sem conta nem compras no app.",
          "42 vozes em seis idiomas, segundo o site.",
          "Exige iOS 18.2 ou macOS 15.2 ou superior."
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
        "label": "Antes de instalar o Sandbook",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Sandbook?",
        "anchor": "what-is-sandbook"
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
            "text": "O Sandbook transforma em fala EPUB, PDF, Word e texto da web no seu iPhone, iPad ou Mac."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona um arquivo ou cola um link, toca em reproduzir e o próprio aparelho gera a voz; segundo o desenvolvedor, o que você lê não vai para um servidor de fala."
          }
        ],
        "items": [
          "Manutenção: a versão 1.1.8 saiu na App Store em 23 de dezembro de 2026, portanto não há alerta de projeto parado.",
          "Entrada: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, digitalizações, fotos e links colados.",
          "Saída: um capítulo ou um livro inteiro pode ser exportado como um único arquivo M4A.",
          "Responsável: a App Store indica a SmashMelon LLC como vendedora."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas publicadas pelo desenvolvedor, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Sandbook."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Sandbook",
        "content": "**Confira seu aparelho e seu idioma antes de levar suas leituras para o app.**",
        "items": [
          "Chips antigos: no iPhone XS, XR, 11 ou SE (2ª geração), ou em iPad com A12 ou A13, a leitura com a tela bloqueada a partir de cerca de 2x pode pausar brevemente, informa o [site](https://sandbook.app).",
          "Vozes desiguais: 28 em inglês, 4 em espanhol, 4 em hindi, 3 em português do Brasil, 2 em italiano e 1 em francês.",
          "Faltam: arquivos MOBI, sincronização entre aparelhos, versões para Android e Windows e suporte a Macs Intel.",
          "Rótulo de dados: a [ficha na App Store](https://apps.apple.com/app/id6745732885) declara identificador do aparelho e dados de falhas, não vinculados à sua identidade.",
          "Alternativas: [LocalText2Voice](/pt/power-local-llm/localtext2voice-review) para audiolivros no Windows, [Univocal](/pt/power-local-llm/univocal-review) para ler texto selecionado no Mac."
        ],
        "note": "Tudo o que está acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "O que é o Sandbook?",
        "content": [
          "**O Sandbook é um app de leitura: mostra o livro ou documento e o fala destacando a frase e a palavra atual.** Não encontramos código-fonte do app; o modelo de voz usado, Kokoro-82M, é aberto.",
          "A velocidade vai de 0,5x a 2,5x, cada livro guarda voz e posição, e dá para definir a pronúncia de um nome. A ficha cita ainda vozes em beta que podem mudar entre atualizações."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**O Sandbook é uma única ficha gratuita na App Store para iPhone, iPad e Mac.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "iPhone e iPad",
            "Detalhes": "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, chip A12 ou superior"
          },
          {
            "Opção": "Mac",
            "Detalhes": "Mesma ficha, Apple silicon e macOS 15.2+"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Grátis; sem assinatura ou compra no app"
          },
          {
            "Opção": "Site",
            "Detalhes": "[sandbook.app](https://sandbook.app)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "Opção": "Histórico",
            "Detalhes": "[Novidades](https://sandbook.app/whats-new)"
          }
        ],
        "note": "A ficha informa 160,2 MB e também cita o Apple Vision como compatível; o site descreve só iPhone, iPad e Mac."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Vêm do site, da política de privacidade e da ficha; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Digitalizações e fotos.** O texto de digitalizações, imagens e PDFs escaneados é reconhecido no aparelho; escanear com a câmera só no iPhone e iPad.",
          "**Exportação de áudio.** M4A com marcas de capítulo e capa; a ficha diz que o áudio pode ser usado comercialmente sem atribuição.",
          "**Voz de diálogo.** Em romances compatíveis, uma segunda voz lê os diálogos.",
          "**Carro e widgets.** CarPlay no iPhone e widgets na tela inicial e de bloqueio.",
          "**Acessibilidade.** Segundo o desenvolvedor, funciona com VoiceOver, Controle por Voz e Controle Assistivo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [política de privacidade](https://sandbook.app/privacy) diz que o Sandbook não coleta seus dados pessoais e não tem conta nem anúncios.** Arquivos, posição de leitura e ajustes de voz ficam no aparelho, e o modelo de voz vem dentro do app.",
          "A mesma política informa o recebimento de dados anônimos de falhas e diagnóstico. Isso combina com o rótulo da loja, que também lista um identificador do aparelho. A página não cita empresa nem país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor; a Apple informa que não verificou o rótulo, e a PromptQuorum não inspecionou o tráfego de rede."
          }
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
            "Aplicativo": "[LocalText2Voice](/pt/power-local-llm/localtext2voice-review)",
            "Plataformas": "Windows, Linux pelo código",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Gera audiolivros de textos longos; APIs de nuvem opcionais"
          },
          {
            "Aplicativo": "[Univocal](/pt/power-local-llm/univocal-review)",
            "Plataformas": "Mac (Apple silicon)",
            "Preço / licença": "Compra única, código fechado",
            "Principal diferença": "Lê texto selecionado e também faz ditado"
          },
          {
            "Aplicativo": "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac (Apple silicon)",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Estúdio de voz com clonagem e dublagem"
          }
        ],
        "note": "Compare preço, licença e plataformas na página de cada aplicativo; nenhum foi testado contra o Sandbook."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Funciona no iOS 17 ou em um Mac Intel?",
            "a": "Não. O desenvolvedor exige iOS 18.2 ou superior e, no Mac, Apple silicon com macOS 15.2 ou superior."
          },
          {
            "q": "Existe versão para navegador?",
            "a": "O site oferece um leitor separado e mais simples; o aplicativo em si não roda no navegador."
          },
          {
            "q": "Como relato um problema?",
            "a": "O site e a política de privacidade informam support@sandbook.app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Sandbook serve a quem tem aparelhos Apple e quer um leitor gratuito com vozes locais, sem sincronização e com poucos idiomas. Confira o chip de um iPhone ou iPad antigo antes de depender da audição em alta velocidade com a tela bloqueada. Qualidade das vozes, uso offline e as pausas não foram testados aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Sandbook](https://sandbook.app) — recursos, limites e requisitos, lido em 25 de dezembro de 2026.",
          "[Política de privacidade](https://sandbook.app/privacy) — tratamento de dados.",
          "[Novidades](https://sandbook.app/whats-new) — mudanças datadas.",
          "[Ficha na App Store](https://apps.apple.com/app/id6745732885) — versão, data, vendedor, tamanho e rótulo de dados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do LocalText2Voice](/pt/power-local-llm/localtext2voice-review) — audiolivros produzidos localmente.",
          "[Análise do Univocal](/pt/power-local-llm/univocal-review) — leitura e ditado no Mac.",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review) — um estúdio de voz para Mac.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "title": "Sandbookレビュー：古いiPhoneでの制限を確認",
    "seoTitle": "Sandbookレビュー：古いiPhoneでの制限を確認",
    "intro": "Sandbookは、本やPDF、記事を読み上げる無料のiPhone・iPad・Mac向けアプリです。提供元によると、音声はアプリに同梱されたオープンモデルKokoro-82Mが端末上で生成します。",
    "metaDescription": "Sandbookレビュー。iPhone・iPad・Mac向けの端末内音声の無料読み上げアプリです。古いチップでの途切れ、日本語音声がない点、ストアのデータ表示を確認できます。",
    "twitterDescription": "Sandbookレビュー。iPhone・iPad・Mac向けの端末内音声の無料読み上げアプリです。古いチップでの途切れ、日本語音声がない点、ストアのデータ表示を確認できます。",
    "audience": "文書を読み上げで聞きたいiPhone・iPad・Macの利用者で、導入前に端末の制限とデータの扱いを知りたい方向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Sandbook レビュー",
    "targetKeywords": [
      "Sandbook レビュー",
      "Sandbook 読み上げ アプリ",
      "オフライン 音声読み上げ iPhone",
      "Kokoro TTS iPhone",
      "PDF 読み上げ Mac"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbookは、提供元によれば音声を端末上で生成する無料の読み上げアプリです。** **まず知っておきたい点は、古いチップでは画面ロック中の高速読み上げが文の間で途切れる場合があることです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Sandbookはインターネットなしで使えますか？",
        "answer": "提供元によれば、本、文書、スキャンしたページ、入力した文章は使えます。接続が必要なのはウェブページの追加だけで、ページは掲載サイトから直接取得されます。",
        "bullets": [
          "ストアでは無料、アカウントも課金もなしと案内されています。",
          "サイトによると6言語で42の音声があります。",
          "iOS 18.2またはmacOS 15.2以降が必要です。"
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
        "label": "Sandbookを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Sandbookとは？",
        "anchor": "what-is-sandbook"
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
        "label": "競合と代替手段",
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
            "text": "Sandbookは、EPUB、PDF、Word、ウェブの文章をiPhone、iPad、Macの端末上で音声にします。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルを追加するかリンクを貼って再生すると、端末自身が声を作ります。提供元によれば、読む内容は音声サーバーに送られません。"
          }
        ],
        "items": [
          "保守状況：バージョン1.1.8は2026年12月23日にApp Storeで公開されており、更新停滞の警告は不要です。",
          "入力：EPUB、PDF、Word、TXT、RTF、Markdown、HTML、スキャン、写真、貼り付けたリンク。",
          "出力：章または本全体を1つのM4Aファイルに書き出せます。",
          "提供者：App StoreではSmashMelon LLCが販売元です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは提供元の公開ページ（2026年12月25日に確認）に基づきます。PromptQuorumはSandbookをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Sandbookを入れる前に",
        "content": "**読書の環境を移す前に、端末と言語を確認してください。**",
        "items": [
          "古いチップ：[公式サイト](https://sandbook.app)によると、iPhone XS、XR、11、SE（第2世代）やA12・A13のiPadでは、画面ロック中に約2倍速以上で読むと短く途切れることがあります。",
          "日本語の音声はありません。音声は英語28、スペイン語4、ヒンディー語4、ブラジルポルトガル語3、イタリア語2、フランス語1です。日本語の本は読み上げ対象外と考えてください。",
          "非対応：MOBI形式、端末間の同期、Android版とWindows版、Intel Mac。",
          "データ表示：[App Storeの掲載情報](https://apps.apple.com/app/id6745732885)には、本人と結び付かない端末IDとクラッシュデータの記載があります。",
          "代替手段：Windowsでのオーディオブック作成は[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)、Macで選択した文を読ませるなら[Univocal](/ja/power-local-llm/univocal-review)です。"
        ],
        "note": "上記はすべて「情報源」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "Sandbookとは？",
        "content": [
          "**Sandbookは読書アプリで、本や文書を表示しながら、読んでいる文と単語を強調して読み上げます。** アプリのソースコードは見つかりませんでした。使われている音声モデルKokoro-82Mはオープンです。",
          "速度は0.5倍から2.5倍で、本ごとに声と位置を保持し、名前の読み方も指定できます。掲載情報にはベータ音声もあり、更新で内容が変わる場合があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**Sandbookは、iPhone・iPad・Mac共通の無料のApp Store掲載1件で配布されています。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "iPhone・iPad",
            "内容": "[App Store](https://apps.apple.com/app/id6745732885)、iOS 18.2以降、A12以降"
          },
          {
            "項目": "Mac",
            "内容": "同じ掲載、Apple siliconとmacOS 15.2以降"
          },
          {
            "項目": "価格",
            "内容": "無料。定期購読もアプリ内課金も記載なし"
          },
          {
            "項目": "公式サイト",
            "内容": "[sandbook.app](https://sandbook.app)"
          },
          {
            "項目": "プライバシー",
            "内容": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "項目": "更新履歴",
            "内容": "[新機能](https://sandbook.app/whats-new)"
          }
        ],
        "note": "掲載情報のサイズは160.2 MBで、Apple Visionも対応機器に挙げられています。公式サイトはiPhone、iPad、Macのみを説明しています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**公式サイト、プライバシーポリシー、掲載情報に基づく内容で、ここでは未検証です。**"
        ],
        "items": [
          "**スキャンと写真。** スキャンや画像、画像PDFの文字は端末上で認識します。カメラでのスキャンはiPhoneとiPadのみです。",
          "**音声の書き出し。** 章区切りと表紙付きのM4Aです。掲載情報では表示義務なしで商用利用できるとされています。",
          "**会話音声。** 対応する小説では、会話部分を別の声が読みます。",
          "**車とウィジェット。** iPhoneのCarPlayと、ホーム画面・ロック画面のウィジェット。",
          "**アクセシビリティ。** 提供元はVoiceOver、音声コントロール、スイッチコントロールで使えるとしています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーポリシー](https://sandbook.app/privacy)は、個人データを収集せず、アカウントも広告もないとしています。** ファイル、読書位置、音声設定は端末内に保存され、音声モデルはアプリに含まれます。",
          "同じポリシーは、匿名のクラッシュ情報と診断情報を受け取ると述べています。これはストア表示のクラッシュデータと合います。表示には端末IDもあります。ページには会社名も国名もありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の申告です。Appleはストア表示を検証していないとしており、PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替手段",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)",
            "対応環境": "Windows、Linuxはソース",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "長文をオーディオブック化。クラウドAPIは任意"
          },
          {
            "アプリ": "[Univocal](/ja/power-local-llm/univocal-review)",
            "対応環境": "Mac（Apple silicon）",
            "価格 / ライセンス": "買い切り、非公開ソース",
            "主な違い": "選択文の読み上げと音声入力"
          },
          {
            "アプリ": "[AudioSmith](/ja/power-local-llm/audiosmith-review)",
            "対応環境": "Mac（Apple silicon）",
            "価格 / ライセンス": "無料、AGPL-3.0",
            "主な違い": "声の複製や吹き替えの制作環境"
          }
        ],
        "note": "価格・ライセンス・対応環境は各アプリのページで確認してください。いずれもSandbookと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "iOS 17やIntel Macで動きますか？",
            "a": "動きません。iOS 18.2以降、MacではApple siliconとmacOS 15.2以降が必要です。"
          },
          {
            "q": "ブラウザ版はありますか？",
            "a": "公式サイトに別の簡易版ブラウザリーダーがあります。アプリ本体はブラウザでは動きません。"
          },
          {
            "q": "不具合はどこに連絡しますか？",
            "a": "公式サイトとポリシーに support@sandbook.app が掲載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Sandbookは、同期がなく対応言語が少なくても、端末上の声で無料の読み上げを使いたいApple製品の利用者に向きます。日本語の音声がないため、日本語の読み上げが目的なら選ばないでください。古いiPhoneやiPadではチップを先に確認してください。音質、オフライン動作、途切れはここでは試していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Sandbook公式サイト](https://sandbook.app)：機能、制限、動作要件（2026年12月25日確認）。",
          "[プライバシーポリシー](https://sandbook.app/privacy)：データの扱い。",
          "[新機能](https://sandbook.app/whats-new)：日付つきの変更点。",
          "[App Store掲載情報](https://apps.apple.com/app/id6745732885)：バージョン、日付、販売元、サイズ、データ表示。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LocalText2Voiceレビュー](/ja/power-local-llm/localtext2voice-review)：ローカルでオーディオブック作成。",
          "[Univocalレビュー](/ja/power-local-llm/univocal-review)：Macでの読み上げと音声入力。",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review)：Mac向け音声制作環境。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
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
    "title": "Sandbook 评测：旧款 iPhone 上要留意的限制",
    "seoTitle": "Sandbook 评测：旧款 iPhone 上要留意的限制",
    "intro": "Sandbook 是一款免费的 iPhone、iPad 和 Mac 应用，可朗读书籍、PDF 和文章。厂商称语音由内置于应用的开放模型 Kokoro-82M 在设备上生成。",
    "metaDescription": "Sandbook 评测：iPhone、iPad、Mac 上免费的设备端语音朗读应用。安装前留意旧芯片可能停顿、法语仅一个音色、无中文语音，以及 App Store 的数据标签。",
    "twitterDescription": "Sandbook 评测：iPhone、iPad、Mac 上免费的设备端语音朗读应用。安装前留意旧芯片可能停顿、法语仅一个音色、无中文语音，以及 App Store 的数据标签。",
    "audience": "想把文档听出来、并在安装前了解设备限制与数据处理方式的 iPhone、iPad 和 Mac 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Sandbook 评测",
    "targetKeywords": [
      "Sandbook 评测",
      "Sandbook 朗读应用",
      "离线文本转语音 iPhone",
      "Kokoro TTS iPhone",
      "Mac PDF 朗读"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbook 是一款免费朗读应用，厂商称语音在设备上生成。** **最值得先知道的一点：在较旧的芯片上，锁屏时高速朗读可能在句子之间短暂停顿。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Sandbook 不联网能用吗？",
        "answer": "厂商称，书籍、文档、扫描页面和输入的文字都可以。只有添加网页需要联网，应用会直接从托管该网页的网站抓取。",
        "bullets": [
          "商店页面称免费，无账号、无应用内购买。",
          "官网称有六种语言共 42 个音色。",
          "需要 iOS 18.2 或 macOS 15.2 及以上。"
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
        "label": "安装 Sandbook 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Sandbook 是什么？",
        "anchor": "what-is-sandbook"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
            "text": "Sandbook 在你的 iPhone、iPad 或 Mac 上把 EPUB、PDF、Word 和网页文字读出来。"
          },
          {
            "type": "plain-terms",
            "text": "添加文件或粘贴链接后点播放，声音由设备自己生成；厂商称你读的内容不会发给语音服务器。"
          }
        ],
        "items": [
          "维护状态：1.1.8 版于 2026年12月23日在 App Store 发布，无需过时警告。",
          "输入：EPUB、PDF、Word、TXT、RTF、Markdown、HTML、扫描件、照片和粘贴的链接。",
          "输出：一个章节或整本书可导出为单个 M4A 文件。",
          "发布方：App Store 显示销售方为 SmashMelon LLC。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据厂商公开页面撰写（2026年12月25日查阅）。PromptQuorum 没有安装或测试过 Sandbook。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Sandbook 之前",
        "content": "**把阅读清单搬过来之前，先核对设备和语言。**",
        "items": [
          "旧芯片：[官网](https://sandbook.app)称，在 iPhone XS、XR、11、SE（第二代）或 A12、A13 的 iPad 上，锁屏以约 2 倍速及更快朗读可能短暂停顿。",
          "没有中文语音。音色为英语 28、西班牙语 4、印地语 4、巴西葡萄牙语 3、意大利语 2、法语 1。",
          "缺少：MOBI 文件、设备间同步、Android 和 Windows 版本，也不支持 Intel Mac。",
          "数据标签：[App Store 页面](https://apps.apple.com/app/id6745732885)列出与身份无关联的设备 ID 和崩溃数据。",
          "替代方案：Windows 上做有声书可看 [LocalText2Voice](/zh/power-local-llm/localtext2voice-review)，Mac 上朗读选中文字可看 [Univocal](/zh/power-local-llm/univocal-review)。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "Sandbook 是什么？",
        "content": [
          "**Sandbook 是阅读应用：显示书籍或文档，朗读时高亮当前句子和词语。** 我们没有找到应用的源代码；它使用的语音模型 Kokoro-82M 是开放的。",
          "语速为 0.5 到 2.5 倍，每本书保留自己的音色和位置，还可指定人名读法。商店页面还提到测试版音色，可能随更新变化。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**Sandbook 以一个免费的 App Store 条目覆盖 iPhone、iPad 和 Mac。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "iPhone 和 iPad",
            "说明": "[App Store](https://apps.apple.com/app/id6745732885)，iOS 18.2 起，A12 及以上"
          },
          {
            "项目": "Mac",
            "说明": "同一条目，Apple 芯片，macOS 15.2 起"
          },
          {
            "项目": "价格",
            "说明": "免费；未列订阅或应用内购买"
          },
          {
            "项目": "官网",
            "说明": "[sandbook.app](https://sandbook.app)"
          },
          {
            "项目": "隐私政策",
            "说明": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "项目": "更新记录",
            "说明": "[新功能](https://sandbook.app/whats-new)"
          }
        ],
        "note": "商店页面标注大小 160.2 MB，并把 Apple Vision 列为兼容设备；官网只介绍 iPhone、iPad 和 Mac。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下来自官网、隐私政策和商店页面，本文未做测试。**"
        ],
        "items": [
          "**扫描与照片。** 扫描件、图片和扫描版 PDF 的文字在设备上识别；相机扫描仅限 iPhone 和 iPad。",
          "**音频导出。** 带章节标记和封面的 M4A；商店页面称可商用且无需署名。",
          "**对话音色。** 在支持的小说里，由第二个声音朗读对话。",
          "**车载与小组件。** iPhone 支持 CarPlay，另有主屏幕和锁屏小组件。",
          "**无障碍。** 厂商称可配合 VoiceOver、语音控制和切换控制使用。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[隐私政策](https://sandbook.app/privacy)称 Sandbook 不收集个人数据，没有账号和广告。** 文件、阅读进度和语音设置保存在设备上，语音模型内置于应用。",
          "同一政策称会收到匿名的崩溃和诊断信息。这与商店标签里的崩溃数据一致，标签还列出设备 ID。该页面没有写公司名称或国家。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发者的声明；Apple 表示未核实商店标签，PromptQuorum 也没有检查应用的网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[LocalText2Voice](/zh/power-local-llm/localtext2voice-review)",
            "平台": "Windows，Linux 需源码",
            "价格 / 许可": "免费，MIT",
            "主要区别": "把长文做成有声书；可选云端 API"
          },
          {
            "应用": "[Univocal](/zh/power-local-llm/univocal-review)",
            "平台": "Mac（Apple 芯片）",
            "价格 / 许可": "一次性购买，闭源",
            "主要区别": "朗读选中文字，也能听写"
          },
          {
            "应用": "[AudioSmith](/zh/power-local-llm/audiosmith-review)",
            "平台": "Mac（Apple 芯片）",
            "价格 / 许可": "免费，AGPL-3.0",
            "主要区别": "带声音克隆和配音的语音工作室"
          }
        ],
        "note": "价格、许可与平台请以各应用自己的页面为准；我们没有将它们与 Sandbook 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能在 iOS 17 或 Intel Mac 上运行吗？",
            "a": "不能。厂商要求 iOS 18.2 及以上，Mac 需 Apple 芯片和 macOS 15.2 及以上。"
          },
          {
            "q": "有浏览器版吗？",
            "a": "官网另有一个更简单的网页朗读工具；应用本身不在浏览器中运行。"
          },
          {
            "q": "如何反馈问题？",
            "a": "官网和隐私政策提供 support@sandbook.app。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Sandbook 适合想用设备端音色免费朗读、能接受没有同步和语言较少的 Apple 用户。由于没有中文语音，若目的是朗读中文内容请选其他工具。旧款 iPhone 或 iPad 请先核对芯片。音质、离线表现和停顿情况本文未测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Sandbook 官网](https://sandbook.app)：功能、限制和系统要求（2026年12月25日查阅）。",
          "[隐私政策](https://sandbook.app/privacy)：数据处理方式。",
          "[新功能](https://sandbook.app/whats-new)：带日期的更新。",
          "[App Store 页面](https://apps.apple.com/app/id6745732885)：版本、日期、销售方、大小和数据标签。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[LocalText2Voice 评测](/zh/power-local-llm/localtext2voice-review)：在本地制作有声书。",
          "[Univocal 评测](/zh/power-local-llm/univocal-review)：Mac 上的朗读与听写。",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review)：Mac 语音工作室。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "title": "مراجعة Sandbook: قيود يجب فحصها على iPhone الأقدم",
    "seoTitle": "مراجعة Sandbook: قيود يجب فحصها على iPhone الأقدم",
    "intro": "Sandbook تطبيق مجاني لأجهزة iPhone وiPad وMac يقرأ الكتب وملفات PDF والمقالات بصوت مسموع. ويقول المطوّر إن الأصوات يولّدها النموذج المفتوح Kokoro-82M المضمَّن في التطبيق على جهازك.",
    "metaDescription": "مراجعة Sandbook: قراءة صوتية مجانية بأصوات على الجهاز لـiPhone وiPad وMac. انتبه لتوقفات الشرائح القديمة، وغياب العربية، وبطاقة بيانات المتجر.",
    "twitterDescription": "مراجعة Sandbook: قراءة صوتية مجانية بأصوات على الجهاز لـiPhone وiPad وMac. انتبه لتوقفات الشرائح القديمة، وغياب العربية، وبطاقة بيانات المتجر.",
    "audience": "مستخدمو iPhone وiPad وMac الذين يريدون الاستماع إلى مستنداتهم ومعرفة قيود الجهاز وطريقة التعامل مع البيانات قبل التثبيت.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Sandbook",
    "targetKeywords": [
      "مراجعة Sandbook",
      "تطبيق Sandbook لقراءة النصوص",
      "تحويل النص إلى كلام دون اتصال",
      "Kokoro TTS iPhone",
      "قراءة PDF بصوت على Mac"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbook قارئ صوتي مجاني تُولَّد أصواته على الجهاز بحسب المطوّر.** **وأهم ما ينبغي معرفته أولاً: على الشرائح الأقدم قد تتوقف القراءة بين الجمل لحظات عند السرعة العالية والشاشة مقفلة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Sandbook دون اتصال بالإنترنت؟",
        "answer": "بحسب المطوّر نعم للكتب والمستندات والصفحات الممسوحة والنص المكتوب. ولا يحتاج إلى اتصال إلا لإضافة صفحة ويب، فيجلبها التطبيق مباشرة من الموقع المستضيف.",
        "bullets": [
          "تصفه صفحة المتجر بأنه مجاني دون حساب أو مشتريات داخلية.",
          "42 صوتاً في ست لغات بحسب الموقع.",
          "يتطلب iOS 18.2 أو macOS 15.2 أو أحدث."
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
        "label": "قبل تثبيت Sandbook",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Sandbook؟",
        "anchor": "what-is-sandbook"
      },
      {
        "label": "كيف تحصل عليه",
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
            "text": "يحوّل Sandbook ملفات EPUB وPDF وWord ونصوص الويب إلى كلام على جهاز iPhone أو iPad أو Mac."
          },
          {
            "type": "plain-terms",
            "text": "تضيف ملفاً أو تلصق رابطاً ثم تضغط تشغيل، فيولّد الجهاز نفسه الصوت، ولا يُرسَل ما تقرؤه إلى خادم صوتي بحسب المطوّر."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.1.8 على App Store في 23 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.",
          "المدخلات: EPUB وPDF وWord وTXT وRTF وMarkdown وHTML والمسح الضوئي والصور والروابط الملصقة.",
          "المخرجات: يمكن تصدير فصل أو كتاب كامل في ملف M4A واحد.",
          "الجهة: يذكر App Store أن البائع هو SmashMelon LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على صفحات المطوّر المنشورة، وقد قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Sandbook أو اختباره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Sandbook",
        "content": "**تحقق من جهازك ولغتك قبل نقل قراءاتك إليه.**",
        "items": [
          "الشرائح الأقدم: يذكر [الموقع](https://sandbook.app) أن القراءة على iPhone XS أو XR أو 11 أو SE (الجيل الثاني)، أو iPad بشريحة A12 أو A13، قد تتوقف لحظات عند نحو 2x وأسرع والشاشة مقفلة.",
          "لا يوجد صوت عربي. الأصوات: 28 بالإنجليزية و4 بالإسبانية و4 بالهندية و3 بالبرتغالية البرازيلية و2 بالإيطالية و1 بالفرنسية.",
          "غير متوفر: ملفات MOBI والمزامنة بين الأجهزة وإصدارا Android وWindows ودعم أجهزة Mac بمعالج Intel.",
          "بطاقة البيانات: تذكر [صفحة App Store](https://apps.apple.com/app/id6745732885) معرّف الجهاز وبيانات الأعطال دون ربطها بهويتك.",
          "البدائل: [LocalText2Voice](/ar/power-local-llm/localtext2voice-review) للكتب الصوتية على Windows، و[Univocal](/ar/power-local-llm/univocal-review) لقراءة النص المحدد على Mac."
        ],
        "note": "كل ما سبق مأخوذ من الصفحات المذكورة في قسم المصادر."
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "ما هو Sandbook؟",
        "content": [
          "**Sandbook تطبيق قراءة يعرض الكتاب أو المستند ويقرؤه مع تمييز الجملة والكلمة الحالية.** لم نعثر على شيفرة مصدرية للتطبيق، أما نموذج الصوت Kokoro-82M فمفتوح.",
          "تتراوح السرعة بين 0.5x و2.5x، ويحتفظ كل كتاب بصوته وموضعه، ويمكنك تحديد نطق اسم ما. وتذكر صفحة المتجر أصواتاً تجريبية قد تتغير مع التحديثات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "كيف تحصل عليه",
        "content": [
          "**يتوفر Sandbook في صفحة مجانية واحدة على App Store تشمل iPhone وiPad وMac.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "iPhone وiPad",
            "التفاصيل": "[App Store](https://apps.apple.com/app/id6745732885)، iOS 18.2 أو أحدث، شريحة A12"
          },
          {
            "الخيار": "Mac",
            "التفاصيل": "الصفحة نفسها، Apple silicon وmacOS 15.2"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "مجاني؛ لا اشتراك ولا شراء داخل التطبيق"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[sandbook.app](https://sandbook.app)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "الخيار": "سجل التحديثات",
            "التفاصيل": "[الجديد](https://sandbook.app/whats-new)"
          }
        ],
        "note": "تذكر صفحة المتجر أن الحجم 160.2 MB وتدرج Apple Vision ضمن الأجهزة المتوافقة، بينما لا يصف الموقع سوى iPhone وiPad وMac."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**مصدر هذه النقاط الموقع وسياسة الخصوصية وصفحة المتجر، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**المسح والصور.** يُتعرَّف على نص الصور وملفات PDF الممسوحة على الجهاز، والمسح بالكاميرا على iPhone وiPad فقط.",
          "**تصدير الصوت.** ملف M4A بعلامات الفصول والغلاف، وتقول صفحة المتجر إنه يمكن استخدامه تجارياً دون نسب.",
          "**صوت الحوار.** في الروايات المدعومة يقرأ صوت ثانٍ الحوارات.",
          "**السيارة والأدوات المصغرة.** CarPlay على iPhone وأدوات على الشاشة الرئيسية وشاشة القفل.",
          "**إمكانية الوصول.** يقول المطوّر إنه يعمل مع VoiceOver والتحكم الصوتي والتحكم بالمفاتيح."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [سياسة الخصوصية](https://sandbook.app/privacy) إن Sandbook لا يجمع بياناتك الشخصية ولا حساب فيه ولا إعلانات.** تبقى الملفات وموضع القراءة وإعدادات الصوت على الجهاز، ونموذج الصوت مدمج في التطبيق.",
          "وتذكر السياسة نفسها وصول معلومات أعطال وتشخيص مجهولة الهوية. وهذا يوافق بيانات الأعطال في بطاقة المتجر التي تذكر أيضاً معرّف الجهاز. ولا تسمي الصفحة شركة أو بلداً."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر؛ وتشير Apple إلى أنها لم تتحقق من بطاقة المتجر، ولم تفحص PromptQuorum حركة الشبكة."
          }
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
            "التطبيق": "[LocalText2Voice](/ar/power-local-llm/localtext2voice-review)",
            "المنصات": "Windows وLinux من المصدر",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "كتب صوتية من نصوص طويلة؛ واجهات سحابية اختيارية"
          },
          {
            "التطبيق": "[Univocal](/ar/power-local-llm/univocal-review)",
            "المنصات": "Mac بمعالج Apple",
            "السعر / الترخيص": "شراء لمرة واحدة، مغلق المصدر",
            "الفرق الأساسي": "يقرأ النص المحدد ويستقبل الإملاء"
          },
          {
            "التطبيق": "[AudioSmith](/ar/power-local-llm/audiosmith-review)",
            "المنصات": "Mac بمعالج Apple",
            "السعر / الترخيص": "مجاني، AGPL-3.0",
            "الفرق الأساسي": "استوديو صوت مع استنساخ ودبلجة"
          }
        ],
        "note": "قارن السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل Sandbook."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل على iOS 17 أو على Mac بمعالج Intel؟",
            "a": "لا. يشترط المطوّر iOS 18.2 أو أحدث، وعلى Mac معالج Apple مع macOS 15.2 أو أحدث."
          },
          {
            "q": "هل توجد نسخة للمتصفح؟",
            "a": "يقدم الموقع قارئاً منفصلاً أبسط للمتصفح، أما التطبيق فلا يعمل داخل المتصفح."
          },
          {
            "q": "كيف أبلغ عن مشكلة؟",
            "a": "يذكر الموقع وسياسة الخصوصية العنوان support@sandbook.app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Sandbook أصحاب أجهزة Apple الذين يريدون قراءة صوتية مجانية بأصوات على الجهاز ويستغنون عن المزامنة ويكتفون بلغات قليلة. ولأنه بلا صوت عربي فلا يصلح لمن غرضه الاستماع إلى العربية. تحقق من شريحة الجهاز الأقدم أولاً. لم تُختبر جودة الصوت ولا العمل دون اتصال ولا التوقفات هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Sandbook](https://sandbook.app): الميزات والقيود والمتطلبات، قُرئ في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://sandbook.app/privacy): التعامل مع البيانات.",
          "[الجديد](https://sandbook.app/whats-new): تغييرات مؤرخة.",
          "[صفحة App Store](https://apps.apple.com/app/id6745732885): الإصدار والتاريخ والبائع والحجم وبطاقة البيانات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LocalText2Voice](/ar/power-local-llm/localtext2voice-review): إنتاج الكتب الصوتية محلياً.",
          "[مراجعة Univocal](/ar/power-local-llm/univocal-review): القراءة والإملاء على Mac.",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review): استوديو صوت لأجهزة Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي."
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
    "title": "Sandbook 리뷰: 구형 iPhone의 제한 확인",
    "seoTitle": "Sandbook 리뷰: 구형 iPhone의 제한 확인",
    "intro": "Sandbook은 책, PDF, 기사를 소리 내어 읽어 주는 무료 iPhone·iPad·Mac 앱입니다. 개발사에 따르면 음성은 앱에 포함된 공개 모델 Kokoro-82M이 기기에서 만듭니다.",
    "metaDescription": "Sandbook 리뷰: iPhone·iPad·Mac용 무료 기기 내 음성 읽어주기 앱입니다. 구형 칩의 끊김, 한국어 음성 부재, App Store 데이터 표시를 확인하십시오.",
    "twitterDescription": "Sandbook 리뷰: iPhone·iPad·Mac용 무료 기기 내 음성 읽어주기 앱입니다. 구형 칩의 끊김, 한국어 음성 부재, App Store 데이터 표시를 확인하십시오.",
    "audience": "문서를 음성으로 듣고 싶고 설치 전에 기기 제한과 데이터 처리를 알고 싶은 iPhone, iPad, Mac 사용자입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Sandbook 리뷰",
    "targetKeywords": [
      "Sandbook 리뷰",
      "Sandbook 읽어주기 앱",
      "오프라인 TTS 아이폰",
      "Kokoro TTS iPhone",
      "맥 PDF 읽어주기"
    ],
    "current_models_mentioned": [
      "Kokoro-82M"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Sandbook은 개발사에 따르면 음성을 기기에서 생성하는 무료 읽어주기 앱입니다.** **먼저 알아둘 점은 구형 칩에서 화면을 잠그고 빠르게 읽으면 문장 사이가 잠시 끊길 수 있다는 것입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Sandbook은 인터넷 없이 작동합니까?",
        "answer": "개발사에 따르면 책, 문서, 스캔한 페이지, 입력한 글은 가능합니다. 웹 페이지를 추가할 때만 연결이 필요하며, 앱은 해당 사이트에서 직접 가져옵니다.",
        "bullets": [
          "스토어에는 무료이며 계정과 인앱 결제가 없다고 되어 있습니다.",
          "사이트에 따르면 6개 언어 42개 음성입니다.",
          "iOS 18.2 또는 macOS 15.2 이상이 필요합니다."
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
        "label": "Sandbook 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Sandbook란 무엇입니까?",
        "anchor": "what-is-sandbook"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
        "label": "결론",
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
            "text": "Sandbook은 EPUB, PDF, Word, 웹 글을 iPhone, iPad, Mac에서 음성으로 바꿉니다."
          },
          {
            "type": "plain-terms",
            "text": "파일을 추가하거나 링크를 붙여 넣고 재생하면 기기가 직접 목소리를 만듭니다. 개발사에 따르면 읽는 내용은 음성 서버로 보내지지 않습니다."
          }
        ],
        "items": [
          "유지 관리: 버전 1.1.8이 2026년 12월 23일 App Store에 출시되어 방치 경고 대상이 아닙니다.",
          "입력: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, 스캔, 사진, 붙여 넣은 링크.",
          "출력: 한 장이나 책 전체를 하나의 M4A 파일로 내보낼 수 있습니다.",
          "판매자: App Store에는 SmashMelon LLC로 표시됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 개발사가 공개한 페이지(2026년 12월 25일 확인)를 바탕으로 작성했습니다. PromptQuorum은 Sandbook을(를) 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Sandbook 설치 전 확인 사항",
        "content": "**읽을거리를 옮기기 전에 기기와 언어를 확인하십시오.**",
        "items": [
          "구형 칩: [공식 사이트](https://sandbook.app)에 따르면 iPhone XS, XR, 11, SE(2세대)나 A12·A13 iPad에서는 화면 잠금 상태로 약 2배속 이상 읽을 때 잠시 끊길 수 있습니다.",
          "한국어 음성이 없습니다. 음성은 영어 28, 스페인어 4, 힌디어 4, 브라질 포르투갈어 3, 이탈리아어 2, 프랑스어 1개입니다.",
          "없는 기능: MOBI 파일, 기기 간 동기화, Android·Windows 버전, Intel Mac 지원.",
          "데이터 표시: [App Store 페이지](https://apps.apple.com/app/id6745732885)에는 신원과 연결되지 않는 기기 ID와 충돌 데이터가 있습니다.",
          "대안: Windows에서 오디오북은 [LocalText2Voice](/ko/power-local-llm/localtext2voice-review), Mac에서 선택한 글 읽기는 [Univocal](/ko/power-local-llm/univocal-review)입니다."
        ],
        "note": "위의 모든 내용은 출처에 적은 페이지에 근거합니다."
      },
      "overview": {
        "id": "what-is-sandbook",
        "title": "Sandbook란 무엇입니까?",
        "content": [
          "**Sandbook은 읽기 앱으로, 책이나 문서를 보여 주며 현재 문장과 단어를 강조해 읽습니다.** 앱의 소스 코드는 찾지 못했고, 사용하는 음성 모델 Kokoro-82M은 공개 모델입니다.",
          "속도는 0.5~2.5배이며 책마다 음성과 위치를 기억하고 이름 발음도 지정할 수 있습니다. 스토어에는 업데이트에 따라 바뀔 수 있는 베타 음성도 언급됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "구하는 방법",
        "content": [
          "**Sandbook은 iPhone, iPad, Mac을 함께 지원하는 무료 App Store 항목 하나입니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "iPhone·iPad",
            "내용": "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2 이상, A12 이상"
          },
          {
            "항목": "Mac",
            "내용": "같은 항목, Apple silicon과 macOS 15.2 이상"
          },
          {
            "항목": "가격",
            "내용": "무료, 구독이나 인앱 결제 표시 없음"
          },
          {
            "항목": "웹사이트",
            "내용": "[sandbook.app](https://sandbook.app)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "항목": "업데이트 내역",
            "내용": "[새 소식](https://sandbook.app/whats-new)"
          }
        ],
        "note": "스토어에는 크기가 160.2 MB이고 Apple Vision도 호환 기기로 나옵니다. 공식 사이트는 iPhone, iPad, Mac만 설명합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인되는 기능",
        "content": [
          "**공식 사이트, 개인정보처리방침, 스토어 정보에 근거하며 여기서 테스트하지는 않았습니다.**"
        ],
        "items": [
          "**스캔과 사진.** 스캔, 이미지, 이미지 PDF의 글자를 기기에서 인식합니다. 카메라 스캔은 iPhone과 iPad만 됩니다.",
          "**오디오 내보내기.** 장 표시와 표지가 있는 M4A이며, 스토어에는 출처 표시 없이 상업적 사용이 가능하다고 되어 있습니다.",
          "**대화 음성.** 지원되는 소설에서는 두 번째 목소리가 대사를 읽습니다.",
          "**차량과 위젯.** iPhone의 CarPlay, 홈 화면과 잠금 화면 위젯.",
          "**접근성.** 개발사는 VoiceOver, 음성 명령, 스위치 제어를 지원한다고 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보처리방침](https://sandbook.app/privacy)은 개인 데이터를 수집하지 않으며 계정과 광고가 없다고 합니다.** 파일, 읽던 위치, 음성 설정은 기기에 저장되고 음성 모델은 앱에 포함됩니다.",
          "같은 방침은 익명의 충돌·진단 정보를 받는다고 밝힙니다. 이는 스토어 표시의 충돌 데이터와 일치하며, 표시에는 기기 ID도 있습니다. 페이지에 회사명과 국가는 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 설명입니다. Apple은 스토어 표시를 검증하지 않았다고 밝히며, PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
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
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[LocalText2Voice](/ko/power-local-llm/localtext2voice-review)",
            "지원 환경": "Windows, Linux는 소스",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "긴 글을 오디오북으로 제작, 클라우드 API 선택"
          },
          {
            "앱": "[Univocal](/ko/power-local-llm/univocal-review)",
            "지원 환경": "Mac(Apple silicon)",
            "가격 / 라이선스": "일회 구매, 비공개 소스",
            "주요 차이": "선택한 글 읽기와 받아쓰기"
          },
          {
            "앱": "[AudioSmith](/ko/power-local-llm/audiosmith-review)",
            "지원 환경": "Mac(Apple silicon)",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "주요 차이": "음성 복제와 더빙 스튜디오"
          }
        ],
        "note": "가격, 라이선스, 지원 환경은 각 앱의 페이지에서 확인하십시오. 어느 것도 Sandbook과(와) 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "iOS 17이나 Intel Mac에서 됩니까?",
            "a": "안 됩니다. iOS 18.2 이상, Mac은 Apple silicon과 macOS 15.2 이상이 필요합니다."
          },
          {
            "q": "브라우저 버전이 있습니까?",
            "a": "공식 사이트에 별도의 간단한 브라우저 리더가 있으며, 앱 자체는 브라우저에서 실행되지 않습니다."
          },
          {
            "q": "문제는 어디에 알립니까?",
            "a": "사이트와 방침에 support@sandbook.app이 안내되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Sandbook은 동기화가 없고 언어가 적어도 기기 음성으로 무료 읽어주기를 원하는 Apple 기기 사용자에게 맞습니다. 한국어 음성이 없으므로 한국어를 들으려는 목적에는 맞지 않습니다. 구형 기기라면 칩을 먼저 확인하십시오. 음질, 오프라인 동작, 끊김은 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Sandbook 공식 사이트](https://sandbook.app): 기능, 제한, 요구 사항(2026년 12월 25일 확인).",
          "[개인정보처리방침](https://sandbook.app/privacy): 데이터 처리.",
          "[새 소식](https://sandbook.app/whats-new): 날짜가 있는 변경 내역.",
          "[App Store 페이지](https://apps.apple.com/app/id6745732885): 버전, 날짜, 판매자, 크기, 데이터 표시."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[LocalText2Voice 리뷰](/ko/power-local-llm/localtext2voice-review): 로컬 오디오북 제작.",
          "[Univocal 리뷰](/ko/power-local-llm/univocal-review): Mac 읽어주기와 받아쓰기.",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac 음성 스튜디오.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  },
}
