// Pocket Tank Review
// Slug: pocket-tank-review
// Companion to: open-llm-vtuber-review, pocketpal-ai-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/mediacutlet/pocket-tank (README, LICENSE, NOTICE, releases, open issues), pocketank.com (home, install, manual, help, updates, privacy).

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
    theme: "Mobile & Edge LLMs",
    originalSource: "https://pocketank.com",
    nugget: {
      angle: "a language model on a microcontroller runs the fish",
      fact: "A 14.3M-parameter model stored as a 7.56 MB file runs on an ESP32-S3 board and decides what each fish does; the maker reports about 4 seconds per decision at over 20 frames per second.",
      sourceUrl: "https://github.com/mediacutlet/pocket-tank#readme",
      readDate: "2027-01-01"
    },
    title: "Pocket Tank Review: A Tiny Language Model Runs a Fish Tank",
    seoTitle: "Pocket Tank Review: A 14M Local LLM on an ESP32 Chip",
    intro: "Pocket Tank is a virtual fish tank that runs on a small ESP32-S3 touchscreen board, where a language model decides what each fish does. This review covers version 0.4.5, an alpha release of 17 December 2026. It rests on the [GitHub repository](https://github.com/mediacutlet/pocket-tank) and [pocketank.com](https://pocketank.com), read on 25 December 2026.",
    metaDescription: "Pocket Tank review: a virtual aquarium where a 14M-parameter AI model on an ESP32-S3 board decides what each fish does, with no network needed.",
    twitterDescription: "Pocket Tank review: a virtual aquarium where a 14M-parameter AI model on an ESP32-S3 board decides what each fish does, with no network needed.",
    audience: "Makers who want to see a language model working on a microcontroller, and keepers of virtual pets.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Pocket Tank review",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "llm on esp32",
      "esp32-s3 local ai",
      "virtual fish tank board",
      "tiny language model microcontroller",
      "pocket tank license"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tank is a virtual aquarium whose fish are steered by a 14-million-parameter model running entirely on an ESP32-S3 board.** The model picks one of seven goals for each fish, and no network is needed for that. It is not a chatbot.",
    quickAnswerTop: {
      en: {
        question: "Does Pocket Tank need the internet?",
        answer: "No, according to the project: the model and the tank run on the board. If you save a Wi-Fi network, it goes online to check for updates and to get the time.",
        bullets: [
          "Needs one of the supported Waveshare ESP32-S3 touchscreen boards.",
          "Free for noncommercial use; selling it needs written permission.",
          "Alpha software: the current release is 0.4.5."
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
        label: "What Is Pocket Tank?",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Pocket Tank",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Key Features",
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
            text: "Pocket Tank is a pet aquarium on a small screen where an on-board language model chooses what the fish do next."
          },
          {
            type: "plain-terms",
            text: "You flash a small gadget, feed the fish by tapping the glass, and a tiny AI inside it decides whether each fish eats, explores, plays or rests."
          }
        ],
        items: [
          "The maker says a large model, gemma4:26b, labelled the training situations and a small model learned to copy it.",
          "The maker reports 72% agreement with the larger model, which agrees with itself 82% of the time.",
          "Latest release: 0.4.5 (17 December 2026), an alpha.",
          "Installation runs from a web page in Chrome or Edge on a computer, over USB.",
          "Code up to v0.3.9.2 was MIT; later versions use PolyForm Noncommercial 1.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository and project site; PromptQuorum has not hands-on tested Pocket Tank. Speed and agreement figures are the maker's own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Hardware.** The [install page](https://pocketank.com/install/) lists four Waveshare boards (1.8, 1.75C, 2.06 watch, 2.16 inch) and says other boards will not work yet.",
          "**Licence.** The source is public, but [the current licence](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) allows noncommercial use only, so it is not open source in the usual sense.",
          "**Wi-Fi.** According to the [privacy page](https://pocketank.com/privacy/), a tank with Wi-Fi contacts GitHub, public time servers and pocketank.com; the latter receives a scrambled board code and the board type to check the early-access list.",
          "**Alpha.** A tank can be erased with the reset or erase options, and the maker offers a backup page. Back up before erasing anything.",
          "**Shop links.** The project says its Waveshare links are affiliate links."
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "What Is Pocket Tank?",
        content: [
          "**Every so often each fish describes its situation as one line of text, and the model completes it with a goal and an urgency.** A separate reflex layer turns the goal into movement on each frame.",
          "Around the model there is a game: two starting fry, feeding, growth, breeding, badges, a shop for plants and critters, and visits between two tanks by direct radio link."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The software is free; you buy the board separately.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Browser installer",
            "How to get it": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            Option: "Manual",
            "How to get it": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            Option: "Releases",
            "How to get it": "[GitHub Releases](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub repository](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            Option: "PC simulator",
            "How to get it": "build from the repository with SDL3"
          }
        ],
        note: "No soldering or coding is needed for the browser install, according to the project. Board prices are on the project site. A ready-made tank is not on sale yet; the site collects interest."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Pocket Tank",
        content: [
          "**The steps follow the [install page](https://pocketank.com/install/).**"
        ],
        numberedItems: [
          "Open the install page in Chrome or Edge on a computer.",
          "Connect a supported board with a USB-C data cable.",
          "Pick your board, click Install and choose \"USB JTAG/serial debug unit\" (ttyACM0 on Linux).",
          "Enter your Wi-Fi if you want update checks and the time; it is optional.",
          "If the screen stays dark, press the PWR button firmly."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**Board.** One of four Waveshare ESP32-S3 touch boards: 1.8, 1.75C, 2.06 watch or 2.16 inch, with 8 MB PSRAM.",
          "**Computer.** A computer with Chrome or Edge for the browser install.",
          "**Cable.** A USB-C cable that carries data."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**From the README and the project site.**"
        ],
        items: [
          "**On-board model.** 14.3 million parameters stored as a 4-bit file of 7.56 MB.",
          "**Speed.** The maker reports about 4 seconds per decision while the screen draws at over 20 frames per second.",
          "**Training pipeline.** Scripts to generate data from any Ollama-served teacher, train and export are in the repository; measurements are in [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md).",
          "**Visiting fish.** Two tanks side by side can exchange fish by radio without a Wi-Fi network.",
          "**Updates over Wi-Fi.** The project says updates keep your fish and save data."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Feed.** Tap the water to drop food.",
          "**Clean and trim.** Wipe the glass with the sponge and cut the grass with the scissors.",
          "**Build trust.** Hold a finger still on the glass.",
          "**Visit.** Put two tanks side by side to swap fish."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Thinking a black screen means a dead board.** It is usually deep sleep; hold PWR for 1 second.",
          "**Erasing without a backup.** Erase-and-install wipes the tank; use the backup page first.",
          "**Using an unsupported board.** The installer covers only the listed boards.",
          "**Not forcing a restart.** Hold PWR for 10 seconds, then press it for 1 second."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The maker's privacy page says the tank runs on the board and sends nothing about you or your fish.** Wi-Fi names and passwords are said to stay on the board.",
          "The project website is a different matter: it offers a newsletter and asks before loading Google Analytics, according to the [privacy page](https://pocketank.com/privacy/)."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Makers** who want a finished, readable example of a small model on a microcontroller.",
          "**Students** of distillation who want to see data generation, training and 4-bit export in one place.",
          "**Keepers** who enjoy virtual pets and are willing to buy a supported board."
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
            App: "[Open-LLM-VTuber](/power-local-llm/open-llm-vtuber-review)",
            Platforms: "Windows, Mac, Linux",
            "Price / license": "Free (MIT code)",
            "Key difference": "A talking character backed by a model on your computer"
          },
          {
            App: "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
            Platforms: "iOS, Android",
            "Price / license": "Free (MIT)",
            "Key difference": "A chat app for small models on your phone"
          }
        ],
        note: "Neither is a like-for-like replacement; they are other ways to use small or local models."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I talk to the fish?",
            a: "No. The model uses a closed 54-token vocabulary for game states and goals. You interact by touching the screen."
          },
          {
            q: "Can I sell a tank I built?",
            a: "Only with written permission for current versions; the project gives an email address for that."
          },
          {
            q: "Will an ESP32 board I already own work?",
            a: "Only the listed boards are supported by the installer. The repository lists community ports to other hardware."
          },
          {
            q: "Is there a phone app?",
            a: "The project site says there is no app; the tank runs on its own board."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Pocket Tank is a clear, playful demonstration of how far a small model can go when the task is narrow. Buy a supported board if you want the pet or the learning example; do not expect a talking assistant, and note the noncommercial licence before planning anything you would sell."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — model figures, boards, build and licence; read 25 December 2026",
          "[pocketank.com](https://pocketank.com) — home, install, manual, help and updates pages",
          "[Privacy](https://pocketank.com/privacy/) — last updated 6 December 2026",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — release of 17 December 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Open-LLM-VTuber Review](/power-local-llm/open-llm-vtuber-review) — a local character you can talk to.",
          "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — small models on a phone.",
          "[Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Pocket Tank Review: A Tiny Language Model Runs a Fish Tank",
      description: "Pocket Tank review: a virtual aquarium where a 14M-parameter AI model on an ESP32-S3 board decides what each fish does, with no network needed.",
      url: "https://www.promptquorum.com/power-local-llm/pocket-tank-review",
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
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Makers interested in language models on microcontrollers"
      },
      about: [
        {
          "@type": "Thing",
          name: "Pocket Tank"
        },
        {
          "@type": "Thing",
          name: "ESP32-S3"
        },
        {
          "@type": "Thing",
          name: "Small language model"
        },
        {
          "@type": "Thing",
          name: "Knowledge distillation"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/pocket-tank-review"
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
          name: "Pocket Tank Review",
          item: "https://www.promptquorum.com/power-local-llm/pocket-tank-review"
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
    theme: "Mobile & Edge LLMs",
    title: "Pocket-Tank-Rezension: Ein winziges Sprachmodell als Aquarium",
    seoTitle: "Pocket Tank Rezension: 14M lokales LLM auf dem ESP32",
    intro: "Pocket Tank ist ein virtuelles Aquarium auf einem kleinen ESP32-S3-Touchboard, bei dem ein Sprachmodell entscheidet, was jeder Fisch tut. Diese Rezension betrifft Version 0.4.5, eine Alpha vom 17. Dezember 2026. Sie stützt sich auf das [GitHub-Repository](https://github.com/mediacutlet/pocket-tank) und [pocketank.com](https://pocketank.com), gelesen am 25. Dezember 2026.",
    metaDescription: "Pocket Tank Rezension: ein virtuelles Aquarium, bei dem ein KI-Modell mit 14 Mio. Parametern auf einem ESP32-S3 jeden Fisch steuert, ohne Netz.",
    twitterDescription: "Pocket Tank Rezension: ein virtuelles Aquarium, bei dem ein KI-Modell mit 14 Mio. Parametern auf einem ESP32-S3 jeden Fisch steuert, ohne Netz.",
    audience: "Bastler, die ein Sprachmodell auf einem Mikrocontroller sehen wollen, und Fans virtueller Haustiere.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Pocket Tank Rezension",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "llm auf esp32",
      "esp32-s3 lokale ki",
      "virtuelles aquarium board",
      "kleines sprachmodell mikrocontroller",
      "pocket tank lizenz"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tank ist ein virtuelles Aquarium, dessen Fische ein Modell mit 14 Millionen Parametern steuert, das vollständig auf einem ESP32-S3-Board läuft.** Das Modell wählt für jeden Fisch eines von sieben Zielen, dafür ist kein Netz nötig. Ein Chatbot ist es nicht.",
    quickAnswerTop: {
      de: {
        question: "Braucht Pocket Tank Internet?",
        answer: "Laut Projekt nicht: Modell und Aquarium laufen auf dem Board. Ist ein WLAN gespeichert, geht es für Updates und die Uhrzeit online.",
        bullets: [
          "Benötigt eines der unterstützten Waveshare-ESP32-S3-Touchboards.",
          "Kostenlos für nichtkommerzielle Nutzung; Verkauf braucht schriftliche Erlaubnis.",
          "Alpha-Software: aktuell ist Version 0.4.5."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Pocket Tank?",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Pocket Tank einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Wichtigste Funktionen",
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
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Artikel",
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
            text: "Pocket Tank ist ein Haustier-Aquarium auf kleinem Bildschirm, in dem ein Sprachmodell auf dem Board das Verhalten der Fische wählt."
          },
          {
            type: "plain-terms",
            text: "Sie bespielen ein kleines Gerät, füttern durch Antippen, und eine winzige KI entscheidet, ob ein Fisch frisst, erkundet, spielt oder ruht."
          }
        ],
        items: [
          "Laut Entwickler hat ein großes Modell, gemma4:26b, die Trainingssituationen beschriftet und ein kleines es nachgelernt.",
          "Der Entwickler meldet 72% Übereinstimmung mit dem großen Modell, das mit sich selbst zu 82% übereinstimmt.",
          "Neuestes Release: 0.4.5 (17. Dezember 2026), eine Alpha.",
          "Installiert wird per Webseite in Chrome oder Edge am Rechner über USB.",
          "Code bis v0.3.9.2 stand unter MIT; spätere Versionen unter PolyForm Noncommercial 1.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Beruht auf Repository und Projektseite; PromptQuorum hat Pocket Tank nicht selbst ausprobiert. Tempo- und Übereinstimmungswerte stammen vom Entwickler."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Hardware.** Die [Installationsseite](https://pocketank.com/install/) nennt vier Waveshare-Boards (1,8, 1,75C, 2,06-Uhr, 2,16 Zoll); andere funktionieren demnach noch nicht.",
          "**Lizenz.** Der Quellcode ist öffentlich, aber [die aktuelle Lizenz](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) erlaubt nur nichtkommerzielle Nutzung, er ist also nicht im üblichen Sinn Open Source.",
          "**WLAN.** Laut [Datenschutzseite](https://pocketank.com/privacy/) kontaktiert ein Tank mit WLAN GitHub, öffentliche Zeitserver und pocketank.com; letzteres erhält einen verschleierten Board-Code und den Board-Typ zum Abgleich mit der Frühzugangsliste.",
          "**Alpha.** Zurücksetzen oder Löschen entfernt den Spielstand; es gibt eine Backup-Seite. Sichern Sie vorher.",
          "**Shop-Links.** Laut Projekt sind seine Waveshare-Links Affiliate-Links."
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "Was ist Pocket Tank?",
        content: [
          "**In Abständen beschreibt jeder Fisch seine Lage als Textzeile, und das Modell ergänzt Ziel und Dringlichkeit.** Eine getrennte Reflexschicht macht daraus Bewegung.",
          "Darum herum liegt ein Spiel: zwei Jungfische, Füttern, Wachstum, Zucht, Abzeichen, ein Laden für Pflanzen und Tiere und Besuche zwischen zwei Tanks per Direktfunk."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die Software ist kostenlos; das Board kaufen Sie separat.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Browser-Installer",
            Bezug: "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            Option: "Handbuch",
            Bezug: "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            Option: "Releases",
            Bezug: "[GitHub-Releases](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            Option: "Quellcode",
            Bezug: "[GitHub-Repository](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            Option: "PC-Simulator",
            Bezug: "aus dem Repository mit SDL3 bauen"
          }
        ],
        note: "Laut Projekt braucht die Browser-Installation weder Löten noch Programmieren. Board-Preise stehen auf der Projektseite. Ein fertiges Gerät gibt es noch nicht zu kaufen; die Website sammelt Interesse."
      },
      setup: {
        id: "setup",
        title: "Pocket Tank einrichten",
        content: [
          "**Die Schritte folgen der [Installationsseite](https://pocketank.com/install/).**"
        ],
        numberedItems: [
          "Die Installationsseite in Chrome oder Edge am Rechner öffnen.",
          "Ein unterstütztes Board mit einem USB-C-Datenkabel anschließen.",
          "Board wählen, auf Install klicken und „USB JTAG/serial debug unit“ (unter Linux ttyACM0) auswählen.",
          "Optional WLAN eintragen, für Update-Prüfung und Uhrzeit.",
          "Bleibt der Bildschirm dunkel, die PWR-Taste fest drücken."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**Board.** Eines von vier Waveshare-ESP32-S3-Touchboards: 1.8, 1.75C, 2.06 Watch oder 2.16 Zoll, mit 8 MB PSRAM.",
          "**Rechner.** Ein Computer mit Chrome oder Edge für die Installation.",
          "**Kabel.** Ein USB-C-Kabel mit Datenleitungen."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Aus README und Projektseite.**"
        ],
        items: [
          "**Modell auf dem Board.** 14,3 Millionen Parameter als 4-Bit-Datei mit 7,56 MB.",
          "**Tempo.** Der Entwickler meldet etwa 4 Sekunden je Entscheidung bei über 20 Bildern pro Sekunde.",
          "**Trainingspipeline.** Skripte für Daten von einem beliebigen Ollama-Lehrermodell, Training und Export liegen im Repository; Messwerte in [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md).",
          "**Besuchsfische.** Zwei Tanks tauschen per Funk Fische aus, ohne WLAN.",
          "**Updates per WLAN.** Laut Projekt bleiben Fische und Spielstand erhalten."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Füttern.** Auf das Wasser tippen.",
          "**Pflegen.** Scheibe mit dem Schwamm wischen, Gras mit der Schere schneiden.",
          "**Vertrauen aufbauen.** Einen Finger ruhig an die Scheibe halten.",
          "**Besuch.** Zwei Tanks nebeneinander stellen, um Fische zu tauschen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Schwarzen Bildschirm für einen Defekt halten.** Meist ist es der Tiefschlaf; PWR 1 Sekunde halten.",
          "**Ohne Backup löschen.** „Erase-and-install“ leert den Tank; vorher die Backup-Seite nutzen.",
          "**Nicht unterstütztes Board nutzen.** Der Installer deckt nur die gelisteten Boards ab.",
          "**Neustart nicht erzwingen.** PWR 10 Sekunden halten, dann 1 Sekunde drücken."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzseite läuft der Tank auf dem Board und sendet nichts über Sie oder Ihre Fische.** WLAN-Name und Passwort bleiben demnach auf dem Board.",
          "Für die Website gilt anderes: Sie bietet einen Newsletter und fragt laut [Datenschutzseite](https://pocketank.com/privacy/), bevor Google Analytics lädt."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Entwicklers."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Bastler**, die ein fertiges, lesbares Beispiel für ein kleines Modell auf einem Mikrocontroller suchen.",
          "**Lernende**, die Datenerzeugung, Training und 4-Bit-Export der Destillation an einem Ort sehen wollen.",
          "**Fans virtueller Haustiere**, die ein unterstütztes Board kaufen wollen."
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
            App: "[Open-LLM-VTuber](/de/power-local-llm/open-llm-vtuber-review)",
            Plattformen: "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos (Code MIT)",
            "Wichtigster Unterschied": "Sprechende Figur mit Modell auf Ihrem Rechner"
          },
          {
            App: "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            Plattformen: "iOS, Android",
            "Preis / Lizenz": "Kostenlos (MIT)",
            "Wichtigster Unterschied": "Chat-App für kleine Modelle auf dem Handy"
          }
        ],
        note: "Keines ersetzt es eins zu eins; es sind andere Wege, kleine oder lokale Modelle zu nutzen."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Kann ich mit den Fischen reden?",
            a: "Nein. Das Modell nutzt ein festes Vokabular von 54 Token für Spielzustände und Ziele. Sie bedienen den Bildschirm per Berührung."
          },
          {
            q: "Darf ich einen selbst gebauten Tank verkaufen?",
            a: "Bei aktuellen Versionen nur mit schriftlicher Erlaubnis; das Projekt nennt dafür eine E-Mail-Adresse."
          },
          {
            q: "Läuft es auf meinem vorhandenen ESP32-Board?",
            a: "Der Installer unterstützt nur die genannten Boards. Das Repository listet Community-Portierungen."
          },
          {
            q: "Gibt es eine Handy-App?",
            a: "Laut Projektseite nicht; der Tank läuft auf seinem eigenen Board."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Pocket Tank zeigt anschaulich und verspielt, wie weit ein kleines Modell bei einer engen Aufgabe kommt. Kaufen Sie ein unterstütztes Board, wenn Sie das Haustier oder das Lernbeispiel wollen; erwarten Sie keinen sprechenden Assistenten und beachten Sie die nichtkommerzielle Lizenz, bevor Sie etwas verkaufen wollen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — Modellwerte, Boards, Build, Lizenz; gelesen am 25. Dezember 2026",
          "[pocketank.com](https://pocketank.com) — Start-, Installations-, Handbuch-, Hilfe- und Update-Seiten",
          "[Privacy](https://pocketank.com/privacy/) — Stand 6. Dezember 2026",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — Release vom 17. Dezember 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Open-LLM-VTuber Review](/de/power-local-llm/open-llm-vtuber-review) — eine lokale Figur zum Sprechen.",
          "[PocketPal AI Review](/de/power-local-llm/pocketpal-ai-review) — kleine Modelle auf dem Handy.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    theme: "Mobile & Edge LLMs",
    title: "Avis Pocket Tank : un minuscule modèle anime un aquarium",
    seoTitle: "Avis Pocket Tank : un LLM local 14M sur puce ESP32",
    intro: "Pocket Tank est un aquarium virtuel sur une petite carte tactile ESP32-S3, où un modèle de langage décide de ce que fait chaque poisson. Cet avis porte sur la version 0.4.5, une alpha du 17 décembre 2026. Il s’appuie sur le [dépôt GitHub](https://github.com/mediacutlet/pocket-tank) et [pocketank.com](https://pocketank.com), lus le 25 décembre 2026.",
    metaDescription: "Avis Pocket Tank : un aquarium virtuel où une IA de 14 M de paramètres sur ESP32-S3 décide ce que fait chaque poisson, sans réseau.",
    twitterDescription: "Avis Pocket Tank : un aquarium virtuel où une IA de 14 M de paramètres sur ESP32-S3 décide ce que fait chaque poisson, sans réseau.",
    audience: "Bricoleurs curieux d’un modèle de langage sur microcontrôleur et amateurs d’animaux virtuels.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Pocket Tank",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "llm sur esp32",
      "ia locale esp32-s3",
      "aquarium virtuel carte",
      "petit modèle de langage microcontrôleur",
      "licence pocket tank"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tank est un aquarium virtuel dont les poissons sont dirigés par un modèle de 14 millions de paramètres exécuté entièrement sur une carte ESP32-S3.** Le modèle choisit pour chaque poisson un objectif parmi sept, sans réseau. Ce n’est pas un chatbot.",
    quickAnswerTop: {
      fr: {
        question: "Pocket Tank a-t-il besoin d’internet ?",
        answer: "Non selon le projet : le modèle et l’aquarium tournent sur la carte. Si un réseau Wi-Fi est enregistré, il se connecte pour les mises à jour et l’heure.",
        bullets: [
          "Nécessite l’une des cartes tactiles Waveshare ESP32-S3 prises en charge.",
          "Gratuit pour un usage non commercial ; la vente exige une autorisation écrite.",
          "Logiciel alpha : la version actuelle est la 0.4.5."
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
        label: "Avant l’installation",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Pocket Tank ?",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "Téléchargement et installation",
        anchor: "get-it"
      },
      {
        label: "Installer Pocket Tank",
        anchor: "setup"
      },
      {
        label: "Matériel requis",
        anchor: "hardware-requirements"
      },
      {
        label: "Fonctions principales",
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
        label: "À qui il s’adresse",
        anchor: "who-should-use"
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
            text: "Pocket Tank est un aquarium de compagnie sur petit écran où un modèle embarqué choisit le comportement des poissons."
          },
          {
            type: "plain-terms",
            text: "Vous programmez un petit boîtier, nourrissez les poissons en touchant la vitre et une minuscule IA décide si chacun mange, explore, joue ou se repose."
          }
        ],
        items: [
          "Selon l’auteur, un grand modèle, gemma4:26b, a étiqueté les situations et un petit modèle a appris à l’imiter.",
          "L’auteur annonce 72% d’accord avec le grand modèle, lequel s’accorde avec lui-même à 82%.",
          "Dernière version : 0.4.5 (17 décembre 2026), en alpha.",
          "L’installation se fait depuis une page web dans Chrome ou Edge, par USB.",
          "Le code jusqu’à v0.3.9.2 était sous MIT ; les versions suivantes sous PolyForm Noncommercial 1.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Basé sur le dépôt et le site du projet ; PromptQuorum n’a pas essayé Pocket Tank. Vitesses et taux d’accord viennent de l’auteur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant l’installation",
        items: [
          "**Matériel.** La [page d’installation](https://pocketank.com/install/) cite quatre cartes Waveshare (1,8, 1,75C, montre 2,06 et 2,16 pouces) et indique que les autres ne fonctionnent pas encore.",
          "**Licence.** Le code est public, mais [la licence actuelle](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) n’autorise que l’usage non commercial : ce n’est pas de l’open source au sens habituel.",
          "**Wi-Fi.** D’après la [page de confidentialité](https://pocketank.com/privacy/), un aquarium connecté contacte GitHub, des serveurs d’heure publics et pocketank.com, qui reçoit un code de carte brouillé et le type de carte pour vérifier la liste d’accès anticipé.",
          "**Alpha.** La réinitialisation ou l’effacement supprime la sauvegarde ; une page de sauvegarde existe. Sauvegardez avant.",
          "**Liens marchands.** Le projet indique que ses liens Waveshare sont affiliés."
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "Qu’est-ce que Pocket Tank ?",
        content: [
          "**Régulièrement, chaque poisson décrit sa situation en une ligne et le modèle la complète avec un objectif et une urgence.** Une couche de réflexes distincte transforme cela en mouvement.",
          "Autour du modèle, un jeu : deux alevins, nourrissage, croissance, reproduction, badges, boutique de plantes et d’animaux et visites entre deux aquariums par radio directe."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement et installation",
        content: [
          "**Le logiciel est gratuit ; la carte s’achète à part.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Installateur web",
            "Comment l’obtenir": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            Option: "Manuel",
            "Comment l’obtenir": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            Option: "Versions",
            "Comment l’obtenir": "[versions GitHub](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[dépôt GitHub](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            Option: "Simulateur PC",
            "Comment l’obtenir": "à compiler depuis le dépôt avec SDL3"
          }
        ],
        note: "Selon le projet, l’installation par navigateur ne demande ni soudure ni code. Les prix des cartes figurent sur le site. Aucun aquarium prêt à l’emploi n’est encore en vente ; le site recueille l’intérêt."
      },
      setup: {
        id: "setup",
        title: "Installer Pocket Tank",
        content: [
          "**Les étapes suivent la [page d’installation](https://pocketank.com/install/).**"
        ],
        numberedItems: [
          "Ouvrez la page d’installation dans Chrome ou Edge sur un ordinateur.",
          "Branchez une carte compatible avec un câble USB-C de données.",
          "Choisissez votre carte, cliquez sur Install et sélectionnez « USB JTAG/serial debug unit » (ttyACM0 sous Linux).",
          "Saisissez le Wi-Fi si vous voulez les mises à jour et l’heure ; c’est facultatif.",
          "Si l’écran reste noir, appuyez fermement sur PWR."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Matériel requis",
        items: [
          "**Carte.** L’une des quatre cartes tactiles Waveshare ESP32-S3 : 1.8, 1.75C, 2.06 watch ou 2.16 pouces, avec 8 Mo de PSRAM.",
          "**Ordinateur.** Avec Chrome ou Edge pour l’installation.",
          "**Câble.** Un USB-C qui transmet les données."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**D’après le README et le site du projet.**"
        ],
        items: [
          "**Modèle embarqué.** 14,3 millions de paramètres dans un fichier 4 bits de 7,56 Mo.",
          "**Vitesse.** L’auteur annonce environ 4 secondes par décision avec plus de 20 images par seconde.",
          "**Chaîne d’entraînement.** Les scripts de génération depuis un modèle enseignant servi par Ollama, d’entraînement et d’export sont dans le dépôt ; les mesures dans [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md).",
          "**Poissons visiteurs.** Deux aquariums échangent des poissons par radio, sans réseau Wi-Fi.",
          "**Mises à jour Wi-Fi.** Selon le projet, poissons et sauvegarde sont conservés."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Nourrir.** Touchez l’eau pour donner à manger.",
          "**Nettoyer et tailler.** Essuyez la vitre avec l’éponge, coupez l’herbe avec les ciseaux.",
          "**Gagner la confiance.** Gardez un doigt immobile sur la vitre.",
          "**Visites.** Placez deux aquariums côte à côte pour échanger des poissons."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Prendre l’écran noir pour une panne.** C’est souvent le sommeil profond ; maintenez PWR 1 seconde.",
          "**Effacer sans sauvegarde.** « Erase-and-install » vide l’aquarium ; utilisez d’abord la page de sauvegarde.",
          "**Prendre une carte non prise en charge.** L’installeur ne couvre que les cartes listées.",
          "**Ne pas forcer le redémarrage.** Maintenez PWR 10 secondes puis appuyez 1 seconde."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La page de confidentialité indique que l’aquarium fonctionne sur la carte et n’envoie rien sur vous ni vos poissons.** Nom et mot de passe Wi-Fi resteraient sur la carte.",
          "Le site web est distinct : il propose une lettre d’information et demande avant de charger Google Analytics, selon la [page de confidentialité](https://pocketank.com/privacy/)."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’auteur."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les bricoleurs** qui veulent un exemple abouti et lisible de petit modèle sur microcontrôleur.",
          "**Les étudiants** en distillation qui veulent voir données, entraînement et export 4 bits au même endroit.",
          "**Les amateurs d’animaux virtuels** prêts à acheter une carte prise en charge."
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
            Application: "[Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review)",
            Plateformes: "Windows, Mac, Linux",
            "Prix / licence": "Gratuit (code MIT)",
            "Différence principale": "Un personnage parlant avec un modèle sur votre ordinateur"
          },
          {
            Application: "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            Plateformes: "iOS, Android",
            "Prix / licence": "Gratuit (MIT)",
            "Différence principale": "Une application de chat pour petits modèles sur mobile"
          }
        ],
        note: "Aucun n’est un remplaçant direct ; ce sont d’autres usages de petits modèles ou de modèles locaux."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Peut-on parler aux poissons ?",
            a: "Non. Le modèle utilise un vocabulaire fixe de 54 tokens pour les états et objectifs. On agit en touchant l’écran."
          },
          {
            q: "Puis-je vendre un aquarium que j’ai monté ?",
            a: "Pour les versions actuelles, seulement avec une autorisation écrite ; le projet donne une adresse e-mail."
          },
          {
            q: "Ma carte ESP32 fonctionnera-t-elle ?",
            a: "L’installateur ne gère que les cartes citées. Le dépôt recense des portages communautaires."
          },
          {
            q: "Existe-t-il une application mobile ?",
            a: "Le site indique qu’il n’y en a pas ; l’aquarium tourne sur sa carte."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Pocket Tank montre avec clarté et humour jusqu’où va un petit modèle sur une tâche étroite. Achetez une carte prise en charge pour l’animal ou l’exemple pédagogique ; n’attendez pas un assistant parlant et notez la licence non commerciale avant tout projet de vente."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — chiffres du modèle, cartes, compilation, licence ; lu le 25 décembre 2026",
          "[pocketank.com](https://pocketank.com) — accueil, installation, manuel, aide et mises à jour",
          "[Privacy](https://pocketank.com/privacy/) — mise à jour du 6 décembre 2026",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — version du 17 décembre 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Open-LLM-VTuber Review](/fr/power-local-llm/open-llm-vtuber-review) — un personnage local à qui parler.",
          "[PocketPal AI Review](/fr/power-local-llm/pocketpal-ai-review) — de petits modèles sur téléphone.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale."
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
    theme: "Mobile & Edge LLMs",
    title: "Reseña de Pocket Tank: un modelo diminuto mueve un acuario",
    seoTitle: "Reseña Pocket Tank: un LLM local de 14M en un ESP32",
    intro: "Pocket Tank es un acuario virtual en una pequeña placa táctil ESP32-S3, donde un modelo de lenguaje decide qué hace cada pez. Esta reseña se refiere a la versión 0.4.5, una alfa del 17 de diciembre de 2026. Se basa en el [repositorio de GitHub](https://github.com/mediacutlet/pocket-tank) y en [pocketank.com](https://pocketank.com), leídos el 25 de diciembre de 2026.",
    metaDescription: "Reseña de Pocket Tank: un acuario virtual en el que una IA de 14 M de parámetros sobre un ESP32-S3 decide qué hace cada pez, sin red.",
    twitterDescription: "Reseña de Pocket Tank: un acuario virtual en el que una IA de 14 M de parámetros sobre un ESP32-S3 decide qué hace cada pez, sin red.",
    audience: "Aficionados a la electrónica que quieren ver un modelo en un microcontrolador y amantes de las mascotas virtuales.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña Pocket Tank",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "llm en esp32",
      "ia local esp32-s3",
      "acuario virtual placa",
      "modelo pequeño microcontrolador",
      "licencia pocket tank"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tank es un acuario virtual cuyos peces dirige un modelo de 14 millones de parámetros que se ejecuta por completo en una placa ESP32-S3.** El modelo elige uno de siete objetivos para cada pez, sin necesidad de red. No es un chatbot.",
    quickAnswerTop: {
      es: {
        question: "¿Necesita internet Pocket Tank?",
        answer: "Según el proyecto, no: el modelo y el acuario funcionan en la placa. Si guardas una red Wi-Fi, se conecta para buscar actualizaciones y la hora.",
        bullets: [
          "Requiere una de las placas táctiles Waveshare ESP32-S3 admitidas.",
          "Gratis para uso no comercial; venderlo exige permiso escrito.",
          "Software alfa: la versión actual es la 0.4.5."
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
        label: "¿Qué es Pocket Tank?",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Pocket Tank",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Funciones principales",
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
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "Pocket Tank es un acuario de mascota en pantalla pequeña donde un modelo en la placa elige qué hacen los peces."
          },
          {
            type: "plain-terms",
            text: "Instalas un aparato pequeño, alimentas tocando el cristal y una IA diminuta decide si cada pez come, explora, juega o descansa."
          }
        ],
        items: [
          "Según el autor, un modelo grande, gemma4:26b, etiquetó las situaciones y uno pequeño aprendió a imitarlo.",
          "El autor informa un 72% de coincidencia con el modelo grande, que coincide consigo mismo un 82%.",
          "Última versión: 0.4.5 (17 de diciembre de 2026), en alfa.",
          "Se instala desde una web en Chrome o Edge, por USB.",
          "El código hasta v0.3.9.2 era MIT; las versiones posteriores usan PolyForm Noncommercial 1.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio y la web del proyecto; PromptQuorum no ha probado Pocket Tank. Las velocidades y coincidencias son del autor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Hardware.** La [página de instalación](https://pocketank.com/install/) cita cuatro placas Waveshare (1,8, 1,75C, reloj 2,06 y 2,16 pulgadas) y dice que otras aún no funcionan.",
          "**Licencia.** El código es público, pero [la licencia actual](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) solo permite uso no comercial, así que no es código abierto en el sentido habitual.",
          "**Wi-Fi.** Según la [página de privacidad](https://pocketank.com/privacy/), un acuario conectado contacta GitHub, servidores de hora públicos y pocketank.com, que recibe un código de placa cifrado y el tipo de placa para comprobar la lista de acceso anticipado.",
          "**Alfa.** Restablecer o borrar elimina la partida; hay una página de copia de seguridad. Guárdala antes.",
          "**Enlaces de tienda.** El proyecto indica que sus enlaces de Waveshare son de afiliado."
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "¿Qué es Pocket Tank?",
        content: [
          "**Cada cierto tiempo, cada pez describe su situación en una línea y el modelo la completa con un objetivo y una urgencia.** Una capa de reflejos aparte lo convierte en movimiento.",
          "Alrededor hay un juego: dos alevines, comida, crecimiento, cría, insignias, una tienda de plantas y animales y visitas entre dos acuarios por radio directa."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**El software es gratis; la placa se compra aparte.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Instalador web",
            "Cómo obtenerlo": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            "Opción": "Manual",
            "Cómo obtenerlo": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            "Opción": "Versiones",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[repositorio en GitHub](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            "Opción": "Simulador de PC",
            "Cómo obtenerlo": "compilar desde el repositorio con SDL3"
          }
        ],
        note: "Según el proyecto, instalar desde el navegador no exige soldar ni programar. Los precios de las placas están en la web. Todavía no se vende ningún acuario montado; la web recoge interés."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Pocket Tank",
        content: [
          "**Los pasos siguen la [página de instalación](https://pocketank.com/install/).**"
        ],
        numberedItems: [
          "Abre la página de instalación en Chrome o Edge en un ordenador.",
          "Conecta una placa compatible con un cable USB-C de datos.",
          "Elige tu placa, pulsa Install y selecciona «USB JTAG/serial debug unit» (ttyACM0 en Linux).",
          "Si quieres comprobar actualizaciones y la hora, introduce tu Wi-Fi; es opcional.",
          "Si la pantalla sigue negra, pulsa con firmeza el botón PWR."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Placa.** Una de cuatro placas táctiles Waveshare ESP32-S3: 1.8, 1.75C, 2.06 watch o 2.16 pulgadas, con 8 MB de PSRAM.",
          "**Ordenador.** Uno con Chrome o Edge para instalar desde el navegador.",
          "**Cable.** Un USB-C que transmita datos."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Según el README y la web del proyecto.**"
        ],
        items: [
          "**Modelo en la placa.** 14,3 millones de parámetros en un archivo de 4 bits de 7,56 MB.",
          "**Velocidad.** El autor informa unos 4 segundos por decisión con más de 20 fotogramas por segundo.",
          "**Cadena de entrenamiento.** El repositorio incluye scripts para generar datos con un modelo maestro servido por Ollama, entrenar y exportar; las mediciones están en [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md).",
          "**Peces de visita.** Dos acuarios intercambian peces por radio, sin red Wi-Fi.",
          "**Actualizaciones por Wi-Fi.** Según el proyecto, se conservan peces y partida."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Alimentar.** Toca el agua para echar comida.",
          "**Limpiar y podar.** Limpia el cristal con la esponja y corta la hierba con las tijeras.",
          "**Ganar confianza.** Mantén un dedo quieto en el cristal.",
          "**Visitas.** Pon dos acuarios juntos para intercambiar peces."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Creer que la pantalla negra es una avería.** Suele ser el reposo profundo; mantén PWR 1 segundo.",
          "**Borrar sin copia.** «Erase-and-install» vacía el acuario; usa antes la página de copia.",
          "**Usar una placa no compatible.** El instalador solo cubre las placas listadas.",
          "**No forzar el reinicio.** Mantén PWR 10 segundos y luego púlsalo 1 segundo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La página de privacidad dice que el acuario funciona en la placa y no envía nada sobre ti ni tus peces.** El nombre y la contraseña del Wi-Fi quedarían en la placa.",
          "La web es otra cosa: ofrece un boletín y pregunta antes de cargar Google Analytics, según la [página de privacidad](https://pocketank.com/privacy/)."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Aficionados** que buscan un ejemplo terminado y legible de modelo pequeño en un microcontrolador.",
          "**Estudiantes** de destilación que quieran ver datos, entrenamiento y exportación a 4 bits en un solo lugar.",
          "**Amantes de mascotas virtuales** dispuestos a comprar una placa admitida."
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
            "Aplicación": "[Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review)",
            Plataformas: "Windows, Mac, Linux",
            "Precio / licencia": "Gratis (código MIT)",
            "Diferencia principal": "Un personaje que habla con un modelo en tu ordenador"
          },
          {
            "Aplicación": "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
            Plataformas: "iOS, Android",
            "Precio / licencia": "Gratis (MIT)",
            "Diferencia principal": "Una app de chat para modelos pequeños en el móvil"
          }
        ],
        note: "Ninguno es un sustituto directo; son otras formas de usar modelos pequeños o locales."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo hablar con los peces?",
            a: "No. El modelo usa un vocabulario fijo de 54 tokens para estados y objetivos. Se interactúa tocando la pantalla."
          },
          {
            q: "¿Puedo vender un acuario que monte?",
            a: "En las versiones actuales solo con permiso escrito; el proyecto da un correo para pedirlo."
          },
          {
            q: "¿Sirve mi placa ESP32?",
            a: "El instalador solo admite las placas citadas. El repositorio lista adaptaciones de la comunidad."
          },
          {
            q: "¿Hay app para el móvil?",
            a: "La web dice que no hay app; el acuario funciona en su propia placa."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Pocket Tank demuestra de forma clara y divertida hasta dónde llega un modelo pequeño en una tarea estrecha. Compra una placa admitida si quieres la mascota o el ejemplo didáctico; no esperes un asistente que hable y ten en cuenta la licencia no comercial antes de planear vender algo."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — cifras del modelo, placas, compilación, licencia; leído el 25 de diciembre de 2026",
          "[pocketank.com](https://pocketank.com) — páginas de inicio, instalación, manual, ayuda y novedades",
          "[Privacy](https://pocketank.com/privacy/) — actualizada el 6 de diciembre de 2026",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — versión del 17 de diciembre de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Open-LLM-VTuber Review](/es/power-local-llm/open-llm-vtuber-review) — un personaje local con el que hablar.",
          "[PocketPal AI Review](/es/power-local-llm/pocketpal-ai-review) — modelos pequeños en el móvil.",
          "[Directorio de software LLM local](/es/directory) — más herramientas de IA local."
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
    theme: "Mobile & Edge LLMs",
    title: "Análise do Pocket Tank: um modelo minúsculo num aquário",
    seoTitle: "Análise Pocket Tank: um LLM local de 14M num ESP32",
    intro: "O Pocket Tank é um aquário virtual em uma pequena placa ESP32-S3 com tela de toque, onde um modelo de linguagem decide o que cada peixe faz. Esta análise trata da versão 0.4.5, um alfa de 17 de dezembro de 2026. Baseia-se no [repositório no GitHub](https://github.com/mediacutlet/pocket-tank) e em [pocketank.com](https://pocketank.com), lidos em 25 de dezembro de 2026.",
    metaDescription: "Análise do Pocket Tank: um aquário virtual em que uma IA de 14 M de parâmetros num ESP32-S3 decide o que cada peixe faz, sem rede.",
    twitterDescription: "Análise do Pocket Tank: um aquário virtual em que uma IA de 14 M de parâmetros num ESP32-S3 decide o que cada peixe faz, sem rede.",
    audience: "Makers que querem ver um modelo num microcontrolador e quem gosta de bichos virtuais.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise Pocket Tank",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "llm no esp32",
      "ia local esp32-s3",
      "aquário virtual placa",
      "modelo pequeno microcontrolador",
      "licença pocket tank"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**O Pocket Tank é um aquário virtual cujos peixes são guiados por um modelo de 14 milhões de parâmetros que roda inteiro numa placa ESP32-S3.** O modelo escolhe um de sete objetivos para cada peixe, sem precisar de rede. Não é um chatbot.",
    quickAnswerTop: {
      pt: {
        question: "O Pocket Tank precisa de internet?",
        answer: "Segundo o projeto, não: o modelo e o aquário rodam na placa. Se houver uma rede Wi-Fi salva, ele se conecta para buscar atualizações e a hora.",
        bullets: [
          "Precisa de uma das placas Waveshare ESP32-S3 com toque compatíveis.",
          "Gratuito para uso não comercial; vender exige permissão por escrito.",
          "Software alfa: a versão atual é a 0.4.5."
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
        label: "O que é o Pocket Tank?",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Pocket Tank",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Principais recursos",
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
        label: "Para quem é",
        anchor: "who-should-use"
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
            text: "O Pocket Tank é um aquário de estimação em tela pequena onde um modelo embarcado escolhe o que os peixes fazem."
          },
          {
            type: "plain-terms",
            text: "Você grava um aparelhinho, alimenta tocando no vidro e uma IA minúscula decide se cada peixe come, explora, brinca ou descansa."
          }
        ],
        items: [
          "Segundo o autor, um modelo grande, gemma4:26b, rotulou as situações e um pequeno aprendeu a imitá-lo.",
          "O autor informa 72% de concordância com o modelo grande, que concorda consigo mesmo em 82%.",
          "Última versão: 0.4.5 (17 de dezembro de 2026), em alfa.",
          "A instalação é feita por uma página web no Chrome ou Edge, via USB.",
          "O código até a v0.3.9.2 era MIT; as versões posteriores usam PolyForm Noncommercial 1.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório e no site do projeto; o PromptQuorum não testou o Pocket Tank. Velocidades e concordâncias são do autor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Hardware.** A [página de instalação](https://pocketank.com/install/) cita quatro placas Waveshare (1,8, 1,75C, relógio 2,06 e 2,16 polegadas) e diz que outras ainda não funcionam.",
          "**Licença.** O código é público, mas [a licença atual](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) só permite uso não comercial, então não é código aberto no sentido usual.",
          "**Wi-Fi.** Segundo a [página de privacidade](https://pocketank.com/privacy/), um aquário conectado contata o GitHub, servidores de hora públicos e o pocketank.com, que recebe um código de placa embaralhado e o tipo de placa para conferir a lista de acesso antecipado.",
          "**Alfa.** Redefinir ou apagar elimina o progresso; há uma página de backup. Faça cópia antes.",
          "**Links de loja.** O projeto informa que seus links da Waveshare são de afiliado."
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "O que é o Pocket Tank?",
        content: [
          "**De tempos em tempos, cada peixe descreve sua situação em uma linha e o modelo a completa com um objetivo e uma urgência.** Uma camada de reflexos separada transforma isso em movimento.",
          "Em volta há um jogo: dois alevinos, alimentação, crescimento, reprodução, medalhas, loja de plantas e bichos e visitas entre dois aquários por rádio direto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O software é gratuito; a placa é comprada à parte.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Instalador web",
            "Como obter": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            "Opção": "Manual",
            "Como obter": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            "Opção": "Versões",
            "Como obter": "[GitHub Releases](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[repositório no GitHub](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            "Opção": "Simulador no PC",
            "Como obter": "compilar do repositório com SDL3"
          }
        ],
        note: "Segundo o projeto, instalar pelo navegador não exige solda nem código. Os preços das placas estão no site. Ainda não há aquário pronto à venda; o site coleta interesse."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Pocket Tank",
        content: [
          "**Os passos seguem a [página de instalação](https://pocketank.com/install/).**"
        ],
        numberedItems: [
          "Abra a página de instalação no Chrome ou Edge em um computador.",
          "Conecte uma placa compatível com um cabo USB-C de dados.",
          "Escolha a placa, clique em Install e selecione \"USB JTAG/serial debug unit\" (ttyACM0 no Linux).",
          "Informe o Wi-Fi se quiser checar atualizações e a hora; é opcional.",
          "Se a tela ficar escura, aperte o botão PWR com firmeza."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Placa.** Uma de quatro placas touch Waveshare ESP32-S3: 1.8, 1.75C, 2.06 watch ou 2.16 polegadas, com 8 MB de PSRAM.",
          "**Computador.** Com Chrome ou Edge para instalar pelo navegador.",
          "**Cabo.** Um USB-C que transmita dados."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Conforme o README e o site do projeto.**"
        ],
        items: [
          "**Modelo na placa.** 14,3 milhões de parâmetros em um arquivo de 4 bits de 7,56 MB.",
          "**Velocidade.** O autor informa cerca de 4 segundos por decisão com mais de 20 quadros por segundo.",
          "**Pipeline de treino.** O repositório tem scripts para gerar dados com um modelo professor servido pelo Ollama, treinar e exportar; as medições estão em [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md).",
          "**Peixes visitantes.** Dois aquários trocam peixes por rádio, sem rede Wi-Fi.",
          "**Atualizações via Wi-Fi.** Segundo o projeto, peixes e progresso são mantidos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Alimentar.** Toque a água para dar comida.",
          "**Limpar e podar.** Passe a esponja no vidro e corte a grama com a tesoura.",
          "**Ganhar confiança.** Mantenha o dedo parado no vidro.",
          "**Visitas.** Coloque dois aquários lado a lado para trocar peixes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Achar que a tela preta é defeito.** Geralmente é sono profundo; segure PWR por 1 segundo.",
          "**Apagar sem backup.** \"Erase-and-install\" zera o aquário; use antes a página de backup.",
          "**Usar placa não compatível.** O instalador cobre só as placas listadas.",
          "**Não forçar o reinício.** Segure PWR por 10 segundos e depois aperte por 1 segundo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A página de privacidade diz que o aquário roda na placa e não envia nada sobre você ou seus peixes.** Nome e senha do Wi-Fi ficariam na placa.",
          "O site é outra história: oferece um boletim e pergunta antes de carregar o Google Analytics, segundo a [página de privacidade](https://pocketank.com/privacy/)."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Makers** que querem um exemplo pronto e legível de modelo pequeno num microcontrolador.",
          "**Estudantes** de destilação que queiram ver dados, treino e exportação em 4 bits num só lugar.",
          "**Fãs de bichos virtuais** dispostos a comprar uma placa compatível."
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
            Aplicativo: "[Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review)",
            Plataformas: "Windows, Mac, Linux",
            "Preço / licença": "Gratuito (código MIT)",
            "Principal diferença": "Um personagem falante com modelo no seu computador"
          },
          {
            Aplicativo: "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
            Plataformas: "iOS, Android",
            "Preço / licença": "Gratuito (MIT)",
            "Principal diferença": "App de chat para modelos pequenos no celular"
          }
        ],
        note: "Nenhum substitui diretamente; são outras formas de usar modelos pequenos ou locais."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Dá para conversar com os peixes?",
            a: "Não. O modelo usa um vocabulário fixo de 54 tokens para estados e objetivos. A interação é tocando na tela."
          },
          {
            q: "Posso vender um aquário que montei?",
            a: "Nas versões atuais, só com permissão por escrito; o projeto informa um e-mail para isso."
          },
          {
            q: "Minha placa ESP32 serve?",
            a: "O instalador só atende as placas citadas. O repositório lista adaptações da comunidade."
          },
          {
            q: "Existe app para celular?",
            a: "O site diz que não há app; o aquário roda na própria placa."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Pocket Tank mostra, de forma clara e divertida, até onde vai um modelo pequeno numa tarefa estreita. Compre uma placa compatível se quiser o bichinho ou o exemplo de estudo; não espere um assistente falante e observe a licença não comercial antes de planejar vender algo."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — números do modelo, placas, compilação, licença; lido em 25 de dezembro de 2026",
          "[pocketank.com](https://pocketank.com) — páginas inicial, instalação, manual, ajuda e novidades",
          "[Privacy](https://pocketank.com/privacy/) — atualizada em 6 de dezembro de 2026",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — versão de 17 de dezembro de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Open-LLM-VTuber Review](/pt/power-local-llm/open-llm-vtuber-review) — um personagem local para conversar.",
          "[PocketPal AI Review](/pt/power-local-llm/pocketpal-ai-review) — modelos pequenos no celular.",
          "[Diretório de software LLM local](/pt/directory) — mais ferramentas de IA local."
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
    theme: "Mobile & Edge LLMs",
    title: "Pocket Tankレビュー：超小型モデルが動かす手のひら水槽",
    seoTitle: "Pocket Tankレビュー：ESP32で動く14M言語モデル",
    intro: "Pocket Tankは、小さなESP32-S3タッチ画面ボードで動くバーチャル水槽で、言語モデルが各魚の行動を決めます。本レビューは2026年12月17日のアルファ版0.4.5が対象です。[GitHubリポジトリ](https://github.com/mediacutlet/pocket-tank)と[pocketank.com](https://pocketank.com)を2026年12月25日に確認してまとめました。",
    metaDescription: "Pocket Tankレビュー：ESP32-S3上の1400万パラメータのAIが各魚の行動を決める、ネット接続不要のバーチャル水槽を紹介します。",
    twitterDescription: "Pocket Tankレビュー：ESP32-S3上の1400万パラメータのAIが各魚の行動を決める、ネット接続不要のバーチャル水槽を紹介します。",
    audience: "マイコンで動く言語モデルを見たい工作好きと、バーチャルペットの愛好者。",
    readTime: "読了目安5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Pocket Tank レビュー",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "ESP32 LLM",
      "esp32-s3 ローカルAI",
      "バーチャル水槽 ボード",
      "小型言語モデル マイコン",
      "pocket tank ライセンス"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tankは、ESP32-S3ボード上だけで動く1400万パラメータのモデルが魚を動かすバーチャル水槽です。** モデルは魚ごとに7つの目標から1つを選び、その処理にネット接続は不要です。チャットボットではありません。",
    quickAnswerTop: {
      ja: {
        question: "Pocket Tankはインターネットが必要ですか？",
        answer: "開発者によれば不要で、モデルも水槽もボード上で動きます。Wi-Fiを保存すると、更新確認と時刻取得のために接続します。",
        bullets: [
          "対応するWaveshareのESP32-S3タッチボードが必要です。",
          "非商用なら無料で、販売には書面の許可が必要です。",
          "アルファ版で、現行は0.4.5です。"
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
        label: "インストール前に確認すること",
        anchor: "before-you-install"
      },
      {
        label: "Pocket Tankとは",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Pocket Tankの導入手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総合評価",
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
            text: "Pocket Tankは、ボード上の言語モデルが魚の次の行動を選ぶ小型画面のペット水槽です。"
          },
          {
            type: "plain-terms",
            text: "小さな機器に書き込み、ガラスをタップして餌をやると、内蔵の小さなAIが食べる、探検する、遊ぶ、休むを決めます。"
          }
        ],
        items: [
          "開発者によれば、大型モデルgemma4:26bが状況にラベルを付け、小型モデルがそれを学びました。",
          "大型モデルとの一致率は72%と報告され、大型モデル自身の一致率は82%とされています。",
          "最新版：0.4.5（2026年12月17日、アルファ版）。",
          "パソコンのChromeかEdgeでウェブページからUSB経由で導入します。",
          "v0.3.9.2まではMIT、以降はPolyForm Noncommercial 1.0.0です。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリと公式サイトに基づきます。PromptQuorumはPocket Tankの実機検証をしていません。速度と一致率は開発者の値です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に確認すること",
        items: [
          "**対応機器。** [導入ページ](https://pocketank.com/install/)はWaveshareの4機種（1.8、1.75C、2.06の腕時計型、2.16インチ）を挙げ、他のボードはまだ動かないとしています。",
          "**ライセンス。** ソースは公開されていますが、[現行ライセンス](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE)は非商用利用のみを認めるため、通常の意味のオープンソースではありません。",
          "**Wi-Fi。** [プライバシーページ](https://pocketank.com/privacy/)によれば、接続した水槽はGitHub、公開時刻サーバー、pocketank.comに通信し、pocketank.comには先行利用者一覧の確認用に変換済みのボード番号と機種が送られます。",
          "**アルファ版。** 初期化や消去でセーブは失われます。バックアップページがあるので事前に保存してください。",
          "**購入リンク。** 開発者はWaveshareへのリンクがアフィリエイトだと明記しています。"
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "Pocket Tankとは",
        content: [
          "**各魚はときどき自分の状況を1行の文章にし、モデルが目標と緊急度を補完します。** 別の反射層がそれを動きに変えます。",
          "モデルの周りにはゲームがあります。2匹の稚魚、餌やり、成長、繁殖、バッジ、水草や生き物の店、直接無線で2台の水槽を行き来する機能です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**ソフトは無料で、ボードは別途購入します。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "ブラウザー導入",
            "入手方法": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            "項目": "マニュアル",
            "入手方法": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            "項目": "リリース",
            "入手方法": "[GitHub Releases](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHubリポジトリ](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            "項目": "PCシミュレーター",
            "入手方法": "SDL3を使いリポジトリからビルド"
          }
        ],
        note: "開発者によれば、ブラウザー導入にはんだ付けもプログラミングも不要です。ボードの価格は公式サイトをご覧ください。完成品はまだ販売されておらず、サイトで希望者を募っています。"
      },
      setup: {
        id: "setup",
        title: "Pocket Tankの導入手順",
        content: [
          "**手順は[インストールページ](https://pocketank.com/install/)に沿っています。**"
        ],
        numberedItems: [
          "パソコンのChromeかEdgeでインストールページを開きます。",
          "対応ボードをデータ通信用のUSB-Cケーブルで接続します。",
          "ボードを選んでInstallを押し、「USB JTAG/serial debug unit」（LinuxではttyACM0）を選びます。",
          "更新確認と時刻が必要ならWi-Fiを入力します（任意）。",
          "画面が暗いままならPWRボタンをしっかり押します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**ボード。** WaveshareのESP32-S3タッチボード4種（1.8、1.75C、2.06ウォッチ、2.16インチ、PSRAM 8MB）のいずれか。",
          "**パソコン。** ブラウザ導入にはChromeかEdgeが必要です。",
          "**ケーブル。** データ通信できるUSB-Cケーブル。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**READMEと公式サイトの内容です。**"
        ],
        items: [
          "**内蔵モデル。** 1430万パラメータを4ビット7.56MBで格納します。",
          "**速度。** 開発者は1回の判断が約4秒、描画は毎秒20コマ超と報告しています。",
          "**学習パイプライン。** Ollamaで動かす教師モデルからのデータ生成、学習、書き出しのスクリプトがあり、測定値は[docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md)にあります。",
          "**魚の訪問。** Wi-Fiなしで2台の水槽が無線で魚を交換できます。",
          "**Wi-Fi更新。** 開発者は魚とセーブが保持されるとしています。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**えさをやる。** 水面をタップします。",
          "**手入れ。** スポンジでガラスを拭き、はさみで水草を刈ります。",
          "**信頼を得る。** 指をガラスに当てて静止します。",
          "**訪問。** 水槽を2台並べると魚を交換できます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**黒い画面を故障と思う。** 多くはディープスリープです。PWRを1秒押し続けます。",
          "**バックアップせず消去する。** Erase-and-installは水槽を消します。先にバックアップページを使います。",
          "**非対応ボードを使う。** インストーラーは掲載ボードのみ対応です。",
          "**強制再起動をしない。** PWRを10秒長押しし、その後1秒押します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プライバシーページは、水槽はボード上で動き、利用者や魚の情報を送らないとしています。** Wi-Fi名とパスワードはボードに残るとのことです。",
          "ウェブサイトは別で、ニュースレターがあり、[プライバシーページ](https://pocketank.com/privacy/)によればGoogle Analyticsは同意後に読み込みます。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは開発者の説明です。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**マイコン上の小型モデルの、読める完成例がほしい工作好き。**",
          "**蒸留のデータ作成、学習、4ビット書き出しを一度に学びたい人。**",
          "**対応ボードを購入してもよいバーチャルペット愛好者。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Open-LLM-VTuber](/ja/power-local-llm/open-llm-vtuber-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格／ライセンス": "無料（コードはMIT）",
            "主な違い": "パソコンのモデルで会話するキャラクター"
          },
          {
            "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "対応環境": "iOS, Android",
            "価格／ライセンス": "無料（MIT）",
            "主な違い": "スマホで小型モデルと対話するアプリ"
          }
        ],
        note: "どちらも直接の代替ではなく、小型モデルやローカルモデルの別の使い方です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "魚と会話できますか？",
            a: "できません。モデルはゲーム状態と目標を表す54トークンの固定語彙を使います。操作は画面のタッチです。"
          },
          {
            q: "自作した水槽を販売できますか？",
            a: "現行版は書面の許可が必要で、開発者が連絡先を示しています。"
          },
          {
            q: "手持ちのESP32ボードで動きますか？",
            a: "インストーラーは記載の機種のみ対応です。リポジトリには有志の移植が載っています。"
          },
          {
            q: "スマホアプリはありますか？",
            a: "公式サイトはアプリはないとしています。水槽は専用ボードで動きます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総合評価",
        content: "Pocket Tankは、課題を絞れば小さなモデルがどこまでできるかを楽しく示す例です。ペットや学習教材として欲しいなら対応ボードを買ってください。話せるアシスタントは期待せず、販売を考える場合は非商用ライセンスに注意してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — モデルの数値、ボード、ビルド、ライセンス。2026年12月25日確認",
          "[pocketank.com](https://pocketank.com) — トップ、導入、マニュアル、ヘルプ、更新の各ページ",
          "[Privacy](https://pocketank.com/privacy/) — 2026年12月6日更新",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — 2026年12月17日のリリース"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Open-LLM-VTuber Review](/ja/power-local-llm/open-llm-vtuber-review) — 会話できるローカルのキャラクター。",
          "[PocketPal AI Review](/ja/power-local-llm/pocketpal-ai-review) — スマホで動く小型モデル。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。"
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
    theme: "Mobile & Edge LLMs",
    title: "Pocket Tank评测：微型模型驱动的掌上鱼缸",
    seoTitle: "Pocket Tank评测：ESP32上的14M本地LLM",
    intro: "Pocket Tank 是运行在小型 ESP32-S3 触摸屏开发板上的虚拟鱼缸，由语言模型决定每条鱼做什么。本文针对 2026年12月17日的 0.4.5 alpha 版本，依据 [GitHub 仓库](https://github.com/mediacutlet/pocket-tank)和 [pocketank.com](https://pocketank.com) 写成，阅读日期为 2026年12月25日。",
    metaDescription: "Pocket Tank 评测：虚拟鱼缸，由运行在 ESP32-S3 开发板上的 1400 万参数 AI 模型决定每条鱼做什么，无需联网。",
    twitterDescription: "Pocket Tank 评测：虚拟鱼缸，由运行在 ESP32-S3 开发板上的 1400 万参数 AI 模型决定每条鱼做什么，无需联网。",
    audience: "想看语言模型在微控制器上运行的创客，以及喜欢虚拟宠物的人。",
    readTime: "阅读时间约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Pocket Tank 评测",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "ESP32 大模型",
      "esp32-s3 本地AI",
      "虚拟鱼缸 开发板",
      "微型语言模型 单片机",
      "pocket tank 许可证"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tank 是一个虚拟鱼缸，鱼由一个完全运行在 ESP32-S3 开发板上的 1400 万参数模型控制。** 模型为每条鱼从七个目标中选一个，这个过程无需联网。它不是聊天机器人。",
    quickAnswerTop: {
      zh: {
        question: "Pocket Tank 需要联网吗？",
        answer: "项目称不需要：模型和鱼缸都在开发板上运行。如果保存了 Wi-Fi，它会联网检查更新和获取时间。",
        bullets: [
          "需要受支持的 Waveshare ESP32-S3 触摸开发板之一。",
          "非商业使用免费；销售需书面许可。",
          "alpha 软件，当前版本 0.4.5。"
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
        label: "Pocket Tank是什么",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Pocket Tank",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "主要功能",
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
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "同类工具与替代方案",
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
        label: "资料来源",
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
            text: "Pocket Tank 是小屏幕上的宠物鱼缸，由板载语言模型选择鱼的下一步行为。"
          },
          {
            type: "plain-terms",
            text: "给小设备刷入固件，点击玻璃喂食，里面的微型 AI 决定每条鱼是进食、探索、玩耍还是休息。"
          }
        ],
        items: [
          "作者称大模型 gemma4:26b 为各种情境打标签，小模型学着模仿。",
          "作者报告与大模型的一致率为 72%，大模型自身一致率为 82%。",
          "最新版本：0.4.5（2026年12月17日），alpha 版。",
          "在电脑的 Chrome 或 Edge 中通过网页经 USB 安装。",
          "v0.3.9.2 及之前为 MIT，之后版本采用 PolyForm Noncommercial 1.0.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据仓库和项目网站；PromptQuorum 未对 Pocket Tank 做实机试用。速度和一致率为作者数据。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**硬件。** [安装页面](https://pocketank.com/install/)列出四款 Waveshare 开发板（1.8、1.75C、2.06 手表款、2.16 英寸），并称其他开发板暂不支持。",
          "**许可证。** 源代码公开，但[现行许可证](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE)只允许非商业使用，因此不是通常意义上的开源。",
          "**Wi-Fi。** 据[隐私页面](https://pocketank.com/privacy/)，联网的鱼缸会访问 GitHub、公共时间服务器和 pocketank.com，后者会收到经处理的板卡代码和板卡类型，用于核对抢先体验名单。",
          "**alpha 版。** 重置或擦除会清除存档；项目提供备份页面，请先备份。",
          "**购买链接。** 项目说明其 Waveshare 链接为联盟链接。"
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "Pocket Tank是什么",
        content: [
          "**每条鱼隔一段时间用一行文字描述自身状况，模型补全出目标和紧迫程度。** 独立的反射层再把它变成动作。",
          "模型之外是一个游戏：两条鱼苗、喂食、成长、繁殖、徽章、购买植物和小动物的商店，以及两个鱼缸之间的直接无线串门。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**软件免费，开发板需另购。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "网页安装器",
            "获取方式": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            "项目": "手册",
            "获取方式": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            "项目": "版本发布",
            "获取方式": "[GitHub Releases](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub 仓库](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            "项目": "电脑模拟器",
            "获取方式": "用 SDL3 从仓库编译"
          }
        ],
        note: "项目称网页安装无需焊接或编程。开发板价格见项目网站。成品鱼缸尚未发售，网站正在征集意向。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Pocket Tank",
        content: [
          "**步骤依照[安装页面](https://pocketank.com/install/)。**"
        ],
        numberedItems: [
          "在电脑上用 Chrome 或 Edge 打开安装页面。",
          "用支持数据传输的 USB-C 线连接受支持的开发板。",
          "选择开发板，点击 Install，再选择“USB JTAG/serial debug unit”（Linux 上为 ttyACM0）。",
          "如需检查更新和获取时间，可输入 Wi-Fi（可选）。",
          "屏幕仍然不亮时，用力按下 PWR 键。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**开发板。** 四款 Waveshare ESP32-S3 触摸板之一：1.8、1.75C、2.06 手表版或 2.16 英寸，配 8 MB PSRAM。",
          "**电脑。** 浏览器安装需要装有 Chrome 或 Edge 的电脑。",
          "**线缆。** 能传输数据的 USB-C 线。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**出自 README 和项目网站。**"
        ],
        items: [
          "**板载模型。** 1430 万参数，以 7.56 MB 的 4 位文件存储。",
          "**速度。** 作者称每次决策约 4 秒，画面同时超过每秒 20 帧。",
          "**训练流程。** 仓库包含用 Ollama 托管的教师模型生成数据、训练和导出的脚本；测量结果见 [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md)。",
          "**串门。** 两个鱼缸可通过无线交换鱼，无需 Wi-Fi 网络。",
          "**Wi-Fi 更新。** 项目称鱼和存档会保留。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**喂食。** 轻点水面。",
          "**清理与修剪。** 用海绵擦玻璃，用剪刀剪水草。",
          "**建立信任。** 把手指静止放在玻璃上。",
          "**串门。** 把两个鱼缸并排放置即可交换鱼。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**把黑屏当成故障。** 通常是深度睡眠；按住 PWR 1 秒。",
          "**不备份就清除。** Erase-and-install 会清空鱼缸；请先使用备份页面。",
          "**使用不支持的开发板。** 安装器只支持列出的型号。",
          "**不强制重启。** 按住 PWR 10 秒，再按 1 秒。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**隐私页面称鱼缸在开发板上运行，不发送任何关于你或鱼的信息。** Wi-Fi 名称和密码据称留在板上。",
          "网站另当别论：它提供邮件订阅，据[隐私页面](https://pocketank.com/privacy/)，Google Analytics 仅在同意后加载。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为作者声明。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**想要一个完整、易读的单片机小模型示例的创客。**",
          "**想在一处看到蒸馏的数据生成、训练和 4 位导出的学习者。**",
          "**愿意购买受支持开发板的虚拟宠物爱好者。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Open-LLM-VTuber](/zh/power-local-llm/open-llm-vtuber-review)",
            "平台": "Windows, Mac, Linux",
            "价格／许可证": "免费（代码 MIT）",
            "主要区别": "用电脑上的模型驱动的会说话角色"
          },
          {
            "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "平台": "iOS, Android",
            "价格／许可证": "免费（MIT）",
            "主要区别": "在手机上与小模型聊天的应用"
          }
        ],
        note: "两者都不是直接替代品，只是使用小模型或本地模型的其他方式。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能和鱼对话吗？",
            a: "不能。模型只用 54 个固定词元表示游戏状态和目标，交互靠触摸屏幕。"
          },
          {
            q: "能出售自己做的鱼缸吗？",
            a: "现行版本需书面许可，项目提供了联系邮箱。"
          },
          {
            q: "我现有的 ESP32 板能用吗？",
            a: "安装器只支持列出的开发板；仓库收录了社区移植版。"
          },
          {
            q: "有手机应用吗？",
            a: "官网称没有应用，鱼缸运行在自己的开发板上。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Pocket Tank 直观而有趣地展示了小模型在窄任务上能做到什么。如果想要这只电子宠物或学习示例，可以购买受支持的开发板；不要期待会聊天的助手，打算销售任何成品前请注意非商业许可。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — 模型数据、开发板、编译、许可证；2026年12月25日阅读",
          "[pocketank.com](https://pocketank.com) — 首页、安装、手册、帮助和更新页面",
          "[Privacy](https://pocketank.com/privacy/) — 2026年12月6日更新",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — 2026年12月17日发布"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Open-LLM-VTuber Review](/zh/power-local-llm/open-llm-vtuber-review) — 可以对话的本地角色。",
          "[PocketPal AI Review](/zh/power-local-llm/pocketpal-ai-review) — 手机上的小模型。",
          "[本地 LLM 软件目录](/zh/directory)——更多本地 AI 工具。"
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
    theme: "Mobile & Edge LLMs",
    title: "مراجعة Pocket Tank: نموذج صغير جداً يحرّك حوض سمك",
    seoTitle: "مراجعة Pocket Tank: نموذج محلي 14M على شريحة ESP32",
    intro: "Pocket Tank حوض سمك افتراضي على لوحة ESP32-S3 صغيرة بشاشة لمس، يقرر فيه نموذج لغوي ما تفعله كل سمكة. تتناول هذه المراجعة الإصدار 0.4.5 (ألفا) بتاريخ 17 ديسمبر 2026، وتستند إلى [مستودع GitHub](https://github.com/mediacutlet/pocket-tank) و[pocketank.com](https://pocketank.com)، وقد قُرئا في 25 ديسمبر 2026.",
    metaDescription: "مراجعة Pocket Tank: حوض سمك افتراضي يقرر فيه نموذج من 14 مليون معامل على لوحة ESP32-S3 ما تفعله كل سمكة، دون شبكة.",
    twitterDescription: "مراجعة Pocket Tank: حوض سمك افتراضي يقرر فيه نموذج من 14 مليون معامل على لوحة ESP32-S3 ما تفعله كل سمكة، دون شبكة.",
    audience: "هواة الإلكترونيات الراغبون في رؤية نموذج لغوي على متحكم دقيق، ومحبو الحيوانات الافتراضية.",
    readTime: "5 دقائق قراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Pocket Tank",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "نموذج لغوي على esp32",
      "ذكاء اصطناعي محلي esp32-s3",
      "حوض سمك افتراضي لوحة",
      "نموذج صغير متحكم دقيق",
      "رخصة pocket tank"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tank حوض سمك افتراضي يوجّه أسماكه نموذج من 14 مليون معامل يعمل بالكامل على لوحة ESP32-S3.** يختار النموذج لكل سمكة هدفًا من سبعة دون حاجة إلى شبكة. وهو ليس روبوت محادثة.",
    quickAnswerTop: {
      ar: {
        question: "هل يحتاج Pocket Tank إلى الإنترنت؟",
        answer: "لا بحسب المشروع: يعمل النموذج والحوض على اللوحة. وإذا حُفظت شبكة Wi-Fi فإنه يتصل للتحقق من التحديثات ومعرفة الوقت.",
        bullets: [
          "يتطلب إحدى لوحات Waveshare ESP32-S3 اللمسية المدعومة.",
          "مجاني للاستخدام غير التجاري، ويحتاج البيع إلى إذن مكتوب.",
          "برنامج في مرحلة ألفا: الإصدار الحالي 0.4.5."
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
        label: "ما هو Pocket Tank؟",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Pocket Tank",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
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
        label: "لمن يناسب",
        anchor: "who-should-use"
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
        label: "مقالات ذات صلة",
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
            text: "Pocket Tank حوض حيوان أليف على شاشة صغيرة يختار فيه نموذج على اللوحة سلوك الأسماك."
          },
          {
            type: "plain-terms",
            text: "تبرمج جهازاً صغيراً وتطعم الأسماك بلمس الزجاج، ويقرر ذكاء اصطناعي صغير هل تأكل السمكة أو تستكشف أو تلعب أو ترتاح."
          }
        ],
        items: [
          "بحسب المطور، وسم نموذج كبير هو gemma4:26b المواقف وتعلّم نموذج صغير تقليده.",
          "يفيد المطور بتوافق 72% مع النموذج الكبير الذي يتوافق مع نفسه بنسبة 82%.",
          "أحدث إصدار: 0.4.5 (17 ديسمبر 2026)، وهو ألفا.",
          "يجري التثبيت من صفحة ويب في Chrome أو Edge على حاسوب عبر USB.",
          "الشيفرة حتى v0.3.9.2 كانت برخصة MIT، وما بعدها برخصة PolyForm Noncommercial 1.0.0."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى المستودع وموقع المشروع؛ لم تختبر PromptQuorum حوض Pocket Tank عمليًا. أرقام السرعة والتوافق من المطور."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**العتاد.** تذكر [صفحة التثبيت](https://pocketank.com/install/) أربع لوحات Waveshare (1.8 و1.75C وساعة 2.06 و2.16 بوصة) وتقول إن غيرها لا يعمل بعد.",
          "**الرخصة.** الشيفرة منشورة، لكن [الرخصة الحالية](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) تسمح بالاستخدام غير التجاري فقط، فليست مفتوحة المصدر بالمعنى المعتاد.",
          "**Wi-Fi.** بحسب [صفحة الخصوصية](https://pocketank.com/privacy/) يتصل الحوض المرتبط بالشبكة بـ GitHub وخوادم وقت عامة وpocketank.com الذي يتلقى رمز لوحة مموهاً ونوعها للتحقق من قائمة الوصول المبكر.",
          "**ألفا.** إعادة الضبط أو المسح تمحو الحفظ، وهناك صفحة نسخ احتياطي؛ انسخ قبل ذلك.",
          "**روابط الشراء.** يقول المشروع إن روابط Waveshare فيه روابط تابعة بعمولة."
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "ما هو Pocket Tank؟",
        content: [
          "**تصف كل سمكة حالها بين حين وآخر في سطر نصي، فيكمله النموذج بهدف ودرجة إلحاح.** ثم تحوّله طبقة ردود أفعال منفصلة إلى حركة.",
          "حول النموذج لعبة: سمكتان صغيرتان وإطعام ونمو وتكاثر وأوسمة ومتجر للنباتات والكائنات وزيارات بين حوضين بالراديو المباشر."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**البرنامج مجاني، وتشتري اللوحة على حدة.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "مثبّت المتصفح",
            "طريقة الحصول": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            "الخيار": "الدليل",
            "طريقة الحصول": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            "الخيار": "الإصدارات",
            "طريقة الحصول": "[إصدارات GitHub](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[مستودع GitHub](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            "الخيار": "محاكي الحاسوب",
            "طريقة الحصول": "يُبنى من المستودع باستخدام SDL3"
          }
        ],
        note: "يقول المشروع إن التثبيت من المتصفح لا يحتاج لحاماً ولا برمجة. أسعار اللوحات في موقع المشروع. لا يُباع حوض جاهز بعد؛ والموقع يجمع الاهتمام."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Pocket Tank",
        content: [
          "**الخطوات تتبع [صفحة التثبيت](https://pocketank.com/install/).**"
        ],
        numberedItems: [
          "افتح صفحة التثبيت في Chrome أو Edge على حاسوب.",
          "صِل لوحة مدعومة بكابل USB-C ناقل للبيانات.",
          "اختر لوحتك وانقر Install ثم اختر \"USB JTAG/serial debug unit\" (ttyACM0 على Linux).",
          "أدخل شبكة Wi-Fi إن أردت فحص التحديثات والوقت؛ وهي اختيارية.",
          "إن بقيت الشاشة مظلمة فاضغط زر PWR بقوة."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**اللوحة.** إحدى أربع لوحات لمس Waveshare ESP32-S3: 1.8 أو 1.75C أو 2.06 (ساعة) أو 2.16 بوصة، مع 8 MB من PSRAM.",
          "**الحاسوب.** حاسوب فيه Chrome أو Edge للتثبيت من المتصفح.",
          "**الكابل.** كابل USB-C ينقل البيانات."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**من README وموقع المشروع.**"
        ],
        items: [
          "**نموذج على اللوحة.** 14.3 مليون معامل في ملف 4 بت بحجم 7.56 ميغابايت.",
          "**السرعة.** يفيد المطور بنحو 4 ثوانٍ لكل قرار مع أكثر من 20 إطاراً في الثانية.",
          "**خط التدريب.** في المستودع سكربتات لتوليد البيانات من نموذج معلم يقدّمه Ollama ثم التدريب والتصدير، والقياسات في [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md).",
          "**زيارات الأسماك.** يتبادل حوضان الأسماك بالراديو دون شبكة Wi-Fi.",
          "**التحديث عبر Wi-Fi.** يقول المشروع إن الأسماك وبيانات الحفظ تبقى."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**الإطعام.** انقر على الماء.",
          "**التنظيف والتقليم.** امسح الزجاج بالإسفنجة وقص العشب بالمقص.",
          "**كسب الثقة.** ثبّت إصبعك على الزجاج.",
          "**الزيارة.** ضع حوضين متجاورين لتبادل الأسماك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**اعتبار الشاشة السوداء عطلًا.** غالبًا هي السبات العميق؛ اضغط PWR لمدة ثانية.",
          "**المسح دون نسخة احتياطية.** خيار Erase-and-install يفرغ الحوض؛ استخدم صفحة النسخ أولًا.",
          "**استخدام لوحة غير مدعومة.** المثبّت يغطي اللوحات المذكورة فقط.",
          "**عدم فرض إعادة التشغيل.** اضغط PWR عشر ثوانٍ ثم ثانية واحدة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول صفحة الخصوصية إن الحوض يعمل على اللوحة ولا يرسل شيئاً عنك أو عن أسماكك.** ويُقال إن اسم شبكة Wi-Fi وكلمة مرورها يبقيان على اللوحة.",
          "أما الموقع فأمر آخر: فيه نشرة بريدية ويستأذن قبل تحميل Google Analytics وفق [صفحة الخصوصية](https://pocketank.com/privacy/)."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطور."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**هواة يريدون مثالاً كاملاً وواضحاً لنموذج صغير على متحكم دقيق.**",
          "**دارسو التقطير** الراغبون في رؤية توليد البيانات والتدريب والتصدير بأربع بتات في مكان واحد.",
          "**محبو الحيوانات الافتراضية** المستعدون لشراء لوحة مدعومة."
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
            "التطبيق": "[Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review)",
            "المنصات": "Windows, Mac, Linux",
            "السعر / الترخيص": "مجاني (الشيفرة MIT)",
            "الفرق الأساسي": "شخصية ناطقة بنموذج على حاسوبك"
          },
          {
            "التطبيق": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
            "المنصات": "iOS, Android",
            "السعر / الترخيص": "مجاني (MIT)",
            "الفرق الأساسي": "تطبيق محادثة لنماذج صغيرة على الهاتف"
          }
        ],
        note: "لا يحل أي منهما محله مباشرة؛ إنهما طريقتان أخريان لاستخدام النماذج الصغيرة أو المحلية."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكنني التحدث إلى الأسماك؟",
            a: "لا. يستخدم النموذج مفردات ثابتة من 54 رمزاً للحالات والأهداف، والتفاعل بلمس الشاشة."
          },
          {
            q: "هل يمكنني بيع حوض صنعته؟",
            a: "في الإصدارات الحالية بإذن مكتوب فقط، ويذكر المشروع بريداً لذلك."
          },
          {
            q: "هل تعمل لوحة ESP32 التي لدي؟",
            a: "يدعم المثبّت اللوحات المذكورة فقط، ويسرد المستودع نقلاً مجتمعياً لأجهزة أخرى."
          },
          {
            q: "هل يوجد تطبيق للهاتف؟",
            a: "يقول الموقع إنه لا يوجد تطبيق؛ يعمل الحوض على لوحته."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يقدم Pocket Tank عرضاً واضحاً وممتعاً لما يستطيعه نموذج صغير في مهمة ضيقة. اشترِ لوحة مدعومة إن أردت الحيوان الأليف أو المثال التعليمي، ولا تتوقع مساعداً ناطقاً، وانتبه للرخصة غير التجارية قبل التخطيط لبيع أي شيء."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — أرقام النموذج واللوحات والبناء والرخصة؛ قُرئ في 25 ديسمبر 2026",
          "[pocketank.com](https://pocketank.com) — صفحات الرئيسية والتثبيت والدليل والمساعدة والتحديثات",
          "[Privacy](https://pocketank.com/privacy/) — محدّثة في 6 ديسمبر 2026",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — إصدار 17 ديسمبر 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[Open-LLM-VTuber Review](/ar/power-local-llm/open-llm-vtuber-review) — شخصية محلية يمكن محادثتها.",
          "[PocketPal AI Review](/ar/power-local-llm/pocketpal-ai-review) — نماذج صغيرة على الهاتف.",
          "[دليل برامج LLM المحلية](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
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
    theme: "Mobile & Edge LLMs",
    title: "Pocket Tank 리뷰: 초소형 모델이 움직이는 손안의 어항",
    seoTitle: "Pocket Tank 리뷰: ESP32에서 도는 14M 로컬 LLM",
    intro: "Pocket Tank는 작은 ESP32-S3 터치 보드에서 도는 가상 어항으로, 언어 모델이 각 물고기의 행동을 정합니다. 이 리뷰는 2026년 12월 17일의 알파 버전 0.4.5를 다룹니다. [GitHub 저장소](https://github.com/mediacutlet/pocket-tank)와 [pocketank.com](https://pocketank.com)을 2026년 12월 25일에 읽고 작성했습니다.",
    metaDescription: "Pocket Tank 리뷰: ESP32-S3 보드의 1,400만 파라미터 AI 모델이 물고기의 행동을 정하는, 네트워크가 필요 없는 가상 어항입니다.",
    twitterDescription: "Pocket Tank 리뷰: ESP32-S3 보드의 1,400만 파라미터 AI 모델이 물고기의 행동을 정하는, 네트워크가 필요 없는 가상 어항입니다.",
    audience: "마이크로컨트롤러에서 도는 언어 모델이 궁금한 메이커와 가상 반려동물 애호가.",
    readTime: "읽는 시간 5분",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Pocket Tank 리뷰",
    targetKeywords: [
      "pocket tank",
      "pocket-tank esp32",
      "ESP32 LLM",
      "esp32-s3 로컬 AI",
      "가상 어항 보드",
      "초소형 언어 모델 마이크로컨트롤러",
      "pocket tank 라이선스"
    ],
    current_models_mentioned: [
      "gemma4:26b"
    ],
    current_hardware_mentioned: [
      "ESP32-S3"
    ],
    leadAnswerBlock: "**Pocket Tank는 ESP32-S3 보드에서 전부 실행되는 1,400만 파라미터 모델이 물고기를 움직이는 가상 어항입니다.** 모델은 물고기마다 일곱 목표 중 하나를 고르며 이 과정에 네트워크가 필요 없습니다. 챗봇은 아닙니다.",
    quickAnswerTop: {
      ko: {
        question: "Pocket Tank는 인터넷이 필요한가요?",
        answer: "프로젝트에 따르면 필요 없습니다. 모델과 어항이 보드에서 돕니다. Wi-Fi를 저장하면 업데이트 확인과 시간 확인을 위해 접속합니다.",
        bullets: [
          "지원되는 Waveshare ESP32-S3 터치 보드 중 하나가 필요합니다.",
          "비상업적 사용은 무료이며 판매에는 서면 허가가 필요합니다.",
          "알파 소프트웨어이며 현재 버전은 0.4.5입니다."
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
        label: "설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "Pocket Tank란?",
        anchor: "what-is-pocket-tank"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Pocket Tank 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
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
        label: "추천 대상",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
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
            text: "Pocket Tank는 보드의 언어 모델이 물고기의 다음 행동을 고르는 작은 화면의 반려 어항입니다."
          },
          {
            type: "plain-terms",
            text: "작은 기기에 설치하고 유리를 두드려 먹이를 주면, 안의 작은 AI가 먹기, 탐험, 놀기, 쉬기를 정합니다."
          }
        ],
        items: [
          "개발자에 따르면 큰 모델 gemma4:26b가 상황에 라벨을 붙였고 작은 모델이 따라 배웠습니다.",
          "개발자는 큰 모델과의 일치율 72%를 보고하며, 큰 모델 자체의 일치율은 82%라고 합니다.",
          "최신 릴리스: 0.4.5(2026년 12월 17일), 알파 버전.",
          "컴퓨터의 Chrome이나 Edge에서 웹페이지로 USB를 통해 설치합니다.",
          "v0.3.9.2까지는 MIT, 이후 버전은 PolyForm Noncommercial 1.0.0입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소와 프로젝트 사이트를 바탕으로 하며 PromptQuorum은 Pocket Tank를 직접 사용해 보지 않았습니다. 속도와 일치율은 개발자 수치입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전에 확인할 점",
        items: [
          "**하드웨어.** [설치 페이지](https://pocketank.com/install/)는 Waveshare 보드 네 종(1.8, 1.75C, 2.06 시계형, 2.16인치)을 안내하며 다른 보드는 아직 작동하지 않는다고 합니다.",
          "**라이선스.** 소스는 공개되어 있지만 [현재 라이선스](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE)는 비상업적 사용만 허용해 일반적인 의미의 오픈소스는 아닙니다.",
          "**Wi-Fi.** [개인정보 페이지](https://pocketank.com/privacy/)에 따르면 Wi-Fi를 쓰는 어항은 GitHub, 공개 시간 서버, pocketank.com에 접속하며, pocketank.com에는 선행 이용자 명단 확인을 위해 변환된 보드 코드와 보드 종류가 전달됩니다.",
          "**알파.** 초기화나 삭제를 하면 저장이 사라집니다. 백업 페이지가 있으니 먼저 백업하세요.",
          "**구매 링크.** 프로젝트는 Waveshare 링크가 제휴 링크라고 밝힙니다."
        ]
      },
      overview: {
        id: "what-is-pocket-tank",
        title: "Pocket Tank란?",
        content: [
          "**물고기는 가끔 자신의 상황을 한 줄로 적고, 모델이 목표와 긴급도를 완성합니다.** 별도의 반사 계층이 이를 움직임으로 바꿉니다.",
          "모델 주위에는 게임이 있습니다. 치어 두 마리, 먹이 주기, 성장, 번식, 배지, 식물과 생물 상점, 두 어항 사이의 직접 무선 방문입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**소프트웨어는 무료이고 보드는 따로 삽니다.**"
        ],
        columns: [
          "항목",
          "설치 방법"
        ],
        rows: [
          {
            "항목": "브라우저 설치",
            "설치 방법": "[pocketank.com/install](https://pocketank.com/install/)"
          },
          {
            "항목": "매뉴얼",
            "설치 방법": "[pocketank.com/manual](https://pocketank.com/manual/)"
          },
          {
            "항목": "릴리스",
            "설치 방법": "[GitHub Releases](https://github.com/mediacutlet/pocket-tank/releases)"
          },
          {
            "항목": "소스 코드",
            "설치 방법": "[GitHub 저장소](https://github.com/mediacutlet/pocket-tank)"
          },
          {
            "항목": "PC 시뮬레이터",
            "설치 방법": "SDL3로 저장소에서 빌드"
          }
        ],
        note: "프로젝트에 따르면 브라우저 설치에는 납땜이나 코딩이 필요 없습니다. 보드 가격은 프로젝트 사이트에 있습니다. 완제품은 아직 판매하지 않으며 사이트에서 수요를 모으고 있습니다."
      },
      setup: {
        id: "setup",
        title: "Pocket Tank 설치 방법",
        content: [
          "**단계는 [설치 페이지](https://pocketank.com/install/)를 따릅니다.**"
        ],
        numberedItems: [
          "컴퓨터의 Chrome이나 Edge에서 설치 페이지를 엽니다.",
          "지원 보드를 데이터 전송이 되는 USB-C 케이블로 연결합니다.",
          "보드를 고르고 Install을 누른 뒤 \"USB JTAG/serial debug unit\"(Linux에서는 ttyACM0)을 선택합니다.",
          "업데이트 확인과 시간이 필요하면 Wi-Fi를 입력합니다(선택).",
          "화면이 계속 어두우면 PWR 버튼을 힘 있게 누릅니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**보드.** Waveshare ESP32-S3 터치 보드 4종(1.8, 1.75C, 2.06 워치, 2.16인치, PSRAM 8MB) 중 하나.",
          "**컴퓨터.** 브라우저 설치에는 Chrome 또는 Edge가 필요합니다.",
          "**케이블.** 데이터 전송이 되는 USB-C."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**README와 프로젝트 사이트의 내용입니다.**"
        ],
        items: [
          "**보드 내 모델.** 1,430만 파라미터를 7.56MB의 4비트 파일로 저장합니다.",
          "**속도.** 개발자는 결정당 약 4초, 화면은 초당 20프레임 이상이라고 보고합니다.",
          "**학습 파이프라인.** Ollama로 띄운 교사 모델에서 데이터 생성, 학습, 내보내기 스크립트가 저장소에 있고 측정치는 [docs/stats.md](https://github.com/mediacutlet/pocket-tank/blob/main/docs/stats.md)에 있습니다.",
          "**물고기 방문.** Wi-Fi 없이 두 어항이 무선으로 물고기를 주고받습니다.",
          "**Wi-Fi 업데이트.** 프로젝트는 물고기와 저장이 유지된다고 합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**먹이 주기.** 물을 탭합니다.",
          "**청소와 손질.** 스펀지로 유리를 닦고 가위로 수초를 자릅니다.",
          "**신뢰 쌓기.** 손가락을 유리에 가만히 댑니다.",
          "**방문.** 어항 두 개를 나란히 두면 물고기를 교환합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**검은 화면을 고장으로 여기기.** 대개 깊은 절전 상태입니다. PWR을 1초 누릅니다.",
          "**백업 없이 지우기.** Erase-and-install은 어항을 비웁니다. 먼저 백업 페이지를 쓰십시오.",
          "**지원하지 않는 보드 사용.** 설치 도구는 목록의 보드만 지원합니다.",
          "**강제 재시작을 안 하기.** PWR을 10초 누른 뒤 1초 누릅니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개인정보 페이지는 어항이 보드에서 돌며 사용자나 물고기 정보를 보내지 않는다고 밝힙니다.** Wi-Fi 이름과 비밀번호는 보드에 남는다고 합니다.",
          "웹사이트는 별개입니다. 뉴스레터가 있으며 [개인정보 페이지](https://pocketank.com/privacy/)에 따르면 Google Analytics는 동의 후에 불러옵니다."
        ],
        callouts: [
          {
            type: "note",
            text: "개발자의 설명입니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**마이크로컨트롤러 소형 모델의 읽기 쉬운 완성 예제를 원하는 메이커.**",
          "**증류의 데이터 생성, 학습, 4비트 내보내기를 한곳에서 보려는 학습자.**",
          "**지원 보드를 살 의향이 있는 가상 반려동물 애호가.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Open-LLM-VTuber](/ko/power-local-llm/open-llm-vtuber-review)",
            "지원 환경": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료(코드 MIT)",
            "주요 차이": "컴퓨터의 모델로 말하는 캐릭터"
          },
          {
            "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "지원 환경": "iOS, Android",
            "가격 / 라이선스": "무료(MIT)",
            "주요 차이": "휴대전화에서 소형 모델과 대화하는 앱"
          }
        ],
        note: "어느 쪽도 직접적인 대체품은 아니며 소형 또는 로컬 모델의 다른 활용입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "물고기와 대화할 수 있나요?",
            a: "아니요. 모델은 게임 상태와 목표를 나타내는 54개 고정 토큰을 씁니다. 조작은 화면 터치입니다."
          },
          {
            q: "직접 만든 어항을 팔 수 있나요?",
            a: "현재 버전은 서면 허가가 있어야 하며 프로젝트가 이메일을 안내합니다."
          },
          {
            q: "가지고 있는 ESP32 보드에서 되나요?",
            a: "설치기는 안내된 보드만 지원합니다. 저장소에는 커뮤니티 이식판이 정리되어 있습니다."
          },
          {
            q: "휴대전화 앱이 있나요?",
            a: "사이트는 앱이 없다고 합니다. 어항은 자체 보드에서 동작합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Pocket Tank는 좁은 과제에서 작은 모델이 어디까지 해낼 수 있는지 분명하고 재미있게 보여 줍니다. 반려 어항이나 학습 예제를 원하면 지원 보드를 사세요. 말하는 비서를 기대하지 말고, 판매를 계획한다면 비상업 라이선스를 확인하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/mediacutlet/pocket-tank) — 모델 수치, 보드, 빌드, 라이선스. 2026년 12월 25일 확인",
          "[pocketank.com](https://pocketank.com) — 첫 화면, 설치, 매뉴얼, 도움말, 업데이트 페이지",
          "[Privacy](https://pocketank.com/privacy/) — 2026년 12월 6일 갱신",
          "[LICENSE](https://github.com/mediacutlet/pocket-tank/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[v0.4.5](https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5) — 2026년 12월 17일 릴리스"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Open-LLM-VTuber Review](/ko/power-local-llm/open-llm-vtuber-review) — 대화할 수 있는 로컬 캐릭터.",
          "[PocketPal AI Review](/ko/power-local-llm/pocketpal-ai-review) — 휴대전화의 소형 모델.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
