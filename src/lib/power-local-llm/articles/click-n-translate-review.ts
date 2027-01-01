// Click'n'Translate Review: Screen Translator With Offline Mode
// Slug: click-n-translate-review
// Companion to: lunatranslator-review, stranslate-review, argos-translate-review, gamestringer-review
// Sources (all read 2026-12-25, no hands-on testing): translate.clickn.dev (/en/ and /en/how-it-works/), the jabrailkhalil/clickntranslate README,
// release page v1.8.3 (2026-12-01, asset list), docs/PRIVACY.md (effective 2026-10-24), clickn.dev/en/privacy (website analytics only).
// Free everywhere, no prices: non-EN blocks carry no currency figures. No HQ country stated anywhere (policy names "Jabrail Digital", no address).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://translate.clickn.dev/",
    nugget: {
      angle: "live dialogue translation",
      fact: "Per the README, dynamic mode lets you select a dialogue box once and the translation updates as each new line appears.",
      sourceUrl: "https://github.com/jabrailkhalil/clickntranslate",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translate Review: Live Game Dialogue Translation",
    seoTitle: "Click'n'Translate Review: Live Game Dialogue Translation",
    intro: "Click'n'Translate is a free screen translator and OCR tool for Windows, macOS, Linux and Android, published under GPL-3.0. Version 1.8.3 was released on 1 December 2026.",
    metaDescription: "Select a dialogue box once and the translation follows each new line, per the maker. Free GPL-3.0 screen translator: setup, offline models, privacy.",
    twitterDescription: "Select a dialogue box once and the translation follows each new line, per the maker. Free GPL-3.0 screen translator: setup, offline models, privacy.",
    audience: "People who want to translate game dialogue, images and app text on screen, online or offline.",
    readTime: "7 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Click'n'Translate review",
    targetKeywords: [
      "click'n'translate review",
      "click n translate",
      "screen translator for games",
      "offline screen translation",
      "ocr translate games windows",
      "click n translate download"
    ],
    leadAnswerBlock: "**Click’n’Translate’s standout is dynamic translation: you mark a dialogue box once and the translation updates as new lines appear, per the maker.** It is a free, GPL-3.0 screen translator and OCR tool for Windows, macOS, Linux and Android (version 1.8.3, released 1 December 2026); translation runs online with Google and other services, or offline after a model download.",
    quickAnswerTop: {
      en: {
        question: "Can Click'n'Translate translate without sending text online?",
        answer: "Yes, per its maker, once you download recognition languages and an offline model: Argos Translate or Hy-MT on desktop, ML Kit on Android. Out of the box, Google Translate works without a key, and online engines receive the text you translate.",
        bullets: [
          "Dynamic translation follows changing dialogue in a game.",
          "Runs on Windows 10/11 (x64), macOS 13.4 or newer, Linux (x86_64) and Android 8.0 or newer (ARM64).",
          "Free, with no account and no ads, per the product page.",
          "OCR runs on your device."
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
        label: "Before You Install Click'n'Translate",
        anchor: "before-you-install"
      },
      {
        label: "What Is Click'n'Translate?",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Click'n'Translate",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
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
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "Click'n'Translate is a free, open-source app that reads text from your screen and translates it, online or with downloaded offline models."
          },
          {
            type: "plain-terms",
            text: "You draw a box around text in a game, image or app, or press a shortcut for the whole screen, and a translation appears; whether the text leaves your device depends on the engine you pick."
          }
        ],
        items: [
          "Last update: version 1.8.3 was released on 1 December 2026.",
          "Standout: dynamic translation that follows changing dialogue.",
          "License: GPL-3.0; the product page states no account, no ads and a free download.",
          "Offline: Argos Translate and Hy-MT on desktop, ML Kit on Android, after a model download."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Click'n'Translate. This review reflects the maker's pages and repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Click'n'Translate",
        content: "**Check two settings before translating anything private: the translation engine and, for API connections, image input.**",
        items: [
          "Online engines (Google Translate, MyMemory, Lingva, LibreTranslate or your own API) receive the text you translate; with image input on a vision API, the selected image is sent too.",
          "Signing: the [setup guide](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md) says Windows and Mac builds use a self-signed certificate and the Mac app is not notarized by Apple, so SmartScreen, Defender or Gatekeeper may warn. A matching SHA-256 value checks the file, not antivirus approval.",
          "Antivirus: a user report, [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5), shows VirusTotal alerts on the portable build; the maintainer calls them generic detections and says samples are being sent to vendors for review. Keep antivirus protection on.",
          "Game capture: the product materials say accuracy depends on font and image quality, and capture restrictions can block access; borderless or windowed mode may be needed."
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "What Is Click'n'Translate?",
        content: [
          "**Click'n'Translate is a desktop and Android app that translates text on your screen, in images and in selected text.** The product page describes it as a screen translator and OCR tool for games and apps; the privacy policy names Jabrail Digital as publisher, and the code lives at [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "You draw a box around on-screen text, copy text from an image, translate selected text in a separate window, follow changing dialogue with dynamic translation, or translate TXT, Markdown, DOCX, PDF, HTML and RTF files. Per the page, recognition runs locally, and translation is online or offline depending on the engine."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Click'n'Translate is a free download for Windows, macOS, Linux and Android from the project's GitHub release page, linked from the product page.**"
        ],
        columns: [
          "System",
          "Download"
        ],
        rows: [
          {
            System: "Windows 10/11 (x64)",
            Download: "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            System: "Mac, Apple Silicon (macOS 13.4+)",
            Download: "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            System: "Mac, Intel (macOS 13.4+)",
            Download: "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            System: "Linux (x86_64)",
            Download: "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            System: "Android 8.0+ (ARM64)",
            Download: "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            System: "Website",
            Download: "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            System: "Privacy policy",
            Download: "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            System: "Source code",
            Download: "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "Version 1.8.3, published on 1 December 2026. Portable ZIP and tar.gz builds and SHA-256 checksum files are on the same release page; Microsoft Store editions update through the Store."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Click'n'Translate",
        content: "**Setup follows the project’s guide: install, approve the first launch if needed, then pick your engine.**",
        numberedItems: [
          "**Download** the build for your system from [GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) and compare the SHA-256 value if you want to check the file.",
          "**Install or extract.** On Windows run the installer or extract the whole Portable ZIP; Python is included. On a Mac drag the app into Applications and launch that copy.",
          "**Allow the first launch** if your system blocks it, following the [setup guide](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md). On a Mac also enable Screen Recording, and Accessibility for selected-text actions.",
          "**Choose the engine** under Language packages, API: Google works without a key; download Argos Translate or Hy-MT models for offline use.",
          "**Try it** with the shortcut for an area, for example `Ctrl+Alt+T` on Windows or `Command+Option+T` on a Mac."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**A supported system and, for offline use, model downloads.**"
        ],
        columns: [
          "Item",
          "Requirement"
        ],
        rows: [
          {
            Item: "Windows",
            Requirement: "Windows 10 or 11, x64; portable ZIP includes Python"
          },
          {
            Item: "macOS",
            Requirement: "13.4 or newer, Apple Silicon or Intel; Screen Recording and Accessibility permissions"
          },
          {
            Item: "Linux",
            Requirement: "x86_64; AppImage must be made executable"
          },
          {
            Item: "Android",
            Requirement: "8.0 or newer, ARM64; overlay and screen-capture permission"
          },
          {
            Item: "Offline models",
            Requirement: "Argos Translate or Hy-MT, downloaded first; sizes not stated"
          },
          {
            Item: "CPU, RAM, disk",
            Requirement: "Not stated for the desktop builds"
          }
        ],
        note: "No CPU, RAM or disk figure is stated for the desktop builds."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Offline translation uses downloadable models, and OCR runs on your device.**",
        items: [
          "Desktop: Argos Translate and Hy-MT translate on the computer after their packages are downloaded.",
          "Android: choose ML Kit, set an explicit source language and download the language models before going offline ([Android guide](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)).",
          "API connections include compatible custom endpoints; where your text goes then depends on the server you enter.",
          "The documentation gives no model sizes or CPU, RAM or disk requirements for desktop."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical tasks from the README:**",
        items: [
          "**Game dialogue.** Press `Ctrl+Alt+G`, select the dialogue box once and read the translation as new lines appear.",
          "**Copy text from an image.** Press `Ctrl+Alt+C`, draw a box and paste the recognised text elsewhere.",
          "**Translate selected text.** Press `Ctrl+Alt+Q` to translate a chat message in a separate window.",
          "**Documents.** Translate TXT, Markdown, DOCX, PDF, HTML and RTF files."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**These points come from the project’s guides and open user reports.**",
        items: [
          "Linux: make the AppImage executable with `chmod +x`, or use the tar.gz if FUSE is unavailable; global shortcuts are bound in your desktop settings ([Linux notes](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)).",
          "User report [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19): the 1.8.3 AppImage shows “No package for this system” when adding Argos models.",
          "User report [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18): on macOS the overlay can appear behind fullscreen apps.",
          "Android: the default OCR covers Latin, Chinese, Japanese and Korean scripts; Cyrillic and Arabic need another OCR engine or model."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**From the product page, README and privacy policy:**"
        ],
        items: [
          "**Area and full-screen translation.** Draw a box or press a shortcut; default shortcuts such as Ctrl+Alt+T (Windows) or Command+Option+T (Mac) can be changed in Settings.",
          "**Dynamic translation.** Select a dialogue box once and the translation updates as new lines appear, shown over the original or in a separate area.",
          "**Copy text from images.** OCR copies text out of an image so you can paste it elsewhere.",
          "**Document input.** TXT, Markdown, DOCX, PDF, HTML and RTF files can be translated.",
          "**Engine choice.** Google Translate needs no key; you can add your own API key under Language packages, API, or use the offline Argos Translate and Hy-MT models."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The desktop privacy policy, effective 24 October 2026, says the app has no account, advertising, analytics or developer-operated telemetry.** Screen images are captured only after you start an action, and local OCR engines process them on the device. Copy and translation histories are optional and stored locally, per [the policy](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "When an online engine is selected, the text you translate goes to that provider; the policy names Google Translate, MyMemory, Lingva and LibreTranslate instances, plus API connections you configure. If you enable image input for a vision API, the selected image is sent too. Argos Translate and Hy-MT translate on the device once their packages are downloaded. Network access is also used for update checks (outside the Microsoft Store build) and optional downloads of OCR and translation files. The website at clickn.dev uses visitor analytics under its own [privacy page](https://clickn.dev/en/privacy/), which is separate from the app."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s declarations, not audit results."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Gamers and readers of foreign-language apps** who want a free on-screen translator and can tolerate OCR mistakes.",
          "**Privacy-minded users** willing to download an offline model and check the engine setting before translating.",
          "**People who accept unsigned builds** and are comfortable approving a security prompt on first launch."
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
            App: "[LunaTranslator](/power-local-llm/lunatranslator-review)",
            Platforms: "Windows",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Visual novel translator: text hooks or OCR, offline or online engines, built-in llama.cpp panel"
          },
          {
            App: "[STranslate](/power-local-llm/stranslate-review)",
            Platforms: "Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Translates selected text and screenshots through plugins, including local MTranServer or Ollama"
          },
          {
            App: "[Argos Translate](/power-local-llm/argos-translate-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline Python library with downloadable language packages; one of this app's offline engines"
          }
        ],
        note: "Check current platforms and licenses on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does it work offline?",
            a: "Yes, per the maker, after you download the recognition languages and an offline model; online providers still need internet."
          },
          {
            q: "Will it read text in games with capture protection?",
            a: "Not always. The maker says capture restrictions can block access and that borderless or windowed mode may be needed; it makes no statement about anti-cheat systems."
          },
          {
            q: "Why does Windows or macOS warn me?",
            a: "The Windows and Mac builds use a self-signed certificate and the Mac app is not notarized by Apple, per the setup guide."
          },
          {
            q: "Is Click'n'Translate free?",
            a: "Yes, it is free and published under GPL-3.0; your own API provider may charge for its service."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Click’n’Translate is a good pick if you want a free on-screen translator that follows game dialogue, copies text from images and can run offline after a model download. Choose the engine before translating private text, and expect a first-launch warning on Windows and Mac because the builds are self-signed."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Product page](https://translate.clickn.dev/en/)",
          "[README and repository](https://github.com/jabrailkhalil/clickntranslate)",
          "[Release 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[Setup guide](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[Desktop privacy policy, effective 24 October 2026](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Android guide](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LunaTranslator Review](/power-local-llm/lunatranslator-review) - a visual novel translator with OCR and local models.",
          "[STranslate Review](/power-local-llm/stranslate-review) - a Windows translator for text and screenshots.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) - the offline translation library.",
          "[GameStringer Review](/power-local-llm/gamestringer-review) - game translation with Ollama or LM Studio.",
          "[Local LLM Software Directory](/directory) - the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Click'n'Translate Review: Live Game Dialogue Translation",
      description: "Select a dialogue box once and the translation follows each new line, per the maker. Free GPL-3.0 screen translator: setup, offline models, privacy.",
      url: "https://www.promptquorum.com/power-local-llm/click-n-translate-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "People who translate games, images and apps on screen"
      },
      about: [
        {
          "@type": "Thing",
          name: "Click'n'Translate"
        },
        {
          "@type": "Thing",
          name: "Screen translation"
        },
        {
          "@type": "Thing",
          name: "OCR"
        },
        {
          "@type": "Thing",
          name: "Offline translation"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/click-n-translate-review"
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
          name: "Click'n'Translate Review: Screen Translator With Offline Mode",
          item: "https://www.promptquorum.com/power-local-llm/click-n-translate-review"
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
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translate Rezension: Spieldialoge live übersetzen",
    seoTitle: "Click'n'Translate Rezension: Spieldialoge live übersetzen",
    intro: "Click'n'Translate ist ein kostenloser Bildschirmübersetzer mit OCR für Windows, macOS, Linux und Android unter GPL-3.0. Version 1.8.3 erschien am 1. Dezember 2026.",
    metaDescription: "Dialogfeld einmal markieren, die Übersetzung folgt jeder neuen Zeile, laut Anbieter. Kostenloser GPL-3.0-Übersetzer: Einrichtung, Offline, Datenschutz.",
    twitterDescription: "Dialogfeld einmal markieren, die Übersetzung folgt jeder neuen Zeile, laut Anbieter. Kostenloser GPL-3.0-Übersetzer: Einrichtung, Offline, Datenschutz.",
    audience: "Menschen, die Spieldialoge, Bilder und App-Texte am Bildschirm übersetzen möchten und wissen wollen, was auf dem Gerät bleibt, was online geht und welche Builds unsigniert sind.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Click'n'Translate Review",
    targetKeywords: [
      "click'n'translate review",
      "bildschirmübersetzer für spiele",
      "offline bildschirm übersetzen",
      "ocr übersetzer spiele windows",
      "argos translate hy-mt offline",
      "click n translate download"
    ],
    leadAnswerBlock: "**Die Stärke von Click’n’Translate ist die dynamische Übersetzung: Sie markieren ein Dialogfeld einmal, und die Übersetzung folgt laut Anbieter jeder neuen Zeile.** Es ist ein kostenloser Bildschirmübersetzer mit OCR unter GPL-3.0 für Windows, macOS, Linux und Android (Version 1.8.3 vom 1. Dezember 2026); übersetzt wird online mit Google und anderen Diensten oder nach einem Modell-Download offline.",
    quickAnswerTop: {
      de: {
        question: "Kann Click'n'Translate übersetzen, ohne Text ins Internet zu senden?",
        answer: "Ja, laut Anbieter, sobald Sie Erkennungssprachen und ein Offline-Modell geladen haben: Argos Translate oder Hy-MT am Desktop, ML Kit unter Android. Ab Werk arbeitet Google Translate ohne Schlüssel, und Online-Engines erhalten den zu übersetzenden Text.",
        bullets: [
          "Die dynamische Übersetzung folgt wechselnden Spieldialogen.",
          "Läuft unter Windows 10/11 (x64), macOS 13.4 oder neuer, Linux (x86_64) und Android 8.0 oder neuer (ARM64).",
          "Kostenlos, laut Produktseite ohne Konto und Werbung.",
          "Die OCR läuft auf Ihrem Gerät."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Click'n'Translate installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Click'n'Translate?",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Click'n'Translate einrichten",
        anchor: "setup"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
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
        label: "Wichtigste Funktionen",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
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
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Click'n'Translate ist eine kostenlose Open-Source-App, die Text vom Bildschirm liest und übersetzt, online oder mit heruntergeladenen Offline-Modellen."
          },
          {
            type: "plain-terms",
            text: "Sie ziehen einen Rahmen um Text in einem Spiel, Bild oder einer App oder drücken ein Tastenkürzel für den ganzen Bildschirm, und eine Übersetzung erscheint; ob der Text Ihr Gerät verlässt, hängt von der gewählten Engine ab."
          }
        ],
        items: [
          "Letztes Update: Version 1.8.3 erschien am 1. Dezember 2026.",
          "Besonderheit: dynamische Übersetzung, die wechselnden Dialogen folgt.",
          "Lizenz: GPL-3.0; laut Produktseite ohne Konto, ohne Werbung und kostenlos.",
          "Offline: Argos Translate und Hy-MT am Desktop, ML Kit unter Android, nach einem Modell-Download."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Click'n'Translate nicht selbst ausprobiert. Diese Rezension stützt sich auf die Seiten und das Repository des Anbieters."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Click'n'Translate installieren",
        content: "**Prüfen Sie zwei Einstellungen, bevor Sie Vertrauliches übersetzen: die Übersetzungs-Engine und bei API-Verbindungen die Bildeingabe.**",
        items: [
          "Online-Engines (Google Translate, MyMemory, Lingva, LibreTranslate oder eigene API) erhalten den übersetzten Text; bei aktivierter Bildeingabe einer Vision-API wird auch das ausgewählte Bild gesendet.",
          "Signierung: Laut [Einrichtungsanleitung](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md) nutzen Windows- und Mac-Builds ein selbstsigniertes Zertifikat, und die Mac-App ist nicht von Apple notarisiert; SmartScreen, Defender oder Gatekeeper können warnen. Ein passender SHA-256-Wert prüft die Datei, ist aber keine Virenfreigabe.",
          "Virenschutz: Ein Nutzerbericht, [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5), zeigt VirusTotal-Warnungen zur portablen Version; der Maintainer spricht von generischen Erkennungen und reicht Proben bei Herstellern zur Prüfung ein. Lassen Sie den Virenschutz aktiv.",
          "Spielaufnahme: Laut Anbieter hängt die Genauigkeit von Schrift und Bildqualität ab, und Aufnahmesperren können den Zugriff verhindern; eventuell ist ein randloser oder Fenstermodus nötig."
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "Was ist Click'n'Translate?",
        content: [
          "**Click'n'Translate ist eine Desktop- und Android-App, die Text auf dem Bildschirm, in Bildern und in markiertem Text übersetzt.** Die Produktseite beschreibt sie als Bildschirmübersetzer und OCR-Werkzeug für Spiele und Apps; die Datenschutzerklärung nennt Jabrail Digital als Herausgeber, der Code liegt bei [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Sie ziehen einen Rahmen um Text auf dem Bildschirm, kopieren Text aus einem Bild, übersetzen markierten Text in einem eigenen Fenster, verfolgen wechselnde Dialoge mit der dynamischen Übersetzung oder übersetzen TXT-, Markdown-, DOCX-, PDF-, HTML- und RTF-Dateien. Laut Seite läuft die Erkennung lokal, die Übersetzung online oder offline je nach Engine."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Click'n'Translate ist ein kostenloser Download für Windows, macOS, Linux und Android von der GitHub-Release-Seite des Projekts, verlinkt von der Produktseite.**"
        ],
        columns: [
          "System",
          "Download"
        ],
        rows: [
          {
            System: "Windows 10/11 (x64)",
            Download: "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            System: "Mac, Apple Silicon (macOS 13.4+)",
            Download: "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            System: "Mac, Intel (macOS 13.4+)",
            Download: "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            System: "Linux (x86_64)",
            Download: "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            System: "Android 8.0+ (ARM64)",
            Download: "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            System: "Website",
            Download: "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            System: "Datenschutzerklärung",
            Download: "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            System: "Quellcode",
            Download: "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "Version 1.8.3, veröffentlicht am 1. Dezember 2026. Portable ZIP- und tar.gz-Builds sowie SHA-256-Prüfsummen liegen auf derselben Release-Seite; Microsoft-Store-Ausgaben aktualisieren sich über den Store."
      },
      setup: {
        id: "setup",
        title: "Click'n'Translate einrichten",
        content: "**Die Einrichtung folgt der Projektanleitung: installieren, ersten Start bei Bedarf freigeben, Engine wählen.**",
        numberedItems: [
          "**Laden** Sie die passende Datei von [GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) und vergleichen Sie bei Bedarf den SHA-256-Wert.",
          "**Installieren oder entpacken.** Unter Windows den Installer starten oder das ganze portable ZIP entpacken; Python ist enthalten. Am Mac die App in „Programme“ ziehen und diese Kopie starten.",
          "**Ersten Start freigeben,** falls das System blockiert, nach der [Anleitung](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md). Am Mac zusätzlich die Bildschirmaufnahme und für markierten Text die Bedienungshilfen erlauben.",
          "**Engine wählen** unter Language packages, API: Google läuft ohne Schlüssel; für offline Argos-Translate- oder Hy-MT-Modelle laden.",
          "**Ausprobieren** mit dem Kurzbefehl für einen Bereich, zum Beispiel `Ctrl+Alt+T` unter Windows oder `Command+Option+T` am Mac."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Das brauchen Sie",
        content: [
          "**Ein unterstütztes System und für offline Modell-Downloads.**"
        ],
        columns: [
          "Punkt",
          "Anforderung"
        ],
        rows: [
          {
            Punkt: "Windows",
            Anforderung: "Windows 10 oder 11, x64; Portable-ZIP enthält Python"
          },
          {
            Punkt: "macOS",
            Anforderung: "13.4 oder neuer, Apple Silicon oder Intel; Berechtigungen für Bildschirmaufnahme und Bedienungshilfen"
          },
          {
            Punkt: "Linux",
            Anforderung: "x86_64; die AppImage muss ausführbar gemacht werden"
          },
          {
            Punkt: "Android",
            Anforderung: "8.0 oder neuer, ARM64; Berechtigung für Overlay und Bildschirmaufnahme"
          },
          {
            Punkt: "Offline-Modelle",
            Anforderung: "Argos Translate oder Hy-MT, zuvor heruntergeladen; Größen nicht genannt"
          },
          {
            Punkt: "CPU, RAM, Festplatte",
            Anforderung: "Für die Desktop-Builds nicht genannt"
          }
        ],
        note: "Für die Desktop-Builds sind keine CPU-, RAM- oder Speicherwerte angegeben."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Offline-Übersetzung nutzt herunterladbare Modelle, die OCR läuft auf Ihrem Gerät.**",
        items: [
          "Desktop: Argos Translate und Hy-MT übersetzen nach dem Download der Pakete auf dem Rechner.",
          "Android: ML Kit wählen, eine feste Ausgangssprache einstellen und die Sprachmodelle vorab laden ([Android-Anleitung](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)).",
          "Zu den API-Verbindungen gehören kompatible eigene Endpunkte; wohin der Text geht, hängt dann vom eingetragenen Server ab.",
          "Modellgrößen sowie CPU-, RAM- und Speicheranforderungen für den Desktop nennt die Dokumentation nicht."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Aufgaben aus der README:**",
        items: [
          "**Spieldialoge.** `Ctrl+Alt+G` drücken, das Dialogfeld einmal markieren und die Übersetzung mitlesen.",
          "**Text aus Bildern kopieren.** `Ctrl+Alt+C` drücken, Rahmen ziehen und den erkannten Text einfügen.",
          "**Markierten Text übersetzen.** Mit `Ctrl+Alt+Q` eine Chatnachricht in einem eigenen Fenster übersetzen.",
          "**Dokumente.** TXT-, Markdown-, DOCX-, PDF-, HTML- und RTF-Dateien übersetzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Diese Punkte stammen aus den Projektanleitungen und offenen Nutzerberichten.**",
        items: [
          "Linux: AppImage mit `chmod +x` ausführbar machen oder ohne FUSE das tar.gz nutzen; globale Kurzbefehle richten Sie in den Desktop-Einstellungen ein ([Linux-Hinweise](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)).",
          "Nutzerbericht [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19): Das AppImage 1.8.3 meldet beim Hinzufügen von Argos-Modellen „No package for this system“.",
          "Nutzerbericht [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18): Unter macOS kann das Overlay hinter Vollbild-Apps erscheinen.",
          "Android: Die Standard-OCR deckt lateinische, chinesische, japanische und koreanische Schrift ab; Kyrillisch und Arabisch brauchen eine andere OCR-Engine oder ein anderes Modell."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Aus Produktseite, README und Datenschutzerklärung:**"
        ],
        items: [
          "**Bereichs- und Vollbildübersetzung.** Rahmen ziehen oder Tastenkürzel drücken; Standardkürzel wie Strg+Alt+T (Windows) oder Befehl+Option+T (Mac) lassen sich in den Einstellungen ändern.",
          "**Dynamische Übersetzung.** Sie wählen ein Dialogfeld einmal aus, und die Übersetzung aktualisiert sich, sobald neue Zeilen erscheinen, über dem Original oder in einem eigenen Bereich.",
          "**Text aus Bildern kopieren.** Die OCR kopiert Text aus einem Bild, damit Sie ihn anderswo einfügen können.",
          "**Dokumenteingabe.** TXT-, Markdown-, DOCX-, PDF-, HTML- und RTF-Dateien lassen sich übersetzen.",
          "**Engine-Auswahl.** Google Translate braucht keinen Schlüssel; unter Sprachpakete, API tragen Sie einen eigenen API-Schlüssel ein oder nutzen die Offline-Modelle Argos Translate und Hy-MT."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die Datenschutzerklärung für den Desktop, gültig ab 24. Oktober 2026, nennt kein Konto, keine Werbung, keine Analyse und keine vom Entwickler betriebene Telemetrie.** Bildschirmbilder werden nur erfasst, nachdem Sie eine Aktion starten, und lokale OCR-Engines verarbeiten sie auf dem Gerät. Kopier- und Übersetzungsverläufe sind optional und werden lokal gespeichert, laut [Erklärung](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Ist eine Online-Engine gewählt, geht der zu übersetzende Text an diesen Anbieter; die Erklärung nennt Google Translate, MyMemory, Lingva und LibreTranslate-Instanzen sowie von Ihnen eingerichtete API-Verbindungen. Aktivieren Sie die Bildeingabe für eine Vision-API, wird auch das ausgewählte Bild gesendet. Argos Translate und Hy-MT übersetzen auf dem Gerät, sobald ihre Pakete heruntergeladen sind. Netzzugriff dient außerdem Update-Prüfungen (außer im Microsoft-Store-Build) und optionalen Downloads von OCR- und Übersetzungsdateien. Die Website clickn.dev nutzt Besucheranalyse nach ihrer eigenen [Datenschutzseite](https://clickn.dev/en/privacy/), getrennt von der App."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies sind Angaben des Anbieters, keine Prüfergebnisse."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Spielende und Lesende fremdsprachiger Apps**, die einen kostenlosen Bildschirmübersetzer suchen und OCR-Fehler hinnehmen.",
          "**Datenschutzbewusste Nutzer**, die ein Offline-Modell herunterladen und vor dem Übersetzen die Engine-Einstellung prüfen.",
          "**Menschen, die unsignierte Builds akzeptieren** und beim ersten Start eine Sicherheitsabfrage bestätigen können."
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
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[LunaTranslator](/de/power-local-llm/lunatranslator-review)",
            Plattformen: "Windows",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            Hauptunterschied: "Visual-Novel-Übersetzer: Text-Hooks oder OCR, Offline- oder Online-Engines, eingebautes llama.cpp-Panel"
          },
          {
            App: "[STranslate](/de/power-local-llm/stranslate-review)",
            Plattformen: "Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Übersetzt markierten Text und Screenshots über Plugins, auch mit lokalem MTranServer oder Ollama"
          },
          {
            App: "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Offline-Python-Bibliothek mit ladbaren Sprachpaketen; eine der Offline-Engines dieser App"
          }
        ],
        note: "Aktuelle Plattformen und Lizenzen finden Sie auf der Seite der jeweiligen App."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert es offline?",
            a: "Ja, laut Anbieter, nachdem Sie Erkennungssprachen und ein Offline-Modell geladen haben; Online-Anbieter brauchen weiter Internet."
          },
          {
            q: "Liest es Text in Spielen mit Aufnahmeschutz?",
            a: "Nicht immer. Laut Anbieter können Aufnahmesperren den Zugriff verhindern, und ein randloser oder Fenstermodus kann nötig sein; zu Anti-Cheat-Systemen sagt er nichts."
          },
          {
            q: "Warum warnt Windows oder macOS?",
            a: "Laut Anleitung nutzen die Builds für Windows und Mac ein selbstsigniertes Zertifikat, und die Mac-App ist nicht von Apple notarisiert."
          },
          {
            q: "Ist Click'n'Translate kostenlos?",
            a: "Ja, es ist kostenlos und unter GPL-3.0 veröffentlicht; ein eigener API-Anbieter kann Gebühren verlangen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Click’n’Translate passt, wenn Sie einen kostenlosen Bildschirmübersetzer suchen, der Spieldialogen folgt, Text aus Bildern kopiert und nach einem Modell-Download offline arbeiten kann. Wählen Sie vor vertraulichen Texten die Engine, und rechnen Sie unter Windows und Mac wegen der Selbstsignatur mit einer Warnung beim ersten Start."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Produktseite](https://translate.clickn.dev/en/)",
          "[README und Repository](https://github.com/jabrailkhalil/clickntranslate)",
          "[Release 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[Einrichtungsanleitung](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[Datenschutzerklärung Desktop, gültig ab 24. Oktober 2026](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Android-Anleitung](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[LunaTranslator-Review](/de/power-local-llm/lunatranslator-review) - Visual-Novel-Übersetzer mit OCR und lokalen Modellen.",
          "[STranslate-Review](/de/power-local-llm/stranslate-review) - Windows-Übersetzer für Text und Screenshots.",
          "[Argos-Translate-Review](/de/power-local-llm/argos-translate-review) - die Offline-Übersetzungsbibliothek.",
          "[GameStringer-Review](/de/power-local-llm/gamestringer-review) - Spielübersetzung mit Ollama oder LM Studio.",
          "[Lokales KI-Software-Verzeichnis](/de/directory) - der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translate Reseña: diálogos de juegos en directo",
    seoTitle: "Click'n'Translate Reseña: diálogos de juegos en directo",
    intro: "Click'n'Translate es un traductor de pantalla gratuito con OCR para Windows, macOS, Linux y Android, bajo GPL-3.0. La versión 1.8.3 salió el 1 de diciembre de 2026.",
    metaDescription: "Marca el cuadro de diálogo una vez y la traducción sigue cada línea, según el desarrollador. Traductor GPL-3.0 gratis: instalación, sin red, privacidad.",
    twitterDescription: "Marca el cuadro de diálogo una vez y la traducción sigue cada línea, según el desarrollador. Traductor GPL-3.0 gratis: instalación, sin red, privacidad.",
    audience: "Personas que quieren traducir diálogos de juegos, imágenes y textos de apps en pantalla y necesitan saber qué se queda en el equipo, qué se envía en línea y qué compilaciones no están firmadas.",
    readTime: "7 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Click'n'Translate",
    targetKeywords: [
      "análisis click'n'translate",
      "traductor de pantalla para juegos",
      "traducir pantalla sin conexión",
      "ocr traducir juegos windows",
      "argos translate hy-mt sin conexión",
      "descargar click n translate"
    ],
    leadAnswerBlock: "**Lo mejor de Click’n’Translate es la traducción dinámica: marcas un cuadro de diálogo una vez y, según el desarrollador, la traducción sigue cada línea nueva.** Es un traductor de pantalla con OCR, gratuito y GPL-3.0, para Windows, macOS, Linux y Android (versión 1.8.3 del 1 de diciembre de 2026); traduce en línea con Google y otros servicios o sin conexión tras descargar un modelo.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Click'n'Translate traducir sin enviar el texto a internet?",
        answer: "Sí, según el desarrollador, tras descargar los idiomas de reconocimiento y un modelo sin conexión: Argos Translate o Hy-MT en escritorio, ML Kit en Android. De fábrica, Google Translate funciona sin clave y los motores en línea reciben el texto que traduces.",
        bullets: [
          "La traducción dinámica sigue los diálogos que cambian en un juego.",
          "Funciona en Windows 10/11 (x64), macOS 13.4 o posterior, Linux (x86_64) y Android 8.0 o posterior (ARM64).",
          "Gratis, sin cuenta ni anuncios según la página del producto.",
          "El OCR se ejecuta en tu dispositivo."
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
        label: "Antes de instalar Click'n'Translate",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Click'n'Translate?",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Click'n'Translate",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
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
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "Click'n'Translate es una app gratuita de código abierto que lee el texto de tu pantalla y lo traduce, en línea o con modelos sin conexión descargados."
          },
          {
            type: "plain-terms",
            text: "Dibujas un recuadro sobre el texto de un juego, una imagen o una app, o pulsas un atajo para toda la pantalla, y aparece una traducción; que el texto salga de tu dispositivo depende del motor que elijas."
          }
        ],
        items: [
          "Última actualización: la versión 1.8.3 salió el 1 de diciembre de 2026.",
          "Destacado: traducción dinámica que sigue los diálogos.",
          "Licencia: GPL-3.0; según la página, sin cuenta ni anuncios y con descarga gratuita.",
          "Sin conexión: Argos Translate y Hy-MT en escritorio, ML Kit en Android, tras descargar un modelo."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Click'n'Translate de forma práctica. Esta reseña se basa en las páginas y el repositorio del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Click'n'Translate",
        content: "**Revisa dos ajustes antes de traducir algo privado: el motor de traducción y, en las API, la entrada de imagen.**",
        items: [
          "Los motores en línea (Google Translate, MyMemory, Lingva, LibreTranslate o tu propia API) reciben el texto; si activas la entrada de imagen en una API de visión, también se envía la imagen seleccionada.",
          "Firma: según la [guía de instalación](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md), las versiones de Windows y Mac usan un certificado autofirmado y la app de Mac no está notarizada por Apple; SmartScreen, Defender o Gatekeeper pueden avisar. Un SHA-256 correcto comprueba el archivo, no garantiza que no haya virus.",
          "Antivirus: un informe de usuario, [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5), muestra alertas de VirusTotal en la versión portable; el mantenedor las considera detecciones genéricas y dice enviar muestras a los fabricantes. Mantén el antivirus activo.",
          "Captura de juegos: según el desarrollador, la precisión depende de la fuente y la imagen, y las restricciones de captura pueden bloquear el acceso; puede hacer falta modo ventana o sin bordes."
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "¿Qué es Click'n'Translate?",
        content: [
          "**Click'n'Translate es una app de escritorio y Android que traduce el texto de la pantalla, de las imágenes y del texto seleccionado.** La página de producto la describe como traductor de pantalla y herramienta de OCR para juegos y apps; la política de privacidad nombra a Jabrail Digital como editor y el código está en [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Dibujas un recuadro sobre el texto en pantalla, copias texto de una imagen, traduces texto seleccionado en otra ventana, sigues diálogos cambiantes con la traducción dinámica o traduces archivos TXT, Markdown, DOCX, PDF, HTML y RTF. Según la página, el reconocimiento es local y la traducción es en línea o sin conexión según el motor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**Click'n'Translate se descarga gratis para Windows, macOS, Linux y Android desde la página de versiones de GitHub del proyecto, enlazada desde la página de producto.**"
        ],
        columns: [
          "Sistema",
          "Descarga"
        ],
        rows: [
          {
            Sistema: "Windows 10/11 (x64)",
            Descarga: "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            Sistema: "Mac, Apple Silicon (macOS 13.4+)",
            Descarga: "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            Sistema: "Mac, Intel (macOS 13.4+)",
            Descarga: "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            Sistema: "Linux (x86_64)",
            Descarga: "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            Sistema: "Android 8.0+ (ARM64)",
            Descarga: "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            Sistema: "Sitio web",
            Descarga: "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            Sistema: "Política de privacidad",
            Descarga: "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            Sistema: "Código fuente",
            Descarga: "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "Versión 1.8.3, publicada el 1 de diciembre de 2026. Las versiones ZIP portable y tar.gz y las sumas SHA-256 están en la misma página; las ediciones de Microsoft Store se actualizan desde la tienda."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Click'n'Translate",
        content: "**La instalación sigue la guía del proyecto: instalar, permitir el primer arranque si hace falta y elegir motor.**",
        numberedItems: [
          "**Descarga** la versión de tu sistema desde [GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) y compara el SHA-256 si quieres comprobar el archivo.",
          "**Instala o descomprime.** En Windows ejecuta el instalador o descomprime todo el ZIP portable; incluye Python. En Mac arrastra la app a Aplicaciones y abre esa copia.",
          "**Permite el primer arranque** si el sistema lo bloquea, según la [guía](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md). En Mac activa además Grabación de pantalla y Accesibilidad para el texto seleccionado.",
          "**Elige el motor** en Language packages, API: Google funciona sin clave; descarga Argos Translate o Hy-MT para usarlo sin conexión.",
          "**Pruébalo** con el atajo de área, por ejemplo `Ctrl+Alt+T` en Windows o `Command+Option+T` en Mac."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Un sistema compatible y, sin conexión, modelos descargados.**"
        ],
        columns: [
          "Elemento",
          "Requisito"
        ],
        rows: [
          {
            Elemento: "Windows",
            Requisito: "Windows 10 u 11, x64; el ZIP portátil incluye Python"
          },
          {
            Elemento: "macOS",
            Requisito: "13.4 o posterior, Apple Silicon o Intel; permisos de grabación de pantalla y accesibilidad"
          },
          {
            Elemento: "Linux",
            Requisito: "x86_64; la AppImage debe hacerse ejecutable"
          },
          {
            Elemento: "Android",
            Requisito: "8.0 o posterior, ARM64; permiso de superposición y de captura de pantalla"
          },
          {
            Elemento: "Modelos sin conexión",
            Requisito: "Argos Translate o Hy-MT, descargados antes; tamaños no indicados"
          },
          {
            Elemento: "CPU, RAM, disco",
            Requisito: "No se indican para las compilaciones de escritorio"
          }
        ],
        note: "No se indican cifras de CPU, RAM o disco para las versiones de escritorio."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**La traducción sin conexión usa modelos descargables y el OCR se ejecuta en tu dispositivo.**",
        items: [
          "Escritorio: Argos Translate y Hy-MT traducen en el equipo tras descargar los paquetes.",
          "Android: elige ML Kit, fija el idioma de origen y descarga los modelos antes de quedarte sin red ([guía de Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)).",
          "Las conexiones API incluyen endpoints compatibles propios; el destino del texto depende entonces del servidor que pongas.",
          "La documentación no indica tamaños de modelos ni requisitos de CPU, RAM o disco en escritorio."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Tareas típicas del README:**",
        items: [
          "**Diálogos de juego.** Pulsa `Ctrl+Alt+G`, selecciona el cuadro una vez y lee la traducción de cada línea.",
          "**Copiar texto de una imagen.** `Ctrl+Alt+C`, dibuja un recuadro y pega el texto reconocido.",
          "**Traducir texto seleccionado.** `Ctrl+Alt+Q` traduce un mensaje en una ventana aparte.",
          "**Documentos.** Traduce archivos TXT, Markdown, DOCX, PDF, HTML y RTF."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Estos puntos vienen de las guías del proyecto y de informes abiertos.**",
        items: [
          "Linux: haz ejecutable la AppImage con `chmod +x` o usa el tar.gz si no hay FUSE; los atajos globales se asignan en el escritorio ([notas de Linux](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)).",
          "Informe de usuario [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19): la AppImage 1.8.3 muestra “No package for this system” al añadir modelos Argos.",
          "Informe de usuario [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18): en macOS la superposición puede quedar detrás de apps a pantalla completa.",
          "Android: el OCR por defecto cubre escrituras latina, china, japonesa y coreana; el cirílico y el árabe necesitan otro motor o modelo OCR."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**De la página del producto, el README y la política de privacidad:**"
        ],
        items: [
          "**Traducción de área y de pantalla completa.** Dibuja un recuadro o pulsa un atajo; los atajos predeterminados, como Ctrl+Alt+T (Windows) o Comando+Opción+T (Mac), se pueden cambiar en Ajustes.",
          "**Traducción dinámica.** Seleccionas un cuadro de diálogo una vez y la traducción se actualiza al aparecer líneas nuevas, sobre el original o en un área aparte.",
          "**Copiar texto de imágenes.** El OCR copia el texto de una imagen para pegarlo en otro sitio.",
          "**Entrada de documentos.** Se pueden traducir archivos TXT, Markdown, DOCX, PDF, HTML y RTF.",
          "**Elección de motor.** Google Translate no necesita clave; en Paquetes de idiomas, API puedes añadir tu propia clave o usar los modelos sin conexión Argos Translate y Hy-MT."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La política de privacidad de escritorio, vigente desde el 24 de octubre de 2026, dice que la app no tiene cuenta, publicidad, analítica ni telemetría operada por el desarrollador.** Las imágenes de pantalla solo se capturan después de que inicies una acción y los motores OCR locales las procesan en el dispositivo. Los historiales de copia y traducción son opcionales y se guardan en local, según [la política](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Si eliges un motor en línea, el texto que traduces va a ese proveedor; la política nombra Google Translate, MyMemory, Lingva e instancias de LibreTranslate, además de las conexiones API que configures. Si activas la entrada de imágenes para una API de visión, también se envía la imagen seleccionada. Argos Translate y Hy-MT traducen en el dispositivo una vez descargados sus paquetes. El acceso a la red también sirve para comprobar actualizaciones (salvo en la versión de Microsoft Store) y para descargas opcionales de archivos de OCR y traducción. El sitio clickn.dev usa analítica de visitas según su propia [página de privacidad](https://clickn.dev/en/privacy/), distinta de la app."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador, no resultados de auditoría."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Jugadores y lectores de apps en otros idiomas** que buscan un traductor de pantalla gratuito y toleran errores de OCR.",
          "**Usuarios atentos a la privacidad** dispuestos a descargar un modelo sin conexión y a revisar el motor antes de traducir.",
          "**Quienes aceptan compilaciones sin firmar** y saben aprobar un aviso de seguridad en el primer inicio."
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
            App: "[LunaTranslator](/es/power-local-llm/lunatranslator-review)",
            Plataformas: "Windows",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Traductor de novelas visuales: ganchos de texto u OCR, motores sin conexión o en línea, panel llama.cpp integrado"
          },
          {
            App: "[STranslate](/es/power-local-llm/stranslate-review)",
            Plataformas: "Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Traduce texto seleccionado y capturas mediante plugins, también con MTranServer local u Ollama"
          },
          {
            App: "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Biblioteca Python sin conexión con paquetes de idioma descargables; uno de los motores sin conexión de esta app"
          }
        ],
        note: "Comprueba las plataformas y licencias actuales en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona sin conexión?",
            a: "Sí, según el desarrollador, tras descargar los idiomas de reconocimiento y un modelo sin conexión; los proveedores en línea siguen necesitando internet."
          },
          {
            q: "¿Lee texto en juegos con protección de captura?",
            a: "No siempre. El desarrollador dice que las restricciones pueden bloquear el acceso y que puede hacer falta modo ventana o sin bordes; no dice nada sobre sistemas anti-trampas."
          },
          {
            q: "¿Por qué avisan Windows o macOS?",
            a: "Según la guía, las versiones de Windows y Mac usan un certificado autofirmado y la app de Mac no está notarizada por Apple."
          },
          {
            q: "¿Es gratis Click'n'Translate?",
            a: "Sí, es gratis y se publica bajo GPL-3.0; tu proveedor de API puede cobrar su servicio."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Click’n’Translate encaja si quieres un traductor de pantalla gratuito que sigue los diálogos de un juego, copia texto de imágenes y puede funcionar sin conexión tras descargar un modelo. Elige el motor antes de traducir texto privado y espera un aviso en el primer arranque en Windows y Mac, porque las versiones son autofirmadas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página del producto](https://translate.clickn.dev/en/)",
          "[README y repositorio](https://github.com/jabrailkhalil/clickntranslate)",
          "[Versión 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[Guía de instalación](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[Política de privacidad de escritorio, vigente desde el 24 de octubre de 2026](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Guía de Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de LunaTranslator](/es/power-local-llm/lunatranslator-review) - traductor de novelas visuales con OCR y modelos locales.",
          "[Análisis de STranslate](/es/power-local-llm/stranslate-review) - traductor de Windows para texto y capturas.",
          "[Análisis de Argos Translate](/es/power-local-llm/argos-translate-review) - la biblioteca de traducción sin conexión.",
          "[Análisis de GameStringer](/es/power-local-llm/gamestringer-review) - traducción de juegos con Ollama o LM Studio.",
          "[Directorio de software de IA local](/es/directory) - el catálogo completo de herramientas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translate Avis : les dialogues de jeu en direct",
    seoTitle: "Click'n'Translate Avis : les dialogues de jeu en direct",
    intro: "Click'n'Translate est un traducteur d'écran gratuit avec OCR pour Windows, macOS, Linux et Android, sous GPL-3.0. La version 1.8.3 est sortie le 1er décembre 2026.",
    metaDescription: "Marquez la boîte de dialogue une fois, la traduction suit chaque ligne, selon l'éditeur. Traducteur GPL-3.0 gratuit : installation, hors ligne, données.",
    twitterDescription: "Marquez la boîte de dialogue une fois, la traduction suit chaque ligne, selon l'éditeur. Traducteur GPL-3.0 gratuit : installation, hors ligne, données.",
    audience: "Les personnes qui veulent traduire dialogues de jeux, images et textes d'applis à l'écran et savoir ce qui reste sur l'appareil, ce qui part en ligne et quelles versions ne sont pas signées.",
    readTime: "7 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Click'n'Translate",
    targetKeywords: [
      "avis click'n'translate",
      "traducteur d'écran pour jeux",
      "traduction d'écran hors ligne",
      "ocr traduire jeux windows",
      "argos translate hy-mt hors ligne",
      "télécharger click n translate"
    ],
    leadAnswerBlock: "**L'atout de Click’n’Translate est la traduction dynamique : vous marquez une boîte de dialogue une fois et, selon l'éditeur, la traduction suit chaque nouvelle ligne.** C'est un traducteur d'écran avec OCR, gratuit et sous GPL-3.0, pour Windows, macOS, Linux et Android (version 1.8.3 du 1er décembre 2026) ; il traduit en ligne avec Google et d'autres services, ou hors ligne après téléchargement d'un modèle.",
    quickAnswerTop: {
      fr: {
        question: "Click'n'Translate peut-il traduire sans envoyer le texte en ligne ?",
        answer: "Oui, selon l'éditeur, une fois les langues de reconnaissance et un modèle hors ligne téléchargés : Argos Translate ou Hy-MT sur ordinateur, ML Kit sur Android. Par défaut, Google Translate fonctionne sans clé et les moteurs en ligne reçoivent le texte à traduire.",
        bullets: [
          "La traduction dynamique suit les dialogues de jeu qui changent.",
          "Fonctionne sous Windows 10/11 (x64), macOS 13.4 ou plus récent, Linux (x86_64) et Android 8.0 ou plus récent (ARM64).",
          "Gratuit, sans compte ni publicité selon la page produit.",
          "L'OCR s'exécute sur votre appareil."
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
        label: "Avant d’installer Click'n'Translate",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Click'n'Translate ?",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Click'n'Translate",
        anchor: "setup"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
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
        label: "Fonctionnalités principales",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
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
        label: "Lectures associées",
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
            text: "Click'n'Translate est une appli gratuite et open source qui lit le texte de votre écran et le traduit, en ligne ou avec des modèles hors ligne téléchargés."
          },
          {
            type: "plain-terms",
            text: "Vous tracez un cadre autour du texte d'un jeu, d'une image ou d'une appli, ou vous appuyez sur un raccourci pour tout l'écran, et une traduction apparaît ; que le texte quitte ou non votre appareil dépend du moteur choisi."
          }
        ],
        items: [
          "Dernière mise à jour : la version 1.8.3 est sortie le 1er décembre 2026.",
          "Point fort : la traduction dynamique qui suit les dialogues.",
          "Licence : GPL-3.0 ; selon la page produit, sans compte ni publicité, téléchargement gratuit.",
          "Hors ligne : Argos Translate et Hy-MT sur ordinateur, ML Kit sur Android, après téléchargement d'un modèle."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas essayé Click'n'Translate en pratique. Cet article s'appuie sur les pages et le dépôt de l'éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Click'n'Translate",
        content: "**Vérifiez deux réglages avant de traduire des textes privés : le moteur de traduction et, pour les API, l'envoi d'images.**",
        items: [
          "Les moteurs en ligne (Google Translate, MyMemory, Lingva, LibreTranslate ou votre API) reçoivent le texte ; avec l'entrée image d'une API de vision, l'image sélectionnée est aussi envoyée.",
          "Signature : selon le [guide d'installation](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md), les versions Windows et Mac utilisent un certificat auto-signé et l'application Mac n'est pas notarisée par Apple ; SmartScreen, Defender ou Gatekeeper peuvent avertir. Une somme SHA-256 correcte vérifie le fichier, pas l'absence de virus.",
          "Antivirus : un signalement d'utilisateur, [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5), montre des alertes VirusTotal sur la version portable ; le mainteneur parle de détections génériques et dit envoyer des échantillons aux éditeurs. Gardez l'antivirus actif.",
          "Capture de jeu : selon l'éditeur, la précision dépend de la police et de l'image, et des restrictions de capture peuvent bloquer l'accès ; le mode fenêtré ou sans bordure peut être nécessaire."
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "Qu’est-ce que Click'n'Translate ?",
        content: [
          "**Click'n'Translate est une appli de bureau et Android qui traduit le texte de l'écran, des images et du texte sélectionné.** La page produit la décrit comme un traducteur d'écran et un outil d'OCR pour jeux et applis ; la politique de confidentialité nomme Jabrail Digital comme éditeur, et le code se trouve sur [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Vous tracez un cadre autour du texte à l'écran, copiez le texte d'une image, traduisez un texte sélectionné dans une fenêtre séparée, suivez des dialogues changeants avec la traduction dynamique ou traduisez des fichiers TXT, Markdown, DOCX, PDF, HTML et RTF. Selon la page, la reconnaissance est locale, et la traduction est en ligne ou hors ligne selon le moteur."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Click'n'Translate se télécharge gratuitement pour Windows, macOS, Linux et Android depuis la page des versions GitHub du projet, liée depuis la page produit.**"
        ],
        columns: [
          "Système",
          "Téléchargement"
        ],
        rows: [
          {
            "Système": "Windows 10/11 (x64)",
            "Téléchargement": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "Système": "Mac, Apple Silicon (macOS 13.4+)",
            "Téléchargement": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "Système": "Mac, Intel (macOS 13.4+)",
            "Téléchargement": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "Système": "Linux (x86_64)",
            "Téléchargement": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "Système": "Android 8.0+ (ARM64)",
            "Téléchargement": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "Système": "Politique de confidentialité",
            "Téléchargement": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "Version 1.8.3, publiée le 1er décembre 2026. Les versions ZIP portable et tar.gz et les sommes SHA-256 sont sur la même page ; les éditions Microsoft Store se mettent à jour par le Store."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Click'n'Translate",
        content: "**L'installation suit le guide du projet : installer, autoriser le premier lancement si besoin, choisir le moteur.**",
        numberedItems: [
          "**Téléchargez** la version de votre système sur [GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) et comparez la somme SHA-256 si vous voulez vérifier le fichier.",
          "**Installez ou extrayez.** Sous Windows, lancez l'installateur ou extrayez tout le ZIP portable ; Python est inclus. Sur Mac, glissez l'application dans Applications et lancez cette copie.",
          "**Autorisez le premier lancement** si le système bloque, selon le [guide](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md). Sur Mac, activez aussi l'enregistrement de l'écran et l'accessibilité pour le texte sélectionné.",
          "**Choisissez le moteur** dans Language packages, API : Google fonctionne sans clé ; téléchargez Argos Translate ou Hy-MT pour le hors ligne.",
          "**Essayez** le raccourci de zone, par exemple `Ctrl+Alt+T` sous Windows ou `Command+Option+T` sur Mac."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Un système pris en charge et, hors ligne, des modèles à télécharger.**"
        ],
        columns: [
          "Élément",
          "Exigence"
        ],
        rows: [
          {
            "Élément": "Windows",
            Exigence: "Windows 10 ou 11, x64 ; le ZIP portable inclut Python"
          },
          {
            "Élément": "macOS",
            Exigence: "13.4 ou plus récent, Apple Silicon ou Intel ; autorisations Enregistrement d'écran et Accessibilité"
          },
          {
            "Élément": "Linux",
            Exigence: "x86_64 ; l'AppImage doit être rendue exécutable"
          },
          {
            "Élément": "Android",
            Exigence: "8.0 ou plus récent, ARM64 ; autorisation de superposition et de capture d'écran"
          },
          {
            "Élément": "Modèles hors ligne",
            Exigence: "Argos Translate ou Hy-MT, téléchargés au préalable ; tailles non indiquées"
          },
          {
            "Élément": "CPU, RAM, disque",
            Exigence: "Non indiqués pour les versions de bureau"
          }
        ],
        note: "Aucune valeur de CPU, RAM ou disque n'est indiquée pour les versions de bureau."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**La traduction hors ligne utilise des modèles à télécharger et l'OCR s'exécute sur votre appareil.**",
        items: [
          "Ordinateur : Argos Translate et Hy-MT traduisent en local après téléchargement des paquets.",
          "Android : choisissez ML Kit, fixez la langue source et téléchargez les modèles avant de vous déconnecter ([guide Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)).",
          "Les connexions API incluent des points de terminaison compatibles personnalisés ; la destination du texte dépend alors du serveur saisi.",
          "La documentation ne donne ni tailles de modèles ni exigences CPU, RAM ou disque sur ordinateur."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        content: "**Tâches courantes tirées du README :**",
        items: [
          "**Dialogues de jeu.** Appuyez sur `Ctrl+Alt+G`, sélectionnez la boîte une fois et lisez la traduction au fil des lignes.",
          "**Copier le texte d'une image.** `Ctrl+Alt+C`, tracez un cadre et collez le texte reconnu.",
          "**Traduire un texte sélectionné.** `Ctrl+Alt+Q` traduit un message dans une fenêtre séparée.",
          "**Documents.** Traduisez des fichiers TXT, Markdown, DOCX, PDF, HTML et RTF."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Ces points viennent des guides du projet et de signalements ouverts.**",
        items: [
          "Linux : rendez l'AppImage exécutable avec `chmod +x` ou prenez le tar.gz sans FUSE ; les raccourcis globaux se définissent dans le bureau ([notes Linux](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)).",
          "Signalement [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19) : l'AppImage 1.8.3 affiche « No package for this system » à l'ajout de modèles Argos.",
          "Signalement [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18) : sous macOS, la superposition peut passer derrière les applications en plein écran.",
          "Android : l'OCR par défaut couvre les écritures latine, chinoise, japonaise et coréenne ; le cyrillique et l'arabe demandent un autre moteur ou modèle OCR."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctionnalités principales",
        content: [
          "**D'après la page produit, le README et la politique de confidentialité :**"
        ],
        items: [
          "**Traduction de zone et plein écran.** Tracez un cadre ou appuyez sur un raccourci ; les raccourcis par défaut, comme Ctrl+Alt+T (Windows) ou Commande+Option+T (Mac), se modifient dans les paramètres.",
          "**Traduction dynamique.** Vous sélectionnez une boîte de dialogue une fois et la traduction se met à jour à chaque nouvelle ligne, sur l'original ou dans une zone séparée.",
          "**Copie de texte depuis des images.** L'OCR copie le texte d'une image pour le coller ailleurs.",
          "**Entrée de documents.** Les fichiers TXT, Markdown, DOCX, PDF, HTML et RTF peuvent être traduits.",
          "**Choix du moteur.** Google Translate n'exige aucune clé ; sous Packs de langues, API, vous ajoutez votre propre clé ou utilisez les modèles hors ligne Argos Translate et Hy-MT."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La politique de confidentialité de bureau, en vigueur depuis le 24 octobre 2026, indique que l'appli n'a ni compte, ni publicité, ni analyse, ni télémétrie exploitée par le développeur.** Les images d'écran ne sont capturées qu'après une action de votre part et les moteurs OCR locaux les traitent sur l'appareil. Les historiques de copie et de traduction sont facultatifs et stockés localement, selon [la politique](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Quand un moteur en ligne est choisi, le texte à traduire part chez ce fournisseur ; la politique cite Google Translate, MyMemory, Lingva et des instances LibreTranslate, ainsi que les connexions API que vous configurez. Si vous activez l'entrée d'image pour une API de vision, l'image sélectionnée est aussi envoyée. Argos Translate et Hy-MT traduisent sur l'appareil une fois leurs paquets téléchargés. L'accès réseau sert aussi aux vérifications de mise à jour (hors version Microsoft Store) et aux téléchargements facultatifs de fichiers d'OCR et de traduction. Le site clickn.dev utilise une analyse de fréquentation selon sa propre [page de confidentialité](https://clickn.dev/en/privacy/), distincte de l'appli."
        ],
        callouts: [
          {
            type: "note",
            text: "Il s'agit de déclarations de l'éditeur, pas de résultats d'audit."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Joueurs et lecteurs d'applis en langue étrangère** qui cherchent un traducteur d'écran gratuit et acceptent des erreurs d'OCR.",
          "**Utilisateurs soucieux de leur vie privée** prêts à télécharger un modèle hors ligne et à vérifier le moteur avant de traduire.",
          "**Personnes qui acceptent des versions non signées** et savent valider une alerte de sécurité au premier lancement."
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
          "Différence clé"
        ],
        rows: [
          {
            Application: "[LunaTranslator](/fr/power-local-llm/lunatranslator-review)",
            Plateformes: "Windows",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence clé": "Traducteur de visual novels : hooks de texte ou OCR, moteurs hors ligne ou en ligne, panneau llama.cpp intégré"
          },
          {
            Application: "[STranslate](/fr/power-local-llm/stranslate-review)",
            Plateformes: "Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Traduit le texte sélectionné et les captures via des plugins, y compris avec MTranServer local ou Ollama"
          },
          {
            Application: "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Bibliothèque Python hors ligne avec paquets de langues téléchargeables ; l'un des moteurs hors ligne de cette appli"
          }
        ],
        note: "Vérifiez les plateformes et licences actuelles sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Fonctionne-t-il hors ligne ?",
            a: "Oui, selon l'éditeur, après téléchargement des langues de reconnaissance et d'un modèle hors ligne ; les fournisseurs en ligne ont toujours besoin d'Internet."
          },
          {
            q: "Lit-il le texte des jeux protégés contre la capture ?",
            a: "Pas toujours. L'éditeur indique que des restrictions peuvent bloquer l'accès et qu'un mode fenêtré ou sans bordure peut être nécessaire ; il ne dit rien des anti-triches."
          },
          {
            q: "Pourquoi Windows ou macOS avertit-il ?",
            a: "Selon le guide, les versions Windows et Mac utilisent un certificat auto-signé et l'application Mac n'est pas notarisée par Apple."
          },
          {
            q: "Click'n'Translate est-il gratuit ?",
            a: "Oui, il est gratuit et publié sous GPL-3.0 ; votre fournisseur d'API peut facturer son service."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Click’n’Translate convient si vous voulez un traducteur d'écran gratuit qui suit les dialogues de jeu, copie le texte des images et peut fonctionner hors ligne après téléchargement d'un modèle. Choisissez le moteur avant de traduire des textes privés et attendez-vous à un avertissement au premier lancement sous Windows et Mac, les versions étant auto-signées."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page produit](https://translate.clickn.dev/en/)",
          "[README et dépôt](https://github.com/jabrailkhalil/clickntranslate)",
          "[Version 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[Guide d'installation](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[Politique de confidentialité bureau, en vigueur au 24 octobre 2026](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Guide Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur LunaTranslator](/fr/power-local-llm/lunatranslator-review) - traducteur de visual novels avec OCR et modèles locaux.",
          "[Avis sur STranslate](/fr/power-local-llm/stranslate-review) - traducteur Windows pour texte et captures.",
          "[Avis sur Argos Translate](/fr/power-local-llm/argos-translate-review) - la bibliothèque de traduction hors ligne.",
          "[Avis sur GameStringer](/fr/power-local-llm/gamestringer-review) - traduction de jeux avec Ollama ou LM Studio.",
          "[Répertoire des logiciels d'IA locale](/fr/directory) - le catalogue complet des outils d'IA locale."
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
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translateレビュー：ゲーム会話をリアルタイム翻訳",
    seoTitle: "Click'n'Translateレビュー：ゲーム会話を追う翻訳",
    intro: "Click'n'TranslateはWindows、macOS、Linux、Android向けの無料画面翻訳・OCRツールで、GPL-3.0で公開されています。バージョン1.8.3は2026年12月1日に公開されました。",
    metaDescription: "会話枠を一度選べば、新しいセリフに合わせて翻訳が更新される（開発元の説明）。無料のGPL-3.0画面翻訳ツールの設定、オフラインモデル、プライバシーを解説。",
    twitterDescription: "会話枠を一度選べば、新しいセリフに合わせて翻訳が更新される（開発元の説明）。無料のGPL-3.0画面翻訳ツールの設定、オフラインモデル、プライバシーを解説。",
    audience: "ゲームの会話、画像、アプリの文字を画面上で翻訳したい方で、端末内に残る処理、オンラインに送られる処理、署名のないビルドを知りたい方。",
    readTime: "7分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Click'n'Translate レビュー",
    targetKeywords: [
      "click'n'translate レビュー",
      "ゲーム 画面翻訳 ツール",
      "オフライン 画面翻訳",
      "ocr 翻訳 ゲーム windows",
      "argos translate hy-mt オフライン",
      "click n translate ダウンロード"
    ],
    leadAnswerBlock: "**Click’n’Translateの強みは動的翻訳です。開発元によると、会話枠を一度選ぶだけで、新しいセリフに合わせて翻訳が更新されます。** Windows、macOS、Linux、Android向けの無料・GPL-3.0の画面翻訳・OCRツールで（2026年12月1日公開のバージョン1.8.3）、Googleなどのオンライン翻訳のほか、モデルをダウンロードすればオフラインでも翻訳できます。",
    quickAnswerTop: {
      ja: {
        question: "テキストをネットに送らずに翻訳できますか？",
        answer: "はい。開発元によると、認識言語とオフラインモデル（デスクトップはArgos TranslateかHy-MT、AndroidはML Kit）をダウンロードすれば可能です。初期状態ではGoogle Translateがキーなしで動き、オンラインエンジンには翻訳するテキストが送られます。",
        bullets: [
          "動的翻訳がゲーム内で切り替わるセリフに追従します。",
          "Windows 10/11（x64）、macOS 13.4以降、Linux（x86_64）、Android 8.0以降（ARM64）に対応します。",
          "製品ページによると無料で、アカウントも広告もありません。",
          "OCRは端末上で動作します。"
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
        label: "Click'n'Translateをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Click'n'Translateとは",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Click'n'Translateのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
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
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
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
            text: "Click'n'Translateは、画面の文字を読み取って翻訳する無料のオープンソースアプリで、オンラインでも、ダウンロードしたオフラインモデルでも使えます。"
          },
          {
            type: "plain-terms",
            text: "ゲーム、画像、アプリの文字を枠で囲むか、ショートカットで画面全体を指定すると翻訳が表示されます。テキストが端末の外に出るかどうかは、選ぶエンジンで決まります。"
          }
        ],
        items: [
          "最終更新：バージョン1.8.3は2026年12月1日に公開されました。",
          "特長：切り替わるセリフに追従する動的翻訳。",
          "ライセンス：GPL-3.0。製品ページによるとアカウントと広告はなく、無料で入手できます。",
          "オフライン：モデルのダウンロード後、デスクトップはArgos TranslateとHy-MT、AndroidはML Kit。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはClick'n'Translateを実機で検証していません。本レビューは開発元の公開ページとリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Click'n'Translateをインストールする前に",
        content: "**機密性のある内容を訳す前に、翻訳エンジンと、API接続の場合は画像入力の2つの設定を確認してください。**",
        items: [
          "オンラインエンジン（Google Translate、MyMemory、Lingva、LibreTranslate、自分のAPI）には翻訳するテキストが送られます。画像対応APIで画像入力を有効にすると、選択した画像も送られます。",
          "署名：[セットアップガイド](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)によると、WindowsとMacのビルドは自己署名証明書を使い、MacアプリはAppleの公証を受けていないため、SmartScreen、Defender、Gatekeeperが警告する場合があります。SHA-256の一致はファイルの確認であり、ウイルス対策の承認ではありません。",
          "ウイルス対策：ユーザー報告[#5](https://github.com/jabrailkhalil/clickntranslate/issues/5)では、ポータブル版にVirusTotalの警告が出たとされます。開発者は汎用的な検出と説明し、ベンダーに確認を依頼していると述べています。ウイルス対策は有効のままにしてください。",
          "ゲームの画面取得：開発元によると、精度はフォントと画質に左右され、取得制限で読めない場合があります。ウィンドウ表示やボーダーレス表示が必要なことがあります。"
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "Click'n'Translateとは",
        content: [
          "**Click'n'Translateは、画面上の文字、画像内の文字、選択したテキストを翻訳するデスクトップ／Androidアプリです。** 製品ページはゲームやアプリ向けの画面翻訳・OCRツールと説明しており、プライバシーポリシーは発行元をJabrail Digitalとしています。コードは[jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate)にあります。",
          "画面上の文字を枠で囲む、画像から文字をコピーする、選択したテキストを別ウィンドウで翻訳する、ダイナミック翻訳で変わっていく会話を追う、TXT・Markdown・DOCX・PDF・HTML・RTFのファイルを翻訳する、といった使い方ができます。ページによると、認識はローカルで、翻訳はエンジンによりオンラインまたはオフラインです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Click'n'Translateは、製品ページからリンクされているプロジェクトのGitHubリリースページから、Windows・macOS・Linux・Android向けに無料でダウンロードできます。**"
        ],
        columns: [
          "システム",
          "ダウンロード"
        ],
        rows: [
          {
            "システム": "Windows 10/11（x64）",
            "ダウンロード": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "システム": "Mac、Apple Silicon（macOS 13.4以降）",
            "ダウンロード": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "システム": "Mac、Intel（macOS 13.4以降）",
            "ダウンロード": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "システム": "Linux（x86_64）",
            "ダウンロード": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "システム": "Android 8.0以降（ARM64）",
            "ダウンロード": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "システム": "公式サイト",
            "ダウンロード": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "システム": "プライバシーポリシー",
            "ダウンロード": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "システム": "ソースコード",
            "ダウンロード": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "バージョン1.8.3（2026年12月1日公開）。ポータブルZIP・tar.gz版とSHA-256ファイルは同じリリースページにあり、Microsoft Store版はストア経由で更新されます。"
      },
      setup: {
        id: "setup",
        title: "Click'n'Translateのセットアップ手順",
        content: "**手順はプロジェクトのガイドに沿います。インストールし、必要なら初回起動を許可して、エンジンを選びます。**",
        numberedItems: [
          "[GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)から使用OS向けの版を**ダウンロード**し、必要ならSHA-256を照合します。",
          "**インストールまたは展開。** Windowsはインストーラーを実行するか、ポータブルZIP全体を展開します（Python同梱）。Macはアプリをアプリケーションに移し、そのコピーを起動します。",
          "システムが起動を止めた場合は[ガイド](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)に従って**初回起動を許可**します。Macでは画面収録と、選択テキスト操作用のアクセシビリティも有効にします。",
          "Language packages, APIで**エンジンを選択**します。Googleはキー不要、オフラインで使う場合はArgos TranslateかHy-MTのモデルを入手します。",
          "範囲指定のショートカット（Windowsは`Ctrl+Alt+T`、Macは`Command+Option+T`）で**試します**。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要な環境",
        content: [
          "**対応OSと、オフラインで使う場合はモデルのダウンロードが必要です。**"
        ],
        columns: [
          "項目",
          "要件"
        ],
        rows: [
          {
            "項目": "Windows",
            "要件": "Windows 10または11、x64。ポータブルZIPにはPythonが含まれる"
          },
          {
            "項目": "macOS",
            "要件": "13.4以降、Apple SiliconまたはIntel。画面収録とアクセシビリティの許可が必要"
          },
          {
            "項目": "Linux",
            "要件": "x86_64。AppImageには実行権限の付与が必要"
          },
          {
            "項目": "Android",
            "要件": "8.0以降、ARM64。オーバーレイと画面キャプチャの許可が必要"
          },
          {
            "項目": "オフラインモデル",
            "要件": "Argos TranslateまたはHy-MT。事前ダウンロードが必要でサイズは未記載"
          },
          {
            "項目": "CPU、RAM、ディスク",
            "要件": "デスクトップ版については記載なし"
          }
        ],
        note: "デスクトップ版のCPU、RAM、ディスクの数値は示されていません。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**オフライン翻訳はダウンロードするモデルを使い、OCRは端末上で動作します。**",
        items: [
          "デスクトップ：Argos TranslateとHy-MTは、パッケージ入手後はPC内で翻訳します。",
          "Android：ML Kitを選び、原文の言語を指定して、オフラインになる前に言語モデルを入手します（[Androidガイド](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)）。",
          "API接続には互換の独自エンドポイントも使えます。その場合の送信先は入力したサーバーで決まります。",
          "デスクトップ版のモデル容量やCPU・RAM・ディスクの要件は資料に記載がありません。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**READMEにある主な使い方です。**",
        items: [
          "**ゲームの会話。** `Ctrl+Alt+G`で会話枠を一度選び、セリフごとの翻訳を読みます。",
          "**画像の文字をコピー。** `Ctrl+Alt+C`で枠を描き、認識した文字を貼り付けます。",
          "**選択テキストの翻訳。** `Ctrl+Alt+Q`でチャットの文を別ウィンドウに翻訳します。",
          "**文書。** TXT、Markdown、DOCX、PDF、HTML、RTFを翻訳します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**プロジェクトのガイドと未解決のユーザー報告に基づく注意点です。**",
        items: [
          "Linux：AppImageは`chmod +x`で実行可能にするか、FUSEがない場合はtar.gzを使います。グローバルショートカットはデスクトップ側で設定します（[Linuxの解説](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)）。",
          "ユーザー報告[#19](https://github.com/jabrailkhalil/clickntranslate/issues/19)：1.8.3のAppImageでArgosモデル追加時に「No package for this system」と表示されます。",
          "ユーザー報告[#18](https://github.com/jabrailkhalil/clickntranslate/issues/18)：macOSでは全画面アプリの後ろにオーバーレイが隠れる場合があります。",
          "Android：標準OCRはラテン文字、中国語、日本語、韓国語に対応します。日本語の画面はそのまま認識できますが、キリル文字やアラビア文字には別のOCRが必要です。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**製品ページ、README、プライバシーポリシーに基づく機能です。**"
        ],
        items: [
          "**範囲指定と全画面の翻訳。** 枠で囲むかショートカットを押します。Ctrl+Alt+T（Windows）やCommand+Option+T（Mac）などの初期ショートカットは設定で変更できます。",
          "**ダイナミック翻訳。** 会話ボックスを一度選ぶと、新しい行が出るたびに翻訳が更新され、原文の上または別の領域に表示されます。",
          "**画像から文字をコピー。** OCRで画像内の文字をコピーし、別の場所に貼り付けられます。",
          "**ドキュメント入力。** TXT、Markdown、DOCX、PDF、HTML、RTFのファイルを翻訳できます。",
          "**エンジンの選択。** Google翻訳はキー不要で、「言語パック、API」で自分のAPIキーを追加するか、オフラインのArgos TranslateやHy-MTモデルを使えます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**2026年10月24日施行のデスクトップ版プライバシーポリシーは、アカウント、広告、アナリティクス、開発者が運営するテレメトリーがないと述べています。** 画面画像は利用者が操作を始めた後にだけ取得され、ローカルのOCRエンジンが端末上で処理します。コピーや翻訳の履歴は任意で、端末内に保存されます（[ポリシー](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)より）。",
          "オンラインのエンジンを選ぶと、翻訳するテキストがその事業者に送られます。ポリシーにはGoogle翻訳、MyMemory、Lingva、LibreTranslateのインスタンスと、利用者が設定するAPI接続が挙げられています。ビジョンAPIで画像入力を有効にすると、選択した画像も送信されます。Argos TranslateとHy-MTは、パッケージのダウンロード後は端末上で翻訳します。ネットワークは、更新確認（Microsoft Store版を除く）とOCR・翻訳ファイルの任意ダウンロードにも使われます。clickn.devのウェブサイトは独自の[プライバシーページ](https://clickn.dev/en/privacy/)に沿って訪問分析を使っており、アプリとは別です。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発元の説明であり、監査結果ではありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**外国語のゲームやアプリを読みたい方**で、無料の画面翻訳ツールを探しており、OCRの誤りを許容できる方。",
          "**プライバシーを重視する方**で、オフラインモデルをダウンロードし、訳す前にエンジンを確認できる方。",
          "**署名のないビルドを受け入れられる方**で、初回起動時のセキュリティ確認を自分で承認できる方。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[LunaTranslator](/ja/power-local-llm/lunatranslator-review)",
            "対応プラットフォーム": "Windows",
            "価格／ライセンス": "無料 / GPL-3.0",
            "主な違い": "ビジュアルノベル翻訳ツール。テキストフックまたはOCR、オフライン／オンラインのエンジン、llama.cpp組み込みパネル"
          },
          {
            "アプリ": "[STranslate](/ja/power-local-llm/stranslate-review)",
            "対応プラットフォーム": "Windows",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "選択したテキストとスクリーンショットをプラグイン経由で翻訳。ローカルのMTranServerやOllamaも利用可"
          },
          {
            "アプリ": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "対応プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "ダウンロード可能な言語パッケージを使うオフラインのPythonライブラリ。このアプリのオフラインエンジンの一つ"
          }
        ],
        note: "対応環境とライセンスの最新情報は各アプリの公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "オフラインで使えますか？",
            a: "はい。開発元によると、認識言語とオフラインモデルをダウンロードすれば使えます。オンラインの提供元は引き続きネット接続が必要です。"
          },
          {
            q: "画面取得が保護されたゲームでも読めますか？",
            a: "読めない場合があります。開発元は取得制限で読めないことや、ウィンドウ表示・ボーダーレス表示が必要なことがあると説明し、アンチチートには触れていません。"
          },
          {
            q: "WindowsやmacOSで警告が出るのはなぜですか？",
            a: "ガイドによると、WindowsとMacのビルドは自己署名証明書を使い、MacアプリはAppleの公証を受けていないためです。"
          },
          {
            q: "Click'n'Translateは無料ですか？",
            a: "はい。GPL-3.0で公開されている無料ソフトです。自分で使うAPIの提供元は料金を請求する場合があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "ゲームの会話に追従し、画像の文字をコピーでき、モデルを入手すればオフラインでも使える無料の画面翻訳が欲しい方に向いています。機密性のある内容を訳す前にエンジンを選んでください。自己署名のため、WindowsとMacでは初回起動時に警告が出ることがあります。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[製品ページ](https://translate.clickn.dev/en/)",
          "[READMEとリポジトリ](https://github.com/jabrailkhalil/clickntranslate)",
          "[リリース1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[セットアップガイド](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[デスクトップ版プライバシーポリシー（2026年10月24日施行）](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Androidガイド](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LunaTranslatorレビュー](/ja/power-local-llm/lunatranslator-review) - OCRとローカルモデルに対応したビジュアルノベル翻訳ツール。",
          "[STranslateレビュー](/ja/power-local-llm/stranslate-review) - テキストとスクリーンショット向けのWindows翻訳ツール。",
          "[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review) - オフライン翻訳ライブラリ。",
          "[GameStringerレビュー](/ja/power-local-llm/gamestringer-review) - OllamaまたはLM Studioを使うゲーム翻訳。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory) - ローカルAIツールの全カタログ。"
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
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translate Análise: diálogos de jogos ao vivo",
    seoTitle: "Click'n'Translate Análise: diálogos de jogos ao vivo",
    intro: "Click'n'Translate é um tradutor de tela gratuito com OCR para Windows, macOS, Linux e Android, sob GPL-3.0. A versão 1.8.3 saiu em 1º de dezembro de 2026.",
    metaDescription: "Marque a caixa de diálogo uma vez e a tradução acompanha cada linha, segundo o desenvolvedor. Tradutor GPL-3.0 grátis: instalação, offline, privacidade.",
    twitterDescription: "Marque a caixa de diálogo uma vez e a tradução acompanha cada linha, segundo o desenvolvedor. Tradutor GPL-3.0 grátis: instalação, offline, privacidade.",
    audience: "Pessoas que querem traduzir diálogos de jogos, imagens e textos de apps na tela e precisam saber o que fica no dispositivo, o que vai para a internet e quais versões não são assinadas.",
    readTime: "7 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Click'n'Translate",
    targetKeywords: [
      "análise click'n'translate",
      "tradutor de tela para jogos",
      "tradução de tela offline",
      "ocr traduzir jogos windows",
      "argos translate hy-mt offline",
      "baixar click n translate"
    ],
    leadAnswerBlock: "**O destaque do Click’n’Translate é a tradução dinâmica: você marca uma caixa de diálogo uma vez e, segundo o desenvolvedor, a tradução acompanha cada nova linha.** É um tradutor de tela com OCR, gratuito e GPL-3.0, para Windows, macOS, Linux e Android (versão 1.8.3 de 1º de dezembro de 2026); traduz on-line com Google e outros serviços ou offline após baixar um modelo.",
    quickAnswerTop: {
      pt: {
        question: "O Click'n'Translate traduz sem enviar o texto para a internet?",
        answer: "Sim, segundo o desenvolvedor, depois de baixar os idiomas de reconhecimento e um modelo offline: Argos Translate ou Hy-MT no desktop, ML Kit no Android. De fábrica, o Google Translate funciona sem chave e os serviços on-line recebem o texto que você traduz.",
        bullets: [
          "A tradução dinâmica acompanha diálogos que mudam em um jogo.",
          "Roda no Windows 10/11 (x64), macOS 13.4 ou superior, Linux (x86_64) e Android 8.0 ou superior (ARM64).",
          "Grátis, sem conta nem anúncios segundo a página do produto.",
          "O OCR roda no seu dispositivo."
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
        label: "Antes de instalar o Click'n'Translate",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Click'n'Translate?",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Click'n'Translate",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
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
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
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
        label: "Veredicto",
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
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Click'n'Translate é um app gratuito e de código aberto que lê o texto da sua tela e o traduz, online ou com modelos offline baixados."
          },
          {
            type: "plain-terms",
            text: "Você desenha uma caixa em volta do texto de um jogo, imagem ou app, ou usa um atalho para a tela inteira, e aparece uma tradução; se o texto sai do seu dispositivo depende do mecanismo escolhido."
          }
        ],
        items: [
          "Última atualização: a versão 1.8.3 saiu em 1º de dezembro de 2026.",
          "Destaque: tradução dinâmica que acompanha os diálogos.",
          "Licença: GPL-3.0; segundo a página, sem conta, sem anúncios e com download gratuito.",
          "Offline: Argos Translate e Hy-MT no desktop, ML Kit no Android, após baixar um modelo."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou Click'n'Translate na prática. Esta análise se baseia nas páginas e no repositório do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Click'n'Translate",
        content: "**Confira dois ajustes antes de traduzir algo privado: o motor de tradução e, nas APIs, o envio de imagem.**",
        items: [
          "Os serviços on-line (Google Translate, MyMemory, Lingva, LibreTranslate ou sua API) recebem o texto; com a entrada de imagem de uma API de visão, a imagem selecionada também é enviada.",
          "Assinatura: segundo o [guia de instalação](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md), as versões de Windows e Mac usam certificado autoassinado e o app de Mac não é notarizado pela Apple; SmartScreen, Defender ou Gatekeeper podem avisar. Um SHA-256 correto confere o arquivo, não a ausência de vírus.",
          "Antivírus: um relato de usuário, [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5), mostra alertas do VirusTotal na versão portátil; o mantenedor diz que são detecções genéricas e que envia amostras aos fornecedores. Mantenha o antivírus ativo.",
          "Captura de jogos: segundo o desenvolvedor, a precisão depende da fonte e da imagem, e restrições de captura podem bloquear o acesso; pode ser preciso usar modo janela ou sem bordas."
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "O que é o Click'n'Translate?",
        content: [
          "**O Click'n'Translate é um app para desktop e Android que traduz o texto da tela, de imagens e de textos selecionados.** A página do produto o descreve como tradutor de tela e ferramenta de OCR para jogos e apps; a política de privacidade cita a Jabrail Digital como publicadora, e o código está em [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Você desenha uma caixa em volta do texto na tela, copia texto de uma imagem, traduz texto selecionado em outra janela, acompanha diálogos que mudam com a tradução dinâmica ou traduz arquivos TXT, Markdown, DOCX, PDF, HTML e RTF. Segundo a página, o reconhecimento é local e a tradução é online ou offline conforme o mecanismo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O Click'n'Translate é um download gratuito para Windows, macOS, Linux e Android a partir da página de versões do projeto no GitHub, ligada pela página do produto.**"
        ],
        columns: [
          "Sistema",
          "Download"
        ],
        rows: [
          {
            Sistema: "Windows 10/11 (x64)",
            Download: "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            Sistema: "Mac, Apple Silicon (macOS 13.4+)",
            Download: "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            Sistema: "Mac, Intel (macOS 13.4+)",
            Download: "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            Sistema: "Linux (x86_64)",
            Download: "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            Sistema: "Android 8.0+ (ARM64)",
            Download: "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            Sistema: "Site",
            Download: "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            Sistema: "Política de privacidade",
            Download: "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            Sistema: "Código-fonte",
            Download: "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "Versão 1.8.3, publicada em 1º de dezembro de 2026. As versões ZIP portátil e tar.gz e os SHA-256 estão na mesma página; as edições da Microsoft Store atualizam pela loja."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Click'n'Translate",
        content: "**A instalação segue o guia do projeto: instalar, liberar a primeira abertura se preciso e escolher o motor.**",
        numberedItems: [
          "**Baixe** a versão do seu sistema no [GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) e compare o SHA-256 se quiser conferir o arquivo.",
          "**Instale ou extraia.** No Windows, rode o instalador ou extraia todo o ZIP portátil; o Python vem incluído. No Mac, arraste o app para Aplicativos e abra essa cópia.",
          "**Libere a primeira abertura** se o sistema bloquear, conforme o [guia](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md). No Mac, ative também a Gravação de Tela e a Acessibilidade para texto selecionado.",
          "**Escolha o motor** em Language packages, API: o Google funciona sem chave; baixe Argos Translate ou Hy-MT para usar offline.",
          "**Teste** o atalho de área, por exemplo `Ctrl+Alt+T` no Windows ou `Command+Option+T` no Mac."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Um sistema compatível e, para uso offline, modelos baixados.**"
        ],
        columns: [
          "Item",
          "Requisito"
        ],
        rows: [
          {
            Item: "Windows",
            Requisito: "Windows 10 ou 11, x64; o ZIP portátil inclui Python"
          },
          {
            Item: "macOS",
            Requisito: "13.4 ou posterior, Apple Silicon ou Intel; permissões de gravação de tela e acessibilidade"
          },
          {
            Item: "Linux",
            Requisito: "x86_64; o AppImage precisa ser tornado executável"
          },
          {
            Item: "Android",
            Requisito: "8.0 ou posterior, ARM64; permissão de sobreposição e de captura de tela"
          },
          {
            Item: "Modelos offline",
            Requisito: "Argos Translate ou Hy-MT, baixados antes; tamanhos não informados"
          },
          {
            Item: "CPU, RAM, disco",
            Requisito: "Não informados para as versões de desktop"
          }
        ],
        note: "Não há valores de CPU, RAM ou disco informados para as versões desktop."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**A tradução offline usa modelos baixáveis e o OCR roda no seu dispositivo.**",
        items: [
          "Desktop: Argos Translate e Hy-MT traduzem no computador após baixar os pacotes.",
          "Android: escolha ML Kit, defina o idioma de origem e baixe os modelos antes de ficar offline ([guia do Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)).",
          "As conexões de API incluem endpoints compatíveis próprios; o destino do texto depende então do servidor informado.",
          "A documentação não informa tamanhos de modelos nem requisitos de CPU, RAM ou disco no desktop."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Tarefas típicas do README:**",
        items: [
          "**Diálogos de jogo.** Pressione `Ctrl+Alt+G`, selecione a caixa uma vez e leia a tradução de cada linha.",
          "**Copiar texto de uma imagem.** `Ctrl+Alt+C`, desenhe uma caixa e cole o texto reconhecido.",
          "**Traduzir texto selecionado.** `Ctrl+Alt+Q` traduz uma mensagem em janela separada.",
          "**Documentos.** Traduza arquivos TXT, Markdown, DOCX, PDF, HTML e RTF."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Estes pontos vêm dos guias do projeto e de relatos abertos.**",
        items: [
          "Linux: torne a AppImage executável com `chmod +x` ou use o tar.gz se não houver FUSE; os atalhos globais são definidos no ambiente gráfico ([notas do Linux](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)).",
          "Relato de usuário [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19): a AppImage 1.8.3 mostra “No package for this system” ao adicionar modelos Argos.",
          "Relato de usuário [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18): no macOS a sobreposição pode ficar atrás de apps em tela cheia.",
          "Android: o OCR padrão cobre escritas latina, chinesa, japonesa e coreana; cirílico e árabe pedem outro motor ou modelo de OCR."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Da página do produto, do README e da política de privacidade:**"
        ],
        items: [
          "**Tradução de área e de tela cheia.** Desenhe uma caixa ou use um atalho; atalhos padrão como Ctrl+Alt+T (Windows) ou Command+Option+T (Mac) podem ser alterados nas configurações.",
          "**Tradução dinâmica.** Você seleciona uma caixa de diálogo uma vez e a tradução se atualiza conforme surgem novas linhas, sobre o original ou numa área separada.",
          "**Copiar texto de imagens.** O OCR copia o texto de uma imagem para você colar em outro lugar.",
          "**Entrada de documentos.** Arquivos TXT, Markdown, DOCX, PDF, HTML e RTF podem ser traduzidos.",
          "**Escolha do mecanismo.** O Google Tradutor não exige chave; em Pacotes de idiomas, API você adiciona sua própria chave ou usa os modelos offline Argos Translate e Hy-MT."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A política de privacidade do desktop, em vigor desde 24 de outubro de 2026, diz que o app não tem conta, publicidade, análise nem telemetria operada pelo desenvolvedor.** Imagens da tela só são capturadas depois que você inicia uma ação, e os mecanismos de OCR locais as processam no dispositivo. Os históricos de cópia e tradução são opcionais e ficam armazenados localmente, segundo [a política](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Quando um mecanismo online é escolhido, o texto a traduzir vai para esse provedor; a política cita Google Tradutor, MyMemory, Lingva e instâncias do LibreTranslate, além das conexões de API que você configurar. Se você ativar a entrada de imagem para uma API de visão, a imagem selecionada também é enviada. Argos Translate e Hy-MT traduzem no dispositivo depois que seus pacotes são baixados. O acesso à rede também serve para verificar atualizações (exceto na versão da Microsoft Store) e para downloads opcionais de arquivos de OCR e tradução. O site clickn.dev usa análise de visitas conforme sua própria [página de privacidade](https://clickn.dev/en/privacy/), separada do app."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor, não resultados de auditoria."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Jogadores e leitores de apps em outros idiomas** que querem um tradutor de tela gratuito e toleram erros de OCR.",
          "**Usuários atentos à privacidade** dispostos a baixar um modelo offline e a conferir o mecanismo antes de traduzir.",
          "**Quem aceita versões não assinadas** e sabe aprovar um aviso de segurança na primeira abertura."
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
          "Diferença principal"
        ],
        rows: [
          {
            App: "[LunaTranslator](/pt/power-local-llm/lunatranslator-review)",
            Plataformas: "Windows",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "Tradutor de visual novels: ganchos de texto ou OCR, mecanismos offline ou online, painel llama.cpp integrado"
          },
          {
            App: "[STranslate](/pt/power-local-llm/stranslate-review)",
            Plataformas: "Windows",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Traduz texto selecionado e capturas via plugins, inclusive com MTranServer local ou Ollama"
          },
          {
            App: "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Biblioteca Python offline com pacotes de idioma baixáveis; um dos mecanismos offline deste app"
          }
        ],
        note: "Confira as plataformas e licenças atuais na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Funciona offline?",
            a: "Sim, segundo o desenvolvedor, depois de baixar os idiomas de reconhecimento e um modelo offline; provedores on-line continuam exigindo internet."
          },
          {
            q: "Ele lê texto em jogos com proteção de captura?",
            a: "Nem sempre. O desenvolvedor diz que restrições podem bloquear o acesso e que pode ser preciso usar modo janela ou sem bordas; não diz nada sobre sistemas anti-trapaça."
          },
          {
            q: "Por que o Windows ou o macOS avisam?",
            a: "Segundo o guia, as versões de Windows e Mac usam certificado autoassinado e o app de Mac não é notarizado pela Apple."
          },
          {
            q: "O Click'n'Translate é grátis?",
            a: "Sim, é gratuito e publicado sob GPL-3.0; seu provedor de API pode cobrar pelo serviço."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Click’n’Translate serve se você quer um tradutor de tela gratuito que acompanha diálogos de jogos, copia texto de imagens e pode funcionar offline após baixar um modelo. Escolha o motor antes de traduzir texto privado e espere um aviso na primeira abertura no Windows e no Mac, porque as versões são autoassinadas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página do produto](https://translate.clickn.dev/en/)",
          "[README e repositório](https://github.com/jabrailkhalil/clickntranslate)",
          "[Versão 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[Guia de instalação](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[Política de privacidade do desktop, em vigor desde 24 de outubro de 2026](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Guia do Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do LunaTranslator](/pt/power-local-llm/lunatranslator-review) - tradutor de visual novels com OCR e modelos locais.",
          "[Análise do STranslate](/pt/power-local-llm/stranslate-review) - tradutor para Windows de texto e capturas.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) - a biblioteca de tradução offline.",
          "[Análise do GameStringer](/pt/power-local-llm/gamestringer-review) - tradução de jogos com Ollama ou LM Studio.",
          "[Diretório de software de IA local](/pt/directory) - o catálogo completo de ferramentas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Click'n'Translate: ترجمة حوارات الألعاب مباشرة",
    seoTitle: "مراجعة Click'n'Translate: حوارات الألعاب مباشرة",
    intro: "Click'n'Translate مترجم شاشة مجاني مع OCR لأنظمة Windows وmacOS وLinux وAndroid بترخيص GPL-3.0. صدر الإصدار 1.8.3 في 1 ديسمبر 2026.",
    metaDescription: "حدّد مربع الحوار مرة واحدة فتتبع الترجمة كل سطر جديد، وفق المطوّر. مترجم شاشة مجاني GPL-3.0: الإعداد والنماذج دون اتصال والخصوصية.",
    twitterDescription: "حدّد مربع الحوار مرة واحدة فتتبع الترجمة كل سطر جديد، وفق المطوّر. مترجم شاشة مجاني GPL-3.0: الإعداد والنماذج دون اتصال والخصوصية.",
    audience: "من يريدون ترجمة حوارات الألعاب والصور ونصوص التطبيقات على الشاشة ويحتاجون إلى معرفة ما يبقى على الجهاز وما يُرسل عبر الإنترنت وأي الإصدارات غير موقّعة.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Click'n'Translate",
    targetKeywords: [
      "مراجعة click'n'translate",
      "مترجم شاشة للألعاب",
      "ترجمة الشاشة دون اتصال",
      "ocr ترجمة الألعاب windows",
      "argos translate hy-mt دون اتصال",
      "تنزيل click n translate"
    ],
    leadAnswerBlock: "**أبرز ما في Click’n’Translate الترجمة الديناميكية: تحدد مربع الحوار مرة واحدة، فتتحدث الترجمة مع كل سطر جديد وفق المطوّر.** وهو مترجم شاشة مع OCR، مجاني وبترخيص GPL-3.0، لأنظمة Windows وmacOS وLinux وAndroid (الإصدار 1.8.3 بتاريخ 1 ديسمبر 2026)، ويترجم عبر Google وخدمات أخرى أو دون اتصال بعد تنزيل نموذج.",
    quickAnswerTop: {
      ar: {
        question: "هل يترجم Click'n'Translate دون إرسال النص إلى الإنترنت؟",
        answer: "نعم، وفق المطوّر، بعد تنزيل لغات التعرّف ونموذج يعمل دون اتصال: Argos Translate أو Hy-MT على الحاسوب، وML Kit على Android. وفي الوضع الافتراضي يعمل Google Translate دون مفتاح، وتتلقى المحركات السحابية النص المراد ترجمته.",
        bullets: [
          "الترجمة الديناميكية تتابع حوارات اللعبة المتغيرة.",
          "يعمل على Windows 10/11 (x64) وmacOS 13.4 أو أحدث وLinux (x86_64) وAndroid 8.0 أو أحدث (ARM64).",
          "مجاني دون حساب أو إعلانات وفق صفحة المنتج.",
          "يعمل OCR على جهازك."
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
        label: "قبل تثبيت Click'n'Translate",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Click'n'Translate؟",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات إعداد Click'n'Translate",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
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
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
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
            text: "Click'n'Translate تطبيق مجاني مفتوح المصدر يقرأ النص من شاشتك ويترجمه، عبر الإنترنت أو بنماذج تُنزَّل للعمل دون اتصال."
          },
          {
            type: "plain-terms",
            text: "ترسم إطارًا حول النص في لعبة أو صورة أو تطبيق، أو تضغط اختصارًا للشاشة كاملة، فتظهر ترجمة؛ وما إذا كان النص يغادر جهازك يتوقف على المحرك الذي تختاره."
          }
        ],
        items: [
          "آخر تحديث: صدر الإصدار 1.8.3 في 1 ديسمبر 2026.",
          "الميزة البارزة: ترجمة ديناميكية تتابع الحوار.",
          "الترخيص: GPL-3.0، ووفق صفحة المنتج دون حساب أو إعلانات والتنزيل مجاني.",
          "دون اتصال: Argos Translate وHy-MT على الحاسوب وML Kit على Android بعد تنزيل النموذج."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يجرّب PromptQuorum Click'n'Translate عمليًا. تستند هذه المراجعة إلى صفحات المطوّر ومستودعه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Click'n'Translate",
        content: "**تحقق من إعدادين قبل ترجمة أي نص خاص: محرك الترجمة، وإدخال الصور عند استخدام API.**",
        items: [
          "المحركات السحابية (Google Translate وMyMemory وLingva وLibreTranslate أو واجهتك) تتلقى النص، وعند تفعيل إدخال الصور في API للرؤية تُرسل الصورة المحددة أيضًا.",
          "التوقيع: وفق [دليل الإعداد](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md) تستخدم إصدارات Windows وMac شهادة موقعة ذاتيًا، وتطبيق Mac غير موثّق من Apple، فقد تظهر تحذيرات SmartScreen أو Defender أو Gatekeeper. تطابق SHA-256 يتحقق من الملف وليس موافقة مضاد الفيروسات.",
          "مضاد الفيروسات: يبيّن بلاغ من مستخدم [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5) تنبيهات VirusTotal على النسخة المحمولة، ويقول المشرف إنها اكتشافات عامة وإنه يرسل العينات إلى الشركات للمراجعة. أبقِ الحماية مفعّلة.",
          "التقاط الألعاب: يقول المطوّر إن الدقة تعتمد على الخط وجودة الصورة، وقد تمنع قيود الالتقاط القراءة، وقد يلزم وضع النافذة أو دون حدود."
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "ما هو Click'n'Translate؟",
        content: [
          "**Click'n'Translate تطبيق لسطح المكتب وAndroid يترجم النص على الشاشة وفي الصور وفي النص المحدد.** تصفه صفحة المنتج بأنه مترجم شاشة وأداة OCR للألعاب والتطبيقات، وتذكر سياسة الخصوصية Jabrail Digital ناشرًا، ويوجد الكود في [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "ترسم إطارًا حول النص على الشاشة، أو تنسخ نصًا من صورة، أو تترجم نصًا محددًا في نافذة منفصلة، أو تتابع حوارًا متغيرًا بالترجمة الديناميكية، أو تترجم ملفات TXT وMarkdown وDOCX وPDF وHTML وRTF. بحسب الصفحة يجري التعرف محليًا، وتكون الترجمة عبر الإنترنت أو دون اتصال بحسب المحرك."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُنزَّل Click'n'Translate مجانًا لأنظمة Windows وmacOS وLinux وAndroid من صفحة إصدارات المشروع على GitHub المرتبطة بصفحة المنتج.**"
        ],
        columns: [
          "النظام",
          "التنزيل"
        ],
        rows: [
          {
            "النظام": "Windows 10/11 (x64)",
            "التنزيل": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "النظام": "Mac، Apple Silicon (macOS 13.4+)",
            "التنزيل": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "النظام": "Mac، Intel (macOS 13.4+)",
            "التنزيل": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "النظام": "Linux (x86_64)",
            "التنزيل": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "النظام": "Android 8.0+ (ARM64)",
            "التنزيل": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "النظام": "الموقع",
            "التنزيل": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "النظام": "سياسة الخصوصية",
            "التنزيل": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "الإصدار 1.8.3 المنشور في 1 ديسمبر 2026. توجد نسخ ZIP المحمولة وtar.gz وملفات SHA-256 في صفحة الإصدار نفسها، وتتحدّث نسخ Microsoft Store عبر المتجر."
      },
      setup: {
        id: "setup",
        title: "خطوات إعداد Click'n'Translate",
        content: "**اتّبع دليل المشروع: ثبّت، ثم اسمح بالتشغيل الأول إن لزم، ثم اختر المحرك.**",
        numberedItems: [
          "**نزّل** النسخة المناسبة من [GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) وقارن SHA-256 إن أردت فحص الملف.",
          "**ثبّت أو فك الضغط.** على Windows شغّل المثبّت أو فك ملف ZIP المحمول كاملًا، وهو يضم Python. على Mac اسحب التطبيق إلى التطبيقات وشغّل تلك النسخة.",
          "**اسمح بالتشغيل الأول** إن منعه النظام وفق [الدليل](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md). على Mac فعّل أيضًا تسجيل الشاشة وإمكانية الوصول للنص المحدد.",
          "**اختر المحرك** من Language packages, API: يعمل Google دون مفتاح، ونزّل نماذج Argos Translate أو Hy-MT للعمل دون اتصال.",
          "**جرّبه** باختصار ترجمة منطقة، مثل `Ctrl+Alt+T` على Windows أو `Command+Option+T` على Mac."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**نظام مدعوم، ونماذج تُنزَّل للعمل دون اتصال.**"
        ],
        columns: [
          "البند",
          "المتطلب"
        ],
        rows: [
          {
            "البند": "Windows",
            "المتطلب": "Windows 10 أو 11، x64؛ تتضمن النسخة المحمولة Python"
          },
          {
            "البند": "macOS",
            "المتطلب": "13.4 أو أحدث، Apple Silicon أو Intel؛ أذونات تسجيل الشاشة وإمكانية الوصول"
          },
          {
            "البند": "Linux",
            "المتطلب": "x86_64؛ يجب جعل ملف AppImage قابلًا للتنفيذ"
          },
          {
            "البند": "Android",
            "المتطلب": "8.0 أو أحدث، ARM64؛ إذن العرض فوق التطبيقات والتقاط الشاشة"
          },
          {
            "البند": "نماذج دون اتصال",
            "المتطلب": "Argos Translate أو Hy-MT، تُنزَّل مسبقًا؛ الأحجام غير مذكورة"
          },
          {
            "البند": "المعالج والذاكرة والقرص",
            "المتطلب": "غير مذكورة لإصدارات سطح المكتب"
          }
        ],
        note: "لا تُذكر أرقام للمعالج أو الذاكرة أو القرص لإصدارات سطح المكتب."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**تعتمد الترجمة دون اتصال على نماذج تُنزَّل، ويعمل OCR على جهازك.**",
        items: [
          "الحاسوب: يترجم Argos Translate وHy-MT على الجهاز بعد تنزيل الحزم.",
          "Android: اختر ML Kit وحدد لغة المصدر ونزّل النماذج قبل الانقطاع عن الشبكة ([دليل Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)).",
          "تشمل اتصالات API نقاط نهاية متوافقة مخصصة، وعندها تعتمد وجهة النص على الخادم الذي تدخله.",
          "لا تذكر الوثائق أحجام النماذج ولا متطلبات المعالج والذاكرة والقرص للحاسوب."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**مهام شائعة من ملف README:**",
        items: [
          "**حوارات الألعاب.** اضغط `Ctrl+Alt+G` وحدد المربع مرة واحدة واقرأ ترجمة كل سطر.",
          "**نسخ النص من صورة.** `Ctrl+Alt+C` ثم ارسم إطارًا والصق النص المتعرَّف عليه.",
          "**ترجمة النص المحدد.** `Ctrl+Alt+Q` يترجم رسالة محادثة في نافذة منفصلة.",
          "**المستندات.** ترجم ملفات TXT وMarkdown وDOCX وPDF وHTML وRTF."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**هذه النقاط من أدلة المشروع وبلاغات مفتوحة من المستخدمين.**",
        items: [
          "Linux: اجعل AppImage قابلًا للتنفيذ بالأمر `chmod +x` أو استخدم tar.gz إن لم يتوفر FUSE، وتُربط الاختصارات العامة من إعدادات سطح المكتب ([ملاحظات Linux](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)).",
          "بلاغ مستخدم [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19): تعرض AppImage 1.8.3 رسالة “No package for this system” عند إضافة نماذج Argos.",
          "بلاغ مستخدم [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18): قد تظهر طبقة الترجمة على macOS خلف التطبيقات بملء الشاشة.",
          "Android: يغطي OCR الافتراضي الحروف اللاتينية والصينية واليابانية والكورية، وتحتاج الكيريلية والعربية إلى محرك أو نموذج OCR آخر."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**من صفحة المنتج وملف README وسياسة الخصوصية:**"
        ],
        items: [
          "**ترجمة منطقة وترجمة الشاشة كاملة.** ارسم إطارًا أو اضغط اختصارًا؛ ويمكن تغيير الاختصارات الافتراضية مثل Ctrl+Alt+T (Windows) أو Command+Option+T (Mac) من الإعدادات.",
          "**الترجمة الديناميكية.** تحدد مربع الحوار مرة واحدة فتتحدث الترجمة مع ظهور كل سطر جديد، فوق الأصل أو في منطقة منفصلة.",
          "**نسخ النص من الصور.** ينسخ OCR النص من صورة لتلصقه في مكان آخر.",
          "**إدخال المستندات.** يمكن ترجمة ملفات TXT وMarkdown وDOCX وPDF وHTML وRTF.",
          "**اختيار المحرك.** لا يحتاج Google Translate إلى مفتاح؛ ومن حزم اللغات ثم API تضيف مفتاحك الخاص أو تستخدم نموذجي Argos Translate وHy-MT دون اتصال."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول سياسة الخصوصية لسطح المكتب، السارية منذ 24 أكتوبر 2026، إن التطبيق لا يتطلب حسابًا ولا يعرض إعلانات ولا يتضمن تحليلات أو قياسًا عن بُعد يديره المطوّر.** لا تُلتقط صور الشاشة إلا بعد أن تبدأ إجراءً، وتعالجها محركات OCR المحلية على الجهاز. سجلات النسخ والترجمة اختيارية وتُخزَّن محليًا بحسب [السياسة](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "عند اختيار محرك عبر الإنترنت يذهب النص المراد ترجمته إلى ذلك المزوّد؛ وتذكر السياسة Google Translate وMyMemory وLingva ونسخًا من LibreTranslate واتصالات API التي تضبطها أنت. وإذا فعّلت إدخال الصور لواجهة رؤية API أُرسلت الصورة المحددة أيضًا. تترجم Argos Translate وHy-MT على الجهاز بعد تنزيل حزمهما. ويُستخدم الاتصال بالشبكة أيضًا لفحص التحديثات (باستثناء نسخة Microsoft Store) ولتنزيلات اختيارية لملفات OCR والترجمة. ويستخدم موقع clickn.dev تحليلات الزيارات وفق [صفحة الخصوصية](https://clickn.dev/en/privacy/) الخاصة به، وهي منفصلة عن التطبيق."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر وليست نتائج تدقيق."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**اللاعبون وقرّاء التطبيقات بلغات أجنبية** ممن يبحثون عن مترجم شاشة مجاني ويتقبلون أخطاء OCR.",
          "**المهتمون بالخصوصية** ممن يستعدون لتنزيل نموذج دون اتصال والتحقق من المحرك قبل الترجمة.",
          "**من يقبلون الإصدارات غير الموقّعة** ويستطيعون الموافقة على تنبيه أمني عند أول تشغيل."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        rows: [
          {
            "التطبيق": "[LunaTranslator](/ar/power-local-llm/lunatranslator-review)",
            "المنصات": "Windows",
            "السعر / الرخصة": "مجاني / GPL-3.0",
            "الفرق الأبرز": "مترجم روايات بصرية: خطافات نص أو OCR، محركات دون اتصال أو عبر الإنترنت، ولوحة llama.cpp مدمجة"
          },
          {
            "التطبيق": "[STranslate](/ar/power-local-llm/stranslate-review)",
            "المنصات": "Windows",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "يترجم النص المحدد ولقطات الشاشة عبر إضافات، بما فيها MTranServer محلي أو Ollama"
          },
          {
            "التطبيق": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "مكتبة Python دون اتصال بحزم لغات قابلة للتنزيل؛ أحد محركات هذا التطبيق دون اتصال"
          }
        ],
        note: "تحقق من المنصات والتراخيص الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل دون اتصال؟",
            a: "نعم، وفق المطوّر، بعد تنزيل لغات التعرّف ونموذج يعمل دون اتصال، أما المزودون عبر الإنترنت فيحتاجون إلى الشبكة."
          },
          {
            q: "هل يقرأ النص في الألعاب المحمية من الالتقاط؟",
            a: "ليس دائمًا. يقول المطوّر إن قيود الالتقاط قد تمنع الوصول وقد يلزم وضع النافذة أو دون حدود، ولا يذكر أنظمة مكافحة الغش."
          },
          {
            q: "لماذا يحذرني Windows أو macOS؟",
            a: "وفق الدليل تستخدم إصدارات Windows وMac شهادة موقعة ذاتيًا، وتطبيق Mac غير موثّق من Apple."
          },
          {
            q: "هل Click'n'Translate مجاني؟",
            a: "نعم، مجاني ومنشور بترخيص GPL-3.0، وقد يفرض مزوّد API الذي تختاره رسومًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسبك Click’n’Translate إن أردت مترجم شاشة مجانيًا يتابع حوارات الألعاب وينسخ النص من الصور ويعمل دون اتصال بعد تنزيل نموذج. اختر المحرك قبل ترجمة النصوص الخاصة، وتوقع تحذيرًا عند التشغيل الأول على Windows وMac لأن الإصدارات موقعة ذاتيًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة المنتج](https://translate.clickn.dev/en/)",
          "[README والمستودع](https://github.com/jabrailkhalil/clickntranslate)",
          "[الإصدار 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[دليل الإعداد](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[سياسة خصوصية سطح المكتب، سارية منذ 24 أكتوبر 2026](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[دليل Android](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LunaTranslator](/ar/power-local-llm/lunatranslator-review) - مترجم روايات بصرية بـ OCR ونماذج محلية.",
          "[مراجعة STranslate](/ar/power-local-llm/stranslate-review) - مترجم Windows للنصوص ولقطات الشاشة.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) - مكتبة الترجمة دون اتصال.",
          "[مراجعة GameStringer](/ar/power-local-llm/gamestringer-review) - ترجمة الألعاب بـ Ollama أو LM Studio.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) - الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translate 评测：游戏对话实时跟随翻译",
    seoTitle: "Click'n'Translate 评测：游戏对话实时翻译",
    intro: "Click'n'Translate 是面向 Windows、macOS、Linux 和 Android 的免费屏幕翻译与 OCR 工具，采用 GPL-3.0 许可证。1.8.3 版于 2026 年 12 月 1 日发布。",
    metaDescription: "据开发者介绍，框选一次对话框，译文即随新台词更新。本文介绍这款免费 GPL-3.0 屏幕翻译工具的下载安装步骤、离线翻译模型与隐私数据流向。",
    twitterDescription: "据开发者介绍，框选一次对话框，译文即随新台词更新。本文介绍这款免费 GPL-3.0 屏幕翻译工具的下载安装步骤、离线翻译模型与隐私数据流向。",
    audience: "想在屏幕上翻译游戏对话、图片和应用文字，并想了解哪些内容留在设备上、哪些会发送到网上、哪些安装包未签名的读者。",
    readTime: "阅读约7分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Click'n'Translate 点评",
    targetKeywords: [
      "click'n'translate 点评",
      "游戏屏幕翻译工具",
      "离线屏幕翻译",
      "ocr 翻译游戏 windows",
      "argos translate hy-mt 离线",
      "click n translate 下载"
    ],
    leadAnswerBlock: "**Click’n’Translate 的亮点是动态翻译：据开发者介绍，只需框选一次对话框，译文就会随新台词更新。** 它是面向 Windows、macOS、Linux 和 Android 的免费 GPL-3.0 屏幕翻译与 OCR 工具（1.8.3 版于 2026 年 12 月 1 日发布）；可用 Google 等在线服务翻译，下载模型后也能离线翻译。",
    quickAnswerTop: {
      zh: {
        question: "Click'n'Translate 能否不把文本发到网上就完成翻译？",
        answer: "可以。据开发者介绍，下载识别语言和离线模型后即可：桌面端用 Argos Translate 或 Hy-MT，Android 用 ML Kit。默认情况下 Google 翻译无需密钥即可使用，在线引擎会收到你要翻译的文本。",
        bullets: [
          "动态翻译可跟随游戏中不断变化的对话。",
          "支持 Windows 10/11（x64）、macOS 13.4 及以上、Linux（x86_64）和 Android 8.0 及以上（ARM64）。",
          "据产品页，免费、无需账号、没有广告。",
          "OCR 在你的设备上运行。"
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
        label: "安装 Click'n'Translate 之前",
        anchor: "before-you-install"
      },
      {
        label: "Click'n'Translate 是什么？",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Click'n'Translate 安装与设置步骤",
        anchor: "setup"
      },
      {
        label: "配置要求",
        anchor: "requirements"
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
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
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
            text: "Click'n'Translate 是一款免费开源应用，读取屏幕上的文字并翻译，可在线使用，也可使用下载的离线模型。"
          },
          {
            type: "plain-terms",
            text: "你在游戏、图片或应用中框选文字，或用快捷键翻译整个屏幕，随后出现译文；文字是否离开设备，取决于你选择的引擎。"
          }
        ],
        items: [
          "最近更新：1.8.3 版于 2026 年 12 月 1 日发布。",
          "亮点：可跟随对话变化的动态翻译。",
          "许可证：GPL-3.0；据产品页无需账号、无广告、免费下载。",
          "离线：下载模型后，桌面端支持 Argos Translate 和 Hy-MT，Android 支持 ML Kit。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Click'n'Translate 进行实际上手测试。本文依据开发者的公开页面和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Click'n'Translate 之前",
        content: "**翻译私密内容前请检查两项设置：翻译引擎，以及使用 API 时的图片输入。**",
        items: [
          "在线引擎（Google 翻译、MyMemory、Lingva、LibreTranslate 或自有 API）会收到要翻译的文本；若在视觉 API 中启用图片输入，所选图片也会发送。",
          "签名：据[安装指南](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)，Windows 和 Mac 版本使用自签名证书，Mac 应用未经 Apple 公证，SmartScreen、Defender 或 Gatekeeper 可能提示警告。SHA-256 一致只能校验文件，不代表通过杀毒检查。",
          "杀毒软件：用户反馈 [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5) 显示便携版在 VirusTotal 上有告警；维护者称属于通用型检测，并表示正向厂商提交样本复核。请保持杀毒防护开启。",
          "游戏截取：开发者称识别准确度取决于字体和画质，截屏限制可能导致无法读取，有时需要使用窗口化或无边框模式。"
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "Click'n'Translate 是什么？",
        content: [
          "**Click'n'Translate 是一款桌面与 Android 应用，可翻译屏幕上的文字、图片中的文字和选中的文本。** 产品页将其描述为面向游戏和应用的屏幕翻译与 OCR 工具；隐私政策注明发布方为 Jabrail Digital，代码位于 [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate)。",
          "你可以框选屏幕上的文字、从图片中复制文字、在单独窗口中翻译选中的文本、用动态翻译跟随不断变化的对话，或翻译 TXT、Markdown、DOCX、PDF、HTML 和 RTF 文件。据页面，识别在本地进行，翻译则按引擎不同在线或离线完成。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Click'n'Translate 可从产品页链接的项目 GitHub 发布页免费下载，支持 Windows、macOS、Linux 和 Android。**"
        ],
        columns: [
          "系统",
          "下载"
        ],
        rows: [
          {
            "系统": "Windows 10/11 (x64)",
            "下载": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "系统": "Mac，Apple Silicon（macOS 13.4+）",
            "下载": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "系统": "Mac，Intel（macOS 13.4+）",
            "下载": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "系统": "Linux (x86_64)",
            "下载": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "系统": "Android 8.0+ (ARM64)",
            "下载": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "系统": "官网",
            "下载": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "系统": "隐私政策",
            "下载": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "系统": "源代码",
            "下载": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "1.8.3 版，2026 年 12 月 1 日发布。便携版 ZIP、tar.gz 以及 SHA-256 校验文件在同一发布页；Microsoft Store 版本通过商店更新。"
      },
      setup: {
        id: "setup",
        title: "Click'n'Translate 安装与设置步骤",
        content: "**按项目指南操作：安装，必要时允许首次启动，然后选择引擎。**",
        numberedItems: [
          "从 [GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) **下载**对应系统的版本，如需校验文件可比对 SHA-256。",
          "**安装或解压。** Windows 运行安装程序，或完整解压便携版 ZIP（已含 Python）。Mac 将应用拖入“应用程序”并启动该副本。",
          "若系统拦截，请按[指南](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)**允许首次启动**。Mac 还需开启屏幕录制权限，以及用于划词操作的辅助功能权限。",
          "在 Language packages, API 中**选择引擎**：Google 无需密钥；离线使用请下载 Argos Translate 或 Hy-MT 模型。",
          "用区域翻译快捷键**试用**，例如 Windows 上的 `Ctrl+Alt+T` 或 Mac 上的 `Command+Option+T`。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "配置要求",
        content: [
          "**需要受支持的系统，离线使用还需下载模型。**"
        ],
        columns: [
          "项目",
          "要求"
        ],
        rows: [
          {
            "项目": "Windows",
            "要求": "Windows 10 或 11，x64；便携 ZIP 自带 Python"
          },
          {
            "项目": "macOS",
            "要求": "13.4 及以上，Apple Silicon 或 Intel；需屏幕录制和辅助功能权限"
          },
          {
            "项目": "Linux",
            "要求": "x86_64；AppImage 需先设为可执行"
          },
          {
            "项目": "Android",
            "要求": "8.0 及以上，ARM64；需悬浮窗和屏幕捕获权限"
          },
          {
            "项目": "离线模型",
            "要求": "Argos Translate 或 Hy-MT，需先下载；体积未说明"
          },
          {
            "项目": "CPU、内存、磁盘",
            "要求": "桌面版未说明"
          }
        ],
        note: "官方未给出桌面版的 CPU、内存或磁盘数值。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**离线翻译使用可下载的模型，OCR 在本机运行。**",
        items: [
          "桌面端：下载语言包后，Argos Translate 和 Hy-MT 在本机翻译。",
          "Android：选择 ML Kit，指定源语言，并在离线前下载语言模型（见 [Android 指南](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)）。",
          "API 连接支持兼容的自定义端点，此时文本发往你填写的服务器。",
          "文档未给出桌面端的模型大小以及 CPU、内存、磁盘要求。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**README 中的常见用法：**",
        items: [
          "**游戏对话。** 按 `Ctrl+Alt+G`，框选一次对话框即可逐句看译文。",
          "**复制图片中的文字。** 按 `Ctrl+Alt+C` 框选后粘贴识别结果。",
          "**翻译选中文本。** 按 `Ctrl+Alt+Q` 在独立窗口翻译聊天消息。",
          "**文档。** 可翻译 TXT、Markdown、DOCX、PDF、HTML 和 RTF 文件。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        content: "**以下要点来自项目指南和未关闭的用户反馈。**",
        items: [
          "Linux：用 `chmod +x` 赋予 AppImage 执行权限，缺少 FUSE 时改用 tar.gz；全局快捷键需在桌面环境中设置（见 [Linux 说明](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)）。",
          "用户反馈 [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19)：1.8.3 的 AppImage 添加 Argos 模型时提示“No package for this system”。",
          "用户反馈 [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18)：macOS 上悬浮译文可能显示在全屏应用后面。",
          "Android：默认 OCR 支持拉丁、中文、日文和韩文；西里尔字母和阿拉伯文需要其他 OCR 引擎或模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能来自产品页、README 和隐私政策：**"
        ],
        items: [
          "**区域翻译与全屏翻译。** 框选区域或按快捷键；默认快捷键如 Ctrl+Alt+T（Windows）或 Command+Option+T（Mac）可在设置中修改。",
          "**动态翻译。** 选定一次对话框后，每出现新的一行，译文就会更新，显示在原文上方或单独区域。",
          "**从图片复制文字。** OCR 可复制图片中的文字，便于粘贴到别处。",
          "**文档输入。** 可翻译 TXT、Markdown、DOCX、PDF、HTML 和 RTF 文件。",
          "**引擎选择。** Google 翻译无需密钥；在“语言包、API”中可添加自己的 API 密钥，或使用离线的 Argos Translate 和 Hy-MT 模型。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**桌面版隐私政策自 2026 年 10 月 24 日起生效，称应用没有账号、广告、分析或开发者运营的遥测。** 屏幕图像仅在你发起操作后截取，由本地 OCR 引擎在设备上处理。复制和翻译历史为可选项，保存在本地，详见[该政策](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)。",
          "选择在线引擎时，要翻译的文字会发送给该服务商；政策列出了 Google 翻译、MyMemory、Lingva 和 LibreTranslate 实例，以及你自行配置的 API 连接。若为视觉 API 开启图像输入，所选图像也会一并发送。Argos Translate 和 Hy-MT 在软件包下载完成后于设备上翻译。网络访问还用于更新检查（Microsoft Store 版除外）以及 OCR 和翻译文件的可选下载。clickn.dev 网站按其自己的[隐私页面](https://clickn.dev/en/privacy/)使用访问分析，与应用本身无关。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发者的声明，并非审计结果。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**阅读外语游戏和应用的用户**，想要免费的屏幕翻译工具，并能容忍 OCR 的错误。",
          "**注重隐私的用户**，愿意下载离线模型，并在翻译前检查引擎设置。",
          "**能接受未签名安装包的用户**，可以在首次启动时自行确认安全提示。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[LunaTranslator](/zh/power-local-llm/lunatranslator-review)",
            "平台": "Windows",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "视觉小说翻译工具：文本钩取或 OCR，离线或在线引擎，内置 llama.cpp 面板"
          },
          {
            "应用": "[STranslate](/zh/power-local-llm/stranslate-review)",
            "平台": "Windows",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "通过插件翻译选中文本和截图，也可接本地 MTranServer 或 Ollama"
          },
          {
            "应用": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "离线 Python 库，使用可下载的语言包；本应用的离线引擎之一"
          }
        ],
        note: "各应用的最新平台与许可证请以其官方页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能离线使用吗？",
            a: "可以。据开发者介绍，下载识别语言和离线模型后即可；在线服务商仍需联网。"
          },
          {
            q: "能读取有截屏保护的游戏吗？",
            a: "不一定。开发者称截屏限制可能导致无法读取，可能需要窗口化或无边框模式；未提及反作弊系统。"
          },
          {
            q: "为什么 Windows 或 macOS 会警告？",
            a: "据指南，Windows 和 Mac 版本使用自签名证书，且 Mac 应用未经 Apple 公证。"
          },
          {
            q: "Click'n'Translate 免费吗？",
            a: "免费，以 GPL-3.0 发布；你自己使用的 API 服务商可能收费。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你需要一款能跟随游戏对话、能从图片复制文字、下载模型后可离线使用的免费屏幕翻译工具，Click’n’Translate 很合适。翻译私密内容前请先选好引擎；由于是自签名版本，Windows 和 Mac 首次启动可能会有警告。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[产品页](https://translate.clickn.dev/en/)",
          "[README 与代码仓库](https://github.com/jabrailkhalil/clickntranslate)",
          "[1.8.3 版本发布页](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[安装指南](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[桌面版隐私政策（2026 年 10 月 24 日生效）](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Android 指南](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LunaTranslator 点评](/zh/power-local-llm/lunatranslator-review) - 支持 OCR 和本地模型的视觉小说翻译工具。",
          "[STranslate 点评](/zh/power-local-llm/stranslate-review) - 面向文本和截图的 Windows 翻译工具。",
          "[Argos Translate 点评](/zh/power-local-llm/argos-translate-review) - 离线翻译库。",
          "[GameStringer 点评](/zh/power-local-llm/gamestringer-review) - 使用 Ollama 或 LM Studio 的游戏翻译。",
          "[本地 AI 软件目录](/zh/directory) - 本地 AI 工具的完整目录。"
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
    theme: "Productivity & Knowledge Tools",
    title: "Click'n'Translate 리뷰: 게임 대사 실시간 번역",
    seoTitle: "Click'n'Translate 리뷰: 게임 대사 실시간 번역",
    intro: "Click'n'Translate는 Windows, macOS, Linux, Android용 무료 화면 번역·OCR 도구로 GPL-3.0으로 공개되어 있습니다. 1.8.3 버전은 2026년 12월 1일에 공개되었습니다.",
    metaDescription: "개발사에 따르면 대화창을 한 번 지정하면 새 대사마다 번역이 갱신됩니다. 무료 GPL-3.0 화면 번역기의 설치 방법, 오프라인 모델, 개인정보 흐름.",
    twitterDescription: "개발사에 따르면 대화창을 한 번 지정하면 새 대사마다 번역이 갱신됩니다. 무료 GPL-3.0 화면 번역기의 설치 방법, 오프라인 모델, 개인정보 흐름.",
    audience: "게임 대사, 이미지, 앱 텍스트를 화면에서 번역하려는 분 중 기기에 남는 처리와 온라인으로 전송되는 처리, 서명되지 않은 빌드를 알고 싶은 분.",
    readTime: "7분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Click'n'Translate 리뷰",
    targetKeywords: [
      "click'n'translate 리뷰",
      "게임 화면 번역기",
      "오프라인 화면 번역",
      "ocr 번역 게임 windows",
      "argos translate hy-mt 오프라인",
      "click n translate 다운로드"
    ],
    leadAnswerBlock: "**Click’n’Translate의 강점은 동적 번역입니다. 개발사에 따르면 대화창을 한 번 지정하면 새 대사가 나올 때마다 번역이 갱신됩니다.** Windows, macOS, Linux, Android용 무료 GPL-3.0 화면 번역·OCR 도구로(2026년 12월 1일 공개된 1.8.3 버전), Google 등 온라인 서비스나 모델을 내려받은 뒤 오프라인으로 번역합니다.",
    quickAnswerTop: {
      ko: {
        question: "텍스트를 인터넷에 보내지 않고 번역할 수 있습니까?",
        answer: "가능합니다. 개발사에 따르면 인식 언어와 오프라인 모델(데스크톱은 Argos Translate 또는 Hy-MT, Android는 ML Kit)을 내려받으면 됩니다. 기본 설정에서는 Google Translate가 키 없이 동작하며, 온라인 엔진은 번역할 텍스트를 전달받습니다.",
        bullets: [
          "동적 번역이 게임에서 바뀌는 대사를 따라갑니다.",
          "Windows 10/11(x64), macOS 13.4 이상, Linux(x86_64), Android 8.0 이상(ARM64)에서 실행됩니다.",
          "제품 페이지에 따르면 무료이며 계정과 광고가 없습니다.",
          "OCR은 기기에서 실행됩니다."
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
        label: "Click'n'Translate 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Click'n'Translate란?",
        anchor: "what-is-click-n-translate"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "Click'n'Translate 설정 방법",
        anchor: "setup"
      },
      {
        label: "필요한 사양",
        anchor: "requirements"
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
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
        anchor: "privacy"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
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
            text: "Click'n'Translate는 화면 속 글자를 읽어 번역하는 무료 오픈 소스 앱으로, 온라인으로도, 내려받은 오프라인 모델로도 쓸 수 있습니다."
          },
          {
            type: "plain-terms",
            text: "게임, 이미지, 앱의 글자를 박스로 지정하거나 단축키로 화면 전체를 지정하면 번역문이 나타납니다. 텍스트가 기기를 떠나는지는 선택한 엔진에 따라 달라집니다."
          }
        ],
        items: [
          "최종 업데이트: 1.8.3 버전이 2026년 12월 1일에 공개되었습니다.",
          "특징: 바뀌는 대사를 따라가는 동적 번역.",
          "라이선스: GPL-3.0. 제품 페이지에 따르면 계정과 광고 없이 무료로 내려받습니다.",
          "오프라인: 모델을 내려받으면 데스크톱은 Argos Translate와 Hy-MT, Android는 ML Kit를 사용합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Click'n'Translate 앱을 직접 사용해 검증하지 않았습니다. 이 리뷰는 개발사의 공개 페이지와 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Click'n'Translate 설치 전에",
        content: "**민감한 내용을 번역하기 전에 번역 엔진과, API 연결 시 이미지 입력 설정을 확인하십시오.**",
        items: [
          "온라인 엔진(Google Translate, MyMemory, Lingva, LibreTranslate, 본인 API)은 번역할 텍스트를 받습니다. 비전 API의 이미지 입력을 켜면 선택한 이미지도 전송됩니다.",
          "서명: [설치 안내서](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)에 따르면 Windows와 Mac 빌드는 자체 서명 인증서를 사용하고 Mac 앱은 Apple 공증을 받지 않아 SmartScreen, Defender, Gatekeeper 경고가 나올 수 있습니다. SHA-256 일치는 파일 확인일 뿐 백신 승인이 아닙니다.",
          "백신: 사용자 제보 [#5](https://github.com/jabrailkhalil/clickntranslate/issues/5)에는 포터블 버전의 VirusTotal 경고가 있습니다. 관리자는 일반적인 탐지라고 설명하며 업체에 샘플 검토를 요청한다고 밝혔습니다. 백신은 켜 두십시오.",
          "게임 캡처: 개발사는 인식 정확도가 글꼴과 화질에 따라 달라지며, 캡처 제한이 있으면 읽지 못할 수 있고 창 모드나 테두리 없는 모드가 필요할 수 있다고 설명합니다."
        ]
      },
      overview: {
        id: "what-is-click-n-translate",
        title: "Click'n'Translate란?",
        content: [
          "**Click'n'Translate는 화면 속 글자, 이미지 속 글자, 선택한 텍스트를 번역하는 데스크톱·Android 앱입니다.** 제품 페이지는 게임과 앱용 화면 번역·OCR 도구라고 설명하고, 개인정보 처리방침은 배포자를 Jabrail Digital로 밝힙니다. 코드는 [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate)에 있습니다.",
          "화면 속 글자를 박스로 지정하거나, 이미지에서 글자를 복사하거나, 선택한 텍스트를 별도 창에서 번역하거나, 동적 번역으로 계속 바뀌는 대사를 따라가거나, TXT·Markdown·DOCX·PDF·HTML·RTF 파일을 번역할 수 있습니다. 페이지에 따르면 인식은 로컬에서 이루어지고, 번역은 엔진에 따라 온라인 또는 오프라인입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**Click'n'Translate는 제품 페이지에서 연결되는 프로젝트의 GitHub 릴리스 페이지에서 Windows, macOS, Linux, Android용으로 무료로 내려받을 수 있습니다.**"
        ],
        columns: [
          "시스템",
          "다운로드"
        ],
        rows: [
          {
            "시스템": "Windows 10/11 (x64)",
            "다운로드": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "시스템": "Mac, Apple Silicon (macOS 13.4 이상)",
            "다운로드": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "시스템": "Mac, Intel (macOS 13.4 이상)",
            "다운로드": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "시스템": "Linux (x86_64)",
            "다운로드": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "시스템": "Android 8.0 이상 (ARM64)",
            "다운로드": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "시스템": "웹사이트",
            "다운로드": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "시스템": "개인정보 처리방침",
            "다운로드": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        note: "1.8.3 버전, 2026년 12월 1일 공개. 포터블 ZIP과 tar.gz, SHA-256 파일이 같은 릴리스 페이지에 있으며 Microsoft Store 버전은 스토어로 업데이트됩니다."
      },
      setup: {
        id: "setup",
        title: "Click'n'Translate 설정 방법",
        content: "**프로젝트 안내서를 따릅니다. 설치하고, 필요하면 첫 실행을 허용한 뒤, 엔진을 고릅니다.**",
        numberedItems: [
          "[GitHub Releases](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)에서 운영체제에 맞는 파일을 **내려받고**, 원하면 SHA-256을 비교합니다.",
          "**설치 또는 압축 해제.** Windows는 설치 프로그램을 실행하거나 포터블 ZIP 전체를 풉니다(Python 포함). Mac은 앱을 응용 프로그램 폴더로 옮겨 그 사본을 실행합니다.",
          "시스템이 차단하면 [안내서](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)에 따라 **첫 실행을 허용**합니다. Mac은 화면 기록 권한과, 선택 텍스트 기능을 위한 손쉬운 사용 권한도 켭니다.",
          "Language packages, API에서 **엔진을 고릅니다.** Google은 키가 필요 없고, 오프라인용은 Argos Translate 또는 Hy-MT 모델을 내려받습니다.",
          "영역 번역 단축키(Windows `Ctrl+Alt+T`, Mac `Command+Option+T`)로 **사용해 봅니다**."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "필요한 사양",
        content: [
          "**지원되는 운영체제가 필요하며, 오프라인은 모델을 내려받아야 합니다.**"
        ],
        columns: [
          "항목",
          "요구 사항"
        ],
        rows: [
          {
            "항목": "Windows",
            "요구 사항": "Windows 10 또는 11, x64. 포터블 ZIP에 Python 포함"
          },
          {
            "항목": "macOS",
            "요구 사항": "13.4 이상, Apple Silicon 또는 Intel. 화면 기록 및 손쉬운 사용 권한 필요"
          },
          {
            "항목": "Linux",
            "요구 사항": "x86_64. AppImage에 실행 권한 부여 필요"
          },
          {
            "항목": "Android",
            "요구 사항": "8.0 이상, ARM64. 오버레이 및 화면 캡처 권한 필요"
          },
          {
            "항목": "오프라인 모델",
            "요구 사항": "Argos Translate 또는 Hy-MT, 미리 다운로드. 크기 미기재"
          },
          {
            "항목": "CPU, RAM, 디스크",
            "요구 사항": "데스크톱 빌드에 대해 미기재"
          }
        ],
        note: "데스크톱 빌드의 CPU, RAM, 디스크 수치는 제시되지 않습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**오프라인 번역은 내려받는 모델을 사용하며 OCR은 기기에서 실행됩니다.**",
        items: [
          "데스크톱: 패키지를 내려받은 뒤 Argos Translate와 Hy-MT가 컴퓨터에서 번역합니다.",
          "Android: ML Kit를 선택하고 원문 언어를 지정한 뒤, 오프라인 전에 언어 모델을 내려받습니다([Android 안내서](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)).",
          "API 연결은 호환되는 사용자 지정 엔드포인트를 지원하며, 이때 텍스트의 전송지는 입력한 서버에 달려 있습니다.",
          "문서에는 데스크톱용 모델 크기와 CPU, RAM, 디스크 요구 사항이 없습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: "**README의 대표 사용법:**",
        items: [
          "**게임 대사.** `Ctrl+Alt+G`를 누르고 대화창을 한 번 지정하면 대사별 번역을 봅니다.",
          "**이미지 글자 복사.** `Ctrl+Alt+C`로 영역을 그려 인식한 글자를 붙여넣습니다.",
          "**선택 텍스트 번역.** `Ctrl+Alt+Q`로 채팅 메시지를 별도 창에서 번역합니다.",
          "**문서.** TXT, Markdown, DOCX, PDF, HTML, RTF 파일을 번역합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**프로젝트 안내서와 미해결 사용자 제보에서 온 내용입니다.**",
        items: [
          "Linux: `chmod +x`로 AppImage에 실행 권한을 주거나 FUSE가 없으면 tar.gz를 씁니다. 전역 단축키는 데스크톱 설정에서 지정합니다([Linux 안내](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/LINUX.md)).",
          "사용자 제보 [#19](https://github.com/jabrailkhalil/clickntranslate/issues/19): 1.8.3 AppImage에서 Argos 모델을 추가할 때 “No package for this system”이 표시됩니다.",
          "사용자 제보 [#18](https://github.com/jabrailkhalil/clickntranslate/issues/18): macOS에서 전체 화면 앱 뒤에 번역 창이 표시될 수 있습니다.",
          "Android: 기본 OCR은 라틴, 중국어, 일본어, 한글을 지원합니다. 키릴과 아랍 문자는 다른 OCR 엔진이나 모델이 필요합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**제품 페이지, README, 개인정보처리방침 기준 기능입니다.**"
        ],
        items: [
          "**영역 번역과 전체 화면 번역.** 박스로 지정하거나 단축키를 누릅니다. Ctrl+Alt+T(Windows)나 Command+Option+T(Mac) 같은 기본 단축키는 설정에서 바꿀 수 있습니다.",
          "**동적 번역.** 대화 상자를 한 번 선택하면 새 줄이 나타날 때마다 번역이 갱신되며, 원문 위나 별도 영역에 표시됩니다.",
          "**이미지에서 글자 복사.** OCR로 이미지 속 글자를 복사해 다른 곳에 붙여 넣을 수 있습니다.",
          "**문서 입력.** TXT, Markdown, DOCX, PDF, HTML, RTF 파일을 번역할 수 있습니다.",
          "**엔진 선택.** Google 번역은 키가 필요 없으며, 언어 팩 및 API에서 직접 API 키를 추가하거나 오프라인 Argos Translate와 Hy-MT 모델을 쓸 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**2026년 10월 24일부터 시행되는 데스크톱 개인정보 처리방침은 앱에 계정, 광고, 분석, 개발자가 운영하는 원격 측정이 없다고 밝힙니다.** 화면 이미지는 사용자가 동작을 시작한 뒤에만 캡처되며, 로컬 OCR 엔진이 기기에서 처리합니다. 복사·번역 기록은 선택 사항이며 로컬에 저장됩니다([방침](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) 기준).",
          "온라인 엔진을 선택하면 번역할 텍스트가 해당 제공업체로 전송됩니다. 방침에는 Google 번역, MyMemory, Lingva, LibreTranslate 인스턴스와 사용자가 설정하는 API 연결이 나옵니다. 비전 API에서 이미지 입력을 켜면 선택한 이미지도 함께 전송됩니다. Argos Translate와 Hy-MT는 패키지를 내려받은 뒤 기기에서 번역합니다. 네트워크는 업데이트 확인(Microsoft Store 빌드 제외)과 OCR·번역 파일의 선택적 다운로드에도 쓰입니다. clickn.dev 웹사이트는 자체 [개인정보 페이지](https://clickn.dev/en/privacy/)에 따라 방문 분석을 사용하며, 앱과는 별개입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발사의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**외국어 게임과 앱을 읽어야 하는 분**으로, 무료 화면 번역기를 찾고 OCR 오류를 감수할 수 있는 분.",
          "**개인정보를 중시하는 분**으로, 오프라인 모델을 내려받고 번역 전에 엔진을 확인할 수 있는 분.",
          "**서명되지 않은 빌드를 받아들일 수 있는 분**으로, 첫 실행 때 보안 안내를 직접 승인할 수 있는 분."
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
            "앱": "[LunaTranslator](/ko/power-local-llm/lunatranslator-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "핵심 차이": "비주얼 노벨 번역기: 텍스트 훅 또는 OCR, 오프라인·온라인 엔진, llama.cpp 패널 내장"
          },
          {
            "앱": "[STranslate](/ko/power-local-llm/stranslate-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "선택한 텍스트와 스크린샷을 플러그인으로 번역하며 로컬 MTranServer나 Ollama도 사용 가능"
          },
          {
            "앱": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "내려받는 언어 패키지를 쓰는 오프라인 Python 라이브러리. 이 앱의 오프라인 엔진 중 하나"
          }
        ],
        note: "최신 지원 플랫폼과 라이선스는 각 앱의 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "오프라인에서 사용할 수 있습니까?",
            a: "가능합니다. 개발사에 따르면 인식 언어와 오프라인 모델을 내려받으면 되며, 온라인 제공업체는 계속 인터넷이 필요합니다."
          },
          {
            q: "캡처 보호가 있는 게임의 글자도 읽습니까?",
            a: "항상 그렇지는 않습니다. 개발사는 캡처 제한이 접근을 막을 수 있고 창 모드나 테두리 없는 모드가 필요할 수 있다고 밝혔으며, 안티치트에 대해서는 언급하지 않습니다."
          },
          {
            q: "Windows나 macOS에서 경고가 뜨는 이유는 무엇입니까?",
            a: "안내서에 따르면 Windows와 Mac 빌드는 자체 서명 인증서를 사용하고 Mac 앱은 Apple 공증을 받지 않았기 때문입니다."
          },
          {
            q: "Click'n'Translate는 무료입니까?",
            a: "무료이며 GPL-3.0으로 공개되어 있습니다. 직접 연결한 API 제공업체는 요금을 받을 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "게임 대사를 따라 번역하고, 이미지에서 글자를 복사하며, 모델을 받은 뒤 오프라인으로도 쓸 수 있는 무료 화면 번역기를 찾는다면 Click’n’Translate가 알맞습니다. 민감한 텍스트를 번역하기 전에 엔진을 고르고, 자체 서명 빌드이므로 Windows와 Mac의 첫 실행 경고를 예상하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[제품 페이지](https://translate.clickn.dev/en/)",
          "[README와 저장소](https://github.com/jabrailkhalil/clickntranslate)",
          "[1.8.3 릴리스](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3)",
          "[설치 안내서](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/guides/setup.en.md)",
          "[데스크톱 개인정보처리방침(2026년 10월 24일 시행)](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)",
          "[Android 안내서](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/ANDROID.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LunaTranslator 리뷰](/ko/power-local-llm/lunatranslator-review) - OCR과 로컬 모델을 지원하는 비주얼 노벨 번역기.",
          "[STranslate 리뷰](/ko/power-local-llm/stranslate-review) - 텍스트와 스크린샷용 Windows 번역기.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) - 오프라인 번역 라이브러리.",
          "[GameStringer 리뷰](/ko/power-local-llm/gamestringer-review) - Ollama 또는 LM Studio를 쓰는 게임 번역.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) - 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
