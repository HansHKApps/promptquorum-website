// Resuma Review: desktop resume builder with optional local AI (nikolchaa/resuma)
// Slug: resuma-review. Companion to: reactive-resume-review, resume-matcher-review
// Sources (read 2027-01-02, no hands-on testing): repository README, PRIVACY.md, release v1.1.4, release workflow,
// resuma.download. See docs/name-search-facts/resuma.md.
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-en.webp",
    "title": "Resuma Review: Local AI Resume Builder With Encrypted Files",
    "seoTitle": "Resuma Review: Local AI Resume Builder, Encrypted Files",
    "intro": "Resuma is a free, GPL-3.0 desktop app for Windows, macOS and Linux that builds resumes, with AI as an option: a bundled local model, your own model server, a cloud API, or none. The latest release is [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), dated 29 December 2026. This review rests on the [repository](https://github.com/nikolchaa/resuma) and the [official site](https://resuma.download/), read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Resuma review: free desktop resume builder for Windows, macOS and Linux with optional local AI and encrypted files. Setup, data flow and limits.",
    "twitterDescription": "Resuma builds resumes on your computer, with local AI if you want it. Free and open source.",
    "audience": "Job seekers who want a desktop resume builder and prefer to keep their documents on their own computer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma review",
    "targetKeywords": [
      "Resuma review",
      "resuma",
      "resume builder local AI",
      "resuma app",
      "offline resume builder",
      "open source resume builder desktop",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resuma is a desktop resume builder that keeps your resume files encrypted on your own computer, according to its privacy policy.** **Its AI is optional and runs locally by default.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Resuma build and tailor a resume without a cloud service?",
        "answer": "Yes, according to the maker: the default model runs on your computer through llama.cpp, and after the first download it works offline.",
        "bullets": [
          "Tailoring suggestions for a pasted job ad, applied one by one.",
          "Installers for Windows, macOS and Linux.",
          "PDF and plain-text export.",
          "Free and open source."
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
        "label": "Before You Install Resuma",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Resuma?",
        "anchor": "what-is-resuma"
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
            "text": "Resuma is an open-source resume builder from a developer in Serbia."
          },
          {
            "type": "plain-terms",
            "text": "You enter your details once, pick a template, optionally let an AI model suggest changes for a job ad, and export the result."
          }
        ],
        "items": [
          "Maintenance: release 1.1.4 on 29 December 2026, so no stale-project warning applies.",
          "AI: bundled llama.cpp with a Qwen3 model, Ollama, LM Studio, a cloud key, or no AI.",
          "Protection: resumes and settings are encrypted on disk, with a recovery key.",
          "Gaps: we found no cover-letter writer and no import of an existing PDF or Word resume."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, privacy policy and website, read on 2 January 2027. Nothing was installed or run, so the quality of the writing suggestions is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Resuma",
        "content": "**Check your computer, your language and your backup plan first.**",
        "items": [
          "Memory and downloads: the [website](https://resuma.download/) states 8 GB RAM as the minimum for local AI and recommends 16 GB or more; the default models are a download of about 805 MB to 9 GB.",
          "Beta builds: the website marks Windows on ARM, Intel Macs and Linux on ARM as beta and says they have not been tried on real hardware yet.",
          "Warnings at first start: we found no signing certificate in the [release workflow](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml), so Windows or macOS may warn you.",
          "Version: on 2 January 2027 the download buttons on the website still pointed to 1.1.3; the newer 1.1.4 is on the [GitHub release page](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4).",
          "Recovery key: store it outside the computer. According to the privacy policy, a lost key without it means the data cannot be opened."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "What Is Resuma?",
        "content": [
          "**Resuma is a Tauri application written in Rust and React that stores everything in a folder on your computer.** No account is needed.",
          "It is developed by [Nikola Ranđelović](https://github.com/nikolchaa); the project accepts donations."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Resuma ships as a normal installer, so no terminal is needed.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Details": ".exe installer, x64; ARM64 in beta"
          },
          {
            "Item": "macOS",
            "Details": ".dmg, Apple silicon; Intel in beta"
          },
          {
            "Item": "Linux",
            "Details": "AppImage, .deb, .rpm, x64; ARM64 in beta"
          },
          {
            "Item": "Website",
            "Details": "[resuma.download](https://resuma.download/)"
          },
          {
            "Item": "Source code",
            "Details": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma), GPL-3.0"
          },
          {
            "Item": "Privacy policy",
            "Details": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Local AI on Linux ARM64 needs glibc 2.38 or newer, according to the website."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the README and release notes; none has been tested here.**",
        "items": [
          "**Tailoring:** paste a job ad and apply, discard or undo each suggested omission or rewording.",
          "**Keyword check:** compare your resume with a job ad, with or without AI.",
          "**Editing:** forms only, a design mode, or source editing in the app’s own markup, with a live PDF preview.",
          "**Templates and export:** four templates, eight fonts, PDF and plain text.",
          "**Other AI apps:** an optional MCP connection, off by default, that hides personal details unless you share them.",
          "**Interface:** English, Serbian, Spanish, Russian, French, German and Portuguese."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With the default local model or with no AI, your resume stays on your device, according to the [privacy policy](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md).** With a cloud provider, the resume text and job description of each AI action are sent to it under its terms.",
          "Resumes and settings are encrypted with AES-256-GCM, and the key sits in your system’s credential manager. Where none is available, a fallback file is used that the policy says protects much less. Exported PDF and text files are not encrypted.",
          "The policy states there is no tracking or analytics. A version check with GitHub runs at start and can be turned off; model downloads come from Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the maker’s description. PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[Reactive Resume](/power-local-llm/reactive-resume-review)",
            "Platforms": "Web, self-hosted, iOS, Android",
            "Price / license": "Free, MIT",
            "Key difference": "Also writes cover letters; usable online"
          },
          {
            "App": "[Resume Matcher](/power-local-llm/resume-matcher-review)",
            "Platforms": "Self-hosted web app",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "Tailoring per job ad; Docker or source"
          },
          {
            "App": "[Dossier](/power-local-llm/dossier-review)",
            "Platforms": "Windows, Linux, self-hosted",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Also tracks applications"
          }
        ],
        "note": "Choose by the documents you need and how much setup you accept. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I have to use AI?",
            "a": "No. With the No AI choice nothing is downloaded, and editing, templates, the keyword check and PDF export still work, according to the maker."
          },
          {
            "q": "Can it import my existing PDF or Word resume?",
            "a": "We found no such option in the README, website or interface texts of 1.1.4. You type your details in; templates in its own markup and encrypted backups can be imported."
          },
          {
            "q": "Does it write cover letters?",
            "a": "We found no cover-letter function in the same sources."
          },
          {
            "q": "Can I write a resume in Chinese, Japanese, Korean or Arabic?",
            "a": "The README names the eight fonts for Latin and Cyrillic text and states no support for those scripts. Try a sample export before you rely on it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Resuma suits people who want a resume builder as a normal desktop program, with a local model or none. Pick another tool if you need cover letters or must import an old resume."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/nikolchaa/resuma), read 2 January 2027.",
          "[Release 1.1.4 notes](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), read 2 January 2027.",
          "[Privacy policy](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md), read 2 January 2027.",
          "[Official site](https://resuma.download/), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Reactive Resume Review](/power-local-llm/reactive-resume-review): open-source resume builder.",
          "[Resume Matcher Review](/power-local-llm/resume-matcher-review): tailoring for each job ad.",
          "[Local Writing and Document Apps Compared](/power-local-llm/local-ai-writing-document-apps-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Resuma Review: Local AI Resume Builder With Encrypted Files",
      "description": "Resuma review: free desktop resume builder for Windows, macOS and Linux with optional local AI and encrypted files. Setup, data flow and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/resuma-review",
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
        "audienceType": "Job seekers who want a desktop resume builder and prefer to keep their documents on their own computer."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Resuma"
        },
        {
          "@type": "Thing",
          "name": "Resume builder"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/resuma-review"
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
          "name": "Resuma Review",
          "item": "https://www.promptquorum.com/power-local-llm/resuma-review"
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-de.webp",
    "title": "Resuma im Test: Lebenslauf mit lokaler KI, verschlüsselt gespeichert",
    "seoTitle": "Resuma Test: Lebenslauf mit lokaler KI, verschlüsselt",
    "intro": "Resuma ist eine kostenlose Desktop-App (GPL-3.0) für Windows, macOS und Linux, mit der Sie Lebensläufe erstellen. KI ist optional: ein mitgeliefertes lokales Modell, Ihr eigener Modellserver, eine Cloud-API oder gar keine. Die neueste Version ist [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4) vom 29. Dezember 2026. Dieser Beitrag stützt sich auf das [Repository](https://github.com/nikolchaa/resuma) und die [offizielle Website](https://resuma.download/), gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Resuma im Test: kostenloser Lebenslauf-Editor für Windows, macOS und Linux mit optionaler lokaler KI und Verschlüsselung. Einrichtung und Grenzen.",
    "twitterDescription": "Resuma erstellt Lebensläufe auf Ihrem Rechner, auf Wunsch mit lokaler KI. Kostenlos und quelloffen.",
    "audience": "Bewerberinnen und Bewerber, die ein Desktop-Programm für den Lebenslauf suchen und ihre Unterlagen auf dem eigenen Rechner behalten wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma Test",
    "targetKeywords": [
      "Resuma Test",
      "resuma",
      "Lebenslauf lokale KI",
      "resuma app",
      "Lebenslauf erstellen offline",
      "Open-Source Lebenslauf-Programm",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resuma ist ein Desktop-Programm für Lebensläufe, das laut Datenschutzerklärung Ihre Dateien verschlüsselt auf Ihrem Rechner speichert.** **Die KI ist optional und läuft standardmäßig lokal.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Resuma einen Lebenslauf ohne Cloud-Dienst erstellen und anpassen?",
        "answer": "Laut Entwickler ja: Das Standardmodell läuft über llama.cpp auf Ihrem Rechner und funktioniert nach dem ersten Download offline.",
        "bullets": [
          "Vorschläge zu einer eingefügten Stellenanzeige, einzeln übernehmbar.",
          "Installationsdateien für Windows, macOS und Linux.",
          "Export als PDF und reiner Text.",
          "Kostenlos und quelloffen."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Resuma",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Resuma?",
        "anchor": "what-is-resuma"
      },
      {
        "label": "Download",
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
            "text": "Resuma ist ein quelloffenes Lebenslauf-Programm eines Entwicklers aus Serbien."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben Ihre Daten einmal ein, wählen eine Vorlage, lassen auf Wunsch ein KI-Modell Änderungen zu einer Stellenanzeige vorschlagen und exportieren das Ergebnis."
          }
        ],
        "items": [
          "Pflege: Version 1.1.4 vom 29. Dezember 2026, daher kein Hinweis auf ein veraltetes Projekt.",
          "KI: mitgeliefertes llama.cpp mit einem Qwen3-Modell, Ollama, LM Studio, eigener Cloud-Schlüssel oder keine KI.",
          "Schutz: Lebensläufe und Einstellungen liegen verschlüsselt auf der Festplatte, mit Wiederherstellungsschlüssel.",
          "Lücken: Wir haben weder eine Anschreiben-Funktion noch einen Import vorhandener PDF- oder Word-Lebensläufe gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Datenschutzerklärung und Website, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt; die Qualität der Textvorschläge ist daher nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Resuma",
        "content": "**Prüfen Sie zuerst Ihren Rechner, Ihre Sprache und Ihre Sicherung.**",
        "items": [
          "Speicher und Downloads: Die [Website](https://resuma.download/) nennt 8 GB RAM als Minimum für lokale KI und empfiehlt 16 GB oder mehr; die Standardmodelle sind ein Download von etwa 805 MB bis 9 GB.",
          "Beta-Versionen: Die Website kennzeichnet Windows auf ARM, Intel-Macs und Linux auf ARM als Beta und schreibt, dass sie noch nicht auf echter Hardware ausprobiert wurden.",
          "Warnungen beim ersten Start: Im [Release-Workflow](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml) haben wir kein Signaturzertifikat gefunden; Windows oder macOS können daher warnen.",
          "Version: Am 2. Januar 2027 führten die Download-Schaltflächen der Website noch zu 1.1.3; die neuere 1.1.4 steht auf der [Release-Seite bei GitHub](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4).",
          "Wiederherstellungsschlüssel: Bewahren Sie ihn außerhalb des Rechners auf. Laut Datenschutzerklärung lassen sich die Daten ohne ihn nicht öffnen, wenn der Schlüssel verloren geht."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "Was ist Resuma?",
        "content": [
          "**Resuma ist eine in Rust und React geschriebene Tauri-Anwendung, die alles in einem Ordner auf Ihrem Rechner speichert.** Ein Konto ist nicht nötig.",
          "Entwickelt wird sie von [Nikola Ranđelović](https://github.com/nikolchaa); das Projekt nimmt Spenden an."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**Resuma wird als normales Installationsprogramm ausgeliefert, ein Terminal ist nicht nötig.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Details": ".exe-Installer, x64; ARM64 als Beta"
          },
          {
            "Punkt": "macOS",
            "Details": ".dmg, Apple Silicon; Intel als Beta"
          },
          {
            "Punkt": "Linux",
            "Details": "AppImage, .deb, .rpm, x64; ARM64 als Beta"
          },
          {
            "Punkt": "Website",
            "Details": "[resuma.download](https://resuma.download/)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma), GPL-3.0"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Lokale KI unter Linux ARM64 braucht laut Website glibc 2.38 oder neuer."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus README und Versionshinweisen; keine wurde hier getestet.**",
        "items": [
          "**Anpassen:** Stellenanzeige einfügen und jede vorgeschlagene Kürzung oder Umformulierung übernehmen, verwerfen oder rückgängig machen.",
          "**Stichwort-Abgleich:** Lebenslauf mit der Anzeige vergleichen, mit oder ohne KI.",
          "**Bearbeiten:** nur Formulare, ein Design-Modus oder Quelltext in der eigenen Auszeichnungssprache der App, mit PDF-Vorschau in Echtzeit.",
          "**Vorlagen und Export:** vier Vorlagen, acht Schriften, PDF und reiner Text.",
          "**Andere KI-Apps:** optionale MCP-Verbindung, standardmäßig aus, die persönliche Angaben verbirgt, solange Sie sie nicht freigeben.",
          "**Oberfläche:** Englisch, Serbisch, Spanisch, Russisch, Französisch, Deutsch und Portugiesisch."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit dem lokalen Standardmodell oder ohne KI bleibt Ihr Lebenslauf laut [Datenschutzerklärung](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md) auf Ihrem Gerät.** Bei einem Cloud-Anbieter gehen Lebenslauftext und Stellenbeschreibung jeder KI-Aktion an ihn, zu seinen Bedingungen.",
          "Lebensläufe und Einstellungen werden mit AES-256-GCM verschlüsselt, der Schlüssel liegt in der Anmeldeinformationsverwaltung Ihres Systems. Fehlt diese, dient eine Ersatzdatei, die laut Erklärung deutlich weniger schützt. Exportierte PDF- und Textdateien sind nicht verschlüsselt.",
          "Laut Erklärung gibt es kein Tracking und keine Analyse. Beim Start läuft eine abschaltbare Versionsabfrage bei GitHub; Modelle werden von Hugging Face geladen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "So beschreibt es der Entwickler. PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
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
            "App": "[Reactive Resume](/de/power-local-llm/reactive-resume-review)",
            "Plattformen": "Web, selbst gehostet, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Auch Anschreiben; online nutzbar"
          },
          {
            "App": "[Resume Matcher](/de/power-local-llm/resume-matcher-review)",
            "Plattformen": "Selbst gehostete Web-App",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Wichtigster Unterschied": "Anpassung je Anzeige; Docker oder Quellcode"
          },
          {
            "App": "[Dossier](/de/power-local-llm/dossier-review)",
            "Plattformen": "Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Verwaltet auch Bewerbungen"
          }
        ],
        "note": "Entscheiden Sie nach den benötigten Dokumenten und dem Einrichtungsaufwand. Die Programme wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Muss ich KI verwenden?",
            "a": "Nein. Mit der Wahl ohne KI wird nichts heruntergeladen; Bearbeiten, Vorlagen, Stichwort-Abgleich und PDF-Export funktionieren laut Entwickler trotzdem."
          },
          {
            "q": "Kann die App meinen vorhandenen PDF- oder Word-Lebenslauf importieren?",
            "a": "In README, Website und Oberflächentexten der Version 1.1.4 haben wir das nicht gefunden. Sie tippen Ihre Angaben ein; importieren lassen sich Vorlagen im eigenen Format und verschlüsselte Sicherungen."
          },
          {
            "q": "Schreibt Resuma Anschreiben?",
            "a": "In denselben Quellen haben wir keine Anschreiben-Funktion gefunden."
          },
          {
            "q": "Kann ich einen Lebenslauf auf Chinesisch, Japanisch, Koreanisch oder Arabisch schreiben?",
            "a": "Das README nennt die acht Schriften für lateinische und kyrillische Texte und sagt keine Unterstützung dieser Schriftsysteme zu. Testen Sie vorher einen Export."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Resuma passt zu allen, die ein Lebenslauf-Programm als normale Desktop-Anwendung wollen, mit lokalem Modell oder ohne KI. Wer Anschreiben braucht oder einen alten Lebenslauf importieren muss, wählt ein anderes Werkzeug."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/nikolchaa/resuma), gelesen am 2. Januar 2027.",
          "[Versionshinweise 1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), gelesen am 2. Januar 2027.",
          "[Datenschutzerklärung](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://resuma.download/), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Reactive Resume im Test](/de/power-local-llm/reactive-resume-review): quelloffener Lebenslauf-Editor.",
          "[Resume Matcher im Test](/de/power-local-llm/resume-matcher-review): Anpassung an jede Anzeige.",
          "[Lokale Schreib- und Dokumenten-Apps im Vergleich](/de/power-local-llm/local-ai-writing-document-apps-compared): die Kategorietabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog."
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-fr.webp",
    "title": "Resuma, le test : CV avec IA locale et fichiers chiffrés",
    "seoTitle": "Resuma, le test : CV avec IA locale et fichiers chiffrés",
    "intro": "Resuma est une application de bureau gratuite (GPL-3.0) pour Windows, macOS et Linux qui sert à créer des CV. L’IA est facultative : modèle local fourni, votre propre serveur de modèles, une API cloud, ou aucune. La dernière version est la [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), datée du 29 décembre 2026. Cet article s’appuie sur le [dépôt](https://github.com/nikolchaa/resuma) et le [site officiel](https://resuma.download/), lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Test de Resuma : créateur de CV gratuit pour Windows, macOS et Linux, avec IA locale facultative et fichiers chiffrés. Installation et limites.",
    "twitterDescription": "Resuma crée des CV sur votre ordinateur, avec une IA locale si vous le souhaitez. Gratuit et open source.",
    "audience": "Les candidats qui veulent un logiciel de bureau pour leur CV et préfèrent garder leurs documents sur leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma avis",
    "targetKeywords": [
      "Resuma avis",
      "resuma",
      "créer un CV IA locale",
      "application resuma",
      "créateur de CV hors ligne",
      "logiciel CV open source",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resuma est un créateur de CV de bureau qui, selon sa politique de confidentialité, conserve vos fichiers chiffrés sur votre ordinateur.** **Son IA est facultative et locale par défaut.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Resuma peut-il créer et adapter un CV sans service cloud ?",
        "answer": "Oui, selon le développeur : le modèle par défaut tourne sur votre ordinateur avec llama.cpp et fonctionne hors ligne après le premier téléchargement.",
        "bullets": [
          "Suggestions pour une offre collée, à appliquer une par une.",
          "Installateurs pour Windows, macOS et Linux.",
          "Export en PDF et en texte brut.",
          "Gratuit et open source."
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
        "label": "Avant d’installer Resuma",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Resuma ?",
        "anchor": "what-is-resuma"
      },
      {
        "label": "Téléchargement",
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
            "text": "Resuma est un créateur de CV open source développé en Serbie."
          },
          {
            "type": "plain-terms",
            "text": "Vous saisissez vos informations une fois, choisissez un modèle de mise en page, laissez si vous voulez une IA proposer des changements pour une offre, puis exportez."
          }
        ],
        "items": [
          "Suivi : version 1.1.4 du 29 décembre 2026, aucun avertissement de projet délaissé.",
          "IA : llama.cpp fourni avec un modèle Qwen3, Ollama, LM Studio, une clé cloud, ou aucune IA.",
          "Protection : CV et réglages chiffrés sur le disque, avec une clé de récupération.",
          "Manques : nous n’avons trouvé ni rédaction de lettre de motivation ni import d’un CV PDF ou Word existant."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la politique de confidentialité et le site, lus le 2 janvier 2027. Rien n’a été installé ni exécuté : la qualité des suggestions n’est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Resuma",
        "content": "**Vérifiez d’abord votre ordinateur, votre langue et votre sauvegarde.**",
        "items": [
          "Mémoire et téléchargements : le [site](https://resuma.download/) indique 8 Go de RAM au minimum pour l’IA locale et recommande 16 Go ou plus ; les modèles par défaut pèsent d’environ 805 Mo à 9 Go.",
          "Versions bêta : le site classe Windows sur ARM, les Mac Intel et Linux sur ARM en bêta et précise qu’ils n’ont pas encore été essayés sur du matériel réel.",
          "Alertes au premier lancement : nous n’avons trouvé aucun certificat de signature dans le [processus de publication](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml) ; Windows ou macOS peuvent donc vous avertir.",
          "Version : le 2 janvier 2027, les boutons de téléchargement du site menaient encore à la 1.1.3 ; la 1.1.4 se trouve sur la [page de version GitHub](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4).",
          "Clé de récupération : conservez-la hors de l’ordinateur. Selon la politique de confidentialité, sans elle, une clé perdue rend les données illisibles."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "Qu’est-ce que Resuma ?",
        "content": [
          "**Resuma est une application Tauri écrite en Rust et React qui enregistre tout dans un dossier de votre ordinateur.** Aucun compte n’est requis.",
          "Elle est développée par [Nikola Ranđelović](https://github.com/nikolchaa) ; le projet accepte les dons."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**Resuma se présente comme un installateur classique : aucun terminal n’est nécessaire.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Détails": "Installateur .exe, x64 ; ARM64 en bêta"
          },
          {
            "Élément": "macOS",
            "Détails": ".dmg, Apple silicon ; Intel en bêta"
          },
          {
            "Élément": "Linux",
            "Détails": "AppImage, .deb, .rpm, x64 ; ARM64 en bêta"
          },
          {
            "Élément": "Site web",
            "Détails": "[resuma.download](https://resuma.download/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma), GPL-3.0"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Selon le site, l’IA locale sous Linux ARM64 exige glibc 2.38 ou plus récent."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent du README et des notes de version ; aucune n’a été testée ici.**",
        "items": [
          "**Adaptation :** collez une offre puis appliquez, écartez ou annulez chaque suppression ou reformulation proposée.",
          "**Mots-clés :** comparez votre CV à l’offre, avec ou sans IA.",
          "**Édition :** formulaires seuls, mode design ou code source dans le balisage propre à l’application, avec aperçu PDF en direct.",
          "**Modèles et export :** quatre modèles, huit polices, PDF et texte brut.",
          "**Autres applications d’IA :** connexion MCP facultative, désactivée par défaut, qui masque vos données personnelles tant que vous ne les partagez pas.",
          "**Interface :** anglais, serbe, espagnol, russe, français, allemand et portugais."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec le modèle local par défaut ou sans IA, votre CV reste sur votre appareil, selon la [politique de confidentialité](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md).** Avec un fournisseur cloud, le texte du CV et l’offre de chaque action d’IA lui sont envoyés, à ses conditions.",
          "CV et réglages sont chiffrés en AES-256-GCM et la clé est placée dans le gestionnaire d’identifiants du système. À défaut, un fichier de secours est utilisé, qui protège bien moins selon la politique. Les PDF et textes exportés ne sont pas chiffrés.",
          "La politique indique qu’il n’y a ni suivi ni statistiques. Une vérification de version auprès de GitHub a lieu au démarrage et peut être désactivée ; les modèles viennent de Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "C’est la description du développeur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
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
            "Application": "[Reactive Resume](/fr/power-local-llm/reactive-resume-review)",
            "Plateformes": "Web, auto-hébergé, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Rédige aussi des lettres ; en ligne"
          },
          {
            "Application": "[Resume Matcher](/fr/power-local-llm/resume-matcher-review)",
            "Plateformes": "Application web auto-hébergée",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence principale": "Adaptation par offre ; Docker ou sources"
          },
          {
            "Application": "[Dossier](/fr/power-local-llm/dossier-review)",
            "Plateformes": "Windows, Linux, auto-hébergé",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Suit aussi les candidatures"
          }
        ],
        "note": "Choisissez selon les documents à produire et l’installation que vous acceptez. Ces outils n’ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Suis-je obligé d’utiliser l’IA ?",
            "a": "Non. Sans IA, rien n’est téléchargé, et l’édition, les modèles, le contrôle des mots-clés et l’export PDF fonctionnent toujours, selon le développeur."
          },
          {
            "q": "Peut-il importer mon CV PDF ou Word existant ?",
            "a": "Nous n’avons trouvé cette option ni dans le README, ni sur le site, ni dans les textes d’interface de la 1.1.4. Vous saisissez vos informations ; les modèles au format maison et les sauvegardes chiffrées s’importent."
          },
          {
            "q": "Rédige-t-il des lettres de motivation ?",
            "a": "Les mêmes sources ne mentionnent aucune fonction de lettre de motivation."
          },
          {
            "q": "Puis-je rédiger un CV en chinois, japonais, coréen ou arabe ?",
            "a": "Le README annonce les huit polices pour les textes latins et cyrilliques et ne promet rien pour ces écritures. Essayez un export avant de vous y fier."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Resuma convient à ceux qui veulent un créateur de CV sous forme de logiciel classique, avec un modèle local ou sans IA. Préférez un autre outil s’il vous faut des lettres de motivation ou l’import d’un ancien CV."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/nikolchaa/resuma), lus le 2 janvier 2027.",
          "[Notes de la version 1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), lues le 2 janvier 2027.",
          "[Politique de confidentialité](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md), lue le 2 janvier 2027.",
          "[Site officiel](https://resuma.download/), lu le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Reactive Resume](/fr/power-local-llm/reactive-resume-review) : créateur de CV open source.",
          "[Test de Resume Matcher](/fr/power-local-llm/resume-matcher-review) : adaptation à chaque offre.",
          "[Applications locales d’écriture et de documents](/fr/power-local-llm/local-ai-writing-document-apps-compared) : le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-es.webp",
    "title": "Resuma: análisis del creador de currículos con IA local y cifrado",
    "seoTitle": "Resuma: análisis, currículos con IA local y cifrado",
    "intro": "Resuma es una aplicación de escritorio gratuita (GPL-3.0) para Windows, macOS y Linux para crear currículos. La IA es opcional: un modelo local incluido, tu propio servidor de modelos, una API en la nube o ninguna. La versión más reciente es la [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), del 29 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/nikolchaa/resuma) y el [sitio oficial](https://resuma.download/), leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la aplicación.",
    "metaDescription": "Análisis de Resuma: creador de currículos gratuito para Windows, macOS y Linux, con IA local opcional y archivos cifrados. Instalación y límites.",
    "twitterDescription": "Resuma crea currículos en tu ordenador, con IA local si quieres. Gratuito y de código abierto.",
    "audience": "Personas que buscan empleo, quieren un programa de escritorio para su currículum y prefieren guardar los documentos en su equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma análisis",
    "targetKeywords": [
      "Resuma análisis",
      "resuma",
      "currículum con IA local",
      "resuma app",
      "crear currículum sin conexión",
      "creador de currículos de código abierto",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resuma es un creador de currículos de escritorio que, según su política de privacidad, guarda tus archivos cifrados en tu equipo.** **Su IA es opcional y funciona en local por defecto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Resuma crear y adaptar un currículum sin un servicio en la nube?",
        "answer": "Sí, según el desarrollador: el modelo predeterminado se ejecuta en tu equipo con llama.cpp y funciona sin conexión tras la primera descarga.",
        "bullets": [
          "Sugerencias para una oferta pegada, que aplicas una a una.",
          "Instaladores para Windows, macOS y Linux.",
          "Exportación a PDF y texto plano.",
          "Gratis y de código abierto."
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
        "label": "Antes de instalar Resuma",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Resuma?",
        "anchor": "what-is-resuma"
      },
      {
        "label": "Descarga",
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
            "text": "Resuma es un creador de currículos de código abierto hecho por un desarrollador de Serbia."
          },
          {
            "type": "plain-terms",
            "text": "Escribes tus datos una vez, eliges una plantilla, si quieres dejas que un modelo de IA proponga cambios para una oferta y exportas el resultado."
          }
        ],
        "items": [
          "Mantenimiento: versión 1.1.4 del 29 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "IA: llama.cpp incluido con un modelo Qwen3, Ollama, LM Studio, tu clave de la nube o ninguna IA.",
          "Protección: currículos y ajustes cifrados en el disco, con clave de recuperación.",
          "Carencias: no encontramos redacción de cartas de presentación ni importación de un currículum en PDF o Word."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la política de privacidad y el sitio web, leídos el 2 de enero de 2027. No se instaló ni ejecutó nada, así que no se valora la calidad de las sugerencias."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Resuma",
        "content": "**Comprueba primero tu equipo, tu idioma y tu copia de seguridad.**",
        "items": [
          "Memoria y descargas: el [sitio web](https://resuma.download/) indica 8 GB de RAM como mínimo para la IA local y recomienda 16 GB o más; los modelos predeterminados ocupan de unos 805 MB a 9 GB.",
          "Versiones beta: el sitio marca como beta Windows en ARM, los Mac con Intel y Linux en ARM, y dice que aún no se han probado en hardware real.",
          "Avisos al primer inicio: no encontramos ningún certificado de firma en el [flujo de publicación](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml), así que Windows o macOS pueden avisarte.",
          "Versión: el 2 de enero de 2027 los botones de descarga del sitio aún llevaban a la 1.1.3; la 1.1.4 está en la [página de versiones de GitHub](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4).",
          "Clave de recuperación: guárdala fuera del equipo. Según la política de privacidad, sin ella, una clave perdida impide abrir los datos."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "¿Qué es Resuma?",
        "content": [
          "**Resuma es una aplicación Tauri escrita en Rust y React que guarda todo en una carpeta de tu equipo.** No hace falta cuenta.",
          "La desarrolla [Nikola Ranđelović](https://github.com/nikolchaa); el proyecto acepta donaciones."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**Resuma se distribuye como un instalador normal, sin necesidad de terminal.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Detalles": "Instalador .exe, x64; ARM64 en beta"
          },
          {
            "Elemento": "macOS",
            "Detalles": ".dmg, Apple silicon; Intel en beta"
          },
          {
            "Elemento": "Linux",
            "Detalles": "AppImage, .deb, .rpm, x64; ARM64 en beta"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[resuma.download](https://resuma.download/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma), GPL-3.0"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Según el sitio, la IA local en Linux ARM64 necesita glibc 2.38 o posterior."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden del README y las notas de versión; aquí no se ha probado ninguna.**",
        "items": [
          "**Adaptación:** pega una oferta y aplica, descarta o deshaz cada omisión o redacción propuesta.",
          "**Palabras clave:** compara tu currículum con la oferta, con o sin IA.",
          "**Edición:** solo formularios, modo de diseño o código fuente en el marcado propio de la app, con vista previa del PDF en vivo.",
          "**Plantillas y exportación:** cuatro plantillas, ocho tipografías, PDF y texto plano.",
          "**Otras apps de IA:** conexión MCP opcional, desactivada por defecto, que oculta los datos personales salvo que los compartas.",
          "**Interfaz:** inglés, serbio, español, ruso, francés, alemán y portugués."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con el modelo local predeterminado o sin IA, tu currículum se queda en tu dispositivo, según la [política de privacidad](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md).** Con un proveedor en la nube, el texto del currículum y la oferta de cada acción de IA se le envían bajo sus condiciones.",
          "Currículos y ajustes se cifran con AES-256-GCM y la clave queda en el gestor de credenciales del sistema. Si no lo hay, se usa un archivo alternativo que, según la política, protege mucho menos. Los PDF y textos exportados no van cifrados.",
          "La política afirma que no hay rastreo ni analíticas. Al arrancar se consulta a GitHub si hay versión nueva, opción que se puede desactivar; los modelos vienen de Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta es la descripción del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Reactive Resume](/es/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, autoalojado, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "También redacta cartas; se usa en línea"
          },
          {
            "Aplicación": "[Resume Matcher](/es/power-local-llm/resume-matcher-review)",
            "Plataformas": "App web autoalojada",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia principal": "Adaptación por oferta; Docker o código"
          },
          {
            "Aplicación": "[Dossier](/es/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, autoalojado",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "También sigue candidaturas"
          }
        ],
        "note": "Elige según los documentos que necesites y la instalación que aceptes. Estas herramientas no se probaron entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Tengo que usar IA?",
            "a": "No. Con la opción sin IA no se descarga nada, y la edición, las plantillas, la comprobación de palabras clave y la exportación a PDF siguen funcionando, según el desarrollador."
          },
          {
            "q": "¿Puede importar mi currículum en PDF o Word?",
            "a": "No encontramos esa opción en el README, el sitio ni los textos de la interfaz de la 1.1.4. Escribes tus datos; se pueden importar plantillas en su formato y copias cifradas."
          },
          {
            "q": "¿Redacta cartas de presentación?",
            "a": "En esas mismas fuentes no encontramos ninguna función de cartas."
          },
          {
            "q": "¿Puedo escribir un currículum en chino, japonés, coreano o árabe?",
            "a": "El README indica que las ocho tipografías son para texto latino y cirílico y no promete nada para esas escrituras. Haz una exportación de prueba antes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Resuma encaja con quien quiere un creador de currículos como programa de escritorio normal, con un modelo local o sin IA. Elige otra herramienta si necesitas cartas de presentación o importar un currículum antiguo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/nikolchaa/resuma), leídos el 2 de enero de 2027.",
          "[Notas de la versión 1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), leídas el 2 de enero de 2027.",
          "[Política de privacidad](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md), leída el 2 de enero de 2027.",
          "[Sitio oficial](https://resuma.download/), leído el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Reactive Resume](/es/power-local-llm/reactive-resume-review): creador de currículos de código abierto.",
          "[Análisis de Resume Matcher](/es/power-local-llm/resume-matcher-review): adaptación a cada oferta.",
          "[Apps locales de escritura y documentos](/es/power-local-llm/local-ai-writing-document-apps-compared): la tabla de la categoría.",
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-pt.webp",
    "title": "Resuma: análise do criador de currículos com IA local e criptografia",
    "seoTitle": "Resuma: análise, currículos com IA local e criptografia",
    "intro": "O Resuma é um aplicativo de desktop gratuito (GPL-3.0) para Windows, macOS e Linux para criar currículos. A IA é opcional: um modelo local incluído, seu próprio servidor de modelos, uma API na nuvem ou nenhuma. A versão mais recente é a [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), de 29 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/nikolchaa/resuma) e no [site oficial](https://resuma.download/), lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou o aplicativo.",
    "metaDescription": "Análise do Resuma: criador de currículos grátis para Windows, macOS e Linux, com IA local opcional e arquivos criptografados. Instalação e limites.",
    "twitterDescription": "O Resuma cria currículos no seu computador, com IA local se você quiser. Grátis e de código aberto.",
    "audience": "Quem procura emprego, quer um programa de desktop para o currículo e prefere manter os documentos no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma análise",
    "targetKeywords": [
      "Resuma análise",
      "resuma",
      "currículo com IA local",
      "app resuma",
      "criar currículo offline",
      "criador de currículos open source",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**O Resuma é um criador de currículos para desktop que, segundo a política de privacidade, guarda seus arquivos criptografados no seu computador.** **A IA é opcional e roda localmente por padrão.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Resuma consegue criar e adaptar um currículo sem serviço na nuvem?",
        "answer": "Sim, segundo o desenvolvedor: o modelo padrão roda no seu computador com o llama.cpp e funciona offline depois do primeiro download.",
        "bullets": [
          "Sugestões para uma vaga colada, aplicadas uma a uma.",
          "Instaladores para Windows, macOS e Linux.",
          "Exportação em PDF e texto simples.",
          "Grátis e de código aberto."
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
        "label": "Antes de instalar o Resuma",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Resuma?",
        "anchor": "what-is-resuma"
      },
      {
        "label": "Download",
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
            "text": "O Resuma é um criador de currículos de código aberto feito por um desenvolvedor da Sérvia."
          },
          {
            "type": "plain-terms",
            "text": "Você informa seus dados uma vez, escolhe um modelo de layout, se quiser deixa uma IA sugerir mudanças para uma vaga e exporta o resultado."
          }
        ],
        "items": [
          "Manutenção: versão 1.1.4 de 29 de dezembro de 2026, portanto sem aviso de projeto parado.",
          "IA: llama.cpp incluído com um modelo Qwen3, Ollama, LM Studio, sua chave de nuvem ou nenhuma IA.",
          "Proteção: currículos e configurações criptografados no disco, com chave de recuperação.",
          "Lacunas: não encontramos redação de carta de apresentação nem importação de currículo em PDF ou Word."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, na política de privacidade e no site, lidos em 2 de janeiro de 2027. Nada foi instalado ou executado, então a qualidade das sugestões não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Resuma",
        "content": "**Confira antes seu computador, seu idioma e seu backup.**",
        "items": [
          "Memória e downloads: o [site](https://resuma.download/) informa 8 GB de RAM como mínimo para a IA local e recomenda 16 GB ou mais; os modelos padrão têm de cerca de 805 MB a 9 GB.",
          "Versões beta: o site marca Windows em ARM, Macs com Intel e Linux em ARM como beta e diz que ainda não foram experimentados em hardware real.",
          "Avisos na primeira abertura: não encontramos certificado de assinatura no [fluxo de publicação](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml), então o Windows ou o macOS podem exibir um alerta.",
          "Versão: em 2 de janeiro de 2027 os botões de download do site ainda levavam à 1.1.3; a 1.1.4 está na [página de versões do GitHub](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4).",
          "Chave de recuperação: guarde-a fora do computador. Segundo a política de privacidade, sem ela, uma chave perdida impede a abertura dos dados."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "O que é o Resuma?",
        "content": [
          "**O Resuma é um aplicativo Tauri escrito em Rust e React que guarda tudo em uma pasta do seu computador.** Não é preciso ter conta.",
          "Ele é desenvolvido por [Nikola Ranđelović](https://github.com/nikolchaa); o projeto aceita doações."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**O Resuma vem como um instalador comum, sem necessidade de terminal.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Detalhes": "Instalador .exe, x64; ARM64 em beta"
          },
          {
            "Item": "macOS",
            "Detalhes": ".dmg, Apple silicon; Intel em beta"
          },
          {
            "Item": "Linux",
            "Detalhes": "AppImage, .deb, .rpm, x64; ARM64 em beta"
          },
          {
            "Item": "Site",
            "Detalhes": "[resuma.download](https://resuma.download/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma), GPL-3.0"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Segundo o site, a IA local no Linux ARM64 exige glibc 2.38 ou mais recente."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do README e das notas de versão; nenhum foi testado aqui.**",
        "items": [
          "**Adaptação:** cole uma vaga e aplique, descarte ou desfaça cada omissão ou nova redação sugerida.",
          "**Palavras-chave:** compare o currículo com a vaga, com ou sem IA.",
          "**Edição:** só formulários, modo de design ou código-fonte na marcação própria do app, com prévia do PDF ao vivo.",
          "**Modelos e exportação:** quatro modelos, oito fontes, PDF e texto simples.",
          "**Outros apps de IA:** conexão MCP opcional, desativada por padrão, que oculta dados pessoais a menos que você os compartilhe.",
          "**Interface:** inglês, sérvio, espanhol, russo, francês, alemão e português."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com o modelo local padrão ou sem IA, o currículo fica no seu dispositivo, segundo a [política de privacidade](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md).** Com um provedor na nuvem, o texto do currículo e a descrição da vaga de cada ação de IA são enviados a ele, sob os termos dele.",
          "Currículos e configurações são criptografados com AES-256-GCM, e a chave fica no gerenciador de credenciais do sistema. Quando não há um, usa-se um arquivo alternativo que, segundo a política, protege bem menos. PDFs e textos exportados não são criptografados.",
          "A política afirma que não há rastreamento nem análise de uso. Na inicialização há uma verificação de versão no GitHub, que pode ser desligada; os modelos vêm do Hugging Face."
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
        "title": "Alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Reactive Resume](/pt/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, auto-hospedado, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Também escreve cartas; uso on-line"
          },
          {
            "Aplicativo": "[Resume Matcher](/pt/power-local-llm/resume-matcher-review)",
            "Plataformas": "App web auto-hospedado",
            "Preço / licença": "Grátis, Apache-2.0",
            "Principal diferença": "Adaptação por vaga; Docker ou código"
          },
          {
            "Aplicativo": "[Dossier](/pt/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, auto-hospedado",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Também acompanha candidaturas"
          }
        ],
        "note": "Escolha pelos documentos de que precisa e pela instalação que aceita. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso usar IA?",
            "a": "Não. Na opção sem IA nada é baixado, e a edição, os modelos, a checagem de palavras-chave e a exportação em PDF continuam funcionando, segundo o desenvolvedor."
          },
          {
            "q": "Dá para importar meu currículo em PDF ou Word?",
            "a": "Não encontramos essa opção no README, no site nem nos textos da interface da 1.1.4. Você digita os dados; modelos no formato próprio e backups criptografados podem ser importados."
          },
          {
            "q": "Ele escreve cartas de apresentação?",
            "a": "Nas mesmas fontes não encontramos função de carta."
          },
          {
            "q": "Posso fazer um currículo em chinês, japonês, coreano ou árabe?",
            "a": "O README informa que as oito fontes são para textos latinos e cirílicos e não promete suporte a essas escritas. Faça uma exportação de teste antes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Resuma atende quem quer um criador de currículos como programa comum de desktop, com modelo local ou sem IA. Escolha outra ferramenta se precisar de carta de apresentação ou de importar um currículo antigo."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/nikolchaa/resuma), lidos em 2 de janeiro de 2027.",
          "[Notas da versão 1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), lidas em 2 de janeiro de 2027.",
          "[Política de privacidade](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md), lida em 2 de janeiro de 2027.",
          "[Site oficial](https://resuma.download/), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Reactive Resume](/pt/power-local-llm/reactive-resume-review): criador de currículos open source.",
          "[Análise do Resume Matcher](/pt/power-local-llm/resume-matcher-review): adaptação a cada vaga.",
          "[Apps locais de escrita e documentos](/pt/power-local-llm/local-ai-writing-document-apps-compared): a tabela da categoria.",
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-ja.webp",
    "title": "Resumaレビュー：ローカルAIで作る、暗号化保存の履歴書アプリ",
    "seoTitle": "Resumaレビュー：ローカルAI対応、暗号化保存の履歴書作成",
    "intro": "Resumaは、Windows・macOS・Linuxで履歴書や職務経歴書を作る無料のデスクトップアプリ（GPL-3.0）です。AIは任意で、同梱のローカルモデル、自分のモデルサーバー、クラウドAPI、またはAIなしを選べます。最新版は2026年12月29日の[1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)です。本記事は2027年1月2日に読んだ[リポジトリ](https://github.com/nikolchaa/resuma)と[公式サイト](https://resuma.download/)に基づきます。PromptQuorumはインストールも試用もしていません。",
    "metaDescription": "Resumaレビュー。Windows・macOS・Linux対応の無料履歴書作成アプリ。ローカルAIは任意で、ファイルは暗号化保存。導入方法と注意点を解説します。",
    "twitterDescription": "Resumaは手元のPCで履歴書を作る無料のオープンソースアプリ。ローカルAIも使えます。",
    "audience": "デスクトップアプリで応募書類を作り、データを自分のPCに置いておきたい求職者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma レビュー",
    "targetKeywords": [
      "Resuma レビュー",
      "resuma",
      "履歴書 ローカルAI",
      "resuma アプリ",
      "職務経歴書 オフライン作成",
      "オープンソース 履歴書作成",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resumaは、プライバシーポリシーによると、ファイルを暗号化して自分のPCに保存する履歴書作成アプリです。** **AIは任意で、初期設定ではローカルで動きます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Resumaはクラウドを使わずに履歴書を作成・調整できますか。",
        "answer": "開発者によると、できます。標準モデルはllama.cppでPC上で動き、初回ダウンロード後はオフラインで使えます。",
        "bullets": [
          "貼り付けた求人への提案を1件ずつ適用。",
          "Windows・macOS・Linux用のインストーラー。",
          "PDFとプレーンテキストで書き出し。",
          "無料のオープンソース。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Resumaをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Resumaとは",
        "anchor": "what-is-resuma"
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
        "label": "代替アプリとの比較",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Resumaはセルビアの開発者によるオープンソースの履歴書作成アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "情報を一度入力してテンプレートを選び、必要ならAIに求人向けの修正案を出してもらい、書き出します。"
          }
        ],
        "items": [
          "更新状況：2026年12月29日に1.1.4を公開。放置プロジェクトの警告は該当しません。",
          "AI：同梱のllama.cppとQwen3、Ollama、LM Studio、自分のクラウドキー、またはAIなし。",
          "保護：履歴書と設定はディスク上で暗号化され、復旧キーがあります。",
          "不足点：カバーレター作成と、既存のPDF・Word履歴書の読み込みは確認できませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に読んだリポジトリ、プライバシーポリシー、公式サイトに基づきます。インストールも実行もしていないため、提案文の質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Resumaをインストールする前に",
        "content": "**まずPCの性能、使う言語、バックアップ方法を確認してください。**",
        "items": [
          "メモリと容量：[公式サイト](https://resuma.download/)はローカルAIに最低8 GBのRAMを挙げ、16 GB以上を推奨しています。標準モデルのダウンロードは約805 MB～9 GBです。",
          "ベータ版：公式サイトはARM版Windows、Intel Mac、ARM版Linuxをベータとし、実機ではまだ試していないと説明しています。",
          "初回起動の警告：[リリース用ワークフロー](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml)に署名証明書の設定は見当たらず、WindowsやmacOSが警告を出す可能性があります。",
          "バージョン：2027年1月2日時点で公式サイトのダウンロードボタンは1.1.3のままでした。1.1.4は[GitHubのリリースページ](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)にあります。",
          "復旧キー：PCの外に保管してください。ポリシーによると、鍵を失い復旧キーもなければデータは開けません。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "Resumaとは",
        "content": [
          "**ResumaはRustとReactで書かれたTauriアプリで、すべてをPC内のフォルダーに保存します。** アカウントは不要です。",
          "開発者は[Nikola Ranđelović](https://github.com/nikolchaa)氏で、寄付を受け付けています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**Resumaは通常のインストーラーで配布されており、ターミナル操作は不要です。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": ".exe（x64）、ARM64はベータ"
          },
          {
            "項目": "macOS",
            "内容": ".dmg（Appleシリコン）、Intelはベータ"
          },
          {
            "項目": "Linux",
            "内容": "AppImage、.deb、.rpm（x64）、ARM64はベータ"
          },
          {
            "項目": "公式サイト",
            "内容": "[resuma.download](https://resuma.download/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma)、GPL-3.0"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "公式サイトによると、ARM64版LinuxのローカルAIにはglibc 2.38以降が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下の機能はREADMEとリリースノートによるもので、当サイトでは試していません。**",
        "items": [
          "**求人への調整：**求人を貼り付け、削る項目や言い換えの提案を個別に適用・却下・取り消し。",
          "**キーワード確認：**AIの有無にかかわらず求人と照合。",
          "**編集：**フォームのみ、デザインモード、独自マークアップのソース編集。PDFをその場でプレビュー。",
          "**テンプレートと出力：**4種のテンプレート、8書体、PDFとテキスト。",
          "**他のAIアプリ連携：**任意のMCP接続（初期設定はオフ）。共有しない限り個人情報は伏せられます。",
          "**画面の言語：**英語、セルビア語、スペイン語、ロシア語、フランス語、ドイツ語、ポルトガル語（日本語はありません）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーポリシー](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)によると、標準のローカルモデルかAIなしなら、履歴書は端末内にとどまります。** クラウド事業者を使うと、AI操作ごとの履歴書本文と求人内容がその事業者の条件で送信されます。",
          "履歴書と設定はAES-256-GCMで暗号化され、鍵はOSの資格情報管理に保存されます。それが使えない場合の代替ファイルは、ポリシーによると保護がかなり弱くなります。書き出したPDFやテキストは暗号化されません。",
          "ポリシーはトラッキングも解析もないとしています。起動時のGitHubへの更新確認はオフにできます。モデルはHugging Faceから取得します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の説明です。PromptQuorumは通信内容もコードも検証していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリとの比較",
        "columns": [
          "アプリ",
          "対応環境",
          "料金・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Reactive Resume](/ja/power-local-llm/reactive-resume-review)",
            "対応環境": "Web、セルフホスト、iOS、Android",
            "料金・ライセンス": "無料、MIT",
            "主な違い": "カバーレターも作成、オンライン利用可"
          },
          {
            "アプリ": "[Resume Matcher](/ja/power-local-llm/resume-matcher-review)",
            "対応環境": "セルフホスト型Webアプリ",
            "料金・ライセンス": "無料、Apache-2.0",
            "主な違い": "求人ごとに調整、Dockerかソース"
          },
          {
            "アプリ": "[Dossier](/ja/power-local-llm/dossier-review)",
            "対応環境": "Windows、Linux、セルフホスト",
            "料金・ライセンス": "無料、AGPL-3.0",
            "主な違い": "応募管理も可能"
          }
        ],
        "note": "必要な書類と、許容できる導入の手間で選んでください。これらを比較試用はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AIは必須ですか。",
            "a": "いいえ。AIなしを選べば何もダウンロードされず、編集、テンプレート、キーワード確認、PDF出力は使えると開発者は説明しています。"
          },
          {
            "q": "手持ちのPDFやWordの履歴書を読み込めますか。",
            "a": "1.1.4のREADME、公式サイト、画面の文言にはその機能が見当たりませんでした。情報は手入力です。独自形式のテンプレートと暗号化バックアップは読み込めます。"
          },
          {
            "q": "カバーレター（添え状）は作れますか。",
            "a": "同じ資料にカバーレターの機能は見当たりませんでした。"
          },
          {
            "q": "日本語の履歴書や職務経歴書は作れますか。",
            "a": "READMEは8書体をラテン文字とキリル文字向けと説明し、日本語への対応は述べていません。使う前に日本語のサンプルをPDFに書き出して確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Resumaは、ローカルモデルかAIなしで使える、普通のデスクトップアプリ型の履歴書作成ツールを求める人に向きます。カバーレターや過去の履歴書の読み込みが必要なら、別のツールを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/nikolchaa/resuma)、2027年1月2日確認。",
          "[1.1.4のリリースノート](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)、2027年1月2日確認。",
          "[プライバシーポリシー](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)、2027年1月2日確認。",
          "[公式サイト](https://resuma.download/)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Reactive Resumeレビュー](/ja/power-local-llm/reactive-resume-review)：オープンソースの履歴書作成ツール。",
          "[Resume Matcherレビュー](/ja/power-local-llm/resume-matcher-review)：求人ごとの調整。",
          "[ローカル文書作成アプリの比較](/ja/power-local-llm/local-ai-writing-document-apps-compared)：分野別の比較表。",
          "[ローカルAIソフト一覧](/ja/directory)：全カタログ。"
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-zh.webp",
    "title": "Resuma 评测：本地 AI 简历制作，文件加密保存",
    "seoTitle": "Resuma 评测：本地 AI 简历制作，文件加密保存在本机",
    "intro": "Resuma 是一款用于制作简历的免费桌面应用（GPL-3.0），支持 Windows、macOS 和 Linux。AI 为可选项：内置本地模型、自建模型服务器、云端 API，或完全不用。最新版本是 2026 年 12 月 29 日发布的 [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)。本文依据 2027 年 1 月 2 日阅读的[代码仓库](https://github.com/nikolchaa/resuma)和[官方网站](https://resuma.download/)；PromptQuorum 未安装或测试过该应用。",
    "metaDescription": "Resuma 评测：适用于 Windows、macOS 和 Linux 的免费简历制作应用，本地 AI 可选，简历文件在本机加密保存。本文说明安装方式、数据流向、语言支持与使用限制。",
    "twitterDescription": "Resuma 在你的电脑上制作简历，可选用本地 AI。免费开源。",
    "audience": "希望用桌面软件制作简历、并把文件留在自己电脑上的求职者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma 评测",
    "targetKeywords": [
      "Resuma 评测",
      "resuma",
      "本地 AI 简历",
      "resuma 应用",
      "离线简历制作",
      "开源简历软件",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resuma 是一款桌面简历制作软件，其隐私政策称简历文件加密保存在你自己的电脑上。** **AI 可选，默认在本地运行。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Resuma 能否不借助云服务制作并针对职位调整简历？",
        "answer": "开发者称可以：默认模型通过 llama.cpp 在本机运行，首次下载后可离线使用。",
        "bullets": [
          "针对粘贴的招聘启事给出建议，可逐条采纳。",
          "提供 Windows、macOS 和 Linux 安装包。",
          "可导出 PDF 和纯文本。",
          "免费开源。"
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
        "label": "安装 Resuma 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Resuma 是什么？",
        "anchor": "what-is-resuma"
      },
      {
        "label": "下载方式",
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
        "label": "同类替代方案",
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
            "text": "Resuma 是一款由塞尔维亚开发者制作的开源简历软件。"
          },
          {
            "type": "plain-terms",
            "text": "输入一次个人信息，选择模板，需要时让 AI 针对招聘启事提出修改建议，然后导出。"
          }
        ],
        "items": [
          "维护情况：2026 年 12 月 29 日发布 1.1.4，因此不适用项目停更提示。",
          "AI：内置 llama.cpp 搭配 Qwen3 模型，也可用 Ollama、LM Studio、自备云端密钥，或不用 AI。",
          "保护：简历和设置在磁盘上加密保存，并提供恢复密钥。",
          "缺口：未发现求职信撰写功能，也未发现导入现有 PDF 或 Word 简历的功能。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据为 2027 年 1 月 2 日阅读的代码仓库、隐私政策和官网。本站未安装或运行该软件，因此不评价写作建议的质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Resuma 之前",
        "content": "**请先确认你的电脑配置、使用语言和备份方式。**",
        "items": [
          "内存与下载量：[官网](https://resuma.download/)称本地 AI 至少需要 8 GB 内存，建议 16 GB 以上；默认模型下载量约 805 MB 至 9 GB。",
          "测试版：官网将 ARM 版 Windows、Intel Mac 和 ARM 版 Linux 标为测试版，并称尚未在真实硬件上试过。",
          "首次启动提示：在[发布流程](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml)中未发现代码签名证书配置，Windows 或 macOS 可能弹出警告。",
          "版本：2027 年 1 月 2 日时，官网下载按钮仍指向 1.1.3；较新的 1.1.4 见 [GitHub 发布页](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)。",
          "恢复密钥：请保存在电脑以外。隐私政策称，密钥丢失且没有恢复密钥时，数据将无法打开。"
        ],
        "note": "阅读日期：2027 年 1 月 2 日。"
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "Resuma 是什么？",
        "content": [
          "**Resuma 是用 Rust 和 React 编写的 Tauri 应用，所有内容都保存在本机文件夹中。** 无需账户。",
          "开发者是 [Nikola Ranđelović](https://github.com/nikolchaa)，项目接受捐赠。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "下载方式",
        "content": "**Resuma 以常规安装包发布，无需使用终端。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "说明": ".exe 安装包（x64），ARM64 为测试版"
          },
          {
            "项目": "macOS",
            "说明": ".dmg（Apple 芯片），Intel 为测试版"
          },
          {
            "项目": "Linux",
            "说明": "AppImage、.deb、.rpm（x64），ARM64 为测试版"
          },
          {
            "项目": "官方网站",
            "说明": "[resuma.download](https://resuma.download/)"
          },
          {
            "项目": "源代码",
            "说明": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma)，GPL-3.0"
          },
          {
            "项目": "隐私政策",
            "说明": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "官网称，ARM64 版 Linux 运行本地 AI 需要 glibc 2.38 或更高版本。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自 README 和版本说明，本站均未测试。**",
        "items": [
          "**针对职位调整：**粘贴招聘启事，对每条删减或改写建议选择采纳、放弃或撤销。",
          "**关键词核对：**将简历与招聘启事比对，可用或不用 AI。",
          "**编辑：**纯表单、设计模式，或用应用自有标记语言编辑源码，并实时预览 PDF。",
          "**模板与导出：**四套模板、八种字体，导出 PDF 和纯文本。",
          "**连接其他 AI 应用：**可选的 MCP 连接，默认关闭；除非你选择共享，否则隐藏个人信息。",
          "**界面语言：**英语、塞尔维亚语、西班牙语、俄语、法语、德语和葡萄牙语（无中文）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据[隐私政策](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)，使用默认本地模型或不用 AI 时，简历留在你的设备上。** 使用云端服务商时，每次 AI 操作涉及的简历文本和职位描述会发送给对方，适用其条款。",
          "简历和设置以 AES-256-GCM 加密，密钥存放在系统的凭据管理器中。若系统没有，则改用备用文件，政策称其保护力度弱得多。导出的 PDF 和文本文件不加密。",
          "政策称没有跟踪和统计分析。启动时会向 GitHub 检查新版本，可关闭；模型从 Hugging Face 下载。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Reactive Resume](/zh/power-local-llm/reactive-resume-review)",
            "平台": "网页、自行部署、iOS、Android",
            "价格 / 许可证": "免费，MIT",
            "主要区别": "还能写求职信，可在线使用"
          },
          {
            "应用": "[Resume Matcher](/zh/power-local-llm/resume-matcher-review)",
            "平台": "自行部署的网页应用",
            "价格 / 许可证": "免费，Apache-2.0",
            "主要区别": "按职位调整，Docker 或源码安装"
          },
          {
            "应用": "[Dossier](/zh/power-local-llm/dossier-review)",
            "平台": "Windows、Linux、自行部署",
            "价格 / 许可证": "免费，AGPL-3.0",
            "主要区别": "同时跟踪求职申请"
          }
        ],
        "note": "请按所需文档和能接受的安装难度选择。本站未对这些工具做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "必须使用 AI 吗？",
            "a": "不必。开发者称，选择不用 AI 时不会下载任何内容，编辑、模板、关键词核对和 PDF 导出照常可用。"
          },
          {
            "q": "能导入现有的 PDF 或 Word 简历吗？",
            "a": "在 1.1.4 的 README、官网和界面文字中未发现此功能。信息需手动填写；可导入自有格式的模板和加密备份。"
          },
          {
            "q": "能写求职信吗？",
            "a": "在上述来源中未发现求职信功能。"
          },
          {
            "q": "可以制作中文简历吗？",
            "a": "README 称八种字体面向拉丁和西里尔文字，未说明支持中文。使用前请先用中文内容试导出 PDF。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Resuma 适合想要一款常规桌面简历软件、使用本地模型或不用 AI 的人。如果需要求职信或导入旧简历，请选择其他工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/nikolchaa/resuma)，2027 年 1 月 2 日阅读。",
          "[1.1.4 版本说明](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)，2027 年 1 月 2 日阅读。",
          "[隐私政策](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)，2027 年 1 月 2 日阅读。",
          "[官方网站](https://resuma.download/)，2027 年 1 月 2 日阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Reactive Resume 评测](/zh/power-local-llm/reactive-resume-review)：开源简历制作工具。",
          "[Resume Matcher 评测](/zh/power-local-llm/resume-matcher-review)：按职位调整简历。",
          "[本地写作与文档应用对比](/zh/power-local-llm/local-ai-writing-document-apps-compared)：分类对比表。",
          "[本地 AI 软件目录](/zh/directory)：完整列表。"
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-ar.webp",
    "title": "مراجعة Resuma: سيرة ذاتية بذكاء اصطناعي محلي وملفات مشفّرة",
    "seoTitle": "مراجعة Resuma: سيرة ذاتية بذكاء محلي وملفات مشفّرة",
    "intro": "Resuma تطبيق مكتبي مجاني (GPL-3.0) لأنظمة Windows وmacOS وLinux لإنشاء السيرة الذاتية. الذكاء الاصطناعي فيه اختياري: نموذج محلي مرفق، أو خادم نماذج خاص بك، أو واجهة سحابية، أو بدونه. أحدث إصدار هو [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4) بتاريخ 29 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/nikolchaa/resuma) و[الموقع الرسمي](https://resuma.download/) كما قرأناهما في 2 يناير 2027؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة Resuma: أداة مجانية لإنشاء السيرة الذاتية على Windows وmacOS وLinux بذكاء محلي اختياري وملفات مشفّرة، مع التثبيت والحدود.",
    "twitterDescription": "ينشئ Resuma سيرتك الذاتية على حاسوبك، بذكاء اصطناعي محلي إن شئت. مجاني ومفتوح المصدر.",
    "audience": "الباحثون عن عمل الذين يريدون برنامجًا مكتبيًا للسيرة الذاتية ويفضّلون إبقاء مستنداتهم على حواسيبهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Resuma",
    "targetKeywords": [
      "مراجعة Resuma",
      "resuma",
      "سيرة ذاتية بذكاء محلي",
      "تطبيق resuma",
      "إنشاء سيرة ذاتية دون اتصال",
      "أداة سيرة ذاتية مفتوحة المصدر",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resuma أداة مكتبية للسيرة الذاتية تحفظ ملفاتك مشفّرة على حاسوبك وفق سياسة الخصوصية.** **الذكاء الاصطناعي فيها اختياري ويعمل محليًا افتراضيًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Resuma إنشاء السيرة وتكييفها دون خدمة سحابية؟",
        "answer": "نعم، وفق المطوّر: يعمل النموذج الافتراضي على حاسوبك عبر llama.cpp ويعمل دون اتصال بعد التنزيل الأول.",
        "bullets": [
          "اقتراحات لإعلان وظيفة تلصقه، تطبّقها واحدًا واحدًا.",
          "مثبّتات لـ Windows وmacOS وLinux.",
          "تصدير بصيغة PDF ونص عادي.",
          "مجاني ومفتوح المصدر."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Resuma",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Resuma؟",
        "anchor": "what-is-resuma"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفّق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "Resuma أداة مفتوحة المصدر للسيرة الذاتية من مطوّر في صربيا."
          },
          {
            "type": "plain-terms",
            "text": "تدخل بياناتك مرة واحدة، وتختار قالبًا، وإن شئت يقترح نموذج ذكاء اصطناعي تعديلات تناسب إعلان الوظيفة، ثم تصدّر النتيجة."
          }
        ],
        "items": [
          "الصيانة: صدر 1.1.4 في 29 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الذكاء الاصطناعي: llama.cpp المرفق مع نموذج Qwen3، أو Ollama، أو LM Studio، أو مفتاحك السحابي، أو بدونه.",
          "الحماية: السير والإعدادات مشفّرة على القرص مع مفتاح استرداد.",
          "النواقص: لم نجد كتابة رسائل تقديم ولا استيراد سيرة موجودة بصيغة PDF أو Word."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع وسياسة الخصوصية والموقع كما قُرئت في 2 يناير 2027. لم يُثبَّت شيء ولم يُشغَّل، فلا تقييم لجودة الاقتراحات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Resuma",
        "content": "**تحقّق أولًا من حاسوبك ولغتك وخطة النسخ الاحتياطي.**",
        "items": [
          "الذاكرة والتنزيل: يذكر [الموقع](https://resuma.download/) أن 8 GB من RAM هي الحد الأدنى للذكاء المحلي ويوصي بـ 16 GB أو أكثر؛ وحجم النماذج الافتراضية من نحو 805 MB إلى 9 GB.",
          "إصدارات تجريبية: يصنّف الموقع Windows على ARM وأجهزة Mac بمعالج Intel وLinux على ARM إصدارات تجريبية ويقول إنها لم تُجرَّب بعد على أجهزة حقيقية.",
          "تنبيهات التشغيل الأول: لم نجد شهادة توقيع في [مسار النشر](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml)، فقد يحذّرك Windows أو macOS.",
          "الإصدار: في 2 يناير 2027 كانت أزرار التنزيل في الموقع تشير إلى 1.1.3؛ أما 1.1.4 ففي [صفحة الإصدارات على GitHub](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4).",
          "مفتاح الاسترداد: احفظه خارج الحاسوب. تقول سياسة الخصوصية إن ضياع المفتاح دونه يعني تعذّر فتح البيانات."
        ],
        "note": "قُرئت في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "ما هو Resuma؟",
        "content": [
          "**Resuma تطبيق Tauri مكتوب بلغة Rust ومكتبة React ويحفظ كل شيء في مجلد على حاسوبك.** لا حاجة إلى حساب.",
          "يطوّره [Nikola Ranđelović](https://github.com/nikolchaa)، ويقبل المشروع التبرعات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": "**يأتي Resuma بمثبّت عادي، فلا حاجة إلى سطر الأوامر.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Windows",
            "التفاصيل": "مثبّت .exe لـ x64، وARM64 تجريبي"
          },
          {
            "البند": "macOS",
            "التفاصيل": ".dmg لمعالجات Apple، وIntel تجريبي"
          },
          {
            "البند": "Linux",
            "التفاصيل": "AppImage و.deb و.rpm لـ x64، وARM64 تجريبي"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[resuma.download](https://resuma.download/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma)، GPL-3.0"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "وفق الموقع، يحتاج الذكاء المحلي على Linux ARM64 إلى glibc 2.38 أو أحدث."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف مأخوذة من ملف README وملاحظات الإصدار، ولم يُختبر أي منها هنا.**",
        "items": [
          "**التكييف:** الصق إعلان وظيفة ثم طبّق كل حذف أو إعادة صياغة مقترحة أو ارفضها أو تراجع عنها.",
          "**فحص الكلمات المفتاحية:** قارن سيرتك بالإعلان، مع الذكاء الاصطناعي أو بدونه.",
          "**التحرير:** نماذج فقط، أو وضع تصميم، أو تحرير المصدر بلغة الترميز الخاصة بالتطبيق، مع معاينة PDF فورية.",
          "**القوالب والتصدير:** أربعة قوالب وثمانية خطوط، وPDF ونص عادي.",
          "**تطبيقات ذكاء أخرى:** اتصال MCP اختياري، معطّل افتراضيًا، يخفي البيانات الشخصية ما لم تشاركها.",
          "**واجهة التطبيق:** الإنجليزية والصربية والإسبانية والروسية والفرنسية والألمانية والبرتغالية (لا توجد العربية)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والخصوصية",
        "content": [
          "**مع النموذج المحلي الافتراضي أو دون ذكاء اصطناعي تبقى سيرتك على جهازك وفق [سياسة الخصوصية](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md).** ومع مزوّد سحابي يُرسل إليه نص السيرة ووصف الوظيفة في كل عملية ذكاء اصطناعي وفق شروطه.",
          "تُشفَّر السير والإعدادات بخوارزمية AES-256-GCM ويُحفظ المفتاح في مدير بيانات الاعتماد بالنظام. وإن لم يتوفر يُستخدم ملف بديل تقول السياسة إنه أقل حماية بكثير. ملفات PDF والنص المصدَّرة غير مشفّرة.",
          "تنص السياسة على عدم وجود تتبّع أو تحليلات. يجري عند التشغيل فحص للإصدار عبر GitHub ويمكن إيقافه؛ وتُنزَّل النماذج من Hugging Face."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف المطوّر. لم تفحص PromptQuorum حركة الشبكة ولم تدقّق الشيفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Reactive Resume](/ar/power-local-llm/reactive-resume-review)",
            "المنصات": "الويب، استضافة ذاتية، iOS، Android",
            "السعر / الرخصة": "مجاني، MIT",
            "الفرق الأساسي": "يكتب رسائل التقديم أيضًا ويُستخدم عبر الإنترنت"
          },
          {
            "التطبيق": "[Resume Matcher](/ar/power-local-llm/resume-matcher-review)",
            "المنصات": "تطبيق ويب ذاتي الاستضافة",
            "السعر / الرخصة": "مجاني، Apache-2.0",
            "الفرق الأساسي": "تكييف لكل إعلان؛ Docker أو من المصدر"
          },
          {
            "التطبيق": "[Dossier](/ar/power-local-llm/dossier-review)",
            "المنصات": "Windows، Linux، استضافة ذاتية",
            "السعر / الرخصة": "مجاني، AGPL-3.0",
            "الفرق الأساسي": "يتتبّع طلبات التوظيف أيضًا"
          }
        ],
        "note": "اختر بحسب المستندات التي تحتاجها ومقدار الإعداد الذي تقبله. لم تُختبر هذه الأدوات مقابل بعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يجب استخدام الذكاء الاصطناعي؟",
            "a": "لا. مع خيار دون ذكاء اصطناعي لا يُنزَّل شيء، ويبقى التحرير والقوالب وفحص الكلمات وتصدير PDF متاحًا وفق المطوّر."
          },
          {
            "q": "هل يستورد سيرتي الموجودة بصيغة PDF أو Word؟",
            "a": "لم نجد هذا الخيار في README ولا الموقع ولا نصوص واجهة الإصدار 1.1.4. تُدخل بياناتك يدويًا؛ ويمكن استيراد قوالب بصيغته الخاصة ونسخ احتياطية مشفّرة."
          },
          {
            "q": "هل يكتب رسائل التقديم؟",
            "a": "لم نجد في المصادر نفسها أي وظيفة لرسائل التقديم."
          },
          {
            "q": "هل يمكنني كتابة سيرة ذاتية بالعربية؟",
            "a": "يذكر README أن الخطوط الثمانية للنصوص اللاتينية والسيريلية ولا يعلن دعم العربية. جرّب تصدير عيّنة عربية قبل الاعتماد عليه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Resuma من يريد أداة للسيرة الذاتية على هيئة برنامج مكتبي عادي، بنموذج محلي أو دون ذكاء اصطناعي. اختر أداة أخرى إن احتجت رسائل تقديم أو استيراد سيرة قديمة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/nikolchaa/resuma)، قُرئ في 2 يناير 2027.",
          "[ملاحظات الإصدار 1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)، قُرئت في 2 يناير 2027.",
          "[سياسة الخصوصية](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)، قُرئت في 2 يناير 2027.",
          "[الموقع الرسمي](https://resuma.download/)، قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Reactive Resume](/ar/power-local-llm/reactive-resume-review): أداة سيرة ذاتية مفتوحة المصدر.",
          "[مراجعة Resume Matcher](/ar/power-local-llm/resume-matcher-review): تكييف السيرة لكل إعلان.",
          "[مقارنة تطبيقات الكتابة والمستندات المحلية](/ar/power-local-llm/local-ai-writing-document-apps-compared): جدول الفئة.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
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
    "originalSource": "https://resuma.download/",
    "nugget": {
      "angle": "resume files encrypted on your own computer",
      "fact": "Resume and settings files are encrypted with AES-256-GCM, with the key in the operating system's credential manager.",
      "sourceUrl": "https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resuma-review-hero-ko.webp",
    "title": "Resuma 리뷰: 로컬 AI로 만드는 암호화 저장 이력서 앱",
    "seoTitle": "Resuma 리뷰: 로컬 AI 이력서 작성, 파일은 암호화 저장",
    "intro": "Resuma는 Windows, macOS, Linux에서 이력서를 만드는 무료 데스크톱 앱(GPL-3.0)입니다. AI는 선택 사항으로, 내장 로컬 모델, 직접 운영하는 모델 서버, 클라우드 API를 쓰거나 아예 사용하지 않을 수 있습니다. 최신 버전은 2026년 12월 29일의 [1.1.4](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)입니다. 이 글은 2027년 1월 2일에 확인한 [저장소](https://github.com/nikolchaa/resuma)와 [공식 사이트](https://resuma.download/)를 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Resuma 리뷰: Windows, macOS, Linux용 무료 이력서 작성 앱입니다. 로컬 AI는 선택 사항이며 파일은 암호화해 저장합니다. 설치와 한계를 정리했습니다.",
    "twitterDescription": "Resuma는 내 컴퓨터에서 이력서를 만들며, 원하면 로컬 AI를 씁니다. 무료 오픈 소스입니다.",
    "audience": "데스크톱 프로그램으로 이력서를 만들고 문서를 자기 컴퓨터에 두고 싶은 구직자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resuma 리뷰",
    "targetKeywords": [
      "Resuma 리뷰",
      "resuma",
      "로컬 AI 이력서",
      "resuma 앱",
      "오프라인 이력서 작성",
      "오픈 소스 이력서 프로그램",
      "resuma ollama"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**Resuma는 개인정보 처리방침에 따르면 이력서 파일을 암호화해 내 컴퓨터에 저장하는 데스크톱 작성 앱입니다.** **AI는 선택 사항이며 기본적으로 로컬에서 실행됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Resuma는 클라우드 없이 이력서를 만들고 맞춤 수정할 수 있습니까?",
        "answer": "개발자에 따르면 가능합니다. 기본 모델은 llama.cpp로 컴퓨터에서 실행되며 첫 다운로드 후에는 오프라인으로 작동합니다.",
        "bullets": [
          "붙여 넣은 채용 공고에 대한 제안을 하나씩 적용.",
          "Windows, macOS, Linux 설치 파일.",
          "PDF와 일반 텍스트 내보내기.",
          "무료 오픈 소스."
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
        "label": "Resuma 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Resuma란?",
        "anchor": "what-is-resuma"
      },
      {
        "label": "내려받기",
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
        "label": "대안 비교",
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
            "text": "Resuma는 세르비아의 개발자가 만든 오픈 소스 이력서 작성 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "정보를 한 번 입력하고 템플릿을 고른 뒤, 원하면 AI에게 공고에 맞는 수정안을 받아 내보냅니다."
          }
        ],
        "items": [
          "유지 관리: 2026년 12월 29일 1.1.4가 나와 방치 프로젝트 경고는 해당되지 않습니다.",
          "AI: 내장 llama.cpp와 Qwen3 모델, Ollama, LM Studio, 본인의 클라우드 키, 또는 AI 미사용.",
          "보호: 이력서와 설정은 디스크에 암호화되며 복구 키가 있습니다.",
          "빈틈: 자기소개서 작성 기능과 기존 PDF·Word 이력서 가져오기는 확인하지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소, 개인정보 처리방침, 사이트를 바탕으로 합니다. 설치하거나 실행하지 않아 문장 제안의 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Resuma 설치 전에",
        "content": "**먼저 컴퓨터 사양, 사용할 언어, 백업 방법을 확인하십시오.**",
        "items": [
          "메모리와 용량: [공식 사이트](https://resuma.download/)는 로컬 AI에 최소 8 GB RAM을 제시하고 16 GB 이상을 권장합니다. 기본 모델은 약 805 MB에서 9 GB를 내려받습니다.",
          "베타 빌드: 사이트는 ARM용 Windows, Intel Mac, ARM용 Linux를 베타로 표시하며 아직 실제 기기에서 시험하지 않았다고 밝힙니다.",
          "첫 실행 경고: [배포 워크플로](https://github.com/nikolchaa/resuma/blob/main/.github/workflows/release.yml)에서 서명 인증서 설정을 찾지 못해 Windows나 macOS가 경고할 수 있습니다.",
          "버전: 2027년 1월 2일 기준 사이트의 다운로드 버튼은 아직 1.1.3을 가리켰습니다. 1.1.4는 [GitHub 릴리스 페이지](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4)에 있습니다.",
          "복구 키: 컴퓨터 밖에 보관하십시오. 처리방침에 따르면 키를 잃고 복구 키도 없으면 데이터를 열 수 없습니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-resuma",
        "title": "Resuma란?",
        "content": [
          "**Resuma는 Rust와 React로 작성된 Tauri 앱으로, 모든 내용을 컴퓨터의 폴더에 저장합니다.** 계정은 필요 없습니다.",
          "개발자는 [Nikola Ranđelović](https://github.com/nikolchaa)이며 후원을 받습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "내려받기",
        "content": "**Resuma는 일반 설치 파일로 배포되어 터미널이 필요 없습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": ".exe 설치 파일(x64), ARM64는 베타"
          },
          {
            "항목": "macOS",
            "내용": ".dmg(Apple 실리콘), Intel은 베타"
          },
          {
            "항목": "Linux",
            "내용": "AppImage, .deb, .rpm(x64), ARM64는 베타"
          },
          {
            "항목": "공식 사이트",
            "내용": "[resuma.download](https://resuma.download/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[nikolchaa/resuma](https://github.com/nikolchaa/resuma), GPL-3.0"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[PRIVACY.md](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)"
          }
        ],
        "note": "사이트에 따르면 Linux ARM64에서 로컬 AI를 쓰려면 glibc 2.38 이상이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**다음 기능은 README와 릴리스 노트에 따른 것이며 여기서는 테스트하지 않았습니다.**",
        "items": [
          "**맞춤 수정:** 채용 공고를 붙여 넣고 삭제·수정 제안을 하나씩 적용, 거절 또는 되돌립니다.",
          "**키워드 점검:** AI 사용 여부와 관계없이 이력서를 공고와 비교합니다.",
          "**편집:** 양식만 쓰기, 디자인 모드, 앱 자체 마크업 소스 편집과 실시간 PDF 미리보기.",
          "**템플릿과 내보내기:** 템플릿 4종, 글꼴 8종, PDF와 일반 텍스트.",
          "**다른 AI 앱 연결:** 선택형 MCP 연결(기본 꺼짐)로, 공유하지 않으면 개인 정보를 숨깁니다.",
          "**화면 언어:** 영어, 세르비아어, 스페인어, 러시아어, 프랑스어, 독일어, 포르투갈어(한국어 없음)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 처리방침](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md)에 따르면 기본 로컬 모델을 쓰거나 AI를 끄면 이력서는 기기에 남습니다.** 클라우드 제공업체를 쓰면 AI 작업마다 이력서 본문과 채용 공고가 해당 업체의 약관에 따라 전송됩니다.",
          "이력서와 설정은 AES-256-GCM으로 암호화되고 키는 운영체제의 자격 증명 관리자에 저장됩니다. 이를 쓸 수 없으면 대체 파일을 사용하는데, 처리방침은 보호 수준이 훨씬 낮다고 설명합니다. 내보낸 PDF와 텍스트는 암호화되지 않습니다.",
          "처리방침은 추적이나 분석이 없다고 밝힙니다. 시작 시 GitHub 버전 확인은 끌 수 있고, 모델은 Hugging Face에서 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. PromptQuorum은 네트워크 트래픽이나 코드를 검증하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 비교",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Reactive Resume](/ko/power-local-llm/reactive-resume-review)",
            "플랫폼": "웹, 자체 호스팅, iOS, Android",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "자기소개서도 작성, 온라인 사용 가능"
          },
          {
            "앱": "[Resume Matcher](/ko/power-local-llm/resume-matcher-review)",
            "플랫폼": "자체 호스팅 웹 앱",
            "가격 / 라이선스": "무료, Apache-2.0",
            "주요 차이": "공고별 맞춤, Docker 또는 소스"
          },
          {
            "앱": "[Dossier](/ko/power-local-llm/dossier-review)",
            "플랫폼": "Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "주요 차이": "지원 현황도 관리"
          }
        ],
        "note": "필요한 문서와 감당할 수 있는 설치 과정에 따라 고르십시오. 이 도구들을 서로 비교 테스트하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AI를 꼭 써야 합니까?",
            "a": "아닙니다. 개발자에 따르면 AI 미사용을 선택하면 아무것도 내려받지 않으며 편집, 템플릿, 키워드 점검, PDF 내보내기는 그대로 작동합니다."
          },
          {
            "q": "기존 PDF나 Word 이력서를 가져올 수 있습니까?",
            "a": "1.1.4의 README, 사이트, 화면 문구에서 해당 기능을 찾지 못했습니다. 정보는 직접 입력하며, 자체 형식 템플릿과 암호화 백업은 가져올 수 있습니다."
          },
          {
            "q": "자기소개서도 작성합니까?",
            "a": "같은 자료에서 자기소개서 기능을 찾지 못했습니다."
          },
          {
            "q": "한글 이력서를 만들 수 있습니까?",
            "a": "README는 8개 글꼴이 라틴·키릴 문자용이라고 밝히며 한글 지원은 언급하지 않습니다. 사용 전에 한글 예시를 PDF로 내보내 확인하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Resuma는 로컬 모델을 쓰거나 AI 없이, 일반 데스크톱 프로그램으로 이력서를 만들려는 분에게 맞습니다. 자기소개서가 필요하거나 예전 이력서를 가져와야 하면 다른 도구를 선택하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/nikolchaa/resuma), 2027년 1월 2일 확인.",
          "[1.1.4 릴리스 노트](https://github.com/nikolchaa/resuma/releases/tag/v1.1.4), 2027년 1월 2일 확인.",
          "[개인정보 처리방침](https://github.com/nikolchaa/resuma/blob/main/PRIVACY.md), 2027년 1월 2일 확인.",
          "[공식 사이트](https://resuma.download/), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Reactive Resume 리뷰](/ko/power-local-llm/reactive-resume-review): 오픈 소스 이력서 작성 도구.",
          "[Resume Matcher 리뷰](/ko/power-local-llm/resume-matcher-review): 공고별 이력서 맞춤.",
          "[로컬 글쓰기·문서 앱 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
