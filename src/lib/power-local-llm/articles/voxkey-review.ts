// VoxKey Review: free push-to-talk dictation for Apple Silicon Macs (developer: rodrigouroz)
// Slug: voxkey-review
// Sources (all read 2026-12-25, no hands-on testing): voxkey.rodrigouroz.com, github.com/rodrigouroz/VoxKey (README, SECURITY.md,
// THIRD_PARTY_NOTICES.md, licenses/grammar/TERMS.md, docs/release/0.7.1.md, docs/improve-transcription.md, model comparison), GitHub API
// (release v0.7.1 2026-09-22; newest commit on main 2026-10-08, a release build-script fix). No prices: the app is free. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://voxkey.rodrigouroz.com",
    "nugget": {
      "angle": "the grammar model is noncommercial only",
      "fact": "The optional Improve transcription feature downloads a GECToR grammar model whose author allows noncommercial purposes only; the MIT licence of VoxKey does not cover it.",
      "sourceUrl": "https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md",
      "readDate": "2026-12-25"
    },
    "title": "VoxKey Review: The Grammar Model Is Noncommercial Only",
    "seoTitle": "VoxKey Review: The Grammar Model Is Noncommercial Only",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com) is a free, open-source dictation app for Mac: you hold a key, speak, and the text is inserted where you were typing. This review rests on the project website and repository, read on 25 December 2026; PromptQuorum has not installed or tested VoxKey.",
    "metaDescription": "VoxKey is free, MIT-licensed local AI dictation for Mac. Its optional grammar model is noncommercial only, and the app needs Apple Silicon and macOS 26.",
    "twitterDescription": "VoxKey review: free Mac dictation that runs locally. What the optional cleanup models allow, what the app needs and which limits the release notes name.",
    "audience": "Mac users who want to dictate into any text field without sending audio to a cloud service and need to know the requirements, licence limits and open issues first.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "VoxKey review",
    "targetKeywords": [
      "voxkey review",
      "voxkey mac dictation",
      "voxkey offline dictation",
      "local ai dictation mac",
      "whisperkit dictation app",
      "free push to talk dictation mac"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKey is a free, MIT-licensed push-to-talk dictation app for Apple Silicon Macs running macOS 26 or later.** **Its optional English cleanup downloads a grammar model that is offered for noncommercial use only, so check those terms before you switch it on for paid work.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does VoxKey work offline?",
        "answer": "According to the project, yes: speech recognition runs on the Mac. The internet is needed to download models and to check for updates.",
        "bullets": [
          "Speech models range from 594 MB to 1.62 GB in the maintainer’s test notes.",
          "A live text preview appears while you speak; only the final text is inserted.",
          "English is the default; multilingual Whisper Turbo models add Spanish and other languages."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is VoxKey?",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
            "text": "VoxKey is a menu-bar app that turns speech into text on your Mac and types it into the field you are using."
          },
          {
            "type": "plain-terms",
            "text": "Hold the Globe/Fn key, talk, let go, and your words appear in the text box, without a cloud transcription service."
          }
        ],
        "items": [
          "Version: 0.7.1, released on 22 September 2026. The latest commit on the main branch, a release build-script fix, dates from 8 October 2026, so no stale-project warning applies.",
          "Engine: WhisperKit, running inside the app; no separate server is needed.",
          "Install: a DMG that the README describes as Developer ID signed and notarized by Apple.",
          "Code: public on [GitHub](https://github.com/rodrigouroz/VoxKey); the project calls itself pre-1.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked VoxKey. Accuracy, speed and editor compatibility are not assessed here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Read the licence of the optional models and the limits in the release notes before relying on VoxKey.**",
        "items": [
          "What the licence line does not cover: \"Improve transcription\" is off by default, English only and downloads up to 2.03 GB. Its GECToR grammar model is restricted by its author to [noncommercial purposes](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md); VoxKey’s MIT licence does not apply to it.",
          "Known problems: the [0.7.1 release notes](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md) say an intermittent Right Command activation failure is unresolved, and that a fresh-user installation, microphone compatibility, VoiceOver and the in-app update were not re-checked.",
          "Be careful: the app asks for Microphone and Accessibility access. The [security policy](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md) says speech-model downloads are not yet pinned by an authenticated manifest.",
          "Alternatives: [FluidVoice](/power-local-llm/fluidvoice-review), [open-wispr](/power-local-llm/open-wispr-review) or [Yap](/power-local-llm/yap-dictation-review).",
          "What this page adds: the model licence, the open issues and a comparison with three other Mac dictation apps in one place."
        ],
        "note": "Read on 25 December 2026 from the project’s own documents."
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "What Is VoxKey?",
        "content": [
          "**VoxKey is a native Mac menu-bar app that records while you hold a trigger key and inserts the transcribed text into the focused field.** The default trigger is Globe/Fn; Right Option, Right Command and Right Control can be chosen instead, and a toggle mode starts and stops with one press each.",
          "Per the README, a dictation can last up to ten minutes, you can add recognition hints as a vocabulary, and if delivery cannot be confirmed a feature called Safety Net keeps the text so you can recover it. Escape cancels."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**VoxKey is downloaded as a DMG from GitHub Releases and costs nothing.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac",
            "How to get it": "[VoxKey 0.7.1 DMG](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          },
          {
            "Option": "Website",
            "How to get it": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub, MIT](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "Option": "All releases",
            "How to get it": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "Open the DMG, drag VoxKey into Applications, grant the two permissions and download a speech model during setup."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The README says audio and transcripts stay on your Mac, and that VoxKey saves no recordings and no dictation history.** Preferences, vocabulary and downloaded models are stored locally. Update checks contact GitHub and include app and Sparkle version information.",
          "After text is delivered or copied, the destination app and the clipboard decide what happens to it. The project website, unlike the app as described, measures visits and clicks with PostHog."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s statements. PromptQuorum has not inspected the code or the network traffic, and found no separate privacy-policy page."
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
            "App": "[FluidVoice](/power-local-llm/fluidvoice-review)",
            "Platforms": "Mac",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Optional local text cleanup; cloud providers optional"
          },
          {
            "App": "[open-wispr](/power-local-llm/open-wispr-review)",
            "Platforms": "Mac",
            "Price / license": "Free / MIT",
            "Key difference": "Installed with Homebrew, uses whisper.cpp"
          },
          {
            "App": "[Yap](/power-local-llm/yap-dictation-review)",
            "Platforms": "Mac (macOS 26)",
            "Price / license": "Free / MIT",
            "Key difference": "Uses Apple’s on-device speech models"
          }
        ],
        "note": "Check each app’s own page for current requirements; none of them was tested against VoxKey."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which speech model should I download?",
            "a": "The maintainer’s [test notes](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md) list Distil-v3 for English only (594 MB or 1.51 GB) and Whisper Turbo for several languages (627 MB or 1.62 GB). Their test used a small set of synthetic voices."
          },
          {
            "q": "Does the cleanup feature work in Spanish?",
            "a": "No. Per the README it requires English as the dictation language and pauses for Spanish, other languages and automatic detection, while plain transcription keeps working."
          },
          {
            "q": "Is there a Windows, iPhone or Intel Mac version?",
            "a": "The sources list only Apple Silicon Macs with macOS 26 or later; no other build is offered."
          },
          {
            "q": "Can I build VoxKey myself?",
            "a": "Yes. The README lists Xcode 26 with Swift 6.2 or newer and a preview build that does not need the maintainer’s signing certificate."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VoxKey suits Apple Silicon users on macOS 26 who want a small, free, open-source dictation app and are content with a young project: the release notes state openly what has not been checked. Choose another tool if you need an older macOS, Windows, or grammar cleanup in a language other than English."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[VoxKey website](https://voxkey.rodrigouroz.com): features, requirements and website analytics, read 25 December 2026.",
          "[VoxKey repository](https://github.com/rodrigouroz/VoxKey): README, licence and third-party notices, read 25 December 2026.",
          "[Release notes 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md): changes and validation limits.",
          "[Grammar model terms](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md): noncommercial restriction.",
          "[Security policy](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md): model download integrity."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FluidVoice Review](/power-local-llm/fluidvoice-review): Mac dictation with optional local cleanup.",
          "[open-wispr Review](/power-local-llm/open-wispr-review): push-to-talk dictation with whisper.cpp.",
          "[Yap Review](/power-local-llm/yap-dictation-review): dictation on Apple’s speech framework.",
          "[Local AI Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "VoxKey Review: The Grammar Model Is Noncommercial Only",
      "description": "VoxKey is free, MIT-licensed local AI dictation for Mac. Its optional grammar model is noncommercial only, and the app needs Apple Silicon and macOS 26.",
      "url": "https://www.promptquorum.com/power-local-llm/voxkey-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac users evaluating local AI dictation"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "VoxKey"
        },
        {
          "@type": "Thing",
          "name": "Local AI dictation"
        },
        {
          "@type": "Thing",
          "name": "macOS"
        },
        {
          "@type": "Thing",
          "name": "Whisper"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/voxkey-review"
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
          "name": "VoxKey Review",
          "item": "https://www.promptquorum.com/power-local-llm/voxkey-review"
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
    "title": "VoxKey Test: Grammatikmodell nur nicht-kommerziell",
    "seoTitle": "VoxKey Test: Grammatikmodell nur nicht-kommerziell",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com) ist eine kostenlose, quelloffene Diktier-App für den Mac: Sie halten eine Taste, sprechen, und der Text erscheint dort, wo Sie gerade schreiben. Grundlage dieses Beitrags sind Website und Repository des Projekts, gelesen am 25. Dezember 2026; PromptQuorum hat VoxKey weder installiert noch getestet.",
    "metaDescription": "VoxKey ist kostenlose lokale KI zum Diktieren auf dem Mac (MIT). Sein Grammatikmodell ist nur nicht-kommerziell nutzbar; nötig: Apple Silicon, macOS 26.",
    "twitterDescription": "VoxKey im Überblick: kostenloses, lokales Diktieren am Mac. Was die optionalen Modelle erlauben, was die App braucht und welche Grenzen bekannt sind.",
    "audience": "Mac-Nutzer, die ohne Cloud-Dienst in jedes Textfeld diktieren möchten und zuvor Anforderungen, Lizenzgrenzen und offene Punkte kennen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "voxkey test",
    "targetKeywords": [
      "voxkey test",
      "voxkey diktieren mac",
      "voxkey offline diktat",
      "lokale ki diktieren mac",
      "whisperkit diktier app",
      "kostenloses diktierprogramm mac"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKey ist eine kostenlose Push-to-talk-Diktier-App unter MIT-Lizenz für Macs mit Apple Silicon ab macOS 26.** **Die optionale Textverbesserung für Englisch lädt ein Grammatikmodell, das nur zur nicht-kommerziellen Nutzung angeboten wird. Prüfen Sie die Bedingungen, bevor Sie sie beruflich einschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert VoxKey offline?",
        "answer": "Laut Projekt ja: Die Spracherkennung läuft auf dem Mac. Eine Internetverbindung ist für Modell-Downloads und die Suche nach Updates nötig.",
        "bullets": [
          "Die Sprachmodelle sind laut Testnotizen des Entwicklers 594 MB bis 1,62 GB groß.",
          "Während des Sprechens erscheint eine Textvorschau; eingefügt wird nur der endgültige Text.",
          "Voreingestellt ist Englisch; mehrsprachige Whisper-Turbo-Modelle ergänzen Spanisch und weitere Sprachen."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist VoxKey?",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "VoxKey ist eine Menüleisten-App, die Sprache auf Ihrem Mac in Text umwandelt und in das aktive Feld schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Globe/Fn-Taste halten, sprechen, loslassen: Ihre Worte stehen im Textfeld, ohne Transkriptionsdienst in der Cloud."
          }
        ],
        "items": [
          "Version: 0.7.1, veröffentlicht am 22. September 2026. Der letzte Commit im Hauptzweig, eine Korrektur am Build-Skript, stammt vom 8. Oktober 2026; eine Warnung wegen Inaktivität entfällt daher.",
          "Engine: WhisperKit, direkt in der App; ein separater Server ist nicht nötig.",
          "Installation: ein DMG, das laut README mit Developer ID signiert und von Apple notarisiert ist.",
          "Code: öffentlich auf [GitHub](https://github.com/rodrigouroz/VoxKey); das Projekt bezeichnet sich als Version vor 1.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat VoxKey nicht installiert, ausgeführt oder gemessen. Genauigkeit, Tempo und Editor-Kompatibilität werden hier nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Lesen Sie vor dem Einsatz die Lizenz der optionalen Modelle und die Einschränkungen in den Versionshinweisen.**",
        "items": [
          "Was die Lizenzangabe nicht abdeckt: „Improve transcription“ ist standardmäßig aus, nur für Englisch und lädt bis zu 2,03 GB. Das GECToR-Grammatikmodell darf laut seinem Autor nur [nicht-kommerziell](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md) genutzt werden; die MIT-Lizenz von VoxKey gilt dafür nicht.",
          "Bekannte Probleme: Laut [Versionshinweisen zu 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md) ist ein gelegentliches Versagen der Aktivierung mit der rechten Command-Taste ungelöst; Neuinstallation, Mikrofon-Kompatibilität, VoiceOver und das In-App-Update wurden nicht erneut geprüft.",
          "Vorsicht: Die App verlangt Zugriff auf Mikrofon und Bedienungshilfen. Laut [Sicherheitsrichtlinie](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md) sind die Downloads der Sprachmodelle noch nicht durch ein authentifiziertes Manifest festgeschrieben.",
          "Alternativen: [FluidVoice](/de/power-local-llm/fluidvoice-review), [open-wispr](/de/power-local-llm/open-wispr-review) oder [Yap](/de/power-local-llm/yap-dictation-review).",
          "Was diese Seite ergänzt: Modelllizenz, offene Punkte und ein Vergleich mit drei anderen Diktier-Apps für den Mac an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026 in den Unterlagen des Projekts."
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "Was ist VoxKey?",
        "content": [
          "**VoxKey ist eine native Mac-App in der Menüleiste, die aufnimmt, solange Sie eine Auslösetaste halten, und den erkannten Text in das aktive Feld einfügt.** Voreingestellt ist Globe/Fn; wählbar sind auch rechte Option-, Command- oder Control-Taste sowie ein Umschaltmodus mit je einem Tastendruck für Start und Ende.",
          "Laut README kann ein Diktat bis zu zehn Minuten dauern, Sie können ein Vokabular als Erkennungshilfe hinterlegen, und wenn die Übergabe nicht bestätigt werden kann, hält die Funktion Safety Net den Text zur Wiederherstellung bereit. Escape bricht ab."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**VoxKey laden Sie als DMG von GitHub Releases; die App kostet nichts.**"
        ],
        "columns": [
          "Angebot",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Angebot": "Mac",
            "So erhalten Sie es": "[VoxKey 0.7.1 DMG](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "Angebot": "Preis",
            "So erhalten Sie es": "Kostenlos"
          },
          {
            "Angebot": "Website",
            "So erhalten Sie es": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "Angebot": "Quellcode",
            "So erhalten Sie es": "[GitHub, MIT](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "Angebot": "Alle Versionen",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "DMG öffnen, VoxKey in den Ordner Programme ziehen, die beiden Berechtigungen erteilen und bei der Einrichtung ein Sprachmodell laden."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut README bleiben Audio und Transkripte auf Ihrem Mac; VoxKey speichert weder Aufnahmen noch einen Diktatverlauf.** Einstellungen, Vokabular und geladene Modelle liegen lokal. Die Update-Prüfung kontaktiert GitHub und übermittelt Versionsangaben der App und von Sparkle.",
          "Nach dem Einfügen oder Kopieren bestimmen Ziel-App und Zwischenablage, was mit dem Text geschieht. Die Projekt-Website misst, anders als die beschriebene App, Besuche und Klicks mit PostHog."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Projekts. PromptQuorum hat weder Code noch Netzwerkverkehr geprüft und keine eigene Datenschutzseite gefunden."
          }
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
            "App": "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Optionale lokale Textglättung; Cloud wahlweise"
          },
          {
            "App": "[open-wispr](/de/power-local-llm/open-wispr-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Installation per Homebrew, nutzt whisper.cpp"
          },
          {
            "App": "[Yap](/de/power-local-llm/yap-dictation-review)",
            "Plattformen": "Mac (macOS 26)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Nutzt Apples Sprachmodelle auf dem Gerät"
          }
        ],
        "note": "Aktuelle Anforderungen stehen auf den Seiten der Apps; keine wurde gegen VoxKey getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welches Sprachmodell sollte ich laden?",
            "a": "Die [Testnotizen](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md) des Entwicklers nennen Distil-v3 nur für Englisch (594 MB oder 1,51 GB) und Whisper Turbo für mehrere Sprachen (627 MB oder 1,62 GB). Getestet wurde mit wenigen synthetischen Stimmen."
          },
          {
            "q": "Funktioniert die Textverbesserung auf Deutsch?",
            "a": "Nein. Laut README setzt sie Englisch als Diktiersprache voraus und pausiert bei anderen Sprachen und bei automatischer Erkennung; die reine Transkription läuft weiter."
          },
          {
            "q": "Gibt es VoxKey für Windows, iPhone oder Intel-Macs?",
            "a": "Die Quellen nennen nur Macs mit Apple Silicon ab macOS 26; eine andere Version wird nicht angeboten."
          },
          {
            "q": "Kann ich VoxKey selbst bauen?",
            "a": "Ja. Das README nennt Xcode 26 mit Swift 6.2 oder neuer und einen Vorschau-Build, der ohne das Signaturzertifikat des Entwicklers auskommt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "VoxKey passt zu Nutzern mit Apple Silicon und macOS 26, die eine schlanke, kostenlose und quelloffene Diktier-App suchen und mit einem jungen Projekt leben können: Die Versionshinweise benennen offen, was nicht geprüft wurde. Wer ein älteres macOS, Windows oder eine Textglättung für Deutsch braucht, sollte ein anderes Werkzeug wählen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[VoxKey-Website](https://voxkey.rodrigouroz.com): Funktionen, Anforderungen und Website-Analyse, gelesen am 25. Dezember 2026.",
          "[VoxKey-Repository](https://github.com/rodrigouroz/VoxKey): README, Lizenz und Drittanbieter-Hinweise, gelesen am 25. Dezember 2026.",
          "[Versionshinweise 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md): Änderungen und Grenzen der Prüfung.",
          "[Bedingungen des Grammatikmodells](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md): Beschränkung auf nicht-kommerzielle Nutzung.",
          "[Sicherheitsrichtlinie](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md): Integrität der Modell-Downloads."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[FluidVoice Test](/de/power-local-llm/fluidvoice-review): Diktieren am Mac mit optionaler lokaler Textglättung.",
          "[open-wispr Test](/de/power-local-llm/open-wispr-review): Push-to-talk-Diktat mit whisper.cpp.",
          "[Yap Test](/de/power-local-llm/yap-dictation-review): Diktieren mit Apples Speech-Framework.",
          "[Verzeichnis für lokale KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "VoxKey : le modèle de grammaire est non commercial",
    "seoTitle": "VoxKey : le modèle de grammaire est non commercial",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com) est une application de dictée gratuite et open source pour Mac : vous maintenez une touche, parlez, et le texte s’insère là où vous écriviez. Cet article repose sur le site et le dépôt du projet, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé VoxKey.",
    "metaDescription": "VoxKey : dictée par IA locale, gratuite et sous licence MIT. Son modèle de grammaire optionnel est réservé au non commercial ; Apple Silicon, macOS 26.",
    "twitterDescription": "VoxKey : dictée gratuite et locale sur Mac. Ce que permettent les modèles optionnels, les prérequis et les limites signalées par le projet.",
    "audience": "Utilisateurs de Mac qui veulent dicter dans n’importe quel champ sans service cloud et connaître d’abord les prérequis, les limites de licence et les problèmes ouverts.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "voxkey avis",
    "targetKeywords": [
      "voxkey avis",
      "voxkey dictée mac",
      "voxkey dictée hors ligne",
      "ia locale dictée mac",
      "application dictée whisperkit",
      "dictée gratuite mac"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKey est une application de dictée « push-to-talk » gratuite, sous licence MIT, pour les Mac Apple Silicon sous macOS 26 ou plus récent.** **Sa correction optionnelle de l’anglais télécharge un modèle de grammaire proposé pour un usage non commercial uniquement : lisez ces conditions avant de l’activer pour un travail rémunéré.**",
    "quickAnswerTop": {
      "fr": {
        "question": "VoxKey fonctionne-t-il hors ligne ?",
        "answer": "Selon le projet, oui : la reconnaissance vocale s’exécute sur le Mac. Internet sert à télécharger les modèles et à chercher les mises à jour.",
        "bullets": [
          "D’après les notes de test du développeur, les modèles vocaux pèsent de 594 MB à 1.62 GB.",
          "Un aperçu du texte s’affiche pendant que vous parlez ; seul le texte final est inséré.",
          "L’anglais est la langue par défaut ; les modèles multilingues Whisper Turbo ajoutent l’espagnol et d’autres langues."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que VoxKey ?",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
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
            "text": "VoxKey est une application de la barre des menus qui transforme la parole en texte sur votre Mac et l’écrit dans le champ actif."
          },
          {
            "type": "plain-terms",
            "text": "Maintenez la touche Globe/Fn, parlez, relâchez : vos mots apparaissent dans le champ, sans service de transcription dans le cloud."
          }
        ],
        "items": [
          "Version : 0.7.1, publiée le 22 septembre 2026. Le dernier commit de la branche principale, un correctif du script de build, date du 8 octobre 2026 : aucun avertissement d’inactivité ne s’applique.",
          "Moteur : WhisperKit, intégré à l’application ; aucun serveur séparé n’est nécessaire.",
          "Installation : un DMG que le README décrit comme signé avec un Developer ID et notarisé par Apple.",
          "Code : public sur [GitHub](https://github.com/rodrigouroz/VoxKey) ; le projet se présente comme une version antérieure à la 1.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas installé, exécuté ni mesuré VoxKey. La précision, la vitesse et la compatibilité avec les éditeurs ne sont pas évaluées ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "content": "**Lisez la licence des modèles optionnels et les limites des notes de version avant de compter sur VoxKey.**",
        "items": [
          "Ce que la mention de licence ne couvre pas : « Improve transcription » est désactivé par défaut, limité à l’anglais et télécharge jusqu’à 2.03 GB. Son modèle de grammaire GECToR est réservé par son auteur à des [usages non commerciaux](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md) ; la licence MIT de VoxKey ne s’y applique pas.",
          "Problèmes connus : les [notes de la version 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md) indiquent qu’un échec intermittent d’activation avec la touche Commande droite n’est pas résolu, et qu’une installation neuve, la compatibilité des micros, VoiceOver et la mise à jour intégrée n’ont pas été revérifiés.",
          "Prudence : l’application demande l’accès au micro et à l’accessibilité. La [politique de sécurité](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md) précise que les téléchargements des modèles vocaux ne sont pas encore figés par un manifeste authentifié.",
          "Alternatives : [FluidVoice](/fr/power-local-llm/fluidvoice-review), [open-wispr](/fr/power-local-llm/open-wispr-review) ou [Yap](/fr/power-local-llm/yap-dictation-review).",
          "Ce que cette page ajoute : la licence des modèles, les points ouverts et une comparaison avec trois autres applications de dictée pour Mac."
        ],
        "note": "Consulté le 25 décembre 2026 dans les documents du projet."
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "Qu’est-ce que VoxKey ?",
        "content": [
          "**VoxKey est une application native de la barre des menus qui enregistre tant que vous maintenez une touche et insère le texte transcrit dans le champ actif.** La touche par défaut est Globe/Fn ; on peut choisir Option droite, Commande droite ou Contrôle droite, ou un mode bascule avec une pression pour démarrer et une pour arrêter.",
          "Selon le README, une dictée peut durer jusqu’à dix minutes, vous pouvez ajouter un vocabulaire comme aide à la reconnaissance et, si l’insertion ne peut pas être confirmée, la fonction Safety Net conserve le texte pour le récupérer. Échap annule."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**VoxKey se télécharge en DMG depuis GitHub Releases et ne coûte rien.**"
        ],
        "columns": [
          "Élément",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Comment l’obtenir": "[DMG VoxKey 0.7.1](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "Élément": "Prix",
            "Comment l’obtenir": "Gratuit"
          },
          {
            "Élément": "Site web",
            "Comment l’obtenir": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "Élément": "Code source",
            "Comment l’obtenir": "[GitHub, MIT](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "Élément": "Toutes les versions",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "Ouvrez le DMG, glissez VoxKey dans Applications, accordez les deux autorisations et téléchargez un modèle vocal pendant la configuration."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le README indique que l’audio et les transcriptions restent sur votre Mac, et que VoxKey ne conserve ni enregistrements ni historique de dictée.** Préférences, vocabulaire et modèles sont stockés localement. La recherche de mise à jour contacte GitHub avec les numéros de version de l’application et de Sparkle.",
          "Une fois le texte inséré ou copié, l’application de destination et le presse-papiers décident de son sort. Le site du projet, contrairement à l’application telle qu’elle est décrite, mesure visites et clics avec PostHog."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a inspecté ni le code ni le trafic réseau et n’a trouvé aucune page de confidentialité distincte."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Correction locale en option ; cloud facultatif"
          },
          {
            "Application": "[open-wispr](/fr/power-local-llm/open-wispr-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Installation via Homebrew, utilise whisper.cpp"
          },
          {
            "Application": "[Yap](/fr/power-local-llm/yap-dictation-review)",
            "Plateformes": "Mac (macOS 26)",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Utilise les modèles vocaux d’Apple sur l’appareil"
          }
        ],
        "note": "Vérifiez les prérequis actuels sur la page de chaque application ; aucune n’a été comparée à VoxKey par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel modèle vocal télécharger ?",
            "a": "Les [notes de test](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md) du développeur citent Distil-v3 pour l’anglais seul (594 MB ou 1.51 GB) et Whisper Turbo pour plusieurs langues (627 MB ou 1.62 GB). Le test portait sur quelques voix de synthèse."
          },
          {
            "q": "La correction fonctionne-t-elle en français ?",
            "a": "Non. Selon le README, elle exige l’anglais comme langue de dictée et se met en pause pour les autres langues et la détection automatique ; la transcription simple continue."
          },
          {
            "q": "Existe-t-il une version Windows, iPhone ou Mac Intel ?",
            "a": "Les sources ne mentionnent que les Mac Apple Silicon sous macOS 26 ou plus récent ; aucune autre version n’est proposée."
          },
          {
            "q": "Puis-je compiler VoxKey moi-même ?",
            "a": "Oui. Le README cite Xcode 26 avec Swift 6.2 ou plus récent et une version d’aperçu qui ne nécessite pas le certificat du développeur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "VoxKey convient aux utilisateurs d’Apple Silicon sous macOS 26 qui veulent une application de dictée légère, gratuite et open source, et acceptent un projet jeune : ses notes de version disent ouvertement ce qui n’a pas été vérifié. Choisissez un autre outil pour un macOS plus ancien, Windows ou une correction en français."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de VoxKey](https://voxkey.rodrigouroz.com) : fonctions, prérequis et mesure d’audience du site, consulté le 25 décembre 2026.",
          "[Dépôt VoxKey](https://github.com/rodrigouroz/VoxKey) : README, licence et mentions des tiers, consulté le 25 décembre 2026.",
          "[Notes de version 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md) : changements et limites de la validation.",
          "[Conditions du modèle de grammaire](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md) : restriction non commerciale.",
          "[Politique de sécurité](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md) : intégrité des téléchargements de modèles."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis FluidVoice](/fr/power-local-llm/fluidvoice-review) : dictée sur Mac avec correction locale en option.",
          "[Avis open-wispr](/fr/power-local-llm/open-wispr-review) : dictée « push-to-talk » avec whisper.cpp.",
          "[Avis Yap](/fr/power-local-llm/yap-dictation-review) : dictée avec le framework vocal d’Apple.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "title": "VoxKey: el modelo de gramática es solo no comercial",
    "seoTitle": "VoxKey: el modelo de gramática es solo no comercial",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com) es una app de dictado gratuita y de código abierto para Mac: mantienes una tecla, hablas y el texto aparece donde estabas escribiendo. Esta reseña se basa en la web y el repositorio del proyecto, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado VoxKey.",
    "metaDescription": "VoxKey es dictado con IA local, gratis y con licencia MIT. Su modelo de gramática opcional es solo para uso no comercial; Apple Silicon y macOS 26.",
    "twitterDescription": "VoxKey: dictado gratuito y local para Mac. Qué permiten los modelos opcionales, qué requisitos tiene y qué límites reconoce el proyecto.",
    "audience": "Usuarios de Mac que quieren dictar en cualquier campo de texto sin un servicio en la nube y conocer antes los requisitos, los límites de licencia y los problemas abiertos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "voxkey reseña",
    "targetKeywords": [
      "voxkey reseña",
      "voxkey dictado mac",
      "voxkey dictado sin conexión",
      "ia local dictado mac",
      "app de dictado whisperkit",
      "dictado gratis mac"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKey es una app de dictado «push-to-talk» gratuita, con licencia MIT, para Mac con Apple Silicon y macOS 26 o posterior.** **Su mejora opcional del inglés descarga un modelo de gramática que se ofrece solo para uso no comercial, así que revisa esas condiciones antes de activarla en un trabajo remunerado.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿VoxKey funciona sin conexión?",
        "answer": "Según el proyecto, sí: el reconocimiento de voz se ejecuta en el Mac. Internet hace falta para descargar modelos y buscar actualizaciones.",
        "bullets": [
          "Los modelos de voz ocupan de 594 MB a 1.62 GB según las notas de prueba del desarrollador.",
          "Mientras hablas aparece una vista previa; solo se inserta el texto final.",
          "El inglés es el idioma predeterminado; los modelos multilingües Whisper Turbo añaden español y otros idiomas."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es VoxKey?",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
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
            "text": "VoxKey es una app de la barra de menús que convierte la voz en texto en tu Mac y lo escribe en el campo que estás usando."
          },
          {
            "type": "plain-terms",
            "text": "Mantén la tecla Globe/Fn, habla y suelta: tus palabras aparecen en el cuadro de texto, sin un servicio de transcripción en la nube."
          }
        ],
        "items": [
          "Versión: 0.7.1, publicada el 22 de septiembre de 2026. El último commit de la rama principal, una corrección del script de compilación, es del 8 de octubre de 2026, así que no corresponde aviso de inactividad.",
          "Motor: WhisperKit, dentro de la app; no necesita un servidor aparte.",
          "Instalación: un DMG que el README describe como firmado con Developer ID y notarizado por Apple.",
          "Código: público en [GitHub](https://github.com/rodrigouroz/VoxKey); el proyecto se define como anterior a la versión 1.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido VoxKey. Aquí no se evalúan la precisión, la velocidad ni la compatibilidad con editores."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Lee la licencia de los modelos opcionales y los límites de las notas de versión antes de depender de VoxKey.**",
        "items": [
          "Lo que la mención de licencia no cubre: «Improve transcription» viene desactivado, solo funciona en inglés y descarga hasta 2.03 GB. Su modelo de gramática GECToR está limitado por su autor a [fines no comerciales](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md); la licencia MIT de VoxKey no se le aplica.",
          "Problemas conocidos: las [notas de la versión 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md) dicen que un fallo intermitente de activación con la tecla Comando derecha sigue sin resolver, y que no se volvieron a comprobar la instalación desde cero, la compatibilidad de micrófonos, VoiceOver ni la actualización integrada.",
          "Precaución: la app pide acceso al micrófono y a Accesibilidad. La [política de seguridad](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md) indica que las descargas de modelos de voz aún no están fijadas por un manifiesto autenticado.",
          "Alternativas: [FluidVoice](/es/power-local-llm/fluidvoice-review), [open-wispr](/es/power-local-llm/open-wispr-review) o [Yap](/es/power-local-llm/yap-dictation-review).",
          "Lo que añade esta página: la licencia de los modelos, los puntos abiertos y una comparación con otras tres apps de dictado para Mac."
        ],
        "note": "Consultado el 25 de diciembre de 2026 en los documentos del proyecto."
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "¿Qué es VoxKey?",
        "content": [
          "**VoxKey es una app nativa de la barra de menús que graba mientras mantienes una tecla e inserta el texto transcrito en el campo activo.** La tecla predeterminada es Globe/Fn; también puedes elegir Opción, Comando o Control del lado derecho, o un modo de alternancia con una pulsación para empezar y otra para terminar.",
          "Según el README, un dictado puede durar hasta diez minutos, puedes añadir vocabulario como ayuda para el reconocimiento y, si no se puede confirmar la entrega, la función Safety Net guarda el texto para recuperarlo. Escape cancela."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**VoxKey se descarga como DMG desde GitHub Releases y no cuesta nada.**"
        ],
        "columns": [
          "Elemento",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Elemento": "Mac",
            "Cómo conseguirlo": "[DMG de VoxKey 0.7.1](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "Elemento": "Precio",
            "Cómo conseguirlo": "Gratis"
          },
          {
            "Elemento": "Sitio web",
            "Cómo conseguirlo": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "Elemento": "Código fuente",
            "Cómo conseguirlo": "[GitHub, MIT](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "Elemento": "Todas las versiones",
            "Cómo conseguirlo": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "Abre el DMG, arrastra VoxKey a Aplicaciones, concede los dos permisos y descarga un modelo de voz durante la configuración."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El README afirma que el audio y las transcripciones se quedan en tu Mac y que VoxKey no guarda grabaciones ni historial de dictado.** Las preferencias, el vocabulario y los modelos se almacenan localmente. La búsqueda de actualizaciones contacta con GitHub e incluye las versiones de la app y de Sparkle.",
          "Una vez entregado o copiado el texto, la app de destino y el portapapeles deciden qué pasa con él. La web del proyecto, a diferencia de la app según se describe, mide visitas y clics con PostHog."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el código ni el tráfico de red, y no encontró una página de privacidad aparte."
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
            "App": "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Mejora local opcional; nube opcional"
          },
          {
            "App": "[open-wispr](/es/power-local-llm/open-wispr-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Se instala con Homebrew y usa whisper.cpp"
          },
          {
            "App": "[Yap](/es/power-local-llm/yap-dictation-review)",
            "Plataformas": "Mac (macOS 26)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Usa los modelos de voz de Apple en el equipo"
          }
        ],
        "note": "Consulta los requisitos actuales en la página de cada app; ninguna se ha probado frente a VoxKey."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué modelo de voz descargo?",
            "a": "Las [notas de prueba](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md) del desarrollador citan Distil-v3 solo para inglés (594 MB o 1.51 GB) y Whisper Turbo para varios idiomas (627 MB o 1.62 GB). La prueba usó unas pocas voces sintéticas."
          },
          {
            "q": "¿La mejora del texto funciona en español?",
            "a": "No. Según el README requiere inglés como idioma de dictado y se pausa con español, otros idiomas y la detección automática; la transcripción normal sigue funcionando."
          },
          {
            "q": "¿Hay versión para Windows, iPhone o Mac con Intel?",
            "a": "Las fuentes solo mencionan Mac con Apple Silicon y macOS 26 o posterior; no se ofrece otra versión."
          },
          {
            "q": "¿Puedo compilar VoxKey por mi cuenta?",
            "a": "Sí. El README indica Xcode 26 con Swift 6.2 o posterior y una compilación de vista previa que no necesita el certificado del desarrollador."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "VoxKey encaja con quienes usan Apple Silicon y macOS 26, quieren una app de dictado ligera, gratuita y de código abierto y aceptan un proyecto joven: sus notas de versión dicen abiertamente qué no se ha comprobado. Elige otra herramienta si necesitas un macOS anterior, Windows o mejora de gramática en español."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de VoxKey](https://voxkey.rodrigouroz.com): funciones, requisitos y analítica del sitio, consultada el 25 de diciembre de 2026.",
          "[Repositorio de VoxKey](https://github.com/rodrigouroz/VoxKey): README, licencia y avisos de terceros, consultado el 25 de diciembre de 2026.",
          "[Notas de la versión 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md): cambios y límites de la validación.",
          "[Condiciones del modelo de gramática](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md): restricción no comercial.",
          "[Política de seguridad](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md): integridad de las descargas de modelos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de FluidVoice](/es/power-local-llm/fluidvoice-review): dictado en Mac con mejora local opcional.",
          "[Reseña de open-wispr](/es/power-local-llm/open-wispr-review): dictado «push-to-talk» con whisper.cpp.",
          "[Reseña de Yap](/es/power-local-llm/yap-dictation-review): dictado con el framework de voz de Apple.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "VoxKey: o modelo de gramática é só não comercial",
    "seoTitle": "VoxKey: o modelo de gramática é só não comercial",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com) é um app de ditado gratuito e de código aberto para Mac: você segura uma tecla, fala e o texto entra onde você estava escrevendo. Esta análise se baseia no site e no repositório do projeto, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o VoxKey.",
    "metaDescription": "VoxKey é ditado com IA local, grátis e com licença MIT. O modelo de gramática opcional é só para uso não comercial; exige Apple Silicon e macOS 26.",
    "twitterDescription": "VoxKey: ditado grátis e local no Mac. O que os modelos opcionais permitem, o que o app exige e quais limites o próprio projeto aponta.",
    "audience": "Usuários de Mac que querem ditar em qualquer campo de texto sem serviço na nuvem e saber antes os requisitos, os limites de licença e os problemas em aberto.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "voxkey análise",
    "targetKeywords": [
      "voxkey análise",
      "voxkey ditado mac",
      "voxkey ditado offline",
      "ia local ditado mac",
      "app de ditado whisperkit",
      "ditado grátis mac"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**O VoxKey é um app de ditado “push-to-talk” gratuito, com licença MIT, para Macs com Apple Silicon e macOS 26 ou mais novo.** **A melhoria opcional para inglês baixa um modelo de gramática oferecido apenas para uso não comercial; confira essas condições antes de ativá-la em trabalho pago.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O VoxKey funciona offline?",
        "answer": "Segundo o projeto, sim: o reconhecimento de voz roda no Mac. A internet é necessária para baixar modelos e procurar atualizações.",
        "bullets": [
          "Os modelos de voz têm de 594 MB a 1.62 GB, segundo as notas de teste do desenvolvedor.",
          "Uma prévia do texto aparece enquanto você fala; só o texto final é inserido.",
          "O inglês é o idioma padrão; os modelos multilíngues Whisper Turbo acrescentam espanhol e outros idiomas."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o VoxKey?",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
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
        "label": "Leitura relacionada",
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
            "text": "O VoxKey é um app da barra de menus que transforma fala em texto no seu Mac e o digita no campo em uso."
          },
          {
            "type": "plain-terms",
            "text": "Segure a tecla Globe/Fn, fale e solte: suas palavras aparecem na caixa de texto, sem serviço de transcrição na nuvem."
          }
        ],
        "items": [
          "Versão: 0.7.1, lançada em 22 de setembro de 2026. O commit mais recente do ramo principal, uma correção no script de build, é de 8 de outubro de 2026, então não há aviso de projeto parado.",
          "Motor: WhisperKit, dentro do app; não é preciso servidor separado.",
          "Instalação: um DMG que o README descreve como assinado com Developer ID e notarizado pela Apple.",
          "Código: público no [GitHub](https://github.com/rodrigouroz/VoxKey); o projeto se declara anterior à versão 1.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o VoxKey. Precisão, velocidade e compatibilidade com editores não são avaliadas aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Leia a licença dos modelos opcionais e os limites das notas de versão antes de depender do VoxKey.**",
        "items": [
          "O que a menção de licença não cobre: “Improve transcription” vem desligado, funciona só em inglês e baixa até 2.03 GB. O modelo de gramática GECToR é restrito pelo autor a [fins não comerciais](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md); a licença MIT do VoxKey não vale para ele.",
          "Problemas conhecidos: as [notas da versão 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md) dizem que uma falha intermitente de ativação com o Command direito não foi resolvida e que instalação do zero, compatibilidade de microfones, VoiceOver e atualização pelo app não foram verificados de novo.",
          "Cuidado: o app pede acesso ao microfone e à Acessibilidade. A [política de segurança](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md) informa que os downloads dos modelos de voz ainda não são fixados por um manifesto autenticado.",
          "Alternativas: [FluidVoice](/pt/power-local-llm/fluidvoice-review), [open-wispr](/pt/power-local-llm/open-wispr-review) ou [Yap](/pt/power-local-llm/yap-dictation-review).",
          "O que esta página acrescenta: a licença dos modelos, os pontos em aberto e uma comparação com outros três apps de ditado para Mac."
        ],
        "note": "Lido em 25 de dezembro de 2026 nos documentos do projeto."
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "O que é o VoxKey?",
        "content": [
          "**O VoxKey é um app nativo da barra de menus que grava enquanto você segura uma tecla e insere o texto transcrito no campo ativo.** A tecla padrão é Globe/Fn; dá para escolher Option, Command ou Control do lado direito, ou um modo alternado com um toque para começar e outro para parar.",
          "Segundo o README, um ditado pode durar até dez minutos, você pode incluir um vocabulário como dica de reconhecimento e, se a entrega não puder ser confirmada, o recurso Safety Net guarda o texto para recuperação. Escape cancela."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O VoxKey é baixado como DMG no GitHub Releases e não custa nada.**"
        ],
        "columns": [
          "Item",
          "Como obter"
        ],
        "rows": [
          {
            "Item": "Mac",
            "Como obter": "[DMG do VoxKey 0.7.1](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "Item": "Preço",
            "Como obter": "Grátis"
          },
          {
            "Item": "Site",
            "Como obter": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "Item": "Código-fonte",
            "Como obter": "[GitHub, MIT](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "Item": "Todas as versões",
            "Como obter": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "Abra o DMG, arraste o VoxKey para Aplicativos, conceda as duas permissões e baixe um modelo de voz durante a configuração."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O README diz que áudio e transcrições ficam no seu Mac e que o VoxKey não salva gravações nem histórico de ditado.** Preferências, vocabulário e modelos ficam armazenados localmente. A busca por atualizações contata o GitHub e envia as versões do app e do Sparkle.",
          "Depois que o texto é entregue ou copiado, o app de destino e a área de transferência decidem o que acontece com ele. O site do projeto, ao contrário do app como descrito, mede visitas e cliques com o PostHog."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. A PromptQuorum não inspecionou o código nem o tráfego de rede e não encontrou uma página de privacidade separada."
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
            "App": "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Refino local opcional; nuvem opcional"
          },
          {
            "App": "[open-wispr](/pt/power-local-llm/open-wispr-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Instalado com Homebrew, usa whisper.cpp"
          },
          {
            "App": "[Yap](/pt/power-local-llm/yap-dictation-review)",
            "Plataformas": "Mac (macOS 26)",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Usa os modelos de voz da Apple no aparelho"
          }
        ],
        "note": "Confira os requisitos atuais na página de cada app; nenhum foi testado contra o VoxKey."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual modelo de voz devo baixar?",
            "a": "As [notas de teste](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md) do desenvolvedor citam o Distil-v3 só para inglês (594 MB ou 1.51 GB) e o Whisper Turbo para vários idiomas (627 MB ou 1.62 GB). O teste usou poucas vozes sintéticas."
          },
          {
            "q": "A melhoria de texto funciona em português?",
            "a": "Não. Segundo o README, ela exige inglês como idioma de ditado e fica pausada em outros idiomas e na detecção automática; a transcrição simples continua."
          },
          {
            "q": "Existe versão para Windows, iPhone ou Mac com Intel?",
            "a": "As fontes citam apenas Macs com Apple Silicon e macOS 26 ou mais novo; não há outra versão."
          },
          {
            "q": "Posso compilar o VoxKey por conta própria?",
            "a": "Sim. O README indica Xcode 26 com Swift 6.2 ou mais novo e uma build de prévia que dispensa o certificado do desenvolvedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O VoxKey atende quem usa Apple Silicon com macOS 26, quer um app de ditado leve, gratuito e de código aberto e aceita um projeto jovem: as notas de versão dizem abertamente o que não foi verificado. Escolha outra ferramenta se precisar de um macOS mais antigo, de Windows ou de correção gramatical em português."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do VoxKey](https://voxkey.rodrigouroz.com): recursos, requisitos e análise de visitas do site, lido em 25 de dezembro de 2026.",
          "[Repositório do VoxKey](https://github.com/rodrigouroz/VoxKey): README, licença e avisos de terceiros, lido em 25 de dezembro de 2026.",
          "[Notas da versão 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md): mudanças e limites da validação.",
          "[Termos do modelo de gramática](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md): restrição não comercial.",
          "[Política de segurança](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md): integridade dos downloads de modelos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do FluidVoice](/pt/power-local-llm/fluidvoice-review): ditado no Mac com refino local opcional.",
          "[Análise do open-wispr](/pt/power-local-llm/open-wispr-review): ditado push-to-talk com whisper.cpp.",
          "[Análise do Yap](/pt/power-local-llm/yap-dictation-review): ditado com o framework de voz da Apple.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "VoxKeyレビュー：文法モデルは非商用限定",
    "seoTitle": "VoxKeyレビュー：任意の文法モデルは非商用限定",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com)はMac向けの無料・オープンソースの音声入力アプリです。キーを押しながら話すと、入力中の場所に文章が入ります。本記事は2026年12月25日に読んだ公式サイトとリポジトリに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "VoxKeyはMITライセンスの無料Mac音声入力アプリで、ローカルAIで動きます。任意の文法モデルは非商用限定。Apple SiliconとmacOS 26が必要です。",
    "twitterDescription": "VoxKey：Macで動く無料のローカル音声入力。任意モデルの利用条件、動作要件、プロジェクトが示す制限をまとめました。",
    "audience": "クラウドを使わずにどの入力欄にも音声入力したいMacユーザーで、要件・ライセンス上の制限・未解決の問題を先に知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "voxkey レビュー",
    "targetKeywords": [
      "voxkey レビュー",
      "voxkey mac 音声入力",
      "voxkey オフライン",
      "ローカルai 音声入力 mac",
      "whisperkit 音声入力アプリ",
      "無料 音声入力 mac"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKeyは、macOS 26以降を搭載したApple Silicon Mac向けの、MITライセンスの無料プッシュトゥトーク音声入力アプリです。** **任意の英文改善機能がダウンロードする文法モデルは非商用利用に限られます。仕事で有効にする前に条件を確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "VoxKeyはオフラインで使えますか？",
        "answer": "プロジェクトによると、音声認識はMac上で実行されます。インターネットはモデルのダウンロードと更新確認に必要です。",
        "bullets": [
          "開発者のテスト記録では、音声モデルは594 MBから1.62 GBです。",
          "話している間に文章のプレビューが表示され、挿入されるのは確定した文章だけです。",
          "初期言語は英語で、多言語対応のWhisper Turboモデルはスペイン語などに対応します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "VoxKeyとは",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替手段",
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
            "text": "VoxKeyはMac上で音声を文章に変換し、使用中の入力欄に書き込むメニューバーアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "Globe/Fnキーを押して話し、離すと言葉が入力欄に表示されます。クラウドの文字起こしサービスは使いません。"
          }
        ],
        "items": [
          "バージョン：0.7.1（2026年9月22日公開）。メインブランチの最新コミットは2026年10月8日のビルドスクリプト修正のため、更新停止の警告は出していません。",
          "エンジン：アプリに組み込まれたWhisperKit。別のサーバーは不要です。",
          "インストール：DMG形式。READMEによると、Developer IDで署名されAppleの公証を受けています。",
          "コード：[GitHub](https://github.com/rodrigouroz/VoxKey)で公開。プロジェクトは1.0未満の段階だと説明しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはVoxKeyをインストール、実行、測定していません。精度・速度・各エディタとの互換性は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認: VoxKey",
        "content": "**頼りにする前に、任意モデルのライセンスとリリースノートの制限を確認してください。**",
        "items": [
          "ライセンス表記に含まれない点：「Improve transcription」は初期状態でオフ、英語専用で、最大2.03 GBをダウンロードします。GECToR文法モデルは作者により[非商用目的](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md)に限定されており、VoxKeyのMITライセンスは適用されません。",
          "既知の問題：[0.7.1のリリースノート](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md)は、右Commandキーでの起動がときどき失敗する問題は未解決で、新規インストール、マイクの互換性、VoiceOver、アプリ内更新は再確認していないとしています。",
          "注意点：マイクとアクセシビリティの権限が必要です。[セキュリティ方針](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md)によると、音声モデルのダウンロードはまだ認証付きマニフェストで固定されていません。",
          "代替候補：[FluidVoice](/ja/power-local-llm/fluidvoice-review)、[open-wispr](/ja/power-local-llm/open-wispr-review)、[Yap](/ja/power-local-llm/yap-dictation-review)。",
          "このページが加える情報：モデルのライセンス、未解決の点、ほかのMac向け音声入力アプリ3本との比較。"
        ],
        "note": "2026年12月25日にプロジェクトの資料を確認しました。"
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "VoxKeyとは",
        "content": [
          "**VoxKeyはネイティブのメニューバーアプリで、トリガーキーを押している間に録音し、文字起こしした文章を入力中の欄に挿入します。** 初期設定のキーはGlobe/Fnです。右Option、右Command、右Controlも選べ、1回押して開始しもう1回で終了する切り替え方式もあります。",
          "READMEによると、1回の音声入力は最長10分で、認識の手がかりとして語彙を追加できます。挿入を確認できない場合はSafety Netという機能が文章を保持します。Escでキャンセルします。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**VoxKeyはGitHub ReleasesからDMGをダウンロードします。無料です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac",
            "入手方法": "[VoxKey 0.7.1 DMG](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub（MIT）](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "項目": "全リリース",
            "入手方法": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "DMGを開いてVoxKeyをアプリケーションにドラッグし、2つの権限を許可して、初期設定で音声モデルをダウンロードします。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEは、音声と文字起こしはMacの中にとどまり、VoxKeyは録音も入力履歴も保存しないとしています。** 設定、語彙、モデルはローカルに保存されます。更新確認ではGitHubに接続し、アプリとSparkleのバージョン情報を送ります。",
          "挿入やコピーの後、文章の扱いは入力先アプリとクリップボードしだいです。説明されているアプリとは異なり、公式サイトはPostHogで訪問とクリックを計測しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクトの説明です。PromptQuorumはコードも通信内容も検査しておらず、独立したプライバシーポリシーのページは見つかりませんでした。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替手段",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "任意のローカル整文。クラウドも選択可"
          },
          {
            "アプリ": "[open-wispr](/ja/power-local-llm/open-wispr-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Homebrewで導入、whisper.cppを使用"
          },
          {
            "アプリ": "[Yap](/ja/power-local-llm/yap-dictation-review)",
            "対応環境": "Mac（macOS 26）",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Appleの端末内音声モデルを使用"
          }
        ],
        "note": "最新の要件は各アプリのページで確認してください。VoxKeyと比較するテストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "どの音声モデルを選べばよいですか？",
            "a": "開発者の[テスト記録](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md)には、英語専用のDistil-v3（594 MBまたは1.51 GB）と多言語のWhisper Turbo（627 MBまたは1.62 GB）があります。テストは少数の合成音声で行われています。"
          },
          {
            "q": "文章改善は日本語で使えますか？",
            "a": "使えません。READMEによると音声入力の言語が英語の場合に限られ、ほかの言語や自動判定では停止します。通常の文字起こしは動作します。"
          },
          {
            "q": "Windows版、iPhone版、Intel Mac版はありますか？",
            "a": "情報源にあるのはmacOS 26以降のApple Silicon Macだけで、ほかの版は提供されていません。"
          },
          {
            "q": "自分でビルドできますか？",
            "a": "できます。READMEはXcode 26とSwift 6.2以降を挙げ、開発者の署名証明書が不要なプレビュービルドを用意しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "VoxKeyは、macOS 26のApple Silicon Macで軽量・無料・オープンソースの音声入力を使いたく、若いプロジェクトを受け入れられる人に向いています。リリースノートは未確認の点を率直に書いています。古いmacOSやWindows、日本語の文章改善が必要なら別のツールを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[VoxKey公式サイト](https://voxkey.rodrigouroz.com)：機能、要件、サイトの計測。2026年12月25日確認。",
          "[VoxKeyリポジトリ](https://github.com/rodrigouroz/VoxKey)：README、ライセンス、サードパーティ表記。2026年12月25日確認。",
          "[0.7.1リリースノート](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md)：変更点と検証の限界。",
          "[文法モデルの利用条件](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md)：非商用の制限。",
          "[セキュリティ方針](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md)：モデルダウンロードの完全性。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FluidVoiceレビュー](/ja/power-local-llm/fluidvoice-review)：任意のローカル整文があるMac音声入力。",
          "[open-wisprレビュー](/ja/power-local-llm/open-wispr-review)：whisper.cppを使うプッシュトゥトーク音声入力。",
          "[Yapレビュー](/ja/power-local-llm/yap-dictation-review)：Appleの音声フレームワークを使う音声入力。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの総合カタログ。"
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
    "title": "VoxKey 评测：可选语法模型仅限非商业使用",
    "seoTitle": "VoxKey 评测：可选的语法模型仅限非商业使用",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com) 是一款免费开源的 Mac 听写应用：按住一个键说话，文字就会插入到你正在输入的位置。本文依据 2026 年 12 月 25 日阅读的项目网站和代码仓库；PromptQuorum 没有安装或测试过 VoxKey。",
    "metaDescription": "VoxKey 是 MIT 许可的免费 Mac 听写应用，使用本地 AI 识别语音。可选的语法模型仅限非商业使用，需要 Apple Silicon 和 macOS 26。",
    "twitterDescription": "VoxKey：在 Mac 本地运行的免费听写工具。可选模型的使用条件、系统要求以及项目自己说明的限制。",
    "audience": "希望不借助云服务就能在任意输入框听写，并想先了解系统要求、许可限制和未解决问题的 Mac 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "voxkey 评测",
    "targetKeywords": [
      "voxkey 评测",
      "voxkey mac 听写",
      "voxkey 离线听写",
      "本地ai 听写 mac",
      "whisperkit 听写应用",
      "免费 mac 语音输入"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKey 是一款采用 MIT 许可的免费按键说话听写应用，适用于运行 macOS 26 或更高版本的 Apple Silicon Mac。** **其可选的英文润色功能会下载一个仅供非商业使用的语法模型，在有偿工作中启用前请先查看条款。**",
    "quickAnswerTop": {
      "zh": {
        "question": "VoxKey 能离线使用吗？",
        "answer": "据项目介绍可以：语音识别在 Mac 上运行。下载模型和检查更新需要联网。",
        "bullets": [
          "开发者的测试记录显示，语音模型大小为 594 MB 到 1.62 GB。",
          "说话时会显示文字预览，只有最终文本会被插入。",
          "默认语言为英语；多语言 Whisper Turbo 模型支持西班牙语等语言。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "VoxKey 是什么？",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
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
        "label": "资料来源",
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
            "text": "VoxKey 是一款菜单栏应用，在 Mac 上把语音转成文字并写入当前输入框。"
          },
          {
            "type": "plain-terms",
            "text": "按住 Globe/Fn 键说话，松开后文字出现在输入框里，无需云端转写服务。"
          }
        ],
        "items": [
          "版本：0.7.1，发布于 2026 年 9 月 22 日。主分支最新提交是 2026 年 10 月 8 日的构建脚本修复，因此不显示停更警告。",
          "引擎：应用内置的 WhisperKit，无需单独的服务器。",
          "安装：DMG 文件，README 称其经过 Developer ID 签名和 Apple 公证。",
          "代码：公开于 [GitHub](https://github.com/rodrigouroz/VoxKey)；项目自称仍处于 1.0 之前的阶段。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测量过 VoxKey。本文不评价准确率、速度和编辑器兼容性。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知: VoxKey",
        "content": "**在依赖 VoxKey 之前，请先阅读可选模型的许可和版本说明中列出的限制。**",
        "items": [
          "许可标注没有涵盖的部分：“Improve transcription”默认关闭，仅支持英语，下载量最高 2.03 GB。其中的 GECToR 语法模型被作者限定为[非商业用途](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md)，VoxKey 的 MIT 许可不适用于它。",
          "已知问题：[0.7.1 版本说明](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md)称，右 Command 键偶发无法启动的问题尚未解决，全新安装、麦克风兼容性、VoiceOver 和应用内更新也没有重新验证。",
          "注意事项：应用需要麦克风和辅助功能权限。[安全政策](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md)指出，语音模型下载尚未通过经认证的清单进行固定。",
          "替代方案：[FluidVoice](/zh/power-local-llm/fluidvoice-review)、[open-wispr](/zh/power-local-llm/open-wispr-review) 或 [Yap](/zh/power-local-llm/yap-dictation-review)。",
          "本页补充的内容：模型许可、未解决事项，以及与另外三款 Mac 听写应用的对比。"
        ],
        "note": "2026 年 12 月 25 日阅读自项目文档。"
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "VoxKey 是什么？",
        "content": [
          "**VoxKey 是原生的 Mac 菜单栏应用，在你按住触发键时录音，并把转写结果插入当前输入框。** 默认触发键是 Globe/Fn，也可改为右 Option、右 Command 或右 Control；还有按一次开始、再按一次结束的切换模式。",
          "README 称单次听写最长十分钟，可以添加词汇表作为识别提示；如果无法确认文字已送达，Safety Net 功能会保留文本以便找回。按 Escape 取消。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**VoxKey 从 GitHub Releases 下载 DMG，完全免费。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Mac",
            "获取方式": "[VoxKey 0.7.1 DMG](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          },
          {
            "项目": "官网",
            "获取方式": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub（MIT）](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "项目": "全部版本",
            "获取方式": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "打开 DMG，把 VoxKey 拖入“应用程序”，授予两项权限，并在设置过程中下载语音模型。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**README 称音频和转写内容保留在你的 Mac 上，VoxKey 不保存录音，也不保存听写历史。** 偏好设置、词汇表和模型都存储在本地。检查更新时会连接 GitHub，并附带应用和 Sparkle 的版本信息。",
          "文字插入或复制之后如何处理，取决于目标应用和剪贴板。与上述应用不同，项目网站使用 PostHog 统计访问和点击。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说法。PromptQuorum 未检查代码和网络流量，也没有找到单独的隐私政策页面。"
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
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "平台": "Mac",
            "价格 / 许可": "免费 / GPL-3.0",
            "主要区别": "可选本地润色，也可选云服务"
          },
          {
            "应用": "[open-wispr](/zh/power-local-llm/open-wispr-review)",
            "平台": "Mac",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "用 Homebrew 安装，使用 whisper.cpp"
          },
          {
            "应用": "[Yap](/zh/power-local-llm/yap-dictation-review)",
            "平台": "Mac（macOS 26）",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "使用 Apple 的设备端语音模型"
          }
        ],
        "note": "各应用的最新要求请查看其页面；我们没有把它们与 VoxKey 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "应该下载哪个语音模型？",
            "a": "开发者的[测试记录](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md)列出了仅英语的 Distil-v3（594 MB 或 1.51 GB）和多语言的 Whisper Turbo（627 MB 或 1.62 GB）。测试只用了少量合成语音。"
          },
          {
            "q": "文本润色支持中文吗？",
            "a": "不支持。README 称该功能要求听写语言为英语，其他语言和自动检测时会暂停；普通转写仍可使用。"
          },
          {
            "q": "有 Windows、iPhone 或 Intel Mac 版本吗？",
            "a": "资料中只列出运行 macOS 26 或更高版本的 Apple Silicon Mac，没有提供其他版本。"
          },
          {
            "q": "可以自己编译 VoxKey 吗？",
            "a": "可以。README 要求 Xcode 26 和 Swift 6.2 或更高版本，并提供无需开发者签名证书的预览构建。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "VoxKey 适合使用 macOS 26 的 Apple Silicon 用户：想要轻量、免费、开源的听写应用，并能接受项目尚年轻，版本说明也坦率列出了未验证的部分。如果你需要更旧的 macOS、Windows 或中文润色，请选择其他工具。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[VoxKey 官网](https://voxkey.rodrigouroz.com)：功能、要求和网站统计，2026 年 12 月 25 日阅读。",
          "[VoxKey 仓库](https://github.com/rodrigouroz/VoxKey)：README、许可和第三方声明，2026 年 12 月 25 日阅读。",
          "[0.7.1 版本说明](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md)：改动和验证范围。",
          "[语法模型条款](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md)：非商业限制。",
          "[安全政策](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md)：模型下载完整性。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FluidVoice 评测](/zh/power-local-llm/fluidvoice-review)：带可选本地润色的 Mac 听写工具。",
          "[open-wispr 评测](/zh/power-local-llm/open-wispr-review)：基于 whisper.cpp 的按键听写。",
          "[Yap 评测](/zh/power-local-llm/yap-dictation-review)：使用 Apple 语音框架的听写应用。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整清单。"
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
    "title": "مراجعة VoxKey: نموذج القواعد للاستخدام غير التجاري فقط",
    "seoTitle": "مراجعة VoxKey: نموذج القواعد للاستخدام غير التجاري",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com) تطبيق إملاء مجاني ومفتوح المصدر لأجهزة Mac: تضغط مفتاحاً مطولاً وتتحدث فيُدرج النص حيث كنت تكتب. تعتمد هذه المراجعة على موقع المشروع ومستودعه كما قُرئا في 25 ديسمبر 2026، ولم يثبّت PromptQuorum تطبيق VoxKey ولم يختبره.",
    "metaDescription": "VoxKey إملاء مجاني بذكاء اصطناعي محلي على Mac برخصة MIT. نموذج القواعد الاختياري للاستخدام غير التجاري فقط، ويتطلب Apple Silicon وmacOS 26.",
    "twitterDescription": "VoxKey: إملاء مجاني ومحلي على Mac. ما تسمح به النماذج الاختيارية، ومتطلبات التطبيق، والحدود التي يذكرها المشروع نفسه.",
    "audience": "مستخدمو Mac الذين يريدون الإملاء في أي حقل نصي دون خدمة سحابية، ومعرفة المتطلبات وقيود الترخيص والمشكلات المفتوحة أولاً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة voxkey",
    "targetKeywords": [
      "مراجعة voxkey",
      "إملاء voxkey على mac",
      "voxkey دون اتصال",
      "إملاء بذكاء اصطناعي محلي",
      "تطبيق إملاء whisperkit",
      "إملاء مجاني mac"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKey تطبيق إملاء مجاني بأسلوب «اضغط وتحدث» برخصة MIT، لأجهزة Mac بمعالج Apple Silicon وبنظام macOS 26 أو أحدث.** **ميزة تحسين الإنجليزية الاختيارية تنزّل نموذج قواعد متاحاً للاستخدام غير التجاري فقط، فراجع شروطه قبل تشغيلها في عمل مدفوع.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل VoxKey دون اتصال؟",
        "answer": "بحسب المشروع نعم: يجري التعرف على الكلام على جهاز Mac. ويلزم الإنترنت لتنزيل النماذج والتحقق من التحديثات.",
        "bullets": [
          "تتراوح أحجام نماذج الكلام من 594 MB إلى 1.62 GB بحسب ملاحظات اختبار المطوّر.",
          "تظهر معاينة للنص أثناء حديثك، ولا يُدرج إلا النص النهائي.",
          "الإنجليزية هي اللغة الافتراضية، ونماذج Whisper Turbo متعددة اللغات تضيف الإسبانية وغيرها."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو VoxKey؟",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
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
        "label": "قراءة ذات صلة",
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
            "text": "VoxKey تطبيق في شريط القوائم يحوّل الكلام إلى نص على جهاز Mac ويكتبه في الحقل الذي تستخدمه."
          },
          {
            "type": "plain-terms",
            "text": "اضغط مفتاح Globe/Fn وتحدث ثم اتركه، فتظهر كلماتك في مربع النص دون خدمة تفريغ سحابية."
          }
        ],
        "items": [
          "الإصدار: 0.7.1، صدر في 22 سبتمبر 2026. وأحدث commit في الفرع الرئيسي إصلاح لسكربت البناء بتاريخ 8 أكتوبر 2026، لذا لا ينطبق تحذير توقف المشروع.",
          "المحرك: WhisperKit داخل التطبيق، دون حاجة إلى خادم منفصل.",
          "التثبيت: ملف DMG يذكر ملف README أنه موقّع بمعرّف Developer ID وموثّق من Apple.",
          "الشيفرة: منشورة على [GitHub](https://github.com/rodrigouroz/VoxKey)، ويصف المشروع نفسه بأنه لم يبلغ الإصدار 1.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يثبّت PromptQuorum تطبيق VoxKey ولم يشغّله ولم يقسه. لا تُقيَّم هنا الدقة أو السرعة أو التوافق مع المحررات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**اقرأ رخصة النماذج الاختيارية والحدود الواردة في ملاحظات الإصدار قبل الاعتماد على VoxKey.**",
        "items": [
          "ما لا يشمله ذكر الرخصة: ميزة «Improve transcription» متوقفة افتراضياً وللإنجليزية فقط وتنزّل ما يصل إلى 2.03 GB. ويقصر مؤلف نموذج القواعد GECToR استخدامه على [الأغراض غير التجارية](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md)، ولا تسري عليه رخصة MIT الخاصة بـ VoxKey.",
          "مشكلات معروفة: تقول [ملاحظات الإصدار 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md) إن إخفاقاً متقطعاً في التفعيل بمفتاح Command الأيمن لم يُحل، وإن التثبيت لمستخدم جديد وتوافق الميكروفونات وVoiceOver والتحديث من داخل التطبيق لم يُعَد التحقق منها.",
          "تنبيه: يطلب التطبيق إذن الميكروفون وإذن تسهيلات الاستخدام. وتذكر [سياسة الأمان](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md) أن تنزيلات نماذج الكلام لم تُثبَّت بعد ببيان موثّق.",
          "البدائل: [FluidVoice](/ar/power-local-llm/fluidvoice-review) أو [open-wispr](/ar/power-local-llm/open-wispr-review) أو [Yap](/ar/power-local-llm/yap-dictation-review).",
          "ما تضيفه هذه الصفحة: رخصة النماذج والنقاط المفتوحة ومقارنة بثلاثة تطبيقات إملاء أخرى على Mac."
        ],
        "note": "قُرئ من وثائق المشروع في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "ما هو VoxKey؟",
        "content": [
          "**VoxKey تطبيق أصلي في شريط قوائم Mac يسجّل ما دمت تضغط مفتاح التشغيل ثم يدرج النص المفرّغ في الحقل النشط.** المفتاح الافتراضي Globe/Fn، ويمكن اختيار Option أو Command أو Control من الجهة اليمنى، أو وضع التبديل بضغطة للبدء وأخرى للإيقاف.",
          "بحسب README يمكن أن يستمر الإملاء حتى عشر دقائق، ويمكنك إضافة مفردات تساعد على التعرف، وإذا تعذر تأكيد وصول النص تحتفظ به ميزة Safety Net لاستعادته. ومفتاح Escape يلغي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُنزَّل VoxKey كملف DMG من GitHub Releases ولا يكلّف شيئاً.**"
        ],
        "columns": [
          "العنصر",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "العنصر": "Mac",
            "طريقة الحصول عليه": "[ملف VoxKey 0.7.1 DMG](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "العنصر": "السعر",
            "طريقة الحصول عليه": "مجاني"
          },
          {
            "العنصر": "الموقع",
            "طريقة الحصول عليه": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub برخصة MIT](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "العنصر": "كل الإصدارات",
            "طريقة الحصول عليه": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "افتح ملف DMG واسحب VoxKey إلى Applications وامنح الإذنين ونزّل نموذج كلام أثناء الإعداد."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يذكر README أن الصوت والنصوص تبقى على جهاز Mac، وأن VoxKey لا يحفظ تسجيلات ولا سجلاً للإملاء.** وتُخزَّن الإعدادات والمفردات والنماذج محلياً. ويتصل التحقق من التحديثات بـ GitHub مع معلومات إصدار التطبيق وSparkle.",
          "بعد إدراج النص أو نسخه يحدد التطبيق المستهدف والحافظة ما يحدث له. وعلى خلاف التطبيق كما يُوصف، يقيس موقع المشروع الزيارات والنقرات عبر PostHog."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال المشروع. لم يفحص PromptQuorum الشيفرة ولا حركة الشبكة، ولم يجد صفحة خصوصية منفصلة."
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
          "السعر / الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "المنصات": "Mac",
            "السعر / الرخصة": "مجاني / GPL-3.0",
            "الفرق الأساسي": "تنقيح محلي اختياري، والسحابة اختيارية"
          },
          {
            "التطبيق": "[open-wispr](/ar/power-local-llm/open-wispr-review)",
            "المنصات": "Mac",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأساسي": "يُثبَّت عبر Homebrew ويستخدم whisper.cpp"
          },
          {
            "التطبيق": "[Yap](/ar/power-local-llm/yap-dictation-review)",
            "المنصات": "Mac (macOS 26)",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأساسي": "يستخدم نماذج Apple الصوتية على الجهاز"
          }
        ],
        "note": "راجع المتطلبات الحالية في صفحة كل تطبيق، ولم يُختبر أي منها مقارنة بـ VoxKey."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "أي نموذج كلام أنزّل؟",
            "a": "تذكر [ملاحظات اختبار](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md) المطوّر نموذج Distil-v3 للإنجليزية فقط (594 MB أو 1.51 GB) وWhisper Turbo لعدة لغات (627 MB أو 1.62 GB). واقتصر الاختبار على أصوات اصطناعية قليلة."
          },
          {
            "q": "هل تعمل ميزة التحسين مع العربية؟",
            "a": "لا. بحسب README تشترط أن تكون لغة الإملاء الإنجليزية، وتتوقف مع اللغات الأخرى ومع الكشف التلقائي، بينما يستمر التفريغ العادي."
          },
          {
            "q": "هل توجد نسخة لـ Windows أو iPhone أو Mac بمعالج Intel؟",
            "a": "لا تذكر المصادر سوى أجهزة Mac بمعالج Apple Silicon وبنظام macOS 26 أو أحدث."
          },
          {
            "q": "هل يمكنني بناء VoxKey بنفسي؟",
            "a": "نعم. يذكر README أداة Xcode 26 مع Swift 6.2 أو أحدث وبنية معاينة لا تحتاج إلى شهادة توقيع المطوّر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب VoxKey مستخدمي Apple Silicon بنظام macOS 26 الذين يريدون تطبيق إملاء خفيفاً ومجانياً ومفتوح المصدر ويقبلون بمشروع حديث، وتذكر ملاحظات الإصدار بصراحة ما لم يُتحقق منه. اختر أداة أخرى إن احتجت إلى macOS أقدم أو Windows أو تحسين قواعد بالعربية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع VoxKey](https://voxkey.rodrigouroz.com): الميزات والمتطلبات وتحليلات الموقع، قُرئ في 25 ديسمبر 2026.",
          "[مستودع VoxKey](https://github.com/rodrigouroz/VoxKey): ملف README والرخصة وإشعارات الأطراف الثالثة، قُرئ في 25 ديسمبر 2026.",
          "[ملاحظات الإصدار 0.7.1](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md): التغييرات وحدود التحقق.",
          "[شروط نموذج القواعد](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md): القيد غير التجاري.",
          "[سياسة الأمان](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md): سلامة تنزيل النماذج."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[مراجعة FluidVoice](/ar/power-local-llm/fluidvoice-review): إملاء على Mac مع تنقيح محلي اختياري.",
          "[مراجعة open-wispr](/ar/power-local-llm/open-wispr-review): إملاء «اضغط وتحدث» عبر whisper.cpp.",
          "[مراجعة Yap](/ar/power-local-llm/yap-dictation-review): إملاء يعتمد إطار الكلام من Apple.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "VoxKey 리뷰: 선택형 문법 모델은 비상업용 전용",
    "seoTitle": "VoxKey 리뷰: 선택형 문법 모델은 비상업용 전용",
    "intro": "[VoxKey](https://voxkey.rodrigouroz.com)는 Mac용 무료 오픈소스 받아쓰기 앱입니다. 키를 누른 채 말하면 작성 중이던 위치에 글이 입력됩니다. 이 리뷰는 2026년 12월 25일에 읽은 프로젝트 웹사이트와 저장소를 바탕으로 하며, PromptQuorum은 VoxKey를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "VoxKey는 MIT 라이선스의 무료 Mac 받아쓰기 앱으로 로컬 AI로 음성을 인식합니다. 선택형 문법 모델은 비상업용이며 Apple Silicon과 macOS 26이 필요합니다.",
    "twitterDescription": "VoxKey: Mac에서 로컬로 동작하는 무료 받아쓰기. 선택형 모델의 이용 조건, 요구 사양, 프로젝트가 밝힌 한계를 정리했습니다.",
    "audience": "클라우드 서비스 없이 어느 입력창에나 받아쓰기를 하려는 Mac 사용자 가운데 요구 사양, 라이선스 제한, 미해결 문제를 먼저 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "voxkey 리뷰",
    "targetKeywords": [
      "voxkey 리뷰",
      "voxkey 맥 받아쓰기",
      "voxkey 오프라인",
      "로컬 ai 받아쓰기 맥",
      "whisperkit 받아쓰기 앱",
      "무료 맥 음성 입력"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Distil-Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**VoxKey는 macOS 26 이상의 Apple Silicon Mac을 위한 MIT 라이선스의 무료 푸시투토크 받아쓰기 앱입니다.** **선택형 영어 다듬기 기능이 내려받는 문법 모델은 비상업적 용도로만 제공되므로, 유료 업무에 켜기 전에 조건을 확인하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "VoxKey는 오프라인에서 동작합니까?",
        "answer": "프로젝트에 따르면 음성 인식은 Mac에서 실행됩니다. 모델 다운로드와 업데이트 확인에는 인터넷이 필요합니다.",
        "bullets": [
          "개발자의 시험 기록에 따르면 음성 모델 크기는 594 MB에서 1.62 GB입니다.",
          "말하는 동안 미리보기가 표시되며 최종 텍스트만 입력됩니다.",
          "기본 언어는 영어이며 다국어 Whisper Turbo 모델은 스페인어 등을 지원합니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "VoxKey란?",
        "anchor": "what-is-voxkey"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "VoxKey는 Mac에서 음성을 글로 바꾸어 사용 중인 입력창에 써 주는 메뉴 막대 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "Globe/Fn 키를 누른 채 말하고 떼면 클라우드 전사 서비스 없이 입력창에 글이 나타납니다."
          }
        ],
        "items": [
          "버전: 0.7.1, 2026년 9월 22일 출시. 메인 브랜치의 최신 커밋은 2026년 10월 8일의 빌드 스크립트 수정이므로 방치 경고는 표시하지 않습니다.",
          "엔진: 앱에 내장된 WhisperKit이며 별도 서버가 필요 없습니다.",
          "설치: DMG 파일이며 README에 따르면 Developer ID로 서명되고 Apple 공증을 받았습니다.",
          "코드: [GitHub](https://github.com/rodrigouroz/VoxKey)에 공개되어 있으며, 프로젝트는 1.0 이전 단계라고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 VoxKey를 설치, 실행, 측정하지 않았습니다. 정확도, 속도, 편집기 호환성은 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**VoxKey에 의존하기 전에 선택형 모델의 라이선스와 릴리스 노트의 한계를 읽어 보십시오.**",
        "items": [
          "라이선스 표기가 다루지 않는 부분: \"Improve transcription\"은 기본적으로 꺼져 있고 영어 전용이며 최대 2.03 GB를 내려받습니다. GECToR 문법 모델은 저작자가 [비상업적 목적](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md)으로 제한하며 VoxKey의 MIT 라이선스가 적용되지 않습니다.",
          "알려진 문제: [0.7.1 릴리스 노트](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md)에 따르면 오른쪽 Command 키의 간헐적 실행 실패는 해결되지 않았고, 신규 설치, 마이크 호환성, VoiceOver, 앱 내 업데이트는 다시 확인하지 않았습니다.",
          "주의: 마이크와 손쉬운 사용 권한이 필요합니다. [보안 정책](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md)에 따르면 음성 모델 다운로드는 아직 인증된 매니페스트로 고정되어 있지 않습니다.",
          "대안: [FluidVoice](/ko/power-local-llm/fluidvoice-review), [open-wispr](/ko/power-local-llm/open-wispr-review), [Yap](/ko/power-local-llm/yap-dictation-review).",
          "이 페이지가 더하는 것: 모델 라이선스, 미해결 사항, 다른 Mac 받아쓰기 앱 세 가지와의 비교."
        ],
        "note": "2026년 12월 25일에 프로젝트 문서를 읽었습니다."
      },
      "overview": {
        "id": "what-is-voxkey",
        "title": "VoxKey란?",
        "content": [
          "**VoxKey는 네이티브 Mac 메뉴 막대 앱으로, 트리거 키를 누르는 동안 녹음하고 전사한 글을 활성 입력창에 넣습니다.** 기본 키는 Globe/Fn이며 오른쪽 Option, Command, Control도 고를 수 있고, 한 번 눌러 시작하고 다시 눌러 끝내는 전환 방식도 있습니다.",
          "README에 따르면 받아쓰기는 최대 10분이며 인식 힌트로 어휘를 추가할 수 있고, 전달을 확인할 수 없으면 Safety Net 기능이 글을 보관합니다. Escape로 취소합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**VoxKey는 GitHub Releases에서 DMG로 내려받으며 무료입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Mac",
            "받는 방법": "[VoxKey 0.7.1 DMG](https://github.com/rodrigouroz/VoxKey/releases/download/v0.7.1/VoxKey-v0.7.1-arm64.dmg)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[voxkey.rodrigouroz.com](https://voxkey.rodrigouroz.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub (MIT)](https://github.com/rodrigouroz/VoxKey)"
          },
          {
            "항목": "전체 릴리스",
            "받는 방법": "[GitHub Releases](https://github.com/rodrigouroz/VoxKey/releases)"
          }
        ],
        "note": "DMG를 열어 VoxKey를 응용 프로그램으로 끌어 놓고, 두 가지 권한을 허용한 뒤 설정 중에 음성 모델을 내려받습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README에 따르면 음성과 전사 내용은 Mac에 남으며 VoxKey는 녹음이나 받아쓰기 기록을 저장하지 않습니다.** 환경설정, 어휘, 모델은 로컬에 저장됩니다. 업데이트 확인은 GitHub에 접속하며 앱과 Sparkle의 버전 정보를 포함합니다.",
          "글이 입력되거나 복사된 뒤의 처리는 대상 앱과 클립보드에 달려 있습니다. 설명된 앱과 달리 프로젝트 웹사이트는 PostHog로 방문과 클릭을 측정합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 설명입니다. PromptQuorum은 코드나 네트워크 트래픽을 검사하지 않았고 별도의 개인정보 처리방침 페이지를 찾지 못했습니다."
          }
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
            "주요 차이": "선택형 로컬 다듬기, 클라우드도 선택 가능"
          },
          {
            "앱": "[open-wispr](/ko/power-local-llm/open-wispr-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Homebrew로 설치, whisper.cpp 사용"
          },
          {
            "앱": "[Yap](/ko/power-local-llm/yap-dictation-review)",
            "플랫폼": "Mac (macOS 26)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Apple의 기기 내 음성 모델 사용"
          }
        ],
        "note": "최신 요구 사양은 각 앱 페이지에서 확인하십시오. VoxKey와 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 음성 모델을 받아야 합니까?",
            "a": "개발자의 [시험 기록](https://github.com/rodrigouroz/VoxKey/blob/main/docs/testing/model-comparison-2026-09-10/README.md)에는 영어 전용 Distil-v3(594 MB 또는 1.51 GB)와 다국어 Whisper Turbo(627 MB 또는 1.62 GB)가 있습니다. 시험은 소수의 합성 음성으로 진행했습니다."
          },
          {
            "q": "글 다듬기 기능은 한국어에서 동작합니까?",
            "a": "아닙니다. README에 따르면 받아쓰기 언어가 영어여야 하며 다른 언어와 자동 감지에서는 일시 중지됩니다. 일반 전사는 계속 동작합니다."
          },
          {
            "q": "Windows, iPhone, Intel Mac 버전이 있습니까?",
            "a": "자료에는 macOS 26 이상의 Apple Silicon Mac만 나와 있으며 다른 버전은 없습니다."
          },
          {
            "q": "직접 빌드할 수 있습니까?",
            "a": "가능합니다. README는 Xcode 26과 Swift 6.2 이상을 안내하며 개발자 서명 인증서가 필요 없는 미리보기 빌드를 제공합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "VoxKey는 macOS 26의 Apple Silicon 사용자 가운데 가볍고 무료인 오픈소스 받아쓰기 앱을 원하며 초기 단계 프로젝트를 받아들일 수 있는 분에게 맞습니다. 릴리스 노트는 확인하지 않은 부분을 솔직하게 밝힙니다. 더 오래된 macOS, Windows, 한국어 문장 다듬기가 필요하면 다른 도구를 선택하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[VoxKey 웹사이트](https://voxkey.rodrigouroz.com): 기능, 요구 사양, 웹사이트 분석. 2026년 12월 25일 확인.",
          "[VoxKey 저장소](https://github.com/rodrigouroz/VoxKey): README, 라이선스, 제3자 고지. 2026년 12월 25일 확인.",
          "[0.7.1 릴리스 노트](https://github.com/rodrigouroz/VoxKey/blob/main/docs/release/0.7.1.md): 변경 사항과 검증 한계.",
          "[문법 모델 이용 조건](https://github.com/rodrigouroz/VoxKey/blob/main/licenses/grammar/TERMS.md): 비상업 제한.",
          "[보안 정책](https://github.com/rodrigouroz/VoxKey/blob/main/SECURITY.md): 모델 다운로드 무결성."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[FluidVoice 리뷰](/ko/power-local-llm/fluidvoice-review): 선택형 로컬 다듬기를 갖춘 Mac 받아쓰기.",
          "[open-wispr 리뷰](/ko/power-local-llm/open-wispr-review): whisper.cpp 기반 푸시투토크 받아쓰기.",
          "[Yap 리뷰](/ko/power-local-llm/yap-dictation-review): Apple 음성 프레임워크 기반 받아쓰기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
