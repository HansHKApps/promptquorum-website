// Commonplace review: offline research assistant for Android
// Slug: commonplace-review. Sources read 2026-12-25; PromptQuorum has not installed or tested the app.
// Fact file: docs/name-search-facts/commonplace.md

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
  "theme": "Mobile & Edge LLMs",
  "originalSource": "https://askcommonplace.app",
  "nugget": {
    "angle": "double disk space",
    "fact": "The first import needs about twice the file size in free storage, on top of 8 GB of RAM; speed figures come from a Pixel 10 only.",
    "sourceUrl": "https://askcommonplace.app",
    "readDate": "2026-12-25"
  },
  "title": "Commonplace Offline AI: 8 GB RAM and Double Disk Space",
  "seoTitle": "Commonplace Offline AI: 8 GB RAM and Double Disk Space",
  "intro": "Commonplace is a free Android app that answers questions from Wikipedia and other reference text stored on the phone. This page covers what the setup needs, what the maker measured and what to check first. It is based on the official site, the repository and the release notes read on 25 December 2026; PromptQuorum has not installed or tested the app.",
  "metaDescription": "Commonplace answers from Wikipedia offline on Android. It needs 8 GB RAM and about twice the pack size free for setup. Speed was measured on a Pixel 10.",
  "twitterDescription": "Commonplace: a free Android app for cited answers from offline Wikipedia. Setup storage, phone limits and open questions, not tested by us.",
  "audience": "Android users who want reference answers without a network connection and want to know the storage, phone and data limits first.",
  "readTime": "5 min read",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace offline AI",
  "targetKeywords": [
    "commonplace app",
    "askcommonplace",
    "commonplace offline ai android",
    "offline wikipedia ai app",
    "commonplace apk",
    "offline research assistant android"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplace is a free, Apache-2.0 Android app that writes cited answers from reference packs stored on your phone.** **Plan for large downloads: the first import needs about twice their size in free storage.**",
  "quickAnswerTop": {
    "en": {
      "question": "Does Commonplace work without internet?",
      "answer": "Yes, after setup. The app asks for no internet permission; you download the library once with your browser and the app imports it.",
      "bullets": [
        "Needs Android 12 or later, a 64-bit ARM phone and 8 GB of RAM.",
        "Starter set: 11.3 GB for 12 GB phones, 8.1 GB for 8 GB phones.",
        "No Google Play Services needed."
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
      "label": "How Commonplace Works",
      "anchor": "overview"
    },
    {
      "label": "Get It",
      "anchor": "get-it"
    },
    {
      "label": "Phone and Storage Requirements",
      "anchor": "requirements"
    },
    {
      "label": "Features and Maker Measurements",
      "anchor": "key-features"
    },
    {
      "label": "Data Flow and Privacy",
      "anchor": "privacy"
    },
    {
      "label": "Who It Fits",
      "anchor": "who-should-use"
    },
    {
      "label": "Alternatives",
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
          "text": "Commonplace is an offline Android assistant that finds passages in stored reference works and has a small model on the phone write a cited answer."
        },
        {
          "type": "plain-terms",
          "text": "You ask a question in airplane mode and get a short answer with numbered sources you can open."
        }
      ],
      "items": [
        "Current release: version 0.4.1, published 14 November 2026.",
        "Models: Ling-3.0-tiny or MiniCPM5-2B on the CPU; Gemma 4 E2B only on the Pixel 10 chip.",
        "Speed figures come from one phone, a Pixel 10.",
        "The developer publishes as 0xPD33 and built it for a poidh bounty."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Based on the official site, repository and release notes. PromptQuorum has not installed or tested Commonplace."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Before You Install",
      "content": "**The library is an English snapshot, so check that it covers what you want to ask.**",
      "items": [
        "Not said up front: per the [install guide](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), the starter Wikipedia is a dump of 1 September 2026, and new pack builds are only announced through a new app version. The listed packs are English sources.",
        "Known limits: the [release notes](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1) list a wrong answer about a squeaky door hinge, a wrong Eurovision 2025 answer and citations that can point to the wrong article.",
        "Be careful: the site says community members launched a token named Commonplace and that the developer receives a share of its trading fees. The token is not part of the app and you do not need it. No privacy policy or imprint page was found.",
        "Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review) to chat with a model on a phone.",
        "What this page adds: storage, phone and data limits in one place."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "How Commonplace Works",
      "content": [
        "**A desktop computer prepares the library once; the phone only searches it and writes the answer.**",
        "According to the README, the app combines keyword and meaning search, shows the best passage first and then writes an answer with numbered citations. Code, not a second model, underlines a sentence when the evidence does not contain one of its numbers. A comparison searches each item separately."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Get It",
      "content": [
        "**The app is an APK download; no app-store listing is linked on the site or README.**"
      ],
      "columns": [
        "Item",
        "Link"
      ],
      "rows": [
        {
          "Item": "Android APK",
          "Link": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "Item": "Website",
          "Link": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "Item": "Source code",
          "Link": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "Item": "Library packs",
          "Link": "[commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs) on Hugging Face"
        },
        {
          "Item": "Privacy policy",
          "Link": "None found"
        }
      ],
      "note": "Version 0.4.1, the latest release and update (14 November 2026). The APK is about 238 MB and the release notes give its SHA-256."
    },
    "requirements": {
      "id": "requirements",
      "title": "Phone and Storage Requirements",
      "itemHeadings": true,
      "content": [
        "**The model packs, not the app, set the storage need.**"
      ],
      "columns": [
        "Item",
        "What the maker states"
      ],
      "rows": [
        {
          "Item": "Phone",
          "What the maker states": "Android 12 or later, 64-bit ARM"
        },
        {
          "Item": "Memory",
          "What the maker states": "8 GB of RAM; peak use 5.4 GB with Ling, 2.6 GB with MiniCPM, 2.3 GB with Gemma"
        },
        {
          "Item": "Reference shelf",
          "What the maker states": "2.0 GB, recommended: travel, textbooks, how-to and medical pages"
        },
        {
          "Item": "Full English Wikipedia",
          "What the maker states": "19.2 GB, replaces the starter Wikipedia"
        },
        {
          "Item": "Limit",
          "What the maker states": "The app refuses imports above 50 GB in total"
        }
      ],
      "note": "On slow Wi-Fi the maker reports 3 hours for the 11.3 GB file. The developer tests on a Pixel 10 with GrapheneOS."
    },
    "features": {
      "id": "key-features",
      "title": "Features and Maker Measurements",
      "content": [
        "**These come from the README, install guide and release notes; none was tested by us.**"
      ],
      "items": [
        "**Your own files.** PDF, text and Markdown; scanned PDFs without a text layer do not work, and PDF import needs Android 15 or an updated Android 12 to 14.",
        "**Voice.** Optional voice input is English only; read aloud uses an offline voice.",
        "**Quality.** On 100 graded questions the maker reports 64% of the score of Claude Opus 5.5 with web search, and 47% without the library. The online baseline wins almost every single question, and the run predates version 0.4.0.",
        "**Speed.** Median first word about 1.3 seconds with Gemma and about 6 seconds with Ling on the CPU, both on a Pixel 10."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Data Flow and Privacy",
      "content": [
        "**According to the repository, the app manifest removes both network permissions, so Android should block any connection.** The maker says the release script stops if the internet permission appears.",
        "The microphone permission is for voice input. A Diagnostics report can be sent through your browser; the maker says it holds none of your questions. PromptQuorum has not inspected the APK or its traffic."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Who It Fits",
      "items": [
        "**Travellers and offline users** who want cited reference answers.",
        "**GrapheneOS users** who want an app with no Google Play Services.",
        "**Not a fit** for current events, non-English sources or phones short on storage."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternatives",
      "itemHeadings": true,
      "columns": [
        "App",
        "Platforms",
        "Price / license",
        "Key difference"
      ],
      "rows": [
        {
          "App": "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
          "Platforms": "iOS, Android",
          "Price / license": "Free / MIT",
          "Key difference": "General chat with a model you load"
        },
        {
          "App": "[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review)",
          "Platforms": "iOS, Android, Mac",
          "Price / license": "Free / Apache 2.0",
          "Key difference": "Google app for on-device Gemma models"
        },
        {
          "App": "[Local Deep Research](/power-local-llm/local-deep-research-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / MIT",
          "Key difference": "Cited research with web search on a computer"
        }
      ],
      "note": "None was tested against Commonplace."
    },
    "faq": {
      "id": "faq",
      "title": "Frequently Asked Questions",
      "faqs": [
        {
          "q": "Is Commonplace on iPhone?",
          "a": "The site and README list Android only. An open GitHub issue asks about an iOS port."
        },
        {
          "q": "Do updates keep my downloaded packs?",
          "a": "The changelog says every release uses the same signing certificate, so it installs over the previous one and keeps installed packs."
        },
        {
          "q": "What license do the models and packs have?",
          "a": "The app code is Apache-2.0; packs and models keep their own licences, for example CC BY-SA 4.0 for Wikipedia and MIT for Ling-3.0-tiny."
        },
        {
          "q": "Can it answer without a source in the library?",
          "a": "The README says the model states that the sources do not answer and may then use general knowledge, with those sentences underlined."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "Commonplace is a focused choice for offline, cited lookups on a recent Android phone with room to spare. Treat its answers as a starting point and open the cited passage, especially for medical or how-to questions. It is not a source of medical advice."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[Commonplace site](https://askcommonplace.app), read 25 December 2026.",
        "[README and code](https://github.com/0xPD33/commonplace), read 25 December 2026.",
        "[Install guide](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), read 25 December 2026.",
        "[Release 0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1), 14 November 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Related Reading",
      "items": [
        "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review)",
        "[Google AI Edge Gallery Review](/power-local-llm/google-ai-edge-gallery-review)",
        "[Local Deep Research Review](/power-local-llm/local-deep-research-review)",
        "[Local AI Software Directory](/directory)"
      ]
    }
  },
  "schema": {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Commonplace Offline AI: 8 GB RAM and Double Disk Space",
    "description": "Commonplace answers from Wikipedia offline on Android. It needs 8 GB RAM and about twice the pack size free for setup. Speed was measured on a Pixel 10.",
    "url": "https://www.promptquorum.com/power-local-llm/commonplace-review",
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
        "@type": "SoftwareApplication",
        "name": "Commonplace",
        "operatingSystem": "Android",
        "softwareVersion": "0.4.1",
        "url": "https://askcommonplace.app",
        "license": "Apache-2.0"
      }
    ],
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.promptquorum.com/power-local-llm/commonplace-review"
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
        "name": "Commonplace Offline AI: 8 GB RAM and Double Disk Space",
        "item": "https://www.promptquorum.com/power-local-llm/commonplace-review"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplace offline: 8 GB RAM und doppelter Speicher",
  "seoTitle": "Commonplace offline: 8 GB RAM und doppelter Speicher",
  "intro": "Commonplace ist eine kostenlose Android-App, die Fragen aus Wikipedia und anderen Nachschlagewerken beantwortet, die auf dem Handy gespeichert sind. Diese Seite zeigt, was die Einrichtung braucht, was der Entwickler gemessen hat und was Sie vorher prüfen sollten. Grundlage sind die offizielle Website, das Repository und die Versionshinweise, gelesen am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.",
  "metaDescription": "Commonplace antwortet offline aus Wikipedia auf Android. Nötig: 8 GB RAM und zur Einrichtung etwa doppelt so viel freier Speicher wie die Pakete.",
  "twitterDescription": "Commonplace: kostenlose Android-App für belegte Antworten aus Offline-Wikipedia. Speicherbedarf, Grenzen und offene Fragen, von uns nicht getestet.",
  "audience": "Android-Nutzer, die Nachschlageantworten ohne Netz möchten und zuerst Speicher-, Geräte- und Datengrenzen kennen wollen.",
  "readTime": "5 Min. Lesezeit",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace Offline-KI",
  "targetKeywords": [
    "commonplace app",
    "askcommonplace",
    "commonplace offline ki android",
    "offline wikipedia ki app",
    "commonplace apk",
    "offline recherche assistent android"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplace ist eine kostenlose Android-App unter Apache-2.0, die belegte Antworten aus Wissenspaketen auf Ihrem Handy schreibt.** **Rechnen Sie mit großen Downloads: Der erste Import braucht etwa doppelt so viel freien Speicher.**",
  "quickAnswerTop": {
    "de": {
      "question": "Funktioniert Commonplace ohne Internet?",
      "answer": "Ja, nach der Einrichtung. Die App verlangt keine Internet-Berechtigung; Sie laden die Bibliothek einmal mit dem Browser, dann importiert die App sie.",
      "bullets": [
        "Android 12 oder neuer, 64-Bit-ARM-Gerät und 8 GB RAM.",
        "Starterpaket: 11,3 GB für 12-GB-Handys, 8,1 GB für 8-GB-Handys.",
        "Google Play-Dienste sind nicht nötig."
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
      "label": "So arbeitet Commonplace",
      "anchor": "overview"
    },
    {
      "label": "Herunterladen",
      "anchor": "get-it"
    },
    {
      "label": "Anforderungen an Handy und Speicher",
      "anchor": "requirements"
    },
    {
      "label": "Funktionen und Messungen des Entwicklers",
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
      "label": "Alternativen",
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
          "text": "Commonplace ist ein Offline-Assistent für Android, der Textstellen in gespeicherten Nachschlagewerken findet und ein kleines Modell auf dem Handy eine belegte Antwort schreiben lässt."
        },
        {
          "type": "plain-terms",
          "text": "Sie fragen im Flugmodus und erhalten eine kurze Antwort mit nummerierten Quellen zum Öffnen."
        }
      ],
      "items": [
        "Aktuelle Version: 0.4.1, veröffentlicht am 14. November 2026.",
        "Modelle: Ling-3.0-tiny oder MiniCPM5-2B auf der CPU; Gemma 4 E2B nur auf dem Chip des Pixel 10.",
        "Die Geschwindigkeitswerte stammen von einem einzigen Gerät, einem Pixel 10.",
        "Der Entwickler tritt als 0xPD33 auf und baute die App für eine poidh-Prämie."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Basiert auf Website, Repository und Versionshinweisen. PromptQuorum hat Commonplace nicht installiert oder getestet."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Vor der Installation",
      "content": "**Die Bibliothek ist ein englischer Stand. Prüfen Sie, ob sie Ihre Fragen abdeckt.**",
      "items": [
        "Nicht vorneweg gesagt: Laut [Installationsanleitung](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md) ist die Wikipedia im Starterpaket ein Abzug vom 1. September 2026, und neue Paketstände werden nur über eine neue App-Version angezeigt. Die aufgeführten Pakete sind englische Quellen.",
        "Bekannte Grenzen: Die [Versionshinweise](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1) nennen eine falsche Antwort zu einem quietschenden Türscharnier, eine falsche Antwort zum Eurovision 2025 und Zitate, die auf den falschen Artikel zeigen können.",
        "Vorsicht: Laut Website haben Mitglieder der Community einen Token namens Commonplace gestartet, und der Entwickler erhält einen Anteil der Handelsgebühren. Der Token ist kein Teil der App und wird nicht benötigt. Eine Datenschutzerklärung oder ein Impressum wurde nicht gefunden.",
        "Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review), um auf dem Handy mit einem Modell zu chatten.",
        "Was diese Seite ergänzt: Speicher-, Geräte- und Datengrenzen an einer Stelle."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "So arbeitet Commonplace",
      "content": [
        "**Ein Desktop-Rechner bereitet die Bibliothek einmal vor; das Handy durchsucht sie nur und schreibt die Antwort.**",
        "Laut README kombiniert die App Stichwort- und Bedeutungssuche, zeigt zuerst die beste Textstelle und schreibt dann eine Antwort mit nummerierten Belegen. Programmcode, kein zweites Modell, unterstreicht einen Satz, wenn die Belege eine seiner Zahlen nicht enthalten. Bei Vergleichen wird jeder Gegenstand einzeln gesucht."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Herunterladen",
      "content": [
        "**Die App wird als APK geladen; Website und README verlinken keinen App-Store-Eintrag.**"
      ],
      "columns": [
        "Eintrag",
        "Link"
      ],
      "rows": [
        {
          "Eintrag": "Android-APK",
          "Link": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "Eintrag": "Website",
          "Link": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "Eintrag": "Quellcode",
          "Link": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "Eintrag": "Wissenspakete",
          "Link": "[commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs) auf Hugging Face"
        },
        {
          "Eintrag": "Datenschutzerklärung",
          "Link": "Keine gefunden"
        }
      ],
      "note": "Version 0.4.1, die neueste Veröffentlichung und das letzte Update (14. November 2026). Die APK ist rund 238 MB groß, die Versionshinweise nennen ihre SHA-256."
    },
    "requirements": {
      "id": "requirements",
      "title": "Anforderungen an Handy und Speicher",
      "itemHeadings": true,
      "content": [
        "**Nicht die App, sondern die Modellpakete bestimmen den Speicherbedarf.**"
      ],
      "columns": [
        "Punkt",
        "Angabe des Entwicklers"
      ],
      "rows": [
        {
          "Punkt": "Handy",
          "Angabe des Entwicklers": "Android 12 oder neuer, 64-Bit-ARM"
        },
        {
          "Punkt": "Arbeitsspeicher",
          "Angabe des Entwicklers": "8 GB RAM; Spitzenwert 5,4 GB mit Ling, 2,6 GB mit MiniCPM, 2,3 GB mit Gemma"
        },
        {
          "Punkt": "Reference shelf",
          "Angabe des Entwicklers": "2,0 GB, empfohlen: Reise, Lehrbücher, Anleitungen und Medizinseiten"
        },
        {
          "Punkt": "Volle englische Wikipedia",
          "Angabe des Entwicklers": "19,2 GB, ersetzt die Starter-Wikipedia"
        },
        {
          "Punkt": "Grenze",
          "Angabe des Entwicklers": "Die App lehnt Importe über insgesamt 50 GB ab"
        }
      ],
      "note": "Bei langsamem WLAN berichtet der Entwickler 3 Stunden für die 11,3-GB-Datei. Er testet auf einem Pixel 10 mit GrapheneOS."
    },
    "features": {
      "id": "key-features",
      "title": "Funktionen und Messungen des Entwicklers",
      "content": [
        "**Die Angaben stammen aus README, Anleitung und Versionshinweisen; wir haben keine getestet.**"
      ],
      "items": [
        "**Eigene Dateien.** PDF, Text und Markdown; gescannte PDFs ohne Textebene funktionieren nicht, und der PDF-Import braucht Android 15 oder ein aktualisiertes Android 12 bis 14.",
        "**Sprache.** Die optionale Spracheingabe gibt es nur auf Englisch; das Vorlesen nutzt eine Offline-Stimme.",
        "**Qualität.** Bei 100 bewerteten Fragen nennt der Entwickler 64% der Punktzahl von Claude Opus 5.5 mit Websuche, ohne Bibliothek 47%. Die Online-Vergleichsbasis gewinnt fast jede einzelne Frage, und der Lauf ist älter als Version 0.4.0.",
        "**Tempo.** Erstes Wort im Median nach etwa 1,3 Sekunden mit Gemma und etwa 6 Sekunden mit Ling auf der CPU, beides auf einem Pixel 10."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Datenfluss und Datenschutz",
      "content": [
        "**Laut Repository entfernt das App-Manifest beide Netzwerkberechtigungen, sodass Android jede Verbindung blockieren sollte.** Laut Entwickler bricht das Release-Skript ab, falls die Internet-Berechtigung auftaucht.",
        "Die Mikrofonberechtigung dient der Spracheingabe. Ein Diagnosebericht lässt sich über Ihren Browser senden; laut Entwickler enthält er keine Ihrer Fragen. PromptQuorum hat die APK und ihren Datenverkehr nicht untersucht."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Für wen es passt",
      "items": [
        "**Reisende und Offline-Nutzer**, die belegte Nachschlageantworten möchten.",
        "**GrapheneOS-Nutzer**, die eine App ohne Google Play-Dienste suchen.",
        "**Nicht geeignet** für aktuelle Ereignisse, nicht englische Quellen oder knappen Speicher."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternativen",
      "itemHeadings": true,
      "columns": [
        "App",
        "Plattformen",
        "Preis / Lizenz",
        "Hauptunterschied"
      ],
      "rows": [
        {
          "App": "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
          "Plattformen": "iOS, Android",
          "Preis / Lizenz": "Kostenlos / MIT",
          "Hauptunterschied": "Allgemeiner Chat mit selbst geladenem Modell"
        },
        {
          "App": "[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review)",
          "Plattformen": "iOS, Android, Mac",
          "Preis / Lizenz": "Kostenlos / Apache 2.0",
          "Hauptunterschied": "Google-App für Gemma-Modelle auf dem Gerät"
        },
        {
          "App": "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / MIT",
          "Hauptunterschied": "Belegte Recherche mit Websuche am Rechner"
        }
      ],
      "note": "Keine davon wurde gegen Commonplace getestet."
    },
    "faq": {
      "id": "faq",
      "title": "Häufige Fragen",
      "faqs": [
        {
          "q": "Gibt es Commonplace für das iPhone?",
          "a": "Website und README nennen nur Android. Ein offenes GitHub-Issue fragt nach einer iOS-Portierung."
        },
        {
          "q": "Bleiben geladene Pakete bei Updates erhalten?",
          "a": "Laut Changelog nutzt jede Version dasselbe Signaturzertifikat, wird über die alte installiert und behält die Pakete."
        },
        {
          "q": "Unter welchen Lizenzen stehen Modelle und Pakete?",
          "a": "Der App-Code steht unter Apache-2.0; Pakete und Modelle behalten eigene Lizenzen, etwa CC BY-SA 4.0 für Wikipedia und MIT für Ling-3.0-tiny."
        },
        {
          "q": "Antwortet die App ohne passende Quelle?",
          "a": "Laut README sagt das Modell, dass die Quellen keine Antwort geben, und nutzt dann eventuell Allgemeinwissen, dessen Sätze unterstrichen werden."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Fazit",
      "content": "Commonplace ist eine fokussierte Wahl für belegte Offline-Recherchen auf einem neueren Android-Handy mit viel freiem Platz. Nehmen Sie die Antworten als Ausgangspunkt und öffnen Sie die zitierte Stelle, besonders bei Medizin- oder Anleitungsfragen. Die App ersetzt keine medizinische Beratung."
    },
    "sources": {
      "id": "sources",
      "title": "Quellen",
      "items": [
        "[Commonplace-Website](https://askcommonplace.app), gelesen am 25. Dezember 2026.",
        "[README und Code](https://github.com/0xPD33/commonplace), gelesen am 25. Dezember 2026.",
        "[Installationsanleitung](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), gelesen am 25. Dezember 2026.",
        "[Version 0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1), 14. November 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Weiterführende Artikel",
      "items": [
        "[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review)",
        "[Google-AI-Edge-Gallery-Rezension](/de/power-local-llm/google-ai-edge-gallery-review)",
        "[Local-Deep-Research-Rezension](/de/power-local-llm/local-deep-research-review)",
        "[Verzeichnis lokaler KI-Software](/de/directory)"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplace hors ligne : 8 Go de RAM et double espace",
  "seoTitle": "Commonplace hors ligne : 8 Go de RAM et double espace",
  "intro": "Commonplace est une application Android gratuite qui répond aux questions à partir de Wikipédia et d'autres ouvrages de référence stockés sur le téléphone. Cette page présente les besoins de l'installation, les mesures du développeur et les points à vérifier. Elle s'appuie sur le site officiel, le dépôt et les notes de version consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé l'application.",
  "metaDescription": "Commonplace répond hors ligne depuis Wikipédia sur Android. Il faut 8 Go de RAM et, à l'installation, environ le double de la taille des packs libre.",
  "twitterDescription": "Commonplace : application Android gratuite à réponses sourcées depuis Wikipédia hors ligne. Stockage, limites et points ouverts, non testée par nous.",
  "audience": "Utilisateurs d'Android qui veulent des réponses de référence sans réseau et connaître d'abord les limites de stockage, d'appareil et de données.",
  "readTime": "5 min de lecture",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace IA hors ligne",
  "targetKeywords": [
    "application commonplace",
    "askcommonplace",
    "commonplace ia hors ligne android",
    "application ia wikipedia hors ligne",
    "commonplace apk",
    "assistant de recherche hors ligne android"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplace est une application Android gratuite sous Apache-2.0 qui rédige des réponses sourcées à partir de packs stockés sur votre téléphone.** **Prévoyez de gros téléchargements : la première importation demande environ le double de leur taille en espace libre.**",
  "quickAnswerTop": {
    "fr": {
      "question": "Commonplace fonctionne-t-il sans Internet ?",
      "answer": "Oui, après l'installation. L'application ne demande aucune permission Internet ; vous téléchargez la bibliothèque une fois avec le navigateur, puis l'application l'importe.",
      "bullets": [
        "Android 12 ou plus récent, téléphone ARM 64 bits et 8 Go de RAM.",
        "Pack de départ : 11,3 Go pour les téléphones de 12 Go, 8,1 Go pour ceux de 8 Go.",
        "Aucun service Google Play requis."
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
      "label": "Avant d'installer",
      "anchor": "before-you-install"
    },
    {
      "label": "Comment fonctionne Commonplace",
      "anchor": "overview"
    },
    {
      "label": "Téléchargement",
      "anchor": "get-it"
    },
    {
      "label": "Téléphone et stockage requis",
      "anchor": "requirements"
    },
    {
      "label": "Fonctions et mesures du développeur",
      "anchor": "key-features"
    },
    {
      "label": "Flux de données et confidentialité",
      "anchor": "privacy"
    },
    {
      "label": "Pour qui",
      "anchor": "who-should-use"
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
          "text": "Commonplace est un assistant Android hors ligne qui trouve des passages dans des ouvrages stockés et fait rédiger une réponse sourcée par un petit modèle sur le téléphone."
        },
        {
          "type": "plain-terms",
          "text": "Vous posez une question en mode avion et obtenez une réponse courte avec des sources numérotées à ouvrir."
        }
      ],
      "items": [
        "Version actuelle : 0.4.1, publiée le 14 novembre 2026.",
        "Modèles : Ling-3.0-tiny ou MiniCPM5-2B sur le CPU ; Gemma 4 E2B seulement sur la puce du Pixel 10.",
        "Les chiffres de vitesse viennent d’un seul téléphone, un Pixel 10.",
        "Le développeur publie sous le nom 0xPD33 et a créé l’application pour une prime poidh."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "D'après le site, le dépôt et les notes de version. PromptQuorum n'a ni installé ni testé Commonplace."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Avant d'installer",
      "content": "**La bibliothèque est un instantané en anglais : vérifiez qu'elle couvre vos questions.**",
      "items": [
        "Non dit d'emblée : selon le [guide d'installation](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), la Wikipédia de départ est un dump du 1er septembre 2026 et les nouveaux packs ne sont signalés que par une nouvelle version de l'application. Les packs listés sont des sources en anglais.",
        "Limites connues : les [notes de version](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1) citent une réponse erronée sur une charnière qui grince, une autre sur l'Eurovision 2025 et des citations pouvant renvoyer au mauvais article.",
        "Prudence : le site indique que des membres de la communauté ont lancé un jeton nommé Commonplace et que le développeur reçoit une part des frais d'échange. Le jeton ne fait pas partie de l'application et n'est pas nécessaire. Aucune politique de confidentialité ni mention légale trouvée.",
        "Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) pour discuter avec un modèle sur le téléphone.",
        "Ce que cette page ajoute : les limites de stockage, d'appareil et de données au même endroit."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Comment fonctionne Commonplace",
      "content": [
        "**Un ordinateur prépare la bibliothèque une fois ; le téléphone ne fait que la consulter et rédiger la réponse.**",
        "Selon le README, l'application combine recherche par mots-clés et par sens, affiche d'abord le meilleur passage puis rédige une réponse avec des citations numérotées. C'est du code, et non un second modèle, qui souligne une phrase lorsqu'un de ses chiffres est absent des preuves. Une comparaison recherche chaque élément séparément."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Téléchargement",
      "content": [
        "**L'application se télécharge en APK ; le site et le README ne pointent vers aucune fiche de boutique.**"
      ],
      "columns": [
        "Élément",
        "Lien"
      ],
      "rows": [
        {
          "Élément": "APK Android",
          "Lien": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "Élément": "Site web",
          "Lien": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "Élément": "Code source",
          "Lien": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "Élément": "Packs de la bibliothèque",
          "Lien": "[commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs) sur Hugging Face"
        },
        {
          "Élément": "Politique de confidentialité",
          "Lien": "Aucune trouvée"
        }
      ],
      "note": "Version 0.4.1, dernière publication et dernière mise à jour (14 novembre 2026). L'APK pèse environ 238 Mo et les notes indiquent son SHA-256."
    },
    "requirements": {
      "id": "requirements",
      "title": "Téléphone et stockage requis",
      "itemHeadings": true,
      "content": [
        "**Ce sont les packs de modèles, pas l'application, qui fixent le besoin de stockage.**"
      ],
      "columns": [
        "Point",
        "Ce qu’indique le développeur"
      ],
      "rows": [
        {
          "Point": "Téléphone",
          "Ce qu’indique le développeur": "Android 12 ou plus récent, ARM 64 bits"
        },
        {
          "Point": "Mémoire",
          "Ce qu’indique le développeur": "8 Go de RAM ; pic de 5,4 Go avec Ling, 2,6 Go avec MiniCPM, 2,3 Go avec Gemma"
        },
        {
          "Point": "Reference shelf",
          "Ce qu’indique le développeur": "2,0 Go, conseillé : voyage, manuels, guides pratiques, santé"
        },
        {
          "Point": "Wikipédia anglaise complète",
          "Ce qu’indique le développeur": "19,2 Go, remplace la Wikipédia de départ"
        },
        {
          "Point": "Limite",
          "Ce qu’indique le développeur": "L'application refuse les importations au-delà de 50 Go au total"
        }
      ],
      "note": "Avec un Wi-Fi lent, le développeur signale 3 heures pour le fichier de 11,3 Go. Il teste sur un Pixel 10 avec GrapheneOS."
    },
    "features": {
      "id": "key-features",
      "title": "Fonctions et mesures du développeur",
      "content": [
        "**Ces informations viennent du README, du guide et des notes de version ; nous n'en avons testé aucune.**"
      ],
      "items": [
        "**Vos fichiers.** PDF, texte et Markdown ; les PDF scannés sans couche texte ne fonctionnent pas, et l'importation PDF demande Android 15 ou un Android 12 à 14 à jour.",
        "**Voix.** La saisie vocale en option est seulement en anglais ; la lecture à voix haute utilise une voix hors ligne.",
        "**Qualité.** Sur 100 questions notées, le développeur annonce 64 % du score de Claude Opus 5.5 avec recherche web, et 47 % sans la bibliothèque. La référence en ligne gagne presque chaque question, et ce test précède la version 0.4.0.",
        "**Vitesse.** Premier mot médian après environ 1,3 seconde avec Gemma et 6 secondes avec Ling sur CPU, les deux sur un Pixel 10."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flux de données et confidentialité",
      "content": [
        "**Selon le dépôt, le manifeste retire les deux permissions réseau : Android devrait donc bloquer toute connexion.** Selon le développeur, le script de publication s'arrête si la permission Internet apparaît.",
        "La permission micro sert à la saisie vocale. Un rapport de diagnostic peut être envoyé via votre navigateur ; selon le développeur, il ne contient aucune de vos questions. PromptQuorum n'a pas inspecté l'APK ni son trafic."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Pour qui",
      "items": [
        "**Voyageurs et usages hors ligne** qui veulent des réponses de référence sourcées.",
        "**Utilisateurs de GrapheneOS** cherchant une application sans services Google Play.",
        "**Peu adapté** à l'actualité, aux sources non anglaises ou à un stockage limité."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternatives",
      "itemHeadings": true,
      "columns": [
        "Application",
        "Plateformes",
        "Prix / licence",
        "Différence principale"
      ],
      "rows": [
        {
          "Application": "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
          "Plateformes": "iOS, Android",
          "Prix / licence": "Gratuit / MIT",
          "Différence principale": "Chat généraliste avec un modèle chargé par vous"
        },
        {
          "Application": "[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)",
          "Plateformes": "iOS, Android, Mac",
          "Prix / licence": "Gratuit / Apache 2.0",
          "Différence principale": "Application Google pour les modèles Gemma locaux"
        },
        {
          "Application": "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / MIT",
          "Différence principale": "Recherche sourcée avec le web sur un ordinateur"
        }
      ],
      "note": "Aucune n'a été comparée en test avec Commonplace."
    },
    "faq": {
      "id": "faq",
      "title": "Questions fréquentes",
      "faqs": [
        {
          "q": "Commonplace existe-t-il sur iPhone ?",
          "a": "Le site et le README ne citent qu’Android. Une issue GitHub ouverte demande un portage iOS."
        },
        {
          "q": "Les mises à jour gardent-elles les packs ?",
          "a": "Selon le journal des modifications, chaque version a le même certificat de signature, s'installe par-dessus la précédente et conserve les packs."
        },
        {
          "q": "Quelles licences pour les modèles et packs ?",
          "a": "Le code est sous Apache-2.0 ; packs et modèles gardent leurs licences, par exemple CC BY-SA 4.0 pour Wikipédia et MIT pour Ling-3.0-tiny."
        },
        {
          "q": "Répond-elle sans source dans la bibliothèque ?",
          "a": "Selon le README, le modèle indique que les sources ne répondent pas, puis peut utiliser ses connaissances générales, ces phrases étant soulignées."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "Commonplace est un choix ciblé pour des recherches sourcées hors ligne sur un téléphone Android récent avec de la place libre. Prenez ses réponses comme un point de départ et ouvrez le passage cité, surtout pour la santé ou le bricolage. Elle ne remplace pas un avis médical."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[Site de Commonplace](https://askcommonplace.app), consulté le 25 décembre 2026.",
        "[README et code](https://github.com/0xPD33/commonplace), consultés le 25 décembre 2026.",
        "[Guide d'installation](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), consulté le 25 décembre 2026.",
        "[Version 0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1), 14 novembre 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "À lire aussi",
      "items": [
        "[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
        "[Avis sur Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)",
        "[Avis sur Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
        "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplace sin conexión: 8 GB de RAM y doble espacio",
  "seoTitle": "Commonplace sin conexión: 8 GB de RAM y doble espacio",
  "intro": "Commonplace es una app Android gratuita que responde preguntas con Wikipedia y otras obras de consulta guardadas en el teléfono. Esta página explica qué necesita la instalación, qué midió su desarrollador y qué revisar antes. Se basa en el sitio oficial, el repositorio y las notas de versión leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.",
  "metaDescription": "Commonplace responde sin conexión con Wikipedia en Android. Pide 8 GB de RAM y, al instalar, cerca del doble del tamaño de los paquetes libre.",
  "twitterDescription": "Commonplace: app Android gratuita con respuestas citadas desde Wikipedia sin conexión. Espacio, límites y dudas abiertas; no la hemos probado.",
  "audience": "Usuarios de Android que quieren respuestas de consulta sin red y conocer antes los límites de almacenamiento, teléfono y datos.",
  "readTime": "5 min de lectura",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace IA sin conexión",
  "targetKeywords": [
    "app commonplace",
    "askcommonplace",
    "commonplace ia sin conexion android",
    "app ia wikipedia offline",
    "commonplace apk",
    "asistente de investigacion offline android"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplace es una app Android gratuita con licencia Apache-2.0 que redacta respuestas citadas a partir de paquetes guardados en tu teléfono.** **Cuenta con descargas grandes: la primera importación necesita cerca del doble de su tamaño en espacio libre.**",
  "quickAnswerTop": {
    "es": {
      "question": "¿Funciona Commonplace sin internet?",
      "answer": "Sí, tras la instalación. La app no pide permiso de internet; descargas la biblioteca una vez con el navegador y la app la importa.",
      "bullets": [
        "Android 12 o posterior, teléfono ARM de 64 bits y 8 GB de RAM.",
        "Paquete inicial: 11,3 GB para teléfonos de 12 GB, 8,1 GB para los de 8 GB.",
        "No necesita servicios de Google Play."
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
      "label": "Cómo funciona Commonplace",
      "anchor": "overview"
    },
    {
      "label": "Descarga",
      "anchor": "get-it"
    },
    {
      "label": "Requisitos de teléfono y espacio",
      "anchor": "requirements"
    },
    {
      "label": "Funciones y mediciones del desarrollador",
      "anchor": "key-features"
    },
    {
      "label": "Flujo de datos y privacidad",
      "anchor": "privacy"
    },
    {
      "label": "Para quién encaja",
      "anchor": "who-should-use"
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
          "text": "Commonplace es un asistente Android sin conexión que busca pasajes en obras guardadas y hace que un modelo pequeño del teléfono redacte una respuesta con citas."
        },
        {
          "type": "plain-terms",
          "text": "Preguntas en modo avión y recibes una respuesta breve con fuentes numeradas que puedes abrir."
        }
      ],
      "items": [
        "Versión actual: 0.4.1, publicada el 14 de noviembre de 2026.",
        "Modelos: Ling-3.0-tiny o MiniCPM5-2B en la CPU; Gemma 4 E2B solo en el chip del Pixel 10.",
        "Las cifras de velocidad vienen de un solo teléfono, un Pixel 10.",
        "El desarrollador publica como 0xPD33 y creó la app para una recompensa de poidh."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Basado en el sitio, el repositorio y las notas de versión. PromptQuorum no ha instalado ni probado Commonplace."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar",
      "content": "**La biblioteca es una instantánea en inglés: comprueba que cubra lo que quieres preguntar.**",
      "items": [
        "No se dice de entrada: según la [guía de instalación](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), la Wikipedia inicial es un volcado del 1 de septiembre de 2026 y las nuevas versiones de paquetes solo se anuncian con una nueva versión de la app. Los paquetes listados son fuentes en inglés.",
        "Límites conocidos: las [notas de versión](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1) citan una respuesta errónea sobre una bisagra que chirría, otra sobre Eurovisión 2025 y citas que pueden apuntar al artículo equivocado.",
        "Precaución: el sitio dice que miembros de la comunidad lanzaron un token llamado Commonplace y que el desarrollador recibe una parte de las comisiones de intercambio. El token no forma parte de la app ni es necesario. No se halló política de privacidad ni aviso legal.",
        "Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) para chatear con un modelo en el teléfono.",
        "Lo que añade esta página: los límites de espacio, teléfono y datos en un solo lugar."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Cómo funciona Commonplace",
      "content": [
        "**Un ordenador prepara la biblioteca una vez; el teléfono solo la consulta y redacta la respuesta.**",
        "Según el README, la app combina búsqueda por palabras y por significado, muestra primero el mejor pasaje y después escribe una respuesta con citas numeradas. Es código, no un segundo modelo, lo que subraya una frase cuando las pruebas no contienen una de sus cifras. En una comparación busca cada elemento por separado."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Descarga",
      "content": [
        "**La app se descarga como APK; el sitio y el README no enlazan ninguna ficha de tienda.**"
      ],
      "columns": [
        "Elemento",
        "Enlace"
      ],
      "rows": [
        {
          "Elemento": "APK de Android",
          "Enlace": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "Elemento": "Sitio web",
          "Enlace": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "Elemento": "Código fuente",
          "Enlace": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "Elemento": "Paquetes de la biblioteca",
          "Enlace": "[commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs) en Hugging Face"
        },
        {
          "Elemento": "Política de privacidad",
          "Enlace": "No encontrada"
        }
      ],
      "note": "Versión 0.4.1, el lanzamiento más reciente y la última actualización (14 de noviembre de 2026). El APK pesa unos 238 MB y las notas indican su SHA-256."
    },
    "requirements": {
      "id": "requirements",
      "title": "Requisitos de teléfono y espacio",
      "itemHeadings": true,
      "content": [
        "**Los paquetes de modelos, no la app, determinan el espacio necesario.**"
      ],
      "columns": [
        "Aspecto",
        "Lo que indica el desarrollador"
      ],
      "rows": [
        {
          "Aspecto": "Teléfono",
          "Lo que indica el desarrollador": "Android 12 o posterior, ARM de 64 bits"
        },
        {
          "Aspecto": "Memoria",
          "Lo que indica el desarrollador": "8 GB de RAM; pico de 5,4 GB con Ling, 2,6 GB con MiniCPM, 2,3 GB con Gemma"
        },
        {
          "Aspecto": "Reference shelf",
          "Lo que indica el desarrollador": "2,0 GB, recomendado: viajes, libros de texto, guías y salud"
        },
        {
          "Aspecto": "Wikipedia inglesa completa",
          "Lo que indica el desarrollador": "19,2 GB, sustituye a la inicial"
        },
        {
          "Aspecto": "Límite",
          "Lo que indica el desarrollador": "La app rechaza importaciones que superen 50 GB en total"
        }
      ],
      "note": "Con Wi-Fi lento, el desarrollador indica 3 horas para el archivo de 11,3 GB. Prueba en un Pixel 10 con GrapheneOS."
    },
    "features": {
      "id": "key-features",
      "title": "Funciones y mediciones del desarrollador",
      "content": [
        "**Proceden del README, la guía y las notas de versión; no hemos probado ninguna.**"
      ],
      "items": [
        "**Tus archivos.** PDF, texto y Markdown; los PDF escaneados sin capa de texto no funcionan, e importar PDF requiere Android 15 o un Android 12 a 14 actualizado.",
        "**Voz.** La entrada de voz opcional es solo en inglés; la lectura en voz alta usa una voz sin conexión.",
        "**Calidad.** En 100 preguntas calificadas, el desarrollador informa un 64% de la puntuación de Claude Opus 5.5 con búsqueda web, y un 47% sin biblioteca. La referencia en línea gana casi todas las preguntas una a una, y la prueba es anterior a la 0.4.0.",
        "**Velocidad.** Primera palabra mediana en unos 1,3 segundos con Gemma y unos 6 con Ling en la CPU, ambas en un Pixel 10."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flujo de datos y privacidad",
      "content": [
        "**Según el repositorio, el manifiesto elimina los dos permisos de red, por lo que Android debería impedir cualquier conexión.** El desarrollador dice que el script de publicación se detiene si aparece el permiso de internet.",
        "El permiso de micrófono es para la voz. Un informe de diagnóstico puede enviarse desde tu navegador; según el desarrollador, no contiene tus preguntas. PromptQuorum no ha inspeccionado el APK ni su tráfico."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Para quién encaja",
      "items": [
        "**Viajeros y usuarios sin conexión** que quieren respuestas de consulta con citas.",
        "**Usuarios de GrapheneOS** que buscan una app sin servicios de Google Play.",
        "**No encaja** para actualidad, fuentes que no sean en inglés o teléfonos con poco espacio."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternativas",
      "itemHeadings": true,
      "columns": [
        "App",
        "Plataformas",
        "Precio / licencia",
        "Diferencia principal"
      ],
      "rows": [
        {
          "App": "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
          "Plataformas": "iOS, Android",
          "Precio / licencia": "Gratis / MIT",
          "Diferencia principal": "Chat general con un modelo que tú cargas"
        },
        {
          "App": "[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)",
          "Plataformas": "iOS, Android, Mac",
          "Precio / licencia": "Gratis / Apache 2.0",
          "Diferencia principal": "App de Google para modelos Gemma en el dispositivo"
        },
        {
          "App": "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / MIT",
          "Diferencia principal": "Investigación citada con búsqueda web en un ordenador"
        }
      ],
      "note": "Ninguna se ha probado frente a Commonplace."
    },
    "faq": {
      "id": "faq",
      "title": "Preguntas frecuentes",
      "faqs": [
        {
          "q": "¿Existe Commonplace para iPhone?",
          "a": "El sitio y el README solo citan Android. Una incidencia abierta en GitHub pregunta por una versión para iOS."
        },
        {
          "q": "¿Las actualizaciones conservan los paquetes?",
          "a": "Según el registro de cambios, cada versión usa el mismo certificado, se instala sobre la anterior y conserva los paquetes."
        },
        {
          "q": "¿Qué licencias tienen modelos y paquetes?",
          "a": "El código es Apache-2.0; paquetes y modelos mantienen sus licencias, por ejemplo CC BY-SA 4.0 para Wikipedia y MIT para Ling-3.0-tiny."
        },
        {
          "q": "¿Responde sin una fuente en la biblioteca?",
          "a": "Según el README, el modelo avisa de que las fuentes no responden y puede usar conocimiento general, con esas frases subrayadas."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredicto",
      "content": "Commonplace es una opción concreta para consultas citadas sin conexión en un Android reciente con espacio de sobra. Toma sus respuestas como punto de partida y abre el pasaje citado, sobre todo en temas de salud o bricolaje. No sustituye el consejo médico."
    },
    "sources": {
      "id": "sources",
      "title": "Fuentes",
      "items": [
        "[Sitio de Commonplace](https://askcommonplace.app), leído el 25 de diciembre de 2026.",
        "[README y código](https://github.com/0xPD33/commonplace), leídos el 25 de diciembre de 2026.",
        "[Guía de instalación](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), leída el 25 de diciembre de 2026.",
        "[Versión 0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1), 14 de noviembre de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Lecturas relacionadas",
      "items": [
        "[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
        "[Análisis de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)",
        "[Análisis de Local Deep Research](/es/power-local-llm/local-deep-research-review)",
        "[Directorio de software de IA local](/es/directory)"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplace offline: 8 GB de RAM e o dobro de espaço",
  "seoTitle": "Commonplace offline: 8 GB de RAM e o dobro de espaço",
  "intro": "O Commonplace é um app Android gratuito que responde perguntas com a Wikipédia e outras obras de referência salvas no celular. Esta página mostra o que a instalação exige, o que o desenvolvedor mediu e o que conferir antes. Ela se baseia no site oficial, no repositório e nas notas de versão lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.",
  "metaDescription": "O Commonplace responde offline com a Wikipédia no Android. Exige 8 GB de RAM e, na instalação, cerca do dobro do tamanho dos pacotes livre em disco.",
  "twitterDescription": "Commonplace: app Android gratuito com respostas citadas da Wikipédia offline. Espaço, limites e pontos em aberto; não foi testado por nós.",
  "audience": "Usuários de Android que querem respostas de referência sem rede e saber antes os limites de armazenamento, aparelho e dados.",
  "readTime": "5 min de leitura",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace IA offline",
  "targetKeywords": [
    "app commonplace",
    "askcommonplace",
    "commonplace ia offline android",
    "app ia wikipedia offline",
    "commonplace apk",
    "assistente de pesquisa offline android"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**O Commonplace é um app Android gratuito sob Apache-2.0 que escreve respostas com citações a partir de pacotes salvos no seu celular.** **Conte com downloads grandes: a primeira importação pede cerca do dobro do tamanho em espaço livre.**",
  "quickAnswerTop": {
    "pt": {
      "question": "O Commonplace funciona sem internet?",
      "answer": "Sim, depois da instalação. O app não pede permissão de internet; você baixa a biblioteca uma vez pelo navegador e o app a importa.",
      "bullets": [
        "Android 12 ou superior, celular ARM de 64 bits e 8 GB de RAM.",
        "Pacote inicial: 11,3 GB para celulares de 12 GB, 8,1 GB para os de 8 GB.",
        "Não precisa dos serviços do Google Play."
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
      "label": "Como o Commonplace funciona",
      "anchor": "overview"
    },
    {
      "label": "Como baixar",
      "anchor": "get-it"
    },
    {
      "label": "Requisitos de aparelho e espaço",
      "anchor": "requirements"
    },
    {
      "label": "Recursos e medições do desenvolvedor",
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
          "text": "O Commonplace é um assistente Android offline que encontra trechos em obras salvas e faz um modelo pequeno no celular escrever uma resposta com citações."
        },
        {
          "type": "plain-terms",
          "text": "Você pergunta no modo avião e recebe uma resposta curta com fontes numeradas para abrir."
        }
      ],
      "items": [
        "Versão atual: 0.4.1, publicada em 14 de novembro de 2026.",
        "Modelos: Ling-3.0-tiny ou MiniCPM5-2B na CPU; Gemma 4 E2B só no chip do Pixel 10.",
        "Os números de velocidade vêm de um único aparelho, um Pixel 10.",
        "O desenvolvedor publica como 0xPD33 e criou o app para uma recompensa do poidh."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Baseado no site, no repositório e nas notas de versão. A PromptQuorum não instalou nem testou o Commonplace."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar",
      "content": "**A biblioteca é um retrato em inglês: confira se ela cobre o que você quer perguntar.**",
      "items": [
        "Não é dito de cara: segundo o [guia de instalação](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), a Wikipédia inicial é um dump de 1º de setembro de 2026, e novos pacotes só são anunciados por uma nova versão do app. Os pacotes listados são fontes em inglês.",
        "Limites conhecidos: as [notas de versão](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1) citam uma resposta errada sobre uma dobradiça que range, outra sobre o Eurovision 2025 e citações que podem apontar para o artigo errado.",
        "Cuidado: o site diz que membros da comunidade lançaram um token chamado Commonplace e que o desenvolvedor recebe parte das taxas de negociação. O token não faz parte do app nem é necessário. Não foi encontrada política de privacidade nem aviso legal.",
        "Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) para conversar com um modelo no celular.",
        "O que esta página acrescenta: os limites de espaço, aparelho e dados em um só lugar."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Como o Commonplace funciona",
      "content": [
        "**Um computador prepara a biblioteca uma vez; o celular só a consulta e escreve a resposta.**",
        "Segundo o README, o app combina busca por palavras e por significado, mostra primeiro o melhor trecho e depois escreve uma resposta com citações numeradas. É código, e não um segundo modelo, que sublinha uma frase quando as evidências não trazem um dos seus números. Em uma comparação, cada item é buscado separadamente."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Como baixar",
      "content": [
        "**O app é baixado como APK; o site e o README não apontam para nenhuma página de loja.**"
      ],
      "columns": [
        "Item",
        "Link"
      ],
      "rows": [
        {
          "Item": "APK para Android",
          "Link": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "Item": "Site",
          "Link": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "Item": "Código-fonte",
          "Link": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "Item": "Pacotes da biblioteca",
          "Link": "[commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs) no Hugging Face"
        },
        {
          "Item": "Política de privacidade",
          "Link": "Não encontrada"
        }
      ],
      "note": "Versão 0.4.1, o lançamento mais recente e a última atualização (14 de novembro de 2026). O APK tem cerca de 238 MB e as notas informam o SHA-256."
    },
    "requirements": {
      "id": "requirements",
      "title": "Requisitos de aparelho e espaço",
      "itemHeadings": true,
      "content": [
        "**Quem define o espaço necessário são os pacotes de modelo, não o app.**"
      ],
      "columns": [
        "Item",
        "O que o desenvolvedor informa"
      ],
      "rows": [
        {
          "Item": "Celular",
          "O que o desenvolvedor informa": "Android 12 ou superior, ARM de 64 bits"
        },
        {
          "Item": "Memória",
          "O que o desenvolvedor informa": "8 GB de RAM; pico de 5,4 GB com Ling, 2,6 GB com MiniCPM, 2,3 GB com Gemma"
        },
        {
          "Item": "Reference shelf",
          "O que o desenvolvedor informa": "2,0 GB, recomendado: viagem, livros didáticos, guias e saúde"
        },
        {
          "Item": "Wikipédia inglesa completa",
          "O que o desenvolvedor informa": "19,2 GB, substitui a inicial"
        },
        {
          "Item": "Limite",
          "O que o desenvolvedor informa": "O app recusa importações acima de 50 GB no total"
        }
      ],
      "note": "Com Wi-Fi lento, o desenvolvedor relata 3 horas para o arquivo de 11,3 GB. Ele testa em um Pixel 10 com GrapheneOS."
    },
    "features": {
      "id": "key-features",
      "title": "Recursos e medições do desenvolvedor",
      "content": [
        "**Vêm do README, do guia e das notas de versão; não testamos nenhum.**"
      ],
      "items": [
        "**Seus arquivos.** PDF, texto e Markdown; PDFs escaneados sem camada de texto não funcionam, e importar PDF exige Android 15 ou um Android 12 a 14 atualizado.",
        "**Voz.** A entrada de voz opcional é só em inglês; a leitura em voz alta usa uma voz offline.",
        "**Qualidade.** Em 100 perguntas avaliadas, o desenvolvedor informa 64% da pontuação do Claude Opus 5.5 com busca na web, e 47% sem a biblioteca. A referência online vence quase todas as perguntas uma a uma, e o teste é anterior à 0.4.0.",
        "**Velocidade.** Primeira palavra mediana em cerca de 1,3 segundo com Gemma e 6 segundos com Ling na CPU, ambos em um Pixel 10."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Fluxo de dados e privacidade",
      "content": [
        "**Segundo o repositório, o manifesto remove as duas permissões de rede, então o Android deve bloquear qualquer conexão.** O desenvolvedor diz que o script de lançamento para se a permissão de internet aparecer.",
        "A permissão de microfone serve para a voz. Um relatório de diagnóstico pode ser enviado pelo seu navegador; segundo o desenvolvedor, ele não contém suas perguntas. A PromptQuorum não inspecionou o APK nem o tráfego."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "Para quem serve",
      "items": [
        "**Viajantes e quem fica offline** e quer respostas de referência com citações.",
        "**Usuários de GrapheneOS** que procuram um app sem serviços do Google Play.",
        "**Não serve** para notícias recentes, fontes que não sejam em inglês ou pouco armazenamento."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "Alternativas",
      "itemHeadings": true,
      "columns": [
        "App",
        "Plataformas",
        "Preço / licença",
        "Principal diferença"
      ],
      "rows": [
        {
          "App": "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
          "Plataformas": "iOS, Android",
          "Preço / licença": "Grátis / MIT",
          "Principal diferença": "Chat geral com um modelo que você carrega"
        },
        {
          "App": "[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)",
          "Plataformas": "iOS, Android, Mac",
          "Preço / licença": "Grátis / Apache 2.0",
          "Principal diferença": "App do Google para modelos Gemma no aparelho"
        },
        {
          "App": "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / MIT",
          "Principal diferença": "Pesquisa citada com busca na web no computador"
        }
      ],
      "note": "Nenhum foi testado contra o Commonplace."
    },
    "faq": {
      "id": "faq",
      "title": "Perguntas frequentes",
      "faqs": [
        {
          "q": "Existe Commonplace para iPhone?",
          "a": "O site e o README citam só Android. Há uma issue aberta no GitHub perguntando sobre uma versão iOS."
        },
        {
          "q": "As atualizações mantêm os pacotes?",
          "a": "Segundo o changelog, toda versão usa o mesmo certificado, é instalada sobre a anterior e mantém os pacotes."
        },
        {
          "q": "Quais licenças têm modelos e pacotes?",
          "a": "O código é Apache-2.0; pacotes e modelos mantêm suas licenças, por exemplo CC BY-SA 4.0 para a Wikipédia e MIT para o Ling-3.0-tiny."
        },
        {
          "q": "Ele responde sem fonte na biblioteca?",
          "a": "Segundo o README, o modelo avisa que as fontes não respondem e pode usar conhecimento geral, com essas frases sublinhadas."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredito",
      "content": "O Commonplace é uma opção focada para consultas offline com citações em um Android recente com bastante espaço. Use as respostas como ponto de partida e abra o trecho citado, sobretudo em saúde ou consertos. Ele não substitui orientação médica."
    },
    "sources": {
      "id": "sources",
      "title": "Fontes",
      "items": [
        "[Site do Commonplace](https://askcommonplace.app), lido em 25 de dezembro de 2026.",
        "[README e código](https://github.com/0xPD33/commonplace), lidos em 25 de dezembro de 2026.",
        "[Guia de instalação](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), lido em 25 de dezembro de 2026.",
        "[Versão 0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1), 14 de novembro de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Leituras relacionadas",
      "items": [
        "[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
        "[Análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)",
        "[Análise do Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
        "[Diretório de software de IA local](/pt/directory)"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplaceはオフラインで動くがRAM 8GBと2倍の空きが必要",
  "seoTitle": "Commonplace：RAM 8GBと2倍の空き容量が必要",
  "intro": "Commonplaceは、スマホに保存したWikipediaなどの参考資料から質問に答える無料のAndroidアプリです。このページでは、導入に必要なもの、開発者の測定値、事前に確認したい点をまとめます。2026年12月25日に公式サイト、リポジトリ、リリースノートを読んで作成しました。PromptQuorumはインストールもテストもしていません。",
  "metaDescription": "Commonplaceは保存したWikipediaからオフラインで答えるAndroidアプリです。RAM 8GBに加え、導入時はパックの約2倍の空き容量が必要です。速度はPixel 10での測定値です。",
  "twitterDescription": "Commonplaceはオフラインで出典付きの回答を返す無料アプリ。必要容量と注意点をまとめました（当サイト未検証）。",
  "audience": "通信なしで調べ物の回答がほしく、容量・端末・データ面の制限を先に知りたいAndroidユーザー。",
  "readTime": "5分で読める",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace オフラインAI",
  "targetKeywords": [
    "commonplace アプリ",
    "askcommonplace",
    "commonplace オフラインAI android",
    "オフライン wikipedia AI アプリ",
    "commonplace apk",
    "オフライン 調べ物 アシスタント"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplaceは、スマホに保存した資料パックから出典付きの回答を書く、Apache-2.0の無料Androidアプリです。** **ダウンロードは大きく、最初の取り込みにはその約2倍の空き容量が必要です。**",
  "quickAnswerTop": {
    "ja": {
      "question": "Commonplaceはインターネットなしで使えますか？",
      "answer": "はい、セットアップ後は使えます。アプリはインターネット権限を求めません。資料は一度ブラウザーで取得し、アプリに取り込みます。",
      "bullets": [
        "Android 12以降、64ビットARM端末、RAM 8GBが必要です。",
        "スターターは12GB端末向けが11.3GB、8GB端末向けが8.1GBです。",
        "Google Play開発者サービスは不要です。"
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "すぐわかる答え",
      "anchor": "quick-answer"
    },
    {
      "label": "インストール前に",
      "anchor": "before-you-install"
    },
    {
      "label": "Commonplaceの仕組み",
      "anchor": "overview"
    },
    {
      "label": "入手方法",
      "anchor": "get-it"
    },
    {
      "label": "端末と容量の条件",
      "anchor": "requirements"
    },
    {
      "label": "機能と開発者の測定",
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
      "label": "代わりの選択肢",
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
          "text": "Commonplaceは、保存した資料から該当箇所を探し、端末上の小さなモデルが出典付きの回答を書くオフラインAndroidアシスタントです。"
        },
        {
          "type": "plain-terms",
          "text": "機内モードのまま質問すると、番号付きの出典がある短い回答が返ります。"
        }
      ],
      "items": [
        "現在の版は2026年11月14日公開の0.4.1です。",
        "モデルはCPUで動くLing-3.0-tinyかMiniCPM5-2Bで、Gemma 4 E2BはPixel 10のチップ専用です。",
        "速度の数値はPixel 10の1機種で測定されたものです。",
        "開発者は0xPD33名義で、poidhの懸賞向けに作成しました。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "公式サイト、リポジトリ、リリースノートに基づきます。PromptQuorumはCommonplaceをインストール・テストしていません。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "インストール前に",
      "content": "**資料は英語の時点データです。調べたい内容が含まれるか確認してください。**",
      "items": [
        "最初に目立たない点：[インストール手順](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md)によると、スターターのWikipediaは2026年9月1日のダンプで、新しいパックはアプリの新版でのみ通知されます。掲載パックは英語の資料で、日本語版パックは案内されていません。",
        "既知の制限：[リリースノート](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1)には、きしむドアの蝶番やEurovision 2025の誤回答、出典が別の記事を指す場合があることが挙げられています。",
        "注意：サイトによると、コミュニティの有志がCommonplaceという名のトークンを発行し、開発者は取引手数料の一部を受け取ります。トークンはアプリの一部ではなく、不要です。プライバシーポリシーや運営者表示のページは見つかりませんでした。",
        "代わりの選択肢：端末上のモデルと会話するなら[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)や[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)。",
        "このページの追加情報：容量・端末・データの制限を1か所にまとめています。"
      ]
    },
    "overview": {
      "id": "overview",
      "title": "Commonplaceの仕組み",
      "content": [
        "**資料はPCで一度だけ準備し、スマホは検索して回答を書くだけです。**",
        "READMEによると、キーワード検索と意味検索を組み合わせ、まず最適な一節を表示してから番号付き出典の回答を書きます。数値が根拠にない文は、別のモデルではなくプログラムが下線を引きます。比較の質問は対象ごとに検索します。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "入手方法",
      "content": [
        "**APKで配布されています。サイトとREADMEにアプリストアへのリンクはありません。**"
      ],
      "columns": [
        "項目",
        "リンク"
      ],
      "rows": [
        {
          "項目": "Android APK",
          "リンク": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "項目": "公式サイト",
          "リンク": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "項目": "ソースコード",
          "リンク": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "項目": "資料パック",
          "リンク": "[commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs)（Hugging Face）"
        },
        {
          "項目": "プライバシーポリシー",
          "リンク": "見つかりません"
        }
      ],
      "note": "0.4.1は最新リリースかつ最後の更新（2026年11月14日）です。APKは約238MBで、リリースノートにSHA-256があります。"
    },
    "requirements": {
      "id": "requirements",
      "title": "端末と容量の条件",
      "itemHeadings": true,
      "content": [
        "**必要容量を決めるのはアプリではなくモデルと資料のパックです。**"
      ],
      "columns": [
        "項目",
        "開発者の説明"
      ],
      "rows": [
        {
          "項目": "端末",
          "開発者の説明": "Android 12以降、64ビットARM"
        },
        {
          "項目": "メモリ",
          "開発者の説明": "RAM 8GB。最大使用量はLing 5.4GB、MiniCPM 2.6GB、Gemma 2.3GB"
        },
        {
          "項目": "Reference shelf",
          "開発者の説明": "2.0GB（推奨）。旅行、教科書、手順、医療の資料"
        },
        {
          "項目": "英語版Wikipedia全体",
          "開発者の説明": "19.2GB。スターター版と差し替え"
        },
        {
          "項目": "上限",
          "開発者の説明": "合計50GBを超える取り込みは拒否"
        }
      ],
      "note": "開発者は、遅いWi-Fiでは11.3GBのファイルに3時間かかったと報告しています。テスト端末はGrapheneOSのPixel 10です。"
    },
    "features": {
      "id": "key-features",
      "title": "機能と開発者の測定",
      "content": [
        "**README、手順書、リリースノートの内容で、当サイトは未検証です。**"
      ],
      "items": [
        "**自分のファイル。** PDF、テキスト、Markdownに対応します。テキスト層のないスキャンPDFは不可で、PDF取り込みはAndroid 15か更新済みの12〜14が必要です。",
        "**音声。** 任意の音声入力は英語のみです。読み上げはオフライン音声を使います。",
        "**品質。** 開発者は採点した100問で、Web検索付きClaude Opus 5.5の64%の点数、資料なしでは47%と報告しています。1問ずつではほぼオンライン側が勝ち、測定は0.4.0より前です。",
        "**速度。** 最初の語までの中央値は、Pixel 10でGemmaが約1.3秒、CPUのLingが約6秒です。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "データの流れとプライバシー",
      "content": [
        "**リポジトリによると、マニフェストで2つのネットワーク権限を削除しているため、Androidはアプリの通信を遮断するはずです。** 開発者によると、インターネット権限が混入するとリリース用スクリプトは停止します。",
        "マイク権限は音声入力用です。診断レポートはブラウザー経由で送れ、質問内容は含まれないと説明されています。PromptQuorumはAPKや通信を調査していません。"
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "向いている人",
      "items": [
        "**旅行中やオフラインで**出典付きの調べ物をしたい人。",
        "**GrapheneOSで**Google Play開発者サービス不要のアプリを探す人。",
        "**不向き：** 最新情報、日本語の資料、容量に余裕のない端末。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "代わりの選択肢",
      "itemHeadings": true,
      "columns": [
        "アプリ",
        "対応OS",
        "価格 / ライセンス",
        "主な違い"
      ],
      "rows": [
        {
          "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
          "対応OS": "iOS、Android",
          "価格 / ライセンス": "無料 / MIT",
          "主な違い": "自分で読み込むモデルとの汎用チャット"
        },
        {
          "アプリ": "[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)",
          "対応OS": "iOS、Android、Mac",
          "価格 / ライセンス": "無料 / Apache 2.0",
          "主な違い": "端末上のGemma向けGoogleアプリ"
        },
        {
          "アプリ": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
          "対応OS": "Mac、Windows、Linux",
          "価格 / ライセンス": "無料 / MIT",
          "主な違い": "PCでWeb検索を使う出典付き調査"
        }
      ],
      "note": "いずれもCommonplaceと比較テストはしていません。"
    },
    "faq": {
      "id": "faq",
      "title": "よくある質問",
      "faqs": [
        {
          "q": "iPhone版はありますか？",
          "a": "サイトとREADMEはAndroidのみを挙げています。iOS移植を尋ねるGitHubのissueが開いています。"
        },
        {
          "q": "更新してもパックは残りますか？",
          "a": "変更履歴によると全版が同じ署名証明書で、上書きインストールしてもパックは残ります。"
        },
        {
          "q": "モデルとパックのライセンスは？",
          "a": "アプリのコードはApache-2.0です。パックとモデルは各自のライセンスで、WikipediaはCC BY-SA 4.0、Ling-3.0-tinyはMITです。"
        },
        {
          "q": "資料にない質問にも答えますか？",
          "a": "READMEによると、資料では答えられないと伝えたうえで一般知識を使う場合があり、その文には下線が付きます。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "結論",
      "content": "Commonplaceは、容量に余裕のある新しめのAndroidで、出典付きのオフライン調べ物をしたい人向けです。回答は出発点と考え、特に医療や手順の質問では引用元の一節を開いて確認してください。医療上の助言の代わりにはなりません。"
    },
    "sources": {
      "id": "sources",
      "title": "出典",
      "items": [
        "[Commonplace公式サイト](https://askcommonplace.app)（2026年12月25日閲覧）",
        "[READMEとコード](https://github.com/0xPD33/commonplace)（2026年12月25日閲覧）",
        "[インストール手順](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md)（2026年12月25日閲覧）",
        "[リリース0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1)（2026年11月14日）"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "関連記事",
      "items": [
        "[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review)",
        "[Google AI Edge Galleryレビュー](/ja/power-local-llm/google-ai-edge-gallery-review)",
        "[Local Deep Researchレビュー](/ja/power-local-llm/local-deep-research-review)",
        "[ローカルAIソフト一覧](/ja/directory)"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplace 离线问答：需要 8 GB 内存和两倍空闲空间",
  "seoTitle": "Commonplace 离线问答：8GB 内存与两倍空间",
  "intro": "Commonplace 是一款免费的 Android 应用，用手机里存的维基百科等参考资料回答问题。本页说明安装需要什么、开发者测到了什么、安装前该查什么。内容依据 2026 年 12 月 25 日读取的官网、代码仓库和版本说明；PromptQuorum 未安装或测试该应用。",
  "metaDescription": "Commonplace 用手机中的维基百科离线作答。需要 8 GB 内存，首次导入还需约两倍于资料包大小的空闲空间；速度数据仅在 Pixel 10 上测得，未经本站测试，安装前请核对手机和存储条件。",
  "twitterDescription": "Commonplace：离线、带出处回答的免费 Android 应用。整理了存储需求与注意事项，本站未测试。",
  "audience": "想在没有网络时查资料、并先了解存储、机型和数据限制的 Android 用户。",
  "readTime": "阅读约5分钟",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace 离线AI",
  "targetKeywords": [
    "commonplace 应用",
    "askcommonplace",
    "commonplace 离线AI 安卓",
    "离线维基百科AI应用",
    "commonplace apk",
    "离线研究助手 安卓"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplace 是采用 Apache-2.0 许可的免费 Android 应用，用手机里的资料包写出带出处的回答。** **下载量很大：首次导入需要约两倍于文件大小的空闲空间。**",
  "quickAnswerTop": {
    "zh": {
      "question": "Commonplace 不联网能用吗？",
      "answer": "可以，完成设置后即可。应用不申请联网权限；资料库用浏览器下载一次，再由应用导入。",
      "bullets": [
        "需要 Android 12 及以上、64 位 ARM 手机和 8 GB 内存。",
        "入门包：12 GB 内存手机 11.3 GB，8 GB 内存手机 8.1 GB。",
        "不需要 Google Play 服务。"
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
      "label": "安装之前",
      "anchor": "before-you-install"
    },
    {
      "label": "工作原理",
      "anchor": "overview"
    },
    {
      "label": "下载",
      "anchor": "get-it"
    },
    {
      "label": "手机与存储要求",
      "anchor": "requirements"
    },
    {
      "label": "功能与开发者测量",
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
          "text": "Commonplace 是一款离线 Android 助手：在本地资料中找出段落，再由手机上的小模型写出带引用的回答。"
        },
        {
          "type": "plain-terms",
          "text": "在飞行模式下提问，就能得到带编号出处的简短回答。"
        }
      ],
      "items": [
        "当前版本 0.4.1，发布于 2026 年 11 月 14 日。",
        "模型为在 CPU 上运行的 Ling-3.0-tiny 或 MiniCPM5-2B；Gemma 4 E2B 仅用于 Pixel 10 的芯片。",
        "速度数据只来自一台手机：Pixel 10。",
        "开发者以 0xPD33 署名发布，为 poidh 悬赏项目开发。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "依据官网、仓库和版本说明。PromptQuorum 未安装或测试 Commonplace。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "安装之前",
      "content": "**资料库是英文的时间点快照，请先确认它涵盖你想问的内容。**",
      "items": [
        "首页没有突出说明的点：按[安装指南](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md)，入门版维基百科是 2026 年 9 月 1 日的转储，新的资料包只能通过应用新版本得知。列出的资料包都是英文来源。",
        "已知限制：[版本说明](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1)列出了关于门铰链异响和 Eurovision 2025 的错误回答，以及引用可能指向错误条目。",
        "需要留意：官网称社区成员发行了名为 Commonplace 的代币，开发者获得部分交易手续费。代币不属于应用，也不需要它。未找到隐私政策或运营者信息页面。",
        "替代选择：想在手机上与模型聊天，可看 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)。",
        "本页补充：把存储、机型和数据限制放在一处。"
      ]
    },
    "overview": {
      "id": "overview",
      "title": "工作原理",
      "content": [
        "**资料库由电脑一次性处理好，手机只负责检索和写回答。**",
        "README 称应用结合关键词与语义检索，先展示最佳段落，再写带编号引用的回答。当某个数字不在依据中时，由程序（而非第二个模型）给该句加下划线。比较类问题会分别检索每个对象。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "下载",
      "content": [
        "**应用以 APK 形式下载；官网和 README 未链接任何应用商店页面。**"
      ],
      "columns": [
        "项目",
        "链接"
      ],
      "rows": [
        {
          "项目": "Android APK",
          "链接": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "项目": "官网",
          "链接": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "项目": "源代码",
          "链接": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "项目": "资料包",
          "链接": "Hugging Face 上的 [commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs)"
        },
        {
          "项目": "隐私政策",
          "链接": "未找到"
        }
      ],
      "note": "0.4.1 是最新版本，也是最后一次更新（2026 年 11 月 14 日）。APK 约 238 MB，版本说明给出了 SHA-256。"
    },
    "requirements": {
      "id": "requirements",
      "title": "手机与存储要求",
      "itemHeadings": true,
      "content": [
        "**决定存储需求的是模型和资料包，而不是应用本身。**"
      ],
      "columns": [
        "项目",
        "开发者说明"
      ],
      "rows": [
        {
          "项目": "手机",
          "开发者说明": "Android 12 及以上，64 位 ARM"
        },
        {
          "项目": "内存",
          "开发者说明": "8 GB；峰值 Ling 5.4 GB，MiniCPM 2.6 GB，Gemma 2.3 GB"
        },
        {
          "项目": "Reference shelf",
          "开发者说明": "2.0 GB（推荐）：旅行、教材、操作指南与医疗页面"
        },
        {
          "项目": "完整英文维基百科",
          "开发者说明": "19.2 GB，替换入门版"
        },
        {
          "项目": "上限",
          "开发者说明": "导入总量超过 50 GB 会被拒绝"
        }
      ],
      "note": "开发者称在较慢的 Wi-Fi 下，11.3 GB 的文件用了 3 小时。他在装有 GrapheneOS 的 Pixel 10 上测试。"
    },
    "features": {
      "id": "key-features",
      "title": "功能与开发者测量",
      "content": [
        "**以下来自 README、安装指南和版本说明，本站均未测试。**"
      ],
      "items": [
        "**自己的文件。** 支持 PDF、文本和 Markdown；没有文字层的扫描 PDF 无法使用，导入 PDF 需要 Android 15 或更新过的 12 至 14。",
        "**语音。** 可选的语音输入仅支持英文；朗读使用离线语音。",
        "**质量。** 开发者称在 100 道评分题上达到带网页搜索的 Claude Opus 5.5 得分的 64%，不带资料库为 47%。逐题比较时几乎都是在线方胜出，且该测试早于 0.4.0。",
        "**速度。** 在 Pixel 10 上，首字中位时间 Gemma 约 1.3 秒，CPU 上的 Ling 约 6 秒。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "数据流向与隐私",
      "content": [
        "**按代码仓库的说明，清单文件移除了两项网络权限，因此 Android 应会阻止应用联网。** 开发者称一旦出现联网权限，发布脚本就会中止。",
        "麦克风权限用于语音输入。诊断报告可通过浏览器发送，开发者称其中不含你的问题。PromptQuorum 未检查 APK 或其流量。"
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "适合谁",
      "items": [
        "**旅途中或离线环境下**想查带出处答案的人。",
        "**GrapheneOS 用户**，想要不依赖 Google Play 服务的应用。",
        "**不适合**查最新时事、需要中文资料，或存储紧张的手机。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "替代方案",
      "itemHeadings": true,
      "columns": [
        "应用",
        "平台",
        "价格 / 许可",
        "主要区别"
      ],
      "rows": [
        {
          "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
          "平台": "iOS、Android",
          "价格 / 许可": "免费 / MIT",
          "主要区别": "加载自选模型的通用聊天"
        },
        {
          "应用": "[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)",
          "平台": "iOS、Android、Mac",
          "价格 / 许可": "免费 / Apache 2.0",
          "主要区别": "Google 的端侧 Gemma 应用"
        },
        {
          "应用": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
          "平台": "Mac、Windows、Linux",
          "价格 / 许可": "免费 / MIT",
          "主要区别": "在电脑上结合网页搜索做带引用的研究"
        }
      ],
      "note": "以上均未与 Commonplace 做过对比测试。"
    },
    "faq": {
      "id": "faq",
      "title": "常见问题",
      "faqs": [
        {
          "q": "有 iPhone 版吗？",
          "a": "官网和 README 只列出 Android。GitHub 上有一个询问 iOS 移植的未关闭 issue。"
        },
        {
          "q": "更新会保留已下载的资料包吗？",
          "a": "更新日志称每个版本使用同一签名证书，可覆盖安装并保留资料包。"
        },
        {
          "q": "模型和资料包是什么许可？",
          "a": "应用代码为 Apache-2.0；资料包和模型沿用各自许可，例如维基百科为 CC BY-SA 4.0，Ling-3.0-tiny 为 MIT。"
        },
        {
          "q": "资料库里没有出处也会回答吗？",
          "a": "README 称模型会先说明资料无法回答，之后可能使用常识，这些句子会加下划线。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "结论",
      "content": "如果你的 Android 手机较新且空间充裕，想离线查带出处的资料，Commonplace 是个专注的选择。把回答当作起点，尤其是医疗或操作类问题，请打开引用段落核对。它不能代替医疗建议。"
    },
    "sources": {
      "id": "sources",
      "title": "来源",
      "items": [
        "[Commonplace 官网](https://askcommonplace.app)，2026 年 12 月 25 日读取。",
        "[README 与代码](https://github.com/0xPD33/commonplace)，2026 年 12 月 25 日读取。",
        "[安装指南](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md)，2026 年 12 月 25 日读取。",
        "[0.4.1 版本](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1)，2026 年 11 月 14 日。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "相关阅读",
      "items": [
        "[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review)",
        "[Google AI Edge Gallery 评测](/zh/power-local-llm/google-ai-edge-gallery-review)",
        "[Local Deep Research 评测](/zh/power-local-llm/local-deep-research-review)",
        "[本地 AI 软件目录](/zh/directory)"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplace دون إنترنت: 8 GB من RAM وضعف المساحة",
  "seoTitle": "تطبيق Commonplace دون إنترنت: ذاكرة 8 GB وضعف المساحة",
  "intro": "Commonplace تطبيق Android مجاني يجيب عن الأسئلة من ويكيبيديا ومراجع أخرى مخزّنة على الهاتف. توضح هذه الصفحة ما يتطلبه الإعداد، وما قاسه المطوّر، وما يجب التحقق منه أولًا. تستند إلى الموقع الرسمي والمستودع وملاحظات الإصدار كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
  "metaDescription": "يجيب Commonplace من ويكيبيديا دون إنترنت على Android. يحتاج إلى 8 GB من RAM ومساحة حرة تقارب ضعف حجم الحزم عند الإعداد.",
  "twitterDescription": "Commonplace: تطبيق Android مجاني يقدّم إجابات موثّقة من ويكيبيديا دون إنترنت. المساحة والقيود، ولم نختبره.",
  "audience": "مستخدمو Android الذين يريدون إجابات مرجعية دون شبكة ومعرفة قيود التخزين والجهاز والبيانات أولًا.",
  "readTime": "5 دقائق للقراءة",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace ذكاء محلي دون إنترنت",
  "targetKeywords": [
    "تطبيق commonplace",
    "askcommonplace",
    "commonplace ذكاء اصطناعي دون إنترنت",
    "تطبيق ويكيبيديا دون إنترنت",
    "commonplace apk",
    "مساعد بحث دون إنترنت android"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplace تطبيق Android مجاني بترخيص Apache-2.0 يكتب إجابات موثّقة من حزم مراجع مخزّنة على هاتفك.** **توقّع تنزيلات كبيرة: يحتاج الاستيراد الأول إلى مساحة حرة تقارب ضعف حجمها.**",
  "quickAnswerTop": {
    "ar": {
      "question": "هل يعمل Commonplace دون إنترنت؟",
      "answer": "نعم، بعد الإعداد. لا يطلب التطبيق إذن الإنترنت؛ تنزّل المكتبة مرة واحدة بالمتصفح ثم يستوردها التطبيق.",
      "bullets": [
        "يتطلب Android 12 أو أحدث وهاتفًا بمعالج ARM بمعمارية 64 بت وذاكرة 8 GB.",
        "حزمة البداية: 11.3 GB لهواتف 12 GB و8.1 GB لهواتف 8 GB.",
        "لا يحتاج إلى خدمات Google Play."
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
      "label": "كيف يعمل Commonplace",
      "anchor": "overview"
    },
    {
      "label": "التنزيل",
      "anchor": "get-it"
    },
    {
      "label": "متطلبات الهاتف والتخزين",
      "anchor": "requirements"
    },
    {
      "label": "المزايا وقياسات المطوّر",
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
          "text": "Commonplace مساعد Android يعمل دون إنترنت، يبحث عن المقاطع في مراجع مخزّنة ويجعل نموذجًا صغيرًا على الهاتف يكتب إجابة مع الاستشهادات."
        },
        {
          "type": "plain-terms",
          "text": "تسأل في وضع الطيران فتحصل على إجابة قصيرة بمصادر مرقّمة يمكنك فتحها."
        }
      ],
      "items": [
        "الإصدار الحالي 0.4.1، نُشر في 14 نوفمبر 2026.",
        "النماذج: Ling-3.0-tiny أو MiniCPM5-2B على المعالج المركزي؛ وGemma 4 E2B على شريحة Pixel 10 فقط.",
        "أرقام السرعة مأخوذة من هاتف واحد هو Pixel 10.",
        "ينشر المطوّر باسم 0xPD33 وقد بنى التطبيق من أجل مكافأة على poidh."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "يستند إلى الموقع والمستودع وملاحظات الإصدار. لم تثبّت PromptQuorum تطبيق Commonplace ولم تختبره."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "قبل التثبيت",
      "content": "**المكتبة لقطة باللغة الإنجليزية، فتحقق من أنها تغطي ما تريد السؤال عنه.**",
      "items": [
        "ما لا يُذكر في البداية: وفق [دليل التثبيت](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md)، ويكيبيديا في حزمة البداية نسخة مؤرخة في 1 سبتمبر 2026، ولا يُعلم بالحزم الأحدث إلا عبر إصدار جديد من التطبيق. الحزم المذكورة مصادر بالإنجليزية.",
        "قيود معروفة: تذكر [ملاحظات الإصدار](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1) إجابة خاطئة عن مفصل باب يصرّ، وأخرى عن Eurovision 2025، واستشهادات قد تشير إلى مقال خاطئ.",
        "انتبه: يقول الموقع إن أعضاء في المجتمع أطلقوا رمزًا رقميًا باسم Commonplace وإن المطوّر يتلقى حصة من رسوم التداول. الرمز ليس جزءًا من التطبيق ولا تحتاج إليه. لم يُعثر على سياسة خصوصية أو صفحة بيانات الناشر.",
        "بدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) للدردشة مع نموذج على الهاتف.",
        "ما تضيفه هذه الصفحة: قيود المساحة والجهاز والبيانات في مكان واحد."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "كيف يعمل Commonplace",
      "content": [
        "**يُعدّ حاسوب المكتبة مرة واحدة، ويكتفي الهاتف بالبحث فيها وكتابة الإجابة.**",
        "وفق ملف README يجمع التطبيق بين البحث بالكلمات والبحث بالمعنى، ويعرض أفضل مقطع أولًا ثم يكتب إجابة باستشهادات مرقّمة. يضع كود برمجي، لا نموذج ثانٍ، خطًا تحت الجملة إذا لم يرد أحد أرقامها في الأدلة. وفي المقارنة يبحث عن كل عنصر على حدة."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "التنزيل",
      "content": [
        "**يُنزَّل التطبيق كملف APK؛ ولا يربط الموقع أو README بأي صفحة متجر.**"
      ],
      "columns": [
        "البند",
        "الرابط"
      ],
      "rows": [
        {
          "البند": "ملف APK لنظام Android",
          "الرابط": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "البند": "الموقع الرسمي",
          "الرابط": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "البند": "الشيفرة المصدرية",
          "الرابط": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "البند": "حزم المكتبة",
          "الرابط": "[commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs) على Hugging Face"
        },
        {
          "البند": "سياسة الخصوصية",
          "الرابط": "لم يُعثر عليها"
        }
      ],
      "note": "الإصدار 0.4.1 هو أحدث إصدار وآخر تحديث (14 نوفمبر 2026). حجم الملف نحو 238 MB وتذكر ملاحظات الإصدار بصمة SHA-256."
    },
    "requirements": {
      "id": "requirements",
      "title": "متطلبات الهاتف والتخزين",
      "itemHeadings": true,
      "content": [
        "**حزم النماذج والمراجع، لا التطبيق، هي ما يحدد المساحة المطلوبة.**"
      ],
      "columns": [
        "البند",
        "ما يذكره المطوّر"
      ],
      "rows": [
        {
          "البند": "الهاتف",
          "ما يذكره المطوّر": "Android 12 أو أحدث، ARM بمعمارية 64 بت"
        },
        {
          "البند": "الذاكرة",
          "ما يذكره المطوّر": "8 GB؛ أقصى استخدام 5.4 GB مع Ling و2.6 مع MiniCPM و2.3 مع Gemma"
        },
        {
          "البند": "Reference shelf",
          "ما يذكره المطوّر": "2.0 GB (موصى بها): السفر والكتب المدرسية والإرشادات والطب"
        },
        {
          "البند": "ويكيبيديا الإنجليزية كاملة",
          "ما يذكره المطوّر": "19.2 GB وتحل محل نسخة البداية"
        },
        {
          "البند": "الحد الأقصى",
          "ما يذكره المطوّر": "يرفض التطبيق استيرادًا يتجاوز 50 GB إجمالًا"
        }
      ],
      "note": "يذكر المطوّر أن ملف 11.3 GB استغرق 3 ساعات على Wi-Fi بطيء. وهو يختبر على Pixel 10 بنظام GrapheneOS."
    },
    "features": {
      "id": "key-features",
      "title": "المزايا وقياسات المطوّر",
      "content": [
        "**مصدرها README ودليل التثبيت وملاحظات الإصدار؛ ولم نختبر أيًّا منها.**"
      ],
      "items": [
        "**ملفاتك.** PDF ونص وMarkdown؛ ملفات PDF الممسوحة بلا طبقة نصية لا تعمل، واستيراد PDF يتطلب Android 15 أو Android 12 إلى 14 محدّثًا.",
        "**الصوت.** الإدخال الصوتي الاختياري بالإنجليزية فقط؛ والقراءة بصوت عالٍ تستخدم صوتًا دون إنترنت.",
        "**الجودة.** في 100 سؤال مقيَّم يذكر المطوّر 64% من درجة Claude Opus 5.5 مع بحث الويب، و47% دون المكتبة. ويفوز المرجع المتصل في كل سؤال تقريبًا، والاختبار أقدم من الإصدار 0.4.0.",
        "**السرعة.** وسيط ظهور أول كلمة نحو 1.3 ثانية مع Gemma ونحو 6 ثوانٍ مع Ling على المعالج، وكلاهما على Pixel 10."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "تدفق البيانات والخصوصية",
      "content": [
        "**وفق المستودع، يزيل ملف البيان إذني الشبكة، ومن المفترض أن يمنع Android أي اتصال.** ويقول المطوّر إن سكربت الإصدار يتوقف إذا ظهر إذن الإنترنت.",
        "إذن الميكروفون للإدخال الصوتي. ويمكن إرسال تقرير تشخيص عبر متصفحك، ويقول المطوّر إنه لا يحتوي على أسئلتك. لم تفحص PromptQuorum ملف APK ولا حركة بياناته."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "لمن يناسب",
      "items": [
        "**المسافرون ومن يعملون دون اتصال** ويريدون إجابات مرجعية موثّقة.",
        "**مستخدمو GrapheneOS** الباحثون عن تطبيق بلا خدمات Google Play.",
        "**لا يناسب** الأحداث الجارية أو المصادر العربية أو الهواتف ضيقة المساحة."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "البدائل",
      "itemHeadings": true,
      "columns": [
        "التطبيق",
        "المنصات",
        "السعر / الترخيص",
        "الفرق الأساسي"
      ],
      "rows": [
        {
          "التطبيق": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
          "المنصات": "iOS وAndroid",
          "السعر / الترخيص": "مجاني / MIT",
          "الفرق الأساسي": "دردشة عامة مع نموذج تحمّله بنفسك"
        },
        {
          "التطبيق": "[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)",
          "المنصات": "iOS وAndroid وMac",
          "السعر / الترخيص": "مجاني / Apache 2.0",
          "الفرق الأساسي": "تطبيق من Google لنماذج Gemma على الجهاز"
        },
        {
          "التطبيق": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
          "المنصات": "Mac وWindows وLinux",
          "السعر / الترخيص": "مجاني / MIT",
          "الفرق الأساسي": "بحث موثّق مع الويب على الحاسوب"
        }
      ],
      "note": "لم يُختبر أي منها مقابل Commonplace."
    },
    "faq": {
      "id": "faq",
      "title": "الأسئلة الشائعة",
      "faqs": [
        {
          "q": "هل يتوفر على iPhone؟",
          "a": "يذكر الموقع وREADME نظام Android فقط. وتوجد مسألة مفتوحة على GitHub تسأل عن نسخة iOS."
        },
        {
          "q": "هل تبقى الحزم بعد التحديث؟",
          "a": "يقول سجل التغييرات إن كل الإصدارات بشهادة توقيع واحدة، فتُثبَّت فوق السابقة وتبقى الحزم."
        },
        {
          "q": "ما تراخيص النماذج والحزم؟",
          "a": "شيفرة التطبيق بترخيص Apache-2.0، وتحتفظ الحزم والنماذج بتراخيصها، مثل CC BY-SA 4.0 لويكيبيديا وMIT لنموذج Ling-3.0-tiny."
        },
        {
          "q": "هل يجيب دون مصدر في المكتبة؟",
          "a": "وفق README يذكر النموذج أن المصادر لا تجيب ثم قد يستخدم معرفته العامة، مع وضع خط تحت تلك الجمل."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "الخلاصة",
      "content": "Commonplace خيار مركّز للبحث الموثّق دون إنترنت على هاتف Android حديث بمساحة كافية. اعتبر إجاباته نقطة بداية وافتح المقطع المستشهد به، خاصة في الأسئلة الطبية أو الإرشادية. وهو ليس بديلًا عن المشورة الطبية."
    },
    "sources": {
      "id": "sources",
      "title": "المصادر",
      "items": [
        "[موقع Commonplace](https://askcommonplace.app)، قُرئ في 25 ديسمبر 2026.",
        "[README والشيفرة](https://github.com/0xPD33/commonplace)، قُرئا في 25 ديسمبر 2026.",
        "[دليل التثبيت](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md)، قُرئ في 25 ديسمبر 2026.",
        "[الإصدار 0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1)، 14 نوفمبر 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "قراءات ذات صلة",
      "items": [
        "[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
        "[مراجعة Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)",
        "[مراجعة Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
        "[دليل برامج الذكاء المحلي](/ar/directory)"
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
  "theme": "Mobile & Edge LLMs",
  "title": "Commonplace 오프라인: RAM 8GB와 두 배의 여유 공간 필요",
  "seoTitle": "Commonplace 오프라인: RAM 8GB와 두 배 여유 공간",
  "intro": "Commonplace는 휴대폰에 저장한 Wikipedia 등 참고 자료로 질문에 답하는 무료 Android 앱입니다. 이 페이지는 설치에 필요한 것, 개발자가 측정한 값, 먼저 확인할 점을 정리합니다. 2026년 12월 25일에 읽은 공식 사이트, 저장소, 릴리스 노트를 바탕으로 했으며 PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
  "metaDescription": "Commonplace는 저장한 Wikipedia로 오프라인에서 답하는 Android 앱입니다. RAM 8GB와 설치 시 팩의 약 두 배 여유 공간이 필요하며 속도는 Pixel 10 값입니다.",
  "twitterDescription": "Commonplace: 출처가 있는 오프라인 답변을 주는 무료 Android 앱. 저장 공간과 주의점을 정리했으며 직접 테스트하지 않았습니다.",
  "audience": "네트워크 없이 참고 답변을 얻고 싶고, 저장 공간·기기·데이터 제한을 먼저 알고 싶은 Android 사용자.",
  "readTime": "5분 읽기",
  "educationalLevel": "Beginner",
  "affiliateDisclosure": false,
  "primaryTerm": "Commonplace 오프라인 AI",
  "targetKeywords": [
    "commonplace 앱",
    "askcommonplace",
    "commonplace 오프라인 AI 안드로이드",
    "오프라인 위키백과 AI 앱",
    "commonplace apk",
    "오프라인 리서치 도우미"
  ],
  "current_models_mentioned": [
    "Gemma 4 E2B",
    "Ling-3.0-tiny",
    "MiniCPM5-2B"
  ],
  "current_hardware_mentioned": [
    "Pixel 10",
    "Android phone"
  ],
  "leadAnswerBlock": "**Commonplace는 휴대폰에 저장한 자료 팩으로 출처가 있는 답변을 작성하는 Apache-2.0 무료 Android 앱입니다.** **다운로드가 크며, 첫 가져오기에는 파일 크기의 약 두 배 여유 공간이 필요합니다.**",
  "quickAnswerTop": {
    "ko": {
      "question": "Commonplace는 인터넷 없이 작동합니까?",
      "answer": "설정 후에는 그렇습니다. 앱은 인터넷 권한을 요청하지 않으며, 라이브러리는 브라우저로 한 번 받아 앱이 가져옵니다.",
      "bullets": [
        "Android 12 이상, 64비트 ARM 기기, RAM 8GB가 필요합니다.",
        "스타터 세트는 12GB 기기용 11.3GB, 8GB 기기용 8.1GB입니다.",
        "Google Play 서비스가 필요 없습니다."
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
      "label": "작동 방식",
      "anchor": "overview"
    },
    {
      "label": "받기",
      "anchor": "get-it"
    },
    {
      "label": "기기와 저장 공간",
      "anchor": "requirements"
    },
    {
      "label": "기능과 개발자 측정값",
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
          "text": "Commonplace는 저장된 자료에서 해당 구절을 찾고 휴대폰의 작은 모델이 인용이 있는 답변을 작성하는 오프라인 Android 도우미입니다."
        },
        {
          "type": "plain-terms",
          "text": "비행기 모드에서 질문하면 번호가 붙은 출처를 열어 볼 수 있는 짧은 답변이 나옵니다."
        }
      ],
      "items": [
        "현재 버전은 2026년 11월 14일에 공개된 0.4.1입니다.",
        "모델은 CPU에서 도는 Ling-3.0-tiny 또는 MiniCPM5-2B이며, Gemma 4 E2B는 Pixel 10 칩 전용입니다.",
        "속도 수치는 Pixel 10 한 기종에서 나온 것입니다.",
        "개발자는 0xPD33이라는 이름으로 공개하며 poidh 현상 과제용으로 만들었습니다."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "공식 사이트, 저장소, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 Commonplace를 설치하거나 테스트하지 않았습니다."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "설치 전 확인",
      "content": "**라이브러리는 영어 시점 자료이므로 원하는 질문이 다뤄지는지 확인하십시오.**",
      "items": [
        "처음에 드러나지 않는 점: [설치 안내](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md)에 따르면 스타터 Wikipedia는 2026년 9월 1일 덤프이며, 새 팩은 앱 새 버전으로만 알 수 있습니다. 목록의 팩은 영어 자료이며 한국어 팩은 안내되어 있지 않습니다.",
        "알려진 한계: [릴리스 노트](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1)에는 삐걱거리는 경첩과 Eurovision 2025에 대한 오답, 인용이 잘못된 문서를 가리킬 수 있다는 내용이 있습니다.",
        "주의: 사이트에 따르면 커뮤니티 구성원이 Commonplace라는 토큰을 발행했고 개발자는 거래 수수료의 일부를 받습니다. 토큰은 앱의 일부가 아니며 필요하지 않습니다. 개인정보처리방침이나 운영자 정보 페이지는 찾지 못했습니다.",
        "대안: 휴대폰에서 모델과 대화하려면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)나 [Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)를 보십시오.",
        "이 페이지가 더하는 것: 저장 공간·기기·데이터 제한을 한곳에 정리했습니다."
      ]
    },
    "overview": {
      "id": "overview",
      "title": "작동 방식",
      "content": [
        "**자료는 PC에서 한 번 준비하고, 휴대폰은 검색과 답변 작성만 합니다.**",
        "README에 따르면 키워드 검색과 의미 검색을 함께 사용해 가장 좋은 구절을 먼저 보여 준 뒤 번호 인용이 있는 답을 씁니다. 근거에 없는 숫자가 있는 문장은 두 번째 모델이 아니라 코드가 밑줄을 긋습니다. 비교 질문은 대상별로 따로 검색합니다."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "받기",
      "content": [
        "**APK로 내려받습니다. 사이트와 README에 앱 스토어 링크는 없습니다.**"
      ],
      "columns": [
        "항목",
        "링크"
      ],
      "rows": [
        {
          "항목": "Android APK",
          "링크": "[commonplace-0.4.1.apk](https://github.com/0xPD33/commonplace/releases/download/v0.4.1/commonplace-0.4.1.apk)"
        },
        {
          "항목": "공식 사이트",
          "링크": "[askcommonplace.app](https://askcommonplace.app)"
        },
        {
          "항목": "소스 코드",
          "링크": "[0xPD33/commonplace](https://github.com/0xPD33/commonplace)"
        },
        {
          "항목": "자료 팩",
          "링크": "Hugging Face의 [commonplace-packs](https://huggingface.co/datasets/0xPD33/commonplace-packs)"
        },
        {
          "항목": "개인정보처리방침",
          "링크": "찾지 못함"
        }
      ],
      "note": "0.4.1은 최신 릴리스이자 마지막 업데이트입니다(2026년 11월 14일). APK는 약 238MB이며 릴리스 노트에 SHA-256이 있습니다."
    },
    "requirements": {
      "id": "requirements",
      "title": "기기와 저장 공간",
      "itemHeadings": true,
      "content": [
        "**필요 공간을 정하는 것은 앱이 아니라 모델과 자료 팩입니다.**"
      ],
      "columns": [
        "항목",
        "개발자 설명"
      ],
      "rows": [
        {
          "항목": "기기",
          "개발자 설명": "Android 12 이상, 64비트 ARM"
        },
        {
          "항목": "메모리",
          "개발자 설명": "RAM 8GB; 최대 사용 Ling 5.4GB, MiniCPM 2.6GB, Gemma 2.3GB"
        },
        {
          "항목": "Reference shelf",
          "개발자 설명": "2.0GB(권장): 여행, 교과서, 방법 안내, 의료 문서"
        },
        {
          "항목": "전체 영어 Wikipedia",
          "개발자 설명": "19.2GB, 스타터판을 대체"
        },
        {
          "항목": "상한",
          "개발자 설명": "총 50GB를 넘는 가져오기는 거부"
        }
      ],
      "note": "개발자는 느린 Wi-Fi에서 11.3GB 파일에 3시간이 걸렸다고 밝힙니다. 테스트 기기는 GrapheneOS를 설치한 Pixel 10입니다."
    },
    "features": {
      "id": "key-features",
      "title": "기능과 개발자 측정값",
      "content": [
        "**README, 설치 안내, 릴리스 노트의 내용이며 직접 확인하지 않았습니다.**"
      ],
      "items": [
        "**내 파일.** PDF, 텍스트, Markdown을 지원합니다. 텍스트 층이 없는 스캔 PDF는 안 되며, PDF 가져오기는 Android 15 또는 업데이트된 12~14가 필요합니다.",
        "**음성.** 선택 음성 입력은 영어만 지원하며, 읽어 주기는 오프라인 음성을 씁니다.",
        "**품질.** 개발자는 채점한 100문항에서 웹 검색을 쓰는 Claude Opus 5.5 점수의 64%, 라이브러리 없이는 47%라고 밝힙니다. 문항별로는 대부분 온라인 쪽이 앞서며, 측정은 0.4.0 이전입니다.",
        "**속도.** Pixel 10에서 첫 단어까지 중앙값은 Gemma 약 1.3초, CPU의 Ling 약 6초입니다."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "데이터 흐름과 개인정보",
      "content": [
        "**저장소에 따르면 매니페스트가 두 네트워크 권한을 제거하므로 Android가 연결을 차단하게 됩니다.** 개발자에 따르면 인터넷 권한이 나타나면 배포 스크립트가 중단됩니다.",
        "마이크 권한은 음성 입력용입니다. 진단 보고서는 브라우저로 보낼 수 있고 질문은 담기지 않는다고 설명합니다. PromptQuorum은 APK나 통신을 검사하지 않았습니다."
      ]
    },
    "whoShouldUse": {
      "id": "who-should-use",
      "title": "적합한 사용자",
      "items": [
        "**여행 중이거나 오프라인에서** 출처 있는 답을 원하는 사람.",
        "**GrapheneOS 사용자** 중 Google Play 서비스 없는 앱을 찾는 사람.",
        "**부적합:** 최신 소식, 한국어 자료, 저장 공간이 부족한 기기."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "title": "대안",
      "itemHeadings": true,
      "columns": [
        "앱",
        "플랫폼",
        "가격 / 라이선스",
        "주요 차이"
      ],
      "rows": [
        {
          "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
          "플랫폼": "iOS, Android",
          "가격 / 라이선스": "무료 / MIT",
          "주요 차이": "직접 불러온 모델과의 일반 채팅"
        },
        {
          "앱": "[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)",
          "플랫폼": "iOS, Android, Mac",
          "가격 / 라이선스": "무료 / Apache 2.0",
          "주요 차이": "기기 내 Gemma용 Google 앱"
        },
        {
          "앱": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / MIT",
          "주요 차이": "PC에서 웹 검색을 쓰는 인용 리서치"
        }
      ],
      "note": "어느 것도 Commonplace와 비교 테스트하지 않았습니다."
    },
    "faq": {
      "id": "faq",
      "title": "자주 묻는 질문",
      "faqs": [
        {
          "q": "iPhone용이 있습니까?",
          "a": "사이트와 README는 Android만 안내합니다. iOS 이식을 묻는 GitHub 이슈가 열려 있습니다."
        },
        {
          "q": "업데이트해도 팩이 남습니까?",
          "a": "변경 기록에 따르면 모든 버전이 같은 서명 인증서를 써서 덮어 설치되며 팩이 유지됩니다."
        },
        {
          "q": "모델과 팩의 라이선스는 무엇입니까?",
          "a": "앱 코드는 Apache-2.0이며 팩과 모델은 각자의 라이선스를 따릅니다. 예를 들어 Wikipedia는 CC BY-SA 4.0, Ling-3.0-tiny는 MIT입니다."
        },
        {
          "q": "라이브러리에 출처가 없어도 답합니까?",
          "a": "README에 따르면 자료로는 답할 수 없다고 알린 뒤 일반 지식을 쓸 수 있고, 해당 문장에는 밑줄이 붙습니다."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "결론",
      "content": "Commonplace는 저장 공간이 넉넉한 최신 Android에서 출처 있는 오프라인 검색을 원하는 사람에게 맞는 선택입니다. 답은 출발점으로 삼고, 특히 의료나 방법 안내 질문은 인용 구절을 열어 확인하십시오. 의료 조언을 대신하지 않습니다."
    },
    "sources": {
      "id": "sources",
      "title": "출처",
      "items": [
        "[Commonplace 사이트](https://askcommonplace.app), 2026년 12월 25일 확인.",
        "[README와 코드](https://github.com/0xPD33/commonplace), 2026년 12월 25일 확인.",
        "[설치 안내](https://github.com/0xPD33/commonplace/blob/master/docs/INSTALL.md), 2026년 12월 25일 확인.",
        "[릴리스 0.4.1](https://github.com/0xPD33/commonplace/releases/tag/v0.4.1), 2026년 11월 14일."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "함께 읽기",
      "items": [
        "[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review)",
        "[Google AI Edge Gallery 리뷰](/ko/power-local-llm/google-ai-edge-gallery-review)",
        "[Local Deep Research 리뷰](/ko/power-local-llm/local-deep-research-review)",
        "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
      ]
    }
  }
},
}
