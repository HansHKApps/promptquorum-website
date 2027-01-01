// EnviousWispr Review (saurabhav88/EnviousWispr, Envious Labs LLC) — slug enviouswispr-review
// Sources read 2027-01-01, no hands-on testing: enviouswispr.com (home, Android page, privacy policy, terms; robots.txt allows all), github.com/saurabhav88/EnviousWispr (README, EG-1 model license, GitHub API releases/commits).
// Mac release 2.6.5 (2026-12-27), Windows 1.0.1 (2026-12-31). Free; no prices, so no currency localisation. HQ US (privacy policy postal address Shelton CT; terms: New York LLC). Stale warning OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://enviouswispr.com/",
    "nugget": {
      "angle": "better",
      "fact": "Free dictation with no account or subscription, where both speech recognition and AI polish can run on your own Mac, Windows PC or Android phone.",
      "sourceUrl": "https://github.com/saurabhav88/EnviousWispr#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr Review: Free Dictation That Works Offline",
    "seoTitle": "EnviousWispr Review: Free Dictation That Works Offline",
    "intro": "[EnviousWispr](https://enviouswispr.com/) is a free dictation app for Apple Silicon Macs, Windows 11 and Android from Envious Labs LLC; the app code is GPLv3. This review is based on its website, [repository](https://github.com/saurabhav88/EnviousWispr#readme), privacy policy and terms, read on 1 January 2027.",
    "metaDescription": "EnviousWispr review: free dictation with on-device speech and AI polish for Mac, Windows 11 and Android. Setup, models, privacy settings, alternatives.",
    "twitterDescription": "Free dictation with no account: speech recognition and AI polish can run on your own Mac, Windows PC or Android phone, even offline.",
    "audience": "Mac, Windows and Android users who want free, open-source dictation that can run on their own device.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr review",
      "enviouswispr mac dictation",
      "enviouswispr android",
      "enviouswispr telemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**EnviousWispr gives you dictation with AI cleanup for free, with no account or subscription, and both speech recognition and polish can run on your own device ([README](https://github.com/saurabhav88/EnviousWispr#readme)).** It works on Apple Silicon Macs, Windows 11 PCs and Android phones: you speak and the cleaned-up text lands in the app you are using.",
    "quickAnswerTop": {
      "en": {
        "question": "Does EnviousWispr send my dictation to the maker?",
        "answer": "According to the privacy policy, no: Envious Labs runs no transcription server, and automatic reports exclude audio and dictated text. Usage analytics and crash reports are on by default, and a cloud polish provider you choose receives the text, never audio.",
        "bullets": [
          "Free; app code GPLv3, EG-1 polish models under a separate license.",
          "Mac: macOS 14+ on Apple Silicon; Windows 11, 64-bit Intel or AMD; Android 13+ with 6 GB or more.",
          "Latest releases read: Mac 2.6.5 and Windows 1.0.1."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install EnviousWispr",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is EnviousWispr?",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Features According to the Maker",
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
        "label": "Data Flow and Permissions",
        "anchor": "privacy"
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
            "text": "EnviousWispr is a free dictation app for Mac, Windows and Android from Envious Labs LLC that, per the maker, transcribes on the device and offers optional AI polish."
          },
          {
            "type": "plain-terms",
            "text": "You hold a hotkey, speak, and the cleaned-up text is pasted at the cursor. Speech models run on your device; polish can run there too, or be sent as text to a provider you choose."
          }
        ],
        "items": [
          "Latest releases: Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) of 27 December 2026 and Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) of 31 December 2026.",
          "License: the app code is [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); the EG-1 polish models are under an [own license](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) that bars bundling them into commercial products.",
          "Company: Envious Labs LLC, Shelton, Connecticut, United States, per its privacy policy."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested EnviousWispr. This review rests on the maker’s website, repository and policies; accuracy, speed and benchmark figures are the maker’s."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install EnviousWispr",
        "content": "**Check the reporting settings, the screen-reading switch and the license before you rely on it.**",
        "items": [
          "The [privacy policy](https://enviouswispr.com/privacy-policy/) says usage analytics (PostHog) and crash reports (Sentry) are on by default on Mac and Windows; each can be switched off in App Settings under Privacy. The Android app has no in-app switch for its automatic reports.",
          "“Use what’s on screen” is on by default on Mac and Windows: with AI polish on, the app reads the window you are in to spell names and code. Turn it off in Dictation Settings or add apps to “Apps to skip”.",
          "With cloud AI polish, your dictated text, including words matched from the screen, goes to the provider you choose under your own account, never the audio.",
          "Only the app code is open source; the EG-1 models have their own license and may not be redistributed or bundled into other products."
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "What Is EnviousWispr?",
        "content": [
          "**EnviousWispr is a hotkey dictation app: hold the key, speak, and text is pasted at the cursor after filler words, punctuation and numbers are cleaned up.** The Mac app also includes EnviousMeet, a beta meeting recorder with speaker labels and summaries, and a custom dictionary and snippets.",
          "Envious Labs LLC publishes it; the [privacy policy](https://enviouswispr.com/privacy-policy/) gives a postal address in Shelton, Connecticut, and the [terms](https://enviouswispr.com/terms-of-service/) describe a New York limited liability company. An Android app is on Google Play, and its source is in a [separate repository](https://github.com/Envious-Labs-LLC/EnviousWispr-Android), according to the README. A [Windows 11 app](https://enviouswispr.com/windows/) is available too, with its source in a [separate repository](https://github.com/Envious-Labs-LLC/enviouswispr-windows)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Mac: Homebrew or DMG. Windows: the installer from the website. Android: Google Play.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS 14+, Apple Silicon",
            "How to get it": "[Homebrew cask](https://formulae.brew.sh/cask/enviouswispr) or the DMG from the [download page](https://enviouswispr.com/download) or the [releases page](https://github.com/saurabhav88/EnviousWispr/releases)"
          },
          {
            "Option": "Windows 11",
            "How to get it": "[Installer on the Windows page](https://enviouswispr.com/windows/); 64-bit Intel or AMD"
          },
          {
            "Option": "Android 13+",
            "How to get it": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr); 64-bit ARM, 6 GB of memory or more, per the [Android page](https://enviouswispr.com/android/)"
          },
          {
            "Option": "Website",
            "How to get it": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy policy](https://enviouswispr.com/privacy-policy/) and [terms](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr), GPLv3"
          }
        ],
        "note": "On Mac the README lists Microphone and Accessibility permissions, plus Automation for the paste fallback."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "numberedItems": [
          "Mac: run `brew install --cask enviouswispr` or download the DMG and drag the app to Applications.",
          "Windows 11: download the installer from the Windows page. Android: install from Google Play.",
          "On Mac, grant Microphone and Accessibility, then set a keybind.",
          "Download a speech model inside the app; setup needs internet.",
          "Pick AI polish: an on-device model such as EG-1 or Ollama, a cloud provider, or off.",
          "Check App Settings > Privacy and Dictation Settings before dictating anything sensitive."
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "macOS 14 or later on Apple Silicon (M1 or newer); meeting call audio needs 14.2.",
          "Windows 11 on a 64-bit Intel or AMD PC with a microphone; EG-1 polish models take 517 MB to 3.0 GB of disk.",
          "Android 13 or later, 64-bit ARM, 6 GB of memory or more."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features According to the Maker",
        "content": [
          "**Each point comes from the maker’s website and README.**"
        ],
        "items": [
          "**Four on-device speech models.** Parakeet Ultra (25 European languages), Cohere Large and Cohere Small (14 languages) and Whisper Large v3 Turbo (99+ languages), per the website; models are downloaded separately.",
          "**AI polish.** On the device: Apple Intelligence (macOS 26 or later), the maker’s EG-1 models, S1-mini or a local Ollama model. In the cloud: OpenAI, Anthropic Claude, Google Gemini or hosted Ollama, with your own account or key.",
          "**EnviousMeet (beta).** Records calls and in-room meetings without a bot joining, with speaker labels, notes and a local or cloud summary.",
          "**Dictionary, snippets and history.** A self-learning dictionary, saved phrases, and a history from which a dictation can be pasted again.",
          "**Android.** On-device dictation next to the keyboard you already use, with Parakeet Ultra or Cohere Small and the EG-1 Micro polish model, per the Android page."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Write an email by voice.** Hold the key, speak, release; polish removes the ums and fixes punctuation.",
          "**Reuse standard text.** Save a signature as a snippet and call it by a keyword.",
          "**Transcribe a recording.** Drop in audio or video; the Windows app exports SRT or WebVTT subtitles.",
          "**Take meeting notes.** EnviousMeet (beta) records calls without a bot joining; on Mac, 2.6.5 can send the note to Obsidian, Notion or Apple Notes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting AI cleanup before the model is downloaded.** Download the speech and polish models first.",
          "**Assuming “offline” covers cloud polish.** A cloud provider needs a connection and receives your text.",
          "**Leaving defaults on for sensitive work.** Review the usage, crash-report and screen-reading switches.",
          "**Screen spellings not working.** They need AI polish, work in English only, and some apps do not share text; VS Code may need `editor.accessibilitySupport` on."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**According to the maker, audio capture and transcription run on the device and Envious Labs does not receive dictation audio or text.** The [policy](https://enviouswispr.com/privacy-policy/) lists what is sent: usage analytics to PostHog and crash reports to Sentry (on by default on Mac and Windows, each switchable off), model downloads from the maker’s servers, and, only if you choose a cloud polish provider, the text to that provider (with your custom words on Mac and Android).",
          "Feedback is handled separately: before you send a report from the Mac app, the message text may go through the maker’s website to TypeSafe, an AI service provider, to suggest help articles. A local diagnostics diary of recent dictations stays on the Mac regardless of the switches, and the [README](https://github.com/saurabhav88/EnviousWispr#privacy) notes that crash recovery can temporarily keep audio on disk."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements, from its privacy policy updated 31 December 2026."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Cautions",
        "items": [
          "**EG-1 license.** The models are not open source; commercial bundling is not allowed.",
          "**Android reporting.** There is no in-app switch for automatic usage and crash reports.",
          "**Discontinuation.** The terms say the maker may discontinue the app at any time.",
          "**English-only extras.** Matching names and code from the screen works in English."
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
            "App": "[FluidVoice](/power-local-llm/fluidvoice-review)",
            "Platforms": "Mac",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Free Mac dictation app with on-device speech models and optional local text cleanup"
          },
          {
            "App": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Platforms": "Mac",
            "Price / license": "Paid, one-time / GPL-3.0 source",
            "Key difference": "Mac dictation with local models and a one-time price"
          },
          {
            "App": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Freemium / no public source found",
            "Key difference": "Dictation on more platforms, with paid tiers"
          }
        ],
        "note": "Check current license and platforms on each project’s own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is EnviousWispr safe to use for private text?",
            "a": "With on-device speech and polish models, the maker says audio and text stay on your device. Switch off analytics, crash reports and screen reading if you want less shared; Android has no reporting switch."
          },
          {
            "q": "Is EnviousWispr free?",
            "a": "Yes, according to the website: free, with no account and no subscription; the Mac app code is GPLv3. A cloud polish provider you connect bills you under your own account."
          },
          {
            "q": "Can I turn off the usage analytics?",
            "a": "On Mac and Windows, yes: usage metrics and crash reports can each be switched off in App Settings under Privacy. The Android app currently has no in-app switch, per the privacy policy."
          },
          {
            "q": "Does EnviousWispr work offline?",
            "a": "According to the README, dictation and polish run without network calls when you use the local models (EG-1, S1-mini, Apple Intelligence or a local Ollama model); cloud polish needs a connection."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "EnviousWispr is a strong free pick if you want dictation that can run entirely on your own Mac, Windows PC or Android phone, with AI polish included.",
          "Before sensitive work, review the reporting and screen-reading switches, and note that the EG-1 models are not open source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[EnviousWispr website](https://enviouswispr.com/) — features and downloads, read 1 January 2027.",
          "[Windows page and releases — features, requirements, version 1.0.1](https://enviouswispr.com/windows/), 1 January 2027.",
          "[Privacy policy](https://enviouswispr.com/privacy-policy/) — analytics, crash reports, polish providers and company address, read 1 January 2027.",
          "[Terms of service](https://enviouswispr.com/terms-of-service/) — company and discontinuation clause, read 1 January 2027.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — maker’s explanation of local processing, read 1 January 2027.",
          "[GitHub repository and README](https://github.com/saurabhav88/EnviousWispr) — GPLv3 license, install steps and privacy summary, read 1 January 2027.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — terms for the polish models, read 1 January 2027.",
          "[Releases](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FluidVoice Review](/power-local-llm/fluidvoice-review) — a free Mac dictation app.",
          "[VoiceInk Review](/power-local-llm/voiceink-review) — Mac dictation with a one-time price.",
          "[Superwhisper Review](/power-local-llm/superwhisper-review) — dictation on more platforms.",
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "EnviousWispr Review: Free Dictation That Works Offline",
      "description": "EnviousWispr review: free dictation with on-device speech and AI polish for Mac, Windows 11 and Android. Setup, models, privacy settings, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/enviouswispr-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "EnviousWispr"
        },
        {
          "@type": "Thing",
          "name": "Local speech-to-text dictation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/enviouswispr-review"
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
          "name": "EnviousWispr Review",
          "item": "https://www.promptquorum.com/power-local-llm/enviouswispr-review"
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
    "title": "EnviousWispr Review: kostenlos diktieren, auch offline",
    "seoTitle": "EnviousWispr Review: kostenlos diktieren, auch offline",
    "intro": "[EnviousWispr](https://enviouswispr.com/) ist eine kostenlose Diktier-App der Envious Labs LLC für Macs mit Apple Silicon, Windows 11 und Android; der App-Code steht unter GPLv3. Grundlage sind Website, [Repository](https://github.com/saurabhav88/EnviousWispr#readme), Datenschutzerklärung und Bedingungen, gelesen am 1. Januar 2027.",
    "metaDescription": "EnviousWispr Review: kostenlose Diktier-App mit Sprachmodellen auf dem Gerät für Mac, Windows 11 und Android. Einrichtung, Datenschutz, Alternativen.",
    "twitterDescription": "Kostenlos diktieren ohne Konto: Spracherkennung und KI-Glättung können auf Mac, Windows-PC oder Android-Handy laufen, auch offline.",
    "audience": "Nutzer von Mac, Windows und Android, die eine kostenlose, quelloffene Diktier-App wollen, die auf dem eigenen Gerät läuft.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr im check",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr app",
      "enviouswispr mac diktat",
      "enviouswispr android",
      "enviouswispr telemetrie"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**EnviousWispr bietet Diktieren mit KI-Glättung kostenlos, ohne Konto und Abo, und sowohl Spracherkennung als auch Glättung können auf dem eigenen Gerät laufen ([README](https://github.com/saurabhav88/EnviousWispr#readme)).** Es läuft auf Macs mit Apple Silicon, Windows-11-PCs und Android-Handys: Sie sprechen, und der bereinigte Text landet in der gerade genutzten App.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet EnviousWispr mein Diktat an den Hersteller?",
        "answer": "Laut Datenschutzerklärung nein: Envious Labs betreibt keinen Transkriptionsserver, und die automatischen Berichte enthalten weder Audio noch diktierten Text. Nutzungsanalyse und Absturzberichte sind voreingestellt aktiv, und ein gewählter Cloud-Anbieter erhält den Text, nie Audio.",
        "bullets": [
          "Kostenlos; App-Code GPLv3, EG-1-Modelle unter eigener Lizenz.",
          "Mac: macOS 14+ auf Apple Silicon; Windows 11, 64 Bit Intel oder AMD; Android 13+ mit mindestens 6 GB.",
          "Gelesene Versionen: Mac 2.6.5 und Windows 1.0.1."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von EnviousWispr",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist EnviousWispr?",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funktionen laut Hersteller",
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
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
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
            "text": "EnviousWispr ist eine kostenlose Diktier-App der Envious Labs LLC für Mac, Windows und Android, die laut Hersteller auf dem Gerät transkribiert und optional mit KI glättet."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten eine Taste, sprechen, und der bereinigte Text wird am Cursor eingefügt. Sprachmodelle laufen auf Ihrem Gerät; die Aufbereitung kann ebenfalls dort laufen oder als Text an einen gewählten Anbieter gehen."
          }
        ],
        "items": [
          "Aktuelle Versionen: Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) vom 27. Dezember 2026 und Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) vom 31. Dezember 2026.",
          "Lizenz: Der App-Code steht unter [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); die EG-1-Aufbereitungsmodelle haben eine [eigene Lizenz](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt), die das Einbinden in kommerzielle Produkte untersagt.",
          "Unternehmen: Envious Labs LLC, Shelton, Connecticut, USA, laut Datenschutzerklärung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat EnviousWispr nicht selbst getestet. Grundlage sind Website, Repository und Richtlinien des Herstellers; Genauigkeit, Tempo und Benchmarkwerte sind Herstellerangaben."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von EnviousWispr",
        "content": "**Prüfen Sie vor dem Einsatz die Berichtseinstellungen, den Bildschirm-Lese-Schalter und die Lizenz.**",
        "items": [
          "Laut [Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) sind Nutzungsanalyse (PostHog) und Absturzberichte (Sentry) auf Mac und Windows voreingestellt aktiv; beides lässt sich in den App-Einstellungen unter Datenschutz abschalten. Die Android-App hat dafür keinen Schalter.",
          "„Use what’s on screen“ ist auf Mac und Windows voreingestellt aktiv: Mit KI-Glättung liest die App das aktuelle Fenster, um Namen und Code richtig zu schreiben. Abschalten in den Diktiereinstellungen oder Apps unter „Apps to skip“ eintragen.",
          "Bei Cloud-Glättung geht der diktierte Text, samt vom Bildschirm abgeglichener Wörter, an den gewählten Anbieter unter Ihrem Konto, nie das Audio.",
          "Nur der App-Code ist quelloffen; die EG-1-Modelle haben eine eigene Lizenz und dürfen nicht weiterverteilt oder in Produkte eingebaut werden."
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "Was ist EnviousWispr?",
        "content": [
          "**EnviousWispr ist eine Diktier-App mit Tastenkürzel: Taste halten, sprechen, und der Text wird nach Bereinigung von Füllwörtern, Satzzeichen und Zahlen am Cursor eingefügt.** Die Mac-App enthält außerdem EnviousMeet, einen Meeting-Rekorder in der Beta mit Sprecherzuordnung und Zusammenfassungen, sowie ein eigenes Wörterbuch und Textbausteine.",
          "Envious Labs LLC veröffentlicht sie; die [Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) nennt eine Postadresse in Shelton, Connecticut, und die [Nutzungsbedingungen](https://enviouswispr.com/terms-of-service/) beschreiben eine Limited Liability Company aus New York. Laut README gibt es eine Android-App bei Google Play, deren Quellcode in einem [eigenen Repository](https://github.com/Envious-Labs-LLC/EnviousWispr-Android) liegt. Auch eine [App für Windows 11](https://enviouswispr.com/windows/) ist erhältlich, mit Quellcode in einem [eigenen Repository](https://github.com/Envious-Labs-LLC/enviouswispr-windows)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Mac: Homebrew oder DMG. Windows: Installer von der Website. Android: Google Play.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "macOS 14+, Apple Silicon",
            "So erhalten Sie es": "[Homebrew-Cask](https://formulae.brew.sh/cask/enviouswispr) oder das DMG von der [Download-Seite](https://enviouswispr.com/download) oder der [Release-Seite](https://github.com/saurabhav88/EnviousWispr/releases)"
          },
          {
            "Option": "Windows 11",
            "So erhalten Sie es": "[Installer auf der Windows-Seite](https://enviouswispr.com/windows/); 64 Bit, Intel oder AMD"
          },
          {
            "Option": "Android 13+",
            "So erhalten Sie es": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr); 64-Bit-ARM, 6 GB Arbeitsspeicher oder mehr, laut [Android-Seite](https://enviouswispr.com/android/)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) und [Nutzungsbedingungen](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr), GPLv3"
          }
        ],
        "note": "Auf dem Mac nennt die README Mikrofon- und Bedienungshilfen-Rechte, dazu Automation für den Einfüge-Ausweichweg."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "numberedItems": [
          "Mac: `brew install --cask enviouswispr` ausführen oder die DMG laden und die App in Programme ziehen.",
          "Windows 11: Installer von der Windows-Seite laden. Android: über Google Play installieren.",
          "Auf dem Mac Mikrofon und Bedienungshilfen erlauben und eine Taste festlegen.",
          "In der App ein Sprachmodell herunterladen; dafür braucht es Internet.",
          "KI-Glättung wählen: ein Modell auf dem Gerät wie EG-1 oder Ollama, ein Cloud-Anbieter oder aus.",
          "Vor sensiblen Diktaten die Einstellungen unter Datenschutz und Diktat prüfen."
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "macOS 14 oder neuer auf Apple Silicon (ab M1); Anruf-Audio bei Meetings braucht 14.2.",
          "Windows 11 auf einem 64-Bit-PC mit Intel oder AMD und Mikrofon; die EG-1-Modelle belegen 517 MB bis 3,0 GB.",
          "Android 13 oder neuer, 64-Bit-ARM, mindestens 6 GB Speicher."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": [
          "**Alle Angaben stammen von Website und README des Herstellers.**"
        ],
        "items": [
          "**Vier Sprachmodelle auf dem Gerät.** Parakeet Ultra (25 europäische Sprachen), Cohere Large und Cohere Small (14 Sprachen) und Whisper Large v3 Turbo (über 99 Sprachen), laut Website; die Modelle werden separat geladen.",
          "**KI-Aufbereitung.** Auf dem Gerät: Apple Intelligence (ab macOS 26), die EG-1-Modelle des Herstellers, S1-mini oder ein lokales Ollama-Modell. In der Cloud: OpenAI, Anthropic Claude, Google Gemini oder gehostetes Ollama, mit eigenem Konto oder Schlüssel.",
          "**EnviousMeet (Beta).** Nimmt Anrufe und Besprechungen im Raum ohne Bot auf, mit Sprecherzuordnung, Notizen und einer lokalen oder Cloud-Zusammenfassung.",
          "**Wörterbuch, Textbausteine und Verlauf.** Ein lernendes Wörterbuch, gespeicherte Phrasen und ein Verlauf, aus dem sich ein Diktat erneut einfügen lässt.",
          "**Android.** Diktat auf dem Gerät neben der gewohnten Tastatur, mit Parakeet Ultra oder Cohere Small und dem Aufbereitungsmodell EG-1 Micro, laut Android-Seite."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eine E-Mail diktieren.** Taste halten, sprechen, loslassen; die Glättung entfernt Füllwörter und setzt Satzzeichen.",
          "**Standardtexte wiederverwenden.** Eine Signatur als Snippet speichern und per Stichwort abrufen.",
          "**Aufnahme transkribieren.** Audio oder Video hineinziehen; die Windows-App exportiert SRT- oder WebVTT-Untertitel.",
          "**Meetings mitschreiben.** EnviousMeet (Beta) nimmt Anrufe ohne Bot auf; auf dem Mac kann 2.6.5 die Notiz an Obsidian, Notion oder Apple Notizen senden."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**KI-Glättung vor dem Modell-Download erwarten.** Zuerst Sprach- und Glättungsmodell laden.",
          "**„Offline“ auf Cloud-Glättung beziehen.** Ein Cloud-Anbieter braucht Internet und erhält Ihren Text.",
          "**Voreinstellungen bei sensibler Arbeit lassen.** Schalter für Nutzungsdaten, Absturzberichte und Bildschirmlesen prüfen.",
          "**Bildschirm-Schreibweisen greifen nicht.** Sie brauchen KI-Glättung, gibt es nur für Englisch, und manche Apps geben keinen Text frei; VS Code braucht ggf. `editor.accessibilitySupport` auf on."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut Hersteller laufen Audioaufnahme und Transkription auf dem Gerät, und Envious Labs erhält weder Diktat-Audio noch Text.** Die [Erklärung](https://enviouswispr.com/privacy-policy/) listet, was gesendet wird: Nutzungsstatistik an PostHog und Absturzberichte an Sentry (auf Mac und Windows standardmäßig an, jeweils abschaltbar), Modell-Downloads von den Servern des Herstellers und, nur bei Wahl eines Cloud-Anbieters, der Text an diesen Anbieter (auf Mac und Android samt Ihrer Wörter).",
          "Feedback läuft getrennt: Vor dem Senden eines Berichts aus der Mac-App kann der Nachrichtentext über die Website des Herstellers an TypeSafe, einen KI-Dienstleister, gehen, um Hilfeartikel vorzuschlagen. Ein lokales Diagnose-Protokoll der letzten Diktate bleibt unabhängig von den Schaltern auf dem Mac, und laut [README](https://github.com/saurabhav88/EnviousWispr#privacy) kann die Absturzwiederherstellung Audio vorübergehend auf der Platte behalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers aus seiner am 31. Dezember 2026 aktualisierten Datenschutzerklärung."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und Hinweise",
        "items": [
          "**EG-1-Lizenz.** Die Modelle sind nicht quelloffen; kommerzielles Bündeln ist nicht erlaubt.",
          "**Berichte unter Android.** Für Nutzungs- und Absturzberichte gibt es keinen Schalter in der App.",
          "**Einstellung.** Laut Bedingungen kann der Hersteller die App jederzeit einstellen.",
          "**Nur auf Englisch.** Der Abgleich von Namen und Code mit dem Bildschirm funktioniert nur für Englisch."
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
            "App": "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Kostenlose Diktier-App für den Mac mit Sprachmodellen auf dem Gerät und optionaler lokaler Textbereinigung"
          },
          {
            "App": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Bezahlt, einmalig / GPL-3.0-Quellcode",
            "Hauptunterschied": "Mac-Diktat mit lokalen Modellen und Einmalpreis"
          },
          {
            "App": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Freemium / kein öffentlicher Quellcode gefunden",
            "Hauptunterschied": "Diktat auf mehr Plattformen, mit Bezahlstufen"
          }
        ],
        "note": "Lizenz und Plattformen auf der jeweiligen Projektseite prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist EnviousWispr für vertrauliche Texte sicher?",
            "a": "Mit Modellen auf dem Gerät bleiben Audio und Text laut Hersteller dort. Wer weniger teilen will, schaltet Analyse, Absturzberichte und Bildschirmlesen ab; Android hat keinen Berichtsschalter."
          },
          {
            "q": "Ist EnviousWispr kostenlos?",
            "a": "Ja, laut Website: kostenlos, ohne Account und ohne Abo; der Code der Mac-App steht unter GPLv3. Ein Cloud-Anbieter für die Aufbereitung rechnet unter Ihrem eigenen Konto ab."
          },
          {
            "q": "Kann ich die Nutzungsstatistik abschalten?",
            "a": "Auf Mac und Windows ja: Nutzungsdaten und Absturzberichte lassen sich in den App-Einstellungen unter Datenschutz einzeln abschalten. Die Android-App hat laut Datenschutzerklärung derzeit keinen Schalter."
          },
          {
            "q": "Funktioniert EnviousWispr offline?",
            "a": "Laut README laufen Diktat und Aufbereitung ohne Netzwerkzugriffe, wenn Sie die lokalen Modelle nutzen (EG-1, S1-mini, Apple Intelligence oder ein lokales Ollama-Modell); die Cloud-Aufbereitung braucht eine Verbindung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "EnviousWispr ist eine starke kostenlose Wahl, wenn Diktieren samt KI-Glättung vollständig auf dem eigenen Mac, Windows-PC oder Android-Handy laufen soll.",
          "Vor sensibler Arbeit die Schalter für Berichte und Bildschirmlesen prüfen; die EG-1-Modelle sind nicht quelloffen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[EnviousWispr-Website](https://enviouswispr.com/) — Funktionen und Downloads, gelesen am 1. Januar 2027.",
          "[Windows-Seite — Funktionen, Anforderungen, Version 1.0.1](https://enviouswispr.com/windows/), 1. Januar 2027.",
          "[Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) — Statistik, Absturzberichte, Aufbereitungs-Anbieter und Firmenadresse, gelesen am 1. Januar 2027.",
          "[Nutzungsbedingungen](https://enviouswispr.com/terms-of-service/) — Unternehmen und Einstellungsklausel, gelesen am 1. Januar 2027.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — Erklärung des Herstellers zur lokalen Verarbeitung, gelesen am 1. Januar 2027.",
          "[GitHub-Repository und README](https://github.com/saurabhav88/EnviousWispr) — GPLv3-Lizenz, Installation und Datenschutz-Überblick, gelesen am 1. Januar 2027.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — Bedingungen für die Aufbereitungsmodelle, gelesen am 1. Januar 2027.",
          "[Releases](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[FluidVoice Review](/de/power-local-llm/fluidvoice-review) — eine kostenlose Diktier-App für den Mac.",
          "[VoiceInk Review](/de/power-local-llm/voiceink-review) — Mac-Diktat mit Einmalpreis.",
          "[Superwhisper Review](/de/power-local-llm/superwhisper-review) — Diktat auf mehr Plattformen.",
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprachwerkzeuge nebeneinander.",
          "[Software-Verzeichnis für lokale LLMs](/de/directory)"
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
    "title": "EnviousWispr Review : dictée gratuite, même hors ligne",
    "seoTitle": "EnviousWispr Review : dictée gratuite, même hors ligne",
    "intro": "[EnviousWispr](https://enviouswispr.com/) est une application de dictée gratuite d’Envious Labs LLC pour Mac Apple Silicon, Windows 11 et Android ; le code est sous GPLv3. Cet avis repose sur le site, le [dépôt](https://github.com/saurabhav88/EnviousWispr#readme), la politique de confidentialité et les conditions, lus le 1er janvier 2027.",
    "metaDescription": "EnviousWispr : dictée gratuite avec modèles sur l’appareil pour Mac, Windows 11 et Android. Installation, réglages de confidentialité, alternatives.",
    "twitterDescription": "Dictée gratuite sans compte : reconnaissance et polissage IA peuvent tourner sur votre Mac, PC Windows ou téléphone Android, même hors ligne.",
    "audience": "Utilisateurs de Mac, Windows et Android qui veulent une dictée gratuite et open source pouvant tourner sur leur appareil.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr avis",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr avis",
      "enviouswispr dictée mac",
      "enviouswispr android",
      "enviouswispr télémétrie"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**EnviousWispr offre gratuitement, sans compte ni abonnement, la dictée avec nettoyage par IA, et la reconnaissance comme le polissage peuvent tourner sur votre appareil ([README](https://github.com/saurabhav88/EnviousWispr#readme)).** Il fonctionne sur Mac Apple Silicon, PC Windows 11 et téléphones Android : vous parlez, le texte nettoyé arrive dans l’application en cours.",
    "quickAnswerTop": {
      "fr": {
        "question": "EnviousWispr envoie-t-il ma dictée à l’éditeur ?",
        "answer": "Selon la politique de confidentialité, non : Envious Labs n’exploite aucun serveur de transcription et les rapports automatiques excluent audio et texte dicté. Statistiques d’usage et rapports de plantage sont activés par défaut, et un fournisseur cloud choisi reçoit le texte, jamais l’audio.",
        "bullets": [
          "Gratuit ; code sous GPLv3, modèles EG-1 sous licence distincte.",
          "Mac : macOS 14+ sur Apple Silicon ; Windows 11 64 bits Intel ou AMD ; Android 13+ avec 6 Go ou plus.",
          "Versions consultées : Mac 2.6.5 et Windows 1.0.1."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer EnviousWispr",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que EnviousWispr ?",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Étapes d’installation",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Fonctions selon l’éditeur",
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
        "label": "Flux de données et autorisations",
        "anchor": "privacy"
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
            "text": "EnviousWispr est une dictée gratuite d’Envious Labs LLC pour Mac, Windows et Android qui, selon l’éditeur, transcrit sur l’appareil et propose un polissage IA facultatif."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, vous parlez, et le texte nettoyé est collé au curseur. Les modèles vocaux tournent sur votre appareil ; le polissage peut aussi y tourner, ou partir sous forme de texte vers un fournisseur de votre choix."
          }
        ],
        "items": [
          "Dernières versions : Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) du 27 décembre 2026 et Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) du 31 décembre 2026.",
          "Licence : le code de l’appli est sous [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE) ; les modèles de polissage EG-1 relèvent d’une [licence propre](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) qui interdit de les intégrer à des produits commerciaux.",
          "Entreprise : Envious Labs LLC, Shelton, Connecticut, États-Unis, selon sa politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé EnviousWispr en pratique. Cet avis s’appuie sur le site, le dépôt et les politiques de l’éditeur ; précision, vitesse et benchmarks sont ses chiffres."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer EnviousWispr",
        "content": "**Avant de vous y fier, vérifiez les réglages de rapports, la lecture d’écran et la licence.**",
        "items": [
          "Selon la [politique de confidentialité](https://enviouswispr.com/privacy-policy/), statistiques d’usage (PostHog) et rapports de plantage (Sentry) sont activés par défaut sur Mac et Windows ; chacun se coupe dans les réglages, rubrique Confidentialité. L’app Android n’a pas d’interrupteur.",
          "« Use what’s on screen » est activé par défaut sur Mac et Windows : avec le polissage IA, l’app lit la fenêtre en cours pour écrire noms et code. Désactivez-le dans les réglages de dictée ou ajoutez des apps à « Apps to skip ».",
          "Avec le polissage cloud, le texte dicté, y compris les mots repérés à l’écran, part chez le fournisseur choisi sous votre compte, jamais l’audio.",
          "Seul le code de l’app est open source ; les modèles EG-1 ont leur propre licence et ne peuvent être redistribués ni intégrés à d’autres produits."
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "Qu’est-ce que EnviousWispr ?",
        "content": [
          "**EnviousWispr est une appli de dictée à raccourci : maintenez la touche, parlez, et le texte est collé au curseur après nettoyage des mots de remplissage, de la ponctuation et des nombres.** L’appli Mac inclut aussi EnviousMeet, un enregistreur de réunions en bêta avec étiquettes d’intervenants et résumés, ainsi qu’un dictionnaire et des extraits de texte.",
          "Envious Labs LLC la publie ; la [politique de confidentialité](https://enviouswispr.com/privacy-policy/) donne une adresse postale à Shelton, dans le Connecticut, et les [conditions](https://enviouswispr.com/terms-of-service/) décrivent une société à responsabilité limitée de New York. Selon le README, une appli Android est disponible sur Google Play et son code source se trouve dans un [dépôt séparé](https://github.com/Envious-Labs-LLC/EnviousWispr-Android). Une [application Windows 11](https://enviouswispr.com/windows/) existe aussi, avec son code dans un [dépôt séparé](https://github.com/Envious-Labs-LLC/enviouswispr-windows)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Mac : Homebrew ou DMG. Windows : l’installateur du site. Android : Google Play.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS 14+, Apple Silicon",
            "Comment l’obtenir": "[Cask Homebrew](https://formulae.brew.sh/cask/enviouswispr) ou le DMG depuis la [page de téléchargement](https://enviouswispr.com/download) ou la [page des versions](https://github.com/saurabhav88/EnviousWispr/releases)"
          },
          {
            "Option": "Windows 11",
            "Comment l’obtenir": "[Installateur sur la page Windows](https://enviouswispr.com/windows/) ; 64 bits Intel ou AMD"
          },
          {
            "Option": "Android 13+",
            "Comment l’obtenir": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr) ; ARM 64 bits, 6 Go de mémoire ou plus, selon la [page Android](https://enviouswispr.com/android/)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité](https://enviouswispr.com/privacy-policy/) et [conditions](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr), GPLv3"
          }
        ],
        "note": "Sur Mac, le README cite les autorisations Micro et Accessibilité, plus Automatisation pour le collage de secours."
      },
      "setup": {
        "id": "setup",
        "title": "Étapes d’installation",
        "numberedItems": [
          "Mac : lancez `brew install --cask enviouswispr` ou téléchargez le DMG et glissez l’app dans Applications.",
          "Windows 11 : installateur depuis la page Windows. Android : Google Play.",
          "Sur Mac, autorisez Micro et Accessibilité puis choisissez un raccourci.",
          "Téléchargez un modèle vocal dans l’app ; Internet est nécessaire.",
          "Choisissez le polissage : modèle local comme EG-1 ou Ollama, fournisseur cloud ou aucun.",
          "Avant toute dictée sensible, vérifiez les réglages Confidentialité et Dictée."
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "macOS 14 ou plus sur Apple Silicon (M1 ou plus) ; l’audio d’appel demande 14.2.",
          "Windows 11 sur PC 64 bits Intel ou AMD avec micro ; les modèles EG-1 occupent de 517 Mo à 3,0 Go.",
          "Android 13 ou plus, ARM 64 bits, 6 Go de mémoire ou plus."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon l’éditeur",
        "content": [
          "**Chaque point vient du site et du README de l’éditeur.**"
        ],
        "items": [
          "**Quatre modèles vocaux sur l’appareil.** Parakeet Ultra (25 langues européennes), Cohere Large et Cohere Small (14 langues) et Whisper Large v3 Turbo (plus de 99 langues), selon le site ; les modèles se téléchargent séparément.",
          "**Polissage par IA.** Sur l’appareil : Apple Intelligence (macOS 26 ou ultérieur), les modèles EG-1 de l’éditeur, S1-mini ou un modèle Ollama local. Dans le cloud : OpenAI, Anthropic Claude, Google Gemini ou Ollama hébergé, avec votre compte ou votre clé.",
          "**EnviousMeet (bêta).** Enregistre appels et réunions en salle sans qu’un bot rejoigne, avec étiquettes d’intervenants, notes et résumé local ou cloud.",
          "**Dictionnaire, extraits et historique.** Un dictionnaire auto-apprenant, des phrases enregistrées et un historique d’où recoller une dictée.",
          "**Android.** Dictée sur l’appareil à côté du clavier habituel, avec Parakeet Ultra ou Cohere Small et le modèle de polissage EG-1 Micro, selon la page Android."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Rédiger un e-mail à la voix.** Maintenez la touche, parlez, relâchez ; le polissage retire les hésitations et ponctue.",
          "**Réutiliser un texte type.** Enregistrez une signature en extrait et appelez-la par un mot-clé.",
          "**Transcrire un enregistrement.** Déposez un audio ou une vidéo ; l’app Windows exporte des sous-titres SRT ou WebVTT.",
          "**Noter une réunion.** EnviousMeet (bêta) enregistre sans robot ; sur Mac, la 2.6.5 peut envoyer la note vers Obsidian, Notion ou Apple Notes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Attendre le nettoyage IA avant le téléchargement.** Téléchargez d’abord les modèles de voix et de polissage.",
          "**Croire que « hors ligne » couvre le cloud.** Un fournisseur cloud exige une connexion et reçoit votre texte.",
          "**Garder les réglages par défaut pour du sensible.** Vérifiez statistiques, rapports de plantage et lecture d’écran.",
          "**Les orthographes à l’écran ne prennent pas.** Il faut le polissage IA, en anglais seulement, et certaines apps ne partagent pas leur texte ; VS Code peut exiger `editor.accessibilitySupport` sur on."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Selon l’éditeur, la capture audio et la transcription tournent sur l’appareil, et Envious Labs ne reçoit ni l’audio ni le texte dictés.** La [politique](https://enviouswispr.com/privacy-policy/) liste ce qui est envoyé : statistiques d’usage à PostHog et rapports de plantage à Sentry (actifs par défaut sur Mac et Windows, désactivables séparément), téléchargements de modèles depuis les serveurs de l’éditeur et, seulement si vous choisissez un fournisseur cloud, le texte vers ce fournisseur (avec vos mots personnalisés sur Mac et Android).",
          "Les retours sont traités à part : avant l’envoi d’un rapport depuis l’appli Mac, le texte du message peut passer par le site de l’éditeur vers TypeSafe, un prestataire d’IA, pour suggérer des articles d’aide. Un journal de diagnostic local des dernières dictées reste sur le Mac quels que soient les interrupteurs, et le [README](https://github.com/saurabhav88/EnviousWispr#privacy) note que la reprise après plantage peut garder temporairement de l’audio sur le disque."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur, dans sa politique mise à jour le 31 décembre 2026."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et précautions",
        "items": [
          "**Licence EG-1.** Les modèles ne sont pas open source ; leur intégration commerciale est interdite.",
          "**Rapports sur Android.** Aucun interrupteur dans l’app pour les statistiques et rapports de plantage.",
          "**Arrêt possible.** Les conditions permettent à l’éditeur d’arrêter l’app à tout moment.",
          "**Extras en anglais seulement.** La reprise des noms et du code à l’écran fonctionne en anglais."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Appli": "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Appli de dictée gratuite pour Mac avec modèles vocaux sur l’appareil et nettoyage de texte local optionnel"
          },
          {
            "Appli": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Payant, achat unique / source GPL-3.0",
            "Différence principale": "Dictée Mac avec modèles locaux et prix unique"
          },
          {
            "Appli": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Freemium / aucun code source public trouvé",
            "Différence principale": "Dictée sur plus de plateformes, avec offres payantes"
          }
        ],
        "note": "Vérifiez licence et plateformes sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "EnviousWispr est-il sûr pour des textes privés ?",
            "a": "Avec les modèles sur l’appareil, l’éditeur indique qu’audio et texte y restent. Pour partager moins, coupez statistiques, rapports de plantage et lecture d’écran ; Android n’a pas d’interrupteur pour les rapports."
          },
          {
            "q": "EnviousWispr est-il gratuit ?",
            "a": "Oui, selon le site : gratuit, sans compte ni abonnement ; le code de l’appli Mac est sous GPLv3. Un fournisseur cloud de polissage que vous connectez vous facture sur votre propre compte."
          },
          {
            "q": "Puis-je désactiver les statistiques d’usage ?",
            "a": "Sur Mac et Windows, oui : statistiques et rapports de plantage se coupent séparément dans les réglages, rubrique Confidentialité. L’app Android n’a pas d’interrupteur, selon la politique."
          },
          {
            "q": "EnviousWispr fonctionne-t-il hors ligne ?",
            "a": "Selon le README, la dictée et le polissage tournent sans appel réseau avec les modèles locaux (EG-1, S1-mini, Apple Intelligence ou un modèle Ollama local) ; le polissage cloud exige une connexion."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "EnviousWispr est un très bon choix gratuit si vous voulez une dictée avec polissage IA pouvant tourner entièrement sur votre Mac, PC Windows ou téléphone Android.",
          "Avant un travail sensible, vérifiez les réglages de rapports et de lecture d’écran ; les modèles EG-1 ne sont pas open source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’EnviousWispr](https://enviouswispr.com/) — fonctions et téléchargements, lu le 1er janvier 2027.",
          "[Page Windows — fonctions, configuration, version 1.0.1](https://enviouswispr.com/windows/), 1er janvier 2027.",
          "[Politique de confidentialité](https://enviouswispr.com/privacy-policy/) — statistiques, rapports de plantage, fournisseurs de polissage et adresse de l’entreprise, lu le 1er janvier 2027.",
          "[Conditions d’utilisation](https://enviouswispr.com/terms-of-service/) — entreprise et clause d’arrêt, lu le 1er janvier 2027.",
          "[Why Offline ?](https://enviouswispr.com/why-offline/) — explication de l’éditeur sur le traitement local, lu le 1er janvier 2027.",
          "[Dépôt GitHub et README](https://github.com/saurabhav88/EnviousWispr) — licence GPLv3, installation et résumé de confidentialité, lu le 1er janvier 2027.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — conditions des modèles de polissage, lu le 1er janvier 2027.",
          "[Versions publiées](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[FluidVoice Review](/fr/power-local-llm/fluidvoice-review) — une appli de dictée gratuite pour Mac.",
          "[VoiceInk Review](/fr/power-local-llm/voiceink-review) — dictée Mac à prix unique.",
          "[Superwhisper Review](/fr/power-local-llm/superwhisper-review) — dictée sur plus de plateformes.",
          "[LLM locaux pour la voix et l’audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Répertoire de logiciels LLM locaux](/fr/directory)"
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
    "title": "EnviousWispr Review: dictado gratis que va sin conexión",
    "seoTitle": "EnviousWispr Review: dictado gratis que va sin conexión",
    "intro": "[EnviousWispr](https://enviouswispr.com/) es una app de dictado gratuita de Envious Labs LLC para Mac con Apple Silicon, Windows 11 y Android; el código es GPLv3. Esta reseña se basa en la web, el [repositorio](https://github.com/saurabhav88/EnviousWispr#readme), la política de privacidad y las condiciones, leídos el 1 de enero de 2027.",
    "metaDescription": "EnviousWispr: dictado gratis con modelos en el dispositivo para Mac, Windows 11 y Android. Instalación, ajustes de privacidad y alternativas.",
    "twitterDescription": "Dictado gratis sin cuenta: el reconocimiento y el pulido con IA pueden ejecutarse en tu Mac, PC Windows o móvil Android, incluso sin conexión.",
    "audience": "Usuarios de Mac, Windows y Android que quieren dictado gratuito y de código abierto que funcione en su propio dispositivo.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr opiniones",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr opiniones",
      "enviouswispr dictado mac",
      "enviouswispr android",
      "enviouswispr telemetría"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**EnviousWispr ofrece gratis, sin cuenta ni suscripción, dictado con limpieza por IA, y tanto el reconocimiento como el pulido pueden ejecutarse en tu dispositivo ([README](https://github.com/saurabhav88/EnviousWispr#readme)).** Funciona en Mac con Apple Silicon, PC con Windows 11 y móviles Android: hablas y el texto limpio aparece en la app que usas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿EnviousWispr envía mi dictado al desarrollador?",
        "answer": "Según la política de privacidad, no: Envious Labs no tiene servidor de transcripción y los informes automáticos excluyen audio y texto dictado. La analítica de uso y los informes de fallos vienen activados, y un proveedor en la nube que elijas recibe el texto, nunca el audio.",
        "bullets": [
          "Gratis; código GPLv3 y modelos EG-1 con licencia propia.",
          "Mac: macOS 14+ en Apple Silicon; Windows 11 de 64 bits Intel o AMD; Android 13+ con 6 GB o más.",
          "Versiones leídas: Mac 2.6.5 y Windows 1.0.1."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar EnviousWispr",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es EnviousWispr?",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Pasos de instalación",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funciones según el desarrollador",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y permisos",
        "anchor": "privacy"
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
            "text": "EnviousWispr es una app de dictado gratuita de Envious Labs LLC para Mac, Windows y Android que, según el fabricante, transcribe en el dispositivo y ofrece pulido opcional con IA."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes un atajo, hablas y el texto limpio se pega en el cursor. Los modelos de voz se ejecutan en tu dispositivo; el pulido también puede hacerlo, o enviarse como texto a un proveedor que elijas."
          }
        ],
        "items": [
          "Últimas versiones: Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) del 27 de diciembre de 2026 y Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) del 31 de diciembre de 2026.",
          "Licencia: el código de la app es [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); los modelos de pulido EG-1 tienen una [licencia propia](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) que prohíbe integrarlos en productos comerciales.",
          "Empresa: Envious Labs LLC, Shelton, Connecticut, Estados Unidos, según su política de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado EnviousWispr en la práctica. Esta reseña se basa en la web, el repositorio y las políticas del fabricante; precisión, velocidad y benchmarks son cifras suyas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar EnviousWispr",
        "content": "**Antes de confiar en ella, revisa los informes, la lectura de pantalla y la licencia.**",
        "items": [
          "Según la [política de privacidad](https://enviouswispr.com/privacy-policy/), la analítica (PostHog) y los informes de fallos (Sentry) vienen activados en Mac y Windows; cada uno se apaga en Ajustes, apartado Privacidad. La app de Android no tiene interruptor.",
          "«Use what’s on screen» viene activado en Mac y Windows: con el pulido IA, la app lee la ventana actual para escribir bien nombres y código. Apágalo en los ajustes de dictado o añade apps a «Apps to skip».",
          "Con pulido en la nube, el texto dictado, incluidas las palabras tomadas de la pantalla, va al proveedor elegido con tu cuenta, nunca el audio.",
          "Solo el código de la app es abierto; los modelos EG-1 tienen licencia propia y no pueden redistribuirse ni integrarse en otros productos."
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "¿Qué es EnviousWispr?",
        "content": [
          "**EnviousWispr es una app de dictado con atajo: mantén la tecla, habla y el texto se pega en el cursor tras limpiar muletillas, puntuación y números.** La app de Mac incluye además EnviousMeet, un grabador de reuniones en beta con etiquetas de hablantes y resúmenes, y un diccionario propio y fragmentos de texto.",
          "La publica Envious Labs LLC; la [política de privacidad](https://enviouswispr.com/privacy-policy/) da una dirección postal en Shelton, Connecticut, y los [términos](https://enviouswispr.com/terms-of-service/) describen una sociedad de responsabilidad limitada de Nueva York. Según el README, hay una app de Android en Google Play y su código está en un [repositorio aparte](https://github.com/Envious-Labs-LLC/EnviousWispr-Android). También hay una [app para Windows 11](https://enviouswispr.com/windows/), con el código en un [repositorio aparte](https://github.com/Envious-Labs-LLC/enviouswispr-windows)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Mac: Homebrew o DMG. Windows: el instalador de la web. Android: Google Play.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS 14+, Apple Silicon",
            "Cómo conseguirlo": "[Cask de Homebrew](https://formulae.brew.sh/cask/enviouswispr) o el DMG desde la [página de descarga](https://enviouswispr.com/download) o la [página de versiones](https://github.com/saurabhav88/EnviousWispr/releases)"
          },
          {
            "Opción": "Windows 11",
            "Cómo conseguirlo": "[Instalador en la página de Windows](https://enviouswispr.com/windows/); 64 bits Intel o AMD"
          },
          {
            "Opción": "Android 13+",
            "Cómo conseguirlo": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr); ARM de 64 bits, 6 GB de memoria o más, según la [página de Android](https://enviouswispr.com/android/)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Política de privacidad](https://enviouswispr.com/privacy-policy/) y [términos](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr), GPLv3"
          }
        ],
        "note": "En Mac, el README pide permisos de Micrófono y Accesibilidad, más Automatización para el pegado alternativo."
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "numberedItems": [
          "Mac: ejecuta `brew install --cask enviouswispr` o descarga el DMG y arrastra la app a Aplicaciones.",
          "Windows 11: instalador desde la página de Windows. Android: Google Play.",
          "En Mac, concede Micrófono y Accesibilidad y define un atajo.",
          "Descarga un modelo de voz en la app; hace falta Internet.",
          "Elige el pulido: modelo local como EG-1 u Ollama, proveedor en la nube o ninguno.",
          "Antes de dictar algo sensible, revisa los ajustes de Privacidad y de Dictado."
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "macOS 14 o superior en Apple Silicon (M1 o posterior); el audio de llamadas pide 14.2.",
          "Windows 11 en PC de 64 bits Intel o AMD con micrófono; los modelos EG-1 ocupan de 517 MB a 3,0 GB.",
          "Android 13 o superior, ARM de 64 bits, 6 GB de memoria o más."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el desarrollador",
        "content": [
          "**Cada punto procede de la web y el README del fabricante.**"
        ],
        "items": [
          "**Cuatro modelos de voz en el dispositivo.** Parakeet Ultra (25 idiomas europeos), Cohere Large y Cohere Small (14 idiomas) y Whisper Large v3 Turbo (más de 99 idiomas), según el sitio; los modelos se descargan aparte.",
          "**Pulido con IA.** En el dispositivo: Apple Intelligence (macOS 26 o posterior), los modelos EG-1 del desarrollador, S1-mini o un modelo local de Ollama. En la nube: OpenAI, Anthropic Claude, Google Gemini u Ollama alojado, con tu cuenta o clave.",
          "**EnviousMeet (beta).** Graba llamadas y reuniones presenciales sin que se una un bot, con etiquetas de hablantes, notas y un resumen local o en la nube.",
          "**Diccionario, fragmentos e historial.** Un diccionario que aprende, frases guardadas y un historial desde el que volver a pegar un dictado.",
          "**Android.** Dictado en el dispositivo junto al teclado habitual, con Parakeet Ultra o Cohere Small y el modelo de pulido EG-1 Micro, según la página de Android."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Escribir un correo por voz.** Mantén la tecla, habla y suelta; el pulido quita muletillas y puntúa.",
          "**Reutilizar texto fijo.** Guarda una firma como fragmento y llámala con una palabra clave.",
          "**Transcribir una grabación.** Arrastra audio o vídeo; la app de Windows exporta subtítulos SRT o WebVTT.",
          "**Tomar notas de reuniones.** EnviousMeet (beta) graba llamadas sin bot; en Mac, la 2.6.5 puede enviar la nota a Obsidian, Notion o Apple Notes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Esperar limpieza con IA antes de descargar.** Baja primero los modelos de voz y pulido.",
          "**Creer que «sin conexión» cubre la nube.** Un proveedor en la nube necesita red y recibe tu texto.",
          "**Dejar los ajustes por defecto en trabajo sensible.** Revisa analítica, informes de fallos y lectura de pantalla.",
          "**La ortografía de pantalla no funciona.** Necesita pulido IA, solo en inglés, y algunas apps no comparten texto; VS Code puede requerir `editor.accessibilitySupport` en on."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**Según el desarrollador, la captura de audio y la transcripción se ejecutan en el dispositivo, y Envious Labs no recibe el audio ni el texto dictados.** La [política](https://enviouswispr.com/privacy-policy/) enumera lo que se envía: métricas de uso a PostHog e informes de fallos a Sentry (activados por defecto en Mac y Windows, cada uno desactivable), descargas de modelos desde los servidores del desarrollador y, solo si eliges un proveedor de nube, el texto a ese proveedor (con tus palabras personalizadas en Mac y Android).",
          "Los comentarios se tratan aparte: antes de enviar un informe desde la app de Mac, el texto del mensaje puede pasar por el sitio del desarrollador a TypeSafe, un proveedor de IA, para sugerir artículos de ayuda. Un registro de diagnóstico local de los últimos dictados se queda en el Mac independientemente de los interruptores, y el [README](https://github.com/saurabhav88/EnviousWispr#privacy) señala que la recuperación tras un fallo puede conservar audio temporalmente en el disco."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante, de su política actualizada el 31 de diciembre de 2026."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y precauciones",
        "items": [
          "**Licencia EG-1.** Los modelos no son de código abierto; no se permite integrarlos en productos comerciales.",
          "**Informes en Android.** La app no tiene interruptor para los informes de uso y fallos.",
          "**Retirada.** Las condiciones dicen que el fabricante puede retirar la app en cualquier momento.",
          "**Extras solo en inglés.** Tomar nombres y código de la pantalla funciona en inglés."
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
            "App": "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "App de dictado gratuita para Mac con modelos de voz en el dispositivo y limpieza de texto local opcional"
          },
          {
            "App": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "De pago, único / código GPL-3.0",
            "Diferencia clave": "Dictado en Mac con modelos locales y precio único"
          },
          {
            "App": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Freemium / sin código público hallado",
            "Diferencia clave": "Dictado en más plataformas, con niveles de pago"
          }
        ],
        "note": "Comprueba licencia y plataformas en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro usar EnviousWispr con textos privados?",
            "a": "Con modelos en el dispositivo, el fabricante dice que audio y texto se quedan ahí. Para compartir menos, apaga analítica, informes de fallos y lectura de pantalla; Android no tiene interruptor de informes."
          },
          {
            "q": "¿EnviousWispr es gratis?",
            "a": "Sí, según el sitio: gratis, sin cuenta ni suscripción; el código de la app de Mac es GPLv3. Un proveedor de nube para el pulido que conectes te factura con tu propia cuenta."
          },
          {
            "q": "¿Puedo desactivar las métricas de uso?",
            "a": "En Mac y Windows sí: las métricas y los informes de fallos se apagan por separado en Ajustes, apartado Privacidad. La app de Android no tiene interruptor, según la política."
          },
          {
            "q": "¿EnviousWispr funciona sin conexión?",
            "a": "Según el README, el dictado y el pulido se ejecutan sin llamadas de red con los modelos locales (EG-1, S1-mini, Apple Intelligence o un modelo local de Ollama); el pulido en la nube necesita conexión."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "EnviousWispr es una gran opción gratuita si quieres dictado con pulido IA que pueda funcionar por completo en tu Mac, PC Windows o móvil Android.",
          "Antes de trabajo sensible, revisa los informes y la lectura de pantalla; los modelos EG-1 no son de código abierto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de EnviousWispr](https://enviouswispr.com/) — funciones y descargas, leído el 1 de enero de 2027.",
          "[Página de Windows — funciones, requisitos, versión 1.0.1](https://enviouswispr.com/windows/), 1 de enero de 2027.",
          "[Política de privacidad](https://enviouswispr.com/privacy-policy/) — métricas, informes de fallos, proveedores de pulido y dirección de la empresa, leído el 1 de enero de 2027.",
          "[Términos de servicio](https://enviouswispr.com/terms-of-service/) — empresa y cláusula de discontinuación, leído el 1 de enero de 2027.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — explicación del desarrollador sobre el procesamiento local, leído el 1 de enero de 2027.",
          "[Repositorio de GitHub y README](https://github.com/saurabhav88/EnviousWispr) — licencia GPLv3, instalación y resumen de privacidad, leído el 1 de enero de 2027.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — condiciones de los modelos de pulido, leído el 1 de enero de 2027.",
          "[Versiones](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[FluidVoice Review](/es/power-local-llm/fluidvoice-review) — una app de dictado gratuita para Mac.",
          "[VoiceInk Review](/es/power-local-llm/voiceink-review) — dictado en Mac con precio único.",
          "[Superwhisper Review](/es/power-local-llm/superwhisper-review) — dictado en más plataformas.",
          "[LLM locales de voz y audio comparados](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de software de LLM locales](/es/directory)"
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
    "title": "EnviousWispr Review: ditado grátis que funciona offline",
    "seoTitle": "EnviousWispr Review: ditado grátis que funciona offline",
    "intro": "O [EnviousWispr](https://enviouswispr.com/) é um app de ditado gratuito da Envious Labs LLC para Macs com Apple Silicon, Windows 11 e Android; o código é GPLv3. Esta análise se baseia no site, no [repositório](https://github.com/saurabhav88/EnviousWispr#readme), na política de privacidade e nos termos, lidos em 1º de janeiro de 2027.",
    "metaDescription": "EnviousWispr: ditado grátis com modelos no dispositivo para Mac, Windows 11 e Android. Instalação, ajustes de privacidade e as alternativas.",
    "twitterDescription": "Ditado grátis sem conta: o reconhecimento e o polimento com IA podem rodar no seu Mac, PC Windows ou celular Android, mesmo offline.",
    "audience": "Usuários de Mac, Windows e Android que querem ditado grátis e de código aberto rodando no próprio aparelho.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr análise",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr análise",
      "enviouswispr ditado mac",
      "enviouswispr android",
      "enviouswispr telemetria"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**O EnviousWispr oferece de graça, sem conta nem assinatura, ditado com limpeza por IA, e tanto o reconhecimento quanto o polimento podem rodar no seu aparelho ([README](https://github.com/saurabhav88/EnviousWispr#readme)).** Funciona em Macs com Apple Silicon, PCs com Windows 11 e celulares Android: você fala e o texto limpo aparece no app em uso.",
    "quickAnswerTop": {
      "pt": {
        "question": "O EnviousWispr envia meu ditado ao desenvolvedor?",
        "answer": "Segundo a política de privacidade, não: a Envious Labs não mantém servidor de transcrição e os relatórios automáticos excluem áudio e texto ditado. A análise de uso e os relatórios de falha vêm ativados, e um provedor na nuvem escolhido recebe o texto, nunca o áudio.",
        "bullets": [
          "Grátis; código GPLv3 e modelos EG-1 com licença própria.",
          "Mac: macOS 14+ em Apple Silicon; Windows 11 de 64 bits Intel ou AMD; Android 13+ com 6 GB ou mais.",
          "Versões lidas: Mac 2.6.5 e Windows 1.0.1."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o EnviousWispr",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o EnviousWispr?",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Passos de configuração",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Recursos segundo o desenvolvedor",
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
        "label": "Fluxo de dados e permissões",
        "anchor": "privacy"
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
        "label": "Veredito",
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
            "text": "O EnviousWispr é um app de ditado gratuito da Envious Labs LLC para Mac, Windows e Android que, segundo o fabricante, transcreve no aparelho e oferece polimento opcional com IA."
          },
          {
            "type": "plain-terms",
            "text": "Você segura um atalho, fala, e o texto limpo é colado no cursor. Os modelos de voz rodam no seu aparelho; o polimento também pode rodar lá, ou ser enviado como texto a um provedor que você escolher."
          }
        ],
        "items": [
          "Versões mais recentes: Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) de 27 de dezembro de 2026 e Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) de 31 de dezembro de 2026.",
          "Licença: o código do app é [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); os modelos de polimento EG-1 têm uma [licença própria](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) que proíbe incorporá-los a produtos comerciais.",
          "Empresa: Envious Labs LLC, Shelton, Connecticut, Estados Unidos, segundo sua política de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o EnviousWispr na prática. Esta análise se baseia no site, no repositório e nas políticas do fabricante; precisão, velocidade e benchmarks são dados dele."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o EnviousWispr",
        "content": "**Antes de depender dele, confira os relatórios, a leitura de tela e a licença.**",
        "items": [
          "Segundo a [política de privacidade](https://enviouswispr.com/privacy-policy/), análise de uso (PostHog) e relatórios de falha (Sentry) vêm ativados no Mac e no Windows; cada um pode ser desligado em Ajustes, em Privacidade. O app Android não tem esse botão.",
          "“Use what’s on screen” vem ativado no Mac e no Windows: com o polimento por IA, o app lê a janela atual para escrever nomes e código. Desligue nas configurações de ditado ou adicione apps a “Apps to skip”.",
          "Com o polimento na nuvem, o texto ditado, inclusive palavras vindas da tela, vai ao provedor escolhido na sua conta, nunca o áudio.",
          "Só o código do app é aberto; os modelos EG-1 têm licença própria e não podem ser redistribuídos nem embutidos em outros produtos."
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "O que é o EnviousWispr?",
        "content": [
          "**O EnviousWispr é um app de ditado com atalho: segure a tecla, fale, e o texto é colado no cursor depois de limpar vícios de fala, pontuação e números.** O app de Mac inclui ainda o EnviousMeet, um gravador de reuniões em beta com rótulos de falantes e resumos, além de dicionário próprio e trechos de texto.",
          "Quem o publica é a Envious Labs LLC; a [política de privacidade](https://enviouswispr.com/privacy-policy/) traz um endereço postal em Shelton, Connecticut, e os [termos](https://enviouswispr.com/terms-of-service/) descrevem uma sociedade de responsabilidade limitada de Nova York. Segundo o README, há um app de Android no Google Play e seu código está em um [repositório separado](https://github.com/Envious-Labs-LLC/EnviousWispr-Android). Há também um [app para Windows 11](https://enviouswispr.com/windows/), com o código em um [repositório separado](https://github.com/Envious-Labs-LLC/enviouswispr-windows)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Mac: Homebrew ou DMG. Windows: o instalador do site. Android: Google Play.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS 14+, Apple Silicon",
            "Como obter": "[Cask do Homebrew](https://formulae.brew.sh/cask/enviouswispr) ou o DMG da [página de download](https://enviouswispr.com/download) ou da [página de versões](https://github.com/saurabhav88/EnviousWispr/releases)"
          },
          {
            "Opção": "Windows 11",
            "Como obter": "[Instalador na página do Windows](https://enviouswispr.com/windows/); 64 bits Intel ou AMD"
          },
          {
            "Opção": "Android 13+",
            "Como obter": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr); ARM de 64 bits, 6 GB de memória ou mais, segundo a [página do Android](https://enviouswispr.com/android/)"
          },
          {
            "Opção": "Site",
            "Como obter": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política de privacidade](https://enviouswispr.com/privacy-policy/) e [termos](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr), GPLv3"
          }
        ],
        "note": "No Mac, o README cita permissões de Microfone e Acessibilidade, além de Automação para a colagem alternativa."
      },
      "setup": {
        "id": "setup",
        "title": "Passos de configuração",
        "numberedItems": [
          "Mac: rode `brew install --cask enviouswispr` ou baixe o DMG e arraste o app para Aplicativos.",
          "Windows 11: instalador pela página do Windows. Android: Google Play.",
          "No Mac, conceda Microfone e Acessibilidade e defina um atalho.",
          "Baixe um modelo de voz no app; é preciso internet.",
          "Escolha o polimento: modelo local como EG-1 ou Ollama, provedor na nuvem ou desligado.",
          "Antes de ditar algo sensível, confira os ajustes de Privacidade e de Ditado."
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "macOS 14 ou superior em Apple Silicon (M1 ou mais novo); o áudio de chamadas exige 14.2.",
          "Windows 11 em PC 64 bits Intel ou AMD com microfone; os modelos EG-1 ocupam de 517 MB a 3,0 GB.",
          "Android 13 ou superior, ARM de 64 bits, 6 GB de memória ou mais."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo o desenvolvedor",
        "content": [
          "**Cada ponto vem do site e do README do fabricante.**"
        ],
        "items": [
          "**Quatro modelos de voz no dispositivo.** Parakeet Ultra (25 idiomas europeus), Cohere Large e Cohere Small (14 idiomas) e Whisper Large v3 Turbo (mais de 99 idiomas), segundo o site; os modelos são baixados à parte.",
          "**Polimento com IA.** No dispositivo: Apple Intelligence (macOS 26 ou posterior), os modelos EG-1 do desenvolvedor, S1-mini ou um modelo local do Ollama. Na nuvem: OpenAI, Anthropic Claude, Google Gemini ou Ollama hospedado, com sua conta ou chave.",
          "**EnviousMeet (beta).** Grava chamadas e reuniões presenciais sem que um bot entre, com rótulos de falantes, notas e resumo local ou na nuvem.",
          "**Dicionário, trechos e histórico.** Um dicionário que aprende, frases salvas e um histórico de onde se pode colar um ditado de novo.",
          "**Android.** Ditado no dispositivo ao lado do teclado habitual, com Parakeet Ultra ou Cohere Small e o modelo de polimento EG-1 Micro, segundo a página do Android."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Escrever um e-mail por voz.** Segure a tecla, fale e solte; o polimento tira vícios de fala e pontua.",
          "**Reaproveitar texto padrão.** Salve uma assinatura como trecho e chame por uma palavra-chave.",
          "**Transcrever uma gravação.** Arraste áudio ou vídeo; o app Windows exporta legendas SRT ou WebVTT.",
          "**Anotar reuniões.** O EnviousMeet (beta) grava chamadas sem bot; no Mac, a 2.6.5 envia a nota para Obsidian, Notion ou Apple Notes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar limpeza por IA antes de baixar.** Baixe primeiro os modelos de voz e polimento.",
          "**Achar que “offline” vale para a nuvem.** Um provedor na nuvem precisa de conexão e recebe seu texto.",
          "**Deixar o padrão em trabalho sensível.** Revise análise de uso, relatórios de falha e leitura de tela.",
          "**A grafia da tela não funciona.** Precisa de polimento por IA, só em inglês, e alguns apps não expõem texto; o VS Code pode exigir `editor.accessibilitySupport` em on."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**Segundo o desenvolvedor, a captura de áudio e a transcrição rodam no dispositivo, e a Envious Labs não recebe o áudio nem o texto ditado.** A [política](https://enviouswispr.com/privacy-policy/) lista o que é enviado: métricas de uso ao PostHog e relatórios de falhas ao Sentry (ativados por padrão no Mac e no Windows, cada um desligável), downloads de modelos dos servidores do desenvolvedor e, só se você escolher um provedor de nuvem, o texto a esse provedor (com suas palavras personalizadas no Mac e no Android).",
          "O feedback é tratado à parte: antes de enviar um relatório pelo app de Mac, o texto da mensagem pode passar pelo site do desenvolvedor até a TypeSafe, um provedor de IA, para sugerir artigos de ajuda. Um registro de diagnóstico local dos últimos ditados fica no Mac independentemente das chaves, e o [README](https://github.com/saurabhav88/EnviousWispr#privacy) observa que a recuperação após falha pode manter áudio temporariamente no disco."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante, na política atualizada em 31 de dezembro de 2026."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e cuidados",
        "items": [
          "**Licença EG-1.** Os modelos não são de código aberto; não é permitido embuti-los em produtos comerciais.",
          "**Relatórios no Android.** O app não tem botão para os relatórios de uso e falhas.",
          "**Descontinuação.** Os termos dizem que o fabricante pode descontinuar o app a qualquer momento.",
          "**Extras só em inglês.** Aproveitar nomes e código da tela funciona em inglês."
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
            "App": "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "App de ditado gratuito para Mac com modelos de voz no dispositivo e limpeza de texto local opcional"
          },
          {
            "App": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Pago, único / código GPL-3.0",
            "Diferença principal": "Ditado no Mac com modelos locais e preço único"
          },
          {
            "App": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Freemium / sem código público encontrado",
            "Diferença principal": "Ditado em mais plataformas, com níveis pagos"
          }
        ],
        "note": "Confira licença e plataformas na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É seguro usar o EnviousWispr com textos privados?",
            "a": "Com modelos no aparelho, o fabricante diz que áudio e texto ficam nele. Para compartilhar menos, desligue análise, relatórios de falha e leitura de tela; no Android não há botão para os relatórios."
          },
          {
            "q": "O EnviousWispr é gratuito?",
            "a": "Sim, segundo o site: gratuito, sem conta nem assinatura; o código do app de Mac é GPLv3. Um provedor de nuvem de polimento que você conectar cobra na sua própria conta."
          },
          {
            "q": "Posso desligar as métricas de uso?",
            "a": "No Mac e no Windows, sim: métricas e relatórios de falha podem ser desligados separadamente em Ajustes, em Privacidade. O app Android não tem esse botão, segundo a política."
          },
          {
            "q": "O EnviousWispr funciona offline?",
            "a": "Segundo o README, o ditado e o polimento rodam sem chamadas de rede com os modelos locais (EG-1, S1-mini, Apple Intelligence ou um modelo local do Ollama); o polimento na nuvem precisa de conexão."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O EnviousWispr é uma ótima escolha grátis se você quer ditado com polimento por IA rodando inteiramente no seu Mac, PC Windows ou celular Android.",
          "Antes de trabalho sensível, revise os relatórios e a leitura de tela; os modelos EG-1 não são de código aberto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do EnviousWispr](https://enviouswispr.com/) — recursos e downloads, lido em 1º de janeiro de 2027.",
          "[Página do Windows — recursos, requisitos, versão 1.0.1](https://enviouswispr.com/windows/), 1º de janeiro de 2027.",
          "[Política de privacidade](https://enviouswispr.com/privacy-policy/) — métricas, relatórios de falhas, provedores de polimento e endereço da empresa, lido em 1º de janeiro de 2027.",
          "[Termos de serviço](https://enviouswispr.com/terms-of-service/) — empresa e cláusula de descontinuação, lido em 1º de janeiro de 2027.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — explicação do desenvolvedor sobre o processamento local, lido em 1º de janeiro de 2027.",
          "[Repositório no GitHub e README](https://github.com/saurabhav88/EnviousWispr) — licença GPLv3, instalação e resumo de privacidade, lido em 1º de janeiro de 2027.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — condições dos modelos de polimento, lido em 1º de janeiro de 2027.",
          "[Versões](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[FluidVoice Review](/pt/power-local-llm/fluidvoice-review) — um app de ditado gratuito para Mac.",
          "[VoiceInk Review](/pt/power-local-llm/voiceink-review) — ditado no Mac com preço único.",
          "[Superwhisper Review](/pt/power-local-llm/superwhisper-review) — ditado em mais plataformas.",
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de software de LLMs locais](/pt/directory)"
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
    "title": "EnviousWisprレビュー：オフラインで使える無料音声入力",
    "seoTitle": "EnviousWisprレビュー：オフラインで使える無料音声入力",
    "intro": "[EnviousWispr](https://enviouswispr.com/)はEnvious Labs LLCの無料音声入力アプリで、Apple Silicon Mac、Windows 11、Androidに対応し、アプリのコードはGPLv3です。本レビューは2027年1月1日に確認した公式サイト、[リポジトリ](https://github.com/saurabhav88/EnviousWispr#readme)、プライバシーポリシー、利用規約に基づきます。",
    "metaDescription": "EnviousWisprはMac、Windows 11、Androidで使える無料の音声入力アプリです。端末上の音声認識とAI整形の導入手順、プライバシー設定、代替を解説します。",
    "twitterDescription": "アカウント不要の無料音声入力。音声認識とAI整形はお使いのMac、Windows PC、Androidスマホ上でオフラインでも実行できます。",
    "audience": "自分の端末で動く無料のオープンソース音声入力を求めるMac、Windows、Androidの利用者。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr レビュー",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr レビュー",
      "enviouswispr Mac 音声入力",
      "enviouswispr Android",
      "enviouswispr テレメトリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**EnviousWisprは、AI整形付きの音声入力をアカウントもサブスクもなしで無料で提供し、音声認識も整形も自分の端末上で実行できます（[README](https://github.com/saurabhav88/EnviousWispr#readme)）。** Apple Silicon Mac、Windows 11 PC、Androidに対応し、話すと整えられた文章が使用中のアプリに入ります。",
    "quickAnswerTop": {
      "ja": {
        "question": "EnviousWisprは音声入力の内容を開発元へ送りますか？",
        "answer": "プライバシーポリシーによると送りません。Envious Labsは文字起こしサーバーを持たず、自動レポートに音声や入力文は含まれません。利用状況とクラッシュの送信は初期状態で有効で、選んだクラウド整形サービスには文章（音声ではない）が送られます。",
        "bullets": [
          "無料。アプリはGPLv3、EG-1モデルは別ライセンス。",
          "MacはApple SiliconのmacOS 14以降、Windows 11（64ビットのIntelかAMD）、Android 13以降で6GB以上。",
          "確認した版：Mac 2.6.5、Windows 1.0.1。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "EnviousWisprを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "EnviousWisprとは",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "開発元が示す機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れと権限",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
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
            "text": "EnviousWisprはEnvious Labs LLCのMac・Windows・Android向け無料音声入力アプリで、メーカーによると端末上で文字起こしし、任意でAI整形します。"
          },
          {
            "type": "plain-terms",
            "text": "ホットキーを押したまま話すと、整えたテキストがカーソル位置に貼り付けられます。音声モデルはお使いの端末上で動き、整形も端末上で動かすか、選んだ提供元へテキストとして送るかを選べます。"
          }
        ],
        "items": [
          "最新版：Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5)（2026年12月27日）、Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1)（2026年12月31日）。",
          "ライセンス：アプリのコードは[GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)です。EG-1整形モデルは、商用製品への組み込みを禁じる[独自のライセンス](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt)です。",
          "運営会社：プライバシーポリシーによると、米国コネチカット州シェルトンのEnvious Labs LLC。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはEnviousWisprを実機で試していません。本レビューはメーカーのサイト、リポジトリ、ポリシーに基づき、精度、速度、ベンチマーク値はメーカーの数値です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EnviousWisprを導入する前に",
        "content": "**使う前に、レポート送信の設定、画面読み取りの設定、ライセンスを確認してください。**",
        "items": [
          "[プライバシーポリシー](https://enviouswispr.com/privacy-policy/)によると、MacとWindowsでは利用状況（PostHog）とクラッシュ報告（Sentry）の送信が初期状態で有効で、設定のPrivacyで個別に停止できます。Android版には停止スイッチがありません。",
          "「Use what’s on screen」はMacとWindowsで初期状態が有効です。AI整形時に、名前やコードの表記のため現在のウィンドウを読み取ります。音声入力の設定で無効化するか、「Apps to skip」にアプリを追加してください。",
          "クラウド整形では、画面から一致させた語を含む入力文が、自分のアカウントで選んだサービスに送られます。音声は送られません。",
          "オープンソースはアプリのコードだけです。EG-1モデルは独自ライセンスで、再配布や他製品への組み込みはできません。"
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "EnviousWisprとは",
        "content": [
          "**EnviousWisprはホットキー式の音声入力アプリで、キーを押したまま話すと、フィラー、句読点、数字を整えたテキストがカーソル位置に貼り付けられます。** Mac版には、話者ラベルと要約を備えたベータ版の会議録音機能EnviousMeet、独自の辞書、定型文も含まれます。",
          "公開元はEnvious Labs LLCで、[プライバシーポリシー](https://enviouswispr.com/privacy-policy/)にはコネチカット州シェルトンの住所があり、[利用規約](https://enviouswispr.com/terms-of-service/)はニューヨーク州の有限責任会社と記しています。READMEによると、Android版はGoogle Playにあり、ソースコードは[別のリポジトリ](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)にあります。 [Windows 11版](https://enviouswispr.com/windows/)もあり、ソースは[別のリポジトリ](https://github.com/Envious-Labs-LLC/enviouswispr-windows)で公開されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**MacはHomebrewかDMG、Windowsは公式サイトのインストーラー、AndroidはGoogle Playです。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "macOS 14以降、Apple Silicon",
            "入手先": "[Homebrew cask](https://formulae.brew.sh/cask/enviouswispr)、または[ダウンロードページ](https://enviouswispr.com/download)か[リリースページ](https://github.com/saurabhav88/EnviousWispr/releases)のDMG"
          },
          {
            "項目": "Windows 11",
            "入手先": "[Windowsページのインストーラー](https://enviouswispr.com/windows/)。64ビットのIntelまたはAMD"
          },
          {
            "項目": "Android 13以降",
            "入手先": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr)。[Androidページ](https://enviouswispr.com/android/)によると、64ビットARMでメモリ6 GB以上"
          },
          {
            "項目": "公式サイト",
            "入手先": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[プライバシーポリシー](https://enviouswispr.com/privacy-policy/)と[利用規約](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr)、GPLv3"
          }
        ],
        "note": "Macでは、READMEがマイクとアクセシビリティの許可、代替の貼り付け用にオートメーションの許可を挙げています。"
      },
      "setup": {
        "id": "setup",
        "title": "導入手順",
        "numberedItems": [
          "Mac：`brew install --cask enviouswispr`を実行するか、DMGを入手してアプリをアプリケーションに移します。",
          "Windows 11はWindowsページのインストーラー、AndroidはGoogle Playから導入します。",
          "Macではマイクとアクセシビリティを許可し、ショートカットを設定します。",
          "アプリ内で音声モデルをダウンロードします。導入にはインターネットが必要です。",
          "AI整形を選びます。EG-1やOllamaなど端末上のモデル、クラウド、またはオフです。",
          "機密内容を話す前に、PrivacyとDictationの設定を確認します。"
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "items": [
          "Apple Silicon（M1以降）のmacOS 14以降。会議の通話音声は14.2が必要です。",
          "64ビットのIntelかAMDのWindows 11 PCとマイク。EG-1モデルは517MB〜3.0GBです。",
          "Android 13以降、64ビットARM、メモリ6GB以上。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "開発元が示す機能",
        "content": [
          "**各項目はメーカーのサイトとREADMEによるものです。**"
        ],
        "items": [
          "**端末上の4つの音声モデル。** 公式サイトによると、Parakeet Ultra（欧州25言語）、Cohere LargeとCohere Small（14言語）、Whisper Large v3 Turbo（99以上の言語）。モデルは別途ダウンロードします。",
          "**AI整形。** 端末上：Apple Intelligence（macOS 26以降）、開発元のEG-1モデル、S1-mini、ローカルのOllamaモデル。クラウド：OpenAI、Anthropic Claude、Google Gemini、ホスト型Ollama（ご自身のアカウントまたはキー）。",
          "**EnviousMeet（ベータ）。** ボットを参加させずに通話や対面の会議を録音し、話者ラベル、メモ、ローカルまたはクラウドの要約を作ります。",
          "**辞書、定型文、履歴。** 学習する辞書、保存したフレーズ、過去の音声入力を貼り直せる履歴。",
          "**Android。** 普段のキーボードの横で端末上の音声入力を行い、Androidページによると、Parakeet UltraまたはCohere Small、整形モデルEG-1 Microを使います。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**メールを声で書く。** キーを押しながら話して離すと、整形で言いよどみが消え句読点が整います。",
          "**定型文を使い回す。** 署名をスニペットに保存し、キーワードで呼び出します。",
          "**録音を文字起こし。** 音声や動画を読み込みます。Windows版はSRTやWebVTTの字幕を書き出せます。",
          "**会議メモ。** EnviousMeet（ベータ）はボットを参加させず通話を録音します。Macの2.6.5はObsidian、Notion、Appleメモへ送れます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**モデル取得前にAI整形を期待する。** 先に音声モデルと整形モデルをダウンロードします。",
          "**クラウド整形もオフラインと思う。** クラウドは接続が必要で、文章が送られます。",
          "**機密作業で初期設定のまま使う。** 利用状況、クラッシュ報告、画面読み取りの設定を確認します。",
          "**画面の表記が反映されない。** AI整形が必要で英語のみ対応です。テキストを共有しないアプリもあり、VS Codeは`editor.accessibilitySupport`をonにする場合があります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**開発元によると、音声の取り込みと文字起こしは端末上で動き、Envious Labsは入力した音声もテキストも受け取りません。** [ポリシー](https://enviouswispr.com/privacy-policy/)には送信されるものが列挙されています。PostHogへの利用統計とSentryへのクラッシュレポート（MacとWindowsでは既定でオン、それぞれオフにできる）、開発元のサーバーからのモデルのダウンロード、そしてクラウドの整形提供元を選んだ場合に限り、その提供元へのテキストです（MacとAndroidではカスタム単語も含みます）。",
          "フィードバックは別扱いです。Mac版からレポートを送る前に、メッセージのテキストが開発元のサイト経由でAIサービス提供元のTypeSafeへ渡され、ヘルプ記事の提案に使われることがあります。直近の音声入力の診断ログは、スイッチの設定にかかわらずMac上に残り、[README](https://github.com/saurabhav88/EnviousWispr#privacy)によると、クラッシュ復旧のために音声が一時的にディスクに残ることがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上は2026年12月31日更新のプライバシーポリシーにあるメーカーの説明です。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と注意点",
        "items": [
          "**EG-1のライセンス。** モデルはオープンソースではなく、商用製品への同梱はできません。",
          "**Androidのレポート。** 利用状況とクラッシュ報告を止めるスイッチがありません。",
          "**提供終了。** 利用規約では、メーカーはいつでもアプリを終了できます。",
          "**英語のみの機能。** 画面の名前やコードに合わせる機能は英語向けです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "対応OS": "Mac",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "端末上の音声モデルと任意のローカルテキスト整形を備えた、Mac向け無料音声入力アプリ"
          },
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応OS": "Mac",
            "価格 / ライセンス": "有料・買い切り / GPL-3.0ソース",
            "主な違い": "ローカルモデルと買い切り価格のMac向け音声入力"
          },
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応OS": "Mac、Windows、Linux、iPhone、Android",
            "価格 / ライセンス": "フリーミアム / 公開ソースは未確認",
            "主な違い": "より多くのプラットフォームで使える、有料プランのある音声入力"
          }
        ],
        "note": "最新のライセンスと対応環境は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "EnviousWisprは個人的な文章にも安全ですか？",
            "a": "端末上のモデルを使えば、音声と文章は端末に残るとメーカーは説明しています。共有を減らすには利用状況、クラッシュ報告、画面読み取りをオフにします。Android版にはレポートの停止スイッチがありません。"
          },
          {
            "q": "EnviousWisprは無料ですか？",
            "a": "はい。公式サイトによると、アカウントもサブスクリプションも不要で、Mac版アプリのコードはGPLv3です。接続するクラウド整形の提供元は、ご自身のアカウントで課金されます。"
          },
          {
            "q": "利用統計はオフにできますか？",
            "a": "MacとWindowsでは可能です。設定のPrivacyで利用状況とクラッシュ報告を個別に停止できます。ポリシーによると、Android版には現在停止スイッチがありません。"
          },
          {
            "q": "EnviousWisprはオフラインで使えますか？",
            "a": "READMEによると、ローカルモデル（EG-1、S1-mini、Apple Intelligence、ローカルのOllamaモデル）を使えば、音声入力と整形はネットワーク通信なしで動きます。クラウド整形には接続が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "AI整形込みの音声入力を自分のMac、Windows PC、Android上だけで動かしたいなら、有力な無料の選択肢です。",
          "機密作業の前にレポート送信と画面読み取りの設定を確認してください。EG-1モデルはオープンソースではありません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[EnviousWispr公式サイト](https://enviouswispr.com/) — 機能とダウンロード, 2027年1月1日確認.",
          "[Windowsページ：機能、必要環境、バージョン1.0.1](https://enviouswispr.com/windows/), 2027年1月1日.",
          "[プライバシーポリシー](https://enviouswispr.com/privacy-policy/) — 統計、クラッシュレポート、整形の提供元、会社の住所, 2027年1月1日確認.",
          "[利用規約](https://enviouswispr.com/terms-of-service/) — 会社とサービス終了の条項, 2027年1月1日確認.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — ローカル処理についての開発元の説明, 2027年1月1日確認.",
          "[GitHubリポジトリとREADME](https://github.com/saurabhav88/EnviousWispr) — GPLv3ライセンス、導入手順、プライバシーの要約, 2027年1月1日確認.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — 整形モデルの条件, 2027年1月1日確認.",
          "[リリース](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FluidVoice Review](/ja/power-local-llm/fluidvoice-review) — Mac向けの無料音声入力アプリ。",
          "[VoiceInk Review](/ja/power-local-llm/voiceink-review) — 買い切り価格のMac向け音声入力。",
          "[Superwhisper Review](/ja/power-local-llm/superwhisper-review) — より多くのプラットフォームの音声入力。",
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    "title": "EnviousWispr 评测：可离线使用的免费听写工具",
    "seoTitle": "EnviousWispr 评测：可离线使用的免费听写工具",
    "intro": "[EnviousWispr](https://enviouswispr.com/) 是 Envious Labs LLC 的免费听写应用，支持 Apple 芯片 Mac、Windows 11 和 Android，应用代码采用 GPLv3。本评测依据 2027年1月1日查阅的官网、[代码仓库](https://github.com/saurabhav88/EnviousWispr#readme)、隐私政策和条款。",
    "metaDescription": "EnviousWispr 是面向 Mac、Windows 11 和 Android 的免费听写应用，语音识别与 AI 润色可在本机完成。本文介绍安装、模型、隐私设置和替代工具。",
    "twitterDescription": "无需账号的免费听写：语音识别和 AI 润色可在你的 Mac、Windows 电脑或安卓手机上运行，离线也可用。",
    "audience": "想要能在自己设备上运行的免费开源听写工具的 Mac、Windows 和 Android 用户。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr 点评",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr 点评",
      "enviouswispr Mac 听写",
      "enviouswispr Android",
      "enviouswispr 遥测"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**EnviousWispr 免费提供带 AI 整理的听写，无需账号和订阅，语音识别与润色都可在你自己的设备上运行（[README](https://github.com/saurabhav88/EnviousWispr#readme)）。** 它支持 Apple 芯片 Mac、Windows 11 电脑和安卓手机：开口说话，整理好的文字就进入你正在用的应用。",
    "quickAnswerTop": {
      "zh": {
        "question": "EnviousWispr 会把我的听写内容发给开发者吗？",
        "answer": "隐私政策称不会：Envious Labs 不运行转写服务器，自动报告不含音频和听写文字。使用分析和崩溃报告默认开启；若你选用云端润色，服务商收到的是文字，从不包含音频。",
        "bullets": [
          "免费；应用代码为 GPLv3，EG-1 模型另有许可。",
          "Mac 需 Apple 芯片与 macOS 14+；Windows 11 64 位 Intel 或 AMD；Android 13+ 且内存 6 GB 以上。",
          "已读版本：Mac 2.6.5、Windows 1.0.1。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 EnviousWispr 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "EnviousWispr 是什么？",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "开发者列出的功能",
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
        "label": "数据流与权限",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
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
            "text": "EnviousWispr 是 Envious Labs LLC 面向 Mac、Windows 和 Android 的免费听写应用；厂商称转写在本机完成，并提供可选的 AI 润色。"
          },
          {
            "type": "plain-terms",
            "text": "按住热键说话，整理后的文字粘贴到光标处。语音模型在你的设备上运行；润色可以同样在本机运行，也可以把文字发给你选择的服务商。"
          }
        ],
        "items": [
          "最新版本：Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5)（2026年12月27日）、Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1)（2026年12月31日）。",
          "许可证：应用代码采用 [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)；EG-1 润色模型采用[自己的许可证](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt)，禁止将其集成进商业产品。",
          "公司：据其隐私政策，为美国康涅狄格州谢尔顿的 Envious Labs LLC。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 EnviousWispr 进行实测。本评测依据厂商官网、代码仓库和政策；准确率、速度和基准数据均为厂商数字。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 EnviousWispr 之前",
        "content": "**依赖它之前，请检查报告设置、屏幕读取开关和许可证。**",
        "items": [
          "[隐私政策](https://enviouswispr.com/privacy-policy/)称，Mac 和 Windows 上使用分析（PostHog）和崩溃报告（Sentry）默认开启，可在设置的 Privacy 中分别关闭。安卓版没有应用内开关。",
          "“Use what’s on screen” 在 Mac 和 Windows 上默认开启：启用 AI 润色时，应用会读取当前窗口以正确拼写人名和代码。可在听写设置中关闭，或把应用加入 “Apps to skip”。",
          "使用云端润色时，听写文字（包括按屏幕内容匹配的词）会以你的账户发送给所选服务商，音频不会发送。",
          "只有应用代码开源；EG-1 模型另有许可证，不得再分发或内置到其他产品。"
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "EnviousWispr 是什么？",
        "content": [
          "**EnviousWispr 是一款热键式听写应用：按住键说话，清理掉口头禅、标点和数字后，文字会粘贴到光标处。** Mac 版还包含 EnviousMeet（测试版会议录音，带说话人标签和摘要），以及自己的词典和文本片段。",
          "发布方是 Envious Labs LLC；其[隐私政策](https://enviouswispr.com/privacy-policy/)给出了康涅狄格州谢尔顿的邮寄地址，[服务条款](https://enviouswispr.com/terms-of-service/)则称其为纽约州的有限责任公司。据 README，Android 应用在 Google Play 上架，源码在[另一个仓库](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)中。 另有 [Windows 11 版](https://enviouswispr.com/windows/)，源代码在[单独的仓库](https://github.com/Envious-Labs-LLC/enviouswispr-windows)中。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Mac 用 Homebrew 或 DMG，Windows 用官网安装程序，安卓用 Google Play。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "macOS 14 及以上，Apple 芯片",
            "获取方式": "[Homebrew cask](https://formulae.brew.sh/cask/enviouswispr)，或[下载页面](https://enviouswispr.com/download)、[发布页面](https://github.com/saurabhav88/EnviousWispr/releases)上的 DMG"
          },
          {
            "选项": "Windows 11",
            "获取方式": "[Windows 页面上的安装程序](https://enviouswispr.com/windows/)；64 位 Intel 或 AMD"
          },
          {
            "选项": "Android 13 及以上",
            "获取方式": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr)；据 [Android 页面](https://enviouswispr.com/android/)，需 64 位 ARM、内存 6 GB 以上"
          },
          {
            "选项": "官方网站",
            "获取方式": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[隐私政策](https://enviouswispr.com/privacy-policy/)和[服务条款](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "选项": "源代码",
            "获取方式": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr)，GPLv3"
          }
        ],
        "note": "Mac 上，README 要求麦克风和辅助功能权限，备用粘贴方式还需自动化权限。"
      },
      "setup": {
        "id": "setup",
        "title": "安装步骤",
        "numberedItems": [
          "Mac：运行 `brew install --cask enviouswispr`，或下载 DMG 并将应用拖入“应用程序”。",
          "Windows 11 从 Windows 页面下载安装程序；安卓从 Google Play 安装。",
          "Mac 上授予麦克风和辅助功能权限，并设置快捷键。",
          "在应用内下载语音模型，安装时需要联网。",
          "选择 AI 润色：EG-1 或 Ollama 等本机模型、云端服务，或关闭。",
          "听写敏感内容前，先检查 Privacy 和听写设置。"
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "Apple 芯片（M1 及以上）上的 macOS 14 或更高；会议通话音频需 14.2。",
          "64 位 Intel 或 AMD 的 Windows 11 电脑及麦克风；EG-1 模型占用 517 MB 至 3.0 GB。",
          "Android 13 或更高，64 位 ARM，内存 6 GB 以上。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发者列出的功能",
        "content": [
          "**各项均来自厂商官网和 README。**"
        ],
        "items": [
          "**四个设备端语音模型。** 据官网，Parakeet Ultra（25 种欧洲语言）、Cohere Large 和 Cohere Small（14 种语言）以及 Whisper Large v3 Turbo（99 种以上语言）；模型需单独下载。",
          "**AI 润色。** 设备端：Apple Intelligence（macOS 26 及以上）、开发者的 EG-1 模型、S1-mini 或本地 Ollama 模型。云端：OpenAI、Anthropic Claude、Google Gemini 或托管 Ollama，使用你自己的账号或密钥。",
          "**EnviousMeet（测试版）。** 录制通话和现场会议，无需机器人加入，带说话人标签、笔记以及本地或云端摘要。",
          "**词典、片段与历史。** 会学习的词典、保存的短语，以及可重新粘贴某次听写的历史记录。",
          "**Android。** 在你常用的键盘旁进行设备端听写，据 Android 页面，使用 Parakeet Ultra 或 Cohere Small 以及润色模型 EG-1 Micro。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**语音写邮件。** 按住快捷键说话后松开，润色会去掉语气词并加标点。",
          "**复用常用文本。** 把签名存为片段，用关键词调出。",
          "**转写录音。** 拖入音频或视频；Windows 版可导出 SRT 或 WebVTT 字幕。",
          "**记会议纪要。** EnviousMeet（测试版）无需机器人即可录制通话；Mac 2.6.5 可把笔记发送到 Obsidian、Notion 或 Apple 备忘录。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**模型没下载就期待 AI 整理。** 先下载语音和润色模型。",
          "**以为“离线”也适用于云端润色。** 云端需要联网并会收到你的文字。",
          "**敏感工作仍用默认设置。** 检查使用分析、崩溃报告和屏幕读取开关。",
          "**屏幕拼写不起作用。** 它需要 AI 润色、仅限英语，部分应用不提供文字；VS Code 可能需将 `editor.accessibilitySupport` 设为 on。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**据开发者称，音频采集和转写在设备上运行，Envious Labs 不会收到听写音频或文字。** [政策](https://enviouswispr.com/privacy-policy/)列出了会发送的内容：发给 PostHog 的使用统计和发给 Sentry 的崩溃报告（Mac 和 Windows 上默认开启，可分别关闭）、从开发者服务器下载模型，以及仅在你选择云端润色服务商时，把文字发给该服务商（Mac 和安卓上还包括自定义词）。",
          "反馈单独处理：在 Mac 应用中发送报告前，消息文字可能经开发者网站发给 AI 服务商 TypeSafe，用于推荐帮助文章。无论开关如何，最近几次听写的本地诊断日志都会留在 Mac 上；据 [README](https://github.com/saurabhav88/EnviousWispr#privacy)，崩溃恢复可能会把音频暂时留在磁盘上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为厂商说法，依据其 2026年12月31日更新的隐私政策。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与注意事项",
        "items": [
          "**EG-1 许可。** 模型并非开源，不允许内置到商业产品中。",
          "**安卓版报告。** 应用内没有关闭使用和崩溃报告的开关。",
          "**可能停用。** 条款称厂商可随时停止提供该应用。",
          "**仅限英语的功能。** 按屏幕匹配人名和代码仅支持英语。"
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
            "应用": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "平台": "Mac",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "带设备端语音模型和可选本地文本润色的免费 Mac 听写应用"
          },
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格 / 许可证": "付费，一次性 / GPL-3.0 源码",
            "主要区别": "使用本地模型、一次性付费的 Mac 听写"
          },
          {
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可证": "免费增值 / 未见公开源码",
            "主要区别": "支持更多平台、设有付费档位的听写应用"
          }
        ],
        "note": "请在各项目官网核对最新许可证和支持平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "用 EnviousWispr 处理私密内容安全吗？",
            "a": "使用本机模型时，厂商称音频和文字留在设备上。想少共享，可关闭使用分析、崩溃报告和屏幕读取；安卓版没有报告开关。"
          },
          {
            "q": "EnviousWispr 免费吗？",
            "a": "免费，据官网：无需账号、无订阅；Mac 应用代码采用 GPLv3。你接入的云端润色服务商会通过你自己的账号收费。"
          },
          {
            "q": "可以关闭使用统计吗？",
            "a": "Mac 和 Windows 上可以：在设置的 Privacy 中分别关闭使用指标和崩溃报告。隐私政策称安卓版目前没有应用内开关。"
          },
          {
            "q": "EnviousWispr 能离线使用吗？",
            "a": "据 README，使用本地模型（EG-1、S1-mini、Apple Intelligence 或本地 Ollama 模型）时，听写和润色无需网络请求；云端润色需要联网。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想让带 AI 润色的听写完全在自己的 Mac、Windows 电脑或安卓手机上运行，EnviousWispr 是很有竞争力的免费选择。",
          "处理敏感内容前请检查报告和屏幕读取开关；EG-1 模型并非开源。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[EnviousWispr 官网](https://enviouswispr.com/) — 功能和下载, 2027年1月1日阅读.",
          "[Windows 页面：功能、要求、1.0.1 版本](https://enviouswispr.com/windows/), 2027年1月1日.",
          "[隐私政策](https://enviouswispr.com/privacy-policy/) — 统计、崩溃报告、润色服务商和公司地址, 2027年1月1日阅读.",
          "[服务条款](https://enviouswispr.com/terms-of-service/) — 公司和终止条款, 2027年1月1日阅读.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — 开发者对本地处理的说明, 2027年1月1日阅读.",
          "[GitHub 仓库和 README](https://github.com/saurabhav88/EnviousWispr) — GPLv3 许可证、安装步骤和隐私摘要, 2027年1月1日阅读.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — 润色模型的条款, 2027年1月1日阅读.",
          "[版本发布](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FluidVoice Review](/zh/power-local-llm/fluidvoice-review) — 一款免费的 Mac 听写应用。",
          "[VoiceInk Review](/zh/power-local-llm/voiceink-review) — 一次性付费的 Mac 听写。",
          "[Superwhisper Review](/zh/power-local-llm/superwhisper-review) — 支持更多平台的听写。",
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 并排比较语音工具。",
          "[本地 LLM 软件目录](/zh/directory)"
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
    "title": "مراجعة EnviousWispr: إملاء مجاني يعمل دون اتصال",
    "seoTitle": "مراجعة EnviousWispr: إملاء مجاني يعمل دون اتصال",
    "intro": "[EnviousWispr](https://enviouswispr.com/) تطبيق إملاء مجاني من Envious Labs LLC لأجهزة Mac بمعالج Apple Silicon ولنظامي Windows 11 وAndroid، وشيفرته برخصة GPLv3. تستند المراجعة إلى الموقع و[المستودع](https://github.com/saurabhav88/EnviousWispr#readme) وسياسة الخصوصية والشروط كما قُرئت في 1 يناير 2027.",
    "metaDescription": "EnviousWispr تطبيق إملاء مجاني لأنظمة Mac وWindows 11 وAndroid بنماذج كلام وتنقيح على الجهاز. الإعداد والنماذج وإعدادات الخصوصية والبدائل.",
    "twitterDescription": "إملاء مجاني دون حساب: يمكن تشغيل التعرف على الكلام والتنقيح على جهاز Mac أو حاسوب Windows أو هاتف Android، حتى دون اتصال.",
    "audience": "مستخدمو Mac وWindows وAndroid الراغبون في إملاء مجاني مفتوح المصدر يعمل على أجهزتهم.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة enviouswispr",
    "targetKeywords": [
      "enviouswispr",
      "مراجعة enviouswispr",
      "إملاء enviouswispr على Mac",
      "enviouswispr لنظام Android",
      "قياس عن بُعد enviouswispr"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**يقدّم EnviousWispr الإملاء مع تنقيح بالذكاء الاصطناعي مجانًا دون حساب أو اشتراك، ويمكن تشغيل التعرف على الكلام والتنقيح معًا على جهازك ([README](https://github.com/saurabhav88/EnviousWispr#readme)).** ويعمل على أجهزة Mac بمعالج Apple Silicon وحواسيب Windows 11 وهواتف Android: تتحدث فيظهر النص المنقّح في التطبيق الذي تستخدمه.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل EnviousWispr إملائي إلى المطوّر؟",
        "answer": "وفق سياسة الخصوصية، لا: لا تشغّل Envious Labs خادم تفريغ، ولا تتضمن التقارير التلقائية صوتًا ولا نصًا مُملى. تحليلات الاستخدام وتقارير الأعطال مفعّلة افتراضيًا، ومزوّد التنقيح السحابي الذي تختاره يستلم النص لا الصوت.",
        "bullets": [
          "مجاني؛ شيفرة التطبيق GPLv3 ونماذج EG-1 برخصة منفصلة.",
          "Mac: ‏macOS 14+ على Apple Silicon؛ Windows 11 بمعمارية 64 بت من Intel أو AMD؛ Android 13+ بذاكرة 6 غيغابايت أو أكثر.",
          "الإصدارات المقروءة: Mac 2.6.5 وWindows 1.0.1."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت EnviousWispr",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو EnviousWispr؟",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الميزات بحسب المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والأذونات",
        "anchor": "privacy"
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
        "label": "مقالات ذات صلة",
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
            "text": "EnviousWispr تطبيق إملاء مجاني من Envious Labs LLC لأنظمة Mac وWindows وAndroid، ويقول المطوّر إنه يفرّغ الكلام على الجهاز ويوفّر تنقيحًا اختياريًا."
          },
          {
            "type": "plain-terms",
            "text": "تضغط مفتاحًا مختصرًا وتتكلم فيُلصق النص المنظّف عند المؤشر. تعمل نماذج الكلام على جهازك؛ ويمكن أن يعمل التنقيح هناك أيضًا أو يُرسل نصًّا إلى مزوّد تختاره."
          }
        ],
        "items": [
          "أحدث الإصدارات: Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) بتاريخ 27 ديسمبر 2026 وWindows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) بتاريخ 31 ديسمبر 2026.",
          "الترخيص: شيفرة التطبيق بترخيص [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)؛ أما نماذج التنقيح EG-1 فلها [ترخيصها الخاص](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) الذي يمنع دمجها في منتجات تجارية.",
          "الشركة: Envious Labs LLC في شيلتون بولاية كونيتيكت في الولايات المتحدة، بحسب سياسة خصوصيتها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة EnviousWispr عمليًا. تستند المراجعة إلى موقع المطوّر ومستودعه وسياساته؛ وأرقام الدقة والسرعة والمقاييس من المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت EnviousWispr",
        "content": "**قبل الاعتماد عليه، تحقق من إعدادات التقارير وقراءة الشاشة والرخصة.**",
        "items": [
          "تذكر [سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) أن تحليلات الاستخدام (PostHog) وتقارير الأعطال (Sentry) مفعّلة افتراضيًا على Mac وWindows، ويمكن إيقاف كل منها من الإعدادات ضمن Privacy. ولا يوجد مفتاح إيقاف في تطبيق Android.",
          "خيار «Use what’s on screen» مفعّل افتراضيًا على Mac وWindows: مع التنقيح يقرأ التطبيق النافذة الحالية لكتابة الأسماء والشيفرة. أوقفه من إعدادات الإملاء أو أضف تطبيقات إلى «Apps to skip».",
          "مع التنقيح السحابي يُرسل النص المُملى، ومنه الكلمات المطابقة من الشاشة، إلى المزوّد الذي تختاره بحسابك، لا الصوت.",
          "المفتوح المصدر هو شيفرة التطبيق فقط؛ ولنماذج EG-1 رخصة خاصة تمنع إعادة توزيعها أو تضمينها في منتجات أخرى."
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "ما هو EnviousWispr؟",
        "content": [
          "**EnviousWispr تطبيق إملاء بمفتاح مختصر: اضغط المفتاح وتكلم فيُلصق النص عند المؤشر بعد تنظيف حشو الكلام وعلامات الترقيم والأرقام.** ويتضمن تطبيق Mac أيضًا EnviousMeet، وهو مسجّل اجتماعات تجريبي بوسوم المتحدثين وملخصات، وقاموسًا خاصًّا ومقاطع نصية.",
          "تنشره Envious Labs LLC؛ وتذكر [سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) عنوانًا بريديًّا في شيلتون بولاية كونيتيكت، وتصف [الشروط](https://enviouswispr.com/terms-of-service/) شركة ذات مسؤولية محدودة في نيويورك. وبحسب README يوجد تطبيق Android على Google Play وشيفرته في [مستودع منفصل](https://github.com/Envious-Labs-LLC/EnviousWispr-Android). ويتوفر أيضًا [تطبيق لنظام Windows 11](https://enviouswispr.com/windows/)، وشيفرته في [مستودع منفصل](https://github.com/Envious-Labs-LLC/enviouswispr-windows)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**على Mac عبر Homebrew أو DMG، وعلى Windows بمثبّت الموقع، وعلى Android من Google Play.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS 14+‎، Apple Silicon",
            "طريقة الحصول عليه": "[Homebrew cask](https://formulae.brew.sh/cask/enviouswispr) أو ملف DMG من [صفحة التنزيل](https://enviouswispr.com/download) أو [صفحة الإصدارات](https://github.com/saurabhav88/EnviousWispr/releases)"
          },
          {
            "الخيار": "Windows 11",
            "طريقة الحصول عليه": "[المثبّت في صفحة Windows](https://enviouswispr.com/windows/)؛ معمارية 64 بت من Intel أو AMD"
          },
          {
            "الخيار": "Android 13+",
            "طريقة الحصول عليه": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr)؛ معالج ARM بـ 64 بت وذاكرة 6 غيغابايت أو أكثر بحسب [صفحة Android](https://enviouswispr.com/android/)"
          },
          {
            "الخيار": "الموقع الإلكتروني",
            "طريقة الحصول عليه": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) و[الشروط](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr)، GPLv3"
          }
        ],
        "note": "على Mac يذكر ملف README إذني الميكروفون وإمكانية الوصول، وإذن الأتمتة للصق البديل."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "numberedItems": [
          "على Mac نفّذ `brew install --cask enviouswispr` أو نزّل ملف DMG واسحب التطبيق إلى التطبيقات.",
          "على Windows 11 نزّل المثبّت من صفحة Windows، وعلى Android من Google Play.",
          "على Mac امنح إذني الميكروفون وإمكانية الوصول ثم عيّن اختصارًا.",
          "نزّل نموذج كلام من داخل التطبيق؛ يلزم الإنترنت للإعداد.",
          "اختر التنقيح: نموذجًا على الجهاز مثل EG-1 أو Ollama، أو مزوّدًا سحابيًا، أو أوقفه.",
          "قبل إملاء أي شيء حساس، راجع إعدادات الخصوصية والإملاء."
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "macOS 14 أو أحدث على Apple Silicon (M1 فأحدث)؛ ويتطلب صوت المكالمات 14.2.",
          "Windows 11 على حاسوب 64 بت بمعالج Intel أو AMD مع ميكروفون؛ وتشغل نماذج EG-1 من 517 ميغابايت إلى 3.0 غيغابايت.",
          "Android 13 أو أحدث بمعمارية ARM 64 بت وذاكرة 6 غيغابايت أو أكثر."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب المطوّر",
        "content": [
          "**كل نقطة مأخوذة من موقع المطوّر وملف README.**"
        ],
        "items": [
          "**أربعة نماذج كلام على الجهاز.** بحسب الموقع: Parakeet Ultra (25 لغة أوروبية) وCohere Large وCohere Small (14 لغة) وWhisper Large v3 Turbo (أكثر من 99 لغة)؛ وتُنزَّل النماذج على حدة.",
          "**التنقيح بالذكاء الاصطناعي.** على الجهاز: Apple Intelligence (macOS 26 أو أحدث) ونماذج EG-1 التي طوّرها المطوّر وS1-mini أو نموذج Ollama محلي. وفي السحابة: OpenAI أو Anthropic Claude أو Google Gemini أو Ollama المستضاف بحسابك أو مفتاحك.",
          "**EnviousMeet (تجريبي).** يسجّل المكالمات والاجتماعات الحضورية دون انضمام روبوت، بوسوم للمتحدثين وملاحظات وملخص محلي أو سحابي.",
          "**القاموس والمقاطع والسجل.** قاموس يتعلم وعبارات محفوظة وسجل يمكن منه لصق إملاء سابق من جديد.",
          "**Android.** إملاء على الجهاز بجانب لوحة المفاتيح المعتادة، وبحسب صفحة Android يستخدم Parakeet Ultra أو Cohere Small ونموذج التنقيح EG-1 Micro."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**كتابة بريد بالصوت.** اضغط المفتاح وتحدث ثم اتركه؛ يزيل التنقيح كلمات الحشو ويضبط الترقيم.",
          "**إعادة استخدام نص ثابت.** احفظ توقيعك كمقطع واستدعِه بكلمة مفتاحية.",
          "**تفريغ تسجيل.** أدرج ملف صوت أو فيديو؛ ويصدّر تطبيق Windows ترجمات SRT أو WebVTT.",
          "**تدوين الاجتماعات.** يسجّل EnviousMeet (تجريبي) المكالمات دون روبوت؛ وعلى Mac يرسل 2.6.5 الملاحظة إلى Obsidian أو Notion أو Apple Notes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**انتظار التنقيح قبل تنزيل النموذج.** نزّل نماذج الكلام والتنقيح أولًا.",
          "**الظن أن العمل دون اتصال يشمل السحابة.** المزوّد السحابي يحتاج اتصالًا ويستلم نصك.",
          "**ترك الإعدادات الافتراضية في عمل حساس.** راجع تحليلات الاستخدام وتقارير الأعطال وقراءة الشاشة.",
          "**تهجئة الشاشة لا تعمل.** تحتاج إلى التنقيح، وبالإنجليزية فقط، وبعض التطبيقات لا تشارك نصها؛ وقد يحتاج VS Code إلى ضبط `editor.accessibilitySupport` على on."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**بحسب المطوّر يعمل التقاط الصوت والتفريغ على الجهاز ولا تتلقى Envious Labs صوت الإملاء ولا نصه.** تسرد [السياسة](https://enviouswispr.com/privacy-policy/) ما يُرسل: إحصاءات الاستخدام إلى PostHog وتقارير الأعطال إلى Sentry (مفعّلة افتراضيًّا على Mac وWindows ويمكن إيقاف كلٍّ منهما)، وتنزيل النماذج من خوادم المطوّر، ولا يُرسل النص إلى مزوّد سحابي إلا إذا اخترته (مع كلماتك المخصصة على Mac وAndroid).",
          "الملاحظات تُعالج على حدة: قبل إرسال تقرير من تطبيق Mac قد يمر نص رسالتك عبر موقع المطوّر إلى TypeSafe، وهي مزوّد خدمات ذكاء اصطناعي، لاقتراح مقالات مساعدة. ويبقى سجل تشخيص محلي لآخر عمليات الإملاء على Mac بغض النظر عن المفاتيح، وينبّه [README](https://github.com/saurabhav88/EnviousWispr#privacy) إلى أن استرداد الأعطال قد يُبقي الصوت مؤقتًا على القرص."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر، من سياسة الخصوصية المحدّثة في 31 ديسمبر 2026."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "القيود والتنبيهات",
        "items": [
          "**رخصة EG-1.** النماذج ليست مفتوحة المصدر ولا يُسمح بتضمينها تجاريًا.",
          "**تقارير Android.** لا يوجد مفتاح داخل التطبيق لإيقاف تقارير الاستخدام والأعطال.",
          "**الإيقاف.** تنص الشروط على أن للمطوّر إيقاف التطبيق في أي وقت.",
          "**ميزات بالإنجليزية فقط.** مطابقة الأسماء والشيفرة من الشاشة تعمل بالإنجليزية."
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
            "التطبيق": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "تطبيق إملاء مجاني لـ Mac بنماذج كلام على الجهاز وتنقيح نص محلي اختياري"
          },
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مدفوع، مرة واحدة / مصدر GPL-3.0",
            "الفرق الرئيسي": "إملاء على Mac بنماذج محلية وسعر لمرة واحدة"
          },
          {
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "مجاني جزئيًّا / لم نجد مصدرًا علنيًّا",
            "الفرق الرئيسي": "إملاء على منصات أكثر بمستويات مدفوعة"
          }
        ],
        "note": "تحقق من الرخصة والمنصات الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل EnviousWispr آمن للنصوص الخاصة؟",
            "a": "مع النماذج على الجهاز يقول المطوّر إن الصوت والنص يبقيان عليه. لتقليل المشاركة أوقف التحليلات وتقارير الأعطال وقراءة الشاشة؛ ولا يوجد مفتاح للتقارير على Android."
          },
          {
            "q": "هل EnviousWispr مجاني؟",
            "a": "نعم بحسب الموقع: مجاني بلا حساب ولا اشتراك، وشيفرة تطبيق Mac بترخيص GPLv3. ويحاسبك مزوّد التنقيح السحابي الذي تربطه بحسابك الخاص."
          },
          {
            "q": "هل يمكنني إيقاف إحصاءات الاستخدام؟",
            "a": "على Mac وWindows نعم: يمكن إيقاف مقاييس الاستخدام وتقارير الأعطال كلٌّ على حدة ضمن Privacy. ولا يوجد حاليًا مفتاح في تطبيق Android وفق السياسة."
          },
          {
            "q": "هل يعمل EnviousWispr دون اتصال؟",
            "a": "بحسب README يعمل الإملاء والتنقيح دون استدعاءات شبكة عند استخدام النماذج المحلية (EG-1 أو S1-mini أو Apple Intelligence أو نموذج Ollama محلي)؛ أما التنقيح السحابي فيحتاج إلى اتصال."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يُعد EnviousWispr خيارًا مجانيًا قويًا إذا أردت إملاءً مع تنقيح يعمل كليًا على جهاز Mac أو حاسوب Windows أو هاتف Android.",
          "قبل العمل الحساس راجع مفاتيح التقارير وقراءة الشاشة؛ ونماذج EG-1 ليست مفتوحة المصدر."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع EnviousWispr](https://enviouswispr.com/) — الميزات والتنزيلات, قُرئ في 1 يناير 2027.",
          "[صفحة Windows: الميزات والمتطلبات والإصدار 1.0.1](https://enviouswispr.com/windows/), 1 يناير 2027.",
          "[سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) — الإحصاءات وتقارير الأعطال ومزوّدو التنقيح وعنوان الشركة, قُرئ في 1 يناير 2027.",
          "[شروط الخدمة](https://enviouswispr.com/terms-of-service/) — الشركة وبند الإيقاف, قُرئ في 1 يناير 2027.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — شرح المطوّر للمعالجة المحلية, قُرئ في 1 يناير 2027.",
          "[مستودع GitHub وREADME](https://github.com/saurabhav88/EnviousWispr) — ترخيص GPLv3 وخطوات التثبيت وملخص الخصوصية, قُرئ في 1 يناير 2027.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — شروط نماذج التنقيح, قُرئ في 1 يناير 2027.",
          "[الإصدارات](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[FluidVoice Review](/ar/power-local-llm/fluidvoice-review) — تطبيق إملاء مجاني لـ Mac.",
          "[VoiceInk Review](/ar/power-local-llm/voiceink-review) — إملاء على Mac بسعر لمرة واحدة.",
          "[Superwhisper Review](/ar/power-local-llm/superwhisper-review) — إملاء على منصات أكثر.",
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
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
    "title": "EnviousWispr 리뷰: 오프라인에서도 되는 무료 받아쓰기",
    "seoTitle": "EnviousWispr 리뷰: 오프라인에서도 되는 무료 받아쓰기",
    "intro": "[EnviousWispr](https://enviouswispr.com/)는 Envious Labs LLC의 무료 받아쓰기 앱으로 Apple Silicon Mac, Windows 11, Android를 지원하며 앱 코드는 GPLv3입니다. 이 리뷰는 2027년 1월 1일에 확인한 공식 사이트, [저장소](https://github.com/saurabhav88/EnviousWispr#readme), 개인정보 처리방침, 약관을 바탕으로 합니다.",
    "metaDescription": "EnviousWispr은 Mac, Windows 11, Android용 무료 받아쓰기 앱입니다. 기기 내 음성 인식과 AI 다듬기 설치, 개인정보 설정, 대안을 정리했습니다.",
    "twitterDescription": "계정 없이 쓰는 무료 받아쓰기. 음성 인식과 AI 다듬기를 Mac, Windows PC, Android 휴대폰에서 오프라인으로도 실행할 수 있습니다.",
    "audience": "내 기기에서 돌아가는 무료 오픈소스 받아쓰기를 원하는 Mac, Windows, Android 사용자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "enviouswispr 리뷰",
    "targetKeywords": [
      "enviouswispr",
      "enviouswispr 리뷰",
      "enviouswispr Mac 받아쓰기",
      "enviouswispr Android",
      "enviouswispr 텔레메트리"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Android"
    ],
    "leadAnswerBlock": "**EnviousWispr은 AI 다듬기가 포함된 받아쓰기를 계정이나 구독 없이 무료로 제공하며, 음성 인식과 다듬기 모두 내 기기에서 실행할 수 있습니다([README](https://github.com/saurabhav88/EnviousWispr#readme)).** Apple Silicon Mac, Windows 11 PC, Android에서 동작하며, 말하면 정리된 글이 사용 중인 앱에 입력됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "EnviousWispr는 받아쓴 내용을 개발사로 보내나요?",
        "answer": "개인정보 처리방침에 따르면 보내지 않습니다. Envious Labs는 전사 서버를 운영하지 않으며 자동 보고에는 음성과 받아쓴 글이 포함되지 않습니다. 사용 분석과 오류 보고는 기본으로 켜져 있고, 선택한 클라우드 다듬기 업체는 음성이 아닌 글만 받습니다.",
        "bullets": [
          "무료. 앱 코드는 GPLv3, EG-1 모델은 별도 라이선스.",
          "Mac은 Apple Silicon의 macOS 14 이상, Windows 11 64비트 Intel/AMD, Android 13 이상에 6GB 이상.",
          "확인한 버전: Mac 2.6.5, Windows 1.0.1."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "EnviousWispr 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "EnviousWispr 소개",
        "anchor": "what-is-enviouswispr"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "설치 단계",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "개발사가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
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
            "text": "EnviousWispr은 Envious Labs LLC의 Mac·Windows·Android용 무료 받아쓰기 앱으로, 제작사에 따르면 기기에서 전사하고 선택적으로 AI 다듬기를 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누른 채 말하면 정리된 글이 커서 위치에 붙습니다. 음성 모델은 내 기기에서 실행되고, 다듬기도 기기에서 하거나 선택한 업체에 글로 보낼 수 있습니다."
          }
        ],
        "items": [
          "최신 버전: Mac [2.6.5](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5)(2026년 12월 27일), Windows [1.0.1](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1)(2026년 12월 31일).",
          "라이선스: 앱 코드는 [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)이고, EG-1 다듬기 모델은 상용 제품에 포함하는 것을 금지하는 [별도 라이선스](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt)를 따릅니다.",
          "회사: 개인정보 처리방침에 따르면 미국 코네티컷주 셸턴의 Envious Labs LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 EnviousWispr을 직접 테스트하지 않았습니다. 이 리뷰는 제작사의 사이트, 저장소, 정책을 바탕으로 하며 정확도, 속도, 벤치마크 수치는 제작사 값입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EnviousWispr 설치 전에",
        "content": "**믿고 쓰기 전에 보고 설정, 화면 읽기 설정, 라이선스를 확인하십시오.**",
        "items": [
          "[개인정보 처리방침](https://enviouswispr.com/privacy-policy/)에 따르면 Mac과 Windows에서 사용 분석(PostHog)과 오류 보고(Sentry)가 기본으로 켜져 있으며 설정의 Privacy에서 각각 끌 수 있습니다. Android 앱에는 끄는 스위치가 없습니다.",
          "“Use what’s on screen”은 Mac과 Windows에서 기본으로 켜져 있습니다. AI 다듬기를 쓰면 이름과 코드를 맞게 쓰기 위해 현재 창을 읽습니다. 받아쓰기 설정에서 끄거나 “Apps to skip”에 앱을 추가하십시오.",
          "클라우드 다듬기를 쓰면 화면에서 맞춘 단어를 포함한 받아쓴 글이 내 계정으로 선택한 업체에 전송되며 음성은 전송되지 않습니다.",
          "오픈소스는 앱 코드뿐입니다. EG-1 모델은 별도 라이선스라 재배포하거나 다른 제품에 넣을 수 없습니다."
        ]
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "EnviousWispr 소개",
        "content": [
          "**EnviousWispr는 단축키 방식의 받아쓰기 앱으로, 키를 누른 채 말하면 군더더기 말, 문장 부호, 숫자를 정리한 텍스트가 커서 위치에 붙여 넣어집니다.** Mac 앱에는 화자 라벨과 요약을 갖춘 베타 회의 녹음 기능 EnviousMeet, 자체 사전, 문구 모음도 포함됩니다.",
          "공개 주체는 Envious Labs LLC이며, [개인정보 처리방침](https://enviouswispr.com/privacy-policy/)에는 코네티컷주 셸턴의 우편 주소가 있고 [약관](https://enviouswispr.com/terms-of-service/)은 뉴욕주 유한책임회사라고 설명합니다. README에 따르면 Android 앱은 Google Play에 있으며 소스는 [별도 저장소](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)에 있습니다. [Windows 11 앱](https://enviouswispr.com/windows/)도 있으며 소스는 [별도 저장소](https://github.com/Envious-Labs-LLC/enviouswispr-windows)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Mac은 Homebrew 또는 DMG, Windows는 웹사이트 설치 파일, Android는 Google Play입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS 14 이상, Apple Silicon",
            "받는 방법": "[Homebrew cask](https://formulae.brew.sh/cask/enviouswispr) 또는 [다운로드 페이지](https://enviouswispr.com/download)나 [릴리스 페이지](https://github.com/saurabhav88/EnviousWispr/releases)의 DMG"
          },
          {
            "항목": "Windows 11",
            "받는 방법": "[Windows 페이지의 설치 파일](https://enviouswispr.com/windows/). 64비트 Intel 또는 AMD"
          },
          {
            "항목": "Android 13 이상",
            "받는 방법": "[Google Play](https://play.google.com/store/apps/details?id=com.envi.wispr). [Android 페이지](https://enviouswispr.com/android/)에 따르면 64비트 ARM, 메모리 6 GB 이상"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[enviouswispr.com](https://enviouswispr.com/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[개인정보 처리방침](https://enviouswispr.com/privacy-policy/)과 [약관](https://enviouswispr.com/terms-of-service/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr), GPLv3"
          }
        ],
        "note": "Mac에서는 README가 마이크와 손쉬운 사용 권한, 대체 붙여넣기용 자동화 권한을 안내합니다."
      },
      "setup": {
        "id": "setup",
        "title": "설치 단계",
        "numberedItems": [
          "Mac: `brew install --cask enviouswispr`를 실행하거나 DMG를 받아 앱을 응용 프로그램에 옮깁니다.",
          "Windows 11은 Windows 페이지의 설치 파일, Android는 Google Play에서 설치합니다.",
          "Mac에서는 마이크와 손쉬운 사용 권한을 허용하고 단축키를 정합니다.",
          "앱에서 음성 모델을 내려받습니다. 설치에는 인터넷이 필요합니다.",
          "AI 다듬기를 고릅니다. EG-1이나 Ollama 같은 기기 내 모델, 클라우드, 또는 끔입니다.",
          "민감한 내용을 받아쓰기 전에 Privacy와 받아쓰기 설정을 확인합니다."
        ]
      },
      "requirements": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "Apple Silicon(M1 이상)의 macOS 14 이상. 회의 통화 음성은 14.2가 필요합니다.",
          "마이크가 있는 64비트 Intel/AMD Windows 11 PC. EG-1 모델은 517MB~3.0GB를 차지합니다.",
          "Android 13 이상, 64비트 ARM, 메모리 6GB 이상."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 밝힌 기능",
        "content": [
          "**각 항목은 제작사 웹사이트와 README에서 가져왔습니다.**"
        ],
        "items": [
          "**기기 내 음성 모델 네 가지.** 웹사이트에 따르면 Parakeet Ultra(유럽 언어 25개), Cohere Large와 Cohere Small(14개 언어), Whisper Large v3 Turbo(99개 이상 언어)이며 모델은 따로 내려받습니다.",
          "**AI 다듬기.** 기기 내: Apple Intelligence(macOS 26 이상), 개발사의 EG-1 모델, S1-mini, 로컬 Ollama 모델. 클라우드: OpenAI, Anthropic Claude, Google Gemini, 호스팅 Ollama(본인 계정 또는 키).",
          "**EnviousMeet(베타).** 봇이 참여하지 않고 통화와 대면 회의를 녹음하며, 화자 라벨, 노트, 로컬 또는 클라우드 요약을 제공합니다.",
          "**사전, 문구, 기록.** 학습하는 사전, 저장한 문구, 이전 받아쓰기를 다시 붙여 넣을 수 있는 기록.",
          "**Android.** 평소 쓰는 키보드 옆에서 기기 내 받아쓰기를 하며, Android 페이지에 따르면 Parakeet Ultra 또는 Cohere Small과 다듬기 모델 EG-1 Micro를 사용합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**음성으로 메일 쓰기.** 키를 누른 채 말하고 떼면 다듬기가 군말을 빼고 문장부호를 정리합니다.",
          "**정형 문구 재사용.** 서명을 스니펫으로 저장하고 키워드로 불러옵니다.",
          "**녹음 전사.** 오디오나 영상을 넣습니다. Windows 앱은 SRT·WebVTT 자막을 내보냅니다.",
          "**회의 기록.** EnviousMeet(베타)은 봇 없이 통화를 녹음합니다. Mac 2.6.5는 Obsidian, Notion, Apple 메모로 보낼 수 있습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**모델을 받기 전에 AI 다듬기를 기대함.** 음성 모델과 다듬기 모델을 먼저 받으십시오.",
          "**클라우드 다듬기도 오프라인이라고 생각함.** 클라우드는 연결이 필요하고 글을 받습니다.",
          "**민감한 작업에 기본 설정 유지.** 사용 분석, 오류 보고, 화면 읽기 설정을 확인하십시오.",
          "**화면 표기가 반영되지 않음.** AI 다듬기가 필요하고 영어만 지원하며, 일부 앱은 텍스트를 공유하지 않습니다. VS Code는 `editor.accessibilitySupport`를 on으로 해야 할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**개발사에 따르면 음성 캡처와 전사는 기기에서 이루어지며 Envious Labs는 받아쓴 음성도 텍스트도 받지 않습니다.** [방침](https://enviouswispr.com/privacy-policy/)에는 전송되는 항목이 나열되어 있습니다. PostHog로 가는 사용 통계와 Sentry로 가는 충돌 보고서(Mac과 Windows에서는 기본으로 켜져 있고 각각 끌 수 있음), 개발사 서버에서 받는 모델, 그리고 클라우드 다듬기 제공업체를 고른 경우에 한해 그 제공업체로 가는 텍스트입니다(Mac과 Android에서는 사용자 지정 단어 포함).",
          "피드백은 따로 처리됩니다. Mac 앱에서 보고서를 보내기 전에 메시지 텍스트가 개발사 웹사이트를 거쳐 AI 서비스 제공업체 TypeSafe로 전달되어 도움말 문서 추천에 쓰일 수 있습니다. 최근 받아쓰기의 로컬 진단 기록은 스위치와 상관없이 Mac에 남고, [README](https://github.com/saurabhav88/EnviousWispr#privacy)에 따르면 충돌 복구를 위해 음성이 일시적으로 디스크에 남을 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 31일에 갱신된 개인정보 처리방침에 있는 제작사의 설명입니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "제한과 주의 사항",
        "items": [
          "**EG-1 라이선스.** 모델은 오픈소스가 아니며 상업 제품에 포함할 수 없습니다.",
          "**Android 보고.** 사용 및 오류 보고를 끄는 앱 내 스위치가 없습니다.",
          "**서비스 중단.** 약관에 따르면 제작사는 언제든 앱을 중단할 수 있습니다.",
          "**영어 전용 기능.** 화면의 이름과 코드를 맞추는 기능은 영어만 지원합니다."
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
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[FluidVoice](/ko/power-local-llm/fluidvoice-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "기기 내 음성 모델과 선택적 로컬 텍스트 정리를 갖춘 Mac용 무료 받아쓰기 앱"
          },
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "유료, 1회 결제 / GPL-3.0 소스",
            "주요 차이": "로컬 모델과 1회 결제 가격의 Mac 받아쓰기"
          },
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "프리미엄 / 공개 소스 미확인",
            "주요 차이": "더 많은 플랫폼의 받아쓰기, 유료 등급 제공"
          }
        ],
        "note": "최신 라이선스와 지원 플랫폼은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "EnviousWispr은 개인적인 글에도 안전합니까?",
            "a": "기기 내 모델을 쓰면 음성과 글이 기기에 남는다고 제작사는 설명합니다. 덜 공유하려면 분석, 오류 보고, 화면 읽기를 끄십시오. Android에는 보고 스위치가 없습니다."
          },
          {
            "q": "EnviousWispr는 무료인가요?",
            "a": "네. 웹사이트에 따르면 계정과 구독이 없는 무료 앱이며 Mac 앱 코드는 GPLv3입니다. 연결하는 클라우드 다듬기 제공업체는 본인 계정으로 따로 요금을 청구합니다."
          },
          {
            "q": "사용 통계를 끌 수 있나요?",
            "a": "Mac과 Windows에서는 가능합니다. 설정의 Privacy에서 사용 지표와 오류 보고를 각각 끌 수 있습니다. 처리방침에 따르면 Android 앱에는 현재 스위치가 없습니다."
          },
          {
            "q": "EnviousWispr는 오프라인에서 동작하나요?",
            "a": "README에 따르면 로컬 모델(EG-1, S1-mini, Apple Intelligence, 로컬 Ollama 모델)을 쓰면 받아쓰기와 다듬기가 네트워크 호출 없이 동작합니다. 클라우드 다듬기는 연결이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "AI 다듬기까지 포함한 받아쓰기를 내 Mac, Windows PC, Android에서만 돌리고 싶다면 강력한 무료 선택지입니다.",
          "민감한 작업 전에 보고와 화면 읽기 설정을 확인하십시오. EG-1 모델은 오픈소스가 아닙니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[EnviousWispr 웹사이트](https://enviouswispr.com/) — 기능과 다운로드, 2027년 1월 1일 확인.",
          "[Windows 페이지: 기능, 요구 사항, 버전 1.0.1](https://enviouswispr.com/windows/), 2027년 1월 1일.",
          "[개인정보 처리방침](https://enviouswispr.com/privacy-policy/) — 통계, 충돌 보고서, 다듬기 제공업체, 회사 주소, 2027년 1월 1일 확인.",
          "[이용약관](https://enviouswispr.com/terms-of-service/) — 회사와 서비스 중단 조항, 2027년 1월 1일 확인.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — 로컬 처리에 대한 개발사의 설명, 2027년 1월 1일 확인.",
          "[GitHub 저장소와 README](https://github.com/saurabhav88/EnviousWispr) — GPLv3 라이선스, 설치 단계, 개인정보 요약, 2027년 1월 1일 확인.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — 다듬기 모델의 조건, 2027년 1월 1일 확인.",
          "[릴리스](https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5) — Mac 2.6.5; [Windows](https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1) — 1.0.1."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[FluidVoice Review](/ko/power-local-llm/fluidvoice-review) — Mac용 무료 받아쓰기 앱.",
          "[VoiceInk Review](/ko/power-local-llm/voiceink-review) — 1회 결제 가격의 Mac 받아쓰기.",
          "[Superwhisper Review](/ko/power-local-llm/superwhisper-review) — 더 많은 플랫폼의 받아쓰기.",
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
