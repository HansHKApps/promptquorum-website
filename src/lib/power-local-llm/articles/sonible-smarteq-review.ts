// sonible smart:EQ 4 Review: intelligent equalizer plug-in (sonible GmbH)
// Slug: sonible-smarteq-review
// Sources (all read 2026-12-25, no hands-on testing): sonible.com/products/smarteq4 (features, FAQ, specs, changelog 1.0.0 to 1.2.0, prices in EUR),
// sonible.com/blog/plugins-with-ai (maker on machine learning; written about smart:EQ 3), sonible.com/blog/everything-new-smarteq4, sonible.com/impressum.
// help.sonible.com (manual) answered 403 and was not read. No sonible page read states in words that the analysis works offline.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://www.sonible.com/products/smarteq4/",
    "nugget": {
      "angle": "unmasks up to 10 tracks",
      "fact": "Spectral mixing by drag and drop of up to 10 instances, each controllable from any other (maker product page).",
      "sourceUrl": "https://www.sonible.com/products/smarteq4/",
      "readDate": "2027-01-01"
    },
    "title": "smart:EQ 4 Review: AI EQ That Unmasks Up to 10 Tracks",
    "seoTitle": "smart:EQ 4 Review: AI EQ That Unmasks Up to 10 Tracks",
    "intro": "smart:EQ 4 is a paid, closed-source equalizer plug-in from [sonible](https://www.sonible.com/products/smarteq4/) in Graz, Austria. It runs inside your audio software on Mac or Windows and analyses a signal to build a filter curve for a target profile. The latest version is 1.2.0, dated 28 October 2026.",
    "metaDescription": "smart:EQ 4 is sonible’s AI EQ that reduces masking across up to 10 tracks. Setup, system requirements, price, DAW limits and alternatives.",
    "twitterDescription": "smart:EQ 4 review: sonible’s AI equalizer reduces masking across up to 10 grouped tracks. Setup, requirements, price.",
    "audience": "Home and project studio users who want to know whether smart:EQ 4 runs in their DAW and what it costs before starting the trial.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 review",
    "targetKeywords": [
      "smart:EQ 4 review",
      "sonible smart:EQ 4",
      "smart eq 4 plugin",
      "intelligent equalizer plugin",
      "ai eq plugin",
      "smart eq sandboxing",
      "local ai mixing plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**smart:EQ 4 lets you unmask up to 10 tracks at once: drag its instances into front, middle and back layers and control any of them from any other, as sonible describes it.** It is a paid AI equalizer plug-in for Mac and Windows; check your DAW first, because sonible says it will not work in fully sandboxed DAWs.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try smart:EQ 4?",
        "answer": "It treats the mix as a whole: up to 10 grouped instances are prioritised by drag and drop to reduce masking, and any instance can edit the others, per sonible.",
        "bullets": [
          "Formats: VST, VST3, AU and AAX on Mac; VST, VST3 and AAX on Windows.",
          "Price shown on 25 December 2026: 79 € on sale, 129 € list.",
          "Licensing is machine-based or through iLok.",
          "Minimum: Windows 10 64-bit or macOS 10.14, 4 GB of RAM."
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
        "label": "Before You Install smart:EQ 4",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is smart:EQ 4?",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up smart:EQ 4",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Features",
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
        "label": "Data and Privacy",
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
            "text": "smart:EQ 4 is a commercial equalizer that listens to a track for a few seconds and proposes a filter curve you can then edit."
          },
          {
            "type": "plain-terms",
            "text": "You pick a profile such as vocals or drums, play the track, and the plug-in suggests how to balance its frequencies."
          }
        ],
        "items": [
          "Maintenance: version 1.2.0 is dated 28 October 2026; the previous one, 1.1.1, is dated 11 September 2025.",
          "Analysis: the learning time is at least six seconds of active audio and can be set longer.",
          "Mix view: up to ten instances form a group with front, middle and back layers to reduce masking.",
          "Cost: paid and closed source, with a sale price on the day it was read.",
          "Maker: sonible GmbH, Graz, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested smart:EQ 4. This review rests on sonible’s own pages."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install smart:EQ 4",
        "content": "**Check your DAW, your plug-in format and the licence method before you install.**",
        "items": [
          "smart:EQ 4 will not work in fully sandboxed DAWs, per sonible’s [FAQ](https://www.sonible.com/products/smarteq4/).",
          "Known limit: all members of a group must use the same plug-in type.",
          "Licence: machine-based or iLok authorization; version 1.2.0 added iLok activation on machine and network locations.",
          "Alternatives: [sonible smart:chain](/power-local-llm/sonible-smartchain-review) if you want a full channel strip."
        ],
        "note": "The pages read do not say whether the analysis works without internet. Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "What Is smart:EQ 4?",
        "content": [
          "**smart:EQ 4 is an equalizer whose smart:filter analyses audio and balances frequencies toward a target profile.** Profiles cover instruments, vocals, genres and your own reference tracks, and standard EQ bands with dynamic behaviour work alongside or instead of it.",
          "sonible explains the machine learning in its smart plug-ins in a [blog interview](https://www.sonible.com/blog/plugins-with-ai/), including a neural network trained on audio for the earlier smart:EQ 3, which smart:EQ 4 replaced."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "itemHeadings": true,
        "content": [
          "**smart:EQ 4 is sold on sonible’s website with a 30-day free trial.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Website",
            "Details": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "Item": "Price",
            "Details": "79 € during a sale, 129 € list; also in several sonible bundles"
          },
          {
            "Item": "Trial",
            "Details": "30 days; e-mail and acceptance of terms required"
          },
          {
            "Item": "Mac",
            "Details": "VST, VST3, AU, AAX; macOS 10.14+; native on Apple Silicon"
          },
          {
            "Item": "Windows",
            "Details": "VST, VST3, AAX; Windows 10 64-bit"
          },
          {
            "Item": "Hardware",
            "Details": "4 GB RAM, Intel Core i5 or Apple Silicon, OpenGL 3.2+"
          }
        ],
        "note": "Prices are sonible’s euro prices as shown on 25 December 2026. Sample rates of 44.1 to 192 kHz are supported."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up smart:EQ 4",
        "content": [
          "**From download to first curve.**"
        ],
        "numberedItems": [
          "Download the installer or the 30-day trial from [sonible](https://www.sonible.com/products/smarteq4/).",
          "Install the format your DAW uses: VST, VST3, AU or AAX on Mac; VST, VST3 or AAX on Windows.",
          "Authorize the plug-in, machine-based or through iLok.",
          "Insert it on a track and pick a profile for the instrument or mix.",
          "Play at least six seconds of audio and let the smart:filter build its curve.",
          "Put further instances in one group and drag them into front, middle and back."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**sonible states these system requirements.**"
        ],
        "items": [
          "**Mac:** macOS 10.14 or newer; Apple Silicon is supported natively.",
          "**Windows:** Windows 10, 64-bit.",
          "**Memory and CPU:** 4 GB RAM, Intel Core i5 or Apple Silicon.",
          "**Graphics:** OpenGL 3.2 or newer; sample rates of 44.1 to 192 kHz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**These functions are described by sonible.**"
        ],
        "items": [
          "**Three filter modes.** Track balances one signal, Group reduces masking against group members, and Track and Group does both.",
          "**Remote control.** Any instance in a group can view and edit the curves of the others.",
          "**Curve control.** Smoothing softens the result, an adaptive option follows dynamic material, and you can limit the frequency range.",
          "**Extra tools.** Dynamic bands, Mid/Side processing, Auto Gain and a minimal latency mode.",
          "**Reference tracks.** A loaded reference can become the target profile.",
          "**Version 1.2.0.** Adds iLok machine and network activations and stability improvements."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Make room for vocals:** group vocals and instruments, then place the vocal in the front layer.",
          "**Match a reference:** load a reference track to create a custom profile.",
          "**Leave a track’s tone alone:** use `group` mode to reduce masking only.",
          "**Tame dynamic material:** turn up the Adaptive option on the smart:filter."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Mixing plug-in types in a group.** AU and VST3 instances cannot share one group.",
          "**Using a fully sandboxed DAW.** The instances cannot communicate there.",
          "**Expecting a curve in `group` mode alone.** It only shows one when the plug-in is part of a group.",
          "**Stopping too early.** The analysis needs at least six seconds of active audio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data and Privacy",
        "content": [
          "**smart:EQ 4 is installed software that processes audio inside your DAW, but sonible’s pages do not say in words that the analysis stays on your computer.**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Licensing through iLok involves a third-party service."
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
            "App": "[sonible smart:chain](/power-local-llm/sonible-smartchain-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid / closed source",
            "Key difference": "Channel strip with EQ, dynamics, saturation and level balance"
          },
          {
            "App": "[AudioSmith](/power-local-llm/audiosmith-review)",
            "Platforms": "Mac",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Voice and music generation studio, not an equalizer"
          },
          {
            "App": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Separates stems; does not equalize them"
          }
        ],
        "note": "These tools do different jobs."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "How long does it need to listen?",
            "a": "At least six seconds of active audio. With a longer maximum set, you can fetch the result after six seconds or wait, and pause to continue on another section."
          },
          {
            "q": "Can I use it as a normal equalizer?",
            "a": "Yes. sonible says the standard bands work alongside or instead of the smart:filter."
          },
          {
            "q": "Is there a Linux version?",
            "a": "The specifications list only Mac and Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "smart:EQ 4 combines a learned filter with a full manual equalizer and group unmasking. It suits people who mix many tracks in a DAW that does not fully sandbox plug-ins. Run the trial in your own setup, keep one plug-in format per group, and ask sonible about offline activation if that matters."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[smart:EQ 4 product page](https://www.sonible.com/products/smarteq4/): features, FAQ, specifications, changelog and prices, read 25 December 2026.",
          "[sonible blog: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): profiles and modes, read 25 December 2026.",
          "[sonible blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): the maker on machine learning, read 25 December 2026.",
          "[sonible FAQ and specifications](https://www.sonible.com/products/smarteq4/): groups, modes and system requirements."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[sonible smart:chain Review](/power-local-llm/sonible-smartchain-review): the channel strip from the same maker.",
          "[AudioSmith Review](/power-local-llm/audiosmith-review): a local voice and music studio for Mac.",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "smart:EQ 4 Review: AI EQ That Unmasks Up to 10 Tracks",
      "description": "smart:EQ 4 is sonible’s AI EQ that reduces masking across up to 10 tracks. Setup, system requirements, price, DAW limits and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/sonible-smarteq-review",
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
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Home and project studio users choosing an intelligent equalizer"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "smart:EQ 4"
        },
        {
          "@type": "Thing",
          "name": "sonible"
        },
        {
          "@type": "Thing",
          "name": "Audio plug-in"
        },
        {
          "@type": "Thing",
          "name": "Intelligent equalizer"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sonible-smarteq-review"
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
          "name": "smart:EQ 4 Review",
          "item": "https://www.promptquorum.com/power-local-llm/sonible-smarteq-review"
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
    "title": "smart:EQ 4 Review: KI-EQ, der bis zu 10 Spuren entmaskiert",
    "seoTitle": "smart:EQ 4 Review: KI-EQ gegen Maskierung im Mix",
    "intro": "smart:EQ 4 ist ein kostenpflichtiges Equalizer-Plug-in mit geschlossenem Quellcode von [sonible](https://www.sonible.com/products/smarteq4/) aus Graz. Es läuft in Ihrer Audiosoftware unter macOS oder Windows und analysiert ein Signal, um eine Filterkurve für ein Zielprofil zu bilden. Die neueste Version ist 1.2.0 vom 28. Oktober 2026.",
    "metaDescription": "smart:EQ 4 ist der KI-EQ von sonible, der Maskierung über bis zu 10 Spuren verringert. Einrichtung, Systemanforderungen, Preis und DAW-Grenzen.",
    "twitterDescription": "smart:EQ 4 Review: sonibles KI-Equalizer verringert Maskierung über bis zu 10 gruppierte Spuren.",
    "audience": "Nutzer von Heim- und Projektstudios, die vor der Testversion wissen wollen, ob smart:EQ 4 in ihrer DAW läuft und was es kostet.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 Review",
    "targetKeywords": [
      "smart:EQ 4 Test",
      "sonible smart:EQ 4",
      "smart eq 4 Plugin",
      "intelligenter Equalizer Plugin",
      "KI EQ Plugin",
      "smart eq Sandboxing",
      "lokale KI Mixing Plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Mit smart:EQ 4 entmaskieren Sie bis zu 10 Spuren zugleich: Sie ziehen die Instanzen in vordere, mittlere und hintere Ebenen und steuern jede von jeder anderen aus, so beschreibt es sonible.** Es ist ein kostenpflichtiges KI-Equalizer-Plug-in für macOS und Windows; prüfen Sie zuerst Ihre DAW, denn laut sonible funktioniert es in vollständig sandboxenden DAWs nicht.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum smart:EQ 4 ausprobieren?",
        "answer": "Es betrachtet den Mix als Ganzes: Bis zu 10 gruppierte Instanzen werden per Drag-and-drop priorisiert, um Maskierung zu verringern, und jede Instanz kann die anderen bearbeiten, laut sonible.",
        "bullets": [
          "Formate: VST, VST3, AU und AAX auf dem Mac; VST, VST3 und AAX unter Windows.",
          "Preis am 25. Dezember 2026: 79 € im Angebot, 129 € Listenpreis.",
          "Lizenzierung maschinengebunden oder über iLok.",
          "Mindestens Windows 10 64-bit oder macOS 10.14 und 4 GB RAM."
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
        "label": "Bevor Sie smart:EQ 4 installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist smart:EQ 4?",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "smart:EQ 4 einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funktionen",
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
        "label": "Daten und Datenschutz",
        "anchor": "privacy"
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
            "text": "smart:EQ 4 ist ein kommerzieller Equalizer, der einige Sekunden an einer Spur mithört und eine editierbare Filterkurve vorschlägt."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen ein Profil wie Gesang oder Schlagzeug, spielen die Spur ab, und das Plug-in schlägt vor, wie die Frequenzen ausbalanciert werden."
          }
        ],
        "items": [
          "Pflege: Version 1.2.0 ist auf den 28. Oktober 2026 datiert, die vorherige 1.1.1 auf den 11. September 2025.",
          "Analyse: Die Lernzeit beträgt mindestens sechs Sekunden aktives Audio und lässt sich verlängern.",
          "Mix-Ansicht: Bis zu zehn Instanzen bilden eine Gruppe mit vorderer, mittlerer und hinterer Ebene gegen Maskierung.",
          "Kosten: kostenpflichtig und nicht quelloffen, beim Abruf mit Aktionspreis.",
          "Hersteller: sonible GmbH, Graz, Österreich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat smart:EQ 4 nicht selbst getestet. Dieser Beitrag stützt sich auf die Seiten des Herstellers."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie smart:EQ 4 installieren",
        "content": "**Prüfen Sie vor der Installation Ihre DAW, das Plug-in-Format und das Lizenzverfahren.**",
        "items": [
          "smart:EQ 4 funktioniert laut den [FAQ](https://www.sonible.com/products/smarteq4/) von sonible nicht in vollständig sandboxenden DAWs.",
          "Bekannte Grenze: Alle Mitglieder einer Gruppe müssen denselben Plug-in-Typ nutzen.",
          "Lizenz: Maschinen- oder iLok-Autorisierung; Version 1.2.0 ergänzte iLok-Aktivierungen an Maschinen- und Netzwerkstandorten.",
          "Alternativen: [sonible smart:chain](/de/power-local-llm/sonible-smartchain-review), wenn Sie einen kompletten Channel Strip suchen."
        ],
        "note": "Die gelesenen Seiten sagen nicht, ob die Analyse ohne Internet arbeitet. Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "Was ist smart:EQ 4?",
        "content": [
          "**smart:EQ 4 ist ein Equalizer, dessen smart:filter das Audio analysiert und die Frequenzen auf ein Zielprofil ausbalanciert.** Profile gibt es für Instrumente, Gesang, Genres und eigene Referenzspuren; Standardbänder mit dynamischem Verhalten arbeiten zusätzlich oder stattdessen.",
          "Das maschinelle Lernen seiner smart-Plug-ins erklärt sonible in einem [Blog-Interview](https://www.sonible.com/blog/plugins-with-ai/), darunter ein auf Audio trainiertes neuronales Netz für das frühere smart:EQ 3, das smart:EQ 4 abgelöst hat."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "itemHeadings": true,
        "content": [
          "**smart:EQ 4 wird auf der Website von sonible mit 30-tägiger Gratis-Testversion verkauft.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Angaben": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "Punkt": "Preis",
            "Angaben": "79 € im Angebot, 129 € Liste; auch in mehreren sonible-Bundles"
          },
          {
            "Punkt": "Testversion",
            "Angaben": "30 Tage; E-Mail und Zustimmung zu den Bedingungen nötig"
          },
          {
            "Punkt": "Mac",
            "Angaben": "VST, VST3, AU, AAX; ab macOS 10.14; nativ auf Apple Silicon"
          },
          {
            "Punkt": "Windows",
            "Angaben": "VST, VST3, AAX; Windows 10 64-bit"
          },
          {
            "Punkt": "Hardware",
            "Angaben": "4 GB RAM, Intel Core i5 oder Apple Silicon, OpenGL 3.2+"
          }
        ],
        "note": "Es handelt sich um die Euro-Preise von sonible vom 25. Dezember 2026. Unterstützt werden 44,1 bis 192 kHz."
      },
      "setup": {
        "id": "setup",
        "title": "smart:EQ 4 einrichten",
        "content": [
          "**Vom Download bis zur ersten Kurve.**"
        ],
        "numberedItems": [
          "Laden Sie das Installationsprogramm oder die 30-Tage-Testversion von [sonible](https://www.sonible.com/products/smarteq4/).",
          "Installieren Sie das Format Ihrer DAW: VST, VST3, AU oder AAX am Mac; VST, VST3 oder AAX unter Windows.",
          "Autorisieren Sie das Plug-in, rechnergebunden oder über iLok.",
          "Setzen Sie es auf eine Spur und wählen Sie ein Profil für Instrument oder Mix.",
          "Spielen Sie mindestens sechs Sekunden Audio ab, damit der smart:filter seine Kurve bildet.",
          "Fassen Sie weitere Instanzen in einer Gruppe zusammen und ziehen Sie sie nach vorn, in die Mitte und nach hinten."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "content": [
          "**Diese Systemanforderungen nennt sonible.**"
        ],
        "items": [
          "**Mac:** macOS 10.14 oder neuer; Apple Silicon wird nativ unterstützt.",
          "**Windows:** Windows 10, 64 Bit.",
          "**Speicher und CPU:** 4 GB RAM, Intel Core i5 oder Apple Silicon.",
          "**Grafik:** OpenGL 3.2 oder neuer; Abtastraten von 44,1 bis 192 kHz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen beschreibt sonible.**"
        ],
        "items": [
          "**Drei Filtermodi.** Track balanciert ein Signal, Group verringert Maskierung in der Gruppe, Track and Group tut beides.",
          "**Fernsteuerung.** Jede Instanz einer Gruppe kann die Kurven der anderen sehen und bearbeiten.",
          "**Kurvenkontrolle.** Smoothing glättet, eine adaptive Option folgt dynamischem Material, und der Frequenzbereich lässt sich begrenzen.",
          "**Zusatzwerkzeuge.** Dynamische Bänder, Mid/Side, Auto Gain und ein Modus mit minimaler Latenz.",
          "**Referenzspuren.** Eine geladene Referenz kann zum Zielprofil werden.",
          "**Version 1.2.0.** Ergänzt iLok-Aktivierungen für Maschinen und Netzwerk sowie Stabilitätsverbesserungen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Platz für den Gesang schaffen:** Gesang und Instrumente gruppieren und den Gesang nach vorn legen.",
          "**An eine Referenz angleichen:** einen Referenztitel laden und daraus ein eigenes Profil erstellen.",
          "**Klang einer Spur unverändert lassen:** den Modus `group` nutzen, der nur die Maskierung verringert.",
          "**Dynamisches Material glätten:** die Adaptive-Option im smart:filter hochdrehen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Plug-in-Typen in einer Gruppe mischen.** AU- und VST3-Instanzen können nicht in dieselbe Gruppe.",
          "**Eine vollständig sandboxende DAW nutzen.** Dort können die Instanzen nicht kommunizieren.",
          "**Im Modus `group` allein eine Kurve erwarten.** Sie erscheint nur, wenn das Plug-in Teil einer Gruppe ist.",
          "**Zu früh abbrechen.** Die Analyse braucht mindestens sechs Sekunden aktives Audio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Daten und Datenschutz",
        "content": [
          "**smart:EQ 4 ist installierte Software, die Audio in Ihrer DAW verarbeitet, doch die Seiten von sonible sagen nicht ausdrücklich, dass die Analyse auf Ihrem Rechner bleibt.**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die iLok-Lizenzierung nutzt einen Drittdienst."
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
            "App": "[sonible smart:chain](/de/power-local-llm/sonible-smartchain-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / proprietär",
            "Wichtigster Unterschied": "Channel Strip mit EQ, Dynamik, Sättigung und Pegelbalance"
          },
          {
            "App": "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Studio für Stimme und Musik, kein Equalizer"
          },
          {
            "App": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Trennt Stems, entzerrt sie nicht"
          }
        ],
        "note": "Die Werkzeuge erfüllen verschiedene Aufgaben."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Wie lange muss es mithören?",
            "a": "Mindestens sechs Sekunden aktives Audio. Mit längerem Maximum holen Sie das Ergebnis nach sechs Sekunden ab oder warten, und Sie können pausieren und an anderer Stelle weiterlernen."
          },
          {
            "q": "Kann ich es als normalen Equalizer nutzen?",
            "a": "Ja. Laut sonible arbeiten die Standardbänder zusätzlich zum smart:filter oder an seiner Stelle."
          },
          {
            "q": "Gibt es eine Linux-Version?",
            "a": "Die technischen Daten nennen nur Mac und Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "smart:EQ 4 verbindet einen gelernten Filter mit einem vollen manuellen Equalizer und Entmaskierung in Gruppen. Es passt zu Leuten, die viele Spuren in einer DAW mischen, die Plug-ins nicht vollständig sandboxt. Testen Sie es in Ihrem Setup, bleiben Sie pro Gruppe bei einem Plug-in-Format und fragen Sie bei Bedarf nach Offline-Aktivierung."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite smart:EQ 4](https://www.sonible.com/products/smarteq4/): Funktionen, FAQ, Daten, Änderungsprotokoll und Preise, gelesen am 25. Dezember 2026.",
          "[sonible-Blog: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): Profile und Modi, gelesen am 25. Dezember 2026.",
          "[sonible-Blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): der Hersteller über maschinelles Lernen, gelesen am 25. Dezember 2026.",
          "[FAQ und Spezifikationen von sonible](https://www.sonible.com/products/smarteq4/): Gruppen, Modi und Systemanforderungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[sonible smart:chain Review](/de/power-local-llm/sonible-smartchain-review): der Channel Strip desselben Herstellers.",
          "[AudioSmith Review](/de/power-local-llm/audiosmith-review): ein lokales Stimm- und Musikstudio für den Mac.",
          "[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Avis smart:EQ 4 : l’EQ IA qui démasque jusqu’à 10 pistes",
    "seoTitle": "Avis smart:EQ 4 : EQ IA contre le masquage",
    "intro": "smart:EQ 4 est un plug-in d’égalisation payant et fermé de [sonible](https://www.sonible.com/products/smarteq4/), à Graz en Autriche. Il tourne dans votre logiciel audio sur Mac ou Windows et analyse un signal pour construire une courbe de filtre vers un profil cible. La dernière version est la 1.2.0, datée du 28 octobre 2026.",
    "metaDescription": "smart:EQ 4, l’EQ IA de sonible, réduit le masquage sur jusqu’à 10 pistes. Installation, configuration requise, prix et limites de DAW.",
    "twitterDescription": "Avis sur smart:EQ 4 : l’égaliseur IA de sonible réduit le masquage entre jusqu’à 10 pistes groupées.",
    "audience": "Utilisateurs de home studio qui veulent savoir si smart:EQ 4 tourne dans leur DAW et ce qu’il coûte avant l’essai.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 avis",
    "targetKeywords": [
      "smart:EQ 4 avis",
      "sonible smart:EQ 4",
      "plugin smart eq 4",
      "égaliseur intelligent plugin",
      "plugin EQ IA",
      "smart eq sandboxing",
      "IA locale mixage"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**smart:EQ 4 permet de démasquer jusqu’à 10 pistes à la fois : vous glissez les instances dans des plans avant, milieu et arrière et pilotez chacune depuis n’importe quelle autre, selon sonible.** C’est un plug-in d’égalisation IA payant pour Mac et Windows ; vérifiez d’abord votre DAW, car sonible indique qu’il ne fonctionne pas dans les DAW entièrement en bac à sable.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer smart:EQ 4 ?",
        "answer": "Il traite le mix dans son ensemble : jusqu’à 10 instances groupées sont hiérarchisées par glisser-déposer pour réduire le masquage, et chacune peut modifier les autres, selon sonible.",
        "bullets": [
          "Formats : VST, VST3, AU et AAX sur Mac ; VST, VST3 et AAX sous Windows.",
          "Prix affiché le 25 décembre 2026 : 79 € en promotion, 129 € au tarif normal.",
          "Licence liée à la machine ou via iLok.",
          "Minimum : Windows 10 64 bits ou macOS 10.14, 4 Go de RAM."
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
        "label": "Avant d’installer smart:EQ 4",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que smart:EQ 4 ?",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer smart:EQ 4",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Données et confidentialité",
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
            "text": "smart:EQ 4 est un égaliseur commercial qui écoute une piste quelques secondes et propose une courbe de filtre modifiable."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez un profil, par exemple voix ou batterie, vous lancez la piste et le plug-in suggère comment équilibrer les fréquences."
          }
        ],
        "items": [
          "Suivi : la version 1.2.0 est datée du 28 octobre 2026 ; la précédente, 1.1.1, du 11 septembre 2025.",
          "Analyse : au moins six secondes d’audio actif, avec une durée maximale réglable.",
          "Vue du mix : jusqu’à dix instances forment un groupe à trois plans pour réduire le masquage.",
          "Coût : payant et propriétaire, en promotion le jour de la lecture.",
          "Éditeur : sonible GmbH, Graz, Autriche."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé smart:EQ 4 en pratique. Cet avis s’appuie sur les pages de sonible."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer smart:EQ 4",
        "content": "**Vérifiez votre DAW, le format du plug-in et le mode de licence avant d’installer.**",
        "items": [
          "smart:EQ 4 ne fonctionne pas dans les DAW entièrement en bac à sable, selon la [FAQ](https://www.sonible.com/products/smarteq4/) de sonible.",
          "Limite connue : tous les membres d’un groupe doivent utiliser le même type de plug-in.",
          "Licence : autorisation liée à la machine ou via iLok ; la version 1.2.0 ajoute des activations iLok sur machine et sur réseau.",
          "Alternative : [sonible smart:chain](/fr/power-local-llm/sonible-smartchain-review) pour une tranche de console complète."
        ],
        "note": "Les pages lues ne disent pas si l’analyse fonctionne sans internet. Lu le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "Qu’est-ce que smart:EQ 4 ?",
        "content": [
          "**smart:EQ 4 est un égaliseur dont le smart:filter analyse le signal et équilibre les fréquences vers un profil cible.** Les profils couvrent instruments, voix, genres et vos pistes de référence ; des bandes classiques à comportement dynamique s’ajoutent ou le remplacent.",
          "sonible explique l’apprentissage automatique de ses plug-ins smart dans un [entretien sur son blog](https://www.sonible.com/blog/plugins-with-ai/), dont un réseau de neurones entraîné sur de l’audio pour l’ancien smart:EQ 3, remplacé par smart:EQ 4."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "itemHeadings": true,
        "content": [
          "**smart:EQ 4 est vendu sur le site de sonible avec un essai gratuit de 30 jours.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Détails": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "Élément": "Prix",
            "Détails": "79 € en promotion, 129 € au tarif ; aussi dans des packs sonible"
          },
          {
            "Élément": "Essai",
            "Détails": "30 jours ; e-mail et acceptation des conditions requis"
          },
          {
            "Élément": "Mac",
            "Détails": "VST, VST3, AU, AAX ; macOS 10.14+ ; natif Apple Silicon"
          },
          {
            "Élément": "Windows",
            "Détails": "VST, VST3, AAX ; Windows 10 64 bits"
          },
          {
            "Élément": "Matériel",
            "Détails": "4 Go de RAM, Intel Core i5 ou Apple Silicon, OpenGL 3.2+"
          }
        ],
        "note": "Il s’agit des prix en euros de sonible au 25 décembre 2026. Fréquences de 44,1 à 192 kHz prises en charge."
      },
      "setup": {
        "id": "setup",
        "title": "Installer smart:EQ 4",
        "content": [
          "**Du téléchargement à la première courbe.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur ou l’essai de 30 jours chez [sonible](https://www.sonible.com/products/smarteq4/).",
          "Installez le format de votre DAW : VST, VST3, AU ou AAX sur Mac ; VST, VST3 ou AAX sous Windows.",
          "Autorisez le plug-in, par machine ou via iLok.",
          "Insérez-le sur une piste et choisissez un profil pour l’instrument ou le mix.",
          "Lisez au moins six secondes d’audio pour que le smart:filter construise sa courbe.",
          "Regroupez d’autres instances et glissez-les à l’avant, au milieu et à l’arrière."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Voici la configuration indiquée par sonible.**"
        ],
        "items": [
          "**Mac :** macOS 10.14 ou plus récent ; Apple Silicon pris en charge nativement.",
          "**Windows :** Windows 10 64 bits.",
          "**Mémoire et CPU :** 4 Go de RAM, Intel Core i5 ou Apple Silicon.",
          "**Graphique :** OpenGL 3.2 ou plus ; fréquences d’échantillonnage de 44,1 à 192 kHz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Ces fonctions sont décrites par sonible.**"
        ],
        "items": [
          "**Trois modes de filtre.** Track équilibre un signal, Group réduit le masquage dans le groupe, Track and Group fait les deux.",
          "**Télécommande.** Chaque instance d’un groupe peut voir et modifier les courbes des autres.",
          "**Contrôle de la courbe.** Le lissage adoucit, une option adaptative suit les signaux dynamiques et la plage de fréquences peut être limitée.",
          "**Outils en plus.** Bandes dynamiques, Mid/Side, gain automatique et mode à latence minimale.",
          "**Pistes de référence.** Une référence chargée peut devenir le profil cible.",
          "**Version 1.2.0.** Ajoute les activations iLok machine et réseau et des améliorations de stabilité."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Faire de la place à la voix :** groupez voix et instruments, puis placez la voix à l’avant.",
          "**Se rapprocher d’une référence :** chargez un titre de référence pour créer un profil.",
          "**Préserver le son d’une piste :** utilisez le mode `group`, qui ne réduit que le masquage.",
          "**Maîtriser un signal dynamique :** augmentez l’option Adaptive du smart:filter."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "items": [
          "**Mélanger les formats dans un groupe.** Des instances AU et VST3 ne peuvent pas partager un groupe.",
          "**Utiliser une DAW entièrement en bac à sable.** Les instances ne peuvent pas y communiquer.",
          "**Attendre une courbe en mode `group` isolé.** Elle n’apparaît que si le plug-in fait partie d’un groupe.",
          "**S’arrêter trop tôt.** L’analyse demande au moins six secondes d’audio actif."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Données et confidentialité",
        "content": [
          "**smart:EQ 4 est un logiciel installé qui traite l’audio dans votre DAW, mais les pages de sonible ne disent pas expressément que l’analyse reste sur votre ordinateur.**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La licence iLok passe par un service tiers."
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
            "Application": "[sonible smart:chain](/fr/power-local-llm/sonible-smartchain-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Tranche avec EQ, dynamique, saturation et niveaux"
          },
          {
            "Application": "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Studio voix et musique, pas un égaliseur"
          },
          {
            "Application": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Sépare les pistes, ne les égalise pas"
          }
        ],
        "note": "Ces outils ont des usages différents."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Combien de temps doit-il écouter ?",
            "a": "Au moins six secondes d’audio actif. Avec un maximum plus long, vous récupérez le résultat après six secondes ou attendez, et pouvez mettre en pause pour continuer ailleurs."
          },
          {
            "q": "Peut-on l’utiliser comme égaliseur classique ?",
            "a": "Oui. Selon sonible, les bandes standard s’ajoutent au smart:filter ou le remplacent."
          },
          {
            "q": "Existe-t-il une version Linux ?",
            "a": "Les spécifications n’indiquent que Mac et Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "smart:EQ 4 associe un filtre appris à un égaliseur manuel complet et au démasquage de groupe. Il convient à ceux qui mixent beaucoup de pistes dans une DAW qui ne sandboxe pas totalement les plug-ins. Essayez-le chez vous, gardez un seul format par groupe et renseignez-vous sur l’activation hors ligne si besoin."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit smart:EQ 4](https://www.sonible.com/products/smarteq4/) : fonctions, FAQ, fiche technique, historique et prix, lu le 25 décembre 2026.",
          "[Blog sonible : Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/) : profils et modes, lu le 25 décembre 2026.",
          "[Blog sonible : Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) : l’éditeur sur l’apprentissage automatique, lu le 25 décembre 2026.",
          "[FAQ et spécifications de sonible](https://www.sonible.com/products/smarteq4/) : groupes, modes et configuration requise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sonible smart:chain](/fr/power-local-llm/sonible-smartchain-review) : la tranche de console du même éditeur.",
          "[Avis AudioSmith](/fr/power-local-llm/audiosmith-review) : un studio voix et musique local pour Mac.",
          "[Annuaire des applis d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "title": "smart:EQ 4, reseña: el EQ con IA que desenmascara 10 pistas",
    "seoTitle": "Reseña de smart:EQ 4: EQ con IA para 10 pistas",
    "intro": "smart:EQ 4 es un plug-in ecualizador de pago y código cerrado de [sonible](https://www.sonible.com/products/smarteq4/), de Graz (Austria). Funciona dentro de tu software de audio en Mac o Windows y analiza una señal para crear una curva de filtro hacia un perfil objetivo. La última versión es la 1.2.0, del 28 de octubre de 2026.",
    "metaDescription": "smart:EQ 4, el ecualizador con IA de sonible, reduce el enmascaramiento en hasta 10 pistas. Instalación, requisitos, precio y límites de DAW.",
    "twitterDescription": "Reseña de smart:EQ 4: el ecualizador con IA de sonible reduce el enmascaramiento entre hasta 10 pistas agrupadas.",
    "audience": "Usuarios de estudios caseros que quieren saber si smart:EQ 4 funciona en su DAW y cuánto cuesta antes de la prueba.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 análisis",
    "targetKeywords": [
      "smart:EQ 4 análisis",
      "sonible smart:EQ 4",
      "plugin smart eq 4",
      "ecualizador inteligente plugin",
      "plugin EQ con IA",
      "smart eq sandbox",
      "IA local mezcla"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**smart:EQ 4 permite desenmascarar hasta 10 pistas a la vez: arrastras sus instancias a planos delantero, medio y trasero y controlas cualquiera desde cualquier otra, según sonible.** Es un plug-in de ecualización con IA de pago para Mac y Windows; revisa antes tu DAW, porque sonible indica que no funciona en DAW con aislamiento completo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar smart:EQ 4?",
        "answer": "Trata la mezcla como un todo: hasta 10 instancias agrupadas se priorizan arrastrando para reducir el enmascaramiento, y cualquiera puede editar las demás, según sonible.",
        "bullets": [
          "Formatos: VST, VST3, AU y AAX en Mac; VST, VST3 y AAX en Windows.",
          "Precio visto el 25 de diciembre de 2026: 79 € en oferta, 129 € de tarifa.",
          "Licencia ligada al equipo o mediante iLok.",
          "Mínimo: Windows 10 de 64 bits o macOS 10.14 y 4 GB de RAM."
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
        "label": "Antes de instalar smart:EQ 4",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es smart:EQ 4?",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar smart:EQ 4",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Funciones",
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
        "label": "Datos y privacidad",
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
            "text": "smart:EQ 4 es un ecualizador comercial que escucha una pista unos segundos y propone una curva de filtro editable."
          },
          {
            "type": "plain-terms",
            "text": "Eliges un perfil, por ejemplo voz o batería, reproduces la pista y el plug-in sugiere cómo equilibrar las frecuencias."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.2.0 es del 28 de octubre de 2026; la anterior, 1.1.1, del 11 de septiembre de 2025.",
          "Análisis: al menos seis segundos de audio activo, con un máximo ajustable.",
          "Vista de mezcla: hasta diez instancias forman un grupo con tres capas para reducir el enmascaramiento.",
          "Coste: de pago y código cerrado, con precio de oferta el día de la lectura.",
          "Fabricante: sonible GmbH, Graz, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado smart:EQ 4 en la práctica. Esta reseña se basa en las páginas de sonible."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar smart:EQ 4",
        "content": "**Revisa tu DAW, el formato del plug-in y el método de licencia antes de instalar.**",
        "items": [
          "smart:EQ 4 no funciona en DAW con aislamiento completo, según la [FAQ](https://www.sonible.com/products/smarteq4/) de sonible.",
          "Límite conocido: todos los miembros de un grupo deben usar el mismo tipo de plug-in.",
          "Licencia: autorización ligada al equipo o por iLok; la versión 1.2.0 añadió activaciones iLok en equipos y en red.",
          "Alternativa: [sonible smart:chain](/es/power-local-llm/sonible-smartchain-review) si buscas una tira de canal completa."
        ],
        "note": "Las páginas leídas no dicen si el análisis funciona sin internet. Leído el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "¿Qué es smart:EQ 4?",
        "content": [
          "**smart:EQ 4 es un ecualizador cuyo smart:filter analiza el audio y equilibra las frecuencias hacia un perfil objetivo.** Hay perfiles de instrumentos, voces, géneros y pistas de referencia propias; bandas convencionales con comportamiento dinámico se suman o lo sustituyen.",
          "sonible explica el aprendizaje automático de sus plug-ins smart en una [entrevista en su blog](https://www.sonible.com/blog/plugins-with-ai/), incluida una red neuronal entrenada con audio para el anterior smart:EQ 3, sustituido por smart:EQ 4."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "itemHeadings": true,
        "content": [
          "**smart:EQ 4 se vende en la web de sonible con prueba gratuita de 30 días.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Detalles": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "Elemento": "Precio",
            "Detalles": "79 € en oferta, 129 € de tarifa; también en paquetes de sonible"
          },
          {
            "Elemento": "Prueba",
            "Detalles": "30 días; exige correo y aceptar las condiciones"
          },
          {
            "Elemento": "Mac",
            "Detalles": "VST, VST3, AU, AAX; macOS 10.14+; nativo en Apple Silicon"
          },
          {
            "Elemento": "Windows",
            "Detalles": "VST, VST3, AAX; Windows 10 de 64 bits"
          },
          {
            "Elemento": "Hardware",
            "Detalles": "4 GB de RAM, Intel Core i5 o Apple Silicon, OpenGL 3.2+"
          }
        ],
        "note": "Son los precios en euros de sonible a 25 de diciembre de 2026. Admite de 44,1 a 192 kHz."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar smart:EQ 4",
        "content": [
          "**De la descarga a la primera curva.**"
        ],
        "numberedItems": [
          "Descarga el instalador o la prueba de 30 días en [sonible](https://www.sonible.com/products/smarteq4/).",
          "Instala el formato de tu DAW: VST, VST3, AU o AAX en Mac; VST, VST3 o AAX en Windows.",
          "Autoriza el plug-in, por equipo o con iLok.",
          "Insértalo en una pista y elige un perfil para el instrumento o la mezcla.",
          "Reproduce al menos seis segundos de audio para que el smart:filter cree su curva.",
          "Agrupa más instancias y arrástralas delante, en medio y detrás."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estos son los requisitos que indica sonible.**"
        ],
        "items": [
          "**Mac:** macOS 10.14 o posterior; Apple Silicon con soporte nativo.",
          "**Windows:** Windows 10 de 64 bits.",
          "**Memoria y CPU:** 4 GB de RAM, Intel Core i5 o Apple Silicon.",
          "**Gráficos:** OpenGL 3.2 o superior; frecuencias de muestreo de 44,1 a 192 kHz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Estas funciones las describe sonible.**"
        ],
        "items": [
          "**Tres modos de filtro.** Track equilibra una señal, Group reduce el enmascaramiento en el grupo y Track and Group hace ambas cosas.",
          "**Control remoto.** Cada instancia de un grupo puede ver y editar las curvas de las demás.",
          "**Control de la curva.** El suavizado la modera, una opción adaptativa sigue material dinámico y puedes limitar el rango de frecuencias.",
          "**Herramientas extra.** Bandas dinámicas, Mid/Side, ganancia automática y modo de latencia mínima.",
          "**Pistas de referencia.** Una referencia cargada puede ser el perfil objetivo.",
          "**Versión 1.2.0.** Añade activaciones iLok en equipo y red y mejoras de estabilidad."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Dejar sitio a la voz:** agrupa voz e instrumentos y pon la voz delante.",
          "**Acercarte a una referencia:** carga una pista de referencia para crear un perfil propio.",
          "**No cambiar el sonido de una pista:** usa el modo `group`, que solo reduce el enmascaramiento.",
          "**Controlar material dinámico:** sube la opción Adaptive del smart:filter."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Mezclar formatos en un grupo.** Las instancias AU y VST3 no pueden compartir grupo.",
          "**Usar una DAW con aislamiento completo.** Allí las instancias no se comunican.",
          "**Esperar una curva en modo `group` aislado.** Solo aparece si el plug-in está en un grupo.",
          "**Parar demasiado pronto.** El análisis necesita al menos seis segundos de audio activo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos y privacidad",
        "content": [
          "**smart:EQ 4 es software instalado que procesa el audio dentro de tu DAW, pero las páginas de sonible no dicen expresamente que el análisis se quede en tu equipo.**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La licencia iLok usa un servicio de terceros."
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
            "App": "[sonible smart:chain](/es/power-local-llm/sonible-smartchain-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago / propietario",
            "Diferencia principal": "Tira de canal con EQ, dinámica, saturación y niveles"
          },
          {
            "App": "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Estudio de voz y música, no un ecualizador"
          },
          {
            "App": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Separa pistas; no las ecualiza"
          }
        ],
        "note": "Estas herramientas hacen trabajos distintos."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cuánto tiempo necesita escuchar?",
            "a": "Al menos seis segundos de audio activo. Con un máximo mayor, puedes obtener el resultado a los seis segundos o esperar, y pausar para seguir en otra parte."
          },
          {
            "q": "¿Se puede usar como ecualizador normal?",
            "a": "Sí. Según sonible, las bandas estándar funcionan junto al smart:filter o en su lugar."
          },
          {
            "q": "¿Hay versión para Linux?",
            "a": "Las especificaciones solo recogen Mac y Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "smart:EQ 4 une un filtro aprendido con un ecualizador manual completo y el desenmascaramiento por grupos. Encaja con quien mezcla muchas pistas en una DAW que no aísla por completo los plug-ins. Pruébalo en tu equipo, usa un solo formato por grupo y pregunta por la activación sin conexión si te importa."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de smart:EQ 4](https://www.sonible.com/products/smarteq4/): funciones, preguntas frecuentes, ficha técnica, historial y precios, leído el 25 de diciembre de 2026.",
          "[Blog de sonible: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): perfiles y modos, leído el 25 de diciembre de 2026.",
          "[Blog de sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): el fabricante sobre aprendizaje automático, leído el 25 de diciembre de 2026.",
          "[FAQ y especificaciones de sonible](https://www.sonible.com/products/smarteq4/): grupos, modos y requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de sonible smart:chain](/es/power-local-llm/sonible-smartchain-review): la tira de canal del mismo fabricante.",
          "[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review): un estudio local de voz y música para Mac.",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "smart:EQ 4, análise: o EQ com IA que desmascara 10 faixas",
    "seoTitle": "Análise do smart:EQ 4: EQ com IA para 10 faixas",
    "intro": "O smart:EQ 4 é um plug-in equalizador pago e de código fechado da [sonible](https://www.sonible.com/products/smarteq4/), de Graz, na Áustria. Ele roda no seu software de áudio no Mac ou Windows e analisa o sinal para criar uma curva de filtro rumo a um perfil-alvo. A versão mais recente é a 1.2.0, de 28 de outubro de 2026.",
    "metaDescription": "O smart:EQ 4, equalizador com IA da sonible, reduz o mascaramento em até 10 faixas. Instalação, requisitos, preço e limites de DAW.",
    "twitterDescription": "Análise do smart:EQ 4: o equalizador com IA da sonible reduz o mascaramento entre até 10 faixas agrupadas.",
    "audience": "Usuários de estúdio caseiro que querem saber se o smart:EQ 4 roda na sua DAW e quanto custa antes do teste.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 análise",
    "targetKeywords": [
      "smart:EQ 4 análise",
      "sonible smart:EQ 4",
      "plugin smart eq 4",
      "equalizador inteligente plugin",
      "plugin de EQ com IA",
      "smart eq sandbox",
      "IA local mixagem"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O smart:EQ 4 permite desmascarar até 10 faixas de uma vez: você arrasta as instâncias para planos à frente, no meio e atrás e controla qualquer uma a partir de outra, segundo a sonible.** É um plug-in pago de equalização com IA para Mac e Windows; confira antes sua DAW, pois a sonible informa que ele não funciona em DAWs totalmente isoladas em sandbox.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o smart:EQ 4?",
        "answer": "Ele trata a mix como um todo: até 10 instâncias agrupadas são priorizadas por arrastar e soltar para reduzir o mascaramento, e qualquer uma edita as outras, segundo a sonible.",
        "bullets": [
          "Formatos: VST, VST3, AU e AAX no Mac; VST, VST3 e AAX no Windows.",
          "Preço visto em 25 de dezembro de 2026: 79 € em promoção, 129 € de tabela.",
          "Licença vinculada à máquina ou via iLok.",
          "Mínimo: Windows 10 de 64 bits ou macOS 10.14 e 4 GB de RAM."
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
        "label": "Antes de instalar o smart:EQ 4",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o smart:EQ 4?",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o smart:EQ 4",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Recursos",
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
        "label": "Dados e privacidade",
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
            "text": "O smart:EQ 4 é um equalizador comercial que ouve uma faixa por alguns segundos e propõe uma curva de filtro editável."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe um perfil, como voz ou bateria, toca a faixa e o plug-in sugere como equilibrar as frequências."
          }
        ],
        "items": [
          "Manutenção: a versão 1.2.0 é de 28 de outubro de 2026; a anterior, 1.1.1, de 11 de setembro de 2025.",
          "Análise: pelo menos seis segundos de áudio ativo, com máximo ajustável.",
          "Visão da mix: até dez instâncias formam um grupo com três camadas para reduzir o mascaramento.",
          "Custo: pago e de código fechado, com preço promocional no dia da leitura.",
          "Fabricante: sonible GmbH, Graz, Áustria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o smart:EQ 4 na prática. Esta análise se baseia nas páginas da sonible."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o smart:EQ 4",
        "content": "**Confira a sua DAW, o formato do plug-in e o método de licença antes de instalar.**",
        "items": [
          "O smart:EQ 4 não funciona em DAWs totalmente isoladas em sandbox, segundo a [FAQ](https://www.sonible.com/products/smarteq4/) da sonible.",
          "Limite conhecido: todos os membros de um grupo precisam usar o mesmo tipo de plug-in.",
          "Licença: autorização por máquina ou iLok; a versão 1.2.0 acrescentou ativações iLok em máquina e em rede.",
          "Alternativa: [sonible smart:chain](/pt/power-local-llm/sonible-smartchain-review), se você quer um channel strip completo."
        ],
        "note": "As páginas lidas não dizem se a análise funciona sem internet. Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "O que é o smart:EQ 4?",
        "content": [
          "**O smart:EQ 4 é um equalizador cujo smart:filter analisa o áudio e equilibra as frequências rumo a um perfil-alvo.** Há perfis de instrumentos, vozes, gêneros e faixas de referência próprias; bandas convencionais com comportamento dinâmico somam-se a ele ou o substituem.",
          "A sonible explica o aprendizado de máquina dos plug-ins smart em uma [entrevista no blog](https://www.sonible.com/blog/plugins-with-ai/), inclusive uma rede neural treinada com áudio para o antigo smart:EQ 3, substituído pelo smart:EQ 4."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "itemHeadings": true,
        "content": [
          "**O smart:EQ 4 é vendido no site da sonible com teste grátis de 30 dias.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Site",
            "Detalhes": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "Item": "Preço",
            "Detalhes": "79 € em promoção, 129 € de tabela; também em pacotes da sonible"
          },
          {
            "Item": "Teste",
            "Detalhes": "30 dias; exige e-mail e aceite dos termos"
          },
          {
            "Item": "Mac",
            "Detalhes": "VST, VST3, AU, AAX; macOS 10.14+; nativo no Apple Silicon"
          },
          {
            "Item": "Windows",
            "Detalhes": "VST, VST3, AAX; Windows 10 de 64 bits"
          },
          {
            "Item": "Hardware",
            "Detalhes": "4 GB de RAM, Intel Core i5 ou Apple Silicon, OpenGL 3.2+"
          }
        ],
        "note": "São os preços em euros da sonible em 25 de dezembro de 2026. Suporta de 44,1 a 192 kHz."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o smart:EQ 4",
        "content": [
          "**Do download à primeira curva.**"
        ],
        "numberedItems": [
          "Baixe o instalador ou o teste de 30 dias na [sonible](https://www.sonible.com/products/smarteq4/).",
          "Instale o formato da sua DAW: VST, VST3, AU ou AAX no Mac; VST, VST3 ou AAX no Windows.",
          "Autorize o plug-in, por máquina ou via iLok.",
          "Insira-o em uma faixa e escolha um perfil para o instrumento ou a mix.",
          "Toque pelo menos seis segundos de áudio para o smart:filter criar a curva.",
          "Agrupe outras instâncias e arraste-as para frente, meio e trás."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estes são os requisitos informados pela sonible.**"
        ],
        "items": [
          "**Mac:** macOS 10.14 ou mais recente; Apple Silicon com suporte nativo.",
          "**Windows:** Windows 10 de 64 bits.",
          "**Memória e CPU:** 4 GB de RAM, Intel Core i5 ou Apple Silicon.",
          "**Gráficos:** OpenGL 3.2 ou mais recente; taxas de amostragem de 44,1 a 192 kHz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Essas funções são descritas pela sonible.**"
        ],
        "items": [
          "**Três modos de filtro.** Track equilibra um sinal, Group reduz o mascaramento no grupo e Track and Group faz os dois.",
          "**Controle remoto.** Cada instância de um grupo pode ver e editar as curvas das outras.",
          "**Controle da curva.** A suavização ameniza, uma opção adaptativa acompanha material dinâmico e é possível limitar a faixa de frequências.",
          "**Ferramentas extras.** Bandas dinâmicas, Mid/Side, ganho automático e modo de latência mínima.",
          "**Faixas de referência.** Uma referência carregada pode virar o perfil-alvo.",
          "**Versão 1.2.0.** Acrescenta ativações iLok em máquina e rede e melhorias de estabilidade."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Abrir espaço para a voz:** agrupe voz e instrumentos e coloque a voz na frente.",
          "**Aproximar-se de uma referência:** carregue uma faixa de referência para criar um perfil.",
          "**Manter o timbre de uma faixa:** use o modo `group`, que só reduz o mascaramento.",
          "**Domar material dinâmico:** aumente a opção Adaptive do smart:filter."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Misturar formatos em um grupo.** Instâncias AU e VST3 não podem dividir um grupo.",
          "**Usar uma DAW totalmente isolada.** Nela as instâncias não se comunicam.",
          "**Esperar uma curva no modo `group` sozinho.** Ela só aparece se o plug-in fizer parte de um grupo.",
          "**Parar cedo demais.** A análise precisa de pelo menos seis segundos de áudio ativo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados e privacidade",
        "content": [
          "**O smart:EQ 4 é um software instalado que processa o áudio dentro da sua DAW, mas as páginas da sonible não dizem expressamente que a análise fica no seu computador.**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A licença iLok envolve um serviço de terceiros."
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
            "App": "[sonible smart:chain](/pt/power-local-llm/sonible-smartchain-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago / proprietário",
            "Principal diferença": "Channel strip com EQ, dinâmica, saturação e volume"
          },
          {
            "App": "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Estúdio de voz e música, não um equalizador"
          },
          {
            "App": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Separa stems; não os equaliza"
          }
        ],
        "note": "Essas ferramentas têm funções diferentes."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quanto tempo ele precisa ouvir?",
            "a": "Pelo menos seis segundos de áudio ativo. Com um máximo maior, você pega o resultado aos seis segundos ou espera, e pode pausar para continuar em outro trecho."
          },
          {
            "q": "Dá para usar como equalizador comum?",
            "a": "Sim. Segundo a sonible, as bandas padrão funcionam junto do smart:filter ou no lugar dele."
          },
          {
            "q": "Existe versão para Linux?",
            "a": "As especificações listam apenas Mac e Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O smart:EQ 4 junta um filtro aprendido a um equalizador manual completo e ao desmascaramento em grupo. Serve a quem mixa muitas faixas em uma DAW que não isola totalmente os plug-ins. Teste no seu setup, use um só formato por grupo e pergunte sobre ativação offline, se isso importar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do smart:EQ 4](https://www.sonible.com/products/smarteq4/): recursos, perguntas frequentes, ficha técnica, histórico e preços, lido em 25 de dezembro de 2026.",
          "[Blog da sonible: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): perfis e modos, lido em 25 de dezembro de 2026.",
          "[Blog da sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): a fabricante sobre aprendizado de máquina, lido em 25 de dezembro de 2026.",
          "[FAQ e especificações da sonible](https://www.sonible.com/products/smarteq4/): grupos, modos e requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do sonible smart:chain](/pt/power-local-llm/sonible-smartchain-review): o channel strip da mesma fabricante.",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review): um estúdio local de voz e música para Mac.",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "smart:EQ 4レビュー：最大10トラックの被りを抑えるAI EQ",
    "seoTitle": "smart:EQ 4レビュー：音の被りを抑えるAI EQ",
    "intro": "smart:EQ 4は、オーストリア・グラーツの[sonible](https://www.sonible.com/products/smarteq4/)が販売する有料・クローズドソースのイコライザープラグインです。MacまたはWindowsの音楽制作ソフト内で動作し、信号を解析して目標プロファイルに向けたフィルターカーブを作ります。最新版は2026年10月28日付の1.2.0です。",
    "metaDescription": "smart:EQ 4はsonibleのAI EQで、最大10トラックの被りを抑えます。導入手順、動作環境、価格、DAWの制限、代替を解説。",
    "twitterDescription": "smart:EQ 4レビュー：sonibleのAIイコライザーが最大10トラックの音の被りを抑えます。",
    "audience": "試用前に、自分のDAWでsmart:EQ 4が動くか、価格はいくらかを知りたい自宅スタジオの利用者。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 レビュー",
    "targetKeywords": [
      "smart:EQ 4 レビュー",
      "sonible smart:EQ 4",
      "smart eq 4 プラグイン",
      "インテリジェントEQ プラグイン",
      "AI EQ プラグイン",
      "smart eq サンドボックス",
      "ローカルAI ミックス"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**sonibleによると、smart:EQ 4は最大10トラックの音の被りをまとめて抑えられます。インスタンスを前・中・後のレイヤーにドラッグし、どれからでもほかを操作できます。** MacとWindows向けの有料AIイコライザーです。完全サンドボックス型DAWでは動作しないとsonibleが述べているため、まずDAWを確認してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "smart:EQ 4を試す理由は？",
        "answer": "ミックス全体を扱える点です。sonibleによると、最大10個のグループ化したインスタンスをドラッグで優先順位付けして被りを減らし、どれからでも他を編集できます。",
        "bullets": [
          "形式：MacはVST・VST3・AU・AAX、WindowsはVST・VST3・AAX。",
          "2026年12月25日の表示価格：セール79 €、定価129 €。",
          "認証はマシン単位またはiLok。",
          "最低要件はWindows 10（64bit）またはmacOS 10.14、RAM 4 GB。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "smart:EQ 4をインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "smart:EQ 4とは？",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "smart:EQ 4の導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "データとプライバシー",
        "anchor": "privacy"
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
            "text": "smart:EQ 4は、トラックを数秒聴いて編集可能なフィルターカーブを提案する商用イコライザーです。"
          },
          {
            "type": "plain-terms",
            "text": "ボーカルやドラムなどのプロファイルを選んで再生すると、周波数の整え方を提案します。"
          }
        ],
        "items": [
          "更新状況：1.2.0は2026年10月28日付、前の1.1.1は2025年9月11日付です。",
          "解析：有効な音声が最低6秒必要で、上限時間は延ばせます。",
          "全体表示：最大10インスタンスで前・中・後の3層グループを作り、マスキングを減らします。",
          "費用：有料のクローズドソースで、確認日はセール価格でした。",
          "開発元：sonible GmbH（オーストリア、グラーツ）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはsmart:EQ 4を実際にテストしていません。このレビューはsonibleの公式ページに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "smart:EQ 4をインストールする前に",
        "content": "**インストール前に、DAW、プラグイン形式、認証方式を確認してください。**",
        "items": [
          "sonibleの[FAQ](https://www.sonible.com/products/smarteq4/)によると、smart:EQ 4は完全サンドボックス型DAWでは動作しません。",
          "既知の制限：同じグループのメンバーは同じプラグイン形式が必要です。",
          "認証：マシン認証またはiLok。1.2.0でマシン・ネットワーク上のiLok認証が追加されました。",
          "代替：チャンネルストリップ全体が欲しいなら[sonible smart:chain](/ja/power-local-llm/sonible-smartchain-review)。"
        ],
        "note": "確認したページには、インターネットなしで解析できるかの記載がありません。2026年12月25日確認。"
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "smart:EQ 4とは？",
        "content": [
          "**smart:EQ 4は、smart:filterが音声を解析し、目標プロファイルに合わせて周波数を整えるイコライザーです。** 楽器、ボーカル、ジャンル、参照トラックのプロファイルがあり、ダイナミック動作する通常バンドを併用または代替できます。",
          "sonibleは[ブログのインタビュー](https://www.sonible.com/blog/plugins-with-ai/)で、smartシリーズの機械学習を説明しています。smart:EQ 4が置き換えた旧smart:EQ 3では、音声で学習したニューラルネットワークを使っていました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "itemHeadings": true,
        "content": [
          "**smart:EQ 4は、30日間の無料試用付きでsonibleのサイトで販売されています。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "内容": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "項目": "価格",
            "内容": "セール79 €、定価129 €。sonibleの各種バンドルにも収録"
          },
          {
            "項目": "試用",
            "内容": "30日間。メールと規約への同意が必要"
          },
          {
            "項目": "Mac",
            "内容": "VST、VST3、AU、AAX。macOS 10.14以降、Apple Siliconネイティブ"
          },
          {
            "項目": "Windows",
            "内容": "VST、VST3、AAX。Windows 10（64bit）"
          },
          {
            "項目": "ハードウェア",
            "内容": "RAM 4 GB、Intel Core i5またはApple Silicon、OpenGL 3.2+"
          }
        ],
        "note": "2026年12月25日時点のsonibleのユーロ価格です。サンプルレートは44.1〜192 kHzに対応します。"
      },
      "setup": {
        "id": "setup",
        "title": "smart:EQ 4の導入手順",
        "content": [
          "**ダウンロードから最初のカーブまで。**"
        ],
        "numberedItems": [
          "[sonible](https://www.sonible.com/products/smarteq4/)からインストーラーか30日間の体験版を入手します。",
          "DAWに合う形式を入れます。MacはVST、VST3、AU、AAX、WindowsはVST、VST3、AAXです。",
          "端末認証かiLokでプラグインを認証します。",
          "トラックに挿し、楽器やミックスのプロファイルを選びます。",
          "6秒以上の音声を再生し、smart:filterにカーブを作らせます。",
          "ほかのインスタンスをグループにまとめ、前・中・後にドラッグします。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**sonibleが示す動作環境です。**"
        ],
        "items": [
          "**Mac：** macOS 10.14以降。Apple Siliconにネイティブ対応。",
          "**Windows：** Windows 10の64ビット版。",
          "**メモリとCPU：** RAM 4GB、Intel Core i5またはApple Silicon。",
          "**グラフィック：** OpenGL 3.2以降。サンプルレートは44.1〜192kHz。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下はsonibleが説明する機能です。**"
        ],
        "items": [
          "**3つのフィルターモード。** Trackは単体の補正、Groupはグループ内のマスキング軽減、Track and Groupは両方を行います。",
          "**リモート操作。** グループ内のどのインスタンスからも他のカーブを確認・編集できます。",
          "**カーブの調整。** スムージングで穏やかにし、アダプティブで動的な素材に追従し、周波数範囲も限定できます。",
          "**追加機能。** ダイナミックバンド、Mid/Side、オートゲイン、最小レイテンシーモード。",
          "**参照トラック。** 読み込んだ参照音源を目標プロファイルにできます。",
          "**バージョン1.2.0。** マシンとネットワークのiLok認証追加と安定性の改善。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**ボーカルの居場所を作る：** ボーカルと楽器をグループ化し、ボーカルを前に置きます。",
          "**リファレンスに寄せる：** 参考曲を読み込んで独自プロファイルを作ります。",
          "**音色を変えない：** 被りだけを抑える`group`モードを使います。",
          "**ダイナミックな素材を整える：** smart:filterのAdaptiveを上げます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**グループ内で形式を混ぜる。** AUとVST3は同じグループにできません。",
          "**完全サンドボックス型DAWを使う。** インスタンス同士が通信できません。",
          "**単独で`group`モードのカーブを期待する。** グループに入っている場合だけ表示されます。",
          "**早く止めすぎる。** 解析には6秒以上の音声が必要です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データとプライバシー",
        "content": [
          "**smart:EQ 4はDAW内で音声を処理するインストール型ソフトですが、解析が自分のコンピューター内で完結するとはsonibleのページに明記されていません。**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "iLok認証は第三者サービスを利用します。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[sonible smart:chain](/ja/power-local-llm/sonible-smartchain-review)",
            "対応環境": "Mac、Windows",
            "価格／ライセンス": "有料／プロプライエタリ",
            "主な違い": "EQ、ダイナミクス、サチュレーション、音量調整の一体型"
          },
          {
            "アプリ": "[AudioSmith](/ja/power-local-llm/audiosmith-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "音声・音楽生成スタジオで、EQではない"
          },
          {
            "アプリ": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ステム分離用で、EQはしない"
          }
        ],
        "note": "これらは用途の異なるツールです。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "どのくらい音を聴かせる必要がありますか？",
            "a": "有効な音声が最低6秒です。上限を長くした場合は6秒後に結果を取得するか待つことができ、一時停止して別の箇所で続けることもできます。"
          },
          {
            "q": "普通のEQとしても使えますか？",
            "a": "使えます。sonibleによると、通常バンドはsmart:filterと併用も代替もできます。"
          },
          {
            "q": "Linux版はありますか？",
            "a": "仕様に記載されているのはMacとWindowsだけです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "smart:EQ 4は、学習型フィルターと本格的な手動EQ、グループでのマスキング解消を組み合わせています。プラグインを完全には隔離しないDAWで多くのトラックをミックスする人向けです。自分の環境で試用し、グループ内は同じ形式にそろえ、オフライン認証が必要なら問い合わせてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[smart:EQ 4製品ページ](https://www.sonible.com/products/smarteq4/) — 機能、FAQ、仕様、更新履歴、価格。2026年12月25日確認。",
          "[sonibleブログ：Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/) — プロファイルとモード。2026年12月25日確認。",
          "[sonibleブログ：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) — 機械学習についてのメーカー解説。2026年12月25日確認。",
          "[sonibleのFAQと仕様](https://www.sonible.com/products/smarteq4/) — グループ、モード、動作環境。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[sonible smart:chainレビュー](/ja/power-local-llm/sonible-smartchain-review) — 同じメーカーのチャンネルストリップ。",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review) — Mac向けのローカル音声・音楽スタジオ。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "smart:EQ 4 评测：可为最多 10 条音轨去掩蔽的 AI 均衡器",
    "seoTitle": "smart:EQ 4 评测：减少音轨掩蔽的 AI 均衡器",
    "intro": "smart:EQ 4 是奥地利格拉茨的 [sonible](https://www.sonible.com/products/smarteq4/) 推出的付费闭源均衡器插件。它在 Mac 或 Windows 的音频软件中运行，分析信号并生成朝向目标配置的滤波曲线。最新版本为 1.2.0，日期是 2026年10月28日。",
    "metaDescription": "smart:EQ 4 是 sonible 的 AI 均衡器，可减少最多 10 条音轨间的掩蔽。附安装步骤、系统要求、价格与 DAW 限制。",
    "twitterDescription": "smart:EQ 4 评测：sonible 的 AI 均衡器减少最多 10 条编组音轨间的掩蔽。",
    "audience": "想在试用前确认 smart:EQ 4 能否在自己的 DAW 中运行及价格的家庭录音室用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 评测",
    "targetKeywords": [
      "smart:EQ 4 评测",
      "sonible smart:EQ 4",
      "smart eq 4 插件",
      "智能均衡器插件",
      "AI 均衡器插件",
      "smart eq 沙盒",
      "本地 AI 混音"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**据 sonible 介绍，smart:EQ 4 可一次处理最多 10 条音轨的掩蔽：把各实例拖到前、中、后层，并可从任一实例控制其他实例。** 它是适用于 Mac 和 Windows 的付费 AI 均衡器插件；请先确认你的 DAW，因为 sonible 称它在完全沙盒化的 DAW 中无法工作。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 smart:EQ 4？",
        "answer": "它把整个混音作为整体处理：据 sonible，最多 10 个编组实例可通过拖放排定优先级以减少掩蔽，任一实例都能编辑其他实例。",
        "bullets": [
          "格式：Mac 支持 VST、VST3、AU、AAX；Windows 支持 VST、VST3、AAX。",
          "2026 年 12 月 25 日显示价格：促销 79 €，原价 129 €。",
          "授权方式为按设备授权或 iLok。",
          "最低要求：Windows 10 64 位或 macOS 10.14，4 GB 内存。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 smart:EQ 4 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 smart:EQ 4？",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "如何获取",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 smart:EQ 4",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "功能",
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
        "label": "数据与隐私",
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
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "smart:EQ 4 是一款商业均衡器，听几秒音轨后给出可编辑的滤波曲线。"
          },
          {
            "type": "plain-terms",
            "text": "选一个人声或鼓组等配置文件，播放音轨，插件就会建议如何平衡频率。"
          }
        ],
        "items": [
          "维护情况：1.2.0 日期为 2026 年 10 月 28 日，上一版 1.1.1 为 2025 年 9 月 11 日。",
          "分析：至少需要 6 秒有效音频，可把上限调长。",
          "整体视图：最多十个实例组成带前、中、后三层的编组，以减少掩蔽。",
          "费用：付费闭源，读取当天为促销价。",
          "厂商：sonible GmbH，奥地利格拉茨。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际测试过 smart:EQ 4。本文基于 sonible 的官方页面。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 smart:EQ 4 之前",
        "content": "**安装前请确认 DAW、插件格式和授权方式。**",
        "items": [
          "据 sonible 的 [FAQ](https://www.sonible.com/products/smarteq4/)，smart:EQ 4 在完全沙盒化的 DAW 中无法工作。",
          "已知限制：同一编组内所有成员必须使用同一插件类型。",
          "授权：设备授权或 iLok；1.2.0 版增加了设备和网络位置的 iLok 激活。",
          "替代方案：需要完整通道条可看 [sonible smart:chain](/zh/power-local-llm/sonible-smartchain-review)。"
        ],
        "note": "所读页面没有说明分析是否可以离线进行。读取日期：2026 年 12 月 25 日。"
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "什么是 smart:EQ 4？",
        "content": [
          "**smart:EQ 4 是一款均衡器，其 smart:filter 分析音频并朝目标配置文件平衡频率。** 配置文件涵盖乐器、人声、流派和你自己的参考轨；带动态行为的常规频段可与之并用或替代它。",
          "sonible 在[博客访谈](https://www.sonible.com/blog/plugins-with-ai/)中说明了 smart 系列插件的机器学习，其中包括早期 smart:EQ 3 使用的、以音频训练的神经网络，该版本已被 smart:EQ 4 取代。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取",
        "itemHeadings": true,
        "content": [
          "**smart:EQ 4 在 sonible 官网销售，提供 30 天免费试用。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "官网",
            "说明": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "项目": "价格",
            "说明": "促销 79 €，原价 129 €；也收录于多个 sonible 套装"
          },
          {
            "项目": "试用",
            "说明": "30 天；需填写邮箱并同意条款"
          },
          {
            "项目": "Mac",
            "说明": "VST、VST3、AU、AAX；macOS 10.14+；原生支持 Apple Silicon"
          },
          {
            "项目": "Windows",
            "说明": "VST、VST3、AAX；Windows 10 64 位"
          },
          {
            "项目": "硬件",
            "说明": "4 GB 内存、Intel Core i5 或 Apple Silicon、OpenGL 3.2+"
          }
        ],
        "note": "以上为 sonible 在 2026 年 12 月 25 日显示的欧元价格。支持 44.1 至 192 kHz 采样率。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 smart:EQ 4",
        "content": [
          "**从下载到第一条曲线。**"
        ],
        "numberedItems": [
          "从 [sonible](https://www.sonible.com/products/smarteq4/) 下载安装包或 30 天试用版。",
          "安装 DAW 使用的格式：Mac 为 VST、VST3、AU、AAX，Windows 为 VST、VST3、AAX。",
          "以机器授权或 iLok 授权插件。",
          "插入音轨，为乐器或混音选择配置文件。",
          "播放至少六秒音频，让 smart:filter 生成曲线。",
          "把其他实例编为一组，拖到前、中、后层。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**以下为 sonible 公布的系统要求。**"
        ],
        "items": [
          "**Mac：** macOS 10.14 或更高版本，原生支持 Apple 芯片。",
          "**Windows：** Windows 10 64 位。",
          "**内存与处理器：** 4 GB 内存，Intel Core i5 或 Apple 芯片。",
          "**显卡：** OpenGL 3.2 或更高；采样率 44.1 至 192 kHz。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下功能为 sonible 的说明。**"
        ],
        "items": [
          "**三种滤波模式。** Track 平衡单轨，Group 减少编组内掩蔽，Track and Group 两者兼做。",
          "**远程控制。** 编组内任一实例都能查看并编辑其他实例的曲线。",
          "**曲线控制。** 平滑使效果更柔和，自适应选项跟随动态素材，还可限定频率范围。",
          "**附加工具。** 动态频段、中/侧处理、自动增益和最小延迟模式。",
          "**参考轨。** 载入的参考音频可作为目标配置文件。",
          "**1.2.0 版本。** 增加设备和网络的 iLok 激活，并改进稳定性。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**给人声让位：** 把人声与乐器编组，将人声放在前层。",
          "**贴近参考曲：** 载入参考音轨生成自定义配置。",
          "**不改变音色：** 使用 `group` 模式，只减少掩蔽。",
          "**驯服动态素材：** 调高 smart:filter 的 Adaptive 选项。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在一个组里混用插件格式。** AU 与 VST3 实例不能同组。",
          "**使用完全沙盒化的 DAW。** 实例之间无法通信。",
          "**单独使用 `group` 模式却等待曲线。** 只有加入编组后才会显示曲线。",
          "**过早停止。** 分析至少需要六秒有效音频。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据与隐私",
        "content": [
          "**smart:EQ 4 是安装在本机、在 DAW 内处理音频的软件，但 sonible 页面并未明确写出分析只在你的电脑上进行。**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "iLok 授权涉及第三方服务。"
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
            "应用": "[sonible smart:chain](/zh/power-local-llm/sonible-smartchain-review)",
            "平台": "Mac、Windows",
            "价格 / 许可": "付费 / 专有",
            "主要区别": "含均衡、动态、饱和与电平平衡的通道条"
          },
          {
            "应用": "[AudioSmith](/zh/power-local-llm/audiosmith-review)",
            "平台": "Mac",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "语音与音乐生成工具，不是均衡器"
          },
          {
            "应用": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "分离音轨，不做均衡"
          }
        ],
        "note": "这些工具用途不同。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "它需要听多久？",
            "a": "至少 6 秒有效音频。若把上限调长，可在 6 秒后取结果或继续等待，也可暂停后换一段继续学习。"
          },
          {
            "q": "能当普通均衡器用吗？",
            "a": "可以。sonible 称常规频段可与 smart:filter 并用或替代它。"
          },
          {
            "q": "有 Linux 版本吗？",
            "a": "规格中只列出 Mac 和 Windows。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "smart:EQ 4 把学习型滤波器、完整的手动均衡和编组去掩蔽结合起来，适合在不完全隔离插件的 DAW 中混很多音轨的人。请在自己的环境中试用，每个编组使用同一种插件格式；如在意离线激活，请向 sonible 询问。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[smart:EQ 4 产品页](https://www.sonible.com/products/smarteq4/)：功能、常见问题、规格、更新记录和价格，2026 年 12 月 25 日读取。",
          "[sonible 博客：Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/)：配置文件与模式，2026 年 12 月 25 日读取。",
          "[sonible 博客：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/)：厂商谈机器学习，2026 年 12 月 25 日读取。",
          "[sonible 的 FAQ 与规格](https://www.sonible.com/products/smarteq4/) — 编组、模式和系统要求。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[sonible smart:chain 评测](/zh/power-local-llm/sonible-smartchain-review)：同一厂商的通道条插件。",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review)：Mac 上的本地语音与音乐工作室。",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具总目录。"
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
    "title": "مراجعة smart:EQ 4: معادل ذكي يفكّ التغطية بين 10 مسارات",
    "seoTitle": "مراجعة smart:EQ 4: معادل ذكي لتقليل التغطية",
    "intro": "smart:EQ 4 إضافة معادل صوتي مدفوعة ومغلقة المصدر من [sonible](https://www.sonible.com/products/smarteq4/) في غراتس بالنمسا. تعمل داخل برنامج الصوت على Mac أو Windows، وتحلّل الإشارة لتبني منحنى ترشيح نحو ملف هدف. أحدث إصدار هو 1.2.0 بتاريخ 28 أكتوبر 2026.",
    "metaDescription": "‏smart:EQ 4 معادل sonible الذكي الذي يقلل التغطية بين 10 مسارات. خطوات الإعداد ومتطلبات النظام والسعر وقيود برامج الإنتاج.",
    "twitterDescription": "مراجعة smart:EQ 4: معادل sonible الذكي يقلل التغطية بين ما يصل إلى 10 مسارات مجمّعة.",
    "audience": "مستخدمو الاستوديو المنزلي الراغبون في معرفة إن كان smart:EQ 4 يعمل في برنامجهم وكم يكلّف قبل التجربة.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة smart:EQ 4",
    "targetKeywords": [
      "مراجعة smart:EQ 4",
      "sonible smart:EQ 4",
      "إضافة smart eq 4",
      "معادل ذكي",
      "إضافة معادل بالذكاء الاصطناعي",
      "عزل smart eq",
      "ذكاء اصطناعي محلي للمزج"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يتيح smart:EQ 4، وفق sonible، تقليل التغطية بين ما يصل إلى 10 مسارات دفعة واحدة: تسحب نسخه إلى طبقات أمامية ووسطى وخلفية وتتحكم بأي منها من أي نسخة أخرى.** وهو إضافة معادل مدفوعة بالذكاء الاصطناعي لنظامي Mac وWindows؛ تحقق أولاً من برنامجك، إذ تقول sonible إنه لا يعمل في برامج الإنتاج ذات العزل الكامل.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب smart:EQ 4؟",
        "answer": "لأنه يعالج المزج ككل: تُرتَّب حتى 10 نسخ مجمّعة بالسحب والإفلات لتقليل التغطية، ويمكن لأي نسخة تعديل الأخرى، وفق sonible.",
        "bullets": [
          "الصيغ: VST وVST3 وAU وAAX على Mac، وVST وVST3 وAAX على Windows.",
          "السعر المعروض في 25 ديسمبر 2026: ‏79 € في التخفيض و129 € السعر الأصلي.",
          "الترخيص مرتبط بالجهاز أو عبر iLok.",
          "الحد الأدنى: Windows 10 ‏64 بت أو macOS 10.14 وذاكرة 4 GB."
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
        "label": "قبل تثبيت smart:EQ 4",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو smart:EQ 4؟",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد smart:EQ 4",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الميزات",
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
        "label": "البيانات والخصوصية",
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
            "text": "smart:EQ 4 معادل تجاري يستمع إلى المسار بضع ثوانٍ ويقترح منحنى ترشيح قابلًا للتعديل."
          },
          {
            "type": "plain-terms",
            "text": "تختار ملفًا مثل الغناء أو الطبول وتشغّل المسار، فتقترح الإضافة كيفية موازنة الترددات."
          }
        ],
        "items": [
          "الصيانة: الإصدار 1.2.0 مؤرخ في 28 أكتوبر 2026، والسابق 1.1.1 في 11 سبتمبر 2025.",
          "التحليل: ست ثوانٍ على الأقل من صوت فعلي، ويمكن رفع الحد الأقصى.",
          "نظرة على المزج: حتى عشر نسخ في مجموعة بثلاث طبقات لتقليل الحجب بين المسارات.",
          "التكلفة: مدفوعة ومغلقة المصدر، وكانت بسعر مخفّض يوم القراءة.",
          "المطوّر: sonible GmbH في غراتس بالنمسا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum معادل smart:EQ 4 عملياً. تستند هذه المراجعة إلى صفحات sonible."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت smart:EQ 4",
        "content": "**تحقّق قبل التثبيت من برنامجك وصيغة الإضافة وطريقة الترخيص.**",
        "items": [
          "لا يعمل smart:EQ 4 في برامج الإنتاج ذات العزل الكامل، وفق [الأسئلة الشائعة](https://www.sonible.com/products/smarteq4/) لدى sonible.",
          "قيد معروف: يجب أن يستخدم كل أعضاء المجموعة نوع الإضافة نفسه.",
          "الترخيص: مرتبط بالجهاز أو عبر iLok، وأضاف الإصدار 1.2.0 تفعيل iLok على الجهاز وعبر الشبكة.",
          "بديل: [sonible smart:chain](/ar/power-local-llm/sonible-smartchain-review) إن أردت معالج قناة كاملًا."
        ],
        "note": "لا تذكر الصفحات المقروءة إن كان التحليل يعمل دون إنترنت. قُرئت في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "ما هو smart:EQ 4؟",
        "content": [
          "**smart:EQ 4 معادل يحلّل فيه smart:filter الصوت ويوازن الترددات نحو ملف هدف.** تشمل الملفات الآلات والأصوات والأنماط ومسارات مرجعية خاصة بك، وتعمل نطاقات تقليدية ذات سلوك ديناميكي إلى جانبه أو بدلًا منه.",
          "تشرح sonible التعلّم الآلي في إضافاتها smart ضمن [مقابلة على مدونتها](https://www.sonible.com/blog/plugins-with-ai/)، ومنه شبكة عصبية دُرّبت على الصوت في smart:EQ 3 السابق الذي حلّ محله smart:EQ 4."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "itemHeadings": true,
        "content": [
          "**يُباع smart:EQ 4 على موقع sonible مع تجربة مجانية 30 يومًا.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "التفاصيل": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "البند": "السعر",
            "التفاصيل": "79 € في التخفيض و129 € أصلًا، وضمن حزم sonible"
          },
          {
            "البند": "التجربة",
            "التفاصيل": "30 يومًا مع بريد إلكتروني وقبول الشروط"
          },
          {
            "البند": "Mac",
            "التفاصيل": "VST وVST3 وAU وAAX على macOS 10.14+ وأصليًا على Apple Silicon"
          },
          {
            "البند": "Windows",
            "التفاصيل": "VST وVST3 وAAX على Windows 10 ‏64 بت"
          },
          {
            "البند": "العتاد",
            "التفاصيل": "ذاكرة 4 GB ومعالج i5 أو Apple Silicon وOpenGL 3.2+"
          }
        ],
        "note": "هذه أسعار sonible باليورو كما ظهرت في 25 ديسمبر 2026. تُدعم معدلات 44.1 إلى 192 kHz."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد smart:EQ 4",
        "content": [
          "**من التنزيل حتى أول منحنى.**"
        ],
        "numberedItems": [
          "نزّل المثبّت أو النسخة التجريبية لمدة 30 يوماً من [sonible](https://www.sonible.com/products/smarteq4/).",
          "ثبّت الصيغة التي يستخدمها برنامجك: VST أو VST3 أو AU أو AAX على Mac، وVST أو VST3 أو AAX على Windows.",
          "فعّل الإضافة بترخيص الجهاز أو عبر iLok.",
          "أدرجها على مسار واختر ملفاً للآلة أو للمزج.",
          "شغّل ست ثوانٍ على الأقل من الصوت ليبني smart:filter منحناه.",
          "اجمع نسخاً أخرى في مجموعة واسحبها إلى الأمام والوسط والخلف."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**هذه متطلبات النظام التي تذكرها sonible.**"
        ],
        "items": [
          "**Mac:** ‏macOS 10.14 أو أحدث مع دعم أصلي لـ Apple Silicon.",
          "**Windows:** ‏Windows 10 بإصدار 64 بت.",
          "**الذاكرة والمعالج:** ‏4 GB من الذاكرة مع Intel Core i5 أو Apple Silicon.",
          "**الرسوميات:** ‏OpenGL 3.2 أو أحدث؛ ومعدلات العيّنات من 44.1 إلى 192 kHz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**هذه الوظائف وفق وصف sonible.**"
        ],
        "items": [
          "**ثلاثة أنماط ترشيح.** ‏Track يوازن إشارة واحدة، وGroup يقلل الحجب داخل المجموعة، وTrack and Group يجمع بينهما.",
          "**تحكم عن بُعد.** أي نسخة في المجموعة ترى منحنيات الأخرى وتعدّلها.",
          "**ضبط المنحنى.** التنعيم يلطّف النتيجة، وخيار تكيّفي يتبع المادة الديناميكية، ويمكن تحديد نطاق الترددات.",
          "**أدوات إضافية.** نطاقات ديناميكية ومعالجة Mid/Side وموازنة كسب تلقائية ووضع أدنى تأخير.",
          "**مسارات مرجعية.** يمكن أن يصبح المرجع المحمَّل ملف الهدف.",
          "**الإصدار 1.2.0.** يضيف تفعيل iLok على الجهاز والشبكة وتحسينات للاستقرار."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**إفساح المجال للصوت البشري:** اجمع الغناء والآلات وضع الغناء في الطبقة الأمامية.",
          "**الاقتراب من مرجع:** حمّل مقطعاً مرجعياً لإنشاء ملف مخصص.",
          "**إبقاء طابع المسار:** استخدم وضع `group` الذي يقلل التغطية فقط.",
          "**ضبط المادة المتغيرة:** ارفع خيار Adaptive في smart:filter."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**خلط صيغ الإضافة في مجموعة.** لا يمكن لنسخ AU وVST3 أن تتشارك مجموعة.",
          "**استخدام برنامج بعزل كامل.** لا تستطيع النسخ التواصل فيه.",
          "**انتظار منحنى في وضع `group` منفرداً.** لا يظهر إلا إذا كانت الإضافة ضمن مجموعة.",
          "**التوقف مبكراً.** يحتاج التحليل إلى ست ثوانٍ على الأقل من الصوت."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات والخصوصية",
        "content": [
          "**smart:EQ 4 برنامج مثبّت يعالج الصوت داخل برنامج الإنتاج، لكن صفحات sonible لا تنصّ صراحة على أن التحليل يبقى على جهازك.**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يمر ترخيص iLok بخدمة خارجية."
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
            "التطبيق": "[sonible smart:chain](/ar/power-local-llm/sonible-smartchain-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "مدفوعة / مملوكة",
            "الفرق الرئيسي": "معالج قناة بمعادل وديناميكا وتشبّع ومستويات"
          },
          {
            "التطبيق": "[AudioSmith](/ar/power-local-llm/audiosmith-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "استوديو صوت وموسيقى وليس معادلًا"
          },
          {
            "التطبيق": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "يفصل المسارات ولا يعادلها"
          }
        ],
        "note": "هذه أدوات بوظائف مختلفة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "كم من الوقت يحتاج للاستماع؟",
            "a": "ست ثوانٍ على الأقل من صوت فعلي. ومع حد أقصى أطول يمكنك أخذ النتيجة بعد ست ثوانٍ أو الانتظار، أو الإيقاف المؤقت والمتابعة في مقطع آخر."
          },
          {
            "q": "هل يمكن استخدامه معادلًا عاديًا؟",
            "a": "نعم. تقول sonible إن النطاقات القياسية تعمل مع smart:filter أو بدلًا منه."
          },
          {
            "q": "هل يوجد إصدار لنظام Linux؟",
            "a": "تذكر المواصفات Mac وWindows فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع smart:EQ 4 بين مرشّح متعلَّم ومعادل يدوي كامل وإزالة الحجب داخل المجموعات. يناسب من يمزج مسارات كثيرة في برنامج لا يعزل الإضافات كليًا. جرّبه في إعدادك، واستخدم صيغة واحدة لكل مجموعة، واسأل عن التفعيل دون اتصال إن كان يهمك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة smart:EQ 4](https://www.sonible.com/products/smarteq4/): الوظائف والأسئلة الشائعة والمواصفات وسجل التغييرات والأسعار، قُرئت في 25 ديسمبر 2026.",
          "[مدونة sonible: ‏Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): الملفات والأنماط، قُرئت في 25 ديسمبر 2026.",
          "[مدونة sonible: ‏Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): المطوّر عن التعلّم الآلي، قُرئت في 25 ديسمبر 2026.",
          "[الأسئلة الشائعة والمواصفات لدى sonible](https://www.sonible.com/products/smarteq4/): المجموعات والأوضاع والمتطلبات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة sonible smart:chain](/ar/power-local-llm/sonible-smartchain-review): معالج القناة من الشركة نفسها.",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review): استوديو محلي للصوت والموسيقى على Mac.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل للأدوات المحلية."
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
    "title": "smart:EQ 4 리뷰: 최대 10개 트랙의 마스킹을 줄이는 AI EQ",
    "seoTitle": "smart:EQ 4 리뷰: 마스킹을 줄이는 AI EQ",
    "intro": "smart:EQ 4는 오스트리아 그라츠의 [sonible](https://www.sonible.com/products/smarteq4/)이 판매하는 유료 비공개 소스 이퀄라이저 플러그인입니다. Mac 또는 Windows의 오디오 소프트웨어에서 실행되며 신호를 분석해 목표 프로파일에 맞는 필터 곡선을 만듭니다. 최신 버전은 2026년 10월 28일자 1.2.0입니다.",
    "metaDescription": "smart:EQ 4는 최대 10개 트랙의 마스킹을 줄이는 sonible의 AI EQ입니다. 설치, 시스템 요구사항, 가격, DAW 제한을 정리했습니다.",
    "twitterDescription": "smart:EQ 4 리뷰: sonible의 AI 이퀄라이저가 최대 10개 그룹 트랙의 마스킹을 줄입니다.",
    "audience": "체험판 전에 smart:EQ 4가 자신의 DAW에서 작동하는지와 가격을 알고 싶은 홈 스튜디오 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "smart:EQ 4 리뷰",
    "targetKeywords": [
      "smart:EQ 4 리뷰",
      "sonible smart:EQ 4",
      "smart eq 4 플러그인",
      "지능형 이퀄라이저 플러그인",
      "AI EQ 플러그인",
      "smart eq 샌드박스",
      "로컬 AI 믹싱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**sonible에 따르면 smart:EQ 4는 최대 10개 트랙의 마스킹을 한 번에 줄입니다. 인스턴스를 앞, 중간, 뒤 레이어로 끌어 놓고 어느 인스턴스에서든 다른 것을 조작합니다.** Mac과 Windows용 유료 AI 이퀄라이저 플러그인입니다. 완전 샌드박스 DAW에서는 동작하지 않는다고 sonible이 밝히므로 먼저 DAW를 확인하세요.",
    "quickAnswerTop": {
      "ko": {
        "question": "smart:EQ 4를 써볼 이유는?",
        "answer": "믹스 전체를 다루기 때문입니다. sonible에 따르면 최대 10개의 그룹 인스턴스를 끌어서 우선순위를 정해 마스킹을 줄이고, 어느 인스턴스에서든 다른 것을 편집할 수 있습니다.",
        "bullets": [
          "형식: Mac은 VST·VST3·AU·AAX, Windows는 VST·VST3·AAX.",
          "2026년 12월 25일 표시 가격: 할인 79 €, 정가 129 €.",
          "라이선스는 기기 인증 또는 iLok.",
          "최소 사양: Windows 10 64비트 또는 macOS 10.14, RAM 4 GB."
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
        "label": "smart:EQ 4 설치 전 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "smart:EQ 4란 무엇인가요?",
        "anchor": "what-is-smart-eq-4"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "smart:EQ 4 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "기능",
        "anchor": "key-features"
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
        "label": "데이터와 개인정보",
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
            "text": "smart:EQ 4는 트랙을 몇 초 듣고 편집 가능한 필터 커브를 제안하는 상용 이퀄라이저입니다."
          },
          {
            "type": "plain-terms",
            "text": "보컬이나 드럼 같은 프로필을 고르고 트랙을 재생하면 주파수 균형을 맞추는 방법을 제안합니다."
          }
        ],
        "items": [
          "유지 관리: 1.2.0은 2026년 10월 28일자이며 이전 1.1.1은 2025년 9월 11일자입니다.",
          "분석: 유효한 오디오가 최소 6초 필요하며 최대 시간을 늘릴 수 있습니다.",
          "믹스 보기: 최대 10개 인스턴스가 앞·중간·뒤 3층 그룹을 이뤄 마스킹을 줄입니다.",
          "비용: 유료 비공개 소스이며 확인일에는 할인 가격이었습니다.",
          "제조사: sonible GmbH, 오스트리아 그라츠."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 smart:EQ 4를 직접 테스트하지 않았습니다. 이 리뷰는 sonible의 공식 페이지를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "smart:EQ 4 설치 전 확인할 점",
        "content": "**설치 전에 DAW, 플러그인 형식, 라이선스 방식을 확인하세요.**",
        "items": [
          "sonible의 [FAQ](https://www.sonible.com/products/smarteq4/)에 따르면 smart:EQ 4는 완전 샌드박스 DAW에서 동작하지 않습니다.",
          "알려진 제한: 한 그룹의 모든 구성원은 같은 플러그인 형식을 써야 합니다.",
          "라이선스: 기기 인증 또는 iLok. 1.2.0에서 기기·네트워크 위치의 iLok 활성화가 추가되었습니다.",
          "대안: 채널 스트립 전체가 필요하면 [sonible smart:chain](/ko/power-local-llm/sonible-smartchain-review)."
        ],
        "note": "확인한 페이지에는 인터넷 없이 분석되는지 나와 있지 않습니다. 2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-smart-eq-4",
        "title": "smart:EQ 4란 무엇인가요?",
        "content": [
          "**smart:EQ 4는 smart:filter가 오디오를 분석해 목표 프로필에 맞춰 주파수를 정돈하는 이퀄라이저입니다.** 악기, 보컬, 장르, 직접 고른 레퍼런스 트랙 프로필이 있으며, 다이내믹 동작하는 일반 밴드를 함께 또는 대신 쓸 수 있습니다.",
          "sonible은 [블로그 인터뷰](https://www.sonible.com/blog/plugins-with-ai/)에서 smart 플러그인의 머신러닝을 설명합니다. smart:EQ 4가 대체한 이전 smart:EQ 3은 오디오로 학습한 신경망을 사용했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "itemHeadings": true,
        "content": [
          "**smart:EQ 4는 30일 무료 체험과 함께 sonible 웹사이트에서 판매됩니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "내용": "[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)"
          },
          {
            "항목": "가격",
            "내용": "할인 79 €, 정가 129 €. sonible 번들에도 포함"
          },
          {
            "항목": "체험",
            "내용": "30일. 이메일과 약관 동의 필요"
          },
          {
            "항목": "Mac",
            "내용": "VST, VST3, AU, AAX. macOS 10.14 이상, Apple Silicon 네이티브"
          },
          {
            "항목": "Windows",
            "내용": "VST, VST3, AAX. Windows 10 64비트"
          },
          {
            "항목": "하드웨어",
            "내용": "RAM 4 GB, Intel Core i5 또는 Apple Silicon, OpenGL 3.2+"
          }
        ],
        "note": "2026년 12월 25일에 표시된 sonible의 유로 가격입니다. 44.1~192 kHz를 지원합니다."
      },
      "setup": {
        "id": "setup",
        "title": "smart:EQ 4 설치 방법",
        "content": [
          "**내려받기부터 첫 곡선까지.**"
        ],
        "numberedItems": [
          "[sonible](https://www.sonible.com/products/smarteq4/)에서 설치 파일이나 30일 체험판을 받습니다.",
          "DAW가 쓰는 형식을 설치합니다. Mac은 VST, VST3, AU, AAX, Windows는 VST, VST3, AAX입니다.",
          "기기 인증 또는 iLok으로 플러그인을 인증합니다.",
          "트랙에 삽입하고 악기나 믹스용 프로파일을 고릅니다.",
          "6초 이상 오디오를 재생해 smart:filter가 곡선을 만들게 합니다.",
          "다른 인스턴스를 한 그룹으로 묶고 앞, 중간, 뒤로 끌어 놓습니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구사항",
        "content": [
          "**sonible이 밝힌 시스템 요구사항입니다.**"
        ],
        "items": [
          "**Mac:** macOS 10.14 이상, Apple Silicon 네이티브 지원.",
          "**Windows:** Windows 10 64비트.",
          "**메모리와 CPU:** RAM 4GB, Intel Core i5 또는 Apple Silicon.",
          "**그래픽:** OpenGL 3.2 이상, 샘플레이트 44.1~192kHz."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 기능은 sonible의 설명입니다.**"
        ],
        "items": [
          "**세 가지 필터 모드.** Track은 한 신호를 보정하고 Group은 그룹 내 마스킹을 줄이며 Track and Group은 둘 다 합니다.",
          "**원격 제어.** 그룹의 어느 인스턴스에서든 다른 커브를 보고 편집합니다.",
          "**커브 조절.** 스무딩으로 부드럽게 하고, 적응 옵션이 동적인 소재를 따라가며, 주파수 범위를 제한할 수 있습니다.",
          "**추가 도구.** 다이내믹 밴드, Mid/Side, 오토 게인, 최소 지연 모드.",
          "**레퍼런스 트랙.** 불러온 레퍼런스를 목표 프로필로 만들 수 있습니다.",
          "**버전 1.2.0.** 기기·네트워크 iLok 활성화와 안정성 개선이 추가되었습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**보컬 자리 만들기:** 보컬과 악기를 묶고 보컬을 앞 레이어에 둡니다.",
          "**레퍼런스에 맞추기:** 참고 곡을 불러와 사용자 프로파일을 만듭니다.",
          "**음색 유지:** 마스킹만 줄이는 `group` 모드를 사용합니다.",
          "**다이내믹한 소스 다듬기:** smart:filter의 Adaptive를 높입니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**한 그룹에 플러그인 형식 섞기.** AU와 VST3 인스턴스는 같은 그룹에 둘 수 없습니다.",
          "**완전 샌드박스 DAW 사용.** 인스턴스끼리 통신할 수 없습니다.",
          "**단독 `group` 모드에서 곡선 기대.** 그룹에 속해야 곡선이 표시됩니다.",
          "**너무 일찍 멈추기.** 분석에는 최소 6초의 오디오가 필요합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터와 개인정보",
        "content": [
          "**smart:EQ 4는 DAW 안에서 오디오를 처리하는 설치형 소프트웨어이지만, 분석이 사용자 컴퓨터에만 머문다고 sonible 페이지에 명시되어 있지는 않습니다.**"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "iLok 라이선스는 제3자 서비스를 이용합니다."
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
            "앱": "[sonible smart:chain](/ko/power-local-llm/sonible-smartchain-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료 / 독점",
            "주요 차이": "EQ, 다이내믹, 새추레이션, 레벨을 묶은 채널 스트립"
          },
          {
            "앱": "[AudioSmith](/ko/power-local-llm/audiosmith-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "음성·음악 생성 도구로 이퀄라이저가 아님"
          },
          {
            "앱": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "스템을 분리하며 EQ는 하지 않음"
          }
        ],
        "note": "이 도구들은 용도가 서로 다릅니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "얼마나 들려줘야 하나요?",
            "a": "유효한 오디오가 최소 6초입니다. 최대 시간을 늘리면 6초 뒤 결과를 받거나 기다릴 수 있고, 일시정지 후 다른 구간에서 이어 학습할 수도 있습니다."
          },
          {
            "q": "일반 이퀄라이저로도 쓸 수 있나요?",
            "a": "네. sonible에 따르면 표준 밴드는 smart:filter와 함께 또는 대신 작동합니다."
          },
          {
            "q": "Linux 버전이 있나요?",
            "a": "사양에는 Mac과 Windows만 나와 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "smart:EQ 4는 학습형 필터, 완전한 수동 이퀄라이저, 그룹 마스킹 해소를 결합합니다. 플러그인을 완전히 격리하지 않는 DAW에서 많은 트랙을 믹싱하는 사람에게 맞습니다. 자신의 환경에서 체험하고 그룹마다 한 가지 형식만 쓰며, 오프라인 인증이 중요하면 문의하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[smart:EQ 4 제품 페이지](https://www.sonible.com/products/smarteq4/): 기능, FAQ, 사양, 변경 기록, 가격. 2026년 12월 25일 확인.",
          "[sonible 블로그: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): 프로필과 모드. 2026년 12월 25일 확인.",
          "[sonible 블로그: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): 제조사의 머신러닝 설명. 2026년 12월 25일 확인.",
          "[sonible FAQ와 사양](https://www.sonible.com/products/smarteq4/): 그룹, 모드, 시스템 요구사항."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[sonible smart:chain 리뷰](/ko/power-local-llm/sonible-smartchain-review): 같은 제조사의 채널 스트립.",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac용 로컬 음성·음악 스튜디오.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
