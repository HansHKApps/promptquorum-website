// VocaPhone Review: Android release, iPhone TestFlight beta limits and data flow (FeatureAppPost)
// Slug: vocaphone-review
// Companion to: futo-voice-input-review, dictate-keyboard-review, vocamac-review, vocalinux-review
// Sources (all read 2026-12-26, no hands-on testing): vocaphone.vocahq.com (home, /android/, /privacy/; robots.txt allows all), the
// VocaHQ/vocaphone GitHub repository (README, LICENSE = AGPL-3.0, docs/privacy.md, GitHub API: release android/v0.2.12 published 2026-12-25 with asset list,
// release ios/v1.0.47 published 2026-12-25, commits 2026-12-25, open issues 403, 476, 525), vocahq.com (family page). Free app, no currency figures, so no currency localisation.
// HQ: the site and privacy page name VocaHQ and an email only, no address or country: no flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://vocaphone.vocahq.com",
    "nugget": {
      "angle": "Free Offline Voice Keyboard",
      "fact": "Per the maker, speech-to-text runs on the phone after a one-time model download, free and with no account or subscription.",
      "sourceUrl": "https://github.com/VocaHQ/vocaphone",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone Review: Free Offline Voice Keyboard for Phones",
    "seoTitle": "VocaPhone Review: Free Offline Voice Keyboard for Phones",
    "intro": "VocaPhone is a free voice keyboard for Android and iPhone that, per its maker VocaHQ, turns speech into text on the phone after a one-time model download. This review reflects its website, privacy page, README and release notes read on 26 December 2026.",
    "metaDescription": "VocaPhone turns speech into text on your phone, free and with no account. Android 13+ app, iPhone beta, setup steps and what to check.",
    "twitterDescription": "VocaPhone review: a free voice keyboard with on-device speech-to-text for Android and an iPhone beta.",
    "audience": "People who want a free voice keyboard that transcribes on the phone, and who need to know what the Android and iPhone versions can and cannot do today.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "vocaphone review",
      "vocaphone android",
      "vocaphone iphone",
      "vocaphone testflight",
      "vocahq vocaphone",
      "offline voice keyboard android",
      "on-device dictation keyboard"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone is a free, open-source voice keyboard that, per its maker, turns speech into text on the phone, with no account and no subscription.** **Android 0.2.12 is on Google Play and F-Droid; on iPhone it is still a public TestFlight beta.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can VocaPhone dictate without a cloud service?",
        "answer": "Yes, per the maker: after a one-time model download, speech-to-text runs on the phone at no cost. Android has a regular release; iPhone is a TestFlight beta (iOS 17 or newer).",
        "bullets": [
          "Android 13 or newer: Google Play, F-Droid or a signed APK from GitHub.",
          "Speech models are downloaded once, then run offline, per the maker.",
          "No account and no subscription; the code is AGPL-3.0.",
          "Per the privacy page, audio leaves the phone only if you set an optional self-hosted VocaGateway."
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
        "label": "Before You Install VocaPhone",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is VocaPhone?",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up VocaPhone on Android",
        "anchor": "setup"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Described by the Project",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "VocaPhone is a free voice-dictation keyboard whose speech-to-text models run on the phone, with an Android release and an iPhone beta."
          },
          {
            "type": "plain-terms",
            "text": "You install it as a keyboard, download a speech model once, then tap the microphone and the words appear where your cursor is, according to the maker."
          }
        ],
        "items": [
          "Maintenance: Android 0.2.12 was released on 25 December 2026 and an iOS build (1.0.48) on 29 December 2026.",
          "Android: Android 13 or newer from Google Play, F-Droid or a signed APK.",
          "iPhone: iOS 17 or newer through a TestFlight beta or a build from source; no App Store release.",
          "Models: the website lists Whisper, Parakeet, Qwen3-ASR and SenseVoice among 16 models on iPhone and 13 on Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested VocaPhone. This review rests on its website, privacy page, README and release notes; accuracy, speed and privacy statements are the maker’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install VocaPhone",
        "content": "**On iPhone, VocaPhone is a beta and on-device dictation records in the containing app, and one Android build asks for accessibility access, so check which build you want.**",
        "items": [
          "Per the [README](https://github.com/VocaHQ/vocaphone), a TestFlight build expires after 90 days, the beta has a tester limit, and iOS keyboards cannot record, so recording happens in the containing app.",
          "Known problems: open user reports on GitHub include [dictation lost when the screen turns off](https://github.com/VocaHQ/vocaphone/issues/403) and [text not inserted into WhatsApp from the floating microphone](https://github.com/VocaHQ/vocaphone/issues/476); both were open on 26 December 2026 and are unconfirmed reports.",
          "Be careful: the separate VocaPhoneX build dictates through an accessibility service, and one open user report says a [banking app stayed blocked](https://github.com/VocaHQ/vocaphone/issues/525) after granting it; the README says to install the standard APK if you want the keyboard.",
          "Alternatives: [FUTO Voice Input](/power-local-llm/futo-voice-input-review) and [Dictate Keyboard](/power-local-llm/dictate-keyboard-review) on Android, or the same maker’s [VocaMac](/power-local-llm/vocamac-review) on Mac."
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "What Is VocaPhone?",
        "content": [
          "**VocaPhone is the phone member of the Voca family of speech-to-text apps from VocaHQ, next to VocaMac, VocaLinux and VocaWin.** On Android it is a normal system keyboard you select when you want to dictate; on iPhone it is a custom keyboard plus a containing app. Both insert the transcript at the cursor.",
          "The code is on GitHub as [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) under AGPL-3.0, and the product site is [vocaphone.vocahq.com](https://vocaphone.vocahq.com). The site names VocaHQ as the developer and lists an email contact; it names no company address or country."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**VocaPhone is free; Android comes from three sources and iPhone from a beta or a source build.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Android, Google Play",
            "How to get it": "[VocaPhone on Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "Option": "Android, F-Droid",
            "How to get it": "[F-Droid listing](https://f-droid.org/packages/com.vocahq.vocaphone/) (builds from source, Whisper models only)"
          },
          {
            "Option": "Android, APK",
            "How to get it": "[Release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) with checksum files"
          },
          {
            "Option": "iPhone, beta",
            "How to get it": "[TestFlight beta](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 or newer)"
          },
          {
            "Option": "iPhone, source",
            "How to get it": "Build in Xcode; see the [iPhone guide](https://vocaphone.vocahq.com/iphone/)"
          },
          {
            "Option": "Website",
            "How to get it": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "Option": "Privacy page",
            "How to get it": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "Version reviewed: Android 0.2.12, published on 25 December 2026 per the GitHub release page. The main APK is about 73 MB per the release asset list; models are downloaded separately."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up VocaPhone on Android",
        "numberedItems": [
          "Install VocaPhone from Google Play, F-Droid or the signed APK on GitHub (Android 13 or newer).",
          "Enable VocaPhone in Android’s keyboard settings.",
          "Grant microphone access, and notifications if asked.",
          "Download a speech-to-text model inside the app.",
          "Select VocaPhone as your keyboard in any text field, tap the microphone and speak."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**The sources publish no RAM or storage minimum; what you need depends mostly on the speech model you download.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Android",
            "What the sources say": "Android 13 or newer"
          },
          {
            "Item": "iPhone",
            "What the sources say": "iOS 17 or newer; a Mac, Xcode and a signing team to build from source"
          },
          {
            "Item": "Models",
            "What the sources say": "Downloaded once inside the app; 16 on iPhone, 13 on Android"
          },
          {
            "Item": "Languages",
            "What the sources say": "54 transcription languages plus Automatic (README); availability depends on the model"
          },
          {
            "Item": "Permissions",
            "What the sources say": "Microphone; on iPhone also Full Access for the keyboard (README)"
          },
          {
            "Item": "Gateway",
            "What the sources say": "Optional self-hosted VocaGateway on macOS, Linux or Docker"
          }
        ],
        "note": "No hardware minimum is published, so speed on your phone is unknown."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Option",
          "What it offers",
          "Where it runs"
        ],
        "rows": [
          {
            "Option": "Built-in speech models",
            "What it offers": "Whisper, Parakeet, Qwen3-ASR and SenseVoice, among 16 on iPhone and 13 on Android (website)",
            "Where it runs": "On the phone"
          },
          {
            "Option": "F-Droid build",
            "What it offers": "Whisper models only",
            "Where it runs": "On the phone"
          },
          {
            "Option": "VocaGateway (optional)",
            "What it offers": "Larger models or shared compute",
            "Where it runs": "A server you run"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Described by the Project",
        "content": [
          "**These features are described on the website or in the README.**"
        ],
        "items": [
          "**Dictation at the cursor.** The keyboard inserts the transcript in the field you are already using.",
          "**On-device models.** After a model download, dictation needs no gateway; the website names Whisper, Parakeet, Qwen3-ASR and SenseVoice.",
          "**Cleanup.** Per the README, hesitation sounds, false starts and repeats are dropped on the phone, and an optional English grammar model of 28 MB is off by default.",
          "**Writing styles and corrections.** Four writing styles per the README, spoken punctuation (off by default) and spoken corrections.",
          "**Optional translation.** On-device translation where a model was trained for it, such as Canary between English, German, Spanish and French.",
          "**Optional gateway.** A self-hosted [VocaGateway](https://github.com/VocaHQ/vocagateway) for larger models; the README calls that path self-hosted, not on-device."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Messages and notes.** Switch to the VocaPhone keyboard and dictate into the field where your cursor is.",
          "**Cleaner text.** Clean up speech is on by default and drops “um”, false starts and repeated words on the phone.",
          "**Translation.** Where a model supports it, set a Translate to language; the README names Canary for English, German, Spanish and French."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Keyboard missing on iPhone.** Add it under Settings → General → Keyboard → Keyboards.",
          "**No recording on iPhone.** Turn on Allow Full Access for the keyboard and allow the microphone for the app.",
          "**Recording stops early.** It ends at the maximum length, 5 minutes by default; change it under Settings → Dictation.",
          "**Expecting every language in every model.** The app lists 54 languages, but availability depends on the model."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the website, audio and speech-to-text stay on the phone by default, and VocaHQ never receives your speech.** Successful recordings are deleted after the transcript is stored; failed ones are kept for a retry window you choose (1, 6 or 24 hours) on Android.",
          "The [privacy page](https://vocaphone.vocahq.com/privacy/) says the Android keyboard reads up to 200 characters before the cursor and 8 after, never in password, PIN or private fields, while the README says it does not read surrounding field contents. Usage reporting in Play builds is optional and off by default, and F-Droid builds compile it out. With a gateway set, audio goes to that gateway."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Android users** who want a free keyboard that dictates offline and can accept a beta-stage project.",
          "**People who run their own server** and want an optional self-hosted gateway for larger models.",
          "**iPhone users comfortable with TestFlight** who accept the 90-day build expiry."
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
            "App": "[FUTO Voice Input](/power-local-llm/futo-voice-input-review)",
            "Platforms": "Android",
            "Price / license": "Free, optional paid license / source-available, non-commercial",
            "Key difference": "On-device dictation add-on for Android keyboards; no iPhone version"
          },
          {
            "App": "[Dictate Keyboard](/power-local-llm/dictate-keyboard-review)",
            "Platforms": "Android",
            "Price / license": "Paid on Google Play / Apache-2.0 source",
            "Key difference": "Cloud provider by default, on-device models optional"
          },
          {
            "App": "[VocaMac](/power-local-llm/vocamac-review)",
            "Platforms": "Mac",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Same maker, desktop dictation with on-device engines"
          },
          {
            "App": "[VocaLinux](/power-local-llm/vocalinux-review)",
            "Platforms": "Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Same maker, desktop dictation for Linux"
          }
        ],
        "note": "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does VocaPhone work offline?",
            "a": "Per the website, models are downloaded once and then run offline."
          },
          {
            "q": "Is VocaPhone on the App Store?",
            "a": "Not yet. The website says the iPhone app has no App Store release; it is available through a public TestFlight beta or a build from source."
          },
          {
            "q": "Is VocaPhone open source?",
            "a": "Yes, the repository is licensed under AGPL-3.0, which also requires modified versions offered as a network service to share their source."
          },
          {
            "q": "Who makes VocaPhone?",
            "a": "The website names VocaHQ as the developer and lists an email address; no company address or country is given."
          },
          {
            "q": "What is the latest version of VocaPhone?",
            "a": "The Android release is [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), published on 25 December 2026; the newest iPhone build in the repository releases is 1.0.48 of 29 December 2026. Checked on 1 January 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VocaPhone is a free, actively developed voice keyboard that, per its maker, transcribes on the phone with downloaded models and sends audio nowhere unless you set your own gateway. On iPhone it is still a beta that expires every 90 days, and one Android build needs accessibility access. Try the standard Android build first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[VocaPhone website](https://vocaphone.vocahq.com) — product summary, checked 26 December 2026.",
          "[VocaPhone privacy page](https://vocaphone.vocahq.com/privacy/) — data flow and reporting.",
          "[VocaPhone on GitHub](https://github.com/VocaHQ/vocaphone) — README, AGPL-3.0 license and open issues.",
          "[Android release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — release notes and asset list.",
          "[VocaHQ](https://vocahq.com) — the maker’s family of apps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FUTO Voice Input Review](/power-local-llm/futo-voice-input-review) — an Android dictation add-on with on-device models.",
          "[Dictate Keyboard Review](/power-local-llm/dictate-keyboard-review) — an Android keyboard with cloud and on-device options.",
          "[VocaMac Review](/power-local-llm/vocamac-review) — the Mac sibling of VocaPhone.",
          "[VocaLinux Review](/power-local-llm/vocalinux-review) — the Linux sibling.",
          "[Local AI App Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "VocaPhone Review: Free Offline Voice Keyboard for Phones",
      "description": "VocaPhone turns speech into text on your phone, free and with no account. Android 13+ app, iPhone beta, setup steps and what to check.",
      "url": "https://www.promptquorum.com/power-local-llm/vocaphone-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a free voice keyboard that transcribes on the phone"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VocaPhone",
          "url": "https://vocaphone.vocahq.com",
          "applicationCategory": "UtilitiesApplication",
          "operatingSystem": "Android, iOS",
          "softwareVersion": "0.2.12",
          "license": "https://www.gnu.org/licenses/agpl-3.0.html",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vocaphone-review"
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
          "name": "VocaPhone Review",
          "item": "https://www.promptquorum.com/power-local-llm/vocaphone-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone Review: kostenlose Offline-Sprachtastatur",
    "seoTitle": "VocaPhone Review: kostenlose Offline-Sprachtastatur",
    "intro": "VocaPhone ist eine kostenlose Sprachtastatur für Android und iPhone, die laut Entwickler VocaHQ nach einem einmaligen Modell-Download Sprache direkt auf dem Smartphone in Text umwandelt. Diese Rezension beruht auf Website, Datenschutzseite, README und Release-Notes, gelesen am 26. Dezember 2026.",
    "metaDescription": "VocaPhone wandelt Sprache auf dem Smartphone in Text um, kostenlos und ohne Konto. Android ab 13, iPhone als Beta, Einrichtung und Hinweise.",
    "twitterDescription": "VocaPhone Review: kostenlose Sprachtastatur mit Erkennung auf dem Gerät für Android, iPhone als Beta.",
    "audience": "Menschen, die eine kostenlose Sprachtastatur mit Transkription auf dem Gerät suchen und wissen wollen, was die Android- und die iPhone-Version heute können und was nicht.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "VocaPhone Test",
      "VocaPhone Android",
      "VocaPhone iPhone",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "Offline-Sprachtastatur Android",
      "Diktat-Tastatur auf dem Gerät"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone ist eine kostenlose Open-Source-Sprachtastatur, die laut Entwickler Sprache auf dem Smartphone in Text umwandelt, ohne Konto und ohne Abo.** **Android 0.2.12 gibt es bei Google Play und F-Droid; auf dem iPhone ist es noch eine öffentliche TestFlight-Beta.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann VocaPhone ohne Cloud-Dienst diktieren?",
        "answer": "Ja, laut Entwickler: Nach einem einmaligen Modell-Download läuft die Spracherkennung kostenlos auf dem Smartphone. Für Android gibt es eine reguläre Version, für das iPhone eine TestFlight-Beta (ab iOS 17).",
        "bullets": [
          "Android 13 oder neuer: Google Play, F-Droid oder signierte APK von GitHub.",
          "Sprachmodelle werden einmal geladen und laufen danach offline, so der Entwickler.",
          "Kein Konto und kein Abo; der Code steht unter AGPL-3.0.",
          "Laut Datenschutzseite verlässt Audio das Handy nur, wenn Sie ein eigenes VocaGateway einrichten."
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
        "label": "Vor der Installation von VocaPhone",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist VocaPhone?",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "VocaPhone auf Android einrichten",
        "anchor": "setup"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut Projekt",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "VocaPhone ist eine kostenlose Diktier-Tastatur, deren Spracherkennungsmodelle auf dem Smartphone laufen, mit Android-Version und iPhone-Beta."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie als Tastatur, laden einmal ein Sprachmodell und tippen dann auf das Mikrofon; der Text erscheint laut Entwickler dort, wo Ihr Cursor steht."
          }
        ],
        "items": [
          "Pflege: Android 0.2.12 erschien am 25. Dezember 2026, ein iOS-Build (1.0.48) am 29. Dezember 2026.",
          "Android: Android 13 oder neuer über Google Play, F-Droid oder signierte APK.",
          "iPhone: iOS 17 oder neuer über eine TestFlight-Beta oder einen Build aus dem Quellcode; keine App-Store-Version.",
          "Modelle: Die Website nennt Whisper, Parakeet, Qwen3-ASR und SenseVoice unter 16 Modellen auf dem iPhone und 13 auf Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat VocaPhone nicht selbst praktisch getestet. Diese Rezension stützt sich auf Website, Datenschutzseite, README und Release-Notes; Angaben zu Genauigkeit, Tempo und Datenschutz stammen vom Entwickler."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von VocaPhone",
        "content": "**Auf dem iPhone ist VocaPhone eine Beta, bei lokaler Erkennung nimmt die zugehörige App auf, und ein Android-Build verlangt Bedienungshilfen-Zugriff; prüfen Sie daher, welchen Build Sie wollen.**",
        "items": [
          "Laut [README](https://github.com/VocaHQ/vocaphone) läuft ein TestFlight-Build nach 90 Tagen ab, die Beta hat eine Testerobergrenze, und iOS-Tastaturen können nicht aufnehmen, sodass die Aufnahme in der zugehörigen App stattfindet.",
          "Bekannte Probleme: Offene Nutzermeldungen auf GitHub betreffen unter anderem [verlorene Diktate, wenn der Bildschirm ausgeht](https://github.com/VocaHQ/vocaphone/issues/403) und [Text, der über das schwebende Mikrofon nicht in WhatsApp ankommt](https://github.com/VocaHQ/vocaphone/issues/476); beide waren am 26. Dezember 2026 offen und sind unbestätigte Meldungen.",
          "Vorsicht: Der separate Build VocaPhoneX diktiert über einen Bedienungshilfen-Dienst, und eine offene Nutzermeldung berichtet, dass eine [Banking-App blockiert blieb](https://github.com/VocaHQ/vocaphone/issues/525), nachdem er freigegeben wurde; laut README installieren Sie die Standard-APK, wenn Sie die Tastatur wollen.",
          "Alternativen: [FUTO Voice Input](/de/power-local-llm/futo-voice-input-review) und [Dictate Keyboard](/de/power-local-llm/dictate-keyboard-review) auf Android oder [VocaMac](/de/power-local-llm/vocamac-review) desselben Entwicklers für den Mac."
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "Was ist VocaPhone?",
        "content": [
          "**VocaPhone ist das Smartphone-Mitglied der Voca-Familie von Sprache-zu-Text-Apps von VocaHQ, neben VocaMac, VocaLinux und VocaWin.** Auf Android ist es eine normale System-Tastatur, die Sie zum Diktieren auswählen; auf dem iPhone besteht es aus einer eigenen Tastatur und einer zugehörigen App. Beide fügen den Text an der Cursorposition ein.",
          "Der Code liegt als [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) unter AGPL-3.0 auf GitHub, die Produktseite ist [vocaphone.vocahq.com](https://vocaphone.vocahq.com). Die Seite nennt VocaHQ als Entwickler und eine E-Mail-Adresse, aber keine Firmenadresse und kein Land."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**VocaPhone ist kostenlos; Android gibt es aus drei Quellen, das iPhone als Beta oder per Quellcode-Build.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Android, Google Play",
            "So bekommen Sie es": "[VocaPhone bei Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "Option": "Android, F-Droid",
            "So bekommen Sie es": "[F-Droid-Eintrag](https://f-droid.org/packages/com.vocahq.vocaphone/) (Build aus Quellcode, nur Whisper-Modelle)"
          },
          {
            "Option": "Android, APK",
            "So bekommen Sie es": "[Release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) mit Prüfsummen-Dateien"
          },
          {
            "Option": "iPhone, Beta",
            "So bekommen Sie es": "[TestFlight-Beta](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 oder neuer)"
          },
          {
            "Option": "iPhone, Quellcode",
            "So bekommen Sie es": "Build mit Xcode; siehe [iPhone-Anleitung](https://vocaphone.vocahq.com/iphone/)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "Option": "Datenschutzseite",
            "So bekommen Sie es": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "Besprochene Version: Android 0.2.12, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht. Die Haupt-APK ist laut Asset-Liste rund 73 MB groß; Modelle werden separat geladen."
      },
      "setup": {
        "id": "setup",
        "title": "VocaPhone auf Android einrichten",
        "numberedItems": [
          "VocaPhone aus Google Play, F-Droid oder als signierte APK von GitHub installieren (ab Android 13).",
          "VocaPhone in den Android-Tastatureinstellungen aktivieren.",
          "Mikrofonzugriff erlauben, auf Nachfrage auch Benachrichtigungen.",
          "In der App ein Spracherkennungsmodell herunterladen.",
          "In einem Textfeld VocaPhone als Tastatur wählen, auf das Mikrofon tippen und sprechen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**Die Quellen nennen kein Minimum an RAM oder Speicher; was Sie brauchen, hängt vor allem vom geladenen Sprachmodell ab.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Android",
            "Was die Quellen sagen": "Android 13 oder neuer"
          },
          {
            "Punkt": "iPhone",
            "Was die Quellen sagen": "iOS 17 oder neuer; für den Quellcode-Build ein Mac, Xcode und ein Signing-Team"
          },
          {
            "Punkt": "Modelle",
            "Was die Quellen sagen": "Einmal in der App geladen; 16 auf dem iPhone, 13 auf Android"
          },
          {
            "Punkt": "Sprachen",
            "Was die Quellen sagen": "54 Transkriptionssprachen plus Automatisch (README); je nach Modell verfügbar"
          },
          {
            "Punkt": "Berechtigungen",
            "Was die Quellen sagen": "Mikrofon; auf dem iPhone zusätzlich Vollzugriff für die Tastatur (README)"
          },
          {
            "Punkt": "Gateway",
            "Was die Quellen sagen": "Optionales eigenes VocaGateway auf macOS, Linux oder Docker"
          }
        ],
        "note": "Es ist keine Hardware-Mindestanforderung veröffentlicht; das Tempo auf Ihrem Gerät ist daher unbekannt."
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "columns": [
          "Option",
          "Angebot",
          "Läuft auf"
        ],
        "rows": [
          {
            "Option": "Eingebaute Sprachmodelle",
            "Angebot": "Whisper, Parakeet, Qwen3-ASR und SenseVoice, unter 16 auf dem iPhone und 13 auf Android (Website)",
            "Läuft auf": "Smartphone"
          },
          {
            "Option": "F-Droid-Build",
            "Angebot": "Nur Whisper-Modelle",
            "Läuft auf": "Smartphone"
          },
          {
            "Option": "VocaGateway (optional)",
            "Angebot": "Größere Modelle oder geteilte Rechenleistung",
            "Läuft auf": "Eigener Server"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projekt",
        "content": [
          "**Diese Funktionen sind auf der Website oder im README beschrieben.**"
        ],
        "items": [
          "**Diktat am Cursor.** Die Tastatur fügt den Text in das Feld ein, in dem Sie ohnehin tippen.",
          "**Modelle auf dem Gerät.** Nach dem Modell-Download braucht das Diktat kein Gateway; die Website nennt Whisper, Parakeet, Qwen3-ASR und SenseVoice.",
          "**Bereinigung.** Laut README werden Füllwörter, Satzabbrüche und Wiederholungen auf dem Handy entfernt; ein optionales englisches Grammatikmodell mit 28 MB ist standardmäßig aus.",
          "**Schreibstile und Korrekturen.** Laut README vier Schreibstile, gesprochene Satzzeichen (standardmäßig aus) und gesprochene Korrekturen.",
          "**Optionale Übersetzung.** Übersetzung auf dem Gerät, wo ein Modell dafür trainiert wurde, etwa Canary zwischen Englisch, Deutsch, Spanisch und Französisch.",
          "**Optionales Gateway.** Ein eigenes [VocaGateway](https://github.com/VocaHQ/vocagateway) für größere Modelle; laut README ist dieser Weg selbst gehostet, nicht auf dem Gerät."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Nachrichten und Notizen.** Zur VocaPhone-Tastatur wechseln und in das Feld diktieren, in dem der Cursor steht.",
          "**Saubererer Text.** Die Sprachbereinigung ist voreingestellt an und entfernt Füllwörter, Satzabbrüche und Wiederholungen auf dem Gerät.",
          "**Übersetzung.** Wo ein Modell es unterstützt, eine Zielsprache wählen; das README nennt Canary für Englisch, Deutsch, Spanisch und Französisch."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Tastatur fehlt auf dem iPhone.** Unter Einstellungen → Allgemein → Tastatur → Tastaturen hinzufügen.",
          "**Keine Aufnahme auf dem iPhone.** Vollzugriff für die Tastatur aktivieren und der App das Mikrofon erlauben.",
          "**Aufnahme endet früh.** Sie endet bei der Höchstdauer, voreingestellt 5 Minuten; änderbar unter Einstellungen → Diktat.",
          "**Jede Sprache in jedem Modell erwarten.** Die App listet 54 Sprachen, die Verfügbarkeit hängt vom Modell ab."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Website bleiben Audio und Spracherkennung standardmäßig auf dem Handy, und VocaHQ erhält Ihre Sprache nie.** Erfolgreiche Aufnahmen werden nach dem Speichern des Textes gelöscht; fehlgeschlagene bleiben auf Android für ein wählbares Zeitfenster (1, 6 oder 24 Stunden) für einen neuen Versuch erhalten.",
          "Die [Datenschutzseite](https://vocaphone.vocahq.com/privacy/) sagt, die Android-Tastatur lese bis zu 200 Zeichen vor und 8 nach dem Cursor, nie in Passwort-, PIN- oder privaten Feldern, während das README sagt, sie lese keine umgebenden Feldinhalte. Die Nutzungsstatistik in Play-Builds ist optional und standardmäßig aus, F-Droid-Builds enthalten sie nicht. Mit eingerichtetem Gateway geht das Audio an dieses Gateway."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Android-Nutzer**, die eine kostenlose Tastatur mit Offline-Diktat wollen und ein Projekt im Beta-Stadium akzeptieren.",
          "**Menschen mit eigenem Server**, die ein optionales Gateway für größere Modelle betreiben möchten.",
          "**iPhone-Nutzer, die mit TestFlight zurechtkommen** und den Ablauf der Builds nach 90 Tagen akzeptieren."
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
            "App": "[FUTO Voice Input](/de/power-local-llm/futo-voice-input-review)",
            "Plattformen": "Android",
            "Preis / Lizenz": "Kostenlos, optionale Bezahllizenz / Source-available, nicht kommerziell",
            "Wichtigster Unterschied": "Diktier-Zusatz für Android-Tastaturen mit Modellen auf dem Gerät; keine iPhone-Version"
          },
          {
            "App": "[Dictate Keyboard](/de/power-local-llm/dictate-keyboard-review)",
            "Plattformen": "Android",
            "Preis / Lizenz": "Kostenpflichtig bei Google Play / Apache-2.0-Quellcode",
            "Wichtigster Unterschied": "Standardmäßig Cloud-Anbieter, Modelle auf dem Gerät optional"
          },
          {
            "App": "[VocaMac](/de/power-local-llm/vocamac-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Gleicher Entwickler, Desktop-Diktat mit Engines auf dem Gerät"
          },
          {
            "App": "[VocaLinux](/de/power-local-llm/vocalinux-review)",
            "Plattformen": "Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Gleicher Entwickler, Desktop-Diktat für Linux"
          }
        ],
        "note": "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert VocaPhone offline?",
            "a": "Laut Website werden Modelle einmal geladen und laufen danach offline."
          },
          {
            "q": "Ist VocaPhone im App Store?",
            "a": "Noch nicht. Laut Website gibt es für das iPhone keine App-Store-Version; sie ist über eine öffentliche TestFlight-Beta oder einen Build aus dem Quellcode erhältlich."
          },
          {
            "q": "Ist VocaPhone Open Source?",
            "a": "Ja, das Repository steht unter AGPL-3.0; diese Lizenz verlangt zudem, dass geänderte Versionen, die als Netzwerkdienst angeboten werden, ihren Quellcode offenlegen."
          },
          {
            "q": "Wer entwickelt VocaPhone?",
            "a": "Die Website nennt VocaHQ als Entwickler und eine E-Mail-Adresse; Firmenadresse und Land fehlen."
          },
          {
            "q": "Was ist die aktuelle Version von VocaPhone?",
            "a": "Die Android-Version ist [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), veröffentlicht am 25. Dezember 2026; der neueste iPhone-Build in den Repository-Releases ist 1.0.48 vom 29. Dezember 2026. Geprüft am 1. Januar 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "VocaPhone ist eine kostenlose, aktiv entwickelte Sprachtastatur, die laut Entwickler mit geladenen Modellen auf dem Handy transkribiert und Audio nirgends hinschickt, solange Sie kein eigenes Gateway einrichten. Auf dem iPhone ist sie noch eine Beta, die alle 90 Tage abläuft, und ein Android-Build braucht Bedienungshilfen-Zugriff. Probieren Sie zuerst den Standard-Build für Android."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[VocaPhone-Website](https://vocaphone.vocahq.com) — Produktübersicht, geprüft am 26. Dezember 2026.",
          "[VocaPhone-Datenschutzseite](https://vocaphone.vocahq.com/privacy/) — Datenfluss und Statistik.",
          "[VocaPhone auf GitHub](https://github.com/VocaHQ/vocaphone) — README, AGPL-3.0-Lizenz und offene Issues.",
          "[Android-Release 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — Release-Notes und Asset-Liste.",
          "[VocaHQ](https://vocahq.com) — die App-Familie des Entwicklers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[FUTO Voice Input: Rezension](/de/power-local-llm/futo-voice-input-review) — ein Diktier-Zusatz für Android mit Modellen auf dem Gerät.",
          "[Dictate Keyboard: Rezension](/de/power-local-llm/dictate-keyboard-review) — eine Android-Tastatur mit Cloud- und Geräte-Optionen.",
          "[VocaMac: Rezension](/de/power-local-llm/vocamac-review) — das Mac-Geschwister von VocaPhone.",
          "[VocaLinux: Rezension](/de/power-local-llm/vocalinux-review) — das Linux-Geschwister.",
          "[Verzeichnis für lokale KI-Apps](/de/directory)"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone: reseña, teclado de voz gratis sin conexión",
    "seoTitle": "VocaPhone: reseña, teclado de voz gratis sin conexión",
    "intro": "VocaPhone es un teclado de dictado gratuito para Android y iPhone que, según su desarrollador VocaHQ, convierte la voz en texto en el teléfono tras una descarga única de modelo. Este análisis se basa en el sitio web, la página de privacidad, el README y las notas de versión leídos el 26 de diciembre de 2026.",
    "metaDescription": "VocaPhone convierte la voz en texto en el teléfono, gratis y sin cuenta. Android 13+, beta para iPhone, instalación y qué revisar.",
    "twitterDescription": "Reseña de VocaPhone: teclado de voz gratuito con reconocimiento en el dispositivo, Android y beta para iPhone.",
    "audience": "Personas que buscan un teclado de voz gratuito que transcriba en el dispositivo y quieren saber qué pueden y qué no pueden hacer hoy las versiones de Android y iPhone.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "análisis VocaPhone",
      "VocaPhone Android",
      "VocaPhone iPhone",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "teclado de voz sin conexión Android",
      "teclado de dictado en el dispositivo"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone es un teclado de voz gratuito y de código abierto que, según su creador, convierte la voz en texto en el teléfono, sin cuenta ni suscripción.** **Android 0.2.12 está en Google Play y F-Droid; en iPhone sigue siendo una beta pública de TestFlight.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede VocaPhone dictar sin un servicio en la nube?",
        "answer": "Sí, según el creador: tras descargar un modelo una vez, el reconocimiento se ejecuta gratis en el teléfono. Android tiene versión normal; iPhone, una beta de TestFlight (iOS 17 o posterior).",
        "bullets": [
          "Android 13 o superior: Google Play, F-Droid o un APK firmado en GitHub.",
          "Los modelos de voz se descargan una vez y luego funcionan sin conexión, según el desarrollador.",
          "Sin cuenta ni suscripción; el código usa AGPL-3.0.",
          "Según la página de privacidad, el audio sale del teléfono solo si configuras un VocaGateway autoalojado."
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
        "label": "Antes de instalar VocaPhone",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es VocaPhone?",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar VocaPhone en Android",
        "anchor": "setup"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Soporte de modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones descritas por el proyecto",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "VocaPhone es un teclado de dictado gratuito cuyos modelos de reconocimiento de voz se ejecutan en el teléfono, con versión para Android y beta para iPhone."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas como teclado, descargas un modelo de voz una vez y tocas el micrófono; según el desarrollador, el texto aparece donde está tu cursor."
          }
        ],
        "items": [
          "Mantenimiento: Android 0.2.12 salió el 25 de diciembre de 2026 y una compilación de iOS (1.0.48) el 29 de diciembre de 2026.",
          "Android: Android 13 o superior mediante Google Play, F-Droid o APK firmado.",
          "iPhone: iOS 17 o superior mediante beta de TestFlight o build desde el código fuente; sin versión en la App Store.",
          "Modelos: el sitio menciona Whisper, Parakeet, Qwen3-ASR y SenseVoice entre 16 modelos en iPhone y 13 en Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado VocaPhone de forma práctica. Esta reseña se basa en su web, la página de privacidad, el README y las notas de versión; las afirmaciones sobre precisión, velocidad y privacidad son del creador."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar VocaPhone",
        "content": "**En iPhone, VocaPhone es una beta y el dictado local se graba en la app contenedora; una versión de Android pide acceso de accesibilidad, así que revisa qué versión quieres.**",
        "items": [
          "Según el [README](https://github.com/VocaHQ/vocaphone), un build de TestFlight caduca a los 90 días, la beta tiene un límite de testers y los teclados de iOS no pueden grabar, así que la grabación ocurre en la app contenedora.",
          "Problemas conocidos: entre los reportes abiertos de usuarios en GitHub hay un [dictado perdido cuando la pantalla se apaga](https://github.com/VocaHQ/vocaphone/issues/403) y un [texto que no se inserta en WhatsApp desde el micrófono flotante](https://github.com/VocaHQ/vocaphone/issues/476); ambos seguían abiertos el 26 de diciembre de 2026 y no están confirmados.",
          "Ten cuidado: el build aparte VocaPhoneX dicta mediante un servicio de accesibilidad, y un reporte abierto dice que una [app bancaria quedó bloqueada](https://github.com/VocaHQ/vocaphone/issues/525) tras concederle el permiso; según el README, instala el APK estándar si quieres el teclado.",
          "Alternativas: [FUTO Voice Input](/es/power-local-llm/futo-voice-input-review) y [Dictate Keyboard](/es/power-local-llm/dictate-keyboard-review) en Android, o [VocaMac](/es/power-local-llm/vocamac-review) del mismo desarrollador en Mac."
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "¿Qué es VocaPhone?",
        "content": [
          "**VocaPhone es el miembro móvil de la familia Voca de apps de voz a texto de VocaHQ, junto a VocaMac, VocaLinux y VocaWin.** En Android es un teclado de sistema normal que eliges cuando quieres dictar; en iPhone es un teclado personalizado más una app contenedora. Ambos insertan la transcripción en el cursor.",
          "El código está en GitHub como [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) con licencia AGPL-3.0, y el sitio del producto es [vocaphone.vocahq.com](https://vocaphone.vocahq.com). El sitio nombra a VocaHQ como desarrollador y da un correo de contacto, pero no una dirección de empresa ni un país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**VocaPhone es gratuito; en Android se consigue por tres vías y en iPhone mediante beta o build desde el código fuente.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Android, Google Play",
            "Cómo conseguirlo": "[VocaPhone en Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "Opción": "Android, F-Droid",
            "Cómo conseguirlo": "[Ficha de F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (compilado desde el código fuente, solo modelos Whisper)"
          },
          {
            "Opción": "Android, APK",
            "Cómo conseguirlo": "[Versión 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) con archivos de suma de verificación"
          },
          {
            "Opción": "iPhone, beta",
            "Cómo conseguirlo": "[Beta de TestFlight](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 o superior)"
          },
          {
            "Opción": "iPhone, código fuente",
            "Cómo conseguirlo": "Build con Xcode; consulta la [guía para iPhone](https://vocaphone.vocahq.com/iphone/)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "Opción": "Página de privacidad",
            "Cómo conseguirlo": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "Versión revisada: Android 0.2.12, publicada el 25 de diciembre de 2026 según GitHub. El APK principal pesa unos 73 MB según la lista de archivos; los modelos se descargan aparte."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar VocaPhone en Android",
        "numberedItems": [
          "Instala VocaPhone desde Google Play, F-Droid o el APK firmado de GitHub (Android 13 o posterior).",
          "Activa VocaPhone en los ajustes de teclado de Android.",
          "Concede el micrófono y las notificaciones si las pide.",
          "Descarga un modelo de reconocimiento dentro de la app.",
          "Selecciona el teclado VocaPhone en un campo de texto, toca el micrófono y habla."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**Las fuentes no publican un mínimo de RAM ni de almacenamiento; lo que necesitas depende sobre todo del modelo de voz que descargues.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Android",
            "Lo que dicen las fuentes": "Android 13 o superior"
          },
          {
            "Elemento": "iPhone",
            "Lo que dicen las fuentes": "iOS 17 o superior; para compilar, un Mac, Xcode y un equipo de firma"
          },
          {
            "Elemento": "Modelos",
            "Lo que dicen las fuentes": "Se descargan una vez en la app; 16 en iPhone, 13 en Android"
          },
          {
            "Elemento": "Idiomas",
            "Lo que dicen las fuentes": "54 idiomas de transcripción más Automático (README); según el modelo"
          },
          {
            "Elemento": "Permisos",
            "Lo que dicen las fuentes": "Micrófono; en iPhone también acceso completo para el teclado (README)"
          },
          {
            "Elemento": "Gateway",
            "Lo que dicen las fuentes": "VocaGateway autoalojado opcional en macOS, Linux o Docker"
          }
        ],
        "note": "No se publica ningún requisito mínimo de hardware, así que la velocidad en tu teléfono es desconocida."
      },
      "localModels": {
        "id": "local-models",
        "title": "Soporte de modelos locales",
        "columns": [
          "Opción",
          "Qué ofrece",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Opción": "Modelos integrados",
            "Qué ofrece": "Whisper, Parakeet, Qwen3-ASR y SenseVoice, entre 16 en iPhone y 13 en Android (web)",
            "Dónde se ejecuta": "En el teléfono"
          },
          {
            "Opción": "Versión F-Droid",
            "Qué ofrece": "Solo modelos Whisper",
            "Dónde se ejecuta": "En el teléfono"
          },
          {
            "Opción": "VocaGateway (opcional)",
            "Qué ofrece": "Modelos mayores o cómputo compartido",
            "Dónde se ejecuta": "Tu servidor"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas por el proyecto",
        "content": [
          "**Estas funciones se describen en la web o en el README.**"
        ],
        "items": [
          "**Dictado en el cursor.** El teclado inserta la transcripción en el campo que ya estás usando.",
          "**Modelos en el dispositivo.** Tras descargar un modelo, el dictado no necesita gateway; el sitio menciona Whisper, Parakeet, Qwen3-ASR y SenseVoice.",
          "**Limpieza.** Según el README, se eliminan muletillas, falsos comienzos y repeticiones en el teléfono; un modelo gramatical inglés opcional de 28 MB está desactivado por defecto.",
          "**Estilos de escritura y correcciones.** Cuatro estilos de escritura según el README, puntuación hablada (desactivada por defecto) y correcciones habladas.",
          "**Traducción opcional.** Traducción en el dispositivo donde un modelo está entrenado para ello, como Canary entre inglés, alemán, español y francés.",
          "**Gateway opcional.** Un [VocaGateway](https://github.com/VocaHQ/vocagateway) autoalojado para modelos más grandes; el README dice que esa vía es autoalojada, no en el dispositivo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Mensajes y notas.** Cambia al teclado VocaPhone y dicta en el campo donde está el cursor.",
          "**Texto más limpio.** La limpieza, activada por defecto, elimina en el teléfono muletillas, arranques en falso y repeticiones.",
          "**Traducción.** Si el modelo lo admite, elige un idioma de destino; el README cita Canary para inglés, alemán, español y francés."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Falta el teclado en iPhone.** Añádelo en Ajustes → General → Teclado → Teclados.",
          "**No graba en iPhone.** Activa Permitir acceso total para el teclado y el micrófono para la app.",
          "**La grabación se corta.** Termina al llegar a la duración máxima, 5 minutos por defecto; cámbiala en Ajustes → Dictado.",
          "**Esperar todos los idiomas en cualquier modelo.** La app lista 54, según el modelo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el sitio web, el audio y el reconocimiento de voz se quedan por defecto en el teléfono, y VocaHQ nunca recibe tu voz.** Las grabaciones correctas se borran tras guardar la transcripción; las fallidas se conservan en Android durante un plazo a tu elección (1, 6 o 24 horas) para reintentar.",
          "La [página de privacidad](https://vocaphone.vocahq.com/privacy/) dice que el teclado de Android lee hasta 200 caracteres antes del cursor y 8 después, nunca en campos de contraseña, PIN o privados, mientras que el README dice que no lee el contenido circundante. El informe de uso de los builds de Play es opcional y está desactivado por defecto, y los builds de F-Droid lo excluyen. Con un gateway configurado, el audio va a ese gateway."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Android** que quieren un teclado gratuito con dictado sin conexión y aceptan un proyecto en fase beta.",
          "**Personas con servidor propio** que quieren un gateway opcional para modelos más grandes.",
          "**Usuarios de iPhone cómodos con TestFlight** que aceptan que los builds caduquen a los 90 días."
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
            "App": "[FUTO Voice Input](/es/power-local-llm/futo-voice-input-review)",
            "Plataformas": "Android",
            "Precio / licencia": "Gratis, licencia de pago opcional / código disponible, no comercial",
            "Diferencia clave": "Complemento de dictado para teclados Android con modelos en el dispositivo; sin versión para iPhone"
          },
          {
            "App": "[Dictate Keyboard](/es/power-local-llm/dictate-keyboard-review)",
            "Plataformas": "Android",
            "Precio / licencia": "De pago en Google Play / código Apache-2.0",
            "Diferencia clave": "Proveedor en la nube por defecto, modelos en el dispositivo opcionales"
          },
          {
            "App": "[VocaMac](/es/power-local-llm/vocamac-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Mismo desarrollador, dictado de escritorio con motores en el dispositivo"
          },
          {
            "App": "[VocaLinux](/es/power-local-llm/vocalinux-review)",
            "Plataformas": "Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Mismo desarrollador, dictado de escritorio para Linux"
          }
        ],
        "note": "Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en cada ficha."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona VocaPhone sin conexión?",
            "a": "Según el sitio web, los modelos se descargan una vez y luego funcionan sin conexión."
          },
          {
            "q": "¿Está VocaPhone en la App Store?",
            "a": "Todavía no. Según el sitio web, la app para iPhone no tiene versión en la App Store; está disponible mediante una beta pública de TestFlight o un build desde el código fuente."
          },
          {
            "q": "¿Es VocaPhone de código abierto?",
            "a": "Sí, el repositorio usa la licencia AGPL-3.0, que además exige que las versiones modificadas ofrecidas como servicio de red compartan su código fuente."
          },
          {
            "q": "¿Quién desarrolla VocaPhone?",
            "a": "El sitio web nombra a VocaHQ como desarrollador y da un correo electrónico; no indica dirección de empresa ni país."
          },
          {
            "q": "¿Cuál es la última versión de VocaPhone?",
            "a": "La versión de Android es la [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), publicada el 25 de diciembre de 2026; la compilación de iPhone más reciente en las publicaciones del repositorio es la 1.0.48 del 29 de diciembre de 2026. Comprobado el 1 de enero de 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "VocaPhone es un teclado de voz gratuito y en desarrollo activo que, según su creador, transcribe en el teléfono con modelos descargados y no envía el audio a ningún sitio salvo que configures tu propia pasarela. En iPhone todavía es una beta que caduca cada 90 días, y una versión de Android necesita accesibilidad. Prueba primero la versión estándar de Android."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de VocaPhone](https://vocaphone.vocahq.com) — resumen del producto, comprobado el 26 de diciembre de 2026.",
          "[Página de privacidad de VocaPhone](https://vocaphone.vocahq.com/privacy/) — flujo de datos e informes de uso.",
          "[VocaPhone en GitHub](https://github.com/VocaHQ/vocaphone) — README, licencia AGPL-3.0 e incidencias abiertas.",
          "[Versión 0.2.12 de Android](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — notas de versión y lista de archivos.",
          "[VocaHQ](https://vocahq.com) — la familia de apps del desarrollador."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de FUTO Voice Input](/es/power-local-llm/futo-voice-input-review) — un complemento de dictado para Android con modelos en el dispositivo.",
          "[Análisis de Dictate Keyboard](/es/power-local-llm/dictate-keyboard-review) — un teclado de Android con opciones en la nube y en el dispositivo.",
          "[Análisis de VocaMac](/es/power-local-llm/vocamac-review) — el hermano de VocaPhone para Mac.",
          "[Análisis de VocaLinux](/es/power-local-llm/vocalinux-review) — el hermano para Linux.",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone : avis, clavier vocal gratuit hors ligne",
    "seoTitle": "VocaPhone : avis, clavier vocal gratuit hors ligne",
    "intro": "VocaPhone est un clavier de dictée gratuit pour Android et iPhone qui, selon son éditeur VocaHQ, transforme la voix en texte sur le téléphone après un téléchargement unique de modèle. Cet avis s’appuie sur le site, la page de confidentialité, le README et les notes de version lus le 26 décembre 2026.",
    "metaDescription": "VocaPhone transforme la voix en texte sur le téléphone, gratuit et sans compte. Android 13+, bêta iPhone, installation et points à vérifier.",
    "twitterDescription": "Avis VocaPhone : clavier vocal gratuit avec reconnaissance sur l’appareil, Android et bêta iPhone.",
    "audience": "Personnes qui cherchent un clavier vocal gratuit transcrivant sur l’appareil et veulent savoir ce que les versions Android et iPhone peuvent faire aujourd’hui.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "avis VocaPhone",
      "VocaPhone Android",
      "VocaPhone iPhone",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "clavier vocal hors ligne Android",
      "clavier de dictée sur l’appareil"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone est un clavier vocal gratuit et open source qui, selon son éditeur, transforme la voix en texte sur le téléphone, sans compte ni abonnement.** **La version Android 0.2.12 est sur Google Play et F-Droid ; sur iPhone, c’est encore une bêta TestFlight publique.**",
    "quickAnswerTop": {
      "fr": {
        "question": "VocaPhone peut-il dicter sans service cloud ?",
        "answer": "Oui, selon l’éditeur : après un seul téléchargement de modèle, la reconnaissance s’exécute gratuitement sur le téléphone. Android dispose d’une version normale ; l’iPhone d’une bêta TestFlight (iOS 17 ou plus).",
        "bullets": [
          "Android 13 ou plus récent : Google Play, F-Droid ou APK signé sur GitHub.",
          "Les modèles vocaux se téléchargent une fois, puis fonctionnent hors ligne, selon l’éditeur.",
          "Ni compte ni abonnement ; le code est sous AGPL-3.0.",
          "Selon la page de confidentialité, l’audio ne quitte le téléphone que si vous configurez un VocaGateway auto-hébergé."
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
        "label": "Avant d’installer VocaPhone",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que VocaPhone ?",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configurer VocaPhone sur Android",
        "anchor": "setup"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions décrites par le projet",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "VocaPhone est un clavier de dictée gratuit dont les modèles de reconnaissance vocale tournent sur le téléphone, avec une version Android et une bêta iPhone."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez comme clavier, téléchargez un modèle vocal une fois, puis touchez le micro ; selon l’éditeur, le texte apparaît là où se trouve votre curseur."
          }
        ],
        "items": [
          "Maintenance : Android 0.2.12 est sorti le 25 décembre 2026 et une version iOS (1.0.48) le 29 décembre 2026.",
          "Android : Android 13 ou plus récent via Google Play, F-Droid ou APK signé.",
          "iPhone : iOS 17 ou plus récent via bêta TestFlight ou build depuis le code source ; pas de version App Store.",
          "Modèles : le site cite Whisper, Parakeet, Qwen3-ASR et SenseVoice parmi 16 modèles sur iPhone et 13 sur Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris en main VocaPhone. Cet article s’appuie sur le site, la page de confidentialité, le README et les notes de version ; les affirmations sur la précision, la vitesse et la confidentialité sont celles de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer VocaPhone",
        "content": "**Sur iPhone, VocaPhone est une bêta et la dictée locale s’enregistre dans l’application associée ; une version Android demande l’accès d’accessibilité. Vérifiez la version voulue.**",
        "items": [
          "Selon le [README](https://github.com/VocaHQ/vocaphone), un build TestFlight expire après 90 jours, la bêta a une limite de testeurs, et les claviers iOS ne peuvent pas enregistrer ; l’enregistrement se fait donc dans l’app associée.",
          "Problèmes connus : des signalements d’utilisateurs ouverts sur GitHub portent notamment sur une [dictée perdue quand l’écran s’éteint](https://github.com/VocaHQ/vocaphone/issues/403) et sur un [texte non inséré dans WhatsApp depuis le micro flottant](https://github.com/VocaHQ/vocaphone/issues/476) ; tous deux étaient ouverts le 26 décembre 2026 et ne sont pas confirmés.",
          "Prudence : le build distinct VocaPhoneX dicte via un service d’accessibilité, et un signalement ouvert indique qu’une [application bancaire est restée bloquée](https://github.com/VocaHQ/vocaphone/issues/525) après son activation ; selon le README, installez l’APK standard si vous voulez le clavier.",
          "Alternatives : [FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review) et [Dictate Keyboard](/fr/power-local-llm/dictate-keyboard-review) sur Android, ou [VocaMac](/fr/power-local-llm/vocamac-review) du même éditeur sur Mac."
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "Qu’est-ce que VocaPhone ?",
        "content": [
          "**VocaPhone est le membre mobile de la famille Voca d’applications de reconnaissance vocale de VocaHQ, aux côtés de VocaMac, VocaLinux et VocaWin.** Sur Android, c’est un clavier système ordinaire que l’on sélectionne pour dicter ; sur iPhone, c’est un clavier personnalisé accompagné d’une app. Les deux insèrent le texte à l’emplacement du curseur.",
          "Le code est sur GitHub sous [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) en AGPL-3.0, et le site produit est [vocaphone.vocahq.com](https://vocaphone.vocahq.com). Le site nomme VocaHQ comme éditeur et donne une adresse e-mail, mais ni adresse d’entreprise ni pays."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**VocaPhone est gratuit ; Android s’obtient par trois sources, l’iPhone par une bêta ou un build depuis le code source.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Android, Google Play",
            "Comment l’obtenir": "[VocaPhone sur Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "Option": "Android, F-Droid",
            "Comment l’obtenir": "[Fiche F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (compilé depuis le code source, modèles Whisper seulement)"
          },
          {
            "Option": "Android, APK",
            "Comment l’obtenir": "[Version 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) avec fichiers de somme de contrôle"
          },
          {
            "Option": "iPhone, bêta",
            "Comment l’obtenir": "[Bêta TestFlight](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 ou plus récent)"
          },
          {
            "Option": "iPhone, code source",
            "Comment l’obtenir": "Build avec Xcode ; voir le [guide iPhone](https://vocaphone.vocahq.com/iphone/)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "Option": "Page de confidentialité",
            "Comment l’obtenir": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "Version examinée : Android 0.2.12, publiée le 25 décembre 2026 selon la page GitHub. L’APK principal pèse environ 73 Mo d’après la liste des fichiers ; les modèles se téléchargent à part."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer VocaPhone sur Android",
        "numberedItems": [
          "Installez VocaPhone depuis Google Play, F-Droid ou l’APK signé sur GitHub (Android 13 ou plus).",
          "Activez VocaPhone dans les réglages de clavier d’Android.",
          "Autorisez le micro, et les notifications si demandé.",
          "Téléchargez un modèle de reconnaissance dans l’application.",
          "Choisissez le clavier VocaPhone dans un champ de texte, touchez le micro et parlez."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**Les sources ne publient aucun minimum de RAM ou de stockage ; ce qu’il vous faut dépend surtout du modèle vocal téléchargé.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Android",
            "Ce que disent les sources": "Android 13 ou plus récent"
          },
          {
            "Élément": "iPhone",
            "Ce que disent les sources": "iOS 17 ou plus récent ; pour compiler : un Mac, Xcode et une équipe de signature"
          },
          {
            "Élément": "Modèles",
            "Ce que disent les sources": "Téléchargés une fois dans l’app ; 16 sur iPhone, 13 sur Android"
          },
          {
            "Élément": "Langues",
            "Ce que disent les sources": "54 langues de transcription plus Automatique (README) ; selon le modèle"
          },
          {
            "Élément": "Autorisations",
            "Ce que disent les sources": "Micro ; sur iPhone, aussi l’accès complet pour le clavier (README)"
          },
          {
            "Élément": "Gateway",
            "Ce que disent les sources": "VocaGateway auto-hébergé optionnel sur macOS, Linux ou Docker"
          }
        ],
        "note": "Aucune configuration matérielle minimale n’est publiée ; la vitesse sur votre téléphone est donc inconnue."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "columns": [
          "Option",
          "Contenu",
          "Où il s’exécute"
        ],
        "rows": [
          {
            "Option": "Modèles intégrés",
            "Contenu": "Whisper, Parakeet, Qwen3-ASR et SenseVoice, parmi 16 sur iPhone et 13 sur Android (site)",
            "Où il s’exécute": "Sur le téléphone"
          },
          {
            "Option": "Version F-Droid",
            "Contenu": "Modèles Whisper uniquement",
            "Où il s’exécute": "Sur le téléphone"
          },
          {
            "Option": "VocaGateway (facultatif)",
            "Contenu": "Modèles plus grands ou calcul partagé",
            "Où il s’exécute": "Votre serveur"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par le projet",
        "content": [
          "**Ces fonctions sont décrites sur le site ou dans le README.**"
        ],
        "items": [
          "**Dictée au curseur.** Le clavier insère le texte dans le champ que vous utilisez déjà.",
          "**Modèles sur l’appareil.** Après le téléchargement d’un modèle, la dictée n’exige pas de gateway ; le site cite Whisper, Parakeet, Qwen3-ASR et SenseVoice.",
          "**Nettoyage.** Selon le README, hésitations, faux départs et répétitions sont supprimés sur le téléphone ; un modèle grammatical anglais optionnel de 28 Mo est désactivé par défaut.",
          "**Styles d’écriture et corrections.** Quatre styles d’écriture selon le README, ponctuation dictée (désactivée par défaut) et corrections dictées.",
          "**Traduction optionnelle.** Traduction sur l’appareil lorsqu’un modèle y est entraîné, par exemple Canary entre anglais, allemand, espagnol et français.",
          "**Gateway optionnel.** Un [VocaGateway](https://github.com/VocaHQ/vocagateway) auto-hébergé pour des modèles plus grands ; le README précise que cette voie est auto-hébergée, pas sur l’appareil."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Messages et notes.** Passez au clavier VocaPhone et dictez dans le champ où se trouve le curseur.",
          "**Texte plus propre.** Le nettoyage, activé par défaut, supprime sur l’appareil hésitations, faux départs et répétitions.",
          "**Traduction.** Quand un modèle le permet, choisissez une langue cible ; le README cite Canary pour l’anglais, l’allemand, l’espagnol et le français."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Clavier absent sur iPhone.** Ajoutez-le dans Réglages → Général → Clavier → Claviers.",
          "**Pas d’enregistrement sur iPhone.** Activez l’accès complet pour le clavier et le micro pour l’application.",
          "**Enregistrement coupé.** Il s’arrête à la durée maximale, 5 minutes par défaut, modifiable dans Réglages → Dictée.",
          "**Attendre toutes les langues dans chaque modèle.** L’application en liste 54, selon le modèle choisi."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le site, l’audio et la reconnaissance vocale restent par défaut sur le téléphone, et VocaHQ ne reçoit jamais votre voix.** Les enregistrements réussis sont supprimés une fois le texte enregistré ; les échecs sont conservés sur Android pendant une durée au choix (1, 6 ou 24 heures) pour un nouvel essai.",
          "La [page de confidentialité](https://vocaphone.vocahq.com/privacy/) indique que le clavier Android lit jusqu’à 200 caractères avant le curseur et 8 après, jamais dans les champs de mot de passe, de code PIN ou privés, alors que le README dit qu’il ne lit pas le contenu environnant. Le rapport d’usage des builds Play est optionnel et désactivé par défaut, et les builds F-Droid l’excluent. Si un gateway est configuré, l’audio va vers ce gateway."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Utilisateurs Android** qui veulent un clavier gratuit dictant hors ligne et acceptent un projet en phase bêta.",
          "**Personnes qui gèrent leur propre serveur** et veulent un gateway optionnel pour de plus grands modèles.",
          "**Utilisateurs d’iPhone à l’aise avec TestFlight** qui acceptent l’expiration des builds après 90 jours."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review)",
            "Plateformes": "Android",
            "Prix / licence": "Gratuit, licence payante optionnelle / code source disponible, non commercial",
            "Différence clé": "Module de dictée pour claviers Android avec modèles sur l’appareil ; pas de version iPhone"
          },
          {
            "App": "[Dictate Keyboard](/fr/power-local-llm/dictate-keyboard-review)",
            "Plateformes": "Android",
            "Prix / licence": "Payant sur Google Play / code Apache-2.0",
            "Différence clé": "Fournisseur cloud par défaut, modèles sur l’appareil en option"
          },
          {
            "App": "[VocaMac](/fr/power-local-llm/vocamac-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Même éditeur, dictée de bureau avec moteurs sur l’appareil"
          },
          {
            "App": "[VocaLinux](/fr/power-local-llm/vocalinux-review)",
            "Plateformes": "Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Même éditeur, dictée de bureau pour Linux"
          }
        ],
        "note": "Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "VocaPhone fonctionne-t-il hors ligne ?",
            "a": "Selon le site, les modèles sont téléchargés une fois puis fonctionnent hors ligne."
          },
          {
            "q": "VocaPhone est-il sur l’App Store ?",
            "a": "Pas encore. Selon le site, l’app iPhone n’a pas de version App Store ; elle est disponible via une bêta TestFlight publique ou un build depuis le code source."
          },
          {
            "q": "VocaPhone est-il open source ?",
            "a": "Oui, le dépôt est sous AGPL-3.0, licence qui exige aussi que les versions modifiées proposées comme service réseau partagent leur code source."
          },
          {
            "q": "Qui édite VocaPhone ?",
            "a": "Le site nomme VocaHQ comme éditeur et donne une adresse e-mail ; ni adresse d’entreprise ni pays n’y figurent."
          },
          {
            "q": "Quelle est la dernière version de VocaPhone ?",
            "a": "La version Android est la [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), publiée le 25 décembre 2026 ; la dernière version iPhone des publications du dépôt est la 1.0.48 du 29 décembre 2026. Vérifié le 1er janvier 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VocaPhone est un clavier vocal gratuit et activement développé qui, selon son éditeur, transcrit sur le téléphone avec des modèles téléchargés et n’envoie l’audio nulle part sans passerelle personnelle. Sur iPhone, c’est encore une bêta qui expire tous les 90 jours, et une version Android exige l’accessibilité. Essayez d’abord la version Android standard."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site VocaPhone](https://vocaphone.vocahq.com) — présentation du produit, vérifiée le 26 décembre 2026.",
          "[Page de confidentialité de VocaPhone](https://vocaphone.vocahq.com/privacy/) — flux de données et rapport d’usage.",
          "[VocaPhone sur GitHub](https://github.com/VocaHQ/vocaphone) — README, licence AGPL-3.0 et tickets ouverts.",
          "[Version Android 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — notes de version et liste des fichiers.",
          "[VocaHQ](https://vocahq.com) — la famille d’apps de l’éditeur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis FUTO Voice Input](/fr/power-local-llm/futo-voice-input-review) — un module de dictée Android avec modèles sur l’appareil.",
          "[Avis Dictate Keyboard](/fr/power-local-llm/dictate-keyboard-review) — un clavier Android avec options cloud et sur l’appareil.",
          "[Avis VocaMac](/fr/power-local-llm/vocamac-review) — le pendant Mac de VocaPhone.",
          "[Avis VocaLinux](/fr/power-local-llm/vocalinux-review) — le pendant Linux.",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone レビュー：無料オフライン音声キーボード",
    "seoTitle": "VocaPhone レビュー：無料オフライン音声キーボード",
    "intro": "VocaPhoneは、開発元VocaHQによると、モデルを一度ダウンロードすればスマホ上で音声をテキストに変換できる、AndroidとiPhone向けの無料の音声キーボードです。このレビューは、2026年12月26日に確認した公式サイト、プライバシーページ、README、リリースノートに基づきます。",
    "metaDescription": "VocaPhone はスマホ上で音声を文字にする無料キーボードで、アカウント不要。Android 13以上、iPhone はベータ。設定手順と注意点を解説。",
    "twitterDescription": "VocaPhone レビュー：端末内で認識する無料音声キーボード。Android 版と iPhone ベータ。",
    "audience": "端末上で文字起こしする無料の音声キーボードを探していて、AndroidとiPhone版が現時点で何ができ何ができないかを知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "VocaPhone レビュー",
      "VocaPhone Android",
      "VocaPhone iPhone",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "オフライン 音声キーボード Android",
      "端末内 音声入力キーボード"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone は無料のオープンソース音声キーボードで、開発元によれば音声をスマホ上で文字に変換し、アカウントも定期購読も不要です。** **Android 版 0.2.12 は Google Play と F-Droid にあり、iPhone はまだ公開 TestFlight ベータです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "VocaPhone はクラウドなしで音声入力できる？",
        "answer": "はい（開発元の説明）。モデルを一度ダウンロードすれば、認識は無料でスマホ上で動きます。Android は通常版、iPhone は TestFlight ベータ（iOS 17以上）です。",
        "bullets": [
          "Android 13以降：Google Play、F-Droid、またはGitHubの署名済みAPK。",
          "音声モデルは一度ダウンロードすればオフラインで動作すると、開発元は説明しています。",
          "アカウントもサブスクリプションも不要で、コードはAGPL-3.0です。",
          "プライバシーページによると、音声がスマホの外に出るのは、自前のVocaGatewayを設定した場合だけです。"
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
        "label": "VocaPhoneをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "VocaPhoneとは？",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Android での設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "プロジェクトが説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "VocaPhoneは、音声認識モデルがスマホ上で動く無料の音声入力キーボードで、Android版とiPhoneベータがあります。"
          },
          {
            "type": "plain-terms",
            "text": "キーボードとしてインストールし、音声モデルを一度ダウンロードしてマイクをタップすると、開発元によれば、カーソルの位置にテキストが入ります。"
          }
        ],
        "items": [
          "更新状況：Android 0.2.12 は2026年12月25日、iOS ビルド（1.0.48）は2026年12月29日に公開されました。",
          "Android：Android 13以降。Google Play、F-Droid、署名済みAPKで入手できます。",
          "iPhone：iOS 17以降。TestFlightベータまたはソースからのビルドで、App Store版はありません。",
          "モデル：公式サイトは、iPhoneで16、Androidで13のモデルのうちWhisper、Parakeet、Qwen3-ASR、SenseVoiceなどを挙げています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum は VocaPhone を実機で試していません。本記事は公式サイト、プライバシーページ、README、リリースノートに基づきます。精度、速度、プライバシーの説明は開発元のものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "VocaPhoneをインストールする前に",
        "content": "**iPhone 版はベータで、端末内認識では本体アプリ側で録音します。また Android の一部ビルドはユーザー補助の権限を求めるため、どのビルドを使うか確認してください。**",
        "items": [
          "[README](https://github.com/VocaHQ/vocaphone)によると、TestFlightビルドは90日で期限切れになり、ベータにはテスター数の上限があり、iOSのキーボードは録音できないため、録音は本体アプリで行われます。",
          "既知の問題：GitHubで開いているユーザー報告には、[画面が消えると音声入力が失われる件](https://github.com/VocaHQ/vocaphone/issues/403)や、[フローティングマイクからWhatsAppにテキストが入らない件](https://github.com/VocaHQ/vocaphone/issues/476)があります。いずれも2026年12月26日時点で未解決で、確認はされていません。",
          "注意：別ビルドのVocaPhoneXはアクセシビリティサービス経由で音声入力します。許可後に[銀行アプリがブロックされたままになった](https://github.com/VocaHQ/vocaphone/issues/525)というユーザー報告が開いています。READMEは、キーボードが欲しい場合は標準のAPKを入れるよう案内しています。",
          "代替：Androidでは[FUTO Voice Input](/ja/power-local-llm/futo-voice-input-review)や[Dictate Keyboard](/ja/power-local-llm/dictate-keyboard-review)、Macでは同じ開発元の[VocaMac](/ja/power-local-llm/vocamac-review)があります。"
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "VocaPhoneとは？",
        "content": [
          "**VocaPhoneは、VocaHQの音声テキスト変換アプリ群「Voca」ファミリーのスマホ版で、VocaMac、VocaLinux、VocaWinと並ぶ製品です。** Androidでは、音声入力したいときに選ぶ通常のシステムキーボードです。iPhoneでは専用キーボードと本体アプリの組み合わせです。どちらも文字起こし結果をカーソル位置に挿入します。",
          "コードはGitHubの[VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)にAGPL-3.0で公開され、製品サイトは[vocaphone.vocahq.com](https://vocaphone.vocahq.com)です。サイトは開発元としてVocaHQとメールの連絡先を示していますが、会社の住所や国は記載していません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**VocaPhoneは無料です。Androidは3つの入手経路があり、iPhoneはベータまたはソースからのビルドで入手します。**"
        ],
        "columns": [
          "入手先",
          "入手方法"
        ],
        "rows": [
          {
            "入手先": "Android、Google Play",
            "入手方法": "[Google PlayのVocaPhone](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "入手先": "Android、F-Droid",
            "入手方法": "[F-Droidのページ](https://f-droid.org/packages/com.vocahq.vocaphone/)（ソースからビルド、Whisperモデルのみ）"
          },
          {
            "入手先": "Android、APK",
            "入手方法": "チェックサムファイル付きの[リリース0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)"
          },
          {
            "入手先": "iPhone、ベータ",
            "入手方法": "[TestFlightベータ](https://testflight.apple.com/join/wd85wQ3W)（iOS 17以降）"
          },
          {
            "入手先": "iPhone、ソース",
            "入手方法": "Xcodeでビルド。[iPhoneガイド](https://vocaphone.vocahq.com/iphone/)を参照"
          },
          {
            "入手先": "公式サイト",
            "入手方法": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "入手先": "プライバシーページ",
            "入手方法": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "入手先": "ソースコード",
            "入手方法": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "対象バージョン：Android 0.2.12（GitHub のリリースページによると2026年12月25日公開）。メイン APK はアセット一覧で約73 MB、モデルは別途ダウンロードします。"
      },
      "setup": {
        "id": "setup",
        "title": "Android での設定手順",
        "numberedItems": [
          "Google Play、F-Droid、または GitHub の署名済み APK から VocaPhone を入れます（Android 13以上）。",
          "Android のキーボード設定で VocaPhone を有効にします。",
          "マイク権限（必要なら通知も）を許可します。",
          "アプリ内で音声認識モデルをダウンロードします。",
          "入力欄で VocaPhone キーボードを選び、マイクをタップして話します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**情報源には最低RAMやストレージの記載がなく、必要なスペックはダウンロードする音声モデルによってほぼ決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Android",
            "情報源の記載": "Android 13以降"
          },
          {
            "項目": "iPhone",
            "情報源の記載": "iOS 17以降。ソースからビルドするにはMac、Xcode、署名チームが必要"
          },
          {
            "項目": "モデル",
            "情報源の記載": "アプリ内で一度ダウンロード。iPhoneで16、Androidで13"
          },
          {
            "項目": "言語",
            "情報源の記載": "文字起こし54言語と自動判定（README）。モデルにより異なる"
          },
          {
            "項目": "権限",
            "情報源の記載": "マイク。iPhoneではキーボードのフルアクセスも必要（README）"
          },
          {
            "項目": "ゲートウェイ",
            "情報源の記載": "macOS、Linux、Dockerで動かす任意の自前VocaGateway"
          }
        ],
        "note": "最低ハードウェア要件は公表されていないため、お使いのスマホでの速度は不明です。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "項目",
          "内容",
          "実行場所"
        ],
        "rows": [
          {
            "項目": "内蔵の音声モデル",
            "内容": "Whisper、Parakeet、Qwen3-ASR、SenseVoice など。iPhone 16種、Android 13種（公式サイト）",
            "実行場所": "スマホ上"
          },
          {
            "項目": "F-Droid 版",
            "内容": "Whisper モデルのみ",
            "実行場所": "スマホ上"
          },
          {
            "項目": "VocaGateway（任意）",
            "内容": "大型モデルや計算の共有",
            "実行場所": "自分のサーバー"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが説明する機能",
        "content": [
          "**以下の機能は公式サイトか README に記載されています。**"
        ],
        "items": [
          "**カーソル位置への音声入力。** いま使っている入力欄に文字起こし結果を挿入します。",
          "**端末内のモデル。** モデルをダウンロードすればゲートウェイなしで音声入力できます。公式サイトはWhisper、Parakeet、Qwen3-ASR、SenseVoiceを挙げています。",
          "**クリーンアップ。** READMEによると、言いよどみ、言い直し、繰り返しはスマホ上で取り除かれます。28MBの英語文法モデルは任意で、既定ではオフです。",
          "**文体と訂正。** READMEによれば文体は4種類。音声での句読点（既定はオフ）と音声での訂正にも対応します。",
          "**任意の翻訳。** 学習済みモデルがある組み合わせで端末内翻訳が可能です。例：Canaryによる英語・ドイツ語・スペイン語・フランス語間。",
          "**任意のゲートウェイ。** より大きなモデル向けの自前[VocaGateway](https://github.com/VocaHQ/vocagateway)。READMEは、この経路は自前ホストであり端末内ではないと書いています。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**メッセージやメモ。** VocaPhone キーボードに切り替え、カーソル位置の入力欄に音声入力します。",
          "**整った文章。** 初期設定でオンの整形機能が、言いよどみや言い直し、繰り返しを端末上で取り除きます。",
          "**翻訳。** 対応モデルでは翻訳先を選べます。README は英独西仏の Canary を挙げています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**iPhone にキーボードが出ない。** 設定→一般→キーボード→キーボードで追加します。",
          "**iPhone で録音されない。** キーボードの「フルアクセスを許可」とアプリのマイク権限を有効にします。",
          "**録音が早く終わる。** 最大時間（初期値5分）で終了します。設定→音声入力で変更できます。",
          "**どのモデルでも全言語が使えると思う。** 54言語が一覧にありますが、対応はモデル次第です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**公式サイトによると、音声と音声認識は既定でスマホ上にとどまり、VocaHQがあなたの音声を受け取ることはありません。** 成功した録音は文字起こし保存後に削除され、失敗した録音はAndroidで選んだ保持時間（1、6、24時間）だけ再試行用に残ります。",
          "[プライバシーページ](https://vocaphone.vocahq.com/privacy/)によれば、Androidのキーボードはカーソルの前200文字・後ろ8文字まで読み取り、パスワード、PIN、非公開フィールドでは読み取りません。一方、READMEは周囲の入力内容を読まないと書いています。Play版の利用状況レポートは任意で既定はオフ、F-Droid版には含まれません。ゲートウェイを設定した場合、音声はそのゲートウェイに送られます。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Androidユーザー**で、オフラインで使える無料キーボードが欲しく、ベータ段階のプロジェクトを許容できる方。",
          "**自前のサーバーを運用する人**で、より大きなモデル向けに任意のゲートウェイを使いたい方。",
          "**TestFlightに慣れているiPhoneユーザー**で、90日ごとのビルド期限切れを許容できる方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[FUTO Voice Input](/ja/power-local-llm/futo-voice-input-review)",
            "対応環境": "Android",
            "価格 / ライセンス": "無料、任意の有料ライセンス / ソース公開、非商用",
            "主な違い": "端末内モデルを使うAndroidキーボード向け音声入力アドオン。iPhone版なし"
          },
          {
            "アプリ": "[Dictate Keyboard](/ja/power-local-llm/dictate-keyboard-review)",
            "対応環境": "Android",
            "価格 / ライセンス": "Google Playで有料 / ソースはApache-2.0",
            "主な違い": "既定はクラウド事業者、端末内モデルは任意"
          },
          {
            "アプリ": "[VocaMac](/ja/power-local-llm/vocamac-review)",
            "対応環境": "Mac",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "同じ開発元。端末内エンジンを使うデスクトップ音声入力"
          },
          {
            "アプリ": "[VocaLinux](/ja/power-local-llm/vocalinux-review)",
            "対応環境": "Linux",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "同じ開発元。Linux向けデスクトップ音声入力"
          }
        ],
        "note": "競合の情報は変わりやすいため、価格、ライセンス、対応環境は各アプリの公式情報で確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "VocaPhoneはオフラインで使えますか？",
            "a": "公式サイトによると、モデルは一度ダウンロードすればオフラインで動作します。"
          },
          {
            "q": "VocaPhoneはApp Storeにありますか？",
            "a": "まだありません。公式サイトによると、iPhoneアプリにApp Store版はなく、公開TestFlightベータまたはソースからのビルドで利用します。"
          },
          {
            "q": "VocaPhoneはオープンソースですか？",
            "a": "はい。リポジトリはAGPL-3.0で、ネットワークサービスとして提供する改変版にもソース公開を求めるライセンスです。"
          },
          {
            "q": "VocaPhoneは誰が開発していますか？",
            "a": "公式サイトは開発元としてVocaHQとメールアドレスを示していますが、会社の住所や国は書かれていません。"
          },
          {
            "q": "VocaPhoneの最新バージョンは？",
            "a": "Android 版は [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) で2026年12月25日公開、リポジトリのリリースにある最新の iPhone ビルドは2026年12月29日の 1.0.48 です。2027年1月1日確認。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "VocaPhone は活発に開発されている無料の音声キーボードで、開発元によればダウンロードしたモデルで端末上で文字起こしし、自前のゲートウェイを設定しない限り音声をどこにも送りません。iPhone 版は90日で期限が切れるベータで、Android の一部ビルドはユーザー補助の権限が必要です。まず標準の Android 版を試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[VocaPhone公式サイト](https://vocaphone.vocahq.com) — 製品概要、2026年12月26日確認。",
          "[VocaPhoneプライバシーページ](https://vocaphone.vocahq.com/privacy/) — データの流れと利用状況レポート。",
          "[GitHubのVocaPhone](https://github.com/VocaHQ/vocaphone) — README、AGPL-3.0ライセンス、未解決のIssue。",
          "[Androidリリース0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — リリースノートとアセット一覧。",
          "[VocaHQ](https://vocahq.com) — 開発元のアプリファミリー。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FUTO Voice Inputレビュー](/ja/power-local-llm/futo-voice-input-review) — 端末内モデルを使うAndroid向け音声入力アドオン。",
          "[Dictate Keyboardレビュー](/ja/power-local-llm/dictate-keyboard-review) — クラウドと端末内の両方を選べるAndroidキーボード。",
          "[VocaMacレビュー](/ja/power-local-llm/vocamac-review) — VocaPhoneのMac版の兄弟アプリ。",
          "[VocaLinuxレビュー](/ja/power-local-llm/vocalinux-review) — Linux版の兄弟アプリ。",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone: análise, teclado de voz grátis e offline",
    "seoTitle": "VocaPhone: análise, teclado de voz grátis e offline",
    "intro": "O VocaPhone é um teclado de ditado gratuito para Android e iPhone que, segundo a desenvolvedora VocaHQ, converte fala em texto no próprio celular após um download único de modelo. Esta análise se baseia no site, na página de privacidade, no README e nas notas de versão lidos em 26 de dezembro de 2026.",
    "metaDescription": "O VocaPhone transforma voz em texto no telefone, grátis e sem conta. Android 13+, beta para iPhone, instalação e o que verificar.",
    "twitterDescription": "Análise do VocaPhone: teclado de voz grátis com reconhecimento no aparelho, Android e beta para iPhone.",
    "audience": "Pessoas que querem um teclado de voz gratuito que transcreva no aparelho e precisam saber o que as versões de Android e iPhone fazem e não fazem hoje.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "análise VocaPhone",
      "VocaPhone Android",
      "VocaPhone iPhone",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "teclado de voz offline Android",
      "teclado de ditado no aparelho"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**O VocaPhone é um teclado de voz gratuito e de código aberto que, segundo o desenvolvedor, transforma voz em texto no telefone, sem conta nem assinatura.** **O Android 0.2.12 está no Google Play e no F-Droid; no iPhone ainda é uma beta pública no TestFlight.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O VocaPhone dita sem serviço na nuvem?",
        "answer": "Sim, segundo o desenvolvedor: depois de baixar um modelo uma vez, o reconhecimento roda de graça no telefone. O Android tem versão normal; o iPhone, uma beta no TestFlight (iOS 17 ou mais recente).",
        "bullets": [
          "Android 13 ou superior: Google Play, F-Droid ou APK assinado no GitHub.",
          "Os modelos de voz são baixados uma vez e depois funcionam offline, segundo a desenvolvedora.",
          "Sem conta e sem assinatura; o código usa AGPL-3.0.",
          "Segundo a página de privacidade, o áudio só sai do celular se você configurar um VocaGateway próprio."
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
        "label": "Antes de instalar o VocaPhone",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o VocaPhone?",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o VocaPhone no Android",
        "anchor": "setup"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos descritos pelo projeto",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O VocaPhone é um teclado de ditado gratuito cujos modelos de reconhecimento de fala rodam no celular, com versão para Android e beta para iPhone."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala como teclado, baixa um modelo de voz uma vez e toca no microfone; segundo a desenvolvedora, o texto aparece onde está o seu cursor."
          }
        ],
        "items": [
          "Manutenção: o Android 0.2.12 saiu em 25 de dezembro de 2026 e uma versão iOS (1.0.48) em 29 de dezembro de 2026.",
          "Android: Android 13 ou superior pelo Google Play, F-Droid ou APK assinado.",
          "iPhone: iOS 17 ou superior por beta do TestFlight ou build a partir do código-fonte; sem versão na App Store.",
          "Modelos: o site cita Whisper, Parakeet, Qwen3-ASR e SenseVoice entre 16 modelos no iPhone e 13 no Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não fez testes práticos do VocaPhone. Esta análise se baseia no site, na página de privacidade, no README e nas notas de versão; as afirmações sobre precisão, velocidade e privacidade são do desenvolvedor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o VocaPhone",
        "content": "**No iPhone, o VocaPhone é uma beta e o ditado local grava no app principal; uma versão Android pede acesso de acessibilidade, então verifique qual versão você quer.**",
        "items": [
          "Segundo o [README](https://github.com/VocaHQ/vocaphone), um build do TestFlight expira em 90 dias, o beta tem limite de testadores e teclados do iOS não podem gravar, então a gravação acontece no app principal.",
          "Problemas conhecidos: entre os relatos abertos de usuários no GitHub estão um [ditado perdido quando a tela apaga](https://github.com/VocaHQ/vocaphone/issues/403) e um [texto que não entra no WhatsApp pelo microfone flutuante](https://github.com/VocaHQ/vocaphone/issues/476); ambos estavam abertos em 26 de dezembro de 2026 e não foram confirmados.",
          "Cuidado: o build separado VocaPhoneX dita por meio de um serviço de acessibilidade, e um relato aberto diz que um [app de banco continuou bloqueado](https://github.com/VocaHQ/vocaphone/issues/525) depois de conceder a permissão; segundo o README, instale o APK padrão se quiser o teclado.",
          "Alternativas: [FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review) e [Dictate Keyboard](/pt/power-local-llm/dictate-keyboard-review) no Android, ou o [VocaMac](/pt/power-local-llm/vocamac-review) da mesma desenvolvedora no Mac."
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "O que é o VocaPhone?",
        "content": [
          "**O VocaPhone é o membro para celular da família Voca de apps de fala para texto da VocaHQ, ao lado de VocaMac, VocaLinux e VocaWin.** No Android é um teclado de sistema comum que você seleciona para ditar; no iPhone é um teclado próprio mais um app principal. Os dois inserem a transcrição no cursor.",
          "O código está no GitHub como [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) sob AGPL-3.0, e o site do produto é [vocaphone.vocahq.com](https://vocaphone.vocahq.com). O site nomeia a VocaHQ como desenvolvedora e traz um e-mail de contato, mas nenhum endereço de empresa nem país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O VocaPhone é gratuito; no Android vem de três fontes e no iPhone por beta ou build a partir do código-fonte.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Android, Google Play",
            "Como obter": "[VocaPhone no Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "Opção": "Android, F-Droid",
            "Como obter": "[Página do F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (compilado do código-fonte, só modelos Whisper)"
          },
          {
            "Opção": "Android, APK",
            "Como obter": "[Versão 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) com arquivos de checksum"
          },
          {
            "Opção": "iPhone, beta",
            "Como obter": "[Beta do TestFlight](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 ou superior)"
          },
          {
            "Opção": "iPhone, código-fonte",
            "Como obter": "Build com Xcode; veja o [guia para iPhone](https://vocaphone.vocahq.com/iphone/)"
          },
          {
            "Opção": "Site",
            "Como obter": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "Opção": "Página de privacidade",
            "Como obter": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "Versão analisada: Android 0.2.12, publicada em 25 de dezembro de 2026 segundo o GitHub. O APK principal tem cerca de 73 MB pela lista de arquivos; os modelos são baixados à parte."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o VocaPhone no Android",
        "numberedItems": [
          "Instale o VocaPhone pelo Google Play, F-Droid ou pelo APK assinado no GitHub (Android 13 ou mais recente).",
          "Ative o VocaPhone nas configurações de teclado do Android.",
          "Permita o microfone e as notificações, se solicitado.",
          "Baixe um modelo de reconhecimento no app.",
          "Escolha o teclado VocaPhone em um campo de texto, toque no microfone e fale."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**As fontes não publicam mínimo de RAM ou armazenamento; o que você precisa depende sobretudo do modelo de voz baixado.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Android",
            "O que as fontes dizem": "Android 13 ou superior"
          },
          {
            "Item": "iPhone",
            "O que as fontes dizem": "iOS 17 ou superior; para compilar, um Mac, Xcode e uma equipe de assinatura"
          },
          {
            "Item": "Modelos",
            "O que as fontes dizem": "Baixados uma vez no app; 16 no iPhone, 13 no Android"
          },
          {
            "Item": "Idiomas",
            "O que as fontes dizem": "54 idiomas de transcrição mais Automático (README); depende do modelo"
          },
          {
            "Item": "Permissões",
            "O que as fontes dizem": "Microfone; no iPhone, também acesso total para o teclado (README)"
          },
          {
            "Item": "Gateway",
            "O que as fontes dizem": "VocaGateway próprio opcional em macOS, Linux ou Docker"
          }
        ],
        "note": "Nenhum requisito mínimo de hardware é publicado, então a velocidade no seu celular é desconhecida."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Opção",
          "O que oferece",
          "Onde roda"
        ],
        "rows": [
          {
            "Opção": "Modelos internos",
            "O que oferece": "Whisper, Parakeet, Qwen3-ASR e SenseVoice, entre 16 no iPhone e 13 no Android (site)",
            "Onde roda": "No telefone"
          },
          {
            "Opção": "Versão F-Droid",
            "O que oferece": "Apenas modelos Whisper",
            "Onde roda": "No telefone"
          },
          {
            "Opção": "VocaGateway (opcional)",
            "O que oferece": "Modelos maiores ou computação compartilhada",
            "Onde roda": "Seu servidor"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo projeto",
        "content": [
          "**Estas funções são descritas no site ou no README.**"
        ],
        "items": [
          "**Ditado no cursor.** O teclado insere a transcrição no campo que você já está usando.",
          "**Modelos no aparelho.** Depois de baixar um modelo, o ditado não precisa de gateway; o site cita Whisper, Parakeet, Qwen3-ASR e SenseVoice.",
          "**Limpeza.** Segundo o README, hesitações, recomeços e repetições são removidos no celular; um modelo gramatical opcional em inglês de 28 MB vem desligado.",
          "**Estilos de escrita e correções.** Quatro estilos de escrita segundo o README, pontuação falada (desligada por padrão) e correções faladas.",
          "**Tradução opcional.** Tradução no aparelho onde há modelo treinado para isso, como o Canary entre inglês, alemão, espanhol e francês.",
          "**Gateway opcional.** Um [VocaGateway](https://github.com/VocaHQ/vocagateway) próprio para modelos maiores; o README diz que esse caminho é auto-hospedado, não no aparelho."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Mensagens e notas.** Mude para o teclado VocaPhone e dite no campo onde está o cursor.",
          "**Texto mais limpo.** A limpeza, ativada por padrão, remove no aparelho hesitações, falsos começos e repetições.",
          "**Tradução.** Quando o modelo permite, escolha o idioma de destino; o README cita o Canary para inglês, alemão, espanhol e francês."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Teclado não aparece no iPhone.** Adicione em Ajustes → Geral → Teclado → Teclados.",
          "**Não grava no iPhone.** Ative Permitir Acesso Total para o teclado e o microfone para o app.",
          "**A gravação para cedo.** Ela termina na duração máxima, 5 minutos por padrão; mude em Ajustes → Ditado.",
          "**Esperar todos os idiomas em qualquer modelo.** O app lista 54, conforme o modelo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o site, o áudio e o reconhecimento de fala ficam por padrão no celular, e a VocaHQ nunca recebe a sua voz.** Gravações bem-sucedidas são apagadas depois que a transcrição é salva; as que falham ficam no Android por uma janela à sua escolha (1, 6 ou 24 horas) para nova tentativa.",
          "A [página de privacidade](https://vocaphone.vocahq.com/privacy/) diz que o teclado do Android lê até 200 caracteres antes do cursor e 8 depois, nunca em campos de senha, PIN ou privados, enquanto o README diz que ele não lê o conteúdo ao redor. O relatório de uso nos builds do Play é opcional e vem desligado, e os builds do F-Droid o excluem. Com um gateway configurado, o áudio vai para esse gateway."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de Android** que querem um teclado gratuito com ditado offline e aceitam um projeto em fase beta.",
          "**Pessoas com servidor próprio** que querem um gateway opcional para modelos maiores.",
          "**Usuários de iPhone à vontade com o TestFlight** que aceitam a expiração dos builds em 90 dias."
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
            "App": "[FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review)",
            "Plataformas": "Android",
            "Preço / licença": "Grátis, licença paga opcional / código disponível, não comercial",
            "Diferença principal": "Complemento de ditado para teclados Android com modelos no aparelho; sem versão para iPhone"
          },
          {
            "App": "[Dictate Keyboard](/pt/power-local-llm/dictate-keyboard-review)",
            "Plataformas": "Android",
            "Preço / licença": "Pago no Google Play / código Apache-2.0",
            "Diferença principal": "Provedor na nuvem por padrão, modelos no aparelho opcionais"
          },
          {
            "App": "[VocaMac](/pt/power-local-llm/vocamac-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Mesma desenvolvedora, ditado de desktop com motores no aparelho"
          },
          {
            "App": "[VocaLinux](/pt/power-local-llm/vocalinux-review)",
            "Plataformas": "Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Mesma desenvolvedora, ditado de desktop para Linux"
          }
        ],
        "note": "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas em cada página."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O VocaPhone funciona offline?",
            "a": "Segundo o site, os modelos são baixados uma vez e depois funcionam offline."
          },
          {
            "q": "O VocaPhone está na App Store?",
            "a": "Ainda não. Segundo o site, o app para iPhone não tem versão na App Store; ele está disponível por um beta público do TestFlight ou por build a partir do código-fonte."
          },
          {
            "q": "O VocaPhone é de código aberto?",
            "a": "Sim, o repositório usa a licença AGPL-3.0, que também exige que versões modificadas oferecidas como serviço de rede compartilhem seu código-fonte."
          },
          {
            "q": "Quem desenvolve o VocaPhone?",
            "a": "O site nomeia a VocaHQ como desenvolvedora e traz um e-mail; não há endereço de empresa nem país."
          },
          {
            "q": "Qual é a versão mais recente do VocaPhone?",
            "a": "A versão Android é a [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12), publicada em 25 de dezembro de 2026; a versão mais nova para iPhone nas publicações do repositório é a 1.0.48, de 29 de dezembro de 2026. Verificado em 1 de janeiro de 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O VocaPhone é um teclado de voz gratuito e em desenvolvimento ativo que, segundo o desenvolvedor, transcreve no telefone com modelos baixados e não envia áudio a lugar nenhum, a menos que você configure seu próprio gateway. No iPhone ainda é uma beta que expira a cada 90 dias, e uma versão Android exige acessibilidade. Experimente primeiro a versão Android padrão."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do VocaPhone](https://vocaphone.vocahq.com) — resumo do produto, verificado em 26 de dezembro de 2026.",
          "[Página de privacidade do VocaPhone](https://vocaphone.vocahq.com/privacy/) — fluxo de dados e relatório de uso.",
          "[VocaPhone no GitHub](https://github.com/VocaHQ/vocaphone) — README, licença AGPL-3.0 e issues abertas.",
          "[Versão Android 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — notas de versão e lista de arquivos.",
          "[VocaHQ](https://vocahq.com) — a família de apps da desenvolvedora."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do FUTO Voice Input](/pt/power-local-llm/futo-voice-input-review) — um complemento de ditado para Android com modelos no aparelho.",
          "[Análise do Dictate Keyboard](/pt/power-local-llm/dictate-keyboard-review) — um teclado Android com opções na nuvem e no aparelho.",
          "[Análise do VocaMac](/pt/power-local-llm/vocamac-review) — o irmão do VocaPhone para Mac.",
          "[Análise do VocaLinux](/pt/power-local-llm/vocalinux-review) — o irmão para Linux.",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة VocaPhone: لوحة صوتية مجانية بلا اتصال",
    "seoTitle": "مراجعة VocaPhone: لوحة صوتية مجانية بلا اتصال",
    "intro": "VocaPhone لوحة مفاتيح صوتية مجانية لأندرويد وآيفون، وبحسب مطوّرها VocaHQ تحوّل الكلام إلى نص على الهاتف نفسه بعد تنزيل نموذج لمرة واحدة. تستند هذه المراجعة إلى الموقع وصفحة الخصوصية وملف README وملاحظات الإصدار التي قُرئت في 26 ديسمبر 2026.",
    "metaDescription": "يحوّل VocaPhone الكلام إلى نص على الهاتف مجاناً وبلا حساب. Android 13 فأحدث، ونسخة تجريبية لـ iPhone، مع خطوات الإعداد.",
    "twitterDescription": "مراجعة VocaPhone: لوحة مفاتيح صوتية مجانية تتعرف على الكلام داخل الجهاز، لـ Android ونسخة تجريبية لـ iPhone.",
    "audience": "من يريدون لوحة مفاتيح صوتية مجانية تنسخ الكلام على الجهاز، ويريدون معرفة ما تستطيعه نسختا أندرويد وآيفون اليوم وما لا تستطيعه.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "مراجعة VocaPhone",
      "VocaPhone أندرويد",
      "VocaPhone آيفون",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "لوحة مفاتيح صوتية بدون إنترنت أندرويد",
      "لوحة مفاتيح إملاء على الجهاز"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone لوحة مفاتيح صوتية مجانية ومفتوحة المصدر تحوّل الكلام إلى نص على الهاتف وفق مطوّرها، بلا حساب ولا اشتراك.** **إصدار Android 0.2.12 متاح على Google Play وF-Droid، أما على iPhone فما زال نسخة تجريبية عامة عبر TestFlight.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يملي VocaPhone دون خدمة سحابية؟",
        "answer": "نعم وفق المطوّر: بعد تنزيل النموذج مرة واحدة يعمل التعرف على الهاتف مجاناً. لـ Android إصدار عادي، ولـ iPhone نسخة تجريبية عبر TestFlight (iOS 17 فأحدث).",
        "bullets": [
          "أندرويد 13 أو أحدث: Google Play أو F-Droid أو ملف APK موقّع من GitHub.",
          "تُنزَّل نماذج الصوت مرة واحدة ثم تعمل دون اتصال، بحسب المطوّر.",
          "لا حساب ولا اشتراك؛ والشيفرة بترخيص AGPL-3.0.",
          "بحسب صفحة الخصوصية، لا يغادر الصوت الهاتف إلا إذا أعددت VocaGateway خاصًا بك."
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
        "label": "قبل تثبيت VocaPhone",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو VocaPhone؟",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد VocaPhone على Android",
        "anchor": "setup"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات كما يصفها المشروع",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "VocaPhone لوحة مفاتيح إملاء مجانية تعمل نماذج التعرّف على الكلام فيها على الهاتف، مع نسخة لأندرويد ونسخة تجريبية لآيفون."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته كلوحة مفاتيح، وتنزّل نموذج صوت مرة واحدة، ثم تضغط على الميكروفون فيظهر النص عند المؤشر، بحسب المطوّر."
          }
        ],
        "items": [
          "الصيانة: صدر Android 0.2.12 في 25 ديسمبر 2026 وبناء iOS (1.0.48) في 29 ديسمبر 2026.",
          "أندرويد: أندرويد 13 أو أحدث عبر Google Play أو F-Droid أو APK موقّع.",
          "آيفون: iOS 17 أو أحدث عبر نسخة TestFlight التجريبية أو بناء من الشيفرة المصدرية؛ ولا توجد نسخة في App Store.",
          "النماذج: يذكر الموقع Whisper وParakeet وQwen3-ASR وSenseVoice ضمن 16 نموذجًا على آيفون و13 على أندرويد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum تطبيق VocaPhone عملياً. تعتمد هذه المراجعة على الموقع وصفحة الخصوصية وملف README وملاحظات الإصدار؛ وأقوال الدقة والسرعة والخصوصية هي أقوال المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت VocaPhone",
        "content": "**على iPhone ما زال VocaPhone تجريبياً ويُسجَّل الإملاء المحلي داخل التطبيق الحاوي، ويطلب أحد إصدارات Android صلاحية الوصول، فتحقق من الإصدار الذي تريده.**",
        "items": [
          "بحسب [README](https://github.com/VocaHQ/vocaphone) تنتهي صلاحية بناء TestFlight بعد 90 يومًا، وللنسخة التجريبية حد أقصى للمختبرين، ولا تستطيع لوحات مفاتيح iOS التسجيل، لذا يجري التسجيل في التطبيق الرئيسي.",
          "مشكلات معروفة: تشمل بلاغات المستخدمين المفتوحة على GitHub [ضياع الإملاء عند انطفاء الشاشة](https://github.com/VocaHQ/vocaphone/issues/403) و[عدم إدراج النص في WhatsApp من الميكروفون العائم](https://github.com/VocaHQ/vocaphone/issues/476)؛ وكلاهما كان مفتوحًا في 26 ديسمبر 2026 وغير مؤكَّد.",
          "تنبيه: يُملي البناء المنفصل VocaPhoneX عبر خدمة إمكانية الوصول، ويقول بلاغ مفتوح إن [تطبيق مصرف ظلّ محظورًا](https://github.com/VocaHQ/vocaphone/issues/525) بعد منحه الصلاحية؛ وينصح README بتثبيت APK القياسي إن أردت لوحة المفاتيح.",
          "البدائل: [FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review) و[Dictate Keyboard](/ar/power-local-llm/dictate-keyboard-review) على أندرويد، أو [VocaMac](/ar/power-local-llm/vocamac-review) من المطوّر نفسه على ماك."
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "ما هو VocaPhone؟",
        "content": [
          "**VocaPhone هو عضو الهاتف في عائلة Voca لتطبيقات تحويل الكلام إلى نص من VocaHQ، إلى جانب VocaMac وVocaLinux وVocaWin.** على أندرويد هو لوحة مفاتيح نظام عادية تختارها عندما تريد الإملاء؛ وعلى آيفون هو لوحة مفاتيح مخصصة مع تطبيق رئيسي. وكلاهما يدرج النص المفرَّغ عند المؤشر.",
          "الشيفرة على GitHub باسم [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) بترخيص AGPL-3.0، وموقع المنتج هو [vocaphone.vocahq.com](https://vocaphone.vocahq.com). يذكر الموقع VocaHQ مطوّرًا ويورد بريدًا إلكترونيًا للتواصل، لكنه لا يذكر عنوان شركة ولا بلدًا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**VocaPhone مجاني؛ يأتي على أندرويد من ثلاثة مصادر وعلى آيفون كنسخة تجريبية أو بناء من الشيفرة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "أندرويد، Google Play",
            "طريقة الحصول عليه": "[VocaPhone على Google Play](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "الخيار": "أندرويد، F-Droid",
            "طريقة الحصول عليه": "[صفحة F-Droid](https://f-droid.org/packages/com.vocahq.vocaphone/) (بناء من الشيفرة، نماذج Whisper فقط)"
          },
          {
            "الخيار": "أندرويد، APK",
            "طريقة الحصول عليه": "[الإصدار 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) مع ملفات المجموع الاختباري"
          },
          {
            "الخيار": "آيفون، تجريبي",
            "طريقة الحصول عليه": "[نسخة TestFlight التجريبية](https://testflight.apple.com/join/wd85wQ3W) (iOS 17 أو أحدث)"
          },
          {
            "الخيار": "آيفون، الشيفرة",
            "طريقة الحصول عليه": "بناء عبر Xcode؛ راجع [دليل آيفون](https://vocaphone.vocahq.com/iphone/)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "الخيار": "صفحة الخصوصية",
            "طريقة الحصول عليه": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "الإصدار المراجَع: Android 0.2.12 المنشور في 25 ديسمبر 2026 وفق GitHub. حجم APK الرئيسي نحو 73 ميغابايت وفق قائمة الملفات، وتُنزّل النماذج بشكل منفصل."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد VocaPhone على Android",
        "numberedItems": [
          "ثبّت VocaPhone من Google Play أو F-Droid أو ملف APK الموقّع على GitHub (Android 13 فأحدث).",
          "فعّل VocaPhone في إعدادات لوحة المفاتيح في Android.",
          "امنح صلاحية الميكروفون، والإشعارات إن طُلبت.",
          "نزّل نموذج تعرف على الكلام داخل التطبيق.",
          "اختر لوحة VocaPhone في حقل نصي واضغط الميكروفون وتحدث."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاجه",
        "content": [
          "**لا تنشر المصادر حدًا أدنى للذاكرة أو التخزين؛ وما تحتاجه يعتمد أساسًا على نموذج الصوت الذي تنزّله.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "أندرويد",
            "ما تقوله المصادر": "أندرويد 13 أو أحدث"
          },
          {
            "البند": "آيفون",
            "ما تقوله المصادر": "iOS 17 أو أحدث؛ وللبناء من الشيفرة: ماك وXcode وفريق توقيع"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "تُنزَّل مرة واحدة داخل التطبيق؛ 16 على آيفون و13 على أندرويد"
          },
          {
            "البند": "اللغات",
            "ما تقوله المصادر": "54 لغة نسخ مع الوضع التلقائي (README)؛ بحسب النموذج"
          },
          {
            "البند": "الصلاحيات",
            "ما تقوله المصادر": "الميكروفون؛ وعلى آيفون أيضًا الوصول الكامل للوحة المفاتيح (README)"
          },
          {
            "البند": "البوابة",
            "ما تقوله المصادر": "VocaGateway اختياري مستضاف ذاتيًا على macOS أو Linux أو Docker"
          }
        ],
        "note": "لا يُنشر حد أدنى للعتاد، لذا فالسرعة على هاتفك غير معروفة."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "الخيار",
          "ما يقدمه",
          "أين يعمل"
        ],
        "rows": [
          {
            "الخيار": "النماذج المدمجة",
            "ما يقدمه": "Whisper وParakeet وQwen3-ASR وSenseVoice ضمن 16 على iPhone و13 على Android (الموقع)",
            "أين يعمل": "على الهاتف"
          },
          {
            "الخيار": "إصدار F-Droid",
            "ما يقدمه": "نماذج Whisper فقط",
            "أين يعمل": "على الهاتف"
          },
          {
            "الخيار": "VocaGateway (اختياري)",
            "ما يقدمه": "نماذج أكبر أو حوسبة مشتركة",
            "أين يعمل": "خادمك"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يصفها المشروع",
        "content": [
          "**هذه الميزات موصوفة في الموقع أو في ملف README.**"
        ],
        "items": [
          "**إملاء عند المؤشر.** تدرج لوحة المفاتيح النص في الحقل الذي تستخدمه أصلًا.",
          "**نماذج على الجهاز.** بعد تنزيل نموذج لا يحتاج الإملاء إلى بوابة؛ ويذكر الموقع Whisper وParakeet وQwen3-ASR وSenseVoice.",
          "**التنظيف.** بحسب README تُحذف أصوات التردد والبدايات الخاطئة والتكرار على الهاتف؛ ونموذج قواعد إنجليزي اختياري بحجم 28 MB يكون متوقفًا افتراضيًا.",
          "**أنماط الكتابة والتصحيحات.** أربعة أنماط كتابة بحسب README، وعلامات ترقيم منطوقة (متوقفة افتراضيًا) وتصحيحات منطوقة.",
          "**ترجمة اختيارية.** ترجمة على الجهاز حيث دُرّب نموذج لذلك، مثل Canary بين الإنجليزية والألمانية والإسبانية والفرنسية.",
          "**بوابة اختيارية.** [VocaGateway](https://github.com/VocaHQ/vocagateway) مستضاف ذاتيًا لنماذج أكبر؛ ويصف README هذا المسار بأنه مستضاف ذاتيًا وليس على الجهاز."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**الرسائل والملاحظات.** انتقل إلى لوحة VocaPhone وأملِ في الحقل الذي فيه المؤشر.",
          "**نص أنظف.** تنظيف الكلام مفعّل افتراضياً ويحذف على الجهاز كلمات التردد والبدايات الخاطئة والتكرار.",
          "**الترجمة.** عندما يدعمها النموذج اختر لغة الهدف؛ يذكر README نموذج Canary للإنجليزية والألمانية والإسبانية والفرنسية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**لوحة المفاتيح غائبة على iPhone.** أضفها من الإعدادات ← عام ← لوحة المفاتيح ← لوحات المفاتيح.",
          "**لا تسجيل على iPhone.** فعّل السماح بالوصول الكامل للوحة والميكروفون للتطبيق.",
          "**توقف التسجيل مبكراً.** ينتهي عند المدة القصوى (5 دقائق افتراضياً) ويمكن تغييرها من الإعدادات ← الإملاء.",
          "**توقّع كل اللغات في كل نموذج.** يعرض التطبيق 54 لغة والتوفر يعتمد على النموذج."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب الموقع يبقى الصوت والتعرّف على الكلام على الهاتف افتراضيًا، ولا تتلقى VocaHQ كلامك أبدًا.** تُحذف التسجيلات الناجحة بعد حفظ النص؛ وتُحفظ الفاشلة على أندرويد لمدة تختارها (ساعة أو 6 أو 24 ساعة) لإعادة المحاولة.",
          "تقول [صفحة الخصوصية](https://vocaphone.vocahq.com/privacy/) إن لوحة مفاتيح أندرويد تقرأ حتى 200 حرف قبل المؤشر و8 بعده، ولا تفعل ذلك في حقول كلمات المرور وPIN والحقول الخاصة، بينما يقول README إنها لا تقرأ محتوى الحقل المحيط. الإبلاغ عن الاستخدام في بناءات Play اختياري ومتوقف افتراضيًا، وبناءات F-Droid لا تتضمنه. عند ضبط بوابة يذهب الصوت إلى تلك البوابة."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو أندرويد** الذين يريدون لوحة مفاتيح مجانية بإملاء دون اتصال ويقبلون مشروعًا في مرحلة تجريبية.",
          "**أصحاب الخوادم الخاصة** الذين يريدون بوابة اختيارية لنماذج أكبر.",
          "**مستخدمو آيفون المرتاحون مع TestFlight** والذين يقبلون انتهاء صلاحية البناء كل 90 يومًا."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review)",
            "المنصات": "Android",
            "السعر / الترخيص": "مجاني، ترخيص مدفوع اختياري / مصدر متاح وغير تجاري",
            "الفرق الرئيسي": "إضافة إملاء للوحات مفاتيح أندرويد بنماذج على الجهاز؛ لا نسخة لآيفون"
          },
          {
            "التطبيق": "[Dictate Keyboard](/ar/power-local-llm/dictate-keyboard-review)",
            "المنصات": "Android",
            "السعر / الترخيص": "مدفوع على Google Play / شيفرة Apache-2.0",
            "الفرق الرئيسي": "مزوّد سحابي افتراضيًا ونماذج على الجهاز اختيارية"
          },
          {
            "التطبيق": "[VocaMac](/ar/power-local-llm/vocamac-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "المطوّر نفسه، إملاء لسطح المكتب بمحركات على الجهاز"
          },
          {
            "التطبيق": "[VocaLinux](/ar/power-local-llm/vocalinux-review)",
            "المنصات": "Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "المطوّر نفسه، إملاء لسطح المكتب على لينكس"
          }
        ],
        "note": "تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل VocaPhone دون اتصال؟",
            "a": "بحسب الموقع تُنزَّل النماذج مرة واحدة ثم تعمل دون اتصال."
          },
          {
            "q": "هل VocaPhone في App Store؟",
            "a": "ليس بعد. يقول الموقع إن تطبيق آيفون لا يملك نسخة في App Store؛ وهو متاح عبر نسخة TestFlight التجريبية العامة أو بناء من الشيفرة."
          },
          {
            "q": "هل VocaPhone مفتوح المصدر؟",
            "a": "نعم، المستودع بترخيص AGPL-3.0، وهو ترخيص يشترط أيضًا أن تشارك النسخ المعدَّلة المقدَّمة كخدمة شبكية شيفرتها المصدرية."
          },
          {
            "q": "من يطوّر VocaPhone؟",
            "a": "يذكر الموقع VocaHQ مطوّرًا وبريدًا إلكترونيًا؛ ولا يوجد عنوان شركة ولا بلد."
          },
          {
            "q": "ما أحدث إصدار من VocaPhone؟",
            "a": "إصدار Android هو [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) المنشور في 25 ديسمبر 2026؛ وأحدث بناء لـ iPhone في إصدارات المستودع هو 1.0.48 بتاريخ 29 ديسمبر 2026. جرى التحقق في 1 يناير 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "VocaPhone لوحة مفاتيح صوتية مجانية قيد التطوير النشط، تفرّغ الكلام على الهاتف بنماذج منزّلة وفق مطوّرها ولا ترسل الصوت إلى أي مكان ما لم تضبط بوابتك الخاصة. على iPhone ما زالت تجريبية تنتهي كل 90 يوماً، ويحتاج أحد إصدارات Android إلى صلاحية الوصول. جرّب أولاً إصدار Android القياسي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع VocaPhone](https://vocaphone.vocahq.com) — ملخص المنتج، جرى التحقق في 26 ديسمبر 2026.",
          "[صفحة خصوصية VocaPhone](https://vocaphone.vocahq.com/privacy/) — تدفق البيانات والإبلاغ عن الاستخدام.",
          "[VocaPhone على GitHub](https://github.com/VocaHQ/vocaphone) — README وترخيص AGPL-3.0 والمشكلات المفتوحة.",
          "[إصدار أندرويد 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — ملاحظات الإصدار وقائمة الملفات.",
          "[VocaHQ](https://vocahq.com) — عائلة تطبيقات المطوّر."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة FUTO Voice Input](/ar/power-local-llm/futo-voice-input-review) — إضافة إملاء لأندرويد بنماذج على الجهاز.",
          "[مراجعة Dictate Keyboard](/ar/power-local-llm/dictate-keyboard-review) — لوحة مفاتيح أندرويد بخيارات سحابية وعلى الجهاز.",
          "[مراجعة VocaMac](/ar/power-local-llm/vocamac-review) — شقيق VocaPhone على ماك.",
          "[مراجعة VocaLinux](/ar/power-local-llm/vocalinux-review) — الشقيق على لينكس.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone 评测：免费离线语音键盘",
    "seoTitle": "VocaPhone 评测：免费离线语音键盘",
    "intro": "VocaPhone 是面向 Android 和 iPhone 的免费语音键盘，据开发方 VocaHQ 称，一次性下载模型后即可在手机上把语音转成文字。本评测基于 2026 年 12 月 26 日阅读的官网、隐私页面、README 和发布说明。",
    "metaDescription": "VocaPhone 在手机上把语音转成文字，免费且无需账号。支持 Android 13 及以上，iPhone 为测试版。本文介绍安装步骤和注意事项。",
    "twitterDescription": "VocaPhone 评测：免费语音键盘，端侧识别，支持 Android，iPhone 为测试版。",
    "audience": "想要一款在设备上转写的免费语音键盘，并想了解 Android 和 iPhone 版本目前能做什么、不能做什么的读者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "VocaPhone 评测",
      "VocaPhone Android",
      "VocaPhone iPhone",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "Android 离线语音键盘",
      "设备端听写键盘"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone 是一款免费开源的语音键盘，据开发者介绍，它在手机上把语音转成文字，无需账号和订阅。** **Android 版 0.2.12 在 Google Play 和 F-Droid 提供；iPhone 版仍是公开的 TestFlight 测试版。**",
    "quickAnswerTop": {
      "zh": {
        "question": "VocaPhone 不依赖云服务能听写吗？",
        "answer": "可以（开发者说法）：模型下载一次后，识别在手机上免费运行。Android 有正式版，iPhone 为 TestFlight 测试版（iOS 17 及以上）。",
        "bullets": [
          "Android 13 或更高：Google Play、F-Droid，或 GitHub 上的已签名 APK。",
          "据开发方称，语音模型下载一次后即可离线运行。",
          "无需账号、无订阅；代码采用 AGPL-3.0。",
          "据隐私页面，只有当你设置自己的 VocaGateway 时，音频才会离开手机。"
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
        "label": "安装 VocaPhone 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "VocaPhone 是什么？",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "在 Android 上设置 VocaPhone",
        "anchor": "setup"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "项目说明的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "VocaPhone 是一款免费听写键盘，语音识别模型在手机上运行，提供 Android 版和 iPhone 测试版。"
          },
          {
            "type": "plain-terms",
            "text": "把它装成键盘，下载一次语音模型，点按麦克风，据开发方称，文字就会出现在光标所在位置。"
          }
        ],
        "items": [
          "维护状况：Android 0.2.12 发布于 2026 年 12 月 25 日，iOS 版本（1.0.48）发布于 2026 年 12 月 29 日。",
          "Android：Android 13 或更高，可通过 Google Play、F-Droid 或已签名 APK 获取。",
          "iPhone：iOS 17 或更高，通过 TestFlight 测试版或源码构建获取；没有 App Store 版本。",
          "模型：官网称 iPhone 有 16 个模型、Android 有 13 个，其中包括 Whisper、Parakeet、Qwen3-ASR 和 SenseVoice。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实际上手测试 VocaPhone。本文依据官网、隐私页面、README 和发布说明；关于准确度、速度和隐私的说法均来自开发者。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 VocaPhone 之前",
        "content": "**iPhone 版仍为测试版，端侧识别时由主应用录音；另有一个 Android 版本需要无障碍权限，请确认你要装哪个版本。**",
        "items": [
          "据 [README](https://github.com/VocaHQ/vocaphone)，TestFlight 构建 90 天后过期，测试名额有上限，且 iOS 键盘无法录音，因此录音在主应用中进行。",
          "已知问题：GitHub 上未关闭的用户报告包括[屏幕熄灭时听写内容丢失](https://github.com/VocaHQ/vocaphone/issues/403)，以及[悬浮麦克风的文字无法插入 WhatsApp](https://github.com/VocaHQ/vocaphone/issues/476)；二者在 2026 年 12 月 26 日仍未关闭，且未经证实。",
          "注意：单独的 VocaPhoneX 构建通过无障碍服务听写，有一条未关闭的用户报告称授权后某[银行应用仍被阻止使用](https://github.com/VocaHQ/vocaphone/issues/525)；README 建议想用键盘的人安装标准 APK。",
          "替代方案：Android 上有 [FUTO Voice Input](/zh/power-local-llm/futo-voice-input-review) 和 [Dictate Keyboard](/zh/power-local-llm/dictate-keyboard-review)，Mac 上有同一开发方的 [VocaMac](/zh/power-local-llm/vocamac-review)。"
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "VocaPhone 是什么？",
        "content": [
          "**VocaPhone 是 VocaHQ 旗下 Voca 语音转文字应用家族的手机成员，与 VocaMac、VocaLinux 和 VocaWin 并列。** 在 Android 上，它是需要听写时选用的普通系统键盘；在 iPhone 上，它由自定义键盘和一个主应用组成。两者都把转写结果插入光标处。",
          "代码以 [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone) 的名义在 GitHub 上按 AGPL-3.0 发布，产品官网是 [vocaphone.vocahq.com](https://vocaphone.vocahq.com)。官网写明开发方为 VocaHQ，并提供邮箱联系方式，但未给出公司地址或国家。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**VocaPhone 免费；Android 有三种获取来源，iPhone 通过测试版或源码构建获取。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Android，Google Play",
            "获取方式": "[Google Play 上的 VocaPhone](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "选项": "Android，F-Droid",
            "获取方式": "[F-Droid 页面](https://f-droid.org/packages/com.vocahq.vocaphone/)（从源码构建，仅含 Whisper 模型）"
          },
          {
            "选项": "Android，APK",
            "获取方式": "带校验文件的[版本 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)"
          },
          {
            "选项": "iPhone，测试版",
            "获取方式": "[TestFlight 测试版](https://testflight.apple.com/join/wd85wQ3W)（iOS 17 或更高）"
          },
          {
            "选项": "iPhone，源码",
            "获取方式": "用 Xcode 构建；见 [iPhone 指南](https://vocaphone.vocahq.com/iphone/)"
          },
          {
            "选项": "官网",
            "获取方式": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "选项": "隐私页面",
            "获取方式": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "评测版本：Android 0.2.12，据 GitHub 发布页于 2026 年 12 月 25 日发布。主 APK 按附件列表约 73 MB，模型另行下载。"
      },
      "setup": {
        "id": "setup",
        "title": "在 Android 上设置 VocaPhone",
        "numberedItems": [
          "从 Google Play、F-Droid 或 GitHub 签名 APK 安装 VocaPhone（Android 13 及以上）。",
          "在 Android 键盘设置中启用 VocaPhone。",
          "授予麦克风权限，如有提示也授予通知权限。",
          "在应用内下载语音识别模型。",
          "在输入框中切换到 VocaPhone 键盘，点麦克风说话。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "配置要求",
        "content": [
          "**来源未公布最低内存或存储要求；所需配置主要取决于你下载的语音模型。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "Android",
            "来源所述": "Android 13 或更高"
          },
          {
            "项目": "iPhone",
            "来源所述": "iOS 17 或更高；源码构建需要 Mac、Xcode 和签名团队"
          },
          {
            "项目": "模型",
            "来源所述": "在应用内下载一次；iPhone 16 个，Android 13 个"
          },
          {
            "项目": "语言",
            "来源所述": "54 种转写语言加自动检测（README）；视模型而定"
          },
          {
            "项目": "权限",
            "来源所述": "麦克风；iPhone 上键盘还需完全访问权限（README）"
          },
          {
            "项目": "网关",
            "来源所述": "可选的自托管 VocaGateway，运行于 macOS、Linux 或 Docker"
          }
        ],
        "note": "未公布最低硬件要求，因此在你的手机上的速度未知。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "选项",
          "内容",
          "运行位置"
        ],
        "rows": [
          {
            "选项": "内置语音模型",
            "内容": "Whisper、Parakeet、Qwen3-ASR、SenseVoice 等，iPhone 16 个、Android 13 个（官网）",
            "运行位置": "手机本地"
          },
          {
            "选项": "F-Droid 版",
            "内容": "仅 Whisper 模型",
            "运行位置": "手机本地"
          },
          {
            "选项": "VocaGateway（可选）",
            "内容": "更大模型或共享算力",
            "运行位置": "你自己的服务器"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "项目说明的功能",
        "content": [
          "**以下功能见官网或 README。**"
        ],
        "items": [
          "**光标处听写。** 键盘把转写结果插入你正在使用的输入框。",
          "**设备端模型。** 下载模型后，听写无需网关；官网列出 Whisper、Parakeet、Qwen3-ASR 和 SenseVoice。",
          "**清理。** 据 README，口头禅、重新开头和重复会在手机上被去除；一个 28 MB 的可选英语语法模型默认关闭。",
          "**写作风格与更正。** 据 README 有四种写作风格，还有语音标点（默认关闭）和语音更正。",
          "**可选翻译。** 在有对应训练模型的情况下可在设备上翻译，例如 Canary 支持英、德、西、法之间互译。",
          "**可选网关。** 用于更大模型的自托管 [VocaGateway](https://github.com/VocaHQ/vocagateway)；README 说明这条路径是自托管而非设备端。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**消息和笔记。** 切换到 VocaPhone 键盘，对光标所在输入框听写。",
          "**文字更干净。** 默认开启的语音清理会在手机上去掉语气词、口误重说和重复词。",
          "**翻译。** 模型支持时可选目标语言；README 提到 Canary 支持英、德、西、法互译。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**iPhone 上找不到键盘。** 在设置→通用→键盘→键盘中添加。",
          "**iPhone 上无法录音。** 开启键盘的“允许完全访问”和应用的麦克风权限。",
          "**录音提前结束。** 到达最长时长（默认 5 分钟）即结束，可在设置→听写中修改。",
          "**以为每个模型支持所有语言。** 应用列出 54 种语言，实际取决于模型。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据官网，音频和语音识别默认留在手机上，VocaHQ 从不接收你的语音。** 成功的录音在文字保存后删除；失败的录音在 Android 上按你选择的时长（1、6 或 24 小时）保留以便重试。",
          "[隐私页面](https://vocaphone.vocahq.com/privacy/)称 Android 键盘会读取光标前最多 200 个字符和后 8 个字符，但不会在密码、PIN 或私密字段中读取；而 README 称它不读取周围字段内容。Play 版的使用情况上报为可选且默认关闭，F-Droid 版已编译去除。设置网关后，音频会发送到该网关。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**Android 用户**：想要能离线听写的免费键盘，并能接受测试阶段的项目。",
          "**自有服务器的用户**：想为更大模型使用可选网关。",
          "**熟悉 TestFlight 的 iPhone 用户**：能接受构建 90 天过期。"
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
            "应用": "[FUTO Voice Input](/zh/power-local-llm/futo-voice-input-review)",
            "平台": "Android",
            "价格 / 许可证": "免费，可选付费许可 / 源码可见，非商用",
            "主要区别": "为 Android 键盘提供设备端听写的附加组件；无 iPhone 版"
          },
          {
            "应用": "[Dictate Keyboard](/zh/power-local-llm/dictate-keyboard-review)",
            "平台": "Android",
            "价格 / 许可证": "Google Play 付费 / 源码 Apache-2.0",
            "主要区别": "默认使用云服务商，设备端模型可选"
          },
          {
            "应用": "[VocaMac](/zh/power-local-llm/vocamac-review)",
            "平台": "Mac",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "同一开发方，使用设备端引擎的桌面听写"
          },
          {
            "应用": "[VocaLinux](/zh/power-local-llm/vocalinux-review)",
            "平台": "Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "同一开发方，面向 Linux 的桌面听写"
          }
        ],
        "note": "竞品信息经常变化；请在各应用页面确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "VocaPhone 可以离线使用吗？",
            "a": "据官网，模型下载一次后即可离线运行。"
          },
          {
            "q": "VocaPhone 在 App Store 上吗？",
            "a": "还没有。官网称 iPhone 应用尚无 App Store 版本，可通过公开的 TestFlight 测试版或源码构建使用。"
          },
          {
            "q": "VocaPhone 是开源的吗？",
            "a": "是的，仓库采用 AGPL-3.0 许可证，该许可证还要求作为网络服务提供的修改版公开其源代码。"
          },
          {
            "q": "VocaPhone 是谁开发的？",
            "a": "官网写明开发方为 VocaHQ，并提供一个邮箱；未给出公司地址或国家。"
          },
          {
            "q": "VocaPhone 的最新版本是什么？",
            "a": "Android 版为 [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)，2026 年 12 月 25 日发布；仓库发布页最新的 iPhone 版本是 2026 年 12 月 29 日的 1.0.48。核对日期：2027 年 1 月 1 日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "VocaPhone 是一款免费且持续开发的语音键盘，据开发者介绍，它用下载的模型在手机上转写，除非你自建网关，否则音频不会发送到任何地方。iPhone 版仍是 90 天到期的测试版，某个 Android 版本需要无障碍权限。建议先试标准 Android 版。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[VocaPhone 官网](https://vocaphone.vocahq.com) — 产品概述，核查于 2026 年 12 月 26 日。",
          "[VocaPhone 隐私页面](https://vocaphone.vocahq.com/privacy/) — 数据流向与使用情况上报。",
          "[GitHub 上的 VocaPhone](https://github.com/VocaHQ/vocaphone) — README、AGPL-3.0 许可证和未关闭的 issue。",
          "[Android 版本 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — 发布说明和资源列表。",
          "[VocaHQ](https://vocahq.com) — 开发方的应用家族。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FUTO Voice Input 评测](/zh/power-local-llm/futo-voice-input-review) — 带设备端模型的 Android 听写附加组件。",
          "[Dictate Keyboard 评测](/zh/power-local-llm/dictate-keyboard-review) — 同时提供云端和设备端选项的 Android 键盘。",
          "[VocaMac 评测](/zh/power-local-llm/vocamac-review) — VocaPhone 的 Mac 版兄弟应用。",
          "[VocaLinux 评测](/zh/power-local-llm/vocalinux-review) — Linux 版兄弟应用。",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "VocaPhone 리뷰: 무료 오프라인 음성 키보드",
    "seoTitle": "VocaPhone 리뷰: 무료 오프라인 음성 키보드",
    "intro": "VocaPhone은 개발사 VocaHQ에 따르면 모델을 한 번 내려받은 뒤 휴대폰 안에서 음성을 텍스트로 바꿔 주는 Android·iPhone용 무료 음성 키보드입니다. 이 리뷰는 2026년 12월 26일에 읽은 웹사이트, 개인정보 페이지, README, 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "VocaPhone은 휴대폰에서 음성을 글자로 바꾸는 무료 키보드로 계정이 필요 없습니다. Android 13 이상, iPhone 베타, 설정 방법과 주의점.",
    "twitterDescription": "VocaPhone 리뷰: 기기에서 인식하는 무료 음성 키보드. Android와 iPhone 베타.",
    "audience": "기기 안에서 변환하는 무료 음성 키보드를 찾으며, Android와 iPhone 버전이 지금 무엇을 할 수 있고 없는지 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "VocaPhone review",
    "targetKeywords": [
      "VocaPhone 리뷰",
      "VocaPhone Android",
      "VocaPhone iPhone",
      "VocaPhone TestFlight",
      "VocaHQ VocaPhone",
      "오프라인 음성 키보드 Android",
      "기기 내 받아쓰기 키보드"
    ],
    "current_hardware_mentioned": [
      "Android phone",
      "iPhone",
      "Mac"
    ],
    "leadAnswerBlock": "**VocaPhone은 개발사에 따르면 휴대폰에서 음성을 글자로 바꾸는 무료 오픈소스 음성 키보드로, 계정도 구독도 필요 없습니다.** **Android 0.2.12는 Google Play와 F-Droid에 있고, iPhone은 아직 공개 TestFlight 베타입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "VocaPhone은 클라우드 없이 받아쓰기가 되나요?",
        "answer": "네, 개발사에 따르면 모델을 한 번 내려받으면 인식이 휴대폰에서 무료로 실행됩니다. Android는 정식판, iPhone은 TestFlight 베타(iOS 17 이상)입니다.",
        "bullets": [
          "Android 13 이상: Google Play, F-Droid 또는 GitHub의 서명된 APK.",
          "음성 모델은 한 번 내려받으면 오프라인에서 실행된다고 개발사는 설명합니다.",
          "계정과 구독이 없으며 코드는 AGPL-3.0입니다.",
          "개인정보 페이지에 따르면 자체 VocaGateway를 설정한 경우에만 음성이 휴대폰 밖으로 나갑니다."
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
        "label": "VocaPhone을 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "VocaPhone이란?",
        "anchor": "what-is-vocaphone"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "Android에서 설정하기",
        "anchor": "setup"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "프로젝트가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "VocaPhone은 음성 인식 모델이 휴대폰에서 실행되는 무료 받아쓰기 키보드로, Android 버전과 iPhone 베타가 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "키보드로 설치하고 음성 모델을 한 번 내려받은 뒤 마이크를 누르면, 개발사 설명에 따라 커서 위치에 텍스트가 입력됩니다."
          }
        ],
        "items": [
          "유지 관리: Android 0.2.12는 2026년 12월 25일, iOS 빌드(1.0.48)는 2026년 12월 29일에 출시되었습니다.",
          "Android: Android 13 이상, Google Play, F-Droid 또는 서명된 APK로 설치합니다.",
          "iPhone: iOS 17 이상, TestFlight 베타 또는 소스 빌드로 설치하며 App Store 버전은 없습니다.",
          "모델: 공식 사이트는 iPhone 16개, Android 13개 모델 중 Whisper, Parakeet, Qwen3-ASR, SenseVoice 등을 언급합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 VocaPhone을 직접 테스트하지 않았습니다. 이 리뷰는 웹사이트, 개인정보 페이지, README, 릴리스 노트를 바탕으로 하며 정확도, 속도, 개인정보 설명은 개발사의 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "VocaPhone을 설치하기 전에",
        "content": "**iPhone 버전은 베타이며 기기 내 인식 시 본 앱에서 녹음합니다. 일부 Android 빌드는 접근성 권한을 요구하므로 어떤 빌드를 쓸지 확인하세요.**",
        "items": [
          "[README](https://github.com/VocaHQ/vocaphone)에 따르면 TestFlight 빌드는 90일 후 만료되고, 베타에는 테스터 수 제한이 있으며, iOS 키보드는 녹음할 수 없어 녹음은 본 앱에서 이뤄집니다.",
          "알려진 문제: GitHub에 열려 있는 사용자 보고에는 [화면이 꺼지면 받아쓰기가 사라지는 문제](https://github.com/VocaHQ/vocaphone/issues/403)와 [플로팅 마이크의 텍스트가 WhatsApp에 입력되지 않는 문제](https://github.com/VocaHQ/vocaphone/issues/476)가 있으며, 둘 다 2026년 12월 26일 기준 미해결이고 확인되지 않은 보고입니다.",
          "주의: 별도 빌드인 VocaPhoneX는 접근성 서비스를 통해 받아쓰기하며, 권한을 허용한 뒤 [은행 앱이 계속 차단되었다](https://github.com/VocaHQ/vocaphone/issues/525)는 미해결 사용자 보고가 있습니다. README는 키보드를 원하면 표준 APK를 설치하라고 안내합니다.",
          "대안: Android에서는 [FUTO Voice Input](/ko/power-local-llm/futo-voice-input-review)과 [Dictate Keyboard](/ko/power-local-llm/dictate-keyboard-review), Mac에서는 같은 개발사의 [VocaMac](/ko/power-local-llm/vocamac-review)이 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-vocaphone",
        "title": "VocaPhone이란?",
        "content": [
          "**VocaPhone은 VocaHQ의 음성 텍스트 변환 앱 모음 Voca 패밀리의 휴대폰용 제품으로, VocaMac, VocaLinux, VocaWin과 나란히 있습니다.** Android에서는 받아쓰기하고 싶을 때 선택하는 일반 시스템 키보드이고, iPhone에서는 전용 키보드와 본 앱의 조합입니다. 둘 다 변환된 텍스트를 커서 위치에 삽입합니다.",
          "코드는 GitHub의 [VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)에 AGPL-3.0으로 공개되어 있고, 제품 사이트는 [vocaphone.vocahq.com](https://vocaphone.vocahq.com)입니다. 사이트는 개발사로 VocaHQ와 이메일 연락처를 밝히지만 회사 주소나 국가는 적지 않았습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**VocaPhone은 무료이며, Android는 세 가지 경로로, iPhone은 베타 또는 소스 빌드로 받을 수 있습니다.**"
        ],
        "columns": [
          "옵션",
          "입수 방법"
        ],
        "rows": [
          {
            "옵션": "Android, Google Play",
            "입수 방법": "[Google Play의 VocaPhone](https://play.google.com/store/apps/details?id=com.vocahq.vocaphone)"
          },
          {
            "옵션": "Android, F-Droid",
            "입수 방법": "[F-Droid 페이지](https://f-droid.org/packages/com.vocahq.vocaphone/)(소스에서 빌드, Whisper 모델만)"
          },
          {
            "옵션": "Android, APK",
            "입수 방법": "체크섬 파일이 포함된 [릴리스 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)"
          },
          {
            "옵션": "iPhone, 베타",
            "입수 방법": "[TestFlight 베타](https://testflight.apple.com/join/wd85wQ3W)(iOS 17 이상)"
          },
          {
            "옵션": "iPhone, 소스",
            "입수 방법": "Xcode로 빌드, [iPhone 가이드](https://vocaphone.vocahq.com/iphone/) 참고"
          },
          {
            "옵션": "공식 사이트",
            "입수 방법": "[vocaphone.vocahq.com](https://vocaphone.vocahq.com)"
          },
          {
            "옵션": "개인정보 페이지",
            "입수 방법": "[vocaphone.vocahq.com/privacy](https://vocaphone.vocahq.com/privacy/)"
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "[github.com/VocaHQ/vocaphone](https://github.com/VocaHQ/vocaphone)"
          }
        ],
        "note": "검토 버전: Android 0.2.12, GitHub 릴리스 페이지 기준 2026년 12월 25일 출시. 기본 APK는 자산 목록상 약 73MB이며 모델은 별도로 내려받습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Android에서 설정하기",
        "numberedItems": [
          "Google Play, F-Droid 또는 GitHub의 서명된 APK로 VocaPhone을 설치합니다(Android 13 이상).",
          "Android 키보드 설정에서 VocaPhone을 활성화합니다.",
          "마이크 권한을 허용하고 요청하면 알림도 허용합니다.",
          "앱에서 음성 인식 모델을 내려받습니다.",
          "입력창에서 VocaPhone 키보드를 고르고 마이크를 눌러 말합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 사양",
        "content": [
          "**출처에는 최소 RAM이나 저장 공간이 공개되어 있지 않으며, 필요한 사양은 주로 내려받는 음성 모델에 달려 있습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Android",
            "출처의 설명": "Android 13 이상"
          },
          {
            "항목": "iPhone",
            "출처의 설명": "iOS 17 이상, 소스 빌드에는 Mac, Xcode, 서명 팀 필요"
          },
          {
            "항목": "모델",
            "출처의 설명": "앱 안에서 한 번 내려받음, iPhone 16개, Android 13개"
          },
          {
            "항목": "언어",
            "출처의 설명": "전사 54개 언어와 자동 선택(README), 모델에 따라 다름"
          },
          {
            "항목": "권한",
            "출처의 설명": "마이크, iPhone은 키보드 전체 접근 허용도 필요(README)"
          },
          {
            "항목": "게이트웨이",
            "출처의 설명": "macOS, Linux, Docker에서 실행하는 선택형 자체 VocaGateway"
          }
        ],
        "note": "최소 하드웨어 요건이 공개되어 있지 않아 사용 중인 휴대폰에서의 속도는 알 수 없습니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "옵션",
          "제공 내용",
          "실행 위치"
        ],
        "rows": [
          {
            "옵션": "내장 음성 모델",
            "제공 내용": "Whisper, Parakeet, Qwen3-ASR, SenseVoice 등 iPhone 16개, Android 13개(웹사이트)",
            "실행 위치": "휴대폰"
          },
          {
            "옵션": "F-Droid 빌드",
            "제공 내용": "Whisper 모델만",
            "실행 위치": "휴대폰"
          },
          {
            "옵션": "VocaGateway(선택)",
            "제공 내용": "더 큰 모델 또는 공유 연산",
            "실행 위치": "내 서버"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 설명하는 기능",
        "content": [
          "**아래 기능은 웹사이트나 README에 설명되어 있습니다.**"
        ],
        "items": [
          "**커서 위치 받아쓰기.** 이미 쓰고 있는 입력란에 변환된 텍스트를 삽입합니다.",
          "**기기 내 모델.** 모델을 내려받으면 게이트웨이 없이 받아쓰기할 수 있으며, 공식 사이트는 Whisper, Parakeet, Qwen3-ASR, SenseVoice를 언급합니다.",
          "**정리.** README에 따르면 군말, 말 바꿈, 반복은 휴대폰에서 제거되며, 28MB짜리 선택형 영어 문법 모델은 기본적으로 꺼져 있습니다.",
          "**문체와 정정.** README 기준 문체 4가지, 음성 문장부호(기본 꺼짐), 음성 정정을 지원합니다.",
          "**선택형 번역.** 해당 번역용으로 학습된 모델이 있는 경우 기기 안에서 번역하며, 예로 Canary는 영어, 독일어, 스페인어, 프랑스어 사이를 지원합니다.",
          "**선택형 게이트웨이.** 더 큰 모델을 위한 자체 호스팅 [VocaGateway](https://github.com/VocaHQ/vocagateway)이며, README는 이 경로가 기기 내가 아니라 자체 호스팅이라고 밝힙니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**메시지와 메모.** VocaPhone 키보드로 바꾸고 커서가 있는 입력창에 받아쓰기합니다.",
          "**깔끔한 텍스트.** 기본으로 켜진 정리 기능이 군말, 말 고침, 반복어를 기기에서 제거합니다.",
          "**번역.** 모델이 지원하면 대상 언어를 선택합니다. README는 영어, 독일어, 스페인어, 프랑스어용 Canary를 언급합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**iPhone에 키보드가 없음.** 설정 → 일반 → 키보드 → 키보드에서 추가합니다.",
          "**iPhone에서 녹음이 안 됨.** 키보드의 전체 접근 허용과 앱의 마이크 권한을 켭니다.",
          "**녹음이 일찍 끝남.** 최대 길이(기본 5분)에서 끝나며 설정 → 받아쓰기에서 바꿉니다.",
          "**모든 모델이 모든 언어를 지원한다고 기대.** 54개 언어가 목록에 있지만 모델에 따라 다릅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**공식 사이트에 따르면 음성과 음성 인식은 기본적으로 휴대폰 안에 머물며 VocaHQ는 사용자의 음성을 받지 않습니다.** 성공한 녹음은 텍스트가 저장된 뒤 삭제되고, 실패한 녹음은 Android에서 선택한 시간(1, 6, 24시간) 동안 재시도용으로 보관됩니다.",
          "[개인정보 페이지](https://vocaphone.vocahq.com/privacy/)는 Android 키보드가 커서 앞 최대 200자와 뒤 8자를 읽되 비밀번호, PIN, 비공개 필드에서는 읽지 않는다고 설명하는 반면, README는 주변 필드 내용을 읽지 않는다고 적고 있습니다. Play 빌드의 사용 현황 보고는 선택 사항이며 기본적으로 꺼져 있고 F-Droid 빌드에는 포함되지 않습니다. 게이트웨이를 설정하면 음성이 해당 게이트웨이로 전송됩니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**Android 사용자**로 오프라인 받아쓰기가 되는 무료 키보드를 원하고 베타 단계 프로젝트를 감수할 수 있는 분.",
          "**자체 서버를 운영하는 분**으로 더 큰 모델을 위해 선택형 게이트웨이를 쓰고 싶은 분.",
          "**TestFlight에 익숙한 iPhone 사용자**로 90일마다 빌드가 만료되는 점을 받아들일 수 있는 분."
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
            "앱": "[FUTO Voice Input](/ko/power-local-llm/futo-voice-input-review)",
            "플랫폼": "Android",
            "가격 / 라이선스": "무료, 선택형 유료 라이선스 / 소스 공개, 비상업용",
            "핵심 차이": "기기 내 모델을 쓰는 Android 키보드용 받아쓰기 추가 앱, iPhone 버전 없음"
          },
          {
            "앱": "[Dictate Keyboard](/ko/power-local-llm/dictate-keyboard-review)",
            "플랫폼": "Android",
            "가격 / 라이선스": "Google Play 유료 / 소스는 Apache-2.0",
            "핵심 차이": "기본은 클라우드 제공업체, 기기 내 모델은 선택"
          },
          {
            "앱": "[VocaMac](/ko/power-local-llm/vocamac-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "같은 개발사, 기기 내 엔진을 쓰는 데스크톱 받아쓰기"
          },
          {
            "앱": "[VocaLinux](/ko/power-local-llm/vocalinux-review)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "같은 개발사, Linux용 데스크톱 받아쓰기"
          }
        ],
        "note": "경쟁 앱 정보는 자주 바뀌므로 각 앱의 공식 페이지에서 가격, 라이선스, 플랫폼을 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "VocaPhone은 오프라인에서 작동합니까?",
            "a": "공식 사이트에 따르면 모델을 한 번 내려받으면 오프라인에서 실행됩니다."
          },
          {
            "q": "VocaPhone은 App Store에 있습니까?",
            "a": "아직 없습니다. 공식 사이트에 따르면 iPhone 앱에는 App Store 버전이 없으며 공개 TestFlight 베타 또는 소스 빌드로 사용할 수 있습니다."
          },
          {
            "q": "VocaPhone은 오픈소스입니까?",
            "a": "네, 저장소는 AGPL-3.0이며, 이 라이선스는 네트워크 서비스로 제공되는 수정본도 소스를 공개하도록 요구합니다."
          },
          {
            "q": "VocaPhone은 누가 만듭니까?",
            "a": "공식 사이트는 개발사로 VocaHQ와 이메일 주소를 밝히지만 회사 주소나 국가는 밝히지 않습니다."
          },
          {
            "q": "VocaPhone의 최신 버전은 무엇입니까?",
            "a": "Android 버전은 [0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12)로 2026년 12월 25일 출시되었고, 저장소 릴리스의 최신 iPhone 빌드는 2026년 12월 29일의 1.0.48입니다. 2027년 1월 1일 확인."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "VocaPhone은 활발히 개발되는 무료 음성 키보드로, 개발사에 따르면 내려받은 모델로 휴대폰에서 받아쓰며 자체 게이트웨이를 설정하지 않으면 음성을 어디에도 보내지 않습니다. iPhone은 아직 90일마다 만료되는 베타이고 일부 Android 빌드는 접근성 권한이 필요합니다. 먼저 표준 Android 빌드를 써 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[VocaPhone 공식 사이트](https://vocaphone.vocahq.com) — 제품 개요, 2026년 12월 26일 확인.",
          "[VocaPhone 개인정보 페이지](https://vocaphone.vocahq.com/privacy/) — 데이터 흐름과 사용 현황 보고.",
          "[GitHub의 VocaPhone](https://github.com/VocaHQ/vocaphone) — README, AGPL-3.0 라이선스, 미해결 이슈.",
          "[Android 릴리스 0.2.12](https://github.com/VocaHQ/vocaphone/releases/tag/android/v0.2.12) — 릴리스 노트와 자산 목록.",
          "[VocaHQ](https://vocahq.com) — 개발사의 앱 패밀리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[FUTO Voice Input 리뷰](/ko/power-local-llm/futo-voice-input-review) — 기기 내 모델을 쓰는 Android 받아쓰기 추가 앱.",
          "[Dictate Keyboard 리뷰](/ko/power-local-llm/dictate-keyboard-review) — 클라우드와 기기 내 옵션을 갖춘 Android 키보드.",
          "[VocaMac 리뷰](/ko/power-local-llm/vocamac-review) — VocaPhone의 Mac용 형제 앱.",
          "[VocaLinux 리뷰](/ko/power-local-llm/vocalinux-review) — Linux용 형제 앱.",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
