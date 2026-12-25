// pure:level (sonible) Review: AI level rider plug-in
// Slug: sonible-pure-level-review. Companion to: sonible-pure-unmask-review, ultimate-vocal-remover-review, audiosmith-review
// Sources (read 2026-12-25, no hands-on testing): sonible.com/purelevel and /products/purelevel/, /impressum/, /privacy-policy/, /legal-declarations/, /trials/.
// Prices are the vendor shop EUR prices (39 list, 25 sale). The help centre refused our request (403) and the manual PDF was not read. No founder badge.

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
    "originalSource": "https://www.sonible.com/purelevel/",
    "nugget": {
      "angle": "it levels without compressing",
      "fact": "sonible’s FAQ says pure:level stabilizes the signal around its natural average and then applies a static gain offset, without compression or changing the dynamics.",
      "sourceUrl": "https://www.sonible.com/products/purelevel/",
      "readDate": "2026-12-25"
    },
    "title": "pure:level Review: A Level Rider That Does Not Compress",
    "seoTitle": "pure:level Review: A Level Rider That Does Not Compress",
    "intro": "pure:level is sonible’s AI-powered leveler plug-in for vocals, dialogue and instruments. It keeps a track’s level steady inside your DAW with one main knob.",
    "metaDescription": "pure:level review: sonible’s AI level rider plug-in for Mac and Windows DAWs. How it differs from compression, the €39 list price and what is unclear.",
    "twitterDescription": "pure:level review: sonible’s AI level rider plug-in for Mac and Windows DAWs. How it differs from compression, the €39 list price and what is unclear.",
    "audience": "Music producers, podcasters and video creators who mix in a DAW and want to know what pure:level does, needs and costs.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level review",
    "targetKeywords": [
      "pure:level review",
      "sonible pure:level",
      "sonible level rider plugin",
      "vocal leveler vst",
      "dialogue leveling plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:level evens out a track’s level and then places it in the mix; sonible says it does this without compression.** **If you want tone or punch shaped by a compressor, this is a different tool.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does pure:level actually do to my audio?",
        "answer": "Per sonible’s FAQ, it first stabilizes the signal around its natural average level, then adds a fixed gain offset to reach your target.",
        "bullets": [
          "One-knob workflow, per sonible.",
          "Groups let several tracks share a target level.",
          "VST, VST3, AU and AAX on Mac; no AU on Windows."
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
        "label": "Before You Install pure:level",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is pure:level?",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:level is a paid leveling plug-in from the Austrian company sonible that rides levels with AI-based, content-aware processing."
          },
          {
            "type": "plain-terms",
            "text": "You put it on a vocal or dialogue track and turn one knob; the plug-in keeps the loudness steady so you draw less volume automation."
          }
        ],
        "items": [
          "Maintenance: version 1.1.0 is dated 20 October 2026 in sonible’s changelog, so no stale-project warning applies.",
          "Use: vocals, dialogue and instrument tracks, alone or as linked groups.",
          "Newest change: iLok activation on machine and network locations.",
          "Maker: sonible GmbH, Graz, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s published pages, read on 25 December 2026. PromptQuorum has not installed or tested pure:level."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install pure:level",
        "content": "**Three things decide whether it fits: your host, your operating system and what you expect from \"leveling\".**",
        "items": [
          "Not a compressor: sonible says it leaves the signal’s dynamics alone, unlike a compressor or classical rider.",
          "You need a DAW host; Linux and standalone use are not listed.",
          "AI details: the page calls it AI-powered and content-aware without saying which model or where it runs.",
          "The €25 shown when we read the page is a sale price; the list price is €39.",
          "Alternatives: [pure:unmask](/power-local-llm/sonible-pure-unmask-review) solves a different problem, making room for one track against another."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "What Is pure:level?",
        "content": [
          "**pure:level is a level rider: it saves you from drawing volume automation when a singer or speaker gets louder and quieter.** sonible separates two jobs, steadying the signal and placing it at a target level.",
          "Because the offset is applied after stabilizing, you can move a track up or down in the mix without changing how the leveling behaves. Instances can be grouped and controlled from one window while each track keeps its own dynamics."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**pure:level is sold in the sonible shop and as a 30-day trial sent by email; it is a plug-in, so you need a DAW or other host.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Product page",
            "Details": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**Content-aware leveling.** sonible calls the processing intelligent and AI-powered.",
          "**Single knob.** The main workflow uses one control.",
          "**Group mode.** Several instances share a target, handled from one window.",
          "**Formats and rates.** Sample rates from 44.1 to 192 kHz.",
          "**Hardware.** Intel Core i5 or Apple Silicon."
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
            "App": "[pure:unmask](/power-local-llm/sonible-pure-unmask-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "€39 list, proprietary",
            "Key difference": "Makes spectral room for a second track"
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
        "note": "Compare price, license and platforms on each app’s own page; none of these was tested against pure:level."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which versions have there been?",
            "a": "sonible’s changelog lists 1.0.0 and 1.0.1 on 18 March 2026, 1.0.2 on 21 April and 1.1.0 on 20 October 2026."
          },
          {
            "q": "Does pure:level work without a DAW?",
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
        "content": "pure:level suits people who spend time drawing volume automation for voices or dialogue and want one control instead. It is paid, closed source, limited to Mac and Windows hosts, and sonible does not document its AI. Sound quality and behaviour on real material were not tested here, so use the trial on your own tracks."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[sonible product page](https://www.sonible.com/purelevel/): features, requirements, price and changelog, read 25 December 2026.",
          "[Impressum](https://www.sonible.com/impressum/) and [privacy policy](https://www.sonible.com/privacy-policy/).",
          "[Trial page](https://www.sonible.com/trials/) and [legal declarations](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[pure:unmask Review](/power-local-llm/sonible-pure-unmask-review): spectral unmasking for two competing tracks.",
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review): free stem separation on your computer.",
          "[AudioSmith Review](/power-local-llm/audiosmith-review): a Mac voice studio.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "pure:level Review: A Level Rider That Does Not Compress",
      "description": "pure:level review: sonible’s AI level rider plug-in for Mac and Windows DAWs. How it differs from compression, the €39 list price and what is unclear.",
      "url": "https://www.promptquorum.com/power-local-llm/sonible-pure-level-review",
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
          "name": "pure:level"
        },
        {
          "@type": "Thing",
          "name": "Audio leveling plug-in"
        },
        {
          "@type": "Thing",
          "name": "sonible"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sonible-pure-level-review"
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
          "name": "pure:level Review",
          "item": "https://www.promptquorum.com/power-local-llm/sonible-pure-level-review"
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
    "title": "pure:level im Test: Pegelregler ohne Kompression",
    "seoTitle": "pure:level im Test: Pegelregler ohne Kompression",
    "intro": "pure:level ist das KI-gestützte Leveling-Plug-in von sonible für Gesang, Sprache und Instrumente. Es hält den Pegel einer Spur in Ihrer DAW mit einem Hauptregler gleichmäßig.",
    "metaDescription": "pure:level geprüft: KI-Level-Rider von sonible als Plug-in für Mac und Windows. Unterschied zur Kompression, Listenpreis 39 € und was offen bleibt.",
    "twitterDescription": "pure:level geprüft: KI-Level-Rider von sonible als Plug-in für Mac und Windows. Unterschied zur Kompression, Listenpreis 39 € und was offen bleibt.",
    "audience": "Produzenten, Podcaster und Videomacher, die in einer DAW mischen und wissen wollen, was pure:level tut, braucht und kostet.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level test",
    "targetKeywords": [
      "pure:level test",
      "sonible pure:level",
      "sonible level rider plugin",
      "gesang pegel plugin",
      "sprache leveln plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:level gleicht den Pegel einer Spur aus und setzt sie dann in den Mix; laut sonible ohne Kompression.** **Wer Klang oder Punch mit einem Kompressor formen will, braucht ein anderes Werkzeug.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was macht pure:level mit meinem Audio?",
        "answer": "Laut FAQ von sonible stabilisiert es zuerst das Signal um seinen natürlichen Durchschnittspegel und addiert dann einen festen Gain-Offset bis zu Ihrem Zielwert.",
        "bullets": [
          "Ein-Regler-Bedienung, so sonible.",
          "Gruppen lassen mehrere Spuren einen Zielpegel teilen.",
          "VST, VST3, AU und AAX am Mac; unter Windows ohne AU."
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
        "label": "Vor der Installation von pure:level",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist pure:level?",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:level ist ein kostenpflichtiges Leveling-Plug-in des österreichischen Herstellers sonible mit KI-basierter, inhaltsabhängiger Verarbeitung."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen es auf eine Gesangs- oder Sprachspur und drehen einen Regler; das Plug-in hält die Lautstärke gleichmäßig, sodass Sie weniger Automation zeichnen."
          }
        ],
        "items": [
          "Pflege: Das Changelog von sonible datiert Version 1.1.0 auf den 20. Oktober 2026; keine Veraltet-Warnung.",
          "Einsatz: Gesang, Sprache und Instrumentenspuren, einzeln oder als verknüpfte Gruppen.",
          "Neueste Änderung: iLok-Aktivierung auf Rechner- und Netzwerk-Standorten.",
          "Hersteller: sonible GmbH, Graz, Österreich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die veröffentlichten Seiten des Herstellers, gelesen am 25. Dezember 2026. PromptQuorum hat pure:level nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von pure:level",
        "content": "**Drei Dinge entscheiden über die Eignung: Host, Betriebssystem und Ihre Erwartung an das Leveling.**",
        "items": [
          "Kein Kompressor: Laut sonible bleibt die Dynamik des Signals unangetastet, anders als bei Kompressor oder klassischem Rider.",
          "Sie brauchen eine DAW als Host; Linux und Standalone-Betrieb sind nicht gelistet.",
          "KI-Details: Die Seite spricht von KI und inhaltsabhängiger Verarbeitung, ohne Modell oder Ausführungsort zu nennen.",
          "Die beim Lesen angezeigten 25 € sind ein Angebotspreis; der Listenpreis beträgt 39 €.",
          "Alternative: [pure:unmask](/de/power-local-llm/sonible-pure-unmask-review) löst eine andere Aufgabe und schafft Platz für eine zweite Spur."
        ],
        "note": "Alle Angaben stammen von den Seiten, die unter Quellen genannt sind."
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "Was ist pure:level?",
        "content": [
          "**pure:level ist ein Level-Rider: Er erspart Ihnen Lautstärke-Automation, wenn eine Stimme lauter und leiser wird.** sonible trennt zwei Aufgaben, das Signal zu beruhigen und auf einen Zielpegel zu setzen.",
          "Weil der Offset nach der Stabilisierung wirkt, können Sie eine Spur im Mix lauter oder leiser stellen, ohne das Verhalten des Levelings zu ändern. Instanzen lassen sich gruppieren und aus einem Fenster steuern, jede Spur behält ihre Dynamik."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**pure:level wird im Shop von sonible verkauft und als 30-Tage-Testversion per E-Mail verschickt; als Plug-in braucht es eine DAW oder einen anderen Host.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "Produktseite",
            "Angaben": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**Inhaltsabhängiges Leveling.** sonible nennt die Verarbeitung intelligent und KI-gestützt.",
          "**Ein Regler.** Der Hauptarbeitsablauf nutzt ein Bedienelement.",
          "**Gruppenmodus.** Mehrere Instanzen teilen ein Ziel, gesteuert aus einem Fenster.",
          "**Formate.** Abtastraten von 44,1 bis 192 kHz.",
          "**Hardware.** Intel Core i5 oder Apple Silicon."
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
            "App": "[pure:unmask](/de/power-local-llm/sonible-pure-unmask-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Liste 39 €, proprietär",
            "Wichtigster Unterschied": "Schafft spektralen Platz für eine zweite Spur"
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
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine wurde gegen pure:level getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche Versionen gab es?",
            "a": "Das Changelog nennt 1.0.0 und 1.0.1 am 18. März 2026, 1.0.2 am 21. April und 1.1.0 am 20. Oktober 2026."
          },
          {
            "q": "Läuft pure:level ohne DAW?",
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
        "content": "pure:level passt zu allen, die viel Lautstärke-Automation für Stimmen zeichnen und stattdessen einen Regler wollen. Es ist kostenpflichtig, Closed Source, nur für Hosts auf Mac und Windows, und sonible dokumentiert die KI nicht. Klang und Verhalten an echtem Material wurden hier nicht getestet; nutzen Sie die Testversion mit eigenen Spuren."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite von sonible](https://www.sonible.com/purelevel/): Funktionen, Anforderungen, Preis und Changelog, gelesen am 25. Dezember 2026.",
          "[Impressum](https://www.sonible.com/impressum/) und [Datenschutzerklärung](https://www.sonible.com/privacy-policy/).",
          "[Testseite](https://www.sonible.com/trials/) und [Richtlinienseite](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[pure:unmask im Test](/de/power-local-llm/sonible-pure-unmask-review): spektrales Unmasking für zwei konkurrierende Spuren.",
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
    "title": "pure:level, notre avis : un leveler sans compression",
    "seoTitle": "pure:level, notre avis : un leveler sans compression",
    "intro": "pure:level est le plug-in de nivellement assisté par IA de sonible pour voix, dialogues et instruments. Il stabilise le niveau d’une piste dans votre DAW avec un réglage principal.",
    "metaDescription": "pure:level passé en revue : le level rider IA de sonible pour Mac et Windows. Différence avec la compression, prix catalogue 39 € et zones d’ombre.",
    "twitterDescription": "pure:level passé en revue : le level rider IA de sonible pour Mac et Windows. Différence avec la compression, prix catalogue 39 € et zones d’ombre.",
    "audience": "Producteurs, podcasteurs et vidéastes qui mixent dans une DAW et veulent savoir ce que fait pure:level, ce qu’il exige et ce qu’il coûte.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level avis",
    "targetKeywords": [
      "pure:level avis",
      "sonible pure:level",
      "plugin level rider sonible",
      "plugin niveau voix",
      "nivellement dialogue plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:level égalise le niveau d’une piste puis la place dans le mix ; selon sonible, sans compression.** **Si vous voulez façonner le punch avec un compresseur, c’est un autre outil.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que fait réellement pure:level à mon audio ?",
        "answer": "D’après la FAQ de sonible, il stabilise d’abord le signal autour de son niveau moyen naturel, puis ajoute un décalage de gain fixe jusqu’à votre cible.",
        "bullets": [
          "Une seule molette principale, selon sonible.",
          "Des groupes permettent à plusieurs pistes de partager une cible.",
          "VST, VST3, AU et AAX sur Mac ; pas d’AU sous Windows."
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
        "label": "Avant d’installer pure:level",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que pure:level ?",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:level est un plug-in payant de nivellement de l’éditeur autrichien sonible, au traitement par IA sensible au contenu."
          },
          {
            "type": "plain-terms",
            "text": "Vous le placez sur une piste de voix et tournez un bouton ; le plug-in garde le niveau stable et vous évite une partie de l’automation."
          }
        ],
        "items": [
          "Suivi : le journal de sonible date la version 1.1.0 du 20 octobre 2026 ; aucune alerte de projet délaissé.",
          "Usage : voix, dialogues et instruments, seuls ou en groupes liés.",
          "Dernier changement : activation iLok sur emplacements machine et réseau.",
          "Éditeur : sonible GmbH, Graz, Autriche."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les pages publiées par l’éditeur, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé pure:level."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer pure:level",
        "content": "**Trois points décident : votre hôte, votre système et ce que vous attendez du « nivellement ».**",
        "items": [
          "Ce n’est pas un compresseur : sonible dit ne pas toucher à la dynamique, contrairement à un compresseur ou à un rider classique.",
          "Il faut une DAW hôte ; ni Linux ni version autonome ne sont listés.",
          "Détails IA : la page parle d’IA et de traitement sensible au contenu sans nommer de modèle ni de lieu d’exécution.",
          "Les 25 € affichés lors de la lecture sont un prix promotionnel ; le prix catalogue est de 39 €.",
          "Alternative : [pure:unmask](/fr/power-local-llm/sonible-pure-unmask-review) répond à un autre besoin, faire de la place à une seconde piste."
        ],
        "note": "Chaque affirmation ci-dessus vient des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "Qu’est-ce que pure:level ?",
        "content": [
          "**pure:level est un level rider : il évite de dessiner l’automation de volume quand une voix monte et descend.** sonible sépare deux tâches : stabiliser le signal et le placer à un niveau cible.",
          "Comme le décalage s’applique après la stabilisation, vous pouvez monter ou baisser une piste dans le mix sans changer le comportement du nivellement. Les instances se groupent et se pilotent depuis une fenêtre, chaque piste gardant sa dynamique."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Se le procurer",
        "content": [
          "**pure:level se vend dans la boutique de sonible et s’essaie 30 jours via un lien envoyé par e-mail ; c’est un plug-in, il faut donc une DAW ou un autre hôte.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Page produit",
            "Détails": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**Nivellement sensible au contenu.** sonible le qualifie d’intelligent et assisté par IA.",
          "**Un bouton.** Le flux principal tient à un réglage.",
          "**Mode groupe.** Plusieurs instances partagent une cible depuis une fenêtre.",
          "**Fréquences.** De 44,1 à 192 kHz.",
          "**Matériel.** Intel Core i5 ou Apple Silicon."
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
            "Application": "[pure:unmask](/fr/power-local-llm/sonible-pure-unmask-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "39 € au catalogue, propriétaire",
            "Différence principale": "Libère de l’espace spectral pour une autre piste"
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
        "note": "Vérifiez prix, licence et plateformes sur la page de chaque application ; aucune n’a été testée face à pure:level."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles versions ont existé ?",
            "a": "Le journal cite 1.0.0 et 1.0.1 le 18 mars 2026, 1.0.2 le 21 avril et 1.1.0 le 20 octobre 2026."
          },
          {
            "q": "pure:level fonctionne-t-il sans DAW ?",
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
        "content": "pure:level convient à qui passe du temps à dessiner l’automation de volume des voix et préfère un seul réglage. Il est payant, propriétaire, limité aux hôtes Mac et Windows, et sonible ne documente pas son IA. Le rendu sur du matériel réel n’a pas été testé ici : essayez la version d’essai sur vos pistes."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit sonible](https://www.sonible.com/purelevel/) : fonctions, configuration, prix et journal des versions, lue le 25 décembre 2026.",
          "[Mentions légales](https://www.sonible.com/impressum/) et [politique de confidentialité](https://www.sonible.com/privacy-policy/).",
          "[Page d’essai](https://www.sonible.com/trials/) et [page juridique](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[pure:unmask, notre avis](/fr/power-local-llm/sonible-pure-unmask-review): démasquage spectral entre deux pistes.",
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
    "title": "pure:level a examen: nivelador de voz sin compresión",
    "seoTitle": "pure:level a examen: nivelador de voz sin compresión",
    "intro": "pure:level es el plug-in de nivelación con IA de sonible para voces, diálogo e instrumentos. Mantiene estable el nivel de una pista en tu DAW con un control principal.",
    "metaDescription": "pure:level analizado: el level rider con IA de sonible para Mac y Windows. En qué se diferencia de comprimir, precio de lista 39 € y lo que no consta.",
    "twitterDescription": "pure:level analizado: el level rider con IA de sonible para Mac y Windows. En qué se diferencia de comprimir, precio de lista 39 € y lo que no consta.",
    "audience": "Productores, podcasters y creadores de vídeo que mezclan en una DAW y quieren saber qué hace pure:level, qué necesita y cuánto cuesta.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level opiniones",
    "targetKeywords": [
      "pure:level opiniones",
      "sonible pure:level",
      "plugin level rider sonible",
      "nivelar voz plugin",
      "nivelar diálogo plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:level iguala el nivel de una pista y luego la coloca en la mezcla; según sonible, sin compresión.** **Si quieres dar pegada con un compresor, es otra herramienta.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué le hace pure:level a mi audio?",
        "answer": "Según las preguntas frecuentes de sonible, primero estabiliza la señal en torno a su nivel medio natural y después aplica un desplazamiento de ganancia fijo hasta tu objetivo.",
        "bullets": [
          "Flujo de un solo mando, según sonible.",
          "Los grupos permiten que varias pistas compartan un objetivo.",
          "VST, VST3, AU y AAX en Mac; en Windows no hay AU."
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
        "label": "Antes de instalar pure:level",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es pure:level?",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:level es un plug-in de pago para nivelar, de la empresa austriaca sonible, con proceso por IA sensible al contenido."
          },
          {
            "type": "plain-terms",
            "text": "Lo pones en una pista de voz y giras un mando; el plug-in mantiene el volumen estable y dibujas menos automatización."
          }
        ],
        "items": [
          "Mantenimiento: el registro de sonible fecha la versión 1.1.0 el 20 de octubre de 2026; no hay aviso de abandono.",
          "Uso: voces, diálogo e instrumentos, solos o en grupos enlazados.",
          "Último cambio: activación iLok en ubicaciones de equipo y red.",
          "Fabricante: sonible GmbH, Graz, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas publicadas por el fabricante, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado pure:level."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar pure:level",
        "content": "**Tres cosas deciden si te sirve: tu host, tu sistema y lo que esperas de «nivelar».**",
        "items": [
          "No es un compresor: sonible dice que no toca la dinámica, a diferencia de un compresor o un rider clásico.",
          "Necesitas una DAW; no figuran Linux ni versión independiente.",
          "Detalles de IA: la página habla de IA y proceso sensible al contenido sin decir qué modelo ni dónde se ejecuta.",
          "Los 25 € que se veían al leer la página son precio de oferta; el de lista es 39 €.",
          "Alternativa: [pure:unmask](/es/power-local-llm/sonible-pure-unmask-review) resuelve otra cosa, hacer sitio a una segunda pista."
        ],
        "note": "Todo lo anterior procede de las páginas indicadas en Fuentes."
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "¿Qué es pure:level?",
        "content": [
          "**pure:level es un level rider: te ahorra dibujar automatización de volumen cuando una voz sube y baja.** sonible separa dos tareas, estabilizar la señal y colocarla en un nivel objetivo.",
          "Como el desplazamiento se aplica tras estabilizar, puedes subir o bajar una pista en la mezcla sin cambiar el comportamiento del nivelado. Las instancias pueden agruparse y controlarse desde una ventana, y cada pista conserva su dinámica."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**pure:level se vende en la tienda de sonible y se prueba 30 días con un enlace enviado por correo; es un plug-in, así que necesitas una DAW u otro host.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Página del producto",
            "Detalles": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**Nivelado según el contenido.** sonible lo llama inteligente y con IA.",
          "**Un mando.** El flujo principal usa un solo control.",
          "**Modo de grupo.** Varias instancias comparten objetivo desde una ventana.",
          "**Frecuencias.** De 44,1 a 192 kHz.",
          "**Hardware.** Intel Core i5 o Apple Silicon."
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
            "Aplicación": "[pure:unmask](/es/power-local-llm/sonible-pure-unmask-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "39 € de lista, propietario",
            "Diferencia principal": "Abre espacio espectral para otra pista"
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
        "note": "Compara precio, licencia y plataformas en la página de cada aplicación; ninguna se ha probado frente a pure:level."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué versiones ha habido?",
            "a": "El registro cita 1.0.0 y 1.0.1 el 18 de marzo de 2026, 1.0.2 el 21 de abril y 1.1.0 el 20 de octubre de 2026."
          },
          {
            "q": "¿pure:level funciona sin DAW?",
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
        "content": "pure:level encaja con quien pierde tiempo dibujando automatización de volumen para voces y prefiere un solo control. Es de pago, propietario, solo para hosts en Mac y Windows, y sonible no documenta su IA. El sonido con material real no se ha probado aquí: usa la prueba con tus pistas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de producto de sonible](https://www.sonible.com/purelevel/): funciones, requisitos, precio y registro de cambios, leída el 25 de diciembre de 2026.",
          "[Aviso legal](https://www.sonible.com/impressum/) y [política de privacidad](https://www.sonible.com/privacy-policy/).",
          "[Página de pruebas](https://www.sonible.com/trials/) y [página legal](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[pure:unmask a examen](/es/power-local-llm/sonible-pure-unmask-review): desenmascarado espectral entre dos pistas.",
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
    "title": "pure:level analisado: nivelador de voz sem compressão",
    "seoTitle": "pure:level analisado: nivelador de voz sem compressão",
    "intro": "O pure:level é o plug-in de nivelamento com IA da sonible para vozes, diálogos e instrumentos. Ele mantém o nível de uma faixa estável na sua DAW com um controle principal.",
    "metaDescription": "pure:level analisado: o level rider com IA da sonible para Mac e Windows. Diferença para compressão, preço de tabela de € 39 e o que não é informado.",
    "twitterDescription": "pure:level analisado: o level rider com IA da sonible para Mac e Windows. Diferença para compressão, preço de tabela de € 39 e o que não é informado.",
    "audience": "Produtores, podcasters e criadores de vídeo que mixam em uma DAW e querem saber o que o pure:level faz, exige e custa.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level análise",
    "targetKeywords": [
      "pure:level análise",
      "sonible pure:level",
      "plugin level rider sonible",
      "nivelar voz plugin",
      "nivelar diálogo plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**O pure:level iguala o nível de uma faixa e depois a posiciona na mix; segundo a sonible, sem compressão.** **Se você quer moldar o ataque com um compressor, é outra ferramenta.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o pure:level faz com o meu áudio?",
        "answer": "Segundo o FAQ da sonible, ele primeiro estabiliza o sinal em torno do nível médio natural e depois aplica um ganho fixo até o seu alvo.",
        "bullets": [
          "Fluxo de um botão só, segundo a sonible.",
          "Grupos permitem que várias faixas compartilhem um alvo.",
          "VST, VST3, AU e AAX no Mac; no Windows não há AU."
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
        "label": "Antes de instalar o pure:level",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o pure:level?",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "O pure:level é um plug-in pago de nivelamento da empresa austríaca sonible, com processamento por IA sensível ao conteúdo."
          },
          {
            "type": "plain-terms",
            "text": "Você o coloca numa faixa de voz e gira um botão; o plug-in mantém o volume estável e você desenha menos automação."
          }
        ],
        "items": [
          "Manutenção: o registro da sonible data a versão 1.1.0 de 20 de outubro de 2026; não há alerta de abandono.",
          "Uso: vozes, diálogos e instrumentos, sozinhos ou em grupos ligados.",
          "Mudança mais recente: ativação iLok em locais de máquina e rede.",
          "Fabricante: sonible GmbH, Graz, Áustria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas publicadas pelo desenvolvedor, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o pure:level."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o pure:level",
        "content": "**Três coisas decidem se serve: seu host, seu sistema e o que você espera de “nivelar”.**",
        "items": [
          "Não é um compressor: a sonible diz que não altera a dinâmica, ao contrário de um compressor ou rider clássico.",
          "É preciso uma DAW; não há Linux nem versão independente listados.",
          "Detalhes da IA: a página fala em IA e processamento sensível ao conteúdo sem dizer o modelo nem onde roda.",
          "Os € 25 vistos na leitura são preço promocional; o de tabela é € 39.",
          "Alternativa: o [pure:unmask](/pt/power-local-llm/sonible-pure-unmask-review) resolve outra coisa, abrir espaço para uma segunda faixa."
        ],
        "note": "Tudo o que está acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "O que é o pure:level?",
        "content": [
          "**O pure:level é um level rider: poupa você de desenhar automação de volume quando uma voz sobe e desce.** A sonible separa duas tarefas, estabilizar o sinal e colocá-lo em um nível alvo.",
          "Como o ganho fixo é aplicado depois de estabilizar, dá para subir ou baixar uma faixa na mix sem mudar o comportamento do nivelamento. As instâncias podem ser agrupadas e controladas de uma janela, e cada faixa mantém sua dinâmica."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**O pure:level é vendido na loja da sonible e pode ser testado por 30 dias com um link enviado por e-mail; é um plug-in, então precisa de uma DAW ou outro host.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Página do produto",
            "Detalhes": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**Nivelamento sensível ao conteúdo.** A sonible o chama de inteligente e com IA.",
          "**Um botão.** O fluxo principal usa um controle.",
          "**Modo de grupo.** Várias instâncias compartilham um alvo a partir de uma janela.",
          "**Taxas.** De 44,1 a 192 kHz.",
          "**Hardware.** Intel Core i5 ou Apple Silicon."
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
            "Aplicativo": "[pure:unmask](/pt/power-local-llm/sonible-pure-unmask-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "€ 39 de tabela, proprietário",
            "Principal diferença": "Abre espaço espectral para outra faixa"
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
        "note": "Compare preço, licença e plataformas na página de cada aplicativo; nenhum foi testado contra o pure:level."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais versões existiram?",
            "a": "O registro cita 1.0.0 e 1.0.1 em 18 de março de 2026, 1.0.2 em 21 de abril e 1.1.0 em 20 de outubro de 2026."
          },
          {
            "q": "O pure:level funciona sem DAW?",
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
        "content": "O pure:level serve a quem gasta tempo desenhando automação de volume para vozes e prefere um controle só. É pago, proprietário, restrito a hosts no Mac e Windows, e a sonible não documenta a IA. O som em material real não foi testado aqui: use o teste com suas faixas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto da sonible](https://www.sonible.com/purelevel/): recursos, requisitos, preço e registro de versões, lida em 25 de dezembro de 2026.",
          "[Aviso legal](https://www.sonible.com/impressum/) e [política de privacidade](https://www.sonible.com/privacy-policy/).",
          "[Página de testes](https://www.sonible.com/trials/) e [página legal](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[pure:unmask analisado](/pt/power-local-llm/sonible-pure-unmask-review): desmascaramento espectral entre duas faixas.",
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
    "title": "pure:levelレビュー：圧縮しないレベル調整プラグイン",
    "seoTitle": "pure:levelレビュー：圧縮しないレベル調整プラグイン",
    "intro": "pure:levelはsonibleのAIレベル調整プラグインで、ボーカル、セリフ、楽器向けです。DAW内で主ノブ1つによりトラックの音量を安定させます。",
    "metaDescription": "pure:levelレビュー。sonibleのAIレベルライダーです。MacとWindowsのDAWで使え、圧縮との違い、定価€39、公開されていない点をまとめました。",
    "twitterDescription": "pure:levelレビュー。sonibleのAIレベルライダーです。MacとWindowsのDAWで使え、圧縮との違い、定価€39、公開されていない点をまとめました。",
    "audience": "DAWでミックスする音楽制作者、ポッドキャスター、動画制作者で、pure:levelの機能、要件、価格を知りたい方向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level レビュー",
    "targetKeywords": [
      "pure:level レビュー",
      "sonible pure:level",
      "sonible レベルライダー",
      "ボーカル 音量 プラグイン",
      "セリフ レベル調整"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:levelはトラックの音量をそろえてからミックス内に配置します。sonibleは圧縮を使わないとしています。** **コンプレッサーで音色やパンチを作りたい場合は別の道具です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "pure:levelは音に何をしますか？",
        "answer": "sonibleのFAQによると、まず信号を自然な平均レベル付近で安定させ、次に目標値まで固定のゲインを加えます。",
        "bullets": [
          "主なノブは1つです（sonibleの説明）。",
          "グループで複数トラックの目標を共有できます。",
          "MacはVST、VST3、AU、AAX、WindowsはAU以外です。"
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
        "label": "pure:levelを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "pure:levelとは？",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:levelはオーストリアのsonibleが販売する有料のレベル調整プラグインで、内容を判断するAI処理を使います。"
          },
          {
            "type": "plain-terms",
            "text": "ボーカルやセリフのトラックに挿してノブを回すと、音量が安定し、手書きのオートメーションを減らせます。"
          }
        ],
        "items": [
          "保守状況：sonibleの更新履歴ではバージョン1.1.0は2026年10月20日で、更新停滞の警告は不要です。",
          "用途：ボーカル、セリフ、楽器を単独または連動グループで。",
          "直近の変更：端末とネットワークの両方でのiLok認証に対応。",
          "開発元：オーストリア・グラーツのsonible GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは提供元の公開ページ（2026年12月25日に確認）に基づきます。PromptQuorumはpure:levelをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "pure:levelを入れる前に",
        "content": "**合うかどうかは、ホスト、OS、「レベル調整」への期待の3点で決まります。**",
        "items": [
          "コンプレッサーではありません。sonibleは、従来のコンプやライダーと違いダイナミクスを変えないとしています。",
          "DAWが必要です。Linux版や単体版の記載はありません。日本語の利用案内は製品ページでは確認できませんでした。",
          "AIの詳細：ページはAIと内容判断の処理を謳いますが、モデルや実行場所は示していません。",
          "確認時に表示された€25はセール価格で、定価は€39です。",
          "代替手段：[pure:unmask](/ja/power-local-llm/sonible-pure-unmask-review)は別の課題、もう1つのトラックの居場所作りに向きます。"
        ],
        "note": "上記はすべて「情報源」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "pure:levelとは？",
        "content": [
          "**pure:levelはレベルライダーで、声が大きくなったり小さくなったりするときの音量オートメーションを減らします。** sonibleは、信号を安定させる作業と目標レベルに置く作業を分けています。",
          "ゲインは安定化の後に適用されるため、ミックス内で音量を上下してもレベル調整の挙動は変わりません。複数のインスタンスをまとめて1画面で操作でき、各トラックのダイナミクスは保たれます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**pure:levelはsonibleのストアで販売され、30日間の体験版はメールでリンクが届きます。プラグインなので、DAWなどのホストが必要です。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "製品ページ",
            "内容": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**内容に応じた調整。** sonibleは知的でAIを使う処理としています。",
          "**ノブ1つ。** 主な操作は1つです。",
          "**グループ機能。** 複数インスタンスが目標を共有し、1画面で扱えます。",
          "**サンプルレート。** 44.1～192 kHz。",
          "**ハードウェア。** Intel Core i5またはApple Silicon。"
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
            "アプリ": "[pure:unmask](/ja/power-local-llm/sonible-pure-unmask-review)",
            "対応環境": "Mac、Windows",
            "価格 / ライセンス": "定価€39、非公開ソース",
            "主な違い": "別トラックのために帯域を空ける"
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
        "note": "価格・ライセンス・対応環境は各アプリのページで確認してください。いずれもpure:levelと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "これまでの版は？",
            "a": "更新履歴には2026年3月18日の1.0.0と1.0.1、4月21日の1.0.2、10月20日の1.1.0があります。"
          },
          {
            "q": "pure:levelはDAWなしで使えますか？",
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
        "content": "pure:levelは、声の音量オートメーションに時間がかかり、1つの操作で済ませたい人に向きます。有料で非公開ソース、MacとWindowsのホスト限定で、AIの仕組みは公開されていません。実素材での音はここでは試していないため、体験版を自分のトラックで使ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[sonibleの製品ページ](https://www.sonible.com/purelevel/)：機能、動作要件、価格、更新履歴（2026年12月25日確認）。",
          "[運営者情報](https://www.sonible.com/impressum/)と[プライバシーポリシー](https://www.sonible.com/privacy-policy/)。",
          "[体験版ページ](https://www.sonible.com/trials/)と[方針ページ](https://www.sonible.com/legal-declarations/)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[pure:unmask レビュー](/ja/power-local-llm/sonible-pure-unmask-review): 競合する2トラックのアンマスキング。",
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
    "title": "pure:level 评测：不做压缩的人声电平调节插件",
    "seoTitle": "pure:level 评测：不做压缩的人声电平调节插件",
    "intro": "pure:level 是 sonible 的 AI 电平调节插件，面向人声、对白和乐器。它在你的 DAW 里用一个主旋钮让轨道电平保持稳定。",
    "metaDescription": "pure:level 评测：sonible 的 AI 电平跟随插件，支持 Mac 和 Windows 的 DAW。说明它与压缩器的区别、标价 €39、30 天试用、系统要求以及官网未说明的信息。",
    "twitterDescription": "pure:level 评测：sonible 的 AI 电平跟随插件，支持 Mac 和 Windows 的 DAW。说明它与压缩器的区别、标价 €39、30 天试用、系统要求以及官网未说明的信息。",
    "audience": "在 DAW 中混音的音乐人、播客和视频创作者，想了解 pure:level 做什么、需要什么、花多少钱。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level 评测",
    "targetKeywords": [
      "pure:level 评测",
      "sonible pure:level",
      "sonible 电平插件",
      "人声电平插件",
      "对白电平调节"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:level 先把轨道电平拉平，再放到混音中的位置；sonible 称整个过程不做压缩。** **若你想用压缩器塑造力度和音色，需要别的工具。**",
    "quickAnswerTop": {
      "zh": {
        "question": "pure:level 到底对音频做什么？",
        "answer": "按 sonible 的常见问题，它先让信号稳定在自然平均电平附近，再加固定增益偏移达到目标值。",
        "bullets": [
          "单旋钮工作流（sonible 说法）。",
          "分组功能让多条轨道共用目标电平。",
          "Mac 支持 VST、VST3、AU、AAX；Windows 无 AU。"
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
        "label": "安装 pure:level 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "pure:level 是什么？",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:level 是奥地利公司 sonible 的付费电平插件，采用识别内容的 AI 处理。"
          },
          {
            "type": "plain-terms",
            "text": "把它挂在人声或对白轨上，转一个旋钮，响度就保持稳定，你可以少画音量自动化。"
          }
        ],
        "items": [
          "维护状态：sonible 更新记录标注 1.1.0 版日期为 2026年10月20日，无需过时警告。",
          "用途：人声、对白和乐器轨，可单独或联动分组。",
          "最新变化：支持在本机与网络位置进行 iLok 激活。",
          "厂商：奥地利格拉茨的 sonible GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据厂商公开页面撰写（2026年12月25日查阅）。PromptQuorum 没有安装或测试过 pure:level。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 pure:level 之前",
        "content": "**是否合适取决于三点：宿主、操作系统，以及你对“电平调节”的期待。**",
        "items": [
          "它不是压缩器：sonible 称不改变信号动态，这与压缩器或传统电平跟随器不同。",
          "需要 DAW 宿主；未列出 Linux 版或独立版。",
          "AI 细节：页面称为 AI、识别内容的处理，但未说明模型和运行位置。",
          "查阅页面时显示的 €25 是促销价，标价为 €39。",
          "替代方案：[pure:unmask](/zh/power-local-llm/sonible-pure-unmask-review) 解决的是另一问题，给第二条轨道让位。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "pure:level 是什么？",
        "content": [
          "**pure:level 是电平跟随插件：当歌手或说话人忽大忽小时，省去手画音量自动化。** sonible 把稳定信号和放到目标电平分成两步。",
          "由于固定增益在稳定之后施加，在混音中调高调低轨道不会改变电平处理的表现。多个实例可成组并在一个窗口控制，每条轨道保留自己的动态。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**pure:level 在 sonible 商店销售，30 天试用链接通过邮件发送；它是插件，需要 DAW 等宿主软件。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "产品页面",
            "说明": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**按内容调节。** sonible 称其处理智能且由 AI 驱动。",
          "**单旋钮。** 主要操作只有一个控件。",
          "**分组模式。** 多个实例共享目标，一个窗口管理。",
          "**采样率。** 44.1 到 192 kHz。",
          "**硬件。** Intel Core i5 或 Apple 芯片。"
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
            "应用": "[pure:unmask](/zh/power-local-llm/sonible-pure-unmask-review)",
            "平台": "Mac、Windows",
            "价格 / 许可": "标价 €39，闭源",
            "主要区别": "为第二条轨道腾出频谱空间"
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
        "note": "价格、许可与平台请以各应用自己的页面为准；我们没有将它们与 pure:level 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "有过哪些版本？",
            "a": "更新记录列出 2026年3月18日的 1.0.0 和 1.0.1、4月21日的 1.0.2、10月20日的 1.1.0。"
          },
          {
            "q": "pure:level 不用 DAW 能运行吗？",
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
        "content": "pure:level 适合花大量时间为人声或对白画音量自动化、想换成一个控件的人。它收费、闭源，只支持 Mac 和 Windows 宿主，sonible 未说明其 AI。实际素材的效果本文未测试，请用自己的轨道试用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[sonible 产品页面](https://www.sonible.com/purelevel/)：功能、系统要求、价格与更新记录（2026年12月25日查阅）。",
          "[法律声明](https://www.sonible.com/impressum/)和[隐私政策](https://www.sonible.com/privacy-policy/)。",
          "[试用页面](https://www.sonible.com/trials/)和[政策页面](https://www.sonible.com/legal-declarations/)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[pure:unmask 评测](/zh/power-local-llm/sonible-pure-unmask-review): 两条冲突轨道的频谱去掩蔽。",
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
    "title": "مراجعة pure:level: ضبط مستوى الصوت دون ضغط للإشارة",
    "seoTitle": "مراجعة pure:level: ضبط مستوى الصوت دون ضغط للإشارة",
    "intro": "pure:level إضافة من sonible تضبط المستوى بالذكاء الاصطناعي للغناء والحوار والآلات. وتحافظ على ثبات مستوى المسار داخل برنامج DAW بمقبض رئيسي واحد.",
    "metaDescription": "مراجعة pure:level: إضافة sonible لضبط المستوى على Mac وWindows. الفرق عن الضغط، والسعر المعلن €39، وما لا توضحه صفحة الشركة.",
    "twitterDescription": "مراجعة pure:level: إضافة sonible لضبط المستوى على Mac وWindows. الفرق عن الضغط، والسعر المعلن €39، وما لا توضحه صفحة الشركة.",
    "audience": "المنتجون وصناع البودكاست والفيديو الذين يمزجون في برنامج DAW ويريدون معرفة وظيفة pure:level ومتطلباته وسعره.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة pure:level",
    "targetKeywords": [
      "مراجعة pure:level",
      "sonible pure:level",
      "إضافة ضبط المستوى",
      "ضبط مستوى الغناء VST",
      "توازن صوت الحوار"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**يسوّي pure:level مستوى المسار ثم يضعه في المزيج، وتقول sonible إنه يفعل ذلك دون ضغط.** **إذا أردت تشكيل القوة والنبرة بضاغط فهذه أداة مختلفة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يفعل pure:level بالصوت فعلاً؟",
        "answer": "بحسب الأسئلة الشائعة لدى sonible، يثبت الإشارة أولاً حول متوسط مستواها الطبيعي ثم يضيف إزاحة كسب ثابتة حتى الهدف.",
        "bullets": [
          "سير عمل بمقبض واحد بحسب sonible.",
          "تتيح المجموعات أن تتشارك عدة مسارات هدفاً واحداً.",
          "VST وVST3 وAU وAAX على Mac، دون AU على Windows."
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
        "label": "قبل تثبيت pure:level",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو pure:level؟",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:level إضافة مدفوعة لضبط المستوى من شركة sonible النمساوية بمعالجة ذكاء اصطناعي تراعي المحتوى."
          },
          {
            "type": "plain-terms",
            "text": "تضعها على مسار غناء أو حوار وتدير مقبضاً واحداً، فيبقى الصوت ثابتاً وتقل الحاجة إلى رسم الأتمتة."
          }
        ],
        "items": [
          "الصيانة: يؤرخ سجل sonible الإصدار 1.1.0 في 20 أكتوبر 2026، فلا حاجة إلى تحذير.",
          "الاستخدام: الغناء والحوار والآلات، منفردة أو ضمن مجموعات مترابطة.",
          "أحدث تغيير: تفعيل iLok على مواقع الجهاز والشبكة.",
          "الشركة: sonible GmbH في غراتس بالنمسا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على صفحات المطوّر المنشورة، وقد قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت pure:level أو اختباره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت pure:level",
        "content": "**ثلاثة أمور تحدد ملاءمته: البرنامج المضيف ونظام التشغيل وما تنتظره من «ضبط المستوى».**",
        "items": [
          "ليس ضاغطاً: تقول sonible إنه لا يغير ديناميكية الإشارة، خلافاً للضاغط أو الأدوات التقليدية.",
          "تحتاج إلى برنامج DAW، ولا يُذكر Linux ولا إصدار مستقل.",
          "تفاصيل الذكاء الاصطناعي: تصفه الصفحة بذلك دون ذكر النموذج أو مكان تشغيله.",
          "مبلغ €25 الظاهر وقت القراءة سعر عرض، والسعر المعلن €39.",
          "بديل: [pure:unmask](/ar/power-local-llm/sonible-pure-unmask-review) يحل مشكلة أخرى هي إفساح مكان لمسار ثانٍ."
        ],
        "note": "كل ما سبق مأخوذ من الصفحات المذكورة في قسم المصادر."
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "ما هو pure:level؟",
        "content": [
          "**pure:level أداة لضبط المستوى توفر عليك رسم أتمتة الصوت حين يعلو المغني أو المتحدث وينخفض.** وتفصل sonible بين تثبيت الإشارة ووضعها عند مستوى مستهدف.",
          "ولأن الإزاحة تُطبَّق بعد التثبيت يمكنك رفع المسار أو خفضه في المزيج دون تغيير سلوك الضبط. ويمكن جمع النسخ والتحكم بها من نافذة واحدة مع احتفاظ كل مسار بديناميكيته."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "كيف تحصل عليه",
        "content": [
          "**يُباع pure:level في متجر sonible ويمكن تجربته 30 يوماً عبر رابط يصل بالبريد؛ وهو إضافة، فيلزمك برنامج DAW أو مضيف آخر.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "صفحة المنتج",
            "التفاصيل": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**ضبط يراعي المحتوى.** تصفه sonible بأنه ذكي ومدعوم بالذكاء الاصطناعي.",
          "**مقبض واحد.** سير العمل الأساسي بعنصر تحكم واحد.",
          "**وضع المجموعة.** عدة نسخ تتشارك هدفاً من نافذة واحدة.",
          "**معدلات العينة.** من 44.1 إلى 192 kHz.",
          "**العتاد.** Intel Core i5 أو Apple Silicon."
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
            "التطبيق": "[pure:unmask](/ar/power-local-llm/sonible-pure-unmask-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "€39 السعر المعلن، مغلق المصدر",
            "الفرق الأساسي": "يفسح حيزاً طيفياً لمسار ثانٍ"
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
        "note": "قارن السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل pure:level."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما الإصدارات السابقة؟",
            "a": "يذكر السجل 1.0.0 و1.0.1 في 18 مارس 2026، و1.0.2 في 21 أبريل، و1.1.0 في 20 أكتوبر 2026."
          },
          {
            "q": "هل يعمل pure:level دون DAW؟",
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
        "content": "يناسب pure:level من يقضي وقتاً طويلاً في رسم أتمتة الصوت ويريد عنصر تحكم واحداً. وهو مدفوع ومغلق المصدر ومقتصر على مضيفات Mac وWindows، ولا توثق sonible ذكاءه الاصطناعي. لم يُختبر صوته على مواد حقيقية هنا، فجرّبه على مساراتك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج sonible](https://www.sonible.com/purelevel/): الميزات والمتطلبات والسعر وسجل الإصدارات، قُرئت في 25 ديسمبر 2026.",
          "[البيان القانوني](https://www.sonible.com/impressum/) و[سياسة الخصوصية](https://www.sonible.com/privacy-policy/).",
          "[صفحة التجربة](https://www.sonible.com/trials/) و[صفحة السياسات](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[pure:unmask مراجعة](/ar/power-local-llm/sonible-pure-unmask-review): إزالة الحجب الطيفي بين مسارين.",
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
    "title": "pure:level 리뷰: 압축 없는 레벨 조절 플러그인",
    "seoTitle": "pure:level 리뷰: 압축 없는 레벨 조절 플러그인",
    "intro": "pure:level은 보컬, 대사, 악기를 위한 sonible의 AI 레벨 조절 플러그인입니다. DAW 안에서 메인 노브 하나로 트랙 레벨을 고르게 유지합니다.",
    "metaDescription": "pure:level 리뷰: sonible의 AI 레벨 라이더 플러그인입니다. Mac·Windows DAW용이며 압축과의 차이, 정가 €39, 공개되지 않은 점을 정리했습니다.",
    "twitterDescription": "pure:level 리뷰: sonible의 AI 레벨 라이더 플러그인입니다. Mac·Windows DAW용이며 압축과의 차이, 정가 €39, 공개되지 않은 점을 정리했습니다.",
    "audience": "DAW에서 믹싱하는 음악가, 팟캐스터, 영상 제작자로 pure:level의 기능, 요구 사항, 가격을 알고 싶은 분입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "pure:level 리뷰",
    "targetKeywords": [
      "pure:level 리뷰",
      "sonible pure:level",
      "sonible 레벨 라이더",
      "보컬 레벨 플러그인",
      "대사 레벨 조절"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Core i5"
    ],
    "leadAnswerBlock": "**pure:level은 트랙 레벨을 고르게 한 뒤 믹스에 배치하며, sonible은 압축을 쓰지 않는다고 합니다.** **컴프레서로 타격감과 음색을 만들려면 다른 도구가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "pure:level은 소리에 무엇을 합니까?",
        "answer": "sonible의 FAQ에 따르면 먼저 신호를 자연스러운 평균 레벨 주변에서 안정시키고, 목표값까지 고정 게인을 더합니다.",
        "bullets": [
          "노브 하나로 작업합니다(sonible 설명).",
          "그룹으로 여러 트랙이 목표 레벨을 공유합니다.",
          "Mac은 VST, VST3, AU, AAX, Windows는 AU 제외입니다."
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
        "label": "pure:level 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "pure:level란 무엇입니까?",
        "anchor": "what-is-sonible-pure-level"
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
            "text": "pure:level은 오스트리아 sonible이 판매하는 유료 레벨 플러그인으로, 내용을 판단하는 AI 처리를 씁니다."
          },
          {
            "type": "plain-terms",
            "text": "보컬이나 대사 트랙에 걸고 노브를 돌리면 음량이 안정되어 볼륨 오토메이션을 덜 그리게 됩니다."
          }
        ],
        "items": [
          "유지 관리: sonible 변경 내역상 1.1.0은 2026년 10월 20일이므로 방치 경고 대상이 아닙니다.",
          "용도: 보컬, 대사, 악기 트랙을 단독 또는 연동 그룹으로.",
          "최신 변경: 기기와 네트워크 위치의 iLok 인증 지원.",
          "제조사: 오스트리아 그라츠의 sonible GmbH."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 개발사가 공개한 페이지(2026년 12월 25일 확인)를 바탕으로 작성했습니다. PromptQuorum은 pure:level을(를) 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "pure:level 설치 전 확인 사항",
        "content": "**맞는지는 호스트, 운영체제, “레벨 조절”에 대한 기대 세 가지로 갈립니다.**",
        "items": [
          "컴프레서가 아닙니다. sonible은 컴프레서나 기존 라이더와 달리 다이내믹을 바꾸지 않는다고 합니다.",
          "DAW가 필요하며 Linux와 단독 실행 버전은 표시되어 있지 않습니다. 한국어 안내는 제품 페이지에서 확인하지 못했습니다.",
          "AI 세부: 페이지는 AI와 내용 판단 처리를 말하지만 모델이나 실행 위치는 밝히지 않습니다.",
          "확인 당시 표시된 €25는 할인가이며 정가는 €39입니다.",
          "대안: [pure:unmask](/ko/power-local-llm/sonible-pure-unmask-review)는 다른 문제, 두 번째 트랙의 자리를 만드는 데 씁니다."
        ],
        "note": "위의 모든 내용은 출처에 적은 페이지에 근거합니다."
      },
      "overview": {
        "id": "what-is-sonible-pure-level",
        "title": "pure:level란 무엇입니까?",
        "content": [
          "**pure:level은 레벨 라이더로, 목소리가 커지고 작아질 때 볼륨 오토메이션을 덜어 줍니다.** sonible은 신호 안정화와 목표 레벨 배치를 나눕니다.",
          "게인 오프셋은 안정화 후에 적용되므로 믹스에서 트랙을 올리고 내려도 레벨 처리 방식은 바뀌지 않습니다. 여러 인스턴스를 묶어 한 창에서 조작하며 각 트랙의 다이내믹은 유지됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "구하는 방법",
        "content": [
          "**pure:level은(는) sonible 스토어에서 판매되며 30일 체험판 링크는 이메일로 받습니다. 플러그인이므로 DAW 등 호스트가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "제품 페이지",
            "내용": "[sonible.com](https://www.sonible.com/purelevel/)"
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
          "**내용 기반 조절.** sonible은 지능형 AI 처리라고 설명합니다.",
          "**노브 하나.** 기본 작업은 조작 하나입니다.",
          "**그룹 모드.** 여러 인스턴스가 목표를 공유하고 한 창에서 관리합니다.",
          "**샘플레이트.** 44.1~192 kHz.",
          "**하드웨어.** Intel Core i5 또는 Apple Silicon."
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
            "앱": "[pure:unmask](/ko/power-local-llm/sonible-pure-unmask-review)",
            "지원 환경": "Mac, Windows",
            "가격 / 라이선스": "정가 €39, 비공개 소스",
            "주요 차이": "두 번째 트랙의 대역 확보"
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
        "note": "가격, 라이선스, 지원 환경은 각 앱의 페이지에서 확인하십시오. 어느 것도 pure:level과(와) 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "이전 버전은 무엇입니까?",
            "a": "변경 내역에는 2026년 3월 18일 1.0.0과 1.0.1, 4월 21일 1.0.2, 10월 20일 1.1.0이 있습니다."
          },
          {
            "q": "pure:level은(는) DAW 없이 작동합니까?",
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
        "content": "pure:level은 목소리 볼륨 오토메이션에 시간을 많이 쓰고 조작 하나로 바꾸고 싶은 사람에게 맞습니다. 유료 비공개 소스이며 Mac·Windows 호스트 전용이고 sonible은 AI를 문서화하지 않습니다. 실제 소재의 소리는 여기서 테스트하지 않았으니 체험판을 자신의 트랙에 써 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[sonible 제품 페이지](https://www.sonible.com/purelevel/): 기능, 요구 사항, 가격, 변경 내역(2026년 12월 25일 확인).",
          "[법적 고지](https://www.sonible.com/impressum/)와 [개인정보처리방침](https://www.sonible.com/privacy-policy/).",
          "[체험판 페이지](https://www.sonible.com/trials/)와 [정책 페이지](https://www.sonible.com/legal-declarations/)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[pure:unmask 리뷰](/ko/power-local-llm/sonible-pure-unmask-review): 경쟁하는 두 트랙의 스펙트럼 언마스킹.",
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review): 내 컴퓨터에서 무료 음원 분리.",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac 음성 스튜디오.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  },
}
