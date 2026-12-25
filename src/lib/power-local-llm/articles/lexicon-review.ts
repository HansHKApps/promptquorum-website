// Lexicon Review: local-first writing app with offline proofreading (Aashish Harishchandre)
// Slug: lexicon-review
// Companions: cotabby-review, gptlocalhost-review, kerlig-review
// Sources (all read 2026-12-25, no hands-on testing): lexicon-writer.pages.dev (home, privacy and terms dated 2026-09-08, benchmark),
// GitHub AashishH15/Lexicon (README, THIRD_PARTY_NOTICES, website/llms.txt, frontend/src/languages.js, releases, commits, open issues).
// Stable release v0.10.3 (2026-08-08); beta v0.11.0-beta.8 (2026-12-13); newest commit on master 2026-12-25 -> no stale warning.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://lexicon-writer.pages.dev",
    "nugget": {
      "angle": "the browser extension needs the beta build",
      "fact": "The website says the Chrome and Firefox extension pairs with desktop 0.11.0-beta.1 or later and does not work with stable v0.10.3; the latest stable release is v0.10.3 of 8 August 2026.",
      "sourceUrl": "https://lexicon-writer.pages.dev",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Lexicon Review: The Browser Extension Needs a Beta",
    "seoTitle": "Lexicon Review: The Browser Extension Needs a Beta",
    "intro": "Lexicon is a free, MIT-licensed writing app for Windows, macOS and Linux by developer Aashish Harishchandre. Per the [official site](https://lexicon-writer.pages.dev), it proofreads on your computer and can rewrite text with a local model. This review is based on the site, its privacy policy and terms and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested Lexicon.",
    "metaDescription": "Lexicon’s Chrome and Firefox extension does not work with the stable v0.10.3. Also: unsigned installers and no built-in AI engine on Windows ARM64.",
    "twitterDescription": "Lexicon review: a free local writing app. Its browser extension needs the 0.11.0 beta, and the installers are unsigned.",
    "audience": "Writers who want to proofread and rewrite without sending drafts to a cloud service and need to know which build does what.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon review",
    "targetKeywords": [
      "lexicon review",
      "lexicon writing app",
      "lexicon offline grammar checker",
      "lexicon grammarly alternative",
      "lexicon browser extension",
      "local writing assistant",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexicon is a free desktop writing app that checks grammar on your computer with a bundled LanguageTool engine and can rewrite text with a local model.** **The stable download and the beta differ in features, so choose the build before you install.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Lexicon work offline?",
        "answer": "Per the project, yes for proofreading: the packaged LanguageTool engine runs locally. Rewriting needs a downloaded model or your own Ollama or LM Studio server, and model downloads and update checks use the network.",
        "bullets": [
          "Windows, macOS and Linux installers on GitHub Releases.",
          "No account and no subscription.",
          "Grammar checks need no AI model; rewrites do."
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
        "label": "Before You Install Lexicon",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Lexicon?",
        "anchor": "what-is-lexicon"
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
            "text": "Lexicon is an open-source writing editor that proofreads and rewrites text on the computer you write on."
          },
          {
            "type": "plain-terms",
            "text": "You write in the app, it underlines mistakes, and if you download a model it can also rephrase a passage without sending it to a company’s servers."
          }
        ],
        "items": [
          "Maintenance: the newest commit is dated 25 December 2026 and the newest beta 13 December 2026; no stale-project warning applies.",
          "Stable version: 0.10.3, released 8 August 2026.",
          "Beta: 0.11.0-beta.8 adds, among other things, a token check on the local interface and a Flatpak build.",
          "Licence: MIT for Lexicon’s own code; LanguageTool and the model files carry their own licences.",
          "Maker: Aashish Harishchandre; the terms name Ohio law."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked Lexicon. Correction quality and speed are not assessed here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Lexicon",
        "content": "**Check which build you need and accept that the installers are unsigned.**",
        "items": [
          "What a quick install does not show: per the [website](https://lexicon-writer.pages.dev), the Chrome and Firefox extension needs desktop 0.11.0-beta.1 or later and does not work with stable v0.10.3.",
          "Known limit: the website says the Windows x86 and ARM64 builds do not include the built-in GGUF model engine, so AI rewrites there need your own server.",
          "Be careful: per the README, Windows builds are not code-signed and macOS builds are not notarized, so SmartScreen or Gatekeeper may warn. Packaged builds also enable start-up with the operating system by default.",
          "Alternatives: [Cotabby](/power-local-llm/cotabby-review), [GPTLocalhost](/power-local-llm/gptlocalhost-review) or [Kerlig](/power-local-llm/kerlig-review).",
          "What this page adds: the stable-versus-beta split, the signing status and the data paths in one place."
        ],
        "note": "Read on 25 December 2026; no hands-on test."
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "What Is Lexicon?",
        "content": [
          "**Lexicon is a rich-text editor with inline proofreading and optional AI tools for rewriting, tone changes and summaries.** It imports Word, Markdown, text and HTML files and exports PDF, EPUB, DOCX, HTML, Markdown and plain text, according to the [README](https://github.com/AashishH15/Lexicon).",
          "The project offers three model sizes: Light (MiniCPM5-1B, about 1.15 GB), Standard (Qwen3.5-4B, about 3.01 GB) and Quality (Qwen3.8-27B, about 16.5 GB). Its rough video-memory guide is 2 GB, 6 GB and 18 GB; it says a graphics card is not required."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Lexicon is downloaded from GitHub Releases; the “latest” link serves the stable version.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "Option": "Stable 0.10.3",
            "How to get it": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest): .exe (x64, ARM64, x86), .dmg (Apple Silicon, Intel), .deb"
          },
          {
            "Option": "Beta 0.11.0",
            "How to get it": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8), needed for the browser extension"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy Policy](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "Asset names were read on the release pages; PromptQuorum did not download them."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**The items below come from the README and website; none has been tested.**"
        ],
        "items": [
          "**Proofreading.** Spelling and grammar underlines with one-click fixes, a personal dictionary and a readability score.",
          "**Deep Proofread.** A LanguageTool pass followed by a clarity pass with a local model.",
          "**Rewrites.** Shorter or more formal versions, summaries, lists and tables.",
          "**Express in English.** Turns a short thought in another language into English; it needs the Standard or Quality model, or your own server.",
          "**Languages.** The language list in the source code covers English variants, German, French, Spanish, Portuguese, Japanese, Chinese and Arabic among others; the AI pass is flagged in the app as not thoroughly tested outside English."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the [privacy policy](https://lexicon-writer.pages.dev/privacy) (dated 8 September 2026), drafts are stored on your device, there are no accounts and no analytics, and nothing goes to a Lexicon cloud service.** Network traffic comes from update checks, model downloads from Hugging Face, optional GPU packs from GitHub and any server you configure yourself.",
          "That policy and the [terms](https://lexicon-writer.pages.dev/terms) describe the app’s local interface as unauthenticated, meaning other software on the same computer may be able to connect. The [beta 8 notes](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8) list a token check added for that interface, so the stable build may not have it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the developer’s statements. PromptQuorum has not inspected the app’s network traffic or audited its code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Writers who want drafts to stay local** and can live with a young project.",
          "**Ollama or LM Studio users** who want an editor on top of the server they already run.",
          "**People testing the browser extension** who accept beta software and a temporary Firefox add-on."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Correction quality.** The project publishes its own benchmark; we did not reproduce it.",
          "**Open issues.** Reports opened on 24 December 2026 describe [merged neighbouring errors producing a wrong suggestion](https://github.com/AashishH15/Lexicon/issues/73) and a [first proofread that can hang](https://github.com/AashishH15/Lexicon/issues/81).",
          "**Google Docs.** The website says the extension does not support it."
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
            "App": "[Cotabby](/power-local-llm/cotabby-review)",
            "Platforms": "Mac",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Autocompletes in other apps instead of offering its own editor"
          },
          {
            "App": "[GPTLocalhost](/power-local-llm/gptlocalhost-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Free tier / closed source",
            "Key difference": "Works inside Microsoft Word with your own model server"
          },
          {
            "App": "[Kerlig](/power-local-llm/kerlig-review)",
            "Platforms": "Mac",
            "Price / license": "Paid / closed source",
            "Key difference": "Writing and chat app using your API keys or local options"
          }
        ],
        "note": "None of these was tested against Lexicon."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a graphics card?",
            "a": "No. The website says Lexicon runs on the CPU and a graphics card speeds up the AI tools."
          },
          {
            "q": "Can Lexicon use my own model server?",
            "a": "Yes, Ollama or LM Studio. Text sent to a server on another machine leaves your computer."
          },
          {
            "q": "Is the Firefox extension a permanent add-on?",
            "a": "No. Per the README the .xpi is unsigned and stays installed only until Firefox closes."
          },
          {
            "q": "Is Lexicon part of LanguageTool?",
            "a": "No. The third-party notices say it is independent and bundles LanguageTool as a separate process."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Lexicon suits writers who want a free editor with proofreading that runs on their own machine and optional local rewrites. Weigh the unsigned installers, the gap between stable and beta and the open bug reports; for a browser extension you currently need the beta."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Lexicon website](https://lexicon-writer.pages.dev), read 25 December 2026.",
          "[Privacy Policy](https://lexicon-writer.pages.dev/privacy) and [Terms of Service](https://lexicon-writer.pages.dev/terms), dated 8 September 2026.",
          "[GitHub repository](https://github.com/AashishH15/Lexicon), README, releases and issues."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Cotabby Review](/power-local-llm/cotabby-review) — system-wide autocomplete for Mac.",
          "[GPTLocalhost Review](/power-local-llm/gptlocalhost-review) — local models inside Word.",
          "[Kerlig Review](/power-local-llm/kerlig-review) — a Mac writing assistant.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Lexicon Review: The Browser Extension Needs a Beta",
      "description": "Lexicon’s Chrome and Firefox extension does not work with the stable v0.10.3. Also: unsigned installers and no built-in AI engine on Windows ARM64.",
      "url": "https://www.promptquorum.com/power-local-llm/lexicon-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Writers evaluating a local writing assistant"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Lexicon"
        },
        {
          "@type": "Thing",
          "name": "Local AI writing assistant"
        },
        {
          "@type": "Thing",
          "name": "Grammar checker"
        },
        {
          "@type": "Thing",
          "name": "LanguageTool"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lexicon-review"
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
          "name": "Lexicon Review",
          "item": "https://www.promptquorum.com/power-local-llm/lexicon-review"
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
    "title": "Lexicon Test: Die Browser-Erweiterung braucht die Beta",
    "seoTitle": "Lexicon Test: Die Browser-Erweiterung braucht die Beta",
    "intro": "Lexicon ist eine kostenlose Schreib-App unter MIT-Lizenz für Windows, macOS und Linux vom Entwickler Aashish Harishchandre. Laut der [offiziellen Website](https://lexicon-writer.pages.dev) prüft sie Texte auf Ihrem Rechner und kann sie mit einem lokalen Modell umformulieren. Grundlage dieses Beitrags sind die Website, Datenschutzerklärung, Nutzungsbedingungen und das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Lexicon weder installiert noch getestet.",
    "metaDescription": "Die Chrome- und Firefox-Erweiterung von Lexicon läuft nicht mit der stabilen v0.10.3. Dazu: unsignierte Installer, keine KI-Engine auf Windows ARM64.",
    "twitterDescription": "Lexicon: kostenlose lokale Schreib-App. Die Browser-Erweiterung braucht die 0.11.0-Beta, die Installer sind unsigniert.",
    "audience": "Schreibende, die Texte ohne Cloud-Dienst prüfen und umformulieren wollen und wissen müssen, welche Version was kann.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon Test",
    "targetKeywords": [
      "lexicon test",
      "lexicon schreib-app",
      "lexicon offline rechtschreibprüfung",
      "lexicon grammarly alternative",
      "lexicon browser erweiterung",
      "lokaler schreibassistent",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexicon ist eine kostenlose Desktop-Schreib-App, die Grammatik mit einer mitgelieferten LanguageTool-Engine auf Ihrem Rechner prüft und Texte mit einem lokalen Modell umformulieren kann.** **Stabile Version und Beta haben unterschiedliche Funktionen; wählen Sie vor der Installation.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Lexicon offline?",
        "answer": "Laut Projekt ja beim Korrekturlesen: Die mitgelieferte LanguageTool-Engine läuft lokal. Zum Umformulieren braucht es ein heruntergeladenes Modell oder einen eigenen Ollama- oder LM-Studio-Server; Modell-Downloads und Updateprüfungen nutzen das Netz.",
        "bullets": [
          "Installer für Windows, macOS und Linux auf GitHub Releases.",
          "Kein Konto und kein Abonnement.",
          "Die Grammatikprüfung braucht kein KI-Modell, das Umformulieren schon."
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
        "label": "Bevor Sie Lexicon installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Lexicon?",
        "anchor": "what-is-lexicon"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "Lexicon ist ein quelloffener Texteditor, der Texte auf dem eigenen Rechner korrigiert und umformuliert."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben in der App, sie markiert Fehler, und mit einem heruntergeladenen Modell formuliert sie Passagen um, ohne sie an Firmenserver zu schicken."
          }
        ],
        "items": [
          "Pflege: Der neueste Commit stammt vom 25. Dezember 2026, die neueste Beta vom 13. Dezember 2026; keine Warnung wegen Inaktivität.",
          "Stabile Version: 0.10.3, veröffentlicht am 8. August 2026.",
          "Beta: 0.11.0-beta.8 bringt unter anderem eine Token-Prüfung für die lokale Schnittstelle und ein Flatpak-Paket.",
          "Lizenz: MIT für den eigenen Code; LanguageTool und die Modelldateien haben eigene Lizenzen.",
          "Entwickler: Aashish Harishchandre; die Bedingungen nennen das Recht von Ohio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Lexicon nicht installiert, ausgeführt oder gemessen. Korrekturqualität und Tempo werden hier nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Lexicon installieren",
        "content": "**Klären Sie, welche Version Sie brauchen, und rechnen Sie mit unsignierten Installern.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Website](https://lexicon-writer.pages.dev) braucht die Chrome- und Firefox-Erweiterung die Desktop-Version 0.11.0-beta.1 oder neuer und läuft nicht mit der stabilen v0.10.3.",
          "Bekannte Grenze: Laut Website enthalten die Windows-Versionen für x86 und ARM64 keine eingebaute GGUF-Modell-Engine; KI-Umformulierungen brauchen dort einen eigenen Server.",
          "Vorsicht: Laut README gilt: Die Windows-Installer sind nicht code-signiert und die macOS-Builds nicht notarisiert, SmartScreen oder Gatekeeper können warnen. Die Pakete aktivieren außerdem standardmäßig den Autostart.",
          "Alternativen: [Cotabby](/de/power-local-llm/cotabby-review), [GPTLocalhost](/de/power-local-llm/gptlocalhost-review) oder [Kerlig](/de/power-local-llm/kerlig-review).",
          "Was diese Seite ergänzt: den Unterschied zwischen stabil und Beta, den Signaturstatus und die Datenwege an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; kein eigener Test."
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "Was ist Lexicon?",
        "content": [
          "**Lexicon ist ein Rich-Text-Editor mit Korrekturlesen im Text und optionalen KI-Werkzeugen für Umformulierungen, Tonwechsel und Zusammenfassungen.** Laut [README](https://github.com/AashishH15/Lexicon) importiert er Word-, Markdown-, Text- und HTML-Dateien und exportiert PDF, EPUB, DOCX, HTML, Markdown und reinen Text.",
          "Das Projekt bietet drei Modellgrößen: Light (MiniCPM5-1B, etwa 1,15 GB), Standard (Qwen3.5-4B, etwa 3,01 GB) und Quality (Qwen3.8-27B, etwa 16,5 GB). Als grobe Richtwerte für Grafikspeicher nennt es 2 GB, 6 GB und 18 GB; eine Grafikkarte sei nicht nötig."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Lexicon wird über GitHub Releases heruntergeladen; der „latest“-Link liefert die stabile Version.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "Option": "Stabil 0.10.3",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest): .exe (x64, ARM64, x86), .dmg (Apple Silicon, Intel), .deb"
          },
          {
            "Option": "Beta 0.11.0",
            "So erhalten Sie es": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8), für die Browser-Erweiterung nötig"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos"
          },
          {
            "Option": "Datenschutz",
            "So erhalten Sie es": "[Datenschutzerklärung](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "Die Dateinamen wurden auf den Release-Seiten gelesen; PromptQuorum hat nichts heruntergeladen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Die folgenden Punkte stammen aus README und Website; keiner wurde getestet.**"
        ],
        "items": [
          "**Korrekturlesen.** Markierungen für Rechtschreibung und Grammatik mit Ein-Klick-Korrektur, eigenes Wörterbuch und Lesbarkeitswert.",
          "**Deep Proofread.** Ein LanguageTool-Durchlauf, danach eine Verständlichkeitsprüfung mit lokalem Modell.",
          "**Umformulieren.** Kürzere oder förmlichere Fassungen, Zusammenfassungen, Listen und Tabellen.",
          "**Express in English.** Macht aus einem kurzen Gedanken in einer anderen Sprache Englisch; nötig sind das Standard- oder Quality-Modell oder ein eigener Server.",
          "**Sprachen.** Die Sprachliste im Quellcode enthält Deutsch für Deutschland, Österreich und die Schweiz; den KI-Durchlauf kennzeichnet die App außerhalb des Englischen als nicht gründlich getestet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://lexicon-writer.pages.dev/privacy) (Stand 8. September 2026) bleiben Entwürfe auf Ihrem Gerät, es gibt keine Konten und keine Analyse, und nichts geht an einen Lexicon-Cloud-Dienst.** Netzverkehr entsteht durch Updateprüfungen, Modell-Downloads von Hugging Face, optionale GPU-Pakete von GitHub und von Ihnen eingetragene Server.",
          "Diese Erklärung und die [Nutzungsbedingungen](https://lexicon-writer.pages.dev/terms) beschreiben die lokale Schnittstelle der App als nicht authentifiziert, andere Programme auf demselben Rechner könnten sich also verbinden. Die [Notizen zu Beta 8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8) nennen eine neu eingebaute Token-Prüfung; der stabilen Version fehlt sie womöglich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Entwicklers. PromptQuorum hat weder den Netzverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Schreibende, deren Entwürfe lokal bleiben sollen** und die ein junges Projekt akzeptieren.",
          "**Nutzer von Ollama oder LM Studio**, die einen Editor auf ihrem Server wollen.",
          "**Tester der Browser-Erweiterung**, die Beta-Software und ein temporäres Firefox-Add-on akzeptieren."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Korrekturqualität.** Das Projekt veröffentlicht einen eigenen Benchmark, den wir nicht nachgestellt haben.",
          "**Offene Meldungen.** Am 24. Dezember 2026 eröffnete Berichte beschreiben [zusammengezogene Nachbarfehler mit falschem Vorschlag](https://github.com/AashishH15/Lexicon/issues/73) und einen [ersten Prüflauf, der hängen kann](https://github.com/AashishH15/Lexicon/issues/81).",
          "**Google Docs.** Laut Website unterstützt die Erweiterung es nicht."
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Cotabby](/de/power-local-llm/cotabby-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Vervollständigt in anderen Apps statt eigenem Editor"
          },
          {
            "App": "[GPTLocalhost](/de/power-local-llm/gptlocalhost-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Gratisstufe / Closed Source",
            "Wichtigster Unterschied": "Arbeitet in Microsoft Word mit eigenem Modellserver"
          },
          {
            "App": "[Kerlig](/de/power-local-llm/kerlig-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Wichtigster Unterschied": "Schreib- und Chat-App mit eigenen API-Schlüsseln oder lokalen Optionen"
          }
        ],
        "note": "Keine davon wurde gegen Lexicon getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich eine Grafikkarte?",
            "a": "Nein. Laut Website läuft Lexicon auf der CPU; eine Grafikkarte beschleunigt die KI-Werkzeuge."
          },
          {
            "q": "Kann Lexicon meinen eigenen Modellserver nutzen?",
            "a": "Ja, Ollama oder LM Studio. Text an einen Server auf einem anderen Gerät verlässt Ihren Rechner."
          },
          {
            "q": "Ist die Firefox-Erweiterung dauerhaft installiert?",
            "a": "Nein. Laut README ist die .xpi unsigniert und bleibt nur bis zum Schließen von Firefox aktiv."
          },
          {
            "q": "Gehört Lexicon zu LanguageTool?",
            "a": "Nein. Laut den Drittanbieterhinweisen ist es unabhängig und startet LanguageTool als eigenen Prozess."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Lexicon passt zu Schreibenden, die einen kostenlosen Editor mit Korrektur auf dem eigenen Rechner und optionalen lokalen Umformulierungen suchen. Abzuwägen sind die unsignierten Installer, der Abstand zwischen stabil und Beta und die offenen Fehlerberichte; für die Browser-Erweiterung braucht es derzeit die Beta."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Lexicon](https://lexicon-writer.pages.dev), gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://lexicon-writer.pages.dev/privacy) und [Nutzungsbedingungen](https://lexicon-writer.pages.dev/terms), Stand 8. September 2026.",
          "[GitHub-Repository](https://github.com/AashishH15/Lexicon): README, Releases und Issues."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Cotabby Test](/de/power-local-llm/cotabby-review) — systemweite Autovervollständigung für den Mac.",
          "[GPTLocalhost Test](/de/power-local-llm/gptlocalhost-review) — lokale Modelle in Word.",
          "[Kerlig Test](/de/power-local-llm/kerlig-review) — ein Schreibassistent für den Mac.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — alle erfassten Werkzeuge für lokale KI."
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
    "title": "Lexicon : l’extension de navigateur exige la bêta",
    "seoTitle": "Lexicon : l’extension de navigateur exige la bêta",
    "intro": "Lexicon est une application d’écriture gratuite sous licence MIT pour Windows, macOS et Linux, du développeur Aashish Harishchandre. Selon le [site officiel](https://lexicon-writer.pages.dev), elle corrige vos textes sur votre ordinateur et peut les reformuler avec un modèle local. Cet article repose sur le site, sa politique de confidentialité, ses conditions et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Lexicon.",
    "metaDescription": "L’extension Chrome et Firefox de Lexicon ne marche pas avec la v0.10.3 stable. Aussi : installateurs non signés, pas de moteur IA sous Windows ARM64.",
    "twitterDescription": "Lexicon : éditeur gratuit et local. L’extension de navigateur exige la bêta 0.11.0 et les installateurs ne sont pas signés.",
    "audience": "Les personnes qui veulent corriger et reformuler sans service cloud et savoir ce que fait chaque version.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon avis",
    "targetKeywords": [
      "lexicon avis",
      "lexicon application d’écriture",
      "lexicon correcteur hors ligne",
      "alternative grammarly lexicon",
      "extension navigateur lexicon",
      "assistant d’écriture local",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexicon est une application d’écriture gratuite qui vérifie la grammaire sur votre ordinateur avec un moteur LanguageTool intégré et peut reformuler avec un modèle local.** **La version stable et la bêta n’ont pas les mêmes fonctions : choisissez avant d’installer.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Lexicon fonctionne-t-il hors ligne ?",
        "answer": "Selon le projet, oui pour la correction : le moteur LanguageTool fourni s’exécute en local. La reformulation demande un modèle téléchargé ou votre serveur Ollama ou LM Studio ; les téléchargements et les vérifications de mise à jour passent par le réseau.",
        "bullets": [
          "Installateurs Windows, macOS et Linux sur GitHub Releases.",
          "Ni compte ni abonnement.",
          "La grammaire se passe de modèle, pas la reformulation."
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
        "label": "Avant d’installer Lexicon",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Lexicon ?",
        "anchor": "what-is-lexicon"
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
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "Lexicon est un éditeur open source qui corrige et reformule des textes sur l’ordinateur où vous écrivez."
          },
          {
            "type": "plain-terms",
            "text": "Vous écrivez dans l’application, elle souligne les erreurs et, avec un modèle téléchargé, reformule un passage sans l’envoyer aux serveurs d’une entreprise."
          }
        ],
        "items": [
          "Entretien : dernier commit daté du 25 décembre 2026, dernière bêta du 13 décembre 2026 ; aucune alerte d’inactivité.",
          "Version stable : 0.10.3, publiée le 8 août 2026.",
          "Bêta : la 0.11.0-beta.8 ajoute notamment un contrôle par jeton de l’interface locale et un paquet Flatpak.",
          "Licence : MIT pour le code de Lexicon ; LanguageTool et les modèles ont leurs propres licences.",
          "Auteur : Aashish Harishchandre ; les conditions désignent le droit de l’Ohio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni exécuté, ni mesuré Lexicon. La qualité des corrections et la vitesse ne sont pas évaluées ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Lexicon",
        "content": "**Vérifiez de quelle version vous avez besoin et attendez-vous à des installateurs non signés.**",
        "items": [
          "Ce qu’une installation rapide ne montre pas : selon le [site](https://lexicon-writer.pages.dev), l’extension Chrome et Firefox exige la version 0.11.0-beta.1 ou ultérieure et ne fonctionne pas avec la v0.10.3 stable.",
          "Limite connue : d’après le site, les versions Windows x86 et ARM64 n’incluent pas le moteur de modèles GGUF ; les reformulations y demandent votre propre serveur.",
          "Prudence : selon le README, les installateurs Windows ne sont pas signés et les versions macOS pas notariées, SmartScreen ou Gatekeeper peuvent avertir. Le lancement au démarrage du système est aussi activé par défaut.",
          "Alternatives : [Cotabby](/fr/power-local-llm/cotabby-review), [GPTLocalhost](/fr/power-local-llm/gptlocalhost-review) ou [Kerlig](/fr/power-local-llm/kerlig-review).",
          "Ce que cette page ajoute : l’écart entre stable et bêta, l’état des signatures et les flux de données réunis."
        ],
        "note": "Lu le 25 décembre 2026 ; pas de test de notre part."
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "Qu’est-ce que Lexicon ?",
        "content": [
          "**Lexicon est un éditeur de texte enrichi avec correction dans le texte et des outils d’IA facultatifs pour reformuler, changer de ton et résumer.** D’après le [README](https://github.com/AashishH15/Lexicon), il importe Word, Markdown, texte et HTML et exporte en PDF, EPUB, DOCX, HTML, Markdown et texte brut.",
          "Trois tailles de modèle sont proposées : Light (MiniCPM5-1B, environ 1,15 GB), Standard (Qwen3.5-4B, environ 3,01 GB) et Quality (Qwen3.8-27B, environ 16,5 GB). Les repères de mémoire vidéo sont de 2 GB, 6 GB et 18 GB ; une carte graphique n’est pas obligatoire selon le projet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Lexicon se télécharge depuis GitHub Releases ; le lien « latest » fournit la version stable.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "Option": "Stable 0.10.3",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest) : .exe (x64, ARM64, x86), .dmg (Apple Silicon, Intel), .deb"
          },
          {
            "Option": "Bêta 0.11.0",
            "Comment l’obtenir": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8), requise pour l’extension"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "Les noms de fichiers ont été lus sur les pages des versions ; PromptQuorum n’a rien téléchargé."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Les points suivants viennent du README et du site ; aucun n’a été testé.**"
        ],
        "items": [
          "**Correction.** Soulignements d’orthographe et de grammaire avec correction en un clic, dictionnaire personnel et score de lisibilité.",
          "**Deep Proofread.** Un passage LanguageTool puis un passage de clarté avec un modèle local.",
          "**Reformulations.** Versions plus courtes ou plus formelles, résumés, listes et tableaux.",
          "**Express in English.** Transforme en anglais une courte idée rédigée dans une autre langue ; il faut le modèle Standard ou Quality, ou votre serveur.",
          "**Langues.** La liste du code source comprend le français de France, de Belgique, du Canada et de Suisse ; l’application signale que le passage IA n’a pas été testé à fond hors anglais."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [politique de confidentialité](https://lexicon-writer.pages.dev/privacy) (datée du 8 septembre 2026), les brouillons restent sur votre appareil, il n’y a ni compte ni outil d’analyse, et rien ne part vers un service cloud de Lexicon.** Le réseau sert aux vérifications de mise à jour, aux modèles de Hugging Face, aux paquets GPU facultatifs de GitHub et aux serveurs que vous configurez.",
          "Ce texte et les [conditions](https://lexicon-writer.pages.dev/terms) décrivent l’interface locale de l’application comme non authentifiée : d’autres logiciels du même ordinateur pourraient s’y connecter. Les [notes de la bêta 8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8) mentionnent un contrôle par jeton ajouté, que la version stable n’a peut-être pas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du développeur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les auteurs qui veulent garder leurs brouillons en local** et acceptent un projet jeune.",
          "**Les utilisateurs d’Ollama ou LM Studio** qui veulent un éditeur branché sur leur serveur.",
          "**Les testeurs de l’extension** qui acceptent une bêta et un module Firefox temporaire."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité des corrections.** Le projet publie son propre benchmark ; nous ne l’avons pas reproduit.",
          "**Tickets ouverts.** Des signalements du 24 décembre 2026 décrivent [des erreurs voisines fusionnées en une mauvaise suggestion](https://github.com/AashishH15/Lexicon/issues/73) et [une première vérification qui peut se bloquer](https://github.com/AashishH15/Lexicon/issues/81).",
          "**Google Docs.** D’après le site, l’extension ne le prend pas en charge."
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
            "Application": "[Cotabby](/fr/power-local-llm/cotabby-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Complète la saisie dans d’autres applications, sans éditeur propre"
          },
          {
            "Application": "[GPTLocalhost](/fr/power-local-llm/gptlocalhost-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Offre gratuite / propriétaire",
            "Différence principale": "Fonctionne dans Microsoft Word avec votre serveur de modèles"
          },
          {
            "Application": "[Kerlig](/fr/power-local-llm/kerlig-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Écriture et chat avec vos clés d’API ou des options locales"
          }
        ],
        "note": "Aucune n’a été comparée à Lexicon par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Non. D’après le site, Lexicon tourne sur le processeur ; une carte graphique accélère les outils d’IA."
          },
          {
            "q": "Lexicon peut-il utiliser mon serveur de modèles ?",
            "a": "Oui, Ollama ou LM Studio. Un texte envoyé à un serveur sur une autre machine quitte votre ordinateur."
          },
          {
            "q": "L’extension Firefox est-elle permanente ?",
            "a": "Non. Selon le README, le fichier .xpi n’est pas signé et ne reste actif que jusqu’à la fermeture de Firefox."
          },
          {
            "q": "Lexicon fait-il partie de LanguageTool ?",
            "a": "Non. Les mentions tierces le disent indépendant ; il lance LanguageTool comme processus séparé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Lexicon convient à qui cherche un éditeur gratuit avec correction sur sa propre machine et reformulations locales facultatives. À mettre en balance : installateurs non signés, écart entre stable et bêta et bogues signalés ; l’extension de navigateur demande pour l’instant la bêta."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Lexicon](https://lexicon-writer.pages.dev), lu le 25 décembre 2026.",
          "[Politique de confidentialité](https://lexicon-writer.pages.dev/privacy) et [conditions](https://lexicon-writer.pages.dev/terms), datées du 8 septembre 2026.",
          "[Dépôt GitHub](https://github.com/AashishH15/Lexicon) : README, versions et tickets."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Cotabby](/fr/power-local-llm/cotabby-review) — autocomplétion sur tout le Mac.",
          "[Test de GPTLocalhost](/fr/power-local-llm/gptlocalhost-review) — des modèles locaux dans Word.",
          "[Test de Kerlig](/fr/power-local-llm/kerlig-review) — un assistant d’écriture pour Mac.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Lexicon: la extensión del navegador exige la beta",
    "seoTitle": "Lexicon: la extensión del navegador exige la beta",
    "intro": "Lexicon es una aplicación de escritura gratuita con licencia MIT para Windows, macOS y Linux, del desarrollador Aashish Harishchandre. Según el [sitio oficial](https://lexicon-writer.pages.dev), corrige tus textos en tu equipo y puede reescribirlos con un modelo local. Este análisis se basa en el sitio, su política de privacidad, sus términos y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Lexicon.",
    "metaDescription": "La extensión de Lexicon para Chrome y Firefox no funciona con la v0.10.3 estable. Además: instaladores sin firma y sin motor de IA en Windows ARM64.",
    "twitterDescription": "Lexicon: editor gratuito y local. La extensión del navegador exige la beta 0.11.0 y los instaladores no están firmados.",
    "audience": "Quienes quieren corregir y reescribir sin un servicio en la nube y saber qué hace cada versión.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon análisis",
    "targetKeywords": [
      "lexicon análisis",
      "lexicon app de escritura",
      "lexicon corrector sin conexión",
      "alternativa a grammarly lexicon",
      "extensión de navegador lexicon",
      "asistente de escritura local",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexicon es una aplicación de escritura gratuita que revisa la gramática en tu equipo con un motor LanguageTool incluido y puede reescribir con un modelo local.** **La versión estable y la beta no ofrecen lo mismo: elige antes de instalar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Lexicon sin conexión?",
        "answer": "Según el proyecto, sí para corregir: el motor LanguageTool incluido se ejecuta en local. Para reescribir hace falta un modelo descargado o tu servidor de Ollama o LM Studio; las descargas y las comprobaciones de actualización usan la red.",
        "bullets": [
          "Instaladores para Windows, macOS y Linux en GitHub Releases.",
          "Sin cuenta ni suscripción.",
          "La gramática no necesita modelo; reescribir sí."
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
        "label": "Antes de instalar Lexicon",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Lexicon?",
        "anchor": "what-is-lexicon"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones descritas en las fuentes",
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
            "text": "Lexicon es un editor de código abierto que corrige y reescribe textos en el equipo donde escribes."
          },
          {
            "type": "plain-terms",
            "text": "Escribes en la app, subraya los errores y, si descargas un modelo, reformula un pasaje sin enviarlo a los servidores de una empresa."
          }
        ],
        "items": [
          "Mantenimiento: el último commit es del 25 de diciembre de 2026 y la última beta del 13 de diciembre de 2026; no hay aviso de proyecto inactivo.",
          "Versión estable: 0.10.3, publicada el 8 de agosto de 2026.",
          "Beta: la 0.11.0-beta.8 añade, entre otras cosas, control por token de la interfaz local y un paquete Flatpak.",
          "Licencia: MIT para el código de Lexicon; LanguageTool y los modelos tienen sus propias licencias.",
          "Autor: Aashish Harishchandre; los términos fijan la ley de Ohio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido Lexicon. Aquí no se evalúan la calidad de las correcciones ni la velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Lexicon",
        "content": "**Comprueba qué versión necesitas y cuenta con instaladores sin firma.**",
        "items": [
          "Lo que no se ve al instalar deprisa: según el [sitio](https://lexicon-writer.pages.dev), la extensión de Chrome y Firefox necesita la versión 0.11.0-beta.1 o posterior y no funciona con la v0.10.3 estable.",
          "Límite conocido: el sitio indica que las versiones de Windows x86 y ARM64 no incluyen el motor de modelos GGUF; allí las reescrituras requieren tu propio servidor.",
          "Cuidado: según el README, los instaladores de Windows no están firmados y los de macOS no están notarizados, así que SmartScreen o Gatekeeper pueden avisar. El arranque con el sistema viene activado por defecto.",
          "Alternativas: [Cotabby](/es/power-local-llm/cotabby-review), [GPTLocalhost](/es/power-local-llm/gptlocalhost-review) o [Kerlig](/es/power-local-llm/kerlig-review).",
          "Lo que añade esta página: la diferencia entre estable y beta, el estado de las firmas y las rutas de datos en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026; sin prueba propia."
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "¿Qué es Lexicon?",
        "content": [
          "**Lexicon es un editor de texto enriquecido con corrección integrada y herramientas de IA opcionales para reescribir, cambiar el tono y resumir.** Según el [README](https://github.com/AashishH15/Lexicon), importa Word, Markdown, texto y HTML y exporta a PDF, EPUB, DOCX, HTML, Markdown y texto plano.",
          "Ofrece tres tamaños de modelo: Light (MiniCPM5-1B, unos 1,15 GB), Standard (Qwen3.5-4B, unos 3,01 GB) y Quality (Qwen3.8-27B, unos 16,5 GB). Como orientación de memoria de vídeo indica 2 GB, 6 GB y 18 GB; según el proyecto, no hace falta tarjeta gráfica."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Lexicon se descarga desde GitHub Releases; el enlace «latest» entrega la versión estable.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "Opción": "Estable 0.10.3",
            "Cómo conseguirlo": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest): .exe (x64, ARM64, x86), .dmg (Apple Silicon, Intel), .deb"
          },
          {
            "Opción": "Beta 0.11.0",
            "Cómo conseguirlo": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8), necesaria para la extensión"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[Política de privacidad](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "Los nombres de archivo se leyeron en las páginas de versiones; PromptQuorum no descargó nada."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas en las fuentes",
        "content": [
          "**Lo que sigue procede del README y del sitio; nada se ha probado.**"
        ],
        "items": [
          "**Corrección.** Subrayados de ortografía y gramática con arreglo en un clic, diccionario personal y puntuación de legibilidad.",
          "**Deep Proofread.** Una pasada de LanguageTool y otra de claridad con un modelo local.",
          "**Reescrituras.** Versiones más cortas o formales, resúmenes, listas y tablas.",
          "**Express in English.** Convierte en inglés una idea breve escrita en otro idioma; requiere el modelo Standard o Quality, o tu servidor.",
          "**Idiomas.** La lista del código fuente incluye español de España y la variante con voseo; la app avisa de que la pasada de IA no se ha probado a fondo fuera del inglés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [política de privacidad](https://lexicon-writer.pages.dev/privacy) (fechada el 8 de septiembre de 2026), los borradores se quedan en tu dispositivo, no hay cuentas ni analítica y nada va a un servicio en la nube de Lexicon.** La red se usa para comprobar actualizaciones, bajar modelos de Hugging Face, paquetes de GPU opcionales de GitHub y para los servidores que configures.",
          "Ese texto y los [términos](https://lexicon-writer.pages.dev/terms) describen la interfaz local de la app como sin autenticación, de modo que otros programas del mismo equipo podrían conectarse. Las [notas de la beta 8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8) mencionan un control por token añadido, que la versión estable quizá no tenga."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien quiere que sus borradores sigan en local** y acepta un proyecto joven.",
          "**Usuarios de Ollama o LM Studio** que quieren un editor sobre su servidor.",
          "**Quien prueba la extensión** y acepta una beta y un complemento temporal de Firefox."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de las correcciones.** El proyecto publica su propio benchmark, que no hemos reproducido.",
          "**Incidencias abiertas.** Avisos del 24 de diciembre de 2026 describen [errores contiguos fusionados en una sugerencia equivocada](https://github.com/AashishH15/Lexicon/issues/73) y [una primera revisión que puede quedarse colgada](https://github.com/AashishH15/Lexicon/issues/81).",
          "**Google Docs.** Según el sitio, la extensión no lo admite."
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
            "App": "[Cotabby](/es/power-local-llm/cotabby-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Autocompleta en otras apps en lugar de tener editor propio"
          },
          {
            "App": "[GPTLocalhost](/es/power-local-llm/gptlocalhost-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Nivel gratuito / código cerrado",
            "Diferencia principal": "Funciona dentro de Microsoft Word con tu servidor de modelos"
          },
          {
            "App": "[Kerlig](/es/power-local-llm/kerlig-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Escritura y chat con tus claves de API u opciones locales"
          }
        ],
        "note": "Ninguna se ha probado frente a Lexicon."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito tarjeta gráfica?",
            "a": "No. Según el sitio, Lexicon funciona con la CPU y una gráfica acelera las herramientas de IA."
          },
          {
            "q": "¿Puede usar mi servidor de modelos?",
            "a": "Sí, Ollama o LM Studio. El texto enviado a un servidor en otra máquina sale de tu equipo."
          },
          {
            "q": "¿La extensión de Firefox es permanente?",
            "a": "No. Según el README, el archivo .xpi no está firmado y solo sigue activo hasta cerrar Firefox."
          },
          {
            "q": "¿Lexicon es parte de LanguageTool?",
            "a": "No. Los avisos de terceros lo declaran independiente; ejecuta LanguageTool como proceso aparte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Lexicon encaja con quien busca un editor gratuito con corrección en su propio equipo y reescrituras locales opcionales. Pesan los instaladores sin firma, la distancia entre estable y beta y las incidencias abiertas; para la extensión del navegador hoy hace falta la beta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Lexicon](https://lexicon-writer.pages.dev), leído el 25 de diciembre de 2026.",
          "[Política de privacidad](https://lexicon-writer.pages.dev/privacy) y [términos](https://lexicon-writer.pages.dev/terms), del 8 de septiembre de 2026.",
          "[Repositorio de GitHub](https://github.com/AashishH15/Lexicon): README, versiones e incidencias."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Cotabby](/es/power-local-llm/cotabby-review) — autocompletado en todo el Mac.",
          "[Análisis de GPTLocalhost](/es/power-local-llm/gptlocalhost-review) — modelos locales en Word.",
          "[Análisis de Kerlig](/es/power-local-llm/kerlig-review) — asistente de escritura para Mac.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Lexicon: a extensão do navegador exige a versão beta",
    "seoTitle": "Lexicon: a extensão do navegador exige a versão beta",
    "intro": "O Lexicon é um app de escrita gratuito, com licença MIT, para Windows, macOS e Linux, do desenvolvedor Aashish Harishchandre. Segundo o [site oficial](https://lexicon-writer.pages.dev), ele revisa textos no seu computador e pode reescrevê-los com um modelo local. Esta análise se baseia no site, na política de privacidade, nos termos e no repositório do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Lexicon.",
    "metaDescription": "A extensão do Lexicon para Chrome e Firefox não funciona com a v0.10.3 estável. Também: instaladores sem assinatura, sem motor de IA no Windows ARM64.",
    "twitterDescription": "Lexicon: editor gratuito e local. A extensão do navegador exige a beta 0.11.0 e os instaladores não são assinados.",
    "audience": "Quem quer revisar e reescrever sem serviço na nuvem e precisa saber o que cada versão faz.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon análise",
    "targetKeywords": [
      "lexicon análise",
      "lexicon app de escrita",
      "lexicon corretor offline",
      "alternativa ao grammarly lexicon",
      "extensão de navegador lexicon",
      "assistente de escrita local",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Lexicon é um app de escrita gratuito que verifica a gramática no seu computador com um motor LanguageTool incluído e pode reescrever com um modelo local.** **A versão estável e a beta não oferecem o mesmo: escolha antes de instalar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Lexicon funciona offline?",
        "answer": "Segundo o projeto, sim para a revisão: o motor LanguageTool incluído roda localmente. Reescrever exige um modelo baixado ou o seu servidor Ollama ou LM Studio; downloads e checagens de atualização usam a rede.",
        "bullets": [
          "Instaladores para Windows, macOS e Linux no GitHub Releases.",
          "Sem conta e sem assinatura.",
          "A gramática dispensa modelo; a reescrita não."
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
        "label": "Antes de instalar o Lexicon",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Lexicon?",
        "anchor": "what-is-lexicon"
      },
      {
        "label": "Onde obter",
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
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O Lexicon é um editor de código aberto que revisa e reescreve textos no computador em que você escreve."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve no app, ele sublinha os erros e, com um modelo baixado, reformula um trecho sem enviá-lo a servidores de uma empresa."
          }
        ],
        "items": [
          "Manutenção: o commit mais recente é de 25 de dezembro de 2026 e a beta mais nova de 13 de dezembro de 2026; não há alerta de projeto parado.",
          "Versão estável: 0.10.3, lançada em 8 de agosto de 2026.",
          "Beta: a 0.11.0-beta.8 acrescenta, entre outras coisas, verificação por token na interface local e um pacote Flatpak.",
          "Licença: MIT para o código do Lexicon; LanguageTool e os modelos têm licenças próprias.",
          "Autor: Aashish Harishchandre; os termos indicam a lei de Ohio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o Lexicon. Qualidade das correções e velocidade não são avaliadas aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Lexicon",
        "content": "**Veja de qual versão você precisa e conte com instaladores sem assinatura.**",
        "items": [
          "O que a instalação rápida não mostra: segundo o [site](https://lexicon-writer.pages.dev), a extensão para Chrome e Firefox exige a versão 0.11.0-beta.1 ou posterior e não funciona com a v0.10.3 estável.",
          "Limite conhecido: o site informa que as versões Windows x86 e ARM64 não incluem o motor de modelos GGUF; nelas a reescrita exige um servidor próprio.",
          "Atenção: segundo o README, os instaladores do Windows não têm assinatura e os do macOS não são notarizados, então o SmartScreen ou o Gatekeeper podem avisar. A inicialização com o sistema vem ativada por padrão.",
          "Alternativas: [Cotabby](/pt/power-local-llm/cotabby-review), [GPTLocalhost](/pt/power-local-llm/gptlocalhost-review) ou [Kerlig](/pt/power-local-llm/kerlig-review).",
          "O que esta página acrescenta: a diferença entre estável e beta, o estado das assinaturas e os caminhos dos dados juntos."
        ],
        "note": "Lido em 25 de dezembro de 2026; sem teste próprio."
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "O que é o Lexicon?",
        "content": [
          "**O Lexicon é um editor de texto formatado com revisão no próprio texto e ferramentas de IA opcionais para reescrever, mudar o tom e resumir.** Segundo o [README](https://github.com/AashishH15/Lexicon), ele importa Word, Markdown, texto e HTML e exporta PDF, EPUB, DOCX, HTML, Markdown e texto puro.",
          "Há três tamanhos de modelo: Light (MiniCPM5-1B, cerca de 1,15 GB), Standard (Qwen3.5-4B, cerca de 3,01 GB) e Quality (Qwen3.8-27B, cerca de 16,5 GB). Como referência de memória de vídeo, o projeto cita 2 GB, 6 GB e 18 GB e diz que placa de vídeo não é obrigatória."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Lexicon é baixado pelo GitHub Releases; o link “latest” entrega a versão estável.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "Opção": "Estável 0.10.3",
            "Como obter": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest): .exe (x64, ARM64, x86), .dmg (Apple Silicon, Intel), .deb"
          },
          {
            "Opção": "Beta 0.11.0",
            "Como obter": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8), necessária para a extensão"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política de privacidade](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "Os nomes dos arquivos foram lidos nas páginas de versões; a PromptQuorum não baixou nada."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Os itens abaixo vêm do README e do site; nenhum foi testado.**"
        ],
        "items": [
          "**Revisão.** Sublinhados de ortografia e gramática com correção em um clique, dicionário pessoal e nota de legibilidade.",
          "**Deep Proofread.** Uma passagem do LanguageTool e outra de clareza com um modelo local.",
          "**Reescritas.** Versões mais curtas ou formais, resumos, listas e tabelas.",
          "**Express in English.** Transforma em inglês uma ideia curta escrita em outro idioma; exige o modelo Standard ou Quality, ou o seu servidor.",
          "**Idiomas.** A lista no código-fonte inclui português do Brasil e de Portugal; o app avisa que a passagem de IA não foi testada a fundo fora do inglês."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [política de privacidade](https://lexicon-writer.pages.dev/privacy) (datada de 8 de setembro de 2026), os rascunhos ficam no seu aparelho, não há contas nem análise de uso e nada vai para um serviço na nuvem do Lexicon.** A rede serve para checar atualizações, baixar modelos do Hugging Face e pacotes de GPU opcionais do GitHub e para os servidores que você configurar.",
          "Esse texto e os [termos](https://lexicon-writer.pages.dev/terms) descrevem a interface local do app como sem autenticação, ou seja, outros programas no mesmo computador poderiam se conectar. As [notas da beta 8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8) citam uma verificação por token adicionada, que a versão estável talvez não tenha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem quer manter os rascunhos localmente** e aceita um projeto jovem.",
          "**Usuários de Ollama ou LM Studio** que querem um editor ligado ao servidor.",
          "**Quem testa a extensão** e aceita uma beta e um complemento temporário no Firefox."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade das correções.** O projeto publica o próprio benchmark, que não reproduzimos.",
          "**Problemas abertos.** Relatos de 24 de dezembro de 2026 descrevem [erros vizinhos fundidos numa sugestão errada](https://github.com/AashishH15/Lexicon/issues/73) e [uma primeira revisão que pode travar](https://github.com/AashishH15/Lexicon/issues/81).",
          "**Google Docs.** Segundo o site, a extensão não é compatível."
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
            "App": "[Cotabby](/pt/power-local-llm/cotabby-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Completa texto em outros apps em vez de ter editor próprio"
          },
          {
            "App": "[GPTLocalhost](/pt/power-local-llm/gptlocalhost-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Plano grátis / código fechado",
            "Principal diferença": "Funciona dentro do Microsoft Word com seu servidor de modelos"
          },
          {
            "App": "[Kerlig](/pt/power-local-llm/kerlig-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Escrita e chat com suas chaves de API ou opções locais"
          }
        ],
        "note": "Nenhum foi testado contra o Lexicon."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de placa de vídeo?",
            "a": "Não. Segundo o site, o Lexicon roda na CPU e a placa acelera as ferramentas de IA."
          },
          {
            "q": "Ele usa o meu servidor de modelos?",
            "a": "Sim, Ollama ou LM Studio. Texto enviado a um servidor em outra máquina sai do seu computador."
          },
          {
            "q": "A extensão do Firefox é permanente?",
            "a": "Não. Segundo o README, o .xpi não é assinado e fica ativo só até o Firefox fechar."
          },
          {
            "q": "O Lexicon faz parte do LanguageTool?",
            "a": "Não. Os avisos de terceiros dizem que ele é independente e executa o LanguageTool como processo separado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Lexicon serve a quem quer um editor gratuito com revisão no próprio computador e reescritas locais opcionais. Pesam os instaladores sem assinatura, a distância entre estável e beta e os problemas relatados; para a extensão do navegador, hoje é preciso a beta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Lexicon](https://lexicon-writer.pages.dev), lido em 25 de dezembro de 2026.",
          "[Política de privacidade](https://lexicon-writer.pages.dev/privacy) e [termos](https://lexicon-writer.pages.dev/terms), de 8 de setembro de 2026.",
          "[Repositório no GitHub](https://github.com/AashishH15/Lexicon): README, versões e problemas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Cotabby](/pt/power-local-llm/cotabby-review) — preenchimento em todo o Mac.",
          "[Análise do GPTLocalhost](/pt/power-local-llm/gptlocalhost-review) — modelos locais no Word.",
          "[Análise do Kerlig](/pt/power-local-llm/kerlig-review) — assistente de escrita para Mac.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Lexiconレビュー：ブラウザ拡張にはベータ版が必要",
    "seoTitle": "Lexiconレビュー：ブラウザ拡張にはベータ版が必要",
    "intro": "Lexiconは開発者Aashish Harishchandre氏による、MITライセンスの無料ライティングアプリ（Windows、macOS、Linux対応）です。[公式サイト](https://lexicon-writer.pages.dev)によると、文章の校正は手元のパソコンで行われ、ローカルモデルで書き換えもできます。本記事は公式サイト、プライバシーポリシー、利用規約、GitHubリポジトリを2026年12月25日に読んでまとめたもので、PromptQuorumはLexiconをインストールもテストもしていません。",
    "metaDescription": "LexiconのChrome・Firefox拡張は安定版v0.10.3では動きません。インストーラーは未署名で、Windows ARM64版には内蔵AIエンジンがありません。導入前の確認点を整理します。",
    "twitterDescription": "Lexicon：無料のローカル校正アプリ。ブラウザ拡張には0.11.0ベータが必要で、インストーラーは未署名です。",
    "audience": "クラウドに文章を送らずに校正や書き換えをしたい方、版ごとの違いを知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon レビュー",
    "targetKeywords": [
      "lexicon レビュー",
      "lexicon 校正アプリ",
      "lexicon オフライン 文法チェック",
      "grammarly 代替 無料",
      "lexicon ブラウザ拡張",
      "ローカル ライティング支援",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexiconは、同梱のLanguageToolエンジンで手元のパソコン上の文法を確認し、ローカルモデルで書き換えもできる無料のデスクトップアプリです。** **安定版とベータ版では使える機能が違うため、インストール前に版を選んでください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Lexiconはオフラインで使えますか？",
        "answer": "開発元によると校正はオフラインで可能です。同梱のLanguageToolはローカルで動きます。書き換えにはダウンロードしたモデルか自前のOllama・LM Studioサーバーが必要で、モデル取得と更新確認は通信します。",
        "bullets": [
          "Windows、macOS、LinuxのインストーラーをGitHub Releasesで配布。",
          "アカウントも定期購読も不要。",
          "文法チェックはモデル不要、書き換えは必要。"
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
        "label": "Lexiconをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Lexiconとは",
        "anchor": "what-is-lexicon"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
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
            "text": "Lexiconは、書いているパソコン上で文章を校正・書き換えするオープンソースのエディタです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリに文章を書くと誤りに下線が付き、モデルを入れれば企業のサーバーに送らずに言い換えもできます。"
          }
        ],
        "items": [
          "更新状況：最新コミットは2026年12月25日、最新ベータは2026年12月13日で、放置の警告はありません。",
          "安定版：2026年8月8日公開の0.10.3。",
          "ベータ版：0.11.0-beta.8ではローカル接続口のトークン認証やFlatpak版などが追加されています。",
          "ライセンス：Lexicon独自のコードはMIT。LanguageToolと各モデルは別ライセンスです。",
          "開発者：Aashish Harishchandre氏。規約はオハイオ州法を準拠法としています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLexiconをインストール・実行・計測していません。校正の質と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Lexiconをインストールする前に",
        "content": "**必要な版を確認し、インストーラーが未署名である点を理解してください。**",
        "items": [
          "手早い導入では気づきにくい点：[公式サイト](https://lexicon-writer.pages.dev)によると、Chrome・Firefox拡張には0.11.0-beta.1以降が必要で、安定版v0.10.3では動きません。",
          "制限：公式サイトによると、Windowsのx86版とARM64版には内蔵のGGUFモデルエンジンがなく、AIの書き換えには自前のサーバーが必要です。",
          "注意：READMEによるとWindows版はコード署名がなく、macOS版は公証されていないため、SmartScreenやGatekeeperが警告する場合があります。OS起動時の自動起動も初期設定で有効です。",
          "代替候補：[Cotabby](/ja/power-local-llm/cotabby-review)、[GPTLocalhost](/ja/power-local-llm/gptlocalhost-review)、[Kerlig](/ja/power-local-llm/kerlig-review)。",
          "本ページで分かること：安定版とベータ版の違い、署名の状況、データの経路。"
        ],
        "note": "2026年12月25日に確認。実機テストはしていません。"
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "Lexiconとは",
        "content": [
          "**Lexiconは、本文中の校正と、書き換え・文体変更・要約の任意のAI機能を備えたリッチテキストエディタです。** [README](https://github.com/AashishH15/Lexicon)によると、Word、Markdown、テキスト、HTMLを読み込み、PDF、EPUB、DOCX、HTML、Markdown、テキストで書き出せます。",
          "モデルは3段階です。Light（MiniCPM5-1B、約1.15 GB）、Standard（Qwen3.5-4B、約3.01 GB）、Quality（Qwen3.8-27B、約16.5 GB）。ビデオメモリの目安は2 GB、6 GB、18 GBで、GPUは必須ではないとされています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**LexiconはGitHub Releasesから入手します。「latest」のリンク先は安定版です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "項目": "安定版 0.10.3",
            "入手方法": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest)：.exe（x64、ARM64、x86）、.dmg（Apple Silicon、Intel）、.deb"
          },
          {
            "項目": "ベータ版 0.11.0",
            "入手方法": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8)（ブラウザ拡張に必要）"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[プライバシーポリシー](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "ファイル名はリリースページで確認しました。PromptQuorumはダウンロードしていません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はREADMEと公式サイトの記載で、動作確認はしていません。**"
        ],
        "items": [
          "**校正。** 綴りと文法の下線、ワンクリック修正、個人辞書、読みやすさの指標。",
          "**Deep Proofread。** LanguageToolの確認後、ローカルモデルで分かりやすさを確認します。",
          "**書き換え。** 短文化や丁寧な言い回し、要約、箇条書き、表への変換。",
          "**Express in English。** 日本語などで書いた短い考えを英語にします。StandardかQualityのモデル、または自前のサーバーが必要です。",
          "**日本語対応。** ソースコードの言語一覧には日本語（ja）があります。ただしアプリは、英語以外のAI校正は十分に検証されていないと表示します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年9月8日付の[プライバシーポリシー](https://lexicon-writer.pages.dev/privacy)によると、下書きは端末内に保存され、アカウントも解析ツールもなく、Lexiconのクラウドには送られません。** 通信が起こるのは更新確認、Hugging Faceからのモデル取得、任意のGPUパックの取得、利用者が設定したサーバーへの接続です。",
          "同ポリシーと[利用規約](https://lexicon-writer.pages.dev/terms)は、アプリのローカル接続口を認証なしと説明しています。同じパソコンの他のソフトが接続できる可能性があります。[ベータ8の変更点](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8)にはトークン認証の追加があり、安定版にはない可能性があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の説明です。PromptQuorumは通信の調査もコードの監査もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**下書きを手元に置きたい方**で、新しいプロジェクトを許容できる方。",
          "**OllamaやLM Studioの利用者**で、サーバーを使うエディタが欲しい方。",
          "**拡張機能を試したい方**で、ベータ版とFirefoxの一時アドオンを受け入れられる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**校正の質。** 開発元は独自ベンチマークを公開していますが、再現はしていません。",
          "**未解決の報告。** 2026年12月24日には、[隣り合う誤りがまとめられ誤った提案になる件](https://github.com/AashishH15/Lexicon/issues/73)と[初回の校正が止まる場合がある件](https://github.com/AashishH15/Lexicon/issues/81)が投稿されています。",
          "**Google Docs。** 公式サイトによると拡張機能は非対応です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Cotabby](/ja/power-local-llm/cotabby-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "無料 / AGPL-3.0",
            "主な違い": "専用エディタではなく他アプリ上で入力補完"
          },
          {
            "アプリ": "[GPTLocalhost](/ja/power-local-llm/gptlocalhost-review)",
            "対応環境": "Mac、Windows",
            "価格・ライセンス": "無料枠あり / 非公開コード",
            "主な違い": "Microsoft Word内で自前のモデルサーバーを利用"
          },
          {
            "アプリ": "[Kerlig](/ja/power-local-llm/kerlig-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "有料 / 非公開コード",
            "主な違い": "APIキーやローカル接続で使う文章・チャットアプリ"
          }
        ],
        "note": "いずれもLexiconとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GPUは必要ですか？",
            "a": "いいえ。公式サイトによるとCPUで動き、GPUがあればAI機能が速くなります。"
          },
          {
            "q": "自分のモデルサーバーを使えますか？",
            "a": "OllamaとLM Studioに対応します。別の端末のサーバーへ送る文章は手元のパソコンから出ます。"
          },
          {
            "q": "Firefox拡張は常用できますか？",
            "a": "READMEによると.xpiは未署名で、Firefoxを閉じるまでの一時的な追加です。"
          },
          {
            "q": "LexiconはLanguageToolの製品ですか？",
            "a": "いいえ。第三者ライセンス表記では独立したプロジェクトで、LanguageToolを別プロセスとして起動します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Lexiconは、手元で校正でき、任意でローカル書き換えも使える無料エディタを探す方に向きます。未署名のインストーラー、安定版とベータ版の差、未解決の不具合報告は考慮してください。ブラウザ拡張には現状ベータ版が必要です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Lexicon公式サイト](https://lexicon-writer.pages.dev)（2026年12月25日確認）。",
          "[プライバシーポリシー](https://lexicon-writer.pages.dev/privacy)と[利用規約](https://lexicon-writer.pages.dev/terms)（2026年9月8日付）。",
          "[GitHubリポジトリ](https://github.com/AashishH15/Lexicon)のREADME、リリース、Issue。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Cotabbyレビュー](/ja/power-local-llm/cotabby-review) — Mac全体の入力補完。",
          "[GPTLocalhostレビュー](/ja/power-local-llm/gptlocalhost-review) — Wordでローカルモデル。",
          "[Kerligレビュー](/ja/power-local-llm/kerlig-review) — Mac向け文章支援。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "Lexicon 评测：浏览器扩展需要测试版才能使用",
    "seoTitle": "Lexicon 评测：浏览器扩展需要测试版才能使用",
    "intro": "Lexicon 是开发者 Aashish Harishchandre 推出的免费写作应用，采用 MIT 许可证，支持 Windows、macOS 和 Linux。据[官方网站](https://lexicon-writer.pages.dev)介绍，它在你的电脑上校对文字，也可用本地模型改写。本文依据官网、隐私政策、服务条款和 GitHub 仓库（2026年12月25日查阅）整理；PromptQuorum 未安装或测试过 Lexicon。",
    "metaDescription": "Lexicon 的 Chrome 和 Firefox 扩展无法配合稳定版 v0.10.3 使用。安装包未签名，Windows ARM64 和 32 位版本没有内置 AI 引擎。安装前请先确认版本。",
    "twitterDescription": "Lexicon：免费的本地写作应用。浏览器扩展需要 0.11.0 测试版，安装包未签名。",
    "audience": "希望不借助云服务就能校对和改写、并想弄清各版本差别的写作者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon 评测",
    "targetKeywords": [
      "lexicon 评测",
      "lexicon 写作软件",
      "lexicon 离线语法检查",
      "grammarly 免费替代",
      "lexicon 浏览器扩展",
      "本地写作助手",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexicon 是一款免费桌面写作应用，用内置的 LanguageTool 引擎在本机检查语法，也可用本地模型改写文字。** **稳定版与测试版功能不同，安装前请先选好版本。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Lexicon 能离线使用吗？",
        "answer": "项目方称校对可以离线：内置的 LanguageTool 在本机运行。改写需要下载模型，或连接你自己的 Ollama、LM Studio 服务器；下载模型和检查更新会联网。",
        "bullets": [
          "GitHub Releases 提供 Windows、macOS、Linux 安装包。",
          "无需账号，无订阅费。",
          "语法检查不需要模型，改写需要。"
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
        "label": "安装 Lexicon 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Lexicon 是什么？",
        "anchor": "what-is-lexicon"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中说明的功能",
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
            "text": "Lexicon 是一款开源编辑器，在你写作的电脑上完成校对和改写。"
          },
          {
            "type": "plain-terms",
            "text": "你在应用里写作，它标出错误；下载模型后还能改写段落，内容不必发给某家公司的服务器。"
          }
        ],
        "items": [
          "维护情况：最新提交为2026年12月25日，最新测试版为2026年12月13日，无停更警告。",
          "稳定版：0.10.3，2026年8月8日发布。",
          "测试版：0.11.0-beta.8 增加了本地接口令牌校验、Flatpak 包等。",
          "许可证：Lexicon 自有代码为 MIT；LanguageTool 和模型文件另有许可。",
          "作者：Aashish Harishchandre；条款约定适用俄亥俄州法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装、运行或测量 Lexicon，本文不评价校对质量和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Lexicon 之前",
        "content": "**先确认需要哪个版本，并接受安装包没有签名。**",
        "items": [
          "快速安装时容易忽略：据[官网](https://lexicon-writer.pages.dev)，Chrome 和 Firefox 扩展需要桌面端 0.11.0-beta.1 或更新版本，稳定版 v0.10.3 无法使用。",
          "已知限制：官网称 Windows x86 和 ARM64 版本不含内置 GGUF 模型引擎，AI 改写需自备服务器。",
          "注意：据 README，Windows 版未做代码签名，macOS 版未经公证，SmartScreen 或 Gatekeeper 可能提示风险；安装版默认开机自启。",
          "替代方案：[Cotabby](/zh/power-local-llm/cotabby-review)、[GPTLocalhost](/zh/power-local-llm/gptlocalhost-review)、[Kerlig](/zh/power-local-llm/kerlig-review)。",
          "本页补充：稳定版与测试版的区别、签名状态和数据去向。"
        ],
        "note": "2026年12月25日查阅，未做实测。"
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "Lexicon 是什么？",
        "content": [
          "**Lexicon 是富文本编辑器，带行内校对，以及改写、调整语气、总结等可选 AI 工具。** 据 [README](https://github.com/AashishH15/Lexicon)，它可导入 Word、Markdown、文本和 HTML，导出 PDF、EPUB、DOCX、HTML、Markdown 和纯文本。",
          "项目提供三档模型：Light（MiniCPM5-1B，约 1.15 GB）、Standard（Qwen3.5-4B，约 3.01 GB）、Quality（Qwen3.8-27B，约 16.5 GB）。显存参考值分别为 2 GB、6 GB、18 GB，项目称显卡并非必需。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Lexicon 从 GitHub Releases 下载，“latest”链接指向稳定版。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "项目": "稳定版 0.10.3",
            "获取方式": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest)：.exe（x64、ARM64、x86）、.dmg（Apple Silicon、Intel）、.deb"
          },
          {
            "项目": "测试版 0.11.0",
            "获取方式": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8)，浏览器扩展需要"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          },
          {
            "项目": "隐私",
            "获取方式": "[隐私政策](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "文件名取自发布页面，PromptQuorum 未下载。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中说明的功能",
        "content": [
          "**以下内容来自 README 和官网，均未经测试。**"
        ],
        "items": [
          "**校对。** 拼写和语法下划线、一键修正、个人词典和可读性评分。",
          "**Deep Proofread。** 先用 LanguageTool 检查，再用本地模型检查表达清晰度。",
          "**改写。** 更简洁或更正式的版本、摘要、列表和表格。",
          "**Express in English。** 把用其他语言写的简短想法转成英文，需要 Standard 或 Quality 模型，或自有服务器。",
          "**语言。** 源码中的语言列表包含简体中文；应用会提示英语以外的 AI 校对尚未充分测试。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据2026年9月8日的[隐私政策](https://lexicon-writer.pages.dev/privacy)，草稿保存在本机，没有账号和使用分析，内容不会发往 Lexicon 云服务。** 联网场景包括检查更新、从 Hugging Face 下载模型、从 GitHub 下载可选 GPU 组件，以及你自行配置的服务器。",
          "该政策和[服务条款](https://lexicon-writer.pages.dev/terms)称应用的本地接口没有身份验证，同一台电脑上的其他软件可能可以连接。[测试版 8 说明](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8)列出了新增的令牌校验，稳定版可能没有。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**希望草稿留在本机**、能接受新项目的写作者。",
          "**Ollama 或 LM Studio 用户**，想在现有服务器上配一个编辑器。",
          "**愿意试用扩展**、接受测试版和 Firefox 临时附加组件的人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**校对质量。** 项目公布了自家基准测试，我们未复现。",
          "**未解决问题。** 2026年12月24日的报告包括[相邻错误被合并成错误建议](https://github.com/AashishH15/Lexicon/issues/73)和[首次校对可能卡住](https://github.com/AashishH15/Lexicon/issues/81)。",
          "**Google Docs。** 官网称扩展暂不支持。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Cotabby](/zh/power-local-llm/cotabby-review)",
            "平台": "Mac",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "在其他应用中自动补全，没有自带编辑器"
          },
          {
            "应用": "[GPTLocalhost](/zh/power-local-llm/gptlocalhost-review)",
            "平台": "Mac、Windows",
            "价格 / 许可证": "有免费档 / 闭源",
            "主要区别": "在 Microsoft Word 中连接自有模型服务器"
          },
          {
            "应用": "[Kerlig](/zh/power-local-llm/kerlig-review)",
            "平台": "Mac",
            "价格 / 许可证": "付费 / 闭源",
            "主要区别": "用自有 API 密钥或本地选项的写作与聊天应用"
          }
        ],
        "note": "以上产品均未与 Lexicon 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要显卡吗？",
            "a": "不需要。官网称可用 CPU 运行，显卡会让 AI 工具更快。"
          },
          {
            "q": "能用我自己的模型服务器吗？",
            "a": "可以，支持 Ollama 和 LM Studio。发往其他机器上服务器的文字会离开本机。"
          },
          {
            "q": "Firefox 扩展能长期安装吗？",
            "a": "不能。README 称 .xpi 未签名，只在关闭 Firefox 前有效。"
          },
          {
            "q": "Lexicon 是 LanguageTool 的产品吗？",
            "a": "不是。第三方声明称其为独立项目，把 LanguageTool 作为单独进程运行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Lexicon 适合想要免费编辑器、在本机校对并可选本地改写的写作者。需权衡未签名安装包、稳定版与测试版的差距和未解决的问题；浏览器扩展目前必须用测试版。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Lexicon 官网](https://lexicon-writer.pages.dev)，2026年12月25日查阅。",
          "[隐私政策](https://lexicon-writer.pages.dev/privacy)与[服务条款](https://lexicon-writer.pages.dev/terms)，日期为2026年9月8日。",
          "[GitHub 仓库](https://github.com/AashishH15/Lexicon)：README、发布与问题。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Cotabby 评测](/zh/power-local-llm/cotabby-review) — Mac 全局自动补全。",
          "[GPTLocalhost 评测](/zh/power-local-llm/gptlocalhost-review) — 在 Word 中用本地模型。",
          "[Kerlig 评测](/zh/power-local-llm/kerlig-review) — Mac 写作助手。",
          "[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具目录。"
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
    "title": "مراجعة Lexicon: إضافة المتصفح تتطلب النسخة التجريبية",
    "seoTitle": "مراجعة Lexicon: إضافة المتصفح تتطلب النسخة التجريبية",
    "intro": "Lexicon تطبيق كتابة مجاني برخصة MIT لأنظمة Windows وmacOS وLinux من المطوّر Aashish Harishchandre. وفق [الموقع الرسمي](https://lexicon-writer.pages.dev) يدقّق النصوص على حاسوبك ويمكنه إعادة صياغتها بنموذج محلي. تستند هذه المراجعة إلى الموقع وسياسة الخصوصية والشروط ومستودع GitHub كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "إضافة Lexicon لمتصفحي Chrome وFirefox لا تعمل مع الإصدار المستقر v0.10.3، والمثبّتات غير موقّعة، ولا يوجد محرك AI مدمج على Windows ARM64.",
    "twitterDescription": "Lexicon: محرر مجاني محلي. إضافة المتصفح تحتاج النسخة التجريبية 0.11.0 والمثبّتات غير موقّعة.",
    "audience": "من يريد التدقيق وإعادة الصياغة دون خدمة سحابية ويريد معرفة ما يقدمه كل إصدار.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Lexicon",
    "targetKeywords": [
      "مراجعة lexicon",
      "تطبيق الكتابة lexicon",
      "مدقق نحوي دون اتصال",
      "بديل grammarly مجاني",
      "إضافة متصفح lexicon",
      "مساعد كتابة محلي",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexicon تطبيق كتابة مجاني لسطح المكتب يدقّق القواعد على حاسوبك بمحرك LanguageTool المدمج ويمكنه إعادة الصياغة بنموذج محلي.** **ميزات الإصدار المستقر تختلف عن التجريبي، فاختر قبل التثبيت.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Lexicon دون إنترنت؟",
        "answer": "بحسب المشروع، نعم للتدقيق: محرك LanguageTool المرفق يعمل محليًا. أما إعادة الصياغة فتحتاج نموذجًا منزّلًا أو خادم Ollama أو LM Studio خاصًا بك، ويستخدم تنزيل النماذج وفحص التحديثات الشبكة.",
        "bullets": [
          "مثبّتات Windows وmacOS وLinux في GitHub Releases.",
          "لا حساب ولا اشتراك.",
          "التدقيق لا يحتاج نموذجًا، وإعادة الصياغة تحتاجه."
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
        "label": "قبل تثبيت Lexicon",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Lexicon؟",
        "anchor": "what-is-lexicon"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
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
            "text": "Lexicon محرر مفتوح المصدر يدقّق النصوص ويعيد صياغتها على الحاسوب الذي تكتب عليه."
          },
          {
            "type": "plain-terms",
            "text": "تكتب في التطبيق فيضع خطًا تحت الأخطاء، ومع نموذج منزّل يعيد صياغة فقرة دون إرسالها إلى خوادم شركة."
          }
        ],
        "items": [
          "الصيانة: أحدث تعديل بتاريخ 25 ديسمبر 2026 وأحدث نسخة تجريبية بتاريخ 13 ديسمبر 2026، فلا تحذير من توقف المشروع.",
          "الإصدار المستقر: 0.10.3 الصادر في 8 أغسطس 2026.",
          "التجريبي: تضيف 0.11.0-beta.8 التحقق برمز للواجهة المحلية وحزمة Flatpak وغير ذلك.",
          "الترخيص: MIT لشيفرة Lexicon؛ ولمحرك LanguageTool وملفات النماذج تراخيصها.",
          "المطوّر: Aashish Harishchandre، وتنص الشروط على قانون ولاية أوهايو."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق Lexicon ولم تشغّله أو تقِس أداءه، ولا تقيّم هنا جودة التصحيح أو السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Lexicon",
        "content": "**حدّد الإصدار الذي تحتاجه وتوقّع مثبّتات غير موقّعة.**",
        "items": [
          "ما لا يظهر في التثبيت السريع: بحسب [الموقع](https://lexicon-writer.pages.dev) تحتاج إضافة Chrome وFirefox إلى الإصدار 0.11.0-beta.1 أو أحدث ولا تعمل مع v0.10.3 المستقر.",
          "قيد معروف: يذكر الموقع أن نسختي Windows لمعماريتي x86 وARM64 لا تتضمنان محرك نماذج GGUF، فتحتاج إعادة الصياغة فيهما إلى خادمك.",
          "انتبه: بحسب README مثبّتات Windows غير موقّعة وإصدارات macOS غير موثقة لدى Apple، وقد يحذّر SmartScreen أو Gatekeeper. كما يُفعَّل التشغيل مع بدء النظام افتراضيًا.",
          "البدائل: [Cotabby](/ar/power-local-llm/cotabby-review) أو [GPTLocalhost](/ar/power-local-llm/gptlocalhost-review) أو [Kerlig](/ar/power-local-llm/kerlig-review).",
          "ما تضيفه هذه الصفحة: الفرق بين المستقر والتجريبي وحالة التوقيع ومسارات البيانات في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026 دون اختبار عملي."
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "ما هو Lexicon؟",
        "content": [
          "**Lexicon محرر نصوص منسقة مع تدقيق داخل النص وأدوات ذكاء اصطناعي اختيارية لإعادة الصياغة وتغيير النبرة والتلخيص.** وفق [README](https://github.com/AashishH15/Lexicon) يستورد ملفات Word وMarkdown والنص وHTML ويصدّر PDF وEPUB وDOCX وHTML وMarkdown ونصًا عاديًا.",
          "يقدم ثلاثة أحجام من النماذج: Light (‏MiniCPM5-1B نحو 1.15 GB) وStandard (‏Qwen3.5-4B نحو 3.01 GB) وQuality (‏Qwen3.8-27B نحو 16.5 GB). والقيم التقريبية لذاكرة الرسوميات 2 و6 و18 GB، ويقول المشروع إن البطاقة غير ضرورية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**يُنزَّل Lexicon من GitHub Releases، ويقود رابط latest إلى الإصدار المستقر.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "الخيار": "المستقر 0.10.3",
            "كيفية الحصول عليه": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest): ‏.exe (x64, ARM64, x86) و.dmg (Apple Silicon, Intel) و.deb"
          },
          {
            "الخيار": "التجريبي 0.11.0",
            "كيفية الحصول عليه": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8) اللازم لإضافة المتصفح"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني"
          },
          {
            "الخيار": "الخصوصية",
            "كيفية الحصول عليه": "[سياسة الخصوصية](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "قُرئت أسماء الملفات من صفحات الإصدارات ولم تنزّلها PromptQuorum."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**ما يلي مأخوذ من README والموقع ولم يُختبر.**"
        ],
        "items": [
          "**التدقيق.** خطوط تحت أخطاء الإملاء والقواعد مع تصحيح بنقرة وقاموس شخصي ومؤشر لسهولة القراءة.",
          "**Deep Proofread.** فحص بمحرك LanguageTool ثم فحص للوضوح بنموذج محلي.",
          "**إعادة الصياغة.** نسخ أقصر أو أكثر رسمية وملخصات وقوائم وجداول.",
          "**Express in English.** يحوّل فكرة قصيرة مكتوبة بلغة أخرى إلى الإنجليزية ويحتاج نموذج Standard أو Quality أو خادمك.",
          "**اللغة العربية.** تتضمن قائمة اللغات في الشيفرة اللغة العربية، وينبّه التطبيق إلى أن فحص الذكاء الاصطناعي لم يُختبر جيدًا خارج الإنجليزية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق [سياسة الخصوصية](https://lexicon-writer.pages.dev/privacy) المؤرخة في 8 سبتمبر 2026 تبقى المسودات على جهازك ولا توجد حسابات ولا تحليلات ولا يُرسل شيء إلى خدمة سحابية لـ Lexicon.** وتُستخدم الشبكة لفحص التحديثات وتنزيل النماذج من Hugging Face وحزم المعالج الرسومي الاختيارية من GitHub والخوادم التي تضبطها أنت.",
          "تصف هذه السياسة و[الشروط](https://lexicon-writer.pages.dev/terms) واجهة التطبيق المحلية بأنها دون مصادقة، أي قد تتصل بها برامج أخرى على الحاسوب نفسه. وتذكر [ملاحظات التجريبي 8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8) إضافة تحقق برمز قد لا يتوفر في المستقر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يريد بقاء مسوداته محليًا** ويقبل مشروعًا حديثًا.",
          "**مستخدمو Ollama أو LM Studio** الراغبون في محرر فوق خادمهم.",
          "**مجرّبو الإضافة** ممن يقبلون نسخة تجريبية وإضافة Firefox مؤقتة."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة التصحيح.** ينشر المشروع قياساته الخاصة ولم نكررها.",
          "**بلاغات مفتوحة.** بلاغات بتاريخ 24 ديسمبر 2026 تصف [دمج خطأين متجاورين في اقتراح خاطئ](https://github.com/AashishH15/Lexicon/issues/73) و[تعليق أول عملية تدقيق أحيانًا](https://github.com/AashishH15/Lexicon/issues/81).",
          "**Google Docs.** يذكر الموقع أن الإضافة لا تدعمه."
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
            "التطبيق": "[Cotabby](/ar/power-local-llm/cotabby-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "يكمل الكتابة في تطبيقات أخرى دون محرر خاص"
          },
          {
            "التطبيق": "[GPTLocalhost](/ar/power-local-llm/gptlocalhost-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "فئة مجانية / مغلق المصدر",
            "الفرق الأساسي": "يعمل داخل Microsoft Word مع خادم نماذجك"
          },
          {
            "التطبيق": "[Kerlig](/ar/power-local-llm/kerlig-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الأساسي": "تطبيق كتابة ودردشة بمفاتيح API أو خيارات محلية"
          }
        ],
        "note": "لم يُختبر أي منها مقابل Lexicon."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى بطاقة رسوميات؟",
            "a": "لا. يقول الموقع إنه يعمل على المعالج وإن البطاقة تسرّع أدوات الذكاء الاصطناعي."
          },
          {
            "q": "هل يمكنه استخدام خادم النماذج الخاص بي؟",
            "a": "نعم، Ollama أو LM Studio. والنص المرسل إلى خادم على جهاز آخر يغادر حاسوبك."
          },
          {
            "q": "هل إضافة Firefox دائمة؟",
            "a": "لا. بحسب README ملف .xpi غير موقّع ويبقى فعالًا حتى إغلاق Firefox فقط."
          },
          {
            "q": "هل Lexicon جزء من LanguageTool؟",
            "a": "لا. تقول إشعارات الأطراف الثالثة إنه مستقل ويشغّل LanguageTool كعملية منفصلة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Lexicon من يريد محررًا مجانيًا بتدقيق على جهازه وإعادة صياغة محلية اختيارية. ضع في الحسبان المثبّتات غير الموقّعة والفارق بين المستقر والتجريبي والبلاغات المفتوحة؛ وإضافة المتصفح تحتاج حاليًا إلى النسخة التجريبية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Lexicon](https://lexicon-writer.pages.dev)، قُرئ في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://lexicon-writer.pages.dev/privacy) و[الشروط](https://lexicon-writer.pages.dev/terms) بتاريخ 8 سبتمبر 2026.",
          "[مستودع GitHub](https://github.com/AashishH15/Lexicon): README والإصدارات والبلاغات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Cotabby](/ar/power-local-llm/cotabby-review) — إكمال تلقائي على Mac.",
          "[مراجعة GPTLocalhost](/ar/power-local-llm/gptlocalhost-review) — نماذج محلية داخل Word.",
          "[مراجعة Kerlig](/ar/power-local-llm/kerlig-review) — مساعد كتابة لنظام Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Lexicon 리뷰: 브라우저 확장은 베타가 필요합니다",
    "seoTitle": "Lexicon 리뷰: 브라우저 확장은 베타가 필요합니다",
    "intro": "Lexicon은 개발자 Aashish Harishchandre가 만든 MIT 라이선스의 무료 글쓰기 앱으로 Windows, macOS, Linux를 지원합니다. [공식 사이트](https://lexicon-writer.pages.dev)에 따르면 컴퓨터 안에서 글을 교정하고 로컬 모델로 다시 쓸 수 있습니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 사이트, 개인정보 처리방침, 약관, GitHub 저장소를 바탕으로 하며 PromptQuorum은 Lexicon을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Lexicon의 Chrome·Firefox 확장은 안정 버전 v0.10.3에서 작동하지 않습니다. 설치 파일은 서명이 없고 Windows ARM64와 32비트 버전에는 내장 AI 엔진이 없습니다.",
    "twitterDescription": "Lexicon: 무료 로컬 글쓰기 앱. 브라우저 확장은 0.11.0 베타가 필요하고 설치 파일은 서명이 없습니다.",
    "audience": "클라우드 없이 교정과 다시 쓰기를 원하고 버전별 차이를 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Lexicon 리뷰",
    "targetKeywords": [
      "lexicon 리뷰",
      "lexicon 글쓰기 앱",
      "lexicon 오프라인 문법 검사",
      "grammarly 무료 대안",
      "lexicon 브라우저 확장",
      "로컬 글쓰기 도우미",
      "lexicon ollama"
    ],
    "current_models_mentioned": [
      "MiniCPM5-1B",
      "Qwen3.5-4B",
      "Qwen3.8-27B"
    ],
    "current_hardware_mentioned": [
      "Windows",
      "macOS",
      "Linux",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Lexicon은 내장 LanguageTool 엔진으로 컴퓨터에서 문법을 검사하고 로컬 모델로 글을 다시 쓸 수 있는 무료 데스크톱 앱입니다.** **안정 버전과 베타의 기능이 다르므로 설치 전에 버전을 고르십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Lexicon은 오프라인에서 작동합니까?",
        "answer": "프로젝트에 따르면 교정은 가능합니다. 함께 제공되는 LanguageTool 엔진이 로컬에서 실행됩니다. 다시 쓰기는 내려받은 모델이나 본인의 Ollama·LM Studio 서버가 필요하며, 모델 내려받기와 업데이트 확인은 네트워크를 사용합니다.",
        "bullets": [
          "GitHub Releases에서 Windows, macOS, Linux 설치 파일 제공.",
          "계정과 구독이 없습니다.",
          "문법 검사는 모델이 필요 없고 다시 쓰기는 필요합니다."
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
        "label": "Lexicon 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Lexicon란 무엇입니까?",
        "anchor": "what-is-lexicon"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 설명된 기능",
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
            "text": "Lexicon은 글을 쓰는 컴퓨터에서 교정과 다시 쓰기를 하는 오픈소스 편집기입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱에서 글을 쓰면 오류에 밑줄이 표시되고, 모델을 받으면 회사 서버로 보내지 않고 문단을 바꿔 쓸 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 최신 커밋은 2026년 12월 25일, 최신 베타는 2026년 12월 13일이며 방치 경고는 해당되지 않습니다.",
          "안정 버전: 2026년 8월 8일에 나온 0.10.3.",
          "베타: 0.11.0-beta.8은 로컬 인터페이스 토큰 확인과 Flatpak 패키지 등을 추가했습니다.",
          "라이선스: Lexicon 자체 코드는 MIT이며 LanguageTool과 모델 파일은 별도 라이선스입니다.",
          "개발자: Aashish Harishchandre이며 약관은 오하이오주 법을 따릅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Lexicon을 설치, 실행, 측정하지 않았으며 교정 품질과 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Lexicon 설치 전에 확인할 점",
        "content": "**필요한 버전을 확인하고 설치 파일에 서명이 없다는 점을 알아 두십시오.**",
        "items": [
          "빠른 설치에서 놓치기 쉬운 점: [공식 사이트](https://lexicon-writer.pages.dev)에 따르면 Chrome·Firefox 확장은 0.11.0-beta.1 이상이 필요하며 안정 버전 v0.10.3에서는 작동하지 않습니다.",
          "알려진 제한: 사이트에 따르면 Windows x86 및 ARM64 버전에는 내장 GGUF 모델 엔진이 없어 AI 다시 쓰기에는 별도 서버가 필요합니다.",
          "주의: README에 따르면 Windows 빌드는 코드 서명이 없고 macOS 빌드는 공증되지 않아 SmartScreen이나 Gatekeeper가 경고할 수 있습니다. 운영체제 시작 시 자동 실행도 기본으로 켜집니다.",
          "대안: [Cotabby](/ko/power-local-llm/cotabby-review), [GPTLocalhost](/ko/power-local-llm/gptlocalhost-review), [Kerlig](/ko/power-local-llm/kerlig-review).",
          "이 페이지의 정리: 안정 버전과 베타의 차이, 서명 상태, 데이터 경로."
        ],
        "note": "2026년 12월 25일 확인, 직접 시험 없음."
      },
      "overview": {
        "id": "what-is-lexicon",
        "title": "Lexicon란 무엇입니까?",
        "content": [
          "**Lexicon은 본문 교정과 다시 쓰기, 어조 변경, 요약 같은 선택형 AI 도구를 갖춘 서식 편집기입니다.** [README](https://github.com/AashishH15/Lexicon)에 따르면 Word, Markdown, 텍스트, HTML을 가져오고 PDF, EPUB, DOCX, HTML, Markdown, 일반 텍스트로 내보냅니다.",
          "모델은 세 가지입니다. Light(MiniCPM5-1B, 약 1.15 GB), Standard(Qwen3.5-4B, 약 3.01 GB), Quality(Qwen3.8-27B, 약 16.5 GB). 비디오 메모리 기준은 대략 2 GB, 6 GB, 18 GB이며 그래픽 카드는 필수가 아니라고 안내합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Lexicon은 GitHub Releases에서 내려받으며 latest 링크는 안정 버전입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[lexicon-writer.pages.dev](https://lexicon-writer.pages.dev)"
          },
          {
            "항목": "안정 0.10.3",
            "받는 방법": "[GitHub Releases](https://github.com/AashishH15/Lexicon/releases/latest): .exe(x64, ARM64, x86), .dmg(Apple Silicon, Intel), .deb"
          },
          {
            "항목": "베타 0.11.0",
            "받는 방법": "[v0.11.0-beta.8](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8), 브라우저 확장에 필요"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[개인정보 처리방침](https://lexicon-writer.pages.dev/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[AashishH15/Lexicon](https://github.com/AashishH15/Lexicon)"
          }
        ],
        "note": "파일 이름은 릴리스 페이지에서 확인했으며 PromptQuorum은 내려받지 않았습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래 내용은 README와 사이트 설명이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**교정.** 맞춤법·문법 밑줄, 한 번 클릭 수정, 개인 사전, 가독성 점수.",
          "**Deep Proofread.** LanguageTool 검사 후 로컬 모델로 명확성을 점검합니다.",
          "**다시 쓰기.** 더 짧거나 격식 있는 문장, 요약, 목록, 표.",
          "**Express in English.** 다른 언어로 적은 짧은 생각을 영어로 바꿉니다. Standard 또는 Quality 모델이나 본인 서버가 필요합니다.",
          "**한국어.** 소스 코드의 LanguageTool 언어 목록에는 한국어가 없으므로 한국어 맞춤법 교정 용도로는 기대하지 않는 것이 좋습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 9월 8일자 [개인정보 처리방침](https://lexicon-writer.pages.dev/privacy)에 따르면 초안은 기기에 저장되고 계정과 분석 도구가 없으며 Lexicon 클라우드로 전송되지 않습니다.** 네트워크는 업데이트 확인, Hugging Face 모델 내려받기, GitHub의 선택형 GPU 팩, 직접 설정한 서버에 사용됩니다.",
          "해당 방침과 [약관](https://lexicon-writer.pages.dev/terms)은 앱의 로컬 인터페이스에 인증이 없다고 설명하므로 같은 컴퓨터의 다른 프로그램이 접속할 수 있습니다. [베타 8 노트](https://github.com/AashishH15/Lexicon/releases/tag/v0.11.0-beta.8)에는 토큰 확인 추가가 있어 안정 버전에는 없을 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. PromptQuorum은 네트워크 통신을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**초안을 로컬에 두고 싶고** 신생 프로젝트를 감수할 수 있는 분.",
          "**Ollama나 LM Studio 사용자**로 서버를 쓰는 편집기를 원하는 분.",
          "**확장을 시험해 보려는 분**으로 베타와 임시 Firefox 부가 기능을 받아들이는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**교정 품질.** 프로젝트가 자체 벤치마크를 공개했지만 재현하지 않았습니다.",
          "**열린 이슈.** 2026년 12월 24일 보고에는 [인접 오류가 합쳐져 잘못된 제안이 나오는 문제](https://github.com/AashishH15/Lexicon/issues/73)와 [첫 교정이 멈출 수 있는 문제](https://github.com/AashishH15/Lexicon/issues/81)가 있습니다.",
          "**Google Docs.** 사이트에 따르면 확장은 지원하지 않습니다."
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
            "앱": "[Cotabby](/ko/power-local-llm/cotabby-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "자체 편집기 대신 다른 앱에서 자동 완성"
          },
          {
            "앱": "[GPTLocalhost](/ko/power-local-llm/gptlocalhost-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "무료 등급 / 비공개 소스",
            "주요 차이": "Microsoft Word에서 자체 모델 서버 사용"
          },
          {
            "앱": "[Kerlig](/ko/power-local-llm/kerlig-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "주요 차이": "API 키나 로컬 옵션을 쓰는 글쓰기·채팅 앱"
          }
        ],
        "note": "Lexicon과 비교 시험한 제품은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "그래픽 카드가 필요합니까?",
            "a": "아닙니다. 사이트에 따르면 CPU로 실행되며 그래픽 카드는 AI 도구를 빠르게 합니다."
          },
          {
            "q": "내 모델 서버를 쓸 수 있습니까?",
            "a": "Ollama와 LM Studio를 지원합니다. 다른 기기의 서버로 보낸 글은 컴퓨터 밖으로 나갑니다."
          },
          {
            "q": "Firefox 확장은 계속 유지됩니까?",
            "a": "아닙니다. README에 따르면 .xpi는 서명이 없어 Firefox를 닫을 때까지만 유지됩니다."
          },
          {
            "q": "Lexicon은 LanguageTool 제품입니까?",
            "a": "아닙니다. 서드파티 고지에 따르면 독립 프로젝트이며 LanguageTool을 별도 프로세스로 실행합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Lexicon은 자기 컴퓨터에서 교정하고 선택적으로 로컬 다시 쓰기를 하는 무료 편집기를 찾는 분에게 맞습니다. 서명 없는 설치 파일, 안정 버전과 베타의 차이, 열린 버그 보고를 고려해야 하며 브라우저 확장은 현재 베타가 필요합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Lexicon 웹사이트](https://lexicon-writer.pages.dev), 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://lexicon-writer.pages.dev/privacy)과 [약관](https://lexicon-writer.pages.dev/terms), 2026년 9월 8일자.",
          "[GitHub 저장소](https://github.com/AashishH15/Lexicon): README, 릴리스, 이슈."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Cotabby 리뷰](/ko/power-local-llm/cotabby-review) — Mac 전체 자동 완성.",
          "[GPTLocalhost 리뷰](/ko/power-local-llm/gptlocalhost-review) — Word에서 로컬 모델.",
          "[Kerlig 리뷰](/ko/power-local-llm/kerlig-review) — Mac용 글쓰기 도우미.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
