// iZotope RX 12 review
// Slug: izotope-rx-review
// Sources (all read 2026-12-25, no hands-on testing): https://docs.izotope.com/rx12/en/authorization.html, https://docs.izotope.com/rx12/en/dialogue-isolate.html, https://izotope.com/products/rx-standard, https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes, https://www.izotope.com/pages/release-notes/rx-standard, https://www.soundonsound.com/reviews/izotope-rx12-advanced;
// izotope.com/policies/privacy-policy (effective 2026-12-01), /pages/analytics-opt-in, /pages/software-license-agreement, Mixonline on the Boris FX purchase.
// Version 12.1.0, last upstream update 2026-11-21 (release notes) -> not stale. No heroImage (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "originalSource": "https://izotope.com/collections/rx",
    "nugget": {
      "angle": "separate voice, noise and reverb",
      "fact": "The user guide says Dialogue Isolate separates audio into voice, reverb and noise components, each with its own gain control.",
      "sourceUrl": "https://docs.izotope.com/rx12/en/dialogue-isolate.html",
      "readDate": "2027-01-01"
    },
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "iZotope RX 12 Review: Separate Voice, Noise and Reverb",
    "seoTitle": "iZotope RX 12 Review: Separate Voice, Noise and Reverb",
    "intro": "iZotope RX 12 is paid audio-repair software for Mac and Windows, with its own editor and DAW plug-ins. It uses neural networks to separate dialogue, noise and reverb and to split music into stems. The current version is 12.1.0.",
    "metaDescription": "iZotope RX 12 Review: set voice, noise and reverb levels separately on your own computer. Which edition to buy, requirements, data handling, alternatives.",
    "twitterDescription": "iZotope RX 12 review: separate voice, reverb and noise with their own level controls, on your own computer. Editions, requirements and data handling.",
    "audience": "Editors, podcasters and post-production staff who want repair tools on their own computer and need to choose an edition.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX review",
    "targetKeywords": [
      "izotope rx review",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx local AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**iZotope RX 12 is built to rescue a noisy, echoey voice recording: according to the maker, Dialogue Isolate splits it into voice, reverb and noise, each with its own level control.** It runs as installed software on your Mac or PC, and iZotope [says](https://izotope.com/pages/analytics-opt-in) it does not upload your audio files or samples.",
    "quickAnswerTop": {
      "en": {
        "question": "Is iZotope RX 12 worth it?",
        "answer": "For spoken-word clean-up, yes, if you want separate control over voice, reverb and noise: Dialogue Isolate is in Standard ($399). Advanced ($1,399) is the one to buy for film-and-TV tools such as Scene Rebalance. The 10-day trial lets you check your own recordings first.",
        "bullets": [
          "Elements $99, Standard $399, Advanced $1,399.",
          "10-day trial, then a limited demo mode.",
          "Dialogue Isolate sets voice, reverb and noise separately."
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
        "label": "What Is iZotope RX 12?",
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
        "label": "How to Get Started With RX 12",
        "anchor": "setup"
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
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12 is software that cleans up recordings: noise, echo, clicks, clipping and unwanted sounds."
          },
          {
            "type": "plain-terms",
            "text": "You open a recording, let the software find the problem, and remove it in the editor or with a plug-in."
          }
        ],
        "items": [
          "Dialogue Isolate gives voice, reverb and noise their own level controls.",
          "Release: version 12.1.0; iZotope dates it 15 October 2026 (Advanced notes) and 21 November 2026 (Standard notes).",
          "Machine learning: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant and more.",
          "Edition: several post-production modules are Advanced-only.",
          "Price: from $99 to $1,399, or via subscription."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested iZotope RX 12. This review rests on iZotope’s product pages, release notes, user guide and legal pages."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is iZotope RX 12?",
        "content": [
          "**RX combines a spectral audio editor with repair plug-ins.** RX 12, launched in April 2026, rebuilt De-bleed and Breath Control, added real-time plug-ins and introduced Scene Rebalance. Version 12.1.0 mainly fixes installation permissions and subscription activation.",
          "iZotope has belonged to [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) since July 2026; before that it was part of Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate offers a real-time and a higher-quality offline mode."
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Website",
            "Details": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "Option": "Price",
            "Details": "$99 Elements, $399 Standard, $1,399 Advanced; RX 12 Standard is also in iZotope Pro at $25 a month"
          },
          {
            "Option": "Trial",
            "Details": "Free 10-day trial"
          },
          {
            "Option": "Platforms",
            "Details": "Mac and Windows (editor and plug-ins)"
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
          "**Operating system:** macOS Sonoma 14.7, Sequoia 15.8 or Tahoe 26.x (Intel or Apple silicon); Windows 10 22H2 or 11 24H2.",
          "**Formats:** AU, AAX, AudioSuite, VST3 and ARA, 64-bit only; several modules exist in only some formats.",
          "**Advanced-only:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, EQ matching and De-rustle.",
          "**Speed:** the best Dialogue Isolate quality runs offline with higher latency, so it suits renders more than live monitoring.",
          "**Stems:** Sound On Sound’s July 2026 review notes that Music Rebalance gives four stems while some competitors offer more."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Get Started With RX 12",
        "content": [
          "**The order follows iZotope’s user guide.**"
        ],
        "numberedItems": [
          "Install RX through the Product Portal and open the RX Audio Editor; the [authorisation window](https://docs.izotope.com/rx12/en/authorization.html) appears on first start.",
          "Choose the 10-day trial, sign in, or authorise with a serial number (online, offline or iLok).",
          "Open a copy of your recording.",
          "Open [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html), choose Voice or Music mode and click Learn.",
          "Adjust the suggested settings, then click Render."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What the Vendor Documents",
        "items": [
          "**Dialogue Isolate.** A machine-learning algorithm trained on speech, noise and reverberant data separates the three so you can set each level.",
          "**Repair Assistant.** Listens to a selection or playback and proposes repair settings.",
          "**Music Rebalance.** Neural nets split vocals, bass, percussion and other parts, offline or in real time.",
          "**De-bleed and Breath Control.** Rebuilt with new neural nets; De-bleed no longer needs a reference track."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Local Processing and Data",
        "content": [
          "**iZotope RX 12 is installed software that runs inside your own computer’s audio programs; none of the pages read describes uploading your audio for processing.** iZotope’s [analytics opt-in page](https://izotope.com/pages/analytics-opt-in) says: \"We do not collect, listen to, or upload your audio files or samples.\" It does list system details, crash logs and feature usage, and says you can switch Usage Data off in the Product Portal preferences. That page still names Native Instruments USA as the company.",
          "The [privacy policy](https://izotope.com/policies/privacy-policy), effective 1 December 2026, names Artel Software, Inc., a Florida company that operates the iZotope brand, as controller. It also lists audio content that users upload or transmit through its \"Services\", which it says may be used for research and development. It does not spell out whether that covers audio handled inside the plug-ins, so ask iZotope before working with confidential material."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Noisy interview:** use Dialogue Isolate to lower noise and reverb while keeping the voice level.",
          "**Quick first pass:** let Repair Assistant listen to a selection and propose a repair chain.",
          "**Vocal too quiet in a finished mix:** [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html) adjusts voice, bass, drums and other parts separately."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Pushing Sensitivity too far.** The [guide](https://docs.izotope.com/rx12/en/dialogue-isolate.html) warns of artefacts and less clear dialogue.",
          "**Rendering the final file in real-time quality.** In Advanced, Best / Offline is meant for the editor and offline bounces.",
          "**Expecting Gain sliders to carry into Stem Split.** Dialogue Isolate’s Stem Split assumes 0 dB for each stem.",
          "**Using it on steady hiss only.** For stationary noise, the guide says Spectral De-noise may work better."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Podcast and interview editors** who want noise and reverb removal on their own machine.",
          "**Post-production teams** who need Scene Rebalance or Ambience Match and can justify Advanced.",
          "**Musicians repairing takes** who may manage with Elements or Standard."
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
            "Tool": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Free app that only splits stems"
          },
          {
            "Tool": "[AudioSmith](/power-local-llm/audiosmith-review)",
            "Platforms": "Mac",
            "Price / licence": "Free / AGPL-3.0",
            "Key difference": "Open-source voice studio with voice isolation"
          },
          {
            "Tool": "[iZotope Ozone](/power-local-llm/izotope-ozone-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Paid, closed source",
            "Key difference": "Mastering suite for the final stereo mix"
          }
        ],
        "note": "Check current price, licence and platforms on each tool’s own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What happens after the trial?",
            "a": "iZotope’s guide says the software continues in a demo mode with limitations after the 10-day trial."
          },
          {
            "q": "Is there a standalone application?",
            "a": "Yes. RX includes the RX Audio Editor besides the plug-ins."
          },
          {
            "q": "Is RX 12 Standard enough for dialogue?",
            "a": "It includes core tools such as De-bleed and Breath Control; check iZotope’s edition table for the dialogue modules you need."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RX 12 is a deep repair toolkit that keeps the work in your own editor or DAW, with machine learning in its key modules. Buy the edition by the modules you need: Standard for dialogue isolation, Advanced for the film-and-TV tools."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — product page, read 25 December 2026.",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — release notes: version numbers and dates.",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — release notes: version numbers and dates.",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — user guide.",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — user guide.",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[iZotope legal pages](https://izotope.com/policies/privacy-policy) — privacy policy, analytics page and licence agreement. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — report on the acquisition by Boris FX, July 2026.",
          "User guide: [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) and [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) — Free app that only splits stems",
          "[AudioSmith](/power-local-llm/audiosmith-review) — Open-source voice studio with voice isolation",
          "[iZotope Ozone](/power-local-llm/izotope-ozone-review) — Mastering suite for the final stereo mix",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "iZotope RX 12 Review: Separate Voice, Noise and Reverb",
      "description": "iZotope RX 12 Review: set voice, noise and reverb levels separately on your own computer. Which edition to buy, requirements, data handling, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/izotope-rx-review",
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
          "name": "iZotope RX"
        },
        {
          "@type": "Thing",
          "name": "Boris FX"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/izotope-rx-review"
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
          "name": "iZotope RX Review",
          "item": "https://www.promptquorum.com/power-local-llm/izotope-rx-review"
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
    "title": "iZotope RX 12 Review: Stimme, Hall und Rauschen trennen",
    "seoTitle": "iZotope RX 12 Review: Stimme, Hall und Rauschen trennen",
    "intro": "iZotope RX 12 ist kostenpflichtige Software zur Audioreparatur für Mac und Windows mit eigenem Editor und DAW-Plug-ins. Neuronale Netze trennen Dialog, Rauschen und Hall und zerlegen Musik in Stems. Aktuell ist Version 12.1.0.",
    "metaDescription": "iZotope RX 12 Review: Stimme, Hall und Rauschen auf dem eigenen Rechner getrennt regeln. Welche Edition, Systemanforderungen, Daten und Alternativen.",
    "twitterDescription": "iZotope RX 12 Review: Stimme, Hall und Rauschen mit eigenen Reglern auf dem eigenen Rechner trennen. Editionen, Anforderungen und Datenumgang.",
    "audience": "Cutter, Podcaster und Postproduktion, die Reparaturwerkzeuge auf dem eigenen Rechner wollen und eine Edition wählen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX Test",
    "targetKeywords": [
      "izotope rx Test",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx lokale KI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**iZotope RX 12 ist dafür gebaut, verrauschte, hallige Sprachaufnahmen zu retten: Dialogue Isolate zerlegt sie laut Hersteller in Stimme, Hall und Rauschen, jedes mit eigenem Pegelregler.** Es läuft als installierte Software auf Mac oder PC, und iZotope [erklärt](https://izotope.com/pages/analytics-opt-in), Ihre Audiodateien und Samples nicht hochzuladen.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich iZotope RX 12?",
        "answer": "Für die Sprachreinigung ja, wenn Sie Stimme, Hall und Rauschen getrennt regeln wollen: Dialogue Isolate steckt in Standard (399 $). Advanced (1.399 $) brauchen Sie für Film- und TV-Werkzeuge wie Scene Rebalance. Die 10-Tage-Testversion zeigt vorab, was es mit Ihren Aufnahmen macht.",
        "bullets": [
          "Elements $99, Standard $399, Advanced $1,399.",
          "10 Tage Testphase, danach ein eingeschränkter Demomodus.",
          "Dialogue Isolate regelt Stimme, Hall und Rauschen getrennt."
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
        "label": "Was ist iZotope RX 12?",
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
        "label": "Erste Schritte mit RX 12",
        "anchor": "setup"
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
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12 ist Software, die Aufnahmen säubert: Rauschen, Echo, Knackser, Übersteuerung und Störgeräusche."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen eine Aufnahme, lassen das Problem finden und entfernen es im Editor oder per Plug-in."
          }
        ],
        "items": [
          "Dialogue Isolate gibt Stimme, Hall und Rauschen eigene Pegelregler.",
          "Stand: Version 12.1.0; iZotope datiert sie auf den 15. Oktober 2026 (Advanced-Hinweise) und den 21. November 2026 (Standard-Hinweise).",
          "Maschinelles Lernen: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant und mehr.",
          "Edition: mehrere Postproduktionsmodule gibt es nur in Advanced.",
          "Preis: von $99 bis $1,399 oder per Abo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat iZotope RX 12 nicht selbst getestet. Diese Einschätzung beruht auf iZotopes Produktseiten, Release-Notes, Handbuch und Rechtstexten."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist iZotope RX 12?",
        "content": [
          "**RX verbindet einen Spektral-Editor mit Reparatur-Plug-ins.** RX 12 vom April 2026 hat De-bleed und Breath Control neu gebaut, Echtzeit-Plug-ins ergänzt und Scene Rebalance eingeführt. 12.1.0 behebt vor allem Berechtigungen bei der Installation und die Abo-Aktivierung.",
          "iZotope gehört seit Juli 2026 zu [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope); zuvor war es Teil von Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate bietet einen Echtzeit- und einen hochwertigeren Offline-Modus."
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Angaben": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "Punkt": "Preis",
            "Angaben": "$99 Elements, $399 Standard, $1,399 Advanced; RX 12 Standard steckt auch in iZotope Pro für $25 im Monat"
          },
          {
            "Punkt": "Testversion",
            "Angaben": "Kostenlose 10-Tage-Testversion"
          },
          {
            "Punkt": "Plattformen",
            "Angaben": "Mac und Windows (Editor und Plug-ins)"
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
          "**Betriebssystem:** macOS Sonoma 14.7, Sequoia 15.8 oder Tahoe 26.x (Intel oder Apple Silicon); Windows 10 22H2 oder 11 24H2.",
          "**Formate:** AU, AAX, AudioSuite, VST3 und ARA, nur 64 Bit; manche Module gibt es nur in einigen Formaten.",
          "**Nur Advanced:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, EQ-Matching und De-rustle.",
          "**Tempo:** Die beste Qualität von Dialogue Isolate läuft offline mit höherer Latenz und eignet sich eher zum Rendern als zum Live-Abhören.",
          "**Stems:** Sound On Sound merkt im Test vom Juli 2026 an, dass Music Rebalance vier Stems liefert, manche Konkurrenten mehr."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Erste Schritte mit RX 12",
        "content": [
          "**Die Reihenfolge folgt dem Handbuch von iZotope.**"
        ],
        "numberedItems": [
          "Installieren Sie RX über das Product Portal und öffnen Sie den RX Audio Editor; beim ersten Start erscheint das [Autorisierungsfenster](https://docs.izotope.com/rx12/en/authorization.html).",
          "Wählen Sie die 10-Tage-Testversion, melden Sie sich an oder autorisieren Sie mit Seriennummer (online, offline oder iLok).",
          "Öffnen Sie eine Kopie Ihrer Aufnahme.",
          "Öffnen Sie den [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html), wählen Sie den Modus Voice oder Music und klicken Sie auf Learn.",
          "Passen Sie die Vorschläge an und klicken Sie auf Render."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was der Hersteller dokumentiert",
        "items": [
          "**Dialogue Isolate.** Ein mit Sprache, Störgeräusch und Halldaten trainierter Algorithmus trennt alle drei; jeder Pegel ist regelbar.",
          "**Repair Assistant.** Hört eine Auswahl oder die Wiedergabe und schlägt Reparatureinstellungen vor.",
          "**Music Rebalance.** Neuronale Netze trennen Gesang, Bass, Percussion und Rest, offline oder in Echtzeit.",
          "**De-bleed und Breath Control.** Mit neuen neuronalen Netzen neu gebaut; De-bleed braucht keine Referenzspur mehr."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Lokale Verarbeitung und Daten",
        "content": [
          "**iZotope RX 12 ist installierte Software, die in den Audioprogrammen auf Ihrem eigenen Rechner läuft; keine der gelesenen Seiten beschreibt, dass Ihr Audio zur Verarbeitung hochgeladen wird.** Auf der [Analytics-Opt-in-Seite](https://izotope.com/pages/analytics-opt-in) von iZotope steht: „We do not collect, listen to, or upload your audio files or samples.“ Die Seite nennt aber Systemdaten, Absturzprotokolle und Funktionsnutzung und erklärt, dass sich „Usage Data“ in den Einstellungen des Product Portal abschalten lässt. Als Unternehmen nennt sie noch Native Instruments USA.",
          "Die [Datenschutzerklärung](https://izotope.com/policies/privacy-policy), gültig ab 1. Dezember 2026, nennt Artel Software, Inc., ein Unternehmen aus Florida, das die Marke iZotope betreibt, als Verantwortlichen. Sie führt außerdem Audioinhalte auf, die Nutzer über die „Services“ hochladen oder übertragen und die laut Erklärung für Forschung und Entwicklung genutzt werden können. Ob das auch in den Plug-ins verarbeitetes Audio umfasst, wird nicht ausgeführt; fragen Sie bei vertraulichem Material vorher bei iZotope nach."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Verrauschtes Interview:** Mit Dialogue Isolate Rauschen und Hall absenken, die Stimme bleibt im Pegel.",
          "**Schneller erster Durchlauf:** Der Repair Assistant hört eine Auswahl an und schlägt eine Reparaturkette vor.",
          "**Gesang zu leise im fertigen Mix:** [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html) regelt Stimme, Bass, Schlagzeug und den Rest getrennt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Sensitivity zu hoch drehen.** Das [Handbuch](https://docs.izotope.com/rx12/en/dialogue-isolate.html) warnt vor Artefakten und schlechterer Sprachverständlichkeit.",
          "**Die Endfassung in Echtzeitqualität rendern.** In Advanced ist Best / Offline für Editor und Offline-Bounces gedacht.",
          "**Erwarten, dass die Gain-Regler in Stem Split gelten.** Stem Split in Dialogue Isolate setzt je Stem 0 dB an.",
          "**Nur gegen gleichmäßiges Zischen einsetzen.** Bei stationärem Rauschen kann laut Handbuch Spectral De-noise besser sein."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Podcast- und Interview-Cutter**, die Rauschen und Hall auf dem eigenen Rechner entfernen wollen.",
          "**Postproduktionsteams**, die Scene Rebalance oder Ambience Match brauchen und Advanced rechtfertigen können.",
          "**Musiker, die Takes reparieren** und vielleicht mit Elements oder Standard auskommen."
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
            "Werkzeug": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Unterschied": "Kostenlose App nur für Stem-Trennung"
          },
          {
            "Werkzeug": "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Unterschied": "Open-Source-Sprachstudio mit Stimmisolierung"
          },
          {
            "Werkzeug": "[iZotope Ozone](/de/power-local-llm/izotope-ozone-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig, proprietär",
            "Unterschied": "Mastering-Suite für den fertigen Stereomix"
          }
        ],
        "note": "Aktuellen Preis, Lizenz und Plattformen auf den Seiten der jeweiligen Tools prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Was passiert nach der Testphase?",
            "a": "Laut Handbuch läuft die Software nach 10 Tagen in einem eingeschränkten Demomodus weiter."
          },
          {
            "q": "Gibt es ein eigenständiges Programm?",
            "a": "Ja. Neben den Plug-ins gehört der RX Audio Editor dazu."
          },
          {
            "q": "Reicht Standard für Dialog?",
            "a": "Kernwerkzeuge wie De-bleed und Breath Control sind dabei; prüfen Sie in iZotopes Editionstabelle, ob Ihre Dialogmodule enthalten sind."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "RX 12 ist ein umfangreicher Reparaturbaukasten, der im eigenen Editor oder in der DAW arbeitet, mit maschinellem Lernen in den Kernmodulen. Wählen Sie die Edition nach den benötigten Modulen: Standard für die Dialogtrennung, Advanced für die Film- und TV-Werkzeuge."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — Produktseite, gelesen am 25. Dezember 2026.",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — Versionshinweise: Versionsnummern und Daten.",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — Versionshinweise: Versionsnummern und Daten.",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — Benutzerhandbuch.",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — Benutzerhandbuch.",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[Rechtstexte von iZotope](https://izotope.com/policies/privacy-policy) — Datenschutzerklärung, Analytics-Seite und Lizenzvertrag. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Bericht zur Übernahme durch Boris FX, Juli 2026.",
          "Handbuch: [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) und [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) — Kostenlose App nur für Stem-Trennung",
          "[AudioSmith](/de/power-local-llm/audiosmith-review) — Open-Source-Sprachstudio mit Stimmisolierung",
          "[iZotope Ozone](/de/power-local-llm/izotope-ozone-review) — Mastering-Suite für den fertigen Stereomix",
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
    "title": "iZotope RX 12 Review: separa voz, ruido y reverberación",
    "seoTitle": "iZotope RX 12 Review: separa voz, ruido y reverberación",
    "intro": "iZotope RX 12 es un software de pago para reparar audio en Mac y Windows, con editor propio y plug-ins para DAW. Usa redes neuronales para separar diálogo, ruido y reverberación y dividir música en pistas. La versión actual es la 12.1.0.",
    "metaDescription": "iZotope RX 12 Review: ajusta por separado voz, reverberación y ruido en tu propio equipo. Qué edición comprar, requisitos, datos y alternativas.",
    "twitterDescription": "iZotope RX 12 Review: voz, reverberación y ruido con sus propios controles, en tu equipo. Ediciones, requisitos y tratamiento de datos.",
    "audience": "Editores, podcasters y equipos de posproducción que quieren reparar en su equipo y deben elegir edición.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX reseña",
    "targetKeywords": [
      "izotope rx reseña",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx IA local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**iZotope RX 12 está pensado para rescatar una voz grabada con ruido y eco: según el fabricante, Dialogue Isolate la separa en voz, reverberación y ruido, cada uno con su propio nivel.** Es software instalado en tu Mac o PC, e iZotope [afirma](https://izotope.com/pages/analytics-opt-in) que no sube tus archivos de audio ni tus muestras.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena iZotope RX 12?",
        "answer": "Para limpiar voz hablada, sí, si quieres controlar por separado voz, reverberación y ruido: Dialogue Isolate está en Standard (399 $). Advanced (1399 $) es la necesaria para herramientas de cine y TV como Scene Rebalance. La prueba de 10 días permite comprobarlo antes con tus grabaciones.",
        "bullets": [
          "Elements $99, Standard $399, Advanced $1,399.",
          "Prueba de 10 días y después un modo demo limitado.",
          "Dialogue Isolate ajusta voz, reverberación y ruido por separado."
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
        "label": "¿Qué es iZotope RX 12?",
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
        "label": "Primeros pasos con RX 12",
        "anchor": "setup"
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
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12 es un programa que limpia grabaciones: ruido, eco, chasquidos, saturación y sonidos no deseados."
          },
          {
            "type": "plain-terms",
            "text": "Abres una grabación, dejas que detecte el problema y lo eliminas en el editor o con un plug-in."
          }
        ],
        "items": [
          "Dialogue Isolate da a voz, reverberación y ruido sus propios niveles.",
          "Versión 12.1.0; iZotope la fecha el 15 de octubre de 2026 (notas de Advanced) y el 21 de noviembre de 2026 (notas de Standard).",
          "Aprendizaje automático: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant y más.",
          "Edición: varios módulos de posproducción son solo de Advanced.",
          "Precio: de $99 a $1,399 o por suscripción."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado iZotope RX 12 de forma práctica. Esta reseña se basa en las páginas de producto, notas de versión, manual y textos legales de iZotope."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es iZotope RX 12?",
        "content": [
          "**RX une un editor espectral con plug-ins de reparación.** RX 12, lanzado en abril de 2026, rehízo De-bleed y Breath Control, añadió plug-ins en tiempo real y Scene Rebalance. La 12.1.0 corrige sobre todo permisos de instalación y la activación por suscripción.",
          "iZotope pertenece a [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julio de 2026; antes formaba parte de Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate ofrece modo en tiempo real y otro offline de mayor calidad."
        ],
        "columns": [
          "Dato",
          "Detalles"
        ],
        "rows": [
          {
            "Dato": "Sitio web",
            "Detalles": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "Dato": "Precio",
            "Detalles": "$99 Elements, $399 Standard, $1,399 Advanced; RX 12 Standard también está en iZotope Pro por $25 al mes"
          },
          {
            "Dato": "Prueba",
            "Detalles": "Prueba gratuita de 10 días"
          },
          {
            "Dato": "Plataformas",
            "Detalles": "Mac y Windows (editor y plug-ins)"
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
          "**Sistema:** macOS Sonoma 14.7, Sequoia 15.8 o Tahoe 26.x (Intel o Apple silicon); Windows 10 22H2 u 11 24H2.",
          "**Formatos:** AU, AAX, AudioSuite, VST3 y ARA, solo 64 bits; algunos módulos existen solo en ciertos formatos.",
          "**Solo en Advanced:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, ajuste de EQ y De-rustle.",
          "**Velocidad:** la mejor calidad de Dialogue Isolate va offline con más latencia, mejor para renderizar que para escuchar en directo.",
          "**Pistas:** la reseña de Sound On Sound de julio de 2026 señala que Music Rebalance da cuatro pistas y algunos rivales más."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Primeros pasos con RX 12",
        "content": [
          "**El orden sigue el manual de iZotope.**"
        ],
        "numberedItems": [
          "Instala RX mediante Product Portal y abre RX Audio Editor; la [ventana de autorización](https://docs.izotope.com/rx12/en/authorization.html) aparece en el primer inicio.",
          "Elige la prueba de 10 días, inicia sesión o autoriza con un número de serie (en línea, sin conexión o iLok).",
          "Abre una copia de tu grabación.",
          "Abre [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html), elige el modo Voice o Music y pulsa Learn.",
          "Ajusta lo propuesto y pulsa Render."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Lo que documenta el fabricante",
        "items": [
          "**Dialogue Isolate.** Un algoritmo entrenado con voz, ruido y reverberación separa los tres para ajustar cada nivel.",
          "**Repair Assistant.** Escucha una selección o la reproducción y propone ajustes.",
          "**Music Rebalance.** Redes neuronales separan voz, bajo, percusión y resto, offline o en tiempo real.",
          "**De-bleed y Breath Control.** Rehechos con redes nuevas; De-bleed ya no necesita pista de referencia."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Procesamiento local y datos",
        "content": [
          "**iZotope RX 12 es software instalado que funciona dentro de los programas de audio de tu propio ordenador; ninguna de las páginas leídas describe que tu audio se suba para procesarlo.** La [página de consentimiento de analíticas](https://izotope.com/pages/analytics-opt-in) de iZotope dice: \"We do not collect, listen to, or upload your audio files or samples.\" Sí enumera datos del sistema, registros de fallos y uso de funciones, e indica que \"Usage Data\" puede desactivarse en las preferencias de Product Portal. Esa página aún nombra a Native Instruments USA como empresa.",
          "La [política de privacidad](https://izotope.com/policies/privacy-policy), en vigor desde el 1 de diciembre de 2026, nombra como responsable a Artel Software, Inc., una empresa de Florida que gestiona la marca iZotope. También menciona el contenido de audio que los usuarios suben o transmiten a través de sus \"Services\", que según la política puede usarse para investigación y desarrollo. No aclara si incluye el audio tratado dentro de los plug-ins, así que pregunta a iZotope antes de trabajar con material confidencial."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Entrevista con ruido:** baja ruido y reverberación con Dialogue Isolate sin tocar el nivel de la voz.",
          "**Primera pasada rápida:** Repair Assistant escucha una selección y propone una cadena de reparación.",
          "**Voz baja en una mezcla terminada:** [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html) ajusta por separado voz, bajo, batería y el resto."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Subir demasiado Sensitivity.** El [manual](https://docs.izotope.com/rx12/en/dialogue-isolate.html) advierte de artefactos y voz menos clara.",
          "**Exportar el archivo final en calidad de tiempo real.** En Advanced, Best / Offline está pensado para el editor y los bounces sin conexión.",
          "**Esperar que los controles Gain se apliquen en Stem Split.** El Stem Split de Dialogue Isolate asume 0 dB en cada pista.",
          "**Usarlo solo contra un siseo constante.** Para ruido estacionario, el manual indica que Spectral De-noise puede ir mejor."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Editores de pódcast y entrevistas** que quieren quitar ruido y reverberación en su equipo.",
          "**Equipos de posproducción** que necesitan Scene Rebalance o Ambience Match y justifican Advanced.",
          "**Músicos que reparan tomas** y quizá tengan bastante con Elements o Standard."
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
            "Herramienta": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App gratuita solo para separar pistas"
          },
          {
            "Herramienta": "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Estudio de voz de código abierto con aislamiento de voz"
          },
          {
            "Herramienta": "[iZotope Ozone](/es/power-local-llm/izotope-ozone-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago, propietario",
            "Diferencia principal": "Suite de masterización para la mezcla final"
          }
        ],
        "note": "Consulta precio, licencia y plataformas actuales en la página de cada herramienta."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué pasa tras la prueba?",
            "a": "Según el manual, después de 10 días sigue en modo demo con limitaciones."
          },
          {
            "q": "¿Hay aplicación independiente?",
            "a": "Sí. Además de los plug-ins incluye RX Audio Editor."
          },
          {
            "q": "¿Basta Standard para diálogo?",
            "a": "Trae herramientas clave como De-bleed y Breath Control; revisa la tabla de ediciones de iZotope para tus módulos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "RX 12 es un conjunto de reparación completo que trabaja en tu propio editor o DAW, con aprendizaje automático en sus módulos clave. Elige la edición por los módulos que necesitas: Standard para aislar diálogos, Advanced para las herramientas de cine y TV."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — página de producto, leída el 25 de diciembre de 2026.",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — notas de versión: números y fechas.",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — notas de versión: números y fechas.",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — manual de usuario.",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — manual de usuario.",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[Textos legales de iZotope](https://izotope.com/policies/privacy-policy) — política de privacidad, página de analíticas y contrato de licencia. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — noticia sobre la compra por Boris FX, julio de 2026.",
          "Manual: [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) y [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — App gratuita solo para separar pistas",
          "[AudioSmith](/es/power-local-llm/audiosmith-review) — Estudio de voz de código abierto con aislamiento de voz",
          "[iZotope Ozone](/es/power-local-llm/izotope-ozone-review) — Suite de masterización para la mezcla final",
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
    "title": "iZotope RX 12 Review : isoler voix, bruit et réverbération",
    "seoTitle": "iZotope RX 12 Review : isoler voix, bruit et réverbération",
    "intro": "iZotope RX 12 est un logiciel payant de réparation audio pour Mac et Windows, avec son éditeur et des plug-ins pour DAW. Des réseaux neuronaux séparent dialogue, bruit et réverbération et découpent la musique en pistes. La version actuelle est la 12.1.0.",
    "metaDescription": "iZotope RX 12 Review : réglez séparément voix, réverbération et bruit sur votre ordinateur. Quelle édition choisir, configuration, données, alternatives.",
    "twitterDescription": "iZotope RX 12 Review : voix, réverbération et bruit avec leurs propres réglages, sur votre ordinateur. Éditions, configuration et données.",
    "audience": "Monteurs, podcasteurs et équipes de postproduction qui veulent réparer en local et doivent choisir une édition.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX avis",
    "targetKeywords": [
      "izotope rx avis",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx IA locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**iZotope RX 12 est conçu pour sauver une voix enregistrée dans le bruit et l’écho : selon l’éditeur, Dialogue Isolate la sépare en voix, réverbération et bruit, chacun avec son propre niveau.** C’est un logiciel installé sur votre Mac ou PC, et iZotope [indique](https://izotope.com/pages/analytics-opt-in) ne pas envoyer vos fichiers audio ni vos échantillons.",
    "quickAnswerTop": {
      "fr": {
        "question": "iZotope RX 12 vaut-il son prix ?",
        "answer": "Pour nettoyer de la parole, oui, si vous voulez régler séparément voix, réverbération et bruit : Dialogue Isolate figure dans Standard (399 $). Advanced (1 399 $) sert aux outils cinéma et télé comme Scene Rebalance. L’essai de 10 jours permet de juger d’abord sur vos propres enregistrements.",
        "bullets": [
          "Elements $99, Standard $399, Advanced $1,399.",
          "Essai de 10 jours, puis un mode démo limité.",
          "Dialogue Isolate règle voix, réverbération et bruit séparément."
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
        "label": "Qu’est-ce que iZotope RX 12 ?",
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
        "label": "Bien démarrer avec RX 12",
        "anchor": "setup"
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
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12 est un logiciel qui nettoie les enregistrements : bruit, écho, clics, saturation et sons indésirables."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez un enregistrement, laissez le logiciel repérer le défaut et le retirez dans l’éditeur ou avec un plug-in."
          }
        ],
        "items": [
          "Dialogue Isolate donne à la voix, à la réverbération et au bruit leurs propres niveaux.",
          "Version 12.1.0 ; iZotope la date du 15 octobre 2026 (notes Advanced) et du 21 novembre 2026 (notes Standard).",
          "Apprentissage automatique : Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant et autres.",
          "Édition : plusieurs modules de postproduction sont réservés à Advanced.",
          "Prix : de $99 à $1,399, ou par abonnement."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé iZotope RX 12 en conditions réelles. Cet avis repose sur les pages produit, les notes de version, le manuel et les pages légales d’iZotope."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que iZotope RX 12 ?",
        "content": [
          "**RX associe un éditeur spectral à des plug-ins de réparation.** RX 12, lancé en avril 2026, a reconstruit De-bleed et Breath Control, ajouté des plug-ins temps réel et Scene Rebalance. La 12.1.0 corrige surtout des permissions d’installation et l’activation par abonnement.",
          "iZotope appartient à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) depuis juillet 2026 ; auparavant, il faisait partie de Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate propose un mode temps réel et un mode hors temps réel de meilleure qualité."
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Détails": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "Élément": "Prix",
            "Détails": "$99 Elements, $399 Standard, $1,399 Advanced ; RX 12 Standard est aussi dans iZotope Pro à $25 par mois"
          },
          {
            "Élément": "Essai",
            "Détails": "Essai gratuit de 10 jours"
          },
          {
            "Élément": "Plateformes",
            "Détails": "Mac et Windows (éditeur et plug-ins)"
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
          "**Système :** macOS Sonoma 14.7, Sequoia 15.8 ou Tahoe 26.x (Intel ou Apple silicon) ; Windows 10 22H2 ou 11 24H2.",
          "**Formats :** AU, AAX, AudioSuite, VST3 et ARA, 64 bits uniquement ; certains modules n’existent que dans quelques formats.",
          "**Réservés à Advanced :** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, correspondance d’EQ et De-rustle.",
          "**Vitesse :** la meilleure qualité de Dialogue Isolate se calcule hors temps réel avec plus de latence, plutôt pour le rendu que pour l’écoute en direct.",
          "**Pistes :** le test de Sound On Sound (juillet 2026) relève que Music Rebalance fournit quatre pistes quand certains concurrents en offrent plus."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Bien démarrer avec RX 12",
        "content": [
          "**L’ordre suit le manuel d’iZotope.**"
        ],
        "numberedItems": [
          "Installez RX via le Product Portal et ouvrez RX Audio Editor ; la [fenêtre d’autorisation](https://docs.izotope.com/rx12/en/authorization.html) s’affiche au premier lancement.",
          "Choisissez l’essai de 10 jours, connectez-vous ou autorisez avec un numéro de série (en ligne, hors ligne ou iLok).",
          "Ouvrez une copie de votre enregistrement.",
          "Ouvrez [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html), choisissez le mode Voice ou Music et cliquez sur Learn.",
          "Ajustez les réglages proposés puis cliquez sur Render."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que documente l’éditeur",
        "items": [
          "**Dialogue Isolate.** Un algorithme entraîné sur parole, bruit et réverbération sépare les trois pour régler chaque niveau.",
          "**Repair Assistant.** Écoute une sélection ou la lecture et propose des réglages.",
          "**Music Rebalance.** Des réseaux neuronaux isolent voix, basse, percussions et reste, en temps réel ou non.",
          "**De-bleed et Breath Control.** Reconstruits avec de nouveaux réseaux ; De-bleed n’exige plus de piste de référence."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Traitement local et données",
        "content": [
          "**iZotope RX 12 est un logiciel installé qui fonctionne dans les programmes audio de votre propre ordinateur ; aucune des pages consultées ne décrit un envoi de votre audio pour traitement.** La [page de consentement aux statistiques](https://izotope.com/pages/analytics-opt-in) d’iZotope indique : « We do not collect, listen to, or upload your audio files or samples. » Elle cite en revanche des données système, des journaux de plantage et l’usage des fonctions, et précise que « Usage Data » peut être désactivé dans les préférences de Product Portal. La page nomme encore Native Instruments USA comme société.",
          "La [politique de confidentialité](https://izotope.com/policies/privacy-policy), en vigueur au 1er décembre 2026, désigne comme responsable Artel Software, Inc., société de Floride qui exploite la marque iZotope. Elle mentionne aussi les contenus audio que les utilisateurs envoient ou transmettent via ses « Services », qui peuvent selon elle servir à la recherche et au développement. Elle ne précise pas si cela couvre l’audio traité dans les plug-ins : interrogez iZotope avant de travailler sur des documents confidentiels."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Interview bruyante :** baissez bruit et réverbération avec Dialogue Isolate en conservant le niveau de la voix.",
          "**Premier passage rapide :** Repair Assistant écoute une sélection et propose une chaîne de réparation.",
          "**Voix trop faible dans un mix fini :** [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html) règle séparément voix, basse, batterie et reste."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Pousser Sensitivity trop loin.** Le [manuel](https://docs.izotope.com/rx12/en/dialogue-isolate.html) signale des artefacts et une parole moins claire.",
          "**Rendre le fichier final en qualité temps réel.** Dans Advanced, Best / Offline est destiné à l’éditeur et aux bounces hors ligne.",
          "**Croire que les curseurs Gain s’appliquent au Stem Split.** Le Stem Split de Dialogue Isolate suppose 0 dB par piste.",
          "**L’utiliser contre un simple souffle continu.** Pour un bruit stationnaire, le manuel indique que Spectral De-noise peut faire mieux."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Monteurs de podcasts et d’interviews** qui veulent retirer bruit et réverbération sur leur machine.",
          "**Équipes de postproduction** qui ont besoin de Scene Rebalance ou Ambience Match et peuvent justifier Advanced.",
          "**Musiciens qui réparent des prises** et peuvent se contenter d’Elements ou Standard."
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
            "Outil": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application gratuite de séparation de pistes"
          },
          {
            "Outil": "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Studio vocal open source avec isolation de la voix"
          },
          {
            "Outil": "[iZotope Ozone](/fr/power-local-llm/izotope-ozone-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant, propriétaire",
            "Différence principale": "Suite de mastering pour le mix final"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes sur la page de chaque outil."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Que se passe-t-il après l’essai ?",
            "a": "Selon le manuel, le logiciel continue en mode démo limité après les 10 jours."
          },
          {
            "q": "Existe-t-il une application autonome ?",
            "a": "Oui. RX comprend le RX Audio Editor en plus des plug-ins."
          },
          {
            "q": "Standard suffit-il pour le dialogue ?",
            "a": "Elle inclut des outils clés comme De-bleed et Breath Control ; vérifiez vos modules dans le tableau des éditions d’iZotope."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RX 12 est une boîte à outils de réparation poussée qui travaille dans votre éditeur ou votre DAW, avec de l’apprentissage automatique dans ses modules clés. Choisissez l’édition selon les modules nécessaires : Standard pour l’isolation des dialogues, Advanced pour les outils cinéma et télé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — page produit, consultée le 25 décembre 2026.",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — notes de version : numéros et dates.",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — notes de version : numéros et dates.",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — manuel utilisateur.",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — manuel utilisateur.",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[Pages juridiques d’iZotope](https://izotope.com/policies/privacy-policy) — politique de confidentialité, page de statistiques et contrat de licence. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — article sur le rachat par Boris FX, juillet 2026.",
          "Manuel : [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) et [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — Application gratuite de séparation de pistes",
          "[AudioSmith](/fr/power-local-llm/audiosmith-review) — Studio vocal open source avec isolation de la voix",
          "[iZotope Ozone](/fr/power-local-llm/izotope-ozone-review) — Suite de mastering pour le mix final",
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
    "title": "iZotope RX 12レビュー：声・残響・ノイズを分離",
    "seoTitle": "iZotope RX 12レビュー：声・残響・ノイズを分離",
    "intro": "iZotope RX 12はMacとWindows向けの有料音声修復ソフトで、専用エディターとDAW用プラグインがあります。ニューラルネットで台詞・ノイズ・残響を分離し、音楽をステムに分けます。現行版は12.1.0です。",
    "metaDescription": "iZotope RX 12レビュー：声、残響、ノイズを手元のPCで個別に調整。どのエディションを選ぶか、動作環境、データの扱い、代替ソフトを解説します。",
    "twitterDescription": "iZotope RX 12レビュー：声、残響、ノイズを別々のレベルで手元のPCで調整。エディション、動作環境、データの扱い。",
    "audience": "自分のパソコンで音声修復をしたく、エディション選びが必要な編集者、ポッドキャスター、ポストプロダクション担当者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX レビュー",
    "targetKeywords": [
      "izotope rx レビュー",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx ローカルAI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**iZotope RX 12はノイズや反響の多い音声録音を立て直すためのソフトです。メーカーによると、Dialogue Isolateが声、残響、ノイズに分け、それぞれのレベルを個別に調整できます。** MacやPCにインストールして使うソフトで、iZotopeは音声ファイルやサンプルをアップロードしないと[説明しています](https://izotope.com/pages/analytics-opt-in)。",
    "quickAnswerTop": {
      "ja": {
        "question": "iZotope RX 12は買う価値がありますか？",
        "answer": "話し声の修復で声、残響、ノイズを別々に調整したいなら、価値があります。Dialogue IsolateはStandard（399ドル）に含まれます。Scene Rebalanceなど映像制作向けの機能が必要ならAdvanced（1,399ドル）です。10日間の試用版で自分の録音を先に確認できます。",
        "bullets": [
          "Elements $99、Standard $399、Advanced $1,399。",
          "10日間の体験版の後は機能制限付きのデモになります。",
          "Dialogue Isolateは声、残響、ノイズを個別に調整。"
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
        "label": "iZotope RX 12とは",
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
        "label": "RX 12の始め方",
        "anchor": "setup"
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
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12は、ノイズ、反響、クリック、音割れ、不要な音を取り除く録音クリーニングソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "録音を開いて問題を検出させ、エディターかプラグインで取り除きます。"
          }
        ],
        "items": [
          "Dialogue Isolateは声、残響、ノイズにそれぞれのレベル調整を備えます。",
          "バージョン12.1.0。iZotopeの日付は2026年10月15日（Advancedのノート）と11月21日（Standardのノート）です。",
          "機械学習：Dialogue Isolate、Music Rebalance、Breath Control、De-bleed、Repair Assistantなど。",
          "エディション：ポストプロ向けの一部モジュールはAdvanced限定。",
          "価格：$99から$1,399、またはサブスク。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはiZotope RX 12を実機で検証していません。本レビューはiZotopeの製品ページ、リリースノート、ユーザーガイド、法的文書に基づきます。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "iZotope RX 12とは",
        "content": [
          "**RXはスペクトル編集エディターと修復プラグインを組み合わせた製品です。** 2026年4月に登場したRX 12はDe-bleedとBreath Controlを作り直し、リアルタイムプラグインとScene Rebalanceを追加しました。12.1.0は主にインストール時の権限とサブスク認証の修正です。",
          "iZotopeは2026年7月から[Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)の傘下です。それ以前はNative Instrumentsの一部でした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Elements $99、Standard $399、Advanced $1,399。** Dialogue Isolateはリアルタイムと高品質オフラインの2モードです。"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "内容": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "項目": "価格",
            "内容": "Elements $99、Standard $399、Advanced $1,399。RX 12 StandardはiZotope Pro（月$25）にも含まれます"
          },
          {
            "項目": "体験版",
            "内容": "10日間の無料体験版"
          },
          {
            "項目": "対応環境",
            "内容": "Mac・Windows（エディターとプラグイン）"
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
          "**OS：**macOS Sonoma 14.7、Sequoia 15.8、Tahoe 26.x（IntelまたはApple silicon）。Windows 10 22H2または11 24H2。",
          "**形式：**AU、AAX、AudioSuite、VST3、ARA（64ビットのみ）。一部モジュールは限られた形式のみです。",
          "**Advanced限定：**Scene Rebalance、Trim Silence、Ambience Match、Dialogue Contour、EQマッチング、De-rustle。",
          "**速度：**Dialogue Isolateの最高品質はオフライン処理で遅延が大きく、書き出し向きです。",
          "**ステム：**Sound On Soundの2026年7月のレビューは、Music Rebalanceは4ステムで、より多く分離できる競合もあると指摘しています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "RX 12の始め方",
        "content": [
          "**順序はiZotopeのユーザーガイドに沿っています。**"
        ],
        "numberedItems": [
          "Product PortalでRXをインストールし、RX Audio Editorを開きます。初回起動時に[認証画面](https://docs.izotope.com/rx12/en/authorization.html)が表示されます。",
          "10日間の試用を選ぶか、サインインするか、シリアル番号で認証します（オンライン、オフライン、iLok）。",
          "録音のコピーを開きます。",
          "[Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html)を開き、VoiceかMusicのモードを選んでLearnを押します。",
          "提案された設定を調整し、Renderを押します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "メーカーの公式情報にある機能",
        "items": [
          "**Dialogue Isolate。**音声、ノイズ、残響データで学習したアルゴリズムが3つに分離し、それぞれの音量を調整できます。",
          "**Repair Assistant。**選択範囲や再生音を聴いて修復設定を提案します。",
          "**Music Rebalance。**ニューラルネットがボーカル、ベース、打楽器、その他をオフラインまたはリアルタイムで分けます。",
          "**De-bleedとBreath Control。**新しいニューラルネットで再構築。De-bleedは参照トラックが不要になりました。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ローカル処理とデータの扱い",
        "content": [
          "**iZotope RX 12は自分のコンピューターのオーディオソフト内で動くインストール型のソフトウェアで、確認したどのページにも処理のために音声をアップロードするという説明はありません。** iZotopeの[分析データの同意ページ](https://izotope.com/pages/analytics-opt-in)には「We do not collect, listen to, or upload your audio files or samples.」と書かれています。一方でシステム情報、クラッシュログ、機能の利用状況は収集対象として挙げられ、Product Portalの環境設定で「Usage Data」をオフにできるとしています。同ページの会社名は今もNative Instruments USAです。",
          "2026年12月1日発効の[プライバシーポリシー](https://izotope.com/policies/privacy-policy)は、iZotopeブランドを運営するフロリダ州の企業Artel Software, Inc.を管理者としています。また、利用者が「Services」を通じてアップロードまたは送信する音声コンテンツも挙げ、研究開発に使う場合があるとしています。プラグイン内で処理する音声が含まれるかは明記されていないため、機密素材を扱う前にiZotopeへ確認してください。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**ノイズの多いインタビュー：**声のレベルを保ったまま、Dialogue Isolateでノイズと残響を下げます。",
          "**まず一通り直す：**Repair Assistantが選択範囲を聞き、修復の組み合わせを提案します。",
          "**完成したミックスで歌が小さい：**[Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)で声、ベース、ドラム、その他を個別に調整します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**Sensitivityを上げすぎる。** [ガイド](https://docs.izotope.com/rx12/en/dialogue-isolate.html)はアーティファクトや明瞭度低下を警告しています。",
          "**最終版をリアルタイム品質で書き出す。** AdvancedのBest / Offlineはエディターとオフラインバウンス向けです。",
          "**Stem SplitでGainスライダーが反映されると思う。** Dialogue IsolateのStem Splitは各ステムを0 dBとして扱います。",
          "**一定のヒスノイズだけに使う。** 定常ノイズにはSpectral De-noiseの方が合う場合があるとガイドは説明しています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**手元でノイズと残響を除きたい**ポッドキャストやインタビューの編集者。",
          "**Scene RebalanceやAmbience Matchが必要で**、Advancedの費用を正当化できるポストプロ。",
          "**テイクを直したい音楽家**は、ElementsやStandardで足りる場合もあります。"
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
            "ツール": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応OS": "Windows, Mac, Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "ステム分離に特化した無料アプリ"
          },
          {
            "ツール": "[AudioSmith](/ja/power-local-llm/audiosmith-review)",
            "対応OS": "Mac",
            "価格・ライセンス": "無料・AGPL-3.0",
            "主な違い": "音声分離も備えたオープンソース音声スタジオ"
          },
          {
            "ツール": "[iZotope Ozone](/ja/power-local-llm/izotope-ozone-review)",
            "対応OS": "Mac, Windows",
            "価格・ライセンス": "有料・非公開ソース",
            "主な違い": "仕上げのステレオミックス向けマスタリング"
          }
        ],
        "note": "最新の価格、ライセンス、対応環境は各ツールの公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "体験期間が終わるとどうなりますか？",
            "a": "ガイドによると、10日後は制限付きのデモモードで動きます。"
          },
          {
            "q": "単体アプリはありますか？",
            "a": "はい。プラグインに加えてRX Audio Editorが付属します。"
          },
          {
            "q": "台詞編集はStandardで足りますか？",
            "a": "De-bleedやBreath Controlなど主要機能はあります。必要なモジュールはiZotopeのエディション表で確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "RX 12は自分のエディターやDAW内で作業できる本格的な修復ツール群で、主要モジュールに機械学習を使います。必要なモジュールでエディションを選びましょう。台詞の分離はStandard、映像制作向けの機能はAdvancedです。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — 製品ページ（2026年12月25日確認）。",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — リリースノート（バージョンと日付）。",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — リリースノート（バージョンと日付）。",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — ユーザーガイド。",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — ユーザーガイド。",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[iZotopeの法的ページ](https://izotope.com/policies/privacy-policy) — プライバシーポリシー、分析データのページ、使用許諾契約。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FXによる買収の報道（2026年7月）。",
          "ユーザーガイド：[Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html)と[Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review) — ステム分離に特化した無料アプリ",
          "[AudioSmith](/ja/power-local-llm/audiosmith-review) — 音声分離も備えたオープンソース音声スタジオ",
          "[iZotope Ozone](/ja/power-local-llm/izotope-ozone-review) — 仕上げのステレオミックス向けマスタリング",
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
    "title": "iZotope RX 12 Review: separe voz, ruído e reverberação",
    "seoTitle": "iZotope RX 12 Review: separe voz, ruído e reverberação",
    "intro": "O iZotope RX 12 é um software pago de reparo de áudio para Mac e Windows, com editor próprio e plug-ins para DAW. Redes neurais separam diálogo, ruído e reverberação e dividem músicas em stems. A versão atual é a 12.1.0.",
    "metaDescription": "iZotope RX 12 Review: ajuste voz, reverberação e ruído separadamente no seu computador. Qual edição comprar, requisitos, dados e alternativas.",
    "twitterDescription": "iZotope RX 12 Review: voz, reverberação e ruído com controles próprios, no seu computador. Edições, requisitos e uso de dados.",
    "audience": "Editores, podcasters e pós-produção que querem reparar áudio no próprio computador e precisam escolher a edição.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX análise",
    "targetKeywords": [
      "izotope rx análise",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx IA local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**O iZotope RX 12 foi feito para salvar uma voz gravada com ruído e eco: segundo o fabricante, o Dialogue Isolate a separa em voz, reverberação e ruído, cada um com seu próprio nível.** É um software instalado no seu Mac ou PC, e a iZotope [informa](https://izotope.com/pages/analytics-opt-in) que não envia seus arquivos de áudio nem samples.",
    "quickAnswerTop": {
      "pt": {
        "question": "O iZotope RX 12 vale a pena?",
        "answer": "Para limpar fala, sim, se você quer controlar voz, reverberação e ruído separadamente: o Dialogue Isolate está na Standard (US$ 399). A Advanced (US$ 1.399) é a indicada para ferramentas de cinema e TV como o Scene Rebalance. O teste de 10 dias permite conferir antes nas suas gravações.",
        "bullets": [
          "Elements $99, Standard $399, Advanced $1,399.",
          "Teste de 10 dias e depois um modo demo limitado.",
          "O Dialogue Isolate ajusta voz, reverberação e ruído separadamente."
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
        "label": "O que é o iZotope RX 12?",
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
        "label": "Primeiros passos com o RX 12",
        "anchor": "setup"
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
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O iZotope RX 12 é um software que limpa gravações: ruído, eco, estalos, clipping e sons indesejados."
          },
          {
            "type": "plain-terms",
            "text": "Você abre uma gravação, deixa o programa achar o problema e o remove no editor ou com um plug-in."
          }
        ],
        "items": [
          "O Dialogue Isolate dá a voz, reverberação e ruído níveis próprios.",
          "Versão 12.1.0; a iZotope a data em 15 de outubro de 2026 (notas da Advanced) e 21 de novembro de 2026 (notas da Standard).",
          "Aprendizado de máquina: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant e outros.",
          "Edição: vários módulos de pós-produção são exclusivos da Advanced.",
          "Preço: de $99 a $1,399 ou por assinatura."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o iZotope RX 12 na prática. Esta análise se baseia nas páginas do produto, notas de versão, manual e textos legais da iZotope."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o iZotope RX 12?",
        "content": [
          "**O RX junta um editor espectral a plug-ins de reparo.** O RX 12, lançado em abril de 2026, refez o De-bleed e o Breath Control, trouxe plug-ins em tempo real e o Scene Rebalance. A 12.1.0 corrige principalmente permissões de instalação e a ativação por assinatura.",
          "A iZotope pertence à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julho de 2026; antes fazia parte da Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Elements $99, Standard $399, Advanced $1,399.** O Dialogue Isolate tem modo em tempo real e modo offline de maior qualidade."
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Site",
            "Detalhes": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "Item": "Preço",
            "Detalhes": "$99 Elements, $399 Standard, $1,399 Advanced; o RX 12 Standard também está no iZotope Pro por $25 ao mês"
          },
          {
            "Item": "Teste",
            "Detalhes": "Teste grátis de 10 dias"
          },
          {
            "Item": "Plataformas",
            "Detalhes": "Mac e Windows (editor e plug-ins)"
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
          "**Sistema:** macOS Sonoma 14.7, Sequoia 15.8 ou Tahoe 26.x (Intel ou Apple silicon); Windows 10 22H2 ou 11 24H2.",
          "**Formatos:** AU, AAX, AudioSuite, VST3 e ARA, só 64 bits; alguns módulos existem apenas em certos formatos.",
          "**Só na Advanced:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, casamento de EQ e De-rustle.",
          "**Velocidade:** a melhor qualidade do Dialogue Isolate roda offline com mais latência, mais para renderizar que para ouvir ao vivo.",
          "**Stems:** a análise da Sound On Sound de julho de 2026 nota que o Music Rebalance entrega quatro stems, menos que alguns concorrentes."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Primeiros passos com o RX 12",
        "content": [
          "**A ordem segue o manual da iZotope.**"
        ],
        "numberedItems": [
          "Instale o RX pelo Product Portal e abra o RX Audio Editor; a [janela de autorização](https://docs.izotope.com/rx12/en/authorization.html) aparece na primeira abertura.",
          "Escolha o teste de 10 dias, entre na conta ou autorize com número de série (online, offline ou iLok).",
          "Abra uma cópia da gravação.",
          "Abra o [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html), escolha o modo Voice ou Music e clique em Learn.",
          "Ajuste as sugestões e clique em Render."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que o fabricante documenta",
        "items": [
          "**Dialogue Isolate.** Um algoritmo treinado com fala, ruído e reverberação separa os três para ajustar cada nível.",
          "**Repair Assistant.** Ouve uma seleção ou a reprodução e propõe ajustes.",
          "**Music Rebalance.** Redes neurais separam voz, baixo, percussão e o resto, offline ou em tempo real.",
          "**De-bleed e Breath Control.** Refeitos com novas redes; o De-bleed não precisa mais de faixa de referência."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Processamento local e dados",
        "content": [
          "**O iZotope RX 12 é um software instalado que roda dentro dos programas de áudio do seu próprio computador; nenhuma das páginas lidas descreve o envio do seu áudio para processamento.** A [página de consentimento de análises](https://izotope.com/pages/analytics-opt-in) da iZotope diz: \"We do not collect, listen to, or upload your audio files or samples.\" Ela lista, porém, dados do sistema, registros de falhas e uso de recursos, e informa que \"Usage Data\" pode ser desligado nas preferências do Product Portal. A página ainda cita a Native Instruments USA como empresa.",
          "A [política de privacidade](https://izotope.com/policies/privacy-policy), em vigor desde 1º de dezembro de 2026, aponta como controladora a Artel Software, Inc., empresa da Flórida que opera a marca iZotope. Ela também cita conteúdo de áudio que os usuários enviam ou transmitem pelos seus \"Services\", que, segundo a política, pode ser usado em pesquisa e desenvolvimento. Não esclarece se isso abrange o áudio tratado dentro dos plug-ins; consulte a iZotope antes de trabalhar com material confidencial."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Entrevista com ruído:** reduza ruído e reverberação com o Dialogue Isolate mantendo o nível da voz.",
          "**Primeira passada rápida:** o Repair Assistant ouve uma seleção e propõe uma cadeia de reparo.",
          "**Voz baixa em uma mixagem pronta:** o [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html) ajusta voz, baixo, bateria e o restante separadamente."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Exagerar no Sensitivity.** O [manual](https://docs.izotope.com/rx12/en/dialogue-isolate.html) alerta para artefatos e fala menos clara.",
          "**Renderizar o arquivo final em qualidade de tempo real.** Na Advanced, Best / Offline é para o editor e bounces offline.",
          "**Esperar que os controles Gain valham no Stem Split.** O Stem Split do Dialogue Isolate assume 0 dB em cada faixa.",
          "**Usá-lo só contra um chiado constante.** Para ruído estacionário, o manual diz que o Spectral De-noise pode funcionar melhor."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Editores de podcast e entrevistas** que querem tirar ruído e reverberação no próprio computador.",
          "**Equipes de pós-produção** que precisam de Scene Rebalance ou Ambience Match e justificam a Advanced.",
          "**Músicos que consertam tomadas** e talvez se virem com Elements ou Standard."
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
            "Ferramenta": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App grátis só para separar stems"
          },
          {
            "Ferramenta": "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Estúdio de voz open source com isolamento de voz"
          },
          {
            "Ferramenta": "[iZotope Ozone](/pt/power-local-llm/izotope-ozone-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago, proprietário",
            "Diferença principal": "Suíte de masterização para a mix final"
          }
        ],
        "note": "Confira preço, licença e plataformas atuais na página de cada ferramenta."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O que acontece depois do teste?",
            "a": "Segundo o manual, após 10 dias o programa segue em modo demo com limitações."
          },
          {
            "q": "Existe aplicativo independente?",
            "a": "Sim. Além dos plug-ins há o RX Audio Editor."
          },
          {
            "q": "A Standard basta para diálogo?",
            "a": "Ela traz ferramentas centrais como De-bleed e Breath Control; confira seus módulos na tabela de edições da iZotope."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O RX 12 é um conjunto de reparo completo que trabalha no seu próprio editor ou DAW, com aprendizado de máquina nos módulos principais. Escolha a edição pelos módulos de que precisa: Standard para isolar diálogos, Advanced para as ferramentas de cinema e TV."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — página do produto, lida em 25 de dezembro de 2026.",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — notas de versão: números e datas.",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — notas de versão: números e datas.",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — manual do usuário.",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — manual do usuário.",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[Textos legais da iZotope](https://izotope.com/policies/privacy-policy) — política de privacidade, página de análises e contrato de licença. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — notícia sobre a aquisição pela Boris FX, julho de 2026.",
          "Manual: [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) e [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — App grátis só para separar stems",
          "[AudioSmith](/pt/power-local-llm/audiosmith-review) — Estúdio de voz open source com isolamento de voz",
          "[iZotope Ozone](/pt/power-local-llm/izotope-ozone-review) — Suíte de masterização para a mix final",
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
    "title": "مراجعة iZotope RX 12: افصل الصوت عن الضجيج والصدى",
    "seoTitle": "مراجعة iZotope RX 12: افصل الصوت عن الضجيج والصدى",
    "intro": "iZotope RX 12 برنامج مدفوع لإصلاح الصوت على Mac وWindows، له محرر خاص وإضافات لبرامج DAW. تفصل الشبكات العصبية فيه الحوار عن الضجيج والصدى وتقسم الموسيقى إلى مسارات. الإصدار الحالي 12.1.0.",
    "metaDescription": "مراجعة iZotope RX 12: اضبط مستوى الصوت والصدى والضجيج كلًا على حدة على حاسوبك. أي إصدار تشتري، ومتطلبات النظام، ومعالجة البيانات، والبدائل.",
    "twitterDescription": "مراجعة iZotope RX 12: تحكّم مستقل بالصوت والصدى والضجيج على حاسوبك. الإصدارات والمتطلبات ومعالجة البيانات.",
    "audience": "المحررون وصناع البودكاست وفرق ما بعد الإنتاج الذين يريدون إصلاح الصوت على أجهزتهم ويحتاجون لاختيار النسخة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX مراجعة",
    "targetKeywords": [
      "izotope rx مراجعة",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx الذكاء الاصطناعي المحلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**صُمم iZotope RX 12 لإنقاذ تسجيل كلام مليء بالضجيج والصدى: وفق الشركة المطوّرة تقسّمه أداة Dialogue Isolate إلى صوت وصدى وضجيج، لكلٍّ منها مستوى مستقل.** وهو برنامج يُثبَّت على ماك أو ويندوز، و[تذكر](https://izotope.com/pages/analytics-opt-in) iZotope أنها لا ترفع ملفاتك الصوتية أو عيّناتك.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق iZotope RX 12 ثمنه؟",
        "answer": "لتنظيف الكلام نعم، إن أردت التحكم بالصوت والصدى والضجيج كلًا على حدة: أداة Dialogue Isolate موجودة في Standard (399 دولارًا). أما Advanced (1399 دولارًا) فلأدوات الأفلام والتلفزيون مثل Scene Rebalance. وتتيح التجربة لعشرة أيام فحصه أولًا على تسجيلاتك.",
        "bullets": [
          "Elements بسعر $99 وStandard بسعر $399 وAdvanced بسعر $1,399.",
          "تجربة 10 أيام ثم وضع عرض محدود.",
          "تضبط Dialogue Isolate الصوت والصدى والضجيج كلًا على حدة."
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
        "label": "ما هو iZotope RX 12؟",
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
        "label": "البدء مع RX 12",
        "anchor": "setup"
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
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12 برنامج ينظف التسجيلات من الضجيج والصدى والطقطقات والتشويه والأصوات غير المرغوبة."
          },
          {
            "type": "plain-terms",
            "text": "تفتح التسجيل وتدع البرنامج يكتشف المشكلة ثم تزيلها في المحرر أو بإضافة."
          }
        ],
        "items": [
          "تمنح Dialogue Isolate كلًا من الصوت والصدى والضجيج مستوى مستقلًا.",
          "الإصدار 12.1.0؛ تؤرخه iZotope بـ 15 أكتوبر 2026 (ملاحظات Advanced) و21 نوفمبر 2026 (ملاحظات Standard).",
          "تعلم الآلة: Dialogue Isolate وMusic Rebalance وBreath Control وDe-bleed وRepair Assistant وغيرها.",
          "النسخة: عدة وحدات لما بعد الإنتاج حصرية لـ Advanced.",
          "السعر: من $99 إلى $1,399 أو بالاشتراك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum برنامج iZotope RX 12 عمليًا. تستند هذه المراجعة إلى صفحات المنتج وملاحظات الإصدار ودليل المستخدم والصفحات القانونية لدى iZotope."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو iZotope RX 12؟",
        "content": [
          "**يجمع RX بين محرر طيفي وإضافات إصلاح.** أعاد RX 12 الصادر في أبريل 2026 بناء De-bleed وBreath Control وأضاف إضافات لحظية وScene Rebalance. ويصلح 12.1.0 أساسًا صلاحيات التثبيت وتفعيل الاشتراك.",
          "تتبع iZotope شركة [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) منذ يوليو 2026، وكانت قبل ذلك جزءًا من Native Instruments."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**Elements بسعر $99 وStandard بسعر $399 وAdvanced بسعر $1,399.** لـ Dialogue Isolate وضع لحظي ووضع غير لحظي أعلى جودة."
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "البند": "السعر",
            "التفاصيل": "$99 لـ Elements و$399 لـ Standard و$1,399 لـ Advanced؛ ويشمل iZotope Pro بـ $25 شهريًا نسخة RX 12 Standard"
          },
          {
            "البند": "النسخة التجريبية",
            "التفاصيل": "تجربة مجانية لمدة 10 أيام"
          },
          {
            "البند": "المنصات",
            "التفاصيل": "Mac وWindows (محرر وإضافات)"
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
          "**نظام التشغيل:** macOS Sonoma 14.7 أو Sequoia 15.8 أو Tahoe 26.x (Intel أو معالج Apple)؛ وWindows 10 22H2 أو 11 24H2.",
          "**الصيغ:** AU وAAX وAudioSuite وVST3 وARA بمعمارية 64 بت فقط؛ وبعض الوحدات في صيغ محددة فقط.",
          "**حصرية لـ Advanced:** Scene Rebalance وTrim Silence وAmbience Match وDialogue Contour ومطابقة المعادل وDe-rustle.",
          "**السرعة:** أعلى جودة في Dialogue Isolate تعمل غير لحظيًا بتأخير أكبر، فهي للتصدير أكثر من المراقبة المباشرة.",
          "**المسارات:** تشير مراجعة Sound On Sound في يوليو 2026 إلى أن Music Rebalance يخرج أربعة مسارات بينما يقدم بعض المنافسين أكثر."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "البدء مع RX 12",
        "content": [
          "**الترتيب وفق دليل مستخدم iZotope.**"
        ],
        "numberedItems": [
          "ثبّت RX عبر Product Portal وافتح RX Audio Editor؛ تظهر [نافذة التفعيل](https://docs.izotope.com/rx12/en/authorization.html) عند أول تشغيل.",
          "اختر التجربة لعشرة أيام أو سجّل الدخول أو فعّل برقم تسلسلي (عبر الإنترنت أو دون اتصال أو iLok).",
          "افتح نسخة من تسجيلك.",
          "افتح [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) واختر وضع Voice أو Music ثم انقر Learn.",
          "عدّل الإعدادات المقترحة ثم انقر Render."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما توثقه الشركة",
        "items": [
          "**Dialogue Isolate.** خوارزمية مدربة على الكلام والضجيج والصدى تفصل الثلاثة لضبط مستوى كل منها.",
          "**Repair Assistant.** يستمع إلى تحديد أو إلى التشغيل ويقترح إعدادات إصلاح.",
          "**Music Rebalance.** تفصل الشبكات العصبية الغناء والجهير والإيقاع والباقي، لحظيًا أو غير لحظي.",
          "**De-bleed وBreath Control.** أُعيد بناؤهما بشبكات جديدة، ولم يعد De-bleed يحتاج مسارًا مرجعيًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "المعالجة المحلية والبيانات",
        "content": [
          "**iZotope RX 12 برنامج يُثبَّت ويعمل داخل برامج الصوت على حاسوبك؛ ولا تصف أي من الصفحات المقروءة رفع صوتك لمعالجته.** تقول [صفحة الموافقة على التحليلات](https://izotope.com/pages/analytics-opt-in) لدى iZotope: \"We do not collect, listen to, or upload your audio files or samples.\" لكنها تذكر بيانات النظام وسجلات الأعطال واستخدام المزايا، وتفيد بإمكانية إيقاف \"Usage Data\" من تفضيلات Product Portal. ولا تزال الصفحة تذكر Native Instruments USA بوصفها الشركة.",
          "تذكر [سياسة الخصوصية](https://izotope.com/policies/privacy-policy) السارية منذ 1 ديسمبر 2026 أن الجهة المتحكمة هي Artel Software, Inc.، وهي شركة في ولاية فلوريدا تدير علامة iZotope. وتورد أيضًا المحتوى الصوتي الذي يرفعه المستخدمون أو يرسلونه عبر \"Services\"، وتقول إنه قد يُستخدم في البحث والتطوير. ولا توضح ما إذا كان ذلك يشمل الصوت المعالَج داخل الإضافات، لذا اسأل iZotope قبل العمل على مواد سرية."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**مقابلة مليئة بالضجيج:** اخفض الضجيج والصدى بأداة Dialogue Isolate مع الحفاظ على مستوى الصوت.",
          "**تمريرة أولى سريعة:** يستمع Repair Assistant إلى التحديد ويقترح سلسلة إصلاح.",
          "**صوت خافت في مزج جاهز:** تضبط [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html) الصوت والباس والطبول وبقية العناصر كلًا على حدة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**رفع Sensitivity أكثر من اللازم.** يحذر [الدليل](https://docs.izotope.com/rx12/en/dialogue-isolate.html) من تشوهات وضعف وضوح الكلام.",
          "**إخراج الملف النهائي بجودة الزمن الحقيقي.** في Advanced، وضع Best / Offline مخصص للمحرر والتصدير دون اتصال.",
          "**توقّع سريان مقابض Gain على Stem Split.** يفترض Stem Split في Dialogue Isolate ‏0 ديسيبل لكل مسار.",
          "**استخدامه لإزالة هسيس ثابت فقط.** يذكر الدليل أن Spectral De-noise قد يكون أنسب للضجيج الثابت."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**محررو البودكاست والمقابلات** الراغبون بإزالة الضجيج والصدى على أجهزتهم.",
          "**فرق ما بعد الإنتاج** التي تحتاج Scene Rebalance أو Ambience Match وتبرر تكلفة Advanced.",
          "**موسيقيون يصلحون تسجيلاتهم** وقد تكفيهم Elements أو Standard."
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
            "الأداة": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows, Mac, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق مجاني لفصل المسارات فقط"
          },
          {
            "الأداة": "[AudioSmith](/ar/power-local-llm/audiosmith-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "استوديو صوت مفتوح المصدر مع عزل الصوت"
          },
          {
            "الأداة": "[iZotope Ozone](/ar/power-local-llm/izotope-ozone-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع ومغلق المصدر",
            "الفرق الرئيسي": "حزمة ماسترينغ للمزيج النهائي"
          }
        ],
        "note": "تحقق من السعر والرخصة والمنصات الحالية في صفحة كل أداة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ماذا يحدث بعد التجربة؟",
            "a": "وفق الدليل يستمر البرنامج بعد 10 أيام في وضع عرض بقيود."
          },
          {
            "q": "هل يوجد تطبيق مستقل؟",
            "a": "نعم. يتضمن RX محرر RX Audio Editor إلى جانب الإضافات."
          },
          {
            "q": "هل تكفي Standard للحوار؟",
            "a": "تتضمن أدوات أساسية مثل De-bleed وBreath Control؛ راجع جدول النسخ لدى iZotope للوحدات التي تحتاجها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "RX 12 حزمة إصلاح متعمقة تعمل داخل محررك أو برنامج DAW، وتستخدم تعلم الآلة في وحداتها الأساسية. اختر الإصدار بحسب الوحدات التي تحتاجها: Standard لعزل الحوار وAdvanced لأدوات الأفلام والتلفزيون."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — ملاحظات الإصدار: الأرقام والتواريخ.",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — ملاحظات الإصدار: الأرقام والتواريخ.",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — دليل المستخدم.",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — دليل المستخدم.",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[الصفحات القانونية لدى iZotope](https://izotope.com/policies/privacy-policy) — سياسة الخصوصية وصفحة التحليلات واتفاقية الترخيص. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — تقرير عن استحواذ Boris FX، يوليو 2026.",
          "دليل المستخدم: [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) و[Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — تطبيق مجاني لفصل المسارات فقط",
          "[AudioSmith](/ar/power-local-llm/audiosmith-review) — استوديو صوت مفتوح المصدر مع عزل الصوت",
          "[iZotope Ozone](/ar/power-local-llm/izotope-ozone-review) — حزمة ماسترينغ للمزيج النهائي",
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
    "title": "iZotope RX 12 评测：分离人声、混响与噪声",
    "seoTitle": "iZotope RX 12 评测：分离人声、混响与噪声",
    "intro": "iZotope RX 12 是面向 Mac 和 Windows 的付费音频修复软件，带独立编辑器和 DAW 插件。它用神经网络分离对白、噪声和混响，并把音乐拆成分轨。当前版本为 12.1.0。",
    "metaDescription": "iZotope RX 12 评测：在自己的电脑上分别调节人声、混响和噪声。该买哪个版本、系统要求、数据处理方式与替代软件一文讲清。",
    "twitterDescription": "iZotope RX 12 评测：人声、混响、噪声各有独立调节，在自己电脑上处理。版本、要求与数据处理。",
    "audience": "想在本机修复音频、需要选择版本的剪辑师、播客创作者和后期制作人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX 评测",
    "targetKeywords": [
      "izotope rx 评测",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx 本地 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**iZotope RX 12 旨在挽救嘈杂、带回声的人声录音：据厂商介绍，Dialogue Isolate 将其分成人声、混响和噪声，各自独立调节电平。** 它是安装在 Mac 或 PC 上的软件，iZotope [表示](https://izotope.com/pages/analytics-opt-in)不会上传你的音频文件或采样。",
    "quickAnswerTop": {
      "zh": {
        "question": "iZotope RX 12 值得买吗？",
        "answer": "做语音清理、需要分别控制人声、混响和噪声的话，值得：Dialogue Isolate 包含在 Standard 版（399 美元）。若需要 Scene Rebalance 等影视工具，请选 Advanced 版（1,399 美元）。10 天试用可先用自己的录音验证。",
        "bullets": [
          "Elements $99，Standard $399，Advanced $1,399。",
          "10 天试用，之后为受限的演示模式。",
          "Dialogue Isolate 分别调节人声、混响和噪声。"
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
        "label": "iZotope RX 12 是什么？",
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
        "label": "RX 12 入门步骤",
        "anchor": "setup"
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
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12 是清理录音中噪声、回声、爆音、削波和杂音的软件。"
          },
          {
            "type": "plain-terms",
            "text": "打开录音，让软件找出问题，再在编辑器或插件里去掉它。"
          }
        ],
        "items": [
          "Dialogue Isolate 为人声、混响和噪声提供各自的电平控制。",
          "版本 12.1.0；iZotope 标注的日期为 2026年10月15日（Advanced 说明）和 2026年11月21日（Standard 说明）。",
          "机器学习：Dialogue Isolate、Music Rebalance、Breath Control、De-bleed、Repair Assistant 等。",
          "版本差异：多个后期模块仅限 Advanced。",
          "价格：$99 至 $1,399，也可订阅。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 iZotope RX 12 做实机测试。本评测依据 iZotope 的产品页、发布说明、用户手册和法律页面。"
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "iZotope RX 12 是什么？",
        "content": [
          "**RX 由频谱编辑器和修复插件组成。** 2026年4月发布的 RX 12 重做了 De-bleed 和 Breath Control，新增实时插件和 Scene Rebalance。12.1.0 主要修复安装权限和订阅激活问题。",
          "iZotope 自 2026年7月起归属 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)，此前是 Native Instruments 的一部分。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Elements $99，Standard $399，Advanced $1,399。** Dialogue Isolate 提供实时和更高质量的离线两种模式。"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "官网",
            "说明": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "项目": "价格",
            "说明": "Elements $99、Standard $399、Advanced $1,399；每月 $25 的 iZotope Pro 含 RX 12 Standard"
          },
          {
            "项目": "试用",
            "说明": "10 天免费试用"
          },
          {
            "项目": "平台",
            "说明": "Mac 与 Windows（编辑器和插件）"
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
          "**操作系统：**macOS Sonoma 14.7、Sequoia 15.8 或 Tahoe 26.x（Intel 或 Apple 芯片）；Windows 10 22H2 或 11 24H2。",
          "**格式：**AU、AAX、AudioSuite、VST3 和 ARA，仅 64 位；部分模块只支持部分格式。",
          "**仅限 Advanced：**Scene Rebalance、Trim Silence、Ambience Match、Dialogue Contour、均衡匹配和 De-rustle。",
          "**速度：**Dialogue Isolate 最高质量为离线处理、延迟较高，更适合导出而非实时监听。",
          "**分轨：**Sound On Sound 2026年7月的评测指出 Music Rebalance 只有四轨，部分竞品更多。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "RX 12 入门步骤",
        "content": [
          "**步骤顺序依据 iZotope 用户手册。**"
        ],
        "numberedItems": [
          "通过 Product Portal 安装 RX 并打开 RX Audio Editor，首次启动会出现[授权窗口](https://docs.izotope.com/rx12/en/authorization.html)。",
          "选择 10 天试用、登录账号，或用序列号授权（在线、离线或 iLok）。",
          "打开录音的副本。",
          "打开 [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html)，选择 Voice 或 Music 模式并点击 Learn。",
          "调整建议的设置后点击 Render。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "厂商公开说明的功能",
        "items": [
          "**Dialogue Isolate。**用语音、噪声和混响数据训练的算法将三者分离，可分别调节。",
          "**Repair Assistant。**聆听选区或播放内容并建议修复设置。",
          "**Music Rebalance。**神经网络分离人声、贝斯、打击乐和其他部分，支持离线或实时。",
          "**De-bleed 与 Breath Control。**用新网络重做；De-bleed 不再需要参考轨。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "本地处理与数据",
        "content": [
          "**iZotope RX 12 是安装在本机、在你自己电脑的音频软件中运行的程序；查阅过的页面都没有提到需要上传音频才能处理。** iZotope 的[分析数据选择页面](https://izotope.com/pages/analytics-opt-in)写明：\"We do not collect, listen to, or upload your audio files or samples.\" 但该页面也列出会收集系统信息、崩溃日志和功能使用情况，并说明可在 Product Portal 偏好设置中关闭 \"Usage Data\"。该页面仍以 Native Instruments USA 作为公司名称。",
          "自 2026年12月1日起生效的[隐私政策](https://izotope.com/policies/privacy-policy)指明数据控制者为运营 iZotope 品牌的佛罗里达州公司 Artel Software, Inc.。政策还提到用户通过其 \"Services\" 上传或传输的音频内容，并称可用于研发。政策没有说明这是否包括在插件内处理的音频，因此处理保密素材前请先向 iZotope 确认。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**嘈杂的采访：**用 Dialogue Isolate 降低噪声和混响，保持人声电平。",
          "**快速初修：**Repair Assistant 分析选区并给出修复链建议。",
          "**成品混音里人声太小：**[Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html) 分别调节人声、贝斯、鼓和其他部分。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**Sensitivity 调得过高。**[手册](https://docs.izotope.com/rx12/en/dialogue-isolate.html)提醒会产生失真瑕疵并降低清晰度。",
          "**用实时质量渲染成品。**Advanced 版的 Best / Offline 适用于编辑器和离线导出。",
          "**以为 Gain 推子会作用于 Stem Split。**Dialogue Isolate 的 Stem Split 按每轨 0 dB 处理。",
          "**只拿它去除稳定的嘶声。**手册称对稳态噪声 Spectral De-noise 可能更合适。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想在本机去噪去混响的**播客和访谈剪辑师。",
          "**需要 Scene Rebalance 或 Ambience Match**、能负担 Advanced 的后期团队。",
          "**修复录音的音乐人**，Elements 或 Standard 或许就够。"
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
            "工具": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows, Mac, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "只做音轨分离的免费应用"
          },
          {
            "工具": "[AudioSmith](/zh/power-local-llm/audiosmith-review)",
            "平台": "Mac",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "带人声分离的开源语音工作室"
          },
          {
            "工具": "[iZotope Ozone](/zh/power-local-llm/izotope-ozone-review)",
            "平台": "Mac, Windows",
            "价格 / 许可": "付费、闭源",
            "主要区别": "面向最终立体声混音的母带套件"
          }
        ],
        "note": "最新价格、许可证和平台请以各工具官网为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "试用到期后怎样？",
            "a": "手册称 10 天后进入功能受限的演示模式。"
          },
          {
            "q": "有独立应用吗？",
            "a": "有。除插件外还包含 RX Audio Editor。"
          },
          {
            "q": "处理对白用 Standard 够吗？",
            "a": "它包含 De-bleed、Breath Control 等核心工具；请在 iZotope 版本对照表中确认所需模块。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "RX 12 是功能深入的修复工具集，在你自己的编辑器或 DAW 中工作，关键模块使用机器学习。按所需模块选版本：对白分离用 Standard，影视工具用 Advanced。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — 产品页面，查阅于 2026年12月25日。",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — 版本说明：版本号与日期。",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — 版本说明：版本号与日期。",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — 用户手册。",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — 用户手册。",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[iZotope 法律条款页面](https://izotope.com/policies/privacy-policy) — 隐私政策、分析数据页面与许可协议。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — 关于 Boris FX 收购的报道，2026年7月。",
          "用户手册：[Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html) 与 [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) — 只做音轨分离的免费应用",
          "[AudioSmith](/zh/power-local-llm/audiosmith-review) — 带人声分离的开源语音工作室",
          "[iZotope Ozone](/zh/power-local-llm/izotope-ozone-review) — 面向最终立体声混音的母带套件",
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
    "title": "iZotope RX 12 리뷰: 목소리·잔향·잡음 분리",
    "seoTitle": "iZotope RX 12 리뷰: 목소리·잔향·잡음 분리",
    "intro": "iZotope RX 12는 Mac과 Windows용 유료 오디오 복원 소프트웨어로 자체 편집기와 DAW 플러그인을 제공합니다. 신경망이 대사, 잡음, 잔향을 분리하고 음악을 스템으로 나눕니다. 현재 버전은 12.1.0입니다.",
    "metaDescription": "iZotope RX 12 리뷰: 내 컴퓨터에서 목소리, 잔향, 잡음을 따로 조절합니다. 어떤 에디션을 살지, 시스템 요구 사항, 데이터 처리, 대안까지 정리했습니다.",
    "twitterDescription": "iZotope RX 12 리뷰: 목소리, 잔향, 잡음을 각각 조절, 내 컴퓨터에서 처리. 에디션, 요구 사항, 데이터 처리.",
    "audience": "내 컴퓨터에서 오디오를 복원하며 에디션을 골라야 하는 편집자, 팟캐스터, 후반 작업 담당자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "iZotope RX 리뷰",
    "targetKeywords": [
      "izotope rx 리뷰",
      "izotope rx 12",
      "izotope rx mac",
      "izotope rx windows",
      "izotope rx 로컬 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**iZotope RX 12는 잡음과 울림이 섞인 음성 녹음을 살리도록 만들어졌습니다. 개발사에 따르면 Dialogue Isolate가 목소리, 잔향, 잡음으로 나누고 각각의 레벨을 따로 조절합니다.** Mac이나 PC에 설치해 쓰는 소프트웨어이며, iZotope는 오디오 파일과 샘플을 업로드하지 않는다고 [밝힙니다](https://izotope.com/pages/analytics-opt-in).",
    "quickAnswerTop": {
      "ko": {
        "question": "iZotope RX 12는 살 만한가요?",
        "answer": "음성 정리에서 목소리, 잔향, 잡음을 따로 조절하고 싶다면 살 만합니다. Dialogue Isolate는 Standard(399달러)에 포함됩니다. Scene Rebalance 같은 영상 작업 도구가 필요하면 Advanced(1,399달러)를 선택하세요. 10일 체험판으로 내 녹음에서 먼저 확인할 수 있습니다.",
        "bullets": [
          "Elements $99, Standard $399, Advanced $1,399.",
          "10일 체험 후 제한된 데모 모드.",
          "Dialogue Isolate는 목소리, 잔향, 잡음을 따로 조절합니다."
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
        "label": "iZotope RX 12란?",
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
        "label": "RX 12 시작하기",
        "anchor": "setup"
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
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "iZotope RX 12는 잡음, 반향, 클릭, 클리핑, 원치 않는 소리를 제거해 녹음을 정리하는 소프트웨어입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음을 열어 문제를 찾게 한 뒤 편집기나 플러그인으로 제거합니다."
          }
        ],
        "items": [
          "Dialogue Isolate는 목소리, 잔향, 잡음에 각각의 레벨 조절을 제공합니다.",
          "버전 12.1.0. iZotope 표기 날짜는 2026년 10월 15일(Advanced 노트)과 11월 21일(Standard 노트)입니다.",
          "머신러닝: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant 등.",
          "에디션: 후반 작업용 모듈 여러 개는 Advanced 전용.",
          "가격: $99~$1,399 또는 구독."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 iZotope RX 12를 직접 테스트하지 않았습니다. 이 리뷰는 iZotope의 제품 페이지, 릴리스 노트, 사용 설명서, 법률 문서를 근거로 합니다."
          }
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "iZotope RX 12란?",
        "content": [
          "**RX는 스펙트럼 편집기와 복원 플러그인을 결합한 제품입니다.** 2026년 4월 출시된 RX 12는 De-bleed와 Breath Control을 다시 만들고 실시간 플러그인과 Scene Rebalance를 추가했습니다. 12.1.0은 주로 설치 권한과 구독 활성화를 고쳤습니다.",
          "iZotope는 2026년 7월부터 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) 소속이며, 그전에는 Native Instruments의 일부였습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate는 실시간 모드와 더 높은 품질의 오프라인 모드가 있습니다."
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "내용": "[izotope.com](https://izotope.com/products/rx-standard)"
          },
          {
            "항목": "가격",
            "내용": "Elements $99, Standard $399, Advanced $1,399. iZotope Pro 월 $25에 RX 12 Standard 포함"
          },
          {
            "항목": "체험판",
            "내용": "10일 무료 체험"
          },
          {
            "항목": "플랫폼",
            "내용": "Mac, Windows(편집기와 플러그인)"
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
          "**운영체제:** macOS Sonoma 14.7, Sequoia 15.8, Tahoe 26.x(Intel 또는 Apple 실리콘). Windows 10 22H2 또는 11 24H2.",
          "**형식:** AU, AAX, AudioSuite, VST3, ARA, 64비트 전용. 일부 모듈은 특정 형식만 지원합니다.",
          "**Advanced 전용:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, EQ 매칭, De-rustle.",
          "**속도:** Dialogue Isolate 최고 품질은 지연이 큰 오프라인 처리라 실시간 모니터링보다 렌더링에 적합합니다.",
          "**스템:** Sound On Sound의 2026년 7월 리뷰는 Music Rebalance가 4개 스템이며 더 많이 분리하는 경쟁 제품도 있다고 지적합니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "RX 12 시작하기",
        "content": [
          "**순서는 iZotope 사용 설명서를 따릅니다.**"
        ],
        "numberedItems": [
          "Product Portal로 RX를 설치하고 RX Audio Editor를 엽니다. 처음 실행하면 [인증 창](https://docs.izotope.com/rx12/en/authorization.html)이 나타납니다.",
          "10일 체험을 고르거나, 로그인하거나, 시리얼 번호로 인증합니다(온라인, 오프라인, iLok).",
          "녹음 파일의 사본을 엽니다.",
          "[Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html)를 열고 Voice 또는 Music 모드를 고른 뒤 Learn을 누릅니다.",
          "제안된 설정을 조정하고 Render를 누릅니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "제조사가 문서화한 기능",
        "items": [
          "**Dialogue Isolate.** 음성·잡음·잔향 데이터로 학습한 알고리즘이 셋을 분리해 각각 조절합니다.",
          "**Repair Assistant.** 선택 구간이나 재생음을 듣고 복원 설정을 제안합니다.",
          "**Music Rebalance.** 신경망이 보컬, 베이스, 타악기, 나머지를 오프라인 또는 실시간으로 나눕니다.",
          "**De-bleed와 Breath Control.** 새 신경망으로 재구축했으며 De-bleed는 참조 트랙이 필요 없습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "로컬 처리와 데이터",
        "content": [
          "**iZotope RX 12은(는) 내 컴퓨터의 오디오 프로그램 안에서 실행되는 설치형 소프트웨어이며, 확인한 페이지 어디에도 처리를 위해 오디오를 업로드한다는 설명은 없습니다.** iZotope의 [분석 데이터 동의 페이지](https://izotope.com/pages/analytics-opt-in)에는 \"We do not collect, listen to, or upload your audio files or samples.\"라고 되어 있습니다. 다만 시스템 정보, 충돌 로그, 기능 사용 내역은 수집 항목으로 나열되며 Product Portal 환경설정에서 \"Usage Data\"를 끌 수 있다고 합니다. 이 페이지는 여전히 회사명을 Native Instruments USA로 적고 있습니다.",
          "2026년 12월 1일 시행 [개인정보 처리방침](https://izotope.com/policies/privacy-policy)은 iZotope 브랜드를 운영하는 플로리다 기업 Artel Software, Inc.를 개인정보 관리 주체로 명시합니다. 또한 이용자가 \"Services\"를 통해 업로드하거나 전송하는 오디오 콘텐츠를 언급하며 연구개발에 사용할 수 있다고 합니다. 플러그인 안에서 처리하는 오디오가 포함되는지는 밝히지 않으므로, 기밀 자료를 다루기 전에 iZotope에 문의하세요."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**잡음 많은 인터뷰:** Dialogue Isolate로 목소리 레벨은 두고 잡음과 잔향만 낮춥니다.",
          "**빠른 1차 보정:** Repair Assistant가 선택 구간을 듣고 복원 체인을 제안합니다.",
          "**완성된 믹스에서 보컬이 작을 때:** [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)로 목소리, 베이스, 드럼, 기타를 따로 조절합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Sensitivity를 지나치게 올리는 것.** [설명서](https://docs.izotope.com/rx12/en/dialogue-isolate.html)는 잡음성 왜곡과 명료도 저하를 경고합니다.",
          "**최종본을 실시간 품질로 렌더링.** Advanced의 Best / Offline은 편집기와 오프라인 바운스용입니다.",
          "**Stem Split에 Gain 슬라이더가 반영된다고 기대.** Dialogue Isolate의 Stem Split은 각 스템을 0 dB로 간주합니다.",
          "**일정한 히스만 제거하려고 사용.** 설명서는 정상 잡음에는 Spectral De-noise가 나을 수 있다고 안내합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "**내 컴퓨터에서 잡음과 잔향을 제거하려는** 팟캐스트·인터뷰 편집자.",
          "**Scene Rebalance나 Ambience Match가 필요하고** Advanced 비용을 감당할 후반 작업 팀.",
          "**녹음을 손보는 음악가**는 Elements나 Standard로 충분할 수 있습니다."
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
            "도구": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "스템 분리만 하는 무료 앱"
          },
          {
            "도구": "[AudioSmith](/ko/power-local-llm/audiosmith-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "음성 분리를 갖춘 오픈소스 음성 스튜디오"
          },
          {
            "도구": "[iZotope Ozone](/ko/power-local-llm/izotope-ozone-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료, 비공개 소스",
            "주요 차이": "최종 스테레오 믹스용 마스터링 제품"
          }
        ],
        "note": "최신 가격, 라이선스, 플랫폼은 각 도구의 공식 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "체험 기간이 끝나면 어떻게 되나요?",
            "a": "설명서에 따르면 10일 뒤에는 제한이 있는 데모 모드로 동작합니다."
          },
          {
            "q": "단독 앱이 있나요?",
            "a": "네. 플러그인 외에 RX Audio Editor가 포함됩니다."
          },
          {
            "q": "대사 작업에 Standard로 충분한가요?",
            "a": "De-bleed, Breath Control 같은 핵심 도구는 있습니다. 필요한 모듈은 iZotope의 에디션 표에서 확인하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "RX 12는 내 편집기나 DAW 안에서 작업하는 본격적인 복원 도구 모음이며 핵심 모듈에 머신러닝을 사용합니다. 필요한 모듈에 맞춰 에디션을 고르세요. 대사 분리는 Standard, 영상 작업 도구는 Advanced입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[RX 12 Standard](https://izotope.com/products/rx-standard) — 제품 페이지, 2026년 12월 25일 확인.",
          "[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — 릴리스 노트: 버전과 날짜.",
          "[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — 릴리스 노트: 버전과 날짜.",
          "[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — 사용 설명서.",
          "[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — 사용 설명서.",
          "[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)",
          "[iZotope 법적 고지](https://izotope.com/policies/privacy-policy) — 개인정보 처리방침, 분석 데이터 페이지, 라이선스 계약. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).",
          "[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FX 인수 보도, 2026년 7월.",
          "사용 설명서: [Repair Assistant](https://docs.izotope.com/rx12/en/repair-assistant.html), [Music Rebalance](https://docs.izotope.com/rx12/en/music-rebalance.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review) — 스템 분리만 하는 무료 앱",
          "[AudioSmith](/ko/power-local-llm/audiosmith-review) — 음성 분리를 갖춘 오픈소스 음성 스튜디오",
          "[iZotope Ozone](/ko/power-local-llm/izotope-ozone-review) — 최종 스테레오 믹스용 마스터링 제품",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  }
}
