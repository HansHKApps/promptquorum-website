// EnviousWispr Review (saurabhav88/EnviousWispr, Envious Labs LLC) — slug enviouswispr-review
// Sources read 2026-12-25, no hands-on testing: enviouswispr.com (home, Android page, privacy policy, terms; robots.txt allows all), github.com/saurabhav88/EnviousWispr (README, EG-1 model license, GitHub API releases/commits).
// Mac release 2.6.4 published 2026-12-20. Free; no prices, so no currency localisation. HQ US (privacy policy postal address Shelton CT; terms: New York LLC). Stale warning OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://enviouswispr.com/",
    "nugget": {
      "angle": "usage analytics and crash reports are on by default",
      "fact": "The Mac app sends anonymous usage analytics (PostHog) and redacted crash reports (Sentry) by default; each can be switched off in Settings under Privacy, while the Android app has no in-app switch for its automatic reports.",
      "sourceUrl": "https://enviouswispr.com/privacy-policy/",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr Review: Usage Analytics Are On by Default",
    "seoTitle": "EnviousWispr Review: Usage Analytics Are On by Default",
    "intro": "[EnviousWispr](https://enviouswispr.com/) is a free dictation app for Apple Silicon Macs and Android from Envious Labs LLC; the Mac app code is GPLv3. This review is based on its website, [repository](https://github.com/saurabhav88/EnviousWispr), privacy policy and terms, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "EnviousWispr is a free GPLv3 dictation app for Macs and Android. Per the maker, audio stays on-device, but analytics and crash reports are on by default.",
    "twitterDescription": "EnviousWispr review: free on-device dictation for Mac and Android. Per the maker, audio stays local, but usage analytics and crash reports are on by default.",
    "audience": "Mac and Android users who want free, open-source dictation and want to know what the app sends out before installing.",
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
    "leadAnswerBlock": "**EnviousWispr is a free dictation app: you hold a hotkey, speak, and polished text is pasted into the app you are using.** **According to its [privacy policy](https://enviouswispr.com/privacy-policy/), audio and transcription stay on the device, but anonymous usage analytics and crash reports are on by default in the Mac app and can be switched off in Settings.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does EnviousWispr send my dictation to the maker?",
        "answer": "According to the [privacy policy](https://enviouswispr.com/privacy-policy/), no: Envious Labs does not operate a transcription server, and the automatic reports exclude audio and dictated text. The Mac app does send usage analytics to PostHog and crash reports to Sentry by default, and a cloud AI polish option sends text, never audio, to the provider you pick.",
        "bullets": [
          "Free; the Mac app code is GPLv3, while the EG-1 polish models use a separate, more restrictive license.",
          "Mac: macOS 14 or later on Apple Silicon; Android: version 13 or later, 6 GB of memory or more.",
          "Latest Mac release read: 2.6.4, published on 20 December 2026."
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
        "label": "Features According to the Maker",
        "anchor": "key-features"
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
            "text": "EnviousWispr is a free Mac and Android dictation app from Envious Labs LLC that, per the maker, transcribes on the device and offers optional AI polish."
          },
          {
            "type": "plain-terms",
            "text": "You hold a hotkey, speak, and the cleaned-up text is pasted at the cursor. Speech models run on the Mac; polish can run on the Mac too, or be sent as text to a provider you choose."
          }
        ],
        "items": [
          "Mac release [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases) was published on 20 December 2026, so no stale-project warning applies.",
          "License: the app code is [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); the EG-1 polish models are under an [own license](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) that bars bundling them into commercial products.",
          "Data: usage analytics and crash reports are on by default in the Mac app, and the Android app has no in-app switch for its reports, per the privacy policy.",
          "Company: Envious Labs LLC, Shelton, Connecticut, United States, per its privacy policy."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, repository and policies. PromptQuorum has not installed, run or benchmarked EnviousWispr; accuracy, speed and the maker’s own benchmark figures are unverified."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install EnviousWispr",
        "content": "**Check the reporting settings, the license and the polish choice before you install.**",
        "items": [
          "The [privacy policy](https://enviouswispr.com/privacy-policy/) says the Mac app sends usage analytics (PostHog) and crash reports (Sentry) by default; you can switch each off in App Settings under Privacy. The same page says the Android app has no in-app switch for its automatic reports.",
          "Cloud AI polish (OpenAI, Anthropic Claude, Google Gemini or hosted Ollama) sends the transcribed text and your custom word list, never audio, to that provider under your own account, according to the [policy](https://enviouswispr.com/privacy-policy/).",
          "Only the app code is open source. The [README](https://github.com/saurabhav88/EnviousWispr#license) says the EG-1 models are not open source and may not be redistributed or bundled into other products.",
          "The Mac app needs Apple Silicon and macOS 14 or later; Windows and iPhone versions are described as pre-release in the README. The company is an LLC, and its terms say the app may be discontinued at any time."
        ],
        "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "What Is EnviousWispr?",
        "content": [
          "**EnviousWispr is a hotkey dictation app: hold the key, speak, and text is pasted at the cursor after filler words, punctuation and numbers are cleaned up.** The Mac app also includes EnviousMeet, a beta meeting recorder with speaker labels and summaries, and a custom dictionary and snippets.",
          "Envious Labs LLC publishes it; the [privacy policy](https://enviouswispr.com/privacy-policy/) gives a postal address in Shelton, Connecticut, and the [terms](https://enviouswispr.com/terms-of-service/) describe a New York limited liability company. An Android app is on Google Play, and its source is in a [separate repository](https://github.com/Envious-Labs-LLC/EnviousWispr-Android), according to the README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**On a Mac, install the Homebrew cask or download the DMG, then grant Microphone and Accessibility permissions; on Android, use Google Play.**"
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
        "note": "The README lists Microphone and Accessibility permissions, plus Automation for the paste fallback. PromptQuorum did not check code signing."
      },
      "features": {
        "id": "key-features",
        "title": "Features According to the Maker",
        "content": [
          "**Each point comes from the website and README; none was tested.**"
        ],
        "items": [
          "**Four on-device speech models.** Parakeet Ultra (25 European languages), Cohere Large and Cohere Small (14 languages) and Whisper Large v3 Turbo (99+ languages), per the website; models are downloaded separately.",
          "**AI polish.** On the device: Apple Intelligence (macOS 26 or later), the maker’s EG-1 models, S1-mini or a local Ollama model. In the cloud: OpenAI, Anthropic Claude, Google Gemini or hosted Ollama, with your own account or key.",
          "**EnviousMeet (beta).** Records calls and in-room meetings without a bot joining, with speaker labels, notes and a local or cloud summary.",
          "**Dictionary, snippets and history.** A self-learning dictionary, saved phrases, and a history from which a dictation can be pasted again.",
          "**Android.** On-device dictation next to the keyboard you already use, with Parakeet Ultra or Cohere Small and the EG-1 Micro polish model, per the Android page."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**According to the maker, audio capture and transcription run on the device and Envious Labs does not receive dictation audio or text.** The [policy](https://enviouswispr.com/privacy-policy/) lists what is sent: usage analytics to PostHog and crash reports to Sentry (on by default on the Mac, each switchable off), model downloads from the maker’s servers, and, only if you choose a cloud polish provider, the text and your custom words to that provider.",
          "Feedback is handled separately: before you send a report from the Mac app, the message text may go through the maker’s website to TypeSafe, an AI service provider, to suggest help articles. A local diagnostics diary of recent dictations stays on the Mac regardless of the switches, and the [README](https://github.com/saurabhav88/EnviousWispr#privacy) notes that crash recovery can temporarily keep audio on disk."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum did not inspect the code or the network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy and speed.** No dictation was run. The maker publishes its own cleanup benchmark and ranks its EG-1 models first; PromptQuorum did not check those figures.",
          "**Privacy statements.** The claims that audio and text never reach the maker were not checked against network traffic.",
          "**Android, EnviousMeet and the pre-release ports.** None of these was installed or inspected."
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
        "note": "Check current license and platforms on each project’s own page; none of these was tested side by side."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is EnviousWispr free?",
            "a": "Yes, according to the website: free, with no account and no subscription; the Mac app code is GPLv3. A cloud polish provider you connect bills you under your own account."
          },
          {
            "q": "Can I turn off the usage analytics?",
            "a": "On the Mac, yes: the privacy policy says usage metrics and crash reports can each be switched off in App Settings under Privacy. For Android, the policy says there is currently no in-app switch."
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
          "EnviousWispr suits Mac and Android users who want free, source-available dictation with on-device speech models and are willing to switch off the default analytics and crash reports and to accept that the EG-1 models are not open source.",
          "The reservations: PromptQuorum did not test it, the maker’s benchmark claims are unverified, reporting is on by default, and the maker may discontinue the app at any time according to its terms."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[EnviousWispr website](https://enviouswispr.com/) — features and downloads, read 25 December 2026.",
          "[Privacy policy](https://enviouswispr.com/privacy-policy/) — analytics, crash reports, polish providers and company address, read 25 December 2026.",
          "[Terms of service](https://enviouswispr.com/terms-of-service/) — company and discontinuation clause, read 25 December 2026.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — maker’s explanation of local processing, read 25 December 2026.",
          "[GitHub repository and README](https://github.com/saurabhav88/EnviousWispr) — GPLv3 license, install steps and privacy summary, read 25 December 2026.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — terms for the polish models, read 25 December 2026.",
          "[Releases](https://github.com/saurabhav88/EnviousWispr/releases) — Mac version 2.6.4, read 25 December 2026."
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
      "headline": "EnviousWispr Review: Usage Analytics Are On by Default",
      "description": "EnviousWispr is a free GPLv3 dictation app for Macs and Android. Per the maker, audio stays on-device, but analytics and crash reports are on by default.",
      "url": "https://www.promptquorum.com/power-local-llm/enviouswispr-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr im Check: Nutzungsdaten standardmäßig an",
    "seoTitle": "EnviousWispr im Check: Nutzungsdaten standardmäßig an",
    "intro": "[EnviousWispr](https://enviouswispr.com/) ist eine kostenlose Diktier-App für Macs mit Apple Silicon und für Android von Envious Labs LLC; der Code der Mac-App steht unter GPLv3. Diese Übersicht stützt sich auf Website, [Repository](https://github.com/saurabhav88/EnviousWispr), Datenschutzerklärung und Nutzungsbedingungen, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "EnviousWispr: kostenlose GPLv3-Diktier-App für Mac und Android. Laut Hersteller bleibt Audio lokal, Statistik und Absturzberichte sind standardmäßig aktiv.",
    "twitterDescription": "EnviousWispr: kostenloses Diktat auf dem Gerät für Mac und Android. Laut Hersteller bleibt Audio lokal, Nutzungsstatistik und Absturzberichte sind aber standardmäßig an.",
    "audience": "Mac- und Android-Nutzer, die kostenloses Open-Source-Diktat wollen und vor der Installation wissen möchten, was die App nach außen sendet.",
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
    "leadAnswerBlock": "**EnviousWispr ist eine kostenlose Diktier-App: Sie halten eine Tastenkombination, sprechen, und aufbereiteter Text wird in die aktive App eingefügt.** **Laut [Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) bleiben Audio und Transkription auf dem Gerät, doch anonyme Nutzungsstatistik und Absturzberichte sind in der Mac-App standardmäßig an und lassen sich in den Einstellungen abschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet EnviousWispr mein Diktat an den Hersteller?",
        "answer": "Laut [Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) nein: Envious Labs betreibt keinen Transkriptionsserver, und die automatischen Berichte schließen Audio und diktierten Text aus. Die Mac-App sendet aber standardmäßig Nutzungsstatistik an PostHog und Absturzberichte an Sentry, und eine Cloud-KI-Aufbereitung sendet Text, nie Audio, an den gewählten Anbieter.",
        "bullets": [
          "Kostenlos; der Code der Mac-App steht unter GPLv3, die EG-1-Aufbereitungsmodelle haben eine eigene, restriktivere Lizenz.",
          "Mac: ab macOS 14 mit Apple Silicon; Android: ab Version 13, 6 GB Arbeitsspeicher oder mehr.",
          "Zuletzt gelesene Mac-Version: 2.6.4, veröffentlicht am 20. Dezember 2026."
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
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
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
            "text": "EnviousWispr ist eine kostenlose Diktier-App von Envious Labs LLC für Mac und Android, die laut Hersteller auf dem Gerät transkribiert und optionale KI-Aufbereitung bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten eine Tastenkombination, sprechen, und der bereinigte Text wird am Cursor eingefügt. Sprachmodelle laufen auf dem Mac; die Aufbereitung kann ebenfalls dort laufen oder als Text an einen gewählten Anbieter gehen."
          }
        ],
        "items": [
          "Die Mac-Version [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases) erschien am 20. Dezember 2026; eine Warnung vor einem veralteten Projekt gilt daher nicht.",
          "Lizenz: Der App-Code steht unter [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); die EG-1-Aufbereitungsmodelle haben eine [eigene Lizenz](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt), die das Einbinden in kommerzielle Produkte untersagt.",
          "Daten: Laut Datenschutzerklärung sind Nutzungsstatistik und Absturzberichte in der Mac-App standardmäßig an, und die Android-App hat keinen Schalter dafür.",
          "Unternehmen: Envious Labs LLC, Shelton, Connecticut, USA, laut Datenschutzerklärung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basiert auf Website, Repository und Richtlinien. PromptQuorum hat EnviousWispr nicht installiert, ausgeführt oder gemessen; Genauigkeit, Tempo und die Benchmark-Werte des Herstellers sind ungeprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von EnviousWispr",
        "content": "**Prüfen Sie vor der Installation die Berichts-Einstellungen, die Lizenz und die Wahl der Aufbereitung.**",
        "items": [
          "Laut [Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) sendet die Mac-App standardmäßig Nutzungsstatistik (PostHog) und Absturzberichte (Sentry); beides lässt sich in den App-Einstellungen unter Datenschutz einzeln abschalten. Dieselbe Seite sagt, die Android-App habe keinen Schalter für ihre automatischen Berichte.",
          "Die Cloud-KI-Aufbereitung (OpenAI, Anthropic Claude, Google Gemini oder gehostetes Ollama) sendet laut [Erklärung](https://enviouswispr.com/privacy-policy/) den transkribierten Text und Ihre eigene Wortliste, nie Audio, unter Ihrem eigenen Konto an den Anbieter.",
          "Nur der App-Code ist Open Source. Laut [README](https://github.com/saurabhav88/EnviousWispr#license) sind die EG-1-Modelle nicht Open Source und dürfen weder weiterverteilt noch in andere Produkte eingebunden werden.",
          "Die Mac-App braucht Apple Silicon und macOS 14 oder neuer; Windows- und iPhone-Versionen nennt das README Vorabversionen. Das Unternehmen ist eine LLC, und laut Nutzungsbedingungen kann die App jederzeit eingestellt werden."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "Was ist EnviousWispr?",
        "content": [
          "**EnviousWispr ist eine Diktier-App mit Tastenkürzel: Taste halten, sprechen, und der Text wird nach Bereinigung von Füllwörtern, Satzzeichen und Zahlen am Cursor eingefügt.** Die Mac-App enthält außerdem EnviousMeet, einen Meeting-Rekorder in der Beta mit Sprecherzuordnung und Zusammenfassungen, sowie ein eigenes Wörterbuch und Textbausteine.",
          "Envious Labs LLC veröffentlicht sie; die [Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) nennt eine Postadresse in Shelton, Connecticut, und die [Nutzungsbedingungen](https://enviouswispr.com/terms-of-service/) beschreiben eine Limited Liability Company aus New York. Laut README gibt es eine Android-App bei Google Play, deren Quellcode in einem [eigenen Repository](https://github.com/Envious-Labs-LLC/EnviousWispr-Android) liegt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Auf dem Mac installieren Sie den Homebrew-Cask oder laden das DMG und erteilen Mikrofon- und Bedienungshilfen-Rechte; unter Android nutzen Sie Google Play.**"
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
        "note": "Das README nennt die Rechte Mikrofon und Bedienungshilfen, dazu Automation für den Einfüge-Ersatzweg. PromptQuorum hat die Code-Signierung nicht geprüft."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": [
          "**Jeder Punkt stammt aus Website und README; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Vier Sprachmodelle auf dem Gerät.** Parakeet Ultra (25 europäische Sprachen), Cohere Large und Cohere Small (14 Sprachen) und Whisper Large v3 Turbo (über 99 Sprachen), laut Website; die Modelle werden separat geladen.",
          "**KI-Aufbereitung.** Auf dem Gerät: Apple Intelligence (ab macOS 26), die EG-1-Modelle des Herstellers, S1-mini oder ein lokales Ollama-Modell. In der Cloud: OpenAI, Anthropic Claude, Google Gemini oder gehostetes Ollama, mit eigenem Konto oder Schlüssel.",
          "**EnviousMeet (Beta).** Nimmt Anrufe und Besprechungen im Raum ohne Bot auf, mit Sprecherzuordnung, Notizen und einer lokalen oder Cloud-Zusammenfassung.",
          "**Wörterbuch, Textbausteine und Verlauf.** Ein lernendes Wörterbuch, gespeicherte Phrasen und ein Verlauf, aus dem sich ein Diktat erneut einfügen lässt.",
          "**Android.** Diktat auf dem Gerät neben der gewohnten Tastatur, mit Parakeet Ultra oder Cohere Small und dem Aufbereitungsmodell EG-1 Micro, laut Android-Seite."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut Hersteller laufen Audioaufnahme und Transkription auf dem Gerät, und Envious Labs erhält weder Diktat-Audio noch Text.** Die [Erklärung](https://enviouswispr.com/privacy-policy/) listet, was gesendet wird: Nutzungsstatistik an PostHog und Absturzberichte an Sentry (auf dem Mac standardmäßig an, jeweils abschaltbar), Modell-Downloads von den Servern des Herstellers und, nur bei Wahl eines Cloud-Anbieters, der Text samt Ihrer Wörter an diesen Anbieter.",
          "Feedback läuft getrennt: Vor dem Senden eines Berichts aus der Mac-App kann der Nachrichtentext über die Website des Herstellers an TypeSafe, einen KI-Dienstleister, gehen, um Hilfeartikel vorzuschlagen. Ein lokales Diagnose-Protokoll der letzten Diktate bleibt unabhängig von den Schaltern auf dem Mac, und laut [README](https://github.com/saurabhav88/EnviousWispr#privacy) kann die Absturzwiederherstellung Audio vorübergehend auf der Platte behalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers. PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Genauigkeit und Tempo.** Wir haben nichts diktiert. Der Hersteller veröffentlicht einen eigenen Benchmark zur Textbereinigung und setzt seine EG-1-Modelle auf Platz eins; PromptQuorum hat diese Werte nicht geprüft.",
          "**Datenschutzangaben.** Die Aussagen, dass Audio und Text den Hersteller nie erreichen, wurden nicht am Netzwerkverkehr geprüft.",
          "**Android, EnviousMeet und die Vorabversionen.** Nichts davon wurde installiert oder untersucht."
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
        "note": "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keine davon wurde im direkten Vergleich getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist EnviousWispr kostenlos?",
            "a": "Ja, laut Website: kostenlos, ohne Account und ohne Abo; der Code der Mac-App steht unter GPLv3. Ein Cloud-Anbieter für die Aufbereitung rechnet unter Ihrem eigenen Konto ab."
          },
          {
            "q": "Kann ich die Nutzungsstatistik abschalten?",
            "a": "Auf dem Mac ja: Laut Datenschutzerklärung lassen sich Nutzungsdaten und Absturzberichte in den App-Einstellungen unter Datenschutz einzeln abschalten. Für Android nennt die Erklärung derzeit keinen Schalter in der App."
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
          "EnviousWispr passt zu Mac- und Android-Nutzern, die kostenloses Diktat mit offenem App-Code und Sprachmodellen auf dem Gerät wollen, bereit sind, die Standard-Statistik und die Absturzberichte abzuschalten, und akzeptieren, dass die EG-1-Modelle nicht Open Source sind.",
          "Die Vorbehalte: PromptQuorum hat die App nicht getestet, die Benchmark-Angaben des Herstellers sind ungeprüft, die Berichte sind standardmäßig an, und laut Nutzungsbedingungen kann der Hersteller die App jederzeit einstellen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[EnviousWispr-Website](https://enviouswispr.com/) — Funktionen und Downloads, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://enviouswispr.com/privacy-policy/) — Statistik, Absturzberichte, Aufbereitungs-Anbieter und Firmenadresse, gelesen am 25. Dezember 2026.",
          "[Nutzungsbedingungen](https://enviouswispr.com/terms-of-service/) — Unternehmen und Einstellungsklausel, gelesen am 25. Dezember 2026.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — Erklärung des Herstellers zur lokalen Verarbeitung, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository und README](https://github.com/saurabhav88/EnviousWispr) — GPLv3-Lizenz, Installation und Datenschutz-Überblick, gelesen am 25. Dezember 2026.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — Bedingungen für die Aufbereitungsmodelle, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/saurabhav88/EnviousWispr/releases) — Mac-Version 2.6.4, gelesen am 25. Dezember 2026."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr : l’analyse d’usage est active par défaut",
    "seoTitle": "EnviousWispr : l’analyse d’usage est active par défaut",
    "intro": "[EnviousWispr](https://enviouswispr.com/) est une application de dictée gratuite pour Mac Apple Silicon et Android d’Envious Labs LLC ; le code de l’appli Mac est sous GPLv3. Cette fiche repose sur le site, le [dépôt](https://github.com/saurabhav88/EnviousWispr), la politique de confidentialité et les conditions d’utilisation, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.",
    "metaDescription": "EnviousWispr, dictée gratuite GPLv3 pour Mac et Android. Selon l’éditeur, l’audio reste local, mais statistiques et rapports de plantage sont actifs.",
    "twitterDescription": "EnviousWispr : dictée gratuite sur l’appareil pour Mac et Android. Selon l’éditeur, l’audio reste local, mais statistiques et rapports de plantage sont actifs par défaut.",
    "audience": "Les utilisateurs de Mac et d’Android qui veulent une dictée open source gratuite et veulent savoir, avant d’installer, ce que l’appli envoie à l’extérieur.",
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
    "leadAnswerBlock": "**EnviousWispr est une application de dictée gratuite : vous maintenez un raccourci, vous parlez, et le texte mis en forme est collé dans l’appli que vous utilisez.** **Selon sa [politique de confidentialité](https://enviouswispr.com/privacy-policy/), l’audio et la transcription restent sur l’appareil, mais les statistiques d’usage anonymes et les rapports de plantage sont actifs par défaut dans l’appli Mac et se désactivent dans les réglages.**",
    "quickAnswerTop": {
      "fr": {
        "question": "EnviousWispr envoie-t-il ma dictée à l’éditeur ?",
        "answer": "Selon la [politique de confidentialité](https://enviouswispr.com/privacy-policy/), non : Envious Labs n’exploite aucun serveur de transcription, et les rapports automatiques excluent l’audio et le texte dicté. L’appli Mac envoie toutefois par défaut des statistiques d’usage à PostHog et des rapports de plantage à Sentry, et le polissage par IA dans le cloud envoie du texte, jamais d’audio, au fournisseur choisi.",
        "bullets": [
          "Gratuit ; le code de l’appli Mac est sous GPLv3, tandis que les modèles de polissage EG-1 ont une licence distincte, plus restrictive.",
          "Mac : macOS 14 ou ultérieur sur Apple Silicon ; Android : version 13 ou ultérieure, 6 Go de mémoire ou plus.",
          "Dernière version Mac lue : 2.6.4, publiée le 20 décembre 2026."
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
        "label": "Fonctions selon l’éditeur",
        "anchor": "key-features"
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
            "text": "EnviousWispr est une appli de dictée gratuite d’Envious Labs LLC pour Mac et Android qui, selon l’éditeur, transcrit sur l’appareil et propose un polissage par IA facultatif."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, vous parlez, et le texte nettoyé est collé au curseur. Les modèles vocaux tournent sur le Mac ; le polissage peut aussi y tourner, ou partir sous forme de texte vers un fournisseur de votre choix."
          }
        ],
        "items": [
          "La version Mac [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases) a été publiée le 20 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.",
          "Licence : le code de l’appli est sous [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE) ; les modèles de polissage EG-1 relèvent d’une [licence propre](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) qui interdit de les intégrer à des produits commerciaux.",
          "Données : selon la politique de confidentialité, statistiques d’usage et rapports de plantage sont actifs par défaut dans l’appli Mac, et l’appli Android n’a pas d’interrupteur pour ses rapports.",
          "Entreprise : Envious Labs LLC, Shelton, Connecticut, États-Unis, selon sa politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, le dépôt et les politiques. PromptQuorum n’a ni installé, ni exécuté, ni mesuré EnviousWispr ; la précision, la vitesse et les chiffres du benchmark de l’éditeur ne sont pas vérifiés."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer EnviousWispr",
        "content": "**Vérifiez les réglages de rapports, la licence et le choix du polissage avant d’installer.**",
        "items": [
          "La [politique de confidentialité](https://enviouswispr.com/privacy-policy/) indique que l’appli Mac envoie par défaut des statistiques d’usage (PostHog) et des rapports de plantage (Sentry) ; chacun se désactive dans les réglages de l’appli, sous Confidentialité. La même page indique que l’appli Android n’a pas d’interrupteur pour ses rapports automatiques.",
          "Le polissage par IA dans le cloud (OpenAI, Anthropic Claude, Google Gemini ou Ollama hébergé) envoie, selon la [politique](https://enviouswispr.com/privacy-policy/), le texte transcrit et votre liste de mots, jamais l’audio, au fournisseur, sous votre propre compte.",
          "Seul le code de l’appli est open source. Selon le [README](https://github.com/saurabhav88/EnviousWispr#license), les modèles EG-1 ne sont pas open source et ne peuvent être ni redistribués ni intégrés à d’autres produits.",
          "L’appli Mac exige Apple Silicon et macOS 14 ou ultérieur ; le README décrit les versions Windows et iPhone comme préliminaires. L’entreprise est une LLC, et ses conditions disent que l’appli peut être abandonnée à tout moment."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a rien testé de tout cela."
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "Qu’est-ce que EnviousWispr ?",
        "content": [
          "**EnviousWispr est une appli de dictée à raccourci : maintenez la touche, parlez, et le texte est collé au curseur après nettoyage des mots de remplissage, de la ponctuation et des nombres.** L’appli Mac inclut aussi EnviousMeet, un enregistreur de réunions en bêta avec étiquettes d’intervenants et résumés, ainsi qu’un dictionnaire et des extraits de texte.",
          "Envious Labs LLC la publie ; la [politique de confidentialité](https://enviouswispr.com/privacy-policy/) donne une adresse postale à Shelton, dans le Connecticut, et les [conditions](https://enviouswispr.com/terms-of-service/) décrivent une société à responsabilité limitée de New York. Selon le README, une appli Android est disponible sur Google Play et son code source se trouve dans un [dépôt séparé](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Sur Mac, installez le cask Homebrew ou téléchargez le DMG, puis accordez les autorisations Microphone et Accessibilité ; sur Android, passez par Google Play.**"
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
        "note": "Le README liste les autorisations Microphone et Accessibilité, plus Automatisation pour le collage de secours. PromptQuorum n’a pas vérifié la signature du code."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon l’éditeur",
        "content": [
          "**Chaque point vient du site et du README ; rien n’a été testé.**"
        ],
        "items": [
          "**Quatre modèles vocaux sur l’appareil.** Parakeet Ultra (25 langues européennes), Cohere Large et Cohere Small (14 langues) et Whisper Large v3 Turbo (plus de 99 langues), selon le site ; les modèles se téléchargent séparément.",
          "**Polissage par IA.** Sur l’appareil : Apple Intelligence (macOS 26 ou ultérieur), les modèles EG-1 de l’éditeur, S1-mini ou un modèle Ollama local. Dans le cloud : OpenAI, Anthropic Claude, Google Gemini ou Ollama hébergé, avec votre compte ou votre clé.",
          "**EnviousMeet (bêta).** Enregistre appels et réunions en salle sans qu’un bot rejoigne, avec étiquettes d’intervenants, notes et résumé local ou cloud.",
          "**Dictionnaire, extraits et historique.** Un dictionnaire auto-apprenant, des phrases enregistrées et un historique d’où recoller une dictée.",
          "**Android.** Dictée sur l’appareil à côté du clavier habituel, avec Parakeet Ultra ou Cohere Small et le modèle de polissage EG-1 Micro, selon la page Android."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Selon l’éditeur, la capture audio et la transcription tournent sur l’appareil, et Envious Labs ne reçoit ni l’audio ni le texte dictés.** La [politique](https://enviouswispr.com/privacy-policy/) liste ce qui est envoyé : statistiques d’usage à PostHog et rapports de plantage à Sentry (actifs par défaut sur Mac, désactivables séparément), téléchargements de modèles depuis les serveurs de l’éditeur et, seulement si vous choisissez un fournisseur cloud, le texte et vos mots personnalisés vers ce fournisseur.",
          "Les retours sont traités à part : avant l’envoi d’un rapport depuis l’appli Mac, le texte du message peut passer par le site de l’éditeur vers TypeSafe, un prestataire d’IA, pour suggérer des articles d’aide. Un journal de diagnostic local des dernières dictées reste sur le Mac quels que soient les interrupteurs, et le [README](https://github.com/saurabhav88/EnviousWispr#privacy) note que la reprise après plantage peut garder temporairement de l’audio sur le disque."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. PromptQuorum n’a inspecté ni le code ni le trafic réseau."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision et vitesse.** Rien n’a été dicté. L’éditeur publie son propre benchmark de nettoyage et classe ses modèles EG-1 en premier ; PromptQuorum n’a pas vérifié ces chiffres.",
          "**Déclarations de confidentialité.** Les affirmations selon lesquelles audio et texte n’atteignent jamais l’éditeur n’ont pas été vérifiées dans le trafic réseau.",
          "**Android, EnviousMeet et les versions préliminaires.** Aucun de ces éléments n’a été installé ni examiné."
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
        "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucune de ces applis n’a été comparée côte à côte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "EnviousWispr est-il gratuit ?",
            "a": "Oui, selon le site : gratuit, sans compte ni abonnement ; le code de l’appli Mac est sous GPLv3. Un fournisseur cloud de polissage que vous connectez vous facture sur votre propre compte."
          },
          {
            "q": "Puis-je désactiver les statistiques d’usage ?",
            "a": "Sur Mac, oui : selon la politique de confidentialité, les statistiques d’usage et les rapports de plantage se désactivent séparément dans les réglages de l’appli, sous Confidentialité. Pour Android, la politique dit qu’il n’y a actuellement pas d’interrupteur dans l’appli."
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
          "EnviousWispr convient aux utilisateurs de Mac et d’Android qui veulent une dictée gratuite au code d’appli ouvert et à modèles vocaux sur l’appareil, acceptent de désactiver les statistiques et rapports par défaut et admettent que les modèles EG-1 ne sont pas open source.",
          "Les réserves : PromptQuorum ne l’a pas testé, les chiffres de benchmark de l’éditeur ne sont pas vérifiés, les rapports sont actifs par défaut, et selon ses conditions l’éditeur peut abandonner l’appli à tout moment."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’EnviousWispr](https://enviouswispr.com/) — fonctions et téléchargements, lu le 25 décembre 2026.",
          "[Politique de confidentialité](https://enviouswispr.com/privacy-policy/) — statistiques, rapports de plantage, fournisseurs de polissage et adresse de l’entreprise, lu le 25 décembre 2026.",
          "[Conditions d’utilisation](https://enviouswispr.com/terms-of-service/) — entreprise et clause d’arrêt, lu le 25 décembre 2026.",
          "[Why Offline ?](https://enviouswispr.com/why-offline/) — explication de l’éditeur sur le traitement local, lu le 25 décembre 2026.",
          "[Dépôt GitHub et README](https://github.com/saurabhav88/EnviousWispr) — licence GPLv3, installation et résumé de confidentialité, lu le 25 décembre 2026.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — conditions des modèles de polissage, lu le 25 décembre 2026.",
          "[Versions](https://github.com/saurabhav88/EnviousWispr/releases) — version Mac 2.6.4, lu le 25 décembre 2026."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr: las métricas de uso vienen activadas",
    "seoTitle": "EnviousWispr: las métricas de uso vienen activadas",
    "intro": "[EnviousWispr](https://enviouswispr.com/) es una app de dictado gratuita para Mac con Apple Silicon y Android de Envious Labs LLC; el código de la app de Mac es GPLv3. Esta reseña se basa en el sitio web, el [repositorio](https://github.com/saurabhav88/EnviousWispr), la política de privacidad y los términos, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "EnviousWispr, dictado gratuito GPLv3 para Mac y Android. Según el desarrollador el audio es local, pero métricas e informes de fallos vienen activados.",
    "twitterDescription": "Reseña de EnviousWispr: dictado gratuito en el dispositivo para Mac y Android. Según el desarrollador el audio es local, pero métricas de uso e informes de fallos vienen activados.",
    "audience": "Usuarios de Mac y Android que quieren dictado gratuito y de código abierto y quieren saber, antes de instalar, qué envía la app al exterior.",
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
    "leadAnswerBlock": "**EnviousWispr es una app de dictado gratuita: mantienes un atajo, hablas y el texto pulido se pega en la app que estás usando.** **Según su [política de privacidad](https://enviouswispr.com/privacy-policy/), el audio y la transcripción se quedan en el dispositivo, pero las métricas de uso anónimas y los informes de fallos vienen activados en la app de Mac y se pueden desactivar en los ajustes.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿EnviousWispr envía mi dictado al desarrollador?",
        "answer": "Según la [política de privacidad](https://enviouswispr.com/privacy-policy/), no: Envious Labs no opera un servidor de transcripción, y los informes automáticos excluyen el audio y el texto dictado. Eso sí, la app de Mac envía por defecto métricas de uso a PostHog e informes de fallos a Sentry, y el pulido con IA en la nube envía texto, nunca audio, al proveedor que elijas.",
        "bullets": [
          "Gratis; el código de la app de Mac es GPLv3, mientras que los modelos de pulido EG-1 tienen una licencia propia más restrictiva.",
          "Mac: macOS 14 o posterior con Apple Silicon; Android: versión 13 o posterior, 6 GB de memoria o más.",
          "Última versión de Mac leída: 2.6.4, publicada el 20 de diciembre de 2026."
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
        "label": "Funciones según el desarrollador",
        "anchor": "key-features"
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
            "text": "EnviousWispr es una app de dictado gratuita de Envious Labs LLC para Mac y Android que, según el desarrollador, transcribe en el dispositivo y ofrece pulido con IA opcional."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes un atajo, hablas y el texto limpio se pega en el cursor. Los modelos de voz se ejecutan en el Mac; el pulido también puede hacerlo, o enviarse como texto a un proveedor que elijas."
          }
        ],
        "items": [
          "La versión de Mac [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases) se publicó el 20 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: el código de la app es [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); los modelos de pulido EG-1 tienen una [licencia propia](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) que prohíbe integrarlos en productos comerciales.",
          "Datos: según la política de privacidad, las métricas de uso y los informes de fallos vienen activados en la app de Mac, y la app de Android no tiene interruptor para sus informes.",
          "Empresa: Envious Labs LLC, Shelton, Connecticut, Estados Unidos, según su política de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, el repositorio y las políticas. PromptQuorum no ha instalado, ejecutado ni medido EnviousWispr; la precisión, la velocidad y las cifras del benchmark del desarrollador no están verificadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar EnviousWispr",
        "content": "**Revisa los ajustes de informes, la licencia y la opción de pulido antes de instalar.**",
        "items": [
          "La [política de privacidad](https://enviouswispr.com/privacy-policy/) dice que la app de Mac envía por defecto métricas de uso (PostHog) e informes de fallos (Sentry); cada uno se desactiva en los ajustes de la app, en Privacidad. La misma página dice que la app de Android no tiene interruptor para sus informes automáticos.",
          "El pulido con IA en la nube (OpenAI, Anthropic Claude, Google Gemini u Ollama alojado) envía, según la [política](https://enviouswispr.com/privacy-policy/), el texto transcrito y tu lista de palabras, nunca audio, al proveedor y con tu propia cuenta.",
          "Solo el código de la app es de código abierto. Según el [README](https://github.com/saurabhav88/EnviousWispr#license), los modelos EG-1 no son de código abierto y no pueden redistribuirse ni integrarse en otros productos.",
          "La app de Mac exige Apple Silicon y macOS 14 o posterior; el README describe las versiones de Windows e iPhone como preliminares. La empresa es una LLC y sus términos dicen que la app puede discontinuarse en cualquier momento."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no probó nada de esto."
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "¿Qué es EnviousWispr?",
        "content": [
          "**EnviousWispr es una app de dictado con atajo: mantén la tecla, habla y el texto se pega en el cursor tras limpiar muletillas, puntuación y números.** La app de Mac incluye además EnviousMeet, un grabador de reuniones en beta con etiquetas de hablantes y resúmenes, y un diccionario propio y fragmentos de texto.",
          "La publica Envious Labs LLC; la [política de privacidad](https://enviouswispr.com/privacy-policy/) da una dirección postal en Shelton, Connecticut, y los [términos](https://enviouswispr.com/terms-of-service/) describen una sociedad de responsabilidad limitada de Nueva York. Según el README, hay una app de Android en Google Play y su código está en un [repositorio aparte](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**En Mac instala el cask de Homebrew o descarga el DMG y concede los permisos de Micrófono y Accesibilidad; en Android usa Google Play.**"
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
        "note": "El README lista los permisos de Micrófono y Accesibilidad, más Automatización para el pegado alternativo. PromptQuorum no comprobó la firma del código."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el desarrollador",
        "content": [
          "**Cada punto procede del sitio web y del README; nada se probó.**"
        ],
        "items": [
          "**Cuatro modelos de voz en el dispositivo.** Parakeet Ultra (25 idiomas europeos), Cohere Large y Cohere Small (14 idiomas) y Whisper Large v3 Turbo (más de 99 idiomas), según el sitio; los modelos se descargan aparte.",
          "**Pulido con IA.** En el dispositivo: Apple Intelligence (macOS 26 o posterior), los modelos EG-1 del desarrollador, S1-mini o un modelo local de Ollama. En la nube: OpenAI, Anthropic Claude, Google Gemini u Ollama alojado, con tu cuenta o clave.",
          "**EnviousMeet (beta).** Graba llamadas y reuniones presenciales sin que se una un bot, con etiquetas de hablantes, notas y un resumen local o en la nube.",
          "**Diccionario, fragmentos e historial.** Un diccionario que aprende, frases guardadas y un historial desde el que volver a pegar un dictado.",
          "**Android.** Dictado en el dispositivo junto al teclado habitual, con Parakeet Ultra o Cohere Small y el modelo de pulido EG-1 Micro, según la página de Android."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**Según el desarrollador, la captura de audio y la transcripción se ejecutan en el dispositivo, y Envious Labs no recibe el audio ni el texto dictados.** La [política](https://enviouswispr.com/privacy-policy/) enumera lo que se envía: métricas de uso a PostHog e informes de fallos a Sentry (activados por defecto en Mac, cada uno desactivable), descargas de modelos desde los servidores del desarrollador y, solo si eliges un proveedor de nube, el texto y tus palabras personalizadas a ese proveedor.",
          "Los comentarios se tratan aparte: antes de enviar un informe desde la app de Mac, el texto del mensaje puede pasar por el sitio del desarrollador a TypeSafe, un proveedor de IA, para sugerir artículos de ayuda. Un registro de diagnóstico local de los últimos dictados se queda en el Mac independientemente de los interruptores, y el [README](https://github.com/saurabhav88/EnviousWispr#privacy) señala que la recuperación tras un fallo puede conservar audio temporalmente en el disco."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no inspeccionó el código ni el tráfico de red."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión y velocidad.** No se dictó nada. El desarrollador publica su propio benchmark de limpieza y coloca sus modelos EG-1 primeros; PromptQuorum no comprobó esas cifras.",
          "**Declaraciones de privacidad.** Las afirmaciones de que el audio y el texto nunca llegan al desarrollador no se contrastaron con el tráfico de red.",
          "**Android, EnviousMeet y las versiones preliminares.** Nada de esto se instaló ni se examinó."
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
        "note": "Comprueba la licencia y las plataformas en la página de cada proyecto; ninguna se probó en paralelo."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿EnviousWispr es gratis?",
            "a": "Sí, según el sitio: gratis, sin cuenta ni suscripción; el código de la app de Mac es GPLv3. Un proveedor de nube para el pulido que conectes te factura con tu propia cuenta."
          },
          {
            "q": "¿Puedo desactivar las métricas de uso?",
            "a": "En Mac, sí: según la política de privacidad, las métricas de uso y los informes de fallos se desactivan por separado en los ajustes de la app, en Privacidad. Para Android, la política dice que actualmente no hay interruptor en la app."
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
          "EnviousWispr encaja con usuarios de Mac y Android que quieren dictado gratuito con código de app abierto y modelos de voz en el dispositivo, están dispuestos a desactivar las métricas e informes por defecto y aceptan que los modelos EG-1 no son de código abierto.",
          "Las reservas: PromptQuorum no lo probó, las cifras de benchmark del desarrollador no están verificadas, los informes vienen activados y, según sus términos, el desarrollador puede discontinuar la app en cualquier momento."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de EnviousWispr](https://enviouswispr.com/) — funciones y descargas, leído el 25 de diciembre de 2026.",
          "[Política de privacidad](https://enviouswispr.com/privacy-policy/) — métricas, informes de fallos, proveedores de pulido y dirección de la empresa, leído el 25 de diciembre de 2026.",
          "[Términos de servicio](https://enviouswispr.com/terms-of-service/) — empresa y cláusula de discontinuación, leído el 25 de diciembre de 2026.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — explicación del desarrollador sobre el procesamiento local, leído el 25 de diciembre de 2026.",
          "[Repositorio de GitHub y README](https://github.com/saurabhav88/EnviousWispr) — licencia GPLv3, instalación y resumen de privacidad, leído el 25 de diciembre de 2026.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — condiciones de los modelos de pulido, leído el 25 de diciembre de 2026.",
          "[Versiones](https://github.com/saurabhav88/EnviousWispr/releases) — versión de Mac 2.6.4, leído el 25 de diciembre de 2026."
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr: métricas de uso vêm ativadas por padrão",
    "seoTitle": "EnviousWispr: métricas de uso vêm ativadas por padrão",
    "intro": "O [EnviousWispr](https://enviouswispr.com/) é um app de ditado gratuito para Macs com Apple Silicon e Android da Envious Labs LLC; o código do app de Mac é GPLv3. Esta análise se baseia no site, no [repositório](https://github.com/saurabhav88/EnviousWispr), na política de privacidade e nos termos, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem o testou.",
    "metaDescription": "EnviousWispr, ditado gratuito GPLv3 para Mac e Android. Segundo o desenvolvedor, o áudio fica local, mas métricas e relatórios de falhas vêm ativados.",
    "twitterDescription": "EnviousWispr: ditado gratuito no dispositivo para Mac e Android. Segundo o desenvolvedor, o áudio fica local, mas métricas de uso e relatórios de falhas vêm ativados por padrão.",
    "audience": "Usuários de Mac e Android que querem ditado gratuito e de código aberto e querem saber, antes de instalar, o que o app envia para fora.",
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
    "leadAnswerBlock": "**O EnviousWispr é um app de ditado gratuito: você segura um atalho, fala, e o texto polido é colado no app que você está usando.** **Segundo a [política de privacidade](https://enviouswispr.com/privacy-policy/), o áudio e a transcrição ficam no dispositivo, mas as métricas de uso anônimas e os relatórios de falhas vêm ativados no app de Mac e podem ser desligados nas configurações.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O EnviousWispr envia meu ditado ao desenvolvedor?",
        "answer": "Segundo a [política de privacidade](https://enviouswispr.com/privacy-policy/), não: a Envious Labs não opera um servidor de transcrição, e os relatórios automáticos excluem o áudio e o texto ditado. O app de Mac, porém, envia por padrão métricas de uso ao PostHog e relatórios de falhas ao Sentry, e o polimento com IA na nuvem envia texto, nunca áudio, ao provedor que você escolher.",
        "bullets": [
          "Gratuito; o código do app de Mac é GPLv3, enquanto os modelos de polimento EG-1 têm uma licença própria, mais restritiva.",
          "Mac: macOS 14 ou posterior com Apple Silicon; Android: versão 13 ou posterior, 6 GB de memória ou mais.",
          "Última versão do Mac lida: 2.6.4, publicada em 20 de dezembro de 2026."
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
        "label": "Recursos segundo o desenvolvedor",
        "anchor": "key-features"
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
            "text": "O EnviousWispr é um app de ditado gratuito da Envious Labs LLC para Mac e Android que, segundo o desenvolvedor, transcreve no dispositivo e oferece polimento com IA opcional."
          },
          {
            "type": "plain-terms",
            "text": "Você segura um atalho, fala, e o texto limpo é colado no cursor. Os modelos de voz rodam no Mac; o polimento também pode rodar lá, ou ser enviado como texto a um provedor que você escolher."
          }
        ],
        "items": [
          "A versão do Mac [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases) foi publicada em 20 de dezembro de 2026, portanto não se aplica aviso de projeto abandonado.",
          "Licença: o código do app é [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE); os modelos de polimento EG-1 têm uma [licença própria](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) que proíbe incorporá-los a produtos comerciais.",
          "Dados: segundo a política de privacidade, métricas de uso e relatórios de falhas vêm ativados no app de Mac, e o app de Android não tem chave para seus relatórios.",
          "Empresa: Envious Labs LLC, Shelton, Connecticut, Estados Unidos, segundo sua política de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no repositório e nas políticas. O PromptQuorum não instalou, executou nem mediu o EnviousWispr; precisão, velocidade e os números do benchmark do desenvolvedor não foram verificados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o EnviousWispr",
        "content": "**Confira as configurações de relatórios, a licença e a escolha do polimento antes de instalar.**",
        "items": [
          "A [política de privacidade](https://enviouswispr.com/privacy-policy/) diz que o app de Mac envia por padrão métricas de uso (PostHog) e relatórios de falhas (Sentry); cada um pode ser desligado nas configurações do app, em Privacidade. A mesma página diz que o app de Android não tem chave para seus relatórios automáticos.",
          "O polimento com IA na nuvem (OpenAI, Anthropic Claude, Google Gemini ou Ollama hospedado) envia, segundo a [política](https://enviouswispr.com/privacy-policy/), o texto transcrito e sua lista de palavras, nunca áudio, ao provedor, com a sua própria conta.",
          "Só o código do app é de código aberto. Segundo o [README](https://github.com/saurabhav88/EnviousWispr#license), os modelos EG-1 não são de código aberto e não podem ser redistribuídos nem incorporados a outros produtos.",
          "O app de Mac exige Apple Silicon e macOS 14 ou posterior; o README descreve as versões de Windows e iPhone como preliminares. A empresa é uma LLC, e seus termos dizem que o app pode ser descontinuado a qualquer momento."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não testou nada disso."
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "O que é o EnviousWispr?",
        "content": [
          "**O EnviousWispr é um app de ditado com atalho: segure a tecla, fale, e o texto é colado no cursor depois de limpar vícios de fala, pontuação e números.** O app de Mac inclui ainda o EnviousMeet, um gravador de reuniões em beta com rótulos de falantes e resumos, além de dicionário próprio e trechos de texto.",
          "Quem o publica é a Envious Labs LLC; a [política de privacidade](https://enviouswispr.com/privacy-policy/) traz um endereço postal em Shelton, Connecticut, e os [termos](https://enviouswispr.com/terms-of-service/) descrevem uma sociedade de responsabilidade limitada de Nova York. Segundo o README, há um app de Android no Google Play e seu código está em um [repositório separado](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**No Mac, instale o cask do Homebrew ou baixe o DMG e conceda as permissões de Microfone e Acessibilidade; no Android, use o Google Play.**"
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
        "note": "O README lista as permissões de Microfone e Acessibilidade, mais Automação para a colagem alternativa. O PromptQuorum não verificou a assinatura do código."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo o desenvolvedor",
        "content": [
          "**Cada ponto vem do site e do README; nada foi testado.**"
        ],
        "items": [
          "**Quatro modelos de voz no dispositivo.** Parakeet Ultra (25 idiomas europeus), Cohere Large e Cohere Small (14 idiomas) e Whisper Large v3 Turbo (mais de 99 idiomas), segundo o site; os modelos são baixados à parte.",
          "**Polimento com IA.** No dispositivo: Apple Intelligence (macOS 26 ou posterior), os modelos EG-1 do desenvolvedor, S1-mini ou um modelo local do Ollama. Na nuvem: OpenAI, Anthropic Claude, Google Gemini ou Ollama hospedado, com sua conta ou chave.",
          "**EnviousMeet (beta).** Grava chamadas e reuniões presenciais sem que um bot entre, com rótulos de falantes, notas e resumo local ou na nuvem.",
          "**Dicionário, trechos e histórico.** Um dicionário que aprende, frases salvas e um histórico de onde se pode colar um ditado de novo.",
          "**Android.** Ditado no dispositivo ao lado do teclado habitual, com Parakeet Ultra ou Cohere Small e o modelo de polimento EG-1 Micro, segundo a página do Android."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**Segundo o desenvolvedor, a captura de áudio e a transcrição rodam no dispositivo, e a Envious Labs não recebe o áudio nem o texto ditado.** A [política](https://enviouswispr.com/privacy-policy/) lista o que é enviado: métricas de uso ao PostHog e relatórios de falhas ao Sentry (ativados por padrão no Mac, cada um desligável), downloads de modelos dos servidores do desenvolvedor e, só se você escolher um provedor de nuvem, o texto e suas palavras personalizadas a esse provedor.",
          "O feedback é tratado à parte: antes de enviar um relatório pelo app de Mac, o texto da mensagem pode passar pelo site do desenvolvedor até a TypeSafe, um provedor de IA, para sugerir artigos de ajuda. Um registro de diagnóstico local dos últimos ditados fica no Mac independentemente das chaves, e o [README](https://github.com/saurabhav88/EnviousWispr#privacy) observa que a recuperação após falha pode manter áudio temporariamente no disco."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o código nem o tráfego de rede."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão e velocidade.** Nada foi ditado. O desenvolvedor publica seu próprio benchmark de limpeza e põe seus modelos EG-1 em primeiro; o PromptQuorum não verificou esses números.",
          "**Declarações de privacidade.** As afirmações de que áudio e texto nunca chegam ao desenvolvedor não foram conferidas no tráfego de rede.",
          "**Android, EnviousMeet e as versões preliminares.** Nada disso foi instalado nem examinado."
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
        "note": "Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O EnviousWispr é gratuito?",
            "a": "Sim, segundo o site: gratuito, sem conta nem assinatura; o código do app de Mac é GPLv3. Um provedor de nuvem de polimento que você conectar cobra na sua própria conta."
          },
          {
            "q": "Posso desligar as métricas de uso?",
            "a": "No Mac, sim: segundo a política de privacidade, as métricas de uso e os relatórios de falhas podem ser desligados separadamente nas configurações do app, em Privacidade. Para o Android, a política diz que atualmente não há chave no app."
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
          "O EnviousWispr serve para usuários de Mac e Android que querem ditado gratuito com código de app aberto e modelos de voz no dispositivo, aceitam desligar as métricas e os relatórios padrão e admitem que os modelos EG-1 não são de código aberto.",
          "As ressalvas: o PromptQuorum não o testou, os números de benchmark do desenvolvedor não foram verificados, os relatórios vêm ativados e, segundo seus termos, o desenvolvedor pode descontinuar o app a qualquer momento."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do EnviousWispr](https://enviouswispr.com/) — recursos e downloads, lido em 25 de dezembro de 2026.",
          "[Política de privacidade](https://enviouswispr.com/privacy-policy/) — métricas, relatórios de falhas, provedores de polimento e endereço da empresa, lido em 25 de dezembro de 2026.",
          "[Termos de serviço](https://enviouswispr.com/terms-of-service/) — empresa e cláusula de descontinuação, lido em 25 de dezembro de 2026.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — explicação do desenvolvedor sobre o processamento local, lido em 25 de dezembro de 2026.",
          "[Repositório no GitHub e README](https://github.com/saurabhav88/EnviousWispr) — licença GPLv3, instalação e resumo de privacidade, lido em 25 de dezembro de 2026.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — condições dos modelos de polimento, lido em 25 de dezembro de 2026.",
          "[Versões](https://github.com/saurabhav88/EnviousWispr/releases) — versão do Mac 2.6.4, lido em 25 de dezembro de 2026."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr レビュー：利用統計は初期状態でオン",
    "seoTitle": "EnviousWispr レビュー：利用統計は初期状態でオン",
    "intro": "[EnviousWispr](https://enviouswispr.com/)は、Envious Labs LLCが公開する、Apple Silicon搭載MacとAndroid向けの無料音声入力アプリで、Mac版のコードはGPLv3です。このレビューは公式サイト、[リポジトリ](https://github.com/saurabhav88/EnviousWispr)、プライバシーポリシー、利用規約を2026年12月25日に確認した内容に基づき、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "EnviousWisprはApple Silicon搭載MacとAndroid向けのGPLv3無料音声入力アプリ。開発元によると音声は端末内に留まりますが、利用統計とクラッシュレポートは初期状態でオンです。",
    "twitterDescription": "EnviousWisprレビュー：MacとAndroid向けの無料の端末内音声入力。開発元によると音声は端末内に留まりますが、利用統計とクラッシュレポートは初期状態でオンです。",
    "audience": "無料のオープンソース音声入力を探すMac・Androidユーザーで、導入前にアプリが外部へ何を送るかを知りたい方。",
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
    "leadAnswerBlock": "**EnviousWisprは無料の音声入力アプリで、ホットキーを押したまま話すと、整えられたテキストが使用中のアプリに貼り付けられます。** **[プライバシーポリシー](https://enviouswispr.com/privacy-policy/)によると、音声と文字起こしは端末内に留まりますが、Mac版では匿名の利用統計とクラッシュレポートが初期状態でオンで、設定からオフにできます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "EnviousWisprは音声入力の内容を開発元へ送りますか？",
        "answer": "[プライバシーポリシー](https://enviouswispr.com/privacy-policy/)によると、送りません。Envious Labsは文字起こしサーバーを運用しておらず、自動レポートには音声と入力テキストが含まれません。ただしMac版は既定で利用統計をPostHogへ、クラッシュレポートをSentryへ送ります。クラウドAI整形を選ぶと、音声ではなくテキストが選んだ提供元へ送られます。",
        "bullets": [
          "無料。Mac版アプリのコードはGPLv3で、EG-1整形モデルには別の、より制限の強いライセンスがあります。",
          "Mac：Apple Silicon搭載でmacOS 14以降、Android：バージョン13以降でメモリ6 GB以上。",
          "確認したMac版の最新リリース：2.6.4（2026年12月20日公開）。"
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
        "label": "開発元が示す機能",
        "anchor": "key-features"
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
            "text": "EnviousWisprは、開発元によると端末上で文字起こしを行い、任意でAI整形も使える、Envious Labs LLCの無料のMac・Android向け音声入力アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ホットキーを押したまま話すと、整えたテキストがカーソル位置に貼り付けられます。音声モデルはMac上で動き、整形もMac上で動かすか、選んだ提供元へテキストとして送るかを選べます。"
          }
        ],
        "items": [
          "Mac版[2.6.4](https://github.com/saurabhav88/EnviousWispr/releases)は2026年12月20日に公開されたため、放置プロジェクトの警告は該当しません。",
          "ライセンス：アプリのコードは[GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)です。EG-1整形モデルは、商用製品への組み込みを禁じる[独自のライセンス](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt)です。",
          "データ：プライバシーポリシーによると、Mac版では利用統計とクラッシュレポートが初期状態でオンで、Android版にはレポートをオフにするアプリ内スイッチがありません。",
          "運営会社：プライバシーポリシーによると、米国コネチカット州シェルトンのEnvious Labs LLC。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、リポジトリ、各ポリシーに基づきます。PromptQuorumはEnviousWisprのインストール、実行、計測をしておらず、精度、速度、開発元自身のベンチマーク値は未検証です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EnviousWisprを導入する前に",
        "content": "**インストール前に、レポートの設定、ライセンス、整形方法の選択を確認してください。**",
        "items": [
          "[プライバシーポリシー](https://enviouswispr.com/privacy-policy/)によると、Mac版は既定で利用統計（PostHog）とクラッシュレポート（Sentry）を送り、どちらもアプリ設定のプライバシーから個別にオフにできます。同じページは、Android版には自動レポートのアプリ内スイッチがないとしています。",
          "クラウドAI整形（OpenAI、Anthropic Claude、Google Gemini、ホスト型Ollama）では、[ポリシー](https://enviouswispr.com/privacy-policy/)によると、文字起こししたテキストとカスタム単語リストが、音声ではなく、ご自身のアカウントで提供元へ直接送られます。",
          "オープンソースなのはアプリのコードだけです。[README](https://github.com/saurabhav88/EnviousWispr#license)によると、EG-1モデルはオープンソースではなく、再配布や他製品への組み込みはできません。",
          "Mac版にはApple SiliconとmacOS 14以降が必要です。WindowsとiPhone版はREADMEでプレリリースと説明されています。運営はLLCで、利用規約はアプリをいつでも終了できるとしています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはテストしていません。"
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "EnviousWisprとは",
        "content": [
          "**EnviousWisprはホットキー式の音声入力アプリで、キーを押したまま話すと、フィラー、句読点、数字を整えたテキストがカーソル位置に貼り付けられます。** Mac版には、話者ラベルと要約を備えたベータ版の会議録音機能EnviousMeet、独自の辞書、定型文も含まれます。",
          "公開元はEnvious Labs LLCで、[プライバシーポリシー](https://enviouswispr.com/privacy-policy/)にはコネチカット州シェルトンの住所があり、[利用規約](https://enviouswispr.com/terms-of-service/)はニューヨーク州の有限責任会社と記しています。READMEによると、Android版はGoogle Playにあり、ソースコードは[別のリポジトリ](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Macでは、HomebrewのcaskをインストールするかDMGをダウンロードし、マイクとアクセシビリティの権限を許可します。AndroidではGoogle Playを使います。**"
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
        "note": "READMEには、マイクとアクセシビリティの権限、貼り付けの代替経路用のオートメーション権限が挙げられています。PromptQuorumはコード署名を確認していません。"
      },
      "features": {
        "id": "key-features",
        "title": "開発元が示す機能",
        "content": [
          "**各項目は公式サイトとREADMEの記載で、テストはしていません。**"
        ],
        "items": [
          "**端末上の4つの音声モデル。** 公式サイトによると、Parakeet Ultra（欧州25言語）、Cohere LargeとCohere Small（14言語）、Whisper Large v3 Turbo（99以上の言語）。モデルは別途ダウンロードします。",
          "**AI整形。** 端末上：Apple Intelligence（macOS 26以降）、開発元のEG-1モデル、S1-mini、ローカルのOllamaモデル。クラウド：OpenAI、Anthropic Claude、Google Gemini、ホスト型Ollama（ご自身のアカウントまたはキー）。",
          "**EnviousMeet（ベータ）。** ボットを参加させずに通話や対面の会議を録音し、話者ラベル、メモ、ローカルまたはクラウドの要約を作ります。",
          "**辞書、定型文、履歴。** 学習する辞書、保存したフレーズ、過去の音声入力を貼り直せる履歴。",
          "**Android。** 普段のキーボードの横で端末上の音声入力を行い、Androidページによると、Parakeet UltraまたはCohere Small、整形モデルEG-1 Microを使います。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**開発元によると、音声の取り込みと文字起こしは端末上で動き、Envious Labsは入力した音声もテキストも受け取りません。** [ポリシー](https://enviouswispr.com/privacy-policy/)には送信されるものが列挙されています。PostHogへの利用統計とSentryへのクラッシュレポート（Macでは既定でオン、それぞれオフにできる）、開発元のサーバーからのモデルのダウンロード、そしてクラウドの整形提供元を選んだ場合に限り、その提供元へのテキストとカスタム単語です。",
          "フィードバックは別扱いです。Mac版からレポートを送る前に、メッセージのテキストが開発元のサイト経由でAIサービス提供元のTypeSafeへ渡され、ヘルプ記事の提案に使われることがあります。直近の音声入力の診断ログは、スイッチの設定にかかわらずMac上に残り、[README](https://github.com/saurabhav88/EnviousWispr#privacy)によると、クラッシュ復旧のために音声が一時的にディスクに残ることがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。PromptQuorumはコードも通信も調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**精度と速度。** 音声入力を実行していません。開発元は独自のクリーンアップ用ベンチマークを公開し、自社のEG-1モデルを首位としていますが、PromptQuorumはその数値を確認していません。",
          "**プライバシーの記載。** 音声とテキストが開発元に届かないという記載を、ネットワーク通信で確認していません。",
          "**Android版、EnviousMeet、プレリリース版。** いずれもインストールも調査もしていません。"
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
        "note": "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "EnviousWisprは無料ですか？",
            "a": "はい。公式サイトによると、アカウントもサブスクリプションも不要で、Mac版アプリのコードはGPLv3です。接続するクラウド整形の提供元は、ご自身のアカウントで課金されます。"
          },
          {
            "q": "利用統計はオフにできますか？",
            "a": "Macではできます。プライバシーポリシーによると、利用統計とクラッシュレポートは、アプリ設定のプライバシーからそれぞれオフにできます。Androidについては、現時点でアプリ内スイッチはないとポリシーは述べています。"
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
          "EnviousWisprは、アプリのコードが公開された無料の音声入力を、端末上の音声モデルで使いたいMac・Androidユーザーで、既定の統計とクラッシュレポートをオフにし、EG-1モデルがオープンソースではない点を受け入れられる方に向いています。",
          "留意点：PromptQuorumはテストしておらず、開発元のベンチマーク値は未検証で、レポートは初期状態でオンであり、利用規約によると開発元はアプリをいつでも終了できます。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[EnviousWispr公式サイト](https://enviouswispr.com/) — 機能とダウンロード, 2026年12月25日確認.",
          "[プライバシーポリシー](https://enviouswispr.com/privacy-policy/) — 統計、クラッシュレポート、整形の提供元、会社の住所, 2026年12月25日確認.",
          "[利用規約](https://enviouswispr.com/terms-of-service/) — 会社とサービス終了の条項, 2026年12月25日確認.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — ローカル処理についての開発元の説明, 2026年12月25日確認.",
          "[GitHubリポジトリとREADME](https://github.com/saurabhav88/EnviousWispr) — GPLv3ライセンス、導入手順、プライバシーの要約, 2026年12月25日確認.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — 整形モデルの条件, 2026年12月25日確認.",
          "[リリース](https://github.com/saurabhav88/EnviousWispr/releases) — Mac版2.6.4, 2026年12月25日確認."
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr 点评：默认开启使用统计",
    "seoTitle": "EnviousWispr 点评：默认开启使用统计",
    "intro": "[EnviousWispr](https://enviouswispr.com/) 是 Envious Labs LLC 发布的免费听写应用，支持 Apple 芯片 Mac 和 Android，Mac 版代码采用 GPLv3。本点评基于其官网、[代码仓库](https://github.com/saurabhav88/EnviousWispr)、隐私政策和服务条款（阅读于2026年12月25日）；PromptQuorum 未安装也未测试该应用。",
    "metaDescription": "EnviousWispr 是适用于 Apple 芯片 Mac 和 Android 的免费 GPLv3 听写应用。据开发者称音频留在设备上，但使用统计和崩溃报告默认开启。",
    "twitterDescription": "EnviousWispr 点评：适用于 Mac 和 Android 的免费设备端听写。据开发者称音频留在本地，但使用统计和崩溃报告默认开启。",
    "audience": "想用免费开源听写工具的 Mac 和 Android 用户，希望在安装前了解应用会向外发送什么。",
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
    "leadAnswerBlock": "**EnviousWispr 是一款免费听写应用：按住热键说话，整理好的文字会粘贴到你正在使用的应用中。** **据其[隐私政策](https://enviouswispr.com/privacy-policy/)，音频和转写留在设备上，但 Mac 版默认开启匿名使用统计和崩溃报告，可在设置中关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "EnviousWispr 会把我的听写内容发给开发者吗？",
        "answer": "据[隐私政策](https://enviouswispr.com/privacy-policy/)，不会：Envious Labs 不运营转写服务器，自动报告不含音频和听写文字。但 Mac 版默认会把使用统计发给 PostHog、把崩溃报告发给 Sentry；选择云端 AI 润色时，发给你所选服务商的是文字，而不是音频。",
        "bullets": [
          "免费；Mac 应用代码采用 GPLv3，而 EG-1 润色模型使用另一份限制更多的许可证。",
          "Mac：Apple 芯片上的 macOS 14 及以上；Android：13 及以上，内存 6 GB 以上。",
          "已阅读的 Mac 最新版本：2.6.4，发布于 2026 年 12 月 20 日。"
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
        "label": "开发者列出的功能",
        "anchor": "key-features"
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
            "text": "EnviousWispr 是 Envious Labs LLC 推出的免费 Mac 和 Android 听写应用，据开发者称在设备上转写，并提供可选的 AI 润色。"
          },
          {
            "type": "plain-terms",
            "text": "按住热键说话，整理后的文字粘贴到光标处。语音模型在 Mac 上运行；润色可以在 Mac 上运行，也可以把文字发给你选择的服务商。"
          }
        ],
        "items": [
          "Mac 版 [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases) 发布于 2026 年 12 月 20 日，因此不适用项目停更警告。",
          "许可证：应用代码采用 [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)；EG-1 润色模型采用[自己的许可证](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt)，禁止将其集成进商业产品。",
          "数据：据隐私政策，Mac 版默认开启使用统计和崩溃报告，Android 版没有关闭报告的应用内开关。",
          "公司：据其隐私政策，为美国康涅狄格州谢尔顿的 Envious Labs LLC。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "基于官网、代码仓库和各项政策。PromptQuorum 未安装、运行或测评 EnviousWispr；准确度、速度以及开发者自己的基准数据均未经验证。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 EnviousWispr 之前",
        "content": "**安装前请先确认报告设置、许可证和润色方式。**",
        "items": [
          "[隐私政策](https://enviouswispr.com/privacy-policy/)称，Mac 版默认发送使用统计（PostHog）和崩溃报告（Sentry），两者都可在应用设置的隐私项中分别关闭。同一页面称，Android 版没有关闭自动报告的应用内开关。",
          "据[政策](https://enviouswispr.com/privacy-policy/)，云端 AI 润色（OpenAI、Anthropic Claude、Google Gemini 或托管 Ollama）会把转写后的文字和你的自定义词表（而非音频）通过你自己的账号直接发给服务商。",
          "只有应用代码是开源的。据 [README](https://github.com/saurabhav88/EnviousWispr#license)，EG-1 模型不是开源的，不得再分发或集成进其他产品。",
          "Mac 版需要 Apple 芯片和 macOS 14 及以上；README 把 Windows 和 iPhone 版称为预发布版。公司是一家 LLC，其条款称可随时终止该应用。"
        ],
        "note": "阅读于2026年12月25日；PromptQuorum 未测试其中任何内容。"
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "EnviousWispr 是什么？",
        "content": [
          "**EnviousWispr 是一款热键式听写应用：按住键说话，清理掉口头禅、标点和数字后，文字会粘贴到光标处。** Mac 版还包含 EnviousMeet（测试版会议录音，带说话人标签和摘要），以及自己的词典和文本片段。",
          "发布方是 Envious Labs LLC；其[隐私政策](https://enviouswispr.com/privacy-policy/)给出了康涅狄格州谢尔顿的邮寄地址，[服务条款](https://enviouswispr.com/terms-of-service/)则称其为纽约州的有限责任公司。据 README，Android 应用在 Google Play 上架，源码在[另一个仓库](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)中。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在 Mac 上安装 Homebrew cask 或下载 DMG，并授予麦克风和辅助功能权限；在 Android 上通过 Google Play 获取。**"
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
        "note": "README 列出了麦克风和辅助功能权限，以及粘贴备用路径所需的自动化权限。PromptQuorum 未核实代码签名。"
      },
      "features": {
        "id": "key-features",
        "title": "开发者列出的功能",
        "content": [
          "**每一项都来自官网和 README，均未测试。**"
        ],
        "items": [
          "**四个设备端语音模型。** 据官网，Parakeet Ultra（25 种欧洲语言）、Cohere Large 和 Cohere Small（14 种语言）以及 Whisper Large v3 Turbo（99 种以上语言）；模型需单独下载。",
          "**AI 润色。** 设备端：Apple Intelligence（macOS 26 及以上）、开发者的 EG-1 模型、S1-mini 或本地 Ollama 模型。云端：OpenAI、Anthropic Claude、Google Gemini 或托管 Ollama，使用你自己的账号或密钥。",
          "**EnviousMeet（测试版）。** 录制通话和现场会议，无需机器人加入，带说话人标签、笔记以及本地或云端摘要。",
          "**词典、片段与历史。** 会学习的词典、保存的短语，以及可重新粘贴某次听写的历史记录。",
          "**Android。** 在你常用的键盘旁进行设备端听写，据 Android 页面，使用 Parakeet Ultra 或 Cohere Small 以及润色模型 EG-1 Micro。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**据开发者称，音频采集和转写在设备上运行，Envious Labs 不会收到听写音频或文字。** [政策](https://enviouswispr.com/privacy-policy/)列出了会发送的内容：发给 PostHog 的使用统计和发给 Sentry 的崩溃报告（Mac 上默认开启，可分别关闭）、从开发者服务器下载模型，以及仅在你选择云端润色服务商时，把文字和自定义词发给该服务商。",
          "反馈单独处理：在 Mac 应用中发送报告前，消息文字可能经开发者网站发给 AI 服务商 TypeSafe，用于推荐帮助文章。无论开关如何，最近几次听写的本地诊断日志都会留在 Mac 上；据 [README](https://github.com/saurabhav88/EnviousWispr#privacy)，崩溃恢复可能会把音频暂时留在磁盘上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。PromptQuorum 未检查代码或网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确度与速度。** 我们没有运行任何听写。开发者公布了自己的文本清理基准，并把自家 EG-1 模型排在第一；PromptQuorum 未核实这些数据。",
          "**隐私说法。** 音频和文字从不到达开发者的说法，未对照网络流量核实。",
          "**Android、EnviousMeet 和预发布版。** 这些均未安装或检查。"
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
        "note": "许可证和平台请以各项目自己的页面为准；这些应用均未做并排测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "EnviousWispr 免费吗？",
            "a": "免费，据官网：无需账号、无订阅；Mac 应用代码采用 GPLv3。你接入的云端润色服务商会通过你自己的账号收费。"
          },
          {
            "q": "可以关闭使用统计吗？",
            "a": "在 Mac 上可以：据隐私政策，使用统计和崩溃报告可在应用设置的隐私项中分别关闭。对于 Android，政策称目前没有应用内开关。"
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
          "EnviousWispr 适合想用应用代码公开、语音模型在设备上运行的免费听写工具，愿意关闭默认统计和崩溃报告，并接受 EG-1 模型不是开源的 Mac 和 Android 用户。",
          "需要保留的方面：PromptQuorum 未测试；开发者的基准数据未经验证；报告默认开启；据其条款，开发者可随时终止该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[EnviousWispr 官网](https://enviouswispr.com/) — 功能和下载, 2026年12月25日阅读.",
          "[隐私政策](https://enviouswispr.com/privacy-policy/) — 统计、崩溃报告、润色服务商和公司地址, 2026年12月25日阅读.",
          "[服务条款](https://enviouswispr.com/terms-of-service/) — 公司和终止条款, 2026年12月25日阅读.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — 开发者对本地处理的说明, 2026年12月25日阅读.",
          "[GitHub 仓库和 README](https://github.com/saurabhav88/EnviousWispr) — GPLv3 许可证、安装步骤和隐私摘要, 2026年12月25日阅读.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — 润色模型的条款, 2026年12月25日阅读.",
          "[发布页面](https://github.com/saurabhav88/EnviousWispr/releases) — Mac 版 2.6.4, 2026年12月25日阅读."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة EnviousWispr: تحليلات الاستخدام مفعّلة افتراضيًّا",
    "seoTitle": "مراجعة EnviousWispr: تحليلات الاستخدام مفعّلة افتراضيًّا",
    "intro": "[EnviousWispr](https://enviouswispr.com/) تطبيق إملاء مجاني من Envious Labs LLC لأجهزة Mac بمعالج Apple Silicon ولنظام Android، وشيفرة تطبيق Mac بترخيص GPLv3. تستند هذه المراجعة إلى موقعه و[مستودعه](https://github.com/saurabhav88/EnviousWispr) وسياسة الخصوصية والشروط كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "EnviousWispr إملاء مجاني بترخيص GPLv3 لـ Mac وAndroid. بحسب المطوّر يبقى الصوت على الجهاز، لكن إحصاءات الاستخدام وتقارير الأعطال مفعّلة افتراضيًّا.",
    "twitterDescription": "مراجعة EnviousWispr: إملاء مجاني على الجهاز لـ Mac وAndroid. بحسب المطوّر يبقى الصوت محليًّا، لكن إحصاءات الاستخدام وتقارير الأعطال مفعّلة افتراضيًّا.",
    "audience": "مستخدمو Mac وAndroid الذين يريدون إملاءً مجانيًّا ومفتوح المصدر ويريدون معرفة ما يرسله التطبيق إلى الخارج قبل التثبيت.",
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
    "leadAnswerBlock": "**EnviousWispr تطبيق إملاء مجاني: تضغط مفتاحًا مختصرًا وتتكلم فيُلصق النص المنقّح في التطبيق الذي تستخدمه.** **بحسب [سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) يبقى الصوت والتفريغ على الجهاز، لكن إحصاءات الاستخدام المجهولة وتقارير الأعطال مفعّلة افتراضيًّا في تطبيق Mac ويمكن إيقافها من الإعدادات.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل EnviousWispr إملائي إلى المطوّر؟",
        "answer": "بحسب [سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) لا: فشركة Envious Labs لا تشغّل خادم تفريغ، وتستثني التقارير التلقائية الصوت والنص المُملى. لكن تطبيق Mac يرسل افتراضيًّا إحصاءات الاستخدام إلى PostHog وتقارير الأعطال إلى Sentry، ويرسل التنقيح بالذكاء الاصطناعي السحابي نصًّا لا صوتًا إلى المزوّد الذي تختاره.",
        "bullets": [
          "مجاني؛ شيفرة تطبيق Mac بترخيص GPLv3، بينما لنماذج التنقيح EG-1 ترخيص مستقل أكثر تقييدًا.",
          "Mac: macOS 14 أو أحدث على Apple Silicon؛ Android: الإصدار 13 أو أحدث وذاكرة 6 غيغابايت أو أكثر.",
          "آخر إصدار Mac قُرئ: 2.6.4، نُشر في 20 ديسمبر 2026."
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
        "label": "الميزات بحسب المطوّر",
        "anchor": "key-features"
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
            "text": "EnviousWispr تطبيق إملاء مجاني من Envious Labs LLC لـ Mac وAndroid ينسخ الكلام بحسب المطوّر على الجهاز ويتيح تنقيحًا اختياريًّا بالذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تضغط مفتاحًا مختصرًا وتتكلم فيُلصق النص المنظّف عند المؤشر. تعمل نماذج الكلام على Mac؛ ويمكن أن يعمل التنقيح هناك أيضًا أو يُرسل نصًّا إلى مزوّد تختاره."
          }
        ],
        "items": [
          "نُشر إصدار Mac [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases) في 20 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: شيفرة التطبيق بترخيص [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)؛ أما نماذج التنقيح EG-1 فلها [ترخيصها الخاص](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) الذي يمنع دمجها في منتجات تجارية.",
          "البيانات: بحسب سياسة الخصوصية، إحصاءات الاستخدام وتقارير الأعطال مفعّلة افتراضيًّا في تطبيق Mac، وليس في تطبيق Android مفتاح داخل التطبيق لتقاريره.",
          "الشركة: Envious Labs LLC في شيلتون بولاية كونيتيكت في الولايات المتحدة، بحسب سياسة خصوصيتها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى الموقع والمستودع والسياسات. لم يثبّت PromptQuorum تطبيق EnviousWispr ولم يشغّله ولم يقِس أداءه؛ الدقة والسرعة وأرقام المطوّر في اختباره المرجعي الخاص غير مُتحقَّق منها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت EnviousWispr",
        "content": "**تحقّق من إعدادات التقارير والترخيص واختيار التنقيح قبل التثبيت.**",
        "items": [
          "تقول [سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) إن تطبيق Mac يرسل افتراضيًّا إحصاءات الاستخدام (PostHog) وتقارير الأعطال (Sentry)، ويمكن إيقاف كلٍّ منهما من إعدادات التطبيق ضمن الخصوصية. وتقول الصفحة نفسها إنه ليس في تطبيق Android مفتاح داخل التطبيق لتقاريره التلقائية.",
          "يرسل التنقيح بالذكاء الاصطناعي السحابي (OpenAI أو Anthropic Claude أو Google Gemini أو Ollama المستضاف) بحسب [السياسة](https://enviouswispr.com/privacy-policy/) النص المفرَّغ وقائمة كلماتك المخصصة، لا الصوت، إلى المزوّد مباشرة وبحسابك الخاص.",
          "شيفرة التطبيق وحدها مفتوحة المصدر. بحسب [README](https://github.com/saurabhav88/EnviousWispr#license) نماذج EG-1 ليست مفتوحة المصدر ولا يجوز إعادة توزيعها أو دمجها في منتجات أخرى.",
          "يتطلب تطبيق Mac معالج Apple Silicon وmacOS 14 أو أحدث؛ ويصف README نسختي Windows وiPhone بأنهما قيد ما قبل الإصدار. والشركة LLC، وتقول شروطها إنه يجوز إيقاف التطبيق في أي وقت."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ لم يختبر PromptQuorum أيًّا من هذا."
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "ما هو EnviousWispr؟",
        "content": [
          "**EnviousWispr تطبيق إملاء بمفتاح مختصر: اضغط المفتاح وتكلم فيُلصق النص عند المؤشر بعد تنظيف حشو الكلام وعلامات الترقيم والأرقام.** ويتضمن تطبيق Mac أيضًا EnviousMeet، وهو مسجّل اجتماعات تجريبي بوسوم المتحدثين وملخصات، وقاموسًا خاصًّا ومقاطع نصية.",
          "تنشره Envious Labs LLC؛ وتذكر [سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) عنوانًا بريديًّا في شيلتون بولاية كونيتيكت، وتصف [الشروط](https://enviouswispr.com/terms-of-service/) شركة ذات مسؤولية محدودة في نيويورك. وبحسب README يوجد تطبيق Android على Google Play وشيفرته في [مستودع منفصل](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**على Mac ثبّت Homebrew cask أو نزّل ملف DMG ثم امنح إذني الميكروفون وإمكانية الوصول؛ وعلى Android استخدم Google Play.**"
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
        "note": "يسرد README إذني الميكروفون وإمكانية الوصول، إضافةً إلى إذن الأتمتة لمسار اللصق البديل. ولم يتحقق PromptQuorum من توقيع الشيفرة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب المطوّر",
        "content": [
          "**كل نقطة مأخوذة من الموقع وREADME، ولم يُختبر أيٌّ منها.**"
        ],
        "items": [
          "**أربعة نماذج كلام على الجهاز.** بحسب الموقع: Parakeet Ultra (25 لغة أوروبية) وCohere Large وCohere Small (14 لغة) وWhisper Large v3 Turbo (أكثر من 99 لغة)؛ وتُنزَّل النماذج على حدة.",
          "**التنقيح بالذكاء الاصطناعي.** على الجهاز: Apple Intelligence (macOS 26 أو أحدث) ونماذج EG-1 التي طوّرها المطوّر وS1-mini أو نموذج Ollama محلي. وفي السحابة: OpenAI أو Anthropic Claude أو Google Gemini أو Ollama المستضاف بحسابك أو مفتاحك.",
          "**EnviousMeet (تجريبي).** يسجّل المكالمات والاجتماعات الحضورية دون انضمام روبوت، بوسوم للمتحدثين وملاحظات وملخص محلي أو سحابي.",
          "**القاموس والمقاطع والسجل.** قاموس يتعلم وعبارات محفوظة وسجل يمكن منه لصق إملاء سابق من جديد.",
          "**Android.** إملاء على الجهاز بجانب لوحة المفاتيح المعتادة، وبحسب صفحة Android يستخدم Parakeet Ultra أو Cohere Small ونموذج التنقيح EG-1 Micro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**بحسب المطوّر يعمل التقاط الصوت والتفريغ على الجهاز ولا تتلقى Envious Labs صوت الإملاء ولا نصه.** تسرد [السياسة](https://enviouswispr.com/privacy-policy/) ما يُرسل: إحصاءات الاستخدام إلى PostHog وتقارير الأعطال إلى Sentry (مفعّلة افتراضيًّا على Mac ويمكن إيقاف كلٍّ منهما)، وتنزيل النماذج من خوادم المطوّر، ولا يُرسل النص وكلماتك المخصصة إلى مزوّد سحابي إلا إذا اخترته.",
          "الملاحظات تُعالج على حدة: قبل إرسال تقرير من تطبيق Mac قد يمر نص رسالتك عبر موقع المطوّر إلى TypeSafe، وهي مزوّد خدمات ذكاء اصطناعي، لاقتراح مقالات مساعدة. ويبقى سجل تشخيص محلي لآخر عمليات الإملاء على Mac بغض النظر عن المفاتيح، وينبّه [README](https://github.com/saurabhav88/EnviousWispr#privacy) إلى أن استرداد الأعطال قد يُبقي الصوت مؤقتًا على القرص."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم يفحص PromptQuorum الشيفرة ولا حركة الشبكة."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة والسرعة.** لم نجرِ أي إملاء. ينشر المطوّر اختبارًا مرجعيًّا خاصًّا به للتنظيف ويضع نماذج EG-1 في المقدمة؛ ولم يتحقق PromptQuorum من هذه الأرقام.",
          "**تصريحات الخصوصية.** لم نتحقق عبر حركة الشبكة من أن الصوت والنص لا يصلان إلى المطوّر.",
          "**Android وEnviousMeet والنسخ ما قبل الإصدار.** لم يُثبَّت أيٌّ منها ولم يُفحص."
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
        "note": "تحقق من الترخيص والمنصات في صفحة كل مشروع؛ ولم يُختبر أيٌّ منها جنبًا إلى جنب."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل EnviousWispr مجاني؟",
            "a": "نعم بحسب الموقع: مجاني بلا حساب ولا اشتراك، وشيفرة تطبيق Mac بترخيص GPLv3. ويحاسبك مزوّد التنقيح السحابي الذي تربطه بحسابك الخاص."
          },
          {
            "q": "هل يمكنني إيقاف إحصاءات الاستخدام؟",
            "a": "على Mac نعم: بحسب سياسة الخصوصية يمكن إيقاف إحصاءات الاستخدام وتقارير الأعطال كلٌّ على حدة من إعدادات التطبيق ضمن الخصوصية. وفي Android تقول السياسة إنه لا يوجد حاليًّا مفتاح داخل التطبيق."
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
          "يناسب EnviousWispr مستخدمي Mac وAndroid الذين يريدون إملاءً مجانيًّا بشيفرة تطبيق مفتوحة ونماذج كلام على الجهاز ويقبلون إيقاف الإحصاءات وتقارير الأعطال الافتراضية وأن نماذج EG-1 ليست مفتوحة المصدر.",
          "التحفظات: لم يختبره PromptQuorum، وأرقام الاختبار المرجعي للمطوّر غير مُتحقَّق منها، والتقارير مفعّلة افتراضيًّا، وبحسب شروطه يجوز للمطوّر إيقاف التطبيق في أي وقت."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع EnviousWispr](https://enviouswispr.com/) — الميزات والتنزيلات, قُرئ في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://enviouswispr.com/privacy-policy/) — الإحصاءات وتقارير الأعطال ومزوّدو التنقيح وعنوان الشركة, قُرئ في 25 ديسمبر 2026.",
          "[شروط الخدمة](https://enviouswispr.com/terms-of-service/) — الشركة وبند الإيقاف, قُرئ في 25 ديسمبر 2026.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — شرح المطوّر للمعالجة المحلية, قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitHub وREADME](https://github.com/saurabhav88/EnviousWispr) — ترخيص GPLv3 وخطوات التثبيت وملخص الخصوصية, قُرئ في 25 ديسمبر 2026.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — شروط نماذج التنقيح, قُرئ في 25 ديسمبر 2026.",
          "[الإصدارات](https://github.com/saurabhav88/EnviousWispr/releases) — إصدار Mac 2.6.4, قُرئ في 25 ديسمبر 2026."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "EnviousWispr 리뷰: 사용 통계가 기본으로 켜짐",
    "seoTitle": "EnviousWispr 리뷰: 사용 통계가 기본으로 켜짐",
    "intro": "[EnviousWispr](https://enviouswispr.com/)는 Envious Labs LLC가 공개한 Apple Silicon Mac·Android용 무료 받아쓰기 앱이며, Mac 앱 코드는 GPLv3입니다. 이 리뷰는 공식 웹사이트, [저장소](https://github.com/saurabhav88/EnviousWispr), 개인정보 처리방침, 이용약관을 2026년 12월 25일에 확인한 내용에 기반하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "EnviousWispr는 Apple Silicon Mac·Android용 GPLv3 무료 받아쓰기 앱입니다. 개발사에 따르면 음성은 기기에 남지만 사용 통계와 충돌 보고서는 기본으로 켜져 있습니다.",
    "twitterDescription": "EnviousWispr 리뷰: Mac·Android용 무료 기기 내 받아쓰기. 개발사에 따르면 음성은 로컬에 남지만 사용 통계와 충돌 보고서는 기본으로 켜져 있습니다.",
    "audience": "무료 오픈소스 받아쓰기를 찾는 Mac·Android 사용자로, 설치 전에 앱이 외부로 무엇을 보내는지 알고 싶은 분.",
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
    "leadAnswerBlock": "**EnviousWispr는 무료 받아쓰기 앱으로, 단축키를 누른 채 말하면 다듬어진 텍스트가 사용 중인 앱에 붙여 넣어집니다.** **[개인정보 처리방침](https://enviouswispr.com/privacy-policy/)에 따르면 음성과 전사는 기기에 남지만, Mac 앱에서는 익명 사용 통계와 충돌 보고서가 기본으로 켜져 있으며 설정에서 끌 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "EnviousWispr는 받아쓴 내용을 개발사로 보내나요?",
        "answer": "[개인정보 처리방침](https://enviouswispr.com/privacy-policy/)에 따르면 보내지 않습니다. Envious Labs는 전사 서버를 운영하지 않으며, 자동 보고서에는 음성과 받아쓴 텍스트가 포함되지 않습니다. 다만 Mac 앱은 기본으로 사용 통계를 PostHog에, 충돌 보고서를 Sentry에 보내며, 클라우드 AI 다듬기를 고르면 음성이 아닌 텍스트가 선택한 제공업체로 갑니다.",
        "bullets": [
          "무료. Mac 앱 코드는 GPLv3이며 EG-1 다듬기 모델에는 더 제한적인 별도 라이선스가 있습니다.",
          "Mac: Apple Silicon의 macOS 14 이상, Android: 버전 13 이상, 메모리 6 GB 이상.",
          "확인한 Mac 최신 릴리스: 2.6.4(2026년 12월 20일 공개)."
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
        "label": "개발사가 밝힌 기능",
        "anchor": "key-features"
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
            "text": "EnviousWispr는 개발사에 따르면 기기에서 전사하고 선택형 AI 다듬기를 제공하는 Envious Labs LLC의 무료 Mac·Android 받아쓰기 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누른 채 말하면 정리된 텍스트가 커서 위치에 붙여 넣어집니다. 음성 모델은 Mac에서 동작하고, 다듬기도 Mac에서 하거나 선택한 제공업체에 텍스트로 보낼 수 있습니다."
          }
        ],
        "items": [
          "Mac 릴리스 [2.6.4](https://github.com/saurabhav88/EnviousWispr/releases)는 2026년 12월 20일에 공개되어 방치된 프로젝트 경고는 해당하지 않습니다.",
          "라이선스: 앱 코드는 [GPLv3](https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE)이고, EG-1 다듬기 모델은 상용 제품에 포함하는 것을 금지하는 [별도 라이선스](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt)를 따릅니다.",
          "데이터: 개인정보 처리방침에 따르면 Mac 앱에서는 사용 통계와 충돌 보고서가 기본으로 켜져 있고, Android 앱에는 보고서를 끄는 앱 내 스위치가 없습니다.",
          "회사: 개인정보 처리방침에 따르면 미국 코네티컷주 셸턴의 Envious Labs LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 웹사이트, 저장소, 정책 문서에 기반합니다. PromptQuorum은 EnviousWispr를 설치, 실행, 측정하지 않았으며 정확도, 속도, 개발사 자체 벤치마크 수치는 검증되지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EnviousWispr 설치 전에",
        "content": "**설치 전에 보고 설정, 라이선스, 다듬기 방식을 확인하세요.**",
        "items": [
          "[개인정보 처리방침](https://enviouswispr.com/privacy-policy/)에 따르면 Mac 앱은 기본으로 사용 통계(PostHog)와 충돌 보고서(Sentry)를 보내며, 둘 다 앱 설정의 개인정보 보호에서 따로 끌 수 있습니다. 같은 페이지는 Android 앱에는 자동 보고서를 끄는 앱 내 스위치가 없다고 밝힙니다.",
          "클라우드 AI 다듬기(OpenAI, Anthropic Claude, Google Gemini, 호스팅 Ollama)는 [방침](https://enviouswispr.com/privacy-policy/)에 따르면 전사된 텍스트와 사용자 지정 단어 목록을, 음성은 제외하고, 본인 계정으로 제공업체에 직접 보냅니다.",
          "오픈소스인 것은 앱 코드뿐입니다. [README](https://github.com/saurabhav88/EnviousWispr#license)에 따르면 EG-1 모델은 오픈소스가 아니며 재배포하거나 다른 제품에 포함할 수 없습니다.",
          "Mac 앱에는 Apple Silicon과 macOS 14 이상이 필요하며, README는 Windows와 iPhone 버전을 사전 출시 단계라고 설명합니다. 회사는 LLC이고, 약관은 앱을 언제든 중단할 수 있다고 밝힙니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-enviouswispr",
        "title": "EnviousWispr 소개",
        "content": [
          "**EnviousWispr는 단축키 방식의 받아쓰기 앱으로, 키를 누른 채 말하면 군더더기 말, 문장 부호, 숫자를 정리한 텍스트가 커서 위치에 붙여 넣어집니다.** Mac 앱에는 화자 라벨과 요약을 갖춘 베타 회의 녹음 기능 EnviousMeet, 자체 사전, 문구 모음도 포함됩니다.",
          "공개 주체는 Envious Labs LLC이며, [개인정보 처리방침](https://enviouswispr.com/privacy-policy/)에는 코네티컷주 셸턴의 우편 주소가 있고 [약관](https://enviouswispr.com/terms-of-service/)은 뉴욕주 유한책임회사라고 설명합니다. README에 따르면 Android 앱은 Google Play에 있으며 소스는 [별도 저장소](https://github.com/Envious-Labs-LLC/EnviousWispr-Android)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Mac에서는 Homebrew cask를 설치하거나 DMG를 받아 마이크와 손쉬운 사용 권한을 허용하고, Android에서는 Google Play를 사용합니다.**"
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
        "note": "README는 마이크와 손쉬운 사용 권한, 붙여넣기 대체 경로용 자동화 권한을 안내합니다. PromptQuorum은 코드 서명을 확인하지 않았습니다."
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 밝힌 기능",
        "content": [
          "**각 항목은 웹사이트와 README에서 가져온 것이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**기기 내 음성 모델 네 가지.** 웹사이트에 따르면 Parakeet Ultra(유럽 언어 25개), Cohere Large와 Cohere Small(14개 언어), Whisper Large v3 Turbo(99개 이상 언어)이며 모델은 따로 내려받습니다.",
          "**AI 다듬기.** 기기 내: Apple Intelligence(macOS 26 이상), 개발사의 EG-1 모델, S1-mini, 로컬 Ollama 모델. 클라우드: OpenAI, Anthropic Claude, Google Gemini, 호스팅 Ollama(본인 계정 또는 키).",
          "**EnviousMeet(베타).** 봇이 참여하지 않고 통화와 대면 회의를 녹음하며, 화자 라벨, 노트, 로컬 또는 클라우드 요약을 제공합니다.",
          "**사전, 문구, 기록.** 학습하는 사전, 저장한 문구, 이전 받아쓰기를 다시 붙여 넣을 수 있는 기록.",
          "**Android.** 평소 쓰는 키보드 옆에서 기기 내 받아쓰기를 하며, Android 페이지에 따르면 Parakeet Ultra 또는 Cohere Small과 다듬기 모델 EG-1 Micro를 사용합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**개발사에 따르면 음성 캡처와 전사는 기기에서 이루어지며 Envious Labs는 받아쓴 음성도 텍스트도 받지 않습니다.** [방침](https://enviouswispr.com/privacy-policy/)에는 전송되는 항목이 나열되어 있습니다. PostHog로 가는 사용 통계와 Sentry로 가는 충돌 보고서(Mac에서는 기본으로 켜져 있고 각각 끌 수 있음), 개발사 서버에서 받는 모델, 그리고 클라우드 다듬기 제공업체를 고른 경우에 한해 그 제공업체로 가는 텍스트와 사용자 지정 단어입니다.",
          "피드백은 따로 처리됩니다. Mac 앱에서 보고서를 보내기 전에 메시지 텍스트가 개발사 웹사이트를 거쳐 AI 서비스 제공업체 TypeSafe로 전달되어 도움말 문서 추천에 쓰일 수 있습니다. 최근 받아쓰기의 로컬 진단 기록은 스위치와 상관없이 Mac에 남고, [README](https://github.com/saurabhav88/EnviousWispr#privacy)에 따르면 충돌 복구를 위해 음성이 일시적으로 디스크에 남을 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명입니다. PromptQuorum은 코드와 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도와 속도.** 받아쓰기를 실행하지 않았습니다. 개발사는 자체 정리 벤치마크를 공개하고 자사 EG-1 모델을 1위로 두지만, PromptQuorum은 그 수치를 확인하지 않았습니다.",
          "**개인정보 관련 설명.** 음성과 텍스트가 개발사에 도달하지 않는다는 설명을 네트워크 트래픽으로 확인하지 않았습니다.",
          "**Android, EnviousMeet, 사전 출시 버전.** 어느 것도 설치하거나 조사하지 않았습니다."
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
        "note": "라이선스와 플랫폼은 각 프로젝트의 공식 페이지에서 확인하세요. 나란히 비교 테스트하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "EnviousWispr는 무료인가요?",
            "a": "네. 웹사이트에 따르면 계정과 구독이 없는 무료 앱이며 Mac 앱 코드는 GPLv3입니다. 연결하는 클라우드 다듬기 제공업체는 본인 계정으로 따로 요금을 청구합니다."
          },
          {
            "q": "사용 통계를 끌 수 있나요?",
            "a": "Mac에서는 가능합니다. 개인정보 처리방침에 따르면 사용 통계와 충돌 보고서를 앱 설정의 개인정보 보호에서 따로 끌 수 있습니다. Android는 현재 앱 내 스위치가 없다고 방침이 밝힙니다."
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
          "EnviousWispr는 앱 코드가 공개된 무료 받아쓰기를 기기 내 음성 모델로 쓰고 싶고, 기본 통계와 충돌 보고서를 끄며, EG-1 모델이 오픈소스가 아니라는 점을 받아들이는 Mac·Android 사용자에게 맞습니다.",
          "유의할 점: PromptQuorum은 테스트하지 않았고, 개발사의 벤치마크 수치는 검증되지 않았으며, 보고서가 기본으로 켜져 있고, 약관에 따르면 개발사는 앱을 언제든 중단할 수 있습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[EnviousWispr 웹사이트](https://enviouswispr.com/) — 기능과 다운로드, 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://enviouswispr.com/privacy-policy/) — 통계, 충돌 보고서, 다듬기 제공업체, 회사 주소, 2026년 12월 25일 확인.",
          "[이용약관](https://enviouswispr.com/terms-of-service/) — 회사와 서비스 중단 조항, 2026년 12월 25일 확인.",
          "[Why Offline?](https://enviouswispr.com/why-offline/) — 로컬 처리에 대한 개발사의 설명, 2026년 12월 25일 확인.",
          "[GitHub 저장소와 README](https://github.com/saurabhav88/EnviousWispr) — GPLv3 라이선스, 설치 단계, 개인정보 요약, 2026년 12월 25일 확인.",
          "[EG-1 Community Model License](https://github.com/saurabhav88/EnviousWispr/blob/main/EG-1-MODEL-LICENSE.txt) — 다듬기 모델의 조건, 2026년 12월 25일 확인.",
          "[릴리스](https://github.com/saurabhav88/EnviousWispr/releases) — Mac 버전 2.6.4, 2026년 12월 25일 확인."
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
  },
}
