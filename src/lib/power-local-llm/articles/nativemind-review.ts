// NativeMind Review: open-source browser extension (Chrome, Firefox) for local AI through Ollama; stale-project warning ON
// Slug: nativemind-review
// Companion to: page-assist-review, nanobrowser-review, webbrain-review, browseros-review
// Facts verified 2026-12-22 against nativemind.app (home, privacy policy dated 2025-06-05, Ollama setup guide), the GitHub repository
// (README, CHANGELOG, wxt.config.ts, utils/search.ts, release v1.12.4), the Chrome Web Store listing and the Firefox Add-ons record.
// Not hands-on tested. Last upstream update 2026-03-23 (release v1.12.4 and last push) => more than 180 days: dead tier, warning at the top, 9 locales.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-en.webp",
    title: "NativeMind Review: Local Page and PDF Chat With Ollama",
    seoTitle: "NativeMind Review: Local Page and PDF Chat With Ollama",
    intro: "NativeMind is a browser extension that adds an AI assistant to Chrome and Firefox and, according to its maker, runs it on your own computer through Ollama. This review shows what it does, how to set it up, what its privacy statements cover and why you should check whether the project is still maintained.",
    metaDescription: "Chat with the page, PDF or image in your browser using your own Ollama models, per the maker. Setup steps, hardware needs, privacy and alternatives.",
    twitterDescription: "Chat with the page, PDF or image in your browser using your own Ollama models, per the maker. Setup steps, hardware needs, privacy and alternatives.",
    audience: "People who want an AI assistant in their browser that uses models on their own computer, and who need to know whether the project is still maintained.",
    readTime: "7 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "nativemind review",
      "nativemind extension",
      "nativemind ollama",
      "local ai browser extension",
      "private ai browser assistant",
      "open source browser ai"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**NativeMind lets you chat with the page, PDF or image in front of you using a model on your own computer, and a small in-browser model lets you try it before installing Ollama, per its maker.** **Warning:** there has been no update since 23 March 2026 (version 1.12.4), so it may be unmaintained; check that it works with your browser and Ollama before relying on it.",
    quickAnswerTop: {
      en: {
        question: "Is NativeMind a local AI app?",
        answer: "Yes, per its maker: the extension talks to a model on your own computer, normally through Ollama, and the maker says it sends nothing to its servers. Its web search goes through Google.",
        bullets: [
          "Use Ollama, or try the small in-browser model first.",
          "Chrome and Firefox store listings exist; the README lists Edge as coming soon.",
          "Free according to the website, with no sign-up.",
          "The last release is dated 23 March 2026, so it may be unmaintained."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get NativeMind",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What NativeMind Is",
        anchor: "what-is-nativemind"
      },
      {
        label: "Ollama Setup",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Local Models and Your Data",
        anchor: "privacy"
      },
      {
        label: "Permissions and Open Points",
        anchor: "permissions"
      },
      {
        label: "Price and License",
        anchor: "pricing"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMind is a browser extension that lets you chat with an AI about the page you are on, using a model that runs on your own computer."
          },
          {
            type: "plain-terms",
            text: "You install the extension, run a model through Ollama and ask questions about pages, PDFs and images; the maker says nothing is sent to its servers."
          }
        ],
        items: [
          "Standout: chat about pages, PDFs and images in the browser, with a quick in-browser trial model.",
          "Local route: the maker says the extension runs models through Ollama.",
          "Privacy: the maker’s privacy policy says it does not collect, store or transmit personal data or user content.",
          "Last update: 23 March 2026 (version 1.12.4).",
          "Code: public on GitHub under AGPL-3.0; free according to the website."
        ],
        callouts: [
          {
            type: "warning",
            text: "Warning: NativeMind has had no update since 23 March 2026 (version 1.12.4), so it may be unmaintained — check that it still works with your browser and your Ollama version before relying on it."
          },
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested NativeMind. This review reflects the maker's pages and repository."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get NativeMind",
        content: [
          "**You add NativeMind from your browser’s add-on store; the local model is a separate install.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Chrome / Chromium",
            Link: "[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            Item: "Firefox",
            Link: "[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            Item: "Source code",
            Link: "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            Item: "Website",
            Link: "[nativemind.app](https://nativemind.app)"
          },
          {
            Item: "Privacy policy",
            Link: "[NativeMind privacy policy](https://nativemind.app/privacy/)"
          }
        ],
        note: "The Chrome Web Store and Firefox Add-ons listings show version 1.12.3 (9 March 2026); the GitHub release v1.12.4 of 23 March 2026 is newer. The README badge lists Edge as coming soon."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "NativeMind"
        ],
        rows: [
          {
            Attribute: "Version",
            NativeMind: "v1.12.4, released 23 March 2026"
          },
          {
            Attribute: "Last upstream update",
            NativeMind: "23 March 2026 (GitHub)"
          },
          {
            Attribute: "Type",
            NativeMind: "Browser extension"
          },
          {
            Attribute: "Runs",
            NativeMind: "Local: Ollama or in-browser trial model"
          },
          {
            Attribute: "Works with local LLMs",
            NativeMind: "Yes, per README"
          },
          {
            Attribute: "Reads and acts on pages",
            NativeMind: "Yes, per website (Agent mode)"
          },
          {
            Attribute: "License",
            NativeMind: "AGPL-3.0"
          },
          {
            Attribute: "Price",
            NativeMind: "Free"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "What NativeMind Is",
        content: [
          "**NativeMind is a side-panel assistant that works on the page you have open, and the model comes from your own Ollama install.** The website names SUPERMIND PTE. LIMITED as the company. According to the README and the website, it offers:"
        ],
        items: [
          "Chat that continues across tabs, and summaries of the page you are on.",
          "Chat with PDFs and images, including screenshots.",
          "Translation of a whole page or a selection, with a side-by-side view.",
          "Writing tools for rewriting, proofreading and tone changes, plus custom Quick Actions.",
          "An Agent mode for multi-step tasks, a local web search and a Gmail assistant, according to the website.",
          "An interface in 12 languages according to the Chrome Web Store listing; the repository has translation files for Japanese and Korean."
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up NativeMind With Ollama",
        content: [
          "**The maker’s macOS guide connects NativeMind to Ollama and lets the extension download the model.**"
        ],
        numberedItems: [
          "Install [Ollama](https://ollama.com), move it to the Applications folder as the guide advises and install its command-line tools when asked.",
          "Install NativeMind from the Chrome Web Store or Firefox Add-ons and pin it to your toolbar.",
          "Open NativeMind; the guide says it detects Ollama on first launch and offers a “Re-scan for Ollama” button if it does not.",
          "Choose a model in NativeMind and select “Download & Install”.",
          "The guide names qwen3:4b (about 4 GB of memory) for 16 GB machines and qwen3:8b (about 8 GB) for machines with 24 GB or more."
        ],
        note: "The README also offers a quick trial with a small in-browser model and recommends Ollama as the main route. For Windows and Linux, check Ollama’s own requirements."
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**The maker’s macOS guide asks for a machine that can hold the model; the extension itself states no requirement.**",
        items: [
          "macOS guide: macOS 11 or later, at least 16 GB RAM (24 GB or more recommended), Apple Silicon recommended and at least 10 GB of free disk space.",
          "In-browser trial model (Qwen3-0.6B): the README recommends 8 GB RAM or more.",
          "Windows and Linux: check Ollama’s own requirements."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Ollama is the recommended route; the model runs on your machine and NativeMind is the interface.**",
        items: [
          "The README names Deepseek, Qwen, Llama, Gemma, Mistral, Phi and gpt-oss models through Ollama.",
          "The guide suggests qwen3:4b (about 4 GB of memory) for 16 GB machines and qwen3:8b (about 8 GB) for 24 GB or more.",
          "The changelog also lists LM Studio as a supported backend.",
          "A small in-browser model runs without Ollama as a quick trial."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical tasks described by the maker:**",
        items: [
          "**Summarize a page.** Open the side panel on a long article and ask for the key points.",
          "**Ask a PDF.** Open a PDF and ask questions about its text.",
          "**Translate side by side.** Translate a full page or a selection next to the original.",
          "**Quick Actions.** Save your own prompts for tasks you repeat, such as rewriting an email in a friendlier tone."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**From the setup guide and user reports:**",
        items: [
          "Ollama not detected: start Ollama and use “Re-scan for Ollama” in the extension.",
          "Choosing a model too large for your memory; start with the 4B model on 16 GB.",
          "User report [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131): with an Ollama-compatible gateway that lists many models, the model list can stay empty after HTTP 429 errors.",
          "User report [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102): the extension does not work in the Arc browser."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Local Models and Your Data",
        content: [
          "**The maker says processing runs on your device and that NativeMind does not collect, store or transmit personal data or user content.** Its [privacy policy](https://nativemind.app/privacy/), dated 5 June 2025, also says there is no tracking, analytics, telemetry or cookies, and that the extension may keep data in browser storage, which you can clear.",
          "**Some actions still involve other services.** In the source code, the web-search function opens a Google results page in a browser tab ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)), so a search query reaches Google. According to the maker’s setup guide, models are downloaded from the internet before first use, and the in-browser trial model is fetched from a Hugging Face repository named in the source. Websites you open still receive whatever your browser sends them.",
          "The README says you can use all features without an internet connection after downloading a model. A web search is the clear exception, because it needs Google."
        ]
      },
      control: {
        id: "permissions",
        title: "Permissions and Open Points",
        content: [
          "**The extension asks for broad page access, which an assistant that reads pages needs but which deserves a deliberate decision.** The [manifest settings in the source](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) request access to all websites, plus permissions such as tabs, scripting, web navigation, context menus and unlimited storage; the Chrome build also uses the side panel.",
          "The privacy policy explains three permissions: Active Tab to read and summarise pages, Storage for preferences, and host permissions to extract page content. The source requests more than these three, so read the policy and your browser’s permission prompt together.",
          "Check these points before using it with private accounts:"
        ],
        items: [
          "Agent mode and the Gmail assistant act on pages and mail; the maker’s website does not say whether they ask for approval first, so try them on a harmless account.",
          "The newest release is dated 23 March 2026. Browser and Ollama updates since then may affect it, and a security problem found now may not be fixed.",
          "The privacy policy names no company address or country; contact is by email at [hi@nativemind.app](mailto:hi@nativemind.app)."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Price and License",
        content: [
          "**The extension is free, according to the website, which says it needs no sign-up and does no tracking.** With a local model there is no per-request fee; your own hardware and electricity are the cost.",
          "The code is under AGPL-3.0 (the Firefox Add-ons listing says AGPL-3.0-only), so you can read it and build it from source. The website names no paid plan or subscription."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind vs. Alternatives",
        content: [
          "These four tools also bring AI into the browser, in different forms."
        ],
        columns: [
          "App",
          "Form",
          "Price and license",
          "Key difference"
        ],
        rows: [
          {
            App: "NativeMind",
            Form: "Extension: Chrome, Firefox",
            "Price and license": "Free, AGPL-3.0",
            "Key difference": "Ollama-based; last release Mar 2026"
          },
          {
            App: "[Page Assist](/local-llms/page-assist-review)",
            Form: "Browser sidebar",
            "Price and license": "Free, MIT",
            "Key difference": "Sidebar AI for local models"
          },
          {
            App: "[Nanobrowser](/power-local-llm/nanobrowser-review)",
            Form: "Extension: Chrome, Edge",
            "Price and license": "Free, Apache-2.0",
            "Key difference": "You connect your own model"
          },
          {
            App: "[WebBrain](/power-local-llm/webbrain-review)",
            Form: "Extension: Chrome, Firefox, Edge",
            "Price and license": "Free + paid model, GPL-3.0+",
            "Key difference": "Hosted default, local optional"
          },
          {
            App: "[BrowserOS](/power-local-llm/browseros-review)",
            Form: "Own Chromium-based browser",
            "Price and license": "Free, AGPL-3.0",
            "Key difference": "A whole browser, not an add-on"
          }
        ],
        note: "Details on the other tools can change; check each project."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does NativeMind work offline?",
            a: "Yes, per the README, once a model is downloaded. A web search is the exception: the source code shows it opens a Google results page, so it needs a connection."
          },
          {
            q: "Is NativeMind still maintained?",
            a: "The last release and push date from 23 March 2026, and the Chrome and Firefox listings show 1.12.3. Nothing says the project has ended, but it may be unmaintained, so check that it works with your browser and Ollama before relying on it."
          },
          {
            q: "Which models does the maker suggest?",
            a: "qwen3:4b for 16 GB machines and qwen3:8b for 24 GB or more, per the setup guide."
          },
          {
            q: "Can I use LM Studio instead of Ollama?",
            a: "The changelog lists LM Studio support and the source contains a backend for it, while the README and website describe Ollama and the in-browser trial model."
          },
          {
            q: "Does it work in Edge or Brave?",
            a: "The README names Chrome, Firefox, Brave and Edge, but its Edge badge says coming soon; store listings exist for Chrome and Firefox."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NativeMind is worth a look for trying page and PDF chat with your own Ollama models in Chrome or Firefox, and the in-browser model makes the first look easy. It has had no update since 23 March 2026, so it may be unmaintained: test it on a harmless page first; the maker says nothing leaves your device, while web search goes through Google. For recently updated options, compare [Page Assist](/local-llms/page-assist-review) or [Nanobrowser](/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[NativeMind website](https://nativemind.app) — product summary, features, company name.",
          "[NativeMind on GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, license, activity.",
          "[Release v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — version and release date.",
          "[Changelog](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — release history, LM Studio support.",
          "[Manifest settings (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — requested permissions.",
          "[Web search source (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — how the search function works.",
          "[Privacy policy](https://nativemind.app/privacy/) — data handling, permissions, date.",
          "[Ollama setup guide](https://nativemind.app/blog/tutorial/ollama-setup) — steps, memory advice, model suggestions.",
          "[Chrome Web Store listing](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — version 1.12.3, update date, languages.",
          "[Firefox Add-ons listing](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — version 1.12.3, license, permissions."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Page Assist Review](/local-llms/page-assist-review) — a browser sidebar for local models.",
          "[Nanobrowser Review](/power-local-llm/nanobrowser-review) — an open-source browser agent extension.",
          "[WebBrain Review](/power-local-llm/webbrain-review) — a browser agent with a hosted default and local option.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://nativemind.app",
    nugget: {
      angle: "in-browser trial before installing Ollama",
      fact: "Per the README, a small in-browser model (Qwen3-0.6B) lets you try NativeMind before setting up Ollama, which is the recommended route.",
      sourceUrl: "https://github.com/NativeMindBrowser/NativeMindExtension",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-de.webp",
    title: "NativeMind Rezension: Seiten- und PDF-Chat mit Ollama",
    seoTitle: "NativeMind Rezension: Seiten- und PDF-Chat mit Ollama",
    intro: "NativeMind ist eine Browser-Erweiterung, die Chrome und Firefox um einen KI-Assistenten ergänzt und ihn laut Entwickler über Ollama auf Ihrem eigenen Rechner betreibt. Diese Rezension zeigt, was sie kann, wie die Einrichtung läuft, was die Datenschutzaussagen abdecken und warum Sie prüfen sollten, ob das Projekt noch gepflegt wird.",
    metaDescription: "Laut Anbieter chatten Sie im Browser mit Seiten, PDFs und Bildern über eigene Ollama-Modelle. Einrichtung, Hardware, Datenschutz und Alternativen.",
    twitterDescription: "Laut Anbieter chatten Sie im Browser mit Seiten, PDFs und Bildern über eigene Ollama-Modelle. Einrichtung, Hardware, Datenschutz und Alternativen.",
    audience: "Personen, die einen KI-Assistenten im Browser wollen, der Modelle auf dem eigenen Rechner nutzt, und die wissen müssen, ob das Projekt noch gepflegt wird.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "nativemind test",
      "nativemind erweiterung",
      "nativemind ollama",
      "lokale ki browser erweiterung",
      "private ki im browser",
      "open source browser ki"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Mit NativeMind chatten Sie über die aktuelle Seite, ein PDF oder ein Bild mit einem Modell auf Ihrem Rechner, und laut Anbieter können Sie es mit einem kleinen Modell im Browser ausprobieren, bevor Sie Ollama installieren.** **Warnung:** Seit dem 23. März 2026 (Version 1.12.4) gab es kein Update, das Projekt wird womöglich nicht mehr gepflegt; prüfen Sie vorab, ob es mit Ihrem Browser und Ollama funktioniert.",
    quickAnswerTop: {
      de: {
        question: "Ist NativeMind eine lokale KI-App?",
        answer: "Ja, laut Anbieter: Die Erweiterung spricht mit einem Modell auf Ihrem Rechner, in der Regel über Ollama, und sendet nach Angaben des Anbieters nichts an dessen Server. Die Websuche läuft über Google.",
        bullets: [
          "Nutzen Sie Ollama oder probieren Sie zuerst das kleine Modell im Browser.",
          "Store-Einträge gibt es für Chrome und Firefox; Edge nennt die README als in Vorbereitung.",
          "Laut Website kostenlos und ohne Anmeldung.",
          "Das letzte Release stammt vom 23. März 2026; das Projekt wird womöglich nicht mehr gepflegt."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "NativeMind beziehen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was NativeMind ist",
        anchor: "what-is-nativemind"
      },
      {
        label: "Einrichtung mit Ollama",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Lokale Modelle und Ihre Daten",
        anchor: "privacy"
      },
      {
        label: "Berechtigungen und offene Punkte",
        anchor: "permissions"
      },
      {
        label: "Preis und Lizenz",
        anchor: "pricing"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMind ist eine Browser-Erweiterung, mit der Sie über die aktuelle Seite mit einer KI chatten, deren Modell auf Ihrem eigenen Rechner läuft."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die Erweiterung, betreiben ein Modell über Ollama und stellen Fragen zu Seiten, PDFs und Bildern; laut Entwickler wird nichts an dessen Server gesendet."
          }
        ],
        items: [
          "Besonderheit: Chat über Seiten, PDFs und Bilder im Browser, mit schnellem Testmodell im Browser.",
          "Lokaler Weg: Laut Anbieter führt die Erweiterung Modelle über Ollama aus.",
          "Datenschutz: Laut Datenschutzerklärung werden keine personenbezogenen Daten oder Inhalte erhoben, gespeichert oder übertragen.",
          "Letztes Update: 23. März 2026 (Version 1.12.4).",
          "Code: öffentlich auf GitHub unter AGPL-3.0; laut Website kostenlos."
        ],
        callouts: [
          {
            type: "warning",
            text: "Warnung: NativeMind hat seit dem 23. März 2026 kein Update mehr erhalten (Version 1.12.4) und wird womöglich nicht mehr gepflegt – prüfen Sie, ob es mit Ihrem Browser und Ihrer Ollama-Version noch funktioniert, bevor Sie sich darauf verlassen."
          },
          {
            type: "note",
            text: "PromptQuorum hat NativeMind nicht selbst ausprobiert. Diese Rezension stützt sich auf die Seiten und das Repository des Anbieters."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "NativeMind beziehen",
        content: [
          "**Sie fügen NativeMind über den Add-on-Store Ihres Browsers hinzu; das lokale Modell ist eine separate Installation.**"
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Chrome / Chromium",
            Link: "[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            Eintrag: "Firefox",
            Link: "[Firefox-Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            Eintrag: "Quellcode",
            Link: "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            Eintrag: "Website",
            Link: "[nativemind.app](https://nativemind.app)"
          },
          {
            Eintrag: "Datenschutzerklärung",
            Link: "[NativeMind-Datenschutzerklärung](https://nativemind.app/privacy/)"
          }
        ],
        note: "Chrome Web Store und Firefox Add-ons zeigen Version 1.12.3 (9. März 2026); das GitHub-Release v1.12.4 vom 23. März 2026 ist neuer. Das Edge-Badge der README nennt „in Vorbereitung“."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "NativeMind"
        ],
        rows: [
          {
            Merkmal: "Version",
            NativeMind: "v1.12.4, veröffentlicht am 23. März 2026"
          },
          {
            Merkmal: "Letztes Upstream-Update",
            NativeMind: "23. März 2026 (GitHub)"
          },
          {
            Merkmal: "Typ",
            NativeMind: "Browser-Erweiterung"
          },
          {
            Merkmal: "Läuft",
            NativeMind: "Lokal: Ollama oder Testmodell im Browser"
          },
          {
            Merkmal: "Funktioniert mit lokalen LLMs",
            NativeMind: "Ja, laut README"
          },
          {
            Merkmal: "Liest und bedient Seiten",
            NativeMind: "Ja, laut Website (Agent-Modus)"
          },
          {
            Merkmal: "Lizenz",
            NativeMind: "AGPL-3.0"
          },
          {
            Merkmal: "Preis",
            NativeMind: "Kostenlos"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "Was NativeMind ist",
        content: [
          "**NativeMind ist ein Seitenleisten-Assistent, der auf der gerade geöffneten Seite arbeitet; das Modell stammt aus Ihrer eigenen Ollama-Installation.** Die Website nennt SUPERMIND PTE. LIMITED als Unternehmen. Laut README und Website bietet es:"
        ],
        items: [
          "Chat, der über mehrere Tabs hinweg weiterläuft, und Zusammenfassungen der aktuellen Seite.",
          "Chat mit PDFs und Bildern, auch Screenshots.",
          "Übersetzung einer ganzen Seite oder einer Auswahl mit Nebeneinander-Ansicht.",
          "Schreibwerkzeuge zum Umformulieren, Korrekturlesen und Anpassen des Tons sowie eigene Schnellaktionen.",
          "Laut Website einen Agent-Modus für mehrstufige Aufgaben, eine lokale Websuche und einen Gmail-Assistenten.",
          "Laut Chrome-Web-Store-Eintrag eine Oberfläche in 12 Sprachen; das Repository enthält Übersetzungsdateien für Japanisch und Koreanisch."
        ]
      },
      setup: {
        id: "setup",
        title: "NativeMind mit Ollama einrichten",
        content: [
          "**Die macOS-Anleitung des Anbieters verbindet NativeMind mit Ollama und lässt die Erweiterung das Modell laden.**"
        ],
        numberedItems: [
          "Installieren Sie [Ollama](https://ollama.com), verschieben Sie es wie empfohlen in den Ordner „Programme“ und installieren Sie auf Nachfrage die Kommandozeilen-Werkzeuge.",
          "Installieren Sie NativeMind aus dem Chrome Web Store oder von Firefox-Add-ons und heften Sie es an die Symbolleiste.",
          "Öffnen Sie NativeMind; laut Anleitung erkennt es Ollama beim ersten Start und bietet andernfalls die Schaltfläche „Re-scan for Ollama“ an.",
          "Wählen Sie in NativeMind ein Modell und klicken Sie auf „Download & Install“.",
          "Die Anleitung nennt qwen3:4b (etwa 4 GB Arbeitsspeicher) für Rechner mit 16 GB und qwen3:8b (etwa 8 GB) für Rechner mit 24 GB oder mehr."
        ],
        note: "Die README bietet zusätzlich einen Schnelltest mit einem kleinen Modell im Browser und empfiehlt Ollama als Hauptweg. Für Windows und Linux gelten die Anforderungen von Ollama."
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: "**Die macOS-Anleitung des Anbieters verlangt einen Rechner, der das Modell aufnehmen kann; für die Erweiterung selbst ist nichts angegeben.**",
        items: [
          "macOS-Anleitung: macOS 11 oder neuer, mindestens 16 GB RAM (24 GB oder mehr empfohlen), Apple Silicon empfohlen und mindestens 10 GB freier Speicher.",
          "Testmodell im Browser (Qwen3-0.6B): Die README empfiehlt mindestens 8 GB RAM.",
          "Windows und Linux: Beachten Sie die Anforderungen von Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Ollama ist der empfohlene Weg; das Modell läuft auf Ihrem Rechner, NativeMind ist die Oberfläche.**",
        items: [
          "Die README nennt Deepseek-, Qwen-, Llama-, Gemma-, Mistral-, Phi- und gpt-oss-Modelle über Ollama.",
          "Die Anleitung schlägt qwen3:4b (etwa 4 GB Speicher) für 16-GB-Rechner und qwen3:8b (etwa 8 GB) ab 24 GB vor.",
          "Das Änderungsprotokoll nennt auch LM Studio als unterstütztes Backend.",
          "Ein kleines Modell im Browser läuft als Schnelltest ohne Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Aufgaben laut Anbieter:**",
        items: [
          "**Seite zusammenfassen.** Öffnen Sie die Seitenleiste bei einem langen Artikel und fragen Sie nach den Kernpunkten.",
          "**PDF befragen.** Öffnen Sie ein PDF und stellen Sie Fragen zum Text.",
          "**Nebeneinander übersetzen.** Eine Seite oder Auswahl neben dem Original übersetzen.",
          "**Quick Actions.** Eigene Prompts für wiederkehrende Aufgaben speichern, etwa eine E-Mail freundlicher formulieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Aus der Anleitung und aus Nutzerberichten:**",
        items: [
          "Ollama wird nicht erkannt: Starten Sie Ollama und nutzen Sie „Re-scan for Ollama“ in der Erweiterung.",
          "Ein zu großes Modell für den Arbeitsspeicher wählen; bei 16 GB mit dem 4B-Modell beginnen.",
          "Nutzerbericht [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131): Bei einem Ollama-kompatiblen Gateway mit vielen Modellen kann die Modellliste nach HTTP-429-Fehlern leer bleiben.",
          "Nutzerbericht [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102): Die Erweiterung funktioniert nicht im Browser Arc."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Lokale Modelle und Ihre Daten",
        content: [
          "**Laut Entwickler läuft die Verarbeitung auf Ihrem Gerät, und NativeMind erhebt, speichert oder überträgt keine personenbezogenen Daten oder Nutzerinhalte.** Die [Datenschutzerklärung](https://nativemind.app/privacy/) vom 5. Juni 2025 nennt außerdem kein Tracking, keine Analysen, keine Telemetrie und keine Cookies; die Erweiterung kann Daten im Browser-Speicher ablegen, den Sie leeren können.",
          "**Einige Aktionen betreffen dennoch andere Dienste.** Im Quellcode öffnet die Websuche eine Google-Ergebnisseite in einem Browser-Tab ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)); die Suchanfrage erreicht also Google. Laut Einrichtungsanleitung des Entwicklers werden Modelle vor dem ersten Einsatz aus dem Internet geladen, und das Testmodell im Browser wird aus einem im Quellcode genannten Hugging-Face-Repository bezogen. Websites, die Sie öffnen, erhalten weiterhin, was Ihr Browser ihnen sendet.",
          "Laut README lassen sich nach dem Herunterladen eines Modells alle Funktionen ohne Internetverbindung nutzen. Die Websuche ist die klare Ausnahme, weil sie Google braucht."
        ]
      },
      control: {
        id: "permissions",
        title: "Berechtigungen und offene Punkte",
        content: [
          "**Die Erweiterung verlangt weitreichenden Seitenzugriff, den ein Assistent zum Lesen von Seiten braucht, der aber eine bewusste Entscheidung verdient.** Die [Manifest-Einstellungen im Quellcode](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) fordern Zugriff auf alle Websites sowie Berechtigungen wie Tabs, Skripte, Navigation, Kontextmenüs und unbegrenzten Speicher; der Chrome-Build nutzt zudem die Seitenleiste.",
          "Die Datenschutzerklärung erläutert drei Berechtigungen: „Active Tab“ zum Lesen und Zusammenfassen von Seiten, „Storage“ für Einstellungen und Host-Berechtigungen zum Auslesen von Seiteninhalten. Der Quellcode fordert mehr als diese drei; lesen Sie daher die Erklärung zusammen mit der Berechtigungsabfrage Ihres Browsers.",
          "Prüfen Sie diese Punkte, bevor Sie es mit privaten Konten nutzen:"
        ],
        items: [
          "Agent-Modus und Gmail-Assistent handeln auf Seiten und in E-Mails; die Website des Anbieters sagt nicht, ob sie vorher um Freigabe bitten – testen Sie sie daher zuerst mit einem harmlosen Konto.",
          "Die neueste Version stammt vom 23. März 2026. Browser- und Ollama-Updates seitdem können sie beeinträchtigen, und ein jetzt entdecktes Sicherheitsproblem wird womöglich nicht behoben.",
          "Die Datenschutzerklärung nennt weder Firmenadresse noch Land; Kontakt per E-Mail an [hi@nativemind.app](mailto:hi@nativemind.app)."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preis und Lizenz",
        content: [
          "**Die Erweiterung ist laut Website kostenlos, braucht keine Registrierung und betreibt kein Tracking.** Mit einem lokalen Modell fallen keine Gebühren pro Anfrage an; Kosten entstehen durch Ihre Hardware und den Strom.",
          "Der Code steht unter AGPL-3.0 (der Firefox-Eintrag nennt AGPL-3.0-only); Sie können ihn lesen und aus dem Quellcode bauen. Die Website nennt keinen Bezahltarif und kein Abonnement."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind im Vergleich zu Alternativen",
        content: [
          "Diese vier Werkzeuge bringen KI ebenfalls in den Browser, in unterschiedlicher Form."
        ],
        columns: [
          "App",
          "Form",
          "Preis und Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "NativeMind",
            Form: "Erweiterung: Chrome, Firefox",
            "Preis und Lizenz": "Gratis, AGPL-3.0",
            Hauptunterschied: "Ollama-basiert; letzte Version Mär. 2026"
          },
          {
            App: "[Page Assist](/de/local-llms/page-assist-review)",
            Form: "Browser-Seitenleiste",
            "Preis und Lizenz": "Gratis, MIT",
            Hauptunterschied: "Seitenleisten-KI für lokale Modelle"
          },
          {
            App: "[Nanobrowser](/de/power-local-llm/nanobrowser-review)",
            Form: "Erweiterung: Chrome, Edge",
            "Preis und Lizenz": "Gratis, Apache-2.0",
            Hauptunterschied: "Eigenes Modell anbinden"
          },
          {
            App: "[WebBrain](/de/power-local-llm/webbrain-review)",
            Form: "Erweiterung: Chrome, Firefox, Edge",
            "Preis und Lizenz": "Gratis + Bezahlmodell, GPL-3.0+",
            Hauptunterschied: "Standard gehostet, lokal optional"
          },
          {
            App: "[BrowserOS](/de/power-local-llm/browseros-review)",
            Form: "Eigener Chromium-Browser",
            "Preis und Lizenz": "Gratis, AGPL-3.0",
            Hauptunterschied: "Ein ganzer Browser, kein Add-on"
          }
        ],
        note: "Angaben zu den anderen Werkzeugen können sich ändern; prüfen Sie das jeweilige Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert NativeMind offline?",
            a: "Ja, laut README, sobald ein Modell geladen ist. Ausnahme ist die Websuche: Laut Quellcode öffnet sie eine Google-Ergebnisseite und braucht eine Verbindung."
          },
          {
            q: "Wird NativeMind noch gepflegt?",
            a: "Letztes Release und letzter Push stammen vom 23. März 2026, die Stores zeigen 1.12.3. Ein Projektende wird nicht genannt, aber das Projekt wird womöglich nicht mehr gepflegt: Prüfen Sie vor der Nutzung, ob es mit Ihrem Browser und Ollama funktioniert."
          },
          {
            q: "Welche Modelle empfiehlt der Anbieter?",
            a: "Laut Anleitung qwen3:4b für 16-GB-Rechner und qwen3:8b ab 24 GB."
          },
          {
            q: "Kann ich LM Studio statt Ollama nutzen?",
            a: "Das Änderungsprotokoll nennt LM-Studio-Unterstützung, der Quellcode enthält ein Backend dafür; README und Website beschreiben Ollama und das Testmodell im Browser."
          },
          {
            q: "Funktioniert es in Edge oder Brave?",
            a: "Die README nennt Chrome, Firefox, Brave und Edge, das Edge-Badge sagt aber „in Vorbereitung“; Store-Einträge gibt es für Chrome und Firefox."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "NativeMind lohnt einen Blick, um Seiten- und PDF-Chat mit eigenen Ollama-Modellen in Chrome oder Firefox auszuprobieren, und das Browsermodell erleichtert den Einstieg. Seit dem 23. März 2026 gab es kein Update, das Projekt wird womöglich nicht mehr gepflegt: Testen Sie es daher zuerst auf einer unkritischen Seite; laut Anbieter verlässt nichts Ihr Gerät, die Websuche läuft jedoch über Google. Für kürzlich aktualisierte Alternativen vergleichen Sie [Page Assist](/de/local-llms/page-assist-review) oder [Nanobrowser](/de/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[NativeMind-Website](https://nativemind.app) — Produktüberblick, Funktionen, Firmenname.",
          "[NativeMind auf GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, Lizenz, Aktivität.",
          "[Version v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — Version und Veröffentlichungsdatum.",
          "[Changelog](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — Versionsverlauf, LM-Studio-Unterstützung.",
          "[Manifest-Einstellungen (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — angeforderte Berechtigungen.",
          "[Quelle der Websuche (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — Funktionsweise der Suche.",
          "[Datenschutzerklärung](https://nativemind.app/privacy/) — Datenverarbeitung, Berechtigungen, Datum.",
          "[Ollama-Einrichtungsanleitung](https://nativemind.app/blog/tutorial/ollama-setup) — Schritte, Speicherempfehlung, Modellvorschläge.",
          "[Eintrag im Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — Version 1.12.3, Aktualisierungsdatum, Sprachen.",
          "[Eintrag bei Firefox-Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — Version 1.12.3, Lizenz, Berechtigungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Page Assist Rezension](/de/local-llms/page-assist-review) — eine Browser-Seitenleiste für lokale Modelle.",
          "[Nanobrowser Rezension](/de/power-local-llm/nanobrowser-review) — eine quelloffene Browser-Agent-Erweiterung.",
          "[WebBrain Rezension](/de/power-local-llm/webbrain-review) — ein Browser-Agent mit gehostetem Standard und lokaler Option.",
          "[Das komplette Verzeichnis für lokale LLM-Software](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-es.webp",
    title: "NativeMind Reseña: chat con páginas y PDF con Ollama",
    seoTitle: "NativeMind Reseña: chat con páginas y PDF con Ollama",
    intro: "NativeMind es una extensión que añade un asistente de IA a Chrome y Firefox y, según su desarrollador, lo ejecuta en tu propio equipo con Ollama. Esta reseña explica qué hace, cómo configurarla, qué cubren sus declaraciones de privacidad y por qué conviene comprobar si el proyecto sigue mantenido.",
    metaDescription: "Conversa en el navegador con la página, PDF o imagen usando tus modelos de Ollama, según el desarrollador. Instalación, equipo, privacidad y alternativas.",
    twitterDescription: "Conversa en el navegador con la página, PDF o imagen usando tus modelos de Ollama, según el desarrollador. Instalación, equipo, privacidad y alternativas.",
    audience: "Personas que quieren un asistente de IA en el navegador que use modelos de su propio equipo y necesitan saber si el proyecto sigue mantenido.",
    readTime: "7 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "reseña nativemind",
      "extensión nativemind",
      "nativemind ollama",
      "extensión navegador ia local",
      "asistente ia privado navegador",
      "ia navegador código abierto"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Con NativeMind conversas sobre la página, el PDF o la imagen que tienes delante usando un modelo en tu equipo, y según el desarrollador un pequeño modelo en el navegador permite probarlo antes de instalar Ollama.** **Aviso:** no hay actualizaciones desde el 23 de marzo de 2026 (versión 1.12.4), así que puede estar sin mantenimiento; comprueba que funciona con tu navegador y Ollama antes de depender de él.",
    quickAnswerTop: {
      es: {
        question: "¿Es NativeMind una app de IA local?",
        answer: "Sí, según el desarrollador: la extensión habla con un modelo de tu equipo, normalmente mediante Ollama, y dice no enviar nada a sus servidores. La búsqueda web pasa por Google.",
        bullets: [
          "Usa Ollama o prueba antes el modelo pequeño del navegador.",
          "Hay fichas en Chrome y Firefox; el README indica Edge como próximo.",
          "Gratis según la web, sin registro.",
          "La última versión es del 23 de marzo de 2026, así que puede estar sin mantenimiento."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener NativeMind",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué es NativeMind",
        anchor: "what-is-nativemind"
      },
      {
        label: "Configuración con Ollama",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Modelos locales y tus datos",
        anchor: "privacy"
      },
      {
        label: "Permisos y puntos abiertos",
        anchor: "permissions"
      },
      {
        label: "Precio y licencia",
        anchor: "pricing"
      },
      {
        label: "Alternativas",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMind es una extensión de navegador que te permite conversar con una IA sobre la página que estás viendo, con un modelo que se ejecuta en tu propio equipo."
          },
          {
            type: "plain-terms",
            text: "Instalas la extensión, ejecutas un modelo con Ollama y haces preguntas sobre páginas, PDF e imágenes; el desarrollador dice que no se envía nada a sus servidores."
          }
        ],
        items: [
          "Destacado: chat sobre páginas, PDF e imágenes en el navegador, con un modelo de prueba integrado.",
          "Vía local: según el desarrollador, la extensión ejecuta modelos mediante Ollama.",
          "Privacidad: la política del desarrollador dice no recoger, guardar ni transmitir datos personales o contenidos.",
          "Última actualización: 23 de marzo de 2026 (versión 1.12.4).",
          "Código público en GitHub bajo AGPL-3.0; gratis según la web."
        ],
        callouts: [
          {
            type: "warning",
            text: "Aviso: NativeMind no recibe ninguna actualización desde el 23 de marzo de 2026 (versión 1.12.4) y puede estar sin mantenimiento; comprueba que sigue funcionando con tu navegador y tu versión de Ollama antes de depender de ella."
          },
          {
            type: "note",
            text: "PromptQuorum no ha probado NativeMind de forma práctica. Esta reseña se basa en las páginas y el repositorio del desarrollador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener NativeMind",
        content: [
          "**Añades NativeMind desde la tienda de extensiones de tu navegador; el modelo local es una instalación aparte.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Chrome / Chromium",
            Enlace: "[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            Elemento: "Firefox",
            Enlace: "[Complementos de Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            Elemento: "Sitio web",
            Enlace: "[nativemind.app](https://nativemind.app)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad de NativeMind](https://nativemind.app/privacy/)"
          }
        ],
        note: "Chrome Web Store y Firefox Add-ons muestran la versión 1.12.3 (9 de marzo de 2026); la versión v1.12.4 de GitHub del 23 de marzo de 2026 es más reciente. El distintivo Edge del README dice “próximamente”."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "NativeMind"
        ],
        rows: [
          {
            Atributo: "Versión",
            NativeMind: "v1.12.4, publicada el 23 de marzo de 2026"
          },
          {
            Atributo: "Última actualización upstream",
            NativeMind: "23 de marzo de 2026 (GitHub)"
          },
          {
            Atributo: "Tipo",
            NativeMind: "Extensión de navegador"
          },
          {
            Atributo: "Se ejecuta",
            NativeMind: "Local: Ollama o modelo de prueba del navegador"
          },
          {
            Atributo: "Funciona con LLM locales",
            NativeMind: "Sí, según el README"
          },
          {
            Atributo: "Lee y maneja páginas",
            NativeMind: "Sí, según el sitio (modo Agente)"
          },
          {
            Atributo: "Licencia",
            NativeMind: "AGPL-3.0"
          },
          {
            Atributo: "Precio",
            NativeMind: "Gratis"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "Qué es NativeMind",
        content: [
          "**NativeMind es un asistente de panel lateral que trabaja sobre la página abierta; el modelo viene de tu propia instalación de Ollama.** El sitio web nombra a SUPERMIND PTE. LIMITED como empresa. Según el README y el sitio, ofrece:"
        ],
        items: [
          "Chat que continúa entre pestañas y resúmenes de la página en la que estás.",
          "Chat con PDF e imágenes, incluidas capturas de pantalla.",
          "Traducción de una página completa o de una selección, con vista lado a lado.",
          "Herramientas de escritura para reformular, revisar y cambiar el tono, además de acciones rápidas personalizadas.",
          "Según el sitio, un modo Agente para tareas de varios pasos, una búsqueda web local y un asistente de Gmail.",
          "Según la ficha de Chrome Web Store, una interfaz en 12 idiomas; el repositorio incluye archivos de traducción para japonés y coreano."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar NativeMind con Ollama",
        content: [
          "**La guía de macOS del desarrollador conecta NativeMind con Ollama y deja que la extensión descargue el modelo.**"
        ],
        numberedItems: [
          "Instala [Ollama](https://ollama.com), muévelo a la carpeta Aplicaciones como aconseja la guía e instala sus herramientas de línea de comandos cuando se te pida.",
          "Instala NativeMind desde Chrome Web Store o los complementos de Firefox y fíjalo en la barra de herramientas.",
          "Abre NativeMind; según la guía, detecta Ollama en el primer inicio y, si no, ofrece un botón «Re-scan for Ollama».",
          "Elige un modelo en NativeMind y selecciona «Download & Install».",
          "La guía menciona qwen3:4b (unos 4 GB de memoria) para equipos de 16 GB y qwen3:8b (unos 8 GB) para equipos de 24 GB o más."
        ],
        note: "El README ofrece además una prueba rápida con un modelo pequeño en el navegador y recomienda Ollama como vía principal. En Windows y Linux, sigue los requisitos de Ollama."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**La guía de macOS del desarrollador pide un equipo capaz de cargar el modelo; para la extensión no se indica nada.**",
        items: [
          "Guía de macOS: macOS 11 o posterior, al menos 16 GB de RAM (24 GB o más recomendados), Apple Silicon recomendado y al menos 10 GB libres.",
          "Modelo de prueba en el navegador (Qwen3-0.6B): el README recomienda 8 GB de RAM o más.",
          "Windows y Linux: consulta los requisitos de Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**Ollama es la vía recomendada: el modelo corre en tu equipo y NativeMind es la interfaz.**",
        items: [
          "El README cita Deepseek, Qwen, Llama, Gemma, Mistral, Phi y gpt-oss mediante Ollama.",
          "La guía propone qwen3:4b (unos 4 GB de memoria) para 16 GB y qwen3:8b (unos 8 GB) a partir de 24 GB.",
          "El registro de cambios también cita LM Studio como motor compatible.",
          "Un modelo pequeño en el navegador sirve para probar sin Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Tareas típicas que describe el desarrollador:**",
        items: [
          "**Resumir una página.** Abre el panel lateral en un artículo largo y pide los puntos clave.",
          "**Preguntar a un PDF.** Abre un PDF y haz preguntas sobre su texto.",
          "**Traducir en paralelo.** Traduce una página o selección junto al original.",
          "**Quick Actions.** Guarda tus propios prompts para tareas repetidas, como suavizar un correo."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Según la guía e informes de usuarios:**",
        items: [
          "Ollama no se detecta: arranca Ollama y usa “Re-scan for Ollama” en la extensión.",
          "Elegir un modelo demasiado grande para la memoria; con 16 GB empieza por el de 4B.",
          "Informe de usuario [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131): con una pasarela compatible con Ollama que lista muchos modelos, la lista puede quedar vacía tras errores HTTP 429.",
          "Informe de usuario [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102): la extensión no funciona en el navegador Arc."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Modelos locales y tus datos",
        content: [
          "**El desarrollador dice que el procesamiento se ejecuta en tu dispositivo y que NativeMind no recopila, almacena ni transmite datos personales ni contenido del usuario.** Su [política de privacidad](https://nativemind.app/privacy/), con fecha del 5 de junio de 2025, afirma además que no hay seguimiento, analítica, telemetría ni cookies, y que la extensión puede guardar datos en el almacenamiento del navegador, que puedes borrar.",
          "**Algunas acciones sí implican otros servicios.** En el código fuente, la función de búsqueda web abre una página de resultados de Google en una pestaña ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)), de modo que la consulta llega a Google. Según la guía de instalación del desarrollador, los modelos se descargan de internet antes del primer uso, y el modelo de prueba del navegador procede de un repositorio de Hugging Face citado en el código. Los sitios web que abres siguen recibiendo lo que tu navegador les envía.",
          "El README dice que puedes usar todas las funciones sin conexión a internet después de descargar un modelo. La búsqueda web es la excepción clara, porque necesita Google."
        ]
      },
      control: {
        id: "permissions",
        title: "Permisos y puntos abiertos",
        content: [
          "**La extensión pide un acceso amplio a las páginas, algo que necesita un asistente que lee páginas pero que merece una decisión consciente.** Los [ajustes del manifiesto en el código fuente](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) piden acceso a todos los sitios web, además de permisos como pestañas, scripts, navegación web, menús contextuales y almacenamiento ilimitado; la versión de Chrome usa también el panel lateral.",
          "La política de privacidad explica tres permisos: Active Tab para leer y resumir páginas, Storage para las preferencias y permisos de host para extraer el contenido de las páginas. El código pide más que esos tres, así que lee la política junto con el aviso de permisos de tu navegador.",
          "Revisa estos puntos antes de usarla con cuentas privadas:"
        ],
        items: [
          "El modo Agente y el asistente de Gmail actúan sobre páginas y correo; la web del desarrollador no dice si antes piden aprobación, así que pruébalos con una cuenta sin importancia.",
          "La versión más reciente es del 23 de marzo de 2026. Las actualizaciones del navegador y de Ollama desde entonces pueden afectarla, y un problema de seguridad descubierto ahora podría no corregirse.",
          "La política de privacidad no nombra dirección de empresa ni país; contacto por correo en [hi@nativemind.app](mailto:hi@nativemind.app)."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Precio y licencia",
        content: [
          "**La extensión es gratuita según el sitio web, que dice que no requiere registro ni hace seguimiento.** Con un modelo local no hay coste por consulta; el coste es tu hardware y la electricidad.",
          "El código está bajo AGPL-3.0 (la ficha de Firefox indica AGPL-3.0-only), así que puedes leerlo y compilarlo. La web no menciona plan de pago ni suscripción."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind frente a alternativas",
        content: [
          "Estas cuatro herramientas también llevan la IA al navegador, de formas distintas."
        ],
        columns: [
          "App",
          "Formato",
          "Precio y licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "NativeMind",
            Formato: "Extensión: Chrome, Firefox",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia clave": "Basado en Ollama; última versión mar. 2026"
          },
          {
            App: "[Page Assist](/es/local-llms/page-assist-review)",
            Formato: "Barra lateral del navegador",
            "Precio y licencia": "Gratis, MIT",
            "Diferencia clave": "IA en barra lateral para modelos locales"
          },
          {
            App: "[Nanobrowser](/es/power-local-llm/nanobrowser-review)",
            Formato: "Extensión: Chrome, Edge",
            "Precio y licencia": "Gratis, Apache-2.0",
            "Diferencia clave": "Conectas tu propio modelo"
          },
          {
            App: "[WebBrain](/es/power-local-llm/webbrain-review)",
            Formato: "Extensión: Chrome, Firefox, Edge",
            "Precio y licencia": "Gratis + modelo de pago, GPL-3.0+",
            "Diferencia clave": "Alojado por defecto, local opcional"
          },
          {
            App: "[BrowserOS](/es/power-local-llm/browseros-review)",
            Formato: "Navegador propio basado en Chromium",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia clave": "Un navegador entero, no un complemento"
          }
        ],
        note: "Los datos de las otras herramientas pueden cambiar; revisa cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona NativeMind sin conexión?",
            a: "Sí, según el README, una vez descargado un modelo. La búsqueda web es la excepción: según el código abre una página de resultados de Google y necesita conexión."
          },
          {
            q: "¿Sigue manteniéndose NativeMind?",
            a: "La última versión y el último envío son del 23 de marzo de 2026 y las tiendas muestran la 1.12.3. Nada dice que el proyecto haya terminado, pero puede estar sin mantenimiento: comprueba que funciona con tu navegador y Ollama antes de depender de él."
          },
          {
            q: "¿Qué modelos sugiere el desarrollador?",
            a: "Según la guía, qwen3:4b para 16 GB y qwen3:8b a partir de 24 GB."
          },
          {
            q: "¿Puedo usar LM Studio en vez de Ollama?",
            a: "El registro de cambios cita LM Studio y el código incluye un motor para él, mientras que el README y la web describen Ollama y el modelo de prueba del navegador."
          },
          {
            q: "¿Funciona en Edge o Brave?",
            a: "El README nombra Chrome, Firefox, Brave y Edge, pero su distintivo de Edge dice “próximamente”; las fichas en tiendas son de Chrome y Firefox."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "NativeMind merece un vistazo para usar el chat con páginas y PDF con tus modelos de Ollama en Chrome o Firefox, y el modelo del navegador facilita la primera prueba. No se actualiza desde el 23 de marzo de 2026, así que puede estar sin mantenimiento: pruébalo antes en una página sin importancia; según el desarrollador nada sale de tu equipo, pero la búsqueda web pasa por Google. Para opciones actualizadas recientemente, compara [Page Assist](/es/local-llms/page-assist-review) o [Nanobrowser](/es/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de NativeMind](https://nativemind.app) — resumen del producto, funciones, nombre de la empresa.",
          "[NativeMind en GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, licencia, actividad.",
          "[Versión v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — versión y fecha de publicación.",
          "[Registro de cambios](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — historial, compatibilidad con LM Studio.",
          "[Ajustes del manifiesto (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — permisos solicitados.",
          "[Fuente de la búsqueda web (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — cómo funciona la búsqueda.",
          "[Política de privacidad](https://nativemind.app/privacy/) — tratamiento de datos, permisos, fecha.",
          "[Guía de instalación con Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — pasos, consejos de memoria, modelos sugeridos.",
          "[Ficha de Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — versión 1.12.3, fecha de actualización, idiomas.",
          "[Ficha de complementos de Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — versión 1.12.3, licencia, permisos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Page Assist](/es/local-llms/page-assist-review) — una barra lateral de navegador para modelos locales.",
          "[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — una extensión de agente de navegador de código abierto.",
          "[Reseña de WebBrain](/es/power-local-llm/webbrain-review) — un agente de navegador con modelo alojado por defecto y opción local.",
          "[El directorio completo de software LLM local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-fr.webp",
    title: "NativeMind Avis : discuter avec pages et PDF via Ollama",
    seoTitle: "NativeMind Avis : discuter avec pages et PDF via Ollama",
    intro: "NativeMind est une extension qui ajoute un assistant IA à Chrome et Firefox et, selon son éditeur, l’exécute sur votre propre ordinateur via Ollama. Cet avis présente ses fonctions, sa mise en place, ce que couvrent ses déclarations de confidentialité et pourquoi vous devriez vérifier si le projet est encore maintenu.",
    metaDescription: "Discutez avec la page, le PDF ou l'image du navigateur avec vos modèles Ollama, selon l'éditeur. Installation, matériel, confidentialité et alternatives.",
    twitterDescription: "Discutez avec la page, le PDF ou l'image du navigateur avec vos modèles Ollama, selon l'éditeur. Installation, matériel, confidentialité et alternatives.",
    audience: "Personnes qui veulent un assistant IA dans le navigateur utilisant des modèles sur leur propre ordinateur et qui doivent savoir si le projet est encore maintenu.",
    readTime: "7 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "avis nativemind",
      "extension nativemind",
      "nativemind ollama",
      "extension navigateur ia locale",
      "assistant ia privé navigateur",
      "ia navigateur open source"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**NativeMind permet de discuter avec la page, le PDF ou l'image à l'écran grâce à un modèle sur votre machine, et selon l'éditeur un petit modèle dans le navigateur permet de l'essayer avant d'installer Ollama.** **Avertissement :** aucune mise à jour depuis le 23 mars 2026 (version 1.12.4), le projet n'est peut-être plus maintenu ; vérifiez qu'il fonctionne avec votre navigateur et Ollama avant de vous y fier.",
    quickAnswerTop: {
      fr: {
        question: "NativeMind est-il une application d'IA locale ?",
        answer: "Oui, selon l'éditeur : l'extension dialogue avec un modèle sur votre machine, en général via Ollama, et n'envoie rien à ses serveurs d'après lui. La recherche web passe par Google.",
        bullets: [
          "Utilisez Ollama ou essayez d'abord le petit modèle dans le navigateur.",
          "Les boutiques Chrome et Firefox le proposent ; le README indique Edge « bientôt ».",
          "Gratuit selon le site, sans inscription.",
          "La dernière version date du 23 mars 2026 : le projet n’est peut-être plus maintenu."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir NativeMind",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’est NativeMind",
        anchor: "what-is-nativemind"
      },
      {
        label: "Installation avec Ollama",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d'utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Modèles locaux et vos données",
        anchor: "privacy"
      },
      {
        label: "Autorisations et points ouverts",
        anchor: "permissions"
      },
      {
        label: "Prix et licence",
        anchor: "pricing"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMind est une extension de navigateur qui permet de dialoguer avec une IA à propos de la page consultée, avec un modèle exécuté sur votre propre ordinateur."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’extension, exécutez un modèle via Ollama et posez des questions sur des pages, PDF et images ; l’éditeur affirme que rien n’est envoyé à ses serveurs."
          }
        ],
        items: [
          "Point fort : discussion sur pages, PDF et images dans le navigateur, avec un modèle d'essai intégré.",
          "Voie locale : selon l'éditeur, l'extension exécute les modèles via Ollama.",
          "Vie privée : la politique de l'éditeur indique ne collecter, stocker ni transmettre données personnelles ou contenus.",
          "Dernière mise à jour : 23 mars 2026 (version 1.12.4).",
          "Code public sur GitHub sous AGPL-3.0 ; gratuit selon le site."
        ],
        callouts: [
          {
            type: "warning",
            text: "Avertissement : NativeMind n’a reçu aucune mise à jour depuis le 23 mars 2026 (version 1.12.4) et n’est peut-être plus maintenu ; vérifiez qu’il fonctionne encore avec votre navigateur et votre version d’Ollama avant de vous y fier."
          },
          {
            type: "note",
            text: "PromptQuorum n'a pas essayé NativeMind en pratique. Cet article s'appuie sur les pages et le dépôt de l'éditeur."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir NativeMind",
        content: [
          "**Vous ajoutez NativeMind depuis la boutique de modules de votre navigateur ; le modèle local s’installe séparément.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Chrome / Chromium",
            Lien: "[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            "Élément": "Firefox",
            Lien: "[Modules Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            "Élément": "Code source",
            Lien: "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            "Élément": "Site web",
            Lien: "[nativemind.app](https://nativemind.app)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité NativeMind](https://nativemind.app/privacy/)"
          }
        ],
        note: "Les fiches Chrome Web Store et Firefox Add-ons affichent la version 1.12.3 (9 mars 2026) ; la version GitHub v1.12.4 du 23 mars 2026 est plus récente. Le badge Edge du README indique « bientôt »."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "NativeMind"
        ],
        rows: [
          {
            Attribut: "Version",
            NativeMind: "v1.12.4, publiée le 23 mars 2026"
          },
          {
            Attribut: "Dernière mise à jour amont",
            NativeMind: "23 mars 2026 (GitHub)"
          },
          {
            Attribut: "Type",
            NativeMind: "Extension de navigateur"
          },
          {
            Attribut: "Exécution",
            NativeMind: "Local : Ollama ou modèle d’essai intégré"
          },
          {
            Attribut: "Compatible LLM locaux",
            NativeMind: "Oui, selon le README"
          },
          {
            Attribut: "Lit et pilote les pages",
            NativeMind: "Oui, selon le site (mode Agent)"
          },
          {
            Attribut: "Licence",
            NativeMind: "AGPL-3.0"
          },
          {
            Attribut: "Prix",
            NativeMind: "Gratuit"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "Ce qu’est NativeMind",
        content: [
          "**NativeMind est un assistant en panneau latéral qui travaille sur la page ouverte ; le modèle provient de votre propre installation d’Ollama.** Le site nomme SUPERMIND PTE. LIMITED comme société. Selon le README et le site, il propose :"
        ],
        items: [
          "Un chat qui se poursuit d’un onglet à l’autre et des résumés de la page consultée.",
          "Le chat avec des PDF et des images, y compris des captures d’écran.",
          "La traduction d’une page entière ou d’une sélection, avec affichage côte à côte.",
          "Des outils d’écriture pour reformuler, relire et ajuster le ton, ainsi que des actions rapides personnalisées.",
          "Selon le site, un mode Agent pour les tâches en plusieurs étapes, une recherche web locale et un assistant Gmail.",
          "Selon la fiche du Chrome Web Store, une interface en 12 langues ; le dépôt contient des fichiers de traduction pour le japonais et le coréen."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurer NativeMind avec Ollama",
        content: [
          "**Le guide macOS de l'éditeur relie NativeMind à Ollama et laisse l'extension télécharger le modèle.**"
        ],
        numberedItems: [
          "Installez [Ollama](https://ollama.com), placez-le dans le dossier Applications comme le conseille le guide et installez ses outils en ligne de commande lorsqu’on vous le demande.",
          "Installez NativeMind depuis le Chrome Web Store ou les modules Firefox et épinglez-le à la barre d’outils.",
          "Ouvrez NativeMind ; selon le guide, il détecte Ollama au premier lancement et propose sinon un bouton « Re-scan for Ollama ».",
          "Choisissez un modèle dans NativeMind et sélectionnez « Download & Install ».",
          "Le guide cite qwen3:4b (environ 4 Go de mémoire) pour les machines de 16 Go et qwen3:8b (environ 8 Go) pour celles de 24 Go ou plus."
        ],
        note: "Le README propose aussi un essai rapide avec un petit modèle dans le navigateur et recommande Ollama comme voie principale. Sous Windows et Linux, suivez les exigences d'Ollama."
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        content: "**Le guide macOS de l'éditeur demande une machine capable d'accueillir le modèle ; rien n'est indiqué pour l'extension seule.**",
        items: [
          "Guide macOS : macOS 11 ou plus récent, au moins 16 Go de RAM (24 Go ou plus conseillés), Apple Silicon conseillé et au moins 10 Go d'espace disque.",
          "Modèle d'essai dans le navigateur (Qwen3-0.6B) : le README conseille au moins 8 Go de RAM.",
          "Windows et Linux : consultez les exigences d'Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Ollama est la voie recommandée : le modèle tourne sur votre machine et NativeMind sert d'interface.**",
        items: [
          "Le README cite Deepseek, Qwen, Llama, Gemma, Mistral, Phi et gpt-oss via Ollama.",
          "Le guide propose qwen3:4b (environ 4 Go de mémoire) pour 16 Go et qwen3:8b (environ 8 Go) à partir de 24 Go.",
          "Le journal des modifications cite aussi LM Studio comme moteur pris en charge.",
          "Un petit modèle dans le navigateur permet un essai rapide sans Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        content: "**Tâches typiques décrites par l'éditeur :**",
        items: [
          "**Résumer une page.** Ouvrez le panneau latéral sur un long article et demandez les points clés.",
          "**Interroger un PDF.** Ouvrez un PDF et posez des questions sur son texte.",
          "**Traduire côte à côte.** Traduisez une page ou une sélection à côté de l'original.",
          "**Quick Actions.** Enregistrez vos prompts pour les tâches répétées, comme adoucir le ton d'un e-mail."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**D'après le guide et des signalements d'utilisateurs :**",
        items: [
          "Ollama non détecté : lancez Ollama puis utilisez « Re-scan for Ollama » dans l'extension.",
          "Choisir un modèle trop grand pour la mémoire ; commencez par le 4B avec 16 Go.",
          "Signalement [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131) : avec une passerelle compatible Ollama listant beaucoup de modèles, la liste peut rester vide après des erreurs HTTP 429.",
          "Signalement [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102) : l'extension ne fonctionne pas dans le navigateur Arc."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Modèles locaux et vos données",
        content: [
          "**L’éditeur affirme que le traitement s’exécute sur votre appareil et que NativeMind ne collecte, ne conserve ni ne transmet de données personnelles ou de contenus utilisateur.** Sa [politique de confidentialité](https://nativemind.app/privacy/), datée du 5 juin 2025, indique aussi l’absence de suivi, d’analyse, de télémétrie et de cookies, et que l’extension peut conserver des données dans le stockage du navigateur, que vous pouvez effacer.",
          "**Certaines actions impliquent malgré tout d’autres services.** Dans le code source, la fonction de recherche web ouvre une page de résultats Google dans un onglet ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)) : la requête atteint donc Google. Selon le guide d’installation de l’éditeur, les modèles sont téléchargés depuis Internet avant la première utilisation, et le modèle d’essai du navigateur provient d’un dépôt Hugging Face cité dans le code. Les sites que vous ouvrez reçoivent toujours ce que votre navigateur leur envoie.",
          "Le README indique que toutes les fonctions s’utilisent sans connexion Internet après le téléchargement d’un modèle. La recherche web est l’exception évidente, car elle nécessite Google."
        ]
      },
      control: {
        id: "permissions",
        title: "Autorisations et points ouverts",
        content: [
          "**L’extension demande un large accès aux pages, ce dont un assistant qui lit les pages a besoin mais qui mérite une décision réfléchie.** Les [paramètres du manifeste dans le code source](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) demandent l’accès à tous les sites, ainsi que des autorisations comme les onglets, les scripts, la navigation web, les menus contextuels et le stockage illimité ; la version Chrome utilise aussi le panneau latéral.",
          "La politique de confidentialité explique trois autorisations : Active Tab pour lire et résumer les pages, Storage pour les préférences et les autorisations d’hôte pour extraire le contenu des pages. Le code en demande davantage ; lisez donc la politique avec la demande d’autorisation de votre navigateur.",
          "Vérifiez ces points avant de l’utiliser avec des comptes privés :"
        ],
        items: [
          "Le mode Agent et l’assistant Gmail agissent sur les pages et les e-mails ; le site de l’éditeur ne dit pas s’ils demandent d’abord une validation, essayez-les donc sur un compte sans enjeu.",
          "La version la plus récente date du 23 mars 2026. Les mises à jour du navigateur et d’Ollama depuis peuvent l’affecter, et un problème de sécurité découvert maintenant risque de ne pas être corrigé.",
          "La politique de confidentialité ne nomme ni adresse d’entreprise ni pays ; contact par e-mail à [hi@nativemind.app](mailto:hi@nativemind.app)."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Prix et licence",
        content: [
          "**L’extension est gratuite selon le site, qui indique qu’elle ne demande aucune inscription et ne fait aucun suivi.** Avec un modèle local, il n’y a pas de frais par requête ; le coût est celui de votre matériel et de l’électricité.",
          "Le code est sous AGPL-3.0 (la fiche Firefox indique AGPL-3.0-only) : vous pouvez le lire et le compiler à partir des sources. Le site ne mentionne ni offre payante ni abonnement."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind face aux alternatives",
        content: [
          "Ces quatre outils amènent aussi l’IA dans le navigateur, sous des formes différentes."
        ],
        columns: [
          "Application",
          "Forme",
          "Prix et licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "NativeMind",
            Forme: "Extension : Chrome, Firefox",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Différence clé": "Basé sur Ollama ; dernière version mars 2026"
          },
          {
            Application: "[Page Assist](/fr/local-llms/page-assist-review)",
            Forme: "Barre latérale du navigateur",
            "Prix et licence": "Gratuit, MIT",
            "Différence clé": "IA en barre latérale pour modèles locaux"
          },
          {
            Application: "[Nanobrowser](/fr/power-local-llm/nanobrowser-review)",
            Forme: "Extension : Chrome, Edge",
            "Prix et licence": "Gratuit, Apache-2.0",
            "Différence clé": "Vous branchez votre propre modèle"
          },
          {
            Application: "[WebBrain](/fr/power-local-llm/webbrain-review)",
            Forme: "Extension : Chrome, Firefox, Edge",
            "Prix et licence": "Gratuit + modèle payant, GPL-3.0+",
            "Différence clé": "Hébergé par défaut, local en option"
          },
          {
            Application: "[BrowserOS](/fr/power-local-llm/browseros-review)",
            Forme: "Navigateur Chromium dédié",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Différence clé": "Un navigateur entier, pas un module"
          }
        ],
        note: "Les informations sur les autres outils peuvent changer ; vérifiez chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "NativeMind fonctionne-t-il hors ligne ?",
            a: "Oui, selon le README, une fois un modèle téléchargé. Exception : la recherche web, qui d'après le code source ouvre une page de résultats Google et nécessite une connexion."
          },
          {
            q: "NativeMind est-il encore maintenu ?",
            a: "La dernière version et le dernier envoi datent du 23 mars 2026 et les boutiques affichent 1.12.3. Rien n'annonce la fin du projet, mais il n'est peut-être plus maintenu : vérifiez son fonctionnement avec votre navigateur et Ollama avant de vous y fier."
          },
          {
            q: "Quels modèles l'éditeur conseille-t-il ?",
            a: "Selon le guide, qwen3:4b pour 16 Go et qwen3:8b à partir de 24 Go."
          },
          {
            q: "Puis-je utiliser LM Studio au lieu d'Ollama ?",
            a: "Le journal des modifications cite LM Studio et le code contient un moteur pour lui, tandis que le README et le site décrivent Ollama et le modèle d'essai dans le navigateur."
          },
          {
            q: "Fonctionne-t-il avec Edge ou Brave ?",
            a: "Le README cite Chrome, Firefox, Brave et Edge, mais son badge Edge indique « bientôt » ; les boutiques concernent Chrome et Firefox."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NativeMind mérite un coup d’œil pour tester la discussion avec pages et PDF avec vos modèles Ollama dans Chrome ou Firefox, et le modèle dans le navigateur facilite le premier essai. Sans mise à jour depuis le 23 mars 2026, le projet n'est peut-être plus maintenu : testez-le d'abord sur une page sans enjeu ; selon l'éditeur rien ne quitte votre appareil, mais la recherche web passe par Google. Pour des options mises à jour récemment, comparez [Page Assist](/fr/local-llms/page-assist-review) ou [Nanobrowser](/fr/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de NativeMind](https://nativemind.app) — présentation, fonctions, nom de la société.",
          "[NativeMind sur GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, licence, activité.",
          "[Version v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — version et date de publication.",
          "[Journal des modifications](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — historique, prise en charge de LM Studio.",
          "[Paramètres du manifeste (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — autorisations demandées.",
          "[Source de la recherche web (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — fonctionnement de la recherche.",
          "[Politique de confidentialité](https://nativemind.app/privacy/) — traitement des données, autorisations, date.",
          "[Guide d’installation d’Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — étapes, conseils de mémoire, modèles suggérés.",
          "[Fiche du Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — version 1.12.3, date de mise à jour, langues.",
          "[Fiche des modules Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — version 1.12.3, licence, autorisations."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Page Assist](/fr/local-llms/page-assist-review) — une barre latérale de navigateur pour modèles locaux.",
          "[Avis Nanobrowser](/fr/power-local-llm/nanobrowser-review) — une extension d’agent de navigateur open source.",
          "[Avis WebBrain](/fr/power-local-llm/webbrain-review) — un agent de navigateur à modèle hébergé par défaut et option locale.",
          "[Le répertoire complet des logiciels LLM locaux](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-ja.webp",
    title: "NativeMindレビュー：Ollamaでページ・PDFとチャット",
    seoTitle: "NativeMindレビュー：OllamaでページとPDFに質問",
    intro: "NativeMindは、ChromeとFirefoxにAIアシスタントを追加するブラウザ拡張機能で、開発元によればOllama経由で自分のパソコン上で動作します。このレビューでは、機能、セットアップ、プライバシーに関する説明の範囲、そしてプロジェクトがまだ保守されているかを確認すべき理由を解説します。",
    metaDescription: "開発元によると、ブラウザのページ・PDF・画像について自分のOllamaモデルと会話できます。セットアップ手順、必要な環境、プライバシー、代替ツールを解説。",
    twitterDescription: "開発元によると、ブラウザのページ・PDF・画像について自分のOllamaモデルと会話できます。セットアップ手順、必要な環境、プライバシー、代替ツールを解説。",
    audience: "自分のパソコン上のモデルを使うAIアシスタントをブラウザで使いたい方と、プロジェクトがまだ保守されているか知りたい方。",
    readTime: "7分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "nativemind レビュー",
      "nativemind 拡張機能",
      "nativemind ollama",
      "ローカルai ブラウザ拡張",
      "プライベートai ブラウザ",
      "オープンソース ブラウザai"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**NativeMindは、表示中のページ、PDF、画像について自分のPC上のモデルと会話できる拡張機能です。開発元によると、ブラウザ内の小型モデルを使えば、Ollamaを入れる前に試せます。** **警告：**2026年3月23日（バージョン1.12.4）以降は更新がなく、メンテナンスされていない可能性があります。利用前にお使いのブラウザとOllamaで動くか確認してください。",
    quickAnswerTop: {
      ja: {
        question: "NativeMindはローカルAIアプリですか？",
        answer: "はい、開発元の説明ではそうです。拡張機能は通常Ollama経由で手元のPCのモデルと通信し、開発元のサーバーには何も送らないとしています。ウェブ検索はGoogleを経由します。",
        bullets: [
          "Ollamaを使うか、まずブラウザ内の小型モデルで試せます。",
          "ChromeとFirefoxのストアで配布されています。READMEはEdgeを近日対応としています。",
          "公式サイトによると登録不要で無料です。",
          "最新リリースは2026年3月23日付で、メンテナンスされていない可能性があります。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "NativeMindの入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "NativeMindとは",
        anchor: "what-is-nativemind"
      },
      {
        label: "Ollamaでのセットアップ",
        anchor: "setup"
      },
      {
        label: "動作に必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "ローカルモデルとデータ",
        anchor: "privacy"
      },
      {
        label: "権限と未確認の点",
        anchor: "permissions"
      },
      {
        label: "価格とライセンス",
        anchor: "pricing"
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMindは、開いているページについて、自分のパソコン上で動くモデルのAIとチャットできるブラウザ拡張機能です。"
          },
          {
            type: "plain-terms",
            text: "拡張機能を入れ、Ollamaでモデルを動かし、ページ、PDF、画像について質問します。開発元によれば、データは開発元のサーバーに送られません。"
          }
        ],
        items: [
          "特長：ブラウザ内でページ、PDF、画像について会話でき、内蔵の試用モデルもあります。",
          "ローカル利用：開発元によると、Ollama経由でモデルを実行します。",
          "プライバシー：開発元のポリシーは、個人データやコンテンツを収集・保存・送信しないとしています。",
          "最終更新：2026年3月23日（バージョン1.12.4）。",
          "コードはAGPL-3.0でGitHubに公開、公式サイトによると無料です。"
        ],
        callouts: [
          {
            type: "warning",
            text: "警告：NativeMindは2026年3月23日（バージョン1.12.4）以降、更新がありません。保守されていない可能性があるため、利用前に、お使いのブラウザとOllamaのバージョンで今も動作するか確認してください。"
          },
          {
            type: "note",
            text: "PromptQuorumはNativeMindを実機で検証していません。本レビューは開発元の公開ページとリポジトリに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "NativeMindの入手",
        content: [
          "**NativeMindはブラウザの拡張機能ストアから追加します。ローカルモデルは別途インストールが必要です。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "Chrome / Chromium",
            "リンク": "[Chromeウェブストア](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            "項目": "Firefox",
            "リンク": "[Firefoxアドオン](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            "項目": "ウェブサイト",
            "リンク": "[nativemind.app](https://nativemind.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[NativeMindのプライバシーポリシー](https://nativemind.app/privacy/)"
          }
        ],
        note: "Chrome Web StoreとFirefox Add-onsの版は1.12.3（2026年3月9日）です。GitHubのv1.12.4（2026年3月23日）の方が新しい版です。READMEのEdgeバッジは「近日対応」です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "NativeMind"
        ],
        rows: [
          {
            "項目": "バージョン",
            NativeMind: "v1.12.4（2026年3月23日公開）"
          },
          {
            "項目": "最終アップストリーム更新",
            NativeMind: "2026年3月23日（GitHub）"
          },
          {
            "項目": "種類",
            NativeMind: "ブラウザ拡張機能"
          },
          {
            "項目": "動作方式",
            NativeMind: "ローカル：Ollamaまたはブラウザ内試用モデル"
          },
          {
            "項目": "ローカルLLM対応",
            NativeMind: "あり（READMEによる）"
          },
          {
            "項目": "ページの読み取り・操作",
            NativeMind: "あり（ウェブサイトのエージェントモード）"
          },
          {
            "項目": "ライセンス",
            NativeMind: "AGPL-3.0"
          },
          {
            "項目": "価格",
            NativeMind: "無料"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "NativeMindとは",
        content: [
          "**NativeMindは、開いているページ上で動くサイドパネル型のアシスタントで、モデルは自分のOllamaから使います。** ウェブサイトは運営会社としてSUPERMIND PTE. LIMITEDを挙げています。READMEとウェブサイトによれば、次の機能があります。"
        ],
        items: [
          "タブをまたいで続くチャットと、表示中のページの要約。",
          "PDFや画像（スクリーンショットを含む）とのチャット。",
          "ページ全体または選択部分の翻訳（原文と訳文の並列表示）。",
          "書き直し、校正、トーン調整などの文章ツールと、カスタムのクイックアクション。",
          "ウェブサイトによれば、複数手順のタスク向けエージェントモード、ローカルのウェブ検索、Gmailアシスタント。",
          "Chromeウェブストアの掲載情報では画面表示が12言語に対応しており、日本語の翻訳ファイル（ja.json）もリポジトリに含まれています。"
        ]
      },
      setup: {
        id: "setup",
        title: "OllamaでNativeMindをセットアップする",
        content: [
          "**開発元のmacOS向けガイドは、NativeMindをOllamaに接続し、拡張機能からモデルをダウンロードする手順です。**"
        ],
        numberedItems: [
          "[Ollama](https://ollama.com)をインストールし、ガイドの助言どおりアプリケーションフォルダに移動して、求められたらコマンドラインツールを導入します。",
          "ChromeウェブストアまたはFirefoxアドオンからNativeMindをインストールし、ツールバーにピン留めします。",
          "NativeMindを開きます。ガイドによれば初回起動時にOllamaを検出し、検出されない場合は「Re-scan for Ollama」ボタンが表示されます。",
          "NativeMindでモデルを選び、「Download & Install」を選択します。",
          "ガイドは、16 GBのマシンにはqwen3:4b（メモリ約4 GB）、24 GB以上のマシンにはqwen3:8b（約8 GB）を挙げています。"
        ],
        note: "READMEはブラウザ内の小型モデルでの試用も案内し、主な方法としてOllamaを勧めています。WindowsとLinuxはOllamaの要件に従ってください。"
      },
      hardware: {
        id: "hardware",
        title: "動作に必要なハードウェア",
        content: "**開発元のmacOS向けガイドは、モデルを載せられるPCを前提にしています。拡張機能単体の要件は示されていません。**",
        items: [
          "macOSガイド：macOS 11以降、RAM 16 GB以上（24 GB以上推奨）、Apple Silicon推奨、空き容量10 GB以上。",
          "ブラウザ内の試用モデル（Qwen3-0.6B）：READMEはRAM 8 GB以上を推奨しています。",
          "WindowsとLinux：Ollamaの要件を確認してください。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**推奨はOllama経由です。モデルは手元のPCで動き、NativeMindが操作画面になります。**",
        items: [
          "READMEはOllama経由のDeepseek、Qwen、Llama、Gemma、Mistral、Phi、gpt-ossを挙げています。",
          "ガイドは16 GB機にqwen3:4b（メモリ約4 GB）、24 GB以上にqwen3:8b（約8 GB）を勧めています。",
          "変更履歴にはLM Studio対応も記載されています。",
          "Ollamaなしでも、ブラウザ内の小型モデルで手軽に試せます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**開発元が示す主な使い方です。**",
        items: [
          "**ページの要約。** 長い記事でサイドパネルを開き、要点を尋ねます。",
          "**PDFに質問。** PDFを開いて本文について質問します。",
          "**対訳表示。** ページや選択範囲を原文と並べて翻訳します。",
          "**Quick Actions。** 敬語への言い換えなど、繰り返す作業のプロンプトを保存します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**セットアップガイドとユーザー報告に基づく注意点です。**",
        items: [
          "Ollamaが検出されない場合は、Ollamaを起動して拡張機能の「Re-scan for Ollama」を使います。",
          "メモリに対して大きすぎるモデルを選ばないこと。16 GBなら4Bから始めます。",
          "ユーザー報告[#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131)：多数のモデルを返すOllama互換ゲートウェイでは、HTTP 429エラーの後にモデル一覧が空のままになることがあります。",
          "ユーザー報告[#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102)：Arcブラウザでは動作しません。"
        ]
      },
      localCloud: {
        id: "privacy",
        title: "ローカルモデルとデータ",
        content: [
          "**開発元は、処理は端末上で行われ、NativeMindは個人データやユーザーのコンテンツを収集・保存・送信しないとしています。** 2025年6月5日付の[プライバシーポリシー](https://nativemind.app/privacy/)は、トラッキング、分析、テレメトリ、クッキーもないとし、拡張機能がブラウザのストレージにデータを保持する場合があり、削除できると述べています。",
          "**それでも他のサービスが関わる操作があります。** ソースコードでは、ウェブ検索機能はGoogleの検索結果ページをタブで開くため（[search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)）、検索語はGoogleに届きます。開発元のセットアップガイドによれば、モデルは初回利用前にインターネットからダウンロードされ、ブラウザ内の試用モデルはソースに記載のHugging Faceのリポジトリから取得されます。開いたウェブサイトには、これまでどおりブラウザが送る情報が届きます。",
          "READMEは、モデルをダウンロードした後はインターネット接続なしですべての機能を使えるとしています。ただしウェブ検索はGoogleが必要なため、明確な例外です。"
        ]
      },
      control: {
        id: "permissions",
        title: "権限と未確認の点",
        content: [
          "**この拡張機能は広範なページアクセスを求めます。ページを読むアシスタントには必要ですが、慎重に判断すべき点です。** [ソース内のマニフェスト設定](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts)は、すべてのウェブサイトへのアクセスに加え、タブ、スクリプト、ウェブナビゲーション、コンテキストメニュー、無制限ストレージなどの権限を要求しています。Chrome版はサイドパネルも使います。",
          "プライバシーポリシーは3つの権限を説明しています。ページの読み取りと要約のためのActive Tab、設定を保存するStorage、ページ内容を抽出するためのホスト権限です。ソースの要求はこの3つより多いため、ポリシーとブラウザの権限確認画面を合わせて読んでください。",
          "個人のアカウントで使う前に、次の点を確認してください。"
        ],
        items: [
          "エージェントモードとGmailアシスタントはページやメールを操作します。開発元のサイトには事前に承認を求めるかの記載がないため、まず影響のないアカウントで試してください。",
          "最新リリースは2026年3月23日付です。それ以降のブラウザやOllamaの更新で動作に影響が出る可能性があり、今見つかったセキュリティ上の問題が修正されない可能性もあります。",
          "プライバシーポリシーには会社の住所や国の記載がありません。連絡先はメールの[hi@nativemind.app](mailto:hi@nativemind.app)です。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "価格とライセンス",
        content: [
          "**ウェブサイトによれば、拡張機能は無料で、登録は不要、トラッキングもありません。** ローカルモデルを使えばリクエストごとの料金はかからず、費用は自分のハードウェアと電気代です。",
          "コードはAGPL-3.0で公開されています（Firefoxアドオンの掲載ではAGPL-3.0-only）。ソースを読み、自分でビルドできます。公式サイトに有料プランやサブスクリプションの記載はありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMindと代替ツールの比較",
        content: [
          "次の4つのツールも、それぞれ異なる形でブラウザにAIを取り入れます。"
        ],
        columns: [
          "アプリ",
          "形態",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "NativeMind",
            "形態": "拡張機能：Chrome、Firefox",
            "価格・ライセンス": "無料、AGPL-3.0",
            "主な違い": "Ollama前提。最新版は2026年3月"
          },
          {
            "アプリ": "[Page Assist](/ja/local-llms/page-assist-review)",
            "形態": "ブラウザのサイドバー",
            "価格・ライセンス": "無料、MIT",
            "主な違い": "ローカルモデル向けサイドバーAI"
          },
          {
            "アプリ": "[Nanobrowser](/ja/power-local-llm/nanobrowser-review)",
            "形態": "拡張機能：Chrome、Edge",
            "価格・ライセンス": "無料、Apache-2.0",
            "主な違い": "自分のモデルを接続"
          },
          {
            "アプリ": "[WebBrain](/ja/power-local-llm/webbrain-review)",
            "形態": "拡張機能：Chrome、Firefox、Edge",
            "価格・ライセンス": "無料＋有料モデル、GPL-3.0+",
            "主な違い": "初期はホスト型、ローカルは任意"
          },
          {
            "アプリ": "[BrowserOS](/ja/power-local-llm/browseros-review)",
            "形態": "Chromiumベースの専用ブラウザ",
            "価格・ライセンス": "無料、AGPL-3.0",
            "主な違い": "アドオンではなくブラウザ全体"
          }
        ],
        note: "他ツールの情報は変わることがあります。各プロジェクトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "オフラインで使えますか？",
            a: "はい。READMEによると、モデルをダウンロードすれば使えます。例外はウェブ検索で、ソースコードではGoogleの検索結果ページを開くため接続が必要です。"
          },
          {
            q: "今もメンテナンスされていますか？",
            a: "最後のリリースとプッシュは2026年3月23日で、ストアの版は1.12.3です。終了の告知はありませんが、メンテナンスされていない可能性があるため、利用前にブラウザとOllamaで動作を確認してください。"
          },
          {
            q: "開発元のおすすめモデルは？",
            a: "ガイドでは16 GB機にqwen3:4b、24 GB以上にqwen3:8bです。"
          },
          {
            q: "OllamaではなくLM Studioを使えますか？",
            a: "変更履歴はLM Studio対応を挙げ、ソースにもバックエンドがあります。READMEと公式サイトはOllamaとブラウザ内モデルを説明しています。"
          },
          {
            q: "EdgeやBraveで使えますか？",
            a: "READMEはChrome、Firefox、Brave、Edgeを挙げますが、Edgeのバッジは「近日対応」です。ストア配布はChromeとFirefoxです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "自分のOllamaモデルでページやPDFとの会話を試すには手軽で、ブラウザ内モデルのおかげで最初の確認も簡単です。2026年3月23日以降更新がなく、メンテナンスされていない可能性があるため、まず影響のないページで試してください。開発元は端末から何も出ないとしていますが、ウェブ検索はGoogleを経由します。最近更新された選択肢は[Page Assist](/ja/local-llms/page-assist-review)や[Nanobrowser](/ja/power-local-llm/nanobrowser-review)と比較してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[NativeMindのウェブサイト](https://nativemind.app) — 製品概要、機能、会社名。",
          "[GitHubのNativeMind](https://github.com/NativeMindBrowser/NativeMindExtension) — README、ライセンス、更新状況。",
          "[リリースv1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — バージョンと公開日。",
          "[変更履歴](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — リリース履歴、LM Studio対応。",
          "[マニフェスト設定（wxt.config.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — 要求される権限。",
          "[ウェブ検索のソース（search.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — 検索機能の仕組み。",
          "[プライバシーポリシー](https://nativemind.app/privacy/) — データの扱い、権限、日付。",
          "[Ollamaセットアップガイド](https://nativemind.app/blog/tutorial/ollama-setup) — 手順、メモリの目安、推奨モデル。",
          "[Chromeウェブストアの掲載](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — バージョン1.12.3、更新日、対応言語。",
          "[Firefoxアドオンの掲載](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — バージョン1.12.3、ライセンス、権限。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Page Assistレビュー](/ja/local-llms/page-assist-review) — ローカルモデル向けのブラウザサイドバー。",
          "[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review) — オープンソースのブラウザエージェント拡張。",
          "[WebBrainレビュー](/ja/power-local-llm/webbrain-review) — 初期はホスト型でローカルも選べるブラウザエージェント。",
          "[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — さらに多くのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-zh.webp",
    title: "NativeMind 评测：Ollama 网页与 PDF 对话",
    seoTitle: "NativeMind 评测：Ollama 网页与 PDF 对话",
    intro: "NativeMind 是一款为 Chrome 和 Firefox 添加 AI 助手的浏览器扩展，据开发者称，它通过 Ollama 在你自己的电脑上运行。本评测说明它能做什么、如何设置、其隐私声明涵盖哪些内容，以及为什么应先确认项目是否仍在维护。",
    metaDescription: "据开发者介绍，可在浏览器里用自己的 Ollama 模型就当前网页、PDF 或图片提问。本文给出安装步骤、硬件要求、隐私数据流向与几款可替代的工具。",
    twitterDescription: "据开发者介绍，可在浏览器里用自己的 Ollama 模型就当前网页、PDF 或图片提问。本文给出安装步骤、硬件要求、隐私数据流向与几款可替代的工具。",
    audience: "想在浏览器中使用本机模型的 AI 助手，并需要了解项目是否仍在维护的读者。",
    readTime: "阅读约7分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "nativemind 评测",
      "nativemind 扩展",
      "nativemind ollama",
      "本地 ai 浏览器扩展",
      "私密 ai 浏览器助手",
      "开源 浏览器 ai"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**NativeMind 让你用自己电脑上的模型，就当前网页、PDF 或图片进行对话；据开发者介绍，浏览器内置的小模型可让你在安装 Ollama 之前先试用。** **警告：**自 2026 年 3 月 23 日（1.12.4 版）以来没有更新，项目可能已停止维护；依赖它之前请确认能与你的浏览器和 Ollama 配合使用。",
    quickAnswerTop: {
      zh: {
        question: "NativeMind 是本地 AI 应用吗？",
        answer: "是的，据开发者介绍：扩展通常通过 Ollama 与你电脑上的模型通信，且称不会向其服务器发送任何数据。网页搜索会经过 Google。",
        bullets: [
          "可用 Ollama，也可先试用浏览器内的小模型。",
          "Chrome 和 Firefox 应用商店均有上架；README 称 Edge 即将支持。",
          "据官网免费，无需注册。",
          "最新版本日期为 2026 年 3 月 23 日，项目可能已停止维护。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 NativeMind",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "NativeMind 是什么",
        anchor: "what-is-nativemind"
      },
      {
        label: "用 Ollama 设置",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见问题与错误",
        anchor: "common-mistakes"
      },
      {
        label: "本地模型与你的数据",
        anchor: "privacy"
      },
      {
        label: "权限与待确认事项",
        anchor: "permissions"
      },
      {
        label: "价格与许可证",
        anchor: "pricing"
      },
      {
        label: "替代方案",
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
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMind 是一款浏览器扩展，让你针对当前页面与 AI 聊天，模型运行在你自己的电脑上。"
          },
          {
            type: "plain-terms",
            text: "安装扩展，通过 Ollama 运行模型，就可以就网页、PDF 和图片提问；开发者称不会向其服务器发送任何内容。"
          }
        ],
        items: [
          "亮点：在浏览器中就网页、PDF 和图片对话，并带内置试用模型。",
          "本地方式：据开发者介绍，扩展通过 Ollama 运行模型。",
          "隐私：开发者的隐私政策称不收集、存储或传输个人数据和用户内容。",
          "最近更新：2026 年 3 月 23 日（1.12.4 版）。",
          "代码以 AGPL-3.0 公开在 GitHub；据官网免费。"
        ],
        callouts: [
          {
            type: "warning",
            text: "警告：NativeMind 自 2026 年 3 月 23 日（版本 1.12.4）起没有任何更新，可能已无人维护；在依赖它之前，请先确认它在你的浏览器和 Ollama 版本下仍能正常工作。"
          },
          {
            type: "note",
            text: "PromptQuorum 未对 NativeMind 进行实际上手测试。本文依据开发者的公开页面和代码仓库。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 NativeMind",
        content: [
          "**你可以从浏览器的扩展商店添加 NativeMind；本地模型需另行安装。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "Chrome / Chromium",
            "链接": "[Chrome 应用商店](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            "项目": "Firefox",
            "链接": "[Firefox 附加组件](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            "项目": "官网",
            "链接": "[nativemind.app](https://nativemind.app)"
          },
          {
            "项目": "隐私政策",
            "链接": "[NativeMind 隐私政策](https://nativemind.app/privacy/)"
          }
        ],
        note: "Chrome 应用商店和 Firefox 附加组件页显示 1.12.3 版（2026 年 3 月 9 日）；GitHub 上 2026 年 3 月 23 日的 v1.12.4 更新。README 的 Edge 徽章显示即将支持。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "属性",
          "NativeMind"
        ],
        rows: [
          {
            "属性": "版本",
            NativeMind: "v1.12.4，2026 年 3 月 23 日发布"
          },
          {
            "属性": "上游最近更新",
            NativeMind: "2026 年 3 月 23 日（GitHub）"
          },
          {
            "属性": "类型",
            NativeMind: "浏览器扩展"
          },
          {
            "属性": "运行方式",
            NativeMind: "本地：Ollama 或浏览器内试用模型"
          },
          {
            "属性": "支持本地 LLM",
            NativeMind: "是（据 README）"
          },
          {
            "属性": "读取并操作网页",
            NativeMind: "是（据官网的 Agent 模式）"
          },
          {
            "属性": "许可证",
            NativeMind: "AGPL-3.0"
          },
          {
            "属性": "价格",
            NativeMind: "免费"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "NativeMind 是什么",
        content: [
          "**NativeMind 是一个侧边栏助手，作用于你打开的页面，模型来自你自己的 Ollama 安装。** 官网将 SUPERMIND PTE. LIMITED 列为公司。据 README 和官网，它提供："
        ],
        items: [
          "可跨标签页延续的聊天，以及当前页面的摘要。",
          "与 PDF 和图片（包括截图）聊天。",
          "整页或选中文字的翻译，支持并排对照。",
          "改写、校对和语气调整等写作工具，以及自定义快捷操作。",
          "据官网，还有用于多步骤任务的 Agent 模式、本地网页搜索和 Gmail 助手。",
          "据 Chrome 应用商店页面，界面支持 12 种语言；代码仓库包含日语和韩语的翻译文件。"
        ]
      },
      setup: {
        id: "setup",
        title: "用 Ollama 设置 NativeMind",
        content: [
          "**开发者的 macOS 指南讲解如何把 NativeMind 连接到 Ollama，并由扩展下载模型。**"
        ],
        numberedItems: [
          "安装 [Ollama](https://ollama.com)，按指南建议将其移到“应用程序”文件夹，并在提示时安装命令行工具。",
          "从 Chrome 应用商店或 Firefox 附加组件安装 NativeMind，并固定到工具栏。",
          "打开 NativeMind；据指南，它会在首次启动时检测 Ollama，未检测到时会提供“Re-scan for Ollama”按钮。",
          "在 NativeMind 中选择模型，然后选择“Download & Install”。",
          "指南为 16 GB 内存的电脑推荐 qwen3:4b（约占 4 GB 内存），为 24 GB 或更多内存的电脑推荐 qwen3:8b（约 8 GB）。"
        ],
        note: "README 也提供浏览器内小模型的快速试用，并建议以 Ollama 为主要方式。Windows 和 Linux 请遵循 Ollama 的要求。"
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**开发者的 macOS 指南要求电脑能装下模型；扩展本身未列出要求。**",
        items: [
          "macOS 指南：macOS 11 及以上、至少 16 GB 内存（建议 24 GB 以上）、建议 Apple Silicon、至少 10 GB 可用磁盘。",
          "浏览器内试用模型（Qwen3-0.6B）：README 建议 8 GB 以上内存。",
          "Windows 和 Linux：请参考 Ollama 的要求。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**推荐使用 Ollama：模型在你的电脑上运行，NativeMind 提供界面。**",
        items: [
          "README 列出经 Ollama 使用的 Deepseek、Qwen、Llama、Gemma、Mistral、Phi 和 gpt-oss。",
          "指南建议 16 GB 机器用 qwen3:4b（约占 4 GB 内存），24 GB 以上用 qwen3:8b（约 8 GB）。",
          "更新日志也列出支持 LM Studio 后端。",
          "浏览器内的小模型可在不装 Ollama 时快速试用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**开发者介绍的常见用法：**",
        items: [
          "**总结网页。** 在长文章页打开侧边栏，让它列出要点。",
          "**向 PDF 提问。** 打开 PDF 后就正文提问。",
          "**对照翻译。** 将整页或选中内容与原文并排翻译。",
          "**Quick Actions。** 为重复任务保存提示词，例如把邮件改得更客气。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        content: "**来自安装指南和用户反馈：**",
        items: [
          "未检测到 Ollama：先启动 Ollama，再点扩展里的“Re-scan for Ollama”。",
          "不要选超出内存的大模型；16 GB 机器从 4B 开始。",
          "用户反馈 [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131)：连接返回大量模型的 Ollama 兼容网关时，出现 HTTP 429 后模型列表可能为空。",
          "用户反馈 [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102)：扩展在 Arc 浏览器中无法使用。"
        ]
      },
      localCloud: {
        id: "privacy",
        title: "本地模型与你的数据",
        content: [
          "**开发者称处理在你的设备上进行，NativeMind 不收集、存储或传输个人数据或用户内容。** 其 2025 年 6 月 5 日的[隐私政策](https://nativemind.app/privacy/)还称没有跟踪、分析、遥测或 Cookie，并说明扩展可能在浏览器存储中保存数据，你可以清除。",
          "**部分操作仍会涉及其他服务。** 在源码中，网页搜索功能会在标签页中打开 Google 搜索结果页（[search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)），因此搜索词会发送给 Google。据开发者的设置指南，模型在首次使用前需从互联网下载，而浏览器内的试用模型取自源码中指明的 Hugging Face 仓库。你打开的网站仍会收到浏览器发送给它们的内容。",
          "README 称，下载模型后无需互联网连接即可使用所有功能。网页搜索是明显的例外，因为它需要 Google。"
        ]
      },
      control: {
        id: "permissions",
        title: "权限与待确认事项",
        content: [
          "**该扩展请求广泛的页面访问权限，这是读取页面的助手所需要的，但值得认真考虑。** [源码中的清单设置](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts)请求访问所有网站，以及标签页、脚本、网页导航、右键菜单和无限存储等权限；Chrome 版本还使用侧边栏。",
          "隐私政策解释了三项权限：用于读取和总结页面的 Active Tab、用于保存偏好的 Storage，以及用于提取页面内容的主机权限。源码请求的权限多于这三项，所以请把政策与浏览器的权限提示一起阅读。",
          "在用于私人账号之前，请先检查这些要点："
        ],
        items: [
          "Agent 模式和 Gmail 助手会在页面和邮件上执行操作；开发者官网没有说明它们是否先请求确认，请先用无关紧要的账号试用。",
          "最新版本发布于 2026 年 3 月 23 日。此后的浏览器和 Ollama 更新可能影响它，现在发现的安全问题也可能不会被修复。",
          "隐私政策未给出公司地址或国家；联系方式为电子邮件 [hi@nativemind.app](mailto:hi@nativemind.app)。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "价格与许可证",
        content: [
          "**据官网称，该扩展免费，无需注册，也不做跟踪。** 使用本地模型没有按次计费；成本是你自己的硬件和电费。",
          "代码采用 AGPL-3.0（Firefox 附加组件页面写的是 AGPL-3.0-only），你可以阅读并从源码构建。官网未提及付费方案或订阅。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind 与替代方案",
        content: [
          "以下四款工具也以不同形式把 AI 带进浏览器。"
        ],
        columns: [
          "应用",
          "形式",
          "价格与许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "NativeMind",
            "形式": "扩展：Chrome、Firefox",
            "价格与许可证": "免费，AGPL-3.0",
            "主要区别": "基于 Ollama；最新版 2026 年 3 月"
          },
          {
            "应用": "[Page Assist](/zh/local-llms/page-assist-review)",
            "形式": "浏览器侧边栏",
            "价格与许可证": "免费，MIT",
            "主要区别": "面向本地模型的侧边栏 AI"
          },
          {
            "应用": "[Nanobrowser](/zh/power-local-llm/nanobrowser-review)",
            "形式": "扩展：Chrome、Edge",
            "价格与许可证": "免费，Apache-2.0",
            "主要区别": "自行接入模型"
          },
          {
            "应用": "[WebBrain](/zh/power-local-llm/webbrain-review)",
            "形式": "扩展：Chrome、Firefox、Edge",
            "价格与许可证": "免费 + 付费模型，GPL-3.0+",
            "主要区别": "默认托管，可选本地"
          },
          {
            "应用": "[BrowserOS](/zh/power-local-llm/browseros-review)",
            "形式": "自带 Chromium 内核浏览器",
            "价格与许可证": "免费，AGPL-3.0",
            "主要区别": "完整浏览器，而非插件"
          }
        ],
        note: "其他工具的信息可能变化，请以各项目页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "NativeMind 能离线使用吗？",
            a: "可以。据 README，下载模型后即可。网页搜索例外：源码显示会打开 Google 结果页，需要联网。"
          },
          {
            q: "NativeMind 还在维护吗？",
            a: "最后一次发布和推送均为 2026 年 3 月 23 日，应用商店版本为 1.12.3。没有项目终止的公告，但可能已停止维护，使用前请确认与你的浏览器和 Ollama 兼容。"
          },
          {
            q: "开发者推荐哪些模型？",
            a: "指南建议 16 GB 机器用 qwen3:4b，24 GB 以上用 qwen3:8b。"
          },
          {
            q: "能用 LM Studio 代替 Ollama 吗？",
            a: "更新日志列出 LM Studio 支持，源码中也有相应后端；README 和官网介绍的是 Ollama 与浏览器内试用模型。"
          },
          {
            q: "支持 Edge 或 Brave 吗？",
            a: "README 提到 Chrome、Firefox、Brave 和 Edge，但 Edge 徽章显示即将支持；应用商店条目仅见 Chrome 和 Firefox。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "想在 Chrome 或 Firefox 里用自己的 Ollama 模型试试网页和 PDF 对话，NativeMind 很合适，浏览器内模型也让上手更容易。它自 2026 年 3 月 23 日以来未更新，可能已停止维护，请先在无关紧要的页面上测试；开发者称数据不离开设备，但网页搜索会经过 Google。近期仍在更新的替代项可比较 [Page Assist](/zh/local-llms/page-assist-review) 或 [Nanobrowser](/zh/power-local-llm/nanobrowser-review)。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[NativeMind 官网](https://nativemind.app) — 产品简介、功能、公司名称。",
          "[GitHub 上的 NativeMind](https://github.com/NativeMindBrowser/NativeMindExtension) — README、许可证、活跃度。",
          "[版本 v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — 版本与发布日期。",
          "[更新日志](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — 发布历史、LM Studio 支持。",
          "[清单设置（wxt.config.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — 请求的权限。",
          "[网页搜索源码（search.ts）](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — 搜索功能的工作方式。",
          "[隐私政策](https://nativemind.app/privacy/) — 数据处理、权限、日期。",
          "[Ollama 设置指南](https://nativemind.app/blog/tutorial/ollama-setup) — 步骤、内存建议、推荐模型。",
          "[Chrome 应用商店页面](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — 版本 1.12.3、更新日期、语言。",
          "[Firefox 附加组件页面](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — 版本 1.12.3、许可证、权限。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Page Assist 评测](/zh/local-llms/page-assist-review) — 面向本地模型的浏览器侧边栏。",
          "[Nanobrowser 点评](/zh/power-local-llm/nanobrowser-review) — 开源浏览器智能体扩展。",
          "[WebBrain 评测](/zh/power-local-llm/webbrain-review) — 默认托管、可选本地的浏览器智能体。",
          "[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-pt.webp",
    title: "NativeMind Análise: chat com páginas e PDF pelo Ollama",
    seoTitle: "NativeMind Análise: chat com páginas e PDF pelo Ollama",
    intro: "O NativeMind é uma extensão que adiciona um assistente de IA ao Chrome e ao Firefox e, segundo o desenvolvedor, o executa no seu próprio computador com o Ollama. Esta análise mostra o que ele faz, como configurá-lo, o que suas declarações de privacidade cobrem e por que você deve verificar se o projeto ainda é mantido.",
    metaDescription: "Converse no navegador com a página, PDF ou imagem usando seus modelos do Ollama, segundo o desenvolvedor. Instalação, hardware, privacidade e opções.",
    twitterDescription: "Converse no navegador com a página, PDF ou imagem usando seus modelos do Ollama, segundo o desenvolvedor. Instalação, hardware, privacidade e opções.",
    audience: "Pessoas que querem um assistente de IA no navegador que use modelos do próprio computador e precisam saber se o projeto ainda é mantido.",
    readTime: "7 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "análise nativemind",
      "extensão nativemind",
      "nativemind ollama",
      "extensão navegador ia local",
      "assistente ia privado navegador",
      "ia navegador código aberto"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Com o NativeMind você conversa sobre a página, o PDF ou a imagem à sua frente usando um modelo no seu computador, e segundo o desenvolvedor um pequeno modelo no navegador permite testar antes de instalar o Ollama.** **Aviso:** não há atualização desde 23 de março de 2026 (versão 1.12.4), então pode estar sem manutenção; confirme que funciona com seu navegador e Ollama antes de depender dele.",
    quickAnswerTop: {
      pt: {
        question: "O NativeMind é um app de IA local?",
        answer: "Sim, segundo o desenvolvedor: a extensão fala com um modelo no seu computador, normalmente via Ollama, e ele afirma não enviar nada aos servidores dele. A busca na web passa pelo Google.",
        bullets: [
          "Use o Ollama ou teste antes o modelo pequeno no navegador.",
          "Há páginas nas lojas do Chrome e do Firefox; o README cita o Edge como em breve.",
          "Grátis segundo o site, sem cadastro.",
          "A última versão é de 23 de março de 2026, então pode estar sem manutenção."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o NativeMind",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que é o NativeMind",
        anchor: "what-is-nativemind"
      },
      {
        label: "Configuração com Ollama",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Modelos locais e seus dados",
        anchor: "privacy"
      },
      {
        label: "Permissões e pontos em aberto",
        anchor: "permissions"
      },
      {
        label: "Preço e licença",
        anchor: "pricing"
      },
      {
        label: "Alternativas",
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
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O NativeMind é uma extensão de navegador que permite conversar com uma IA sobre a página em que você está, usando um modelo que roda no seu próprio computador."
          },
          {
            type: "plain-terms",
            text: "Você instala a extensão, executa um modelo com o Ollama e faz perguntas sobre páginas, PDFs e imagens; o desenvolvedor diz que nada é enviado aos seus servidores."
          }
        ],
        items: [
          "Destaque: chat sobre páginas, PDF e imagens no navegador, com modelo de teste embutido.",
          "Caminho local: segundo o desenvolvedor, a extensão roda modelos pelo Ollama.",
          "Privacidade: a política do desenvolvedor diz não coletar, armazenar nem transmitir dados pessoais ou conteúdo.",
          "Última atualização: 23 de março de 2026 (versão 1.12.4).",
          "Código público no GitHub sob AGPL-3.0; grátis segundo o site."
        ],
        callouts: [
          {
            type: "warning",
            text: "Aviso: o NativeMind não recebe nenhuma atualização desde 23 de março de 2026 (versão 1.12.4) e pode estar sem manutenção; verifique se ele ainda funciona com seu navegador e sua versão do Ollama antes de depender dele."
          },
          {
            type: "note",
            text: "A PromptQuorum não testou NativeMind na prática. Esta análise se baseia nas páginas e no repositório do desenvolvedor."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o NativeMind",
        content: [
          "**Você adiciona o NativeMind pela loja de extensões do navegador; o modelo local é uma instalação separada.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Chrome / Chromium",
            Link: "[Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            Item: "Firefox",
            Link: "[Extensões do Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            Item: "Código-fonte",
            Link: "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            Item: "Site",
            Link: "[nativemind.app](https://nativemind.app)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade do NativeMind](https://nativemind.app/privacy/)"
          }
        ],
        note: "A Chrome Web Store e o Firefox Add-ons mostram a versão 1.12.3 (9 de março de 2026); a versão v1.12.4 do GitHub, de 23 de março de 2026, é mais nova. O selo Edge do README diz “em breve”."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "NativeMind"
        ],
        rows: [
          {
            Atributo: "Versão",
            NativeMind: "v1.12.4, lançada em 23 de março de 2026"
          },
          {
            Atributo: "Última atualização upstream",
            NativeMind: "23 de março de 2026 (GitHub)"
          },
          {
            Atributo: "Tipo",
            NativeMind: "Extensão de navegador"
          },
          {
            Atributo: "Executa",
            NativeMind: "Local: Ollama ou modelo de teste no navegador"
          },
          {
            Atributo: "Funciona com LLMs locais",
            NativeMind: "Sim, segundo o README"
          },
          {
            Atributo: "Lê e opera páginas",
            NativeMind: "Sim, segundo o site (modo Agente)"
          },
          {
            Atributo: "Licença",
            NativeMind: "AGPL-3.0"
          },
          {
            Atributo: "Preço",
            NativeMind: "Grátis"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "O que é o NativeMind",
        content: [
          "**O NativeMind é um assistente de painel lateral que trabalha na página aberta; o modelo vem da sua própria instalação do Ollama.** O site cita a SUPERMIND PTE. LIMITED como empresa. Segundo o README e o site, ele oferece:"
        ],
        items: [
          "Chat que continua entre abas e resumos da página em que você está.",
          "Chat com PDFs e imagens, incluindo capturas de tela.",
          "Tradução de uma página inteira ou de uma seleção, com visualização lado a lado.",
          "Ferramentas de escrita para reescrever, revisar e ajustar o tom, além de ações rápidas personalizadas.",
          "Segundo o site, um modo Agente para tarefas em várias etapas, uma busca web local e um assistente do Gmail.",
          "Segundo a página da Chrome Web Store, uma interface em 12 idiomas; o repositório tem arquivos de tradução para japonês e coreano."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar o NativeMind com o Ollama",
        content: [
          "**O guia de macOS do desenvolvedor conecta o NativeMind ao Ollama e deixa a extensão baixar o modelo.**"
        ],
        numberedItems: [
          "Instale o [Ollama](https://ollama.com), mova-o para a pasta Aplicativos como o guia aconselha e instale as ferramentas de linha de comando quando solicitado.",
          "Instale o NativeMind pela Chrome Web Store ou pelas extensões do Firefox e fixe-o na barra de ferramentas.",
          "Abra o NativeMind; segundo o guia, ele detecta o Ollama na primeira abertura e, se não detectar, oferece o botão «Re-scan for Ollama».",
          "Escolha um modelo no NativeMind e selecione «Download & Install».",
          "O guia cita o qwen3:4b (cerca de 4 GB de memória) para máquinas de 16 GB e o qwen3:8b (cerca de 8 GB) para máquinas com 24 GB ou mais."
        ],
        note: "O README também oferece um teste rápido com um modelo pequeno no navegador e recomenda o Ollama como caminho principal. No Windows e no Linux, siga os requisitos do Ollama."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**O guia de macOS do desenvolvedor pede uma máquina capaz de carregar o modelo; para a extensão em si nada é informado.**",
        items: [
          "Guia de macOS: macOS 11 ou superior, pelo menos 16 GB de RAM (24 GB ou mais recomendados), Apple Silicon recomendado e ao menos 10 GB livres.",
          "Modelo de teste no navegador (Qwen3-0.6B): o README recomenda 8 GB de RAM ou mais.",
          "Windows e Linux: consulte os requisitos do Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**O Ollama é o caminho recomendado: o modelo roda na sua máquina e o NativeMind é a interface.**",
        items: [
          "O README cita Deepseek, Qwen, Llama, Gemma, Mistral, Phi e gpt-oss pelo Ollama.",
          "O guia sugere qwen3:4b (cerca de 4 GB de memória) para 16 GB e qwen3:8b (cerca de 8 GB) a partir de 24 GB.",
          "O changelog também cita o LM Studio como backend suportado.",
          "Um modelo pequeno no navegador serve para testar sem o Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Tarefas típicas descritas pelo desenvolvedor:**",
        items: [
          "**Resumir uma página.** Abra o painel lateral num artigo longo e peça os pontos principais.",
          "**Perguntar a um PDF.** Abra um PDF e faça perguntas sobre o texto.",
          "**Traduzir lado a lado.** Traduza uma página ou seleção ao lado do original.",
          "**Quick Actions.** Salve seus prompts para tarefas repetidas, como suavizar um e-mail."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Segundo o guia e relatos de usuários:**",
        items: [
          "Ollama não detectado: inicie o Ollama e use “Re-scan for Ollama” na extensão.",
          "Escolher um modelo grande demais para a memória; com 16 GB comece pelo 4B.",
          "Relato de usuário [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131): com um gateway compatível com Ollama que lista muitos modelos, a lista pode ficar vazia após erros HTTP 429.",
          "Relato de usuário [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102): a extensão não funciona no navegador Arc."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "Modelos locais e seus dados",
        content: [
          "**O desenvolvedor diz que o processamento roda no seu dispositivo e que o NativeMind não coleta, armazena nem transmite dados pessoais ou conteúdo do usuário.** A [política de privacidade](https://nativemind.app/privacy/), de 5 de junho de 2025, também afirma que não há rastreamento, análises, telemetria nem cookies, e que a extensão pode guardar dados no armazenamento do navegador, que você pode limpar.",
          "**Algumas ações ainda envolvem outros serviços.** No código-fonte, a função de busca web abre uma página de resultados do Google em uma aba ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)); a consulta chega, portanto, ao Google. Segundo o guia de instalação do desenvolvedor, os modelos são baixados da internet antes do primeiro uso, e o modelo de teste do navegador vem de um repositório do Hugging Face citado no código. Os sites que você abre continuam recebendo o que seu navegador envia.",
          "O README diz que você pode usar todos os recursos sem conexão com a internet depois de baixar um modelo. A busca web é a exceção clara, pois precisa do Google."
        ]
      },
      control: {
        id: "permissions",
        title: "Permissões e pontos em aberto",
        content: [
          "**A extensão pede acesso amplo às páginas, algo de que um assistente que lê páginas precisa, mas que merece uma decisão consciente.** As [configurações do manifesto no código-fonte](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) pedem acesso a todos os sites, além de permissões como abas, scripts, navegação web, menus de contexto e armazenamento ilimitado; a versão para Chrome também usa o painel lateral.",
          "A política de privacidade explica três permissões: Active Tab para ler e resumir páginas, Storage para preferências e permissões de host para extrair o conteúdo das páginas. O código pede mais do que essas três; por isso, leia a política junto com o aviso de permissões do seu navegador.",
          "Verifique estes pontos antes de usá-lo com contas privadas:"
        ],
        items: [
          "O modo Agente e o assistente do Gmail agem em páginas e e-mails; o site do desenvolvedor não diz se pedem aprovação antes, então teste-os numa conta sem importância.",
          "A versão mais recente é de 23 de março de 2026. Atualizações do navegador e do Ollama desde então podem afetá-lo, e um problema de segurança descoberto agora pode não ser corrigido.",
          "A política de privacidade não cita endereço da empresa nem país; contato por e-mail em [hi@nativemind.app](mailto:hi@nativemind.app)."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preço e licença",
        content: [
          "**A extensão é gratuita, segundo o site, que diz que não exige cadastro nem faz rastreamento.** Com um modelo local não há cobrança por solicitação; o custo é seu hardware e a energia elétrica.",
          "O código está sob AGPL-3.0 (a página do Firefox indica AGPL-3.0-only), então você pode lê-lo e compilá-lo. O site não menciona plano pago nem assinatura."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind e alternativas",
        content: [
          "Estas quatro ferramentas também levam IA ao navegador, em formatos diferentes."
        ],
        columns: [
          "App",
          "Formato",
          "Preço e licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "NativeMind",
            Formato: "Extensão: Chrome, Firefox",
            "Preço e licença": "Grátis, AGPL-3.0",
            "Diferença principal": "Baseado no Ollama; última versão mar. 2026"
          },
          {
            App: "[Page Assist](/pt/local-llms/page-assist-review)",
            Formato: "Barra lateral do navegador",
            "Preço e licença": "Grátis, MIT",
            "Diferença principal": "IA em barra lateral para modelos locais"
          },
          {
            App: "[Nanobrowser](/pt/power-local-llm/nanobrowser-review)",
            Formato: "Extensão: Chrome, Edge",
            "Preço e licença": "Grátis, Apache-2.0",
            "Diferença principal": "Você conecta seu próprio modelo"
          },
          {
            App: "[WebBrain](/pt/power-local-llm/webbrain-review)",
            Formato: "Extensão: Chrome, Firefox, Edge",
            "Preço e licença": "Grátis + modelo pago, GPL-3.0+",
            "Diferença principal": "Hospedado por padrão, local opcional"
          },
          {
            App: "[BrowserOS](/pt/power-local-llm/browseros-review)",
            Formato: "Navegador próprio baseado em Chromium",
            "Preço e licença": "Grátis, AGPL-3.0",
            "Diferença principal": "Um navegador inteiro, não uma extensão"
          }
        ],
        note: "Os dados das outras ferramentas podem mudar; confira cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O NativeMind funciona offline?",
            a: "Sim, segundo o README, depois de baixar um modelo. A exceção é a busca na web: pelo código ela abre uma página de resultados do Google e precisa de conexão."
          },
          {
            q: "O NativeMind ainda é mantido?",
            a: "A última versão e o último push são de 23 de março de 2026 e as lojas mostram a 1.12.3. Nada indica que o projeto acabou, mas pode estar sem manutenção: confirme que funciona com seu navegador e Ollama antes de depender dele."
          },
          {
            q: "Quais modelos o desenvolvedor sugere?",
            a: "Segundo o guia, qwen3:4b para 16 GB e qwen3:8b a partir de 24 GB."
          },
          {
            q: "Posso usar o LM Studio em vez do Ollama?",
            a: "O changelog cita suporte ao LM Studio e o código tem um backend para ele; o README e o site descrevem o Ollama e o modelo de teste no navegador."
          },
          {
            q: "Funciona no Edge ou Brave?",
            a: "O README cita Chrome, Firefox, Brave e Edge, mas o selo do Edge diz “em breve”; as páginas nas lojas são do Chrome e do Firefox."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O NativeMind vale uma olhada para experimentar o chat com páginas e PDF com seus modelos do Ollama no Chrome ou Firefox, e o modelo no navegador facilita o primeiro teste. Não há atualização desde 23 de março de 2026, então pode estar sem manutenção: teste antes numa página sem risco; segundo o desenvolvedor nada sai do dispositivo, mas a busca na web passa pelo Google. Para opções atualizadas recentemente, compare [Page Assist](/pt/local-llms/page-assist-review) ou [Nanobrowser](/pt/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do NativeMind](https://nativemind.app) — resumo do produto, recursos, nome da empresa.",
          "[NativeMind no GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README, licença, atividade.",
          "[Versão v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — versão e data de lançamento.",
          "[Changelog](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — histórico, suporte ao LM Studio.",
          "[Configurações do manifesto (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — permissões solicitadas.",
          "[Código da busca web (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — como a busca funciona.",
          "[Política de privacidade](https://nativemind.app/privacy/) — tratamento de dados, permissões, data.",
          "[Guia de instalação com Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — passos, conselhos de memória, modelos sugeridos.",
          "[Página da Chrome Web Store](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — versão 1.12.3, data de atualização, idiomas.",
          "[Página das extensões do Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — versão 1.12.3, licença, permissões."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Page Assist](/pt/local-llms/page-assist-review) — uma barra lateral de navegador para modelos locais.",
          "[Resenha do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — uma extensão de agente de navegador de código aberto.",
          "[Análise do WebBrain](/pt/power-local-llm/webbrain-review) — um agente de navegador com modelo hospedado por padrão e opção local.",
          "[O diretório completo de software de LLM local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-ar.webp",
    title: "مراجعة NativeMind: محادثة الصفحات وPDF عبر Ollama",
    seoTitle: "مراجعة NativeMind: محادثة الصفحات وPDF عبر Ollama",
    intro: "NativeMind إضافة متصفح تضيف مساعد ذكاء اصطناعي إلى Chrome وFirefox، ويشغّله حسب مطوّره على جهازك عبر Ollama. توضح هذه المراجعة ما يفعله، وكيفية إعداده، وما تغطيه بيانات الخصوصية، ولماذا ينبغي التحقق من أن المشروع ما زال يُصان.",
    metaDescription: "وفق المطوّر يمكنك محادثة الصفحة أو PDF أو الصورة في المتصفح بنماذج Ollama لديك. خطوات الإعداد ومتطلبات العتاد والخصوصية والبدائل.",
    twitterDescription: "وفق المطوّر يمكنك محادثة الصفحة أو PDF أو الصورة في المتصفح بنماذج Ollama لديك. خطوات الإعداد ومتطلبات العتاد والخصوصية والبدائل.",
    audience: "من يريدون مساعد ذكاء اصطناعي في المتصفح يستخدم نماذج على جهازهم ويحتاجون إلى معرفة ما إذا كان المشروع ما زال يُصان.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "مراجعة nativemind",
      "إضافة nativemind",
      "nativemind ollama",
      "إضافة متصفح ذكاء اصطناعي محلي",
      "مساعد ذكاء اصطناعي خاص في المتصفح",
      "ذكاء اصطناعي المتصفح مفتوح المصدر"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**يتيح لك NativeMind محادثة الصفحة أو ملف PDF أو الصورة أمامك بنموذج على جهازك، ووفق المطوّر يتيح نموذج صغير داخل المتصفح تجربته قبل تثبيت Ollama.** **تحذير:** لا تحديث منذ 23 مارس 2026 (الإصدار 1.12.4)، فقد يكون غير مُصان؛ تأكد من عمله مع متصفحك وOllama قبل الاعتماد عليه.",
    quickAnswerTop: {
      ar: {
        question: "هل NativeMind تطبيق ذكاء اصطناعي محلي؟",
        answer: "نعم وفق المطوّر: تتصل الإضافة بنموذج على جهازك، غالبًا عبر Ollama، ويقول المطوّر إنها لا ترسل شيئًا إلى خوادمه. أما بحث الويب فيمر عبر Google.",
        bullets: [
          "استخدم Ollama أو جرّب أولًا النموذج الصغير داخل المتصفح.",
          "متاح في متجري Chrome وFirefox، ويذكر README أن دعم Edge قريب.",
          "مجاني وفق الموقع دون تسجيل.",
          "آخر إصدار بتاريخ 23 مارس 2026، فقد يكون المشروع بلا صيانة."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على NativeMind",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما هو NativeMind",
        anchor: "what-is-nativemind"
      },
      {
        label: "الإعداد مع Ollama",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "النماذج المحلية وبياناتك",
        anchor: "privacy"
      },
      {
        label: "الصلاحيات والنقاط المفتوحة",
        anchor: "permissions"
      },
      {
        label: "السعر والترخيص",
        anchor: "pricing"
      },
      {
        label: "البدائل",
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
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMind إضافة متصفح تتيح لك الدردشة مع ذكاء اصطناعي عن الصفحة المفتوحة بنموذج يعمل على جهازك."
          },
          {
            type: "plain-terms",
            text: "تثبّت الإضافة وتشغّل نموذجًا عبر Ollama وتسأل عن الصفحات وملفات PDF والصور؛ ويقول المطوّر إنه لا يُرسل شيء إلى خوادمه."
          }
        ],
        items: [
          "الميزة البارزة: محادثة الصفحات وPDF والصور داخل المتصفح، مع نموذج تجريبي مدمج.",
          "المسار المحلي: وفق المطوّر تشغّل الإضافة النماذج عبر Ollama.",
          "الخصوصية: تقول سياسة المطوّر إنه لا يجمع البيانات الشخصية أو المحتوى ولا يخزنها ولا يرسلها.",
          "آخر تحديث: 23 مارس 2026 (الإصدار 1.12.4).",
          "الشيفرة علنية على GitHub بترخيص AGPL-3.0، ومجانية وفق الموقع."
        ],
        callouts: [
          {
            type: "warning",
            text: "تحذير: لم يتلقَّ NativeMind أي تحديث منذ 23 مارس 2026 (الإصدار 1.12.4)، وقد يكون متوقفًا عن الصيانة؛ تحقق من أنه ما زال يعمل مع متصفحك وإصدار Ollama لديك قبل الاعتماد عليه."
          },
          {
            type: "note",
            text: "لم يجرّب PromptQuorum NativeMind عمليًا. تستند هذه المراجعة إلى صفحات المطوّر ومستودعه."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على NativeMind",
        content: [
          "**تضيف NativeMind من متجر إضافات متصفحك؛ أما النموذج المحلي فتثبيت منفصل.**"
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "Chrome / Chromium",
            "الرابط": "[متجر Chrome الإلكتروني](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            "العنصر": "Firefox",
            "الرابط": "[إضافات Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            "العنصر": "الموقع",
            "الرابط": "[nativemind.app](https://nativemind.app)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية NativeMind](https://nativemind.app/privacy/)"
          }
        ],
        note: "يعرض متجرا Chrome وFirefox الإصدار 1.12.3 (9 مارس 2026)، وإصدار GitHub ‏v1.12.4 المؤرخ 23 مارس 2026 أحدث. شارة Edge في README تقول «قريبًا»."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "NativeMind"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            NativeMind: "v1.12.4، صدر في 23 مارس 2026"
          },
          {
            "السمة": "آخر تحديث من المصدر",
            NativeMind: "23 مارس 2026 (GitHub)"
          },
          {
            "السمة": "النوع",
            NativeMind: "إضافة متصفح"
          },
          {
            "السمة": "التشغيل",
            NativeMind: "محلي: Ollama أو نموذج تجربة في المتصفح"
          },
          {
            "السمة": "يعمل مع نماذج LLM المحلية",
            NativeMind: "نعم، حسب README"
          },
          {
            "السمة": "يقرأ الصفحات ويتصرف فيها",
            NativeMind: "نعم، حسب الموقع (وضع Agent)"
          },
          {
            "السمة": "الترخيص",
            NativeMind: "AGPL-3.0"
          },
          {
            "السمة": "السعر",
            NativeMind: "مجاني"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "ما هو NativeMind",
        content: [
          "**NativeMind مساعد في اللوحة الجانبية يعمل على الصفحة المفتوحة، ويأتي النموذج من تثبيت Ollama لديك.** يذكر الموقع شركة SUPERMIND PTE. LIMITED. حسب README والموقع، يقدّم:"
        ],
        items: [
          "دردشة تستمر عبر علامات التبويب وتلخيصات للصفحة الحالية.",
          "الدردشة مع ملفات PDF والصور، بما فيها لقطات الشاشة.",
          "ترجمة صفحة كاملة أو نص محدد مع عرض متجاور.",
          "أدوات كتابة لإعادة الصياغة والتدقيق وتعديل النبرة، إضافةً إلى إجراءات سريعة مخصصة.",
          "حسب الموقع، وضع Agent للمهام متعددة الخطوات وبحث محلي على الويب ومساعد لـ Gmail.",
          "حسب صفحة متجر Chrome، واجهة بـ 12 لغة؛ ويحتوي المستودع على ملفات ترجمة لليابانية والكورية."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد NativeMind مع Ollama",
        content: [
          "**يربط دليل المطوّر لنظام macOS بين NativeMind وOllama ويترك للإضافة تنزيل النموذج.**"
        ],
        numberedItems: [
          "ثبّت [Ollama](https://ollama.com)، وانقله إلى مجلد التطبيقات كما ينصح الدليل، وثبّت أدوات سطر الأوامر عند الطلب.",
          "ثبّت NativeMind من متجر Chrome الإلكتروني أو إضافات Firefox وثبّته في شريط الأدوات.",
          "افتح NativeMind؛ يقول الدليل إنه يكتشف Ollama عند التشغيل الأول، ويعرض زر «Re-scan for Ollama» إن لم يفعل.",
          "اختر نموذجًا في NativeMind ثم اختر «Download & Install».",
          "يذكر الدليل qwen3:4b (نحو 4 GB من الذاكرة) للأجهزة بذاكرة 16 GB، وqwen3:8b (نحو 8 GB) للأجهزة بذاكرة 24 GB أو أكثر."
        ],
        note: "يقدم README أيضًا تجربة سريعة بنموذج صغير داخل المتصفح ويوصي بـOllama مسارًا أساسيًا. في Windows وLinux اتبع متطلبات Ollama."
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**يشترط دليل المطوّر لنظام macOS جهازًا يتسع للنموذج، ولا يُذكر شرط للإضافة وحدها.**",
        items: [
          "دليل macOS: ‏macOS 11 أو أحدث، و16 GB من الذاكرة على الأقل (يوصى بـ24 GB أو أكثر)، ويوصى بـApple Silicon، و10 GB مساحة خالية على الأقل.",
          "النموذج التجريبي داخل المتصفح (Qwen3-0.6B): يوصي README بـ8 GB من الذاكرة أو أكثر.",
          "في Windows وLinux راجع متطلبات Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**المسار الموصى به هو Ollama: يعمل النموذج على جهازك ويكون NativeMind واجهته.**",
        items: [
          "يذكر README نماذج Deepseek وQwen وLlama وGemma وMistral وPhi وgpt-oss عبر Ollama.",
          "يقترح الدليل qwen3:4b (نحو 4 GB من الذاكرة) لأجهزة 16 GB وqwen3:8b (نحو 8 GB) لأجهزة 24 GB فأكثر.",
          "يذكر سجل التغييرات LM Studio أيضًا محركًا مدعومًا.",
          "يعمل نموذج صغير داخل المتصفح للتجربة السريعة دون Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**مهام شائعة يصفها المطوّر:**",
        items: [
          "**تلخيص صفحة.** افتح اللوحة الجانبية في مقال طويل واطلب النقاط الرئيسية.",
          "**سؤال ملف PDF.** افتح الملف واطرح أسئلة عن نصه.",
          "**ترجمة جنبًا إلى جنب.** ترجم صفحة أو تحديدًا بجوار الأصل.",
          "**Quick Actions.** احفظ أوامرك للمهام المتكررة، مثل تلطيف نبرة رسالة بريد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**من دليل الإعداد وبلاغات المستخدمين:**",
        items: [
          "إذا لم يُكتشف Ollama فشغّله ثم استخدم “Re-scan for Ollama” في الإضافة.",
          "لا تختر نموذجًا أكبر من ذاكرتك، وابدأ بنموذج 4B مع 16 GB.",
          "بلاغ مستخدم [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131): مع بوابة متوافقة مع Ollama تعرض نماذج كثيرة قد تبقى القائمة فارغة بعد أخطاء HTTP 429.",
          "بلاغ مستخدم [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102): لا تعمل الإضافة في متصفح Arc."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "النماذج المحلية وبياناتك",
        content: [
          "**يقول المطوّر إن المعالجة تتم على جهازك وإن NativeMind لا يجمع بيانات شخصية أو محتوى المستخدم ولا يخزنه ولا ينقله.** كما تقول [سياسة الخصوصية](https://nativemind.app/privacy/) المؤرخة في 5 يونيو 2025 إنه لا يوجد تتبع أو تحليلات أو قياس عن بُعد أو ملفات تعريف ارتباط، وإن الإضافة قد تحتفظ ببيانات في تخزين المتصفح يمكنك مسحه.",
          "**ومع ذلك تشمل بعض الإجراءات خدمات أخرى.** في الشيفرة المصدرية تفتح دالة البحث على الويب صفحة نتائج Google في علامة تبويب ([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts))، فيصل استعلام البحث إلى Google. وحسب دليل الإعداد لدى المطوّر تُنزَّل النماذج من الإنترنت قبل أول استخدام، ويُجلب نموذج التجربة داخل المتصفح من مستودع على Hugging Face مذكور في الشيفرة. وتظل المواقع التي تفتحها تتلقى ما يرسله متصفحك إليها.",
          "يقول README إنه يمكنك استخدام كل الميزات دون اتصال بالإنترنت بعد تنزيل نموذج. والبحث على الويب هو الاستثناء الواضح لأنه يحتاج إلى Google."
        ]
      },
      control: {
        id: "permissions",
        title: "الصلاحيات والنقاط المفتوحة",
        content: [
          "**تطلب الإضافة وصولًا واسعًا إلى الصفحات، وهو ما يحتاجه مساعد يقرأ الصفحات لكنه يستحق قرارًا متأنيًا.** تطلب [إعدادات البيان في الشيفرة](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) الوصول إلى كل المواقع، إضافةً إلى صلاحيات مثل علامات التبويب والسكربتات والتنقل على الويب وقوائم السياق والتخزين غير المحدود؛ كما تستخدم نسخة Chrome اللوحة الجانبية.",
          "تشرح سياسة الخصوصية ثلاث صلاحيات: Active Tab لقراءة الصفحات وتلخيصها، وStorage للتفضيلات، وصلاحيات المضيف لاستخراج محتوى الصفحات. تطلب الشيفرة أكثر من هذه الثلاث، فاقرأ السياسة مع نافذة الصلاحيات في متصفحك.",
          "افحص هذه النقاط قبل استخدامها مع حسابات خاصة:"
        ],
        items: [
          "يتصرف وضع Agent ومساعد Gmail على الصفحات والبريد، ولا يذكر موقع المطوّر ما إذا كانا يطلبان موافقة أولًا، فجرّبهما على حساب غير مهم.",
          "أحدث إصدار بتاريخ 23 مارس 2026. قد تؤثر عليه تحديثات المتصفح وOllama منذ ذلك الحين، وقد لا تُصلَح مشكلة أمنية تُكتشف الآن.",
          "لا تذكر سياسة الخصوصية عنوان شركة ولا دولة؛ والتواصل عبر البريد [hi@nativemind.app](mailto:hi@nativemind.app)."
        ]
      },
      pricing: {
        id: "pricing",
        title: "السعر والترخيص",
        content: [
          "**الإضافة مجانية حسب الموقع، الذي يقول إنها لا تحتاج إلى تسجيل ولا تتتبع.** مع نموذج محلي لا توجد رسوم لكل طلب؛ والتكلفة هي جهازك والكهرباء.",
          "الشيفرة بترخيص AGPL-3.0 (وتذكر صفحة Firefox الترخيص AGPL-3.0-only)، فيمكنك قراءتها وبناءها من المصدر. لا يذكر الموقع خطة مدفوعة أو اشتراكًا."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind مقابل البدائل",
        content: [
          "تجلب هذه الأدوات الأربع الذكاء الاصطناعي إلى المتصفح أيضًا بأشكال مختلفة."
        ],
        columns: [
          "التطبيق",
          "الشكل",
          "السعر والترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "NativeMind",
            "الشكل": "إضافة: Chrome وFirefox",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الرئيسي": "يعتمد على Ollama؛ آخر إصدار مارس 2026"
          },
          {
            "التطبيق": "[Page Assist](/ar/local-llms/page-assist-review)",
            "الشكل": "شريط جانبي للمتصفح",
            "السعر والترخيص": "مجاني، MIT",
            "الفرق الرئيسي": "ذكاء اصطناعي جانبي للنماذج المحلية"
          },
          {
            "التطبيق": "[Nanobrowser](/ar/power-local-llm/nanobrowser-review)",
            "الشكل": "إضافة: Chrome وEdge",
            "السعر والترخيص": "مجاني، Apache-2.0",
            "الفرق الرئيسي": "تربط نموذجك الخاص"
          },
          {
            "التطبيق": "[WebBrain](/ar/power-local-llm/webbrain-review)",
            "الشكل": "إضافة: Chrome وFirefox وEdge",
            "السعر والترخيص": "مجاني + نموذج مدفوع، GPL-3.0+",
            "الفرق الرئيسي": "مستضاف افتراضيًا والمحلي اختياري"
          },
          {
            "التطبيق": "[BrowserOS](/ar/power-local-llm/browseros-review)",
            "الشكل": "متصفح خاص قائم على Chromium",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الرئيسي": "متصفح كامل لا إضافة"
          }
        ],
        note: "قد تتغير معلومات الأدوات الأخرى، فتحقق من كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل NativeMind دون اتصال؟",
            a: "نعم وفق README بعد تنزيل نموذج. والاستثناء بحث الويب: فوفق الشيفرة يفتح صفحة نتائج Google ويحتاج إلى اتصال."
          },
          {
            q: "هل ما زال NativeMind يُصان؟",
            a: "آخر إصدار وآخر دفع بتاريخ 23 مارس 2026، وتعرض المتاجر 1.12.3. لا يوجد إعلان بانتهاء المشروع، لكنه قد يكون غير مُصان، فتأكد من عمله مع متصفحك وOllama قبل الاعتماد عليه."
          },
          {
            q: "ما النماذج التي يقترحها المطوّر؟",
            a: "وفق الدليل qwen3:4b لأجهزة 16 GB وqwen3:8b لأجهزة 24 GB فأكثر."
          },
          {
            q: "هل يمكنني استخدام LM Studio بدل Ollama؟",
            a: "يذكر سجل التغييرات دعم LM Studio وتحتوي الشيفرة على محرك له، بينما يصف README والموقع Ollama والنموذج التجريبي."
          },
          {
            q: "هل يعمل في Edge أو Brave؟",
            a: "يذكر README متصفحات Chrome وFirefox وBrave وEdge، لكن شارة Edge تقول «قريبًا»، والمتاجر تعرضه لـChrome وFirefox."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "NativeMind طريقة مناسبة لتجربة محادثة الصفحات وملفات PDF بنماذج Ollama لديك في Chrome أو Firefox، ويسهّل النموذج داخل المتصفح أول تجربة. لم يتلقَّ تحديثًا منذ 23 مارس 2026، وقد يكون غير مُصان، فجرّبه أولًا على صفحة غير حساسة؛ ويقول المطوّر إن شيئًا لا يغادر جهازك، بينما يمر بحث الويب عبر Google. وللمشاريع المحدَّثة مؤخرًا قارن [Page Assist](/ar/local-llms/page-assist-review) أو [Nanobrowser](/ar/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع NativeMind](https://nativemind.app) — ملخص المنتج والميزات واسم الشركة.",
          "[NativeMind على GitHub](https://github.com/NativeMindBrowser/NativeMindExtension) — README والترخيص والنشاط.",
          "[الإصدار v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — الإصدار وتاريخ النشر.",
          "[سجل التغييرات](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — تاريخ الإصدارات ودعم LM Studio.",
          "[إعدادات البيان (wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — الصلاحيات المطلوبة.",
          "[مصدر البحث على الويب (search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — كيف تعمل دالة البحث.",
          "[سياسة الخصوصية](https://nativemind.app/privacy/) — معالجة البيانات والصلاحيات والتاريخ.",
          "[دليل إعداد Ollama](https://nativemind.app/blog/tutorial/ollama-setup) — الخطوات ونصائح الذاكرة والنماذج المقترحة.",
          "[صفحة متجر Chrome الإلكتروني](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — الإصدار 1.12.3 وتاريخ التحديث واللغات.",
          "[صفحة إضافات Firefox](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — الإصدار 1.12.3 والترخيص والصلاحيات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Page Assist](/ar/local-llms/page-assist-review) — شريط جانبي للمتصفح للنماذج المحلية.",
          "[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — إضافة وكيل متصفح مفتوحة المصدر.",
          "[مراجعة WebBrain](/ar/power-local-llm/webbrain-review) — وكيل متصفح بنموذج مستضاف افتراضيًا وخيار محلي.",
          "[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/nativemind-review-hero-ko.webp",
    title: "NativeMind 리뷰: Ollama로 웹페이지·PDF와 대화",
    seoTitle: "NativeMind 리뷰: Ollama로 웹페이지·PDF 대화",
    intro: "NativeMind는 Chrome과 Firefox에 AI 어시스턴트를 추가하는 브라우저 확장 프로그램으로, 개발사에 따르면 Ollama를 통해 내 컴퓨터에서 실행됩니다. 이 리뷰는 기능, 설정 방법, 개인정보 관련 설명이 다루는 범위, 그리고 프로젝트가 아직 유지되고 있는지 확인해야 하는 이유를 설명합니다.",
    metaDescription: "개발사에 따르면 브라우저의 페이지, PDF, 이미지에 대해 본인 Ollama 모델과 대화할 수 있습니다. 설치 단계, 하드웨어, 개인정보, 대안을 정리했습니다.",
    twitterDescription: "개발사에 따르면 브라우저의 페이지, PDF, 이미지에 대해 본인 Ollama 모델과 대화할 수 있습니다. 설치 단계, 하드웨어, 개인정보, 대안을 정리했습니다.",
    audience: "내 컴퓨터의 모델을 쓰는 AI 어시스턴트를 브라우저에서 원하고, 프로젝트가 아직 유지되는지 알아야 하는 분.",
    readTime: "7분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "NativeMind review",
    targetKeywords: [
      "nativemind 리뷰",
      "nativemind 확장 프로그램",
      "nativemind ollama",
      "로컬 ai 브라우저 확장",
      "프라이빗 ai 브라우저 어시스턴트",
      "오픈소스 브라우저 ai"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**NativeMind는 보고 있는 페이지, PDF, 이미지에 대해 내 컴퓨터의 모델과 대화하는 확장 프로그램이며, 개발사에 따르면 브라우저 내장 소형 모델로 Ollama 설치 전에 먼저 써 볼 수 있습니다.** **경고:** 2026년 3월 23일(1.12.4 버전) 이후 업데이트가 없어 유지 관리되지 않을 수 있으므로, 사용 전에 브라우저와 Ollama에서 동작하는지 확인하십시오.",
    quickAnswerTop: {
      ko: {
        question: "NativeMind는 로컬 AI 앱입니까?",
        answer: "개발사에 따르면 그렇습니다. 확장 프로그램은 보통 Ollama를 통해 컴퓨터의 모델과 통신하며, 개발사 서버에는 아무것도 보내지 않는다고 밝힙니다. 웹 검색은 Google을 거칩니다.",
        bullets: [
          "Ollama를 쓰거나 브라우저 내 소형 모델을 먼저 써 봅니다.",
          "Chrome과 Firefox 스토어에 있으며 README는 Edge를 준비 중이라고 표시합니다.",
          "웹사이트에 따르면 가입 없이 무료입니다.",
          "마지막 릴리스는 2026년 3월 23일이며, 유지 관리되지 않을 수 있습니다."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "NativeMind 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "NativeMind란",
        anchor: "what-is-nativemind"
      },
      {
        label: "Ollama로 설정하기",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "로컬 모델과 내 데이터",
        anchor: "privacy"
      },
      {
        label: "권한과 확인할 점",
        anchor: "permissions"
      },
      {
        label: "가격과 라이선스",
        anchor: "pricing"
      },
      {
        label: "대안",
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
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NativeMind는 지금 보고 있는 페이지에 대해, 내 컴퓨터에서 실행되는 모델의 AI와 채팅할 수 있게 해 주는 브라우저 확장 프로그램입니다."
          },
          {
            type: "plain-terms",
            text: "확장 프로그램을 설치하고 Ollama로 모델을 실행한 뒤 페이지, PDF, 이미지에 대해 질문합니다. 개발사는 자사 서버로 아무것도 보내지 않는다고 밝힙니다."
          }
        ],
        items: [
          "특징: 브라우저에서 페이지, PDF, 이미지에 대해 대화하며 내장 체험 모델이 있습니다.",
          "로컬 방식: 개발사에 따르면 Ollama를 통해 모델을 실행합니다.",
          "개인정보: 개발사 정책은 개인 데이터와 콘텐츠를 수집·저장·전송하지 않는다고 밝힙니다.",
          "최종 업데이트: 2026년 3월 23일(1.12.4 버전).",
          "코드는 AGPL-3.0으로 GitHub에 공개되어 있으며 웹사이트에 따르면 무료입니다."
        ],
        callouts: [
          {
            type: "warning",
            text: "경고: NativeMind는 2026년 3월 23일(버전 1.12.4) 이후 업데이트가 없어 유지보수가 중단됐을 수 있습니다. 의존하기 전에 사용 중인 브라우저와 Ollama 버전에서 여전히 작동하는지 확인하세요."
          },
          {
            type: "note",
            text: "PromptQuorum은 NativeMind 앱을 직접 사용해 검증하지 않았습니다. 이 리뷰는 개발사의 공개 페이지와 저장소를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "NativeMind 받기",
        content: [
          "**NativeMind는 브라우저의 확장 프로그램 스토어에서 추가하며, 로컬 모델은 별도로 설치해야 합니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "Chrome / Chromium",
            "링크": "[Chrome 웹 스토어](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj)"
          },
          {
            "항목": "Firefox",
            "링크": "[Firefox 부가 기능](https://addons.mozilla.org/en-US/firefox/addon/nativemind)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub](https://github.com/NativeMindBrowser/NativeMindExtension)"
          },
          {
            "항목": "웹사이트",
            "링크": "[nativemind.app](https://nativemind.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[NativeMind 개인정보 처리방침](https://nativemind.app/privacy/)"
          }
        ],
        note: "Chrome 웹 스토어와 Firefox 부가 기능 페이지의 버전은 1.12.3(2026년 3월 9일)이며, 2026년 3월 23일의 GitHub v1.12.4가 더 최신입니다. README의 Edge 배지는 준비 중입니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "NativeMind"
        ],
        rows: [
          {
            "항목": "버전",
            NativeMind: "v1.12.4, 2026년 3월 23일 공개"
          },
          {
            "항목": "마지막 업스트림 업데이트",
            NativeMind: "2026년 3월 23일(GitHub)"
          },
          {
            "항목": "유형",
            NativeMind: "브라우저 확장 프로그램"
          },
          {
            "항목": "실행 방식",
            NativeMind: "로컬: Ollama 또는 브라우저 내 체험 모델"
          },
          {
            "항목": "로컬 LLM 지원",
            NativeMind: "예(README 기준)"
          },
          {
            "항목": "페이지 읽기·조작",
            NativeMind: "예(웹사이트의 에이전트 모드)"
          },
          {
            "항목": "라이선스",
            NativeMind: "AGPL-3.0"
          },
          {
            "항목": "가격",
            NativeMind: "무료"
          }
        ]
      },
      whatIs: {
        id: "what-is-nativemind",
        title: "NativeMind란",
        content: [
          "**NativeMind는 열려 있는 페이지에서 작동하는 사이드 패널 어시스턴트이며, 모델은 내 Ollama 설치에서 가져옵니다.** 웹사이트는 회사로 SUPERMIND PTE. LIMITED를 표기합니다. README와 웹사이트에 따르면 다음 기능을 제공합니다."
        ],
        items: [
          "탭을 넘나들며 이어지는 채팅과 현재 페이지 요약.",
          "PDF와 이미지(스크린샷 포함)와의 채팅.",
          "페이지 전체 또는 선택한 부분의 번역과 나란히 보기.",
          "문장 다시 쓰기, 교정, 어조 조정 같은 글쓰기 도구와 사용자 지정 빠른 작업.",
          "웹사이트에 따르면 여러 단계 작업용 에이전트 모드, 로컬 웹 검색, Gmail 어시스턴트.",
          "Chrome 웹 스토어 등록 정보에 따르면 인터페이스가 12개 언어를 지원하며, 한국어 번역 파일(ko.json)이 저장소에 들어 있습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Ollama로 NativeMind 설정하기",
        content: [
          "**개발사의 macOS 가이드는 NativeMind를 Ollama에 연결하고 확장 프로그램에서 모델을 내려받는 절차입니다.**"
        ],
        numberedItems: [
          "[Ollama](https://ollama.com)를 설치하고 가이드의 안내대로 응용 프로그램 폴더로 옮긴 뒤, 요청이 오면 명령줄 도구를 설치합니다.",
          "Chrome 웹 스토어 또는 Firefox 부가 기능에서 NativeMind를 설치하고 도구 모음에 고정합니다.",
          "NativeMind를 엽니다. 가이드에 따르면 처음 실행할 때 Ollama를 감지하며, 감지하지 못하면 \"Re-scan for Ollama\" 버튼이 나타납니다.",
          "NativeMind에서 모델을 고르고 \"Download & Install\"을 선택합니다.",
          "가이드는 16 GB 기기에는 qwen3:4b(메모리 약 4 GB), 24 GB 이상 기기에는 qwen3:8b(약 8 GB)를 제시합니다."
        ],
        note: "README는 브라우저 내 소형 모델로 빠른 체험도 안내하며 주된 방식으로 Ollama를 권장합니다. Windows와 Linux는 Ollama의 요구 사항을 따르십시오."
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**개발사의 macOS 가이드는 모델을 담을 수 있는 컴퓨터를 요구하며, 확장 프로그램 자체의 요구 사항은 없습니다.**",
        items: [
          "macOS 가이드: macOS 11 이상, RAM 16 GB 이상(24 GB 이상 권장), Apple Silicon 권장, 여유 공간 10 GB 이상.",
          "브라우저 내 체험 모델(Qwen3-0.6B): README는 RAM 8 GB 이상을 권장합니다.",
          "Windows와 Linux: Ollama의 요구 사항을 확인하십시오."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**권장 방식은 Ollama입니다. 모델은 내 컴퓨터에서 실행되고 NativeMind는 화면 역할을 합니다.**",
        items: [
          "README는 Ollama를 통한 Deepseek, Qwen, Llama, Gemma, Mistral, Phi, gpt-oss를 나열합니다.",
          "가이드는 16 GB에는 qwen3:4b(메모리 약 4 GB), 24 GB 이상에는 qwen3:8b(약 8 GB)를 제안합니다.",
          "변경 이력에는 LM Studio 지원도 있습니다.",
          "Ollama 없이 브라우저 내 소형 모델로 빠르게 써 볼 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: "**개발사가 설명하는 주요 사용법:**",
        items: [
          "**페이지 요약.** 긴 글에서 사이드 패널을 열고 핵심을 묻습니다.",
          "**PDF 질문.** PDF를 열고 본문에 대해 질문합니다.",
          "**나란히 번역.** 페이지나 선택 영역을 원문 옆에 번역합니다.",
          "**Quick Actions.** 메일을 더 정중하게 바꾸기처럼 반복 작업용 프롬프트를 저장합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**설치 가이드와 사용자 제보에서 온 주의점:**",
        items: [
          "Ollama가 감지되지 않으면 Ollama를 실행한 뒤 확장 프로그램의 “Re-scan for Ollama”를 사용합니다.",
          "메모리보다 큰 모델을 고르지 말고 16 GB에서는 4B부터 시작하십시오.",
          "사용자 제보 [#131](https://github.com/NativeMindBrowser/NativeMindExtension/issues/131): 모델이 많은 Ollama 호환 게이트웨이에서는 HTTP 429 오류 후 모델 목록이 비어 있을 수 있습니다.",
          "사용자 제보 [#102](https://github.com/NativeMindBrowser/NativeMindExtension/issues/102): Arc 브라우저에서는 동작하지 않습니다."
        ]
      },
      localCloud: {
        id: "privacy",
        title: "로컬 모델과 내 데이터",
        content: [
          "**개발사는 처리가 기기에서 이루어지며 NativeMind가 개인 데이터나 사용자 콘텐츠를 수집, 저장, 전송하지 않는다고 밝힙니다.** 2025년 6월 5일자 [개인정보 처리방침](https://nativemind.app/privacy/)은 추적, 분석, 원격 측정, 쿠키도 없다고 하며, 확장 프로그램이 브라우저 저장소에 데이터를 둘 수 있고 사용자가 지울 수 있다고 설명합니다.",
          "**그래도 다른 서비스가 관여하는 동작이 있습니다.** 소스 코드상 웹 검색 기능은 탭에서 Google 검색 결과 페이지를 열기 때문에([search.ts](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts)) 검색어가 Google에 전달됩니다. 개발사의 설정 가이드에 따르면 모델은 처음 사용하기 전에 인터넷에서 내려받고, 브라우저 내 체험 모델은 소스에 적힌 Hugging Face 저장소에서 가져옵니다. 열어 본 웹사이트는 여전히 브라우저가 보내는 정보를 받습니다.",
          "README는 모델을 내려받은 뒤에는 인터넷 연결 없이 모든 기능을 쓸 수 있다고 합니다. 웹 검색은 Google이 필요하므로 분명한 예외입니다."
        ]
      },
      control: {
        id: "permissions",
        title: "권한과 확인할 점",
        content: [
          "**이 확장 프로그램은 넓은 페이지 접근 권한을 요구합니다. 페이지를 읽는 어시스턴트에는 필요하지만 신중하게 결정할 사항입니다.** [소스의 매니페스트 설정](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts)은 모든 웹사이트에 대한 접근과 탭, 스크립트, 웹 탐색, 컨텍스트 메뉴, 무제한 저장소 같은 권한을 요청하며, Chrome 빌드는 사이드 패널도 사용합니다.",
          "개인정보 처리방침은 세 가지 권한을 설명합니다. 페이지를 읽고 요약하기 위한 Active Tab, 환경설정용 Storage, 페이지 내용을 추출하기 위한 호스트 권한입니다. 소스는 이 세 가지보다 많은 권한을 요청하므로 방침과 브라우저의 권한 확인 창을 함께 읽으세요.",
          "개인 계정과 함께 쓰기 전에 다음 사항을 확인하십시오."
        ],
        items: [
          "에이전트 모드와 Gmail 어시스턴트는 페이지와 메일에서 동작을 수행합니다. 개발사 웹사이트에는 먼저 승인을 요청하는지에 대한 설명이 없으므로 중요하지 않은 계정에서 시험하십시오.",
          "최신 릴리스는 2026년 3월 23일자입니다. 이후의 브라우저와 Ollama 업데이트가 영향을 줄 수 있고, 지금 발견된 보안 문제는 수정되지 않을 수 있습니다.",
          "개인정보 처리방침에는 회사 주소나 국가가 없습니다. 연락처는 이메일 [hi@nativemind.app](mailto:hi@nativemind.app)입니다."
        ]
      },
      pricing: {
        id: "pricing",
        title: "가격과 라이선스",
        content: [
          "**웹사이트에 따르면 확장 프로그램은 무료이며 가입이 필요 없고 추적도 하지 않습니다.** 로컬 모델을 쓰면 요청당 요금이 없고, 비용은 내 하드웨어와 전기료입니다.",
          "코드는 AGPL-3.0입니다(Firefox 부가 기능 페이지에는 AGPL-3.0-only로 표기). 소스를 읽고 직접 빌드할 수 있습니다. 웹사이트에는 유료 요금제나 구독이 나와 있지 않습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NativeMind와 대안 비교",
        content: [
          "다음 네 가지 도구도 서로 다른 방식으로 브라우저에 AI를 더합니다."
        ],
        columns: [
          "앱",
          "형태",
          "가격·라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "NativeMind",
            "형태": "확장: Chrome, Firefox",
            "가격·라이선스": "무료, AGPL-3.0",
            "주요 차이": "Ollama 기반, 최신 릴리스 2026년 3월"
          },
          {
            "앱": "[Page Assist](/ko/local-llms/page-assist-review)",
            "형태": "브라우저 사이드바",
            "가격·라이선스": "무료, MIT",
            "주요 차이": "로컬 모델용 사이드바 AI"
          },
          {
            "앱": "[Nanobrowser](/ko/power-local-llm/nanobrowser-review)",
            "형태": "확장: Chrome, Edge",
            "가격·라이선스": "무료, Apache-2.0",
            "주요 차이": "내 모델을 직접 연결"
          },
          {
            "앱": "[WebBrain](/ko/power-local-llm/webbrain-review)",
            "형태": "확장: Chrome, Firefox, Edge",
            "가격·라이선스": "무료 + 유료 모델, GPL-3.0+",
            "주요 차이": "기본은 호스팅, 로컬은 선택"
          },
          {
            "앱": "[BrowserOS](/ko/power-local-llm/browseros-review)",
            "형태": "Chromium 기반 자체 브라우저",
            "가격·라이선스": "무료, AGPL-3.0",
            "주요 차이": "애드온이 아닌 브라우저 전체"
          }
        ],
        note: "다른 도구의 정보는 바뀔 수 있으므로 각 프로젝트에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "NativeMind는 오프라인에서 사용할 수 있습니까?",
            a: "가능합니다. README에 따르면 모델을 내려받으면 됩니다. 웹 검색은 예외로, 소스 코드상 Google 결과 페이지를 열기 때문에 연결이 필요합니다."
          },
          {
            q: "NativeMind는 계속 유지 관리됩니까?",
            a: "마지막 릴리스와 푸시가 2026년 3월 23일이며 스토어 버전은 1.12.3입니다. 종료 공지는 없지만 유지 관리되지 않을 수 있으므로 사용 전에 브라우저와 Ollama에서 동작하는지 확인하십시오."
          },
          {
            q: "개발사가 추천하는 모델은 무엇입니까?",
            a: "가이드에 따르면 16 GB에는 qwen3:4b, 24 GB 이상에는 qwen3:8b입니다."
          },
          {
            q: "Ollama 대신 LM Studio를 쓸 수 있습니까?",
            a: "변경 이력에 LM Studio 지원이 있고 소스에도 백엔드가 있지만, README와 웹사이트는 Ollama와 브라우저 내 모델을 설명합니다."
          },
          {
            q: "Edge나 Brave에서 됩니까?",
            a: "README는 Chrome, Firefox, Brave, Edge를 언급하지만 Edge 배지는 준비 중입니다. 스토어 등록은 Chrome과 Firefox입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "본인 Ollama 모델로 웹페이지와 PDF 대화를 Chrome이나 Firefox에서 시험해 보기에 좋으며, 브라우저 내 모델로 첫 사용이 쉽습니다. 2026년 3월 23일 이후 업데이트가 없어 유지 관리되지 않을 수 있으므로 먼저 중요하지 않은 페이지에서 시험하십시오. 개발사는 아무것도 기기를 벗어나지 않는다고 하지만 웹 검색은 Google을 거칩니다. 최근 업데이트되는 대안은 [Page Assist](/ko/local-llms/page-assist-review)나 [Nanobrowser](/ko/power-local-llm/nanobrowser-review)와 비교하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[NativeMind 웹사이트](https://nativemind.app) — 제품 개요, 기능, 회사명.",
          "[GitHub의 NativeMind](https://github.com/NativeMindBrowser/NativeMindExtension) — README, 라이선스, 활동.",
          "[릴리스 v1.12.4](https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4) — 버전과 공개일.",
          "[변경 내역](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/CHANGELOG.md) — 릴리스 이력, LM Studio 지원.",
          "[매니페스트 설정(wxt.config.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/wxt.config.ts) — 요청하는 권한.",
          "[웹 검색 소스(search.ts)](https://github.com/NativeMindBrowser/NativeMindExtension/blob/main/utils/search.ts) — 검색 기능의 동작 방식.",
          "[개인정보 처리방침](https://nativemind.app/privacy/) — 데이터 처리, 권한, 날짜.",
          "[Ollama 설정 가이드](https://nativemind.app/blog/tutorial/ollama-setup) — 단계, 메모리 조언, 권장 모델.",
          "[Chrome 웹 스토어 등록 정보](https://chromewebstore.google.com/detail/nativemind-your-fully-pri/mgchaojnijgpemdfhpnbeejnppigfllj) — 버전 1.12.3, 업데이트 날짜, 언어.",
          "[Firefox 부가 기능 등록 정보](https://addons.mozilla.org/en-US/firefox/addon/nativemind) — 버전 1.12.3, 라이선스, 권한."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Page Assist 리뷰](/ko/local-llms/page-assist-review) — 로컬 모델용 브라우저 사이드바.",
          "[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 오픈소스 브라우저 에이전트 확장 프로그램.",
          "[WebBrain 리뷰](/ko/power-local-llm/webbrain-review) — 기본은 호스팅 모델이고 로컬 옵션도 있는 브라우저 에이전트.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
