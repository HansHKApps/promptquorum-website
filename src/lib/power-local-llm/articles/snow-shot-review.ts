// Snow Shot Review: free open-source screenshot and screen recording tool with local OCR
// Slug: snow-shot-review
// Sources (all read 2026-12-25, no hands-on testing): snowshot.top (home, download, pricing, privacy 2026-11-24, terms, guides),
// github.com/mg-chao/snow-shot (README, LICENSE.md, COPYRIGHT GPL-3.0-or-later, release v1.9.6 2026-12-24, last commit 2026-12-25).
// HQ: no country stated in privacy policy or terms -> no flag. Credits billed in CNY by the vendor. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Snow Shot Review: Scrolling Screenshots With On-Device OCR",
    seoTitle: "Snow Shot Review: Scrolling Screenshots With On-Device OCR",
    intro: "Snow Shot is a free, open-source screenshot and screen recording tool for Windows and macOS with its own [official website](https://snowshot.top). It captures, annotates, pins and records, and reads text from images with on-device OCR. This review is based on the website, its guides, privacy policy and pricing page and the source repository, read on 1 January 2027.",
    metaDescription: "Snow Shot is a free, open-source screenshot and recording tool for Windows and macOS with on-device OCR. Setup, plus which features go online.",
    twitterDescription: "Snow Shot review: scrolling screenshots, pinned images, recording and on-device OCR; table, formula and translation services go online.",
    audience: "Windows and Mac users who want screenshot OCR and need to know which features send images off the computer.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    originalSource: "https://snowshot.top",
    nugget: {
      angle: "scrolling screenshots with on-device OCR",
      fact: "Snow Shot is a free, open-source tool with scrolling screenshots, pinned images, screen recording and on-device OCR, per its README.",
      sourceUrl: "https://github.com/mg-chao/snow-shot",
      readDate: "2027-01-01"
    },
    primaryTerm: "Snow Shot review",
    targetKeywords: [
      "Snow Shot review",
      "snow shot download",
      "snowshot ocr",
      "snow shot screenshot tool",
      "snow shot translation",
      "snow shot privacy",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**Snow Shot puts scrolling screenshots, pinned images, screen recording and on-device text recognition in one free tool for Windows and macOS, according to its maker.** **Table and formula recognition and the official translation service send content online, according to its privacy policy.**",
    quickAnswerTop: {
      en: {
        question: "Does Snow Shot upload my screenshots?",
        answer: "Not for capture, annotation, recording, standard text recognition or QR codes, per the privacy policy. Online features such as table recognition send the image to a service. Standard text recognition runs on your device, even for long scrolling screenshots.",
        bullets: [
          "Windows x64/ARM64 and macOS 15 or later.",
          "Free, GPL-3.0-or-later; online services use paid credits after a monthly allowance.",
          "Version 1.10.2; latest repository change 1 January 2027."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Snow Shot",
        anchor: "before-you-install"
      },
      {
        label: "What Is Snow Shot?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up Snow Shot",
        anchor: "setup"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Limits to Know",
        anchor: "who-should-not-use"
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
            text: "Snow Shot is a free, open-source screenshot and screen recording app for Windows and macOS with local text recognition."
          },
          {
            type: "plain-terms",
            text: "You take a screenshot, mark it up or pull the text out of it. Reading text stays on your PC; some smarter features use a server."
          }
        ],
        items: [
          "Maintenance: version 1.10.2 was published on 31 December 2026 and the repository changed again on 1 January 2027.",
          "Local: capture, annotation, recording, standard OCR and QR reading.",
          "Online: table and formula recognition, AI conversion and translation, see the [privacy policy](https://snowshot.top/privacy.html).",
          "A lighter Snow Shot Mini omits translation, table and QR recognition."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the website, guides, privacy policy, pricing page and repository, read on 1 January 2027. Recognition accuracy and network traffic were not tested."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Snow Shot",
        content: "**Check which of the features you want are local before you rely on it for private content.**",
        items: [
          "Online features: the home page highlights local text recognition, while the [privacy policy](https://snowshot.top/privacy.html) says table and formula recognition send a prepared image to the maker's private servers, and official translation and AI conversion are forwarded to an AI provider (Alibaba Cloud Model Studio is named).",
          "Cost: the [pricing page](https://snowshot.top/pricing.html) lists a small free monthly allowance per IP address; further requests use credits bought in top-ups from 9.90 Chinese yuan. A free translation option uses no credits.",
          "Careful: the policy says local settings files can hold your service keys without encryption, and cloud settings sync is on by default if you sign in to an account that supports it.",
          "Security notice from the maintainer: [issue #2960](https://github.com/mg-chao/snow-shot/issues/2960) warns that fake fixes are posted in issue comments. Download only from official releases or the website.",
          "Alternatives: [Immersive Translate](/power-local-llm/immersive-translate-review) for translating in the browser, or [OCRmyPDF](/power-local-llm/ocrmypdf-review) for adding text to scanned PDFs."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is Snow Shot?",
        content: [
          "**Snow Shot is a desktop utility for capturing what is on screen.** It covers region, window and scrolling screenshots, annotations, pinned images that stay above other windows, a history, and screen recording to video or GIF.",
          "Text can be extracted from a capture with a PaddleOCR-based engine that runs locally. The [model guide](https://snowshot.top/guides/recognition/models.html) offers three model sizes, with the small one as default."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The maker offers free downloads on the website and in the GitHub releases.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Windows",
            Details: "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            Item: "macOS",
            Details: "[DMG from the 1.10.2 release](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot), Apple Silicon or Intel, macOS 15+"
          },
          {
            Item: "Package managers",
            Details: "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            Item: "Website",
            Details: "[snowshot.top](https://snowshot.top)"
          },
          {
            Item: "Privacy policy",
            Details: "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            Item: "Source code",
            Details: "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "Version reviewed: 1.10.2. The full Windows offline installer includes the default OCR files; other packages may download them on first use."
      },
      setup: {
        id: "setup",
        title: "Set Up Snow Shot",
        numberedItems: [
          "Download the package for your processor from the [download page](https://snowshot.top/download.html); the full offline installer suits a Windows PC without network access.",
          "Run the installer, or on a Mac drag Snow Shot from the DMG into Applications.",
          "Allow the permissions macOS asks for, restart the app if asked, and take a test screenshot.",
          "Press F1 on Windows or Control+1 on a Mac to capture; change the keys under Global shortcuts.",
          "Before going offline, run text recognition once so the local OCR files are prepared."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        items: [
          "**Scrolling screenshots and annotation.** Arrows, shapes, numbered steps, blur and more.",
          "**Local OCR and QR reading.** Recognized text can be copied, or saved as TXT from the image editor.",
          "**Translation with your own service.** DeepL, DeepLX, Baidu and Youdao endpoints are supported.",
          "**Custom AI models.** An OpenAI-compatible base URL over HTTP or HTTPS can be added, per the [services guide](https://snowshot.top/guides/translation/services.html); it does not name Ollama.",
          "**MCP integration.** Lets a local AI client use Snow Shot; off by default."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Going offline before the first text recognition.** Online installers and Mini prepare OCR files on first use.",
          "**Pressing Command on a Mac.** The default capture key uses Control, and some Windows keyboards need Fn+F1.",
          "**Looking for the text button in Mini.** It is hidden by default; drag it from Hidden tools into the screenshot toolbar.",
          "**Choosing Mini for an Intel Mac.** Mini has no Intel build; use the full edition."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Standard recognition stays on the device.** The privacy policy says screen capture, annotation, recording, standard text recognition and QR reading run locally.",
          "The official service receives your IP address, derives an identifier from it for usage limits and records request times, feature and usage totals. Its database keeps no history of submitted images or text, but the policy notes that logs, backups and outside AI providers follow their own retention."
        ],
        callouts: [
          {
            type: "note",
            text: "Automatic crash-report uploads are disabled according to the policy."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Offline use.** OCR files have to be prepared once unless you use the full offline installer.",
          "**Local translation.** Using a local model through a custom endpoint is possible in principle but not documented with a named server.",
          "**Interface languages.** The README lists English and Simplified and Traditional Chinese."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Runs on",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Runs on": "Browsers, iOS, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Translates web pages, PDFs and subtitles"
          },
          {
            App: "[OCRmyPDF](/power-local-llm/ocrmypdf-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "Free / MPL-2.0",
            "Key difference": "Command-line OCR for scanned PDFs"
          },
          {
            App: "[Argos Translate](/power-local-llm/argos-translate-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline translation library for text"
          }
        ],
        note: "These cover parts of what Snow Shot does, not the screenshot workflow."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Snow Shot really free?",
            a: "The app is free and open source. Some online features use account credits once the free allowance is used up."
          },
          {
            q: "Is there a Linux version?",
            a: "The website lists Windows and macOS only; a request for Linux is open in the repository."
          },
          {
            q: "What is missing in Snow Shot Mini?",
            a: "According to the README it omits QR, table, Markdown, HTML and LaTeX tools, translation, extensions and API settings, and there is no Intel Mac build."
          },
          {
            q: "What license applies?",
            a: "The Snow Shot app is under GPL-3.0 or later; some components in the repository use Apache-2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Snow Shot fits people who want one free tool for screenshots, recording and offline text extraction on Windows or a recent Mac. Treat tables, formulas and translation as online features unless you configure your own endpoint, and think before using them on confidential screens."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Snow Shot website](https://snowshot.top) — features and download, checked 1 January 2027.",
          "[Privacy policy](https://snowshot.top/privacy.html) — last updated 24 November 2026, checked 1 January 2027.",
          "[Pricing page](https://snowshot.top/pricing.html) — credits and allowances, checked 1 January 2027.",
          "[Install guide](https://snowshot.top/guides/getting-started/install.html) — editions and requirements, checked 1 January 2027.",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — license, README and release 1.10.2, checked 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local AI translation apps compared](/power-local-llm/local-ai-translation-apps-compared) — translation tools side by side.",
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — bilingual translation in the browser.",
          "[OCRmyPDF Review](/power-local-llm/ocrmypdf-review) — searchable text for scanned PDFs.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) — offline translation library.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Snow Shot Rezension: Scroll-Screenshots mit lokaler OCR",
    seoTitle: "Snow Shot Rezension: Scroll-Screenshots mit lokaler OCR",
    intro: "Snow Shot ist ein kostenloses, quelloffenes Programm für Screenshots und Bildschirmaufnahmen unter Windows und macOS mit eigener [offizieller Website](https://snowshot.top). Es nimmt auf, beschriftet, heftet an und liest Text mit OCR auf dem Gerät aus. Grundlage sind Website, Anleitungen, Datenschutzerklärung, Preisseite und Quellcode, gelesen am 1. Januar 2027.",
    metaDescription: "Snow Shot ist ein kostenloses Open-Source-Werkzeug für Screenshots und Aufnahmen unter Windows und macOS mit lokaler OCR. Welche Funktionen online gehen.",
    twitterDescription: "Snow Shot Rezension: Scroll-Screenshots, angeheftete Bilder, Aufnahme und lokale OCR; Tabellen, Formeln und Übersetzung laufen online.",
    audience: "Windows- und Mac-Nutzer, die Text aus Screenshots lesen und wissen wollen, welche Funktionen Bilder nach außen senden.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Snow Shot Rezension",
    targetKeywords: [
      "Snow Shot Rezension",
      "snow shot download",
      "snowshot ocr",
      "snow shot screenshot programm",
      "snow shot übersetzung",
      "snow shot datenschutz",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**Snow Shot vereint laut Hersteller Scroll-Screenshots, angeheftete Bilder, Bildschirmaufnahme und Texterkennung auf dem Gerät in einem kostenlosen Werkzeug für Windows und macOS.** **Tabellen- und Formelerkennung und der offizielle Übersetzungsdienst senden Inhalte laut Datenschutzerklärung ins Netz.**",
    quickAnswerTop: {
      de: {
        question: "Lädt Snow Shot meine Screenshots hoch?",
        answer: "Laut Datenschutzerklärung nicht bei Aufnahme, Beschriftung, Video, normaler Texterkennung und QR-Codes. Online-Funktionen wie die Tabellenerkennung senden das Bild an einen Dienst. Die normale Texterkennung läuft auf Ihrem Gerät, auch bei langen Scroll-Screenshots.",
        bullets: [
          "Windows x64/ARM64 und macOS 15 oder neuer.",
          "Kostenlos, GPL-3.0-or-later; Online-Dienste nutzen nach einem Monatskontingent bezahlte Credits.",
          "Version 1.10.2; letzte Änderung im Repository am 1. Januar 2027."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Snow Shot installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Snow Shot?",
        anchor: "what-is"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Snow Shot einrichten",
        anchor: "setup"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Grenzen, die Sie kennen sollten",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        label: "Weiterlesen",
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
            text: "Snow Shot ist eine kostenlose, quelloffene Screenshot- und Aufnahme-App für Windows und macOS mit lokaler Texterkennung."
          },
          {
            type: "plain-terms",
            text: "Sie machen einen Screenshot, beschriften ihn oder holen den Text heraus. Das Lesen bleibt auf dem PC; manche schlauen Funktionen nutzen einen Server."
          }
        ],
        items: [
          "Pflege: Version 1.10.2 erschien am 31. Dezember 2026, das Repository wurde am 1. Januar 2027 erneut geändert.",
          "Lokal: Aufnahme, Beschriftung, Video, normale OCR und QR-Lesen.",
          "Online: Tabellen- und Formelerkennung, KI-Umwandlung und Übersetzung, siehe [Datenschutzerklärung](https://snowshot.top/privacy.html).",
          "Die schlankere Snow Shot Mini verzichtet auf Übersetzung sowie Tabellen- und QR-Erkennung."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Anleitungen, Datenschutzerklärung, Preisseite und Repository, gelesen am 1. Januar 2027. Erkennungsgenauigkeit und Netzwerkverkehr wurden nicht getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Snow Shot installieren",
        content: "**Prüfen Sie vor vertraulichen Inhalten, welche Ihrer Funktionen lokal laufen.**",
        items: [
          "Online-Funktionen: Die Startseite hebt die lokale Texterkennung hervor, laut [Datenschutzerklärung](https://snowshot.top/privacy.html) gehen bei Tabellen- und Formelerkennung aber aufbereitete Bilder an private Server des Entwicklers, und die offizielle Übersetzung sowie KI-Umwandlung werden an einen KI-Anbieter weitergeleitet (genannt wird Alibaba Cloud Model Studio).",
          "Kosten: Die [Preisseite](https://snowshot.top/pricing.html) nennt ein kleines freies Monatskontingent je IP-Adresse; weitere Anfragen verbrauchen Credits aus Aufladungen ab 9,90 chinesischen Yuan. Eine kostenlose Übersetzungsoption braucht keine Credits.",
          "Vorsicht: Laut Erklärung können lokale Einstellungsdateien Ihre Dienstschlüssel unverschlüsselt enthalten, und die Cloud-Synchronisierung der Einstellungen ist bei einem Konto mit dieser Funktion standardmäßig an.",
          "Sicherheitshinweis des Entwicklers: [Issue #2960](https://github.com/mg-chao/snow-shot/issues/2960) warnt vor gefälschten Fehlerbehebungen in Issue-Kommentaren. Laden Sie nur aus offiziellen Releases oder von der Website.",
          "Alternativen: [Immersive Translate](/de/power-local-llm/immersive-translate-review) zum Übersetzen im Browser oder [OCRmyPDF](/de/power-local-llm/ocrmypdf-review) für Text in gescannten PDFs."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist Snow Shot?",
        content: [
          "**Snow Shot ist ein Desktop-Werkzeug zum Festhalten von Bildschirminhalten.** Es bietet Bereichs-, Fenster- und Scroll-Screenshots, Beschriftungen, angeheftete Bilder über anderen Fenstern, einen Verlauf und Bildschirmaufnahmen als Video oder GIF.",
          "Text lässt sich mit einer lokal laufenden, auf PaddleOCR basierenden Engine auslesen. Die [Modellanleitung](https://snowshot.top/guides/recognition/models.html) bietet drei Modellgrößen, voreingestellt ist die kleine."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Der Entwickler bietet kostenlose Downloads auf der Website und in den GitHub-Releases.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "Windows",
            Angaben: "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            Punkt: "macOS",
            Angaben: "[DMG aus Release 1.10.2](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot), Apple Silicon oder Intel, macOS 15+"
          },
          {
            Punkt: "Paketmanager",
            Angaben: "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            Punkt: "Website",
            Angaben: "[snowshot.top](https://snowshot.top)"
          },
          {
            Punkt: "Datenschutzerklärung",
            Angaben: "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            Punkt: "Quellcode",
            Angaben: "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "Geprüfte Version: 1.10.2. Der vollständige Windows-Offline-Installer enthält die Standard-OCR-Dateien; andere Pakete laden sie eventuell beim ersten Gebrauch."
      },
      setup: {
        id: "setup",
        title: "Snow Shot einrichten",
        numberedItems: [
          "Das Paket für Ihren Prozessor von der [Download-Seite](https://snowshot.top/download.html) laden; der vollständige Offline-Installer eignet sich für Windows-PCs ohne Netz.",
          "Den Installer ausführen oder am Mac Snow Shot aus dem DMG in den Programme-Ordner ziehen.",
          "Die von macOS verlangten Berechtigungen erteilen, auf Wunsch neu starten und einen Test-Screenshot machen.",
          "Unter Windows F1, am Mac Control+1 drücken; die Tasten unter Global shortcuts ändern.",
          "Vor dem Offline-Betrieb einmal die Texterkennung ausführen, damit die lokalen OCR-Dateien bereitstehen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        items: [
          "**Scroll-Screenshots und Beschriftung.** Pfeile, Formen, nummerierte Schritte, Weichzeichnen und mehr.",
          "**Lokale OCR und QR-Lesen.** Erkannter Text lässt sich kopieren oder im Bildeditor als TXT speichern.",
          "**Übersetzung mit eigenem Dienst.** Unterstützt werden Endpunkte von DeepL, DeepLX, Baidu und Youdao.",
          "**Eigene KI-Modelle.** Laut [Dienste-Anleitung](https://snowshot.top/guides/translation/services.html) lässt sich eine OpenAI-kompatible Basis-URL über HTTP oder HTTPS eintragen; Ollama wird dort nicht genannt.",
          "**MCP-Anbindung.** Ein lokaler KI-Client kann Snow Shot nutzen; standardmäßig aus."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Vor der ersten Texterkennung offline gehen.** Online-Installer und Mini bereiten die OCR-Dateien beim ersten Gebrauch vor.",
          "**Am Mac die Befehlstaste drücken.** Das Standardkürzel nutzt Control; manche Windows-Tastaturen brauchen Fn+F1.",
          "**Die Text-Schaltfläche in Mini suchen.** Sie ist standardmäßig ausgeblendet; aus den Hidden tools in die Screenshot-Leiste ziehen.",
          "**Mini für einen Intel-Mac wählen.** Mini gibt es nicht für Intel; die Vollversion nehmen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die normale Erkennung bleibt auf dem Gerät.** Laut Datenschutzerklärung laufen Aufnahme, Beschriftung, Video, normale Texterkennung und QR-Lesen lokal.",
          "Der offizielle Dienst erhält Ihre IP-Adresse, leitet daraus eine Kennung für Nutzungsgrenzen ab und erfasst Zeitpunkte, Funktion und Verbrauch. Seine Datenbank führt keinen Verlauf eingereichter Bilder oder Texte, doch Protokolle, Backups und externe KI-Anbieter haben laut Erklärung eigene Aufbewahrungsfristen."
        ],
        callouts: [
          {
            type: "note",
            text: "Laut Erklärung sind automatische Absturzberichte deaktiviert."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "**Offline-Nutzung.** OCR-Dateien müssen einmal vorbereitet werden, außer beim vollständigen Offline-Installer.",
          "**Lokale Übersetzung.** Ein lokales Modell über einen eigenen Endpunkt ist grundsätzlich möglich, aber mit keinem benannten Server dokumentiert.",
          "**Oberflächensprachen.** Die README nennt Englisch sowie vereinfachtes und traditionelles Chinesisch."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen im Vergleich",
        itemHeadings: true,
        columns: [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Läuft auf": "Browser, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wesentlicher Unterschied": "Übersetzt Webseiten, PDFs und Untertitel"
          },
          {
            App: "[OCRmyPDF](/de/power-local-llm/ocrmypdf-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MPL-2.0",
            "Wesentlicher Unterschied": "Kommandozeilen-OCR für gescannte PDFs"
          },
          {
            App: "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Offline-Übersetzungsbibliothek für Text"
          }
        ],
        note: "Diese decken Teile dessen ab, was Snow Shot tut, nicht den Screenshot-Ablauf."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Snow Shot wirklich kostenlos?",
            a: "Die App ist kostenlos und quelloffen. Einige Online-Funktionen verbrauchen nach dem Freikontingent Konto-Credits."
          },
          {
            q: "Gibt es eine Linux-Version?",
            a: "Die Website nennt nur Windows und macOS; ein Wunsch nach Linux ist im Repository offen."
          },
          {
            q: "Was fehlt in Snow Shot Mini?",
            a: "Laut README fehlen QR-, Tabellen-, Markdown-, HTML- und LaTeX-Funktionen, Übersetzung, Erweiterungen und API-Einstellungen, und es gibt keinen Intel-Mac-Build."
          },
          {
            q: "Welche Lizenz gilt?",
            a: "Die App Snow Shot steht unter GPL-3.0 oder später; einige Komponenten im Repository nutzen Apache-2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Snow Shot passt zu allen, die ein kostenloses Werkzeug für Screenshots, Aufnahmen und Offline-Texterkennung unter Windows oder einem neueren Mac wollen. Behandeln Sie Tabellen, Formeln und Übersetzung als Online-Funktionen, sofern Sie keinen eigenen Endpunkt einrichten, und überlegen Sie vor vertraulichen Bildschirmen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Snow-Shot-Website](https://snowshot.top) — Funktionen und Download, geprüft am 1. Januar 2027.",
          "[Datenschutzerklärung](https://snowshot.top/privacy.html) — Stand 24. November 2026, geprüft am 1. Januar 2027.",
          "[Preisseite](https://snowshot.top/pricing.html) — Credits und Kontingente, geprüft am 1. Januar 2027.",
          "[Installationsanleitung](https://snowshot.top/guides/getting-started/install.html) — Editionen und Voraussetzungen, geprüft am 1. Januar 2027.",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — Lizenz, README und Release 1.10.2, geprüft am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale Übersetzungs-Apps im Vergleich](/de/power-local-llm/local-ai-translation-apps-compared) — Übersetzungswerkzeuge nebeneinander.",
          "[Immersive Translate im Check](/de/power-local-llm/immersive-translate-review) — zweisprachig übersetzen im Browser.",
          "[OCRmyPDF im Check](/de/power-local-llm/ocrmypdf-review) — durchsuchbarer Text für Scans.",
          "[Argos Translate im Check](/de/power-local-llm/argos-translate-review) — Offline-Übersetzungsbibliothek.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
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
    theme: "Productivity & Knowledge Tools",
    title: "Avis Snow Shot : captures défilantes et OCR sur l’appareil",
    seoTitle: "Avis Snow Shot : captures défilantes et OCR sur l’appareil",
    intro: "Snow Shot est un outil gratuit et open source de capture et d'enregistrement d'écran pour Windows et macOS, avec son propre [site officiel](https://snowshot.top). Il capture, annote, épingle, enregistre et extrait le texte des images avec un OCR sur l'appareil. Cet avis repose sur le site, ses guides, la politique de confidentialité, la page des tarifs et le code source, lus le 1er janvier 2027.",
    metaDescription: "Snow Shot est un outil gratuit et open source de capture et d’enregistrement pour Windows et macOS, avec OCR locale. Voici ce qui part en ligne.",
    twitterDescription: "Avis Snow Shot : captures défilantes, images épinglées, enregistrement et OCR locale ; tableaux, formules et traduction passent en ligne.",
    audience: "Les utilisateurs Windows et Mac qui veulent l'OCR de captures et savoir quelles fonctions envoient des images.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Snow Shot",
    targetKeywords: [
      "avis Snow Shot",
      "télécharger snow shot",
      "snowshot ocr",
      "logiciel capture écran snow shot",
      "snow shot traduction",
      "snow shot confidentialité",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**Selon son auteur, Snow Shot réunit captures défilantes, images épinglées, enregistrement d’écran et reconnaissance de texte sur l’appareil dans un outil gratuit pour Windows et macOS.** **La reconnaissance des tableaux et des formules et le service de traduction officiel envoient du contenu en ligne, selon sa politique de confidentialité.**",
    quickAnswerTop: {
      fr: {
        question: "Snow Shot envoie-t-il mes captures en ligne ?",
        answer: "Pas pour la capture, l'annotation, l'enregistrement, l'OCR standard ni les QR codes, d'après la politique de confidentialité. Des fonctions en ligne comme la reconnaissance de tableaux envoient l'image à un service. La reconnaissance de texte standard s’exécute sur l’appareil, même pour de longues captures défilantes.",
        bullets: [
          "Windows x64/ARM64 et macOS 15 ou plus récent.",
          "Gratuit, GPL-3.0-or-later ; les services en ligne utilisent des crédits payants après un quota mensuel.",
          "Version 1.10.2 ; dernière modification du dépôt le 1er janvier 2027."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d'installer Snow Shot",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que Snow Shot ?",
        anchor: "what-is"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Configurer Snow Shot",
        anchor: "setup"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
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
        label: "Limites à connaître",
        anchor: "who-should-not-use"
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
            text: "Snow Shot est une application gratuite et open source de capture et d'enregistrement pour Windows et macOS, avec OCR local."
          },
          {
            type: "plain-terms",
            text: "Vous capturez l'écran, annotez ou extrayez le texte. La lecture du texte reste sur le PC ; certaines fonctions avancées passent par un serveur."
          }
        ],
        items: [
          "Maintenance : la version 1.10.2 date du 31 décembre 2026 et le dépôt a encore changé le 1er janvier 2027.",
          "Local : capture, annotation, enregistrement, OCR standard et QR codes.",
          "En ligne : reconnaissance de tableaux et formules, conversion IA et traduction, voir la [politique de confidentialité](https://snowshot.top/privacy.html).",
          "La version allégée Snow Shot Mini n'a ni traduction ni reconnaissance de tableaux et de QR codes."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur le site, les guides, la politique de confidentialité, les tarifs et le dépôt, lus le 1er janvier 2027. La précision et le trafic réseau n'ont pas été testés."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer Snow Shot",
        content: "**Vérifiez quelles fonctions sont locales avant de l'utiliser sur des contenus privés.**",
        items: [
          "Fonctions en ligne : la page d'accueil met en avant l'OCR local, tandis que la [politique de confidentialité](https://snowshot.top/privacy.html) indique que tableaux et formules envoient une image préparée aux serveurs privés de l'éditeur, et que la traduction officielle et la conversion IA sont transmises à un fournisseur d'IA (Alibaba Cloud Model Studio est cité).",
          "Coût : la [page des tarifs](https://snowshot.top/pricing.html) prévoit un petit quota mensuel gratuit par adresse IP ; au-delà, des crédits achetés par recharges à partir de 9,90 yuans chinois. Une option de traduction gratuite ne consomme aucun crédit.",
          "Prudence : la politique indique que les fichiers de réglages locaux peuvent contenir vos clés de service sans chiffrement, et la synchronisation des réglages est activée par défaut avec un compte qui la prend en charge.",
          "Avis de sécurité du mainteneur : l'[issue #2960](https://github.com/mg-chao/snow-shot/issues/2960) signale de faux correctifs dans les commentaires. Ne téléchargez que depuis les versions officielles ou le site.",
          "Alternatives : [Immersive Translate](/fr/power-local-llm/immersive-translate-review) pour traduire dans le navigateur, ou [OCRmyPDF](/fr/power-local-llm/ocrmypdf-review) pour ajouter du texte aux PDF numérisés."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que Snow Shot ?",
        content: [
          "**Snow Shot est un utilitaire de bureau pour saisir ce qui est à l'écran.** Il propose captures de zone, de fenêtre et défilantes, annotations, images épinglées au premier plan, historique et enregistrement en vidéo ou GIF.",
          "Le texte s'extrait avec un moteur local basé sur PaddleOCR. Le [guide des modèles](https://snowshot.top/guides/recognition/models.html) propose trois tailles, la petite par défaut."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**L'éditeur propose des téléchargements gratuits sur le site et dans les versions GitHub.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "Windows",
            "Détails": "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            "Élément": "macOS",
            "Détails": "[DMG de la version 1.10.2](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot), Apple Silicon ou Intel, macOS 15+"
          },
          {
            "Élément": "Gestionnaires de paquets",
            "Détails": "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            "Élément": "Site web",
            "Détails": "[snowshot.top](https://snowshot.top)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            "Élément": "Code source",
            "Détails": "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "Version examinée : 1.10.2. L'installateur Windows hors ligne complet inclut les fichiers OCR par défaut ; les autres paquets peuvent les télécharger à la première utilisation."
      },
      setup: {
        id: "setup",
        title: "Configurer Snow Shot",
        numberedItems: [
          "Téléchargez le paquet adapté à votre processeur depuis la [page de téléchargement](https://snowshot.top/download.html) ; l’installateur hors ligne complet convient à un PC Windows sans réseau.",
          "Lancez l’installateur, ou sur Mac glissez Snow Shot du DMG dans Applications.",
          "Accordez les autorisations demandées par macOS, redémarrez si nécessaire et faites une capture d’essai.",
          "Appuyez sur F1 sous Windows ou Control+1 sur Mac ; modifiez les touches dans Global shortcuts.",
          "Avant de passer hors ligne, lancez une reconnaissance de texte pour préparer les fichiers OCR locaux."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        items: [
          "**Captures défilantes et annotation.** Flèches, formes, étapes numérotées, flou, etc.",
          "**OCR local et lecture de QR codes.** Le texte reconnu se copie ou s'enregistre en TXT depuis l'éditeur d'images.",
          "**Traduction avec votre service.** Points d'accès DeepL, DeepLX, Baidu et Youdao pris en charge.",
          "**Modèles d'IA personnalisés.** Le [guide des services](https://snowshot.top/guides/translation/services.html) permet d'ajouter une URL compatible OpenAI en HTTP ou HTTPS ; Ollama n'y est pas nommé.",
          "**Intégration MCP.** Un client d'IA local peut utiliser Snow Shot ; désactivée par défaut."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Se déconnecter avant la première reconnaissance.** Les installateurs en ligne et Mini préparent les fichiers OCR au premier usage.",
          "**Appuyer sur Commande sur Mac.** Le raccourci par défaut utilise Control ; certains claviers Windows exigent Fn+F1.",
          "**Chercher le bouton texte dans Mini.** Il est masqué par défaut ; glissez-le depuis Hidden tools dans la barre de capture.",
          "**Choisir Mini pour un Mac Intel.** Mini n’existe pas pour Intel ; prenez l’édition complète."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La reconnaissance standard reste sur l'appareil.** La politique indique que capture, annotation, enregistrement, OCR standard et QR codes s'exécutent localement.",
          "Le service officiel reçoit votre adresse IP, en tire un identifiant pour les limites d'usage et enregistre dates, fonction et consommation. Sa base ne conserve pas d'historique des images ou textes envoyés, mais journaux, sauvegardes et fournisseurs d'IA externes suivent leurs propres durées."
        ],
        callouts: [
          {
            type: "note",
            text: "Selon la politique, l'envoi automatique des rapports de plantage est désactivé."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Usage hors ligne.** Les fichiers OCR doivent être préparés une fois, sauf avec l'installateur hors ligne complet.",
          "**Traduction locale.** Un modèle local via un point d'accès personnalisé est possible en principe, sans serveur nommé dans la documentation.",
          "**Langues d'interface.** Le README cite l'anglais et le chinois simplifié et traditionnel."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Fonctionne sur",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Fonctionne sur": "Navigateurs, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Traduit pages web, PDF et sous-titres"
          },
          {
            Application: "[OCRmyPDF](/fr/power-local-llm/ocrmypdf-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MPL-2.0",
            "Différence principale": "OCR en ligne de commande pour PDF numérisés"
          },
          {
            Application: "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Bibliothèque de traduction hors ligne"
          }
        ],
        note: "Ces outils couvrent une partie de ce que fait Snow Shot, pas le flux de capture d’écran."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Snow Shot est-il vraiment gratuit ?",
            a: "L'application est gratuite et open source. Certaines fonctions en ligne consomment des crédits une fois le quota gratuit épuisé."
          },
          {
            q: "Existe-t-il une version Linux ?",
            a: "Le site ne cite que Windows et macOS ; une demande pour Linux est ouverte dans le dépôt."
          },
          {
            q: "Que manque-t-il dans Snow Shot Mini ?",
            a: "D'après le README, il n'a ni les outils QR, tableaux, Markdown, HTML et LaTeX, ni traduction, extensions ou réglages d'API, et aucune version Mac Intel."
          },
          {
            q: "Quelle licence s’applique ?",
            a: "L'application est sous GPL-3.0 ou ultérieure ; certains composants du dépôt sont sous Apache-2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Snow Shot convient à qui veut un outil gratuit pour captures, enregistrements et extraction de texte hors ligne sous Windows ou un Mac récent. Considérez tableaux, formules et traduction comme des fonctions en ligne sauf si vous configurez votre propre point d'accès, et réfléchissez avant de les utiliser sur des écrans confidentiels."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site Snow Shot](https://snowshot.top) — fonctions et téléchargement, consulté le 1er janvier 2027.",
          "[Politique de confidentialité](https://snowshot.top/privacy.html) — mise à jour du 24 novembre 2026, consultée le 1er janvier 2027.",
          "[Page des tarifs](https://snowshot.top/pricing.html) — crédits et quotas, consultée le 1er janvier 2027.",
          "[Guide d'installation](https://snowshot.top/guides/getting-started/install.html) — éditions et prérequis, consulté le 1er janvier 2027.",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — licence, README et version 1.10.2, consulté le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Applications de traduction locale comparées](/fr/power-local-llm/local-ai-translation-apps-compared) — les outils côte à côte.",
          "[Avis Immersive Translate](/fr/power-local-llm/immersive-translate-review) — traduction bilingue dans le navigateur.",
          "[Avis OCRmyPDF](/fr/power-local-llm/ocrmypdf-review) — texte consultable pour les scans.",
          "[Avis Argos Translate](/fr/power-local-llm/argos-translate-review) — bibliothèque de traduction hors ligne.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    theme: "Productivity & Knowledge Tools",
    title: "Reseña de Snow Shot: capturas largas y OCR en tu equipo",
    seoTitle: "Reseña de Snow Shot: capturas largas y OCR en tu equipo",
    intro: "Snow Shot es una herramienta gratuita y de código abierto para capturas y grabación de pantalla en Windows y macOS, con [sitio web oficial](https://snowshot.top) propio. Captura, anota, fija, graba y lee texto de imágenes con OCR en el dispositivo. Este análisis se basa en el sitio, sus guías, la política de privacidad, la página de precios y el código fuente, leídos el 1 de enero de 2027.",
    metaDescription: "Snow Shot es una herramienta gratuita y de código abierto para capturas y grabación en Windows y macOS con OCR local. Qué funciones salen a internet.",
    twitterDescription: "Reseña de Snow Shot: capturas con desplazamiento, imágenes fijadas, grabación y OCR local; tablas, fórmulas y traducción van en línea.",
    audience: "Usuarios de Windows y Mac que quieren OCR de capturas y saber qué funciones envían imágenes fuera.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análisis Snow Shot",
    targetKeywords: [
      "análisis Snow Shot",
      "descargar snow shot",
      "snowshot ocr",
      "programa de capturas snow shot",
      "snow shot traducción",
      "snow shot privacidad",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**Según su autor, Snow Shot reúne capturas con desplazamiento, imágenes fijadas, grabación de pantalla y reconocimiento de texto en el equipo en una herramienta gratuita para Windows y macOS.** **El reconocimiento de tablas y fórmulas y el servicio oficial de traducción envían contenido a la red, según su política de privacidad.**",
    quickAnswerTop: {
      es: {
        question: "¿Sube Snow Shot mis capturas?",
        answer: "No al capturar, anotar, grabar, reconocer texto normal ni leer códigos QR, según la política de privacidad. Funciones en línea como el reconocimiento de tablas envían la imagen a un servicio. El reconocimiento de texto normal se ejecuta en tu equipo, también en capturas largas con desplazamiento.",
        bullets: [
          "Windows x64/ARM64 y macOS 15 o posterior.",
          "Gratis, GPL-3.0-or-later; los servicios en línea usan créditos de pago tras una cuota mensual.",
          "Versión 1.10.2; último cambio en el repositorio el 1 de enero de 2027."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Snow Shot",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Snow Shot?",
        anchor: "what-is"
      },
      {
        label: "Descarga",
        anchor: "get-it"
      },
      {
        label: "Configurar Snow Shot",
        anchor: "setup"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Errores habituales",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Límites que conviene conocer",
        anchor: "who-should-not-use"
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
            text: "Snow Shot es una app gratuita y de código abierto para capturas y grabación en Windows y macOS con reconocimiento de texto local."
          },
          {
            type: "plain-terms",
            text: "Haces una captura, la anotas o extraes el texto. Leer el texto se queda en tu PC; algunas funciones avanzadas usan un servidor."
          }
        ],
        items: [
          "Mantenimiento: la versión 1.10.2 se publicó el 31 de diciembre de 2026 y el repositorio cambió de nuevo el 1 de enero de 2027.",
          "En local: captura, anotación, grabación, OCR normal y lectura de QR.",
          "En línea: tablas, fórmulas, conversión con IA y traducción, véase la [política de privacidad](https://snowshot.top/privacy.html).",
          "La versión ligera Snow Shot Mini no traduce ni reconoce tablas ni códigos QR."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el sitio, las guías, la política de privacidad, los precios y el repositorio, leídos el 1 de enero de 2027. No se probaron la precisión ni el tráfico de red."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Snow Shot",
        content: "**Comprueba qué funciones son locales antes de usarlo con contenido privado.**",
        items: [
          "Funciones en línea: la portada destaca el OCR local, pero la [política de privacidad](https://snowshot.top/privacy.html) indica que tablas y fórmulas envían una imagen preparada a los servidores privados del autor, y que la traducción oficial y la conversión con IA se reenvían a un proveedor de IA (se nombra Alibaba Cloud Model Studio).",
          "Coste: la [página de precios](https://snowshot.top/pricing.html) ofrece una pequeña cuota mensual gratuita por dirección IP; después se gastan créditos comprados en recargas desde 9,90 yuanes chinos. Hay una opción de traducción gratuita que no consume créditos.",
          "Precaución: la política dice que los archivos de ajustes locales pueden guardar tus claves de servicio sin cifrar, y la sincronización de ajustes está activada por defecto si tu cuenta la admite.",
          "Aviso de seguridad del autor: la [incidencia #2960](https://github.com/mg-chao/snow-shot/issues/2960) advierte de falsas soluciones en los comentarios. Descarga solo desde las versiones oficiales o el sitio.",
          "Alternativas: [Immersive Translate](/es/power-local-llm/immersive-translate-review) para traducir en el navegador, u [OCRmyPDF](/es/power-local-llm/ocrmypdf-review) para añadir texto a PDF escaneados."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Snow Shot?",
        content: [
          "**Snow Shot es una utilidad de escritorio para capturar lo que hay en pantalla.** Ofrece capturas de región, ventana y con desplazamiento, anotaciones, imágenes fijadas encima de otras ventanas, historial y grabación en vídeo o GIF.",
          "El texto se extrae con un motor local basado en PaddleOCR. La [guía de modelos](https://snowshot.top/guides/recognition/models.html) ofrece tres tamaños, con el pequeño por defecto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descarga",
        content: [
          "**El autor ofrece descargas gratuitas en el sitio y en las versiones de GitHub.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Windows",
            Detalles: "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            Elemento: "macOS",
            Detalles: "[DMG de la versión 1.10.2](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot), Apple Silicon o Intel, macOS 15+"
          },
          {
            Elemento: "Gestores de paquetes",
            Detalles: "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[snowshot.top](https://snowshot.top)"
          },
          {
            Elemento: "Privacidad",
            Detalles: "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "Versión analizada: 1.10.2. El instalador completo sin conexión para Windows incluye los archivos OCR por defecto; otros paquetes pueden descargarlos al primer uso."
      },
      setup: {
        id: "setup",
        title: "Configurar Snow Shot",
        numberedItems: [
          "Descarga el paquete para tu procesador desde la [página de descargas](https://snowshot.top/download.html); el instalador completo sin conexión sirve para un PC con Windows sin red.",
          "Ejecuta el instalador o, en Mac, arrastra Snow Shot del DMG a Aplicaciones.",
          "Concede los permisos que pida macOS, reinicia si hace falta y haz una captura de prueba.",
          "Pulsa F1 en Windows o Control+1 en Mac; cambia las teclas en Global shortcuts.",
          "Antes de quedarte sin conexión, ejecuta un reconocimiento de texto para preparar los archivos OCR."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        items: [
          "**Capturas con desplazamiento y anotación.** Flechas, formas, pasos numerados, desenfoque y más.",
          "**OCR local y lectura de QR.** El texto reconocido se copia o se guarda como TXT desde el editor de imágenes.",
          "**Traducción con tu propio servicio.** Admite puntos de acceso de DeepL, DeepLX, Baidu y Youdao.",
          "**Modelos de IA propios.** Según la [guía de servicios](https://snowshot.top/guides/translation/services.html) se puede añadir una URL compatible con OpenAI por HTTP o HTTPS; no nombra Ollama.",
          "**Integración MCP.** Permite que un cliente de IA local use Snow Shot; desactivada por defecto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**Desconectarse antes del primer reconocimiento.** Los instaladores en línea y Mini preparan los archivos OCR al primer uso.",
          "**Pulsar Comando en Mac.** El atajo usa Control; algunos teclados de Windows requieren Fn+F1.",
          "**Buscar el botón de texto en Mini.** Está oculto por defecto; arrástralo desde Hidden tools a la barra de captura.",
          "**Elegir Mini para un Mac Intel.** Mini no tiene versión Intel; usa la edición completa."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El reconocimiento normal se queda en el dispositivo.** La política indica que captura, anotación, grabación, OCR normal y QR se ejecutan en local.",
          "El servicio oficial recibe tu IP, deriva de ella un identificador para los límites de uso y registra fechas, función y consumo. Su base de datos no guarda historial de imágenes o textos enviados, pero los registros, copias y proveedores externos de IA siguen sus propios plazos."
        ],
        callouts: [
          {
            type: "note",
            text: "Según la política, el envío automático de informes de fallos está desactivado."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene conocer",
        items: [
          "**Uso sin conexión.** Los archivos OCR deben prepararse una vez, salvo con el instalador completo sin conexión.",
          "**Traducción local.** Usar un modelo local mediante un punto de acceso propio es posible en principio, sin servidor nombrado en la documentación.",
          "**Idiomas de la interfaz.** El README cita inglés y chino simplificado y tradicional."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Aplicación",
          "Funciona en",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Funciona en": "Navegadores, iOS, Android",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "Traduce páginas web, PDF y subtítulos"
          },
          {
            "Aplicación": "[OCRmyPDF](/es/power-local-llm/ocrmypdf-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MPL-2.0",
            "Diferencia principal": "OCR por línea de comandos para PDF escaneados"
          },
          {
            "Aplicación": "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Biblioteca de traducción sin conexión"
          }
        ],
        note: "Cubren partes de lo que hace Snow Shot, no el flujo de capturas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Snow Shot es realmente gratis?",
            a: "La app es gratuita y de código abierto. Algunas funciones en línea gastan créditos al agotar la cuota gratuita."
          },
          {
            q: "¿Hay versión para Linux?",
            a: "El sitio solo indica Windows y macOS; en el repositorio hay abierta una petición para Linux."
          },
          {
            q: "¿Qué falta en Snow Shot Mini?",
            a: "Según el README, omite las funciones de QR, tablas, Markdown, HTML y LaTeX, la traducción, las extensiones y los ajustes de API, y no hay versión para Mac con Intel."
          },
          {
            q: "¿Qué licencia tiene?",
            a: "La app usa GPL-3.0 o posterior; algunos componentes del repositorio usan Apache-2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Snow Shot encaja con quien quiere una herramienta gratuita para capturas, grabaciones y extracción de texto sin conexión en Windows o un Mac reciente. Considera tablas, fórmulas y traducción funciones en línea salvo que configures tu propio punto de acceso, y piénsalo antes de usarlas en pantallas confidenciales."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Snow Shot](https://snowshot.top) — funciones y descarga, consultado el 1 de enero de 2027.",
          "[Política de privacidad](https://snowshot.top/privacy.html) — actualizada el 24 de noviembre de 2026, consultada el 1 de enero de 2027.",
          "[Página de precios](https://snowshot.top/pricing.html) — créditos y cuotas, consultada el 1 de enero de 2027.",
          "[Guía de instalación](https://snowshot.top/guides/getting-started/install.html) — ediciones y requisitos, consultada el 1 de enero de 2027.",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — licencia, README y versión 1.10.2, consultado el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Comparativa de apps de traducción local](/es/power-local-llm/local-ai-translation-apps-compared) — herramientas lado a lado.",
          "[Análisis de Immersive Translate](/es/power-local-llm/immersive-translate-review) — traducción bilingüe en el navegador.",
          "[Análisis de OCRmyPDF](/es/power-local-llm/ocrmypdf-review) — texto buscable para escaneos.",
          "[Análisis de Argos Translate](/es/power-local-llm/argos-translate-review) — biblioteca de traducción sin conexión.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "Análise do Snow Shot: capturas com rolagem e OCR local",
    seoTitle: "Análise do Snow Shot: capturas com rolagem e OCR local",
    intro: "O Snow Shot é uma ferramenta gratuita e de código aberto para capturas e gravação de tela no Windows e no macOS, com [site oficial](https://snowshot.top) próprio. Ele captura, anota, fixa, grava e lê texto de imagens com OCR no próprio aparelho. Esta análise se baseia no site, nos guias, na política de privacidade, na página de preços e no código-fonte, lidos em 1º de janeiro de 2027.",
    metaDescription: "O Snow Shot é uma ferramenta gratuita e open source de captura e gravação para Windows e macOS com OCR local. Veja quais recursos vão para a internet.",
    twitterDescription: "Análise do Snow Shot: capturas com rolagem, imagens fixadas, gravação e OCR local; tabelas, fórmulas e tradução vão online.",
    audience: "Usuários de Windows e Mac que querem OCR de capturas e saber quais recursos enviam imagens para fora.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise Snow Shot",
    targetKeywords: [
      "análise Snow Shot",
      "baixar snow shot",
      "snowshot ocr",
      "programa de captura de tela snow shot",
      "snow shot tradução",
      "snow shot privacidade",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**Segundo o autor, o Snow Shot reúne capturas com rolagem, imagens fixadas, gravação de tela e reconhecimento de texto no computador em uma ferramenta gratuita para Windows e macOS.** **O reconhecimento de tabelas e fórmulas e o serviço oficial de tradução enviam conteúdo para a rede, conforme a política de privacidade.**",
    quickAnswerTop: {
      pt: {
        question: "O Snow Shot envia minhas capturas?",
        answer: "Não ao capturar, anotar, gravar, reconhecer texto comum ou ler QR codes, segundo a política de privacidade. Recursos online, como o reconhecimento de tabelas, enviam a imagem a um serviço. O reconhecimento de texto comum roda no seu aparelho, inclusive em capturas longas com rolagem.",
        bullets: [
          "Windows x64/ARM64 e macOS 15 ou mais novo.",
          "Grátis, GPL-3.0-or-later; os serviços online usam créditos pagos depois de uma cota mensal.",
          "Versão 1.10.2; última alteração no repositório em 1º de janeiro de 2027."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Snow Shot",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Snow Shot?",
        anchor: "what-is"
      },
      {
        label: "Download",
        anchor: "get-it"
      },
      {
        label: "Configurar o Snow Shot",
        anchor: "setup"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Limites que vale conhecer",
        anchor: "who-should-not-use"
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
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leia também",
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
            text: "O Snow Shot é um aplicativo gratuito e de código aberto para capturas e gravação no Windows e no macOS com OCR local."
          },
          {
            type: "plain-terms",
            text: "Você faz uma captura, anota ou extrai o texto. A leitura fica no PC; alguns recursos avançados usam um servidor."
          }
        ],
        items: [
          "Manutenção: a versão 1.10.2 saiu em 31 de dezembro de 2026 e o repositório mudou de novo em 1º de janeiro de 2027.",
          "Local: captura, anotação, gravação, OCR comum e leitura de QR.",
          "Online: tabelas, fórmulas, conversão com IA e tradução, veja a [política de privacidade](https://snowshot.top/privacy.html).",
          "A versão leve Snow Shot Mini não traduz nem reconhece tabelas ou QR codes."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site, nos guias, na política de privacidade, nos preços e no repositório, lidos em 1º de janeiro de 2027. Precisão e tráfego de rede não foram testados."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Snow Shot",
        content: "**Confira quais recursos são locais antes de usar em conteúdo privado.**",
        items: [
          "Recursos online: a página inicial destaca o OCR local, mas a [política de privacidade](https://snowshot.top/privacy.html) informa que tabelas e fórmulas enviam uma imagem preparada aos servidores privados do autor, e que a tradução oficial e a conversão com IA são repassadas a um provedor de IA (o Alibaba Cloud Model Studio é citado).",
          "Custo: a [página de preços](https://snowshot.top/pricing.html) oferece uma pequena cota mensal grátis por endereço IP; depois, usam-se créditos comprados em recargas a partir de 9,90 yuans chineses. Há uma opção de tradução grátis que não gasta créditos.",
          "Cuidado: a política diz que os arquivos de configuração locais podem guardar suas chaves de serviço sem criptografia, e a sincronização de configurações vem ligada se sua conta tiver suporte.",
          "Aviso de segurança do autor: a [issue #2960](https://github.com/mg-chao/snow-shot/issues/2960) alerta para correções falsas nos comentários. Baixe apenas das versões oficiais ou do site.",
          "Alternativas: [Immersive Translate](/pt/power-local-llm/immersive-translate-review) para traduzir no navegador ou [OCRmyPDF](/pt/power-local-llm/ocrmypdf-review) para adicionar texto a PDFs escaneados."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Snow Shot?",
        content: [
          "**O Snow Shot é um utilitário de desktop para capturar o que está na tela.** Traz captura de área, janela e rolagem, anotações, imagens fixadas sobre outras janelas, histórico e gravação em vídeo ou GIF.",
          "O texto é extraído por um mecanismo local baseado em PaddleOCR. O [guia de modelos](https://snowshot.top/guides/recognition/models.html) oferece três tamanhos, com o pequeno como padrão."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download",
        content: [
          "**O autor oferece downloads gratuitos no site e nas versões do GitHub.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Windows",
            Detalhes: "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            Item: "macOS",
            Detalhes: "[DMG da versão 1.10.2](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot), Apple Silicon ou Intel, macOS 15+"
          },
          {
            Item: "Gerenciadores de pacotes",
            Detalhes: "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            Item: "Site",
            Detalhes: "[snowshot.top](https://snowshot.top)"
          },
          {
            Item: "Privacidade",
            Detalhes: "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "Versão analisada: 1.10.2. O instalador offline completo para Windows inclui os arquivos de OCR padrão; outros pacotes podem baixá-los no primeiro uso."
      },
      setup: {
        id: "setup",
        title: "Configurar o Snow Shot",
        numberedItems: [
          "Baixe o pacote do seu processador na [página de download](https://snowshot.top/download.html); o instalador offline completo serve para um PC Windows sem rede.",
          "Execute o instalador ou, no Mac, arraste o Snow Shot do DMG para Aplicativos.",
          "Conceda as permissões pedidas pelo macOS, reinicie se solicitado e faça uma captura de teste.",
          "Pressione F1 no Windows ou Control+1 no Mac; mude as teclas em Global shortcuts.",
          "Antes de ficar offline, rode um reconhecimento de texto para preparar os arquivos de OCR."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        items: [
          "**Capturas com rolagem e anotação.** Setas, formas, passos numerados, desfoque e mais.",
          "**OCR local e leitura de QR.** O texto reconhecido pode ser copiado ou salvo em TXT no editor de imagens.",
          "**Tradução com seu serviço.** Há suporte a endpoints do DeepL, DeepLX, Baidu e Youdao.",
          "**Modelos de IA próprios.** O [guia de serviços](https://snowshot.top/guides/translation/services.html) permite adicionar uma URL compatível com OpenAI por HTTP ou HTTPS; o Ollama não é citado.",
          "**Integração MCP.** Um cliente de IA local pode usar o Snow Shot; desligada por padrão."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Ficar offline antes do primeiro reconhecimento.** Os instaladores online e o Mini preparam os arquivos de OCR no primeiro uso.",
          "**Apertar Command no Mac.** O atalho padrão usa Control; alguns teclados Windows pedem Fn+F1.",
          "**Procurar o botão de texto no Mini.** Ele vem oculto; arraste de Hidden tools para a barra de captura.",
          "**Escolher o Mini para um Mac Intel.** O Mini não tem versão Intel; use a edição completa."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O reconhecimento comum fica no aparelho.** A política informa que captura, anotação, gravação, OCR comum e QR rodam localmente.",
          "O serviço oficial recebe seu IP, deriva dele um identificador para limites de uso e registra horários, recurso e consumo. O banco de dados não guarda histórico das imagens ou textos enviados, mas registros, backups e provedores externos de IA seguem prazos próprios."
        ],
        callouts: [
          {
            type: "note",
            text: "Segundo a política, o envio automático de relatórios de falhas está desativado."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites que vale conhecer",
        items: [
          "**Uso offline.** Os arquivos de OCR precisam ser preparados uma vez, salvo com o instalador offline completo.",
          "**Tradução local.** Usar um modelo local por endpoint próprio é possível em princípio, sem servidor citado na documentação.",
          "**Idiomas da interface.** O README cita inglês e chinês simplificado e tradicional."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Aplicativo",
          "Roda em",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Roda em": "Navegadores, iOS, Android",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Traduz páginas, PDFs e legendas"
          },
          {
            Aplicativo: "[OCRmyPDF](/pt/power-local-llm/ocrmypdf-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MPL-2.0",
            "Principal diferença": "OCR por linha de comando para PDFs escaneados"
          },
          {
            Aplicativo: "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Biblioteca de tradução offline"
          }
        ],
        note: "Essas opções cobrem partes do que o Snow Shot faz, não o fluxo de captura."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Snow Shot é mesmo gratuito?",
            a: "O aplicativo é grátis e de código aberto. Alguns recursos online gastam créditos depois da cota grátis."
          },
          {
            q: "Existe versão para Linux?",
            a: "O site cita apenas Windows e macOS; há um pedido de Linux aberto no repositório."
          },
          {
            q: "O que falta no Snow Shot Mini?",
            a: "Segundo o README, ele não tem as funções de QR, tabelas, Markdown, HTML e LaTeX, tradução, extensões nem ajustes de API, e não há versão para Mac Intel."
          },
          {
            q: "Qual é a licença?",
            a: "O app usa GPL-3.0 ou posterior; alguns componentes do repositório usam Apache-2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Snow Shot serve a quem quer uma ferramenta gratuita para capturas, gravações e extração de texto offline no Windows ou em um Mac recente. Considere tabelas, fórmulas e tradução como recursos online, a menos que configure seu próprio endpoint, e pense antes de usá-los em telas confidenciais."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Snow Shot](https://snowshot.top) — recursos e download, consultado em 1º de janeiro de 2027.",
          "[Política de privacidade](https://snowshot.top/privacy.html) — atualizada em 24 de novembro de 2026, consultada em 1º de janeiro de 2027.",
          "[Página de preços](https://snowshot.top/pricing.html) — créditos e cotas, consultada em 1º de janeiro de 2027.",
          "[Guia de instalação](https://snowshot.top/guides/getting-started/install.html) — edições e requisitos, consultado em 1º de janeiro de 2027.",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — licença, README e versão 1.10.2, consultado em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Apps de tradução local comparados](/pt/power-local-llm/local-ai-translation-apps-compared) — ferramentas lado a lado.",
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review) — tradução bilíngue no navegador.",
          "[Análise do OCRmyPDF](/pt/power-local-llm/ocrmypdf-review) — texto pesquisável em digitalizações.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — biblioteca de tradução offline.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    theme: "Productivity & Knowledge Tools",
    title: "Snow Shotレビュー：スクロール撮影と端末内OCR",
    seoTitle: "Snow Shotレビュー：スクロール撮影と端末内OCR",
    intro: "Snow Shotは、独自の[公式サイト](https://snowshot.top)を持つ、WindowsとmacOS向けの無料・オープンソースのスクリーンショット兼画面録画ツールです。撮影、注釈、ピン留め、録画に加え、端末内OCRで画像の文字を読み取ります。この記事は2027年1月1日に読んだ公式サイト、ガイド、プライバシーポリシー、料金ページ、ソースコードに基づきます。",
    metaDescription: "Snow ShotはWindowsとmacOS向けの無料・オープンソースの画面撮影／録画ツールで、OCRは端末内で動作します。オンラインになる機能も整理します。",
    twitterDescription: "Snow Shotレビュー：スクロール撮影、ピン留め、録画、端末内OCR。表・数式の認識と翻訳はオンラインです。",
    audience: "スクリーンショットのOCRを使いたく、どの機能が画像を外に送るか知りたいWindowsとMacのユーザー。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Snow Shot レビュー",
    targetKeywords: [
      "Snow Shot レビュー",
      "snow shot ダウンロード",
      "snowshot ocr",
      "snow shot スクリーンショット",
      "snow shot 翻訳",
      "snow shot プライバシー",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**開発者によれば、Snow ShotはWindowsとmacOSで、スクロール撮影、画像のピン留め、画面録画、端末内の文字認識を1つの無料ツールにまとめています。** **プライバシーポリシーによれば、表と数式の認識と公式の翻訳サービスは内容をオンラインに送ります。**",
    quickAnswerTop: {
      ja: {
        question: "Snow Shotはスクリーンショットをアップロードしますか？",
        answer: "ポリシーによれば、撮影、注釈、録画、通常の文字認識、QRコードでは送りません。表認識などのオンライン機能は画像をサービスに送ります。通常の文字認識は、長いスクロールスクリーンショットでも端末内で実行されます。",
        bullets: [
          "Windows x64/ARM64とmacOS 15以降。",
          "無料、GPL-3.0以降。オンライン機能は月の無料枠を超えると有料クレジット。",
          "バージョン1.10.2、リポジトリの最新変更は2027年1月1日。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "簡単な答え",
        anchor: "quick-answer"
      },
      {
        label: "Snow Shotを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Snow Shotとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Snow Shotの設定手順",
        anchor: "setup"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "知っておきたい制限",
        anchor: "who-should-not-use"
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
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "情報源",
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
            text: "Snow Shotは、端末内の文字認識を備えた、WindowsとmacOS向けの無料・オープンソースの撮影・録画アプリです。"
          },
          {
            type: "plain-terms",
            text: "画面を撮り、書き込みをしたり文字を取り出したりできます。文字の読み取りはPC内、一部の高度な機能はサーバーを使います。"
          }
        ],
        items: [
          "更新状況：バージョン1.10.2は2026年12月31日公開で、2027年1月1日にもリポジトリが更新されています。",
          "端末内：撮影、注釈、録画、通常のOCR、QR読み取り。",
          "オンライン：表と数式の認識、AI変換、翻訳（[プライバシーポリシー](https://snowshot.top/privacy.html)参照）。",
          "軽量版Snow Shot Miniは翻訳、表とQRの認識を省いています。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト、ガイド、プライバシーポリシー、料金ページ、リポジトリを2027年1月1日に確認した内容です。認識精度と通信は試していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Snow Shotを入れる前に",
        content: "**個人情報を扱う前に、使いたい機能が端末内で動くか確認してください。**",
        items: [
          "オンラインになる機能：トップページは端末内の文字認識を強調していますが、[プライバシーポリシー](https://snowshot.top/privacy.html)では、表と数式の認識は加工した画像を開発者の非公開サーバーに送り、公式の翻訳とAI変換はAI事業者（Alibaba Cloud Model Studioが記載）に転送するとされています。",
          "費用：[料金ページ](https://snowshot.top/pricing.html)にはIPアドレスごとの少量の月間無料枠があり、超過分は9.90中国元から追加できるクレジットを使います。クレジット不要の無料翻訳もあります。",
          "注意：ポリシーによると、ローカルの設定ファイルにはサービスのキーが暗号化されずに保存される場合があり、対応アカウントでサインインすると設定のクラウド同期が初期状態で有効です。",
          "開発者からの注意喚起：[Issue #2960](https://github.com/mg-chao/snow-shot/issues/2960)は、コメント欄に偽の修正プログラムが投稿されると警告しています。公式リリースか公式サイトからのみ入手してください。",
          "代替：ブラウザーでの翻訳は[Immersive Translate](/ja/power-local-llm/immersive-translate-review)、スキャンPDFへの文字追加は[OCRmyPDF](/ja/power-local-llm/ocrmypdf-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Snow Shotとは",
        content: [
          "**Snow Shotは画面の内容を取り込むデスクトップツールです。** 範囲、ウィンドウ、スクロール撮影、注釈、他の画面の上に固定する画像、履歴、動画やGIFへの録画に対応します。",
          "文字はPaddleOCRベースのエンジンで端末内に抽出します。[モデルの案内](https://snowshot.top/guides/recognition/models.html)には3つのサイズがあり、小が初期設定です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**公式サイトとGitHubのリリースから無料でダウンロードできます。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "Windows",
            "内容": "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            "項目": "macOS",
            "内容": "[リリース1.10.2のDMG](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot)（Apple SiliconまたはIntel、macOS 15以降）"
          },
          {
            "項目": "パッケージ管理",
            "内容": "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            "項目": "公式サイト",
            "内容": "[snowshot.top](https://snowshot.top)"
          },
          {
            "項目": "プライバシー",
            "内容": "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            "項目": "ソースコード",
            "内容": "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "確認した版は1.10.2です。Windows用の完全版オフラインインストーラーには標準のOCRファイルが含まれ、他の形式は初回利用時に取得する場合があります。"
      },
      setup: {
        id: "setup",
        title: "Snow Shotの設定手順",
        numberedItems: [
          "[ダウンロードページ](https://snowshot.top/download.html)でプロセッサに合うパッケージを入手します。ネットのないWindows PCには完全版オフラインインストーラーが向きます。",
          "インストーラーを実行します。MacではDMGからアプリケーションへドラッグします。",
          "macOSが求める権限を許可し、必要なら再起動して試し撮りをします。",
          "WindowsはF1、MacはControl+1で撮影します。キーはGlobal shortcutsで変更できます。",
          "オフラインで使う前に一度文字認識を実行し、OCRファイルを準備します。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        items: [
          "**スクロール撮影と注釈。** 矢印、図形、番号、ぼかしなど。",
          "**端末内OCRとQR読み取り。** 認識した文字はコピーでき、画像エディターではTXT保存もできます。",
          "**自分のサービスで翻訳。** DeepL、DeepLX、Baidu、Youdaoの接続先に対応します。",
          "**独自のAIモデル。** [サービス設定の案内](https://snowshot.top/guides/translation/services.html)ではHTTPまたはHTTPSのOpenAI互換URLを追加できます。Ollamaの名前は出てきません。",
          "**MCP連携。** ローカルのAIクライアントからSnow Shotを使えます。初期状態はオフです。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**最初の文字認識の前にオフラインにする。** オンラインインストーラー版とMiniは初回利用時にOCRファイルを準備します。",
          "**MacでCommandキーを押す。** 既定のキーはControlです。Windowsのキーボードによっては Fn+F1 が必要です。",
          "**Miniで文字認識ボタンを探す。** 既定で非表示なので、Hidden toolsから撮影ツールバーへドラッグします。",
          "**Intel MacでMiniを選ぶ。** MiniにIntel版はありません。完全版を使います。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**通常の認識は端末内に残ります。** ポリシーは、撮影、注釈、録画、通常の文字認識、QR読み取りは端末内で実行するとしています。",
          "公式サービスはIPアドレスを受け取り、利用制限用の識別子を作り、日時、機能、利用量を記録します。送信した画像や文章の履歴はデータベースに残さないものの、ログ、バックアップ、外部AI事業者は独自の保存期間に従います。"
        ],
        callouts: [
          {
            type: "note",
            text: "ポリシーによれば、クラッシュ報告の自動送信は無効です。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**オフライン利用。** 完全版オフラインインストーラー以外は、OCRファイルを一度準備する必要があります。",
          "**ローカル翻訳。** 独自の接続先でローカルモデルを使うことは原理上可能ですが、サーバー名を挙げた説明はありません。",
          "**画面の言語。** READMEにあるのは英語と中国語（簡体字・繁体字）で、日本語の表示言語は記載されていません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応環境": "ブラウザー、iOS、Android",
            "価格・ライセンス": "フリーミアム / 非公開ソース",
            "主な違い": "ウェブページ、PDF、字幕を翻訳"
          },
          {
            "アプリ": "[OCRmyPDF](/ja/power-local-llm/ocrmypdf-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MPL-2.0",
            "主な違い": "スキャンPDF向けのコマンドラインOCR"
          },
          {
            "アプリ": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "テキスト向けのオフライン翻訳ライブラリ"
          }
        ],
        note: "これらはSnow Shotの機能の一部をカバーするもので、画面撮影の作業の流れは対象外です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Snow Shotは本当に無料ですか？",
            a: "アプリは無料のオープンソースです。一部のオンライン機能は無料枠を使い切るとクレジットを消費します。"
          },
          {
            q: "Linux版はありますか？",
            a: "サイトの記載はWindowsとmacOSのみです。リポジトリにはLinux対応の要望が開いています。"
          },
          {
            q: "Snow Shot Miniにないものは？",
            a: "READMEによると、QR、表、Markdown、HTML、LaTeXの機能、翻訳、拡張機能、API設定がなく、Intel Mac版もありません。"
          },
          {
            q: "ライセンスは？",
            a: "本体はGPL-3.0以降で、リポジトリの一部の構成要素はApache-2.0です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Snow Shotは、WindowsまたはMacの新しめの環境で、撮影、録画、オフラインの文字抽出を1つの無料ツールで済ませたい人に向きます。自分の接続先を設定しない限り、表、数式、翻訳はオンライン機能と考え、機密画面で使う前に検討してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Snow Shot公式サイト](https://snowshot.top) — 機能とダウンロード。2027年1月1日確認。",
          "[プライバシーポリシー](https://snowshot.top/privacy.html) — 2026年11月24日更新。2027年1月1日確認。",
          "[料金ページ](https://snowshot.top/pricing.html) — クレジットと無料枠。2027年1月1日確認。",
          "[インストール案内](https://snowshot.top/guides/getting-started/install.html) — 版の種類と要件。2027年1月1日確認。",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — ライセンス、README、リリース1.10.2。2027年1月1日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカル翻訳アプリの比較](/ja/power-local-llm/local-ai-translation-apps-compared) — 翻訳ツールを並べて比較。",
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review) — ブラウザーでの対訳翻訳。",
          "[OCRmyPDFレビュー](/ja/power-local-llm/ocrmypdf-review) — スキャン文書を検索可能にする。",
          "[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review) — オフライン翻訳ライブラリ。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    theme: "Productivity & Knowledge Tools",
    title: "Snow Shot 评测：滚动长截图与本机 OCR 识别",
    seoTitle: "Snow Shot 评测：滚动长截图与本机 OCR 识别",
    intro: "Snow Shot是一款免费开源的Windows和macOS截图与录屏工具，拥有自己的[官方网站](https://snowshot.top)。它能截图、标注、贴图、录屏，并用本机OCR读取图片文字。本文依据2027年1月1日阅读的官网、教程、隐私政策、价格页和源代码撰写；",
    metaDescription: "Snow Shot 是支持 Windows 和 macOS 的免费开源截图与录屏工具，文字识别在本机完成。本文说明设置方法以及哪些功能需要联网。",
    twitterDescription: "Snow Shot 评测：长截图、贴图、录屏和本机 OCR；表格、公式识别与翻译需联网。",
    audience: "需要截图文字识别、并想知道哪些功能会把图片发出电脑的Windows和Mac用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Snow Shot评测",
    targetKeywords: [
      "Snow Shot评测",
      "snow shot下载",
      "snowshot ocr",
      "snow shot截图工具",
      "snow shot翻译",
      "snow shot隐私",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**开发者称，Snow Shot 把长截图、贴图、录屏和本机文字识别集中到一款面向 Windows 和 macOS 的免费工具中。** **据隐私政策，表格和公式识别以及官方翻译服务会把内容发送到网上。**",
    quickAnswerTop: {
      zh: {
        question: "Snow Shot会上传我的截图吗？",
        answer: "隐私政策称截图、标注、录屏、普通文字识别和二维码识别不会上传。表格识别等联网功能会把图片发送给服务。普通文字识别在本机运行，长滚动截图也一样。",
        bullets: [
          "支持Windows x64/ARM64和macOS 15及以上。",
          "免费，GPL-3.0-or-later；联网服务超出每月额度后使用付费点数。",
          "版本 1.10.2；仓库最近改动为 2027年1月1日。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Snow Shot 之前",
        anchor: "before-you-install"
      },
      {
        label: "Snow Shot 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置 Snow Shot",
        anchor: "setup"
      },
      {
        label: "功能",
        anchor: "key-features"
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
        label: "需要了解的限制",
        anchor: "who-should-not-use"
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
        label: "来源",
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
            text: "Snow Shot是一款带本地文字识别的免费开源Windows与macOS截图录屏应用。"
          },
          {
            type: "plain-terms",
            text: "截图后可以标注或提取文字。识字在电脑上完成；部分高级功能需要服务器。"
          }
        ],
        items: [
          "维护情况：1.10.2 版于 2026年12月31日发布，仓库在 2027年1月1日又有改动。",
          "本地：截图、标注、录屏、普通OCR和二维码识别。",
          "联网：表格与公式识别、AI转换和翻译，见[隐私政策](https://snowshot.top/privacy.html)。",
          "轻量版Snow Shot Mini不含翻译、表格和二维码识别。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据官网、教程、隐私政策、价格页和仓库，阅读日期2027年1月1日。识别准确度和网络流量未经测试。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Snow Shot 之前",
        content: "**处理私密内容前，先确认要用的功能是否在本地运行。**",
        items: [
          "联网功能：首页突出本地文字识别，但[隐私政策](https://snowshot.top/privacy.html)写明，表格和公式识别会将处理后的图片发送到开发者的私有服务器，官方翻译和AI转换会转发给AI服务商（文中提到阿里云百炼）。",
          "费用：[价格页](https://snowshot.top/pricing.html)提供按IP计算的少量每月免费额度，超出后使用点数，充值从9.90元人民币起。另有不消耗点数的免费翻译选项。",
          "注意：政策称本地配置文件可能以未加密方式保存您的服务密钥；若账户支持设置同步，登录后默认开启云端同步。",
          "维护者的安全提醒：[Issue #2960](https://github.com/mg-chao/snow-shot/issues/2960)警告评论区有人冒充发布修复补丁。请只从官方发布页或官网下载。",
          "替代方案：浏览器内翻译可用[Immersive Translate](/zh/power-local-llm/immersive-translate-review)，为扫描PDF添加文字可用[OCRmyPDF](/zh/power-local-llm/ocrmypdf-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Snow Shot 是什么？",
        content: [
          "**Snow Shot是用于捕捉屏幕内容的桌面工具。** 支持区域、窗口和滚动截图、标注、置顶贴图、历史记录以及录制视频或GIF。",
          "文字提取使用基于PaddleOCR的本地引擎。[模型说明](https://snowshot.top/guides/recognition/models.html)提供三种大小，默认为小型。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**官网和GitHub发布页均提供免费下载。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "Windows",
            "说明": "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            "项目": "macOS",
            "说明": "[1.10.2发布页的DMG](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot)（Apple芯片或Intel，macOS 15+）"
          },
          {
            "项目": "包管理器",
            "说明": "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            "项目": "官网",
            "说明": "[snowshot.top](https://snowshot.top)"
          },
          {
            "项目": "隐私政策",
            "说明": "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            "项目": "源代码",
            "说明": "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "本文对应版本1.10.2。Windows完整离线安装包含默认OCR资源，其他安装包可能在首次使用时下载。"
      },
      setup: {
        id: "setup",
        title: "设置 Snow Shot",
        numberedItems: [
          "从[下载页](https://snowshot.top/download.html)下载与处理器匹配的安装包；没有网络的 Windows 电脑可用完整离线安装包。",
          "运行安装程序；Mac 上把 DMG 中的 Snow Shot 拖入“应用程序”。",
          "授予 macOS 要求的权限，按提示重启，并试截一张图。",
          "Windows 按 F1、Mac 按 Control+1 截图；可在 Global shortcuts 中修改。",
          "离线使用前先运行一次文字识别，让本地 OCR 文件准备好。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        items: [
          "**滚动截图与标注。** 箭头、图形、序号、模糊等。",
          "**本地OCR与二维码识别。** 识别文字可复制，在图像编辑器中还可存为TXT。",
          "**使用自己的翻译服务。** 支持DeepL、DeepLX、百度和有道接口。",
          "**自定义AI模型。** [服务配置教程](https://snowshot.top/guides/translation/services.html)允许添加HTTP或HTTPS的OpenAI兼容地址；教程未提及Ollama。",
          "**MCP集成。** 本地AI客户端可调用Snow Shot；默认关闭。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**还没做过文字识别就断网。** 在线安装版和 Mini 会在首次使用时准备 OCR 文件。",
          "**在 Mac 上按 Command。** 默认快捷键用 Control；部分 Windows 键盘需要 Fn+F1。",
          "**在 Mini 里找不到文字识别按钮。** 它默认隐藏，需从 Hidden tools 拖到截图工具栏。",
          "**给 Intel Mac 选 Mini。** Mini 没有 Intel 版本，请用完整版。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**普通识别保留在本机。** 政策称截图、标注、录屏、普通文字识别和二维码识别均在本地运行。",
          "官方服务会收到您的IP地址，由此生成用于限额的标识，并记录请求时间、功能和用量。服务数据库不保存所提交图片或文字的历史，但日志、备份和外部AI服务商各有自己的保存期限。"
        ],
        callouts: [
          {
            type: "note",
            text: "政策称已关闭自动上传崩溃报告。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**离线使用。** 除完整离线安装包外，OCR资源需先准备一次。",
          "**本地翻译。** 通过自定义接口使用本地模型原则上可行，但文档未点名任何服务器。",
          "**界面语言。** README列出英文、简体中文和繁体中文。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类工具与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "运行平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "运行平台": "浏览器、iOS、Android",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "翻译网页、PDF和字幕"
          },
          {
            "应用": "[OCRmyPDF](/zh/power-local-llm/ocrmypdf-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MPL-2.0",
            "主要区别": "扫描PDF的命令行OCR"
          },
          {
            "应用": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "离线文本翻译库"
          }
        ],
        note: "这些工具只覆盖 Snow Shot 的部分功能，不包括截图流程。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Snow Shot真的免费吗？",
            a: "应用免费开源。部分联网功能在免费额度用完后消耗账户点数。"
          },
          {
            q: "有Linux版吗？",
            a: "官网只列出Windows和macOS；仓库中有一个关于Linux的需求仍未关闭。"
          },
          {
            q: "Snow Shot Mini缺什么？",
            a: "README称其不含二维码、表格、Markdown、HTML、LaTeX功能，也没有翻译、扩展和API设置，且没有Intel版Mac构建。"
          },
          {
            q: "适用什么许可证？",
            a: "应用本身为GPL-3.0或更高版本，仓库中部分组件为Apache-2.0。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Snow Shot适合想在Windows或较新的Mac上用一款免费工具完成截图、录屏和离线提取文字的人。除非自行配置接口，请把表格、公式和翻译视为联网功能，处理机密画面前三思。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Snow Shot官网](https://snowshot.top) — 功能与下载，2027年1月1日查阅。",
          "[隐私政策](https://snowshot.top/privacy.html) — 2026年11月24日更新，2027年1月1日查阅。",
          "[价格页](https://snowshot.top/pricing.html) — 点数与额度，2027年1月1日查阅。",
          "[安装教程](https://snowshot.top/guides/getting-started/install.html) — 版本与系统要求，2027年1月1日查阅。",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — 许可证、README与1.10.2版，2027年1月1日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[本地翻译应用对比](/zh/power-local-llm/local-ai-translation-apps-compared) — 并排比较翻译工具。",
          "[Immersive Translate评测](/zh/power-local-llm/immersive-translate-review) — 浏览器内双语翻译。",
          "[OCRmyPDF评测](/zh/power-local-llm/ocrmypdf-review) — 让扫描件可检索。",
          "[Argos Translate评测](/zh/power-local-llm/argos-translate-review) — 离线翻译库。",
          "[本地LLM软件目录](/zh/directory) — 完整的本地AI工具目录。"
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
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Snow Shot: لقطات بالتمرير وOCR على الجهاز",
    seoTitle: "مراجعة Snow Shot: لقطات بالتمرير وOCR على الجهاز",
    intro: "Snow Shot أداة مجانية مفتوحة المصدر للقطات الشاشة وتسجيلها على Windows وmacOS ولها [موقع رسمي](https://snowshot.top) خاص. تلتقط وتعلّق وتثبّت وتسجل، وتقرأ نص الصور بتعرف ضوئي على الجهاز. تستند هذه المراجعة إلى الموقع وأدلته وسياسة الخصوصية وصفحة الأسعار والشيفرة المصدرية، وقُرئت في 1 يناير 2027.",
    metaDescription: "Snow Shot أداة مجانية مفتوحة المصدر للقطات والتسجيل على Windows وmacOS مع تعرّف محلي على النص. إليك الإعداد والميزات التي تتصل بالإنترنت.",
    twitterDescription: "مراجعة Snow Shot: لقطات بالتمرير وصور مثبتة وتسجيل وتعرّف محلي على النص، أما الجداول والمعادلات والترجمة فعبر الإنترنت.",
    audience: "مستخدمو Windows وMac الذين يريدون قراءة نص اللقطات ومعرفة أي الميزات ترسل الصور خارج الجهاز.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Snow Shot",
    targetKeywords: [
      "مراجعة Snow Shot",
      "تحميل snow shot",
      "snowshot ocr",
      "برنامج لقطات snow shot",
      "ترجمة snow shot",
      "خصوصية snow shot",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**بحسب مطوره، يجمع Snow Shot اللقطات بالتمرير والصور المثبتة وتسجيل الشاشة والتعرّف على النص على الجهاز في أداة مجانية لنظامي Windows وmacOS.** **وبحسب سياسة الخصوصية، يرسل التعرّف على الجداول والمعادلات وخدمة الترجمة الرسمية المحتوى عبر الإنترنت.**",
    quickAnswerTop: {
      ar: {
        question: "هل يرفع Snow Shot لقطاتي؟",
        answer: "بحسب سياسة الخصوصية لا يحدث ذلك في الالتقاط والتعليق والتسجيل والتعرف العادي على النص ورموز QR. أما ميزات مثل التعرف على الجداول فترسل الصورة إلى خدمة. ويعمل التعرف العادي على النص على جهازك، حتى للقطات التمرير الطويلة.",
        bullets: [
          "Windows x64/ARM64 وmacOS 15 أو أحدث.",
          "مجاني برخصة GPL-3.0-or-later؛ وتستخدم الخدمات عبر الإنترنت رصيدًا مدفوعًا بعد حصة شهرية.",
          "الإصدار 1.10.2، وآخر تغيير في المستودع في 1 يناير 2027."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Snow Shot",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Snow Shot؟",
        anchor: "what-is"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "إعداد Snow Shot",
        anchor: "setup"
      },
      {
        label: "الميزات",
        anchor: "key-features"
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
        label: "قيود تستحق المعرفة",
        anchor: "who-should-not-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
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
            text: "Snow Shot تطبيق مجاني مفتوح المصدر للقطات والتسجيل على Windows وmacOS مع تعرف محلي على النص."
          },
          {
            type: "plain-terms",
            text: "تلتقط الشاشة ثم تعلّق أو تستخرج النص. قراءة النص تبقى على جهازك، وبعض الميزات المتقدمة تستعين بخادم."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 1.10.2 في 31 ديسمبر 2026، وتغيّر المستودع مجددًا في 1 يناير 2027.",
          "محليًا: الالتقاط والتعليق والتسجيل وOCR العادي وقراءة QR.",
          "عبر الإنترنت: الجداول والمعادلات والتحويل بالذكاء الاصطناعي والترجمة، انظر [سياسة الخصوصية](https://snowshot.top/privacy.html).",
          "النسخة الخفيفة Snow Shot Mini لا تترجم ولا تتعرف على الجداول أو رموز QR."
        ],
        callouts: [
          {
            type: "note",
            text: "يستند هذا إلى الموقع والأدلة وسياسة الخصوصية وصفحة الأسعار والمستودع، وقُرئت في 1 يناير 2027. لم تُختبر الدقة ولا حركة الشبكة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Snow Shot",
        content: "**تحقق من أي الميزات محلية قبل الاعتماد عليه مع محتوى خاص.**",
        items: [
          "الميزات عبر الإنترنت: تبرز الصفحة الرئيسية التعرف المحلي على النص، بينما تقول [سياسة الخصوصية](https://snowshot.top/privacy.html) إن الجداول والمعادلات ترسل صورة مجهزة إلى خوادم المطور الخاصة، وإن الترجمة الرسمية والتحويل بالذكاء الاصطناعي يُمرَّران إلى مزود ذكاء اصطناعي (يُذكر Alibaba Cloud Model Studio).",
          "التكلفة: تعرض [صفحة الأسعار](https://snowshot.top/pricing.html) حصة شهرية مجانية صغيرة لكل عنوان IP، وبعدها يُستهلك رصيد يُشحن ابتداءً من 9.90 يوان صيني. ويوجد خيار ترجمة مجاني لا يستهلك رصيدًا.",
          "تنبيه: تقول السياسة إن ملفات الإعدادات المحلية قد تحفظ مفاتيح خدماتك دون تشفير، وإن مزامنة الإعدادات مفعّلة افتراضيًا إذا كان حسابك يدعمها.",
          "تنبيه أمني من المطور: تحذر [المشكلة #2960](https://github.com/mg-chao/snow-shot/issues/2960) من إصلاحات مزيفة في التعليقات. نزّل من الإصدارات الرسمية أو الموقع فقط.",
          "البدائل: [Immersive Translate](/ar/power-local-llm/immersive-translate-review) للترجمة في المتصفح، أو [OCRmyPDF](/ar/power-local-llm/ocrmypdf-review) لإضافة نص إلى ملفات PDF الممسوحة."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Snow Shot؟",
        content: [
          "**Snow Shot أداة سطح مكتب لالتقاط ما على الشاشة.** تدعم لقطات المنطقة والنافذة والتمرير، والتعليقات، وصورًا مثبتة فوق النوافذ، وسجلًا، وتسجيلًا بصيغة فيديو أو GIF.",
          "يُستخرج النص بمحرك محلي مبني على PaddleOCR. ويعرض [دليل النماذج](https://snowshot.top/guides/recognition/models.html) ثلاثة أحجام، والصغير هو الافتراضي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يوفر المطور تنزيلًا مجانيًا من الموقع ومن إصدارات GitHub.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "Windows",
            "التفاصيل": "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            "البند": "macOS",
            "التفاصيل": "[ملف DMG من الإصدار 1.10.2](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot)، Apple Silicon أو Intel، macOS 15+"
          },
          {
            "البند": "مديرو الحزم",
            "التفاصيل": "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[snowshot.top](https://snowshot.top)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "الإصدار المراجَع 1.10.2. يتضمن مثبّت Windows الكامل دون اتصال ملفات OCR الافتراضية، وقد تنزّلها الحزم الأخرى عند أول استخدام."
      },
      setup: {
        id: "setup",
        title: "إعداد Snow Shot",
        numberedItems: [
          "نزّل الحزمة المناسبة لمعالجك من [صفحة التنزيل](https://snowshot.top/download.html)، ويناسب المثبّت الكامل دون اتصال حاسوب Windows بلا شبكة.",
          "شغّل المثبّت، أو على Mac اسحب Snow Shot من ملف DMG إلى التطبيقات.",
          "امنح الأذونات التي يطلبها macOS وأعد التشغيل عند الطلب ثم خذ لقطة تجريبية.",
          "اضغط F1 على Windows أو Control+1 على Mac، وغيّر المفاتيح من Global shortcuts.",
          "قبل العمل دون اتصال شغّل التعرّف على النص مرة لتجهيز ملفات OCR المحلية."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        items: [
          "**لقطات بالتمرير والتعليق.** أسهم وأشكال وخطوات مرقمة وتمويه وغيرها.",
          "**OCR محلي وقراءة QR.** يمكن نسخ النص أو حفظه بصيغة TXT من محرر الصور.",
          "**الترجمة بخدمتك.** تُدعم نقاط اتصال DeepL وDeepLX وBaidu وYoudao.",
          "**نماذج ذكاء اصطناعي خاصة.** يتيح [دليل الخدمات](https://snowshot.top/guides/translation/services.html) إضافة عنوان متوافق مع OpenAI عبر HTTP أو HTTPS؛ ولا يذكر Ollama.",
          "**تكامل MCP.** يتيح لعميل ذكاء اصطناعي محلي استخدام Snow Shot، وهو متوقف افتراضيًا."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**قطع الاتصال قبل أول تعرّف على النص.** المثبّت عبر الإنترنت ونسخة Mini يجهّزان ملفات OCR عند أول استخدام.",
          "**الضغط على Command على Mac.** الاختصار الافتراضي يستخدم Control، وبعض لوحات مفاتيح Windows تحتاج Fn+F1.",
          "**البحث عن زر النص في Mini.** هو مخفي افتراضيًا، فاسحبه من Hidden tools إلى شريط اللقطة.",
          "**اختيار Mini لجهاز Mac بمعالج Intel.** لا توجد نسخة Intel من Mini، فاستخدم النسخة الكاملة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**التعرف العادي يبقى على الجهاز.** تقول السياسة إن الالتقاط والتعليق والتسجيل والتعرف العادي وقراءة QR تعمل محليًا.",
          "تستلم الخدمة الرسمية عنوان IP وتشتق منه معرّفًا لحدود الاستخدام وتسجل الأوقات والميزة والاستهلاك. ولا تحتفظ قاعدة بياناتها بسجل للصور أو النصوص المرسلة، لكن السجلات والنسخ الاحتياطية ومزودي الذكاء الاصطناعي الخارجيين يتبعون مدد احتفاظ خاصة."
        ],
        callouts: [
          {
            type: "note",
            text: "بحسب السياسة، الرفع التلقائي لتقارير الأعطال معطل."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "قيود تستحق المعرفة",
        items: [
          "**العمل دون اتصال.** يجب تجهيز ملفات OCR مرة واحدة إلا مع المثبّت الكامل دون اتصال.",
          "**الترجمة المحلية.** استخدام نموذج محلي عبر عنوان خاص ممكن مبدئيًا، دون خادم مسمى في التوثيق.",
          "**لغات الواجهة.** يذكر README الإنجليزية والصينية المبسطة والتقليدية، ولا يذكر العربية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "يعمل على",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "يعمل على": "المتصفحات، iOS، Android",
            "السعر / الترخيص": "مجاني مع مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "يترجم صفحات الويب وPDF والترجمات"
          },
          {
            "التطبيق": "[OCRmyPDF](/ar/power-local-llm/ocrmypdf-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني / MPL-2.0",
            "الفرق الرئيسي": "OCR بسطر الأوامر لملفات PDF الممسوحة"
          },
          {
            "التطبيق": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مكتبة ترجمة دون اتصال"
          }
        ],
        note: "تغطي هذه الأدوات جزءًا مما يفعله Snow Shot، لا مسار أخذ اللقطات."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل Snow Shot مجاني حقًا؟",
            a: "التطبيق مجاني ومفتوح المصدر. وتستهلك بعض الميزات عبر الإنترنت رصيدًا بعد نفاد الحصة المجانية."
          },
          {
            q: "هل توجد نسخة Linux؟",
            a: "يذكر الموقع Windows وmacOS فقط؛ وفي المستودع طلب مفتوح لدعم Linux."
          },
          {
            q: "ما الذي ينقص Snow Shot Mini؟",
            a: "بحسب README تخلو من أدوات QR والجداول وMarkdown وHTML وLaTeX ومن الترجمة والإضافات وإعدادات API، ولا توجد نسخة لأجهزة Mac بمعالج Intel."
          },
          {
            q: "ما الرخصة؟",
            a: "التطبيق برخصة GPL-3.0 أو أحدث، وبعض مكونات المستودع برخصة Apache-2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يناسب Snow Shot من يريد أداة مجانية واحدة للقطات والتسجيل واستخراج النص دون اتصال على Windows أو Mac حديث. عامل الجداول والمعادلات والترجمة على أنها ميزات عبر الإنترنت ما لم تضبط عنوانك الخاص، وفكّر قبل استخدامها مع شاشات سرية."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Snow Shot](https://snowshot.top) — الميزات والتنزيل، روجع في 1 يناير 2027.",
          "[سياسة الخصوصية](https://snowshot.top/privacy.html) — آخر تحديث 24 نوفمبر 2026، روجعت في 1 يناير 2027.",
          "[صفحة الأسعار](https://snowshot.top/pricing.html) — الرصيد والحصص، روجعت في 1 يناير 2027.",
          "[دليل التثبيت](https://snowshot.top/guides/getting-started/install.html) — النسخ والمتطلبات، روجع في 1 يناير 2027.",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — الرخصة وREADME والإصدار 1.10.2، روجع في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة تطبيقات الترجمة المحلية](/ar/power-local-llm/local-ai-translation-apps-compared) — الأدوات جنبًا إلى جنب.",
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review) — ترجمة ثنائية اللغة في المتصفح.",
          "[مراجعة OCRmyPDF](/ar/power-local-llm/ocrmypdf-review) — نص قابل للبحث في المستندات الممسوحة.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة دون اتصال.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Productivity & Knowledge Tools",
    title: "Snow Shot 리뷰: 스크롤 캡처와 기기 내 OCR",
    seoTitle: "Snow Shot 리뷰: 스크롤 캡처와 기기 내 OCR",
    intro: "Snow Shot은 자체 [공식 웹사이트](https://snowshot.top)가 있는 Windows·macOS용 무료 오픈소스 스크린샷·화면 녹화 도구입니다. 캡처, 주석, 고정, 녹화와 함께 기기 내 OCR로 이미지의 글자를 읽습니다. 이 글은 2027년 1월 1일에 읽은 웹사이트, 가이드, 개인정보 처리방침, 요금 페이지, 소스 코드를 바탕으로 합니다.",
    metaDescription: "Snow Shot은 Windows와 macOS용 무료 오픈소스 캡처·녹화 도구로, OCR은 기기에서 실행됩니다. 설정 방법과 온라인 기능을 정리했습니다.",
    twitterDescription: "Snow Shot 리뷰: 스크롤 캡처, 화면 고정, 녹화, 로컬 OCR. 표·수식 인식과 번역은 온라인입니다.",
    audience: "스크린샷 OCR을 쓰면서 어떤 기능이 이미지를 외부로 보내는지 알고 싶은 Windows·Mac 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Snow Shot 리뷰",
    targetKeywords: [
      "Snow Shot 리뷰",
      "snow shot 다운로드",
      "snowshot ocr",
      "snow shot 스크린샷 프로그램",
      "snow shot 번역",
      "snow shot 개인정보",
      "snow shot mac"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [
      "Windows PC",
      "Mac"
    ],
    leadAnswerBlock: "**개발자에 따르면 Snow Shot은 Windows와 macOS에서 스크롤 캡처, 이미지 고정, 화면 녹화, 기기 내 글자 인식을 하나의 무료 도구에 담았습니다.** **개인정보 처리방침에 따르면 표·수식 인식과 공식 번역 서비스는 내용을 온라인으로 보냅니다.**",
    quickAnswerTop: {
      ko: {
        question: "Snow Shot은 스크린샷을 업로드합니까?",
        answer: "방침에 따르면 캡처, 주석, 녹화, 일반 글자 인식, QR 코드에서는 업로드하지 않습니다. 표 인식 같은 온라인 기능은 이미지를 서비스로 보냅니다. 일반 글자 인식은 긴 스크롤 캡처에서도 기기에서 실행됩니다.",
        bullets: [
          "Windows x64/ARM64와 macOS 15 이상.",
          "무료, GPL-3.0 이상. 온라인 서비스는 월 무료 한도를 넘으면 유료 크레딧.",
          "버전 1.10.2, 저장소의 최근 변경은 2027년 1월 1일."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Snow Shot 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Snow Shot란?",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Snow Shot 설정 방법",
        anchor: "setup"
      },
      {
        label: "기능",
        anchor: "key-features"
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
        label: "알아 둘 제한 사항",
        anchor: "who-should-not-use"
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
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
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
            text: "Snow Shot은 로컬 글자 인식을 갖춘 Windows·macOS용 무료 오픈소스 캡처·녹화 앱입니다."
          },
          {
            type: "plain-terms",
            text: "화면을 캡처해 주석을 달거나 글자를 뽑아냅니다. 글자 읽기는 PC 안에서, 일부 고급 기능은 서버를 씁니다."
          }
        ],
        items: [
          "유지 관리: 1.10.2 버전은 2026년 12월 31일에 공개되었고 2027년 1월 1일에도 저장소가 변경되었습니다.",
          "로컬: 캡처, 주석, 녹화, 일반 OCR, QR 읽기.",
          "온라인: 표·수식 인식, AI 변환, 번역([개인정보 처리방침](https://snowshot.top/privacy.html) 참조).",
          "경량판 Snow Shot Mini에는 번역과 표·QR 인식이 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "웹사이트, 가이드, 처리방침, 요금 페이지, 저장소를 2027년 1월 1일에 확인했습니다. 인식 정확도와 네트워크 통신은 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Snow Shot 설치 전에",
        content: "**사적인 내용을 다루기 전에 원하는 기능이 로컬에서 실행되는지 확인하십시오.**",
        items: [
          "온라인 기능: 첫 화면은 로컬 글자 인식을 강조하지만, [개인정보 처리방침](https://snowshot.top/privacy.html)에 따르면 표·수식 인식은 가공한 이미지를 개발자의 비공개 서버로 보내고 공식 번역과 AI 변환은 AI 사업자(Alibaba Cloud Model Studio 언급)로 전달됩니다.",
          "비용: [요금 페이지](https://snowshot.top/pricing.html)에는 IP 주소별 소량의 월 무료 한도가 있고, 이후에는 9.90 중국 위안부터 충전하는 크레딧을 씁니다. 크레딧이 들지 않는 무료 번역 옵션도 있습니다.",
          "주의: 방침에 따르면 로컬 설정 파일에 서비스 키가 암호화 없이 저장될 수 있고, 지원 계정으로 로그인하면 설정 클라우드 동기화가 기본으로 켜져 있습니다.",
          "개발자의 보안 안내: [이슈 #2960](https://github.com/mg-chao/snow-shot/issues/2960)은 댓글에 가짜 수정 프로그램이 올라온다고 경고합니다. 공식 릴리스나 웹사이트에서만 받으십시오.",
          "대안: 브라우저 번역은 [Immersive Translate](/ko/power-local-llm/immersive-translate-review), 스캔 PDF에 글자 추가는 [OCRmyPDF](/ko/power-local-llm/ocrmypdf-review)입니다."
        ]
      },
      overview: {
        id: "what-is",
        title: "Snow Shot란?",
        content: [
          "**Snow Shot은 화면 내용을 담는 데스크톱 도구입니다.** 영역·창·스크롤 캡처, 주석, 다른 창 위에 고정하는 이미지, 기록, 동영상·GIF 녹화를 지원합니다.",
          "글자는 PaddleOCR 기반의 로컬 엔진으로 추출합니다. [모델 안내](https://snowshot.top/guides/recognition/models.html)에는 세 가지 크기가 있으며 기본값은 작은 모델입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**개발자는 웹사이트와 GitHub 릴리스에서 무료 다운로드를 제공합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "Windows",
            "내용": "[snowshot.top/download.html](https://snowshot.top/download.html)"
          },
          {
            "항목": "macOS",
            "내용": "[1.10.2 릴리스의 DMG](https://github.com/mg-chao/snow-shot/releases/tag/v1.10.2_snow-shot) (Apple Silicon 또는 Intel, macOS 15+)"
          },
          {
            "항목": "패키지 관리자",
            "내용": "`winget install --id mg-chao.snow-shot`, Scoop `extras/snowshot`, Homebrew cask `mg-chao/tap/snow-shot`"
          },
          {
            "항목": "웹사이트",
            "내용": "[snowshot.top](https://snowshot.top)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[snowshot.top/privacy.html](https://snowshot.top/privacy.html)"
          },
          {
            "항목": "소스 코드",
            "내용": "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot)"
          }
        ],
        note: "확인한 버전은 1.10.2입니다. Windows 전체 오프라인 설치 파일에는 기본 OCR 파일이 포함되며 다른 패키지는 처음 사용할 때 받을 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "Snow Shot 설정 방법",
        numberedItems: [
          "[다운로드 페이지](https://snowshot.top/download.html)에서 프로세서에 맞는 패키지를 받습니다. 네트워크 없는 Windows PC에는 전체 오프라인 설치 파일이 알맞습니다.",
          "설치 파일을 실행하고, Mac에서는 DMG의 Snow Shot을 응용 프로그램으로 끌어 놓습니다.",
          "macOS가 요청하는 권한을 허용하고 필요하면 다시 시작한 뒤 시험 캡처를 합니다.",
          "Windows는 F1, Mac은 Control+1로 캡처합니다. 키는 Global shortcuts에서 바꿉니다.",
          "오프라인으로 쓰기 전에 글자 인식을 한 번 실행해 로컬 OCR 파일을 준비합니다. 한국어 화면은 자주 쓰는 글꼴로 인식 결과를 확인합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        items: [
          "**스크롤 캡처와 주석.** 화살표, 도형, 번호, 흐림 효과 등.",
          "**로컬 OCR과 QR 읽기.** 인식한 글자는 복사하거나 이미지 편집기에서 TXT로 저장합니다.",
          "**직접 정한 서비스로 번역.** DeepL, DeepLX, Baidu, Youdao 엔드포인트를 지원합니다.",
          "**사용자 AI 모델.** [서비스 안내](https://snowshot.top/guides/translation/services.html)에 따라 HTTP 또는 HTTPS의 OpenAI 호환 주소를 추가할 수 있으며 Ollama는 언급되지 않습니다.",
          "**MCP 연동.** 로컬 AI 클라이언트가 Snow Shot을 사용할 수 있으며 기본값은 꺼짐입니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**첫 글자 인식 전에 오프라인으로 전환.** 온라인 설치 파일과 Mini는 첫 사용 때 OCR 파일을 준비합니다.",
          "**Mac에서 Command 누르기.** 기본 단축키는 Control입니다. 일부 Windows 키보드는 Fn+F1이 필요합니다.",
          "**Mini에서 글자 버튼 찾기.** 기본으로 숨겨져 있으므로 Hidden tools에서 캡처 도구 모음으로 끌어 옵니다.",
          "**Intel Mac에 Mini 선택.** Mini는 Intel 빌드가 없으므로 전체 버전을 씁니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**일반 인식은 기기에 남습니다.** 방침은 캡처, 주석, 녹화, 일반 글자 인식, QR 읽기가 로컬에서 실행된다고 밝힙니다.",
          "공식 서비스는 IP 주소를 받아 이용 한도용 식별자를 만들고 요청 시각, 기능, 사용량을 기록합니다. 데이터베이스는 제출한 이미지나 글의 기록을 보관하지 않지만 로그, 백업, 외부 AI 사업자는 각자의 보관 기간을 따릅니다."
        ],
        callouts: [
          {
            type: "note",
            text: "방침에 따르면 오류 보고 자동 업로드는 꺼져 있습니다."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 제한 사항",
        items: [
          "**오프라인 사용.** 전체 오프라인 설치 파일이 아니면 OCR 파일을 한 번 준비해야 합니다.",
          "**로컬 번역.** 사용자 주소로 로컬 모델을 쓰는 것은 원칙적으로 가능하지만 특정 서버를 명시한 설명은 없습니다.",
          "**화면 언어.** README에는 영어와 중국어(간체·번체)만 있고 한국어는 없습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "실행 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "실행 환경": "브라우저, iOS, Android",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "웹페이지, PDF, 자막 번역"
          },
          {
            "앱": "[OCRmyPDF](/ko/power-local-llm/ocrmypdf-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MPL-2.0",
            "주요 차이": "스캔 PDF용 명령줄 OCR"
          },
          {
            "앱": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오프라인 텍스트 번역 라이브러리"
          }
        ],
        note: "이 도구들은 Snow Shot 기능의 일부를 다루며 캡처 작업 흐름은 아닙니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Snow Shot은 정말 무료입니까?",
            a: "앱은 무료 오픈소스입니다. 일부 온라인 기능은 무료 한도를 다 쓰면 계정 크레딧을 사용합니다."
          },
          {
            q: "Linux 버전이 있습니까?",
            a: "웹사이트는 Windows와 macOS만 안내하며 저장소에 Linux 지원 요청이 열려 있습니다."
          },
          {
            q: "Snow Shot Mini에는 무엇이 없습니까?",
            a: "README에 따르면 QR, 표, Markdown, HTML, LaTeX 기능과 번역, 확장 기능, API 설정이 없고 Intel Mac 빌드도 없습니다."
          },
          {
            q: "라이선스는 무엇입니까?",
            a: "앱은 GPL-3.0 이상이며 저장소의 일부 구성 요소는 Apache-2.0입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Snow Shot은 Windows나 최신 Mac에서 캡처, 녹화, 오프라인 글자 추출을 하나의 무료 도구로 처리하려는 사용자에게 맞습니다. 직접 주소를 설정하지 않는 한 표, 수식, 번역은 온라인 기능으로 보고 기밀 화면에 쓰기 전에 생각하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Snow Shot 웹사이트](https://snowshot.top) — 기능과 다운로드. 2027년 1월 1일 확인.",
          "[개인정보 처리방침](https://snowshot.top/privacy.html) — 2026년 11월 24일 개정. 2027년 1월 1일 확인.",
          "[요금 페이지](https://snowshot.top/pricing.html) — 크레딧과 한도. 2027년 1월 1일 확인.",
          "[설치 안내](https://snowshot.top/guides/getting-started/install.html) — 에디션과 요구 사항. 2027년 1월 1일 확인.",
          "[mg-chao/snow-shot](https://github.com/mg-chao/snow-shot) — 라이선스, README, 1.10.2 릴리스. 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 번역 앱 비교](/ko/power-local-llm/local-ai-translation-apps-compared) — 번역 도구를 나란히 비교합니다.",
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review) — 브라우저 대역 번역.",
          "[OCRmyPDF 리뷰](/ko/power-local-llm/ocrmypdf-review) — 스캔 문서를 검색 가능하게.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — 오프라인 번역 라이브러리.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
