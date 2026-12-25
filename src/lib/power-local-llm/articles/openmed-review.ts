// OpenMed Review: Local PII Removal, No Compliance Promise
// Slug: openmed-review
// Sources (read 2026-12-25, no hands-on testing): github.com/maziyarpanahi/openmed (README, release v4.2.0, docs/compliance.md, SECURITY.md, issue 5968), openmed.life. No prices for OpenMed.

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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://openmed.life/",
    "nugget": {
      "angle": "no compliance guarantee",
      "fact": "The project’s compliance guide says no de-identification tool can guarantee compliance or zero residual risk, and asks users to validate locally.",
      "sourceUrl": "https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md",
      "readDate": "2026-12-25"
    },
    "title": "OpenMed Review: Local PII Removal, No Compliance Promise",
    "seoTitle": "OpenMed Review: Local PII Removal, No Compliance Promise",
    "intro": "[OpenMed](https://openmed.life/) is an Apache-2.0 SDK that extracts clinical entities and removes personal data from text with models you run yourself. This review rests on the repository, the 4.2.0 release, the compliance guide and the project website, read on 25 December 2026. PromptQuorum has not installed or tested OpenMed.",
    "metaDescription": "OpenMed finds and removes personal data in clinical text on your own hardware. Its own guide promises no compliance. Setup, limits and alternatives.",
    "twitterDescription": "OpenMed review: Apache-2.0 libraries for clinical text extraction and de-identification on your own hardware, with no compliance guarantee.",
    "audience": "Developers and health data teams who want to extract entities from clinical text or remove personal data without sending the text to a hosted API.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenMed Review",
    "targetKeywords": [
      "openmed review",
      "openmed de-identification",
      "local clinical ner",
      "local pii removal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenMed runs clinical entity recognition and personal-data removal on your own hardware once the models are downloaded.** **It does not make you compliant: the project says no de-identification tool can guarantee that or zero residual risk.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does OpenMed keep patient text on my device?",
        "answer": "The core local runtime processes text on your machine after the models are downloaded. Model downloads, remote-provider adapters, telemetry-enabled paths and your own integrations may use a network.",
        "bullets": [
          "Python 3.11 or newer; Swift, Android and browser packages also exist.",
          "The SDK is Apache-2.0; models and datasets have their own terms.",
          "Review the output: redaction can miss or wrongly mark text."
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
        "label": "What Is OpenMed?",
        "anchor": "what-is-openmed"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Care Points",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "OpenMed is an open-source toolkit that pulls medical terms and personal data out of text using models that run on your own computer or phone."
          },
          {
            "type": "plain-terms",
            "text": "You pass it a clinical note; it marks names, IDs, conditions or drugs, and can mask the personal details. A person still has to check the result."
          }
        ],
        "items": [
          "Maintenance: the latest release read is 4.2.0 of 20 December 2026, with commits on 25 December 2026.",
          "Tasks: clinical entity recognition, PII detection and de-identification; the project counts 35 languages with PII models.",
          "Platforms: Python on Linux, macOS and Windows, Apple MLX, Swift, Android and the browser.",
          "Licence: Apache-2.0 for the SDK; model and dataset terms vary."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s own repository, docs and website, read on 25 December 2026. PromptQuorum ran no model, so accuracy is not assessed. This is not legal or medical advice."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Check the version number.** The website and README present 4.3.0 as current and the Swift and Android snippets ask for it, but the newest release tag read was v4.2.0.",
          "**Validate on your own documents.** The compliance guide asks for local validation; using the SDK alone does not establish HIPAA compliance.",
          "**Lock down the REST service.** The README example starts it with `--host 0.0.0.0`, which listens on every network interface. Use `127.0.0.1` unless other machines need access.",
          "**Keep real patient data out of cloud agents.** The project’s skills also run in coding agents; its README says not to paste real health data into a cloud-hosted prompt."
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "What Is OpenMed?",
        "content": [
          "**OpenMed is a set of libraries, not a finished desktop app.** You call it from Python, Swift, Kotlin or JavaScript, or run it as a REST service.",
          "It loads token-classification models for medical terms and personal identifiers. For offline use, point the model name at a local folder and the library loads it without contacting the Hugging Face Hub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Python",
            "How to get it": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "Option": "Apple Silicon",
            "How to get it": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "Option": "REST service",
            "How to get it": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "Option": "Mobile",
            "How to get it": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "Option": "Website",
            "How to get it": "[openmed.life](https://openmed.life/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "The SDK is free under Apache-2.0. Check the licence of every model you download, especially before commercial or clinical use."
      },
      "features": {
        "id": "key-features",
        "title": "What the Sources Confirm",
        "items": [
          "**Clinical entities.** Models for diseases, drugs and other medical terms.",
          "**De-identification.** Policy profiles named for HIPAA, GDPR and research use; the profiles are aids, not certification.",
          "**Interfaces.** Python API, REST service with optional authentication, Swift and Android packages, npm package.",
          "**Offline mode.** Local model folders can be used on a disconnected machine after the files are copied there."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Care Points",
        "content": [
          "**Processing is local once the model files are present.** Downloading models contacts the Hugging Face Hub, and remote adapters or telemetry-enabled paths are separate network routes.",
          "An open user report on version 4.2.0 says a Chinese person-name rule marked clinical section headings as names. The security policy treats a redaction bypass or data leak as a security issue to report privately."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum did not inspect network traffic or audit the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers building clinical text pipelines** who need data to stay on their own systems.",
          "**Research teams** that can measure error rates on their own material.",
          "**Not for anyone** who expects a ready app or an automatic compliance certificate."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Omit Redact](/power-local-llm/omit-redact-review)",
            "Platforms": "Windows, Mac (beta)",
            "Price / license": "Freemium / proprietary",
            "Key difference": "Desktop app that redacts documents, PDFs, scans and emails offline"
          },
          {
            "App": "[OpenScribe](/power-local-llm/openscribe-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "AI medical scribe; its default sends transcript text to a hosted note model"
          },
          {
            "App": "[Mirobody](/power-local-llm/mirobody-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Self-hosted health record with a local model option"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenMed HIPAA compliant?",
            "a": "The project does not claim that for your deployment. It says using the SDK alone does not establish compliance and that expert review is needed."
          },
          {
            "q": "Does OpenMed work offline?",
            "a": "Yes, after the model files are on the machine and the library points at the local folder, according to the README."
          },
          {
            "q": "Is OpenMed a medical device or diagnostic tool?",
            "a": "The sources read describe developer libraries for text extraction and de-identification. Do not rely on them for medical decisions."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenMed suits developers who want local building blocks for clinical text and can test the output themselves. Its limits are stated openly: no compliance guarantee, residual risk, and model terms that vary. If you want a finished redaction app, look at the alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenMed repository and README](https://github.com/maziyarpanahi/openmed)",
          "[Release 4.2.0](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[Compliance guide](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[Security policy](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[Issue 5968: name rule and headings](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[OpenMed website](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Omit Redact Review](/power-local-llm/omit-redact-review): Desktop app that redacts documents, PDFs, scans and emails offline",
          "[OpenScribe Review](/power-local-llm/openscribe-review): AI medical scribe; its default sends transcript text to a hosted note model",
          "[Mirobody Review](/power-local-llm/mirobody-review): Self-hosted health record with a local model option",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenMed Review: Local PII Removal, No Compliance Promise",
      "description": "OpenMed finds and removes personal data in clinical text on your own hardware. Its own guide promises no compliance. Setup, limits and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/openmed-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "OpenMed"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openmed-review"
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
          "name": "OpenMed Review",
          "item": "https://www.promptquorum.com/power-local-llm/openmed-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OpenMed-Rezension: Lokale Anonymisierung, keine Garantie",
    "seoTitle": "OpenMed-Rezension: Lokale Anonymisierung, keine Garantie",
    "intro": "[OpenMed](https://openmed.life/) ist ein SDK unter Apache-2.0, das mit selbst betriebenen Modellen klinische Begriffe erkennt und personenbezogene Daten aus Texten entfernt. Grundlage sind Repository, Release 4.2.0, Compliance-Leitfaden und Projektwebsite, gelesen am 25. Dezember 2026. PromptQuorum hat OpenMed weder installiert noch getestet.",
    "metaDescription": "OpenMed findet und entfernt personenbezogene Daten in klinischen Texten auf eigener Hardware. Konformität verspricht es nicht. Setup und Grenzen.",
    "twitterDescription": "OpenMed-Rezension: Apache-2.0-Bibliotheken für klinische Textanalyse und De-Identifizierung auf eigener Hardware, ohne Konformitätsgarantie.",
    "audience": "Entwickler und Datenteams im Gesundheitswesen, die Begriffe aus klinischen Texten ziehen oder Personendaten entfernen wollen, ohne eine gehostete API zu nutzen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenMed-Rezension",
    "targetKeywords": [
      "openmed rezension",
      "openmed de-identifizierung",
      "klinische ner lokal",
      "personendaten lokal entfernen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenMed führt klinische Begriffserkennung und das Entfernen von Personendaten auf eigener Hardware aus, sobald die Modelle geladen sind.** **Konform macht es Sie nicht: Laut Projekt kann kein Werkzeug zur De-Identifizierung das oder null Restrisiko garantieren.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben Patiententexte bei OpenMed auf meinem Gerät?",
        "answer": "Die lokale Kernlaufzeit verarbeitet Text nach dem Modell-Download auf Ihrem Rechner. Downloads, Adapter zu externen Anbietern, Pfade mit Telemetrie und eigene Integrationen können das Netz nutzen.",
        "bullets": [
          "Python 3.11 oder neuer; dazu Pakete für Swift, Android und Browser.",
          "Das SDK steht unter Apache-2.0; Modelle und Datensätze haben eigene Bedingungen.",
          "Prüfen Sie das Ergebnis: Die Schwärzung kann Text übersehen oder falsch markieren."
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
        "label": "Was ist OpenMed?",
        "anchor": "what-is-openmed"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Was die Quellen belegen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Vorsichtspunkte",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "OpenMed ist ein quelloffener Baukasten, der medizinische Begriffe und Personendaten mit Modellen auf dem eigenen Rechner oder Telefon aus Texten zieht."
          },
          {
            "type": "plain-terms",
            "text": "Sie übergeben eine klinische Notiz; es markiert Namen, Kennungen, Erkrankungen oder Medikamente und kann Persönliches maskieren. Prüfen muss weiterhin ein Mensch."
          }
        ],
        "items": [
          "Pflege: Das neueste gelesene Release ist 4.2.0 vom 20. Dezember 2026, mit Commits am 25. Dezember 2026.",
          "Aufgaben: klinische Begriffserkennung, Erkennung und Entfernung von Personendaten; das Projekt nennt 35 Sprachen mit PII-Modellen.",
          "Plattformen: Python unter Linux, macOS und Windows, Apple MLX, Swift, Android und Browser.",
          "Lizenz: Apache-2.0 für das SDK; Bedingungen für Modelle und Datensätze variieren."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Website des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat kein Modell ausgeführt, die Genauigkeit ist nicht bewertet. Keine Rechts- oder medizinische Beratung."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Prüfen Sie die Versionsnummer.** Website und README nennen 4.3.0 als aktuell, und die Swift- und Android-Beispiele verlangen sie; das neueste gelesene Release-Tag war jedoch v4.2.0.",
          "**Validieren Sie mit eigenen Dokumenten.** Der Compliance-Leitfaden verlangt eine lokale Validierung; die Nutzung des SDK allein belegt keine HIPAA-Konformität.",
          "**Sichern Sie den REST-Dienst ab.** Das README-Beispiel startet ihn mit `--host 0.0.0.0`, also auf allen Netzwerkschnittstellen. Nutzen Sie `127.0.0.1`, wenn keine anderen Rechner zugreifen müssen.",
          "**Echte Patientendaten gehören nicht in Cloud-Agenten.** Die Skills des Projekts laufen auch in Coding-Agenten; laut README sollen keine echten Gesundheitsdaten in einen Cloud-Prompt."
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "Was ist OpenMed?",
        "content": [
          "**OpenMed ist eine Sammlung von Bibliotheken, keine fertige Desktop-App.** Sie rufen es aus Python, Swift, Kotlin oder JavaScript auf oder betreiben es als REST-Dienst.",
          "Es lädt Token-Klassifikationsmodelle für medizinische Begriffe und Personenkennungen. Für den Offline-Betrieb verweisen Sie beim Modellnamen auf einen lokalen Ordner, dann lädt die Bibliothek ohne Kontakt zum Hugging Face Hub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Python",
            "So bekommen Sie es": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "Option": "Apple Silicon",
            "So bekommen Sie es": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "Option": "REST-Dienst",
            "So bekommen Sie es": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "Option": "Mobil",
            "So bekommen Sie es": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[openmed.life](https://openmed.life/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "Das SDK ist unter Apache-2.0 kostenlos. Prüfen Sie die Lizenz jedes geladenen Modells, vor allem vor kommerziellem oder klinischem Einsatz."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Quellen belegen",
        "items": [
          "**Klinische Begriffe.** Modelle für Erkrankungen, Medikamente und weitere medizinische Begriffe.",
          "**De-Identifizierung.** Regelprofile, benannt nach HIPAA, DSGVO und Forschung; die Profile sind Hilfen, keine Zertifizierung.",
          "**Schnittstellen.** Python-API, REST-Dienst mit optionaler Authentifizierung, Pakete für Swift und Android, npm-Paket.",
          "**Offline-Modus.** Lokale Modellordner funktionieren auf getrennten Rechnern, sobald die Dateien dorthin kopiert sind."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Vorsichtspunkte",
        "content": [
          "**Die Verarbeitung ist lokal, sobald die Modelldateien vorliegen.** Modell-Downloads kontaktieren den Hugging Face Hub; externe Adapter und Pfade mit Telemetrie sind eigene Netzwerkwege.",
          "Eine offene Nutzermeldung zu Version 4.2.0 besagt, dass eine Regel für chinesische Personennamen klinische Abschnittsüberschriften als Namen markierte. Die Sicherheitsrichtlinie behandelt umgangene Schwärzungen und Datenlecks als Sicherheitsproblem, das privat zu melden ist."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler klinischer Textpipelines**, deren Daten auf eigenen Systemen bleiben sollen.",
          "**Forschungsteams**, die Fehlerraten an eigenem Material messen können.",
          "**Nichts für alle**, die eine fertige App oder ein automatisches Konformitätssiegel erwarten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Omit Redact](/de/power-local-llm/omit-redact-review)",
            "Plattformen": "Windows, Mac (Beta)",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Desktop-App, die Dokumente, PDFs, Scans und E-Mails offline schwärzt"
          },
          {
            "App": "[OpenScribe](/de/power-local-llm/openscribe-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "KI-Schreibhilfe für Arztnotizen; standardmäßig geht Transkripttext an ein gehostetes Modell"
          },
          {
            "App": "[Mirobody](/de/power-local-llm/mirobody-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Selbst gehostete Gesundheitsakte mit lokaler Modelloption"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenMed HIPAA-konform?",
            "a": "Für Ihren Einsatz behauptet das Projekt das nicht. Die Nutzung des SDK allein belege keine Konformität, eine fachkundige Prüfung sei nötig."
          },
          {
            "q": "Funktioniert OpenMed offline?",
            "a": "Laut README ja, sobald die Modelldateien auf dem Rechner liegen und die Bibliothek auf den lokalen Ordner zeigt."
          },
          {
            "q": "Ist OpenMed ein Medizinprodukt oder Diagnosewerkzeug?",
            "a": "Die gelesenen Quellen beschreiben Entwicklerbibliotheken für Textanalyse und De-Identifizierung. Stützen Sie keine medizinischen Entscheidungen darauf."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenMed passt zu Entwicklern, die lokale Bausteine für klinische Texte suchen und die Ergebnisse selbst prüfen können. Die Grenzen werden offen genannt: keine Konformitätsgarantie, Restrisiko, unterschiedliche Modellbedingungen. Wer eine fertige Schwärzungs-App will, sieht sich die Alternativen an."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OpenMed-Repository mit README](https://github.com/maziyarpanahi/openmed)",
          "[Release 4.2.0](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[Compliance-Leitfaden](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[Sicherheitsrichtlinie](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[Meldung 5968: Namensregel und Überschriften](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[OpenMed-Website](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Omit Redact-Rezension](/de/power-local-llm/omit-redact-review): Desktop-App, die Dokumente, PDFs, Scans und E-Mails offline schwärzt",
          "[OpenScribe-Rezension](/de/power-local-llm/openscribe-review): KI-Schreibhilfe für Arztnotizen; standardmäßig geht Transkripttext an ein gehostetes Modell",
          "[Mirobody-Rezension](/de/power-local-llm/mirobody-review): Selbst gehostete Gesundheitsakte mit lokaler Modelloption",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Análisis de OpenMed: anonimización local y sin garantías",
    "seoTitle": "Análisis de OpenMed: anonimización local y sin garantías",
    "intro": "[OpenMed](https://openmed.life/) es un SDK Apache-2.0 que extrae entidades clínicas y elimina datos personales de un texto con modelos que ejecutas tú. Este análisis se basa en el repositorio, la versión 4.2.0, la guía de cumplimiento y la web del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado OpenMed.",
    "metaDescription": "OpenMed detecta y elimina datos personales en textos clínicos en tu propio hardware, sin prometer cumplimiento normativo. Instalación y límites.",
    "twitterDescription": "Análisis de OpenMed: bibliotecas Apache-2.0 para extraer y anonimizar texto clínico en tu hardware, sin garantía de cumplimiento.",
    "audience": "Desarrolladores y equipos de datos sanitarios que quieren extraer entidades de texto clínico o quitar datos personales sin una API alojada.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de OpenMed",
    "targetKeywords": [
      "análisis openmed",
      "openmed anonimización",
      "ner clínica local",
      "eliminar datos personales en local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenMed reconoce entidades clínicas y elimina datos personales en tu hardware una vez descargados los modelos.** **No te convierte en cumplidor: según el proyecto, ninguna herramienta de anonimización puede garantizarlo ni asegurar un riesgo residual nulo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenMed deja el texto de pacientes en mi equipo?",
        "answer": "El motor local principal procesa el texto en tu máquina tras descargar los modelos. Las descargas, los adaptadores a proveedores remotos, las rutas con telemetría y tus integraciones pueden usar la red.",
        "bullets": [
          "Python 3.11 o posterior; también hay paquetes para Swift, Android y navegador.",
          "El SDK es Apache-2.0; modelos y conjuntos de datos tienen sus propias condiciones.",
          "Revisa el resultado: el enmascarado puede omitir o marcar mal el texto."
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
        "label": "¿Qué es OpenMed?",
        "anchor": "what-is-openmed"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y precauciones",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "OpenMed es un conjunto de herramientas de código abierto que extrae términos médicos y datos personales con modelos que corren en tu ordenador o teléfono."
          },
          {
            "type": "plain-terms",
            "text": "Le pasas una nota clínica; marca nombres, identificadores, enfermedades o fármacos y puede ocultar lo personal. Una persona debe seguir revisando."
          }
        ],
        "items": [
          "Mantenimiento: la última versión leída es la 4.2.0, del 20 de diciembre de 2026, con commits el 25 de diciembre de 2026.",
          "Tareas: reconocimiento de entidades clínicas, detección y eliminación de datos personales; el proyecto cita 35 idiomas con modelos para ello.",
          "Plataformas: Python en Linux, macOS y Windows, Apple MLX, Swift, Android y navegador.",
          "Licencia: Apache-2.0 para el SDK; las condiciones de modelos y datos varían."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y la web del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ejecutó ningún modelo; la precisión no está evaluada. Esto no es asesoramiento legal ni médico."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Comprueba el número de versión.** La web y el README presentan la 4.3.0 como actual y los ejemplos de Swift y Android la piden, pero la etiqueta de versión más reciente leída fue v4.2.0.",
          "**Valida con tus propios documentos.** La guía de cumplimiento pide validación local; usar el SDK por sí solo no acredita el cumplimiento de HIPAA.",
          "**Protege el servicio REST.** El ejemplo del README lo arranca con `--host 0.0.0.0`, que escucha en todas las interfaces de red. Usa `127.0.0.1` si ningún otro equipo necesita acceso.",
          "**No pegues datos reales de pacientes en agentes en la nube.** Las habilidades del proyecto también funcionan en agentes de programación; el README pide no pegar datos de salud reales en un prompt alojado."
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "¿Qué es OpenMed?",
        "content": [
          "**OpenMed es un conjunto de bibliotecas, no una aplicación de escritorio terminada.** Se usa desde Python, Swift, Kotlin o JavaScript, o como servicio REST.",
          "Carga modelos de clasificación de tokens para términos médicos e identificadores personales. Sin conexión, basta indicar una carpeta local como nombre del modelo y la biblioteca la carga sin contactar con Hugging Face Hub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Python",
            "Cómo obtenerlo": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "Opción": "Apple Silicon",
            "Cómo obtenerlo": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "Opción": "Servicio REST",
            "Cómo obtenerlo": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "Opción": "Móvil",
            "Cómo obtenerlo": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[openmed.life](https://openmed.life/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "El SDK es gratuito bajo Apache-2.0. Revisa la licencia de cada modelo descargado, sobre todo antes de un uso comercial o clínico."
      },
      "features": {
        "id": "key-features",
        "title": "Lo que confirman las fuentes",
        "items": [
          "**Entidades clínicas.** Modelos para enfermedades, fármacos y otros términos médicos.",
          "**Anonimización.** Perfiles de reglas con nombres de HIPAA, RGPD e investigación; son ayudas, no una certificación.",
          "**Interfaces.** API de Python, servicio REST con autenticación opcional, paquetes para Swift y Android y paquete npm.",
          "**Modo sin conexión.** Las carpetas de modelos locales funcionan en un equipo desconectado una vez copiados los archivos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y precauciones",
        "content": [
          "**El procesamiento es local cuando los archivos del modelo están presentes.** Descargarlos contacta con Hugging Face Hub; los adaptadores remotos y las rutas con telemetría son vías de red aparte.",
          "Un informe de usuario abierto sobre la versión 4.2.0 dice que una regla de nombres de persona chinos marcó como nombres títulos de secciones clínicas. La política de seguridad trata una evasión del enmascarado o una fuga como un fallo que se comunica en privado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no inspeccionó el tráfico de red ni auditó el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores de flujos de texto clínico** que necesitan que los datos no salgan de sus sistemas.",
          "**Equipos de investigación** capaces de medir errores con su propio material.",
          "**No es para quien** espere una app terminada o un certificado automático de cumplimiento."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Omit Redact](/es/power-local-llm/omit-redact-review)",
            "Plataformas": "Windows, Mac (beta)",
            "Precio / licencia": "Freemium / propietario",
            "Diferencia principal": "App de escritorio que tacha documentos, PDF, escaneos y correos sin conexión"
          },
          {
            "App": "[OpenScribe](/es/power-local-llm/openscribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Escriba médico con IA; por defecto envía la transcripción a un modelo alojado"
          },
          {
            "App": "[Mirobody](/es/power-local-llm/mirobody-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Historial de salud autoalojado con opción de modelo local"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenMed cumple HIPAA?",
            "a": "El proyecto no lo afirma para tu despliegue. Usar el SDK por sí solo no acredita el cumplimiento y hace falta revisión experta."
          },
          {
            "q": "¿Funciona OpenMed sin conexión?",
            "a": "Sí según el README, cuando los archivos del modelo están en el equipo y la biblioteca apunta a la carpeta local."
          },
          {
            "q": "¿Es OpenMed un producto sanitario o de diagnóstico?",
            "a": "Las fuentes leídas describen bibliotecas para desarrolladores de extracción y anonimización. No bases decisiones médicas en ellas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenMed encaja con desarrolladores que quieren piezas locales para texto clínico y pueden comprobar los resultados. Sus límites se dicen abiertamente: sin garantía de cumplimiento, con riesgo residual y condiciones de modelos variables. Si quieres una app de tachado terminada, mira las alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README de OpenMed](https://github.com/maziyarpanahi/openmed)",
          "[Versión 4.2.0](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[Guía de cumplimiento](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[Política de seguridad](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[Informe 5968: regla de nombres y títulos](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[Sitio de OpenMed](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Omit Redact](/es/power-local-llm/omit-redact-review): App de escritorio que tacha documentos, PDF, escaneos y correos sin conexión",
          "[Análisis de OpenScribe](/es/power-local-llm/openscribe-review): Escriba médico con IA; por defecto envía la transcripción a un modelo alojado",
          "[Análisis de Mirobody](/es/power-local-llm/mirobody-review): Historial de salud autoalojado con opción de modelo local",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Test d’OpenMed : anonymisation locale, sans garantie",
    "seoTitle": "Test d’OpenMed : anonymisation locale, sans garantie",
    "intro": "[OpenMed](https://openmed.life/) est un SDK Apache-2.0 qui extrait des entités cliniques et retire les données personnelles d’un texte avec des modèles que vous exécutez vous-même. Ce test s’appuie sur le dépôt, la version 4.2.0, le guide de conformité et le site du projet, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé OpenMed.",
    "metaDescription": "OpenMed repère et retire les données personnelles de textes cliniques sur votre matériel, sans promettre de conformité. Installation et limites.",
    "twitterDescription": "Test d’OpenMed : bibliothèques Apache-2.0 pour extraire et anonymiser des textes cliniques sur votre matériel, sans garantie de conformité.",
    "audience": "Développeurs et équipes data en santé qui veulent extraire des entités de textes cliniques ou retirer les données personnelles sans API hébergée.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Test de OpenMed",
    "targetKeywords": [
      "test openmed",
      "openmed anonymisation",
      "ner clinique locale",
      "retirer données personnelles en local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenMed reconnaît les entités cliniques et retire les données personnelles sur votre matériel, une fois les modèles téléchargés.** **Il ne vous rend pas conforme : selon le projet, aucun outil d’anonymisation ne peut le garantir, ni garantir un risque résiduel nul.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Les textes patients restent-ils sur mon appareil avec OpenMed ?",
        "answer": "Le moteur local principal traite le texte sur votre machine après le téléchargement des modèles. Les téléchargements, adaptateurs vers des services distants, chemins avec télémétrie et vos intégrations peuvent utiliser le réseau.",
        "bullets": [
          "Python 3.11 ou plus récent ; des paquets Swift, Android et navigateur existent aussi.",
          "Le SDK est sous Apache-2.0 ; modèles et jeux de données ont leurs propres conditions.",
          "Relisez le résultat : le masquage peut oublier ou marquer à tort du texte."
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
        "label": "Qu’est-ce que OpenMed ?",
        "anchor": "what-is-openmed"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Ce que confirment les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et points de vigilance",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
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
        "label": "Pour aller plus loin",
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
            "text": "OpenMed est une boîte à outils open source qui extrait termes médicaux et données personnelles d’un texte avec des modèles tournant sur votre ordinateur ou téléphone."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez une note clinique ; il marque noms, identifiants, maladies ou médicaments et peut masquer les éléments personnels. Une personne doit encore vérifier."
          }
        ],
        "items": [
          "Maintenance : la dernière version lue est la 4.2.0 du 20 décembre 2026, avec des commits le 25 décembre 2026.",
          "Tâches : reconnaissance d’entités cliniques, détection et retrait des données personnelles ; le projet annonce 35 langues avec des modèles dédiés.",
          "Plateformes : Python sous Linux, macOS et Windows, Apple MLX, Swift, Android et navigateur.",
          "Licence : Apache-2.0 pour le SDK ; les conditions des modèles et des données varient."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le dépôt, la documentation et le site du projet, lus le 25 décembre 2026. PromptQuorum n’a exécuté aucun modèle ; la précision n’est pas évaluée. Ceci n’est ni un conseil juridique ni médical."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Vérifiez le numéro de version.** Le site et le README présentent la 4.3.0 comme actuelle et les exemples Swift et Android la demandent, mais la dernière étiquette de version lue était v4.2.0.",
          "**Validez sur vos propres documents.** Le guide de conformité demande une validation locale ; l’usage du SDK seul n’établit pas la conformité HIPAA.",
          "**Protégez le service REST.** L’exemple du README le lance avec `--host 0.0.0.0`, donc sur toutes les interfaces réseau. Utilisez `127.0.0.1` si aucune autre machine ne doit y accéder.",
          "**Pas de vraies données patients dans un agent en ligne.** Les compétences du projet tournent aussi dans des agents de code ; le README demande de ne pas coller de données de santé réelles dans une requête hébergée."
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "Qu’est-ce que OpenMed ?",
        "content": [
          "**OpenMed est un ensemble de bibliothèques, pas une application de bureau prête à l’emploi.** On l’appelle depuis Python, Swift, Kotlin ou JavaScript, ou on le lance comme service REST.",
          "Il charge des modèles de classification de jetons pour les termes médicaux et les identifiants personnels. Hors ligne, il suffit d’indiquer un dossier local comme nom de modèle : la bibliothèque le charge sans contacter le Hub Hugging Face."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Python",
            "Comment l’obtenir": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "Option": "Apple Silicon",
            "Comment l’obtenir": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "Option": "Service REST",
            "Comment l’obtenir": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "Option": "Mobile",
            "Comment l’obtenir": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openmed.life](https://openmed.life/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "Le SDK est gratuit sous Apache-2.0. Vérifiez la licence de chaque modèle téléchargé, surtout avant un usage commercial ou clinique."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que confirment les sources",
        "items": [
          "**Entités cliniques.** Des modèles pour les maladies, les médicaments et d’autres termes médicaux.",
          "**Anonymisation.** Des profils de règles nommés d’après HIPAA, le RGPD et la recherche ; ce sont des aides, pas une certification.",
          "**Interfaces.** API Python, service REST avec authentification facultative, paquets Swift et Android, paquet npm.",
          "**Mode hors ligne.** Des dossiers de modèles locaux fonctionnent sur une machine déconnectée une fois les fichiers copiés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et points de vigilance",
        "content": [
          "**Le traitement est local une fois les fichiers de modèle présents.** Leur téléchargement contacte le Hub Hugging Face ; les adaptateurs distants et les chemins avec télémétrie sont des voies réseau distinctes.",
          "Un signalement ouvert sur la version 4.2.0 indique qu’une règle pour les noms de personnes chinois a marqué des titres de sections cliniques comme des noms. La politique de sécurité traite un contournement du masquage ou une fuite comme une faille à signaler en privé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs de chaînes de traitement clinique** dont les données doivent rester chez eux.",
          "**Les équipes de recherche** capables de mesurer les erreurs sur leurs propres documents.",
          "**Pas pour ceux** qui attendent une application finie ou un certificat de conformité automatique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Principale différence"
        ],
        "rows": [
          {
            "Application": "[Omit Redact](/fr/power-local-llm/omit-redact-review)",
            "Plateformes": "Windows, Mac (bêta)",
            "Prix / licence": "Freemium / propriétaire",
            "Principale différence": "Application de bureau qui caviarde documents, PDF, scans et courriels hors ligne"
          },
          {
            "Application": "[OpenScribe](/fr/power-local-llm/openscribe-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Principale différence": "Scribe médical à IA ; par défaut, la transcription est envoyée à un modèle hébergé"
          },
          {
            "Application": "[Mirobody](/fr/power-local-llm/mirobody-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Principale différence": "Dossier de santé auto-hébergé avec option de modèle local"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenMed est-il conforme à HIPAA ?",
            "a": "Le projet ne l’affirme pas pour votre déploiement. L’usage du SDK seul n’établit pas la conformité et un examen expert est requis."
          },
          {
            "q": "OpenMed fonctionne-t-il hors ligne ?",
            "a": "Oui selon le README, une fois les fichiers de modèle sur la machine et la bibliothèque dirigée vers le dossier local."
          },
          {
            "q": "OpenMed est-il un dispositif médical ?",
            "a": "Les sources lues décrivent des bibliothèques de développement pour l’extraction et l’anonymisation. Ne fondez aucune décision médicale dessus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenMed convient aux développeurs qui veulent des briques locales pour le texte clinique et peuvent vérifier les résultats. Les limites sont dites clairement : pas de garantie de conformité, un risque résiduel et des conditions de modèles variables. Pour une application de caviardage prête à l’emploi, voyez les alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README d’OpenMed](https://github.com/maziyarpanahi/openmed)",
          "[Version 4.2.0](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[Guide de conformité](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[Politique de sécurité](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[Signalement 5968 : règle de noms et titres](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[Site d’OpenMed](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Test de Omit Redact](/fr/power-local-llm/omit-redact-review): Application de bureau qui caviarde documents, PDF, scans et courriels hors ligne",
          "[Test de OpenScribe](/fr/power-local-llm/openscribe-review): Scribe médical à IA ; par défaut, la transcription est envoyée à un modèle hébergé",
          "[Test de Mirobody](/fr/power-local-llm/mirobody-review): Dossier de santé auto-hébergé avec option de modèle local",
          "[Annuaire des applications d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OpenMedレビュー：ローカル匿名化と保証の限界",
    "seoTitle": "OpenMedレビュー：ローカル匿名化と保証の限界",
    "intro": "[OpenMed](https://openmed.life/)は、自分で実行するモデルで臨床用語を抽出し、テキストから個人情報を除去するApache-2.0のSDKです。本レビューは2026年12月25日に確認したリポジトリ、リリース4.2.0、コンプライアンスガイド、公式サイトに基づきます。PromptQuorumはOpenMedをインストールも検証もしていません。",
    "metaDescription": "OpenMedは臨床テキストの個人情報を自分の環境で検出・除去します。ただし法令順守は保証されません。導入方法、制限、代替ツールを公開資料からまとめます。",
    "twitterDescription": "OpenMedレビュー：臨床テキストの抽出と匿名化を自分の環境で行うApache-2.0のライブラリ。順守の保証はありません。",
    "audience": "臨床テキストから用語を抽出したい、または外部APIに送らず個人情報を除去したい開発者と医療データ担当者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenMedレビュー",
    "targetKeywords": [
      "OpenMed レビュー",
      "OpenMed 匿名化",
      "ローカル 臨床NER",
      "個人情報 ローカル削除"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenMedは、モデルを取得した後、臨床用語の認識と個人情報の除去を自分の環境で実行します。** **ただし順守を保証するものではありません。プロジェクトは、どの匿名化ツールも順守や残存リスクゼロを保証できないとしています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "患者のテキストは端末内にとどまりますか。",
        "answer": "ローカルの中核ランタイムは、モデル取得後のテキストを自分のマシンで処理します。ダウンロード、外部サービス向けアダプター、テレメトリを有効にした経路、独自の連携はネットワークを使う場合があります。",
        "bullets": [
          "Python 3.11以降。Swift、Android、ブラウザ向けのパッケージもあります。",
          "SDKはApache-2.0ですが、モデルとデータセットには個別の条件があります。",
          "出力は必ず確認してください。見落としや誤検出の可能性があります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenMedとは",
        "anchor": "what-is-openmed"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "資料で確認できること",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと注意点",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "OpenMedは、パソコンやスマートフォン上で動くモデルを使い、テキストから医療用語と個人情報を取り出すオープンソースの道具一式です。"
          },
          {
            "type": "plain-terms",
            "text": "臨床メモを渡すと氏名、番号、病名、薬剤名などに印を付け、個人情報を伏せられます。最後の確認は人が行う必要があります。"
          }
        ],
        "items": [
          "保守状況：確認した最新リリースは2026年12月20日の4.2.0で、2026年12月25日にもコミットがあります。",
          "機能：臨床固有表現の認識、個人情報の検出と除去。プロジェクトは35言語のPIIモデルを掲げています。",
          "対応環境：Linux・macOS・WindowsのPython、Apple MLX、Swift、Android、ブラウザ。",
          "ライセンス：SDKはApache-2.0。モデルとデータの条件は異なります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式リポジトリ、ドキュメント、サイトに基づきます。PromptQuorumはモデルを実行しておらず、精度は評価していません。法的助言でも医療上の助言でもありません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**バージョン番号を確認してください。** 公式サイトとREADMEは4.3.0を最新とし、SwiftとAndroidの例もそれを指定していますが、確認できた最新のリリースタグはv4.2.0でした。",
          "**自分の文書で検証してください。** コンプライアンスガイドは現地での検証を求めています。SDKを使うだけではHIPAA順守にはなりません。",
          "**RESTサービスを保護してください。** READMEの例は`--host 0.0.0.0`で起動し、すべてのネットワークインターフェースで待ち受けます。他の端末から使わないなら`127.0.0.1`にしてください。",
          "**実際の患者データをクラウドのエージェントに貼らないでください。** プロジェクトのスキルはコーディングエージェントでも動きますが、READMEは実データをクラウドのプロンプトに入力しないよう求めています。"
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "OpenMedとは",
        "content": [
          "**OpenMedは完成したデスクトップアプリではなく、ライブラリ群です。** Python、Swift、Kotlin、JavaScriptから呼び出すか、RESTサービスとして動かします。",
          "医療用語と個人識別子向けのトークン分類モデルを読み込みます。オフラインではモデル名にローカルフォルダーを指定すると、Hugging Face Hubに接続せずに読み込みます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Python",
            "入手方法": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "項目": "Apple Silicon",
            "入手方法": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "項目": "RESTサービス",
            "入手方法": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "項目": "モバイル",
            "入手方法": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[openmed.life](https://openmed.life/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "SDKはApache-2.0で無料です。商用や臨床で使う前に、取得する各モデルのライセンスを確認してください。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できること",
        "items": [
          "**臨床用語。** 病名、薬剤名などの医療用語向けモデル。",
          "**匿名化。** HIPAA、GDPR、研究用と名付けたポリシープロファイル。あくまで補助であり、認証ではありません。",
          "**インターフェース。** Python API、任意で認証を付けられるRESTサービス、SwiftとAndroidのパッケージ、npmパッケージ。",
          "**オフライン動作。** ファイルをコピーすれば、ネットワークから切り離した端末でもローカルのモデルを使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと注意点",
        "content": [
          "**モデルファイルがそろえば処理はローカルです。** 取得時にはHugging Face Hubに接続し、外部アダプターやテレメトリを有効にした経路は別の通信になります。",
          "4.2.0について、中国語の人名ルールが臨床文書の見出しを人名として検出したという未解決の利用者報告があります。セキュリティ方針は、伏せ字の回避や情報漏えいを非公開で報告すべき脆弱性として扱います。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容もコードも監査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**臨床テキストの処理基盤を作る開発者**で、データを自社システム内に置きたい人。",
          "**自分の資料で誤り率を測れる研究チーム。**",
          "**完成したアプリや自動の順守証明を期待する人には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Omit Redact](/ja/power-local-llm/omit-redact-review)",
            "対応環境": "Windows, Mac (ベータ)",
            "価格／ライセンス": "フリーミアム／プロプライエタリ",
            "主な違い": "文書、PDF、スキャン、メールをオフラインで伏せ字にするデスクトップアプリ"
          },
          {
            "アプリ": "[OpenScribe](/ja/power-local-llm/openscribe-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "AI医療記録ツール。既定では文字起こしがホスト型モデルに送られます"
          },
          {
            "アプリ": "[Mirobody](/ja/power-local-llm/mirobody-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "ローカルモデルも選べるセルフホスト型の健康記録"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenMedはHIPAAに準拠していますか。",
            "a": "利用者の運用について、プロジェクトはそう主張していません。SDKを使うだけでは順守にならず、専門家の確認が必要としています。"
          },
          {
            "q": "OpenMedはオフラインで使えますか。",
            "a": "READMEによると、モデルファイルを端末に置き、ローカルフォルダーを指定すれば使えます。"
          },
          {
            "q": "OpenMedは医療機器や診断ツールですか。",
            "a": "確認した資料は、抽出と匿名化のための開発者向けライブラリと説明しています。医療上の判断の根拠にしないでください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OpenMedは、臨床テキスト向けのローカル部品を求め、結果を自分で検証できる開発者に向いています。順守の保証はなく、残存リスクがあり、モデルの条件もさまざまだと明示されています。完成した伏せ字アプリが必要なら代替ツールを検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OpenMedのリポジトリとREADME](https://github.com/maziyarpanahi/openmed)",
          "[リリース4.2.0](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[コンプライアンスガイド](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[セキュリティ方針](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[報告5968：人名ルールと見出し](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[OpenMed公式サイト](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Omit Redactレビュー](/ja/power-local-llm/omit-redact-review): 文書、PDF、スキャン、メールをオフラインで伏せ字にするデスクトップアプリ",
          "[OpenScribeレビュー](/ja/power-local-llm/openscribe-review): AI医療記録ツール。既定では文字起こしがホスト型モデルに送られます",
          "[Mirobodyレビュー](/ja/power-local-llm/mirobody-review): ローカルモデルも選べるセルフホスト型の健康記録",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Análise do OpenMed: anonimização local, sem garantias",
    "seoTitle": "Análise do OpenMed: anonimização local, sem garantias",
    "intro": "[OpenMed](https://openmed.life/) é um SDK Apache-2.0 que extrai entidades clínicas e remove dados pessoais de textos com modelos que você mesmo executa. Esta análise se baseia no repositório, na versão 4.2.0, no guia de conformidade e no site do projeto, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o OpenMed.",
    "metaDescription": "O OpenMed encontra e remove dados pessoais em textos clínicos no seu próprio hardware, sem prometer conformidade. Instalação, limites e opções.",
    "twitterDescription": "Análise do OpenMed: bibliotecas Apache-2.0 para extrair e anonimizar texto clínico no seu hardware, sem garantia de conformidade.",
    "audience": "Desenvolvedores e equipes de dados em saúde que querem extrair entidades de textos clínicos ou remover dados pessoais sem uma API hospedada.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do OpenMed",
    "targetKeywords": [
      "análise openmed",
      "openmed anonimização",
      "ner clínica local",
      "remover dados pessoais localmente"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O OpenMed reconhece entidades clínicas e remove dados pessoais no seu hardware depois que os modelos são baixados.** **Ele não torna você conforme: segundo o projeto, nenhuma ferramenta de anonimização pode garantir isso nem risco residual zero.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenMed mantém textos de pacientes no meu dispositivo?",
        "answer": "O núcleo local processa o texto na sua máquina após o download dos modelos. Downloads, adaptadores para provedores remotos, caminhos com telemetria e suas integrações podem usar a rede.",
        "bullets": [
          "Python 3.11 ou mais recente; há também pacotes para Swift, Android e navegador.",
          "O SDK é Apache-2.0; modelos e conjuntos de dados têm termos próprios.",
          "Revise a saída: o mascaramento pode deixar passar ou marcar texto errado."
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
        "label": "O que é OpenMed?",
        "anchor": "what-is-openmed"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e cuidados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O OpenMed é um kit de código aberto que extrai termos médicos e dados pessoais de textos com modelos que rodam no seu computador ou telefone."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega uma nota clínica; ele marca nomes, identificadores, doenças ou medicamentos e pode ocultar o que é pessoal. Uma pessoa ainda precisa conferir."
          }
        ],
        "items": [
          "Manutenção: a versão mais recente lida é a 4.2.0, de 20 de dezembro de 2026, com commits em 25 de dezembro de 2026.",
          "Tarefas: reconhecimento de entidades clínicas, detecção e remoção de dados pessoais; o projeto cita 35 idiomas com modelos para isso.",
          "Plataformas: Python em Linux, macOS e Windows, Apple MLX, Swift, Android e navegador.",
          "Licença: Apache-2.0 para o SDK; os termos de modelos e dados variam."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na documentação e no site do projeto, lidos em 25 de dezembro de 2026. A PromptQuorum não executou nenhum modelo; a precisão não foi avaliada. Isto não é orientação jurídica nem médica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Confira o número da versão.** O site e o README apresentam a 4.3.0 como atual e os exemplos de Swift e Android a pedem, mas a tag de versão mais recente lida foi v4.2.0.",
          "**Valide com seus próprios documentos.** O guia de conformidade pede validação local; usar o SDK sozinho não comprova conformidade com a HIPAA.",
          "**Proteja o serviço REST.** O exemplo do README o inicia com `--host 0.0.0.0`, escutando em todas as interfaces de rede. Use `127.0.0.1` se nenhuma outra máquina precisar de acesso.",
          "**Não cole dados reais de pacientes em agentes na nuvem.** As skills do projeto também rodam em agentes de código; o README pede que dados de saúde reais não sejam colados em prompts hospedados."
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "O que é OpenMed?",
        "content": [
          "**O OpenMed é um conjunto de bibliotecas, não um aplicativo de desktop pronto.** É usado a partir de Python, Swift, Kotlin ou JavaScript, ou como serviço REST.",
          "Ele carrega modelos de classificação de tokens para termos médicos e identificadores pessoais. Offline, basta apontar o nome do modelo para uma pasta local, e a biblioteca a carrega sem contatar o Hugging Face Hub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Python",
            "Como obter": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "Opção": "Apple Silicon",
            "Como obter": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "Opção": "Serviço REST",
            "Como obter": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "Opção": "Celular",
            "Como obter": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "Opção": "Site",
            "Como obter": "[openmed.life](https://openmed.life/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "O SDK é gratuito sob Apache-2.0. Verifique a licença de cada modelo baixado, principalmente antes de uso comercial ou clínico."
      },
      "features": {
        "id": "key-features",
        "title": "O que as fontes confirmam",
        "items": [
          "**Entidades clínicas.** Modelos para doenças, medicamentos e outros termos médicos.",
          "**Anonimização.** Perfis de regras com nomes de HIPAA, GDPR e pesquisa; são auxílios, não certificação.",
          "**Interfaces.** API Python, serviço REST com autenticação opcional, pacotes Swift e Android e pacote npm.",
          "**Modo offline.** Pastas de modelos locais funcionam em uma máquina desconectada depois que os arquivos são copiados."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e cuidados",
        "content": [
          "**O processamento é local quando os arquivos do modelo estão presentes.** Baixá-los contata o Hugging Face Hub; adaptadores remotos e caminhos com telemetria são rotas de rede separadas.",
          "Um relato de usuário em aberto sobre a versão 4.2.0 diz que uma regra para nomes de pessoas chinesas marcou títulos de seções clínicas como nomes. A política de segurança trata um desvio do mascaramento ou um vazamento como falha a ser relatada em particular."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores de pipelines de texto clínico** cujos dados precisam ficar nos próprios sistemas.",
          "**Equipes de pesquisa** capazes de medir erros no próprio material.",
          "**Não serve para quem** espera um app pronto ou um selo automático de conformidade."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Omit Redact](/pt/power-local-llm/omit-redact-review)",
            "Plataformas": "Windows, Mac (beta)",
            "Preço / licença": "Freemium / proprietário",
            "Principal diferença": "App de desktop que tarja documentos, PDFs, digitalizações e e-mails offline"
          },
          {
            "App": "[OpenScribe](/pt/power-local-llm/openscribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Escriba médico com IA; por padrão envia a transcrição a um modelo hospedado"
          },
          {
            "App": "[Mirobody](/pt/power-local-llm/mirobody-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Prontuário pessoal auto-hospedado com opção de modelo local"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenMed é compatível com a HIPAA?",
            "a": "O projeto não afirma isso para a sua implantação. Usar o SDK sozinho não comprova conformidade, e é necessária revisão especializada."
          },
          {
            "q": "O OpenMed funciona offline?",
            "a": "Sim, segundo o README, quando os arquivos do modelo estão na máquina e a biblioteca aponta para a pasta local."
          },
          {
            "q": "O OpenMed é um dispositivo médico ou de diagnóstico?",
            "a": "As fontes lidas descrevem bibliotecas para desenvolvedores de extração e anonimização. Não baseie decisões médicas nelas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenMed serve a desenvolvedores que querem blocos locais para texto clínico e conseguem conferir os resultados. Os limites são declarados: sem garantia de conformidade, com risco residual e termos de modelos variados. Se você quer um app de tarja pronto, veja as alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README do OpenMed](https://github.com/maziyarpanahi/openmed)",
          "[Versão 4.2.0](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[Guia de conformidade](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[Política de segurança](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[Relato 5968: regra de nomes e títulos](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[Site do OpenMed](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Omit Redact](/pt/power-local-llm/omit-redact-review): App de desktop que tarja documentos, PDFs, digitalizações e e-mails offline",
          "[Análise do OpenScribe](/pt/power-local-llm/openscribe-review): Escriba médico com IA; por padrão envia a transcrição a um modelo hospedado",
          "[Análise do Mirobody](/pt/power-local-llm/mirobody-review): Prontuário pessoal auto-hospedado com opção de modelo local",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة OpenMed: إزالة بيانات شخصية محلياً بلا ضمان",
    "seoTitle": "مراجعة OpenMed: إزالة بيانات شخصية محلياً بلا ضمان",
    "intro": "[OpenMed](https://openmed.life/) حزمة برمجية برخصة Apache-2.0 تستخرج الكيانات السريرية وتزيل البيانات الشخصية من النصوص بنماذج تشغّلها بنفسك. تستند هذه المراجعة إلى المستودع والإصدار 4.2.0 ودليل الامتثال وموقع المشروع، كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة OpenMed ولم تختبرها.",
    "metaDescription": "يكتشف OpenMed البيانات الشخصية في النصوص السريرية ويزيلها على جهازك، دون أي وعد بالامتثال. طريقة التثبيت والقيود والبدائل من المصادر العامة.",
    "twitterDescription": "مراجعة OpenMed: مكتبات برخصة Apache-2.0 لاستخراج النصوص السريرية وإخفاء هويتها على جهازك، دون ضمان امتثال.",
    "audience": "المطورون وفرق البيانات الصحية الذين يريدون استخراج الكيانات من النصوص السريرية أو إزالة البيانات الشخصية دون واجهة مستضافة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OpenMed",
    "targetKeywords": [
      "مراجعة openmed",
      "إخفاء الهوية openmed",
      "التعرف على الكيانات السريرية محلياً",
      "إزالة البيانات الشخصية محلياً"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**ينفّذ OpenMed التعرف على الكيانات السريرية وإزالة البيانات الشخصية على جهازك بعد تنزيل النماذج.** **لكنه لا يجعلك ممتثلاً: يقول المشروع إن أي أداة لإخفاء الهوية لا تستطيع ضمان ذلك ولا ضمان انعدام الخطر المتبقي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تبقى نصوص المرضى على جهازي مع OpenMed؟",
        "answer": "تعالج بيئة التشغيل المحلية الأساسية النص على جهازك بعد تنزيل النماذج. أما التنزيلات ومحولات المزودين البعيدين والمسارات المفعّل فيها القياس عن بعد وتكاملاتك فقد تستخدم الشبكة.",
        "bullets": [
          "يتطلب Python 3.11 أو أحدث، وتتوفر حزم لـ Swift وAndroid والمتصفح.",
          "الحزمة برخصة Apache-2.0، وللنماذج ومجموعات البيانات شروطها الخاصة.",
          "راجع المخرجات: قد يفوّت الإخفاء نصاً أو يعلّمه خطأً."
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
        "label": "ما هو OpenMed؟",
        "anchor": "what-is-openmed"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات ونقاط الحذر",
        "anchor": "privacy"
      },
      {
        "label": "لمن يصلح",
        "anchor": "who-should-use"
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
            "text": "OpenMed مجموعة أدوات مفتوحة المصدر تستخرج المصطلحات الطبية والبيانات الشخصية من النصوص بنماذج تعمل على حاسوبك أو هاتفك."
          },
          {
            "type": "plain-terms",
            "text": "تعطيها ملاحظة سريرية فتعلّم الأسماء والأرقام والأمراض والأدوية ويمكنها حجب الشخصي منها. ويبقى التحقق على عاتق إنسان."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار قُرئ هو 4.2.0 بتاريخ 20 ديسمبر 2026، مع تعديلات في 25 ديسمبر 2026.",
          "المهام: التعرف على الكيانات السريرية واكتشاف البيانات الشخصية وإزالتها؛ ويذكر المشروع 35 لغة لها نماذج لذلك.",
          "المنصات: Python على Linux وmacOS وWindows، وApple MLX وSwift وAndroid والمتصفح.",
          "الترخيص: Apache-2.0 للحزمة؛ وتختلف شروط النماذج والبيانات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند النص إلى مستودع المشروع ووثائقه وموقعه كما قُرئت في 25 ديسمبر 2026. لم تشغّل PromptQuorum أي نموذج، ولم تُقيَّم الدقة. ليست هذه استشارة قانونية أو طبية."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تحقق من رقم الإصدار.** يقدّم الموقع وملف README الإصدار 4.3.0 على أنه الحالي وتطلبه أمثلة Swift وAndroid، لكن أحدث وسم إصدار قُرئ هو v4.2.0.",
          "**تحقق على مستنداتك.** يطلب دليل الامتثال تحققاً محلياً؛ واستخدام الحزمة وحده لا يثبت الامتثال لـ HIPAA.",
          "**أمّن خدمة REST.** يشغّلها مثال README بالخيار `--host 0.0.0.0` فتستمع على كل واجهات الشبكة. استخدم `127.0.0.1` ما لم تحتج أجهزة أخرى إلى الوصول.",
          "**لا تلصق بيانات مرضى حقيقية في وكلاء سحابيين.** تعمل مهارات المشروع أيضاً داخل وكلاء البرمجة، ويطلب README ألا تُلصق بيانات صحية حقيقية في موجه مستضاف."
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "ما هو OpenMed؟",
        "content": [
          "**OpenMed مجموعة مكتبات وليس تطبيق سطح مكتب جاهزاً.** تستدعيه من Python أو Swift أو Kotlin أو JavaScript، أو تشغّله خدمةَ REST.",
          "يحمّل نماذج تصنيف الرموز للمصطلحات الطبية والمعرّفات الشخصية. وللعمل دون اتصال، وجّه اسم النموذج إلى مجلد محلي فتحمّله المكتبة دون الاتصال بمنصة Hugging Face Hub."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Python",
            "طريقة الحصول عليه": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "الخيار": "Apple Silicon",
            "طريقة الحصول عليه": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "الخيار": "خدمة REST",
            "طريقة الحصول عليه": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "الخيار": "الهاتف",
            "طريقة الحصول عليه": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[openmed.life](https://openmed.life/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "الحزمة مجانية برخصة Apache-2.0. تحقق من رخصة كل نموذج تنزّله، خاصة قبل الاستخدام التجاري أو السريري."
      },
      "features": {
        "id": "key-features",
        "title": "ما تؤكده المصادر",
        "items": [
          "**الكيانات السريرية.** نماذج للأمراض والأدوية ومصطلحات طبية أخرى.",
          "**إخفاء الهوية.** ملفات سياسات تحمل أسماء HIPAA وGDPR والبحث العلمي؛ وهي وسائل مساعدة لا شهادة.",
          "**الواجهات.** واجهة Python، وخدمة REST بمصادقة اختيارية، وحزم Swift وAndroid، وحزمة npm.",
          "**العمل دون اتصال.** تعمل مجلدات النماذج المحلية على جهاز مفصول عن الشبكة بعد نسخ الملفات إليه."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات ونقاط الحذر",
        "content": [
          "**المعالجة محلية متى توافرت ملفات النموذج.** تنزيلها يتصل بمنصة Hugging Face Hub، أما المحولات البعيدة ومسارات القياس عن بعد فمسارات شبكية منفصلة.",
          "يفيد بلاغ مستخدم مفتوح عن الإصدار 4.2.0 بأن قاعدة أسماء الأشخاص الصينية علّمت عناوين أقسام سريرية على أنها أسماء. وتعدّ سياسة الأمان تجاوز الإخفاء أو تسرب البيانات مشكلة أمنية يُبلَّغ عنها سراً."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح",
        "items": [
          "**مطورو مسارات معالجة النصوص السريرية** الذين يريدون بقاء البيانات في أنظمتهم.",
          "**فرق البحث** القادرة على قياس الأخطاء في موادها.",
          "**لا يناسب** من ينتظر تطبيقاً جاهزاً أو شهادة امتثال تلقائية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Omit Redact](/ar/power-local-llm/omit-redact-review)",
            "المنصات": "Windows, Mac (تجريبي)",
            "السعر / الترخيص": "فريميوم / احتكاري",
            "الفرق الرئيسي": "تطبيق سطح مكتب يحجب بيانات المستندات وملفات PDF والمسوحات والبريد دون اتصال"
          },
          {
            "التطبيق": "[OpenScribe](/ar/power-local-llm/openscribe-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "كاتب طبي بالذكاء الاصطناعي؛ يرسل نص التفريغ افتراضياً إلى نموذج مستضاف"
          },
          {
            "التطبيق": "[Mirobody](/ar/power-local-llm/mirobody-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "سجل صحي مستضاف ذاتياً مع خيار نموذج محلي"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenMed متوافق مع HIPAA؟",
            "a": "لا يدّعي المشروع ذلك بشأن نشرك له. استخدام الحزمة وحده لا يثبت الامتثال، وتلزم مراجعة خبير."
          },
          {
            "q": "هل يعمل OpenMed دون اتصال؟",
            "a": "نعم وفق README، متى وُضعت ملفات النموذج على الجهاز ووُجّهت المكتبة إلى المجلد المحلي."
          },
          {
            "q": "هل OpenMed جهاز طبي أو أداة تشخيص؟",
            "a": "تصفه المصادر المقروءة بأنه مكتبات للمطورين للاستخراج وإخفاء الهوية. لا تبنِ عليه قرارات طبية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OpenMed المطورين الذين يريدون لبنات محلية للنصوص السريرية ويستطيعون التحقق من النتائج. حدوده معلنة: لا ضمان امتثال، وخطر متبقٍ، وشروط نماذج متباينة. وإن أردت تطبيق حجب جاهزاً فانظر البدائل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع OpenMed وملف README](https://github.com/maziyarpanahi/openmed)",
          "[الإصدار 4.2.0](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[دليل الامتثال](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[سياسة الأمان](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[البلاغ 5968: قاعدة الأسماء والعناوين](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[موقع OpenMed](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Omit Redact](/ar/power-local-llm/omit-redact-review): تطبيق سطح مكتب يحجب بيانات المستندات وملفات PDF والمسوحات والبريد دون اتصال",
          "[مراجعة OpenScribe](/ar/power-local-llm/openscribe-review): كاتب طبي بالذكاء الاصطناعي؛ يرسل نص التفريغ افتراضياً إلى نموذج مستضاف",
          "[مراجعة Mirobody](/ar/power-local-llm/mirobody-review): سجل صحي مستضاف ذاتياً مع خيار نموذج محلي",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OpenMed 评测：本地脱敏有用，但不保证合规",
    "seoTitle": "OpenMed 评测：本地脱敏有用，但不保证合规",
    "intro": "[OpenMed](https://openmed.life/) 是一个 Apache-2.0 SDK，用您自己运行的模型抽取临床实体并从文本中去除个人信息。本评测依据 2026 年 12 月 25 日读取的代码仓库、4.2.0 版本、合规指南和项目网站。PromptQuorum 未安装也未测试 OpenMed。",
    "metaDescription": "OpenMed 在您自己的硬件上识别并去除临床文本中的个人信息，但项目明确表示不保证合规。本文依据公开资料介绍安装方式、使用限制和可选的替代工具。",
    "twitterDescription": "OpenMed 评测：在自有硬件上做临床文本抽取与脱敏的 Apache-2.0 库，不提供合规保证。",
    "audience": "需要从临床文本中抽取实体，或在不调用托管接口的情况下去除个人信息的开发者和医疗数据团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenMed 评测",
    "targetKeywords": [
      "OpenMed 评测",
      "OpenMed 脱敏",
      "本地临床实体识别",
      "本地去除个人信息"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**模型下载完成后，OpenMed 在您自己的硬件上完成临床实体识别和个人信息去除。** **但它并不能让您自动合规：项目表示，任何脱敏工具都无法保证合规或零残余风险。**",
    "quickAnswerTop": {
      "zh": {
        "question": "使用 OpenMed 时，患者文本会留在本机吗？",
        "answer": "本地核心运行时在模型下载后于您的机器上处理文本。模型下载、远程服务适配器、开启遥测的路径以及您自己配置的集成可能使用网络。",
        "bullets": [
          "需要 Python 3.11 或更高版本，另有 Swift、Android 和浏览器软件包。",
          "SDK 采用 Apache-2.0，模型和数据集另有各自条款。",
          "务必复核输出：脱敏可能漏掉或误标内容。"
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
        "label": "OpenMed 是什么？",
        "anchor": "what-is-openmed"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料可确认的内容",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与注意事项",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
            "text": "OpenMed 是一套开源工具，用运行在您电脑或手机上的模型从文本中提取医学术语和个人信息。"
          },
          {
            "type": "plain-terms",
            "text": "您交给它一段临床记录，它标出姓名、编号、疾病或药物，并可遮盖个人内容。最终仍需人工核对。"
          }
        ],
        "items": [
          "维护情况：读取到的最新发布版是 2026 年 12 月 20 日的 4.2.0，2026 年 12 月 25 日仍有提交。",
          "任务：临床实体识别、个人信息检测与去除；项目称有 35 种语言配备相应模型。",
          "平台：Linux、macOS 和 Windows 上的 Python，以及 Apple MLX、Swift、Android 和浏览器。",
          "许可：SDK 为 Apache-2.0，模型和数据条款不一。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目的仓库、文档和网站，读取于 2026 年 12 月 25 日。PromptQuorum 未运行任何模型，未评估准确率。本文不构成法律或医疗建议。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**核对版本号。** 网站和 README 称 4.3.0 为当前版本，Swift 和 Android 示例也要求该版本，但读取到的最新发布标签是 v4.2.0。",
          "**用自己的文档做验证。** 合规指南要求在本地验证；仅使用该 SDK 并不代表符合 HIPAA。",
          "**保护好 REST 服务。** README 示例用 `--host 0.0.0.0` 启动，会监听所有网络接口。如无其他机器需要访问，请改用 `127.0.0.1`。",
          "**不要把真实患者数据贴进云端智能体。** 项目的技能也可在编程智能体中运行，README 要求不要把真实健康数据粘贴到云端提示词里。"
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "OpenMed 是什么？",
        "content": [
          "**OpenMed 是一组代码库，而不是现成的桌面应用。** 您可从 Python、Swift、Kotlin 或 JavaScript 调用，或作为 REST 服务运行。",
          "它加载用于医学术语和个人标识的词元分类模型。离线使用时，把模型名称指向本地文件夹，库即可在不联系 Hugging Face Hub 的情况下加载。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "Python",
            "获取方法": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "项目": "Apple Silicon",
            "获取方法": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "项目": "REST 服务",
            "获取方法": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "项目": "移动端",
            "获取方法": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "项目": "官网",
            "获取方法": "[openmed.life](https://openmed.life/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "SDK 依据 Apache-2.0 免费使用。下载的每个模型都应检查许可，尤其是在商业或临床使用之前。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的内容",
        "items": [
          "**临床实体。** 面向疾病、药物和其他医学术语的模型。",
          "**脱敏。** 以 HIPAA、GDPR 和研究用途命名的策略配置；它们只是辅助，并非认证。",
          "**接口。** Python API、可选身份验证的 REST 服务、Swift 与 Android 软件包以及 npm 软件包。",
          "**离线模式。** 把文件拷贝到断网机器后，即可使用本地模型文件夹。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与注意事项",
        "content": [
          "**模型文件就位后，处理在本地进行。** 下载模型会连接 Hugging Face Hub；远程适配器和开启遥测的路径是另外的网络通道。",
          "有一条针对 4.2.0 版本的未关闭用户报告称，中文人名规则把临床章节标题标成了人名。安全政策将脱敏绕过或数据泄露视为需私下报告的安全问题。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**构建临床文本流水线的开发者**，且要求数据留在自有系统。",
          "**能够用自有材料测量错误率的研究团队。**",
          "**不适合**期待现成应用或自动合规证明的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Omit Redact](/zh/power-local-llm/omit-redact-review)",
            "平台": "Windows, Mac (测试版)",
            "价格 / 许可": "免费增值 / 专有",
            "主要区别": "离线遮盖文档、PDF、扫描件和邮件的桌面应用"
          },
          {
            "应用": "[OpenScribe](/zh/power-local-llm/openscribe-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "AI 医疗文书工具；默认会把转写文本发给托管模型"
          },
          {
            "应用": "[Mirobody](/zh/power-local-llm/mirobody-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "可选本地模型的自托管健康档案"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenMed 符合 HIPAA 吗？",
            "a": "项目并未就您的部署作此声明。仅使用 SDK 不代表合规，仍需专家审查。"
          },
          {
            "q": "OpenMed 能离线使用吗？",
            "a": "据 README，模型文件放到本机并让库指向本地文件夹后即可。"
          },
          {
            "q": "OpenMed 是医疗器械或诊断工具吗？",
            "a": "读取到的资料把它描述为用于抽取和脱敏的开发库。请勿据此做医疗决定。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OpenMed 适合需要本地临床文本组件、并能自行核验结果的开发者。项目公开说明了限制：不保证合规、存在残余风险、模型条款各异。如果您需要现成的遮盖应用，请看替代工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenMed 仓库与 README](https://github.com/maziyarpanahi/openmed)",
          "[4.2.0 版本](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[合规指南](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[安全政策](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[问题 5968：人名规则与标题](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[OpenMed 官网](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Omit Redact 评测](/zh/power-local-llm/omit-redact-review): 离线遮盖文档、PDF、扫描件和邮件的桌面应用",
          "[OpenScribe 评测](/zh/power-local-llm/openscribe-review): AI 医疗文书工具；默认会把转写文本发给托管模型",
          "[Mirobody 评测](/zh/power-local-llm/mirobody-review): 可选本地模型的自托管健康档案",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具的完整清单。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OpenMed 리뷰: 로컬 비식별화, 규정 준수는 보장 안 함",
    "seoTitle": "OpenMed 리뷰: 로컬 비식별화, 규정 준수는 보장 안 함",
    "intro": "[OpenMed](https://openmed.life/)는 직접 실행하는 모델로 임상 개체를 추출하고 텍스트에서 개인정보를 제거하는 Apache-2.0 SDK입니다. 이 리뷰는 2026년 12월 25일에 확인한 저장소, 4.2.0 릴리스, 규정 준수 가이드, 프로젝트 웹사이트를 바탕으로 합니다. PromptQuorum은 OpenMed를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "OpenMed는 임상 텍스트의 개인정보를 내 하드웨어에서 찾아 제거합니다. 다만 규정 준수는 보장하지 않습니다. 공개 자료를 바탕으로 설치, 한계, 대안을 정리했습니다.",
    "twitterDescription": "OpenMed 리뷰: 임상 텍스트 추출과 비식별화를 내 하드웨어에서 하는 Apache-2.0 라이브러리. 규정 준수 보장은 없습니다.",
    "audience": "임상 텍스트에서 개체를 추출하거나, 호스팅 API에 보내지 않고 개인정보를 제거하려는 개발자와 의료 데이터 팀.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenMed 리뷰",
    "targetKeywords": [
      "OpenMed 리뷰",
      "OpenMed 비식별화",
      "로컬 임상 개체명 인식",
      "개인정보 로컬 제거"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenMed는 모델을 내려받은 뒤 임상 개체 인식과 개인정보 제거를 내 하드웨어에서 실행합니다.** **하지만 규정 준수를 만들어 주지는 않습니다. 프로젝트는 어떤 비식별화 도구도 준수나 잔여 위험 0을 보장할 수 없다고 밝힙니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenMed를 쓰면 환자 텍스트가 내 기기에 남나요?",
        "answer": "로컬 핵심 런타임은 모델을 내려받은 뒤 텍스트를 내 컴퓨터에서 처리합니다. 다운로드, 원격 제공자 어댑터, 텔레메트리가 켜진 경로, 직접 구성한 연동은 네트워크를 사용할 수 있습니다.",
        "bullets": [
          "Python 3.11 이상이 필요하며 Swift, Android, 브라우저 패키지도 있습니다.",
          "SDK는 Apache-2.0이며 모델과 데이터셋은 별도 조건이 있습니다.",
          "결과를 반드시 확인하세요. 누락이나 오탐이 생길 수 있습니다."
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
        "label": "설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenMed란?",
        "anchor": "what-is-openmed"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인되는 내용",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 주의점",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "OpenMed는 컴퓨터나 휴대전화에서 돌아가는 모델로 텍스트의 의학 용어와 개인정보를 뽑아내는 오픈소스 도구 모음입니다."
          },
          {
            "type": "plain-terms",
            "text": "임상 기록을 넣으면 이름, 번호, 질환, 약물을 표시하고 개인정보를 가릴 수 있습니다. 최종 확인은 사람이 해야 합니다."
          }
        ],
        "items": [
          "유지보수: 확인한 최신 릴리스는 2026년 12월 20일의 4.2.0이며, 2026년 12월 25일에도 커밋이 있습니다.",
          "작업: 임상 개체 인식, 개인정보 탐지와 제거. 프로젝트는 35개 언어의 PII 모델을 내세웁니다.",
          "플랫폼: Linux, macOS, Windows의 Python과 Apple MLX, Swift, Android, 브라우저.",
          "라이선스: SDK는 Apache-2.0이며 모델과 데이터 조건은 다양합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 프로젝트 저장소, 문서, 웹사이트를 바탕으로 합니다. PromptQuorum은 모델을 실행하지 않았으며 정확도는 평가하지 않았습니다. 법률 또는 의료 자문이 아닙니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전에 확인할 것",
        "items": [
          "**버전 번호를 확인하세요.** 웹사이트와 README는 4.3.0을 최신으로 안내하고 Swift·Android 예제도 이를 요구하지만, 확인된 최신 릴리스 태그는 v4.2.0이었습니다.",
          "**자체 문서로 검증하세요.** 규정 준수 가이드는 현장 검증을 요구합니다. SDK 사용만으로는 HIPAA 준수가 성립하지 않습니다.",
          "**REST 서비스를 보호하세요.** README 예제는 `--host 0.0.0.0`으로 실행해 모든 네트워크 인터페이스에서 대기합니다. 다른 기기의 접근이 필요 없다면 `127.0.0.1`을 쓰세요.",
          "**실제 환자 데이터를 클라우드 에이전트에 붙여넣지 마세요.** 프로젝트의 스킬은 코딩 에이전트에서도 동작하지만, README는 실제 건강 정보를 호스팅 프롬프트에 넣지 말라고 안내합니다."
        ]
      },
      "overview": {
        "id": "what-is-openmed",
        "title": "OpenMed란?",
        "content": [
          "**OpenMed는 완성된 데스크톱 앱이 아니라 라이브러리 모음입니다.** Python, Swift, Kotlin, JavaScript에서 호출하거나 REST 서비스로 실행합니다.",
          "의학 용어와 개인 식별자용 토큰 분류 모델을 불러옵니다. 오프라인에서는 모델 이름에 로컬 폴더를 지정하면 Hugging Face Hub에 접속하지 않고 불러옵니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Python",
            "받는 방법": "`pip install --upgrade \"openmed[hf]\"`"
          },
          {
            "항목": "Apple Silicon",
            "받는 방법": "`pip install --upgrade \"openmed[mlx]\"`"
          },
          {
            "항목": "REST 서비스",
            "받는 방법": "`pip install --upgrade \"openmed[hf,service]\"`"
          },
          {
            "항목": "모바일",
            "받는 방법": "[OpenMedKit](https://github.com/maziyarpanahi/openmed/tree/master/swift/OpenMedKit), [Android](https://github.com/maziyarpanahi/openmed/tree/master/android)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[openmed.life](https://openmed.life/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed), Apache-2.0"
          }
        ],
        "note": "SDK는 Apache-2.0으로 무료입니다. 상업적 또는 임상 사용 전에는 내려받는 모든 모델의 라이선스를 확인하세요."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 내용",
        "items": [
          "**임상 개체.** 질환, 약물 등 의학 용어용 모델.",
          "**비식별화.** HIPAA, GDPR, 연구용 이름의 정책 프로필. 보조 수단일 뿐 인증이 아닙니다.",
          "**인터페이스.** Python API, 선택적 인증이 있는 REST 서비스, Swift·Android 패키지, npm 패키지.",
          "**오프라인 모드.** 파일을 복사해 두면 네트워크가 없는 기기에서도 로컬 모델 폴더를 쓸 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 주의점",
        "content": [
          "**모델 파일이 있으면 처리는 로컬에서 이루어집니다.** 모델을 내려받을 때 Hugging Face Hub에 접속하며, 원격 어댑터와 텔레메트리 경로는 별도의 네트워크 통로입니다.",
          "4.2.0 버전에 대해 중국어 인명 규칙이 임상 문서의 섹션 제목을 이름으로 표시했다는 미해결 사용자 보고가 있습니다. 보안 정책은 가림 우회나 정보 유출을 비공개로 신고할 보안 문제로 다룹니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**임상 텍스트 파이프라인을 만드는 개발자** 중 데이터를 자체 시스템에 두려는 사람.",
          "**자체 자료로 오류율을 측정할 수 있는 연구팀.**",
          "**완성된 앱이나 자동 준수 증명을 기대하는 사람에게는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Omit Redact](/ko/power-local-llm/omit-redact-review)",
            "플랫폼": "Windows, Mac (베타)",
            "가격 / 라이선스": "프리미엄(부분 유료) / 독점",
            "주요 차이": "문서, PDF, 스캔, 이메일을 오프라인에서 가리는 데스크톱 앱"
          },
          {
            "앱": "[OpenScribe](/ko/power-local-llm/openscribe-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "AI 진료 기록 도구. 기본 설정에서는 전사 텍스트가 호스팅 모델로 전송됩니다"
          },
          {
            "앱": "[Mirobody](/ko/power-local-llm/mirobody-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "로컬 모델 옵션이 있는 셀프 호스팅 건강 기록"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenMed는 HIPAA를 준수하나요?",
            "a": "사용자의 배포에 대해 프로젝트는 그렇게 주장하지 않습니다. SDK 사용만으로는 준수가 성립하지 않으며 전문가 검토가 필요합니다."
          },
          {
            "q": "OpenMed는 오프라인에서 동작하나요?",
            "a": "README에 따르면 모델 파일을 기기에 두고 로컬 폴더를 지정하면 됩니다."
          },
          {
            "q": "OpenMed는 의료기기나 진단 도구인가요?",
            "a": "확인한 자료는 추출과 비식별화를 위한 개발자용 라이브러리로 설명합니다. 의학적 판단의 근거로 삼지 마세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OpenMed는 임상 텍스트용 로컬 구성 요소가 필요하고 결과를 직접 검증할 수 있는 개발자에게 맞습니다. 한계는 분명히 밝혀져 있습니다. 규정 준수 보장이 없고 잔여 위험이 있으며 모델 조건이 다양합니다. 완성된 가림 앱이 필요하면 대안을 살펴보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenMed 저장소와 README](https://github.com/maziyarpanahi/openmed)",
          "[4.2.0 릴리스](https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0)",
          "[규정 준수 가이드](https://github.com/maziyarpanahi/openmed/blob/master/docs/compliance.md)",
          "[보안 정책](https://github.com/maziyarpanahi/openmed/blob/master/SECURITY.md)",
          "[보고 5968: 인명 규칙과 제목](https://github.com/maziyarpanahi/openmed/issues/5968)",
          "[OpenMed 웹사이트](https://openmed.life/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Omit Redact 리뷰](/ko/power-local-llm/omit-redact-review): 문서, PDF, 스캔, 이메일을 오프라인에서 가리는 데스크톱 앱",
          "[OpenScribe 리뷰](/ko/power-local-llm/openscribe-review): AI 진료 기록 도구. 기본 설정에서는 전사 텍스트가 호스팅 모델로 전송됩니다",
          "[Mirobody 리뷰](/ko/power-local-llm/mirobody-review): 로컬 모델 옵션이 있는 셀프 호스팅 건강 기록",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
