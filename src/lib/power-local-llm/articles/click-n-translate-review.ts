// Click'n'Translate Review: Screen Translator With Offline Mode
// Slug: click-n-translate-review
// Companion to: lunatranslator-review, stranslate-review, argos-translate-review, gamestringer-review
// Sources (all read 2026-12-25, no hands-on testing): translate.clickn.dev (/en/ and /en/how-it-works/), the jabrailkhalil/clickntranslate README,
// release page v1.8.3 (2026-12-01, asset list), docs/PRIVACY.md (effective 2026-10-24), clickn.dev/en/privacy (website analytics only).
// Free everywhere, no prices: non-EN blocks carry no currency figures. No HQ country stated anywhere (policy names "Jabrail Digital", no address).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://translate.clickn.dev/",
    "nugget": {
      "angle": "offline translation needs a separate model download",
      "fact": "The README says Google Translate works without a key and that offline desktop translation needs a language model downloaded in Settings, Engines and API.",
      "sourceUrl": "https://github.com/jabrailkhalil/clickntranslate",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Click'n'Translate Review: Screen Translator With Offline Mode",
    "seoTitle": "Click'n'Translate: Offline Mode Needs a Model Download",
    "intro": "Click'n'Translate is a free screen translator and OCR tool for Windows, macOS, Linux and Android, published as open source under GPL-3.0. This review reflects its product page, README, privacy policy and the version 1.8.3 release of 1 December 2026, checked on 25 December 2026. PromptQuorum has not installed or tested it.",
    "metaDescription": "Click'n'Translate translates games and apps from the screen. Google works without a key, but offline mode needs a model download. Limits and alternatives.",
    "twitterDescription": "Click'n'Translate translates games and apps from the screen. Google works without a key, but offline mode needs a model download. Limits and alternatives.",
    "audience": "People who want to translate game dialogue, images and app text on screen and need to know what stays on the device, what is sent online and which builds are unsigned.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Click'n'Translate review",
    "targetKeywords": [
      "click'n'translate review",
      "screen translator for games",
      "offline screen translation",
      "ocr translate games windows",
      "argos translate hy-mt offline",
      "click n translate download"
    ],
    "leadAnswerBlock": "**Click'n'Translate (version 1.8.3, released 1 December 2026) is a free, GPL-3.0 screen translator for Windows, macOS, Linux and Android that reads text from the screen with on-device OCR, according to its maker.** **The translation step is online by default; offline translation needs a separately downloaded Argos Translate or Hy-MT model.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Click'n'Translate translate without sending text online?",
        "answer": "According to its maker, yes: after you download recognition languages and an Argos Translate or Hy-MT model, desktop translation runs on your device. Out of the box, Google Translate works without a key, and online engines receive the text you translate.",
        "bullets": [
          "Runs on Windows 10 or 11 (x64), macOS 13.4 or newer, Linux (x86_64) and Android 8.0 or newer (ARM64).",
          "Free, with no account and no ads, per the product page.",
          "OCR runs on your computer; the page lists Windows OCR, Apple Vision and Tesseract.",
          "Per the product page, Windows and Mac builds use a self-signed certificate, and the Mac app is not notarized."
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
        "label": "Before You Install Click'n'Translate",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Click'n'Translate?",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "Click'n'Translate is a free, open-source app that reads text from your screen and translates it, online or with downloaded offline models."
          },
          {
            "type": "plain-terms",
            "text": "You draw a box around text in a game, image or app, or press a shortcut for the whole screen, and a translation appears; whether the text leaves your device depends on the engine you pick."
          }
        ],
        "items": [
          "Maintenance: version 1.8.3 was released on 1 December 2026, within three months of this review, so no stale-project warning applies.",
          "License: GPL-3.0; the product page states no account, no ads and a free download.",
          "Offline: Argos Translate and Hy-MT models must be downloaded first; the page gives no sizes or hardware needs.",
          "Signing: per the product page, Windows and Mac builds use a self-signed \"jabrailkhalil\" certificate, so security warnings are expected.",
          "Basis: product page, README, privacy policy and release page, read on 25 December 2026, with no hands-on testing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked Click'n'Translate. Translation quality, OCR accuracy and offline behaviour below are the maker's statements."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Click'n'Translate",
        "content": "**Click'n'Translate sends text to an online service unless you switch to an offline engine, so check the engine setting before translating anything private.**",
        "items": [
          "What the page does not lead with: the [README](https://github.com/jabrailkhalil/clickntranslate) says Google works without a key and that offline desktop translation needs a language model downloaded in Settings, Engines and API.",
          "Known limit: the [product page](https://translate.clickn.dev/en/) says accuracy depends on font and image quality, and that capture restrictions can block games; borderless or windowed mode may be needed.",
          "Be careful: per the [product page](https://translate.clickn.dev/en/), Windows and Mac builds use a self-signed certificate, Windows may show a SmartScreen warning and the Mac app needs approval in System Settings; a SHA-256 match checks the file, not antivirus approval.",
          "Alternatives: [LunaTranslator](/power-local-llm/lunatranslator-review), [STranslate](/power-local-llm/stranslate-review) or [Argos Translate](/power-local-llm/argos-translate-review).",
          "What this page adds: the local and online parts separated, the platform builds and the unsigned-build facts in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Click'n'Translate."
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "What Is Click'n'Translate?",
        "content": [
          "**Click'n'Translate is a desktop and Android app that translates text on your screen, in images and in selected text.** The product page describes it as a screen translator and OCR tool for games and apps; the privacy policy names Jabrail Digital as publisher, and the code lives at [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "You draw a box around on-screen text, copy text from an image, translate selected text in a separate window, follow changing dialogue with dynamic translation, or translate TXT, Markdown, DOCX, PDF, HTML and RTF files. Per the page, recognition runs locally, and translation is online or offline depending on the engine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Click'n'Translate is a free download for Windows, macOS, Linux and Android from the project's GitHub release page, linked from the product page.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Windows 10/11 (x64)",
            "Download": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "System": "Mac, Apple Silicon (macOS 13.4+)",
            "Download": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "System": "Mac, Intel (macOS 13.4+)",
            "Download": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "System": "Linux (x86_64)",
            "Download": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "System": "Android 8.0+ (ARM64)",
            "Download": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "System": "Website",
            "Download": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "System": "Privacy policy",
            "Download": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "System": "Source code",
            "Download": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        "note": "Version reviewed: 1.8.3, published on 1 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. Portable ZIP and tar.gz builds and a SHA-256 checksum file sit on the same page; Microsoft Store editions update through the Store."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Click'n'Translate needs a supported operating system and, for offline use, extra downloads whose sizes the page does not state.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What the sources say": "Windows 10 or 11, x64; portable ZIP includes Python"
          },
          {
            "Item": "macOS",
            "What the sources say": "13.4 or newer, Apple Silicon or Intel; Screen Recording and Accessibility permissions"
          },
          {
            "Item": "Linux",
            "What the sources say": "x86_64; AppImage must be made executable"
          },
          {
            "Item": "Android",
            "What the sources say": "8.0 or newer, ARM64; overlay and screen-capture permission"
          },
          {
            "Item": "Offline models",
            "What the sources say": "Argos Translate or Hy-MT, downloaded first; sizes not stated"
          },
          {
            "Item": "CPU, RAM, disk",
            "What the sources say": "Not stated for the desktop builds"
          }
        ],
        "note": "The page does not say which OCR engine is the default on each system, and it does not describe how game frames are captured."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the product page, README or privacy policy; none has been tested.**"
        ],
        "items": [
          "**Area and full-screen translation.** Draw a box or press a shortcut; default shortcuts such as Ctrl+Alt+T (Windows) or Command+Option+T (Mac) can be changed in Settings.",
          "**Dynamic translation.** Select a dialogue box once and the translation updates as new lines appear, shown over the original or in a separate area.",
          "**Copy text from images.** OCR copies text out of an image so you can paste it elsewhere.",
          "**Document input.** TXT, Markdown, DOCX, PDF, HTML and RTF files can be translated.",
          "**Engine choice.** Google Translate needs no key; you can add your own API key under Language packages, API, or use the offline Argos Translate and Hy-MT models."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The desktop privacy policy, effective 24 October 2026, says the app has no account, advertising, analytics or developer-operated telemetry.** Screen images are captured only after you start an action, and local OCR engines process them on the device. Copy and translation histories are optional and stored locally, per [the policy](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "When an online engine is selected, the text you translate goes to that provider; the policy names Google Translate, MyMemory, Lingva and LibreTranslate instances, plus API connections you configure. If you enable image input for a vision API, the selected image is sent too. Argos Translate and Hy-MT translate on the device once their packages are downloaded. Network access is also used for update checks (outside the Microsoft Store build) and optional downloads of OCR and translation files. The website at clickn.dev uses visitor analytics under its own [privacy page](https://clickn.dev/en/privacy/), which is separate from the app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's declarations, not audit results. PromptQuorum has not inspected the app's network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Gamers and readers of foreign-language apps** who want a free on-screen translator and can tolerate OCR mistakes.",
          "**Privacy-minded users** willing to download an offline model and check the engine setting before translating.",
          "**People who accept unsigned builds** and are comfortable approving a security prompt on first launch."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Translation and OCR quality.** The page says accuracy depends on font and image quality; PromptQuorum ran no translations and found no benchmark.",
          "**Offline models.** The page names Argos Translate and Hy-MT but gives no sizes, sources or language coverage.",
          "**Hardware needs.** No CPU, RAM or disk requirement is stated for the desktop builds.",
          "**Network behaviour.** PromptQuorum did not inspect traffic or test the app with the network off.",
          "**Game compatibility.** The page says capture restrictions can block access and names no anti-cheat policy."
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
            "App": "[LunaTranslator](/power-local-llm/lunatranslator-review)",
            "Platforms": "Windows",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Visual novel translator: text hooks or OCR, offline or online engines, built-in llama.cpp panel"
          },
          {
            "App": "[STranslate](/power-local-llm/stranslate-review)",
            "Platforms": "Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Translates selected text and screenshots through plugins, including local MTranServer or Ollama"
          },
          {
            "App": "[Argos Translate](/power-local-llm/argos-translate-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline Python library with downloadable language packages; one of this app's offline engines"
          }
        ],
        "note": "Check current platforms and licenses on each app's own page; none was tested against Click'n'Translate."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does it work offline?",
            "a": "The product page says yes, after you download the recognition languages and an Argos Translate or Hy-MT model; online providers still need internet. PromptQuorum did not test offline use."
          },
          {
            "q": "Will it read text in games with capture protection?",
            "a": "The page says capture restrictions can prevent access and that borderless or windowed mode may be needed. It makes no statement about anti-cheat systems."
          },
          {
            "q": "Why does Windows or macOS warn me?",
            "a": "Per the product page, the Windows and Mac builds use a self-signed certificate and the Mac app is not notarized by Apple, so SmartScreen, Defender or Gatekeeper may warn. A matching SHA-256 value checks the file, not antivirus approval."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Click'n'Translate is a free, open-source way to translate on-screen text in games, images and apps, with on-device OCR and a documented offline option. Against that, the offline engines need a separate download with no stated size, the Windows and Mac builds are self-signed, and none of its accuracy, offline or game-compatibility claims was tested here. It suits people who want a free on-screen translator and will check the engine setting before translating private text; anyone who needs a verified, signed build should wait for independent testing."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Product page](https://translate.clickn.dev/en/) - features, engines, requirements and signing notes, checked 25 December 2026.",
          "[How it works](https://translate.clickn.dev/en/how-it-works/) - local and online parts, checked 25 December 2026.",
          "[README and repository](https://github.com/jabrailkhalil/clickntranslate) - downloads, shortcuts, license and engine setup, checked 25 December 2026.",
          "[Release 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - release date, notes and file list, checked 25 December 2026.",
          "[Desktop privacy policy](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - effective 24 October 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LunaTranslator Review](/power-local-llm/lunatranslator-review) - a visual novel translator with OCR and local models.",
          "[STranslate Review](/power-local-llm/stranslate-review) - a Windows translator for text and screenshots.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) - the offline translation library.",
          "[GameStringer Review](/power-local-llm/gamestringer-review) - game translation with Ollama or LM Studio.",
          "[Local LLM Software Directory](/directory) - the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Click'n'Translate Review: Screen Translator With Offline Mode",
      "description": "Click'n'Translate translates games and apps from the screen. Google works without a key, but offline mode needs a model download. Limits and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/click-n-translate-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who translate games, images and apps on screen"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Click'n'Translate"
        },
        {
          "@type": "Thing",
          "name": "Screen translation"
        },
        {
          "@type": "Thing",
          "name": "OCR"
        },
        {
          "@type": "Thing",
          "name": "Offline translation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/click-n-translate-review"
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
          "name": "Click'n'Translate Review: Screen Translator With Offline Mode",
          "item": "https://www.promptquorum.com/power-local-llm/click-n-translate-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Click'n'Translate Review: Bildschirmübersetzer mit Offline-Modus",
    "seoTitle": "Click'n'Translate: Offline nur mit Modell-Download",
    "intro": "Click'n'Translate ist ein kostenloses Übersetzungs- und OCR-Werkzeug für den Bildschirm unter Windows, macOS, Linux und Android, veröffentlicht als Open Source unter GPL-3.0. Dieser Beitrag gibt Produktseite, README, Datenschutzerklärung und das Release 1.8.3 vom 1. Dezember 2026 wieder, Stand 25. Dezember 2026. PromptQuorum hat das Programm weder installiert noch getestet.",
    "metaDescription": "Click'n'Translate übersetzt Spiele und Apps vom Bildschirm. Google läuft ohne Schlüssel, offline braucht es einen Modell-Download. Grenzen, Alternativen.",
    "twitterDescription": "Click'n'Translate übersetzt Spiele und Apps vom Bildschirm. Google läuft ohne Schlüssel, offline braucht es einen Modell-Download. Grenzen, Alternativen.",
    "audience": "Menschen, die Spieldialoge, Bilder und App-Texte am Bildschirm übersetzen möchten und wissen wollen, was auf dem Gerät bleibt, was online geht und welche Builds unsigniert sind.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Click'n'Translate Review",
    "targetKeywords": [
      "click'n'translate review",
      "bildschirmübersetzer für spiele",
      "offline bildschirm übersetzen",
      "ocr übersetzer spiele windows",
      "argos translate hy-mt offline",
      "click n translate download"
    ],
    "leadAnswerBlock": "**Click'n'Translate (Version 1.8.3, veröffentlicht am 1. Dezember 2026) ist ein kostenloser Bildschirmübersetzer unter GPL-3.0 für Windows, macOS, Linux und Android, der laut Hersteller Text mit OCR auf dem Gerät vom Bildschirm liest.** **Der Übersetzungsschritt läuft standardmäßig online; für Offline-Übersetzung muss ein Argos-Translate- oder Hy-MT-Modell separat heruntergeladen werden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Click'n'Translate übersetzen, ohne Text online zu senden?",
        "answer": "Laut Hersteller ja: Nach dem Download der Erkennungssprachen und eines Argos-Translate- oder Hy-MT-Modells läuft die Übersetzung am Desktop auf dem Gerät. Ab Werk funktioniert Google Translate ohne Schlüssel, und Online-Engines erhalten den zu übersetzenden Text.",
        "bullets": [
          "Läuft unter Windows 10 oder 11 (x64), macOS 13.4 oder neuer, Linux (x86_64) und Android 8.0 oder neuer (ARM64).",
          "Kostenlos, ohne Konto und ohne Werbung, laut Produktseite.",
          "Die OCR läuft auf Ihrem Rechner; die Seite nennt Windows OCR, Apple Vision und Tesseract.",
          "Laut Produktseite nutzen Windows- und Mac-Builds ein selbstsigniertes Zertifikat, die Mac-App ist nicht notarisiert."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Click'n'Translate installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Click'n'Translate?",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "Click'n'Translate ist eine kostenlose Open-Source-App, die Text vom Bildschirm liest und übersetzt, online oder mit heruntergeladenen Offline-Modellen."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen einen Rahmen um Text in einem Spiel, Bild oder einer App oder drücken ein Tastenkürzel für den ganzen Bildschirm, und eine Übersetzung erscheint; ob der Text Ihr Gerät verlässt, hängt von der gewählten Engine ab."
          }
        ],
        "items": [
          "Pflege: Version 1.8.3 erschien am 1. Dezember 2026, innerhalb von drei Monaten vor diesem Beitrag, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Lizenz: GPL-3.0; die Produktseite nennt kein Konto, keine Werbung und einen kostenlosen Download.",
          "Offline: Argos-Translate- und Hy-MT-Modelle müssen zuvor heruntergeladen werden; die Seite nennt weder Größen noch Hardwarebedarf.",
          "Signatur: Laut Produktseite nutzen Windows- und Mac-Builds ein selbstsigniertes Zertifikat „jabrailkhalil“, Sicherheitswarnungen sind daher zu erwarten.",
          "Grundlage: Produktseite, README, Datenschutzerklärung und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Click'n'Translate weder installiert noch ausgeführt oder gemessen. Übersetzungsqualität, OCR-Genauigkeit und Offline-Verhalten unten sind Aussagen des Herstellers."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Click'n'Translate installieren",
        "content": "**Click'n'Translate sendet Text an einen Online-Dienst, solange Sie nicht auf eine Offline-Engine umstellen. Prüfen Sie die Engine-Einstellung, bevor Sie Privates übersetzen.**",
        "items": [
          "Was die Seite nicht voranstellt: Laut [README](https://github.com/jabrailkhalil/clickntranslate) funktioniert Google ohne Schlüssel, und die Offline-Übersetzung am Desktop braucht ein Sprachmodell, das unter Einstellungen, Engines und API heruntergeladen wird.",
          "Bekannte Grenze: Laut [Produktseite](https://translate.clickn.dev/en/) hängt die Genauigkeit von Schriftart und Bildqualität ab, und Aufnahmebeschränkungen können Spiele blockieren; ein randloser oder Fenstermodus kann nötig sein.",
          "Vorsicht: Laut [Produktseite](https://translate.clickn.dev/en/) nutzen Windows- und Mac-Builds ein selbstsigniertes Zertifikat, Windows kann eine SmartScreen-Warnung zeigen und die Mac-App braucht eine Freigabe in den Systemeinstellungen; ein passender SHA-256-Wert prüft die Datei, nicht die Virenfreigabe.",
          "Alternativen: [LunaTranslator](/de/power-local-llm/lunatranslator-review), [STranslate](/de/power-local-llm/stranslate-review) oder [Argos Translate](/de/power-local-llm/argos-translate-review).",
          "Was diese Seite ergänzt: die lokalen und Online-Teile getrennt, die Builds je Plattform und die Fakten zu unsignierten Builds an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Click'n'Translate nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "Was ist Click'n'Translate?",
        "content": [
          "**Click'n'Translate ist eine Desktop- und Android-App, die Text auf dem Bildschirm, in Bildern und in markiertem Text übersetzt.** Die Produktseite beschreibt sie als Bildschirmübersetzer und OCR-Werkzeug für Spiele und Apps; die Datenschutzerklärung nennt Jabrail Digital als Herausgeber, der Code liegt bei [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Sie ziehen einen Rahmen um Text auf dem Bildschirm, kopieren Text aus einem Bild, übersetzen markierten Text in einem eigenen Fenster, verfolgen wechselnde Dialoge mit der dynamischen Übersetzung oder übersetzen TXT-, Markdown-, DOCX-, PDF-, HTML- und RTF-Dateien. Laut Seite läuft die Erkennung lokal, die Übersetzung online oder offline je nach Engine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Click'n'Translate ist ein kostenloser Download für Windows, macOS, Linux und Android von der GitHub-Release-Seite des Projekts, verlinkt von der Produktseite.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Windows 10/11 (x64)",
            "Download": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "System": "Mac, Apple Silicon (macOS 13.4+)",
            "Download": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "System": "Mac, Intel (macOS 13.4+)",
            "Download": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "System": "Linux (x86_64)",
            "Download": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "System": "Android 8.0+ (ARM64)",
            "Download": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "System": "Website",
            "Download": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "System": "Datenschutzerklärung",
            "Download": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "System": "Quellcode",
            "Download": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        "note": "Geprüfte Version: 1.8.3, laut GitHub-Release-Seite am 1. Dezember 2026 veröffentlicht; das ist zum Prüfzeitpunkt das jüngste Upstream-Update. Portable-ZIP- und tar.gz-Builds sowie eine SHA-256-Prüfsummendatei liegen auf derselben Seite; Microsoft-Store-Ausgaben aktualisieren sich über den Store."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**Click'n'Translate braucht ein unterstütztes Betriebssystem und für die Offline-Nutzung zusätzliche Downloads, deren Größe die Seite nicht nennt.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Was die Quellen sagen": "Windows 10 oder 11, x64; Portable-ZIP enthält Python"
          },
          {
            "Punkt": "macOS",
            "Was die Quellen sagen": "13.4 oder neuer, Apple Silicon oder Intel; Berechtigungen für Bildschirmaufnahme und Bedienungshilfen"
          },
          {
            "Punkt": "Linux",
            "Was die Quellen sagen": "x86_64; die AppImage muss ausführbar gemacht werden"
          },
          {
            "Punkt": "Android",
            "Was die Quellen sagen": "8.0 oder neuer, ARM64; Berechtigung für Overlay und Bildschirmaufnahme"
          },
          {
            "Punkt": "Offline-Modelle",
            "Was die Quellen sagen": "Argos Translate oder Hy-MT, zuvor heruntergeladen; Größen nicht genannt"
          },
          {
            "Punkt": "CPU, RAM, Festplatte",
            "Was die Quellen sagen": "Für die Desktop-Builds nicht genannt"
          }
        ],
        "note": "Die Seite sagt nicht, welche OCR-Engine auf welchem System Standard ist, und beschreibt nicht, wie Spielbilder erfasst werden."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt von der Produktseite, aus dem README oder der Datenschutzerklärung; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Bereichs- und Vollbildübersetzung.** Rahmen ziehen oder Tastenkürzel drücken; Standardkürzel wie Strg+Alt+T (Windows) oder Befehl+Option+T (Mac) lassen sich in den Einstellungen ändern.",
          "**Dynamische Übersetzung.** Sie wählen ein Dialogfeld einmal aus, und die Übersetzung aktualisiert sich, sobald neue Zeilen erscheinen, über dem Original oder in einem eigenen Bereich.",
          "**Text aus Bildern kopieren.** Die OCR kopiert Text aus einem Bild, damit Sie ihn anderswo einfügen können.",
          "**Dokumenteingabe.** TXT-, Markdown-, DOCX-, PDF-, HTML- und RTF-Dateien lassen sich übersetzen.",
          "**Engine-Auswahl.** Google Translate braucht keinen Schlüssel; unter Sprachpakete, API tragen Sie einen eigenen API-Schlüssel ein oder nutzen die Offline-Modelle Argos Translate und Hy-MT."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Datenschutzerklärung für den Desktop, gültig ab 24. Oktober 2026, nennt kein Konto, keine Werbung, keine Analyse und keine vom Entwickler betriebene Telemetrie.** Bildschirmbilder werden nur erfasst, nachdem Sie eine Aktion starten, und lokale OCR-Engines verarbeiten sie auf dem Gerät. Kopier- und Übersetzungsverläufe sind optional und werden lokal gespeichert, laut [Erklärung](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Ist eine Online-Engine gewählt, geht der zu übersetzende Text an diesen Anbieter; die Erklärung nennt Google Translate, MyMemory, Lingva und LibreTranslate-Instanzen sowie von Ihnen eingerichtete API-Verbindungen. Aktivieren Sie die Bildeingabe für eine Vision-API, wird auch das ausgewählte Bild gesendet. Argos Translate und Hy-MT übersetzen auf dem Gerät, sobald ihre Pakete heruntergeladen sind. Netzzugriff dient außerdem Update-Prüfungen (außer im Microsoft-Store-Build) und optionalen Downloads von OCR- und Übersetzungsdateien. Die Website clickn.dev nutzt Besucheranalyse nach ihrer eigenen [Datenschutzseite](https://clickn.dev/en/privacy/), getrennt von der App."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Erklärungen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Spielende und Lesende fremdsprachiger Apps**, die einen kostenlosen Bildschirmübersetzer suchen und OCR-Fehler hinnehmen.",
          "**Datenschutzbewusste Nutzer**, die ein Offline-Modell herunterladen und vor dem Übersetzen die Engine-Einstellung prüfen.",
          "**Menschen, die unsignierte Builds akzeptieren** und beim ersten Start eine Sicherheitsabfrage bestätigen können."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Übersetzungs- und OCR-Qualität.** Die Seite sagt, die Genauigkeit hänge von Schriftart und Bildqualität ab; PromptQuorum hat nichts übersetzt und keinen Benchmark gefunden.",
          "**Offline-Modelle.** Die Seite nennt Argos Translate und Hy-MT, aber weder Größen noch Quellen oder Sprachabdeckung.",
          "**Hardwarebedarf.** Für die Desktop-Builds ist weder CPU-, RAM- noch Plattenbedarf genannt.",
          "**Netzwerkverhalten.** PromptQuorum hat weder den Datenverkehr untersucht noch die App ohne Netz getestet.",
          "**Spielekompatibilität.** Die Seite sagt, Aufnahmebeschränkungen könnten den Zugriff blockieren, und nennt keine Anti-Cheat-Regel."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[LunaTranslator](/de/power-local-llm/lunatranslator-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Visual-Novel-Übersetzer: Text-Hooks oder OCR, Offline- oder Online-Engines, eingebautes llama.cpp-Panel"
          },
          {
            "App": "[STranslate](/de/power-local-llm/stranslate-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Übersetzt markierten Text und Screenshots über Plugins, auch mit lokalem MTranServer oder Ollama"
          },
          {
            "App": "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Offline-Python-Bibliothek mit ladbaren Sprachpaketen; eine der Offline-Engines dieser App"
          }
        ],
        "note": "Aktuelle Plattformen und Lizenzen finden Sie auf der Seite der jeweiligen App; keine davon wurde gegen Click'n'Translate getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert es offline?",
            "a": "Die Produktseite sagt ja, nachdem Sie die Erkennungssprachen und ein Argos-Translate- oder Hy-MT-Modell heruntergeladen haben; Online-Anbieter brauchen weiterhin Internet. PromptQuorum hat die Offline-Nutzung nicht getestet."
          },
          {
            "q": "Liest es Text in Spielen mit Aufnahmeschutz?",
            "a": "Die Seite sagt, Aufnahmebeschränkungen könnten den Zugriff verhindern und ein randloser oder Fenstermodus könne nötig sein. Zu Anti-Cheat-Systemen macht sie keine Aussage."
          },
          {
            "q": "Warum warnen Windows oder macOS?",
            "a": "Laut Produktseite nutzen die Windows- und Mac-Builds ein selbstsigniertes Zertifikat, und die Mac-App ist nicht von Apple notarisiert, daher können SmartScreen, Defender oder Gatekeeper warnen. Ein passender SHA-256-Wert prüft die Datei, nicht die Virenfreigabe."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Click'n'Translate ist eine kostenlose Open-Source-Möglichkeit, Text auf dem Bildschirm in Spielen, Bildern und Apps zu übersetzen, mit OCR auf dem Gerät und einer dokumentierten Offline-Option. Dagegen brauchen die Offline-Engines einen separaten Download ohne genannte Größe, die Windows- und Mac-Builds sind selbstsigniert, und keine Aussage zu Genauigkeit, Offline-Betrieb oder Spielekompatibilität wurde hier getestet. Es eignet sich für Menschen, die einen kostenlosen Bildschirmübersetzer suchen und vor dem Übersetzen privater Texte die Engine-Einstellung prüfen; wer einen geprüften, signierten Build braucht, sollte auf unabhängige Tests warten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite](https://translate.clickn.dev/en/) - Funktionen, Engines, Anforderungen und Hinweise zur Signatur, geprüft am 25. Dezember 2026.",
          "[So funktioniert es](https://translate.clickn.dev/en/how-it-works/) - lokale und Online-Teile, geprüft am 25. Dezember 2026.",
          "[README und Repository](https://github.com/jabrailkhalil/clickntranslate) - Downloads, Tastenkürzel, Lizenz und Engine-Einrichtung, geprüft am 25. Dezember 2026.",
          "[Release 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - Veröffentlichungsdatum, Hinweise und Dateiliste, geprüft am 25. Dezember 2026.",
          "[Datenschutzerklärung für den Desktop](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - gültig ab 24. Oktober 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Click'n'Translate: análisis del traductor de pantalla con modo sin conexión",
    "seoTitle": "Click'n'Translate: sin conexión exige bajar un modelo",
    "intro": "Click'n'Translate es una herramienta gratuita de traducción y OCR de pantalla para Windows, macOS, Linux y Android, publicada como código abierto con licencia GPL-3.0. Este análisis recoge su página de producto, el README, la política de privacidad y la versión 1.8.3 del 1 de diciembre de 2026, consultados el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Click'n'Translate traduce juegos y apps desde la pantalla. Google va sin clave, pero sin conexión hay que descargar un modelo. Límites y alternativas.",
    "twitterDescription": "Click'n'Translate traduce juegos y apps desde la pantalla. Google va sin clave, pero sin conexión hay que descargar un modelo. Límites y alternativas.",
    "audience": "Personas que quieren traducir diálogos de juegos, imágenes y textos de apps en pantalla y necesitan saber qué se queda en el equipo, qué se envía en línea y qué compilaciones no están firmadas.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Click'n'Translate",
    "targetKeywords": [
      "análisis click'n'translate",
      "traductor de pantalla para juegos",
      "traducir pantalla sin conexión",
      "ocr traducir juegos windows",
      "argos translate hy-mt sin conexión",
      "descargar click n translate"
    ],
    "leadAnswerBlock": "**Click'n'Translate (versión 1.8.3, publicada el 1 de diciembre de 2026) es un traductor de pantalla gratuito con licencia GPL-3.0 para Windows, macOS, Linux y Android que, según su autor, lee el texto de la pantalla con OCR en el propio equipo.** **El paso de traducción es en línea por defecto; para traducir sin conexión hay que descargar aparte un modelo de Argos Translate o Hy-MT.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Click'n'Translate traducir sin enviar texto en línea?",
        "answer": "Según su autor, sí: tras descargar los idiomas de reconocimiento y un modelo de Argos Translate o Hy-MT, la traducción de escritorio se ejecuta en tu dispositivo. De fábrica, Google Translate funciona sin clave y los motores en línea reciben el texto que traduces.",
        "bullets": [
          "Funciona en Windows 10 u 11 (x64), macOS 13.4 o posterior, Linux (x86_64) y Android 8.0 o posterior (ARM64).",
          "Gratuita, sin cuenta y sin anuncios, según la página de producto.",
          "El OCR se ejecuta en tu equipo; la página cita Windows OCR, Apple Vision y Tesseract.",
          "Según la página de producto, las compilaciones de Windows y Mac usan un certificado autofirmado y la app de Mac no está notarizada."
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
        "label": "Antes de instalar Click'n'Translate",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Click'n'Translate?",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Click'n'Translate es una app gratuita de código abierto que lee el texto de tu pantalla y lo traduce, en línea o con modelos sin conexión descargados."
          },
          {
            "type": "plain-terms",
            "text": "Dibujas un recuadro sobre el texto de un juego, una imagen o una app, o pulsas un atajo para toda la pantalla, y aparece una traducción; que el texto salga de tu dispositivo depende del motor que elijas."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.8.3 se publicó el 1 de diciembre de 2026, dentro de los tres meses previos a este análisis, así que no hay aviso de proyecto abandonado.",
          "Licencia: GPL-3.0; la página de producto indica que no hay cuenta ni anuncios y que la descarga es gratuita.",
          "Sin conexión: los modelos de Argos Translate y Hy-MT se descargan antes; la página no da tamaños ni requisitos de hardware.",
          "Firma: según la página de producto, las compilaciones de Windows y Mac usan un certificado autofirmado «jabrailkhalil», así que son de esperar avisos de seguridad.",
          "Base: página de producto, README, política de privacidad y página de la versión, leídos el 25 de diciembre de 2026, sin pruebas prácticas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido Click'n'Translate. La calidad de traducción, la precisión del OCR y el comportamiento sin conexión que se describen son declaraciones del autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Click'n'Translate",
        "content": "**Click'n'Translate envía texto a un servicio en línea mientras no cambies a un motor sin conexión; revisa el ajuste del motor antes de traducir algo privado.**",
        "items": [
          "Lo que la página no destaca: según el [README](https://github.com/jabrailkhalil/clickntranslate), Google funciona sin clave y la traducción de escritorio sin conexión exige descargar un modelo de idioma en Ajustes, Motores y API.",
          "Límite conocido: según la [página de producto](https://translate.clickn.dev/en/), la precisión depende de la fuente y de la calidad de la imagen, y las restricciones de captura pueden bloquear juegos; puede hacer falta el modo sin bordes o en ventana.",
          "Precaución: según la [página de producto](https://translate.clickn.dev/en/), las compilaciones de Windows y Mac usan un certificado autofirmado, Windows puede mostrar un aviso de SmartScreen y la app de Mac necesita aprobación en Ajustes del Sistema; una suma SHA-256 correcta verifica el archivo, no la aprobación del antivirus.",
          "Alternativas: [LunaTranslator](/es/power-local-llm/lunatranslator-review), [STranslate](/es/power-local-llm/stranslate-review) o [Argos Translate](/es/power-local-llm/argos-translate-review).",
          "Qué aporta esta página: las partes locales y en línea por separado, las compilaciones por plataforma y los datos sobre compilaciones sin firmar en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Click'n'Translate."
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "¿Qué es Click'n'Translate?",
        "content": [
          "**Click'n'Translate es una app de escritorio y Android que traduce el texto de la pantalla, de las imágenes y del texto seleccionado.** La página de producto la describe como traductor de pantalla y herramienta de OCR para juegos y apps; la política de privacidad nombra a Jabrail Digital como editor y el código está en [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Dibujas un recuadro sobre el texto en pantalla, copias texto de una imagen, traduces texto seleccionado en otra ventana, sigues diálogos cambiantes con la traducción dinámica o traduces archivos TXT, Markdown, DOCX, PDF, HTML y RTF. Según la página, el reconocimiento es local y la traducción es en línea o sin conexión según el motor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**Click'n'Translate se descarga gratis para Windows, macOS, Linux y Android desde la página de versiones de GitHub del proyecto, enlazada desde la página de producto.**"
        ],
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "Windows 10/11 (x64)",
            "Descarga": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "Sistema": "Mac, Apple Silicon (macOS 13.4+)",
            "Descarga": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "Sistema": "Mac, Intel (macOS 13.4+)",
            "Descarga": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "Sistema": "Linux (x86_64)",
            "Descarga": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "Sistema": "Android 8.0+ (ARM64)",
            "Descarga": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "Sistema": "Sitio web",
            "Descarga": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "Sistema": "Política de privacidad",
            "Descarga": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "Sistema": "Código fuente",
            "Descarga": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        "note": "Versión analizada: 1.8.3, publicada el 1 de diciembre de 2026 según la página de versiones de GitHub, que es la última actualización del proyecto en el momento de la consulta. En la misma página hay compilaciones portátiles ZIP y tar.gz y un archivo de sumas SHA-256; las ediciones de Microsoft Store se actualizan a través de la tienda."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Click'n'Translate necesita un sistema operativo compatible y, para el uso sin conexión, descargas adicionales cuyo tamaño la página no indica.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Qué dicen las fuentes": "Windows 10 u 11, x64; el ZIP portátil incluye Python"
          },
          {
            "Elemento": "macOS",
            "Qué dicen las fuentes": "13.4 o posterior, Apple Silicon o Intel; permisos de grabación de pantalla y accesibilidad"
          },
          {
            "Elemento": "Linux",
            "Qué dicen las fuentes": "x86_64; la AppImage debe hacerse ejecutable"
          },
          {
            "Elemento": "Android",
            "Qué dicen las fuentes": "8.0 o posterior, ARM64; permiso de superposición y de captura de pantalla"
          },
          {
            "Elemento": "Modelos sin conexión",
            "Qué dicen las fuentes": "Argos Translate o Hy-MT, descargados antes; tamaños no indicados"
          },
          {
            "Elemento": "CPU, RAM, disco",
            "Qué dicen las fuentes": "No se indican para las compilaciones de escritorio"
          }
        ],
        "note": "La página no dice qué motor de OCR es el predeterminado en cada sistema ni describe cómo se capturan los fotogramas de los juegos."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo siguiente procede de la página de producto, el README o la política de privacidad; nada se ha probado.**"
        ],
        "items": [
          "**Traducción de área y de pantalla completa.** Dibuja un recuadro o pulsa un atajo; los atajos predeterminados, como Ctrl+Alt+T (Windows) o Comando+Opción+T (Mac), se pueden cambiar en Ajustes.",
          "**Traducción dinámica.** Seleccionas un cuadro de diálogo una vez y la traducción se actualiza al aparecer líneas nuevas, sobre el original o en un área aparte.",
          "**Copiar texto de imágenes.** El OCR copia el texto de una imagen para pegarlo en otro sitio.",
          "**Entrada de documentos.** Se pueden traducir archivos TXT, Markdown, DOCX, PDF, HTML y RTF.",
          "**Elección de motor.** Google Translate no necesita clave; en Paquetes de idiomas, API puedes añadir tu propia clave o usar los modelos sin conexión Argos Translate y Hy-MT."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad de escritorio, vigente desde el 24 de octubre de 2026, dice que la app no tiene cuenta, publicidad, analítica ni telemetría operada por el desarrollador.** Las imágenes de pantalla solo se capturan después de que inicies una acción y los motores OCR locales las procesan en el dispositivo. Los historiales de copia y traducción son opcionales y se guardan en local, según [la política](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Si eliges un motor en línea, el texto que traduces va a ese proveedor; la política nombra Google Translate, MyMemory, Lingva e instancias de LibreTranslate, además de las conexiones API que configures. Si activas la entrada de imágenes para una API de visión, también se envía la imagen seleccionada. Argos Translate y Hy-MT traducen en el dispositivo una vez descargados sus paquetes. El acceso a la red también sirve para comprobar actualizaciones (salvo en la versión de Microsoft Store) y para descargas opcionales de archivos de OCR y traducción. El sitio clickn.dev usa analítica de visitas según su propia [página de privacidad](https://clickn.dev/en/privacy/), distinta de la app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Jugadores y lectores de apps en otros idiomas** que buscan un traductor de pantalla gratuito y toleran errores de OCR.",
          "**Usuarios atentos a la privacidad** dispuestos a descargar un modelo sin conexión y a revisar el motor antes de traducir.",
          "**Quienes aceptan compilaciones sin firmar** y saben aprobar un aviso de seguridad en el primer inicio."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de traducción y de OCR.** La página dice que la precisión depende de la fuente y la imagen; PromptQuorum no tradujo nada y no encontró ningún benchmark.",
          "**Modelos sin conexión.** La página nombra Argos Translate y Hy-MT, pero no da tamaños, fuentes ni idiomas cubiertos.",
          "**Requisitos de hardware.** No se indica CPU, RAM ni disco para las compilaciones de escritorio.",
          "**Comportamiento de red.** PromptQuorum no inspeccionó el tráfico ni probó la app sin conexión.",
          "**Compatibilidad con juegos.** La página dice que las restricciones de captura pueden bloquear el acceso y no menciona ninguna política anti-cheat."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[LunaTranslator](/es/power-local-llm/lunatranslator-review)",
            "Plataformas": "Windows",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Traductor de novelas visuales: ganchos de texto u OCR, motores sin conexión o en línea, panel llama.cpp integrado"
          },
          {
            "App": "[STranslate](/es/power-local-llm/stranslate-review)",
            "Plataformas": "Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Traduce texto seleccionado y capturas mediante plugins, también con MTranServer local u Ollama"
          },
          {
            "App": "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Biblioteca Python sin conexión con paquetes de idioma descargables; uno de los motores sin conexión de esta app"
          }
        ],
        "note": "Consulta las plataformas y licencias actuales en la página de cada app; ninguna se probó frente a Click'n'Translate."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona sin conexión?",
            "a": "La página de producto dice que sí, tras descargar los idiomas de reconocimiento y un modelo de Argos Translate o Hy-MT; los proveedores en línea siguen necesitando internet. PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿Lee texto en juegos con protección de captura?",
            "a": "La página dice que las restricciones de captura pueden impedir el acceso y que puede hacer falta el modo sin bordes o en ventana. No dice nada sobre sistemas anti-cheat."
          },
          {
            "q": "¿Por qué avisan Windows o macOS?",
            "a": "Según la página de producto, las compilaciones de Windows y Mac usan un certificado autofirmado y la app de Mac no está notarizada por Apple, por lo que SmartScreen, Defender o Gatekeeper pueden avisar. Una suma SHA-256 correcta verifica el archivo, no la aprobación del antivirus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Click'n'Translate es una vía gratuita y de código abierto para traducir texto en pantalla en juegos, imágenes y apps, con OCR en el dispositivo y una opción sin conexión documentada. En contra, los motores sin conexión exigen una descarga aparte sin tamaño indicado, las compilaciones de Windows y Mac están autofirmadas y ninguna de sus afirmaciones sobre precisión, uso sin conexión o compatibilidad con juegos se probó aquí. Encaja con quien busca un traductor de pantalla gratuito y revisa el motor antes de traducir texto privado; quien necesite una compilación verificada y firmada debería esperar a pruebas independientes."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de producto](https://translate.clickn.dev/en/) - funciones, motores, requisitos y notas sobre la firma, consultada el 25 de diciembre de 2026.",
          "[Cómo funciona](https://translate.clickn.dev/en/how-it-works/) - partes locales y en línea, consultada el 25 de diciembre de 2026.",
          "[README y repositorio](https://github.com/jabrailkhalil/clickntranslate) - descargas, atajos, licencia y configuración de motores, consultados el 25 de diciembre de 2026.",
          "[Versión 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - fecha, notas y lista de archivos, consultada el 25 de diciembre de 2026.",
          "[Política de privacidad de escritorio](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - vigente desde el 24 de octubre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Avis sur Click'n'Translate : traducteur d'écran avec mode hors ligne",
    "seoTitle": "Click'n'Translate : hors ligne, modèle à télécharger",
    "intro": "Click'n'Translate est un outil gratuit de traduction et d'OCR d'écran pour Windows, macOS, Linux et Android, publié en open source sous licence GPL-3.0. Cet avis reprend sa page produit, son README, sa politique de confidentialité et la version 1.8.3 du 1er décembre 2026, consultés le 25 décembre 2026. PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "Click'n'Translate traduit jeux et applis depuis l'écran. Google marche sans clé, mais le hors ligne exige un modèle à télécharger. Limites, alternatives.",
    "twitterDescription": "Click'n'Translate traduit jeux et applis depuis l'écran. Google marche sans clé, mais le hors ligne exige un modèle à télécharger. Limites, alternatives.",
    "audience": "Les personnes qui veulent traduire dialogues de jeux, images et textes d'applis à l'écran et savoir ce qui reste sur l'appareil, ce qui part en ligne et quelles versions ne sont pas signées.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Click'n'Translate",
    "targetKeywords": [
      "avis click'n'translate",
      "traducteur d'écran pour jeux",
      "traduction d'écran hors ligne",
      "ocr traduire jeux windows",
      "argos translate hy-mt hors ligne",
      "télécharger click n translate"
    ],
    "leadAnswerBlock": "**Click'n'Translate (version 1.8.3, publiée le 1er décembre 2026) est un traducteur d'écran gratuit sous GPL-3.0 pour Windows, macOS, Linux et Android, qui, selon son auteur, lit le texte de l'écran par OCR sur l'appareil.** **L'étape de traduction est en ligne par défaut ; la traduction hors ligne exige de télécharger séparément un modèle Argos Translate ou Hy-MT.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Click'n'Translate peut-il traduire sans envoyer de texte en ligne ?",
        "answer": "Selon son auteur, oui : après le téléchargement des langues de reconnaissance et d'un modèle Argos Translate ou Hy-MT, la traduction de bureau s'exécute sur votre appareil. Par défaut, Google Translate fonctionne sans clé et les moteurs en ligne reçoivent le texte que vous traduisez.",
        "bullets": [
          "Fonctionne sous Windows 10 ou 11 (x64), macOS 13.4 ou plus récent, Linux (x86_64) et Android 8.0 ou plus récent (ARM64).",
          "Gratuit, sans compte et sans publicité, selon la page produit.",
          "L'OCR s'exécute sur votre ordinateur ; la page cite Windows OCR, Apple Vision et Tesseract.",
          "Selon la page produit, les versions Windows et Mac utilisent un certificat auto-signé, et l'appli Mac n'est pas notariée."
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
        "label": "Avant d’installer Click'n'Translate",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Click'n'Translate ?",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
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
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
        "label": "Lectures associées",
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
            "text": "Click'n'Translate est une appli gratuite et open source qui lit le texte de votre écran et le traduit, en ligne ou avec des modèles hors ligne téléchargés."
          },
          {
            "type": "plain-terms",
            "text": "Vous tracez un cadre autour du texte d'un jeu, d'une image ou d'une appli, ou vous appuyez sur un raccourci pour tout l'écran, et une traduction apparaît ; que le texte quitte ou non votre appareil dépend du moteur choisi."
          }
        ],
        "items": [
          "Maintenance : la version 1.8.3 est sortie le 1er décembre 2026, dans les trois mois précédant cet avis ; aucun avertissement de projet abandonné ne s'applique.",
          "Licence : GPL-3.0 ; la page produit indique ni compte ni publicité, et un téléchargement gratuit.",
          "Hors ligne : les modèles Argos Translate et Hy-MT doivent être téléchargés au préalable ; la page ne donne ni tailles ni besoins matériels.",
          "Signature : selon la page produit, les versions Windows et Mac utilisent un certificat auto-signé « jabrailkhalil », des alertes de sécurité sont donc à prévoir.",
          "Base : page produit, README, politique de confidentialité et page de version, lus le 25 décembre 2026, sans test pratique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a ni installé, ni exécuté, ni mesuré Click'n'Translate. La qualité de traduction, la précision de l'OCR et le comportement hors ligne décrits ici sont des déclarations de l'auteur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Click'n'Translate",
        "content": "**Click'n'Translate envoie le texte à un service en ligne tant que vous ne passez pas à un moteur hors ligne ; vérifiez le réglage du moteur avant de traduire quoi que ce soit de privé.**",
        "items": [
          "Ce que la page ne met pas en avant : selon le [README](https://github.com/jabrailkhalil/clickntranslate), Google fonctionne sans clé et la traduction de bureau hors ligne exige un modèle de langue téléchargé dans Paramètres, Moteurs et API.",
          "Limite connue : selon la [page produit](https://translate.clickn.dev/en/), la précision dépend de la police et de la qualité d'image, et les restrictions de capture peuvent bloquer des jeux ; un mode sans bordure ou fenêtré peut être nécessaire.",
          "Prudence : selon la [page produit](https://translate.clickn.dev/en/), les versions Windows et Mac utilisent un certificat auto-signé, Windows peut afficher un avertissement SmartScreen et l'appli Mac demande une approbation dans Réglages Système ; une somme SHA-256 correcte vérifie le fichier, pas l'aval d'un antivirus.",
          "Alternatives : [LunaTranslator](/fr/power-local-llm/lunatranslator-review), [STranslate](/fr/power-local-llm/stranslate-review) ou [Argos Translate](/fr/power-local-llm/argos-translate-review).",
          "Ce que cette page apporte : les parties locales et en ligne séparées, les versions par plateforme et les faits sur les versions non signées au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Click'n'Translate."
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "Qu’est-ce que Click'n'Translate ?",
        "content": [
          "**Click'n'Translate est une appli de bureau et Android qui traduit le texte de l'écran, des images et du texte sélectionné.** La page produit la décrit comme un traducteur d'écran et un outil d'OCR pour jeux et applis ; la politique de confidentialité nomme Jabrail Digital comme éditeur, et le code se trouve sur [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Vous tracez un cadre autour du texte à l'écran, copiez le texte d'une image, traduisez un texte sélectionné dans une fenêtre séparée, suivez des dialogues changeants avec la traduction dynamique ou traduisez des fichiers TXT, Markdown, DOCX, PDF, HTML et RTF. Selon la page, la reconnaissance est locale, et la traduction est en ligne ou hors ligne selon le moteur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Click'n'Translate se télécharge gratuitement pour Windows, macOS, Linux et Android depuis la page des versions GitHub du projet, liée depuis la page produit.**"
        ],
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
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
        "note": "Version examinée : 1.8.3, publiée le 1er décembre 2026 selon la page de version GitHub, qui est la dernière mise à jour du projet au moment de la vérification. Des versions portables ZIP et tar.gz et un fichier de sommes SHA-256 se trouvent sur la même page ; les éditions du Microsoft Store se mettent à jour via la boutique."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**Click'n'Translate exige un système compatible et, pour l'usage hors ligne, des téléchargements supplémentaires dont la page n'indique pas la taille.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Windows 10 ou 11, x64 ; le ZIP portable inclut Python"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "13.4 ou plus récent, Apple Silicon ou Intel ; autorisations Enregistrement d'écran et Accessibilité"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "x86_64 ; l'AppImage doit être rendue exécutable"
          },
          {
            "Élément": "Android",
            "Ce que disent les sources": "8.0 ou plus récent, ARM64 ; autorisation de superposition et de capture d'écran"
          },
          {
            "Élément": "Modèles hors ligne",
            "Ce que disent les sources": "Argos Translate ou Hy-MT, téléchargés au préalable ; tailles non indiquées"
          },
          {
            "Élément": "CPU, RAM, disque",
            "Ce que disent les sources": "Non indiqués pour les versions de bureau"
          }
        ],
        "note": "La page ne dit pas quel moteur d'OCR est le défaut sur chaque système et ne décrit pas comment les images de jeu sont capturées."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tout ce qui suit provient de la page produit, du README ou de la politique de confidentialité ; rien n'a été testé.**"
        ],
        "items": [
          "**Traduction de zone et plein écran.** Tracez un cadre ou appuyez sur un raccourci ; les raccourcis par défaut, comme Ctrl+Alt+T (Windows) ou Commande+Option+T (Mac), se modifient dans les paramètres.",
          "**Traduction dynamique.** Vous sélectionnez une boîte de dialogue une fois et la traduction se met à jour à chaque nouvelle ligne, sur l'original ou dans une zone séparée.",
          "**Copie de texte depuis des images.** L'OCR copie le texte d'une image pour le coller ailleurs.",
          "**Entrée de documents.** Les fichiers TXT, Markdown, DOCX, PDF, HTML et RTF peuvent être traduits.",
          "**Choix du moteur.** Google Translate n'exige aucune clé ; sous Packs de langues, API, vous ajoutez votre propre clé ou utilisez les modèles hors ligne Argos Translate et Hy-MT."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité de bureau, en vigueur depuis le 24 octobre 2026, indique que l'appli n'a ni compte, ni publicité, ni analyse, ni télémétrie exploitée par le développeur.** Les images d'écran ne sont capturées qu'après une action de votre part et les moteurs OCR locaux les traitent sur l'appareil. Les historiques de copie et de traduction sont facultatifs et stockés localement, selon [la politique](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Quand un moteur en ligne est choisi, le texte à traduire part chez ce fournisseur ; la politique cite Google Translate, MyMemory, Lingva et des instances LibreTranslate, ainsi que les connexions API que vous configurez. Si vous activez l'entrée d'image pour une API de vision, l'image sélectionnée est aussi envoyée. Argos Translate et Hy-MT traduisent sur l'appareil une fois leurs paquets téléchargés. L'accès réseau sert aussi aux vérifications de mise à jour (hors version Microsoft Store) et aux téléchargements facultatifs de fichiers d'OCR et de traduction. Le site clickn.dev utilise une analyse de fréquentation selon sa propre [page de confidentialité](https://clickn.dev/en/privacy/), distincte de l'appli."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l'auteur, pas des résultats d'audit. PromptQuorum n'a pas inspecté le trafic réseau de l'appli."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Joueurs et lecteurs d'applis en langue étrangère** qui cherchent un traducteur d'écran gratuit et acceptent des erreurs d'OCR.",
          "**Utilisateurs soucieux de leur vie privée** prêts à télécharger un modèle hors ligne et à vérifier le moteur avant de traduire.",
          "**Personnes qui acceptent des versions non signées** et savent valider une alerte de sécurité au premier lancement."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité de traduction et d'OCR.** La page dit que la précision dépend de la police et de l'image ; PromptQuorum n'a rien traduit et n'a trouvé aucun benchmark.",
          "**Modèles hors ligne.** La page nomme Argos Translate et Hy-MT, mais ne donne ni tailles, ni sources, ni couverture linguistique.",
          "**Besoins matériels.** Aucun besoin en CPU, RAM ou disque n'est indiqué pour les versions de bureau.",
          "**Comportement réseau.** PromptQuorum n'a ni inspecté le trafic ni testé l'appli sans réseau.",
          "**Compatibilité avec les jeux.** La page dit que les restrictions de capture peuvent bloquer l'accès et ne cite aucune politique anti-triche."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[LunaTranslator](/fr/power-local-llm/lunatranslator-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence clé": "Traducteur de visual novels : hooks de texte ou OCR, moteurs hors ligne ou en ligne, panneau llama.cpp intégré"
          },
          {
            "Application": "[STranslate](/fr/power-local-llm/stranslate-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Traduit le texte sélectionné et les captures via des plugins, y compris avec MTranServer local ou Ollama"
          },
          {
            "Application": "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Bibliothèque Python hors ligne avec paquets de langues téléchargeables ; l'un des moteurs hors ligne de cette appli"
          }
        ],
        "note": "Vérifiez les plateformes et licences actuelles sur la page de chaque appli ; aucune n'a été testée face à Click'n'Translate."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "La page produit dit oui, après le téléchargement des langues de reconnaissance et d'un modèle Argos Translate ou Hy-MT ; les fournisseurs en ligne exigent toujours internet. PromptQuorum n'a pas testé l'usage hors ligne."
          },
          {
            "q": "Lit-il le texte des jeux protégés contre la capture ?",
            "a": "La page dit que les restrictions de capture peuvent empêcher l'accès et qu'un mode sans bordure ou fenêtré peut être nécessaire. Elle ne dit rien des systèmes anti-triche."
          },
          {
            "q": "Pourquoi Windows ou macOS affichent-ils un avertissement ?",
            "a": "Selon la page produit, les versions Windows et Mac utilisent un certificat auto-signé et l'appli Mac n'est pas notariée par Apple ; SmartScreen, Defender ou Gatekeeper peuvent donc alerter. Une somme SHA-256 correcte vérifie le fichier, pas l'aval d'un antivirus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Click'n'Translate est un moyen gratuit et open source de traduire le texte à l'écran dans les jeux, images et applis, avec un OCR sur l'appareil et une option hors ligne documentée. En revanche, les moteurs hors ligne exigent un téléchargement séparé sans taille indiquée, les versions Windows et Mac sont auto-signées, et aucune de ses affirmations sur la précision, l'usage hors ligne ou la compatibilité avec les jeux n'a été testée ici. Il convient à qui cherche un traducteur d'écran gratuit et vérifie le moteur avant de traduire un texte privé ; qui a besoin d'une version vérifiée et signée devrait attendre des tests indépendants."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit](https://translate.clickn.dev/en/) - fonctions, moteurs, prérequis et notes sur la signature, consultée le 25 décembre 2026.",
          "[Comment ça marche](https://translate.clickn.dev/en/how-it-works/) - parties locales et en ligne, consultée le 25 décembre 2026.",
          "[README et dépôt](https://github.com/jabrailkhalil/clickntranslate) - téléchargements, raccourcis, licence et réglage des moteurs, consultés le 25 décembre 2026.",
          "[Version 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - date, notes et liste de fichiers, consultée le 25 décembre 2026.",
          "[Politique de confidentialité de bureau](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - en vigueur depuis le 24 octobre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Click'n'Translateレビュー：オフラインモード付きの画面翻訳ツール",
    "seoTitle": "Click'n'Translate：オフライン翻訳にはモデルの追加が必要",
    "intro": "Click'n'Translateは、Windows・macOS・Linux・Androidで使える無料の画面翻訳・OCRツールで、GPL-3.0のオープンソースとして公開されています。このレビューは、製品ページ、README、プライバシーポリシー、2026年12月1日公開のバージョン1.8.3を2026年12月25日に確認した内容に基づきます。PromptQuorumは実際にインストールやテストを行っていません。",
    "metaDescription": "Click'n'Translateはゲームやアプリの画面を翻訳します。Googleはキー不要ですが、オフライン翻訳にはモデルのダウンロードが必要です。制限と代替ツールを紹介します。",
    "twitterDescription": "Click'n'Translateはゲームやアプリの画面を翻訳します。Googleはキー不要ですが、オフライン翻訳にはモデルのダウンロードが必要です。制限と代替ツールを紹介します。",
    "audience": "ゲームの会話、画像、アプリの文字を画面上で翻訳したい方で、端末内に残る処理、オンラインに送られる処理、署名のないビルドを知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Click'n'Translate レビュー",
    "targetKeywords": [
      "click'n'translate レビュー",
      "ゲーム 画面翻訳 ツール",
      "オフライン 画面翻訳",
      "ocr 翻訳 ゲーム windows",
      "argos translate hy-mt オフライン",
      "click n translate ダウンロード"
    ],
    "leadAnswerBlock": "**Click'n'Translate（バージョン1.8.3、2026年12月1日公開）は、Windows・macOS・Linux・Android向けのGPL-3.0の無料画面翻訳ツールで、開発者によると、端末内のOCRで画面の文字を読み取ります。** **翻訳の段階は初期状態ではオンラインで、オフライン翻訳にはArgos TranslateまたはHy-MTのモデルを別途ダウンロードする必要があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Click'n'Translateはテキストをオンラインに送らずに翻訳できますか。",
        "answer": "開発者によると、認識用の言語とArgos TranslateまたはHy-MTのモデルをダウンロードすれば、デスクトップの翻訳は端末内で動作します。初期状態ではGoogle翻訳がキーなしで動き、オンラインのエンジンには翻訳するテキストが送られます。",
        "bullets": [
          "Windows 10/11（x64）、macOS 13.4以降、Linux（x86_64）、Android 8.0以降（ARM64）で動作します。",
          "製品ページによると、無料でアカウント不要、広告なしです。",
          "OCRはお使いのパソコン上で動作し、ページにはWindows OCR、Apple Vision、Tesseractが挙げられています。",
          "製品ページによると、WindowsとMacのビルドは自己署名の証明書を使い、Mac版はAppleの公証を受けていません。"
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
        "label": "Click'n'Translateをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Click'n'Translateとは",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "Click'n'Translateは、画面の文字を読み取って翻訳する無料のオープンソースアプリで、オンラインでも、ダウンロードしたオフラインモデルでも使えます。"
          },
          {
            "type": "plain-terms",
            "text": "ゲーム、画像、アプリの文字を枠で囲むか、ショートカットで画面全体を指定すると翻訳が表示されます。テキストが端末の外に出るかどうかは、選ぶエンジンで決まります。"
          }
        ],
        "items": [
          "メンテナンス：バージョン1.8.3は2026年12月1日に公開され、このレビューの3か月以内なので、放置プロジェクトの警告は付きません。",
          "ライセンス：GPL-3.0。製品ページはアカウント不要、広告なし、無料ダウンロードと記載しています。",
          "オフライン：Argos TranslateとHy-MTのモデルを事前にダウンロードする必要があり、ページにはサイズも必要スペックも書かれていません。",
          "署名：製品ページによると、WindowsとMacのビルドは自己署名の「jabrailkhalil」証明書を使うため、セキュリティ警告が出ることが想定されます。",
          "根拠：製品ページ、README、プライバシーポリシー、リリースページを2026年12月25日に読んだ内容で、実機での検証は行っていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはClick'n'Translateをインストール、実行、計測していません。翻訳品質、OCRの精度、オフライン時の挙動は開発者の説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Click'n'Translateをインストールする前に",
        "content": "**Click'n'Translateはオフラインエンジンに切り替えない限りテキストをオンラインサービスに送るので、非公開の文章を訳す前にエンジンの設定を確認してください。**",
        "items": [
          "ページが前面に出していない点：[README](https://github.com/jabrailkhalil/clickntranslate)によると、Googleはキー不要で動き、デスクトップのオフライン翻訳には、設定の「エンジンとAPI」で言語モデルをダウンロードする必要があります。",
          "既知の制限：[製品ページ](https://translate.clickn.dev/en/)によると、精度はフォントと画像の品質に左右され、キャプチャ制限でゲームが読み取れない場合があります。ボーダーレスまたはウィンドウモードが必要なことがあります。",
          "注意点：[製品ページ](https://translate.clickn.dev/en/)によると、WindowsとMacのビルドは自己署名の証明書を使い、WindowsではSmartScreenの警告が出ることがあり、Mac版はシステム設定での許可が必要です。SHA-256が一致してもファイルの確認にすぎず、ウイルス対策ソフトの承認ではありません。",
          "代替ツール：[LunaTranslator](/ja/power-local-llm/lunatranslator-review)、[STranslate](/ja/power-local-llm/stranslate-review)、[Argos Translate](/ja/power-local-llm/argos-translate-review)。",
          "このページが補うもの：ローカル処理とオンライン処理の区別、プラットフォーム別のビルド、署名のないビルドに関する事実を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはClick'n'Translateをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "Click'n'Translateとは",
        "content": [
          "**Click'n'Translateは、画面上の文字、画像内の文字、選択したテキストを翻訳するデスクトップ／Androidアプリです。** 製品ページはゲームやアプリ向けの画面翻訳・OCRツールと説明しており、プライバシーポリシーは発行元をJabrail Digitalとしています。コードは[jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate)にあります。",
          "画面上の文字を枠で囲む、画像から文字をコピーする、選択したテキストを別ウィンドウで翻訳する、ダイナミック翻訳で変わっていく会話を追う、TXT・Markdown・DOCX・PDF・HTML・RTFのファイルを翻訳する、といった使い方ができます。ページによると、認識はローカルで、翻訳はエンジンによりオンラインまたはオフラインです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Click'n'Translateは、製品ページからリンクされているプロジェクトのGitHubリリースページから、Windows・macOS・Linux・Android向けに無料でダウンロードできます。**"
        ],
        "columns": [
          "システム",
          "ダウンロード"
        ],
        "rows": [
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
        "note": "確認したバージョン：1.8.3。GitHubのリリースページによると2026年12月1日の公開で、確認時点で最新のアップストリーム更新です。ポータブルのZIP／tar.gz版とSHA-256のチェックサムファイルが同じページにあり、Microsoft Store版はストア経由で更新されます。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**Click'n'Translateには対応OSが必要で、オフライン利用には追加のダウンロードが必要ですが、そのサイズはページに書かれていません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Windows",
            "情報源の記載": "Windows 10または11、x64。ポータブルZIPにはPythonが含まれる"
          },
          {
            "項目": "macOS",
            "情報源の記載": "13.4以降、Apple SiliconまたはIntel。画面収録とアクセシビリティの許可が必要"
          },
          {
            "項目": "Linux",
            "情報源の記載": "x86_64。AppImageには実行権限の付与が必要"
          },
          {
            "項目": "Android",
            "情報源の記載": "8.0以降、ARM64。オーバーレイと画面キャプチャの許可が必要"
          },
          {
            "項目": "オフラインモデル",
            "情報源の記載": "Argos TranslateまたはHy-MT。事前ダウンロードが必要でサイズは未記載"
          },
          {
            "項目": "CPU、RAM、ディスク",
            "情報源の記載": "デスクトップ版については記載なし"
          }
        ],
        "note": "ページには、各OSで既定のOCRエンジンが何か、またゲーム画面をどう取り込むかは書かれていません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべて製品ページ、README、プライバシーポリシーの記載で、いずれも検証していません。**"
        ],
        "items": [
          "**範囲指定と全画面の翻訳。** 枠で囲むかショートカットを押します。Ctrl+Alt+T（Windows）やCommand+Option+T（Mac）などの初期ショートカットは設定で変更できます。",
          "**ダイナミック翻訳。** 会話ボックスを一度選ぶと、新しい行が出るたびに翻訳が更新され、原文の上または別の領域に表示されます。",
          "**画像から文字をコピー。** OCRで画像内の文字をコピーし、別の場所に貼り付けられます。",
          "**ドキュメント入力。** TXT、Markdown、DOCX、PDF、HTML、RTFのファイルを翻訳できます。",
          "**エンジンの選択。** Google翻訳はキー不要で、「言語パック、API」で自分のAPIキーを追加するか、オフラインのArgos TranslateやHy-MTモデルを使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年10月24日施行のデスクトップ版プライバシーポリシーは、アカウント、広告、アナリティクス、開発者が運営するテレメトリーがないと述べています。** 画面画像は利用者が操作を始めた後にだけ取得され、ローカルのOCRエンジンが端末上で処理します。コピーや翻訳の履歴は任意で、端末内に保存されます（[ポリシー](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)より）。",
          "オンラインのエンジンを選ぶと、翻訳するテキストがその事業者に送られます。ポリシーにはGoogle翻訳、MyMemory、Lingva、LibreTranslateのインスタンスと、利用者が設定するAPI接続が挙げられています。ビジョンAPIで画像入力を有効にすると、選択した画像も送信されます。Argos TranslateとHy-MTは、パッケージのダウンロード後は端末上で翻訳します。ネットワークは、更新確認（Microsoft Store版を除く）とOCR・翻訳ファイルの任意ダウンロードにも使われます。clickn.devのウェブサイトは独自の[プライバシーページ](https://clickn.dev/en/privacy/)に沿って訪問分析を使っており、アプリとは別です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発者の申告であり、監査結果ではありません。PromptQuorumはアプリの通信を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**外国語のゲームやアプリを読みたい方**で、無料の画面翻訳ツールを探しており、OCRの誤りを許容できる方。",
          "**プライバシーを重視する方**で、オフラインモデルをダウンロードし、訳す前にエンジンを確認できる方。",
          "**署名のないビルドを受け入れられる方**で、初回起動時のセキュリティ確認を自分で承認できる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**翻訳とOCRの品質。** ページは精度がフォントと画像の品質に左右されると述べています。PromptQuorumは翻訳を実行しておらず、ベンチマークも見つけていません。",
          "**オフラインモデル。** ページはArgos TranslateとHy-MTを挙げていますが、サイズ、入手元、対応言語は書かれていません。",
          "**必要スペック。** デスクトップ版のCPU、RAM、ディスクの要件は記載がありません。",
          "**通信の挙動。** PromptQuorumは通信を調べておらず、ネットワークを切った状態でも試していません。",
          "**ゲームとの相性。** ページはキャプチャ制限でアクセスできない場合があると述べるだけで、アンチチートへの方針は示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "最新のプラットフォームとライセンスは各アプリのページで確認してください。いずれもClick'n'Translateと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "オフラインで使えますか。",
            "a": "製品ページによると、認識用の言語とArgos TranslateまたはHy-MTのモデルをダウンロードすれば使えます。オンラインの提供元には引き続きインターネットが必要です。PromptQuorumはオフライン利用を試していません。"
          },
          {
            "q": "キャプチャ保護のあるゲームの文字も読めますか。",
            "a": "ページは、キャプチャ制限でアクセスできない場合があり、ボーダーレスまたはウィンドウモードが必要なことがあると述べています。アンチチートシステムについての記述はありません。"
          },
          {
            "q": "なぜWindowsやmacOSが警告を出すのですか。",
            "a": "製品ページによると、WindowsとMacのビルドは自己署名の証明書を使い、Mac版はAppleの公証を受けていないため、SmartScreen、Defender、Gatekeeperが警告することがあります。SHA-256が一致してもファイルの確認にすぎず、ウイルス対策ソフトの承認ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Click'n'Translateは、ゲーム、画像、アプリの画面上の文字を訳す無料のオープンソースの手段で、端末上のOCRと文書化されたオフラインの選択肢があります。一方で、オフラインエンジンは別途ダウンロードが必要でサイズも書かれておらず、WindowsとMacのビルドは自己署名で、精度・オフライン動作・ゲームとの相性に関する説明はここでは検証していません。無料の画面翻訳ツールがほしく、非公開の文章を訳す前にエンジンを確認できる方に向いています。検証済みの署名付きビルドが必要な方は、第三者による検証を待つほうがよいでしょう。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[製品ページ](https://translate.clickn.dev/en/) - 機能、エンジン、必要環境、署名に関する注記。2026年12月25日に確認。",
          "[仕組み](https://translate.clickn.dev/en/how-it-works/) - ローカル処理とオンライン処理。2026年12月25日に確認。",
          "[READMEとリポジトリ](https://github.com/jabrailkhalil/clickntranslate) - ダウンロード、ショートカット、ライセンス、エンジン設定。2026年12月25日に確認。",
          "[リリース1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - 公開日、リリースノート、ファイル一覧。2026年12月25日に確認。",
          "[デスクトップ版プライバシーポリシー](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - 2026年10月24日施行。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Análise do Click'n'Translate: tradutor de tela com modo offline",
    "seoTitle": "Click'n'Translate: o modo offline exige baixar um modelo",
    "intro": "O Click'n'Translate é uma ferramenta gratuita de tradução e OCR de tela para Windows, macOS, Linux e Android, publicada como código aberto sob a licença GPL-3.0. Esta análise reflete a página do produto, o README, a política de privacidade e a versão 1.8.3 de 1º de dezembro de 2026, verificados em 25 de dezembro de 2026. A PromptQuorum não o instalou nem o testou.",
    "metaDescription": "O Click'n'Translate traduz jogos e apps direto da tela. O Google funciona sem chave, mas o modo offline exige baixar um modelo. Limites e alternativas.",
    "twitterDescription": "O Click'n'Translate traduz jogos e apps direto da tela. O Google funciona sem chave, mas o modo offline exige baixar um modelo. Limites e alternativas.",
    "audience": "Pessoas que querem traduzir diálogos de jogos, imagens e textos de apps na tela e precisam saber o que fica no dispositivo, o que vai para a internet e quais versões não são assinadas.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Click'n'Translate",
    "targetKeywords": [
      "análise click'n'translate",
      "tradutor de tela para jogos",
      "tradução de tela offline",
      "ocr traduzir jogos windows",
      "argos translate hy-mt offline",
      "baixar click n translate"
    ],
    "leadAnswerBlock": "**O Click'n'Translate (versão 1.8.3, lançada em 1º de dezembro de 2026) é um tradutor de tela gratuito sob GPL-3.0 para Windows, macOS, Linux e Android, que, segundo o autor, lê o texto da tela com OCR no próprio dispositivo.** **A etapa de tradução é online por padrão; a tradução offline exige baixar separadamente um modelo Argos Translate ou Hy-MT.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Click'n'Translate traduz sem enviar texto pela internet?",
        "answer": "Segundo o autor, sim: depois de baixar os idiomas de reconhecimento e um modelo Argos Translate ou Hy-MT, a tradução no desktop roda no seu dispositivo. De fábrica, o Google Tradutor funciona sem chave e os mecanismos online recebem o texto que você traduz.",
        "bullets": [
          "Roda no Windows 10 ou 11 (x64), macOS 13.4 ou posterior, Linux (x86_64) e Android 8.0 ou posterior (ARM64).",
          "Gratuito, sem conta e sem anúncios, segundo a página do produto.",
          "O OCR roda no seu computador; a página cita Windows OCR, Apple Vision e Tesseract.",
          "Segundo a página do produto, as versões para Windows e Mac usam um certificado autoassinado, e o app para Mac não é notarizado."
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
        "label": "Antes de instalar o Click'n'Translate",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Click'n'Translate?",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "label": "Veredicto",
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
            "text": "O Click'n'Translate é um app gratuito e de código aberto que lê o texto da sua tela e o traduz, online ou com modelos offline baixados."
          },
          {
            "type": "plain-terms",
            "text": "Você desenha uma caixa em volta do texto de um jogo, imagem ou app, ou usa um atalho para a tela inteira, e aparece uma tradução; se o texto sai do seu dispositivo depende do mecanismo escolhido."
          }
        ],
        "items": [
          "Manutenção: a versão 1.8.3 saiu em 1º de dezembro de 2026, dentro dos três meses anteriores a esta análise, então não há aviso de projeto abandonado.",
          "Licença: GPL-3.0; a página do produto informa que não há conta nem anúncios e que o download é gratuito.",
          "Offline: os modelos Argos Translate e Hy-MT precisam ser baixados antes; a página não informa tamanhos nem requisitos de hardware.",
          "Assinatura: segundo a página do produto, as versões para Windows e Mac usam um certificado autoassinado «jabrailkhalil», então avisos de segurança são esperados.",
          "Base: página do produto, README, política de privacidade e página da versão, lidos em 25 de dezembro de 2026, sem teste prático."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o Click'n'Translate. A qualidade da tradução, a precisão do OCR e o comportamento offline descritos são declarações do autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Click'n'Translate",
        "content": "**O Click'n'Translate envia texto a um serviço online enquanto você não trocar para um mecanismo offline; confira a configuração do mecanismo antes de traduzir algo privado.**",
        "items": [
          "O que a página não destaca: segundo o [README](https://github.com/jabrailkhalil/clickntranslate), o Google funciona sem chave e a tradução offline no desktop exige baixar um modelo de idioma em Configurações, Mecanismos e API.",
          "Limite conhecido: segundo a [página do produto](https://translate.clickn.dev/en/), a precisão depende da fonte e da qualidade da imagem, e restrições de captura podem bloquear jogos; pode ser preciso usar o modo sem bordas ou em janela.",
          "Cuidado: segundo a [página do produto](https://translate.clickn.dev/en/), as versões para Windows e Mac usam um certificado autoassinado, o Windows pode exibir um aviso do SmartScreen e o app para Mac precisa de aprovação em Ajustes do Sistema; um SHA-256 correspondente verifica o arquivo, não a aprovação de um antivírus.",
          "Alternativas: [LunaTranslator](/pt/power-local-llm/lunatranslator-review), [STranslate](/pt/power-local-llm/stranslate-review) ou [Argos Translate](/pt/power-local-llm/argos-translate-review).",
          "O que esta página acrescenta: as partes locais e online separadas, as versões por plataforma e os fatos sobre versões não assinadas num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Click'n'Translate."
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "O que é o Click'n'Translate?",
        "content": [
          "**O Click'n'Translate é um app para desktop e Android que traduz o texto da tela, de imagens e de textos selecionados.** A página do produto o descreve como tradutor de tela e ferramenta de OCR para jogos e apps; a política de privacidade cita a Jabrail Digital como publicadora, e o código está em [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "Você desenha uma caixa em volta do texto na tela, copia texto de uma imagem, traduz texto selecionado em outra janela, acompanha diálogos que mudam com a tradução dinâmica ou traduz arquivos TXT, Markdown, DOCX, PDF, HTML e RTF. Segundo a página, o reconhecimento é local e a tradução é online ou offline conforme o mecanismo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Click'n'Translate é um download gratuito para Windows, macOS, Linux e Android a partir da página de versões do projeto no GitHub, ligada pela página do produto.**"
        ],
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "Windows 10/11 (x64)",
            "Download": "[Click-n-Translate-1.8.3-windows-x64-installer.exe](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-windows-x64-installer.exe) (220 MB)"
          },
          {
            "Sistema": "Mac, Apple Silicon (macOS 13.4+)",
            "Download": "[Click-n-Translate-1.8.3-macos-arm64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-arm64.dmg) (217 MB)"
          },
          {
            "Sistema": "Mac, Intel (macOS 13.4+)",
            "Download": "[Click-n-Translate-1.8.3-macos-x86_64.dmg](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-macos-x86_64.dmg) (268 MB)"
          },
          {
            "Sistema": "Linux (x86_64)",
            "Download": "[Click-n-Translate-1.8.3-linux-x86_64.AppImage](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/Click-n-Translate-1.8.3-linux-x86_64.AppImage) (343 MB)"
          },
          {
            "Sistema": "Android 8.0+ (ARM64)",
            "Download": "[ClicknTranslate-1.8.3-arm64.apk](https://github.com/jabrailkhalil/clickntranslate/releases/download/v1.8.3/ClicknTranslate-1.8.3-arm64.apk) (64 MB)"
          },
          {
            "Sistema": "Site",
            "Download": "[translate.clickn.dev](https://translate.clickn.dev/en/)"
          },
          {
            "Sistema": "Política de privacidade",
            "Download": "[docs/PRIVACY.md](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)"
          },
          {
            "Sistema": "Código-fonte",
            "Download": "[github.com/jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate) (GPL-3.0)"
          }
        ],
        "note": "Versão analisada: 1.8.3, publicada em 1º de dezembro de 2026 segundo a página de versões do GitHub, que é a atualização mais recente do projeto no momento da verificação. Versões portáteis ZIP e tar.gz e um arquivo de somas SHA-256 estão na mesma página; as edições da Microsoft Store se atualizam pela loja."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O Click'n'Translate precisa de um sistema compatível e, para uso offline, de downloads extras cujo tamanho a página não informa.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Windows",
            "O que as fontes dizem": "Windows 10 ou 11, x64; o ZIP portátil inclui Python"
          },
          {
            "Item": "macOS",
            "O que as fontes dizem": "13.4 ou posterior, Apple Silicon ou Intel; permissões de gravação de tela e acessibilidade"
          },
          {
            "Item": "Linux",
            "O que as fontes dizem": "x86_64; o AppImage precisa ser tornado executável"
          },
          {
            "Item": "Android",
            "O que as fontes dizem": "8.0 ou posterior, ARM64; permissão de sobreposição e de captura de tela"
          },
          {
            "Item": "Modelos offline",
            "O que as fontes dizem": "Argos Translate ou Hy-MT, baixados antes; tamanhos não informados"
          },
          {
            "Item": "CPU, RAM, disco",
            "O que as fontes dizem": "Não informados para as versões de desktop"
          }
        ],
        "note": "A página não diz qual mecanismo de OCR é o padrão em cada sistema nem descreve como os quadros dos jogos são capturados."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo vem da página do produto, do README ou da política de privacidade; nada foi testado.**"
        ],
        "items": [
          "**Tradução de área e de tela cheia.** Desenhe uma caixa ou use um atalho; atalhos padrão como Ctrl+Alt+T (Windows) ou Command+Option+T (Mac) podem ser alterados nas configurações.",
          "**Tradução dinâmica.** Você seleciona uma caixa de diálogo uma vez e a tradução se atualiza conforme surgem novas linhas, sobre o original ou numa área separada.",
          "**Copiar texto de imagens.** O OCR copia o texto de uma imagem para você colar em outro lugar.",
          "**Entrada de documentos.** Arquivos TXT, Markdown, DOCX, PDF, HTML e RTF podem ser traduzidos.",
          "**Escolha do mecanismo.** O Google Tradutor não exige chave; em Pacotes de idiomas, API você adiciona sua própria chave ou usa os modelos offline Argos Translate e Hy-MT."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade do desktop, em vigor desde 24 de outubro de 2026, diz que o app não tem conta, publicidade, análise nem telemetria operada pelo desenvolvedor.** Imagens da tela só são capturadas depois que você inicia uma ação, e os mecanismos de OCR locais as processam no dispositivo. Os históricos de cópia e tradução são opcionais e ficam armazenados localmente, segundo [a política](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "Quando um mecanismo online é escolhido, o texto a traduzir vai para esse provedor; a política cita Google Tradutor, MyMemory, Lingva e instâncias do LibreTranslate, além das conexões de API que você configurar. Se você ativar a entrada de imagem para uma API de visão, a imagem selecionada também é enviada. Argos Translate e Hy-MT traduzem no dispositivo depois que seus pacotes são baixados. O acesso à rede também serve para verificar atualizações (exceto na versão da Microsoft Store) e para downloads opcionais de arquivos de OCR e tradução. O site clickn.dev usa análise de visitas conforme sua própria [página de privacidade](https://clickn.dev/en/privacy/), separada do app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Jogadores e leitores de apps em outros idiomas** que querem um tradutor de tela gratuito e toleram erros de OCR.",
          "**Usuários atentos à privacidade** dispostos a baixar um modelo offline e a conferir o mecanismo antes de traduzir.",
          "**Quem aceita versões não assinadas** e sabe aprovar um aviso de segurança na primeira abertura."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade da tradução e do OCR.** A página diz que a precisão depende da fonte e da imagem; a PromptQuorum não traduziu nada e não encontrou benchmark.",
          "**Modelos offline.** A página cita Argos Translate e Hy-MT, mas não dá tamanhos, fontes nem cobertura de idiomas.",
          "**Requisitos de hardware.** Não há requisito de CPU, RAM ou disco para as versões de desktop.",
          "**Comportamento de rede.** A PromptQuorum não inspecionou o tráfego nem testou o app sem rede.",
          "**Compatibilidade com jogos.** A página diz que restrições de captura podem bloquear o acesso e não cita política anti-cheat."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[LunaTranslator](/pt/power-local-llm/lunatranslator-review)",
            "Plataformas": "Windows",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "Tradutor de visual novels: ganchos de texto ou OCR, mecanismos offline ou online, painel llama.cpp integrado"
          },
          {
            "App": "[STranslate](/pt/power-local-llm/stranslate-review)",
            "Plataformas": "Windows",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Traduz texto selecionado e capturas via plugins, inclusive com MTranServer local ou Ollama"
          },
          {
            "App": "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Biblioteca Python offline com pacotes de idioma baixáveis; um dos mecanismos offline deste app"
          }
        ],
        "note": "Confira plataformas e licenças atuais na página de cada app; nenhum foi testado contra o Click'n'Translate."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Funciona offline?",
            "a": "A página do produto diz que sim, depois de baixar os idiomas de reconhecimento e um modelo Argos Translate ou Hy-MT; provedores online continuam exigindo internet. A PromptQuorum não testou o uso offline."
          },
          {
            "q": "Ele lê texto em jogos com proteção de captura?",
            "a": "A página diz que restrições de captura podem impedir o acesso e que pode ser preciso usar o modo sem bordas ou em janela. Não há afirmação sobre sistemas anti-cheat."
          },
          {
            "q": "Por que o Windows ou o macOS exibem avisos?",
            "a": "Segundo a página do produto, as versões para Windows e Mac usam um certificado autoassinado e o app para Mac não é notarizado pela Apple, então SmartScreen, Defender ou Gatekeeper podem avisar. Um SHA-256 correspondente verifica o arquivo, não a aprovação de um antivírus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Click'n'Translate é uma forma gratuita e de código aberto de traduzir texto em tela em jogos, imagens e apps, com OCR no dispositivo e uma opção offline documentada. Em contrapartida, os mecanismos offline exigem um download separado sem tamanho informado, as versões para Windows e Mac são autoassinadas e nenhuma das afirmações sobre precisão, uso offline ou compatibilidade com jogos foi testada aqui. Serve a quem quer um tradutor de tela gratuito e confere o mecanismo antes de traduzir texto privado; quem precisa de uma versão verificada e assinada deveria esperar testes independentes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto](https://translate.clickn.dev/en/) - recursos, mecanismos, requisitos e notas sobre assinatura, verificada em 25 de dezembro de 2026.",
          "[Como funciona](https://translate.clickn.dev/en/how-it-works/) - partes locais e online, verificada em 25 de dezembro de 2026.",
          "[README e repositório](https://github.com/jabrailkhalil/clickntranslate) - downloads, atalhos, licença e configuração dos mecanismos, verificados em 25 de dezembro de 2026.",
          "[Versão 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - data, notas e lista de arquivos, verificada em 25 de dezembro de 2026.",
          "[Política de privacidade do desktop](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - em vigor desde 24 de outubro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة Click'n'Translate: مترجم شاشة بوضع دون اتصال",
    "seoTitle": "Click'n'Translate: الوضع دون اتصال يحتاج تنزيل نموذج",
    "intro": "Click'n'Translate أداة مجانية لترجمة الشاشة والتعرف على النصوص (OCR) على Windows وmacOS وLinux وAndroid، منشورة بمصدر مفتوح بترخيص GPL-3.0. تعكس هذه المراجعة صفحة المنتج وملف README وسياسة الخصوصية والإصدار 1.8.3 الصادر في 1 ديسمبر 2026، وقد روجعت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "يترجم Click'n'Translate الألعاب والتطبيقات من الشاشة. يعمل Google دون مفتاح، لكن الوضع دون اتصال يحتاج تنزيل نموذج. القيود والبدائل.",
    "twitterDescription": "يترجم Click'n'Translate الألعاب والتطبيقات من الشاشة. يعمل Google دون مفتاح، لكن الوضع دون اتصال يحتاج تنزيل نموذج. القيود والبدائل.",
    "audience": "من يريدون ترجمة حوارات الألعاب والصور ونصوص التطبيقات على الشاشة ويحتاجون إلى معرفة ما يبقى على الجهاز وما يُرسل عبر الإنترنت وأي الإصدارات غير موقّعة.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Click'n'Translate",
    "targetKeywords": [
      "مراجعة click'n'translate",
      "مترجم شاشة للألعاب",
      "ترجمة الشاشة دون اتصال",
      "ocr ترجمة الألعاب windows",
      "argos translate hy-mt دون اتصال",
      "تنزيل click n translate"
    ],
    "leadAnswerBlock": "**Click'n'Translate (الإصدار 1.8.3، الصادر في 1 ديسمبر 2026) مترجم شاشة مجاني بترخيص GPL-3.0 لأنظمة Windows وmacOS وLinux وAndroid، يقرأ، بحسب المطوّر، النص من الشاشة عبر OCR على الجهاز نفسه.** **خطوة الترجمة تتم عبر الإنترنت افتراضيًا؛ أما الترجمة دون اتصال فتتطلب تنزيل نموذج Argos Translate أو Hy-MT بشكل منفصل.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يترجم Click'n'Translate دون إرسال النص عبر الإنترنت؟",
        "answer": "بحسب المطوّر نعم: بعد تنزيل لغات التعرف ونموذج Argos Translate أو Hy-MT، تعمل الترجمة على سطح المكتب داخل جهازك. وفي الإعداد الافتراضي يعمل Google Translate دون مفتاح، وتتلقى المحركات عبر الإنترنت النص الذي تترجمه.",
        "bullets": [
          "يعمل على Windows 10 أو 11 (x64) وmacOS 13.4 أو أحدث وLinux (x86_64) وAndroid 8.0 أو أحدث (ARM64).",
          "مجاني دون حساب ودون إعلانات بحسب صفحة المنتج.",
          "يعمل OCR على حاسوبك؛ وتذكر الصفحة Windows OCR وApple Vision وTesseract.",
          "بحسب صفحة المنتج، تستخدم إصدارات Windows وMac شهادة موقّعة ذاتيًا، وتطبيق Mac غير موثّق من Apple."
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
        "label": "قبل تثبيت Click'n'Translate",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Click'n'Translate؟",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "Click'n'Translate تطبيق مجاني مفتوح المصدر يقرأ النص من شاشتك ويترجمه، عبر الإنترنت أو بنماذج تُنزَّل للعمل دون اتصال."
          },
          {
            "type": "plain-terms",
            "text": "ترسم إطارًا حول النص في لعبة أو صورة أو تطبيق، أو تضغط اختصارًا للشاشة كاملة، فتظهر ترجمة؛ وما إذا كان النص يغادر جهازك يتوقف على المحرك الذي تختاره."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.8.3 في 1 ديسمبر 2026، أي خلال ثلاثة أشهر من هذه المراجعة، فلا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: GPL-3.0؛ وتذكر صفحة المنتج أنه لا حساب ولا إعلانات وأن التنزيل مجاني.",
          "دون اتصال: يجب تنزيل نماذج Argos Translate وHy-MT مسبقًا؛ ولا تذكر الصفحة الأحجام ولا متطلبات العتاد.",
          "التوقيع: بحسب صفحة المنتج تستخدم إصدارات Windows وMac شهادة «jabrailkhalil» الموقّعة ذاتيًا، فمن المتوقع ظهور تحذيرات أمنية.",
          "الأساس: صفحة المنتج وREADME وسياسة الخصوصية وصفحة الإصدار، قُرئت في 25 ديسمبر 2026، دون اختبار عملي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق Click'n'Translate ولم تشغّله ولم تقِس أداءه. جودة الترجمة ودقة OCR والسلوك دون اتصال الواردة أدناه هي أقوال المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Click'n'Translate",
        "content": "**يرسل Click'n'Translate النص إلى خدمة عبر الإنترنت ما لم تنتقل إلى محرك دون اتصال، فتحقق من إعداد المحرك قبل ترجمة أي نص خاص.**",
        "items": [
          "ما لا تضعه الصفحة في المقدمة: بحسب [README](https://github.com/jabrailkhalil/clickntranslate) يعمل Google دون مفتاح، وتتطلب الترجمة دون اتصال على سطح المكتب نموذج لغة يُنزَّل من الإعدادات ثم المحركات وAPI.",
          "قيد معروف: بحسب [صفحة المنتج](https://translate.clickn.dev/en/) تتوقف الدقة على الخط وجودة الصورة، وقد تحجب قيود الالتقاط بعض الألعاب؛ وقد يلزم وضع النافذة أو ملء الشاشة دون إطار.",
          "تنبيه: بحسب [صفحة المنتج](https://translate.clickn.dev/en/) تستخدم إصدارات Windows وMac شهادة موقّعة ذاتيًا، وقد يعرض Windows تحذير SmartScreen ويحتاج تطبيق Mac إلى موافقة في إعدادات النظام؛ ومطابقة SHA-256 تتحقق من الملف لا من موافقة برنامج مكافحة الفيروسات.",
          "البدائل: [LunaTranslator](/ar/power-local-llm/lunatranslator-review) أو [STranslate](/ar/power-local-llm/stranslate-review) أو [Argos Translate](/ar/power-local-llm/argos-translate-review).",
          "ما تضيفه هذه الصفحة: فصل الأجزاء المحلية عن الأجزاء عبر الإنترنت، وإصدارات كل منصة، وحقائق الإصدارات غير الموقّعة في مكان واحد."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Click'n'Translate ولم تختبره."
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "ما هو Click'n'Translate؟",
        "content": [
          "**Click'n'Translate تطبيق لسطح المكتب وAndroid يترجم النص على الشاشة وفي الصور وفي النص المحدد.** تصفه صفحة المنتج بأنه مترجم شاشة وأداة OCR للألعاب والتطبيقات، وتذكر سياسة الخصوصية Jabrail Digital ناشرًا، ويوجد الكود في [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate).",
          "ترسم إطارًا حول النص على الشاشة، أو تنسخ نصًا من صورة، أو تترجم نصًا محددًا في نافذة منفصلة، أو تتابع حوارًا متغيرًا بالترجمة الديناميكية، أو تترجم ملفات TXT وMarkdown وDOCX وPDF وHTML وRTF. بحسب الصفحة يجري التعرف محليًا، وتكون الترجمة عبر الإنترنت أو دون اتصال بحسب المحرك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُنزَّل Click'n'Translate مجانًا لأنظمة Windows وmacOS وLinux وAndroid من صفحة إصدارات المشروع على GitHub المرتبطة بصفحة المنتج.**"
        ],
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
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
        "note": "الإصدار الذي روجع: 1.8.3، نُشر في 1 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهو آخر تحديث للمشروع وقت الفحص. توجد نسخ محمولة بصيغتي ZIP وtar.gz وملف مجاميع SHA-256 في الصفحة نفسها؛ وتتحدث نسخ Microsoft Store عبر المتجر."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج Click'n'Translate إلى نظام تشغيل مدعوم، وللاستخدام دون اتصال إلى تنزيلات إضافية لا تذكر الصفحة أحجامها.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 أو 11، x64؛ تتضمن النسخة المحمولة Python"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "13.4 أو أحدث، Apple Silicon أو Intel؛ أذونات تسجيل الشاشة وإمكانية الوصول"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "x86_64؛ يجب جعل ملف AppImage قابلًا للتنفيذ"
          },
          {
            "البند": "Android",
            "ما تقوله المصادر": "8.0 أو أحدث، ARM64؛ إذن العرض فوق التطبيقات والتقاط الشاشة"
          },
          {
            "البند": "نماذج دون اتصال",
            "ما تقوله المصادر": "Argos Translate أو Hy-MT، تُنزَّل مسبقًا؛ الأحجام غير مذكورة"
          },
          {
            "البند": "المعالج والذاكرة والقرص",
            "ما تقوله المصادر": "غير مذكورة لإصدارات سطح المكتب"
          }
        ],
        "note": "لا تذكر الصفحة محرك OCR الافتراضي في كل نظام، ولا تصف كيفية التقاط إطارات الألعاب."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل ما يلي مصدره صفحة المنتج أو README أو سياسة الخصوصية؛ ولم يُختبر أي منه.**"
        ],
        "items": [
          "**ترجمة منطقة وترجمة الشاشة كاملة.** ارسم إطارًا أو اضغط اختصارًا؛ ويمكن تغيير الاختصارات الافتراضية مثل Ctrl+Alt+T (Windows) أو Command+Option+T (Mac) من الإعدادات.",
          "**الترجمة الديناميكية.** تحدد مربع الحوار مرة واحدة فتتحدث الترجمة مع ظهور كل سطر جديد، فوق الأصل أو في منطقة منفصلة.",
          "**نسخ النص من الصور.** ينسخ OCR النص من صورة لتلصقه في مكان آخر.",
          "**إدخال المستندات.** يمكن ترجمة ملفات TXT وMarkdown وDOCX وPDF وHTML وRTF.",
          "**اختيار المحرك.** لا يحتاج Google Translate إلى مفتاح؛ ومن حزم اللغات ثم API تضيف مفتاحك الخاص أو تستخدم نموذجي Argos Translate وHy-MT دون اتصال."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية لسطح المكتب، السارية منذ 24 أكتوبر 2026، إن التطبيق لا يتطلب حسابًا ولا يعرض إعلانات ولا يتضمن تحليلات أو قياسًا عن بُعد يديره المطوّر.** لا تُلتقط صور الشاشة إلا بعد أن تبدأ إجراءً، وتعالجها محركات OCR المحلية على الجهاز. سجلات النسخ والترجمة اختيارية وتُخزَّن محليًا بحسب [السياسة](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md).",
          "عند اختيار محرك عبر الإنترنت يذهب النص المراد ترجمته إلى ذلك المزوّد؛ وتذكر السياسة Google Translate وMyMemory وLingva ونسخًا من LibreTranslate واتصالات API التي تضبطها أنت. وإذا فعّلت إدخال الصور لواجهة رؤية API أُرسلت الصورة المحددة أيضًا. تترجم Argos Translate وHy-MT على الجهاز بعد تنزيل حزمهما. ويُستخدم الاتصال بالشبكة أيضًا لفحص التحديثات (باستثناء نسخة Microsoft Store) ولتنزيلات اختيارية لملفات OCR والترجمة. ويستخدم موقع clickn.dev تحليلات الزيارات وفق [صفحة الخصوصية](https://clickn.dev/en/privacy/) الخاصة به، وهي منفصلة عن التطبيق."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه إفادات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة الخاصة بالتطبيق."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**اللاعبون وقرّاء التطبيقات بلغات أجنبية** ممن يبحثون عن مترجم شاشة مجاني ويتقبلون أخطاء OCR.",
          "**المهتمون بالخصوصية** ممن يستعدون لتنزيل نموذج دون اتصال والتحقق من المحرك قبل الترجمة.",
          "**من يقبلون الإصدارات غير الموقّعة** ويستطيعون الموافقة على تنبيه أمني عند أول تشغيل."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة الترجمة وOCR.** تقول الصفحة إن الدقة تتوقف على الخط وجودة الصورة؛ ولم تُجرِ PromptQuorum أي ترجمة ولم تجد اختبار أداء.",
          "**النماذج دون اتصال.** تذكر الصفحة Argos Translate وHy-MT لكن دون أحجام أو مصادر أو تغطية لغات.",
          "**متطلبات العتاد.** لا يُذكر أي متطلب للمعالج أو الذاكرة أو القرص لإصدارات سطح المكتب.",
          "**سلوك الشبكة.** لم تفحص PromptQuorum حركة الشبكة ولم تختبر التطبيق دون شبكة.",
          "**التوافق مع الألعاب.** تقول الصفحة إن قيود الالتقاط قد تحجب الوصول ولا تذكر سياسة لأنظمة مكافحة الغش."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        "rows": [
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
        "note": "راجع المنصات والتراخيص الحالية في صفحة كل تطبيق؛ ولم يُختبر أي منها مقابل Click'n'Translate."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "تقول صفحة المنتج نعم، بعد تنزيل لغات التعرف ونموذج Argos Translate أو Hy-MT؛ أما المزوّدون عبر الإنترنت فيحتاجون إلى الإنترنت. لم تختبر PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "هل يقرأ النص في ألعاب محمية من الالتقاط؟",
            "a": "تقول الصفحة إن قيود الالتقاط قد تمنع الوصول وإنه قد يلزم وضع النافذة أو ملء الشاشة دون إطار. ولا تتناول أنظمة مكافحة الغش."
          },
          {
            "q": "لماذا يحذّر Windows أو macOS؟",
            "a": "بحسب صفحة المنتج تستخدم إصدارات Windows وMac شهادة موقّعة ذاتيًا ولم توثّق Apple تطبيق Mac، لذا قد تحذّر SmartScreen أو Defender أو Gatekeeper. ومطابقة SHA-256 تتحقق من الملف لا من موافقة برنامج مكافحة الفيروسات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Click'n'Translate طريقة مجانية ومفتوحة المصدر لترجمة النص على الشاشة في الألعاب والصور والتطبيقات، مع OCR على الجهاز وخيار موثّق للعمل دون اتصال. في المقابل تحتاج المحركات دون اتصال إلى تنزيل منفصل دون حجم معلن، وإصدارات Windows وMac موقّعة ذاتيًا، ولم يُختبر هنا أي من أقواله عن الدقة أو العمل دون اتصال أو التوافق مع الألعاب. يناسب من يريد مترجم شاشة مجانيًا ويتحقق من المحرك قبل ترجمة نص خاص؛ ومن يحتاج إلى إصدار موثّق وموقّع فعليه انتظار اختبارات مستقلة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المنتج](https://translate.clickn.dev/en/) - الميزات والمحركات والمتطلبات وملاحظات التوقيع، روجعت في 25 ديسمبر 2026.",
          "[كيف يعمل](https://translate.clickn.dev/en/how-it-works/) - الأجزاء المحلية والأجزاء عبر الإنترنت، روجعت في 25 ديسمبر 2026.",
          "[README والمستودع](https://github.com/jabrailkhalil/clickntranslate) - التنزيلات والاختصارات والترخيص وإعداد المحركات، روجعت في 25 ديسمبر 2026.",
          "[الإصدار 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - التاريخ والملاحظات وقائمة الملفات، روجعت في 25 ديسمبر 2026.",
          "[سياسة الخصوصية لسطح المكتب](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - سارية منذ 24 أكتوبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Click'n'Translate 点评：带离线模式的屏幕翻译工具",
    "seoTitle": "Click'n'Translate：离线模式需另下载模型",
    "intro": "Click'n'Translate 是适用于 Windows、macOS、Linux 和 Android 的免费屏幕翻译与 OCR 工具，以 GPL-3.0 开源发布。本点评依据其产品页、README、隐私政策以及 2026 年 12 月 1 日发布的 1.8.3 版本，核对日期为 2026 年 12 月 25 日。PromptQuorum 未安装或测试该应用。",
    "metaDescription": "Click'n'Translate 可翻译屏幕上的游戏和应用文字。Google 翻译无需密钥，但离线模式需另外下载模型。介绍其限制与替代方案。",
    "twitterDescription": "Click'n'Translate 可翻译屏幕上的游戏和应用文字。Google 翻译无需密钥，但离线模式需另外下载模型。介绍其限制与替代方案。",
    "audience": "想在屏幕上翻译游戏对话、图片和应用文字，并想了解哪些内容留在设备上、哪些会发送到网上、哪些安装包未签名的读者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Click'n'Translate 点评",
    "targetKeywords": [
      "click'n'translate 点评",
      "游戏屏幕翻译工具",
      "离线屏幕翻译",
      "ocr 翻译游戏 windows",
      "argos translate hy-mt 离线",
      "click n translate 下载"
    ],
    "leadAnswerBlock": "**Click'n'Translate（1.8.3 版，2026 年 12 月 1 日发布）是适用于 Windows、macOS、Linux 和 Android 的免费 GPL-3.0 屏幕翻译工具，据开发者称通过设备上的 OCR 读取屏幕文字。** **翻译环节默认走在线服务；要离线翻译，需另外下载 Argos Translate 或 Hy-MT 模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Click'n'Translate 能在不把文字发到网上的情况下翻译吗？",
        "answer": "据开发者称可以：下载识别语言和 Argos Translate 或 Hy-MT 模型后，桌面端翻译在你的设备上运行。开箱状态下，Google 翻译无需密钥即可使用，在线引擎会收到你要翻译的文字。",
        "bullets": [
          "支持 Windows 10 或 11（x64）、macOS 13.4 及以上、Linux（x86_64）和 Android 8.0 及以上（ARM64）。",
          "据产品页，免费，无需账号，无广告。",
          "OCR 在你的电脑上运行；页面列出 Windows OCR、Apple Vision 和 Tesseract。",
          "据产品页，Windows 和 Mac 版本使用自签名证书，Mac 版未经 Apple 公证。"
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
        "label": "安装 Click'n'Translate 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Click'n'Translate 是什么？",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "我们未能核实的内容",
        "anchor": "who-should-not-use"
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
            "text": "Click'n'Translate 是一款免费开源应用，读取屏幕上的文字并翻译，可在线使用，也可使用下载的离线模型。"
          },
          {
            "type": "plain-terms",
            "text": "你在游戏、图片或应用中框选文字，或用快捷键翻译整个屏幕，随后出现译文；文字是否离开设备，取决于你选择的引擎。"
          }
        ],
        "items": [
          "维护情况：1.8.3 版发布于 2026 年 12 月 1 日，在本点评前三个月内，因此不适用停更项目警告。",
          "许可证：GPL-3.0；产品页称无需账号、无广告、可免费下载。",
          "离线：必须先下载 Argos Translate 和 Hy-MT 模型；页面未给出体积或硬件要求。",
          "签名：据产品页，Windows 和 Mac 版本使用自签名的“jabrailkhalil”证书，出现安全提示属预期。",
          "依据：产品页、README、隐私政策和发布页，阅读于 2026 年 12 月 25 日，未做实际测试。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装、运行或测评 Click'n'Translate。下文关于翻译质量、OCR 准确度和离线行为的内容均为开发者的说法。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Click'n'Translate 之前",
        "content": "**除非切换到离线引擎，Click'n'Translate 会把文字发送到在线服务，翻译私密内容前请先检查引擎设置。**",
        "items": [
          "页面没有突出的一点：据 [README](https://github.com/jabrailkhalil/clickntranslate)，Google 无需密钥即可使用，而桌面端离线翻译需要在“设置、引擎与 API”中下载语言模型。",
          "已知限制：据[产品页](https://translate.clickn.dev/en/)，准确度取决于字体和图像质量，截屏限制可能导致游戏无法读取；可能需要无边框或窗口模式。",
          "注意：据[产品页](https://translate.clickn.dev/en/)，Windows 和 Mac 版本使用自签名证书，Windows 可能弹出 SmartScreen 警告，Mac 版需在系统设置中允许打开；SHA-256 一致只能验证文件，不代表杀毒软件放行。",
          "替代方案：[LunaTranslator](/zh/power-local-llm/lunatranslator-review)、[STranslate](/zh/power-local-llm/stranslate-review)或 [Argos Translate](/zh/power-local-llm/argos-translate-review)。",
          "本页补充的内容：将本地与在线部分分开说明，并把各平台安装包和未签名安装包的事实集中在一处。"
        ],
        "note": "阅读于 2026 年 12 月 25 日；PromptQuorum 未安装或测试 Click'n'Translate。"
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "Click'n'Translate 是什么？",
        "content": [
          "**Click'n'Translate 是一款桌面与 Android 应用，可翻译屏幕上的文字、图片中的文字和选中的文本。** 产品页将其描述为面向游戏和应用的屏幕翻译与 OCR 工具；隐私政策注明发布方为 Jabrail Digital，代码位于 [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate)。",
          "你可以框选屏幕上的文字、从图片中复制文字、在单独窗口中翻译选中的文本、用动态翻译跟随不断变化的对话，或翻译 TXT、Markdown、DOCX、PDF、HTML 和 RTF 文件。据页面，识别在本地进行，翻译则按引擎不同在线或离线完成。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Click'n'Translate 可从产品页链接的项目 GitHub 发布页免费下载，支持 Windows、macOS、Linux 和 Android。**"
        ],
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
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
        "note": "点评版本：1.8.3，据 GitHub 发布页发布于 2026 年 12 月 1 日，是核对时的最新上游更新。同一页面还提供便携 ZIP 和 tar.gz 版本以及 SHA-256 校验文件；Microsoft Store 版本通过商店更新。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**Click'n'Translate 需要受支持的操作系统；离线使用还需额外下载，但页面未给出体积。**"
        ],
        "columns": [
          "项目",
          "来源的说法"
        ],
        "rows": [
          {
            "项目": "Windows",
            "来源的说法": "Windows 10 或 11，x64；便携 ZIP 自带 Python"
          },
          {
            "项目": "macOS",
            "来源的说法": "13.4 及以上，Apple Silicon 或 Intel；需屏幕录制和辅助功能权限"
          },
          {
            "项目": "Linux",
            "来源的说法": "x86_64；AppImage 需先设为可执行"
          },
          {
            "项目": "Android",
            "来源的说法": "8.0 及以上，ARM64；需悬浮窗和屏幕捕获权限"
          },
          {
            "项目": "离线模型",
            "来源的说法": "Argos Translate 或 Hy-MT，需先下载；体积未说明"
          },
          {
            "项目": "CPU、内存、磁盘",
            "来源的说法": "桌面版未说明"
          }
        ],
        "note": "页面没有说明各系统默认使用哪个 OCR 引擎，也没有描述如何捕获游戏画面。"
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下内容均来自产品页、README 或隐私政策，均未经测试。**"
        ],
        "items": [
          "**区域翻译与全屏翻译。** 框选区域或按快捷键；默认快捷键如 Ctrl+Alt+T（Windows）或 Command+Option+T（Mac）可在设置中修改。",
          "**动态翻译。** 选定一次对话框后，每出现新的一行，译文就会更新，显示在原文上方或单独区域。",
          "**从图片复制文字。** OCR 可复制图片中的文字，便于粘贴到别处。",
          "**文档输入。** 可翻译 TXT、Markdown、DOCX、PDF、HTML 和 RTF 文件。",
          "**引擎选择。** Google 翻译无需密钥；在“语言包、API”中可添加自己的 API 密钥，或使用离线的 Argos Translate 和 Hy-MT 模型。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**桌面版隐私政策自 2026 年 10 月 24 日起生效，称应用没有账号、广告、分析或开发者运营的遥测。** 屏幕图像仅在你发起操作后截取，由本地 OCR 引擎在设备上处理。复制和翻译历史为可选项，保存在本地，详见[该政策](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md)。",
          "选择在线引擎时，要翻译的文字会发送给该服务商；政策列出了 Google 翻译、MyMemory、Lingva 和 LibreTranslate 实例，以及你自行配置的 API 连接。若为视觉 API 开启图像输入，所选图像也会一并发送。Argos Translate 和 Hy-MT 在软件包下载完成后于设备上翻译。网络访问还用于更新检查（Microsoft Store 版除外）以及 OCR 和翻译文件的可选下载。clickn.dev 网站按其自己的[隐私页面](https://clickn.dev/en/privacy/)使用访问分析，与应用本身无关。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发者的声明，而非审计结果。PromptQuorum 未检查该应用的网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**阅读外语游戏和应用的用户**，想要免费的屏幕翻译工具，并能容忍 OCR 的错误。",
          "**注重隐私的用户**，愿意下载离线模型，并在翻译前检查引擎设置。",
          "**能接受未签名安装包的用户**，可以在首次启动时自行确认安全提示。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**翻译和 OCR 质量。** 页面称准确度取决于字体和图像质量；PromptQuorum 未进行翻译，也没有找到基准测试。",
          "**离线模型。** 页面提到 Argos Translate 和 Hy-MT，但未给出体积、来源或语言覆盖范围。",
          "**硬件要求。** 桌面版未说明 CPU、内存或磁盘要求。",
          "**网络行为。** PromptQuorum 未检查流量，也未在断网状态下测试该应用。",
          "**游戏兼容性。** 页面称截屏限制可能阻止访问，但未说明反作弊方面的政策。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "请在各应用自己的页面核对最新的平台和许可证；它们均未与 Click'n'Translate 对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以离线使用吗？",
            "a": "产品页称可以，前提是先下载识别语言以及 Argos Translate 或 Hy-MT 模型；在线服务商仍需联网。PromptQuorum 未测试离线使用。"
          },
          {
            "q": "能读取有截屏保护的游戏文字吗？",
            "a": "页面称截屏限制可能阻止访问，且可能需要无边框或窗口模式。页面未提及反作弊系统。"
          },
          {
            "q": "为什么 Windows 或 macOS 会弹出警告？",
            "a": "据产品页，Windows 和 Mac 版本使用自签名证书，Mac 版未经 Apple 公证，因此 SmartScreen、Defender 或 Gatekeeper 可能提示。SHA-256 一致只能验证文件，不代表杀毒软件放行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Click'n'Translate 是一种免费、开源的方式，可翻译游戏、图片和应用中的屏幕文字，带有设备端 OCR 和有文档说明的离线选项。但离线引擎需要单独下载且未标明体积，Windows 和 Mac 版本为自签名，关于准确度、离线使用和游戏兼容性的说法也未在此验证。它适合想要免费屏幕翻译工具、并会在翻译私密文字前检查引擎的用户；需要经过验证的签名版本的人，应等待独立测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[产品页](https://translate.clickn.dev/en/) - 功能、引擎、要求和签名说明，核对于 2026 年 12 月 25 日。",
          "[工作原理](https://translate.clickn.dev/en/how-it-works/) - 本地与在线部分，核对于 2026 年 12 月 25 日。",
          "[README 与仓库](https://github.com/jabrailkhalil/clickntranslate) - 下载、快捷键、许可证和引擎设置，核对于 2026 年 12 月 25 日。",
          "[1.8.3 发布页](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - 发布日期、说明和文件列表，核对于 2026 年 12 月 25 日。",
          "[桌面版隐私政策](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - 自 2026 年 10 月 24 日起生效。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Click'n'Translate 리뷰: 오프라인 모드가 있는 화면 번역기",
    "seoTitle": "Click'n'Translate: 오프라인 번역은 모델 추가 필요",
    "intro": "Click'n'Translate는 Windows, macOS, Linux, Android에서 쓸 수 있는 무료 화면 번역·OCR 도구로, GPL-3.0 오픈 소스로 공개되어 있습니다. 이 리뷰는 제품 페이지, README, 개인정보 처리방침, 2026년 12월 1일 공개된 1.8.3 버전을 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Click'n'Translate는 게임과 앱 화면을 번역합니다. Google은 키 없이 되지만 오프라인 모드는 모델을 따로 내려받아야 합니다. 제한과 대안을 정리했습니다.",
    "twitterDescription": "Click'n'Translate는 게임과 앱 화면을 번역합니다. Google은 키 없이 되지만 오프라인 모드는 모델을 따로 내려받아야 합니다. 제한과 대안을 정리했습니다.",
    "audience": "게임 대사, 이미지, 앱 텍스트를 화면에서 번역하려는 분 중 기기에 남는 처리와 온라인으로 전송되는 처리, 서명되지 않은 빌드를 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Click'n'Translate 리뷰",
    "targetKeywords": [
      "click'n'translate 리뷰",
      "게임 화면 번역기",
      "오프라인 화면 번역",
      "ocr 번역 게임 windows",
      "argos translate hy-mt 오프라인",
      "click n translate 다운로드"
    ],
    "leadAnswerBlock": "**Click'n'Translate(버전 1.8.3, 2026년 12월 1일 공개)는 Windows, macOS, Linux, Android용 GPL-3.0 무료 화면 번역기로, 제작자에 따르면 기기 안의 OCR로 화면 속 글자를 읽습니다.** **번역 단계는 기본적으로 온라인이며, 오프라인 번역에는 Argos Translate 또는 Hy-MT 모델을 따로 내려받아야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Click'n'Translate는 텍스트를 온라인으로 보내지 않고 번역할 수 있습니까?",
        "answer": "제작자에 따르면 가능합니다. 인식 언어와 Argos Translate 또는 Hy-MT 모델을 내려받으면 데스크톱 번역이 기기 안에서 실행됩니다. 처음 상태에서는 Google 번역이 키 없이 작동하며, 온라인 엔진은 번역할 텍스트를 받습니다.",
        "bullets": [
          "Windows 10 또는 11(x64), macOS 13.4 이상, Linux(x86_64), Android 8.0 이상(ARM64)에서 실행됩니다.",
          "제품 페이지에 따르면 무료이며 계정과 광고가 없습니다.",
          "OCR은 내 컴퓨터에서 실행되며, 페이지에는 Windows OCR, Apple Vision, Tesseract가 나옵니다.",
          "제품 페이지에 따르면 Windows와 Mac 빌드는 자체 서명 인증서를 쓰고, Mac 앱은 Apple 공증을 받지 않았습니다."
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
        "label": "Click'n'Translate 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Click'n'Translate란?",
        "anchor": "what-is-click-n-translate"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "Click'n'Translate는 화면 속 글자를 읽어 번역하는 무료 오픈 소스 앱으로, 온라인으로도, 내려받은 오프라인 모델로도 쓸 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "게임, 이미지, 앱의 글자를 박스로 지정하거나 단축키로 화면 전체를 지정하면 번역문이 나타납니다. 텍스트가 기기를 떠나는지는 선택한 엔진에 따라 달라집니다."
          }
        ],
        "items": [
          "유지 관리: 버전 1.8.3은 2026년 12월 1일에 공개되어 이 리뷰 기준 3개월 이내이므로 방치 프로젝트 경고는 적용되지 않습니다.",
          "라이선스: GPL-3.0이며, 제품 페이지는 계정 없음, 광고 없음, 무료 다운로드라고 밝힙니다.",
          "오프라인: Argos Translate와 Hy-MT 모델을 미리 내려받아야 하며, 페이지에는 크기도 하드웨어 요건도 없습니다.",
          "서명: 제품 페이지에 따르면 Windows와 Mac 빌드는 자체 서명된 \"jabrailkhalil\" 인증서를 쓰므로 보안 경고가 뜰 수 있습니다.",
          "근거: 제품 페이지, README, 개인정보 처리방침, 릴리스 페이지를 2026년 12월 25일에 읽은 내용이며 직접 사용해 검증하지는 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Click'n'Translate를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 번역 품질, OCR 정확도, 오프라인 동작은 제작자의 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Click'n'Translate 설치하기 전에",
        "content": "**오프라인 엔진으로 바꾸지 않으면 Click'n'Translate는 텍스트를 온라인 서비스로 보내므로, 비공개 내용을 번역하기 전에 엔진 설정을 확인하십시오.**",
        "items": [
          "페이지가 앞세우지 않는 점: [README](https://github.com/jabrailkhalil/clickntranslate)에 따르면 Google은 키 없이 작동하고, 데스크톱 오프라인 번역은 설정의 엔진 및 API에서 언어 모델을 내려받아야 합니다.",
          "알려진 제한: [제품 페이지](https://translate.clickn.dev/en/)에 따르면 정확도는 글꼴과 이미지 품질에 좌우되며, 캡처 제한으로 게임을 읽지 못할 수 있습니다. 테두리 없는 창 또는 창 모드가 필요할 수 있습니다.",
          "주의: [제품 페이지](https://translate.clickn.dev/en/)에 따르면 Windows와 Mac 빌드는 자체 서명 인증서를 쓰며, Windows에서는 SmartScreen 경고가 뜰 수 있고 Mac 앱은 시스템 설정에서 허용해야 합니다. SHA-256이 일치해도 파일 확인일 뿐 백신의 승인은 아닙니다.",
          "대안: [LunaTranslator](/ko/power-local-llm/lunatranslator-review), [STranslate](/ko/power-local-llm/stranslate-review), [Argos Translate](/ko/power-local-llm/argos-translate-review).",
          "이 페이지가 더하는 것: 로컬 처리와 온라인 처리의 구분, 플랫폼별 빌드, 서명되지 않은 빌드에 관한 사실을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했으며 PromptQuorum은 Click'n'Translate를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-click-n-translate",
        "title": "Click'n'Translate란?",
        "content": [
          "**Click'n'Translate는 화면 속 글자, 이미지 속 글자, 선택한 텍스트를 번역하는 데스크톱·Android 앱입니다.** 제품 페이지는 게임과 앱용 화면 번역·OCR 도구라고 설명하고, 개인정보 처리방침은 배포자를 Jabrail Digital로 밝힙니다. 코드는 [jabrailkhalil/clickntranslate](https://github.com/jabrailkhalil/clickntranslate)에 있습니다.",
          "화면 속 글자를 박스로 지정하거나, 이미지에서 글자를 복사하거나, 선택한 텍스트를 별도 창에서 번역하거나, 동적 번역으로 계속 바뀌는 대사를 따라가거나, TXT·Markdown·DOCX·PDF·HTML·RTF 파일을 번역할 수 있습니다. 페이지에 따르면 인식은 로컬에서 이루어지고, 번역은 엔진에 따라 온라인 또는 오프라인입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Click'n'Translate는 제품 페이지에서 연결되는 프로젝트의 GitHub 릴리스 페이지에서 Windows, macOS, Linux, Android용으로 무료로 내려받을 수 있습니다.**"
        ],
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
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
        "note": "확인한 버전: 1.8.3. GitHub 릴리스 페이지에 따르면 2026년 12월 1일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 같은 페이지에 포터블 ZIP·tar.gz 빌드와 SHA-256 체크섬 파일이 있고, Microsoft Store 버전은 스토어를 통해 업데이트됩니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**Click'n'Translate에는 지원되는 운영체제가 필요하며, 오프라인 사용에는 추가 다운로드가 필요하지만 페이지는 그 크기를 밝히지 않습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Windows",
            "출처의 설명": "Windows 10 또는 11, x64. 포터블 ZIP에 Python 포함"
          },
          {
            "항목": "macOS",
            "출처의 설명": "13.4 이상, Apple Silicon 또는 Intel. 화면 기록 및 손쉬운 사용 권한 필요"
          },
          {
            "항목": "Linux",
            "출처의 설명": "x86_64. AppImage에 실행 권한 부여 필요"
          },
          {
            "항목": "Android",
            "출처의 설명": "8.0 이상, ARM64. 오버레이 및 화면 캡처 권한 필요"
          },
          {
            "항목": "오프라인 모델",
            "출처의 설명": "Argos Translate 또는 Hy-MT, 미리 다운로드. 크기 미기재"
          },
          {
            "항목": "CPU, RAM, 디스크",
            "출처의 설명": "데스크톱 빌드에 대해 미기재"
          }
        ],
        "note": "페이지는 시스템별 기본 OCR 엔진이 무엇인지, 게임 화면을 어떻게 캡처하는지 설명하지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 제품 페이지, README, 개인정보 처리방침에서 가져온 것이며 검증한 것이 아닙니다.**"
        ],
        "items": [
          "**영역 번역과 전체 화면 번역.** 박스로 지정하거나 단축키를 누릅니다. Ctrl+Alt+T(Windows)나 Command+Option+T(Mac) 같은 기본 단축키는 설정에서 바꿀 수 있습니다.",
          "**동적 번역.** 대화 상자를 한 번 선택하면 새 줄이 나타날 때마다 번역이 갱신되며, 원문 위나 별도 영역에 표시됩니다.",
          "**이미지에서 글자 복사.** OCR로 이미지 속 글자를 복사해 다른 곳에 붙여 넣을 수 있습니다.",
          "**문서 입력.** TXT, Markdown, DOCX, PDF, HTML, RTF 파일을 번역할 수 있습니다.",
          "**엔진 선택.** Google 번역은 키가 필요 없으며, 언어 팩 및 API에서 직접 API 키를 추가하거나 오프라인 Argos Translate와 Hy-MT 모델을 쓸 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**2026년 10월 24일부터 시행되는 데스크톱 개인정보 처리방침은 앱에 계정, 광고, 분석, 개발자가 운영하는 원격 측정이 없다고 밝힙니다.** 화면 이미지는 사용자가 동작을 시작한 뒤에만 캡처되며, 로컬 OCR 엔진이 기기에서 처리합니다. 복사·번역 기록은 선택 사항이며 로컬에 저장됩니다([방침](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) 기준).",
          "온라인 엔진을 선택하면 번역할 텍스트가 해당 제공업체로 전송됩니다. 방침에는 Google 번역, MyMemory, Lingva, LibreTranslate 인스턴스와 사용자가 설정하는 API 연결이 나옵니다. 비전 API에서 이미지 입력을 켜면 선택한 이미지도 함께 전송됩니다. Argos Translate와 Hy-MT는 패키지를 내려받은 뒤 기기에서 번역합니다. 네트워크는 업데이트 확인(Microsoft Store 빌드 제외)과 OCR·번역 파일의 선택적 다운로드에도 쓰입니다. clickn.dev 웹사이트는 자체 [개인정보 페이지](https://clickn.dev/en/privacy/)에 따라 방문 분석을 사용하며, 앱과는 별개입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작자의 선언이며 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 점검하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**외국어 게임과 앱을 읽어야 하는 분**으로, 무료 화면 번역기를 찾고 OCR 오류를 감수할 수 있는 분.",
          "**개인정보를 중시하는 분**으로, 오프라인 모델을 내려받고 번역 전에 엔진을 확인할 수 있는 분.",
          "**서명되지 않은 빌드를 받아들일 수 있는 분**으로, 첫 실행 때 보안 안내를 직접 승인할 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**번역과 OCR 품질.** 페이지는 정확도가 글꼴과 이미지 품질에 좌우된다고 밝힙니다. PromptQuorum은 번역을 실행하지 않았고 벤치마크도 찾지 못했습니다.",
          "**오프라인 모델.** 페이지는 Argos Translate와 Hy-MT를 언급하지만 크기, 출처, 지원 언어는 밝히지 않습니다.",
          "**하드웨어 요건.** 데스크톱 빌드의 CPU, RAM, 디스크 요건은 기재되어 있지 않습니다.",
          "**네트워크 동작.** PromptQuorum은 트래픽을 점검하지 않았고 네트워크를 끈 상태에서도 시험하지 않았습니다.",
          "**게임 호환성.** 페이지는 캡처 제한으로 접근이 막힐 수 있다고만 하며 안티치트 정책은 밝히지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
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
        "note": "각 앱의 최신 플랫폼과 라이선스는 해당 앱 페이지에서 확인하십시오. 어느 것도 Click'n'Translate와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "오프라인에서 쓸 수 있습니까?",
            "a": "제품 페이지는 인식 언어와 Argos Translate 또는 Hy-MT 모델을 내려받은 뒤에는 가능하다고 밝힙니다. 온라인 제공업체는 여전히 인터넷이 필요합니다. PromptQuorum은 오프라인 사용을 시험하지 않았습니다."
          },
          {
            "q": "캡처 보호가 걸린 게임의 글자도 읽습니까?",
            "a": "페이지는 캡처 제한으로 접근이 막힐 수 있고 테두리 없는 창 또는 창 모드가 필요할 수 있다고 밝힙니다. 안티치트 시스템에 대한 언급은 없습니다."
          },
          {
            "q": "Windows나 macOS가 왜 경고를 띄웁니까?",
            "a": "제품 페이지에 따르면 Windows와 Mac 빌드는 자체 서명 인증서를 쓰고 Mac 앱은 Apple 공증을 받지 않아서 SmartScreen, Defender, Gatekeeper가 경고할 수 있습니다. SHA-256이 일치해도 파일 확인일 뿐 백신의 승인은 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Click'n'Translate는 게임, 이미지, 앱의 화면 속 글자를 번역하는 무료 오픈 소스 수단으로, 기기 내 OCR과 문서화된 오프라인 옵션을 갖췄습니다. 반면 오프라인 엔진은 크기가 밝혀지지 않은 별도 다운로드가 필요하고, Windows와 Mac 빌드는 자체 서명이며, 정확도·오프라인 사용·게임 호환성에 관한 설명은 여기서 검증하지 않았습니다. 무료 화면 번역기를 원하고 비공개 글을 번역하기 전에 엔진을 확인할 수 있는 분께 맞습니다. 검증된 서명 빌드가 필요하다면 독립적인 테스트를 기다리는 편이 좋습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[제품 페이지](https://translate.clickn.dev/en/) - 기능, 엔진, 요건, 서명 관련 안내. 2026년 12월 25일 확인.",
          "[작동 방식](https://translate.clickn.dev/en/how-it-works/) - 로컬 처리와 온라인 처리. 2026년 12월 25일 확인.",
          "[README 및 저장소](https://github.com/jabrailkhalil/clickntranslate) - 다운로드, 단축키, 라이선스, 엔진 설정. 2026년 12월 25일 확인.",
          "[릴리스 1.8.3](https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3) - 공개일, 릴리스 노트, 파일 목록. 2026년 12월 25일 확인.",
          "[데스크톱 개인정보 처리방침](https://github.com/jabrailkhalil/clickntranslate/blob/main/docs/PRIVACY.md) - 2026년 10월 24일 시행."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LunaTranslator 리뷰](/ko/power-local-llm/lunatranslator-review) - OCR과 로컬 모델을 지원하는 비주얼 노벨 번역기.",
          "[STranslate 리뷰](/ko/power-local-llm/stranslate-review) - 텍스트와 스크린샷용 Windows 번역기.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) - 오프라인 번역 라이브러리.",
          "[GameStringer 리뷰](/ko/power-local-llm/gamestringer-review) - Ollama 또는 LM Studio를 쓰는 게임 번역.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) - 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  },
}
