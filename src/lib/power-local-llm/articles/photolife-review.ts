// PhotoLife review — Lunarship Software (successor to Phototheca)
// Slug: photolife-review
// Sources (all read 2026-12-25, no hands-on testing): lunarship.com home, pricing, download, features, news, support,
// user guide (FAQ, face recognition, library and files, improve photos), privacy policy, EULA. Prices are USD on every language version.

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
    "title": "PhotoLife Review: Every Plan Caps How Many Photos",
    "seoTitle": "PhotoLife Review: Every Plan Caps How Many Photos",
    "intro": "PhotoLife is a Windows photo and video manager from Lunarship Software, the successor to Phototheca. Version 2026.1222.8.6160 was published on 24 December 2026. This review is based on the official website, user guide, news page, privacy policy and licence; PromptQuorum has not installed or tested the program.",
    "metaDescription": "PhotoLife review: a Windows photo manager with local face recognition. Plans cap the photo count and include 12 months of updates. Check before buying.",
    "twitterDescription": "PhotoLife review: local face recognition on Windows, photo limits per plan, update window, prices and what the sources leave open.",
    "audience": "Windows users with a large photo library who want local face recognition and are comparing one-time licences.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife review",
    "targetKeywords": [
      "photolife review",
      "photolife lunarship",
      "phototheca successor",
      "photo manager windows face recognition",
      "photolife price"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "originalSource": "https://lunarship.com/",
    "nugget": {
      "angle": "every plan caps the photo count",
      "fact": "The pricing page sells three one-time licences capped at 100,000, 200,000 and 300,000 photos, each with 12 months of free updates.",
      "sourceUrl": "https://lunarship.com/pricing/",
      "readDate": "2026-12-25"
    },
    "leadAnswerBlock": "**PhotoLife is paid Windows software that sorts photo libraries and finds faces on the PC itself, according to Lunarship.** **Check your photo count first: each plan on the pricing page has a ceiling.**",
    "quickAnswerTop": {
      "en": {
        "question": "Do my photos go to a cloud?",
        "answer": "Lunarship says face recognition runs on your computer’s processor and graphics chip and that no cloud is required.",
        "bullets": [
          "Photos already on a local disk stay where they are; the program records their location.",
          "Imports from cameras, phones and removable drives are copied into an import folder.",
          "Face search starts with the program and can be switched off in Settings."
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
        "label": "Before You Install PhotoLife",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is PhotoLife?",
        "anchor": "what-is-photolife"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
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
            "text": "PhotoLife is a desktop program for Windows that organizes photos and videos, recognizes faces and offers basic editing."
          },
          {
            "type": "plain-terms",
            "text": "You point it at your picture folders, name the faces it groups, and search by person, place or date."
          }
        ],
        "items": [
          "Current version: 2026.1222.8.6160, dated 24 December 2026 on the news page.",
          "Background: Lunarship ended active Phototheca development in August 2026 and moved on to PhotoLife.",
          "Buying: a one-time licence with 12 months of free updates, plus a 7-day trial for up to 5,000 photos.",
          "Platform: Windows only."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install PhotoLife",
        "content": "**Count your photos and PCs before you pick a licence.**",
        "items": [
          "Limits: the [pricing page](https://lunarship.com/pricing/) lists 100,000 photos for Pro, 200,000 for Premium and 300,000 for Ultimate.",
          "Updates: every plan includes 12 months of free updates; the page does not say what later updates cost.",
          "Conflicting wording: the [user guide FAQ](https://lunarship.com/manual/faq/) still mentions an unlimited licence without a photo limit, which the pricing page does not offer. Ask support before you rely on it.",
          "Not there yet: semantic photo search and pet recognition appear only on the [roadmap](https://lunarship.com/news/).",
          "Data: the [privacy policy](https://lunarship.com/privacy-policy/) mentions information from downloading, installing and using the software and aggregated activity data; it does not list what the program itself transmits."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested PhotoLife."
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "What Is PhotoLife?",
        "content": [
          "**PhotoLife is a closed-source library manager that Lunarship Software says is made in Ukraine.** Its news page introduces it as a rebuilt 64-bit application with facial recognition and smart albums.",
          "Phototheca keeps working for existing users, according to the same page, but is no longer developed."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The installer and the trial come from the maker’s own download page; we found no app-store listing.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Download",
            "Details": "[Windows installer (online or offline)](https://lunarship.com/download/)"
          },
          {
            "Item": "Trial",
            "Details": "7 days, up to 5,000 photos, no card or sign-up"
          },
          {
            "Item": "Pro",
            "Details": "$60, shown at $42 in a Black Friday sale; 1 PC"
          },
          {
            "Item": "Premium",
            "Details": "$75, shown at $52.50; 2 PCs"
          },
          {
            "Item": "Ultimate",
            "Details": "$99.95, shown at $69.97; 3 PCs"
          },
          {
            "Item": "Add-ons",
            "Details": "Extra PC $14.95; extra 100,000 photos $9.95"
          },
          {
            "Item": "Website",
            "Details": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[Privacy policy](https://lunarship.com/privacy-policy/)"
          },
          {
            "Item": "EULA",
            "Details": "[Licence terms](https://lunarship.com/eula/)"
          }
        ],
        "note": "Sale prices were still on the page on 25 December 2026 without an end date. The pricing page offers a 14-day money-back guarantee. Under the licence, commercial use requires registering every installed copy."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "items": [
          "**Face recognition.** Similar faces are grouped for naming; you can confirm suggestions, merge people and add missed faces. Names are also written into the photo files.",
          "**Browsing.** Calendar, events, a places map, albums, smart albums and live folders from drives or network shares.",
          "**Cleanup and protection.** Duplicate detection and password-protected safe boxes.",
          "**Editing.** Crop, light and colour adjustments, noise reduction, sharpening, 56 filters and text. By default the edit is saved as a new file next to the original.",
          "**Formats.** The features page lists 88 file formats, including HEIC, AVIF, JPEG XL and Apple ProRAW."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to Lunarship, the library and the face analysis stay on your PC.** Titles, captions and keywords are written into photo files where the format allows, so they travel with the files when you share them.",
          "The user guide warns against renaming or moving files inside the library folder with Windows Explorer, because PhotoLife then loses track of them."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum has not inspected the program’s network traffic."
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
          "Price / licence",
          "Why pick it"
        ],
        "rows": [
          {
            "App": "[Tonfotos](/power-local-llm/tonfotos-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / licence": "Freemium / closed source",
            "Why pick it": "Desktop app for Mac and Linux too"
          },
          {
            "App": "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Platforms": "Linux, macOS, Windows (server)",
            "Price / licence": "Freemium / AGPL-3.0",
            "Why pick it": "Self-hosted library in the browser"
          },
          {
            "App": "[Immich](/power-local-llm/immich-review)",
            "Platforms": "Server + iOS, Android",
            "Price / licence": "Free / AGPL-3.0",
            "Why pick it": "Self-hosted library with phone backup"
          }
        ],
        "note": "Details come from each app’s own review on this site; none was compared by test."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is PhotoLife the same as Phototheca?",
            "a": "It is the successor from the same company. Phototheca installations continue to run but get no further development."
          },
          {
            "q": "Does it run on a Mac or iPad?",
            "a": "No. The user guide says PhotoLife works only on Windows."
          },
          {
            "q": "Is it a subscription?",
            "a": "No. The pricing page sells a one-time lifetime licence; the 12-month figure applies to free updates."
          },
          {
            "q": "Which RAW support is stated?",
            "a": "The pricing page says editing covers RAW; the features page names Apple ProRAW. Check your camera’s files in the trial."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PhotoLife suits Windows users who want a desktop photo library with face recognition and a one-time payment. It does not suit Mac or Linux households or libraries above the plan limits. Recognition quality and speed were not tested."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official website](https://lunarship.com/)",
          "[Pricing](https://lunarship.com/pricing/)",
          "[News and release history](https://lunarship.com/news/)",
          "[User guide: face recognition](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[User guide: library and files](https://lunarship.com/manual/library-and-your-files/)",
          "[Privacy policy](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Tonfotos](/power-local-llm/tonfotos-review) — desktop photo manager with local face recognition.",
          "[PhotoPrism](/power-local-llm/photoprism-review) — self-hosted photo library with local tagging.",
          "[Immich](/power-local-llm/immich-review) — self-hosted photo and video backup.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "PhotoLife Review: Every Plan Caps How Many Photos",
      "description": "PhotoLife review: a Windows photo manager with local face recognition. Plans cap the photo count and include 12 months of updates. Check before buying.",
      "url": "https://www.promptquorum.com/power-local-llm/photolife-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "PhotoLife",
          "operatingSystem": "Windows 10, Windows 11",
          "softwareVersion": "2026.1222.8.6160",
          "url": "https://lunarship.com/"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/photolife-review"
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
          "name": "PhotoLife Review",
          "item": "https://www.promptquorum.com/power-local-llm/photolife-review"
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
    "title": "PhotoLife im Check: Jede Lizenz begrenzt die Fotozahl",
    "seoTitle": "PhotoLife Test-Check: Jede Lizenz begrenzt Fotos",
    "intro": "PhotoLife ist eine Foto- und Videoverwaltung für Windows von Lunarship Software und der Nachfolger von Phototheca. Version 2026.1222.8.6160 erschien am 24. Dezember 2026. Grundlage sind Website, Handbuch, Neuigkeiten, Datenschutzerklärung und Lizenz; PromptQuorum hat das Programm weder installiert noch getestet.",
    "metaDescription": "PhotoLife: Windows-Fotoverwaltung mit lokaler Gesichtserkennung. Die Lizenzen begrenzen die Fotozahl und enthalten 12 Monate Updates. Vor dem Kauf prüfen.",
    "twitterDescription": "PhotoLife im Check: lokale Gesichtserkennung unter Windows, Fotolimits je Lizenz, Updatezeitraum, Preise und offene Punkte.",
    "audience": "Windows-Nutzer mit großer Fotosammlung, die lokale Gesichtserkennung suchen und Einmallizenzen vergleichen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife test",
    "targetKeywords": [
      "photolife test",
      "photolife lunarship",
      "phototheca nachfolger",
      "fotoverwaltung windows gesichtserkennung",
      "photolife preis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**PhotoLife ist kostenpflichtige Windows-Software, die laut Lunarship Fotosammlungen ordnet und Gesichter direkt auf dem PC erkennt.** **Zählen Sie zuerst Ihre Fotos: Jede Lizenz auf der Preisseite hat eine Obergrenze.**",
    "quickAnswerTop": {
      "de": {
        "question": "Landen meine Fotos in einer Cloud?",
        "answer": "Laut Lunarship läuft die Gesichtserkennung auf Prozessor und Grafikchip Ihres Rechners; eine Cloud ist nicht nötig.",
        "bullets": [
          "Fotos auf lokalen Laufwerken bleiben an Ort und Stelle; das Programm merkt sich den Speicherort.",
          "Importe von Kamera, Handy und Wechseldatenträger werden in einen Importordner kopiert.",
          "Die Gesichtssuche startet mit dem Programm und lässt sich in den Einstellungen abschalten."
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
        "label": "Bevor Sie PhotoLife installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist PhotoLife?",
        "anchor": "what-is-photolife"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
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
            "text": "PhotoLife ist ein Windows-Programm, das Fotos und Videos ordnet, Gesichter erkennt und einfache Bearbeitung bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie verweisen auf Ihre Bildordner, benennen die gruppierten Gesichter und suchen nach Person, Ort oder Datum."
          }
        ],
        "items": [
          "Aktuelle Version: 2026.1222.8.6160, laut Neuigkeiten-Seite vom 24. Dezember 2026.",
          "Hintergrund: Lunarship hat die aktive Entwicklung von Phototheca im August 2026 beendet und auf PhotoLife umgestellt.",
          "Kauf: Einmallizenz mit 12 Monaten Gratis-Updates, dazu 7 Tage Test für bis zu 5.000 Fotos.",
          "Plattform: nur Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie PhotoLife installieren",
        "content": "**Zählen Sie Fotos und PCs, bevor Sie eine Lizenz wählen.**",
        "items": [
          "Grenzen: Die [Preisseite](https://lunarship.com/pricing/) nennt 100.000 Fotos für Pro, 200.000 für Premium und 300.000 für Ultimate.",
          "Updates: Jede Lizenz enthält 12 Monate Gratis-Updates; was spätere Updates kosten, steht dort nicht.",
          "Widerspruch: Die [FAQ im Handbuch](https://lunarship.com/manual/faq/) erwähnt noch eine unbegrenzte Lizenz ohne Fotolimit, die die Preisseite nicht anbietet. Fragen Sie vorher den Support.",
          "Noch nicht vorhanden: semantische Fotosuche und Tiererkennung stehen nur auf der [Roadmap](https://lunarship.com/news/).",
          "Daten: Die [Datenschutzerklärung](https://lunarship.com/privacy-policy/) nennt Angaben aus Download, Installation und Nutzung der Software sowie aggregierte Aktivitätsdaten; sie listet nicht auf, was das Programm selbst überträgt."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat PhotoLife weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "Was ist PhotoLife?",
        "content": [
          "**PhotoLife ist eine Bibliotheksverwaltung ohne offenen Quellcode, die laut Lunarship Software in der Ukraine entsteht.** Die Neuigkeiten-Seite stellt sie als neu aufgebaute 64-Bit-Anwendung mit Gesichtserkennung und intelligenten Alben vor.",
          "Laut derselben Seite läuft Phototheca für Bestandsnutzer weiter, wird aber nicht mehr entwickelt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installer und Testversion kommen von der Download-Seite des Herstellers; einen App-Store-Eintrag haben wir nicht gefunden.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Download",
            "Details": "[Windows-Installer (online oder offline)](https://lunarship.com/download/)"
          },
          {
            "Punkt": "Testversion",
            "Details": "7 Tage, bis 5.000 Fotos, ohne Karte oder Anmeldung"
          },
          {
            "Punkt": "Pro",
            "Details": "60 $, im Black-Friday-Angebot 42 $; 1 PC"
          },
          {
            "Punkt": "Premium",
            "Details": "75 $, im Angebot 52,50 $; 2 PCs"
          },
          {
            "Punkt": "Ultimate",
            "Details": "99,95 $, im Angebot 69,97 $; 3 PCs"
          },
          {
            "Punkt": "Zusätze",
            "Details": "Zusätzlicher PC 14,95 $; weitere 100.000 Fotos 9,95 $"
          },
          {
            "Punkt": "Website",
            "Details": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "Punkt": "Datenschutz",
            "Details": "[Datenschutzerklärung](https://lunarship.com/privacy-policy/)"
          },
          {
            "Punkt": "EULA",
            "Details": "[Lizenzbedingungen](https://lunarship.com/eula/)"
          }
        ],
        "note": "Die Aktionspreise standen am 25. Dezember 2026 noch ohne Enddatum auf der Seite. Preise in US-Dollar; die Preise in Deutschland können abweichen. Die Preisseite bietet 14 Tage Geld-zurück. Laut Lizenz muss bei gewerblicher Nutzung jede installierte Kopie registriert werden."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "items": [
          "**Gesichtserkennung.** Ähnliche Gesichter werden zum Benennen gruppiert; Vorschläge bestätigen, Personen zusammenführen, fehlende Gesichter ergänzen. Namen werden auch in die Fotodateien geschrieben.",
          "**Durchsuchen.** Kalender, Ereignisse, Ortskarte, Alben, intelligente Alben und Live-Ordner von Laufwerken oder Netzfreigaben.",
          "**Aufräumen und Schutz.** Duplikaterkennung und passwortgeschützte Tresore.",
          "**Bearbeitung.** Zuschneiden, Licht und Farbe, Rauschminderung, Schärfen, 56 Filter und Text. Standardmäßig wird das Ergebnis als neue Datei neben dem Original gespeichert.",
          "**Formate.** Die Funktionsseite nennt 88 Dateiformate, darunter HEIC, AVIF, JPEG XL und Apple ProRAW."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Lunarship bleiben Bibliothek und Gesichtsanalyse auf Ihrem PC.** Titel, Bildunterschriften und Stichwörter werden in Dateien geschrieben, sofern das Format es erlaubt, und wandern beim Teilen mit.",
          "Das Handbuch warnt davor, Dateien im Bibliotheksordner mit dem Windows-Explorer umzubenennen oder zu verschieben, weil PhotoLife sie dann nicht mehr findet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr des Programms nicht untersucht."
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
          "Dafür spricht"
        ],
        "rows": [
          {
            "App": "[Tonfotos](/de/power-local-llm/tonfotos-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Dafür spricht": "Desktop-App auch für Mac und Linux"
          },
          {
            "App": "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Plattformen": "Linux, macOS, Windows (server)",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Dafür spricht": "Selbst gehostete Bibliothek im Browser"
          },
          {
            "App": "[Immich](/de/power-local-llm/immich-review)",
            "Plattformen": "Server + iOS, Android",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Dafür spricht": "Selbst gehostet, mit Handy-Backup"
          }
        ],
        "note": "Die Angaben stammen aus den jeweiligen Beiträgen dieser Website; keine App wurde im Test verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist PhotoLife dasselbe wie Phototheca?",
            "a": "Es ist der Nachfolger desselben Unternehmens. Phototheca läuft weiter, wird aber nicht weiterentwickelt."
          },
          {
            "q": "Läuft es auf Mac oder iPad?",
            "a": "Nein. Laut Handbuch funktioniert PhotoLife nur unter Windows."
          },
          {
            "q": "Ist es ein Abo?",
            "a": "Nein. Die Preisseite verkauft eine lebenslange Einmallizenz; die 12 Monate betreffen die Gratis-Updates."
          },
          {
            "q": "Welche RAW-Unterstützung ist angegeben?",
            "a": "Laut Preisseite umfasst die Bearbeitung RAW; die Funktionsseite nennt Apple ProRAW. Prüfen Sie Ihre Kameradateien in der Testversion."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "PhotoLife passt zu Windows-Nutzern, die eine Fotobibliothek mit Gesichtserkennung am Desktop und eine Einmalzahlung wollen. Für Mac- oder Linux-Haushalte und Sammlungen über den Lizenzgrenzen ist es nicht geeignet. Erkennungsqualität und Tempo wurden nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Website](https://lunarship.com/)",
          "[Preise](https://lunarship.com/pricing/)",
          "[Neuigkeiten und Versionsverlauf](https://lunarship.com/news/)",
          "[Handbuch: Gesichtserkennung](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[Handbuch: Bibliothek und Dateien](https://lunarship.com/manual/library-and-your-files/)",
          "[Datenschutzerklärung](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Tonfotos](/de/power-local-llm/tonfotos-review) — Desktop-Fotoverwaltung mit lokaler Gesichtserkennung.",
          "[PhotoPrism](/de/power-local-llm/photoprism-review) — selbst gehostete Fotobibliothek mit lokaler Verschlagwortung.",
          "[Immich](/de/power-local-llm/immich-review) — selbst gehostetes Foto- und Video-Backup.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "PhotoLife, análisis: cada plan limita el número de fotos",
    "seoTitle": "PhotoLife: cada licencia limita cuántas fotos caben",
    "intro": "PhotoLife es un gestor de fotos y vídeos para Windows de Lunarship Software, sucesor de Phototheca. La versión 2026.1222.8.6160 se publicó el 24 de diciembre de 2026. Este análisis se basa en la web oficial, la guía de usuario, las novedades, la política de privacidad y la licencia; PromptQuorum no ha instalado ni probado el programa.",
    "metaDescription": "PhotoLife: gestor de fotos para Windows con reconocimiento facial local. Los planes limitan las fotos e incluyen 12 meses de actualizaciones. Revísalo.",
    "twitterDescription": "Análisis de PhotoLife: reconocimiento facial local en Windows, límite de fotos por plan, actualizaciones, precios y dudas abiertas.",
    "audience": "Usuarios de Windows con muchas fotos que quieren reconocimiento facial local y comparan licencias de pago único.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife análisis",
    "targetKeywords": [
      "photolife análisis",
      "photolife lunarship",
      "sucesor de phototheca",
      "gestor de fotos windows reconocimiento facial",
      "photolife precio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**PhotoLife es un programa de pago para Windows que, según Lunarship, ordena bibliotecas de fotos y detecta caras en el propio PC.** **Cuenta antes tus fotos: cada plan de la página de precios tiene un máximo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Van mis fotos a una nube?",
        "answer": "Lunarship afirma que el reconocimiento facial funciona en el procesador y la gráfica de tu equipo y que no hace falta nube.",
        "bullets": [
          "Las fotos de discos locales se quedan donde están; el programa anota su ubicación.",
          "Lo importado de cámaras, móviles y unidades extraíbles se copia a una carpeta de importación.",
          "La búsqueda de caras arranca con el programa y se puede desactivar en los ajustes."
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
        "label": "Antes de instalar PhotoLife",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es PhotoLife?",
        "anchor": "what-is-photolife"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describen las fuentes",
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
            "text": "PhotoLife es un programa de escritorio para Windows que organiza fotos y vídeos, reconoce caras y ofrece edición básica."
          },
          {
            "type": "plain-terms",
            "text": "Le indicas tus carpetas, pones nombre a las caras agrupadas y buscas por persona, lugar o fecha."
          }
        ],
        "items": [
          "Versión actual: 2026.1222.8.6160, con fecha 24 de diciembre de 2026 en la página de novedades.",
          "Contexto: Lunarship dejó de desarrollar Phototheca en agosto de 2026 y pasó a PhotoLife.",
          "Compra: licencia de pago único con 12 meses de actualizaciones gratis y prueba de 7 días con hasta 5.000 fotos.",
          "Plataforma: solo Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar PhotoLife",
        "content": "**Cuenta tus fotos y tus equipos antes de elegir licencia.**",
        "items": [
          "Límites: la [página de precios](https://lunarship.com/pricing/) indica 100.000 fotos en Pro, 200.000 en Premium y 300.000 en Ultimate.",
          "Actualizaciones: todos los planes incluyen 12 meses gratis; no se dice cuánto cuestan las posteriores.",
          "Contradicción: las [preguntas frecuentes de la guía](https://lunarship.com/manual/faq/) aún citan una licencia ilimitada sin tope de fotos que la página de precios no ofrece. Pregunta al soporte antes de contar con ella.",
          "Aún no disponible: la búsqueda semántica y el reconocimiento de mascotas solo figuran en la [hoja de ruta](https://lunarship.com/news/).",
          "Datos: la [política de privacidad](https://lunarship.com/privacy-policy/) menciona información de la descarga, instalación y uso del software y datos agregados de actividad; no detalla qué transmite el propio programa."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado PhotoLife."
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "¿Qué es PhotoLife?",
        "content": [
          "**PhotoLife es un gestor de biblioteca de código cerrado que, según Lunarship Software, se hace en Ucrania.** La página de novedades lo presenta como una aplicación de 64 bits rehecha, con reconocimiento facial y álbumes inteligentes.",
          "Según la misma página, Phototheca sigue funcionando para quienes ya lo tienen, pero no se desarrolla más."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**El instalador y la prueba se descargan de la web del fabricante; no hemos encontrado ficha en tiendas de apps.**"
        ],
        "columns": [
          "Concepto",
          "Detalles"
        ],
        "rows": [
          {
            "Concepto": "Descarga",
            "Detalles": "[Instalador para Windows (en línea o sin conexión)](https://lunarship.com/download/)"
          },
          {
            "Concepto": "Prueba",
            "Detalles": "7 días, hasta 5.000 fotos, sin tarjeta ni registro"
          },
          {
            "Concepto": "Pro",
            "Detalles": "60 $, a 42 $ en oferta de Black Friday; 1 PC"
          },
          {
            "Concepto": "Premium",
            "Detalles": "75 $, a 52,50 $ en oferta; 2 PC"
          },
          {
            "Concepto": "Ultimate",
            "Detalles": "99,95 $, a 69,97 $ en oferta; 3 PC"
          },
          {
            "Concepto": "Extras",
            "Detalles": "PC adicional 14,95 $; 100.000 fotos más 9,95 $"
          },
          {
            "Concepto": "Sitio web",
            "Detalles": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "Concepto": "Privacidad",
            "Detalles": "[Política de privacidad](https://lunarship.com/privacy-policy/)"
          },
          {
            "Concepto": "EULA",
            "Detalles": "[Condiciones de licencia](https://lunarship.com/eula/)"
          }
        ],
        "note": "El 25 de diciembre de 2026 la oferta seguía en la página sin fecha de fin. Los precios en tu país pueden variar según impuestos locales. La página de precios ofrece 14 días de reembolso. Según la licencia, el uso comercial exige registrar cada copia instalada."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "items": [
          "**Reconocimiento facial.** Agrupa caras parecidas para nombrarlas; puedes confirmar sugerencias, fusionar personas y añadir caras no detectadas. Los nombres se escriben también en los archivos.",
          "**Navegación.** Calendario, eventos, mapa de lugares, álbumes, álbumes inteligentes y carpetas en vivo de discos o redes.",
          "**Limpieza y protección.** Detección de duplicados y cajas fuertes con contraseña.",
          "**Edición.** Recorte, luz y color, reducción de ruido, enfoque, 56 filtros y texto. Por defecto se guarda como archivo nuevo junto al original.",
          "**Formatos.** La página de funciones enumera 88 formatos, entre ellos HEIC, AVIF, JPEG XL y Apple ProRAW."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según Lunarship, la biblioteca y el análisis de caras se quedan en tu PC.** Títulos, descripciones y palabras clave se escriben en los archivos cuando el formato lo permite, así que viajan con ellos al compartirlos.",
          "La guía advierte que no renombres ni muevas archivos de la carpeta de la biblioteca con el Explorador, porque PhotoLife deja de encontrarlos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante. PromptQuorum no ha inspeccionado el tráfico de red del programa."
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
          "Cuándo elegirla"
        ],
        "rows": [
          {
            "App": "[Tonfotos](/es/power-local-llm/tonfotos-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Freemium / código cerrado",
            "Cuándo elegirla": "Escritorio también en Mac y Linux"
          },
          {
            "App": "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Plataformas": "Linux, macOS, Windows (server)",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Cuándo elegirla": "Biblioteca autoalojada en el navegador"
          },
          {
            "App": "[Immich](/es/power-local-llm/immich-review)",
            "Plataformas": "Server + iOS, Android",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Cuándo elegirla": "Autoalojada con copia desde el móvil"
          }
        ],
        "note": "Los datos proceden del análisis de cada app en este sitio; no se compararon con pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿PhotoLife es lo mismo que Phototheca?",
            "a": "Es el sucesor de la misma empresa. Phototheca sigue funcionando, pero ya no evoluciona."
          },
          {
            "q": "¿Funciona en Mac o iPad?",
            "a": "No. La guía dice que PhotoLife solo funciona en Windows."
          },
          {
            "q": "¿Es una suscripción?",
            "a": "No. La página de precios vende una licencia vitalicia de pago único; los 12 meses se refieren a las actualizaciones gratis."
          },
          {
            "q": "¿Qué soporte RAW se indica?",
            "a": "La página de precios incluye RAW en la edición; la de funciones cita Apple ProRAW. Prueba los archivos de tu cámara."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "PhotoLife encaja con usuarios de Windows que quieren una fototeca de escritorio con reconocimiento facial y un solo pago. No sirve para hogares con Mac o Linux ni para bibliotecas por encima de los límites. No se probaron la calidad ni la velocidad del reconocimiento."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio oficial](https://lunarship.com/)",
          "[Precios](https://lunarship.com/pricing/)",
          "[Novedades e historial de versiones](https://lunarship.com/news/)",
          "[Guía: reconocimiento facial](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[Guía: biblioteca y archivos](https://lunarship.com/manual/library-and-your-files/)",
          "[Política de privacidad](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Tonfotos](/es/power-local-llm/tonfotos-review) — gestor de fotos de escritorio con reconocimiento facial local.",
          "[PhotoPrism](/es/power-local-llm/photoprism-review) — fototeca autoalojada con etiquetado local.",
          "[Immich](/es/power-local-llm/immich-review) — copia autoalojada de fotos y vídeos.",
          "[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "PhotoLife : chaque licence limite le nombre de photos",
    "seoTitle": "PhotoLife : chaque licence limite vos photos stockées",
    "intro": "PhotoLife est un gestionnaire de photos et de vidéos pour Windows, édité par Lunarship Software et successeur de Phototheca. La version 2026.1222.8.6160 date du 24 décembre 2026. Cet article s’appuie sur le site officiel, le guide, les actualités, la politique de confidentialité et la licence ; PromptQuorum n’a ni installé ni testé le logiciel.",
    "metaDescription": "PhotoLife : gestionnaire photo Windows avec reconnaissance faciale locale. Les licences limitent les photos et incluent 12 mois de mises à jour.",
    "twitterDescription": "PhotoLife : reconnaissance faciale locale sous Windows, limites par licence, mises à jour, tarifs et points non précisés.",
    "audience": "Utilisateurs de Windows avec beaucoup de photos, qui veulent une reconnaissance faciale locale et comparent les licences à achat unique.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife avis",
    "targetKeywords": [
      "photolife avis",
      "photolife lunarship",
      "successeur phototheca",
      "gestionnaire photo windows reconnaissance faciale",
      "photolife prix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**PhotoLife est un logiciel Windows payant qui, selon Lunarship, classe les photothèques et repère les visages sur le PC.** **Comptez d’abord vos photos : chaque offre de la page tarifs est plafonnée.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Mes photos partent-elles dans un cloud ?",
        "answer": "Lunarship indique que la reconnaissance faciale utilise le processeur et la carte graphique de votre ordinateur, sans cloud nécessaire.",
        "bullets": [
          "Les photos déjà sur un disque local restent en place ; le logiciel note leur emplacement.",
          "Les imports depuis appareil photo, téléphone ou support amovible sont copiés dans un dossier d’import.",
          "La recherche de visages démarre avec le logiciel et se désactive dans les réglages."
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
        "label": "Avant d’installer PhotoLife",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que PhotoLife ?",
        "anchor": "what-is-photolife"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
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
        "label": "Lectures associées",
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
            "text": "PhotoLife est un logiciel de bureau pour Windows qui classe photos et vidéos, reconnaît les visages et propose des retouches simples."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez vos dossiers, nommez les visages regroupés, puis cherchez par personne, lieu ou date."
          }
        ],
        "items": [
          "Version actuelle : 2026.1222.8.6160, datée du 24 décembre 2026 sur la page des actualités.",
          "Contexte : Lunarship a arrêté le développement de Phototheca en août 2026 au profit de PhotoLife.",
          "Achat : licence à vie avec 12 mois de mises à jour gratuites et essai de 7 jours jusqu’à 5 000 photos.",
          "Plateforme : Windows uniquement."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer PhotoLife",
        "content": "**Comptez vos photos et vos PC avant de choisir une licence.**",
        "items": [
          "Limites : la [page tarifs](https://lunarship.com/pricing/) indique 100 000 photos pour Pro, 200 000 pour Premium et 300 000 pour Ultimate.",
          "Mises à jour : chaque offre comprend 12 mois gratuits ; le prix des suivantes n’est pas indiqué.",
          "Contradiction : la [FAQ du guide](https://lunarship.com/manual/faq/) mentionne encore une licence illimitée sans plafond, que la page tarifs ne propose pas. Interrogez le support avant d’y compter.",
          "Pas encore disponible : la recherche sémantique et la reconnaissance des animaux ne figurent que sur la [feuille de route](https://lunarship.com/news/).",
          "Données : la [politique de confidentialité](https://lunarship.com/privacy-policy/) évoque des informations issues du téléchargement, de l’installation et de l’usage du logiciel ainsi que des données d’activité agrégées ; elle ne détaille pas ce que le programme transmet."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé PhotoLife."
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "Qu’est-ce que PhotoLife ?",
        "content": [
          "**PhotoLife est un gestionnaire de photothèque au code fermé que Lunarship Software dit concevoir en Ukraine.** La page des actualités le présente comme une application 64 bits reconstruite, avec reconnaissance faciale et albums intelligents.",
          "Selon la même page, Phototheca continue de fonctionner chez ses utilisateurs mais n’est plus développé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’installateur et l’essai viennent de la page de téléchargement de l’éditeur ; nous n’avons pas trouvé de fiche en boutique d’applications.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Téléchargement",
            "Détails": "[Installateur Windows (en ligne ou hors ligne)](https://lunarship.com/download/)"
          },
          {
            "Élément": "Essai",
            "Détails": "7 jours, jusqu’à 5 000 photos, sans carte ni compte"
          },
          {
            "Élément": "Pro",
            "Détails": "60 $, affiché à 42 $ pour le Black Friday ; 1 PC"
          },
          {
            "Élément": "Premium",
            "Détails": "75 $, affiché à 52,50 $ ; 2 PC"
          },
          {
            "Élément": "Ultimate",
            "Détails": "99,95 $, affiché à 69,97 $ ; 3 PC"
          },
          {
            "Élément": "Suppléments",
            "Détails": "PC supplémentaire 14,95 $ ; 100 000 photos de plus 9,95 $"
          },
          {
            "Élément": "Site web",
            "Détails": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[Politique de confidentialité](https://lunarship.com/privacy-policy/)"
          },
          {
            "Élément": "EULA",
            "Détails": "[Conditions de licence](https://lunarship.com/eula/)"
          }
        ],
        "note": "Le 25 décembre 2026, la promotion figurait encore sans date de fin. Prix en dollars US ; les prix en France peuvent varier. La page tarifs propose un remboursement sous 14 jours. La licence impose d’enregistrer chaque copie installée en usage commercial."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "items": [
          "**Reconnaissance faciale.** Les visages proches sont regroupés pour être nommés ; vous validez les suggestions, fusionnez des personnes et ajoutez les visages manqués. Les noms sont aussi écrits dans les fichiers.",
          "**Navigation.** Calendrier, événements, carte des lieux, albums, albums intelligents et dossiers suivis sur disques ou partages réseau.",
          "**Tri et protection.** Détection des doublons et coffres protégés par mot de passe.",
          "**Retouche.** Recadrage, lumière et couleur, réduction du bruit, netteté, 56 filtres et texte. Par défaut, le résultat est un nouveau fichier à côté de l’original.",
          "**Formats.** La page des fonctions cite 88 formats, dont HEIC, AVIF, JPEG XL et Apple ProRAW."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon Lunarship, la photothèque et l’analyse des visages restent sur votre PC.** Titres, légendes et mots-clés sont écrits dans les fichiers quand le format le permet et les suivent lors d’un partage.",
          "Le guide déconseille de renommer ou déplacer avec l’Explorateur les fichiers du dossier de la photothèque, car PhotoLife ne les retrouve plus."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic réseau du logiciel."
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
          "Pourquoi la choisir"
        ],
        "rows": [
          {
            "Application": "[Tonfotos](/fr/power-local-llm/tonfotos-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Freemium / code fermé",
            "Pourquoi la choisir": "Application de bureau aussi sur Mac et Linux"
          },
          {
            "Application": "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "Plateformes": "Linux, macOS, Windows (server)",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Pourquoi la choisir": "Photothèque auto-hébergée dans le navigateur"
          },
          {
            "Application": "[Immich](/fr/power-local-llm/immich-review)",
            "Plateformes": "Server + iOS, Android",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Pourquoi la choisir": "Auto-hébergée avec sauvegarde du mobile"
          }
        ],
        "note": "Ces informations viennent de l’article consacré à chaque application sur ce site ; aucune comparaison par test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "PhotoLife et Phototheca, est-ce pareil ?",
            "a": "C’est le successeur, du même éditeur. Phototheca fonctionne toujours mais n’évolue plus."
          },
          {
            "q": "Fonctionne-t-il sur Mac ou iPad ?",
            "a": "Non. Le guide précise que PhotoLife ne marche que sous Windows."
          },
          {
            "q": "Est-ce un abonnement ?",
            "a": "Non. La page tarifs vend une licence à vie en une fois ; les 12 mois concernent les mises à jour gratuites."
          },
          {
            "q": "Quelle prise en charge RAW est annoncée ?",
            "a": "La page tarifs inclut le RAW dans la retouche ; la page des fonctions cite Apple ProRAW. Testez les fichiers de votre appareil."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PhotoLife convient aux utilisateurs de Windows qui veulent une photothèque de bureau avec reconnaissance faciale et un paiement unique. Il ne convient pas aux foyers sous Mac ou Linux ni aux collections dépassant les plafonds. Qualité et vitesse de reconnaissance n’ont pas été testées."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://lunarship.com/)",
          "[Tarifs](https://lunarship.com/pricing/)",
          "[Actualités et historique des versions](https://lunarship.com/news/)",
          "[Guide : reconnaissance faciale](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[Guide : photothèque et fichiers](https://lunarship.com/manual/library-and-your-files/)",
          "[Politique de confidentialité](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Tonfotos](/fr/power-local-llm/tonfotos-review) — gestionnaire photo de bureau avec reconnaissance faciale locale.",
          "[PhotoPrism](/fr/power-local-llm/photoprism-review) — photothèque auto-hébergée avec étiquetage local.",
          "[Immich](/fr/power-local-llm/immich-review) — sauvegarde auto-hébergée de photos et vidéos.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "PhotoLife評価：全プランに写真枚数の上限あり",
    "seoTitle": "PhotoLife評価：全プランに写真枚数の上限あり",
    "intro": "PhotoLifeは、Lunarship SoftwareのWindows向け写真・動画管理ソフトで、Phototheca の後継です。バージョン2026.1222.8.6160は2026年12月24日に公開されました。公式サイト、ユーザーガイド、ニュース、プライバシーポリシー、ライセンスをもとにしています。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "PhotoLifeは顔認識を端末内で行うWindows用の写真管理ソフトです。各プランに写真枚数の上限があり、無料アップデートは12か月です。購入前に確認してください。",
    "twitterDescription": "PhotoLifeの評価：Windowsでの端末内顔認識、プラン別の上限、更新期間、価格と未記載の点。",
    "audience": "写真が多く、端末内の顔認識がほしくて、買い切りライセンスを比べているWindows利用者。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife 評価",
    "targetKeywords": [
      "photolife 評価",
      "photolife lunarship",
      "phototheca 後継",
      "写真管理ソフト windows 顔認識",
      "photolife 価格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**PhotoLifeは、写真を整理しPC上で顔を検出する（Lunarshipの説明）有料のWindowsソフトです。** **まず写真の枚数を数えてください。料金ページの各プランには上限があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "写真はクラウドに送られますか？",
        "answer": "Lunarshipは、顔認識はパソコンのCPUとGPUで動き、クラウドは不要と説明しています。",
        "bullets": [
          "ローカルディスク上の写真は移動せず、場所だけが記録されます。",
          "カメラやスマホ、外付けメディアからの取り込みは専用フォルダーにコピーされます。",
          "顔の検索は起動時に始まり、設定でオフにできます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "PhotoLifeをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "PhotoLifeとは",
        "anchor": "what-is-photolife"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源が説明している機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "PhotoLifeは写真と動画を整理し、顔を認識して簡単な編集もできるWindows用ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "写真フォルダーを指定し、まとめられた顔に名前を付けると、人物・場所・日付で探せます。"
          }
        ],
        "items": [
          "最新版：2026.1222.8.6160（ニュースページの日付は2026年12月24日）。",
          "経緯：Lunarshipは2026年8月にPhotothecaの開発を終了し、PhotoLifeに移行しました。",
          "購入：買い切りライセンス（無料アップデート12か月）。試用は7日間・5,000枚まで。",
          "対応OS：Windowsのみ。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PhotoLifeをインストールする前に",
        "content": "**ライセンスを選ぶ前に、写真の枚数と使うPCの台数を確認してください。**",
        "items": [
          "上限：[料金ページ](https://lunarship.com/pricing/)では、Proが10万枚、Premiumが20万枚、Ultimateが30万枚です。",
          "更新：全プランに12か月の無料アップデートが付きますが、その後の費用は記載がありません。",
          "表記の食い違い：[ユーザーガイドのFAQ](https://lunarship.com/manual/faq/)には枚数無制限のライセンスの記述が残っていますが、料金ページにはありません。当てにする前にサポートに確認してください。",
          "未実装：写真の意味検索とペット認識は[ロードマップ](https://lunarship.com/news/)に載っているだけです。",
          "データ：[プライバシーポリシー](https://lunarship.com/privacy-policy/)はソフトのダウンロード・導入・利用に関する情報と集計データに触れていますが、ソフト自体が何を送信するかは列挙していません。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはPhotoLifeをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "PhotoLifeとは",
        "content": [
          "**PhotoLifeはソース非公開の写真管理ソフトで、Lunarship Softwareはウクライナ製と説明しています。** ニュースページでは、顔認識とスマートアルバムを備えた作り直しの64ビット版として紹介されています。",
          "同じページによると、Photothecaは既存利用者の環境で動き続けますが、開発は終了しました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**インストーラーと試用版はメーカーのダウンロードページから入手します。アプリストアの掲載は確認できませんでした。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "内容": "[Windows用インストーラー（オンライン版・オフライン版）](https://lunarship.com/download/)"
          },
          {
            "項目": "試用",
            "内容": "7日間、5,000枚まで、カード・登録不要"
          },
          {
            "項目": "Pro",
            "内容": "$60（ブラックフライデー価格$42）、PC1台"
          },
          {
            "項目": "Premium",
            "内容": "$75（同$52.50）、PC2台"
          },
          {
            "項目": "Ultimate",
            "内容": "$99.95（同$69.97）、PC3台"
          },
          {
            "項目": "追加購入",
            "内容": "追加PC $14.95、追加10万枚 $9.95"
          },
          {
            "項目": "公式サイト",
            "内容": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[プライバシーポリシー](https://lunarship.com/privacy-policy/)"
          },
          {
            "項目": "EULA",
            "内容": "[ライセンス条項](https://lunarship.com/eula/)"
          }
        ],
        "note": "2026年12月25日時点でセール価格は終了日の記載なく掲載されていました。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。料金ページは14日間の返金保証を掲げています。ライセンス上、商用利用ではインストールした全コピーの登録が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が説明している機能",
        "items": [
          "**顔認識。** 似た顔をまとめて名前を付けられ、候補の確認、人物の統合、見落とした顔の追加もできます。名前は写真ファイルにも書き込まれます。",
          "**閲覧。** カレンダー、イベント、撮影地の地図、アルバム、スマートアルバム、ドライブや共有フォルダーの監視アルバム。",
          "**整理と保護。** 重複検出と、パスワードで保護する保管庫。",
          "**編集。** 切り抜き、明るさと色、ノイズ低減、シャープ、56種のフィルター、文字入れ。標準では元の写真の隣に新しいファイルとして保存します。",
          "**対応形式。** 機能ページはHEIC、AVIF、JPEG XL、Apple ProRAWを含む88形式を挙げています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Lunarshipによると、ライブラリと顔の解析はPC内にとどまります。** タイトル、説明、キーワードは対応形式ならファイルに書き込まれ、共有時も一緒に渡ります。",
          "ユーザーガイドは、ライブラリ内のファイルをエクスプローラーで改名・移動するとPhotoLifeが追跡できなくなると注意しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはメーカーの説明です。PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "選ぶ理由"
        ],
        "rows": [
          {
            "アプリ": "[Tonfotos](/ja/power-local-llm/tonfotos-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格・ライセンス": "フリーミアム / 非公開",
            "選ぶ理由": "MacとLinuxでも使えるデスクトップ版"
          },
          {
            "アプリ": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "対応OS": "Linux, macOS, Windows (server)",
            "価格・ライセンス": "フリーミアム / AGPL-3.0",
            "選ぶ理由": "ブラウザーで使う自前サーバー型"
          },
          {
            "アプリ": "[Immich](/ja/power-local-llm/immich-review)",
            "対応OS": "Server + iOS, Android",
            "価格・ライセンス": "無料 / AGPL-3.0",
            "選ぶ理由": "スマホからのバックアップ付き自前サーバー"
          }
        ],
        "note": "内容は当サイトの各アプリ記事によるもので、実機で比較したものではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Photothecaと同じものですか？",
            "a": "同じ会社の後継製品です。Photothecaは動き続けますが、開発は行われません。"
          },
          {
            "q": "MacやiPadで使えますか？",
            "a": "使えません。ユーザーガイドはWindows専用と説明しています。"
          },
          {
            "q": "定額制ですか？",
            "a": "いいえ。料金ページは永続の買い切りライセンスを販売しており、12か月は無料アップデートの期間です。"
          },
          {
            "q": "RAW対応はどう書かれていますか？",
            "a": "料金ページは編集対象にRAWを含め、機能ページはApple ProRAWを挙げています。手持ちのカメラの画像は試用版で確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "PhotoLifeは、顔認識付きの写真ライブラリをWindowsで使いたく、買い切りを望む人に向きます。MacやLinux中心の環境や、上限を超える枚数には向きません。認識精度と速度は検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式サイト](https://lunarship.com/)",
          "[料金](https://lunarship.com/pricing/)",
          "[ニュースと更新履歴](https://lunarship.com/news/)",
          "[ガイド：顔認識](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[ガイド：ライブラリとファイル](https://lunarship.com/manual/library-and-your-files/)",
          "[プライバシーポリシー](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Tonfotos](/ja/power-local-llm/tonfotos-review) — 端末内の顔認識を備えたデスクトップ写真管理。",
          "[PhotoPrism](/ja/power-local-llm/photoprism-review) — ローカルでタグ付けする自前サーバー型ライブラリ。",
          "[Immich](/ja/power-local-llm/immich-review) — 写真と動画の自前バックアップ。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "PhotoLife: cada licença limita a quantidade de fotos",
    "seoTitle": "PhotoLife: cada licença limita quantas fotos cabem",
    "intro": "O PhotoLife é um gerenciador de fotos e vídeos para Windows da Lunarship Software, sucessor do Phototheca. A versão 2026.1222.8.6160 saiu em 24 de dezembro de 2026. Esta análise usa o site oficial, o guia, as novidades, a política de privacidade e a licença; a PromptQuorum não instalou nem testou o programa.",
    "metaDescription": "PhotoLife: gerenciador de fotos para Windows com reconhecimento facial local. As licenças limitam as fotos e incluem 12 meses de atualizações.",
    "twitterDescription": "Análise do PhotoLife: reconhecimento facial local no Windows, limite de fotos por plano, atualizações, preços e pontos em aberto.",
    "audience": "Usuários de Windows com muitas fotos que querem reconhecimento facial local e comparam licenças de pagamento único.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife análise",
    "targetKeywords": [
      "photolife análise",
      "photolife lunarship",
      "sucessor do phototheca",
      "gerenciador de fotos windows reconhecimento facial",
      "photolife preço"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**O PhotoLife é um programa pago para Windows que, segundo a Lunarship, organiza acervos de fotos e detecta rostos no próprio PC.** **Conte suas fotos antes: cada plano da página de preços tem um teto.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Minhas fotos vão para a nuvem?",
        "answer": "A Lunarship afirma que o reconhecimento facial roda no processador e na placa de vídeo do computador, sem necessidade de nuvem.",
        "bullets": [
          "Fotos em discos locais ficam onde estão; o programa registra a localização.",
          "O que vem de câmeras, celulares e unidades removíveis é copiado para uma pasta de importação.",
          "A busca de rostos começa com o programa e pode ser desligada nas configurações."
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
        "label": "Antes de instalar o PhotoLife",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o PhotoLife?",
        "anchor": "what-is-photolife"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelas fontes",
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
        "label": "Veredicto",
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
            "text": "O PhotoLife é um programa de desktop para Windows que organiza fotos e vídeos, reconhece rostos e faz edições básicas."
          },
          {
            "type": "plain-terms",
            "text": "Você indica as pastas, dá nome aos rostos agrupados e busca por pessoa, lugar ou data."
          }
        ],
        "items": [
          "Versão atual: 2026.1222.8.6160, datada de 24 de dezembro de 2026 na página de novidades.",
          "Contexto: a Lunarship encerrou o desenvolvimento do Phototheca em agosto de 2026 e passou ao PhotoLife.",
          "Compra: licença de pagamento único com 12 meses de atualizações grátis e teste de 7 dias com até 5.000 fotos.",
          "Plataforma: apenas Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o PhotoLife",
        "content": "**Conte as fotos e os computadores antes de escolher a licença.**",
        "items": [
          "Limites: a [página de preços](https://lunarship.com/pricing/) indica 100.000 fotos no Pro, 200.000 no Premium e 300.000 no Ultimate.",
          "Atualizações: todos os planos incluem 12 meses grátis; não se informa o custo das seguintes.",
          "Contradição: o [FAQ do guia](https://lunarship.com/manual/faq/) ainda cita uma licença ilimitada, sem teto de fotos, que a página de preços não oferece. Confirme com o suporte.",
          "Ainda não existe: busca semântica e reconhecimento de animais aparecem só no [roteiro](https://lunarship.com/news/).",
          "Dados: a [política de privacidade](https://lunarship.com/privacy-policy/) cita informações de download, instalação e uso do software e dados agregados de atividade; não lista o que o programa em si transmite."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o PhotoLife."
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "O que é o PhotoLife?",
        "content": [
          "**O PhotoLife é um gerenciador de acervo de código fechado que a Lunarship Software diz produzir na Ucrânia.** A página de novidades o apresenta como um aplicativo de 64 bits refeito, com reconhecimento facial e álbuns inteligentes.",
          "Segundo a mesma página, o Phototheca continua funcionando para quem já usa, mas não é mais desenvolvido."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O instalador e o teste vêm da página de download do fabricante; não encontramos listagem em loja de aplicativos.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Download",
            "Detalhes": "[Instalador para Windows (online ou offline)](https://lunarship.com/download/)"
          },
          {
            "Item": "Teste",
            "Detalhes": "7 dias, até 5.000 fotos, sem cartão nem cadastro"
          },
          {
            "Item": "Pro",
            "Detalhes": "US$ 60, por US$ 42 na oferta de Black Friday; 1 PC"
          },
          {
            "Item": "Premium",
            "Detalhes": "US$ 75, por US$ 52,50; 2 PCs"
          },
          {
            "Item": "Ultimate",
            "Detalhes": "US$ 99,95, por US$ 69,97; 3 PCs"
          },
          {
            "Item": "Extras",
            "Detalhes": "PC extra US$ 14,95; mais 100.000 fotos US$ 9,95"
          },
          {
            "Item": "Site",
            "Detalhes": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[Política de privacidade](https://lunarship.com/privacy-policy/)"
          },
          {
            "Item": "EULA",
            "Detalhes": "[Termos de licença](https://lunarship.com/eula/)"
          }
        ],
        "note": "Em 25 de dezembro de 2026 a promoção seguia na página sem data final. Os preços no Brasil podem variar bastante devido a impostos de importação. A página de preços oferece reembolso em 14 dias. Pela licença, o uso comercial exige registrar cada cópia instalada."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "items": [
          "**Reconhecimento facial.** Rostos parecidos são agrupados para nomear; dá para confirmar sugestões, unir pessoas e incluir rostos não detectados. Os nomes também são gravados nos arquivos.",
          "**Navegação.** Calendário, eventos, mapa de lugares, álbuns, álbuns inteligentes e pastas acompanhadas em discos ou rede.",
          "**Organização e proteção.** Detecção de duplicatas e cofres com senha.",
          "**Edição.** Corte, luz e cor, redução de ruído, nitidez, 56 filtros e texto. Por padrão, o resultado é salvo como novo arquivo ao lado do original.",
          "**Formatos.** A página de recursos lista 88 formatos, incluindo HEIC, AVIF, JPEG XL e Apple ProRAW."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a Lunarship, o acervo e a análise de rostos ficam no seu PC.** Títulos, legendas e palavras-chave são gravados nos arquivos quando o formato permite e seguem com eles no compartilhamento.",
          "O guia alerta para não renomear nem mover pelo Explorador os arquivos da pasta do acervo, pois o PhotoLife deixa de localizá-los."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante. A PromptQuorum não inspecionou o tráfego de rede do programa."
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
          "Quando escolher"
        ],
        "rows": [
          {
            "App": "[Tonfotos](/pt/power-local-llm/tonfotos-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Freemium / código fechado",
            "Quando escolher": "Desktop também em Mac e Linux"
          },
          {
            "App": "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Plataformas": "Linux, macOS, Windows (server)",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Quando escolher": "Acervo auto-hospedado no navegador"
          },
          {
            "App": "[Immich](/pt/power-local-llm/immich-review)",
            "Plataformas": "Server + iOS, Android",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Quando escolher": "Auto-hospedado com backup do celular"
          }
        ],
        "note": "As informações vêm da análise de cada app neste site; nenhum foi comparado por teste."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "PhotoLife e Phototheca são o mesmo programa?",
            "a": "É o sucessor, da mesma empresa. O Phototheca continua rodando, mas não evolui."
          },
          {
            "q": "Funciona em Mac ou iPad?",
            "a": "Não. O guia diz que o PhotoLife funciona apenas no Windows."
          },
          {
            "q": "É assinatura?",
            "a": "Não. A página de preços vende licença vitalícia em pagamento único; os 12 meses são das atualizações grátis."
          },
          {
            "q": "Que suporte a RAW é informado?",
            "a": "A página de preços inclui RAW na edição; a de recursos cita Apple ProRAW. Teste os arquivos da sua câmera."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O PhotoLife atende usuários de Windows que querem um acervo no desktop com reconhecimento facial e pagamento único. Não serve para casas com Mac ou Linux nem para acervos acima dos limites. Qualidade e velocidade do reconhecimento não foram testadas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://lunarship.com/)",
          "[Preços](https://lunarship.com/pricing/)",
          "[Novidades e histórico de versões](https://lunarship.com/news/)",
          "[Guia: reconhecimento facial](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[Guia: acervo e arquivos](https://lunarship.com/manual/library-and-your-files/)",
          "[Política de privacidade](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Tonfotos](/pt/power-local-llm/tonfotos-review) — gerenciador de fotos de desktop com reconhecimento facial local.",
          "[PhotoPrism](/pt/power-local-llm/photoprism-review) — acervo auto-hospedado com marcação local.",
          "[Immich](/pt/power-local-llm/immich-review) — backup auto-hospedado de fotos e vídeos.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة PhotoLife: كل رخصة تحدّ عدد الصور",
    "seoTitle": "مراجعة PhotoLife: كل رخصة تضع حدًا أقصى لعدد الصور",
    "intro": "PhotoLife برنامج لإدارة الصور ومقاطع الفيديو على Windows من Lunarship Software، وهو خليفة Phototheca. صدر الإصدار 2026.1222.8.6160 في 24 ديسمبر 2026. تستند هذه المراجعة إلى الموقع الرسمي ودليل المستخدم والأخبار وسياسة الخصوصية والرخصة؛ ولم تقم PromptQuorum بتثبيت البرنامج أو اختباره.",
    "metaDescription": "PhotoLife مدير صور لنظام Windows يتعرف على الوجوه محليًا. لكل رخصة حد لعدد الصور وتحديثات مجانية لمدة 12 شهرًا. تحقق قبل الشراء.",
    "twitterDescription": "مراجعة PhotoLife: تعرّف محلي على الوجوه في Windows، وحدود كل رخصة، ومدة التحديثات، والأسعار، وما لم تذكره المصادر.",
    "audience": "مستخدمو Windows أصحاب المكتبات الكبيرة الذين يريدون تعرّفًا محليًا على الوجوه ويقارنون رخص الدفعة الواحدة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة photolife",
    "targetKeywords": [
      "مراجعة photolife",
      "photolife lunarship",
      "خليفة phototheca",
      "برنامج إدارة صور windows التعرف على الوجوه",
      "سعر photolife"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**PhotoLife برنامج مدفوع لنظام Windows يقول صانعه Lunarship إنه يرتّب مكتبات الصور ويكتشف الوجوه على الحاسوب نفسه.** **أحصِ صورك أولًا: لكل خطة في صفحة الأسعار سقف.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تُرفع صوري إلى السحابة؟",
        "answer": "تقول Lunarship إن التعرف على الوجوه يعمل على المعالج ومعالج الرسوميات في جهازك ولا يحتاج إلى سحابة.",
        "bullets": [
          "تبقى الصور الموجودة على قرص محلي في مكانها ويسجل البرنامج موقعها.",
          "ما يُستورد من الكاميرات والهواتف والأقراص القابلة للإزالة يُنسخ إلى مجلد استيراد.",
          "يبدأ البحث عن الوجوه مع تشغيل البرنامج ويمكن إيقافه من الإعدادات."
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
        "label": "قبل تثبيت PhotoLife",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو PhotoLife؟",
        "anchor": "what-is-photolife"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي تصفها المصادر",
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
            "text": "PhotoLife برنامج مكتبي لنظام Windows ينظم الصور والفيديو ويتعرف على الوجوه ويوفر تحريرًا أساسيًا."
          },
          {
            "type": "plain-terms",
            "text": "تدلّه على مجلدات صورك، وتسمّي الوجوه المجمّعة، ثم تبحث بالشخص أو المكان أو التاريخ."
          }
        ],
        "items": [
          "الإصدار الحالي: 2026.1222.8.6160 بتاريخ 24 ديسمبر 2026 في صفحة الأخبار.",
          "الخلفية: أنهت Lunarship تطوير Phototheca في أغسطس 2026 وانتقلت إلى PhotoLife.",
          "الشراء: رخصة بدفعة واحدة مع تحديثات مجانية لمدة 12 شهرًا، وتجربة 7 أيام حتى 5,000 صورة.",
          "المنصة: Windows فقط."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت PhotoLife",
        "content": "**أحصِ صورك وحواسيبك قبل اختيار الرخصة.**",
        "items": [
          "الحدود: تذكر [صفحة الأسعار](https://lunarship.com/pricing/) 100,000 صورة لخطة Pro و200,000 لخطة Premium و300,000 لخطة Ultimate.",
          "التحديثات: تشمل كل خطة 12 شهرًا مجانًا، ولا تذكر تكلفة ما بعدها.",
          "تعارض في الصياغة: ما زالت [الأسئلة الشائعة في الدليل](https://lunarship.com/manual/faq/) تذكر رخصة غير محدودة بلا سقف للصور لا تعرضها صفحة الأسعار. اسأل الدعم قبل الاعتماد عليها.",
          "غير متوفر بعد: البحث الدلالي والتعرف على الحيوانات الأليفة واردان في [خارطة الطريق](https://lunarship.com/news/) فقط.",
          "البيانات: تذكر [سياسة الخصوصية](https://lunarship.com/privacy-policy/) معلومات من تنزيل البرنامج وتثبيته واستخدامه وبيانات نشاط مجمّعة، ولا تسرد ما يرسله البرنامج نفسه."
        ],
        "note": "اطّلعنا على المصادر في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت PhotoLife أو اختباره."
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "ما هو PhotoLife؟",
        "content": [
          "**PhotoLife مدير مكتبة صور مغلق المصدر تقول Lunarship Software إنه يُصنع في أوكرانيا.** وتقدمه صفحة الأخبار على أنه تطبيق 64 بت أعيد بناؤه مع تعرّف على الوجوه وألبومات ذكية.",
          "وتقول الصفحة نفسها إن Phototheca يستمر في العمل لدى مستخدميه لكنه لم يعد يُطوَّر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**المثبّت والنسخة التجريبية من صفحة التنزيل لدى الصانع؛ ولم نجد له صفحة في متاجر التطبيقات.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التنزيل",
            "التفاصيل": "[مثبّت Windows (عبر الإنترنت أو دونه)](https://lunarship.com/download/)"
          },
          {
            "البند": "التجربة",
            "التفاصيل": "7 أيام، حتى 5,000 صورة، دون بطاقة أو تسجيل"
          },
          {
            "البند": "Pro",
            "التفاصيل": "60 دولارًا، ومعروضة بـ42 دولارًا في تخفيض Black Friday؛ حاسوب واحد"
          },
          {
            "البند": "Premium",
            "التفاصيل": "75 دولارًا، معروضة بـ52.50 دولارًا؛ حاسوبان"
          },
          {
            "البند": "Ultimate",
            "التفاصيل": "99.95 دولارًا، معروضة بـ69.97 دولارًا؛ 3 حواسيب"
          },
          {
            "البند": "الإضافات",
            "التفاصيل": "حاسوب إضافي 14.95 دولارًا؛ 100,000 صورة إضافية 9.95 دولارات"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[سياسة الخصوصية](https://lunarship.com/privacy-policy/)"
          },
          {
            "البند": "EULA",
            "التفاصيل": "[شروط الرخصة](https://lunarship.com/eula/)"
          }
        ],
        "note": "كانت أسعار التخفيض معروضة يوم 25 ديسمبر 2026 دون تاريخ انتهاء. تعرض صفحة الأسعار ضمان استرداد خلال 14 يومًا. وتشترط الرخصة تسجيل كل نسخة مثبتة في الاستخدام التجاري."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تصفها المصادر",
        "items": [
          "**التعرف على الوجوه.** تُجمَّع الوجوه المتشابهة لتسميتها، ويمكن تأكيد الاقتراحات ودمج الأشخاص وإضافة الوجوه الفائتة. وتُكتب الأسماء في ملفات الصور أيضًا.",
          "**التصفح.** تقويم ومناسبات وخريطة أماكن وألبومات وألبومات ذكية ومجلدات متابَعة من الأقراص أو الشبكة.",
          "**الترتيب والحماية.** كشف التكرار وخزائن محمية بكلمة مرور.",
          "**التحرير.** قص وإضاءة وألوان وتقليل الضجيج وزيادة الحدة و56 مرشحًا ونصوص. وافتراضيًا يُحفظ الناتج ملفًا جديدًا بجوار الأصل.",
          "**الصيغ.** تسرد صفحة الميزات 88 صيغة منها HEIC وAVIF وJPEG XL وApple ProRAW."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول Lunarship إن المكتبة وتحليل الوجوه يبقيان على حاسوبك.** تُكتب العناوين والتعليقات والكلمات المفتاحية داخل الملفات حين تسمح الصيغة، فتنتقل معها عند المشاركة.",
          "ويحذر الدليل من إعادة تسمية ملفات مجلد المكتبة أو نقلها بمستكشف Windows لأن PhotoLife يفقد أثرها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الصانع. لم تفحص PromptQuorum حركة الشبكة الخاصة بالبرنامج."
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
          "سبب اختياره"
        ],
        "rows": [
          {
            "التطبيق": "[Tonfotos](/ar/power-local-llm/tonfotos-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق المصدر",
            "سبب اختياره": "تطبيق مكتبي على Mac وLinux أيضًا"
          },
          {
            "التطبيق": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "المنصات": "Linux وmacOS وWindows (خادم)",
            "السعر / الترخيص": "مجاني جزئيًا / AGPL-3.0",
            "سبب اختياره": "مكتبة تستضيفها بنفسك عبر المتصفح"
          },
          {
            "التطبيق": "[Immich](/ar/power-local-llm/immich-review)",
            "المنصات": "خادم + iOS وAndroid",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "سبب اختياره": "استضافة ذاتية مع نسخ صور الهاتف"
          }
        ],
        "note": "المعلومات مأخوذة من مراجعة كل تطبيق في هذا الموقع؛ ولم تُقارن بالاختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل PhotoLife هو Phototheca نفسه؟",
            "a": "إنه خليفته من الشركة نفسها. يستمر Phototheca في العمل دون تطوير."
          },
          {
            "q": "هل يعمل على Mac أو iPad؟",
            "a": "لا. يقول الدليل إن PhotoLife يعمل على Windows فقط."
          },
          {
            "q": "هل هو اشتراك؟",
            "a": "لا. تبيع صفحة الأسعار رخصة دائمة بدفعة واحدة، ومدة 12 شهرًا تخص التحديثات المجانية."
          },
          {
            "q": "ما دعم RAW المذكور؟",
            "a": "تقول صفحة الأسعار إن التحرير يشمل RAW، وتسمي صفحة الميزات Apple ProRAW. جرّب ملفات كاميرتك في النسخة التجريبية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب PhotoLife مستخدمي Windows الذين يريدون مكتبة صور مكتبية تتعرف على الوجوه بدفعة واحدة. ولا يناسب بيوت Mac أو Linux ولا المكتبات التي تتجاوز حدود الرخص. لم تُختبر دقة التعرف ولا سرعته."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://lunarship.com/)",
          "[الأسعار](https://lunarship.com/pricing/)",
          "[الأخبار وسجل الإصدارات](https://lunarship.com/news/)",
          "[الدليل: التعرف على الوجوه](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[الدليل: المكتبة والملفات](https://lunarship.com/manual/library-and-your-files/)",
          "[سياسة الخصوصية](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Tonfotos](/ar/power-local-llm/tonfotos-review) — مدير صور مكتبي مع تعرّف محلي على الوجوه.",
          "[PhotoPrism](/ar/power-local-llm/photoprism-review) — مكتبة صور مستضافة ذاتيًا بوسم محلي.",
          "[Immich](/ar/power-local-llm/immich-review) — نسخ احتياطي مستضاف ذاتيًا للصور والفيديو.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "PhotoLife 评测：每档授权都限制照片数量",
    "seoTitle": "PhotoLife评测：每一档授权都限制照片数量",
    "intro": "PhotoLife 是 Lunarship Software 推出的 Windows 照片与视频管理软件，是 Phototheca 的继任产品。2026.1222.8.6160 版本发布于2026年12月24日。本文依据官方网站、用户指南、新闻页、隐私政策和许可协议撰写；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "PhotoLife 是在本机识别人脸的 Windows 照片管理软件。每档授权都有照片数量上限，并包含12个月免费更新，购买前值得先确认自己的照片数量和电脑台数。",
    "twitterDescription": "PhotoLife 评测：Windows 本机人脸识别、各档数量上限、更新期限、价格与未说明之处。",
    "audience": "照片较多、希望在本机做人脸识别、正在比较一次性授权的 Windows 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife 评测",
    "targetKeywords": [
      "photolife 评测",
      "photolife lunarship",
      "phototheca 继任",
      "windows 照片管理 人脸识别",
      "photolife 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**PhotoLife 是一款付费 Windows 软件，据 Lunarship 称可整理照片库并在本机检测人脸。** **请先清点照片：价格页上的每一档都有上限。**",
    "quickAnswerTop": {
      "zh": {
        "question": "我的照片会上传到云端吗？",
        "answer": "Lunarship 称人脸识别在你电脑的处理器和显卡上运行，不需要云服务。",
        "bullets": [
          "本地磁盘上的照片保持原位，软件只记录位置。",
          "从相机、手机和可移动磁盘导入的文件会复制到导入文件夹。",
          "人脸搜索随软件启动，可在设置中关闭。"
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
        "label": "安装 PhotoLife 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "PhotoLife 是什么？",
        "anchor": "what-is-photolife"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中描述的功能",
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
            "text": "PhotoLife 是整理照片和视频、识别人脸并提供基础编辑的 Windows 桌面软件。"
          },
          {
            "type": "plain-terms",
            "text": "指定照片文件夹，给分好组的人脸命名，即可按人物、地点或日期查找。"
          }
        ],
        "items": [
          "当前版本：2026.1222.8.6160，新闻页标注日期为2026年12月24日。",
          "背景：Lunarship 于2026年8月停止开发 Phototheca，转向 PhotoLife。",
          "购买：一次性授权，含12个月免费更新；试用7天，最多5,000张照片。",
          "平台：仅支持 Windows。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 PhotoLife 之前",
        "content": "**选择授权前，先清点照片数量和电脑台数。**",
        "items": [
          "上限：[价格页](https://lunarship.com/pricing/)列出 Pro 为10万张、Premium 为20万张、Ultimate 为30万张。",
          "更新：各档均含12个月免费更新，之后的费用未说明。",
          "说法不一致：[用户指南常见问题](https://lunarship.com/manual/faq/)仍提到不限照片数量的授权，而价格页并无此项。下单前请向客服确认。",
          "尚未提供：语义搜图和宠物识别目前只出现在[路线图](https://lunarship.com/news/)中。",
          "数据：[隐私政策](https://lunarship.com/privacy-policy/)提到下载、安装和使用软件产生的信息以及汇总的活动数据，但没有列明软件本身传输什么。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 PhotoLife。"
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "PhotoLife 是什么？",
        "content": [
          "**PhotoLife 是一款闭源照片库管理软件，Lunarship Software 称其在乌克兰制作。** 新闻页称它是重新打造的64位应用，具备人脸识别和智能相册。",
          "同一页面称 Phototheca 可供老用户继续使用，但不再开发。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装包和试用版从厂商下载页获取；我们没有找到应用商店页面。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "下载",
            "说明": "[Windows 安装程序（在线或离线）](https://lunarship.com/download/)"
          },
          {
            "项目": "试用",
            "说明": "7天，最多5,000张，无需银行卡或注册"
          },
          {
            "项目": "Pro",
            "说明": "$60，黑色星期五促销价 $42；1台电脑"
          },
          {
            "项目": "Premium",
            "说明": "$75，促销价 $52.50；2台电脑"
          },
          {
            "项目": "Ultimate",
            "说明": "$99.95，促销价 $69.97；3台电脑"
          },
          {
            "项目": "加购",
            "说明": "加一台电脑 $14.95；增加10万张 $9.95"
          },
          {
            "项目": "官网",
            "说明": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[隐私政策](https://lunarship.com/privacy-policy/)"
          },
          {
            "项目": "EULA",
            "说明": "[许可条款](https://lunarship.com/eula/)"
          }
        ],
        "note": "截至2026年12月25日页面仍显示促销价且未标结束日期。价格页提供14天退款保证。按许可协议，商业使用需为每个已安装副本注册。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "items": [
          "**人脸识别。** 相似人脸归组后命名，可确认建议、合并人物、补加漏检的人脸；姓名也会写入照片文件。",
          "**浏览。** 日历、事件、地点地图、相册、智能相册，以及跟踪硬盘或网络共享的实时相册。",
          "**整理与保护。** 重复照片检测和密码保护的保险箱。",
          "**编辑。** 裁剪、光线与色彩、降噪、锐化、56种滤镜和文字；默认在原图旁另存为新文件。",
          "**格式。** 功能页列出88种格式，包括 HEIC、AVIF、JPEG XL 和 Apple ProRAW。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 Lunarship 称，照片库和人脸分析都保留在你的电脑上。** 在格式支持时，标题、说明和关键词会写入照片文件，分享时一并带出。",
          "用户指南提醒不要用资源管理器重命名或移动库文件夹中的文件，否则 PhotoLife 会找不到它们。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为厂商说明。PromptQuorum 未检查该软件的网络流量。"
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
          "适合理由"
        ],
        "rows": [
          {
            "应用": "[Tonfotos](/zh/power-local-llm/tonfotos-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可": "免费增值 / 闭源",
            "适合理由": "Mac 和 Linux 也能用的桌面版"
          },
          {
            "应用": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "平台": "Linux、macOS、Windows（服务器）",
            "价格 / 许可": "免费增值 / AGPL-3.0",
            "适合理由": "浏览器访问的自托管照片库"
          },
          {
            "应用": "[Immich](/zh/power-local-llm/immich-review)",
            "平台": "服务器 + iOS、Android",
            "价格 / 许可": "免费 / AGPL-3.0",
            "适合理由": "带手机备份的自托管方案"
          }
        ],
        "note": "信息来自本站对各应用的评测文章，并未做实测对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "PhotoLife 和 Phototheca 是一回事吗？",
            "a": "它是同一公司的继任产品。Phototheca 仍可运行，但不再开发。"
          },
          {
            "q": "能在 Mac 或 iPad 上用吗？",
            "a": "不能。用户指南称 PhotoLife 只支持 Windows。"
          },
          {
            "q": "是订阅制吗？",
            "a": "不是。价格页出售终身一次性授权，12个月指的是免费更新期。"
          },
          {
            "q": "对 RAW 的支持怎么写的？",
            "a": "价格页称编辑功能涵盖 RAW，功能页列出 Apple ProRAW。请在试用版中检查自己相机的文件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "PhotoLife 适合想在 Windows 上用带人脸识别的桌面照片库并一次付清的人。它不适合以 Mac 或 Linux 为主的家庭，也不适合超出数量上限的照片库。识别质量和速度未经测试。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[官方网站](https://lunarship.com/)",
          "[价格](https://lunarship.com/pricing/)",
          "[新闻与版本记录](https://lunarship.com/news/)",
          "[指南：人脸识别](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[指南：照片库与文件](https://lunarship.com/manual/library-and-your-files/)",
          "[隐私政策](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Tonfotos](/zh/power-local-llm/tonfotos-review) — 带本机人脸识别的桌面照片管理软件。",
          "[PhotoPrism](/zh/power-local-llm/photoprism-review) — 本地打标签的自托管照片库。",
          "[Immich](/zh/power-local-llm/immich-review) — 自托管的照片与视频备份。",
          "[本地 LLM 软件目录](/zh/directory) — 本地AI工具的完整目录。"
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
    "title": "PhotoLife 리뷰: 모든 라이선스에 사진 수 제한",
    "seoTitle": "PhotoLife 리뷰: 모든 라이선스에 사진 수 제한이 있다",
    "intro": "PhotoLife는 Lunarship Software가 만든 Windows용 사진·동영상 관리 프로그램으로 Phototheca의 후속작입니다. 2026.1222.8.6160 버전은 2026년 12월 24일에 나왔습니다. 공식 사이트, 사용자 가이드, 소식, 개인정보처리방침, 라이선스를 바탕으로 했으며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "PhotoLife는 얼굴 인식을 PC에서 처리하는 Windows 사진 관리 프로그램입니다. 라이선스마다 사진 수 제한이 있고 무료 업데이트는 12개월입니다.",
    "twitterDescription": "PhotoLife 리뷰: Windows의 로컬 얼굴 인식, 요금제별 사진 제한, 업데이트 기간, 가격과 확인되지 않은 점.",
    "audience": "사진이 많고 로컬 얼굴 인식을 원하며 일회성 라이선스를 비교하는 Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "photolife 리뷰",
    "targetKeywords": [
      "photolife 리뷰",
      "photolife lunarship",
      "phototheca 후속",
      "윈도우 사진 관리 얼굴 인식",
      "photolife 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**PhotoLife는 Lunarship 설명에 따르면 사진을 정리하고 PC에서 얼굴을 찾아 주는 유료 Windows 프로그램입니다.** **먼저 사진 수를 세어 보세요. 가격 페이지의 모든 요금제에 상한이 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "사진이 클라우드로 올라가나요?",
        "answer": "Lunarship은 얼굴 인식이 컴퓨터의 CPU와 그래픽 칩에서 작동하며 클라우드가 필요 없다고 설명합니다.",
        "bullets": [
          "로컬 디스크의 사진은 그대로 두고 위치만 기록합니다.",
          "카메라, 휴대폰, 이동식 저장장치에서 가져온 파일은 가져오기 폴더로 복사됩니다.",
          "얼굴 검색은 프로그램 시작과 함께 실행되며 설정에서 끌 수 있습니다."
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
        "label": "PhotoLife 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "PhotoLife란?",
        "anchor": "what-is-photolife"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 나온 기능",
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
        "label": "총평",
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
            "text": "PhotoLife는 사진과 동영상을 정리하고 얼굴을 인식하며 기본 편집을 제공하는 Windows 데스크톱 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진 폴더를 지정하고 묶인 얼굴에 이름을 붙이면 인물·장소·날짜로 찾을 수 있습니다."
          }
        ],
        "items": [
          "현재 버전: 2026.1222.8.6160, 소식 페이지의 날짜는 2026년 12월 24일입니다.",
          "배경: Lunarship은 2026년 8월 Phototheca 개발을 끝내고 PhotoLife로 옮겼습니다.",
          "구매: 일회성 라이선스(무료 업데이트 12개월)이며 7일 체험은 사진 5,000장까지입니다.",
          "플랫폼: Windows 전용."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PhotoLife 설치 전에 확인할 점",
        "content": "**라이선스를 고르기 전에 사진 수와 PC 대수를 확인하세요.**",
        "items": [
          "제한: [가격 페이지](https://lunarship.com/pricing/)에는 Pro 10만 장, Premium 20만 장, Ultimate 30만 장으로 나와 있습니다.",
          "업데이트: 모든 요금제에 12개월 무료 업데이트가 포함되며 이후 비용은 적혀 있지 않습니다.",
          "설명 불일치: [사용자 가이드 FAQ](https://lunarship.com/manual/faq/)에는 사진 수 제한 없는 라이선스가 아직 언급되지만 가격 페이지에는 없습니다. 구매 전에 고객 지원에 확인하세요.",
          "아직 없음: 의미 기반 사진 검색과 반려동물 인식은 [로드맵](https://lunarship.com/news/)에만 있습니다.",
          "데이터: [개인정보처리방침](https://lunarship.com/privacy-policy/)은 소프트웨어 다운로드·설치·사용 정보와 집계 활동 데이터를 언급하지만, 프로그램이 무엇을 전송하는지는 나열하지 않습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 PhotoLife을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-photolife",
        "title": "PhotoLife란?",
        "content": [
          "**PhotoLife는 비공개 소스 사진 라이브러리 관리 프로그램으로, Lunarship Software는 우크라이나에서 만든다고 밝힙니다.** 소식 페이지는 얼굴 인식과 스마트 앨범을 갖춘, 새로 만든 64비트 앱이라고 소개합니다.",
          "같은 페이지에 따르면 Phototheca는 기존 사용자에게 계속 작동하지만 더 이상 개발되지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**설치 파일과 체험판은 제조사 다운로드 페이지에서 받습니다. 앱 스토어 등록은 찾지 못했습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "내용": "[Windows 설치 프로그램(온라인 또는 오프라인)](https://lunarship.com/download/)"
          },
          {
            "항목": "체험",
            "내용": "7일, 최대 5,000장, 카드·가입 불필요"
          },
          {
            "항목": "Pro",
            "내용": "$60, 블랙프라이데이 할인가 $42, PC 1대"
          },
          {
            "항목": "Premium",
            "내용": "$75, 할인가 $52.50, PC 2대"
          },
          {
            "항목": "Ultimate",
            "내용": "$99.95, 할인가 $69.97, PC 3대"
          },
          {
            "항목": "추가 구매",
            "내용": "PC 추가 $14.95, 사진 10만 장 추가 $9.95"
          },
          {
            "항목": "웹사이트",
            "내용": "[lunarship.com](https://lunarship.com/)"
          },
          {
            "항목": "개인정보",
            "내용": "[개인정보처리방침](https://lunarship.com/privacy-policy/)"
          },
          {
            "항목": "EULA",
            "내용": "[라이선스 조건](https://lunarship.com/eula/)"
          }
        ],
        "note": "2026년 12월 25일에도 종료일 없이 할인가가 표시되어 있었습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 가격 페이지는 14일 환불 보장을 안내합니다. 라이선스상 상업적 사용은 설치한 모든 사본을 등록해야 합니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 나온 기능",
        "items": [
          "**얼굴 인식.** 비슷한 얼굴을 묶어 이름을 붙이고, 제안 확인, 인물 병합, 놓친 얼굴 추가가 가능합니다. 이름은 사진 파일에도 기록됩니다.",
          "**탐색.** 달력, 이벤트, 장소 지도, 앨범, 스마트 앨범, 드라이브나 네트워크 공유를 따라가는 라이브 앨범.",
          "**정리와 보호.** 중복 사진 찾기와 비밀번호 보관함.",
          "**편집.** 자르기, 밝기와 색, 노이즈 감소, 선명도, 필터 56종, 글자 넣기. 기본값은 원본 옆에 새 파일로 저장합니다.",
          "**형식.** 기능 페이지는 HEIC, AVIF, JPEG XL, Apple ProRAW를 포함해 88개 형식을 나열합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Lunarship에 따르면 라이브러리와 얼굴 분석은 PC에 남습니다.** 형식이 지원하면 제목, 설명, 키워드가 사진 파일에 기록되어 공유할 때 함께 전달됩니다.",
          "사용자 가이드는 라이브러리 폴더의 파일을 Windows 탐색기로 이름을 바꾸거나 옮기면 PhotoLife가 추적하지 못한다고 경고합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "제조사의 설명입니다. PromptQuorum은 프로그램의 네트워크 통신을 조사하지 않았습니다."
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
          "선택 이유"
        ],
        "rows": [
          {
            "앱": "[Tonfotos](/ko/power-local-llm/tonfotos-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "선택 이유": "Mac·Linux에서도 쓰는 데스크톱 앱"
          },
          {
            "앱": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "플랫폼": "Linux, macOS, Windows(서버)",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "선택 이유": "브라우저로 쓰는 자체 호스팅 라이브러리"
          },
          {
            "앱": "[Immich](/ko/power-local-llm/immich-review)",
            "플랫폼": "서버 + iOS, Android",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "선택 이유": "휴대폰 백업을 갖춘 자체 호스팅"
          }
        ],
        "note": "이 사이트의 각 앱 리뷰를 바탕으로 했으며 실측 비교는 아닙니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "PhotoLife는 Phototheca와 같은 프로그램인가요?",
            "a": "같은 회사의 후속 제품입니다. Phototheca는 계속 실행되지만 개발되지 않습니다."
          },
          {
            "q": "Mac이나 iPad에서 되나요?",
            "a": "아니요. 사용자 가이드는 Windows에서만 작동한다고 설명합니다."
          },
          {
            "q": "구독제인가요?",
            "a": "아니요. 가격 페이지는 평생 일회성 라이선스를 판매하며, 12개월은 무료 업데이트 기간입니다."
          },
          {
            "q": "RAW 지원은 어떻게 안내되나요?",
            "a": "가격 페이지는 편집 대상에 RAW를 포함하고, 기능 페이지는 Apple ProRAW를 명시합니다. 내 카메라 파일은 체험판으로 확인하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "PhotoLife는 Windows에서 얼굴 인식이 되는 데스크톱 사진 라이브러리를 한 번 결제로 쓰려는 사람에게 맞습니다. Mac·Linux 중심 가정이나 상한을 넘는 사진 모음에는 맞지 않습니다. 인식 품질과 속도는 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 사이트](https://lunarship.com/)",
          "[가격](https://lunarship.com/pricing/)",
          "[소식과 버전 기록](https://lunarship.com/news/)",
          "[가이드: 얼굴 인식](https://lunarship.com/manual/people-and-faces/face-recognition/)",
          "[가이드: 라이브러리와 파일](https://lunarship.com/manual/library-and-your-files/)",
          "[개인정보처리방침](https://lunarship.com/privacy-policy/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Tonfotos](/ko/power-local-llm/tonfotos-review) — 로컬 얼굴 인식을 갖춘 데스크톱 사진 관리.",
          "[PhotoPrism](/ko/power-local-llm/photoprism-review) — 로컬 태깅을 하는 자체 호스팅 라이브러리.",
          "[Immich](/ko/power-local-llm/immich-review) — 사진·동영상 자체 호스팅 백업.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
