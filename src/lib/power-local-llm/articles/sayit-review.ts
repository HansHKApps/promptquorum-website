// SayIt review
// Slug: sayit-review
// Facts read 2026-12-25 from henjicc.com/t/sayit/ (robots.txt allows all), github.com/henjicc/say-it (README, CHANGELOG, LICENSE, UI strings, release v2.2.12, issue 72).
// Not hands-on tested. No founder badge. No privacy policy page found on the site or repository.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://henjicc.com/t/sayit/",
    nugget: {
      angle: "free offline voice input with local recognition and polish models",
      fact: "SayIt is a free GPL-3.0 voice tool for Windows and Apple Silicon Macs that can recognise speech and polish text with downloaded local models.",
      sourceUrl: "https://github.com/henjicc/say-it/blob/main/README.en.md",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt Review: Free Offline Voice Input for Windows, Mac",
    seoTitle: "SayIt Review: Free Offline Voice Input for Windows, Mac",
    intro: "SayIt, shown as 说吧! in Chinese, is an open-source desktop voice tool for dictation, voice rewriting, subtitles and meeting transcripts. This review covers what runs on your own computer, what can leave it, what to check before installing and how it compares.",
    metaDescription: "SayIt is free GPL-3.0 voice input for Windows and Apple Silicon Macs with local speech and polish models. Requirements, setup, data flow, alternatives.",
    twitterDescription: "SayIt is free GPL-3.0 voice input for Windows and Apple Silicon Macs with local speech and polish models. Requirements, setup, data flow, alternatives.",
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
    leadAnswerBlock: "**SayIt is a free GPL-3.0 voice tool that turns speech into polished text in any app on Windows and Apple Silicon Macs, using downloaded local models.** Online providers are optional and receive what you send to them.",
    quickAnswerTop: {
      en: {
        question: "Does SayIt work offline?",
        answer: "Yes, according to the README, once you have downloaded a local speech model and, for text polishing, a SayIt-Polish model. Online providers are optional.",
        bullets: [
          "Free and open source under GPL-3.0.",
          "Windows 10/11 (21H2+) and Apple Silicon Macs with macOS 15.5 or newer.",
          "Release 2.2.12 is dated 21 December 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install SayIt",
        anchor: "before-you-install"
      },
      {
        label: "Get SayIt",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What SayIt Does",
        anchor: "what-is"
      },
      {
        label: "How to Set Up SayIt",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "What Stays Local and What Does Not",
        anchor: "details"
      },
      {
        label: "SayIt vs. Alternatives",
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
            text: "SayIt turns speech into text in any app, using local models or online services that you configure."
          },
          {
            type: "plain-terms",
            text: "Press a key, talk, and cleaned-up text appears where you type. It can also make subtitles from audio or video."
          }
        ],
        items: [
          "Standout: local speech recognition and local polishing in one dictation app, plus subtitles and meeting notes.",
          "Free, open source under GPL-3.0.",
          "Local polishing is easier with a graphics card or a 16 GB Apple Silicon Mac.",
          "Screen text can go to a cloud model if you use one."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested SayIt. This review reflects the maker's pages and repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install SayIt",
        content: "**Check the signing, the data route and your hardware before you install.**",
        items: [
          "Signing: the [README](https://github.com/henjicc/say-it/blob/main/README.en.md) states that the Mac installer is ad-hoc signed and not notarized, so macOS warns on first launch.",
          "Data: the [product page](https://henjicc.com/t/sayit/) says local mode uploads nothing; API keys are stored locally and sent straight to the provider you choose. No separate privacy policy was found there or in the repository.",
          "Known issue: a [user report](https://github.com/henjicc/say-it/issues/72) (December 2026, open) describes dictated text being sent before it was complete."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get SayIt",
        content: [
          "**Download the installer from the product page or GitHub Releases.** The current release has a Windows x64 setup file, a macOS arm64 DMG and a checksum file."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            Item: "Download",
            Link: "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            Item: "README",
            Link: "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            Item: "Source code",
            Link: "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            Item: "License",
            Link: "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        note: "SayIt is free. Online providers you connect with your own key bill you directly. Checked December 25, 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "SayIt"
        ],
        rows: [
          {
            Attribute: "Version",
            SayIt: "2.2.12, December 21, 2026"
          },
          {
            Attribute: "License",
            SayIt: "GPL-3.0"
          },
          {
            Attribute: "Platform",
            SayIt: "Windows 10/11 (64-bit); macOS 15.5+ on Apple Silicon"
          },
          {
            Attribute: "Runs",
            SayIt: "Local models or online providers"
          },
          {
            Attribute: "Real-time transcription",
            SayIt: "Yes, live bilingual subtitles"
          },
          {
            Attribute: "CPU-only use",
            SayIt: "Yes for some speech models, per the maker"
          },
          {
            Attribute: "Price",
            SayIt: "Free"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "What SayIt Does",
        content: [
          "**SayIt types dictated text into the active field and removes filler words.** A floating ball appears when you shake the mouse, and selected text can be rewritten by voice.",
          "Local speech models include Qwen3-ASR, Fun-ASR, SenseVoice and Cohere Transcribe 2. The polish models, named SayIt-Polish, come in three sizes.",
          "It also creates SRT or VTT subtitles from audio and video, shows live bilingual subtitles and records meetings with summaries.",
          "Plugins add online services and local models; the README says they run in a sandbox with signature checks."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up SayIt",
        content: "**Install, choose a local model and press your hotkey.**",
        numberedItems: [
          "Download the installer for your system from [GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12) and check it against the published checksum.",
          "Windows: run the `.exe` (install the WebView2 Runtime if asked). Mac: drag the app to Applications.",
          "On first launch follow the setup wizard and choose local offline models.",
          "On Mac grant Accessibility, Input Monitoring and Microphone permissions; Screen Recording only if you need it.",
          "Click into a text field, press the hotkey (or shake the mouse), speak and let the text appear."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**The README lists these requirements.**",
        items: [
          "Windows 10 21H2+ (64-bit) or macOS 15.5+ on Apple Silicon.",
          "Memory: 4 GB in online-only mode; 16 GB recommended.",
          "Local polishing: 6 GB+ dedicated VRAM or 16 GB unified memory recommended.",
          "Storage: 300 MB for the app, 2–6 GB with local models. Vulkan on Windows, Metal on Mac."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Recognition and polishing can both run locally.**",
        items: [
          "Speech models include Qwen3-ASR, Fun-ASR-Nano, SenseVoice and Cohere Transcribe 2.",
          "SayIt-Polish (Qwen-based) comes in 1.7B (4 GB+ VRAM), 4B (6 GB+ VRAM or 16 GB Mac) and 9B (8 GB+ VRAM), per the README.",
          "Models are downloaded inside the app and then work without a network connection."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical uses:**",
        items: [
          "**Dictate anywhere.** Speak into the active field and get cleaned-up text.",
          "**Rewrite by voice.** Select text and say “make it more formal” or “translate into English”.",
          "**Subtitles.** Import audio or video, fix the timing and export SRT or VTT.",
          "**Meetings.** Record, transcribe and summarise."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Avoid these slips:**",
        items: [
          "Running the dictation before a local model has finished downloading.",
          "Missing Mac permissions: check the in-app environment status if nothing happens.",
          "A hotkey that another program already uses.",
          "On macOS the README suggests Open Anyway in Privacy & Security; `xattr -cr /Applications/说吧！.app` removes the quarantine flag, so use it only for a file you have checked.",
          "Sending long dictations without checking them first, given the open user report."
        ]
      },
      details: {
        id: "details",
        title: "What Stays Local and What Does Not",
        content: [
          "**With local models, the README says the app works without a network connection.**"
        ],
        columns: [
          "Setup",
          "What happens (maker)"
        ],
        rows: [
          {
            Setup: "Local models",
            "What happens (maker)": "Recognition and polishing run on your computer"
          },
          {
            Setup: "Online recognition",
            "What happens (maker)": "Audio goes to the provider you set"
          },
          {
            Setup: "Online model with screen context",
            "What happens (maker)": "Text from the active window is sent with requests"
          },
          {
            Setup: "Screen questions with a vision model",
            "What happens (maker)": "Screenshots of the current window are sent"
          },
          {
            Setup: "Protection",
            "What happens (maker)": "Password fields and blocklisted apps are skipped; common sensitive data is redacted by default"
          },
          {
            Setup: "History option",
            "What happens (maker)": "Can store the full prompt, including on-screen text"
          }
        ],
        items: [
          "Screen context can be turned off; the app shows a notice when you switch to an online model.",
          "No account or paid tier is described for the app itself.",
          "Check consent and company rules before recording meetings or reading screen text; this is not legal advice."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt vs. Alternatives",
        content: [
          "These dictation apps also run on the desktop; prices follow each app’s own listing."
        ],
        columns: [
          "App",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            App: "SayIt",
            "Pick it when": "You want dictation, subtitles and meeting transcripts in one app",
            Price: "Free"
          },
          {
            App: "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want a smaller MIT tool focused on offline dictation",
            Price: "Free"
          },
          {
            App: "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Pick it when": "You also need Linux or iPhone support",
            Price: "Freemium"
          },
          {
            App: "[Amical](/power-local-llm/amical-review)",
            "Pick it when": "You want local dictation on Mac or Windows with optional cloud",
            Price: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is SayIt free?",
            a: "Yes, it is open source under GPL-3.0. Online providers may charge for their own services."
          },
          {
            q: "Does SayIt run on Linux?",
            a: "The releases cover Windows and Apple Silicon Macs; no Linux installer is listed."
          },
          {
            q: "Why does macOS warn about the app?",
            a: "The README says the installer is not signed with an Apple Developer certificate or notarized. Decide whether you trust the source before allowing it, and verify the published checksum."
          },
          {
            q: "Who makes SayIt?",
            a: "The repository and website belong to the developer who publishes as henjicc."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SayIt is a strong free choice if you want offline dictation, subtitles and meeting notes on one Windows or Apple Silicon Mac. Before relying on it, accept that the Mac build is not notarized, plan hardware for local polishing and check long dictations."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[SayIt product page](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Changelog](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[License file](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Release 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Interface text on screen data](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72: user report](https://github.com/henjicc/say-it/issues/72)"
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
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt Rezension: kostenlose Offline-Spracheingabe",
    seoTitle: "SayIt Rezension: kostenlose Offline-Spracheingabe",
    intro: "SayIt, auf Chinesisch 说吧!, ist ein quelloffenes Sprachwerkzeug für den Desktop: Diktat, Umschreiben per Stimme, Untertitel und Besprechungsprotokolle. Dieser Beitrag zeigt, was auf Ihrem Rechner läuft, was ihn verlassen kann, worauf Sie vor der Installation achten sollten und wie es sich vergleicht.",
    metaDescription: "SayIt: kostenlose GPL-3.0-Spracheingabe für Windows und Apple-Silicon-Macs mit lokalen Modellen. Anforderungen, Einrichtung, Datenfluss und Alternativen.",
    twitterDescription: "SayIt: kostenlose GPL-3.0-Spracheingabe für Windows und Apple-Silicon-Macs mit lokalen Modellen. Anforderungen, Einrichtung, Datenfluss und Alternativen.",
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
    leadAnswerBlock: "**SayIt ist ein kostenloses GPL-3.0-Sprachwerkzeug, das unter Windows und auf Apple-Silicon-Macs Sprache mit lokalen Modellen in geglätteten Text verwandelt.** Online-Anbieter sind optional und erhalten, was Sie an sie senden.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert SayIt offline?",
        answer: "Ja, laut README, sobald ein lokales Sprachmodell und für das Glätten ein SayIt-Polish-Modell geladen sind. Online-Anbieter sind optional.",
        bullets: [
          "Kostenlos und Open Source unter GPL-3.0.",
          "Windows 10/11 (ab 21H2) und Apple-Silicon-Macs mit macOS 15.5 oder neuer.",
          "Release 2.2.12 vom 21. Dezember 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie SayIt installieren",
        anchor: "before-you-install"
      },
      {
        label: "SayIt herunterladen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was SayIt macht",
        anchor: "what-is"
      },
      {
        label: "SayIt einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Was lokal bleibt und was nicht",
        anchor: "details"
      },
      {
        label: "SayIt und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SayIt wandelt Sprache in jeder Anwendung in Text um, mit lokalen Modellen oder von Ihnen eingerichteten Online-Diensten."
          },
          {
            type: "plain-terms",
            text: "Sie drücken eine Taste, sprechen, und bereinigter Text erscheint dort, wo Sie tippen. Aus Audio oder Video entstehen auch Untertitel."
          }
        ],
        items: [
          "Besonderheit: lokale Erkennung und lokales Glätten in einer Diktat-App, plus Untertitel und Protokolle.",
          "Kostenlos, Open Source unter GPL-3.0.",
          "Lokales Glätten gelingt besser mit Grafikkarte oder 16-GB-Mac.",
          "Bildschirmtext kann an ein Cloud-Modell gehen, wenn Sie eines nutzen."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat SayIt nicht selbst ausprobiert. Diese Rezension stützt sich auf die Seiten und das Repository des Anbieters."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie SayIt installieren",
        content: "**Prüfen Sie Signatur, Datenweg und Hardware vor der Installation.**",
        items: [
          "Signatur: Laut [README](https://github.com/henjicc/say-it/blob/main/README.en.md) ist der Mac-Installer nur ad hoc signiert und nicht notarisiert; macOS warnt beim ersten Start.",
          "Daten: Laut [Produktseite](https://henjicc.com/t/sayit/) wird im lokalen Modus nichts hochgeladen; API-Schlüssel bleiben lokal und gehen direkt an den gewählten Anbieter. Eine separate Datenschutzerklärung fand sich dort und im Repository nicht.",
          "Bekanntes Problem: Ein [Nutzerbericht](https://github.com/henjicc/say-it/issues/72) (Dezember 2026, offen) beschreibt, dass diktierter Text vorzeitig abgeschickt wurde."
        ]
      },
      getIt: {
        id: "get-it",
        title: "SayIt herunterladen",
        content: [
          "**Laden Sie den Installer von der Produktseite oder aus den GitHub Releases.** Die aktuelle Version bietet ein Windows-Setup (x64), ein macOS-DMG (arm64) und eine Prüfsummendatei."
        ],
        columns: [
          "Punkt",
          "Link"
        ],
        rows: [
          {
            Punkt: "Website",
            Link: "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            Punkt: "Download",
            Link: "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            Punkt: "README",
            Link: "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            Punkt: "Quellcode",
            Link: "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            Punkt: "Lizenz",
            Link: "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        note: "SayIt ist kostenlos. Online-Anbieter, die Sie mit eigenem Schlüssel anbinden, rechnen direkt ab. Stand: 25. Dezember 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "SayIt"
        ],
        rows: [
          {
            Merkmal: "Version",
            SayIt: "2.2.12, 21. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            SayIt: "GPL-3.0"
          },
          {
            Merkmal: "Plattform",
            SayIt: "Windows 10/11 (64 Bit); macOS 15.5+ auf Apple Silicon"
          },
          {
            Merkmal: "Ausführung",
            SayIt: "Lokale Modelle oder Online-Anbieter"
          },
          {
            Merkmal: "Echtzeit-Transkription",
            SayIt: "Ja, zweisprachige Live-Untertitel"
          },
          {
            Merkmal: "Betrieb nur mit CPU",
            SayIt: "Laut Hersteller bei einigen Sprachmodellen"
          },
          {
            Merkmal: "Preis",
            SayIt: "Kostenlos"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Was SayIt macht",
        content: [
          "**SayIt schreibt Diktiertes in das aktive Feld und entfernt Füllwörter.** Ein schwebender Ball erscheint beim Schütteln der Maus, markierter Text lässt sich per Stimme umschreiben.",
          "Zu den lokalen Sprachmodellen gehören Qwen3-ASR, Fun-ASR, SenseVoice und Cohere Transcribe 2. Die Glättungsmodelle SayIt-Polish gibt es in drei Größen.",
          "Außerdem entstehen SRT- oder VTT-Untertitel aus Audio und Video, zweisprachige Live-Untertitel und Besprechungsmitschriften mit Zusammenfassung.",
          "Plugins ergänzen Online-Dienste und lokale Modelle; laut README laufen sie in einer Sandbox mit Signaturprüfung."
        ]
      },
      setup: {
        id: "setup",
        title: "SayIt einrichten",
        content: "**Installieren, lokales Modell wählen, Taste drücken.**",
        numberedItems: [
          "Installer für Ihr System von [GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12) laden und mit der veröffentlichten Prüfsumme vergleichen.",
          "Windows: die `.exe` ausführen (bei Bedarf WebView2 Runtime installieren). Mac: App nach „Programme“ ziehen.",
          "Beim ersten Start dem Assistenten folgen und lokale Offline-Modelle wählen.",
          "Auf dem Mac Bedienungshilfen, Eingabeüberwachung und Mikrofon erlauben; Bildschirmaufnahme nur bei Bedarf.",
          "In ein Textfeld klicken, Tastenkürzel drücken (oder die Maus schütteln), sprechen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: "**Die README nennt diese Anforderungen.**",
        items: [
          "Windows 10 21H2+ (64 Bit) oder macOS 15.5+ auf Apple Silicon.",
          "Arbeitsspeicher: 4 GB im reinen Online-Modus; 16 GB empfohlen.",
          "Lokales Glätten: ab 6 GB Grafikspeicher oder 16 GB gemeinsamer Speicher empfohlen.",
          "Speicherplatz: 300 MB für die App, 2–6 GB mit lokalen Modellen. Vulkan unter Windows, Metal auf dem Mac."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Erkennung und Glätten können beide lokal laufen.**",
        items: [
          "Sprachmodelle: u. a. Qwen3-ASR, Fun-ASR-Nano, SenseVoice und Cohere Transcribe 2.",
          "SayIt-Polish (auf Qwen-Basis) gibt es als 1.7B (ab 4 GB VRAM), 4B (ab 6 GB VRAM oder 16-GB-Mac) und 9B (ab 8 GB VRAM), laut README.",
          "Modelle werden in der App geladen und funktionieren danach ohne Netz."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Einsätze:**",
        items: [
          "**Überall diktieren.** In das aktive Feld sprechen und bereinigten Text erhalten.",
          "**Per Stimme umschreiben.** Text markieren und etwa „förmlicher“ oder „ins Englische“ sagen.",
          "**Untertitel.** Audio oder Video importieren, Zeiten korrigieren, SRT oder VTT exportieren.",
          "**Besprechungen.** Aufnehmen, transkribieren und zusammenfassen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Diese Fehler vermeiden:**",
        items: [
          "Diktieren, bevor das lokale Modell fertig geladen ist.",
          "Fehlende Mac-Berechtigungen: Prüfen Sie den Umgebungsstatus in der App, wenn nichts passiert.",
          "Ein Tastenkürzel, das ein anderes Programm belegt.",
          "Unter macOS rät die README zu „Dennoch öffnen“ unter Datenschutz & Sicherheit; `xattr -cr /Applications/说吧！.app` entfernt die Quarantäne, nutzen Sie es nur bei geprüfter Datei.",
          "Lange Diktate ungeprüft senden, angesichts des offenen Nutzerberichts."
        ]
      },
      details: {
        id: "details",
        title: "Was lokal bleibt und was nicht",
        content: [
          "**Mit lokalen Modellen funktioniert die App laut README ohne Netzverbindung.**"
        ],
        columns: [
          "Einrichtung",
          "Was geschieht (Hersteller)"
        ],
        rows: [
          {
            Einrichtung: "Lokale Modelle",
            "Was geschieht (Hersteller)": "Erkennung und Glättung laufen auf Ihrem Rechner"
          },
          {
            Einrichtung: "Online-Erkennung",
            "Was geschieht (Hersteller)": "Audio geht an den eingestellten Anbieter"
          },
          {
            Einrichtung: "Online-Modell mit Bildschirmkontext",
            "Was geschieht (Hersteller)": "Text des aktiven Fensters wird mitgesendet"
          },
          {
            Einrichtung: "Bildschirmfragen mit Bildmodell",
            "Was geschieht (Hersteller)": "Screenshots des aktuellen Fensters werden gesendet"
          },
          {
            Einrichtung: "Schutz",
            "Was geschieht (Hersteller)": "Passwortfelder und gesperrte Apps werden übersprungen; übliche sensible Daten standardmäßig geschwärzt"
          },
          {
            Einrichtung: "Verlaufsoption",
            "Was geschieht (Hersteller)": "Kann den vollständigen Prompt samt Bildschirmtext speichern"
          }
        ],
        items: [
          "Der Bildschirmkontext lässt sich abschalten; beim Wechsel auf ein Online-Modell zeigt die App einen Hinweis.",
          "Für die App selbst wird weder ein Konto noch ein Bezahltarif beschrieben.",
          "Klären Sie Einwilligung und Firmenregeln, bevor Sie Besprechungen aufnehmen oder Bildschirmtext auslesen; dies ist keine Rechtsberatung."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt und Alternativen",
        content: [
          "Diese Diktat-Apps laufen ebenfalls auf dem Desktop; die Preise folgen den jeweiligen Angaben."
        ],
        columns: [
          "App",
          "Die richtige Wahl, wenn",
          "Preis"
        ],
        rows: [
          {
            App: "SayIt",
            "Die richtige Wahl, wenn": "Sie Diktat, Untertitel und Protokolle in einer App möchten",
            Preis: "Kostenlos"
          },
          {
            App: "[Handy](/de/power-local-llm/handy-review)",
            "Die richtige Wahl, wenn": "Sie ein schlankeres MIT-Werkzeug für Offline-Diktat möchten",
            Preis: "Kostenlos"
          },
          {
            App: "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Die richtige Wahl, wenn": "Sie auch Linux oder iPhone brauchen",
            Preis: "Freemium"
          },
          {
            App: "[Amical](/de/power-local-llm/amical-review)",
            "Die richtige Wahl, wenn": "Sie lokales Diktat auf Mac oder Windows mit optionaler Cloud möchten",
            Preis: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist SayIt kostenlos?",
            a: "Ja, Open Source unter GPL-3.0. Online-Anbieter können für ihre Dienste Geld verlangen."
          },
          {
            q: "Läuft SayIt unter Linux?",
            a: "Die Releases decken Windows und Apple-Silicon-Macs ab; ein Linux-Installer ist nicht aufgeführt."
          },
          {
            q: "Warum warnt macOS vor der App?",
            a: "Laut README ist der Installer nicht mit Apple-Entwicklerzertifikat signiert oder notarisiert. Entscheiden Sie, ob Sie der Quelle trauen, und prüfen Sie die Prüfsumme."
          },
          {
            q: "Wer entwickelt SayIt?",
            a: "Repository und Website gehören dem Entwickler, der unter henjicc veröffentlicht."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "SayIt ist eine starke kostenlose Wahl, wenn Sie Offline-Diktat, Untertitel und Protokolle auf einem Windows- oder Apple-Silicon-Rechner wollen. Rechnen Sie mit der fehlenden Notarisierung am Mac, planen Sie Hardware für lokales Glätten ein und prüfen Sie lange Diktate."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[SayIt Produktseite](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Änderungsprotokoll](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Lizenzdatei](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Version 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Oberflächentexte zu Bildschirmdaten](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72: Nutzermeldung](https://github.com/henjicc/say-it/issues/72)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Lokale Sprach- und Audio-KI im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt Avis : saisie vocale gratuite et hors ligne",
    seoTitle: "SayIt Avis : saisie vocale gratuite et hors ligne",
    intro: "SayIt, 说吧! en chinois, est un outil vocal open source pour ordinateur : dictée, réécriture à la voix, sous-titres et transcription de réunions. Cet article explique ce qui tourne sur votre machine, ce qui peut en sortir, quoi vérifier avant l’installation et comment il se compare.",
    metaDescription: "SayIt : saisie vocale gratuite GPL-3.0 pour Windows et Mac Apple Silicon avec modèles locaux. Configuration requise, installation, données et alternatives.",
    twitterDescription: "SayIt : saisie vocale gratuite GPL-3.0 pour Windows et Mac Apple Silicon avec modèles locaux. Configuration requise, installation, données et alternatives.",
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
    leadAnswerBlock: "**SayIt est un outil vocal gratuit sous GPL-3.0 qui transforme la parole en texte soigné sous Windows et sur Mac Apple Silicon grâce à des modèles locaux téléchargés.** Les services en ligne sont facultatifs et reçoivent ce que vous leur envoyez.",
    quickAnswerTop: {
      fr: {
        question: "SayIt fonctionne-t-il hors ligne ?",
        answer: "Oui, selon le README, une fois téléchargés un modèle vocal local et, pour la mise en forme, un modèle SayIt-Polish. Les services en ligne sont facultatifs.",
        bullets: [
          "Gratuit et open source sous GPL-3.0.",
          "Windows 10/11 (21H2+) et Mac Apple Silicon sous macOS 15.5 ou plus récent.",
          "La version 2.2.12 date du 21 décembre 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer SayIt",
        anchor: "before-you-install"
      },
      {
        label: "Obtenir SayIt",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait SayIt",
        anchor: "what-is"
      },
      {
        label: "Installer et configurer SayIt",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d'utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Ce qui reste local et ce qui sort",
        anchor: "details"
      },
      {
        label: "SayIt et ses alternatives",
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
            text: "SayIt transforme la parole en texte dans toute application, avec des modèles locaux ou des services en ligne que vous configurez."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur une touche, vous parlez, et le texte nettoyé apparaît là où vous écrivez. Il crée aussi des sous-titres à partir d’audio ou de vidéo."
          }
        ],
        items: [
          "Point fort : reconnaissance et mise en forme locales dans une même appli de dictée, avec sous-titres et comptes rendus.",
          "Gratuit, open source sous GPL-3.0.",
          "La mise en forme locale est plus aisée avec une carte graphique ou un Mac de 16 Go.",
          "Le texte à l'écran peut partir vers un modèle cloud si vous en utilisez un."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas essayé SayIt en pratique. Cet article s'appuie sur les pages et le dépôt de l'éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer SayIt",
        content: "**Vérifiez signature, circuit des données et matériel avant d'installer.**",
        items: [
          "Signature : selon le [README](https://github.com/henjicc/say-it/blob/main/README.en.md), l'installateur Mac n'est signé qu'en ad hoc et n'est pas notarisé ; macOS avertit au premier lancement.",
          "Données : la [page produit](https://henjicc.com/t/sayit/) indique que le mode local n'envoie rien ; les clés API restent en local et vont directement au fournisseur choisi. Aucune politique de confidentialité distincte n'y a été trouvée, ni dans le dépôt.",
          "Problème connu : un [signalement d'utilisateur](https://github.com/henjicc/say-it/issues/72) (décembre 2026, ouvert) décrit un texte dicté envoyé avant la fin."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir SayIt",
        content: [
          "**Téléchargez l’installateur depuis la page produit ou les GitHub Releases.** La version actuelle propose un installateur Windows x64, un DMG macOS arm64 et un fichier de sommes de contrôle."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            "Élément": "Téléchargement",
            Lien: "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            "Élément": "README",
            Lien: "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            "Élément": "Code source",
            Lien: "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            "Élément": "Licence",
            Lien: "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        note: "SayIt est gratuit. Les services en ligne reliés par votre clé vous facturent directement. Vérifié le 25 décembre 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "SayIt"
        ],
        rows: [
          {
            "Critère": "Version",
            SayIt: "2.2.12, 21 décembre 2026"
          },
          {
            "Critère": "Licence",
            SayIt: "GPL-3.0"
          },
          {
            "Critère": "Plateforme",
            SayIt: "Windows 10/11 (64 bits) ; macOS 15.5+ sur Apple Silicon"
          },
          {
            "Critère": "Exécution",
            SayIt: "Modèles locaux ou services en ligne"
          },
          {
            "Critère": "Transcription en temps réel",
            SayIt: "Oui, sous-titres bilingues en direct"
          },
          {
            "Critère": "Usage sur CPU seul",
            SayIt: "Oui pour certains modèles vocaux, selon l’éditeur"
          },
          {
            "Critère": "Prix",
            SayIt: "Gratuit"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Ce que fait SayIt",
        content: [
          "**SayIt écrit la dictée dans le champ actif et retire les mots de remplissage.** Une bulle flottante apparaît quand on secoue la souris, et un texte sélectionné peut être réécrit à la voix.",
          "Les modèles vocaux locaux comprennent Qwen3-ASR, Fun-ASR, SenseVoice et Cohere Transcribe 2. Les modèles SayIt-Polish existent en trois tailles.",
          "L’outil crée aussi des sous-titres SRT ou VTT à partir d’audio et de vidéo, affiche des sous-titres bilingues en direct et transcrit les réunions avec résumé.",
          "Des modules ajoutent services en ligne et modèles locaux ; selon le README, ils s’exécutent dans un bac à sable avec vérification de signature."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer SayIt",
        content: "**Installez, choisissez un modèle local et appuyez sur votre raccourci.**",
        numberedItems: [
          "Téléchargez l'installateur depuis [GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12) et comparez-le à la somme de contrôle publiée.",
          "Windows : lancez le `.exe` (installez WebView2 si demandé). Mac : glissez l'appli dans Applications.",
          "Au premier lancement, suivez l'assistant et choisissez des modèles hors ligne.",
          "Sur Mac, autorisez Accessibilité, Surveillance des entrées et Micro ; Enregistrement d'écran seulement si besoin.",
          "Cliquez dans un champ, appuyez sur le raccourci (ou secouez la souris) et parlez."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        content: "**Le README indique ces exigences.**",
        items: [
          "Windows 10 21H2+ (64 bits) ou macOS 15.5+ sur Apple Silicon.",
          "Mémoire : 4 Go en mode en ligne seul ; 16 Go recommandés.",
          "Mise en forme locale : 6 Go+ de mémoire vidéo ou 16 Go unifiés recommandés.",
          "Stockage : 300 Mo pour l'appli, 2 à 6 Go avec les modèles. Vulkan sous Windows, Metal sur Mac."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Reconnaissance et mise en forme peuvent tourner en local.**",
        items: [
          "Modèles vocaux : Qwen3-ASR, Fun-ASR-Nano, SenseVoice, Cohere Transcribe 2, entre autres.",
          "SayIt-Polish (basé sur Qwen) existe en 1.7B (4 Go+ de VRAM), 4B (6 Go+ ou Mac 16 Go) et 9B (8 Go+), selon le README.",
          "Les modèles se téléchargent dans l'appli puis fonctionnent sans réseau."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        content: "**Usages typiques :**",
        items: [
          "**Dicter partout.** Parlez dans le champ actif et obtenez un texte propre.",
          "**Réécrire à la voix.** Sélectionnez un texte et demandez un ton plus formel ou une traduction en anglais.",
          "**Sous-titres.** Importez audio ou vidéo, corrigez et exportez en SRT ou VTT.",
          "**Réunions.** Enregistrez, transcrivez et résumez."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Pièges à éviter :**",
        items: [
          "Dicter avant la fin du téléchargement du modèle local.",
          "Autorisations Mac manquantes : consultez l'état de l'environnement dans l'appli si rien ne se passe.",
          "Un raccourci déjà pris par un autre logiciel.",
          "Sous macOS, le README propose « Ouvrir quand même » ; `xattr -cr /Applications/说吧！.app` retire la mise en quarantaine, à n'utiliser que pour un fichier vérifié.",
          "Envoyer de longues dictées sans les relire, vu le signalement ouvert."
        ]
      },
      details: {
        id: "details",
        title: "Ce qui reste local et ce qui sort",
        content: [
          "**Avec des modèles locaux, le README indique que l'appli fonctionne sans réseau.**"
        ],
        columns: [
          "Configuration",
          "Ce qui se passe (éditeur)"
        ],
        rows: [
          {
            Configuration: "Modèles locaux",
            "Ce qui se passe (éditeur)": "Reconnaissance et mise au propre sur votre ordinateur"
          },
          {
            Configuration: "Reconnaissance en ligne",
            "Ce qui se passe (éditeur)": "L’audio va au service choisi"
          },
          {
            Configuration: "Modèle en ligne avec contexte d’écran",
            "Ce qui se passe (éditeur)": "Le texte de la fenêtre active est envoyé"
          },
          {
            Configuration: "Questions sur l’écran avec modèle visuel",
            "Ce qui se passe (éditeur)": "Des captures de la fenêtre active sont envoyées"
          },
          {
            Configuration: "Protection",
            "Ce qui se passe (éditeur)": "Champs de mot de passe et applications bloquées ignorés ; données sensibles courantes masquées par défaut"
          },
          {
            Configuration: "Option d’historique",
            "Ce qui se passe (éditeur)": "Peut conserver l’invite complète, texte d’écran compris"
          }
        ],
        items: [
          "Le contexte d’écran se désactive ; l’application affiche un avis lors du passage à un modèle en ligne.",
          "Aucun compte ni formule payante n’est décrit pour l’application elle-même.",
          "Vérifiez le consentement et les règles de l’entreprise avant d’enregistrer une réunion ou de lire l’écran ; ceci n’est pas un avis juridique."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt et ses alternatives",
        content: [
          "Ces applis de dictée tournent aussi sur ordinateur ; les prix suivent les fiches de chacune."
        ],
        columns: [
          "Application",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Application: "SayIt",
            "À choisir si": "Vous voulez dictée, sous-titres et réunions dans une seule application",
            Prix: "Gratuit"
          },
          {
            Application: "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez un outil MIT plus léger, centré sur la dictée hors ligne",
            Prix: "Gratuit"
          },
          {
            Application: "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "À choisir si": "Vous avez aussi besoin de Linux ou de l’iPhone",
            Prix: "Freemium"
          },
          {
            Application: "[Amical](/fr/power-local-llm/amical-review)",
            "À choisir si": "Vous voulez dicter en local sur Mac ou Windows avec cloud facultatif",
            Prix: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "SayIt est-il gratuit ?",
            a: "Oui, open source sous GPL-3.0. Les services en ligne peuvent facturer."
          },
          {
            q: "SayIt fonctionne-t-il sous Linux ?",
            a: "Les versions concernent Windows et les Mac Apple Silicon ; aucun installateur Linux n'est listé."
          },
          {
            q: "Pourquoi macOS avertit-il ?",
            a: "Selon le README, l'installateur n'est ni signé avec un certificat Apple Developer ni notarisé. Décidez si vous faites confiance à la source et vérifiez la somme de contrôle."
          },
          {
            q: "Qui développe SayIt ?",
            a: "Le dépôt et le site appartiennent au développeur publiant sous le nom henjicc."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SayIt est un très bon choix gratuit pour dicter hors ligne, sous-titrer et résumer des réunions sur un PC Windows ou un Mac Apple Silicon. Tenez compte de l'absence de notarisation sur Mac, prévoyez le matériel pour la mise en forme locale et relisez les longues dictées."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page produit SayIt](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Journal des modifications](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Fichier de licence](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Version 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Textes d’interface sur les données d’écran](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Ticket 72 : signalement](https://github.com/henjicc/say-it/issues/72)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Comparatif IA vocale et audio en local](/fr/power-local-llm/local-llm-voice-audio-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt Reseña: dictado gratis sin conexión en PC y Mac",
    seoTitle: "SayIt Reseña: dictado gratis sin conexión en PC y Mac",
    intro: "SayIt, 说吧! en chino, es una herramienta de voz de código abierto para escritorio: dictado, reescritura por voz, subtítulos y transcripción de reuniones. Este análisis explica qué se ejecuta en tu equipo, qué puede salir de él, qué revisar antes de instalar y cómo se compara.",
    metaDescription: "SayIt: entrada de voz gratuita GPL-3.0 para Windows y Mac con Apple Silicon con modelos locales. Requisitos, instalación, flujo de datos y alternativas.",
    twitterDescription: "SayIt: entrada de voz gratuita GPL-3.0 para Windows y Mac con Apple Silicon con modelos locales. Requisitos, instalación, flujo de datos y alternativas.",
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
    leadAnswerBlock: "**SayIt es una herramienta de voz gratuita con licencia GPL-3.0 que convierte el habla en texto pulido en Windows y Mac con Apple Silicon usando modelos locales descargados.** Los servicios en línea son opcionales y reciben lo que les envías.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona SayIt sin conexión?",
        answer: "Sí, según el README, una vez descargados un modelo de voz local y, para pulir el texto, un modelo SayIt-Polish. Los servicios en línea son opcionales.",
        bullets: [
          "Gratis y de código abierto con GPL-3.0.",
          "Windows 10/11 (21H2+) y Mac con Apple Silicon y macOS 15.5 o posterior.",
          "La versión 2.2.12 es del 21 de diciembre de 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar SayIt",
        anchor: "before-you-install"
      },
      {
        label: "Descargar SayIt",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace SayIt",
        anchor: "what-is"
      },
      {
        label: "Cómo configurar SayIt",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Qué se queda en local y qué no",
        anchor: "details"
      },
      {
        label: "SayIt frente a las alternativas",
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
            text: "SayIt convierte la voz en texto en cualquier app, con modelos locales o servicios en línea que tú configuras."
          },
          {
            type: "plain-terms",
            text: "Pulsas una tecla, hablas y el texto limpio aparece donde escribes. También crea subtítulos a partir de audio o vídeo."
          }
        ],
        items: [
          "Destacado: reconocimiento y pulido locales en una misma app de dictado, con subtítulos y actas.",
          "Gratis, de código abierto con GPL-3.0.",
          "El pulido local va mejor con tarjeta gráfica o un Mac de 16 GB.",
          "El texto de pantalla puede ir a un modelo en la nube si usas uno."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado SayIt de forma práctica. Esta reseña se basa en las páginas y el repositorio del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar SayIt",
        content: "**Revisa firma, ruta de datos y equipo antes de instalar.**",
        items: [
          "Firma: el [README](https://github.com/henjicc/say-it/blob/main/README.en.md) indica que el instalador de Mac solo va firmado ad hoc y sin notarizar; macOS avisa al primer arranque.",
          "Datos: la [página del producto](https://henjicc.com/t/sayit/) dice que el modo local no sube nada; las claves API se guardan en local y van directas al proveedor elegido. No se halló una política de privacidad aparte ni allí ni en el repositorio.",
          "Problema conocido: un [informe de usuario](https://github.com/henjicc/say-it/issues/72) (diciembre de 2026, abierto) describe texto dictado enviado antes de terminar."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descargar SayIt",
        content: [
          "**Descarga el instalador desde la página del producto o GitHub Releases.** La versión actual ofrece un instalador de Windows x64, un DMG de macOS arm64 y un archivo de sumas de verificación."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            Elemento: "Descarga",
            Enlace: "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            Elemento: "README",
            Enlace: "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        note: "SayIt es gratuito. Los proveedores en línea que conectes con tu clave te cobran directamente. Revisado el 25 de diciembre de 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "SayIt"
        ],
        rows: [
          {
            Atributo: "Versión",
            SayIt: "2.2.12, 21 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            SayIt: "GPL-3.0"
          },
          {
            Atributo: "Plataforma",
            SayIt: "Windows 10/11 (64 bits); macOS 15.5+ en Apple Silicon"
          },
          {
            Atributo: "Ejecución",
            SayIt: "Modelos locales o proveedores en línea"
          },
          {
            Atributo: "Transcripción en tiempo real",
            SayIt: "Sí, subtítulos bilingües en directo"
          },
          {
            Atributo: "Uso solo con CPU",
            SayIt: "Sí en algunos modelos de voz, según el autor"
          },
          {
            Atributo: "Precio",
            SayIt: "Gratis"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Qué hace SayIt",
        content: [
          "**SayIt escribe lo dictado en el campo activo y quita las muletillas.** Una bola flotante aparece al agitar el ratón y el texto seleccionado se puede reescribir por voz.",
          "Los modelos de voz locales incluyen Qwen3-ASR, Fun-ASR, SenseVoice y Cohere Transcribe 2. Los modelos de pulido SayIt-Polish tienen tres tamaños.",
          "También genera subtítulos SRT o VTT a partir de audio y vídeo, muestra subtítulos bilingües en directo y transcribe reuniones con resumen.",
          "Los complementos añaden servicios en línea y modelos locales; según el README, se ejecutan en un entorno aislado con comprobación de firma."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar SayIt",
        content: "**Instala, elige un modelo local y pulsa tu atajo.**",
        numberedItems: [
          "Descarga el instalador desde [GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12) y compáralo con la suma de comprobación publicada.",
          "Windows: ejecuta el `.exe` (instala WebView2 si se pide). Mac: arrastra la app a Aplicaciones.",
          "En el primer arranque sigue el asistente y elige modelos sin conexión.",
          "En Mac concede Accesibilidad, Monitorización de entrada y Micrófono; Grabación de pantalla solo si la necesitas.",
          "Haz clic en un campo, pulsa el atajo (o agita el ratón) y habla."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**El README indica estos requisitos.**",
        items: [
          "Windows 10 21H2+ (64 bits) o macOS 15.5+ con Apple Silicon.",
          "Memoria: 4 GB solo en línea; se recomiendan 16 GB.",
          "Pulido local: se recomiendan 6 GB+ de VRAM o 16 GB unificados.",
          "Disco: 300 MB la app, 2–6 GB con modelos locales. Vulkan en Windows, Metal en Mac."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**Reconocimiento y pulido pueden ejecutarse en local.**",
        items: [
          "Modelos de voz: Qwen3-ASR, Fun-ASR-Nano, SenseVoice y Cohere Transcribe 2, entre otros.",
          "SayIt-Polish (basado en Qwen) existe en 1.7B (4 GB+ de VRAM), 4B (6 GB+ o Mac de 16 GB) y 9B (8 GB+), según el README.",
          "Los modelos se descargan dentro de la app y luego funcionan sin red."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Dictar en cualquier sitio.** Habla en el campo activo y obtén texto limpio.",
          "**Reescribir con la voz.** Selecciona texto y pide un tono más formal o traducirlo al inglés.",
          "**Subtítulos.** Importa audio o vídeo, corrige y exporta SRT o VTT.",
          "**Reuniones.** Graba, transcribe y resume."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Errores que conviene evitar:**",
        items: [
          "Dictar antes de que el modelo local termine de descargarse.",
          "Faltan permisos en Mac: revisa el estado del entorno en la app si no pasa nada.",
          "Un atajo que ya usa otro programa.",
          "En macOS el README propone «Abrir de todos modos»; `xattr -cr /Applications/说吧！.app` quita la cuarentena, úsalo solo con un archivo verificado.",
          "Enviar dictados largos sin revisarlos, dado el informe abierto."
        ]
      },
      details: {
        id: "details",
        title: "Qué se queda en local y qué no",
        content: [
          "**Con modelos locales, el README dice que la app funciona sin conexión.**"
        ],
        columns: [
          "Configuración",
          "Qué ocurre (según el autor)"
        ],
        rows: [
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
        items: [
          "El contexto de pantalla se puede desactivar; la app muestra un aviso al cambiar a un modelo en línea.",
          "Para la app en sí no se describe ninguna cuenta ni plan de pago.",
          "Revisa el consentimiento y las normas de tu empresa antes de grabar reuniones o leer la pantalla; esto no es asesoramiento legal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt frente a las alternativas",
        content: [
          "Estas apps de dictado también son de escritorio; los precios siguen la ficha de cada una."
        ],
        columns: [
          "Aplicación",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            "Aplicación": "SayIt",
            "Elígela si": "Quieres dictado, subtítulos y reuniones en una sola app",
            Precio: "Gratis"
          },
          {
            "Aplicación": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres una herramienta MIT más ligera centrada en dictado sin conexión",
            Precio: "Gratis"
          },
          {
            "Aplicación": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Elígela si": "También necesitas Linux o iPhone",
            Precio: "Freemium"
          },
          {
            "Aplicación": "[Amical](/es/power-local-llm/amical-review)",
            "Elígela si": "Quieres dictado local en Mac o Windows con nube opcional",
            Precio: "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿SayIt es gratis?",
            a: "Sí, de código abierto con GPL-3.0. Los servicios en línea pueden cobrar."
          },
          {
            q: "¿Funciona en Linux?",
            a: "Las versiones son para Windows y Mac con Apple Silicon; no se lista instalador para Linux."
          },
          {
            q: "¿Por qué avisa macOS?",
            a: "Según el README, el instalador no está firmado con certificado de Apple Developer ni notarizado. Decide si confías en la fuente y verifica la suma."
          },
          {
            q: "¿Quién hace SayIt?",
            a: "El repositorio y la web son del desarrollador que publica como henjicc."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "SayIt es una gran opción gratuita para dictar sin conexión, subtitular y hacer actas en un PC con Windows o un Mac con Apple Silicon. Ten en cuenta que la versión de Mac no está notarizada, prevé equipo para el pulido local y revisa los dictados largos."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página del producto SayIt](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Registro de cambios](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Archivo de licencia](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Versión 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Textos de la interfaz sobre datos de pantalla](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Incidencia 72: aviso de un usuario](https://github.com/henjicc/say-it/issues/72)"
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
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt Análise: ditado grátis e offline no PC e Mac",
    seoTitle: "SayIt Análise: ditado grátis e offline no PC e Mac",
    intro: "SayIt, 说吧! em chinês, é uma ferramenta de voz de código aberto para desktop: ditado, reescrita por voz, legendas e transcrição de reuniões. Esta análise mostra o que roda no seu computador, o que pode sair dele, o que conferir antes de instalar e como se compara.",
    metaDescription: "SayIt: entrada de voz grátis GPL-3.0 para Windows e Macs com Apple Silicon, com modelos locais. Requisitos, instalação, fluxo de dados e alternativas.",
    twitterDescription: "SayIt: entrada de voz grátis GPL-3.0 para Windows e Macs com Apple Silicon, com modelos locais. Requisitos, instalação, fluxo de dados e alternativas.",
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
    leadAnswerBlock: "**O SayIt é uma ferramenta de voz grátis sob GPL-3.0 que transforma fala em texto polido no Windows e em Macs com Apple Silicon usando modelos locais baixados.** Serviços online são opcionais e recebem o que você envia a eles.",
    quickAnswerTop: {
      pt: {
        question: "O SayIt funciona offline?",
        answer: "Sim, segundo o README, depois de baixar um modelo de voz local e, para polir o texto, um modelo SayIt-Polish. Serviços online são opcionais.",
        bullets: [
          "Grátis e open source sob GPL-3.0.",
          "Windows 10/11 (21H2+) e Macs com Apple Silicon no macOS 15.5 ou superior.",
          "A versão 2.2.12 é de 21 de dezembro de 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o SayIt",
        anchor: "before-you-install"
      },
      {
        label: "Baixar o SayIt",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o SayIt faz",
        anchor: "what-is"
      },
      {
        label: "Como configurar o SayIt",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "O que fica local e o que não fica",
        anchor: "details"
      },
      {
        label: "SayIt e as alternativas",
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
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O SayIt transforma fala em texto em qualquer app, com modelos locais ou serviços on-line que você configura."
          },
          {
            type: "plain-terms",
            text: "Você aperta uma tecla, fala, e o texto limpo aparece onde está digitando. Ele também cria legendas de áudio ou vídeo."
          }
        ],
        items: [
          "Destaque: reconhecimento e polimento locais em um mesmo app de ditado, com legendas e atas.",
          "Grátis, open source sob GPL-3.0.",
          "O polimento local vai melhor com placa de vídeo ou Mac de 16 GB.",
          "O texto da tela pode ir a um modelo na nuvem se você usar um."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou SayIt na prática. Esta análise se baseia nas páginas e no repositório do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o SayIt",
        content: "**Confira assinatura, rota de dados e hardware antes de instalar.**",
        items: [
          "Assinatura: o [README](https://github.com/henjicc/say-it/blob/main/README.en.md) informa que o instalador para Mac tem só assinatura ad hoc e não é notarizado; o macOS avisa na primeira abertura.",
          "Dados: a [página do produto](https://henjicc.com/t/sayit/) diz que o modo local não envia nada; as chaves de API ficam locais e vão direto ao provedor escolhido. Não foi encontrada política de privacidade separada ali nem no repositório.",
          "Problema conhecido: um [relato de usuário](https://github.com/henjicc/say-it/issues/72) (dezembro de 2026, aberto) descreve texto ditado enviado antes de terminar."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o SayIt",
        content: [
          "**Baixe o instalador na página do produto ou no GitHub Releases.** A versão atual traz um instalador Windows x64, um DMG macOS arm64 e um arquivo de checksums."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[henjicc.com/t/sayit](https://henjicc.com/t/sayit/)"
          },
          {
            Item: "Download",
            Link: "[GitHub Releases v2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)"
          },
          {
            Item: "README",
            Link: "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)"
          },
          {
            Item: "Código-fonte",
            Link: "[github.com/henjicc/say-it](https://github.com/henjicc/say-it)"
          },
          {
            Item: "Licença",
            Link: "[GPL-3.0](https://github.com/henjicc/say-it/blob/main/LICENSE)"
          }
        ],
        note: "O SayIt é grátis. Provedores on-line conectados com a sua chave cobram de você diretamente. Conferido em 25 de dezembro de 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "SayIt"
        ],
        rows: [
          {
            Atributo: "Versão",
            SayIt: "2.2.12, 21 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            SayIt: "GPL-3.0"
          },
          {
            Atributo: "Plataforma",
            SayIt: "Windows 10/11 (64 bits); macOS 15.5+ em Apple Silicon"
          },
          {
            Atributo: "Execução",
            SayIt: "Modelos locais ou provedores on-line"
          },
          {
            Atributo: "Transcrição em tempo real",
            SayIt: "Sim, legendas bilíngues ao vivo"
          },
          {
            Atributo: "Uso só com CPU",
            SayIt: "Sim em alguns modelos de voz, segundo o autor"
          },
          {
            Atributo: "Preço",
            SayIt: "Grátis"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "O que o SayIt faz",
        content: [
          "**O SayIt digita o que você dita no campo ativo e remove vícios de fala.** Uma bolha flutuante aparece ao sacudir o mouse, e o texto selecionado pode ser reescrito por voz.",
          "Os modelos de voz locais incluem Qwen3-ASR, Fun-ASR, SenseVoice e Cohere Transcribe 2. Os modelos de ajuste SayIt-Polish têm três tamanhos.",
          "Ele também gera legendas SRT ou VTT de áudio e vídeo, mostra legendas bilíngues ao vivo e transcreve reuniões com resumo.",
          "Plugins acrescentam serviços on-line e modelos locais; segundo o README, rodam em uma sandbox com verificação de assinatura."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o SayIt",
        content: "**Instale, escolha um modelo local e aperte o atalho.**",
        numberedItems: [
          "Baixe o instalador em [GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12) e compare com a soma de verificação publicada.",
          "Windows: execute o `.exe` (instale o WebView2 se pedido). Mac: arraste o app para Aplicativos.",
          "Na primeira abertura siga o assistente e escolha modelos offline.",
          "No Mac, permita Acessibilidade, Monitoramento de Entrada e Microfone; Gravação de Tela só se precisar.",
          "Clique num campo, aperte o atalho (ou sacuda o mouse) e fale."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**O README lista estes requisitos.**",
        items: [
          "Windows 10 21H2+ (64 bits) ou macOS 15.5+ com Apple Silicon.",
          "Memória: 4 GB só online; 16 GB recomendados.",
          "Polimento local: 6 GB+ de VRAM ou 16 GB unificados recomendados.",
          "Armazenamento: 300 MB do app, 2–6 GB com modelos locais. Vulkan no Windows, Metal no Mac."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**Reconhecimento e polimento podem rodar localmente.**",
        items: [
          "Modelos de voz: Qwen3-ASR, Fun-ASR-Nano, SenseVoice e Cohere Transcribe 2, entre outros.",
          "O SayIt-Polish (baseado no Qwen) existe em 1.7B (4 GB+ de VRAM), 4B (6 GB+ ou Mac de 16 GB) e 9B (8 GB+), segundo o README.",
          "Os modelos são baixados no app e depois funcionam sem rede."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Ditar em qualquer lugar.** Fale no campo ativo e receba texto limpo.",
          "**Reescrever por voz.** Selecione o texto e peça um tom mais formal ou tradução para o inglês.",
          "**Legendas.** Importe áudio ou vídeo, ajuste e exporte SRT ou VTT.",
          "**Reuniões.** Grave, transcreva e resuma."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Erros a evitar:**",
        items: [
          "Ditar antes de o modelo local terminar de baixar.",
          "Permissões do Mac ausentes: veja o status do ambiente no app se nada acontecer.",
          "Um atalho já usado por outro programa.",
          "No macOS o README sugere “Abrir Mesmo Assim”; `xattr -cr /Applications/说吧！.app` remove a quarentena, use só em arquivo conferido.",
          "Enviar ditados longos sem conferir, dado o relato aberto."
        ]
      },
      details: {
        id: "details",
        title: "O que fica local e o que não fica",
        content: [
          "**Com modelos locais, o README diz que o app funciona sem rede.**"
        ],
        columns: [
          "Configuração",
          "O que acontece (segundo o autor)"
        ],
        rows: [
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
        items: [
          "O contexto de tela pode ser desligado; o app mostra um aviso ao trocar para um modelo on-line.",
          "Não há descrição de conta nem plano pago para o app em si.",
          "Verifique consentimento e regras da empresa antes de gravar reuniões ou ler a tela; isto não é orientação jurídica."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt e as alternativas",
        content: [
          "Estes apps de ditado também são para desktop; os preços seguem a ficha de cada um."
        ],
        columns: [
          "Aplicativo",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Aplicativo: "SayIt",
            "Escolha quando": "Você quer ditado, legendas e reuniões em um só app",
            "Preço": "Grátis"
          },
          {
            Aplicativo: "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha quando": "Você quer uma ferramenta MIT mais enxuta, focada em ditado offline",
            "Preço": "Grátis"
          },
          {
            Aplicativo: "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Escolha quando": "Você também precisa de Linux ou iPhone",
            "Preço": "Freemium"
          },
          {
            Aplicativo: "[Amical](/pt/power-local-llm/amical-review)",
            "Escolha quando": "Você quer ditado local no Mac ou Windows com nuvem opcional",
            "Preço": "Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O SayIt é grátis?",
            a: "Sim, open source sob GPL-3.0. Serviços online podem cobrar."
          },
          {
            q: "Roda no Linux?",
            a: "As versões cobrem Windows e Macs com Apple Silicon; não há instalador para Linux listado."
          },
          {
            q: "Por que o macOS avisa?",
            a: "Segundo o README, o instalador não é assinado com certificado Apple Developer nem notarizado. Decida se confia na fonte e confira a soma."
          },
          {
            q: "Quem faz o SayIt?",
            a: "O repositório e o site são do desenvolvedor que publica como henjicc."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O SayIt é uma ótima escolha grátis para ditar offline, legendar e fazer atas num PC com Windows ou Mac com Apple Silicon. Considere que a versão do Mac não é notarizada, planeje hardware para o polimento local e confira ditados longos."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página do produto SayIt](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[Registro de mudanças](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[Arquivo de licença](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[Versão 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[Textos da interface sobre dados de tela](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72: relato de usuário](https://github.com/henjicc/say-it/issues/72)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Comparativo de IA local para voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayItレビュー：無料オフライン音声入力ツール",
    seoTitle: "SayItレビュー：無料オフライン音声入力ツール",
    intro: "SayIt（中国語名は说吧!）は、音声入力、声での書き換え、字幕作成、会議の文字起こしを行うオープンソースのデスクトップツールです。端末内で動く範囲、外に出るデータ、インストール前の確認点、他アプリとの違いをまとめます。",
    metaDescription: "SayItはWindowsとApple Silicon Mac向けの無料GPL-3.0音声入力で、ローカルモデルで動きます。必要な環境、セットアップ、データの流れ、代替ツールを解説。",
    twitterDescription: "SayItはWindowsとApple Silicon Mac向けの無料GPL-3.0音声入力で、ローカルモデルで動きます。必要な環境、セットアップ、データの流れ、代替ツールを解説。",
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
    leadAnswerBlock: "**SayItは、ダウンロードしたローカルモデルで、WindowsとApple Silicon Macの音声を整ったテキストに変える無料のGPL-3.0ツールです。** オンラインのサービスは任意で、送った内容を受け取ります。",
    quickAnswerTop: {
      ja: {
        question: "SayItはオフラインで使えますか？",
        answer: "はい。READMEによると、ローカル音声モデルと、テキスト整形用のSayIt-Polishモデルをダウンロードすれば使えます。オンラインは任意です。",
        bullets: [
          "GPL-3.0の無料オープンソースです。",
          "Windows 10/11（21H2以降）と、macOS 15.5以降のApple Silicon Mac。",
          "バージョン2.2.12は2026年12月21日付です。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "SayItをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "SayItの入手先",
        anchor: "get-it"
      },
      {
        label: "ひと目でわかる概要",
        anchor: "at-a-glance"
      },
      {
        label: "SayItでできること",
        anchor: "what-is"
      },
      {
        label: "SayItのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作に必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "端末内に残るものと外に出るもの",
        anchor: "details"
      },
      {
        label: "SayItと代替ツール",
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
            text: "SayItは、ローカルモデルか自分で設定したオンラインサービスを使い、どのアプリでも話した内容を文字にします。"
          },
          {
            type: "plain-terms",
            text: "キーを押して話すと、整えた文章が入力位置に表示されます。音声や動画から字幕も作れます。"
          }
        ],
        items: [
          "特長：音声認識と整形の両方をローカルで行う音声入力で、字幕と会議の記録にも対応します。",
          "GPL-3.0の無料オープンソース。",
          "ローカル整形にはGPUか16 GBのMacがあると快適です。",
          "クラウドモデルを使う場合、画面上の文字が送られることがあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはSayItを実機で検証していません。本レビューは開発元の公開ページとリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SayItをインストールする前に",
        content: "**インストール前に署名、データの経路、PCの性能を確認してください。**",
        items: [
          "署名：[README](https://github.com/henjicc/say-it/blob/main/README.en.md)によると、Mac版はアドホック署名のみで未公証のため、初回起動時にmacOSが警告します。",
          "データ：[製品ページ](https://henjicc.com/t/sayit/)は、ローカルモードでは何も送信せず、APIキーは手元に保存され選んだ事業者へ直接送られるとしています。独立したプライバシーポリシーは、そこにもリポジトリにも見当たりませんでした。",
          "既知の問題：[ユーザー報告](https://github.com/henjicc/say-it/issues/72)（2026年12月、未解決）では、口述文が途中で送信されたとされています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "SayItの入手先",
        content: [
          "**製品ページかGitHub Releasesからインストーラーを入手します。** 現行版にはWindows x64のセットアップ、macOS arm64のDMG、チェックサムファイルがあります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "SayItは無料です。自分のAPIキーで接続するオンライン事業者の料金は直接支払います。2026年12月25日確認。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "ひと目でわかる概要",
        columns: [
          "項目",
          "SayIt"
        ],
        rows: [
          {
            "項目": "バージョン",
            SayIt: "2.2.12（2026年12月21日）"
          },
          {
            "項目": "ライセンス",
            SayIt: "GPL-3.0"
          },
          {
            "項目": "対応OS",
            SayIt: "Windows 10/11（64ビット）、Apple Silicon搭載のmacOS 15.5以降"
          },
          {
            "項目": "実行場所",
            SayIt: "ローカルモデルまたはオンライン事業者"
          },
          {
            "項目": "リアルタイム文字起こし",
            SayIt: "対応（二言語のライブ字幕）"
          },
          {
            "項目": "CPUのみでの利用",
            SayIt: "開発者によると一部の音声モデルで可能"
          },
          {
            "項目": "料金",
            SayIt: "無料"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "SayItでできること",
        content: [
          "**SayItは口述した文章を入力欄に書き込み、言いよどみを取り除きます。** マウスを振るとフローティングボールが現れ、選択した文章を声で書き換えられます。",
          "ローカル音声モデルにはQwen3-ASR、Fun-ASR、SenseVoice、Cohere Transcribe 2があります。整形モデルのSayIt-Polishは3サイズです。",
          "音声や動画からSRT・VTT字幕を作り、二言語のライブ字幕を表示し、会議を文字起こしして要約します。",
          "プラグインでオンラインサービスやローカルモデルを追加できます。製品ページと説明は中国語と英語が中心で、日本語版は確認できませんでした。"
        ]
      },
      setup: {
        id: "setup",
        title: "SayItのセットアップ手順",
        content: "**インストールし、ローカルモデルを選んでホットキーを押します。**",
        numberedItems: [
          "[GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12)からインストーラーを入手し、公開されたチェックサムと照合します。",
          "Windowsは`.exe`を実行（求められたらWebView2を導入）。Macはアプリを「アプリケーション」に移します。",
          "初回起動のウィザードで、オフラインのローカルモデルを選びます。",
          "Macではアクセシビリティ、入力監視、マイクを許可し、画面収録は必要な場合のみ許可します。",
          "入力欄をクリックしてホットキーを押す（またはマウスを振る）と、話した内容が入力されます。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作に必要なハードウェア",
        content: "**READMEに記載の要件です。**",
        items: [
          "Windows 10 21H2以降（64ビット）またはApple SiliconのmacOS 15.5以降。",
          "メモリ：オンラインのみなら4 GB、推奨は16 GB。",
          "ローカル整形：VRAM 6 GB以上または統合メモリ16 GBを推奨。",
          "ストレージ：アプリ300 MB、ローカルモデル込みで2～6 GB。WindowsはVulkan、MacはMetal。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**音声認識も整形もローカルで実行できます。**",
        items: [
          "音声モデル：Qwen3-ASR、Fun-ASR-Nano、SenseVoice、Cohere Transcribe 2など。",
          "SayIt-Polish（Qwenベース）はREADMEによると1.7B（VRAM 4 GB以上）、4B（6 GB以上か16 GBのMac）、9B（8 GB以上）の3種類。",
          "モデルはアプリ内で取得し、その後はネットワークなしで動きます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**主な使い方です。**",
        items: [
          "**どこでも口述。** 入力欄に話すと整ったテキストになります。",
          "**声で書き換え。** 文を選び、「丁寧に」「英語に翻訳」と伝えます。",
          "**字幕。** 音声や動画を読み込み、調整してSRTやVTTで出力します。",
          "**会議。** 録音して文字起こしと要約を作ります。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**避けたいミスです。**",
        items: [
          "ローカルモデルのダウンロード完了前に口述すること。",
          "Macの権限不足。反応がない場合はアプリの環境ステータスを確認します。",
          "他のソフトと重なるホットキー。",
          "macOSではREADMEが「このまま開く」を案内しています。`xattr -cr /Applications/说吧！.app`は隔離属性を外すので、確認したファイルにだけ使ってください。",
          "未解決の報告があるため、長い口述は確認せずに送らないこと。"
        ]
      },
      details: {
        id: "details",
        title: "端末内に残るものと外に出るもの",
        content: [
          "**READMEによると、ローカルモデルならネットワークなしで動作します。**"
        ],
        columns: [
          "構成",
          "処理内容（開発者の説明）"
        ],
        rows: [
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
        items: [
          "画面コンテキストはオフにできます。オンラインモデルに切り替えると通知が表示されます。",
          "アプリ自体のアカウントや有料プランの記載はありません。",
          "会議の録音や画面の読み取りの前に、同意と社内規則を確認してください。本記事は法的助言ではありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayItと代替ツール",
        content: [
          "次の音声入力アプリもデスクトップ向けです。料金は各アプリの掲載内容に従います。"
        ],
        columns: [
          "アプリ",
          "選ぶ場面",
          "料金"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "SayItは無料ですか？",
            a: "はい。GPL-3.0のオープンソースです。オンラインサービスは別途課金されることがあります。"
          },
          {
            q: "Linuxで動きますか？",
            a: "配布はWindowsとApple Silicon Mac向けで、Linux用インストーラーは掲載されていません。"
          },
          {
            q: "macOSが警告するのはなぜですか？",
            a: "READMEによると、Apple Developer証明書の署名も公証もありません。配布元を信頼できるか判断し、チェックサムを確認してください。"
          },
          {
            q: "開発者は誰ですか？",
            a: "リポジトリとサイトはhenjiccの名で公開する開発者のものです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "1台のWindowsかApple Silicon Macで、オフライン口述、字幕、議事録をまかなえる有力な無料ツールです。Mac版の未公証を理解し、ローカル整形用の性能を確保し、長い口述は確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[SayIt製品ページ](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[変更履歴](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[ライセンスファイル](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[リリース2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[画面データに関する画面の文言](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[Issue 72：ユーザー報告](https://github.com/henjicc/say-it/issues/72)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカル音声・オーディオAI比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
          "[ローカルAIアプリディレクトリ](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt 评测：Windows 与 Mac 的免费离线语音输入",
    seoTitle: "SayIt 评测：Windows 与 Mac 的免费离线语音输入",
    intro: "SayIt（中文名“说吧!”）是一款开源桌面语音工具，支持听写、语音改写、字幕和会议转录。本文说明哪些功能在本机运行、哪些数据可能外发、安装前要确认什么，以及与同类应用的区别。",
    metaDescription: "SayIt（说吧！）是适用于 Windows 和 Apple 芯片 Mac 的免费 GPL-3.0 语音输入工具，用本地模型识别并润色文字。介绍配置要求、安装、数据流向和替代工具。",
    twitterDescription: "SayIt（说吧！）是适用于 Windows 和 Apple 芯片 Mac 的免费 GPL-3.0 语音输入工具，用本地模型识别并润色文字。介绍配置要求、安装、数据流向和替代工具。",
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
    leadAnswerBlock: "**SayIt（说吧！）是免费的 GPL-3.0 语音工具，用下载到本地的模型在 Windows 和 Apple 芯片 Mac 上把语音变成整理好的文字。** 在线服务为可选项，会接收你发送给它们的内容。",
    quickAnswerTop: {
      zh: {
        question: "SayIt 能离线使用吗？",
        answer: "可以。据 README，下载本地语音模型以及用于润色的 SayIt-Polish 模型后即可离线使用。在线服务为可选项。",
        bullets: [
          "GPL-3.0 免费开源。",
          "Windows 10/11（21H2 及以上）和 macOS 15.5 及以上的 Apple 芯片 Mac。",
          "2.2.12 版发布于 2026 年 12 月 21 日。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 SayIt 之前",
        anchor: "before-you-install"
      },
      {
        label: "获取 SayIt",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "SayIt 能做什么",
        anchor: "what-is"
      },
      {
        label: "SayIt 安装与设置步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见问题与错误",
        anchor: "common-mistakes"
      },
      {
        label: "哪些留在本机，哪些会外发",
        anchor: "details"
      },
      {
        label: "SayIt 与替代工具",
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
            text: "SayIt 用本地模型或你配置的在线服务，在任意软件里把语音变成文字。"
          },
          {
            type: "plain-terms",
            text: "按下按键说话，整理好的文字就出现在光标处。它还能从音视频生成字幕。"
          }
        ],
        items: [
          "亮点：识别与润色都在本地的语音输入，还支持字幕和会议记录。",
          "GPL-3.0 免费开源。",
          "有独立显卡或 16 GB 内存的 Mac 时本地润色更顺畅。",
          "使用云端模型时，屏幕上的文字可能被发送。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 SayIt 进行实际上手测试。本文依据开发者的公开页面和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 SayIt 之前",
        content: "**安装前请确认签名、数据去向和硬件。**",
        items: [
          "签名：[README](https://github.com/henjicc/say-it/blob/main/README.en.md)说明 Mac 安装包仅做临时（ad-hoc）签名，未公证，首次打开时 macOS 会提示。",
          "数据：[产品页](https://henjicc.com/t/sayit/)称本地模式不上传任何内容，API 密钥只存本地并直接发给所选服务商。该页面和仓库中未找到单独的隐私政策。",
          "已知问题：一条[用户反馈](https://github.com/henjicc/say-it/issues/72)（2026 年 12 月，未关闭）称口述内容未完成就被发送。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 SayIt",
        content: [
          "**从产品页面或 GitHub Releases 下载安装包。** 当前版本提供 Windows x64 安装程序、macOS arm64 DMG 和校验和文件。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "SayIt 免费。用你自己的密钥连接的在线服务商会直接收费。核对日期为 2026 年 12 月 25 日。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "SayIt"
        ],
        rows: [
          {
            "属性": "版本",
            SayIt: "2.2.12（2026 年 12 月 21 日）"
          },
          {
            "属性": "许可证",
            SayIt: "GPL-3.0"
          },
          {
            "属性": "平台",
            SayIt: "Windows 10/11（64 位）；Apple 芯片上的 macOS 15.5 及以上"
          },
          {
            "属性": "运行方式",
            SayIt: "本地模型或在线服务商"
          },
          {
            "属性": "实时转写",
            SayIt: "支持（实时双语字幕）"
          },
          {
            "属性": "仅用 CPU 运行",
            SayIt: "开发者称部分语音模型可以"
          },
          {
            "属性": "价格",
            SayIt: "免费"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "SayIt 能做什么",
        content: [
          "**SayIt 把听写内容输入到当前输入框，并去掉口头语。** 晃动鼠标可呼出悬浮球，选中的文字可以用语音改写。",
          "本地语音模型包括 Qwen3-ASR、Fun-ASR、SenseVoice 和 Cohere Transcribe 2。润色模型 SayIt-Polish 有三种大小。",
          "它还能从音视频生成 SRT 或 VTT 字幕，显示实时双语字幕，并转录会议、生成纪要。",
          "插件可添加在线服务和本地模型；README 称插件在带签名校验的沙箱中运行。"
        ]
      },
      setup: {
        id: "setup",
        title: "SayIt 安装与设置步骤",
        content: "**安装后选择本地模型，按下快捷键。**",
        numberedItems: [
          "从 [GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12) 下载对应系统的安装包，并与公布的校验值比对。",
          "Windows 运行 `.exe`（按提示安装 WebView2）；Mac 把应用拖入“应用程序”。",
          "首次启动按向导选择本地离线模型。",
          "Mac 上授予辅助功能、输入监控和麦克风权限；屏幕录制仅在需要时授予。",
          "点击输入框，按快捷键（或晃动鼠标）后开口说话。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**README 列出的要求如下。**",
        items: [
          "Windows 10 21H2+（64 位）或 Apple 芯片上的 macOS 15.5+。",
          "内存：仅在线模式 4 GB，建议 16 GB。",
          "本地润色：建议 6 GB+ 独立显存或 16 GB 统一内存。",
          "存储：应用 300 MB，含本地模型 2～6 GB。Windows 用 Vulkan，Mac 用 Metal。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**识别和润色都可以在本地完成。**",
        items: [
          "语音模型包括 Qwen3-ASR、Fun-ASR-Nano、SenseVoice 和 Cohere Transcribe 2 等。",
          "SayIt-Polish（基于通义千问）分为 1.7B（4 GB+ 显存）、4B（6 GB+ 显存或 16 GB Mac）和 9B（8 GB+ 显存），据 README。",
          "模型在应用内下载，之后无需联网。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**常见用法：**",
        items: [
          "**随处听写。** 对当前输入框说话即可得到整理好的文字。",
          "**语音改写。** 选中文字，说“改得正式一点”或“翻译成英文”。",
          "**字幕。** 导入音视频，校对时间轴后导出 SRT 或 VTT。",
          "**会议。** 录音、转写并生成纪要。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        content: "**应避免的错误：**",
        items: [
          "本地模型未下载完就开始听写。",
          "Mac 权限缺失：没有反应时查看应用内的环境状态。",
          "快捷键与其他软件冲突。",
          "macOS 上 README 建议使用“仍要打开”；`xattr -cr /Applications/说吧！.app` 会移除隔离属性，仅用于已核对过的文件。",
          "鉴于未关闭的反馈，长段口述不要不经检查就发送。"
        ]
      },
      details: {
        id: "details",
        title: "哪些留在本机，哪些会外发",
        content: [
          "**据 README，使用本地模型时无需联网即可运行。**"
        ],
        columns: [
          "配置方式",
          "处理方式（开发者说明）"
        ],
        rows: [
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
        items: [
          "屏幕上下文可以关闭；切换到在线模型时应用会弹出提示。",
          "应用本身没有提到账户或付费方案。",
          "录制会议或读取屏幕文字前，请确认取得同意并符合单位规定；本文不构成法律建议。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt 与替代工具",
        content: [
          "这些语音输入应用同样用于桌面端，价格以各自页面为准。"
        ],
        columns: [
          "应用",
          "适合的情况",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "SayIt 免费吗？",
            a: "是的，GPL-3.0 开源。在线服务可能另行收费。"
          },
          {
            q: "支持 Linux 吗？",
            a: "发布版本覆盖 Windows 和 Apple 芯片 Mac，未列出 Linux 安装包。"
          },
          {
            q: "macOS 为什么警告？",
            a: "README 称安装包没有 Apple Developer 证书签名和公证。请自行判断是否信任来源，并核对校验值。"
          },
          {
            q: "开发者是谁？",
            a: "仓库和网站属于以 henjicc 名义发布的开发者。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果想在一台 Windows 或 Apple 芯片 Mac 上离线听写、做字幕和会议记录，SayIt 是很好的免费选择。请接受 Mac 版未公证的事实，为本地润色准备硬件，并检查长段口述。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[SayIt 产品页面](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.md)",
          "[更新日志](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[许可证文件](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[2.2.12 版本](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[关于屏幕数据的界面文字](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[问题 72：用户反馈](https://github.com/henjicc/say-it/issues/72)"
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
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "مراجعة SayIt: إدخال صوتي مجاني دون إنترنت",
    seoTitle: "مراجعة SayIt: إدخال صوتي مجاني دون إنترنت",
    intro: "SayIt، واسمه بالصينية 说吧!، أداة صوتية مفتوحة المصدر للحاسوب: إملاء وإعادة صياغة بالصوت وترجمات مرئية وتفريغ اجتماعات. تبيّن هذه المراجعة ما يعمل على جهازك، وما قد يغادره، وما ينبغي فحصه قبل التثبيت، ومقارنته بغيره.",
    metaDescription: "SayIt: إدخال صوتي مجاني بترخيص GPL-3.0 لويندوز وأجهزة Mac بشريحة Apple بنماذج محلية. المتطلبات والإعداد وتدفق البيانات والبدائل.",
    twitterDescription: "SayIt: إدخال صوتي مجاني بترخيص GPL-3.0 لويندوز وأجهزة Mac بشريحة Apple بنماذج محلية. المتطلبات والإعداد وتدفق البيانات والبدائل.",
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
    leadAnswerBlock: "**SayIt أداة صوت مجانية بترخيص GPL-3.0 تحوّل الكلام إلى نص منقّح على ويندوز وأجهزة Mac بشريحة Apple باستخدام نماذج محلية تُنزَّل.** الخدمات السحابية اختيارية وتستقبل ما ترسله إليها.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل SayIt دون إنترنت؟",
        answer: "نعم وفق README، بعد تنزيل نموذج صوتي محلي ونموذج SayIt-Polish للتنقيح. الخدمات السحابية اختيارية.",
        bullets: [
          "مجاني ومفتوح المصدر بترخيص GPL-3.0.",
          "Windows 10/11 ‏(21H2+) وأجهزة Mac بشريحة Apple مع macOS 15.5 أو أحدث.",
          "الإصدار 2.2.12 بتاريخ 21 ديسمبر 2026."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت SayIt",
        anchor: "before-you-install"
      },
      {
        label: "الحصول على SayIt",
        anchor: "get-it"
      },
      {
        label: "لمحة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله SayIt",
        anchor: "what-is"
      },
      {
        label: "خطوات إعداد SayIt",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "ما يبقى محليًا وما لا يبقى",
        anchor: "details"
      },
      {
        label: "SayIt مقارنةً بالبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الحكم النهائي",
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
            text: "يحوّل SayIt الكلام إلى نص في أي تطبيق بنماذج محلية أو خدمات عبر الإنترنت تضبطها بنفسك."
          },
          {
            type: "plain-terms",
            text: "تضغط مفتاحًا وتتحدث فيظهر نص مرتّب حيث تكتب. ويصنع ترجمات مرئية من الصوت أو الفيديو."
          }
        ],
        items: [
          "الميزة البارزة: تعرّف وتنقيح محليان في تطبيق إملاء واحد، مع ترجمات ومحاضر اجتماعات.",
          "مجاني ومفتوح المصدر بترخيص GPL-3.0.",
          "التنقيح المحلي أسهل مع بطاقة رسوميات أو Mac بسعة 16 GB.",
          "قد يُرسل نص الشاشة إلى نموذج سحابي إن استخدمت واحدًا."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يجرّب PromptQuorum SayIt عمليًا. تستند هذه المراجعة إلى صفحات المطوّر ومستودعه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت SayIt",
        content: "**تحقق من التوقيع ومسار البيانات والعتاد قبل التثبيت.**",
        items: [
          "التوقيع: يذكر [README](https://github.com/henjicc/say-it/blob/main/README.en.md) أن مثبّت Mac موقَّع توقيعًا مؤقتًا (ad-hoc) وغير موثَّق، فيحذّر macOS عند أول تشغيل.",
          "البيانات: تقول [صفحة المنتج](https://henjicc.com/t/sayit/) إن الوضع المحلي لا يرفع شيئًا، وإن مفاتيح API تُحفظ محليًا وتُرسل مباشرة إلى المزوّد المختار. لم توجد سياسة خصوصية منفصلة هناك ولا في المستودع.",
          "مشكلة معروفة: يصف [بلاغ مستخدم](https://github.com/henjicc/say-it/issues/72) (ديسمبر 2026، مفتوح) إرسال النص المُملى قبل اكتماله."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على SayIt",
        content: [
          "**نزّل المثبّت من صفحة المنتج أو من GitHub Releases.** يتضمن الإصدار الحالي مثبّت Windows x64 وملف DMG لنظام macOS arm64 وملف تحقق."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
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
        note: "SayIt مجاني. أما المزودون عبر الإنترنت الذين تربطهم بمفتاحك فيحاسبونك مباشرة. روجعت في 25 ديسمبر 2026."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "لمحة سريعة",
        columns: [
          "الخاصية",
          "SayIt"
        ],
        rows: [
          {
            "الخاصية": "الإصدار",
            SayIt: "2.2.12، 21 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            SayIt: "GPL-3.0"
          },
          {
            "الخاصية": "المنصة",
            SayIt: "Windows 10/11 (64 بت)، وmacOS 15.5 فأحدث على Apple Silicon"
          },
          {
            "الخاصية": "مكان التشغيل",
            SayIt: "نماذج محلية أو مزودون عبر الإنترنت"
          },
          {
            "الخاصية": "النسخ الفوري",
            SayIt: "نعم، ترجمة مباشرة بلغتين"
          },
          {
            "الخاصية": "التشغيل على المعالج فقط",
            SayIt: "نعم لبعض نماذج الصوت بحسب المطوّر"
          },
          {
            "الخاصية": "السعر",
            SayIt: "مجاني"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "ما الذي يفعله SayIt",
        content: [
          "**يكتب SayIt ما تمليه في الحقل النشط ويزيل كلمات الحشو.** وتظهر كرة عائمة عند هز الفأرة، ويمكن إعادة صياغة النص المحدد بالصوت.",
          "تشمل نماذج الصوت المحلية Qwen3-ASR وFun-ASR وSenseVoice وCohere Transcribe 2، وتأتي نماذج التنقيح SayIt-Polish بثلاثة أحجام.",
          "وينشئ أيضًا ملفات ترجمة SRT أو VTT من الصوت والفيديو، ويعرض ترجمة مباشرة بلغتين، ويفرّغ الاجتماعات مع ملخص.",
          "تضيف الإضافات خدمات عبر الإنترنت ونماذج محلية، وبحسب README تعمل داخل بيئة معزولة مع التحقق من التوقيع."
        ]
      },
      setup: {
        id: "setup",
        title: "خطوات إعداد SayIt",
        content: "**ثبّت التطبيق واختر نموذجًا محليًا واضغط الاختصار.**",
        numberedItems: [
          "نزّل المثبّت من [GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12) وقارنه بالمجموع الاختباري المنشور.",
          "في Windows شغّل ملف `.exe` (وثبّت WebView2 إن طُلب). في Mac اسحب التطبيق إلى التطبيقات.",
          "عند أول تشغيل اتبع المعالج واختر نماذج محلية دون اتصال.",
          "في Mac امنح إمكانية الوصول ومراقبة الإدخال والميكروفون، وتسجيل الشاشة عند الحاجة فقط.",
          "انقر في حقل واضغط الاختصار (أو هزّ الفأرة) وتكلّم."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**يذكر README هذه المتطلبات.**",
        items: [
          "Windows 10 21H2+ ‏(64 بت) أو macOS 15.5+ بشريحة Apple.",
          "الذاكرة: 4 GB في الوضع السحابي فقط، ويوصى بـ16 GB.",
          "التنقيح المحلي: يوصى بـ6 GB+ من ذاكرة الفيديو أو 16 GB موحدة.",
          "التخزين: 300 MB للتطبيق و2–6 GB مع النماذج. ‏Vulkan في Windows وMetal في Mac."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**يمكن تشغيل التعرّف والتنقيح محليًا.**",
        items: [
          "نماذج الصوت تشمل Qwen3-ASR وFun-ASR-Nano وSenseVoice وCohere Transcribe 2 وغيرها.",
          "SayIt-Polish (المبني على Qwen) بأحجام 1.7B ‏(4 GB+ ذاكرة فيديو) و4B ‏(6 GB+ أو Mac بـ16 GB) و9B ‏(8 GB+) وفق README.",
          "تُنزَّل النماذج داخل التطبيق وتعمل بعدها دون شبكة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**استخدامات شائعة:**",
        items: [
          "**الإملاء في أي مكان.** تكلّم في الحقل النشط واحصل على نص مرتب.",
          "**إعادة الصياغة بالصوت.** حدّد النص واطلب نبرة أكثر رسمية أو ترجمته إلى الإنجليزية.",
          "**الترجمات.** استورد صوتًا أو فيديو وعدّل التوقيت وصدّر SRT أو VTT.",
          "**الاجتماعات.** سجّل وفرّغ ولخّص."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**أخطاء تجنّبها:**",
        items: [
          "الإملاء قبل اكتمال تنزيل النموذج المحلي.",
          "نقص أذونات Mac: راجع حالة البيئة في التطبيق إن لم يحدث شيء.",
          "اختصار يستخدمه برنامج آخر.",
          "في macOS يقترح README خيار «الفتح على أي حال»؛ والأمر `xattr -cr /Applications/说吧！.app` يزيل علامة الحجر، فلا تستخدمه إلا لملف تحققت منه.",
          "إرسال إملاء طويل دون مراجعته بالنظر إلى البلاغ المفتوح."
        ]
      },
      details: {
        id: "details",
        title: "ما يبقى محليًا وما لا يبقى",
        content: [
          "**مع النماذج المحلية يقول README إن التطبيق يعمل دون اتصال بالشبكة.**"
        ],
        columns: [
          "الإعداد",
          "ما يحدث (بحسب المطوّر)"
        ],
        rows: [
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
        items: [
          "يمكن إيقاف سياق الشاشة، ويعرض التطبيق تنبيهًا عند الانتقال إلى نموذج عبر الإنترنت.",
          "لا يُذكر حساب أو خطة مدفوعة للتطبيق نفسه.",
          "تحقّق من الموافقة وقواعد جهة العمل قبل تسجيل الاجتماعات أو قراءة الشاشة، وهذه ليست مشورة قانونية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt مقارنةً بالبدائل",
        content: [
          "تعمل تطبيقات الإملاء هذه أيضًا على الحاسوب، والأسعار وفق ما تنشره كل منها."
        ],
        columns: [
          "التطبيق",
          "اختره عندما",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل SayIt مجاني؟",
            a: "نعم، مفتوح المصدر بترخيص GPL-3.0. وقد تتقاضى الخدمات السحابية رسومًا."
          },
          {
            q: "هل يعمل على Linux؟",
            a: "الإصدارات لـ Windows وأجهزة Mac بشريحة Apple، ولا يُذكر مثبّت لـ Linux."
          },
          {
            q: "لماذا يحذّر macOS؟",
            a: "يذكر README أن المثبّت غير موقَّع بشهادة Apple Developer وغير موثَّق. قرّر إن كنت تثق بالمصدر وتحقق من المجموع الاختباري."
          },
          {
            q: "من يطوّر SayIt؟",
            a: "المستودع والموقع للمطوّر الذي ينشر باسم henjicc."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم النهائي",
        content: "SayIt خيار مجاني قوي للإملاء دون اتصال والترجمات ومحاضر الاجتماعات على حاسوب Windows أو Mac بشريحة Apple. ضع في حسابك أن نسخة Mac غير موثَّقة، وجهّز عتادًا للتنقيح المحلي وراجع الإملاء الطويل."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة منتج SayIt](https://henjicc.com/t/sayit/)",
          "[ملف README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[سجل التغييرات](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[ملف الرخصة](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[الإصدار 2.2.12](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[نصوص الواجهة بشأن بيانات الشاشة](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[المشكلة 72: بلاغ مستخدم](https://github.com/henjicc/say-it/issues/72)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة أدوات الذكاء الاصطناعي الصوتية المحلية](/ar/power-local-llm/local-llm-voice-audio-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    theme: "Voice, Speech & Multimodal",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "SayIt 리뷰: Windows·Mac 무료 오프라인 음성 입력",
    seoTitle: "SayIt 리뷰: Windows·Mac 무료 오프라인 음성 입력",
    intro: "SayIt(중국어 이름 说吧!)는 받아쓰기, 음성 고쳐쓰기, 자막, 회의 전사를 지원하는 오픈소스 데스크톱 음성 도구입니다. 내 컴퓨터에서 실행되는 범위, 외부로 나갈 수 있는 데이터, 설치 전 확인할 점, 다른 앱과의 차이를 정리합니다.",
    metaDescription: "SayIt은 Windows와 Apple Silicon Mac용 무료 GPL-3.0 음성 입력으로 로컬 모델을 씁니다. 요구 사항, 설치, 데이터 흐름, 대안 도구를 정리했습니다.",
    twitterDescription: "SayIt은 Windows와 Apple Silicon Mac용 무료 GPL-3.0 음성 입력으로 로컬 모델을 씁니다. 요구 사항, 설치, 데이터 흐름, 대안 도구를 정리했습니다.",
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
    leadAnswerBlock: "**SayIt은 내려받은 로컬 모델로 Windows와 Apple Silicon Mac에서 음성을 다듬어진 글로 바꾸는 무료 GPL-3.0 음성 도구입니다.** 온라인 서비스는 선택 사항이며 보낸 내용을 받습니다.",
    quickAnswerTop: {
      ko: {
        question: "SayIt은 오프라인에서 작동합니까?",
        answer: "그렇습니다. README에 따르면 로컬 음성 모델과, 글 다듬기용 SayIt-Polish 모델을 내려받으면 됩니다. 온라인 서비스는 선택입니다.",
        bullets: [
          "GPL-3.0 무료 오픈 소스입니다.",
          "Windows 10/11(21H2 이상)과 macOS 15.5 이상의 Apple Silicon Mac.",
          "2.2.12 버전은 2026년 12월 21일자입니다."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "SayIt 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "SayIt 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "SayIt의 기능",
        anchor: "what-is"
      },
      {
        label: "SayIt 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "로컬에 남는 것과 나가는 것",
        anchor: "details"
      },
      {
        label: "SayIt와 대안 비교",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "SayIt는 로컬 모델이나 직접 설정한 온라인 서비스로 어느 앱에서든 말을 글로 바꿉니다."
          },
          {
            type: "plain-terms",
            text: "키를 누르고 말하면 정리된 글이 입력 위치에 나타납니다. 음성이나 영상에서 자막도 만듭니다."
          }
        ],
        items: [
          "특징: 인식과 다듬기를 모두 로컬에서 하는 받아쓰기이며 자막과 회의록도 지원합니다.",
          "GPL-3.0 무료 오픈 소스.",
          "그래픽 카드나 16 GB Mac이면 로컬 다듬기가 더 수월합니다.",
          "클라우드 모델을 쓰면 화면의 텍스트가 전송될 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 SayIt 앱을 직접 사용해 검증하지 않았습니다. 이 리뷰는 개발사의 공개 페이지와 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SayIt 설치 전에",
        content: "**설치 전에 서명, 데이터 경로, 하드웨어를 확인하십시오.**",
        items: [
          "서명: [README](https://github.com/henjicc/say-it/blob/main/README.en.md)에 따르면 Mac 설치 파일은 임시(ad-hoc) 서명만 되어 있고 공증되지 않아 첫 실행 때 macOS가 경고합니다.",
          "데이터: [제품 페이지](https://henjicc.com/t/sayit/)는 로컬 모드에서 아무것도 업로드하지 않으며 API 키는 로컬에 저장되어 선택한 제공자에게 직접 전송된다고 합니다. 별도의 개인정보 처리방침은 그곳과 저장소에서 찾지 못했습니다.",
          "알려진 문제: [사용자 제보](https://github.com/henjicc/say-it/issues/72)(2026년 12월, 미해결)에 따르면 받아쓴 글이 끝나기 전에 전송된 사례가 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "SayIt 받기",
        content: [
          "**제품 페이지나 GitHub Releases에서 설치 파일을 받습니다.** 현재 버전에는 Windows x64 설치 프로그램, macOS arm64 DMG, 체크섬 파일이 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "SayIt는 무료입니다. 본인 키로 연결한 온라인 업체의 요금은 직접 부담합니다. 2026년 12월 25일 확인."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "속성",
          "SayIt"
        ],
        rows: [
          {
            "속성": "버전",
            SayIt: "2.2.12, 2026년 12월 21일"
          },
          {
            "속성": "라이선스",
            SayIt: "GPL-3.0"
          },
          {
            "속성": "플랫폼",
            SayIt: "Windows 10/11(64비트), Apple Silicon의 macOS 15.5 이상"
          },
          {
            "속성": "실행 위치",
            SayIt: "로컬 모델 또는 온라인 업체"
          },
          {
            "속성": "실시간 받아쓰기",
            SayIt: "지원(실시간 이중 언어 자막)"
          },
          {
            "속성": "CPU 전용 사용",
            SayIt: "개발자에 따르면 일부 음성 모델은 가능"
          },
          {
            "속성": "가격",
            SayIt: "무료"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "SayIt의 기능",
        content: [
          "**SayIt는 받아쓴 글을 활성 입력란에 넣고 군말을 지웁니다.** 마우스를 흔들면 떠 있는 버튼이 나타나고, 선택한 글을 음성으로 고칠 수 있습니다.",
          "로컬 음성 모델에는 Qwen3-ASR, Fun-ASR, SenseVoice, Cohere Transcribe 2가 있습니다. 다듬기 모델 SayIt-Polish는 세 가지 크기입니다.",
          "음성과 영상에서 SRT나 VTT 자막을 만들고, 실시간 이중 언어 자막을 표시하며, 회의를 전사해 요약합니다.",
          "플러그인으로 온라인 서비스와 로컬 모델을 추가합니다. 제품 페이지와 문서는 중국어와 영어 중심이며 한국어판은 확인되지 않았습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "SayIt 설정 방법",
        content: "**설치하고 로컬 모델을 고른 뒤 단축키를 누릅니다.**",
        numberedItems: [
          "[GitHub Releases](https://github.com/henjicc/say-it/releases/tag/v2.2.12)에서 설치 파일을 받고 게시된 체크섬과 대조합니다.",
          "Windows는 `.exe`를 실행(요청 시 WebView2 설치)하고, Mac은 앱을 응용 프로그램으로 옮깁니다.",
          "첫 실행 마법사에서 오프라인 로컬 모델을 선택합니다.",
          "Mac에서는 손쉬운 사용, 입력 모니터링, 마이크 권한을 허용하고 화면 기록은 필요할 때만 허용합니다.",
          "입력란을 클릭하고 단축키를 누르거나 마우스를 흔든 뒤 말합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**README에 나온 요구 사항입니다.**",
        items: [
          "Windows 10 21H2 이상(64비트) 또는 Apple Silicon의 macOS 15.5 이상.",
          "메모리: 온라인 전용은 4 GB, 권장 16 GB.",
          "로컬 다듬기: 전용 VRAM 6 GB 이상 또는 통합 메모리 16 GB 권장.",
          "저장 공간: 앱 300 MB, 로컬 모델 포함 2~6 GB. Windows는 Vulkan, Mac은 Metal."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**인식과 다듬기 모두 로컬에서 실행할 수 있습니다.**",
        items: [
          "음성 모델에는 Qwen3-ASR, Fun-ASR-Nano, SenseVoice, Cohere Transcribe 2 등이 있습니다.",
          "SayIt-Polish(Qwen 기반)는 README에 따르면 1.7B(VRAM 4 GB 이상), 4B(6 GB 이상 또는 16 GB Mac), 9B(8 GB 이상)입니다.",
          "모델은 앱 안에서 내려받으며 이후 네트워크 없이 작동합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: "**주요 사용법:**",
        items: [
          "**어디서나 받아쓰기.** 활성 입력란에 말하면 정리된 글이 됩니다.",
          "**음성으로 고쳐 쓰기.** 글을 선택하고 “더 격식 있게” 또는 “영어로 번역”이라고 말합니다.",
          "**자막.** 오디오나 영상을 가져와 시간을 맞추고 SRT나 VTT로 내보냅니다.",
          "**회의.** 녹음, 전사, 요약을 만듭니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**피해야 할 실수:**",
        items: [
          "로컬 모델 다운로드가 끝나기 전에 받아쓰는 것.",
          "Mac 권한 누락: 반응이 없으면 앱의 환경 상태를 확인하십시오.",
          "다른 프로그램이 쓰는 단축키.",
          "macOS에서는 README가 ‘그래도 열기’를 안내합니다. `xattr -cr /Applications/说吧！.app`는 격리 속성을 제거하므로 확인한 파일에만 쓰십시오.",
          "미해결 제보가 있으므로 긴 받아쓰기는 확인 후 보내십시오."
        ]
      },
      details: {
        id: "details",
        title: "로컬에 남는 것과 나가는 것",
        content: [
          "**README에 따르면 로컬 모델에서는 네트워크 없이 작동합니다.**"
        ],
        columns: [
          "구성",
          "처리 방식(개발자 설명)"
        ],
        rows: [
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
        items: [
          "화면 맥락은 끌 수 있으며, 온라인 모델로 바꾸면 안내가 표시됩니다.",
          "앱 자체의 계정이나 유료 요금제는 설명되어 있지 않습니다.",
          "회의를 녹음하거나 화면 글자를 읽기 전에 동의와 회사 규정을 확인하십시오. 법률 자문이 아닙니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "SayIt와 대안 비교",
        content: [
          "아래 받아쓰기 앱도 데스크톱용이며 가격은 각 앱의 안내를 따릅니다."
        ],
        columns: [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "SayIt은 무료입니까?",
            a: "그렇습니다. GPL-3.0 오픈 소스입니다. 온라인 서비스는 별도 요금이 있을 수 있습니다."
          },
          {
            q: "Linux에서 됩니까?",
            a: "배포판은 Windows와 Apple Silicon Mac용이며 Linux 설치 파일은 목록에 없습니다."
          },
          {
            q: "macOS는 왜 경고합니까?",
            a: "README에 따르면 Apple Developer 인증서 서명과 공증이 없습니다. 출처를 신뢰할지 판단하고 체크섬을 확인하십시오."
          },
          {
            q: "누가 만듭니까?",
            a: "저장소와 웹사이트는 henjicc라는 이름으로 배포하는 개발자의 것입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Windows PC나 Apple Silicon Mac 한 대에서 오프라인 받아쓰기, 자막, 회의록이 필요하다면 SayIt은 강력한 무료 선택입니다. Mac 버전이 미공증임을 감안하고 로컬 다듬기용 하드웨어를 준비하며 긴 받아쓰기는 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[SayIt 제품 페이지](https://henjicc.com/t/sayit/)",
          "[README](https://github.com/henjicc/say-it/blob/main/README.en.md)",
          "[변경 기록](https://github.com/henjicc/say-it/blob/main/CHANGELOG.md)",
          "[라이선스 파일](https://github.com/henjicc/say-it/blob/main/LICENSE)",
          "[2.2.12 릴리스](https://github.com/henjicc/say-it/releases/tag/v2.2.12)",
          "[화면 데이터 관련 화면 문구](https://github.com/henjicc/say-it/blob/main/ui/src/i18n/locales/en/models.ts)",
          "[이슈 72: 사용자 보고](https://github.com/henjicc/say-it/issues/72)"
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
