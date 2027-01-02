// Elephas review: document chat app for Mac and Windows with page citations and an optional local AI mode
// Slug: elephas-review. Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/elephas.md.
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-en.webp",
    "title": "Elephas Review: Private Document Answers With Page Citations",
    "seoTitle": "Elephas Review: Document Answers With Page Citations",
    "intro": "Elephas is a paid app for Mac and Windows that answers questions about your own files and shows where each answer comes from. The maker’s [release notes](https://elephas.app/docs/resources/release-notes) date version 1.0.2 to 26 October 2026 and list a newer 1.0.5 above it. This review rests on the [official site](https://elephas.app) and its documentation, read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "Elephas review: paid Mac and Windows app for asking your documents, with page citations, an optional local AI mode with Qwen models, and prices.",
    "twitterDescription": "Elephas: ask your documents on Mac or Windows, with page citations and an optional local AI mode. Paid.",
    "audience": "Professionals who want cited answers from their own documents in a desktop app.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Elephas review",
    "targetKeywords": [
      "Elephas review",
      "Elephas app",
      "chat with documents Mac",
      "Elephas local AI",
      "document AI with citations",
      "Elephas pricing"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**Elephas turns your folders of documents into answers that cite the page, slide or sheet they come from.** **You can switch it to a local AI mode; the default mode uses the maker’s cloud.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Elephas work offline?",
        "answer": "It offers a local AI mode you select in settings. You still need internet to sign in and confirm your plan; the maker says the plan check holds for up to 60 minutes offline.",
        "bullets": [
          "Reads PDF, Word, PowerPoint, Excel, Markdown, web pages and more, with OCR.",
          "Mac needs Apple Silicon and macOS 14; Windows needs 10 22H2 or 11, x64.",
          "Paid subscription with a 7-day trial, no card needed.",
          "Proprietary app by Liberation Softwares LLP in Chennai, India."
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
        "label": "Before You Install Elephas",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Elephas?",
        "anchor": "what-is-elephas"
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
            "text": "Elephas is a desktop app that searches your own files and answers with quoted sources."
          },
          {
            "type": "plain-terms",
            "text": "Add your documents, ask a question, and check the quoted passage it points to."
          }
        ],
        "items": [
          "Maintenance: release 1.0.2 is dated 26 October 2026 and 1.0.5 is listed above it, so no stale-project warning applies.",
          "Default answers come from the maker’s cloud gateway, which it says hides personal details and keeps no data.",
          "Local mode uses Qwen models of about 1.2 GB, 2.6 GB or 5.3 GB.",
          "You can also bring your own key for OpenAI, Anthropic, Gemini and other providers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the maker’s website, documentation and legal pages, read on 2 January 2027. Nothing was installed or measured here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Elephas",
        "content": "**Pick the answering mode deliberately, and check quoted passages before you rely on them.**",
        "items": [
          "The default is the maker’s cloud AI; select Local AI under Settings > AI to keep answering on your computer.",
          "The anonymous usage and error reports box is ticked at first run; you can turn it off in Settings > Privacy.",
          "The maker describes personal-data protection as detection, not a guarantee, and says it works best in English."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "What Is Elephas?",
        "content": [
          "**Elephas indexes the files you add and answers questions about them, quoting the passage it used.** The older Elephas Classic for Mac and iOS is a separate product.",
          "The company is Liberation Softwares LLP in Chennai, India, and its terms name Indian law."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Download the Mac installer or use the Microsoft Store, then sign in for the 7-day trial.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Mac (Apple Silicon)",
            "Details": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "Item": "Windows",
            "Details": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "Item": "Personal, 1 computer",
            "Details": "US$19/month or US$180/year"
          },
          {
            "Item": "Professional, 3 computers",
            "Details": "US$29/month or US$288/year"
          },
          {
            "Item": "Team, per seat",
            "Details": "US$29/month or US$288/year"
          },
          {
            "Item": "Website",
            "Details": "[elephas.app](https://elephas.app)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "Prices are the maker’s US dollar list prices, read on 2 January 2027. The Mac download is about 130 MB plus further components."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the maker’s pages; none has been tested here.**",
        "items": [
          "**Citations:** quoted passage with page, slide or sheet.",
          "**File types:** PDF, Office files, Markdown, text, CSV, HTML, EPUB, images of text and web pages.",
          "**AI options:** maker’s cloud, your own key, or a local model.",
          "**Auto Sync and import:** listed for 1.0.5, with saving as Word.",
          "**Team and sync:** end-to-end sync on higher plans, according to the maker."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where your text goes depends on the mode.** In Local AI mode the maker says the local engine accepts only local connections.",
          "In the default mode, the question and relevant passages go to the cloud; the maker states personal details are hidden and no data is retained."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the maker’s own description. PromptQuorum has not inspected network traffic."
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
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Free, open-source document chat with many model options"
          },
          {
            "App": "[GPT4All](/power-local-llm/gpt4all-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Free, open-source local chat with documents"
          },
          {
            "App": "[Msty](/power-local-llm/msty-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free + paid plans / Proprietary",
            "Key difference": "Freemium desktop chat app with local and cloud models"
          }
        ],
        "note": "Choose Elephas for page-level citations in a paid app, or a free tool if cost or open source matter most. They were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which local model is the smallest?",
            "a": "The documentation names Qwen 2B at about 1.2 GB as usable on any computer; 4B needs 8 GB of memory or more and 9B 20 GB or more."
          },
          {
            "q": "Is there a free version?",
            "a": "There is a 7-day trial without a card, then a subscription."
          },
          {
            "q": "Does it run on Intel Macs?",
            "a": "No, the maker supports Apple Silicon only."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Elephas suits people who want cited answers from their files and will pay for a ready-made app. Choose the local mode yourself if documents must stay on your computer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://elephas.app), read 2 January 2027.",
          "[Documentation (release notes)](https://elephas.app/docs/resources/release-notes), read 2 January 2027.",
          "[Documentation (local models)](https://elephas.app/docs/ai-options/choose-a-local-model), read 2 January 2027.",
          "[Official site (pricing)](https://elephas.app/pricing), read 2 January 2027.",
          "[Official site (about)](https://elephas.app/about), read 2 January 2027.",
          "[Official site (terms)](https://elephas.app/terms-of-use), read 2 January 2027.",
          "[Privacy policy](https://elephas.app/privacy), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AnythingLLM Review](/power-local-llm/anythingllm-review): document chat you can self-host.",
          "[GPT4All Review](/power-local-llm/gpt4all-review): free local chat with your files.",
          "[Msty Review](/power-local-llm/msty-review): desktop app for local and cloud models.",
          "[Local Document Chat and Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Elephas Review: Private Document Answers With Page Citations",
      "description": "Elephas review: paid Mac and Windows app for asking your documents, with page citations, an optional local AI mode with Qwen models, and prices.",
      "url": "https://www.promptquorum.com/power-local-llm/elephas-review",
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
        "audienceType": "Professionals who want cited answers from their own documents in a desktop app."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Elephas"
        },
        {
          "@type": "Thing",
          "name": "Document chat"
        },
        {
          "@type": "Thing",
          "name": "RAG"
        },
        {
          "@type": "Thing",
          "name": "Personal knowledge base"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/elephas-review"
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
          "name": "Elephas Review",
          "item": "https://www.promptquorum.com/power-local-llm/elephas-review"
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-de.webp",
    "title": "Elephas im Test: Antworten aus Ihren Dokumenten mit Seitenangabe",
    "seoTitle": "Elephas Test: Dokumenten-Antworten mit Seitenangabe",
    "intro": "Elephas ist eine kostenpflichtige App für Mac und Windows, die Fragen zu Ihren eigenen Dateien beantwortet und zeigt, woher jede Antwort stammt. Die [Versionshinweise](https://elephas.app/docs/resources/release-notes) datieren Version 1.0.2 auf den 26. Oktober 2026 und führen darüber die neuere 1.0.5. Grundlage sind die [offizielle Website](https://elephas.app) und ihre Dokumentation, gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Elephas im Überblick: kostenpflichtige App für Mac und Windows für Fragen an eigene Dokumente, mit Seitenzitaten, optionalem lokalem KI-Modus und Preisen.",
    "twitterDescription": "Elephas: Dokumente befragen auf Mac oder Windows, mit Seitenzitaten und optionalem lokalem KI-Modus. Kostenpflichtig.",
    "audience": "Berufstätige, die belegte Antworten aus eigenen Dokumenten in einer Desktop-App wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Elephas Test",
    "targetKeywords": [
      "Elephas Test",
      "Elephas App",
      "mit Dokumenten chatten Mac",
      "Elephas lokale KI",
      "Dokumenten KI mit Quellen",
      "Elephas Preise"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**Elephas macht aus Ihren Dokumentordnern Antworten mit Verweis auf Seite, Folie oder Tabellenblatt.** **Ein lokaler KI-Modus ist wählbar; voreingestellt ist die Cloud des Anbieters.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Elephas offline?",
        "answer": "Es gibt einen lokalen KI-Modus, den Sie in den Einstellungen wählen. Für Anmeldung und Lizenzprüfung brauchen Sie Internet; laut Anbieter gilt die Prüfung offline bis zu 60 Minuten.",
        "bullets": [
          "Liest PDF, Word, PowerPoint, Excel, Markdown, Webseiten und mehr, mit OCR.",
          "Mac: Apple Silicon und macOS 14; Windows: 10 22H2 oder 11, x64.",
          "Abo mit 7 Tagen Test ohne Kreditkarte.",
          "Proprietäre App der Liberation Softwares LLP in Chennai, Indien."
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
        "label": "Vor der Installation von Elephas",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Elephas?",
        "anchor": "what-is-elephas"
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
            "text": "Elephas ist eine Desktop-App, die Ihre Dateien durchsucht und mit zitierten Quellen antwortet."
          },
          {
            "type": "plain-terms",
            "text": "Dokumente hinzufügen, Frage stellen und die zitierte Stelle prüfen."
          }
        ],
        "items": [
          "Pflege: Version 1.0.2 ist auf den 26. Oktober 2026 datiert, 1.0.5 steht darüber; ein Hinweis auf ein ruhendes Projekt ist nicht nötig.",
          "Voreingestellt antwortet ein Cloud-Gateway des Anbieters, das laut ihm persönliche Angaben verbirgt und nichts speichert.",
          "Der lokale Modus nutzt Qwen-Modelle mit etwa 1,2 GB, 2,6 GB oder 5,3 GB.",
          "Auch eigene Schlüssel für OpenAI, Anthropic, Gemini und weitere Anbieter sind möglich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation und Rechtstexte des Anbieters, gelesen am 2. Januar 2027. Hier wurde nichts installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Elephas",
        "content": "**Wählen Sie den Antwortmodus bewusst und prüfen Sie zitierte Stellen, bevor Sie sich darauf verlassen.**",
        "items": [
          "Voreingestellt ist die Cloud-KI des Anbieters; unter Settings > AI wählen Sie Local AI, damit die Antworten auf Ihrem Rechner entstehen.",
          "Das Häkchen für anonyme Nutzungs- und Fehlerberichte ist beim ersten Start gesetzt; abschaltbar unter Settings > Privacy.",
          "Der Anbieter beschreibt den Schutz persönlicher Daten als Erkennung ohne Garantie; am besten funktioniere er auf Englisch."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "Was ist Elephas?",
        "content": [
          "**Elephas indexiert die hinzugefügten Dateien und beantwortet Fragen dazu mit der verwendeten Textstelle.** Das ältere Elephas Classic für Mac und iOS ist ein eigenes Produkt.",
          "Anbieter ist die Liberation Softwares LLP in Chennai, Indien; die Bedingungen nennen indisches Recht."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Mac-Installer laden oder den Microsoft Store nutzen, dann für die 7 Testtage anmelden.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Mac (Apple Silicon)",
            "Angaben": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "Punkt": "Windows",
            "Angaben": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "Punkt": "Personal, 1 Rechner",
            "Angaben": "19 US$/Monat oder 180 US$/Jahr"
          },
          {
            "Punkt": "Professional, 3 Rechner",
            "Angaben": "29 US$/Monat oder 288 US$/Jahr"
          },
          {
            "Punkt": "Team, pro Platz",
            "Angaben": "29 US$/Monat oder 288 US$/Jahr"
          },
          {
            "Punkt": "Website",
            "Angaben": "[elephas.app](https://elephas.app)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "Die Preise sind die US-Dollar-Listenpreise des Anbieters, gelesen am 2. Januar 2027. Der Mac-Download hat rund 130 MB plus weitere Komponenten."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen von den Anbieterseiten; keine wurde hier getestet.**",
        "items": [
          "**Zitate:** Textstelle mit Seite, Folie oder Blatt.",
          "**Dateitypen:** PDF, Office-Dateien, Markdown, Text, CSV, HTML, EPUB, Textbilder und Webseiten.",
          "**KI-Optionen:** Anbieter-Cloud, eigener Schlüssel oder lokales Modell.",
          "**Auto Sync und Import:** für 1.0.5 genannt, samt Speichern als Word.",
          "**Team und Sync:** laut Anbieter Ende-zu-Ende-Synchronisation in höheren Tarifen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin Ihr Text geht, hängt vom Modus ab.** Im lokalen Modus nimmt die lokale Engine laut Anbieter nur lokale Verbindungen an.",
          "Im Standardmodus gehen Frage und passende Textstellen in die Cloud; laut Anbieter werden persönliche Angaben verborgen und keine Daten gespeichert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies ist die Beschreibung des Anbieters. PromptQuorum hat keinen Netzwerkverkehr geprüft."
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
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kostenloser, quelloffener Dokumenten-Chat mit vielen Modelloptionen"
          },
          {
            "App": "[GPT4All](/de/power-local-llm/gpt4all-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kostenloser, quelloffener lokaler Chat mit Dokumenten"
          },
          {
            "App": "[Msty](/de/power-local-llm/msty-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / Proprietary",
            "Wichtigster Unterschied": "Freemium-Desktop-App für lokale und Cloud-Modelle"
          }
        ],
        "note": "Wählen Sie Elephas für Seitenzitate in einer Bezahl-App, ein kostenloses Werkzeug, wenn Preis oder offener Quellcode zählen. Sie wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welches ist das kleinste lokale Modell?",
            "a": "Die Dokumentation nennt Qwen 2B mit etwa 1,2 GB als auf jedem Rechner nutzbar; 4B braucht ab 8 GB Speicher, 9B ab 20 GB."
          },
          {
            "q": "Gibt es eine Gratisversion?",
            "a": "Es gibt 7 Tage Test ohne Kreditkarte, danach ein Abo."
          },
          {
            "q": "Läuft es auf Intel-Macs?",
            "a": "Nein, der Anbieter unterstützt nur Apple Silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Elephas passt zu allen, die belegte Antworten aus eigenen Dateien wollen und für eine fertige App zahlen. Wählen Sie den lokalen Modus selbst, wenn Dokumente auf dem Rechner bleiben müssen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Website](https://elephas.app), gelesen am 2. Januar 2027.",
          "[Dokumentation (release notes)](https://elephas.app/docs/resources/release-notes), gelesen am 2. Januar 2027.",
          "[Dokumentation (local models)](https://elephas.app/docs/ai-options/choose-a-local-model), gelesen am 2. Januar 2027.",
          "[Offizielle Website (pricing)](https://elephas.app/pricing), gelesen am 2. Januar 2027.",
          "[Offizielle Website (about)](https://elephas.app/about), gelesen am 2. Januar 2027.",
          "[Offizielle Website (terms)](https://elephas.app/terms-of-use), gelesen am 2. Januar 2027.",
          "[Datenschutzerklärung](https://elephas.app/privacy), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AnythingLLM im Test](/de/power-local-llm/anythingllm-review): Dokumenten-Chat zum Selbsthosten.",
          "[GPT4All im Test](/de/power-local-llm/gpt4all-review): kostenloser lokaler Chat mit eigenen Dateien.",
          "[Msty im Test](/de/power-local-llm/msty-review): Desktop-App für lokale und Cloud-Modelle.",
          "[Lokale Dokumenten-Chats und Retrieval-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared): die Vergleichstabelle.",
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-fr.webp",
    "title": "Test d’Elephas : des réponses citant la page de vos documents",
    "seoTitle": "Test Elephas : réponses sur documents avec citations",
    "intro": "Elephas est une application payante pour Mac et Windows qui répond aux questions sur vos propres fichiers et montre d’où vient chaque réponse. Les [notes de version](https://elephas.app/docs/resources/release-notes) datent la 1.0.2 du 26 octobre 2026 et placent au-dessus la 1.0.5, plus récente. Cet article repose sur le [site officiel](https://elephas.app) et sa documentation, lus le 2 janvier 2027 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Elephas : application payante Mac et Windows pour interroger vos documents, avec citations de page, mode IA locale en option et tarifs détaillés.",
    "twitterDescription": "Elephas : interrogez vos documents sur Mac ou Windows, avec citations de page et mode IA locale en option. Payant.",
    "audience": "Professionnels voulant des réponses sourcées à partir de leurs documents dans une application de bureau.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Elephas",
    "targetKeywords": [
      "test Elephas",
      "application Elephas",
      "discuter avec ses documents Mac",
      "Elephas IA locale",
      "IA documentaire avec citations",
      "tarifs Elephas"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**Elephas transforme vos dossiers de documents en réponses citant la page, la diapositive ou la feuille d’origine.** **Un mode IA locale est disponible ; le mode par défaut utilise le cloud de l’éditeur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Elephas fonctionne-t-il hors ligne ?",
        "answer": "Un mode IA locale se choisit dans les réglages. Internet reste nécessaire pour se connecter et confirmer l’abonnement ; selon l’éditeur, la vérification reste valable jusqu’à 60 minutes hors ligne.",
        "bullets": [
          "Lit PDF, Word, PowerPoint, Excel, Markdown, pages web et plus, avec OCR.",
          "Mac : Apple Silicon et macOS 14 ; Windows : 10 22H2 ou 11, x64.",
          "Abonnement avec essai de 7 jours sans carte.",
          "Application propriétaire de Liberation Softwares LLP à Chennai, en Inde."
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
        "label": "Avant d’installer Elephas",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Elephas ?",
        "anchor": "what-is-elephas"
      },
      {
        "label": "Se le procurer",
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
            "text": "Elephas est une application de bureau qui cherche dans vos fichiers et répond avec des sources citées."
          },
          {
            "type": "plain-terms",
            "text": "Ajoutez vos documents, posez une question et vérifiez le passage cité."
          }
        ],
        "items": [
          "Maintenance : la 1.0.2 date du 26 octobre 2026 et la 1.0.5 figure au-dessus ; aucun avertissement de projet inactif n’est nécessaire.",
          "Par défaut, les réponses passent par la passerelle cloud de l’éditeur, qui dit masquer les données personnelles et ne rien conserver.",
          "Le mode local utilise des modèles Qwen d’environ 1,2 Go, 2,6 Go ou 5,3 Go.",
          "Vous pouvez aussi utiliser votre clé OpenAI, Anthropic, Gemini et d’autres fournisseurs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation et les pages légales de l’éditeur, lus le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Elephas",
        "content": "**Choisissez le mode de réponse sciemment et vérifiez les passages cités avant de vous y fier.**",
        "items": [
          "Le mode par défaut est l’IA cloud de l’éditeur ; choisissez Local AI dans Settings > AI pour répondre sur votre ordinateur.",
          "La case des rapports anonymes d’usage et d’erreurs est cochée au premier lancement ; désactivable dans Settings > Privacy.",
          "L’éditeur présente la protection des données personnelles comme une détection, sans garantie, plus fiable en anglais."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "Qu’est-ce que Elephas ?",
        "content": [
          "**Elephas indexe les fichiers ajoutés et répond aux questions en citant le passage utilisé.** L’ancien Elephas Classic pour Mac et iOS est un produit distinct.",
          "L’éditeur est Liberation Softwares LLP à Chennai, en Inde ; les conditions renvoient au droit indien."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**Téléchargez l’installateur Mac ou passez par le Microsoft Store, puis connectez-vous pour l’essai de 7 jours.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Mac (Apple Silicon)",
            "Détails": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "Élément": "Windows",
            "Détails": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "Élément": "Personal, 1 ordinateur",
            "Détails": "19 US$/mois ou 180 US$/an"
          },
          {
            "Élément": "Professional, 3 ordinateurs",
            "Détails": "29 US$/mois ou 288 US$/an"
          },
          {
            "Élément": "Team, par utilisateur",
            "Détails": "29 US$/mois ou 288 US$/an"
          },
          {
            "Élément": "Site web",
            "Détails": "[elephas.app](https://elephas.app)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "Prix catalogue en dollars américains de l’éditeur, lus le 2 janvier 2027. Le téléchargement Mac pèse environ 130 Mo, plus des composants."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent des pages de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Citations :** passage cité avec page, diapositive ou feuille.",
          "**Formats :** PDF, fichiers Office, Markdown, texte, CSV, HTML, EPUB, images de texte et pages web.",
          "**Choix d’IA :** cloud de l’éditeur, votre clé ou un modèle local.",
          "**Auto Sync et import :** annoncés pour la 1.0.5, avec export Word.",
          "**Équipe et synchro :** synchronisation de bout en bout dans les offres supérieures, selon l’éditeur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La destination de votre texte dépend du mode.** En mode local, selon l’éditeur, le moteur n’accepte que des connexions locales.",
          "En mode par défaut, la question et les passages utiles partent dans le cloud ; l’éditeur dit masquer les données personnelles et ne rien conserver."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Description donnée par l’éditeur. PromptQuorum n’a pas inspecté le trafic réseau."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Discussion documentaire gratuite et open source avec de nombreux modèles"
          },
          {
            "Application": "[GPT4All](/fr/power-local-llm/gpt4all-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Discussion locale gratuite et open source avec des documents"
          },
          {
            "Application": "[Msty](/fr/power-local-llm/msty-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit + offres payantes / Proprietary",
            "Différence principale": "Application de bureau freemium pour modèles locaux et cloud"
          }
        ],
        "note": "Choisissez Elephas pour des citations de page dans une application payante, ou un outil gratuit si le prix ou l’open source priment. Ils n’ont pas été comparés par essai."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel est le plus petit modèle local ?",
            "a": "La documentation cite Qwen 2B, environ 1,2 Go, utilisable sur tout ordinateur ; le 4B demande 8 Go de mémoire ou plus, le 9B 20 Go ou plus."
          },
          {
            "q": "Existe-t-il une version gratuite ?",
            "a": "Un essai de 7 jours sans carte, puis un abonnement."
          },
          {
            "q": "Fonctionne-t-il sur Mac Intel ?",
            "a": "Non, l’éditeur ne prend en charge qu’Apple Silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Elephas convient à qui veut des réponses sourcées et accepte de payer une application prête à l’emploi. Activez le mode local si vos documents doivent rester sur l’ordinateur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://elephas.app), consulté le 2 janvier 2027.",
          "[Documentation (release notes)](https://elephas.app/docs/resources/release-notes), consulté le 2 janvier 2027.",
          "[Documentation (local models)](https://elephas.app/docs/ai-options/choose-a-local-model), consulté le 2 janvier 2027.",
          "[Site officiel (pricing)](https://elephas.app/pricing), consulté le 2 janvier 2027.",
          "[Site officiel (about)](https://elephas.app/about), consulté le 2 janvier 2027.",
          "[Site officiel (terms)](https://elephas.app/terms-of-use), consulté le 2 janvier 2027.",
          "[Politique de confidentialité](https://elephas.app/privacy), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de AnythingLLM](/fr/power-local-llm/anythingllm-review): discussion documentaire auto-hébergeable.",
          "[Test de GPT4All](/fr/power-local-llm/gpt4all-review): discussion locale gratuite avec vos fichiers.",
          "[Test de Msty](/fr/power-local-llm/msty-review): application pour modèles locaux et cloud.",
          "[Outils locaux de chat documentaire comparés](/fr/power-local-llm/local-llm-knowledge-retrieval-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-es.webp",
    "title": "Análisis de Elephas: respuestas de tus documentos con número de página",
    "seoTitle": "Elephas análisis: respuestas con citas de la página",
    "intro": "Elephas es una app de pago para Mac y Windows que responde preguntas sobre tus propios archivos y muestra de dónde sale cada respuesta. Las [notas de versión](https://elephas.app/docs/resources/release-notes) fechan la 1.0.2 el 26 de octubre de 2026 y sitúan encima la 1.0.5, más reciente. Este análisis se basa en el [sitio oficial](https://elephas.app) y su documentación, leídos el 2 de enero de 2027; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Elephas: app de pago para Mac y Windows para preguntar a tus documentos, con citas de página, modo de IA local opcional y precios explicados.",
    "twitterDescription": "Elephas: pregunta a tus documentos en Mac o Windows, con citas de página y modo de IA local opcional. De pago.",
    "audience": "Profesionales que quieren respuestas con fuentes a partir de sus documentos en una app de escritorio.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Elephas análisis",
    "targetKeywords": [
      "Elephas análisis",
      "app Elephas",
      "chatear con documentos Mac",
      "Elephas IA local",
      "IA documental con citas",
      "precios Elephas"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**Elephas convierte tus carpetas de documentos en respuestas que citan la página, diapositiva u hoja de origen.** **Puedes activar un modo de IA local; el modo por defecto usa la nube del fabricante.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Elephas sin conexión?",
        "answer": "Ofrece un modo de IA local que eliges en los ajustes. Hace falta internet para iniciar sesión y confirmar el plan; según el fabricante, la comprobación vale hasta 60 minutos sin conexión.",
        "bullets": [
          "Lee PDF, Word, PowerPoint, Excel, Markdown, páginas web y más, con OCR.",
          "Mac: Apple Silicon y macOS 14; Windows: 10 22H2 u 11, x64.",
          "Suscripción con prueba de 7 días sin tarjeta.",
          "App propietaria de Liberation Softwares LLP en Chennai, India."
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
        "label": "Antes de instalar Elephas",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Elephas?",
        "anchor": "what-is-elephas"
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
            "text": "Elephas es una app de escritorio que busca en tus archivos y responde citando las fuentes."
          },
          {
            "type": "plain-terms",
            "text": "Añade documentos, pregunta y comprueba el pasaje citado."
          }
        ],
        "items": [
          "Mantenimiento: la 1.0.2 es del 26 de octubre de 2026 y la 1.0.5 aparece encima; no hace falta avisar de proyecto parado.",
          "Por defecto responde la pasarela en la nube del fabricante, que dice ocultar datos personales y no conservar nada.",
          "El modo local usa modelos Qwen de unos 1,2 GB, 2,6 GB o 5,3 GB.",
          "También puedes usar tu propia clave de OpenAI, Anthropic, Gemini y otros."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la documentación y las páginas legales del fabricante, leídas el 2 de enero de 2027. Aquí no se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Elephas",
        "content": "**Elige con criterio el modo de respuesta y comprueba los pasajes citados antes de fiarte.**",
        "items": [
          "El modo por defecto es la IA en la nube del fabricante; elige Local AI en Settings > AI para responder en tu equipo.",
          "La casilla de informes anónimos de uso y errores viene marcada al empezar; se desactiva en Settings > Privacy.",
          "El fabricante describe la protección de datos personales como detección, sin garantía, y funciona mejor en inglés."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "¿Qué es Elephas?",
        "content": [
          "**Elephas indexa los archivos que añades y responde citando el pasaje usado.** El antiguo Elephas Classic para Mac e iOS es un producto distinto.",
          "La empresa es Liberation Softwares LLP, en Chennai, India; las condiciones se rigen por la ley india."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**Descarga el instalador para Mac o usa Microsoft Store y entra para la prueba de 7 días.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Mac (Apple Silicon)",
            "Detalles": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "Elemento": "Windows",
            "Detalles": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "Elemento": "Personal, 1 equipo",
            "Detalles": "19 US$/mes o 180 US$/año"
          },
          {
            "Elemento": "Professional, 3 equipos",
            "Detalles": "29 US$/mes o 288 US$/año"
          },
          {
            "Elemento": "Team, por usuario",
            "Detalles": "29 US$/mes o 288 US$/año"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[elephas.app](https://elephas.app)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "Son los precios en dólares estadounidenses del fabricante, leídos el 2 de enero de 2027. La descarga para Mac ocupa unos 130 MB, más componentes."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de las páginas del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Citas:** pasaje con página, diapositiva u hoja.",
          "**Formatos:** PDF, archivos de Office, Markdown, texto, CSV, HTML, EPUB, imágenes de texto y páginas web.",
          "**Opciones de IA:** nube del fabricante, tu clave o un modelo local.",
          "**Auto Sync e importación:** anunciados para la 1.0.5, con guardado en Word.",
          "**Equipo y sincronización:** cifrada de extremo a extremo en planes superiores, según el fabricante."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Adónde va tu texto depende del modo.** En modo local, según el fabricante, el motor solo acepta conexiones locales.",
          "En el modo por defecto, la pregunta y los pasajes van a la nube; el fabricante afirma que oculta datos personales y no conserva nada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la descripción del fabricante. PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Chat documental gratuito y de código abierto con muchos modelos"
          },
          {
            "Aplicación": "[GPT4All](/es/power-local-llm/gpt4all-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Chat local gratuito y abierto con documentos"
          },
          {
            "Aplicación": "[Msty](/es/power-local-llm/msty-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis + planes de pago / Proprietary",
            "Diferencia principal": "App de escritorio freemium para modelos locales y en la nube"
          }
        ],
        "note": "Elige Elephas por las citas de página en una app de pago, o una herramienta gratuita si pesan el precio o el código abierto. No se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cuál es el modelo local más pequeño?",
            "a": "La documentación cita Qwen 2B, de unos 1,2 GB, apto para cualquier equipo; el 4B pide 8 GB de memoria o más y el 9B 20 GB o más."
          },
          {
            "q": "¿Hay versión gratuita?",
            "a": "Hay 7 días de prueba sin tarjeta y después suscripción."
          },
          {
            "q": "¿Funciona en Mac con Intel?",
            "a": "No, el fabricante solo admite Apple Silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Elephas encaja con quien quiera respuestas con fuentes y acepte pagar por una app lista. Activa tú el modo local si los documentos no deben salir del equipo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio oficial](https://elephas.app), consultado el 2 de enero de 2027.",
          "[Documentación (release notes)](https://elephas.app/docs/resources/release-notes), consultado el 2 de enero de 2027.",
          "[Documentación (local models)](https://elephas.app/docs/ai-options/choose-a-local-model), consultado el 2 de enero de 2027.",
          "[Sitio oficial (pricing)](https://elephas.app/pricing), consultado el 2 de enero de 2027.",
          "[Sitio oficial (about)](https://elephas.app/about), consultado el 2 de enero de 2027.",
          "[Sitio oficial (terms)](https://elephas.app/terms-of-use), consultado el 2 de enero de 2027.",
          "[Política de privacidad](https://elephas.app/privacy), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de AnythingLLM](/es/power-local-llm/anythingllm-review): chat documental autoalojable.",
          "[Análisis de GPT4All](/es/power-local-llm/gpt4all-review): chat local gratuito con tus archivos.",
          "[Análisis de Msty](/es/power-local-llm/msty-review): app para modelos locales y en la nube.",
          "[Comparativa de chat con documentos en local](/es/power-local-llm/local-llm-knowledge-retrieval-compared): la tabla de la categoría.",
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-pt.webp",
    "title": "Análise do Elephas: respostas dos seus documentos com número da página",
    "seoTitle": "Elephas análise: respostas com citação de página",
    "intro": "O Elephas é um app pago para Mac e Windows que responde perguntas sobre os seus próprios arquivos e mostra de onde vem cada resposta. As [notas de versão](https://elephas.app/docs/resources/release-notes) datam a 1.0.2 em 26 de outubro de 2026 e listam acima a 1.0.5, mais recente. Esta análise se baseia no [site oficial](https://elephas.app) e na documentação, lidos em 2 de janeiro de 2027; o PromptQuorum não o instalou nem testou.",
    "metaDescription": "Elephas: app pago para Mac e Windows para perguntar aos seus documentos, com citações de página, modo opcional de IA local e preços explicados.",
    "twitterDescription": "Elephas: pergunte aos seus documentos no Mac ou Windows, com citações de página e modo opcional de IA local. Pago.",
    "audience": "Profissionais que querem respostas com fontes a partir dos próprios documentos em um app de desktop.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Elephas análise",
    "targetKeywords": [
      "Elephas análise",
      "app Elephas",
      "conversar com documentos Mac",
      "Elephas IA local",
      "IA de documentos com citações",
      "preços Elephas"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**O Elephas transforma suas pastas de documentos em respostas que citam a página, o slide ou a planilha de origem.** **Dá para ligar um modo de IA local; o modo padrão usa a nuvem do fabricante.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Elephas funciona offline?",
        "answer": "Há um modo de IA local escolhido nos ajustes. É preciso internet para entrar e confirmar o plano; segundo o fabricante, a verificação vale por até 60 minutos offline.",
        "bullets": [
          "Lê PDF, Word, PowerPoint, Excel, Markdown, páginas web e mais, com OCR.",
          "Mac: Apple Silicon e macOS 14; Windows: 10 22H2 ou 11, x64.",
          "Assinatura com teste de 7 dias sem cartão.",
          "App proprietário da Liberation Softwares LLP em Chennai, Índia."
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
        "label": "Antes de instalar o Elephas",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Elephas?",
        "anchor": "what-is-elephas"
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
            "text": "O Elephas é um app de desktop que pesquisa seus arquivos e responde citando as fontes."
          },
          {
            "type": "plain-terms",
            "text": "Adicione documentos, pergunte e confira o trecho citado."
          }
        ],
        "items": [
          "Manutenção: a 1.0.2 é de 26 de outubro de 2026 e a 1.0.5 aparece acima; não há aviso de projeto parado.",
          "Por padrão responde o gateway em nuvem do fabricante, que diz ocultar dados pessoais e não reter nada.",
          "O modo local usa modelos Qwen de cerca de 1,2 GB, 2,6 GB ou 5,3 GB.",
          "Também dá para usar sua própria chave da OpenAI, Anthropic, Gemini e outros."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na documentação e nas páginas legais do fabricante, lidos em 2 de janeiro de 2027. Nada foi instalado ou medido aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Elephas",
        "content": "**Escolha o modo de resposta com atenção e confira os trechos citados antes de confiar neles.**",
        "items": [
          "O padrão é a IA em nuvem do fabricante; escolha Local AI em Settings > AI para responder no seu computador.",
          "A caixa de relatórios anônimos de uso e erros vem marcada no primeiro uso; desative em Settings > Privacy.",
          "O fabricante descreve a proteção de dados pessoais como detecção, sem garantia, e funciona melhor em inglês."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "O que é o Elephas?",
        "content": [
          "**O Elephas indexa os arquivos adicionados e responde citando o trecho usado.** O antigo Elephas Classic para Mac e iOS é um produto separado.",
          "A empresa é a Liberation Softwares LLP, em Chennai, Índia; os termos seguem a lei indiana."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Baixe o instalador para Mac ou use a Microsoft Store e entre para o teste de 7 dias.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Mac (Apple Silicon)",
            "Detalhes": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "Item": "Windows",
            "Detalhes": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "Item": "Personal, 1 computador",
            "Detalhes": "US$ 19/mês ou US$ 180/ano"
          },
          {
            "Item": "Professional, 3 computadores",
            "Detalhes": "US$ 29/mês ou US$ 288/ano"
          },
          {
            "Item": "Team, por usuário",
            "Detalhes": "US$ 29/mês ou US$ 288/ano"
          },
          {
            "Item": "Site",
            "Detalhes": "[elephas.app](https://elephas.app)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "São os preços de tabela em dólares americanos do fabricante, lidos em 2 de janeiro de 2027. O download para Mac tem cerca de 130 MB, mais componentes."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm das páginas do fabricante; nenhum foi testado aqui.**",
        "items": [
          "**Citações:** trecho com página, slide ou planilha.",
          "**Formatos:** PDF, arquivos do Office, Markdown, texto, CSV, HTML, EPUB, imagens de texto e páginas web.",
          "**Opções de IA:** nuvem do fabricante, sua chave ou um modelo local.",
          "**Auto Sync e importação:** anunciados para a 1.0.5, com salvamento em Word.",
          "**Equipe e sincronização:** de ponta a ponta nos planos superiores, segundo o fabricante."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Para onde vai seu texto depende do modo.** No modo local, segundo o fabricante, o motor só aceita conexões locais.",
          "No modo padrão, a pergunta e os trechos vão para a nuvem; o fabricante afirma ocultar dados pessoais e não reter nada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Essa é a descrição do fabricante. O PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Chat com documentos gratuito e aberto, com muitos modelos"
          },
          {
            "Aplicativo": "[GPT4All](/pt/power-local-llm/gpt4all-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Chat local gratuito e aberto com documentos"
          },
          {
            "Aplicativo": "[Msty](/pt/power-local-llm/msty-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis + planos pagos / Proprietary",
            "Principal diferença": "App de desktop freemium para modelos locais e em nuvem"
          }
        ],
        "note": "Escolha o Elephas pelas citações de página num app pago, ou uma ferramenta gratuita se preço ou código aberto pesarem mais. Não foram testados entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual é o menor modelo local?",
            "a": "A documentação cita o Qwen 2B, de cerca de 1,2 GB, utilizável em qualquer computador; o 4B pede 8 GB de memória ou mais e o 9B 20 GB ou mais."
          },
          {
            "q": "Há versão gratuita?",
            "a": "Há 7 dias de teste sem cartão, depois assinatura."
          },
          {
            "q": "Roda em Mac com Intel?",
            "a": "Não, o fabricante só suporta Apple Silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Elephas combina com quem quer respostas com fontes e aceita pagar por um app pronto. Ligue o modo local se os documentos não podem sair do computador."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://elephas.app), consultado em 2 de janeiro de 2027.",
          "[Documentação (release notes)](https://elephas.app/docs/resources/release-notes), consultado em 2 de janeiro de 2027.",
          "[Documentação (local models)](https://elephas.app/docs/ai-options/choose-a-local-model), consultado em 2 de janeiro de 2027.",
          "[Site oficial (pricing)](https://elephas.app/pricing), consultado em 2 de janeiro de 2027.",
          "[Site oficial (about)](https://elephas.app/about), consultado em 2 de janeiro de 2027.",
          "[Site oficial (terms)](https://elephas.app/terms-of-use), consultado em 2 de janeiro de 2027.",
          "[Política de privacidade](https://elephas.app/privacy), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review): chat com documentos auto-hospedável.",
          "[Análise do GPT4All](/pt/power-local-llm/gpt4all-review): chat local gratuito com seus arquivos.",
          "[Análise do Msty](/pt/power-local-llm/msty-review): app para modelos locais e em nuvem.",
          "[Ferramentas locais de chat com documentos comparadas](/pt/power-local-llm/local-llm-knowledge-retrieval-compared): a tabela da categoria.",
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-ja.webp",
    "title": "Elephasレビュー：ページ番号付きで答える文書AI",
    "seoTitle": "Elephasレビュー：ページ引用付きの文書回答AI",
    "intro": "Elephasは、自分のファイルへの質問に答え、回答の根拠を示すMacとWindows向けの有料アプリです。[リリースノート](https://elephas.app/docs/resources/release-notes)は1.0.2を2026年10月26日付とし、その上に新しい1.0.5を掲載しています。本記事は[公式サイト](https://elephas.app)とドキュメントを2027年1月2日に確認してまとめたもので、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "Elephasは自分の文書に質問できるMac・Windows向け有料アプリ。ページ番号付きの引用、任意のローカルAIモード、必要なPC環境、料金プランをまとめて紹介します。",
    "twitterDescription": "Elephas：MacとWindowsで文書に質問。ページ引用付き、任意のローカルAIモードあり。有料。",
    "audience": "自分の文書から出典付きの回答をデスクトップアプリで得たい仕事ユーザー向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Elephas レビュー",
    "targetKeywords": [
      "Elephas レビュー",
      "Elephas アプリ",
      "Mac 文書 チャット",
      "Elephas ローカルAI",
      "引用付き 文書AI",
      "Elephas 料金"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**Elephasは、文書フォルダーへの質問に、ページ・スライド・シートの出典付きで答えます。** **ローカルAIモードに切り替えられますが、初期設定は開発元のクラウドです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Elephasはオフラインで使えますか？",
        "answer": "設定でローカルAIモードを選べます。ただしサインインと契約確認にはネット接続が必要で、開発元によると確認はオフラインで最大60分有効です。",
        "bullets": [
          "PDF、Word、PowerPoint、Excel、Markdown、Webページなどを読み込み、OCRにも対応。",
          "MacはApple SiliconとmacOS 14、Windowsは10 22H2か11（x64）が必要。",
          "カード不要の7日間試用がある定額制。",
          "インド・チェンナイのLiberation Softwares LLPによる商用ソフト。"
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
        "label": "Elephasを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Elephasとは",
        "anchor": "what-is-elephas"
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
        "label": "競合と代替候補",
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
            "text": "Elephasは、手元のファイルを検索し、出典を引用して答えるデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "文書を追加して質問し、引用された箇所を確認します。"
          }
        ],
        "items": [
          "保守状況：1.0.2は2026年10月26日付で、その上に1.0.5が掲載されているため、停滞の警告は不要です。",
          "初期設定では開発元のクラウドゲートウェイが回答し、個人情報は隠され保存されないと説明。",
          "ローカルモードは約1.2GB、2.6GB、5.3GBのQwenモデルを使用。",
          "OpenAI、Anthropic、Geminiなどの自分のAPIキーも利用可能。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元のサイト、ドキュメント、規約類を2027年1月2日に確認した内容です。インストールも計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Elephasを導入する前に",
        "content": "**回答モードは意識して選び、引用箇所を確認してから利用してください。**",
        "items": [
          "初期設定は開発元のクラウドAIです。手元で回答させるには、Settings > AIでLocal AIを選びます。",
          "匿名の利用状況・エラー報告は初回起動時にチェック済みで、Settings > Privacyで無効にできます。",
          "個人情報の保護は検出であって保証ではなく、英語で最も有効だと開発元は説明しています。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "Elephasとは",
        "content": [
          "**Elephasは追加したファイルを索引化し、使った箇所を引用して質問に答えます。** 以前のMac・iOS向けElephas Classicは別製品です。",
          "開発元はインド・チェンナイのLiberation Softwares LLPで、規約はインド法を準拠法としています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**Mac用インストーラーかMicrosoft Storeから導入し、サインインして7日間の試用を始めます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Mac（Apple Silicon）",
            "内容": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "項目": "Windows",
            "内容": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "項目": "Personal（1台）",
            "内容": "月19米ドルまたは年180米ドル"
          },
          {
            "項目": "Professional（3台）",
            "内容": "月29米ドルまたは年288米ドル"
          },
          {
            "項目": "Team（1席）",
            "内容": "月29米ドルまたは年288米ドル"
          },
          {
            "項目": "公式サイト",
            "内容": "[elephas.app](https://elephas.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "価格は開発元の米ドル定価（2027年1月2日確認）で。Mac版は約130MBで、追加部品も取得します。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下は開発元のページに基づく機能で、本記事では検証していません。**",
        "items": [
          "**引用：** ページ・スライド・シート番号と該当箇所。",
          "**形式：** PDF、Office、Markdown、テキスト、CSV、HTML、EPUB、文字画像、Webページ。",
          "**AIの選択：** 開発元クラウド、自分のキー、ローカルモデル。",
          "**Auto Syncと取り込み：** 1.0.5の項目。Word保存も追加。",
          "**チームと同期：** 上位プランでエンドツーエンド同期（開発元の説明）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**テキストの送り先はモードで変わります。** ローカルモードでは、ローカルエンジンはローカル接続のみ受け付けると開発元は述べています。",
          "初期モードでは質問と関連箇所がクラウドに送られ、個人情報は隠され保存されないと説明されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明です。PromptQuorumは通信を解析していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "無料のオープンソース文書チャット。モデルの選択肢が豊富"
          },
          {
            "アプリ": "[GPT4All](/ja/power-local-llm/gpt4all-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "無料でオープンソースのローカル文書チャット"
          },
          {
            "アプリ": "[Msty](/ja/power-local-llm/msty-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料＋有料プラン / Proprietary",
            "主な違い": "ローカルとクラウドのモデルを使う基本無料のデスクトップアプリ"
          }
        ],
        "note": "有料アプリでページ引用が欲しいならElephas、費用やオープンソース重視なら無料ツールを。相互の検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "最小のローカルモデルは？",
            "a": "ドキュメントは約1.2GBのQwen 2Bをどのパソコンでも使えるとし、4Bは8GB以上、9Bは20GB以上のメモリを挙げています。"
          },
          {
            "q": "無料版はありますか？",
            "a": "カード不要の7日間試用のあと、定額契約です。"
          },
          {
            "q": "Intel Macで動きますか？",
            "a": "いいえ。開発元はApple Siliconのみ対応です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Elephasは、自分のファイルから出典付きの回答が欲しく、完成されたアプリに費用を払える人に向いています。文書を手元に留めたい場合は、自分でローカルモードを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://elephas.app)（2027年1月2日確認）",
          "[ドキュメント (release notes)](https://elephas.app/docs/resources/release-notes)（2027年1月2日確認）",
          "[ドキュメント (local models)](https://elephas.app/docs/ai-options/choose-a-local-model)（2027年1月2日確認）",
          "[公式サイト (pricing)](https://elephas.app/pricing)（2027年1月2日確認）",
          "[公式サイト (about)](https://elephas.app/about)（2027年1月2日確認）",
          "[公式サイト (terms)](https://elephas.app/terms-of-use)（2027年1月2日確認）",
          "[プライバシーポリシー](https://elephas.app/privacy)（2027年1月2日確認）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review)：自前運用できる文書チャット。",
          "[GPT4Allレビュー](/ja/power-local-llm/gpt4all-review)：手元のファイルと話せる無料ツール。",
          "[Mstyレビュー](/ja/power-local-llm/msty-review)：ローカルとクラウド対応のアプリ。",
          "[ローカル文書チャットと検索ツールの比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared)：分野別の比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全掲載リスト。"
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-zh.webp",
    "title": "Elephas 评测：回答附页码的本地文档问答应用",
    "seoTitle": "Elephas 评测：回答附页码引用的本地文档问答应用",
    "intro": "Elephas 是一款 Mac 和 Windows 付费应用，回答关于你自己文件的问题，并标明每个回答的出处。其[版本说明](https://elephas.app/docs/resources/release-notes)将 1.0.2 标为 2026 年 10 月 26 日，并在其上列出更新的 1.0.5。本文依据[官方网站](https://elephas.app)及文档撰写，查阅日期为 2027 年 1 月 2 日；PromptQuorum 未安装也未测试。",
    "metaDescription": "Elephas 是 Mac 和 Windows 上的付费文档问答应用，回答附页码引用，可选本地 AI 模式和多种模型，本文整理系统要求、隐私说明与价格方案。",
    "twitterDescription": "Elephas：在 Mac 或 Windows 上向文档提问，附页码引用，可选本地 AI 模式。付费软件。",
    "audience": "想在桌面应用中从自有文档获得带出处回答的职场用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Elephas 评测",
    "targetKeywords": [
      "Elephas 评测",
      "Elephas 应用",
      "Mac 文档聊天",
      "Elephas 本地 AI",
      "带引用的文档 AI",
      "Elephas 价格"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**Elephas 把你的文档文件夹变成带页码、幻灯片或工作表出处的回答。** **可切换到本地 AI 模式；默认模式使用厂商云端。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Elephas 能离线使用吗？",
        "answer": "可在设置中选择本地 AI 模式。登录和确认订阅仍需联网；厂商称订阅校验离线最长保持 60 分钟。",
        "bullets": [
          "读取 PDF、Word、PowerPoint、Excel、Markdown、网页等，支持 OCR。",
          "Mac 需 Apple 芯片和 macOS 14；Windows 需 10 22H2 或 11（x64）。",
          "订阅制，提供 7 天免卡试用。",
          "印度金奈的 Liberation Softwares LLP 开发的专有软件。"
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
        "label": "安装 Elephas 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Elephas 是什么？",
        "anchor": "what-is-elephas"
      },
      {
        "label": "获取方式",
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
        "label": "同类产品与替代方案",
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
        "label": "延伸阅读",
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
            "text": "Elephas 是一款检索你的文件并引用出处作答的桌面应用。"
          },
          {
            "type": "plain-terms",
            "text": "添加文档、提问，再核对它引用的原文段落。"
          }
        ],
        "items": [
          "维护情况：1.0.2 发布于 2026 年 10 月 26 日，其上列有 1.0.5，无需提示项目停滞。",
          "默认由厂商云端网关作答，厂商称会隐藏个人信息且不保留数据。",
          "本地模式使用约 1.2 GB、2.6 GB 或 5.3 GB 的 Qwen 模型。",
          "也可使用自己的 OpenAI、Anthropic、Gemini 等密钥。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027 年 1 月 2 日查阅的厂商网站、文档和法律页面。本文未安装、未实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Elephas 之前",
        "content": "**有意识地选择回答模式，依赖结果前先核对引用段落。**",
        "items": [
          "默认是厂商云端 AI；在 Settings > AI 中选择 Local AI 才在本机作答。",
          "匿名使用与错误报告在首次启动时默认勾选，可在 Settings > Privacy 中关闭。",
          "厂商称个人信息保护属于识别而非保证，且英语效果最好。"
        ],
        "note": "阅读日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "Elephas 是什么？",
        "content": [
          "**Elephas 为添加的文件建立索引，回答时引用所用的段落。** 旧版 Mac 和 iOS 的 Elephas Classic 是另一产品。",
          "开发方是印度金奈的 Liberation Softwares LLP，条款适用印度法律。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**下载 Mac 安装包或通过 Microsoft Store 安装，登录后开始 7 天试用。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Mac（Apple 芯片）",
            "说明": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "项目": "Windows",
            "说明": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "项目": "Personal（1 台电脑）",
            "说明": "每月 19 美元或每年 180 美元"
          },
          {
            "项目": "Professional（3 台电脑）",
            "说明": "每月 29 美元或每年 288 美元"
          },
          {
            "项目": "Team（每席位）",
            "说明": "每月 29 美元或每年 288 美元"
          },
          {
            "项目": "官网",
            "说明": "[elephas.app](https://elephas.app)"
          },
          {
            "项目": "隐私政策",
            "说明": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "为厂商的美元标价，查阅于 2027 年 1 月 2 日。Mac 下载包约 130 MB，另需下载组件。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": "**以下功能来自厂商页面，本文未做测试。**",
        "items": [
          "**引用：** 附页码、幻灯片或工作表的原文段落。",
          "**格式：** PDF、Office 文件、Markdown、文本、CSV、HTML、EPUB、文字图片和网页。",
          "**AI 选项：** 厂商云端、自有密钥或本地模型。",
          "**Auto Sync 与导入：** 列于 1.0.5，并支持另存为 Word。",
          "**团队与同步：** 厂商称高级方案提供端到端同步。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**文本去向取决于模式。** 厂商称本地模式下，本地引擎只接受本机连接。",
          "默认模式下，问题与相关段落会发往云端；厂商称个人信息会被隐藏且不保留数据。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为厂商自己的说明。PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "免费开源的文档聊天工具，模型选择多"
          },
          {
            "应用": "[GPT4All](/zh/power-local-llm/gpt4all-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "免费开源的本地文档聊天"
          },
          {
            "应用": "[Msty](/zh/power-local-llm/msty-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费加付费方案 / Proprietary",
            "主要区别": "免费增值的桌面应用，支持本地与云端模型"
          }
        ],
        "note": "需要付费应用里的页码引用选 Elephas；看重费用或开源选免费工具。这些工具之间未做对比实测。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "最小的本地模型是哪个？",
            "a": "文档称约 1.2 GB 的 Qwen 2B 任何电脑都可用；4B 需 8 GB 以上内存，9B 需 20 GB 以上。"
          },
          {
            "q": "有免费版吗？",
            "a": "7 天免卡试用，之后为订阅。"
          },
          {
            "q": "能在 Intel Mac 上运行吗？",
            "a": "不能，厂商只支持 Apple 芯片。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Elephas 适合想从自有文件得到带出处回答、愿意为成品应用付费的用户。如果文档不能离开电脑，请自行选择本地模式。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官方网站](https://elephas.app)，2027年1月2日查阅。",
          "[文档 (release notes)](https://elephas.app/docs/resources/release-notes)，2027年1月2日查阅。",
          "[文档 (local models)](https://elephas.app/docs/ai-options/choose-a-local-model)，2027年1月2日查阅。",
          "[官方网站 (pricing)](https://elephas.app/pricing)，2027年1月2日查阅。",
          "[官方网站 (about)](https://elephas.app/about)，2027年1月2日查阅。",
          "[官方网站 (terms)](https://elephas.app/terms-of-use)，2027年1月2日查阅。",
          "[隐私政策](https://elephas.app/privacy)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review)：可自托管的文档聊天工具。",
          "[GPT4All 评测](/zh/power-local-llm/gpt4all-review)：免费的本地文件对话工具。",
          "[Msty 评测](/zh/power-local-llm/msty-review)：支持本地与云端模型的应用。",
          "[本地文档对话与检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared)：分类对比表。",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-ar.webp",
    "title": "مراجعة Elephas: إجابات من مستنداتك مع رقم الصفحة",
    "seoTitle": "مراجعة Elephas: إجابات من مستنداتك مع ذكر الصفحة",
    "intro": "Elephas تطبيق مدفوع لـ Mac وWindows يجيب عن أسئلة حول ملفاتك ويبيّن مصدر كل إجابة. تؤرّخ [ملاحظات الإصدار](https://elephas.app/docs/resources/release-notes) الإصدار 1.0.2 في 26 أكتوبر 2026 وتضع فوقه الإصدار الأحدث 1.0.5. تعتمد هذه المراجعة على [الموقع الرسمي](https://elephas.app) وتوثيقه كما قُرئا في 2 يناير 2027؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "مراجعة Elephas: تطبيق مدفوع لـ Mac وWindows لسؤال مستنداتك مع ذكر الصفحة ووضع ذكاء محلي اختياري، مع أسعار الخطط.",
    "twitterDescription": "Elephas: اسأل مستنداتك على Mac أو Windows مع ذكر الصفحة ووضع محلي اختياري. مدفوع.",
    "audience": "المهنيون الذين يريدون إجابات موثّقة من مستنداتهم في تطبيق سطح مكتب.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Elephas",
    "targetKeywords": [
      "مراجعة Elephas",
      "تطبيق Elephas",
      "محادثة المستندات على Mac",
      "Elephas ذكاء محلي",
      "ذكاء اصطناعي للمستندات",
      "أسعار Elephas"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**يحوّل Elephas مجلدات مستنداتك إلى إجابات تذكر الصفحة أو الشريحة أو الورقة.** **يمكنك التبديل إلى وضع ذكاء محلي، أما الوضع الافتراضي فيستخدم سحابة الشركة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Elephas دون إنترنت؟",
        "answer": "يوفّر وضع ذكاء محليًا تختاره من الإعدادات. ويلزم الإنترنت لتسجيل الدخول وتأكيد الاشتراك؛ وتقول الشركة إن التحقق يبقى صالحًا حتى 60 دقيقة دون اتصال.",
        "bullets": [
          "يقرأ PDF وWord وPowerPoint وExcel وMarkdown وصفحات الويب وغيرها، مع OCR.",
          "Mac يحتاج Apple Silicon وmacOS 14، وWindows يحتاج 10 22H2 أو 11 بمعمارية x64.",
          "اشتراك مع تجربة 7 أيام دون بطاقة.",
          "تطبيق مملوك من Liberation Softwares LLP في Chennai بالهند."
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
        "label": "قبل تثبيت Elephas",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Elephas؟",
        "anchor": "what-is-elephas"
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
        "label": "مسار البيانات والخصوصية",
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
            "text": "Elephas تطبيق سطح مكتب يبحث في ملفاتك ويجيب مع الاستشهاد بالمصدر."
          },
          {
            "type": "plain-terms",
            "text": "أضف مستنداتك واسأل، ثم تحقق من المقطع المستشهد به."
          }
        ],
        "items": [
          "الصيانة: الإصدار 1.0.2 مؤرَّخ في 26 أكتوبر 2026 ويعلوه 1.0.5، فلا حاجة إلى تحذير من مشروع متوقف.",
          "الإجابة الافتراضية عبر بوابة سحابية للشركة، وتقول إنها تُخفي البيانات الشخصية ولا تحتفظ بشيء.",
          "يستخدم الوضع المحلي نماذج Qwen بحجم نحو 1.2 GB أو 2.6 GB أو 5.3 GB.",
          "ويمكنك استخدام مفتاحك لدى OpenAI وAnthropic وGemini وغيرها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى موقع الشركة وتوثيقها وصفحاتها القانونية كما قُرئت في 2 يناير 2027. لم يُثبَّت أو يُقَس شيء هنا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Elephas",
        "content": "**اختر وضع الإجابة عن وعي، وتحقّق من المقاطع المستشهد بها قبل الاعتماد عليها.**",
        "items": [
          "الوضع الافتراضي ذكاء سحابي للشركة؛ اختر Local AI من Settings > AI لتُنتَج الإجابات على حاسوبك.",
          "خيار إرسال تقارير الاستخدام والأخطاء المجهولة مفعّل عند أول تشغيل، ويمكن إيقافه من Settings > Privacy.",
          "تصف الشركة حماية البيانات الشخصية بأنها رصد لا ضمان، وأنها تعمل على أفضل وجه بالإنجليزية."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "ما هو Elephas؟",
        "content": [
          "**يفهرس Elephas الملفات التي تضيفها ويجيب مستشهدًا بالمقطع المستخدم.** أما Elephas Classic الأقدم لـ Mac وiOS فمنتج منفصل.",
          "الشركة هي Liberation Softwares LLP في Chennai بالهند، وتخضع الشروط للقانون الهندي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**نزّل مثبّت Mac أو استخدم Microsoft Store ثم سجّل الدخول لتجربة 7 أيام.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Mac (Apple Silicon)",
            "التفاصيل": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "البند": "Windows",
            "التفاصيل": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "البند": "Personal: حاسوب واحد",
            "التفاصيل": "19 دولارًا شهريًا أو 180 سنويًا"
          },
          {
            "البند": "Professional: ثلاثة حواسيب",
            "التفاصيل": "29 دولارًا شهريًا أو 288 سنويًا"
          },
          {
            "البند": "Team: لكل مستخدم",
            "التفاصيل": "29 دولارًا شهريًا أو 288 سنويًا"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[elephas.app](https://elephas.app)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "هذه أسعار الشركة المعلنة بالدولار الأمريكي كما قُرئت في 2 يناير 2027. حجم تنزيل Mac نحو 130 MB إضافة إلى مكوّنات أخرى."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات مأخوذة من صفحات الشركة، ولم تُختبر هنا.**",
        "items": [
          "**الاستشهاد:** المقطع مع رقم الصفحة أو الشريحة أو الورقة.",
          "**الصيغ:** PDF وملفات Office وMarkdown ونصوص وCSV وHTML وEPUB وصور النصوص وصفحات الويب.",
          "**خيارات الذكاء:** سحابة الشركة أو مفتاحك أو نموذج محلي.",
          "**المزامنة التلقائية والاستيراد:** مذكوران في 1.0.5 مع الحفظ بصيغة Word.",
          "**الفرق والمزامنة:** مزامنة مشفّرة من طرف لطرف في الخطط الأعلى بحسب الشركة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**وجهة نصّك تعتمد على الوضع.** تقول الشركة إن المحرك المحلي في الوضع المحلي لا يقبل إلا اتصالات محلية.",
          "في الوضع الافتراضي يذهب السؤال والمقاطع إلى السحابة، وتقول الشركة إنها تُخفي البيانات الشخصية ولا تحتفظ بشيء."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف الشركة نفسها. لم يفحص PromptQuorum حركة الشبكة."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محادثة مستندات مجانية مفتوحة المصدر بخيارات نماذج كثيرة"
          },
          {
            "التطبيق": "[GPT4All](/ar/power-local-llm/gpt4all-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محادثة محلية مجانية مفتوحة المصدر مع المستندات"
          },
          {
            "التطبيق": "[Msty](/ar/power-local-llm/msty-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / Proprietary",
            "الفرق الأساسي": "تطبيق سطح مكتب مجاني جزئيًا لنماذج محلية وسحابية"
          }
        ],
        "note": "اختر Elephas لأجل استشهادات الصفحات في تطبيق مدفوع، أو أداة مجانية إن كان السعر أو المصدر المفتوح أهم. لم تُختبر هذه الأدوات بعضها مقابل بعض."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما أصغر نموذج محلي؟",
            "a": "يذكر التوثيق Qwen 2B بحجم نحو 1.2 GB ويعمل على أي حاسوب، ويحتاج 4B إلى 8 GB من الذاكرة فأكثر و9B إلى 20 GB فأكثر."
          },
          {
            "q": "هل توجد نسخة مجانية؟",
            "a": "تجربة 7 أيام دون بطاقة، ثم اشتراك."
          },
          {
            "q": "هل يعمل على أجهزة Mac بمعالج Intel؟",
            "a": "لا، تدعم الشركة Apple Silicon فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Elephas من يريد إجابات موثّقة من ملفاته ويقبل الدفع مقابل تطبيق جاهز. اختر الوضع المحلي بنفسك إن وجب أن تبقى المستندات على حاسوبك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://elephas.app)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (release notes)](https://elephas.app/docs/resources/release-notes)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (local models)](https://elephas.app/docs/ai-options/choose-a-local-model)، اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي (pricing)](https://elephas.app/pricing)، اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي (about)](https://elephas.app/about)، اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي (terms)](https://elephas.app/terms-of-use)، اطُّلع عليه في 2 يناير 2027.",
          "[سياسة الخصوصية](https://elephas.app/privacy)، اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review): محادثة مستندات يمكن استضافتها ذاتيًا.",
          "[مراجعة GPT4All](/ar/power-local-llm/gpt4all-review): محادثة محلية مجانية مع ملفاتك.",
          "[مراجعة Msty](/ar/power-local-llm/msty-review): تطبيق للنماذج المحلية والسحابية.",
          "[مقارنة أدوات الدردشة مع المستندات محليًا](/ar/power-local-llm/local-llm-knowledge-retrieval-compared): جدول مقارنة الفئة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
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
    "theme": "RAG & Document Chat",
    "originalSource": "https://elephas.app",
    "nugget": {
      "angle": "answers that cite the page, slide or sheet they come from",
      "fact": "According to the maker, Elephas answers questions about your files with the quoted passage and its page, slide or sheet, and offers a local AI mode you can select in settings.",
      "sourceUrl": "https://elephas.app",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/elephas-review-hero-ko.webp",
    "title": "Elephas 리뷰: 페이지 번호와 함께 답하는 문서 AI",
    "seoTitle": "Elephas 리뷰: 페이지 인용이 붙는 문서 답변",
    "intro": "Elephas는 내 파일에 대한 질문에 답하고 근거를 보여 주는 Mac·Windows용 유료 앱입니다. [릴리스 노트](https://elephas.app/docs/resources/release-notes)는 1.0.2를 2026년 10월 26일로 표기하고, 그 위에 더 새로운 1.0.5를 올려 두었습니다. 이 글은 [공식 웹사이트](https://elephas.app)와 문서를 2027년 1월 2일에 확인해 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Elephas 리뷰: 내 문서에 질문하는 Mac·Windows 유료 앱. 페이지 인용, 선택 가능한 로컬 AI 모드, 필요 사양, 개인정보 설명과 요금제를 정리했습니다.",
    "twitterDescription": "Elephas: Mac·Windows에서 문서에 질문, 페이지 인용과 선택형 로컬 AI 모드. 유료.",
    "audience": "데스크톱 앱에서 내 문서의 출처 있는 답변을 원하는 업무 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Elephas 리뷰",
    "targetKeywords": [
      "Elephas 리뷰",
      "Elephas 앱",
      "Mac 문서 채팅",
      "Elephas 로컬 AI",
      "인용 문서 AI",
      "Elephas 가격"
    ],
    "current_models_mentioned": [
      "Qwen 2B",
      "Qwen 4B",
      "Qwen 9B"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Apple Silicon",
      "Windows"
    ],
    "leadAnswerBlock": "**Elephas는 문서 폴더에 대한 질문에 페이지, 슬라이드, 시트 출처를 붙여 답합니다.** **로컬 AI 모드로 바꿀 수 있지만 기본값은 개발사 클라우드입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Elephas는 오프라인에서 작동합니까?",
        "answer": "설정에서 로컬 AI 모드를 선택할 수 있습니다. 로그인과 요금제 확인에는 인터넷이 필요하며, 개발사에 따르면 확인 결과는 오프라인에서 최대 60분 유지됩니다.",
        "bullets": [
          "PDF, Word, PowerPoint, Excel, Markdown, 웹 페이지 등을 읽고 OCR을 지원합니다.",
          "Mac은 Apple Silicon과 macOS 14, Windows는 10 22H2 또는 11(x64)이 필요합니다.",
          "카드 없이 7일 체험할 수 있는 구독제입니다.",
          "인도 첸나이의 Liberation Softwares LLP가 만든 상용 앱입니다."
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
        "label": "Elephas 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Elephas란?",
        "anchor": "what-is-elephas"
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
        "label": "경쟁 제품과 대안",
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
            "text": "Elephas는 내 파일을 검색해 출처를 인용하며 답하는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "문서를 추가하고 질문한 뒤 인용된 부분을 확인합니다."
          }
        ],
        "items": [
          "유지 관리: 1.0.2는 2026년 10월 26일 자이고 그 위에 1.0.5가 있어 방치 프로젝트 경고는 필요 없습니다.",
          "기본 답변은 개발사 클라우드 게이트웨이가 하며, 개인정보를 가리고 보관하지 않는다고 설명합니다.",
          "로컬 모드는 약 1.2 GB, 2.6 GB, 5.3 GB의 Qwen 모델을 씁니다.",
          "OpenAI, Anthropic, Gemini 등 자신의 키도 사용할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 개발사 웹사이트, 문서, 법적 고지를 바탕으로 합니다. 설치하거나 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Elephas 설치 전에 확인할 점",
        "content": "**답변 모드를 의식적으로 고르고, 믿기 전에 인용 부분을 확인하십시오.**",
        "items": [
          "기본값은 개발사의 클라우드 AI입니다. 내 컴퓨터에서 답하려면 Settings > AI에서 Local AI를 선택하십시오.",
          "익명 사용·오류 보고 항목은 첫 실행 때 선택되어 있으며 Settings > Privacy에서 끌 수 있습니다.",
          "개발사는 개인정보 보호를 보장이 아닌 탐지로 설명하며 영어에서 가장 잘 작동한다고 합니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-elephas",
        "title": "Elephas란?",
        "content": [
          "**Elephas는 추가한 파일을 색인하고, 사용한 부분을 인용해 답합니다.** 이전의 Mac·iOS용 Elephas Classic은 별도 제품입니다.",
          "개발사는 인도 첸나이의 Liberation Softwares LLP이며 약관은 인도법을 따릅니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**Mac 설치 파일이나 Microsoft Store로 설치한 뒤 로그인해 7일 체험을 시작합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Mac(Apple Silicon)",
            "내용": "[Elephas-mac.dmg](https://elephas.app/downloads/Elephas-mac.dmg)"
          },
          {
            "항목": "Windows",
            "내용": "[Microsoft Store](https://apps.microsoft.com/detail/9mv391fbl0ll)"
          },
          {
            "항목": "Personal(1대)",
            "내용": "월 19달러 또는 연 180달러"
          },
          {
            "항목": "Professional(3대)",
            "내용": "월 29달러 또는 연 288달러"
          },
          {
            "항목": "Team(좌석당)",
            "내용": "월 29달러 또는 연 288달러"
          },
          {
            "항목": "웹사이트",
            "내용": "[elephas.app](https://elephas.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[elephas.app/privacy](https://elephas.app/privacy)"
          }
        ],
        "note": "2027년 1월 2일에 확인한 개발사의 미국 달러 정가입니다. Mac 다운로드는 약 130 MB이고 추가 구성 요소를 받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**다음 기능은 개발사 페이지에 근거하며, 여기서 시험하지 않았습니다.**",
        "items": [
          "**인용:** 페이지, 슬라이드, 시트와 함께 원문 부분을 표시합니다.",
          "**형식:** PDF, Office 파일, Markdown, 텍스트, CSV, HTML, EPUB, 글자 이미지, 웹 페이지.",
          "**AI 선택:** 개발사 클라우드, 내 키, 로컬 모델.",
          "**Auto Sync와 가져오기:** 1.0.5 항목이며 Word 저장도 있습니다.",
          "**팀과 동기화:** 개발사에 따르면 상위 요금제에 종단간 동기화가 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**텍스트가 가는 곳은 모드에 따라 다릅니다.** 개발사는 로컬 모드의 로컬 엔진이 로컬 연결만 받는다고 합니다.",
          "기본 모드에서는 질문과 관련 부분이 클라우드로 가며, 개발사는 개인정보를 가리고 보관하지 않는다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "모델 선택이 많은 무료 오픈 소스 문서 채팅"
          },
          {
            "앱": "[GPT4All](/ko/power-local-llm/gpt4all-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "무료 오픈 소스 로컬 문서 채팅"
          },
          {
            "앱": "[Msty](/ko/power-local-llm/msty-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 + 유료 요금제 / Proprietary",
            "핵심 차이": "로컬·클라우드 모델을 쓰는 부분 유료 데스크톱 앱"
          }
        ],
        "note": "유료 앱에서 페이지 인용을 원하면 Elephas를, 비용이나 오픈 소스가 중요하면 무료 도구를 고르십시오. 도구끼리 시험 비교하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "가장 작은 로컬 모델은?",
            "a": "문서는 약 1.2 GB의 Qwen 2B가 어떤 컴퓨터에서도 쓸 수 있다고 하며, 4B는 메모리 8 GB 이상, 9B는 20 GB 이상을 듭니다."
          },
          {
            "q": "무료 버전이 있습니까?",
            "a": "카드 없이 7일 체험한 뒤 구독합니다."
          },
          {
            "q": "Intel Mac에서 실행됩니까?",
            "a": "아니요, 개발사는 Apple Silicon만 지원합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Elephas는 내 파일에서 출처 있는 답을 원하고 완성된 앱에 비용을 낼 사람에게 맞습니다. 문서가 컴퓨터를 벗어나면 안 된다면 로컬 모드를 직접 선택하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 웹사이트](https://elephas.app), 2027년 1월 2일 확인.",
          "[문서 (release notes)](https://elephas.app/docs/resources/release-notes), 2027년 1월 2일 확인.",
          "[문서 (local models)](https://elephas.app/docs/ai-options/choose-a-local-model), 2027년 1월 2일 확인.",
          "[공식 웹사이트 (pricing)](https://elephas.app/pricing), 2027년 1월 2일 확인.",
          "[공식 웹사이트 (about)](https://elephas.app/about), 2027년 1월 2일 확인.",
          "[공식 웹사이트 (terms)](https://elephas.app/terms-of-use), 2027년 1월 2일 확인.",
          "[개인정보 처리방침](https://elephas.app/privacy), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review): 직접 운영할 수 있는 문서 채팅.",
          "[GPT4All 리뷰](/ko/power-local-llm/gpt4all-review): 내 파일과 대화하는 무료 로컬 도구.",
          "[Msty 리뷰](/ko/power-local-llm/msty-review): 로컬·클라우드 모델용 데스크톱 앱.",
          "[로컬 문서 채팅·검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
