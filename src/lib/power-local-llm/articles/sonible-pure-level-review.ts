// pure:level (sonible) Review: AI level rider plug-in
// Slug: sonible-pure-level-review. Companion to: sonible-pure-unmask-review, ultimate-vocal-remover-review, audiosmith-review
// Sources (read 2026-12-25, no hands-on testing): sonible.com/purelevel and /products/purelevel/, /impressum/, /privacy-policy/, /legal-declarations/, /trials/.
// Prices are the vendor shop EUR prices (39 list, 25 sale). The help centre refused our request (403) and the manual PDF was not read. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://www.sonible.com/purelevel/",
    nugget: {
      angle: "steady vocals with natural dynamics",
      fact: "sonible’s FAQ says pure:level stabilizes the signal around its natural average level and then applies a static gain offset, without applying compression or changing the signal’s dynamics; grouped instances share a target while each track is stabilized individually.",
      sourceUrl: "https://www.sonible.com/products/purelevel/",
      readDate: "2027-01-01"
    },
    title: "sonible pure:level Review: Steady Vocals, Natural Dynamics",
    seoTitle: "sonible pure:level Review: Steady Vocals, Natural Dynamics",
    intro: "pure:level is sonible’s AI-powered leveler plug-in for vocals, dialogue and instruments. Its standout: per sonible, it steadies a track’s level without compressing it, with one main knob and groups for layered tracks.",
    metaDescription: "sonible pure:level review: one-knob level rider for vocals and dialogue, without compression per sonible. Setup, formats, requirements, trial and price.",
    twitterDescription: "sonible pure:level review: steady vocals and dialogue with one knob. Setup, formats, requirements, trial and price.",
    audience: "Music producers, podcasters and video creators who mix in a DAW and want to know what pure:level does, needs and costs.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level review",
    targetKeywords: [
      "pure:level review",
      "sonible pure:level",
      "sonible level rider plugin",
      "vocal leveler vst",
      "dialogue leveling plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**pure:level keeps vocals and dialogue at a steady level with one main knob and, [per sonible](https://www.sonible.com/products/purelevel/), without compressing them, so the performance keeps its dynamics.** Grouped instances can share a target level, which suits stacked backing vocals and layered instruments.",
    quickAnswerTop: {
      en: {
        question: "Is pure:level worth trying?",
        answer: "It is worth trying if you draw a lot of volume automation on vocals or dialogue: sonible offers a 30-day trial, so you can judge it on your own tracks.",
        bullets: [
          "One-knob workflow, per sonible.",
          "Groups let several tracks share a target level.",
          "€39 list price; VST3 and AAX on Mac and Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install pure:level",
        anchor: "before-you-install"
      },
      {
        label: "What Is pure:level?",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "Getting Started and Downloads",
        anchor: "get-it"
      },
      {
        label: "How to Set Up pure:level",
        anchor: "setup"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:level is a paid leveling plug-in from the Austrian company sonible that rides levels with AI-based, content-aware processing."
          },
          {
            type: "plain-terms",
            text: "You put it on a vocal or dialogue track and turn one knob; the plug-in keeps the loudness steady so you draw less volume automation."
          }
        ],
        items: [
          "Standout: level stabilization and mix placement are separate steps, without compression, per sonible.",
          "Use: vocals, dialogue and instrument tracks, alone or as linked groups.",
          "Version 1.1.0 is dated 20 October 2026 and added iLok activation on machine and network locations.",
          "Maker: sonible GmbH, Graz, Austria."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested pure:level. This review rests on sonible’s published pages, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install pure:level",
        content: "**Check your host, your operating system and what you expect from “leveling”.**",
        items: [
          "Not a compressor: sonible says it leaves the signal’s dynamics alone.",
          "You need a DAW host; Linux and standalone versions are not listed.",
          "AI details: the page calls it AI-powered and content-aware without saying which model or where it runs.",
          "The €25 shown on 1 January 2027 is a sale price; the list price is €39.",
          "Need room for one track against another instead? That is the job of [pure:unmask](/power-local-llm/sonible-pure-unmask-review)."
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "What Is pure:level?",
        content: [
          "**pure:level is a level rider: it saves you from drawing volume automation when a singer or speaker gets louder and quieter.** sonible separates two jobs, steadying the signal and placing it at a target level.",
          "Because the offset is applied after stabilizing, you can move a track up or down in the mix without changing how the leveling behaves. Instances can be grouped and controlled from one window while each track keeps its own dynamics."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Getting Started and Downloads",
        content: [
          "**pure:level is sold in the sonible shop and as a 30-day trial sent by email; it is a plug-in, so you need a DAW or other host.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Product page",
            Details: "[sonible.com](https://www.sonible.com/purelevel/)"
          },
          {
            Option: "Mac",
            Details: "VST, VST3, AU, AAX; macOS 10.14+, Apple Silicon native"
          },
          {
            Option: "Windows",
            Details: "VST, VST3, AAX; Windows 10 64-bit"
          },
          {
            Option: "Price",
            Details: "€39 list, €25 sale (1 Jan 2027); 30-day trial"
          },
          {
            Option: "Licence",
            Details: "Machine-based or iLok authorization"
          },
          {
            Option: "Trial",
            Details: "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            Option: "Privacy policy",
            Details: "[Privacy policy](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "The same page sells a pure:bundle of eight plug-ins at €129, down from €179. Sale prices change, so check the shop before buying."
      },
      setup: {
        id: "setup",
        title: "How to Set Up pure:level",
        content: [
          "**Start with the free trial from sonible’s [trial page](https://www.sonible.com/trials/).**"
        ],
        numberedItems: [
          "Register with your email address on the trial page, or log in to a sonible account.",
          "Download pure:level from the link sonible sends you and run the installer.",
          "Authorize it: machine-based or with iLok.",
          "Insert it on a vocal or dialogue track in your DAW.",
          "Use the main knob to steady the level, then set the target level to place the track in the mix.",
          "For stacked tracks, put the instances in a group and control them from one window."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware and System Requirements",
        items: [
          "**Mac:** macOS 10.14 or later; Apple Silicon is supported natively.",
          "**Windows:** Windows 10, 64-bit.",
          "**Processor:** Intel Core i5 or Apple Silicon.",
          "**Formats:** VST, VST3, AU and AAX on Mac; VST, VST3 and AAX on Windows.",
          "**Sample rates:** 44.1 to 192 kHz."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**This is what sonible describes.**"
        ],
        items: [
          "**Content-aware leveling.** sonible calls the processing intelligent and AI-powered.",
          "**Single knob.** The main workflow uses one control.",
          "**Group mode.** Several instances share a target, handled from one window."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Singer who moves around the microphone:** let pure:level even out the take instead of drawing automation.",
          "**Podcast or video dialogue:** keep a speaker at a consistent level, then move the target to balance against music.",
          "**Stacked backing vocals:** group the instances so the stack moves as one while each track keeps its own dynamics."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These follow from sonible’s product page.**"
        ],
        items: [
          "Expecting it to compress: sonible says it does not; use a compressor if you want to shape tone or punch.",
          "Looking for an AU version on Windows: AU is listed for Mac only.",
          "Expecting it to run on its own: it is a plug-in and needs a host.",
          "Budgeting the sale price: €39 is the list price."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**pure:level processes audio inside your DAW. sonible’s product page names no cloud service and does not say whether activation or daily use needs an internet connection.** The page does not describe the AI model or where it runs.",
          "sonible GmbH is in Graz, Austria, and, according to its [legal page](https://www.sonible.com/legal-declarations/), belongs to the Audiotonix group. Its [privacy policy](https://www.sonible.com/privacy-policy/) covers IP address and metadata when you download and use software, and says product registration data may be kept longer."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[pure:unmask](/power-local-llm/sonible-pure-unmask-review)",
            Platforms: "Mac, Windows",
            "Price / license": "€39 list, proprietary",
            "Key difference": "Makes spectral room for a second track"
          },
          {
            App: "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            Platforms: "Windows, Mac, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Separate app that splits songs into stems"
          },
          {
            App: "[AudioSmith](/power-local-llm/audiosmith-review)",
            Platforms: "Mac (Apple Silicon)",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Voice studio with cloning and dubbing"
          }
        ],
        note: "These solve neighbouring jobs. For leveling itself, sonible compares pure:level with a classical level rider, where changing the target also changes the riding, and with the Input Riding in its smart:comp 3, which adjusts level before compression."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "How is pure:level different from Input Riding in smart:comp 3?",
            a: "Per sonible, Input Riding adjusts level before compression so the compressor reacts better. pure:level stabilizes the signal and places it at a target level without compressing it."
          },
          {
            q: "How much does pure:level cost?",
            a: "The list price is €39. On 1 January 2027 the sonible shop showed a sale price of €25, and a free 30-day trial is available."
          },
          {
            q: "Which versions have there been?",
            a: "sonible’s changelog lists 1.0.0 and 1.0.1 on 18 March 2026, 1.0.2 on 21 April and 1.1.0 on 20 October 2026."
          },
          {
            q: "Does pure:level work without a DAW?",
            a: "No. It is offered as VST, VST3, AU and AAX plug-ins, so it needs a host; no standalone version is listed."
          },
          {
            q: "Can I try it first?",
            a: "Yes. sonible offers a free 30-day trial; you register an email address and receive the download link."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Yes, try pure:level if you spend time drawing volume automation for voices or dialogue and want one control instead, while keeping the performance’s dynamics. Use the 30-day trial on your own material. It is paid, closed source and made for Mac and Windows hosts; choose a compressor if you want to change the sound itself."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[sonible product page](https://www.sonible.com/products/purelevel/): features, FAQ, requirements, price and changelog, read 1 January 2027.",
          "[Impressum](https://www.sonible.com/impressum/) and [privacy policy](https://www.sonible.com/privacy-policy/).",
          "[Trial page](https://www.sonible.com/trials/) and [legal declarations](https://www.sonible.com/legal-declarations/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[pure:unmask Review](/power-local-llm/sonible-pure-unmask-review): spectral unmasking for two competing tracks.",
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review): free stem separation on your computer.",
          "[AudioSmith Review](/power-local-llm/audiosmith-review): a Mac voice studio.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "sonible pure:level Review: Steady Vocals, Natural Dynamics",
      description: "sonible pure:level review: one-knob level rider for vocals and dialogue, without compression per sonible. Setup, formats, requirements, trial and price.",
      url: "https://www.promptquorum.com/power-local-llm/sonible-pure-level-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      about: [
        {
          "@type": "Thing",
          name: "pure:level"
        },
        {
          "@type": "Thing",
          name: "Audio leveling plug-in"
        },
        {
          "@type": "Thing",
          name: "sonible"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sonible-pure-level-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "pure:level Review",
          item: "https://www.promptquorum.com/power-local-llm/sonible-pure-level-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible pure:level Review: Stabile Stimmen, volle Dynamik",
    seoTitle: "sonible pure:level Review: Stabile Stimmen, volle Dynamik",
    intro: "pure:level ist ein KI-gestütztes Leveler-Plug-in von sonible für Gesang, Sprache und Instrumente. Seine Stärke: Laut sonible hält es den Pegel ohne Kompression stabil, mit einem Hauptregler und Gruppen für geschichtete Spuren.",
    metaDescription: "sonible pure:level im Review: Level-Rider mit einem Regler, laut sonible ohne Kompression. Einrichtung, Formate, Anforderungen, Testversion und Preis.",
    twitterDescription: "sonible pure:level im Review: Gesang und Sprache mit einem Regler stabil halten. Einrichtung, Formate, Anforderungen, Testversion und Preis.",
    audience: "Produzenten, Podcaster und Videomacher, die in einer DAW mischen und wissen wollen, was pure:level tut, braucht und kostet.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level review",
    targetKeywords: [
      "pure:level review",
      "sonible pure:level",
      "sonible level rider plugin",
      "gesang pegel plugin",
      "sprache leveln plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**pure:level hält Gesang und Sprache mit einem Hauptregler auf stabilem Pegel, [laut sonible](https://www.sonible.com/products/purelevel/) ohne Kompression, sodass die Dynamik der Darbietung erhalten bleibt.** Gruppierte Instanzen können sich einen Zielpegel teilen, passend für Backing-Vocals und geschichtete Instrumente.",
    quickAnswerTop: {
      de: {
        question: "Lohnt sich pure:level?",
        answer: "Ein Versuch lohnt sich, wenn Sie bei Gesang oder Sprache viel Lautstärke-Automation zeichnen: sonible bietet 30 Tage zum Ausprobieren mit Ihren eigenen Spuren.",
        bullets: [
          "Laut sonible Bedienung mit einem Regler.",
          "In Gruppen teilen sich mehrere Spuren einen Zielpegel.",
          "Listenpreis 39 €; VST3 und AAX auf Mac und Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von pure:level",
        anchor: "before-you-install"
      },
      {
        label: "Was ist pure:level?",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "Erste Schritte und Downloads",
        anchor: "get-it"
      },
      {
        label: "pure:level einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware- und Systemanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:level ist ein kostenpflichtiges Leveling-Plug-in des österreichischen Herstellers sonible mit KI-basierter, inhaltsabhängiger Verarbeitung."
          },
          {
            type: "plain-terms",
            text: "Sie legen es auf eine Gesangs- oder Sprachspur und drehen einen Regler; das Plug-in hält die Lautstärke gleichmäßig, sodass Sie weniger Automation zeichnen."
          }
        ],
        items: [
          "Stärke: Pegelstabilisierung und Platzierung im Mix sind getrennte Schritte, laut sonible ohne Kompression.",
          "Einsatz: Gesangs-, Sprach- und Instrumentenspuren, einzeln oder als Gruppe.",
          "Version 1.1.0 ist auf den 20. Oktober 2026 datiert und bringt iLok-Aktivierung auf Rechner- und Netzwerkstandorten.",
          "Hersteller: sonible GmbH, Graz, Österreich."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat pure:level nicht selbst getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten von sonible, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von pure:level",
        content: "**Prüfen Sie Host, Betriebssystem und Ihre Erwartung an „Leveling“.**",
        items: [
          "Kein Kompressor: Laut sonible bleibt die Dynamik des Signals unverändert.",
          "Sie brauchen eine DAW als Host; Linux- und Standalone-Versionen sind nicht aufgeführt.",
          "KI-Details: Die Seite nennt es KI-gestützt und inhaltsabhängig, ohne Modell oder Ausführungsort zu nennen.",
          "Die am 1. Januar 2027 angezeigten 25 € sind ein Aktionspreis; der Listenpreis ist 39 €.",
          "Soll stattdessen Platz zwischen zwei Spuren entstehen? Das ist die Aufgabe von [pure:unmask](/de/power-local-llm/sonible-pure-unmask-review)."
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "Was ist pure:level?",
        content: [
          "**pure:level ist ein Level-Rider: Er erspart Ihnen Lautstärke-Automation, wenn eine Stimme lauter und leiser wird.** sonible trennt zwei Aufgaben, das Signal zu beruhigen und auf einen Zielpegel zu setzen.",
          "Weil der Offset nach der Stabilisierung wirkt, können Sie eine Spur im Mix lauter oder leiser stellen, ohne das Verhalten des Levelings zu ändern. Instanzen lassen sich gruppieren und aus einem Fenster steuern, jede Spur behält ihre Dynamik."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Erste Schritte und Downloads",
        content: [
          "**pure:level wird im Shop von sonible verkauft und als 30-Tage-Testversion per E-Mail verschickt; als Plug-in braucht es eine DAW oder einen anderen Host.**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "Produktseite",
            Angaben: "[sonible.com](https://www.sonible.com/purelevel/)"
          },
          {
            Option: "Mac",
            Angaben: "VST, VST3, AU, AAX; ab macOS 10.14, Apple Silicon nativ"
          },
          {
            Option: "Windows",
            Angaben: "VST, VST3, AAX; Windows 10 64 Bit"
          },
          {
            Option: "Preis",
            Angaben: "Liste 39 €, Aktion 25 € (1.1.2027); 30 Tage Test"
          },
          {
            Option: "Lizenz",
            Angaben: "Rechnergebundene Autorisierung oder iLok"
          },
          {
            Option: "Test",
            Angaben: "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            Option: "Datenschutz",
            Angaben: "[Datenschutzerklärung](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "Dieselbe Seite bietet ein pure:bundle mit acht Plug-ins für 129 € statt 179 €. Aktionspreise ändern sich, prüfen Sie den Shop vor dem Kauf."
      },
      setup: {
        id: "setup",
        title: "pure:level einrichten",
        content: [
          "**Beginnen Sie mit der kostenlosen Testversion von der [Trial-Seite](https://www.sonible.com/trials/) von sonible.**"
        ],
        numberedItems: [
          "Auf der Trial-Seite mit E-Mail-Adresse registrieren oder im sonible-Konto anmelden.",
          "pure:level über den zugesandten Link laden und den Installer ausführen.",
          "Autorisieren: rechnerbasiert oder per iLok.",
          "In der DAW auf eine Gesangs- oder Sprachspur legen.",
          "Mit dem Hauptregler den Pegel stabilisieren, dann über den Zielpegel die Spur im Mix platzieren.",
          "Bei geschichteten Spuren die Instanzen gruppieren und aus einem Fenster steuern."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware- und Systemanforderungen",
        items: [
          "**Mac:** macOS 10.14 oder neuer; Apple Silicon wird nativ unterstützt.",
          "**Windows:** Windows 10, 64 Bit.",
          "**Prozessor:** Intel Core i5 oder Apple Silicon.",
          "**Formate:** VST, VST3, AU und AAX auf dem Mac; VST, VST3 und AAX unter Windows.",
          "**Abtastraten:** 44,1 bis 192 kHz."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Das beschreibt sonible.**"
        ],
        items: [
          "**Inhaltsabhängiges Leveling.** sonible nennt die Verarbeitung intelligent und KI-gestützt.",
          "**Ein Regler.** Der Hauptarbeitsablauf nutzt ein Bedienelement.",
          "**Gruppenmodus.** Mehrere Instanzen teilen ein Ziel, gesteuert aus einem Fenster."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Sängerin oder Sänger mit wechselndem Mikrofonabstand:** den Take mit pure:level ausgleichen statt Automation zu zeichnen.",
          "**Podcast- oder Videosprache:** eine Stimme gleichmäßig halten und dann den Zielpegel gegen die Musik abstimmen.",
          "**Geschichtete Backing-Vocals:** die Instanzen gruppieren, sodass sich der Stapel gemeinsam bewegt und jede Spur ihre Dynamik behält."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Diese Punkte folgen aus der Produktseite von sonible.**"
        ],
        items: [
          "Kompression erwarten: Laut sonible komprimiert es nicht; für Klang oder Punch nehmen Sie einen Kompressor.",
          "Eine AU-Version unter Windows suchen: AU ist nur für den Mac aufgeführt.",
          "Einen eigenständigen Betrieb erwarten: Es ist ein Plug-in und braucht einen Host.",
          "Mit dem Aktionspreis planen: Der Listenpreis ist 39 €."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**pure:level verarbeitet Audio in Ihrer DAW. Die Produktseite von sonible nennt keinen Cloud-Dienst und sagt nicht, ob Aktivierung oder Alltagsnutzung eine Internetverbindung brauchen.** Das KI-Modell und sein Ausführungsort werden dort nicht beschrieben.",
          "Die sonible GmbH sitzt in Graz, Österreich, und gehört laut ihrer [Richtlinienseite](https://www.sonible.com/legal-declarations/) zur Audiotonix-Gruppe. Die [Datenschutzerklärung](https://www.sonible.com/privacy-policy/) nennt IP-Adresse und Metadaten beim Herunterladen und Nutzen von Software und sagt, dass Registrierungsdaten länger gespeichert werden können."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[pure:unmask](/de/power-local-llm/sonible-pure-unmask-review)",
            Plattformen: "Mac, Windows",
            "Preis / Lizenz": "Liste 39 €, proprietär",
            "Wichtigster Unterschied": "Schafft spektralen Platz für eine zweite Spur"
          },
          {
            App: "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            Plattformen: "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Eigene App, die Songs in Stems zerlegt"
          },
          {
            App: "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            Plattformen: "Mac (Apple Silicon)",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Sprachstudio mit Klonen und Synchronisation"
          }
        ],
        note: "Diese Werkzeuge lösen benachbarte Aufgaben. Beim Leveln selbst vergleicht sonible pure:level mit einem klassischen Level-Rider, bei dem ein anderer Zielwert auch das Regelverhalten ändert, und mit dem Input Riding in smart:comp 3, das den Pegel vor der Kompression anpasst."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Wie unterscheidet sich pure:level vom Input Riding in smart:comp 3?",
            a: "Laut sonible passt Input Riding den Pegel vor der Kompression an, damit der Kompressor besser reagiert. pure:level stabilisiert das Signal und setzt es ohne Kompression auf einen Zielpegel."
          },
          {
            q: "Was kostet pure:level?",
            a: "Der Listenpreis ist 39 €. Am 1. Januar 2027 zeigte der sonible-Shop einen Aktionspreis von 25 €; eine kostenlose Testversion für 30 Tage ist verfügbar."
          },
          {
            q: "Welche Versionen gab es?",
            a: "Das Changelog nennt 1.0.0 und 1.0.1 am 18. März 2026, 1.0.2 am 21. April und 1.1.0 am 20. Oktober 2026."
          },
          {
            q: "Läuft pure:level ohne DAW?",
            a: "Nein. Es gibt VST-, VST3-, AU- und AAX-Plug-ins, also braucht es einen Host; eine Standalone-Version ist nicht gelistet."
          },
          {
            q: "Kann ich vorher testen?",
            a: "Ja. sonible bietet 30 Tage kostenlos; Sie registrieren eine E-Mail-Adresse und erhalten den Download-Link."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Ja, probieren Sie pure:level aus, wenn Sie für Stimmen oder Dialog viel Lautstärke-Automation zeichnen und stattdessen einen Regler wollen, ohne die Dynamik der Darbietung zu verlieren. Nutzen Sie die 30 Tage mit eigenem Material. Es ist kostenpflichtig, nicht quelloffen und für Mac- und Windows-Hosts gedacht; wollen Sie den Klang selbst verändern, nehmen Sie einen Kompressor."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Produktseite von sonible](https://www.sonible.com/products/purelevel/): Funktionen, FAQ, Anforderungen, Preis und Changelog, gelesen am 1. Januar 2027.",
          "[Impressum](https://www.sonible.com/impressum/) und [Datenschutzerklärung](https://www.sonible.com/privacy-policy/).",
          "[Trial-Seite](https://www.sonible.com/trials/) und [Legal Declarations](https://www.sonible.com/legal-declarations/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[pure:unmask Review](/de/power-local-llm/sonible-pure-unmask-review): spektrale Entmaskierung für zwei konkurrierende Spuren.",
          "[Ultimate Vocal Remover Review](/de/power-local-llm/ultimate-vocal-remover-review): kostenlose Stem-Trennung auf dem eigenen Rechner.",
          "[AudioSmith Review](/de/power-local-llm/audiosmith-review): ein Sprachstudio für den Mac.",
          "[Verzeichnis für lokale KI-Software](/de/directory): weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible pure:level avis : voix stables, dynamique intacte",
    seoTitle: "sonible pure:level avis : voix stables, dynamique intacte",
    intro: "pure:level est un plug-in de nivellement IA de sonible pour voix, dialogues et instruments. Son atout : selon sonible, il stabilise le niveau sans compression, avec un bouton principal et des groupes pour les pistes superposées.",
    metaDescription: "Avis sonible pure:level : nivellement à un bouton, sans compression selon sonible. Installation, formats, configuration requise, essai et prix.",
    twitterDescription: "Avis sonible pure:level : voix et dialogues stables avec un bouton. Installation, formats, configuration, essai et prix.",
    audience: "Producteurs, podcasteurs et vidéastes qui mixent dans une DAW et veulent savoir ce que fait pure:level, ce qu’il exige et ce qu’il coûte.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level avis",
    targetKeywords: [
      "pure:level avis",
      "sonible pure:level",
      "plugin level rider sonible",
      "plugin niveau voix",
      "nivellement dialogue plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**pure:level garde voix et dialogues à un niveau stable avec un bouton principal et, [selon sonible](https://www.sonible.com/products/purelevel/), sans les compresser : l’interprétation conserve sa dynamique.** Des instances groupées peuvent partager un niveau cible, pratique pour des chœurs ou des instruments superposés.",
    quickAnswerTop: {
      fr: {
        question: "pure:level vaut-il l’essai ?",
        answer: "Il vaut l’essai si vous dessinez beaucoup d’automation de volume sur des voix : sonible propose 30 jours d’essai pour juger sur vos propres pistes.",
        bullets: [
          "Un seul bouton principal, selon sonible.",
          "Les groupes partagent un niveau cible.",
          "Prix catalogue 39 € ; VST3 et AAX sur Mac et Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer pure:level",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que pure:level ?",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "Démarrage et téléchargements",
        anchor: "get-it"
      },
      {
        label: "Installer et régler pure:level",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Fonctionnalités",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:level est un plug-in payant de nivellement de l’éditeur autrichien sonible, au traitement par IA sensible au contenu."
          },
          {
            type: "plain-terms",
            text: "Vous le placez sur une piste de voix et tournez un bouton ; le plug-in garde le niveau stable et vous évite une partie de l’automation."
          }
        ],
        items: [
          "Atout : stabilisation du niveau et placement dans le mix sont deux étapes distinctes, sans compression selon sonible.",
          "Usage : pistes de voix, de dialogue et d’instruments, seules ou groupées.",
          "La version 1.1.0 est datée du 20 octobre 2026 et ajoute l’activation iLok sur machine et réseau.",
          "Éditeur : sonible GmbH, Graz, Autriche."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé pure:level en pratique. Cet avis s’appuie sur les pages publiées par sonible, consultées le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer pure:level",
        content: "**Vérifiez votre hôte, votre système et ce que vous attendez d’un « nivellement ».**",
        items: [
          "Ce n’est pas un compresseur : sonible indique que la dynamique du signal reste intacte.",
          "Il faut une DAW hôte ; ni Linux ni version autonome ne sont indiqués.",
          "Détails IA : la page parle d’IA et de traitement adapté au contenu, sans dire quel modèle ni où il tourne.",
          "Les 25 € affichés le 1er janvier 2027 sont un prix promotionnel ; le prix catalogue est de 39 €.",
          "Besoin de faire de la place à une piste face à une autre ? C’est le rôle de [pure:unmask](/fr/power-local-llm/sonible-pure-unmask-review)."
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "Qu’est-ce que pure:level ?",
        content: [
          "**pure:level est un level rider : il évite de dessiner l’automation de volume quand une voix monte et descend.** sonible sépare deux tâches : stabiliser le signal et le placer à un niveau cible.",
          "Comme le décalage s’applique après la stabilisation, vous pouvez monter ou baisser une piste dans le mix sans changer le comportement du nivellement. Les instances se groupent et se pilotent depuis une fenêtre, chaque piste gardant sa dynamique."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Démarrage et téléchargements",
        content: [
          "**pure:level se vend dans la boutique de sonible et s’essaie 30 jours via un lien envoyé par e-mail ; c’est un plug-in, il faut donc une DAW ou un autre hôte.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Page produit",
            "Détails": "[sonible.com](https://www.sonible.com/purelevel/)"
          },
          {
            Option: "Mac",
            "Détails": "VST, VST3, AU, AAX ; macOS 10.14+, natif Apple Silicon"
          },
          {
            Option: "Windows",
            "Détails": "VST, VST3, AAX ; Windows 10 64 bits"
          },
          {
            Option: "Prix",
            "Détails": "39 € catalogue, 25 € en promo (1.1.2027) ; essai 30 j"
          },
          {
            Option: "Licence",
            "Détails": "Autorisation liée à la machine ou iLok"
          },
          {
            Option: "Essai",
            "Détails": "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[Politique de confidentialité](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "La même page propose un pure:bundle de huit plug-ins à 129 € au lieu de 179 €. Les promotions changent : vérifiez la boutique avant d’acheter."
      },
      setup: {
        id: "setup",
        title: "Installer et régler pure:level",
        content: [
          "**Commencez par la version d’essai sur la [page d’essai](https://www.sonible.com/trials/) de sonible.**"
        ],
        numberedItems: [
          "Inscrivez votre adresse e-mail sur la page d’essai ou connectez-vous à un compte sonible.",
          "Téléchargez pure:level depuis le lien reçu et lancez l’installeur.",
          "Autorisez-le : par machine ou avec iLok.",
          "Insérez-le sur une piste voix ou dialogue dans votre DAW.",
          "Stabilisez le niveau avec le bouton principal, puis placez la piste avec le niveau cible.",
          "Pour des pistes superposées, groupez les instances et pilotez-les d’une seule fenêtre."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration requise",
        items: [
          "**Mac :** macOS 10.14 ou plus ; Apple Silicon pris en charge nativement.",
          "**Windows :** Windows 10, 64 bits.",
          "**Processeur :** Intel Core i5 ou Apple Silicon.",
          "**Formats :** VST, VST3, AU et AAX sur Mac ; VST, VST3 et AAX sous Windows.",
          "**Fréquences :** de 44,1 à 192 kHz."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctionnalités",
        content: [
          "**Voici ce que décrit sonible.**"
        ],
        items: [
          "**Nivellement sensible au contenu.** sonible le qualifie d’intelligent et assisté par IA.",
          "**Un bouton.** Le flux principal tient à un réglage.",
          "**Mode groupe.** Plusieurs instances partagent une cible depuis une fenêtre."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Un chanteur qui bouge devant le micro :** laissez pure:level égaliser la prise au lieu de dessiner l’automation.",
          "**Dialogue de podcast ou de vidéo :** gardez une voix régulière, puis ajustez le niveau cible face à la musique.",
          "**Chœurs superposés :** groupez les instances pour déplacer l’ensemble tout en gardant la dynamique de chaque piste."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Ces points découlent de la page produit de sonible.**"
        ],
        items: [
          "Attendre une compression : selon sonible il ne compresse pas ; pour sculpter le son ou le punch, prenez un compresseur.",
          "Chercher une version AU sous Windows : l’AU n’est listé que pour Mac.",
          "Attendre un logiciel autonome : c’est un plug-in qui exige un hôte.",
          "Compter sur le prix promotionnel : le prix catalogue est de 39 €."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**pure:level traite l’audio dans votre DAW. La page produit de sonible ne nomme aucun service cloud et n’indique pas si l’activation ou l’usage courant exigent une connexion.** Elle ne décrit ni le modèle d’IA ni l’endroit où il tourne.",
          "sonible GmbH est à Graz, en Autriche, et appartient au groupe Audiotonix d’après sa [page juridique](https://www.sonible.com/legal-declarations/). Sa [politique de confidentialité](https://www.sonible.com/privacy-policy/) cite l’adresse IP et des métadonnées lors du téléchargement et de l’usage de logiciels, et dit que les données d’enregistrement peuvent être conservées plus longtemps."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[pure:unmask](/fr/power-local-llm/sonible-pure-unmask-review)",
            Plateformes: "Mac, Windows",
            "Prix / licence": "39 € au catalogue, propriétaire",
            "Différence principale": "Libère de l’espace spectral pour une autre piste"
          },
          {
            Application: "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            Plateformes: "Windows, Mac, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Application à part qui sépare les pistes"
          },
          {
            Application: "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            Plateformes: "Mac (puce Apple)",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Studio vocal avec clonage et doublage"
          }
        ],
        note: "Ces outils répondent à des tâches voisines. Pour le nivellement, sonible compare pure:level à un level rider classique, où changer la cible modifie aussi le comportement, et à l’Input Riding de smart:comp 3, qui ajuste le niveau avant compression."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "En quoi pure:level diffère-t-il de l’Input Riding de smart:comp 3 ?",
            a: "Selon sonible, l’Input Riding ajuste le niveau avant compression pour que le compresseur réagisse mieux. pure:level stabilise le signal et le place à un niveau cible sans le compresser."
          },
          {
            q: "Combien coûte pure:level ?",
            a: "Le prix catalogue est de 39 €. Le 1er janvier 2027, la boutique sonible affichait 25 € en promotion ; un essai gratuit de 30 jours existe."
          },
          {
            q: "Quelles versions ont existé ?",
            a: "Le journal cite 1.0.0 et 1.0.1 le 18 mars 2026, 1.0.2 le 21 avril et 1.1.0 le 20 octobre 2026."
          },
          {
            q: "pure:level fonctionne-t-il sans DAW ?",
            a: "Non. Il est proposé en plug-ins VST, VST3, AU et AAX : il lui faut un hôte, et aucune version autonome n’est listée."
          },
          {
            q: "Peut-on l’essayer avant ?",
            a: "Oui. sonible propose 30 jours gratuits ; vous indiquez un e-mail et recevez le lien de téléchargement."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Oui, essayez pure:level si vous passez du temps à dessiner l’automation de volume de voix ou de dialogues et voulez un seul réglage, sans perdre la dynamique de l’interprétation. Utilisez les 30 jours sur vos propres pistes. Il est payant, propriétaire et destiné aux hôtes Mac et Windows ; si vous voulez modifier le son lui-même, choisissez un compresseur."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page produit sonible](https://www.sonible.com/products/purelevel/) : fonctions, FAQ, configuration, prix et journal des versions, consultée le 1er janvier 2027.",
          "[Mentions légales](https://www.sonible.com/impressum/) et [politique de confidentialité](https://www.sonible.com/privacy-policy/).",
          "[Page d’essai](https://www.sonible.com/trials/) et [déclarations légales](https://www.sonible.com/legal-declarations/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[pure:unmask : notre avis](/fr/power-local-llm/sonible-pure-unmask-review) : démasquage spectral entre deux pistes.",
          "[Ultimate Vocal Remover : notre avis](/fr/power-local-llm/ultimate-vocal-remover-review) : séparation de pistes gratuite sur votre ordinateur.",
          "[AudioSmith : notre avis](/fr/power-local-llm/audiosmith-review) : un studio vocal pour Mac.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) : d’autres outils."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible pure:level reseña: voces estables y naturales",
    seoTitle: "sonible pure:level reseña: voces estables y naturales",
    intro: "pure:level es un plug-in nivelador con IA de sonible para voces, diálogo e instrumentos. Su punto fuerte: según sonible, estabiliza el nivel sin compresión, con un mando principal y grupos para pistas en capas.",
    metaDescription: "Reseña de sonible pure:level: nivelador de un solo mando, sin compresión según sonible. Instalación, formatos, requisitos, prueba gratuita y precio.",
    twitterDescription: "Reseña de sonible pure:level: voces y diálogo estables con un mando. Instalación, formatos, requisitos, prueba y precio.",
    audience: "Productores, podcasters y creadores de vídeo que mezclan en una DAW y quieren saber qué hace pure:level, qué necesita y cuánto cuesta.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level opiniones",
    targetKeywords: [
      "pure:level opiniones",
      "sonible pure:level",
      "plugin level rider sonible",
      "nivelar voz plugin",
      "nivelar diálogo plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**pure:level mantiene voces y diálogo a un nivel estable con un mando principal y, [según sonible](https://www.sonible.com/products/purelevel/), sin comprimirlos, así que la interpretación conserva su dinámica.** Las instancias agrupadas pueden compartir un nivel objetivo, útil para coros e instrumentos en capas.",
    quickAnswerTop: {
      es: {
        question: "¿Merece la pena probar pure:level?",
        answer: "Merece la pena si dibujas mucha automatización de volumen en voces o diálogo: sonible ofrece 30 días de prueba para juzgarlo con tus propias pistas.",
        bullets: [
          "Manejo con un solo mando, según sonible.",
          "Los grupos comparten un nivel objetivo.",
          "Precio de lista 39 €; VST3 y AAX en Mac y Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar pure:level",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es pure:level?",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "Primeros pasos y descargas",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar y ajustar pure:level",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:level es un plug-in de pago para nivelar, de la empresa austriaca sonible, con proceso por IA sensible al contenido."
          },
          {
            type: "plain-terms",
            text: "Lo pones en una pista de voz y giras un mando; el plug-in mantiene el volumen estable y dibujas menos automatización."
          }
        ],
        items: [
          "Punto fuerte: estabilizar el nivel y colocarlo en la mezcla son pasos separados, sin compresión según sonible.",
          "Uso: pistas de voz, diálogo e instrumentos, solas o agrupadas.",
          "La versión 1.1.0 tiene fecha del 20 de octubre de 2026 y añade activación iLok en equipo y red.",
          "Fabricante: sonible GmbH, Graz, Austria."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado pure:level de forma práctica. Esta reseña se basa en las páginas publicadas por sonible, consultadas el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar pure:level",
        content: "**Comprueba tu host, tu sistema operativo y qué esperas de «nivelar».**",
        items: [
          "No es un compresor: sonible dice que no toca la dinámica de la señal.",
          "Necesitas una DAW como host; no figuran versiones para Linux ni autónomas.",
          "Detalles de IA: la página lo describe con IA y sensible al contenido, sin decir qué modelo ni dónde se ejecuta.",
          "Los 25 € mostrados el 1 de enero de 2027 son de oferta; el precio de lista es 39 €.",
          "¿Necesitas hacer sitio a una pista frente a otra? Para eso está [pure:unmask](/es/power-local-llm/sonible-pure-unmask-review)."
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "¿Qué es pure:level?",
        content: [
          "**pure:level es un level rider: te ahorra dibujar automatización de volumen cuando una voz sube y baja.** sonible separa dos tareas, estabilizar la señal y colocarla en un nivel objetivo.",
          "Como el desplazamiento se aplica tras estabilizar, puedes subir o bajar una pista en la mezcla sin cambiar el comportamiento del nivelado. Las instancias pueden agruparse y controlarse desde una ventana, y cada pista conserva su dinámica."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Primeros pasos y descargas",
        content: [
          "**pure:level se vende en la tienda de sonible y se prueba 30 días con un enlace enviado por correo; es un plug-in, así que necesitas una DAW u otro host.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Página del producto",
            Detalles: "[sonible.com](https://www.sonible.com/purelevel/)"
          },
          {
            "Opción": "Mac",
            Detalles: "VST, VST3, AU, AAX; macOS 10.14+, nativo Apple Silicon"
          },
          {
            "Opción": "Windows",
            Detalles: "VST, VST3, AAX; Windows 10 de 64 bits"
          },
          {
            "Opción": "Precio",
            Detalles: "39 € lista, 25 € oferta (1.1.2027); prueba 30 días"
          },
          {
            "Opción": "Licencia",
            Detalles: "Autorización por equipo o iLok"
          },
          {
            "Opción": "Prueba",
            Detalles: "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[Política de privacidad](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "La misma página vende un pure:bundle de ocho plug-ins por 129 € en lugar de 179 €. Las ofertas cambian, revisa la tienda antes de comprar. Los precios en tu país pueden variar según impuestos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar y ajustar pure:level",
        content: [
          "**Empieza con la versión de prueba de la [página de pruebas](https://www.sonible.com/trials/) de sonible.**"
        ],
        numberedItems: [
          "Regístrate con tu correo en la página de pruebas o entra en tu cuenta de sonible.",
          "Descarga pure:level desde el enlace que recibes y ejecuta el instalador.",
          "Autorízalo: por equipo o con iLok.",
          "Insértalo en una pista de voz o diálogo de tu DAW.",
          "Estabiliza el nivel con el mando principal y coloca la pista con el nivel objetivo.",
          "En pistas en capas, agrupa las instancias y contrólalas desde una ventana."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware y sistema",
        items: [
          "**Mac:** macOS 10.14 o posterior; Apple Silicon con soporte nativo.",
          "**Windows:** Windows 10 de 64 bits.",
          "**Procesador:** Intel Core i5 o Apple Silicon.",
          "**Formatos:** VST, VST3, AU y AAX en Mac; VST, VST3 y AAX en Windows.",
          "**Frecuencias de muestreo:** de 44,1 a 192 kHz."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Esto es lo que describe sonible.**"
        ],
        items: [
          "**Nivelado según el contenido.** sonible lo llama inteligente y con IA.",
          "**Un mando.** El flujo principal usa un solo control.",
          "**Modo de grupo.** Varias instancias comparten objetivo desde una ventana."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Cantante que se mueve ante el micrófono:** deja que pure:level iguale la toma en vez de dibujar automatización.",
          "**Diálogo de pódcast o vídeo:** mantén una voz constante y ajusta el nivel objetivo frente a la música.",
          "**Coros en capas:** agrupa las instancias para mover el conjunto sin perder la dinámica de cada pista."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**Estos puntos se desprenden de la página del producto de sonible.**"
        ],
        items: [
          "Esperar compresión: según sonible no comprime; para moldear el sonido o la pegada usa un compresor.",
          "Buscar una versión AU en Windows: AU solo figura para Mac.",
          "Esperar que funcione solo: es un plug-in y necesita un host.",
          "Contar con el precio de oferta: el de lista es 39 €."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**pure:level procesa el audio dentro de tu DAW. La página del producto de sonible no menciona ningún servicio en la nube y no dice si la activación o el uso diario requieren conexión.** Tampoco describe el modelo de IA ni dónde se ejecuta.",
          "sonible GmbH está en Graz, Austria, y según su [página legal](https://www.sonible.com/legal-declarations/) pertenece al grupo Audiotonix. Su [política de privacidad](https://www.sonible.com/privacy-policy/) menciona la IP y metadatos al descargar y usar software, y dice que los datos de registro pueden conservarse más tiempo."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[pure:unmask](/es/power-local-llm/sonible-pure-unmask-review)",
            Plataformas: "Mac, Windows",
            "Precio / licencia": "39 € de lista, propietario",
            "Diferencia principal": "Abre espacio espectral para otra pista"
          },
          {
            "Aplicación": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            Plataformas: "Windows, Mac, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "App aparte que separa canciones en pistas"
          },
          {
            "Aplicación": "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            Plataformas: "Mac (Apple Silicon)",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Estudio de voz con clonación y doblaje"
          }
        ],
        note: "Estas herramientas resuelven tareas vecinas. Para nivelar, sonible compara pure:level con un level rider clásico, donde cambiar el objetivo cambia también su comportamiento, y con el Input Riding de smart:comp 3, que ajusta el nivel antes de comprimir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿En qué se diferencia pure:level del Input Riding de smart:comp 3?",
            a: "Según sonible, Input Riding ajusta el nivel antes de la compresión para que el compresor reaccione mejor. pure:level estabiliza la señal y la sitúa en un nivel objetivo sin comprimirla."
          },
          {
            q: "¿Cuánto cuesta pure:level?",
            a: "El precio de lista es 39 €. El 1 de enero de 2027 la tienda de sonible mostraba 25 € de oferta, y hay una prueba gratuita de 30 días."
          },
          {
            q: "¿Qué versiones ha habido?",
            a: "El registro cita 1.0.0 y 1.0.1 el 18 de marzo de 2026, 1.0.2 el 21 de abril y 1.1.0 el 20 de octubre de 2026."
          },
          {
            q: "¿pure:level funciona sin DAW?",
            a: "No. Se ofrece como plug-in VST, VST3, AU y AAX, así que necesita un host; no figura versión independiente."
          },
          {
            q: "¿Puedo probarlo antes?",
            a: "Sí. sonible ofrece 30 días gratis; registras un correo y recibes el enlace de descarga."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Sí, prueba pure:level si pasas tiempo dibujando automatización de volumen en voces o diálogo y quieres un solo control sin perder la dinámica de la interpretación. Usa los 30 días con tu propio material. Es de pago, de código cerrado y para hosts de Mac y Windows; si quieres cambiar el sonido en sí, elige un compresor."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página de producto de sonible](https://www.sonible.com/products/purelevel/): funciones, preguntas, requisitos, precio y registro de cambios, consultada el 1 de enero de 2027.",
          "[Impressum](https://www.sonible.com/impressum/) y [política de privacidad](https://www.sonible.com/privacy-policy/).",
          "[Página de pruebas](https://www.sonible.com/trials/) y [declaraciones legales](https://www.sonible.com/legal-declarations/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de pure:unmask](/es/power-local-llm/sonible-pure-unmask-review): desenmascarado espectral entre dos pistas.",
          "[Reseña de Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review): separación de pistas gratis en tu ordenador.",
          "[Reseña de AudioSmith](/es/power-local-llm/audiosmith-review): un estudio de voz para Mac.",
          "[Directorio de software de IA local](/es/directory): más herramientas."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "sonible pure:level análise: vozes estáveis e naturais",
    seoTitle: "sonible pure:level análise: vozes estáveis e naturais",
    intro: "O pure:level é um plug-in nivelador com IA da sonible para voz, diálogo e instrumentos. O destaque: segundo a sonible, ele estabiliza o nível sem compressão, com um botão principal e grupos para faixas em camadas.",
    metaDescription: "Análise do sonible pure:level: nivelador de um botão, sem compressão segundo a sonible. Instalação, formatos, requisitos, teste grátis e preço.",
    twitterDescription: "Análise do sonible pure:level: voz e diálogo estáveis com um botão. Instalação, formatos, requisitos, teste e preço.",
    audience: "Produtores, podcasters e criadores de vídeo que mixam em uma DAW e querem saber o que o pure:level faz, exige e custa.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level análise",
    targetKeywords: [
      "pure:level análise",
      "sonible pure:level",
      "plugin level rider sonible",
      "nivelar voz plugin",
      "nivelar diálogo plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**O pure:level mantém voz e diálogo em nível estável com um botão principal e, [segundo a sonible](https://www.sonible.com/products/purelevel/), sem comprimi-los, então a interpretação conserva a dinâmica.** Instâncias agrupadas podem compartilhar um nível alvo, útil para backing vocals e instrumentos em camadas.",
    quickAnswerTop: {
      pt: {
        question: "Vale a pena testar o pure:level?",
        answer: "Vale a pena se você desenha muita automação de volume em voz ou diálogo: a sonible oferece 30 dias de teste para avaliar com as suas faixas.",
        bullets: [
          "Uso com um botão, segundo a sonible.",
          "Grupos compartilham um nível alvo.",
          "Preço de tabela €39; VST3 e AAX no Mac e no Windows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o pure:level",
        anchor: "before-you-install"
      },
      {
        label: "O que é o pure:level?",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "Primeiros passos e downloads",
        anchor: "get-it"
      },
      {
        label: "Como instalar e ajustar o pure:level",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leia também",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O pure:level é um plug-in pago de nivelamento da empresa austríaca sonible, com processamento por IA sensível ao conteúdo."
          },
          {
            type: "plain-terms",
            text: "Você o coloca numa faixa de voz e gira um botão; o plug-in mantém o volume estável e você desenha menos automação."
          }
        ],
        items: [
          "Destaque: estabilizar o nível e posicionar no mix são etapas separadas, sem compressão segundo a sonible.",
          "Uso: faixas de voz, diálogo e instrumentos, sozinhas ou em grupo.",
          "A versão 1.1.0 é datada de 20 de outubro de 2026 e adiciona ativação iLok em máquina e rede.",
          "Fabricante: sonible GmbH, Graz, Áustria."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o pure:level na prática. Esta análise se baseia nas páginas publicadas pela sonible, consultadas em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o pure:level",
        content: "**Confira o host, o sistema operacional e o que você espera de “nivelar”.**",
        items: [
          "Não é um compressor: a sonible diz que a dinâmica do sinal não muda.",
          "É preciso uma DAW como host; versões para Linux ou autônomas não constam.",
          "Detalhes de IA: a página fala em IA sensível ao conteúdo, sem dizer qual modelo nem onde roda.",
          "Os €25 exibidos em 1º de janeiro de 2027 são preço promocional; o de tabela é €39.",
          "Precisa abrir espaço para uma faixa contra outra? Essa é a função do [pure:unmask](/pt/power-local-llm/sonible-pure-unmask-review)."
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "O que é o pure:level?",
        content: [
          "**O pure:level é um level rider: poupa você de desenhar automação de volume quando uma voz sobe e desce.** A sonible separa duas tarefas, estabilizar o sinal e colocá-lo em um nível alvo.",
          "Como o ganho fixo é aplicado depois de estabilizar, dá para subir ou baixar uma faixa na mix sem mudar o comportamento do nivelamento. As instâncias podem ser agrupadas e controladas de uma janela, e cada faixa mantém sua dinâmica."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Primeiros passos e downloads",
        content: [
          "**O pure:level é vendido na loja da sonible e pode ser testado por 30 dias com um link enviado por e-mail; é um plug-in, então precisa de uma DAW ou outro host.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Página do produto",
            Detalhes: "[sonible.com](https://www.sonible.com/purelevel/)"
          },
          {
            "Opção": "Mac",
            Detalhes: "VST, VST3, AU, AAX; macOS 10.14+, nativo Apple Silicon"
          },
          {
            "Opção": "Windows",
            Detalhes: "VST, VST3, AAX; Windows 10 de 64 bits"
          },
          {
            "Opção": "Preço",
            Detalhes: "€39 tabela, €25 promo (1/1/2027); teste de 30 dias"
          },
          {
            "Opção": "Licença",
            Detalhes: "Autorização por máquina ou iLok"
          },
          {
            "Opção": "Teste",
            Detalhes: "[sonible.com/trials](https://www.sonible.com/trials/)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[Política de privacidade](https://www.sonible.com/privacy-policy/)"
          }
        ],
        note: "A mesma página vende um pure:bundle de oito plug-ins por €129 em vez de €179. Promoções mudam, confira a loja antes de comprar. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      setup: {
        id: "setup",
        title: "Como instalar e ajustar o pure:level",
        content: [
          "**Comece pela versão de teste na [página de trials](https://www.sonible.com/trials/) da sonible.**"
        ],
        numberedItems: [
          "Cadastre seu e-mail na página de testes ou entre na conta sonible.",
          "Baixe o pure:level pelo link recebido e execute o instalador.",
          "Autorize: por máquina ou com iLok.",
          "Insira numa faixa de voz ou diálogo na sua DAW.",
          "Estabilize o nível com o botão principal e posicione a faixa com o nível alvo.",
          "Em faixas em camadas, agrupe as instâncias e controle-as numa só janela."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware e sistema",
        items: [
          "**Mac:** macOS 10.14 ou superior; suporte nativo a Apple Silicon.",
          "**Windows:** Windows 10 de 64 bits.",
          "**Processador:** Intel Core i5 ou Apple Silicon.",
          "**Formatos:** VST, VST3, AU e AAX no Mac; VST, VST3 e AAX no Windows.",
          "**Taxas de amostragem:** de 44,1 a 192 kHz."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**É isto que a sonible descreve.**"
        ],
        items: [
          "**Nivelamento sensível ao conteúdo.** A sonible o chama de inteligente e com IA.",
          "**Um botão.** O fluxo principal usa um controle.",
          "**Modo de grupo.** Várias instâncias compartilham um alvo a partir de uma janela."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Cantor que se mexe diante do microfone:** deixe o pure:level igualar o take em vez de desenhar automação.",
          "**Diálogo de podcast ou vídeo:** mantenha a voz constante e ajuste o nível alvo em relação à música.",
          "**Backing vocals em camadas:** agrupe as instâncias para mover o conjunto sem perder a dinâmica de cada faixa."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Estes pontos decorrem da página do produto da sonible.**"
        ],
        items: [
          "Esperar compressão: segundo a sonible ele não comprime; para moldar o som ou o punch use um compressor.",
          "Procurar versão AU no Windows: AU só consta para Mac.",
          "Esperar que rode sozinho: é um plug-in e precisa de um host.",
          "Contar com o preço promocional: o de tabela é €39."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O pure:level processa o áudio dentro da sua DAW. A página do produto da sonible não cita serviço em nuvem e não diz se a ativação ou o uso diário exigem internet.** Também não descreve o modelo de IA nem onde ele roda.",
          "A sonible GmbH fica em Graz, na Áustria, e, segundo a sua [página legal](https://www.sonible.com/legal-declarations/), pertence ao grupo Audiotonix. A [política de privacidade](https://www.sonible.com/privacy-policy/) cita endereço IP e metadados ao baixar e usar software, e diz que dados de registro podem ser guardados por mais tempo."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[pure:unmask](/pt/power-local-llm/sonible-pure-unmask-review)",
            Plataformas: "Mac, Windows",
            "Preço / licença": "€ 39 de tabela, proprietário",
            "Principal diferença": "Abre espaço espectral para outra faixa"
          },
          {
            Aplicativo: "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            Plataformas: "Windows, Mac, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "App separado que divide músicas em faixas"
          },
          {
            Aplicativo: "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            Plataformas: "Mac (Apple Silicon)",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Estúdio de voz com clonagem e dublagem"
          }
        ],
        note: "Essas ferramentas resolvem tarefas vizinhas. Para nivelar, a sonible compara o pure:level com um level rider clássico, em que mudar o alvo muda também o comportamento, e com o Input Riding do smart:comp 3, que ajusta o nível antes da compressão."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Qual a diferença entre o pure:level e o Input Riding do smart:comp 3?",
            a: "Segundo a sonible, o Input Riding ajusta o nível antes da compressão para o compressor reagir melhor. O pure:level estabiliza o sinal e o coloca num nível alvo sem comprimir."
          },
          {
            q: "Quanto custa o pure:level?",
            a: "O preço de tabela é €39. Em 1º de janeiro de 2027 a loja da sonible mostrava €25 em promoção, e há um teste grátis de 30 dias."
          },
          {
            q: "Quais versões existiram?",
            a: "O registro cita 1.0.0 e 1.0.1 em 18 de março de 2026, 1.0.2 em 21 de abril e 1.1.0 em 20 de outubro de 2026."
          },
          {
            q: "O pure:level funciona sem DAW?",
            a: "Não. Ele é oferecido como plug-in VST, VST3, AU e AAX, então precisa de um host; não há versão independente listada."
          },
          {
            q: "Posso testar antes?",
            a: "Sim. A sonible oferece 30 dias grátis; você informa um e-mail e recebe o link de download."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Sim, experimente o pure:level se você passa tempo desenhando automação de volume em voz ou diálogo e quer um só controle sem perder a dinâmica da interpretação. Use os 30 dias com o seu material. É pago, de código fechado e para hosts de Mac e Windows; se quiser mudar o som em si, escolha um compressor."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página do produto da sonible](https://www.sonible.com/products/purelevel/): recursos, perguntas, requisitos, preço e registro de versões, consultada em 1º de janeiro de 2027.",
          "[Impressum](https://www.sonible.com/impressum/) e [política de privacidade](https://www.sonible.com/privacy-policy/).",
          "[Página de testes](https://www.sonible.com/trials/) e [declarações legais](https://www.sonible.com/legal-declarations/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do pure:unmask](/pt/power-local-llm/sonible-pure-unmask-review): desmascaramento espectral entre duas faixas.",
          "[Análise do Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review): separação de faixas grátis no seu computador.",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review): um estúdio de voz para Mac.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "pure:levelレビュー：抑揚を残して声を安定",
    seoTitle: "pure:levelレビュー：抑揚を残して声を安定",
    intro: "pure:levelは、ボーカル・セリフ・楽器向けのsonibleのAIレベラープラグインです。最大の特長は、sonibleによると圧縮せずに音量を安定させられることで、メインノブ1つと重ね録り向けのグループ機能を備えます。",
    metaDescription: "sonible pure:levelレビュー。ノブ1つのレベルライダーで、sonibleによると圧縮なし。導入手順、対応形式、動作環境、体験版、価格をまとめました。",
    twitterDescription: "sonible pure:levelレビュー。ノブ1つで声やセリフを安定。導入手順、対応形式、動作環境、体験版、価格。",
    audience: "DAWでミックスする音楽制作者、ポッドキャスター、動画制作者で、pure:levelの機能、要件、価格を知りたい方向けです。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level レビュー",
    targetKeywords: [
      "pure:level レビュー",
      "sonible pure:level",
      "sonible レベルライダー",
      "ボーカル 音量 プラグイン",
      "セリフ レベル調整"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**pure:levelはメインノブ1つでボーカルやセリフの音量を安定させます。[sonibleによると](https://www.sonible.com/products/purelevel/)圧縮はかけないため、演奏の抑揚が保たれます。** グループにしたインスタンスは目標レベルを共有でき、コーラスや重ねた楽器に向きます。",
    quickAnswerTop: {
      ja: {
        question: "pure:levelは試す価値がありますか？",
        answer: "ボーカルやセリフで音量オートメーションを多く書くなら試す価値があります。30日間の体験版で自分の素材を使って判断できます。",
        bullets: [
          "sonibleによると操作はノブ1つです。",
          "グループで複数トラックが目標レベルを共有します。",
          "定価€39。MacとWindowsでVST3とAAXに対応。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "pure:levelを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "pure:levelとは？",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "はじめ方とダウンロード",
        anchor: "get-it"
      },
      {
        label: "pure:levelの導入手順",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware-requirements"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替手段",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "まとめ",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:levelはオーストリアのsonibleが販売する有料のレベル調整プラグインで、内容を判断するAI処理を使います。"
          },
          {
            type: "plain-terms",
            text: "ボーカルやセリフのトラックに挿してノブを回すと、音量が安定し、手書きのオートメーションを減らせます。"
          }
        ],
        items: [
          "特長：レベルの安定化とミックス内の配置を別々に行い、sonibleによると圧縮はしません。",
          "用途：ボーカル、セリフ、楽器のトラックに単体またはグループで。",
          "バージョン1.1.0の日付は2026年10月20日で、マシンとネットワークの場所へのiLok認証が追加されました。",
          "開発元：sonible GmbH（オーストリア・グラーツ）。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはpure:levelを実機テストしていません。本レビューはsonibleの公開ページ（2027年1月1日に確認）に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "pure:levelを入れる前に",
        content: "**使うホスト、OS、そして「レベリング」に何を期待するかを確認してください。**",
        items: [
          "コンプレッサーではありません。sonibleは信号のダイナミクスを変えないと説明しています。",
          "ホストとなるDAWが必要です。Linux版や単体版の記載はありません。",
          "AIの詳細：AIを使い内容を認識すると説明していますが、モデルや実行場所の記載はありません。",
          "2027年1月1日に表示された€25はセール価格で、定価は€39です。",
          "2つのトラックの間に空間を作りたい場合は[pure:unmask](/ja/power-local-llm/sonible-pure-unmask-review)の役割です。"
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "pure:levelとは？",
        content: [
          "**pure:levelはレベルライダーで、声が大きくなったり小さくなったりするときの音量オートメーションを減らします。** sonibleは、信号を安定させる作業と目標レベルに置く作業を分けています。",
          "ゲインは安定化の後に適用されるため、ミックス内で音量を上下してもレベル調整の挙動は変わりません。複数のインスタンスをまとめて1画面で操作でき、各トラックのダイナミクスは保たれます。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "はじめ方とダウンロード",
        content: [
          "**pure:levelはsonibleのストアで販売され、30日間の体験版はメールでリンクが届きます。プラグインなので、DAWなどのホストが必要です。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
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
            "内容": "定価€39、セール€25（2027年1月1日）、体験30日"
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
        note: "同じページで8種類のプラグインを含むpure:bundleが€179から€129で販売されています。セール価格は変わるため、購入前にショップで確認してください。価格は地域・販売店・構成によって変動します。"
      },
      setup: {
        id: "setup",
        title: "pure:levelの導入手順",
        content: [
          "**sonibleの[体験版ページ](https://www.sonible.com/trials/)から始めます。**"
        ],
        numberedItems: [
          "体験版ページでメールアドレスを登録するか、sonibleアカウントにログインします。",
          "送られてくるリンクからpure:levelを入手し、インストーラーを実行します。",
          "認証します。マシン認証かiLokを使えます。",
          "DAWのボーカルやセリフのトラックに挿します。",
          "メインノブでレベルを安定させ、目標レベルでミックス内の位置を決めます。",
          "重ねたトラックはインスタンスをグループにし、1つの画面で操作します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "動作環境",
        items: [
          "**Mac：** macOS 10.14以降。Apple Siliconにネイティブ対応。",
          "**Windows：** Windows 10（64ビット）。",
          "**CPU：** Intel Core i5またはApple Silicon。",
          "**形式：** MacはVST、VST3、AU、AAX。WindowsはVST、VST3、AAX。",
          "**サンプルレート：** 44.1～192 kHz。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**sonibleの説明は次のとおりです。**"
        ],
        items: [
          "**内容に応じた調整。** sonibleは知的でAIを使う処理としています。",
          "**ノブ1つ。** 主な操作は1つです。",
          "**グループ機能。** 複数インスタンスが目標を共有し、1画面で扱えます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**マイク前で動くボーカリスト：** オートメーションを書く代わりに、pure:levelでテイクを整えます。",
          "**ポッドキャストや動画のセリフ：** 声を一定に保ち、音楽に合わせて目標レベルを調整します。",
          "**重ねたコーラス：** グループにすれば全体をまとめて動かしつつ、各トラックの抑揚を保てます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        content: [
          "**以下はsonibleの製品ページに基づきます。**"
        ],
        items: [
          "圧縮を期待する：sonibleによると圧縮はしません。音色やパンチを作るにはコンプレッサーを使います。",
          "WindowsでAU版を探す：AUはMacのみ記載されています。",
          "単体で動くと考える：プラグインなのでホストが必要です。",
          "セール価格で予算を組む：定価は€39です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**pure:levelはDAWの中で音声を処理します。sonibleの製品ページはクラウドサービスを挙げておらず、認証や日常の利用にネット接続が必要かどうかも書いていません。** AIモデルや実行場所の説明もありません。",
          "sonible GmbHはオーストリアのグラーツにあり、[方針ページ](https://www.sonible.com/legal-declarations/)によるとAudiotonixグループの一員です。[プライバシーポリシー](https://www.sonible.com/privacy-policy/)は、ソフトウェアのダウンロードと利用時のIPアドレスとメタデータ、登録情報の長期保存の可能性に触れています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替手段",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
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
        note: "これらは近い分野の道具です。レベル調整そのものについて、sonibleはpure:levelを、目標値を変えると挙動も変わる従来型レベルライダーや、圧縮前にレベルを整えるsmart:comp 3のInput Ridingと比較しています。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "smart:comp 3のInput Ridingとの違いは？",
            a: "sonibleによると、Input Ridingは圧縮前にレベルを整えてコンプレッサーの反応を良くします。pure:levelは圧縮せずに信号を安定させ、目標レベルに置きます。"
          },
          {
            q: "pure:levelの価格は？",
            a: "定価は€39です。2027年1月1日のsonibleのショップではセール価格€25が表示され、30日間の無料体験版があります。"
          },
          {
            q: "これまでの版は？",
            a: "更新履歴には2026年3月18日の1.0.0と1.0.1、4月21日の1.0.2、10月20日の1.1.0があります。"
          },
          {
            q: "pure:levelはDAWなしで使えますか？",
            a: "使えません。VST、VST3、AU、AAXのプラグインとして提供され、単体版の記載はありません。"
          },
          {
            q: "購入前に試せますか？",
            a: "はい。30日間の無料体験版があり、メールアドレスを登録するとダウンロードリンクが届きます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "声やセリフの音量オートメーションに時間をかけていて、抑揚を保ったまま1つの操作で済ませたいなら、pure:levelは試すのがおすすめです。30日間の体験版を自分の素材で使ってください。有料でソース非公開、MacとWindowsのホスト向けです。音そのものを変えたい場合はコンプレッサーを選んでください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[sonibleの製品ページ](https://www.sonible.com/products/purelevel/)：機能、FAQ、動作環境、価格、変更履歴（2027年1月1日確認）。",
          "[法的表示](https://www.sonible.com/impressum/)と[プライバシーポリシー](https://www.sonible.com/privacy-policy/)。",
          "[体験版ページ](https://www.sonible.com/trials/)と[法的宣言](https://www.sonible.com/legal-declarations/)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[pure:unmaskレビュー](/ja/power-local-llm/sonible-pure-unmask-review)：競合する2トラックの帯域を整理。",
          "[Ultimate Vocal Removerレビュー](/ja/power-local-llm/ultimate-vocal-remover-review)：無料で音源分離。",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review)：Mac向け音声スタジオ。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "pure:level 评测：稳住人声，保留动态起伏",
    seoTitle: "pure:level 评测：稳住人声，保留动态起伏",
    intro: "pure:level 是 sonible 面向人声、对白和乐器的 AI 电平插件。其亮点是：据 sonible 称，它在不做压缩的情况下稳定电平，只需一个主旋钮，并提供适合叠轨的编组功能。",
    metaDescription: "sonible pure:level 评测：单旋钮电平跟随插件，据 sonible 称不做压缩。含安装步骤、支持格式、系统要求、试用版和价格，帮您判断是否值得一试。",
    twitterDescription: "sonible pure:level 评测：一个旋钮稳住人声和对白。安装步骤、格式、系统要求、试用与价格。",
    audience: "在 DAW 中混音的音乐人、播客和视频创作者，想了解 pure:level 做什么、需要什么、花多少钱。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level 评测",
    targetKeywords: [
      "pure:level 评测",
      "sonible pure:level",
      "sonible 电平插件",
      "人声电平插件",
      "对白电平调节"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**pure:level 用一个主旋钮让人声和对白保持稳定电平，且[据 sonible](https://www.sonible.com/products/purelevel/) 称不做压缩，因此保留表演的动态。** 编组的多个实例可共享目标电平，适合和声叠轨与分层乐器。",
    quickAnswerTop: {
      zh: {
        question: "pure:level 值得一试吗？",
        answer: "如果您常为人声或对白绘制大量音量自动化，值得一试：sonible 提供 30 天试用，可用自己的素材判断。",
        bullets: [
          "据 sonible，单旋钮操作。",
          "编组让多轨共享目标电平。",
          "标价 €39；Mac 和 Windows 均支持 VST3 和 AAX。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 pure:level 之前",
        anchor: "before-you-install"
      },
      {
        label: "pure:level 是什么？",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "上手与下载",
        anchor: "get-it"
      },
      {
        label: "如何安装和设置 pure:level",
        anchor: "setup"
      },
      {
        label: "硬件与系统要求",
        anchor: "hardware-requirements"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:level 是奥地利公司 sonible 的付费电平插件，采用识别内容的 AI 处理。"
          },
          {
            type: "plain-terms",
            text: "把它挂在人声或对白轨上，转一个旋钮，响度就保持稳定，你可以少画音量自动化。"
          }
        ],
        items: [
          "亮点：电平稳定与混音位置分两步处理，据 sonible 称不做压缩。",
          "用途：人声、对白和乐器轨，单独或编组使用。",
          "1.1.0 版日期为 2026 年 10 月 20 日，新增在本机和网络位置的 iLok 激活。",
          "厂商：奥地利格拉茨的 sonible GmbH。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 pure:level 做实际上手测试。本评测依据 sonible 公开页面（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 pure:level 之前",
        content: "**请确认宿主软件、操作系统，以及您对“稳电平”的预期。**",
        items: [
          "它不是压缩器：sonible 称不改变信号动态。",
          "需要 DAW 作为宿主；未列出 Linux 版或独立运行版。",
          "AI 细节：页面称其由 AI 驱动并能识别内容，但未说明模型和运行位置。",
          "2027 年 1 月 1 日显示的 €25 是促销价，标价为 €39。",
          "若需要为一条音轨在另一条旁边腾出空间，那是 [pure:unmask](/zh/power-local-llm/sonible-pure-unmask-review) 的任务。"
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "pure:level 是什么？",
        content: [
          "**pure:level 是电平跟随插件：当歌手或说话人忽大忽小时，省去手画音量自动化。** sonible 把稳定信号和放到目标电平分成两步。",
          "由于固定增益在稳定之后施加，在混音中调高调低轨道不会改变电平处理的表现。多个实例可成组并在一个窗口控制，每条轨道保留自己的动态。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "上手与下载",
        content: [
          "**pure:level 在 sonible 商店销售，30 天试用链接通过邮件发送；它是插件，需要 DAW 等宿主软件。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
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
            "说明": "标价 €39，促销 €25（2027 年 1 月 1 日），试用 30 天"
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
        note: "同一页面还出售含八款插件的 pure:bundle，售价 €129，原价 €179。促销价会变动，购买前请查看商店。价格因地区、商店和配置而异。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 pure:level",
        content: [
          "**从 sonible 的[试用页面](https://www.sonible.com/trials/)获取免费试用版。**"
        ],
        numberedItems: [
          "在试用页面登记邮箱，或登录 sonible 账户。",
          "用收到的链接下载 pure:level 并运行安装程序。",
          "完成授权：按机器授权或使用 iLok。",
          "在 DAW 中插入到人声或对白轨。",
          "用主旋钮稳定电平，再用目标电平确定音轨在混音中的位置。",
          "叠轨时把多个实例编组，在一个窗口中控制。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件与系统要求",
        items: [
          "**Mac：** macOS 10.14 及以上；原生支持 Apple Silicon。",
          "**Windows：** 64 位 Windows 10。",
          "**处理器：** Intel Core i5 或 Apple Silicon。",
          "**格式：** Mac 支持 VST、VST3、AU、AAX；Windows 支持 VST、VST3、AAX。",
          "**采样率：** 44.1 至 192 kHz。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下为 sonible 的介绍。**"
        ],
        items: [
          "**按内容调节。** sonible 称其处理智能且由 AI 驱动。",
          "**单旋钮。** 主要操作只有一个控件。",
          "**分组模式。** 多个实例共享目标，一个窗口管理。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**在话筒前走动的歌手：** 让 pure:level 抚平这条录音，代替手绘自动化。",
          "**播客或视频对白：** 让声音保持一致，再根据配乐调整目标电平。",
          "**叠轨和声：** 编组后整组一起移动，各轨仍保留自己的动态。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下内容来自 sonible 的产品页面。**"
        ],
        items: [
          "指望它做压缩：sonible 称它不压缩；想塑造音色或冲击力请用压缩器。",
          "在 Windows 上找 AU 版：AU 仅列于 Mac。",
          "以为可以独立运行：它是插件，需要宿主。",
          "按促销价做预算：标价是 €39。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**pure:level 在您的 DAW 内处理音频。sonible 产品页面未提及任何云服务，也未说明激活或日常使用是否需要联网。** 页面没有介绍 AI 模型及其运行位置。",
          "sonible GmbH 位于奥地利格拉茨，其[政策页面](https://www.sonible.com/legal-declarations/)显示属于 Audiotonix 集团。[隐私政策](https://www.sonible.com/privacy-policy/)提到下载和使用软件时的 IP 地址与元数据，并称产品注册信息可能保存更久。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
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
        note: "这些工具解决相邻的任务。就电平处理本身，sonible 将 pure:level 与传统电平跟随器（改变目标值也会改变其行为）以及 smart:comp 3 中在压缩前调整电平的 Input Riding 做了比较。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "pure:level 与 smart:comp 3 的 Input Riding 有何不同？",
            a: "据 sonible，Input Riding 在压缩前调整电平，使压缩器反应更好；pure:level 稳定信号并把它放到目标电平，不做压缩。"
          },
          {
            q: "pure:level 多少钱？",
            a: "标价 €39。2027 年 1 月 1 日 sonible 商店显示促销价 €25，并提供 30 天免费试用。"
          },
          {
            q: "有过哪些版本？",
            a: "更新记录列出 2026年3月18日的 1.0.0 和 1.0.1、4月21日的 1.0.2、10月20日的 1.1.0。"
          },
          {
            q: "pure:level 不用 DAW 能运行吗？",
            a: "不能。它以 VST、VST3、AU、AAX 插件提供，需要宿主软件，未列出独立版本。"
          },
          {
            q: "能先试用吗？",
            a: "可以。sonible 提供 30 天免费试用，登记邮箱即可收到下载链接。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果您花大量时间为人声或对白绘制音量自动化，又想在保留表演动态的同时只用一个控件，值得试试 pure:level。请用 30 天试用版处理自己的素材。它需付费、闭源，面向 Mac 和 Windows 宿主；若想改变音色本身，请选压缩器。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[sonible 产品页面](https://www.sonible.com/products/purelevel/)：功能、常见问题、系统要求、价格和更新日志（2027 年 1 月 1 日查阅）。",
          "[法律信息](https://www.sonible.com/impressum/)与[隐私政策](https://www.sonible.com/privacy-policy/)。",
          "[试用页面](https://www.sonible.com/trials/)与[法律声明](https://www.sonible.com/legal-declarations/)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[pure:unmask 评测](/zh/power-local-llm/sonible-pure-unmask-review)：为两条竞争音轨做频谱避让。",
          "[Ultimate Vocal Remover 评测](/zh/power-local-llm/ultimate-vocal-remover-review)：在电脑上免费分离音轨。",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review)：Mac 语音工作室。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة pure:level: صوت ثابت مع ديناميكية طبيعية",
    seoTitle: "مراجعة pure:level: صوت ثابت مع ديناميكية طبيعية",
    intro: "‏pure:level إضافة لتسوية المستوى بالذكاء الاصطناعي من sonible للغناء والحوار والآلات. وأبرز ما يميزها بحسب sonible أنها تثبّت المستوى دون ضغط، بمقبض رئيسي واحد وتجميع للمسارات المتراكبة.",
    metaDescription: "مراجعة sonible pure:level: تسوية المستوى بمقبض واحد، دون ضغط بحسب sonible. خطوات الإعداد والصيغ والمتطلبات والنسخة التجريبية والسعر.",
    twitterDescription: "مراجعة sonible pure:level: ثبّت الغناء والحوار بمقبض واحد. الإعداد والصيغ والمتطلبات والتجربة والسعر.",
    audience: "المنتجون وصناع البودكاست والفيديو الذين يمزجون في برنامج DAW ويريدون معرفة وظيفة pure:level ومتطلباته وسعره.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة pure:level",
    targetKeywords: [
      "مراجعة pure:level",
      "sonible pure:level",
      "إضافة ضبط المستوى",
      "ضبط مستوى الغناء VST",
      "توازن صوت الحوار"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**تحافظ pure:level على مستوى ثابت للغناء والحوار بمقبض رئيسي واحد، ودون ضغطهما [بحسب sonible](https://www.sonible.com/products/purelevel/)، فيبقى للأداء تباينه الديناميكي.** ويمكن للنسخ المجمّعة أن تتشارك مستوى مستهدفاً، وهو مناسب للأصوات المساندة والآلات المتراكبة.",
    quickAnswerTop: {
      ar: {
        question: "هل تستحق pure:level التجربة؟",
        answer: "تستحق التجربة إذا كنت ترسم كثيراً من أتمتة مستوى الصوت للغناء أو الحوار: تتيح sonible تجربة لمدة 30 يوماً تحكم فيها على مساراتك.",
        bullets: [
          "التشغيل بمقبض واحد بحسب sonible.",
          "التجميع يجعل عدة مسارات تتشارك مستوى مستهدفاً.",
          "السعر المعلن €39؛ وتدعم VST3 وAAX على Mac وWindows."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت pure:level",
        anchor: "before-you-install"
      },
      {
        label: "ما هو pure:level؟",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "البدء والتنزيل",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد pure:level",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والنظام",
        anchor: "hardware-requirements"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:level إضافة مدفوعة لضبط المستوى من شركة sonible النمساوية بمعالجة ذكاء اصطناعي تراعي المحتوى."
          },
          {
            type: "plain-terms",
            text: "تضعها على مسار غناء أو حوار وتدير مقبضاً واحداً، فيبقى الصوت ثابتاً وتقل الحاجة إلى رسم الأتمتة."
          }
        ],
        items: [
          "الميزة: تثبيت المستوى وموضعه في المزج خطوتان منفصلتان، دون ضغط بحسب sonible.",
          "الاستخدام: مسارات الغناء والحوار والآلات، منفردة أو مجمّعة.",
          "تاريخ الإصدار 1.1.0 هو 20 أكتوبر 2026، وقد أضاف تفعيل iLok على الجهاز والمواقع الشبكية.",
          "المطور: sonible GmbH في غراتس بالنمسا."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum إضافة pure:level عملياً. تستند هذه المراجعة إلى صفحات sonible المنشورة، وقُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت pure:level",
        content: "**تحقق من برنامج DAW ونظام التشغيل وما تنتظره من «تسوية المستوى».**",
        items: [
          "ليست ضاغطاً: تقول sonible إنها لا تغيّر ديناميكية الإشارة.",
          "تحتاج إلى برنامج DAW مضيف؛ ولا تُذكر نسخة لـ Linux أو نسخة مستقلة.",
          "تفاصيل الذكاء الاصطناعي: تصفها الصفحة بأنها تعمل بالذكاء الاصطناعي وتراعي المحتوى دون ذكر النموذج أو مكان تشغيله.",
          "سعر €25 الظاهر في 1 يناير 2027 سعر تخفيض، والسعر المعلن €39.",
          "إذا أردت إفساح المجال لمسار أمام آخر فهذه مهمة [pure:unmask](/ar/power-local-llm/sonible-pure-unmask-review)."
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "ما هو pure:level؟",
        content: [
          "**pure:level أداة لضبط المستوى توفر عليك رسم أتمتة الصوت حين يعلو المغني أو المتحدث وينخفض.** وتفصل sonible بين تثبيت الإشارة ووضعها عند مستوى مستهدف.",
          "ولأن الإزاحة تُطبَّق بعد التثبيت يمكنك رفع المسار أو خفضه في المزيج دون تغيير سلوك الضبط. ويمكن جمع النسخ والتحكم بها من نافذة واحدة مع احتفاظ كل مسار بديناميكيته."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "البدء والتنزيل",
        content: [
          "**يُباع pure:level في متجر sonible ويمكن تجربته 30 يوماً عبر رابط يصل بالبريد؛ وهو إضافة، فيلزمك برنامج DAW أو مضيف آخر.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "صفحة المنتج",
            "التفاصيل": "[sonible.com](https://www.sonible.com/purelevel/)"
          },
          {
            "الخيار": "Mac",
            "التفاصيل": "VST وVST3 وAU وAAX؛ macOS 10.14 وما بعده، ودعم أصلي لـ Apple Silicon"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "VST وVST3 وAAX؛ Windows 10 بنظام 64 بت"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "السعر €39، تخفيض €25 (1 يناير 2027)، تجربة 30 يوماً"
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
        note: "تعرض الصفحة نفسها حزمة pure:bundle من ثماني إضافات بسعر €129 بدلاً من €179. أسعار التخفيض تتغير، فتحقق من المتجر قبل الشراء. تختلف الأسعار حسب المنطقة والمتجر."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد pure:level",
        content: [
          "**ابدأ بالنسخة التجريبية من [صفحة التجارب](https://www.sonible.com/trials/) لدى sonible.**"
        ],
        numberedItems: [
          "سجّل بريدك في صفحة التجارب أو ادخل إلى حساب sonible.",
          "نزّل pure:level من الرابط المرسل وشغّل المثبّت.",
          "فعّل الترخيص: على الجهاز أو باستخدام iLok.",
          "أدرجها على مسار غناء أو حوار في برنامج DAW.",
          "ثبّت المستوى بالمقبض الرئيسي، ثم حدد موضع المسار في المزج بالمستوى المستهدف.",
          "للمسارات المتراكبة، اجمع النسخ وتحكم بها من نافذة واحدة."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد والنظام",
        items: [
          "**Mac:** ‏macOS 10.14 أو أحدث، مع دعم أصلي لـ Apple Silicon.",
          "**Windows:** ‏Windows 10 بنظام 64 بت.",
          "**المعالج:** Intel Core i5 أو Apple Silicon.",
          "**الصيغ:** VST وVST3 وAU وAAX على Mac، وVST وVST3 وAAX على Windows.",
          "**معدلات أخذ العينات:** من 44.1 إلى 192 kHz."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذا ما تصفه sonible.**"
        ],
        items: [
          "**ضبط يراعي المحتوى.** تصفه sonible بأنه ذكي ومدعوم بالذكاء الاصطناعي.",
          "**مقبض واحد.** سير العمل الأساسي بعنصر تحكم واحد.",
          "**وضع المجموعة.** عدة نسخ تتشارك هدفاً من نافذة واحدة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**مغنٍّ يتحرك أمام الميكروفون:** دع pure:level تسوّي التسجيل بدلاً من رسم الأتمتة.",
          "**حوار بودكاست أو فيديو:** حافظ على صوت متسق ثم اضبط المستوى المستهدف مقابل الموسيقى.",
          "**أصوات مساندة متراكبة:** اجمع النسخ لتحريك المجموعة معاً مع بقاء ديناميكية كل مسار."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**هذه النقاط مستمدة من صفحة المنتج لدى sonible.**"
        ],
        items: [
          "انتظار الضغط: تقول sonible إنها لا تضغط؛ لتشكيل الصوت أو قوته استخدم ضاغطاً.",
          "البحث عن نسخة AU على Windows: ‏AU مذكورة لنظام Mac فقط.",
          "توقع عملها وحدها: هي إضافة وتحتاج إلى برنامج مضيف.",
          "التخطيط على سعر التخفيض: السعر المعلن €39."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تعالج pure:level الصوت داخل برنامج DAW. ولا تذكر صفحة المنتج لدى sonible أي خدمة سحابية، ولا تقول إن كان التفعيل أو الاستخدام اليومي يتطلبان اتصالاً بالإنترنت.** ولا تصف نموذج الذكاء الاصطناعي ولا مكان تشغيله.",
          "تقع sonible GmbH في غراتس بالنمسا، وتنتمي إلى مجموعة Audiotonix بحسب [صفحة سياساتها](https://www.sonible.com/legal-declarations/). وتذكر [سياسة الخصوصية](https://www.sonible.com/privacy-policy/) عنوان IP وبيانات وصفية عند تنزيل البرامج واستخدامها، وأن بيانات التسجيل قد تُحفظ مدة أطول."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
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
        note: "تؤدي هذه الأدوات مهاماً متجاورة. وفي تسوية المستوى نفسها تقارن sonible بين pure:level ومتحكم المستوى التقليدي، حيث يغيّر تعديل الهدف سلوكه أيضاً، وخاصية Input Riding في smart:comp 3 التي تعدل المستوى قبل الضغط."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما الفرق بين pure:level وInput Riding في smart:comp 3؟",
            a: "بحسب sonible تعدل Input Riding المستوى قبل الضغط ليستجيب الضاغط أفضل. أما pure:level فتثبّت الإشارة وتضعها عند مستوى مستهدف دون ضغط."
          },
          {
            q: "كم سعر pure:level؟",
            a: "السعر المعلن €39. وفي 1 يناير 2027 كان متجر sonible يعرض سعر تخفيض €25، وتتوفر تجربة مجانية 30 يوماً."
          },
          {
            q: "ما الإصدارات السابقة؟",
            a: "يذكر السجل 1.0.0 و1.0.1 في 18 مارس 2026، و1.0.2 في 21 أبريل، و1.1.0 في 20 أكتوبر 2026."
          },
          {
            q: "هل يعمل pure:level دون DAW؟",
            a: "لا. يُقدَّم كإضافة VST وVST3 وAU وAAX، فيحتاج إلى مضيف، ولا يُذكر إصدار مستقل."
          },
          {
            q: "هل يمكنني تجربته أولاً؟",
            a: "نعم. تقدم sonible تجربة مجانية 30 يوماً؛ تسجل بريداً إلكترونياً ويصلك رابط التنزيل."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "نعم، جرّب pure:level إذا كنت تقضي وقتاً في رسم أتمتة مستوى الصوت للغناء أو الحوار وتريد تحكماً واحداً مع الحفاظ على ديناميكية الأداء. استخدم تجربة الثلاثين يوماً على مادتك. هي مدفوعة ومغلقة المصدر ومخصصة لبرامج Mac وWindows؛ وإذا أردت تغيير الصوت نفسه فاختر ضاغطاً."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة المنتج لدى sonible](https://www.sonible.com/products/purelevel/): الميزات والأسئلة والمتطلبات والسعر وسجل التغييرات، وقُرئت في 1 يناير 2027.",
          "[البيانات القانونية](https://www.sonible.com/impressum/) و[سياسة الخصوصية](https://www.sonible.com/privacy-policy/).",
          "[صفحة التجارب](https://www.sonible.com/trials/) و[الإعلانات القانونية](https://www.sonible.com/legal-declarations/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة pure:unmask](/ar/power-local-llm/sonible-pure-unmask-review): فك التداخل الطيفي بين مسارين.",
          "[مراجعة Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review): فصل المسارات مجاناً على حاسوبك.",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review): استوديو صوت لأجهزة Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "pure:level 리뷰: 다이내믹을 살린 안정적인 보컬",
    seoTitle: "pure:level 리뷰: 다이내믹을 살린 안정적인 보컬",
    intro: "pure:level은 보컬, 대사, 악기를 위한 sonible의 AI 레벨러 플러그인입니다. 가장 큰 강점은 sonible에 따르면 압축 없이 레벨을 안정시킨다는 점이며, 메인 노브 하나와 겹친 트랙용 그룹 기능을 제공합니다.",
    metaDescription: "sonible pure:level 리뷰: 노브 하나의 레벨 라이더로 sonible에 따르면 압축이 없습니다. 설정, 지원 형식, 요구 사항, 체험판, 가격을 정리했습니다.",
    twitterDescription: "sonible pure:level 리뷰: 노브 하나로 보컬과 대사를 안정화합니다. 설정, 형식, 요구 사항, 체험판, 가격.",
    audience: "DAW에서 믹싱하는 음악가, 팟캐스터, 영상 제작자로 pure:level의 기능, 요구 사항, 가격을 알고 싶은 분입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "pure:level 리뷰",
    targetKeywords: [
      "pure:level 리뷰",
      "sonible pure:level",
      "sonible 레벨 라이더",
      "보컬 레벨 플러그인",
      "대사 레벨 조절"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Intel Core i5"
    ],
    leadAnswerBlock: "**pure:level은 메인 노브 하나로 보컬과 대사의 레벨을 고르게 유지하며, [sonible에 따르면](https://www.sonible.com/products/purelevel/) 압축을 걸지 않아 연주의 다이내믹이 유지됩니다.** 그룹으로 묶은 인스턴스는 목표 레벨을 공유할 수 있어 코러스와 겹친 악기에 적합합니다.",
    quickAnswerTop: {
      ko: {
        question: "pure:level은 써 볼 만합니까?",
        answer: "보컬이나 대사에 볼륨 오토메이션을 많이 그린다면 써 볼 만합니다. sonible의 30일 체험판으로 본인 트랙에서 판단할 수 있습니다.",
        bullets: [
          "sonible에 따르면 노브 하나로 조작합니다.",
          "그룹에서 여러 트랙이 목표 레벨을 공유합니다.",
          "정가 €39, Mac과 Windows에서 VST3와 AAX 지원."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "pure:level 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "pure:level란 무엇입니까?",
        anchor: "what-is-sonible-pure-level"
      },
      {
        label: "시작하기와 다운로드",
        anchor: "get-it"
      },
      {
        label: "pure:level 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 및 시스템 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "pure:level은 오스트리아 sonible이 판매하는 유료 레벨 플러그인으로, 내용을 판단하는 AI 처리를 씁니다."
          },
          {
            type: "plain-terms",
            text: "보컬이나 대사 트랙에 걸고 노브를 돌리면 음량이 안정되어 볼륨 오토메이션을 덜 그리게 됩니다."
          }
        ],
        items: [
          "강점: 레벨 안정화와 믹스 내 배치를 따로 처리하며, sonible에 따르면 압축이 없습니다.",
          "용도: 보컬, 대사, 악기 트랙에 단독 또는 그룹으로 사용합니다.",
          "1.1.0 버전의 날짜는 2026년 10월 20일이며 머신·네트워크 위치의 iLok 활성화가 추가되었습니다.",
          "개발사: 오스트리아 그라츠의 sonible GmbH."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 pure:level을 직접 실사용 테스트하지 않았습니다. 이 리뷰는 2027년 1월 1일에 읽은 sonible의 공개 페이지를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "pure:level 설치 전 확인 사항",
        content: "**사용하는 호스트, 운영체제, “레벨링”에 기대하는 바를 확인하십시오.**",
        items: [
          "컴프레서가 아닙니다. sonible은 신호의 다이내믹을 바꾸지 않는다고 설명합니다.",
          "호스트 DAW가 필요합니다. Linux 버전과 단독 실행 버전은 나와 있지 않습니다.",
          "AI 세부 정보: 페이지는 AI 기반의 콘텐츠 인식 처리라고 하지만 모델과 실행 위치는 밝히지 않습니다.",
          "2027년 1월 1일에 표시된 €25는 할인가이며 정가는 €39입니다.",
          "한 트랙을 위해 다른 트랙과의 공간을 만들려면 [pure:unmask](/ko/power-local-llm/sonible-pure-unmask-review)의 역할입니다."
        ]
      },
      overview: {
        id: "what-is-sonible-pure-level",
        title: "pure:level란 무엇입니까?",
        content: [
          "**pure:level은 레벨 라이더로, 목소리가 커지고 작아질 때 볼륨 오토메이션을 덜어 줍니다.** sonible은 신호 안정화와 목표 레벨 배치를 나눕니다.",
          "게인 오프셋은 안정화 후에 적용되므로 믹스에서 트랙을 올리고 내려도 레벨 처리 방식은 바뀌지 않습니다. 여러 인스턴스를 묶어 한 창에서 조작하며 각 트랙의 다이내믹은 유지됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "시작하기와 다운로드",
        content: [
          "**pure:level은 sonible 스토어에서 판매되며 30일 체험판 링크는 이메일로 받습니다. 플러그인이므로 DAW 등 호스트가 필요합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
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
            "내용": "정가 €39, 할인 €25(2027년 1월 1일), 30일 체험"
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
        note: "같은 페이지에서 플러그인 8종의 pure:bundle을 €179에서 €129에 판매합니다. 할인가는 바뀌므로 구매 전에 상점을 확인하십시오. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "pure:level 설정 방법",
        content: [
          "**sonible의 [체험판 페이지](https://www.sonible.com/trials/)에서 시작합니다.**"
        ],
        numberedItems: [
          "체험판 페이지에서 이메일을 등록하거나 sonible 계정에 로그인합니다.",
          "받은 링크에서 pure:level을 내려받아 설치 프로그램을 실행합니다.",
          "인증합니다. 머신 방식 또는 iLok을 사용합니다.",
          "DAW의 보컬이나 대사 트랙에 삽입합니다.",
          "메인 노브로 레벨을 안정시킨 뒤 목표 레벨로 믹스 내 위치를 정합니다.",
          "겹친 트랙은 인스턴스를 그룹으로 묶어 한 창에서 제어합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 및 시스템 요구 사항",
        items: [
          "**Mac:** macOS 10.14 이상, Apple Silicon 네이티브 지원.",
          "**Windows:** 64비트 Windows 10.",
          "**CPU:** Intel Core i5 또는 Apple Silicon.",
          "**형식:** Mac은 VST, VST3, AU, AAX, Windows는 VST, VST3, AAX.",
          "**샘플 레이트:** 44.1~192 kHz."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**sonible의 설명은 다음과 같습니다.**"
        ],
        items: [
          "**내용 기반 조절.** sonible은 지능형 AI 처리라고 설명합니다.",
          "**노브 하나.** 기본 작업은 조작 하나입니다.",
          "**그룹 모드.** 여러 인스턴스가 목표를 공유하고 한 창에서 관리합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**마이크 앞에서 움직이는 보컬:** 오토메이션을 그리는 대신 pure:level로 테이크를 고릅니다.",
          "**팟캐스트·영상 대사:** 목소리를 일정하게 유지한 뒤 음악에 맞춰 목표 레벨을 조정합니다.",
          "**겹친 코러스:** 그룹으로 묶으면 전체를 함께 움직이면서 각 트랙의 다이내믹을 유지합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**sonible 제품 페이지를 바탕으로 한 항목입니다.**"
        ],
        items: [
          "압축을 기대하는 것: sonible에 따르면 압축하지 않습니다. 음색이나 펀치를 만들려면 컴프레서를 쓰십시오.",
          "Windows에서 AU 버전을 찾는 것: AU는 Mac에만 나와 있습니다.",
          "단독으로 실행될 것이라 생각하는 것: 플러그인이므로 호스트가 필요합니다.",
          "할인가로 예산을 잡는 것: 정가는 €39입니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**pure:level은 DAW 안에서 음성을 처리합니다. sonible 제품 페이지는 클라우드 서비스를 언급하지 않으며, 활성화나 일상 사용에 인터넷이 필요한지도 밝히지 않습니다.** AI 모델과 실행 위치에 대한 설명도 없습니다.",
          "sonible GmbH는 오스트리아 그라츠에 있으며 [정책 페이지](https://www.sonible.com/legal-declarations/)에 따르면 Audiotonix 그룹 소속입니다. [개인정보처리방침](https://www.sonible.com/privacy-policy/)은 소프트웨어 다운로드와 사용 시의 IP 주소와 메타데이터, 제품 등록 정보의 장기 보관 가능성을 언급합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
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
        note: "이 도구들은 인접한 작업을 다룹니다. 레벨링 자체에 대해 sonible은 목표를 바꾸면 동작도 달라지는 전통적인 레벨 라이더, 그리고 압축 전에 레벨을 조정하는 smart:comp 3의 Input Riding과 pure:level을 비교합니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "smart:comp 3의 Input Riding과 무엇이 다릅니까?",
            a: "sonible에 따르면 Input Riding은 압축 전에 레벨을 조정해 컴프레서가 더 잘 반응하게 합니다. pure:level은 압축 없이 신호를 안정시켜 목표 레벨에 둡니다."
          },
          {
            q: "pure:level의 가격은 얼마입니까?",
            a: "정가는 €39입니다. 2027년 1월 1일 sonible 상점에는 할인가 €25가 표시되었으며, 30일 무료 체험판이 있습니다."
          },
          {
            q: "이전 버전은 무엇입니까?",
            a: "변경 내역에는 2026년 3월 18일 1.0.0과 1.0.1, 4월 21일 1.0.2, 10월 20일 1.1.0이 있습니다."
          },
          {
            q: "pure:level은 DAW 없이 작동합니까?",
            a: "아니요. VST, VST3, AU, AAX 플러그인으로 제공되어 호스트가 필요하며 단독 실행 버전은 표시되어 있지 않습니다."
          },
          {
            q: "먼저 써 볼 수 있습니까?",
            a: "예. sonible은 30일 무료 체험판을 제공하며 이메일을 등록하면 다운로드 링크를 받습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "보컬이나 대사의 볼륨 오토메이션에 시간을 많이 쓰고, 연주의 다이내믹을 지키면서 하나의 조작으로 끝내고 싶다면 pure:level을 써 보시기 바랍니다. 30일 체험판을 본인 소재로 사용하십시오. 유료이며 소스가 공개되지 않았고 Mac·Windows 호스트용입니다. 음색 자체를 바꾸려면 컴프레서를 선택하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[sonible 제품 페이지](https://www.sonible.com/products/purelevel/): 기능, FAQ, 요구 사항, 가격, 변경 내역(2027년 1월 1일 확인).",
          "[법적 고지](https://www.sonible.com/impressum/)와 [개인정보 처리방침](https://www.sonible.com/privacy-policy/).",
          "[체험판 페이지](https://www.sonible.com/trials/)와 [법적 선언](https://www.sonible.com/legal-declarations/)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[pure:unmask 리뷰](/ko/power-local-llm/sonible-pure-unmask-review): 경쟁하는 두 트랙의 스펙트럼 정리.",
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review): 내 컴퓨터에서 무료 음원 분리.",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac 음성 스튜디오.",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
