// Sandbook Review: offline text to speech for iPhone, iPad and Mac
// Slug: sandbook-review. Companion to: localtext2voice-review, univocal-review, audiosmith-review
// Sources (read 2026-12-25 and 2027-01-01, no hands-on testing): sandbook.app, sandbook.app/privacy, sandbook.app/whats-new, the App Store listing id6745732885 and Apple's iTunes lookup for it
// (version 1.1.9, released 2026-12-26, read 2027-01-01). Free app, so no storefront prices. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://sandbook.app",
    nugget: {
      angle: "free on-device read-aloud with whole-book M4A export",
      fact: "The maker says Sandbook runs 42 voices on the device, is free without an account and exports a chapter or whole book as one M4A with chapter markers.",
      sourceUrl: "https://sandbook.app",
      readDate: "2027-01-01"
    },
    title: "Sandbook Review: Free Offline Read-Aloud With M4A Export",
    seoTitle: "Sandbook Review: Free Offline Read-Aloud With M4A Export",
    intro: "Sandbook is a free app for iPhone, iPad and Mac that reads books, PDFs and articles aloud. Its maker says the voices come from the open Kokoro-82M model, bundled in the app and run on your device.",
    metaDescription: "Sandbook is a free read-aloud app for iPhone, iPad and Mac with 42 on-device voices and M4A audiobook export. Setup, requirements and limits.",
    twitterDescription: "Sandbook is a free read-aloud app for iPhone, iPad and Mac with 42 on-device voices and M4A audiobook export. Setup, requirements and limits.",
    audience: "iPhone, iPad and Mac users who want documents read aloud and want to know the device limits and data handling before installing.",
    readTime: "4 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "sandbook review",
    targetKeywords: [
      "sandbook review",
      "sandbook text to speech",
      "sandbook app offline tts",
      "kokoro tts iphone app",
      "offline pdf reader aloud mac"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Sandbook reads books and PDFs aloud with 42 voices that run on your device, free and without an account, and can save a whole book as one M4A file with chapter markers, according to its [maker](https://sandbook.app).** On older chips, reading with the screen locked at about 2x and faster can pause briefly between sentences.",
    quickAnswerTop: {
      en: {
        question: "Does Sandbook work without an internet connection?",
        answer: "According to the maker, yes for books, documents, scanned pages and typed text. Only adding a web page or downloading a free classic needs a connection; a web page is fetched straight from the site hosting it.",
        bullets: [
          "The listing calls it free, with no account or in-app purchase.",
          "42 voices across six languages, per the site.",
          "Needs iOS 18.2 or macOS 15.2 or later."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Sandbook",
        anchor: "before-you-install"
      },
      {
        label: "What Is Sandbook?",
        anchor: "what-is-sandbook"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "What Sandbook Does",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "How to Set Up Sandbook",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sandbook turns EPUB, PDF, Word and web text into speech on your own iPhone, iPad or Mac."
          },
          {
            type: "plain-terms",
            text: "You add a file or paste a link, press play, and the device itself produces the voice, so what you read is not sent to a speech server, per the maker."
          }
        ],
        items: [
          "Version 1.1.9 was released on the App Store on 26 December 2026; its notes list a fix for uneven loudness on newer devices and a pause while Siri reads a notification.",
          "Input: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, scans, photos and pasted links.",
          "Output: a chapter or a whole book can be exported as one M4A file.",
          "Maker: SmashMelon LLC is named as the seller on the App Store."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the maker’s published pages, read on 25 December 2026 and 1 January 2027. PromptQuorum has not installed or tested Sandbook."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Sandbook",
        content: "**Check your device and your language before you move your reading list over.**",
        items: [
          "Older chips: on an iPhone XS, XR, 11 or SE (2nd generation), or an A12 or A13 iPad, screen-locked reading at around 2x and faster can pause briefly, the [site](https://sandbook.app) says.",
          "Voice choice is uneven: 28 English voices, 4 Spanish, 4 Hindi, 3 Brazilian Portuguese, 2 Italian and 1 French. No other languages are listed.",
          "Missing: no MOBI files, no sync between devices, no Android or Windows version and no Intel Mac support.",
          "Data label: the [App Store listing](https://apps.apple.com/app/id6745732885) reports a device ID and crash data, not linked to your identity.",
          "Alternatives: [LocalText2Voice](/power-local-llm/localtext2voice-review) for audiobooks on Windows, [Univocal](/power-local-llm/univocal-review) for reading selected text on a Mac."
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "What Is Sandbook?",
        content: [
          "**Sandbook is a reader app: it shows your book or document and speaks it while highlighting the current sentence and word.** The app is closed source as far as we found; the speech model it uses, Kokoro-82M, is open.",
          "Speed runs from 0.5x to 2.5x, each book keeps its own voice and position, and you can tell the app how to pronounce a name. The listing also mentions beta voices that can change between updates."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Get It",
        content: [
          "**Sandbook is one free App Store listing covering iPhone, iPad and Mac.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "iPhone and iPad",
            Details: "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, A12 chip or later"
          },
          {
            Option: "Mac",
            Details: "Same listing, Apple silicon and macOS 15.2+"
          },
          {
            Option: "Price",
            Details: "Free; no subscription or in-app purchase listed"
          },
          {
            Option: "Website",
            Details: "[sandbook.app](https://sandbook.app)"
          },
          {
            Option: "Privacy policy",
            Details: "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            Option: "Version history",
            Details: "[What’s new](https://sandbook.app/whats-new)"
          }
        ],
        note: "The listing gives the size as 162.4 MB and also names Apple Vision as compatible; the maker’s site describes only iPhone, iPad and Mac."
      },
      features: {
        id: "key-features",
        title: "What Sandbook Does",
        items: [
          "**Scans and photos.** Text in camera scans, pictures and scanned PDFs is recognized on the device; camera scanning is iPhone and iPad only.",
          "**Audio export.** M4A with chapter markers and cover; the listing says the audio may be used commercially without attribution.",
          "**Dialogue voice.** In supported novels a second voice reads the dialogue.",
          "**Car and widgets.** CarPlay on iPhone, plus Home Screen and Lock Screen widgets.",
          "**Accessibility.** The maker says it works with VoiceOver, Voice Control and Switch Control."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The [privacy policy](https://sandbook.app/privacy) says Sandbook does not collect your personal data and has no account and no ads.** Files, reading position and voice settings are stored on the device, and the speech model is bundled inside the app.",
          "The same policy says the app receives anonymous crash and diagnostic information. That fits the store label’s crash data, while the label also lists a device ID. The policy page names no company or country."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the developer’s declarations; Apple states it has not verified the store label."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Sandbook",
        numberedItems: [
          "Check your device: iPhone XS, XR or newer with iOS 18.2+, an iPad with A12 or newer, or an Apple silicon Mac with macOS 15.2+.",
          "Get Sandbook from the App Store; one listing covers iPhone, iPad and Mac.",
          "Open it and press play on the included sample book, Alice’s Adventures in Wonderland.",
          "Add your own files from Files, with Open With, or from any app’s share sheet.",
          "For a web page, paste the link on the Import page or use Save to Sandbook in your browser (this needs a connection).",
          "Pick a voice and speed; each book remembers its own."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**iPhone:** XS, XR or newer, iOS 18.2 or later.",
          "**iPad:** A12 chip or newer, iPadOS 18.2 or later.",
          "**Mac:** Apple silicon (M1 or later), macOS 15.2 or later; no Intel Macs.",
          "**Older chips:** screen-locked listening at about 2x and faster can pause between sentences."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Make an audiobook:** export a chapter or a whole book as M4A with chapter markers and cover.",
          "**Read paper:** scan pages with the camera (iPhone and iPad) or share a screenshot; text is recognized on the device.",
          "**Fix a name:** teach Sandbook how to pronounce it, for one book or for all."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Loading MOBI files.** They are not supported.",
          "**Expecting sync between devices.** There is none, and no iCloud sync.",
          "**Looking for a German, Japanese or other voice.** Reading works in six languages only.",
          "**Leaving the app during an export on systems before iOS 26.** The export pauses until you return."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[LocalText2Voice](/power-local-llm/localtext2voice-review)",
            Platforms: "Windows, Linux from source",
            "Price / license": "Free, MIT",
            "Key difference": "Turns long texts into audiobooks; optional cloud APIs"
          },
          {
            App: "[Univocal](/power-local-llm/univocal-review)",
            Platforms: "Mac (Apple silicon)",
            "Price / license": "One-time purchase, closed source",
            "Key difference": "Reads selected text and also takes dictation"
          },
          {
            App: "[AudioSmith](/power-local-llm/audiosmith-review)",
            Platforms: "Mac (Apple silicon)",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Voice studio with cloning and dubbing"
          }
        ],
        note: "Compare price, license and platforms on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can Sandbook run on iOS 17 or an Intel Mac?",
            a: "No. The maker states iOS 18.2 or later and, on the Mac, Apple silicon with macOS 15.2 or later."
          },
          {
            q: "Is there a browser version?",
            a: "The site offers a separate, simpler browser reader; the app itself does not run in a browser."
          },
          {
            q: "How do I report a problem?",
            a: "The site and privacy policy give support@sandbook.app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Sandbook suits Apple device owners who want a free reader with on-device voices and can live without sync and with a short list of languages. Check the chip in an older iPhone or iPad before relying on screen-locked listening at high speed. Try your own book first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Sandbook website](https://sandbook.app) — features, limits and requirements, read 25 December 2026.",
          "[Privacy policy](https://sandbook.app/privacy) — data handling.",
          "[What’s new](https://sandbook.app/whats-new) — dated changes.",
          "[App Store listing](https://apps.apple.com/app/id6745732885) — version, date, seller, size and data label."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LocalText2Voice Review](/power-local-llm/localtext2voice-review) — local audiobook production.",
          "[Univocal Review](/power-local-llm/univocal-review) — read-aloud and dictation on the Mac.",
          "[AudioSmith Review](/power-local-llm/audiosmith-review) — a Mac voice studio.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Sandbook Review: Free Offline Read-Aloud With M4A Export",
      description: "Sandbook is a free read-aloud app for iPhone, iPad and Mac with 42 on-device voices and M4A audiobook export. Setup, requirements and limits.",
      url: "https://www.promptquorum.com/power-local-llm/sandbook-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      about: [
        {
          "@type": "Thing",
          name: "Sandbook"
        },
        {
          "@type": "Thing",
          name: "Text to speech"
        },
        {
          "@type": "Thing",
          name: "Kokoro-82M"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sandbook-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Sandbook Review",
          item: "https://www.promptquorum.com/power-local-llm/sandbook-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Sandbook Rezension: gratis offline vorlesen, M4A-Export",
    seoTitle: "Sandbook Rezension: gratis offline vorlesen, M4A-Export",
    intro: "Sandbook ist eine kostenlose App für iPhone, iPad und Mac, die Bücher, PDFs und Artikel vorliest. Laut Hersteller stammen die Stimmen vom offenen Modell Kokoro-82M, das in der App steckt und auf Ihrem Gerät läuft.",
    metaDescription: "Sandbook: kostenlose Vorlese-App für iPhone, iPad und Mac mit 42 Stimmen auf dem Gerät und M4A-Hörbuchexport. Einrichtung, Anforderungen, Grenzen.",
    twitterDescription: "Sandbook: kostenlose Vorlese-App für iPhone, iPad und Mac mit 42 Stimmen auf dem Gerät und M4A-Hörbuchexport. Einrichtung, Anforderungen, Grenzen.",
    audience: "Nutzer von iPhone, iPad und Mac, die Dokumente vorlesen lassen möchten und vor der Installation Gerätegrenzen und Datenumgang kennen wollen.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "sandbook test",
    targetKeywords: [
      "sandbook test",
      "sandbook vorlese app",
      "sandbook offline tts",
      "kokoro tts iphone app",
      "pdf vorlesen offline mac"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Laut [Hersteller](https://sandbook.app) liest Sandbook Bücher und PDFs mit 42 Stimmen vor, die auf Ihrem Gerät laufen, kostenlos und ohne Konto, und speichert ein ganzes Buch als eine M4A-Datei mit Kapitelmarken.** Auf älteren Chips kann das Lesen bei gesperrtem Bildschirm ab etwa 2x kurz zwischen Sätzen stocken.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Sandbook ohne Internetverbindung?",
        answer: "Laut Hersteller ja, für Bücher, Dokumente, gescannte Seiten und getippten Text. Eine Verbindung braucht nur das Hinzufügen einer Webseite oder das Laden eines kostenlosen Klassikers; Webseiten holt die App direkt von der jeweiligen Website.",
        bullets: [
          "Laut Store-Eintrag kostenlos, ohne Konto und In-App-Kauf.",
          "42 Stimmen in sechs Sprachen, so die Website.",
          "Benötigt iOS 18.2 oder macOS 15.2 oder neuer."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Sandbook",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Sandbook?",
        anchor: "what-is-sandbook"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Was Sandbook kann",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Sandbook einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Wettbewerber und Alternativen",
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
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sandbook wandelt EPUB, PDF, Word und Webtexte auf Ihrem iPhone, iPad oder Mac in Sprache um."
          },
          {
            type: "plain-terms",
            text: "Sie fügen eine Datei hinzu oder setzen einen Link ein, drücken auf Wiedergabe, und das Gerät selbst erzeugt die Stimme. Laut Hersteller geht Ihr Lesestoff an keinen Sprachserver."
          }
        ],
        items: [
          "Version 1.1.9 erschien am 26. Dezember 2026 im App Store; laut Versionshinweisen behebt sie ungleiche Lautstärke auf neueren Geräten; außerdem pausiert die App nun, während Siri eine Mitteilung vorliest.",
          "Eingabe: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, Scans, Fotos und eingefügte Links.",
          "Ausgabe: Ein Kapitel oder ein ganzes Buch lässt sich als eine M4A-Datei exportieren.",
          "Anbieter: Im App Store ist SmashMelon LLC als Verkäufer genannt."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind die veröffentlichten Seiten des Herstellers, gelesen am 25. Dezember 2026 und 1. Januar 2027. PromptQuorum hat Sandbook nicht installiert oder getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Sandbook",
        content: "**Prüfen Sie Gerät und Sprache, bevor Sie Ihre Leseliste umziehen.**",
        items: [
          "Ältere Chips: Auf iPhone XS, XR, 11 oder SE (2. Generation) sowie iPads mit A12 oder A13 kann das Lesen bei gesperrtem Bildschirm ab etwa 2x kurz stocken, so die [Website](https://sandbook.app).",
          "Ungleiche Stimmenauswahl: 28 englische, 4 spanische, 4 Hindi-, 3 brasilianisch-portugiesische, 2 italienische und 1 französische Stimme. Deutsch ist nicht aufgeführt.",
          "Es fehlen: MOBI-Dateien, Synchronisation zwischen Geräten, Versionen für Android und Windows sowie Unterstützung für Intel-Macs.",
          "Datenlabel: Der [App-Store-Eintrag](https://apps.apple.com/app/id6745732885) nennt Geräte-ID und Absturzdaten, nicht mit Ihrer Identität verknüpft.",
          "Alternativen: [LocalText2Voice](/de/power-local-llm/localtext2voice-review) für Hörbücher unter Windows, [Univocal](/de/power-local-llm/univocal-review) zum Vorlesen markierter Texte am Mac."
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "Was ist Sandbook?",
        content: [
          "**Sandbook ist eine Lese-App: Sie zeigt Buch oder Dokument an, liest vor und hebt dabei Satz und Wort hervor.** Einen Quellcode der App haben wir nicht gefunden; das verwendete Sprachmodell Kokoro-82M ist offen.",
          "Das Tempo reicht von 0,5x bis 2,5x, jedes Buch merkt sich Stimme und Position, und Sie können die Aussprache eines Namens vorgeben. Der Store-Eintrag nennt außerdem Beta-Stimmen, die sich mit Updates ändern können."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Bezugsquelle",
        content: [
          "**Sandbook gibt es als einen kostenlosen App-Store-Eintrag für iPhone, iPad und Mac.**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "iPhone und iPad",
            Angaben: "[App Store](https://apps.apple.com/app/id6745732885), ab iOS 18.2, A12 oder neuer"
          },
          {
            Option: "Mac",
            Angaben: "Derselbe Eintrag, Apple Silicon, ab macOS 15.2"
          },
          {
            Option: "Preis",
            Angaben: "Kostenlos; kein Abo, kein In-App-Kauf gelistet"
          },
          {
            Option: "Website",
            Angaben: "[sandbook.app](https://sandbook.app)"
          },
          {
            Option: "Datenschutzerklärung",
            Angaben: "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            Option: "Versionsverlauf",
            Angaben: "[Neuerungen](https://sandbook.app/whats-new)"
          }
        ],
        note: "Der Eintrag nennt 162,4 MB Größe und führt auch Apple Vision als kompatibel; die Website beschreibt nur iPhone, iPad und Mac."
      },
      features: {
        id: "key-features",
        title: "Was Sandbook kann",
        items: [
          "**Scans und Fotos.** Text aus Kamerascans, Bildern und gescannten PDFs wird auf dem Gerät erkannt; Scannen per Kamera nur auf iPhone und iPad.",
          "**Audio-Export.** M4A mit Kapitelmarken und Cover; laut Eintrag darf das Audio ohne Namensnennung kommerziell genutzt werden.",
          "**Dialogstimme.** In unterstützten Romanen liest eine zweite Stimme die Dialoge.",
          "**Auto und Widgets.** CarPlay auf dem iPhone sowie Widgets für Home- und Sperrbildschirm.",
          "**Bedienungshilfen.** Laut Hersteller funktioniert die App mit VoiceOver, Sprachsteuerung und Schaltersteuerung."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzerklärung](https://sandbook.app/privacy) erhebt Sandbook keine personenbezogenen Daten und hat weder Konto noch Werbung.** Dateien, Leseposition und Stimmeinstellungen bleiben auf dem Gerät, und das Sprachmodell liegt in der App.",
          "Dieselbe Erklärung sagt, dass anonyme Absturz- und Diagnoseinformationen eingehen. Das passt zu den Absturzdaten im Store-Label, das zusätzlich eine Geräte-ID nennt. Ein Unternehmen oder Land nennt die Seite nicht."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Entwicklers; Apple weist darauf hin, das Store-Label nicht geprüft zu haben."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Sandbook einrichten",
        numberedItems: [
          "Gerät prüfen: iPhone XS, XR oder neuer mit iOS 18.2+, iPad mit A12 oder neuer, oder ein Mac mit Apple-Chip und macOS 15.2+.",
          "Sandbook aus dem App Store laden; ein Eintrag gilt für iPhone, iPad und Mac.",
          "Öffnen und beim mitgelieferten Beispielbuch Alice’s Adventures in Wonderland auf Wiedergabe tippen.",
          "Eigene Dateien über Dateien, „Öffnen mit“ oder das Teilen-Menü anderer Apps hinzufügen.",
          "Für eine Webseite den Link auf der Import-Seite einfügen oder im Browser „Save to Sandbook“ nutzen (braucht eine Verbindung).",
          "Stimme und Tempo wählen; jedes Buch merkt sich seine Einstellung."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**iPhone:** XS, XR oder neuer, ab iOS 18.2.",
          "**iPad:** A12-Chip oder neuer, ab iPadOS 18.2.",
          "**Mac:** Apple-Chip (ab M1), ab macOS 15.2; keine Intel-Macs.",
          "**Ältere Chips:** Das Hören bei gesperrtem Bildschirm kann ab etwa 2x zwischen Sätzen stocken."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Hörbuch erstellen:** ein Kapitel oder ein ganzes Buch als M4A mit Kapitelmarken und Cover exportieren.",
          "**Papier vorlesen lassen:** Seiten mit der Kamera scannen (iPhone und iPad) oder einen Screenshot teilen; der Text wird auf dem Gerät erkannt.",
          "**Namen korrigieren:** Sandbook die Aussprache beibringen, für ein Buch oder für alle."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**MOBI-Dateien laden.** Sie werden nicht unterstützt.",
          "**Synchronisation zwischen Geräten erwarten.** Es gibt keine, auch nicht über iCloud.",
          "**Eine deutsche oder japanische Stimme suchen.** Vorgelesen wird nur in sechs Sprachen.",
          "**Die App beim Export vor iOS 26 verlassen.** Der Export pausiert, bis Sie zurückkehren."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[LocalText2Voice](/de/power-local-llm/localtext2voice-review)",
            Plattformen: "Windows, Linux aus Quellcode",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Macht aus langen Texten Hörbücher; Cloud-APIs optional"
          },
          {
            App: "[Univocal](/de/power-local-llm/univocal-review)",
            Plattformen: "Mac (Apple Silicon)",
            "Preis / Lizenz": "Einmalkauf, Closed Source",
            "Wichtigster Unterschied": "Liest markierten Text und nimmt Diktate auf"
          },
          {
            App: "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            Plattformen: "Mac (Apple Silicon)",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Sprachstudio mit Klonen und Synchronisation"
          }
        ],
        note: "Vergleichen Sie Preis, Lizenz und Plattformen auf den Seiten der jeweiligen App."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft Sandbook unter iOS 17 oder auf einem Intel-Mac?",
            a: "Nein. Der Hersteller verlangt iOS 18.2 oder neuer und am Mac Apple Silicon mit macOS 15.2 oder neuer."
          },
          {
            q: "Gibt es eine Browser-Version?",
            a: "Die Website bietet einen getrennten, einfacheren Vorleser im Browser; die App selbst läuft nicht im Browser."
          },
          {
            q: "Wie melde ich ein Problem?",
            a: "Website und Datenschutzerklärung nennen support@sandbook.app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Sandbook passt zu Besitzern von Apple-Geräten, die kostenlos mit Stimmen auf dem Gerät vorlesen lassen wollen und ohne Synchronisation und mit wenigen Sprachen auskommen. Prüfen Sie den Chip älterer iPhones oder iPads, bevor Sie sich bei hohem Tempo auf das Hören mit gesperrtem Bildschirm verlassen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von Sandbook](https://sandbook.app) — Funktionen, Grenzen und Anforderungen, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://sandbook.app/privacy) — Umgang mit Daten.",
          "[Neuerungen](https://sandbook.app/whats-new) — datierte Änderungen.",
          "[App-Store-Eintrag](https://apps.apple.com/app/id6745732885) — Version, Datum, Verkäufer, Größe und Datenlabel."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LocalText2Voice Rezension](/de/power-local-llm/localtext2voice-review) — Hörbücher lokal erzeugen.",
          "[Univocal Rezension](/de/power-local-llm/univocal-review) — Vorlesen und Diktieren am Mac.",
          "[AudioSmith Rezension](/de/power-local-llm/audiosmith-review) — Sprachstudio für den Mac.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Avis sur Sandbook : lecture vocale hors ligne, export M4A",
    seoTitle: "Avis sur Sandbook : lecture vocale hors ligne, export M4A",
    intro: "Sandbook est une application gratuite pour iPhone, iPad et Mac qui lit à voix haute livres, PDF et articles. Selon l’éditeur, les voix viennent du modèle ouvert Kokoro-82M, intégré à l’application et exécuté sur votre appareil.",
    metaDescription: "Sandbook : lecteur vocal gratuit pour iPhone, iPad et Mac, 42 voix locales et export M4A d’un livre entier. Installation, prérequis et limites.",
    twitterDescription: "Sandbook : lecteur vocal gratuit pour iPhone, iPad et Mac, 42 voix locales et export M4A d’un livre entier. Installation, prérequis et limites.",
    audience: "Utilisateurs d’iPhone, d’iPad et de Mac qui veulent écouter leurs documents et connaître les limites matérielles et le traitement des données avant d’installer.",
    readTime: "4 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "sandbook avis",
    targetKeywords: [
      "sandbook avis",
      "sandbook synthèse vocale",
      "sandbook tts hors ligne",
      "kokoro tts iphone",
      "lire un pdf à voix haute mac"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Sandbook lit livres et PDF avec 42 voix exécutées sur l’appareil, gratuitement et sans compte, et peut enregistrer un livre entier en un seul fichier M4A avec chapitres, selon son [éditeur](https://sandbook.app).** Sur les puces anciennes, la lecture écran verrouillé à environ 2x et plus peut marquer de courtes pauses entre les phrases.",
    quickAnswerTop: {
      fr: {
        question: "Sandbook fonctionne-t-il sans connexion internet ?",
        answer: "Selon l’éditeur, oui pour les livres, documents, pages scannées et textes saisis. Seuls l’ajout d’une page web et le téléchargement d’un classique gratuit demandent une connexion ; une page web est récupérée directement sur le site qui l’héberge.",
        bullets: [
          "La fiche indique : gratuit, sans compte ni achat intégré.",
          "42 voix dans six langues, selon le site.",
          "Exige iOS 18.2 ou macOS 15.2 ou version ultérieure."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Sandbook",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Sandbook ?",
        anchor: "what-is-sandbook"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Ce que fait Sandbook",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Installer et configurer Sandbook",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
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
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sandbook transforme en parole les EPUB, PDF, fichiers Word et pages web sur votre iPhone, iPad ou Mac."
          },
          {
            type: "plain-terms",
            text: "Vous ajoutez un fichier ou collez un lien, lancez la lecture, et l’appareil produit lui-même la voix ; d’après l’éditeur, ce que vous lisez n’est pas envoyé à un serveur vocal."
          }
        ],
        items: [
          "La version 1.1.9 est parue sur l’App Store le 26 décembre 2026 ; ses notes signalent la correction d’un volume inégal sur les appareils récents et une pause quand Siri lit une notification.",
          "Entrées : EPUB, PDF, Word, TXT, RTF, Markdown, HTML, numérisations, photos et liens collés.",
          "Sortie : un chapitre ou un livre entier peut être exporté en un seul fichier M4A.",
          "Éditeur : l’App Store désigne SmashMelon LLC comme vendeur."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur les pages publiées par l’éditeur, lues le 25 décembre 2026 et le 1er janvier 2027. PromptQuorum n’a ni installé ni testé Sandbook."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Sandbook",
        content: "**Vérifiez votre appareil et votre langue avant d’y transférer vos lectures.**",
        items: [
          "Puces anciennes : sur iPhone XS, XR, 11 ou SE (2e génération), ou iPad A12 ou A13, la lecture écran verrouillé vers 2x et plus peut s’interrompre brièvement, indique le [site](https://sandbook.app).",
          "Choix de voix inégal : 28 voix anglaises, 4 espagnoles, 4 en hindi, 3 en portugais du Brésil, 2 italiennes et 1 seule française.",
          "Absents : fichiers MOBI, synchronisation entre appareils, versions Android et Windows, et prise en charge des Mac Intel.",
          "Étiquette de données : la [fiche App Store](https://apps.apple.com/app/id6745732885) mentionne un identifiant d’appareil et des données de plantage, non reliés à votre identité.",
          "Alternatives : [LocalText2Voice](/fr/power-local-llm/localtext2voice-review) pour les livres audio sous Windows, [Univocal](/fr/power-local-llm/univocal-review) pour lire une sélection sur Mac."
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "Qu’est-ce que Sandbook ?",
        content: [
          "**Sandbook est une application de lecture : elle affiche le livre ou le document et le lit en surlignant la phrase et le mot en cours.** Nous n’avons pas trouvé de code source pour l’application ; le modèle vocal Kokoro-82M est ouvert.",
          "La vitesse va de 0,5x à 2,5x, chaque livre garde sa voix et sa position, et vous pouvez corriger la prononciation d’un nom. La fiche mentionne aussi des voix en bêta susceptibles de changer d’une mise à jour à l’autre."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Se le procurer",
        content: [
          "**Sandbook se trouve sous une seule fiche App Store gratuite pour iPhone, iPad et Mac.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "iPhone et iPad",
            "Détails": "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, puce A12 ou plus"
          },
          {
            Option: "Mac",
            "Détails": "Même fiche, puce Apple et macOS 15.2+"
          },
          {
            Option: "Prix",
            "Détails": "Gratuit ; aucun abonnement ni achat intégré"
          },
          {
            Option: "Site web",
            "Détails": "[sandbook.app](https://sandbook.app)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            Option: "Historique",
            "Détails": "[Nouveautés](https://sandbook.app/whats-new)"
          }
        ],
        note: "La fiche indique 162,4 Mo et cite aussi Apple Vision comme compatible ; le site ne décrit que l’iPhone, l’iPad et le Mac."
      },
      features: {
        id: "key-features",
        title: "Ce que fait Sandbook",
        items: [
          "**Numérisations et photos.** Le texte des scans, images et PDF numérisés est reconnu sur l’appareil ; le scan par caméra concerne l’iPhone et l’iPad.",
          "**Export audio.** M4A avec chapitres et couverture ; la fiche dit que l’audio peut servir à des fins commerciales sans attribution.",
          "**Voix de dialogue.** Dans les romans pris en charge, une seconde voix lit les dialogues.",
          "**Voiture et widgets.** CarPlay sur iPhone, widgets d’écran d’accueil et de verrouillage.",
          "**Accessibilité.** Selon l’éditeur, l’application fonctionne avec VoiceOver, le contrôle vocal et le contrôle de sélection."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La [politique de confidentialité](https://sandbook.app/privacy) indique que Sandbook ne collecte pas vos données personnelles et n’a ni compte ni publicité.** Fichiers, position de lecture et réglages de voix restent sur l’appareil, et le modèle vocal est intégré.",
          "La même politique dit que l’éditeur reçoit des informations anonymes de plantage et de diagnostic. Cela concorde avec l’étiquette de la boutique, qui cite en plus un identifiant d’appareil. La page ne nomme ni société ni pays."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations du développeur ; Apple précise ne pas avoir vérifié l’étiquette de la boutique."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Sandbook",
        numberedItems: [
          "Vérifiez l’appareil : iPhone XS, XR ou plus récent sous iOS 18.2+, iPad A12 ou plus récent, ou Mac à puce Apple sous macOS 15.2+.",
          "Téléchargez Sandbook sur l’App Store ; une seule fiche couvre iPhone, iPad et Mac.",
          "Ouvrez-la et lancez la lecture du livre d’exemple fourni, Alice’s Adventures in Wonderland.",
          "Ajoutez vos fichiers depuis Fichiers, avec « Ouvrir avec » ou via le partage d’une autre app.",
          "Pour une page web, collez le lien dans la page Import ou utilisez « Save to Sandbook » dans le navigateur (connexion nécessaire).",
          "Choisissez voix et vitesse ; chaque livre garde les siennes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        items: [
          "**iPhone :** XS, XR ou plus récent, iOS 18.2 ou ultérieur.",
          "**iPad :** puce A12 ou plus récente, iPadOS 18.2 ou ultérieur.",
          "**Mac :** puce Apple (M1 ou plus), macOS 15.2 ou ultérieur ; pas de Mac Intel.",
          "**Puces anciennes :** l’écoute écran verrouillé à environ 2x et plus peut marquer des pauses."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Créer un livre audio :** exportez un chapitre ou un livre entier en M4A avec chapitres et couverture.",
          "**Lire du papier :** scannez des pages avec l’appareil photo (iPhone et iPad) ou partagez une capture ; le texte est reconnu sur l’appareil.",
          "**Corriger un nom :** apprenez à Sandbook sa prononciation, pour un livre ou pour tous."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Charger des fichiers MOBI.** Ils ne sont pas pris en charge.",
          "**Attendre une synchronisation entre appareils.** Il n’y en a pas, y compris via iCloud.",
          "**Chercher une voix allemande ou japonaise.** La lecture ne couvre que six langues.",
          "**Quitter l’app pendant un export avant iOS 26.** L’export s’interrompt jusqu’à votre retour."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[LocalText2Voice](/fr/power-local-llm/localtext2voice-review)",
            Plateformes: "Windows, Linux depuis le code",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Crée des livres audio ; API cloud en option"
          },
          {
            Application: "[Univocal](/fr/power-local-llm/univocal-review)",
            Plateformes: "Mac (puce Apple)",
            "Prix / licence": "Achat unique, code fermé",
            "Différence principale": "Lit une sélection et prend aussi la dictée"
          },
          {
            Application: "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            Plateformes: "Mac (puce Apple)",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Studio vocal avec clonage et doublage"
          }
        ],
        note: "Comparez prix, licence et plateformes sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Sandbook tourne-t-il sous iOS 17 ou sur un Mac Intel ?",
            a: "Non. L’éditeur exige iOS 18.2 ou plus et, sur Mac, une puce Apple avec macOS 15.2 ou plus."
          },
          {
            q: "Existe-t-il une version navigateur ?",
            a: "Le site propose un lecteur web distinct et plus simple ; l’application elle-même ne fonctionne pas dans un navigateur."
          },
          {
            q: "Comment signaler un problème ?",
            a: "Le site et la politique de confidentialité donnent support@sandbook.app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Sandbook convient aux possesseurs d’appareils Apple qui veulent un lecteur gratuit avec des voix locales, sans synchronisation et avec peu de langues. Vérifiez la puce d’un ancien iPhone ou iPad avant de compter sur l’écoute écran verrouillé à grande vitesse."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Sandbook](https://sandbook.app) — fonctions, limites et configuration, lu le 25 décembre 2026.",
          "[Politique de confidentialité](https://sandbook.app/privacy) — traitement des données.",
          "[Nouveautés](https://sandbook.app/whats-new) — changements datés.",
          "[Fiche App Store](https://apps.apple.com/app/id6745732885) — version, date, vendeur, taille et étiquette de données."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur LocalText2Voice](/fr/power-local-llm/localtext2voice-review) — livres audio produits en local.",
          "[Avis sur Univocal](/fr/power-local-llm/univocal-review) — lecture et dictée sur Mac.",
          "[Avis sur AudioSmith](/fr/power-local-llm/audiosmith-review) — un studio vocal pour Mac.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Reseña de Sandbook: lectura sin conexión y audiolibros M4A",
    seoTitle: "Reseña de Sandbook: lectura sin conexión y audiolibros M4A",
    intro: "Sandbook es una aplicación gratuita para iPhone, iPad y Mac que lee en voz alta libros, PDF y artículos. Según el desarrollador, las voces salen del modelo abierto Kokoro-82M, incluido en la app y ejecutado en tu dispositivo.",
    metaDescription: "Sandbook: lector gratuito para iPhone, iPad y Mac con 42 voces en el dispositivo y exportación a audiolibro M4A. Puesta en marcha y límites.",
    twitterDescription: "Sandbook: lector gratuito para iPhone, iPad y Mac con 42 voces en el dispositivo y exportación a audiolibro M4A. Puesta en marcha y límites.",
    audience: "Usuarios de iPhone, iPad y Mac que quieren escuchar sus documentos y conocer los límites de hardware y el trato de datos antes de instalar.",
    readTime: "4 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "sandbook opiniones",
    targetKeywords: [
      "sandbook opiniones",
      "sandbook texto a voz",
      "sandbook tts sin conexión",
      "kokoro tts iphone",
      "leer pdf en voz alta mac"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Sandbook lee libros y PDF en voz alta con 42 voces que funcionan en tu dispositivo, gratis y sin cuenta, y puede guardar un libro entero en un solo archivo M4A con capítulos, según su [desarrollador](https://sandbook.app).** En chips antiguos, la lectura con la pantalla bloqueada a unas 2x o más puede hacer breves pausas entre frases.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Sandbook sin conexión a internet?",
        answer: "Según el desarrollador, sí con libros, documentos, páginas escaneadas y texto escrito. Solo añadir una página web o descargar un clásico gratuito requiere conexión; la app descarga la página web directamente del sitio que la aloja.",
        bullets: [
          "La ficha la describe como gratuita, sin cuenta ni compras.",
          "42 voces en seis idiomas, según la web.",
          "Requiere iOS 18.2 o macOS 15.2 o posterior."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Sandbook",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Sandbook?",
        anchor: "what-is-sandbook"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Qué hace Sandbook",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Cómo configurar Sandbook",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sandbook convierte en voz EPUB, PDF, Word y texto web en tu propio iPhone, iPad o Mac."
          },
          {
            type: "plain-terms",
            text: "Añades un archivo o pegas un enlace, pulsas reproducir y el propio dispositivo genera la voz; según el desarrollador, lo que lees no se envía a un servidor de voz."
          }
        ],
        items: [
          "La versión 1.1.9 salió en la App Store el 26 de diciembre de 2026; sus notas recogen la corrección de un volumen desigual en dispositivos nuevos y una pausa mientras Siri lee una notificación.",
          "Entrada: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, escaneos, fotos y enlaces pegados.",
          "Salida: un capítulo o un libro entero puede exportarse como un único archivo M4A.",
          "Responsable: el App Store indica a SmashMelon LLC como vendedor."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en las páginas publicadas por el fabricante, leídas el 25 de diciembre de 2026 y el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Sandbook."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Sandbook",
        content: "**Comprueba tu dispositivo y tu idioma antes de trasladar allí tus lecturas.**",
        items: [
          "Chips antiguos: en iPhone XS, XR, 11 o SE (2.ª generación), o en iPad con A12 o A13, la lectura con pantalla bloqueada a unas 2x o más puede pausarse brevemente, avisa la [web](https://sandbook.app).",
          "Voces desiguales: 28 en inglés, 4 en español, 4 en hindi, 3 en portugués de Brasil, 2 en italiano y 1 en francés. No figuran otros idiomas.",
          "Faltan: archivos MOBI, sincronización entre dispositivos, versiones para Android y Windows y compatibilidad con Mac Intel.",
          "Etiqueta de datos: la [ficha del App Store](https://apps.apple.com/app/id6745732885) declara un identificador de dispositivo y datos de fallos, no vinculados a tu identidad.",
          "Alternativas: [LocalText2Voice](/es/power-local-llm/localtext2voice-review) para audiolibros en Windows, [Univocal](/es/power-local-llm/univocal-review) para leer texto seleccionado en Mac."
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "¿Qué es Sandbook?",
        content: [
          "**Sandbook es una app de lectura: muestra el libro o documento y lo pronuncia resaltando la frase y la palabra en curso.** No encontramos código fuente de la app; el modelo de voz que usa, Kokoro-82M, es abierto.",
          "La velocidad va de 0,5x a 2,5x, cada libro conserva su voz y posición, y puedes indicar cómo pronunciar un nombre. La ficha menciona además voces en beta que pueden cambiar entre actualizaciones."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Cómo conseguirlo",
        content: [
          "**Sandbook es una sola ficha gratuita del App Store para iPhone, iPad y Mac.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "iPhone y iPad",
            Detalles: "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, chip A12 o posterior"
          },
          {
            "Opción": "Mac",
            Detalles: "La misma ficha, Apple silicon y macOS 15.2+"
          },
          {
            "Opción": "Precio",
            Detalles: "Gratis; sin suscripción ni compras en la app"
          },
          {
            "Opción": "Web",
            Detalles: "[sandbook.app](https://sandbook.app)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "Opción": "Historial",
            Detalles: "[Novedades](https://sandbook.app/whats-new)"
          }
        ],
        note: "La ficha indica 162,4 MB y también cita Apple Vision como compatible; la web solo describe iPhone, iPad y Mac."
      },
      features: {
        id: "key-features",
        title: "Qué hace Sandbook",
        items: [
          "**Escaneos y fotos.** El texto de escaneos, imágenes y PDF escaneados se reconoce en el dispositivo; escanear con la cámara es solo para iPhone y iPad.",
          "**Exportación de audio.** M4A con marcas de capítulo y portada; la ficha dice que el audio puede usarse comercialmente sin atribución.",
          "**Voz de diálogo.** En las novelas compatibles, una segunda voz lee los diálogos.",
          "**Coche y widgets.** CarPlay en el iPhone y widgets de pantalla de inicio y bloqueo.",
          "**Accesibilidad.** Según el desarrollador, funciona con VoiceOver, Control por voz y Control por botón."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [política de privacidad](https://sandbook.app/privacy) dice que Sandbook no recoge tus datos personales y no tiene cuenta ni anuncios.** Los archivos, la posición de lectura y los ajustes de voz quedan en el dispositivo, y el modelo de voz va dentro de la app.",
          "La misma política indica que llega información anónima de fallos y diagnóstico. Coincide con los datos de fallos de la etiqueta de la tienda, que añade un identificador de dispositivo. La página no nombra empresa ni país."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador; Apple advierte que no ha verificado la etiqueta de la tienda."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Sandbook",
        numberedItems: [
          "Comprueba tu dispositivo: iPhone XS, XR o posterior con iOS 18.2+, iPad con A12 o superior, o Mac con chip Apple y macOS 15.2+.",
          "Descarga Sandbook desde la App Store; una sola ficha sirve para iPhone, iPad y Mac.",
          "Ábrela y pulsa reproducir en el libro de muestra, Alice’s Adventures in Wonderland.",
          "Añade tus archivos desde Archivos, con «Abrir con» o desde el menú de compartir de otra app.",
          "Para una página web, pega el enlace en la página Importar o usa «Save to Sandbook» en el navegador (necesita conexión).",
          "Elige voz y velocidad; cada libro recuerda las suyas."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**iPhone:** XS, XR o posterior, con iOS 18.2 o superior.",
          "**iPad:** chip A12 o superior, con iPadOS 18.2 o superior.",
          "**Mac:** chip Apple (M1 o posterior), macOS 15.2 o superior; sin Mac Intel.",
          "**Chips antiguos:** escuchar con la pantalla bloqueada a unas 2x o más puede pausar entre frases."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Crear un audiolibro:** exporta un capítulo o un libro entero en M4A con capítulos y portada.",
          "**Leer papel:** escanea páginas con la cámara (iPhone y iPad) o comparte una captura; el texto se reconoce en el dispositivo.",
          "**Corregir un nombre:** enseña a Sandbook cómo pronunciarlo, en un libro o en todos."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Cargar archivos MOBI.** No son compatibles.",
          "**Esperar sincronización entre dispositivos.** No la hay, tampoco con iCloud.",
          "**Buscar una voz en alemán o japonés.** Solo lee en seis idiomas.",
          "**Salir de la app durante una exportación antes de iOS 26.** Se pausa hasta que vuelves."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[LocalText2Voice](/es/power-local-llm/localtext2voice-review)",
            Plataformas: "Windows, Linux desde código",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Convierte textos largos en audiolibros; API en la nube opcionales"
          },
          {
            "Aplicación": "[Univocal](/es/power-local-llm/univocal-review)",
            Plataformas: "Mac (Apple silicon)",
            "Precio / licencia": "Pago único, código cerrado",
            "Diferencia principal": "Lee texto seleccionado y también dicta"
          },
          {
            "Aplicación": "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            Plataformas: "Mac (Apple silicon)",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Estudio de voz con clonación y doblaje"
          }
        ],
        note: "Compara precio, licencia y plataformas en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona en iOS 17 o en un Mac Intel?",
            a: "No. El desarrollador exige iOS 18.2 o posterior y, en Mac, Apple silicon con macOS 15.2 o posterior."
          },
          {
            q: "¿Hay versión para el navegador?",
            a: "La web ofrece un lector aparte y más sencillo; la aplicación no se ejecuta en el navegador."
          },
          {
            q: "¿Cómo informo de un problema?",
            a: "La web y la política de privacidad dan support@sandbook.app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Sandbook encaja con quienes tienen dispositivos Apple y quieren un lector gratuito con voces locales, sin sincronización y con pocos idiomas. Comprueba el chip de un iPhone o iPad antiguo antes de confiar en la escucha a alta velocidad con la pantalla bloqueada."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Sandbook](https://sandbook.app) — funciones, límites y requisitos, leída el 25 de diciembre de 2026.",
          "[Política de privacidad](https://sandbook.app/privacy) — tratamiento de datos.",
          "[Novedades](https://sandbook.app/whats-new) — cambios fechados.",
          "[Ficha del App Store](https://apps.apple.com/app/id6745732885) — versión, fecha, vendedor, tamaño y etiqueta de datos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de LocalText2Voice](/es/power-local-llm/localtext2voice-review) — audiolibros en local.",
          "[Análisis de Univocal](/es/power-local-llm/univocal-review) — lectura y dictado en Mac.",
          "[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review) — un estudio de voz para Mac.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Análise do Sandbook: leitura offline e audiolivro em M4A",
    seoTitle: "Análise do Sandbook: leitura offline e audiolivro em M4A",
    intro: "O Sandbook é um aplicativo gratuito para iPhone, iPad e Mac que lê em voz alta livros, PDFs e artigos. Segundo o desenvolvedor, as vozes vêm do modelo aberto Kokoro-82M, incluído no app e executado no seu aparelho.",
    metaDescription: "Sandbook: leitor gratuito para iPhone, iPad e Mac com 42 vozes no aparelho e exportação de audiolivro em M4A. Como começar, requisitos e limites.",
    twitterDescription: "Sandbook: leitor gratuito para iPhone, iPad e Mac com 42 vozes no aparelho e exportação de audiolivro em M4A. Como começar, requisitos e limites.",
    audience: "Usuários de iPhone, iPad e Mac que querem ouvir documentos e saber os limites do aparelho e o tratamento de dados antes de instalar.",
    readTime: "4 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "sandbook análise",
    targetKeywords: [
      "sandbook análise",
      "sandbook texto para fala",
      "sandbook tts offline",
      "kokoro tts iphone",
      "ler pdf em voz alta mac"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**O Sandbook lê livros e PDFs em voz alta com 42 vozes que rodam no aparelho, de graça e sem conta, e pode salvar um livro inteiro em um único arquivo M4A com capítulos, segundo o [desenvolvedor](https://sandbook.app).** Em chips antigos, a leitura com a tela bloqueada a cerca de 2x ou mais pode fazer pausas curtas entre frases.",
    quickAnswerTop: {
      pt: {
        question: "O Sandbook funciona sem internet?",
        answer: "Segundo o desenvolvedor, sim para livros, documentos, páginas digitalizadas e texto digitado. Só adicionar uma página da web ou baixar um clássico gratuito exige conexão; a página da web é buscada diretamente no site que a hospeda.",
        bullets: [
          "A ficha informa: grátis, sem conta nem compras no app.",
          "42 vozes em seis idiomas, segundo o site.",
          "Exige iOS 18.2 ou macOS 15.2 ou superior."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Sandbook",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Sandbook?",
        anchor: "what-is-sandbook"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "O que o Sandbook faz",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Como configurar o Sandbook",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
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
        label: "Leia também",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Sandbook transforma em fala EPUB, PDF, Word e texto da web no seu iPhone, iPad ou Mac."
          },
          {
            type: "plain-terms",
            text: "Você adiciona um arquivo ou cola um link, toca em reproduzir e o próprio aparelho gera a voz; segundo o desenvolvedor, o que você lê não vai para um servidor de fala."
          }
        ],
        items: [
          "A versão 1.1.9 saiu na App Store em 26 de dezembro de 2026; as notas citam a correção de volume desigual em aparelhos novos e uma pausa enquanto a Siri lê uma notificação.",
          "Entrada: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, digitalizações, fotos e links colados.",
          "Saída: um capítulo ou um livro inteiro pode ser exportado como um único arquivo M4A.",
          "Responsável: a App Store indica a SmashMelon LLC como vendedora."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia nas páginas publicadas pelo desenvolvedor, lidas em 25 de dezembro de 2026 e 1º de janeiro de 2027. A PromptQuorum não instalou nem testou o Sandbook."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Sandbook",
        content: "**Confira seu aparelho e seu idioma antes de levar suas leituras para o app.**",
        items: [
          "Chips antigos: no iPhone XS, XR, 11 ou SE (2ª geração), ou em iPad com A12 ou A13, a leitura com a tela bloqueada a partir de cerca de 2x pode pausar brevemente, informa o [site](https://sandbook.app).",
          "Vozes desiguais: 28 em inglês, 4 em espanhol, 4 em hindi, 3 em português do Brasil, 2 em italiano e 1 em francês.",
          "Faltam: arquivos MOBI, sincronização entre aparelhos, versões para Android e Windows e suporte a Macs Intel.",
          "Rótulo de dados: a [ficha na App Store](https://apps.apple.com/app/id6745732885) declara identificador do aparelho e dados de falhas, não vinculados à sua identidade.",
          "Alternativas: [LocalText2Voice](/pt/power-local-llm/localtext2voice-review) para audiolivros no Windows, [Univocal](/pt/power-local-llm/univocal-review) para ler texto selecionado no Mac."
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "O que é o Sandbook?",
        content: [
          "**O Sandbook é um app de leitura: mostra o livro ou documento e o fala destacando a frase e a palavra atual.** Não encontramos código-fonte do app; o modelo de voz usado, Kokoro-82M, é aberto.",
          "A velocidade vai de 0,5x a 2,5x, cada livro guarda voz e posição, e dá para definir a pronúncia de um nome. A ficha cita ainda vozes em beta que podem mudar entre atualizações."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Como obter",
        content: [
          "**O Sandbook é uma única ficha gratuita na App Store para iPhone, iPad e Mac.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "iPhone e iPad",
            Detalhes: "[App Store](https://apps.apple.com/app/id6745732885), iOS 18.2+, chip A12 ou superior"
          },
          {
            "Opção": "Mac",
            Detalhes: "Mesma ficha, Apple silicon e macOS 15.2+"
          },
          {
            "Opção": "Preço",
            Detalhes: "Grátis; sem assinatura ou compra no app"
          },
          {
            "Opção": "Site",
            Detalhes: "[sandbook.app](https://sandbook.app)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[sandbook.app/privacy](https://sandbook.app/privacy)"
          },
          {
            "Opção": "Histórico",
            Detalhes: "[Novidades](https://sandbook.app/whats-new)"
          }
        ],
        note: "A ficha informa 162,4 MB e também cita o Apple Vision como compatível; o site descreve só iPhone, iPad e Mac."
      },
      features: {
        id: "key-features",
        title: "O que o Sandbook faz",
        items: [
          "**Digitalizações e fotos.** O texto de digitalizações, imagens e PDFs escaneados é reconhecido no aparelho; escanear com a câmera só no iPhone e iPad.",
          "**Exportação de áudio.** M4A com marcas de capítulo e capa; a ficha diz que o áudio pode ser usado comercialmente sem atribuição.",
          "**Voz de diálogo.** Em romances compatíveis, uma segunda voz lê os diálogos.",
          "**Carro e widgets.** CarPlay no iPhone e widgets na tela inicial e de bloqueio.",
          "**Acessibilidade.** Segundo o desenvolvedor, funciona com VoiceOver, Controle por Voz e Controle Assistivo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A [política de privacidade](https://sandbook.app/privacy) diz que o Sandbook não coleta seus dados pessoais e não tem conta nem anúncios.** Arquivos, posição de leitura e ajustes de voz ficam no aparelho, e o modelo de voz vem dentro do app.",
          "A mesma política informa o recebimento de dados anônimos de falhas e diagnóstico. Isso combina com o rótulo da loja, que também lista um identificador do aparelho. A página não cita empresa nem país."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor; a Apple informa que não verificou o rótulo da loja."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Sandbook",
        numberedItems: [
          "Confira o aparelho: iPhone XS, XR ou mais novo com iOS 18.2+, iPad com A12 ou superior, ou Mac com chip Apple e macOS 15.2+.",
          "Baixe o Sandbook na App Store; uma só ficha vale para iPhone, iPad e Mac.",
          "Abra e toque em reproduzir no livro de exemplo, Alice’s Adventures in Wonderland.",
          "Adicione seus arquivos pelo app Arquivos, com “Abrir com” ou pelo compartilhamento de outro app.",
          "Para uma página da web, cole o link na página Importar ou use “Save to Sandbook” no navegador (precisa de conexão).",
          "Escolha voz e velocidade; cada livro guarda as suas."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**iPhone:** XS, XR ou mais novo, iOS 18.2 ou superior.",
          "**iPad:** chip A12 ou superior, iPadOS 18.2 ou superior.",
          "**Mac:** chip Apple (M1 ou posterior), macOS 15.2 ou superior; sem Macs Intel.",
          "**Chips antigos:** ouvir com a tela bloqueada a cerca de 2x ou mais pode pausar entre frases."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Criar um audiolivro:** exporte um capítulo ou um livro inteiro em M4A com capítulos e capa.",
          "**Ler papel:** escaneie páginas com a câmera (iPhone e iPad) ou compartilhe uma captura; o texto é reconhecido no aparelho.",
          "**Corrigir um nome:** ensine o Sandbook a pronunciá-lo, em um livro ou em todos."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Carregar arquivos MOBI.** Não são aceitos.",
          "**Esperar sincronização entre aparelhos.** Não existe, nem pelo iCloud.",
          "**Procurar uma voz em alemão ou japonês.** A leitura cobre só seis idiomas.",
          "**Sair do app durante uma exportação antes do iOS 26.** Ela pausa até você voltar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[LocalText2Voice](/pt/power-local-llm/localtext2voice-review)",
            Plataformas: "Windows, Linux pelo código",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Gera audiolivros de textos longos; APIs de nuvem opcionais"
          },
          {
            Aplicativo: "[Univocal](/pt/power-local-llm/univocal-review)",
            Plataformas: "Mac (Apple silicon)",
            "Preço / licença": "Compra única, código fechado",
            "Principal diferença": "Lê texto selecionado e também faz ditado"
          },
          {
            Aplicativo: "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            Plataformas: "Mac (Apple silicon)",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Estúdio de voz com clonagem e dublagem"
          }
        ],
        note: "Compare preço, licença e plataformas na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Funciona no iOS 17 ou em um Mac Intel?",
            a: "Não. O desenvolvedor exige iOS 18.2 ou superior e, no Mac, Apple silicon com macOS 15.2 ou superior."
          },
          {
            q: "Existe versão para navegador?",
            a: "O site oferece um leitor separado e mais simples; o aplicativo em si não roda no navegador."
          },
          {
            q: "Como relato um problema?",
            a: "O site e a política de privacidade informam support@sandbook.app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Sandbook serve a quem tem aparelhos Apple e quer um leitor gratuito com vozes locais, sem sincronização e com poucos idiomas. Confira o chip de um iPhone ou iPad antigo antes de depender da audição em alta velocidade com a tela bloqueada."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Sandbook](https://sandbook.app) — recursos, limites e requisitos, lido em 25 de dezembro de 2026.",
          "[Política de privacidade](https://sandbook.app/privacy) — tratamento de dados.",
          "[Novidades](https://sandbook.app/whats-new) — mudanças datadas.",
          "[Ficha na App Store](https://apps.apple.com/app/id6745732885) — versão, data, vendedor, tamanho e rótulo de dados."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do LocalText2Voice](/pt/power-local-llm/localtext2voice-review) — audiolivros produzidos localmente.",
          "[Análise do Univocal](/pt/power-local-llm/univocal-review) — leitura e ditado no Mac.",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review) — um estúdio de voz para Mac.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Sandbookレビュー：無料で端末内読み上げとM4A保存",
    seoTitle: "Sandbookレビュー：無料で端末内読み上げとM4A保存",
    intro: "Sandbookは、本やPDF、記事を読み上げる無料のiPhone・iPad・Mac向けアプリです。提供元によると、音声はアプリに同梱されたオープンモデルKokoro-82Mが端末上で生成します。",
    metaDescription: "Sandbookは42の端末内音声で読み上げ、本1冊をM4Aに保存できるiPhone・iPad・Mac向け無料アプリ。導入手順、要件、制限を解説。",
    twitterDescription: "Sandbookは42の端末内音声で読み上げ、本1冊をM4Aに保存できるiPhone・iPad・Mac向け無料アプリ。導入手順、要件、制限を解説。",
    audience: "文書を読み上げで聞きたいiPhone・iPad・Macの利用者で、導入前に端末の制限とデータの扱いを知りたい方向けです。",
    readTime: "4分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Sandbook レビュー",
    targetKeywords: [
      "Sandbook レビュー",
      "Sandbook 読み上げ アプリ",
      "オフライン 音声読み上げ iPhone",
      "Kokoro TTS iPhone",
      "PDF 読み上げ Mac"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**[提供元](https://sandbook.app)によると、Sandbookは端末上で動く42の声で本やPDFを読み上げる無料アプリで、アカウントは不要、本1冊をチャプター付きのM4Aファイル1つに保存できます。** 音声は6言語で、日本語の音声はありません。古いチップでは、画面ロック中に約2倍速以上で読むと文の間で短く途切れることがあります。",
    quickAnswerTop: {
      ja: {
        question: "Sandbookはインターネットなしで使えますか？",
        answer: "提供元によれば、本、文書、スキャンしたページ、入力した文章は使えます。接続が必要なのはウェブページの追加と無料の名作のダウンロードだけです。ウェブページは掲載サイトから直接取得されます。",
        bullets: [
          "ストアでは無料、アカウントも課金もなしと案内されています。",
          "サイトによると6言語で42の音声があります。",
          "iOS 18.2またはmacOS 15.2以降が必要です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Sandbookを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Sandbookとは？",
        anchor: "what-is-sandbook"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Sandbookでできること",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "Sandbookのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替手段",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "まとめ",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sandbookは、EPUB、PDF、Word、ウェブの文章をiPhone、iPad、Macの端末上で音声にします。"
          },
          {
            type: "plain-terms",
            text: "ファイルを追加するかリンクを貼って再生すると、端末自身が声を作ります。提供元によれば、読む内容は音声サーバーに送られません。"
          }
        ],
        items: [
          "バージョン1.1.9は2026年12月26日にApp Storeで公開されました。更新内容は、新しい端末で短い文の音量が大きくなる問題の修正と、Siriが通知を読み上げる間の一時停止です。",
          "入力：EPUB、PDF、Word、TXT、RTF、Markdown、HTML、スキャン、写真、貼り付けたリンク。",
          "出力：章または本全体を1つのM4Aファイルに書き出せます。",
          "提供者：App StoreではSmashMelon LLCが販売元です。"
        ],
        callouts: [
          {
            type: "note",
            text: "本レビューは提供元の公開ページ（2026年12月25日と2027年1月1日に確認）に基づきます。PromptQuorumはSandbookをインストールもテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Sandbookを入れる前に",
        content: "**読書の環境を移す前に、端末と言語を確認してください。**",
        items: [
          "古いチップ：[公式サイト](https://sandbook.app)によると、iPhone XS、XR、11、SE（第2世代）やA12・A13のiPadでは、画面ロック中に約2倍速以上で読むと短く途切れることがあります。",
          "日本語の音声はありません。音声は英語28、スペイン語4、ヒンディー語4、ブラジルポルトガル語3、イタリア語2、フランス語1です。日本語の本は読み上げ対象外と考えてください。",
          "非対応：MOBI形式、端末間の同期、Android版とWindows版、Intel Mac。",
          "データ表示：[App Storeの掲載情報](https://apps.apple.com/app/id6745732885)には、本人と結び付かない端末IDとクラッシュデータの記載があります。",
          "代替手段：Windowsでのオーディオブック作成は[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)、Macで選択した文を読ませるなら[Univocal](/ja/power-local-llm/univocal-review)です。"
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "Sandbookとは？",
        content: [
          "**Sandbookは読書アプリで、本や文書を表示しながら、読んでいる文と単語を強調して読み上げます。** アプリのソースコードは見つかりませんでした。使われている音声モデルKokoro-82Mはオープンです。",
          "速度は0.5倍から2.5倍で、本ごとに声と位置を保持し、名前の読み方も指定できます。掲載情報にはベータ音声もあり、更新で内容が変わる場合があります。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "入手方法",
        content: [
          "**Sandbookは、iPhone・iPad・Mac共通の無料のApp Store掲載1件で配布されています。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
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
        note: "掲載情報のサイズは162.4 MBで、Apple Visionも対応機器に挙げられています。公式サイトはiPhone、iPad、Macのみを説明しています。"
      },
      features: {
        id: "key-features",
        title: "Sandbookでできること",
        items: [
          "**スキャンと写真。** スキャンや画像、画像PDFの文字は端末上で認識します。カメラでのスキャンはiPhoneとiPadのみです。",
          "**音声の書き出し。** 章区切りと表紙付きのM4Aです。掲載情報では表示義務なしで商用利用できるとされています。",
          "**会話音声。** 対応する小説では、会話部分を別の声が読みます。",
          "**車とウィジェット。** iPhoneのCarPlayと、ホーム画面・ロック画面のウィジェット。",
          "**アクセシビリティ。** 提供元はVoiceOver、音声コントロール、スイッチコントロールで使えるとしています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーポリシー](https://sandbook.app/privacy)は、個人データを収集せず、アカウントも広告もないとしています。** ファイル、読書位置、音声設定は端末内に保存され、音声モデルはアプリに含まれます。",
          "同じポリシーは、匿名のクラッシュ情報と診断情報を受け取ると述べています。これはストア表示のクラッシュデータと合います。表示には端末IDもあります。ページには会社名も国名もありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは開発者の申告です。Appleはストア表示を検証していないとしています。"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Sandbookのセットアップ手順",
        numberedItems: [
          "端末を確認します。iOS 18.2以降のiPhone XS/XR以降、A12以降のiPad、またはmacOS 15.2以降のAppleシリコンMacです。",
          "App StoreからSandbookを入手します。1つの掲載ページでiPhone、iPad、Macに対応します。",
          "開いて、同梱のサンプル本『Alice’s Adventures in Wonderland』を再生します。",
          "「ファイル」、「このアプリで開く」、他アプリの共有メニューから自分のファイルを追加します。",
          "Webページは取り込み画面にリンクを貼るか、ブラウザーの「Save to Sandbook」を使います（接続が必要）。",
          "声と速度を選びます。本ごとに設定が記憶されます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**iPhone：** XS、XR以降、iOS 18.2以降。",
          "**iPad：** A12チップ以降、iPadOS 18.2以降。",
          "**Mac：** Appleシリコン（M1以降）、macOS 15.2以降。Intel Macは非対応です。",
          "**古いチップ：** 画面ロック中の約2倍速以上では、文の間で途切れることがあります。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**オーディオブックを作る：** 章または1冊全体を、チャプターと表紙付きのM4Aに書き出します。",
          "**紙を読み上げる：** カメラでページをスキャンするか（iPhoneとiPad）、スクリーンショットを共有します。文字認識は端末上で行われます。",
          "**読み方を直す：** 名前の発音を、本ごと、または全体に登録します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**MOBIファイルを読み込む。** 非対応です。",
          "**端末間の同期を期待する。** iCloudを含め同期はありません。",
          "**日本語の声を探す。** 読み上げは6言語のみです。",
          "**iOS 26より前で書き出し中にアプリを離れる。** 戻るまで書き出しが止まります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替手段",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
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
        note: "価格、ライセンス、対応環境は各アプリのページで比較してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "iOS 17やIntel Macで動きますか？",
            a: "動きません。iOS 18.2以降、MacではApple siliconとmacOS 15.2以降が必要です。"
          },
          {
            q: "ブラウザ版はありますか？",
            a: "公式サイトに別の簡易版ブラウザリーダーがあります。アプリ本体はブラウザでは動きません。"
          },
          {
            q: "不具合はどこに連絡しますか？",
            a: "公式サイトとポリシーに support@sandbook.app が掲載されています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Sandbookは、同期がなく対応言語が少なくても、端末上の声で無料の読み上げを使いたいApple製品の利用者に向きます。日本語の音声がないため、日本語の読み上げが目的なら選ばないでください。古いiPhoneやiPadではチップを先に確認してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Sandbook公式サイト](https://sandbook.app)：機能、制限、動作要件（2026年12月25日確認）。",
          "[プライバシーポリシー](https://sandbook.app/privacy)：データの扱い。",
          "[新機能](https://sandbook.app/whats-new)：日付つきの変更点。",
          "[App Store掲載情報](https://apps.apple.com/app/id6745732885)：バージョン、日付、販売元、サイズ、データ表示。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LocalText2Voiceレビュー](/ja/power-local-llm/localtext2voice-review)：ローカルでオーディオブック作成。",
          "[Univocalレビュー](/ja/power-local-llm/univocal-review)：Macでの読み上げと音声入力。",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review)：Mac向け音声制作環境。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Sandbook 评测：免费离线朗读，整本书可存为 M4A",
    seoTitle: "Sandbook 评测：免费离线朗读，整本书可存为 M4A",
    intro: "Sandbook 是一款免费的 iPhone、iPad 和 Mac 应用，可朗读书籍、PDF 和文章。厂商称语音由内置于应用的开放模型 Kokoro-82M 在设备上生成。",
    metaDescription: "Sandbook 是免费的 iPhone、iPad、Mac 朗读应用，提供 42 种设备端音色和整本书 M4A 导出。介绍上手步骤、要求与限制。",
    twitterDescription: "Sandbook 是免费的 iPhone、iPad、Mac 朗读应用，提供 42 种设备端音色和整本书 M4A 导出。介绍上手步骤、要求与限制。",
    audience: "想把文档听出来、并在安装前了解设备限制与数据处理方式的 iPhone、iPad 和 Mac 用户。",
    readTime: "阅读约4分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Sandbook 评测",
    targetKeywords: [
      "Sandbook 评测",
      "Sandbook 朗读应用",
      "离线文本转语音 iPhone",
      "Kokoro TTS iPhone",
      "Mac PDF 朗读"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**据[厂商](https://sandbook.app)介绍，Sandbook 是一款免费、无需账号的朗读应用，用在设备上运行的 42 种音色读书籍和 PDF，还能把整本书保存为一个带章节标记的 M4A 文件。** 朗读支持六种语言，不含中文。旧芯片在锁屏状态下约 2 倍速及以上朗读时，句间可能短暂停顿。",
    quickAnswerTop: {
      zh: {
        question: "Sandbook 不联网能用吗？",
        answer: "厂商称，书籍、文档、扫描页面和输入的文字都可以。只有添加网页和下载免费经典书籍需要联网；网页由应用直接从托管它的网站抓取。",
        bullets: [
          "商店页面称免费，无账号、无应用内购买。",
          "官网称有六种语言共 42 个音色。",
          "需要 iOS 18.2 或 macOS 15.2 及以上。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Sandbook 之前",
        anchor: "before-you-install"
      },
      {
        label: "Sandbook 是什么？",
        anchor: "what-is-sandbook"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Sandbook 能做什么",
        anchor: "key-features"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "如何设置 Sandbook",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "竞品与替代方案",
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
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sandbook 在你的 iPhone、iPad 或 Mac 上把 EPUB、PDF、Word 和网页文字读出来。"
          },
          {
            type: "plain-terms",
            text: "添加文件或粘贴链接后点播放，声音由设备自己生成；厂商称你读的内容不会发给语音服务器。"
          }
        ],
        items: [
          "1.1.9 版于 2026 年 12 月 26 日在 App Store 发布；更新说明提到修复了新设备上短句音量偏大的问题，并在 Siri 朗读通知时暂停。",
          "输入：EPUB、PDF、Word、TXT、RTF、Markdown、HTML、扫描件、照片和粘贴的链接。",
          "输出：一个章节或整本书可导出为单个 M4A 文件。",
          "发布方：App Store 显示销售方为 SmashMelon LLC。"
        ],
        callouts: [
          {
            type: "note",
            text: "本文依据厂商公开页面撰写（2026年12月25日和 2027年1月1日查阅）。PromptQuorum 没有安装或测试过 Sandbook。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Sandbook 之前",
        content: "**把阅读清单搬过来之前，先核对设备和语言。**",
        items: [
          "旧芯片：[官网](https://sandbook.app)称，在 iPhone XS、XR、11、SE（第二代）或 A12、A13 的 iPad 上，锁屏以约 2 倍速及更快朗读可能短暂停顿。",
          "没有中文语音。音色为英语 28、西班牙语 4、印地语 4、巴西葡萄牙语 3、意大利语 2、法语 1。",
          "缺少：MOBI 文件、设备间同步、Android 和 Windows 版本，也不支持 Intel Mac。",
          "数据标签：[App Store 页面](https://apps.apple.com/app/id6745732885)列出与身份无关联的设备 ID 和崩溃数据。",
          "替代方案：Windows 上做有声书可看 [LocalText2Voice](/zh/power-local-llm/localtext2voice-review)，Mac 上朗读选中文字可看 [Univocal](/zh/power-local-llm/univocal-review)。"
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "Sandbook 是什么？",
        content: [
          "**Sandbook 是阅读应用：显示书籍或文档，朗读时高亮当前句子和词语。** 我们没有找到应用的源代码；它使用的语音模型 Kokoro-82M 是开放的。",
          "语速为 0.5 到 2.5 倍，每本书保留自己的音色和位置，还可指定人名读法。商店页面还提到测试版音色，可能随更新变化。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "获取方式",
        content: [
          "**Sandbook 以一个免费的 App Store 条目覆盖 iPhone、iPad 和 Mac。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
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
        note: "商店页面标注大小 162.4 MB，并把 Apple Vision 列为兼容设备；官网只介绍 iPhone、iPad 和 Mac。"
      },
      features: {
        id: "key-features",
        title: "Sandbook 能做什么",
        items: [
          "**扫描与照片。** 扫描件、图片和扫描版 PDF 的文字在设备上识别；相机扫描仅限 iPhone 和 iPad。",
          "**音频导出。** 带章节标记和封面的 M4A；商店页面称可商用且无需署名。",
          "**对话音色。** 在支持的小说里，由第二个声音朗读对话。",
          "**车载与小组件。** iPhone 支持 CarPlay，另有主屏幕和锁屏小组件。",
          "**无障碍。** 厂商称可配合 VoiceOver、语音控制和切换控制使用。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**[隐私政策](https://sandbook.app/privacy)称 Sandbook 不收集个人数据，没有账号和广告。** 文件、阅读进度和语音设置保存在设备上，语音模型内置于应用。",
          "同一政策称会收到匿名的崩溃和诊断信息。这与商店标签里的崩溃数据一致，标签还列出设备 ID。该页面没有写公司名称或国家。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的声明；Apple 表示未核实商店标签。"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 Sandbook",
        numberedItems: [
          "确认设备：运行 iOS 18.2+ 的 iPhone XS、XR 或更新机型，A12 及以上的 iPad，或运行 macOS 15.2+ 的 Apple 芯片 Mac。",
          "从 App Store 下载 Sandbook；一个条目同时适用于 iPhone、iPad 和 Mac。",
          "打开后播放自带的示例书《Alice’s Adventures in Wonderland》。",
          "通过“文件”、“用其他应用打开”或其他应用的分享菜单添加自己的文件。",
          "网页可在导入页面粘贴链接，或在浏览器中使用“Save to Sandbook”（需要联网）。",
          "选择音色和语速；每本书分别记忆。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**iPhone：** XS、XR 或更新机型，iOS 18.2 及以上。",
          "**iPad：** A12 芯片或更新，iPadOS 18.2 及以上。",
          "**Mac：** Apple 芯片（M1 及以后），macOS 15.2 及以上；不支持 Intel Mac。",
          "**旧芯片：** 锁屏约 2 倍速及以上收听时，句间可能停顿。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**制作有声书：** 将一章或整本书导出为带章节和封面的 M4A。",
          "**朗读纸质内容：** 用相机扫描页面（iPhone 和 iPad）或分享截图，文字在设备上识别。",
          "**修正读音：** 为某本书或所有书设置人名读法。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**导入 MOBI 文件。** 不支持。",
          "**指望设备间同步。** 没有同步，也没有 iCloud 同步。",
          "**寻找中文或德语音色。** 朗读仅支持六种语言。",
          "**iOS 26 以前的系统在导出时离开应用。** 导出会暂停，返回后才继续。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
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
        note: "价格、许可证和平台请在各应用页面比较。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能在 iOS 17 或 Intel Mac 上运行吗？",
            a: "不能。厂商要求 iOS 18.2 及以上，Mac 需 Apple 芯片和 macOS 15.2 及以上。"
          },
          {
            q: "有浏览器版吗？",
            a: "官网另有一个更简单的网页朗读工具；应用本身不在浏览器中运行。"
          },
          {
            q: "如何反馈问题？",
            a: "官网和隐私政策提供 support@sandbook.app。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Sandbook 适合想用设备端音色免费朗读、能接受没有同步和语言较少的 Apple 用户。由于没有中文语音，若目的是朗读中文内容请选其他工具。旧款 iPhone 或 iPad 请先核对芯片。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Sandbook 官网](https://sandbook.app)：功能、限制和系统要求（2026年12月25日查阅）。",
          "[隐私政策](https://sandbook.app/privacy)：数据处理方式。",
          "[新功能](https://sandbook.app/whats-new)：带日期的更新。",
          "[App Store 页面](https://apps.apple.com/app/id6745732885)：版本、日期、销售方、大小和数据标签。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[LocalText2Voice 评测](/zh/power-local-llm/localtext2voice-review)：在本地制作有声书。",
          "[Univocal 评测](/zh/power-local-llm/univocal-review)：Mac 上的朗读与听写。",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review)：Mac 语音工作室。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة Sandbook: قراءة صوتية دون اتصال وتصدير M4A",
    seoTitle: "مراجعة Sandbook: قراءة صوتية دون اتصال وتصدير M4A",
    intro: "Sandbook تطبيق مجاني لأجهزة iPhone وiPad وMac يقرأ الكتب وملفات PDF والمقالات بصوت مسموع. ويقول المطوّر إن الأصوات يولّدها النموذج المفتوح Kokoro-82M المضمَّن في التطبيق على جهازك.",
    metaDescription: "Sandbook تطبيق قراءة صوتية مجاني لأجهزة iPhone وiPad وMac بـ42 صوتاً على الجهاز وتصدير كتاب كامل بصيغة M4A. الإعداد والمتطلبات والحدود.",
    twitterDescription: "Sandbook تطبيق قراءة صوتية مجاني لأجهزة iPhone وiPad وMac بـ42 صوتاً على الجهاز وتصدير كتاب كامل بصيغة M4A. الإعداد والمتطلبات والحدود.",
    audience: "مستخدمو iPhone وiPad وMac الذين يريدون الاستماع إلى مستنداتهم ومعرفة قيود الجهاز وطريقة التعامل مع البيانات قبل التثبيت.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Sandbook",
    targetKeywords: [
      "مراجعة Sandbook",
      "تطبيق Sandbook لقراءة النصوص",
      "تحويل النص إلى كلام دون اتصال",
      "Kokoro TTS iPhone",
      "قراءة PDF بصوت على Mac"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**يقرأ Sandbook الكتب وملفات PDF بـ42 صوتاً تعمل على جهازك، مجاناً ودون حساب، ويمكنه حفظ كتاب كامل في ملف M4A واحد بعلامات الفصول، وفق [المطوّر](https://sandbook.app).** القراءة بست لغات ليست العربية منها. وفي الشرائح الأقدم قد تتوقف القراءة لحظات بين الجمل مع قفل الشاشة بسرعة تقارب 2x فأعلى.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Sandbook دون اتصال بالإنترنت؟",
        answer: "بحسب المطوّر نعم للكتب والمستندات والصفحات الممسوحة والنص المكتوب. ولا يحتاج إلى اتصال إلا لإضافة صفحة ويب أو تنزيل أحد الكتب الكلاسيكية المجانية، ويجلب التطبيق صفحة الويب مباشرة من الموقع المستضيف.",
        bullets: [
          "تصفه صفحة المتجر بأنه مجاني دون حساب أو مشتريات داخلية.",
          "42 صوتاً في ست لغات بحسب الموقع.",
          "يتطلب iOS 18.2 أو macOS 15.2 أو أحدث."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Sandbook",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Sandbook؟",
        anchor: "what-is-sandbook"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "ما يفعله Sandbook",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "طريقة إعداد Sandbook",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يحوّل Sandbook ملفات EPUB وPDF وWord ونصوص الويب إلى كلام على جهاز iPhone أو iPad أو Mac."
          },
          {
            type: "plain-terms",
            text: "تضيف ملفاً أو تلصق رابطاً ثم تضغط تشغيل، فيولّد الجهاز نفسه الصوت، ولا يُرسَل ما تقرؤه إلى خادم صوتي بحسب المطوّر."
          }
        ],
        items: [
          "صدر الإصدار 1.1.9 في App Store بتاريخ 26 ديسمبر 2026، وتذكر ملاحظاته إصلاح تفاوت مستوى الصوت في الأجهزة الأحدث، والتوقف مؤقتاً أثناء قراءة Siri لإشعار.",
          "المدخلات: EPUB وPDF وWord وTXT وRTF وMarkdown وHTML والمسح الضوئي والصور والروابط الملصقة.",
          "المخرجات: يمكن تصدير فصل أو كتاب كامل في ملف M4A واحد.",
          "الجهة: يذكر App Store أن البائع هو SmashMelon LLC."
        ],
        callouts: [
          {
            type: "note",
            text: "تعتمد هذه المراجعة على صفحات المطوّر المنشورة، وقد قُرئت في 25 ديسمبر 2026 و1 يناير 2027. لم تقم PromptQuorum بتثبيت Sandbook أو اختباره."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Sandbook",
        content: "**تحقق من جهازك ولغتك قبل نقل قراءاتك إليه.**",
        items: [
          "الشرائح الأقدم: يذكر [الموقع](https://sandbook.app) أن القراءة على iPhone XS أو XR أو 11 أو SE (الجيل الثاني)، أو iPad بشريحة A12 أو A13، قد تتوقف لحظات عند نحو 2x وأسرع والشاشة مقفلة.",
          "لا يوجد صوت عربي. الأصوات: 28 بالإنجليزية و4 بالإسبانية و4 بالهندية و3 بالبرتغالية البرازيلية و2 بالإيطالية و1 بالفرنسية.",
          "غير متوفر: ملفات MOBI والمزامنة بين الأجهزة وإصدارا Android وWindows ودعم أجهزة Mac بمعالج Intel.",
          "بطاقة البيانات: تذكر [صفحة App Store](https://apps.apple.com/app/id6745732885) معرّف الجهاز وبيانات الأعطال دون ربطها بهويتك.",
          "البدائل: [LocalText2Voice](/ar/power-local-llm/localtext2voice-review) للكتب الصوتية على Windows، و[Univocal](/ar/power-local-llm/univocal-review) لقراءة النص المحدد على Mac."
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "ما هو Sandbook؟",
        content: [
          "**Sandbook تطبيق قراءة يعرض الكتاب أو المستند ويقرؤه مع تمييز الجملة والكلمة الحالية.** لم نعثر على شيفرة مصدرية للتطبيق، أما نموذج الصوت Kokoro-82M فمفتوح.",
          "تتراوح السرعة بين 0.5x و2.5x، ويحتفظ كل كتاب بصوته وموضعه، ويمكنك تحديد نطق اسم ما. وتذكر صفحة المتجر أصواتاً تجريبية قد تتغير مع التحديثات."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "كيف تحصل عليه",
        content: [
          "**يتوفر Sandbook في صفحة مجانية واحدة على App Store تشمل iPhone وiPad وMac.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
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
        note: "تذكر صفحة المتجر أن الحجم 162.4 MB وتدرج Apple Vision ضمن الأجهزة المتوافقة، بينما لا يصف الموقع سوى iPhone وiPad وMac."
      },
      features: {
        id: "key-features",
        title: "ما يفعله Sandbook",
        items: [
          "**المسح والصور.** يُتعرَّف على نص الصور وملفات PDF الممسوحة على الجهاز، والمسح بالكاميرا على iPhone وiPad فقط.",
          "**تصدير الصوت.** ملف M4A بعلامات الفصول والغلاف، وتقول صفحة المتجر إنه يمكن استخدامه تجارياً دون نسب.",
          "**صوت الحوار.** في الروايات المدعومة يقرأ صوت ثانٍ الحوارات.",
          "**السيارة والأدوات المصغرة.** CarPlay على iPhone وأدوات على الشاشة الرئيسية وشاشة القفل.",
          "**إمكانية الوصول.** يقول المطوّر إنه يعمل مع VoiceOver والتحكم الصوتي والتحكم بالمفاتيح."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول [سياسة الخصوصية](https://sandbook.app/privacy) إن Sandbook لا يجمع بياناتك الشخصية ولا حساب فيه ولا إعلانات.** تبقى الملفات وموضع القراءة وإعدادات الصوت على الجهاز، ونموذج الصوت مدمج في التطبيق.",
          "وتذكر السياسة نفسها وصول معلومات أعطال وتشخيص مجهولة الهوية. وهذا يوافق بيانات الأعطال في بطاقة المتجر التي تذكر أيضاً معرّف الجهاز. ولا تسمي الصفحة شركة أو بلداً."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر؛ وتشير Apple إلى أنها لم تتحقق من بطاقة المتجر."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Sandbook",
        numberedItems: [
          "تحقق من جهازك: iPhone XS أو XR أو أحدث بنظام iOS 18.2+، أو iPad بشريحة A12 أو أحدث، أو Mac بشريحة Apple ونظام macOS 15.2+.",
          "نزّل Sandbook من App Store؛ صفحة واحدة تشمل iPhone وiPad وMac.",
          "افتحه وشغّل الكتاب التجريبي المرفق Alice’s Adventures in Wonderland.",
          "أضف ملفاتك من تطبيق الملفات أو بخيار «فتح باستخدام» أو من قائمة المشاركة في تطبيق آخر.",
          "لصفحة ويب، الصق الرابط في صفحة الاستيراد أو استخدم «Save to Sandbook» في المتصفح (يتطلب اتصالاً).",
          "اختر الصوت والسرعة؛ يحفظ كل كتاب إعداده."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**iPhone:** ‏XS أو XR أو أحدث، iOS 18.2 أو أحدث.",
          "**iPad:** شريحة A12 أو أحدث، iPadOS 18.2 أو أحدث.",
          "**Mac:** شريحة Apple (‏M1 فما بعد)، macOS 15.2 أو أحدث؛ ولا يدعم أجهزة Intel.",
          "**الشرائح الأقدم:** الاستماع مع قفل الشاشة بنحو 2x فأعلى قد يتوقف بين الجمل."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**صنع كتاب صوتي:** صدّر فصلاً أو كتاباً كاملاً بصيغة M4A مع الفصول والغلاف.",
          "**قراءة الورق:** امسح الصفحات بالكاميرا (على iPhone وiPad) أو شارك لقطة شاشة؛ يُتعرَّف على النص على الجهاز.",
          "**تصحيح نطق اسم:** علّم Sandbook نطقه لكتاب واحد أو لكل الكتب."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تحميل ملفات MOBI.** غير مدعومة.",
          "**توقع المزامنة بين الأجهزة.** لا توجد مزامنة، ولا عبر iCloud.",
          "**البحث عن صوت عربي أو ألماني.** القراءة بست لغات فقط.",
          "**مغادرة التطبيق أثناء التصدير قبل iOS 26.** يتوقف التصدير حتى تعود."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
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
        note: "قارن السعر والرخصة والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل على iOS 17 أو على Mac بمعالج Intel؟",
            a: "لا. يشترط المطوّر iOS 18.2 أو أحدث، وعلى Mac معالج Apple مع macOS 15.2 أو أحدث."
          },
          {
            q: "هل توجد نسخة للمتصفح؟",
            a: "يقدم الموقع قارئاً منفصلاً أبسط للمتصفح، أما التطبيق فلا يعمل داخل المتصفح."
          },
          {
            q: "كيف أبلغ عن مشكلة؟",
            a: "يذكر الموقع وسياسة الخصوصية العنوان support@sandbook.app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Sandbook أصحاب أجهزة Apple الذين يريدون قراءة صوتية مجانية بأصوات على الجهاز ويستغنون عن المزامنة ويكتفون بلغات قليلة. ولأنه بلا صوت عربي فلا يصلح لمن غرضه الاستماع إلى العربية. تحقق من شريحة الجهاز الأقدم أولاً."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Sandbook](https://sandbook.app): الميزات والقيود والمتطلبات، قُرئ في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://sandbook.app/privacy): التعامل مع البيانات.",
          "[الجديد](https://sandbook.app/whats-new): تغييرات مؤرخة.",
          "[صفحة App Store](https://apps.apple.com/app/id6745732885): الإصدار والتاريخ والبائع والحجم وبطاقة البيانات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LocalText2Voice](/ar/power-local-llm/localtext2voice-review): إنتاج الكتب الصوتية محلياً.",
          "[مراجعة Univocal](/ar/power-local-llm/univocal-review): القراءة والإملاء على Mac.",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review): استوديو صوت لأجهزة Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Sandbook 리뷰: 무료 오프라인 읽어주기와 M4A 저장",
    seoTitle: "Sandbook 리뷰: 무료 오프라인 읽어주기와 M4A 저장",
    intro: "Sandbook은 책, PDF, 기사를 소리 내어 읽어 주는 무료 iPhone·iPad·Mac 앱입니다. 개발사에 따르면 음성은 앱에 포함된 공개 모델 Kokoro-82M이 기기에서 만듭니다.",
    metaDescription: "Sandbook은 42개 기기 음성과 책 전체 M4A 내보내기를 갖춘 무료 iPhone·iPad·Mac 읽어주기 앱입니다. 설정 방법, 요구 사항, 한계.",
    twitterDescription: "Sandbook은 42개 기기 음성과 책 전체 M4A 내보내기를 갖춘 무료 iPhone·iPad·Mac 읽어주기 앱입니다. 설정 방법, 요구 사항, 한계.",
    audience: "문서를 음성으로 듣고 싶고 설치 전에 기기 제한과 데이터 처리를 알고 싶은 iPhone, iPad, Mac 사용자입니다.",
    readTime: "4분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Sandbook 리뷰",
    targetKeywords: [
      "Sandbook 리뷰",
      "Sandbook 읽어주기 앱",
      "오프라인 TTS 아이폰",
      "Kokoro TTS iPhone",
      "맥 PDF 읽어주기"
    ],
    current_models_mentioned: [
      "Kokoro-82M"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**[개발사](https://sandbook.app)에 따르면 Sandbook은 기기에서 동작하는 42개 음성으로 책과 PDF를 읽어 주는 무료 앱으로, 계정이 필요 없고 책 한 권을 챕터 표시가 있는 M4A 파일 하나로 저장할 수 있습니다.** 읽기 언어는 6개이며 한국어 음성은 없습니다. 구형 칩에서는 화면을 잠근 채 약 2배속 이상으로 들으면 문장 사이가 잠깐 끊길 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "Sandbook은 인터넷 없이 작동합니까?",
        answer: "개발사에 따르면 책, 문서, 스캔한 페이지, 입력한 글은 가능합니다. 연결은 웹 페이지를 추가하거나 무료 고전을 내려받을 때만 필요하며, 웹 페이지는 앱이 해당 사이트에서 직접 가져옵니다.",
        bullets: [
          "스토어에는 무료이며 계정과 인앱 결제가 없다고 되어 있습니다.",
          "사이트에 따르면 6개 언어 42개 음성입니다.",
          "iOS 18.2 또는 macOS 15.2 이상이 필요합니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Sandbook 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "Sandbook란 무엇입니까?",
        anchor: "what-is-sandbook"
      },
      {
        label: "구하는 방법",
        anchor: "get-it"
      },
      {
        label: "Sandbook의 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "Sandbook 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 제품과 대안",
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
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sandbook은 EPUB, PDF, Word, 웹 글을 iPhone, iPad, Mac에서 음성으로 바꿉니다."
          },
          {
            type: "plain-terms",
            text: "파일을 추가하거나 링크를 붙여 넣고 재생하면 기기가 직접 목소리를 만듭니다. 개발사에 따르면 읽는 내용은 음성 서버로 보내지지 않습니다."
          }
        ],
        items: [
          "1.1.9 버전은 2026년 12월 26일 App Store에 올라왔습니다. 변경 내용은 최신 기기에서 짧은 문장의 음량이 커지던 문제 수정과 Siri가 알림을 읽는 동안의 일시 정지입니다.",
          "입력: EPUB, PDF, Word, TXT, RTF, Markdown, HTML, 스캔, 사진, 붙여 넣은 링크.",
          "출력: 한 장이나 책 전체를 하나의 M4A 파일로 내보낼 수 있습니다.",
          "판매자: App Store에는 SmashMelon LLC로 표시됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 개발사가 공개한 페이지(2026년 12월 25일과 2027년 1월 1일 확인)를 바탕으로 작성했습니다. PromptQuorum은 Sandbook을(를) 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Sandbook 설치 전 확인 사항",
        content: "**읽을거리를 옮기기 전에 기기와 언어를 확인하십시오.**",
        items: [
          "구형 칩: [공식 사이트](https://sandbook.app)에 따르면 iPhone XS, XR, 11, SE(2세대)나 A12·A13 iPad에서는 화면 잠금 상태로 약 2배속 이상 읽을 때 잠시 끊길 수 있습니다.",
          "한국어 음성이 없습니다. 음성은 영어 28, 스페인어 4, 힌디어 4, 브라질 포르투갈어 3, 이탈리아어 2, 프랑스어 1개입니다.",
          "없는 기능: MOBI 파일, 기기 간 동기화, Android·Windows 버전, Intel Mac 지원.",
          "데이터 표시: [App Store 페이지](https://apps.apple.com/app/id6745732885)에는 신원과 연결되지 않는 기기 ID와 충돌 데이터가 있습니다.",
          "대안: Windows에서 오디오북은 [LocalText2Voice](/ko/power-local-llm/localtext2voice-review), Mac에서 선택한 글 읽기는 [Univocal](/ko/power-local-llm/univocal-review)입니다."
        ]
      },
      overview: {
        id: "what-is-sandbook",
        title: "Sandbook란 무엇입니까?",
        content: [
          "**Sandbook은 읽기 앱으로, 책이나 문서를 보여 주며 현재 문장과 단어를 강조해 읽습니다.** 앱의 소스 코드는 찾지 못했고, 사용하는 음성 모델 Kokoro-82M은 공개 모델입니다.",
          "속도는 0.5~2.5배이며 책마다 음성과 위치를 기억하고 이름 발음도 지정할 수 있습니다. 스토어에는 업데이트에 따라 바뀔 수 있는 베타 음성도 언급됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "구하는 방법",
        content: [
          "**Sandbook은 iPhone, iPad, Mac을 함께 지원하는 무료 App Store 항목 하나입니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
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
        note: "스토어에는 크기가 162.4 MB이고 Apple Vision도 호환 기기로 나옵니다. 공식 사이트는 iPhone, iPad, Mac만 설명합니다."
      },
      features: {
        id: "key-features",
        title: "Sandbook의 기능",
        items: [
          "**스캔과 사진.** 스캔, 이미지, 이미지 PDF의 글자를 기기에서 인식합니다. 카메라 스캔은 iPhone과 iPad만 됩니다.",
          "**오디오 내보내기.** 장 표시와 표지가 있는 M4A이며, 스토어에는 출처 표시 없이 상업적 사용이 가능하다고 되어 있습니다.",
          "**대화 음성.** 지원되는 소설에서는 두 번째 목소리가 대사를 읽습니다.",
          "**차량과 위젯.** iPhone의 CarPlay, 홈 화면과 잠금 화면 위젯.",
          "**접근성.** 개발사는 VoiceOver, 음성 명령, 스위치 제어를 지원한다고 합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보처리방침](https://sandbook.app/privacy)은 개인 데이터를 수집하지 않으며 계정과 광고가 없다고 합니다.** 파일, 읽던 위치, 음성 설정은 기기에 저장되고 음성 모델은 앱에 포함됩니다.",
          "같은 방침은 익명의 충돌·진단 정보를 받는다고 밝힙니다. 이는 스토어 표시의 충돌 데이터와 일치하며, 표시에는 기기 ID도 있습니다. 페이지에 회사명과 국가는 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "개발사의 설명입니다. Apple은 스토어 표시를 검증하지 않았다고 밝힙니다."
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Sandbook 설정 방법",
        numberedItems: [
          "기기를 확인합니다. iOS 18.2 이상의 iPhone XS·XR 이후, A12 이상 iPad, 또는 macOS 15.2 이상의 Apple Silicon Mac입니다.",
          "App Store에서 Sandbook을 받습니다. 하나의 등록 정보가 iPhone, iPad, Mac에 적용됩니다.",
          "앱을 열고 기본 제공 예시 책 Alice’s Adventures in Wonderland를 재생합니다.",
          "파일 앱, ‘다음으로 열기’, 다른 앱의 공유 메뉴로 내 파일을 추가합니다.",
          "웹페이지는 가져오기 화면에 링크를 붙이거나 브라우저에서 ‘Save to Sandbook’을 씁니다(연결 필요).",
          "음성과 속도를 고릅니다. 책마다 설정이 저장됩니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**iPhone:** XS, XR 이후, iOS 18.2 이상.",
          "**iPad:** A12 칩 이상, iPadOS 18.2 이상.",
          "**Mac:** Apple Silicon(M1 이상), macOS 15.2 이상. Intel Mac은 지원하지 않습니다.",
          "**구형 칩:** 화면 잠금 상태에서 약 2배속 이상이면 문장 사이가 끊길 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**오디오북 만들기:** 챕터나 책 전체를 챕터 표시와 표지가 있는 M4A로 내보냅니다.",
          "**종이 읽기:** 카메라로 페이지를 스캔하거나(iPhone·iPad) 스크린샷을 공유합니다. 글자는 기기에서 인식합니다.",
          "**발음 고치기:** 이름 읽는 법을 책별 또는 전체에 지정합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**MOBI 파일 불러오기.** 지원하지 않습니다.",
          "**기기 간 동기화 기대.** iCloud를 포함해 동기화가 없습니다.",
          "**한국어나 독일어 음성 찾기.** 읽기 언어는 6개뿐입니다.",
          "**iOS 26 이전에서 내보내기 중 앱 벗어나기.** 돌아올 때까지 내보내기가 멈춥니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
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
        note: "가격, 라이선스, 지원 환경은 각 앱의 페이지에서 비교하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "iOS 17이나 Intel Mac에서 됩니까?",
            a: "안 됩니다. iOS 18.2 이상, Mac은 Apple silicon과 macOS 15.2 이상이 필요합니다."
          },
          {
            q: "브라우저 버전이 있습니까?",
            a: "공식 사이트에 별도의 간단한 브라우저 리더가 있으며, 앱 자체는 브라우저에서 실행되지 않습니다."
          },
          {
            q: "문제는 어디에 알립니까?",
            a: "사이트와 방침에 support@sandbook.app이 안내되어 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Sandbook은 동기화가 없고 언어가 적어도 기기 음성으로 무료 읽어주기를 원하는 Apple 기기 사용자에게 맞습니다. 한국어 음성이 없으므로 한국어를 들으려는 목적에는 맞지 않습니다. 구형 기기라면 칩을 먼저 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Sandbook 공식 사이트](https://sandbook.app): 기능, 제한, 요구 사항(2026년 12월 25일 확인).",
          "[개인정보처리방침](https://sandbook.app/privacy): 데이터 처리.",
          "[새 소식](https://sandbook.app/whats-new): 날짜가 있는 변경 내역.",
          "[App Store 페이지](https://apps.apple.com/app/id6745732885): 버전, 날짜, 판매자, 크기, 데이터 표시."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[LocalText2Voice 리뷰](/ko/power-local-llm/localtext2voice-review): 로컬 오디오북 제작.",
          "[Univocal 리뷰](/ko/power-local-llm/univocal-review): Mac 읽어주기와 받아쓰기.",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac 음성 스튜디오.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
