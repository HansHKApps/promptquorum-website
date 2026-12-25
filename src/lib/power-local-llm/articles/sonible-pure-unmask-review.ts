// pure:unmask (sonible) Review: AI spectral unmasking plug-in
// Slug: sonible-pure-unmask-review. Companion to: sonible-pure-level-review, ultimate-vocal-remover-review, audiosmith-review
// Sources (read 2026-12-25, no hands-on testing): sonible.com/pureunmask and /products/pureunmask/, /impressum/, /privacy-policy/, /legal-declarations/, /trials/.
// Prices are the vendor shop EUR prices (39 list, 25 sale). The manual PDF returned 403 and was not read. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://www.sonible.com/pureunmask/",
    "nugget": {
      "angle": "it needs a real sidechain route",
      "fact": "sonible’s FAQ says pure:unmask needs both signals through an actual sidechain; the inter-channel plug-in communication of smart:EQ 4 cannot be used.",
      "sourceUrl": "https://www.sonible.com/products/pureunmask/",
      "readDate": "2026-12-25"
    },
    "title": "pure:unmask Review: You Need a Real Sidechain to Use It",
    "seoTitle": "pure:unmask Review: You Need a Real Sidechain to Use It",
    "intro": "pure:unmask is sonible’s AI-powered plug-in that carves spectral room in one track for another, for example a piano making way for a vocal. It runs in your DAW with four controls.",
    "metaDescription": "pure:unmask review: sonible’s AI unmasking plug-in for Mac and Windows DAWs. Sidechain setup, OpenGL 3.2 requirement and the €39 list price.",
    "twitterDescription": "pure:unmask review: sonible’s AI unmasking plug-in for Mac and Windows DAWs. Sidechain setup, OpenGL 3.2 requirement and the €39 list price.",
    "audience": "Producers, podcasters and video creators who want two competing tracks to stop masking each other and need to know the setup and cost.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask review",
    "targetKeywords": [
      "pure:unmask review",
      "sonible pure:unmask",
      "unmasking plugin",
      "sidechain spectral ducking plugin",
      "vocal piano masking plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:unmask sits on the background track and listens to the priority track through a sidechain.** **Without a working sidechain route in your DAW, it cannot do its job.**",
    "quickAnswerTop": {
      "en": {
        "question": "Where do I load pure:unmask?",
        "answer": "On the channel that should make room. Route the track that should stand out into its sidechain input, then pick a profile matching that signal.",
        "bullets": [
          "Four controls: Unmasking, Resolution, Speed, Range.",
          "Spectral rather than broadband ducking, per sonible.",
          "Mac and Windows plug-in formats."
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
        "label": "Before You Install pure:unmask",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is pure:unmask?",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
            "text": "pure:unmask is a paid plug-in from the Austrian company sonible that reduces frequency masking between two tracks with AI-based processing."
          },
          {
            "type": "plain-terms",
            "text": "It turns down only the frequencies where the background gets in the way of the main sound, instead of pulling the whole track down."
          }
        ],
        "items": [
          "Maintenance: version 1.1.0 is dated 20 October 2026 in sonible’s changelog, so no stale-project warning applies.",
          "Use: two competing elements, such as kick and bass or piano and vocal.",
          "Profiles: chosen to match the sidechain signal type.",
          "Maker: sonible GmbH, Graz, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s published pages, read on 25 December 2026. PromptQuorum has not installed or tested pure:unmask."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install pure:unmask",
        "content": "**Check your sidechain routing, your graphics support and your budget first.**",
        "items": [
          "Routing: sonible says only a real sidechain guarantees sample-synchronous data, so smart:EQ 4’s inter-channel link cannot replace it.",
          "Graphics: the specification asks for OpenGL 3.2 or later, along with an Intel Core i5 or Apple Silicon.",
          "Routing steps differ between DAWs; sonible links a setup article, and a list of tested DAWs.",
          "The €25 shown when we read the page is a sale price; the list price is €39.",
          "Alternatives: [pure:level](/power-local-llm/sonible-pure-level-review) is for steadying one track’s level, not for making room between two."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "What Is pure:unmask?",
        "content": [
          "**pure:unmask addresses masking, when two parts fight over the same frequencies and one disappears.** It analyses both signals in real time and lowers the background where they collide.",
          "sonible says the processing avoids pumping artifacts. Speed changes attack and release: slower settings suit harmonic material such as piano against guitar, faster ones rhythmic pairs such as kick against bass. Range limits the effect to a frequency window."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**pure:unmask is sold in the sonible shop and as a 30-day trial sent by email; it is a plug-in, so you need a DAW or other host.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Product page",
            "Details": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "Option": "Mac",
            "Details": "VST, VST3, AU, AAX; macOS 10.14+, Apple Silicon native"
          },
          {
            "Option": "Windows",
            "Details": "VST, VST3, AAX; Windows 10 64-bit"
          },
          {
            "Option": "Price",
            "Details": "€39 list, €25 on sale when read; 30-day trial"
          },
          {
            "Option": "Licence",
            "Details": "Machine-based or iLok authorization"
          },
          {
            "Option": "Trial",
            "Details": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[Privacy policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "The same page sells a pure:bundle of eight plug-ins at €129, down from €179. No Linux build is listed. Sale prices change, so check the shop before buying."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These are sonible’s descriptions; none was tested here.**"
        ],
        "items": [
          "**AI-powered spectral unmasking.** The maker’s central claim.",
          "**Sidechain profiles.** Picked to match the priority signal; the page does not list them.",
          "**Automatic parametrization.** Settings are derived by the plug-in.",
          "**Resolution.** Sets the width of the processing bands.",
          "**Unmasking knob.** Raises or lowers the overall effect."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**These are audio plug-ins that process inside your DAW; sonible’s product page names no cloud service, but it also does not describe where or how its AI runs.** The model and its training are not documented there.",
          "sonible GmbH is in Graz, Austria, and, according to its [legal page](https://www.sonible.com/legal-declarations/), belongs to the Audiotonix group. Its [privacy policy](https://www.sonible.com/privacy-policy/) covers IP address and metadata when you download and use software, and says product registration data may be kept longer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We could not confirm whether activation or everyday use needs an internet connection, and PromptQuorum has not inspected network traffic."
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
            "App": "[pure:level](/power-local-llm/sonible-pure-level-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "€39 list, proprietary",
            "Key difference": "Evens one track’s level, no sidechain unmasking"
          },
          {
            "App": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Separate app that splits songs into stems"
          },
          {
            "App": "[AudioSmith](/power-local-llm/audiosmith-review)",
            "Platforms": "Mac (Apple Silicon)",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Voice studio with cloning and dubbing"
          }
        ],
        "note": "Compare price, license and platforms on each app’s own page; none of these was tested against pure:unmask."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What changed in recent versions?",
            "a": "Version 1.0.3 fixed a sidechain disabled by default in FL Studio; 1.1.0 added iLok activation on machine and network locations."
          },
          {
            "q": "Does pure:unmask work without a DAW?",
            "a": "No. It is offered as VST, VST3, AU and AAX plug-ins, so it needs a host; no standalone version is listed."
          },
          {
            "q": "Can I try it first?",
            "a": "Yes. sonible offers a free 30-day trial; you register an email address and receive the download link."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "pure:unmask suits people who already know which two tracks clash and can route a sidechain. It is paid and closed source, needs a Mac or Windows host and OpenGL 3.2, and its AI is not documented. Results on real mixes were not tested here; try it on your own project during the trial."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[sonible product page](https://www.sonible.com/pureunmask/): features, requirements, price and changelog, read 25 December 2026.",
          "[Impressum](https://www.sonible.com/impressum/) and [privacy policy](https://www.sonible.com/privacy-policy/).",
          "[Trial page](https://www.sonible.com/trials/) and [legal declarations](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[pure:level Review](/power-local-llm/sonible-pure-level-review): level riding for vocals and dialogue.",
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review): free stem separation on your computer.",
          "[AudioSmith Review](/power-local-llm/audiosmith-review): a Mac voice studio.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "pure:unmask Review: You Need a Real Sidechain to Use It",
      "description": "pure:unmask review: sonible’s AI unmasking plug-in for Mac and Windows DAWs. Sidechain setup, OpenGL 3.2 requirement and the €39 list price.",
      "url": "https://www.promptquorum.com/power-local-llm/sonible-pure-unmask-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "pure:unmask"
        },
        {
          "@type": "Thing",
          "name": "Spectral unmasking plug-in"
        },
        {
          "@type": "Thing",
          "name": "sonible"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sonible-pure-unmask-review"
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
          "name": "pure:unmask Review",
          "item": "https://www.promptquorum.com/power-local-llm/sonible-pure-unmask-review"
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
    "title": "pure:unmask im Test: Ohne echtes Sidechain geht nichts",
    "seoTitle": "pure:unmask im Test: Ohne echtes Sidechain geht nichts",
    "intro": "pure:unmask ist das KI-gestützte Plug-in von sonible, das in einer Spur spektralen Platz für eine andere schafft, etwa wenn das Klavier dem Gesang ausweicht. Es läuft in Ihrer DAW mit vier Reglern.",
    "metaDescription": "pure:unmask geprüft: KI-Unmasking von sonible als Plug-in für Mac und Windows. Sidechain-Einrichtung, OpenGL 3.2 als Voraussetzung, Preis 39 €.",
    "twitterDescription": "pure:unmask geprüft: KI-Unmasking von sonible als Plug-in für Mac und Windows. Sidechain-Einrichtung, OpenGL 3.2 als Voraussetzung, Preis 39 €.",
    "audience": "Produzenten, Podcaster und Videomacher, bei denen zwei Spuren sich verdecken und die Einrichtung und Kosten kennen wollen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask test",
    "targetKeywords": [
      "pure:unmask test",
      "sonible pure:unmask",
      "unmasking plugin",
      "sidechain spektral ducking plugin",
      "gesang klavier maskierung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:unmask liegt auf der Hintergrundspur und hört die Vordergrundspur über ein Sidechain mit.** **Ohne funktionierende Sidechain-Route in der DAW kann es nicht arbeiten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Wohin lade ich pure:unmask?",
        "answer": "Auf den Kanal, der Platz machen soll. Leiten Sie die Spur, die hervortreten soll, in den Sidechain-Eingang und wählen Sie ein passendes Profil.",
        "bullets": [
          "Vier Regler: Unmasking, Resolution, Speed, Range.",
          "Spektrales statt breitbandiges Ducking, so sonible.",
          "Plug-in-Formate für Mac und Windows."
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
        "label": "Vor der Installation von pure:unmask",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist pure:unmask?",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch die Quellen belegte Funktionen",
        "anchor": "key-features"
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
            "text": "pure:unmask ist ein kostenpflichtiges Plug-in des österreichischen Herstellers sonible, das Frequenzmaskierung zwischen zwei Spuren mit KI-Verarbeitung verringert."
          },
          {
            "type": "plain-terms",
            "text": "Es senkt nur die Frequenzen ab, in denen der Hintergrund den Hauptklang stört, statt die ganze Spur leiser zu machen."
          }
        ],
        "items": [
          "Pflege: Das Changelog datiert Version 1.1.0 auf den 20. Oktober 2026; keine Veraltet-Warnung.",
          "Einsatz: zwei konkurrierende Elemente wie Kick und Bass oder Klavier und Gesang.",
          "Profile: passend zum Signaltyp des Sidechains gewählt.",
          "Hersteller: sonible GmbH, Graz, Österreich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die veröffentlichten Seiten des Herstellers, gelesen am 25. Dezember 2026. PromptQuorum hat pure:unmask nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von pure:unmask",
        "content": "**Prüfen Sie zuerst Sidechain-Routing, Grafikunterstützung und Budget.**",
        "items": [
          "Routing: Laut sonible garantiert nur ein echtes Sidechain sample-synchrone Daten; die Kanalverbindung von smart:EQ 4 ersetzt es nicht.",
          "Grafik: Die Spezifikation verlangt OpenGL 3.2 oder neuer sowie Intel Core i5 oder Apple Silicon.",
          "Die Schritte hängen von der DAW ab; sonible verlinkt eine Anleitung und eine Liste getesteter DAWs.",
          "Die beim Lesen angezeigten 25 € sind ein Angebotspreis; der Listenpreis beträgt 39 €.",
          "Alternative: [pure:level](/de/power-local-llm/sonible-pure-level-review) stabilisiert den Pegel einer Spur und schafft keinen Platz zwischen zweien."
        ],
        "note": "Alle Angaben stammen von den Seiten, die unter Quellen genannt sind."
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "Was ist pure:unmask?",
        "content": [
          "**pure:unmask geht Maskierung an, wenn zwei Parts um dieselben Frequenzen kämpfen und einer untergeht.** Es analysiert beide Signale in Echtzeit und senkt den Hintergrund dort ab, wo sie kollidieren.",
          "Laut sonible entstehen keine Pump-Artefakte. Speed ändert Attack und Release: Langsame Werte passen zu harmonischem Material wie Klavier gegen Gitarre, schnelle zu rhythmischen Paaren wie Kick gegen Bass. Range begrenzt die Wirkung auf einen Frequenzbereich."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**pure:unmask wird im Shop von sonible verkauft und als 30-Tage-Testversion per E-Mail verschickt; als Plug-in braucht es eine DAW oder einen anderen Host.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "Produktseite",
            "Angaben": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "Option": "Mac",
            "Angaben": "VST, VST3, AU, AAX; ab macOS 10.14, Apple Silicon nativ"
          },
          {
            "Option": "Windows",
            "Angaben": "VST, VST3, AAX; Windows 10 64 Bit"
          },
          {
            "Option": "Preis",
            "Angaben": "Liste 39 €, im Angebot 25 €; 30 Tage Test"
          },
          {
            "Option": "Lizenz",
            "Angaben": "Rechnergebundene Autorisierung oder iLok"
          },
          {
            "Option": "Test",
            "Angaben": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "Option": "Datenschutz",
            "Angaben": "[Datenschutzerklärung](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "Dieselbe Seite bietet das pure:bundle mit acht Plug-ins für 129 € statt 179 € an. Ein Linux-Build ist nicht gelistet. Angebotspreise ändern sich, prüfen Sie vor dem Kauf den Shop."
      },
      "features": {
        "id": "key-features",
        "title": "Durch die Quellen belegte Funktionen",
        "content": [
          "**Das sind Beschreibungen von sonible; nichts davon wurde hier getestet.**"
        ],
        "items": [
          "**KI-gestütztes spektrales Unmasking.** Die Kernaussage des Herstellers.",
          "**Sidechain-Profile.** Passend zum Vordergrundsignal; die Seite listet sie nicht auf.",
          "**Automatische Parametrierung.** Das Plug-in leitet Einstellungen ab.",
          "**Resolution.** Bestimmt die Breite der Bänder.",
          "**Unmasking-Regler.** Verstärkt oder verringert die Gesamtwirkung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Es sind Audio-Plug-ins, die in Ihrer DAW rechnen; die Produktseite nennt keinen Cloud-Dienst, beschreibt aber auch nicht, wo und wie die KI läuft.** Modell und Training sind dort nicht dokumentiert.",
          "Die sonible GmbH sitzt in Graz, Österreich, und gehört laut ihrer [Richtlinienseite](https://www.sonible.com/legal-declarations/) zur Audiotonix-Gruppe. Die [Datenschutzerklärung](https://www.sonible.com/privacy-policy/) nennt IP-Adresse und Metadaten beim Herunterladen und Nutzen von Software und sagt, dass Registrierungsdaten länger gespeichert werden können."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ob Aktivierung oder Nutzung eine Internetverbindung brauchen, konnten wir nicht klären; den Netzwerkverkehr hat PromptQuorum nicht untersucht."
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
            "App": "[pure:level](/de/power-local-llm/sonible-pure-level-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Liste 39 €, proprietär",
            "Wichtigster Unterschied": "Gleicht den Pegel einer Spur aus"
          },
          {
            "App": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Eigene App, die Songs in Stems zerlegt"
          },
          {
            "App": "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            "Plattformen": "Mac (Apple Silicon)",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Sprachstudio mit Klonen und Synchronisation"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine wurde gegen pure:unmask getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Was änderte sich zuletzt?",
            "a": "Version 1.0.3 behob ein in FL Studio standardmäßig deaktiviertes Sidechain; 1.1.0 brachte iLok-Aktivierung auf Rechner- und Netzwerk-Standorten."
          },
          {
            "q": "Läuft pure:unmask ohne DAW?",
            "a": "Nein. Es gibt VST-, VST3-, AU- und AAX-Plug-ins, also braucht es einen Host; eine Standalone-Version ist nicht gelistet."
          },
          {
            "q": "Kann ich vorher testen?",
            "a": "Ja. sonible bietet 30 Tage kostenlos; Sie registrieren eine E-Mail-Adresse und erhalten den Download-Link."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "pure:unmask passt zu allen, die wissen, welche zwei Spuren kollidieren, und ein Sidechain routen können. Es ist kostenpflichtig, Closed Source, braucht einen Host auf Mac oder Windows und OpenGL 3.2, und die KI ist nicht dokumentiert. Ergebnisse an echten Mixen wurden nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite von sonible](https://www.sonible.com/pureunmask/): Funktionen, Anforderungen, Preis und Changelog, gelesen am 25. Dezember 2026.",
          "[Impressum](https://www.sonible.com/impressum/) und [Datenschutzerklärung](https://www.sonible.com/privacy-policy/).",
          "[Testseite](https://www.sonible.com/trials/) und [Richtlinienseite](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[pure:level im Test](/de/power-local-llm/sonible-pure-level-review): Level-Riding für Gesang und Sprache.",
          "[Ultimate Vocal Remover im Test](/de/power-local-llm/ultimate-vocal-remover-review): kostenlose Stem-Trennung auf dem eigenen Rechner.",
          "[AudioSmith im Test](/de/power-local-llm/audiosmith-review): ein Sprachstudio für den Mac.",
          "[Verzeichnis für lokale KI-Software](/de/directory): weitere Werkzeuge für lokale KI."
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
    "title": "pure:unmask, notre avis : un vrai sidechain est requis",
    "seoTitle": "pure:unmask, notre avis : un vrai sidechain est requis",
    "intro": "pure:unmask est le plug-in assisté par IA de sonible qui creuse de la place spectrale dans une piste pour une autre, par exemple un piano qui s’efface devant la voix. Il tourne dans votre DAW avec quatre réglages.",
    "metaDescription": "pure:unmask passé en revue : démasquage IA de sonible pour Mac et Windows. Mise en place du sidechain, OpenGL 3.2 requis et prix catalogue 39 €.",
    "twitterDescription": "pure:unmask passé en revue : démasquage IA de sonible pour Mac et Windows. Mise en place du sidechain, OpenGL 3.2 requis et prix catalogue 39 €.",
    "audience": "Producteurs, podcasteurs et vidéastes dont deux pistes se masquent et qui veulent connaître la mise en place et le coût.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask avis",
    "targetKeywords": [
      "pure:unmask avis",
      "sonible pure:unmask",
      "plugin démasquage",
      "plugin ducking spectral sidechain",
      "masquage voix piano"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:unmask se place sur la piste d’accompagnement et écoute la piste prioritaire par un sidechain.** **Sans routage sidechain fonctionnel dans votre DAW, il ne peut rien faire.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Où charger pure:unmask ?",
        "answer": "Sur la voie qui doit laisser la place. Envoyez la piste à mettre en avant dans son entrée sidechain, puis choisissez un profil adapté.",
        "bullets": [
          "Quatre réglages : Unmasking, Resolution, Speed, Range.",
          "Atténuation spectrale et non large bande, selon sonible.",
          "Formats de plug-in Mac et Windows."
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
        "label": "Avant d’installer pure:unmask",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que pure:unmask ?",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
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
            "text": "pure:unmask est un plug-in payant de l’éditeur autrichien sonible qui réduit le masquage entre deux pistes par un traitement IA."
          },
          {
            "type": "plain-terms",
            "text": "Il n’abaisse que les fréquences où l’arrière-plan gêne le son principal, au lieu de baisser toute la piste."
          }
        ],
        "items": [
          "Suivi : le journal de sonible date la version 1.1.0 du 20 octobre 2026 ; aucune alerte de projet délaissé.",
          "Usage : deux éléments concurrents, comme grosse caisse et basse ou piano et voix.",
          "Profils : choisis selon le type de signal du sidechain.",
          "Éditeur : sonible GmbH, Graz, Autriche."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les pages publiées par l’éditeur, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé pure:unmask."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer pure:unmask",
        "content": "**Vérifiez d’abord le routage sidechain, la prise en charge graphique et le budget.**",
        "items": [
          "Routage : selon sonible, seul un vrai sidechain garantit des données synchrones à l’échantillon ; la liaison de smart:EQ 4 ne le remplace pas.",
          "Graphismes : OpenGL 3.2 ou plus, avec Intel Core i5 ou Apple Silicon.",
          "La procédure varie selon la DAW ; sonible renvoie à un article et à une liste de DAW testées.",
          "Les 25 € affichés lors de la lecture sont un prix promotionnel ; le prix catalogue est de 39 €.",
          "Alternative : [pure:level](/fr/power-local-llm/sonible-pure-level-review) stabilise le niveau d’une piste, sans faire de place entre deux."
        ],
        "note": "Chaque affirmation ci-dessus vient des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "Qu’est-ce que pure:unmask ?",
        "content": [
          "**pure:unmask traite le masquage, quand deux parties se disputent les mêmes fréquences et que l’une disparaît.** Il analyse les deux signaux en temps réel et atténue l’arrière-plan là où ils se heurtent.",
          "sonible dit éviter les effets de pompage. Speed règle attaque et relâchement : lent pour un matériau harmonique comme piano contre guitare, rapide pour des paires rythmiques comme grosse caisse contre basse. Range limite l’effet à une plage de fréquences."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Se le procurer",
        "content": [
          "**pure:unmask se vend dans la boutique de sonible et s’essaie 30 jours via un lien envoyé par e-mail ; c’est un plug-in, il faut donc une DAW ou un autre hôte.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Page produit",
            "Détails": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "Option": "Mac",
            "Détails": "VST, VST3, AU, AAX ; macOS 10.14+, natif Apple Silicon"
          },
          {
            "Option": "Windows",
            "Détails": "VST, VST3, AAX ; Windows 10 64 bits"
          },
          {
            "Option": "Prix",
            "Détails": "39 € au catalogue, 25 € en promo ; essai 30 jours"
          },
          {
            "Option": "Licence",
            "Détails": "Autorisation liée à la machine ou iLok"
          },
          {
            "Option": "Essai",
            "Détails": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[Politique de confidentialité](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "La même page propose le pure:bundle de huit plug-ins à 129 € au lieu de 179 €. Aucune version Linux n’est listée. Les promotions changent : vérifiez la boutique avant d’acheter."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ce sont les descriptions de sonible ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Démasquage spectral par IA.** L’argument central de l’éditeur.",
          "**Profils de sidechain.** Adaptés au signal prioritaire ; la page ne les liste pas.",
          "**Paramétrage automatique.** Le plug-in déduit des réglages.",
          "**Resolution.** Fixe la largeur des bandes.",
          "**Molette Unmasking.** Augmente ou réduit l’effet global."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Ce sont des plug-ins audio qui calculent dans votre DAW ; la page produit ne nomme aucun service cloud, mais ne décrit pas non plus où ni comment tourne son IA.** Le modèle et son entraînement n’y sont pas documentés.",
          "sonible GmbH est à Graz, en Autriche, et appartient au groupe Audiotonix d’après sa [page juridique](https://www.sonible.com/legal-declarations/). Sa [politique de confidentialité](https://www.sonible.com/privacy-policy/) cite l’adresse IP et des métadonnées lors du téléchargement et de l’usage de logiciels, et dit que les données d’enregistrement peuvent être conservées plus longtemps."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n’avons pas pu vérifier si l’activation ou l’usage courant exige une connexion, et PromptQuorum n’a pas analysé le trafic réseau."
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
            "Application": "[pure:level](/fr/power-local-llm/sonible-pure-level-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "39 € au catalogue, propriétaire",
            "Différence principale": "Égalise le niveau d’une seule piste"
          },
          {
            "Application": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Application à part qui sépare les pistes"
          },
          {
            "Application": "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            "Plateformes": "Mac (puce Apple)",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Studio vocal avec clonage et doublage"
          }
        ],
        "note": "Vérifiez prix, licence et plateformes sur la page de chaque application ; aucune n’a été testée face à pure:unmask."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qu’ont changé les dernières versions ?",
            "a": "La 1.0.3 a corrigé un sidechain désactivé par défaut dans FL Studio ; la 1.1.0 a ajouté l’activation iLok sur emplacements machine et réseau."
          },
          {
            "q": "pure:unmask fonctionne-t-il sans DAW ?",
            "a": "Non. Il est proposé en plug-ins VST, VST3, AU et AAX : il lui faut un hôte, et aucune version autonome n’est listée."
          },
          {
            "q": "Peut-on l’essayer avant ?",
            "a": "Oui. sonible propose 30 jours gratuits ; vous indiquez un e-mail et recevez le lien de téléchargement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "pure:unmask convient à qui sait quelles deux pistes s’affrontent et sait router un sidechain. Il est payant et propriétaire, demande un hôte Mac ou Windows et OpenGL 3.2, et son IA n’est pas documentée. Le rendu sur de vrais mix n’a pas été testé ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit sonible](https://www.sonible.com/pureunmask/) : fonctions, configuration, prix et journal des versions, lue le 25 décembre 2026.",
          "[Mentions légales](https://www.sonible.com/impressum/) et [politique de confidentialité](https://www.sonible.com/privacy-policy/).",
          "[Page d’essai](https://www.sonible.com/trials/) et [page juridique](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[pure:level, notre avis](/fr/power-local-llm/sonible-pure-level-review): nivellement des voix et dialogues.",
          "[Avis sur Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review): séparation de pistes gratuite sur votre ordinateur.",
          "[Avis sur AudioSmith](/fr/power-local-llm/audiosmith-review): un studio vocal pour Mac.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : d’autres outils d’IA locale."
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
    "title": "pure:unmask a examen: exige un sidechain real en la DAW",
    "seoTitle": "pure:unmask a examen: exige un sidechain real en la DAW",
    "intro": "pure:unmask es el plug-in con IA de sonible que abre espacio espectral en una pista para otra, por ejemplo un piano que deja sitio a la voz. Funciona en tu DAW con cuatro controles.",
    "metaDescription": "pure:unmask analizado: desenmascarado con IA de sonible para Mac y Windows. Configuración del sidechain, OpenGL 3.2 y precio de lista de 39 €.",
    "twitterDescription": "pure:unmask analizado: desenmascarado con IA de sonible para Mac y Windows. Configuración del sidechain, OpenGL 3.2 y precio de lista de 39 €.",
    "audience": "Productores, podcasters y creadores de vídeo cuyas pistas se tapan entre sí y quieren conocer la configuración y el coste.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask opiniones",
    "targetKeywords": [
      "pure:unmask opiniones",
      "sonible pure:unmask",
      "plugin desenmascarado",
      "plugin ducking espectral sidechain",
      "enmascaramiento voz piano"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:unmask se coloca en la pista de fondo y escucha la pista prioritaria por un sidechain.** **Sin una ruta de sidechain que funcione en tu DAW, no puede hacer su trabajo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Dónde cargo pure:unmask?",
        "answer": "En el canal que debe hacer sitio. Envía la pista que debe destacar a su entrada de sidechain y elige un perfil acorde.",
        "bullets": [
          "Cuatro controles: Unmasking, Resolution, Speed y Range.",
          "Atenuación espectral y no de banda ancha, según sonible.",
          "Formatos de plug-in para Mac y Windows."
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
        "label": "Antes de instalar pure:unmask",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es pure:unmask?",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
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
            "text": "pure:unmask es un plug-in de pago de la empresa austriaca sonible que reduce el enmascaramiento entre dos pistas con proceso de IA."
          },
          {
            "type": "plain-terms",
            "text": "Solo baja las frecuencias donde el fondo estorba al sonido principal, en lugar de bajar toda la pista."
          }
        ],
        "items": [
          "Mantenimiento: el registro de sonible fecha la versión 1.1.0 el 20 de octubre de 2026; no hay aviso de abandono.",
          "Uso: dos elementos que compiten, como bombo y bajo o piano y voz.",
          "Perfiles: elegidos según el tipo de señal del sidechain.",
          "Fabricante: sonible GmbH, Graz, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas publicadas por el fabricante, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado pure:unmask."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar pure:unmask",
        "content": "**Revisa antes el enrutado del sidechain, el soporte gráfico y el presupuesto.**",
        "items": [
          "Enrutado: según sonible, solo un sidechain real garantiza datos sincronizados a la muestra; el enlace entre canales de smart:EQ 4 no lo sustituye.",
          "Gráficos: pide OpenGL 3.2 o posterior y un Intel Core i5 o Apple Silicon.",
          "Los pasos varían según la DAW; sonible enlaza un artículo y una lista de DAW probadas.",
          "Los 25 € que se veían al leer la página son precio de oferta; el de lista es 39 €.",
          "Alternativa: [pure:level](/es/power-local-llm/sonible-pure-level-review) sirve para estabilizar el nivel de una pista, no para abrir sitio entre dos."
        ],
        "note": "Todo lo anterior procede de las páginas indicadas en Fuentes."
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "¿Qué es pure:unmask?",
        "content": [
          "**pure:unmask aborda el enmascaramiento, cuando dos partes pelean por las mismas frecuencias y una desaparece.** Analiza ambas señales en tiempo real y baja el fondo donde chocan.",
          "Según sonible, evita los efectos de bombeo. Speed cambia ataque y relajación: valores lentos para material armónico como piano contra guitarra, rápidos para parejas rítmicas como bombo contra bajo. Range limita el efecto a una franja de frecuencias."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**pure:unmask se vende en la tienda de sonible y se prueba 30 días con un enlace enviado por correo; es un plug-in, así que necesitas una DAW u otro host.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Página del producto",
            "Detalles": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "Opción": "Mac",
            "Detalles": "VST, VST3, AU, AAX; macOS 10.14+, nativo Apple Silicon"
          },
          {
            "Opción": "Windows",
            "Detalles": "VST, VST3, AAX; Windows 10 de 64 bits"
          },
          {
            "Opción": "Precio",
            "Detalles": "39 € de lista, 25 € en oferta; prueba de 30 días"
          },
          {
            "Opción": "Licencia",
            "Detalles": "Autorización por equipo o iLok"
          },
          {
            "Opción": "Prueba",
            "Detalles": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[Política de privacidad](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "La misma página ofrece el pure:bundle de ocho plug-ins por 129 € en lugar de 179 €. No figura versión para Linux. Las ofertas cambian: mira la tienda antes de comprar."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Son descripciones de sonible; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Desenmascarado espectral con IA.** La promesa central del fabricante.",
          "**Perfiles de sidechain.** Acordes a la señal prioritaria; la página no los enumera.",
          "**Parametrización automática.** El plug-in deduce ajustes.",
          "**Resolution.** Define la anchura de las bandas.",
          "**Mando Unmasking.** Sube o baja el efecto general."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Son plug-ins de audio que procesan dentro de tu DAW; la página del producto no nombra ningún servicio en la nube, pero tampoco describe dónde ni cómo corre su IA.** El modelo y su entrenamiento no están documentados allí.",
          "sonible GmbH está en Graz, Austria, y según su [página legal](https://www.sonible.com/legal-declarations/) pertenece al grupo Audiotonix. Su [política de privacidad](https://www.sonible.com/privacy-policy/) menciona la IP y metadatos al descargar y usar software, y dice que los datos de registro pueden conservarse más tiempo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No pudimos confirmar si la activación o el uso diario requieren internet, y PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[pure:level](/es/power-local-llm/sonible-pure-level-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "39 € de lista, propietario",
            "Diferencia principal": "Iguala el nivel de una sola pista"
          },
          {
            "Aplicación": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "App aparte que separa canciones en pistas"
          },
          {
            "Aplicación": "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac (Apple Silicon)",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Estudio de voz con clonación y doblaje"
          }
        ],
        "note": "Compara precio, licencia y plataformas en la página de cada aplicación; ninguna se ha probado frente a pure:unmask."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué cambiaron las últimas versiones?",
            "a": "La 1.0.3 corrigió un sidechain desactivado por defecto en FL Studio; la 1.1.0 añadió activación iLok en ubicaciones de equipo y red."
          },
          {
            "q": "¿pure:unmask funciona sin DAW?",
            "a": "No. Se ofrece como plug-in VST, VST3, AU y AAX, así que necesita un host; no figura versión independiente."
          },
          {
            "q": "¿Puedo probarlo antes?",
            "a": "Sí. sonible ofrece 30 días gratis; registras un correo y recibes el enlace de descarga."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "pure:unmask encaja con quien sabe qué dos pistas chocan y puede enrutar un sidechain. Es de pago y propietario, necesita un host en Mac o Windows y OpenGL 3.2, y su IA no está documentada. El resultado en mezclas reales no se ha probado aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de producto de sonible](https://www.sonible.com/pureunmask/): funciones, requisitos, precio y registro de cambios, leída el 25 de diciembre de 2026.",
          "[Aviso legal](https://www.sonible.com/impressum/) y [política de privacidad](https://www.sonible.com/privacy-policy/).",
          "[Página de pruebas](https://www.sonible.com/trials/) y [página legal](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[pure:level a examen](/es/power-local-llm/sonible-pure-level-review): nivelado de voces y diálogo.",
          "[Análisis de Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review): separación de pistas gratis en tu equipo.",
          "[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review): un estudio de voz para Mac.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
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
    "title": "pure:unmask analisado: exige um sidechain real na DAW",
    "seoTitle": "pure:unmask analisado: exige um sidechain real na DAW",
    "intro": "O pure:unmask é o plug-in com IA da sonible que abre espaço espectral numa faixa para outra, por exemplo um piano cedendo lugar à voz. Ele roda na sua DAW com quatro controles.",
    "metaDescription": "pure:unmask analisado: desmascaramento com IA da sonible para Mac e Windows. Configuração do sidechain, OpenGL 3.2 e preço de tabela de € 39.",
    "twitterDescription": "pure:unmask analisado: desmascaramento com IA da sonible para Mac e Windows. Configuração do sidechain, OpenGL 3.2 e preço de tabela de € 39.",
    "audience": "Produtores, podcasters e criadores de vídeo cujas faixas se atrapalham e que querem saber a configuração e o custo.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask análise",
    "targetKeywords": [
      "pure:unmask análise",
      "sonible pure:unmask",
      "plugin de desmascaramento",
      "plugin ducking espectral sidechain",
      "voz piano mascaramento"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**O pure:unmask fica na faixa de fundo e ouve a faixa prioritária por um sidechain.** **Sem uma rota de sidechain funcionando na sua DAW, ele não faz o trabalho.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Onde carrego o pure:unmask?",
        "answer": "No canal que deve abrir espaço. Envie a faixa que precisa se destacar para a entrada de sidechain e escolha um perfil adequado.",
        "bullets": [
          "Quatro controles: Unmasking, Resolution, Speed e Range.",
          "Atenuação espectral, não de banda larga, segundo a sonible.",
          "Formatos de plug-in para Mac e Windows."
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
        "label": "Antes de instalar o pure:unmask",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o pure:unmask?",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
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
        "label": "Leia também",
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
            "text": "O pure:unmask é um plug-in pago da empresa austríaca sonible que reduz o mascaramento entre duas faixas com processamento por IA."
          },
          {
            "type": "plain-terms",
            "text": "Ele abaixa só as frequências em que o fundo atrapalha o som principal, em vez de baixar a faixa inteira."
          }
        ],
        "items": [
          "Manutenção: o registro da sonible data a versão 1.1.0 de 20 de outubro de 2026; não há alerta de abandono.",
          "Uso: dois elementos concorrentes, como bumbo e baixo ou piano e voz.",
          "Perfis: escolhidos conforme o tipo de sinal do sidechain.",
          "Fabricante: sonible GmbH, Graz, Áustria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas publicadas pelo desenvolvedor, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o pure:unmask."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o pure:unmask",
        "content": "**Confira antes o roteamento do sidechain, o suporte gráfico e o orçamento.**",
        "items": [
          "Roteamento: segundo a sonible, só um sidechain real garante dados sincronizados por amostra; a ligação entre canais do smart:EQ 4 não substitui.",
          "Gráficos: pede OpenGL 3.2 ou superior e Intel Core i5 ou Apple Silicon.",
          "Os passos variam conforme a DAW; a sonible indica um artigo e uma lista de DAWs testadas.",
          "Os € 25 vistos na leitura são preço promocional; o de tabela é € 39.",
          "Alternativa: o [pure:level](/pt/power-local-llm/sonible-pure-level-review) estabiliza o nível de uma faixa, não abre espaço entre duas."
        ],
        "note": "Tudo o que está acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "O que é o pure:unmask?",
        "content": [
          "**O pure:unmask trata o mascaramento, quando duas partes disputam as mesmas frequências e uma some.** Ele analisa os dois sinais em tempo real e reduz o fundo onde colidem.",
          "A sonible diz evitar artefatos de bombeamento. Speed muda ataque e liberação: valores lentos para material harmônico como piano contra violão, rápidos para pares rítmicos como bumbo contra baixo. Range limita o efeito a uma faixa de frequências."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**O pure:unmask é vendido na loja da sonible e pode ser testado por 30 dias com um link enviado por e-mail; é um plug-in, então precisa de uma DAW ou outro host.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Página do produto",
            "Detalhes": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "Opção": "Mac",
            "Detalhes": "VST, VST3, AU, AAX; macOS 10.14+, nativo Apple Silicon"
          },
          {
            "Opção": "Windows",
            "Detalhes": "VST, VST3, AAX; Windows 10 de 64 bits"
          },
          {
            "Opção": "Preço",
            "Detalhes": "€ 39 de tabela, € 25 em promoção; teste de 30 dias"
          },
          {
            "Opção": "Licença",
            "Detalhes": "Autorização por máquina ou iLok"
          },
          {
            "Opção": "Teste",
            "Detalhes": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[Política de privacidade](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "A mesma página vende o pure:bundle com oito plug-ins por € 129 em vez de € 179. Não há versão para Linux listada. Promoções mudam: confira a loja antes de comprar. Os preços são em euros, cobrados pela loja do fabricante."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**São descrições da sonible; nenhuma foi testada aqui.**"
        ],
        "items": [
          "**Desmascaramento espectral com IA.** A principal promessa do fabricante.",
          "**Perfis de sidechain.** Ajustados ao sinal prioritário; a página não os lista.",
          "**Parametrização automática.** O plug-in deduz ajustes.",
          "**Resolution.** Define a largura das bandas.",
          "**Botão Unmasking.** Aumenta ou reduz o efeito geral."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**São plug-ins de áudio que processam dentro da sua DAW; a página do produto não cita nenhum serviço de nuvem, mas também não descreve onde nem como a IA roda.** O modelo e o treinamento não estão documentados ali.",
          "A sonible GmbH fica em Graz, na Áustria, e, segundo a sua [página legal](https://www.sonible.com/legal-declarations/), pertence ao grupo Audiotonix. A [política de privacidade](https://www.sonible.com/privacy-policy/) cita endereço IP e metadados ao baixar e usar software, e diz que dados de registro podem ser guardados por mais tempo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não conseguimos confirmar se a ativação ou o uso exigem internet, e a PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[pure:level](/pt/power-local-llm/sonible-pure-level-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "€ 39 de tabela, proprietário",
            "Principal diferença": "Iguala o nível de uma única faixa"
          },
          {
            "Aplicativo": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "App separado que divide músicas em faixas"
          },
          {
            "Aplicativo": "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac (Apple Silicon)",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Estúdio de voz com clonagem e dublagem"
          }
        ],
        "note": "Compare preço, licença e plataformas na página de cada aplicativo; nenhum foi testado contra o pure:unmask."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O que mudou nas últimas versões?",
            "a": "A 1.0.3 corrigiu um sidechain desativado por padrão no FL Studio; a 1.1.0 adicionou ativação iLok em locais de máquina e rede."
          },
          {
            "q": "O pure:unmask funciona sem DAW?",
            "a": "Não. Ele é oferecido como plug-in VST, VST3, AU e AAX, então precisa de um host; não há versão independente listada."
          },
          {
            "q": "Posso testar antes?",
            "a": "Sim. A sonible oferece 30 dias grátis; você informa um e-mail e recebe o link de download."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O pure:unmask serve a quem sabe quais duas faixas se chocam e consegue rotear um sidechain. É pago e proprietário, precisa de um host no Mac ou Windows e OpenGL 3.2, e a IA não é documentada. O resultado em mixagens reais não foi testado aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto da sonible](https://www.sonible.com/pureunmask/): recursos, requisitos, preço e registro de versões, lida em 25 de dezembro de 2026.",
          "[Aviso legal](https://www.sonible.com/impressum/) e [política de privacidade](https://www.sonible.com/privacy-policy/).",
          "[Página de testes](https://www.sonible.com/trials/) e [página legal](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[pure:level analisado](/pt/power-local-llm/sonible-pure-level-review): nivelamento de vozes e diálogos.",
          "[Análise do Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review): separação de faixas grátis no seu computador.",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review): um estúdio de voz para Mac.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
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
    "title": "pure:unmaskレビュー：実際のサイドチェインが必須",
    "seoTitle": "pure:unmaskレビュー：実際のサイドチェインが必須",
    "intro": "pure:unmaskはsonibleのAIプラグインで、あるトラックに別のトラックのための帯域の余地を作ります（例：ボーカルのためにピアノが譲る）。DAW内で4つの操作子を使います。",
    "metaDescription": "pure:unmaskレビュー。sonibleのAIアンマスキングをMacとWindowsのDAWで使います。サイドチェイン設定、OpenGL 3.2の要件、定価€39を整理しました。",
    "twitterDescription": "pure:unmaskレビュー。sonibleのAIアンマスキングをMacとWindowsのDAWで使います。サイドチェイン設定、OpenGL 3.2の要件、定価€39を整理しました。",
    "audience": "2つのトラックがぶつかって聞こえにくく、設定方法と費用を知りたい制作者、ポッドキャスター、動画制作者向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask レビュー",
    "targetKeywords": [
      "pure:unmask レビュー",
      "sonible pure:unmask",
      "アンマスキング プラグイン",
      "サイドチェイン ダッキング",
      "ボーカル ピアノ かぶり"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:unmaskは伴奏側のトラックに挿し、主役のトラックをサイドチェインで聴きます。** **DAWでサイドチェインが組めなければ機能しません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "pure:unmaskはどこに挿しますか？",
        "answer": "場所を譲る側のチャンネルです。目立たせたいトラックをサイドチェイン入力へ送り、信号に合うプロファイルを選びます。",
        "bullets": [
          "操作子はUnmasking、Resolution、Speed、Rangeの4つです。",
          "全帯域ではなく帯域ごとに下げるとsonibleは説明しています。",
          "MacとWindowsのプラグイン形式です。"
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
        "label": "pure:unmaskを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "pure:unmaskとは？",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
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
        "label": "まとめ",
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
            "text": "pure:unmaskはオーストリアのsonibleが販売する有料プラグインで、AI処理で2トラック間の周波数マスキングを減らします。"
          },
          {
            "type": "plain-terms",
            "text": "トラック全体を下げるのではなく、伴奏が主役の邪魔をする周波数だけを下げます。"
          }
        ],
        "items": [
          "保守状況：更新履歴ではバージョン1.1.0は2026年10月20日で、更新停滞の警告は不要です。",
          "用途：キックとベース、ピアノとボーカルなど競合する2要素。",
          "プロファイル：サイドチェインの信号の種類に合わせて選びます。",
          "開発元：オーストリア・グラーツのsonible GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは提供元の公開ページ（2026年12月25日に確認）に基づきます。PromptQuorumはpure:unmaskをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "pure:unmaskを入れる前に",
        "content": "**先にサイドチェインの配線、描画対応、予算を確認してください。**",
        "items": [
          "配線：sonibleはサンプル同期には実際のサイドチェインが必要で、smart:EQ 4のチャンネル間通信では代用できないとしています。",
          "描画：OpenGL 3.2以降と、Intel Core i5またはApple Siliconが必要です。",
          "手順はDAWごとに異なり、sonibleは設定記事と検証済みDAW一覧を案内しています。日本語の案内は製品ページで確認できませんでした。",
          "確認時に表示された€25はセール価格で、定価は€39です。",
          "代替手段：[pure:level](/ja/power-local-llm/sonible-pure-level-review)は1トラックの音量を整えるもので、2トラック間の住み分けには向きません。"
        ],
        "note": "上記はすべて「情報源」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "pure:unmaskとは？",
        "content": [
          "**pure:unmaskはマスキング、つまり2つのパートが同じ帯域を奪い合い片方が埋もれる問題に対処します。** 両方の信号をリアルタイムで解析し、ぶつかる帯域の伴奏を下げます。",
          "sonibleはポンピングを避けられるとしています。Speedはアタックとリリースを変え、ピアノとギターのような和声的素材は遅め、キックとベースのようなリズム素材は速めが向きます。Rangeで効果の帯域を限定できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**pure:unmaskはsonibleのストアで販売され、30日間の体験版はメールでリンクが届きます。プラグインなので、DAWなどのホストが必要です。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "製品ページ",
            "内容": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "項目": "Mac",
            "内容": "VST、VST3、AU、AAX。macOS 10.14以降、Apple Siliconネイティブ"
          },
          {
            "項目": "Windows",
            "内容": "VST、VST3、AAX。Windows 10 64ビット"
          },
          {
            "項目": "価格",
            "内容": "定価€39、確認時のセール€25。30日体験版"
          },
          {
            "項目": "ライセンス",
            "内容": "端末認証またはiLok"
          },
          {
            "項目": "体験版",
            "内容": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[プライバシーポリシー](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "同じページで8製品のpure:bundleが€179から€129で販売されています。Linux版の記載はありません。セール価格は変わるため購入前にストアを確認してください。価格はメーカーストアのユーロ表記です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**sonibleの説明であり、ここでは試していません。**"
        ],
        "items": [
          "**AIによる帯域アンマスキング。** 開発元の中心的な訴求です。",
          "**サイドチェインプロファイル。** 主役の信号に合わせます。一覧はページにありません。",
          "**自動パラメータ設定。** プラグインが設定を導きます。",
          "**Resolution。** 処理帯域の幅を決めます。",
          "**Unmaskingノブ。** 全体の効き具合を上下します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**DAWの中で処理するオーディオプラグインです。製品ページはクラウドサービスを挙げていませんが、AIがどこでどう動くかも説明していません。** モデルや学習内容も記載がありません。",
          "sonible GmbHはオーストリアのグラーツにあり、[方針ページ](https://www.sonible.com/legal-declarations/)によるとAudiotonixグループの一員です。[プライバシーポリシー](https://www.sonible.com/privacy-policy/)は、ソフトウェアのダウンロードと利用時のIPアドレスとメタデータ、登録情報の長期保存の可能性に触れています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "認証や日常の利用にインターネットが必要かは確認できませんでした。PromptQuorumは通信内容を調べていません。"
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
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[pure:level](/ja/power-local-llm/sonible-pure-level-review)",
            "対応環境": "Mac、Windows",
            "価格 / ライセンス": "定価€39、非公開ソース",
            "主な違い": "1トラックの音量をそろえる"
          },
          {
            "アプリ": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "曲をステムに分ける単体アプリ"
          },
          {
            "アプリ": "[AudioSmith](/ja/power-local-llm/audiosmith-review)",
            "対応環境": "Mac（Apple Silicon）",
            "価格 / ライセンス": "無料、AGPL-3.0",
            "主な違い": "声の複製や吹き替えの制作環境"
          }
        ],
        "note": "価格・ライセンス・対応環境は各アプリのページで確認してください。いずれもpure:unmaskと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "最近の版の変更は？",
            "a": "1.0.3はFL Studioでサイドチェインが初期状態で無効になる問題を修正し、1.1.0は端末とネットワークのiLok認証に対応しました。"
          },
          {
            "q": "pure:unmaskはDAWなしで使えますか？",
            "a": "使えません。VST、VST3、AU、AAXのプラグインとして提供され、単体版の記載はありません。"
          },
          {
            "q": "購入前に試せますか？",
            "a": "はい。30日間の無料体験版があり、メールアドレスを登録するとダウンロードリンクが届きます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "pure:unmaskは、どの2トラックがぶつかるか分かっていて、サイドチェインを組める人に向きます。有料で非公開ソース、MacかWindowsのホストとOpenGL 3.2が必要で、AIの仕組みは公開されていません。実際のミックスでの結果はここでは試していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[sonibleの製品ページ](https://www.sonible.com/pureunmask/)：機能、動作要件、価格、更新履歴（2026年12月25日確認）。",
          "[運営者情報](https://www.sonible.com/impressum/)と[プライバシーポリシー](https://www.sonible.com/privacy-policy/)。",
          "[体験版ページ](https://www.sonible.com/trials/)と[方針ページ](https://www.sonible.com/legal-declarations/)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[pure:level レビュー](/ja/power-local-llm/sonible-pure-level-review): ボーカルとセリフのレベル調整。",
          "[Ultimate Vocal Removerレビュー](/ja/power-local-llm/ultimate-vocal-remover-review): 手元のPCで無料のステム分離。",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review): Mac向け音声制作環境。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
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
    "title": "pure:unmask 评测：必须有真正的侧链路由",
    "seoTitle": "pure:unmask 评测：必须有真正的侧链路由",
    "intro": "pure:unmask 是 sonible 的 AI 插件，在一条轨道里为另一条轨道让出频谱空间，例如让钢琴给人声让路。它在 DAW 中运行，只有四个控制项。",
    "metaDescription": "pure:unmask 评测：sonible 的 AI 去掩蔽插件，支持 Mac 和 Windows 的 DAW。说明侧链设置方法、OpenGL 3.2 要求、标价 €39、30 天试用与版本更新记录。",
    "twitterDescription": "pure:unmask 评测：sonible 的 AI 去掩蔽插件，支持 Mac 和 Windows 的 DAW。说明侧链设置方法、OpenGL 3.2 要求、标价 €39、30 天试用与版本更新记录。",
    "audience": "两条轨道互相遮盖、想了解设置方法与费用的音乐人、播客和视频创作者。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask 评测",
    "targetKeywords": [
      "pure:unmask 评测",
      "sonible pure:unmask",
      "去掩蔽插件",
      "侧链频谱闪避插件",
      "人声钢琴掩蔽"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:unmask 挂在伴奏轨上，通过侧链听取主轨。** **如果你的 DAW 里侧链路由不通，它就无法工作。**",
    "quickAnswerTop": {
      "zh": {
        "question": "pure:unmask 应该挂在哪里？",
        "answer": "挂在需要让位的通道上。把要突出的轨道送入其侧链输入，再选择匹配该信号的配置。",
        "bullets": [
          "四个控制项：Unmasking、Resolution、Speed、Range。",
          "sonible 称按频段而非整体压低。",
          "提供 Mac 和 Windows 插件格式。"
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
        "label": "安装 pure:unmask 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "pure:unmask 是什么？",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "key-features"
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
        "label": "延伸阅读",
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
            "text": "pure:unmask 是奥地利公司 sonible 的付费插件，用 AI 处理减少两条轨道间的频率掩蔽。"
          },
          {
            "type": "plain-terms",
            "text": "它只压低伴奏干扰主声音的那些频率，而不是把整条轨道调小。"
          }
        ],
        "items": [
          "维护状态：更新记录标注 1.1.0 版日期为 2026年10月20日，无需过时警告。",
          "用途：两个互相竞争的元素，如底鼓与贝斯、钢琴与人声。",
          "配置：按侧链信号类型选择。",
          "厂商：奥地利格拉茨的 sonible GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据厂商公开页面撰写（2026年12月25日查阅）。PromptQuorum 没有安装或测试过 pure:unmask。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 pure:unmask 之前",
        "content": "**先确认侧链路由、图形支持和预算。**",
        "items": [
          "路由：sonible 称只有真正的侧链能保证采样级同步，smart:EQ 4 的通道间通信不能代替。",
          "图形：规格要求 OpenGL 3.2 及以上，以及 Intel Core i5 或 Apple 芯片。",
          "步骤因 DAW 而异；sonible 提供设置文章和测试过的 DAW 列表。",
          "查阅页面时显示的 €25 是促销价，标价为 €39。",
          "替代方案：[pure:level](/zh/power-local-llm/sonible-pure-level-review) 用于稳定单条轨道电平，不负责在两轨间让位。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "pure:unmask 是什么？",
        "content": [
          "**pure:unmask 处理掩蔽问题，即两个声部争抢相同频率、其中一个被淹没。** 它实时分析两路信号，在冲突处压低伴奏。",
          "sonible 称不会产生抽吸失真。Speed 改变起音和释放：钢琴对吉他这类和声素材用慢速，底鼓对贝斯这类节奏组合用快速。Range 把效果限制在频率区间内。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**pure:unmask 在 sonible 商店销售，30 天试用链接通过邮件发送；它是插件，需要 DAW 等宿主软件。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "产品页面",
            "说明": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "项目": "Mac",
            "说明": "VST、VST3、AU、AAX；macOS 10.14 起，原生支持 Apple 芯片"
          },
          {
            "项目": "Windows",
            "说明": "VST、VST3、AAX；Windows 10 64 位"
          },
          {
            "项目": "价格",
            "说明": "标价 €39，查阅时促销 €25；30 天试用"
          },
          {
            "项目": "授权",
            "说明": "按设备授权或 iLok"
          },
          {
            "项目": "试用",
            "说明": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[隐私政策](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "同一页面还以 €129（原价 €179）出售包含八个插件的 pure:bundle。没有列出 Linux 版本。促销价会变动，购买前请查看商店。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下为 sonible 的描述，本文未测试。**"
        ],
        "items": [
          "**AI 频谱去掩蔽。** 厂商的核心卖点。",
          "**侧链配置。** 匹配主信号；页面未逐一列出。",
          "**自动参数设定。** 由插件推算设置。",
          "**Resolution。** 决定处理频带的宽度。",
          "**Unmasking 旋钮。** 调节整体强度。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**它们是在 DAW 内处理音频的插件；产品页面没有提到任何云服务，但也没有说明 AI 在哪里、如何运行。** 页面未记录模型和训练信息。",
          "sonible GmbH 位于奥地利格拉茨，其[政策页面](https://www.sonible.com/legal-declarations/)显示属于 Audiotonix 集团。[隐私政策](https://www.sonible.com/privacy-policy/)提到下载和使用软件时的 IP 地址与元数据，并称产品注册信息可能保存更久。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们无法确认激活或日常使用是否需要联网，PromptQuorum 也没有检查网络流量。"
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
            "应用": "[pure:level](/zh/power-local-llm/sonible-pure-level-review)",
            "平台": "Mac、Windows",
            "价格 / 许可": "标价 €39，闭源",
            "主要区别": "只拉平单条轨道的电平"
          },
          {
            "应用": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费，MIT",
            "主要区别": "将歌曲分轨的独立应用"
          },
          {
            "应用": "[AudioSmith](/zh/power-local-llm/audiosmith-review)",
            "平台": "Mac（Apple 芯片）",
            "价格 / 许可": "免费，AGPL-3.0",
            "主要区别": "带声音克隆和配音的语音工作室"
          }
        ],
        "note": "价格、许可与平台请以各应用自己的页面为准；我们没有将它们与 pure:unmask 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "近期版本改了什么？",
            "a": "1.0.3 修复了 FL Studio 中侧链默认关闭的问题；1.1.0 增加本机与网络位置的 iLok 激活。"
          },
          {
            "q": "pure:unmask 不用 DAW 能运行吗？",
            "a": "不能。它以 VST、VST3、AU、AAX 插件提供，需要宿主软件，未列出独立版本。"
          },
          {
            "q": "能先试用吗？",
            "a": "可以。sonible 提供 30 天免费试用，登记邮箱即可收到下载链接。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "pure:unmask 适合知道哪两条轨道打架、并能设置侧链的人。它收费、闭源，需要 Mac 或 Windows 宿主和 OpenGL 3.2，AI 未公开说明。实际混音效果本文未测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[sonible 产品页面](https://www.sonible.com/pureunmask/)：功能、系统要求、价格与更新记录（2026年12月25日查阅）。",
          "[法律声明](https://www.sonible.com/impressum/)和[隐私政策](https://www.sonible.com/privacy-policy/)。",
          "[试用页面](https://www.sonible.com/trials/)和[政策页面](https://www.sonible.com/legal-declarations/)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[pure:level 评测](/zh/power-local-llm/sonible-pure-level-review): 人声与对白的电平跟随。",
          "[Ultimate Vocal Remover 评测](/zh/power-local-llm/ultimate-vocal-remover-review): 在本机免费分离音轨。",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review): Mac 语音工作室。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "title": "مراجعة pure:unmask: لا يعمل دون مسار sidechain حقيقي",
    "seoTitle": "مراجعة pure:unmask: لا يعمل دون مسار sidechain حقيقي",
    "intro": "pure:unmask إضافة بالذكاء الاصطناعي من sonible تفسح في مسارٍ حيزاً طيفياً لمسار آخر، كأن يتنحى البيانو للغناء. وتعمل داخل برنامج DAW بأربعة عناصر تحكم.",
    "metaDescription": "مراجعة pure:unmask: إضافة sonible لإزالة الحجب بين مسارين على Mac وWindows. إعداد sidechain وشرط OpenGL 3.2 والسعر المعلن €39.",
    "twitterDescription": "مراجعة pure:unmask: إضافة sonible لإزالة الحجب بين مسارين على Mac وWindows. إعداد sidechain وشرط OpenGL 3.2 والسعر المعلن €39.",
    "audience": "المنتجون وصناع البودكاست والفيديو الذين يحجب مساران لديهم بعضهما ويريدون معرفة الإعداد والتكلفة.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة pure:unmask",
    "targetKeywords": [
      "مراجعة pure:unmask",
      "sonible pure:unmask",
      "إضافة إزالة الحجب",
      "ducking طيفي sidechain",
      "حجب الغناء والبيانو"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**توضع pure:unmask على مسار الخلفية وتستمع إلى المسار الرئيسي عبر sidechain.** **ومن دون توجيه sidechain سليم في برنامجك لا تستطيع العمل.**",
    "quickAnswerTop": {
      "ar": {
        "question": "أين أحمّل pure:unmask؟",
        "answer": "على القناة التي ينبغي أن تفسح المجال. وجّه المسار المطلوب إبرازه إلى مدخل sidechain ثم اختر ملفاً يناسب إشارته.",
        "bullets": [
          "أربعة عناصر تحكم: Unmasking وResolution وSpeed وRange.",
          "خفض طيفي لا خفض شامل بحسب sonible.",
          "صيغ إضافات لـ Mac وWindows."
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
        "label": "قبل تثبيت pure:unmask",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو pure:unmask؟",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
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
            "text": "pure:unmask إضافة مدفوعة من شركة sonible النمساوية تقلل الحجب الترددي بين مسارين بمعالجة ذكاء اصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تخفض الترددات التي تزاحم فيها الخلفية الصوت الرئيسي فقط، بدل خفض المسار كله."
          }
        ],
        "items": [
          "الصيانة: يؤرخ سجل sonible الإصدار 1.1.0 في 20 أكتوبر 2026، فلا حاجة إلى تحذير.",
          "الاستخدام: عنصران متنافسان مثل الطبلة والباس أو البيانو والغناء.",
          "الملفات: تُختار بحسب نوع إشارة sidechain.",
          "الشركة: sonible GmbH في غراتس بالنمسا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على صفحات المطوّر المنشورة، وقد قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت pure:unmask أو اختباره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت pure:unmask",
        "content": "**تحقق أولاً من توجيه sidechain ودعم الرسوميات والميزانية.**",
        "items": [
          "التوجيه: تقول sonible إن sidechain الحقيقي وحده يضمن تزامن العينات، ولا يحل محله ربط القنوات في smart:EQ 4.",
          "الرسوميات: يُشترط OpenGL 3.2 أو أحدث، مع Intel Core i5 أو Apple Silicon.",
          "تختلف الخطوات بين برامج DAW، وتحيل sonible إلى مقال إعداد وقائمة برامج مختبرة.",
          "مبلغ €25 الظاهر وقت القراءة سعر عرض، والسعر المعلن €39.",
          "بديل: [pure:level](/ar/power-local-llm/sonible-pure-level-review) يثبت مستوى مسار واحد ولا يفسح مجالاً بين مسارين."
        ],
        "note": "كل ما سبق مأخوذ من الصفحات المذكورة في قسم المصادر."
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "ما هو pure:unmask؟",
        "content": [
          "**تعالج pure:unmask الحجب حين يتنازع جزآن على الترددات نفسها فيختفي أحدهما.** وتحلل الإشارتين في الزمن الحقيقي وتخفض الخلفية حيث تتصادمان.",
          "تقول sonible إنها تتجنب تأثير الضخ. ويغير Speed زمني الهجوم والإطلاق: القيم البطيئة للمواد التوافقية مثل البيانو مقابل الغيتار، والسريعة للأزواج الإيقاعية مثل الطبلة مقابل الباس. ويحصر Range التأثير في نطاق ترددي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "كيف تحصل عليه",
        "content": [
          "**يُباع pure:unmask في متجر sonible ويمكن تجربته 30 يوماً عبر رابط يصل بالبريد؛ وهو إضافة، فيلزمك برنامج DAW أو مضيف آخر.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "صفحة المنتج",
            "التفاصيل": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "الخيار": "Mac",
            "التفاصيل": "VST وVST3 وAU وAAX؛ macOS 10.14 وما بعده"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "VST وVST3 وAAX؛ Windows 10 بنظام 64 بت"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "€39 السعر المعلن، €25 عرض؛ تجربة 30 يوماً"
          },
          {
            "الخيار": "الترخيص",
            "التفاصيل": "تفعيل مرتبط بالجهاز أو iLok"
          },
          {
            "الخيار": "التجربة",
            "التفاصيل": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[سياسة الخصوصية](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "تعرض الصفحة نفسها حزمة pure:bundle بثماني إضافات مقابل €129 بدلاً من €179. ولا يُذكر إصدار لـ Linux. وأسعار العروض تتغير، فراجع المتجر قبل الشراء."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه أوصاف sonible، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**إزالة حجب طيفية بالذكاء الاصطناعي.** الوعد الأساسي للشركة.",
          "**ملفات sidechain.** تلائم الإشارة الرئيسية، ولا تعددها الصفحة.",
          "**ضبط تلقائي للمعاملات.** تستنتج الإضافة الإعدادات.",
          "**Resolution.** يحدد عرض نطاقات المعالجة.",
          "**مقبض Unmasking.** يزيد التأثير الكلي أو يقلله."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**هذه إضافات صوتية تعالج داخل برنامج DAW؛ وصفحة المنتج لا تذكر أي خدمة سحابية، لكنها لا تصف أيضاً أين وكيف يعمل الذكاء الاصطناعي.** ولا توثق النموذج ولا تدريبه.",
          "تقع sonible GmbH في غراتس بالنمسا، وتنتمي إلى مجموعة Audiotonix بحسب [صفحة سياساتها](https://www.sonible.com/legal-declarations/). وتذكر [سياسة الخصوصية](https://www.sonible.com/privacy-policy/) عنوان IP وبيانات وصفية عند تنزيل البرامج واستخدامها، وأن بيانات التسجيل قد تُحفظ مدة أطول."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نتمكن من التأكد مما إذا كان التفعيل أو الاستخدام اليومي يحتاج إلى الإنترنت، ولم تفحص PromptQuorum حركة الشبكة."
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
            "التطبيق": "[pure:level](/ar/power-local-llm/sonible-pure-level-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "€39 السعر المعلن، مغلق المصدر",
            "الفرق الأساسي": "يسوي مستوى مسار واحد فقط"
          },
          {
            "التطبيق": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "تطبيق مستقل يفصل الأغاني إلى مسارات"
          },
          {
            "التطبيق": "[AudioSmith](/ar/power-local-llm/audiosmith-review)",
            "المنصات": "Mac (Apple Silicon)",
            "السعر / الترخيص": "مجاني، AGPL-3.0",
            "الفرق الأساسي": "استوديو صوت مع استنساخ ودبلجة"
          }
        ],
        "note": "قارن السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل pure:unmask."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ماذا تغير في الإصدارات الأخيرة؟",
            "a": "أصلح 1.0.3 تعطيل sidechain افتراضياً في FL Studio، وأضاف 1.1.0 تفعيل iLok على مواقع الجهاز والشبكة."
          },
          {
            "q": "هل يعمل pure:unmask دون DAW؟",
            "a": "لا. يُقدَّم كإضافة VST وVST3 وAU وAAX، فيحتاج إلى مضيف، ولا يُذكر إصدار مستقل."
          },
          {
            "q": "هل يمكنني تجربته أولاً؟",
            "a": "نعم. تقدم sonible تجربة مجانية 30 يوماً؛ تسجل بريداً إلكترونياً ويصلك رابط التنزيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب pure:unmask من يعرف أي مسارين يتصادمان ويستطيع توجيه sidechain. وهي مدفوعة ومغلقة المصدر وتحتاج إلى مضيف على Mac أو Windows وإلى OpenGL 3.2، وذكاؤها الاصطناعي غير موثق. لم تُختبر نتائجها على مزج حقيقي هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج sonible](https://www.sonible.com/pureunmask/): الميزات والمتطلبات والسعر وسجل الإصدارات، قُرئت في 25 ديسمبر 2026.",
          "[البيان القانوني](https://www.sonible.com/impressum/) و[سياسة الخصوصية](https://www.sonible.com/privacy-policy/).",
          "[صفحة التجربة](https://www.sonible.com/trials/) و[صفحة السياسات](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[pure:level مراجعة](/ar/power-local-llm/sonible-pure-level-review): ضبط مستوى الغناء والحوار.",
          "[مراجعة Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review): فصل مجاني للمسارات على حاسوبك.",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review): استوديو صوت لأجهزة Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي."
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
    "title": "pure:unmask 리뷰: 실제 사이드체인 경로 필수",
    "seoTitle": "pure:unmask 리뷰: 실제 사이드체인 경로 필수",
    "intro": "pure:unmask는 한 트랙에 다른 트랙을 위한 대역 공간을 만드는 sonible의 AI 플러그인입니다(예: 보컬을 위해 피아노가 물러남). DAW에서 조작 네 개로 씁니다.",
    "metaDescription": "pure:unmask 리뷰: sonible의 AI 언마스킹 플러그인입니다. Mac·Windows DAW용이며 사이드체인 설정, OpenGL 3.2 요건, 정가 €39를 정리했습니다.",
    "twitterDescription": "pure:unmask 리뷰: sonible의 AI 언마스킹 플러그인입니다. Mac·Windows DAW용이며 사이드체인 설정, OpenGL 3.2 요건, 정가 €39를 정리했습니다.",
    "audience": "두 트랙이 서로 가려 설정 방법과 비용을 알고 싶은 음악 제작자, 팟캐스터, 영상 제작자입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:unmask 리뷰",
    "targetKeywords": [
      "pure:unmask 리뷰",
      "sonible pure:unmask",
      "언마스킹 플러그인",
      "사이드체인 덕킹 플러그인",
      "보컬 피아노 마스킹"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:unmask는 배경 트랙에 걸고 사이드체인으로 주 트랙을 듣습니다.** **DAW에서 사이드체인 경로가 작동하지 않으면 제 역할을 할 수 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "pure:unmask는 어디에 겁니까?",
        "answer": "자리를 내줄 채널에 겁니다. 돋보여야 할 트랙을 사이드체인 입력으로 보내고 신호에 맞는 프로필을 고르십시오.",
        "bullets": [
          "조작은 Unmasking, Resolution, Speed, Range 네 가지입니다.",
          "sonible에 따르면 전체가 아닌 대역별로 낮춥니다.",
          "Mac과 Windows 플러그인 형식입니다."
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
        "label": "pure:unmask 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "pure:unmask란 무엇입니까?",
        "anchor": "what-is-sonible-pure-unmask"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인되는 기능",
        "anchor": "key-features"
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
            "text": "pure:unmask는 오스트리아 sonible의 유료 플러그인으로, AI 처리로 두 트랙 사이의 주파수 마스킹을 줄입니다."
          },
          {
            "type": "plain-terms",
            "text": "트랙 전체를 줄이지 않고 배경이 주 소리를 방해하는 주파수만 낮춥니다."
          }
        ],
        "items": [
          "유지 관리: 변경 내역상 1.1.0은 2026년 10월 20일이므로 방치 경고 대상이 아닙니다.",
          "용도: 킥과 베이스, 피아노와 보컬처럼 경쟁하는 두 요소.",
          "프로필: 사이드체인 신호 유형에 맞춰 선택합니다.",
          "제조사: 오스트리아 그라츠의 sonible GmbH."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 개발사가 공개한 페이지(2026년 12월 25일 확인)를 바탕으로 작성했습니다. PromptQuorum은 pure:unmask을(를) 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "pure:unmask 설치 전 확인 사항",
        "content": "**사이드체인 라우팅, 그래픽 지원, 예산을 먼저 확인하십시오.**",
        "items": [
          "라우팅: sonible은 샘플 동기화에는 실제 사이드체인이 필요하며 smart:EQ 4의 채널 간 통신은 대신할 수 없다고 합니다.",
          "그래픽: OpenGL 3.2 이상과 Intel Core i5 또는 Apple Silicon이 필요합니다.",
          "방법은 DAW마다 다르며 sonible은 설정 글과 테스트한 DAW 목록을 안내합니다. 한국어 안내는 제품 페이지에서 확인하지 못했습니다.",
          "확인 당시 표시된 €25는 할인가이며 정가는 €39입니다.",
          "대안: [pure:level](/ko/power-local-llm/sonible-pure-level-review)은 한 트랙의 레벨을 고르게 할 뿐 두 트랙 사이의 자리를 만들지 않습니다."
        ],
        "note": "위의 모든 내용은 출처에 적은 페이지에 근거합니다."
      },
      "overview": {
        "id": "what-is-sonible-pure-unmask",
        "title": "pure:unmask란 무엇입니까?",
        "content": [
          "**pure:unmask는 두 파트가 같은 대역을 다투어 하나가 묻히는 마스킹을 다룹니다.** 두 신호를 실시간 분석해 충돌하는 곳의 배경을 낮춥니다.",
          "sonible은 펌핑 현상을 피한다고 합니다. Speed는 어택과 릴리스를 바꾸며, 피아노와 기타 같은 화성 소재는 느리게, 킥과 베이스 같은 리듬 조합은 빠르게가 맞습니다. Range는 효과를 주파수 구간으로 제한합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "구하는 방법",
        "content": [
          "**pure:unmask은(는) sonible 스토어에서 판매되며 30일 체험판 링크는 이메일로 받습니다. 플러그인이므로 DAW 등 호스트가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "제품 페이지",
            "내용": "[sonible.com](https://www.sonible.com/pureunmask/)"
          },
          {
            "항목": "Mac",
            "내용": "VST, VST3, AU, AAX, macOS 10.14 이상, Apple Silicon 네이티브"
          },
          {
            "항목": "Windows",
            "내용": "VST, VST3, AAX, Windows 10 64비트"
          },
          {
            "항목": "가격",
            "내용": "정가 €39, 확인 시 할인 €25, 30일 체험"
          },
          {
            "항목": "라이선스",
            "내용": "기기 인증 또는 iLok"
          },
          {
            "항목": "체험판",
            "내용": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[개인정보처리방침](https://www.sonible.com/privacy-policy/)"
          }
        ],
        "note": "같은 페이지에서 8개 플러그인 pure:bundle을 €179에서 €129로 판매합니다. Linux 버전은 표시되어 있지 않습니다. 할인가는 바뀌므로 구매 전 스토어를 확인하십시오. 가격은 제조사 스토어의 유로 표시입니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인되는 기능",
        "content": [
          "**sonible의 설명이며 여기서 테스트하지 않았습니다.**"
        ],
        "items": [
          "**AI 스펙트럼 언마스킹.** 제조사의 핵심 주장입니다.",
          "**사이드체인 프로필.** 주 신호에 맞춥니다. 목록은 페이지에 없습니다.",
          "**자동 파라미터 설정.** 플러그인이 설정을 도출합니다.",
          "**Resolution.** 처리 대역의 폭을 정합니다.",
          "**Unmasking 노브.** 전체 효과를 조절합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**DAW 안에서 처리하는 오디오 플러그인입니다. 제품 페이지는 클라우드 서비스를 언급하지 않지만 AI가 어디서 어떻게 실행되는지도 설명하지 않습니다.** 모델과 학습 정보도 없습니다.",
          "sonible GmbH는 오스트리아 그라츠에 있으며 [정책 페이지](https://www.sonible.com/legal-declarations/)에 따르면 Audiotonix 그룹 소속입니다. [개인정보처리방침](https://www.sonible.com/privacy-policy/)은 소프트웨어 다운로드와 사용 시의 IP 주소와 메타데이터, 제품 등록 정보의 장기 보관 가능성을 언급합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "인증이나 일상 사용에 인터넷이 필요한지는 확인하지 못했으며, PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[pure:level](/ko/power-local-llm/sonible-pure-level-review)",
            "지원 환경": "Mac, Windows",
            "가격 / 라이선스": "정가 €39, 비공개 소스",
            "주요 차이": "한 트랙의 레벨만 고르게 함"
          },
          {
            "앱": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "지원 환경": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "곡을 스템으로 나누는 별도 앱"
          },
          {
            "앱": "[AudioSmith](/ko/power-local-llm/audiosmith-review)",
            "지원 환경": "Mac(Apple Silicon)",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "주요 차이": "음성 복제와 더빙 스튜디오"
          }
        ],
        "note": "가격, 라이선스, 지원 환경은 각 앱의 페이지에서 확인하십시오. 어느 것도 pure:unmask과(와) 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "최근 버전에서 바뀐 점은 무엇입니까?",
            "a": "1.0.3은 FL Studio에서 사이드체인이 기본 비활성화되던 문제를 고쳤고, 1.1.0은 기기·네트워크 위치의 iLok 인증을 추가했습니다."
          },
          {
            "q": "pure:unmask은(는) DAW 없이 작동합니까?",
            "a": "아니요. VST, VST3, AU, AAX 플러그인으로 제공되어 호스트가 필요하며 단독 실행 버전은 표시되어 있지 않습니다."
          },
          {
            "q": "먼저 써 볼 수 있습니까?",
            "a": "예. sonible은 30일 무료 체험판을 제공하며 이메일을 등록하면 다운로드 링크를 받습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "pure:unmask는 어떤 두 트랙이 부딪히는지 알고 사이드체인을 설정할 수 있는 사람에게 맞습니다. 유료 비공개 소스이며 Mac이나 Windows 호스트와 OpenGL 3.2가 필요하고 AI는 문서화되어 있지 않습니다. 실제 믹스 결과는 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[sonible 제품 페이지](https://www.sonible.com/pureunmask/): 기능, 요구 사항, 가격, 변경 내역(2026년 12월 25일 확인).",
          "[법적 고지](https://www.sonible.com/impressum/)와 [개인정보처리방침](https://www.sonible.com/privacy-policy/).",
          "[체험판 페이지](https://www.sonible.com/trials/)와 [정책 페이지](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[pure:level 리뷰](/ko/power-local-llm/sonible-pure-level-review): 보컬·대사 레벨 라이딩.",
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review): 내 컴퓨터에서 무료 음원 분리.",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac 음성 스튜디오.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  },
}
