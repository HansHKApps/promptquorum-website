// Cicada Review
// Slug: cicada-review
// Sources: cicada.indaloop.app (home and FAQ, privacy policy updated 2026-11-29) and wquguru/cicada (release v1.11.0, commits), read 2026-12-25.
// No hands-on testing.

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
    originalSource: "https://cicada.indaloop.app/en/",
    nugget: {
      angle: "hold a key, speak, and the call hears your translation",
      fact: "The official site says you hold the right Option key (right Ctrl on Windows), speak, and Cicada translates your words and plays them into the meeting through a virtual microphone.",
      sourceUrl: "https://cicada.indaloop.app/en/",
      readDate: "2027-01-01"
    },
    title: "Cicada Review: Speak, and the Call Hears Your Translation",
    seoTitle: "Cicada Review: Speak, and the Call Hears Your Translation",
    intro: "Cicada is a free, Apache-2.0 app for live subtitles, interpreting and meeting notes during calls and streams. The [official site](https://cicada.indaloop.app/en/) offers it for Mac, Windows, Linux and Android, with a public beta for iPhone and iPad.",
    metaDescription: "Cicada review: hold a key, speak your language and the call hears your translation, says the developer. Free live subtitles and notes. Setup and limits.",
    twitterDescription: "Cicada review: hold a key, speak your language and the call hears your translation, says the developer. Free live subtitles and notes. Setup and limits.",
    audience: "People who follow meetings or streams in another language and need to know where the audio goes before they use the app.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada review",
    targetKeywords: [
      "cicada review",
      "cicada live subtitles",
      "cicada app",
      "meeting translation app",
      "cicada interpreting",
      "local live subtitles"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**Cicada lets you hold a key, speak your own language and have your translation played into the call through a virtual microphone, according to the [official site](https://cicada.indaloop.app/en/).** It also shows live subtitles and writes meeting notes. Speech is recognised on the device only on Apple silicon Macs, iPhone and iPad; elsewhere audio goes to the AI service you pick.",
    quickAnswerTop: {
      en: {
        question: "What makes Cicada worth trying?",
        answer: "You hold a key, speak, and the other side of the call hears your words in their language, while you follow theirs as live subtitles, per the developer. No bot joins the meeting.",
        bullets: [
          "Free and open source under Apache 2.0.",
          "Live subtitles, interpreting and meeting notes in one app.",
          "Exports to Markdown, Word and SRT.",
          "Speech is recognised on the device only on Apple silicon Macs, iPhone and iPad."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Cicada",
        anchor: "before-you-install"
      },
      {
        label: "What Is Cicada?",
        anchor: "what-is-cicada"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Cicada",
        anchor: "setup"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
            text: "Cicada is an open-source app that turns speech from calls and streams into translated subtitles and meeting notes."
          },
          {
            type: "plain-terms",
            text: "It listens to what your computer or phone hears, shows translated text, can speak your translation into a call and writes a summary as you go."
          }
        ],
        items: [
          "Version 1.11.0 was released on 29 November 2026; the last commit on the main branch was on 21 December 2026.",
          "Licence: Apache 2.0; the app is free.",
          "Speech on device: Apple silicon Macs, iPhone and iPad.",
          "Extras: voice interpreting through a virtual microphone and speaker labels.",
          "Export: Markdown, Word and SRT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Cicada. This review rests on the official site, the privacy policy and the repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Cicada",
        content: "**Decide first where your meeting audio may go; that depends on your hardware.**",
        items: [
          "Where audio goes: per the [privacy policy](https://cicada.indaloop.app/en/privacy/), on Intel Macs, Windows, Linux and Android the sound is sent to the AI service you picked.",
          "Keys and cost: those platforms need an AI service; the site says Intel Macs need a Ling key, and quotes about 0.15 to 1 yuan (RMB) per meeting hour with 10 yuan of free credit a month.",
          "Recording law: no bot joins the call, so other people may not notice. Check the consent rules that apply to you and tell participants.",
          "Windows builds are not code-signed yet; the site says to choose More info, then Run anyway. The Mac app is notarised.",
          "Alternatives to compare: [Meetily](/power-local-llm/meetily-review), [Anarlog](/power-local-llm/anarlog-review) or [Buzz](/power-local-llm/buzz-captions-review)."
        ],
        note: "No legal advice."
      },
      overview: {
        id: "what-is-cicada",
        title: "What Is Cicada?",
        content: [
          "**Cicada listens to what your device plays, or to a room through the microphone, and shows translated subtitles as people speak.** It works with meeting apps, livestreams and podcasts, without a bot joining the call.",
          "For interpreting you hold a key, speak, and the translation is played through a virtual microphone: BlackHole on the Mac, VB-Cable on Windows and Cicada’s own on Linux. Notes list key points, decisions and to-dos, with speakers separated by voice."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Installers are on GitHub; the iPhone and iPad version is a public beta.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 or later"
          },
          {
            Option: "Windows",
            "How to get it": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10 (2004) or later, x64 or ARM64"
          },
          {
            Option: "Linux",
            "How to get it": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu 22.04 or 24.04 desktop"
          },
          {
            Option: "Android",
            "How to get it": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 or later (APK)"
          },
          {
            Option: "iPhone / iPad",
            "How to get it": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS or iPadOS 26 or later"
          },
          {
            Option: "Website",
            "How to get it": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "Version reviewed: 1.11.0, published on 29 November 2026."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Cicada",
        content: [
          "**Installers come from the official site or the GitHub releases.**"
        ],
        numberedItems: [
          "Download the installer for your system from the [1.11.0 release](https://github.com/wquguru/cicada/releases/tag/v1.11.0) and check it against checksums.txt.",
          "Mac: drag the app to Applications. Windows: run the installer; no admin rights are needed. Linux: extract the archive and run install.sh. Android: install the APK.",
          "iPhone and iPad: join the TestFlight beta.",
          "Where your platform needs one, enter an AI service key or your own server address under Settings, AI Service.",
          "To interpret, set up the virtual microphone (BlackHole on the Mac, VB-Cable on Windows), then hold the right Option key (right Ctrl on Windows) and speak."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**You can keep speech and translation on your own hardware.**"
        ],
        items: [
          "On Apple silicon Macs, speech recognition runs on the device and works without a key, per the repository.",
          "Under Settings, AI Service you can connect a self-hosted OpenAI-compatible service such as Ollama, vLLM, SGLang, Qwen3-ASR or Whisper, per the [README](https://github.com/wquguru/cicada).",
          "The site says translation, voice and recognition can each run on a different machine on your network."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**Each item comes from the official site and repository.**"
        ],
        items: [
          "**Languages.** On the Mac, any language its on-device recognition supports; elsewhere the chosen AI service recognises it.",
          "**Voices.** Natural interpreting voices cover English, Chinese, Japanese, Korean, German, French and Spanish.",
          "**Screen sharing.** On Mac, Windows and Android the notes window stays hidden; on Linux it is visible.",
          "**Own models.** Translation, voice and recognition can each use a different machine on your network."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Follow a livestream or podcast in another language with translated subtitles.",
          "Hold the talk key in a video call so the other side hears your translation.",
          "Use the microphone for an in-person or hybrid meeting.",
          "Export notes with key points and to-dos to Markdown, Word or SRT, or import a recording."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Assuming audio stays local on every platform:** it does not on Intel Macs, Windows, Linux or Android without your own server.",
          "**Relying on app audio on Android:** meeting and call apps block recording there, so the site suggests speakerphone and In person mode.",
          "**Sharing your screen on Linux:** the notes window stays visible.",
          "**Recording without telling people:** no bot joins, so others may not notice."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Transcripts, notes and recordings stay on your device or in a folder you chose, and the policy says there are no accounts, analytics or ads.** Text goes to a translation service: Google Translate without a key, or the AI service you picked.",
          "Sharing a meeting uploads it to cicada.indaloop.app until the link expires or you turn it off. The apps also check GitHub for new versions."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the developer’s statements from the privacy policy updated on 29 November 2026."
          }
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
            App: "[Meetily](/power-local-llm/meetily-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Meeting notes app with a free community edition and a paid Pro tier"
          },
          {
            App: "[Anarlog](/power-local-llm/anarlog-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Meeting notes app with free on-device use and a paid cloud plan"
          },
          {
            App: "[Buzz](/power-local-llm/buzz-captions-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Transcribes and subtitles recordings on your computer"
          }
        ],
        note: "Check current price, licence and platforms on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Cicada free?",
            a: "Yes, the app is free and open source. AI notes and natural voices use your own Ling key, and Windows, Linux and Android need an AI service."
          },
          {
            q: "Does it work with Zoom, Teams or Google Meet?",
            a: "The site says that if your computer can play the audio, Cicada supports it. On Android, meeting and call apps block recording, so the site suggests speakerphone and the In person mode."
          },
          {
            q: "Is the iPhone app in the App Store?",
            a: "Not yet. It is a public beta through Apple’s TestFlight and needs iOS or iPadOS 26."
          },
          {
            q: "Can I use my own server?",
            a: "Yes. The site says translation, voice and recognition can run on your own machines, and local network addresses need no key."
          },
          {
            q: "Does Cicada keep meeting audio on my device?",
            a: "On Apple silicon Macs, iPhone and iPad speech is recognised on the device unless you choose an AI service for it. On Intel Macs, Windows, Linux and Android the privacy policy says sound is sent in short pieces to the service you selected. Recognised text goes to a translation service."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Cicada is worth a look if you want free live subtitles, spoken interpreting and notes across meeting apps, especially on an Apple silicon Mac where speech is recognised locally. On Windows, Linux, Android or an Intel Mac, treat it as a tool that sends audio to a service, unless you run your own. Get consent before you record anyone."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — features, requirements and FAQ, checked 1 January 2027.",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — data handling, updated 29 November 2026.",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — published 29 November 2026.",
          "[GitHub](https://github.com/wquguru/cicada) — source code and Apache 2.0 licence."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Meetily](/power-local-llm/meetily-review) — local-first meeting transcription and notes.",
          "[Anarlog](/power-local-llm/anarlog-review) — an AI notepad for meetings with on-device options.",
          "[Buzz](/power-local-llm/buzz-captions-review) — transcription and subtitles on your own computer.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Cicada Review: Speak, and the Call Hears Your Translation",
      description: "Cicada review: hold a key, speak your language and the call hears your translation, says the developer. Free live subtitles and notes. Setup and limits.",
      url: "https://www.promptquorum.com/power-local-llm/cicada-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "People who want live subtitles, interpreting and meeting notes across meeting apps"
      },
      about: [
        {
          "@type": "Thing",
          name: "Cicada"
        },
        {
          "@type": "Thing",
          name: "Live subtitles"
        },
        {
          "@type": "Thing",
          name: "Speech recognition"
        },
        {
          "@type": "Thing",
          name: "Meeting notes"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cicada-review"
      },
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
          name: "Cicada Review",
          item: "https://www.promptquorum.com/power-local-llm/cicada-review"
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
    title: "Cicada Review: Sprechen, der Anruf hört die Übersetzung",
    seoTitle: "Cicada Review: Sprechen, der Anruf hört die Übersetzung",
    intro: "Cicada ist eine kostenlose Apache-2.0-App für Live-Untertitel, Dolmetschen und Meeting-Notizen bei Anrufen und Streams. Die [offizielle Seite](https://cicada.indaloop.app/en/) bietet sie für Mac, Windows, Linux und Android an, für iPhone und iPad als öffentliche Beta.",
    metaDescription: "Cicada Review: Taste halten, sprechen, und die Gegenseite hört laut Entwickler die Übersetzung. Kostenlose Untertitel und Notizen. Einrichtung und Grenzen.",
    twitterDescription: "Cicada Review: Taste halten, sprechen, und die Gegenseite hört laut Entwickler die Übersetzung. Kostenlose Untertitel und Notizen. Einrichtung und Grenzen.",
    audience: "Alle, die Meetings oder Streams in einer anderen Sprache verfolgen und vor der Nutzung wissen wollen, wohin das Audio geht.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada review",
    targetKeywords: [
      "cicada review",
      "cicada live untertitel",
      "cicada app",
      "meeting übersetzung app",
      "cicada dolmetschen",
      "lokale live untertitel"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**Mit Cicada halten Sie eine Taste, sprechen in Ihrer Sprache, und Ihre Übersetzung wird laut [offizieller Seite](https://cicada.indaloop.app/en/) über ein virtuelles Mikrofon in den Anruf gespielt.** Dazu kommen Live-Untertitel und Meeting-Notizen. Auf dem Gerät wird Sprache nur auf Macs mit Apple Silicon, iPhone und iPad erkannt; sonst geht das Audio an den gewählten KI-Dienst.",
    quickAnswerTop: {
      de: {
        question: "Warum lohnt sich Cicada?",
        answer: "Sie halten eine Taste und sprechen, und die Gegenseite hört Ihre Worte laut Entwickler in ihrer Sprache, während Sie deren Beiträge als Live-Untertitel verfolgen. Kein Bot tritt dem Meeting bei.",
        bullets: [
          "Kostenlos und quelloffen unter Apache 2.0.",
          "Live-Untertitel, Dolmetschen und Notizen in einer App.",
          "Export nach Markdown, Word und SRT.",
          "Zur Erkennung bleibt Audio nur auf Macs mit Apple Silicon, iPhone und iPad auf dem Gerät."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Cicada installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Cicada?",
        anchor: "what-is-cicada"
      },
      {
        label: "Download und Installation",
        anchor: "get-it"
      },
      {
        label: "Cicada einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Konkurrenten und Alternativen",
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
        label: "Weiterführende Artikel",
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
            text: "Cicada ist eine quelloffene App, die Sprache aus Anrufen und Streams in übersetzte Untertitel und Notizen verwandelt."
          },
          {
            type: "plain-terms",
            text: "Sie hört mit, was Rechner oder Telefon abspielen, zeigt übersetzten Text, kann Ihre Übersetzung in den Anruf sprechen und schreibt laufend eine Zusammenfassung."
          }
        ],
        items: [
          "Version 1.11.0 erschien am 29. November 2026; der letzte Commit auf dem Hauptzweig stammt vom 21. Dezember 2026.",
          "Lizenz: Apache 2.0; die App ist kostenlos.",
          "Spracherkennung auf dem Gerät: Macs mit Apple Silicon, iPhone und iPad.",
          "Extras: Dolmetschen über ein virtuelles Mikrofon und Sprecherzuordnung.",
          "Export: Markdown, Word und SRT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Cicada nicht selbst getestet. Diese Rezension stützt sich auf die offizielle Seite, die Datenschutzerklärung und das Repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Cicada installieren",
        content: "**Entscheiden Sie zuerst, wohin Ihr Meeting-Audio gehen darf; das hängt von Ihrer Hardware ab.**",
        items: [
          "Wohin das Audio geht: Laut [Datenschutzerklärung](https://cicada.indaloop.app/en/privacy/) wird der Ton auf Intel-Macs, Windows, Linux und Android an den gewählten KI-Dienst gesendet.",
          "Schlüssel und Kosten: Diese Plattformen brauchen einen KI-Dienst; laut Website brauchen Intel-Macs einen Ling-Schlüssel, genannt werden etwa 0,15 bis 1 Yuan (RMB) pro Meeting-Stunde bei 10 Yuan Gratisguthaben im Monat.",
          "Aufzeichnungsrecht: Kein Bot tritt dem Anruf bei, andere merken die Aufnahme womöglich nicht. Prüfen Sie die für Sie geltenden Einwilligungsregeln und informieren Sie die Teilnehmenden.",
          "Die Windows-Builds sind noch nicht signiert; laut Website wählt man Weitere Informationen und dann Trotzdem ausführen. Die Mac-App ist notarisiert.",
          "Alternativen zum Vergleich: [Meetily](/de/power-local-llm/meetily-review), [Anarlog](/de/power-local-llm/anarlog-review) oder [Buzz](/de/power-local-llm/buzz-captions-review)."
        ],
        note: "Keine Rechtsberatung."
      },
      overview: {
        id: "what-is-cicada",
        title: "Was ist Cicada?",
        content: [
          "**Cicada hört mit, was Ihr Gerät abspielt, oder über das Mikrofon in einen Raum, und zeigt beim Sprechen übersetzte Untertitel.** Es funktioniert mit Meeting-Apps, Livestreams und Podcasts, ohne dass ein Bot beitritt.",
          "Zum Dolmetschen halten Sie eine Taste, sprechen, und die Übersetzung läuft über ein virtuelles Mikrofon: BlackHole auf dem Mac, VB-Cable unter Windows, unter Linux ein eigenes. Die Notizen nennen Kernpunkte, Entscheidungen und Aufgaben, Sprecher werden nach Stimme getrennt."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Installation",
        content: [
          "**Installer liegen auf GitHub; die Version für iPhone und iPad ist eine öffentliche Beta.**"
        ],
        columns: [
          "Variante",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Variante: "macOS",
            "So bekommen Sie es": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 oder neuer"
          },
          {
            Variante: "Windows",
            "So bekommen Sie es": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10 (2004) oder neuer, x64 oder ARM64"
          },
          {
            Variante: "Linux",
            "So bekommen Sie es": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu-Desktop 22.04 oder 24.04"
          },
          {
            Variante: "Android",
            "So bekommen Sie es": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 oder neuer (APK)"
          },
          {
            Variante: "iPhone / iPad",
            "So bekommen Sie es": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS bzw. iPadOS 26 oder neuer"
          },
          {
            Variante: "Website",
            "So bekommen Sie es": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            Variante: "Quellcode",
            "So bekommen Sie es": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "Geprüfte Version: 1.11.0, veröffentlicht am 29. November 2026."
      },
      setup: {
        id: "setup",
        title: "Cicada einrichten",
        content: [
          "**Installer gibt es auf der offiziellen Seite und in den GitHub-Releases.**"
        ],
        numberedItems: [
          "Laden Sie den Installer für Ihr System aus [Release 1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) und prüfen Sie ihn gegen checksums.txt.",
          "Mac: App in den Programme-Ordner ziehen. Windows: Installer starten, Adminrechte sind nicht nötig. Linux: Archiv entpacken und install.sh ausführen. Android: APK installieren.",
          "iPhone und iPad: der TestFlight-Beta beitreten.",
          "Wo Ihre Plattform einen braucht, tragen Sie unter Einstellungen, KI-Dienst einen Schlüssel oder die Adresse Ihres Servers ein.",
          "Zum Dolmetschen das virtuelle Mikrofon einrichten (BlackHole auf dem Mac, VB-Cable unter Windows), dann die rechte Wahltaste (unter Windows die rechte Strg-Taste) halten und sprechen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: [
          "**Spracherkennung und Übersetzung können auf eigener Hardware bleiben.**"
        ],
        items: [
          "Auf Macs mit Apple Silicon läuft die Spracherkennung laut Repository auf dem Gerät und ohne Schlüssel.",
          "Unter Einstellungen, KI-Dienst lässt sich laut [README](https://github.com/wquguru/cicada) ein selbst gehosteter, OpenAI-kompatibler Dienst wie Ollama, vLLM, SGLang, Qwen3-ASR oder Whisper anbinden.",
          "Laut Website können Übersetzung, Stimme und Erkennung auf verschiedenen Rechnern im eigenen Netz laufen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Jeder Punkt stammt von der offiziellen Seite und aus dem Repository.**"
        ],
        items: [
          "**Sprachen.** Am Mac alle Sprachen, die die Erkennung auf dem Gerät unterstützt; sonst erkennt sie der gewählte KI-Dienst.",
          "**Stimmen.** Natürliche Dolmetschstimmen für Englisch, Chinesisch, Japanisch, Koreanisch, Deutsch, Französisch und Spanisch.",
          "**Bildschirmfreigabe.** Auf Mac, Windows und Android bleibt das Notizfenster verborgen, unter Linux ist es sichtbar.",
          "**Eigene Modelle.** Übersetzung, Stimme und Erkennung können je auf einem anderen Rechner im Netz laufen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Einem Livestream oder Podcast in anderer Sprache mit übersetzten Untertiteln folgen.",
          "Im Videoanruf die Sprechtaste halten, damit die Gegenseite Ihre Übersetzung hört.",
          "Das Mikrofon für ein Treffen vor Ort oder ein hybrides Meeting nutzen.",
          "Notizen mit Kernpunkten und To-dos nach Markdown, Word oder SRT exportieren oder eine Aufnahme importieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Annehmen, das Audio bleibe überall lokal:** Auf Intel-Macs, Windows, Linux und Android ist das ohne eigenen Server nicht so.",
          "**Auf App-Audio unter Android setzen:** Meeting- und Anruf-Apps blockieren dort die Aufnahme; die Website empfiehlt Lautsprecher und den Modus für Treffen vor Ort.",
          "**Unter Linux den Bildschirm teilen:** Das Notizfenster bleibt sichtbar.",
          "**Ohne Hinweis aufzeichnen:** Kein Bot tritt bei, andere merken es womöglich nicht."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Transkripte, Notizen und Aufnahmen bleiben auf Ihrem Gerät oder in einem gewählten Ordner, und laut Erklärung gibt es keine Konten, Analytik oder Werbung.** Text geht an einen Übersetzungsdienst: ohne Schlüssel an Google Translate, sonst an den gewählten KI-Dienst.",
          "Beim Teilen eines Meetings wird es bis zum Ablauf oder Abschalten des Links auf cicada.indaloop.app hochgeladen. Die Apps prüfen außerdem GitHub auf neue Versionen."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Entwicklers aus der Datenschutzerklärung vom 29. November 2026."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Meetily](/de/power-local-llm/meetily-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Notiz-App mit freier Community-Edition und bezahltem Pro-Tarif"
          },
          {
            App: "[Anarlog](/de/power-local-llm/anarlog-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Notiz-App mit kostenloser Nutzung auf dem Gerät und bezahltem Cloud-Tarif"
          },
          {
            App: "[Buzz](/de/power-local-llm/buzz-captions-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Transkribiert und untertitelt Aufnahmen auf dem eigenen Rechner"
          }
        ],
        note: "Prüfen Sie aktuellen Preis, Lizenz und Plattformen auf den Seiten der jeweiligen Apps."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Cicada kostenlos?",
            a: "Ja, die App ist kostenlos und quelloffen. KI-Notizen und natürliche Stimmen nutzen Ihren eigenen Ling-Schlüssel; Windows, Linux und Android brauchen einen KI-Dienst."
          },
          {
            q: "Funktioniert es mit Zoom, Teams oder Google Meet?",
            a: "Laut Website unterstützt Cicada alles, was Ihr Rechner abspielt. Unter Android blockieren Meeting- und Anruf-Apps die Aufnahme; empfohlen werden Lautsprecher und der Modus In person."
          },
          {
            q: "Gibt es die iPhone-App im App Store?",
            a: "Noch nicht. Es ist eine öffentliche Beta über Apples TestFlight und braucht iOS oder iPadOS 26."
          },
          {
            q: "Kann ich einen eigenen Server nutzen?",
            a: "Ja. Laut Website können Übersetzung, Stimme und Erkennung auf eigenen Rechnern laufen; Adressen im lokalen Netz brauchen keinen Schlüssel."
          },
          {
            q: "Bleibt das Meeting-Audio bei Cicada auf meinem Gerät?",
            a: "Auf Macs mit Apple Silicon, iPhone und iPad wird Sprache auf dem Gerät erkannt, sofern Sie dafür keinen KI-Dienst wählen. Auf Intel-Macs, Windows, Linux und Android wird der Ton laut Datenschutzerklärung in kurzen Stücken an den gewählten Dienst gesendet. Der erkannte Text geht an einen Übersetzungsdienst."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Cicada lohnt einen Blick für kostenlose Live-Untertitel, Dolmetschen und Notizen über Meeting-Apps hinweg, vor allem auf einem Mac mit Apple Silicon, wo Sprache lokal erkannt wird. Unter Windows, Linux, Android oder auf Intel-Macs sendet es Audio an einen Dienst, sofern Sie keinen eigenen betreiben. Holen Sie vor Aufnahmen die Einwilligung ein."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — Funktionen, Voraussetzungen und FAQ, geprüft am 1. Januar 2027.",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — Datenverarbeitung, Stand 29. November 2026.",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — veröffentlicht am 29. November 2026.",
          "[GitHub](https://github.com/wquguru/cicada) — Quellcode und Apache-2.0-Lizenz."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Meetily](/de/power-local-llm/meetily-review) — lokale Transkription und Notizen für Meetings.",
          "[Anarlog](/de/power-local-llm/anarlog-review) — ein KI-Notizblock für Meetings mit Optionen auf dem Gerät.",
          "[Buzz](/de/power-local-llm/buzz-captions-review) — Transkription und Untertitel auf dem eigenen Rechner.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña de Cicada: habla y la llamada oye tu traducción",
    seoTitle: "Reseña de Cicada: habla y la llamada oye tu traducción",
    intro: "Cicada es una app gratuita con licencia Apache 2.0 para subtítulos en directo, interpretación y notas de reuniones en llamadas y emisiones. La [web oficial](https://cicada.indaloop.app/en/) la ofrece para Mac, Windows, Linux y Android, con una beta pública para iPhone y iPad.",
    metaDescription: "Reseña de Cicada: mantén una tecla, habla y la llamada oye tu traducción, según el autor. Subtítulos en directo y notas gratis. Instalación y límites.",
    twitterDescription: "Reseña de Cicada: mantén una tecla, habla y la llamada oye tu traducción, según el autor. Subtítulos en directo y notas gratis. Instalación y límites.",
    audience: "Quienes siguen reuniones o emisiones en otro idioma y quieren saber a dónde va el audio antes de usar la app.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada análisis",
    targetKeywords: [
      "cicada análisis",
      "cicada subtítulos en directo",
      "cicada app",
      "app traducción de reuniones",
      "cicada interpretación",
      "subtítulos en local"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**Con Cicada mantienes una tecla, hablas en tu idioma y tu traducción suena en la llamada a través de un micrófono virtual, según la [web oficial](https://cicada.indaloop.app/en/).** También muestra subtítulos en directo y redacta notas. La voz solo se reconoce en el propio dispositivo en Mac con Apple Silicon, iPhone y iPad; en los demás, el audio va al servicio de IA que elijas.",
    quickAnswerTop: {
      es: {
        question: "¿Por qué probar Cicada?",
        answer: "Mantienes una tecla y hablas, y la otra persona oye tus palabras en su idioma mientras tú sigues las suyas como subtítulos, según el autor. Ningún bot entra en la reunión.",
        bullets: [
          "Gratis y de código abierto con Apache 2.0.",
          "Subtítulos, interpretación y notas en una sola app.",
          "Exporta a Markdown, Word y SRT.",
          "La voz solo se reconoce en el dispositivo en Mac con Apple Silicon, iPhone y iPad."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Cicada",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Cicada?",
        anchor: "what-is-cicada"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Cicada",
        anchor: "setup"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
            text: "Cicada es una app de código abierto que convierte el habla de llamadas y emisiones en subtítulos traducidos y notas."
          },
          {
            type: "plain-terms",
            text: "Escucha lo que suena en tu ordenador o teléfono, muestra el texto traducido, puede decir tu traducción en la llamada y redacta un resumen sobre la marcha."
          }
        ],
        items: [
          "La versión 1.11.0 se publicó el 29 de noviembre de 2026; el último commit de la rama principal es del 21 de diciembre de 2026.",
          "Licencia: Apache 2.0; la app es gratuita.",
          "Reconocimiento en el equipo: Mac con Apple silicon, iPhone y iPad.",
          "Extras: interpretación por un micrófono virtual y etiquetas de interlocutor.",
          "Exportación: Markdown, Word y SRT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Cicada por sí mismo. Esta reseña se basa en la web oficial, la política de privacidad y el repositorio."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Cicada",
        content: "**Decide primero a dónde puede ir el audio de tus reuniones; depende de tu equipo.**",
        items: [
          "Dónde va el audio: según la [política de privacidad](https://cicada.indaloop.app/en/privacy/), en Mac con Intel, Windows, Linux y Android el sonido se envía al servicio de IA elegido.",
          "Claves y coste: esas plataformas necesitan un servicio de IA; el sitio indica que los Mac con Intel requieren una clave de Ling y cita entre 0,15 y 1 yuan (RMB) por hora de reunión, con 10 yuanes gratis al mes.",
          "Ley sobre grabaciones: ningún bot entra en la llamada, así que otras personas pueden no notarlo. Comprueba las normas de consentimiento que te afecten y avisa a los participantes.",
          "Las versiones de Windows aún no están firmadas; el sitio indica pulsar Más información y Ejecutar de todas formas. La app de Mac está notarizada.",
          "Alternativas para comparar: [Meetily](/es/power-local-llm/meetily-review), [Anarlog](/es/power-local-llm/anarlog-review) o [Buzz](/es/power-local-llm/buzz-captions-review)."
        ],
        note: "Sin asesoramiento legal."
      },
      overview: {
        id: "what-is-cicada",
        title: "¿Qué es Cicada?",
        content: [
          "**Cicada escucha lo que reproduce tu equipo, o una sala por el micrófono, y muestra subtítulos traducidos mientras hablan.** Funciona con apps de reuniones, directos y pódcast sin que entre ningún bot.",
          "Para interpretar mantienes una tecla, hablas y la traducción suena por un micrófono virtual: BlackHole en Mac, VB-Cable en Windows y uno propio en Linux. Las notas recogen puntos clave, decisiones y tareas, separando a los interlocutores por la voz."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Los instaladores están en GitHub; la versión para iPhone y iPad es una beta pública.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 o posterior"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10 (2004) o posterior, x64 o ARM64"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu de escritorio 22.04 o 24.04"
          },
          {
            "Opción": "Android",
            "Cómo conseguirlo": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 o posterior (APK)"
          },
          {
            "Opción": "iPhone / iPad",
            "Cómo conseguirlo": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS o iPadOS 26 o posterior"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "Versión revisada: 1.11.0, publicada el 29 de noviembre de 2026."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Cicada",
        content: [
          "**Los instaladores están en la web oficial o en las versiones de GitHub.**"
        ],
        numberedItems: [
          "Descarga el instalador de tu sistema desde la [versión 1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) y compruébalo con checksums.txt.",
          "Mac: arrastra la app a Aplicaciones. Windows: ejecuta el instalador, sin permisos de administrador. Linux: extrae el archivo y ejecuta install.sh. Android: instala el APK.",
          "iPhone y iPad: únete a la beta de TestFlight.",
          "Si tu plataforma lo necesita, introduce en Ajustes, Servicio de IA, una clave o la dirección de tu servidor.",
          "Para interpretar, configura el micrófono virtual (BlackHole en Mac, VB-Cable en Windows), mantén la tecla Opción derecha (Ctrl derecha en Windows) y habla."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**El reconocimiento y la traducción pueden quedarse en tu hardware.**"
        ],
        items: [
          "En Mac con Apple Silicon el reconocimiento de voz funciona en el dispositivo y sin clave, según el repositorio.",
          "En Ajustes, Servicio de IA, el [README](https://github.com/wquguru/cicada) indica que puedes conectar un servicio propio compatible con OpenAI, como Ollama, vLLM, SGLang, Qwen3-ASR o Whisper.",
          "Según la web, la traducción, la voz y el reconocimiento pueden ejecutarse en equipos distintos de tu red."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Cada punto procede de la web oficial y del repositorio.**"
        ],
        items: [
          "**Idiomas.** En Mac, cualquiera que admita su reconocimiento en el equipo; en el resto lo reconoce el servicio de IA elegido.",
          "**Voces.** Voces naturales de interpretación en inglés, chino, japonés, coreano, alemán, francés y español.",
          "**Pantalla compartida.** En Mac, Windows y Android la ventana de notas queda oculta; en Linux se ve.",
          "**Modelos propios.** Traducción, voz y reconocimiento pueden usar cada uno un equipo distinto de tu red."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Seguir un directo o un pódcast en otro idioma con subtítulos traducidos.",
          "Mantener la tecla de hablar en una videollamada para que la otra parte oiga tu traducción.",
          "Usar el micrófono en una reunión presencial o híbrida.",
          "Exportar notas con puntos clave y tareas a Markdown, Word o SRT, o importar una grabación."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Suponer que el audio se queda en local en todas partes:** no ocurre en Mac con Intel, Windows, Linux ni Android sin un servidor propio.",
          "**Contar con el audio de las apps en Android:** las apps de reunión bloquean la grabación; la web sugiere altavoz y el modo presencial.",
          "**Compartir pantalla en Linux:** la ventana de notas queda visible.",
          "**Grabar sin avisar:** ningún bot entra, así que otros pueden no notarlo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Transcripciones, notas y grabaciones se quedan en tu equipo o en la carpeta que elijas, y la política dice que no hay cuentas, analítica ni anuncios.** El texto va a un servicio de traducción: Google Translate sin clave, o el servicio de IA elegido.",
          "Al compartir una reunión se sube a cicada.indaloop.app hasta que el enlace caduque o lo desactives. Las apps también consultan GitHub por versiones nuevas."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador según la política de privacidad actualizada el 29 de noviembre de 2026."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Meetily](/es/power-local-llm/meetily-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "App de notas de reunión con edición comunitaria gratis y plan Pro de pago"
          },
          {
            App: "[Anarlog](/es/power-local-llm/anarlog-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "App de notas con uso gratis en el equipo y plan en la nube de pago"
          },
          {
            App: "[Buzz](/es/power-local-llm/buzz-captions-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Transcribe y subtitula grabaciones en tu ordenador"
          }
        ],
        note: "Consulta el precio, la licencia y las plataformas actuales en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cicada es gratis?",
            a: "Sí, la app es gratuita y de código abierto. Las notas con IA y las voces naturales usan tu propia clave de Ling, y Windows, Linux y Android necesitan un servicio de IA."
          },
          {
            q: "¿Funciona con Zoom, Teams o Google Meet?",
            a: "El sitio dice que si tu ordenador reproduce el audio, Cicada lo admite. En Android las apps de reunión y llamada bloquean la grabación; recomienda altavoz y el modo In person."
          },
          {
            q: "¿La app de iPhone está en la App Store?",
            a: "Todavía no. Es una beta pública mediante TestFlight de Apple y requiere iOS o iPadOS 26."
          },
          {
            q: "¿Puedo usar mi propio servidor?",
            a: "Sí. Según el sitio, traducción, voz y reconocimiento pueden ejecutarse en tus equipos, y las direcciones de red local no necesitan clave."
          },
          {
            q: "¿Cicada mantiene el audio de las reuniones en mi dispositivo?",
            a: "En Mac con Apple Silicon, iPhone y iPad la voz se reconoce en el dispositivo salvo que elijas un servicio de IA para ello. En Mac con Intel, Windows, Linux y Android, la política de privacidad dice que el sonido se envía en fragmentos cortos al servicio elegido. El texto reconocido va a un servicio de traducción."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Cicada merece una prueba si quieres subtítulos en directo, interpretación y notas gratis en distintas apps de reunión, sobre todo en un Mac con Apple Silicon, donde la voz se reconoce en local. En Windows, Linux, Android o un Mac con Intel, trátalo como una herramienta que envía audio a un servicio, salvo que uses el tuyo. Pide consentimiento antes de grabar."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — funciones, requisitos y preguntas frecuentes, consultado el 1 de enero de 2027.",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — tratamiento de datos, actualizada el 29 de noviembre de 2026.",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — publicada el 29 de noviembre de 2026.",
          "[GitHub](https://github.com/wquguru/cicada) — código fuente y licencia Apache 2.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Meetily](/es/power-local-llm/meetily-review) — transcripción y notas de reuniones con prioridad local.",
          "[Anarlog](/es/power-local-llm/anarlog-review) — un bloc de notas con IA para reuniones con opciones en el equipo.",
          "[Buzz](/es/power-local-llm/buzz-captions-review) — transcripción y subtítulos en tu propio ordenador.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Cicada, avis : parlez, l’appel entend votre traduction",
    seoTitle: "Cicada, avis : parlez, l’appel entend votre traduction",
    intro: "Cicada est une application gratuite sous Apache 2.0 pour les sous-titres en direct, l’interprétation et les comptes rendus pendant les appels et les diffusions. Le [site officiel](https://cicada.indaloop.app/en/) la propose pour Mac, Windows, Linux et Android, avec une bêta publique sur iPhone et iPad.",
    metaDescription: "Avis Cicada : maintenez une touche, parlez, et l’appel entend votre traduction, selon l’auteur. Sous-titres et notes gratuits. Installation et limites.",
    twitterDescription: "Avis Cicada : maintenez une touche, parlez, et l’appel entend votre traduction, selon l’auteur. Sous-titres et notes gratuits. Installation et limites.",
    audience: "Ceux qui suivent des réunions ou des diffusions dans une autre langue et veulent savoir où part l’audio avant d’utiliser l’appli.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada avis",
    targetKeywords: [
      "cicada avis",
      "cicada sous-titres en direct",
      "cicada application",
      "traduction de réunion",
      "cicada interprétation",
      "sous-titres en local"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**Avec Cicada, vous maintenez une touche, parlez dans votre langue et votre traduction est diffusée dans l’appel par un micro virtuel, selon le [site officiel](https://cicada.indaloop.app/en/).** L’application affiche aussi des sous-titres en direct et rédige des notes. La parole n’est reconnue sur l’appareil que sur les Mac Apple Silicon, iPhone et iPad ; ailleurs, l’audio part vers le service d’IA choisi.",
    quickAnswerTop: {
      fr: {
        question: "Pourquoi essayer Cicada ?",
        answer: "Vous maintenez une touche et parlez, et votre interlocuteur entend vos mots dans sa langue pendant que vous suivez les siens en sous-titres, selon l’auteur. Aucun robot ne rejoint la réunion.",
        bullets: [
          "Gratuit et open source sous Apache 2.0.",
          "Sous-titres, interprétation et notes dans une seule application.",
          "Export en Markdown, Word et SRT.",
          "La parole n’est reconnue sur l’appareil que sur Mac Apple Silicon, iPhone et iPad."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Cicada",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Cicada ?",
        anchor: "what-is-cicada"
      },
      {
        label: "Où le télécharger",
        anchor: "get-it"
      },
      {
        label: "Installer Cicada",
        anchor: "setup"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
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
            text: "Cicada est une application open source qui transforme la parole d’appels et de diffusions en sous-titres traduits et en notes."
          },
          {
            type: "plain-terms",
            text: "Elle écoute ce que joue votre ordinateur ou téléphone, affiche le texte traduit, peut dire votre traduction dans l’appel et rédige un résumé au fil de l’eau."
          }
        ],
        items: [
          "La version 1.11.0 est sortie le 29 novembre 2026 ; le dernier commit de la branche principale date du 21 décembre 2026.",
          "Licence : Apache 2.0 ; l’application est gratuite.",
          "Reconnaissance sur l’appareil : Mac Apple silicon, iPhone et iPad.",
          "Compléments : interprétation via un micro virtuel et identification des intervenants.",
          "Export : Markdown, Word et SRT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé Cicada lui-même. Cet avis s’appuie sur le site officiel, la politique de confidentialité et le dépôt."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Cicada",
        content: "**Décidez d’abord où l’audio de vos réunions peut aller ; cela dépend de votre matériel.**",
        items: [
          "Où va l’audio : selon la [politique de confidentialité](https://cicada.indaloop.app/en/privacy/), sur Mac Intel, Windows, Linux et Android, le son est envoyé au service d’IA choisi.",
          "Clés et coût : ces plateformes exigent un service d’IA ; le site précise que les Mac Intel demandent une clé Ling et annonce environ 0,15 à 1 yuan (RMB) par heure de réunion, avec 10 yuans de crédit offert par mois.",
          "Droit de l’enregistrement : aucun robot ne rejoint l’appel, les autres peuvent ne rien remarquer. Vérifiez les règles de consentement applicables et prévenez les participants.",
          "Les versions Windows ne sont pas encore signées ; le site indique Informations complémentaires puis Exécuter quand même. L’appli Mac est notariée.",
          "Alternatives à comparer : [Meetily](/fr/power-local-llm/meetily-review), [Anarlog](/fr/power-local-llm/anarlog-review) ou [Buzz](/fr/power-local-llm/buzz-captions-review)."
        ],
        note: "Aucun conseil juridique."
      },
      overview: {
        id: "what-is-cicada",
        title: "Qu’est-ce que Cicada ?",
        content: [
          "**Cicada écoute ce que joue votre appareil, ou une salle par le micro, et affiche des sous-titres traduits pendant que l’on parle.** Il fonctionne avec les applis de réunion, les directs et les podcasts, sans robot dans l’appel.",
          "Pour interpréter, vous maintenez une touche, parlez, et la traduction passe par un micro virtuel : BlackHole sur Mac, VB-Cable sous Windows, le sien sous Linux. Les notes listent points clés, décisions et tâches, les intervenants étant distingués à la voix."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où le télécharger",
        content: [
          "**Les installateurs sont sur GitHub ; la version iPhone et iPad est une bêta publique.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 ou ultérieur"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10 (2004) ou ultérieur, x64 ou ARM64"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu de bureau 22.04 ou 24.04"
          },
          {
            Option: "Android",
            "Comment l’obtenir": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 ou ultérieur (APK)"
          },
          {
            Option: "iPhone / iPad",
            "Comment l’obtenir": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS ou iPadOS 26 ou ultérieur"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "Version examinée : 1.11.0, publiée le 29 novembre 2026."
      },
      setup: {
        id: "setup",
        title: "Installer Cicada",
        content: [
          "**Les installateurs viennent du site officiel ou des versions GitHub.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur de votre système depuis la [version 1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) et vérifiez-le avec checksums.txt.",
          "Mac : glissez l’app dans Applications. Windows : lancez l’installateur, sans droits administrateur. Linux : extrayez l’archive et exécutez install.sh. Android : installez l’APK.",
          "iPhone et iPad : rejoignez la bêta TestFlight.",
          "Si votre plateforme l’exige, saisissez dans Réglages, Service d’IA, une clé ou l’adresse de votre serveur.",
          "Pour interpréter, configurez le micro virtuel (BlackHole sur Mac, VB-Cable sous Windows), puis maintenez la touche Option droite (Ctrl droite sous Windows) et parlez."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**La reconnaissance et la traduction peuvent rester sur votre matériel.**"
        ],
        items: [
          "Sur Mac Apple Silicon, la reconnaissance vocale tourne sur l’appareil sans clé, selon le dépôt.",
          "Dans Réglages, Service d’IA, le [README](https://github.com/wquguru/cicada) indique qu’on peut brancher un service auto-hébergé compatible OpenAI comme Ollama, vLLM, SGLang, Qwen3-ASR ou Whisper.",
          "Selon le site, traduction, voix et reconnaissance peuvent tourner sur des machines différentes de votre réseau."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Chaque point vient du site officiel et du dépôt.**"
        ],
        items: [
          "**Langues.** Sur Mac, toutes celles que gère la reconnaissance sur l’appareil ; ailleurs, le service d’IA choisi les reconnaît.",
          "**Voix.** Voix d’interprétation naturelles en anglais, chinois, japonais, coréen, allemand, français et espagnol.",
          "**Partage d’écran.** Sur Mac, Windows et Android la fenêtre de notes reste masquée ; sous Linux elle est visible.",
          "**Modèles personnels.** Traduction, voix et reconnaissance peuvent chacune tourner sur une machine différente du réseau."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Suivre un direct ou un podcast dans une autre langue avec des sous-titres traduits.",
          "Maintenir la touche de parole en visio pour que l’autre entende votre traduction.",
          "Utiliser le micro pour une réunion en présentiel ou hybride.",
          "Exporter les notes avec points clés et tâches en Markdown, Word ou SRT, ou importer un enregistrement."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Croire que l’audio reste local partout :** ce n’est pas le cas sur Mac Intel, Windows, Linux ou Android sans votre propre serveur.",
          "**Compter sur le son des applications sous Android :** les applis d’appel bloquent l’enregistrement ; le site conseille le haut-parleur et le mode en présentiel.",
          "**Partager l’écran sous Linux :** la fenêtre des notes reste visible.",
          "**Enregistrer sans prévenir :** aucun robot ne rejoint, les autres peuvent ne pas le remarquer."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Transcriptions, notes et enregistrements restent sur votre appareil ou dans le dossier choisi, et la politique indique qu’il n’y a ni compte, ni mesure d’audience, ni publicité.** Le texte part vers un service de traduction : Google Translate sans clé, sinon le service d’IA choisi.",
          "Partager une réunion la téléverse sur cicada.indaloop.app jusqu’à expiration ou désactivation du lien. Les applications consultent aussi GitHub pour les nouvelles versions."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations du développeur, tirées de la politique de confidentialité mise à jour le 29 novembre 2026."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            App: "[Meetily](/fr/power-local-llm/meetily-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Notes de réunion avec édition communautaire gratuite et offre Pro payante"
          },
          {
            App: "[Anarlog](/fr/power-local-llm/anarlog-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Notes de réunion gratuites sur l’appareil et offre cloud payante"
          },
          {
            App: "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcrit et sous-titre des enregistrements sur votre ordinateur"
          }
        ],
        note: "Vérifiez le prix, la licence et les plateformes actuels sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Cicada est-il gratuit ?",
            a: "Oui, l’application est gratuite et open source. Les notes par IA et les voix naturelles utilisent votre clé Ling, et Windows, Linux et Android nécessitent un service d’IA."
          },
          {
            q: "Fonctionne-t-il avec Zoom, Teams ou Google Meet ?",
            a: "Le site indique que tout audio joué par votre ordinateur est pris en charge. Sous Android, les applis d’appel bloquent l’enregistrement ; il conseille le haut-parleur et le mode In person."
          },
          {
            q: "L’appli iPhone est-elle sur l’App Store ?",
            a: "Pas encore. C’est une bêta publique via TestFlight d’Apple, qui exige iOS ou iPadOS 26."
          },
          {
            q: "Puis-je utiliser mon propre serveur ?",
            a: "Oui. Selon le site, traduction, voix et reconnaissance peuvent tourner sur vos machines, et les adresses du réseau local ne demandent aucune clé."
          },
          {
            q: "Cicada garde-t-il l’audio des réunions sur mon appareil ?",
            a: "Sur Mac Apple Silicon, iPhone et iPad, la parole est reconnue sur l’appareil sauf si vous choisissez un service d’IA pour cela. Sur Mac Intel, Windows, Linux et Android, la politique de confidentialité indique que le son est envoyé par petits fragments au service choisi. Le texte reconnu part vers un service de traduction."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Cicada mérite un essai pour des sous-titres en direct, une interprétation et des notes gratuits avec toutes les applications de réunion, surtout sur un Mac Apple Silicon où la parole est reconnue localement. Sous Windows, Linux, Android ou sur Mac Intel, considérez qu’il envoie l’audio à un service, sauf si vous hébergez le vôtre. Obtenez le consentement avant d’enregistrer."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — fonctions, configuration requise et FAQ, consulté le 1 janvier 2027.",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — traitement des données, mise à jour le 29 novembre 2026.",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — publiée le 29 novembre 2026.",
          "[GitHub](https://github.com/wquguru/cicada) — code source et licence Apache 2.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Meetily](/fr/power-local-llm/meetily-review) — transcription et notes de réunion d’abord en local.",
          "[Anarlog](/fr/power-local-llm/anarlog-review) — un bloc-notes IA pour réunions avec options sur l’appareil.",
          "[Buzz](/fr/power-local-llm/buzz-captions-review) — transcription et sous-titres sur votre ordinateur.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Cicadaレビュー：話すと通話に訳が流れる無料アプリ",
    seoTitle: "Cicadaレビュー：話すと通話に訳が流れる無料アプリ",
    intro: "Cicadaは、通話や配信の字幕表示、通訳、議事録作成を行うApache 2.0の無料アプリです。[公式サイト](https://cicada.indaloop.app/en/)ではMac、Windows、Linux、Android版と、iPhone・iPad向けの公開ベータ版を配布しています。",
    metaDescription: "Cicadaレビュー：開発者によると、キーを押して話すと相手に訳が流れます。字幕と議事録も作れる無料アプリです。導入手順と音声の送信先を解説します。",
    twitterDescription: "Cicadaレビュー：開発者によると、キーを押して話すと相手に訳が流れます。字幕と議事録も作れる無料アプリです。導入手順と音声の送信先を解説します。",
    audience: "外国語の会議や配信を追いかけたい人で、使う前に音声の送り先を知りたい人向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada レビュー",
    targetKeywords: [
      "cicada レビュー",
      "cicada ライブ字幕",
      "cicada アプリ",
      "会議 翻訳 アプリ",
      "cicada 通訳"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**[公式サイト](https://cicada.indaloop.app/en/)によると、Cicadaはキーを押しながら自分の言葉で話すと、訳した音声が仮想マイク経由で通話に流れます。**リアルタイム字幕と議事録にも対応します。端末内で音声認識されるのはApple Silicon Mac、iPhone、iPadのみで、その他では選んだAIサービスに音声が送られます。",
    quickAnswerTop: {
      ja: {
        question: "Cicadaを試す理由は何ですか？",
        answer: "開発者によれば、キーを押して話すと相手には相手の言語で聞こえ、相手の発言はリアルタイム字幕で追えます。会議にボットは参加しません。",
        bullets: [
          "Apache 2.0の無料オープンソース。",
          "字幕、通訳、議事録を1つのアプリで。",
          "Markdown、Word、SRTに書き出し可能。",
          "端末内で音声認識されるのはApple Silicon Mac、iPhone、iPadのみ。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Cicadaをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Cicadaとは？",
        anchor: "what-is-cicada"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Cicadaの導入手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデル",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替ツール",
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
            text: "Cicadaは、通話や配信の音声を翻訳字幕と議事録に変えるオープンソースアプリです。"
          },
          {
            type: "plain-terms",
            text: "パソコンやスマートフォンの音を聞き取り、翻訳を表示し、自分の発言の訳を通話に流し、要約も作ります。"
          }
        ],
        items: [
          "バージョン1.11.0は2026年11月29日公開、メインブランチの最新コミットは2026年12月21日です。",
          "ライセンスはApache 2.0で、アプリは無料です。",
          "端末内認識はApple silicon搭載Mac、iPhone、iPadです。",
          "仮想マイクによる通訳と話者の区別に対応します。",
          "書き出し形式はMarkdown、Word、SRTです。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはCicadaを実機で試していません。本レビューは公式サイト、プライバシーポリシー、リポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Cicadaをインストールする前に",
        content: "**まず会議の音声をどこに送ってよいかを決めてください。端末の種類で変わります。**",
        items: [
          "音声の送信先：[プライバシーポリシー](https://cicada.indaloop.app/en/privacy/)によると、Intel Mac、Windows、Linux、Androidでは音声が選んだAIサービスに送られます。",
          "キーと費用：これらの環境にはAIサービスが必要です。サイトによるとIntel MacにはLingのキーが必要で、費用は会議1時間あたり約0.15〜1元（人民元）、毎月10元の無料枠があります。",
          "録音の法令：ボットが参加しないため、相手は気づかないことがあります。適用される同意のルールを確認し、参加者に伝えてください。",
          "Windows版はまだ署名されておらず、サイトは「詳細情報」から「実行」を選ぶよう案内しています。Mac版はApple公証済みです。",
          "比較候補：[Meetily](/ja/power-local-llm/meetily-review)、[Anarlog](/ja/power-local-llm/anarlog-review)、[Buzz](/ja/power-local-llm/buzz-captions-review)。"
        ],
        note: "法的助言ではありません。"
      },
      overview: {
        id: "what-is-cicada",
        title: "Cicadaとは？",
        content: [
          "**Cicadaは端末で再生される音、またはマイクで拾う室内の声を聞き取り、話している間に翻訳字幕を表示します。** 会議アプリ、ライブ配信、ポッドキャストで使え、ボットは参加しません。",
          "通訳はキーを押しながら話すと、訳が仮想マイクから流れます。MacではBlackHole、WindowsではVB-Cable、Linuxでは独自のマイクを使います。議事録には要点、決定事項、ToDoがまとまり、声で話者を区別します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**インストーラーはGitHubにあります。iPhone・iPad版は公開ベータです。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "macOS",
            "入手方法": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4以降"
          },
          {
            "項目": "Windows",
            "入手方法": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10（2004）以降、x64またはARM64"
          },
          {
            "項目": "Linux",
            "入手方法": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu 22.04 / 24.04デスクトップ"
          },
          {
            "項目": "Android",
            "入手方法": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10以降（APK）"
          },
          {
            "項目": "iPhone / iPad",
            "入手方法": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS / iPadOS 26以降"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "確認したバージョン：1.11.0（2026年11月29日公開）。"
      },
      setup: {
        id: "setup",
        title: "Cicadaの導入手順",
        content: [
          "**インストーラーは公式サイトかGitHubのリリースから入手します。**"
        ],
        numberedItems: [
          "[1.11.0のリリース](https://github.com/wquguru/cicada/releases/tag/v1.11.0)から使用OS向けのインストーラーを取得し、checksums.txtと照合します。",
          "Macはアプリを「アプリケーション」にドラッグ。Windowsはインストーラーを実行（管理者権限は不要）。Linuxは展開してinstall.shを実行。AndroidはAPKをインストール。",
          "iPhoneとiPadはTestFlightのベータに参加します。",
          "必要な環境では「設定」の「AIサービス」にキーか自分のサーバーのアドレスを入力します。",
          "通訳するには仮想マイク（MacはBlackHole、WindowsはVB-Cable）を設定し、右Optionキー（Windowsは右Ctrl）を押しながら話します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル",
        content: [
          "**認識と翻訳を自分の機器内で完結させることもできます。**"
        ],
        items: [
          "リポジトリによると、Apple Silicon Macでは音声認識が端末内で動き、キーは不要です。",
          "[README](https://github.com/wquguru/cicada)によると、「設定」の「AIサービス」でOllama、vLLM、SGLang、Qwen3-ASR、Whisperなど自前のOpenAI互換サービスを接続できます。",
          "公式サイトによると、翻訳、音声、認識はネットワーク上の別々のマシンで動かせます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**各項目は公式サイトとリポジトリに基づきます。**"
        ],
        items: [
          "**言語。** Macでは端末内認識が対応する全言語、それ以外は選んだAIサービスが認識します。",
          "**音声。** 通訳の自然な音声は英語、中国語、日本語、韓国語、ドイツ語、フランス語、スペイン語に対応します。",
          "**画面共有。** Mac、Windows、Androidではメモ画面が映りませんが、Linuxでは映ります。",
          "**自前のモデル。** 翻訳、音声、認識をネットワーク内の別々の機器に割り当てられます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "外国語の配信やポッドキャストを翻訳字幕で追う。",
          "ビデオ通話で通話キーを押し、相手に訳した音声を届ける。",
          "対面やハイブリッド会議でマイクを使う。",
          "要点とToDoをMarkdown、Word、SRTに書き出す、または録音を読み込む。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**どの環境でも音声が端末内に残ると思う：**Intel Mac、Windows、Linux、Androidでは自前サーバーがなければ送信されます。",
          "**Androidでアプリ音声を当てにする：**会議・通話アプリは録音を遮断するため、公式サイトはスピーカー通話と対面モードを勧めています。",
          "**Linuxで画面共有する：**議事録ウィンドウが見えたままになります。",
          "**告知せずに録音する：**ボットが参加しないため、相手が気づかないことがあります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**文字起こし、メモ、録音は端末か指定フォルダに残り、ポリシーによるとアカウント、解析、広告はありません。** テキストは翻訳サービスに送られます。キーがなければGoogle翻訳、あれば選んだAIサービスです。",
          "会議を共有すると、リンクの期限切れか停止までcicada.indaloop.appにアップロードされます。アプリはGitHubで新版も確認します。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは2026年11月29日更新のプライバシーポリシーにある開発者の説明です。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "無料のコミュニティ版と有料のPro版がある議事録アプリ"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "端末内利用は無料、クラウドは有料の議事録アプリ"
          },
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "手元で録音を文字起こしして字幕にするアプリ"
          }
        ],
        note: "価格、ライセンス、対応環境の最新情報は各アプリのページでご確認ください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Cicadaは無料ですか？",
            a: "はい、無料のオープンソースです。AI議事録と自然な音声には自分のLingキーを使い、Windows、Linux、AndroidにはAIサービスが必要です。"
          },
          {
            q: "Zoom、Teams、Google Meetで使えますか？",
            a: "サイトによると、パソコンで再生できる音なら対応します。Androidでは通話アプリが録音を遮るため、スピーカーにして対面モード（In person）を使うよう案内しています。"
          },
          {
            q: "iPhone版はApp Storeにありますか？",
            a: "まだありません。AppleのTestFlightで配る公開ベータで、iOS / iPadOS 26が必要です。"
          },
          {
            q: "自分のサーバーは使えますか？",
            a: "はい。翻訳、音声、認識は自分の機器で動かせ、LAN内のアドレスにはキーが不要とされています。"
          },
          {
            q: "Cicadaは会議の音声を端末内に保ちますか？",
            a: "Apple Silicon Mac、iPhone、iPadでは、AIサービスでの認識を選ばない限り端末内で認識します。Intel Mac、Windows、Linux、Androidでは、プライバシーポリシーによると音声が短く区切られて選んだサービスに送られます。認識されたテキストは翻訳サービスに送られます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "複数の会議アプリで無料の字幕、通訳、議事録を使いたいなら試す価値があります。特に音声を端末内で認識するApple Silicon Macに向いています。Windows、Linux、Android、Intel Macでは、自前のサービスを使わない限り音声を外部サービスに送るツールと考えてください。録音の前に同意を得ましょう。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — 機能、動作環境、FAQ（2027年1月1日確認）。",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — データの扱い（2026年11月29日更新）。",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — 2026年11月29日公開。",
          "[GitHub](https://github.com/wquguru/cicada) — ソースコードとApache 2.0ライセンス。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Meetily](/ja/power-local-llm/meetily-review) — ローカル重視の会議文字起こしとメモ。",
          "[Anarlog](/ja/power-local-llm/anarlog-review) — 端末内処理も選べる会議向けAIノート。",
          "[Buzz](/ja/power-local-llm/buzz-captions-review) — 手元で行う文字起こしと字幕作成。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    title: "Análise do Cicada: fale e a ligação ouve sua tradução",
    seoTitle: "Análise do Cicada: fale e a ligação ouve sua tradução",
    intro: "O Cicada é um app gratuito sob Apache 2.0 para legendas ao vivo, interpretação e notas de reunião em chamadas e transmissões. O [site oficial](https://cicada.indaloop.app/en/) oferece versões para Mac, Windows, Linux e Android, com beta pública para iPhone e iPad.",
    metaDescription: "Análise do Cicada: segure uma tecla, fale e a ligação ouve sua tradução, segundo o autor. Legendas ao vivo e notas grátis. Instalação e limites de uso.",
    twitterDescription: "Análise do Cicada: segure uma tecla, fale e a ligação ouve sua tradução, segundo o autor. Legendas ao vivo e notas grátis. Instalação e limites de uso.",
    audience: "Quem acompanha reuniões ou transmissões em outro idioma e quer saber para onde vai o áudio antes de usar o app.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada análise",
    targetKeywords: [
      "cicada análise",
      "cicada legendas ao vivo",
      "cicada app",
      "tradução de reuniões",
      "cicada interpretação",
      "legendas locais"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**Com o Cicada, você segura uma tecla, fala no seu idioma e a tradução é reproduzida na ligação por um microfone virtual, segundo o [site oficial](https://cicada.indaloop.app/en/).** Ele também mostra legendas ao vivo e escreve notas. A fala só é reconhecida no próprio aparelho em Macs com Apple Silicon, iPhone e iPad; nos demais, o áudio vai para o serviço de IA escolhido.",
    quickAnswerTop: {
      pt: {
        question: "Por que experimentar o Cicada?",
        answer: "Você segura uma tecla e fala, e a outra pessoa ouve suas palavras no idioma dela enquanto você acompanha as dela em legendas, segundo o autor. Nenhum bot entra na reunião.",
        bullets: [
          "Gratuito e de código aberto sob Apache 2.0.",
          "Legendas, interpretação e notas em um só app.",
          "Exporta para Markdown, Word e SRT.",
          "A fala só é reconhecida no aparelho em Macs com Apple Silicon, iPhone e iPad."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Cicada",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Cicada?",
        anchor: "what-is-cicada"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Cicada",
        anchor: "setup"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
        label: "Leitura relacionada",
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
            text: "O Cicada é um app de código aberto que transforma a fala de chamadas e transmissões em legendas traduzidas e notas."
          },
          {
            type: "plain-terms",
            text: "Ele ouve o que toca no computador ou celular, mostra o texto traduzido, pode falar sua tradução na chamada e escreve um resumo em andamento."
          }
        ],
        items: [
          "A versão 1.11.0 saiu em 29 de novembro de 2026; o último commit do ramo principal é de 21 de dezembro de 2026.",
          "Licença: Apache 2.0; o app é gratuito.",
          "Reconhecimento no aparelho: Macs com Apple silicon, iPhone e iPad.",
          "Extras: interpretação por microfone virtual e identificação de falantes.",
          "Exportação: Markdown, Word e SRT."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o Cicada na prática. Esta análise se baseia no site oficial, na política de privacidade e no repositório."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Cicada",
        content: "**Decida primeiro para onde o áudio das reuniões pode ir; isso depende do seu aparelho.**",
        items: [
          "Para onde vai o áudio: segundo a [política de privacidade](https://cicada.indaloop.app/en/privacy/), em Macs com Intel, Windows, Linux e Android o som é enviado ao serviço de IA escolhido.",
          "Chaves e custo: essas plataformas precisam de um serviço de IA; o site diz que Macs Intel exigem uma chave Ling e cita cerca de 0,15 a 1 yuan (RMB) por hora de reunião, com 10 yuans grátis por mês.",
          "Lei sobre gravações: nenhum bot entra na chamada, então os outros podem não perceber. Confira as regras de consentimento aplicáveis e avise os participantes.",
          "As versões para Windows ainda não têm assinatura; o site orienta clicar em Mais informações e Executar assim mesmo. O app do Mac é autenticado pela Apple.",
          "Alternativas para comparar: [Meetily](/pt/power-local-llm/meetily-review), [Anarlog](/pt/power-local-llm/anarlog-review) ou [Buzz](/pt/power-local-llm/buzz-captions-review)."
        ],
        note: "Sem aconselhamento jurídico."
      },
      overview: {
        id: "what-is-cicada",
        title: "O que é o Cicada?",
        content: [
          "**O Cicada ouve o que o aparelho reproduz, ou uma sala pelo microfone, e mostra legendas traduzidas enquanto falam.** Funciona com apps de reunião, lives e podcasts, sem bot na chamada.",
          "Para interpretar, você segura uma tecla, fala, e a tradução sai por um microfone virtual: BlackHole no Mac, VB-Cable no Windows e um próprio no Linux. As notas trazem pontos principais, decisões e tarefas, separando os falantes pela voz."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Os instaladores estão no GitHub; a versão para iPhone e iPad é uma beta pública.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 ou posterior"
          },
          {
            "Opção": "Windows",
            "Como obter": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10 (2004) ou posterior, x64 ou ARM64"
          },
          {
            "Opção": "Linux",
            "Como obter": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu desktop 22.04 ou 24.04"
          },
          {
            "Opção": "Android",
            "Como obter": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 ou posterior (APK)"
          },
          {
            "Opção": "iPhone / iPad",
            "Como obter": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS ou iPadOS 26 ou posterior"
          },
          {
            "Opção": "Site",
            "Como obter": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "Versão analisada: 1.11.0, publicada em 29 de novembro de 2026."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Cicada",
        content: [
          "**Os instaladores estão no site oficial ou nas versões do GitHub.**"
        ],
        numberedItems: [
          "Baixe o instalador do seu sistema na [versão 1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) e confira com o checksums.txt.",
          "Mac: arraste o app para Aplicativos. Windows: rode o instalador, sem permissão de administrador. Linux: extraia o arquivo e rode install.sh. Android: instale o APK.",
          "iPhone e iPad: entre na beta do TestFlight.",
          "Se a sua plataforma exigir, informe em Ajustes, Serviço de IA, uma chave ou o endereço do seu servidor.",
          "Para interpretar, configure o microfone virtual (BlackHole no Mac, VB-Cable no Windows), segure a tecla Option direita (Ctrl direito no Windows) e fale."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**Reconhecimento e tradução podem ficar no seu hardware.**"
        ],
        items: [
          "Em Macs com Apple Silicon o reconhecimento de fala roda no aparelho e sem chave, segundo o repositório.",
          "Em Ajustes, Serviço de IA, o [README](https://github.com/wquguru/cicada) diz que dá para conectar um serviço próprio compatível com OpenAI, como Ollama, vLLM, SGLang, Qwen3-ASR ou Whisper.",
          "Segundo o site, tradução, voz e reconhecimento podem rodar em máquinas diferentes da sua rede."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Cada item vem do site oficial e do repositório.**"
        ],
        items: [
          "**Idiomas.** No Mac, todos os que o reconhecimento no aparelho suporta; nos demais, o serviço de IA escolhido reconhece.",
          "**Vozes.** Vozes naturais de interpretação em inglês, chinês, japonês, coreano, alemão, francês e espanhol.",
          "**Compartilhamento de tela.** No Mac, Windows e Android a janela de notas fica oculta; no Linux aparece.",
          "**Modelos próprios.** Tradução, voz e reconhecimento podem usar cada um uma máquina diferente da rede."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Acompanhar uma transmissão ou podcast em outro idioma com legendas traduzidas.",
          "Segurar a tecla de fala numa videochamada para o outro lado ouvir sua tradução.",
          "Usar o microfone em uma reunião presencial ou híbrida.",
          "Exportar notas com pontos principais e tarefas para Markdown, Word ou SRT, ou importar uma gravação."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Achar que o áudio fica local em qualquer lugar:** não é o caso em Macs com Intel, Windows, Linux ou Android sem servidor próprio.",
          "**Contar com o áudio dos apps no Android:** os apps de chamada bloqueiam a gravação; o site sugere viva-voz e o modo presencial.",
          "**Compartilhar a tela no Linux:** a janela de notas fica visível.",
          "**Gravar sem avisar:** nenhum bot entra, e os outros podem não perceber."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Transcrições, notas e gravações ficam no aparelho ou na pasta escolhida, e a política diz que não há contas, análise de uso nem anúncios.** O texto vai a um serviço de tradução: Google Translate sem chave, ou o serviço de IA escolhido.",
          "Compartilhar uma reunião a envia para cicada.indaloop.app até o link expirar ou ser desativado. Os apps também consultam o GitHub por novas versões."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor na política de privacidade atualizada em 29 de novembro de 2026."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Meetily](/pt/power-local-llm/meetily-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "App de notas com edição comunitária gratuita e plano Pro pago"
          },
          {
            App: "[Anarlog](/pt/power-local-llm/anarlog-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "App de notas com uso gratuito no aparelho e plano na nuvem pago"
          },
          {
            App: "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcreve e legenda gravações no seu computador"
          }
        ],
        note: "Confira preço, licença e plataformas atuais na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Cicada é gratuito?",
            a: "Sim, o app é gratuito e de código aberto. Notas com IA e vozes naturais usam sua chave Ling, e Windows, Linux e Android precisam de um serviço de IA."
          },
          {
            q: "Funciona com Zoom, Teams ou Google Meet?",
            a: "O site diz que, se o computador reproduz o áudio, o Cicada atende. No Android, apps de reunião e chamada bloqueiam a gravação; ele sugere viva-voz e o modo In person."
          },
          {
            q: "O app de iPhone está na App Store?",
            a: "Ainda não. É uma beta pública pelo TestFlight da Apple e requer iOS ou iPadOS 26."
          },
          {
            q: "Posso usar meu próprio servidor?",
            a: "Sim. Segundo o site, tradução, voz e reconhecimento podem rodar nas suas máquinas, e endereços da rede local não pedem chave."
          },
          {
            q: "O Cicada mantém o áudio das reuniões no meu aparelho?",
            a: "Em Macs com Apple Silicon, iPhone e iPad a fala é reconhecida no aparelho, a menos que você escolha um serviço de IA para isso. Em Macs com Intel, Windows, Linux e Android, a política de privacidade diz que o som é enviado em pequenos trechos ao serviço escolhido. O texto reconhecido vai para um serviço de tradução."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Cicada vale a pena se você quer legendas ao vivo, interpretação e notas grátis em vários apps de reunião, principalmente num Mac com Apple Silicon, onde a fala é reconhecida localmente. No Windows, Linux, Android ou Mac com Intel, trate-o como uma ferramenta que envia áudio a um serviço, a menos que você rode o seu. Peça consentimento antes de gravar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — recursos, requisitos e FAQ, consultado em 1 de janeiro de 2027.",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — tratamento de dados, atualizada em 29 de novembro de 2026.",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — publicada em 29 de novembro de 2026.",
          "[GitHub](https://github.com/wquguru/cicada) — código-fonte e licença Apache 2.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Meetily](/pt/power-local-llm/meetily-review) — transcrição e notas de reunião com foco local.",
          "[Anarlog](/pt/power-local-llm/anarlog-review) — um bloco de notas com IA para reuniões com opções no aparelho.",
          "[Buzz](/pt/power-local-llm/buzz-captions-review) — transcrição e legendas no seu próprio computador.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Cicada: تحدّث فتسمع المكالمة ترجمتك",
    seoTitle: "مراجعة Cicada: تحدّث فتسمع المكالمة ترجمتك",
    intro: "Cicada تطبيق مجاني برخصة Apache 2.0 للترجمة المكتوبة الفورية والترجمة المنطوقة وملاحظات الاجتماعات أثناء المكالمات والبث. يوفّره [الموقع الرسمي](https://cicada.indaloop.app/en/) لأنظمة Mac وWindows وLinux وAndroid، مع نسخة تجريبية عامة لأجهزة iPhone وiPad.",
    metaDescription: "مراجعة Cicada: اضغط مفتاحًا وتحدّث فتسمع المكالمة ترجمتك، وفق المطوّر. ترجمة فورية وملاحظات مجانًا. التثبيت ووجهة الصوت وحدود الاستخدام.",
    twitterDescription: "مراجعة Cicada: اضغط مفتاحًا وتحدّث فتسمع المكالمة ترجمتك، وفق المطوّر. ترجمة فورية وملاحظات مجانًا. التثبيت ووجهة الصوت وحدود الاستخدام.",
    audience: "من يتابع اجتماعات أو بثًا بلغة أخرى ويريد معرفة وجهة الصوت قبل استخدام التطبيق.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة cicada",
    targetKeywords: [
      "مراجعة cicada",
      "cicada ترجمة مباشرة",
      "تطبيق cicada",
      "ترجمة الاجتماعات",
      "cicada ترجمة فورية"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**بحسب [الموقع الرسمي](https://cicada.indaloop.app/en/)، تضغط في Cicada مفتاحًا وتتحدث بلغتك فتُشغَّل ترجمتك في المكالمة عبر ميكروفون افتراضي.** كما يعرض ترجمة مكتوبة مباشرة ويكتب ملاحظات الاجتماع. يُتعرَّف على الكلام داخل الجهاز فقط على أجهزة Mac بمعالج Apple Silicon وiPhone وiPad، وفي غيرها يُرسل الصوت إلى خدمة الذكاء الاصطناعي التي تختارها.",
    quickAnswerTop: {
      ar: {
        question: "لماذا تجرّب Cicada؟",
        answer: "تضغط مفتاحًا وتتحدث فيسمع الطرف الآخر كلامك بلغته وتتابع أنت كلامه ترجمةً مكتوبة، وفق المطوّر. ولا ينضم أي بوت إلى الاجتماع.",
        bullets: [
          "مجاني ومفتوح المصدر برخصة Apache 2.0.",
          "ترجمة مكتوبة ومنطوقة وملاحظات في تطبيق واحد.",
          "تصدير إلى Markdown وWord وSRT.",
          "يُتعرَّف على الكلام داخل الجهاز فقط على Mac بمعالج Apple Silicon وiPhone وiPad."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Cicada",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Cicada؟",
        anchor: "what-is-cicada"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت Cicada",
        anchor: "setup"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات",
        anchor: "key-features"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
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
            text: "Cicada تطبيق مفتوح المصدر يحوّل كلام المكالمات والبث إلى ترجمة نصية وملاحظات."
          },
          {
            type: "plain-terms",
            text: "يستمع إلى ما يشغّله حاسوبك أو هاتفك، ويعرض النص المترجم، ويمكنه نطق ترجمتك في المكالمة، ويكتب ملخصًا أثناء ذلك."
          }
        ],
        items: [
          "صدر الإصدار 1.11.0 في 29 نوفمبر 2026، وآخر commit على الفرع الرئيسي بتاريخ 21 ديسمبر 2026.",
          "الرخصة Apache 2.0 والتطبيق مجاني.",
          "التعرف على الجهاز: أجهزة Mac بشرائح Apple silicon وiPhone وiPad.",
          "إضافات: ترجمة منطوقة عبر ميكروفون افتراضي وتمييز المتحدثين.",
          "التصدير: Markdown وWord وSRT."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum تطبيق Cicada عمليًا. تستند هذه المراجعة إلى الموقع الرسمي وسياسة الخصوصية والمستودع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Cicada",
        content: "**قرّر أولًا إلى أين يجوز أن يذهب صوت اجتماعاتك، فذلك يتوقف على جهازك.**",
        items: [
          "وجهة الصوت: بحسب [سياسة الخصوصية](https://cicada.indaloop.app/en/privacy/)، يُرسل الصوت على Intel Mac وWindows وLinux وAndroid إلى خدمة الذكاء الاصطناعي التي اخترتها.",
          "المفاتيح والتكلفة: تحتاج هذه المنصات إلى خدمة ذكاء اصطناعي. يقول الموقع إن أجهزة Intel تتطلب مفتاح Ling، ويذكر نحو 0.15 إلى 1 يوان (RMB) لكل ساعة اجتماع مع رصيد مجاني قدره 10 يوانات شهريًا.",
          "قانون التسجيل: لا ينضم أي روبوت إلى المكالمة، فقد لا يلاحظ الآخرون. تحقّق من قواعد الموافقة المطبّقة عليك وأبلغ المشاركين.",
          "إصدارات Windows غير موقّعة بعد، ويوجّه الموقع إلى اختيار معلومات إضافية ثم التشغيل على أي حال. تطبيق Mac موثّق من Apple.",
          "بدائل للمقارنة: [Meetily](/ar/power-local-llm/meetily-review) أو [Anarlog](/ar/power-local-llm/anarlog-review) أو [Buzz](/ar/power-local-llm/buzz-captions-review)."
        ],
        note: "ليست استشارة قانونية."
      },
      overview: {
        id: "what-is-cicada",
        title: "ما هو Cicada؟",
        content: [
          "**يستمع Cicada إلى ما يشغّله جهازك، أو إلى قاعة عبر الميكروفون، ويعرض ترجمة نصية أثناء الكلام.** يعمل مع تطبيقات الاجتماعات والبث المباشر والبودكاست دون انضمام روبوت.",
          "للترجمة المنطوقة تضغط مفتاحًا وتتكلم فتُبَث الترجمة عبر ميكروفون افتراضي: BlackHole على Mac وVB-Cable على Windows وميكروفون خاص به على Linux. تسرد الملاحظات النقاط والقرارات والمهام مع تمييز المتحدثين بأصواتهم."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**المثبّتات على GitHub، ونسخة iPhone وiPad تجريبية عامة.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 أو أحدث"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10 (2004) أو أحدث، x64 أو ARM64"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu لسطح المكتب 22.04 أو 24.04"
          },
          {
            "الخيار": "Android",
            "طريقة الحصول": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 أو أحدث (APK)"
          },
          {
            "الخيار": "iPhone / iPad",
            "طريقة الحصول": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS أو iPadOS 26 أو أحدث"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "الإصدار المراجَع: 1.11.0، المنشور في 29 نوفمبر 2026."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Cicada",
        content: [
          "**تتوفر المثبّتات في الموقع الرسمي أو إصدارات GitHub.**"
        ],
        numberedItems: [
          "نزّل مثبّت نظامك من [الإصدار 1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) وتحقق منه عبر checksums.txt.",
          "Mac: اسحب التطبيق إلى مجلد التطبيقات. Windows: شغّل المثبّت دون صلاحيات المسؤول. Linux: فك الأرشيف وشغّل install.sh. Android: ثبّت ملف APK.",
          "iPhone وiPad: انضم إلى النسخة التجريبية في TestFlight.",
          "إن احتاجت منصتك ذلك، أدخل في الإعدادات، خدمة الذكاء الاصطناعي، مفتاحًا أو عنوان خادمك.",
          "للترجمة المنطوقة جهّز الميكروفون الافتراضي (BlackHole على Mac وVB-Cable على Windows) ثم اضغط مفتاح Option الأيمن (Ctrl الأيمن على Windows) وتحدّث."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يمكن أن يبقى التعرف والترجمة على عتادك.**"
        ],
        items: [
          "بحسب المستودع يعمل التعرف على الكلام داخل أجهزة Mac بمعالج Apple Silicon دون مفتاح.",
          "ووفق [README](https://github.com/wquguru/cicada) يمكنك في الإعدادات ربط خدمة مستضافة ذاتيًا ومتوافقة مع OpenAI مثل Ollama أو vLLM أو SGLang أو Qwen3-ASR أو Whisper.",
          "يقول الموقع إن الترجمة والصوت والتعرف يمكن أن تعمل على أجهزة مختلفة في شبكتك."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**كل بند مأخوذ من الموقع الرسمي والمستودع.**"
        ],
        items: [
          "**اللغات.** على Mac كل لغة يدعمها التعرف على الجهاز، وفي غيره تتعرف عليها خدمة الذكاء الاصطناعي المختارة.",
          "**الأصوات.** أصوات طبيعية للترجمة المنطوقة بالإنجليزية والصينية واليابانية والكورية والألمانية والفرنسية والإسبانية.",
          "**مشاركة الشاشة.** على Mac وWindows وAndroid تبقى نافذة الملاحظات مخفية، وعلى Linux تظهر.",
          "**نماذجك الخاصة.** يمكن أن تعمل الترجمة والصوت والتعرف كلٌّ على جهاز مختلف في شبكتك."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "متابعة بث أو بودكاست بلغة أخرى بترجمة مكتوبة.",
          "الضغط على مفتاح التحدث في مكالمة مرئية ليسمع الطرف الآخر ترجمتك.",
          "استخدام الميكروفون في اجتماع حضوري أو مختلط.",
          "تصدير الملاحظات بالنقاط الرئيسية والمهام إلى Markdown أو Word أو SRT، أو استيراد تسجيل."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**افتراض بقاء الصوت محليًا في كل مكان:** ليس الأمر كذلك على Intel Mac وWindows وLinux وAndroid دون خادم خاص.",
          "**الاعتماد على صوت التطبيقات في Android:** تحجب تطبيقات الاجتماعات التسجيل، ويقترح الموقع مكبر الصوت والوضع الحضوري.",
          "**مشاركة الشاشة على Linux:** تبقى نافذة الملاحظات ظاهرة.",
          "**التسجيل دون إبلاغ:** لا ينضم بوت فقد لا يلاحظ الآخرون."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تبقى النصوص والملاحظات والتسجيلات على جهازك أو في المجلد الذي تختاره، وتقول السياسة إنه لا حسابات ولا تحليلات ولا إعلانات.** يذهب النص إلى خدمة ترجمة: Google Translate دون مفتاح، أو الخدمة المختارة.",
          "مشاركة اجتماع ترفعه إلى cicada.indaloop.app حتى تنتهي صلاحية الرابط أو توقفه. كما تفحص التطبيقات GitHub بحثًا عن إصدارات جديدة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر من سياسة الخصوصية المحدّثة في 29 نوفمبر 2026."
          }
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
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الأساسي": "ملاحظات اجتماعات بنسخة مجتمعية مجانية وخطة Pro مدفوعة"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "المنصات": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الأساسي": "ملاحظات اجتماعات مجانية على الجهاز مع خطة سحابية مدفوعة"
          },
          {
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفريغ التسجيلات وترجمتها نصيًا على حاسوبك"
          }
        ],
        note: "تحقق من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Cicada مجاني؟",
            a: "نعم، التطبيق مجاني ومفتوح المصدر. تستخدم ملاحظات الذكاء الاصطناعي والأصوات الطبيعية مفتاح Ling الخاص بك، وتحتاج Windows وLinux وAndroid إلى خدمة ذكاء اصطناعي."
          },
          {
            q: "هل يعمل مع Zoom أو Teams أو Google Meet؟",
            a: "يقول الموقع إن كل صوت يشغّله حاسوبك مدعوم. على Android تحظر تطبيقات المكالمات التسجيل، ويقترح مكبر الصوت ووضع In person."
          },
          {
            q: "هل تطبيق iPhone في App Store؟",
            a: "ليس بعد. إنه نسخة تجريبية عامة عبر TestFlight من Apple وتتطلب iOS أو iPadOS 26."
          },
          {
            q: "هل يمكنني استخدام خادمي الخاص؟",
            a: "نعم. وفق الموقع يمكن تشغيل الترجمة والصوت والتعرف على أجهزتك، ولا تحتاج عناوين الشبكة المحلية إلى مفتاح."
          },
          {
            q: "هل يُبقي Cicada صوت الاجتماعات على جهازي؟",
            a: "على أجهزة Mac بمعالج Apple Silicon وiPhone وiPad يُتعرَّف على الكلام داخل الجهاز ما لم تختر خدمة ذكاء اصطناعي لذلك. وعلى Intel Mac وWindows وLinux وAndroid تقول سياسة الخصوصية إن الصوت يُرسل في مقاطع قصيرة إلى الخدمة المختارة. ويذهب النص المتعرَّف عليه إلى خدمة ترجمة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق Cicada التجربة إن أردت ترجمة مكتوبة ومنطوقة وملاحظات مجانية عبر تطبيقات الاجتماعات، خصوصًا على Mac بمعالج Apple Silicon حيث يُتعرَّف على الكلام محليًا. أما على Windows أو Linux أو Android أو Intel Mac فاعتبره أداة ترسل الصوت إلى خدمة ما لم تشغّل خدمتك. واحصل على الموافقة قبل تسجيل أي شخص."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — الميزات والمتطلبات والأسئلة الشائعة، فُحص في 1 يناير 2027.",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — معالجة البيانات، محدَّثة في 29 نوفمبر 2026.",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — نُشر في 29 نوفمبر 2026.",
          "[GitHub](https://github.com/wquguru/cicada) — الشيفرة المصدرية ورخصة Apache 2.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Meetily](/ar/power-local-llm/meetily-review) — تفريغ الاجتماعات وملاحظاتها بأولوية محلية.",
          "[Anarlog](/ar/power-local-llm/anarlog-review) — مفكرة ذكاء اصطناعي للاجتماعات بخيارات على الجهاز.",
          "[Buzz](/ar/power-local-llm/buzz-captions-review) — التفريغ والترجمة النصية على حاسوبك.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Cicada 评测：开口说话，通话里实时听到译文",
    seoTitle: "Cicada 评测：开口说话，通话里实时听到译文",
    intro: "Cicada（知了）是一款采用 Apache 2.0 许可的免费应用，为通话和直播提供实时字幕、口译和会议纪要。[官方网站](https://cicada.indaloop.app/en/)提供 Mac、Windows、Linux 和 Android 版本，iPhone 和 iPad 为公开测试版。",
    metaDescription: "Cicada 评测：据开发者介绍，按住按键说话，对方即可听到你的译文。免费提供实时字幕和会议纪要。本文介绍安装步骤、本地模型支持与音频去向。",
    twitterDescription: "Cicada 评测：据开发者介绍，按住按键说话，对方即可听到你的译文。免费提供实时字幕和会议纪要。本文介绍安装步骤、本地模型支持与音频去向。",
    audience: "适合要跟进外语会议或直播，并希望使用前弄清声音去向的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada 评测",
    targetKeywords: [
      "cicada 评测",
      "cicada 实时字幕",
      "cicada 应用",
      "会议翻译软件",
      "cicada 口译"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**据[官方网站](https://cicada.indaloop.app/en/)，使用 Cicada 时按住一个键说母语，译文会通过虚拟麦克风播放到通话中。**它还显示实时字幕并撰写会议纪要。只有 Apple Silicon Mac、iPhone 和 iPad 在本机识别语音；其他设备会把音频发送给你所选的 AI 服务。",
    quickAnswerTop: {
      zh: {
        question: "Cicada 值得一试的理由是什么？",
        answer: "开发者称，按住按键说话，对方就能听到以他的语言播放的内容，而你通过实时字幕跟进对方发言。会议中不会有机器人加入。",
        bullets: [
          "Apache 2.0 许可的免费开源软件。",
          "字幕、口译、纪要集于一个应用。",
          "可导出 Markdown、Word 和 SRT。",
          "只有 Apple Silicon Mac、iPhone 和 iPad 在本机识别语音。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Cicada 之前",
        anchor: "before-you-install"
      },
      {
        label: "Cicada 是什么？",
        anchor: "what-is-cicada"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Cicada",
        anchor: "setup"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "同类产品与替代方案",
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cicada 是一款开源应用，把通话和直播中的语音变成翻译字幕和纪要。"
          },
          {
            type: "plain-terms",
            text: "它收听电脑或手机播放的声音，显示译文，可以把你的话译好后说进通话，并边开会边写摘要。"
          }
        ],
        items: [
          "1.11.0 版本发布于2026年11月29日，主分支最新提交为2026年12月21日。",
          "许可证为 Apache 2.0，应用免费。",
          "本机识别：Apple silicon Mac、iPhone 和 iPad。",
          "支持通过虚拟麦克风口译和区分发言人。",
          "可导出 Markdown、Word 和 SRT。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Cicada 进行实机体验。本评测依据官方网站、隐私政策和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Cicada 之前",
        content: "**请先决定会议声音可以发到哪里，这取决于你的设备。**",
        items: [
          "音频去向：据[隐私政策](https://cicada.indaloop.app/en/privacy/)，在 Intel Mac、Windows、Linux 和 Android 上，声音会发送给你所选的 AI 服务。",
          "密钥与费用：这些平台需要 AI 服务；官网称 Intel Mac 需要 Ling 密钥，费用约每小时会议0.15至1元（人民币），每月赠送10元额度。",
          "录音法规：没有机器人加入通话，他人可能不会察觉。请核实适用的同意规定，并告知参会者。",
          "Windows 版本尚未签名，官网提示点击“更多信息”后选择“仍要运行”。Mac 版已通过苹果公证。",
          "可对比的替代工具：[Meetily](/zh/power-local-llm/meetily-review)、[Anarlog](/zh/power-local-llm/anarlog-review) 或 [Buzz](/zh/power-local-llm/buzz-captions-review)。"
        ],
        note: "本文不构成法律建议。"
      },
      overview: {
        id: "what-is-cicada",
        title: "Cicada 是什么？",
        content: [
          "**Cicada 收听设备播放的声音，或用麦克风收听房间里的发言，在说话时显示翻译字幕。** 它适用于会议应用、直播和播客，不需要机器人入会。",
          "口译时按住按键说话，译文通过虚拟麦克风播出：Mac 用 BlackHole，Windows 用 VB-Cable，Linux 用自带的麦克风。纪要列出要点、决定和待办，并按声音区分发言人。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**安装包在 GitHub 上；iPhone 和 iPad 版为公开测试版。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 及以上"
          },
          {
            "项目": "Windows",
            "获取方式": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10 (2004) 及以上，x64 或 ARM64"
          },
          {
            "项目": "Linux",
            "获取方式": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu 22.04 或 24.04 桌面版"
          },
          {
            "项目": "Android",
            "获取方式": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 及以上（APK）"
          },
          {
            "项目": "iPhone / iPad",
            "获取方式": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS 或 iPadOS 26 及以上"
          },
          {
            "项目": "官方网站",
            "获取方式": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "查阅版本：1.11.0，发布于2026年11月29日。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Cicada",
        content: [
          "**安装包来自官方网站或 GitHub 发布页。**"
        ],
        numberedItems: [
          "从 [1.11.0 发布版本](https://github.com/wquguru/cicada/releases/tag/v1.11.0)下载对应系统的安装包，并用 checksums.txt 校验。",
          "Mac：把应用拖入“应用程序”。Windows：运行安装程序，无需管理员权限。Linux：解压后运行 install.sh。Android：安装 APK。",
          "iPhone 和 iPad：加入 TestFlight 测试。",
          "如果你的平台需要，在“设置”的“AI 服务”中填写密钥或自建服务器地址。",
          "要口译，先配置虚拟麦克风（Mac 用 BlackHole，Windows 用 VB-Cable），然后按住右 Option 键（Windows 为右 Ctrl）说话。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**语音识别和翻译可以留在自己的硬件上。**"
        ],
        items: [
          "代码仓库称，Apple Silicon Mac 在本机运行语音识别，无需密钥。",
          "据 [README](https://github.com/wquguru/cicada)，可在“设置”的“AI 服务”中接入自建的 OpenAI 兼容服务，例如 Ollama、vLLM、SGLang、Qwen3-ASR 或 Whisper。",
          "官网称翻译、语音和识别可分别运行在网络中的不同机器上。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下各项来自官方网站和代码仓库。**"
        ],
        items: [
          "**语言。** Mac 上支持本机识别所覆盖的语言，其他平台由所选 AI 服务识别。",
          "**语音。** 自然口译语音支持英语、中文、日语、韩语、德语、法语和西班牙语。",
          "**屏幕共享。** Mac、Windows 和 Android 上纪要窗口不会被共享，Linux 上会显示。",
          "**自有模型。** 翻译、语音和识别可分别放在局域网内的不同机器上。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "用翻译字幕收看外语直播或播客。",
          "视频通话时按住发言键，让对方听到译文。",
          "用麦克风记录现场或混合式会议。",
          "把含要点和待办的纪要导出为 Markdown、Word 或 SRT，或导入录音。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为所有平台音频都留在本机：**Intel Mac、Windows、Linux 和 Android 若无自建服务器就并非如此。",
          "**在 Android 上依赖应用音频：**会议和通话应用会阻止录音，官网建议用免提和现场模式。",
          "**在 Linux 上共享屏幕：**纪要窗口会一直可见。",
          "**不告知对方就录音：**没有机器人加入，对方可能察觉不到。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**转写、纪要和录音保留在你的设备或指定文件夹中，隐私政策称没有账号、统计分析和广告。** 文字会发给翻译服务：无密钥时用 Google 翻译，否则用所选 AI 服务。",
          "分享会议时会上传到 cicada.indaloop.app，直到链接过期或被关闭。应用还会到 GitHub 检查新版本。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者在 2026 年 11 月 29 日更新的隐私政策中的说明。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类产品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费增值 / MIT",
            "主要区别": "提供免费社区版和付费 Pro 版的会议纪要应用"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费增值 / MIT",
            "主要区别": "本机使用免费、云端方案付费的会议纪要应用"
          },
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "在本机为录音生成转写和字幕"
          }
        ],
        note: "请在各应用页面核对最新价格、许可和支持平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Cicada 免费吗？",
            a: "免费且开源。AI 纪要和自然语音使用你自己的 Ling 密钥，Windows、Linux 和 Android 需要接入 AI 服务。"
          },
          {
            q: "支持 Zoom、Teams 或 Google Meet 吗？",
            a: "官网称只要电脑能播放的声音都支持。Android 上会议和通话应用会阻止录音，建议开免提并选择面对面模式（In person）。"
          },
          {
            q: "iPhone 版上架 App Store 了吗？",
            a: "尚未。目前是通过苹果 TestFlight 的公开测试版，需要 iOS 或 iPadOS 26。"
          },
          {
            q: "可以用自己的服务器吗？",
            a: "可以。官网称翻译、语音和识别都能跑在自己的机器上，局域网地址无需密钥。"
          },
          {
            q: "Cicada 会把会议音频留在本机吗？",
            a: "在 Apple Silicon Mac、iPhone 和 iPad 上，除非你选择用 AI 服务识别，语音都在本机处理。据隐私政策，在 Intel Mac、Windows、Linux 和 Android 上，声音会分成短片段发送给所选服务。识别出的文字会发送给翻译服务。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想在各类会议应用中免费使用实时字幕、口译和纪要，Cicada 值得一试，尤其是在本机识别语音的 Apple Silicon Mac 上。在 Windows、Linux、Android 或 Intel Mac 上，除非使用自建服务，否则应视其为把音频发送给外部服务的工具。录音前请先取得同意。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — 功能、系统要求与常见问题，查阅于2027年1月1日。",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — 数据处理方式，更新于2026年11月29日。",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — 发布于2026年11月29日。",
          "[GitHub](https://github.com/wquguru/cicada) — 源代码与 Apache 2.0 许可。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Meetily](/zh/power-local-llm/meetily-review) — 本地优先的会议转写与纪要。",
          "[Anarlog](/zh/power-local-llm/anarlog-review) — 支持本机处理的会议 AI 笔记。",
          "[Buzz](/zh/power-local-llm/buzz-captions-review) — 在自己电脑上转写和生成字幕。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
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
    title: "Cicada 리뷰: 말하면 통화에 바로 번역이 들립니다",
    seoTitle: "Cicada 리뷰: 말하면 통화에 바로 번역이 들립니다",
    intro: "Cicada는 통화와 방송에서 실시간 자막, 통역, 회의록을 제공하는 Apache 2.0 무료 앱입니다. [공식 사이트](https://cicada.indaloop.app/en/)는 Mac, Windows, Linux, Android용과 iPhone·iPad 공개 베타를 제공합니다.",
    metaDescription: "Cicada 리뷰: 개발자에 따르면 키를 누르고 말하면 상대에게 번역이 들립니다. 실시간 자막과 회의록을 무료로 제공합니다. 설치 방법과 음성 전송 경로.",
    twitterDescription: "Cicada 리뷰: 개발자에 따르면 키를 누르고 말하면 상대에게 번역이 들립니다. 실시간 자막과 회의록을 무료로 제공합니다. 설치 방법과 음성 전송 경로.",
    audience: "다른 언어의 회의나 방송을 따라가야 하며 사용 전에 음성이 어디로 가는지 알고 싶은 분께 맞습니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cicada 리뷰",
    targetKeywords: [
      "cicada 리뷰",
      "cicada 실시간 자막",
      "cicada 앱",
      "회의 번역 앱",
      "cicada 통역"
    ],
    current_models_mentioned: [
      "Ling"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel"
    ],
    leadAnswerBlock: "**[공식 사이트](https://cicada.indaloop.app/en/)에 따르면 Cicada는 키를 누른 채 모국어로 말하면 번역 음성이 가상 마이크를 통해 통화에 재생됩니다.** 실시간 자막과 회의록도 제공합니다. 기기 안에서 음성을 인식하는 것은 Apple Silicon Mac, iPhone, iPad뿐이며, 그 밖에서는 선택한 AI 서비스로 음성이 전송됩니다.",
    quickAnswerTop: {
      ko: {
        question: "Cicada를 써 볼 만한 이유는 무엇입니까?",
        answer: "개발자에 따르면 키를 누르고 말하면 상대는 자기 언어로 듣고, 상대의 말은 실시간 자막으로 따라갈 수 있습니다. 회의에 봇이 참여하지 않습니다.",
        bullets: [
          "Apache 2.0 무료 오픈 소스.",
          "자막, 통역, 회의록을 한 앱에서.",
          "Markdown, Word, SRT 내보내기.",
          "기기 안 음성 인식은 Apple Silicon Mac, iPhone, iPad에서만 지원됩니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Cicada를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Cicada란?",
        anchor: "what-is-cicada"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Cicada 설치 방법",
        anchor: "setup"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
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
        label: "총평",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Cicada는 통화와 방송의 말을 번역 자막과 회의록으로 바꾸는 오픈소스 앱입니다."
          },
          {
            type: "plain-terms",
            text: "컴퓨터나 휴대전화에서 나는 소리를 듣고 번역문을 보여 주며, 내 말의 번역을 통화에 들려주고 요약도 작성합니다."
          }
        ],
        items: [
          "1.11.0 버전은 2026년 11월 29일 공개되었고 메인 브랜치의 마지막 커밋은 2026년 12월 21일입니다.",
          "라이선스는 Apache 2.0이며 앱은 무료입니다.",
          "기기 내 인식: Apple silicon Mac, iPhone, iPad.",
          "가상 마이크 통역과 화자 구분을 지원합니다.",
          "내보내기: Markdown, Word, SRT."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Cicada를 직접 사용해 시험하지 않았습니다. 이 리뷰는 공식 사이트, 개인정보 처리방침, 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Cicada를 설치하기 전에",
        content: "**먼저 회의 음성이 어디로 가도 되는지 정하세요. 기기에 따라 다릅니다.**",
        items: [
          "음성 전송 경로: [개인정보 처리방침](https://cicada.indaloop.app/en/privacy/)에 따르면 Intel Mac, Windows, Linux, Android에서는 소리가 선택한 AI 서비스로 전송됩니다.",
          "키와 비용: 이 플랫폼에는 AI 서비스가 필요합니다. 사이트는 Intel Mac에 Ling 키가 필요하다고 하며, 회의 1시간당 약 0.15~1위안(RMB), 매월 10위안 무료 크레딧을 안내합니다.",
          "녹음 관련 법: 봇이 통화에 참여하지 않아 상대가 알아채지 못할 수 있습니다. 적용되는 동의 규정을 확인하고 참석자에게 알리세요.",
          "Windows 빌드는 아직 서명되지 않아 사이트는 추가 정보 후 실행을 선택하라고 안내합니다. Mac 앱은 Apple 공증을 받았습니다.",
          "비교할 대안: [Meetily](/ko/power-local-llm/meetily-review), [Anarlog](/ko/power-local-llm/anarlog-review), [Buzz](/ko/power-local-llm/buzz-captions-review)."
        ],
        note: "법률 자문이 아닙니다."
      },
      overview: {
        id: "what-is-cicada",
        title: "Cicada란?",
        content: [
          "**Cicada는 기기에서 나는 소리나 마이크로 들리는 회의실의 말을 듣고, 말하는 동안 번역 자막을 보여 줍니다.** 봇이 참여하지 않고 회의 앱, 라이브 방송, 팟캐스트에서 동작합니다.",
          "통역은 키를 누른 채 말하면 번역이 가상 마이크로 재생됩니다. Mac은 BlackHole, Windows는 VB-Cable, Linux는 자체 마이크를 씁니다. 회의록은 핵심, 결정, 할 일을 정리하고 목소리로 화자를 구분합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**설치 파일은 GitHub에 있고, iPhone·iPad 버전은 공개 베타입니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), macOS 14.4 이상"
          },
          {
            "항목": "Windows",
            "받는 방법": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Windows 10(2004) 이상, x64 또는 ARM64"
          },
          {
            "항목": "Linux",
            "받는 방법": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Ubuntu 22.04 또는 24.04 데스크톱"
          },
          {
            "항목": "Android",
            "받는 방법": "[GitHub v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0), Android 10 이상 (APK)"
          },
          {
            "항목": "iPhone / iPad",
            "받는 방법": "[TestFlight](https://testflight.apple.com/join/6qzpqJQf), iOS 또는 iPadOS 26 이상"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[cicada.indaloop.app](https://cicada.indaloop.app/en/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/wquguru/cicada](https://github.com/wquguru/cicada)"
          }
        ],
        note: "확인한 버전: 1.11.0, 2026년 11월 29일 공개."
      },
      setup: {
        id: "setup",
        title: "Cicada 설치 방법",
        content: [
          "**설치 파일은 공식 사이트나 GitHub 릴리스에서 받습니다.**"
        ],
        numberedItems: [
          "[1.11.0 릴리스](https://github.com/wquguru/cicada/releases/tag/v1.11.0)에서 운영체제에 맞는 설치 파일을 받고 checksums.txt로 확인합니다.",
          "Mac: 앱을 응용 프로그램으로 끌어다 놓습니다. Windows: 설치 파일을 실행하며 관리자 권한은 필요 없습니다. Linux: 압축을 풀고 install.sh를 실행합니다. Android: APK를 설치합니다.",
          "iPhone과 iPad: TestFlight 베타에 참여합니다.",
          "플랫폼에서 필요하면 설정의 AI 서비스에 키나 자체 서버 주소를 입력합니다.",
          "통역하려면 가상 마이크(Mac은 BlackHole, Windows는 VB-Cable)를 설정한 뒤 오른쪽 Option 키(Windows는 오른쪽 Ctrl)를 누르고 말합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**음성 인식과 번역을 자신의 하드웨어에 둘 수 있습니다.**"
        ],
        items: [
          "저장소에 따르면 Apple Silicon Mac에서는 키 없이 기기에서 음성 인식이 실행됩니다.",
          "[README](https://github.com/wquguru/cicada)에 따르면 설정의 AI 서비스에서 Ollama, vLLM, SGLang, Qwen3-ASR, Whisper 같은 자체 호스팅 OpenAI 호환 서비스를 연결할 수 있습니다.",
          "공식 사이트는 번역, 음성, 인식을 네트워크의 서로 다른 컴퓨터에서 실행할 수 있다고 밝힙니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**각 항목은 공식 사이트와 저장소에 근거합니다.**"
        ],
        items: [
          "**언어.** Mac은 기기 내 인식이 지원하는 모든 언어, 그 외에는 선택한 AI 서비스가 인식합니다.",
          "**음성.** 자연스러운 통역 음성은 영어, 중국어, 일본어, 한국어, 독일어, 프랑스어, 스페인어를 지원합니다.",
          "**화면 공유.** Mac, Windows, Android에서는 회의록 창이 가려지고 Linux에서는 보입니다.",
          "**자체 모델.** 번역, 음성, 인식을 네트워크 안의 서로 다른 컴퓨터에서 실행할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "외국어 생방송이나 팟캐스트를 번역 자막으로 따라갑니다.",
          "화상 통화에서 말하기 키를 눌러 상대에게 번역을 들려줍니다.",
          "대면 또는 하이브리드 회의에서 마이크를 사용합니다.",
          "핵심 사항과 할 일이 담긴 회의록을 Markdown, Word, SRT로 내보내거나 녹음을 가져옵니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**어디서나 음성이 로컬에 남는다고 여기기:** 자체 서버가 없으면 Intel Mac, Windows, Linux, Android에서는 그렇지 않습니다.",
          "**Android에서 앱 소리에 의존:** 회의·통화 앱이 녹음을 차단하므로 공식 사이트는 스피커폰과 대면 모드를 권합니다.",
          "**Linux에서 화면 공유:** 회의록 창이 계속 보입니다.",
          "**알리지 않고 녹음:** 봇이 참여하지 않아 상대가 모를 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**전사, 회의록, 녹음은 내 기기나 지정한 폴더에 남으며, 방침에 따르면 계정, 분석, 광고가 없습니다.** 텍스트는 번역 서비스로 전송됩니다. 키가 없으면 Google 번역, 있으면 선택한 AI 서비스입니다.",
          "회의를 공유하면 링크가 만료되거나 끌 때까지 cicada.indaloop.app에 업로드됩니다. 앱은 GitHub에서 새 버전도 확인합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 2026년 11월 29일에 갱신된 개인정보 처리방침의 개발자 설명입니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "핵심 차이": "무료 커뮤니티판과 유료 Pro가 있는 회의록 앱"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "핵심 차이": "기기 내 사용은 무료, 클라우드는 유료인 회의록 앱"
          },
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "내 컴퓨터에서 녹음을 전사하고 자막을 만드는 앱"
          }
        ],
        note: "최신 가격, 라이선스, 지원 플랫폼은 각 앱의 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Cicada는 무료인가요?",
            a: "네, 무료 오픈소스입니다. AI 회의록과 자연 음성은 본인의 Ling 키를 쓰며 Windows, Linux, Android는 AI 서비스가 필요합니다."
          },
          {
            q: "Zoom, Teams, Google Meet에서 쓸 수 있나요?",
            a: "사이트에 따르면 컴퓨터에서 재생되는 소리는 모두 지원합니다. Android는 통화 앱이 녹음을 막으므로 스피커폰과 In person 모드를 권합니다."
          },
          {
            q: "iPhone 앱이 App Store에 있나요?",
            a: "아직 없습니다. Apple TestFlight를 통한 공개 베타이며 iOS 또는 iPadOS 26이 필요합니다."
          },
          {
            q: "내 서버를 쓸 수 있나요?",
            a: "네. 번역, 음성, 인식을 자체 컴퓨터에서 실행할 수 있고 로컬 네트워크 주소는 키가 필요 없다고 안내합니다."
          },
          {
            q: "Cicada는 회의 음성을 기기에만 보관합니까?",
            a: "Apple Silicon Mac, iPhone, iPad에서는 AI 서비스 인식을 선택하지 않는 한 기기에서 인식합니다. 개인정보 처리방침에 따르면 Intel Mac, Windows, Linux, Android에서는 소리가 짧게 나뉘어 선택한 서비스로 전송됩니다. 인식된 텍스트는 번역 서비스로 전달됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "여러 회의 앱에서 실시간 자막, 통역, 회의록을 무료로 쓰고 싶다면 Cicada를 살펴볼 만합니다. 특히 음성을 로컬에서 인식하는 Apple Silicon Mac에 적합합니다. Windows, Linux, Android, Intel Mac에서는 자체 서비스를 운영하지 않는 한 음성을 외부 서비스로 보내는 도구로 보십시오. 녹음 전에 동의를 받으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[cicada.indaloop.app](https://cicada.indaloop.app/en/) — 기능, 요구 사항, FAQ (2027년 1월 1일 확인).",
          "[cicada.indaloop.app/en/privacy](https://cicada.indaloop.app/en/privacy/) — 데이터 처리 (2026년 11월 29일 갱신).",
          "[Release v1.11.0](https://github.com/wquguru/cicada/releases/tag/v1.11.0) — 2026년 11월 29일 공개.",
          "[GitHub](https://github.com/wquguru/cicada) — 소스 코드와 Apache 2.0 라이선스."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Meetily](/ko/power-local-llm/meetily-review) — 로컬 우선 회의 전사와 회의록.",
          "[Anarlog](/ko/power-local-llm/anarlog-review) — 기기 내 옵션이 있는 회의용 AI 노트.",
          "[Buzz](/ko/power-local-llm/buzz-captions-review) — 내 컴퓨터에서 하는 전사와 자막.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
