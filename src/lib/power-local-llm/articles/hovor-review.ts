// Hovor Review: dictation for Mac and iPhone with optional on-device speech models
// Slug: hovor-review
// Companion to: superwhisper-review, voiceink-review, handy-review
// Sources (all read 2026-12-25, no hands-on testing): hovor.app (home, mac-dictation-offline, iphone-voice-keyboard, privacy, terms,
// support, two model articles) and the App Store listing id6760344624 on the US, DE, FR, ES, BR, JP and KR storefronts.
// Website prices are billed in USD (fallback note in de/fr/es/ja/pt/ko); App Store prices are quoted per storefront. No founder badge.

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
    originalSource: "https://hovor.app/",
    nugget: {
      angle: "Cloud Text Cleanup",
      fact: "With an on-device speech model, audio stays on the device, but the transcribed text is still sent to Hovor and Anthropic or OpenAI for clean-up unless formatting is turned off, an on-device formatting model is used or your own API key is set.",
      sourceUrl: "https://hovor.app/privacy",
      readDate: "2026-12-25",
    },
    title: "Hovor Review: On-Device Speech, Cloud Text Cleanup",
    seoTitle: "Hovor Review: On-Device Speech, Cloud Text Cleanup",
    intro: "Hovor is a dictation app for Mac and iPhone, with a Windows beta, that types what you say into other apps. It can transcribe with speech models on your device, or in the cloud by default. This review is based on the [official website](https://hovor.app/), the privacy policy and the App Store listing, checked on 25 December 2026; PromptQuorum has not installed or tested Hovor.",
    metaDescription: "Hovor review: Mac and iPhone dictation. On-device audio stays local; text cleanup uses the cloud unless off. US App Store prices were higher when checked.",
    twitterDescription: "Hovor review: what stays on your device, what still goes to a server, and why the App Store price differs from the website.",
    audience: "Mac and iPhone users who want local AI dictation and need to know which data still leaves the device, what it costs and what it requires.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Hovor review",
    targetKeywords: [
      "hovor review",
      "hovor dictation app",
      "hovor offline mac",
      "on-device dictation iphone",
      "hovor price",
      "hovor privacy",
      "ukrainian dictation app mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**Hovor can turn your speech into text on your own Mac or iPhone, but the text cleanup step still uses the cloud by default.** **The privacy policy says the transcript goes to Hovor and to Anthropic or OpenAI unless you turn formatting off, use an on-device formatter or add your own key.**",
    quickAnswerTop: {
      en: {
        question: "Is Hovor really offline?",
        answer: "Only in part. After you download and activate a model, speech recognition can run on the device. You still need a Hovor account, and cloud transcription is the default until you change it.",
        bullets: [
          "iOS version 2.6.18, dated 16 December 2026.",
          "Free plan: 2,000 words a week, shared by cloud and on-device use.",
          "If a model is missing or still loading, the recording goes to the cloud.",
          "US App Store prices were higher than on hovor.app when checked.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install",
        anchor: "before-you-install",
      },
      {
        label: "What Is Hovor?",
        anchor: "what-is",
      },
      {
        label: "Get It and Price",
        anchor: "get-it",
      },
      {
        label: "Requirements",
        anchor: "requirements",
      },
      {
        label: "Features the Sources Describe",
        anchor: "key-features",
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy",
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use",
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovor is a closed-source dictation app that uses cloud transcription by default and offers downloadable Parakeet and Whisper models for Apple devices.",
          },
          {
            type: "plain-terms",
            text: "You press a shortcut or switch keyboards, speak, and the text appears in the app you are using.",
          },
        ],
        items: [
          "Maintenance: the App Store shows 2.6.18 on 16 December 2026, so no stale-project warning applies.",
          "Platforms: Mac, iPhone and iPad; Windows is a beta.",
          "Engine: on-device models are optional downloads.",
          "Price: free tier, Pro subscription or one-time unlocks.",
          "Maker: the pages say \"Made in Ukraine\" and credit Kyrylo.",
        ],
        callouts: [
          {
            type: "note",
            text: "This review relies on the developer's pages and Apple's listing. PromptQuorum has not installed Hovor or inspected its network traffic.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Text cleanup:** formatting is on the server unless you change it, per the [privacy policy](https://hovor.app/privacy).",
          "**Fallback:** a model that is not installed or cannot run means [cloud processing](https://hovor.app/articles/offline-dictation-parakeet).",
          "**Account:** you sign in before you can dictate, including on-device.",
          "**Permissions:** the Mac shortcut needs Accessibility access; the iPhone keyboard needs Full Access.",
          "**Price:** compare the [App Store](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624) with the website before buying.",
        ],
      },
      overview: {
        id: "what-is",
        title: "What Is Hovor?",
        content: [
          "**Hovor is a voice keyboard and Mac dictation app that records your speech, transcribes it and pastes the result into the active app.** It adds punctuation and tone options, keeps a custom dictionary and snippets, and can translate as you dictate.",
          "The developer highlights Ukrainian as the first language it tunes for and lists English, German, French, Spanish, Polish and others.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It and Price",
        content: [
          "**You can download a Mac installer from [hovor.app](https://hovor.app/) or install the iPhone app from the App Store.**",
        ],
        columns: [
          "Option",
          "Details",
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            Details: "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            Option: "iPhone / iPad",
            Details: "[App Store](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624), iOS 18 or later",
          },
          {
            Option: "Windows",
            Details: "Beta, 64-bit, from [hovor.app](https://hovor.app/)",
          },
          {
            Option: "Website prices",
            Details: "Pro $4.99 a month or $33.99 a year; Local $19.99; BYOK $9.99; bundle $26.99",
          },
          {
            Option: "US App Store prices",
            Details: "Pro $11.99 a month or $89.99 a year; Local $49.99; BYOK $24.99; bundle $69.99",
          },
          {
            Option: "Privacy policy",
            Details: "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            Option: "Website",
            Details: "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "Both price rows were read on 25 December 2026 and may change. The one-time unlocks exclude cloud dictation. The [terms](https://hovor.app/terms) say web payments are processed by Monobank in Ukrainian hryvnia.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**On-device recognition needs a recent Apple device and a downloaded model.**",
        ],
        columns: [
          "Item",
          "What the sources say",
        ],
        rows: [
          {
            Item: "Mac",
            "What the sources say": "Apple Silicon, macOS 15 or later",
          },
          {
            Item: "Intel Mac",
            "What the sources say": "Legacy download, no longer updated",
          },
          {
            Item: "iPhone or iPad",
            "What the sources say": "iOS 18 or later",
          },
          {
            Item: "Parakeet on iPhone",
            "What the sources say": "4 GB of RAM or more",
          },
          {
            Item: "Whisper on iPhone",
            "What the sources say": "6 GB of RAM or more",
          },
          {
            Item: "Windows on-device",
            "What the sources say": "CPU with AVX2; beta",
          },
        ],
        note: "Downloading a model does not switch to it: you also press Activate, and a workflow keeps its own model setting.",
      },
      features: {
        id: "key-features",
        title: "Features the Sources Describe",
        content: [
          "**These features come from the developer's pages; none has been tested.**",
        ],
        items: [
          "**Models.** Parakeet covers 25 European languages; Whisper covers further languages.",
          "**Own key.** You can use an OpenAI, Anthropic or custom endpoint such as Ollama, LM Studio or vLLM.",
          "**Meetings.** Local Unlock or Pro adds meeting recording with speaker labels.",
          "**Hands-free.** Dictation can stop by itself when you pause.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**In cloud mode, audio goes to Hovor's server, and the policy says it is kept in memory only; OpenAI or Deepgram may transcribe it.** With an on-device model the audio stays on your device.",
          "The policy says Hovor stores account email, a synced dictionary and snippets, usage metadata, a device identifier and a country derived from your IP address. It names OVH in Poland as host.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the developer's declarations, not audit results. The App Store privacy label is also self-declared and not verified by Apple.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Ukrainian speakers** and multilingual writers who want a tool tuned for that language.",
          "**Mac and iPhone users** willing to download a model and set formatting off or on-device.",
          "**People who want one-time unlocks** instead of a subscription.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**Accuracy and speed.** The developer's own claims are not tested here.",
          "**Offline use of a signed-in app.** How long it works without contacting the server is not stated.",
          "**Current Mac and Windows versions.** The pages name minimum versions for some models, not the latest release.",
          "**Free on-device use.** The home page says on-device dictation requires Pro or Local Unlock; the Mac page says the free 2,000 words cover it too.",
          "**Price gap.** The pages do not explain why store and website prices differ.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference",
        ],
        rows: [
          {
            App: "[Superwhisper](/power-local-llm/superwhisper-review)",
            Platforms: "Mac, Windows, Linux, iOS, Android",
            "Price / license": "Freemium / proprietary",
            "Key difference": "Wider platform list, on-device and cloud models",
          },
          {
            App: "[VoiceInk](/power-local-llm/voiceink-review)",
            Platforms: "Mac",
            "Price / license": "Paid / GPL-3.0 source",
            "Key difference": "One-time price with open source",
          },
          {
            App: "[Handy](/power-local-llm/handy-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Open source with local recognition",
          },
        ],
        note: "Check current price and platform support on each app's own page; none was tested against Hovor.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I keep my transcripts from going to a server?",
            a: "Set the workflow to no tone and no translation for a raw transcript, or use on-device formatting on an iPhone with Apple Intelligence (iOS 26 or later, 8 GB of RAM).",
          },
          {
            q: "Does the Hovor iPhone keyboard need Full Access?",
            a: "Yes. The developer says the keyboard requires it, and the Hovor app does the transcription.",
          },
          {
            q: "Does Hovor run on an Intel Mac?",
            a: "Only as a legacy download that no longer gets updates.",
          },
          {
            q: "Where do I ask for help or a data export?",
            a: "The developer lists support@hovor.app, with a reply expected within 48 hours.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Hovor is a current dictation app with a real on-device option and a clearly written privacy policy. Its defaults lean on the cloud, so set the model and formatting yourself if audio and text should stay local, and compare store and web prices first. We have not tested it.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Hovor home page](https://hovor.app/), [Mac](https://hovor.app/mac-dictation-offline) and [iPhone](https://hovor.app/iphone-voice-keyboard) pages, checked 25 December 2026.",
          "[Privacy policy](https://hovor.app/privacy) and [terms](https://hovor.app/terms), checked 25 December 2026.",
          "[On-device Parakeet](https://hovor.app/articles/offline-dictation-parakeet) and [model choice](https://hovor.app/articles/choose-on-device-speech-model) articles, checked 25 December 2026.",
          "[App Store listing](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624) and [support page](https://hovor.app/support), checked 25 December 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Superwhisper Review](/power-local-llm/superwhisper-review): dictation across desktop and mobile.",
          "[VoiceInk Review](/power-local-llm/voiceink-review): Mac dictation with a one-time price.",
          "[Handy Review](/power-local-llm/handy-review): free open-source dictation.",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Hovor Review: On-Device Speech, Cloud Text Cleanup",
      description: "Hovor review: Mac and iPhone dictation. On-device audio stays local; text cleanup uses the cloud unless off. US App Store prices were higher when checked.",
      url: "https://www.promptquorum.com/power-local-llm/hovor-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Mac and iPhone users comparing local AI dictation apps",
      },
      about: [
        {
          "@type": "Thing",
          name: "Hovor",
        },
        {
          "@type": "Thing",
          name: "Dictation",
        },
        {
          "@type": "Thing",
          name: "Speech-to-text",
        },
        {
          "@type": "Thing",
          name: "Local AI",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hovor-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Hovor Review",
          item: "https://www.promptquorum.com/power-local-llm/hovor-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Hovor: Sprache lokal, Textbereinigung in der Cloud",
    seoTitle: "Hovor: Sprache lokal, Textbereinigung in der Cloud",
    intro: "Hovor ist eine Diktier-App für Mac und iPhone, unter Windows als Beta, die Gesprochenes in andere Apps schreibt. Die Erkennung läuft standardmäßig in der Cloud oder mit Sprachmodellen auf dem Gerät. Diese Rezension stützt sich auf die [offizielle Website](https://hovor.app/), die Datenschutzerklärung und den App-Store-Eintrag, geprüft am 25. Dezember 2026; PromptQuorum hat Hovor weder installiert noch getestet.",
    metaDescription: "Hovor im Check: Diktieren auf Mac und iPhone. Audio bleibt lokal, die Textbereinigung läuft aber ohne Umstellung in der Cloud. Preise und Anforderungen.",
    twitterDescription: "Hovor im Check: was auf dem Gerät bleibt, was trotzdem zum Server geht und warum der App-Store-Preis von der Website abweicht.",
    audience: "Mac- und iPhone-Nutzer, die mit lokaler KI diktieren möchten und wissen wollen, welche Daten das Gerät verlassen, was es kostet und was nötig ist.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Hovor Rezension",
    targetKeywords: [
      "hovor test",
      "hovor diktier app",
      "hovor offline mac",
      "diktieren auf dem iphone ohne internet",
      "hovor preis",
      "hovor datenschutz",
      "ukrainisch diktieren mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**Hovor kann Sprache auf Ihrem Mac oder iPhone in Text umwandeln, die Textbereinigung nutzt aber standardmäßig die Cloud.** **Laut Datenschutzerklärung geht das Transkript an Hovor sowie an Anthropic oder OpenAI, sofern Sie die Formatierung nicht abschalten, auf dem Gerät formatieren oder einen eigenen Schlüssel hinterlegen.**",
    quickAnswerTop: {
      de: {
        question: "Ist Hovor wirklich offline?",
        answer: "Nur teilweise. Nach Download und Aktivierung eines Modells kann die Spracherkennung auf dem Gerät laufen. Ein Hovor-Konto brauchen Sie weiterhin, und voreingestellt ist die Cloud-Erkennung.",
        bullets: [
          "iOS-Version 2.6.18 vom 16. Dezember 2026.",
          "Gratisstufe: 2.000 Wörter pro Woche, gemeinsam für Cloud und Gerät.",
          "Fehlt ein Modell oder lädt es noch, geht die Aufnahme in die Cloud.",
          "Beim Prüfen lagen die Preise im US-App-Store über denen auf hovor.app.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install",
      },
      {
        label: "Was ist Hovor?",
        anchor: "what-is",
      },
      {
        label: "Bezug und Preis",
        anchor: "get-it",
      },
      {
        label: "Anforderungen",
        anchor: "requirements",
      },
      {
        label: "Funktionen laut den Quellen",
        anchor: "key-features",
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy",
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use",
      },
      {
        label: "Was wir nicht überprüfen konnten",
        anchor: "who-should-not-use",
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovor ist eine Diktier-App mit geschlossenem Quellcode, die standardmäßig in der Cloud erkennt und für Apple-Geräte Parakeet- und Whisper-Modelle zum Download anbietet.",
          },
          {
            type: "plain-terms",
            text: "Sie drücken eine Tastenkombination oder wechseln die Tastatur, sprechen, und der Text erscheint in der genutzten App.",
          },
        ],
        items: [
          "Pflege: Der App Store zeigt 2.6.18 vom 16. Dezember 2026; eine Warnung wegen veralteten Projekts entfällt.",
          "Plattformen: Mac, iPhone und iPad; Windows als Beta.",
          "Engine: Modelle auf dem Gerät sind optionale Downloads.",
          "Preis: Gratisstufe, Pro-Abo oder Einmal-Freischaltungen.",
          "Hersteller: Die Seiten nennen „Made in Ukraine“ und Kyrylo.",
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf den Seiten des Entwicklers und dem Apple-Eintrag. PromptQuorum hat Hovor nicht installiert und den Netzwerkverkehr nicht untersucht.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Textbereinigung:** Laut [Datenschutzerklärung](https://hovor.app/privacy) läuft die Formatierung ohne Umstellung auf dem Server.",
          "**Rückfall:** Ist ein Modell nicht installiert oder nicht lauffähig, wird [in der Cloud verarbeitet](https://hovor.app/articles/offline-dictation-parakeet).",
          "**Konto:** Vor dem Diktieren, auch auf dem Gerät, melden Sie sich an.",
          "**Berechtigungen:** Die Mac-Tastenkombination braucht Zugriff auf die Bedienungshilfen, die iPhone-Tastatur „Vollzugriff“.",
          "**Preis:** Vergleichen Sie [App Store](https://apps.apple.com/de/app/id6760344624) und Website vor dem Kauf.",
        ],
      },
      overview: {
        id: "what-is",
        title: "Was ist Hovor?",
        content: [
          "**Hovor ist eine Sprachtastatur und Mac-Diktier-App, die Sprache aufnimmt, transkribiert und in die aktive App einfügt.** Sie ergänzt Satzzeichen und Tonlagen, führt ein eigenes Wörterbuch samt Textbausteinen und kann beim Diktieren übersetzen.",
          "Der Entwickler hebt Ukrainisch als zuerst optimierte Sprache hervor und nennt Englisch, Deutsch, Französisch, Spanisch, Polnisch und weitere.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Preis",
        content: [
          "**Den Mac-Installer gibt es auf [hovor.app](https://hovor.app/), die iPhone-App im App Store.**",
        ],
        columns: [
          "Option",
          "Angaben",
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            Angaben: "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            Option: "iPhone / iPad",
            Angaben: "[App Store](https://apps.apple.com/de/app/id6760344624), ab iOS 18",
          },
          {
            Option: "Windows",
            Angaben: "Beta, 64 Bit, über [hovor.app](https://hovor.app/)",
          },
          {
            Option: "Preise Website",
            Angaben: "Pro $4.99 im Monat oder $33.99 im Jahr; Local $19.99; BYOK $9.99; Paket $26.99",
          },
          {
            Option: "Preise deutscher App Store",
            Angaben: "Pro 10,49 € im Monat oder 80,99 € im Jahr; Local 48,49 €; BYOK 23,99 €; Paket 63,99 €",
          },
          {
            Option: "Datenschutzerklärung",
            Angaben: "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            Option: "Website",
            Angaben: "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "Beide Preiszeilen wurden am 25. Dezember 2026 gelesen und können sich ändern. Einmal-Freischaltungen enthalten kein Cloud-Diktat. Laut [Bedingungen](https://hovor.app/terms) wickelt Monobank Webzahlungen in ukrainischer Hrywnja ab. Preise in US-Dollar; die Preise in Deutschland können abweichen.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Erkennung auf dem Gerät braucht ein neueres Apple-Gerät und ein geladenes Modell.**",
        ],
        columns: [
          "Punkt",
          "Laut den Quellen",
        ],
        rows: [
          {
            Punkt: "Mac",
            "Laut den Quellen": "Apple Silicon, macOS 15 oder neuer",
          },
          {
            Punkt: "Intel-Mac",
            "Laut den Quellen": "Alter Download ohne Updates",
          },
          {
            Punkt: "iPhone oder iPad",
            "Laut den Quellen": "iOS 18 oder neuer",
          },
          {
            Punkt: "Parakeet auf dem iPhone",
            "Laut den Quellen": "Ab 4 GB RAM",
          },
          {
            Punkt: "Whisper auf dem iPhone",
            "Laut den Quellen": "Ab 6 GB RAM",
          },
          {
            Punkt: "Windows auf dem Gerät",
            "Laut den Quellen": "CPU mit AVX2; Beta",
          },
        ],
        note: "Ein geladenes Modell ist noch nicht aktiv: Sie tippen zusätzlich auf „Activate“, und ein Workflow behält seine eigene Modelleinstellung.",
      },
      features: {
        id: "key-features",
        title: "Funktionen laut den Quellen",
        content: [
          "**Diese Funktionen stammen von den Seiten des Entwicklers; keine wurde getestet.**",
        ],
        items: [
          "**Modelle.** Parakeet deckt 25 europäische Sprachen ab, Whisper weitere.",
          "**Eigener Schlüssel.** Möglich sind OpenAI, Anthropic oder eigene Endpunkte wie Ollama, LM Studio oder vLLM.",
          "**Meetings.** Mit Local Unlock oder Pro gibt es Aufzeichnungen mit Sprechertrennung.",
          "**Freihändig.** Das Diktat kann in Sprechpausen von selbst stoppen.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Im Cloud-Modus geht das Audio an den Hovor-Server und bleibt laut Richtlinie nur im Arbeitsspeicher; OpenAI oder Deepgram können es transkribieren.** Mit Modell auf dem Gerät bleibt das Audio dort.",
          "Laut Richtlinie speichert Hovor E-Mail-Adresse, synchronisiertes Wörterbuch und Textbausteine, Nutzungsmetadaten, eine Gerätekennung und das aus der IP abgeleitete Land. Als Hoster nennt sie OVH in Polen.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Entwicklers, keine Prüfergebnisse. Auch das Datenschutzlabel im App Store ist eine Selbstauskunft, die Apple nicht geprüft hat.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Ukrainisch Sprechende** und mehrsprachig Schreibende.",
          "**Mac- und iPhone-Nutzer,** die ein Modell laden und die Formatierung abschalten oder lokal nutzen.",
          "**Wer Einmal-Freischaltungen** einem Abo vorzieht.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht überprüfen konnten",
        items: [
          "**Genauigkeit und Tempo.** Angaben des Entwicklers, hier nicht getestet.",
          "**Offline-Nutzung mit Konto.** Wie lange die App ohne Serverkontakt läuft, ist nicht angegeben.",
          "**Aktuelle Mac- und Windows-Version.** Die Seiten nennen Mindestversionen für einzelne Modelle, nicht den neuesten Stand.",
          "**Gratis auf dem Gerät.** Die Startseite verlangt dafür Pro oder Local Unlock; laut Mac-Seite zählen die 2.000 Gratiswörter auch dort.",
          "**Preisabstand.** Warum Store- und Webpreise abweichen, wird nicht erklärt.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied",
        ],
        rows: [
          {
            App: "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            Plattformen: "Mac, Windows, Linux, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wesentlicher Unterschied": "Mehr Plattformen, lokale und Cloud-Modelle",
          },
          {
            App: "[VoiceInk](/de/power-local-llm/voiceink-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Kostenpflichtig / GPL-3.0-Quellcode",
            "Wesentlicher Unterschied": "Einmalpreis mit offenem Quellcode",
          },
          {
            App: "[Handy](/de/power-local-llm/handy-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Open Source mit lokaler Erkennung",
          },
        ],
        note: "Prüfen Sie Preis und Plattformen auf der Seite der jeweiligen App; keine wurde gegen Hovor getestet.",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Kann ich verhindern, dass Transkripte an einen Server gehen?",
            a: "Stellen Sie den Workflow auf keine Tonlage und keine Übersetzung für ein Rohtranskript, oder formatieren Sie auf einem iPhone mit Apple Intelligence (ab iOS 26, 8 GB RAM) lokal.",
          },
          {
            q: "Braucht die iPhone-Tastatur Vollzugriff?",
            a: "Ja. Laut Entwickler ist er nötig, die Transkription übernimmt die Hovor-App.",
          },
          {
            q: "Läuft Hovor auf einem Intel-Mac?",
            a: "Nur als alter Download ohne weitere Updates.",
          },
          {
            q: "Wo erhalte ich Hilfe oder einen Datenexport?",
            a: "Der Entwickler nennt support@hovor.app mit Antwort binnen 48 Stunden.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Hovor ist eine aktuelle Diktier-App mit echter Option auf dem Gerät und klar formulierter Datenschutzerklärung. Die Voreinstellungen setzen auf die Cloud; stellen Sie Modell und Formatierung selbst ein, wenn Audio und Text lokal bleiben sollen, und vergleichen Sie vorher Store- und Webpreise. Getestet haben wir sie nicht.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Startseite](https://hovor.app/), [Mac](https://hovor.app/mac-dictation-offline)- und [iPhone](https://hovor.app/iphone-voice-keyboard)-Seite von Hovor, geprüft am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://hovor.app/privacy) und [Bedingungen](https://hovor.app/terms), geprüft am 25. Dezember 2026.",
          "Artikel zu [Parakeet auf dem Gerät](https://hovor.app/articles/offline-dictation-parakeet) und zur [Modellwahl](https://hovor.app/articles/choose-on-device-speech-model), geprüft am 25. Dezember 2026.",
          "[App-Store-Eintrag](https://apps.apple.com/de/app/id6760344624) und [Support-Seite](https://hovor.app/support), geprüft am 25. Dezember 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Superwhisper Rezension](/de/power-local-llm/superwhisper-review): Diktat auf Desktop und Mobilgeräten.",
          "[VoiceInk Rezension](/de/power-local-llm/voiceink-review): Mac-Diktat mit Einmalpreis.",
          "[Handy Rezension](/de/power-local-llm/handy-review): freies Open-Source-Diktat.",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Hovor : voix en local, mise en forme dans le cloud",
    seoTitle: "Hovor : voix en local, mise en forme dans le cloud",
    intro: "Hovor est une application de dictée pour Mac et iPhone, avec une bêta Windows, qui écrit vos paroles dans d'autres applications. La reconnaissance se fait par défaut dans le cloud, ou avec des modèles sur l'appareil. Cet avis s'appuie sur le [site officiel](https://hovor.app/), la politique de confidentialité et la fiche App Store, consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Hovor.",
    metaDescription: "Avis Hovor : dictée sur Mac et iPhone. L'audio reste local, mais la mise en forme du texte passe par le cloud sauf réglage. Prix et prérequis.",
    twitterDescription: "Avis Hovor : ce qui reste sur l'appareil, ce qui part quand même vers un serveur et pourquoi le prix de l'App Store diffère du site.",
    audience: "Les utilisateurs Mac et iPhone qui veulent dicter avec une IA locale et savoir quelles données quittent l'appareil, ce que cela coûte et ce qu'il faut.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Hovor",
    targetKeywords: [
      "avis hovor",
      "hovor application de dictée",
      "hovor hors ligne mac",
      "dictée iphone sans internet",
      "prix hovor",
      "confidentialité hovor",
      "dictée ukrainienne mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**Hovor peut transcrire votre voix sur votre Mac ou iPhone, mais la mise en forme du texte passe par défaut par le cloud.** **Selon la politique de confidentialité, la transcription est envoyée à Hovor et à Anthropic ou OpenAI, sauf si vous désactivez la mise en forme, formatez sur l'appareil ou ajoutez votre propre clé.**",
    quickAnswerTop: {
      fr: {
        question: "Hovor fonctionne-t-il vraiment hors ligne ?",
        answer: "En partie seulement. Après téléchargement et activation d'un modèle, la reconnaissance peut s'exécuter sur l'appareil. Un compte Hovor reste nécessaire et le cloud est le réglage par défaut.",
        bullets: [
          "Version iOS 2.6.18 du 16 décembre 2026.",
          "Offre gratuite : 2 000 mots par semaine, cloud et appareil confondus.",
          "Si un modèle manque ou se charge encore, l'enregistrement part dans le cloud.",
          "Lors de la consultation, les prix de l'App Store américain dépassaient ceux de hovor.app.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d'installer",
        anchor: "before-you-install",
      },
      {
        label: "Qu'est-ce que Hovor ?",
        anchor: "what-is",
      },
      {
        label: "Obtenir et prix",
        anchor: "get-it",
      },
      {
        label: "Prérequis",
        anchor: "requirements",
      },
      {
        label: "Fonctions décrites par les sources",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "Pour qui",
        anchor: "who-should-use",
      },
      {
        label: "Ce que nous n'avons pas pu vérifier",
        anchor: "who-should-not-use",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "À lire aussi",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovor est une application de dictée à code fermé qui transcrit par défaut dans le cloud et propose des modèles Parakeet et Whisper à télécharger sur les appareils Apple.",
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci ou changez de clavier, vous parlez, et le texte apparaît dans l'application en cours.",
          },
        ],
        items: [
          "Maintenance : l'App Store affiche la 2.6.18 du 16 décembre 2026 ; aucun avertissement de projet délaissé.",
          "Plateformes : Mac, iPhone et iPad ; Windows en bêta.",
          "Moteur : modèles sur l'appareil en téléchargement facultatif.",
          "Prix : offre gratuite, abonnement Pro ou déblocages uniques.",
          "Éditeur : les pages indiquent « Made in Ukraine » et créditent Kyrylo.",
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur les pages du développeur et la fiche Apple. PromptQuorum n'a pas installé Hovor ni examiné son trafic réseau.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer",
        items: [
          "**Mise en forme :** sauf réglage, elle se fait sur le serveur, selon la [politique de confidentialité](https://hovor.app/privacy).",
          "**Repli :** un modèle absent ou inutilisable entraîne un [traitement dans le cloud](https://hovor.app/articles/offline-dictation-parakeet).",
          "**Compte :** il faut se connecter avant de dicter, même sur l'appareil.",
          "**Autorisations :** le raccourci Mac exige l'accès Accessibilité, le clavier iPhone l'accès complet.",
          "**Prix :** comparez l'[App Store](https://apps.apple.com/fr/app/id6760344624) et le site avant d'acheter.",
        ],
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que Hovor ?",
        content: [
          "**Hovor est un clavier vocal et une application de dictée Mac qui enregistre la voix, la transcrit et colle le résultat dans l'application active.** Elle ajoute la ponctuation et des tons, gère un dictionnaire et des extraits, et peut traduire pendant la dictée.",
          "Le développeur met en avant l'ukrainien, première langue qu'il optimise, et cite l'anglais, l'allemand, le français, l'espagnol, le polonais et d'autres.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Obtenir et prix",
        content: [
          "**L'installeur Mac se télécharge sur [hovor.app](https://hovor.app/), l'application iPhone sur l'App Store.**",
        ],
        columns: [
          "Option",
          "Détails",
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            Détails: "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            Option: "iPhone / iPad",
            Détails: "[App Store](https://apps.apple.com/fr/app/id6760344624), iOS 18 ou ultérieur",
          },
          {
            Option: "Windows",
            Détails: "Bêta 64 bits, via [hovor.app](https://hovor.app/)",
          },
          {
            Option: "Prix du site",
            Détails: "Pro $4.99 par mois ou $33.99 par an ; Local $19.99 ; BYOK $9.99 ; pack $26.99",
          },
          {
            Option: "Prix de l'App Store français",
            Détails: "Pro 10,49 € par mois ou 81,99 € par an ; Local 49,49 € ; BYOK 24,49 € ; pack 65,99 €",
          },
          {
            Option: "Politique de confidentialité",
            Détails: "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            Option: "Site web",
            Détails: "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "Les deux lignes de prix ont été relevées le 25 décembre 2026 et peuvent changer. Les déblocages uniques n'incluent pas la dictée cloud. Selon les [conditions](https://hovor.app/terms), Monobank traite les paiements web en hryvnias ukrainiennes. Prix en dollars US ; les prix en France peuvent varier.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**La reconnaissance sur l'appareil demande un appareil Apple récent et un modèle téléchargé.**",
        ],
        columns: [
          "Élément",
          "Ce que disent les sources",
        ],
        rows: [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Apple Silicon, macOS 15 ou ultérieur",
          },
          {
            "Élément": "Mac Intel",
            "Ce que disent les sources": "Ancienne version sans mises à jour",
          },
          {
            "Élément": "iPhone ou iPad",
            "Ce que disent les sources": "iOS 18 ou ultérieur",
          },
          {
            "Élément": "Parakeet sur iPhone",
            "Ce que disent les sources": "4 Go de RAM ou plus",
          },
          {
            "Élément": "Whisper sur iPhone",
            "Ce que disent les sources": "6 Go de RAM ou plus",
          },
          {
            "Élément": "Windows sur l'appareil",
            "Ce que disent les sources": "CPU avec AVX2 ; bêta",
          },
        ],
        note: "Télécharger un modèle ne l'active pas : il faut aussi toucher « Activate », et un workflow garde son propre réglage de modèle.",
      },
      features: {
        id: "key-features",
        title: "Fonctions décrites par les sources",
        content: [
          "**Ces fonctions viennent des pages du développeur ; aucune n'a été testée.**",
        ],
        items: [
          "**Modèles.** Parakeet couvre 25 langues européennes, Whisper d'autres.",
          "**Votre clé.** OpenAI, Anthropic ou un point d'accès personnalisé comme Ollama, LM Studio ou vLLM.",
          "**Réunions.** Local Unlock ou Pro ajoute l'enregistrement avec identification des locuteurs.",
          "**Mains libres.** La dictée peut s'arrêter seule lors d'une pause.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**En mode cloud, l'audio va au serveur de Hovor et n'est conservé qu'en mémoire selon la politique ; OpenAI ou Deepgram peuvent le transcrire.** Avec un modèle sur l'appareil, l'audio y reste.",
          "La politique indique que Hovor stocke l'e-mail du compte, le dictionnaire et les extraits synchronisés, des métadonnées d'usage, un identifiant d'appareil et le pays déduit de l'IP. Elle nomme OVH en Pologne comme hébergeur.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations du développeur, pas des résultats d'audit. L'étiquette de confidentialité de l'App Store est aussi déclarative et non vérifiée par Apple.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les personnes parlant ukrainien** et les rédacteurs multilingues.",
          "**Les utilisateurs Mac et iPhone** prêts à télécharger un modèle et à désactiver ou localiser la mise en forme.",
          "**Ceux qui préfèrent un achat unique** à un abonnement.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n'avons pas pu vérifier",
        items: [
          "**Précision et vitesse.** Ce sont les affirmations du développeur, non testées.",
          "**Hors ligne avec un compte.** La durée de fonctionnement sans contact avec le serveur n'est pas précisée.",
          "**Versions Mac et Windows actuelles.** Les pages citent des versions minimales pour certains modèles, pas la plus récente.",
          "**Usage local gratuit.** L'accueil indique que la dictée sur l'appareil exige Pro ou Local Unlock ; la page Mac dit que les 2 000 mots gratuits la couvrent.",
          "**Écart de prix.** Les pages n'expliquent pas la différence entre boutique et site.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale",
        ],
        rows: [
          {
            Application: "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            Plateformes: "Mac, Windows, Linux, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Plus de plateformes, modèles locaux et cloud",
          },
          {
            Application: "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            Plateformes: "Mac",
            "Prix / licence": "Payant / source GPL-3.0",
            "Différence principale": "Prix unique et code ouvert",
          },
          {
            Application: "[Handy](/fr/power-local-llm/handy-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Open source avec reconnaissance locale",
          },
        ],
        note: "Vérifiez prix et plateformes sur la page de chaque application ; aucune n'a été testée face à Hovor.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Puis-je éviter que mes transcriptions partent vers un serveur ?",
            a: "Réglez le workflow sans ton ni traduction pour obtenir une transcription brute, ou formatez sur un iPhone avec Apple Intelligence (iOS 26 ou plus, 8 Go de RAM).",
          },
          {
            q: "Le clavier iPhone exige-t-il l'accès complet ?",
            a: "Oui. Le développeur l'indique ; la transcription est faite par l'application Hovor.",
          },
          {
            q: "Hovor fonctionne-t-il sur un Mac Intel ?",
            a: "Seulement avec une ancienne version qui n'est plus mise à jour.",
          },
          {
            q: "Où demander de l'aide ou un export de données ?",
            a: "Le développeur indique support@hovor.app, avec une réponse sous 48 heures.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Hovor est une application de dictée actuelle avec une vraie option sur l'appareil et une politique de confidentialité clairement rédigée. Ses réglages par défaut s'appuient sur le cloud : choisissez vous-même modèle et mise en forme si l'audio et le texte doivent rester locaux, et comparez les prix avant d'acheter. Nous ne l'avons pas testée.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Accueil](https://hovor.app/), pages [Mac](https://hovor.app/mac-dictation-offline) et [iPhone](https://hovor.app/iphone-voice-keyboard) de Hovor, consultées le 25 décembre 2026.",
          "[Politique de confidentialité](https://hovor.app/privacy) et [conditions](https://hovor.app/terms), consultées le 25 décembre 2026.",
          "Articles sur [Parakeet en local](https://hovor.app/articles/offline-dictation-parakeet) et le [choix du modèle](https://hovor.app/articles/choose-on-device-speech-model), consultés le 25 décembre 2026.",
          "[Fiche App Store](https://apps.apple.com/fr/app/id6760344624) et [page d'assistance](https://hovor.app/support), consultées le 25 décembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Superwhisper](/fr/power-local-llm/superwhisper-review) : dictée sur ordinateur et mobile.",
          "[Avis VoiceInk](/fr/power-local-llm/voiceink-review) : dictée Mac à prix unique.",
          "[Avis Handy](/fr/power-local-llm/handy-review) : dictée libre et gratuite.",
          "[Annuaire des applications d'IA locale](/fr/directory) : le catalogue complet des outils d'IA locale.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Hovor: voz en el dispositivo, texto pulido en la nube",
    seoTitle: "Hovor: voz en el dispositivo, texto pulido en la nube",
    intro: "Hovor es una app de dictado para Mac y iPhone, con una beta para Windows, que escribe lo que dices en otras apps. El reconocimiento se hace por defecto en la nube o con modelos en el dispositivo. Esta reseña se basa en el [sitio oficial](https://hovor.app/), la política de privacidad y la ficha del App Store, consultados el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    metaDescription: "Reseña de Hovor: dictado en Mac y iPhone. El audio se queda local, pero el pulido del texto usa la nube salvo que lo cambies. Precios y requisitos.",
    twitterDescription: "Reseña de Hovor: qué se queda en el dispositivo, qué sigue yendo a un servidor y por qué el precio del App Store difiere de la web.",
    audience: "Usuarios de Mac y iPhone que quieren dictar con IA local y saber qué datos salen del dispositivo, cuánto cuesta y qué requiere.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña Hovor",
    targetKeywords: [
      "hovor opiniones",
      "hovor app de dictado",
      "hovor sin conexión mac",
      "dictado en iphone sin internet",
      "precio hovor",
      "privacidad hovor",
      "dictado en ucraniano mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**Hovor puede convertir tu voz en texto en tu Mac o iPhone, pero el pulido del texto usa la nube por defecto.** **Según la política de privacidad, la transcripción llega a Hovor y a Anthropic u OpenAI salvo que desactives el formato, lo hagas en el dispositivo o añadas tu propia clave.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Hovor de verdad sin conexión?",
        answer: "Solo en parte. Tras descargar y activar un modelo, el reconocimiento puede ejecutarse en el dispositivo. Sigues necesitando una cuenta de Hovor y la nube es el ajuste inicial.",
        bullets: [
          "Versión iOS 2.6.18 del 16 de diciembre de 2026.",
          "Plan gratuito: 2.000 palabras por semana entre nube y dispositivo.",
          "Si falta un modelo o aún se carga, la grabación va a la nube.",
          "Al consultarlos, los precios del App Store de EE. UU. superaban los de hovor.app.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es Hovor?",
        anchor: "what-is",
      },
      {
        label: "Cómo conseguirlo y precio",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Funciones según las fuentes",
        anchor: "key-features",
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy",
      },
      {
        label: "Para quién es",
        anchor: "who-should-use",
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovor es una app de dictado de código cerrado que transcribe en la nube por defecto y ofrece modelos Parakeet y Whisper descargables para dispositivos Apple.",
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo o cambias de teclado, hablas y el texto aparece en la app que usas.",
          },
        ],
        items: [
          "Mantenimiento: el App Store muestra la 2.6.18 del 16 de diciembre de 2026; no hay aviso de proyecto abandonado.",
          "Plataformas: Mac, iPhone y iPad; Windows en beta.",
          "Motor: los modelos en el dispositivo son descargas opcionales.",
          "Precio: plan gratis, suscripción Pro o desbloqueos únicos.",
          "Autor: las páginas dicen «Made in Ukraine» y acreditan a Kyrylo.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en las páginas del desarrollador y la ficha de Apple. PromptQuorum no ha instalado Hovor ni revisado su tráfico de red.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Pulido del texto:** por defecto se hace en el servidor, según la [política de privacidad](https://hovor.app/privacy).",
          "**Respaldo:** un modelo no instalado o que no puede ejecutarse implica [procesamiento en la nube](https://hovor.app/articles/offline-dictation-parakeet).",
          "**Cuenta:** hay que iniciar sesión antes de dictar, también en el dispositivo.",
          "**Permisos:** el atajo en Mac pide Accesibilidad; el teclado de iPhone, Acceso total.",
          "**Precio:** compara el [App Store](https://apps.apple.com/es/app/id6760344624) con la web antes de comprar.",
        ],
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Hovor?",
        content: [
          "**Hovor es un teclado de voz y una app de dictado para Mac que graba tu voz, la transcribe y pega el resultado en la app activa.** Añade puntuación y tonos, guarda un diccionario propio y fragmentos, y puede traducir mientras dictas.",
          "El desarrollador destaca el ucraniano como primer idioma que ajusta y cita inglés, alemán, francés, español, polaco y otros.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo y precio",
        content: [
          "**El instalador de Mac está en [hovor.app](https://hovor.app/) y la app de iPhone en el App Store.**",
        ],
        columns: [
          "Opción",
          "Detalles",
        ],
        rows: [
          {
            Opción: "Mac (Apple Silicon)",
            Detalles: "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            Opción: "iPhone / iPad",
            Detalles: "[App Store](https://apps.apple.com/es/app/id6760344624), iOS 18 o posterior",
          },
          {
            Opción: "Windows",
            Detalles: "Beta de 64 bits, desde [hovor.app](https://hovor.app/)",
          },
          {
            Opción: "Precios de la web",
            Detalles: "Pro $4.99 al mes o $33.99 al año; Local $19.99; BYOK $9.99; paquete $26.99",
          },
          {
            Opción: "Precios del App Store español",
            Detalles: "Pro 8,89 € al mes o 67,99 € al año; Local 40,99 €; BYOK 20,49 €; paquete 53,99 €",
          },
          {
            Opción: "Política de privacidad",
            Detalles: "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            Opción: "Sitio web",
            Detalles: "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "Ambas filas de precios se leyeron el 25 de diciembre de 2026 y pueden cambiar. Los desbloqueos únicos no incluyen dictado en la nube. Según las [condiciones](https://hovor.app/terms), Monobank procesa los pagos web en grivnas ucranianas. Los precios en tu país pueden variar según impuestos locales.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**El reconocimiento en el dispositivo necesita un aparato Apple reciente y un modelo descargado.**",
        ],
        columns: [
          "Elemento",
          "Según las fuentes",
        ],
        rows: [
          {
            Elemento: "Mac",
            "Según las fuentes": "Apple Silicon, macOS 15 o posterior",
          },
          {
            Elemento: "Mac con Intel",
            "Según las fuentes": "Descarga antigua sin actualizaciones",
          },
          {
            Elemento: "iPhone o iPad",
            "Según las fuentes": "iOS 18 o posterior",
          },
          {
            Elemento: "Parakeet en iPhone",
            "Según las fuentes": "4 GB de RAM o más",
          },
          {
            Elemento: "Whisper en iPhone",
            "Según las fuentes": "6 GB de RAM o más",
          },
          {
            Elemento: "Windows en el equipo",
            "Según las fuentes": "CPU con AVX2; beta",
          },
        ],
        note: "Descargar un modelo no lo activa: también hay que pulsar «Activate», y cada flujo de trabajo conserva su propio ajuste.",
      },
      features: {
        id: "key-features",
        title: "Funciones según las fuentes",
        content: [
          "**Estas funciones proceden de las páginas del desarrollador; ninguna se ha probado.**",
        ],
        items: [
          "**Modelos.** Parakeet cubre 25 idiomas europeos y Whisper otros.",
          "**Tu clave.** OpenAI, Anthropic o un punto de acceso propio como Ollama, LM Studio o vLLM.",
          "**Reuniones.** Local Unlock o Pro añade grabación con identificación de hablantes.",
          "**Manos libres.** El dictado puede detenerse solo al hacer una pausa.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**En modo nube, el audio va al servidor de Hovor y, según la política, solo se mantiene en memoria; OpenAI o Deepgram pueden transcribirlo.** Con un modelo en el dispositivo, el audio se queda allí.",
          "La política dice que Hovor guarda el correo de la cuenta, el diccionario y los fragmentos sincronizados, metadatos de uso, un identificador del dispositivo y el país deducido de la IP. Nombra a OVH en Polonia como alojamiento.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador, no resultados de auditoría. La etiqueta de privacidad del App Store también es declarativa y Apple no la ha verificado.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Hablantes de ucraniano** y quienes escriben en varios idiomas.",
          "**Usuarios de Mac y iPhone** dispuestos a descargar un modelo y desactivar o localizar el formato.",
          "**Quienes prefieren pagar una vez** en lugar de suscribirse.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Precisión y velocidad.** Son afirmaciones del desarrollador, sin probar.",
          "**Uso sin conexión con cuenta.** No se indica cuánto funciona sin contactar con el servidor.",
          "**Versiones actuales de Mac y Windows.** Las páginas citan versiones mínimas para algunos modelos, no la última.",
          "**Uso local gratuito.** La portada dice que dictar en el dispositivo exige Pro o Local Unlock; la página de Mac dice que las 2.000 palabras gratis también lo cubren.",
          "**Diferencia de precio.** No se explica por qué tienda y web difieren.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal",
        ],
        rows: [
          {
            Aplicación: "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Windows, Linux, iOS, Android",
            "Precio / licencia": "Freemium / propietario",
            "Diferencia principal": "Más plataformas, modelos locales y en la nube",
          },
          {
            Aplicación: "[VoiceInk](/es/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Precio / licencia": "De pago / código GPL-3.0",
            "Diferencia principal": "Precio único con código abierto",
          },
          {
            Aplicación: "[Handy](/es/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Código abierto con reconocimiento local",
          },
        ],
        note: "Comprueba precio y plataformas en la página de cada app; ninguna se probó frente a Hovor.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo evitar que mis transcripciones vayan a un servidor?",
            a: "Pon el flujo sin tono ni traducción para obtener la transcripción en bruto, o usa formato en el dispositivo en un iPhone con Apple Intelligence (iOS 26 o posterior, 8 GB de RAM).",
          },
          {
            q: "¿El teclado de iPhone necesita Acceso total?",
            a: "Sí. Lo indica el desarrollador; la transcripción la hace la app Hovor.",
          },
          {
            q: "¿Funciona en un Mac con Intel?",
            a: "Solo con una descarga antigua que ya no se actualiza.",
          },
          {
            q: "¿Dónde pido ayuda o una exportación de datos?",
            a: "El desarrollador indica support@hovor.app, con respuesta prevista en 48 horas.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Hovor es una app de dictado actual con una opción real en el dispositivo y una política de privacidad clara. Sus ajustes por defecto recurren a la nube: configura tú el modelo y el formato si audio y texto deben quedarse en local, y compara precios antes. No la hemos probado.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Portada](https://hovor.app/) y páginas de [Mac](https://hovor.app/mac-dictation-offline) y [iPhone](https://hovor.app/iphone-voice-keyboard) de Hovor, consultadas el 25 de diciembre de 2026.",
          "[Política de privacidad](https://hovor.app/privacy) y [condiciones](https://hovor.app/terms), consultadas el 25 de diciembre de 2026.",
          "Artículos sobre [Parakeet en el dispositivo](https://hovor.app/articles/offline-dictation-parakeet) y la [elección de modelo](https://hovor.app/articles/choose-on-device-speech-model), consultados el 25 de diciembre de 2026.",
          "[Ficha del App Store](https://apps.apple.com/es/app/id6760344624) y [página de soporte](https://hovor.app/support), consultadas el 25 de diciembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Superwhisper](/es/power-local-llm/superwhisper-review): dictado en escritorio y móvil.",
          "[Reseña de VoiceInk](/es/power-local-llm/voiceink-review): dictado para Mac con pago único.",
          "[Reseña de Handy](/es/power-local-llm/handy-review): dictado libre y gratuito.",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local.",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Hovor: voz no aparelho, texto ajustado pela nuvem",
    seoTitle: "Hovor: voz no aparelho, texto ajustado pela nuvem",
    intro: "O Hovor é um app de ditado para Mac e iPhone, com beta para Windows, que escreve o que você fala em outros apps. O reconhecimento é feito na nuvem por padrão ou com modelos no aparelho. Esta análise se baseia no [site oficial](https://hovor.app/), na política de privacidade e na ficha da App Store, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Hovor.",
    metaDescription: "Análise do Hovor: ditado no Mac e iPhone. O áudio fica local, mas o ajuste do texto usa a nuvem se você não mudar a configuração. Preços e requisitos.",
    twitterDescription: "Análise do Hovor: o que fica no aparelho, o que ainda vai para um servidor e por que o preço da App Store difere do site.",
    audience: "Usuários de Mac e iPhone que querem ditar com IA local e saber quais dados saem do aparelho, quanto custa e o que é necessário.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise Hovor",
    targetKeywords: [
      "hovor análise",
      "hovor app de ditado",
      "hovor offline mac",
      "ditado no iphone sem internet",
      "preço hovor",
      "privacidade hovor",
      "ditado em ucraniano mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**O Hovor pode transformar sua fala em texto no Mac ou iPhone, mas o ajuste do texto usa a nuvem por padrão.** **Segundo a política de privacidade, a transcrição vai para o Hovor e para a Anthropic ou OpenAI, a menos que você desative a formatação, formate no aparelho ou use sua própria chave.**",
    quickAnswerTop: {
      pt: {
        question: "O Hovor funciona mesmo offline?",
        answer: "Só em parte. Depois de baixar e ativar um modelo, o reconhecimento pode rodar no aparelho. Você ainda precisa de uma conta Hovor, e a nuvem é o padrão.",
        bullets: [
          "Versão iOS 2.6.18 de 16 de dezembro de 2026.",
          "Plano grátis: 2.000 palavras por semana entre nuvem e aparelho.",
          "Se faltar um modelo ou ele ainda estiver carregando, a gravação vai para a nuvem.",
          "Na consulta, os preços da App Store dos EUA eram maiores que os de hovor.app.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install",
      },
      {
        label: "O que é o Hovor?",
        anchor: "what-is",
      },
      {
        label: "Como obter e preço",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Recursos descritos pelas fontes",
        anchor: "key-features",
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy",
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use",
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredito",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Hovor é um app de ditado de código fechado que transcreve na nuvem por padrão e oferece modelos Parakeet e Whisper para baixar em aparelhos Apple.",
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho ou troca de teclado, fala, e o texto aparece no app em uso.",
          },
        ],
        items: [
          "Manutenção: a App Store mostra a 2.6.18 de 16 de dezembro de 2026; não há aviso de projeto parado.",
          "Plataformas: Mac, iPhone e iPad; Windows em beta.",
          "Motor: os modelos no aparelho são downloads opcionais.",
          "Preço: plano grátis, assinatura Pro ou desbloqueios únicos.",
          "Autor: as páginas dizem \"Made in Ukraine\" e citam Kyrylo.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia nas páginas do desenvolvedor e na ficha da Apple. A PromptQuorum não instalou o Hovor nem analisou o tráfego de rede.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Ajuste do texto:** por padrão é feito no servidor, segundo a [política de privacidade](https://hovor.app/privacy).",
          "**Alternativa automática:** modelo não instalado ou sem condições de rodar significa [processamento na nuvem](https://hovor.app/articles/offline-dictation-parakeet).",
          "**Conta:** é preciso entrar antes de ditar, mesmo no aparelho.",
          "**Permissões:** o atalho no Mac pede Acessibilidade; o teclado do iPhone, Acesso Total.",
          "**Preço:** compare a [App Store](https://apps.apple.com/br/app/id6760344624) com o site antes de comprar.",
        ],
      },
      overview: {
        id: "what-is",
        title: "O que é o Hovor?",
        content: [
          "**O Hovor é um teclado por voz e app de ditado para Mac que grava a fala, transcreve e cola o resultado no app ativo.** Ele adiciona pontuação e tons, mantém um dicionário próprio e trechos prontos, e pode traduzir durante o ditado.",
          "O desenvolvedor destaca o ucraniano como primeiro idioma que ajusta e cita inglês, alemão, francês, espanhol, polonês e outros.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter e preço",
        content: [
          "**O instalador para Mac fica em [hovor.app](https://hovor.app/) e o app para iPhone na App Store.**",
        ],
        columns: [
          "Opção",
          "Detalhes",
        ],
        rows: [
          {
            Opção: "Mac (Apple Silicon)",
            Detalhes: "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            Opção: "iPhone / iPad",
            Detalhes: "[App Store](https://apps.apple.com/br/app/id6760344624), iOS 18 ou posterior",
          },
          {
            Opção: "Windows",
            Detalhes: "Beta 64 bits, em [hovor.app](https://hovor.app/)",
          },
          {
            Opção: "Preços do site",
            Detalhes: "Pro $4.99 por mês ou $33.99 por ano; Local $19.99; BYOK $9.99; pacote $26.99",
          },
          {
            Opção: "Preços da App Store no Brasil",
            Detalhes: "Pro R$ 36,90 por mês ou R$ 274,90 por ano; Local R$ 137,90; BYOK R$ 68,90; pacote R$ 229,90",
          },
          {
            Opção: "Política de privacidade",
            Detalhes: "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            Opção: "Site",
            Detalhes: "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "As duas linhas de preço foram lidas em 25 de dezembro de 2026 e podem mudar. Os desbloqueios únicos não incluem ditado na nuvem. Segundo os [termos](https://hovor.app/terms), o Monobank processa pagamentos pela web em hryvnias ucranianas. Os preços no Brasil podem variar bastante devido a impostos de importação.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O reconhecimento no aparelho exige um dispositivo Apple recente e um modelo baixado.**",
        ],
        columns: [
          "Item",
          "O que dizem as fontes",
        ],
        rows: [
          {
            Item: "Mac",
            "O que dizem as fontes": "Apple Silicon, macOS 15 ou posterior",
          },
          {
            Item: "Mac com Intel",
            "O que dizem as fontes": "Download antigo sem atualizações",
          },
          {
            Item: "iPhone ou iPad",
            "O que dizem as fontes": "iOS 18 ou posterior",
          },
          {
            Item: "Parakeet no iPhone",
            "O que dizem as fontes": "4 GB de RAM ou mais",
          },
          {
            Item: "Whisper no iPhone",
            "O que dizem as fontes": "6 GB de RAM ou mais",
          },
          {
            Item: "Windows no aparelho",
            "O que dizem as fontes": "CPU com AVX2; beta",
          },
        ],
        note: "Baixar um modelo não o ativa: é preciso tocar em \"Activate\", e cada fluxo de trabalho mantém a própria configuração.",
      },
      features: {
        id: "key-features",
        title: "Recursos descritos pelas fontes",
        content: [
          "**Estes recursos vêm das páginas do desenvolvedor; nenhum foi testado.**",
        ],
        items: [
          "**Modelos.** O Parakeet cobre 25 idiomas europeus e o Whisper outros.",
          "**Sua chave.** OpenAI, Anthropic ou um endpoint próprio como Ollama, LM Studio ou vLLM.",
          "**Reuniões.** Local Unlock ou Pro adiciona gravação com identificação de falantes.",
          "**Mãos livres.** O ditado pode parar sozinho numa pausa.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**No modo nuvem, o áudio vai ao servidor do Hovor e, segundo a política, fica só na memória; OpenAI ou Deepgram podem transcrevê-lo.** Com um modelo no aparelho, o áudio permanece nele.",
          "A política diz que o Hovor armazena o e-mail da conta, o dicionário e os trechos sincronizados, metadados de uso, um identificador do aparelho e o país derivado do IP. Cita a OVH, na Polônia, como hospedagem.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor, não resultados de auditoria. O rótulo de privacidade da App Store também é autodeclarado e não foi verificado pela Apple.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Quem fala ucraniano** e quem escreve em vários idiomas.",
          "**Usuários de Mac e iPhone** dispostos a baixar um modelo e desativar ou localizar a formatação.",
          "**Quem prefere pagar uma vez** em vez de assinar.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**Precisão e velocidade.** São afirmações do desenvolvedor, não testadas.",
          "**Uso offline com conta.** Não se informa por quanto tempo funciona sem contato com o servidor.",
          "**Versões atuais para Mac e Windows.** As páginas citam versões mínimas para alguns modelos, não a mais recente.",
          "**Uso local grátis.** A página inicial diz que ditar no aparelho exige Pro ou Local Unlock; a página para Mac diz que as 2.000 palavras grátis também valem.",
          "**Diferença de preço.** Não se explica por que loja e site diferem.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença",
        ],
        rows: [
          {
            Aplicativo: "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Windows, Linux, iOS, Android",
            "Preço / licença": "Freemium / proprietário",
            "Principal diferença": "Mais plataformas, modelos locais e na nuvem",
          },
          {
            Aplicativo: "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Preço / licença": "Pago / código GPL-3.0",
            "Principal diferença": "Preço único com código aberto",
          },
          {
            Aplicativo: "[Handy](/pt/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Código aberto com reconhecimento local",
          },
        ],
        note: "Confira preço e plataformas na página de cada app; nenhum foi testado contra o Hovor.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Posso impedir que as transcrições vão para um servidor?",
            a: "Deixe o fluxo sem tom e sem tradução para obter a transcrição bruta, ou formate no aparelho em um iPhone com Apple Intelligence (iOS 26 ou posterior, 8 GB de RAM).",
          },
          {
            q: "O teclado do iPhone precisa de Acesso Total?",
            a: "Sim. É o que diz o desenvolvedor; a transcrição é feita pelo app Hovor.",
          },
          {
            q: "Funciona em Mac com Intel?",
            a: "Apenas com um download antigo que não é mais atualizado.",
          },
          {
            q: "Onde pedir ajuda ou uma exportação de dados?",
            a: "O desenvolvedor informa support@hovor.app, com resposta prevista em 48 horas.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Hovor é um app de ditado atual, com uma opção real no aparelho e uma política de privacidade bem escrita. O padrão depende da nuvem: ajuste você mesmo modelo e formatação se áudio e texto precisam ficar locais, e compare os preços antes. Nós não o testamos.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial](https://hovor.app/) e páginas de [Mac](https://hovor.app/mac-dictation-offline) e [iPhone](https://hovor.app/iphone-voice-keyboard) do Hovor, consultadas em 25 de dezembro de 2026.",
          "[Política de privacidade](https://hovor.app/privacy) e [termos](https://hovor.app/terms), consultados em 25 de dezembro de 2026.",
          "Artigos sobre [Parakeet no aparelho](https://hovor.app/articles/offline-dictation-parakeet) e a [escolha do modelo](https://hovor.app/articles/choose-on-device-speech-model), consultados em 25 de dezembro de 2026.",
          "[Ficha da App Store](https://apps.apple.com/br/app/id6760344624) e [página de suporte](https://hovor.app/support), consultadas em 25 de dezembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review): ditado no computador e no celular.",
          "[Análise do VoiceInk](/pt/power-local-llm/voiceink-review): ditado para Mac com pagamento único.",
          "[Análise do Handy](/pt/power-local-llm/handy-review): ditado livre e gratuito.",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Hovorレビュー：音声は端末内で認識、文章整形はクラウド",
    seoTitle: "Hovorレビュー：音声は端末内で認識、文章整形はクラウド",
    intro: "Hovorは、話した内容を他のアプリに入力するMac・iPhone向けの音声入力アプリで、Windows版はベータです。認識は初期設定ではクラウドで行い、端末内の音声モデルも選べます。本レビューは[公式サイト](https://hovor.app/)、プライバシーポリシー、App Storeの掲載情報を2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールも動作確認もしていません。",
    metaDescription: "Hovorは音声入力アプリです。端末内認識では音声は外に出ませんが、文章の整形は設定を変えない限りクラウドを使います。料金と必要環境も確認できます。",
    twitterDescription: "Hovorのレビュー。端末に残るもの、サーバーに送られるもの、App Storeと公式サイトの価格差を整理します。",
    audience: "ローカルAIで音声入力したいMac・iPhone利用者で、端末外に出るデータ、料金、必要環境を知りたい方向けです。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Hovor レビュー",
    targetKeywords: [
      "hovor レビュー",
      "hovor 音声入力",
      "hovor オフライン mac",
      "iphone 音声入力 ネットなし",
      "hovor 料金",
      "hovor プライバシー",
      "ウクライナ語 音声入力 mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**HovorはMacやiPhoneの上で音声を文字にできますが、文章の整形は初期設定でクラウドを使います。** **プライバシーポリシーによると、整形をオフにするか、端末内で整形するか、自分のAPIキーを設定しない限り、文字起こし結果はHovorとAnthropicまたはOpenAIに送られます。**",
    quickAnswerTop: {
      ja: {
        question: "Hovorは本当にオフラインで使えますか？",
        answer: "一部のみです。モデルをダウンロードして有効化すれば認識は端末内で実行できます。ただしHovorのアカウントが必要で、初期設定はクラウド認識です。",
        bullets: [
          "iOS版は2026年12月16日の2.6.18。",
          "無料プランは週2,000語（クラウドと端末内の合計）。",
          "モデルがないか読み込み中の録音はクラウドに送られます。",
          "確認時点で、米国App Storeの価格は公式サイトより高額でした。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "要点の回答",
        anchor: "quick-answer",
      },
      {
        label: "インストール前に",
        anchor: "before-you-install",
      },
      {
        label: "Hovorとは",
        anchor: "what-is",
      },
      {
        label: "入手方法と料金",
        anchor: "get-it",
      },
      {
        label: "必要な環境",
        anchor: "requirements",
      },
      {
        label: "情報源が示す機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "向いている人",
        anchor: "who-should-use",
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use",
      },
      {
        label: "競合と代替手段",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "まとめ",
        anchor: "verdict",
      },
      {
        label: "情報源",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovorは初期設定でクラウド認識を行い、Apple端末向けにParakeetとWhisperのモデルをダウンロードできるクローズドソースの音声入力アプリです。",
          },
          {
            type: "plain-terms",
            text: "ショートカットを押すかキーボードを切り替えて話すと、使っているアプリに文章が入ります。",
          },
        ],
        items: [
          "保守状況：App Storeに2026年12月16日の2.6.18があり、更新停止の警告は不要です。",
          "対応：Mac、iPhone、iPad。Windowsはベータ。",
          "エンジン：端末内モデルは任意のダウンロードです。",
          "料金：無料枠、Pro定額、または買い切りの解除。",
          "開発：公式ページに「Made in Ukraine」とKyryloの表記があります。",
        ],
        callouts: [
          {
            type: "note",
            text: "本レビューは開発元のページとAppleの掲載情報に基づきます。PromptQuorumはHovorを導入しておらず、通信内容も調べていません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に",
        items: [
          "**文章の整形：**[プライバシーポリシー](https://hovor.app/privacy)では、設定を変えなければサーバーで行います。",
          "**切り替わり：**モデルが未導入や実行不可の場合は[クラウドで処理](https://hovor.app/articles/offline-dictation-parakeet)されます。",
          "**アカウント：**端末内認識でもサインインが必要です。",
          "**権限：**Macのショートカットにはアクセシビリティ、iPhoneのキーボードにはフルアクセスが必要です。",
          "**料金：**購入前に[App Store](https://apps.apple.com/jp/app/id6760344624)と公式サイトを比べてください。",
        ],
      },
      overview: {
        id: "what-is",
        title: "Hovorとは",
        content: [
          "**Hovorは音声を録音して文字起こしし、使用中のアプリに貼り付ける音声キーボード兼Mac用音声入力アプリです。** 句読点や文体の調整、独自辞書と定型文、入力しながらの翻訳に対応します。",
          "開発元は最初に調整する言語としてウクライナ語を挙げ、英語、ドイツ語、フランス語、スペイン語、ポーランド語なども列記しています。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法と料金",
        content: [
          "**Mac版は[hovor.app](https://hovor.app/)から、iPhone版はApp Storeから入手します。**",
        ],
        columns: [
          "項目",
          "内容",
        ],
        rows: [
          {
            "項目": "Mac（Apple Silicon）",
            "内容": "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            "項目": "iPhone／iPad",
            "内容": "[App Store](https://apps.apple.com/jp/app/id6760344624)、iOS 18以降",
          },
          {
            "項目": "Windows",
            "内容": "64ビットのベータ版（[hovor.app](https://hovor.app/)）",
          },
          {
            "項目": "公式サイト価格",
            "内容": "Proは月$4.99または年$33.99、Local $19.99、BYOK $9.99、セット$26.99",
          },
          {
            "項目": "日本のApp Store価格",
            "内容": "Proは月¥1,300または年¥10,300、Local ¥5,000、BYOK ¥2,700、セット¥7,500",
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            "項目": "公式サイト",
            "内容": "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "価格は2026年12月25日時点の表示で、変更される場合があります。買い切りの解除にはクラウド音声入力は含まれません。[利用規約](https://hovor.app/terms)によると、Web決済はMonobankがウクライナ・フリヴニャで処理します。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要な環境",
        content: [
          "**端末内認識には比較的新しいApple端末と、ダウンロードしたモデルが必要です。**",
        ],
        columns: [
          "項目",
          "情報源の記載",
        ],
        rows: [
          {
            "項目": "Mac",
            "情報源の記載": "Apple Silicon、macOS 15以降",
          },
          {
            "項目": "Intel Mac",
            "情報源の記載": "更新されない旧版のみ",
          },
          {
            "項目": "iPhone／iPad",
            "情報源の記載": "iOS 18以降",
          },
          {
            "項目": "iPhoneのParakeet",
            "情報源の記載": "RAM 4GB以上",
          },
          {
            "項目": "iPhoneのWhisper",
            "情報源の記載": "RAM 6GB以上",
          },
          {
            "項目": "Windowsの端末内認識",
            "情報源の記載": "AVX2対応CPU、ベータ",
          },
        ],
        note: "ダウンロードだけでは切り替わりません。「Activate」を押す必要があり、ワークフローは独自のモデル設定を保持します。",
      },
      features: {
        id: "key-features",
        title: "情報源が示す機能",
        content: [
          "**以下は開発元のページの記載で、いずれも検証していません。**",
        ],
        items: [
          "**モデル。** Parakeetは欧州25言語、Whisperはその他の言語に対応します。",
          "**自分のキー。** OpenAI、Anthropic、またはOllama、LM Studio、vLLMなどの独自エンドポイントを使えます。",
          "**会議。** Local UnlockかProで話者ラベル付きの録音ができます。",
          "**ハンズフリー。** 話が途切れると自動で停止できます。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**クラウドモードでは音声はHovorのサーバーに送られ、ポリシーによるとメモリ上にのみ保持されます。OpenAIやDeepgramが文字起こしする場合があります。** 端末内モデルなら音声は端末に残ります。",
          "ポリシーでは、アカウントのメール、同期する辞書と定型文、利用メタデータ、端末識別子、IPから推定した国を保存するとしています。ホスティングはポーランドのOVHです。",
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発元の申告で、監査結果ではありません。App Storeのプライバシー表示も自己申告で、Appleは検証していません。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**ウクライナ語を話す人**や複数言語で書く人。",
          "**モデルを導入し、整形をオフか端末内にできる**Mac・iPhone利用者。",
          "**定額より買い切り**を好む人。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**精度と速度。** 開発元の主張で、当方は検証していません。",
          "**アカウントありのオフライン利用。** サーバーに接続せず使える期間は示されていません。",
          "**Mac版とWindows版の最新版番号。** 一部モデルの最低版は示されていますが、最新版は確認できません。",
          "**無料での端末内利用。** トップページはProかLocal Unlockが必要とし、Mac版ページは無料の2,000語でも使えるとしています。",
          "**価格差。** ストアと公式サイトの違いの理由は説明されていません。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替手段",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い",
        ],
        rows: [
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応環境": "Mac、Windows、Linux、iOS、Android",
            "価格／ライセンス": "フリーミアム／非公開",
            "主な違い": "対応環境が広く、端末内とクラウドのモデル",
          },
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "有料／GPL-3.0ソース",
            "主な違い": "買い切りで公開ソース",
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "端末内認識のオープンソース",
          },
        ],
        note: "価格と対応環境は各アプリの公式ページで確認してください。Hovorとの比較検証はしていません。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "文字起こし結果をサーバーに送らないようにできますか？",
            a: "文体も翻訳もなしに設定すれば生の文字起こしになります。Apple Intelligence対応のiPhone（iOS 26以降、RAM 8GB）なら端末内で整形できます。",
          },
          {
            q: "iPhoneキーボードにフルアクセスは必要ですか？",
            a: "必要です。開発元の説明で、文字起こしはHovorアプリが行います。",
          },
          {
            q: "Intel Macで使えますか？",
            a: "更新されない旧版のダウンロードのみです。",
          },
          {
            q: "サポートやデータ書き出しの依頼先は？",
            a: "開発元はsupport@hovor.appを案内し、48時間以内の返信を想定しています。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Hovorは端末内認識の選択肢があり、プライバシーポリシーも明確な、現在も更新されている音声入力アプリです。初期設定はクラウドに寄るため、音声と文章を手元に留めたいならモデルと整形を自分で設定し、価格も比べてから購入してください。当方は動作確認をしていません。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "Hovorの[トップ](https://hovor.app/)、[Mac版](https://hovor.app/mac-dictation-offline)、[iPhone版](https://hovor.app/iphone-voice-keyboard)ページ（2026年12月25日確認）",
          "[プライバシーポリシー](https://hovor.app/privacy)と[利用規約](https://hovor.app/terms)（2026年12月25日確認）",
          "[端末内Parakeet](https://hovor.app/articles/offline-dictation-parakeet)と[モデル選び](https://hovor.app/articles/choose-on-device-speech-model)の記事（2026年12月25日確認）",
          "[App Store掲載ページ](https://apps.apple.com/jp/app/id6760344624)と[サポートページ](https://hovor.app/support)（2026年12月25日確認）",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review)：PCとスマホの音声入力。",
          "[VoiceInkレビュー](/ja/power-local-llm/voiceink-review)：買い切りのMac音声入力。",
          "[Handyレビュー](/ja/power-local-llm/handy-review)：無料のオープンソース音声入力。",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ。",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Hovor评测：语音可在设备端识别，文本润色默认仍走云端",
    seoTitle: "Hovor评测：语音可在设备端识别，文本润色默认仍走云端",
    intro: "Hovor是一款Mac和iPhone听写应用（Windows版为测试版），把你说的话输入到其他应用中。默认在云端识别，也可使用设备端语音模型。本评测依据[官方网站](https://hovor.app/)、隐私政策和App Store页面，于2026年12月25日查阅；PromptQuorum未安装或测试过Hovor。",
    metaDescription: "Hovor是Mac和iPhone听写应用。使用设备端模型时音频不外传，但若不更改设置，文本润色仍通过云端处理。本文说明数据流向、价格差异、系统要求与适用人群。",
    twitterDescription: "Hovor评测：哪些数据留在设备上、哪些仍发往服务器，以及App Store与官网价格的差异。",
    audience: "想用本地AI听写的Mac和iPhone用户，需要了解哪些数据会离开设备、价格和系统要求。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Hovor 评测",
    targetKeywords: [
      "hovor 评测",
      "hovor 听写应用",
      "hovor 离线 mac",
      "iphone 无网络听写",
      "hovor 价格",
      "hovor 隐私",
      "乌克兰语听写 mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**Hovor可以在你的Mac或iPhone上把语音转成文字，但文本润色默认使用云端。** **隐私政策称，除非关闭格式化、改用设备端格式化或填入自己的密钥，转写文本会发送给Hovor以及Anthropic或OpenAI。**",
    quickAnswerTop: {
      zh: {
        question: "Hovor真的能离线使用吗？",
        answer: "只能部分离线。下载并启用模型后，语音识别可以在设备上运行；仍需要Hovor账号，且默认是云端识别。",
        bullets: [
          "iOS版本2.6.18，日期为2026年12月16日。",
          "免费版每周2,000词，云端与设备端合计。",
          "模型缺失或仍在加载时，录音会发往云端。",
          "查阅时，美国App Store价格高于官网价格。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装前须知",
        anchor: "before-you-install",
      },
      {
        label: "什么是Hovor？",
        anchor: "what-is",
      },
      {
        label: "获取方式与价格",
        anchor: "get-it",
      },
      {
        label: "系统要求",
        anchor: "requirements",
      },
      {
        label: "来源中描述的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "适合谁",
        anchor: "who-should-use",
      },
      {
        label: "我们未能核实的内容",
        anchor: "who-should-not-use",
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "来源",
        anchor: "sources",
      },
      {
        label: "相关阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovor是闭源听写应用，默认在云端转写，并提供可在苹果设备上下载的Parakeet和Whisper模型。",
          },
          {
            type: "plain-terms",
            text: "按快捷键或切换键盘后开口说话，文字就会出现在当前应用里。",
          },
        ],
        items: [
          "维护情况：App Store显示2026年12月16日的2.6.18，无需过时项目警告。",
          "平台：Mac、iPhone和iPad；Windows为测试版。",
          "引擎：设备端模型为可选下载。",
          "价格：免费版、Pro订阅或一次性解锁。",
          "开发者：页面标注“Made in Ukraine”并署名Kyrylo。",
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据开发者页面和苹果商店页面。PromptQuorum没有安装Hovor，也未检查其网络流量。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**文本润色：**根据[隐私政策](https://hovor.app/privacy)，不改设置时在服务器上完成。",
          "**回退机制：**模型未安装或无法运行时，改为[云端处理](https://hovor.app/articles/offline-dictation-parakeet)。",
          "**账号：**即使使用设备端识别也要先登录。",
          "**权限：**Mac快捷键需要辅助功能权限，iPhone键盘需要完全访问。",
          "**价格：**购买前比较[App Store](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624)与官网。",
        ],
      },
      overview: {
        id: "what-is",
        title: "什么是Hovor？",
        content: [
          "**Hovor是语音键盘兼Mac听写应用，录音、转写后把结果粘贴到当前应用。** 它支持添加标点和语气风格、自定义词典与短语，还能边听写边翻译。",
          "开发者称乌克兰语是其首先优化的语言，并列出英语、德语、法语、西班牙语、波兰语等。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式与价格",
        content: [
          "**Mac安装包可从[hovor.app](https://hovor.app/)下载，iPhone应用在App Store获取。**",
        ],
        columns: [
          "项目",
          "详情",
        ],
        rows: [
          {
            "项目": "Mac（Apple Silicon）",
            "详情": "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            "项目": "iPhone／iPad",
            "详情": "[App Store](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624)，iOS 18及以上",
          },
          {
            "项目": "Windows",
            "详情": "64位测试版，见[hovor.app](https://hovor.app/)",
          },
          {
            "项目": "官网价格",
            "详情": "Pro每月$4.99或每年$33.99；Local $19.99；BYOK $9.99；套装$26.99",
          },
          {
            "项目": "美国App Store价格",
            "详情": "Pro每月$11.99或每年$89.99；Local $49.99；BYOK $24.99；套装$69.99",
          },
          {
            "项目": "隐私政策",
            "详情": "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            "项目": "官网",
            "详情": "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "两组价格均于2026年12月25日读取，可能变动。一次性解锁不含云端听写。[服务条款](https://hovor.app/terms)称网页付款由Monobank以乌克兰格里夫纳结算。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**设备端识别需要较新的苹果设备和已下载的模型。**",
        ],
        columns: [
          "项目",
          "来源说明",
        ],
        rows: [
          {
            "项目": "Mac",
            "来源说明": "Apple Silicon，macOS 15及以上",
          },
          {
            "项目": "Intel Mac",
            "来源说明": "旧版下载，不再更新",
          },
          {
            "项目": "iPhone或iPad",
            "来源说明": "iOS 18及以上",
          },
          {
            "项目": "iPhone上的Parakeet",
            "来源说明": "内存4GB及以上",
          },
          {
            "项目": "iPhone上的Whisper",
            "来源说明": "内存6GB及以上",
          },
          {
            "项目": "Windows设备端",
            "来源说明": "支持AVX2的CPU，测试版",
          },
        ],
        note: "下载模型并不会自动切换：还需点击“Activate”，工作流保留各自的模型设置。",
      },
      features: {
        id: "key-features",
        title: "来源中描述的功能",
        content: [
          "**以下功能来自开发者页面，均未经测试。**",
        ],
        items: [
          "**模型。** Parakeet覆盖25种欧洲语言，Whisper覆盖更多语言。",
          "**自带密钥。** 支持OpenAI、Anthropic或Ollama、LM Studio、vLLM等自定义端点。",
          "**会议。** Local Unlock或Pro提供带说话人标签的会议录音。",
          "**免手动。** 停顿时听写可自动结束。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**云端模式下音频发送到Hovor服务器，政策称只保存在内存中；也可能由OpenAI或Deepgram转写。** 使用设备端模型时音频留在设备上。",
          "政策称Hovor会保存账号邮箱、同步的词典与短语、使用元数据、设备标识和由IP推断的国家，并列出位于波兰的OVH为托管商。",
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的声明，并非审计结果。App Store的隐私标签同样是自行申报，苹果未核实。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**乌克兰语使用者**和多语言写作者。",
          "愿意下载模型并关闭或本地化格式化的**Mac与iPhone用户**。",
          "**偏好一次性解锁**而非订阅的人。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们未能核实的内容",
        items: [
          "**准确度和速度。** 仅为开发者说法，未测试。",
          "**登录账号后的离线时长。** 未说明不联系服务器能用多久。",
          "**Mac和Windows最新版本号。** 页面只列出部分模型的最低版本。",
          "**免费设备端使用。** 首页称设备端听写需要Pro或Local Unlock，Mac页面则称免费的2,000词也包括它。",
          "**价格差异。** 页面没有解释商店与官网价格为何不同。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别",
        ],
        rows: [
          {
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac、Windows、Linux、iOS、Android",
            "价格／许可证": "免费增值／专有",
            "主要区别": "平台更多，支持本地和云端模型",
          },
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格／许可证": "付费／GPL-3.0源码",
            "主要区别": "一次性付费且开源",
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "开源且本地识别",
          },
        ],
        note: "价格和平台支持请以各应用官网为准；本文未与Hovor做实测比较。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能否让转写文本不发送到服务器？",
            a: "将工作流设为无语气、无翻译即可得到原始转写；或在支持Apple Intelligence的iPhone（iOS 26及以上、8GB内存）上本地格式化。",
          },
          {
            q: "iPhone键盘需要完全访问吗？",
            a: "需要。开发者称转写由Hovor应用完成。",
          },
          {
            q: "Intel Mac能用吗？",
            a: "只有不再更新的旧版下载。",
          },
          {
            q: "如何求助或导出数据？",
            a: "开发者提供support@hovor.app，预计48小时内回复。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Hovor是一款仍在更新的听写应用，确实提供设备端识别，隐私政策写得清楚。默认设置偏向云端，若希望音频和文字都留在本地，请自行设置模型和格式化，并先比较价格。我们没有测试过它。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "Hovor[首页](https://hovor.app/)、[Mac页面](https://hovor.app/mac-dictation-offline)和[iPhone页面](https://hovor.app/iphone-voice-keyboard)，2026年12月25日查阅。",
          "[隐私政策](https://hovor.app/privacy)和[服务条款](https://hovor.app/terms)，2026年12月25日查阅。",
          "[设备端Parakeet](https://hovor.app/articles/offline-dictation-parakeet)与[模型选择](https://hovor.app/articles/choose-on-device-speech-model)文章，2026年12月25日查阅。",
          "[App Store页面](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624)和[支持页面](https://hovor.app/support)，2026年12月25日查阅。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Superwhisper评测](/zh/power-local-llm/superwhisper-review)：跨电脑与手机的听写。",
          "[VoiceInk评测](/zh/power-local-llm/voiceink-review)：一次性付费的Mac听写。",
          "[Handy评测](/zh/power-local-llm/handy-review)：免费开源听写。",
          "[本地AI应用目录](/zh/directory)：完整的本地AI工具清单。",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة Hovor: الصوت محلياً وتنقيح النص في السحابة",
    seoTitle: "مراجعة Hovor: الصوت محلياً وتنقيح النص في السحابة",
    intro: "Hovor تطبيق إملاء لأجهزة Mac وiPhone، مع نسخة تجريبية لـWindows، يكتب ما تقوله داخل تطبيقات أخرى. يتم التعرف على الكلام في السحابة افتراضياً أو بنماذج على الجهاز. تستند هذه المراجعة إلى [الموقع الرسمي](https://hovor.app/) وسياسة الخصوصية وصفحة App Store، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    metaDescription: "مراجعة Hovor للإملاء على Mac وiPhone: الصوت يبقى على الجهاز، لكن تنقيح النص يتم في السحابة ما لم تغيّر الإعداد. مع الأسعار والمتطلبات.",
    twitterDescription: "مراجعة Hovor: ما يبقى على الجهاز وما يُرسل إلى خادم، ولماذا يختلف سعر App Store عن سعر الموقع.",
    audience: "مستخدمو Mac وiPhone الذين يريدون الإملاء بذكاء اصطناعي محلي ومعرفة البيانات التي تغادر الجهاز والتكلفة والمتطلبات.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Hovor",
    targetKeywords: [
      "مراجعة Hovor",
      "تطبيق الإملاء Hovor",
      "Hovor دون اتصال على Mac",
      "الإملاء على iPhone بلا إنترنت",
      "سعر Hovor",
      "خصوصية Hovor",
      "الإملاء بالأوكرانية على Mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**يستطيع Hovor تحويل كلامك إلى نص على جهاز Mac أو iPhone، لكن تنقيح النص يستخدم السحابة افتراضياً.** **تقول سياسة الخصوصية إن النص المفرَّغ يُرسل إلى Hovor وإلى Anthropic أو OpenAI ما لم توقف التنسيق أو تنسّق على الجهاز أو تضف مفتاحك الخاص.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Hovor فعلاً دون اتصال؟",
        answer: "جزئياً فقط. بعد تنزيل نموذج وتفعيله يمكن أن يتم التعرف على الكلام على الجهاز، لكنك ما زلت تحتاج إلى حساب Hovor، والسحابة هي الإعداد الافتراضي.",
        bullets: [
          "إصدار iOS رقم 2.6.18 بتاريخ 16 ديسمبر 2026.",
          "الخطة المجانية: 2,000 كلمة أسبوعياً للسحابة والجهاز معاً.",
          "إذا غاب النموذج أو كان قيد التحميل يذهب التسجيل إلى السحابة.",
          "عند التحقق كانت أسعار App Store الأمريكي أعلى من أسعار hovor.app.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install",
      },
      {
        label: "ما هو Hovor؟",
        anchor: "what-is",
      },
      {
        label: "الحصول عليه والسعر",
        anchor: "get-it",
      },
      {
        label: "المتطلبات",
        anchor: "requirements",
      },
      {
        label: "الميزات كما تصفها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use",
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovor تطبيق إملاء مغلق المصدر يفرّغ الكلام في السحابة افتراضياً ويوفّر نماذج Parakeet وWhisper قابلة للتنزيل على أجهزة Apple.",
          },
          {
            type: "plain-terms",
            text: "تضغط اختصاراً أو تبدّل لوحة المفاتيح وتتحدث، فيظهر النص في التطبيق الذي تستخدمه.",
          },
        ],
        items: [
          "الصيانة: يعرض App Store الإصدار 2.6.18 بتاريخ 16 ديسمبر 2026، فلا حاجة إلى تحذير مشروع متوقف.",
          "المنصات: Mac وiPhone وiPad؛ وWindows تجريبي.",
          "المحرك: نماذج الجهاز تنزيلات اختيارية.",
          "السعر: خطة مجانية أو اشتراك Pro أو فتح بدفعة واحدة.",
          "المطوّر: تذكر الصفحات «Made in Ukraine» واسم Kyrylo.",
        ],
        callouts: [
          {
            type: "note",
            text: "تعتمد هذه المراجعة على صفحات المطوّر وإدراج Apple. لم تثبّت PromptQuorum التطبيق ولم تفحص اتصالاته الشبكية.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**تنقيح النص:** يجري على الخادم ما لم تغيّر الإعداد، بحسب [سياسة الخصوصية](https://hovor.app/privacy).",
          "**الرجوع للسحابة:** إذا لم يُثبَّت النموذج أو تعذّر تشغيله تتم [المعالجة في السحابة](https://hovor.app/articles/offline-dictation-parakeet).",
          "**الحساب:** يلزم تسجيل الدخول قبل الإملاء حتى على الجهاز.",
          "**الأذونات:** اختصار Mac يتطلب إذن «إمكانية الوصول»، ولوحة iPhone تتطلب «الوصول الكامل».",
          "**السعر:** قارن [App Store](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624) بالموقع قبل الشراء.",
        ],
      },
      overview: {
        id: "what-is",
        title: "ما هو Hovor؟",
        content: [
          "**Hovor لوحة مفاتيح صوتية وتطبيق إملاء لـMac يسجّل كلامك ويفرّغه ويلصق الناتج في التطبيق النشط.** يضيف علامات الترقيم ونبرات للأسلوب، ويحفظ قاموساً خاصاً ومقاطع جاهزة، ويمكنه الترجمة أثناء الإملاء.",
          "يبرز المطوّر الأوكرانية بوصفها أول لغة يضبطها، ويذكر الإنجليزية والألمانية والفرنسية والإسبانية والبولندية وغيرها.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه والسعر",
        content: [
          "**مثبّت Mac متاح من [hovor.app](https://hovor.app/)، وتطبيق iPhone من App Store.**",
        ],
        columns: [
          "الخيار",
          "التفاصيل",
        ],
        rows: [
          {
            "الخيار": "Mac (Apple Silicon)",
            "التفاصيل": "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            "الخيار": "iPhone / iPad",
            "التفاصيل": "[App Store](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624)، iOS 18 أو أحدث",
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "نسخة تجريبية 64 بت من [hovor.app](https://hovor.app/)",
          },
          {
            "الخيار": "أسعار الموقع",
            "التفاصيل": "Pro بسعر $4.99 شهرياً أو $33.99 سنوياً؛ Local $19.99؛ BYOK $9.99؛ الحزمة $26.99",
          },
          {
            "الخيار": "أسعار App Store الأمريكي",
            "التفاصيل": "Pro بسعر $11.99 شهرياً أو $89.99 سنوياً؛ Local $49.99؛ BYOK $24.99؛ الحزمة $69.99",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "قُرئت قائمتا الأسعار في 25 ديسمبر 2026 وقد تتغيران. الفتح بدفعة واحدة لا يشمل الإملاء السحابي. تقول [الشروط](https://hovor.app/terms) إن Monobank يعالج مدفوعات الويب بالهريفنيا الأوكرانية.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يتطلب التعرف على الجهاز جهاز Apple حديثاً ونموذجاً منزّلاً.**",
        ],
        columns: [
          "البند",
          "ما تقوله المصادر",
        ],
        rows: [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple Silicon وmacOS 15 أو أحدث",
          },
          {
            "البند": "Mac بمعالج Intel",
            "ما تقوله المصادر": "تنزيل قديم لم يعد يُحدَّث",
          },
          {
            "البند": "iPhone أو iPad",
            "ما تقوله المصادر": "iOS 18 أو أحدث",
          },
          {
            "البند": "Parakeet على iPhone",
            "ما تقوله المصادر": "4 GB من الذاكرة أو أكثر",
          },
          {
            "البند": "Whisper على iPhone",
            "ما تقوله المصادر": "6 GB من الذاكرة أو أكثر",
          },
          {
            "البند": "Windows على الجهاز",
            "ما تقوله المصادر": "معالج يدعم AVX2؛ تجريبي",
          },
        ],
        note: "تنزيل النموذج لا يفعّله: عليك الضغط على «Activate»، ويحتفظ كل سير عمل بإعداد النموذج الخاص به.",
      },
      features: {
        id: "key-features",
        title: "الميزات كما تصفها المصادر",
        content: [
          "**هذه الميزات من صفحات المطوّر، ولم يُختبر أي منها.**",
        ],
        items: [
          "**النماذج.** يغطي Parakeet 25 لغة أوروبية وWhisper لغات أخرى.",
          "**مفتاحك.** OpenAI أو Anthropic أو نقطة وصول مخصصة مثل Ollama أو LM Studio أو vLLM.",
          "**الاجتماعات.** يضيف Local Unlock أو Pro تسجيلاً مع تمييز المتحدثين.",
          "**دون استخدام اليدين.** يمكن أن يتوقف الإملاء تلقائياً عند التوقف.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**في وضع السحابة يذهب الصوت إلى خادم Hovor، وتقول السياسة إنه يبقى في الذاكرة فقط؛ وقد تفرّغه OpenAI أو Deepgram.** ومع نموذج على الجهاز يبقى الصوت عليه.",
          "تذكر السياسة أن Hovor يخزّن بريد الحساب والقاموس والمقاطع المتزامنة وبيانات استخدام وصفية ومعرّف الجهاز والبلد المستنتج من عنوان IP، وتسمّي OVH في بولندا مستضيفاً.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات من المطوّر وليست نتائج تدقيق. كما أن بطاقة الخصوصية في App Store ذاتية التصريح ولم تتحقق منها Apple.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المتحدثون بالأوكرانية** ومن يكتبون بعدة لغات.",
          "**مستخدمو Mac وiPhone** المستعدون لتنزيل نموذج وإيقاف التنسيق أو جعله على الجهاز.",
          "**من يفضّل الدفع مرة واحدة** على الاشتراك.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**الدقة والسرعة.** ادعاءات المطوّر ولم تُختبر.",
          "**العمل دون اتصال مع وجود حساب.** لا تُذكر مدة العمل دون الاتصال بالخادم.",
          "**أحدث إصدارات Mac وWindows.** تذكر الصفحات حداً أدنى لبعض النماذج لا أحدث إصدار.",
          "**الاستخدام المجاني على الجهاز.** تقول الصفحة الرئيسية إنه يتطلب Pro أو Local Unlock، بينما تقول صفحة Mac إن الكلمات المجانية الـ2,000 تشمله.",
          "**فارق السعر.** لا تشرح الصفحات سبب اختلاف المتجر عن الموقع.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفارق الأساسي",
        ],
        rows: [
          {
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac وWindows وLinux وiOS وAndroid",
            "السعر / الرخصة": "Freemium / احتكاري",
            "الفارق الأساسي": "منصات أكثر ونماذج محلية وسحابية",
          },
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الرخصة": "مدفوع / شيفرة GPL-3.0",
            "الفارق الأساسي": "سعر لمرة واحدة مع شيفرة مفتوحة",
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفارق الأساسي": "مفتوح المصدر مع تعرّف محلي",
          },
        ],
        note: "تحقق من السعر والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل Hovor.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكنني منع إرسال النص المفرَّغ إلى خادم؟",
            a: "اضبط سير العمل دون نبرة ولا ترجمة للحصول على تفريغ خام، أو نسّق على الجهاز في iPhone يدعم Apple Intelligence (iOS 26 أو أحدث و8 GB من الذاكرة).",
          },
          {
            q: "هل تحتاج لوحة مفاتيح iPhone إلى الوصول الكامل؟",
            a: "نعم، بحسب المطوّر، ويقوم تطبيق Hovor بالتفريغ.",
          },
          {
            q: "هل يعمل على Mac بمعالج Intel؟",
            a: "عبر تنزيل قديم لم يعد يتلقى تحديثات فقط.",
          },
          {
            q: "أين أطلب المساعدة أو تصدير بياناتي؟",
            a: "يذكر المطوّر support@hovor.app مع رد متوقع خلال 48 ساعة.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Hovor تطبيق إملاء ما زال يُحدَّث، ويوفّر خياراً حقيقياً على الجهاز وسياسة خصوصية واضحة. تميل إعداداته الافتراضية إلى السحابة، فاضبط النموذج والتنسيق بنفسك إن أردت بقاء الصوت والنص محلياً، وقارن الأسعار أولاً. لم نختبره.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية](https://hovor.app/) وصفحتا [Mac](https://hovor.app/mac-dictation-offline) و[iPhone](https://hovor.app/iphone-voice-keyboard) لـHovor، في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://hovor.app/privacy) و[الشروط](https://hovor.app/terms)، في 25 ديسمبر 2026.",
          "مقالا [Parakeet على الجهاز](https://hovor.app/articles/offline-dictation-parakeet) و[اختيار النموذج](https://hovor.app/articles/choose-on-device-speech-model)، في 25 ديسمبر 2026.",
          "[صفحة App Store](https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624) و[صفحة الدعم](https://hovor.app/support)، في 25 ديسمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review): إملاء على الحاسوب والهاتف.",
          "[مراجعة VoiceInk](/ar/power-local-llm/voiceink-review): إملاء لـMac بدفعة واحدة.",
          "[مراجعة Handy](/ar/power-local-llm/handy-review): إملاء مجاني مفتوح المصدر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Hovor 리뷰: 음성은 기기에서, 문장 다듬기는 클라우드",
    seoTitle: "Hovor 리뷰: 음성은 기기에서, 문장 다듬기는 클라우드",
    intro: "Hovor는 말한 내용을 다른 앱에 입력하는 Mac·iPhone용 받아쓰기 앱이며 Windows 버전은 베타입니다. 인식은 기본적으로 클라우드에서 이뤄지고 기기 내 음성 모델도 쓸 수 있습니다. 이 리뷰는 [공식 웹사이트](https://hovor.app/), 개인정보처리방침, App Store 정보를 2026년 12월 25일에 확인한 내용에 기반합니다. PromptQuorum은 설치하거나 시험하지 않았습니다.",
    metaDescription: "Hovor는 Mac·iPhone 받아쓰기 앱입니다. 기기 내 모델을 쓰면 음성은 남지만, 설정을 바꾸지 않으면 문장 다듬기는 클라우드를 씁니다. 가격과 요구 사항을 정리합니다.",
    twitterDescription: "Hovor 리뷰: 기기에 남는 것과 서버로 가는 것, App Store 가격과 웹사이트 가격의 차이.",
    audience: "로컬 AI로 받아쓰기를 하려는 Mac·iPhone 사용자로, 기기를 벗어나는 데이터와 가격, 요구 사항을 알고 싶은 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Hovor 리뷰",
    targetKeywords: [
      "hovor 리뷰",
      "hovor 받아쓰기 앱",
      "hovor 오프라인 mac",
      "아이폰 오프라인 받아쓰기",
      "hovor 가격",
      "hovor 개인정보",
      "우크라이나어 받아쓰기 mac",
    ],
    current_models_mentioned: [
      "Parakeet",
      "Whisper",
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone",
    ],
    leadAnswerBlock: "**Hovor는 Mac이나 iPhone에서 음성을 글로 바꿀 수 있지만, 문장 다듬기는 기본적으로 클라우드를 사용합니다.** **개인정보처리방침에 따르면 서식 정리를 끄거나 기기 내 서식을 쓰거나 자신의 API 키를 넣지 않으면 받아쓴 글이 Hovor와 Anthropic 또는 OpenAI로 전송됩니다.**",
    quickAnswerTop: {
      ko: {
        question: "Hovor는 정말 오프라인으로 작동합니까?",
        answer: "일부만 그렇습니다. 모델을 내려받아 활성화하면 음성 인식은 기기에서 실행할 수 있지만, Hovor 계정이 필요하고 기본 설정은 클라우드 인식입니다.",
        bullets: [
          "iOS 버전 2.6.18, 2026년 12월 16일자입니다.",
          "무료 요금제는 주 2,000단어(클라우드와 기기 내 합산)입니다.",
          "모델이 없거나 로딩 중이면 녹음이 클라우드로 전송됩니다.",
          "확인 당시 미국 App Store 가격이 hovor.app보다 높았습니다.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "Hovor란?",
        anchor: "what-is",
      },
      {
        label: "다운로드와 가격",
        anchor: "get-it",
      },
      {
        label: "요구 사항",
        anchor: "requirements",
      },
      {
        label: "자료에 소개된 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "추천 대상",
        anchor: "who-should-use",
      },
      {
        label: "확인하지 못한 점",
        anchor: "who-should-not-use",
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "총평",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Hovor는 기본적으로 클라우드에서 받아쓰며 Apple 기기용 Parakeet·Whisper 모델을 내려받을 수 있는 비공개 소스 받아쓰기 앱입니다.",
          },
          {
            type: "plain-terms",
            text: "단축키를 누르거나 키보드를 바꾸고 말하면 사용 중인 앱에 글이 입력됩니다.",
          },
        ],
        items: [
          "유지 관리: App Store에 2026년 12월 16일 2.6.18이 있어 방치 경고는 해당하지 않습니다.",
          "플랫폼: Mac, iPhone, iPad. Windows는 베타입니다.",
          "엔진: 기기 내 모델은 선택 다운로드입니다.",
          "가격: 무료 등급, Pro 구독 또는 일회성 잠금 해제.",
          "개발자: 페이지에 \"Made in Ukraine\"과 Kyrylo가 표기되어 있습니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 개발사 페이지와 Apple 정보를 바탕으로 합니다. PromptQuorum은 Hovor를 설치하지 않았고 네트워크 통신도 조사하지 않았습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**문장 다듬기:** [개인정보처리방침](https://hovor.app/privacy)에 따르면 설정을 바꾸지 않으면 서버에서 처리합니다.",
          "**자동 전환:** 모델이 설치되지 않았거나 실행할 수 없으면 [클라우드에서 처리](https://hovor.app/articles/offline-dictation-parakeet)합니다.",
          "**계정:** 기기 내 인식에도 로그인이 필요합니다.",
          "**권한:** Mac 단축키는 손쉬운 사용, iPhone 키보드는 전체 접근이 필요합니다.",
          "**가격:** 구매 전에 [App Store](https://apps.apple.com/kr/app/id6760344624)와 웹사이트를 비교하세요.",
        ],
      },
      overview: {
        id: "what-is",
        title: "Hovor란?",
        content: [
          "**Hovor는 음성을 녹음해 받아쓴 뒤 사용 중인 앱에 붙여 넣는 음성 키보드이자 Mac 받아쓰기 앱입니다.** 문장 부호와 말투 조정, 사용자 사전과 상용구, 받아쓰며 번역하기를 지원합니다.",
          "개발사는 우크라이나어를 가장 먼저 다듬는 언어로 내세우며 영어, 독일어, 프랑스어, 스페인어, 폴란드어 등을 안내합니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "다운로드와 가격",
        content: [
          "**Mac 설치 파일은 [hovor.app](https://hovor.app/)에서, iPhone 앱은 App Store에서 받습니다.**",
        ],
        columns: [
          "항목",
          "내용",
        ],
        rows: [
          {
            "항목": "Mac (Apple Silicon)",
            "내용": "[Hovor-AppleSilicon.dmg](https://hovor.app/)",
          },
          {
            "항목": "iPhone / iPad",
            "내용": "[App Store](https://apps.apple.com/kr/app/id6760344624), iOS 18 이상",
          },
          {
            "항목": "Windows",
            "내용": "64비트 베타, [hovor.app](https://hovor.app/)",
          },
          {
            "항목": "웹사이트 가격",
            "내용": "Pro 월 $4.99 또는 연 $33.99, Local $19.99, BYOK $9.99, 묶음 $26.99",
          },
          {
            "항목": "한국 App Store 가격",
            "내용": "Pro 월 ₩11,000 또는 연 ₩89,000, Local ₩47,500, BYOK ₩27,000, 묶음 ₩68,000",
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[hovor.app/privacy](https://hovor.app/privacy)",
          },
          {
            "항목": "웹사이트",
            "내용": "[hovor.app](https://hovor.app/)",
          },
        ],
        note: "두 가격은 2026년 12월 25일에 확인했으며 바뀔 수 있습니다. 일회성 잠금 해제에는 클라우드 받아쓰기가 포함되지 않습니다. [약관](https://hovor.app/terms)에 따르면 웹 결제는 Monobank가 우크라이나 흐리우냐로 처리합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**기기 내 인식에는 비교적 최신 Apple 기기와 내려받은 모델이 필요합니다.**",
        ],
        columns: [
          "항목",
          "자료의 설명",
        ],
        rows: [
          {
            "항목": "Mac",
            "자료의 설명": "Apple Silicon, macOS 15 이상",
          },
          {
            "항목": "Intel Mac",
            "자료의 설명": "업데이트가 끝난 구버전 다운로드",
          },
          {
            "항목": "iPhone 또는 iPad",
            "자료의 설명": "iOS 18 이상",
          },
          {
            "항목": "iPhone의 Parakeet",
            "자료의 설명": "RAM 4GB 이상",
          },
          {
            "항목": "iPhone의 Whisper",
            "자료의 설명": "RAM 6GB 이상",
          },
          {
            "항목": "Windows 기기 내",
            "자료의 설명": "AVX2 지원 CPU, 베타",
          },
        ],
        note: "모델을 내려받는다고 전환되지는 않습니다. \"Activate\"를 눌러야 하며 워크플로는 각자의 모델 설정을 유지합니다.",
      },
      features: {
        id: "key-features",
        title: "자료에 소개된 기능",
        content: [
          "**아래 기능은 개발사 페이지의 설명이며 시험하지 않았습니다.**",
        ],
        items: [
          "**모델.** Parakeet은 유럽 25개 언어, Whisper는 그 밖의 언어를 지원합니다.",
          "**자기 키.** OpenAI, Anthropic 또는 Ollama, LM Studio, vLLM 같은 사용자 엔드포인트를 쓸 수 있습니다.",
          "**회의.** Local Unlock 또는 Pro로 화자 구분 녹음을 할 수 있습니다.",
          "**핸즈프리.** 말이 멈추면 자동으로 종료할 수 있습니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**클라우드 모드에서는 음성이 Hovor 서버로 가며 방침에 따르면 메모리에만 보관됩니다. OpenAI나 Deepgram이 받아쓸 수도 있습니다.** 기기 내 모델을 쓰면 음성은 기기에 남습니다.",
          "방침은 계정 이메일, 동기화된 사전과 상용구, 사용 메타데이터, 기기 식별자, IP로 추정한 국가를 저장한다고 밝히며 호스팅 업체로 폴란드의 OVH를 듭니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발사의 선언이며 감사 결과가 아닙니다. App Store 개인정보 표시도 자체 신고이며 Apple이 검증하지 않았습니다.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**우크라이나어 사용자**와 여러 언어로 글을 쓰는 분.",
          "모델을 내려받고 서식 정리를 끄거나 기기 내로 바꿀 수 있는 **Mac·iPhone 사용자**.",
          "**구독보다 일회성 결제**를 선호하는 분.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 점",
        items: [
          "**정확도와 속도.** 개발사의 주장이며 시험하지 않았습니다.",
          "**계정이 있는 상태의 오프라인 기간.** 서버 접속 없이 얼마나 작동하는지 나와 있지 않습니다.",
          "**Mac·Windows 최신 버전 번호.** 일부 모델의 최소 버전만 안내되어 있습니다.",
          "**무료 기기 내 사용.** 홈페이지는 Pro나 Local Unlock이 필요하다고 하고, Mac 페이지는 무료 2,000단어에 포함된다고 합니다.",
          "**가격 차이.** 스토어와 웹 가격이 다른 이유는 설명이 없습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이",
        ],
        rows: [
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Windows, Linux, iOS, Android",
            "가격 / 라이선스": "프리미엄 / 비공개",
            "핵심 차이": "플랫폼이 넓고 로컬·클라우드 모델",
          },
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "유료 / GPL-3.0 소스",
            "핵심 차이": "일회성 가격과 공개 소스",
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "로컬 인식 오픈 소스",
          },
        ],
        note: "가격과 지원 플랫폼은 각 앱의 공식 페이지에서 확인하세요. Hovor와 비교 시험은 하지 않았습니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "받아쓴 글이 서버로 가지 않게 할 수 있습니까?",
            a: "말투와 번역을 끄면 원문 받아쓰기가 되고, Apple Intelligence를 지원하는 iPhone(iOS 26 이상, RAM 8GB)에서는 기기 내에서 서식을 정리할 수 있습니다.",
          },
          {
            q: "iPhone 키보드에 전체 접근이 필요합니까?",
            a: "필요합니다. 개발사 설명이며 받아쓰기는 Hovor 앱이 수행합니다.",
          },
          {
            q: "Intel Mac에서 됩니까?",
            a: "업데이트가 끝난 구버전 다운로드만 있습니다.",
          },
          {
            q: "도움 요청이나 데이터 내보내기는 어디로 합니까?",
            a: "개발사는 support@hovor.app을 안내하며 48시간 내 답변을 예상합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Hovor는 기기 내 인식 옵션과 명확한 개인정보처리방침을 갖추고 계속 업데이트되는 받아쓰기 앱입니다. 기본 설정은 클라우드에 기대므로 음성과 글을 기기에 두려면 모델과 서식 설정을 직접 바꾸고, 구매 전 가격을 비교하세요. 저희는 시험하지 않았습니다.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "Hovor [홈페이지](https://hovor.app/), [Mac](https://hovor.app/mac-dictation-offline)·[iPhone](https://hovor.app/iphone-voice-keyboard) 페이지, 2026년 12월 25일 확인.",
          "[개인정보처리방침](https://hovor.app/privacy)과 [약관](https://hovor.app/terms), 2026년 12월 25일 확인.",
          "[기기 내 Parakeet](https://hovor.app/articles/offline-dictation-parakeet)과 [모델 선택](https://hovor.app/articles/choose-on-device-speech-model) 글, 2026년 12월 25일 확인.",
          "[App Store 페이지](https://apps.apple.com/kr/app/id6760344624)와 [지원 페이지](https://hovor.app/support), 2026년 12월 25일 확인.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review): 데스크톱과 모바일 받아쓰기.",
          "[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review): 일회성 결제 Mac 받아쓰기.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review): 무료 오픈 소스 받아쓰기.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
