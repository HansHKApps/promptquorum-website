// Yap Review: free open-source Mac dictation app (Apple on-device Speech framework, MIT)
// Slug: yap-dictation-review
// Facts read 2026-12-24 from the official website frigade.com/yap, the GitHub repository FrigadeHQ/yap (README, LICENSE, GitHub API, releases v0.1.0-v0.1.17, commits),
// frigade.com/terms and frigade.com/privacy (company address, governing law). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 0.1.17 on 2026-11-19, last push 2026-11-19).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-en.webp",
    title: "Yap Review: A 4 MB Mac Dictation App Using Apple Speech",
    seoTitle: "Yap Review: A 4 MB Mac Dictation App Using Apple Speech",
    intro: "According to its maker Frigade, Yap is a free, open-source Mac dictation app: you press a shortcut, speak, and the text is pasted into the app you are using. Transcription runs on the Mac with Apple’s Speech framework, the maker says. This review covers features, limits and alternatives.",
    metaDescription: "Yap review: a 4 MB, MIT-licensed Mac dictation app that uses the speech models built into macOS 26. Setup, permissions, limits and alternatives.",
    twitterDescription: "A 4 MB open-source Mac dictation app that, per its README, uses the speech models built into macOS 26. Setup, permissions and alternatives.",
    audience: "Mac users on macOS 26 with an Apple Silicon chip who want to dictate into any app with a keyboard shortcut, and who want to know what the maker says about privacy and where the limits are.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "yap dictation app review",
      "free mac dictation app",
      "on-device dictation macos 26",
      "open source mac voice typing",
      "yap speech to text mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Yap is a 4 MB, MIT-licensed Mac dictation app that, according to its maker, uses the speech models built into macOS 26, so it ships no model of its own.** You press a shortcut, speak, and the text is pasted into the app you are using; the maker says transcription runs on the Mac with Apple’s Speech framework. It needs an Apple Silicon Mac.",
    quickAnswerTop: {
      en: {
        question: "Does Yap send my voice to the cloud?",
        answer: "Not according to the maker. The website says transcription runs on your Mac with Apple’s Speech framework and that audio stays on the Mac; the README says the app has no network code. The README adds that Intel versions up to 0.1.4 did send calls to Apple.",
        bullets: [
          "Free and MIT-licensed, according to the repository.",
          "macOS 26 or later on Apple Silicon; the maker says no account or API key is needed.",
          "Latest release: 0.1.17, published on 19 November 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Yap",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Yap",
        anchor: "setup"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Yap Does",
        anchor: "what-is-yap"
      },
      {
        label: "Features and Limits",
        anchor: "features-and-limits"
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
        label: "Privacy, Consent and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
            text: "According to the maker, Yap is a free, open-source dictation app for Macs with Apple Silicon and macOS 26 that transcribes with Apple’s on-device Speech framework."
          },
          {
            type: "plain-terms",
            text: "You press a shortcut, speak, press it again, and the text is pasted into the app you were using; the README says Yap keeps a searchable history of transcripts on your Mac."
          }
        ],
        items: [
          "Engine: Apple’s SpeechAnalyzer; according to the README, Yap ships no speech model of its own.",
          "Shortcut: ⌘⇧D by default and rebindable, with single-key triggers such as right shift (README).",
          "Privacy, according to the maker: no account, no API key, no telemetry, and audio stays on the Mac.",
          "Requirements: macOS 26 (Tahoe) and an Apple Silicon Mac; Intel Macs are not supported.",
          "Latest release: 0.1.17, published on 19 November 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Yap. This review rests on the project’s repository, release pages, issue tracker and the maker’s website."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Yap",
        content: [
          "**Download Yap from the official website or from the GitHub release page.** The release carries a Yap.dmg disk image; according to the README, released builds are signed and notarized, and a Homebrew install is also documented."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            Item: "Downloads (latest release)",
            Link: "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            Item: "Source code",
            Link: "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            Item: "README",
            Link: "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "PromptQuorum found no separate Yap privacy policy; the privacy statements are on the website and in the README. According to the README, building from source needs Xcode 26."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Yap",
        numberedItems: [
          "Download Yap.dmg from [frigade.com/yap](https://frigade.com/yap) or [GitHub Releases](https://github.com/FrigadeHQ/yap/releases), or run `brew install --cask frigadehq/tap/yap`.",
          "Drag Yap into your Applications folder and open it.",
          "Grant Microphone, Speech Recognition and Automation access when asked.",
          "Switch on Accessibility by hand in System Settings; macOS requires this for apps that type for you.",
          "Press ⌘⇧D, speak, and press it again. Rebind the shortcut in Settings if you like."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Yap"
        ],
        rows: [
          {
            Attribute: "Version",
            Yap: "0.1.17"
          },
          {
            Attribute: "Released",
            Yap: "19 November 2026"
          },
          {
            Attribute: "Last commit",
            Yap: "19 November 2026"
          },
          {
            Attribute: "Licence",
            Yap: "MIT, per the repository"
          },
          {
            Attribute: "Platform",
            Yap: "macOS 26+, Apple Silicon"
          },
          {
            Attribute: "Processing",
            Yap: "On the Mac, per the maker"
          },
          {
            Attribute: "Price",
            Yap: "Free, per the maker"
          },
          {
            Attribute: "Maker",
            Yap: "Frigade Inc., San Francisco, per its terms"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "What Yap Does",
        content: [
          "**Yap is a menu-bar dictation tool: you press a shortcut, speak, press it again, and the text is pasted into the app you were using.** According to the README, a small window shows a live waveform and a running preview while you talk.",
          "The default shortcut is ⌘⇧D and can be rebound, including to a single modifier key such as right shift. Pressing escape twice discards a dictation in progress. Yap follows the system default microphone, and launch at login is off by default (README).",
          "Every transcript is saved locally with search, copy and delete, according to the README. Yap can live in the menu bar, the Dock, both or neither. Frigade, the company behind it, says it uses Yap to prompt coding agents, write emails and send Slack messages."
        ]
      },
      details: {
        id: "features-and-limits",
        title: "Features and Limits",
        content: [
          "**Yap uses the speech models that macOS provides instead of bundling its own.** The README says it calls Apple’s SpeechAnalyzer and SpeechTranscriber, so accuracy and language coverage depend on Apple’s models."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Speech engine",
            "What the project says": "Apple SpeechAnalyzer; no model bundled (README)",
            Limit: "Depends on Apple’s models"
          },
          {
            Item: "Languages",
            "What the project says": "Follows the system locale (README)",
            Limit: "No language list stated"
          },
          {
            Item: "Offline use",
            "What the project says": "Works offline once macOS has the model (website)",
            Limit: "Model is managed by macOS"
          },
          {
            Item: "Permissions",
            "What the project says": "Microphone, Speech Recognition, Accessibility, Automation",
            Limit: "Accessibility is set by hand"
          },
          {
            Item: "Hardware",
            "What the project says": "macOS 26, Apple Silicon; about 60 MB idle (README)",
            Limit: "No Intel Mac support"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Prompting a coding agent.** The maker says it uses Yap for this: dictate into the terminal, and use the live preview to discard a bad take before it is inserted.",
          "**Emails and Slack messages.** Click into the text field, press the shortcut, talk, press it again.",
          "**One-key dictation.** Set a single modifier such as right shift as the trigger.",
          "**Reusing text.** Search the local history and copy an earlier transcript again."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Text is not pasted.** Check that Accessibility is switched on in System Settings.",
          "**Expecting Intel support.** Current versions need Apple Silicon.",
          "**Building it yourself and losing permissions.** The README says local builds are signed ad-hoc, so macOS treats each rebuild as a new app; use \"Reset and re-grant\" in Settings.",
          "**A language without an on-device model.** The README says dictation stops instead of sending audio anywhere.",
          "**Delayed window and high idle CPU.** An open report links this to history saves that fail ([issue #44](https://github.com/FrigadeHQ/yap/issues/44), user report)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy, Consent and Limits",
        content: [
          "**According to the maker, Yap keeps audio and text on the Mac: the website says audio stays on your Mac, and the README says the app has no network code, no account and no telemetry.**"
        ],
        items: [
          "The README says Yap uses only the on-device SpeechAnalyzer API; if it cannot handle your language on the device, dictation stops instead of sending audio anywhere.",
          "The README says Intel Macs are not supported because the only route there sent audio to Apple, and adds that versions 0.1.4 and earlier, which supported Intel, send API calls to Apple.",
          "To insert text, Yap writes it to the clipboard, triggers ⌘V through System Events and then restores the previous clipboard contents, according to the README. If you use a clipboard manager, check whether it records the text.",
          "The README says transcripts are stored locally in SwiftData and can be deleted in the app; it does not describe encryption, so delete entries yourself if the text is sensitive.",
          "Dictation captures what the microphone hears. If you dictate calls, meetings or other people’s words, you are responsible for getting consent and following the recording and privacy rules that apply to you. Yap’s pages do not address this, and this is not legal advice."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap vs. Alternatives",
        content: [
          "These dictation tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price (per the makers)"
        ],
        rows: [
          {
            Tool: "Yap",
            "Pick it when": "You want an open-source Mac dictation tool that, per its README, uses Apple’s speech models",
            "Price (per the makers)": "Free"
          },
          {
            Tool: "[FluidVoice](/power-local-llm/fluidvoice-review)",
            "Pick it when": "You want another open-source Mac dictation app, with downloadable speech models",
            "Price (per the makers)": "Free"
          },
          {
            Tool: "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Pick it when": "You also want to transcribe files and record meetings on a Mac",
            "Price (per the makers)": "Free"
          },
          {
            Tool: "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want open-source dictation on Windows or Linux as well as Mac",
            "Price (per the makers)": "Free"
          },
          {
            Tool: "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Pick it when": "You want one dictation app across computers and phones, with optional cloud models",
            "Price (per the makers)": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Yap free?",
            a: "Yes, according to the maker: the website says Yap is free to use, and the repository carries the MIT licence. The README says there is no account or API key."
          },
          {
            q: "Which Macs does Yap run on?",
            a: "Macs with an Apple Silicon chip running macOS 26 (Tahoe), according to the website and README. Intel Macs are not supported."
          },
          {
            q: "Does Yap work offline?",
            a: "According to the website, yes, once macOS has the speech model for your language. The README says Yap carries no model of its own."
          },
          {
            q: "Which languages does Yap support?",
            a: "No list is published. According to the README, Yap follows the system locale today and a language picker is the most likely next addition; availability depends on Apple’s on-device models."
          },
          {
            q: "Can I dictate meetings or other people with Yap?",
            a: "Yap’s pages do not address recording other people. Depending on where you live, dictating someone else’s speech can require their consent, so check the rules that apply to you. This is not legal advice."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Yap suits Mac users on macOS 26 and Apple Silicon who want a free, open-source, shortcut-driven dictation tool with transcription on the Mac and no account, as the maker describes.",
          "The reservations: Yap works only on macOS 26 and Apple Silicon, the languages depend on the speech models Apple provides, and the project is young, with a first release on 24 July 2026 and version 0.1.17 as the latest. The README says the feature set is small on purpose. According to the README, Yap is built by Frigade, a company that sells in-product onboarding software."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README and licence.",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — version 0.1.17 and download.",
          "[Website](https://frigade.com/yap) — features, requirements and download.",
          "[Frigade terms](https://frigade.com/terms) — company address and governing law."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://frigade.com/yap",
    nugget: {
      angle: "a 4 MB app using Apple Speech models",
      fact: "The README says Yap is a 4 MB app that ships no model and uses the speech models macOS 26 provides.",
      sourceUrl: "https://github.com/FrigadeHQ/yap",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-de.webp",
    title: "Yap Review: 4-MB-Diktier-App für den Mac mit Apple Speech",
    seoTitle: "Yap Review: 4-MB-Diktier-App für den Mac mit Apple Speech",
    intro: "Laut Hersteller Frigade ist Yap eine kostenlose Open-Source-Diktier-App für den Mac: Sie drücken ein Tastenkürzel, sprechen, und der Text wird in die gerade genutzte App eingefügt. Die Transkription läuft nach Angaben des Herstellers auf dem Mac mit Apples Speech-Framework. Diese Rezension behandelt Funktionen, Grenzen und Alternativen.",
    metaDescription: "Yap Review: 4 MB große Mac-Diktier-App unter MIT-Lizenz, die die in macOS 26 eingebauten Sprachmodelle nutzt. Einrichtung, Rechte, Grenzen, Alternativen.",
    twitterDescription: "4 MB große Open-Source-Diktier-App für den Mac, die laut README die Sprachmodelle von macOS 26 nutzt. Einrichtung, Berechtigungen und Alternativen.",
    audience: "Mac-Nutzer mit macOS 26 und Apple-Silicon-Chip, die per Tastenkürzel in jede App diktieren möchten und wissen wollen, was der Hersteller zum Datenschutz sagt und wo die Grenzen liegen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "yap diktier app test",
      "kostenlose mac diktier app",
      "diktieren auf dem gerät macos 26",
      "open source spracheingabe mac",
      "yap spracherkennung mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Yap ist eine 4 MB große Mac-Diktier-App unter MIT-Lizenz, die laut Hersteller die in macOS 26 eingebauten Sprachmodelle nutzt und daher kein eigenes Modell mitbringt.** Sie drücken ein Tastenkürzel, sprechen, und der Text wird in die gerade genutzte App eingefügt; laut Hersteller läuft die Transkription mit Apples Speech-Framework auf dem Mac. Nötig ist ein Mac mit Apple Silicon.",
    quickAnswerTop: {
      de: {
        question: "Sendet Yap meine Stimme in die Cloud?",
        answer: "Laut Hersteller nicht. Die Website sagt, die Transkription laufe auf Ihrem Mac mit Apples Speech-Framework und das Audio bleibe auf dem Mac; die README sagt, die App enthalte keinen Netzwerkcode. Die README ergänzt, dass Intel-Versionen bis 0.1.4 Aufrufe an Apple senden.",
        bullets: [
          "Kostenlos und unter MIT-Lizenz, laut Repository.",
          "macOS 26 oder neuer mit Apple Silicon; laut Hersteller sind weder Konto noch API-Schlüssel nötig.",
          "Neueste Version: 0.1.17, veröffentlicht am 19. November 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Yap holen",
        anchor: "get-it"
      },
      {
        label: "Yap einrichten",
        anchor: "setup"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Yap kann",
        anchor: "what-is-yap"
      },
      {
        label: "Funktionen und Grenzen",
        anchor: "features-and-limits"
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
        label: "Datenschutz, Einwilligung und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
            text: "Laut Hersteller ist Yap eine kostenlose Open-Source-Diktier-App für Macs mit Apple Silicon und macOS 26, die mit Apples Speech-Framework auf dem Gerät transkribiert."
          },
          {
            type: "plain-terms",
            text: "Sie drücken ein Tastenkürzel, sprechen, drücken es erneut, und der Text wird in die zuvor genutzte App eingefügt; laut README führt Yap einen durchsuchbaren Verlauf der Transkripte auf Ihrem Mac."
          }
        ],
        items: [
          "Engine: Apples SpeechAnalyzer; laut README liefert Yap kein eigenes Sprachmodell mit.",
          "Tastenkürzel: standardmäßig ⌘⇧D, frei belegbar, auch mit einzelnen Tasten wie der rechten Umschalttaste (README).",
          "Datenschutz laut Hersteller: kein Konto, kein API-Schlüssel, keine Telemetrie, das Audio bleibt auf dem Mac.",
          "Voraussetzungen: macOS 26 (Tahoe) und ein Mac mit Apple Silicon; Intel-Macs werden nicht unterstützt.",
          "Neueste Version: 0.1.17, veröffentlicht am 19. November 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Yap nicht selbst getestet. Diese Rezension stützt sich auf Repository, Release-Seiten und Issue-Tracker des Projekts sowie die Website des Herstellers."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Yap bekommen",
        content: [
          "**Laden Sie Yap von der offiziellen Website oder von der GitHub-Release-Seite herunter.** Das Release enthält ein Disk-Image Yap.dmg; laut README sind veröffentlichte Builds signiert und notarisiert, außerdem ist eine Installation über Homebrew dokumentiert."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            Angebot: "Downloads (aktuelles Release)",
            Link: "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            Angebot: "README",
            Link: "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "PromptQuorum hat keine eigene Datenschutzerklärung für Yap gefunden; die Aussagen zum Datenschutz stehen auf der Website und in der README. Laut README braucht der Bau aus dem Quellcode Xcode 26."
      },
      setup: {
        id: "setup",
        title: "Yap einrichten",
        numberedItems: [
          "Laden Sie Yap.dmg von [frigade.com/yap](https://frigade.com/yap) oder den [GitHub-Releases](https://github.com/FrigadeHQ/yap/releases), oder führen Sie `brew install --cask frigadehq/tap/yap` aus.",
          "Ziehen Sie Yap in den Programme-Ordner und öffnen Sie die App.",
          "Erlauben Sie Mikrofon, Spracherkennung und Automation, wenn danach gefragt wird.",
          "Schalten Sie die Bedienungshilfen in den Systemeinstellungen von Hand ein; macOS verlangt das für Apps, die für Sie tippen.",
          "Drücken Sie ⌘⇧D, sprechen Sie und drücken Sie erneut. Das Kürzel lässt sich in den Einstellungen ändern."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Yap"
        ],
        rows: [
          {
            Merkmal: "Version",
            Yap: "0.1.17"
          },
          {
            Merkmal: "Veröffentlicht",
            Yap: "19. November 2026"
          },
          {
            Merkmal: "Letzter Commit",
            Yap: "19. November 2026"
          },
          {
            Merkmal: "Lizenz",
            Yap: "MIT, laut Repository"
          },
          {
            Merkmal: "Plattform",
            Yap: "macOS 26+, Apple Silicon"
          },
          {
            Merkmal: "Verarbeitung",
            Yap: "Auf dem Mac, laut Hersteller"
          },
          {
            Merkmal: "Preis",
            Yap: "Kostenlos, laut Hersteller"
          },
          {
            Merkmal: "Hersteller",
            Yap: "Frigade Inc., San Francisco (Nutzungsbedingungen)"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "Was Yap kann",
        content: [
          "**Yap ist ein Diktier-Tool in der Menüleiste: Sie drücken ein Tastenkürzel, sprechen, drücken es erneut, und der Text wird in die zuvor genutzte App eingefügt.** Laut README zeigt ein kleines Fenster beim Sprechen eine Live-Wellenform und eine laufende Vorschau.",
          "Das Standardkürzel ist ⌘⇧D und lässt sich neu belegen, auch mit einer einzelnen Sondertaste wie der rechten Umschalttaste. Zweimal Escape verwirft ein laufendes Diktat. Yap folgt dem Standardmikrofon des Systems, der Start bei der Anmeldung ist standardmäßig aus (README).",
          "Jedes Transkript wird laut README lokal gespeichert, mit Suche, Kopieren und Löschen. Yap kann in der Menüleiste, im Dock, in beidem oder in keinem von beiden erscheinen. Frigade, das Unternehmen dahinter, sagt, es nutze Yap, um Coding-Agenten Aufgaben zu geben, E-Mails zu schreiben und Slack-Nachrichten zu verfassen."
        ]
      },
      details: {
        id: "features-and-limits",
        title: "Funktionen und Grenzen",
        content: [
          "**Yap nutzt die Sprachmodelle, die macOS bereitstellt, statt eigene mitzuliefern.** Laut README ruft es Apples SpeechAnalyzer und SpeechTranscriber auf; Genauigkeit und Sprachabdeckung hängen daher von Apples Modellen ab."
        ],
        columns: [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Spracherkennung",
            "Laut Projekt": "Apple SpeechAnalyzer; kein Modell mitgeliefert (README)",
            Grenze: "Hängt von Apples Modellen ab"
          },
          {
            Punkt: "Sprachen",
            "Laut Projekt": "Folgt der Systemsprache (README)",
            Grenze: "Keine Sprachliste genannt"
          },
          {
            Punkt: "Offline-Nutzung",
            "Laut Projekt": "Offline, sobald macOS das Modell hat (Website)",
            Grenze: "Modell verwaltet macOS"
          },
          {
            Punkt: "Berechtigungen",
            "Laut Projekt": "Mikrofon, Spracherkennung, Bedienungshilfen, Automation",
            Grenze: "Bedienungshilfen von Hand"
          },
          {
            Punkt: "Hardware",
            "Laut Projekt": "macOS 26, Apple Silicon; ca. 60 MB im Leerlauf (README)",
            Grenze: "Keine Intel-Macs"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Einen Coding-Agenten anweisen.** Der Hersteller nutzt Yap nach eigenen Angaben dafür: ins Terminal diktieren und mit der Live-Vorschau eine schlechte Aufnahme verwerfen, bevor sie eingefügt wird.",
          "**E-Mails und Slack-Nachrichten.** Ins Textfeld klicken, Kürzel drücken, sprechen, erneut drücken.",
          "**Diktieren mit einer Taste.** Legen Sie eine einzelne Sondertaste wie die rechte Umschalttaste als Auslöser fest.",
          "**Text wiederverwenden.** Durchsuchen Sie den lokalen Verlauf und kopieren Sie ein früheres Transkript erneut."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Der Text wird nicht eingefügt.** Prüfen Sie, ob die Bedienungshilfen in den Systemeinstellungen aktiviert sind.",
          "**Intel-Unterstützung erwarten.** Aktuelle Versionen brauchen Apple Silicon.",
          "**Selbst bauen und Berechtigungen verlieren.** Laut README sind lokale Builds ad-hoc signiert, macOS behandelt jeden Neubau als neue App; nutzen Sie „Reset and re-grant“ in den Einstellungen.",
          "**Eine Sprache ohne Modell auf dem Gerät.** Laut README stoppt das Diktat, statt Audio irgendwohin zu senden.",
          "**Fenster erscheint spät, hohe CPU-Last im Leerlauf.** Eine offene Meldung führt das auf fehlschlagende Speicherungen des Verlaufs zurück ([Issue #44](https://github.com/FrigadeHQ/yap/issues/44), Nutzerbericht)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz, Einwilligung und Grenzen",
        content: [
          "**Laut Hersteller behält Yap Audio und Text auf dem Mac: Die Website sagt, das Audio bleibe auf Ihrem Mac, und die README sagt, die App habe keinen Netzwerkcode, kein Konto und keine Telemetrie.**"
        ],
        items: [
          "Die README sagt, Yap nutze nur die SpeechAnalyzer-API auf dem Gerät; kann sie Ihre Sprache auf dem Gerät nicht verarbeiten, stoppt das Diktat, statt Audio irgendwohin zu senden.",
          "Die README sagt, Intel-Macs würden nicht unterstützt, weil der einzige Weg dort Audio an Apple sendete, und ergänzt, dass die Versionen 0.1.4 und älter, die Intel unterstützten, API-Aufrufe an Apple senden.",
          "Zum Einfügen schreibt Yap den Text laut README in die Zwischenablage, löst ⌘V über System Events aus und stellt dann den früheren Inhalt der Zwischenablage wieder her. Wenn Sie einen Zwischenablage-Manager nutzen, prüfen Sie, ob er den Text aufzeichnet.",
          "Laut README werden Transkripte lokal in SwiftData gespeichert und lassen sich in der App löschen; eine Verschlüsselung beschreibt sie nicht, löschen Sie sensible Einträge daher selbst.",
          "Beim Diktieren wird aufgenommen, was das Mikrofon hört. Wenn Sie Gespräche, Meetings oder Äußerungen anderer diktieren, sind Sie selbst dafür verantwortlich, Einwilligungen einzuholen und die für Sie geltenden Aufnahme- und Datenschutzregeln zu beachten. Die Seiten von Yap gehen darauf nicht ein; dies ist keine Rechtsberatung."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap im Vergleich",
        content: [
          "Diese Diktier-Tools stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis (laut Herstellern)"
        ],
        rows: [
          {
            Tool: "Yap",
            "Wählen, wenn": "Sie ein quelloffenes Diktier-Tool für den Mac wollen, das laut README Apples Sprachmodelle nutzt",
            "Preis (laut Herstellern)": "Kostenlos"
          },
          {
            Tool: "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            "Wählen, wenn": "Sie eine weitere quelloffene Diktier-App für den Mac mit ladbaren Sprachmodellen wollen",
            "Preis (laut Herstellern)": "Kostenlos"
          },
          {
            Tool: "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Wählen, wenn": "Sie auf dem Mac auch Dateien transkribieren und Meetings aufnehmen wollen",
            "Preis (laut Herstellern)": "Kostenlos"
          },
          {
            Tool: "[Handy](/de/power-local-llm/handy-review)",
            "Wählen, wenn": "Sie Open-Source-Diktieren auch unter Windows oder Linux wollen",
            "Preis (laut Herstellern)": "Kostenlos"
          },
          {
            Tool: "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Wählen, wenn": "Sie eine Diktier-App für Computer und Handys mit optionalen Cloud-Modellen wollen",
            "Preis (laut Herstellern)": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Yap kostenlos?",
            a: "Ja, laut Hersteller: Die Website nennt Yap kostenlos nutzbar, und das Repository steht unter der MIT-Lizenz. Die README sagt, es gebe kein Konto und keinen API-Schlüssel."
          },
          {
            q: "Auf welchen Macs läuft Yap?",
            a: "Auf Macs mit Apple-Silicon-Chip und macOS 26 (Tahoe), laut Website und README. Intel-Macs werden nicht unterstützt."
          },
          {
            q: "Funktioniert Yap offline?",
            a: "Laut Website ja, sobald macOS das Sprachmodell für Ihre Sprache hat. Die README sagt, Yap bringe kein eigenes Modell mit."
          },
          {
            q: "Welche Sprachen unterstützt Yap?",
            a: "Eine Liste wird nicht veröffentlicht. Laut README folgt Yap derzeit der Systemsprache, und eine Sprachauswahl ist die wahrscheinlichste nächste Ergänzung; die Verfügbarkeit hängt von Apples Modellen auf dem Gerät ab."
          },
          {
            q: "Kann ich mit Yap Meetings oder andere Personen diktieren?",
            a: "Die Seiten von Yap gehen auf die Aufnahme anderer Personen nicht ein. Je nach Wohnort kann das Diktieren fremder Äußerungen deren Einwilligung erfordern; prüfen Sie die für Sie geltenden Regeln. Dies ist keine Rechtsberatung."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Yap passt zu Mac-Nutzern mit macOS 26 und Apple Silicon, die ein kostenloses, quelloffenes, per Tastenkürzel gesteuertes Diktier-Tool mit Transkription auf dem Mac und ohne Konto wollen, wie der Hersteller es beschreibt.",
          "Die Vorbehalte: Yap läuft nur mit macOS 26 und Apple Silicon, die Sprachen hängen von den Sprachmodellen ab, die Apple bereitstellt, und das Projekt ist jung, mit dem ersten Release am 24. Juli 2026 und der Version 0.1.17 als aktueller. Laut README ist der Funktionsumfang absichtlich klein. Laut README stammt Yap von Frigade, einem Unternehmen, das Software für das Onboarding in Produkten verkauft."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README und Lizenz.",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — Version 0.1.17 und Download.",
          "[Website](https://frigade.com/yap) — Funktionen, Voraussetzungen und Download.",
          "[Nutzungsbedingungen von Frigade](https://frigade.com/terms) — Firmenadresse und anwendbares Recht."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-es.webp",
    title: "Yap reseña: dictado en Mac de 4 MB con Apple Speech",
    seoTitle: "Yap reseña: dictado en Mac de 4 MB con Apple Speech",
    intro: "Según su creador, Frigade, Yap es una app de dictado gratuita y de código abierto para Mac: pulsas un atajo, hablas y el texto se pega en la app que estás usando. La transcripción se ejecuta en el Mac con el framework Speech de Apple, según el creador. Esta reseña cubre funciones, límites y alternativas.",
    metaDescription: "Reseña de Yap: app de dictado para Mac de 4 MB con licencia MIT que usa los modelos de voz integrados en macOS 26. Instalación, permisos y límites.",
    twitterDescription: "App de dictado para Mac de código abierto y 4 MB que, según su README, usa los modelos de voz de macOS 26. Instalación, permisos y alternativas.",
    audience: "Usuarios de Mac con macOS 26 y chip Apple Silicon que quieren dictar en cualquier app con un atajo de teclado y quieren saber qué dice el creador sobre la privacidad y dónde están los límites.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "reseña yap dictado",
      "app de dictado gratis para mac",
      "dictado en el dispositivo macos 26",
      "dictado por voz mac código abierto",
      "yap voz a texto mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Yap es una app de dictado para Mac de 4 MB con licencia MIT que, según el creador, usa los modelos de voz integrados en macOS 26, así que no incluye modelo propio.** Pulsas un atajo, hablas y el texto se pega en la app que usas; según el creador, la transcripción se ejecuta en el Mac con el framework Speech de Apple. Necesita un Mac con Apple Silicon.",
    quickAnswerTop: {
      es: {
        question: "¿Yap envía mi voz a la nube?",
        answer: "No, según el creador. La web dice que la transcripción se ejecuta en tu Mac con el framework Speech de Apple y que el audio no sale del Mac; el README dice que la app no tiene código de red. El README añade que las versiones para Intel hasta la 0.1.4 sí enviaban llamadas a Apple.",
        bullets: [
          "Gratis y con licencia MIT, según el repositorio.",
          "macOS 26 o posterior en Apple Silicon; el creador dice que no hacen falta cuenta ni clave de API.",
          "Última versión: 0.1.17, publicada el 19 de noviembre de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Yap",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Yap",
        anchor: "setup"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Yap",
        anchor: "what-is-yap"
      },
      {
        label: "Funciones y límites",
        anchor: "features-and-limits"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad, consentimiento y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
            text: "Según el creador, Yap es una app de dictado gratuita y de código abierto para Mac con Apple Silicon y macOS 26 que transcribe con el framework Speech de Apple en el dispositivo."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo, hablas, lo pulsas de nuevo y el texto se pega en la app que usabas; según el README, Yap guarda un historial de transcripciones con búsqueda en tu Mac."
          }
        ],
        items: [
          "Motor: SpeechAnalyzer de Apple; según el README, Yap no incluye ningún modelo de voz propio.",
          "Atajo: ⌘⇧D por defecto y reasignable, con disparadores de una sola tecla como la mayúscula derecha (README).",
          "Privacidad, según el creador: sin cuenta, sin clave de API, sin telemetría y el audio no sale del Mac.",
          "Requisitos: macOS 26 (Tahoe) y un Mac con Apple Silicon; los Mac con Intel no son compatibles.",
          "Última versión: 0.1.17, publicada el 19 de noviembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Yap en la práctica. Esta reseña se basa en el repositorio, las páginas de versiones y el registro de incidencias del proyecto, y en la web del creador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Yap",
        content: [
          "**Descarga Yap desde la web oficial o desde la página de versiones de GitHub.** La versión incluye una imagen de disco Yap.dmg; según el README, las compilaciones publicadas están firmadas y notarizadas, y también se documenta la instalación con Homebrew."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web",
            Enlace: "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            Elemento: "Descargas (última versión)",
            Enlace: "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            Elemento: "README",
            Enlace: "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "PromptQuorum no encontró una política de privacidad propia de Yap; las declaraciones de privacidad están en la web y en el README. Según el README, compilar desde el código fuente requiere Xcode 26."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Yap",
        numberedItems: [
          "Descarga Yap.dmg desde [frigade.com/yap](https://frigade.com/yap) o las [versiones de GitHub](https://github.com/FrigadeHQ/yap/releases), o ejecuta `brew install --cask frigadehq/tap/yap`.",
          "Arrastra Yap a la carpeta Aplicaciones y ábrelo.",
          "Concede acceso al micrófono, al reconocimiento de voz y a la automatización cuando lo pida.",
          "Activa Accesibilidad a mano en Ajustes del Sistema; macOS lo exige para las apps que escriben por ti.",
          "Pulsa ⌘⇧D, habla y vuelve a pulsar. El atajo se puede cambiar en los ajustes."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Yap"
        ],
        rows: [
          {
            Atributo: "Versión",
            Yap: "0.1.17"
          },
          {
            Atributo: "Publicada",
            Yap: "19 de noviembre de 2026"
          },
          {
            Atributo: "Último commit",
            Yap: "19 de noviembre de 2026"
          },
          {
            Atributo: "Licencia",
            Yap: "MIT, según el repositorio"
          },
          {
            Atributo: "Plataforma",
            Yap: "macOS 26+, Apple Silicon"
          },
          {
            Atributo: "Procesamiento",
            Yap: "En el Mac, según el creador"
          },
          {
            Atributo: "Precio",
            Yap: "Gratis, según el creador"
          },
          {
            Atributo: "Creador",
            Yap: "Frigade Inc., San Francisco, según sus términos"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "Qué hace Yap",
        content: [
          "**Yap es una herramienta de dictado en la barra de menús: pulsas un atajo, hablas, lo pulsas de nuevo y el texto se pega en la app que usabas.** Según el README, una ventana pequeña muestra una forma de onda en vivo y una vista previa continua mientras hablas.",
          "El atajo por defecto es ⌘⇧D y se puede reasignar, incluso a una sola tecla modificadora como la mayúscula derecha. Pulsar escape dos veces descarta un dictado en curso. Yap sigue el micrófono predeterminado del sistema y el inicio al abrir sesión está desactivado por defecto (README).",
          "Cada transcripción se guarda localmente con búsqueda, copia y borrado, según el README. Yap puede estar en la barra de menús, en el Dock, en ambos o en ninguno. Frigade, la empresa que lo creó, dice que usa Yap para dar instrucciones a agentes de programación, escribir correos y enviar mensajes de Slack."
        ]
      },
      details: {
        id: "features-and-limits",
        title: "Funciones y límites",
        content: [
          "**Yap usa los modelos de voz que ofrece macOS en lugar de incluir los suyos.** El README dice que llama a SpeechAnalyzer y SpeechTranscriber de Apple, así que la precisión y los idiomas dependen de los modelos de Apple."
        ],
        columns: [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Motor de voz",
            "Según el proyecto": "SpeechAnalyzer de Apple; sin modelo incluido (README)",
            "Límite": "Depende de los modelos de Apple"
          },
          {
            Elemento: "Idiomas",
            "Según el proyecto": "Sigue el idioma del sistema (README)",
            "Límite": "Sin lista de idiomas"
          },
          {
            Elemento: "Uso sin conexión",
            "Según el proyecto": "Sin conexión cuando macOS tiene el modelo (web)",
            "Límite": "macOS gestiona el modelo"
          },
          {
            Elemento: "Permisos",
            "Según el proyecto": "Micrófono, reconocimiento de voz, accesibilidad, automatización",
            "Límite": "Accesibilidad, a mano"
          },
          {
            Elemento: "Hardware",
            "Según el proyecto": "macOS 26, Apple Silicon; unos 60 MB en reposo (README)",
            "Límite": "Sin Mac con Intel"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Dar instrucciones a un agente de código.** El creador dice que usa Yap para esto: dicta en la terminal y usa la vista previa en vivo para descartar una mala toma antes de insertarla.",
          "**Correos y mensajes de Slack.** Haz clic en el campo, pulsa el atajo, habla y vuelve a pulsar.",
          "**Dictado con una tecla.** Asigna una sola tecla modificadora, como Mayús derecha.",
          "**Reutilizar texto.** Busca en el historial local y copia de nuevo una transcripción anterior."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**El texto no se pega.** Comprueba que Accesibilidad esté activada en Ajustes del Sistema.",
          "**Esperar compatibilidad con Intel.** Las versiones actuales necesitan Apple Silicon.",
          "**Compilarlo tú y perder permisos.** Según el README, las compilaciones locales se firman ad hoc y macOS trata cada recompilación como una app nueva; usa «Reset and re-grant» en los ajustes.",
          "**Un idioma sin modelo en el dispositivo.** Según el README, el dictado se detiene en vez de enviar audio a otro sitio.",
          "**Ventana tardía y CPU alta en reposo.** Una incidencia abierta lo relaciona con guardados del historial que fallan ([incidencia n.º 44](https://github.com/FrigadeHQ/yap/issues/44), informe de usuario)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad, consentimiento y límites",
        content: [
          "**Según el creador, Yap mantiene el audio y el texto en el Mac: la web dice que el audio no sale de tu Mac y el README dice que la app no tiene código de red, ni cuenta, ni telemetría.**"
        ],
        items: [
          "El README dice que Yap solo usa la API SpeechAnalyzer del dispositivo; si no puede procesar tu idioma en el dispositivo, el dictado se detiene en lugar de enviar audio a ningún sitio.",
          "El README dice que los Mac con Intel no son compatibles porque la única vía allí enviaba audio a Apple, y añade que las versiones 0.1.4 y anteriores, que admitían Intel, envían llamadas de API a Apple.",
          "Para insertar el texto, Yap lo escribe en el portapapeles, activa ⌘V mediante System Events y luego restaura el contenido anterior del portapapeles, según el README. Si usas un gestor del portapapeles, comprueba si registra el texto.",
          "El README dice que las transcripciones se guardan localmente en SwiftData y se pueden borrar en la app; no describe cifrado, así que borra tú mismo las entradas si el texto es sensible.",
          "El dictado capta lo que oye el micrófono. Si dictas llamadas, reuniones o palabras de otras personas, eres responsable de obtener el consentimiento y de cumplir las normas de grabación y privacidad que te apliquen. Las páginas de Yap no tratan este tema, y esto no es asesoramiento jurídico."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap frente a alternativas",
        content: [
          "Estas herramientas de dictado también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio (según creadores)"
        ],
        rows: [
          {
            Herramienta: "Yap",
            "Elígela cuando": "Quieres una herramienta de dictado de código abierto para Mac que, según su README, usa los modelos de voz de Apple",
            "Precio (según creadores)": "Gratis"
          },
          {
            Herramienta: "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            "Elígela cuando": "Quieres otra app de dictado de código abierto para Mac, con modelos de voz descargables",
            "Precio (según creadores)": "Gratis"
          },
          {
            Herramienta: "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Elígela cuando": "También quieres transcribir archivos y grabar reuniones en un Mac",
            "Precio (según creadores)": "Gratis"
          },
          {
            Herramienta: "[Handy](/es/power-local-llm/handy-review)",
            "Elígela cuando": "Quieres dictado de código abierto también en Windows o Linux",
            "Precio (según creadores)": "Gratis"
          },
          {
            Herramienta: "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Elígela cuando": "Quieres una sola app de dictado para ordenadores y móviles, con modelos en la nube opcionales",
            "Precio (según creadores)": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Yap es gratis?",
            a: "Sí, según el creador: la web dice que Yap es de uso gratuito y el repositorio tiene licencia MIT. El README dice que no hay cuenta ni clave de API."
          },
          {
            q: "¿En qué Mac funciona Yap?",
            a: "En Mac con chip Apple Silicon y macOS 26 (Tahoe), según la web y el README. Los Mac con Intel no son compatibles."
          },
          {
            q: "¿Yap funciona sin conexión?",
            a: "Según la web, sí, cuando macOS ya tiene el modelo de voz de tu idioma. El README dice que Yap no incluye ningún modelo propio."
          },
          {
            q: "¿Qué idiomas admite Yap?",
            a: "No se publica una lista. Según el README, Yap sigue hoy el idioma del sistema y un selector de idioma es la próxima incorporación más probable; la disponibilidad depende de los modelos de Apple en el dispositivo."
          },
          {
            q: "¿Puedo dictar reuniones u otras personas con Yap?",
            a: "Las páginas de Yap no tratan la grabación de otras personas. Según dónde vivas, dictar el habla de otra persona puede requerir su consentimiento, así que revisa las normas que te apliquen. Esto no es asesoramiento jurídico."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Yap encaja con usuarios de Mac con macOS 26 y Apple Silicon que quieren una herramienta de dictado gratuita, de código abierto y controlada con un atajo, con transcripción en el Mac y sin cuenta, tal como la describe el creador.",
          "Las reservas: Yap solo funciona con macOS 26 y Apple Silicon, los idiomas dependen de los modelos de voz que ofrece Apple y el proyecto es joven, con la primera versión el 24 de julio de 2026 y la 0.1.17 como última. El README dice que el conjunto de funciones es pequeño a propósito. Según el README, Yap lo crea Frigade, una empresa que vende software de incorporación dentro de productos."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README y licencia.",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — versión 0.1.17 y descarga.",
          "[Web](https://frigade.com/yap) — funciones, requisitos y descarga.",
          "[Términos de Frigade](https://frigade.com/terms) — dirección de la empresa y ley aplicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[LLM locales de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-fr.webp",
    title: "Yap avis : une dictée Mac de 4 Mo avec Apple Speech",
    seoTitle: "Yap avis : une dictée Mac de 4 Mo avec Apple Speech",
    intro: "Selon son éditeur, Frigade, Yap est une application de dictée gratuite et open source pour Mac : vous appuyez sur un raccourci, vous parlez, et le texte est collé dans l’application que vous utilisez. La transcription s’exécute sur le Mac avec le framework Speech d’Apple, selon l’éditeur. Cet avis couvre les fonctions, les limites et les alternatives.",
    metaDescription: "Avis Yap : appli de dictée Mac de 4 Mo sous licence MIT qui utilise les modèles vocaux intégrés à macOS 26. Installation, autorisations, limites.",
    twitterDescription: "Appli de dictée Mac open source de 4 Mo qui, selon son README, utilise les modèles vocaux de macOS 26. Installation, autorisations, alternatives.",
    audience: "Les utilisateurs de Mac sous macOS 26 avec une puce Apple Silicon qui veulent dicter dans n’importe quelle application avec un raccourci clavier et savoir ce que l’éditeur dit de la confidentialité et où se trouvent les limites.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "test yap dictée",
      "appli de dictée mac gratuite",
      "dictée sur l’appareil macos 26",
      "saisie vocale mac open source",
      "yap reconnaissance vocale mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Yap est une appli de dictée pour Mac de 4 Mo sous licence MIT qui, selon l’éditeur, utilise les modèles vocaux intégrés à macOS 26 et n’embarque donc aucun modèle propre.** Vous appuyez sur un raccourci, parlez, et le texte est collé dans l’application utilisée ; selon l’éditeur, la transcription s’exécute sur le Mac avec le framework Speech d’Apple. Un Mac Apple Silicon est nécessaire.",
    quickAnswerTop: {
      fr: {
        question: "Yap envoie-t-il ma voix dans le cloud ?",
        answer: "Pas selon l’éditeur. Le site indique que la transcription s’exécute sur votre Mac avec le framework Speech d’Apple et que l’audio reste sur le Mac ; le README indique que l’appli ne contient aucun code réseau. Le README précise que les versions Intel jusqu’à la 0.1.4 envoyaient bien des appels à Apple.",
        bullets: [
          "Gratuit et sous licence MIT, selon le dépôt.",
          "macOS 26 ou plus récent sur Apple Silicon ; l’éditeur indique qu’aucun compte ni clé d’API n’est nécessaire.",
          "Dernière version : 0.1.17, publiée le 19 novembre 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Yap",
        anchor: "get-it"
      },
      {
        label: "Installer Yap pas à pas",
        anchor: "setup"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Yap",
        anchor: "what-is-yap"
      },
      {
        label: "Fonctions et limites",
        anchor: "features-and-limits"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité, consentement et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Lectures associées",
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
            text: "Selon l’éditeur, Yap est une appli de dictée gratuite et open source pour les Mac Apple Silicon sous macOS 26 qui transcrit avec le framework Speech d’Apple sur l’appareil."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci, vous parlez, vous appuyez de nouveau, et le texte est collé dans l’application utilisée ; selon le README, Yap garde sur votre Mac un historique des transcriptions avec recherche."
          }
        ],
        items: [
          "Moteur : SpeechAnalyzer d’Apple ; selon le README, Yap n’embarque aucun modèle vocal propre.",
          "Raccourci : ⌘⇧D par défaut, modifiable, y compris avec une seule touche comme la touche Maj de droite (README).",
          "Confidentialité, selon l’éditeur : pas de compte, pas de clé d’API, pas de télémétrie, et l’audio reste sur le Mac.",
          "Prérequis : macOS 26 (Tahoe) et un Mac Apple Silicon ; les Mac Intel ne sont pas pris en charge.",
          "Dernière version : 0.1.17, publiée le 19 novembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Yap en pratique. Cet avis s’appuie sur le dépôt, les pages de versions et le suivi des tickets du projet, ainsi que sur le site de l’éditeur."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Yap",
        content: [
          "**Téléchargez Yap depuis le site officiel ou depuis la page des versions GitHub.** La version fournit une image disque Yap.dmg ; selon le README, les versions publiées sont signées et notarisées, et une installation via Homebrew est aussi documentée."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            "Élément": "Téléchargements (dernière version)",
            Lien: "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            "Élément": "README",
            Lien: "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "PromptQuorum n’a pas trouvé de politique de confidentialité propre à Yap ; les déclarations sur la confidentialité figurent sur le site et dans le README. Selon le README, compiler depuis le code source demande Xcode 26."
      },
      setup: {
        id: "setup",
        title: "Installer Yap pas à pas",
        numberedItems: [
          "Téléchargez Yap.dmg sur [frigade.com/yap](https://frigade.com/yap) ou les [versions GitHub](https://github.com/FrigadeHQ/yap/releases), ou lancez `brew install --cask frigadehq/tap/yap`.",
          "Glissez Yap dans le dossier Applications et ouvrez-le.",
          "Autorisez le micro, la reconnaissance vocale et l’automatisation quand c’est demandé.",
          "Activez l’accessibilité à la main dans les Réglages Système ; macOS l’exige pour les applis qui saisissent du texte à votre place.",
          "Appuyez sur ⌘⇧D, parlez, appuyez de nouveau. Le raccourci se modifie dans les réglages."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Yap"
        ],
        rows: [
          {
            "Critère": "Version",
            Yap: "0.1.17"
          },
          {
            "Critère": "Publiée le",
            Yap: "19 novembre 2026"
          },
          {
            "Critère": "Dernier commit",
            Yap: "19 novembre 2026"
          },
          {
            "Critère": "Licence",
            Yap: "MIT, selon le dépôt"
          },
          {
            "Critère": "Plateforme",
            Yap: "macOS 26+, Apple Silicon"
          },
          {
            "Critère": "Traitement",
            Yap: "Sur le Mac, selon l’éditeur"
          },
          {
            "Critère": "Prix",
            Yap: "Gratuit, selon l’éditeur"
          },
          {
            "Critère": "Éditeur",
            Yap: "Frigade Inc., San Francisco, selon ses conditions"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "Ce que fait Yap",
        content: [
          "**Yap est un outil de dictée dans la barre des menus : vous appuyez sur un raccourci, vous parlez, vous appuyez de nouveau, et le texte est collé dans l’application utilisée.** Selon le README, une petite fenêtre affiche une forme d’onde en direct et un aperçu continu pendant que vous parlez.",
          "Le raccourci par défaut est ⌘⇧D et peut être modifié, y compris pour une seule touche de modification comme Maj de droite. Appuyer deux fois sur Échap annule une dictée en cours. Yap suit le micro par défaut du système, et le lancement à l’ouverture de session est désactivé par défaut (README).",
          "Chaque transcription est enregistrée localement avec recherche, copie et suppression, selon le README. Yap peut se placer dans la barre des menus, dans le Dock, dans les deux ou dans aucun. Frigade, l’entreprise derrière l’outil, dit l’utiliser pour piloter des agents de code, rédiger des e-mails et envoyer des messages Slack."
        ]
      },
      details: {
        id: "features-and-limits",
        title: "Fonctions et limites",
        content: [
          "**Yap utilise les modèles vocaux fournis par macOS au lieu d’en embarquer.** Le README indique qu’il appelle SpeechAnalyzer et SpeechTranscriber d’Apple ; la précision et les langues dépendent donc des modèles d’Apple."
        ],
        columns: [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Moteur vocal",
            "Selon le projet": "SpeechAnalyzer d’Apple ; aucun modèle embarqué (README)",
            Limite: "Dépend des modèles d’Apple"
          },
          {
            "Élément": "Langues",
            "Selon le projet": "Suit la langue du système (README)",
            Limite: "Aucune liste de langues"
          },
          {
            "Élément": "Usage hors ligne",
            "Selon le projet": "Hors ligne dès que macOS a le modèle (site)",
            Limite: "macOS gère le modèle"
          },
          {
            "Élément": "Autorisations",
            "Selon le projet": "Micro, reconnaissance vocale, accessibilité, automatisation",
            Limite: "Accessibilité à la main"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "macOS 26, Apple Silicon ; env. 60 Mo au repos (README)",
            Limite: "Pas de Mac Intel"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Guider un agent de code.** L’éditeur dit utiliser Yap pour cela : dictez dans le terminal et, grâce à l’aperçu en direct, abandonnez une mauvaise prise avant son insertion.",
          "**E-mails et messages Slack.** Cliquez dans le champ, appuyez sur le raccourci, parlez, appuyez de nouveau.",
          "**Dictée à une touche.** Définissez une seule touche de modification, par exemple la touche Maj droite.",
          "**Réutiliser un texte.** Cherchez dans l’historique local et recopiez une ancienne transcription."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Le texte n’est pas collé.** Vérifiez que l’accessibilité est activée dans les Réglages Système.",
          "**Attendre une prise en charge d’Intel.** Les versions actuelles exigent Apple Silicon.",
          "**Compiler soi-même et perdre les autorisations.** Selon le README, les builds locaux sont signés ad hoc et macOS traite chaque recompilation comme une nouvelle appli ; utilisez « Reset and re-grant » dans les réglages.",
          "**Une langue sans modèle sur l’appareil.** Selon le README, la dictée s’arrête au lieu d’envoyer l’audio ailleurs.",
          "**Fenêtre tardive et processeur élevé au repos.** Un ticket ouvert relie ce problème à des enregistrements d’historique qui échouent ([ticket n° 44](https://github.com/FrigadeHQ/yap/issues/44), signalement d’utilisateur)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité, consentement et limites",
        content: [
          "**Selon l’éditeur, Yap garde l’audio et le texte sur le Mac : le site indique que l’audio reste sur votre Mac, et le README indique que l’appli n’a ni code réseau, ni compte, ni télémétrie.**"
        ],
        items: [
          "Le README indique que Yap n’utilise que l’API SpeechAnalyzer sur l’appareil ; si elle ne gère pas votre langue sur l’appareil, la dictée s’arrête au lieu d’envoyer l’audio ailleurs.",
          "Le README indique que les Mac Intel ne sont pas pris en charge parce que la seule voie envoyait l’audio à Apple, et précise que les versions 0.1.4 et antérieures, qui géraient Intel, envoient des appels d’API à Apple.",
          "Pour insérer le texte, Yap l’écrit dans le presse-papiers, déclenche ⌘V via System Events puis restaure l’ancien contenu du presse-papiers, selon le README. Si vous utilisez un gestionnaire de presse-papiers, vérifiez s’il enregistre le texte.",
          "Le README indique que les transcriptions sont stockées localement dans SwiftData et peuvent être supprimées dans l’appli ; il ne décrit aucun chiffrement, supprimez donc vous-même les entrées sensibles.",
          "La dictée capte ce que le micro entend. Si vous dictez des appels, des réunions ou les propos d’autres personnes, il vous revient d’obtenir leur consentement et de respecter les règles d’enregistrement et de confidentialité qui s’appliquent à vous. Les pages de Yap n’abordent pas ce point, et ceci n’est pas un conseil juridique."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap face aux alternatives",
        content: [
          "Ces outils de dictée figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix (selon les éditeurs)"
        ],
        rows: [
          {
            Outil: "Yap",
            "À choisir si": "Vous voulez un outil de dictée Mac open source qui, selon son README, utilise les modèles vocaux d’Apple",
            "Prix (selon les éditeurs)": "Gratuit"
          },
          {
            Outil: "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            "À choisir si": "Vous voulez une autre appli de dictée Mac open source, avec des modèles vocaux téléchargeables",
            "Prix (selon les éditeurs)": "Gratuit"
          },
          {
            Outil: "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "À choisir si": "Vous voulez aussi transcrire des fichiers et enregistrer des réunions sur Mac",
            "Prix (selon les éditeurs)": "Gratuit"
          },
          {
            Outil: "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée open source aussi sous Windows ou Linux",
            "Prix (selon les éditeurs)": "Gratuit"
          },
          {
            Outil: "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "À choisir si": "Vous voulez une seule appli de dictée pour ordinateurs et téléphones, avec des modèles cloud facultatifs",
            "Prix (selon les éditeurs)": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Yap est-il gratuit ?",
            a: "Oui, selon l’éditeur : le site indique que Yap est gratuit et le dépôt est sous licence MIT. Le README indique qu’il n’y a ni compte ni clé d’API."
          },
          {
            q: "Sur quels Mac Yap fonctionne-t-il ?",
            a: "Sur les Mac à puce Apple Silicon sous macOS 26 (Tahoe), selon le site et le README. Les Mac Intel ne sont pas pris en charge."
          },
          {
            q: "Yap fonctionne-t-il hors ligne ?",
            a: "Selon le site, oui, dès que macOS dispose du modèle vocal de votre langue. Le README indique que Yap n’embarque aucun modèle propre."
          },
          {
            q: "Quelles langues Yap prend-il en charge ?",
            a: "Aucune liste n’est publiée. Selon le README, Yap suit aujourd’hui la langue du système et un sélecteur de langue est l’ajout le plus probable ; la disponibilité dépend des modèles d’Apple sur l’appareil."
          },
          {
            q: "Puis-je dicter des réunions ou d’autres personnes avec Yap ?",
            a: "Les pages de Yap n’abordent pas l’enregistrement d’autres personnes. Selon l’endroit où vous vivez, dicter les propos d’autrui peut exiger son consentement ; vérifiez les règles qui s’appliquent à vous. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Yap convient aux utilisateurs de Mac sous macOS 26 et Apple Silicon qui veulent un outil de dictée gratuit, open source et piloté par raccourci, avec une transcription sur le Mac et sans compte, comme le décrit l’éditeur.",
          "Les réserves : Yap ne fonctionne que sous macOS 26 et Apple Silicon, les langues dépendent des modèles vocaux fournis par Apple, et le projet est jeune, avec une première version le 24 juillet 2026 et la 0.1.17 comme dernière. Le README indique que l’ensemble des fonctions est volontairement réduit. Selon le README, Yap est conçu par Frigade, une entreprise qui vend des logiciels d’onboarding intégrés aux produits."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README et licence.",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — version 0.1.17 et téléchargement.",
          "[Site web](https://frigade.com/yap) — fonctions, prérequis et téléchargement.",
          "[Conditions de Frigade](https://frigade.com/terms) — adresse de l’entreprise et droit applicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-ja.webp",
    title: "Yapレビュー：Apple Speechの4MB音声入力",
    seoTitle: "Yapレビュー：Apple Speechの4MB音声入力",
    intro: "開発元のFrigadeによると、Yapは無料のオープンソースMac用音声入力アプリです。ショートカットを押して話すと、使用中のアプリにテキストが貼り付けられます。文字起こしはAppleのSpeechフレームワークでMac上で実行されると、開発元は説明しています。このレビューでは機能、限界、代替ツールを扱います。",
    metaDescription: "Yapレビュー。macOS 26内蔵の音声認識モデルを使う4MB・MITライセンスのMac用音声入力アプリ。導入手順、権限、制限、代替アプリを解説します。",
    twitterDescription: "READMEによればmacOS 26内蔵の音声認識モデルを使う、4MBのオープンソースMac音声入力アプリ。導入、権限、代替を解説。",
    audience: "macOS 26とApple siliconチップを搭載したMacで、キーボードショートカットでどのアプリにも音声入力したい方、プライバシーについて開発元が何と述べているか、限界はどこかを知りたい方。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "yap 音声入力 レビュー",
      "無料 mac 音声入力 アプリ",
      "macos 26 オンデバイス 音声入力",
      "オープンソース mac 音声入力",
      "yap 文字起こし mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**開発元によると、YapはmacOS 26に内蔵された音声認識モデルを使う4MBのMac用音声入力アプリ（MITライセンス）で、独自モデルを同梱していません。** ショートカットを押して話すと、テキストが使用中のアプリに貼り付けられます。開発元によると、文字起こしはAppleのSpeechフレームワークでMac上で実行されます。Apple siliconのMacが必要です。",
    quickAnswerTop: {
      ja: {
        question: "Yapは音声をクラウドに送りますか？",
        answer: "開発元の説明では、送りません。サイトには、文字起こしはAppleのSpeechフレームワークでMac上で実行され、音声はMacの外に出ないと書かれています。READMEにはネットワーク用のコードはないとあります。またREADMEによると、0.1.4までのIntel向けバージョンはAppleに呼び出しを送信していました。",
        bullets: [
          "リポジトリによると無料でMITライセンスです。",
          "Apple silicon搭載のmacOS 26以降が対象で、開発元はアカウントもAPIキーも不要としています。",
          "最新リリース：0.1.17、2026年11月19日公開。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Yapの入手",
        anchor: "get-it"
      },
      {
        label: "Yapのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "Yapでできること",
        anchor: "what-is-yap"
      },
      {
        label: "機能と限界",
        anchor: "features-and-limits"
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
        label: "プライバシー、同意、限界",
        anchor: "privacy"
      },
      {
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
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
            text: "開発元によると、YapはAppleのオンデバイスSpeechフレームワークで文字起こしする、Apple silicon・macOS 26向けの無料オープンソース音声入力アプリです。"
          },
          {
            type: "plain-terms",
            text: "ショートカットを押して話し、もう一度押すと、直前まで使っていたアプリにテキストが貼り付けられます。READMEによると、文字起こしの履歴はMac上に保存され検索できます。"
          }
        ],
        items: [
          "エンジン：AppleのSpeechAnalyzer。READMEによると、Yapは独自の音声モデルを同梱していません。",
          "ショートカット：既定は⌘⇧Dで変更可能。右Shiftのような単一キーも指定できます（README）。",
          "開発元の説明によるプライバシー：アカウントなし、APIキーなし、テレメトリなし、音声はMacの外に出ません。",
          "必要環境：macOS 26（Tahoe）とApple siliconのMac。Intel Macは非対応です。",
          "最新リリース：0.1.17、2026年11月19日公開。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはYapを実機で検証していません。本レビューはプロジェクトのリポジトリ、リリースページ、Issueトラッカー、開発元のサイトに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Yapを入手する",
        content: [
          "**Yapは公式サイトまたはGitHubのリリースページからダウンロードできます。** リリースにはYap.dmgのディスクイメージが含まれ、READMEによると公開ビルドは署名・公証済みで、Homebrewでのインストール方法も記載されています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            "項目": "ダウンロード（最新リリース）",
            "リンク": "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            "項目": "README",
            "リンク": "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "PromptQuorumはYap専用のプライバシーポリシーを見つけられませんでした。プライバシーに関する記述は公式サイトとREADMEにあります。READMEによると、ソースからのビルドにはXcode 26が必要です。"
      },
      setup: {
        id: "setup",
        title: "Yapのセットアップ手順",
        numberedItems: [
          "[frigade.com/yap](https://frigade.com/yap)か[GitHubのリリース](https://github.com/FrigadeHQ/yap/releases)からYap.dmgを入手するか、`brew install --cask frigadehq/tap/yap` を実行します。",
          "Yapをアプリケーションフォルダにドラッグして開きます。",
          "求められたら、マイク、音声認識、オートメーションを許可します。",
          "システム設定でアクセシビリティを手動でオンにします。代わりに入力するアプリにはmacOSで必須です。",
          "⌘⇧Dを押して話し、もう一度押します。ショートカットは設定で変更できます。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Yap"
        ],
        rows: [
          {
            "項目": "バージョン",
            Yap: "0.1.17"
          },
          {
            "項目": "公開日",
            Yap: "2026年11月19日"
          },
          {
            "項目": "最終コミット",
            Yap: "2026年11月19日"
          },
          {
            "項目": "ライセンス",
            Yap: "MIT（リポジトリによる）"
          },
          {
            "項目": "対応環境",
            Yap: "macOS 26以降、Apple silicon"
          },
          {
            "項目": "処理",
            Yap: "Mac上（開発元の説明）"
          },
          {
            "項目": "価格",
            Yap: "無料（開発元の説明）"
          },
          {
            "項目": "開発元",
            Yap: "Frigade Inc.（サンフランシスコ、利用規約より）"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "Yapでできること",
        content: [
          "**Yapはメニューバーに常駐する音声入力ツールです。ショートカットを押して話し、もう一度押すと、直前まで使っていたアプリにテキストが貼り付けられます。** READMEによると、話している間は小さなウィンドウにライブの波形と途中経過のプレビューが表示されます。",
          "既定のショートカットは⌘⇧Dで、右Shiftのような単一の修飾キーを含めて変更できます。Escを2回押すと進行中の音声入力を破棄します。Yapはシステムの既定マイクに従い、ログイン時の起動は既定でオフです（README）。",
          "READMEによると、文字起こしはすべてローカルに保存され、検索、コピー、削除ができます。Yapはメニューバー、Dock、両方、またはどちらにも表示しない設定にできます。開発元のFrigadeは、コーディングエージェントへの指示、メールの作成、Slackメッセージの送信にYapを使っていると述べています。"
        ]
      },
      details: {
        id: "features-and-limits",
        title: "機能と限界",
        content: [
          "**Yapは独自のモデルを同梱せず、macOSが提供する音声モデルを使います。** READMEによるとAppleのSpeechAnalyzerとSpeechTranscriberを呼び出すため、精度や対応言語はAppleのモデルに左右されます。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "限界"
        ],
        rows: [
          {
            "項目": "音声エンジン",
            "プロジェクトの説明": "Apple SpeechAnalyzer、モデル同梱なし（README）",
            "限界": "Appleのモデル次第"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "システムの言語に従う（README）",
            "限界": "言語一覧の記載なし"
          },
          {
            "項目": "オフライン利用",
            "プロジェクトの説明": "macOSにモデルがあればオフライン可（公式サイト）",
            "限界": "モデルはmacOSが管理"
          },
          {
            "項目": "権限",
            "プロジェクトの説明": "マイク、音声認識、アクセシビリティ、オートメーション",
            "限界": "アクセシビリティは手動設定"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "macOS 26、Apple silicon、待機時約60 MB（README）",
            "限界": "Intel Macは非対応"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**コーディングエージェントへの指示。** 開発元はこの用途にYapを使うと述べています。ターミナルに音声入力し、ライブプレビューで失敗した録音を挿入前に破棄します。",
          "**メールとSlack。** 入力欄をクリックし、ショートカットを押して話し、もう一度押します。",
          "**1キーで音声入力。** 右Shiftなどの修飾キー単独をトリガーにできます。",
          "**テキストの再利用。** ローカル履歴を検索し、過去の文字起こしをもう一度コピーします。日本語が使えるかは、macOSのオンデバイス音声モデルに依存します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**テキストが貼り付けられない。** システム設定でアクセシビリティがオンか確認します。",
          "**Intel Macでの利用を期待する。** 現行版はApple siliconが必要です。",
          "**自分でビルドして権限が失われる。** READMEによると、ローカルビルドはアドホック署名のため、再ビルドのたびに新しいアプリと見なされます。設定の「Reset and re-grant」を使います。",
          "**端末内モデルのない言語。** READMEによると、音声をどこかに送る代わりに音声入力は停止します。",
          "**ウィンドウの表示が遅く、待機時のCPU負荷が高い。** 履歴の保存失敗が原因とする未解決の報告があります（[Issue #44](https://github.com/FrigadeHQ/yap/issues/44)、利用者の報告）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシー、同意、限界",
        content: [
          "**開発元によると、Yapは音声とテキストをMac上にとどめます。サイトには音声はMacの外に出ないとあり、READMEにはネットワーク用のコード、アカウント、テレメトリはないとあります。**"
        ],
        items: [
          "READMEによると、Yapは端末上のSpeechAnalyzer APIだけを使います。お使いの言語を端末上で処理できない場合、音声をどこかへ送らず、音声入力が停止します。",
          "READMEによると、Intel Macでは音声をAppleに送る方法しかなかったため非対応としており、Intelに対応していた0.1.4以前のバージョンはAppleにAPI呼び出しを送信すると説明しています。",
          "READMEによると、テキストを挿入するときYapはクリップボードに書き込み、System Events経由で⌘Vを実行し、その後で元のクリップボードの内容を復元します。クリップボード管理ツールを使っている場合は、テキストが記録されないか確認してください。",
          "READMEによると、文字起こしはSwiftDataにローカル保存され、アプリ内で削除できます。暗号化については書かれていないため、機密性の高い内容は自分で削除してください。",
          "音声入力はマイクが拾った音をそのまま取り込みます。通話、会議、他の人の発言を音声入力する場合、同意の取得と、お住まいの地域の録音・プライバシー規則の順守はご自身の責任です。Yapのページはこの点に触れていません。これは法的助言ではありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yapと代替ツールの比較",
        content: [
          "ディレクトリには次の音声入力ツールも載っています。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格（各開発元の説明）"
        ],
        rows: [
          {
            "ツール": "Yap",
            "向いている場合": "READMEによるとAppleの音声モデルを使う、オープンソースのMac用音声入力ツールがほしい",
            "価格（各開発元の説明）": "無料"
          },
          {
            "ツール": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "向いている場合": "ダウンロード式の音声モデルを備えた、別のオープンソースMac用音声入力アプリがほしい",
            "価格（各開発元の説明）": "無料"
          },
          {
            "ツール": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "向いている場合": "Macでファイルの文字起こしや会議の録音もしたい",
            "価格（各開発元の説明）": "無料"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "Mac以外にWindowsやLinuxでもオープンソースの音声入力を使いたい",
            "価格（各開発元の説明）": "無料"
          },
          {
            "ツール": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "向いている場合": "パソコンとスマホで使える音声入力アプリで、任意のクラウドモデルも使いたい",
            "価格（各開発元の説明）": "フリーミアム"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Yapは無料ですか？",
            a: "開発元の説明では無料です。サイトには無料で使えるとあり、リポジトリのライセンスはMITです。READMEにはアカウントもAPIキーもないとあります。"
          },
          {
            q: "YapはどのMacで動きますか？",
            a: "サイトとREADMEによると、macOS 26（Tahoe）を搭載したApple siliconチップのMacです。Intel Macは非対応です。"
          },
          {
            q: "Yapはオフラインで使えますか？",
            a: "サイトによると、お使いの言語の音声モデルがmacOSにあればオフラインで使えます。READMEによると、Yapは独自のモデルを持ちません。"
          },
          {
            q: "Yapはどの言語に対応していますか？",
            a: "言語の一覧は公開されていません。READMEによると、現在Yapはシステムの言語に従い、次に追加される可能性が最も高いのは言語選択です。対応状況はAppleのオンデバイスモデルに左右されます。"
          },
          {
            q: "Yapで会議や他の人の発言を音声入力してもよいですか？",
            a: "Yapのページは他の人の録音について触れていません。お住まいの地域によっては、他人の発言の音声入力に本人の同意が必要になる場合があるため、適用される規則を確認してください。これは法的助言ではありません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Yapは、macOS 26とApple siliconのMacで、無料・オープンソースで、ショートカットで使え、開発元の説明どおりMac上で文字起こしされアカウントも不要な音声入力ツールを求める方に向いています。",
          "留意点：YapはmacOS 26とApple siliconでのみ動作し、対応言語はAppleが提供する音声モデルに左右され、プロジェクトはまだ新しく、最初のリリースは2026年7月24日、最新は0.1.17です。READMEは機能を意図的に絞っているとしています。READMEによると、Yapはプロダクト内オンボーディング用ソフトウェアを販売する企業Frigadeが開発しています。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — READMEとライセンス。",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — バージョン0.1.17とダウンロード。",
          "[公式サイト](https://frigade.com/yap) — 機能、必要環境、ダウンロード。",
          "[Frigadeの利用規約](https://frigade.com/terms) — 会社の住所と準拠法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールの並列比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-zh.webp",
    title: "Yap 评测：4 MB 的 Apple Speech 听写",
    seoTitle: "Yap 评测：4 MB 的 Apple Speech 听写",
    intro: "据开发者 Frigade 称，Yap 是一款免费开源的 Mac 听写应用：按下快捷键、开口说话，文字就会粘贴到你正在使用的应用中。开发者称，转录在 Mac 上通过 Apple 的 Speech 框架完成。本评测涵盖功能、限制和同类工具。",
    metaDescription: "Yap 评测：4 MB、MIT 许可的 Mac 听写应用，使用 macOS 26 内置语音模型。本评测包含安装步骤、权限说明、使用限制和可替代的同类应用。",
    twitterDescription: "据 README，这款 4 MB 开源 Mac 听写应用使用 macOS 26 内置语音模型。含安装、权限与替代方案。",
    audience: "使用 macOS 26 和 Apple 芯片的 Mac 用户，想用键盘快捷键在任意应用中听写，并想了解开发者对隐私的说法以及有哪些限制。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "yap 听写应用 评测",
      "免费 mac 听写应用",
      "macos 26 设备端听写",
      "开源 mac 语音输入",
      "yap 语音转文字 mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据开发者称，Yap 是一款 4 MB、MIT 许可的 Mac 听写应用，使用 macOS 26 内置的语音模型，因此不自带模型。** 按下快捷键说话，文字会粘贴到你正在使用的应用中；开发者称转录在 Mac 上通过 Apple 的 Speech 框架完成。需要 Apple 芯片的 Mac。",
    quickAnswerTop: {
      zh: {
        question: "Yap 会把我的语音发送到云端吗？",
        answer: "据开发者称不会。网站称转录在你的 Mac 上通过 Apple 的 Speech 框架完成，音频不会离开 Mac；README 称应用没有网络代码。README 还补充说，0.1.4 及更早的 Intel 版本会向 Apple 发送调用。",
        bullets: [
          "据代码仓库，免费并采用 MIT 许可。",
          "需要 Apple 芯片上的 macOS 26 或更高版本；开发者称无需账号或 API 密钥。",
          "最新版本：0.1.17，发布于 2026 年 11 月 19 日。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Yap",
        anchor: "get-it"
      },
      {
        label: "Yap 安装步骤",
        anchor: "setup"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "Yap 能做什么",
        anchor: "what-is-yap"
      },
      {
        label: "功能与限制",
        anchor: "features-and-limits"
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
        label: "隐私、同意与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
            text: "据开发者称，Yap 是面向 Apple 芯片、macOS 26 的免费开源听写应用，使用 Apple 的设备端 Speech 框架转录。"
          },
          {
            type: "plain-terms",
            text: "按下快捷键说话，再按一次，文字就会粘贴到刚才使用的应用中；据 README，Yap 会在你的 Mac 上保存可搜索的转录历史。"
          }
        ],
        items: [
          "引擎：Apple 的 SpeechAnalyzer；据 README，Yap 不自带语音模型。",
          "快捷键：默认 ⌘⇧D，可重新绑定，也可用右 Shift 等单个按键（README）。",
          "据开发者称的隐私情况：无账号、无 API 密钥、无遥测，音频留在 Mac 上。",
          "要求：macOS 26（Tahoe）和 Apple 芯片 Mac；不支持 Intel Mac。",
          "最新版本：0.1.17，发布于 2026 年 11 月 19 日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 Yap。本文依据项目代码仓库、发布页面、问题跟踪器以及开发者网站撰写。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Yap",
        content: [
          "**可从官网或 GitHub 发布页面下载 Yap。** 发布版本附带 Yap.dmg 磁盘映像；据 README，已发布的构建经过签名和公证，也记录了通过 Homebrew 安装的方式。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            "项目": "下载（最新版本）",
            "链接": "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            "项目": "README",
            "链接": "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "PromptQuorum 没有找到 Yap 专属的隐私政策；隐私相关说明位于官网和 README 中。据 README，从源代码构建需要 Xcode 26。"
      },
      setup: {
        id: "setup",
        title: "Yap 安装步骤",
        numberedItems: [
          "从 [frigade.com/yap](https://frigade.com/yap) 或 [GitHub 发布页](https://github.com/FrigadeHQ/yap/releases)下载 Yap.dmg，或运行 `brew install --cask frigadehq/tap/yap`。",
          "把 Yap 拖入“应用程序”文件夹并打开。",
          "按提示授予麦克风、语音识别和自动化权限。",
          "在系统设置中手动开启辅助功能；macOS 要求代替你输入的应用必须如此。",
          "按 ⌘⇧D 开始说话，再按一次结束。快捷键可在设置中修改。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Yap"
        ],
        rows: [
          {
            "项目": "版本",
            Yap: "0.1.17"
          },
          {
            "项目": "发布日期",
            Yap: "2026 年 11 月 19 日"
          },
          {
            "项目": "最近提交",
            Yap: "2026 年 11 月 19 日"
          },
          {
            "项目": "许可",
            Yap: "MIT（据代码仓库）"
          },
          {
            "项目": "平台",
            Yap: "macOS 26+，Apple 芯片"
          },
          {
            "项目": "处理方式",
            Yap: "在 Mac 上（据开发者）"
          },
          {
            "项目": "价格",
            Yap: "免费（据开发者）"
          },
          {
            "项目": "开发者",
            Yap: "Frigade Inc.，旧金山（据其服务条款）"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "Yap 能做什么",
        content: [
          "**Yap 是一款常驻菜单栏的听写工具：按下快捷键、说话、再按一次，文字就会粘贴到刚才使用的应用中。** 据 README，说话时会有一个小窗口显示实时波形和持续更新的预览。",
          "默认快捷键是 ⌘⇧D，可以重新绑定，包括右 Shift 这样的单个修饰键。连按两次 Esc 可放弃正在进行的听写。Yap 会跟随系统默认麦克风，开机自动启动默认关闭（README）。",
          "据 README，每条转录都会保存在本地，可搜索、复制和删除。Yap 可以显示在菜单栏、程序坞、两者都显示或都不显示。其背后的公司 Frigade 称，他们用 Yap 给编程智能体下指令、写邮件和发 Slack 消息。"
        ]
      },
      details: {
        id: "features-and-limits",
        title: "功能与限制",
        content: [
          "**Yap 使用 macOS 提供的语音模型，而不是自带模型。** README 称它调用 Apple 的 SpeechAnalyzer 和 SpeechTranscriber，因此准确度和语言覆盖取决于 Apple 的模型。"
        ],
        columns: [
          "项目",
          "项目所述",
          "限制"
        ],
        rows: [
          {
            "项目": "语音引擎",
            "项目所述": "Apple SpeechAnalyzer，不自带模型（README）",
            "限制": "取决于 Apple 的模型"
          },
          {
            "项目": "语言",
            "项目所述": "跟随系统语言（README）",
            "限制": "未给出语言列表"
          },
          {
            "项目": "离线使用",
            "项目所述": "macOS 有模型后可离线（官网）",
            "限制": "模型由 macOS 管理"
          },
          {
            "项目": "权限",
            "项目所述": "麦克风、语音识别、辅助功能、自动化",
            "限制": "辅助功能需手动开启"
          },
          {
            "项目": "硬件",
            "项目所述": "macOS 26，Apple 芯片；空闲约 60 MB（README）",
            "限制": "不支持 Intel Mac"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**给编程智能体下指令。** 开发者称自己就这样使用 Yap：在终端里口述，借助实时预览在插入前丢弃不满意的录音。",
          "**邮件和 Slack 消息。** 点击输入框，按快捷键说话，再按一次。",
          "**单键听写。** 可把右 Shift 等单个修饰键设为触发键。",
          "**复用文字。** 在本地历史中搜索，再次复制以前的转录。中文能否使用取决于 macOS 的设备端语音模型。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**文字没有粘贴。** 检查系统设置中的辅助功能是否已开启。",
          "**期待支持 Intel。** 当前版本需要 Apple 芯片。",
          "**自行构建后权限丢失。** README 称本地构建为临时签名，macOS 把每次重建当作新应用；请使用设置中的 “Reset and re-grant”。",
          "**没有设备端模型的语言。** 据 README，听写会停止，而不是把音频发到别处。",
          "**窗口出现慢、空闲时 CPU 占用高。** 一份未关闭的报告认为与历史记录保存失败有关（[问题 #44](https://github.com/FrigadeHQ/yap/issues/44)，用户反馈）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私、同意与限制",
        content: [
          "**据开发者称，Yap 将音频和文字保留在 Mac 上：网站称音频留在你的 Mac 上，README 称应用没有网络代码、没有账号、没有遥测。**"
        ],
        items: [
          "README 称 Yap 只使用设备端的 SpeechAnalyzer API；如果无法在设备上处理你的语言，听写会停止，而不会把音频发送到别处。",
          "README 称不支持 Intel Mac，因为那里唯一的方式会把音频发送给 Apple，并补充说支持 Intel 的 0.1.4 及更早版本会向 Apple 发送 API 调用。",
          "据 README，插入文字时，Yap 先把文字写入剪贴板，通过 System Events 触发 ⌘V，再恢复之前的剪贴板内容。如果你使用剪贴板管理工具，请检查它是否会记录这段文字。",
          "README 称转录以 SwiftData 保存在本地，可在应用中删除；它没有说明加密，所以敏感内容请自行删除。",
          "听写会采集麦克风听到的内容。如果你听写通话、会议或他人的话，需要自行负责取得同意并遵守适用于你的录音与隐私规定。Yap 的页面没有涉及这一点，本文也不是法律建议。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap 与替代方案",
        content: [
          "目录中还收录了以下听写工具。"
        ],
        columns: [
          "工具",
          "适合的情况",
          "价格（据各开发者）"
        ],
        rows: [
          {
            "工具": "Yap",
            "适合的情况": "想要据 README 使用 Apple 语音模型的开源 Mac 听写工具",
            "价格（据各开发者）": "免费"
          },
          {
            "工具": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "适合的情况": "想要另一款带可下载语音模型的开源 Mac 听写应用",
            "价格（据各开发者）": "免费"
          },
          {
            "工具": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "适合的情况": "还想在 Mac 上转录文件和录制会议",
            "价格（据各开发者）": "免费"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合的情况": "想在 Mac 之外的 Windows 或 Linux 上也用开源听写",
            "价格（据各开发者）": "免费"
          },
          {
            "工具": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "适合的情况": "想要一款覆盖电脑和手机的听写应用，并可选用云端模型",
            "价格（据各开发者）": "免费增值"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Yap 免费吗？",
            a: "据开发者称免费：网站称 Yap 可免费使用，代码仓库采用 MIT 许可。README 称没有账号，也不需要 API 密钥。"
          },
          {
            q: "Yap 能在哪些 Mac 上运行？",
            a: "据网站和 README，需要运行 macOS 26（Tahoe）的 Apple 芯片 Mac。不支持 Intel Mac。"
          },
          {
            q: "Yap 可以离线使用吗？",
            a: "据网站称可以，前提是 macOS 已有你所用语言的语音模型。README 称 Yap 不自带模型。"
          },
          {
            q: "Yap 支持哪些语言？",
            a: "没有公布语言列表。据 README，Yap 目前跟随系统语言，下一个最可能增加的功能是语言选择；可用语言取决于 Apple 的设备端模型。"
          },
          {
            q: "可以用 Yap 听写会议或他人的话吗？",
            a: "Yap 的页面没有涉及录制他人。视你所在地区而定，听写他人的话可能需要对方同意，请核对适用于你的规定。这不是法律建议。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Yap 适合使用 macOS 26 和 Apple 芯片 Mac、想要一款免费开源、靠快捷键操作、如开发者所述在 Mac 上转录且无需账号的听写工具的用户。",
          "需要注意的地方：Yap 只能在 macOS 26 和 Apple 芯片上运行，支持的语言取决于 Apple 提供的语音模型，而且项目还很年轻，首个版本发布于 2026 年 7 月 24 日，最新版本为 0.1.17。README 称功能集刻意保持精简。据 README，Yap 由销售产品内引导软件的公司 Frigade 开发。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README 和许可。",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — 版本 0.1.17 和下载。",
          "[官网](https://frigade.com/yap) — 功能、要求和下载。",
          "[Frigade 服务条款](https://frigade.com/terms) — 公司地址和适用法律。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-pt.webp",
    title: "Yap análise: ditado no Mac em 4 MB com o Apple Speech",
    seoTitle: "Yap análise: ditado no Mac em 4 MB com o Apple Speech",
    intro: "Segundo o criador, a Frigade, o Yap é um app de ditado gratuito e de código aberto para Mac: você aperta um atalho, fala e o texto é colado no app que está usando. A transcrição roda no Mac com o framework Speech da Apple, segundo o criador. Esta análise cobre recursos, limites e alternativas.",
    metaDescription: "Análise do Yap: app de ditado para Mac de 4 MB, licença MIT, que usa os modelos de voz integrados ao macOS 26. Instalação, permissões e limites.",
    twitterDescription: "App de ditado para Mac, de código aberto e 4 MB, que segundo o README usa os modelos de voz do macOS 26. Instalação, permissões e alternativas.",
    audience: "Usuários de Mac com macOS 26 e chip Apple Silicon que querem ditar em qualquer app com um atalho de teclado e querem saber o que o criador diz sobre privacidade e onde estão os limites.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "análise yap ditado",
      "app de ditado grátis para mac",
      "ditado no dispositivo macos 26",
      "digitação por voz mac código aberto",
      "yap voz para texto mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Yap é um app de ditado para Mac de 4 MB, com licença MIT, que segundo o criador usa os modelos de voz integrados ao macOS 26, portanto não traz modelo próprio.** Você aperta um atalho, fala, e o texto é colado no app em uso; segundo o criador, a transcrição roda no Mac com o framework Speech da Apple. É necessário um Mac com Apple Silicon.",
    quickAnswerTop: {
      pt: {
        question: "O Yap envia minha voz para a nuvem?",
        answer: "Não, segundo o criador. O site diz que a transcrição roda no seu Mac com o framework Speech da Apple e que o áudio fica no Mac; o README diz que o app não tem código de rede. O README acrescenta que as versões para Intel até a 0.1.4 enviavam chamadas à Apple.",
        bullets: [
          "Grátis e com licença MIT, segundo o repositório.",
          "macOS 26 ou superior em Apple Silicon; o criador diz que não é preciso conta nem chave de API.",
          "Versão mais recente: 0.1.17, publicada em 19 de novembro de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Yap",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Yap",
        anchor: "setup"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Yap faz",
        anchor: "what-is-yap"
      },
      {
        label: "Recursos e limites",
        anchor: "features-and-limits"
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
        label: "Privacidade, consentimento e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
            text: "Segundo o criador, o Yap é um app de ditado gratuito e de código aberto para Macs com Apple Silicon e macOS 26 que transcreve com o framework Speech da Apple no dispositivo."
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho, fala, aperta de novo e o texto é colado no app que estava usando; segundo o README, o Yap guarda no seu Mac um histórico de transcrições com busca."
          }
        ],
        items: [
          "Motor: SpeechAnalyzer da Apple; segundo o README, o Yap não traz modelo de voz próprio.",
          "Atalho: ⌘⇧D por padrão e reconfigurável, com gatilhos de uma única tecla, como o Shift direito (README).",
          "Privacidade, segundo o criador: sem conta, sem chave de API, sem telemetria, e o áudio fica no Mac.",
          "Requisitos: macOS 26 (Tahoe) e um Mac com Apple Silicon; Macs com Intel não são compatíveis.",
          "Versão mais recente: 0.1.17, publicada em 19 de novembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o Yap na prática. Esta análise se baseia no repositório, nas páginas de versões e no registro de problemas do projeto, além do site do criador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Yap",
        content: [
          "**Baixe o Yap no site oficial ou na página de versões do GitHub.** A versão traz uma imagem de disco Yap.dmg; segundo o README, as versões publicadas são assinadas e notarizadas, e a instalação por Homebrew também está documentada."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            Item: "Downloads (última versão)",
            Link: "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            Item: "README",
            Link: "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "A PromptQuorum não encontrou uma política de privacidade própria do Yap; as declarações de privacidade estão no site e no README. Segundo o README, compilar a partir do código-fonte exige o Xcode 26."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Yap",
        numberedItems: [
          "Baixe o Yap.dmg em [frigade.com/yap](https://frigade.com/yap) ou nas [versões do GitHub](https://github.com/FrigadeHQ/yap/releases), ou rode `brew install --cask frigadehq/tap/yap`.",
          "Arraste o Yap para a pasta Aplicativos e abra-o.",
          "Conceda acesso ao microfone, ao reconhecimento de fala e à automação quando for solicitado.",
          "Ative a Acessibilidade manualmente nos Ajustes do Sistema; o macOS exige isso para apps que digitam por você.",
          "Aperte ⌘⇧D, fale e aperte de novo. O atalho pode ser trocado nos ajustes."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Yap"
        ],
        rows: [
          {
            Atributo: "Versão",
            Yap: "0.1.17"
          },
          {
            Atributo: "Publicada em",
            Yap: "19 de novembro de 2026"
          },
          {
            Atributo: "Último commit",
            Yap: "19 de novembro de 2026"
          },
          {
            Atributo: "Licença",
            Yap: "MIT, segundo o repositório"
          },
          {
            Atributo: "Plataforma",
            Yap: "macOS 26+, Apple Silicon"
          },
          {
            Atributo: "Processamento",
            Yap: "No Mac, segundo o criador"
          },
          {
            Atributo: "Preço",
            Yap: "Grátis, segundo o criador"
          },
          {
            Atributo: "Criador",
            Yap: "Frigade Inc., São Francisco, segundo seus termos"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "O que o Yap faz",
        content: [
          "**O Yap é uma ferramenta de ditado na barra de menus: você aperta um atalho, fala, aperta de novo e o texto é colado no app que estava usando.** Segundo o README, uma janela pequena mostra uma forma de onda ao vivo e uma prévia contínua enquanto você fala.",
          "O atalho padrão é ⌘⇧D e pode ser reconfigurado, inclusive para uma única tecla modificadora, como o Shift direito. Apertar Esc duas vezes descarta um ditado em andamento. O Yap segue o microfone padrão do sistema, e a abertura no login vem desativada por padrão (README).",
          "Cada transcrição é salva localmente, com busca, cópia e exclusão, segundo o README. O Yap pode ficar na barra de menus, no Dock, em ambos ou em nenhum. A Frigade, empresa por trás dele, diz que usa o Yap para dar instruções a agentes de programação, escrever e-mails e enviar mensagens no Slack."
        ]
      },
      details: {
        id: "features-and-limits",
        title: "Recursos e limites",
        content: [
          "**O Yap usa os modelos de voz que o macOS oferece em vez de trazer os seus.** O README diz que ele chama o SpeechAnalyzer e o SpeechTranscriber da Apple, então a precisão e os idiomas dependem dos modelos da Apple."
        ],
        columns: [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        rows: [
          {
            Item: "Motor de voz",
            "Segundo o projeto": "SpeechAnalyzer da Apple; sem modelo incluído (README)",
            Limite: "Depende dos modelos da Apple"
          },
          {
            Item: "Idiomas",
            "Segundo o projeto": "Segue o idioma do sistema (README)",
            Limite: "Sem lista de idiomas"
          },
          {
            Item: "Uso offline",
            "Segundo o projeto": "Offline quando o macOS tem o modelo (site)",
            Limite: "O macOS gerencia o modelo"
          },
          {
            Item: "Permissões",
            "Segundo o projeto": "Microfone, reconhecimento de voz, acessibilidade, automação",
            Limite: "Acessibilidade, manualmente"
          },
          {
            Item: "Hardware",
            "Segundo o projeto": "macOS 26, Apple Silicon; cerca de 60 MB em repouso (README)",
            Limite: "Sem Mac com Intel"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Instruir um agente de código.** O criador diz usar o Yap para isso: dite no terminal e use a prévia ao vivo para descartar uma gravação ruim antes de inserir.",
          "**E-mails e mensagens no Slack.** Clique no campo, aperte o atalho, fale e aperte de novo.",
          "**Ditado com uma tecla.** Defina uma única tecla modificadora, como o Shift direito.",
          "**Reaproveitar texto.** Pesquise o histórico local e copie uma transcrição anterior."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**O texto não é colado.** Confira se a Acessibilidade está ativada nos Ajustes do Sistema.",
          "**Esperar suporte a Intel.** As versões atuais exigem Apple Silicon.",
          "**Compilar você mesmo e perder permissões.** Segundo o README, compilações locais são assinadas ad hoc e o macOS trata cada recompilação como um app novo; use “Reset and re-grant” nos ajustes.",
          "**Um idioma sem modelo no dispositivo.** Segundo o README, o ditado para em vez de enviar o áudio a outro lugar.",
          "**Janela atrasada e CPU alta em repouso.** Um relato aberto liga isso a falhas ao salvar o histórico ([issue nº 44](https://github.com/FrigadeHQ/yap/issues/44), relato de usuário)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade, consentimento e limites",
        content: [
          "**Segundo o criador, o Yap mantém áudio e texto no Mac: o site diz que o áudio fica no seu Mac, e o README diz que o app não tem código de rede, conta nem telemetria.**"
        ],
        items: [
          "O README diz que o Yap usa apenas a API SpeechAnalyzer no dispositivo; se ela não conseguir tratar o seu idioma no dispositivo, o ditado para em vez de enviar áudio para algum lugar.",
          "O README diz que Macs com Intel não são compatíveis porque o único caminho ali enviava áudio à Apple, e acrescenta que as versões 0.1.4 e anteriores, que aceitavam Intel, enviam chamadas de API à Apple.",
          "Para inserir o texto, o Yap o grava na área de transferência, aciona ⌘V pelo System Events e depois restaura o conteúdo anterior da área de transferência, segundo o README. Se você usa um gerenciador de área de transferência, verifique se ele registra o texto.",
          "O README diz que as transcrições ficam salvas localmente no SwiftData e podem ser excluídas no app; ele não descreve criptografia, então apague você mesmo as entradas se o texto for sensível.",
          "O ditado capta o que o microfone ouve. Se você dita ligações, reuniões ou falas de outras pessoas, é sua responsabilidade obter consentimento e seguir as regras de gravação e de privacidade que se aplicam a você. As páginas do Yap não tratam disso, e isto não é aconselhamento jurídico."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap vs. alternativas",
        content: [
          "Estas ferramentas de ditado também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço (segundo criadores)"
        ],
        rows: [
          {
            Ferramenta: "Yap",
            "Escolha quando": "Você quer uma ferramenta de ditado de código aberto para Mac que, segundo o README, usa os modelos de voz da Apple",
            "Preço (segundo criadores)": "Grátis"
          },
          {
            Ferramenta: "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            "Escolha quando": "Você quer outro app de ditado de código aberto para Mac, com modelos de voz baixáveis",
            "Preço (segundo criadores)": "Grátis"
          },
          {
            Ferramenta: "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Escolha quando": "Você também quer transcrever arquivos e gravar reuniões no Mac",
            "Preço (segundo criadores)": "Grátis"
          },
          {
            Ferramenta: "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer ditado de código aberto também no Windows ou no Linux",
            "Preço (segundo criadores)": "Grátis"
          },
          {
            Ferramenta: "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Escolha quando": "Você quer um único app de ditado para computadores e celulares, com modelos na nuvem opcionais",
            "Preço (segundo criadores)": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Yap é grátis?",
            a: "Sim, segundo o criador: o site diz que o Yap é de uso gratuito, e o repositório tem a licença MIT. O README diz que não há conta nem chave de API."
          },
          {
            q: "Em quais Macs o Yap funciona?",
            a: "Em Macs com chip Apple Silicon e macOS 26 (Tahoe), segundo o site e o README. Macs com Intel não são compatíveis."
          },
          {
            q: "O Yap funciona offline?",
            a: "Segundo o site, sim, quando o macOS já tem o modelo de voz do seu idioma. O README diz que o Yap não traz modelo próprio."
          },
          {
            q: "Quais idiomas o Yap aceita?",
            a: "Não há lista publicada. Segundo o README, o Yap hoje segue o idioma do sistema e um seletor de idioma é a próxima adição mais provável; a disponibilidade depende dos modelos da Apple no dispositivo."
          },
          {
            q: "Posso ditar reuniões ou outras pessoas com o Yap?",
            a: "As páginas do Yap não tratam da gravação de outras pessoas. Dependendo de onde você mora, ditar a fala de outra pessoa pode exigir o consentimento dela, então verifique as regras que se aplicam a você. Isto não é aconselhamento jurídico."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Yap serve para usuários de Mac com macOS 26 e Apple Silicon que querem uma ferramenta de ditado gratuita, de código aberto e acionada por atalho, com transcrição no Mac e sem conta, como o criador descreve.",
          "As ressalvas: o Yap só funciona com macOS 26 e Apple Silicon, os idiomas dependem dos modelos de voz que a Apple oferece e o projeto é jovem, com a primeira versão em 24 de julho de 2026 e a 0.1.17 como a mais recente. O README diz que o conjunto de recursos é pequeno de propósito. Segundo o README, o Yap é feito pela Frigade, empresa que vende software de onboarding dentro de produtos."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README e licença.",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — versão 0.1.17 e download.",
          "[Site](https://frigade.com/yap) — recursos, requisitos e download.",
          "[Termos da Frigade](https://frigade.com/terms) — endereço da empresa e lei aplicável."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-ar.webp",
    title: "مراجعة Yap: إملاء بحجم 4 MB على Mac عبر Apple Speech",
    seoTitle: "مراجعة Yap: إملاء بحجم 4 MB على Mac عبر Apple Speech",
    intro: "بحسب الشركة المطوّرة Frigade، Yap تطبيق إملاء مجاني ومفتوح المصدر لنظام Mac: تضغط اختصارًا وتتحدث فيُلصق النص في التطبيق الذي تستخدمه. ويجري التفريغ على الـ Mac بإطار Speech من Apple بحسب المطوّر. تغطي هذه المراجعة الميزات والحدود والبدائل.",
    metaDescription: "مراجعة Yap: تطبيق إملاء لنظام Mac بحجم 4 MB وترخيص MIT يستخدم نماذج الصوت المدمجة في macOS 26. خطوات الإعداد والأذونات والقيود والبدائل.",
    twitterDescription: "تطبيق إملاء مفتوح المصدر لنظام Mac بحجم 4 MB يستخدم بحسب README نماذج الصوت المدمجة في macOS 26. الإعداد والأذونات والبدائل.",
    audience: "مستخدمو Mac بنظام macOS 26 ومعالج Apple Silicon الذين يريدون الإملاء في أي تطبيق باختصار لوحة المفاتيح، ويريدون معرفة ما يقوله المطوّر عن الخصوصية وأين تقع الحدود.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "مراجعة yap للإملاء",
      "تطبيق إملاء مجاني لنظام mac",
      "إملاء على الجهاز macos 26",
      "كتابة صوتية مفتوحة المصدر mac",
      "yap تحويل الكلام إلى نص mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Yap تطبيق إملاء لنظام Mac بحجم 4 MB وترخيص MIT يستخدم بحسب المطوّر نماذج الصوت المدمجة في macOS 26، فلا يأتي بنموذج خاص به.** تضغط اختصارًا وتتكلم فيُلصق النص في التطبيق الذي تستخدمه، ويقول المطوّر إن التفريغ يجري على Mac بإطار Speech من Apple. يلزم Mac بمعالج Apple Silicon.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل Yap صوتي إلى السحابة؟",
        answer: "ليس بحسب المطوّر. يقول الموقع إن التفريغ يجري على جهاز Mac لديك بإطار Speech من Apple وإن الصوت يبقى على الجهاز؛ ويقول ملف README إن التطبيق لا يحتوي شيفرة شبكة. ويضيف README أن إصدارات Intel حتى 0.1.4 كانت ترسل استدعاءات إلى Apple.",
        bullets: [
          "مجاني وبترخيص MIT بحسب المستودع.",
          "يتطلب macOS 26 أو أحدث على Apple Silicon؛ ويقول المطوّر إنه لا حاجة إلى حساب أو مفتاح API.",
          "أحدث إصدار: 0.1.17، نُشر في 19 نوفمبر 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Yap",
        anchor: "get-it"
      },
      {
        label: "خطوات إعداد Yap",
        anchor: "setup"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما يفعله Yap",
        anchor: "what-is-yap"
      },
      {
        label: "الميزات والحدود",
        anchor: "features-and-limits"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والموافقة والحدود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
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
            text: "بحسب المطوّر، Yap تطبيق إملاء مجاني ومفتوح المصدر لأجهزة Mac بمعالج Apple Silicon ونظام macOS 26، ويفرّغ الكلام بإطار Speech من Apple على الجهاز."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا وتتحدث ثم تضغطه مرة أخرى فيُلصق النص في التطبيق الذي كنت تستخدمه؛ وبحسب README يحتفظ Yap بسجل قابل للبحث للنصوص المفرّغة على جهاز Mac لديك."
          }
        ],
        items: [
          "المحرك: SpeechAnalyzer من Apple؛ وبحسب README لا يضم Yap نموذجًا صوتيًا خاصًا به.",
          "الاختصار: ⌘⇧D افتراضيًا ويمكن تغييره، مع محفزات بمفتاح واحد مثل Shift الأيمن (README).",
          "الخصوصية بحسب المطوّر: لا حساب ولا مفتاح API ولا تتبّع، ويبقى الصوت على الـ Mac.",
          "المتطلبات: macOS 26 (Tahoe) وجهاز Mac بمعالج Apple Silicon؛ أجهزة Mac بمعالج Intel غير مدعومة.",
          "أحدث إصدار: 0.1.17، نُشر في 19 نوفمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum تطبيق Yap عمليًا. تستند هذه المراجعة إلى مستودع المشروع وصفحات الإصدارات ومتتبع المشكلات وموقع المطوّر."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Yap",
        content: [
          "**نزّل Yap من الموقع الرسمي أو من صفحة إصدارات GitHub.** يتضمن الإصدار صورة قرص Yap.dmg؛ وبحسب README فإن الإصدارات المنشورة موقّعة وموثّقة، كما يوثّق README التثبيت عبر Homebrew."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            "البند": "التنزيلات (آخر إصدار)",
            "الرابط": "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            "البند": "README",
            "الرابط": "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "لم تجد PromptQuorum سياسة خصوصية مستقلة لـ Yap؛ فبيانات الخصوصية موجودة في الموقع وفي README. وبحسب README يتطلب البناء من الشيفرة المصدرية Xcode 26."
      },
      setup: {
        id: "setup",
        title: "خطوات إعداد Yap",
        numberedItems: [
          "نزّل Yap.dmg من [frigade.com/yap](https://frigade.com/yap) أو من [إصدارات GitHub](https://github.com/FrigadeHQ/yap/releases)، أو نفّذ `brew install --cask frigadehq/tap/yap`.",
          "اسحب Yap إلى مجلد التطبيقات وافتحه.",
          "امنح أذونات الميكروفون والتعرف على الكلام والأتمتة عند الطلب.",
          "فعّل «تسهيلات الاستخدام» يدويًا في إعدادات النظام، فنظام macOS يشترط ذلك للتطبيقات التي تكتب نيابة عنك.",
          "اضغط ⌘⇧D وتكلم ثم اضغط مرة أخرى. يمكن تغيير الاختصار من الإعدادات."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Yap"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Yap: "0.1.17"
          },
          {
            "البند": "تاريخ النشر",
            Yap: "19 نوفمبر 2026"
          },
          {
            "البند": "آخر commit",
            Yap: "19 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            Yap: "MIT بحسب المستودع"
          },
          {
            "البند": "المنصة",
            Yap: "macOS 26+ وApple Silicon"
          },
          {
            "البند": "المعالجة",
            Yap: "على الـ Mac بحسب المطوّر"
          },
          {
            "البند": "السعر",
            Yap: "مجاني بحسب المطوّر"
          },
          {
            "البند": "المطوّر",
            Yap: "Frigade Inc. في سان فرانسيسكو بحسب شروطها"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "ما يفعله Yap",
        content: [
          "**Yap أداة إملاء تعمل من شريط القوائم: تضغط اختصارًا وتتحدث ثم تضغطه مرة أخرى فيُلصق النص في التطبيق الذي كنت تستخدمه.** وبحسب README تعرض نافذة صغيرة موجة صوتية مباشرة ومعاينة متواصلة أثناء حديثك.",
          "الاختصار الافتراضي هو ⌘⇧D ويمكن تغييره، بما في ذلك إلى مفتاح معدِّل واحد مثل Shift الأيمن. الضغط على Esc مرتين يلغي الإملاء الجاري. يتبع Yap ميكروفون النظام الافتراضي، والتشغيل عند تسجيل الدخول معطّل افتراضيًا (README).",
          "يُحفظ كل نص مفرّغ محليًا مع البحث والنسخ والحذف بحسب README. يمكن أن يظهر Yap في شريط القوائم أو في Dock أو في كليهما أو في أيٍّ منهما. وتقول Frigade، الشركة التي تقف وراءه، إنها تستخدم Yap لتوجيه وكلاء البرمجة وكتابة رسائل البريد وإرسال رسائل Slack."
        ]
      },
      details: {
        id: "features-and-limits",
        title: "الميزات والحدود",
        content: [
          "**يستخدم Yap النماذج الصوتية التي يوفرها macOS بدل أن يضم نماذج خاصة به.** يقول README إنه يستدعي SpeechAnalyzer وSpeechTranscriber من Apple، ولذلك تعتمد الدقة واللغات المدعومة على نماذج Apple."
        ],
        columns: [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "المحرك الصوتي",
            "بحسب المشروع": "SpeechAnalyzer من Apple؛ دون نموذج مضمّن (README)",
            "الحد": "يعتمد على نماذج Apple"
          },
          {
            "البند": "اللغات",
            "بحسب المشروع": "يتبع لغة النظام (README)",
            "الحد": "لا توجد قائمة لغات"
          },
          {
            "البند": "الاستخدام دون اتصال",
            "بحسب المشروع": "دون اتصال متى توفر النموذج في macOS (الموقع)",
            "الحد": "يدير macOS النموذج"
          },
          {
            "البند": "الأذونات",
            "بحسب المشروع": "الميكروفون والتعرف على الكلام وإمكانية الوصول والأتمتة",
            "الحد": "إمكانية الوصول يدويًا"
          },
          {
            "البند": "العتاد",
            "بحسب المشروع": "macOS 26 وApple Silicon؛ نحو 60 MB خاملًا (README)",
            "الحد": "لا دعم لأجهزة Intel"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**توجيه وكيل برمجة.** يقول المطوّر إنه يستخدم Yap لذلك: أملِ في الطرفية واستعن بالمعاينة الحية لإلغاء تسجيل سيئ قبل إدراجه.",
          "**البريد ورسائل Slack.** انقر في حقل الكتابة واضغط الاختصار وتكلم ثم اضغط مرة أخرى.",
          "**إملاء بمفتاح واحد.** عيّن مفتاحًا مساعدًا وحده، مثل Shift الأيمن، للتشغيل.",
          "**إعادة استخدام النص.** ابحث في السجل المحلي وانسخ تفريغًا سابقًا من جديد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**النص لا يُلصق.** تأكد من تفعيل «تسهيلات الاستخدام» في إعدادات النظام.",
          "**توقع دعم أجهزة Intel.** الإصدارات الحالية تتطلب Apple Silicon.",
          "**البناء بنفسك وفقدان الأذونات.** بحسب README تُوقَّع النسخ المحلية توقيعًا مؤقتًا فيعدّ macOS كل إعادة بناء تطبيقًا جديدًا؛ استخدم «Reset and re-grant» في الإعدادات.",
          "**لغة دون نموذج على الجهاز.** بحسب README يتوقف الإملاء بدل إرسال الصوت إلى أي مكان.",
          "**تأخر ظهور النافذة وارتفاع استهلاك المعالج عند الخمول.** يربط بلاغ مفتوح ذلك بفشل حفظ السجل ([المشكلة رقم 44](https://github.com/FrigadeHQ/yap/issues/44)، بلاغ مستخدم)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والموافقة والحدود",
        content: [
          "**بحسب المطوّر يُبقي Yap الصوت والنص على الـ Mac: يقول الموقع إن الصوت يبقى على جهاز Mac لديك، ويقول README إن التطبيق بلا شيفرة شبكة وبلا حساب وبلا تتبّع.**"
        ],
        items: [
          "يقول README إن Yap يستخدم واجهة SpeechAnalyzer على الجهاز فقط؛ وإذا تعذّرت معالجة لغتك على الجهاز يتوقف الإملاء بدل إرسال الصوت إلى أي جهة.",
          "يقول README إن أجهزة Intel غير مدعومة لأن الطريقة الوحيدة هناك كانت ترسل الصوت إلى Apple، ويضيف أن الإصدارات 0.1.4 وما قبلها التي دعمت Intel ترسل استدعاءات API إلى Apple.",
          "لإدراج النص يكتبه Yap في الحافظة ثم يُطلق ⌘V عبر System Events ثم يستعيد محتوى الحافظة السابق، بحسب README. إذا كنت تستخدم مدير حافظة فتحقق مما إذا كان يسجّل النص.",
          "يقول README إن النصوص المفرّغة تُخزَّن محليًا في SwiftData ويمكن حذفها من التطبيق؛ ولا يصف تشفيرًا، فاحذف الإدخالات بنفسك إذا كان النص حساسًا.",
          "يلتقط الإملاء ما يسمعه الميكروفون. إذا كنت تُملي مكالمات أو اجتماعات أو كلام أشخاص آخرين فأنت المسؤول عن الحصول على الموافقة والالتزام بقواعد التسجيل والخصوصية السارية عليك. صفحات Yap لا تتناول ذلك، وهذا ليس استشارة قانونية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap مقابل البدائل",
        content: [
          "أدوات الإملاء هذه موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر (بحسب المطوّرين)"
        ],
        rows: [
          {
            "الأداة": "Yap",
            "اخترها عندما": "تريد أداة إملاء مفتوحة المصدر لنظام Mac تستخدم بحسب README النماذج الصوتية من Apple",
            "السعر (بحسب المطوّرين)": "مجاني"
          },
          {
            "الأداة": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "اخترها عندما": "تريد تطبيق إملاء آخر مفتوح المصدر لنظام Mac بنماذج صوتية قابلة للتنزيل",
            "السعر (بحسب المطوّرين)": "مجاني"
          },
          {
            "الأداة": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "اخترها عندما": "تريد أيضًا تفريغ الملفات وتسجيل الاجتماعات على Mac",
            "السعر (بحسب المطوّرين)": "مجاني"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد إملاءً مفتوح المصدر على ويندوز أو لينكس أيضًا",
            "السعر (بحسب المطوّرين)": "مجاني"
          },
          {
            "الأداة": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "اخترها عندما": "تريد تطبيق إملاء واحدًا للحواسيب والهواتف مع نماذج سحابية اختيارية",
            "السعر (بحسب المطوّرين)": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Yap مجاني؟",
            a: "نعم بحسب المطوّر: يقول الموقع إن Yap مجاني الاستخدام، والمستودع بترخيص MIT. ويقول README إنه لا حساب ولا مفتاح API."
          },
          {
            q: "على أي أجهزة Mac يعمل Yap؟",
            a: "على أجهزة Mac بمعالج Apple Silicon ونظام macOS 26 (Tahoe) بحسب الموقع وREADME. أجهزة Intel غير مدعومة."
          },
          {
            q: "هل يعمل Yap دون اتصال؟",
            a: "بحسب الموقع نعم، متى توفر نموذج الكلام للغتك في macOS. ويقول README إن Yap لا يضم نموذجًا خاصًا به."
          },
          {
            q: "ما اللغات التي يدعمها Yap؟",
            a: "لا توجد قائمة منشورة. بحسب README يتبع Yap حاليًا لغة النظام، وأرجح إضافة قادمة هي محدد اللغة؛ وتعتمد المتاحية على نماذج Apple على الجهاز."
          },
          {
            q: "هل يمكنني إملاء الاجتماعات أو كلام الآخرين باستخدام Yap؟",
            a: "صفحات Yap لا تتناول تسجيل الآخرين. بحسب مكان إقامتك قد يتطلب إملاء كلام شخص آخر موافقته، فتحقق من القواعد السارية عليك. هذا ليس استشارة قانونية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Yap مستخدمي Mac بنظام macOS 26 ومعالج Apple Silicon الذين يريدون أداة إملاء مجانية ومفتوحة المصدر تُشغَّل باختصار، مع تفريغ على الـ Mac ودون حساب، كما يصفها المطوّر.",
          "التحفظات: يعمل Yap فقط على macOS 26 وApple Silicon، وتعتمد اللغات على النماذج الصوتية التي توفرها Apple، والمشروع حديث: أول إصدار في 24 يوليو 2026 وآخر إصدار هو 0.1.17. ويقول README إن مجموعة الميزات صغيرة عن قصد. وبحسب README يطوّر Yap شركة Frigade التي تبيع برمجيات للتهيئة داخل المنتجات."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README والترخيص.",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — الإصدار 0.1.17 والتنزيل.",
          "[الموقع](https://frigade.com/yap) — الميزات والمتطلبات والتنزيل.",
          "[شروط Frigade](https://frigade.com/terms) — عنوان الشركة والقانون المطبّق."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/yap-dictation-review-hero-ko.webp",
    title: "Yap 리뷰: Apple Speech를 쓰는 4MB Mac 받아쓰기",
    seoTitle: "Yap 리뷰: Apple Speech를 쓰는 4MB Mac 받아쓰기",
    intro: "개발사 Frigade에 따르면 Yap은 무료 오픈소스 Mac 받아쓰기 앱입니다. 단축키를 누르고 말하면 사용 중인 앱에 텍스트가 붙여 넣어집니다. 개발사는 변환이 Mac에서 Apple의 Speech 프레임워크로 실행된다고 설명합니다. 이 리뷰는 기능, 한계, 대안을 다룹니다.",
    metaDescription: "Yap 리뷰: macOS 26에 내장된 음성 모델을 쓰는 4MB, MIT 라이선스 Mac 받아쓰기 앱. 설치 단계, 권한, 한계, 대안.",
    twitterDescription: "README에 따르면 macOS 26의 내장 음성 모델을 쓰는 4MB 오픈소스 Mac 받아쓰기 앱. 설치, 권한, 대안.",
    audience: "macOS 26과 Apple Silicon 칩을 쓰는 Mac 사용자로, 단축키로 어떤 앱에서든 받아쓰기를 하고 싶고, 개인정보에 대해 개발사가 무엇을 말하는지와 한계가 어디인지 알고 싶은 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "yap dictation review",
    targetKeywords: [
      "yap 받아쓰기 앱 리뷰",
      "무료 mac 받아쓰기 앱",
      "macos 26 온디바이스 받아쓰기",
      "오픈소스 mac 음성 입력",
      "yap 음성 텍스트 변환 mac"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**개발사에 따르면 Yap은 macOS 26에 내장된 음성 모델을 사용하는 4MB, MIT 라이선스의 Mac 받아쓰기 앱이라 자체 모델을 포함하지 않습니다.** 단축키를 누르고 말하면 사용 중인 앱에 텍스트가 붙여 넣어지며, 개발사에 따르면 변환은 Mac에서 Apple의 Speech 프레임워크로 실행됩니다. Apple Silicon Mac이 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "Yap은 내 음성을 클라우드로 보내나요?",
        answer: "개발사에 따르면 보내지 않습니다. 웹사이트는 변환이 Mac에서 Apple의 Speech 프레임워크로 실행되며 오디오가 Mac에 남는다고 하고, README는 앱에 네트워크 코드가 없다고 합니다. README는 0.1.4까지의 Intel 버전은 Apple로 호출을 보냈다고 덧붙입니다.",
        bullets: [
          "저장소에 따르면 무료이며 MIT 라이선스입니다.",
          "Apple Silicon의 macOS 26 이상이 필요하며, 개발사는 계정이나 API 키가 필요 없다고 합니다.",
          "최신 릴리스: 0.1.17, 2026년 11월 19일 공개."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Yap 받기",
        anchor: "get-it"
      },
      {
        label: "Yap 설치 단계",
        anchor: "setup"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Yap이 하는 일",
        anchor: "what-is-yap"
      },
      {
        label: "기능과 한계",
        anchor: "features-and-limits"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보, 동의, 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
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
            text: "개발사에 따르면 Yap은 Apple의 온디바이스 Speech 프레임워크로 변환하는, Apple Silicon과 macOS 26용 무료 오픈소스 받아쓰기 앱입니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 말한 뒤 다시 누르면 쓰던 앱에 텍스트가 붙여 넣어지며, README에 따르면 Yap은 변환 기록을 Mac에 저장해 검색할 수 있게 합니다."
          }
        ],
        items: [
          "엔진: Apple의 SpeechAnalyzer. README에 따르면 Yap은 자체 음성 모델을 포함하지 않습니다.",
          "단축키: 기본 ⌘⇧D이며 변경할 수 있고 오른쪽 Shift 같은 단일 키도 지정할 수 있습니다(README).",
          "개발사에 따른 개인정보: 계정 없음, API 키 없음, 텔레메트리 없음, 오디오는 Mac에 남음.",
          "요구 사항: macOS 26(Tahoe)과 Apple Silicon Mac. Intel Mac은 지원하지 않습니다.",
          "최신 릴리스: 0.1.17, 2026년 11월 19일 공개."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Yap을 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 릴리스 페이지, 이슈 트래커와 개발사 웹사이트에 근거합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Yap 받기",
        content: [
          "**Yap은 공식 웹사이트 또는 GitHub 릴리스 페이지에서 내려받을 수 있습니다.** 릴리스에는 Yap.dmg 디스크 이미지가 있으며, README에 따르면 공개된 빌드는 서명과 공증을 거쳤고 Homebrew 설치 방법도 문서화되어 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[frigade.com/yap](https://frigade.com/yap)"
          },
          {
            "항목": "다운로드(최신 릴리스)",
            "링크": "[Yap releases](https://github.com/FrigadeHQ/yap/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Yap on GitHub](https://github.com/FrigadeHQ/yap)"
          },
          {
            "항목": "README",
            "링크": "[Yap README](https://github.com/FrigadeHQ/yap#readme)"
          }
        ],
        note: "PromptQuorum은 Yap 전용 개인정보 처리방침을 찾지 못했습니다. 개인정보 관련 설명은 웹사이트와 README에 있습니다. README에 따르면 소스에서 빌드하려면 Xcode 26이 필요합니다."
      },
      setup: {
        id: "setup",
        title: "Yap 설치 단계",
        numberedItems: [
          "[frigade.com/yap](https://frigade.com/yap) 또는 [GitHub 릴리스](https://github.com/FrigadeHQ/yap/releases)에서 Yap.dmg를 내려받거나 `brew install --cask frigadehq/tap/yap`을 실행합니다.",
          "Yap을 응용 프로그램 폴더로 옮겨 엽니다.",
          "요청이 나오면 마이크, 음성 인식, 자동화 접근을 허용합니다.",
          "시스템 설정에서 손쉬운 사용을 직접 켭니다. 대신 입력하는 앱에는 macOS가 이를 요구합니다.",
          "⌘⇧D를 누르고 말한 뒤 다시 누릅니다. 단축키는 설정에서 바꿀 수 있습니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Yap"
        ],
        rows: [
          {
            "항목": "버전",
            Yap: "0.1.17"
          },
          {
            "항목": "공개일",
            Yap: "2026년 11월 19일"
          },
          {
            "항목": "마지막 커밋",
            Yap: "2026년 11월 19일"
          },
          {
            "항목": "라이선스",
            Yap: "MIT(저장소 기준)"
          },
          {
            "항목": "플랫폼",
            Yap: "macOS 26+, Apple Silicon"
          },
          {
            "항목": "처리 방식",
            Yap: "Mac에서(개발사 설명)"
          },
          {
            "항목": "가격",
            Yap: "무료(개발사 설명)"
          },
          {
            "항목": "개발사",
            Yap: "Frigade Inc., 샌프란시스코(이용 약관 기준)"
          }
        ]
      },
      whatIs: {
        id: "what-is-yap",
        title: "Yap이 하는 일",
        content: [
          "**Yap은 메뉴 막대에서 동작하는 받아쓰기 도구입니다. 단축키를 누르고 말한 뒤 다시 누르면 쓰던 앱에 텍스트가 붙여 넣어집니다.** README에 따르면 말하는 동안 작은 창에 실시간 파형과 진행 중인 미리보기가 표시됩니다.",
          "기본 단축키는 ⌘⇧D이며 오른쪽 Shift 같은 단일 보조 키를 포함해 바꿀 수 있습니다. Esc를 두 번 누르면 진행 중인 받아쓰기를 취소합니다. Yap은 시스템 기본 마이크를 따르며 로그인 시 실행은 기본적으로 꺼져 있습니다(README).",
          "README에 따르면 변환 기록은 모두 로컬에 저장되며 검색, 복사, 삭제가 가능합니다. Yap은 메뉴 막대, Dock, 둘 다, 또는 둘 다 없이 둘 수 있습니다. 개발사 Frigade는 코딩 에이전트에 지시하고, 이메일을 쓰고, Slack 메시지를 보내는 데 Yap을 쓴다고 말합니다."
        ]
      },
      details: {
        id: "features-and-limits",
        title: "기능과 한계",
        content: [
          "**Yap은 자체 모델을 넣지 않고 macOS가 제공하는 음성 모델을 사용합니다.** README에 따르면 Apple의 SpeechAnalyzer와 SpeechTranscriber를 호출하므로 정확도와 지원 언어는 Apple의 모델에 달려 있습니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "음성 엔진",
            "프로젝트 설명": "Apple SpeechAnalyzer, 모델 미포함(README)",
            "한계": "Apple 모델에 따라 다름"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "시스템 언어를 따름(README)",
            "한계": "언어 목록 없음"
          },
          {
            "항목": "오프라인 사용",
            "프로젝트 설명": "macOS에 모델이 있으면 가능(웹사이트)",
            "한계": "모델은 macOS가 관리"
          },
          {
            "항목": "권한",
            "프로젝트 설명": "마이크, 음성 인식, 손쉬운 사용, 자동화",
            "한계": "손쉬운 사용은 수동 설정"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "macOS 26, Apple Silicon, 유휴 시 약 60 MB(README)",
            "한계": "Intel Mac 미지원"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**코딩 에이전트에 지시하기.** 개발사는 이 용도로 Yap을 쓴다고 합니다. 터미널에 받아쓰고, 실시간 미리보기로 잘못된 녹음은 삽입 전에 버립니다.",
          "**이메일과 Slack 메시지.** 입력란을 클릭하고 단축키를 눌러 말한 뒤 다시 누릅니다.",
          "**한 키 받아쓰기.** 오른쪽 Shift 같은 보조 키 하나를 실행 키로 지정합니다.",
          "**텍스트 재사용.** 로컬 기록을 검색해 이전 변환 결과를 다시 복사합니다. 한국어 사용 가능 여부는 macOS의 온디바이스 음성 모델에 달려 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**텍스트가 붙여 넣어지지 않음.** 시스템 설정에서 손쉬운 사용이 켜져 있는지 확인합니다.",
          "**Intel 지원을 기대함.** 현재 버전은 Apple Silicon이 필요합니다.",
          "**직접 빌드한 뒤 권한이 사라짐.** README에 따르면 로컬 빌드는 임시 서명되어 macOS가 다시 빌드할 때마다 새 앱으로 취급합니다. 설정의 \"Reset and re-grant\"를 사용합니다.",
          "**기기 내 모델이 없는 언어.** README에 따르면 오디오를 어딘가로 보내는 대신 받아쓰기가 중단됩니다.",
          "**창이 늦게 뜨고 대기 중 CPU 사용량이 높음.** 기록 저장 실패가 원인이라는 미해결 보고가 있습니다([이슈 #44](https://github.com/FrigadeHQ/yap/issues/44), 사용자 보고)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보, 동의, 한계",
        content: [
          "**개발사에 따르면 Yap은 오디오와 텍스트를 Mac에 둡니다. 웹사이트는 오디오가 Mac에 남는다고 하고, README는 앱에 네트워크 코드, 계정, 텔레메트리가 없다고 합니다.**"
        ],
        items: [
          "README에 따르면 Yap은 기기의 SpeechAnalyzer API만 사용하며, 사용 중인 언어를 기기에서 처리할 수 없으면 오디오를 어디로도 보내지 않고 받아쓰기를 멈춥니다.",
          "README에 따르면 Intel Mac에서는 오디오를 Apple로 보내는 방법뿐이었기 때문에 지원하지 않으며, Intel을 지원하던 0.1.4 이하 버전은 Apple로 API 호출을 보낸다고 덧붙입니다.",
          "README에 따르면 텍스트를 삽입할 때 Yap은 클립보드에 쓰고, System Events로 ⌘V를 실행한 뒤, 이전 클립보드 내용을 복원합니다. 클립보드 관리자를 쓴다면 그 텍스트를 기록하는지 확인하십시오.",
          "README에 따르면 변환 기록은 SwiftData에 로컬로 저장되며 앱에서 삭제할 수 있습니다. 암호화는 설명하지 않으므로 민감한 내용은 직접 삭제하십시오.",
          "받아쓰기는 마이크가 듣는 내용을 담습니다. 통화, 회의, 다른 사람의 말을 받아쓴다면 동의를 얻고 적용되는 녹음 및 개인정보 규정을 지킬 책임은 본인에게 있습니다. Yap의 페이지는 이 점을 다루지 않으며, 이는 법률 자문이 아닙니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Yap과 대안 비교",
        content: [
          "디렉터리에는 다음 받아쓰기 도구도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격(각 개발사 설명)"
        ],
        rows: [
          {
            "도구": "Yap",
            "이럴 때 선택": "README에 따르면 Apple의 음성 모델을 쓰는 오픈소스 Mac 받아쓰기 도구를 원할 때",
            "가격(각 개발사 설명)": "무료"
          },
          {
            "도구": "[FluidVoice](/ko/power-local-llm/fluidvoice-review)",
            "이럴 때 선택": "내려받는 음성 모델을 갖춘 또 다른 오픈소스 Mac 받아쓰기 앱을 원할 때",
            "가격(각 개발사 설명)": "무료"
          },
          {
            "도구": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "이럴 때 선택": "Mac에서 파일 변환과 회의 녹음도 하고 싶을 때",
            "가격(각 개발사 설명)": "무료"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "Mac 외에 Windows나 Linux에서도 오픈소스 받아쓰기를 쓰고 싶을 때",
            "가격(각 개발사 설명)": "무료"
          },
          {
            "도구": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "이럴 때 선택": "컴퓨터와 휴대폰을 아우르는 받아쓰기 앱과 선택형 클라우드 모델을 원할 때",
            "가격(각 개발사 설명)": "프리미엄"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Yap은 무료인가요?",
            a: "개발사에 따르면 그렇습니다. 웹사이트는 Yap을 무료로 쓸 수 있다고 하고, 저장소는 MIT 라이선스입니다. README는 계정과 API 키가 없다고 합니다."
          },
          {
            q: "Yap은 어떤 Mac에서 작동하나요?",
            a: "웹사이트와 README에 따르면 macOS 26(Tahoe)이 설치된 Apple Silicon 칩의 Mac입니다. Intel Mac은 지원하지 않습니다."
          },
          {
            q: "Yap은 오프라인에서 작동하나요?",
            a: "웹사이트에 따르면 macOS에 사용 언어의 음성 모델이 있으면 가능합니다. README는 Yap이 자체 모델을 포함하지 않는다고 합니다."
          },
          {
            q: "Yap은 어떤 언어를 지원하나요?",
            a: "공개된 목록은 없습니다. README에 따르면 현재 Yap은 시스템 언어를 따르며 가장 가능성 높은 다음 추가 기능은 언어 선택기입니다. 사용 가능 여부는 Apple의 온디바이스 모델에 달려 있습니다."
          },
          {
            q: "Yap으로 회의나 다른 사람의 말을 받아써도 되나요?",
            a: "Yap의 페이지는 다른 사람의 녹음을 다루지 않습니다. 거주 지역에 따라 타인의 말을 받아쓰려면 상대의 동의가 필요할 수 있으므로 적용되는 규정을 확인하십시오. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Yap은 macOS 26과 Apple Silicon Mac에서, 개발사의 설명대로 Mac에서 변환하고 계정이 필요 없는 무료 오픈소스 단축키 받아쓰기 도구를 원하는 사용자에게 맞습니다.",
          "유의할 점: Yap은 macOS 26과 Apple Silicon에서만 작동하며, 지원 언어는 Apple이 제공하는 음성 모델에 달려 있고, 프로젝트는 아직 젊어서 첫 릴리스가 2026년 7월 24일이고 최신 버전은 0.1.17입니다. README는 기능 구성을 일부러 작게 유지한다고 합니다. README에 따르면 Yap은 제품 내 온보딩 소프트웨어를 판매하는 회사 Frigade가 만들었습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/FrigadeHQ/yap) — README와 라이선스.",
          "[Releases](https://github.com/FrigadeHQ/yap/releases) — 버전 0.1.17과 다운로드.",
          "[웹사이트](https://frigade.com/yap) — 기능, 요구 사항, 다운로드.",
          "[Frigade 이용 약관](https://frigade.com/terms) — 회사 주소와 준거법."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
