// SuperPicky Review: free bird-photo culling with local AI for Mac and Windows (James Yu)
// Slug: superpicky-review
// Sources read 2026-12-25 (no hands-on testing): superpicky.app (robots.txt allows all; home, /faq, sitemap), github.com/jamesphotography/SuperPicky
// (README, LICENSE, release v5.1.0 notes and asset list, commits on master). Version 5.1.0 published 2026-12-25 (GitHub release, target master).
// No privacy-policy or impressum page on the site (privacy, privacy-policy, terms, imprint all 404) -> no HQ flag. No pictures (owner rule 2026-12-25).
// Free, no price figures, so no currency localisation. README text says GPL-3.0 while LICENSE file, site and SKILL.md say AGPL-3.0 (stated in the review).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    originalSource: "https://superpicky.app/",
    nugget: {
      angle: "bird-photo culling with species identification on your own computer",
      fact: "SuperPicky rates bird photos and identifies species with models that run on your own computer.",
      sourceUrl: "https://superpicky.app/faq",
      readDate: "2027-01-01"
    },
    title: "SuperPicky Review: Free Bird Photo Culling With Species ID",
    seoTitle: "SuperPicky Review: Free Bird Photo Culling With Species ID",
    intro: "SuperPicky is a free bird-photo culling app for Mac and Windows from photographer James Yu. Its rating and species models run on your own computer. With Bird ID on, the [FAQ](https://superpicky.app/faq) says rated photos go into species folders unless you choose Flat.",
    metaDescription: "SuperPicky is a free bird-photo culling app for Mac and Windows that rates shots and names species on your own computer. Version 5.1.0: setup and needs.",
    twitterDescription: "SuperPicky is a free bird-photo culling app for Mac and Windows that rates shots and names species on your own computer. Version 5.1.0: setup and needs.",
    audience: "Bird photographers on a Mac or Windows PC who want to know what SuperPicky does to their files, which computers it supports, what it costs and which of its speed and accuracy claims are unconfirmed.",
    readTime: "4 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "SuperPicky review",
    targetKeywords: [
      "superpicky review",
      "superpicky bird photo culling",
      "superpicky mac",
      "superpicky windows",
      "bird photo culling software",
      "superpicky vs aftershoot"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky (version 5.1.0, published 1 January 2027) is a free, open-source app that rates bird photos and names the species on your own Mac or Windows PC.** Before the first cull, set Organize by: with Bird ID on, photos move into species folders unless you choose Flat.",
    quickAnswerTop: {
      en: {
        question: "Does SuperPicky move or change my photos?",
        answer: "It can move them. With Auto bird ID on, the FAQ says 2- and 3-star photos go into species folders and 1-star or no-bird photos into Other Birds, a RAW with its JPEG. Ratings go into an XMP sidecar next to RAW files, and the original is not touched.",
        bullets: [
          "Free, with no subscription or sign-up, per the site.",
          "Mac needs Apple silicon and macOS 15 or newer; Intel Macs are left on version 4.6.",
          "Per the FAQ, the Windows installer is not code-signed, so SmartScreen may stop it."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is SuperPicky?",
        anchor: "what-is-superpicky"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set It Up",
        anchor: "setup"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "SuperPicky is a free desktop app that scores a folder of bird photos for sharpness and look, names the species and writes star ratings for Lightroom."
          },
          {
            type: "plain-terms",
            text: "You point it at a folder, it works on your own computer, and the best frames rise to the top while photos without a bird are flagged."
          }
        ],
        items: [
          "Version: 5.1.0, published on 1 January 2027; the first line of code dates from December 2023, per the site.",
          "Platforms: Apple silicon Macs and 64-bit Windows 10 or 11; version 5.0 does not support Intel Macs.",
          "Files: culling can move photos into species and rating folders; the Flat setting keeps them in place.",
          "Licence: the site, the LICENSE file and the SKILL.md say AGPL-3.0; the README text says GPL-3.0.",
          "Maker: James Yu, a professional photographer, with several contributors named in the README."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not tested SuperPicky hands-on; this review is based on published sources. Rating quality and speed claims are the maker's own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install SuperPicky",
        content: "**Set Organize by and back up the folder before the first cull.**",
        items: [
          "The [FAQ](https://superpicky.app/faq) says that with Auto bird ID on, rated photos are moved into species folders and a RAW moves with its JPEG; Organize by Flat rates them in place, and Reset moves them back.",
          "Known limit: [version 5.0](https://superpicky.app/faq) does not support Intel Macs, which stay on the 4.6 series, and the old 4.x window and crop workspace were dropped.",
          "Be careful: the Windows installer is not code-signed, and the [README](https://github.com/jamesphotography/SuperPicky#readme) lists the BirdTrace species model under CC BY-NC 4.0, a non-commercial licence, so check its terms if you sell your photos.",
          "Alternatives: [Aftershoot](/power-local-llm/aftershoot-review) for a paid culling and editing app, [darktable](/power-local-llm/darktable-review) for free RAW development, [digiKam](/power-local-llm/digikam-review) for a free catalogue."
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "What Is SuperPicky?",
        content: [
          "**SuperPicky is a desktop app that culls bird photos with local AI models and writes the result into your files.** Per the [README](https://github.com/jamesphotography/SuperPicky#readme), it finds the bird in each photo, checks head sharpness and aesthetics, reads where the camera's focus point landed, names the species, groups bursts, tags flight shots and hands out one to three stars.",
          "The code is public at [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) and the maker, James Yu, is a professional photographer. Version 5.0 is described in the [FAQ](https://superpicky.app/faq) as a new app: viewing photos was rebuilt, and the culling flow is unchanged."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**SuperPicky is a free download for Mac and Windows from the [project site](https://superpicky.app/#download) or the [GitHub release](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0).**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac",
            "How to get it": "Full version, about 460 MB, Apple silicon, macOS 15 or newer"
          },
          {
            Option: "Windows",
            "How to get it": "Full version, about 525 MB, 64-bit Windows 10 or 11"
          },
          {
            Option: "Photo edition",
            "How to get it": "About 24 MB (Mac) / 17 MB (Windows) viewer without bird culling or models, Mac and Windows"
          },
          {
            Option: "Intel Mac",
            "How to get it": "Not supported in 5.x; the site points to the 4.6 series"
          },
          {
            Option: "Website",
            "How to get it": "[superpicky.app](https://superpicky.app/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        note: "Version reviewed: 5.1.0, published on 1 January 2027 per the GitHub release, which is the latest upstream update at the time of checking. The first cull on a Mac takes about 30 to 40 seconds longer while the models are prepared, per the FAQ. The installer on Windows is not code-signed."
      },
      setup: {
        id: "setup",
        title: "Set It Up",
        content: [
          "**Set the file handling before the first cull.** These steps follow the FAQ."
        ],
        numberedItems: [
          "Download the build for your system and install it.",
          "Open Settings → Culling → Organizing & alerts and choose Organize by; Flat rates photos in place.",
          "Copy one folder of photos and run the first cull on the copy.",
          "In Lightroom, set the Color Label Set to Lightroom Default or Bridge Default, then use Metadata → Read Metadata from Files."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**These features come from the [README](https://github.com/jamesphotography/SuperPicky#readme) and the [FAQ](https://superpicky.app/faq).**"
        ],
        items: [
          "**Rating by batch.** Stars come from photos competing within the same batch, by quota; with Bird ID on, the quota is applied per species.",
          "**Species ID.** The BirdTrace model covers more than 10,000 species and compares only with species recorded for the region you choose.",
          "**Flight and bursts.** Birds in flight are tagged and bursts are grouped.",
          "**Lightroom.** Stars, flags and colour labels go into the file or an XMP sidecar; in Lightroom you read them with Read Metadata from Files.",
          "**Results browser.** Thumbnail grid, filters by species, focus and flight, compare view and batch rating.",
          "**Command line.** The site lists a CLI reference for scripted runs.",
          "**New in 5.1.** A Tree of Life view (formerly Portfolio & Atlas), changing a photo's species and selecting several folders at once."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "Windows SmartScreen stops the unsigned installer: if the file came from the official release, choose More info, then Run anyway.",
          "Lightroom shows no ratings: read the metadata from the files.",
          "Colour labels look wrong: switch the Color Label Set to Lightroom Default or Bridge Default.",
          "The first cull on a Mac takes about 30 to 40 seconds longer while models are prepared.",
          "Photos moved into folders: the Reset function puts them back."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The FAQ says culling and Bird ID run on your own computer and work offline, and that photos are not uploaded.** The app sends only anonymous usage statistics (version, system, language and a random ID that changes daily, never photos or paths), which you can turn off under Settings, About. The release notes add that it checks once at startup for a new version and downloads nothing by itself."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements, not audit results. The FAQ does not say whether the eBird region lists and the rarity data are bundled or fetched. No privacy-policy page was found on the site."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Bird photographers with thousands of RAW files** who want a free first pass and ratings that Lightroom can read.",
          "**People who keep originals backed up** and are fine with a tool that can move files.",
          "**Mac owners on Apple silicon and Windows users** who accept an unsigned Windows installer."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        rows: [
          {
            App: "[Aftershoot](/power-local-llm/aftershoot-review)",
            Platforms: "Mac, Windows",
            "Price / licence": "Paid subscription / closed source",
            "Key difference": "Photo culling, editing and retouching in one app"
          },
          {
            App: "[darktable](/power-local-llm/darktable-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / licence": "Free / GPL-3.0",
            "Key difference": "RAW developer and photo organiser with opt-in local AI masks and denoise"
          },
          {
            App: "[digiKam](/power-local-llm/digikam-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / licence": "Free / GPL-2.0-or-later",
            "Key difference": "Photo catalogue and editor with AI tagging on your own hardware"
          }
        ],
        note: "Check current platforms, price and licence on each project's own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is SuperPicky really free?",
            a: "Yes per the site: no price, no subscription and no sign-up, with all code public. The README lists third-party models with their own licences, one of them non-commercial."
          },
          {
            q: "Does SuperPicky work with Lightroom?",
            a: "It writes stars, flags and colour labels into the file or an XMP sidecar. Photos already in Lightroom need Metadata, Read Metadata from Files, and a plug-in for Lightroom Classic can name a species."
          },
          {
            q: "Can I undo a cull?",
            a: "The FAQ describes a Reset function that moves photos back to where they were and clears the ratings and flags SuperPicky wrote; species you confirmed are kept."
          },
          {
            q: "Does it run on an older Intel Mac?",
            a: "Not with version 5.x. The site tells Intel Mac owners to stay on the 4.6 series."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SuperPicky is a free, actively released way to cull large bird-photo shoots on your own computer, with ratings that Lightroom can read. The points to weigh are the file moving, the missing Intel Mac support, the unsigned Windows installer and a species model under a non-commercial licence. Try it on a copy of one folder first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[SuperPicky website](https://superpicky.app/)",
          "[SuperPicky FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Release 5.1.0](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[LICENSE file](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Aftershoot](/power-local-llm/aftershoot-review) — a paid culling and editing app.",
          "[darktable](/power-local-llm/darktable-review) — free RAW development with opt-in local AI.",
          "[digiKam](/power-local-llm/digikam-review) — a free photo catalogue with AI tagging.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "SuperPicky Review: Free Bird Photo Culling With Species ID",
      description: "SuperPicky is a free bird-photo culling app for Mac and Windows that rates shots and names species on your own computer. Version 5.1.0: setup and needs.",
      url: "https://www.promptquorum.com/power-local-llm/superpicky-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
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
          name: "SuperPicky"
        },
        {
          "@type": "Thing",
          name: "Bird photo culling"
        },
        {
          "@type": "Thing",
          name: "Photo culling"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/superpicky-review"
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
          name: "SuperPicky Review",
          item: "https://www.promptquorum.com/power-local-llm/superpicky-review"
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
    theme: "Image & Video Generation",
    title: "SuperPicky Review: Vogelfotos auswählen mit Artbestimmung",
    seoTitle: "SuperPicky Review: Vogelfotos auswählen mit Artbestimmung",
    intro: "SuperPicky ist eine kostenlose App für Mac und Windows, die Vogelfotos aussortiert; sie stammt vom Fotografen James Yu. Die Modelle für Bewertung und Arten laufen auf Ihrem eigenen Rechner. Mit Bird ID kommen bewertete Fotos laut [FAQ](https://superpicky.app/faq) in Artenordner, außer Sie wählen „Flat“.",
    metaDescription: "SuperPicky: kostenlose App für Mac und Windows, die Vogelfotos bewertet und Arten auf dem eigenen Rechner bestimmt. Version 5.1.0, Einrichtung.",
    twitterDescription: "SuperPicky: kostenlose App für Mac und Windows, die Vogelfotos bewertet und Arten auf dem eigenen Rechner bestimmt. Version 5.1.0, Einrichtung.",
    audience: "Vogelfotografen mit Mac oder Windows-PC, die wissen wollen, was SuperPicky mit ihren Dateien macht, welche Rechner unterstützt werden, was es kostet und welche Angaben zu Tempo und Treffsicherheit unbestätigt sind.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "SuperPicky Überblick",
    targetKeywords: [
      "superpicky review",
      "superpicky vogelfotos aussortieren",
      "superpicky mac",
      "superpicky windows",
      "software vogelfotos sortieren",
      "superpicky vs aftershoot"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky (Version 5.1.0, veröffentlicht am 1. Januar 2027) ist eine kostenlose Open-Source-App, die Vogelfotos auf Ihrem eigenen Mac oder Windows-PC bewertet und die Art benennt.** Stellen Sie vor der ersten Auswahl „Organize by“ ein: Mit Bird ID wandern Fotos in Artenordner, außer Sie wählen „Flat“.",
    quickAnswerTop: {
      de: {
        question: "Verschiebt oder verändert SuperPicky meine Fotos?",
        answer: "Es kann sie verschieben. Laut FAQ landen bei aktivierter Vogelerkennung 2- und 3-Sterne-Fotos in Artenordnern, 1-Sterne- und Fotos ohne Vogel unter Other Birds, ein RAW samt JPEG. Bewertungen stehen in einer XMP-Begleitdatei neben dem RAW; das Original bleibt unberührt.",
        bullets: [
          "Laut Website kostenlos, ohne Abo und ohne Registrierung.",
          "Der Mac braucht Apple Silicon und macOS 15 oder neuer; Intel-Macs bleiben bei Version 4.6.",
          "Laut FAQ ist der Windows-Installer nicht code-signiert, daher kann SmartScreen warnen."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist SuperPicky?",
        anchor: "what-is-superpicky"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Einrichtung",
        anchor: "setup"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Für wen es passt",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen im Vergleich",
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
            text: "SuperPicky ist eine kostenlose Desktop-App, die einen Ordner mit Vogelfotos nach Schärfe und Bildwirkung bewertet, die Art benennt und Sternewertungen für Lightroom schreibt."
          },
          {
            type: "plain-terms",
            text: "Sie wählen einen Ordner, die App arbeitet auf Ihrem Rechner, die besten Bilder rücken nach oben und Fotos ohne Vogel werden markiert."
          }
        ],
        items: [
          "Version: 5.1.0, veröffentlicht am 1. Januar 2027; die erste Codezeile stammt laut Website vom Dezember 2023.",
          "Plattformen: Macs mit Apple Silicon und 64-Bit-Windows 10 oder 11; Version 5.0 unterstützt keine Intel-Macs.",
          "Dateien: Das Culling kann Fotos in Arten- und Bewertungsordner verschieben; die Einstellung Flach lässt sie am Platz.",
          "Lizenz: Website, LICENSE-Datei und SKILL.md nennen AGPL-3.0; der README-Text nennt GPL-3.0.",
          "Hersteller: James Yu, Berufsfotograf, mit weiteren Mitwirkenden, die im README genannt werden."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat SuperPicky nicht selbst getestet; diese Rezension beruht auf veröffentlichten Quellen. Angaben zu Bewertungsqualität und Tempo stammen vom Entwickler."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie SuperPicky installieren",
        content: "**Stellen Sie Organisieren nach ein und sichern Sie den Ordner vor dem ersten Lauf.**",
        items: [
          "Laut [FAQ](https://superpicky.app/faq) werden bewertete Fotos bei aktivierter Vogelerkennung in Artenordner verschoben, ein RAW samt JPEG; mit Organisieren nach Flach bleiben sie am Platz, und Zurücksetzen holt sie zurück.",
          "Bekannte Grenze: [Version 5.0](https://superpicky.app/faq) unterstützt keine Intel-Macs, diese bleiben bei der Serie 4.6, und das alte 4.x-Fenster samt Zuschnitt-Arbeitsbereich entfiel.",
          "Vorsicht: Der Windows-Installer ist nicht code-signiert, und das [README](https://github.com/jamesphotography/SuperPicky#readme) führt das Artenmodell BirdTrace unter CC BY-NC 4.0, einer nichtkommerziellen Lizenz; prüfen Sie die Bedingungen, wenn Sie Fotos verkaufen.",
          "Alternativen: [Aftershoot](/de/power-local-llm/aftershoot-review) als kostenpflichtige Culling- und Bearbeitungs-App, [darktable](/de/power-local-llm/darktable-review) für freie RAW-Entwicklung, [digiKam](/de/power-local-llm/digikam-review) als kostenlosen Katalog."
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "Was ist SuperPicky?",
        content: [
          "**SuperPicky ist eine Desktop-App, die Vogelfotos mit lokalen KI-Modellen aussortiert und das Ergebnis in Ihre Dateien schreibt.** Laut [README](https://github.com/jamesphotography/SuperPicky#readme) findet sie den Vogel in jedem Foto, prüft Kopfschärfe und Ästhetik, liest den Fokuspunkt der Kamera, benennt die Art, gruppiert Serien, markiert Flugaufnahmen und vergibt ein bis drei Sterne.",
          "Der Code liegt öffentlich unter [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky); der Entwickler James Yu ist Berufsfotograf. Version 5.0 beschreibt die [FAQ](https://superpicky.app/faq) als neue App: Die Bildansicht wurde neu gebaut, der Ablauf des Culling blieb gleich."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**SuperPicky ist ein kostenloser Download für Mac und Windows auf der [Projektseite](https://superpicky.app/#download) oder im [GitHub-Release](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0).**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Mac",
            "So bekommen Sie es": "Vollversion, rund 460 MB, Apple Silicon, macOS 15 oder neuer"
          },
          {
            Option: "Windows",
            "So bekommen Sie es": "Vollversion, rund 525 MB, 64-Bit-Windows 10 oder 11"
          },
          {
            Option: "Foto-Edition",
            "So bekommen Sie es": "Rund 24 MB (Mac) / 17 MB (Windows), nur Ansicht ohne Vogel-Culling und Modelle, Mac und Windows"
          },
          {
            Option: "Intel-Mac",
            "So bekommen Sie es": "In 5.x nicht unterstützt; die Website verweist auf die Serie 4.6"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[superpicky.app](https://superpicky.app/)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        note: "Geprüfte Version: 5.1.0, laut GitHub-Release am 1. Januar 2027 veröffentlicht; das ist das jüngste Upstream-Update zum Prüfzeitpunkt. Der erste Lauf auf dem Mac dauert laut FAQ etwa 30 bis 40 Sekunden länger, weil die Modelle vorbereitet werden. Der Windows-Installer ist nicht code-signiert."
      },
      setup: {
        id: "setup",
        title: "Einrichtung",
        content: [
          "**Legen Sie vor der ersten Auswahl den Umgang mit Dateien fest.** Die Schritte folgen der FAQ."
        ],
        numberedItems: [
          "Den Build für Ihr System laden und installieren.",
          "Einstellungen → Culling → Organizing & alerts öffnen und „Organize by“ wählen; „Flat“ bewertet die Fotos an Ort und Stelle.",
          "Einen Fotoordner kopieren und die erste Auswahl auf der Kopie starten.",
          "In Lightroom das Farbmarkierungsset „Lightroom Default“ oder „Bridge Default“ wählen, dann Metadata → Read Metadata from Files."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen stammen aus dem [README](https://github.com/jamesphotography/SuperPicky#readme) und der [FAQ](https://superpicky.app/faq).**"
        ],
        items: [
          "**Bewertung pro Stapel.** Sterne entstehen im Wettbewerb der Fotos innerhalb eines Stapels per Quote; bei aktivierter Vogelerkennung gilt die Quote je Art.",
          "**Artbestimmung.** Das Modell BirdTrace kennt mehr als 10.000 Arten und vergleicht nur mit Arten, die für die gewählte Region verzeichnet sind.",
          "**Flug und Serien.** Flugaufnahmen werden markiert, Serien gruppiert.",
          "**Lightroom.** Sterne, Flaggen und Farbmarken landen in der Datei oder in einer XMP-Begleitdatei; in Lightroom lesen Sie sie mit Metadaten aus Datei lesen.",
          "**Ergebnisansicht.** Miniaturraster, Filter nach Art, Fokus und Flug, Vergleichsansicht und Stapelbewertung.",
          "**Kommandozeile.** Die Website führt eine CLI-Referenz für Skriptläufe.",
          "**Neu in 5.1.** Eine Ansicht „Tree of Life“ (früher Portfolio & Atlas), Ändern der Art eines Fotos und Auswahl mehrerer Ordner auf einmal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "Windows SmartScreen stoppt den nicht signierten Installer: Stammt die Datei aus dem offiziellen Release, „Weitere Informationen“ und dann „Trotzdem ausführen“ wählen.",
          "Lightroom zeigt keine Bewertungen: Metadaten aus den Dateien lesen.",
          "Farbmarkierungen stimmen nicht: Farbmarkierungsset auf „Lightroom Default“ oder „Bridge Default“ stellen.",
          "Die erste Auswahl auf dem Mac dauert etwa 30 bis 40 Sekunden länger, während die Modelle vorbereitet werden.",
          "Fotos wurden in Ordner verschoben: Die Reset-Funktion holt sie zurück."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut FAQ laufen Culling und Vogelerkennung auf Ihrem eigenen Rechner, funktionieren offline, und Fotos werden nicht hochgeladen.** Die App sendet nur anonyme Nutzungsstatistik (Version, System, Sprache und eine täglich wechselnde Zufalls-ID, nie Fotos oder Pfade); abschalten können Sie das unter Einstellungen, Über. Laut Release-Hinweisen prüft sie einmal beim Start auf eine neue Version und lädt nichts von selbst herunter."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers, keine Prüfergebnisse. Die FAQ sagt nicht, ob die eBird-Regionslisten und die Seltenheitsdaten mitgeliefert oder geladen werden. Eine Datenschutzerklärung fand sich auf der Website nicht."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "**Vogelfotografen mit Tausenden RAW-Dateien**, die eine kostenlose Vorauswahl und Bewertungen wünschen, die Lightroom lesen kann.",
          "**Wer Originale gesichert hat** und mit einem Werkzeug leben kann, das Dateien verschieben kann.",
          "**Mac-Nutzer mit Apple Silicon und Windows-Nutzer**, die einen nicht signierten Windows-Installer akzeptieren."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Aftershoot](/de/power-local-llm/aftershoot-review)",
            Plattformen: "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtiges Abo / Closed Source",
            "Wichtigster Unterschied": "Culling, Bearbeitung und Retusche in einer App"
          },
          {
            App: "[darktable](/de/power-local-llm/darktable-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "RAW-Entwickler und Fotoverwaltung mit zuschaltbarer lokaler KI für Masken und Entrauschen"
          },
          {
            App: "[digiKam](/de/power-local-llm/digikam-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-2.0-or-later",
            "Wichtigster Unterschied": "Fotokatalog und Editor mit KI-Verschlagwortung auf eigener Hardware"
          }
        ],
        note: "Aktuelle Plattformen, Preis und Lizenz prüfen Sie auf der Seite des jeweiligen Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist SuperPicky wirklich kostenlos?",
            a: "Ja, laut Website: kein Preis, kein Abo, keine Registrierung, der gesamte Code ist öffentlich. Das README nennt Fremdmodelle mit eigenen Lizenzen, eines davon nichtkommerziell."
          },
          {
            q: "Funktioniert SuperPicky mit Lightroom?",
            a: "Es schreibt Sterne, Flaggen und Farbmarken in die Datei oder eine XMP-Begleitdatei. Fotos, die schon in Lightroom sind, brauchen Metadaten, Metadaten aus Datei lesen; ein Plug-in für Lightroom Classic kann eine Art benennen."
          },
          {
            q: "Kann ich ein Culling rückgängig machen?",
            a: "Die FAQ beschreibt eine Zurücksetzen-Funktion, die Fotos an ihren alten Ort zurückbringt und von SuperPicky geschriebene Bewertungen und Flaggen löscht; bestätigte Arten bleiben erhalten."
          },
          {
            q: "Läuft es auf einem älteren Intel-Mac?",
            a: "Nicht mit Version 5.x. Die Website rät Intel-Mac-Besitzern, bei der Serie 4.6 zu bleiben."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "SuperPicky ist ein kostenloser, aktiv veröffentlichter Weg, große Vogelfoto-Serien auf dem eigenen Rechner auszusortieren, mit Bewertungen, die Lightroom lesen kann. Abzuwägen sind das Verschieben von Dateien, die fehlende Intel-Mac-Unterstützung, der nicht signierte Windows-Installer und ein Artenmodell unter nichtkommerzieller Lizenz. Probieren Sie es zuerst an der Kopie eines Ordners."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[SuperPicky-Website](https://superpicky.app/)",
          "[SuperPicky-FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Release 5.1.0](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[LICENSE-Datei](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Aftershoot](/de/power-local-llm/aftershoot-review) — eine kostenpflichtige Culling- und Bearbeitungs-App.",
          "[darktable](/de/power-local-llm/darktable-review) — freie RAW-Entwicklung mit zuschaltbarer lokaler KI.",
          "[digiKam](/de/power-local-llm/digikam-review) — ein kostenloser Fotokatalog mit KI-Verschlagwortung.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    theme: "Image & Video Generation",
    title: "Avis sur SuperPicky : tri de photos d’oiseaux gratuit",
    seoTitle: "Avis sur SuperPicky : tri de photos d’oiseaux gratuit",
    intro: "SuperPicky est une application gratuite de tri de photos d’oiseaux pour Mac et Windows, créée par le photographe James Yu. Ses modèles d’évaluation et d’identification des espèces tournent sur votre ordinateur. Avec Bird ID, la [FAQ](https://superpicky.app/faq) indique que les photos notées vont dans des dossiers par espèce, sauf avec « Flat ».",
    metaDescription: "SuperPicky : appli gratuite Mac et Windows qui note les photos d’oiseaux et identifie les espèces sur votre ordinateur. Version 5.1.0, réglages.",
    twitterDescription: "SuperPicky : appli gratuite Mac et Windows qui note les photos d’oiseaux et identifie les espèces sur votre ordinateur. Version 5.1.0, réglages.",
    audience: "Photographes d’oiseaux sur Mac ou PC Windows qui veulent savoir ce que SuperPicky fait de leurs fichiers, quels ordinateurs sont pris en charge, ce qu’il coûte et quelles affirmations sur la vitesse et la précision restent non confirmées.",
    readTime: "4 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis SuperPicky",
    targetKeywords: [
      "avis superpicky",
      "superpicky tri photos oiseaux",
      "superpicky mac",
      "superpicky windows",
      "logiciel tri photos oiseaux",
      "superpicky ou aftershoot"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky (version 5.1.0, publiée le 1er janvier 2027) est une application libre et gratuite qui note les photos d’oiseaux et nomme l’espèce sur votre propre Mac ou PC Windows.** Avant le premier tri, réglez « Organize by » : avec Bird ID, les photos vont dans des dossiers par espèce, sauf avec « Flat ».",
    quickAnswerTop: {
      fr: {
        question: "SuperPicky déplace-t-il ou modifie-t-il mes photos ?",
        answer: "Il peut les déplacer. Avec l’identification activée, la FAQ dit que les photos 2 et 3 étoiles vont dans des dossiers par espèce et celles à 1 étoile ou sans oiseau dans Other Birds, un RAW avec son JPEG. Les notes vont dans un fichier XMP à côté du RAW, l’original n’est pas modifié.",
        bullets: [
          "Gratuit, sans abonnement ni inscription, selon le site.",
          "Le Mac exige Apple silicon et macOS 15 ou plus récent ; les Mac Intel restent sur la version 4.6.",
          "Selon la FAQ, le programme d’installation Windows n’est pas signé, SmartScreen peut donc l’arrêter."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que SuperPicky ?",
        anchor: "what-is-superpicky"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration",
        anchor: "setup"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Alternatives",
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
            text: "SuperPicky est une application de bureau gratuite qui note un dossier de photos d’oiseaux (netteté, rendu), nomme l’espèce et écrit des étoiles pour Lightroom."
          },
          {
            type: "plain-terms",
            text: "Vous indiquez un dossier, l’application travaille sur votre ordinateur, les meilleures images remontent et les photos sans oiseau sont signalées."
          }
        ],
        items: [
          "Version : 5.1.0, publiée le 1er janvier 2027 ; la première ligne de code date de décembre 2023, selon le site.",
          "Plateformes : Mac Apple silicon et Windows 10 ou 11 en 64 bits ; la version 5.0 ne prend pas en charge les Mac Intel.",
          "Fichiers : le tri peut déplacer les photos dans des dossiers par espèce et par note ; le réglage Plat les laisse en place.",
          "Licence : le site, le fichier LICENSE et SKILL.md indiquent AGPL-3.0 ; le texte du README indique GPL-3.0.",
          "Éditeur : James Yu, photographe professionnel, avec plusieurs contributeurs cités dans le README."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé SuperPicky en pratique ; cet article repose sur des sources publiées. Les affirmations sur la qualité de notation et la vitesse viennent de l’auteur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer SuperPicky",
        content: "**Réglez Organiser par et sauvegardez le dossier avant le premier tri.**",
        items: [
          "Selon la [FAQ](https://superpicky.app/faq), avec l’identification activée, les photos notées sont déplacées dans des dossiers par espèce et un RAW suit son JPEG ; Organiser par Plat les note sur place et Réinitialiser les remet en place.",
          "Limite connue : la [version 5.0](https://superpicky.app/faq) ne prend pas en charge les Mac Intel, qui restent sur la série 4.6, et l’ancienne fenêtre 4.x avec son espace de recadrage a disparu.",
          "Prudence : le programme d’installation Windows n’est pas signé, et le [README](https://github.com/jamesphotography/SuperPicky#readme) place le modèle d’espèces BirdTrace sous CC BY-NC 4.0, une licence non commerciale ; vérifiez ses conditions si vous vendez vos photos.",
          "Alternatives : [Aftershoot](/fr/power-local-llm/aftershoot-review) pour une application payante de tri et de retouche, [darktable](/fr/power-local-llm/darktable-review) pour le développement RAW libre, [digiKam](/fr/power-local-llm/digikam-review) pour un catalogue gratuit."
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "Qu’est-ce que SuperPicky ?",
        content: [
          "**SuperPicky est une application de bureau qui trie des photos d’oiseaux avec des modèles d’IA locale et écrit le résultat dans vos fichiers.** Selon le [README](https://github.com/jamesphotography/SuperPicky#readme), elle repère l’oiseau sur chaque photo, vérifie la netteté de la tête et l’esthétique, lit le point de mise au point de l’appareil, nomme l’espèce, regroupe les rafales, signale les oiseaux en vol et attribue une à trois étoiles.",
          "Le code est public sur [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) ; son auteur, James Yu, est photographe professionnel. La [FAQ](https://superpicky.app/faq) décrit la version 5.0 comme une nouvelle application : l’affichage des photos a été refait, le déroulé du tri est inchangé."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**SuperPicky se télécharge gratuitement pour Mac et Windows sur le [site du projet](https://superpicky.app/#download) ou dans la [version GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0).**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Mac",
            "Comment l’obtenir": "Version complète, environ 460 Mo, Apple silicon, macOS 15 ou plus récent"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Version complète, environ 525 Mo, Windows 10 ou 11 en 64 bits"
          },
          {
            Option: "Édition Photo",
            "Comment l’obtenir": "Environ 24 Mo (Mac) / 17 Mo (Windows), simple visionneuse sans tri d’oiseaux ni modèles, Mac et Windows"
          },
          {
            Option: "Mac Intel",
            "Comment l’obtenir": "Non pris en charge en 5.x ; le site renvoie à la série 4.6"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[superpicky.app](https://superpicky.app/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        note: "Version examinée : 5.1.0, publiée le 1er janvier 2027 selon la version GitHub, soit la dernière mise à jour amont au moment de la vérification. Le premier tri sur Mac prend environ 30 à 40 secondes de plus pendant la préparation des modèles, selon la FAQ. Le programme d’installation Windows n’est pas signé."
      },
      setup: {
        id: "setup",
        title: "Configuration",
        content: [
          "**Réglez la gestion des fichiers avant le premier tri.** Ces étapes suivent la FAQ."
        ],
        numberedItems: [
          "Téléchargez la version pour votre système et installez-la.",
          "Ouvrez Réglages → Culling → Organizing & alerts et choisissez « Organize by » ; « Flat » note les photos sur place.",
          "Copiez un dossier de photos et lancez le premier tri sur la copie.",
          "Dans Lightroom, choisissez le jeu de libellés Lightroom Default ou Bridge Default, puis Metadata → Read Metadata from Files."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ces fonctions viennent du [README](https://github.com/jamesphotography/SuperPicky#readme) et de la [FAQ](https://superpicky.app/faq).**"
        ],
        items: [
          "**Notation par lot.** Les étoiles résultent de la mise en concurrence des photos d’un même lot, par quotas ; avec l’identification activée, le quota s’applique par espèce.",
          "**Identification des espèces.** Le modèle BirdTrace couvre plus de 10 000 espèces et ne compare qu’avec celles recensées dans la région choisie.",
          "**Vol et rafales.** Les oiseaux en vol sont signalés et les rafales regroupées.",
          "**Lightroom.** Étoiles, drapeaux et étiquettes de couleur vont dans le fichier ou un fichier XMP ; dans Lightroom, on les lit avec Lire les métadonnées du fichier.",
          "**Navigateur de résultats.** Grille de vignettes, filtres par espèce, mise au point et vol, comparaison et notation par lot.",
          "**Ligne de commande.** Le site propose une référence CLI pour des exécutions scriptées.",
          "**Nouveau en 5.1.** Une vue « Tree of Life » (ex-Portfolio & Atlas), le changement d’espèce d’une photo et la sélection de plusieurs dossiers."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Windows SmartScreen bloque l’installateur non signé : si le fichier vient de la version officielle, choisissez « Informations complémentaires » puis « Exécuter quand même ».",
          "Lightroom n’affiche pas les notes : lisez les métadonnées depuis les fichiers.",
          "Les libellés de couleur sont faux : choisissez le jeu Lightroom Default ou Bridge Default.",
          "Le premier tri sur Mac prend environ 30 à 40 secondes de plus, le temps de préparer les modèles.",
          "Photos déplacées dans des dossiers : la fonction Reset les remet en place."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la FAQ, le tri et l’identification s’exécutent sur votre ordinateur, fonctionnent hors ligne et aucune photo n’est envoyée.** L’application n’envoie que des statistiques d’usage anonymes (version, système, langue et un identifiant aléatoire qui change chaque jour, jamais de photos ni de chemins), désactivables dans Réglages, À propos. Les notes de version ajoutent qu’elle cherche une nouvelle version une fois au démarrage et ne télécharge rien d’elle-même."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l’éditeur, pas des résultats d’audit. La FAQ ne dit pas si les listes régionales eBird et les données de rareté sont incluses ou téléchargées. Aucune politique de confidentialité n’a été trouvée sur le site."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Photographes d’oiseaux avec des milliers de RAW** qui veulent un premier tri gratuit et des notes lisibles par Lightroom.",
          "**Ceux qui sauvegardent leurs originaux** et acceptent un outil capable de déplacer des fichiers.",
          "**Utilisateurs de Mac Apple silicon et de Windows** prêts à accepter un programme d’installation Windows non signé."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Aftershoot](/fr/power-local-llm/aftershoot-review)",
            Plateformes: "Mac, Windows",
            "Prix / licence": "Abonnement payant / code fermé",
            "Différence principale": "Tri, retouche et édition photo dans une seule application"
          },
          {
            Application: "[darktable](/fr/power-local-llm/darktable-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Développeur RAW et gestionnaire de photos avec IA locale optionnelle pour masques et débruitage"
          },
          {
            Application: "[digiKam](/fr/power-local-llm/digikam-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-2.0 ou ultérieure",
            "Différence principale": "Catalogue et éditeur de photos avec étiquetage par IA sur votre matériel"
          }
        ],
        note: "Vérifiez plateformes, prix et licence actuels sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "SuperPicky est-il vraiment gratuit ?",
            a: "Oui, selon le site : aucun prix, aucun abonnement, aucune inscription, et tout le code est public. Le README cite des modèles tiers avec leurs propres licences, dont un non commercial."
          },
          {
            q: "SuperPicky fonctionne-t-il avec Lightroom ?",
            a: "Il écrit étoiles, drapeaux et étiquettes de couleur dans le fichier ou un fichier XMP. Les photos déjà dans Lightroom demandent Métadonnées, Lire les métadonnées du fichier ; un module pour Lightroom Classic peut nommer une espèce."
          },
          {
            q: "Puis-je annuler un tri ?",
            a: "La FAQ décrit une fonction Réinitialiser qui remet les photos à leur place et efface les notes et drapeaux écrits par SuperPicky ; les espèces confirmées sont conservées."
          },
          {
            q: "Fonctionne-t-il sur un ancien Mac Intel ?",
            a: "Pas avec la version 5.x. Le site conseille aux propriétaires de Mac Intel de rester sur la série 4.6."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "SuperPicky est une façon gratuite et activement publiée de trier de grandes séries de photos d’oiseaux sur votre ordinateur, avec des notes que Lightroom sait lire. À peser : le déplacement de fichiers, l’absence de prise en charge des Mac Intel, le programme d’installation Windows non signé et un modèle d’espèces sous licence non commerciale. Essayez-le d’abord sur la copie d’un dossier."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de SuperPicky](https://superpicky.app/)",
          "[FAQ de SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Version 5.1.0](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[Fichier LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Aftershoot](/fr/power-local-llm/aftershoot-review) — une application payante de tri et de retouche.",
          "[darktable](/fr/power-local-llm/darktable-review) — développement RAW libre avec IA locale optionnelle.",
          "[digiKam](/fr/power-local-llm/digikam-review) — un catalogue photo gratuit avec étiquetage par IA.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    theme: "Image & Video Generation",
    title: "SuperPicky a fondo: selecciona fotos de aves e identifica",
    seoTitle: "SuperPicky a fondo: selecciona fotos de aves e identifica",
    intro: "SuperPicky es una app gratuita para seleccionar fotos de aves en Mac y Windows, creada por el fotógrafo James Yu. Sus modelos de valoración y de especies se ejecutan en tu propio equipo. Con Bird ID, según las [FAQ](https://superpicky.app/faq), las fotos puntuadas pasan a carpetas por especie salvo que elijas «Flat».",
    metaDescription: "SuperPicky: app gratuita para Mac y Windows que puntúa fotos de aves e identifica especies en tu ordenador. Versión 5.1.0, ajustes y requisitos.",
    twitterDescription: "SuperPicky: app gratuita para Mac y Windows que puntúa fotos de aves e identifica especies en tu ordenador. Versión 5.1.0, ajustes y requisitos.",
    audience: "Fotógrafos de aves con Mac o PC con Windows que quieren saber qué hace SuperPicky con sus archivos, qué equipos admite, cuánto cuesta y qué afirmaciones sobre velocidad y precisión siguen sin confirmar.",
    readTime: "4 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de SuperPicky",
    targetKeywords: [
      "reseña superpicky",
      "superpicky seleccionar fotos de aves",
      "superpicky mac",
      "superpicky windows",
      "software para seleccionar fotos de aves",
      "superpicky vs aftershoot"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky (versión 5.1.0, publicada el 1 de enero de 2027) es una app gratuita y de código abierto que valora fotos de aves y nombra la especie en tu propio Mac o PC con Windows.** Antes de la primera selección, ajusta «Organize by»: con Bird ID las fotos pasan a carpetas por especie salvo que elijas «Flat».",
    quickAnswerTop: {
      es: {
        question: "¿SuperPicky mueve o cambia mis fotos?",
        answer: "Puede moverlas. Con la identificación de aves activada, la FAQ dice que las fotos de 2 y 3 estrellas van a carpetas por especie y las de 1 estrella o sin ave a Other Birds, un RAW junto con su JPEG. Las valoraciones se guardan en un archivo XMP junto al RAW; el original no se toca.",
        bullets: [
          "Gratis, sin suscripción ni registro, según el sitio.",
          "El Mac necesita Apple silicon y macOS 15 o posterior; los Mac Intel se quedan en la versión 4.6.",
          "Según la FAQ, el instalador de Windows no está firmado, así que SmartScreen puede detenerlo."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es SuperPicky?",
        anchor: "what-is-superpicky"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Configuración",
        anchor: "setup"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Alternativas",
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
            text: "SuperPicky es una app de escritorio gratuita que puntúa una carpeta de fotos de aves por nitidez y estética, nombra la especie y escribe estrellas para Lightroom."
          },
          {
            type: "plain-terms",
            text: "Eliges una carpeta, la app trabaja en tu equipo, las mejores imágenes suben y las fotos sin ave quedan marcadas."
          }
        ],
        items: [
          "Versión: 5.1.0, publicada el 1 de enero de 2027; la primera línea de código es de diciembre de 2023, según el sitio.",
          "Plataformas: Mac con Apple silicon y Windows 10 u 11 de 64 bits; la versión 5.0 no admite Mac Intel.",
          "Archivos: el filtrado puede mover fotos a carpetas por especie y valoración; el ajuste Plano las deja donde están.",
          "Licencia: el sitio, el archivo LICENSE y SKILL.md indican AGPL-3.0; el texto del README indica GPL-3.0.",
          "Autor: James Yu, fotógrafo profesional, con varios colaboradores citados en el README."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado SuperPicky en la práctica; esta reseña se basa en fuentes publicadas. Las afirmaciones sobre calidad y velocidad son del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar SuperPicky",
        content: "**Ajusta Organizar por y haz una copia de la carpeta antes de la primera pasada.**",
        items: [
          "Según la [FAQ](https://superpicky.app/faq), con la identificación de aves activada las fotos valoradas se mueven a carpetas por especie y un RAW viaja con su JPEG; Organizar por Plano las valora en su sitio y Restablecer las devuelve.",
          "Límite conocido: la [versión 5.0](https://superpicky.app/faq) no admite Mac Intel, que siguen en la serie 4.6, y se eliminaron la ventana 4.x y su espacio de recorte.",
          "Cuidado: el instalador de Windows no está firmado, y el [README](https://github.com/jamesphotography/SuperPicky#readme) indica que el modelo de especies BirdTrace tiene licencia CC BY-NC 4.0, no comercial; revisa sus condiciones si vendes tus fotos.",
          "Alternativas: [Aftershoot](/es/power-local-llm/aftershoot-review) como app de pago para seleccionar y editar, [darktable](/es/power-local-llm/darktable-review) para revelado RAW libre, [digiKam](/es/power-local-llm/digikam-review) como catálogo gratuito."
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "¿Qué es SuperPicky?",
        content: [
          "**SuperPicky es una app de escritorio que selecciona fotos de aves con modelos de IA local y escribe el resultado en tus archivos.** Según el [README](https://github.com/jamesphotography/SuperPicky#readme), encuentra el ave en cada foto, comprueba la nitidez de la cabeza y la estética, lee dónde cayó el punto de enfoque, nombra la especie, agrupa ráfagas, marca las fotos en vuelo y da de una a tres estrellas.",
          "El código es público en [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) y su autor, James Yu, es fotógrafo profesional. La [FAQ](https://superpicky.app/faq) describe la versión 5.0 como una app nueva: se rehízo la visualización de fotos y el flujo de selección no cambia."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**SuperPicky se descarga gratis para Mac y Windows desde el [sitio del proyecto](https://superpicky.app/#download) o la [versión de GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0).**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "Versión completa, unos 460 MB, Apple silicon, macOS 15 o posterior"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Versión completa, unos 525 MB, Windows 10 u 11 de 64 bits"
          },
          {
            "Opción": "Edición Photo",
            "Cómo conseguirlo": "Unos 24 MB (Mac) / 17 MB (Windows), solo visor sin selección de aves ni modelos, Mac y Windows"
          },
          {
            "Opción": "Mac Intel",
            "Cómo conseguirlo": "No admitido en 5.x; el sitio remite a la serie 4.6"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        note: "Versión revisada: 5.1.0, publicada el 1 de enero de 2027 según la versión de GitHub, que es la última actualización del proyecto en el momento de la comprobación. La primera pasada en Mac tarda unos 30 a 40 segundos más mientras se preparan los modelos, según la FAQ. El instalador de Windows no está firmado."
      },
      setup: {
        id: "setup",
        title: "Configuración",
        content: [
          "**Decide qué pasa con los archivos antes de la primera selección.** Los pasos siguen las FAQ."
        ],
        numberedItems: [
          "Descarga la versión para tu sistema e instálala.",
          "Abre Ajustes → Culling → Organizing & alerts y elige «Organize by»; «Flat» puntúa las fotos en su sitio.",
          "Copia una carpeta de fotos y haz la primera selección sobre la copia.",
          "En Lightroom, elige el conjunto de etiquetas Lightroom Default o Bridge Default y usa Metadata → Read Metadata from Files."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estas funciones proceden del [README](https://github.com/jamesphotography/SuperPicky#readme) y de la [FAQ](https://superpicky.app/faq).**"
        ],
        items: [
          "**Valoración por lote.** Las estrellas salen de la competencia entre las fotos de un mismo lote, por cuotas; con la identificación activada, la cuota se aplica por especie.",
          "**Identificación de especies.** El modelo BirdTrace cubre más de 10 000 especies y solo compara con las registradas en la región que eliges.",
          "**Vuelo y ráfagas.** Las aves en vuelo se marcan y las ráfagas se agrupan.",
          "**Lightroom.** Estrellas, banderas y etiquetas de color van al archivo o a un archivo XMP; en Lightroom se leen con Leer metadatos del archivo.",
          "**Visor de resultados.** Cuadrícula de miniaturas, filtros por especie, enfoque y vuelo, comparación y valoración por lotes.",
          "**Línea de comandos.** El sitio incluye una referencia de CLI para ejecuciones con scripts.",
          "**Novedades de 5.1.** Una vista «Tree of Life» (antes Portfolio & Atlas), cambio de la especie de una foto y selección de varias carpetas a la vez."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "Windows SmartScreen frena el instalador sin firmar: si el archivo viene de la versión oficial, elige «Más información» y «Ejecutar de todas formas».",
          "Lightroom no muestra las puntuaciones: lee los metadatos desde los archivos.",
          "Las etiquetas de color salen mal: cambia el conjunto a Lightroom Default o Bridge Default.",
          "La primera selección en Mac tarda unos 30 a 40 segundos más mientras se preparan los modelos.",
          "Fotos movidas a carpetas: la función Reset las devuelve."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la FAQ, el filtrado y la identificación se ejecutan en tu equipo, funcionan sin conexión y las fotos no se suben.** La app solo envía estadísticas de uso anónimas (versión, sistema, idioma y un ID aleatorio que cambia a diario, nunca fotos ni rutas), que se pueden desactivar en Ajustes, Acerca de. Las notas de la versión añaden que comprueba una vez al arrancar si hay una versión nueva y no descarga nada por sí sola."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor, no resultados de una auditoría. La FAQ no aclara si las listas regionales de eBird y los datos de rareza vienen incluidos o se descargan. No se encontró una política de privacidad en el sitio."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Fotógrafos de aves con miles de RAW** que quieren una primera selección gratuita y valoraciones que Lightroom pueda leer.",
          "**Quien tiene copias de los originales** y acepta una herramienta que puede mover archivos.",
          "**Usuarios de Mac con Apple silicon y de Windows** que aceptan un instalador de Windows sin firmar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Aftershoot](/es/power-local-llm/aftershoot-review)",
            Plataformas: "Mac, Windows",
            "Precio / licencia": "Suscripción de pago / código cerrado",
            "Diferencia principal": "Selección, edición y retoque de fotos en una sola app"
          },
          {
            App: "[darktable](/es/power-local-llm/darktable-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Revelador RAW y organizador de fotos con IA local opcional para máscaras y reducción de ruido"
          },
          {
            App: "[digiKam](/es/power-local-llm/digikam-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-2.0 o posterior",
            "Diferencia principal": "Catálogo y editor de fotos con etiquetado por IA en tu propio equipo"
          }
        ],
        note: "Consulta plataformas, precio y licencia actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿SuperPicky es realmente gratis?",
            a: "Sí, según el sitio: sin precio, sin suscripción y sin registro, con todo el código público. El README cita modelos de terceros con licencias propias, uno de ellos no comercial."
          },
          {
            q: "¿Funciona SuperPicky con Lightroom?",
            a: "Escribe estrellas, banderas y etiquetas de color en el archivo o en un archivo XMP. Las fotos que ya están en Lightroom requieren Metadatos, Leer metadatos del archivo; un complemento para Lightroom Classic puede nombrar una especie."
          },
          {
            q: "¿Puedo deshacer una selección?",
            a: "La FAQ describe una función Restablecer que devuelve las fotos a su sitio y borra las valoraciones y banderas que escribió SuperPicky; las especies confirmadas se conservan."
          },
          {
            q: "¿Funciona en un Mac Intel antiguo?",
            a: "No con la versión 5.x. El sitio recomienda a quienes tienen un Mac Intel quedarse en la serie 4.6."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "SuperPicky es una forma gratuita y con publicaciones activas de seleccionar grandes sesiones de fotos de aves en tu equipo, con valoraciones que Lightroom puede leer. Conviene sopesar el movimiento de archivos, la falta de soporte para Mac Intel, el instalador de Windows sin firmar y un modelo de especies con licencia no comercial. Pruébalo primero con la copia de una carpeta."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de SuperPicky](https://superpicky.app/)",
          "[FAQ de SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Versión 5.1.0](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[Archivo LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Aftershoot](/es/power-local-llm/aftershoot-review) — una app de pago para seleccionar y editar.",
          "[darktable](/es/power-local-llm/darktable-review) — revelado RAW libre con IA local opcional.",
          "[digiKam](/es/power-local-llm/digikam-review) — un catálogo de fotos gratuito con etiquetado por IA.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    theme: "Image & Video Generation",
    title: "SuperPicky em análise: seleção de fotos de aves grátis",
    seoTitle: "SuperPicky em análise: seleção de fotos de aves grátis",
    intro: "O SuperPicky é um app gratuito para selecionar fotos de aves no Mac e no Windows, criado pelo fotógrafo James Yu. Os modelos de avaliação e de espécies rodam no seu próprio computador. Com o Bird ID, segundo o [FAQ](https://superpicky.app/faq), as fotos avaliadas vão para pastas por espécie, a menos que escolha “Flat”.",
    metaDescription: "SuperPicky: app gratuito para Mac e Windows que avalia fotos de aves e identifica espécies no seu computador. Versão 5.1.0, ajustes e requisitos.",
    twitterDescription: "SuperPicky: app gratuito para Mac e Windows que avalia fotos de aves e identifica espécies no seu computador. Versão 5.1.0, ajustes e requisitos.",
    audience: "Fotógrafos de aves com Mac ou PC Windows que querem saber o que o SuperPicky faz com seus arquivos, quais computadores ele aceita, quanto custa e quais afirmações de velocidade e precisão continuam sem confirmação.",
    readTime: "4 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do SuperPicky",
    targetKeywords: [
      "análise superpicky",
      "superpicky selecionar fotos de aves",
      "superpicky mac",
      "superpicky windows",
      "software para selecionar fotos de aves",
      "superpicky vs aftershoot"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**O SuperPicky (versão 5.1.0, publicada em 1º de janeiro de 2027) é um app gratuito e de código aberto que avalia fotos de aves e nomeia a espécie no seu próprio Mac ou PC com Windows.** Antes da primeira seleção, ajuste “Organize by”: com o Bird ID, as fotos vão para pastas por espécie, a menos que escolha “Flat”.",
    quickAnswerTop: {
      pt: {
        question: "O SuperPicky move ou altera minhas fotos?",
        answer: "Pode movê-las. Com a identificação de aves ativada, a FAQ diz que as fotos de 2 e 3 estrelas vão para pastas por espécie e as de 1 estrela ou sem ave para Other Birds, um RAW junto com o JPEG. As avaliações ficam em um arquivo XMP ao lado do RAW; o original não é alterado.",
        bullets: [
          "Gratuito, sem assinatura nem cadastro, segundo o site.",
          "O Mac exige Apple silicon e macOS 15 ou mais recente; Macs Intel ficam na versão 4.6.",
          "Segundo a FAQ, o instalador do Windows não é assinado, então o SmartScreen pode bloqueá-lo."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o SuperPicky?",
        anchor: "what-is-superpicky"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Configuração",
        anchor: "setup"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Alternativas",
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
        label: "Leitura relacionada",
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
            text: "O SuperPicky é um app de desktop gratuito que pontua uma pasta de fotos de aves por nitidez e estética, nomeia a espécie e grava estrelas para o Lightroom."
          },
          {
            type: "plain-terms",
            text: "Você escolhe uma pasta, o app trabalha no seu computador, as melhores imagens sobem e as fotos sem ave são marcadas."
          }
        ],
        items: [
          "Versão: 5.1.0, publicada em 1º de janeiro de 2027; a primeira linha de código é de dezembro de 2023, segundo o site.",
          "Plataformas: Macs com Apple silicon e Windows 10 ou 11 de 64 bits; a versão 5.0 não aceita Macs Intel.",
          "Arquivos: a seleção pode mover fotos para pastas por espécie e nota; a opção Plano as mantém no lugar.",
          "Licença: o site, o arquivo LICENSE e o SKILL.md indicam AGPL-3.0; o texto do README indica GPL-3.0.",
          "Autor: James Yu, fotógrafo profissional, com vários colaboradores citados no README."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o SuperPicky na prática; esta análise se baseia em fontes publicadas. As afirmações sobre qualidade e velocidade são do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o SuperPicky",
        content: "**Ajuste Organizar por e faça backup da pasta antes da primeira rodada.**",
        items: [
          "Segundo a [FAQ](https://superpicky.app/faq), com a identificação de aves ativada as fotos avaliadas são movidas para pastas por espécie e um RAW vai junto com o JPEG; Organizar por Plano avalia no lugar e Redefinir as devolve.",
          "Limite conhecido: a [versão 5.0](https://superpicky.app/faq) não aceita Macs Intel, que ficam na série 4.6, e a antiga janela 4.x com seu espaço de recorte foi removida.",
          "Cuidado: o instalador do Windows não é assinado, e o [README](https://github.com/jamesphotography/SuperPicky#readme) lista o modelo de espécies BirdTrace sob CC BY-NC 4.0, licença não comercial; confira os termos se você vende suas fotos.",
          "Alternativas: [Aftershoot](/pt/power-local-llm/aftershoot-review) como app pago de seleção e edição, [darktable](/pt/power-local-llm/darktable-review) para revelação RAW livre, [digiKam](/pt/power-local-llm/digikam-review) como catálogo gratuito."
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "O que é o SuperPicky?",
        content: [
          "**O SuperPicky é um app de desktop que seleciona fotos de aves com modelos de IA local e grava o resultado nos seus arquivos.** Segundo o [README](https://github.com/jamesphotography/SuperPicky#readme), ele encontra a ave em cada foto, verifica a nitidez da cabeça e a estética, lê onde caiu o ponto de foco, nomeia a espécie, agrupa rajadas, marca fotos em voo e dá de uma a três estrelas.",
          "O código é público em [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) e o autor, James Yu, é fotógrafo profissional. A [FAQ](https://superpicky.app/faq) descreve a versão 5.0 como um app novo: a visualização de fotos foi refeita e o fluxo de seleção continua o mesmo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O SuperPicky é um download gratuito para Mac e Windows no [site do projeto](https://superpicky.app/#download) ou na [versão do GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0).**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Mac",
            "Como obter": "Versão completa, cerca de 460 MB, Apple silicon, macOS 15 ou mais recente"
          },
          {
            "Opção": "Windows",
            "Como obter": "Versão completa, cerca de 525 MB, Windows 10 ou 11 de 64 bits"
          },
          {
            "Opção": "Edição Photo",
            "Como obter": "Cerca de 24 MB (Mac) / 17 MB (Windows), apenas visualizador sem seleção de aves nem modelos, Mac e Windows"
          },
          {
            "Opção": "Mac Intel",
            "Como obter": "Não aceito na 5.x; o site indica a série 4.6"
          },
          {
            "Opção": "Site",
            "Como obter": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        note: "Versão analisada: 5.1.0, publicada em 1º de janeiro de 2027 segundo a versão do GitHub, que é a atualização mais recente do projeto na data da verificação. A primeira rodada no Mac leva cerca de 30 a 40 segundos a mais enquanto os modelos são preparados, segundo a FAQ. O instalador do Windows não é assinado."
      },
      setup: {
        id: "setup",
        title: "Configuração",
        content: [
          "**Defina o que acontece com os arquivos antes da primeira seleção.** Os passos seguem o FAQ."
        ],
        numberedItems: [
          "Baixe a versão para o seu sistema e instale.",
          "Abra Configurações → Culling → Organizing & alerts e escolha “Organize by”; “Flat” avalia as fotos no lugar.",
          "Copie uma pasta de fotos e faça a primeira seleção na cópia.",
          "No Lightroom, escolha o conjunto de rótulos Lightroom Default ou Bridge Default e use Metadata → Read Metadata from Files."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estes recursos vêm do [README](https://github.com/jamesphotography/SuperPicky#readme) e da [FAQ](https://superpicky.app/faq).**"
        ],
        items: [
          "**Avaliação por lote.** As estrelas saem da competição entre as fotos do mesmo lote, por cotas; com a identificação ativada, a cota vale por espécie.",
          "**Identificação de espécies.** O modelo BirdTrace cobre mais de 10.000 espécies e compara apenas com as registradas na região escolhida.",
          "**Voo e rajadas.** Aves em voo são marcadas e as rajadas, agrupadas.",
          "**Lightroom.** Estrelas, sinalizadores e rótulos de cor vão para o arquivo ou para um arquivo XMP; no Lightroom, leia com Ler metadados do arquivo.",
          "**Navegador de resultados.** Grade de miniaturas, filtros por espécie, foco e voo, comparação e avaliação em lote.",
          "**Linha de comando.** O site traz uma referência de CLI para execuções por script.",
          "**Novidades da 5.1.** Uma vista “Tree of Life” (antes Portfolio & Atlas), troca da espécie de uma foto e seleção de várias pastas de uma vez."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "O Windows SmartScreen bloqueia o instalador sem assinatura: se o arquivo veio do release oficial, escolha “Mais informações” e “Executar assim mesmo”.",
          "O Lightroom não mostra as avaliações: leia os metadados dos arquivos.",
          "Os rótulos de cor estão errados: mude o conjunto para Lightroom Default ou Bridge Default.",
          "A primeira seleção no Mac leva cerca de 30 a 40 segundos a mais enquanto os modelos são preparados.",
          "Fotos movidas para pastas: a função Reset as devolve."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a FAQ, a seleção e a identificação rodam no seu computador, funcionam offline e as fotos não são enviadas.** O app envia apenas estatísticas de uso anônimas (versão, sistema, idioma e um ID aleatório que muda todo dia, nunca fotos nem caminhos), que podem ser desligadas em Configurações, Sobre. As notas da versão acrescentam que ele verifica uma vez na inicialização se há versão nova e não baixa nada sozinho."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor, não resultados de auditoria. A FAQ não diz se as listas regionais do eBird e os dados de raridade vêm incluídos ou são baixados. Nenhuma política de privacidade foi encontrada no site."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Fotógrafos de aves com milhares de RAW** que querem uma primeira triagem gratuita e avaliações que o Lightroom consiga ler.",
          "**Quem mantém backup dos originais** e aceita uma ferramenta que pode mover arquivos.",
          "**Usuários de Mac com Apple silicon e de Windows** que aceitam um instalador do Windows sem assinatura."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Aftershoot](/pt/power-local-llm/aftershoot-review)",
            Plataformas: "Mac, Windows",
            "Preço / licença": "Assinatura paga / código fechado",
            "Principal diferença": "Seleção, edição e retoque de fotos em um só app"
          },
          {
            App: "[darktable](/pt/power-local-llm/darktable-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / GPL-3.0",
            "Principal diferença": "Revelador RAW e organizador de fotos com IA local opcional para máscaras e redução de ruído"
          },
          {
            App: "[digiKam](/pt/power-local-llm/digikam-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / GPL-2.0 ou posterior",
            "Principal diferença": "Catálogo e editor de fotos com etiquetagem por IA no seu próprio hardware"
          }
        ],
        note: "Confira plataformas, preço e licença atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O SuperPicky é realmente gratuito?",
            a: "Sim, segundo o site: sem preço, sem assinatura e sem cadastro, com todo o código público. O README cita modelos de terceiros com licenças próprias, um deles não comercial."
          },
          {
            q: "O SuperPicky funciona com o Lightroom?",
            a: "Ele grava estrelas, sinalizadores e rótulos de cor no arquivo ou em um arquivo XMP. Fotos que já estão no Lightroom precisam de Metadados, Ler metadados do arquivo; um plug-in para o Lightroom Classic pode nomear uma espécie."
          },
          {
            q: "Posso desfazer uma seleção?",
            a: "A FAQ descreve uma função Redefinir que devolve as fotos ao lugar de origem e apaga as avaliações e sinalizadores gravados pelo SuperPicky; as espécies confirmadas são mantidas."
          },
          {
            q: "Roda em um Mac Intel antigo?",
            a: "Não com a versão 5.x. O site orienta quem tem Mac Intel a ficar na série 4.6."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O SuperPicky é uma forma gratuita e com lançamentos ativos de selecionar grandes sessões de fotos de aves no seu computador, com avaliações que o Lightroom consegue ler. Pesam a movimentação de arquivos, a falta de suporte a Macs Intel, o instalador do Windows sem assinatura e um modelo de espécies sob licença não comercial. Experimente primeiro com a cópia de uma pasta."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do SuperPicky](https://superpicky.app/)",
          "[FAQ do SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Versão 5.1.0](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[Arquivo LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Aftershoot](/pt/power-local-llm/aftershoot-review) — um app pago de seleção e edição.",
          "[darktable](/pt/power-local-llm/darktable-review) — revelação RAW livre com IA local opcional.",
          "[digiKam](/pt/power-local-llm/digikam-review) — um catálogo de fotos gratuito com etiquetagem por IA.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    theme: "Image & Video Generation",
    title: "SuperPickyレビュー：鳥写真の選別と種の判定",
    seoTitle: "SuperPickyレビュー：鳥写真の選別と種の判定",
    intro: "SuperPickyは、写真家James Yu氏によるMac／Windows向けの無料の野鳥写真選別アプリです。評価と鳥種判定のモデルは自分のパソコン上で動きます。Bird IDがオンの場合、[FAQ](https://superpicky.app/faq)によると「Flat」を選ばない限り、評価された写真は種ごとのフォルダーに移動します。",
    metaDescription: "SuperPickyは鳥の写真を評価し種を判定する、Mac・Windows向け無料アプリ。処理は手元のPCで実行。バージョン5.1.0の設定と動作環境。",
    twitterDescription: "SuperPickyは鳥の写真を評価し種を判定する、Mac・Windows向け無料アプリ。処理は手元のPCで実行。バージョン5.1.0の設定と動作環境。",
    audience: "MacまたはWindowsで野鳥を撮る人のうち、SuperPickyがファイルをどう扱うか、対応機種、費用、速度や精度の主張のうち未確認の点を知りたい方。",
    readTime: "4分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "SuperPicky レビュー",
    targetKeywords: [
      "superpicky レビュー",
      "superpicky 野鳥 写真 選別",
      "superpicky mac",
      "superpicky windows",
      "野鳥写真 選別 ソフト",
      "superpicky aftershoot 比較"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky（バージョン5.1.0、2027年1月1日公開）は、野鳥写真を評価して鳥種を判定する無料のオープンソースアプリで、お使いのMacまたはWindows上で動きます。**最初の選別の前に「Organize by」を設定してください。Bird IDがオンの場合、「Flat」を選ばない限り写真は種ごとのフォルダーに移動します。",
    quickAnswerTop: {
      ja: {
        question: "SuperPickyは写真を移動したり変更したりしますか？",
        answer: "移動することがあります。FAQによると、鳥種判定をオンにすると2～3つ星の写真は鳥種フォルダーへ、1つ星や鳥なしの写真はOther Birdsへ、RAWはJPEGと一緒に移ります。評価はRAWの隣のXMPファイルに書かれ、元ファイルには触れません。",
        bullets: [
          "公式サイトによると無料で、購読も登録も不要です。",
          "MacはApple siliconとmacOS 15以降が必要で、Intel Macはバージョン4.6系のままです。",
          "FAQによると、Windows版インストーラーはコード署名がなく、SmartScreenが止めることがあります。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "SuperPickyとは",
        anchor: "what-is-superpicky"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ",
        anchor: "setup"
      },
      {
        label: "機能",
        anchor: "key-features"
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "代替アプリ",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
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
            text: "SuperPickyは、野鳥写真のフォルダーを鮮明さと見栄えで採点し、鳥種を判定してLightroom向けの星評価を書き込む無料のデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "フォルダーを指定すると自分のパソコン上で処理され、良い写真が上位に上がり、鳥の写っていない写真には印が付きます。"
          }
        ],
        items: [
          "バージョン：5.1.0（2027年1月1日公開）。公式サイトによると最初のコードは2023年12月です。",
          "対応：Apple silicon搭載Macと64ビットのWindows 10／11。5.0はIntel Macに対応しません。",
          "ファイル：選別で写真が鳥種・評価別のフォルダーへ移動することがあり、「フラット」なら元の場所に残ります。",
          "ライセンス：公式サイト、LICENSEファイル、SKILL.mdはAGPL-3.0、READMEの本文はGPL-3.0と記載しています。",
          "作者：プロ写真家のJames Yu氏。READMEに他の協力者も記載されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはSuperPickyを実機で検証していません。このレビューは公開情報に基づいています。評価の精度や速度に関する数値は開発者の公表値です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SuperPickyをインストールする前に",
        content: "**初回の選別の前に「整理方法」を設定し、フォルダーをバックアップしてください。**",
        items: [
          "[FAQ](https://superpicky.app/faq)によると、鳥種判定をオンにすると評価した写真が鳥種フォルダーへ移動し、RAWはJPEGと一緒に動きます。整理方法を「フラット」にすれば元の場所で評価され、リセットで元に戻せます。",
          "既知の制限：[バージョン5.0](https://superpicky.app/faq)はIntel Macに対応せず、Intel Macは4.6系のままです。旧4.xのウィンドウと切り抜き作業スペースはなくなりました。",
          "注意点：Windows版インストーラーは未署名です。また[README](https://github.com/jamesphotography/SuperPicky#readme)は鳥種モデルBirdTraceを非商用のCC BY-NC 4.0と記載しているため、写真を販売する方は条件を確認してください。",
          "代替候補：有料の選別・編集アプリは[Aftershoot](/ja/power-local-llm/aftershoot-review)、無料のRAW現像は[darktable](/ja/power-local-llm/darktable-review)、無料のカタログは[digiKam](/ja/power-local-llm/digikam-review)。"
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "SuperPickyとは",
        content: [
          "**SuperPickyは、ローカルAIモデルで野鳥写真を選別し、結果をファイルに書き込むデスクトップアプリです。** [README](https://github.com/jamesphotography/SuperPicky#readme)によると、各写真から鳥を見つけ、頭部の鮮明さと美的評価を調べ、カメラのピント位置を読み取り、鳥種を判定し、連写をまとめ、飛翔を判別して、1～3つ星を付けます。",
          "コードは[jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky)で公開されており、作者のJames Yu氏はプロの写真家です。[FAQ](https://superpicky.app/faq)は5.0を新しいアプリと説明しており、写真の閲覧部分が作り直され、選別の流れは変わっていません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**SuperPickyはMac／Windows向けに[公式サイト](https://superpicky.app/#download)または[GitHubのリリース](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)から無料でダウンロードできます。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Mac",
            "入手方法": "フル版、約460 MB、Apple silicon、macOS 15以降"
          },
          {
            "項目": "Windows",
            "入手方法": "フル版、約525 MB、64ビットのWindows 10／11"
          },
          {
            "項目": "Photo版",
            "入手方法": "約24 MB (Mac) / 17 MB (Windows)、鳥の選別とモデルなしの閲覧専用、Mac／Windows"
          },
          {
            "項目": "Intel Mac",
            "入手方法": "5.xは非対応。公式サイトは4.6系を案内"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/jamesphotography/SuperPicky)（AGPL-3.0）"
          }
        ],
        note: "確認したバージョン：5.1.0。GitHubのリリースによると2027年1月1日公開で、確認時点で最新のアップストリーム更新です。FAQによると、Macでは初回の選別にモデルの準備で約30～40秒余計にかかります。Windows版インストーラーは未署名です。"
      },
      setup: {
        id: "setup",
        title: "セットアップ",
        content: [
          "**最初の選別の前にファイルの扱いを設定します。** 手順はFAQに沿っています。"
        ],
        numberedItems: [
          "お使いのOS向けの版をダウンロードしてインストールします。",
          "「Settings → Culling → Organizing & alerts」で「Organize by」を選びます。「Flat」なら写真はその場で評価されます。",
          "写真フォルダーを1つコピーし、コピーで最初の選別を実行します。",
          "Lightroomではカラーラベルセットを「Lightroom Default」か「Bridge Default」にして、「Metadata → Read Metadata from Files」を実行します。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下の機能は[README](https://github.com/jamesphotography/SuperPicky#readme)と[FAQ](https://superpicky.app/faq)の記載です。**"
        ],
        items: [
          "**バッチ内評価。** 星は同じバッチ内で写真同士を競わせて配分され、鳥種判定オンでは鳥種ごとに配分します。",
          "**鳥種判定。** BirdTraceモデルは1万種超に対応し、選んだ地域で記録のある種だけと照合します。",
          "**飛翔と連写。** 飛翔中の鳥に印を付け、連写をまとめます。",
          "**Lightroom連携。** 星、フラグ、カラーラベルをファイルまたはXMPに書き込み、Lightroomでは「ファイルからメタデータを読み込む」で反映します。",
          "**結果ブラウザー。** サムネイル一覧、鳥種・ピント・飛翔での絞り込み、比較表示、一括評価。",
          "**コマンドライン。** スクリプト実行向けのCLIリファレンスが公式サイトにあります。",
          "**5.1の新機能。**「Tree of Life」ビュー（旧Portfolio & Atlas）、写真の種の変更、複数フォルダーの同時選択。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "未署名のインストーラーがWindows SmartScreenに止められる：公式リリースから入手したファイルなら「詳細情報」→「実行」を選びます。",
          "Lightroomに評価が表示されない：ファイルからメタデータを読み込みます。",
          "カラーラベルがおかしい：カラーラベルセットを「Lightroom Default」か「Bridge Default」に切り替えます。",
          "Macの初回選別はモデルの準備で約30〜40秒長くかかります。",
          "写真がフォルダーに移動した：Reset機能で元に戻せます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**FAQによると、選別と鳥種判定は自分のコンピューター上で行われ、オフラインでも動き、写真はアップロードされません。** 送信するのは匿名の利用統計（バージョン、OS、言語、毎日変わるランダムID。写真やパスは含まない）だけで、設定の「情報」でオフにできます。リリースノートによると、起動時に一度だけ新バージョンを確認し、自動ではダウンロードしません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは作者の説明であり、監査の結果ではありません。eBirdの地域リストや希少度データが同梱か取得かはFAQに書かれていません。公式サイトでプライバシーポリシーのページは見つかりませんでした。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**数千枚のRAWを撮る野鳥写真家**で、無料の一次選別とLightroomで読める評価がほしい方。",
          "**元データのバックアップがある人**で、ファイルを移動しうるツールを許容できる方。",
          "**Apple silicon搭載MacやWindowsの利用者**で、未署名のWindowsインストーラーを許容できる方。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替アプリ",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Aftershoot](/ja/power-local-llm/aftershoot-review)",
            "対応OS": "Mac、Windows",
            "価格／ライセンス": "有料サブスクリプション／クローズドソース",
            "主な違い": "選別・編集・レタッチを1本のアプリで"
          },
          {
            "アプリ": "[darktable](/ja/power-local-llm/darktable-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "RAW現像と写真管理。任意のローカルAIでマスクやノイズ除去"
          },
          {
            "アプリ": "[digiKam](/ja/power-local-llm/digikam-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／GPL-2.0以降",
            "主な違い": "写真カタログと編集。自分のハードウェアでAIタグ付け"
          }
        ],
        note: "最新の対応OS、価格、ライセンスは各プロジェクトの公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "SuperPickyは本当に無料ですか？",
            a: "公式サイトによると、価格も購読も登録もなく、コードはすべて公開されています。READMEには独自ライセンスのサードパーティ製モデルが挙げられ、その1つは非商用です。"
          },
          {
            q: "SuperPickyはLightroomで使えますか？",
            a: "星、フラグ、カラーラベルをファイルまたはXMPに書き込みます。すでにLightroomにある写真は「メタデータ」から「ファイルからメタデータを読み込む」が必要で、Lightroom Classic向けプラグインで鳥種名を付けられます。"
          },
          {
            q: "選別を元に戻せますか？",
            a: "FAQにはリセット機能があり、写真を元の場所に戻し、SuperPickyが書いた評価とフラグを消します。確認済みの鳥種は残ります。"
          },
          {
            q: "古いIntel Macで動きますか？",
            a: "バージョン5.xでは動きません。公式サイトはIntel Macの利用者に4.6系の継続を案内しています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "SuperPickyは、大量の野鳥写真を自分のパソコンで選別できる、無料でリリースが活発な選択肢で、評価はLightroomで読めます。ただしファイル移動、Intel Mac非対応、未署名のWindowsインストーラー、非商用ライセンスの鳥種モデルは比較の材料になります。まずはフォルダーのコピーで試してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[SuperPicky公式サイト](https://superpicky.app/)",
          "[SuperPickyのFAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[リリース5.1.0](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[LICENSEファイル](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Aftershoot](/ja/power-local-llm/aftershoot-review) — 有料の選別・編集アプリ。",
          "[darktable](/ja/power-local-llm/darktable-review) — 任意のローカルAIを備えた無料のRAW現像。",
          "[digiKam](/ja/power-local-llm/digikam-review) — AIタグ付けのある無料の写真カタログ。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    theme: "Image & Video Generation",
    title: "SuperPicky 评测：免费的鸟类照片挑选与鸟种识别",
    seoTitle: "SuperPicky 评测：免费的鸟类照片挑选与鸟种识别",
    intro: "SuperPicky 是摄影师 James Yu 开发的免费观鸟照片选片应用，支持 Mac 和 Windows，评分与鸟种识别模型在你自己的电脑上运行。开启鸟种识别后，[FAQ](https://superpicky.app/faq) 称除非选择“Flat”，评过分的照片会进入按鸟种划分的文件夹。",
    metaDescription: "SuperPicky 是 Mac 和 Windows 上的免费鸟类照片挑选应用，在本机评分并识别鸟种。5.1.0 版的设置与系统要求。",
    twitterDescription: "SuperPicky 是 Mac 和 Windows 上的免费鸟类照片挑选应用，在本机评分并识别鸟种。5.1.0 版的设置与系统要求。",
    audience: "使用 Mac 或 Windows 的拍鸟摄影师，想了解 SuperPicky 会如何处理文件、支持哪些电脑、费用多少，以及哪些速度和准确率说法尚未得到证实。",
    readTime: "阅读约4分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "SuperPicky 评测",
    targetKeywords: [
      "superpicky 评测",
      "superpicky 选鸟",
      "superpicky mac",
      "superpicky windows",
      "鸟类照片筛选软件",
      "superpicky 对比 aftershoot"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky（5.1.0 版，2027年1月1日发布）是一款免费开源应用，在你自己的 Mac 或 Windows 电脑上给鸟类照片评分并识别鸟种。**首次挑选前请先设置“Organize by”：开启鸟种识别时，除非选择“Flat”，照片会移入按鸟种划分的文件夹。",
    quickAnswerTop: {
      zh: {
        question: "SuperPicky 会移动或修改我的照片吗？",
        answer: "可能会移动。FAQ 称，开启鸟种识别后，2 星和 3 星照片进入各鸟种文件夹，1 星和无鸟照片进入 Other Birds，RAW 与同名 JPEG 一起移动。评分写入 RAW 旁的 XMP 文件，原片不动。",
        bullets: [
          "据官网，免费，无需订阅或注册。",
          "Mac 需要 Apple 芯片和 macOS 15 或更高版本；Intel Mac 继续使用 4.6 系列。",
          "据 FAQ，Windows 安装包没有代码签名，SmartScreen 可能拦截。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "什么是 SuperPicky？",
        anchor: "what-is-superpicky"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置步骤",
        anchor: "setup"
      },
      {
        label: "功能",
        anchor: "key-features"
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
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "替代方案",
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
        label: "相关阅读",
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
            text: "SuperPicky 是一款免费桌面应用，按清晰度和美感给一个文件夹的鸟类照片打分，识别鸟种，并为 Lightroom 写入星级。"
          },
          {
            type: "plain-terms",
            text: "你指定文件夹，应用在本机处理，好照片排到前面，没有鸟的照片会被标记。"
          }
        ],
        items: [
          "版本：5.1.0，2027年1月1日发布；据官网，第一行代码写于 2023年12月。",
          "平台：Apple 芯片 Mac 和 64 位 Windows 10 或 11；5.0 不支持 Intel Mac。",
          "文件：选片可能把照片移入按鸟种和评分命名的文件夹；选择“平铺”则留在原处。",
          "许可证：官网、LICENSE 文件和 SKILL.md 写的是 AGPL-3.0，README 正文写的是 GPL-3.0。",
          "作者：职业摄影师 James Yu，README 中还列出其他贡献者。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 SuperPicky，本评测基于公开资料。评分质量和速度的说法均为开发者自述。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 SuperPicky 之前",
        content: "**首次选片前，先设置“整理方式”并备份文件夹。**",
        items: [
          "据[FAQ](https://superpicky.app/faq)，开启鸟种识别后，已评分的照片会被移入按鸟种命名的文件夹，RAW 与 JPEG 一起移动；将整理方式设为“平铺”则原地评分，“重置”可以移回。",
          "已知限制：[5.0 版](https://superpicky.app/faq)不支持 Intel Mac，这些电脑继续使用 4.6 系列，旧的 4.x 窗口和裁剪工作区也已移除。",
          "注意：Windows 安装包没有代码签名；[README](https://github.com/jamesphotography/SuperPicky#readme)把鸟种模型 BirdTrace 列为 CC BY-NC 4.0，即非商业许可，如果你出售照片，请先核对其条款。",
          "替代方案：付费的选片与修图应用 [Aftershoot](/zh/power-local-llm/aftershoot-review)，免费的 RAW 处理软件 [darktable](/zh/power-local-llm/darktable-review)，免费的照片目录 [digiKam](/zh/power-local-llm/digikam-review)。"
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "什么是 SuperPicky？",
        content: [
          "**SuperPicky 是一款桌面应用，用本地 AI 模型筛选鸟类照片，并把结果写入你的文件。** 据 [README](https://github.com/jamesphotography/SuperPicky#readme)，它会在每张照片中找到鸟，检查头部清晰度和美感，读取相机对焦点位置，识别鸟种，归并连拍，标记飞行照片，并给出一到三颗星。",
          "代码公开在 [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky)，作者 James Yu 是职业摄影师。[FAQ](https://superpicky.app/faq)称 5.0 是一款全新的应用：看图部分已重做，选片流程不变。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**SuperPicky 可从[项目网站](https://superpicky.app/#download)或 [GitHub 发布页](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)免费下载 Mac 和 Windows 版。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "Mac",
            "获取方式": "完整版，约 460 MB，Apple 芯片，macOS 15 或更高"
          },
          {
            "项目": "Windows",
            "获取方式": "完整版，约 525 MB，64 位 Windows 10 或 11"
          },
          {
            "项目": "Photo 版",
            "获取方式": "约 24 MB (Mac) / 17 MB (Windows)，仅看图，不含选鸟功能和模型，Mac 与 Windows"
          },
          {
            "项目": "Intel Mac",
            "获取方式": "5.x 不支持；官网建议使用 4.6 系列"
          },
          {
            "项目": "网站",
            "获取方式": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/jamesphotography/SuperPicky)（AGPL-3.0）"
          }
        ],
        note: "评测版本：5.1.0，据 GitHub 发布页于 2027年1月1日发布，是检查时的最新上游更新。据 FAQ，Mac 上首次选片需要多等约 30 到 40 秒来准备模型。Windows 安装包没有代码签名。"
      },
      setup: {
        id: "setup",
        title: "设置步骤",
        content: [
          "**首次挑选前先设定文件处理方式。** 以下步骤依据 FAQ。"
        ],
        numberedItems: [
          "下载对应系统的版本并安装。",
          "打开“Settings → Culling → Organizing & alerts”，选择“Organize by”；选“Flat”则原地评分。",
          "复制一个照片文件夹，先在副本上进行首次挑选。",
          "在 Lightroom 中将色标集设为“Lightroom Default”或“Bridge Default”，再执行“Metadata → Read Metadata from Files”。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自 [README](https://github.com/jamesphotography/SuperPicky#readme) 和 [FAQ](https://superpicky.app/faq)。**"
        ],
        items: [
          "**按批次评分。** 星级由同一批照片相互竞争、按配额分配；开启鸟种识别后，配额按鸟种分配。",
          "**鸟种识别。** BirdTrace 模型覆盖一万多个鸟种，只与所选地区有记录的鸟种比对。",
          "**飞行与连拍。** 标记飞行中的鸟，并把连拍归为一组。",
          "**Lightroom。** 星级、旗标和颜色标签写入文件或 XMP；在 Lightroom 中用“从文件读取元数据”查看。",
          "**结果浏览器。** 缩略图网格，可按鸟种、对焦和飞行筛选，并支持对比和批量评分。",
          "**命令行。** 官网提供 CLI 参考，可用于脚本化运行。",
          "**5.1 新增。**“Tree of Life”视图（原 Portfolio & Atlas）、修改照片的鸟种、一次选择多个文件夹。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "Windows SmartScreen 拦截未签名安装包：若文件来自官方发布页，点“更多信息”再点“仍要运行”。",
          "Lightroom 不显示评分：从文件读取元数据。",
          "色标显示不对：把色标集改为“Lightroom Default”或“Bridge Default”。",
          "Mac 上首次挑选需准备模型，多花约 30 到 40 秒。",
          "照片被移进文件夹：用 Reset 功能移回原处。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据 FAQ，选片和鸟种识别在你自己的电脑上完成，可离线使用，照片不会上传。** 应用只发送匿名使用统计（版本、系统、语言和每天变化的随机编号，不含照片和路径），可在“设置”的“关于”中关闭。发布说明补充称，它只在启动时检查一次新版本，不会自动下载。"
        ],
        callouts: [
          {
            type: "note",
            text: "这些是作者的说明，不是审计结果。FAQ 没有说明 eBird 地区名录和稀有度数据是随应用附带还是联网获取。官网上未找到隐私政策页面。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**拥有数千张 RAW 的拍鸟摄影师**，想要免费的初筛和 Lightroom 能读取的评分。",
          "**已备份原片的人**，可以接受一个可能移动文件的工具。",
          "**使用 Apple 芯片 Mac 和 Windows 的用户**，能接受未签名的 Windows 安装包。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Aftershoot](/zh/power-local-llm/aftershoot-review)",
            "平台": "Mac、Windows",
            "价格／许可证": "付费订阅／闭源",
            "主要区别": "选片、修图和润饰集于一个应用"
          },
          {
            "应用": "[darktable](/zh/power-local-llm/darktable-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "RAW 处理与照片管理，可选本地 AI 蒙版和降噪"
          },
          {
            "应用": "[digiKam](/zh/power-local-llm/digikam-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／GPL-2.0 或更高",
            "主要区别": "照片目录与编辑器，可在自己的硬件上做 AI 标签"
          }
        ],
        note: "请在各项目官网核对最新的平台、价格和许可证。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "SuperPicky 真的免费吗？",
            a: "据官网，是的：没有价格、订阅或注册，代码全部公开。README 列出了带有各自许可证的第三方模型，其中一个是非商业许可。"
          },
          {
            q: "SuperPicky 能配合 Lightroom 使用吗？",
            a: "它把星级、旗标和颜色标签写入文件或 XMP。已在 Lightroom 中的照片需要执行“元数据”中的“从文件读取元数据”；Lightroom Classic 插件可以写入鸟种名称。"
          },
          {
            q: "选片之后可以撤销吗？",
            a: "FAQ 介绍了“重置”功能，会把照片移回原位并清除 SuperPicky 写入的评分和旗标；已确认的鸟种会保留。"
          },
          {
            q: "旧的 Intel Mac 能用吗？",
            a: "5.x 版不行。官网建议 Intel Mac 用户继续使用 4.6 系列。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "SuperPicky 是在自己电脑上为大批鸟类照片选片的免费方案，版本更新活跃，评分可被 Lightroom 读取。需要权衡的是文件会被移动、不支持 Intel Mac、Windows 安装包未签名，以及鸟种模型使用非商业许可。建议先用一个文件夹的副本试用。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[SuperPicky 官网](https://superpicky.app/)",
          "[SuperPicky FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[5.1.0 发布页](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[LICENSE 文件](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Aftershoot](/zh/power-local-llm/aftershoot-review) — 付费的选片与编辑应用。",
          "[darktable](/zh/power-local-llm/darktable-review) — 带可选本地 AI 的免费 RAW 处理软件。",
          "[digiKam](/zh/power-local-llm/digikam-review) — 带 AI 标签的免费照片目录。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    theme: "Image & Video Generation",
    title: "مراجعة SuperPicky: فرز صور الطيور مع تحديد النوع",
    seoTitle: "مراجعة SuperPicky: فرز صور الطيور مع تحديد النوع",
    intro: "SuperPicky تطبيق مجاني لفرز صور الطيور على ماك وويندوز من المصوّر James Yu، وتعمل نماذج التقييم وتحديد النوع على جهازك. عند تفعيل Bird ID تفيد [الأسئلة الشائعة](https://superpicky.app/faq) بأن الصور المقيَّمة تنتقل إلى مجلدات حسب النوع ما لم تختر «Flat».",
    metaDescription: "SuperPicky تطبيق مجاني لنظامي Mac وWindows يقيّم صور الطيور ويحدد أنواعها على حاسوبك. الإصدار 5.1.0: الإعداد والمتطلبات.",
    twitterDescription: "SuperPicky تطبيق مجاني لنظامي Mac وWindows يقيّم صور الطيور ويحدد أنواعها على حاسوبك. الإصدار 5.1.0: الإعداد والمتطلبات.",
    audience: "مصوّرو الطيور على ماك أو ويندوز الذين يريدون معرفة ما يفعله SuperPicky بملفاتهم، وما الأجهزة المدعومة، وكم يكلّف، وأي ادعاءات عن السرعة والدقة لم تتأكد.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة SuperPicky",
    targetKeywords: [
      "مراجعة superpicky",
      "superpicky فرز صور الطيور",
      "superpicky mac",
      "superpicky windows",
      "برنامج فرز صور الطيور",
      "superpicky مقابل aftershoot"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky (الإصدار 5.1.0، نُشر في 1 يناير 2027) تطبيق مجاني مفتوح المصدر يقيّم صور الطيور ويحدد النوع على جهاز ماك أو ويندوز الخاص بك.** اضبط «Organize by» قبل أول فرز: عند تفعيل Bird ID تُنقل الصور إلى مجلدات حسب النوع ما لم تختر «Flat».",
    quickAnswerTop: {
      ar: {
        question: "هل ينقل SuperPicky صوري أو يغيّرها؟",
        answer: "قد ينقلها. تقول الأسئلة الشائعة إنه عند تفعيل التعرف على الطيور تذهب صور النجمتين والثلاث نجوم إلى مجلدات الأنواع، وصور النجمة الواحدة أو بلا طائر إلى Other Birds، ويُنقل ملف RAW مع JPEG. تُكتب التقييمات في ملف XMP بجوار RAW ولا يُمسّ الأصل.",
        bullets: [
          "مجاني بحسب الموقع، بلا اشتراك أو تسجيل.",
          "يحتاج ماك إلى معالج Apple silicon ونظام macOS 15 أو أحدث؛ وتبقى أجهزة Intel على الإصدار 4.6.",
          "بحسب الأسئلة الشائعة، مثبّت ويندوز غير موقّع رقميًا، لذا قد يوقفه SmartScreen."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو SuperPicky؟",
        anchor: "what-is-superpicky"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "الإعداد",
        anchor: "setup"
      },
      {
        label: "الميزات",
        anchor: "key-features"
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
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "البدائل",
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
        label: "قراءة ذات صلة",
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
            text: "SuperPicky تطبيق سطح مكتب مجاني يقيّم مجلد صور طيور بحسب الحدة والمظهر، ويحدد النوع ويكتب تقييمات النجوم لبرنامج Lightroom."
          },
          {
            type: "plain-terms",
            text: "تحدد مجلدًا فيعمل التطبيق على جهازك، وتتصدر أفضل الصور، وتُعلَّم الصور التي لا يظهر فيها طائر."
          }
        ],
        items: [
          "الإصدار: 5.1.0، نُشر في 1 يناير 2027؛ وأول سطر برمجي يعود إلى ديسمبر 2023 بحسب الموقع.",
          "المنصات: أجهزة ماك بمعالج Apple silicon وويندوز 10 أو 11 بنظام 64 بت؛ ولا يدعم الإصدار 5.0 أجهزة Intel.",
          "الملفات: قد ينقل الفرز الصور إلى مجلدات حسب النوع والتقييم؛ وخيار «مسطح» يبقيها في مكانها.",
          "الترخيص: الموقع وملف LICENSE وSKILL.md تذكر AGPL-3.0، ونص README يذكر GPL-3.0.",
          "المطوّر: James Yu، مصوّر محترف، مع مساهمين آخرين مذكورين في README."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق SuperPicky عمليًا؛ وتستند هذه المراجعة إلى مصادر منشورة. ما يُذكر عن جودة التقييم والسرعة صادر عن المطوّر."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت SuperPicky",
        content: "**اضبط «التنظيم حسب» وانسخ المجلد احتياطيًا قبل أول فرز.**",
        items: [
          "بحسب [الأسئلة الشائعة](https://superpicky.app/faq) تُنقل الصور المقيّمة عند تفعيل التعرف على الطيور إلى مجلدات الأنواع ويُنقل RAW مع JPEG؛ وخيار «مسطح» يقيّمها في مكانها، و«إعادة الضبط» تعيدها.",
          "قيد معروف: [الإصدار 5.0](https://superpicky.app/faq) لا يدعم أجهزة Intel التي تبقى على السلسلة 4.6، وحُذفت نافذة 4.x القديمة ومساحة القص.",
          "احذر: مثبّت ويندوز غير موقّع، ويدرج [README](https://github.com/jamesphotography/SuperPicky#readme) نموذج الأنواع BirdTrace بترخيص CC BY-NC 4.0 وهو غير تجاري، فراجع شروطه إن كنت تبيع صورك.",
          "البدائل: [Aftershoot](/ar/power-local-llm/aftershoot-review) تطبيق مدفوع للفرز والتحرير، و[darktable](/ar/power-local-llm/darktable-review) لمعالجة RAW مجانًا، و[digiKam](/ar/power-local-llm/digikam-review) ككتالوج مجاني."
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "ما هو SuperPicky؟",
        content: [
          "**SuperPicky تطبيق سطح مكتب يفرز صور الطيور بنماذج ذكاء اصطناعي محلية ويكتب النتيجة في ملفاتك.** بحسب [README](https://github.com/jamesphotography/SuperPicky#readme) يجد الطائر في كل صورة، ويفحص حدة الرأس والجمالية، ويقرأ موضع نقطة التركيز، ويحدد النوع، ويجمّع اللقطات المتتابعة، ويعلّم صور الطيران، ويمنح من نجمة إلى ثلاث نجوم.",
          "الشيفرة متاحة علنًا في [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) والمطوّر James Yu مصوّر محترف. تصف [الأسئلة الشائعة](https://superpicky.app/faq) الإصدار 5.0 بأنه تطبيق جديد: أُعيد بناء عرض الصور وبقي مسار الفرز كما هو."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يمكن تنزيل SuperPicky مجانًا لماك وويندوز من [موقع المشروع](https://superpicky.app/#download) أو من [إصدار GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0).**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "ماك",
            "طريقة الحصول عليه": "النسخة الكاملة، نحو 460 ميغابايت، Apple silicon، macOS 15 أو أحدث"
          },
          {
            "الخيار": "ويندوز",
            "طريقة الحصول عليه": "النسخة الكاملة، نحو 525 ميغابايت، ويندوز 10 أو 11 بنظام 64 بت"
          },
          {
            "الخيار": "إصدار Photo",
            "طريقة الحصول عليه": "نحو 24 ميغابايت (Mac) / 17 ميغابايت (Windows)، عارض فقط بلا فرز طيور أو نماذج، ماك وويندوز"
          },
          {
            "الخيار": "ماك Intel",
            "طريقة الحصول عليه": "غير مدعوم في 5.x؛ يشير الموقع إلى السلسلة 4.6"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        note: "الإصدار المراجَع: 5.1.0، نُشر في 1 يناير 2027 بحسب إصدار GitHub، وهو آخر تحديث للمشروع وقت الفحص. بحسب الأسئلة الشائعة يستغرق أول فرز على ماك نحو 30 إلى 40 ثانية إضافية لتجهيز النماذج. مثبّت ويندوز غير موقّع."
      },
      setup: {
        id: "setup",
        title: "الإعداد",
        content: [
          "**حدّد التعامل مع الملفات قبل أول فرز.** تتبع الخطوات الأسئلة الشائعة."
        ],
        numberedItems: [
          "نزّل النسخة الخاصة بنظامك وثبّتها.",
          "افتح Settings → Culling → Organizing & alerts واختر «Organize by»؛ فخيار «Flat» يقيّم الصور في مكانها.",
          "انسخ مجلد صور وأجرِ أول فرز على النسخة.",
          "في Lightroom اضبط مجموعة ألوان التسميات على Lightroom Default أو Bridge Default ثم Metadata → Read Metadata from Files."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذه الميزات مأخوذة من [README](https://github.com/jamesphotography/SuperPicky#readme) و[الأسئلة الشائعة](https://superpicky.app/faq).**"
        ],
        items: [
          "**التقييم لكل دفعة.** تأتي النجوم من تنافس الصور داخل الدفعة نفسها بحسب حصص؛ وعند تفعيل التعرف على الطيور تُطبَّق الحصة لكل نوع.",
          "**تحديد النوع.** يغطي نموذج BirdTrace أكثر من 10,000 نوع ويقارن فقط مع الأنواع المسجلة في المنطقة التي تختارها.",
          "**الطيران واللقطات المتتابعة.** تُعلَّم الطيور أثناء الطيران وتُجمَّع اللقطات المتتابعة.",
          "**Lightroom.** تُكتب النجوم والأعلام وتسميات الألوان في الملف أو في ملف XMP، وتُقرأ في Lightroom عبر «قراءة البيانات الوصفية من الملفات».",
          "**متصفح النتائج.** شبكة مصغّرات ومرشحات حسب النوع والتركيز والطيران وعرض مقارنة وتقييم مجمّع.",
          "**سطر الأوامر.** يوفّر الموقع مرجعًا لواجهة CLI للتشغيل بالنصوص البرمجية.",
          "**جديد 5.1.** عرض «Tree of Life» (سابقًا Portfolio & Atlas)، وتغيير نوع الطائر في الصورة، وتحديد عدة مجلدات معًا."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "يوقف Windows SmartScreen المثبّت غير الموقّع: إن كان الملف من الإصدار الرسمي فاختر «مزيد من المعلومات» ثم «تشغيل على أي حال».",
          "لا تظهر التقييمات في Lightroom: اقرأ البيانات الوصفية من الملفات.",
          "ألوان التسميات خاطئة: غيّر المجموعة إلى Lightroom Default أو Bridge Default.",
          "يستغرق أول فرز على Mac نحو 30 إلى 40 ثانية إضافية أثناء تجهيز النماذج.",
          "نُقلت الصور إلى مجلدات: تعيدها وظيفة Reset."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول الأسئلة الشائعة إن الفرز والتعرف على الطيور يعملان على جهازك ويعملان دون اتصال ولا تُرفع الصور.** يرسل التطبيق إحصاءات استخدام مجهولة فقط (الإصدار والنظام واللغة ومعرّف عشوائي يتغير يوميًا، دون صور أو مسارات) ويمكن إيقافها من الإعدادات، حول. وتضيف ملاحظات الإصدار أنه يتحقق مرة واحدة عند التشغيل من وجود إصدار جديد ولا ينزّل شيئًا من تلقاء نفسه."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات من المطوّر وليست نتائج تدقيق. ولا توضح الأسئلة الشائعة هل قوائم eBird الإقليمية وبيانات الندرة مضمّنة أم تُجلب. لم نجد صفحة سياسة خصوصية على الموقع."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مصوّرو الطيور الذين لديهم آلاف ملفات RAW** ويريدون فرزًا أوليًا مجانيًا وتقييمات يقرؤها Lightroom.",
          "**من يحتفظون بنسخ احتياطية من الأصول** ويقبلون أداة قد تنقل الملفات.",
          "**مستخدمو ماك بمعالج Apple silicon وويندوز** ممن يقبلون مثبّت ويندوز غير موقّع."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        rows: [
          {
            "التطبيق": "[Aftershoot](/ar/power-local-llm/aftershoot-review)",
            "المنصات": "ماك، ويندوز",
            "السعر / الترخيص": "اشتراك مدفوع / مغلق المصدر",
            "أبرز فرق": "فرز الصور وتحريرها وتنقيحها في تطبيق واحد"
          },
          {
            "التطبيق": "[darktable](/ar/power-local-llm/darktable-review)",
            "المنصات": "ماك، ويندوز، لينكس",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "أبرز فرق": "معالج RAW ومنظّم صور مع ذكاء محلي اختياري للأقنعة وإزالة التشويش"
          },
          {
            "التطبيق": "[digiKam](/ar/power-local-llm/digikam-review)",
            "المنصات": "ماك، ويندوز، لينكس",
            "السعر / الترخيص": "مجاني / GPL-2.0 أو أحدث",
            "أبرز فرق": "كتالوج صور ومحرر مع وسم بالذكاء الاصطناعي على جهازك"
          }
        ],
        note: "راجع المنصات والسعر والترخيص الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل SuperPicky مجاني فعلًا؟",
            a: "نعم بحسب الموقع: بلا سعر أو اشتراك أو تسجيل، والشيفرة كلها علنية. ويذكر README نماذج من جهات خارجية بتراخيصها الخاصة، أحدها غير تجاري."
          },
          {
            q: "هل يعمل SuperPicky مع Lightroom؟",
            a: "يكتب النجوم والأعلام وتسميات الألوان في الملف أو في ملف XMP. الصور الموجودة في Lightroom تحتاج إلى «البيانات الوصفية» ثم «قراءة البيانات الوصفية من الملفات»، ويمكن لإضافة Lightroom Classic كتابة اسم النوع."
          },
          {
            q: "هل يمكنني التراجع عن الفرز؟",
            a: "تصف الأسئلة الشائعة وظيفة «إعادة الضبط» التي تعيد الصور إلى مكانها وتمسح التقييمات والأعلام التي كتبها SuperPicky، مع الاحتفاظ بالأنواع التي أكدتها."
          },
          {
            q: "هل يعمل على جهاز ماك Intel قديم؟",
            a: "ليس مع الإصدار 5.x. ينصح الموقع مستخدمي أجهزة Intel بالبقاء على السلسلة 4.6."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "SuperPicky وسيلة مجانية ونشطة الإصدارات لفرز جلسات كبيرة من صور الطيور على جهازك مع تقييمات يقرؤها Lightroom. الأمور التي تستحق الموازنة هي نقل الملفات وغياب دعم أجهزة Intel ومثبّت ويندوز غير الموقّع ونموذج أنواع بترخيص غير تجاري. جرّبه أولًا على نسخة من مجلد واحد."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع SuperPicky](https://superpicky.app/)",
          "[الأسئلة الشائعة لـ SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[الإصدار 5.1.0](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[ملف LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[Aftershoot](/ar/power-local-llm/aftershoot-review) — تطبيق مدفوع للفرز والتحرير.",
          "[darktable](/ar/power-local-llm/darktable-review) — معالجة RAW مجانية مع ذكاء محلي اختياري.",
          "[digiKam](/ar/power-local-llm/digikam-review) — كتالوج صور مجاني مع وسم بالذكاء الاصطناعي.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    theme: "Image & Video Generation",
    title: "SuperPicky 리뷰: 종 식별까지 하는 무료 새 사진 선별",
    seoTitle: "SuperPicky 리뷰: 종 식별까지 하는 무료 새 사진 선별",
    intro: "SuperPicky는 사진가 James Yu가 만든 Mac·Windows용 무료 조류 사진 선별 앱으로, 평가와 종 식별 모델이 내 컴퓨터에서 실행됩니다. Bird ID가 켜져 있으면 [FAQ](https://superpicky.app/faq)에 따르면 ‘Flat’을 고르지 않는 한 평가된 사진이 종별 폴더로 이동합니다.",
    metaDescription: "SuperPicky는 새 사진을 평가하고 종을 내 컴퓨터에서 식별하는 Mac·Windows용 무료 앱입니다. 5.1.0 설정과 요구 사항.",
    twitterDescription: "SuperPicky는 새 사진을 평가하고 종을 내 컴퓨터에서 식별하는 Mac·Windows용 무료 앱입니다. 5.1.0 설정과 요구 사항.",
    audience: "Mac 또는 Windows에서 조류를 촬영하며 SuperPicky가 파일을 어떻게 다루는지, 지원 기기, 비용, 그리고 속도·정확도 주장 중 확인되지 않은 부분을 알고 싶은 분.",
    readTime: "4분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "SuperPicky 리뷰",
    targetKeywords: [
      "superpicky 리뷰",
      "superpicky 조류 사진 선별",
      "superpicky mac",
      "superpicky windows",
      "조류 사진 선별 프로그램",
      "superpicky aftershoot 비교"
    ],
    current_models_mentioned: [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**SuperPicky(5.1.0 버전, 2027년 1월 1일 공개)는 내 Mac이나 Windows PC에서 조류 사진을 평가하고 종을 알려 주는 무료 오픈소스 앱입니다.** 첫 선별 전에 ‘Organize by’를 설정하세요. Bird ID가 켜져 있으면 ‘Flat’을 고르지 않는 한 사진이 종별 폴더로 이동합니다.",
    quickAnswerTop: {
      ko: {
        question: "SuperPicky는 내 사진을 옮기거나 바꾸나요?",
        answer: "옮길 수 있습니다. FAQ에 따르면 조류 식별을 켜면 2·3별 사진은 종별 폴더로, 1별이나 새가 없는 사진은 Other Birds로 이동하며 RAW는 JPEG와 함께 이동합니다. 평점은 RAW 옆 XMP 파일에 기록되고 원본은 건드리지 않습니다.",
        bullets: [
          "사이트에 따르면 무료이며 구독이나 가입이 없습니다.",
          "Mac은 Apple 실리콘과 macOS 15 이상이 필요하며 Intel Mac은 4.6 계열에 머뭅니다.",
          "FAQ에 따르면 Windows 설치 파일은 코드 서명이 없어 SmartScreen이 막을 수 있습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "SuperPicky란?",
        anchor: "what-is-superpicky"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "설정 방법",
        anchor: "setup"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "대안",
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
        label: "관련 글",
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
            text: "SuperPicky는 조류 사진 폴더를 선명도와 미적 평가로 점수화하고 종을 식별해 Lightroom용 별점을 기록하는 무료 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "폴더를 지정하면 내 컴퓨터에서 처리되고, 좋은 사진이 위로 올라오며 새가 없는 사진에는 표시가 붙습니다."
          }
        ],
        items: [
          "버전: 5.1.0(2027년 1월 1일 공개). 사이트에 따르면 첫 코드는 2023년 12월에 작성되었습니다.",
          "플랫폼: Apple 실리콘 Mac과 64비트 Windows 10·11. 5.0은 Intel Mac을 지원하지 않습니다.",
          "파일: 선별 중 사진이 종·평점별 폴더로 이동할 수 있으며 평면 설정이면 제자리에 남습니다.",
          "라이선스: 사이트, LICENSE 파일, SKILL.md는 AGPL-3.0, README 본문은 GPL-3.0으로 적혀 있습니다.",
          "제작자: 전문 사진가 James Yu. README에 다른 기여자도 나옵니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 SuperPicky을(를) 직접 테스트하지 않았으며, 이 리뷰는 공개된 자료를 바탕으로 합니다. 평가 품질과 속도에 관한 설명은 개발자가 밝힌 내용입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SuperPicky 설치 전에 확인할 것",
        content: "**첫 선별 전에 정리 방식을 설정하고 폴더를 백업하십시오.**",
        items: [
          "[FAQ](https://superpicky.app/faq)에 따르면 조류 식별을 켜면 평가된 사진이 종별 폴더로 이동하고 RAW는 JPEG와 함께 움직입니다. 정리 방식을 평면으로 하면 제자리에서 평가되고, 초기화로 되돌릴 수 있습니다.",
          "알려진 제한: [5.0 버전](https://superpicky.app/faq)은 Intel Mac을 지원하지 않아 4.6 계열에 머물며, 기존 4.x 창과 자르기 작업 공간은 없어졌습니다.",
          "주의: Windows 설치 파일은 서명되지 않았고, [README](https://github.com/jamesphotography/SuperPicky#readme)는 종 식별 모델 BirdTrace를 비상업용 CC BY-NC 4.0으로 표기하므로 사진을 판매한다면 조건을 확인하십시오.",
          "대안: 유료 선별·편집 앱 [Aftershoot](/ko/power-local-llm/aftershoot-review), 무료 RAW 현상 [darktable](/ko/power-local-llm/darktable-review), 무료 사진 카탈로그 [digiKam](/ko/power-local-llm/digikam-review)."
        ]
      },
      overview: {
        id: "what-is-superpicky",
        title: "SuperPicky란?",
        content: [
          "**SuperPicky는 로컬 AI 모델로 조류 사진을 선별하고 결과를 파일에 기록하는 데스크톱 앱입니다.** [README](https://github.com/jamesphotography/SuperPicky#readme)에 따르면 사진마다 새를 찾고, 머리 선명도와 미적 평가를 확인하고, 카메라의 초점 위치를 읽고, 종을 식별하고, 연사를 묶고, 비행 사진을 표시하며, 별 1~3개를 줍니다.",
          "코드는 [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky)에 공개되어 있고 제작자 James Yu는 전문 사진가입니다. [FAQ](https://superpicky.app/faq)는 5.0을 새 앱으로 설명하며, 사진 보기 부분이 다시 만들어졌고 선별 흐름은 그대로입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**SuperPicky는 [프로젝트 사이트](https://superpicky.app/#download) 또는 [GitHub 릴리스](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)에서 Mac과 Windows용을 무료로 받을 수 있습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Mac",
            "받는 방법": "전체 버전, 약 460 MB, Apple 실리콘, macOS 15 이상"
          },
          {
            "항목": "Windows",
            "받는 방법": "전체 버전, 약 525 MB, 64비트 Windows 10·11"
          },
          {
            "항목": "Photo 버전",
            "받는 방법": "약 24 MB (Mac) / 17 MB (Windows), 조류 선별과 모델이 없는 뷰어 전용, Mac·Windows"
          },
          {
            "항목": "Intel Mac",
            "받는 방법": "5.x에서 미지원. 사이트는 4.6 계열을 안내"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        note: "확인한 버전: 5.1.0. GitHub 릴리스에 따르면 2027년 1월 1일에 공개되었으며 확인 시점의 최신 업스트림 업데이트입니다. FAQ에 따르면 Mac에서는 모델 준비 때문에 첫 선별이 약 30~40초 더 걸립니다. Windows 설치 파일은 코드 서명이 없습니다."
      },
      setup: {
        id: "setup",
        title: "설정 방법",
        content: [
          "**첫 선별 전에 파일 처리 방식을 정하세요.** 단계는 FAQ를 따릅니다."
        ],
        numberedItems: [
          "내 시스템용 빌드를 내려받아 설치합니다.",
          "Settings → Culling → Organizing & alerts에서 ‘Organize by’를 고릅니다. ‘Flat’은 사진을 제자리에서 평가합니다.",
          "사진 폴더 하나를 복사해 사본에서 첫 선별을 실행합니다.",
          "Lightroom에서 색상 레이블 세트를 Lightroom Default 또는 Bridge Default로 설정한 뒤 Metadata → Read Metadata from Files를 실행합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**아래 기능은 [README](https://github.com/jamesphotography/SuperPicky#readme)와 [FAQ](https://superpicky.app/faq)에 나온 내용입니다.**"
        ],
        items: [
          "**배치 단위 평가.** 별점은 같은 배치 안의 사진끼리 경쟁해 할당량으로 정해지며, 조류 식별을 켜면 종별로 할당됩니다.",
          "**종 식별.** BirdTrace 모델은 1만 종 이상을 다루며 선택한 지역에 기록된 종과만 비교합니다.",
          "**비행과 연사.** 비행 중인 새에 표시를 하고 연사를 묶습니다.",
          "**Lightroom.** 별점, 플래그, 색상 라벨을 파일이나 XMP에 기록하며 Lightroom에서는 파일에서 메타데이터 읽기로 확인합니다.",
          "**결과 브라우저.** 썸네일 격자, 종·초점·비행별 필터, 비교 보기, 일괄 평가.",
          "**명령줄.** 사이트에 스크립트 실행용 CLI 참조가 있습니다.",
          "**5.1의 새 기능.** ‘Tree of Life’ 보기(이전 Portfolio & Atlas), 사진의 종 변경, 여러 폴더 동시 선택."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "Windows SmartScreen이 서명되지 않은 설치 파일을 막으면, 공식 릴리스에서 받은 파일인 경우 ‘추가 정보’ 후 ‘실행’을 선택합니다.",
          "Lightroom에 평점이 보이지 않으면 파일에서 메타데이터를 읽어 옵니다.",
          "색상 레이블이 이상하면 세트를 Lightroom Default 또는 Bridge Default로 바꿉니다.",
          "Mac의 첫 선별은 모델 준비 때문에 30~40초가량 더 걸립니다.",
          "사진이 폴더로 이동했다면 Reset 기능으로 되돌립니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**FAQ에 따르면 선별과 조류 식별은 내 컴퓨터에서 이루어지고 오프라인에서도 동작하며 사진은 업로드되지 않습니다.** 앱이 보내는 것은 익명 사용 통계(버전, 시스템, 언어, 매일 바뀌는 임의 ID이며 사진과 경로는 제외)뿐이고 설정의 정보에서 끌 수 있습니다. 릴리스 노트에 따르면 시작할 때 한 번 새 버전을 확인하며 스스로 내려받지는 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 제작자의 설명이지 감사 결과가 아닙니다. eBird 지역 목록과 희귀도 데이터가 내장인지 내려받는지는 FAQ에 나오지 않습니다. 사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**수천 장의 RAW를 촬영하는 조류 사진가** 중 무료 1차 선별과 Lightroom에서 읽히는 평점을 원하는 분.",
          "**원본을 백업해 두는 분**으로 파일을 옮길 수 있는 도구를 받아들일 수 있는 분.",
          "**Apple 실리콘 Mac과 Windows 사용자**로 서명되지 않은 Windows 설치 파일을 감수할 수 있는 분."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Aftershoot](/ko/power-local-llm/aftershoot-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료 구독 / 비공개 소스",
            "주요 차이": "선별, 편집, 리터칭을 한 앱에서"
          },
          {
            "앱": "[darktable](/ko/power-local-llm/darktable-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "RAW 현상 및 사진 관리, 선택형 로컬 AI 마스크와 노이즈 제거"
          },
          {
            "앱": "[digiKam](/ko/power-local-llm/digikam-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-2.0 이상",
            "주요 차이": "내 하드웨어에서 AI 태그를 붙이는 사진 카탈로그 및 편집기"
          }
        ],
        note: "최신 플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "SuperPicky는 정말 무료인가요?",
            a: "사이트에 따르면 가격, 구독, 가입이 없고 코드는 모두 공개되어 있습니다. README에는 각자의 라이선스를 가진 외부 모델이 나열되며 그중 하나는 비상업용입니다."
          },
          {
            q: "SuperPicky를 Lightroom에서 쓸 수 있나요?",
            a: "별점, 플래그, 색상 라벨을 파일이나 XMP에 기록합니다. 이미 Lightroom에 있는 사진은 메타데이터 메뉴의 파일에서 메타데이터 읽기가 필요하며, Lightroom Classic 플러그인으로 종 이름을 기록할 수 있습니다."
          },
          {
            q: "선별을 되돌릴 수 있나요?",
            a: "FAQ는 사진을 원래 위치로 되돌리고 SuperPicky가 기록한 평점과 플래그를 지우는 초기화 기능을 설명하며, 확인한 종은 유지됩니다."
          },
          {
            q: "오래된 Intel Mac에서 되나요?",
            a: "5.x 버전에서는 되지 않습니다. 사이트는 Intel Mac 사용자에게 4.6 계열을 계속 쓰라고 안내합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "SuperPicky는 대량의 조류 사진을 내 컴퓨터에서 선별할 수 있는 무료이면서 릴리스가 활발한 방법이며 평점은 Lightroom에서 읽힙니다. 따져 볼 점은 파일 이동, Intel Mac 미지원, 서명되지 않은 Windows 설치 파일, 비상업용 라이선스의 종 식별 모델입니다. 먼저 폴더 사본으로 시험해 보세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[SuperPicky 웹사이트](https://superpicky.app/)",
          "[SuperPicky FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[5.1.0 릴리스](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.1.0)",
          "[LICENSE 파일](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Aftershoot](/ko/power-local-llm/aftershoot-review) — 유료 선별·편집 앱.",
          "[darktable](/ko/power-local-llm/darktable-review) — 선택형 로컬 AI를 갖춘 무료 RAW 현상.",
          "[digiKam](/ko/power-local-llm/digikam-review) — AI 태그가 있는 무료 사진 카탈로그.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  }
}
