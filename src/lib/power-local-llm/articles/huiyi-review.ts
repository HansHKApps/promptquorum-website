// HuiYi Review: meeting assistant for macOS, Windows and Android (LingyiChen-AI/huiyi)
// Slug: huiyi-review. Companion to: meetily-review, openwhispr-review, openoats-review
// Sources (read 2027-01-02, no hands-on testing): huiyi.cturing.cn, repository README, Settings.cs,
// MachineTranslators.cs, StickyNotes.cs, releases 0.6.27 and 0.8.16. See docs/name-search-facts/huiyi.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-en.webp",
    "title": "HuiYi Review: Meeting Captions and Speaker Names on Your Device",
    "seoTitle": "HuiYi Review: Captions and Speaker Names on Device",
    "intro": "HuiYi (会译) is a free, Apache-2.0 meeting assistant for macOS, Windows and Android that transcribes speech and tells speakers apart on your own device. The latest release is [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16), dated 31 December 2026. This review rests on the [official site](https://huiyi.cturing.cn/en/), the [repository](https://github.com/LingyiChen-AI/huiyi) and parts of its source code, read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "HuiYi review: free meeting captions with speaker names processed on your device, notes with your own AI or Ollama. Platforms, data flow and setup.",
    "twitterDescription": "HuiYi captions meetings and labels speakers on your device. Free on Mac, Windows and Android.",
    "audience": "People who want meeting transcripts with speaker labels on Mac, Windows or Android and want to know which features send data off the device.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "HuiYi review",
    "targetKeywords": [
      "HuiYi review",
      "huiyi meeting assistant",
      "会译",
      "huiyi app",
      "local meeting transcription",
      "speaker labels offline",
      "huiyi privacy"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**HuiYi turns a call or a room conversation into live captions with speaker names, processed on your own computer or Android phone.** **Notes and translation are extra steps that you switch on or connect yourself.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does HuiYi work without the internet?",
        "answer": "Transcription and speaker labels can, once the local speech model is downloaded. Translation and cloud AI services need a connection.",
        "bullets": [
          "Runs on macOS 14.2+, Windows 10/11 and Android 8.0+.",
          "Free and open source under Apache-2.0.",
          "No bot joins the call: the app records on your device.",
          "Exports to Word, Markdown, HTML, text and subtitle files."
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
        "label": "Before You Install HuiYi",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is HuiYi?",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "HuiYi is an open-source meeting assistant that captures audio on your device, transcribes it and labels who spoke."
          },
          {
            "type": "plain-terms",
            "text": "It listens alongside your call, shows captions, remembers voices you enrol and can turn the transcript into notes."
          }
        ],
        "items": [
          "Maintenance: release 0.8.16 came out on 31 December 2026, so no stale-project warning applies.",
          "Speech models: SenseVoice or Whisper run locally.",
          "Installers: ready-made files for Mac, Windows and Android.",
          "Translation: off until you turn it on."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official site, repository, source code and release list, read on 2 January 2027. Nothing was installed or measured, so accuracy is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install HuiYi",
        "content": "**Check what leaves your device before the first meeting you care about.**",
        "items": [
          "Notes: the [settings code](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) has live notes and automatic notes after the meeting switched on by default, so with an AI service connected the transcript goes to it. Release 0.8.16 added a switch for the automatic step.",
          "Translation: the [free translators](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs) are web services from Google, Bing, Yandex, Tencent and Volcano Engine, so the spoken lines go to them when translation is on.",
          "Mac: the builds are not notarized by Apple, so Gatekeeper may block the first start; the README explains how to allow it.",
          "Screen sharing: a separate [sticky-notes window](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27) is by default not visible in screen shares, recordings or screenshots, and a button changes that.",
          "Consent: recording or transcribing other people can require their consent. Tell participants and check the rules that apply to you, your employer or your exam."
        ],
        "note": "Read on 2 January 2027. This is general information, not legal advice."
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "What Is HuiYi?",
        "content": [
          "**HuiYi records what your computer plays and what your microphone hears, without sending a bot into the meeting.** On Android it records through the microphone only.",
          "It is published by the GitHub account [LingyiChen-AI](https://github.com/LingyiChen-AI), whose profile names Chengdu, China."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**HuiYi has ready-made installers on GitHub, also linked from the official site.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS 14.2+",
            "Details": "DMG for Apple Silicon or Intel from [release 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Item": "Windows 10/11",
            "Details": "Setup program or portable zip from [release 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Item": "Android 8.0+",
            "Details": "APK for arm64 or x64 from [release 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Item": "Website",
            "Details": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "Item": "Source code",
            "Details": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi), Apache-2.0"
          },
          {
            "Item": "Privacy policy",
            "Details": "No separate policy page found; the [README](https://github.com/LingyiChen-AI/huiyi) has a data table"
          }
        ],
        "note": "On first start you download a local speech model of about 260 MB, or choose a remote recognition service."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the README and the site; none has been tested here.**",
        "items": [
          "**Local recognition:** SenseVoice for Chinese, English, Japanese, Korean and Cantonese, or Whisper for about 99 languages.",
          "**Speakers:** local speaker separation plus a voiceprint library for people who return.",
          "**Notes:** templates, questions about past meetings and a to-do list, with your own API key or a local [Ollama](/power-local-llm/ollama-local-ai-review).",
          "**Interpreting:** hold a key to speak translated speech into a desktop call; needs BlackHole on Mac or VB-CABLE on Windows.",
          "**Interface:** English, Simplified and Traditional Chinese, Japanese and Korean."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [README](https://github.com/LingyiChen-AI/huiyi), audio stays on the device in offline mode and the project runs no server of its own.** Keeping recordings for replay is off by default.",
          "Remote recognition and Soniox send audio to the provider you choose, and Soniox may charge. Optional sync goes to your own WebDAV or S3 storage, including voiceprint vectors, with AES-256-GCM encryption as an option."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This comes from the documentation and a reading of parts of the code. PromptQuorum has not monitored network traffic or audited the app."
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
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free edition MIT, paid tier",
            "Key difference": "Local summaries; also on Linux"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Platforms": "macOS, Windows, Linux, iOS",
            "Price / license": "Freemium, MIT",
            "Key difference": "Dictation as well as meeting notes"
          },
          {
            "App": "[OpenOats](/power-local-llm/openoats-review)",
            "Platforms": "macOS",
            "Price / license": "Free, MIT",
            "Key difference": "Small Mac recorder that writes a Markdown file"
          }
        ],
        "note": "Choose by platform and workflow. These apps were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an API key?",
            "a": "Not for transcription, speaker labels or the free translators, according to the maker. AI notes need an AI service or Ollama."
          },
          {
            "q": "Can it import existing recordings?",
            "a": "Yes, the README describes importing audio and video files and links to videos on desktop."
          },
          {
            "q": "Is there an iPhone or Linux version?",
            "a": "No build for either was listed in the releases."
          },
          {
            "q": "Is it a finished product?",
            "a": "It is below version 1.0 and changes often, with several releases in the last days of December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "HuiYi suits people who want free meeting transcripts with speaker names on Mac, Windows and Android, and who are willing to look at the translation and notes settings first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[HuiYi website](https://huiyi.cturing.cn/en/), read 2 January 2027.",
          "[Repository and README](https://github.com/LingyiChen-AI/huiyi), read 2 January 2027.",
          "[Settings code](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) and [translator code](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs), read 2 January 2027.",
          "[Release 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) and [release 0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily Review](/power-local-llm/meetily-review): local meeting notes on desktop.",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review): dictation and meetings.",
          "[OpenOats Review](/power-local-llm/openoats-review): Mac meeting recorder.",
          "[Local Voice and Audio Apps Compared](/power-local-llm/local-llm-voice-audio-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "HuiYi Review: Meeting Captions and Speaker Names on Your Device",
      "description": "HuiYi review: free meeting captions with speaker names processed on your device, notes with your own AI or Ollama. Platforms, data flow and setup.",
      "url": "https://www.promptquorum.com/power-local-llm/huiyi-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want meeting transcripts with speaker labels on Mac, Windows or Android and want to know which features send data off the device."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "HuiYi"
        },
        {
          "@type": "Thing",
          "name": "Meeting transcription"
        },
        {
          "@type": "Thing",
          "name": "Speaker diarization"
        },
        {
          "@type": "Thing",
          "name": "Live captions"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/huiyi-review"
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
          "name": "HuiYi Review",
          "item": "https://www.promptquorum.com/power-local-llm/huiyi-review"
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
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-de.webp",
    "title": "HuiYi Test: Untertitel und Sprechernamen auf dem eigenen Gerät",
    "seoTitle": "HuiYi Test: Untertitel und Sprechernamen am Gerät",
    "intro": "HuiYi (会译) ist ein kostenloser Meeting-Assistent unter Apache-2.0 für macOS, Windows und Android, der Sprache transkribiert und Sprecher auf dem eigenen Gerät unterscheidet. Die neueste Version ist [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) vom 31. Dezember 2026. Grundlage dieses Beitrags sind die [offizielle Website](https://huiyi.cturing.cn/en/), das [Repository](https://github.com/LingyiChen-AI/huiyi) und Teile des Quellcodes, gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "HuiYi im Überblick: kostenlose Meeting-Untertitel mit Sprechernamen auf dem Gerät, Notizen mit eigener KI oder Ollama. Plattformen und Datenfluss.",
    "twitterDescription": "HuiYi untertitelt Meetings und benennt Sprecher auf dem eigenen Gerät. Kostenlos für Mac, Windows und Android.",
    "audience": "Alle, die Meeting-Transkripte mit Sprecherangaben auf Mac, Windows oder Android brauchen und wissen wollen, welche Funktionen Daten übertragen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "HuiYi Test",
    "targetKeywords": [
      "HuiYi Test",
      "huiyi meeting assistent",
      "会译",
      "huiyi app",
      "meeting lokal transkribieren",
      "sprechererkennung offline",
      "huiyi datenschutz"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**HuiYi macht aus einem Online-Gespräch oder einer Runde im Raum Live-Untertitel mit Sprechernamen, verarbeitet auf Ihrem Rechner oder Android-Telefon.** **Notizen und Übersetzung sind zusätzliche Schritte, die Sie selbst einschalten oder verbinden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert HuiYi ohne Internet?",
        "answer": "Transkription und Sprecherangaben ja, sobald das lokale Sprachmodell geladen ist. Übersetzung und Cloud-KI-Dienste brauchen eine Verbindung.",
        "bullets": [
          "Läuft unter macOS 14.2+, Windows 10/11 und Android 8.0+.",
          "Kostenlos und quelloffen unter Apache-2.0.",
          "Kein Bot tritt dem Gespräch bei: Die App nimmt auf Ihrem Gerät auf.",
          "Export als Word, Markdown, HTML, Text und Untertiteldatei."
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
        "label": "Vor der Installation von HuiYi",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist HuiYi?",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HuiYi ist ein quelloffener Meeting-Assistent, der Audio auf dem Gerät erfasst, transkribiert und den Sprechern zuordnet."
          },
          {
            "type": "plain-terms",
            "text": "Die App hört beim Gespräch mit, zeigt Untertitel, merkt sich hinterlegte Stimmen und kann aus dem Transkript Notizen erstellen."
          }
        ],
        "items": [
          "Pflege: Version 0.8.16 erschien am 31. Dezember 2026, ein Hinweis auf ein ruhendes Projekt ist daher nicht nötig.",
          "Sprachmodelle: SenseVoice oder Whisper laufen lokal.",
          "Installation: fertige Dateien für Mac, Windows und Android.",
          "Übersetzung: aus, bis Sie sie einschalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Repository, Quellcode und Versionsliste, gelesen am 2. Januar 2027. Nichts wurde installiert oder gemessen, die Genauigkeit ist daher nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von HuiYi",
        "content": "**Prüfen Sie vor dem ersten wichtigen Gespräch, was Ihr Gerät verlässt.**",
        "items": [
          "Notizen: Im [Einstellungscode](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) sind Live-Notizen und automatische Notizen nach dem Meeting standardmäßig an; ist ein KI-Dienst verbunden, geht das Transkript dorthin. Version 0.8.16 ergänzt einen Schalter für den automatischen Schritt.",
          "Übersetzung: Die [kostenlosen Übersetzer](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs) sind Webdienste von Google, Bing, Yandex, Tencent und Volcano Engine; bei eingeschalteter Übersetzung gehen die gesprochenen Zeilen dorthin.",
          "Mac: Die Builds sind nicht von Apple notarisiert, Gatekeeper kann den ersten Start blockieren; die README erklärt die Freigabe.",
          "Bildschirmfreigabe: Ein separates [Notizzettel-Fenster](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27) ist standardmäßig in Freigaben, Aufzeichnungen und Screenshots nicht sichtbar; ein Knopf ändert das.",
          "Einwilligung: Andere aufzunehmen oder zu transkribieren kann deren Einwilligung erfordern. Informieren Sie die Teilnehmenden und prüfen Sie die Regeln, die für Sie, Ihren Arbeitgeber oder Ihre Prüfung gelten."
        ],
        "note": "Gelesen am 2. Januar 2027. Allgemeine Information, keine Rechtsberatung."
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "Was ist HuiYi?",
        "content": [
          "**HuiYi nimmt auf, was Ihr Rechner abspielt und was Ihr Mikrofon hört, ohne einen Bot in das Meeting zu schicken.** Unter Android wird nur über das Mikrofon aufgenommen.",
          "Veröffentlicht wird die App vom GitHub-Konto [LingyiChen-AI](https://github.com/LingyiChen-AI), dessen Profil Chengdu in China nennt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**HuiYi bietet fertige Installationsdateien auf GitHub, auch von der offiziellen Website verlinkt.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "macOS 14.2+",
            "Angaben": "DMG für Apple Silicon oder Intel aus [Version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Punkt": "Windows 10/11",
            "Angaben": "Installationsprogramm oder portable ZIP aus [Version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Punkt": "Android 8.0+",
            "Angaben": "APK für arm64 oder x64 aus [Version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi), Apache-2.0"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "Keine eigene Seite gefunden; die [README](https://github.com/LingyiChen-AI/huiyi) enthält eine Datentabelle"
          }
        ],
        "note": "Beim ersten Start laden Sie ein lokales Sprachmodell von etwa 260 MB oder wählen einen externen Erkennungsdienst."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Die Funktionen stammen aus README und Website; getestet wurde hier keine.**",
        "items": [
          "**Lokale Erkennung:** SenseVoice für Chinesisch, Englisch, Japanisch, Koreanisch und Kantonesisch oder Whisper für rund 99 Sprachen.",
          "**Sprecher:** lokale Sprechertrennung und eine Stimmprofil-Bibliothek für wiederkehrende Personen.",
          "**Notizen:** Vorlagen, Fragen zu früheren Meetings und eine Aufgabenliste, mit eigenem API-Schlüssel oder lokalem [Ollama](/de/power-local-llm/ollama-local-ai-review).",
          "**Dolmetschen:** Taste halten und die Übersetzung in ein Desktop-Gespräch sprechen; braucht BlackHole (Mac) oder VB-CABLE (Windows).",
          "**Oberfläche:** Englisch, vereinfachtes und traditionelles Chinesisch, Japanisch und Koreanisch."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [README](https://github.com/LingyiChen-AI/huiyi) bleibt Audio im Offline-Modus auf dem Gerät, und das Projekt betreibt keinen eigenen Server.** Aufnahmen zum Nachhören zu speichern ist standardmäßig aus.",
          "Externe Erkennung und Soniox senden Audio an den gewählten Anbieter, Soniox kann Kosten berechnen. Die optionale Synchronisation geht auf Ihren eigenen WebDAV- oder S3-Speicher, einschließlich der Stimmvektoren, wahlweise mit AES-256-GCM verschlüsselt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Dokumentation und gelesene Teile des Codes. PromptQuorum hat den Netzwerkverkehr nicht beobachtet und die App nicht auditiert."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Gratis-Edition MIT, Bezahlstufe",
            "Wichtigster Unterschied": "Lokale Zusammenfassungen; auch für Linux"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Plattformen": "macOS, Windows, Linux, iOS",
            "Preis / Lizenz": "Freemium, MIT",
            "Wichtigster Unterschied": "Diktat und Meeting-Notizen"
          },
          {
            "App": "[OpenOats](/de/power-local-llm/openoats-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Kleiner Mac-Rekorder, der eine Markdown-Datei schreibt"
          }
        ],
        "note": "Wählen Sie nach Plattform und Arbeitsweise. Die Apps wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich einen API-Schlüssel?",
            "a": "Laut Anbieter nicht für Transkription, Sprecherangaben und die Gratis-Übersetzer. KI-Notizen brauchen einen KI-Dienst oder Ollama."
          },
          {
            "q": "Lassen sich vorhandene Aufnahmen importieren?",
            "a": "Ja, die README beschreibt den Import von Audio- und Videodateien sowie von Videolinks am Desktop."
          },
          {
            "q": "Gibt es eine Version für iPhone oder Linux?",
            "a": "In den Versionen war für beide kein Build aufgeführt."
          },
          {
            "q": "Ist das ein fertiges Produkt?",
            "a": "Die App liegt unter Version 1.0 und ändert sich häufig, mit mehreren Versionen in den letzten Dezembertagen 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "HuiYi passt zu Menschen, die kostenlose Meeting-Transkripte mit Sprechernamen auf Mac, Windows und Android wollen und zuerst die Einstellungen für Übersetzung und Notizen ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[HuiYi-Website](https://huiyi.cturing.cn/en/), gelesen am 2. Januar 2027.",
          "[Repository und README](https://github.com/LingyiChen-AI/huiyi), gelesen am 2. Januar 2027.",
          "[Einstellungscode](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) und [Übersetzercode](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs), gelesen am 2. Januar 2027.",
          "[Version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) und [Version 0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Meetily Test](/de/power-local-llm/meetily-review): lokale Meeting-Notizen am Desktop.",
          "[OpenWhispr Test](/de/power-local-llm/openwhispr-review): Diktat und Meetings.",
          "[OpenOats Test](/de/power-local-llm/openoats-review): Meeting-Rekorder für den Mac.",
          "[Lokale Sprach- und Audio-Apps im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared): die Kategorietabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-fr.webp",
    "title": "Test de HuiYi : sous-titres et noms des intervenants sur votre appareil",
    "seoTitle": "Test HuiYi : sous-titres et intervenants en local",
    "intro": "HuiYi (会译) est un assistant de réunion gratuit sous Apache-2.0 pour macOS, Windows et Android, qui transcrit la parole et distingue les intervenants sur votre propre appareil. La dernière version est la [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16), datée du 31 décembre 2026. Cet article s’appuie sur le [site officiel](https://huiyi.cturing.cn/en/), le [dépôt](https://github.com/LingyiChen-AI/huiyi) et une partie du code source, lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Test de HuiYi : sous-titres de réunion gratuits avec noms des intervenants, traités sur l’appareil, notes avec votre IA ou Ollama. Flux de données.",
    "twitterDescription": "HuiYi sous-titre vos réunions et nomme les intervenants sur l’appareil. Gratuit sur Mac, Windows et Android.",
    "audience": "Celles et ceux qui veulent des transcriptions de réunion avec intervenants sur Mac, Windows ou Android et savoir quelles fonctions transmettent des données.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test HuiYi",
    "targetKeywords": [
      "test HuiYi",
      "huiyi assistant de réunion",
      "会译",
      "application huiyi",
      "transcription de réunion locale",
      "intervenants hors ligne",
      "huiyi confidentialité"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**HuiYi transforme un appel ou une discussion en salle en sous-titres en direct avec le nom des intervenants, traités sur votre ordinateur ou votre téléphone Android.** **Notes et traduction sont des étapes en plus, à activer ou à connecter vous-même.**",
    "quickAnswerTop": {
      "fr": {
        "question": "HuiYi fonctionne-t-il sans Internet ?",
        "answer": "La transcription et l’identification des intervenants oui, une fois le modèle vocal local téléchargé. La traduction et les services d’IA en ligne demandent une connexion.",
        "bullets": [
          "Fonctionne sous macOS 14.2+, Windows 10/11 et Android 8.0+.",
          "Gratuit et open source sous Apache-2.0.",
          "Aucun robot ne rejoint l’appel : l’application enregistre sur votre appareil.",
          "Export en Word, Markdown, HTML, texte et sous-titres."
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
        "label": "Avant d’installer HuiYi",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que HuiYi ?",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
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
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HuiYi est un assistant de réunion open source qui capte l’audio sur l’appareil, le transcrit et indique qui a parlé."
          },
          {
            "type": "plain-terms",
            "text": "Il écoute en parallèle de votre appel, affiche des sous-titres, retient les voix que vous enregistrez et peut tirer des notes de la transcription."
          }
        ],
        "items": [
          "Suivi : la version 0.8.16 date du 31 décembre 2026, aucun avertissement de projet à l’arrêt n’est donc nécessaire.",
          "Modèles vocaux : SenseVoice ou Whisper tournent en local.",
          "Installation : fichiers prêts à l’emploi pour Mac, Windows et Android.",
          "Traduction : désactivée tant que vous ne l’activez pas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le dépôt, le code source et la liste des versions, lus le 2 janvier 2027. Rien n’a été installé ni mesuré ; la précision n’est donc pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer HuiYi",
        "content": "**Vérifiez ce qui quitte votre appareil avant la première réunion importante.**",
        "items": [
          "Notes : dans le [code des réglages](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs), les notes en direct et les notes automatiques après la réunion sont activées par défaut ; si un service d’IA est connecté, la transcription lui est envoyée. La version 0.8.16 ajoute un interrupteur pour l’étape automatique.",
          "Traduction : les [traducteurs gratuits](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs) sont des services web de Google, Bing, Yandex, Tencent et Volcano Engine ; traduction activée, les phrases prononcées leur sont envoyées.",
          "Mac : les versions ne sont pas notariées par Apple, Gatekeeper peut bloquer le premier lancement ; le README explique comment l’autoriser.",
          "Partage d’écran : une [fenêtre de pense-bête](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27) séparée n’apparaît pas, par défaut, dans les partages, enregistrements et captures d’écran ; un bouton permet de changer cela.",
          "Consentement : enregistrer ou transcrire d’autres personnes peut exiger leur accord. Prévenez les participants et vérifiez les règles qui s’appliquent à vous, à votre employeur ou à votre examen."
        ],
        "note": "Lu le 2 janvier 2027. Information générale, pas un conseil juridique."
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "Qu’est-ce que HuiYi ?",
        "content": [
          "**HuiYi enregistre ce que votre ordinateur diffuse et ce que capte votre micro, sans envoyer de robot dans la réunion.** Sous Android, l’enregistrement passe uniquement par le micro.",
          "L’application est publiée par le compte GitHub [LingyiChen-AI](https://github.com/LingyiChen-AI), dont le profil mentionne Chengdu, en Chine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**HuiYi propose des fichiers d’installation sur GitHub, également liés depuis le site officiel.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS 14.2+",
            "Détails": "DMG pour Apple Silicon ou Intel de la [version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Élément": "Windows 10/11",
            "Détails": "Programme d’installation ou zip portable de la [version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Élément": "Android 8.0+",
            "Détails": "APK arm64 ou x64 de la [version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Élément": "Site web",
            "Détails": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi), Apache-2.0"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "Pas de page dédiée trouvée ; le [README](https://github.com/LingyiChen-AI/huiyi) contient un tableau des données"
          }
        ],
        "note": "Au premier lancement, vous téléchargez un modèle vocal local d’environ 260 Mo ou choisissez un service de reconnaissance distant."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent du README et du site ; aucune n’a été testée ici.**",
        "items": [
          "**Reconnaissance locale :** SenseVoice pour le chinois, l’anglais, le japonais, le coréen et le cantonais, ou Whisper pour environ 99 langues.",
          "**Intervenants :** séparation locale des voix et bibliothèque d’empreintes vocales pour les personnes qui reviennent.",
          "**Notes :** modèles, questions sur les réunions passées et liste de tâches, avec votre clé d’API ou un [Ollama](/fr/power-local-llm/ollama-local-ai-review) local.",
          "**Interprétation :** maintenez une touche pour parler traduit dans un appel sur ordinateur ; nécessite BlackHole (Mac) ou VB-CABLE (Windows).",
          "**Interface :** anglais, chinois simplifié et traditionnel, japonais et coréen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le [README](https://github.com/LingyiChen-AI/huiyi), l’audio reste sur l’appareil en mode hors ligne et le projet n’exploite aucun serveur.** La conservation des enregistrements pour réécoute est désactivée par défaut.",
          "La reconnaissance distante et Soniox envoient l’audio au prestataire choisi, et Soniox peut facturer. La synchronisation facultative utilise votre propre stockage WebDAV ou S3, empreintes vocales comprises, avec chiffrement AES-256-GCM en option."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après la documentation et la lecture d’une partie du code. PromptQuorum n’a pas observé le trafic réseau ni audité l’application."
          }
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
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Édition gratuite MIT, offre payante",
            "Différence principale": "Résumés en local ; aussi sous Linux"
          },
          {
            "App": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "Plateformes": "macOS, Windows, Linux, iOS",
            "Prix / licence": "Freemium, MIT",
            "Différence principale": "Dictée et notes de réunion"
          },
          {
            "App": "[OpenOats](/fr/power-local-llm/openoats-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Petit enregistreur Mac qui écrit un fichier Markdown"
          }
        ],
        "note": "Choisissez selon la plateforme et l’usage. Ces applications n’ont pas été comparées par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une clé d’API ?",
            "a": "Pas pour la transcription, les intervenants ni les traducteurs gratuits, selon l’éditeur. Les notes par IA demandent un service d’IA ou Ollama."
          },
          {
            "q": "Peut-on importer des enregistrements existants ?",
            "a": "Oui, le README décrit l’import de fichiers audio et vidéo et de liens vidéo sur ordinateur."
          },
          {
            "q": "Existe-t-il une version iPhone ou Linux ?",
            "a": "Aucun binaire pour ces systèmes ne figurait dans les versions publiées."
          },
          {
            "q": "Est-ce un produit abouti ?",
            "a": "L’application est sous la version 1.0 et change souvent, avec plusieurs versions fin décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "HuiYi convient à qui veut des transcriptions de réunion gratuites avec noms des intervenants sur Mac, Windows et Android, et accepte de regarder d’abord les réglages de traduction et de notes."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de HuiYi](https://huiyi.cturing.cn/en/), lu le 2 janvier 2027.",
          "[Dépôt et README](https://github.com/LingyiChen-AI/huiyi), lus le 2 janvier 2027.",
          "[Code des réglages](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) et [code des traducteurs](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs), lus le 2 janvier 2027.",
          "[Version 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) et [version 0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Meetily](/fr/power-local-llm/meetily-review): notes de réunion locales sur ordinateur.",
          "[Test d’OpenWhispr](/fr/power-local-llm/openwhispr-review): dictée et réunions.",
          "[Test d’OpenOats](/fr/power-local-llm/openoats-review): enregistreur de réunion pour Mac.",
          "[Applications voix et audio locales comparées](/fr/power-local-llm/local-llm-voice-audio-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-es.webp",
    "title": "Reseña de HuiYi: subtítulos y nombres de quien habla en tu equipo",
    "seoTitle": "Reseña de HuiYi: subtítulos y voces en tu equipo",
    "intro": "HuiYi (会译) es un asistente de reuniones gratuito con licencia Apache-2.0 para macOS, Windows y Android que transcribe la voz y distingue a quienes hablan en tu propio dispositivo. La última versión es la [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16), del 31 de diciembre de 2026. Este artículo se basa en el [sitio oficial](https://huiyi.cturing.cn/en/), el [repositorio](https://github.com/LingyiChen-AI/huiyi) y partes del código fuente, leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la aplicación.",
    "metaDescription": "Reseña de HuiYi: subtítulos de reuniones gratis con nombres de hablantes en tu dispositivo, notas con tu IA u Ollama. Plataformas y flujo de datos.",
    "twitterDescription": "HuiYi subtitula reuniones y nombra a quien habla en tu dispositivo. Gratis en Mac, Windows y Android.",
    "audience": "Quienes quieren transcripciones de reuniones con hablantes en Mac, Windows o Android y saber qué funciones envían datos fuera del dispositivo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña HuiYi",
    "targetKeywords": [
      "reseña HuiYi",
      "huiyi asistente de reuniones",
      "会译",
      "app huiyi",
      "transcripción de reuniones local",
      "identificar hablantes sin conexión",
      "huiyi privacidad"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**HuiYi convierte una llamada o una conversación en sala en subtítulos en directo con el nombre de quien habla, procesados en tu ordenador o en tu móvil Android.** **Las notas y la traducción son pasos aparte que activas o conectas tú.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿HuiYi funciona sin internet?",
        "answer": "La transcripción y la identificación de hablantes sí, una vez descargado el modelo de voz local. La traducción y los servicios de IA en la nube necesitan conexión.",
        "bullets": [
          "Funciona en macOS 14.2+, Windows 10/11 y Android 8.0+.",
          "Gratuito y de código abierto con Apache-2.0.",
          "Ningún bot entra en la llamada: la app graba en tu dispositivo.",
          "Exporta a Word, Markdown, HTML, texto y subtítulos."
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
        "label": "Antes de instalar HuiYi",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es HuiYi?",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HuiYi es un asistente de reuniones de código abierto que capta el audio en el dispositivo, lo transcribe y marca quién habló."
          },
          {
            "type": "plain-terms",
            "text": "Escucha junto a tu llamada, muestra subtítulos, recuerda las voces que registres y puede sacar notas de la transcripción."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.8.16 salió el 31 de diciembre de 2026, así que no corresponde aviso de proyecto parado.",
          "Modelos de voz: SenseVoice o Whisper se ejecutan en local.",
          "Instalación: archivos listos para Mac, Windows y Android.",
          "Traducción: desactivada hasta que la actives."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio oficial, el repositorio, el código y la lista de versiones, leídos el 2 de enero de 2027. No se instaló ni se midió nada, por lo que no se valora la precisión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar HuiYi",
        "content": "**Comprueba qué sale de tu dispositivo antes de la primera reunión importante.**",
        "items": [
          "Notas: en el [código de ajustes](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs), las notas en directo y las notas automáticas al terminar vienen activadas; con un servicio de IA conectado, la transcripción se le envía. La versión 0.8.16 añade un interruptor para el paso automático.",
          "Traducción: los [traductores gratuitos](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs) son servicios web de Google, Bing, Yandex, Tencent y Volcano Engine; con la traducción activada, las frases pronunciadas van a ellos.",
          "Mac: las compilaciones no están notarizadas por Apple, así que Gatekeeper puede bloquear el primer arranque; el README explica cómo permitirlo.",
          "Pantalla compartida: una [ventana de notas adhesivas](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27) independiente no se ve, por defecto, en pantallas compartidas, grabaciones ni capturas; un botón lo cambia.",
          "Consentimiento: grabar o transcribir a otras personas puede requerir su permiso. Avisa a los participantes y revisa las normas que te afecten a ti, a tu empresa o a tu examen."
        ],
        "note": "Leído el 2 de enero de 2027. Información general, no asesoramiento jurídico."
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "¿Qué es HuiYi?",
        "content": [
          "**HuiYi graba lo que reproduce tu ordenador y lo que oye tu micrófono, sin meter un bot en la reunión.** En Android graba solo por el micrófono.",
          "La publica la cuenta de GitHub [LingyiChen-AI](https://github.com/LingyiChen-AI), cuyo perfil indica Chengdu, China."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**HuiYi tiene instaladores listos en GitHub, enlazados también desde el sitio oficial.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS 14.2+",
            "Detalles": "DMG para Apple Silicon o Intel de la [versión 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Elemento": "Windows 10/11",
            "Detalles": "Instalador o zip portátil de la [versión 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Elemento": "Android 8.0+",
            "Detalles": "APK arm64 o x64 de la [versión 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi), Apache-2.0"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "No se encontró una página aparte; el [README](https://github.com/LingyiChen-AI/huiyi) incluye una tabla de datos"
          }
        ],
        "note": "En el primer arranque descargas un modelo de voz local de unos 260 MB o eliges un servicio de reconocimiento remoto."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden del README y del sitio; aquí no se ha probado ninguna.**",
        "items": [
          "**Reconocimiento local:** SenseVoice para chino, inglés, japonés, coreano y cantonés, o Whisper para unos 99 idiomas.",
          "**Hablantes:** separación local de voces y una biblioteca de huellas de voz para quienes repiten.",
          "**Notas:** plantillas, preguntas sobre reuniones pasadas y lista de tareas, con tu clave de API o un [Ollama](/es/power-local-llm/ollama-local-ai-review) local.",
          "**Interpretación:** mantén una tecla para hablar traducido en una llamada de escritorio; requiere BlackHole (Mac) o VB-CABLE (Windows).",
          "**Interfaz:** inglés, chino simplificado y tradicional, japonés y coreano."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el [README](https://github.com/LingyiChen-AI/huiyi), el audio se queda en el dispositivo en modo sin conexión y el proyecto no opera ningún servidor.** Guardar grabaciones para volver a oírlas está desactivado por defecto.",
          "El reconocimiento remoto y Soniox envían audio al proveedor elegido, y Soniox puede cobrar. La sincronización opcional va a tu propio almacenamiento WebDAV o S3, incluidas las huellas de voz, con cifrado AES-256-GCM como opción."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Procede de la documentación y de la lectura de partes del código. PromptQuorum no ha vigilado el tráfico de red ni auditado la aplicación."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Edición gratuita MIT, plan de pago",
            "Diferencia clave": "Resúmenes en local; también en Linux"
          },
          {
            "App": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Plataformas": "macOS, Windows, Linux, iOS",
            "Precio / licencia": "Freemium, MIT",
            "Diferencia clave": "Dictado además de notas de reunión"
          },
          {
            "App": "[OpenOats](/es/power-local-llm/openoats-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Grabadora pequeña para Mac que escribe un archivo Markdown"
          }
        ],
        "note": "Elige según la plataforma y la forma de trabajar. Estas aplicaciones no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una clave de API?",
            "a": "Según el autor, no para transcribir, identificar hablantes ni usar los traductores gratuitos. Las notas con IA requieren un servicio de IA u Ollama."
          },
          {
            "q": "¿Puede importar grabaciones existentes?",
            "a": "Sí, el README describe la importación de archivos de audio y vídeo y de enlaces de vídeo en el escritorio."
          },
          {
            "q": "¿Hay versión para iPhone o Linux?",
            "a": "Las versiones publicadas no incluían compilaciones para ninguno."
          },
          {
            "q": "¿Es un producto terminado?",
            "a": "Está por debajo de la versión 1.0 y cambia a menudo, con varias versiones a finales de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "HuiYi encaja con quien quiere transcripciones de reuniones gratuitas con nombres de hablantes en Mac, Windows y Android y está dispuesto a revisar antes los ajustes de traducción y notas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de HuiYi](https://huiyi.cturing.cn/en/), leído el 2 de enero de 2027.",
          "[Repositorio y README](https://github.com/LingyiChen-AI/huiyi), leídos el 2 de enero de 2027.",
          "[Código de ajustes](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) y [código de traductores](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs), leídos el 2 de enero de 2027.",
          "[Versión 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) y [versión 0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Meetily](/es/power-local-llm/meetily-review): notas de reuniones en local.",
          "[Reseña de OpenWhispr](/es/power-local-llm/openwhispr-review): dictado y reuniones.",
          "[Reseña de OpenOats](/es/power-local-llm/openoats-review): grabadora de reuniones para Mac.",
          "[Comparativa de apps locales de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-pt.webp",
    "title": "Análise do HuiYi: legendas e nomes de quem fala no seu aparelho",
    "seoTitle": "Análise do HuiYi: legendas e vozes no seu aparelho",
    "intro": "O HuiYi (会译) é um assistente de reuniões gratuito sob Apache-2.0 para macOS, Windows e Android que transcreve a fala e distingue os participantes no próprio aparelho. A versão mais recente é a [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16), de 31 de dezembro de 2026. Este texto se baseia no [site oficial](https://huiyi.cturing.cn/en/), no [repositório](https://github.com/LingyiChen-AI/huiyi) e em partes do código-fonte, lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou o aplicativo.",
    "metaDescription": "Análise do HuiYi: legendas de reunião grátis com nomes de quem fala no aparelho, notas com sua IA ou Ollama. Plataformas, instalação e fluxo de dados.",
    "twitterDescription": "O HuiYi legenda reuniões e nomeia quem fala no próprio aparelho. Grátis no Mac, Windows e Android.",
    "audience": "Quem quer transcrições de reuniões com identificação de falantes no Mac, Windows ou Android e saber quais recursos enviam dados para fora.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise HuiYi",
    "targetKeywords": [
      "análise HuiYi",
      "huiyi assistente de reunião",
      "会译",
      "app huiyi",
      "transcrição de reunião local",
      "identificar falantes offline",
      "huiyi privacidade"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**O HuiYi transforma uma chamada ou uma conversa presencial em legendas ao vivo com o nome de quem fala, processadas no seu computador ou celular Android.** **Notas e tradução são etapas extras que você ativa ou conecta.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O HuiYi funciona sem internet?",
        "answer": "A transcrição e a identificação de falantes sim, depois de baixar o modelo de voz local. Tradução e serviços de IA na nuvem precisam de conexão.",
        "bullets": [
          "Roda no macOS 14.2+, Windows 10/11 e Android 8.0+.",
          "Gratuito e de código aberto sob Apache-2.0.",
          "Nenhum robô entra na chamada: o app grava no seu aparelho.",
          "Exporta para Word, Markdown, HTML, texto e legendas."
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
        "label": "Antes de instalar o HuiYi",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o HuiYi?",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
            "text": "O HuiYi é um assistente de reuniões de código aberto que capta o áudio no aparelho, transcreve e marca quem falou."
          },
          {
            "type": "plain-terms",
            "text": "Ele escuta junto com a chamada, mostra legendas, lembra as vozes cadastradas e pode gerar notas a partir da transcrição."
          }
        ],
        "items": [
          "Manutenção: a versão 0.8.16 saiu em 31 de dezembro de 2026, então não cabe aviso de projeto parado.",
          "Modelos de voz: SenseVoice ou Whisper rodam localmente.",
          "Instalação: arquivos prontos para Mac, Windows e Android.",
          "Tradução: desligada até você ativar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no repositório, no código e na lista de versões, lidos em 2 de janeiro de 2027. Nada foi instalado nem medido, por isso a precisão não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o HuiYi",
        "content": "**Confira o que sai do aparelho antes da primeira reunião importante.**",
        "items": [
          "Notas: no [código das configurações](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs), as notas ao vivo e as notas automáticas ao final vêm ligadas; com um serviço de IA conectado, a transcrição vai para ele. A versão 0.8.16 trouxe uma chave para a etapa automática.",
          "Tradução: os [tradutores gratuitos](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs) são serviços web do Google, Bing, Yandex, Tencent e Volcano Engine; com a tradução ligada, as frases faladas vão para eles.",
          "Mac: as versões não são notarizadas pela Apple, então o Gatekeeper pode bloquear a primeira abertura; o README explica como liberar.",
          "Compartilhamento de tela: uma [janela de lembretes](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27) separada não aparece, por padrão, em compartilhamentos, gravações e capturas; um botão muda isso.",
          "Consentimento: gravar ou transcrever outras pessoas pode exigir autorização delas. Avise os participantes e verifique as regras que valem para você, sua empresa ou sua prova."
        ],
        "note": "Lido em 2 de janeiro de 2027. Informação geral, não é orientação jurídica."
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "O que é o HuiYi?",
        "content": [
          "**O HuiYi grava o que o computador reproduz e o que o microfone capta, sem colocar um robô na reunião.** No Android, grava apenas pelo microfone.",
          "É publicado pela conta do GitHub [LingyiChen-AI](https://github.com/LingyiChen-AI), cujo perfil informa Chengdu, China."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O HuiYi tem instaladores prontos no GitHub, também indicados no site oficial.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS 14.2+",
            "Detalhes": "DMG para Apple Silicon ou Intel da [versão 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Item": "Windows 10/11",
            "Detalhes": "Instalador ou zip portátil da [versão 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Item": "Android 8.0+",
            "Detalhes": "APK arm64 ou x64 da [versão 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "Item": "Site",
            "Detalhes": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi), Apache-2.0"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "Não foi encontrada página própria; o [README](https://github.com/LingyiChen-AI/huiyi) traz uma tabela de dados"
          }
        ],
        "note": "Na primeira abertura você baixa um modelo de voz local de cerca de 260 MB ou escolhe um serviço remoto de reconhecimento."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do README e do site; nenhum foi testado aqui.**",
        "items": [
          "**Reconhecimento local:** SenseVoice para chinês, inglês, japonês, coreano e cantonês, ou Whisper para cerca de 99 idiomas.",
          "**Falantes:** separação local de vozes e uma biblioteca de impressões vocais para quem volta a participar.",
          "**Notas:** modelos, perguntas sobre reuniões anteriores e lista de tarefas, com sua chave de API ou um [Ollama](/pt/power-local-llm/ollama-local-ai-review) local.",
          "**Interpretação:** segure uma tecla para falar traduzido em uma chamada no computador; exige BlackHole (Mac) ou VB-CABLE (Windows).",
          "**Interface:** inglês, chinês simplificado e tradicional, japonês e coreano."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o [README](https://github.com/LingyiChen-AI/huiyi), o áudio fica no aparelho no modo offline e o projeto não mantém servidor próprio.** Guardar gravações para ouvir depois vem desligado.",
          "O reconhecimento remoto e o Soniox enviam áudio ao provedor escolhido, e o Soniox pode cobrar. A sincronização opcional usa seu próprio armazenamento WebDAV ou S3, inclusive as impressões vocais, com criptografia AES-256-GCM opcional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base na documentação e na leitura de partes do código. A PromptQuorum não monitorou o tráfego de rede nem auditou o app."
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
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Edição gratuita MIT, plano pago",
            "Principal diferença": "Resumos locais; também no Linux"
          },
          {
            "App": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Plataformas": "macOS, Windows, Linux, iOS",
            "Preço / licença": "Freemium, MIT",
            "Principal diferença": "Ditado além de notas de reunião"
          },
          {
            "App": "[OpenOats](/pt/power-local-llm/openoats-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Gravador pequeno para Mac que grava um arquivo Markdown"
          }
        ],
        "note": "Escolha pela plataforma e pelo jeito de trabalhar. Os apps não foram testados entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de uma chave de API?",
            "a": "Segundo o autor, não para transcrever, identificar falantes nem usar os tradutores gratuitos. Notas com IA pedem um serviço de IA ou o Ollama."
          },
          {
            "q": "Dá para importar gravações existentes?",
            "a": "Sim, o README descreve a importação de arquivos de áudio e vídeo e de links de vídeo no computador."
          },
          {
            "q": "Há versão para iPhone ou Linux?",
            "a": "As versões publicadas não traziam compilação para nenhum deles."
          },
          {
            "q": "É um produto pronto?",
            "a": "Está abaixo da versão 1.0 e muda com frequência, com várias versões no fim de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O HuiYi serve para quem quer transcrições de reunião gratuitas com nomes de quem fala no Mac, Windows e Android e topa olhar antes as configurações de tradução e notas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do HuiYi](https://huiyi.cturing.cn/en/), lido em 2 de janeiro de 2027.",
          "[Repositório e README](https://github.com/LingyiChen-AI/huiyi), lidos em 2 de janeiro de 2027.",
          "[Código das configurações](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) e [código dos tradutores](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs), lidos em 2 de janeiro de 2027.",
          "[Versão 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) e [versão 0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review): notas de reunião locais no computador.",
          "[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review): ditado e reuniões.",
          "[Análise do OpenOats](/pt/power-local-llm/openoats-review): gravador de reuniões para Mac.",
          "[Comparativo de apps locais de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-ja.webp",
    "title": "HuiYiレビュー：端末上で字幕と話者名を表示",
    "seoTitle": "HuiYiレビュー：端末上で字幕と話者名を表示する会議ツール",
    "intro": "HuiYi（会译）は、macOS・Windows・Android向けのApache-2.0の無料会議アシスタントで、音声の文字起こしと話者の区別を手元の端末で行います。最新版は2026年12月31日の[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)です。本記事は2027年1月2日に読んだ[公式サイト](https://huiyi.cturing.cn/en/)、[リポジトリ](https://github.com/LingyiChen-AI/huiyi)、ソースコードの一部に基づきます。PromptQuorumはインストールも試用もしていません。",
    "metaDescription": "HuiYiレビュー。会議の字幕と話者名を端末上で処理する無料アプリ。ノートは自分のAIやOllamaで作成。対応OS、データの流れ、導入方法を紹介。",
    "twitterDescription": "HuiYiは会議を字幕化し、話者名を端末上で付ける無料アプリ。Mac・Windows・Android対応。",
    "audience": "Mac、Windows、Androidで話者付きの議事テキストが欲しく、どの機能がデータを外に送るか知りたい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "HuiYi レビュー",
    "targetKeywords": [
      "HuiYi レビュー",
      "HuiYi 会議アシスタント",
      "会译",
      "HuiYi アプリ",
      "ローカル 議事録 文字起こし",
      "話者分離 オフライン",
      "HuiYi プライバシー"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**HuiYiは、オンライン通話や対面の会話を話者名付きのリアルタイム字幕にし、パソコンやAndroidスマホ上で処理します。** **ノート作成と翻訳は、自分で有効化または接続する追加の機能です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "HuiYiはインターネットなしで使えますか？",
        "answer": "ローカル音声モデルを一度ダウンロードすれば、文字起こしと話者の識別はできます。翻訳やクラウドAIには接続が必要です。",
        "bullets": [
          "macOS 14.2以降、Windows 10/11、Android 8.0以降に対応。",
          "Apache-2.0の無料オープンソース。",
          "通話にボットは参加せず、手元の端末で録音します。",
          "Word、Markdown、HTML、テキスト、字幕ファイルに出力。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "HuiYiを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "HuiYiとは",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "HuiYiは、端末上で音声を取り込み、文字に起こして発言者を示すオープンソースの会議アシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "通話の横で聞き取り、字幕を出し、登録した声を覚え、文字起こしからノートを作れます。"
          }
        ],
        "items": [
          "更新状況：0.8.16は2026年12月31日公開で、停滞の注意表示は不要です。",
          "音声モデル：SenseVoiceかWhisperがローカルで動きます。",
          "導入：Mac、Windows、Android向けの配布ファイルがあります。",
          "翻訳：有効にするまでオフです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、リポジトリ、ソースコード、リリース一覧を2027年1月2日に確認した内容です。導入も計測もしていないため、精度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "HuiYiを入れる前に",
        "content": "**大事な会議で使う前に、端末の外へ出るものを確認してください。**",
        "items": [
          "ノート：[設定のコード](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs)ではライブノートと会議後の自動ノートが初期状態でオンです。AIサービスを接続すると文字起こしが送られます。0.8.16で自動生成の切り替えが追加されました。",
          "翻訳：[無料翻訳](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs)はGoogle、Bing、Yandex、Tencent、Volcano EngineのWebサービスで、翻訳をオンにすると発言の文が送られます。",
          "Mac：配布版はAppleの公証を受けていないため、初回起動がGatekeeperに止められることがあります。許可方法はREADMEにあります。",
          "画面共有：別ウィンドウの[付箋ノート](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)は初期状態で画面共有・録画・スクリーンショットに映りません。ボタンで切り替えられます。",
          "同意：他の人の録音や文字起こしには同意が必要な場合があります。参加者に知らせ、自分や勤務先、試験に適用されるルールを確認してください。"
        ],
        "note": "2027年1月2日確認。一般的な情報であり、法的助言ではありません。"
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "HuiYiとは",
        "content": [
          "**HuiYiは、パソコンで再生される音とマイクの音を録り、会議にボットを送り込みません。** Androidではマイク録音のみです。",
          "公開元はGitHubアカウント[LingyiChen-AI](https://github.com/LingyiChen-AI)で、プロフィールには中国・成都とあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**GitHubに配布ファイルがあり、公式サイトからもリンクされています。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS 14.2以降",
            "内容": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)のApple Silicon用またはIntel用DMG"
          },
          {
            "項目": "Windows 10/11",
            "内容": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)のセットアップまたはポータブルzip"
          },
          {
            "項目": "Android 8.0以降",
            "内容": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)のarm64またはx64のAPK"
          },
          {
            "項目": "公式サイト",
            "内容": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi)、Apache-2.0"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "専用ページは見つかりません。[README](https://github.com/LingyiChen-AI/huiyi)にデータの表があります"
          }
        ],
        "note": "初回起動時に約260MBのローカル音声モデルをダウンロードするか、外部の認識サービスを選びます。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下の機能はREADMEと公式サイトの記載で、本記事では試していません。**",
        "items": [
          "**ローカル認識：**中国語・英語・日本語・韓国語・広東語はSenseVoice、約99言語はWhisper。日本語の会議もそのまま端末内で認識できます。",
          "**話者：**ローカルの話者分離と、常連の声を覚える声紋ライブラリ。",
          "**ノート：**テンプレート、過去の会議への質問、ToDo一覧。自分のAPIキーかローカルの[Ollama](/ja/power-local-llm/ollama-local-ai-review)を使います。",
          "**通訳：**キーを押している間の発話を翻訳してデスクトップ通話に流します。MacはBlackHole、WindowsはVB-CABLEが必要です。",
          "**表示言語：**英語、中国語（簡体・繁体）、日本語、韓国語。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[README](https://github.com/LingyiChen-AI/huiyi)によると、オフラインモードでは音声は端末内にとどまり、プロジェクト独自のサーバーはありません。**聞き直し用の録音保存は初期状態でオフです。",
          "外部認識とSonioxは選んだ事業者に音声を送り、Sonioxは料金がかかる場合があります。任意の同期先は自分のWebDAVかS3で、声紋ベクトルも含み、AES-256-GCM暗号化を選べます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "説明文書とコードの一部を読んだ内容です。PromptQuorumは通信の監視も監査も行っていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料版はMIT、有料版あり",
            "主な違い": "要約をローカルで実行。Linuxにも対応"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応環境": "macOS, Windows, Linux, iOS",
            "価格／ライセンス": "フリーミアム、MIT",
            "主な違い": "音声入力と会議ノートの両方"
          },
          {
            "アプリ": "[OpenOats](/ja/power-local-llm/openoats-review)",
            "対応環境": "macOS",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "Markdownファイルに書き出すMac向け小型レコーダー"
          }
        ],
        "note": "対応OSと使い方で選んでください。アプリ同士の比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "APIキーは必要ですか？",
            "a": "開発者によれば、文字起こし、話者の識別、無料翻訳には不要です。AIノートにはAIサービスかOllamaが必要です。"
          },
          {
            "q": "手元の録音を取り込めますか？",
            "a": "はい。READMEには音声・動画ファイルと、デスクトップでの動画リンクの取り込みが記載されています。"
          },
          {
            "q": "iPhone版やLinux版はありますか？",
            "a": "リリースにはどちらの配布ファイルもありませんでした。"
          },
          {
            "q": "完成した製品ですか？",
            "a": "バージョンは1.0未満で、2026年12月末にも続けて更新されるなど変化が速い段階です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "HuiYiは、Mac・Windows・Androidで話者名付きの会議テキストを無料で欲しい人に向いています。使う前に翻訳とノートの設定を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[HuiYi公式サイト](https://huiyi.cturing.cn/en/)、2027年1月2日確認。",
          "[リポジトリとREADME](https://github.com/LingyiChen-AI/huiyi)、2027年1月2日確認。",
          "[設定コード](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs)と[翻訳コード](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs)、2027年1月2日確認。",
          "[リリース0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)と[リリース0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review): デスクトップのローカル会議ノート。",
          "[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review): 音声入力と会議。",
          "[OpenOatsレビュー](/ja/power-local-llm/openoats-review): Mac向け会議レコーダー。",
          "[ローカル音声アプリの比較](/ja/power-local-llm/local-llm-voice-audio-compared): カテゴリーの比較表。",
          "[ローカルAIソフト一覧](/ja/directory): 全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-zh.webp",
    "title": "HuiYi 评测：在本机显示字幕和发言人姓名",
    "seoTitle": "HuiYi 评测：本机生成会议字幕并识别发言人姓名",
    "intro": "HuiYi（会译）是一款采用 Apache-2.0 许可证的免费会议助手，支持 macOS、Windows 和 Android，在你自己的设备上转写语音并区分发言人。最新版本是 2026 年 12 月 31 日发布的 [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)。本文依据 2027 年 1 月 2 日阅读的[官网](https://huiyi.cturing.cn/en/)、[代码仓库](https://github.com/LingyiChen-AI/huiyi)及部分源代码；PromptQuorum 未安装或测试该应用。",
    "metaDescription": "HuiYi（会译）评测：免费会议字幕与发言人识别在本机完成，纪要可接自己的 AI 或 Ollama。介绍支持系统、数据流向、安装方式和使用前要确认的设置。",
    "twitterDescription": "HuiYi 在本机生成会议字幕并标注发言人，Mac、Windows、Android 免费使用。",
    "audience": "需要在 Mac、Windows 或 Android 上获得带发言人标注的会议文字稿，并想知道哪些功能会向外发送数据的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "HuiYi 评测",
    "targetKeywords": [
      "HuiYi 评测",
      "会译",
      "会译 会议助手",
      "huiyi app",
      "本地会议转写",
      "离线发言人识别",
      "会译 隐私"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**HuiYi 把线上通话或现场交谈变成带发言人姓名的实时字幕，处理过程在你的电脑或安卓手机上完成。** **纪要和翻译是需要你自行开启或接入的附加步骤。**",
    "quickAnswerTop": {
      "zh": {
        "question": "HuiYi 能离线使用吗？",
        "answer": "下载本地语音模型后，转写和发言人识别可以离线进行。翻译和云端 AI 服务需要联网。",
        "bullets": [
          "支持 macOS 14.2+、Windows 10/11 和 Android 8.0+。",
          "采用 Apache-2.0 的免费开源软件。",
          "没有机器人加入会议，录音在你的设备上进行。",
          "可导出 Word、Markdown、HTML、文本和字幕文件。"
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
        "label": "安装 HuiYi 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 HuiYi？",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类与替代工具",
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
            "text": "HuiYi 是开源会议助手，在设备上采集音频、转写成文字并标明是谁说的。"
          },
          {
            "type": "plain-terms",
            "text": "它在你开会时旁听，显示字幕，记住你录入的声音，还能把文字稿整理成纪要。"
          }
        ],
        "items": [
          "维护情况：0.8.16 于 2026 年 12 月 31 日发布，无需停更提示。",
          "语音模型：SenseVoice 或 Whisper 在本地运行。",
          "安装：提供 Mac、Windows 和 Android 安装文件。",
          "翻译：默认关闭，需手动开启。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、仓库、源代码和版本列表，阅读于 2027 年 1 月 2 日。未安装也未实测，因此不评价识别准确度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 HuiYi 之前",
        "content": "**在重要会议前，先确认哪些内容会离开你的设备。**",
        "items": [
          "纪要：[设置代码](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs)中，实时纪要和会后自动纪要默认开启；接入 AI 服务后，文字稿会发送给它。0.8.16 版新增了会后自动生成的开关。",
          "翻译：[免费翻译](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs)使用 Google、Bing、Yandex、腾讯和火山引擎的网页服务，开启翻译后，说话内容会发送给它们。",
          "Mac：安装包未经 Apple 公证，首次启动可能被 Gatekeeper 拦截；README 说明了放行方法。",
          "屏幕共享：独立的[会议便签窗口](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)默认不会出现在屏幕共享、录屏和截图中，可用按钮切换。",
          "知情同意：录制或转写他人发言可能需要对方同意。请告知参会者，并确认适用于你本人、所在单位或考试的规定。"
        ],
        "note": "阅读于 2027 年 1 月 2 日。仅为一般信息，不构成法律意见。"
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "什么是 HuiYi？",
        "content": [
          "**HuiYi 录下电脑播放的声音和麦克风收到的声音，不会派机器人进入会议。** Android 版只通过麦克风录音。",
          "该应用由 GitHub 账号 [LingyiChen-AI](https://github.com/LingyiChen-AI) 发布，其个人资料标注为中国成都。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**GitHub 上提供现成的安装文件，官网也有链接。**",
        "columns": [
          "项目",
          "内容"
        ],
        "rows": [
          {
            "项目": "macOS 14.2+",
            "内容": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) 的 Apple 芯片或 Intel 版 DMG"
          },
          {
            "项目": "Windows 10/11",
            "内容": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) 的安装程序或免安装 zip"
          },
          {
            "项目": "Android 8.0+",
            "内容": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) 的 arm64 或 x64 APK"
          },
          {
            "项目": "官网",
            "内容": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "项目": "源代码",
            "内容": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi)，Apache-2.0"
          },
          {
            "项目": "隐私政策",
            "内容": "未找到单独页面；[README](https://github.com/LingyiChen-AI/huiyi) 中有数据说明表"
          }
        ],
        "note": "首次启动时需下载约 260 MB 的本地语音模型，或选择远程识别服务。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自 README 和官网，本文未做测试。**",
        "items": [
          "**本地识别：**SenseVoice 支持中、英、日、韩和粤语，Whisper 支持约 99 种语言。",
          "**发言人：**本地区分发言人，并为常见参会者建立声纹库。",
          "**纪要：**模板、跨会议提问和待办清单，使用自己的 API 密钥或本地 [Ollama](/zh/power-local-llm/ollama-local-ai-review)。",
          "**同传：**在电脑通话中按住按键即可把发言翻译后送出；Mac 需要 BlackHole，Windows 需要 VB-CABLE。",
          "**界面语言：**英语、简体与繁体中文、日语和韩语。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 [README](https://github.com/LingyiChen-AI/huiyi)，离线模式下音频留在设备上，项目本身不运营服务器。**保存录音以便回放默认关闭。",
          "远程识别和 Soniox 会把音频发给所选服务商，Soniox 可能收费。可选同步使用你自己的 WebDAV 或 S3 存储（含声纹向量），可开启 AES-256-GCM 加密。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上依据文档和部分代码。PromptQuorum 未监测网络流量，也未对应用做审计。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费版 MIT，另有付费版",
            "主要区别": "本地生成摘要，也支持 Linux"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "macOS, Windows, Linux, iOS",
            "价格／许可证": "免费增值，MIT",
            "主要区别": "兼顾听写和会议纪要"
          },
          {
            "应用": "[OpenOats](/zh/power-local-llm/openoats-review)",
            "平台": "macOS",
            "价格／许可证": "免费，MIT",
            "主要区别": "写入 Markdown 文件的 Mac 小型录音工具"
          }
        ],
        "note": "按系统和使用方式选择。这些应用未做相互对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要 API 密钥吗？",
            "a": "据开发者称，转写、发言人识别和免费翻译不需要。AI 纪要需要 AI 服务或 Ollama。"
          },
          {
            "q": "能导入已有录音吗？",
            "a": "能。README 说明桌面端可导入音视频文件和视频链接。"
          },
          {
            "q": "有 iPhone 或 Linux 版吗？",
            "a": "已发布版本中没有这两个平台的安装包。"
          },
          {
            "q": "算成熟产品吗？",
            "a": "版本号仍低于 1.0，更新频繁，2026 年 12 月末连续发布了多个版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "HuiYi 适合想在 Mac、Windows 和 Android 上免费获得带发言人姓名的会议文字稿、并愿意先检查翻译和纪要设置的用户。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[HuiYi 官网](https://huiyi.cturing.cn/en/)，阅读于 2027 年 1 月 2 日。",
          "[仓库与 README](https://github.com/LingyiChen-AI/huiyi)，阅读于 2027 年 1 月 2 日。",
          "[设置代码](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs)与[翻译代码](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs)，阅读于 2027 年 1 月 2 日。",
          "[0.8.16 版本](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)与 [0.6.27 版本](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Meetily 评测](/zh/power-local-llm/meetily-review): 电脑上的本地会议纪要。",
          "[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review): 听写与会议。",
          "[OpenOats 评测](/zh/power-local-llm/openoats-review): Mac 会议录音工具。",
          "[本地语音与音频应用对比](/zh/power-local-llm/local-llm-voice-audio-compared): 类别对比表。",
          "[本地 AI 软件目录](/zh/directory): 完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-ar.webp",
    "title": "مراجعة HuiYi: ترجمة نصية وأسماء المتحدثين على جهازك",
    "seoTitle": "مراجعة HuiYi: نص الاجتماع وأسماء المتحدثين على جهازك",
    "intro": "HuiYi (会译) مساعد اجتماعات مجاني برخصة Apache-2.0 لأنظمة macOS وWindows وAndroid، يفرّغ الكلام ويميّز المتحدثين على جهازك. أحدث إصدار هو [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) بتاريخ 31 ديسمبر 2026. تستند هذه المراجعة إلى [الموقع الرسمي](https://huiyi.cturing.cn/en/) و[المستودع](https://github.com/LingyiChen-AI/huiyi) وأجزاء من الشيفرة المصدرية، قُرئت في 2 يناير 2027؛ ولم يثبّت PromptQuorum التطبيق أو يختبره.",
    "metaDescription": "مراجعة HuiYi: نص مباشر مجاني للاجتماعات مع أسماء المتحدثين على جهازك، وملاحظات بخدمة ذكاء اصطناعي تختارها أو Ollama. المنصات وتدفق البيانات.",
    "twitterDescription": "يعرض HuiYi نص الاجتماع ويسمّي المتحدثين على جهازك، مجانًا على ماك وويندوز وأندرويد.",
    "audience": "من يريدون نصوص اجتماعات مع تمييز المتحدثين على ماك أو ويندوز أو أندرويد، ومعرفة الميزات التي ترسل بيانات خارج الجهاز.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة HuiYi",
    "targetKeywords": [
      "مراجعة HuiYi",
      "مساعد اجتماعات HuiYi",
      "会译",
      "تطبيق HuiYi",
      "تفريغ الاجتماعات محليًا",
      "تمييز المتحدثين دون إنترنت",
      "خصوصية HuiYi"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**يحوّل HuiYi المكالمة أو الحديث في الغرفة إلى نص مباشر بأسماء المتحدثين، وتجري المعالجة على حاسوبك أو هاتفك بنظام Android.** **أما الملاحظات والترجمة فخطوات إضافية تفعّلها أو تربطها بنفسك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل HuiYi دون إنترنت؟",
        "answer": "نعم للتفريغ وتمييز المتحدثين بعد تنزيل نموذج الكلام المحلي. أما الترجمة وخدمات الذكاء الاصطناعي السحابية فتحتاج إلى اتصال.",
        "bullets": [
          "يعمل على macOS 14.2+ وWindows 10/11 وAndroid 8.0+.",
          "مجاني ومفتوح المصدر برخصة Apache-2.0.",
          "لا ينضم أي بوت إلى المكالمة، فالتسجيل يتم على جهازك.",
          "تصدير إلى Word وMarkdown وHTML ونص وملفات ترجمة."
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
        "label": "قبل تثبيت HuiYi",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي HuiYi؟",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "الحصول عليها",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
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
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "HuiYi مساعد اجتماعات مفتوح المصدر يلتقط الصوت على الجهاز ويفرّغه ويحدد من تكلّم."
          },
          {
            "type": "plain-terms",
            "text": "يستمع إلى جانب مكالمتك ويعرض النص ويتذكر الأصوات التي تسجلها ويمكنه استخراج ملاحظات من النص."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.8.16 في 31 ديسمبر 2026، فلا حاجة إلى تحذير من مشروع متوقف.",
          "نماذج الكلام: يعمل SenseVoice أو Whisper محليًا.",
          "التثبيت: ملفات جاهزة لماك وويندوز وأندرويد.",
          "الترجمة: متوقفة حتى تفعّلها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والمستودع والشيفرة وقائمة الإصدارات، قُرئت في 2 يناير 2027. لم يُثبَّت شيء ولم يُقَس، لذا لا نقيّم الدقة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت HuiYi",
        "content": "**تحقّق مما يغادر جهازك قبل أول اجتماع مهم.**",
        "items": [
          "الملاحظات: في [شيفرة الإعدادات](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) تكون الملاحظات المباشرة والملاحظات التلقائية بعد الاجتماع مفعّلتين افتراضيًا؛ فإذا ربطت خدمة ذكاء اصطناعي أُرسل النص إليها. أضاف الإصدار 0.8.16 مفتاحًا للخطوة التلقائية.",
          "الترجمة: [المترجمات المجانية](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs) خدمات ويب من Google وBing وYandex وTencent وVolcano Engine، وعند تفعيل الترجمة تُرسل الجمل المنطوقة إليها.",
          "ماك: الإصدارات غير موثّقة لدى Apple، فقد يمنع Gatekeeper التشغيل الأول؛ ويشرح ملف README طريقة السماح.",
          "مشاركة الشاشة: نافذة [الملاحظات اللاصقة](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27) المنفصلة لا تظهر افتراضيًا في مشاركة الشاشة أو التسجيل أو لقطات الشاشة، ويمكن تغيير ذلك بزر.",
          "الموافقة: قد يتطلب تسجيل الآخرين أو تفريغ كلامهم موافقتهم. أبلغ المشاركين وتحقق من القواعد المطبقة عليك أو على جهة عملك أو على اختبارك."
        ],
        "note": "قُرئ في 2 يناير 2027. معلومات عامة وليست استشارة قانونية."
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "ما هي HuiYi؟",
        "content": [
          "**يسجّل HuiYi ما يشغّله حاسوبك وما يلتقطه الميكروفون دون إرسال بوت إلى الاجتماع.** وعلى Android يسجّل عبر الميكروفون فقط.",
          "ينشره حساب GitHub باسم [LingyiChen-AI](https://github.com/LingyiChen-AI)، ويذكر ملفه الشخصي مدينة تشنغدو في الصين."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليها",
        "content": "**يوفر HuiYi ملفات تثبيت جاهزة على GitHub، ويربط إليها الموقع الرسمي أيضًا.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS 14.2+",
            "التفاصيل": "ملف DMG لمعالجات Apple Silicon أو Intel من [الإصدار 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "البند": "Windows 10/11",
            "التفاصيل": "برنامج تثبيت أو ملف zip محمول من [الإصدار 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "البند": "Android 8.0+",
            "التفاصيل": "ملف APK بمعمارية arm64 أو x64 من [الإصدار 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi)، ‏Apache-2.0"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نجد صفحة مستقلة؛ ويتضمن [README](https://github.com/LingyiChen-AI/huiyi) جدولًا للبيانات"
          }
        ],
        "note": "عند أول تشغيل تنزّل نموذج كلام محليًا بحجم 260 ميغابايت تقريبًا، أو تختار خدمة تعرّف عن بُعد."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف مأخوذة من README والموقع، ولم تُختبر هنا.**",
        "items": [
          "**تعرّف محلي:** ‏SenseVoice للصينية والإنجليزية واليابانية والكورية والكانتونية، أو Whisper لنحو 99 لغة.",
          "**المتحدثون:** فصل محلي للأصوات ومكتبة بصمات صوتية لمن يتكرر حضورهم.",
          "**الملاحظات:** قوالب وأسئلة عن اجتماعات سابقة وقائمة مهام، بمفتاح API خاص بك أو عبر [Ollama](/ar/power-local-llm/ollama-local-ai-review) محلي.",
          "**الترجمة الفورية:** اضغط مفتاحًا لتتحدث مترجَمًا في مكالمة على الحاسوب؛ يلزم BlackHole على ماك أو VB-CABLE على ويندوز.",
          "**الواجهة:** الإنجليزية والصينية المبسطة والتقليدية واليابانية والكورية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [README](https://github.com/LingyiChen-AI/huiyi)، يبقى الصوت على الجهاز في وضع عدم الاتصال ولا يشغّل المشروع خادمًا خاصًا به.** وحفظ التسجيلات لإعادة الاستماع متوقف افتراضيًا.",
          "يرسل التعرّف عن بُعد وخدمة Soniox الصوت إلى المزوّد الذي تختاره، وقد تفرض Soniox رسومًا. أما المزامنة الاختيارية فتكون إلى تخزينك الخاص عبر WebDAV أو S3، بما في ذلك البصمات الصوتية، مع خيار التشفير AES-256-GCM."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى التوثيق وقراءة أجزاء من الشيفرة. لم يراقب PromptQuorum حركة الشبكة ولم يدقق التطبيق."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "إصدار مجاني MIT وخطة مدفوعة",
            "الفرق الأساسي": "ملخصات محلية، ويعمل على Linux أيضًا"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "المنصات": "macOS, Windows, Linux, iOS",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة، MIT",
            "الفرق الأساسي": "إملاء إضافة إلى ملاحظات الاجتماعات"
          },
          {
            "التطبيق": "[OpenOats](/ar/power-local-llm/openoats-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "مسجّل صغير لماك يكتب ملف Markdown"
          }
        ],
        "note": "اختر حسب المنصة وطريقة العمل. لم تُختبر هذه التطبيقات مقابل بعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى مفتاح API؟",
            "a": "بحسب المطوّر، لا يلزم للتفريغ أو تمييز المتحدثين أو المترجمات المجانية. أما ملاحظات الذكاء الاصطناعي فتحتاج إلى خدمة ذكاء اصطناعي أو Ollama."
          },
          {
            "q": "هل يمكن استيراد تسجيلات موجودة؟",
            "a": "نعم، يصف README استيراد ملفات الصوت والفيديو وروابط الفيديو على الحاسوب."
          },
          {
            "q": "هل توجد نسخة لآيفون أو لينكس؟",
            "a": "لم تتضمن الإصدارات المنشورة ملفات لأي منهما."
          },
          {
            "q": "هل هو منتج مكتمل؟",
            "a": "إصداره دون 1.0 ويتغير كثيرًا، وقد صدرت عدة إصدارات في أواخر ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب HuiYi من يريد نصوص اجتماعات مجانية بأسماء المتحدثين على ماك وويندوز وأندرويد، ومن يراجع أولًا إعدادات الترجمة والملاحظات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع HuiYi](https://huiyi.cturing.cn/en/)، قُرئ في 2 يناير 2027.",
          "[المستودع وملف README](https://github.com/LingyiChen-AI/huiyi)، قُرئا في 2 يناير 2027.",
          "[شيفرة الإعدادات](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs) و[شيفرة المترجمات](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs)، قُرئتا في 2 يناير 2027.",
          "[الإصدار 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16) و[الإصدار 0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review): ملاحظات اجتماعات محلية على الحاسوب.",
          "[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review): الإملاء والاجتماعات.",
          "[مراجعة OpenOats](/ar/power-local-llm/openoats-review): مسجّل اجتماعات لماك.",
          "[مقارنة تطبيقات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared): جدول الفئة.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://huiyi.cturing.cn/en/",
    "nugget": {
      "angle": "speaker labels and cross-meeting voiceprints processed on the device",
      "fact": "HuiYi separates speakers with a local model and can recognize enrolled people again across meetings, storing voice vectors rather than raw audio.",
      "sourceUrl": "https://github.com/LingyiChen-AI/huiyi",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/huiyi-review-hero-ko.webp",
    "title": "HuiYi 리뷰: 내 기기에서 자막과 화자 이름 표시",
    "seoTitle": "HuiYi 리뷰: 내 기기에서 회의 자막과 화자 이름 표시",
    "intro": "HuiYi(会译)는 macOS, Windows, Android용 Apache-2.0 무료 회의 도우미로, 음성을 받아 적고 화자를 내 기기에서 구분합니다. 최신 버전은 2026년 12월 31일 자 [0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)입니다. 이 글은 2027년 1월 2일에 읽은 [공식 사이트](https://huiyi.cturing.cn/en/), [저장소](https://github.com/LingyiChen-AI/huiyi), 소스 코드 일부를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "HuiYi 리뷰: 회의 자막과 화자 이름을 기기에서 처리하는 무료 앱. 회의록은 직접 고른 AI나 Ollama로 작성합니다. 지원 OS와 데이터 흐름.",
    "twitterDescription": "HuiYi는 회의 자막을 만들고 화자 이름을 기기에서 붙이는 무료 앱입니다. Mac, Windows, Android.",
    "audience": "Mac, Windows, Android에서 화자가 표시된 회의록이 필요하고 어떤 기능이 데이터를 밖으로 보내는지 알고 싶은 사람.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "HuiYi 리뷰",
    "targetKeywords": [
      "HuiYi 리뷰",
      "HuiYi 회의 도우미",
      "会译",
      "HuiYi 앱",
      "로컬 회의 받아쓰기",
      "오프라인 화자 구분",
      "HuiYi 개인정보"
    ],
    "current_models_mentioned": [
      "SenseVoice",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Android"
    ],
    "leadAnswerBlock": "**HuiYi는 통화나 대면 대화를 화자 이름이 붙은 실시간 자막으로 바꾸며, 컴퓨터나 Android 휴대전화에서 처리합니다.** **회의록과 번역은 직접 켜거나 연결해야 하는 추가 단계입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "HuiYi는 인터넷 없이도 작동합니까?",
        "answer": "로컬 음성 모델을 내려받은 뒤에는 받아쓰기와 화자 구분이 가능합니다. 번역과 클라우드 AI 서비스에는 연결이 필요합니다.",
        "bullets": [
          "macOS 14.2 이상, Windows 10/11, Android 8.0 이상에서 실행됩니다.",
          "Apache-2.0의 무료 오픈 소스입니다.",
          "봇이 통화에 참여하지 않고 내 기기에서 녹음합니다.",
          "Word, Markdown, HTML, 텍스트, 자막 파일로 내보냅니다."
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
        "label": "HuiYi 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "HuiYi란?",
        "anchor": "what-is-huiyi"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "HuiYi는 기기에서 음성을 수집해 받아 적고 누가 말했는지 표시하는 오픈 소스 회의 도우미입니다."
          },
          {
            "type": "plain-terms",
            "text": "통화와 함께 듣고 자막을 보여 주며, 등록한 목소리를 기억하고, 받아 적은 내용으로 회의록을 만듭니다."
          }
        ],
        "items": [
          "유지 관리: 0.8.16은 2026년 12월 31일에 나왔으므로 방치 경고는 필요하지 않습니다.",
          "음성 모델: SenseVoice 또는 Whisper가 로컬에서 실행됩니다.",
          "설치: Mac, Windows, Android용 설치 파일이 있습니다.",
          "번역: 켜기 전에는 꺼져 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 읽은 사이트, 저장소, 소스 코드, 릴리스 목록을 바탕으로 합니다. 설치나 측정을 하지 않아 정확도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "HuiYi 설치 전에",
        "content": "**중요한 회의에 쓰기 전에 기기 밖으로 나가는 항목을 확인하십시오.**",
        "items": [
          "회의록: [설정 코드](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs)에서 실시간 회의록과 회의 후 자동 회의록이 기본으로 켜져 있어, AI 서비스를 연결하면 받아 적은 내용이 전송됩니다. 0.8.16에는 자동 생성 스위치가 추가되었습니다.",
          "번역: [무료 번역기](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs)는 Google, Bing, Yandex, Tencent, Volcano Engine의 웹 서비스이며, 번역을 켜면 발화 문장이 전송됩니다.",
          "Mac: Apple 공증을 받지 않은 빌드라 첫 실행이 Gatekeeper에 막힐 수 있습니다. 허용 방법은 README에 있습니다.",
          "화면 공유: 별도의 [스티커 메모 창](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)은 기본적으로 화면 공유, 녹화, 스크린샷에 보이지 않으며 버튼으로 바꿀 수 있습니다.",
          "동의: 다른 사람을 녹음하거나 받아 적으려면 동의가 필요할 수 있습니다. 참석자에게 알리고 본인, 회사, 시험에 적용되는 규정을 확인하십시오."
        ],
        "note": "2027년 1월 2일 확인. 일반 정보이며 법률 자문이 아닙니다."
      },
      "overview": {
        "id": "what-is-huiyi",
        "title": "HuiYi란?",
        "content": [
          "**HuiYi는 컴퓨터에서 재생되는 소리와 마이크 소리를 녹음하며 회의에 봇을 보내지 않습니다.** Android에서는 마이크로만 녹음합니다.",
          "게시자는 GitHub 계정 [LingyiChen-AI](https://github.com/LingyiChen-AI)이며 프로필에는 중국 청두가 적혀 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**GitHub에 설치 파일이 있고 공식 사이트에서도 연결됩니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS 14.2 이상",
            "내용": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)의 Apple Silicon용 또는 Intel용 DMG"
          },
          {
            "항목": "Windows 10/11",
            "내용": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)의 설치 프로그램 또는 휴대용 zip"
          },
          {
            "항목": "Android 8.0 이상",
            "내용": "[0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)의 arm64 또는 x64 APK"
          },
          {
            "항목": "웹사이트",
            "내용": "[huiyi.cturing.cn](https://huiyi.cturing.cn/en/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi), Apache-2.0"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "별도 페이지를 찾지 못했습니다. [README](https://github.com/LingyiChen-AI/huiyi)에 데이터 표가 있습니다"
          }
        ],
        "note": "첫 실행 때 약 260MB의 로컬 음성 모델을 내려받거나 원격 인식 서비스를 선택합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 README와 사이트의 설명이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**로컬 인식:** 중국어, 영어, 일본어, 한국어, 광둥어는 SenseVoice, 약 99개 언어는 Whisper. 한국어 회의도 기기 안에서 인식할 수 있습니다.",
          "**화자:** 로컬 화자 분리와 자주 참석하는 사람의 성문 라이브러리.",
          "**회의록:** 템플릿, 지난 회의 질문, 할 일 목록. 본인의 API 키나 로컬 [Ollama](/ko/power-local-llm/ollama-local-ai-review)를 사용합니다.",
          "**통역:** 키를 누른 채 말하면 번역해 데스크톱 통화로 보냅니다. Mac은 BlackHole, Windows는 VB-CABLE이 필요합니다.",
          "**화면 언어:** 영어, 중국어(간체·번체), 일본어, 한국어."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[README](https://github.com/LingyiChen-AI/huiyi)에 따르면 오프라인 모드에서 음성은 기기에 남고 프로젝트가 운영하는 서버는 없습니다.** 다시 듣기용 녹음 저장은 기본적으로 꺼져 있습니다.",
          "원격 인식과 Soniox는 선택한 업체로 음성을 보내며 Soniox는 요금이 발생할 수 있습니다. 선택 사항인 동기화는 성문 벡터를 포함해 본인의 WebDAV나 S3 저장소로 가며 AES-256-GCM 암호화를 켤 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "문서와 코드 일부를 읽은 결과입니다. PromptQuorum은 네트워크 트래픽을 관찰하거나 앱을 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료판 MIT, 유료 요금제",
            "주요 차이": "로컬 요약, Linux도 지원"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "macOS, Windows, Linux, iOS",
            "가격 / 라이선스": "부분 유료, MIT",
            "주요 차이": "받아쓰기와 회의록을 함께"
          },
          {
            "앱": "[OpenOats](/ko/power-local-llm/openoats-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "Markdown 파일로 저장하는 Mac용 소형 녹음기"
          }
        ],
        "note": "운영체제와 작업 방식에 맞춰 고르십시오. 앱끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "API 키가 필요합니까?",
            "a": "개발자에 따르면 받아쓰기, 화자 구분, 무료 번역에는 필요 없습니다. AI 회의록에는 AI 서비스나 Ollama가 필요합니다."
          },
          {
            "q": "기존 녹음을 가져올 수 있습니까?",
            "a": "네. README는 데스크톱에서 음성·영상 파일과 영상 링크를 가져오는 방법을 설명합니다."
          },
          {
            "q": "iPhone이나 Linux 버전이 있습니까?",
            "a": "게시된 릴리스에는 두 운영체제용 파일이 없었습니다."
          },
          {
            "q": "완성된 제품입니까?",
            "a": "버전이 1.0 미만이며 2026년 12월 말에도 여러 번 나올 만큼 자주 바뀝니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "HuiYi는 Mac, Windows, Android에서 화자 이름이 붙은 회의록을 무료로 원하고 번역과 회의록 설정을 먼저 확인할 사람에게 맞습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[HuiYi 웹사이트](https://huiyi.cturing.cn/en/), 2027년 1월 2일 확인.",
          "[저장소와 README](https://github.com/LingyiChen-AI/huiyi), 2027년 1월 2일 확인.",
          "[설정 코드](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/Settings.cs)와 [번역기 코드](https://github.com/LingyiChen-AI/huiyi/blob/main/src/HuiYi.Core/MachineTranslators.cs), 2027년 1월 2일 확인.",
          "[릴리스 0.8.16](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16)과 [릴리스 0.6.27](https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.6.27)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review): 데스크톱 로컬 회의록.",
          "[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review): 받아쓰기와 회의.",
          "[OpenOats 리뷰](/ko/power-local-llm/openoats-review): Mac 회의 녹음기.",
          "[로컬 음성·오디오 앱 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
