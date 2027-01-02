// CV Generator by destbreso Review: open-source CV builder (destbreso/cv-generator)
// Slug: destbreso-cv-generator-review. Companion to: reactive-resume-review, resume-matcher-review
// Sources (read 2027-01-02, no hands-on testing): README, PRIVACY.md, source code, hosted site.
// See docs/name-search-facts/destbreso-cv-generator.md.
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-en.webp",
    "title": "CV Generator by destbreso Review: One Career Record, a Tailored CV per Job",
    "seoTitle": "CV Generator Review: A Tailored CV From One Record",
    "intro": "CV Generator by destbreso is a free, MIT-licensed web app that keeps your career history in one record and writes a tailored CV from it for each job, with a local model through Ollama or a cloud provider. The repository's [last commit](https://github.com/destbreso/cv-generator/commits/main) is dated 3 November 2026 (documentation and video files), the app itself last changed on 10 October 2026, and [package.json](https://github.com/destbreso/cv-generator/blob/main/package.json) gives version 1.1.0 with no tagged releases. This review rests on the repository, its source code and the [hosted site](https://cv-generator.dev-destbreso.workers.dev), read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "CV Generator review: free MIT resume builder that tailors one career record to each job with Ollama or a cloud model. Data flow, setup and templates.",
    "twitterDescription": "CV Generator writes a tailored CV per job from one career record. Free, MIT, with Ollama when you run it yourself.",
    "audience": "Job seekers who want one master record and several tailored CVs, using the hosted site or a copy they run themselves.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CV Generator destbreso review",
    "targetKeywords": [
      "CV Generator review",
      "destbreso cv-generator",
      "cv generator ollama",
      "open source resume builder AI",
      "MIT resume builder",
      "tailor CV with local LLM"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CV Generator by destbreso keeps your career history in one record and has an AI model rewrite a copy of it for each job.** **On the hosted site your data goes through the app's API route to the provider you choose; Ollama works only when you run the app yourself.**",
    "quickAnswerTop": {
      "en": {
        "question": "How does CV Generator tailor a CV to a job?",
        "answer": "You fill in one complete record, paste the job description and generate. The model selects and rewords what fits the role, and your record changes only if you apply the result.",
        "bullets": [
          "18 templates with A4 or US Letter pages.",
          "Generation in 13 output languages.",
          "Import a LinkedIn profile PDF to fill the record.",
          "Free, MIT code; a cloud provider may bill its API use."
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
        "label": "Before You Use CV Generator",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is CV Generator?",
        "anchor": "what-is-cv-generator"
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
            "text": "CV Generator is an open-source CV builder that turns one stored career record into job-specific versions with an AI provider you choose."
          },
          {
            "type": "plain-terms",
            "text": "Write your history once, paste a job ad, check what the model wrote and save it as a PDF."
          }
        ],
        "items": [
          "Two ways to use it: the hosted site in a browser, or your own copy from the source code.",
          "Providers: Ollama, OpenAI, Anthropic, Groq, Google Gemini, Mistral, DeepSeek or a custom OpenAI-compatible API.",
          "A facts-only instruction is added to every generation prompt, also when you write your own prompt.",
          "No account; the record is saved in your browser."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, source code and hosted site, read on 2 January 2027. Nothing was installed or run, so writing quality is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Use CV Generator",
        "content": "**Choose first whether the hosted site is enough or whether you need your own copy for a local model.**",
        "items": [
          "Local AI: according to the [privacy policy](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), the hosted site cannot reach Ollama on your computer and offers cloud providers only.",
          "Check every line: the rule against invented facts is an instruction to the model, as the [generation route](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts) shows, not a check of its answer.",
          "Screen size: the editor asks for a window at least 1,024 pixels wide, so use a desktop or laptop.",
          "Exports: according to the source code, printed pages carry a small \"Built with CV Generator\" footer."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "What Is CV Generator?",
        "content": [
          "**CV Generator is a Next.js web app with an editor, a paginated preview and an AI step that works on a copy of your data.** It is not a job board and does not send applications.",
          "It is written by [David Estevez](https://github.com/destbreso), who says in the README that it was built with the help of AI tools."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**You can open CV Generator in a browser; running your own copy takes a terminal.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Hosted site",
            "Details": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev), cloud providers only"
          },
          {
            "Item": "Your own copy",
            "Details": "Node.js 20+, clone the repository, `pnpm install`, `pnpm dev`"
          },
          {
            "Item": "Source code",
            "Details": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator), MIT"
          },
          {
            "Item": "Privacy policy",
            "Details": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "A copy of your own opens at http://localhost:3000; Ollama uses http://localhost:11434 by default."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the README and source code; none has been tested here.**",
        "items": [
          "**Editor:** sections from experience and education to publications and volunteer work, with JSON import and export.",
          "**History:** every generated version is kept and can be loaded back into the editor.",
          "**Design:** 14 color palettes plus a custom picker and four layouts.",
          "**Export:** PDF through the browser's print dialog, HTML, Markdown and JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**When you generate, your browser sends the CV data, job text, system prompt and provider settings, including any API key, to the app's own API route, which forwards them to your chosen provider.** A LinkedIn PDF you import takes the same path, and the [privacy policy](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md) says no copy is kept on the server.",
          "With your own copy and [Ollama](/power-local-llm/ollama-local-ai-review), that route runs on your computer, and the policy says your CV data never leaves it. The policy also says API keys are stored in the browser's localStorage, while the [source code](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx) we read keeps them in memory only and removes them before saving settings.",
          "The hosted site counts visits and actions with cookieless Google Analytics, and according to the policy nothing from your CV is sent. A copy you run yourself loads the same [analytics ID](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts) unless you set NEXT_PUBLIC_GA_ID to an empty value."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This rests on the policy and on reading the code. PromptQuorum has not inspected network traffic or audited the app."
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
            "Key difference": "Also has cover letters and mobile apps"
          },
          {
            "App": "[Resume Matcher](/power-local-llm/resume-matcher-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "Maker says code checks catch invented facts"
          }
        ],
        "note": "Choose by where you want your data and how much setup you accept. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use it without AI?",
            "a": "Yes. According to the README, the editor, templates and export work without any provider."
          },
          {
            "q": "Does it write cover letters?",
            "a": "No cover-letter function is listed in the README; the tool is built around the CV."
          },
          {
            "q": "Which Ollama model should I start with?",
            "a": "The README's setup example pulls llama3.2. It states no minimum, and the model name can be changed in the settings."
          },
          {
            "q": "Can I back up my data?",
            "a": "Yes. The built-in storage manager exports everything saved in the browser as a JSON file and imports it again."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CV Generator suits people who apply for different kinds of jobs and want every version to come from one record. Use the hosted site for a quick start with a cloud key, or run your own copy with Ollama when the CV should stay on your machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/destbreso/cv-generator), read 2 January 2027.",
          "[Privacy policy](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), read 2 January 2027.",
          "[Generation route source code](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), read 2 January 2027.",
          "[Hosted site](https://cv-generator.dev-destbreso.workers.dev), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Reactive Resume Review](/power-local-llm/reactive-resume-review): open-source resume builder.",
          "[Resume Matcher Review](/power-local-llm/resume-matcher-review): tailoring with fact checks.",
          "[Local Writing and Document Apps Compared](/power-local-llm/local-ai-writing-document-apps-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "CV Generator by destbreso Review: One Career Record, a Tailored CV per Job",
      "description": "CV Generator review: free MIT resume builder that tailors one career record to each job with Ollama or a cloud model. Data flow, setup and templates.",
      "url": "https://www.promptquorum.com/power-local-llm/destbreso-cv-generator-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Job seekers who want one master record and several tailored CVs, using the hosted site or a copy they run themselves."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "CV Generator"
        },
        {
          "@type": "Thing",
          "name": "Resume tailoring"
        },
        {
          "@type": "Thing",
          "name": "Career record"
        },
        {
          "@type": "Thing",
          "name": "CV templates"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/destbreso-cv-generator-review"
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
          "name": "CV Generator Review",
          "item": "https://www.promptquorum.com/power-local-llm/destbreso-cv-generator-review"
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-de.webp",
    "title": "CV Generator von destbreso im Test: Ein Werdegang, ein passender Lebenslauf pro Stelle",
    "seoTitle": "CV Generator Test: Lebensläufe aus einem Datensatz",
    "intro": "CV Generator von destbreso ist eine kostenlose Web-App unter MIT-Lizenz, die Ihren Werdegang in einem Datensatz hält und daraus für jede Stelle einen angepassten Lebenslauf schreibt, mit einem lokalen Modell über Ollama oder mit einem Cloud-Anbieter. Der [letzte Commit](https://github.com/destbreso/cv-generator/commits/main) im Repository ist vom 3. November 2026 (Dokumentation und Videodateien), die App selbst wurde zuletzt am 10. Oktober 2026 geändert, und die [package.json](https://github.com/destbreso/cv-generator/blob/main/package.json) nennt Version 1.1.0 ohne getaggte Releases. Grundlage sind Repository, Quellcode und die [gehostete Website](https://cv-generator.dev-destbreso.workers.dev), gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "CV Generator im Test: kostenloses MIT-Tool, das aus einem Werdegang passende Lebensläufe mit Ollama oder Cloud-Modell erstellt. Datenfluss und Setup.",
    "twitterDescription": "CV Generator schreibt aus einem Werdegang einen passenden Lebenslauf je Stelle. Kostenlos, MIT, mit Ollama in der eigenen Kopie.",
    "audience": "Bewerberinnen und Bewerber, die einen Stammdatensatz und mehrere angepasste Lebensläufe möchten, online oder mit eigener Kopie.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CV Generator destbreso Test",
    "targetKeywords": [
      "CV Generator Test",
      "destbreso cv-generator",
      "lebenslauf generator ollama",
      "lebenslauf mit ki open source",
      "lebenslauf tool MIT",
      "lebenslauf mit lokaler ki anpassen"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CV Generator von destbreso hält Ihren Werdegang in einem Datensatz und lässt ein KI-Modell für jede Stelle eine Kopie davon umschreiben.** **Auf der gehosteten Website laufen Ihre Daten über die API-Route der App zum gewählten Anbieter; Ollama funktioniert nur, wenn Sie die App selbst betreiben.**",
    "quickAnswerTop": {
      "de": {
        "question": "Wie passt CV Generator einen Lebenslauf an eine Stelle an?",
        "answer": "Sie pflegen einen vollständigen Datensatz, fügen die Stellenbeschreibung ein und starten die Erzeugung. Das Modell wählt Passendes aus und formuliert es um, Ihr Datensatz ändert sich erst, wenn Sie das Ergebnis übernehmen.",
        "bullets": [
          "18 Vorlagen mit Seiten in A4 oder US Letter.",
          "Ausgabe in 13 Sprachen.",
          "Import eines LinkedIn-Profil-PDFs zum Befüllen.",
          "Kostenlos, MIT-Code; ein Cloud-Anbieter kann die API-Nutzung berechnen."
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
        "label": "Vor der Nutzung von CV Generator",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist CV Generator?",
        "anchor": "what-is-cv-generator"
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
            "text": "CV Generator ist ein quelloffener Lebenslauf-Baukasten, der aus einem gespeicherten Werdegang mit einem KI-Anbieter Ihrer Wahl stellenbezogene Fassungen erstellt."
          },
          {
            "type": "plain-terms",
            "text": "Sie erfassen den Werdegang einmal, fügen eine Anzeige ein, prüfen den Text des Modells und speichern ihn als PDF."
          }
        ],
        "items": [
          "Zwei Wege: die gehostete Website im Browser oder eine eigene Kopie aus dem Quellcode.",
          "Anbieter: Ollama, OpenAI, Anthropic, Groq, Google Gemini, Mistral, DeepSeek oder eine eigene OpenAI-kompatible API.",
          "Jedem Erzeugungs-Prompt wird eine Nur-Fakten-Anweisung angehängt, auch bei eigenem Prompt.",
          "Kein Konto; der Datensatz liegt in Ihrem Browser."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Quellcode und gehostete Website, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt, die Textqualität ist nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Nutzung von CV Generator",
        "content": "**Klären Sie zuerst, ob die gehostete Website reicht oder ob Sie für ein lokales Modell eine eigene Kopie brauchen.**",
        "items": [
          "Lokale KI: Laut [Datenschutzerklärung](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md) erreicht die gehostete Website kein Ollama auf Ihrem Rechner und bietet nur Cloud-Anbieter an.",
          "Jede Zeile prüfen: Die Regel gegen erfundene Fakten ist eine Anweisung an das Modell, wie die [Erzeugungs-Route](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts) zeigt, keine Prüfung seiner Antwort.",
          "Bildschirm: Der Editor verlangt ein Fenster ab 1.024 Pixel Breite, also Desktop oder Laptop.",
          "Export: Laut Quellcode tragen gedruckte Seiten eine kleine Fußzeile \"Built with CV Generator\"."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "Was ist CV Generator?",
        "content": [
          "**CV Generator ist eine Next.js-Web-App mit Editor, Seitenvorschau und einem KI-Schritt, der auf einer Kopie Ihrer Daten arbeitet.** Sie ist keine Jobbörse und verschickt keine Bewerbungen.",
          "Entwickelt wird sie von [David Estevez](https://github.com/destbreso), der in der README angibt, sie mit Hilfe von KI-Werkzeugen gebaut zu haben."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**CV Generator lässt sich im Browser öffnen; eine eigene Kopie braucht ein Terminal.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Gehostete Website",
            "Angaben": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev), nur Cloud-Anbieter"
          },
          {
            "Punkt": "Eigene Kopie",
            "Angaben": "Node.js 20+, Repository klonen, `pnpm install`, `pnpm dev`"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator), MIT"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Eine eigene Kopie öffnet unter http://localhost:3000; Ollama nutzt standardmäßig http://localhost:11434."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus README und Quellcode; keine wurde hier getestet.**",
        "items": [
          "**Editor:** Abschnitte von Berufserfahrung und Ausbildung bis Publikationen und Ehrenamt, mit JSON-Import und -Export.",
          "**Verlauf:** Jede erzeugte Fassung bleibt erhalten und lässt sich zurück in den Editor laden.",
          "**Gestaltung:** 14 Farbpaletten plus eigene Farbwahl und vier Layouts.",
          "**Export:** PDF über den Druckdialog des Browsers, HTML, Markdown und JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Beim Erzeugen sendet Ihr Browser Lebenslaufdaten, Stellentext, System-Prompt und Anbietereinstellungen samt API-Schlüssel an die eigene API-Route der App, die alles an den gewählten Anbieter weiterleitet.** Ein importiertes LinkedIn-PDF nimmt denselben Weg, und laut [Datenschutzerklärung](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md) bleibt keine Kopie auf dem Server.",
          "Mit eigener Kopie und [Ollama](/de/power-local-llm/ollama-local-ai-review) läuft diese Route auf Ihrem Rechner, und laut Erklärung verlassen Ihre Lebenslaufdaten ihn nie. Die Erklärung sagt auch, API-Schlüssel lägen im localStorage des Browsers, während der von uns gelesene [Quellcode](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx) sie nur im Arbeitsspeicher hält und vor dem Speichern der Einstellungen entfernt.",
          "Die gehostete Website zählt Besuche und Aktionen mit cookielosem Google Analytics; laut Erklärung wird dabei nichts aus Ihrem Lebenslauf gesendet. Eine eigene Kopie lädt dieselbe [Analytics-ID](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts), solange NEXT_PUBLIC_GA_ID nicht auf einen leeren Wert gesetzt ist."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die Erklärung und das Lesen des Codes. PromptQuorum hat weder Netzwerkverkehr untersucht noch die App auditiert."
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
            "App": "[Reactive Resume](/de/power-local-llm/reactive-resume-review)",
            "Plattformen": "Web, Selbsthosting, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Auch Anschreiben und Mobil-Apps"
          },
          {
            "App": "[Resume Matcher](/de/power-local-llm/resume-matcher-review)",
            "Plattformen": "Selbsthosting",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Wichtigster Unterschied": "Laut Anbieter prüft Code auf Erfundenes"
          }
        ],
        "note": "Entscheiden Sie danach, wo Ihre Daten liegen sollen und wie viel Einrichtung Sie akzeptieren. Die Tools wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Geht es auch ohne KI?",
            "a": "Ja. Laut README funktionieren Editor, Vorlagen und Export ohne jeden Anbieter."
          },
          {
            "q": "Schreibt es Anschreiben?",
            "a": "Die README nennt keine Anschreiben-Funktion; das Werkzeug dreht sich um den Lebenslauf."
          },
          {
            "q": "Mit welchem Ollama-Modell fange ich an?",
            "a": "Das Einrichtungsbeispiel der README lädt llama3.2. Ein Minimum wird nicht genannt, der Modellname lässt sich in den Einstellungen ändern."
          },
          {
            "q": "Kann ich meine Daten sichern?",
            "a": "Ja. Die eingebaute Speicherverwaltung exportiert alles im Browser Gespeicherte als JSON-Datei und importiert es wieder."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "CV Generator passt zu Menschen, die sich auf unterschiedliche Stellen bewerben und jede Fassung aus einem Datensatz ableiten wollen. Für den schnellen Start mit Cloud-Schlüssel reicht die gehostete Website; soll der Lebenslauf auf Ihrem Rechner bleiben, betreiben Sie eine eigene Kopie mit Ollama."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/destbreso/cv-generator), gelesen am 2. Januar 2027.",
          "[Datenschutzerklärung](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), gelesen am 2. Januar 2027.",
          "[Quellcode der Erzeugungs-Route](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), gelesen am 2. Januar 2027.",
          "[Gehostete Website](https://cv-generator.dev-destbreso.workers.dev), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Reactive Resume im Test](/de/power-local-llm/reactive-resume-review): quelloffener Lebenslauf-Baukasten.",
          "[Resume Matcher im Test](/de/power-local-llm/resume-matcher-review): Anpassen mit Faktenprüfung.",
          "[Lokale Schreib- und Dokumenten-Apps im Vergleich](/de/power-local-llm/local-ai-writing-document-apps-compared): die Kategorietabelle.",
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-fr.webp",
    "title": "CV Generator de destbreso : un seul parcours, un CV adapté à chaque poste",
    "seoTitle": "Test CV Generator : un CV adapté à partir d'un seul profil",
    "intro": "CV Generator de destbreso est une application web gratuite sous licence MIT qui conserve votre parcours dans une fiche unique et en tire un CV adapté à chaque poste, avec un modèle local via Ollama ou un fournisseur cloud. Le [dernier commit](https://github.com/destbreso/cv-generator/commits/main) du dépôt date du 3 novembre 2026 (documentation et fichiers vidéo), l'application elle-même a changé pour la dernière fois le 10 octobre 2026, et le [package.json](https://github.com/destbreso/cv-generator/blob/main/package.json) indique la version 1.1.0, sans release étiquetée. Ce test s'appuie sur le dépôt, son code source et le [site hébergé](https://cv-generator.dev-destbreso.workers.dev), lus le 2 janvier 2027 ; PromptQuorum n'a ni installé ni essayé l'application.",
    "metaDescription": "Test de CV Generator : outil MIT gratuit qui adapte un seul parcours à chaque poste avec Ollama ou un modèle cloud. Flux des données et installation.",
    "twitterDescription": "CV Generator tire un CV adapté à chaque poste d'un parcours unique. Gratuit, MIT, avec Ollama dans votre propre copie.",
    "audience": "Les candidats qui veulent une fiche de référence et plusieurs CV adaptés, sur le site hébergé ou avec leur propre copie.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test CV Generator destbreso",
    "targetKeywords": [
      "test CV Generator",
      "destbreso cv-generator",
      "générateur de CV Ollama",
      "créateur de CV open source IA",
      "CV sous licence MIT",
      "adapter son CV avec une IA locale"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CV Generator de destbreso garde votre parcours dans une fiche unique et fait réécrire une copie par un modèle d'IA pour chaque poste.** **Sur le site hébergé, vos données passent par la route API de l'application vers le fournisseur choisi ; Ollama ne fonctionne que si vous exécutez l'application vous-même.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Comment CV Generator adapte-t-il un CV à un poste ?",
        "answer": "Vous remplissez une fiche complète, collez l'offre et lancez la génération. Le modèle sélectionne et reformule ce qui correspond au poste, et votre fiche ne change que si vous appliquez le résultat.",
        "bullets": [
          "18 modèles de page, en A4 ou US Letter.",
          "Génération dans 13 langues.",
          "Import du PDF d'un profil LinkedIn pour remplir la fiche.",
          "Gratuit, code MIT ; un fournisseur cloud peut facturer son API."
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
        "label": "Avant d'utiliser CV Generator",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que CV Generator ?",
        "anchor": "what-is-cv-generator"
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
        "label": "Flux des données et confidentialité",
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
            "text": "CV Generator est un créateur de CV open source qui décline un parcours enregistré en versions ciblées avec le fournisseur d'IA de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous saisissez votre parcours une fois, collez une offre, relisez le texte du modèle et l'enregistrez en PDF."
          }
        ],
        "items": [
          "Deux usages : le site hébergé dans le navigateur, ou votre propre copie à partir du code source.",
          "Fournisseurs : Ollama, OpenAI, Anthropic, Groq, Google Gemini, Mistral, DeepSeek ou une API compatible OpenAI.",
          "Une consigne « faits uniquement » est ajoutée à chaque prompt de génération, même avec votre propre prompt.",
          "Aucun compte ; la fiche est enregistrée dans votre navigateur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D'après le dépôt, le code source et le site hébergé, lus le 2 janvier 2027. Rien n'a été installé ni exécuté : la qualité rédactionnelle n'est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'utiliser CV Generator",
        "content": "**Décidez d'abord si le site hébergé suffit ou s'il vous faut votre propre copie pour un modèle local.**",
        "items": [
          "IA locale : selon la [politique de confidentialité](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), le site hébergé ne peut pas joindre Ollama sur votre ordinateur et ne propose que des fournisseurs cloud.",
          "Relisez chaque ligne : la règle contre les faits inventés est une consigne donnée au modèle, comme le montre la [route de génération](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), et non un contrôle de sa réponse.",
          "Écran : l'éditeur exige une fenêtre d'au moins 1 024 pixels de large, donc un ordinateur.",
          "Export : d'après le code source, les pages imprimées portent un petit pied de page « Built with CV Generator »."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "Qu'est-ce que CV Generator ?",
        "content": [
          "**CV Generator est une application web Next.js avec un éditeur, un aperçu paginé et une étape d'IA qui travaille sur une copie de vos données.** Ce n'est pas un site d'emploi et elle n'envoie aucune candidature.",
          "Elle est développée par [David Estevez](https://github.com/destbreso), qui indique dans le README l'avoir construite avec l'aide d'outils d'IA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l'application",
        "content": "**CV Generator s'ouvre dans un navigateur ; votre propre copie demande un terminal.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Site hébergé",
            "Détails": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev), fournisseurs cloud uniquement"
          },
          {
            "Élément": "Votre copie",
            "Détails": "Node.js 20+, cloner le dépôt, `pnpm install`, `pnpm dev`"
          },
          {
            "Élément": "Code source",
            "Détails": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator), MIT"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Votre copie s'ouvre sur http://localhost:3000 ; Ollama utilise par défaut http://localhost:11434."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions proviennent du README et du code source ; aucune n'a été testée ici.**",
        "items": [
          "**Éditeur :** rubriques de l'expérience et la formation jusqu'aux publications et au bénévolat, avec import et export JSON.",
          "**Historique :** chaque version générée est conservée et peut être rechargée dans l'éditeur.",
          "**Mise en page :** 14 palettes de couleurs, un sélecteur personnalisé et quatre dispositions.",
          "**Export :** PDF via la boîte d'impression du navigateur, HTML, Markdown et JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux des données et confidentialité",
        "content": [
          "**À la génération, votre navigateur envoie les données du CV, le texte de l'offre, le prompt système et les réglages du fournisseur, clé API comprise, à la route API de l'application, qui les transmet au fournisseur choisi.** Un PDF LinkedIn importé suit le même chemin, et la [politique de confidentialité](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md) indique qu'aucune copie n'est gardée sur le serveur.",
          "Avec votre propre copie et [Ollama](/fr/power-local-llm/ollama-local-ai-review), cette route tourne sur votre ordinateur et, selon la politique, les données de votre CV ne le quittent jamais. La politique dit aussi que les clés API sont stockées dans le localStorage du navigateur, alors que le [code source](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx) que nous avons lu les garde seulement en mémoire et les retire avant d'enregistrer les réglages.",
          "Le site hébergé compte les visites et les actions avec Google Analytics sans cookies ; selon la politique, rien de votre CV n'est envoyé. Votre propre copie charge le même [identifiant Analytics](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts), sauf si vous donnez à NEXT_PUBLIC_GA_ID une valeur vide."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cela repose sur la politique et la lecture du code. PromptQuorum n'a ni inspecté le trafic réseau ni audité l'application."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Reactive Resume](/fr/power-local-llm/reactive-resume-review)",
            "Plateformes": "Web, auto-hébergé, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Différence clé": "Aussi lettres de motivation et applis mobiles"
          },
          {
            "Application": "[Resume Matcher](/fr/power-local-llm/resume-matcher-review)",
            "Plateformes": "Auto-hébergé",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence clé": "Selon l'éditeur, le code traque les inventions"
          }
        ],
        "note": "Choisissez selon l'endroit où doivent rester vos données et l'installation que vous acceptez. Ces outils n'ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on l'utiliser sans IA ?",
            "a": "Oui. Selon le README, l'éditeur, les modèles et l'export fonctionnent sans aucun fournisseur."
          },
          {
            "q": "Rédige-t-il des lettres de motivation ?",
            "a": "Le README ne mentionne aucune fonction de lettre de motivation ; l'outil est centré sur le CV."
          },
          {
            "q": "Avec quel modèle Ollama commencer ?",
            "a": "L'exemple d'installation du README télécharge llama3.2. Aucun minimum n'est indiqué et le nom du modèle se change dans les réglages."
          },
          {
            "q": "Puis-je sauvegarder mes données ?",
            "a": "Oui. Le gestionnaire de stockage intégré exporte tout ce qui est enregistré dans le navigateur en fichier JSON et le réimporte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CV Generator convient à ceux qui postulent à des emplois différents et veulent tirer chaque version d'une seule fiche. Le site hébergé permet de démarrer vite avec une clé cloud ; votre propre copie avec Ollama est le choix pour garder le CV sur votre machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/destbreso/cv-generator), lu le 2 janvier 2027.",
          "[Politique de confidentialité](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), lu le 2 janvier 2027.",
          "[Code source de la route de génération](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), lu le 2 janvier 2027.",
          "[Site hébergé](https://cv-generator.dev-destbreso.workers.dev), lu le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Reactive Resume](/fr/power-local-llm/reactive-resume-review): créateur de CV open source.",
          "[Test de Resume Matcher](/fr/power-local-llm/resume-matcher-review): adaptation avec contrôle des faits.",
          "[Applications locales d'écriture et de documents comparées](/fr/power-local-llm/local-ai-writing-document-apps-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d'IA locale](/fr/directory): le catalogue complet."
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-es.webp",
    "title": "CV Generator de destbreso: una sola trayectoria, un currículum para cada puesto",
    "seoTitle": "CV Generator: un currículum a medida desde un solo perfil",
    "intro": "CV Generator de destbreso es una aplicación web gratuita con licencia MIT que guarda tu trayectoria en un único registro y redacta desde él un currículum adaptado a cada puesto, con un modelo local mediante Ollama o un proveedor en la nube. El [último commit](https://github.com/destbreso/cv-generator/commits/main) del repositorio es del 3 de noviembre de 2026 (documentación y archivos de vídeo), la aplicación en sí cambió por última vez el 10 de octubre de 2026 y el [package.json](https://github.com/destbreso/cv-generator/blob/main/package.json) indica la versión 1.1.0, sin releases etiquetadas. Esta reseña se basa en el repositorio, su código fuente y el [sitio alojado](https://cv-generator.dev-destbreso.workers.dev), leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la aplicación.",
    "metaDescription": "CV Generator: herramienta MIT gratuita que adapta una sola trayectoria a cada puesto con Ollama o un modelo en la nube. Flujo de datos e instalación.",
    "twitterDescription": "CV Generator crea un currículum a medida para cada puesto desde un solo registro. Gratis, MIT, con Ollama en tu propia copia.",
    "audience": "Personas que buscan empleo y quieren un registro maestro y varios currículums adaptados, en el sitio alojado o en su propia copia.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CV Generator destbreso reseña",
    "targetKeywords": [
      "CV Generator reseña",
      "destbreso cv-generator",
      "generador de currículum Ollama",
      "creador de currículum open source con IA",
      "currículum licencia MIT",
      "adaptar currículum con IA local"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CV Generator de destbreso guarda tu trayectoria en un único registro y hace que un modelo de IA reescriba una copia para cada puesto.** **En el sitio alojado, tus datos pasan por la ruta API de la aplicación hasta el proveedor que elijas; Ollama solo funciona si ejecutas la aplicación tú mismo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cómo adapta CV Generator un currículum a un puesto?",
        "answer": "Rellenas un registro completo, pegas la descripción del puesto y generas. El modelo elige y reformula lo que encaja, y tu registro solo cambia si aplicas el resultado.",
        "bullets": [
          "18 plantillas con páginas A4 o US Letter.",
          "Generación en 13 idiomas.",
          "Importa el PDF de un perfil de LinkedIn para rellenar el registro.",
          "Gratis, código MIT; un proveedor en la nube puede cobrar su API."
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
        "label": "Antes de usar CV Generator",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es CV Generator?",
        "anchor": "what-is-cv-generator"
      },
      {
        "label": "Cómo conseguirlo",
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
        "label": "Lectura relacionada",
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
            "text": "CV Generator es un creador de currículums de código abierto que convierte un registro guardado en versiones para cada puesto con el proveedor de IA que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Escribes tu trayectoria una vez, pegas una oferta, revisas lo que redactó el modelo y lo guardas en PDF."
          }
        ],
        "items": [
          "Dos formas de uso: el sitio alojado en el navegador o tu propia copia a partir del código fuente.",
          "Proveedores: Ollama, OpenAI, Anthropic, Groq, Google Gemini, Mistral, DeepSeek o una API compatible con OpenAI.",
          "A cada prompt de generación se añade la orden de usar solo hechos, también si escribes tu propio prompt.",
          "Sin cuenta; el registro se guarda en tu navegador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, el código fuente y el sitio alojado, leídos el 2 de enero de 2027. No se instaló ni ejecutó nada, así que no se valora la calidad de redacción."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de usar CV Generator",
        "content": "**Decide primero si te basta el sitio alojado o si necesitas tu propia copia para usar un modelo local.**",
        "items": [
          "IA local: según la [política de privacidad](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), el sitio alojado no puede llegar a Ollama en tu ordenador y solo ofrece proveedores en la nube.",
          "Revisa cada línea: la regla contra hechos inventados es una instrucción al modelo, como muestra la [ruta de generación](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), no una comprobación de su respuesta.",
          "Pantalla: el editor pide una ventana de al menos 1.024 píxeles de ancho, es decir, un ordenador.",
          "Exportación: según el código fuente, las páginas impresas llevan un pequeño pie «Built with CV Generator»."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "¿Qué es CV Generator?",
        "content": [
          "**CV Generator es una aplicación web Next.js con editor, vista previa paginada y un paso de IA que trabaja sobre una copia de tus datos.** No es un portal de empleo ni envía candidaturas.",
          "La desarrolla [David Estevez](https://github.com/destbreso), quien dice en el README que la construyó con ayuda de herramientas de IA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**CV Generator se abre en el navegador; para tu propia copia necesitas una terminal.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Sitio alojado",
            "Detalles": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev), solo proveedores en la nube"
          },
          {
            "Elemento": "Tu propia copia",
            "Detalles": "Node.js 20+, clonar el repositorio, `pnpm install`, `pnpm dev`"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator), MIT"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Tu copia se abre en http://localhost:3000; Ollama usa por defecto http://localhost:11434."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones salen del README y del código fuente; ninguna se ha probado aquí.**",
        "items": [
          "**Editor:** secciones desde experiencia y formación hasta publicaciones y voluntariado, con importación y exportación JSON.",
          "**Historial:** cada versión generada se conserva y puede volver a cargarse en el editor.",
          "**Diseño:** 14 paletas de color, selector propio y cuatro disposiciones.",
          "**Exportación:** PDF mediante el diálogo de impresión del navegador, HTML, Markdown y JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Al generar, tu navegador envía los datos del currículum, el texto de la oferta, el prompt del sistema y los ajustes del proveedor, incluida la clave API, a la ruta API de la propia aplicación, que los reenvía al proveedor elegido.** Un PDF de LinkedIn importado sigue el mismo camino, y la [política de privacidad](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md) dice que no se guarda copia en el servidor.",
          "Con tu propia copia y [Ollama](/es/power-local-llm/ollama-local-ai-review), esa ruta se ejecuta en tu ordenador y, según la política, los datos de tu currículum nunca salen de él. La política también dice que las claves API se guardan en el localStorage del navegador, mientras que el [código fuente](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx) que leímos solo las mantiene en memoria y las quita antes de guardar los ajustes.",
          "El sitio alojado cuenta visitas y acciones con Google Analytics sin cookies; según la política, no se envía nada de tu currículum. Tu propia copia carga el mismo [ID de Analytics](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts) salvo que des a NEXT_PUBLIC_GA_ID un valor vacío."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto se basa en la política y en la lectura del código. PromptQuorum no ha inspeccionado el tráfico de red ni auditado la aplicación."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Reactive Resume](/es/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, autoalojado, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "También cartas de presentación y apps móviles"
          },
          {
            "App": "[Resume Matcher](/es/power-local-llm/resume-matcher-review)",
            "Plataformas": "Autoalojado",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia clave": "Según su autor, el código detecta inventos"
          }
        ],
        "note": "Elige según dónde quieras tus datos y cuánta instalación aceptes. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usarlo sin IA?",
            "a": "Sí. Según el README, el editor, las plantillas y la exportación funcionan sin ningún proveedor."
          },
          {
            "q": "¿Escribe cartas de presentación?",
            "a": "El README no menciona ninguna función de cartas; la herramienta gira en torno al currículum."
          },
          {
            "q": "¿Con qué modelo de Ollama empiezo?",
            "a": "El ejemplo de instalación del README descarga llama3.2. No indica un mínimo, y el nombre del modelo se cambia en los ajustes."
          },
          {
            "q": "¿Puedo hacer copia de mis datos?",
            "a": "Sí. El gestor de almacenamiento integrado exporta todo lo guardado en el navegador como archivo JSON y lo vuelve a importar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "CV Generator encaja con quien se presenta a puestos distintos y quiere que todas las versiones salgan de un solo registro. El sitio alojado sirve para empezar pronto con una clave en la nube; tu propia copia con Ollama, para que el currículum se quede en tu equipo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/destbreso/cv-generator), leído el 2 de enero de 2027.",
          "[Política de privacidad](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), leído el 2 de enero de 2027.",
          "[Código fuente de la ruta de generación](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), leído el 2 de enero de 2027.",
          "[Sitio alojado](https://cv-generator.dev-destbreso.workers.dev), leído el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectura relacionada",
        "items": [
          "[Reseña de Reactive Resume](/es/power-local-llm/reactive-resume-review): creador de currículums de código abierto.",
          "[Reseña de Resume Matcher](/es/power-local-llm/resume-matcher-review): adaptación con comprobación de hechos.",
          "[Apps locales de escritura y documentos comparadas](/es/power-local-llm/local-ai-writing-document-apps-compared): la tabla de la categoría.",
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-pt.webp",
    "title": "CV Generator de destbreso: um só histórico, um currículo para cada vaga",
    "seoTitle": "CV Generator: currículo sob medida com um só perfil",
    "intro": "O CV Generator, de destbreso, é um app web gratuito sob licença MIT que guarda sua trajetória em um único registro e gera a partir dele um currículo adaptado a cada vaga, com um modelo local via Ollama ou um provedor na nuvem. O [último commit](https://github.com/destbreso/cv-generator/commits/main) do repositório é de 3 de novembro de 2026 (documentação e arquivos de vídeo), o app em si mudou pela última vez em 10 de outubro de 2026 e o [package.json](https://github.com/destbreso/cv-generator/blob/main/package.json) indica a versão 1.1.0, sem releases marcadas. Esta análise se baseia no repositório, no código-fonte e no [site hospedado](https://cv-generator.dev-destbreso.workers.dev), lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou o app.",
    "metaDescription": "CV Generator: ferramenta MIT gratuita que adapta um só histórico a cada vaga com Ollama ou um modelo na nuvem. Fluxo de dados, modelos e instalação.",
    "twitterDescription": "O CV Generator cria um currículo sob medida para cada vaga a partir de um registro. Grátis, MIT, com Ollama na sua própria cópia.",
    "audience": "Candidatos que querem um registro principal e vários currículos adaptados, no site hospedado ou em uma cópia própria.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CV Generator destbreso análise",
    "targetKeywords": [
      "CV Generator análise",
      "destbreso cv-generator",
      "gerador de currículo Ollama",
      "criador de currículo open source com IA",
      "currículo licença MIT",
      "adaptar currículo com IA local"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O CV Generator, de destbreso, guarda sua trajetória em um único registro e faz um modelo de IA reescrever uma cópia para cada vaga.** **No site hospedado, seus dados passam pela rota de API do app até o provedor que você escolher; o Ollama só funciona quando você executa o app por conta própria.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Como o CV Generator adapta um currículo a uma vaga?",
        "answer": "Você preenche um registro completo, cola a descrição da vaga e gera. O modelo seleciona e reescreve o que combina com a função, e seu registro só muda se você aplicar o resultado.",
        "bullets": [
          "18 modelos com páginas A4 ou US Letter.",
          "Geração em 13 idiomas.",
          "Importa o PDF de um perfil do LinkedIn para preencher o registro.",
          "Grátis, código MIT; um provedor na nuvem pode cobrar pela API."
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
        "label": "Antes de usar o CV Generator",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o CV Generator?",
        "anchor": "what-is-cv-generator"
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
            "text": "O CV Generator é um criador de currículos de código aberto que transforma um registro salvo em versões para cada vaga com o provedor de IA que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve sua trajetória uma vez, cola um anúncio, confere o texto do modelo e salva em PDF."
          }
        ],
        "items": [
          "Duas formas de uso: o site hospedado no navegador ou sua própria cópia a partir do código-fonte.",
          "Provedores: Ollama, OpenAI, Anthropic, Groq, Google Gemini, Mistral, DeepSeek ou uma API compatível com OpenAI.",
          "Todo prompt de geração recebe uma instrução de usar apenas fatos, mesmo que você escreva o seu.",
          "Sem conta; o registro fica salvo no seu navegador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, no código-fonte e no site hospedado, lidos em 2 de janeiro de 2027. Nada foi instalado ou executado, portanto a qualidade do texto não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de usar o CV Generator",
        "content": "**Decida primeiro se o site hospedado basta ou se você precisa de uma cópia própria para usar um modelo local.**",
        "items": [
          "IA local: segundo a [política de privacidade](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), o site hospedado não alcança o Ollama no seu computador e oferece apenas provedores na nuvem.",
          "Confira cada linha: a regra contra fatos inventados é uma instrução ao modelo, como mostra a [rota de geração](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), e não uma verificação da resposta.",
          "Tela: o editor exige uma janela de pelo menos 1.024 pixels de largura, ou seja, um computador.",
          "Exportação: segundo o código-fonte, as páginas impressas trazem um pequeno rodapé \"Built with CV Generator\"."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "O que é o CV Generator?",
        "content": [
          "**O CV Generator é um app web em Next.js com editor, pré-visualização paginada e uma etapa de IA que trabalha sobre uma cópia dos seus dados.** Não é um site de vagas nem envia candidaturas.",
          "É desenvolvido por [David Estevez](https://github.com/destbreso), que diz no README ter criado o app com a ajuda de ferramentas de IA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O CV Generator abre no navegador; uma cópia própria exige um terminal.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Site hospedado",
            "Detalhes": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev), somente provedores na nuvem"
          },
          {
            "Item": "Cópia própria",
            "Detalhes": "Node.js 20+, clonar o repositório, `pnpm install`, `pnpm dev`"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator), MIT"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "Sua cópia abre em http://localhost:3000; o Ollama usa por padrão http://localhost:11434."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do README e do código-fonte; nenhum foi testado aqui.**",
        "items": [
          "**Editor:** seções de experiência e formação a publicações e voluntariado, com importação e exportação em JSON.",
          "**Histórico:** cada versão gerada é mantida e pode ser carregada de volta no editor.",
          "**Design:** 14 paletas de cores, seletor próprio e quatro layouts.",
          "**Exportação:** PDF pela caixa de impressão do navegador, HTML, Markdown e JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Ao gerar, seu navegador envia os dados do currículo, o texto da vaga, o prompt de sistema e as configurações do provedor, inclusive a chave de API, para a rota de API do próprio app, que os repassa ao provedor escolhido.** Um PDF do LinkedIn importado segue o mesmo caminho, e a [política de privacidade](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md) diz que nenhuma cópia fica no servidor.",
          "Com sua própria cópia e o [Ollama](/pt/power-local-llm/ollama-local-ai-review), essa rota roda no seu computador e, segundo a política, os dados do seu currículo nunca saem dele. A política também diz que as chaves de API ficam no localStorage do navegador, enquanto o [código-fonte](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx) que lemos as mantém apenas na memória e as remove antes de salvar as configurações.",
          "O site hospedado conta visitas e ações com o Google Analytics sem cookies; segundo a política, nada do seu currículo é enviado. Uma cópia própria carrega o mesmo [ID do Analytics](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts), a menos que você defina NEXT_PUBLIC_GA_ID como vazio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isto se baseia na política e na leitura do código. A PromptQuorum não inspecionou o tráfego de rede nem auditou o app."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Reactive Resume](/pt/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, auto-hospedado, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Diferença principal": "Também cartas de apresentação e apps móveis"
          },
          {
            "App": "[Resume Matcher](/pt/power-local-llm/resume-matcher-review)",
            "Plataformas": "Auto-hospedado",
            "Preço / licença": "Grátis, Apache-2.0",
            "Diferença principal": "Segundo o autor, o código detecta invenções"
          }
        ],
        "note": "Escolha conforme onde quer seus dados e quanta instalação aceita. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Dá para usar sem IA?",
            "a": "Sim. Segundo o README, o editor, os modelos e a exportação funcionam sem nenhum provedor."
          },
          {
            "q": "Ele escreve cartas de apresentação?",
            "a": "O README não cita nenhuma função de carta; a ferramenta é centrada no currículo."
          },
          {
            "q": "Com qual modelo do Ollama começar?",
            "a": "O exemplo de instalação do README baixa o llama3.2. Não há mínimo declarado, e o nome do modelo pode ser trocado nas configurações."
          },
          {
            "q": "Posso fazer backup dos meus dados?",
            "a": "Sim. O gerenciador de armazenamento embutido exporta tudo o que está salvo no navegador como arquivo JSON e importa de volta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O CV Generator serve a quem se candidata a vagas diferentes e quer que toda versão saia de um só registro. O site hospedado permite começar rápido com uma chave na nuvem; a cópia própria com Ollama é para quem quer o currículo na própria máquina."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/destbreso/cv-generator), lido em 2 de janeiro de 2027.",
          "[Política de privacidade](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), lido em 2 de janeiro de 2027.",
          "[Código-fonte da rota de geração](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), lido em 2 de janeiro de 2027.",
          "[Site hospedado](https://cv-generator.dev-destbreso.workers.dev), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Reactive Resume](/pt/power-local-llm/reactive-resume-review): criador de currículos de código aberto.",
          "[Análise do Resume Matcher](/pt/power-local-llm/resume-matcher-review): adaptação com checagem de fatos.",
          "[Apps locais de escrita e documentos comparados](/pt/power-local-llm/local-ai-writing-document-apps-compared): a tabela da categoria.",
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-ja.webp",
    "title": "CV Generatorレビュー：ひとつの経歴データから求人ごとの履歴書を作成",
    "seoTitle": "CV Generator：一つの経歴から求人別の履歴書",
    "intro": "destbresoのCV Generatorは、経歴を一つのデータとして保存し、そこから求人ごとに調整した履歴書を書き出す、MITライセンスの無料Webアプリです。モデルはOllama経由のローカルモデルかクラウドのプロバイダーを使います。リポジトリの[最新コミット](https://github.com/destbreso/cv-generator/commits/main)は2026年11月3日（ドキュメントと動画ファイル）、アプリ本体の最後の変更は2026年10月10日で、[package.json](https://github.com/destbreso/cv-generator/blob/main/package.json)のバージョンは1.1.0、タグ付きリリースはありません。本レビューはリポジトリ、ソースコード、[公開サイト](https://cv-generator.dev-destbreso.workers.dev)を2027年1月2日に読んだ内容に基づきます。PromptQuorumはインストールも動作確認もしていません。",
    "metaDescription": "CV Generator：一つの経歴データを求人ごとの履歴書に調整する無料のMITツール。OllamaまたはクラウドのAIに対応。データの流れと導入方法を解説。",
    "twitterDescription": "CV Generatorは一つの経歴データから求人別の履歴書を作ります。無料、MIT、自分で動かせばOllamaも利用できます。",
    "audience": "基本の経歴データを一つ持ち、求人ごとの履歴書を複数作りたい方。公開サイトでも自分の環境でも利用できます。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CV Generator レビュー",
    "targetKeywords": [
      "CV Generator レビュー",
      "destbreso cv-generator",
      "履歴書 作成 Ollama",
      "履歴書 AI オープンソース",
      "職務経歴書 ローカルLLM"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**destbresoのCV Generatorは経歴を一つのデータとして保持し、求人ごとにそのコピーをAIモデルに書き直させます。** **公開サイトではデータがアプリのAPIルートを経由して選んだプロバイダーに送られます。Ollamaは自分でアプリを動かす場合にのみ使えます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "CV Generatorはどうやって求人に合わせますか？",
        "answer": "経歴データを一通り入力し、求人内容を貼り付けて生成します。モデルが職種に合う内容を選んで書き直し、結果を適用するまで元のデータは変わりません。",
        "bullets": [
          "テンプレートは18種類、用紙はA4かUSレター。",
          "13言語で出力できます。",
          "LinkedInプロフィールのPDFを取り込んで入力できます。",
          "アプリは無料（MIT）。クラウドのAPI利用料がかかる場合があります。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "CV Generatorを使う前に",
        "anchor": "before-you-install"
      },
      {
        "label": "CV Generatorとは",
        "anchor": "what-is-cv-generator"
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
            "text": "CV Generatorは、保存した一つの経歴データから、選んだAIプロバイダーで求人別の版を作るオープンソースの履歴書作成ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "経歴を一度入力し、求人を貼り付け、モデルの文章を確認してPDFで保存します。"
          }
        ],
        "items": [
          "使い方は二通り：ブラウザーで公開サイトを開くか、ソースコードから自分で動かすか。",
          "対応プロバイダー：Ollama、OpenAI、Anthropic、Groq、Google Gemini、Mistral、DeepSeek、OpenAI互換API。",
          "独自のプロンプトを書いた場合も、事実のみを使う指示が毎回追加されます。",
          "アカウント不要で、データはブラウザーに保存されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に読んだリポジトリ、ソースコード、公開サイトに基づきます。何もインストール・実行していないため、文章の品質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CV Generatorを使う前に",
        "content": "**まず、公開サイトで足りるか、ローカルモデルのために自分の環境が必要かを決めてください。**",
        "items": [
          "ローカルAI：[プライバシーポリシー](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)によると、公開サイトは手元のPCのOllamaに接続できず、クラウドのプロバイダーのみを提供します。",
          "全行を確認：事実を捏造しないというルールは、[生成ルート](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts)が示すようにモデルへの指示であり、回答を検査する仕組みではありません。",
          "画面：エディターは幅1,024ピクセル以上のウィンドウを求めるため、PCで使います。",
          "出力：ソースコードによると、印刷ページには小さな「Built with CV Generator」フッターが入ります。"
        ],
        "note": "2027年1月2日確認。"
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "CV Generatorとは",
        "content": [
          "**CV Generatorは、エディター、ページ単位のプレビュー、データのコピーを処理するAI機能を持つNext.js製のWebアプリです。** 求人サイトではなく、応募の送信もしません。",
          "開発者は[David Estevez](https://github.com/destbreso)で、READMEによるとAIツールの支援を受けて作成されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**CV Generatorはブラウザーで開けます。自分で動かすにはターミナルが必要です。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "公開サイト",
            "内容": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev)、クラウドのみ"
          },
          {
            "項目": "自分の環境",
            "内容": "Node.js 20+、リポジトリを複製、`pnpm install`、`pnpm dev`"
          },
          {
            "項目": "ソースコード",
            "内容": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator)、MIT"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "自分の環境では http://localhost:3000 で開きます。Ollamaの既定は http://localhost:11434 です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下はREADMEとソースコードに基づく機能で、ここでは試していません。**",
        "items": [
          "**エディター：** 職歴や学歴から出版物、ボランティアまでの項目。JSONの読み込みと書き出しに対応。",
          "**履歴：** 生成した版はすべて残り、エディターに読み戻せます。",
          "**デザイン：** 14の配色と独自指定、4種類のレイアウト。",
          "**書き出し：** ブラウザーの印刷画面からPDF、ほかにHTML、Markdown、JSON。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**生成時、ブラウザーは履歴書データ、求人の文章、システムプロンプト、APIキーを含むプロバイダー設定をアプリ自身のAPIルートに送り、そこから選んだプロバイダーに転送されます。** 取り込んだLinkedInのPDFも同じ経路で、[プライバシーポリシー](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)はサーバーに写しを残さないとしています。",
          "自分の環境で[Ollama](/ja/power-local-llm/ollama-local-ai-review)を使う場合、このルートは手元のPCで動き、ポリシーは履歴書データがPCの外に出ないとしています。ポリシーはAPIキーがブラウザーのlocalStorageに保存されるとも記していますが、確認した[ソースコード](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx)ではキーはメモリー上にのみ置かれ、設定の保存前に取り除かれます。",
          "公開サイトはCookieを使わないGoogle Analyticsで訪問と操作を数えており、ポリシーによれば履歴書の内容は送られません。自分の環境でも、NEXT_PUBLIC_GA_IDを空にしない限り同じ[Analytics ID](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts)が読み込まれます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ポリシーとコードの読解に基づく内容です。PromptQuorumは通信の検査もアプリの監査もしていません。"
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
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Reactive Resume](/ja/power-local-llm/reactive-resume-review)",
            "対応環境": "Web、セルフホスト、iOS、Android",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "カバーレターとモバイルアプリもある"
          },
          {
            "アプリ": "[Resume Matcher](/ja/power-local-llm/resume-matcher-review)",
            "対応環境": "セルフホスト",
            "価格 / ライセンス": "無料、Apache-2.0",
            "主な違い": "開発者によると捏造をコードで検査"
          }
        ],
        "note": "データの置き場所と許容できる導入の手間で選んでください。各ツールの比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AIなしで使えますか？",
            "a": "はい。READMEによると、エディター、テンプレート、書き出しはプロバイダーなしで動きます。"
          },
          {
            "q": "カバーレターは作れますか？",
            "a": "READMEにカバーレター機能の記載はありません。履歴書が中心のツールです。"
          },
          {
            "q": "Ollamaはどのモデルから始めますか？",
            "a": "READMEの設定例はllama3.2を取得します。最低要件の記載はなく、モデル名は設定で変更できます。"
          },
          {
            "q": "データはバックアップできますか？",
            "a": "はい。内蔵のストレージ管理で、ブラウザー内の保存内容をJSONで書き出し、再び読み込めます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "CV Generatorは、異なる職種に応募し、すべての版を一つの経歴データから作りたい方に向いています。クラウドのキーですぐ始めるなら公開サイト、履歴書を手元に置きたいなら自分の環境でOllamaを使ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/destbreso/cv-generator)、2027年1月2日確認。",
          "[プライバシーポリシー](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)、2027年1月2日確認。",
          "[生成ルートのソースコード](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts)、2027年1月2日確認。",
          "[公開サイト](https://cv-generator.dev-destbreso.workers.dev)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Reactive Resumeレビュー](/ja/power-local-llm/reactive-resume-review): オープンソースの履歴書作成ツール。",
          "[Resume Matcherレビュー](/ja/power-local-llm/resume-matcher-review): 事実確認つきの最適化。",
          "[ローカル文章・文書アプリ比較](/ja/power-local-llm/local-ai-writing-document-apps-compared): カテゴリーの比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory): 全カタログ。"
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-zh.webp",
    "title": "CV Generator 评测：一份经历数据，为每个职位生成定制简历",
    "seoTitle": "CV Generator 评测：一份经历定制多份简历",
    "intro": "destbreso 的 CV Generator 是一款采用 MIT 许可的免费网页应用：它把你的经历保存为一份完整记录，再据此为每个职位生成定制简历，可通过 Ollama 使用本地模型，也可使用云端服务商。仓库的[最近一次提交](https://github.com/destbreso/cv-generator/commits/main)是 2026年11月3日（文档和视频文件），应用本身最后一次改动是 2026年10月10日，[package.json](https://github.com/destbreso/cv-generator/blob/main/package.json) 标注版本 1.1.0，没有打标签的发布版本。本文依据 2027年1月2日读到的仓库、源代码和[托管网站](https://cv-generator.dev-destbreso.workers.dev)；PromptQuorum 未安装或测试该应用。",
    "metaDescription": "CV Generator 评测：免费的 MIT 简历工具，把一份经历数据按职位改写，支持 Ollama 或云端模型。本文说明数据流向、安装方式与模板。",
    "twitterDescription": "CV Generator 用一份经历数据为每个职位生成简历。免费、MIT，自行运行时可用 Ollama。",
    "audience": "希望维护一份总记录并生成多份定制简历的求职者，可使用托管网站或自行运行。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CV Generator 评测",
    "targetKeywords": [
      "CV Generator 评测",
      "destbreso cv-generator",
      "简历生成器 Ollama",
      "开源 AI 简历工具",
      "本地大模型 定制简历"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**destbreso 的 CV Generator 把你的经历保存为一份记录，再让 AI 模型为每个职位改写一个副本。** **在托管网站上，你的数据会经由应用的 API 路由发给你选择的服务商；只有自行运行应用时才能使用 Ollama。**",
    "quickAnswerTop": {
      "zh": {
        "question": "CV Generator 如何按职位定制简历？",
        "answer": "填写一份完整记录，粘贴职位描述，然后生成。模型挑选并改写与岗位相符的内容，只有应用结果后，记录才会改变。",
        "bullets": [
          "18 套模板，页面为 A4 或 US Letter。",
          "可用 13 种语言生成。",
          "可导入 LinkedIn 个人资料 PDF 填充记录。",
          "应用免费（MIT）；云端服务商可能收取 API 费用。"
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
        "label": "使用 CV Generator 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "CV Generator 是什么？",
        "anchor": "what-is-cv-generator"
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
            "text": "CV Generator 是一款开源简历工具，借助你选择的 AI 服务商，把一份保存的经历记录生成针对不同职位的版本。"
          },
          {
            "type": "plain-terms",
            "text": "经历只写一次，粘贴招聘启事，检查模型写的内容，再保存为 PDF。"
          }
        ],
        "items": [
          "两种用法：在浏览器中打开托管网站，或用源代码自行运行。",
          "服务商：Ollama、OpenAI、Anthropic、Groq、Google Gemini、Mistral、DeepSeek 或兼容 OpenAI 的自定义 API。",
          "每次生成的提示词都会附加“只用事实”的指令，即使你自己写提示词也一样。",
          "无需账号，记录保存在浏览器中。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日读到的仓库、源代码和托管网站。未安装或运行任何内容，因此不评价写作质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "使用 CV Generator 之前",
        "content": "**先确定托管网站是否够用，还是需要自行运行以使用本地模型。**",
        "items": [
          "本地 AI：根据[隐私政策](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)，托管网站无法访问你电脑上的 Ollama，只提供云端服务商。",
          "逐行核对：从[生成路由](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts)可见，禁止编造事实是给模型的指令，并不是对回答的校验。",
          "屏幕：编辑器要求窗口宽度至少 1,024 像素，需使用电脑。",
          "导出：据源代码，打印页面带有一个小页脚“Built with CV Generator”。"
        ],
        "note": "2027年1月2日查阅。"
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "CV Generator 是什么？",
        "content": [
          "**CV Generator 是一款 Next.js 网页应用，包含编辑器、分页预览，以及在数据副本上工作的 AI 步骤。** 它不是招聘网站，也不会代投简历。",
          "开发者是 [David Estevez](https://github.com/destbreso)，他在 README 中说明借助了 AI 工具开发。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**CV Generator 可直接在浏览器打开；自行运行需要使用终端。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "托管网站",
            "说明": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev)，仅云端服务商"
          },
          {
            "项目": "自行运行",
            "说明": "Node.js 20+，克隆仓库，`pnpm install`，`pnpm dev`"
          },
          {
            "项目": "源代码",
            "说明": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator)，MIT"
          },
          {
            "项目": "隐私政策",
            "说明": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "自行运行时打开 http://localhost:3000；Ollama 默认地址为 http://localhost:11434。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自 README 和源代码，本文未做任何测试。**",
        "items": [
          "**编辑器：** 从工作经历、教育到发表作品和志愿经历的各个栏目，支持 JSON 导入导出。",
          "**历史：** 每个生成版本都会保留，可载回编辑器。",
          "**设计：** 14 套配色、自定义取色和四种版式。",
          "**导出：** 通过浏览器打印对话框生成 PDF，另支持 HTML、Markdown 和 JSON。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**生成时，浏览器把简历数据、职位文本、系统提示词和服务商设置（含 API 密钥）发送到应用自己的 API 路由，再转发给所选服务商。** 导入的 LinkedIn PDF 走同样的路径，[隐私政策](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)称服务器不保留副本。",
          "自行运行并使用 [Ollama](/zh/power-local-llm/ollama-local-ai-review) 时，该路由运行在你的电脑上，政策称简历数据不会离开本机。政策还称 API 密钥保存在浏览器的 localStorage 中，而我们读到的[源代码](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx)只把密钥放在内存里，并在保存设置前将其删除。",
          "托管网站用无 Cookie 的 Google Analytics 统计访问和操作，政策称不会发送简历内容。自行运行的副本同样会加载这个[统计 ID](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts)，除非把 NEXT_PUBLIC_GA_ID 设为空值。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上依据政策和代码阅读。PromptQuorum 未检查网络流量，也未审计该应用。"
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
            "应用": "[Reactive Resume](/zh/power-local-llm/reactive-resume-review)",
            "平台": "网页、自托管、iOS、Android",
            "价格 / 许可": "免费，MIT",
            "主要区别": "另有求职信和移动应用"
          },
          {
            "应用": "[Resume Matcher](/zh/power-local-llm/resume-matcher-review)",
            "平台": "自托管",
            "价格 / 许可": "免费，Apache-2.0",
            "主要区别": "开发者称用代码检查编造内容"
          }
        ],
        "note": "请按数据存放位置和可接受的安装工作量选择。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不用 AI 能用吗？",
            "a": "能。README 称编辑器、模板和导出无需任何服务商即可使用。"
          },
          {
            "q": "能写求职信吗？",
            "a": "README 未列出求职信功能，该工具以简历为核心。"
          },
          {
            "q": "Ollama 先用哪个模型？",
            "a": "README 的配置示例拉取 llama3.2。未给出最低要求，模型名称可在设置中更改。"
          },
          {
            "q": "可以备份数据吗？",
            "a": "可以。内置存储管理器可把浏览器中保存的全部内容导出为 JSON 文件并再次导入。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "CV Generator 适合应聘不同类型职位、希望所有版本都出自同一份记录的人。想用云端密钥快速上手就用托管网站；想让简历留在自己电脑上就自行运行并使用 Ollama。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[仓库与 README](https://github.com/destbreso/cv-generator)，2027年1月2日查阅。",
          "[隐私政策](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)，2027年1月2日查阅。",
          "[生成路由源代码](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts)，2027年1月2日查阅。",
          "[托管网站](https://cv-generator.dev-destbreso.workers.dev)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Reactive Resume 评测](/zh/power-local-llm/reactive-resume-review): 开源简历工具。",
          "[Resume Matcher 评测](/zh/power-local-llm/resume-matcher-review): 带事实核对的定制。",
          "[本地写作与文档应用对比](/zh/power-local-llm/local-ai-writing-document-apps-compared): 类别对比表。",
          "[本地 AI 软件目录](/zh/directory): 完整目录。"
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-ar.webp",
    "title": "مراجعة CV Generator من destbreso: سجل مهني واحد وسيرة ذاتية لكل وظيفة",
    "seoTitle": "CV Generator: سيرة ذاتية مكيّفة لكل وظيفة من سجل واحد",
    "intro": "CV Generator من destbreso تطبيق ويب مجاني برخصة MIT يحفظ مسيرتك المهنية في سجل واحد ويكتب منه سيرة ذاتية مكيّفة لكل وظيفة، بنموذج محلي عبر Ollama أو مزوّد سحابي. [آخر التزام](https://github.com/destbreso/cv-generator/commits/main) في المستودع بتاريخ 3 نوفمبر 2026 (توثيق وملفات فيديو)، وآخر تغيير في التطبيق نفسه يوم 10 أكتوبر 2026، ويذكر [package.json](https://github.com/destbreso/cv-generator/blob/main/package.json) الإصدار 1.1.0 دون إصدارات موسومة. تستند المراجعة إلى المستودع وشيفرته المصدرية و[الموقع المستضاف](https://cv-generator.dev-destbreso.workers.dev) كما قُرئت في 2 يناير 2027؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة CV Generator: أداة مجانية برخصة MIT تكيّف سجلك المهني الواحد مع كل وظيفة عبر Ollama أو نموذج سحابي، مع مسار البيانات وطريقة التشغيل.",
    "twitterDescription": "يكتب CV Generator سيرة مكيّفة لكل وظيفة من سجل واحد. مجاني برخصة MIT، مع Ollama في نسختك الخاصة.",
    "audience": "الباحثون عن عمل الراغبون في سجل أساسي وعدة سير ذاتية مكيّفة، عبر الموقع المستضاف أو نسخة يشغّلونها بأنفسهم.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة CV Generator",
    "targetKeywords": [
      "مراجعة CV Generator",
      "destbreso cv-generator",
      "مولد سيرة ذاتية Ollama",
      "منشئ سيرة ذاتية مفتوح المصدر",
      "تكييف السيرة الذاتية بذكاء محلي"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحفظ CV Generator من destbreso مسيرتك في سجل واحد ويجعل نموذج ذكاء اصطناعي يعيد كتابة نسخة منه لكل وظيفة.** **في الموقع المستضاف تمر بياناتك عبر مسار API الخاص بالتطبيق إلى المزوّد الذي تختاره؛ ولا يعمل Ollama إلا عندما تشغّل التطبيق بنفسك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "كيف يكيّف CV Generator السيرة مع وظيفة؟",
        "answer": "تملأ سجلًا كاملًا وتلصق وصف الوظيفة ثم تولّد. يختار النموذج ما يناسب الدور ويعيد صياغته، ولا يتغير سجلك إلا إذا طبّقت النتيجة.",
        "bullets": [
          "18 قالبًا بصفحات A4 أو US Letter.",
          "التوليد بـ13 لغة.",
          "استيراد ملف PDF من LinkedIn لملء السجل.",
          "التطبيق مجاني (MIT)، وقد يفرض المزوّد السحابي رسومًا على API."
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
        "label": "قبل استخدام CV Generator",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو CV Generator؟",
        "anchor": "what-is-cv-generator"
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
            "text": "CV Generator أداة مفتوحة المصدر لإنشاء السير الذاتية تحوّل سجلًا مهنيًا محفوظًا إلى نسخ خاصة بكل وظيفة عبر مزوّد تختاره."
          },
          {
            "type": "plain-terms",
            "text": "تكتب مسيرتك مرة واحدة وتلصق إعلان الوظيفة وتراجع ما كتبه النموذج ثم تحفظه PDF."
          }
        ],
        "items": [
          "طريقتان للاستخدام: الموقع المستضاف في المتصفح، أو نسخة خاصة من الشيفرة المصدرية.",
          "المزوّدون: Ollama وOpenAI وAnthropic وGroq وGoogle Gemini وMistral وDeepSeek أو واجهة متوافقة مع OpenAI.",
          "تُضاف إلى كل طلب توليد تعليمة بالاقتصار على الوقائع، حتى مع طلب تكتبه بنفسك.",
          "بلا حساب؛ يُحفظ السجل في متصفحك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والشيفرة المصدرية والموقع المستضاف كما قُرئت في 2 يناير 2027. لم يُثبَّت شيء ولم يُشغَّل، لذا لا تقييم لجودة الكتابة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل استخدام CV Generator",
        "content": "**حدّد أولًا هل يكفيك الموقع المستضاف أم تحتاج نسخة خاصة لاستخدام نموذج محلي.**",
        "items": [
          "الذكاء المحلي: وفق [سياسة الخصوصية](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)، لا يستطيع الموقع المستضاف الوصول إلى Ollama على جهازك ويقدّم مزوّدين سحابيين فقط.",
          "راجع كل سطر: قاعدة منع اختلاق الوقائع تعليمة للنموذج، كما يبيّن [مسار التوليد](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts)، وليست تحققًا من جوابه.",
          "الشاشة: يتطلب المحرر نافذة بعرض 1,024 بكسل على الأقل، أي حاسوبًا.",
          "التصدير: وفق الشيفرة المصدرية، تحمل الصفحات المطبوعة تذييلًا صغيرًا «Built with CV Generator»."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "ما هو CV Generator؟",
        "content": [
          "**CV Generator تطبيق ويب مبني على Next.js فيه محرر ومعاينة مقسّمة إلى صفحات وخطوة ذكاء اصطناعي تعمل على نسخة من بياناتك.** ليس موقع توظيف ولا يرسل طلبات.",
          "يطوّره [David Estevez](https://github.com/destbreso)، ويذكر في README أنه بناه بمساعدة أدوات ذكاء اصطناعي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**يُفتح CV Generator في المتصفح؛ أما النسخة الخاصة فتحتاج إلى طرفية.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الموقع المستضاف",
            "التفاصيل": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev)، مزوّدون سحابيون فقط"
          },
          {
            "البند": "نسختك الخاصة",
            "التفاصيل": "Node.js 20+ واستنساخ المستودع ثم `pnpm install` و`pnpm dev`"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator)، MIT"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "تُفتح نسختك على http://localhost:3000؛ ويستخدم Ollama افتراضيًا http://localhost:11434."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات مأخوذة من README والشيفرة المصدرية؛ لم يُختبر أي منها هنا.**",
        "items": [
          "**المحرر:** أقسام من الخبرة والتعليم إلى المنشورات والتطوع، مع استيراد وتصدير JSON.",
          "**السجل الزمني:** تُحفظ كل نسخة مولّدة ويمكن إعادتها إلى المحرر.",
          "**التصميم:** 14 لوحة ألوان واختيار مخصص وأربعة تخطيطات.",
          "**التصدير:** PDF عبر نافذة الطباعة في المتصفح، وHTML وMarkdown وJSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**عند التوليد يرسل متصفحك بيانات السيرة ونص الوظيفة وطلب النظام وإعدادات المزوّد، ومنها مفتاح API، إلى مسار API الخاص بالتطبيق الذي يمرّرها إلى المزوّد المختار.** ويسلك ملف LinkedIn المستورد الطريق نفسه، وتقول [سياسة الخصوصية](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md) إنه لا تبقى نسخة على الخادم.",
          "مع نسختك الخاصة و[Ollama](/ar/power-local-llm/ollama-local-ai-review) يعمل هذا المسار على جهازك، وتقول السياسة إن بيانات سيرتك لا تغادره. وتقول السياسة أيضًا إن مفاتيح API تُخزَّن في localStorage بالمتصفح، بينما تُبقيها [الشيفرة المصدرية](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx) التي قرأناها في الذاكرة فقط وتحذفها قبل حفظ الإعدادات.",
          "يحصي الموقع المستضاف الزيارات والإجراءات عبر Google Analytics بلا ملفات تعريف ارتباط، وتقول السياسة إنه لا يُرسل شيء من سيرتك. وتحمّل نسختك الخاصة [معرّف التحليلات](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts) نفسه ما لم تضبط NEXT_PUBLIC_GA_ID على قيمة فارغة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند هذا إلى السياسة وقراءة الشيفرة. لم تفحص PromptQuorum حركة الشبكة ولم تدقّق التطبيق."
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
            "التطبيق": "[Reactive Resume](/ar/power-local-llm/reactive-resume-review)",
            "المنصات": "ويب، استضافة ذاتية، iOS، Android",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "رسائل تقديم وتطبيقات للهاتف أيضًا"
          },
          {
            "التطبيق": "[Resume Matcher](/ar/power-local-llm/resume-matcher-review)",
            "المنصات": "استضافة ذاتية",
            "السعر / الترخيص": "مجاني، Apache-2.0",
            "الفرق الأساسي": "بحسب مطوّره تفحص الشيفرة الاختلاق"
          }
        ],
        "note": "اختر بحسب مكان بياناتك ومقدار الإعداد الذي تقبله. لم تُختبر هذه الأدوات مقابل بعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن استخدامه دون ذكاء اصطناعي؟",
            "a": "نعم. وفق README يعمل المحرر والقوالب والتصدير دون أي مزوّد."
          },
          {
            "q": "هل يكتب رسائل التقديم؟",
            "a": "لا يذكر README وظيفة لرسائل التقديم؛ فالأداة مبنية حول السيرة الذاتية."
          },
          {
            "q": "بأي نموذج Ollama أبدأ؟",
            "a": "مثال الإعداد في README يجلب llama3.2. لا حد أدنى معلنًا، ويمكن تغيير اسم النموذج في الإعدادات."
          },
          {
            "q": "هل يمكنني نسخ بياناتي احتياطيًا؟",
            "a": "نعم. يصدّر مدير التخزين المدمج كل المحفوظ في المتصفح كملف JSON ويعيد استيراده."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب CV Generator من يتقدم لوظائف متنوعة ويريد أن تخرج كل نسخة من سجل واحد. استخدم الموقع المستضاف لبداية سريعة بمفتاح سحابي، أو شغّل نسختك الخاصة مع Ollama إن أردت أن تبقى السيرة على جهازك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وREADME](https://github.com/destbreso/cv-generator)، قُرئ في 2 يناير 2027.",
          "[سياسة الخصوصية](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)، قُرئ في 2 يناير 2027.",
          "[الشيفرة المصدرية لمسار التوليد](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts)، قُرئ في 2 يناير 2027.",
          "[الموقع المستضاف](https://cv-generator.dev-destbreso.workers.dev)، قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Reactive Resume](/ar/power-local-llm/reactive-resume-review): منشئ سيرة ذاتية مفتوح المصدر.",
          "[مراجعة Resume Matcher](/ar/power-local-llm/resume-matcher-review): تكييف مع فحص الوقائع.",
          "[مقارنة تطبيقات الكتابة والمستندات المحلية](/ar/power-local-llm/local-ai-writing-document-apps-compared): جدول الفئة.",
          "[دليل برامج الذكاء المحلي](/ar/directory): الكتالوج الكامل."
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
    "originalSource": "https://cv-generator.dev-destbreso.workers.dev",
    "nugget": {
      "angle": "one career record, a tailored CV per job, facts-only instruction in every prompt",
      "fact": "The generation route appends facts-only integrity rules to every prompt, including custom ones.",
      "sourceUrl": "https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/destbreso-cv-generator-review-hero-ko.webp",
    "title": "CV Generator 리뷰: 하나의 경력 기록으로 직무마다 맞춤 이력서",
    "seoTitle": "CV Generator 리뷰: 경력 기록 하나로 맞춤 이력서",
    "intro": "destbreso의 CV Generator는 경력을 하나의 기록으로 보관하고 채용 공고마다 맞춤 이력서를 작성하는 MIT 라이선스 무료 웹 앱입니다. 모델은 Ollama를 통한 로컬 모델이나 클라우드 제공업체를 사용합니다. 저장소의 [마지막 커밋](https://github.com/destbreso/cv-generator/commits/main)은 2026년 11월 3일(문서와 동영상 파일), 앱 자체의 마지막 변경은 2026년 10월 10일이며, [package.json](https://github.com/destbreso/cv-generator/blob/main/package.json)의 버전은 1.1.0이고 태그가 붙은 릴리스는 없습니다. 이 리뷰는 2027년 1월 2일에 읽은 저장소, 소스 코드, [호스팅 사이트](https://cv-generator.dev-destbreso.workers.dev)를 바탕으로 합니다. PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "CV Generator 리뷰: 경력 기록 하나를 공고에 맞춰 다시 쓰는 무료 MIT 이력서 도구. Ollama 또는 클라우드 모델, 데이터 흐름과 설치 방법.",
    "twitterDescription": "CV Generator는 경력 기록 하나로 직무별 이력서를 만듭니다. 무료, MIT, 직접 실행하면 Ollama도 사용할 수 있습니다.",
    "audience": "기본 기록 하나와 직무별 이력서 여러 개를 원하는 구직자. 호스팅 사이트나 직접 실행하는 사본을 사용할 수 있습니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CV Generator 리뷰",
    "targetKeywords": [
      "CV Generator 리뷰",
      "destbreso cv-generator",
      "이력서 생성기 Ollama",
      "오픈소스 AI 이력서 작성",
      "로컬 LLM 이력서 맞춤"
    ],
    "current_models_mentioned": [
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**destbreso의 CV Generator는 경력을 하나의 기록으로 보관하고, 공고마다 AI 모델이 그 사본을 다시 쓰게 합니다.** **호스팅 사이트에서는 데이터가 앱의 API 경로를 거쳐 선택한 제공업체로 전달되며, Ollama는 앱을 직접 실행할 때만 작동합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "CV Generator는 어떻게 공고에 맞춰 이력서를 만듭니까?",
        "answer": "전체 기록을 한 번 채우고 채용 공고를 붙여 넣은 뒤 생성합니다. 모델이 직무에 맞는 내용을 골라 다시 쓰며, 결과를 적용해야만 기록이 바뀝니다.",
        "bullets": [
          "A4 또는 US Letter 형식의 템플릿 18종.",
          "13개 언어로 생성합니다.",
          "LinkedIn 프로필 PDF를 가져와 기록을 채웁니다.",
          "앱은 무료(MIT)이며, 클라우드 API 사용료가 부과될 수 있습니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "간단한 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "CV Generator를 사용하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "CV Generator란?",
        "anchor": "what-is-cv-generator"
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
            "text": "CV Generator는 저장한 경력 기록 하나를 선택한 AI 제공업체로 직무별 버전으로 만드는 오픈소스 이력서 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "경력을 한 번 입력하고 공고를 붙여 넣은 뒤, 모델이 쓴 내용을 확인해 PDF로 저장합니다."
          }
        ],
        "items": [
          "사용 방법은 두 가지입니다. 브라우저에서 호스팅 사이트를 열거나, 소스 코드로 직접 실행합니다.",
          "제공업체: Ollama, OpenAI, Anthropic, Groq, Google Gemini, Mistral, DeepSeek 또는 OpenAI 호환 API.",
          "직접 프롬프트를 작성해도 사실만 쓰라는 지시가 매번 추가됩니다.",
          "계정이 필요 없고 기록은 브라우저에 저장됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 읽은 저장소, 소스 코드, 호스팅 사이트를 바탕으로 합니다. 설치하거나 실행하지 않았으므로 작성 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CV Generator를 사용하기 전에",
        "content": "**호스팅 사이트로 충분한지, 로컬 모델을 위해 직접 실행해야 하는지 먼저 정하십시오.**",
        "items": [
          "로컬 AI: [개인정보 처리방침](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)에 따르면 호스팅 사이트는 사용자 컴퓨터의 Ollama에 접근할 수 없으며 클라우드 제공업체만 제공합니다.",
          "모든 줄을 확인하십시오. 사실을 지어내지 말라는 규칙은 [생성 경로](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts)에서 보듯 모델에 대한 지시이며, 답변을 검사하는 장치가 아닙니다.",
          "화면: 편집기는 너비 1,024픽셀 이상의 창을 요구하므로 컴퓨터를 사용해야 합니다.",
          "내보내기: 소스 코드에 따르면 인쇄한 페이지에 \"Built with CV Generator\"라는 작은 바닥글이 붙습니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-cv-generator",
        "title": "CV Generator란?",
        "content": [
          "**CV Generator는 편집기, 페이지 단위 미리보기, 데이터 사본에서 작동하는 AI 단계를 갖춘 Next.js 웹 앱입니다.** 채용 사이트가 아니며 지원서를 보내지 않습니다.",
          "개발자는 [David Estevez](https://github.com/destbreso)이며, README에서 AI 도구의 도움을 받아 만들었다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**CV Generator는 브라우저에서 열 수 있고, 직접 실행하려면 터미널이 필요합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "호스팅 사이트",
            "내용": "[cv-generator.dev-destbreso.workers.dev](https://cv-generator.dev-destbreso.workers.dev), 클라우드 제공업체만"
          },
          {
            "항목": "직접 실행",
            "내용": "Node.js 20+, 저장소 복제, `pnpm install`, `pnpm dev`"
          },
          {
            "항목": "소스 코드",
            "내용": "[destbreso/cv-generator](https://github.com/destbreso/cv-generator), MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[PRIVACY.md](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)"
          }
        ],
        "note": "직접 실행한 사본은 http://localhost:3000에서 열리며, Ollama의 기본 주소는 http://localhost:11434입니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**다음 기능은 README와 소스 코드에 근거하며, 여기서 테스트하지 않았습니다.**",
        "items": [
          "**편집기:** 경력과 학력부터 출판물, 봉사 활동까지의 항목, JSON 가져오기와 내보내기.",
          "**기록:** 생성한 모든 버전이 보관되어 편집기로 다시 불러올 수 있습니다.",
          "**디자인:** 색상 팔레트 14종과 사용자 지정, 레이아웃 4종.",
          "**내보내기:** 브라우저 인쇄 창을 통한 PDF, HTML, Markdown, JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**생성할 때 브라우저는 이력서 데이터, 공고 내용, 시스템 프롬프트, API 키를 포함한 제공업체 설정을 앱 자체의 API 경로로 보내며, 이 경로가 선택한 제공업체로 전달합니다.** 가져온 LinkedIn PDF도 같은 경로를 거치며, [개인정보 처리방침](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md)은 서버에 사본을 남기지 않는다고 합니다.",
          "직접 실행하며 [Ollama](/ko/power-local-llm/ollama-local-ai-review)를 쓰면 이 경로가 사용자 컴퓨터에서 실행되고, 방침은 이력서 데이터가 컴퓨터를 벗어나지 않는다고 합니다. 방침은 또 API 키가 브라우저의 localStorage에 저장된다고 하지만, 저희가 읽은 [소스 코드](https://github.com/destbreso/cv-generator/blob/main/lib/cv-store.tsx)는 키를 메모리에만 두고 설정을 저장하기 전에 제거합니다.",
          "호스팅 사이트는 쿠키 없는 Google Analytics로 방문과 동작을 집계하며, 방침에 따르면 이력서 내용은 전송되지 않습니다. 직접 실행한 사본도 NEXT_PUBLIC_GA_ID를 빈 값으로 두지 않으면 같은 [분석 ID](https://github.com/destbreso/cv-generator/blob/main/lib/analytics.ts)를 불러옵니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "방침과 코드를 읽은 내용에 근거합니다. PromptQuorum은 네트워크 트래픽을 검사하거나 앱을 감사하지 않았습니다."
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
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Reactive Resume](/ko/power-local-llm/reactive-resume-review)",
            "플랫폼": "웹, 자체 호스팅, iOS, Android",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "자기소개서와 모바일 앱도 제공"
          },
          {
            "앱": "[Resume Matcher](/ko/power-local-llm/resume-matcher-review)",
            "플랫폼": "자체 호스팅",
            "가격 / 라이선스": "무료, Apache-2.0",
            "주요 차이": "개발자에 따르면 코드로 허위 내용 검사"
          }
        ],
        "note": "데이터를 둘 곳과 감당할 설치 작업을 기준으로 선택하십시오. 이 도구들은 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AI 없이 사용할 수 있습니까?",
            "a": "그렇습니다. README에 따르면 편집기, 템플릿, 내보내기는 제공업체 없이 작동합니다."
          },
          {
            "q": "자기소개서도 작성합니까?",
            "a": "README에는 자기소개서 기능이 없습니다. 이력서 중심의 도구입니다."
          },
          {
            "q": "Ollama는 어떤 모델로 시작합니까?",
            "a": "README의 설정 예시는 llama3.2를 내려받습니다. 최소 사양은 명시되어 있지 않으며 모델 이름은 설정에서 바꿀 수 있습니다."
          },
          {
            "q": "데이터를 백업할 수 있습니까?",
            "a": "그렇습니다. 내장 저장소 관리자가 브라우저에 저장된 모든 내용을 JSON 파일로 내보내고 다시 가져옵니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "CV Generator는 서로 다른 직무에 지원하면서 모든 버전을 하나의 기록에서 만들고 싶은 분에게 맞습니다. 클라우드 키로 빨리 시작하려면 호스팅 사이트를, 이력서를 내 컴퓨터에 두려면 직접 실행하는 사본에서 Ollama를 사용하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/destbreso/cv-generator), 2027년 1월 2일 확인.",
          "[개인정보 처리방침](https://github.com/destbreso/cv-generator/blob/main/PRIVACY.md), 2027년 1월 2일 확인.",
          "[생성 경로 소스 코드](https://github.com/destbreso/cv-generator/blob/main/app/api/generate-cv/route.ts), 2027년 1월 2일 확인.",
          "[호스팅 사이트](https://cv-generator.dev-destbreso.workers.dev), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Reactive Resume 리뷰](/ko/power-local-llm/reactive-resume-review): 오픈소스 이력서 작성 도구.",
          "[Resume Matcher 리뷰](/ko/power-local-llm/resume-matcher-review): 사실 검사를 갖춘 맞춤 작성.",
          "[로컬 글쓰기·문서 앱 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 카테고리 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
