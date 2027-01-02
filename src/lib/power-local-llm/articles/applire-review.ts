// Applire Review: CV and cover letter for a job ad (Applire/Applire)
// Slug: applire-review. Companion to: resume-matcher-review, reactive-resume-review, dossier-review
// Sources (read 2027-01-02, no hands-on testing): repository README, CHANGELOG, SECURITY.md, ARCHITECTURE.md,
// release v0.50.6, applire.de. See docs/name-search-facts/applire.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-en.webp",
    "title": "Applire Review: Tailored CVs With Dates Copied by Code",
    "seoTitle": "Applire Review: Tailored CVs With Dates Copied by Code",
    "intro": "Applire is a free, AGPL-3.0 program you run yourself. You give it your old CVs and a job ad, it asks about what is missing, and it writes a CV and a cover letter for that job with the AI service you choose, including Ollama on your own computer. It is a beta. The latest release is [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), dated 1 January 2027, and the [repository](https://github.com/Applire/Applire) was changed the same day. This review rests on the repository and the [official site](https://applire.de/en/), read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Applire review: free app that turns your old CVs and a job ad into a CV and cover letter. Mac, Windows or Docker, with Ollama or a cloud model.",
    "twitterDescription": "Applire asks about what your CV is missing, then writes a CV and cover letter for the job ad. Free and open source.",
    "audience": "Job seekers who want a tailored CV and cover letter and want to see what each CV entry is based on.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Applire review",
    "targetKeywords": [
      "Applire review",
      "applire",
      "CV tailoring open source",
      "cover letter AI local",
      "Ollama CV",
      "self-hosted CV builder",
      "applire download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**Applire builds one profile from all your old CVs and writes a CV and cover letter for each job ad, and according to the project, code copies employers and dates from that profile.** **It installs as an app on Mac and Windows.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Applire run with a model on my own computer?",
        "answer": "Yes, through Ollama. The maker says it has not yet measured how good the writing is with local models.",
        "bullets": [
          "Reads old CVs in German or English as PDF, Word or photo.",
          "Asks one question at a time about gaps against the ad.",
          "Click a line to see the sentence or answer it rests on.",
          "Four templates, with PDF, Word and plain-text output."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Applire",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Applire?",
        "anchor": "what-is-applire"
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
            "text": "Applire is a self-hosted program that writes a CV and cover letter for one job ad from your own documents and answers."
          },
          {
            "type": "plain-terms",
            "text": "You add your old CVs, paste the ad, answer a few questions and check the two documents before you send them."
          }
        ],
        "items": [
          "Price: the program is free; a cloud AI provider bills you for its use.",
          "Apps: Mac with an Apple chip and Windows; Linux and Intel Macs use Docker or Python.",
          "Evidence: according to the project, CV entries without support in your material are left out.",
          "Status: beta, release 0.50.6 of 1 January 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository and the official site, read on 2 January 2027. Nothing was installed or run, so writing quality is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Applire",
        "content": "**Choose your AI service first, because Applire needs one to write.**",
        "items": [
          "Cost: the [site](https://applire.de/en/) gives a few cents to about $0.50 per application, paid to the provider. A ChatGPT or Claude subscription does not work as a key.",
          "Local models: Ollama needs no key. The [README](https://github.com/Applire/Applire) says local models were not measured and to expect weaker writing from small ones.",
          "Read every line: according to the maker, the cover letter, headline and summary may contain something without evidence.",
          "Unsigned apps: macOS and Windows warn at the first start and again after every new version.",
          "Marking: PDF and Word files are labelled as AI-generated in their metadata.",
          "Upgrading: 0.50 is a new program and does not take over data from version 0.48 or older."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-applire",
        "title": "What Is Applire?",
        "content": [
          "**Applire is one local program with a browser interface and a SQLite file on your computer.** Agents can also work with it over [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md).",
          "Its developer is Tobias Rosenbaum, and the [imprint](https://applire.de/impressum.html) gives an address in Germany."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Download the Mac or Windows app from the releases page, or use Docker or Python.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Mac app",
            "Details": "[GitHub releases](https://github.com/Applire/Applire/releases/tag/v0.50.6), Apple chip (M1 or newer), macOS 13 or newer"
          },
          {
            "Item": "Windows app",
            "Details": "[GitHub releases](https://github.com/Applire/Applire/releases/tag/v0.50.6), 64-bit installer"
          },
          {
            "Item": "Docker",
            "Details": "Download [docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml), set a password, run `docker compose up -d`"
          },
          {
            "Item": "Python",
            "Details": "Install the wheel from the release with `uv tool install`, then run `applire`"
          },
          {
            "Item": "Website",
            "Details": "[applire.de](https://applire.de/en/)"
          },
          {
            "Item": "Source code",
            "Details": "[Applire/Applire](https://github.com/Applire/Applire), AGPL-3.0"
          },
          {
            "Item": "Privacy policy",
            "Details": "[applire.de](https://applire.de/datenschutz.html), in German, covers the website"
          }
        ],
        "note": "The Docker setup answers at http://localhost:8484. To use Ollama from Docker, change its address in Applire."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the project's own documents; none has been tested here.**",
        "items": [
          "**One profile:** several CVs are merged, and where they contradict each other Applire asks once.",
          "**Fixed facts:** the [architecture document](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md) says employers and dates are not written by the model but copied from your profile.",
          "**Checks:** code compares numbers, tool names and words such as \"led\" with your evidence, and removes what still does not match.",
          "**Documents:** four templates in the company's colours where it finds them, written in German or English, and a read-back of the PDF the way applicant tracking software reads it.",
          "**Ollama context:** the [source code](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py) requests a larger context window per call, so that a long CV is not cut off at Ollama's default."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With Ollama, the maker says your documents and answers stay on your computer.** With a cloud provider, the text of your files, your answers and the ad are sent to it, according to [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md).",
          "In both cases Applire fetches a job link you paste and may visit the company's website for its colours. The project says it sends no usage statistics; an update check with GitHub runs only if you allow it. The database, including your API key, is not encrypted. On a server, one password opens every profile."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the maker's description. PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[Resume Matcher](/power-local-llm/resume-matcher-review)",
            "Platforms": "Mac, Windows, Linux, self-hosted",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "Tailors one master resume, with an ATS score"
          },
          {
            "App": "[Reactive Resume](/power-local-llm/reactive-resume-review)",
            "Platforms": "Web, self-hosted, iOS, Android",
            "Price / license": "Free, MIT",
            "Key difference": "Resume builder with its own editor, usable online"
          },
          {
            "App": "[Dossier](/power-local-llm/dossier-review)",
            "Platforms": "Windows, Linux, self-hosted",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Job search app that also tracks applications"
          }
        ],
        "note": "Choose by where your data should go and how much setup you accept. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Applire free?",
            "a": "The program is free under AGPL-3.0. Cloud model use is billed by the provider you pick."
          },
          {
            "q": "Which files can I give it?",
            "a": "CVs in German or English as PDF, Word or a photo of a printout."
          },
          {
            "q": "Does it send applications for me?",
            "a": "No. You download the documents and send them yourself."
          },
          {
            "q": "Can several people use one installation?",
            "a": "Yes, each with a profile, but whoever knows the password sees all of them."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Applire suits job seekers who want a CV they can back up in an interview. Use Ollama if your documents should stay at home, and read both documents before you send them."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/Applire/Applire), read 2 January 2027.",
          "[Release 0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), read 2 January 2027.",
          "[Architecture document](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), read 2 January 2027.",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md), read 2 January 2027.",
          "[applire.de](https://applire.de/en/) and [imprint](https://applire.de/impressum.html), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Resume Matcher Review](/power-local-llm/resume-matcher-review): tailor one master resume.",
          "[Reactive Resume Review](/power-local-llm/reactive-resume-review): open-source resume builder.",
          "[Local Writing and Document Apps Compared](/power-local-llm/local-ai-writing-document-apps-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Applire Review: Tailored CVs With Dates Copied by Code",
      "description": "Applire review: free app that turns your old CVs and a job ad into a CV and cover letter. Mac, Windows or Docker, with Ollama or a cloud model.",
      "url": "https://www.promptquorum.com/power-local-llm/applire-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Job seekers who want a tailored CV and cover letter and want to see what each CV entry is based on."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Applire"
        },
        {
          "@type": "Thing",
          "name": "CV tailoring"
        },
        {
          "@type": "Thing",
          "name": "Cover letters"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/applire-review"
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
          "name": "Applire Review",
          "item": "https://www.promptquorum.com/power-local-llm/applire-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-de.webp",
    "title": "Applire Test: Lebenslauf je Stelle, Zeiträume per Code",
    "seoTitle": "Applire Test: Lebenslauf je Stelle, Zeiträume per Code",
    "intro": "Applire ist ein kostenloses Programm unter AGPL-3.0, das Sie selbst betreiben. Sie geben ihm Ihre alten Lebensläufe und eine Stellenanzeige, es fragt nach dem, was fehlt, und schreibt mit dem KI-Dienst Ihrer Wahl, auch mit Ollama auf dem eigenen Rechner, Lebenslauf und Anschreiben für diese Stelle. Es ist eine Beta. Die neueste Version ist [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6) vom 1. Januar 2027, am [Repository](https://github.com/Applire/Applire) wurde am selben Tag gearbeitet. Grundlage sind Repository und [offizielle Website](https://applire.de/), gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Applire im Überblick: kostenlose App, die aus alten Lebensläufen und einer Anzeige Lebenslauf und Anschreiben erstellt. Mac, Windows oder Docker.",
    "twitterDescription": "Applire fragt nach dem, was im Lebenslauf fehlt, und schreibt dann Lebenslauf und Anschreiben für die Anzeige. Kostenlos und quelloffen.",
    "audience": "Bewerberinnen und Bewerber, die angepasste Unterlagen wollen und sehen möchten, worauf jeder Eintrag im Lebenslauf beruht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Applire Test",
    "targetKeywords": [
      "Applire Test",
      "applire",
      "lebenslauf mit ki erstellen lokal",
      "anschreiben ki open source",
      "ollama lebenslauf",
      "bewerbung ki selbst hosten",
      "applire download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**Applire macht aus allen alten Lebensläufen ein Profil und schreibt je Anzeige Lebenslauf und Anschreiben, und laut Projekt kopiert Programmcode Arbeitgeber und Zeiträume aus diesem Profil.** **Für Mac und Windows gibt es eine App.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Applire mit einem Modell auf dem eigenen Rechner?",
        "answer": "Ja, über Ollama. Wie gut die Texte mit lokalen Modellen werden, hat der Entwickler nach eigenen Angaben noch nicht gemessen.",
        "bullets": [
          "Liest alte Lebensläufe auf Deutsch oder Englisch als PDF, Word oder Foto.",
          "Fragt Lücken zur Anzeige einzeln ab.",
          "Ein Klick auf eine Zeile zeigt den Satz oder die Antwort dahinter.",
          "Vier Vorlagen, Ausgabe als PDF, Word und reiner Text."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Applire",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Applire?",
        "anchor": "what-is-applire"
      },
      {
        "label": "Bezug",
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
            "text": "Applire ist ein selbst betriebenes Programm, das aus Ihren Unterlagen und Antworten Lebenslauf und Anschreiben für eine Stellenanzeige schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen alte Lebensläufe ab, fügen die Anzeige ein, beantworten einige Fragen und prüfen beide Dokumente vor dem Versand."
          }
        ],
        "items": [
          "Preis: Das Programm ist kostenlos; ein Cloud-Anbieter rechnet die Nutzung ab.",
          "Apps: Mac mit Apple-Chip und Windows; Linux und Intel-Macs nutzen Docker oder Python.",
          "Belege: Laut Projekt werden Lebenslauf-Einträge ohne Beleg in Ihrem Material weggelassen.",
          "Stand: Beta, Version 0.50.6 vom 1. Januar 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository und offizielle Website, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt, die Textqualität ist nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Applire",
        "content": "**Wählen Sie zuerst den KI-Dienst, denn ohne ihn schreibt Applire nicht.**",
        "items": [
          "Kosten: Die [Website](https://applire.de/) nennt wenige Cent bis rund 0,50 $ je Bewerbung, zahlbar an den Anbieter. Ein ChatGPT- oder Claude-Abo reicht nicht als Schlüssel.",
          "Lokale Modelle: Ollama braucht keinen Schlüssel. Laut [README](https://github.com/Applire/Applire) wurden lokale Modelle nicht gemessen, bei kleinen ist mit schwächeren Texten zu rechnen.",
          "Jede Zeile lesen: Laut Entwickler können Anschreiben, Überschrift und Kurzprofil etwas ohne Beleg enthalten.",
          "Unsignierte Apps: macOS und Windows warnen beim ersten Start und nach jeder neuen Version erneut.",
          "Kennzeichnung: PDF- und Word-Dateien sind in den Metadaten als KI-erzeugt markiert.",
          "Umstieg: 0.50 ist ein neues Programm und übernimmt keine Daten aus Version 0.48 oder älter."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-applire",
        "title": "Was ist Applire?",
        "content": [
          "**Applire ist ein lokales Programm mit Oberfläche im Browser und einer SQLite-Datei auf Ihrem Rechner.** Auch KI-Agenten können über [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md) damit arbeiten.",
          "Entwickler ist Tobias Rosenbaum, das [Impressum](https://applire.de/impressum.html) nennt eine Anschrift in Deutschland."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Laden Sie die Mac- oder Windows-App von der Release-Seite oder nutzen Sie Docker oder Python.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Mac-App",
            "Angaben": "[GitHub-Releases](https://github.com/Applire/Applire/releases/tag/v0.50.6), Apple-Chip (M1 oder neuer), ab macOS 13"
          },
          {
            "Punkt": "Windows-App",
            "Angaben": "[GitHub-Releases](https://github.com/Applire/Applire/releases/tag/v0.50.6), 64-Bit-Installer"
          },
          {
            "Punkt": "Docker",
            "Angaben": "[docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml) laden, Passwort setzen, `docker compose up -d`"
          },
          {
            "Punkt": "Python",
            "Angaben": "Wheel aus dem Release mit `uv tool install` installieren, dann `applire` starten"
          },
          {
            "Punkt": "Website",
            "Angaben": "[applire.de](https://applire.de/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[Applire/Applire](https://github.com/Applire/Applire), AGPL-3.0"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[applire.de](https://applire.de/datenschutz.html), gilt für die Website"
          }
        ],
        "note": "Das Docker-Setup ist unter http://localhost:8484 erreichbar. Für Ollama muss dort dessen Adresse angepasst werden."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Die Funktionen stammen aus den Unterlagen des Projekts; getestet wurde hier keine.**",
        "items": [
          "**Ein Profil:** Mehrere Lebensläufe werden zusammengeführt, bei Widersprüchen fragt Applire einmal nach.",
          "**Feste Fakten:** Laut [Architekturdokument](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md) schreibt das Modell Arbeitgeber und Zeiträume nicht, sie werden aus dem Profil kopiert.",
          "**Prüfungen:** Code vergleicht Zahlen, Werkzeugnamen und Wörter wie „geleitet“ mit den Belegen und entfernt, was weiter nicht passt.",
          "**Dokumente:** vier Vorlagen in den Firmenfarben, sofern es sie findet, auf Deutsch oder Englisch, dazu wird das PDF so zurückgelesen wie von Bewerbermanagement-Software.",
          "**Ollama-Kontext:** Der [Quellcode](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py) fordert je Aufruf ein größeres Kontextfenster an, damit ein langer Lebenslauf nicht bei der Ollama-Voreinstellung abgeschnitten wird."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit Ollama bleiben Unterlagen und Antworten laut Entwickler auf Ihrem Rechner.** Bei einem Cloud-Anbieter gehen laut [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md) der Text der Dateien, die Antworten und die Anzeige dorthin.",
          "In beiden Fällen ruft Applire einen eingefügten Stellenlink ab und besucht gegebenenfalls die Firmenwebsite wegen der Farben. Laut Projekt werden keine Nutzungsstatistiken gesendet; die Versionsabfrage bei GitHub läuft nur mit Ihrer Erlaubnis. Die Datenbank samt API-Schlüssel ist nicht verschlüsselt. Auf einem Server öffnet ein Passwort jedes Profil."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das ist die Darstellung des Entwicklers. PromptQuorum hat weder Netzwerkverkehr noch Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/de/power-local-llm/resume-matcher-review)",
            "Plattformen": "Mac, Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Wichtigster Unterschied": "Passt einen Stamm-Lebenslauf an, mit ATS-Wert"
          },
          {
            "App": "[Reactive Resume](/de/power-local-llm/reactive-resume-review)",
            "Plattformen": "Web, selbst gehostet, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Lebenslauf-Baukasten mit eigenem Editor, auch online"
          },
          {
            "App": "[Dossier](/de/power-local-llm/dossier-review)",
            "Plattformen": "Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Bewerbungs-App, die auch Bewerbungen verwaltet"
          }
        ],
        "note": "Wählen Sie danach, wohin Ihre Daten gehen sollen und wie viel Einrichtung Sie akzeptieren. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Applire kostenlos?",
            "a": "Das Programm ist unter AGPL-3.0 kostenlos. Cloud-Modelle rechnet der gewählte Anbieter ab."
          },
          {
            "q": "Welche Dateien kann ich hineingeben?",
            "a": "Lebensläufe auf Deutsch oder Englisch als PDF, Word oder Foto eines Ausdrucks."
          },
          {
            "q": "Verschickt Applire die Bewerbung?",
            "a": "Nein. Sie laden die Dokumente herunter und versenden sie selbst."
          },
          {
            "q": "Können mehrere Personen eine Installation nutzen?",
            "a": "Ja, jede mit eigenem Profil, aber wer das Passwort kennt, sieht alle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Applire passt zu Menschen, die einen Lebenslauf wollen, den sie im Gespräch belegen können. Sollen die Unterlagen zu Hause bleiben, nutzen Sie Ollama, und lesen Sie beide Dokumente vor dem Versand."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/Applire/Applire), gelesen am 2. Januar 2027.",
          "[Version 0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), gelesen am 2. Januar 2027.",
          "[Architekturdokument](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), gelesen am 2. Januar 2027.",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md), gelesen am 2. Januar 2027.",
          "[applire.de](https://applire.de/) und [Impressum](https://applire.de/impressum.html), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Resume Matcher Test](/de/power-local-llm/resume-matcher-review): einen Stamm-Lebenslauf anpassen.",
          "[Reactive Resume Test](/de/power-local-llm/reactive-resume-review): quelloffener Lebenslauf-Baukasten.",
          "[Lokale Schreib- und Dokument-Apps im Vergleich](/de/power-local-llm/local-ai-writing-document-apps-compared): die Kategorietabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-fr.webp",
    "title": "Avis Applire : un CV adapté, avec des dates copiées par le code",
    "seoTitle": "Avis Applire : CV adapté, dates copiées par le code",
    "intro": "Applire est un programme gratuit sous AGPL-3.0 que vous faites tourner vous-même. Vous lui donnez vos anciens CV et une offre d'emploi, il vous interroge sur ce qui manque, puis rédige un CV et une lettre de motivation pour ce poste avec le service d'IA de votre choix, y compris Ollama sur votre ordinateur. C'est une bêta. La dernière version est la [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), du 1 janvier 2027, et le [dépôt](https://github.com/Applire/Applire) a été modifié le même jour. Cet article s'appuie sur le dépôt et le [site officiel](https://applire.de/en/), lus le 2 janvier 2027 ; PromptQuorum n'a ni installé ni testé l'application.",
    "metaDescription": "Avis Applire : application gratuite qui transforme vos anciens CV et une offre en CV et lettre de motivation. Mac, Windows ou Docker, Ollama possible.",
    "twitterDescription": "Applire demande ce qui manque à votre CV, puis rédige CV et lettre pour l'offre. Gratuit et open source.",
    "audience": "Candidats qui veulent un CV et une lettre adaptés et voir sur quoi repose chaque ligne du CV.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis Applire",
    "targetKeywords": [
      "avis Applire",
      "applire",
      "adapter son CV open source",
      "lettre de motivation IA locale",
      "CV Ollama",
      "générateur de CV auto-hébergé",
      "applire téléchargement"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**Applire tire un profil unique de tous vos anciens CV et rédige un CV et une lettre pour chaque offre ; selon le projet, le code copie employeurs et dates depuis ce profil.** **Une application existe pour Mac et Windows.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Applire fonctionne-t-il avec un modèle sur mon ordinateur ?",
        "answer": "Oui, via Ollama. Le développeur indique ne pas encore avoir mesuré la qualité de rédaction des modèles locaux.",
        "bullets": [
          "Lit d'anciens CV en allemand ou en anglais, en PDF, Word ou photo.",
          "Pose une question à la fois sur les écarts avec l'offre.",
          "Un clic sur une ligne montre la phrase ou la réponse qui la justifie.",
          "Quatre modèles, export PDF, Word et texte brut."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d'installer Applire",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce qu'Applire ?",
        "anchor": "what-is-applire"
      },
      {
        "label": "Obtenir l'application",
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
            "text": "Applire est un programme auto-hébergé qui rédige un CV et une lettre pour une offre à partir de vos documents et de vos réponses."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez vos anciens CV, collez l'offre, répondez à quelques questions et relisez les deux documents avant envoi."
          }
        ],
        "items": [
          "Prix : le programme est gratuit ; un fournisseur d'IA en ligne facture l'usage.",
          "Applications : Mac à puce Apple et Windows ; Linux et Mac Intel passent par Docker ou Python.",
          "Preuves : selon le projet, les lignes du CV sans appui dans vos données sont écartées.",
          "Statut : bêta, version 0.50.6 du 1 janvier 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D'après le dépôt et le site officiel, lus le 2 janvier 2027. Rien n'a été installé ni exécuté, la qualité des textes n'est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Applire",
        "content": "**Choisissez d'abord votre service d'IA, car Applire en a besoin pour rédiger.**",
        "items": [
          "Coût : le [site](https://applire.de/en/) indique de quelques centimes à environ 0,50 $ par candidature, payés au fournisseur. Un abonnement ChatGPT ou Claude ne sert pas de clé.",
          "Modèles locaux : Ollama ne demande pas de clé. Le [README](https://github.com/Applire/Applire) précise que les modèles locaux n'ont pas été mesurés et que les petits écrivent sans doute moins bien.",
          "Relisez tout : selon le développeur, la lettre, le titre et le résumé peuvent contenir un élément sans preuve.",
          "Applications non signées : macOS et Windows avertissent au premier lancement, puis à chaque nouvelle version.",
          "Marquage : les fichiers PDF et Word sont signalés comme générés par IA dans leurs métadonnées.",
          "Mise à niveau : la 0.50 est un nouveau programme et ne reprend pas les données de la 0.48 ou antérieures."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-applire",
        "title": "Qu'est-ce qu'Applire ?",
        "content": [
          "**Applire est un seul programme local avec une interface dans le navigateur et un fichier SQLite sur votre ordinateur.** Des agents peuvent aussi l'utiliser via [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md).",
          "Son développeur est Tobias Rosenbaum, et les [mentions légales](https://applire.de/impressum.html) indiquent une adresse en Allemagne."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l'application",
        "content": "**Téléchargez l'application Mac ou Windows sur la page des versions, ou utilisez Docker ou Python.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Application Mac",
            "Détails": "[Versions GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6), puce Apple (M1 ou plus récente), macOS 13 ou plus"
          },
          {
            "Élément": "Application Windows",
            "Détails": "[Versions GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6), installateur 64 bits"
          },
          {
            "Élément": "Docker",
            "Détails": "Télécharger [docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml), définir un mot de passe, lancer `docker compose up -d`"
          },
          {
            "Élément": "Python",
            "Détails": "Installer le paquet de la version avec `uv tool install`, puis lancer `applire`"
          },
          {
            "Élément": "Site web",
            "Détails": "[applire.de](https://applire.de/en/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[Applire/Applire](https://github.com/Applire/Applire), AGPL-3.0"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[applire.de](https://applire.de/datenschutz.html), en allemand, concerne le site"
          }
        ],
        "note": "L'installation Docker répond à l'adresse http://localhost:8484. Pour Ollama, il faut alors changer son adresse dans Applire."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent des documents du projet ; aucune n'a été testée ici.**",
        "items": [
          "**Un seul profil :** plusieurs CV sont fusionnés et, en cas de contradiction, Applire pose la question une fois.",
          "**Faits figés :** selon le [document d'architecture](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), le modèle n'écrit ni employeurs ni dates : ils sont copiés depuis votre profil.",
          "**Contrôles :** le code compare chiffres, noms d'outils et mots comme « dirigé » à vos preuves, et retire ce qui ne concorde toujours pas.",
          "**Documents :** quatre modèles aux couleurs de l'entreprise quand il les trouve, en allemand ou en anglais, et une relecture du PDF telle que la ferait un logiciel de recrutement.",
          "**Contexte Ollama :** le [code source](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py) demande à chaque appel une fenêtre de contexte plus large, pour qu'un long CV ne soit pas tronqué par le réglage par défaut d'Ollama."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec Ollama, le développeur indique que vos documents et réponses restent sur votre ordinateur.** Avec un fournisseur en ligne, le texte de vos fichiers, vos réponses et l'offre lui sont envoyés, d'après [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md).",
          "Dans les deux cas, Applire ouvre le lien d'offre collé et peut visiter le site de l'entreprise pour ses couleurs. Le projet dit n'envoyer aucune statistique d'usage ; la vérification de version auprès de GitHub n'a lieu qu'avec votre accord. La base de données, clé API comprise, n'est pas chiffrée. Sur un serveur, un seul mot de passe ouvre tous les profils."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s'agit de la description du développeur. PromptQuorum n'a ni inspecté le trafic réseau ni audité le code."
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
          "Principale différence"
        ],
        "rows": [
          {
            "Application": "[Resume Matcher](/fr/power-local-llm/resume-matcher-review)",
            "Plateformes": "Mac, Windows, Linux, auto-hébergé",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Principale différence": "Adapte un CV de base, avec un score ATS"
          },
          {
            "Application": "[Reactive Resume](/fr/power-local-llm/reactive-resume-review)",
            "Plateformes": "Web, auto-hébergé, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Principale différence": "Créateur de CV avec son éditeur, utilisable en ligne"
          },
          {
            "Application": "[Dossier](/fr/power-local-llm/dossier-review)",
            "Plateformes": "Windows, Linux, auto-hébergé",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Principale différence": "Application de recherche d'emploi avec suivi"
          }
        ],
        "note": "Choisissez selon la destination de vos données et l'installation que vous acceptez. Ces outils n'ont pas été testés les uns contre les autres."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Applire est-il gratuit ?",
            "a": "Le programme est gratuit sous AGPL-3.0. L'usage d'un modèle en ligne est facturé par le fournisseur choisi."
          },
          {
            "q": "Quels fichiers puis-je lui donner ?",
            "a": "Des CV en allemand ou en anglais, en PDF, Word ou photo d'un tirage papier."
          },
          {
            "q": "Envoie-t-il les candidatures ?",
            "a": "Non. Vous téléchargez les documents et les envoyez vous-même."
          },
          {
            "q": "Plusieurs personnes peuvent-elles partager une installation ?",
            "a": "Oui, chacune avec son profil, mais toute personne qui connaît le mot de passe les voit tous."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Applire convient à qui veut un CV qu'il saura défendre en entretien. Choisissez Ollama si vos documents doivent rester chez vous, et relisez les deux documents avant envoi."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/Applire/Applire), lus le 2 janvier 2027.",
          "[Version 0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), lue le 2 janvier 2027.",
          "[Document d'architecture](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), lu le 2 janvier 2027.",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md), lu le 2 janvier 2027.",
          "[applire.de](https://applire.de/en/) et [mentions légales](https://applire.de/impressum.html), lus le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Resume Matcher](/fr/power-local-llm/resume-matcher-review) : adapter un CV de base.",
          "[Avis Reactive Resume](/fr/power-local-llm/reactive-resume-review) : créateur de CV open source.",
          "[Comparatif des applications locales d'écriture et de documents](/fr/power-local-llm/local-ai-writing-document-apps-compared) : le tableau de la catégorie.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) : le catalogue complet."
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-es.webp",
    "title": "Applire: un currículum a medida con las fechas copiadas por código",
    "seoTitle": "Applire: currículum a medida, fechas copiadas por código",
    "intro": "Applire es un programa gratuito con licencia AGPL-3.0 que ejecutas tú mismo. Le das tus currículums antiguos y una oferta de empleo, te pregunta por lo que falta y escribe un currículum y una carta de presentación para ese puesto con el servicio de IA que elijas, incluido Ollama en tu propio equipo. Es una beta. La última versión es la [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), del 1 de enero de 2027, y el [repositorio](https://github.com/Applire/Applire) se modificó ese mismo día. Este artículo se basa en el repositorio y el [sitio oficial](https://applire.de/en/), leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la aplicación.",
    "metaDescription": "Análisis de Applire: app gratuita que convierte tus currículums antiguos y una oferta en currículum y carta. Mac, Windows o Docker, con Ollama o nube.",
    "twitterDescription": "Applire pregunta por lo que le falta a tu currículum y luego escribe currículum y carta para la oferta. Gratis y de código abierto.",
    "audience": "Personas que buscan empleo y quieren documentos a medida y ver en qué se basa cada línea del currículum.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Applire análisis",
    "targetKeywords": [
      "Applire análisis",
      "applire",
      "adaptar currículum código abierto",
      "carta de presentación IA local",
      "currículum Ollama",
      "creador de currículum autoalojado",
      "descargar applire"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**Applire reúne todos tus currículums antiguos en un perfil y escribe un currículum y una carta para cada oferta; según el proyecto, el código copia empresas y fechas desde ese perfil.** **Tiene aplicación para Mac y Windows.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Applire con un modelo en mi equipo?",
        "answer": "Sí, mediante Ollama. El desarrollador dice que todavía no ha medido la calidad de redacción con modelos locales.",
        "bullets": [
          "Lee currículums antiguos en alemán o inglés, en PDF, Word o foto.",
          "Pregunta de una en una por lo que falta frente a la oferta.",
          "Al pulsar una línea ves la frase o respuesta en que se apoya.",
          "Cuatro plantillas, con salida en PDF, Word y texto plano."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Applire",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Applire?",
        "anchor": "what-is-applire"
      },
      {
        "label": "Cómo obtenerlo",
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
            "text": "Applire es un programa autoalojado que escribe un currículum y una carta para una oferta a partir de tus documentos y respuestas."
          },
          {
            "type": "plain-terms",
            "text": "Añades tus currículums antiguos, pegas la oferta, respondes unas preguntas y revisas los dos documentos antes de enviarlos."
          }
        ],
        "items": [
          "Precio: el programa es gratis; un proveedor de IA en la nube cobra por su uso.",
          "Apps: Mac con chip de Apple y Windows; en Linux y Mac Intel se usa Docker o Python.",
          "Pruebas: según el proyecto, las líneas del currículum sin respaldo en tu material se omiten.",
          "Estado: beta, versión 0.50.6 del 1 de enero de 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio y el sitio oficial, leídos el 2 de enero de 2027. No se instaló ni ejecutó nada, así que no se valora la calidad de los textos."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Applire",
        "content": "**Elige primero el servicio de IA, porque Applire lo necesita para escribir.**",
        "items": [
          "Coste: el [sitio](https://applire.de/en/) indica desde unos céntimos hasta unos 0,50 $ por candidatura, pagados al proveedor. Una suscripción a ChatGPT o Claude no sirve como clave.",
          "Modelos locales: Ollama no necesita clave. El [README](https://github.com/Applire/Applire) dice que no se han medido y que cabe esperar textos más flojos con los pequeños.",
          "Revisa cada línea: según el desarrollador, la carta, el titular y el resumen pueden contener algo sin respaldo.",
          "Apps sin firmar: macOS y Windows avisan en el primer arranque y tras cada versión nueva.",
          "Marcado: los archivos PDF y Word llevan en sus metadatos la indicación de contenido generado por IA.",
          "Actualización: la 0.50 es un programa nuevo y no recupera datos de la 0.48 o anteriores."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-applire",
        "title": "¿Qué es Applire?",
        "content": [
          "**Applire es un único programa local con interfaz en el navegador y un archivo SQLite en tu equipo.** Los agentes también pueden usarlo mediante [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md).",
          "Lo desarrolla Tobias Rosenbaum, y el [aviso legal](https://applire.de/impressum.html) indica una dirección en Alemania."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**Descarga la app para Mac o Windows desde la página de versiones, o usa Docker o Python.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "App para Mac",
            "Detalles": "[Versiones en GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6), chip de Apple (M1 o posterior), macOS 13 o posterior"
          },
          {
            "Elemento": "App para Windows",
            "Detalles": "[Versiones en GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6), instalador de 64 bits"
          },
          {
            "Elemento": "Docker",
            "Detalles": "Descarga [docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml), define una contraseña y ejecuta `docker compose up -d`"
          },
          {
            "Elemento": "Python",
            "Detalles": "Instala el paquete de la versión con `uv tool install` y ejecuta `applire`"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[applire.de](https://applire.de/en/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[Applire/Applire](https://github.com/Applire/Applire), AGPL-3.0"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[applire.de](https://applire.de/datenschutz.html), en alemán, cubre el sitio web"
          }
        ],
        "note": "La instalación con Docker responde en http://localhost:8484. Para usar Ollama hay que cambiar su dirección en Applire."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de los documentos del proyecto; aquí no se ha probado ninguna.**",
        "items": [
          "**Un perfil:** varios currículums se unen y, si se contradicen, Applire pregunta una vez.",
          "**Datos fijos:** según el [documento de arquitectura](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), el modelo no escribe empresas ni fechas: se copian de tu perfil.",
          "**Comprobaciones:** el código compara cifras, nombres de herramientas y palabras como «dirigí» con tus pruebas, y elimina lo que sigue sin cuadrar.",
          "**Documentos:** cuatro plantillas con los colores de la empresa cuando los encuentra, en alemán o inglés, y una relectura del PDF como la haría un software de selección.",
          "**Contexto de Ollama:** el [código fuente](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py) pide en cada llamada una ventana de contexto mayor para que un currículum largo no se corte con el valor por defecto."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con Ollama, según el desarrollador, tus documentos y respuestas se quedan en tu equipo.** Con un proveedor en la nube, el texto de tus archivos, tus respuestas y la oferta se le envían, según [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md).",
          "En ambos casos, Applire abre el enlace de la oferta que pegues y puede visitar la web de la empresa para tomar sus colores. El proyecto dice que no envía estadísticas de uso; la consulta de versiones a GitHub solo se hace si la permites. La base de datos, con tu clave de API, no está cifrada. En un servidor, una sola contraseña abre todos los perfiles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la descripción del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/es/power-local-llm/resume-matcher-review)",
            "Plataformas": "Mac, Windows, Linux, autoalojado",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia principal": "Adapta un currículum base, con puntuación ATS"
          },
          {
            "App": "[Reactive Resume](/es/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, autoalojado, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Creador de currículums con editor propio, también en línea"
          },
          {
            "App": "[Dossier](/es/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, autoalojado",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "App de búsqueda de empleo con seguimiento"
          }
        ],
        "note": "Elige según adónde deban ir tus datos y cuánta instalación aceptes. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Applire es gratis?",
            "a": "El programa es gratuito bajo AGPL-3.0. El uso de modelos en la nube lo factura el proveedor elegido."
          },
          {
            "q": "¿Qué archivos admite?",
            "a": "Currículums en alemán o inglés en PDF, Word o foto de una copia impresa."
          },
          {
            "q": "¿Envía las candidaturas por mí?",
            "a": "No. Descargas los documentos y los envías tú."
          },
          {
            "q": "¿Pueden usarlo varias personas en una instalación?",
            "a": "Sí, cada una con su perfil, pero quien conozca la contraseña los ve todos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Applire encaja con quien quiere un currículum que pueda defender en una entrevista. Usa Ollama si tus documentos deben quedarse en casa y lee ambos antes de enviarlos."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/Applire/Applire), leídos el 2 de enero de 2027.",
          "[Versión 0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), leída el 2 de enero de 2027.",
          "[Documento de arquitectura](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), leído el 2 de enero de 2027.",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md), leído el 2 de enero de 2027.",
          "[applire.de](https://applire.de/en/) y [aviso legal](https://applire.de/impressum.html), leídos el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Resume Matcher](/es/power-local-llm/resume-matcher-review): adapta un currículum base.",
          "[Análisis de Reactive Resume](/es/power-local-llm/reactive-resume-review): creador de currículums de código abierto.",
          "[Comparativa de apps locales de escritura y documentos](/es/power-local-llm/local-ai-writing-document-apps-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-pt.webp",
    "title": "Applire: currículo sob medida com datas copiadas pelo código",
    "seoTitle": "Applire: currículo por vaga, datas copiadas pelo código",
    "intro": "O Applire é um programa gratuito sob a licença AGPL-3.0 que você mesmo executa. Você entrega a ele seus currículos antigos e um anúncio de vaga, ele pergunta o que falta e escreve um currículo e uma carta de apresentação para essa vaga com o serviço de IA que você escolher, inclusive o Ollama no seu computador. É uma versão beta. A versão mais recente é a [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), de 1 de janeiro de 2027, e o [repositório](https://github.com/Applire/Applire) foi alterado no mesmo dia. Este texto se baseia no repositório e no [site oficial](https://applire.de/en/), lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou o aplicativo.",
    "metaDescription": "Análise do Applire: app gratuito que transforma currículos antigos e uma vaga em currículo e carta. Mac, Windows ou Docker, com Ollama ou nuvem.",
    "twitterDescription": "O Applire pergunta o que falta no currículo e depois escreve currículo e carta para a vaga. Gratuito e de código aberto.",
    "audience": "Candidatos que querem documentos sob medida e ver em que se baseia cada linha do currículo.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Applire análise",
    "targetKeywords": [
      "Applire análise",
      "applire",
      "adaptar currículo código aberto",
      "carta de apresentação IA local",
      "currículo Ollama",
      "criador de currículo auto-hospedado",
      "baixar applire"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**O Applire junta todos os seus currículos antigos em um perfil e escreve currículo e carta para cada vaga; segundo o projeto, o código copia empregadores e datas desse perfil.** **Há aplicativo para Mac e Windows.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Applire funciona com um modelo no meu computador?",
        "answer": "Sim, pelo Ollama. O desenvolvedor informa que ainda não mediu a qualidade da escrita com modelos locais.",
        "bullets": [
          "Lê currículos antigos em alemão ou inglês, em PDF, Word ou foto.",
          "Pergunta uma coisa de cada vez sobre o que falta para a vaga.",
          "Um clique em uma linha mostra a frase ou resposta que a sustenta.",
          "Quatro modelos, com saída em PDF, Word e texto simples."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Applire",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Applire?",
        "anchor": "what-is-applire"
      },
      {
        "label": "Como obter",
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
            "text": "O Applire é um programa auto-hospedado que escreve currículo e carta para uma vaga a partir dos seus documentos e respostas."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona currículos antigos, cola a vaga, responde algumas perguntas e revisa os dois documentos antes de enviar."
          }
        ],
        "items": [
          "Preço: o programa é gratuito; um provedor de IA na nuvem cobra pelo uso.",
          "Apps: Mac com chip Apple e Windows; Linux e Mac Intel usam Docker ou Python.",
          "Evidências: segundo o projeto, linhas do currículo sem apoio no seu material ficam de fora.",
          "Situação: beta, versão 0.50.6 de 1 de janeiro de 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório e no site oficial, lidos em 2 de janeiro de 2027. Nada foi instalado ou executado, então a qualidade dos textos não foi avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Applire",
        "content": "**Escolha primeiro o serviço de IA, pois o Applire precisa dele para escrever.**",
        "items": [
          "Custo: o [site](https://applire.de/en/) indica de poucos centavos a cerca de US$ 0,50 por candidatura, pagos ao provedor. Uma assinatura do ChatGPT ou do Claude não serve como chave.",
          "Modelos locais: o Ollama não exige chave. O [README](https://github.com/Applire/Applire) diz que eles não foram medidos e que modelos pequenos tendem a escrever pior.",
          "Leia cada linha: segundo o desenvolvedor, a carta, o título e o resumo podem conter algo sem evidência.",
          "Apps sem assinatura: macOS e Windows avisam na primeira abertura e a cada nova versão.",
          "Marcação: os arquivos PDF e Word são identificados como gerados por IA nos metadados.",
          "Atualização: a 0.50 é um programa novo e não aproveita dados da 0.48 ou anteriores."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-applire",
        "title": "O que é o Applire?",
        "content": [
          "**O Applire é um único programa local com interface no navegador e um arquivo SQLite no seu computador.** Agentes também podem usá-lo por [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md).",
          "O desenvolvedor é Tobias Rosenbaum, e o [expediente legal](https://applire.de/impressum.html) informa um endereço na Alemanha."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Baixe o app para Mac ou Windows na página de versões, ou use Docker ou Python.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "App para Mac",
            "Detalhes": "[Versões no GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6), chip Apple (M1 ou mais novo), macOS 13 ou superior"
          },
          {
            "Item": "App para Windows",
            "Detalhes": "[Versões no GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6), instalador de 64 bits"
          },
          {
            "Item": "Docker",
            "Detalhes": "Baixe o [docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml), defina uma senha e rode `docker compose up -d`"
          },
          {
            "Item": "Python",
            "Detalhes": "Instale o pacote da versão com `uv tool install` e rode `applire`"
          },
          {
            "Item": "Site",
            "Detalhes": "[applire.de](https://applire.de/en/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[Applire/Applire](https://github.com/Applire/Applire), AGPL-3.0"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[applire.de](https://applire.de/datenschutz.html), em alemão, vale para o site"
          }
        ],
        "note": "A instalação com Docker responde em http://localhost:8484. Para usar o Ollama, é preciso ajustar o endereço dele no Applire."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm dos documentos do projeto; nenhum foi testado aqui.**",
        "items": [
          "**Um perfil:** vários currículos são unidos e, quando se contradizem, o Applire pergunta uma vez.",
          "**Fatos fixos:** segundo o [documento de arquitetura](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), o modelo não escreve empregadores nem datas: eles são copiados do seu perfil.",
          "**Verificações:** o código compara números, nomes de ferramentas e palavras como \"liderei\" com as evidências e remove o que continua sem bater.",
          "**Documentos:** quatro modelos nas cores da empresa quando as encontra, em alemão ou inglês, e uma releitura do PDF como faria um software de recrutamento.",
          "**Contexto do Ollama:** o [código-fonte](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py) pede em cada chamada uma janela de contexto maior, para que um currículo longo não seja cortado no padrão do Ollama."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com o Ollama, segundo o desenvolvedor, seus documentos e respostas ficam no seu computador.** Com um provedor na nuvem, o texto dos arquivos, as respostas e a vaga são enviados a ele, conforme o [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md).",
          "Nos dois casos, o Applire abre o link da vaga que você colar e pode visitar o site da empresa para pegar as cores. O projeto diz não enviar estatísticas de uso; a consulta de versão ao GitHub só ocorre com sua permissão. O banco de dados, com sua chave de API, não é criptografado. Em um servidor, uma única senha abre todos os perfis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta é a descrição do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/pt/power-local-llm/resume-matcher-review)",
            "Plataformas": "Mac, Windows, Linux, auto-hospedado",
            "Preço / licença": "Grátis, Apache-2.0",
            "Principal diferença": "Adapta um currículo base, com pontuação ATS"
          },
          {
            "App": "[Reactive Resume](/pt/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, auto-hospedado, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Criador de currículos com editor próprio, usável online"
          },
          {
            "App": "[Dossier](/pt/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, auto-hospedado",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "App de busca de emprego com acompanhamento"
          }
        ],
        "note": "Escolha conforme o destino dos seus dados e a instalação que aceita fazer. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Applire é gratuito?",
            "a": "O programa é gratuito sob a AGPL-3.0. O uso de modelos na nuvem é cobrado pelo provedor escolhido."
          },
          {
            "q": "Que arquivos posso usar?",
            "a": "Currículos em alemão ou inglês em PDF, Word ou foto de uma cópia impressa."
          },
          {
            "q": "Ele envia as candidaturas?",
            "a": "Não. Você baixa os documentos e envia por conta própria."
          },
          {
            "q": "Várias pessoas podem usar a mesma instalação?",
            "a": "Sim, cada uma com seu perfil, mas quem sabe a senha vê todos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Applire serve a quem quer um currículo que consiga sustentar na entrevista. Use o Ollama se os documentos devem ficar em casa e leia os dois antes de enviar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/Applire/Applire), lidos em 2 de janeiro de 2027.",
          "[Versão 0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6), lida em 2 de janeiro de 2027.",
          "[Documento de arquitetura](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), lido em 2 de janeiro de 2027.",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md), lido em 2 de janeiro de 2027.",
          "[applire.de](https://applire.de/en/) e [expediente legal](https://applire.de/impressum.html), lidos em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Resume Matcher](/pt/power-local-llm/resume-matcher-review): adaptar um currículo base.",
          "[Análise do Reactive Resume](/pt/power-local-llm/reactive-resume-review): criador de currículos de código aberto.",
          "[Comparação de apps locais de escrita e documentos](/pt/power-local-llm/local-ai-writing-document-apps-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-ja.webp",
    "title": "Applireレビュー：日付をコードが転記する応募書類作成ツール",
    "seoTitle": "Applireレビュー：日付をコードが転記する書類作成ツール",
    "intro": "Applireは、AGPL-3.0で公開されている無料の自己運用型プログラムです。過去の履歴書と求人情報を渡すと、足りない点を質問したうえで、選んだAIサービス（自分のパソコンのOllamaを含む）を使い、その求人向けの履歴書と送付状を書きます。現在はベータ版です。最新版は2027年1月1日の[0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6)で、[リポジトリ](https://github.com/Applire/Applire)も同日に更新されています。本記事は2027年1月2日に確認したリポジトリと[公式サイト](https://applire.de/en/)に基づくもので、PromptQuorumはアプリの導入もテストもしていません。",
    "metaDescription": "Applireレビュー：過去の履歴書と求人情報から、応募先向けの履歴書と送付状を作る無料アプリ。Mac、Windows、Dockerに対応し、Ollamaも使えます。",
    "twitterDescription": "Applireは履歴書に足りない点を質問し、求人向けの履歴書と送付状を書きます。無料のオープンソースです。",
    "audience": "応募先に合わせた書類がほしく、履歴書の各項目の根拠も確認したい求職者。",
    "readTime": "5分で読めます",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Applire レビュー",
    "targetKeywords": [
      "Applire レビュー",
      "applire",
      "履歴書 作成 オープンソース",
      "送付状 AI ローカル",
      "Ollama 履歴書",
      "履歴書ツール セルフホスト",
      "applire ダウンロード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**Applireは過去の履歴書を一つのプロフィールにまとめ、求人ごとに履歴書と送付状を書きます。プロジェクトによると、勤務先と日付はコードがそのプロフィールから転記します。** **MacとWindows向けのアプリがあります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Applireは自分のパソコンのモデルで動きますか？",
        "answer": "はい、Ollama経由で使えます。開発者は、ローカルモデルでの文章の品質はまだ測定していないとしています。",
        "bullets": [
          "ドイツ語か英語の履歴書をPDF、Word、写真で読み込みます。",
          "求人との差を一問ずつ質問します。",
          "行をクリックすると、根拠の文や回答が表示されます。",
          "テンプレートは4種類。PDF、Word、テキストで出力します。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Applireを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Applireとは",
        "anchor": "what-is-applire"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "Applireは、手元の書類と回答から求人向けの履歴書と送付状を書く、自己運用型のプログラムです。"
          },
          {
            "type": "plain-terms",
            "text": "過去の履歴書を入れ、求人情報を貼り、いくつかの質問に答え、二つの書類を確認してから送ります。"
          }
        ],
        "items": [
          "料金：プログラムは無料。クラウドAIの利用料は提供元が請求します。",
          "アプリ：Appleチップ搭載MacとWindows向け。LinuxとIntel MacはDockerかPythonで使います。",
          "根拠：プロジェクトによると、手元の情報に裏付けのない履歴書の項目は省かれます。",
          "状態：ベータ版。2027年1月1日の0.50.6です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に確認したリポジトリと公式サイトに基づきます。導入も実行もしていないため、文章の品質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Applireを導入する前に",
        "content": "**文章の作成にはAIサービスが必要なので、まず利用先を決めてください。**",
        "items": [
          "費用：[公式サイト](https://applire.de/en/)によると1件の応募につき数セントから約0.50ドルで、提供元に支払います。ChatGPTやClaudeの定額プランはキーとして使えません。",
          "ローカルモデル：Ollamaはキーが不要です。[README](https://github.com/Applire/Applire)は、ローカルモデルは未測定で、小さいモデルは文章が弱くなると見込むよう述べています。",
          "全行を確認：開発者によると、送付状、見出し、要約には根拠のない内容が含まれる場合があります。",
          "未署名のアプリ：macOSとWindowsは初回起動時と新版のたびに警告を出します。",
          "表示：PDFとWordのファイルは、メタデータでAI生成と記されます。",
          "移行：0.50は新しいプログラムで、0.48以前のデータは引き継ぎません。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-applire",
        "title": "Applireとは",
        "content": [
          "**Applireは、ブラウザで操作するローカルのプログラムで、データはパソコン内のSQLiteファイルに保存されます。** AIエージェントは[MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md)で利用できます。",
          "開発者はTobias Rosenbaum氏で、[運営者情報](https://applire.de/impressum.html)にはドイツの住所が記載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**MacまたはWindows版はリリースページから入手します。DockerやPythonでも使えます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Macアプリ",
            "内容": "[GitHubリリース](https://github.com/Applire/Applire/releases/tag/v0.50.6)、Appleチップ（M1以降）、macOS 13以降"
          },
          {
            "項目": "Windowsアプリ",
            "内容": "[GitHubリリース](https://github.com/Applire/Applire/releases/tag/v0.50.6)、64ビット版インストーラー"
          },
          {
            "項目": "Docker",
            "内容": "[docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml)を取得し、パスワードを設定して `docker compose up -d`"
          },
          {
            "項目": "Python",
            "内容": "リリースのパッケージを `uv tool install` で入れ、`applire` を実行"
          },
          {
            "項目": "公式サイト",
            "内容": "[applire.de](https://applire.de/en/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[Applire/Applire](https://github.com/Applire/Applire)、AGPL-3.0"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[applire.de](https://applire.de/datenschutz.html)、ドイツ語。対象はウェブサイト"
          }
        ],
        "note": "Dockerでは http://localhost:8484 で開きます。Ollamaを使うにはそのアドレスの変更が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下はプロジェクトの資料に基づく機能で、本記事では検証していません。**",
        "items": [
          "**一つのプロフィール：** 複数の履歴書を統合し、内容が食い違う場合は一度だけ確認します。",
          "**固定される事実：** [設計文書](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md)によると、勤務先と日付はモデルが書かず、プロフィールから転記されます。",
          "**検査：** コードが数値、ツール名、「率いた」などの語を根拠と照合し、なお合わない内容は削除します。",
          "**書類：** 4つのテンプレート（企業サイトで色が見つかればその色を使用）で、ドイツ語か英語で作成します。採用管理ソフトのようにPDFを読み戻す確認もあります。",
          "**Ollamaの文脈長：** [ソースコード](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py)は呼び出しごとに大きめの文脈長を指定し、長い履歴書が既定値で切れないようにしています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者によると、Ollamaを使えば書類と回答はパソコン内にとどまります。** クラウドの提供元を使う場合は、[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md)によると、ファイルの本文、回答、求人情報が送られます。",
          "どちらの場合も、貼り付けた求人リンクを読み込み、色を取得するために企業サイトを訪れることがあります。プロジェクトは利用統計を送らないとしており、GitHubへの更新確認は許可した場合だけです。APIキーを含むデータベースは暗号化されていません。サーバーでは一つのパスワードで全プロフィールが開きます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の説明です。PromptQuorumは通信内容の確認もコード監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "料金・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Resume Matcher](/ja/power-local-llm/resume-matcher-review)",
            "対応環境": "Mac、Windows、Linux、自己運用",
            "料金・ライセンス": "無料、Apache-2.0",
            "主な違い": "基本の履歴書を調整し、ATSスコアを表示"
          },
          {
            "アプリ": "[Reactive Resume](/ja/power-local-llm/reactive-resume-review)",
            "対応環境": "Web、自己運用、iOS、Android",
            "料金・ライセンス": "無料、MIT",
            "主な違い": "独自エディター付きの履歴書作成。オンライン利用も可"
          },
          {
            "アプリ": "[Dossier](/ja/power-local-llm/dossier-review)",
            "対応環境": "Windows、Linux、自己運用",
            "料金・ライセンス": "無料、AGPL-3.0",
            "主な違い": "応募状況の管理もできる就職活動アプリ"
          }
        ],
        "note": "データの行き先と、許容できる準備の手間で選んでください。これらを比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Applireは無料ですか？",
            "a": "プログラムはAGPL-3.0で無料です。クラウドのモデル利用は選んだ提供元が請求します。"
          },
          {
            "q": "どんなファイルを読み込めますか？",
            "a": "ドイツ語か英語の履歴書を、PDF、Word、印刷物の写真で読み込めます。"
          },
          {
            "q": "応募の送信も代行しますか？",
            "a": "いいえ。書類を保存して自分で送ります。"
          },
          {
            "q": "一つの環境を複数人で使えますか？",
            "a": "はい、各自のプロフィールを持てますが、パスワードを知る人は全員分を見られます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Applireは、面接で説明できる履歴書を作りたい人に向いています。書類を手元に置きたい場合はOllamaを使い、送る前に二つとも読み直してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/Applire/Applire)、2027年1月2日確認。",
          "[バージョン0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6)、2027年1月2日確認。",
          "[設計文書](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md)、2027年1月2日確認。",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md)、2027年1月2日確認。",
          "[applire.de](https://applire.de/en/)と[運営者情報](https://applire.de/impressum.html)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Resume Matcherレビュー](/ja/power-local-llm/resume-matcher-review)：基本の履歴書を調整する。",
          "[Reactive Resumeレビュー](/ja/power-local-llm/reactive-resume-review)：オープンソースの履歴書作成ツール。",
          "[ローカル文章・文書アプリ比較](/ja/power-local-llm/local-ai-writing-document-apps-compared)：カテゴリーの比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全カタログ。"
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-zh.webp",
    "title": "Applire 评测：任职日期由程序复制的定制简历工具",
    "seoTitle": "Applire 评测：任职日期由程序复制的定制简历工具",
    "intro": "Applire 是一款采用 AGPL-3.0 许可、需自行运行的免费程序。您提供旧简历和招聘启事，它会询问缺少的内容，再用您选择的 AI 服务（包括本机的 Ollama）为该职位撰写简历和求职信。目前仍是测试版。最新版本为 2027年1月1日发布的 [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6)，[代码仓库](https://github.com/Applire/Applire)当天也有改动。本文依据 2027年1月2日查阅的代码仓库和[官方网站](https://applire.de/en/)写成，PromptQuorum 未安装或测试过该应用。",
    "metaDescription": "Applire 评测：免费应用，根据旧简历和招聘启事生成针对该职位的简历与求职信。支持 Mac、Windows 和 Docker，可用 Ollama 本地模型或云端模型。",
    "twitterDescription": "Applire 先询问简历缺少什么，再针对招聘启事撰写简历和求职信。免费开源。",
    "audience": "希望获得针对职位的求职材料，并想核对简历每一条依据的求职者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Applire 评测",
    "targetKeywords": [
      "Applire 评测",
      "applire",
      "定制简历 开源",
      "求职信 AI 本地",
      "Ollama 简历",
      "简历工具 自托管",
      "applire 下载"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**Applire 把您的旧简历合并成一份档案，并按每份招聘启事撰写简历和求职信；项目称，雇主和日期由程序从档案中复制。** **Mac 和 Windows 有现成应用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Applire 能用我电脑上的模型吗？",
        "answer": "可以，通过 Ollama。开发者称尚未测评本地模型的写作质量。",
        "bullets": [
          "读取德语或英语旧简历，支持 PDF、Word 或照片。",
          "针对与招聘启事的差距逐个提问。",
          "点击某一行即可查看它依据的原句或回答。",
          "四种模板，可导出 PDF、Word 和纯文本。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Applire 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Applire 是什么？",
        "anchor": "what-is-applire"
      },
      {
        "label": "如何获取",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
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
            "text": "Applire 是一款自行运行的程序，根据您的材料和回答，为某份招聘启事撰写简历和求职信。"
          },
          {
            "type": "plain-terms",
            "text": "放入旧简历，粘贴招聘启事，回答几个问题，发送前检查两份文档。"
          }
        ],
        "items": [
          "价格：程序免费；云端 AI 服务商按使用量收费。",
          "应用：Apple 芯片 Mac 和 Windows；Linux 与 Intel Mac 使用 Docker 或 Python。",
          "依据：项目称，在您的材料中找不到支撑的简历条目会被省略。",
          "状态：测试版，0.50.6，发布于 2027年1月1日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日查阅的代码仓库和官方网站。未安装或运行任何内容，因此不评价文字质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Applire 之前",
        "content": "**Applire 需要 AI 服务才能写作，请先选定服务。**",
        "items": [
          "费用：[官网](https://applire.de/en/)称每份申请从几美分到约 0.50 美元，支付给服务商。ChatGPT 或 Claude 订阅不能当作密钥使用。",
          "本地模型：Ollama 无需密钥。[README](https://github.com/Applire/Applire) 称尚未测评本地模型，小模型的文字预计较弱。",
          "逐行检查：开发者称，求职信、标题和个人简介中可能出现没有依据的内容。",
          "未签名应用：macOS 和 Windows 在首次启动及每次更新后都会发出警告。",
          "标记：PDF 和 Word 文件的元数据中标明由 AI 生成。",
          "升级：0.50 是全新程序，不会导入 0.48 及更早版本的数据。"
        ],
        "note": "查阅于 2027年1月2日。"
      },
      "overview": {
        "id": "what-is-applire",
        "title": "Applire 是什么？",
        "content": [
          "**Applire 是一个本地程序，在浏览器中操作，数据存放在您电脑上的 SQLite 文件里。** AI 代理也可以通过 [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md) 使用它。",
          "开发者为 Tobias Rosenbaum，[法律声明页](https://applire.de/impressum.html)列出的地址在德国。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取",
        "content": "**在发布页面下载 Mac 或 Windows 应用，也可以用 Docker 或 Python。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Mac 应用",
            "说明": "[GitHub 发布页](https://github.com/Applire/Applire/releases/tag/v0.50.6)，Apple 芯片（M1 或更新），macOS 13 及以上"
          },
          {
            "项目": "Windows 应用",
            "说明": "[GitHub 发布页](https://github.com/Applire/Applire/releases/tag/v0.50.6)，64 位安装程序"
          },
          {
            "项目": "Docker",
            "说明": "下载 [docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml)，设置密码后运行 `docker compose up -d`"
          },
          {
            "项目": "Python",
            "说明": "用 `uv tool install` 安装发布包，然后运行 `applire`"
          },
          {
            "项目": "官方网站",
            "说明": "[applire.de](https://applire.de/en/)"
          },
          {
            "项目": "源代码",
            "说明": "[Applire/Applire](https://github.com/Applire/Applire)，AGPL-3.0"
          },
          {
            "项目": "隐私政策",
            "说明": "[applire.de](https://applire.de/datenschutz.html)，德语，适用于网站"
          }
        ],
        "note": "用 Docker 部署后访问 http://localhost:8484。使用 Ollama 时需修改其地址。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": "**以下功能来自项目自己的文档，本文未做任何测试。**",
        "items": [
          "**一份档案：** 多份简历会合并，内容互相矛盾时 Applire 会询问一次。",
          "**固定事实：** [架构文档](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md)称，雇主和日期不由模型撰写，而是从档案中复制。",
          "**核查：** 程序把数字、工具名称以及“带领”之类的词与依据比对，仍不相符的内容会被删除。",
          "**文档：** 四种模板（如能找到公司配色则采用），用德语或英语撰写，并按招聘系统的读取方式回读 PDF。",
          "**Ollama 上下文：** [源代码](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py)每次调用都申请更大的上下文窗口，避免长简历在 Ollama 默认设置下被截断。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称，使用 Ollama 时，您的材料和回答留在本机。** 据 [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md)，使用云端服务商时，文件文字、您的回答和招聘启事会发送给该服务商。",
          "两种情况下，Applire 都会打开您粘贴的职位链接，并可能访问公司网站获取配色。项目称不发送使用统计；只有经您允许才向 GitHub 查询新版本。包含 API 密钥的数据库未加密。部署在服务器上时，一个密码可打开所有档案。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说明。PromptQuorum 未检查网络流量，也未审计代码。"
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
            "应用": "[Resume Matcher](/zh/power-local-llm/resume-matcher-review)",
            "平台": "Mac、Windows、Linux、自托管",
            "价格 / 许可": "免费，Apache-2.0",
            "主要区别": "改写一份主简历，带 ATS 评分"
          },
          {
            "应用": "[Reactive Resume](/zh/power-local-llm/reactive-resume-review)",
            "平台": "网页、自托管、iOS、Android",
            "价格 / 许可": "免费，MIT",
            "主要区别": "自带编辑器的简历制作工具，可在线使用"
          },
          {
            "应用": "[Dossier](/zh/power-local-llm/dossier-review)",
            "平台": "Windows、Linux、自托管",
            "价格 / 许可": "免费，AGPL-3.0",
            "主要区别": "兼做投递跟踪的求职应用"
          }
        ],
        "note": "请按数据去向和可接受的部署工作量来选择。这些工具未做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Applire 免费吗？",
            "a": "程序按 AGPL-3.0 免费提供。云端模型的费用由所选服务商收取。"
          },
          {
            "q": "可以导入哪些文件？",
            "a": "德语或英语简历，支持 PDF、Word 或打印件照片。"
          },
          {
            "q": "它会替我投递吗？",
            "a": "不会。您下载文档后自行发送。"
          },
          {
            "q": "多人能共用一套安装吗？",
            "a": "可以，各有各的档案，但知道密码的人能看到全部档案。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Applire 适合希望简历内容在面试中经得起追问的人。想让材料留在本机就用 Ollama，发送前请通读两份文档。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/Applire/Applire)，查阅于 2027年1月2日。",
          "[0.50.6 版本](https://github.com/Applire/Applire/releases/tag/v0.50.6)，查阅于 2027年1月2日。",
          "[架构文档](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md)，查阅于 2027年1月2日。",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md)，查阅于 2027年1月2日。",
          "[applire.de](https://applire.de/en/) 与[法律声明](https://applire.de/impressum.html)，查阅于 2027年1月2日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Resume Matcher 评测](/zh/power-local-llm/resume-matcher-review)：改写主简历。",
          "[Reactive Resume 评测](/zh/power-local-llm/reactive-resume-review)：开源简历制作工具。",
          "[本地写作与文档应用对比](/zh/power-local-llm/local-ai-writing-document-apps-compared)：分类对比表。",
          "[本地 AI 软件目录](/zh/directory)：完整目录。"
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-ar.webp",
    "title": "مراجعة Applire: سيرة مخصصة وتواريخ تنسخها الشيفرة البرمجية",
    "seoTitle": "مراجعة Applire: سيرة مخصصة وتواريخ تنسخها الشيفرة",
    "intro": "Applire برنامج مجاني برخصة AGPL-3.0 تشغّله بنفسك. تعطيه سِيَرك الذاتية القديمة وإعلان وظيفة، فيسأل عمّا ينقص، ثم يكتب سيرة ذاتية ورسالة تقديم لهذه الوظيفة بخدمة الذكاء الاصطناعي التي تختارها، ومنها Ollama على حاسوبك. البرنامج ما زال تجريبيًا. أحدث إصدار هو [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6) بتاريخ 1 يناير 2027، وقد جرى تعديل [المستودع](https://github.com/Applire/Applire) في اليوم نفسه. تستند هذه المراجعة إلى المستودع و[الموقع الرسمي](https://applire.de/en/) المقروءين في 2 يناير 2027، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة Applire: تطبيق مجاني يحوّل سيرك القديمة وإعلان الوظيفة إلى سيرة ذاتية ورسالة تقديم. يعمل على Mac وWindows وDocker مع Ollama أو نموذج سحابي.",
    "twitterDescription": "يسأل Applire عمّا ينقص سيرتك، ثم يكتب سيرة ورسالة تقديم للإعلان. مجاني ومفتوح المصدر.",
    "audience": "الباحثون عن عمل الراغبون في مستندات مخصصة ومعرفة ما يستند إليه كل سطر في السيرة.",
    "readTime": "5 دقائق قراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Applire",
    "targetKeywords": [
      "مراجعة Applire",
      "applire",
      "تخصيص السيرة الذاتية مفتوح المصدر",
      "رسالة تقديم بالذكاء الاصطناعي محليًا",
      "سيرة ذاتية Ollama",
      "منشئ سيرة ذاتية ذاتي الاستضافة",
      "تنزيل applire"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**يجمع Applire سيرك القديمة في ملف واحد ويكتب سيرة ورسالة تقديم لكل إعلان، وبحسب المشروع تنسخ الشيفرة البرمجية جهات العمل والتواريخ من ذلك الملف.** **له تطبيق لنظامي Mac وWindows.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Applire بنموذج على حاسوبي؟",
        "answer": "نعم، عبر Ollama. يقول المطوّر إنه لم يقِس بعد جودة الكتابة بالنماذج المحلية.",
        "bullets": [
          "يقرأ السير القديمة بالألمانية أو الإنجليزية بصيغة PDF أو Word أو صورة.",
          "يسأل عن كل فجوة مقارنة بالإعلان سؤالًا واحدًا في كل مرة.",
          "نقرة على أي سطر تُظهر الجملة أو الإجابة التي يستند إليها.",
          "أربعة قوالب، بإخراج PDF وWord ونص عادي."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Applire",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Applire؟",
        "anchor": "what-is-applire"
      },
      {
        "label": "الحصول على التطبيق",
        "anchor": "get-it"
      },
      {
        "label": "الوظائف",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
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
            "text": "Applire برنامج تشغّله بنفسك ويكتب سيرة ورسالة تقديم لإعلان وظيفة من مستنداتك وإجاباتك."
          },
          {
            "type": "plain-terms",
            "text": "تضيف سيرك القديمة وتلصق الإعلان وتجيب عن بضعة أسئلة ثم تراجع المستندين قبل الإرسال."
          }
        ],
        "items": [
          "السعر: البرنامج مجاني، ويحاسبك مزوّد الذكاء الاصطناعي السحابي على الاستخدام.",
          "التطبيقات: لأجهزة Mac بشريحة Apple ولنظام Windows، أما Linux وأجهزة Mac بمعالج Intel فعبر Docker أو Python.",
          "الأدلة: بحسب المشروع، تُستبعد بنود السيرة التي لا سند لها في موادك.",
          "الحالة: تجريبي، الإصدار 0.50.6 بتاريخ 1 يناير 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والموقع الرسمي المقروءين في 2 يناير 2027. لم يُثبَّت أو يُشغَّل شيء، ولذلك لم تُقيَّم جودة الكتابة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Applire",
        "content": "**اختر خدمة الذكاء الاصطناعي أولًا، لأن Applire يحتاج إليها للكتابة.**",
        "items": [
          "التكلفة: يذكر [الموقع](https://applire.de/en/) من بضعة سنتات إلى نحو 0.50 دولار لكل طلب توظيف تُدفع للمزوّد. اشتراك ChatGPT أو Claude لا يصلح مفتاحًا.",
          "النماذج المحلية: لا يحتاج Ollama إلى مفتاح. يذكر ملف [README](https://github.com/Applire/Applire) أنها لم تُقَس، وأن النماذج الصغيرة يُتوقع أن تكتب بجودة أضعف.",
          "راجع كل سطر: بحسب المطوّر قد تحتوي رسالة التقديم والعنوان والملخص على ما لا دليل عليه.",
          "تطبيقات غير موقّعة: يحذّر macOS وWindows عند أول تشغيل ثم بعد كل إصدار جديد.",
          "الوسم: ملفات PDF وWord موسومة في بياناتها الوصفية بأنها من إنتاج الذكاء الاصطناعي.",
          "الترقية: الإصدار 0.50 برنامج جديد ولا ينقل بيانات 0.48 أو ما قبله."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-applire",
        "title": "ما هو Applire؟",
        "content": [
          "**Applire برنامج محلي واحد بواجهة في المتصفح وملف SQLite على حاسوبك.** ويمكن للوكلاء البرمجيين استخدامه عبر [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md).",
          "مطوّره Tobias Rosenbaum، وتذكر [بيانات الناشر](https://applire.de/impressum.html) عنوانًا في ألمانيا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على التطبيق",
        "content": "**نزّل تطبيق Mac أو Windows من صفحة الإصدارات، أو استخدم Docker أو Python.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "تطبيق Mac",
            "التفاصيل": "[إصدارات GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6)، شريحة Apple (M1 أو أحدث)، macOS 13 أو أحدث"
          },
          {
            "البند": "تطبيق Windows",
            "التفاصيل": "[إصدارات GitHub](https://github.com/Applire/Applire/releases/tag/v0.50.6)، مثبّت 64 بت"
          },
          {
            "البند": "Docker",
            "التفاصيل": "نزّل [docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml) وحدد كلمة مرور ثم شغّل `docker compose up -d`"
          },
          {
            "البند": "Python",
            "التفاصيل": "ثبّت حزمة الإصدار بالأمر `uv tool install` ثم شغّل `applire`"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[applire.de](https://applire.de/en/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[Applire/Applire](https://github.com/Applire/Applire)، AGPL-3.0"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[applire.de](https://applire.de/datenschutz.html)، بالألمانية وتخص الموقع"
          }
        ],
        "note": "يستجيب إعداد Docker على العنوان http://localhost:8484. ولاستخدام Ollama يجب تغيير عنوانه في Applire."
      },
      "features": {
        "id": "key-features",
        "title": "الوظائف",
        "content": "**هذه الوظائف مأخوذة من وثائق المشروع، ولم تُختبر أي منها هنا.**",
        "items": [
          "**ملف واحد:** تُدمج عدة سير، وعند تعارضها يسأل Applire مرة واحدة.",
          "**حقائق ثابتة:** بحسب [وثيقة البنية](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md) لا يكتب النموذج جهات العمل ولا التواريخ، بل تُنسخ من ملفك.",
          "**الفحوص:** تقارن الشيفرة الأرقام وأسماء الأدوات وكلمات مثل «قدت» بأدلتك، وتحذف ما يظل غير مطابق.",
          "**المستندات:** أربعة قوالب بألوان الشركة إن وجدها، بالألمانية أو الإنجليزية، مع إعادة قراءة ملف PDF كما تقرؤه برامج التوظيف.",
          "**سياق Ollama:** تطلب [الشيفرة المصدرية](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py) نافذة سياق أكبر في كل استدعاء كي لا تُقتطع السيرة الطويلة عند الإعداد الافتراضي."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إن مستنداتك وإجاباتك تبقى على حاسوبك عند استخدام Ollama.** ومع مزوّد سحابي يُرسل إليه نص ملفاتك وإجاباتك والإعلان، بحسب [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md).",
          "في الحالتين يفتح Applire رابط الوظيفة الذي تلصقه وقد يزور موقع الشركة لأخذ ألوانها. يقول المشروع إنه لا يرسل إحصاءات استخدام، ولا يستعلم من GitHub عن الإصدارات إلا بإذنك. قاعدة البيانات، بما فيها مفتاح API، غير مشفّرة. وعلى الخادم تفتح كلمة مرور واحدة جميع الملفات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف المطوّر. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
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
          "السعر / الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Resume Matcher](/ar/power-local-llm/resume-matcher-review)",
            "المنصات": "Mac وWindows وLinux واستضافة ذاتية",
            "السعر / الرخصة": "مجاني، Apache-2.0",
            "الفرق الأساسي": "يكيّف سيرة أساسية مع درجة ATS"
          },
          {
            "التطبيق": "[Reactive Resume](/ar/power-local-llm/reactive-resume-review)",
            "المنصات": "الويب واستضافة ذاتية وiOS وAndroid",
            "السعر / الرخصة": "مجاني، MIT",
            "الفرق الأساسي": "منشئ سير بمحرره الخاص ويعمل عبر الإنترنت"
          },
          {
            "التطبيق": "[Dossier](/ar/power-local-llm/dossier-review)",
            "المنصات": "Windows وLinux واستضافة ذاتية",
            "السعر / الرخصة": "مجاني، AGPL-3.0",
            "الفرق الأساسي": "تطبيق بحث عن عمل يتتبّع الطلبات أيضًا"
          }
        ],
        "note": "اختر بحسب وجهة بياناتك وقدر الإعداد الذي تقبله. لم تُختبر هذه الأدوات بعضها مقابل بعض."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل Applire مجاني؟",
            "a": "البرنامج مجاني برخصة AGPL-3.0. واستخدام النماذج السحابية يحاسبك عليه المزوّد الذي تختاره."
          },
          {
            "q": "ما الملفات التي يقبلها؟",
            "a": "سير بالألمانية أو الإنجليزية بصيغة PDF أو Word أو صورة لنسخة مطبوعة."
          },
          {
            "q": "هل يرسل الطلبات نيابة عني؟",
            "a": "لا. تنزّل المستندين وترسلهما بنفسك."
          },
          {
            "q": "هل يستخدم عدة أشخاص تثبيتًا واحدًا؟",
            "a": "نعم، لكل منهم ملفه، لكن من يعرف كلمة المرور يرى الجميع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Applire من يريد سيرة يستطيع الدفاع عنها في المقابلة. استخدم Ollama إذا أردت بقاء مستنداتك لديك، واقرأ المستندين قبل الإرسال."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/Applire/Applire)، قُرئا في 2 يناير 2027.",
          "[الإصدار 0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6)، قُرئ في 2 يناير 2027.",
          "[وثيقة البنية](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md)، قُرئت في 2 يناير 2027.",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md)، قُرئ في 2 يناير 2027.",
          "[applire.de](https://applire.de/en/) و[بيانات الناشر](https://applire.de/impressum.html)، قُرئا في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Resume Matcher](/ar/power-local-llm/resume-matcher-review): تكييف سيرة أساسية.",
          "[مراجعة Reactive Resume](/ar/power-local-llm/reactive-resume-review): منشئ سير مفتوح المصدر.",
          "[مقارنة تطبيقات الكتابة والمستندات المحلية](/ar/power-local-llm/local-ai-writing-document-apps-compared): جدول الفئة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://applire.de/",
    "nugget": {
      "angle": "employers and dates on the CV are copied from the profile by program code",
      "fact": "The project's architecture document says employers and dates are not written by the model at all: they are copied from the profile.",
      "sourceUrl": "https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applire-review-hero-ko.webp",
    "title": "Applire 리뷰: 재직 날짜를 코드가 옮겨 적는 맞춤 이력서",
    "seoTitle": "Applire 리뷰: 재직 날짜를 코드가 옮기는 맞춤 이력서",
    "intro": "Applire는 AGPL-3.0 라이선스의 무료 프로그램으로, 직접 설치해 실행합니다. 예전 이력서와 채용 공고를 넣으면 빠진 내용을 묻고, 선택한 AI 서비스(내 컴퓨터의 Ollama 포함)로 해당 직무에 맞춘 이력서와 자기소개서를 작성합니다. 아직 베타입니다. 최신 버전은 2027년 1월 1일의 [0.50.6](https://github.com/Applire/Applire/releases/tag/v0.50.6)이며, [저장소](https://github.com/Applire/Applire)도 같은 날 수정되었습니다. 이 리뷰는 2027년 1월 2일에 확인한 저장소와 [공식 사이트](https://applire.de/en/)를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Applire 리뷰: 예전 이력서와 채용 공고로 맞춤 이력서와 자기소개서를 만드는 무료 앱. Mac, Windows, Docker를 지원하며 Ollama도 사용할 수 있습니다.",
    "twitterDescription": "Applire는 이력서에 빠진 점을 묻고 공고에 맞춘 이력서와 자기소개서를 씁니다. 무료 오픈소스입니다.",
    "audience": "직무에 맞춘 서류가 필요하고 이력서 각 항목의 근거를 확인하려는 구직자.",
    "readTime": "5분 분량",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Applire 리뷰",
    "targetKeywords": [
      "Applire 리뷰",
      "applire",
      "맞춤 이력서 오픈소스",
      "자기소개서 AI 로컬",
      "Ollama 이력서",
      "이력서 도구 자체 호스팅",
      "applire 다운로드"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux",
      "Docker"
    ],
    "leadAnswerBlock": "**Applire는 예전 이력서를 하나의 프로필로 모아 공고마다 이력서와 자기소개서를 쓰며, 프로젝트에 따르면 고용주와 날짜는 코드가 그 프로필에서 옮겨 적습니다.** **Mac과 Windows용 앱이 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Applire를 내 컴퓨터의 모델로 쓸 수 있나요?",
        "answer": "네, Ollama를 통해 가능합니다. 개발자는 로컬 모델의 글쓰기 품질은 아직 측정하지 않았다고 밝힙니다.",
        "bullets": [
          "독일어나 영어 이력서를 PDF, Word, 사진으로 읽어 들입니다.",
          "공고와 비교해 빠진 점을 한 번에 하나씩 묻습니다.",
          "줄을 누르면 근거가 된 문장이나 답변이 보입니다.",
          "템플릿 4종, PDF·Word·일반 텍스트 출력."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Applire를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Applire란?",
        "anchor": "what-is-applire"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "Applire는 내 문서와 답변으로 채용 공고에 맞는 이력서와 자기소개서를 쓰는 자체 실행 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "예전 이력서를 넣고 공고를 붙여 넣은 뒤 몇 가지 질문에 답하고, 보내기 전에 두 문서를 확인합니다."
          }
        ],
        "items": [
          "가격: 프로그램은 무료이며, 클라우드 AI 사용료는 제공업체가 청구합니다.",
          "앱: Apple 칩 Mac과 Windows용. Linux와 Intel Mac은 Docker나 Python을 씁니다.",
          "근거: 프로젝트에 따르면 자료에서 뒷받침되지 않는 이력서 항목은 빠집니다.",
          "상태: 베타, 2027년 1월 1일의 0.50.6 버전."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소와 공식 사이트를 바탕으로 합니다. 설치나 실행을 하지 않았으므로 글의 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Applire를 설치하기 전에",
        "content": "**Applire는 글을 쓰려면 AI 서비스가 필요하므로 먼저 서비스를 정하세요.**",
        "items": [
          "비용: [사이트](https://applire.de/en/)는 지원 한 건에 몇 센트에서 약 0.50달러라고 안내하며 제공업체에 지불합니다. ChatGPT나 Claude 구독은 키로 쓸 수 없습니다.",
          "로컬 모델: Ollama는 키가 필요 없습니다. [README](https://github.com/Applire/Applire)는 로컬 모델을 측정하지 않았고, 작은 모델은 글이 약할 수 있다고 합니다.",
          "모든 줄 확인: 개발자에 따르면 자기소개서, 제목, 요약에는 근거 없는 내용이 들어갈 수 있습니다.",
          "서명되지 않은 앱: macOS와 Windows가 첫 실행 때와 새 버전마다 경고합니다.",
          "표시: PDF와 Word 파일의 메타데이터에 AI 생성물로 표시됩니다.",
          "업그레이드: 0.50은 새 프로그램이라 0.48 이하의 데이터를 가져오지 않습니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-applire",
        "title": "Applire란?",
        "content": [
          "**Applire는 브라우저에서 쓰는 로컬 프로그램으로, 데이터는 컴퓨터의 SQLite 파일에 저장됩니다.** AI 에이전트는 [MCP](https://github.com/Applire/Applire/blob/main/docs/MCP.md)로 연결할 수 있습니다.",
          "개발자는 Tobias Rosenbaum이며, [운영자 정보](https://applire.de/impressum.html)에는 독일 주소가 적혀 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**릴리스 페이지에서 Mac 또는 Windows 앱을 내려받거나 Docker, Python을 사용합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Mac 앱",
            "내용": "[GitHub 릴리스](https://github.com/Applire/Applire/releases/tag/v0.50.6), Apple 칩(M1 이상), macOS 13 이상"
          },
          {
            "항목": "Windows 앱",
            "내용": "[GitHub 릴리스](https://github.com/Applire/Applire/releases/tag/v0.50.6), 64비트 설치 파일"
          },
          {
            "항목": "Docker",
            "내용": "[docker-compose.yml](https://github.com/Applire/Applire/releases/latest/download/docker-compose.yml)을 받고 비밀번호를 정한 뒤 `docker compose up -d` 실행"
          },
          {
            "항목": "Python",
            "내용": "릴리스 패키지를 `uv tool install`로 설치하고 `applire` 실행"
          },
          {
            "항목": "웹사이트",
            "내용": "[applire.de](https://applire.de/en/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[Applire/Applire](https://github.com/Applire/Applire), AGPL-3.0"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[applire.de](https://applire.de/datenschutz.html), 독일어, 웹사이트 대상"
          }
        ],
        "note": "Docker로 실행하면 http://localhost:8484 에서 열립니다. Ollama를 쓰려면 Ollama 주소를 바꿔야 합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**아래 기능은 프로젝트 문서에 따른 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**하나의 프로필:** 여러 이력서를 합치고, 내용이 서로 다르면 한 번 물어봅니다.",
          "**고정된 사실:** [아키텍처 문서](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md)에 따르면 고용주와 날짜는 모델이 쓰지 않고 프로필에서 복사됩니다.",
          "**검사:** 코드가 숫자, 도구 이름, '이끌었다' 같은 표현을 근거와 비교하고 끝내 맞지 않는 내용은 삭제합니다.",
          "**문서:** 템플릿 4종(회사 색상을 찾으면 적용)으로 독일어나 영어로 작성하며, 채용 소프트웨어처럼 PDF를 다시 읽어 확인합니다.",
          "**Ollama 컨텍스트:** [소스 코드](https://github.com/Applire/Applire/blob/main/applire/llm/providers.py)는 호출마다 더 큰 컨텍스트 창을 요청해 긴 이력서가 기본값에서 잘리지 않도록 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자에 따르면 Ollama를 쓰면 문서와 답변은 내 컴퓨터에 남습니다.** [SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md)에 따르면 클라우드 제공업체를 쓰면 파일 내용, 답변, 공고가 그 업체로 전송됩니다.",
          "두 경우 모두 붙여 넣은 공고 링크를 열고, 색상을 가져오려고 회사 웹사이트에 접속할 수 있습니다. 프로젝트는 사용 통계를 보내지 않는다고 하며, GitHub 버전 확인은 허용한 경우에만 합니다. API 키를 포함한 데이터베이스는 암호화되지 않습니다. 서버에서는 비밀번호 하나로 모든 프로필이 열립니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. PromptQuorum은 네트워크 트래픽을 확인하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Resume Matcher](/ko/power-local-llm/resume-matcher-review)",
            "플랫폼": "Mac, Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "무료, Apache-2.0",
            "주요 차이": "기본 이력서를 맞춰 고치고 ATS 점수 제공"
          },
          {
            "앱": "[Reactive Resume](/ko/power-local-llm/reactive-resume-review)",
            "플랫폼": "웹, 자체 호스팅, iOS, Android",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "자체 편집기가 있는 이력서 제작기, 온라인 사용 가능"
          },
          {
            "앱": "[Dossier](/ko/power-local-llm/dossier-review)",
            "플랫폼": "Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "주요 차이": "지원 현황도 관리하는 구직 앱"
          }
        ],
        "note": "데이터가 어디로 가야 하는지와 감당할 설치 작업량에 따라 고르세요. 이 도구들을 서로 비교 시험하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Applire는 무료인가요?",
            "a": "프로그램은 AGPL-3.0으로 무료입니다. 클라우드 모델 사용료는 선택한 제공업체가 청구합니다."
          },
          {
            "q": "어떤 파일을 넣을 수 있나요?",
            "a": "독일어나 영어 이력서를 PDF, Word, 인쇄물 사진으로 넣을 수 있습니다."
          },
          {
            "q": "지원서를 대신 보내 주나요?",
            "a": "아니요. 문서를 내려받아 직접 보냅니다."
          },
          {
            "q": "한 설치본을 여러 명이 쓸 수 있나요?",
            "a": "네, 각자 프로필을 갖지만 비밀번호를 아는 사람은 모두 볼 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Applire는 면접에서 설명할 수 있는 이력서를 원하는 사람에게 맞습니다. 서류를 집에 두려면 Ollama를 쓰고, 보내기 전에 두 문서를 모두 읽으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/Applire/Applire), 2027년 1월 2일 확인.",
          "[0.50.6 버전](https://github.com/Applire/Applire/releases/tag/v0.50.6), 2027년 1월 2일 확인.",
          "[아키텍처 문서](https://github.com/Applire/Applire/blob/main/docs/ARCHITECTURE.md), 2027년 1월 2일 확인.",
          "[SECURITY.md](https://github.com/Applire/Applire/blob/main/SECURITY.md), 2027년 1월 2일 확인.",
          "[applire.de](https://applire.de/en/)와 [운영자 정보](https://applire.de/impressum.html), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Resume Matcher 리뷰](/ko/power-local-llm/resume-matcher-review): 기본 이력서 맞춤 수정.",
          "[Reactive Resume 리뷰](/ko/power-local-llm/reactive-resume-review): 오픈소스 이력서 제작기.",
          "[로컬 글쓰기·문서 앱 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 분류 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  }
}
