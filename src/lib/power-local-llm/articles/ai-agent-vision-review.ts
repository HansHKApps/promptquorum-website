// AI Agent Vision Review
// Slug: ai-agent-vision-review
// Facts read 2027-01-02 from oxsionsoft.com (product page, user guide, benchmarks, privacy policy, terms, prices). Not hands-on tested, no network capture.
// Stale-project warning is OFF (installer file dated 2026-12-30). HQ flag RU (terms and privacy policy).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://oxsionsoft.com/ai-agent-vision.html",
    "nugget": {
      "angle": "searches for actions in order",
      "fact": "The user guide says the app checks frames chronologically for a described action and shows the first confirmed episode.",
      "sourceUrl": "https://oxsionsoft.com/ai-agent-vision-docs.html",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-en.webp",
    "title": "AI Agent Vision Review: Find Actions in Your Videos on Your Own PC",
    "seoTitle": "AI Agent Vision Review: Local Video Search for Actions",
    "intro": "AI Agent Vision is a Windows app from OXSIONSOFT that searches video files for objects, actions and events with a vision model running on your NVIDIA graphics card. This review covers what you need, what the free edition allows, what goes online and where the limits are.",
    "metaDescription": "AI Agent Vision searches videos by description, image or action with a local vision model on Windows. Requirements, free limits, data flow and models.",
    "twitterDescription": "AI Agent Vision review: search your videos for objects and actions with a local model. Not hands-on tested.",
    "audience": "Windows users with an NVIDIA graphics card who want to search their own video files without uploading them.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision review",
    "targetKeywords": [
      "ai agent vision review",
      "ai agent vision",
      "local ai video search",
      "search video by description",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Agent Vision finds scenes in your video files from a text description, a reference image or a described action, using a vision model on your own PC.** It is closed source, needs Windows and an NVIDIA card with at least 6 GB of video memory, and has a free edition. This review rests on the maker’s website and user guide; we did not test the app.",
    "quickAnswerTop": {
      "en": {
        "question": "Do my videos leave my computer with AI Agent Vision?",
        "answer": "No, according to the user guide: videos, image samples and search queries are processed on your computer. An internet connection is used to download the engine and models, check for updates and verify the licence.",
        "bullets": [
          "Windows 10 or 11, 16 GB RAM, NVIDIA RTX with 6 GB or more.",
          "Free edition: one video of up to 5 minutes per search.",
          "The Pro price was not published on 2 January 2027."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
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
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-it-does"
      },
      {
        "label": "Data and Limits",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Vision is a Windows app that searches your videos for objects, actions and events with a vision model running on your own graphics card."
          },
          {
            "type": "plain-terms",
            "text": "You type what you are looking for, such as a person getting off a bus, and the app checks frames of your video and shows the matching one."
          }
        ],
        "items": [
          "Search by text, by a reference image or by a sequence of actions.",
          "The free edition handles one video of up to 5 minutes; folders and reports need Pro.",
          "The app reads pictures only: it does not recognise speech or other sounds.",
          "Version 1.0.6; the installer on the official server is dated 30 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get AI Agent Vision",
        "content": [
          "**Download the Windows installer from the maker’s page.** On first launch the app asks to download the llama.cpp engine, and you then pick a model."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Item": "Download page",
            "Link": "[Download for Windows](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Item": "User guide",
            "Link": "[User guide](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "The installer is about 140 MB. Model files with their image projector take about 2.9 to 20.3 GB more, according to the user guide."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Check your graphics card:** the maker requires an NVIDIA RTX 20 to 50 series card with at least 6 GB of video memory. AMD and Intel graphics cards are not listed.",
          "**6 GB can be tight:** the maker’s benchmark recorded video memory peaks of 5.47 GiB for text searches and 7.26 GiB for image searches with the ZwZ2 4B Q4 model, including background use.",
          "**Licence checks go online:** a verified Pro licence keeps working offline for up to 72 hours after the last successful check, according to the guide.",
          "**Check the model licences:** the guide says no licence is stated for the ZoomGain model weights, and Swift Qwen requires a written enterprise licence for commercial use by companies with more than 1 million USD revenue.",
          "**Footage of people:** make sure you are allowed to analyse the recordings. A visual match does not establish who a person is."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "AI Agent Vision": "1.0.6"
          },
          {
            "Attribute": "Last updated",
            "AI Agent Vision": "30 December 2026 (installer file date)"
          },
          {
            "Attribute": "Licence",
            "AI Agent Vision": "Proprietary"
          },
          {
            "Attribute": "Platforms",
            "AI Agent Vision": "Windows 10 / 11 (64-bit)"
          },
          {
            "Attribute": "AI models",
            "AI Agent Vision": "Local GGUF vision models"
          },
          {
            "Attribute": "Price",
            "AI Agent Vision": "Free edition; paid Pro"
          },
          {
            "Attribute": "Interface languages",
            "AI Agent Vision": "English, Russian"
          },
          {
            "Attribute": "Company",
            "AI Agent Vision": "OXSIONSOFT, based in Russia"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What AI Agent Vision Does",
        "content": [
          "**You pick a video or a folder, describe what you want to find and start the analysis.** The app takes frames at an interval you set, and the model checks them against your description.",
          "It can also search by a photo or a selected part of it, and it can follow an action in order, such as a bus door opening and then a passenger leaving.",
          "Supported files are MP4, MKV, MOV, AVI, WebM and M4V. Pro adds folders of up to 500 videos, up to four parallel slots, a grid of matching frames and TXT or HTML reports."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Data and Limits",
        "content": [
          "**According to the guide, recognition runs on your computer and source videos stay on your device.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "A short event can fall between the sampled frames, and blur or small text can make recognition harder.",
          "The maker publishes its own model comparison; it gives no test date, and we did not repeat it.",
          "We found no release notes, and the user guide still shows version 1.0.5.",
          "The terms and privacy policy name an individual entrepreneur based in Russia as the operator."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision vs. Alternatives",
        "content": [
          "These reviewed apps also search your own media on your own device."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "AI Agent Vision",
            "Pick it when": "You want to search Windows video files for actions",
            "Price": "Free edition; paid Pro"
          },
          {
            "Tool": "[Refto](/power-local-llm/refto-review)",
            "Pick it when": "You want one library for images, videos, PDFs and web pages",
            "Price": "Paid, with free trial"
          },
          {
            "Tool": "[Omni](/power-local-llm/omni-review)",
            "Pick it when": "You use a Mac and search documents, photos, audio and video",
            "Price": "Free"
          },
          {
            "Tool": "[Media Search](/power-local-llm/media-search-review)",
            "Pick it when": "You want to search media on an Android phone",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What are the limits of the free edition?",
            "a": "One video of up to 5 minutes per search, one processing slot and the best matching frame. The maker says the free edition does not expire."
          },
          {
            "q": "What does Pro cost?",
            "a": "The price page showed “Price unavailable” when we read it on 2 January 2027. The maker describes a perpetual licence for one active installation with 12 months of updates."
          },
          {
            "q": "Which languages can I use?",
            "a": "The interface is in English and Russian. According to the guide, you can write the query in natural language and the explanation is written in the same language."
          },
          {
            "q": "Can I use my own model?",
            "a": "Yes. The guide describes importing a GGUF vision model together with its mmproj projector."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AI Agent Vision suits Windows users with a suitable NVIDIA card who want to find moments in their own footage and keep the videos on the PC.",
          "The points to weigh: it is closed source, the Pro price was not published, and licence checks need an internet connection. Try the free edition on a short clip first."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Product page](https://oxsionsoft.com/ai-agent-vision.html) — features, requirements and editions",
          "[User guide](https://oxsionsoft.com/ai-agent-vision-docs.html) — setup, data use and limits",
          "[Model benchmarks](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — the maker’s own measurements",
          "[Privacy policy](https://oxsionsoft.com/privacy-policy.html) — server data and operator",
          "[Terms](https://oxsionsoft.com/terms.html) — licence and operator",
          "[Installer file, dated 30 December 2026](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — download"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Refto Review](/power-local-llm/refto-review) — a media library with local search",
          "[Omni Review](/power-local-llm/omni-review) — on-device file search for Mac",
          "[Local AI App Directory](/directory) — more local AI tools"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-de.webp",
    "title": "AI Agent Vision Test: Handlungen in eigenen Videos auf dem PC finden",
    "seoTitle": "AI Agent Vision Test: Lokale Videosuche nach Aktionen",
    "intro": "AI Agent Vision ist eine Windows-App von OXSIONSOFT, die Videodateien mit einem Bildmodell auf Ihrer NVIDIA-Grafikkarte nach Objekten, Handlungen und Ereignissen durchsucht. Dieser Test behandelt die Voraussetzungen, die Grenzen der Gratisversion, die Online-Verbindungen und die Einschränkungen.",
    "metaDescription": "AI Agent Vision durchsucht Videos per Beschreibung, Bild oder Handlung mit lokalem Modell unter Windows. Anforderungen, Gratisgrenzen und Datenfluss.",
    "twitterDescription": "AI Agent Vision im Test: Videos lokal nach Objekten und Handlungen durchsuchen. Ohne Praxistest.",
    "audience": "Für Windows-Nutzer mit NVIDIA-Grafikkarte, die eigene Videos durchsuchen wollen, ohne sie hochzuladen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision test",
    "targetKeywords": [
      "ai agent vision test",
      "ai agent vision",
      "lokale ki videosuche",
      "videos nach inhalt durchsuchen",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Agent Vision findet Szenen in Ihren Videodateien anhand einer Textbeschreibung, eines Referenzbilds oder einer beschriebenen Handlung, mit einem Bildmodell auf Ihrem eigenen PC.** Die Software ist nicht quelloffen, braucht Windows und eine NVIDIA-Karte mit mindestens 6 GB Videospeicher und hat eine Gratisversion. Dieser Test stützt sich auf Website und Handbuch des Herstellers; wir haben die App nicht ausprobiert.",
    "quickAnswerTop": {
      "de": {
        "question": "Verlassen meine Videos mit AI Agent Vision den Computer?",
        "answer": "Laut Handbuch nicht: Videos, Bildvorlagen und Suchanfragen werden auf Ihrem Computer verarbeitet. Eine Internetverbindung dient zum Herunterladen von Engine und Modellen, zur Updateprüfung und zur Lizenzprüfung.",
        "bullets": [
          "Windows 10 oder 11, 16 GB RAM, NVIDIA RTX ab 6 GB.",
          "Gratisversion: ein Video bis 5 Minuten pro Suche.",
          "Am 2. Januar 2027 war kein Pro-Preis veröffentlicht."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-it-does"
      },
      {
        "label": "Daten und Grenzen",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Vision ist eine Windows-App, die Ihre Videos mit einem Bildmodell auf der eigenen Grafikkarte nach Objekten, Handlungen und Ereignissen durchsucht."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben, was Sie suchen, etwa eine Person, die aus einem Bus steigt, und die App prüft Einzelbilder Ihres Videos und zeigt den Treffer."
          }
        ],
        "items": [
          "Suche per Text, per Referenzbild oder per Handlungsabfolge.",
          "Die Gratisversion verarbeitet ein Video bis 5 Minuten; Ordner und Berichte gibt es nur mit Pro.",
          "Die App wertet nur Bilder aus: Sprache und Geräusche erkennt sie nicht.",
          "Version 1.0.6; die Installationsdatei auf dem offiziellen Server ist vom 30. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Agent Vision herunterladen",
        "content": [
          "**Laden Sie das Windows-Installationsprogramm von der Herstellerseite.** Beim ersten Start bietet die App an, die llama.cpp-Engine zu laden; danach wählen Sie ein Modell."
        ],
        "columns": [
          "Element",
          "Link"
        ],
        "rows": [
          {
            "Element": "Website",
            "Link": "[Website](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Element": "Downloadseite",
            "Link": "[Download für Windows](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Element": "Handbuch",
            "Link": "[Benutzerhandbuch](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "Element": "Datenschutz",
            "Link": "[Datenschutzerklärung](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "Element": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "Das Installationsprogramm ist rund 140 MB groß. Laut Handbuch belegen Modelldateien samt Bildprojektor zusätzlich etwa 2,9 bis 20,3 GB."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Grafikkarte prüfen:** Der Hersteller verlangt eine NVIDIA-RTX-Karte der Serien 20 bis 50 mit mindestens 6 GB Videospeicher. AMD- und Intel-Grafikkarten sind nicht genannt.",
          "**6 GB können knapp sein:** Im Benchmark des Herstellers lag die Spitze mit dem Modell ZwZ2 4B Q4 bei 5,47 GiB für Textsuchen und 7,26 GiB für Bildsuchen, einschließlich Hintergrundbelegung.",
          "**Lizenzprüfung online:** Eine geprüfte Pro-Lizenz läuft laut Handbuch nach der letzten erfolgreichen Prüfung bis zu 72 Stunden offline weiter.",
          "**Modelllizenzen prüfen:** Laut Handbuch ist für die ZoomGain-Gewichte keine Lizenz angegeben, und Swift Qwen verlangt für die kommerzielle Nutzung durch Unternehmen über 1 Million US-Dollar Umsatz eine schriftliche Enterprise-Lizenz.",
          "**Aufnahmen mit Personen:** Klären Sie, ob Sie die Aufnahmen auswerten dürfen. Eine optische Übereinstimmung belegt nicht, wer eine Person ist."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "AI Agent Vision": "1.0.6"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "AI Agent Vision": "30. Dezember 2026 (Datum der Installationsdatei)"
          },
          {
            "Merkmal": "Lizenz",
            "AI Agent Vision": "Proprietär"
          },
          {
            "Merkmal": "Plattform",
            "AI Agent Vision": "Windows 10 / 11 (64-Bit)"
          },
          {
            "Merkmal": "KI-Modelle",
            "AI Agent Vision": "Lokale GGUF-Bildmodelle"
          },
          {
            "Merkmal": "Preis",
            "AI Agent Vision": "Gratisversion; kostenpflichtiges Pro"
          },
          {
            "Merkmal": "Oberflächensprachen",
            "AI Agent Vision": "Englisch, Russisch"
          },
          {
            "Merkmal": "Anbieter",
            "AI Agent Vision": "OXSIONSOFT, Sitz in Russland"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was AI Agent Vision kann",
        "content": [
          "**Sie wählen ein Video oder einen Ordner, beschreiben das Gesuchte und starten die Analyse.** Die App entnimmt Einzelbilder im eingestellten Abstand, und das Modell prüft sie gegen Ihre Beschreibung.",
          "Sie kann auch nach einem Foto oder einem Ausschnitt davon suchen und eine Handlung in ihrer Reihenfolge verfolgen, etwa: Bustür öffnet sich, dann steigt ein Fahrgast aus.",
          "Unterstützt werden MP4, MKV, MOV, AVI, WebM und M4V. Pro ergänzt Ordner mit bis zu 500 Videos, bis zu vier parallele Slots, ein Trefferraster und Berichte als TXT oder HTML."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Daten und Grenzen",
        "content": [
          "**Laut Handbuch läuft die Erkennung auf Ihrem Computer, und die Quellvideos bleiben auf Ihrem Gerät.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Ein kurzes Ereignis kann zwischen die geprüften Bilder fallen; Unschärfe oder kleine Schrift erschweren die Erkennung.",
          "Der Hersteller veröffentlicht einen eigenen Modellvergleich ohne Testdatum; wir haben ihn nicht wiederholt.",
          "Versionshinweise haben wir nicht gefunden, und das Handbuch nennt noch Version 1.0.5.",
          "Nutzungsbedingungen und Datenschutzerklärung nennen einen Einzelunternehmer mit Sitz in Russland als Betreiber."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision im Vergleich mit Alternativen",
        "content": [
          "Auch diese von uns vorgestellten Apps durchsuchen eigene Medien auf dem eigenen Gerät."
        ],
        "columns": [
          "Tool",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "AI Agent Vision",
            "Passt, wenn": "Sie Windows-Videodateien nach Handlungen durchsuchen wollen",
            "Preis": "Gratisversion; Pro kostenpflichtig"
          },
          {
            "Tool": "[Refto](/de/power-local-llm/refto-review)",
            "Passt, wenn": "Sie eine Bibliothek für Bilder, Videos, PDFs und Webseiten wollen",
            "Preis": "Kostenpflichtig, mit Testphase"
          },
          {
            "Tool": "[Omni](/de/power-local-llm/omni-review)",
            "Passt, wenn": "Sie am Mac Dokumente, Fotos, Audio und Video durchsuchen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Media Search](/de/power-local-llm/media-search-review)",
            "Passt, wenn": "Sie Medien auf einem Android-Handy durchsuchen wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche Grenzen hat die Gratisversion?",
            "a": "Ein Video bis 5 Minuten pro Suche, ein Verarbeitungs-Slot und das beste Trefferbild. Laut Hersteller läuft die Gratisversion nicht ab."
          },
          {
            "q": "Was kostet Pro?",
            "a": "Die Preisseite zeigte am 2. Januar 2027 „Price unavailable“ (kein Preis angegeben). Der Hersteller beschreibt eine dauerhafte Lizenz für eine aktive Installation mit 12 Monaten Updates."
          },
          {
            "q": "Welche Sprachen kann ich verwenden?",
            "a": "Die Oberfläche gibt es auf Englisch und Russisch. Laut Handbuch können Sie die Suchanfrage in natürlicher Sprache schreiben, und die Erklärung erscheint in derselben Sprache."
          },
          {
            "q": "Kann ich ein eigenes Modell verwenden?",
            "a": "Ja. Das Handbuch beschreibt den Import eines GGUF-Bildmodells samt mmproj-Projektor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "AI Agent Vision passt zu Windows-Nutzern mit geeigneter NVIDIA-Karte, die Momente in eigenen Aufnahmen finden und die Videos auf dem PC behalten wollen.",
          "Abzuwägen ist: Die Software ist nicht quelloffen, ein Pro-Preis war nicht veröffentlicht, und die Lizenzprüfung braucht Internet. Probieren Sie zuerst die Gratisversion mit einem kurzen Clip."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite](https://oxsionsoft.com/ai-agent-vision.html) — Funktionen, Anforderungen und Versionen",
          "[Benutzerhandbuch](https://oxsionsoft.com/ai-agent-vision-docs.html) — Einrichtung, Datennutzung und Grenzen",
          "[Modell-Benchmarks](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — Messungen des Herstellers",
          "[Datenschutzerklärung](https://oxsionsoft.com/privacy-policy.html) — Serverdaten und Betreiber",
          "[Nutzungsbedingungen](https://oxsionsoft.com/terms.html) — Lizenz und Betreiber",
          "[Installationsdatei vom 30. Dezember 2026](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — Download"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Refto Test](/de/power-local-llm/refto-review) — Medienbibliothek mit lokaler Suche",
          "[Omni Test](/de/power-local-llm/omni-review) — Dateisuche auf dem Gerät für den Mac",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-es.webp",
    "title": "AI Agent Vision: encuentra acciones en tus vídeos desde tu propio PC",
    "seoTitle": "Análisis de AI Agent Vision: búsqueda local en vídeo",
    "intro": "AI Agent Vision es una aplicación de Windows de OXSIONSOFT que busca objetos, acciones y sucesos en archivos de vídeo con un modelo de visión que se ejecuta en tu tarjeta NVIDIA. Este análisis cubre los requisitos, la edición gratuita, las conexiones a internet y los límites.",
    "metaDescription": "AI Agent Vision busca en tus vídeos por descripción, imagen o acción con un modelo local en Windows. Requisitos, límites gratuitos y tus datos.",
    "twitterDescription": "AI Agent Vision: busca objetos y acciones en tus vídeos con un modelo local. No probado en la práctica.",
    "audience": "Para usuarios de Windows con tarjeta NVIDIA que quieren buscar en sus vídeos sin subirlos a internet.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision análisis",
    "targetKeywords": [
      "ai agent vision análisis",
      "ai agent vision",
      "buscar en vídeos con ia local",
      "búsqueda de vídeo por descripción",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Agent Vision localiza escenas en tus vídeos a partir de una descripción, una imagen de referencia o una acción descrita, con un modelo de visión en tu propio PC.** Es software propietario, necesita Windows y una tarjeta NVIDIA con al menos 6 GB de memoria de vídeo, y tiene edición gratuita. Este análisis se basa en la web y la guía del fabricante; no hemos probado la aplicación.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Salen mis vídeos del ordenador con AI Agent Vision?",
        "answer": "No, según la guía: los vídeos, las imágenes de muestra y las consultas se procesan en tu ordenador. La conexión sirve para descargar el motor y los modelos, buscar actualizaciones y verificar la licencia.",
        "bullets": [
          "Windows 10 u 11, 16 GB de RAM, NVIDIA RTX de 6 GB o más.",
          "Edición gratuita: un vídeo de hasta 5 minutos por búsqueda.",
          "El 2 de enero de 2027 no había precio Pro publicado."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-it-does"
      },
      {
        "label": "Datos y límites",
        "anchor": "data-and-limits"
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Vision es una aplicación de Windows que busca objetos, acciones y sucesos en tus vídeos con un modelo de visión en tu propia tarjeta gráfica."
          },
          {
            "type": "plain-terms",
            "text": "Escribes lo que buscas, por ejemplo una persona que baja de un autobús, y la aplicación revisa fotogramas del vídeo y te muestra el que coincide."
          }
        ],
        "items": [
          "Búsqueda por texto, por imagen de referencia o por secuencia de acciones.",
          "La edición gratuita admite un vídeo de hasta 5 minutos; carpetas e informes requieren Pro.",
          "Solo analiza imágenes: no reconoce voz ni otros sonidos.",
          "Versión 1.0.6; el instalador del servidor oficial tiene fecha del 30 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar AI Agent Vision",
        "content": [
          "**Descarga el instalador de Windows desde la página del fabricante.** En el primer inicio la aplicación ofrece descargar el motor llama.cpp y después eliges un modelo."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Elemento": "Página de descarga",
            "Enlace": "[Descargar para Windows](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Elemento": "Guía",
            "Enlace": "[Guía de usuario](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "Elemento": "Privacidad",
            "Enlace": "[Política de privacidad](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[Condiciones de uso](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "El instalador ocupa unos 140 MB. Según la guía, los archivos del modelo y su proyector de imagen ocupan además entre 2.9 y 20.3 GB aproximadamente."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Revisa tu tarjeta gráfica:** el fabricante exige una NVIDIA RTX de las series 20 a 50 con al menos 6 GB de memoria de vídeo. No se citan tarjetas AMD ni Intel.",
          "**6 GB pueden quedarse justos:** la prueba del fabricante registró picos de 5.47 GiB en búsquedas por texto y 7.26 GiB en búsquedas por imagen con el modelo ZwZ2 4B Q4, incluido el uso en segundo plano.",
          "**La licencia se comprueba en línea:** según la guía, una licencia Pro verificada funciona sin conexión hasta 72 horas desde la última comprobación correcta.",
          "**Revisa las licencias de los modelos:** según la guía, no se indica licencia para los pesos de ZoomGain, y Swift Qwen exige una licencia empresarial por escrito para el uso comercial por empresas con más de 1 millón de dólares de ingresos.",
          "**Imágenes de personas:** asegúrate de que puedes analizar las grabaciones. Un parecido visual no establece quién es una persona."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "AI Agent Vision": "1.0.6"
          },
          {
            "Característica": "Última actualización",
            "AI Agent Vision": "30 de diciembre de 2026 (fecha del instalador)"
          },
          {
            "Característica": "Licencia",
            "AI Agent Vision": "Propietaria"
          },
          {
            "Característica": "Plataforma",
            "AI Agent Vision": "Windows 10 / 11 (64 bits)"
          },
          {
            "Característica": "Modelos de IA",
            "AI Agent Vision": "Modelos de visión GGUF locales"
          },
          {
            "Característica": "Precio",
            "AI Agent Vision": "Edición gratuita; Pro de pago"
          },
          {
            "Característica": "Idiomas de la interfaz",
            "AI Agent Vision": "Inglés, ruso"
          },
          {
            "Característica": "Empresa",
            "AI Agent Vision": "OXSIONSOFT, con sede en Rusia"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace AI Agent Vision",
        "content": [
          "**Eliges un vídeo o una carpeta, describes lo que quieres encontrar e inicias el análisis.** La aplicación toma fotogramas con el intervalo que fijes y el modelo los compara con tu descripción.",
          "También busca a partir de una foto o de una parte de ella, y sigue una acción en orden, como la puerta de un autobús que se abre y un pasajero que sale.",
          "Admite MP4, MKV, MOV, AVI, WebM y M4V. Pro añade carpetas de hasta 500 vídeos, hasta cuatro ranuras en paralelo, una cuadrícula de fotogramas e informes TXT o HTML."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Datos y límites",
        "content": [
          "**Según la guía, el reconocimiento se ejecuta en tu ordenador y los vídeos originales permanecen en tu dispositivo.** PromptQuorum no ha examinado el tráfico de red."
        ],
        "items": [
          "Un suceso breve puede quedar entre los fotogramas revisados; el desenfoque o el texto pequeño dificultan el reconocimiento.",
          "El fabricante publica su propia comparativa de modelos sin fecha de prueba; no la hemos repetido.",
          "No hemos encontrado notas de versión y la guía todavía indica la versión 1.0.5.",
          "Las condiciones y la política de privacidad nombran como responsable a un empresario individual radicado en Rusia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision frente a alternativas",
        "content": [
          "Estas aplicaciones reseñadas también buscan en tus archivos multimedia en tu dispositivo."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "AI Agent Vision",
            "Elígela si": "Quieres buscar acciones en vídeos en Windows",
            "Precio": "Gratis limitado; Pro de pago"
          },
          {
            "Herramienta": "[Refto](/es/power-local-llm/refto-review)",
            "Elígela si": "Quieres una biblioteca para imágenes, vídeos, PDF y webs",
            "Precio": "De pago, con prueba"
          },
          {
            "Herramienta": "[Omni](/es/power-local-llm/omni-review)",
            "Elígela si": "Usas Mac y buscas en documentos, fotos, audio y vídeo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Media Search](/es/power-local-llm/media-search-review)",
            "Elígela si": "Quieres buscar en los archivos de un móvil Android",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué límites tiene la edición gratuita?",
            "a": "Un vídeo de hasta 5 minutos por búsqueda, una ranura de proceso y el mejor fotograma. Según el fabricante, no caduca."
          },
          {
            "q": "¿Cuánto cuesta Pro?",
            "a": "La página de precios mostraba «Price unavailable» (sin precio) el 2 de enero de 2027. El fabricante describe una licencia perpetua para una instalación activa con 12 meses de actualizaciones."
          },
          {
            "q": "¿En qué idiomas puedo usarlo?",
            "a": "La interfaz está en inglés y ruso. Según la guía, puedes escribir la consulta en lenguaje natural y la explicación se redacta en el mismo idioma."
          },
          {
            "q": "¿Puedo usar mi propio modelo?",
            "a": "Sí. La guía describe cómo importar un modelo de visión GGUF con su proyector mmproj."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "AI Agent Vision encaja con usuarios de Windows que tienen una tarjeta NVIDIA adecuada y quieren encontrar momentos en sus grabaciones sin sacar los vídeos del PC.",
          "Conviene tener en cuenta que es software propietario, que no había precio Pro publicado y que la licencia se comprueba en línea. Prueba primero la edición gratuita con un clip corto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto](https://oxsionsoft.com/ai-agent-vision.html) — funciones, requisitos y ediciones",
          "[Guía de usuario](https://oxsionsoft.com/ai-agent-vision-docs.html) — instalación, datos y límites",
          "[Pruebas de modelos](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — mediciones del propio fabricante",
          "[Política de privacidad](https://oxsionsoft.com/privacy-policy.html) — datos del servidor y responsable",
          "[Condiciones](https://oxsionsoft.com/terms.html) — licencia y responsable",
          "[Archivo instalador del 30 de diciembre de 2026](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — descarga"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Refto](/es/power-local-llm/refto-review) — una biblioteca multimedia con búsqueda local",
          "[Análisis de Omni](/es/power-local-llm/omni-review) — búsqueda de archivos en Mac",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-fr.webp",
    "title": "Avis AI Agent Vision : retrouvez des actions dans vos vidéos sur votre PC",
    "seoTitle": "AI Agent Vision : recherche vidéo locale par action",
    "intro": "AI Agent Vision est une application Windows d’OXSIONSOFT qui cherche des objets, des actions et des événements dans vos fichiers vidéo avec un modèle de vision exécuté sur votre carte NVIDIA. Cet avis détaille les prérequis, la version gratuite, les connexions en ligne et les limites.",
    "metaDescription": "AI Agent Vision fouille vos vidéos par description, image ou action avec un modèle local sous Windows. Prérequis, version gratuite et données.",
    "twitterDescription": "Avis AI Agent Vision : chercher objets et actions dans vos vidéos avec un modèle local. Non testé en pratique.",
    "audience": "Pour les utilisateurs Windows avec une carte NVIDIA qui veulent fouiller leurs vidéos sans les envoyer en ligne.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision avis",
    "targetKeywords": [
      "ai agent vision avis",
      "ai agent vision",
      "recherche vidéo ia locale",
      "chercher dans une vidéo",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Agent Vision retrouve des scènes dans vos vidéos à partir d’une description, d’une image de référence ou d’une action décrite, avec un modèle de vision sur votre propre PC.** Le logiciel est propriétaire, exige Windows et une carte NVIDIA avec au moins 6 Go de mémoire vidéo, et propose une version gratuite. Cet avis repose sur le site et le guide de l’éditeur ; nous n’avons pas testé l’application.",
    "quickAnswerTop": {
      "fr": {
        "question": "Mes vidéos quittent-elles mon ordinateur avec AI Agent Vision ?",
        "answer": "Non, selon le guide : vidéos, images de référence et requêtes sont traitées sur votre ordinateur. La connexion sert à télécharger le moteur et les modèles, à vérifier les mises à jour et à contrôler la licence.",
        "bullets": [
          "Windows 10 ou 11, 16 Go de RAM, NVIDIA RTX de 6 Go ou plus.",
          "Version gratuite : une vidéo de 5 minutes maximum par recherche.",
          "Aucun prix Pro n’était publié le 2 janvier 2027."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnement",
        "anchor": "what-it-does"
      },
      {
        "label": "Données et limites",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Vision est une application Windows qui cherche des objets, des actions et des événements dans vos vidéos avec un modèle de vision sur votre propre carte graphique."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez ce que vous cherchez, par exemple une personne qui descend d’un bus, et l’application examine des images de la vidéo puis montre la bonne."
          }
        ],
        "items": [
          "Recherche par texte, par image de référence ou par suite d’actions.",
          "La version gratuite traite une vidéo de 5 minutes maximum ; dossiers et rapports demandent Pro.",
          "L’application n’analyse que l’image : ni la parole ni les sons.",
          "Version 1.0.6 ; l’installateur sur le serveur officiel date du 30 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger AI Agent Vision",
        "content": [
          "**Téléchargez l’installateur Windows sur la page de l’éditeur.** Au premier lancement, l’application propose de télécharger le moteur llama.cpp, puis vous choisissez un modèle."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[Télécharger pour Windows](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Élément": "Guide",
            "Lien": "[Guide d’utilisation](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "Élément": "Confidentialité",
            "Lien": "[Politique de confidentialité](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions d’utilisation](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "L’installateur pèse environ 140 Mo. Selon le guide, les fichiers de modèle et leur projecteur d’image occupent en plus d’environ 2,9 à 20,3 Go."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Vérifiez votre carte graphique :** l’éditeur exige une NVIDIA RTX série 20 à 50 avec au moins 6 Go de mémoire vidéo. Les cartes AMD et Intel ne sont pas citées.",
          "**6 Go peuvent être justes :** le benchmark de l’éditeur relève des pics de 5,47 Gio en recherche par texte et 7,26 Gio en recherche par image avec le modèle ZwZ2 4B Q4, usage en arrière-plan compris.",
          "**La licence se vérifie en ligne :** selon le guide, une licence Pro vérifiée fonctionne hors ligne jusqu’à 72 heures après le dernier contrôle réussi.",
          "**Vérifiez les licences des modèles :** selon le guide, aucune licence n’est indiquée pour les poids ZoomGain, et Swift Qwen exige une licence entreprise écrite pour l’usage commercial par des sociétés dépassant 1 million de dollars de revenus.",
          "**Images de personnes :** assurez-vous d’avoir le droit d’analyser les enregistrements. Une ressemblance visuelle n’établit pas l’identité d’une personne."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "Critère": "Version",
            "AI Agent Vision": "1.0.6"
          },
          {
            "Critère": "Dernière mise à jour",
            "AI Agent Vision": "30 décembre 2026 (date de l’installateur)"
          },
          {
            "Critère": "Licence",
            "AI Agent Vision": "Propriétaire"
          },
          {
            "Critère": "Plateforme",
            "AI Agent Vision": "Windows 10 / 11 (64 bits)"
          },
          {
            "Critère": "Modèles d’IA",
            "AI Agent Vision": "Modèles de vision GGUF locaux"
          },
          {
            "Critère": "Prix",
            "AI Agent Vision": "Version gratuite ; Pro payante"
          },
          {
            "Critère": "Langues de l’interface",
            "AI Agent Vision": "Anglais, russe"
          },
          {
            "Critère": "Éditeur",
            "AI Agent Vision": "OXSIONSOFT, basé en Russie"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait AI Agent Vision",
        "content": [
          "**Vous choisissez une vidéo ou un dossier, décrivez ce que vous cherchez et lancez l’analyse.** L’application prélève des images à l’intervalle choisi et le modèle les compare à votre description.",
          "Elle cherche aussi à partir d’une photo ou d’une zone de celle-ci, et suit une action dans l’ordre, par exemple une porte de bus qui s’ouvre puis un passager qui sort.",
          "Formats pris en charge : MP4, MKV, MOV, AVI, WebM et M4V. Pro ajoute des dossiers jusqu’à 500 vidéos, quatre emplacements parallèles, une grille d’images et des rapports TXT ou HTML."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Données et limites",
        "content": [
          "**Selon le guide, la reconnaissance s’exécute sur votre ordinateur et les vidéos sources restent sur votre appareil.** PromptQuorum n’a pas examiné le trafic réseau."
        ],
        "items": [
          "Un événement bref peut tomber entre deux images examinées ; le flou ou un petit texte compliquent la reconnaissance.",
          "L’éditeur publie son propre comparatif de modèles, sans date de test ; nous ne l’avons pas reproduit.",
          "Nous n’avons trouvé aucune note de version et le guide affiche encore la version 1.0.5.",
          "Les conditions et la politique de confidentialité désignent un entrepreneur individuel établi en Russie comme exploitant."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision face aux alternatives",
        "content": [
          "Ces applications présentées sur le site cherchent aussi dans vos médias sur votre appareil."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "AI Agent Vision",
            "À choisir si": "Vous cherchez des actions dans des vidéos sous Windows",
            "Prix": "Gratuit limité ; Pro payant"
          },
          {
            "Outil": "[Refto](/fr/power-local-llm/refto-review)",
            "À choisir si": "Vous voulez une bibliothèque pour images, vidéos, PDF et pages web",
            "Prix": "Payant, essai gratuit"
          },
          {
            "Outil": "[Omni](/fr/power-local-llm/omni-review)",
            "À choisir si": "Vous êtes sur Mac et cherchez documents, photos, audio et vidéo",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Media Search](/fr/power-local-llm/media-search-review)",
            "À choisir si": "Vous voulez chercher des médias sur un téléphone Android",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles sont les limites de la version gratuite ?",
            "a": "Une vidéo de 5 minutes maximum par recherche, un seul emplacement de traitement et la meilleure image trouvée. Selon l’éditeur, elle n’expire pas."
          },
          {
            "q": "Combien coûte Pro ?",
            "a": "La page des tarifs affichait « Price unavailable » (prix non indiqué) le 2 janvier 2027. L’éditeur décrit une licence perpétuelle pour une installation active avec 12 mois de mises à jour."
          },
          {
            "q": "Quelles langues puis-je utiliser ?",
            "a": "L’interface existe en anglais et en russe. Selon le guide, la requête peut être écrite en langage naturel et l’explication est rédigée dans la même langue."
          },
          {
            "q": "Puis-je utiliser mon propre modèle ?",
            "a": "Oui. Le guide décrit l’import d’un modèle de vision GGUF avec son projecteur mmproj."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AI Agent Vision convient aux utilisateurs Windows équipés d’une carte NVIDIA adaptée qui veulent retrouver des moments dans leurs enregistrements en gardant les vidéos sur le PC.",
          "À prendre en compte : logiciel propriétaire, prix Pro non publié et vérification de licence en ligne. Essayez d’abord la version gratuite sur un court extrait."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit](https://oxsionsoft.com/ai-agent-vision.html) — fonctions, prérequis et éditions",
          "[Guide d’utilisation](https://oxsionsoft.com/ai-agent-vision-docs.html) — installation, données et limites",
          "[Benchmarks des modèles](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — mesures de l’éditeur",
          "[Politique de confidentialité](https://oxsionsoft.com/privacy-policy.html) — données serveur et exploitant",
          "[Conditions](https://oxsionsoft.com/terms.html) — licence et exploitant",
          "[Fichier d’installation du 30 décembre 2026](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — téléchargement"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Refto](/fr/power-local-llm/refto-review) — une médiathèque avec recherche locale",
          "[Avis Omni](/fr/power-local-llm/omni-review) — recherche de fichiers sur Mac",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-ja.webp",
    "title": "AI Agent Visionレビュー：自分のPCで動画内の動作を探せるアプリ",
    "seoTitle": "AI Agent Visionレビュー：ローカル動画検索",
    "intro": "AI Agent Visionは、OXSIONSOFTのWindowsアプリです。NVIDIAグラフィックボード上の画像モデルで、動画内の物体・動作・出来事を検索します。このレビューでは、必要な環境、無料版の範囲、通信の内容、制限を紹介します。",
    "metaDescription": "AI Agent Visionは、文章・画像・動作の指定で動画を検索するWindowsアプリ。画像モデルはPC内で動作します。必要な環境、無料版の制限、データの扱いを解説。",
    "twitterDescription": "AI Agent Visionレビュー：ローカルのモデルで動画内の物体や動作を検索。実機テストはしていません。",
    "audience": "動画をアップロードせずに自分のPCで検索したい、NVIDIA搭載Windowsの利用者向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision レビュー",
    "targetKeywords": [
      "ai agent vision レビュー",
      "ai agent vision",
      "ローカルai 動画検索",
      "動画 内容検索",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Agent Visionは、文章の説明、参照画像、動作の指定をもとに、自分のPC上の画像モデルで動画内の場面を探します。** ソースは非公開で、Windowsと6 GB以上のVRAMを持つNVIDIA製GPUが必要です。無料版があります。本レビューは開発元の公式サイトと利用ガイドに基づくもので、実際の動作確認はしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "AI Agent Visionを使うと動画はPCの外に送られますか？",
        "answer": "利用ガイドによると、送られません。動画、参照画像、検索文はPC内で処理されます。通信は、エンジンとモデルのダウンロード、更新確認、ライセンス確認に使われます。",
        "bullets": [
          "Windows 10/11、RAM 16 GB、VRAM 6 GB以上のNVIDIA RTX。",
          "無料版は1回の検索につき5分以内の動画1本。",
          "2027年1月2日時点でPro版の価格は公開されていません。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "ダウンロード",
        "anchor": "get-it"
      },
      {
        "label": "導入前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-it-does"
      },
      {
        "label": "データと制限",
        "anchor": "data-and-limits"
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
        "label": "まとめ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Visionは、自分のグラフィックボードで動く画像モデルを使い、動画内の物体・動作・出来事を探すWindowsアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "「バスから降りる人」のように探したい内容を入力すると、アプリが動画のコマを調べ、一致した場面を表示します。"
          }
        ],
        "items": [
          "文章、参照画像、動作の順序で検索できます。",
          "無料版は5分以内の動画1本まで。フォルダー検索とレポートはPro版です。",
          "解析するのは映像のみで、音声や効果音は認識しません。",
          "バージョンは1.0.6。公式サーバー上のインストーラーの日付は2026年12月30日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Agent Visionの入手",
        "content": [
          "**開発元のページからWindows用インストーラーをダウンロードします。** 初回起動時にllama.cppエンジンのダウンロードを案内され、その後モデルを選びます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[Windows版をダウンロード](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "項目": "利用ガイド",
            "リンク": "[利用ガイド](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "項目": "プライバシー",
            "リンク": "[プライバシーポリシー](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "インストーラーは約140 MBです。利用ガイドによると、モデルと画像プロジェクターのファイルにさらに約2.9～20.3 GB必要です。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "導入前の確認",
        "items": [
          "**GPUを確認：** 開発元はVRAM 6 GB以上のNVIDIA RTX 20～50シリーズを必須としています。AMDやIntelのGPUは記載されていません。",
          "**6 GBでは余裕が少ない場合：** 開発元のベンチマークでは、ZwZ2 4B Q4モデルのVRAM使用量のピークは、文章検索で5.47 GiB、画像検索で7.26 GiBでした（バックグラウンド使用分を含む）。",
          "**ライセンス確認は通信が必要：** 利用ガイドによると、確認済みのProライセンスは、最後の確認成功から最大72時間オフラインで使えます。",
          "**モデルのライセンスを確認：** 利用ガイドによると、ZoomGainの重みはライセンスの記載がなく、Swift Qwenは売上が100万米ドルを超える企業の商用利用に書面のエンタープライズライセンスを求めます。",
          "**人物が映る映像：** 解析してよい映像かを確認してください。見た目が一致しても、その人物の身元が分かるわけではありません。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "属性",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "属性": "バージョン",
            "AI Agent Vision": "1.0.6"
          },
          {
            "属性": "最終更新日",
            "AI Agent Vision": "2026年12月30日（インストーラーの日付）"
          },
          {
            "属性": "ライセンス",
            "AI Agent Vision": "プロプライエタリ"
          },
          {
            "属性": "対応環境",
            "AI Agent Vision": "Windows 10 / 11（64ビット）"
          },
          {
            "属性": "AIモデル",
            "AI Agent Vision": "ローカルのGGUF画像モデル"
          },
          {
            "属性": "価格",
            "AI Agent Vision": "無料版あり・Pro版は有料"
          },
          {
            "属性": "画面の言語",
            "AI Agent Vision": "英語、ロシア語"
          },
          {
            "属性": "提供元",
            "AI Agent Vision": "OXSIONSOFT（ロシア拠点）"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "AI Agent Visionでできること",
        "content": [
          "**動画またはフォルダーを選び、探したい内容を入力して解析を始めます。** アプリは設定した間隔でコマを取り出し、モデルが説明と照らし合わせます。",
          "写真やその一部を手がかりに探すこともでき、「バスの扉が開き、乗客が降りる」のような順序のある動作も追えます。",
          "対応形式はMP4、MKV、MOV、AVI、WebM、M4Vです。Pro版では最大500本のフォルダー検索、最大4スロットの並列処理、コマ一覧、TXT/HTMLレポートが使えます。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "データと制限",
        "content": [
          "**利用ガイドによると、認識はPC上で実行され、元の動画は端末に残ります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "短い出来事は調べるコマの間に入ることがあり、ぼけや小さな文字は認識を難しくします。",
          "開発元は独自のモデル比較を公開していますが、測定日の記載はなく、当サイトは再現していません。",
          "リリースノートは見つからず、利用ガイドの表記はまだ1.0.5です。",
          "利用規約とプライバシーポリシーには、運営者としてロシアを拠点とする個人事業主が記載されています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Visionと代替アプリ",
        "content": [
          "当サイトでレビューした次のアプリも、自分の端末上で手元のメディアを検索します。"
        ],
        "columns": [
          "ツール",
          "向いている人",
          "価格"
        ],
        "rows": [
          {
            "ツール": "AI Agent Vision",
            "向いている人": "Windowsで動画内の動作を探したい人",
            "価格": "無料版あり・Proは有料"
          },
          {
            "ツール": "[Refto](/ja/power-local-llm/refto-review)",
            "向いている人": "画像、動画、PDF、Webページを1つにまとめたい人",
            "価格": "有料（試用あり）"
          },
          {
            "ツール": "[Omni](/ja/power-local-llm/omni-review)",
            "向いている人": "Macで文書、写真、音声、動画を検索したい人",
            "価格": "無料"
          },
          {
            "ツール": "[Media Search](/ja/power-local-llm/media-search-review)",
            "向いている人": "Androidスマホ内のメディアを検索したい人",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料版の制限は何ですか？",
            "a": "1回の検索で5分以内の動画1本、処理スロット1つ、最も一致した1コマです。開発元によると無料版に期限はありません。"
          },
          {
            "q": "Pro版はいくらですか？",
            "a": "2027年1月2日に確認した価格ページは「Price unavailable」（価格の記載なし）でした。開発元は、1台の有効インストールに使える永続ライセンスで、12か月の更新が付くと説明しています。"
          },
          {
            "q": "日本語で使えますか？",
            "a": "画面は英語とロシア語で、日本語表示はありません。利用ガイドによると検索文は自然な言葉で書け、説明は検索文と同じ言語で出力されます。"
          },
          {
            "q": "自分のモデルは使えますか？",
            "a": "はい。利用ガイドに、GGUF形式の画像モデルとmmprojプロジェクターを読み込む手順があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": [
          "AI Agent Visionは、対応するNVIDIA製GPUを持ち、動画をPCに置いたまま映像内の場面を探したいWindows利用者に向いています。",
          "検討すべき点は、ソース非公開であること、Pro版の価格が公開されていないこと、ライセンス確認に通信が必要なことです。まず無料版を短い動画で試してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[製品ページ](https://oxsionsoft.com/ai-agent-vision.html) — 機能、動作環境、版の違い",
          "[利用ガイド](https://oxsionsoft.com/ai-agent-vision-docs.html) — 導入、データの扱い、制限",
          "[モデルのベンチマーク](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — 開発元による測定",
          "[プライバシーポリシー](https://oxsionsoft.com/privacy-policy.html) — サーバーのデータと運営者",
          "[利用規約](https://oxsionsoft.com/terms.html) — ライセンスと運営者",
          "[2026年12月30日付のインストーラー](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — ダウンロード"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Reftoレビュー](/ja/power-local-llm/refto-review) — ローカル検索できるメディアライブラリ",
          "[Omniレビュー](/ja/power-local-llm/omni-review) — Mac向けの端末内ファイル検索",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-pt.webp",
    "title": "AI Agent Vision: encontre ações nos seus vídeos no seu próprio PC",
    "seoTitle": "Análise do AI Agent Vision: busca local em vídeo",
    "intro": "O AI Agent Vision é um aplicativo Windows da OXSIONSOFT que procura objetos, ações e eventos em arquivos de vídeo com um modelo de visão rodando na sua placa NVIDIA. Esta análise cobre os requisitos, a edição gratuita, o que vai para a internet e os limites.",
    "metaDescription": "O AI Agent Vision pesquisa vídeos por descrição, imagem ou ação com um modelo local no Windows. Requisitos, limites gratuitos e uso de dados.",
    "twitterDescription": "AI Agent Vision: procure objetos e ações nos seus vídeos com um modelo local. Sem teste prático.",
    "audience": "Para usuários de Windows com placa NVIDIA que querem pesquisar os próprios vídeos sem enviá-los.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision análise",
    "targetKeywords": [
      "ai agent vision análise",
      "ai agent vision",
      "busca em vídeo com ia local",
      "pesquisar vídeo por descrição",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O AI Agent Vision encontra cenas nos seus vídeos a partir de uma descrição, de uma imagem de referência ou de uma ação descrita, com um modelo de visão no seu próprio PC.** É um software proprietário, exige Windows e uma placa NVIDIA com pelo menos 6 GB de memória de vídeo, e tem edição gratuita. Esta análise se baseia no site e no guia do fabricante; não testamos o aplicativo.",
    "quickAnswerTop": {
      "pt": {
        "question": "Meus vídeos saem do computador com o AI Agent Vision?",
        "answer": "Não, segundo o guia: vídeos, imagens de amostra e consultas são processados no seu computador. A conexão serve para baixar o motor e os modelos, verificar atualizações e validar a licença.",
        "bullets": [
          "Windows 10 ou 11, 16 GB de RAM, NVIDIA RTX de 6 GB ou mais.",
          "Edição gratuita: um vídeo de até 5 minutos por busca.",
          "Em 2 de janeiro de 2027 não havia preço Pro publicado."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-it-does"
      },
      {
        "label": "Dados e limites",
        "anchor": "data-and-limits"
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
        "label": "Leia também",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O AI Agent Vision é um aplicativo Windows que procura objetos, ações e eventos nos seus vídeos com um modelo de visão na sua própria placa de vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve o que procura, como uma pessoa descendo de um ônibus, e o aplicativo analisa quadros do vídeo e mostra o que corresponde."
          }
        ],
        "items": [
          "Busca por texto, por imagem de referência ou por sequência de ações.",
          "A edição gratuita processa um vídeo de até 5 minutos; pastas e relatórios exigem o Pro.",
          "Ele analisa apenas imagens: não reconhece fala nem outros sons.",
          "Versão 1.0.6; o instalador no servidor oficial é datado de 30 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o AI Agent Vision",
        "content": [
          "**Baixe o instalador para Windows na página do fabricante.** Na primeira execução o aplicativo oferece baixar o motor llama.cpp; depois você escolhe um modelo."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Item": "Página de download",
            "Link": "[Baixar para Windows](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "Item": "Guia",
            "Link": "[Guia do usuário](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "Item": "Privacidade",
            "Link": "[Política de privacidade](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos de uso](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "O instalador tem cerca de 140 MB. Segundo o guia, os arquivos do modelo e o projetor de imagem ocupam mais cerca de 2.9 a 20.3 GB."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Confira sua placa de vídeo:** o fabricante exige uma NVIDIA RTX das séries 20 a 50 com pelo menos 6 GB de memória de vídeo. Placas AMD e Intel não são citadas.",
          "**6 GB podem ficar apertados:** o benchmark do fabricante registrou picos de 5.47 GiB em buscas por texto e 7.26 GiB em buscas por imagem com o modelo ZwZ2 4B Q4, incluindo o uso em segundo plano.",
          "**A licença é verificada online:** segundo o guia, uma licença Pro verificada funciona offline por até 72 horas após a última verificação bem-sucedida.",
          "**Confira as licenças dos modelos:** segundo o guia, não há licença informada para os pesos ZoomGain, e o Swift Qwen exige uma licença empresarial por escrito para uso comercial por empresas com receita acima de 1 milhão de dólares.",
          "**Imagens de pessoas:** verifique se você pode analisar as gravações. Uma semelhança visual não estabelece a identidade de ninguém."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Item avaliado",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "Item avaliado": "Versão",
            "AI Agent Vision": "1.0.6"
          },
          {
            "Item avaliado": "Última atualização",
            "AI Agent Vision": "30 de dezembro de 2026 (data do instalador)"
          },
          {
            "Item avaliado": "Licença",
            "AI Agent Vision": "Proprietária"
          },
          {
            "Item avaliado": "Plataforma",
            "AI Agent Vision": "Windows 10 / 11 (64 bits)"
          },
          {
            "Item avaliado": "Modelos de IA",
            "AI Agent Vision": "Modelos de visão GGUF locais"
          },
          {
            "Item avaliado": "Preço",
            "AI Agent Vision": "Edição gratuita; Pro pago"
          },
          {
            "Item avaliado": "Idiomas da interface",
            "AI Agent Vision": "Inglês, russo"
          },
          {
            "Item avaliado": "Empresa",
            "AI Agent Vision": "OXSIONSOFT, sediada na Rússia"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o AI Agent Vision faz",
        "content": [
          "**Você escolhe um vídeo ou uma pasta, descreve o que quer encontrar e inicia a análise.** O aplicativo extrai quadros no intervalo definido e o modelo os compara com sua descrição.",
          "Ele também busca a partir de uma foto ou de parte dela e acompanha uma ação em ordem, como a porta de um ônibus que abre e um passageiro que desce.",
          "Aceita MP4, MKV, MOV, AVI, WebM e M4V. O Pro adiciona pastas com até 500 vídeos, até quatro slots paralelos, uma grade de quadros e relatórios em TXT ou HTML."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Dados e limites",
        "content": [
          "**Segundo o guia, o reconhecimento roda no seu computador e os vídeos de origem ficam no seu aparelho.** A PromptQuorum não analisou o tráfego de rede."
        ],
        "items": [
          "Um evento curto pode cair entre os quadros analisados; desfoque ou texto pequeno dificultam o reconhecimento.",
          "O fabricante publica a própria comparação de modelos, sem data de teste; não a repetimos.",
          "Não encontramos notas de versão e o guia ainda mostra a versão 1.0.5.",
          "Os termos e a política de privacidade apontam um empresário individual sediado na Rússia como operador."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision e as alternativas",
        "content": [
          "Estes aplicativos analisados no site também pesquisam suas mídias no próprio aparelho."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "AI Agent Vision",
            "Escolha se": "Quer procurar ações em vídeos no Windows",
            "Preço": "Grátis limitado; Pro pago"
          },
          {
            "Ferramenta": "[Refto](/pt/power-local-llm/refto-review)",
            "Escolha se": "Quer uma biblioteca para imagens, vídeos, PDFs e páginas web",
            "Preço": "Pago, com teste grátis"
          },
          {
            "Ferramenta": "[Omni](/pt/power-local-llm/omni-review)",
            "Escolha se": "Usa Mac e pesquisa documentos, fotos, áudio e vídeo",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Media Search](/pt/power-local-llm/media-search-review)",
            "Escolha se": "Quer pesquisar mídias em um celular Android",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais são os limites da edição gratuita?",
            "a": "Um vídeo de até 5 minutos por busca, um slot de processamento e o melhor quadro encontrado. Segundo o fabricante, ela não expira."
          },
          {
            "q": "Quanto custa o Pro?",
            "a": "A página de preços mostrava “Price unavailable” (sem preço) em 2 de janeiro de 2027. O fabricante descreve uma licença vitalícia para uma instalação ativa com 12 meses de atualizações."
          },
          {
            "q": "Em quais idiomas posso usar?",
            "a": "A interface está em inglês e russo. Segundo o guia, você pode escrever a consulta em linguagem natural e a explicação sai no mesmo idioma."
          },
          {
            "q": "Posso usar meu próprio modelo?",
            "a": "Sim. O guia descreve a importação de um modelo de visão GGUF com o projetor mmproj."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O AI Agent Vision serve a usuários de Windows com uma placa NVIDIA adequada que querem encontrar momentos nas próprias gravações mantendo os vídeos no PC.",
          "Pese estes pontos: é software proprietário, não havia preço Pro publicado e a licença é verificada online. Teste primeiro a edição gratuita com um trecho curto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto](https://oxsionsoft.com/ai-agent-vision.html) — recursos, requisitos e edições",
          "[Guia do usuário](https://oxsionsoft.com/ai-agent-vision-docs.html) — instalação, dados e limites",
          "[Benchmarks de modelos](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — medições do próprio fabricante",
          "[Política de privacidade](https://oxsionsoft.com/privacy-policy.html) — dados do servidor e operador",
          "[Termos](https://oxsionsoft.com/terms.html) — licença e operador",
          "[Arquivo instalador de 30 de dezembro de 2026](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — download"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Refto](/pt/power-local-llm/refto-review) — uma biblioteca de mídia com busca local",
          "[Análise do Omni](/pt/power-local-llm/omni-review) — busca de arquivos no Mac",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-ar.webp",
    "title": "مراجعة AI Agent Vision: اعثر على الأحداث في مقاطعك على حاسوبك",
    "seoTitle": "مراجعة AI Agent Vision: بحث محلي داخل الفيديو",
    "intro": "AI Agent Vision تطبيق لنظام Windows من OXSIONSOFT يبحث في ملفات الفيديو عن الأشياء والأفعال والأحداث بنموذج رؤية يعمل على بطاقة NVIDIA لديك. تتناول هذه المراجعة المتطلبات والنسخة المجانية وما يتصل بالإنترنت والقيود.",
    "metaDescription": "يبحث AI Agent Vision في الفيديو بالوصف أو الصورة أو الحدث بنموذج محلي على Windows. المتطلبات وحدود النسخة المجانية وحركة البيانات والنماذج.",
    "twitterDescription": "مراجعة AI Agent Vision: ابحث عن الأشياء والأفعال في مقاطعك بنموذج محلي. دون تجربة عملية.",
    "audience": "لمستخدمي Windows ببطاقة NVIDIA الذين يريدون البحث في مقاطعهم دون رفعها.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ai agent vision",
    "targetKeywords": [
      "مراجعة ai agent vision",
      "ai agent vision",
      "بحث فيديو بالذكاء الاصطناعي المحلي",
      "البحث داخل الفيديو",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يعثر AI Agent Vision على المشاهد في ملفات الفيديو انطلاقًا من وصف نصي أو صورة مرجعية أو فعل موصوف، بنموذج رؤية يعمل على حاسوبك.** البرنامج مغلق المصدر، ويتطلب Windows وبطاقة NVIDIA بذاكرة فيديو لا تقل عن 6 GB، وله نسخة مجانية. تستند هذه المراجعة إلى موقع المطوّر ودليله، ولم نجرّب التطبيق.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تغادر مقاطع الفيديو حاسوبي مع AI Agent Vision؟",
        "answer": "لا، بحسب دليل المستخدم: تُعالج المقاطع والصور المرجعية وعبارات البحث على حاسوبك. يُستخدم الإنترنت لتنزيل المحرك والنماذج وفحص التحديثات والتحقق من الترخيص.",
        "bullets": [
          "Windows 10 أو 11، وذاكرة 16 GB، وبطاقة NVIDIA RTX بسعة 6 GB أو أكثر.",
          "النسخة المجانية: مقطع واحد لا يتجاوز 5 دقائق في كل بحث.",
          "لم يكن سعر نسخة Pro منشورًا في 2 يناير 2027."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-it-does"
      },
      {
        "label": "البيانات والقيود",
        "anchor": "data-and-limits"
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Vision تطبيق لنظام Windows يبحث في مقاطعك عن الأشياء والأفعال والأحداث بنموذج رؤية يعمل على بطاقة الرسوميات لديك."
          },
          {
            "type": "plain-terms",
            "text": "تكتب ما تبحث عنه، مثل شخص ينزل من حافلة، فيفحص التطبيق لقطات من المقطع ويعرض اللقطة المطابقة."
          }
        ],
        "items": [
          "البحث بالنص أو بصورة مرجعية أو بتسلسل أفعال.",
          "النسخة المجانية تعالج مقطعًا لا يتجاوز 5 دقائق؛ أما المجلدات والتقارير فتتطلب Pro.",
          "يحلل الصورة فقط، ولا يتعرف على الكلام أو الأصوات.",
          "الإصدار 1.0.6، وملف التثبيت على الخادم الرسمي مؤرخ في 30 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل AI Agent Vision",
        "content": [
          "**نزّل مثبّت Windows من صفحة المطوّر.** عند التشغيل الأول يعرض التطبيق تنزيل محرك llama.cpp، ثم تختار نموذجًا."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[الموقع الرسمي](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "العنصر": "صفحة التنزيل",
            "الرابط": "[تنزيل لنظام Windows](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "العنصر": "دليل المستخدم",
            "الرابط": "[دليل المستخدم](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "العنصر": "الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[شروط الاستخدام](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "حجم المثبّت نحو 140 MB. وبحسب الدليل تشغل ملفات النموذج مع مُسقِط الصور نحو 2.9 إلى 20.3 GB إضافية."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تحقق من بطاقتك:** يشترط المطوّر بطاقة NVIDIA RTX من الفئات 20 إلى 50 بذاكرة فيديو لا تقل عن 6 GB. لا تُذكر بطاقات AMD أو Intel.",
          "**قد تكون 6 GB ضيقة:** سجّل اختبار المطوّر مع نموذج ZwZ2 4B Q4 ذروة 5.47 GiB في البحث النصي و7.26 GiB في البحث بالصورة، بما فيها استهلاك الخلفية.",
          "**التحقق من الترخيص عبر الإنترنت:** بحسب الدليل يظل ترخيص Pro المتحقق منه يعمل دون اتصال حتى 72 ساعة بعد آخر تحقق ناجح.",
          "**راجع تراخيص النماذج:** بحسب الدليل لا يوجد ترخيص مذكور لأوزان ZoomGain، ويشترط Swift Qwen ترخيص مؤسسات مكتوبًا للاستخدام التجاري في الشركات التي يتجاوز دخلها مليون دولار.",
          "**مقاطع تظهر فيها أشخاص:** تأكد من أن لك حق تحليل التسجيلات. التشابه البصري لا يثبت هوية أحد."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "AI Agent Vision": "1.0.6"
          },
          {
            "الخاصية": "آخر تحديث",
            "AI Agent Vision": "30 ديسمبر 2026 (تاريخ ملف التثبيت)"
          },
          {
            "الخاصية": "الترخيص",
            "AI Agent Vision": "مملوك (مغلق المصدر)"
          },
          {
            "الخاصية": "المنصة",
            "AI Agent Vision": "Windows 10 / 11 (64 بت)"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي",
            "AI Agent Vision": "نماذج رؤية GGUF محلية"
          },
          {
            "الخاصية": "السعر",
            "AI Agent Vision": "نسخة مجانية؛ Pro مدفوعة"
          },
          {
            "الخاصية": "لغات الواجهة",
            "AI Agent Vision": "الإنجليزية والروسية"
          },
          {
            "الخاصية": "الشركة",
            "AI Agent Vision": "OXSIONSOFT، مقرها روسيا"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل AI Agent Vision",
        "content": [
          "**تختار مقطعًا أو مجلدًا، وتصف ما تريد العثور عليه، ثم تبدأ التحليل.** يأخذ التطبيق لقطات على فترات تحددها، ويقارنها النموذج بوصفك.",
          "ويمكنه البحث انطلاقًا من صورة أو جزء منها، وتتبع فعل بالترتيب، مثل انفتاح باب الحافلة ثم خروج راكب.",
          "الصيغ المدعومة MP4 وMKV وMOV وAVI وWebM وM4V. تضيف Pro مجلدات حتى 500 مقطع، وحتى أربع فتحات متوازية، وشبكة لقطات، وتقارير TXT أو HTML."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "البيانات والقيود",
        "content": [
          "**بحسب الدليل يجري التعرف على حاسوبك وتبقى المقاطع الأصلية على جهازك.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "قد يقع حدث قصير بين اللقطات المفحوصة، ويصعّب التشويش أو النص الصغير التعرف.",
          "ينشر المطوّر مقارنته الخاصة بين النماذج دون تاريخ للاختبار، ولم نُعد تنفيذها.",
          "لم نجد ملاحظات إصدار، وما زال الدليل يعرض الإصدار 1.0.5.",
          "تذكر الشروط وسياسة الخصوصية أن المشغّل رائد أعمال فردي مقره روسيا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision مقارنةً بالبدائل",
        "content": [
          "هذه التطبيقات التي راجعناها تبحث أيضًا في وسائطك على جهازك."
        ],
        "columns": [
          "الأداة",
          "تناسبك إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "AI Agent Vision",
            "تناسبك إذا": "أردت البحث عن أفعال في مقاطع على Windows",
            "السعر": "نسخة مجانية؛ Pro مدفوعة"
          },
          {
            "الأداة": "[Refto](/ar/power-local-llm/refto-review)",
            "تناسبك إذا": "أردت مكتبة واحدة للصور والفيديو وملفات PDF وصفحات الويب",
            "السعر": "مدفوع مع تجربة مجانية"
          },
          {
            "الأداة": "[Omni](/ar/power-local-llm/omni-review)",
            "تناسبك إذا": "كنت تستخدم Mac وتبحث في المستندات والصور والصوت والفيديو",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Media Search](/ar/power-local-llm/media-search-review)",
            "تناسبك إذا": "أردت البحث في وسائط هاتف Android",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما حدود النسخة المجانية؟",
            "a": "مقطع واحد لا يتجاوز 5 دقائق في كل بحث، وفتحة معالجة واحدة، وأفضل لقطة مطابقة. وبحسب المطوّر لا تنتهي صلاحيتها."
          },
          {
            "q": "كم سعر Pro؟",
            "a": "أظهرت صفحة الأسعار «Price unavailable» (بلا سعر) في 2 يناير 2027. ويصف المطوّر ترخيصًا دائمًا لتثبيت نشط واحد مع 12 شهرًا من التحديثات."
          },
          {
            "q": "ما اللغات التي يمكنني استخدامها؟",
            "a": "الواجهة بالإنجليزية والروسية. وبحسب الدليل يمكنك كتابة البحث بلغة طبيعية، ويُكتب الشرح باللغة نفسها."
          },
          {
            "q": "هل يمكنني استخدام نموذجي الخاص؟",
            "a": "نعم. يشرح الدليل استيراد نموذج رؤية بصيغة GGUF مع مُسقِط mmproj."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب AI Agent Vision مستخدمي Windows ذوي بطاقة NVIDIA ملائمة ممن يريدون العثور على لحظات في تسجيلاتهم مع إبقاء المقاطع على الحاسوب.",
          "ما ينبغي موازنته: البرنامج مغلق المصدر، وسعر Pro غير منشور، والتحقق من الترخيص يحتاج إلى الإنترنت. جرّب النسخة المجانية أولًا على مقطع قصير."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المنتج](https://oxsionsoft.com/ai-agent-vision.html) — الميزات والمتطلبات والنسخ",
          "[دليل المستخدم](https://oxsionsoft.com/ai-agent-vision-docs.html) — الإعداد واستخدام البيانات والقيود",
          "[اختبارات النماذج](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — قياسات المطوّر نفسه",
          "[سياسة الخصوصية](https://oxsionsoft.com/privacy-policy.html) — بيانات الخادم والمشغّل",
          "[الشروط](https://oxsionsoft.com/terms.html) — الترخيص والمشغّل",
          "[ملف التثبيت المؤرخ 30 ديسمبر 2026](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — التنزيل"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Refto](/ar/power-local-llm/refto-review) — مكتبة وسائط ببحث محلي",
          "[مراجعة Omni](/ar/power-local-llm/omni-review) — بحث في الملفات على Mac",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-zh.webp",
    "title": "AI Agent Vision 评测：在自己的电脑上查找视频中的动作",
    "seoTitle": "AI Agent Vision 评测：本地视频内容搜索",
    "intro": "AI Agent Vision 是 OXSIONSOFT 推出的 Windows 应用，利用运行在 NVIDIA 显卡上的视觉模型，在视频文件中查找物体、动作和事件。本文介绍配置要求、免费版范围、联网情况和使用限制。",
    "metaDescription": "AI Agent Vision 是一款 Windows 应用，可按文字描述、参考图片或动作搜索视频，视觉模型在本机运行。本文说明配置要求、免费版限制、数据去向和可用模型。",
    "twitterDescription": "AI Agent Vision 评测：用本地模型在视频中查找物体和动作。未经实机测试。",
    "audience": "适合配备 NVIDIA 显卡、希望不上传视频就能搜索内容的 Windows 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision 评测",
    "targetKeywords": [
      "ai agent vision 评测",
      "ai agent vision",
      "本地ai视频搜索",
      "按内容搜索视频",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Agent Vision 可根据文字描述、参考图片或动作描述，用运行在你电脑上的视觉模型找出视频中的场景。** 它不开源，需要 Windows 和至少 6 GB 显存的 NVIDIA 显卡，并提供免费版。本评测依据开发商官网和用户指南撰写，我们没有实际测试该应用。",
    "quickAnswerTop": {
      "zh": {
        "question": "使用 AI Agent Vision 时，视频会离开我的电脑吗？",
        "answer": "用户指南称不会：视频、参考图片和搜索内容都在本机处理。联网用于下载引擎和模型、检查更新以及验证许可证。",
        "bullets": [
          "Windows 10 或 11、16 GB 内存、6 GB 以上显存的 NVIDIA RTX。",
          "免费版每次搜索一个不超过 5 分钟的视频。",
          "截至 2027年1月2日，官网未公布 Pro 版价格。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "下载",
        "anchor": "get-it"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-it-does"
      },
      {
        "label": "数据与限制",
        "anchor": "data-and-limits"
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
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "延伸阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Vision 是一款 Windows 应用，用运行在本机显卡上的视觉模型在视频中查找物体、动作和事件。"
          },
          {
            "type": "plain-terms",
            "text": "你输入想找的内容，例如“有人从公交车上下来”，应用会逐帧抽查视频并显示匹配的画面。"
          }
        ],
        "items": [
          "支持按文字、参考图片或动作顺序搜索。",
          "免费版处理一个不超过 5 分钟的视频；文件夹搜索和报告需要 Pro 版。",
          "只分析画面，不识别语音或其他声音。",
          "版本 1.0.6；官方服务器上安装程序的日期为 2026年12月30日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 AI Agent Vision",
        "content": [
          "**从开发商页面下载 Windows 安装程序。** 首次启动时应用会提示下载 llama.cpp 引擎，之后再选择模型。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官方网站](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "项目": "下载页面",
            "链接": "[下载 Windows 版](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "项目": "用户指南",
            "链接": "[用户指南](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "项目": "使用条款",
            "链接": "[使用条款](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "安装程序约 140 MB。用户指南称，模型文件及图像投影器另需约 2.9 至 20.3 GB 空间。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**先确认显卡：** 开发商要求 NVIDIA RTX 20 至 50 系列、显存至少 6 GB。未列出 AMD 和 Intel 显卡。",
          "**6 GB 可能偏紧：** 开发商的基准测试中，ZwZ2 4B Q4 模型的显存峰值在文字搜索时为 5.47 GiB，图片搜索时为 7.26 GiB（含后台占用）。",
          "**许可证需联网验证：** 用户指南称，已验证的 Pro 许可证在最后一次验证成功后最多可离线使用 72 小时。",
          "**留意模型许可证：** 用户指南称 ZoomGain 模型权重未注明许可证；Swift Qwen 要求年收入超过 100 万美元的企业在商用时取得书面企业许可。",
          "**涉及人物的录像：** 请确认你有权分析这些录像。画面相似并不能确定某人的身份。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "项目": "版本",
            "AI Agent Vision": "1.0.6"
          },
          {
            "项目": "最后更新",
            "AI Agent Vision": "2026年12月30日（安装程序日期）"
          },
          {
            "项目": "许可证",
            "AI Agent Vision": "专有软件"
          },
          {
            "项目": "支持平台",
            "AI Agent Vision": "Windows 10 / 11（64 位）"
          },
          {
            "项目": "AI 模型",
            "AI Agent Vision": "本地 GGUF 视觉模型"
          },
          {
            "项目": "价格",
            "AI Agent Vision": "有免费版；Pro 版付费"
          },
          {
            "项目": "界面语言",
            "AI Agent Vision": "英语、俄语"
          },
          {
            "项目": "开发商",
            "AI Agent Vision": "OXSIONSOFT，位于俄罗斯"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "AI Agent Vision 能做什么",
        "content": [
          "**选择一个视频或文件夹，描述要找的内容，然后开始分析。** 应用按你设定的间隔抽取画面，由模型与描述逐一比对。",
          "它还能根据照片或照片中的局部区域搜索，并按顺序追踪动作，例如公交车门打开、随后乘客下车。",
          "支持 MP4、MKV、MOV、AVI、WebM 和 M4V。Pro 版增加最多 500 个视频的文件夹搜索、最多四个并行槽位、匹配画面网格以及 TXT 或 HTML 报告。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "数据与限制",
        "content": [
          "**用户指南称识别在本机运行，原始视频保留在你的设备上。** PromptQuorum 未检查其网络通信。"
        ],
        "items": [
          "短暂事件可能恰好落在抽查画面之间，模糊或细小文字会增加识别难度。",
          "开发商公布了自己的模型对比结果，但未注明测试日期，我们也未复测。",
          "我们未找到更新日志，用户指南仍显示 1.0.5 版。",
          "使用条款和隐私政策显示，运营方为一名位于俄罗斯的个体经营者。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision 与替代方案",
        "content": [
          "以下本站介绍过的应用同样在自己的设备上搜索本地媒体文件。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "AI Agent Vision",
            "适合场景": "想在 Windows 上查找视频中的动作",
            "价格": "有免费版；Pro 付费"
          },
          {
            "工具": "[Refto](/zh/power-local-llm/refto-review)",
            "适合场景": "想用一个库管理图片、视频、PDF 和网页",
            "价格": "付费，可试用"
          },
          {
            "工具": "[Omni](/zh/power-local-llm/omni-review)",
            "适合场景": "使用 Mac，搜索文档、照片、音频和视频",
            "价格": "免费"
          },
          {
            "工具": "[Media Search](/zh/power-local-llm/media-search-review)",
            "适合场景": "想搜索安卓手机上的媒体文件",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "免费版有哪些限制？",
            "a": "每次搜索一个不超过 5 分钟的视频，一个处理槽位，只给出最佳匹配画面。开发商称免费版不会过期。"
          },
          {
            "q": "Pro 版多少钱？",
            "a": "2027年1月2日查看时，价格页面显示“Price unavailable”（未标价）。开发商称其为永久许可证，限一台激活设备，含 12 个月更新。"
          },
          {
            "q": "可以用中文搜索吗？",
            "a": "界面只有英语和俄语。用户指南称搜索内容可用自然语言书写，说明文字会使用与搜索内容相同的语言。"
          },
          {
            "q": "能使用自己的模型吗？",
            "a": "可以。用户指南介绍了导入 GGUF 视觉模型及其 mmproj 投影器的方法。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "AI Agent Vision 适合拥有合适 NVIDIA 显卡、希望在不移出视频的情况下查找录像片段的 Windows 用户。",
          "需要权衡的是：软件不开源、Pro 版价格未公布、许可证验证需要联网。建议先用免费版试一段短视频。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[产品页面](https://oxsionsoft.com/ai-agent-vision.html) — 功能、配置要求与版本",
          "[用户指南](https://oxsionsoft.com/ai-agent-vision-docs.html) — 安装、数据使用与限制",
          "[模型基准测试](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — 开发商自行测量的数据",
          "[隐私政策](https://oxsionsoft.com/privacy-policy.html) — 服务器数据与运营方",
          "[使用条款](https://oxsionsoft.com/terms.html) — 许可与运营方",
          "[2026年12月30日的安装程序](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — 下载"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Refto 评测](/zh/power-local-llm/refto-review) — 支持本地搜索的媒体库",
          "[Omni 评测](/zh/power-local-llm/omni-review) — Mac 本地文件搜索",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ai-agent-vision-review-hero-ko.webp",
    "title": "AI Agent Vision 리뷰: 내 PC에서 영상 속 동작을 찾는 앱",
    "seoTitle": "AI Agent Vision 리뷰: 로컬 영상 검색",
    "intro": "AI Agent Vision은 OXSIONSOFT가 만든 Windows 앱으로, NVIDIA 그래픽카드에서 실행되는 비전 모델로 영상 파일 속 사물·동작·사건을 검색합니다. 이 리뷰에서는 요구 사양, 무료 버전의 범위, 인터넷 연결 내용, 한계를 다룹니다.",
    "metaDescription": "AI Agent Vision은 설명, 이미지, 동작으로 영상을 검색하는 Windows 앱입니다. 비전 모델은 PC에서 실행됩니다. 사양, 무료 제한, 데이터 흐름을 정리했습니다.",
    "twitterDescription": "AI Agent Vision 리뷰: 로컬 모델로 영상 속 사물과 동작 검색. 실사용 테스트는 하지 않았습니다.",
    "audience": "영상을 업로드하지 않고 검색하려는 NVIDIA 그래픽카드 Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai agent vision 리뷰",
    "targetKeywords": [
      "ai agent vision 리뷰",
      "ai agent vision",
      "로컬 ai 영상 검색",
      "영상 내용 검색",
      "oxsionsoft"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Agent Vision은 글 설명, 참조 이미지, 동작 설명을 바탕으로 내 PC의 비전 모델을 사용해 영상 속 장면을 찾습니다.** 소스가 공개되지 않은 프로그램이며, Windows와 VRAM 6 GB 이상의 NVIDIA 그래픽카드가 필요하고 무료 버전이 있습니다. 이 리뷰는 개발사 웹사이트와 사용 설명서를 근거로 하며, 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AI Agent Vision을 쓰면 영상이 PC 밖으로 나가나요?",
        "answer": "사용 설명서에 따르면 나가지 않습니다. 영상, 참조 이미지, 검색어는 PC에서 처리됩니다. 인터넷은 엔진과 모델 다운로드, 업데이트 확인, 라이선스 확인에 사용됩니다.",
        "bullets": [
          "Windows 10/11, RAM 16 GB, VRAM 6 GB 이상의 NVIDIA RTX.",
          "무료 버전은 검색당 5분 이하 영상 1개.",
          "2027년 1월 2일 기준 Pro 가격은 공개되지 않았습니다."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "다운로드",
        "anchor": "get-it"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-it-does"
      },
      {
        "label": "데이터와 한계",
        "anchor": "data-and-limits"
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Agent Vision은 내 그래픽카드에서 실행되는 비전 모델로 영상 속 사물·동작·사건을 찾는 Windows 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "버스에서 내리는 사람처럼 찾는 내용을 입력하면, 앱이 영상의 프레임을 확인해 일치하는 장면을 보여줍니다."
          }
        ],
        "items": [
          "글, 참조 이미지, 동작 순서로 검색합니다.",
          "무료 버전은 5분 이하 영상 1개를 처리하며, 폴더 검색과 보고서는 Pro가 필요합니다.",
          "화면만 분석하며 음성이나 소리는 인식하지 않습니다.",
          "버전 1.0.6이며, 공식 서버의 설치 파일 날짜는 2026년 12월 30일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Agent Vision 받기",
        "content": [
          "**개발사 페이지에서 Windows 설치 파일을 내려받습니다.** 처음 실행하면 llama.cpp 엔진 다운로드를 안내하며, 이후 모델을 선택합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[공식 웹사이트](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[Windows용 다운로드](https://oxsionsoft.com/ai-agent-vision.html)"
          },
          {
            "항목": "사용 설명서",
            "링크": "[사용 설명서](https://oxsionsoft.com/ai-agent-vision-docs.html)"
          },
          {
            "항목": "개인정보",
            "링크": "[개인정보 처리방침](https://oxsionsoft.com/privacy-policy.html)"
          },
          {
            "항목": "이용 약관",
            "링크": "[이용 약관](https://oxsionsoft.com/terms.html)"
          }
        ],
        "note": "설치 파일은 약 140 MB입니다. 설명서에 따르면 모델 파일과 이미지 프로젝터에 약 2.9~20.3 GB가 더 필요합니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**그래픽카드 확인:** 개발사는 VRAM 6 GB 이상의 NVIDIA RTX 20~50 시리즈를 요구합니다. AMD와 Intel 그래픽카드는 명시되어 있지 않습니다.",
          "**6 GB는 빠듯할 수 있음:** 개발사 벤치마크에서 ZwZ2 4B Q4 모델의 VRAM 최고치는 글 검색 5.47 GiB, 이미지 검색 7.26 GiB였습니다(백그라운드 사용 포함).",
          "**라이선스는 온라인 확인:** 설명서에 따르면 확인된 Pro 라이선스는 마지막 확인 성공 후 최대 72시간 동안 오프라인에서 작동합니다.",
          "**모델 라이선스 확인:** 설명서에 따르면 ZoomGain 가중치에는 라이선스가 명시되어 있지 않고, Swift Qwen은 매출 100만 달러를 넘는 기업의 상업적 이용에 서면 기업 라이선스를 요구합니다.",
          "**사람이 나오는 영상:** 분석해도 되는 영상인지 확인하세요. 겉모습이 비슷하다고 누구인지 확정되지는 않습니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "AI Agent Vision"
        ],
        "rows": [
          {
            "속성": "버전",
            "AI Agent Vision": "1.0.6"
          },
          {
            "속성": "최종 업데이트",
            "AI Agent Vision": "2026년 12월 30일(설치 파일 날짜)"
          },
          {
            "속성": "라이선스",
            "AI Agent Vision": "독점 소프트웨어"
          },
          {
            "속성": "지원 환경",
            "AI Agent Vision": "Windows 10 / 11(64비트)"
          },
          {
            "속성": "AI 모델",
            "AI Agent Vision": "로컬 GGUF 비전 모델"
          },
          {
            "속성": "가격",
            "AI Agent Vision": "무료 버전, 유료 Pro"
          },
          {
            "속성": "화면 언어",
            "AI Agent Vision": "영어, 러시아어"
          },
          {
            "속성": "회사",
            "AI Agent Vision": "OXSIONSOFT(러시아 소재)"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "AI Agent Vision의 기능",
        "content": [
          "**영상이나 폴더를 고르고 찾을 내용을 설명한 뒤 분석을 시작합니다.** 앱이 설정한 간격으로 프레임을 추출하고 모델이 설명과 비교합니다.",
          "사진이나 사진의 일부로도 검색할 수 있고, 버스 문이 열린 뒤 승객이 내리는 것처럼 순서가 있는 동작도 추적합니다.",
          "MP4, MKV, MOV, AVI, WebM, M4V를 지원합니다. Pro는 최대 500개 영상의 폴더 검색, 최대 4개 병렬 슬롯, 프레임 격자, TXT/HTML 보고서를 추가합니다."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "데이터와 한계",
        "content": [
          "**설명서에 따르면 인식은 PC에서 실행되고 원본 영상은 기기에 남습니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "짧은 사건은 확인하는 프레임 사이에 놓칠 수 있고, 흐림이나 작은 글자는 인식을 어렵게 합니다.",
          "개발사는 자체 모델 비교를 공개하지만 테스트 날짜가 없으며, 저희는 재현하지 않았습니다.",
          "릴리스 노트를 찾지 못했으며, 설명서에는 아직 1.0.5로 표시됩니다.",
          "이용 약관과 개인정보 처리방침은 러시아 소재 개인 사업자를 운영자로 명시합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Agent Vision과 대안 비교",
        "content": [
          "저희가 리뷰한 다음 앱들도 내 기기에서 미디어를 검색합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "AI Agent Vision",
            "이럴 때 선택": "Windows에서 영상 속 동작을 찾고 싶을 때",
            "가격": "무료 버전, Pro 유료"
          },
          {
            "도구": "[Refto](/ko/power-local-llm/refto-review)",
            "이럴 때 선택": "이미지·영상·PDF·웹페이지를 한곳에서 관리할 때",
            "가격": "유료(체험판 있음)"
          },
          {
            "도구": "[Omni](/ko/power-local-llm/omni-review)",
            "이럴 때 선택": "Mac에서 문서·사진·오디오·영상을 검색할 때",
            "가격": "무료"
          },
          {
            "도구": "[Media Search](/ko/power-local-llm/media-search-review)",
            "이럴 때 선택": "Android 휴대폰의 미디어를 검색할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "무료 버전의 제한은 무엇인가요?",
            "a": "검색당 5분 이하 영상 1개, 처리 슬롯 1개, 가장 일치하는 프레임만 제공합니다. 개발사에 따르면 만료되지 않습니다."
          },
          {
            "q": "Pro 가격은 얼마인가요?",
            "a": "2027년 1월 2일 가격 페이지에는 “Price unavailable”(가격 미표시)이었습니다. 개발사는 활성 설치 1대용 영구 라이선스와 12개월 업데이트를 안내합니다."
          },
          {
            "q": "한국어로 사용할 수 있나요?",
            "a": "화면은 영어와 러시아어이며 한국어 화면은 없습니다. 설명서에 따르면 검색어는 자연어로 쓸 수 있고, 설명은 검색어와 같은 언어로 작성됩니다."
          },
          {
            "q": "내 모델을 사용할 수 있나요?",
            "a": "예. 설명서에는 GGUF 비전 모델과 mmproj 프로젝터를 가져오는 방법이 나와 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "AI Agent Vision은 적합한 NVIDIA 그래픽카드가 있고, 영상을 PC에 둔 채 녹화본 속 장면을 찾으려는 Windows 사용자에게 맞습니다.",
          "고려할 점은 소스 비공개, Pro 가격 미공개, 라이선스 확인에 인터넷이 필요하다는 것입니다. 먼저 무료 버전을 짧은 영상으로 시험해 보세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[제품 페이지](https://oxsionsoft.com/ai-agent-vision.html) — 기능, 요구 사양, 버전 구분",
          "[사용 설명서](https://oxsionsoft.com/ai-agent-vision-docs.html) — 설치, 데이터 사용, 한계",
          "[모델 벤치마크](https://oxsionsoft.com/ai-agent-vision-benchmarks.html) — 개발사 자체 측정",
          "[개인정보 처리방침](https://oxsionsoft.com/privacy-policy.html) — 서버 데이터와 운영자",
          "[이용 약관](https://oxsionsoft.com/terms.html) — 라이선스와 운영자",
          "[2026년 12월 30일자 설치 파일](https://oxsionsoft.com/download/ai-agent-vision/AI-Agent-Vision-1.0.6-Setup.exe) — 다운로드"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Refto 리뷰](/ko/power-local-llm/refto-review) — 로컬 검색이 되는 미디어 라이브러리",
          "[Omni 리뷰](/ko/power-local-llm/omni-review) — Mac용 기기 내 파일 검색",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구"
        ]
      }
    }
  },
}
