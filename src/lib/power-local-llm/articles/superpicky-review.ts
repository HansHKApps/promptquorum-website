// SuperPicky Review: free bird-photo culling with local AI for Mac and Windows (James Yu)
// Slug: superpicky-review
// Sources read 2026-12-25 (no hands-on testing): superpicky.app (robots.txt allows all; home, /faq, sitemap), github.com/jamesphotography/SuperPicky
// (README, LICENSE, release v5.0.2 notes and asset list, commits on master). Version 5.0.2 published 2026-12-25 (GitHub release, target master).
// No privacy-policy or impressum page on the site (privacy, privacy-policy, terms, imprint all 404) -> no HQ flag. No pictures (owner rule 2026-12-25).
// Free, no price figures, so no currency localisation. README text says GPL-3.0 while LICENSE file, site and SKILL.md say AGPL-3.0 (stated in the review).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "originalSource": "https://superpicky.app/",
    "nugget": {
      "angle": "culling can move your photo files",
      "fact": "The FAQ says that with Auto bird ID on, 2- and 3-star photos are moved into a folder per species and 1-star or no-bird photos into Other Birds, a RAW and its JPEG together; setting Organize by to Flat rates photos in place.",
      "sourceUrl": "https://superpicky.app/faq",
      "readDate": "2026-12-25"
    },
    "title": "SuperPicky Review: Culling Can Move Your Photo Files",
    "seoTitle": "SuperPicky Review: Culling Can Move Your Photo Files",
    "intro": "SuperPicky is a free bird-photo culling app for Mac and Windows from photographer James Yu. Its rating and species models run on your own computer. The [project site](https://superpicky.app/) leads with speed and the price. What it leads with less is that culling can move your files: with Bird ID on, the [FAQ](https://superpicky.app/faq) says rated photos go into species folders unless you choose Flat. This review is based on the site, the FAQ, the README and the 5.0.2 release, read on 25 December 2026; PromptQuorum has not installed or tested SuperPicky.",
    "metaDescription": "SuperPicky review: free local AI bird-photo culling for Mac and Windows. It can move RAW files into species folders; Flat rates photos in place.",
    "twitterDescription": "SuperPicky review: free bird-photo culling on your own computer. What to set before the first run, which Macs are left out and what the licence files say.",
    "audience": "Bird photographers on a Mac or Windows PC who want to know what SuperPicky does to their files, which computers it supports, what it costs and which of its speed and accuracy claims are unconfirmed.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SuperPicky review",
    "targetKeywords": [
      "superpicky review",
      "superpicky bird photo culling",
      "superpicky mac",
      "superpicky windows",
      "bird photo culling software",
      "superpicky vs aftershoot"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky (version 5.0.2, published 25 December 2026) is a free, open-source app that rates bird photos and names the species on your own Mac or Windows PC.** **Check the Organize by setting first: culling can move your files into species and rating folders.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does SuperPicky move or change my photos?",
        "answer": "It can move them. With Auto bird ID on, the FAQ says 2- and 3-star photos go into species folders and 1-star or no-bird photos into Other Birds, a RAW with its JPEG. Ratings go into an XMP sidecar next to RAW files, and the original is not touched.",
        "bullets": [
          "Free, with no subscription or sign-up, per the site.",
          "Mac needs Apple silicon and macOS 15 or newer; Intel Macs are left on version 4.6.",
          "Per the FAQ, the Windows installer is not code-signed, so SmartScreen may stop it."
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
        "label": "What Is SuperPicky?",
        "anchor": "what-is-superpicky"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "SuperPicky is a free desktop app that scores a folder of bird photos for sharpness and look, names the species and writes star ratings for Lightroom."
          },
          {
            "type": "plain-terms",
            "text": "You point it at a folder, it works on your own computer, and the best frames rise to the top while photos without a bird are flagged."
          }
        ],
        "items": [
          "Version: 5.0.2, published on 25 December 2026; the first line of code dates from December 2023, per the site.",
          "Platforms: Apple silicon Macs and 64-bit Windows 10 or 11; version 5.0 does not support Intel Macs.",
          "Files: culling can move photos into species and rating folders; the Flat setting keeps them in place.",
          "Licence: the site, the LICENSE file and the SKILL.md say AGPL-3.0; the README text says GPL-3.0.",
          "Maker: James Yu, a professional photographer, with several contributors named in the README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project site, FAQ, README and the 5.0.2 release notes. PromptQuorum has not installed, run or benchmarked SuperPicky, so rating quality and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install SuperPicky",
        "content": "**Set Organize by and back up the folder before the first cull.**",
        "items": [
          "Not led with on the site: the [FAQ](https://superpicky.app/faq) says that with Auto bird ID on, rated photos are moved into species folders and a RAW moves with its JPEG; Organize by Flat rates them in place, and Reset moves them back.",
          "Known limit: [version 5.0](https://superpicky.app/faq) does not support Intel Macs, which stay on the 4.6 series, and the old 4.x window and crop workspace were dropped.",
          "Be careful: the Windows installer is not code-signed, and the [README](https://github.com/jamesphotography/SuperPicky#readme) lists the BirdTrace species model under CC BY-NC 4.0, a non-commercial licence, so check its terms if you sell your photos.",
          "Alternatives: [Aftershoot](/power-local-llm/aftershoot-review) for a paid culling and editing app, [darktable](/power-local-llm/darktable-review) for free RAW development, [digiKam](/power-local-llm/digikam-review) for a free catalogue.",
          "What this page adds: the file-moving behaviour, platform limits and licence points from the FAQ, README and LICENSE in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested SuperPicky."
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "What Is SuperPicky?",
        "content": [
          "**SuperPicky is a desktop app that culls bird photos with local AI models and writes the result into your files.** Per the [README](https://github.com/jamesphotography/SuperPicky#readme), it finds the bird in each photo, checks head sharpness and aesthetics, reads where the camera's focus point landed, names the species, groups bursts, tags flight shots and hands out one to three stars.",
          "The code is public at [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) and the maker, James Yu, is a professional photographer. Version 5.0 is described in the [FAQ](https://superpicky.app/faq) as a new app: viewing photos was rebuilt, and the culling flow is unchanged."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**SuperPicky is a free download for Mac and Windows from the [project site](https://superpicky.app/#download) or the [GitHub release](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac",
            "How to get it": "Full version, about 515 MB, Apple silicon, macOS 15 or newer"
          },
          {
            "Option": "Windows",
            "How to get it": "Full version, about 500 MB, 64-bit Windows 10 or 11"
          },
          {
            "Option": "Photo edition",
            "How to get it": "About 20 MB viewer without bird culling or models, Mac and Windows"
          },
          {
            "Option": "Intel Mac",
            "How to get it": "Not supported in 5.0; the site points to the 4.6 series"
          },
          {
            "Option": "Website",
            "How to get it": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        "note": "Version reviewed: 5.0.2, published on 25 December 2026 per the GitHub release, which is the latest upstream update at the time of checking. The first cull on a Mac takes about 30 to 40 seconds longer while the models are prepared, per the FAQ. The installer on Windows is not code-signed."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Every item below comes from the [README](https://github.com/jamesphotography/SuperPicky#readme) or the [FAQ](https://superpicky.app/faq); none has been tested.**"
        ],
        "items": [
          "**Rating by batch.** Stars come from photos competing within the same batch, by quota; with Bird ID on, the quota is applied per species.",
          "**Species ID.** The BirdTrace model covers more than 10,000 species and compares only with species recorded for the region you choose.",
          "**Flight and bursts.** Birds in flight are tagged and bursts are grouped.",
          "**Lightroom.** Stars, flags and colour labels go into the file or an XMP sidecar; in Lightroom you read them with Read Metadata from Files.",
          "**Results browser.** Thumbnail grid, filters by species, focus and flight, compare view and batch rating.",
          "**Command line.** The site lists a CLI reference for scripted runs."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The FAQ says culling and Bird ID run on your own computer and work offline, and that photos are not uploaded.** The app sends only anonymous usage statistics (version, system, language and a random ID that changes daily, never photos or paths), which you can turn off under Settings, About. The release notes add that it checks once at startup for a new version and downloads nothing by itself."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. PromptQuorum has not inspected network traffic, and the FAQ does not say whether the eBird region lists and the rarity data are bundled or fetched. No privacy-policy page was found on the site."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Bird photographers with thousands of RAW files** who want a free first pass and ratings that Lightroom can read.",
          "**People who keep originals backed up** and are fine with a tool that can move files.",
          "**Mac owners on Apple silicon and Windows users** who accept an unsigned Windows installer."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Rating quality.** The README speed (about 0.25 seconds per photo on an M3 Max MacBook Pro) and the site's 97% species result on 275 photos are the maker's figures; neither was reproduced.",
          "**Offline behaviour.** The offline and no-upload statements were not tested.",
          "**Licence wording.** The README text says GPL-3.0 while the LICENSE file and the site say AGPL-3.0.",
          "**Model licence.** How the CC BY-NC 4.0 species model applies to paid work is not explained in the sources read.",
          "**Other subjects.** The sources describe birds only."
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
            "App": "[Aftershoot](/power-local-llm/aftershoot-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Paid subscription / closed source",
            "Key difference": "Photo culling, editing and retouching in one app"
          },
          {
            "App": "[darktable](/power-local-llm/darktable-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / GPL-3.0",
            "Key difference": "RAW developer and photo organiser with opt-in local AI masks and denoise"
          },
          {
            "App": "[digiKam](/power-local-llm/digikam-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / GPL-2.0-or-later",
            "Key difference": "Photo catalogue and editor with AI tagging on your own hardware"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page. None was tested against SuperPicky."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SuperPicky really free?",
            "a": "Yes per the site: no price, no subscription and no sign-up, with all code public. The README lists third-party models with their own licences, one of them non-commercial."
          },
          {
            "q": "Does SuperPicky work with Lightroom?",
            "a": "It writes stars, flags and colour labels into the file or an XMP sidecar. Photos already in Lightroom need Metadata, Read Metadata from Files, and a plug-in for Lightroom Classic can name a species."
          },
          {
            "q": "Can I undo a cull?",
            "a": "The FAQ describes a Reset function that moves photos back to where they were and clears the ratings and flags SuperPicky wrote; species you confirmed are kept."
          },
          {
            "q": "Does it run on an older Intel Mac?",
            "a": "Not with version 5.0. The site tells Intel Mac owners to stay on the 4.6 series."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SuperPicky is a free, actively released way to cull large bird-photo shoots on your own computer, with ratings that Lightroom can read. The points to weigh are the file moving, the missing Intel Mac support, the unsigned Windows installer and a species model under a non-commercial licence. Nothing about its accuracy or speed was tested here, so try it on a copy of one folder first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SuperPicky website](https://superpicky.app/)",
          "[SuperPicky FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Release 5.0.2](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[LICENSE file](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Aftershoot](/power-local-llm/aftershoot-review) — a paid culling and editing app.",
          "[darktable](/power-local-llm/darktable-review) — free RAW development with opt-in local AI.",
          "[digiKam](/power-local-llm/digikam-review) — a free photo catalogue with AI tagging.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "SuperPicky Review: Culling Can Move Your Photo Files",
      "description": "SuperPicky review: free local AI bird-photo culling for Mac and Windows. It can move RAW files into species folders; Flat rates photos in place.",
      "url": "https://www.promptquorum.com/power-local-llm/superpicky-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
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
          "name": "SuperPicky"
        },
        {
          "@type": "Thing",
          "name": "Bird photo culling"
        },
        {
          "@type": "Thing",
          "name": "Photo culling"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/superpicky-review"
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
          "name": "SuperPicky Review",
          "item": "https://www.promptquorum.com/power-local-llm/superpicky-review"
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky: Die Vogelfoto-Auswahl kann Dateien verschieben",
    "seoTitle": "SuperPicky: Die Vogelfoto-Auswahl kann Dateien verschieben",
    "intro": "SuperPicky ist eine kostenlose App für Mac und Windows, die Vogelfotos aussortiert; sie stammt vom Fotografen James Yu. Die Modelle für Bewertung und Arten laufen auf Ihrem eigenen Rechner. Die [Projektseite](https://superpicky.app/) stellt Tempo und Preis voran. Weniger prominent: Das Culling kann Ihre Dateien verschieben. Laut [FAQ](https://superpicky.app/faq) landen bewertete Fotos bei aktivierter Vogelerkennung in Artenordnern, sofern Sie nicht Flach wählen. Grundlage sind Website, FAQ, README und Version 5.0.2, gelesen am 25. Dezember 2026; PromptQuorum hat SuperPicky weder installiert noch getestet.",
    "metaDescription": "SuperPicky im Überblick: kostenloses Vogelfoto-Culling mit lokaler KI für Mac und Windows. RAW-Dateien können in Artenordner gehen; Flach wertet vor Ort.",
    "twitterDescription": "SuperPicky im Überblick: kostenloses Vogelfoto-Culling auf Ihrem Rechner. Was Sie vor dem ersten Lauf einstellen, welche Macs fehlen und was die Lizenzdateien sagen.",
    "audience": "Vogelfotografen mit Mac oder Windows-PC, die wissen wollen, was SuperPicky mit ihren Dateien macht, welche Rechner unterstützt werden, was es kostet und welche Angaben zu Tempo und Treffsicherheit unbestätigt sind.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SuperPicky Überblick",
    "targetKeywords": [
      "superpicky review",
      "superpicky vogelfotos aussortieren",
      "superpicky mac",
      "superpicky windows",
      "software vogelfotos sortieren",
      "superpicky vs aftershoot"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky (Version 5.0.2, veröffentlicht am 25. Dezember 2026) ist eine kostenlose Open-Source-App, die Vogelfotos auf Ihrem eigenen Mac oder Windows-PC bewertet und die Art benennt.** **Prüfen Sie zuerst die Einstellung Organisieren nach: Das Culling kann Ihre Dateien in Arten- und Bewertungsordner verschieben.**",
    "quickAnswerTop": {
      "de": {
        "question": "Verschiebt oder verändert SuperPicky meine Fotos?",
        "answer": "Es kann sie verschieben. Laut FAQ landen bei aktivierter Vogelerkennung 2- und 3-Sterne-Fotos in Artenordnern, 1-Sterne- und Fotos ohne Vogel unter Other Birds, ein RAW samt JPEG. Bewertungen stehen in einer XMP-Begleitdatei neben dem RAW; das Original bleibt unberührt.",
        "bullets": [
          "Laut Website kostenlos, ohne Abo und ohne Registrierung.",
          "Der Mac braucht Apple Silicon und macOS 15 oder neuer; Intel-Macs bleiben bei Version 4.6.",
          "Laut FAQ ist der Windows-Installer nicht code-signiert, daher kann SmartScreen warnen."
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
        "label": "Was ist SuperPicky?",
        "anchor": "what-is-superpicky"
      },
      {
        "label": "Bezugsquelle",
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
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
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
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SuperPicky ist eine kostenlose Desktop-App, die einen Ordner mit Vogelfotos nach Schärfe und Bildwirkung bewertet, die Art benennt und Sternewertungen für Lightroom schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen einen Ordner, die App arbeitet auf Ihrem Rechner, die besten Bilder rücken nach oben und Fotos ohne Vogel werden markiert."
          }
        ],
        "items": [
          "Version: 5.0.2, veröffentlicht am 25. Dezember 2026; die erste Codezeile stammt laut Website vom Dezember 2023.",
          "Plattformen: Macs mit Apple Silicon und 64-Bit-Windows 10 oder 11; Version 5.0 unterstützt keine Intel-Macs.",
          "Dateien: Das Culling kann Fotos in Arten- und Bewertungsordner verschieben; die Einstellung Flach lässt sie am Platz.",
          "Lizenz: Website, LICENSE-Datei und SKILL.md nennen AGPL-3.0; der README-Text nennt GPL-3.0.",
          "Hersteller: James Yu, Berufsfotograf, mit weiteren Mitwirkenden, die im README genannt werden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Projektseite, FAQ, README und die Hinweise zu Version 5.0.2. PromptQuorum hat SuperPicky weder installiert noch ausgeführt oder gemessen; Bewertungsqualität und Tempo sind nicht beurteilt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie SuperPicky installieren",
        "content": "**Stellen Sie Organisieren nach ein und sichern Sie den Ordner vor dem ersten Lauf.**",
        "items": [
          "Auf der Website nicht vorangestellt: Laut [FAQ](https://superpicky.app/faq) werden bewertete Fotos bei aktivierter Vogelerkennung in Artenordner verschoben, ein RAW samt JPEG; mit Organisieren nach Flach bleiben sie am Platz, und Zurücksetzen holt sie zurück.",
          "Bekannte Grenze: [Version 5.0](https://superpicky.app/faq) unterstützt keine Intel-Macs, diese bleiben bei der Serie 4.6, und das alte 4.x-Fenster samt Zuschnitt-Arbeitsbereich entfiel.",
          "Vorsicht: Der Windows-Installer ist nicht code-signiert, und das [README](https://github.com/jamesphotography/SuperPicky#readme) führt das Artenmodell BirdTrace unter CC BY-NC 4.0, einer nichtkommerziellen Lizenz; prüfen Sie die Bedingungen, wenn Sie Fotos verkaufen.",
          "Alternativen: [Aftershoot](/de/power-local-llm/aftershoot-review) als kostenpflichtige Culling- und Bearbeitungs-App, [darktable](/de/power-local-llm/darktable-review) für freie RAW-Entwicklung, [digiKam](/de/power-local-llm/digikam-review) als kostenlosen Katalog.",
          "Was diese Seite ergänzt: Dateiverschiebung, Plattformgrenzen und Lizenzpunkte aus FAQ, README und LICENSE an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat SuperPicky nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "Was ist SuperPicky?",
        "content": [
          "**SuperPicky ist eine Desktop-App, die Vogelfotos mit lokalen KI-Modellen aussortiert und das Ergebnis in Ihre Dateien schreibt.** Laut [README](https://github.com/jamesphotography/SuperPicky#readme) findet sie den Vogel in jedem Foto, prüft Kopfschärfe und Ästhetik, liest den Fokuspunkt der Kamera, benennt die Art, gruppiert Serien, markiert Flugaufnahmen und vergibt ein bis drei Sterne.",
          "Der Code liegt öffentlich unter [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky); der Entwickler James Yu ist Berufsfotograf. Version 5.0 beschreibt die [FAQ](https://superpicky.app/faq) als neue App: Die Bildansicht wurde neu gebaut, der Ablauf des Culling blieb gleich."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**SuperPicky ist ein kostenloser Download für Mac und Windows auf der [Projektseite](https://superpicky.app/#download) oder im [GitHub-Release](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Mac",
            "So bekommen Sie es": "Vollversion, rund 515 MB, Apple Silicon, macOS 15 oder neuer"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "Vollversion, rund 500 MB, 64-Bit-Windows 10 oder 11"
          },
          {
            "Option": "Foto-Edition",
            "So bekommen Sie es": "Rund 20 MB, nur Ansicht ohne Vogel-Culling und Modelle, Mac und Windows"
          },
          {
            "Option": "Intel-Mac",
            "So bekommen Sie es": "In 5.0 nicht unterstützt; die Website verweist auf die Serie 4.6"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        "note": "Geprüfte Version: 5.0.2, laut GitHub-Release am 25. Dezember 2026 veröffentlicht; das ist das jüngste Upstream-Update zum Prüfzeitpunkt. Der erste Lauf auf dem Mac dauert laut FAQ etwa 30 bis 40 Sekunden länger, weil die Modelle vorbereitet werden. Der Windows-Installer ist nicht code-signiert."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Alle Punkte stammen aus dem [README](https://github.com/jamesphotography/SuperPicky#readme) oder der [FAQ](https://superpicky.app/faq); keiner wurde getestet.**"
        ],
        "items": [
          "**Bewertung pro Stapel.** Sterne entstehen im Wettbewerb der Fotos innerhalb eines Stapels per Quote; bei aktivierter Vogelerkennung gilt die Quote je Art.",
          "**Artbestimmung.** Das Modell BirdTrace kennt mehr als 10.000 Arten und vergleicht nur mit Arten, die für die gewählte Region verzeichnet sind.",
          "**Flug und Serien.** Flugaufnahmen werden markiert, Serien gruppiert.",
          "**Lightroom.** Sterne, Flaggen und Farbmarken landen in der Datei oder in einer XMP-Begleitdatei; in Lightroom lesen Sie sie mit Metadaten aus Datei lesen.",
          "**Ergebnisansicht.** Miniaturraster, Filter nach Art, Fokus und Flug, Vergleichsansicht und Stapelbewertung.",
          "**Kommandozeile.** Die Website führt eine CLI-Referenz für Skriptläufe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut FAQ laufen Culling und Vogelerkennung auf Ihrem eigenen Rechner, funktionieren offline, und Fotos werden nicht hochgeladen.** Die App sendet nur anonyme Nutzungsstatistik (Version, System, Sprache und eine täglich wechselnde Zufalls-ID, nie Fotos oder Pfade); abschalten können Sie das unter Einstellungen, Über. Laut Release-Hinweisen prüft sie einmal beim Start auf eine neue Version und lädt nichts von selbst herunter."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht, und die FAQ sagt nicht, ob die eBird-Regionslisten und die Seltenheitsdaten mitgeliefert oder geladen werden. Eine Datenschutzerklärung fand sich auf der Website nicht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Vogelfotografen mit Tausenden RAW-Dateien**, die eine kostenlose Vorauswahl und Bewertungen wünschen, die Lightroom lesen kann.",
          "**Wer Originale gesichert hat** und mit einem Werkzeug leben kann, das Dateien verschieben kann.",
          "**Mac-Nutzer mit Apple Silicon und Windows-Nutzer**, die einen nicht signierten Windows-Installer akzeptieren."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Bewertungsqualität.** Das Tempo im README (etwa 0,25 Sekunden pro Foto auf einem MacBook Pro mit M3 Max) und die 97 % Artentreffer bei 275 Fotos auf der Website sind Herstellerangaben; keine wurde nachgestellt.",
          "**Offline-Verhalten.** Die Aussagen zu Offline-Betrieb und fehlendem Upload wurden nicht getestet.",
          "**Lizenzangabe.** Der README-Text nennt GPL-3.0, die LICENSE-Datei und die Website nennen AGPL-3.0.",
          "**Modelllizenz.** Wie das Artenmodell unter CC BY-NC 4.0 bei bezahlter Arbeit gilt, erklären die gelesenen Quellen nicht.",
          "**Andere Motive.** Die Quellen beschreiben nur Vögel."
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
            "App": "[Aftershoot](/de/power-local-llm/aftershoot-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtiges Abo / Closed Source",
            "Wichtigster Unterschied": "Culling, Bearbeitung und Retusche in einer App"
          },
          {
            "App": "[darktable](/de/power-local-llm/darktable-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "RAW-Entwickler und Fotoverwaltung mit zuschaltbarer lokaler KI für Masken und Entrauschen"
          },
          {
            "App": "[digiKam](/de/power-local-llm/digikam-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-2.0-or-later",
            "Wichtigster Unterschied": "Fotokatalog und Editor mit KI-Verschlagwortung auf eigener Hardware"
          }
        ],
        "note": "Aktuelle Plattformen, Preis und Lizenz prüfen Sie auf der Seite des jeweiligen Projekts. Keines wurde gegen SuperPicky getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist SuperPicky wirklich kostenlos?",
            "a": "Ja, laut Website: kein Preis, kein Abo, keine Registrierung, der gesamte Code ist öffentlich. Das README nennt Fremdmodelle mit eigenen Lizenzen, eines davon nichtkommerziell."
          },
          {
            "q": "Funktioniert SuperPicky mit Lightroom?",
            "a": "Es schreibt Sterne, Flaggen und Farbmarken in die Datei oder eine XMP-Begleitdatei. Fotos, die schon in Lightroom sind, brauchen Metadaten, Metadaten aus Datei lesen; ein Plug-in für Lightroom Classic kann eine Art benennen."
          },
          {
            "q": "Kann ich ein Culling rückgängig machen?",
            "a": "Die FAQ beschreibt eine Zurücksetzen-Funktion, die Fotos an ihren alten Ort zurückbringt und von SuperPicky geschriebene Bewertungen und Flaggen löscht; bestätigte Arten bleiben erhalten."
          },
          {
            "q": "Läuft es auf einem älteren Intel-Mac?",
            "a": "Nicht mit Version 5.0. Die Website rät Intel-Mac-Besitzern, bei der Serie 4.6 zu bleiben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "SuperPicky ist ein kostenloser, aktiv veröffentlichter Weg, große Vogelfoto-Serien auf dem eigenen Rechner auszusortieren, mit Bewertungen, die Lightroom lesen kann. Abzuwägen sind das Verschieben von Dateien, die fehlende Intel-Mac-Unterstützung, der nicht signierte Windows-Installer und ein Artenmodell unter nichtkommerzieller Lizenz. Zu Treffsicherheit und Tempo wurde hier nichts getestet; probieren Sie es zuerst an einer Kopie eines Ordners."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[SuperPicky-Website](https://superpicky.app/)",
          "[SuperPicky-FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Release 5.0.2](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[LICENSE-Datei](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Aftershoot](/de/power-local-llm/aftershoot-review) — eine kostenpflichtige Culling- und Bearbeitungs-App.",
          "[darktable](/de/power-local-llm/darktable-review) — freie RAW-Entwicklung mit zuschaltbarer lokaler KI.",
          "[digiKam](/de/power-local-llm/digikam-review) — ein kostenloser Fotokatalog mit KI-Verschlagwortung.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky : le tri peut déplacer vos fichiers photo",
    "seoTitle": "SuperPicky : le tri peut déplacer vos fichiers photo",
    "intro": "SuperPicky est une application gratuite de tri de photos d’oiseaux pour Mac et Windows, créée par le photographe James Yu. Ses modèles d’évaluation et d’identification des espèces tournent sur votre ordinateur. Le [site du projet](https://superpicky.app/) met en avant la vitesse et la gratuité. Moins visible : le tri peut déplacer vos fichiers. Avec l’identification activée, la [FAQ](https://superpicky.app/faq) indique que les photos notées vont dans des dossiers par espèce, sauf si vous choisissez Plat. Cet avis s’appuie sur le site, la FAQ, le README et la version 5.0.2, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SuperPicky.",
    "metaDescription": "Avis SuperPicky : tri gratuit de photos d’oiseaux par IA locale, Mac et Windows. Les RAW peuvent aller dans des dossiers par espèce ; Plat note sur place.",
    "twitterDescription": "Avis SuperPicky : tri gratuit de photos d’oiseaux sur votre ordinateur. Réglage à vérifier avant le premier passage, Mac exclus et ce que disent les fichiers de licence.",
    "audience": "Photographes d’oiseaux sur Mac ou PC Windows qui veulent savoir ce que SuperPicky fait de leurs fichiers, quels ordinateurs sont pris en charge, ce qu’il coûte et quelles affirmations sur la vitesse et la précision restent non confirmées.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis SuperPicky",
    "targetKeywords": [
      "avis superpicky",
      "superpicky tri photos oiseaux",
      "superpicky mac",
      "superpicky windows",
      "logiciel tri photos oiseaux",
      "superpicky ou aftershoot"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky (version 5.0.2, publiée le 25 décembre 2026) est une application libre et gratuite qui note les photos d’oiseaux et nomme l’espèce sur votre propre Mac ou PC Windows.** **Vérifiez d’abord le réglage Organiser par : le tri peut déplacer vos fichiers dans des dossiers par espèce et par note.**",
    "quickAnswerTop": {
      "fr": {
        "question": "SuperPicky déplace-t-il ou modifie-t-il mes photos ?",
        "answer": "Il peut les déplacer. Avec l’identification activée, la FAQ dit que les photos 2 et 3 étoiles vont dans des dossiers par espèce et celles à 1 étoile ou sans oiseau dans Other Birds, un RAW avec son JPEG. Les notes vont dans un fichier XMP à côté du RAW, l’original n’est pas modifié.",
        "bullets": [
          "Gratuit, sans abonnement ni inscription, selon le site.",
          "Le Mac exige Apple silicon et macOS 15 ou plus récent ; les Mac Intel restent sur la version 4.6.",
          "Selon la FAQ, le programme d’installation Windows n’est pas signé, SmartScreen peut donc l’arrêter."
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
        "label": "Qu’est-ce que SuperPicky ?",
        "anchor": "what-is-superpicky"
      },
      {
        "label": "Où l’obtenir",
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
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
            "text": "SuperPicky est une application de bureau gratuite qui note un dossier de photos d’oiseaux (netteté, rendu), nomme l’espèce et écrit des étoiles pour Lightroom."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez un dossier, l’application travaille sur votre ordinateur, les meilleures images remontent et les photos sans oiseau sont signalées."
          }
        ],
        "items": [
          "Version : 5.0.2, publiée le 25 décembre 2026 ; la première ligne de code date de décembre 2023, selon le site.",
          "Plateformes : Mac Apple silicon et Windows 10 ou 11 en 64 bits ; la version 5.0 ne prend pas en charge les Mac Intel.",
          "Fichiers : le tri peut déplacer les photos dans des dossiers par espèce et par note ; le réglage Plat les laisse en place.",
          "Licence : le site, le fichier LICENSE et SKILL.md indiquent AGPL-3.0 ; le texte du README indique GPL-3.0.",
          "Éditeur : James Yu, photographe professionnel, avec plusieurs contributeurs cités dans le README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur le site du projet, la FAQ, le README et les notes de la version 5.0.2. PromptQuorum n’a ni installé, ni exécuté, ni mesuré SuperPicky ; qualité de notation et vitesse ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer SuperPicky",
        "content": "**Réglez Organiser par et sauvegardez le dossier avant le premier tri.**",
        "items": [
          "Ce que le site ne met pas en avant : selon la [FAQ](https://superpicky.app/faq), avec l’identification activée, les photos notées sont déplacées dans des dossiers par espèce et un RAW suit son JPEG ; Organiser par Plat les note sur place et Réinitialiser les remet en place.",
          "Limite connue : la [version 5.0](https://superpicky.app/faq) ne prend pas en charge les Mac Intel, qui restent sur la série 4.6, et l’ancienne fenêtre 4.x avec son espace de recadrage a disparu.",
          "Prudence : le programme d’installation Windows n’est pas signé, et le [README](https://github.com/jamesphotography/SuperPicky#readme) place le modèle d’espèces BirdTrace sous CC BY-NC 4.0, une licence non commerciale ; vérifiez ses conditions si vous vendez vos photos.",
          "Alternatives : [Aftershoot](/fr/power-local-llm/aftershoot-review) pour une application payante de tri et de retouche, [darktable](/fr/power-local-llm/darktable-review) pour le développement RAW libre, [digiKam](/fr/power-local-llm/digikam-review) pour un catalogue gratuit.",
          "Ce que cette page apporte : le déplacement de fichiers, les limites de plateforme et les points de licence de la FAQ, du README et de LICENSE au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SuperPicky."
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "Qu’est-ce que SuperPicky ?",
        "content": [
          "**SuperPicky est une application de bureau qui trie des photos d’oiseaux avec des modèles d’IA locale et écrit le résultat dans vos fichiers.** Selon le [README](https://github.com/jamesphotography/SuperPicky#readme), elle repère l’oiseau sur chaque photo, vérifie la netteté de la tête et l’esthétique, lit le point de mise au point de l’appareil, nomme l’espèce, regroupe les rafales, signale les oiseaux en vol et attribue une à trois étoiles.",
          "Le code est public sur [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) ; son auteur, James Yu, est photographe professionnel. La [FAQ](https://superpicky.app/faq) décrit la version 5.0 comme une nouvelle application : l’affichage des photos a été refait, le déroulé du tri est inchangé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**SuperPicky se télécharge gratuitement pour Mac et Windows sur le [site du projet](https://superpicky.app/#download) ou dans la [version GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Comment l’obtenir": "Version complète, environ 515 Mo, Apple silicon, macOS 15 ou plus récent"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "Version complète, environ 500 Mo, Windows 10 ou 11 en 64 bits"
          },
          {
            "Option": "Édition Photo",
            "Comment l’obtenir": "Environ 20 Mo, simple visionneuse sans tri d’oiseaux ni modèles, Mac et Windows"
          },
          {
            "Option": "Mac Intel",
            "Comment l’obtenir": "Non pris en charge en 5.0 ; le site renvoie à la série 4.6"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[superpicky.app](https://superpicky.app/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/jamesphotography/SuperPicky) (AGPL-3.0)"
          }
        ],
        "note": "Version examinée : 5.0.2, publiée le 25 décembre 2026 selon la version GitHub, soit la dernière mise à jour amont au moment de la vérification. Le premier tri sur Mac prend environ 30 à 40 secondes de plus pendant la préparation des modèles, selon la FAQ. Le programme d’installation Windows n’est pas signé."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Chaque point vient du [README](https://github.com/jamesphotography/SuperPicky#readme) ou de la [FAQ](https://superpicky.app/faq) ; aucun n’a été testé.**"
        ],
        "items": [
          "**Notation par lot.** Les étoiles résultent de la mise en concurrence des photos d’un même lot, par quotas ; avec l’identification activée, le quota s’applique par espèce.",
          "**Identification des espèces.** Le modèle BirdTrace couvre plus de 10 000 espèces et ne compare qu’avec celles recensées dans la région choisie.",
          "**Vol et rafales.** Les oiseaux en vol sont signalés et les rafales regroupées.",
          "**Lightroom.** Étoiles, drapeaux et étiquettes de couleur vont dans le fichier ou un fichier XMP ; dans Lightroom, on les lit avec Lire les métadonnées du fichier.",
          "**Navigateur de résultats.** Grille de vignettes, filtres par espèce, mise au point et vol, comparaison et notation par lot.",
          "**Ligne de commande.** Le site propose une référence CLI pour des exécutions scriptées."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la FAQ, le tri et l’identification s’exécutent sur votre ordinateur, fonctionnent hors ligne et aucune photo n’est envoyée.** L’application n’envoie que des statistiques d’usage anonymes (version, système, langue et un identifiant aléatoire qui change chaque jour, jamais de photos ni de chemins), désactivables dans Réglages, À propos. Les notes de version ajoutent qu’elle cherche une nouvelle version une fois au démarrage et ne télécharge rien d’elle-même."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau, et la FAQ ne dit pas si les listes régionales eBird et les données de rareté sont incluses ou téléchargées. Aucune politique de confidentialité n’a été trouvée sur le site."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Photographes d’oiseaux avec des milliers de RAW** qui veulent un premier tri gratuit et des notes lisibles par Lightroom.",
          "**Ceux qui sauvegardent leurs originaux** et acceptent un outil capable de déplacer des fichiers.",
          "**Utilisateurs de Mac Apple silicon et de Windows** prêts à accepter un programme d’installation Windows non signé."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité de la notation.** La vitesse du README (environ 0,25 seconde par photo sur un MacBook Pro M3 Max) et les 97 % d’espèces correctes sur 275 photos du site sont des chiffres de l’éditeur ; aucun n’a été reproduit.",
          "**Fonctionnement hors ligne.** Les affirmations sur le hors-ligne et l’absence d’envoi n’ont pas été testées.",
          "**Mention de licence.** Le texte du README indique GPL-3.0, le fichier LICENSE et le site indiquent AGPL-3.0.",
          "**Licence du modèle.** Les sources lues n’expliquent pas comment le modèle d’espèces sous CC BY-NC 4.0 s’applique à un travail rémunéré.",
          "**Autres sujets.** Les sources ne décrivent que les oiseaux."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Aftershoot](/fr/power-local-llm/aftershoot-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Abonnement payant / code fermé",
            "Différence principale": "Tri, retouche et édition photo dans une seule application"
          },
          {
            "Application": "[darktable](/fr/power-local-llm/darktable-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Développeur RAW et gestionnaire de photos avec IA locale optionnelle pour masques et débruitage"
          },
          {
            "Application": "[digiKam](/fr/power-local-llm/digikam-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-2.0 ou ultérieure",
            "Différence principale": "Catalogue et éditeur de photos avec étiquetage par IA sur votre matériel"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence actuels sur la page de chaque projet. Aucun n’a été testé face à SuperPicky."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SuperPicky est-il vraiment gratuit ?",
            "a": "Oui, selon le site : aucun prix, aucun abonnement, aucune inscription, et tout le code est public. Le README cite des modèles tiers avec leurs propres licences, dont un non commercial."
          },
          {
            "q": "SuperPicky fonctionne-t-il avec Lightroom ?",
            "a": "Il écrit étoiles, drapeaux et étiquettes de couleur dans le fichier ou un fichier XMP. Les photos déjà dans Lightroom demandent Métadonnées, Lire les métadonnées du fichier ; un module pour Lightroom Classic peut nommer une espèce."
          },
          {
            "q": "Puis-je annuler un tri ?",
            "a": "La FAQ décrit une fonction Réinitialiser qui remet les photos à leur place et efface les notes et drapeaux écrits par SuperPicky ; les espèces confirmées sont conservées."
          },
          {
            "q": "Fonctionne-t-il sur un ancien Mac Intel ?",
            "a": "Pas avec la version 5.0. Le site conseille aux propriétaires de Mac Intel de rester sur la série 4.6."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SuperPicky est une façon gratuite et activement publiée de trier de grandes séries de photos d’oiseaux sur votre ordinateur, avec des notes que Lightroom sait lire. À peser : le déplacement de fichiers, l’absence de prise en charge des Mac Intel, le programme d’installation Windows non signé et un modèle d’espèces sous licence non commerciale. Ni la précision ni la vitesse n’ont été testées ici ; essayez d’abord sur une copie d’un dossier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de SuperPicky](https://superpicky.app/)",
          "[FAQ de SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Version 5.0.2](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[Fichier LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Aftershoot](/fr/power-local-llm/aftershoot-review) — une application payante de tri et de retouche.",
          "[darktable](/fr/power-local-llm/darktable-review) — développement RAW libre avec IA locale optionnelle.",
          "[digiKam](/fr/power-local-llm/digikam-review) — un catalogue photo gratuit avec étiquetage par IA.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky: el filtrado puede mover tus archivos de fotos",
    "seoTitle": "SuperPicky: el filtrado puede mover tus archivos de fotos",
    "intro": "SuperPicky es una app gratuita para seleccionar fotos de aves en Mac y Windows, creada por el fotógrafo James Yu. Sus modelos de valoración y de especies se ejecutan en tu propio equipo. El [sitio del proyecto](https://superpicky.app/) destaca la velocidad y el precio. Lo que destaca menos es que el filtrado puede mover tus archivos: con la identificación de aves activada, la [FAQ](https://superpicky.app/faq) dice que las fotos valoradas van a carpetas por especie salvo que elijas Plano. Esta reseña se basa en el sitio, la FAQ, el README y la versión 5.0.2, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SuperPicky.",
    "metaDescription": "Reseña de SuperPicky: selección gratuita de fotos de aves con IA local en Mac y Windows. Puede mover RAW a carpetas por especie; Plano valora en el sitio.",
    "twitterDescription": "Reseña de SuperPicky: selección gratuita de fotos de aves en tu equipo. Qué ajustar antes de la primera pasada, qué Mac quedan fuera y qué dicen los archivos de licencia.",
    "audience": "Fotógrafos de aves con Mac o PC con Windows que quieren saber qué hace SuperPicky con sus archivos, qué equipos admite, cuánto cuesta y qué afirmaciones sobre velocidad y precisión siguen sin confirmar.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de SuperPicky",
    "targetKeywords": [
      "reseña superpicky",
      "superpicky seleccionar fotos de aves",
      "superpicky mac",
      "superpicky windows",
      "software para seleccionar fotos de aves",
      "superpicky vs aftershoot"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky (versión 5.0.2, publicada el 25 de diciembre de 2026) es una app gratuita y de código abierto que valora fotos de aves y nombra la especie en tu propio Mac o PC con Windows.** **Revisa primero el ajuste Organizar por: el filtrado puede mover tus archivos a carpetas por especie y valoración.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿SuperPicky mueve o cambia mis fotos?",
        "answer": "Puede moverlas. Con la identificación de aves activada, la FAQ dice que las fotos de 2 y 3 estrellas van a carpetas por especie y las de 1 estrella o sin ave a Other Birds, un RAW junto con su JPEG. Las valoraciones se guardan en un archivo XMP junto al RAW; el original no se toca.",
        "bullets": [
          "Gratis, sin suscripción ni registro, según el sitio.",
          "El Mac necesita Apple silicon y macOS 15 o posterior; los Mac Intel se quedan en la versión 4.6.",
          "Según la FAQ, el instalador de Windows no está firmado, así que SmartScreen puede detenerlo."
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
        "label": "¿Qué es SuperPicky?",
        "anchor": "what-is-superpicky"
      },
      {
        "label": "Dónde conseguirlo",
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "SuperPicky es una app de escritorio gratuita que puntúa una carpeta de fotos de aves por nitidez y estética, nombra la especie y escribe estrellas para Lightroom."
          },
          {
            "type": "plain-terms",
            "text": "Eliges una carpeta, la app trabaja en tu equipo, las mejores imágenes suben y las fotos sin ave quedan marcadas."
          }
        ],
        "items": [
          "Versión: 5.0.2, publicada el 25 de diciembre de 2026; la primera línea de código es de diciembre de 2023, según el sitio.",
          "Plataformas: Mac con Apple silicon y Windows 10 u 11 de 64 bits; la versión 5.0 no admite Mac Intel.",
          "Archivos: el filtrado puede mover fotos a carpetas por especie y valoración; el ajuste Plano las deja donde están.",
          "Licencia: el sitio, el archivo LICENSE y SKILL.md indican AGPL-3.0; el texto del README indica GPL-3.0.",
          "Autor: James Yu, fotógrafo profesional, con varios colaboradores citados en el README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio del proyecto, la FAQ, el README y las notas de la versión 5.0.2. PromptQuorum no ha instalado, ejecutado ni medido SuperPicky, por lo que no se evalúan la calidad de la valoración ni la velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar SuperPicky",
        "content": "**Ajusta Organizar por y haz una copia de la carpeta antes de la primera pasada.**",
        "items": [
          "Lo que el sitio no destaca: según la [FAQ](https://superpicky.app/faq), con la identificación de aves activada las fotos valoradas se mueven a carpetas por especie y un RAW viaja con su JPEG; Organizar por Plano las valora en su sitio y Restablecer las devuelve.",
          "Límite conocido: la [versión 5.0](https://superpicky.app/faq) no admite Mac Intel, que siguen en la serie 4.6, y se eliminaron la ventana 4.x y su espacio de recorte.",
          "Cuidado: el instalador de Windows no está firmado, y el [README](https://github.com/jamesphotography/SuperPicky#readme) indica que el modelo de especies BirdTrace tiene licencia CC BY-NC 4.0, no comercial; revisa sus condiciones si vendes tus fotos.",
          "Alternativas: [Aftershoot](/es/power-local-llm/aftershoot-review) como app de pago para seleccionar y editar, [darktable](/es/power-local-llm/darktable-review) para revelado RAW libre, [digiKam](/es/power-local-llm/digikam-review) como catálogo gratuito.",
          "Lo que añade esta página: el movimiento de archivos, los límites de plataforma y los puntos de licencia de la FAQ, el README y LICENSE en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SuperPicky."
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "¿Qué es SuperPicky?",
        "content": [
          "**SuperPicky es una app de escritorio que selecciona fotos de aves con modelos de IA local y escribe el resultado en tus archivos.** Según el [README](https://github.com/jamesphotography/SuperPicky#readme), encuentra el ave en cada foto, comprueba la nitidez de la cabeza y la estética, lee dónde cayó el punto de enfoque, nombra la especie, agrupa ráfagas, marca las fotos en vuelo y da de una a tres estrellas.",
          "El código es público en [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) y su autor, James Yu, es fotógrafo profesional. La [FAQ](https://superpicky.app/faq) describe la versión 5.0 como una app nueva: se rehízo la visualización de fotos y el flujo de selección no cambia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**SuperPicky se descarga gratis para Mac y Windows desde el [sitio del proyecto](https://superpicky.app/#download) o la [versión de GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "Versión completa, unos 515 MB, Apple silicon, macOS 15 o posterior"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Versión completa, unos 500 MB, Windows 10 u 11 de 64 bits"
          },
          {
            "Opción": "Edición Photo",
            "Cómo conseguirlo": "Unos 20 MB, solo visor sin selección de aves ni modelos, Mac y Windows"
          },
          {
            "Opción": "Mac Intel",
            "Cómo conseguirlo": "No admitido en 5.0; el sitio remite a la serie 4.6"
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
        "note": "Versión revisada: 5.0.2, publicada el 25 de diciembre de 2026 según la versión de GitHub, que es la última actualización del proyecto en el momento de la comprobación. La primera pasada en Mac tarda unos 30 a 40 segundos más mientras se preparan los modelos, según la FAQ. El instalador de Windows no está firmado."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Todo lo que sigue procede del [README](https://github.com/jamesphotography/SuperPicky#readme) o de la [FAQ](https://superpicky.app/faq); nada se ha probado.**"
        ],
        "items": [
          "**Valoración por lote.** Las estrellas salen de la competencia entre las fotos de un mismo lote, por cuotas; con la identificación activada, la cuota se aplica por especie.",
          "**Identificación de especies.** El modelo BirdTrace cubre más de 10 000 especies y solo compara con las registradas en la región que eliges.",
          "**Vuelo y ráfagas.** Las aves en vuelo se marcan y las ráfagas se agrupan.",
          "**Lightroom.** Estrellas, banderas y etiquetas de color van al archivo o a un archivo XMP; en Lightroom se leen con Leer metadatos del archivo.",
          "**Visor de resultados.** Cuadrícula de miniaturas, filtros por especie, enfoque y vuelo, comparación y valoración por lotes.",
          "**Línea de comandos.** El sitio incluye una referencia de CLI para ejecuciones con scripts."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la FAQ, el filtrado y la identificación se ejecutan en tu equipo, funcionan sin conexión y las fotos no se suben.** La app solo envía estadísticas de uso anónimas (versión, sistema, idioma y un ID aleatorio que cambia a diario, nunca fotos ni rutas), que se pueden desactivar en Ajustes, Acerca de. Las notas de la versión añaden que comprueba una vez al arrancar si hay una versión nueva y no descarga nada por sí sola."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red, y la FAQ no aclara si las listas regionales de eBird y los datos de rareza vienen incluidos o se descargan. No se encontró una política de privacidad en el sitio."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Fotógrafos de aves con miles de RAW** que quieren una primera selección gratuita y valoraciones que Lightroom pueda leer.",
          "**Quien tiene copias de los originales** y acepta una herramienta que puede mover archivos.",
          "**Usuarios de Mac con Apple silicon y de Windows** que aceptan un instalador de Windows sin firmar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de la valoración.** La velocidad del README (unos 0,25 segundos por foto en un MacBook Pro con M3 Max) y el 97 % de aciertos de especie en 275 fotos del sitio son cifras del autor; ninguna se reprodujo.",
          "**Funcionamiento sin conexión.** Las afirmaciones sobre uso sin conexión y sin subida no se probaron.",
          "**Redacción de la licencia.** El texto del README indica GPL-3.0, mientras que el archivo LICENSE y el sitio indican AGPL-3.0.",
          "**Licencia del modelo.** Las fuentes leídas no explican cómo se aplica el modelo de especies CC BY-NC 4.0 al trabajo remunerado.",
          "**Otros motivos.** Las fuentes solo describen aves."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Aftershoot](/es/power-local-llm/aftershoot-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Suscripción de pago / código cerrado",
            "Diferencia principal": "Selección, edición y retoque de fotos en una sola app"
          },
          {
            "App": "[darktable](/es/power-local-llm/darktable-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Revelador RAW y organizador de fotos con IA local opcional para máscaras y reducción de ruido"
          },
          {
            "App": "[digiKam](/es/power-local-llm/digikam-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-2.0 o posterior",
            "Diferencia principal": "Catálogo y editor de fotos con etiquetado por IA en tu propio equipo"
          }
        ],
        "note": "Consulta plataformas, precio y licencia actuales en la página de cada proyecto. Ninguno se probó frente a SuperPicky."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SuperPicky es realmente gratis?",
            "a": "Sí, según el sitio: sin precio, sin suscripción y sin registro, con todo el código público. El README cita modelos de terceros con licencias propias, uno de ellos no comercial."
          },
          {
            "q": "¿Funciona SuperPicky con Lightroom?",
            "a": "Escribe estrellas, banderas y etiquetas de color en el archivo o en un archivo XMP. Las fotos que ya están en Lightroom requieren Metadatos, Leer metadatos del archivo; un complemento para Lightroom Classic puede nombrar una especie."
          },
          {
            "q": "¿Puedo deshacer una selección?",
            "a": "La FAQ describe una función Restablecer que devuelve las fotos a su sitio y borra las valoraciones y banderas que escribió SuperPicky; las especies confirmadas se conservan."
          },
          {
            "q": "¿Funciona en un Mac Intel antiguo?",
            "a": "No con la versión 5.0. El sitio recomienda a quienes tienen un Mac Intel quedarse en la serie 4.6."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "SuperPicky es una forma gratuita y con publicaciones activas de seleccionar grandes sesiones de fotos de aves en tu equipo, con valoraciones que Lightroom puede leer. Conviene sopesar el movimiento de archivos, la falta de soporte para Mac Intel, el instalador de Windows sin firmar y un modelo de especies con licencia no comercial. Aquí no se probó nada sobre su precisión ni su velocidad; empieza con una copia de una carpeta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de SuperPicky](https://superpicky.app/)",
          "[FAQ de SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Versión 5.0.2](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[Archivo LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Aftershoot](/es/power-local-llm/aftershoot-review) — una app de pago para seleccionar y editar.",
          "[darktable](/es/power-local-llm/darktable-review) — revelado RAW libre con IA local opcional.",
          "[digiKam](/es/power-local-llm/digikam-review) — un catálogo de fotos gratuito con etiquetado por IA.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky: a seleção pode mover seus arquivos de fotos",
    "seoTitle": "SuperPicky: a seleção pode mover seus arquivos de fotos",
    "intro": "O SuperPicky é um app gratuito para selecionar fotos de aves no Mac e no Windows, criado pelo fotógrafo James Yu. Os modelos de avaliação e de espécies rodam no seu próprio computador. O [site do projeto](https://superpicky.app/) destaca a velocidade e o preço. Menos destacado: a seleção pode mover seus arquivos. Com a identificação de aves ativada, a [FAQ](https://superpicky.app/faq) diz que as fotos avaliadas vão para pastas por espécie, a menos que você escolha Plano. Esta análise se baseia no site, na FAQ, no README e na versão 5.0.2, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o SuperPicky.",
    "metaDescription": "Análise do SuperPicky: seleção gratuita de fotos de aves com IA local no Mac e Windows. Pode mover RAW para pastas por espécie; Plano avalia no lugar.",
    "twitterDescription": "Análise do SuperPicky: seleção gratuita de fotos de aves no seu computador. O que ajustar antes da primeira rodada, quais Macs ficam de fora e o que dizem os arquivos de licença.",
    "audience": "Fotógrafos de aves com Mac ou PC Windows que querem saber o que o SuperPicky faz com seus arquivos, quais computadores ele aceita, quanto custa e quais afirmações de velocidade e precisão continuam sem confirmação.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do SuperPicky",
    "targetKeywords": [
      "análise superpicky",
      "superpicky selecionar fotos de aves",
      "superpicky mac",
      "superpicky windows",
      "software para selecionar fotos de aves",
      "superpicky vs aftershoot"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O SuperPicky (versão 5.0.2, publicada em 25 de dezembro de 2026) é um app gratuito e de código aberto que avalia fotos de aves e nomeia a espécie no seu próprio Mac ou PC com Windows.** **Veja primeiro a opção Organizar por: a seleção pode mover seus arquivos para pastas por espécie e por nota.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O SuperPicky move ou altera minhas fotos?",
        "answer": "Pode movê-las. Com a identificação de aves ativada, a FAQ diz que as fotos de 2 e 3 estrelas vão para pastas por espécie e as de 1 estrela ou sem ave para Other Birds, um RAW junto com o JPEG. As avaliações ficam em um arquivo XMP ao lado do RAW; o original não é alterado.",
        "bullets": [
          "Gratuito, sem assinatura nem cadastro, segundo o site.",
          "O Mac exige Apple silicon e macOS 15 ou mais recente; Macs Intel ficam na versão 4.6.",
          "Segundo a FAQ, o instalador do Windows não é assinado, então o SmartScreen pode bloqueá-lo."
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
        "label": "O que é o SuperPicky?",
        "anchor": "what-is-superpicky"
      },
      {
        "label": "Onde obter",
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "O SuperPicky é um app de desktop gratuito que pontua uma pasta de fotos de aves por nitidez e estética, nomeia a espécie e grava estrelas para o Lightroom."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe uma pasta, o app trabalha no seu computador, as melhores imagens sobem e as fotos sem ave são marcadas."
          }
        ],
        "items": [
          "Versão: 5.0.2, publicada em 25 de dezembro de 2026; a primeira linha de código é de dezembro de 2023, segundo o site.",
          "Plataformas: Macs com Apple silicon e Windows 10 ou 11 de 64 bits; a versão 5.0 não aceita Macs Intel.",
          "Arquivos: a seleção pode mover fotos para pastas por espécie e nota; a opção Plano as mantém no lugar.",
          "Licença: o site, o arquivo LICENSE e o SKILL.md indicam AGPL-3.0; o texto do README indica GPL-3.0.",
          "Autor: James Yu, fotógrafo profissional, com vários colaboradores citados no README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site do projeto, na FAQ, no README e nas notas da versão 5.0.2. A PromptQuorum não instalou, executou nem mediu o SuperPicky, então a qualidade da avaliação e a velocidade não são avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o SuperPicky",
        "content": "**Ajuste Organizar por e faça backup da pasta antes da primeira rodada.**",
        "items": [
          "O que o site não coloca em primeiro plano: segundo a [FAQ](https://superpicky.app/faq), com a identificação de aves ativada as fotos avaliadas são movidas para pastas por espécie e um RAW vai junto com o JPEG; Organizar por Plano avalia no lugar e Redefinir as devolve.",
          "Limite conhecido: a [versão 5.0](https://superpicky.app/faq) não aceita Macs Intel, que ficam na série 4.6, e a antiga janela 4.x com seu espaço de recorte foi removida.",
          "Cuidado: o instalador do Windows não é assinado, e o [README](https://github.com/jamesphotography/SuperPicky#readme) lista o modelo de espécies BirdTrace sob CC BY-NC 4.0, licença não comercial; confira os termos se você vende suas fotos.",
          "Alternativas: [Aftershoot](/pt/power-local-llm/aftershoot-review) como app pago de seleção e edição, [darktable](/pt/power-local-llm/darktable-review) para revelação RAW livre, [digiKam](/pt/power-local-llm/digikam-review) como catálogo gratuito.",
          "O que esta página acrescenta: a movimentação de arquivos, os limites de plataforma e os pontos de licença da FAQ, do README e do LICENSE em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o SuperPicky."
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "O que é o SuperPicky?",
        "content": [
          "**O SuperPicky é um app de desktop que seleciona fotos de aves com modelos de IA local e grava o resultado nos seus arquivos.** Segundo o [README](https://github.com/jamesphotography/SuperPicky#readme), ele encontra a ave em cada foto, verifica a nitidez da cabeça e a estética, lê onde caiu o ponto de foco, nomeia a espécie, agrupa rajadas, marca fotos em voo e dá de uma a três estrelas.",
          "O código é público em [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) e o autor, James Yu, é fotógrafo profissional. A [FAQ](https://superpicky.app/faq) descreve a versão 5.0 como um app novo: a visualização de fotos foi refeita e o fluxo de seleção continua o mesmo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O SuperPicky é um download gratuito para Mac e Windows no [site do projeto](https://superpicky.app/#download) ou na [versão do GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac",
            "Como obter": "Versão completa, cerca de 515 MB, Apple silicon, macOS 15 ou mais recente"
          },
          {
            "Opção": "Windows",
            "Como obter": "Versão completa, cerca de 500 MB, Windows 10 ou 11 de 64 bits"
          },
          {
            "Opção": "Edição Photo",
            "Como obter": "Cerca de 20 MB, apenas visualizador sem seleção de aves nem modelos, Mac e Windows"
          },
          {
            "Opção": "Mac Intel",
            "Como obter": "Não aceito na 5.0; o site indica a série 4.6"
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
        "note": "Versão analisada: 5.0.2, publicada em 25 de dezembro de 2026 segundo a versão do GitHub, que é a atualização mais recente do projeto na data da verificação. A primeira rodada no Mac leva cerca de 30 a 40 segundos a mais enquanto os modelos são preparados, segundo a FAQ. O instalador do Windows não é assinado."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Tudo abaixo vem do [README](https://github.com/jamesphotography/SuperPicky#readme) ou da [FAQ](https://superpicky.app/faq); nada foi testado.**"
        ],
        "items": [
          "**Avaliação por lote.** As estrelas saem da competição entre as fotos do mesmo lote, por cotas; com a identificação ativada, a cota vale por espécie.",
          "**Identificação de espécies.** O modelo BirdTrace cobre mais de 10.000 espécies e compara apenas com as registradas na região escolhida.",
          "**Voo e rajadas.** Aves em voo são marcadas e as rajadas, agrupadas.",
          "**Lightroom.** Estrelas, sinalizadores e rótulos de cor vão para o arquivo ou para um arquivo XMP; no Lightroom, leia com Ler metadados do arquivo.",
          "**Navegador de resultados.** Grade de miniaturas, filtros por espécie, foco e voo, comparação e avaliação em lote.",
          "**Linha de comando.** O site traz uma referência de CLI para execuções por script."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a FAQ, a seleção e a identificação rodam no seu computador, funcionam offline e as fotos não são enviadas.** O app envia apenas estatísticas de uso anônimas (versão, sistema, idioma e um ID aleatório que muda todo dia, nunca fotos nem caminhos), que podem ser desligadas em Configurações, Sobre. As notas da versão acrescentam que ele verifica uma vez na inicialização se há versão nova e não baixa nada sozinho."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede, e a FAQ não diz se as listas regionais do eBird e os dados de raridade vêm incluídos ou são baixados. Nenhuma política de privacidade foi encontrada no site."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Fotógrafos de aves com milhares de RAW** que querem uma primeira triagem gratuita e avaliações que o Lightroom consiga ler.",
          "**Quem mantém backup dos originais** e aceita uma ferramenta que pode mover arquivos.",
          "**Usuários de Mac com Apple silicon e de Windows** que aceitam um instalador do Windows sem assinatura."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade da avaliação.** A velocidade do README (cerca de 0,25 segundo por foto em um MacBook Pro com M3 Max) e os 97 % de acerto de espécie em 275 fotos do site são números do autor; nenhum foi reproduzido.",
          "**Funcionamento offline.** As afirmações sobre uso offline e ausência de envio não foram testadas.",
          "**Texto da licença.** O texto do README indica GPL-3.0, enquanto o arquivo LICENSE e o site indicam AGPL-3.0.",
          "**Licença do modelo.** As fontes lidas não explicam como o modelo de espécies CC BY-NC 4.0 se aplica a trabalho remunerado.",
          "**Outros assuntos.** As fontes descrevem apenas aves."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Aftershoot](/pt/power-local-llm/aftershoot-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Assinatura paga / código fechado",
            "Principal diferença": "Seleção, edição e retoque de fotos em um só app"
          },
          {
            "App": "[darktable](/pt/power-local-llm/darktable-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / GPL-3.0",
            "Principal diferença": "Revelador RAW e organizador de fotos com IA local opcional para máscaras e redução de ruído"
          },
          {
            "App": "[digiKam](/pt/power-local-llm/digikam-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / GPL-2.0 ou posterior",
            "Principal diferença": "Catálogo e editor de fotos com etiquetagem por IA no seu próprio hardware"
          }
        ],
        "note": "Confira plataformas, preço e licença atuais na página de cada projeto. Nenhum foi testado contra o SuperPicky."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SuperPicky é realmente gratuito?",
            "a": "Sim, segundo o site: sem preço, sem assinatura e sem cadastro, com todo o código público. O README cita modelos de terceiros com licenças próprias, um deles não comercial."
          },
          {
            "q": "O SuperPicky funciona com o Lightroom?",
            "a": "Ele grava estrelas, sinalizadores e rótulos de cor no arquivo ou em um arquivo XMP. Fotos que já estão no Lightroom precisam de Metadados, Ler metadados do arquivo; um plug-in para o Lightroom Classic pode nomear uma espécie."
          },
          {
            "q": "Posso desfazer uma seleção?",
            "a": "A FAQ descreve uma função Redefinir que devolve as fotos ao lugar de origem e apaga as avaliações e sinalizadores gravados pelo SuperPicky; as espécies confirmadas são mantidas."
          },
          {
            "q": "Roda em um Mac Intel antigo?",
            "a": "Não com a versão 5.0. O site orienta quem tem Mac Intel a ficar na série 4.6."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O SuperPicky é uma forma gratuita e com lançamentos ativos de selecionar grandes sessões de fotos de aves no seu computador, com avaliações que o Lightroom consegue ler. Pesam a movimentação de arquivos, a falta de suporte a Macs Intel, o instalador do Windows sem assinatura e um modelo de espécies sob licença não comercial. Nada sobre precisão ou velocidade foi testado aqui; comece por uma cópia de uma pasta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do SuperPicky](https://superpicky.app/)",
          "[FAQ do SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[Versão 5.0.2](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[Arquivo LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Aftershoot](/pt/power-local-llm/aftershoot-review) — um app pago de seleção e edição.",
          "[darktable](/pt/power-local-llm/darktable-review) — revelação RAW livre com IA local opcional.",
          "[digiKam](/pt/power-local-llm/digikam-review) — um catálogo de fotos gratuito com etiquetagem por IA.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky：選別で写真ファイルが移動することも",
    "seoTitle": "SuperPicky：選別で写真ファイルが移動することも",
    "intro": "SuperPickyは、写真家James Yu氏によるMac／Windows向けの無料の野鳥写真選別アプリです。評価と鳥種判定のモデルは自分のパソコン上で動きます。[公式サイト](https://superpicky.app/)は速さと無料を前面に出していますが、選別でファイルが移動する点は目立ちません。[FAQ](https://superpicky.app/faq)によると、鳥種判定をオンにすると評価した写真は、「フラット」を選ばない限り鳥種ごとのフォルダーへ入ります。このレビューは公式サイト、FAQ、README、バージョン5.0.2を2026年12月25日に確認した内容に基づきます。PromptQuorumはSuperPickyをインストールしても試用してもいません。",
    "metaDescription": "SuperPickyレビュー：Mac／Windows向けの無料ローカルAI野鳥写真選別。RAWが鳥種フォルダーへ移動することも。フラットなら元の場所で評価。IntelMacは4.6系。",
    "twitterDescription": "SuperPickyレビュー：自分のPCで動く無料の野鳥写真選別。初回前に確認する設定、対象外のMac、ライセンス表記の食い違い。",
    "audience": "MacまたはWindowsで野鳥を撮る人のうち、SuperPickyがファイルをどう扱うか、対応機種、費用、速度や精度の主張のうち未確認の点を知りたい方。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SuperPicky レビュー",
    "targetKeywords": [
      "superpicky レビュー",
      "superpicky 野鳥 写真 選別",
      "superpicky mac",
      "superpicky windows",
      "野鳥写真 選別 ソフト",
      "superpicky aftershoot 比較"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky（バージョン5.0.2、2026年12月25日公開）は、野鳥写真を評価して鳥種を判定する無料のオープンソースアプリで、お使いのMacまたはWindows上で動きます。** **最初に「整理方法」の設定を確認してください。選別で写真が鳥種・評価別のフォルダーへ移動することがあります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "SuperPickyは写真を移動したり変更したりしますか？",
        "answer": "移動することがあります。FAQによると、鳥種判定をオンにすると2～3つ星の写真は鳥種フォルダーへ、1つ星や鳥なしの写真はOther Birdsへ、RAWはJPEGと一緒に移ります。評価はRAWの隣のXMPファイルに書かれ、元ファイルには触れません。",
        "bullets": [
          "公式サイトによると無料で、購読も登録も不要です。",
          "MacはApple siliconとmacOS 15以降が必要で、Intel Macはバージョン4.6系のままです。",
          "FAQによると、Windows版インストーラーはコード署名がなく、SmartScreenが止めることがあります。"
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
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "SuperPickyとは",
        "anchor": "what-is-superpicky"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替アプリ",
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
            "text": "SuperPickyは、野鳥写真のフォルダーを鮮明さと見栄えで採点し、鳥種を判定してLightroom向けの星評価を書き込む無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "フォルダーを指定すると自分のパソコン上で処理され、良い写真が上位に上がり、鳥の写っていない写真には印が付きます。"
          }
        ],
        "items": [
          "バージョン：5.0.2（2026年12月25日公開）。公式サイトによると最初のコードは2023年12月です。",
          "対応：Apple silicon搭載Macと64ビットのWindows 10／11。5.0はIntel Macに対応しません。",
          "ファイル：選別で写真が鳥種・評価別のフォルダーへ移動することがあり、「フラット」なら元の場所に残ります。",
          "ライセンス：公式サイト、LICENSEファイル、SKILL.mdはAGPL-3.0、READMEの本文はGPL-3.0と記載しています。",
          "作者：プロ写真家のJames Yu氏。READMEに他の協力者も記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、FAQ、README、5.0.2のリリースノートに基づきます。PromptQuorumはSuperPickyをインストール・実行・計測していないため、評価の質と速度は検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SuperPickyをインストールする前に",
        "content": "**初回の選別の前に「整理方法」を設定し、フォルダーをバックアップしてください。**",
        "items": [
          "公式サイトが前面に出していない点：[FAQ](https://superpicky.app/faq)によると、鳥種判定をオンにすると評価した写真が鳥種フォルダーへ移動し、RAWはJPEGと一緒に動きます。整理方法を「フラット」にすれば元の場所で評価され、リセットで元に戻せます。",
          "既知の制限：[バージョン5.0](https://superpicky.app/faq)はIntel Macに対応せず、Intel Macは4.6系のままです。旧4.xのウィンドウと切り抜き作業スペースはなくなりました。",
          "注意点：Windows版インストーラーは未署名です。また[README](https://github.com/jamesphotography/SuperPicky#readme)は鳥種モデルBirdTraceを非商用のCC BY-NC 4.0と記載しているため、写真を販売する方は条件を確認してください。",
          "代替候補：有料の選別・編集アプリは[Aftershoot](/ja/power-local-llm/aftershoot-review)、無料のRAW現像は[darktable](/ja/power-local-llm/darktable-review)、無料のカタログは[digiKam](/ja/power-local-llm/digikam-review)。",
          "このページで分かること：FAQ、README、LICENSEにあるファイル移動、対応環境の制限、ライセンスの要点を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはSuperPickyをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "SuperPickyとは",
        "content": [
          "**SuperPickyは、ローカルAIモデルで野鳥写真を選別し、結果をファイルに書き込むデスクトップアプリです。** [README](https://github.com/jamesphotography/SuperPicky#readme)によると、各写真から鳥を見つけ、頭部の鮮明さと美的評価を調べ、カメラのピント位置を読み取り、鳥種を判定し、連写をまとめ、飛翔を判別して、1～3つ星を付けます。",
          "コードは[jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky)で公開されており、作者のJames Yu氏はプロの写真家です。[FAQ](https://superpicky.app/faq)は5.0を新しいアプリと説明しており、写真の閲覧部分が作り直され、選別の流れは変わっていません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**SuperPickyはMac／Windows向けに[公式サイト](https://superpicky.app/#download)または[GitHubのリリース](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)から無料でダウンロードできます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac",
            "入手方法": "フル版、約515 MB、Apple silicon、macOS 15以降"
          },
          {
            "項目": "Windows",
            "入手方法": "フル版、約500 MB、64ビットのWindows 10／11"
          },
          {
            "項目": "Photo版",
            "入手方法": "約20 MB、鳥の選別とモデルなしの閲覧専用、Mac／Windows"
          },
          {
            "項目": "Intel Mac",
            "入手方法": "5.0は非対応。公式サイトは4.6系を案内"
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
        "note": "確認したバージョン：5.0.2。GitHubのリリースによると2026年12月25日公開で、確認時点で最新のアップストリーム更新です。FAQによると、Macでは初回の選別にモデルの準備で約30～40秒余計にかかります。Windows版インストーラーは未署名です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下はすべて[README](https://github.com/jamesphotography/SuperPicky#readme)または[FAQ](https://superpicky.app/faq)の記載で、いずれも試していません。**"
        ],
        "items": [
          "**バッチ内評価。** 星は同じバッチ内で写真同士を競わせて配分され、鳥種判定オンでは鳥種ごとに配分します。",
          "**鳥種判定。** BirdTraceモデルは1万種超に対応し、選んだ地域で記録のある種だけと照合します。",
          "**飛翔と連写。** 飛翔中の鳥に印を付け、連写をまとめます。",
          "**Lightroom連携。** 星、フラグ、カラーラベルをファイルまたはXMPに書き込み、Lightroomでは「ファイルからメタデータを読み込む」で反映します。",
          "**結果ブラウザー。** サムネイル一覧、鳥種・ピント・飛翔での絞り込み、比較表示、一括評価。",
          "**コマンドライン。** スクリプト実行向けのCLIリファレンスが公式サイトにあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**FAQによると、選別と鳥種判定は自分のコンピューター上で行われ、オフラインでも動き、写真はアップロードされません。** 送信するのは匿名の利用統計（バージョン、OS、言語、毎日変わるランダムID。写真やパスは含まない）だけで、設定の「情報」でオフにできます。リリースノートによると、起動時に一度だけ新バージョンを確認し、自動ではダウンロードしません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは作者の説明であり、監査の結果ではありません。PromptQuorumはネットワーク通信を調べておらず、eBirdの地域リストや希少度データが同梱か取得かはFAQに書かれていません。公式サイトでプライバシーポリシーのページは見つかりませんでした。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**数千枚のRAWを撮る野鳥写真家**で、無料の一次選別とLightroomで読める評価がほしい方。",
          "**元データのバックアップがある人**で、ファイルを移動しうるツールを許容できる方。",
          "**Apple silicon搭載MacやWindowsの利用者**で、未署名のWindowsインストーラーを許容できる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**評価の質。** READMEの速度（M3 Max搭載MacBook Proで1枚約0.25秒）と、公式サイトの275枚で97％という鳥種正解率は作者の数値で、再現していません。",
          "**オフライン動作。** オフラインで動く、アップロードしないという説明は検証していません。",
          "**ライセンス表記。** READMEの本文はGPL-3.0、LICENSEファイルと公式サイトはAGPL-3.0です。",
          "**モデルのライセンス。** CC BY-NC 4.0の鳥種モデルが有償の仕事にどう当たるかは、読んだ資料に説明がありません。",
          "**他の被写体。** 資料は鳥についてのみ説明しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "最新の対応OS、価格、ライセンスは各プロジェクトの公式ページで確認してください。いずれもSuperPickyとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SuperPickyは本当に無料ですか？",
            "a": "公式サイトによると、価格も購読も登録もなく、コードはすべて公開されています。READMEには独自ライセンスのサードパーティ製モデルが挙げられ、その1つは非商用です。"
          },
          {
            "q": "SuperPickyはLightroomで使えますか？",
            "a": "星、フラグ、カラーラベルをファイルまたはXMPに書き込みます。すでにLightroomにある写真は「メタデータ」から「ファイルからメタデータを読み込む」が必要で、Lightroom Classic向けプラグインで鳥種名を付けられます。"
          },
          {
            "q": "選別を元に戻せますか？",
            "a": "FAQにはリセット機能があり、写真を元の場所に戻し、SuperPickyが書いた評価とフラグを消します。確認済みの鳥種は残ります。"
          },
          {
            "q": "古いIntel Macで動きますか？",
            "a": "バージョン5.0では動きません。公式サイトはIntel Macの利用者に4.6系の継続を案内しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "SuperPickyは、大量の野鳥写真を自分のパソコンで選別できる、無料でリリースが活発な選択肢で、評価はLightroomで読めます。ただしファイル移動、Intel Mac非対応、未署名のWindowsインストーラー、非商用ライセンスの鳥種モデルは比較の材料になります。精度と速度はここでは検証していないため、まずフォルダーのコピーで試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[SuperPicky公式サイト](https://superpicky.app/)",
          "[SuperPickyのFAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[リリース5.0.2](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[LICENSEファイル](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Aftershoot](/ja/power-local-llm/aftershoot-review) — 有料の選別・編集アプリ。",
          "[darktable](/ja/power-local-llm/darktable-review) — 任意のローカルAIを備えた無料のRAW現像。",
          "[digiKam](/ja/power-local-llm/digikam-review) — AIタグ付けのある無料の写真カタログ。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky 评测：选片可能会移动你的照片文件",
    "seoTitle": "SuperPicky 评测：选片可能会移动你的照片文件",
    "intro": "SuperPicky 是摄影师 James Yu 开发的免费观鸟照片选片应用，支持 Mac 和 Windows，评分与鸟种识别模型在你自己的电脑上运行。[项目网站](https://superpicky.app/)主打速度和免费，但选片可能移动你的文件这一点并不突出：据[FAQ](https://superpicky.app/faq)，开启鸟种识别后，已评分的照片会进入按鸟种命名的文件夹，除非选择“平铺”。本评测依据官网、FAQ、README 和 5.0.2 版本，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试过 SuperPicky。",
    "metaDescription": "SuperPicky 评测：Mac 和 Windows 上免费的本地 AI 观鸟照片选片。RAW 可能被移入鸟种文件夹，“平铺”模式原地评分。Intel Mac 停留在 4.6。",
    "twitterDescription": "SuperPicky 评测：在自己电脑上免费选鸟片。首次运行前要确认的设置、不支持的 Mac 以及许可证表述的差异。",
    "audience": "使用 Mac 或 Windows 的拍鸟摄影师，想了解 SuperPicky 会如何处理文件、支持哪些电脑、费用多少，以及哪些速度和准确率说法尚未得到证实。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SuperPicky 评测",
    "targetKeywords": [
      "superpicky 评测",
      "superpicky 选鸟",
      "superpicky mac",
      "superpicky windows",
      "鸟类照片筛选软件",
      "superpicky 对比 aftershoot"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky（5.0.2 版，2026年12月25日发布）是一款免费开源应用，在你自己的 Mac 或 Windows 电脑上给鸟类照片评分并识别鸟种。** **请先检查“整理方式”设置：选片可能把文件移入按鸟种和评分命名的文件夹。**",
    "quickAnswerTop": {
      "zh": {
        "question": "SuperPicky 会移动或修改我的照片吗？",
        "answer": "可能会移动。FAQ 称，开启鸟种识别后，2 星和 3 星照片进入各鸟种文件夹，1 星和无鸟照片进入 Other Birds，RAW 与同名 JPEG 一起移动。评分写入 RAW 旁的 XMP 文件，原片不动。",
        "bullets": [
          "据官网，免费，无需订阅或注册。",
          "Mac 需要 Apple 芯片和 macOS 15 或更高版本；Intel Mac 继续使用 4.6 系列。",
          "据 FAQ，Windows 安装包没有代码签名，SmartScreen 可能拦截。"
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
        "label": "什么是 SuperPicky？",
        "anchor": "what-is-superpicky"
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "替代方案",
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
            "text": "SuperPicky 是一款免费桌面应用，按清晰度和美感给一个文件夹的鸟类照片打分，识别鸟种，并为 Lightroom 写入星级。"
          },
          {
            "type": "plain-terms",
            "text": "你指定文件夹，应用在本机处理，好照片排到前面，没有鸟的照片会被标记。"
          }
        ],
        "items": [
          "版本：5.0.2，2026年12月25日发布；据官网，第一行代码写于 2023年12月。",
          "平台：Apple 芯片 Mac 和 64 位 Windows 10 或 11；5.0 不支持 Intel Mac。",
          "文件：选片可能把照片移入按鸟种和评分命名的文件夹；选择“平铺”则留在原处。",
          "许可证：官网、LICENSE 文件和 SKILL.md 写的是 AGPL-3.0，README 正文写的是 GPL-3.0。",
          "作者：职业摄影师 James Yu，README 中还列出其他贡献者。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目官网、FAQ、README 和 5.0.2 版本说明。PromptQuorum 未安装、运行或测量过 SuperPicky，因此未评估评分质量和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 SuperPicky 之前",
        "content": "**首次选片前，先设置“整理方式”并备份文件夹。**",
        "items": [
          "官网没有突出的一点：据[FAQ](https://superpicky.app/faq)，开启鸟种识别后，已评分的照片会被移入按鸟种命名的文件夹，RAW 与 JPEG 一起移动；将整理方式设为“平铺”则原地评分，“重置”可以移回。",
          "已知限制：[5.0 版](https://superpicky.app/faq)不支持 Intel Mac，这些电脑继续使用 4.6 系列，旧的 4.x 窗口和裁剪工作区也已移除。",
          "注意：Windows 安装包没有代码签名；[README](https://github.com/jamesphotography/SuperPicky#readme)把鸟种模型 BirdTrace 列为 CC BY-NC 4.0，即非商业许可，如果你出售照片，请先核对其条款。",
          "替代方案：付费的选片与修图应用 [Aftershoot](/zh/power-local-llm/aftershoot-review)，免费的 RAW 处理软件 [darktable](/zh/power-local-llm/darktable-review)，免费的照片目录 [digiKam](/zh/power-local-llm/digikam-review)。",
          "本页补充：把 FAQ、README 和 LICENSE 中的文件移动、平台限制和许可证要点汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 SuperPicky。"
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "什么是 SuperPicky？",
        "content": [
          "**SuperPicky 是一款桌面应用，用本地 AI 模型筛选鸟类照片，并把结果写入你的文件。** 据 [README](https://github.com/jamesphotography/SuperPicky#readme)，它会在每张照片中找到鸟，检查头部清晰度和美感，读取相机对焦点位置，识别鸟种，归并连拍，标记飞行照片，并给出一到三颗星。",
          "代码公开在 [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky)，作者 James Yu 是职业摄影师。[FAQ](https://superpicky.app/faq)称 5.0 是一款全新的应用：看图部分已重做，选片流程不变。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**SuperPicky 可从[项目网站](https://superpicky.app/#download)或 [GitHub 发布页](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)免费下载 Mac 和 Windows 版。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Mac",
            "获取方式": "完整版，约 515 MB，Apple 芯片，macOS 15 或更高"
          },
          {
            "项目": "Windows",
            "获取方式": "完整版，约 500 MB，64 位 Windows 10 或 11"
          },
          {
            "项目": "Photo 版",
            "获取方式": "约 20 MB，仅看图，不含选鸟功能和模型，Mac 与 Windows"
          },
          {
            "项目": "Intel Mac",
            "获取方式": "5.0 不支持；官网建议使用 4.6 系列"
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
        "note": "评测版本：5.0.2，据 GitHub 发布页于 2026年12月25日发布，是检查时的最新上游更新。据 FAQ，Mac 上首次选片需要多等约 30 到 40 秒来准备模型。Windows 安装包没有代码签名。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下内容均来自 [README](https://github.com/jamesphotography/SuperPicky#readme) 或 [FAQ](https://superpicky.app/faq)，均未经测试。**"
        ],
        "items": [
          "**按批次评分。** 星级由同一批照片相互竞争、按配额分配；开启鸟种识别后，配额按鸟种分配。",
          "**鸟种识别。** BirdTrace 模型覆盖一万多个鸟种，只与所选地区有记录的鸟种比对。",
          "**飞行与连拍。** 标记飞行中的鸟，并把连拍归为一组。",
          "**Lightroom。** 星级、旗标和颜色标签写入文件或 XMP；在 Lightroom 中用“从文件读取元数据”查看。",
          "**结果浏览器。** 缩略图网格，可按鸟种、对焦和飞行筛选，并支持对比和批量评分。",
          "**命令行。** 官网提供 CLI 参考，可用于脚本化运行。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 FAQ，选片和鸟种识别在你自己的电脑上完成，可离线使用，照片不会上传。** 应用只发送匿名使用统计（版本、系统、语言和每天变化的随机编号，不含照片和路径），可在“设置”的“关于”中关闭。发布说明补充称，它只在启动时检查一次新版本，不会自动下载。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是作者的说明，不是审计结果。PromptQuorum 未检查网络流量，FAQ 也没有说明 eBird 地区名录和稀有度数据是随应用附带还是联网获取。官网上未找到隐私政策页面。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有数千张 RAW 的拍鸟摄影师**，想要免费的初筛和 Lightroom 能读取的评分。",
          "**已备份原片的人**，可以接受一个可能移动文件的工具。",
          "**使用 Apple 芯片 Mac 和 Windows 的用户**，能接受未签名的 Windows 安装包。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**评分质量。** README 中的速度（M3 Max MacBook Pro 上约 0.25 秒一张）和官网在 275 张照片上 97% 的鸟种正确率均为作者给出的数字，未经复现。",
          "**离线行为。** 离线运行和不上传的说法未经测试。",
          "**许可证表述。** README 正文写 GPL-3.0，LICENSE 文件和官网写 AGPL-3.0。",
          "**模型许可证。** 所读资料没有说明 CC BY-NC 4.0 的鸟种模型如何适用于有偿工作。",
          "**其他题材。** 资料只描述鸟类。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "请在各项目官网核对最新的平台、价格和许可证。以上均未与 SuperPicky 对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SuperPicky 真的免费吗？",
            "a": "据官网，是的：没有价格、订阅或注册，代码全部公开。README 列出了带有各自许可证的第三方模型，其中一个是非商业许可。"
          },
          {
            "q": "SuperPicky 能配合 Lightroom 使用吗？",
            "a": "它把星级、旗标和颜色标签写入文件或 XMP。已在 Lightroom 中的照片需要执行“元数据”中的“从文件读取元数据”；Lightroom Classic 插件可以写入鸟种名称。"
          },
          {
            "q": "选片之后可以撤销吗？",
            "a": "FAQ 介绍了“重置”功能，会把照片移回原位并清除 SuperPicky 写入的评分和旗标；已确认的鸟种会保留。"
          },
          {
            "q": "旧的 Intel Mac 能用吗？",
            "a": "5.0 版不行。官网建议 Intel Mac 用户继续使用 4.6 系列。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "SuperPicky 是在自己电脑上为大批鸟类照片选片的免费方案，版本更新活跃，评分可被 Lightroom 读取。需要权衡的是文件会被移动、不支持 Intel Mac、Windows 安装包未签名，以及鸟种模型使用非商业许可。本文未测试其准确率和速度，建议先用一个文件夹的副本试用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[SuperPicky 官网](https://superpicky.app/)",
          "[SuperPicky FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[5.0.2 发布页](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[LICENSE 文件](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Aftershoot](/zh/power-local-llm/aftershoot-review) — 付费的选片与编辑应用。",
          "[darktable](/zh/power-local-llm/darktable-review) — 带可选本地 AI 的免费 RAW 处理软件。",
          "[digiKam](/zh/power-local-llm/digikam-review) — 带 AI 标签的免费照片目录。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky: الفرز قد ينقل ملفات صورك إلى مجلدات أخرى",
    "seoTitle": "SuperPicky: الفرز قد ينقل ملفات صورك إلى مجلدات أخرى",
    "intro": "SuperPicky تطبيق مجاني لفرز صور الطيور على ماك وويندوز من المصوّر James Yu، وتعمل نماذج التقييم وتحديد النوع على جهازك. يبرز [موقع المشروع](https://superpicky.app/) السرعة والسعر، أما ما لا يبرزه فهو أن الفرز قد ينقل ملفاتك: عند تفعيل التعرف على الطيور تقول [الأسئلة الشائعة](https://superpicky.app/faq) إن الصور المقيّمة تذهب إلى مجلدات حسب النوع ما لم تختر «مسطح». تستند هذه المراجعة إلى الموقع والأسئلة الشائعة وملف README والإصدار 5.0.2 كما اطُّلع عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت SuperPicky أو اختباره.",
    "metaDescription": "مراجعة SuperPicky: فرز مجاني لصور الطيور بذكاء محلي على ماك وويندوز. قد ينقل ملفات RAW إلى مجلدات الأنواع، وخيار «مسطح» يقيّمها في مكانها.",
    "twitterDescription": "مراجعة SuperPicky: فرز مجاني لصور الطيور على جهازك. ما يجب ضبطه قبل أول تشغيل، وأجهزة ماك غير المدعومة، وما تقوله ملفات الترخيص.",
    "audience": "مصوّرو الطيور على ماك أو ويندوز الذين يريدون معرفة ما يفعله SuperPicky بملفاتهم، وما الأجهزة المدعومة، وكم يكلّف، وأي ادعاءات عن السرعة والدقة لم تتأكد.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة SuperPicky",
    "targetKeywords": [
      "مراجعة superpicky",
      "superpicky فرز صور الطيور",
      "superpicky mac",
      "superpicky windows",
      "برنامج فرز صور الطيور",
      "superpicky مقابل aftershoot"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky (الإصدار 5.0.2، نُشر في 25 ديسمبر 2026) تطبيق مجاني مفتوح المصدر يقيّم صور الطيور ويحدد النوع على جهاز ماك أو ويندوز الخاص بك.** **افحص إعداد «التنظيم حسب» أولًا: قد ينقل الفرز ملفاتك إلى مجلدات حسب النوع والتقييم.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل ينقل SuperPicky صوري أو يغيّرها؟",
        "answer": "قد ينقلها. تقول الأسئلة الشائعة إنه عند تفعيل التعرف على الطيور تذهب صور النجمتين والثلاث نجوم إلى مجلدات الأنواع، وصور النجمة الواحدة أو بلا طائر إلى Other Birds، ويُنقل ملف RAW مع JPEG. تُكتب التقييمات في ملف XMP بجوار RAW ولا يُمسّ الأصل.",
        "bullets": [
          "مجاني بحسب الموقع، بلا اشتراك أو تسجيل.",
          "يحتاج ماك إلى معالج Apple silicon ونظام macOS 15 أو أحدث؛ وتبقى أجهزة Intel على الإصدار 4.6.",
          "بحسب الأسئلة الشائعة، مثبّت ويندوز غير موقّع رقميًا، لذا قد يوقفه SmartScreen."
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
        "label": "ما هو SuperPicky؟",
        "anchor": "what-is-superpicky"
      },
      {
        "label": "طريقة الحصول عليه",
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
      },
      {
        "label": "البدائل",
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
            "text": "SuperPicky تطبيق سطح مكتب مجاني يقيّم مجلد صور طيور بحسب الحدة والمظهر، ويحدد النوع ويكتب تقييمات النجوم لبرنامج Lightroom."
          },
          {
            "type": "plain-terms",
            "text": "تحدد مجلدًا فيعمل التطبيق على جهازك، وتتصدر أفضل الصور، وتُعلَّم الصور التي لا يظهر فيها طائر."
          }
        ],
        "items": [
          "الإصدار: 5.0.2، نُشر في 25 ديسمبر 2026؛ وأول سطر برمجي يعود إلى ديسمبر 2023 بحسب الموقع.",
          "المنصات: أجهزة ماك بمعالج Apple silicon وويندوز 10 أو 11 بنظام 64 بت؛ ولا يدعم الإصدار 5.0 أجهزة Intel.",
          "الملفات: قد ينقل الفرز الصور إلى مجلدات حسب النوع والتقييم؛ وخيار «مسطح» يبقيها في مكانها.",
          "الترخيص: الموقع وملف LICENSE وSKILL.md تذكر AGPL-3.0، ونص README يذكر GPL-3.0.",
          "المطوّر: James Yu، مصوّر محترف، مع مساهمين آخرين مذكورين في README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى موقع المشروع والأسئلة الشائعة وREADME وملاحظات الإصدار 5.0.2. لم تثبّت PromptQuorum تطبيق SuperPicky ولم تشغّله ولم تقِسه، لذا لم تُقيَّم جودة التقييم ولا السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت SuperPicky",
        "content": "**اضبط «التنظيم حسب» وانسخ المجلد احتياطيًا قبل أول فرز.**",
        "items": [
          "ما لا يبرزه الموقع: بحسب [الأسئلة الشائعة](https://superpicky.app/faq) تُنقل الصور المقيّمة عند تفعيل التعرف على الطيور إلى مجلدات الأنواع ويُنقل RAW مع JPEG؛ وخيار «مسطح» يقيّمها في مكانها، و«إعادة الضبط» تعيدها.",
          "قيد معروف: [الإصدار 5.0](https://superpicky.app/faq) لا يدعم أجهزة Intel التي تبقى على السلسلة 4.6، وحُذفت نافذة 4.x القديمة ومساحة القص.",
          "احذر: مثبّت ويندوز غير موقّع، ويدرج [README](https://github.com/jamesphotography/SuperPicky#readme) نموذج الأنواع BirdTrace بترخيص CC BY-NC 4.0 وهو غير تجاري، فراجع شروطه إن كنت تبيع صورك.",
          "البدائل: [Aftershoot](/ar/power-local-llm/aftershoot-review) تطبيق مدفوع للفرز والتحرير، و[darktable](/ar/power-local-llm/darktable-review) لمعالجة RAW مجانًا، و[digiKam](/ar/power-local-llm/digikam-review) ككتالوج مجاني.",
          "ما تضيفه هذه الصفحة: نقل الملفات وقيود المنصات ونقاط الترخيص من الأسئلة الشائعة وREADME وLICENSE في مكان واحد."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت SuperPicky أو اختباره."
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "ما هو SuperPicky؟",
        "content": [
          "**SuperPicky تطبيق سطح مكتب يفرز صور الطيور بنماذج ذكاء اصطناعي محلية ويكتب النتيجة في ملفاتك.** بحسب [README](https://github.com/jamesphotography/SuperPicky#readme) يجد الطائر في كل صورة، ويفحص حدة الرأس والجمالية، ويقرأ موضع نقطة التركيز، ويحدد النوع، ويجمّع اللقطات المتتابعة، ويعلّم صور الطيران، ويمنح من نجمة إلى ثلاث نجوم.",
          "الشيفرة متاحة علنًا في [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky) والمطوّر James Yu مصوّر محترف. تصف [الأسئلة الشائعة](https://superpicky.app/faq) الإصدار 5.0 بأنه تطبيق جديد: أُعيد بناء عرض الصور وبقي مسار الفرز كما هو."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يمكن تنزيل SuperPicky مجانًا لماك وويندوز من [موقع المشروع](https://superpicky.app/#download) أو من [إصدار GitHub](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "ماك",
            "طريقة الحصول عليه": "النسخة الكاملة، نحو 515 ميغابايت، Apple silicon، macOS 15 أو أحدث"
          },
          {
            "الخيار": "ويندوز",
            "طريقة الحصول عليه": "النسخة الكاملة، نحو 500 ميغابايت، ويندوز 10 أو 11 بنظام 64 بت"
          },
          {
            "الخيار": "إصدار Photo",
            "طريقة الحصول عليه": "نحو 20 ميغابايت، عارض فقط بلا فرز طيور أو نماذج، ماك وويندوز"
          },
          {
            "الخيار": "ماك Intel",
            "طريقة الحصول عليه": "غير مدعوم في 5.0؛ يشير الموقع إلى السلسلة 4.6"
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
        "note": "الإصدار المراجَع: 5.0.2، نُشر في 25 ديسمبر 2026 بحسب إصدار GitHub، وهو آخر تحديث للمشروع وقت الفحص. بحسب الأسئلة الشائعة يستغرق أول فرز على ماك نحو 30 إلى 40 ثانية إضافية لتجهيز النماذج. مثبّت ويندوز غير موقّع."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**كل ما يلي مأخوذ من [README](https://github.com/jamesphotography/SuperPicky#readme) أو [الأسئلة الشائعة](https://superpicky.app/faq) ولم يُختبر منه شيء.**"
        ],
        "items": [
          "**التقييم لكل دفعة.** تأتي النجوم من تنافس الصور داخل الدفعة نفسها بحسب حصص؛ وعند تفعيل التعرف على الطيور تُطبَّق الحصة لكل نوع.",
          "**تحديد النوع.** يغطي نموذج BirdTrace أكثر من 10,000 نوع ويقارن فقط مع الأنواع المسجلة في المنطقة التي تختارها.",
          "**الطيران واللقطات المتتابعة.** تُعلَّم الطيور أثناء الطيران وتُجمَّع اللقطات المتتابعة.",
          "**Lightroom.** تُكتب النجوم والأعلام وتسميات الألوان في الملف أو في ملف XMP، وتُقرأ في Lightroom عبر «قراءة البيانات الوصفية من الملفات».",
          "**متصفح النتائج.** شبكة مصغّرات ومرشحات حسب النوع والتركيز والطيران وعرض مقارنة وتقييم مجمّع.",
          "**سطر الأوامر.** يوفّر الموقع مرجعًا لواجهة CLI للتشغيل بالنصوص البرمجية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول الأسئلة الشائعة إن الفرز والتعرف على الطيور يعملان على جهازك ويعملان دون اتصال ولا تُرفع الصور.** يرسل التطبيق إحصاءات استخدام مجهولة فقط (الإصدار والنظام واللغة ومعرّف عشوائي يتغير يوميًا، دون صور أو مسارات) ويمكن إيقافها من الإعدادات، حول. وتضيف ملاحظات الإصدار أنه يتحقق مرة واحدة عند التشغيل من وجود إصدار جديد ولا ينزّل شيئًا من تلقاء نفسه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة، ولا توضح الأسئلة الشائعة هل قوائم eBird الإقليمية وبيانات الندرة مضمّنة أم تُجلب. لم نجد صفحة سياسة خصوصية على الموقع."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مصوّرو الطيور الذين لديهم آلاف ملفات RAW** ويريدون فرزًا أوليًا مجانيًا وتقييمات يقرؤها Lightroom.",
          "**من يحتفظون بنسخ احتياطية من الأصول** ويقبلون أداة قد تنقل الملفات.",
          "**مستخدمو ماك بمعالج Apple silicon وويندوز** ممن يقبلون مثبّت ويندوز غير موقّع."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة التقييم.** سرعة README (نحو 0.25 ثانية للصورة على MacBook Pro بمعالج M3 Max) ونسبة 97% لصحة النوع على 275 صورة في الموقع أرقام من المطوّر ولم تُعاد.",
          "**العمل دون اتصال.** لم تُختبر عبارات العمل دون اتصال وعدم الرفع.",
          "**صياغة الترخيص.** نص README يذكر GPL-3.0 بينما ملف LICENSE والموقع يذكران AGPL-3.0.",
          "**ترخيص النموذج.** لا تشرح المصادر المقروءة كيف ينطبق نموذج الأنواع بترخيص CC BY-NC 4.0 على العمل المدفوع.",
          "**موضوعات أخرى.** تصف المصادر الطيور فقط."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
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
        "note": "راجع المنصات والسعر والترخيص الحالية في صفحة كل مشروع. لم يُختبر أي منها مقابل SuperPicky."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SuperPicky مجاني فعلًا؟",
            "a": "نعم بحسب الموقع: بلا سعر أو اشتراك أو تسجيل، والشيفرة كلها علنية. ويذكر README نماذج من جهات خارجية بتراخيصها الخاصة، أحدها غير تجاري."
          },
          {
            "q": "هل يعمل SuperPicky مع Lightroom؟",
            "a": "يكتب النجوم والأعلام وتسميات الألوان في الملف أو في ملف XMP. الصور الموجودة في Lightroom تحتاج إلى «البيانات الوصفية» ثم «قراءة البيانات الوصفية من الملفات»، ويمكن لإضافة Lightroom Classic كتابة اسم النوع."
          },
          {
            "q": "هل يمكنني التراجع عن الفرز؟",
            "a": "تصف الأسئلة الشائعة وظيفة «إعادة الضبط» التي تعيد الصور إلى مكانها وتمسح التقييمات والأعلام التي كتبها SuperPicky، مع الاحتفاظ بالأنواع التي أكدتها."
          },
          {
            "q": "هل يعمل على جهاز ماك Intel قديم؟",
            "a": "ليس مع الإصدار 5.0. ينصح الموقع مستخدمي أجهزة Intel بالبقاء على السلسلة 4.6."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "SuperPicky وسيلة مجانية ونشطة الإصدارات لفرز جلسات كبيرة من صور الطيور على جهازك مع تقييمات يقرؤها Lightroom. الأمور التي تستحق الموازنة هي نقل الملفات وغياب دعم أجهزة Intel ومثبّت ويندوز غير الموقّع ونموذج أنواع بترخيص غير تجاري. لم يُختبر هنا شيء عن دقته أو سرعته، فجرّبه أولًا على نسخة من مجلد واحد."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع SuperPicky](https://superpicky.app/)",
          "[الأسئلة الشائعة لـ SuperPicky](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[الإصدار 5.0.2](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[ملف LICENSE](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Aftershoot](/ar/power-local-llm/aftershoot-review) — تطبيق مدفوع للفرز والتحرير.",
          "[darktable](/ar/power-local-llm/darktable-review) — معالجة RAW مجانية مع ذكاء محلي اختياري.",
          "[digiKam](/ar/power-local-llm/digikam-review) — كتالوج صور مجاني مع وسم بالذكاء الاصطناعي.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Image & Video Generation",
    "title": "SuperPicky 리뷰: 선별 중 사진 파일이 이동할 수 있음",
    "seoTitle": "SuperPicky 리뷰: 선별 중 사진 파일이 이동할 수 있음",
    "intro": "SuperPicky는 사진가 James Yu가 만든 Mac·Windows용 무료 조류 사진 선별 앱으로, 평가와 종 식별 모델이 내 컴퓨터에서 실행됩니다. [프로젝트 사이트](https://superpicky.app/)는 속도와 무료를 앞세우지만, 선별 중 파일이 이동할 수 있다는 점은 덜 두드러집니다. [FAQ](https://superpicky.app/faq)에 따르면 조류 식별을 켜면 평가된 사진이 '평면'을 고르지 않는 한 종별 폴더로 들어갑니다. 이 리뷰는 사이트, FAQ, README, 5.0.2 버전을 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 SuperPicky를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "SuperPicky 리뷰: Mac·Windows용 무료 로컬 AI 조류 사진 선별. RAW가 종별 폴더로 이동할 수 있으며 평면 모드는 제자리에서 평가. Intel Mac은 4.6.",
    "twitterDescription": "SuperPicky 리뷰: 내 컴퓨터에서 쓰는 무료 조류 사진 선별. 첫 실행 전 확인할 설정, 제외되는 Mac, 라이선스 표기 차이.",
    "audience": "Mac 또는 Windows에서 조류를 촬영하며 SuperPicky가 파일을 어떻게 다루는지, 지원 기기, 비용, 그리고 속도·정확도 주장 중 확인되지 않은 부분을 알고 싶은 분.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SuperPicky 리뷰",
    "targetKeywords": [
      "superpicky 리뷰",
      "superpicky 조류 사진 선별",
      "superpicky mac",
      "superpicky windows",
      "조류 사진 선별 프로그램",
      "superpicky aftershoot 비교"
    ],
    "current_models_mentioned": [
      "YOLO11",
      "BirdTrace",
      "TOPIQ"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**SuperPicky(5.0.2 버전, 2026년 12월 25일 공개)는 내 Mac이나 Windows PC에서 조류 사진을 평가하고 종을 알려 주는 무료 오픈소스 앱입니다.** **먼저 정리 방식 설정을 확인하십시오. 선별 중 파일이 종·평점별 폴더로 이동할 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "SuperPicky는 내 사진을 옮기거나 바꾸나요?",
        "answer": "옮길 수 있습니다. FAQ에 따르면 조류 식별을 켜면 2·3별 사진은 종별 폴더로, 1별이나 새가 없는 사진은 Other Birds로 이동하며 RAW는 JPEG와 함께 이동합니다. 평점은 RAW 옆 XMP 파일에 기록되고 원본은 건드리지 않습니다.",
        "bullets": [
          "사이트에 따르면 무료이며 구독이나 가입이 없습니다.",
          "Mac은 Apple 실리콘과 macOS 15 이상이 필요하며 Intel Mac은 4.6 계열에 머뭅니다.",
          "FAQ에 따르면 Windows 설치 파일은 코드 서명이 없어 SmartScreen이 막을 수 있습니다."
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
        "label": "SuperPicky란?",
        "anchor": "what-is-superpicky"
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
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "대안",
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
            "text": "SuperPicky는 조류 사진 폴더를 선명도와 미적 평가로 점수화하고 종을 식별해 Lightroom용 별점을 기록하는 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "폴더를 지정하면 내 컴퓨터에서 처리되고, 좋은 사진이 위로 올라오며 새가 없는 사진에는 표시가 붙습니다."
          }
        ],
        "items": [
          "버전: 5.0.2(2026년 12월 25일 공개). 사이트에 따르면 첫 코드는 2023년 12월에 작성되었습니다.",
          "플랫폼: Apple 실리콘 Mac과 64비트 Windows 10·11. 5.0은 Intel Mac을 지원하지 않습니다.",
          "파일: 선별 중 사진이 종·평점별 폴더로 이동할 수 있으며 평면 설정이면 제자리에 남습니다.",
          "라이선스: 사이트, LICENSE 파일, SKILL.md는 AGPL-3.0, README 본문은 GPL-3.0으로 적혀 있습니다.",
          "제작자: 전문 사진가 James Yu. README에 다른 기여자도 나옵니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 사이트, FAQ, README, 5.0.2 릴리스 노트에 근거합니다. PromptQuorum은 SuperPicky를 설치·실행·측정하지 않았으므로 평가 품질과 속도는 판단하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SuperPicky 설치 전에 확인할 것",
        "content": "**첫 선별 전에 정리 방식을 설정하고 폴더를 백업하십시오.**",
        "items": [
          "사이트가 앞세우지 않는 점: [FAQ](https://superpicky.app/faq)에 따르면 조류 식별을 켜면 평가된 사진이 종별 폴더로 이동하고 RAW는 JPEG와 함께 움직입니다. 정리 방식을 평면으로 하면 제자리에서 평가되고, 초기화로 되돌릴 수 있습니다.",
          "알려진 제한: [5.0 버전](https://superpicky.app/faq)은 Intel Mac을 지원하지 않아 4.6 계열에 머물며, 기존 4.x 창과 자르기 작업 공간은 없어졌습니다.",
          "주의: Windows 설치 파일은 서명되지 않았고, [README](https://github.com/jamesphotography/SuperPicky#readme)는 종 식별 모델 BirdTrace를 비상업용 CC BY-NC 4.0으로 표기하므로 사진을 판매한다면 조건을 확인하십시오.",
          "대안: 유료 선별·편집 앱 [Aftershoot](/ko/power-local-llm/aftershoot-review), 무료 RAW 현상 [darktable](/ko/power-local-llm/darktable-review), 무료 사진 카탈로그 [digiKam](/ko/power-local-llm/digikam-review).",
          "이 페이지가 더하는 것: FAQ, README, LICENSE에 흩어진 파일 이동, 플랫폼 제한, 라이선스 요점을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 SuperPicky를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-superpicky",
        "title": "SuperPicky란?",
        "content": [
          "**SuperPicky는 로컬 AI 모델로 조류 사진을 선별하고 결과를 파일에 기록하는 데스크톱 앱입니다.** [README](https://github.com/jamesphotography/SuperPicky#readme)에 따르면 사진마다 새를 찾고, 머리 선명도와 미적 평가를 확인하고, 카메라의 초점 위치를 읽고, 종을 식별하고, 연사를 묶고, 비행 사진을 표시하며, 별 1~3개를 줍니다.",
          "코드는 [jamesphotography/SuperPicky](https://github.com/jamesphotography/SuperPicky)에 공개되어 있고 제작자 James Yu는 전문 사진가입니다. [FAQ](https://superpicky.app/faq)는 5.0을 새 앱으로 설명하며, 사진 보기 부분이 다시 만들어졌고 선별 흐름은 그대로입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**SuperPicky는 [프로젝트 사이트](https://superpicky.app/#download) 또는 [GitHub 릴리스](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)에서 Mac과 Windows용을 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Mac",
            "받는 방법": "전체 버전, 약 515 MB, Apple 실리콘, macOS 15 이상"
          },
          {
            "항목": "Windows",
            "받는 방법": "전체 버전, 약 500 MB, 64비트 Windows 10·11"
          },
          {
            "항목": "Photo 버전",
            "받는 방법": "약 20 MB, 조류 선별과 모델이 없는 뷰어 전용, Mac·Windows"
          },
          {
            "항목": "Intel Mac",
            "받는 방법": "5.0에서 미지원. 사이트는 4.6 계열을 안내"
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
        "note": "확인한 버전: 5.0.2. GitHub 릴리스에 따르면 2026년 12월 25일에 공개되었으며 확인 시점의 최신 업스트림 업데이트입니다. FAQ에 따르면 Mac에서는 모델 준비 때문에 첫 선별이 약 30~40초 더 걸립니다. Windows 설치 파일은 코드 서명이 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 내용은 모두 [README](https://github.com/jamesphotography/SuperPicky#readme)나 [FAQ](https://superpicky.app/faq)에서 가져왔으며 직접 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**배치 단위 평가.** 별점은 같은 배치 안의 사진끼리 경쟁해 할당량으로 정해지며, 조류 식별을 켜면 종별로 할당됩니다.",
          "**종 식별.** BirdTrace 모델은 1만 종 이상을 다루며 선택한 지역에 기록된 종과만 비교합니다.",
          "**비행과 연사.** 비행 중인 새에 표시를 하고 연사를 묶습니다.",
          "**Lightroom.** 별점, 플래그, 색상 라벨을 파일이나 XMP에 기록하며 Lightroom에서는 파일에서 메타데이터 읽기로 확인합니다.",
          "**결과 브라우저.** 썸네일 격자, 종·초점·비행별 필터, 비교 보기, 일괄 평가.",
          "**명령줄.** 사이트에 스크립트 실행용 CLI 참조가 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**FAQ에 따르면 선별과 조류 식별은 내 컴퓨터에서 이루어지고 오프라인에서도 동작하며 사진은 업로드되지 않습니다.** 앱이 보내는 것은 익명 사용 통계(버전, 시스템, 언어, 매일 바뀌는 임의 ID이며 사진과 경로는 제외)뿐이고 설정의 정보에서 끌 수 있습니다. 릴리스 노트에 따르면 시작할 때 한 번 새 버전을 확인하며 스스로 내려받지는 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작자의 설명이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았으며, eBird 지역 목록과 희귀도 데이터가 내장인지 내려받는지는 FAQ에 나오지 않습니다. 사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**수천 장의 RAW를 촬영하는 조류 사진가** 중 무료 1차 선별과 Lightroom에서 읽히는 평점을 원하는 분.",
          "**원본을 백업해 두는 분**으로 파일을 옮길 수 있는 도구를 받아들일 수 있는 분.",
          "**Apple 실리콘 Mac과 Windows 사용자**로 서명되지 않은 Windows 설치 파일을 감수할 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**평가 품질.** README의 속도(M3 Max MacBook Pro에서 장당 약 0.25초)와 사이트의 275장 기준 종 정확도 97%는 제작자의 수치이며 재현하지 않았습니다.",
          "**오프라인 동작.** 오프라인 사용과 업로드 없음이라는 설명은 테스트하지 않았습니다.",
          "**라이선스 표기.** README 본문은 GPL-3.0, LICENSE 파일과 사이트는 AGPL-3.0입니다.",
          "**모델 라이선스.** CC BY-NC 4.0 종 식별 모델이 유료 작업에 어떻게 적용되는지는 읽은 자료에 설명이 없습니다.",
          "**다른 피사체.** 자료는 조류만 설명합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "최신 플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오. 어느 것도 SuperPicky와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SuperPicky는 정말 무료인가요?",
            "a": "사이트에 따르면 가격, 구독, 가입이 없고 코드는 모두 공개되어 있습니다. README에는 각자의 라이선스를 가진 외부 모델이 나열되며 그중 하나는 비상업용입니다."
          },
          {
            "q": "SuperPicky를 Lightroom에서 쓸 수 있나요?",
            "a": "별점, 플래그, 색상 라벨을 파일이나 XMP에 기록합니다. 이미 Lightroom에 있는 사진은 메타데이터 메뉴의 파일에서 메타데이터 읽기가 필요하며, Lightroom Classic 플러그인으로 종 이름을 기록할 수 있습니다."
          },
          {
            "q": "선별을 되돌릴 수 있나요?",
            "a": "FAQ는 사진을 원래 위치로 되돌리고 SuperPicky가 기록한 평점과 플래그를 지우는 초기화 기능을 설명하며, 확인한 종은 유지됩니다."
          },
          {
            "q": "오래된 Intel Mac에서 되나요?",
            "a": "5.0 버전에서는 되지 않습니다. 사이트는 Intel Mac 사용자에게 4.6 계열을 계속 쓰라고 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "SuperPicky는 대량의 조류 사진을 내 컴퓨터에서 선별할 수 있는 무료이면서 릴리스가 활발한 방법이며 평점은 Lightroom에서 읽힙니다. 따져 볼 점은 파일 이동, Intel Mac 미지원, 서명되지 않은 Windows 설치 파일, 비상업용 라이선스의 종 식별 모델입니다. 정확도와 속도는 여기서 테스트하지 않았으므로 먼저 폴더 사본으로 시험해 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[SuperPicky 웹사이트](https://superpicky.app/)",
          "[SuperPicky FAQ](https://superpicky.app/faq)",
          "[README](https://github.com/jamesphotography/SuperPicky#readme)",
          "[5.0.2 릴리스](https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2)",
          "[LICENSE 파일](https://github.com/jamesphotography/SuperPicky/blob/master/LICENSE)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Aftershoot](/ko/power-local-llm/aftershoot-review) — 유료 선별·편집 앱.",
          "[darktable](/ko/power-local-llm/darktable-review) — 선택형 로컬 AI를 갖춘 무료 RAW 현상.",
          "[digiKam](/ko/power-local-llm/digikam-review) — AI 태그가 있는 무료 사진 카탈로그.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
