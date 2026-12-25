// SpeakUp Review: local dictation for Mac and iPhone
// Slug: speakup-review
// Sources (all read 2026-12-25, no hands-on testing): getspeakup.app home, /ios/, /releases/, /privacy (last updated December 2026), /terms, /impressum,
// and the App Store listing id6761625487 (version 1.2.1, 2026-10-12, iOS 18.0+, free). Mac version 1.0.36 is dated 2026-12-25 on /releases/; the home banner still names 1.0.28.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://getspeakup.app',
    nugget: {
      angle: 'usage signals cannot be turned off',
      fact: 'The privacy policy says both apps send anonymous usage signals to the SpeakUp server and that these cannot currently be turned off.',
      sourceUrl: 'https://getspeakup.app/privacy',
      readDate: '2026-12-25',
    },
    title: 'SpeakUp Review: Local Dictation, Usage Signals Stay On',
    seoTitle: 'SpeakUp Review: Local Dictation, Usage Signals Stay On',
    intro: 'SpeakUp is a closed-source dictation app for Apple Silicon Macs, with a free iPhone keyboard. Speech is transcribed on the device with local models, according to the [maker](https://getspeakup.app). The latest Mac version is 1.0.36, dated 25 December 2026, and the iPhone app is at 1.2.1, dated 12 October 2026. This review is based on the official site, its privacy policy and release notes and the App Store listing, read on 25 December 2026; PromptQuorum has not installed or tested SpeakUp.',
    metaDescription: 'SpeakUp review: local Whisper dictation for Mac and a free iPhone keyboard. Price, requirements, network connections and usage signals you cannot disable.',
    twitterDescription: 'SpeakUp: local dictation for Mac and iPhone. Its privacy policy says anonymous usage signals cannot currently be turned off.',
    audience: 'Mac and iPhone users who want offline dictation and need to know which connections the app still makes.',
    readTime: '4 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speakup review',
    targetKeywords: [
      'speakup review',
      'speakup dictation',
      'speakup mac',
      'offline dictation mac',
      'local whisper dictation',
      'speakup iphone keyboard',
      'speakup privacy',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUp is a dictation app that turns speech into text on your own Mac or iPhone.** **Offline transcription does not mean no connections: the privacy policy lists license, update and model connections, plus anonymous usage signals you cannot currently switch off.**',
    quickAnswerTop: {
      en: {
        question: 'Does SpeakUp work without internet?',
        answer: 'Yes for dictation, according to the maker: speech is processed on the Mac GPU or the iPhone Neural Engine. The app still connects for the model download, updates, license checks and usage signals.',
        bullets: [
          'Mac: macOS 14.6 or later on Apple Silicon; a Low Memory mode exists for 8 GB Macs.',
          'Mac price: 29 € once, 14-day trial without a card.',
          'iPhone: free, iOS 18.0 or later.',
          'Windows is announced as almost ready and Android as coming soon.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install SpeakUp',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is SpeakUp?',
        anchor: 'what-is-speakup',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Data and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUp is a menu-bar app for Mac and a keyboard for iPhone that types what you say using speech models stored on the device.',
          },
          {
            type: 'plain-terms',
            text: 'Press a hotkey on the Mac, speak, press again, and the text appears where your cursor is; on the iPhone you tap a microphone key.',
          },
        ],
        items: [
          'Maintenance: Mac release notes are dated as recently as 25 December 2026.',
          'Models: Whisper on the Mac; Parakeet on the iPhone.',
          'Languages: the site names English, German and Turkish plus more than 30 others on Mac, and nine European languages on iPhone.',
          'Cost: closed source; the Mac app is a one-time purchase and the iPhone app is free.',
          'Maker: a sole operator in Berlin, Germany.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or run SpeakUp. Accuracy, speed and punctuation quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install SpeakUp',
        content: '**Read the list of network connections before you rely on the app for confidential work.**',
        items: [
          'Not said up front: both apps send anonymous usage signals that, per the [privacy policy](https://getspeakup.app/privacy), cannot currently be turned off.',
          'Licence check: activation sends your key and your Mac’s name, which often includes your first name, to the SpeakUp server and on to the payment provider Creem.',
          'Be careful: the voice demo on the website sends audio to Cloudflare for transcription; this is separate from the apps.',
          'Alternatives: [Handy](/power-local-llm/handy-review) if you want open source, [VoiceInk](/power-local-llm/voiceink-review) for a GPL-licensed Mac app.',
          'What this page adds: the home page says no data is ever transmitted, while the privacy policy lists the connections above.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-speakup',
        title: 'What Is SpeakUp?',
        content: [
          '**SpeakUp runs speech recognition locally and pastes the result into whatever text field is active on your Mac.** The release notes describe a word list of up to 500 entries for names and jargon that stays on the Mac.',
          'The iPhone app, SpeakUp Dictation, adds its own keyboard with a microphone key. The maker says it transcribes rather than rewrites what you said.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**SpeakUp for Mac is downloaded from the maker’s site; the iPhone app comes from the App Store.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[getspeakup.app](https://getspeakup.app)',
          },
          {
            Item: 'iPhone',
            Details: '[SpeakUp Dictation on the App Store](https://apps.apple.com/app/speakup-dictation/id6761625487), free',
          },
          {
            Item: 'Mac price',
            Details: '29 € once, no subscription; VAT depends on your location',
          },
          {
            Item: 'Trial',
            Details: '14 days with full access, no credit card',
          },
          {
            Item: 'Refund',
            Details: 'The home page offers a 30-day money-back guarantee',
          },
          {
            Item: 'Privacy policy',
            Details: '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'The Mac price is billed in euros. The home page banner still names version 1.0.28; the release notes are newer.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**These functions come from the maker’s pages and release notes; none has been tested.**',
        ],
        items: [
          '**Hotkey dictation.** Press once to record and again to insert the text; the shortcut can be changed.',
          '**Languages.** Automatic language detection is advertised.',
          '**Word list.** Your own spellings for names and terms, with import and export as a text file.',
          '**Clipboard.** Version 1.0.34 keeps what you had copied before a dictation.',
          '**Missed target.** If the target app closed, the text waits on the clipboard instead of being pasted elsewhere.',
          '**iPhone keyboard.** A full keyboard with a mic key; the model is a download of about 630 MB.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data and Privacy',
        content: [
          '**According to the privacy policy, audio stays on the device and is discarded after processing; the Mac app stores no transcript.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The Mac app connects for a one-time model download (from getspeakup.app, with Hugging Face as fallback), update checks that you can turn off, license checks and usage signals. On iPhone, a diagnostic log on the device holds short excerpts of the current day’s dictations, which the policy says are never transmitted. PromptQuorum inspected no network traffic.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Superwhisper](/power-local-llm/superwhisper-review)',
            Platforms: 'Mac, Windows, Linux, iOS, Android',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Local and cloud models; more platforms',
          },
          {
            App: '[VoiceInk](/power-local-llm/voiceink-review)',
            Platforms: 'Mac',
            'Price / license': 'Paid / GPL-3.0 source',
            'Key difference': 'Source available under GPL',
          },
          {
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Free and open source',
          },
        ],
        note: 'None of these was tested against SpeakUp; check current prices on each maker’s page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What happens when the trial ends?',
            a: 'The maker says the app stops recording until you buy a licence; your settings are kept.',
          },
          {
            q: 'Does SpeakUp rewrite my text with AI?',
            a: 'The release notes say the word list only fixes listed words and nothing rewrites your text with AI.',
          },
          {
            q: 'Is there a Windows version?',
            a: 'Not yet. The home page calls it almost ready.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SpeakUp suits Apple Silicon users who want simple push-to-talk dictation that keeps audio on the device and costs a one-time fee. The trade-offs are closed source, Mac and iPhone only, and usage signals that cannot be switched off. If no outbound connection at all is a requirement, check with a network monitor before relying on it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SpeakUp home page](https://getspeakup.app): features, price and requirements, read 25 December 2026.',
          '[SpeakUp privacy policy](https://getspeakup.app/privacy): network connections and data, read 25 December 2026.',
          '[SpeakUp release notes](https://getspeakup.app/releases/): version dates, read 25 December 2026.',
          '[SpeakUp for iPhone](https://getspeakup.app/ios/): iPhone models and languages, read 25 December 2026.',
          '[SpeakUp legal notice](https://getspeakup.app/impressum): operator address, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Superwhisper Review](/power-local-llm/superwhisper-review): dictation with local and cloud models.',
          '[VoiceInk Review](/power-local-llm/voiceink-review): a GPL-licensed Mac dictation app.',
          '[Handy Review](/power-local-llm/handy-review): free open-source dictation for desktop.',
          '[Local AI App Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SpeakUp Review: Local Dictation, Usage Signals Stay On',
      description: 'SpeakUp review: local Whisper dictation for Mac and a free iPhone keyboard. Price, requirements, network connections and usage signals you cannot disable.',
      url: 'https://www.promptquorum.com/power-local-llm/speakup-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Mac and iPhone users choosing a local dictation app',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'SpeakUp',
        },
        {
          '@type': 'Thing',
          name: 'Dictation software',
        },
        {
          '@type': 'Thing',
          name: 'Whisper',
        },
        {
          '@type': 'Thing',
          name: 'Parakeet',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/speakup-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'SpeakUp Review',
          item: 'https://www.promptquorum.com/power-local-llm/speakup-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeakUp Test: Lokales Diktat, Nutzungssignale bleiben an',
    seoTitle: 'SpeakUp Test: Lokal diktieren, Signale bleiben an',
    intro: 'SpeakUp ist eine Diktier-App mit geschlossenem Quellcode für Apple-Silicon-Macs, dazu eine kostenlose iPhone-Tastatur. Laut [Hersteller](https://getspeakup.app) wird Sprache mit lokalen Modellen auf dem Gerät transkribiert. Die neueste Mac-Version ist 1.0.36 vom 25. Dezember 2026, die iPhone-App steht bei 1.2.1 vom 12. Oktober 2026. Dieser Test stützt sich auf die offizielle Website, Datenschutzerklärung, Versionshinweise und den App-Store-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat SpeakUp weder installiert noch getestet.',
    metaDescription: 'SpeakUp im Check: lokales Whisper-Diktat für Mac, kostenlose iPhone-Tastatur, Preis, Anforderungen, Netzverbindungen und nicht abschaltbare Signale.',
    twitterDescription: 'SpeakUp: lokales Diktieren auf Mac und iPhone. Laut Datenschutzerklärung lassen sich anonyme Nutzungssignale derzeit nicht abschalten.',
    audience: 'Mac- und iPhone-Nutzer, die offline diktieren wollen und wissen müssen, welche Verbindungen die App trotzdem aufbaut.',
    readTime: '4 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'SpeakUp Test',
    targetKeywords: [
      'SpeakUp Test',
      'SpeakUp Diktier-App',
      'SpeakUp Mac',
      'Offline Diktat Mac',
      'lokales Whisper Diktat',
      'SpeakUp iPhone Tastatur',
      'SpeakUp Datenschutz',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUp ist eine Diktier-App, die Sprache auf Ihrem Mac oder iPhone in Text umwandelt.** **Offline transkribieren heißt nicht ohne Verbindungen: Die Datenschutzerklärung nennt Lizenz-, Update- und Modellverbindungen sowie anonyme Nutzungssignale, die sich derzeit nicht abschalten lassen.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert SpeakUp ohne Internet?',
        answer: 'Beim Diktieren laut Hersteller ja: Verarbeitet wird auf der GPU des Macs oder der Neural Engine des iPhones. Verbindungen gibt es dennoch für Modell-Download, Updates, Lizenzprüfung und Nutzungssignale.',
        bullets: [
          'Mac: macOS 14.6 oder neuer auf Apple Silicon; für Macs mit 8 GB gibt es einen Low-Memory-Modus.',
          'Mac-Preis: einmalig 29 €, 14 Tage Test ohne Kreditkarte.',
          'iPhone: kostenlos, ab iOS 18.0.',
          'Windows ist als fast fertig, Android als bald verfügbar angekündigt.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Bevor Sie SpeakUp installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist SpeakUp?',
        anchor: 'what-is-speakup',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Daten und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUp ist eine Menüleisten-App für den Mac und eine Tastatur für das iPhone, die mit Sprachmodellen auf dem Gerät tippt, was Sie sagen.',
          },
          {
            type: 'plain-terms',
            text: 'Am Mac Tastenkürzel drücken, sprechen, erneut drücken, und der Text erscheint am Cursor; am iPhone tippen Sie auf eine Mikrofontaste.',
          },
        ],
        items: [
          'Pflege: Die Mac-Versionshinweise reichen bis zum 25. Dezember 2026.',
          'Modelle: Whisper auf dem Mac, Parakeet auf dem iPhone.',
          'Sprachen: Die Website nennt für den Mac Deutsch, Englisch, Türkisch und über 30 weitere, für das iPhone neun europäische Sprachen.',
          'Kosten: nicht quelloffen; Mac-App als Einmalkauf, iPhone-App kostenlos.',
          'Anbieter: ein Einzelunternehmen in Berlin.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat SpeakUp nicht installiert oder ausgeführt. Genauigkeit, Tempo und Zeichensetzung werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie SpeakUp installieren',
        content: '**Lesen Sie die Liste der Netzverbindungen, bevor Sie die App für Vertrauliches nutzen.**',
        items: [
          'Steht nicht oben: Beide Apps senden anonyme Nutzungssignale, die sich laut [Datenschutzerklärung](https://getspeakup.app/privacy) derzeit nicht abschalten lassen.',
          'Lizenzprüfung: Die Aktivierung sendet Schlüssel und Mac-Namen, der oft den Vornamen enthält, an den SpeakUp-Server und weiter an den Zahlungsanbieter Creem.',
          'Vorsicht: Die Sprach-Demo auf der Website schickt Audio zur Transkription an Cloudflare; sie ist von den Apps getrennt.',
          'Alternativen: [Handy](/de/power-local-llm/handy-review) für Open Source, [VoiceInk](/de/power-local-llm/voiceink-review) als Mac-App unter GPL.',
          'Was diese Seite ergänzt: Die Startseite sagt, es würden nie Daten übertragen, die Datenschutzerklärung listet die genannten Verbindungen.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-speakup',
        title: 'Was ist SpeakUp?',
        content: [
          '**SpeakUp führt die Spracherkennung lokal aus und fügt das Ergebnis in das aktive Textfeld auf dem Mac ein.** Die Versionshinweise beschreiben eine Wortliste mit bis zu 500 Einträgen für Namen und Fachbegriffe, die auf dem Mac bleibt.',
          'Die iPhone-App SpeakUp Dictation bringt eine eigene Tastatur mit Mikrofontaste mit. Laut Hersteller transkribiert sie, statt Gesagtes umzuschreiben.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        itemHeadings: true,
        content: [
          '**SpeakUp für den Mac wird von der Website des Herstellers geladen, die iPhone-App aus dem App Store.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[getspeakup.app](https://getspeakup.app)',
          },
          {
            Punkt: 'iPhone',
            Angaben: '[SpeakUp Dictation im App Store](https://apps.apple.com/de/app/speakup-dictation/id6761625487), kostenlos',
          },
          {
            Punkt: 'Mac-Preis',
            Angaben: 'Einmalig 29 €, kein Abo; Mehrwertsteuer je nach Standort',
          },
          {
            Punkt: 'Testphase',
            Angaben: '14 Tage mit vollem Zugriff, ohne Kreditkarte',
          },
          {
            Punkt: 'Erstattung',
            Angaben: 'Die Startseite nennt 30 Tage Geld-zurück-Garantie',
          },
          {
            Punkt: 'Datenschutz',
            Angaben: '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'Der Mac-Preis wird in Euro abgerechnet. Der Banner der Startseite nennt noch Version 1.0.28; die Versionshinweise sind neuer.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Funktionen stammen aus Herstellerseiten und Versionshinweisen; keine wurde getestet.**',
        ],
        items: [
          '**Diktat per Kürzel.** Einmal drücken zum Aufnehmen, erneut zum Einfügen; das Kürzel ist änderbar.',
          '**Sprachen.** Beworben wird die automatische Erkennung der Sprache.',
          '**Wortliste.** Eigene Schreibweisen für Namen und Begriffe, Import und Export als Textdatei.',
          '**Zwischenablage.** Seit 1.0.34 bleibt Kopiertes nach einem Diktat erhalten.',
          '**Verlorenes Ziel.** Ist die Ziel-App geschlossen, wartet der Text in der Zwischenablage, statt woanders zu landen.',
          '**iPhone-Tastatur.** Volle Tastatur mit Mikrofontaste; das Modell ist etwa 630 MB groß.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Daten und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung bleibt Audio auf dem Gerät und wird nach der Verarbeitung verworfen; die Mac-App speichert kein Transkript.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Mac-App verbindet sich für den einmaligen Modell-Download (getspeakup.app, ersatzweise Hugging Face), abschaltbare Update-Prüfungen, Lizenzprüfungen und Nutzungssignale. Auf dem iPhone enthält ein Diagnoseprotokoll kurze Auszüge der Diktate des Tages, die laut Erklärung nie übertragen werden. PromptQuorum hat keinen Netzverkehr untersucht.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Superwhisper](/de/power-local-llm/superwhisper-review)',
            Plattformen: 'Mac, Windows, Linux, iOS, Android',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Lokale und Cloud-Modelle; mehr Plattformen',
          },
          {
            App: '[VoiceInk](/de/power-local-llm/voiceink-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenpflichtig / GPL-3.0',
            'Wichtigster Unterschied': 'Quellcode unter GPL verfügbar',
          },
          {
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Kostenlos und quelloffen',
          },
        ],
        note: 'Keine davon wurde gegen SpeakUp getestet; prüfen Sie aktuelle Preise beim jeweiligen Anbieter.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was passiert nach der Testphase?',
            a: 'Laut Hersteller nimmt die App erst nach Lizenzkauf wieder auf; die Einstellungen bleiben.',
          },
          {
            q: 'Schreibt SpeakUp meinen Text mit KI um?',
            a: 'Die Versionshinweise sagen, die Wortliste korrigiere nur eingetragene Wörter und nichts schreibe den Text mit KI um.',
          },
          {
            q: 'Gibt es eine Windows-Version?',
            a: 'Noch nicht. Die Startseite nennt sie fast fertig.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'SpeakUp passt zu Apple-Silicon-Nutzern, die einfaches Push-to-Talk-Diktat mit Audio auf dem Gerät für einen Einmalpreis suchen. Dagegen stehen geschlossener Quellcode, nur Mac und iPhone und nicht abschaltbare Nutzungssignale. Wer gar keine ausgehende Verbindung dulden kann, sollte das vorher mit einem Netzwerkmonitor prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Startseite von SpeakUp](https://getspeakup.app): Funktionen, Preis, Anforderungen, gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://getspeakup.app/privacy): Netzverbindungen und Daten, gelesen am 25. Dezember 2026.',
          '[Versionshinweise](https://getspeakup.app/releases/): Versionsdaten, gelesen am 25. Dezember 2026.',
          '[SpeakUp für iPhone](https://getspeakup.app/ios/): Modelle und Sprachen, gelesen am 25. Dezember 2026.',
          '[Impressum](https://getspeakup.app/impressum): Anbieteranschrift, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Superwhisper im Test](/de/power-local-llm/superwhisper-review): Diktat mit lokalen und Cloud-Modellen.',
          '[VoiceInk im Test](/de/power-local-llm/voiceink-review): eine Mac-Diktier-App unter GPL.',
          '[Handy im Test](/de/power-local-llm/handy-review): kostenloses quelloffenes Desktop-Diktat.',
          '[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeakUp : dictée locale, mais signaux d’usage actifs',
    seoTitle: 'SpeakUp : dictée locale, mais signaux d’usage actifs',
    intro: 'SpeakUp est une application de dictée propriétaire pour Mac Apple Silicon, avec un clavier iPhone gratuit. Selon l’[éditeur](https://getspeakup.app), la voix est transcrite sur l’appareil par des modèles locaux. La version Mac la plus récente est la 1.0.36, datée du 25 décembre 2026 ; l’application iPhone est en 1.2.1, du 12 octobre 2026. Cet avis repose sur le site officiel, la politique de confidentialité, les notes de version et la fiche App Store, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SpeakUp.',
    metaDescription: 'Avis SpeakUp : dictée Whisper locale sur Mac, clavier iPhone gratuit, prix, configuration, connexions réseau et signaux d’usage impossibles à couper.',
    twitterDescription: 'SpeakUp : dictée locale sur Mac et iPhone. Selon la politique de confidentialité, les signaux d’usage anonymes ne peuvent pas être désactivés.',
    audience: 'Utilisateurs Mac et iPhone qui veulent dicter hors ligne et savoir quelles connexions l’application établit quand même.',
    readTime: '4 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speakup avis',
    targetKeywords: [
      'speakup avis',
      'speakup dictée',
      'speakup mac',
      'dictée hors ligne mac',
      'dictée whisper locale',
      'speakup clavier iphone',
      'speakup confidentialité',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUp transforme la voix en texte directement sur votre Mac ou votre iPhone.** **Transcrire hors ligne ne veut pas dire zéro connexion : la politique de confidentialité cite la licence, les mises à jour, le modèle et des signaux d’usage anonymes que l’on ne peut pas couper pour l’instant.**',
    quickAnswerTop: {
      fr: {
        question: 'SpeakUp fonctionne-t-il sans internet ?',
        answer: 'Pour la dictée, oui selon l’éditeur : le traitement se fait sur le GPU du Mac ou le Neural Engine de l’iPhone. L’application se connecte tout de même pour le modèle, les mises à jour, la licence et les signaux d’usage.',
        bullets: [
          'Mac : macOS 14.6 ou plus récent sur Apple Silicon ; un mode mémoire réduite existe pour les Mac 8 Go.',
          'Prix Mac : 29 € une fois, essai de 14 jours sans carte.',
          'iPhone : gratuit, iOS 18.0 ou plus récent.',
          'Windows est annoncé presque prêt et Android à venir.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer SpeakUp',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SpeakUp ?',
        anchor: 'what-is-speakup',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUp est une app de barre de menus sur Mac et un clavier sur iPhone qui tape ce que vous dites avec des modèles stockés sur l’appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Sur Mac, un raccourci, vous parlez, à nouveau le raccourci, et le texte apparaît au curseur ; sur iPhone, vous touchez une touche micro.',
          },
        ],
        items: [
          'Suivi : les notes de version Mac vont jusqu’au 25 décembre 2026.',
          'Modèles : Whisper sur Mac, Parakeet sur iPhone.',
          'Langues : le site cite sur Mac l’anglais, l’allemand, le turc et plus de 30 autres, et neuf langues européennes sur iPhone.',
          'Coût : propriétaire ; achat unique sur Mac, gratuit sur iPhone.',
          'Éditeur : une entreprise individuelle à Berlin, en Allemagne.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni lancé SpeakUp. Précision, vitesse et ponctuation ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer SpeakUp',
        content: '**Lisez la liste des connexions réseau avant d’y confier un travail confidentiel.**',
        items: [
          'Non dit en haut : les deux apps envoient des signaux d’usage anonymes qui, selon la [politique de confidentialité](https://getspeakup.app/privacy), ne peuvent pas être désactivés pour l’instant.',
          'Licence : l’activation envoie la clé et le nom du Mac, qui contient souvent votre prénom, au serveur SpeakUp puis au prestataire de paiement Creem.',
          'Prudence : la démo vocale du site envoie l’audio à Cloudflare pour transcription ; elle est distincte des applications.',
          'Alternatives : [Handy](/fr/power-local-llm/handy-review) pour l’open source, [VoiceInk](/fr/power-local-llm/voiceink-review) pour une app Mac sous GPL.',
          'Apport de cette page : l’accueil dit qu’aucune donnée n’est jamais transmise, la politique liste les connexions ci-dessus.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-speakup',
        title: 'Qu’est-ce que SpeakUp ?',
        content: [
          '**SpeakUp fait la reconnaissance vocale en local et colle le résultat dans le champ de texte actif du Mac.** Les notes de version décrivent une liste de mots, jusqu’à 500 entrées, pour les noms et le jargon, qui reste sur le Mac.',
          'L’application iPhone, SpeakUp Dictation, ajoute son clavier avec une touche micro. L’éditeur affirme qu’elle transcrit sans reformuler.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        itemHeadings: true,
        content: [
          '**La version Mac se télécharge sur le site de l’éditeur, l’app iPhone depuis l’App Store.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[getspeakup.app](https://getspeakup.app)',
          },
          {
            'Élément': 'iPhone',
            Détails: '[SpeakUp Dictation sur l’App Store](https://apps.apple.com/fr/app/speakup-dictation/id6761625487), gratuit',
          },
          {
            'Élément': 'Prix Mac',
            Détails: '29 € une fois, sans abonnement ; TVA selon le pays',
          },
          {
            'Élément': 'Essai',
            Détails: '14 jours en accès complet, sans carte bancaire',
          },
          {
            'Élément': 'Remboursement',
            Détails: 'La page d’accueil annonce 30 jours satisfait ou remboursé',
          },
          {
            'Élément': 'Confidentialité',
            Détails: '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'Le prix Mac est facturé en euros. La bannière d’accueil cite encore la 1.0.28 ; les notes de version sont plus récentes.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Ces fonctions viennent des pages de l’éditeur et des notes de version ; aucune n’a été testée.**',
        ],
        items: [
          '**Dictée par raccourci.** Un appui pour enregistrer, un autre pour insérer ; le raccourci se change.',
          '**Langues.** Détection automatique annoncée.',
          '**Liste de mots.** Vos orthographes pour noms et termes, import et export en fichier texte.',
          '**Presse-papiers.** Depuis la 1.0.34, ce que vous aviez copié reste après une dictée.',
          '**Cible perdue.** Si l’app cible est fermée, le texte attend dans le presse-papiers au lieu d’être collé ailleurs.',
          '**Clavier iPhone.** Clavier complet avec touche micro ; modèle d’environ 630 Mo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, l’audio reste sur l’appareil puis est effacé ; l’app Mac ne conserve pas de transcription.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L’app Mac se connecte pour le téléchargement unique du modèle (getspeakup.app, Hugging Face en secours), des recherches de mise à jour désactivables, la licence et les signaux d’usage. Sur iPhone, un journal de diagnostic garde de courts extraits des dictées du jour, jamais transmis selon la politique. PromptQuorum n’a examiné aucun trafic.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Superwhisper](/fr/power-local-llm/superwhisper-review)',
            Plateformes: 'Mac, Windows, Linux, iOS, Android',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Modèles locaux et cloud, plus de plateformes',
          },
          {
            Application: '[VoiceInk](/fr/power-local-llm/voiceink-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Payant / GPL-3.0',
            'Différence principale': 'Code source sous GPL',
          },
          {
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Gratuit et open source',
          },
        ],
        note: 'Aucune n’a été testée face à SpeakUp ; vérifiez les prix sur les sites des éditeurs.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Que se passe-t-il à la fin de l’essai ?',
            a: 'Selon l’éditeur, l’app cesse d’enregistrer jusqu’à l’achat d’une licence ; vos réglages sont conservés.',
          },
          {
            q: 'SpeakUp réécrit-il mon texte avec une IA ?',
            a: 'Les notes de version disent que la liste ne corrige que les mots inscrits et que rien ne réécrit le texte avec une IA.',
          },
          {
            q: 'Existe-t-il une version Windows ?',
            a: 'Pas encore. L’accueil la dit presque prête.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SpeakUp convient aux utilisateurs Apple Silicon qui veulent une dictée simple, l’audio restant sur l’appareil, pour un prix unique. En face : code fermé, Mac et iPhone seulement, et des signaux d’usage impossibles à couper. Si aucune connexion sortante n’est tolérée, vérifiez avec un moniteur réseau avant de vous y fier.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Accueil SpeakUp](https://getspeakup.app) : fonctions, prix, configuration, lu le 25 décembre 2026.',
          '[Politique de confidentialité](https://getspeakup.app/privacy) : connexions et données, lu le 25 décembre 2026.',
          '[Notes de version](https://getspeakup.app/releases/) : dates des versions, lu le 25 décembre 2026.',
          '[SpeakUp pour iPhone](https://getspeakup.app/ios/) : modèles et langues, lu le 25 décembre 2026.',
          '[Mentions légales](https://getspeakup.app/impressum) : adresse de l’éditeur, lu le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Superwhisper](/fr/power-local-llm/superwhisper-review) : dictée avec modèles locaux et cloud.',
          '[Avis VoiceInk](/fr/power-local-llm/voiceink-review) : une app Mac de dictée sous GPL.',
          '[Avis Handy](/fr/power-local-llm/handy-review) : dictée de bureau gratuite et open source.',
          '[Annuaire des applis d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeakUp: dictado local, pero envía señales de uso',
    seoTitle: 'SpeakUp: dictado local, pero envía señales de uso',
    intro: 'SpeakUp es una app de dictado de código cerrado para Mac con Apple Silicon, con un teclado gratuito para iPhone. Según el [fabricante](https://getspeakup.app), la voz se transcribe en el dispositivo con modelos locales. La versión más reciente para Mac es la 1.0.36, del 25 de diciembre de 2026; la app de iPhone va por la 1.2.1, del 12 de octubre de 2026. Este análisis se basa en la web oficial, la política de privacidad, las notas de versión y la ficha de App Store, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SpeakUp.',
    metaDescription: 'Análisis de SpeakUp: dictado Whisper local en Mac, teclado gratis en iPhone, precio, requisitos, conexiones y señales de uso que no puedes apagar.',
    twitterDescription: 'SpeakUp: dictado local en Mac y iPhone. Según su política de privacidad, las señales de uso anónimas no se pueden desactivar.',
    audience: 'Usuarios de Mac e iPhone que quieren dictar sin conexión y saber qué conexiones hace la app de todos modos.',
    readTime: '4 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speakup análisis',
    targetKeywords: [
      'speakup análisis',
      'speakup dictado',
      'speakup mac',
      'dictado sin conexión mac',
      'dictado whisper local',
      'speakup teclado iphone',
      'speakup privacidad',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUp convierte tu voz en texto en tu propio Mac o iPhone.** **Transcribir sin conexión no significa cero conexiones: la política de privacidad enumera licencia, actualizaciones, modelo y señales de uso anónimas que por ahora no se pueden apagar.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona SpeakUp sin internet?',
        answer: 'Para dictar, sí según el fabricante: se procesa en la GPU del Mac o en el Neural Engine del iPhone. Aun así se conecta para descargar el modelo, actualizarse, comprobar la licencia y enviar señales de uso.',
        bullets: [
          'Mac: macOS 14.6 o posterior en Apple Silicon; hay un modo de poca memoria para Mac de 8 GB.',
          'Precio en Mac: 29 € una vez, prueba de 14 días sin tarjeta.',
          'iPhone: gratis, iOS 18.0 o posterior.',
          'Windows se anuncia como casi listo y Android como próximamente.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar SpeakUp',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es SpeakUp?',
        anchor: 'what-is-speakup',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUp es una app de barra de menús en Mac y un teclado en iPhone que escribe lo que dices con modelos guardados en el dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'En el Mac pulsas un atajo, hablas, vuelves a pulsar y el texto aparece en el cursor; en el iPhone tocas una tecla de micrófono.',
          },
        ],
        items: [
          'Mantenimiento: las notas de versión de Mac llegan al 25 de diciembre de 2026.',
          'Modelos: Whisper en Mac y Parakeet en iPhone.',
          'Idiomas: la web cita en Mac inglés, alemán, turco y más de 30 más, y nueve idiomas europeos en iPhone.',
          'Coste: código cerrado; compra única en Mac y gratis en iPhone.',
          'Responsable: una empresa unipersonal en Berlín (Alemania).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado SpeakUp. No se valoran precisión, velocidad ni puntuación.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar SpeakUp',
        content: '**Lee la lista de conexiones de red antes de usarla para trabajo confidencial.**',
        items: [
          'No se dice al principio: ambas apps envían señales de uso anónimas que, según la [política de privacidad](https://getspeakup.app/privacy), por ahora no se pueden desactivar.',
          'Licencia: la activación envía tu clave y el nombre del Mac, que a menudo incluye tu nombre, al servidor de SpeakUp y al proveedor de pagos Creem.',
          'Precaución: la demo de voz de la web envía audio a Cloudflare para transcribirlo; es independiente de las apps.',
          'Alternativas: [Handy](/es/power-local-llm/handy-review) si quieres código abierto, [VoiceInk](/es/power-local-llm/voiceink-review) como app de Mac bajo GPL.',
          'Qué aporta esta página: la portada dice que nunca se transmiten datos, y la política enumera las conexiones anteriores.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-speakup',
        title: '¿Qué es SpeakUp?',
        content: [
          '**SpeakUp hace el reconocimiento de voz en local y pega el resultado en el campo de texto activo del Mac.** Las notas de versión describen una lista de hasta 500 palabras para nombres y jerga, que se queda en el Mac.',
          'La app de iPhone, SpeakUp Dictation, añade su propio teclado con tecla de micrófono. El fabricante dice que transcribe sin reescribir.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**La versión de Mac se descarga desde la web del fabricante y la de iPhone desde App Store.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Web',
            Detalles: '[getspeakup.app](https://getspeakup.app)',
          },
          {
            Elemento: 'iPhone',
            Detalles: '[SpeakUp Dictation en App Store](https://apps.apple.com/es/app/speakup-dictation/id6761625487), gratis',
          },
          {
            Elemento: 'Precio Mac',
            Detalles: '29 € una vez, sin suscripción; IVA según tu país',
          },
          {
            Elemento: 'Prueba',
            Detalles: '14 días con acceso completo, sin tarjeta',
          },
          {
            Elemento: 'Reembolso',
            Detalles: 'La portada anuncia garantía de devolución de 30 días',
          },
          {
            Elemento: 'Privacidad',
            Detalles: '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'El precio de Mac se cobra en euros. El aviso de la portada aún cita la versión 1.0.28; las notas de versión son más recientes.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Estas funciones proceden de las páginas del fabricante y las notas de versión; ninguna se ha probado.**',
        ],
        items: [
          '**Dictado con atajo.** Una pulsación graba y otra inserta el texto; el atajo se puede cambiar.',
          '**Idiomas.** Anuncia detección automática.',
          '**Lista de palabras.** Tus grafías para nombres y términos, con importación y exportación en texto.',
          '**Portapapeles.** Desde la 1.0.34 lo que habías copiado se conserva tras dictar.',
          '**Destino perdido.** Si la app de destino se cerró, el texto espera en el portapapeles en lugar de pegarse en otro sitio.',
          '**Teclado de iPhone.** Teclado completo con micrófono; modelo de unos 630 MB.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datos y privacidad',
        content: [
          '**Según la política de privacidad, el audio no sale del dispositivo y se descarta tras procesarlo; la app de Mac no guarda transcripciones.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La app de Mac se conecta para la descarga única del modelo (getspeakup.app, con Hugging Face de reserva), búsquedas de actualización que puedes desactivar, la licencia y las señales de uso. En el iPhone, un registro de diagnóstico guarda fragmentos cortos de los dictados del día, que según la política nunca se transmiten. PromptQuorum no examinó el tráfico.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Superwhisper](/es/power-local-llm/superwhisper-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Android',
            'Precio / licencia': 'Freemium / propietario',
            'Diferencia principal': 'Modelos locales y en la nube; más plataformas',
          },
          {
            App: '[VoiceInk](/es/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'De pago / GPL-3.0',
            'Diferencia principal': 'Código fuente bajo GPL',
          },
          {
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Gratis y de código abierto',
          },
        ],
        note: 'Ninguna se ha probado frente a SpeakUp; revisa los precios en la web de cada fabricante.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué pasa al terminar la prueba?',
            a: 'Según el fabricante, la app deja de grabar hasta que compres una licencia; los ajustes se conservan.',
          },
          {
            q: '¿SpeakUp reescribe mi texto con IA?',
            a: 'Las notas de versión dicen que la lista solo corrige las palabras incluidas y que nada reescribe el texto con IA.',
          },
          {
            q: '¿Hay versión para Windows?',
            a: 'Todavía no. La portada la da por casi lista.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'SpeakUp encaja con usuarios de Apple Silicon que quieren un dictado sencillo, con el audio en el dispositivo y un pago único. A cambio: código cerrado, solo Mac e iPhone y señales de uso que no se pueden apagar. Si no toleras ninguna conexión saliente, compruébalo con un monitor de red antes de confiar en ella.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Portada de SpeakUp](https://getspeakup.app): funciones, precio y requisitos, leído el 25 de diciembre de 2026.',
          '[Política de privacidad](https://getspeakup.app/privacy): conexiones y datos, leído el 25 de diciembre de 2026.',
          '[Notas de versión](https://getspeakup.app/releases/): fechas de versiones, leído el 25 de diciembre de 2026.',
          '[SpeakUp para iPhone](https://getspeakup.app/ios/): modelos e idiomas, leído el 25 de diciembre de 2026.',
          '[Aviso legal](https://getspeakup.app/impressum): dirección del responsable, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Superwhisper](/es/power-local-llm/superwhisper-review): dictado con modelos locales y en la nube.',
          '[Análisis de VoiceInk](/es/power-local-llm/voiceink-review): app de dictado para Mac bajo GPL.',
          '[Análisis de Handy](/es/power-local-llm/handy-review): dictado de escritorio gratuito y abierto.',
          '[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeakUp: ditado local, mas envia sinais de uso',
    seoTitle: 'SpeakUp: ditado local, mas envia sinais de uso no app',
    intro: 'O SpeakUp é um app de ditado de código fechado para Macs com Apple Silicon, com um teclado gratuito para iPhone. Segundo o [desenvolvedor](https://getspeakup.app), a fala é transcrita no aparelho por modelos locais. A versão mais recente para Mac é a 1.0.36, de 25 de dezembro de 2026; o app de iPhone está na 1.2.1, de 12 de outubro de 2026. Esta análise se baseia no site oficial, na política de privacidade, nas notas de versão e na página da App Store, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o SpeakUp.',
    metaDescription: 'Análise do SpeakUp: ditado Whisper local no Mac, teclado grátis no iPhone, preço, requisitos, conexões e sinais de uso que não dá para desligar.',
    twitterDescription: 'SpeakUp: ditado local no Mac e no iPhone. Segundo a política de privacidade, os sinais de uso anônimos não podem ser desligados.',
    audience: 'Usuários de Mac e iPhone que querem ditar offline e saber quais conexões o app ainda faz.',
    readTime: '4 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speakup análise',
    targetKeywords: [
      'speakup análise',
      'speakup ditado',
      'speakup mac',
      'ditado offline mac',
      'ditado whisper local',
      'speakup teclado iphone',
      'speakup privacidade',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**O SpeakUp transforma sua fala em texto no seu próprio Mac ou iPhone.** **Transcrever offline não quer dizer zero conexões: a política de privacidade cita licença, atualizações, modelo e sinais de uso anônimos que, por enquanto, não podem ser desligados.**',
    quickAnswerTop: {
      pt: {
        question: 'O SpeakUp funciona sem internet?',
        answer: 'Para ditar, sim, segundo o desenvolvedor: o processamento é feito na GPU do Mac ou no Neural Engine do iPhone. Ainda assim há conexões para baixar o modelo, atualizar, checar a licença e enviar sinais de uso.',
        bullets: [
          'Mac: macOS 14.6 ou mais recente em Apple Silicon; há um modo de pouca memória para Macs de 8 GB.',
          'Preço no Mac: 29 € uma vez, teste de 14 dias sem cartão.',
          'iPhone: grátis, iOS 18.0 ou mais recente.',
          'Windows é anunciado como quase pronto e Android como em breve.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar o SpeakUp',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o SpeakUp?',
        anchor: 'what-is-speakup',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O SpeakUp é um app de barra de menus no Mac e um teclado no iPhone que digita o que você diz com modelos guardados no aparelho.',
          },
          {
            type: 'plain-terms',
            text: 'No Mac você aperta um atalho, fala, aperta de novo e o texto aparece no cursor; no iPhone você toca em uma tecla de microfone.',
          },
        ],
        items: [
          'Manutenção: as notas de versão do Mac vão até 25 de dezembro de 2026.',
          'Modelos: Whisper no Mac e Parakeet no iPhone.',
          'Idiomas: o site cita no Mac inglês, alemão, turco e mais de 30 outros, e nove idiomas europeus no iPhone.',
          'Custo: código fechado; compra única no Mac e grátis no iPhone.',
          'Responsável: uma empresa individual em Berlim, na Alemanha.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou nem executou o SpeakUp. Precisão, velocidade e pontuação não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o SpeakUp',
        content: '**Leia a lista de conexões de rede antes de usar o app em trabalho confidencial.**',
        items: [
          'Não aparece no topo: os dois apps enviam sinais de uso anônimos que, segundo a [política de privacidade](https://getspeakup.app/privacy), não podem ser desligados por enquanto.',
          'Licença: a ativação envia a chave e o nome do Mac, que muitas vezes inclui seu primeiro nome, ao servidor do SpeakUp e ao provedor de pagamentos Creem.',
          'Atenção: a demonstração de voz do site envia o áudio à Cloudflare para transcrição; ela é separada dos apps.',
          'Alternativas: [Handy](/pt/power-local-llm/handy-review) para código aberto, [VoiceInk](/pt/power-local-llm/voiceink-review) como app de Mac sob GPL.',
          'O que esta página acrescenta: a página inicial diz que nenhum dado é transmitido, e a política lista as conexões acima.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-speakup',
        title: 'O que é o SpeakUp?',
        content: [
          '**O SpeakUp faz o reconhecimento de fala localmente e cola o resultado no campo de texto ativo do Mac.** As notas de versão descrevem uma lista de até 500 palavras para nomes e jargões, que fica no Mac.',
          'O app de iPhone, SpeakUp Dictation, traz seu próprio teclado com tecla de microfone. O desenvolvedor diz que ele transcreve sem reescrever.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**A versão para Mac é baixada no site do desenvolvedor e a de iPhone na App Store.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[getspeakup.app](https://getspeakup.app)',
          },
          {
            Item: 'iPhone',
            Detalhes: '[SpeakUp Dictation na App Store](https://apps.apple.com/br/app/speakup-dictation/id6761625487), grátis',
          },
          {
            Item: 'Preço no Mac',
            Detalhes: '29 € uma vez, sem assinatura; imposto conforme o país',
          },
          {
            Item: 'Teste',
            Detalhes: '14 dias com acesso completo, sem cartão',
          },
          {
            Item: 'Reembolso',
            Detalhes: 'A página inicial anuncia garantia de devolução em 30 dias',
          },
          {
            Item: 'Privacidade',
            Detalhes: '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'O preço do Mac é cobrado em euros. A faixa da página inicial ainda cita a versão 1.0.28; as notas de versão são mais novas.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Estes recursos vêm das páginas do desenvolvedor e das notas de versão; nenhum foi testado.**',
        ],
        items: [
          '**Ditado por atalho.** Um toque grava e outro insere o texto; o atalho pode ser mudado.',
          '**Idiomas.** Anuncia detecção automática.',
          '**Lista de palavras.** Suas grafias para nomes e termos, com importação e exportação em texto.',
          '**Área de transferência.** Desde a 1.0.34, o que você tinha copiado permanece após o ditado.',
          '**Destino perdido.** Se o app de destino fechou, o texto espera na área de transferência em vez de ir para outro lugar.',
          '**Teclado do iPhone.** Teclado completo com microfone; modelo de cerca de 630 MB.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Dados e privacidade',
        content: [
          '**Segundo a política de privacidade, o áudio não sai do aparelho e é descartado após o processamento; o app de Mac não guarda transcrições.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O app de Mac se conecta para o download único do modelo (getspeakup.app, com Hugging Face de reserva), buscas de atualização que podem ser desligadas, a licença e os sinais de uso. No iPhone, um registro de diagnóstico guarda trechos curtos dos ditados do dia, que segundo a política nunca são transmitidos. A PromptQuorum não examinou o tráfego.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Superwhisper](/pt/power-local-llm/superwhisper-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Android',
            'Preço / licença': 'Freemium / proprietário',
            'Principal diferença': 'Modelos locais e na nuvem; mais plataformas',
          },
          {
            App: '[VoiceInk](/pt/power-local-llm/voiceink-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Pago / GPL-3.0',
            'Principal diferença': 'Código-fonte sob GPL',
          },
          {
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Gratuito e de código aberto',
          },
        ],
        note: 'Nenhuma foi testada contra o SpeakUp; confira os preços no site de cada uma.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que acontece quando o teste acaba?',
            a: 'Segundo o desenvolvedor, o app para de gravar até a compra de uma licença; as configurações ficam.',
          },
          {
            q: 'O SpeakUp reescreve meu texto com IA?',
            a: 'As notas de versão dizem que a lista só corrige as palavras incluídas e que nada reescreve o texto com IA.',
          },
          {
            q: 'Existe versão para Windows?',
            a: 'Ainda não. A página inicial a chama de quase pronta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O SpeakUp serve a usuários de Apple Silicon que querem um ditado simples, com o áudio no aparelho e pagamento único. Em troca: código fechado, só Mac e iPhone e sinais de uso que não desligam. Se você não admite nenhuma conexão de saída, confira com um monitor de rede antes de confiar nele.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página inicial do SpeakUp](https://getspeakup.app): recursos, preço e requisitos, lido em 25 de dezembro de 2026.',
          '[Política de privacidade](https://getspeakup.app/privacy): conexões e dados, lido em 25 de dezembro de 2026.',
          '[Notas de versão](https://getspeakup.app/releases/): datas das versões, lido em 25 de dezembro de 2026.',
          '[SpeakUp para iPhone](https://getspeakup.app/ios/): modelos e idiomas, lido em 25 de dezembro de 2026.',
          '[Aviso legal](https://getspeakup.app/impressum): endereço do responsável, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review): ditado com modelos locais e na nuvem.',
          '[Análise do VoiceInk](/pt/power-local-llm/voiceink-review): app de ditado para Mac sob GPL.',
          '[Análise do Handy](/pt/power-local-llm/handy-review): ditado gratuito e aberto para desktop.',
          '[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeakUpレビュー：ローカル音声入力、利用信号は停止不可',
    seoTitle: 'SpeakUp：ローカル音声入力、利用信号はオフ不可',
    intro: 'SpeakUpは、Apple Silicon搭載Mac向けのクローズドソース音声入力アプリで、iPhone用の無料キーボードもあります。[開発元](https://getspeakup.app)によると、音声は端末内のローカルモデルで文字起こしされます。Mac版の最新は2026年12月25日付の1.0.36、iPhone版は2026年10月12日付の1.2.1です。このレビューは2026年12月25日に確認した公式サイト、プライバシーポリシー、リリースノート、App Storeの掲載情報に基づき、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'SpeakUpレビュー。MacのローカルWhisper音声入力と無料のiPhoneキーボード。価格、必要環境、通信先、オフにできない利用状況の送信を整理します。',
    twitterDescription: 'SpeakUpはMacとiPhoneのローカル音声入力。匿名の利用信号は現在オフにできないとポリシーに記載されています。',
    audience: 'オフラインで音声入力したいが、アプリがそれでも行う通信を知っておきたいMac・iPhone利用者。',
    readTime: '4分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speakup レビュー',
    targetKeywords: [
      'speakup レビュー',
      'speakup 音声入力',
      'speakup mac',
      'オフライン 音声入力 mac',
      'ローカル whisper 音声入力',
      'speakup iphone キーボード',
      'speakup プライバシー',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUpは、自分のMacやiPhoneで音声を文字に変える音声入力アプリです。** **オフラインで文字起こししても通信がないわけではありません。ライセンス確認、更新、モデル取得に加え、現在は停止できない匿名の利用信号が送られます。**',
    quickAnswerTop: {
      ja: {
        question: 'SpeakUpはインターネットなしで使えますか？',
        answer: '音声入力自体は使えると開発元は説明しています。処理はMacのGPUかiPhoneのNeural Engineで行われます。ただしモデル取得、更新確認、ライセンス確認、利用信号の通信はあります。',
        bullets: [
          'Mac：Apple SiliconでmacOS 14.6以降。8 GB機向けの省メモリモードあり。',
          'Mac版の価格：買い切り29 €、カード不要の14日間試用。',
          'iPhone版：無料、iOS 18.0以降。',
          'Windows版はまもなく、Android版は今後提供と案内。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'SpeakUpをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'SpeakUpとは？',
        anchor: 'what-is-speakup',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能',
        anchor: 'key-features',
      },
      {
        label: 'データとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合と代替候補',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '結論',
        anchor: 'verdict',
      },
      {
        label: '情報源',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUpは、端末内の音声モデルで話した内容を入力する、Macのメニューバーアプリ兼iPhoneキーボードです。',
          },
          {
            type: 'plain-terms',
            text: 'Macはショートカットを押して話し、もう一度押すとカーソル位置に文字が入ります。iPhoneはマイクキーを押します。',
          },
        ],
        items: [
          '更新状況：Mac版のリリースノートは2026年12月25日まで更新されています。',
          'モデル：MacはWhisper、iPhoneはParakeet。',
          '対応言語：Macは英語・ドイツ語・トルコ語ほか30以上、iPhoneは欧州9言語とサイトに記載。',
          '費用：クローズドソース。Mac版は買い切り、iPhone版は無料。',
          '運営者：ドイツ・ベルリンの個人事業者。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはSpeakUpをインストールも実行もしていません。精度、速度、句読点の品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SpeakUpをインストールする前に',
        content: '**機密の仕事に使う前に、通信の一覧を読んでください。**',
        items: [
          '冒頭で触れていない点：[プライバシーポリシー](https://getspeakup.app/privacy)によると、両アプリは匿名の利用信号を送り、現在は停止できません。',
          'ライセンス確認：認証時にキーとMacの名前（多くは本人の名前を含む）がSpeakUpのサーバーと決済会社Creemに送られます。',
          '注意：サイトの音声デモは音声をCloudflareに送って文字起こしします。アプリとは別の仕組みです。',
          '代替：オープンソースなら[Handy](/ja/power-local-llm/handy-review)、GPLのMacアプリなら[VoiceInk](/ja/power-local-llm/voiceink-review)。',
          'このページの役割：トップページは「データは一切送信しない」と書き、ポリシーは上記の通信を挙げています。',
        ],
        note: '2026年12月25日確認。',
      },
      overview: {
        id: 'what-is-speakup',
        title: 'SpeakUpとは？',
        content: [
          '**SpeakUpは音声認識を端末内で行い、結果をMacの入力中の欄に貼り付けます。** リリースノートには、固有名詞や専門用語を最大500語登録でき、Mac内に保存される単語リストがあります。',
          'iPhone版のSpeakUp Dictationは、マイクキー付きの独自キーボードを追加します。開発元は、話した内容を書き換えず文字起こしすると説明しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**Mac版は開発元のサイトから、iPhone版はApp Storeから入手します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[getspeakup.app](https://getspeakup.app)',
          },
          {
            '項目': 'iPhone',
            '内容': '[App StoreのSpeakUp Dictation](https://apps.apple.com/jp/app/speakup-dictation/id6761625487)、無料',
          },
          {
            '項目': 'Mac価格',
            '内容': '買い切り29 €、定期購読なし。税は地域により異なる',
          },
          {
            '項目': '試用',
            '内容': '14日間、全機能、クレジットカード不要',
          },
          {
            '項目': '返金',
            '内容': 'トップページは30日間の返金保証を案内',
          },
          {
            '項目': 'プライバシー',
            '内容': '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'Mac版はユーロ建てです。トップページの告知は1.0.28のままですが、リリースノートはより新しい版を掲載しています。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          '**以下は開発元のページとリリースノートの説明で、未検証です。**',
        ],
        items: [
          '**ショートカット入力。** 1回で録音開始、もう1回で挿入。キーは変更できます。',
          '**言語。** 言語の自動判別をうたっています。',
          '**単語リスト。** 固有名詞などの表記を登録し、テキストで読み書きできます。',
          '**クリップボード。** 1.0.34以降、入力前にコピーした内容は残ります。',
          '**入力先がない場合。** 対象アプリが閉じていると、別の場所に貼らずクリップボードに残します。',
          '**iPhoneキーボード。** マイク付きのフルキーボード。モデルは約630 MB。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データとプライバシー',
        content: [
          '**プライバシーポリシーによると、音声は端末から出ず処理後に破棄され、Mac版は文字起こしを保存しません。**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Mac版の通信は、モデルの初回ダウンロード（getspeakup.app、予備はHugging Face）、オフにできる更新確認、ライセンス確認、利用信号です。iPhoneでは当日の入力の短い抜粋が端末内の診断ログに残ります。ポリシーによると、この内容は送信されません。PromptQuorumは通信を調べていません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Superwhisper](/ja/power-local-llm/superwhisper-review)',
            '対応環境': 'Mac、Windows、Linux、iOS、Android',
            '価格／ライセンス': 'フリーミアム／非公開',
            '主な違い': 'ローカルとクラウドのモデル、対応環境が広い',
          },
          {
            'アプリ': '[VoiceInk](/ja/power-local-llm/voiceink-review)',
            '対応環境': 'Mac',
            '価格／ライセンス': '有料／GPL-3.0',
            '主な違い': 'ソースをGPLで公開',
          },
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '無料のオープンソース',
          },
        ],
        note: 'いずれもSpeakUpとの比較テストはしていません。最新価格は各公式ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '試用期間が終わるとどうなりますか？',
            a: '開発元によると、ライセンスを購入するまで録音が止まります。設定は残ります。',
          },
          {
            q: 'AIが文章を書き換えますか？',
            a: 'リリースノートでは、単語リストは登録語だけを直し、AIによる書き換えはないとしています。',
          },
          {
            q: 'Windows版はありますか？',
            a: 'まだありません。トップページはまもなくと案内しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'SpeakUpは、音声を端末内に留める手軽な音声入力を買い切りで使いたいApple Silicon利用者に向きます。一方で非公開ソース、MacとiPhoneのみ、停止できない利用信号があります。外向き通信を一切許せない場合は、ネットワーク監視で確認してから使ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[SpeakUp公式サイト](https://getspeakup.app) — 機能、価格、必要環境。2026年12月25日確認。',
          '[プライバシーポリシー](https://getspeakup.app/privacy) — 通信とデータ。2026年12月25日確認。',
          '[リリースノート](https://getspeakup.app/releases/) — 版の日付。2026年12月25日確認。',
          '[iPhone版の案内](https://getspeakup.app/ios/) — モデルと言語。2026年12月25日確認。',
          '[法的表示](https://getspeakup.app/impressum) — 運営者の所在地。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review) — ローカルとクラウドのモデルを使う音声入力。',
          '[VoiceInkレビュー](/ja/power-local-llm/voiceink-review) — GPLのMac向け音声入力アプリ。',
          '[Handyレビュー](/ja/power-local-llm/handy-review) — 無料オープンソースのデスクトップ音声入力。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeakUp 评测：本地听写，但匿名使用信号无法关闭',
    seoTitle: 'SpeakUp 评测：本地听写，使用信号无法关闭',
    intro: 'SpeakUp 是面向 Apple Silicon Mac 的闭源听写应用，另有免费的 iPhone 键盘。据[开发者](https://getspeakup.app)介绍，语音在设备上由本地模型转写。Mac 最新版本为 1.0.36，日期 2026 年 12 月 25 日；iPhone 版为 1.2.1，日期 2026 年 10 月 12 日。本文依据 2026 年 12 月 25 日读取的官网、隐私政策、版本说明和 App Store 页面，PromptQuorum 未安装或测试 SpeakUp。',
    metaDescription: 'SpeakUp 评测：Mac 本地 Whisper 听写与免费 iPhone 键盘。价格、系统要求、联网项目，以及目前无法关闭的匿名使用信号。',
    twitterDescription: 'SpeakUp 在 Mac 和 iPhone 上本地听写。隐私政策称匿名使用信号目前无法关闭。',
    audience: '想离线听写、又需要知道应用仍会建立哪些连接的 Mac 和 iPhone 用户。',
    readTime: '阅读约4分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speakup 评测',
    targetKeywords: [
      'speakup 评测',
      'speakup 听写',
      'speakup mac',
      'mac 离线听写',
      '本地 whisper 听写',
      'speakup iphone 键盘',
      'speakup 隐私',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUp 是在你自己的 Mac 或 iPhone 上把语音转成文字的听写应用。** **离线转写不等于不联网：隐私政策列出授权、更新和模型下载连接，以及目前无法关闭的匿名使用信号。**',
    quickAnswerTop: {
      zh: {
        question: 'SpeakUp 不联网能用吗？',
        answer: '开发者称听写本身可以：处理在 Mac 的 GPU 或 iPhone 的神经网络引擎上进行。但下载模型、检查更新、验证授权和发送使用信号仍会联网。',
        bullets: [
          'Mac：Apple Silicon，macOS 14.6 及以上；为 8 GB 机型提供低内存模式。',
          'Mac 价格：一次性 29 €，14 天试用无需信用卡。',
          'iPhone：免费，iOS 18.0 及以上。',
          'Windows 版称即将就绪，Android 版稍后推出。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速解答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 SpeakUp 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 SpeakUp？',
        anchor: 'what-is-speakup',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据与隐私',
        anchor: 'privacy',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUp 是 Mac 菜单栏应用兼 iPhone 键盘，用设备内的语音模型输入你说的话。',
          },
          {
            type: 'plain-terms',
            text: '在 Mac 上按快捷键、说话、再按一次，文字出现在光标处；在 iPhone 上点麦克风键。',
          },
        ],
        items: [
          '维护情况：Mac 版本说明更新到 2026 年 12 月 25 日。',
          '模型：Mac 用 Whisper，iPhone 用 Parakeet。',
          '语言：官网称 Mac 支持英语、德语、土耳其语等 30 多种其他语言，iPhone 支持九种欧洲语言。',
          '费用：闭源；Mac 版一次性购买，iPhone 版免费。',
          '运营者：德国柏林的个体经营者。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装或运行 SpeakUp，未评价准确率、速度和标点质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 SpeakUp 之前',
        content: '**用于保密工作前，请先看完联网项目清单。**',
        items: [
          '开头没有说明：据[隐私政策](https://getspeakup.app/privacy)，两个应用都会发送匿名使用信号，目前无法关闭。',
          '授权验证：激活时把密钥和 Mac 名称（常含你的名字）发到 SpeakUp 服务器，再转给支付商 Creem。',
          '注意：官网的语音演示会把音频发给 Cloudflare 转写，这与应用本身是分开的。',
          '替代方案：想要开源可看 [Handy](/zh/power-local-llm/handy-review)，GPL 许可的 Mac 应用可看 [VoiceInk](/zh/power-local-llm/voiceink-review)。',
          '本页补充：首页称从不传输任何数据，而隐私政策列出了上述连接。',
        ],
        note: '读取日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-speakup',
        title: '什么是 SpeakUp？',
        content: [
          '**SpeakUp 在本地进行语音识别，并把结果粘贴到 Mac 当前的输入框。** 版本说明提到可添加最多 500 个词的词表，用于人名和术语，仅保存在 Mac 上。',
          'iPhone 应用 SpeakUp Dictation 带有自己的麦克风键盘。开发者称它只转写，不改写你说的话。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        itemHeadings: true,
        content: [
          '**Mac 版从开发者官网下载，iPhone 版在 App Store 获取。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[getspeakup.app](https://getspeakup.app)',
          },
          {
            '项目': 'iPhone',
            '说明': '[App Store 上的 SpeakUp Dictation](https://apps.apple.com/app/speakup-dictation/id6761625487)，免费',
          },
          {
            '项目': 'Mac 价格',
            '说明': '一次性 29 €，无订阅；税费依地区而定',
          },
          {
            '项目': '试用',
            '说明': '14 天全功能，无需信用卡',
          },
          {
            '项目': '退款',
            '说明': '首页称提供 30 天退款保证',
          },
          {
            '项目': '隐私政策',
            '说明': '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'Mac 版以欧元结算。首页横幅仍写 1.0.28，版本说明比它更新。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          '**以下功能来自开发者页面和版本说明，均未经测试。**',
        ],
        items: [
          '**快捷键听写。** 按一次开始录音，再按一次插入文字；快捷键可改。',
          '**语言。** 宣称自动识别语言。',
          '**词表。** 自定义人名和术语写法，可用文本文件导入导出。',
          '**剪贴板。** 1.0.34 起，听写后仍保留之前复制的内容。',
          '**目标丢失。** 目标应用关闭时，文字留在剪贴板，不会贴到别处。',
          '**iPhone 键盘。** 带麦克风键的完整键盘；模型约 630 MB。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据与隐私',
        content: [
          '**据隐私政策，音频不离开设备，处理后即丢弃；Mac 应用不保存转写内容。**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Mac 应用的联网项目为：一次性模型下载（getspeakup.app，备用 Hugging Face）、可关闭的更新检查、授权验证和使用信号。iPhone 上的诊断日志保存当天听写的短片段；政策称这些内容从不外传。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Superwhisper](/zh/power-local-llm/superwhisper-review)',
            '平台': 'Mac、Windows、Linux、iOS、Android',
            '价格 / 许可': '免费增值 / 闭源',
            '主要区别': '本地与云端模型，平台更多',
          },
          {
            '应用': '[VoiceInk](/zh/power-local-llm/voiceink-review)',
            '平台': 'Mac',
            '价格 / 许可': '付费 / GPL-3.0',
            '主要区别': '按 GPL 提供源代码',
          },
          {
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '免费开源',
          },
        ],
        note: '均未与 SpeakUp 做过对比测试；价格请查看各自官网。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '试用结束后会怎样？',
            a: '开发者称购买授权前应用不再录音，设置会保留。',
          },
          {
            q: 'SpeakUp 会用 AI 改写文字吗？',
            a: '版本说明称词表只修正列出的词，没有任何 AI 改写。',
          },
          {
            q: '有 Windows 版吗？',
            a: '还没有，首页称即将就绪。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'SpeakUp 适合想要简单按键听写、音频留在本机且一次付费的 Apple Silicon 用户。代价是闭源、仅限 Mac 和 iPhone，以及无法关闭的使用信号。若不容许任何外连，请先用网络监控工具确认。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[SpeakUp 官网](https://getspeakup.app)：功能、价格和要求，2026 年 12 月 25 日读取。',
          '[隐私政策](https://getspeakup.app/privacy)：联网与数据，2026 年 12 月 25 日读取。',
          '[版本说明](https://getspeakup.app/releases/)：版本日期，2026 年 12 月 25 日读取。',
          '[iPhone 版介绍](https://getspeakup.app/ios/)：模型与语言，2026 年 12 月 25 日读取。',
          '[法律声明](https://getspeakup.app/impressum)：运营者地址，2026 年 12 月 25 日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Superwhisper 评测](/zh/power-local-llm/superwhisper-review)：使用本地与云端模型的听写。',
          '[VoiceInk 评测](/zh/power-local-llm/voiceink-review)：GPL 许可的 Mac 听写应用。',
          '[Handy 评测](/zh/power-local-llm/handy-review)：免费开源的桌面听写。',
          '[本地 AI 应用目录](/zh/directory)：本地 AI 工具总目录。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة SpeakUp: إملاء محلي لكن إشارات الاستخدام تعمل',
    seoTitle: 'مراجعة SpeakUp: إملاء محلي لكن إشارات الاستخدام تعمل',
    intro: 'SpeakUp تطبيق إملاء مغلق المصدر لأجهزة Mac بمعالجات Apple Silicon، مع لوحة مفاتيح مجانية لهاتف iPhone. يقول [المطوّر](https://getspeakup.app) إن الكلام يُحوَّل إلى نص على الجهاز بنماذج محلية. أحدث إصدار لنظام Mac هو 1.0.36 بتاريخ 25 ديسمبر 2026، وتطبيق iPhone بالإصدار 1.2.1 بتاريخ 12 أكتوبر 2026. تستند هذه المراجعة إلى الموقع الرسمي وسياسة الخصوصية وملاحظات الإصدارات وصفحة App Store التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'مراجعة SpeakUp: إملاء محلي على Mac ولوحة مجانية على iPhone، والسعر والمتطلبات واتصالات الشبكة وإشارات الاستخدام التي لا يمكن إيقافها.',
    twitterDescription: 'SpeakUp إملاء محلي على Mac وiPhone. تقول سياسة الخصوصية إن إشارات الاستخدام المجهولة لا يمكن إيقافها حاليًا.',
    audience: 'مستخدمو Mac وiPhone الراغبون في إملاء دون اتصال مع معرفة الاتصالات التي يجريها التطبيق رغم ذلك.',
    readTime: '4 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة SpeakUp',
    targetKeywords: [
      'مراجعة SpeakUp',
      'إملاء SpeakUp',
      'SpeakUp لنظام Mac',
      'إملاء دون إنترنت',
      'إملاء Whisper محلي',
      'لوحة SpeakUp لهاتف iPhone',
      'خصوصية SpeakUp',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUp تطبيق إملاء يحوّل كلامك إلى نص على جهاز Mac أو iPhone نفسه.** **التحويل دون اتصال لا يعني انعدام الاتصالات: تذكر سياسة الخصوصية اتصالات الترخيص والتحديث وتنزيل النموذج، وإشارات استخدام مجهولة لا يمكن إيقافها حاليًا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل SpeakUp دون إنترنت؟',
        answer: 'الإملاء نعم وفق المطوّر، إذ تجري المعالجة على معالج الرسوميات في Mac أو المحرك العصبي في iPhone. ويظل التطبيق يتصل لتنزيل النموذج والتحديث وفحص الترخيص وإرسال إشارات الاستخدام.',
        bullets: [
          'Mac: ‏macOS 14.6 فأحدث على Apple Silicon، مع وضع ذاكرة منخفضة لأجهزة 8 GB.',
          'سعر Mac: ‏29 € مرة واحدة، وتجربة 14 يومًا دون بطاقة.',
          'iPhone: مجاني، iOS 18.0 فأحدث.',
          'إصدار Windows وُصف بأنه شبه جاهز وAndroid بأنه قادم.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت SpeakUp',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو SpeakUp؟',
        anchor: 'what-is-speakup',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUp تطبيق في شريط قوائم Mac ولوحة مفاتيح على iPhone يكتب ما تقوله بنماذج صوتية محفوظة على الجهاز.',
          },
          {
            type: 'plain-terms',
            text: 'على Mac تضغط اختصارًا وتتكلم ثم تضغط ثانية فيظهر النص عند المؤشر، وعلى iPhone تلمس زر الميكروفون.',
          },
        ],
        items: [
          'الصيانة: تمتد ملاحظات إصدارات Mac حتى 25 ديسمبر 2026.',
          'النماذج: Whisper على Mac وParakeet على iPhone.',
          'اللغات: يذكر الموقع على Mac الإنجليزية والألمانية والتركية وأكثر من 30 غيرها، وتسع لغات أوروبية على iPhone.',
          'التكلفة: مغلق المصدر، شراء لمرة واحدة على Mac ومجاني على iPhone.',
          'المشغّل: منشأة فردية في برلين بألمانيا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق SpeakUp ولم تشغّله، ولا تقيّم الدقة أو السرعة أو علامات الترقيم.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت SpeakUp',
        content: '**اقرأ قائمة اتصالات الشبكة قبل الاعتماد على التطبيق في العمل السرّي.**',
        items: [
          'ما لا يُقال أولًا: يرسل التطبيقان إشارات استخدام مجهولة لا يمكن إيقافها حاليًا وفق [سياسة الخصوصية](https://getspeakup.app/privacy).',
          'الترخيص: يرسل التفعيل المفتاح واسم جهاز Mac، الذي يتضمن غالبًا اسمك الأول، إلى خادم SpeakUp ثم إلى مزوّد الدفع Creem.',
          'انتبه: العرض الصوتي التجريبي في الموقع يرسل الصوت إلى Cloudflare لتحويله، وهو منفصل عن التطبيقين.',
          'بدائل: [Handy](/ar/power-local-llm/handy-review) إن أردت المصدر المفتوح، و[VoiceInk](/ar/power-local-llm/voiceink-review) كتطبيق Mac برخصة GPL.',
          'ما تضيفه هذه الصفحة: تقول الصفحة الرئيسية إنه لا تُنقل أي بيانات، بينما تسرد السياسة الاتصالات أعلاه.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-speakup',
        title: 'ما هو SpeakUp؟',
        content: [
          '**يجري SpeakUp التعرف على الكلام محليًا ويلصق الناتج في حقل النص النشط على Mac.** تصف ملاحظات الإصدارات قائمة كلمات حتى 500 مدخلة للأسماء والمصطلحات تبقى على الجهاز.',
          'يضيف تطبيق iPhone، ‏SpeakUp Dictation، لوحة مفاتيح خاصة بزر ميكروفون. ويقول المطوّر إنه يحوّل الكلام دون إعادة صياغته.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُنزَّل إصدار Mac من موقع المطوّر، وتطبيق iPhone من App Store.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع',
            'التفاصيل': '[getspeakup.app](https://getspeakup.app)',
          },
          {
            'البند': 'iPhone',
            'التفاصيل': '[SpeakUp Dictation في App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) مجانًا',
          },
          {
            'البند': 'سعر Mac',
            'التفاصيل': '29 € مرة واحدة دون اشتراك، والضريبة حسب بلدك',
          },
          {
            'البند': 'التجربة',
            'التفاصيل': '14 يومًا بكامل الميزات دون بطاقة',
          },
          {
            'البند': 'الاسترداد',
            'التفاصيل': 'تعلن الصفحة الرئيسية ضمان استرداد خلال 30 يومًا',
          },
          {
            'البند': 'الخصوصية',
            'التفاصيل': '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'سعر Mac باليورو. لا تزال لافتة الصفحة الرئيسية تذكر 1.0.28، وملاحظات الإصدارات أحدث منها.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**هذه الوظائف من صفحات المطوّر وملاحظات الإصدارات، ولم يُختبر أي منها.**',
        ],
        items: [
          '**إملاء باختصار.** ضغطة للتسجيل وأخرى لإدراج النص، ويمكن تغيير الاختصار.',
          '**اللغات.** يُعلن عن كشف اللغة تلقائيًا.',
          '**قائمة كلمات.** كتابتك للأسماء والمصطلحات مع استيراد وتصدير نصي.',
          '**الحافظة.** منذ 1.0.34 يبقى ما نسخته قبل الإملاء.',
          '**هدف مفقود.** إن أُغلق التطبيق المقصود ينتظر النص في الحافظة بدل لصقه في مكان آخر.',
          '**لوحة iPhone.** لوحة كاملة بزر ميكروفون، والنموذج نحو 630 MB.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'البيانات والخصوصية',
        content: [
          '**وفق سياسة الخصوصية يبقى الصوت على الجهاز ويُتلف بعد المعالجة، ولا يحفظ تطبيق Mac نصوصًا.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يتصل تطبيق Mac لتنزيل النموذج مرة واحدة (getspeakup.app مع Hugging Face احتياطًا)، ولفحص تحديثات يمكن إيقافه، وللترخيص وإشارات الاستخدام. وعلى iPhone يحتفظ سجل تشخيص بمقاطع قصيرة من إملاء اليوم تقول السياسة إنها لا تُرسَل أبدًا. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Superwhisper](/ar/power-local-llm/superwhisper-review)',
            'المنصات': 'Mac وWindows وLinux وiOS وAndroid',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق',
            'الفرق الرئيسي': 'نماذج محلية وسحابية ومنصات أكثر',
          },
          {
            'التطبيق': '[VoiceInk](/ar/power-local-llm/voiceink-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مدفوع / GPL-3.0',
            'الفرق الرئيسي': 'المصدر متاح برخصة GPL',
          },
          {
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'مجاني ومفتوح المصدر',
          },
        ],
        note: 'لم يُختبر أي منها مقابل SpeakUp، فتحقق من الأسعار في مواقع المطوّرين.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ماذا يحدث بعد انتهاء التجربة؟',
            a: 'يقول المطوّر إن التطبيق يتوقف عن التسجيل حتى تشتري ترخيصًا، وتُحفظ إعداداتك.',
          },
          {
            q: 'هل يعيد SpeakUp صياغة نصي بالذكاء الاصطناعي؟',
            a: 'تقول ملاحظات الإصدارات إن القائمة تصحّح الكلمات المدرجة فقط ولا شيء يعيد الصياغة.',
          },
          {
            q: 'هل يوجد إصدار Windows؟',
            a: 'ليس بعد. تصفه الصفحة الرئيسية بأنه شبه جاهز.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب SpeakUp مستخدمي Apple Silicon الذين يريدون إملاءً بسيطًا يبقي الصوت على الجهاز مقابل دفعة واحدة. وفي المقابل مصدر مغلق، وMac وiPhone فقط، وإشارات استخدام لا تُوقَف. وإن كان منع أي اتصال خارجي شرطًا فتحقق بمراقب شبكة قبل الاعتماد عليه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الصفحة الرئيسية لـ SpeakUp](https://getspeakup.app): الميزات والسعر والمتطلبات، قُرئت في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://getspeakup.app/privacy): الاتصالات والبيانات، قُرئت في 25 ديسمبر 2026.',
          '[ملاحظات الإصدارات](https://getspeakup.app/releases/): تواريخ الإصدارات، قُرئت في 25 ديسمبر 2026.',
          '[SpeakUp لهاتف iPhone](https://getspeakup.app/ios/): النماذج واللغات، قُرئت في 25 ديسمبر 2026.',
          '[البيانات القانونية](https://getspeakup.app/impressum): عنوان المنشأة، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review): إملاء بنماذج محلية وسحابية.',
          '[مراجعة VoiceInk](/ar/power-local-llm/voiceink-review): تطبيق إملاء لنظام Mac برخصة GPL.',
          '[مراجعة Handy](/ar/power-local-llm/handy-review): إملاء مكتبي مجاني ومفتوح المصدر.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل للأدوات المحلية.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'SpeakUp 리뷰: 로컬 받아쓰기, 사용 신호는 못 끕니다',
    seoTitle: 'SpeakUp 리뷰: 로컬 받아쓰기, 사용 신호는 못 끕니다',
    intro: 'SpeakUp은 Apple Silicon Mac용 비공개 소스 받아쓰기 앱이며 무료 iPhone 키보드도 제공합니다. [개발자](https://getspeakup.app)에 따르면 음성은 기기 안의 로컬 모델로 받아씁니다. Mac 최신 버전은 2026년 12월 25일자 1.0.36, iPhone 앱은 2026년 10월 12일자 1.2.1입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 개인정보 처리방침, 릴리스 노트, App Store 정보를 바탕으로 하며, PromptQuorum은 SpeakUp을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'SpeakUp 리뷰: Mac의 로컬 Whisper 받아쓰기와 무료 iPhone 키보드. 가격, 요구 사항, 네트워크 연결, 끌 수 없는 익명 사용 신호를 정리합니다.',
    twitterDescription: 'SpeakUp은 Mac과 iPhone의 로컬 받아쓰기입니다. 익명 사용 신호는 현재 끌 수 없다고 명시돼 있습니다.',
    audience: '오프라인 받아쓰기를 원하지만 앱이 여전히 만드는 연결을 알아야 하는 Mac·iPhone 사용자.',
    readTime: '4분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'speakup 리뷰',
    targetKeywords: [
      'speakup 리뷰',
      'speakup 받아쓰기',
      'speakup mac',
      'mac 오프라인 받아쓰기',
      '로컬 whisper 받아쓰기',
      'speakup iphone 키보드',
      'speakup 개인정보',
    ],
    current_models_mentioned: [
      'Whisper',
      'Parakeet',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'iPhone',
    ],
    leadAnswerBlock: '**SpeakUp은 자신의 Mac이나 iPhone에서 음성을 텍스트로 바꾸는 받아쓰기 앱입니다.** **오프라인 받아쓰기가 연결이 없다는 뜻은 아닙니다. 개인정보 처리방침에는 라이선스, 업데이트, 모델 연결과 현재 끌 수 없는 익명 사용 신호가 나옵니다.**',
    quickAnswerTop: {
      ko: {
        question: 'SpeakUp은 인터넷 없이 작동하나요?',
        answer: '받아쓰기는 그렇다고 개발자는 밝힙니다. 처리는 Mac GPU나 iPhone Neural Engine에서 이뤄집니다. 다만 모델 다운로드, 업데이트 확인, 라이선스 확인, 사용 신호는 연결합니다.',
        bullets: [
          'Mac: Apple Silicon의 macOS 14.6 이상. 8 GB 기기용 저메모리 모드 제공.',
          'Mac 가격: 29 € 일회 결제, 카드 없이 14일 체험.',
          'iPhone: 무료, iOS 18.0 이상.',
          'Windows는 거의 준비, Android는 출시 예정으로 안내.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'SpeakUp 설치 전 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'SpeakUp란 무엇인가요?',
        anchor: 'what-is-speakup',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터와 개인정보',
        anchor: 'privacy',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpeakUp은 기기에 저장된 음성 모델로 말한 내용을 입력하는 Mac 메뉴 막대 앱이자 iPhone 키보드입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Mac에서는 단축키를 누르고 말한 뒤 다시 누르면 커서 위치에 글이 나타나고, iPhone에서는 마이크 키를 누릅니다.',
          },
        ],
        items: [
          '유지 관리: Mac 릴리스 노트는 2026년 12월 25일까지 있습니다.',
          '모델: Mac은 Whisper, iPhone은 Parakeet.',
          '언어: 사이트는 Mac에서 영어·독일어·터키어 외 30개 이상, iPhone에서 유럽어 9개를 안내합니다.',
          '비용: 비공개 소스. Mac은 일회 구매, iPhone은 무료.',
          '운영자: 독일 베를린의 개인 사업자.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 SpeakUp을 설치하거나 실행하지 않았으며 정확도, 속도, 문장 부호 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SpeakUp 설치 전 확인할 점',
        content: '**기밀 업무에 쓰기 전에 네트워크 연결 목록을 확인하세요.**',
        items: [
          '처음에 안 나오는 점: [개인정보 처리방침](https://getspeakup.app/privacy)에 따르면 두 앱은 익명 사용 신호를 보내며 현재 끌 수 없습니다.',
          '라이선스 확인: 활성화 때 키와 Mac 이름(대개 본인 이름 포함)이 SpeakUp 서버를 거쳐 결제사 Creem에 전달됩니다.',
          '주의: 웹사이트 음성 데모는 오디오를 Cloudflare로 보내 받아쓰며, 앱과는 별개입니다.',
          '대안: 오픈소스라면 [Handy](/ko/power-local-llm/handy-review), GPL Mac 앱은 [VoiceInk](/ko/power-local-llm/voiceink-review).',
          '이 페이지가 더하는 것: 첫 페이지는 데이터가 전혀 전송되지 않는다고 하지만 처리방침은 위 연결을 나열합니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-speakup',
        title: 'SpeakUp란 무엇인가요?',
        content: [
          '**SpeakUp은 음성 인식을 기기에서 수행하고 결과를 Mac의 활성 입력란에 붙여 넣습니다.** 릴리스 노트에는 이름과 전문 용어를 최대 500개까지 등록해 Mac에 보관하는 단어 목록이 나옵니다.',
          'iPhone 앱 SpeakUp Dictation은 마이크 키가 있는 자체 키보드를 추가합니다. 개발자는 말한 내용을 고쳐 쓰지 않고 받아쓴다고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**Mac 버전은 개발자 사이트에서, iPhone 앱은 App Store에서 받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[getspeakup.app](https://getspeakup.app)',
          },
          {
            '항목': 'iPhone',
            '내용': '[App Store의 SpeakUp Dictation](https://apps.apple.com/kr/app/speakup-dictation/id6761625487), 무료',
          },
          {
            '항목': 'Mac 가격',
            '내용': '29 € 일회 결제, 구독 없음. 세금은 지역별 상이',
          },
          {
            '항목': '체험',
            '내용': '14일 전체 기능, 신용카드 불필요',
          },
          {
            '항목': '환불',
            '내용': '첫 페이지에 30일 환불 보장 안내',
          },
          {
            '항목': '개인정보',
            '내용': '[getspeakup.app/privacy](https://getspeakup.app/privacy)',
          },
        ],
        note: 'Mac 가격은 유로로 청구됩니다. 첫 페이지 배너는 아직 1.0.28을 가리키지만 릴리스 노트가 더 최신입니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**다음은 개발자 페이지와 릴리스 노트의 설명이며 검증하지 않았습니다.**',
        ],
        items: [
          '**단축키 받아쓰기.** 한 번 눌러 녹음하고 다시 눌러 삽입하며 단축키를 바꿀 수 있습니다.',
          '**언어.** 자동 언어 감지를 내세웁니다.',
          '**단어 목록.** 이름과 용어의 표기를 등록하고 텍스트로 가져오고 내보냅니다.',
          '**클립보드.** 1.0.34부터 받아쓰기 전에 복사한 내용이 남습니다.',
          '**대상 앱이 없을 때.** 대상이 닫혔으면 다른 곳에 붙이지 않고 클립보드에 둡니다.',
          '**iPhone 키보드.** 마이크 키가 있는 전체 키보드. 모델은 약 630 MB.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터와 개인정보',
        content: [
          '**개인정보 처리방침에 따르면 오디오는 기기를 벗어나지 않고 처리 후 폐기되며, Mac 앱은 받아쓴 내용을 저장하지 않습니다.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Mac 앱은 최초 모델 다운로드(getspeakup.app, 대체 경로 Hugging Face), 끌 수 있는 업데이트 확인, 라이선스, 사용 신호를 위해 연결합니다. iPhone의 진단 로그에는 당일 받아쓰기의 짧은 발췌가 남으며, 정책에 따르면 전송되지 않습니다. PromptQuorum은 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Superwhisper](/ko/power-local-llm/superwhisper-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS, Android',
            '가격 / 라이선스': '부분 유료 / 비공개',
            '주요 차이': '로컬·클라우드 모델, 더 많은 플랫폼',
          },
          {
            '앱': '[VoiceInk](/ko/power-local-llm/voiceink-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '유료 / GPL-3.0',
            '주요 차이': 'GPL 소스 제공',
          },
          {
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '무료 오픈소스',
          },
        ],
        note: '어느 것도 SpeakUp과 비교 테스트하지 않았습니다. 최신 가격은 각 사이트에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '체험이 끝나면 어떻게 되나요?',
            a: '개발자에 따르면 라이선스를 사기 전까지 녹음이 멈추며 설정은 유지됩니다.',
          },
          {
            q: 'AI로 문장을 고쳐 쓰나요?',
            a: '릴리스 노트는 단어 목록이 등록한 단어만 고치고 AI 재작성은 없다고 밝힙니다.',
          },
          {
            q: 'Windows 버전이 있나요?',
            a: '아직 없으며 첫 페이지는 거의 준비됐다고 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'SpeakUp은 오디오를 기기에 두는 간단한 받아쓰기를 일회 결제로 원하는 Apple Silicon 사용자에게 맞습니다. 대신 비공개 소스이고 Mac과 iPhone만 지원하며 사용 신호를 끌 수 없습니다. 외부 연결이 전혀 없어야 한다면 네트워크 모니터로 확인한 뒤 사용하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SpeakUp 첫 페이지](https://getspeakup.app): 기능, 가격, 요구 사항. 2026년 12월 25일 확인.',
          '[개인정보 처리방침](https://getspeakup.app/privacy): 연결과 데이터. 2026년 12월 25일 확인.',
          '[릴리스 노트](https://getspeakup.app/releases/): 버전 날짜. 2026년 12월 25일 확인.',
          '[iPhone용 SpeakUp](https://getspeakup.app/ios/): 모델과 언어. 2026년 12월 25일 확인.',
          '[법적 고지](https://getspeakup.app/impressum): 운영자 주소. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review): 로컬·클라우드 모델 받아쓰기.',
          '[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review): GPL Mac 받아쓰기 앱.',
          '[Handy 리뷰](/ko/power-local-llm/handy-review): 무료 오픈소스 데스크톱 받아쓰기.',
          '[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
