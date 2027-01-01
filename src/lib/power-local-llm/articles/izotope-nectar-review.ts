// iZotope Nectar 5 review
// Slug: izotope-nectar-review
// Sources (all read 2026-12-25, no hands-on testing): https://docs.izotope.com/nectar5/docs/, https://izotope.com/community/blog/text-based-vocal-effects, https://izotope.com/products/nectar, https://www.izotope.com/pages/release-notes/nectar;
// izotope.com/policies/privacy-policy (effective 2026-12-01), /pages/analytics-opt-in, /pages/software-license-agreement, Mixonline on the Boris FX purchase.
// Version 5.0.0, last upstream update 2026-11-23 (release notes) -> not stale. No heroImage (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "originalSource": "https://izotope.com/collections/nectar",
    "nugget": {
      "angle": "vocal effects on single words",
      "fact": "Moments transcribes a vocal into lyrics so effects can be applied to selected words, and the user guide says the transcription runs on the computer.",
      "sourceUrl": "https://docs.izotope.com/nectar5/docs/moments/",
      "readDate": "2027-01-01"
    },
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "iZotope Nectar 5 Review: Vocal Effects on Single Words",
    "seoTitle": "iZotope Nectar 5 Review: Vocal Effects on Single Words",
    "intro": "iZotope Nectar 5 is a paid vocal-production plug-in for Mac and Windows. It has an assistant that builds a vocal chain from your recording and, in the full edition, a lyrics-based effects plug-in called Moments. Version 5.0.0 is dated 23 November 2026.",
    "metaDescription": "iZotope Nectar 5 turns a vocal into lyrics on your computer, so you can add effects word by word. Setup, editions, prices and requirements explained.",
    "twitterDescription": "Nectar 5 review: pick words in the lyrics and add vocal effects. Setup, hosts, editions and prices.",
    "audience": "Singers, producers and podcasters who want to know whether Nectar 5 runs their vocal workflow locally and which edition to buy.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar review",
    "targetKeywords": [
      "izotope nectar review",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar local AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**With Nectar 5 you can select words of a vocal like text and add effects to exactly those words, and iZotope says the transcription runs on your computer.** The feature is called Moments, comes with the full edition and needs a DAW with ARA support. A vocal assistant builds the rest of the chain.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Nectar 5 work in every DAW?",
        "answer": "The vocal effects on single words, called Moments, need a DAW with ARA; the main plug-in supports many more DAWs. iZotope lists Logic Pro (under Rosetta on Apple silicon), Pro Tools, Cubase, Nuendo, Fender Studio Pro and REAPER (VST3) for Moments.",
        "bullets": [
          "The full edition costs $249; Elements costs $55.",
          "Elements does not include Moments.",
          "A 10-day trial is offered."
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
        "label": "What Is iZotope Nectar 5?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "How to Set Up iZotope Nectar 5",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
        "label": "What the Vendor Documents",
        "anchor": "key-features"
      },
      {
        "label": "Local Processing and Data",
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
            "text": "iZotope Nectar 5 is a plug-in suite that sets up and edits a vocal recording inside your music or video software."
          },
          {
            "type": "plain-terms",
            "text": "You put it on a voice track, play the recording, and it suggests settings that you can then change yourself."
          }
        ],
        "items": [
          "Release: version 5.0.0, dated 23 November 2026, so no stale-project warning applies.",
          "Assistant: iZotope says Vocal Assistant analyses your sound and builds a chain; its FAQ calls the assistance AI-powered.",
          "Moments: lyrics-based effects in ARA hosts; per the user guide the transcription runs on your computer. Not in Ableton Live or FL Studio at launch.",
          "Price: $249 once, or through iZotope’s subscription at $25 a month (Pro)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on iZotope’s product page, release notes, user guide and legal pages, read on 1 January 2027. Not hands-on tested by PromptQuorum, so sound quality is not rated."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is iZotope Nectar 5?",
        "content": [
          "**Nectar is iZotope’s channel strip for voices: tuning, compression, de-essing, EQ, reverb, delay, harmonies and related tools in one plug-in.** Nectar 5 adds Moments, the Serial Compressor, the Vocal Stabilizer and an Overview page. The full edition has 12 full modules, 2 mini-modules and 14 component plug-ins that also load on their own.",
          "iZotope has belonged to [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) since July 2026; before that it was part of Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The full edition costs $249; Elements costs $55.** A 10-day trial is offered."
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Website",
            "Details": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "Option": "Price",
            "Details": "$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 or Pro $25 a month"
          },
          {
            "Option": "Trial",
            "Details": "Free 10-day trial"
          },
          {
            "Option": "Platforms",
            "Details": "Mac and Windows (plug-in)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "Option": "Licence",
            "Details": "Proprietary, closed source; [licence agreement](https://izotope.com/pages/software-license-agreement) with Boris FX, Inc."
          }
        ],
        "note": "Prices are the US-dollar prices shown on izotope.com."
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Operating system:** macOS Sequoia 15.8, Tahoe 26.7 or Golden Gate 27.2; Windows 10 22H2 or Windows 11 (the product page says 26H2, the release notes 24H2).",
          "**Formats:** AU, AAX and VST3, 64-bit only; the ARA formats exist for Moments.",
          "**Moments hosts:** Logic Pro, Pro Tools, Cubase, Nuendo, Fender Studio Pro and REAPER (VST3); per the [user guide](https://docs.izotope.com/nectar5/docs/moments/), Logic Pro runs ARA under Rosetta on Apple silicon Macs, or on Intel Macs. At launch, Moments is not supported in Ableton Live or FL Studio, per [iZotope’s blog](https://izotope.com/community/blog/text-based-vocal-effects).",
          "**Edition:** Elements has the assistant and core controls, but no Moments, Breath Control or component plug-ins.",
          "**Intel Mac:** check iZotope’s current requirements for Moments and try it in the 10-day trial first."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up iZotope Nectar 5",
        "content": [
          "**The first steps, following the user guide:**"
        ],
        "numberedItems": [
          "Start the free 10-day trial or buy a licence and install Nectar 5.",
          "Add Nectar 5 to your vocal track.",
          "Click Assistant, choose One-Click and play the loudest part of the vocal; it listens for 8 seconds.",
          "Adjust the settings on the Overview page.",
          "For Moments, add Nectar 5 Moments to the clip as an ARA extension, wait for the transcription, select words and turn on an effect."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**iZotope’s release notes for 5.0.0 state:**"
        ],
        "items": [
          "**Mac:** macOS Sequoia 15.8, Tahoe 26.7 or Golden Gate 27.2; Intel and Apple silicon Macs.",
          "**Windows:** Windows 10 22H2 or Windows 11 24H2.",
          "**Formats:** AU, AAX and VST3, all 64-bit."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Transcription:** the user guide says it runs on your computer, and iZotope says Moments is fluent in dozens of languages.",
          "**Vocal Assistant:** analyses what plays through the plug-in and sets the chain; you can change every control afterwards.",
          "**No model choice:** the pages read describe built-in features, not loading your own models."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Echo on the last word.** Select the last word of a chorus and add a delay or reverb throw.",
          "**Lift one line.** Add a double or up to four-voice harmonies to a single phrase.",
          "**Radio edit.** Search the lyrics to find every expletive.",
          "**Punch-in.** Use the transcript to find the line to record again."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Moments loaded as a normal insert.** It then cannot hear the clip; add it as an ARA extension, per the [user guide](https://docs.izotope.com/nectar5/docs/moments/).",
          "**Sample rate mismatch.** If the clip and session rates differ, Moments shows words but cannot apply effects; convert one of them.",
          "**REAPER with the wrong format.** REAPER runs ARA through VST3 only.",
          "**Re-transcribing after corrections.** A new transcription replaces your corrected words; effects are kept."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What the Vendor Documents",
        "items": [
          "**Vocal Assistant.** One-click chain, or a Custom Flow where you set style, register, key, intensity, space and an acapella reference.",
          "**Moments.** Turns the vocal into lyrics on the timeline, on your computer per the user guide, and applies throws, delays, doubling, harmonies or pitch changes to chosen words.",
          "**Pitch.** Real-time correction, plus Melodyne essential for offline tuning.",
          "**Auto-Level and Vocal Unmask.** Level riding before processing, and making room for the voice in the backing track."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Local Processing and Data",
        "content": [
          "**Per the user guide, Moments transcription runs on your computer.** iZotope’s [analytics opt-in page](https://izotope.com/pages/analytics-opt-in) says: \"We do not collect, listen to, or upload your audio files or samples.\" It does list system details, crash logs and feature usage, and says you can switch Usage Data off in the Product Portal preferences. That page still names Native Instruments USA as the company.",
          "The [privacy policy](https://izotope.com/policies/privacy-policy), effective 1 December 2026, names Artel Software, Inc., a Florida company that operates the iZotope brand, as controller. It also lists audio content that users upload or transmit through its \"Services\", which it says may be used for research and development. It does not spell out whether that covers audio handled inside the plug-ins, so ask iZotope before working with confidential material."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Vocal producers in an ARA host** who want word-level effects without drawing automation.",
          "**Home recorders** who want a starting chain and are content with Elements.",
          "**People who want vocal tools inside the DAW**, including transcription that the user guide says runs on the computer."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[iZotope RX](/power-local-llm/izotope-rx-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Paid, closed source",
            "Key difference": "Audio repair editor and plug-ins"
          },
          {
            "Tool": "[iZotope Neoverb](/power-local-llm/izotope-neoverb-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Paid, closed source",
            "Key difference": "Reverb plug-in with a setup assistant"
          },
          {
            "Tool": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Free app that only splits stems"
          }
        ],
        "note": "Check current price, licence and platforms on each tool’s own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does Moments transcribe?",
            "a": "iZotope says dozens, and that it works best with English, Spanish, Portuguese, Italian, German, Russian, Japanese, French, Polish, Turkish, Dutch and Indonesian."
          },
          {
            "q": "Can owners of Nectar 4 upgrade?",
            "a": "Yes. iZotope says owners of Nectar 4 and earlier, including Elements, can sign in to see a loyalty price."
          },
          {
            "q": "Can the modules be used separately?",
            "a": "In the full edition, yes: 14 component plug-ins load on their own in your DAW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nectar 5 suits people who mix vocals in an ARA host and want an assistant plus word-level effects in one package. Use the 10-day trial to confirm that Moments runs in your DAW on your Mac or PC."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — product page, read 25 December 2026.",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — release notes: version numbers and dates.",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — user guide.",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[iZotope legal pages](https://izotope.com/policies/privacy-policy) — privacy policy, analytics page and licence agreement. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — report on the acquisition by Boris FX, July 2026.",
          "[Nectar 5 Moments guide](https://docs.izotope.com/nectar5/docs/moments/): transcription, DAW notes and notices, read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[iZotope RX](/power-local-llm/izotope-rx-review) — Audio repair editor and plug-ins",
          "[iZotope Neoverb](/power-local-llm/izotope-neoverb-review) — Reverb plug-in with a setup assistant",
          "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) — Free app that only splits stems",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "iZotope Nectar 5 Review: Vocal Effects on Single Words",
      "description": "iZotope Nectar 5 turns a vocal into lyrics on your computer, so you can add effects word by word. Setup, editions, prices and requirements explained.",
      "url": "https://www.promptquorum.com/power-local-llm/izotope-nectar-review",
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
      "about": [
        {
          "@type": "Thing",
          "name": "iZotope Nectar"
        },
        {
          "@type": "Thing",
          "name": "Boris FX"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/izotope-nectar-review"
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
          "name": "iZotope Nectar Review",
          "item": "https://www.promptquorum.com/power-local-llm/izotope-nectar-review"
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
    "title": "iZotope Nectar 5 Review: Vocal-Effekte auf einzelne Wörter",
    "seoTitle": "iZotope Nectar 5 Review: Vocal-Effekte auf einzelne Wörter",
    "intro": "iZotope Nectar 5 ist ein kostenpflichtiges Plug-in für die Gesangsproduktion auf Mac und Windows. Ein Assistent baut aus Ihrer Aufnahme eine Vocal-Kette, und die Vollversion bringt mit Moments Effekte auf Textbasis. Version 5.0.0 ist auf den 23. November 2026 datiert.",
    "metaDescription": "iZotope Nectar 5 macht Gesang auf Ihrem Rechner zu Text, sodass Sie Effekte Wort für Wort setzen. Einrichtung, Editionen, Preise und Anforderungen.",
    "twitterDescription": "Nectar 5 Review: Wörter im Songtext wählen und Effekte setzen. Einrichtung, Hosts, Editionen und Preise.",
    "audience": "Sänger, Produzenten und Podcaster, die wissen wollen, ob Nectar 5 lokal in ihrem Ablauf arbeitet und welche Edition passt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar Review",
    "targetKeywords": [
      "izotope nectar Test",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar lokale KI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**Mit Nectar 5 markieren Sie Wörter eines Gesangs wie Text und legen Effekte genau auf diese Wörter; laut iZotope läuft die Transkription auf Ihrem Rechner.** Die Funktion heißt Moments, gehört zur Vollversion und braucht eine DAW mit ARA. Ein Vocal-Assistent baut den Rest der Kette.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Nectar 5 in jeder DAW?",
        "answer": "Die Vocal-Effekte auf einzelne Wörter, Moments genannt, brauchen eine DAW mit ARA; das Haupt-Plug-in läuft in deutlich mehr DAWs. Für Moments nennt iZotope Logic Pro (auf Apple Silicon unter Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro und REAPER (VST3).",
        "bullets": [
          "Die Vollversion kostet $249, Elements $55.",
          "Elements enthält Moments nicht.",
          "Es gibt eine 10-Tage-Testversion."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Was ist iZotope Nectar 5?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "iZotope Nectar 5 einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung für lokale Modelle",
        "anchor": "local-models"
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
        "label": "Was der Hersteller dokumentiert",
        "anchor": "key-features"
      },
      {
        "label": "Lokale Verarbeitung und Daten",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es sich eignet",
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
            "text": "iZotope Nectar 5 ist eine Plug-in-Suite, die eine Gesangsaufnahme in Ihrer Musik- oder Videosoftware einrichtet und bearbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen es auf eine Stimmspur, spielen die Aufnahme ab, und es schlägt Einstellungen vor, die Sie selbst ändern können."
          }
        ],
        "items": [
          "Stand: Version 5.0.0 vom 23. November 2026, daher kein Warnhinweis für veraltete Software.",
          "Assistent: Laut iZotope analysiert Vocal Assistant den Klang und baut eine Kette; die FAQ nennt die Unterstützung KI-gestützt.",
          "Moments: textbasierte Effekte in ARA-Hosts; laut Handbuch läuft die Transkription auf Ihrem Rechner. Zum Start nicht in Ableton Live oder FL Studio.",
          "Preis: einmalig $249 oder über das Abo iZotope Pro für $25 im Monat."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Produktseite, Versionshinweise, Handbuch und Rechtstexte von iZotope, gelesen am 1. Januar 2027. Von PromptQuorum nicht selbst ausprobiert; der Klang wird daher nicht bewertet."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist iZotope Nectar 5?",
        "content": [
          "**Nectar ist iZotopes Channelstrip für Stimmen: Tonhöhe, Kompression, De-Essing, EQ, Hall, Delay, Harmonien und mehr in einem Plug-in.** Nectar 5 ergänzt Moments, den Serial Compressor, den Vocal Stabilizer und eine Overview-Seite. Die Vollversion hat 12 vollwertige Module, 2 Mini-Module und 14 Einzel-Plug-ins.",
          "iZotope gehört seit Juli 2026 zu [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope); zuvor war es Teil von Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Vollversion kostet $249, Elements $55.** Es gibt eine 10-Tage-Testversion."
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Angaben": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "Punkt": "Preis",
            "Angaben": "$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 oder Pro $25 im Monat"
          },
          {
            "Punkt": "Testversion",
            "Angaben": "Kostenlose 10-Tage-Testversion"
          },
          {
            "Punkt": "Plattformen",
            "Angaben": "Mac und Windows (Plug-in)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "Punkt": "Lizenz",
            "Angaben": "Proprietär, kein Quellcode; [Lizenzvertrag](https://izotope.com/pages/software-license-agreement) mit Boris FX, Inc."
          }
        ],
        "note": "Die Preise sind die auf izotope.com gezeigten US-Dollar-Preise; Preise in Deutschland können abweichen."
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Betriebssystem:** macOS Sequoia 15.8, Tahoe 26.7 oder Golden Gate 27.2; Windows 10 22H2 oder Windows 11 (Produktseite: 26H2, Versionshinweise: 24H2).",
          "**Formate:** AU, AAX und VST3, nur 64 Bit; die ARA-Formate dienen Moments.",
          "**Moments-Hosts:** Logic Pro, Pro Tools, Cubase, Nuendo, Fender Studio Pro und REAPER (VST3); laut [Handbuch](https://docs.izotope.com/nectar5/docs/moments/) läuft ARA in Logic Pro auf Apple-Chips unter Rosetta, oder auf Intel-Macs. Zum Start wird Moments laut [iZotope-Blog](https://izotope.com/community/blog/text-based-vocal-effects) in Ableton Live und FL Studio nicht unterstützt.",
          "**Edition:** Elements hat Assistent und Grundregler, aber weder Moments noch Breath Control noch Einzel-Plug-ins.",
          "**Intel-Mac:** Prüfen Sie die aktuellen Anforderungen von iZotope für Moments und testen Sie es zuerst in der 10-Tage-Testversion."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "iZotope Nectar 5 einrichten",
        "content": [
          "**Die ersten Schritte nach dem Handbuch:**"
        ],
        "numberedItems": [
          "10-Tage-Testversion starten oder Lizenz kaufen und Nectar 5 installieren.",
          "Nectar 5 auf die Gesangsspur legen.",
          "„Assistant“ anklicken, „One-Click“ wählen und die lauteste Stelle abspielen; er hört 8 Sekunden zu.",
          "Einstellungen auf der Overview-Seite anpassen.",
          "Für Moments „Nectar 5 Moments“ als ARA-Erweiterung auf den Clip legen, die Transkription abwarten, Wörter markieren und einen Effekt einschalten."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Die Versionshinweise zu 5.0.0 nennen:**"
        ],
        "items": [
          "**Mac:** macOS Sequoia 15.8, Tahoe 26.7 oder Golden Gate 27.2; Intel- und Apple-Chip-Macs.",
          "**Windows:** Windows 10 22H2 oder Windows 11 24H2.",
          "**Formate:** AU, AAX und VST3, alle 64-Bit."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung für lokale Modelle",
        "items": [
          "**Transkription:** Laut Handbuch läuft sie auf Ihrem Rechner; iZotope nennt Dutzende Sprachen.",
          "**Vocal Assistant:** analysiert, was durch das Plug-in läuft, und stellt die Kette ein; jeder Regler bleibt änderbar.",
          "**Keine Modellwahl:** Die gelesenen Seiten beschreiben eingebaute Funktionen, kein Laden eigener Modelle."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Echo auf dem letzten Wort.** Das letzte Wort des Refrains markieren und Delay- oder Hall-Throw setzen.",
          "**Eine Zeile hervorheben.** Dopplung oder bis zu vierstimmige Harmonien auf eine Phrase legen.",
          "**Radio-Edit.** Im Text nach Kraftausdrücken suchen.",
          "**Punch-in.** Im Transkript die Zeile finden, die neu aufgenommen werden soll."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Moments als normaler Insert.** Dann hört es den Clip nicht; laut [Handbuch](https://docs.izotope.com/nectar5/docs/moments/) als ARA-Erweiterung einfügen.",
          "**Abweichende Samplerate.** Passen Clip und Session nicht zusammen, zeigt Moments Wörter, wendet aber keine Effekte an; eine Seite konvertieren.",
          "**REAPER im falschen Format.** REAPER nutzt ARA nur über VST3.",
          "**Neu transkribieren nach Korrekturen.** Eine neue Transkription ersetzt korrigierte Wörter; Effekte bleiben."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was der Hersteller dokumentiert",
        "items": [
          "**Vocal Assistant.** Kette mit einem Klick oder ein Custom Flow mit Stil, Stimmlage, Tonart, Intensität, Raum und Acapella-Referenz.",
          "**Moments.** Macht aus dem Gesang Text auf der Timeline, laut Handbuch auf Ihrem Rechner, und legt Throws, Delays, Dopplungen, Harmonien oder Tonhöhenänderungen auf gewählte Wörter.",
          "**Pitch.** Korrektur in Echtzeit, dazu Melodyne essential für die Offline-Bearbeitung.",
          "**Auto-Level und Vocal Unmask.** Pegelausgleich vor der Bearbeitung und Platz für die Stimme im Playback."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Lokale Verarbeitung und Daten",
        "content": [
          "**Laut Handbuch läuft die Transkription von Moments auf Ihrem Rechner.** iZotopes [Analytics-Seite](https://izotope.com/pages/analytics-opt-in) sagt: \"We do not collect, listen to, or upload your audio files or samples.\" Sie führt allerdings Systemangaben, Absturzprotokolle und Funktionsnutzung auf; die Nutzungsdaten lassen sich in den Einstellungen des Product Portal abschalten. Die Seite nennt noch Native Instruments USA als Unternehmen.",
          "Die [Datenschutzerklärung](https://izotope.com/policies/privacy-policy), gültig ab 1. Dezember 2026, nennt Artel Software, Inc., ein Unternehmen aus Florida, das die Marke iZotope betreibt, als Verantwortlichen. Sie führt außerdem Audioinhalte auf, die Nutzer über die „Services“ hochladen oder übertragen und die laut Erklärung für Forschung und Entwicklung genutzt werden können. Ob das auch in den Plug-ins verarbeitetes Audio umfasst, wird nicht ausgeführt; fragen Sie bei vertraulichem Material vorher bei iZotope nach."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Vocal-Produzenten mit ARA-Host**, die Effekte auf einzelne Wörter ohne Automationsfahrten wollen.",
          "**Home-Recording-Nutzer**, denen eine Startkette und Elements reichen.",
          "**Wer Vocal-Werkzeuge direkt in der DAW will**, inklusive einer Transkription, die laut Handbuch auf dem Rechner läuft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[iZotope RX](/de/power-local-llm/izotope-rx-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig, proprietär",
            "Unterschied": "Audioreparatur: Editor und Plug-ins"
          },
          {
            "Werkzeug": "[iZotope Neoverb](/de/power-local-llm/izotope-neoverb-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig, proprietär",
            "Unterschied": "Hall-Plug-in mit Einrichtungsassistent"
          },
          {
            "Werkzeug": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Unterschied": "Kostenlose App nur für Stem-Trennung"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Werkzeugs."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen transkribiert Moments?",
            "a": "iZotope spricht von Dutzenden; am besten klappe es mit Englisch, Spanisch, Portugiesisch, Italienisch, Deutsch, Russisch, Japanisch, Französisch, Polnisch, Türkisch, Niederländisch und Indonesisch."
          },
          {
            "q": "Gibt es ein Upgrade von Nectar 4?",
            "a": "Ja. Laut iZotope sehen Besitzer von Nectar 4 und älter, auch Elements, nach der Anmeldung einen Treuepreis."
          },
          {
            "q": "Lassen sich die Module einzeln nutzen?",
            "a": "In der Vollversion ja: 14 Einzel-Plug-ins lassen sich separat in der DAW laden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Nectar 5 passt zu allen, die Gesang in einem ARA-Host mischen und Assistent plus Wort-für-Wort-Effekte in einem Paket wollen. Prüfen Sie mit der 10-Tage-Testversion, ob Moments in Ihrer DAW auf Ihrem Rechner läuft."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — Produktseite, gelesen am 25. Dezember 2026.",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — Versionshinweise: Versionsnummern und Daten.",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — Benutzerhandbuch.",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[Rechtstexte von iZotope](https://izotope.com/policies/privacy-policy) — Datenschutzerklärung, Analytics-Seite und Lizenzvertrag. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Bericht zur Übernahme durch Boris FX, Juli 2026.",
          "[Handbuch zu Nectar 5 Moments](https://docs.izotope.com/nectar5/docs/moments/): Transkription, DAW-Hinweise und Meldungen, gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[iZotope RX](/de/power-local-llm/izotope-rx-review) — Audioreparatur: Editor und Plug-ins",
          "[iZotope Neoverb](/de/power-local-llm/izotope-neoverb-review) — Hall-Plug-in mit Einrichtungsassistent",
          "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) — Kostenlose App nur für Stem-Trennung",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "title": "iZotope Nectar 5 Review: efectos de voz palabra a palabra",
    "seoTitle": "iZotope Nectar 5 Review: efectos de voz palabra a palabra",
    "intro": "iZotope Nectar 5 es un plug-in de pago para producir voces en Mac y Windows. Un asistente crea una cadena vocal a partir de tu grabación y la edición completa añade Moments, efectos basados en la letra. La versión 5.0.0 tiene fecha del 23 de noviembre de 2026.",
    "metaDescription": "iZotope Nectar 5 convierte la voz en letra en tu ordenador para aplicar efectos palabra a palabra. Instalación, ediciones, precios y requisitos.",
    "twitterDescription": "Nectar 5 Review: elige palabras en la letra y añade efectos. Instalación, hosts, ediciones y precios.",
    "audience": "Cantantes, productores y podcasters que quieren saber si Nectar 5 trabaja en local en su flujo y qué edición elegir.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar reseña",
    "targetKeywords": [
      "izotope nectar reseña",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar IA local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**Con Nectar 5 seleccionas palabras de una voz como texto y aplicas efectos justo a esas palabras; iZotope indica que la transcripción se ejecuta en tu ordenador.** La función se llama Moments, viene en la edición completa y necesita una DAW con ARA. Un asistente vocal construye el resto de la cadena.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Nectar 5 funciona en cualquier DAW?",
        "answer": "Los efectos de voz palabra a palabra, llamados Moments, necesitan un DAW con ARA; el plug-in principal admite muchos más. Para Moments, iZotope cita Logic Pro (con Rosetta en Apple silicon), Pro Tools, Cubase, Nuendo, Fender Studio Pro y REAPER (VST3).",
        "bullets": [
          "La edición completa cuesta $249 y Elements $55.",
          "Elements no incluye Moments.",
          "Hay una prueba de 10 días."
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
        "label": "¿Qué es iZotope Nectar 5?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Cómo instalar iZotope Nectar 5",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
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
        "label": "Lo que documenta el fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Procesamiento local y datos",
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
            "text": "iZotope Nectar 5 es un paquete de plug-ins que prepara y edita una voz grabada dentro de tu programa de música o vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Lo pones en la pista de voz, reproduces la grabación y propone ajustes que luego puedes cambiar."
          }
        ],
        "items": [
          "Versión 5.0.0, del 23 de noviembre de 2026, así que no corresponde aviso de proyecto abandonado.",
          "Asistente: iZotope dice que Vocal Assistant analiza el sonido y crea una cadena; su FAQ lo describe como ayuda con IA.",
          "Moments: efectos según la letra en hosts ARA; según el manual, la transcripción se ejecuta en tu ordenador. En el lanzamiento, no en Ableton Live ni FL Studio.",
          "Precio: $249 en un pago o con la suscripción iZotope Pro por $25 al mes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la página del producto, las notas de versión, el manual y las páginas legales de iZotope, leídos el 1 de enero de 2027. PromptQuorum no lo ha probado en la práctica, así que no valora el sonido."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es iZotope Nectar 5?",
        "content": [
          "**Nectar es la tira de canal de iZotope para voces: afinación, compresión, de-esser, ecualizador, reverberación, delay, armonías y más en un plug-in.** Nectar 5 añade Moments, Serial Compressor, Vocal Stabilizer y una página Overview. La edición completa tiene 12 módulos completos, 2 minimódulos y 14 plug-ins individuales.",
          "iZotope pertenece a [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julio de 2026; antes formaba parte de Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La edición completa cuesta $249 y Elements $55.** Hay una prueba de 10 días."
        ],
        "columns": [
          "Dato",
          "Detalles"
        ],
        "rows": [
          {
            "Dato": "Sitio web",
            "Detalles": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "Dato": "Precio",
            "Detalles": "$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 o Pro $25 al mes"
          },
          {
            "Dato": "Prueba",
            "Detalles": "Prueba gratuita de 10 días"
          },
          {
            "Dato": "Plataformas",
            "Detalles": "Mac y Windows (plug-in)"
          },
          {
            "Dato": "Política de privacidad",
            "Detalles": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "Dato": "Licencia",
            "Detalles": "Propietaria, sin código fuente; [contrato de licencia](https://izotope.com/pages/software-license-agreement) con Boris FX, Inc."
          }
        ],
        "note": "Los precios son los que izotope.com muestra en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales."
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Sistema:** macOS Sequoia 15.8, Tahoe 26.7 o Golden Gate 27.2; Windows 10 22H2 o Windows 11 (la página del producto dice 26H2 y las notas de versión 24H2).",
          "**Formatos:** AU, AAX y VST3, solo 64 bits; los formatos ARA son para Moments.",
          "**Hosts para Moments:** Logic Pro, Pro Tools, Cubase, Nuendo, Fender Studio Pro y REAPER (VST3); según el [manual](https://docs.izotope.com/nectar5/docs/moments/), Logic Pro ejecuta ARA con Rosetta en Macs con chip de Apple, o en Macs Intel. En el lanzamiento, Moments no es compatible con Ableton Live ni FL Studio, según el [blog de iZotope](https://izotope.com/community/blog/text-based-vocal-effects).",
          "**Edición:** Elements trae el asistente y los controles básicos, pero no Moments, Breath Control ni los plug-ins individuales.",
          "**Mac Intel:** consulta los requisitos actuales de iZotope para Moments y pruébalo antes con la prueba de 10 días."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar iZotope Nectar 5",
        "content": [
          "**Los primeros pasos según el manual:**"
        ],
        "numberedItems": [
          "Inicia la prueba de 10 días o compra una licencia e instala Nectar 5.",
          "Añade Nectar 5 a la pista de voz.",
          "Pulsa Assistant, elige One-Click y reproduce la parte más fuerte; escucha 8 segundos.",
          "Ajusta los controles en la página Overview.",
          "Para Moments, añade Nectar 5 Moments al clip como extensión ARA, espera la transcripción, selecciona palabras y activa un efecto."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Las notas de la versión 5.0.0 indican:**"
        ],
        "items": [
          "**Mac:** macOS Sequoia 15.8, Tahoe 26.7 o Golden Gate 27.2; Macs Intel y con chip de Apple.",
          "**Windows:** Windows 10 22H2 o Windows 11 24H2.",
          "**Formatos:** AU, AAX y VST3, todos de 64 bits."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "**Transcripción:** según el manual se ejecuta en tu ordenador; iZotope habla de decenas de idiomas.",
          "**Vocal Assistant:** analiza lo que suena en el plug-in y ajusta la cadena; puedes cambiar cada control.",
          "**Sin elección de modelo:** las páginas leídas describen funciones integradas, no cargar modelos propios."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Eco en la última palabra.** Selecciona la última palabra del estribillo y añade un throw de delay o reverb.",
          "**Realzar una línea.** Añade un doble o armonías de hasta cuatro voces a una frase.",
          "**Edición para radio.** Busca palabrotas en la letra.",
          "**Punch-in.** Usa la transcripción para localizar la línea a regrabar."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Moments como insert normal.** Así no oye el clip; añádelo como extensión ARA, según el [manual](https://docs.izotope.com/nectar5/docs/moments/).",
          "**Frecuencia de muestreo distinta.** Moments muestra las palabras pero no aplica efectos; convierte el clip o la sesión.",
          "**REAPER con otro formato.** REAPER usa ARA solo con VST3.",
          "**Volver a transcribir tras corregir.** La nueva transcripción sustituye tus correcciones; los efectos se conservan."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Lo que documenta el fabricante",
        "items": [
          "**Vocal Assistant.** Cadena en un clic o un Custom Flow con estilo, registro, tonalidad, intensidad, espacio y referencia a capela.",
          "**Moments.** Convierte la voz en letra sobre la línea de tiempo, en tu ordenador según el manual, y aplica throws, delays, dobles, armonías o cambios de tono a las palabras elegidas.",
          "**Pitch.** Corrección en tiempo real y Melodyne essential para afinar fuera del tiempo real.",
          "**Auto-Level y Vocal Unmask.** Nivela antes del procesado y abre hueco a la voz en la base."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Procesamiento local y datos",
        "content": [
          "**Según el manual, la transcripción de Moments se ejecuta en tu ordenador.** La [página de analítica](https://izotope.com/pages/analytics-opt-in) de iZotope dice: \"We do not collect, listen to, or upload your audio files or samples.\" Sí menciona datos del sistema, informes de fallos y uso de funciones, y los datos de uso se pueden desactivar en las preferencias de Product Portal. Esa página aún nombra a Native Instruments USA como empresa.",
          "La [política de privacidad](https://izotope.com/policies/privacy-policy), en vigor desde el 1 de diciembre de 2026, nombra como responsable a Artel Software, Inc., una empresa de Florida que gestiona la marca iZotope. También menciona el contenido de audio que los usuarios suben o transmiten a través de sus \"Services\", que según la política puede usarse para investigación y desarrollo. No aclara si incluye el audio tratado dentro de los plug-ins, así que pregunta a iZotope antes de trabajar con material confidencial."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Productores de voz con un host ARA** que quieren efectos por palabra sin dibujar automatizaciones.",
          "**Quien graba en casa** y se conforma con una cadena inicial y Elements.",
          "**Quien quiera herramientas vocales dentro de la DAW**, con una transcripción que según el manual se ejecuta en el ordenador."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[iZotope RX](/es/power-local-llm/izotope-rx-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago, propietario",
            "Diferencia principal": "Reparación de audio: editor y plug-ins"
          },
          {
            "Herramienta": "[iZotope Neoverb](/es/power-local-llm/izotope-neoverb-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago, propietario",
            "Diferencia principal": "Plug-in de reverberación con asistente"
          },
          {
            "Herramienta": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App gratuita solo para separar pistas"
          }
        ],
        "note": "Comprueba precio, licencia y plataformas en la página de cada herramienta."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas transcribe Moments?",
            "a": "iZotope habla de decenas y dice que funciona mejor en inglés, español, portugués, italiano, alemán, ruso, japonés, francés, polaco, turco, neerlandés e indonesio."
          },
          {
            "q": "¿Se puede actualizar desde Nectar 4?",
            "a": "Sí. Según iZotope, los propietarios de Nectar 4 o anteriores, incluido Elements, ven un precio de fidelidad al iniciar sesión."
          },
          {
            "q": "¿Se usan los módulos por separado?",
            "a": "En la edición completa sí: 14 plug-ins individuales se cargan aparte en el DAW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Nectar 5 encaja con quienes mezclan voces en un host ARA y quieren un asistente y efectos palabra a palabra en un solo paquete. Con la prueba de 10 días puedes confirmar que Moments funciona en tu DAW y tu equipo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — página de producto, leída el 25 de diciembre de 2026.",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — notas de versión: números y fechas.",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — manual de usuario.",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[Textos legales de iZotope](https://izotope.com/policies/privacy-policy) — política de privacidad, página de analíticas y contrato de licencia. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — noticia sobre la compra por Boris FX, julio de 2026.",
          "[Manual de Nectar 5 Moments](https://docs.izotope.com/nectar5/docs/moments/): transcripción, notas de DAW y avisos, leído el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[iZotope RX](/es/power-local-llm/izotope-rx-review) — Reparación de audio: editor y plug-ins",
          "[iZotope Neoverb](/es/power-local-llm/izotope-neoverb-review) — Plug-in de reverberación con asistente",
          "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — App gratuita solo para separar pistas",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "title": "iZotope Nectar 5 Review : effets vocaux mot par mot",
    "seoTitle": "iZotope Nectar 5 Review : effets vocaux mot par mot",
    "intro": "iZotope Nectar 5 est un plug-in payant de production vocale pour Mac et Windows. Un assistant construit une chaîne vocale à partir de votre prise, et l’édition complète ajoute Moments, des effets pilotés par les paroles. La version 5.0.0 est datée du 23 novembre 2026.",
    "metaDescription": "iZotope Nectar 5 transforme la voix en paroles sur votre ordinateur pour poser des effets mot par mot. Installation, éditions, prix et configuration.",
    "twitterDescription": "Nectar 5 Review : choisissez des mots dans les paroles et ajoutez des effets. Installation, hôtes, éditions et prix.",
    "audience": "Chanteurs, producteurs et podcasteurs qui veulent savoir si Nectar 5 travaille en local et quelle édition choisir.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar avis",
    "targetKeywords": [
      "izotope nectar avis",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar IA locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**Avec Nectar 5, vous sélectionnez des mots d’une voix comme du texte et appliquez des effets à ces mots précis ; iZotope indique que la transcription s’exécute sur votre ordinateur.** La fonction s’appelle Moments, fait partie de l’édition complète et exige une DAW compatible ARA. Un assistant vocal construit le reste de la chaîne.",
    "quickAnswerTop": {
      "fr": {
        "question": "Nectar 5 fonctionne-t-il dans toutes les DAW ?",
        "answer": "Les effets vocaux mot par mot, appelés Moments, demandent un DAW compatible ARA ; le plug-in principal en prend en charge bien davantage. Pour Moments, iZotope cite Logic Pro (sous Rosetta sur Apple silicon), Pro Tools, Cubase, Nuendo, Fender Studio Pro et REAPER (VST3).",
        "bullets": [
          "L’édition complète coûte $249, Elements $55.",
          "Elements n’inclut pas Moments.",
          "Un essai de 10 jours est proposé."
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
        "label": "Qu’est-ce que iZotope Nectar 5 ?",
        "anchor": "what-is"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Installer iZotope Nectar 5",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Ce que documente l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Traitement local et données",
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
            "text": "iZotope Nectar 5 est une suite de plug-ins qui règle et retouche une voix enregistrée dans votre logiciel de musique ou de vidéo."
          },
          {
            "type": "plain-terms",
            "text": "Vous le placez sur la piste voix, lancez la lecture, et il propose des réglages que vous pouvez modifier."
          }
        ],
        "items": [
          "Version 5.0.0 du 23 novembre 2026 : aucun avertissement de logiciel délaissé.",
          "Assistant : selon iZotope, Vocal Assistant analyse le son et construit une chaîne ; la FAQ parle d’assistance par IA.",
          "Moments : effets pilotés par les paroles dans les hôtes ARA ; selon le manuel, la transcription s’exécute sur votre ordinateur. Pas dans Ableton Live ni FL Studio au lancement.",
          "Prix : $249 à l’achat ou via l’abonnement iZotope Pro à $25 par mois."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après la page produit, les notes de version, le manuel et les pages juridiques d’iZotope, lus le 1er janvier 2027. Non testé en pratique par PromptQuorum ; le rendu sonore n’est donc pas noté."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que iZotope Nectar 5 ?",
        "content": [
          "**Nectar est la tranche de console vocale d’iZotope : justesse, compression, de-esser, égalisation, réverbération, delay, harmonies et plus dans un plug-in.** Nectar 5 ajoute Moments, le Serial Compressor, le Vocal Stabilizer et une page Overview. L’édition complète compte 12 modules complets, 2 mini-modules et 14 plug-ins séparés.",
          "iZotope appartient à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) depuis juillet 2026 ; auparavant, il faisait partie de Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**L’édition complète coûte $249, Elements $55.** Un essai de 10 jours est proposé."
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Détails": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "Élément": "Prix",
            "Détails": "$249 (Nectar 5) ; $55 (Nectar 5 Elements) ; iZotope Plus $15 ou Pro $25 par mois"
          },
          {
            "Élément": "Essai",
            "Détails": "Essai gratuit de 10 jours"
          },
          {
            "Élément": "Plateformes",
            "Détails": "Mac et Windows (plug-in)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "Élément": "Licence",
            "Détails": "Propriétaire, code fermé ; [contrat de licence](https://izotope.com/pages/software-license-agreement) avec Boris FX, Inc."
          }
        ],
        "note": "Les prix sont ceux qu’affiche izotope.com en dollars américains ; les prix en France peuvent varier."
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Système :** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2 ; Windows 10 22H2 ou Windows 11 (26H2 selon la page produit, 24H2 selon les notes de version).",
          "**Formats :** AU, AAX et VST3, en 64 bits uniquement ; les formats ARA servent à Moments.",
          "**Hôtes Moments :** Logic Pro, Pro Tools, Cubase, Nuendo, Fender Studio Pro et REAPER (VST3) ; selon le [manuel](https://docs.izotope.com/nectar5/docs/moments/), Logic Pro exécute ARA sous Rosetta sur les Mac à puce Apple, ou sur les Mac Intel. Au lancement, Moments n’est pas pris en charge dans Ableton Live ni FL Studio, selon le [blog d’iZotope](https://izotope.com/community/blog/text-based-vocal-effects).",
          "**Édition :** Elements comprend l’assistant et les réglages de base, sans Moments, Breath Control ni plug-ins séparés.",
          "**Mac Intel :** vérifiez la configuration actuelle d’iZotope pour Moments et essayez-le d’abord avec l’essai de 10 jours."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer iZotope Nectar 5",
        "content": [
          "**Les premiers pas selon le manuel :**"
        ],
        "numberedItems": [
          "Lancer l’essai de 10 jours ou acheter une licence, puis installer Nectar 5.",
          "Ajouter Nectar 5 à la piste voix.",
          "Cliquer sur Assistant, choisir One-Click et lire le passage le plus fort ; il écoute 8 secondes.",
          "Ajuster les réglages sur la page Overview.",
          "Pour Moments, ajouter Nectar 5 Moments au clip comme extension ARA, attendre la transcription, sélectionner des mots et activer un effet."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Les notes de la version 5.0.0 indiquent :**"
        ],
        "items": [
          "**Mac :** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2 ; Mac Intel et puce Apple.",
          "**Windows :** Windows 10 22H2 ou Windows 11 24H2.",
          "**Formats :** AU, AAX et VST3, tous en 64 bits."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Transcription :** selon le manuel, elle s’exécute sur votre ordinateur ; iZotope annonce des dizaines de langues.",
          "**Vocal Assistant :** analyse ce qui passe dans le plug-in et règle la chaîne ; chaque contrôle reste modifiable.",
          "**Pas de choix de modèle :** les pages lues décrivent des fonctions intégrées, sans chargement de modèles personnels."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Écho sur le dernier mot.** Sélectionner le dernier mot d’un refrain et ajouter un throw de delay ou de réverbe.",
          "**Soulever une ligne.** Ajouter un doublage ou des harmonies jusqu’à 4 voix sur une phrase.",
          "**Version radio.** Chercher les gros mots dans les paroles.",
          "**Punch-in.** Repérer dans la transcription la ligne à réenregistrer."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Moments en insert ordinaire.** Il n’entend alors pas le clip ; l’ajouter en extension ARA, selon le [manuel](https://docs.izotope.com/nectar5/docs/moments/).",
          "**Fréquences d’échantillonnage différentes.** Moments affiche les mots mais n’applique pas d’effets ; convertir le clip ou la session.",
          "**REAPER au mauvais format.** REAPER n’utilise ARA qu’en VST3.",
          "**Retranscrire après correction.** La nouvelle transcription remplace vos mots corrigés ; les effets restent."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que documente l’éditeur",
        "items": [
          "**Vocal Assistant.** Chaîne en un clic ou Custom Flow avec style, tessiture, tonalité, intensité, espace et référence a cappella.",
          "**Moments.** Transforme la voix en paroles sur la timeline, sur votre ordinateur selon le manuel, et applique throws, delays, doublages, harmonies ou changements de hauteur aux mots choisis.",
          "**Pitch.** Correction en temps réel, avec Melodyne essential pour la retouche hors temps réel.",
          "**Auto-Level et Vocal Unmask.** Nivellement avant traitement et place faite à la voix dans l’instrumental."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Traitement local et données",
        "content": [
          "**Selon le manuel, la transcription de Moments s’exécute sur votre ordinateur.** La [page analytics](https://izotope.com/pages/analytics-opt-in) d’iZotope indique : \"We do not collect, listen to, or upload your audio files or samples.\" Elle cite en revanche des données système, des rapports de plantage et l’usage des fonctions, désactivables (Usage Data) dans les préférences de Product Portal. Cette page nomme encore Native Instruments USA comme société.",
          "La [politique de confidentialité](https://izotope.com/policies/privacy-policy), en vigueur au 1er décembre 2026, désigne comme responsable Artel Software, Inc., société de Floride qui exploite la marque iZotope. Elle mentionne aussi les contenus audio que les utilisateurs envoient ou transmettent via ses « Services », qui peuvent selon elle servir à la recherche et au développement. Elle ne précise pas si cela couvre l’audio traité dans les plug-ins : interrogez iZotope avant de travailler sur des documents confidentiels."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Producteurs vocaux équipés d’un hôte ARA** qui veulent des effets par mot sans tracer d’automation.",
          "**Home studistes** à qui une chaîne de départ et Elements suffisent.",
          "**Ceux qui veulent des outils vocaux dans la DAW**, avec une transcription qui, selon le manuel, s’exécute sur l’ordinateur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[iZotope RX](/fr/power-local-llm/izotope-rx-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant, propriétaire",
            "Différence principale": "Réparation audio : éditeur et plug-ins"
          },
          {
            "Outil": "[iZotope Neoverb](/fr/power-local-llm/izotope-neoverb-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant, propriétaire",
            "Différence principale": "Plug-in de réverbération avec assistant"
          },
          {
            "Outil": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application gratuite de séparation de pistes"
          }
        ],
        "note": "Vérifiez prix, licence et plateformes sur la page de chaque outil."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues Moments transcrit-il ?",
            "a": "iZotope en annonce des dizaines et dit que l’anglais, l’espagnol, le portugais, l’italien, l’allemand, le russe, le japonais, le français, le polonais, le turc, le néerlandais et l’indonésien donnent les meilleurs résultats."
          },
          {
            "q": "Peut-on passer de Nectar 4 à Nectar 5 ?",
            "a": "Oui. Selon iZotope, les détenteurs de Nectar 4 ou antérieur, Elements compris, voient un tarif fidélité après connexion."
          },
          {
            "q": "Les modules s’utilisent-ils séparément ?",
            "a": "Dans l’édition complète, oui : 14 plug-ins se chargent séparément dans la DAW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nectar 5 convient à ceux qui mixent des voix dans un hôte ARA et veulent un assistant et des effets mot par mot dans un seul ensemble. L’essai de 10 jours permet de vérifier que Moments fonctionne dans votre DAW sur votre machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — page produit, consultée le 25 décembre 2026.",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — notes de version : numéros et dates.",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — manuel utilisateur.",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[Pages juridiques d’iZotope](https://izotope.com/policies/privacy-policy) — politique de confidentialité, page de statistiques et contrat de licence. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — article sur le rachat par Boris FX, juillet 2026.",
          "[Manuel de Nectar 5 Moments](https://docs.izotope.com/nectar5/docs/moments/) : transcription, notes DAW et messages, lu le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[iZotope RX](/fr/power-local-llm/izotope-rx-review) — Réparation audio : éditeur et plug-ins",
          "[iZotope Neoverb](/fr/power-local-llm/izotope-neoverb-review) — Plug-in de réverbération avec assistant",
          "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — Application gratuite de séparation de pistes",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "title": "iZotope Nectar 5レビュー：歌声の単語ごとに効果",
    "seoTitle": "iZotope Nectar 5レビュー：歌声の単語ごとに効果",
    "intro": "iZotope Nectar 5はMacとWindows向けの有料ボーカル制作プラグインです。録音からボーカルチェーンを組むアシスタントを備え、上位版には歌詞ベースでエフェクトをかけるMomentsが加わります。バージョン5.0.0の日付は2026年11月23日です。",
    "metaDescription": "iZotope Nectar 5は歌声をパソコン上で歌詞に変換し、単語ごとに効果をかけられます。導入、エディション、価格、動作条件を解説。",
    "twitterDescription": "Nectar 5レビュー：歌詞の単語を選んで効果を追加。導入、対応ホスト、価格。",
    "audience": "Nectar 5が手元の環境でローカルに動くか、どのエディションを選ぶべきかを知りたい歌い手、制作者、ポッドキャスター。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar レビュー",
    "targetKeywords": [
      "izotope nectar レビュー",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar ローカルAI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**Nectar 5では歌声の単語をテキストのように選び、その単語だけに効果をかけられます。iZotopeによると文字起こしはパソコン上で実行されます。** この機能はMomentsといい、フル版に含まれ、ARA対応のDAWが必要です。残りのチェーンはボーカルアシスタントが組み立てます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Nectar 5はどのDAWでも使えますか？",
        "answer": "単語ごとに効果をかけるMomentsにはARA対応DAWが必要で、本体プラグインはより多くのDAWで使えます。iZotopeはMoments対応としてLogic Pro（Apple siliconではRosetta）、Pro Tools、Cubase、Nuendo、Fender Studio Pro、REAPER（VST3）を挙げています。",
        "bullets": [
          "上位版は$249、Elementsは$55。",
          "ElementsにMomentsは含まれません。",
          "10日間の体験版があります。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "iZotope Nectar 5とは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "インストール前に確認すること",
        "anchor": "before-you-install"
      },
      {
        "label": "iZotope Nectar 5の導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "メーカーの公式情報にある機能",
        "anchor": "key-features"
      },
      {
        "label": "ローカル処理とデータの扱い",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替",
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
            "text": "iZotope Nectar 5は、音楽や映像のソフト内で録音した声の設定と編集を行うプラグイン群です。"
          },
          {
            "type": "plain-terms",
            "text": "ボーカルトラックに挿して再生すると設定案が出て、あとから自分で調整できます。"
          }
        ],
        "items": [
          "バージョン5.0.0は2026年11月23日付のため、更新停滞の警告は対象外です。",
          "アシスタント：Vocal Assistantは音を解析してチェーンを組むとされ、FAQはAIによる支援と説明しています。",
          "Moments：ARAホストで歌詞ベースの効果。マニュアルによると文字起こしはパソコン上で実行されます。発売時点ではAbleton LiveとFL Studioは非対応です。",
          "価格：買い切り$249、またはサブスクiZotope Pro（月$25）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月1日に読んだiZotopeの製品ページ、リリースノート、マニュアル、法的ページに基づきます。PromptQuorumは実機で試していないため、音質は評価していません。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "iZotope Nectar 5とは",
        "content": [
          "**Nectarはボーカル用のチャンネルストリップで、ピッチ補正、コンプ、ディエッサー、EQ、リバーブ、ディレイ、ハーモニーなどを1つのプラグインにまとめています。** Nectar 5ではMoments、Serial Compressor、Vocal Stabilizer、Overviewページが追加されました。上位版は12のフルモジュール、2つのミニモジュール、14の単体プラグインを備えます。",
          "iZotopeは2026年7月から[Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)の傘下です。それ以前はNative Instrumentsの一部でした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**上位版は$249、Elementsは$55。** 10日間の体験版があります。"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "内容": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "項目": "価格",
            "内容": "$249（Nectar 5）、$55（Nectar 5 Elements）、iZotope Plus月$15またはPro月$25"
          },
          {
            "項目": "体験版",
            "内容": "10日間の無料体験版"
          },
          {
            "項目": "対応環境",
            "内容": "Mac・Windows（プラグイン）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "項目": "ライセンス",
            "内容": "プロプライエタリ（非公開ソース）。[使用許諾契約](https://izotope.com/pages/software-license-agreement)の相手はBoris FX, Inc."
          }
        ],
        "note": "価格はizotope.comの米ドル表示です。価格は地域や販売店により異なります。"
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "インストール前に確認すること",
        "items": [
          "**OS：**macOS Sequoia 15.8、Tahoe 26.7、Golden Gate 27.2。Windows 10 22H2またはWindows 11（製品ページは26H2、リリースノートは24H2）。",
          "**形式：**AU、AAX、VST3（64ビットのみ）。ARA形式はMoments用です。",
          "**Momentsの対応ホスト：** Logic Pro、Pro Tools、Cubase、Nuendo、Fender Studio Pro、REAPER（VST3）。[マニュアル](https://docs.izotope.com/nectar5/docs/moments/)によると、Logic ProのARAはAppleシリコンではRosetta、またはIntel Macで動作します。[iZotopeのブログ](https://izotope.com/community/blog/text-based-vocal-effects)によると、発売時点でMomentsはAbleton LiveとFL Studioに対応していません。",
          "**エディション：**Elementsはアシスタントと基本操作のみで、Moments、Breath Control、単体プラグインは含まれません。",
          "**Intel Mac：** Momentsの最新の動作条件をiZotopeで確認し、先に10日間の試用版で試してください。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "iZotope Nectar 5の導入手順",
        "content": [
          "**マニュアルに沿った最初の手順です。**"
        ],
        "numberedItems": [
          "10日間の試用版を始めるかライセンスを購入し、Nectar 5をインストール。",
          "ボーカルトラックにNectar 5を挿入。",
          "Assistantを押してOne-Clickを選び、いちばん大きい箇所を再生（8秒間聴き取ります）。",
          "Overviewページで設定を調整。",
          "MomentsはクリップにARA拡張として追加し、文字起こしを待って単語を選び、効果をオンにします。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**5.0.0のリリースノートの記載です。**"
        ],
        "items": [
          "**Mac：** macOS Sequoia 15.8、Tahoe 26.7、Golden Gate 27.2。IntelとAppleシリコン。",
          "**Windows：** Windows 10 22H2、Windows 11 24H2。",
          "**形式：** AU、AAX、VST3（すべて64ビット）。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**文字起こし：** マニュアルによるとパソコン上で実行。iZotopeは数十の言語に対応するとしています。",
          "**Vocal Assistant：** プラグインを通る音を分析してチェーンを設定。すべての操作子は後から変更できます。",
          "**モデルの選択はなし：** 読んだページは内蔵機能の説明で、独自モデルの読み込みは扱っていません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**最後の単語にエコー。** サビの最後の単語を選び、ディレイやリバーブを飛ばします。",
          "**1行を引き立てる。** フレーズにダブリングや最大4声のハーモニーを追加。",
          "**放送用の編集。** 歌詞から不適切な語を検索。",
          "**パンチイン。** 文字起こしで録り直す行を探します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Momentsを通常のインサートで読み込む。** クリップを聴けません。[マニュアル](https://docs.izotope.com/nectar5/docs/moments/)のとおりARA拡張として追加します。",
          "**サンプルレートの不一致。** 単語は出ても効果がかかりません。どちらかを変換します。",
          "**REAPERで別形式を使う。** REAPERのARAはVST3のみです。",
          "**修正後の再文字起こし。** 修正した単語は置き換わります（効果は残ります）。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "メーカーの公式情報にある機能",
        "items": [
          "**Vocal Assistant。**ワンクリックでチェーンを作成。Custom Flowではスタイル、声域、キー、強さ、空間、アカペラの参照音源を指定できます。",
          "**Moments。** 歌声をタイムライン上の歌詞にし（マニュアルによるとパソコン上で処理）、選んだ単語にスロー、ディレイ、ダブリング、ハーモニー、ピッチ変更をかけます。",
          "**Pitch。**リアルタイム補正。オフライン編集用のMelodyne essentialも付属します。",
          "**Auto-LevelとVocal Unmask。**処理前の音量調整と、伴奏内で声の居場所を作る機能です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ローカル処理とデータの扱い",
        "content": [
          "**マニュアルによると、Momentsの文字起こしはパソコン上で実行されます。** iZotopeの[アナリティクスのページ](https://izotope.com/pages/analytics-opt-in)には\"We do not collect, listen to, or upload your audio files or samples.\"とあります。ただしシステム情報、クラッシュログ、機能の利用状況は挙げられており、利用データはProduct Portalの設定でオフにできます。同ページは会社名をまだNative Instruments USAとしています。",
          "2026年12月1日発効の[プライバシーポリシー](https://izotope.com/policies/privacy-policy)は、iZotopeブランドを運営するフロリダ州の企業Artel Software, Inc.を管理者としています。また、利用者が「Services」を通じてアップロードまたは送信する音声コンテンツも挙げ、研究開発に使う場合があるとしています。プラグイン内で処理する音声が含まれるかは明記されていないため、機密素材を扱う前にiZotopeへ確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ARA対応ホストを使う制作者**で、オートメーションを描かずに単語単位の演出をしたい人。",
          "**宅録ユーザー**で、出発点のチェーンとElementsで足りる人。",
          "**DAWの中でボーカル処理を完結したい人。** マニュアルによると文字起こしもパソコン上で実行されます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "ツール",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[iZotope RX](/ja/power-local-llm/izotope-rx-review)",
            "対応OS": "Mac, Windows",
            "価格・ライセンス": "有料・非公開ソース",
            "主な違い": "音声修復エディターとプラグイン"
          },
          {
            "ツール": "[iZotope Neoverb](/ja/power-local-llm/izotope-neoverb-review)",
            "対応OS": "Mac, Windows",
            "価格・ライセンス": "有料・非公開ソース",
            "主な違い": "設定アシスタント付きリバーブ"
          },
          {
            "ツール": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応OS": "Windows, Mac, Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "ステム分離に特化した無料アプリ"
          }
        ],
        "note": "価格、ライセンス、対応環境は各ツールのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Momentsはどの言語を文字起こしできますか？",
            "a": "iZotopeは数十言語としています。英語、スペイン語、ポルトガル語、イタリア語、ドイツ語、ロシア語、日本語、フランス語、ポーランド語、トルコ語、オランダ語、インドネシア語が特に良好とのことです。"
          },
          {
            "q": "Nectar 4からアップグレードできますか？",
            "a": "はい。iZotopeによると、Elementsを含むNectar 4以前の所有者はログインすると優待価格を確認できます。"
          },
          {
            "q": "モジュールは単体で使えますか？",
            "a": "上位版では14の単体プラグインをDAWに個別に挿せます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Nectar 5はARAホストで歌声を仕上げ、アシスタントと単語単位の効果を一つにまとめたい人に向いています。10日間の試用版で、自分のDAWと端末でMomentsが動くか確かめられます。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — 製品ページ（2026年12月25日確認）。",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — リリースノート（バージョンと日付）。",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — ユーザーガイド。",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[iZotopeの法的ページ](https://izotope.com/policies/privacy-policy) — プライバシーポリシー、分析データのページ、使用許諾契約。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FXによる買収の報道（2026年7月）。",
          "[Nectar 5 Momentsマニュアル](https://docs.izotope.com/nectar5/docs/moments/)：文字起こし、DAW別の注意、通知（2027年1月1日閲覧）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[iZotope RX](/ja/power-local-llm/izotope-rx-review) — 音声修復エディターとプラグイン",
          "[iZotope Neoverb](/ja/power-local-llm/izotope-neoverb-review) — 設定アシスタント付きリバーブ",
          "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review) — ステム分離に特化した無料アプリ",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールのカタログ。"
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
    "title": "iZotope Nectar 5 Review: efeitos na voz por palavra",
    "seoTitle": "iZotope Nectar 5 Review: efeitos na voz por palavra",
    "intro": "O iZotope Nectar 5 é um plug-in pago de produção vocal para Mac e Windows. Um assistente monta uma cadeia vocal a partir da sua gravação, e a edição completa traz o Moments, com efeitos guiados pela letra. A versão 5.0.0 tem data de 23 de novembro de 2026.",
    "metaDescription": "O iZotope Nectar 5 transforma a voz em letra no seu computador para aplicar efeitos palavra por palavra. Instalação, edições, preços e requisitos.",
    "twitterDescription": "Nectar 5 Review: escolha palavras na letra e adicione efeitos. Instalação, hosts, edições e preços.",
    "audience": "Cantores, produtores e podcasters que querem saber se o Nectar 5 roda localmente no seu fluxo e qual edição escolher.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar análise",
    "targetKeywords": [
      "izotope nectar análise",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar IA local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**Com o Nectar 5 você seleciona palavras de um vocal como texto e aplica efeitos exatamente nelas; a iZotope informa que a transcrição roda no seu computador.** O recurso se chama Moments, vem na edição completa e exige uma DAW com ARA. Um assistente vocal monta o resto da cadeia.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Nectar 5 funciona em qualquer DAW?",
        "answer": "Os efeitos na voz por palavra, chamados Moments, exigem uma DAW com ARA; o plug-in principal funciona em bem mais DAWs. Para Moments, a iZotope cita Logic Pro (com Rosetta no Apple silicon), Pro Tools, Cubase, Nuendo, Fender Studio Pro e REAPER (VST3).",
        "bullets": [
          "A edição completa custa $249 e a Elements, $55.",
          "A Elements não inclui o Moments.",
          "Há um teste de 10 dias."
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
        "label": "O que é o iZotope Nectar 5?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Como instalar o iZotope Nectar 5",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
        "label": "O que o fabricante documenta",
        "anchor": "key-features"
      },
      {
        "label": "Processamento local e dados",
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
            "text": "O iZotope Nectar 5 é um pacote de plug-ins que ajusta e edita uma voz gravada dentro do seu programa de música ou vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Você o coloca na faixa de voz, toca a gravação e ele sugere ajustes que podem ser mudados."
          }
        ],
        "items": [
          "Versão 5.0.0, de 23 de novembro de 2026; não cabe aviso de projeto parado.",
          "Assistente: a iZotope diz que o Vocal Assistant analisa o som e monta a cadeia; a FAQ fala em assistência com IA.",
          "Moments: efeitos pela letra em hosts ARA; segundo o manual, a transcrição roda no seu computador. No lançamento, não no Ableton Live nem no FL Studio.",
          "Preço: $249 à vista ou pela assinatura iZotope Pro por $25 ao mês."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado na página do produto, nas notas de versão, no manual e nas páginas legais da iZotope, lidos em 1º de janeiro de 2027. Não testado na prática pela PromptQuorum, por isso o som não é avaliado."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o iZotope Nectar 5?",
        "content": [
          "**O Nectar é o channel strip da iZotope para vozes: afinação, compressão, de-esser, EQ, reverb, delay, harmonias e mais em um plug-in.** O Nectar 5 acrescenta o Moments, o Serial Compressor, o Vocal Stabilizer e uma página Overview. A edição completa tem 12 módulos completos, 2 minimódulos e 14 plug-ins avulsos.",
          "A iZotope pertence à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julho de 2026; antes fazia parte da Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A edição completa custa $249 e a Elements, $55.** Há um teste de 10 dias."
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Site",
            "Detalhes": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "Item": "Preço",
            "Detalhes": "$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 ou Pro $25 por mês"
          },
          {
            "Item": "Teste",
            "Detalhes": "Teste grátis de 10 dias"
          },
          {
            "Item": "Plataformas",
            "Detalhes": "Mac e Windows (plug-in)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "Item": "Licença",
            "Detalhes": "Proprietária, código fechado; [contrato de licença](https://izotope.com/pages/software-license-agreement) com a Boris FX, Inc."
          }
        ],
        "note": "Os valores são os exibidos em dólares no izotope.com. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Sistema:** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2; Windows 10 22H2 ou Windows 11 (26H2 na página do produto, 24H2 nas notas de versão).",
          "**Formatos:** AU, AAX e VST3, apenas 64 bits; os formatos ARA servem ao Moments.",
          "**Hosts do Moments:** Logic Pro, Pro Tools, Cubase, Nuendo, Fender Studio Pro e REAPER (VST3); segundo o [manual](https://docs.izotope.com/nectar5/docs/moments/), o Logic Pro roda ARA com Rosetta em Macs com chip Apple, ou em Macs Intel. No lançamento, o Moments não é compatível com Ableton Live nem FL Studio, segundo o [blog da iZotope](https://izotope.com/community/blog/text-based-vocal-effects).",
          "**Edição:** a Elements tem o assistente e os controles básicos, sem Moments, Breath Control nem plug-ins avulsos.",
          "**Mac Intel:** confira os requisitos atuais da iZotope para o Moments e teste antes no período de 10 dias."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o iZotope Nectar 5",
        "content": [
          "**Os primeiros passos segundo o manual:**"
        ],
        "numberedItems": [
          "Inicie o teste de 10 dias ou compre uma licença e instale o Nectar 5.",
          "Adicione o Nectar 5 à faixa de voz.",
          "Clique em Assistant, escolha One-Click e toque o trecho mais forte; ele ouve por 8 segundos.",
          "Ajuste os controles na página Overview.",
          "Para o Moments, adicione o Nectar 5 Moments ao clipe como extensão ARA, espere a transcrição, selecione palavras e ligue um efeito."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**As notas da versão 5.0.0 informam:**"
        ],
        "items": [
          "**Mac:** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2; Macs Intel e com chip Apple.",
          "**Windows:** Windows 10 22H2 ou Windows 11 24H2.",
          "**Formatos:** AU, AAX e VST3, todos em 64 bits."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Transcrição:** segundo o manual, roda no seu computador; a iZotope cita dezenas de idiomas.",
          "**Vocal Assistant:** analisa o que passa pelo plug-in e ajusta a cadeia; todos os controles continuam editáveis.",
          "**Sem escolha de modelo:** as páginas lidas descrevem recursos embutidos, sem carregar modelos próprios."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Eco na última palavra.** Selecione a última palavra do refrão e adicione um throw de delay ou reverb.",
          "**Destacar uma linha.** Adicione dobra ou harmonias de até quatro vozes a uma frase.",
          "**Versão para rádio.** Busque palavrões na letra.",
          "**Punch-in.** Use a transcrição para achar a linha a regravar."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Moments como insert comum.** Assim ele não ouve o clipe; adicione como extensão ARA, segundo o [manual](https://docs.izotope.com/nectar5/docs/moments/).",
          "**Taxas de amostragem diferentes.** O Moments mostra as palavras mas não aplica efeitos; converta o clipe ou a sessão.",
          "**REAPER no formato errado.** O REAPER usa ARA só com VST3.",
          "**Retranscrever após corrigir.** A nova transcrição substitui suas correções; os efeitos ficam."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que o fabricante documenta",
        "items": [
          "**Vocal Assistant.** Cadeia em um clique ou Custom Flow com estilo, extensão, tom, intensidade, espaço e referência a cappella.",
          "**Moments.** Transforma o vocal em letra na linha do tempo, no seu computador segundo o manual, e aplica throws, delays, dobras, harmonias ou mudanças de tom às palavras escolhidas.",
          "**Pitch.** Correção em tempo real, com Melodyne essential para afinação offline.",
          "**Auto-Level e Vocal Unmask.** Nivelamento antes do processamento e espaço para a voz na base."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Processamento local e dados",
        "content": [
          "**Segundo o manual, a transcrição do Moments roda no seu computador.** A [página de analytics](https://izotope.com/pages/analytics-opt-in) da iZotope diz: \"We do not collect, listen to, or upload your audio files or samples.\" Ela lista dados do sistema, registros de falhas e uso de recursos, e os dados de uso podem ser desligados nas preferências do Product Portal. A página ainda cita a Native Instruments USA como empresa.",
          "A [política de privacidade](https://izotope.com/policies/privacy-policy), em vigor desde 1º de dezembro de 2026, aponta como controladora a Artel Software, Inc., empresa da Flórida que opera a marca iZotope. Ela também cita conteúdo de áudio que os usuários enviam ou transmitem pelos seus \"Services\", que, segundo a política, pode ser usado em pesquisa e desenvolvimento. Não esclarece se isso abrange o áudio tratado dentro dos plug-ins; consulte a iZotope antes de trabalhar com material confidencial."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Produtores de voz com host ARA** que querem efeitos por palavra sem desenhar automação.",
          "**Quem grava em casa** e se contenta com uma cadeia inicial e a Elements.",
          "**Quem quer ferramentas vocais dentro da DAW**, com uma transcrição que, segundo o manual, roda no computador."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "Ferramenta": "[iZotope RX](/pt/power-local-llm/izotope-rx-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago, proprietário",
            "Diferença principal": "Reparo de áudio: editor e plug-ins"
          },
          {
            "Ferramenta": "[iZotope Neoverb](/pt/power-local-llm/izotope-neoverb-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago, proprietário",
            "Diferença principal": "Plug-in de reverb com assistente"
          },
          {
            "Ferramenta": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App grátis só para separar stems"
          }
        ],
        "note": "Confira preço, licença e plataformas na página de cada ferramenta."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas o Moments transcreve?",
            "a": "A iZotope fala em dezenas e diz que funciona melhor em inglês, espanhol, português, italiano, alemão, russo, japonês, francês, polonês, turco, holandês e indonésio."
          },
          {
            "q": "Dá para atualizar do Nectar 4?",
            "a": "Sim. Segundo a iZotope, donos do Nectar 4 ou anterior, inclusive Elements, veem um preço de fidelidade ao entrar na conta."
          },
          {
            "q": "Os módulos podem ser usados separadamente?",
            "a": "Na edição completa, sim: 14 plug-ins avulsos carregam à parte na DAW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Nectar 5 serve a quem mixa vocais em um host ARA e quer assistente e efeitos palavra por palavra em um só pacote. Use o teste de 10 dias para confirmar que o Moments roda na sua DAW e no seu computador."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — página do produto, lida em 25 de dezembro de 2026.",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — notas de versão: números e datas.",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — manual do usuário.",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[Textos legais da iZotope](https://izotope.com/policies/privacy-policy) — política de privacidade, página de análises e contrato de licença. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — notícia sobre a aquisição pela Boris FX, julho de 2026.",
          "[Manual do Nectar 5 Moments](https://docs.izotope.com/nectar5/docs/moments/): transcrição, notas de DAW e avisos, lido em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[iZotope RX](/pt/power-local-llm/izotope-rx-review) — Reparo de áudio: editor e plug-ins",
          "[iZotope Neoverb](/pt/power-local-llm/izotope-neoverb-review) — Plug-in de reverb com assistente",
          "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — App grátis só para separar stems",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "title": "مراجعة iZotope Nectar 5: مؤثرات على كلمات الغناء",
    "seoTitle": "مراجعة iZotope Nectar 5: مؤثرات على كلمات الغناء",
    "intro": "iZotope Nectar 5 إضافة مدفوعة لإنتاج الغناء على Mac وWindows. يبني مساعدها سلسلة معالجة للصوت من تسجيلك، وتضيف النسخة الكاملة ميزة Moments لتأثيرات تعتمد على كلمات الأغنية. تاريخ الإصدار 5.0.0 هو 23 نوفمبر 2026.",
    "metaDescription": "يحوّل iZotope Nectar 5 الغناء إلى كلمات على حاسوبك لتضيف المؤثرات كلمة بكلمة. التثبيت والإصدارات والأسعار والمتطلبات.",
    "twitterDescription": "مراجعة Nectar 5: اختر كلمات من النص وأضف المؤثرات. التثبيت والمضيفات والإصدارات والأسعار.",
    "audience": "المغنون والمنتجون وصناع البودكاست الراغبون في معرفة ما إذا كان Nectar 5 يعمل محليًا ضمن سير عملهم وأي نسخة تناسبهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar مراجعة",
    "targetKeywords": [
      "izotope nectar مراجعة",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar الذكاء الاصطناعي المحلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**مع Nectar 5 تحدد كلمات من الغناء كأنها نص وتضيف المؤثرات إلى تلك الكلمات تحديدًا، وتقول iZotope إن النسخ يجري على حاسوبك.** تسمى الميزة Moments وتأتي مع النسخة الكاملة وتحتاج DAW تدعم ARA. ويبني مساعد صوتي بقية السلسلة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Nectar 5 في كل برامج DAW؟",
        "answer": "مؤثرات الكلمات المفردة، المسماة Moments، تحتاج برنامج DAW يدعم ARA؛ أما الإضافة الرئيسية فتدعم برامج أكثر. تذكر iZotope لـ Moments‏ Logic Pro (عبر Rosetta على Apple silicon) وPro Tools وCubase وNuendo وFender Studio Pro وREAPER‏ (VST3).",
        "bullets": [
          "النسخة الكاملة بسعر $249 ونسخة Elements بسعر $55.",
          "نسخة Elements لا تتضمن Moments.",
          "تتوفر تجربة لمدة 10 أيام."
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
        "label": "ما هو iZotope Nectar 5؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "تثبيت iZotope Nectar 5",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "ما توثقه الشركة",
        "anchor": "key-features"
      },
      {
        "label": "المعالجة المحلية والبيانات",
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
            "text": "iZotope Nectar 5 حزمة إضافات تضبط الصوت الغنائي المسجل وتحرره داخل برنامج الموسيقى أو الفيديو."
          },
          {
            "type": "plain-terms",
            "text": "تضعها على مسار الصوت وتشغّل التسجيل فتقترح إعدادات يمكنك تعديلها بنفسك."
          }
        ],
        "items": [
          "الإصدار 5.0.0 بتاريخ 23 نوفمبر 2026، فلا ينطبق تحذير البرامج المتوقفة.",
          "المساعد: تقول iZotope إن Vocal Assistant يحلل الصوت ويبني السلسلة، وتصف الأسئلة الشائعة المساعدة بأنها مدعومة بالذكاء الاصطناعي.",
          "Moments: مؤثرات مبنية على الكلمات في مضيفات ARA؛ ووفق الدليل يجري النسخ على حاسوبك. ولا يعمل عند الإطلاق في Ableton Live أو FL Studio.",
          "السعر: $249 دفعة واحدة أو عبر اشتراك iZotope Pro مقابل $25 شهريًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى صفحة المنتج وملاحظات الإصدار والدليل والصفحات القانونية لدى iZotope، وقُرئت في 1 يناير 2027. لم تجرّبه PromptQuorum عمليًا، لذا لا تقيّم جودة الصوت."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو iZotope Nectar 5؟",
        "content": [
          "**Nectar هو شريط القناة الصوتية من iZotope: ضبط النغمة والضغط وإزالة الصفير والمعادل والصدى والتأخير والتناغمات وغيرها في إضافة واحدة.** يضيف Nectar 5 ميزة Moments وSerial Compressor وVocal Stabilizer وصفحة Overview. وتضم النسخة الكاملة 12 وحدة كاملة ووحدتين مصغرتين و14 إضافة منفصلة.",
          "تتبع iZotope شركة [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) منذ يوليو 2026، وكانت قبل ذلك جزءًا من Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**النسخة الكاملة بسعر $249 ونسخة Elements بسعر $55.** تتوفر تجربة لمدة 10 أيام."
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "البند": "السعر",
            "التفاصيل": "$249 (Nectar 5)، $55 (Nectar 5 Elements)، iZotope Plus بـ $15 أو Pro بـ $25 شهريًا"
          },
          {
            "البند": "النسخة التجريبية",
            "التفاصيل": "تجربة مجانية لمدة 10 أيام"
          },
          {
            "البند": "المنصات",
            "التفاصيل": "Mac وWindows (إضافة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "البند": "الترخيص",
            "التفاصيل": "مملوكة ومغلقة المصدر؛ [اتفاقية الترخيص](https://izotope.com/pages/software-license-agreement) مع Boris FX, Inc."
          }
        ],
        "note": "الأسعار هي أسعار الدولار الأمريكي المعروضة على izotope.com."
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**نظام التشغيل:** macOS Sequoia 15.8 أو Tahoe 26.7 أو Golden Gate 27.2؛ وWindows 10 22H2 أو Windows 11 (تذكر صفحة المنتج 26H2 وملاحظات الإصدار 24H2).",
          "**الصيغ:** AU وAAX وVST3 بمعمارية 64 بت فقط؛ وصيغ ARA مخصصة لـ Moments.",
          "**مضيفات Moments:** ‏Logic Pro وPro Tools وCubase وNuendo وFender Studio Pro وREAPER (VST3)؛ ووفق [الدليل](https://docs.izotope.com/nectar5/docs/moments/) يشغّل Logic Pro امتدادات ARA عبر Rosetta على أجهزة Apple silicon أو على أجهزة Intel. ووفق [مدونة iZotope](https://izotope.com/community/blog/text-based-vocal-effects)، لا يدعم Moments عند الإطلاق Ableton Live ولا FL Studio.",
          "**النسخة:** تضم Elements المساعد والتحكمات الأساسية دون Moments أو Breath Control أو الإضافات المنفصلة.",
          "**أجهزة Mac بمعالج Intel:** تحقق من متطلبات iZotope الحالية لـ Moments وجرّبها أولًا خلال فترة 10 أيام."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت iZotope Nectar 5",
        "content": [
          "**الخطوات الأولى وفق الدليل:**"
        ],
        "numberedItems": [
          "ابدأ تجربة 10 أيام أو اشترِ ترخيصًا وثبّت Nectar 5.",
          "أضف Nectar 5 إلى مسار الغناء.",
          "انقر Assistant واختر One-Click وشغّل أعلى مقطع؛ يستمع 8 ثوانٍ.",
          "اضبط الإعدادات في صفحة Overview.",
          "لاستخدام Moments أضفها إلى المقطع كامتداد ARA، وانتظر النسخ، وحدّد كلمات وفعّل مؤثرًا."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**تذكر ملاحظات الإصدار 5.0.0:**"
        ],
        "items": [
          "**Mac:** ‏macOS Sequoia 15.8 أو Tahoe 26.7 أو Golden Gate 27.2؛ أجهزة Intel وApple silicon.",
          "**Windows:** ‏Windows 10 22H2 أو Windows 11 24H2.",
          "**الصيغ:** ‏AU وAAX وVST3، وكلها 64-bit."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**النسخ:** وفق الدليل يجري على حاسوبك، وتقول iZotope إنه يشمل عشرات اللغات.",
          "**Vocal Assistant:** يحلل ما يمر في الإضافة ويضبط السلسلة، ويبقى كل عنصر قابلًا للتعديل.",
          "**لا اختيار للنماذج:** تصف الصفحات المقروءة ميزات مدمجة لا تحميل نماذج خاصة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**صدى على الكلمة الأخيرة.** حدّد آخر كلمة في اللازمة وأضف تأخيرًا أو صدى.",
          "**إبراز سطر.** أضف مضاعفة أو تناغمًا حتى أربعة أصوات إلى عبارة.",
          "**نسخة للإذاعة.** ابحث في الكلمات عن الألفاظ البذيئة.",
          "**إعادة تسجيل جزء.** استخدم النص لإيجاد السطر المطلوب."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تحميل Moments كمؤثر عادي.** لن تسمع المقطع؛ أضفها امتدادَ ARA وفق [الدليل](https://docs.izotope.com/nectar5/docs/moments/).",
          "**اختلاف معدل العينات.** تظهر الكلمات دون تطبيق المؤثرات؛ حوّل المقطع أو المشروع.",
          "**صيغة خاطئة في REAPER.** ‏REAPER يشغّل ARA عبر VST3 فقط.",
          "**إعادة النسخ بعد التصحيح.** يحل النسخ الجديد محل كلماتك المصححة وتبقى المؤثرات."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما توثقه الشركة",
        "items": [
          "**Vocal Assistant.** سلسلة بنقرة واحدة أو Custom Flow يحدد الأسلوب والطبقة والمقام والشدة والمساحة ومرجعًا صوتيًا.",
          "**Moments.** تحوّل الغناء إلى كلمات على الخط الزمني، على حاسوبك وفق الدليل، وتطبّق الارتداد والتأخير والمضاعفة والتناغم أو تغيير الطبقة على الكلمات المختارة.",
          "**Pitch.** تصحيح لحظي، مع Melodyne essential للتحرير دون تشغيل لحظي.",
          "**Auto-Level وVocal Unmask.** تسوية المستوى قبل المعالجة وإفساح مكان للصوت داخل الموسيقى."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "المعالجة المحلية والبيانات",
        "content": [
          "**وفق الدليل يجري نسخ Moments على حاسوبك.** تقول [صفحة التحليلات](https://izotope.com/pages/analytics-opt-in) لدى iZotope: \"We do not collect, listen to, or upload your audio files or samples.\" لكنها تذكر معلومات النظام وسجلات الأعطال واستخدام الميزات، ويمكن إيقاف بيانات الاستخدام من تفضيلات Product Portal. ولا تزال الصفحة تسمي Native Instruments USA بوصفها الشركة.",
          "تذكر [سياسة الخصوصية](https://izotope.com/policies/privacy-policy) السارية منذ 1 ديسمبر 2026 أن الجهة المتحكمة هي Artel Software, Inc.، وهي شركة في ولاية فلوريدا تدير علامة iZotope. وتورد أيضًا المحتوى الصوتي الذي يرفعه المستخدمون أو يرسلونه عبر \"Services\"، وتقول إنه قد يُستخدم في البحث والتطوير. ولا توضح ما إذا كان ذلك يشمل الصوت المعالَج داخل الإضافات، لذا اسأل iZotope قبل العمل على مواد سرية."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**منتجو الغناء على مضيف يدعم ARA** ممن يريدون تأثيرات للكلمات دون رسم الأتمتة.",
          "**من يسجل في المنزل** ويكتفي بسلسلة أولية ونسخة Elements.",
          "**من يريد أدوات صوتية داخل برنامج العمل الصوتي**، مع نسخ يجري على الحاسوب وفق الدليل."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[iZotope RX](/ar/power-local-llm/izotope-rx-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع ومغلق المصدر",
            "الفرق الرئيسي": "محرر وإضافات لإصلاح الصوت"
          },
          {
            "الأداة": "[iZotope Neoverb](/ar/power-local-llm/izotope-neoverb-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع ومغلق المصدر",
            "الفرق الرئيسي": "إضافة صدى مع مساعد إعداد"
          },
          {
            "الأداة": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows, Mac, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق مجاني لفصل المسارات فقط"
          }
        ],
        "note": "تحقق من السعر والترخيص والمنصات في صفحة كل أداة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي تنسخها Moments؟",
            "a": "تقول iZotope إنها العشرات، وأفضل النتائج مع الإنجليزية والإسبانية والبرتغالية والإيطالية والألمانية والروسية واليابانية والفرنسية والبولندية والتركية والهولندية والإندونيسية."
          },
          {
            "q": "هل يمكن الترقية من Nectar 4؟",
            "a": "نعم. وفق iZotope يرى مالكو Nectar 4 والإصدارات الأقدم، ومنها Elements، سعر ولاء بعد تسجيل الدخول."
          },
          {
            "q": "هل تُستخدم الوحدات منفصلة؟",
            "a": "في النسخة الكاملة نعم: 14 إضافة منفصلة تُحمّل وحدها في DAW."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Nectar 5 من يمزج الغناء في مضيف يدعم ARA ويريد مساعدًا ومؤثرات على مستوى الكلمة في حزمة واحدة. أكّد خلال تجربة 10 أيام أن Moments تعمل في برنامجك وعلى جهازك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — ملاحظات الإصدار: الأرقام والتواريخ.",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — دليل المستخدم.",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[الصفحات القانونية لدى iZotope](https://izotope.com/policies/privacy-policy) — سياسة الخصوصية وصفحة التحليلات واتفاقية الترخيص. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — تقرير عن استحواذ Boris FX، يوليو 2026.",
          "[دليل Nectar 5 Moments](https://docs.izotope.com/nectar5/docs/moments/): النسخ وملاحظات البرامج والتنبيهات، قُرئ في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[iZotope RX](/ar/power-local-llm/izotope-rx-review) — محرر وإضافات لإصلاح الصوت",
          "[iZotope Neoverb](/ar/power-local-llm/izotope-neoverb-review) — إضافة صدى مع مساعد إعداد",
          "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — تطبيق مجاني لفصل المسارات فقط",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "title": "iZotope Nectar 5评测：人声逐词加效果",
    "seoTitle": "iZotope Nectar 5评测：人声逐词加效果",
    "intro": "iZotope Nectar 5 是面向 Mac 和 Windows 的付费人声制作插件。它的助手根据你的录音搭建人声处理链，完整版还提供按歌词添加效果的 Moments。版本 5.0.0 的日期为 2026年11月23日。",
    "metaDescription": "iZotope Nectar 5 在电脑上把人声转成歌词，让你逐词添加效果。附安装步骤、版本、价格与系统要求。",
    "twitterDescription": "Nectar 5评测：在歌词里选词添加人声效果。安装、宿主、版本与价格。",
    "audience": "想了解 Nectar 5 能否在本机完成其工作流程、应选哪个版本的歌手、制作人和播客创作者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar 评测",
    "targetKeywords": [
      "izotope nectar 评测",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar 本地 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**用 Nectar 5，你可以像选文字一样选中人声里的词，只给这些词加效果；iZotope 称转写在你的电脑上进行。** 该功能名为 Moments，随完整版提供，需要支持 ARA 的 DAW。其余链路由人声助手搭建。",
    "quickAnswerTop": {
      "zh": {
        "question": "Nectar 5 在所有 DAW 中都能用吗？",
        "answer": "给单个词加效果的 Moments 需要支持 ARA 的 DAW，主插件支持的 DAW 更多。iZotope 为 Moments 列出 Logic Pro（Apple 芯片上经 Rosetta）、Pro Tools、Cubase、Nuendo、Fender Studio Pro 和 REAPER（VST3）。",
        "bullets": [
          "完整版 $249，Elements 版 $55。",
          "Elements 版不含 Moments。",
          "提供 10 天试用。"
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
        "label": "iZotope Nectar 5 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "安装 iZotope Nectar 5",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "厂商公开说明的功能",
        "anchor": "key-features"
      },
      {
        "label": "本地处理与数据",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "iZotope Nectar 5 是在音乐或视频软件中对人声录音进行设置和编辑的插件套装。"
          },
          {
            "type": "plain-terms",
            "text": "把它挂在人声轨上播放录音，它会给出设置建议，你可以再自行修改。"
          }
        ],
        "items": [
          "版本 5.0.0，日期 2026年11月23日，不适用停更警告。",
          "助手：iZotope 称 Vocal Assistant 会分析声音并搭建处理链，常见问题中称其为 AI 辅助。",
          "Moments：在 ARA 宿主中按歌词添加效果；手册称转写在你的电脑上进行。发布时不支持 Ableton Live 和 FL Studio。",
          "价格：买断 $249，或订阅 iZotope Pro（每月 $25）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月1日阅读的 iZotope 产品页、版本说明、手册和法律页面。PromptQuorum 未实际上手试用，因此不评价音质。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "iZotope Nectar 5 是什么？",
        "content": [
          "**Nectar 是 iZotope 的人声通道条，把音高修正、压缩、去齿音、均衡、混响、延迟、和声等集中在一个插件里。** Nectar 5 新增 Moments、Serial Compressor、Vocal Stabilizer 和 Overview 页面。完整版包含 12 个完整模块、2 个迷你模块和 14 个独立插件。",
          "iZotope 自 2026年7月起归属 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)，此前是 Native Instruments 的一部分。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**完整版 $249，Elements 版 $55。** 提供 10 天试用。"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "官网",
            "说明": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "项目": "价格",
            "说明": "$249（Nectar 5）；$55（Nectar 5 Elements）；iZotope Plus 每月 $15 或 Pro 每月 $25"
          },
          {
            "项目": "试用",
            "说明": "10 天免费试用"
          },
          {
            "项目": "平台",
            "说明": "Mac 与 Windows（插件）"
          },
          {
            "项目": "隐私政策",
            "说明": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "项目": "许可证",
            "说明": "专有闭源软件；[许可协议](https://izotope.com/pages/software-license-agreement)签约方为 Boris FX, Inc."
          }
        ],
        "note": "价格为 izotope.com 显示的美元价格。"
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**操作系统：**macOS Sequoia 15.8、Tahoe 26.7 或 Golden Gate 27.2；Windows 10 22H2 或 Windows 11（产品页写 26H2，版本说明写 24H2）。",
          "**格式：**AU、AAX、VST3，仅 64 位；ARA 格式供 Moments 使用。",
          "**Moments 宿主：** Logic Pro、Pro Tools、Cubase、Nuendo、Fender Studio Pro、REAPER（VST3）；据[手册](https://docs.izotope.com/nectar5/docs/moments/)，Logic Pro 在 Apple 芯片 Mac 上经 Rosetta、或在 Intel Mac 上运行 ARA。据 [iZotope 博客](https://izotope.com/community/blog/text-based-vocal-effects)，发布时 Moments 不支持 Ableton Live 和 FL Studio。",
          "**版本差异：**Elements 只有助手和基本控制，没有 Moments、Breath Control 和独立插件。",
          "**Intel Mac：** 请查看 iZotope 对 Moments 的最新要求，并先用 10 天试用版验证。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装 iZotope Nectar 5",
        "content": [
          "**按手册的最初步骤：**"
        ],
        "numberedItems": [
          "开始 10 天试用或购买许可，安装 Nectar 5。",
          "把 Nectar 5 加到人声轨。",
          "点 Assistant，选 One-Click，播放最响段落；它会听 8 秒。",
          "在 Overview 页面调整设置。",
          "使用 Moments 时，把它作为 ARA 扩展加到音频片段上，等待转写，选词并开启效果。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**5.0.0 版本说明列明：**"
        ],
        "items": [
          "**Mac：** macOS Sequoia 15.8、Tahoe 26.7 或 Golden Gate 27.2；支持 Intel 与 Apple 芯片。",
          "**Windows：** Windows 10 22H2 或 Windows 11 24H2。",
          "**格式：** AU、AAX、VST3，均为 64 位。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**转写：** 手册称在你的电脑上进行；iZotope 称支持数十种语言。",
          "**Vocal Assistant：** 分析经过插件的声音并设置链路，所有参数可再调整。",
          "**无模型选择：** 所读页面只介绍内置功能，未提及加载自有模型。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**尾词回声。** 选中副歌最后一个词，加延迟或混响 throw。",
          "**突出一句。** 给一个乐句加叠唱或最多四声部和声。",
          "**广播版剪辑。** 在歌词中搜索脏话。",
          "**补录。** 用转写文本找到要重录的那句。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**把 Moments 当普通插入效果。** 这样听不到片段；据[手册](https://docs.izotope.com/nectar5/docs/moments/)应作为 ARA 扩展添加。",
          "**采样率不一致。** 能显示文字但无法加效果，请转换片段或工程。",
          "**REAPER 用错格式。** REAPER 仅通过 VST3 支持 ARA。",
          "**改字后重新转写。** 新转写会替换你改过的词，效果保留。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "厂商公开说明的功能",
        "items": [
          "**Vocal Assistant。**一键生成处理链，或用 Custom Flow 指定风格、声区、调性、强度、空间和清唱参考。",
          "**Moments。** 把人声变成时间线上的歌词（手册称在你的电脑上处理），对所选词添加 throw、延迟、叠唱、和声或音高变化。",
          "**Pitch。**实时修音，另附用于离线修音的 Melodyne essential。",
          "**Auto-Level 与 Vocal Unmask。**处理前自动调整电平，并在伴奏中为人声让出空间。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "本地处理与数据",
        "content": [
          "**手册称 Moments 的转写在你的电脑上进行。** iZotope 的[分析数据页面](https://izotope.com/pages/analytics-opt-in)写道：\"We do not collect, listen to, or upload your audio files or samples.\" 该页也列出系统信息、崩溃日志和功能使用情况，使用数据可在 Product Portal 偏好设置中关闭。该页仍将公司写作 Native Instruments USA。",
          "自 2026年12月1日起生效的[隐私政策](https://izotope.com/policies/privacy-policy)指明数据控制者为运营 iZotope 品牌的佛罗里达州公司 Artel Software, Inc.。政策还提到用户通过其 \"Services\" 上传或传输的音频内容，并称可用于研发。政策没有说明这是否包括在插件内处理的音频，因此处理保密素材前请先向 iZotope 确认。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**使用 ARA 宿主的人声制作人**，想逐词加效果又不愿画自动化。",
          "**家庭录音用户**，一个起始处理链加 Elements 即可。",
          "**希望在 DAW 内完成人声处理的人**，手册称转写也在电脑上进行。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "工具",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[iZotope RX](/zh/power-local-llm/izotope-rx-review)",
            "平台": "Mac, Windows",
            "价格 / 许可": "付费、闭源",
            "主要区别": "音频修复编辑器与插件"
          },
          {
            "工具": "[iZotope Neoverb](/zh/power-local-llm/izotope-neoverb-review)",
            "平台": "Mac, Windows",
            "价格 / 许可": "付费、闭源",
            "主要区别": "带设置助手的混响插件"
          },
          {
            "工具": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows, Mac, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "只做音轨分离的免费应用"
          }
        ],
        "note": "价格、许可和平台请以各工具页面为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Moments 支持转写哪些语言？",
            "a": "iZotope 称支持数十种，其中英语、西班牙语、葡萄牙语、意大利语、德语、俄语、日语、法语、波兰语、土耳其语、荷兰语和印尼语效果最好。"
          },
          {
            "q": "可以从 Nectar 4 升级吗？",
            "a": "可以。iZotope 称 Nectar 4 及更早版本（含 Elements）用户登录后可看到忠诚价。"
          },
          {
            "q": "模块能单独使用吗？",
            "a": "完整版可以：14 个独立插件能在 DAW 中单独加载。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Nectar 5 适合在 ARA 宿主里混人声、希望助手与逐词效果合于一体的人。可用 10 天试用版确认 Moments 能否在你的 DAW 和电脑上运行。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — 产品页面，查阅于 2026年12月25日。",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — 版本说明：版本号与日期。",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — 用户手册。",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[iZotope 法律条款页面](https://izotope.com/policies/privacy-policy) — 隐私政策、分析数据页面与许可协议。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — 关于 Boris FX 收购的报道，2026年7月。",
          "[Nectar 5 Moments 手册](https://docs.izotope.com/nectar5/docs/moments/)：转写、DAW 说明与提示信息，2027年1月1日阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[iZotope RX](/zh/power-local-llm/izotope-rx-review) — 音频修复编辑器与插件",
          "[iZotope Neoverb](/zh/power-local-llm/izotope-neoverb-review) — 带设置助手的混响插件",
          "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) — 只做音轨分离的免费应用",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具目录。"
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
    "title": "iZotope Nectar 5 리뷰: 보컬 단어별 효과",
    "seoTitle": "iZotope Nectar 5 리뷰: 보컬 단어별 효과",
    "intro": "iZotope Nectar 5는 Mac과 Windows용 유료 보컬 프로덕션 플러그인입니다. 어시스턴트가 녹음에 맞춰 보컬 체인을 구성하고, 정식판에는 가사 기반 효과 도구 Moments가 있습니다. 버전 5.0.0의 날짜는 2026년 11월 23일입니다.",
    "metaDescription": "iZotope Nectar 5는 보컬을 컴퓨터에서 가사로 바꿔 단어별로 효과를 넣을 수 있습니다. 설치, 에디션, 가격, 요구 사항 안내.",
    "twitterDescription": "Nectar 5 리뷰: 가사에서 단어를 골라 효과를 추가. 설치, 호스트, 에디션, 가격.",
    "audience": "Nectar 5가 내 작업 환경에서 로컬로 동작하는지, 어떤 에디션을 고를지 알고 싶은 보컬리스트, 프로듀서, 팟캐스터.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope Nectar 리뷰",
    "targetKeywords": [
      "izotope nectar 리뷰",
      "izotope nectar 5",
      "izotope nectar mac",
      "izotope nectar windows",
      "izotope nectar 로컬 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**Nectar 5에서는 보컬의 단어를 텍스트처럼 선택해 그 단어에만 효과를 넣을 수 있으며, iZotope는 전사가 사용자의 컴퓨터에서 실행된다고 밝힙니다.** 이 기능은 Moments이며 전체 버전에 포함되고 ARA를 지원하는 DAW가 필요합니다. 나머지 체인은 보컬 어시스턴트가 만듭니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Nectar 5는 모든 DAW에서 작동하나요?",
        "answer": "단어별 보컬 효과인 Moments에는 ARA를 지원하는 DAW가 필요하며, 기본 플러그인은 더 많은 DAW를 지원합니다. iZotope는 Moments 지원 DAW로 Logic Pro(Apple silicon에서는 Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro, REAPER(VST3)를 듭니다.",
        "bullets": [
          "정식판은 $249, Elements는 $55입니다.",
          "Elements에는 Moments가 없습니다.",
          "10일 체험판이 있습니다."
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
        "label": "iZotope Nectar 5란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "iZotope Nectar 5 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "제조사가 문서화한 기능",
        "anchor": "key-features"
      },
      {
        "label": "로컬 처리와 데이터",
        "anchor": "privacy"
      },
      {
        "label": "누구에게 적합한가",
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
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "iZotope Nectar 5는 음악·영상 소프트웨어 안에서 녹음한 보컬을 설정하고 편집하는 플러그인 모음입니다."
          },
          {
            "type": "plain-terms",
            "text": "보컬 트랙에 걸고 녹음을 재생하면 설정을 제안하고, 이후 직접 바꿀 수 있습니다."
          }
        ],
        "items": [
          "버전 5.0.0, 2026년 11월 23일자이므로 방치 경고 대상이 아닙니다.",
          "어시스턴트: iZotope는 Vocal Assistant가 소리를 분석해 체인을 만든다고 하며, FAQ는 AI 기반 지원이라고 설명합니다.",
          "Moments: ARA 호스트에서 가사 기반 효과. 설명서에 따르면 전사는 컴퓨터에서 실행됩니다. 출시 시점에는 Ableton Live와 FL Studio를 지원하지 않습니다.",
          "가격: $249 일시 구매 또는 iZotope Pro 구독 월 $25."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 1일에 읽은 iZotope 제품 페이지, 릴리스 노트, 설명서, 법적 페이지를 바탕으로 합니다. PromptQuorum이 직접 써 보지 않았으므로 음질은 평가하지 않습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "iZotope Nectar 5란?",
        "content": [
          "**Nectar는 iZotope의 보컬용 채널 스트립으로, 음정 보정, 컴프레서, 디에서, EQ, 리버브, 딜레이, 화음 등을 하나의 플러그인에 담았습니다.** Nectar 5에는 Moments, Serial Compressor, Vocal Stabilizer, Overview 페이지가 추가됐습니다. 정식판은 정규 모듈 12개, 미니 모듈 2개, 개별 플러그인 14개를 제공합니다.",
          "iZotope는 2026년 7월부터 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) 소속이며, 그전에는 Native Instruments의 일부였습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**정식판은 $249, Elements는 $55입니다.** 10일 체험판이 있습니다."
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "내용": "[izotope.com](https://izotope.com/products/nectar)"
          },
          {
            "항목": "가격",
            "내용": "$249(Nectar 5), $55(Nectar 5 Elements), iZotope Plus 월 $15 또는 Pro 월 $25"
          },
          {
            "항목": "체험판",
            "내용": "10일 무료 체험"
          },
          {
            "항목": "플랫폼",
            "내용": "Mac, Windows(플러그인)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)"
          },
          {
            "항목": "라이선스",
            "내용": "독점 소프트웨어(비공개 소스). [라이선스 계약](https://izotope.com/pages/software-license-agreement) 상대방은 Boris FX, Inc."
          }
        ],
        "note": "가격은 izotope.com에 표시된 미국 달러 기준입니다. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "beforeInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인 사항",
        "items": [
          "**운영체제:** macOS Sequoia 15.8, Tahoe 26.7, Golden Gate 27.2. Windows 10 22H2 또는 Windows 11(제품 페이지는 26H2, 릴리스 노트는 24H2).",
          "**형식:** AU, AAX, VST3, 64비트 전용. ARA 형식은 Moments용입니다.",
          "**Moments 호스트:** Logic Pro, Pro Tools, Cubase, Nuendo, Fender Studio Pro, REAPER(VST3). [설명서](https://docs.izotope.com/nectar5/docs/moments/)에 따르면 Logic Pro의 ARA는 Apple 실리콘에서는 Rosetta로, 또는 Intel Mac에서 실행됩니다. [iZotope 블로그](https://izotope.com/community/blog/text-based-vocal-effects)에 따르면 출시 시점의 Moments는 Ableton Live와 FL Studio를 지원하지 않습니다.",
          "**에디션:** Elements는 어시스턴트와 기본 조작만 있고 Moments, Breath Control, 개별 플러그인은 없습니다.",
          "**Intel Mac:** Moments의 최신 요구 사항을 iZotope에서 확인하고 10일 체험판으로 먼저 써 보십시오."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "iZotope Nectar 5 설치 방법",
        "content": [
          "**설명서를 따른 첫 단계입니다.**"
        ],
        "numberedItems": [
          "10일 체험판을 시작하거나 라이선스를 구매해 Nectar 5를 설치합니다.",
          "보컬 트랙에 Nectar 5를 추가합니다.",
          "Assistant를 누르고 One-Click을 선택한 뒤 가장 큰 구간을 재생합니다(8초간 듣습니다).",
          "Overview 페이지에서 설정을 조정합니다.",
          "Moments는 클립에 ARA 확장으로 추가하고 전사를 기다린 뒤 단어를 골라 효과를 켭니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**5.0.0 릴리스 노트의 내용입니다.**"
        ],
        "items": [
          "**Mac:** macOS Sequoia 15.8, Tahoe 26.7, Golden Gate 27.2. Intel과 Apple 실리콘.",
          "**Windows:** Windows 10 22H2 또는 Windows 11 24H2.",
          "**형식:** AU, AAX, VST3(모두 64비트)."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**전사:** 설명서에 따르면 컴퓨터에서 실행되며 iZotope는 수십 개 언어를 안내합니다.",
          "**Vocal Assistant:** 플러그인을 지나는 소리를 분석해 체인을 설정하며 모든 값은 다시 바꿀 수 있습니다.",
          "**모델 선택 없음:** 읽은 페이지는 내장 기능만 설명하며 사용자 모델 불러오기는 다루지 않습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**마지막 단어에 에코.** 후렴의 마지막 단어를 골라 딜레이나 리버브 스로를 넣습니다.",
          "**한 줄 강조.** 구절에 더블링이나 최대 4성부 화음을 넣습니다.",
          "**방송용 편집.** 가사에서 비속어를 검색합니다.",
          "**펀치인.** 전사문으로 다시 녹음할 줄을 찾습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Moments를 일반 인서트로 불러오기.** 클립을 들을 수 없습니다. [설명서](https://docs.izotope.com/nectar5/docs/moments/)대로 ARA 확장으로 추가하십시오.",
          "**샘플 레이트 불일치.** 단어는 보이지만 효과가 적용되지 않으니 한쪽을 변환합니다.",
          "**REAPER에서 다른 형식 사용.** REAPER의 ARA는 VST3만 됩니다.",
          "**수정 후 다시 전사.** 새 전사가 고친 단어를 대체하며 효과는 남습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "제조사가 문서화한 기능",
        "items": [
          "**Vocal Assistant.** 한 번의 클릭으로 체인을 만들거나 Custom Flow에서 스타일, 음역, 조성, 강도, 공간, 아카펠라 참고 음원을 지정합니다.",
          "**Moments.** 보컬을 타임라인의 가사로 바꾸고(설명서에 따르면 컴퓨터에서 처리) 선택한 단어에 스로, 딜레이, 더블링, 화음, 음높이 변화를 적용합니다.",
          "**Pitch.** 실시간 보정과 오프라인 편집용 Melodyne essential.",
          "**Auto-Level과 Vocal Unmask.** 처리 전 레벨 조정과 반주 속에서 보컬 자리를 만드는 기능."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "로컬 처리와 데이터",
        "content": [
          "**설명서에 따르면 Moments의 전사는 사용자의 컴퓨터에서 실행됩니다.** iZotope의 [분석 데이터 페이지](https://izotope.com/pages/analytics-opt-in)에는 \"We do not collect, listen to, or upload your audio files or samples.\"라고 되어 있습니다. 다만 시스템 정보, 충돌 기록, 기능 사용 정보를 나열하며 사용 데이터는 Product Portal 설정에서 끌 수 있습니다. 이 페이지는 회사를 아직 Native Instruments USA로 표기합니다.",
          "2026년 12월 1일 시행 [개인정보 처리방침](https://izotope.com/policies/privacy-policy)은 iZotope 브랜드를 운영하는 플로리다 기업 Artel Software, Inc.를 개인정보 관리 주체로 명시합니다. 또한 이용자가 \"Services\"를 통해 업로드하거나 전송하는 오디오 콘텐츠를 언급하며 연구개발에 사용할 수 있다고 합니다. 플러그인 안에서 처리하는 오디오가 포함되는지는 밝히지 않으므로, 기밀 자료를 다루기 전에 iZotope에 문의하세요."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "**ARA 호스트를 쓰는 보컬 프로듀서**로 오토메이션 없이 단어 효과를 원하는 사람.",
          "**홈 레코딩 사용자**로 시작 체인과 Elements면 충분한 사람.",
          "**DAW 안에서 보컬 작업을 끝내려는 사람.** 설명서에 따르면 전사도 컴퓨터에서 실행됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[iZotope RX](/ko/power-local-llm/izotope-rx-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료, 비공개 소스",
            "주요 차이": "오디오 복원 편집기와 플러그인"
          },
          {
            "도구": "[iZotope Neoverb](/ko/power-local-llm/izotope-neoverb-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료, 비공개 소스",
            "주요 차이": "설정 어시스턴트가 있는 리버브 플러그인"
          },
          {
            "도구": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "스템 분리만 하는 무료 앱"
          }
        ],
        "note": "가격, 라이선스, 플랫폼은 각 도구의 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Moments는 어떤 언어를 전사하나요?",
            "a": "iZotope는 수십 개 언어를 지원하며 영어, 스페인어, 포르투갈어, 이탈리아어, 독일어, 러시아어, 일본어, 프랑스어, 폴란드어, 튀르키예어, 네덜란드어, 인도네시아어에서 가장 잘 작동한다고 합니다."
          },
          {
            "q": "Nectar 4에서 업그레이드할 수 있나요?",
            "a": "네. iZotope에 따르면 Elements를 포함한 Nectar 4 이하 보유자는 로그인하면 우대 가격을 볼 수 있습니다."
          },
          {
            "q": "모듈을 따로 쓸 수 있나요?",
            "a": "정식판은 개별 플러그인 14개를 DAW에 따로 불러올 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Nectar 5는 ARA 호스트에서 보컬을 다듬고 어시스턴트와 단어 단위 효과를 한 번에 원하는 사람에게 맞습니다. 10일 체험판으로 본인의 DAW와 컴퓨터에서 Moments가 동작하는지 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Nectar](https://izotope.com/products/nectar) — 제품 페이지, 2026년 12월 25일 확인.",
          "[Nectar](https://www.izotope.com/pages/release-notes/nectar) — 릴리스 노트: 버전과 날짜.",
          "[Nectar 5](https://docs.izotope.com/nectar5/docs/) — 사용 설명서.",
          "[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)",
          "[iZotope 법적 고지](https://izotope.com/policies/privacy-policy) — 개인정보 처리방침, 분석 데이터 페이지, 라이선스 계약. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FX 인수 보도, 2026년 7월.",
          "[Nectar 5 Moments 설명서](https://docs.izotope.com/nectar5/docs/moments/): 전사, DAW 안내, 알림, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[iZotope RX](/ko/power-local-llm/izotope-rx-review) — 오디오 복원 편집기와 플러그인",
          "[iZotope Neoverb](/ko/power-local-llm/izotope-neoverb-review) — 설정 어시스턴트가 있는 리버브 플러그인",
          "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review) — 스템 분리만 하는 무료 앱",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  }
}
