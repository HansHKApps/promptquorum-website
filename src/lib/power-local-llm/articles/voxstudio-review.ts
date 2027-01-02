// VoxStudio Review (GREATWAY GLOBAL, Mac transcription, dictation, meeting recording and captioned video)
// Slug: voxstudio-review
// Sources (all read 2027-01-02, no hands-on testing): voxstudio.me (/mac, /pricing, /about, /privacy, help pages), App Store id6808532600.
// HQ: Singapore (about page). No founder badge. Prices are vendor-billed US dollars (allowlisted for local currency).
// Fact file: docs/name-search-facts/voxstudio.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://voxstudio.me/mac",
    "nugget": {
      "angle": "a choice of four local speech models",
      "fact": "VoxStudio’s help page lists four local speech models for the Mac (Qwen3-ASR, Parakeet v3, Cohere Transcribe, Whisper v3 turbo) with download sizes from 756 MB to 2.47 GB; the product pages lead with offline transcription without this list.",
      "sourceUrl": "https://voxstudio.me/help/mac/speech-models",
      "readDate": "2027-01-02"
    },
    "title": "VoxStudio Review: Four Local Speech Models for Transcripts on Your Mac",
    "seoTitle": "VoxStudio Review: Local Transcripts on Your Mac",
    "intro": "VoxStudio is a Mac app by GREATWAY GLOBAL PTE. LTD. that turns recordings and meetings into transcripts with speaker labels, types what you dictate and edits video with captions. The maker says speech recognition runs on the Mac once the models are downloaded. The iPhone and iPad app had version 2.0.4 on 31 December 2026; the Mac download served build 8.0.7 on 2 January 2027, with no release date published. PromptQuorum read the maker’s pages and has not installed or run the app.",
    "metaDescription": "VoxStudio review: Mac transcription with four local speech models, speaker labels, dictation and captions. Free limits, $49 Lifetime and what can go online.",
    "twitterDescription": "VoxStudio transcribes recordings on an Apple silicon Mac, types dictation into other apps and edits captioned video. Free limits, price and privacy.",
    "audience": "Mac users with interviews, meetings or videos who want transcripts made on their own computer.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VoxStudio review",
    "targetKeywords": [
      "voxstudio review",
      "voxstudio",
      "voxstudio mac",
      "offline transcription mac",
      "mac dictation app",
      "meeting recorder mac"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**VoxStudio transcribes audio and video on an Apple silicon Mac with a choice of four local speech models.** **It also records meetings without a bot, dictates into other apps and edits captioned video; summaries and translation need an AI model that you choose.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does VoxStudio keep your recordings on your Mac?",
        "answer": "Speech recognition on the Mac does, according to the maker. Summaries, translation and dictation cleanup use the AI service you configure, which can be a local model or a cloud provider.",
        "bullets": [
          "Four local speech models, 756 MB to 2.47 GB each.",
          "Free Basic: 15 minutes per transcription, 2 minutes per dictation.",
          "Lifetime for the Mac: 49 US dollars once.",
          "Apple silicon with macOS 15 or later, per the maker."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install VoxStudio",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is VoxStudio?",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Speech Models and Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "VoxStudio is a closed-source Mac app that transcribes speech with models running on the computer."
          },
          {
            "type": "plain-terms",
            "text": "You give it a recording or speak into it, and it writes the words down. Optional AI features can summarise or translate that text."
          }
        ],
        "items": [
          "Maintenance: the iPhone and iPad app was updated on 31 December 2026, so no stale-project warning applies.",
          "Transcription: Qwen3-ASR, Parakeet v3, Cohere Transcribe or Whisper v3 turbo, per the maker’s help pages.",
          "Price: free with limits, or 49 US dollars once for Mac Lifetime; cloud plans are separate.",
          "Maker: GREATWAY GLOBAL PTE. LTD. in Singapore, per its [about page](https://voxstudio.me/about)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on VoxStudio’s website, help pages, privacy policy and App Store listing. PromptQuorum has not run VoxStudio or measured its accuracy."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install VoxStudio",
        "content": "**Check four things first: your Mac, the free limits, which Mac edition you want and your AI settings.**",
        "items": [
          "Mac: the [website](https://voxstudio.me/mac) asks for Apple silicon and macOS 15 or later; the [App Store listing](https://apps.apple.com/app/id6808532600) names macOS 14.0.",
          "Free limits: after a 14-day trial, Free Basic stops at 15 minutes per transcription, 2 minutes per dictation and 10 video exports a day of up to 30 minutes each.",
          "Edition: the Mac App Store edition does not type into other apps; the direct download does, [per the help page](https://voxstudio.me/help/mac/dictation-permissions).",
          "AI settings: dictation text cleanup is on by default and can send the recognised text to your configured model. Turn it off for sensitive dictation.",
          "Alternatives: [MacParakeet](/power-local-llm/macparakeet-review) is free and open source and also works on files and meetings."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "What Is VoxStudio?",
        "content": [
          "**VoxStudio is a workspace for spoken material on a Mac: you import a file, record a meeting or screen, or dictate, and work with the text next to the player.** Captions and a multi-track video editor use the same transcript.",
          "The maker also offers an iPhone and iPad app and a web version. Those process in the cloud, except that a paired iPhone can have your own Mac do the transcription. This review is about the Mac app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**VoxStudio is free to download for the Mac, directly from the maker or from the Mac App Store.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Download",
            "Details": "[VoxStudio for Mac](https://voxstudio.me/mac): direct DMG download, build 8.0.7 on 2 January 2027"
          },
          {
            "Item": "App Store",
            "Details": "[VoxStudio listing](https://apps.apple.com/app/id6808532600): an older Mac edition; also the iPhone and iPad app"
          },
          {
            "Item": "Website",
            "Details": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[VoxStudio privacy policy](https://voxstudio.me/privacy)"
          },
          {
            "Item": "Source code",
            "Details": "None found"
          }
        ],
        "note": "Speech models download separately inside the app."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": "**These functions come from the maker’s pages; none has been tested here.**",
        "items": [
          "**Transcription:** audio and video files, screen and meeting recordings, and YouTube or X links in the direct download; you can set 1 to 8 speakers or leave it automatic.",
          "**Dictation:** hold a shortcut, speak and the text appears at the cursor.",
          "**Meetings:** records the meeting app’s sound and your microphone on the Mac with no bot in the call. A visible Meet Bot is a separate cloud feature with a subscription.",
          "**Video:** multi-track editing with captions, export as MP4 or ProRes, XML timelines for Premiere Pro and Final Cut Pro.",
          "**Exports and voices:** SRT, VTT, TXT, CSV and XLSX for transcripts and subtitles, plus voiceover and dubbing with a reference voice."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Speech Models and Requirements",
        "content": "**Language coverage depends on the model you pick, and each model is a separate download.**",
        "items": [
          "Qwen3-ASR: about 2.47 GB, 30 listed languages.",
          "Parakeet v3: about 756 MB, English and other European languages.",
          "Cohere Transcribe: about 1.43 GB, 14 languages; you must set the language.",
          "Whisper Large v3 Turbo: about 868 MB, about 100 languages.",
          "A listed language is not a promise of equal accuracy. Check a short sample, as the [maker advises](https://voxstudio.me/help/mac/model-language-speaker-support)."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Price and Licence",
        "content": "**The app is free to start; you pay once for the full Mac app, and separately for cloud work.**",
        "items": [
          "Trial: every Mac feature for 14 days, then Free Basic.",
          "Mac Lifetime: 49 US dollars once, on up to three Macs, with free software upgrades and no recurring cloud credits.",
          "Cloud plans: Starter 5 US dollars a month or 48 a year, Pro 15 a month or 144 a year, on the [pricing page](https://voxstudio.me/pricing).",
          "The App Store lists its Starter purchase at 4.99 US dollars, so confirm the price in the checkout.",
          "Licence: proprietary; no public source code found."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prices are the maker’s US dollar figures on 2 January 2027 and can change. This is not legal advice."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": "**The maker states that recording, transcription, speaker labels, search and editing run on your Mac, and that summaries, translation and chat stay there too if you use a model in Ollama or LM Studio.** With a cloud AI service, the prompt and transcript text go to the provider. The Mac app still goes online for sign-in, licence checks, model downloads, updates and crash reports, which you can turn off; usage analytics are off by default. The [privacy policy](https://voxstudio.me/privacy) says web and iPhone processing is cloud processing.",
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the maker’s pages, not from monitoring network traffic. The maker reports its own offline test of an older build on its pricing page."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Platforms": "macOS",
            "Price / licence": "Free / GPL-3.0",
            "Key difference": "Open source; Apple silicon only"
          },
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Open source; also Windows and Linux"
          },
          {
            "App": "[MacWhisper](/power-local-llm/macwhisper-review)",
            "Platforms": "macOS, iOS",
            "Price / licence": "Free tier, paid Pro",
            "Key difference": "Mac and iPhone, Whisper and Parakeet"
          },
          {
            "App": "[Aiko](/power-local-llm/aiko-review)",
            "Platforms": "macOS, iOS, iPadOS",
            "Price / licence": "Paid once",
            "Key difference": "Simple file transcription, also on iPhone"
          }
        ],
        "note": "Facts from the PromptQuorum directory records. None of these apps was tested against VoxStudio."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does VoxStudio work without internet?",
            "a": "Yes for local jobs, per the maker, once the licence is activated and the models are downloaded. Cloud and online AI services need a connection."
          },
          {
            "q": "Which Macs does it run on?",
            "a": "Apple silicon Macs. The website asks for macOS 15 or later; Intel Macs are not supported."
          },
          {
            "q": "Does it name the speakers?",
            "a": "It separates voices as Speaker 1, 2 and so on. You can save a voice sample, with that person’s permission, to have a name suggested."
          },
          {
            "q": "Is the 49 dollar licence a subscription?",
            "a": "No. It is a one-time payment for the Mac app. Cloud credits and your own AI provider can cost extra."
          },
          {
            "q": "May I record a call without a bot?",
            "a": "Recording without a bot does not remove your duty to tell participants and get any consent the law requires. This is not legal advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VoxStudio fits an Apple silicon Mac user who wants transcription, dictation, meeting recording and captioned video in one place, with recognition on the Mac. Set the AI service deliberately, because summaries and text cleanup can send text to a provider. The free tier is short for long recordings. Choose MacParakeet or Vibe if you want a free, open-source tool."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[VoxStudio for Mac](https://voxstudio.me/mac), [pricing](https://voxstudio.me/pricing) and [about page](https://voxstudio.me/about), read 2 January 2027.",
          "[Speech models](https://voxstudio.me/help/mac/speech-models) and [languages and speaker labels](https://voxstudio.me/help/mac/model-language-speaker-support) help pages, dated 29 December 2026.",
          "[Dictation permissions](https://voxstudio.me/help/mac/dictation-permissions) help page and [privacy policy](https://voxstudio.me/privacy).",
          "[App Store listing](https://apps.apple.com/app/id6808532600): version 2.0.4, 31 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Offline Speech-to-Text Apps for Mac](/power-local-llm/best-offline-speech-to-text-apps-for-mac): picks for files and live captions.",
          "[Best Offline Dictation Apps for Mac](/power-local-llm/best-offline-dictation-apps-for-mac): typing by voice.",
          "[MacParakeet Review](/power-local-llm/macparakeet-review): free file and meeting transcription.",
          "[Vibe Review](/power-local-llm/vibe-transcribe-review): free open-source file transcription.",
          "[Local AI Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "VoxStudio Review: Four Local Speech Models for Transcripts on Your Mac",
      "description": "VoxStudio review: Mac transcription with four local speech models, speaker labels, dictation and captions. Free limits, $49 Lifetime and what can go online.",
      "url": "https://www.promptquorum.com/power-local-llm/voxstudio-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac users who transcribe recordings"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Transcription"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/voxstudio-review"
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
          "name": "VoxStudio review",
          "item": "https://www.promptquorum.com/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "VoxStudio Review: Vier lokale Sprachmodelle für Transkripte auf dem Mac",
    "seoTitle": "VoxStudio Review: Lokale Transkripte auf dem Mac",
    "intro": "VoxStudio ist eine Mac-App von GREATWAY GLOBAL PTE. LTD., die Aufnahmen und Meetings in Transkripte mit Sprecherkennzeichnung umwandelt, Diktiertes eintippt und Videos mit Untertiteln bearbeitet. Laut Hersteller läuft die Spracherkennung auf dem Mac, sobald die Modelle heruntergeladen sind. Die App für iPhone und iPad lag am 31. Dezember 2026 in Version 2.0.4 vor; der Mac-Download lieferte am 2. Januar 2027 Build 8.0.7, ohne veröffentlichtes Erscheinungsdatum. PromptQuorum hat die Seiten des Herstellers gelesen und die App weder installiert noch ausgeführt.",
    "metaDescription": "VoxStudio Review: Transkription auf dem Mac mit vier lokalen Sprachmodellen, Sprecherlabels, Diktat und Untertiteln. Gratis-Limits, Preis und Netzzugriffe.",
    "twitterDescription": "VoxStudio transkribiert Aufnahmen auf Macs mit Apple Silicon, diktiert in andere Apps und schneidet untertitelte Videos. Limits, Preis und Datenschutz.",
    "audience": "Für Mac-Nutzer mit Interviews, Meetings oder Videos, die Transkripte auf dem eigenen Rechner erstellen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VoxStudio Review",
    "targetKeywords": [
      "voxstudio test",
      "voxstudio",
      "voxstudio mac",
      "offline transkription mac",
      "diktier-app mac",
      "meeting aufnehmen mac"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**VoxStudio transkribiert Audio und Video auf einem Mac mit Apple Silicon und bietet dafür vier lokale Sprachmodelle.** **Außerdem nimmt es Meetings ohne Bot auf, diktiert in andere Apps und schneidet untertitelte Videos; Zusammenfassungen und Übersetzungen brauchen ein KI-Modell Ihrer Wahl.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben Ihre Aufnahmen bei VoxStudio auf dem Mac?",
        "answer": "Bei der Spracherkennung auf dem Mac laut Hersteller ja. Zusammenfassungen, Übersetzungen und die Diktat-Nachbearbeitung nutzen den von Ihnen eingestellten KI-Dienst, also ein lokales Modell oder einen Cloud-Anbieter.",
        "bullets": [
          "Vier lokale Sprachmodelle, je 756 MB bis 2,47 GB.",
          "Free Basic: 15 Minuten pro Transkription, 2 Minuten pro Diktat.",
          "Lifetime für den Mac: einmalig 49 US-Dollar.",
          "Apple Silicon mit macOS 15 oder neuer, laut Hersteller."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von VoxStudio",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist VoxStudio?",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "Herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Sprachmodelle und Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "label": "Weiterlesen",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Kurz zusammengefasst",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VoxStudio ist eine Closed-Source-App für den Mac, die Sprache mit auf dem Rechner laufenden Modellen transkribiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben der App eine Aufnahme oder sprechen hinein, und sie schreibt die Wörter auf. Optionale KI-Funktionen fassen den Text zusammen oder übersetzen ihn."
          }
        ],
        "items": [
          "Pflege: Die App für iPhone und iPad wurde am 31. Dezember 2026 aktualisiert, daher gibt es keine Warnung wegen fehlender Updates.",
          "Transkription: Qwen3-ASR, Parakeet v3, Cohere Transcribe oder Whisper v3 turbo, laut den Hilfeseiten.",
          "Preis: kostenlos mit Limits oder einmalig 49 US-Dollar für Mac Lifetime; Cloud-Tarife kosten extra.",
          "Hersteller: GREATWAY GLOBAL PTE. LTD. in Singapur, laut der [Über-uns-Seite](https://voxstudio.me/about)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Review beruht auf Website, Hilfeseiten, Datenschutzerklärung und App-Store-Eintrag von VoxStudio. PromptQuorum hat VoxStudio nicht ausgeführt und die Genauigkeit nicht gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von VoxStudio",
        "content": "**Prüfen Sie vorab vier Dinge: Ihren Mac, die Gratis-Limits, die gewünschte Mac-Ausgabe und Ihre KI-Einstellungen.**",
        "items": [
          "Mac: Die [Website](https://voxstudio.me/mac) verlangt Apple Silicon und macOS 15 oder neuer; der [App-Store-Eintrag](https://apps.apple.com/app/id6808532600) nennt macOS 14.0.",
          "Gratis-Limits: Nach 14 Tagen Test endet Free Basic bei 15 Minuten pro Transkription, 2 Minuten pro Diktat und 10 Videoexporten pro Tag mit je bis zu 30 Minuten.",
          "Ausgabe: Die Version aus dem Mac App Store tippt nicht in andere Apps; der Direktdownload schon, [laut Hilfeseite](https://voxstudio.me/help/mac/dictation-permissions).",
          "KI-Einstellungen: Die Textbereinigung beim Diktat ist standardmäßig aktiv und kann den erkannten Text an das eingestellte Modell senden. Schalten Sie sie bei sensiblen Diktaten aus.",
          "Alternative: [MacParakeet](/de/power-local-llm/macparakeet-review) ist kostenlos, quelloffen und verarbeitet ebenfalls Dateien und Meetings."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "Was ist VoxStudio?",
        "content": [
          "**VoxStudio ist ein Arbeitsbereich für Gesprochenes auf dem Mac: Sie importieren eine Datei, nehmen ein Meeting oder den Bildschirm auf oder diktieren und arbeiten am Text neben dem Player.** Untertitel und ein Mehrspur-Videoeditor nutzen dasselbe Transkript.",
          "Der Hersteller bietet auch eine App für iPhone und iPad sowie eine Web-Version an. Diese verarbeiten in der Cloud; ein gekoppeltes iPhone kann die Transkription aber vom eigenen Mac erledigen lassen. Diese Review behandelt die Mac-App."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Herunterladen",
        "content": "**VoxStudio lässt sich für den Mac kostenlos laden, direkt beim Hersteller oder im Mac App Store.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Download",
            "Details": "[VoxStudio für Mac](https://voxstudio.me/mac): DMG-Direktdownload, Build 8.0.7 am 2. Januar 2027"
          },
          {
            "Punkt": "App Store",
            "Details": "[VoxStudio-Eintrag](https://apps.apple.com/app/id6808532600): eine ältere Mac-Ausgabe; zugleich die App für iPhone und iPad"
          },
          {
            "Punkt": "Website",
            "Details": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "Punkt": "Datenschutz",
            "Details": "[Datenschutzerklärung von VoxStudio](https://voxstudio.me/privacy)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "Keiner gefunden"
          }
        ],
        "note": "Die Sprachmodelle werden separat in der App geladen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": "**Diese Funktionen stammen von den Seiten des Herstellers; keine wurde hier getestet.**",
        "items": [
          "**Transkription:** Audio- und Videodateien, Bildschirm- und Meeting-Aufnahmen, im Direktdownload auch YouTube- oder X-Links; 1 bis 8 Sprecher einstellbar oder automatisch.",
          "**Diktat:** Tastenkürzel halten, sprechen, und der Text erscheint an der Cursorposition.",
          "**Meetings:** nimmt den Ton der Meeting-App und Ihr Mikrofon auf dem Mac auf, ohne Bot im Gespräch. Ein sichtbarer Meet Bot ist eine eigene Cloud-Funktion mit Abo.",
          "**Video:** Mehrspurschnitt mit Untertiteln, Export als MP4 oder ProRes, XML-Timelines für Premiere Pro und Final Cut Pro.",
          "**Export und Stimmen:** SRT, VTT, TXT, CSV und XLSX für Transkripte und Untertitel, dazu Voiceover und Vertonung mit einer Referenzstimme."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Sprachmodelle und Voraussetzungen",
        "content": "**Welche Sprachen gehen, hängt vom gewählten Modell ab, und jedes Modell wird separat geladen.**",
        "items": [
          "Qwen3-ASR: rund 2,47 GB, 30 aufgeführte Sprachen.",
          "Parakeet v3: rund 756 MB, Englisch und andere europäische Sprachen.",
          "Cohere Transcribe: rund 1,43 GB, 14 Sprachen; die Sprache muss eingestellt werden.",
          "Whisper Large v3 Turbo: rund 868 MB, etwa 100 Sprachen.",
          "Eine aufgeführte Sprache verspricht keine gleiche Genauigkeit. Prüfen Sie eine kurze Probe, wie es der [Hersteller rät](https://voxstudio.me/help/mac/model-language-speaker-support)."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": "**Der Einstieg ist kostenlos; die volle Mac-App zahlen Sie einmal, Cloud-Arbeit extra.**",
        "items": [
          "Test: alle Mac-Funktionen 14 Tage lang, danach Free Basic.",
          "Mac Lifetime: einmalig 49 US-Dollar für bis zu drei Macs, mit kostenlosen Software-Upgrades und ohne wiederkehrende Cloud-Guthaben.",
          "Cloud-Tarife: Starter 5 US-Dollar im Monat oder 48 im Jahr, Pro 15 im Monat oder 144 im Jahr, laut [Preisseite](https://voxstudio.me/pricing).",
          "Im App Store steht der Starter-Kauf mit 4,99 US-Dollar, prüfen Sie also den Preis an der Kasse.",
          "Lizenz: proprietär; kein öffentlicher Quellcode gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Preise sind die US-Dollar-Angaben des Herstellers vom 2. Januar 2027 und können sich ändern. Keine Rechtsberatung."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": "**Laut Hersteller laufen Aufnahme, Transkription, Sprecherlabels, Suche und Schnitt auf dem Mac, und auch Zusammenfassungen, Übersetzung und Chat bleiben dort, wenn Sie ein Modell in Ollama oder LM Studio nutzen.** Bei einem Cloud-KI-Dienst gehen Prompt und Transkripttext an den Anbieter. Die Mac-App geht trotzdem online für Anmeldung, Lizenzprüfung, Modell-Downloads, Updates und Absturzberichte, die sich abschalten lassen; Nutzungsanalysen sind standardmäßig aus. Laut [Datenschutzerklärung](https://voxstudio.me/privacy) ist die Verarbeitung im Web und auf dem iPhone Cloud-Verarbeitung.",
        "callouts": [
          {
            "type": "note",
            "text": "Das beruht auf den Seiten des Herstellers, nicht auf einer Messung des Netzwerkverkehrs. Der Hersteller berichtet auf seiner Preisseite über einen eigenen Offline-Test mit einem älteren Build."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Quelloffen; nur Apple Silicon"
          },
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Quelloffen; auch Windows und Linux"
          },
          {
            "App": "[MacWhisper](/de/power-local-llm/macwhisper-review)",
            "Plattformen": "macOS, iOS",
            "Preis / Lizenz": "Gratisstufe, Pro kostet",
            "Wichtigster Unterschied": "Mac und iPhone, Whisper und Parakeet"
          },
          {
            "App": "[Aiko](/de/power-local-llm/aiko-review)",
            "Plattformen": "macOS, iOS, iPadOS",
            "Preis / Lizenz": "Einmalkauf",
            "Wichtigster Unterschied": "Einfache Datei-Transkription, auch auf dem iPhone"
          }
        ],
        "note": "Angaben aus den Verzeichniseinträgen von PromptQuorum. Keine dieser Apps wurde gegen VoxStudio getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert VoxStudio ohne Internet?",
            "a": "Laut Hersteller ja für lokale Aufgaben, sobald die Lizenz aktiviert und die Modelle geladen sind. Cloud- und Online-KI-Dienste brauchen eine Verbindung."
          },
          {
            "q": "Auf welchen Macs läuft es?",
            "a": "Auf Macs mit Apple Silicon. Die Website verlangt macOS 15 oder neuer; Intel-Macs werden nicht unterstützt."
          },
          {
            "q": "Nennt es die Sprecher beim Namen?",
            "a": "Es trennt die Stimmen als Speaker 1, 2 und so weiter. Mit Erlaubnis der Person können Sie eine Stimmprobe speichern, damit ein Name vorgeschlagen wird."
          },
          {
            "q": "Ist die Lizenz für 49 Dollar ein Abo?",
            "a": "Nein, es ist eine Einmalzahlung für die Mac-App. Cloud-Guthaben und ein eigener KI-Anbieter können zusätzlich kosten."
          },
          {
            "q": "Darf ich ein Gespräch ohne Bot aufnehmen?",
            "a": "Eine Aufnahme ohne Bot entbindet Sie nicht davon, die Teilnehmenden zu informieren und die nötige Einwilligung einzuholen. Keine Rechtsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "VoxStudio passt zu Nutzern eines Macs mit Apple Silicon, die Transkription, Diktat, Meeting-Aufnahme und untertitelte Videos an einem Ort wollen, mit Erkennung auf dem Mac. Stellen Sie den KI-Dienst bewusst ein, denn Zusammenfassungen und Textbereinigung können Text an einen Anbieter senden. Die Gratisstufe ist für lange Aufnahmen knapp. Wer ein kostenloses, quelloffenes Werkzeug will, nimmt MacParakeet oder Vibe."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[VoxStudio für Mac](https://voxstudio.me/mac), [Preise](https://voxstudio.me/pricing) und [Über uns](https://voxstudio.me/about), gelesen am 2. Januar 2027.",
          "Hilfeseiten [Sprachmodelle](https://voxstudio.me/help/mac/speech-models) und [Sprachen und Sprecherlabels](https://voxstudio.me/help/mac/model-language-speaker-support) vom 29. Dezember 2026.",
          "Hilfeseite [Diktat-Berechtigungen](https://voxstudio.me/help/mac/dictation-permissions) und [Datenschutzerklärung](https://voxstudio.me/privacy).",
          "[App-Store-Eintrag](https://apps.apple.com/app/id6808532600): Version 2.0.4, 31. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Beste Offline-Transkriptions-Apps für Mac](/de/power-local-llm/best-offline-speech-to-text-apps-for-mac): Empfehlungen für Dateien und Live-Untertitel.",
          "[Beste Offline-Diktier-Apps für Mac](/de/power-local-llm/best-offline-dictation-apps-for-mac): Tippen per Stimme.",
          "[MacParakeet Review](/de/power-local-llm/macparakeet-review): kostenlose Transkription von Dateien und Meetings.",
          "[Vibe Review](/de/power-local-llm/vibe-transcribe-review): kostenlose, quelloffene Datei-Transkription.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "VoxStudio Review: Vier lokale Sprachmodelle für Transkripte auf dem Mac",
      "description": "VoxStudio Review: Transkription auf dem Mac mit vier lokalen Sprachmodellen, Sprecherlabels, Diktat und Untertiteln. Gratis-Limits, Preis und Netzzugriffe.",
      "url": "https://www.promptquorum.com/de/power-local-llm/voxstudio-review",
      "inLanguage": "de",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac-Nutzer, die Aufnahmen transkribieren"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "Spracherkennung"
        },
        {
          "@type": "Thing",
          "name": "Transkription"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Startseite",
          "item": "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "VoxStudio Review",
          "item": "https://www.promptquorum.com/de/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "VoxStudio : quatre modèles vocaux locaux pour transcrire sur votre Mac",
    "seoTitle": "Avis VoxStudio : transcrire en local sur Mac",
    "intro": "VoxStudio est une application Mac de GREATWAY GLOBAL PTE. LTD. qui transforme enregistrements et réunions en transcriptions avec les locuteurs, saisit ce que vous dictez et monte des vidéos sous-titrées. Selon l’éditeur, la reconnaissance vocale tourne sur le Mac une fois les modèles téléchargés. L’application iPhone et iPad était en version 2.0.4 au 31 décembre 2026 ; le téléchargement Mac fournissait la build 8.0.7 le 2 janvier 2027, sans date de sortie publiée. PromptQuorum a lu les pages de l’éditeur et n’a ni installé ni exécuté l’application.",
    "metaDescription": "Avis VoxStudio : transcription sur Mac avec quatre modèles vocaux locaux, locuteurs, dictée et sous-titres. Limites gratuites, prix et accès réseau.",
    "twitterDescription": "VoxStudio transcrit sur un Mac Apple silicon, dicte dans les autres applications et monte des vidéos sous-titrées. Limites, prix et confidentialité.",
    "audience": "Utilisateurs de Mac avec des interviews, réunions ou vidéos qui veulent des transcriptions faites sur leur propre ordinateur.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis VoxStudio",
    "targetKeywords": [
      "avis voxstudio",
      "voxstudio",
      "voxstudio mac",
      "transcription hors ligne mac",
      "application dictée mac",
      "enregistrer réunion mac"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**VoxStudio transcrit l’audio et la vidéo sur un Mac Apple silicon avec quatre modèles vocaux locaux au choix.** **Il enregistre aussi les réunions sans bot, dicte dans les autres applications et monte des vidéos sous-titrées ; les résumés et la traduction demandent un modèle d’IA de votre choix.**",
    "quickAnswerTop": {
      "fr": {
        "question": "VoxStudio garde-t-il vos enregistrements sur votre Mac ?",
        "answer": "Pour la reconnaissance vocale sur le Mac, oui selon l’éditeur. Les résumés, la traduction et le nettoyage de la dictée utilisent le service d’IA que vous configurez, local ou cloud.",
        "bullets": [
          "Quatre modèles vocaux locaux, de 756 Mo à 2,47 Go.",
          "Free Basic : 15 minutes par transcription, 2 minutes par dictée.",
          "Lifetime pour le Mac : 49 dollars US une seule fois.",
          "Apple silicon avec macOS 15 ou plus récent, selon l’éditeur."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer VoxStudio",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que VoxStudio ?",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "Le télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Modèles vocaux et configuration",
        "anchor": "requirements"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
        "title": "En bref",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VoxStudio est une application Mac propriétaire qui transcrit la parole avec des modèles exécutés sur l’ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez un enregistrement ou vous parlez, et elle écrit les mots. Des fonctions d’IA facultatives résument ou traduisent ce texte."
          }
        ],
        "items": [
          "Maintenance : l’application iPhone et iPad a été mise à jour le 31 décembre 2026, aucun avertissement d’abandon ne s’applique.",
          "Transcription : Qwen3-ASR, Parakeet v3, Cohere Transcribe ou Whisper v3 turbo, selon les pages d’aide.",
          "Prix : gratuit avec limites, ou 49 dollars US une fois pour Mac Lifetime ; les offres cloud sont à part.",
          "Éditeur : GREATWAY GLOBAL PTE. LTD. à Singapour, selon sa [page À propos](https://voxstudio.me/about)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le site, les pages d’aide, la politique de confidentialité et la fiche App Store de VoxStudio. PromptQuorum n’a pas exécuté VoxStudio ni mesuré sa précision."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer VoxStudio",
        "content": "**Vérifiez d’abord quatre points : votre Mac, les limites gratuites, l’édition Mac voulue et vos réglages d’IA.**",
        "items": [
          "Mac : le [site](https://voxstudio.me/mac) demande Apple silicon et macOS 15 ou plus récent ; la [fiche App Store](https://apps.apple.com/app/id6808532600) indique macOS 14.0.",
          "Limites gratuites : après 14 jours d’essai, Free Basic s’arrête à 15 minutes par transcription, 2 minutes par dictée et 10 exports vidéo par jour de 30 minutes maximum.",
          "Édition : la version du Mac App Store ne saisit pas dans les autres applications ; le téléchargement direct le fait, [selon l’aide](https://voxstudio.me/help/mac/dictation-permissions).",
          "Réglages d’IA : le nettoyage du texte dicté est activé par défaut et peut envoyer le texte reconnu au modèle configuré. Désactivez-le pour une dictée sensible.",
          "Alternative : [MacParakeet](/fr/power-local-llm/macparakeet-review) est gratuit, open source et traite aussi fichiers et réunions."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "Qu’est-ce que VoxStudio ?",
        "content": [
          "**VoxStudio est un espace de travail pour la parole sur Mac : vous importez un fichier, enregistrez une réunion ou l’écran, ou dictez, et travaillez sur le texte à côté du lecteur.** Les sous-titres et un éditeur vidéo multipiste utilisent la même transcription.",
          "L’éditeur propose aussi une application iPhone et iPad et une version web. Elles traitent dans le cloud, sauf qu’un iPhone jumelé peut confier la transcription à votre propre Mac. Cet avis porte sur l’application Mac."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Le télécharger",
        "content": "**VoxStudio se télécharge gratuitement pour Mac, chez l’éditeur ou sur le Mac App Store.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Téléchargement",
            "Détails": "[VoxStudio pour Mac](https://voxstudio.me/mac) : DMG en direct, build 8.0.7 au 2 janvier 2027"
          },
          {
            "Élément": "App Store",
            "Détails": "[Fiche VoxStudio](https://apps.apple.com/app/id6808532600) : une édition Mac plus ancienne ; aussi l’application iPhone et iPad"
          },
          {
            "Élément": "Site",
            "Détails": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[Politique de confidentialité de VoxStudio](https://voxstudio.me/privacy)"
          },
          {
            "Élément": "Code source",
            "Détails": "Aucun trouvé"
          }
        ],
        "note": "Les modèles vocaux se téléchargent à part, dans l’application."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": "**Ces fonctions viennent des pages de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Transcription :** fichiers audio et vidéo, enregistrements d’écran et de réunion, liens YouTube ou X avec le téléchargement direct ; de 1 à 8 locuteurs, ou automatique.",
          "**Dictée :** maintenez un raccourci, parlez, le texte apparaît au curseur.",
          "**Réunions :** enregistre le son de l’application de visio et votre micro sur le Mac, sans bot dans l’appel. Un Meet Bot visible est une fonction cloud distincte, avec abonnement.",
          "**Vidéo :** montage multipiste avec sous-titres, export MP4 ou ProRes, timelines XML pour Premiere Pro et Final Cut Pro.",
          "**Exports et voix :** SRT, VTT, TXT, CSV et XLSX pour transcriptions et sous-titres, plus voix off et doublage avec une voix de référence."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Modèles vocaux et configuration",
        "content": "**Les langues couvertes dépendent du modèle choisi, et chaque modèle se télécharge séparément.**",
        "items": [
          "Qwen3-ASR : environ 2,47 Go, 30 langues listées.",
          "Parakeet v3 : environ 756 Mo, anglais et autres langues européennes.",
          "Cohere Transcribe : environ 1,43 Go, 14 langues ; il faut indiquer la langue.",
          "Whisper Large v3 Turbo : environ 868 Mo, une centaine de langues.",
          "Une langue listée ne garantit pas la même précision. Vérifiez un court extrait, comme le [conseille l’éditeur](https://voxstudio.me/help/mac/model-language-speaker-support)."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Prix et licence",
        "content": "**Le démarrage est gratuit ; l’application Mac complète se paie une fois, le travail cloud à part.**",
        "items": [
          "Essai : toutes les fonctions Mac pendant 14 jours, puis Free Basic.",
          "Mac Lifetime : 49 dollars US une fois, jusqu’à trois Mac, mises à jour logicielles gratuites et aucun crédit cloud récurrent.",
          "Offres cloud : Starter à 5 dollars US par mois ou 48 par an, Pro à 15 par mois ou 144 par an, sur la [page des prix](https://voxstudio.me/pricing).",
          "L’App Store affiche l’achat Starter à 4,99 dollars US : vérifiez le prix au moment de payer.",
          "Licence : propriétaire ; aucun code source public trouvé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les prix sont ceux de l’éditeur en dollars US au 2 janvier 2027 et peuvent changer. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": "**L’éditeur indique que l’enregistrement, la transcription, les locuteurs, la recherche et le montage tournent sur le Mac, et que résumés, traduction et chat y restent aussi avec un modèle dans Ollama ou LM Studio.** Avec un service d’IA cloud, la requête et le texte transcrit partent chez le fournisseur. L’application Mac se connecte quand même pour l’identification, la licence, les modèles, les mises à jour et les rapports de plantage, désactivables ; les statistiques d’usage sont désactivées par défaut. Selon la [politique de confidentialité](https://voxstudio.me/privacy), le traitement web et iPhone se fait dans le cloud.",
        "callouts": [
          {
            "type": "note",
            "text": "Ceci vient de la lecture des pages de l’éditeur, pas d’une surveillance du réseau. L’éditeur rapporte sur sa page des prix son propre test hors ligne avec une build plus ancienne."
          }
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
          "Principale différence"
        ],
        "rows": [
          {
            "Application": "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Principale différence": "Open source ; Apple silicon seulement"
          },
          {
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Principale différence": "Open source ; aussi Windows et Linux"
          },
          {
            "Application": "[MacWhisper](/fr/power-local-llm/macwhisper-review)",
            "Plateformes": "macOS, iOS",
            "Prix / licence": "Offre gratuite, Pro payant",
            "Principale différence": "Mac et iPhone, Whisper et Parakeet"
          },
          {
            "Application": "[Aiko](/fr/power-local-llm/aiko-review)",
            "Plateformes": "macOS, iOS, iPadOS",
            "Prix / licence": "Achat unique",
            "Principale différence": "Transcription de fichiers simple, aussi sur iPhone"
          }
        ],
        "note": "Faits tirés des fiches du répertoire PromptQuorum. Aucune de ces applications n’a été testée face à VoxStudio."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "VoxStudio fonctionne-t-il sans internet ?",
            "a": "Oui pour les tâches locales, selon l’éditeur, une fois la licence activée et les modèles téléchargés. Le cloud et les services d’IA en ligne demandent une connexion."
          },
          {
            "q": "Sur quels Mac fonctionne-t-il ?",
            "a": "Sur les Mac Apple silicon. Le site demande macOS 15 ou plus récent ; les Mac Intel ne sont pas pris en charge."
          },
          {
            "q": "Donne-t-il le nom des locuteurs ?",
            "a": "Il sépare les voix en Speaker 1, 2, etc. Avec l’accord de la personne, vous pouvez enregistrer un échantillon pour qu’un nom soit proposé."
          },
          {
            "q": "La licence à 49 dollars est-elle un abonnement ?",
            "a": "Non, c’est un paiement unique pour l’application Mac. Les crédits cloud et votre propre fournisseur d’IA peuvent coûter en plus."
          },
          {
            "q": "Puis-je enregistrer un appel sans bot ?",
            "a": "Enregistrer sans bot ne vous dispense pas d’informer les participants et d’obtenir le consentement exigé par la loi. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VoxStudio convient à un utilisateur de Mac Apple silicon qui veut transcription, dictée, enregistrement de réunions et vidéo sous-titrée au même endroit, avec la reconnaissance sur le Mac. Réglez le service d’IA en connaissance de cause, car les résumés et le nettoyage du texte peuvent envoyer du texte à un fournisseur. L’offre gratuite est courte pour les longs enregistrements. Pour un outil gratuit et open source, choisissez MacParakeet ou Vibe."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[VoxStudio pour Mac](https://voxstudio.me/mac), [prix](https://voxstudio.me/pricing) et [À propos](https://voxstudio.me/about), lus le 2 janvier 2027.",
          "Pages d’aide [modèles vocaux](https://voxstudio.me/help/mac/speech-models) et [langues et locuteurs](https://voxstudio.me/help/mac/model-language-speaker-support), datées du 29 décembre 2026.",
          "Page d’aide [autorisations de dictée](https://voxstudio.me/help/mac/dictation-permissions) et [politique de confidentialité](https://voxstudio.me/privacy).",
          "[Fiche App Store](https://apps.apple.com/app/id6808532600) : version 2.0.4, 31 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Meilleures applications de transcription hors ligne pour Mac](/fr/power-local-llm/best-offline-speech-to-text-apps-for-mac): choix pour fichiers et sous-titres en direct.",
          "[Meilleures applications de dictée hors ligne pour Mac](/fr/power-local-llm/best-offline-dictation-apps-for-mac): saisie à la voix.",
          "[Avis MacParakeet](/fr/power-local-llm/macparakeet-review): transcription gratuite de fichiers et réunions.",
          "[Avis Vibe](/fr/power-local-llm/vibe-transcribe-review): transcription de fichiers gratuite et open source.",
          "[Répertoire des logiciels d’IA locale](/fr/directory): le catalogue complet des outils d’IA locale."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "VoxStudio : quatre modèles vocaux locaux pour transcrire sur votre Mac",
      "description": "Avis VoxStudio : transcription sur Mac avec quatre modèles vocaux locaux, locuteurs, dictée et sous-titres. Limites gratuites, prix et accès réseau.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/voxstudio-review",
      "inLanguage": "fr",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Utilisateurs de Mac qui transcrivent des enregistrements"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "Reconnaissance vocale"
        },
        {
          "@type": "Thing",
          "name": "Transcription"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Accueil",
          "item": "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "avis VoxStudio",
          "item": "https://www.promptquorum.com/fr/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "VoxStudioレビュー：4つのローカル音声モデルでMac上の文字起こし",
    "seoTitle": "VoxStudioレビュー：Macでローカル文字起こし",
    "intro": "VoxStudioはGREATWAY GLOBAL PTE. LTD.のMac向けアプリで、録音や会議を話者ラベル付きの文字起こしにし、話した内容を入力し、字幕付きの動画を編集します。開発元によると、モデルをダウンロードした後の音声認識はMac上で行われます。iPhone・iPad版は2026年12月31日時点でバージョン2.0.4、Mac版のダウンロードは2027年1月2日時点でビルド8.0.7でした（公開日の記載なし）。PromptQuorumは開発元のページを読んだのみで、アプリはインストールも実行もしていません。",
    "metaDescription": "VoxStudioレビュー：4つのローカル音声モデル、話者ラベル、音声入力、字幕に対応したMacの文字起こし。無料版の制限、価格、通信内容を解説。",
    "twitterDescription": "VoxStudioはAppleシリコンMacで文字起こしし、他のアプリへの音声入力や字幕付き動画編集もできます。制限、価格、プライバシー。",
    "audience": "インタビュー、会議、動画を自分のパソコンで文字起こししたいMacユーザー向け。",
    "readTime": "6分で読めます",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VoxStudioレビュー",
    "targetKeywords": [
      "voxstudio レビュー",
      "voxstudio",
      "voxstudio mac",
      "mac 文字起こし オフライン",
      "mac 音声入力 アプリ",
      "mac 会議 録音"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**VoxStudioは、4つのローカル音声モデルから選んで、AppleシリコンMacで音声と動画を文字起こしします。** **ボットなしの会議録音、他アプリへの音声入力、字幕付き動画編集にも対応し、要約や翻訳には自分で選ぶAIモデルが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "VoxStudioの録音データはMac内にとどまりますか？",
        "answer": "開発元によると、Mac上の音声認識ではとどまります。要約、翻訳、音声入力の整形は、設定したAIサービス（ローカルモデルまたはクラウド）を使います。",
        "bullets": [
          "ローカル音声モデルは4種類、756 MB〜2.47 GB。",
          "Free Basic：文字起こし1回15分、音声入力1回2分まで。",
          "Mac用Lifetimeは49米ドルの買い切り。",
          "開発元の案内ではAppleシリコンとmacOS 15以降。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "要点",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "VoxStudioとは",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "開発元が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "音声モデルと動作要件",
        "anchor": "requirements"
      },
      {
        "label": "価格とライセンス",
        "anchor": "price"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替アプリ",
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
        "title": "まとめ",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VoxStudioは、コンピューター上で動くモデルで音声を文字にする、ソース非公開のMacアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音を読み込むか話しかけると、言葉が文章になります。任意のAI機能で要約や翻訳もできます。"
          }
        ],
        "items": [
          "保守状況：iPhone・iPad版が2026年12月31日に更新されており、更新停滞の警告は該当しません。",
          "文字起こし：ヘルプによるとQwen3-ASR、Parakeet v3、Cohere Transcribe、Whisper v3 turbo。",
          "価格：制限付きで無料、Mac Lifetimeは49米ドルの買い切り。クラウドプランは別料金。",
          "開発元：[会社情報ページ](https://voxstudio.me/about)によるとシンガポールのGREATWAY GLOBAL PTE. LTD.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューはVoxStudioの公式サイト、ヘルプ、プライバシーポリシー、App Store掲載情報に基づきます。PromptQuorumはアプリを実行しておらず、精度も測定していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**まず4点を確認してください。お使いのMac、無料版の制限、Mac版の種類、AI設定です。**",
        "items": [
          "Mac：[公式サイト](https://voxstudio.me/mac)はAppleシリコンとmacOS 15以降を要件とし、[App Storeの掲載](https://apps.apple.com/app/id6808532600)はmacOS 14.0としています。",
          "無料版の制限：14日間の試用後、Free Basicは文字起こし1回15分、音声入力1回2分、動画書き出しは1日10回（各30分まで）です。",
          "版の違い：[ヘルプ](https://voxstudio.me/help/mac/dictation-permissions)によると、Mac App Store版は他のアプリに直接入力せず、直接ダウンロード版は入力します。",
          "AI設定：音声入力の文章整形は初期状態でオンで、認識した文章を設定中のモデルに送ることがあります。機密内容ではオフにしてください。",
          "代替候補：[MacParakeet](/ja/power-local-llm/macparakeet-review)は無料のオープンソースで、ファイルや会議にも対応します。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "VoxStudioとは",
        "content": [
          "**VoxStudioは、Macで話し言葉の素材を扱う作業環境です。ファイルの読み込み、会議や画面の録画、音声入力を行い、プレーヤーの横で文章を編集します。** 字幕とマルチトラック動画エディタも同じ文字起こしを使います。",
          "iPhone・iPad版とWeb版もあります。これらはクラウドで処理しますが、ペアリングしたiPhoneは自分のMacに文字起こしを任せることもできます。本レビューはMac版が対象です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**Mac版は開発元の直接ダウンロードかMac App Storeから無料で入手できます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "内容": "[Mac版VoxStudio](https://voxstudio.me/mac)：DMGの直接ダウンロード、2027年1月2日時点でビルド8.0.7"
          },
          {
            "項目": "App Store",
            "内容": "[VoxStudioの掲載ページ](https://apps.apple.com/app/id6808532600)：より古いMac版。iPhone・iPad版も同じページ"
          },
          {
            "項目": "公式サイト",
            "内容": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "項目": "プライバシー",
            "内容": "[VoxStudioのプライバシーポリシー](https://voxstudio.me/privacy)"
          },
          {
            "項目": "ソースコード",
            "内容": "見つかりません"
          }
        ],
        "note": "音声モデルはアプリ内で別途ダウンロードします。"
      },
      "features": {
        "id": "key-features",
        "title": "開発元が説明する機能",
        "content": "**以下は開発元のページの記載で、ここでは検証していません。**",
        "items": [
          "**文字起こし：** 音声・動画ファイル、画面や会議の録画、直接ダウンロード版ではYouTubeやXのリンクにも対応。話者数は1〜8人の指定か自動。",
          "**音声入力：** ショートカットを押しながら話すと、カーソル位置に文章が入ります。",
          "**会議：** 会議アプリの音声とマイクをMac上で録音し、通話にボットは参加しません。参加型のMeet Botは定期契約が必要な別のクラウド機能です。",
          "**動画：** 字幕付きのマルチトラック編集、MP4やProResの書き出し、Premiere ProとFinal Cut Pro向けのXMLタイムライン。",
          "**書き出しと音声：** 文字起こしと字幕はSRT、VTT、TXT、CSV、XLSX。参照音声を使ったナレーションや吹き替えも可能。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "音声モデルと動作要件",
        "content": "**対応言語は選ぶモデルで決まり、モデルはそれぞれ別にダウンロードします。**",
        "items": [
          "Qwen3-ASR：約2.47 GB、掲載言語は30（日本語を含む）。",
          "Parakeet v3：約756 MB、英語などの欧州言語。日本語は一覧にありません。",
          "Cohere Transcribe：約1.43 GB、14言語（日本語を含む）。言語の指定が必要です。",
          "Whisper Large v3 Turbo：約868 MB、約100言語。",
          "掲載言語でも精度が同じとは限りません。[開発元の案内](https://voxstudio.me/help/mac/model-language-speaker-support)どおり、短いサンプルで確認してください。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "価格とライセンス",
        "content": "**無料で始められ、Macアプリの全機能は買い切り、クラウド処理は別料金です。**",
        "items": [
          "試用：14日間はMacの全機能、その後はFree Basic。",
          "Mac Lifetime：49米ドルの買い切り、最大3台、ソフト更新は無料、毎月のクラウドクレジットは含まれません。",
          "クラウドプラン：[価格ページ](https://voxstudio.me/pricing)ではStarterが月5米ドルまたは年48米ドル、Proが月15米ドルまたは年144米ドル。",
          "App StoreのStarter購入は4.99米ドルと表示されているため、購入画面で確認してください。",
          "ライセンス：プロプライエタリ。公開ソースコードは見つかりません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "価格は2027年1月2日時点の開発元の米ドル表示で、変わることがあります。法的助言ではありません。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": "**開発元は、録音、文字起こし、話者ラベル、検索、編集はMac上で行われ、OllamaやLM Studioのモデルを使えば要約、翻訳、チャットもMac内にとどまると説明しています。** クラウドAIを使うと、指示文と文字起こしの文章が提供元に送られます。Mac版もサインイン、ライセンス確認、モデル取得、更新、クラッシュ報告（オフにできます）では通信し、利用状況の解析は初期状態でオフです。[プライバシーポリシー](https://voxstudio.me/privacy)はWebとiPhoneの処理をクラウド処理としています。",
        "callouts": [
          {
            "type": "note",
            "text": "開発元のページを読んだ内容であり、通信を監視した結果ではありません。開発元は価格ページで、以前のビルドによる自社のオフライン試験を公開しています。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "対応OS": "macOS",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "オープンソース。Appleシリコンのみ"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "オープンソース。WindowsとLinuxにも対応"
          },
          {
            "アプリ": "[MacWhisper](/ja/power-local-llm/macwhisper-review)",
            "対応OS": "macOS, iOS",
            "価格／ライセンス": "無料版あり、Proは有料",
            "主な違い": "MacとiPhone、WhisperとParakeet"
          },
          {
            "アプリ": "[Aiko](/ja/power-local-llm/aiko-review)",
            "対応OS": "macOS, iOS, iPadOS",
            "価格／ライセンス": "買い切り",
            "主な違い": "手軽なファイル文字起こし、iPhoneにも対応"
          }
        ],
        "note": "PromptQuorumのディレクトリ掲載情報に基づきます。VoxStudioとの比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日本語の会議を文字起こしするには、どのモデルを選びますか？",
            "a": "ヘルプの一覧ではQwen3-ASR、Cohere Transcribe、Whisper v3 turboが日本語に対応し、Parakeet v3には日本語がありません。本番の前に短い録音で確認してください。"
          },
          {
            "q": "インターネットなしで使えますか？",
            "a": "開発元によると、ライセンス認証とモデル取得の後は、ローカル処理はオフラインで使えます。クラウドやオンラインのAIには接続が必要です。"
          },
          {
            "q": "どのMacで動きますか？",
            "a": "AppleシリコンのMacです。公式サイトはmacOS 15以降を要件とし、IntelのMacには対応しません。"
          },
          {
            "q": "49ドルのライセンスはサブスクリプションですか？",
            "a": "いいえ、Mac版の買い切りです。クラウドクレジットや自分のAI提供元の料金は別にかかることがあります。"
          },
          {
            "q": "ボットなしで通話を録音してもよいですか？",
            "a": "ボットがなくても、参加者に知らせ、法律で必要な同意を得る義務はなくなりません。法的助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "VoxStudioは、文字起こし、音声入力、会議録音、字幕付き動画を1か所にまとめ、認識はMac上で行いたいAppleシリコンMacのユーザーに向いています。要約や文章整形では文章が外部に送られることがあるため、AIサービスの設定は意識して選んでください。無料版は長い録音には短めです。無料のオープンソースがよければMacParakeetかVibeを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Mac版VoxStudio](https://voxstudio.me/mac)、[価格](https://voxstudio.me/pricing)、[会社情報](https://voxstudio.me/about)（2027年1月2日確認）。",
          "ヘルプ[音声モデル](https://voxstudio.me/help/mac/speech-models)と[言語と話者ラベル](https://voxstudio.me/help/mac/model-language-speaker-support)（2026年12月29日付）。",
          "ヘルプ[音声入力の権限](https://voxstudio.me/help/mac/dictation-permissions)と[プライバシーポリシー](https://voxstudio.me/privacy)。",
          "[App Storeの掲載](https://apps.apple.com/app/id6808532600)：バージョン2.0.4、2026年12月31日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Mac向けオフライン文字起こしアプリ](/ja/power-local-llm/best-offline-speech-to-text-apps-for-mac)：ファイルとライブ字幕のおすすめ。",
          "[Mac向けオフライン音声入力アプリ](/ja/power-local-llm/best-offline-dictation-apps-for-mac)：声で文字入力。",
          "[MacParakeetレビュー](/ja/power-local-llm/macparakeet-review)：ファイルと会議の無料文字起こし。",
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review)：無料のオープンソースのファイル文字起こし。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "VoxStudioレビュー：4つのローカル音声モデルでMac上の文字起こし",
      "description": "VoxStudioレビュー：4つのローカル音声モデル、話者ラベル、音声入力、字幕に対応したMacの文字起こし。無料版の制限、価格、通信内容を解説。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/voxstudio-review",
      "inLanguage": "ja",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "録音を文字起こしするMacユーザー"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "音声認識"
        },
        {
          "@type": "Thing",
          "name": "文字起こし"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "ホーム",
          "item": "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "VoxStudioレビュー",
          "item": "https://www.promptquorum.com/ja/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "VoxStudio 评测：用四种本地语音模型在 Mac 上转写",
    "seoTitle": "VoxStudio 评测：在 Mac 上本地转写",
    "intro": "VoxStudio 是 GREATWAY GLOBAL PTE. LTD. 推出的 Mac 应用，可把录音和会议转成带说话人标签的文字，把口述内容输入电脑，并剪辑带字幕的视频。开发者称，模型下载完成后语音识别在 Mac 上运行。iPhone 和 iPad 版在 2026 年 12 月 31 日为 2.0.4 版；2027 年 1 月 2 日 Mac 下载提供的是 8.0.7 构建版，未公布发布日期。PromptQuorum 阅读了开发者的页面，没有安装或运行该应用。",
    "metaDescription": "VoxStudio 评测：Mac 本地转写，四种语音模型、说话人标签、语音输入和字幕。免费版限制、价格以及哪些内容会联网。",
    "twitterDescription": "VoxStudio 在 Apple 芯片 Mac 上转写录音，可向其他应用语音输入并剪辑带字幕的视频。限制、价格与隐私。",
    "audience": "有访谈、会议或视频素材、希望在自己电脑上完成转写的 Mac 用户。",
    "readTime": "6 分钟阅读",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VoxStudio 评测",
    "targetKeywords": [
      "voxstudio 评测",
      "voxstudio",
      "voxstudio mac",
      "mac 离线转写",
      "mac 语音输入软件",
      "mac 会议录音"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**VoxStudio 在 Apple 芯片 Mac 上转写音频和视频，提供四种本地语音模型可选。** **它还能不派机器人录制会议、向其他应用语音输入、剪辑带字幕的视频；摘要和翻译需要你自选的 AI 模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "VoxStudio 会把录音留在 Mac 上吗？",
        "answer": "开发者称，Mac 上的语音识别如此。摘要、翻译和语音输入润色使用你配置的 AI 服务，可以是本地模型，也可以是云服务商。",
        "bullets": [
          "四种本地语音模型，大小 756 MB 到 2.47 GB。",
          "Free Basic：每次转写 15 分钟，每次语音输入 2 分钟。",
          "Mac 版 Lifetime：一次性 49 美元。",
          "开发者要求 Apple 芯片和 macOS 15 或更高版本。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 VoxStudio 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "VoxStudio 是什么？",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "开发者介绍的功能",
        "anchor": "key-features"
      },
      {
        "label": "语音模型与系统要求",
        "anchor": "requirements"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        "title": "要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VoxStudio 是一款闭源 Mac 应用，用运行在电脑上的模型把语音转成文字。"
          },
          {
            "type": "plain-terms",
            "text": "你交给它一段录音或直接说话，它就写出文字。可选的 AI 功能还能对文字做摘要或翻译。"
          }
        ],
        "items": [
          "维护情况：iPhone 和 iPad 版于 2026 年 12 月 31 日更新，因此不适用停更警告。",
          "转写：帮助页列出 Qwen3-ASR、Parakeet v3、Cohere Transcribe 和 Whisper v3 turbo。",
          "价格：有限制的免费版，或 Mac Lifetime 一次性 49 美元；云套餐另计。",
          "开发者：据[公司介绍页](https://voxstudio.me/about)，是新加坡的 GREATWAY GLOBAL PTE. LTD.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 VoxStudio 官网、帮助页、隐私政策和 App Store 页面。PromptQuorum 没有运行 VoxStudio，也没有测量其准确率。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 VoxStudio 之前",
        "content": "**先确认四件事：你的 Mac、免费限制、要哪个 Mac 版本、AI 设置。**",
        "items": [
          "Mac：[官网](https://voxstudio.me/mac)要求 Apple 芯片和 macOS 15 或更高版本；[App Store 页面](https://apps.apple.com/app/id6808532600)写的是 macOS 14.0。",
          "免费限制：14 天试用后，Free Basic 每次转写最多 15 分钟，每次语音输入 2 分钟，每天 10 次视频导出，每次最长 30 分钟。",
          "版本：据[帮助页](https://voxstudio.me/help/mac/dictation-permissions)，Mac App Store 版不会向其他应用键入，官网直接下载版可以。",
          "AI 设置：语音输入的文字润色默认开启，可能把识别出的文字发给所配置的模型。涉及敏感内容时请关闭。",
          "替代选择：[MacParakeet](/zh/power-local-llm/macparakeet-review) 免费开源，同样处理文件和会议。"
        ],
        "note": "阅读日期：2027 年 1 月 2 日。"
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "VoxStudio 是什么？",
        "content": [
          "**VoxStudio 是 Mac 上处理语音素材的工作区：导入文件、录制会议或屏幕、或口述，然后在播放器旁处理文字。** 字幕和多轨视频编辑器使用同一份转写稿。",
          "开发者还提供 iPhone 和 iPad 版以及网页版。它们在云端处理，但配对后的 iPhone 可以让你自己的 Mac 完成转写。本评测针对 Mac 版。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**Mac 版可免费下载，来自开发者官网或 Mac App Store。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "下载",
            "说明": "[VoxStudio Mac 版](https://voxstudio.me/mac)：DMG 直接下载，2027 年 1 月 2 日为 8.0.7 构建版"
          },
          {
            "项目": "App Store",
            "说明": "[VoxStudio 页面](https://apps.apple.com/app/id6808532600)：较旧的 Mac 版本，同时也是 iPhone 和 iPad 应用"
          },
          {
            "项目": "官网",
            "说明": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "项目": "隐私政策",
            "说明": "[VoxStudio 隐私政策](https://voxstudio.me/privacy)"
          },
          {
            "项目": "源代码",
            "说明": "未找到"
          }
        ],
        "note": "语音模型在应用内另行下载。"
      },
      "features": {
        "id": "key-features",
        "title": "开发者介绍的功能",
        "content": "**以下功能来自开发者页面，本站均未测试。**",
        "items": [
          "**转写：** 音视频文件、屏幕和会议录制，直接下载版还支持 YouTube 和 X 链接；说话人数可设 1 到 8 或自动。",
          "**语音输入：** 按住快捷键说话，文字出现在光标处。",
          "**会议：** 在 Mac 上录下会议应用的声音和麦克风，通话中没有机器人。可见的 Meet Bot 是需订阅的独立云功能。",
          "**视频：** 带字幕的多轨剪辑，导出 MP4 或 ProRes，为 Premiere Pro 和 Final Cut Pro 导出 XML 时间线。",
          "**导出与配音：** 转写稿和字幕支持 SRT、VTT、TXT、CSV、XLSX，还可用参考声音做旁白和配音。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "语音模型与系统要求",
        "content": "**支持的语言取决于所选模型，每个模型单独下载。**",
        "items": [
          "Qwen3-ASR：约 2.47 GB，列出 30 种语言（含中文和粤语）。",
          "Parakeet v3：约 756 MB，英语及其他欧洲语言，不含中文。",
          "Cohere Transcribe：约 1.43 GB，14 种语言，需指定语言。",
          "Whisper Large v3 Turbo：约 868 MB，约 100 种语言。",
          "列出某种语言不代表准确率相同，请按[开发者建议](https://voxstudio.me/help/mac/model-language-speaker-support)先试一小段。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "价格与许可",
        "content": "**入门免费；Mac 完整功能一次性付费，云端处理另付。**",
        "items": [
          "试用：14 天内开放全部 Mac 功能，之后为 Free Basic。",
          "Mac Lifetime：一次性 49 美元，最多三台 Mac，软件升级免费，不含定期云额度。",
          "云套餐：据[价格页](https://voxstudio.me/pricing)，Starter 每月 5 美元或每年 48 美元，Pro 每月 15 美元或每年 144 美元。",
          "App Store 上的 Starter 内购标价 4.99 美元，请以结算页为准。",
          "许可：专有软件，未找到公开源代码。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "价格为开发者在 2027 年 1 月 2 日标示的美元价格，可能变动。本文不构成法律意见。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": "**开发者称录音、转写、说话人标签、搜索和剪辑都在 Mac 上运行；如果使用 Ollama 或 LM Studio 中的模型，摘要、翻译和对话也留在本机。** 使用云端 AI 服务时，提示和转写文字会发给服务商。Mac 版仍会联网进行登录、许可验证、模型下载、更新和崩溃报告（可关闭）；使用情况分析默认关闭。[隐私政策](https://voxstudio.me/privacy)说明网页版和 iPhone 版属于云端处理。",
        "callouts": [
          {
            "type": "note",
            "text": "以上来自阅读开发者页面，并非监测网络流量。开发者在价格页公布了用旧版本做的离线测试。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "平台": "macOS",
            "价格／许可": "免费／GPL-3.0",
            "主要区别": "开源，仅限 Apple 芯片"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "开源，也支持 Windows 和 Linux"
          },
          {
            "应用": "[MacWhisper](/zh/power-local-llm/macwhisper-review)",
            "平台": "macOS, iOS",
            "价格／许可": "有免费版，Pro 付费",
            "主要区别": "支持 Mac 和 iPhone，Whisper 与 Parakeet"
          },
          {
            "应用": "[Aiko](/zh/power-local-llm/aiko-review)",
            "平台": "macOS, iOS, iPadOS",
            "价格／许可": "一次性付费",
            "主要区别": "简单的文件转写，也支持 iPhone"
          }
        ],
        "note": "信息来自 PromptQuorum 目录记录。这些应用均未与 VoxStudio 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "VoxStudio 能离线使用吗？",
            "a": "开发者称，激活许可并下载模型后，本地任务可以离线运行。云端和在线 AI 服务需要联网。"
          },
          {
            "q": "支持哪些 Mac？",
            "a": "Apple 芯片的 Mac。官网要求 macOS 15 或更高版本，不支持 Intel Mac。"
          },
          {
            "q": "能标出说话人姓名吗？",
            "a": "它把声音区分为 Speaker 1、2 等。经本人同意保存声音样本后，可以得到姓名建议。"
          },
          {
            "q": "49 美元的许可是订阅吗？",
            "a": "不是，是 Mac 版的一次性付费。云额度和你自己的 AI 服务商可能另外收费。"
          },
          {
            "q": "可以不用机器人录制通话吗？",
            "a": "即使没有机器人，你仍须告知参与者并取得法律要求的同意。本文不构成法律意见。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你使用 Apple 芯片 Mac，想把转写、语音输入、会议录音和带字幕的视频放在一处，并在本机完成识别，VoxStudio 很合适。请有意识地设置 AI 服务，因为摘要和文字润色可能把文字发给服务商。免费版对长录音偏短。想要免费开源工具，可选 MacParakeet 或 Vibe。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[VoxStudio Mac 版](https://voxstudio.me/mac)、[价格](https://voxstudio.me/pricing)和[公司介绍](https://voxstudio.me/about)，2027 年 1 月 2 日阅读。",
          "帮助页[语音模型](https://voxstudio.me/help/mac/speech-models)和[语言与说话人标签](https://voxstudio.me/help/mac/model-language-speaker-support)，日期 2026 年 12 月 29 日。",
          "帮助页[语音输入权限](https://voxstudio.me/help/mac/dictation-permissions)和[隐私政策](https://voxstudio.me/privacy)。",
          "[App Store 页面](https://apps.apple.com/app/id6808532600)：2.0.4 版，2026 年 12 月 31 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Mac 最佳离线语音转文字应用](/zh/power-local-llm/best-offline-speech-to-text-apps-for-mac)：文件和实时字幕的推荐。",
          "[Mac 最佳离线语音输入应用](/zh/power-local-llm/best-offline-dictation-apps-for-mac)：用声音打字。",
          "[MacParakeet 评测](/zh/power-local-llm/macparakeet-review)：免费的文件和会议转写。",
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review)：免费开源的文件转写。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整目录。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "VoxStudio 评测：用四种本地语音模型在 Mac 上转写",
      "description": "VoxStudio 评测：Mac 本地转写，四种语音模型、说话人标签、语音输入和字幕。免费版限制、价格以及哪些内容会联网。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/voxstudio-review",
      "inLanguage": "zh",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "需要转写录音的 Mac 用户"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "语音识别"
        },
        {
          "@type": "Thing",
          "name": "转写"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "首页",
          "item": "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "VoxStudio 评测",
          "item": "https://www.promptquorum.com/zh/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "Reseña de VoxStudio: cuatro modelos de voz locales para transcribir en tu Mac",
    "seoTitle": "Reseña de VoxStudio: transcripción local en Mac",
    "intro": "VoxStudio es una app para Mac de GREATWAY GLOBAL PTE. LTD. que convierte grabaciones y reuniones en transcripciones con hablantes, escribe lo que dictas y edita vídeo con subtítulos. Según el desarrollador, el reconocimiento de voz se ejecuta en el Mac una vez descargados los modelos. La app para iPhone y iPad estaba en la versión 2.0.4 el 31 de diciembre de 2026; la descarga para Mac entregaba la compilación 8.0.7 el 2 de enero de 2027, sin fecha de lanzamiento publicada. PromptQuorum leyó las páginas del desarrollador y no ha instalado ni ejecutado la app.",
    "metaDescription": "Reseña de VoxStudio: transcripción en Mac con cuatro modelos de voz locales, hablantes, dictado y subtítulos. Límites gratis, precio y qué sale a la red.",
    "twitterDescription": "VoxStudio transcribe en un Mac con Apple silicon, dicta en otras apps y edita vídeo con subtítulos. Límites, precio y privacidad.",
    "audience": "Usuarios de Mac con entrevistas, reuniones o vídeos que quieren transcripciones hechas en su propio equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de VoxStudio",
    "targetKeywords": [
      "voxstudio reseña",
      "voxstudio",
      "voxstudio mac",
      "transcripción sin conexión mac",
      "app de dictado mac",
      "grabar reuniones mac"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**VoxStudio transcribe audio y vídeo en un Mac con Apple silicon con cuatro modelos de voz locales a elegir.** **También graba reuniones sin bot, dicta en otras apps y edita vídeo subtitulado; los resúmenes y la traducción necesitan un modelo de IA que tú elijas.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿VoxStudio mantiene tus grabaciones en tu Mac?",
        "answer": "En el reconocimiento de voz en el Mac, sí, según el desarrollador. Los resúmenes, la traducción y la corrección del dictado usan el servicio de IA que configures, local o en la nube.",
        "bullets": [
          "Cuatro modelos de voz locales, de 756 MB a 2,47 GB.",
          "Free Basic: 15 minutos por transcripción, 2 minutos por dictado.",
          "Lifetime para Mac: 49 dólares estadounidenses una sola vez.",
          "Apple silicon con macOS 15 o posterior, según el desarrollador."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar VoxStudio",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es VoxStudio?",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describe el desarrollador",
        "anchor": "key-features"
      },
      {
        "label": "Modelos de voz y requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
        "title": "En resumen",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VoxStudio es una app de Mac de código cerrado que transcribe la voz con modelos que se ejecutan en el ordenador."
          },
          {
            "type": "plain-terms",
            "text": "Le das una grabación o le hablas, y escribe las palabras. Las funciones de IA opcionales resumen o traducen ese texto."
          }
        ],
        "items": [
          "Mantenimiento: la app para iPhone y iPad se actualizó el 31 de diciembre de 2026, así que no corresponde aviso de abandono.",
          "Transcripción: Qwen3-ASR, Parakeet v3, Cohere Transcribe o Whisper v3 turbo, según las páginas de ayuda.",
          "Precio: gratis con límites, o 49 dólares una vez por Mac Lifetime; los planes en la nube van aparte.",
          "Desarrollador: GREATWAY GLOBAL PTE. LTD. en Singapur, según su [página sobre la empresa](https://voxstudio.me/about)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en la web, la ayuda, la política de privacidad y la ficha de App Store de VoxStudio. PromptQuorum no ha ejecutado VoxStudio ni medido su precisión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar VoxStudio",
        "content": "**Comprueba primero cuatro cosas: tu Mac, los límites gratuitos, la edición para Mac que quieres y tus ajustes de IA.**",
        "items": [
          "Mac: la [web](https://voxstudio.me/mac) pide Apple silicon y macOS 15 o posterior; la [ficha de App Store](https://apps.apple.com/app/id6808532600) indica macOS 14.0.",
          "Límites gratis: tras 14 días de prueba, Free Basic se detiene en 15 minutos por transcripción, 2 minutos por dictado y 10 exportaciones de vídeo al día de hasta 30 minutos.",
          "Edición: la versión del Mac App Store no escribe en otras apps; la descarga directa sí, [según la ayuda](https://voxstudio.me/help/mac/dictation-permissions).",
          "Ajustes de IA: la corrección del texto dictado viene activada y puede enviar el texto reconocido al modelo configurado. Desactívala si dictas algo delicado.",
          "Alternativa: [MacParakeet](/es/power-local-llm/macparakeet-review) es gratis, de código abierto y también trata archivos y reuniones."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "¿Qué es VoxStudio?",
        "content": [
          "**VoxStudio es un espacio de trabajo para material hablado en Mac: importas un archivo, grabas una reunión o la pantalla, o dictas, y trabajas con el texto junto al reproductor.** Los subtítulos y un editor de vídeo multipista usan la misma transcripción.",
          "El desarrollador ofrece además una app para iPhone y iPad y una versión web. Procesan en la nube, salvo que un iPhone vinculado puede pedir la transcripción a tu propio Mac. Esta reseña trata la app de Mac."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**VoxStudio se descarga gratis para Mac, desde el desarrollador o desde el Mac App Store.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Descarga",
            "Detalles": "[VoxStudio para Mac](https://voxstudio.me/mac): DMG de descarga directa, compilación 8.0.7 a 2 de enero de 2027"
          },
          {
            "Elemento": "App Store",
            "Detalles": "[Ficha de VoxStudio](https://apps.apple.com/app/id6808532600): una edición de Mac más antigua; también la app de iPhone y iPad"
          },
          {
            "Elemento": "Web",
            "Detalles": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[Política de privacidad de VoxStudio](https://voxstudio.me/privacy)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "No encontrado"
          }
        ],
        "note": "Los modelos de voz se descargan aparte dentro de la app."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describe el desarrollador",
        "content": "**Estas funciones salen de las páginas del desarrollador; ninguna se ha probado aquí.**",
        "items": [
          "**Transcripción:** archivos de audio y vídeo, grabaciones de pantalla y reuniones, y enlaces de YouTube o X en la descarga directa; de 1 a 8 hablantes o automático.",
          "**Dictado:** mantén un atajo, habla y el texto aparece en el cursor.",
          "**Reuniones:** graba en el Mac el sonido de la app de reuniones y tu micrófono, sin bot en la llamada. Un Meet Bot visible es una función en la nube aparte, con suscripción.",
          "**Vídeo:** edición multipista con subtítulos, exportación en MP4 o ProRes y líneas de tiempo XML para Premiere Pro y Final Cut Pro.",
          "**Exportaciones y voces:** SRT, VTT, TXT, CSV y XLSX para transcripciones y subtítulos, además de voz en off y doblaje con una voz de referencia."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Modelos de voz y requisitos",
        "content": "**Los idiomas dependen del modelo que elijas, y cada modelo se descarga por separado.**",
        "items": [
          "Qwen3-ASR: unos 2,47 GB, 30 idiomas listados.",
          "Parakeet v3: unos 756 MB, inglés y otros idiomas europeos.",
          "Cohere Transcribe: unos 1,43 GB, 14 idiomas; hay que indicar el idioma.",
          "Whisper Large v3 Turbo: unos 868 MB, alrededor de 100 idiomas.",
          "Que un idioma figure no garantiza la misma precisión. Comprueba una muestra corta, como [aconseja el desarrollador](https://voxstudio.me/help/mac/model-language-speaker-support)."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Precio y licencia",
        "content": "**Empezar es gratis; la app completa de Mac se paga una vez y el trabajo en la nube aparte.**",
        "items": [
          "Prueba: todas las funciones de Mac durante 14 días, luego Free Basic.",
          "Mac Lifetime: 49 dólares una vez, hasta tres Mac, con actualizaciones gratuitas y sin créditos en la nube recurrentes.",
          "Planes en la nube: Starter 5 dólares al mes o 48 al año, Pro 15 al mes o 144 al año, en la [página de precios](https://voxstudio.me/pricing).",
          "App Store muestra la compra Starter a 4,99 dólares, así que confirma el precio al pagar.",
          "Licencia: propietaria; no se encontró código fuente público."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Los precios son las cifras en dólares del desarrollador a 2 de enero de 2027 y pueden cambiar. Esto no es asesoramiento legal."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": "**El desarrollador afirma que grabación, transcripción, hablantes, búsqueda y edición se ejecutan en tu Mac, y que resúmenes, traducción y chat también se quedan ahí si usas un modelo en Ollama o LM Studio.** Con un servicio de IA en la nube, la petición y el texto transcrito van al proveedor. La app de Mac se conecta igualmente para iniciar sesión, comprobar la licencia, descargar modelos, actualizarse y enviar informes de fallos, que puedes desactivar; las estadísticas de uso vienen desactivadas. La [política de privacidad](https://voxstudio.me/privacy) dice que el procesamiento web y de iPhone es en la nube.",
        "callouts": [
          {
            "type": "note",
            "text": "Esto procede de leer las páginas del desarrollador, no de vigilar el tráfico de red. El desarrollador publica en su página de precios su propia prueba sin conexión con una compilación anterior."
          }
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Código abierto; solo Apple silicon"
          },
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Código abierto; también Windows y Linux"
          },
          {
            "App": "[MacWhisper](/es/power-local-llm/macwhisper-review)",
            "Plataformas": "macOS, iOS",
            "Precio / licencia": "Nivel gratis, Pro de pago",
            "Diferencia principal": "Mac e iPhone, Whisper y Parakeet"
          },
          {
            "App": "[Aiko](/es/power-local-llm/aiko-review)",
            "Plataformas": "macOS, iOS, iPadOS",
            "Precio / licencia": "Pago único",
            "Diferencia principal": "Transcripción de archivos sencilla, también en iPhone"
          }
        ],
        "note": "Datos de las fichas del directorio de PromptQuorum. Ninguna de estas apps se probó frente a VoxStudio."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿VoxStudio funciona sin internet?",
            "a": "Sí para las tareas locales, según el desarrollador, una vez activada la licencia y descargados los modelos. La nube y la IA en línea necesitan conexión."
          },
          {
            "q": "¿En qué Mac funciona?",
            "a": "En Mac con Apple silicon. La web pide macOS 15 o posterior; los Mac Intel no son compatibles."
          },
          {
            "q": "¿Pone nombre a los hablantes?",
            "a": "Separa las voces como Speaker 1, 2, etc. Con permiso de la persona puedes guardar una muestra para que se sugiera un nombre."
          },
          {
            "q": "¿La licencia de 49 dólares es una suscripción?",
            "a": "No, es un pago único por la app de Mac. Los créditos en la nube y tu propio proveedor de IA pueden costar aparte."
          },
          {
            "q": "¿Puedo grabar una llamada sin bot?",
            "a": "Grabar sin bot no elimina tu deber de avisar a los participantes y obtener el consentimiento que exija la ley. Esto no es asesoramiento legal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "VoxStudio encaja con quien tiene un Mac con Apple silicon y quiere transcripción, dictado, grabación de reuniones y vídeo subtitulado en un solo sitio, con el reconocimiento en el Mac. Configura el servicio de IA a conciencia, porque los resúmenes y la corrección pueden enviar texto a un proveedor. El nivel gratis se queda corto para grabaciones largas. Si quieres algo gratis y de código abierto, elige MacParakeet o Vibe."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[VoxStudio para Mac](https://voxstudio.me/mac), [precios](https://voxstudio.me/pricing) y [sobre la empresa](https://voxstudio.me/about), leídos el 2 de enero de 2027.",
          "Páginas de ayuda [modelos de voz](https://voxstudio.me/help/mac/speech-models) e [idiomas y hablantes](https://voxstudio.me/help/mac/model-language-speaker-support), del 29 de diciembre de 2026.",
          "Página de ayuda [permisos de dictado](https://voxstudio.me/help/mac/dictation-permissions) y [política de privacidad](https://voxstudio.me/privacy).",
          "[Ficha de App Store](https://apps.apple.com/app/id6808532600): versión 2.0.4, 31 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mejores apps de transcripción sin conexión para Mac](/es/power-local-llm/best-offline-speech-to-text-apps-for-mac): selección para archivos y subtítulos en directo.",
          "[Mejores apps de dictado sin conexión para Mac](/es/power-local-llm/best-offline-dictation-apps-for-mac): escribir con la voz.",
          "[Reseña de MacParakeet](/es/power-local-llm/macparakeet-review): transcripción gratis de archivos y reuniones.",
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review): transcripción de archivos gratis y de código abierto.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Reseña de VoxStudio: cuatro modelos de voz locales para transcribir en tu Mac",
      "description": "Reseña de VoxStudio: transcripción en Mac con cuatro modelos de voz locales, hablantes, dictado y subtítulos. Límites gratis, precio y qué sale a la red.",
      "url": "https://www.promptquorum.com/es/power-local-llm/voxstudio-review",
      "inLanguage": "es",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Usuarios de Mac que transcriben grabaciones"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "Reconocimiento de voz"
        },
        {
          "@type": "Thing",
          "name": "Transcripción"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "reseña de VoxStudio",
          "item": "https://www.promptquorum.com/es/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "Análise do VoxStudio: quatro modelos de voz locais para transcrever no Mac",
    "seoTitle": "Análise do VoxStudio: transcrição local no Mac",
    "intro": "VoxStudio é um app para Mac da GREATWAY GLOBAL PTE. LTD. que transforma gravações e reuniões em transcrições com identificação de falantes, digita o que você dita e edita vídeo com legendas. Segundo o desenvolvedor, o reconhecimento de fala roda no Mac depois que os modelos são baixados. O app para iPhone e iPad estava na versão 2.0.4 em 31 de dezembro de 2026; o download para Mac entregava a build 8.0.7 em 2 de janeiro de 2027, sem data de lançamento publicada. O PromptQuorum leu as páginas do desenvolvedor e não instalou nem executou o app.",
    "metaDescription": "Análise do VoxStudio: transcrição no Mac com quatro modelos de voz locais, falantes, ditado e legendas. Limites grátis, preço e o que vai para a rede.",
    "twitterDescription": "O VoxStudio transcreve em Macs com Apple silicon, dita em outros apps e edita vídeo legendado. Limites, preço e privacidade.",
    "audience": "Usuários de Mac com entrevistas, reuniões ou vídeos que querem transcrições feitas no próprio computador.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do VoxStudio",
    "targetKeywords": [
      "voxstudio análise",
      "voxstudio",
      "voxstudio mac",
      "transcrição offline mac",
      "app de ditado mac",
      "gravar reunião mac"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**O VoxStudio transcreve áudio e vídeo em um Mac com Apple silicon com quatro modelos de voz locais à escolha.** **Também grava reuniões sem bot, dita em outros apps e edita vídeo legendado; resumos e tradução precisam de um modelo de IA que você escolher.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O VoxStudio mantém suas gravações no Mac?",
        "answer": "No reconhecimento de fala no Mac, sim, segundo o desenvolvedor. Resumos, tradução e limpeza do ditado usam o serviço de IA que você configurar, local ou na nuvem.",
        "bullets": [
          "Quatro modelos de voz locais, de 756 MB a 2,47 GB.",
          "Free Basic: 15 minutos por transcrição, 2 minutos por ditado.",
          "Lifetime para Mac: 49 dólares americanos uma única vez.",
          "Apple silicon com macOS 15 ou posterior, segundo o desenvolvedor."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o VoxStudio",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o VoxStudio?",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelo desenvolvedor",
        "anchor": "key-features"
      },
      {
        "label": "Modelos de voz e requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "title": "Resumo",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O VoxStudio é um app de código fechado para Mac que transcreve fala com modelos que rodam no computador."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega uma gravação ou fala, e ele escreve as palavras. Recursos de IA opcionais resumem ou traduzem esse texto."
          }
        ],
        "items": [
          "Manutenção: o app para iPhone e iPad foi atualizado em 31 de dezembro de 2026, então não há aviso de abandono.",
          "Transcrição: Qwen3-ASR, Parakeet v3, Cohere Transcribe ou Whisper v3 turbo, segundo as páginas de ajuda.",
          "Preço: grátis com limites, ou 49 dólares uma vez pelo Mac Lifetime; os planos de nuvem são à parte.",
          "Desenvolvedor: GREATWAY GLOBAL PTE. LTD. em Singapura, segundo a [página sobre a empresa](https://voxstudio.me/about)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, na ajuda, na política de privacidade e na página da App Store do VoxStudio. O PromptQuorum não executou o VoxStudio nem mediu sua precisão."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o VoxStudio",
        "content": "**Confira antes quatro pontos: seu Mac, os limites grátis, qual edição para Mac você quer e seus ajustes de IA.**",
        "items": [
          "Mac: o [site](https://voxstudio.me/mac) exige Apple silicon e macOS 15 ou posterior; a [página da App Store](https://apps.apple.com/app/id6808532600) indica macOS 14.0.",
          "Limites grátis: após 14 dias de teste, o Free Basic para em 15 minutos por transcrição, 2 minutos por ditado e 10 exportações de vídeo por dia de até 30 minutos.",
          "Edição: a versão da Mac App Store não digita em outros apps; o download direto digita, [segundo a ajuda](https://voxstudio.me/help/mac/dictation-permissions).",
          "Ajustes de IA: a limpeza do texto ditado vem ligada e pode enviar o texto reconhecido ao modelo configurado. Desligue em ditados sensíveis.",
          "Alternativa: o [MacParakeet](/pt/power-local-llm/macparakeet-review) é grátis, de código aberto e também trata arquivos e reuniões."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "O que é o VoxStudio?",
        "content": [
          "**O VoxStudio é um espaço de trabalho para material falado no Mac: você importa um arquivo, grava uma reunião ou a tela, ou dita, e trabalha com o texto ao lado do player.** Legendas e um editor de vídeo multitrilha usam a mesma transcrição.",
          "O desenvolvedor também oferece um app para iPhone e iPad e uma versão web. Eles processam na nuvem, mas um iPhone pareado pode pedir a transcrição ao seu próprio Mac. Esta análise trata do app para Mac."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O VoxStudio é um download gratuito para Mac, direto do desenvolvedor ou pela Mac App Store.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Download",
            "Detalhes": "[VoxStudio para Mac](https://voxstudio.me/mac): DMG para download direto, build 8.0.7 em 2 de janeiro de 2027"
          },
          {
            "Item": "App Store",
            "Detalhes": "[Página do VoxStudio](https://apps.apple.com/app/id6808532600): uma edição de Mac mais antiga; também o app de iPhone e iPad"
          },
          {
            "Item": "Site",
            "Detalhes": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[Política de privacidade do VoxStudio](https://voxstudio.me/privacy)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "Não encontrado"
          }
        ],
        "note": "Os modelos de voz são baixados à parte, dentro do app."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo desenvolvedor",
        "content": "**Estes recursos vêm das páginas do desenvolvedor; nenhum foi testado aqui.**",
        "items": [
          "**Transcrição:** arquivos de áudio e vídeo, gravações de tela e reuniões, e links do YouTube ou X no download direto; de 1 a 8 falantes ou automático.",
          "**Ditado:** segure um atalho, fale e o texto aparece no cursor.",
          "**Reuniões:** grava no Mac o som do app de reunião e seu microfone, sem bot na chamada. Um Meet Bot visível é um recurso de nuvem separado, com assinatura.",
          "**Vídeo:** edição multitrilha com legendas, exportação em MP4 ou ProRes e linhas do tempo XML para Premiere Pro e Final Cut Pro.",
          "**Exportações e vozes:** SRT, VTT, TXT, CSV e XLSX para transcrições e legendas, além de narração e dublagem com uma voz de referência."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Modelos de voz e requisitos",
        "content": "**Os idiomas dependem do modelo escolhido, e cada modelo é baixado separadamente.**",
        "items": [
          "Qwen3-ASR: cerca de 2,47 GB, 30 idiomas listados.",
          "Parakeet v3: cerca de 756 MB, inglês e outros idiomas europeus.",
          "Cohere Transcribe: cerca de 1,43 GB, 14 idiomas; é preciso informar o idioma.",
          "Whisper Large v3 Turbo: cerca de 868 MB, em torno de 100 idiomas.",
          "Um idioma listado não garante a mesma precisão. Confira uma amostra curta, como [recomenda o desenvolvedor](https://voxstudio.me/help/mac/model-language-speaker-support)."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preço e licença",
        "content": "**Começar é grátis; o app completo para Mac é pago uma vez e o trabalho na nuvem à parte.**",
        "items": [
          "Teste: todos os recursos do Mac por 14 dias, depois Free Basic.",
          "Mac Lifetime: 49 dólares uma vez, em até três Macs, com atualizações gratuitas e sem créditos de nuvem recorrentes.",
          "Planos de nuvem: Starter 5 dólares por mês ou 48 por ano, Pro 15 por mês ou 144 por ano, na [página de preços](https://voxstudio.me/pricing).",
          "A App Store mostra a compra Starter por 4,99 dólares, então confirme o preço no pagamento.",
          "Licença: proprietária; nenhum código-fonte público encontrado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Os preços são os valores em dólares do desenvolvedor em 2 de janeiro de 2027 e podem mudar. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": "**O desenvolvedor afirma que gravação, transcrição, falantes, busca e edição rodam no seu Mac, e que resumos, tradução e chat também ficam nele se você usar um modelo no Ollama ou LM Studio.** Com um serviço de IA na nuvem, o pedido e o texto transcrito vão para o provedor. O app para Mac ainda se conecta para login, verificação de licença, download de modelos, atualizações e relatórios de falha, que podem ser desligados; a análise de uso vem desligada. A [política de privacidade](https://voxstudio.me/privacy) diz que o processamento na web e no iPhone é na nuvem.",
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura das páginas do desenvolvedor, não de monitoramento de rede. O desenvolvedor relata na página de preços um teste offline próprio com uma build anterior."
          }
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Código aberto; só Apple silicon"
          },
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Código aberto; também Windows e Linux"
          },
          {
            "App": "[MacWhisper](/pt/power-local-llm/macwhisper-review)",
            "Plataformas": "macOS, iOS",
            "Preço / licença": "Nível grátis, Pro pago",
            "Principal diferença": "Mac e iPhone, Whisper e Parakeet"
          },
          {
            "App": "[Aiko](/pt/power-local-llm/aiko-review)",
            "Plataformas": "macOS, iOS, iPadOS",
            "Preço / licença": "Pagamento único",
            "Principal diferença": "Transcrição de arquivos simples, também no iPhone"
          }
        ],
        "note": "Dados das fichas do diretório do PromptQuorum. Nenhum desses apps foi testado contra o VoxStudio."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O VoxStudio funciona sem internet?",
            "a": "Sim para tarefas locais, segundo o desenvolvedor, depois de ativada a licença e baixados os modelos. Nuvem e IA online precisam de conexão."
          },
          {
            "q": "Em quais Macs ele roda?",
            "a": "Em Macs com Apple silicon. O site exige macOS 15 ou posterior; Macs Intel não são compatíveis."
          },
          {
            "q": "Ele identifica os falantes pelo nome?",
            "a": "Separa as vozes como Speaker 1, 2 e assim por diante. Com a permissão da pessoa, você pode salvar uma amostra para que um nome seja sugerido."
          },
          {
            "q": "A licença de 49 dólares é uma assinatura?",
            "a": "Não, é um pagamento único pelo app para Mac. Créditos de nuvem e seu próprio provedor de IA podem custar à parte."
          },
          {
            "q": "Posso gravar uma chamada sem bot?",
            "a": "Gravar sem bot não elimina o dever de avisar os participantes e obter o consentimento exigido por lei, inclusive pela LGPD quando aplicável. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O VoxStudio serve a quem tem um Mac com Apple silicon e quer transcrição, ditado, gravação de reuniões e vídeo legendado em um só lugar, com o reconhecimento no Mac. Configure o serviço de IA com atenção, pois resumos e limpeza de texto podem enviar texto a um provedor. O nível grátis é curto para gravações longas. Para algo grátis e de código aberto, escolha MacParakeet ou Vibe."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[VoxStudio para Mac](https://voxstudio.me/mac), [preços](https://voxstudio.me/pricing) e [sobre a empresa](https://voxstudio.me/about), lidos em 2 de janeiro de 2027.",
          "Páginas de ajuda [modelos de voz](https://voxstudio.me/help/mac/speech-models) e [idiomas e falantes](https://voxstudio.me/help/mac/model-language-speaker-support), de 29 de dezembro de 2026.",
          "Página de ajuda [permissões de ditado](https://voxstudio.me/help/mac/dictation-permissions) e [política de privacidade](https://voxstudio.me/privacy).",
          "[Página da App Store](https://apps.apple.com/app/id6808532600): versão 2.0.4, 31 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Melhores apps de transcrição offline para Mac](/pt/power-local-llm/best-offline-speech-to-text-apps-for-mac): escolhas para arquivos e legendas ao vivo.",
          "[Melhores apps de ditado offline para Mac](/pt/power-local-llm/best-offline-dictation-apps-for-mac): digitar com a voz.",
          "[Análise do MacParakeet](/pt/power-local-llm/macparakeet-review): transcrição grátis de arquivos e reuniões.",
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review): transcrição de arquivos grátis e de código aberto.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Análise do VoxStudio: quatro modelos de voz locais para transcrever no Mac",
      "description": "Análise do VoxStudio: transcrição no Mac com quatro modelos de voz locais, falantes, ditado e legendas. Limites grátis, preço e o que vai para a rede.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/voxstudio-review",
      "inLanguage": "pt-BR",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Usuários de Mac que transcrevem gravações"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "Reconhecimento de fala"
        },
        {
          "@type": "Thing",
          "name": "Transcrição"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "análise do VoxStudio",
          "item": "https://www.promptquorum.com/pt/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة VoxStudio: أربعة نماذج صوتية محلية للتفريغ على ماك",
    "seoTitle": "مراجعة VoxStudio: تفريغ محلي على ماك",
    "intro": "VoxStudio تطبيق لماك من GREATWAY GLOBAL PTE. LTD. يحوّل التسجيلات والاجتماعات إلى نصوص مع تمييز المتحدثين، ويكتب ما تمليه، ويحرّر الفيديو مع الترجمة النصية. ووفقًا للمطوّر، يعمل التعرّف على الكلام على جهاز ماك بعد تنزيل النماذج. كان تطبيق iPhone وiPad بالإصدار 2.0.4 في 31 ديسمبر 2026، وقدّم تنزيل ماك البنية 8.0.7 في 2 يناير 2027 من دون تاريخ إصدار منشور. قرأت PromptQuorum صفحات المطوّر ولم تثبّت التطبيق ولم تشغّله.",
    "metaDescription": "مراجعة VoxStudio: تفريغ على ماك بأربعة نماذج صوتية محلية مع تمييز المتحدثين والإملاء والترجمة النصية. حدود النسخة المجانية والسعر وما يذهب إلى الشبكة.",
    "twitterDescription": "يفرّغ VoxStudio التسجيلات على أجهزة ماك بمعالج Apple، ويُملي داخل التطبيقات الأخرى ويحرّر الفيديو مع الترجمة النصية. الحدود والسعر والخصوصية.",
    "audience": "لمستخدمي ماك الذين لديهم مقابلات أو اجتماعات أو مقاطع فيديو ويريدون تفريغها على أجهزتهم.",
    "readTime": "قراءة 6 دقائق",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة VoxStudio",
    "targetKeywords": [
      "مراجعة voxstudio",
      "voxstudio",
      "voxstudio ماك",
      "تفريغ صوتي بدون إنترنت ماك",
      "تطبيق إملاء لماك",
      "تسجيل الاجتماعات على ماك"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**يفرّغ VoxStudio الصوت والفيديو على ماك بمعالج Apple مع أربعة نماذج صوتية محلية للاختيار.** **كما يسجّل الاجتماعات من دون روبوت، ويُملي داخل التطبيقات الأخرى، ويحرّر الفيديو المترجَم؛ أما التلخيص والترجمة فيحتاجان إلى نموذج ذكاء اصطناعي تختاره.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يبقي VoxStudio تسجيلاتك على جهاز ماك؟",
        "answer": "في التعرّف على الكلام على الجهاز نعم، بحسب المطوّر. أما التلخيص والترجمة وتنقيح الإملاء فتستخدم خدمة الذكاء الاصطناعي التي تضبطها، محلية كانت أو سحابية.",
        "bullets": [
          "أربعة نماذج صوتية محلية، من 756 ميغابايت إلى 2.47 غيغابايت.",
          "النسخة المجانية: 15 دقيقة لكل تفريغ ودقيقتان لكل إملاء.",
          "ترخيص Lifetime لماك: 49 دولارًا أمريكيًا مرة واحدة.",
          "معالج Apple مع macOS 15 أو أحدث، بحسب المطوّر."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت VoxStudio",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو VoxStudio؟",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "الوظائف التي يصفها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "النماذج الصوتية والمتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
        "title": "باختصار",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VoxStudio تطبيق لماك مغلق المصدر يحوّل الكلام إلى نص بنماذج تعمل على الحاسوب."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه تسجيلًا أو تتحدث إليه فيكتب الكلمات. وتستطيع ميزات الذكاء الاصطناعي الاختيارية تلخيص النص أو ترجمته."
          }
        ],
        "items": [
          "الصيانة: حُدّث تطبيق iPhone وiPad في 31 ديسمبر 2026، فلا ينطبق تحذير توقف التحديثات.",
          "التفريغ: Qwen3-ASR أو Parakeet v3 أو Cohere Transcribe أو Whisper v3 turbo، بحسب صفحات المساعدة.",
          "السعر: مجاني بحدود، أو 49 دولارًا مرة واحدة لترخيص Mac Lifetime، والخطط السحابية منفصلة.",
          "المطوّر: GREATWAY GLOBAL PTE. LTD. في سنغافورة، بحسب [صفحة التعريف](https://voxstudio.me/about)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على موقع VoxStudio وصفحات المساعدة وسياسة الخصوصية وصفحة App Store. لم تشغّل PromptQuorum التطبيق ولم تقس دقته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت VoxStudio",
        "content": "**تحقّق أولًا من أربعة أمور: جهازك، وحدود النسخة المجانية، ونسخة ماك المطلوبة، وإعدادات الذكاء الاصطناعي.**",
        "items": [
          "الجهاز: يطلب [الموقع](https://voxstudio.me/mac) معالج Apple وmacOS 15 أو أحدث، بينما تذكر [صفحة App Store](https://apps.apple.com/app/id6808532600) macOS 14.0.",
          "الحدود المجانية: بعد تجربة 14 يومًا تتوقف Free Basic عند 15 دقيقة لكل تفريغ ودقيقتين لكل إملاء و10 عمليات تصدير فيديو يوميًا مدة كل منها حتى 30 دقيقة.",
          "النسخة: نسخة Mac App Store لا تكتب داخل التطبيقات الأخرى، أما التنزيل المباشر فيفعل، [بحسب صفحة المساعدة](https://voxstudio.me/help/mac/dictation-permissions).",
          "إعدادات الذكاء الاصطناعي: تنقيح نص الإملاء مفعّل افتراضيًا وقد يرسل النص المتعرَّف عليه إلى النموذج المضبوط. أوقفه للإملاء الحساس.",
          "بديل: [MacParakeet](/ar/power-local-llm/macparakeet-review) مجاني ومفتوح المصدر ويعالج الملفات والاجتماعات أيضًا."
        ],
        "note": "قُرئت في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "ما هو VoxStudio؟",
        "content": [
          "**VoxStudio مساحة عمل للمادة المنطوقة على ماك: تستورد ملفًا أو تسجّل اجتماعًا أو الشاشة أو تُملي، وتعمل على النص بجانب المشغّل.** وتستخدم الترجمة النصية ومحرر الفيديو متعدد المسارات التفريغ نفسه.",
          "يقدّم المطوّر أيضًا تطبيقًا لـ iPhone وiPad ونسخة ويب. وهي تعالج في السحابة، لكن يمكن لهاتف iPhone مقترن أن يطلب التفريغ من جهاز ماك الخاص بك. هذه المراجعة تخص تطبيق ماك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": "**يمكن تنزيل VoxStudio لماك مجانًا من المطوّر مباشرة أو من Mac App Store.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التنزيل",
            "التفاصيل": "[VoxStudio لماك](https://voxstudio.me/mac): تنزيل مباشر بصيغة DMG، البنية 8.0.7 في 2 يناير 2027"
          },
          {
            "البند": "App Store",
            "التفاصيل": "[صفحة VoxStudio](https://apps.apple.com/app/id6808532600): نسخة ماك أقدم، وهي أيضًا تطبيق iPhone وiPad"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[سياسة خصوصية VoxStudio](https://voxstudio.me/privacy)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "لم نجدها"
          }
        ],
        "note": "تُنزَّل النماذج الصوتية منفصلةً داخل التطبيق."
      },
      "features": {
        "id": "key-features",
        "title": "الوظائف التي يصفها المطوّر",
        "content": "**هذه الوظائف مأخوذة من صفحات المطوّر، ولم نختبر أيًا منها.**",
        "items": [
          "**التفريغ:** ملفات الصوت والفيديو وتسجيلات الشاشة والاجتماعات، وروابط YouTube أو X في التنزيل المباشر؛ عدد المتحدثين من 1 إلى 8 أو تلقائي.",
          "**الإملاء:** اضغط على الاختصار وتحدث فيظهر النص عند المؤشر.",
          "**الاجتماعات:** يسجّل صوت تطبيق الاجتماع وميكروفونك على ماك من دون روبوت في المكالمة. أما Meet Bot الظاهر فميزة سحابية منفصلة باشتراك.",
          "**الفيديو:** تحرير متعدد المسارات مع ترجمة نصية، وتصدير MP4 أو ProRes، وخطوط زمنية XML لبرنامجي Premiere Pro وFinal Cut Pro.",
          "**التصدير والأصوات:** SRT وVTT وTXT وCSV وXLSX للنصوص والترجمات، إضافة إلى التعليق الصوتي والدبلجة بصوت مرجعي."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "النماذج الصوتية والمتطلبات",
        "content": "**تتوقف اللغات المدعومة على النموذج المختار، ويُنزَّل كل نموذج على حدة.**",
        "items": [
          "Qwen3-ASR: نحو 2.47 غيغابايت، 30 لغة مدرجة منها العربية.",
          "Parakeet v3: نحو 756 ميغابايت، الإنجليزية ولغات أوروبية أخرى، ولا تشمل العربية.",
          "Cohere Transcribe: نحو 1.43 غيغابايت، 14 لغة منها العربية، ويجب تحديد اللغة.",
          "Whisper Large v3 Turbo: نحو 868 ميغابايت، قرابة 100 لغة.",
          "إدراج لغة لا يعني دقة متساوية. جرّب عينة قصيرة كما [ينصح المطوّر](https://voxstudio.me/help/mac/model-language-speaker-support)."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": "**البدء مجاني؛ تدفع مرة واحدة مقابل تطبيق ماك الكامل، وتدفع العمل السحابي على حدة.**",
        "items": [
          "التجربة: جميع ميزات ماك لمدة 14 يومًا ثم Free Basic.",
          "Mac Lifetime: 49 دولارًا أمريكيًا مرة واحدة على ثلاثة أجهزة ماك كحد أقصى، مع ترقيات مجانية ومن دون أرصدة سحابية متكررة.",
          "الخطط السحابية: Starter بـ5 دولارات شهريًا أو 48 سنويًا، وPro بـ15 شهريًا أو 144 سنويًا، بحسب [صفحة الأسعار](https://voxstudio.me/pricing).",
          "يعرض App Store شراء Starter بسعر 4.99 دولار، فتأكد من السعر عند الدفع.",
          "الترخيص: مملوك، ولم نجد شيفرة مصدرية عامة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "الأسعار هي أرقام المطوّر بالدولار الأمريكي في 2 يناير 2027 وقد تتغير. وهذا ليس استشارة قانونية."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": "**يذكر المطوّر أن التسجيل والتفريغ وتمييز المتحدثين والبحث والتحرير تعمل على جهازك، وأن التلخيص والترجمة والمحادثة تبقى عليه أيضًا إذا استخدمت نموذجًا في Ollama أو LM Studio.** مع خدمة ذكاء سحابية يُرسل الطلب ونص التفريغ إلى المزوّد. ومع ذلك يتصل تطبيق ماك بالشبكة لتسجيل الدخول والتحقق من الترخيص وتنزيل النماذج والتحديثات وتقارير الأعطال التي يمكن إيقافها، وتحليلات الاستخدام متوقفة افتراضيًا. وتقول [سياسة الخصوصية](https://voxstudio.me/privacy) إن المعالجة على الويب وiPhone سحابية.",
        "callouts": [
          {
            "type": "note",
            "text": "هذا مستمد من قراءة صفحات المطوّر لا من مراقبة حركة الشبكة. وينشر المطوّر في صفحة الأسعار اختبارًا خاصًا به من دون اتصال بنسخة أقدم."
          }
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
            "التطبيق": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "مفتوح المصدر؛ معالج Apple فقط"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مفتوح المصدر؛ يعمل أيضًا على Windows وLinux"
          },
          {
            "التطبيق": "[MacWhisper](/ar/power-local-llm/macwhisper-review)",
            "المنصات": "macOS, iOS",
            "السعر / الترخيص": "فئة مجانية وPro مدفوعة",
            "الفرق الرئيسي": "ماك وiPhone، ‏Whisper وParakeet"
          },
          {
            "التطبيق": "[Aiko](/ar/power-local-llm/aiko-review)",
            "المنصات": "macOS, iOS, iPadOS",
            "السعر / الترخيص": "دفعة واحدة",
            "الفرق الرئيسي": "تفريغ ملفات بسيط، ويعمل على iPhone"
          }
        ],
        "note": "المعلومات من سجلات دليل PromptQuorum. لم يُختبر أي من هذه التطبيقات مقابل VoxStudio."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل VoxStudio من دون إنترنت؟",
            "a": "نعم للمهام المحلية بحسب المطوّر، بعد تفعيل الترخيص وتنزيل النماذج. أما السحابة وخدمات الذكاء عبر الإنترنت فتحتاج إلى اتصال."
          },
          {
            "q": "على أي أجهزة ماك يعمل؟",
            "a": "على أجهزة ماك بمعالج Apple. يطلب الموقع macOS 15 أو أحدث، ولا يدعم أجهزة Intel."
          },
          {
            "q": "هل يسمّي المتحدثين؟",
            "a": "يفصل الأصوات على شكل Speaker 1 وSpeaker 2 وهكذا. ويمكنك، بإذن الشخص، حفظ عينة صوتية ليُقترح اسمه."
          },
          {
            "q": "هل ترخيص 49 دولارًا اشتراك؟",
            "a": "لا، إنه دفعة واحدة لتطبيق ماك. وقد تُضاف تكلفة الأرصدة السحابية أو مزوّد الذكاء الخاص بك."
          },
          {
            "q": "هل يجوز تسجيل مكالمة من دون روبوت؟",
            "a": "التسجيل من دون روبوت لا يعفيك من إبلاغ المشاركين والحصول على الموافقة التي يشترطها القانون. وهذا ليس استشارة قانونية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب VoxStudio مستخدم ماك بمعالج Apple الذي يريد التفريغ والإملاء وتسجيل الاجتماعات والفيديو المترجَم في مكان واحد مع التعرّف على الجهاز. اضبط خدمة الذكاء الاصطناعي بوعي لأن التلخيص وتنقيح النص قد يرسلان النص إلى مزوّد. الفئة المجانية قصيرة للتسجيلات الطويلة. وإن أردت أداة مجانية مفتوحة المصدر فاختر MacParakeet أو Vibe."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[VoxStudio لماك](https://voxstudio.me/mac) و[الأسعار](https://voxstudio.me/pricing) و[صفحة التعريف](https://voxstudio.me/about)، قُرئت في 2 يناير 2027.",
          "صفحتا المساعدة [النماذج الصوتية](https://voxstudio.me/help/mac/speech-models) و[اللغات والمتحدثون](https://voxstudio.me/help/mac/model-language-speaker-support)، بتاريخ 29 ديسمبر 2026.",
          "صفحة المساعدة [أذونات الإملاء](https://voxstudio.me/help/mac/dictation-permissions) و[سياسة الخصوصية](https://voxstudio.me/privacy).",
          "[صفحة App Store](https://apps.apple.com/app/id6808532600): الإصدار 2.0.4، ‏31 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل تطبيقات تحويل الكلام إلى نص بلا إنترنت لماك](/ar/power-local-llm/best-offline-speech-to-text-apps-for-mac): اختيارات للملفات والترجمة المباشرة.",
          "[أفضل تطبيقات الإملاء بلا إنترنت لماك](/ar/power-local-llm/best-offline-dictation-apps-for-mac): الكتابة بالصوت.",
          "[مراجعة MacParakeet](/ar/power-local-llm/macparakeet-review): تفريغ مجاني للملفات والاجتماعات.",
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review): تفريغ ملفات مجاني ومفتوح المصدر.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "مراجعة VoxStudio: أربعة نماذج صوتية محلية للتفريغ على ماك",
      "description": "مراجعة VoxStudio: تفريغ على ماك بأربعة نماذج صوتية محلية مع تمييز المتحدثين والإملاء والترجمة النصية. حدود النسخة المجانية والسعر وما يذهب إلى الشبكة.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/voxstudio-review",
      "inLanguage": "ar",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "مستخدمو ماك الذين يفرّغون التسجيلات"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "التعرّف على الكلام"
        },
        {
          "@type": "Thing",
          "name": "تفريغ النصوص"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "الرئيسية",
          "item": "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "مراجعة VoxStudio",
          "item": "https://www.promptquorum.com/ar/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "title": "VoxStudio 리뷰: 네 가지 로컬 음성 모델로 Mac에서 전사하기",
    "seoTitle": "VoxStudio 리뷰: Mac 로컬 전사",
    "intro": "VoxStudio는 GREATWAY GLOBAL PTE. LTD.의 Mac 앱으로, 녹음과 회의를 화자가 구분된 전사문으로 만들고, 말한 내용을 입력하며, 자막이 있는 영상을 편집합니다. 개발사에 따르면 모델을 내려받은 뒤 음성 인식은 Mac에서 실행됩니다. iPhone·iPad 앱은 2026년 12월 31일 기준 버전 2.0.4였고, 2027년 1월 2일 Mac 다운로드는 빌드 8.0.7이었으며 출시일은 공개되어 있지 않았습니다. PromptQuorum은 개발사 페이지만 읽었으며 앱을 설치하거나 실행하지 않았습니다.",
    "metaDescription": "VoxStudio 리뷰: 네 가지 로컬 음성 모델, 화자 구분, 받아쓰기, 자막을 지원하는 Mac 전사 앱. 무료 한도, 가격, 네트워크로 나가는 데이터.",
    "twitterDescription": "VoxStudio는 Apple 실리콘 Mac에서 전사하고 다른 앱에 받아쓰기하며 자막 영상을 편집합니다. 한도, 가격, 개인정보.",
    "audience": "인터뷰, 회의, 영상을 자기 컴퓨터에서 전사하려는 Mac 사용자.",
    "readTime": "6분 분량",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VoxStudio 리뷰",
    "targetKeywords": [
      "voxstudio 리뷰",
      "voxstudio",
      "voxstudio mac",
      "mac 오프라인 전사",
      "mac 받아쓰기 앱",
      "mac 회의 녹음"
    ],
    "current_models_mentioned": [
      "Qwen3-ASR",
      "Parakeet v3",
      "Cohere Transcribe",
      "Whisper v3 turbo"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "macOS 15"
    ],
    "leadAnswerBlock": "**VoxStudio는 Apple 실리콘 Mac에서 네 가지 로컬 음성 모델 중 하나를 골라 음성과 영상을 전사합니다.** **봇 없는 회의 녹음, 다른 앱 받아쓰기, 자막 영상 편집도 지원하며, 요약과 번역에는 직접 고른 AI 모델이 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "VoxStudio는 녹음을 Mac에만 보관하나요?",
        "answer": "개발사에 따르면 Mac에서의 음성 인식은 그렇습니다. 요약, 번역, 받아쓰기 다듬기는 설정한 AI 서비스(로컬 모델 또는 클라우드)를 사용합니다.",
        "bullets": [
          "로컬 음성 모델 네 가지, 756 MB~2.47 GB.",
          "Free Basic: 전사 1회 15분, 받아쓰기 1회 2분.",
          "Mac Lifetime: 49달러(미국 달러) 1회 결제.",
          "개발사 기준 Apple 실리콘과 macOS 15 이상."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "VoxStudio란?",
        "anchor": "what-is-voxstudio"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "개발사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "음성 모델과 요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 앱과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "함께 읽기",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "요약",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "VoxStudio는 컴퓨터에서 실행되는 모델로 음성을 글로 옮기는 비공개 소스 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음을 넣거나 말하면 글로 적어 줍니다. 선택형 AI 기능으로 그 글을 요약하거나 번역할 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: iPhone·iPad 앱이 2026년 12월 31일에 업데이트되어 업데이트 중단 경고는 해당하지 않습니다.",
          "전사: 도움말에 따르면 Qwen3-ASR, Parakeet v3, Cohere Transcribe, Whisper v3 turbo.",
          "가격: 한도가 있는 무료, 또는 Mac Lifetime 49달러 1회 결제. 클라우드 요금제는 별도.",
          "개발사: [회사 소개 페이지](https://voxstudio.me/about)에 따르면 싱가포르의 GREATWAY GLOBAL PTE. LTD."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 VoxStudio 웹사이트, 도움말, 개인정보 처리방침, App Store 페이지를 바탕으로 합니다. PromptQuorum은 VoxStudio를 실행하거나 정확도를 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**먼저 네 가지를 확인하세요: 사용하는 Mac, 무료 한도, 원하는 Mac 버전, AI 설정.**",
        "items": [
          "Mac: [웹사이트](https://voxstudio.me/mac)는 Apple 실리콘과 macOS 15 이상을 요구하고, [App Store 페이지](https://apps.apple.com/app/id6808532600)는 macOS 14.0으로 표기합니다.",
          "무료 한도: 14일 체험 후 Free Basic은 전사 1회 15분, 받아쓰기 1회 2분, 하루 영상 내보내기 10회(각 30분까지)입니다.",
          "버전: [도움말](https://voxstudio.me/help/mac/dictation-permissions)에 따르면 Mac App Store 버전은 다른 앱에 직접 입력하지 않고, 직접 다운로드 버전은 입력합니다.",
          "AI 설정: 받아쓰기 문장 다듬기는 기본으로 켜져 있어 인식한 글을 설정된 모델로 보낼 수 있습니다. 민감한 내용이면 끄세요.",
          "대안: [MacParakeet](/ko/power-local-llm/macparakeet-review)은 무료 오픈소스이며 파일과 회의도 처리합니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-voxstudio",
        "title": "VoxStudio란?",
        "content": [
          "**VoxStudio는 Mac에서 말로 된 자료를 다루는 작업 공간입니다. 파일을 가져오거나 회의·화면을 녹화하거나 받아쓴 뒤, 플레이어 옆에서 글을 다듬습니다.** 자막과 다중 트랙 영상 편집기도 같은 전사문을 사용합니다.",
          "개발사는 iPhone·iPad 앱과 웹 버전도 제공합니다. 이들은 클라우드에서 처리하지만, 페어링한 iPhone은 내 Mac에 전사를 맡길 수 있습니다. 이 리뷰는 Mac 앱을 다룹니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": "**Mac용은 개발사에서 직접 받거나 Mac App Store에서 무료로 내려받을 수 있습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "내용": "[Mac용 VoxStudio](https://voxstudio.me/mac): DMG 직접 다운로드, 2027년 1월 2일 기준 빌드 8.0.7"
          },
          {
            "항목": "App Store",
            "내용": "[VoxStudio 페이지](https://apps.apple.com/app/id6808532600): 더 오래된 Mac 버전이며 iPhone·iPad 앱이기도 함"
          },
          {
            "항목": "웹사이트",
            "내용": "[voxstudio.me](https://voxstudio.me)"
          },
          {
            "항목": "개인정보",
            "내용": "[VoxStudio 개인정보 처리방침](https://voxstudio.me/privacy)"
          },
          {
            "항목": "소스 코드",
            "내용": "찾지 못함"
          }
        ],
        "note": "음성 모델은 앱 안에서 따로 내려받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 설명하는 기능",
        "content": "**다음 기능은 개발사 페이지의 설명이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**전사:** 음성·영상 파일, 화면·회의 녹화, 직접 다운로드 버전에서는 YouTube·X 링크도 지원. 화자 수는 1~8명 또는 자동.",
          "**받아쓰기:** 단축키를 누른 채 말하면 커서 위치에 글이 입력됩니다.",
          "**회의:** 회의 앱의 소리와 마이크를 Mac에서 녹음하며 통화에 봇이 들어오지 않습니다. 보이는 Meet Bot은 구독이 필요한 별도의 클라우드 기능입니다.",
          "**영상:** 자막이 있는 다중 트랙 편집, MP4·ProRes 내보내기, Premiere Pro와 Final Cut Pro용 XML 타임라인.",
          "**내보내기와 음성:** 전사문과 자막은 SRT, VTT, TXT, CSV, XLSX. 참조 음성을 이용한 내레이션과 더빙도 가능."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "음성 모델과 요구 사항",
        "content": "**지원 언어는 선택한 모델에 따라 다르며, 모델마다 따로 내려받습니다.**",
        "items": [
          "Qwen3-ASR: 약 2.47 GB, 30개 언어 표기(한국어 포함).",
          "Parakeet v3: 약 756 MB, 영어 등 유럽 언어. 한국어는 없습니다.",
          "Cohere Transcribe: 약 1.43 GB, 14개 언어(한국어 포함), 언어를 지정해야 합니다.",
          "Whisper Large v3 Turbo: 약 868 MB, 약 100개 언어.",
          "목록에 있다고 정확도가 같은 것은 아닙니다. [개발사 안내](https://voxstudio.me/help/mac/model-language-speaker-support)대로 짧은 샘플로 확인하세요."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": "**시작은 무료이고, Mac 앱 전체 기능은 한 번 결제하며, 클라우드 작업은 별도입니다.**",
        "items": [
          "체험: 14일 동안 모든 Mac 기능, 이후 Free Basic.",
          "Mac Lifetime: 49달러 1회 결제, Mac 최대 3대, 무료 소프트웨어 업그레이드, 정기 클라우드 크레딧 없음.",
          "클라우드 요금제: [가격 페이지](https://voxstudio.me/pricing) 기준 Starter 월 5달러 또는 연 48달러, Pro 월 15달러 또는 연 144달러.",
          "App Store의 Starter 구매는 4.99달러로 표시되므로 결제 화면에서 확인하세요.",
          "라이선스: 독점. 공개 소스 코드를 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "가격은 2027년 1월 2일 개발사의 미국 달러 표기이며 바뀔 수 있습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": "**개발사는 녹음, 전사, 화자 구분, 검색, 편집이 Mac에서 실행되며, Ollama나 LM Studio의 모델을 쓰면 요약, 번역, 채팅도 Mac에 남는다고 설명합니다.** 클라우드 AI를 쓰면 요청과 전사문이 제공업체로 전송됩니다. Mac 앱도 로그인, 라이선스 확인, 모델 다운로드, 업데이트, 오류 보고(끌 수 있음)에는 네트워크를 사용하며, 사용 분석은 기본으로 꺼져 있습니다. [개인정보 처리방침](https://voxstudio.me/privacy)은 웹과 iPhone 처리를 클라우드 처리라고 밝힙니다.",
        "callouts": [
          {
            "type": "note",
            "text": "개발사 페이지를 읽은 내용이며 네트워크 트래픽을 측정한 결과가 아닙니다. 개발사는 가격 페이지에 이전 빌드의 자체 오프라인 시험을 공개했습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "오픈소스, Apple 실리콘 전용"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오픈소스, Windows·Linux도 지원"
          },
          {
            "앱": "[MacWhisper](/ko/power-local-llm/macwhisper-review)",
            "플랫폼": "macOS, iOS",
            "가격 / 라이선스": "무료 등급, Pro 유료",
            "주요 차이": "Mac과 iPhone, Whisper와 Parakeet"
          },
          {
            "앱": "[Aiko](/ko/power-local-llm/aiko-review)",
            "플랫폼": "macOS, iOS, iPadOS",
            "가격 / 라이선스": "1회 결제",
            "주요 차이": "간단한 파일 전사, iPhone도 지원"
          }
        ],
        "note": "PromptQuorum 디렉터리 기록에 따른 정보입니다. VoxStudio와 비교 시험한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어 회의를 전사하려면 어떤 모델을 골라야 하나요?",
            "a": "도움말 목록에서는 Qwen3-ASR, Cohere Transcribe, Whisper v3 turbo가 한국어를 지원하고 Parakeet v3에는 한국어가 없습니다. 본 작업 전에 짧은 녹음으로 확인하세요."
          },
          {
            "q": "인터넷 없이 작동하나요?",
            "a": "개발사에 따르면 라이선스 활성화와 모델 다운로드 후에는 로컬 작업이 오프라인으로 됩니다. 클라우드와 온라인 AI에는 연결이 필요합니다."
          },
          {
            "q": "어떤 Mac에서 실행되나요?",
            "a": "Apple 실리콘 Mac입니다. 웹사이트는 macOS 15 이상을 요구하며 Intel Mac은 지원하지 않습니다."
          },
          {
            "q": "49달러 라이선스는 구독인가요?",
            "a": "아닙니다. Mac 앱의 1회 결제입니다. 클라우드 크레딧과 직접 사용하는 AI 제공업체 비용은 별도일 수 있습니다."
          },
          {
            "q": "봇 없이 통화를 녹음해도 되나요?",
            "a": "봇이 없어도 참가자에게 알리고 법이 요구하는 동의를 받아야 하는 의무는 사라지지 않습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "VoxStudio는 전사, 받아쓰기, 회의 녹음, 자막 영상을 한곳에서 처리하고 인식은 Mac에서 하려는 Apple 실리콘 Mac 사용자에게 맞습니다. 요약과 문장 다듬기는 글을 제공업체로 보낼 수 있으니 AI 서비스를 의식적으로 설정하세요. 무료 등급은 긴 녹음에는 짧습니다. 무료 오픈소스를 원하면 MacParakeet이나 Vibe를 선택하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Mac용 VoxStudio](https://voxstudio.me/mac), [가격](https://voxstudio.me/pricing), [회사 소개](https://voxstudio.me/about), 2027년 1월 2일 확인.",
          "도움말 [음성 모델](https://voxstudio.me/help/mac/speech-models)과 [언어 및 화자 구분](https://voxstudio.me/help/mac/model-language-speaker-support), 2026년 12월 29일 자.",
          "도움말 [받아쓰기 권한](https://voxstudio.me/help/mac/dictation-permissions)과 [개인정보 처리방침](https://voxstudio.me/privacy).",
          "[App Store 페이지](https://apps.apple.com/app/id6808532600): 버전 2.0.4, 2026년 12월 31일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Mac용 최고의 오프라인 음성 텍스트 변환 앱](/ko/power-local-llm/best-offline-speech-to-text-apps-for-mac): 파일과 실시간 자막용 추천.",
          "[Mac용 최고의 오프라인 받아쓰기 앱](/ko/power-local-llm/best-offline-dictation-apps-for-mac): 음성으로 입력하기.",
          "[MacParakeet 리뷰](/ko/power-local-llm/macparakeet-review): 파일과 회의 무료 전사.",
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review): 무료 오픈소스 파일 전사.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "VoxStudio 리뷰: 네 가지 로컬 음성 모델로 Mac에서 전사하기",
      "description": "VoxStudio 리뷰: 네 가지 로컬 음성 모델, 화자 구분, 받아쓰기, 자막을 지원하는 Mac 전사 앱. 무료 한도, 가격, 네트워크로 나가는 데이터.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/voxstudio-review",
      "inLanguage": "ko",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "녹음을 전사하는 Mac 사용자"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "VoxStudio"
        },
        {
          "@type": "Thing",
          "name": "음성 인식"
        },
        {
          "@type": "Thing",
          "name": "전사"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/voxstudio-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "홈",
          "item": "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "VoxStudio 리뷰",
          "item": "https://www.promptquorum.com/ko/power-local-llm/voxstudio-review"
        }
      ]
    }
  },
}
