// PageGrok Review: AI page-summary sidebar for Chromium browsers (cloud by default, local model optional)
// Slug: pagegrok-review
// Sources (all read 2026-12-12, no hands-on testing): pagegrok.org (home, pricing, privacy dated 8 Dec 2026, local-ai-browser guide),
// Microsoft Edge Add-ons listing JSON (version 1.1.4, updated 9 Dec 2026). Chrome Web Store listing NOT read.
// The request came from the site owner, not from the maker. HQ country not stated => no flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-en.webp",
    title: "PageGrok Review: AI Page Summarizer Sidebar With a Local Model Option",
    seoTitle: "PageGrok Review: AI Summarizer With Local Ollama Option",
    intro: "PageGrok is a browser extension that summarizes the page you are on in a side panel and answers follow-up questions. It uses its own cloud AI by default and can be switched to a model on your computer through Ollama, LM Studio or oMLX. This review is based on the maker's website, privacy policy and Microsoft Edge Add-ons listing, read on 12 December 2026; PromptQuorum has not tested the extension.",
    metaDescription: "PageGrok summarizes web pages in a side panel. Cloud AI by default, local Ollama or LM Studio optional. Privacy, price and limits; untested.",
    twitterDescription: "PageGrok review: a summarizer sidebar that is cloud by default and can run on a local model. What leaves your browser and what it costs.",
    audience: "People who summarize long web pages, and Ollama or LM Studio users looking for a browser sidebar",
    readTime: "4 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok review",
      "PageGrok Ollama",
      "PageGrok privacy",
      "PageGrok pricing",
      "local AI summarizer extension"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok (version 1.1.4, updated on 9 December 2026) is a side-panel page summarizer that runs in the cloud unless you switch it to your own model.** With Ollama, LM Studio or oMLX, the maker says page text stays on your computer.",
    quickAnswerTop: {
      en: {
        question: "Is PageGrok local?",
        answer: "Not by default. The default mode is Built-in AI, which sends page text through the PageGrok server to OpenRouter. Local use is a setting you choose.",
        bullets: [
          "Switch to your own model before opening a page you want to keep private.",
          "Opening the panel starts a summary right away unless you turn that off.",
          "Using your own model is free and unlimited, per the maker."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "TL;DR",
        anchor: "tldr"
      },
      {
        label: "Overview",
        anchor: "overview"
      },
      {
        label: "How to Get It",
        anchor: "get-it"
      },
      {
        label: "Local vs. Cloud: Where Your Page Goes",
        anchor: "local-vs-cloud"
      },
      {
        label: "Pricing and License",
        anchor: "pricing"
      },
      {
        label: "Limits and What We Could Not Verify",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternatives",
        anchor: "alternatives"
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PageGrok is a Chromium browser extension that summarizes the current page with a cloud model or with a model running on your own machine."
          },
          {
            type: "plain-terms",
            text: "You open the side panel and get a summary. Unless you change the setting, the page text is processed on remote servers."
          }
        ],
        items: [
          "Local option: Ollama, LM Studio, or oMLX on Apple Silicon.",
          "Default: cloud, through OpenRouter.",
          "Free start: 30 trial credits, or unlimited with your own model.",
          "Telemetry: anonymous usage statistics are on by default.",
          "Source code: no repository or licence was found."
        ],
        callouts: [
          {
            type: "note",
            text: "This review rests on the maker's own pages and store listing, read on 12 December 2026. PromptQuorum has not installed or run PageGrok, so summary quality and speed are not assessed."
          }
        ]
      },
      overview: {
        id: "overview",
        title: "Overview",
        content: [
          "**PageGrok reads the open tab when you open its side panel, writes a summary and suggests follow-up questions.** The maker also lists a clip mode for asking about a selected region of a page, a reading view, and a history kept in the browser.",
          "The website is available in English, Chinese, Japanese and Russian. The footer names \"kuhung\" as the maker."
        ]
      },
      getIt: {
        id: "get-it",
        title: "How to Get It",
        content: [
          "**Add PageGrok from the Chrome Web Store or Edge Add-ons; no terminal is needed for the built-in cloud mode.** A local model needs Ollama, LM Studio or oMLX installed separately."
        ],
        columns: [
          "Route",
          "Link"
        ],
        rows: [
          {
            Route: "Chrome Web Store",
            Link: "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            Route: "Microsoft Edge",
            Link: "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            Route: "Website",
            Link: "[pagegrok.org](https://www.pagegrok.org)"
          },
          {
            Route: "Privacy policy",
            Link: "[pagegrok.org/privacy](https://www.pagegrok.org/privacy)"
          }
        ],
        note: "Version reviewed: 1.1.4, last updated on 9 December 2026 per the Edge Add-ons listing. We did not read the Chrome Web Store listing, so its version is not confirmed. The maker says other Chromium browsers with the Side Panel API, such as Brave and Arc, also work."
      },
      privacy: {
        id: "local-vs-cloud",
        title: "Local vs. Cloud: Where Your Page Goes",
        content: [
          "**Which mode you use decides where page text goes.** In Built-in AI mode, the default, page text and your question go to api.pagegrok.org and on to OpenRouter and a model provider. The policy says PageGrok requests zero data retention there and stores the model used, token counts, duration, cost and status, not page content, questions or answers.",
          "In local mode, the policy says page text goes only to the model service on 127.0.0.1 or localhost. A third mode sends it to whichever OpenAI-compatible provider you configure with your own key.",
          "Anonymous usage statistics are on by default in all modes and are forwarded to Google Analytics 4. The policy says they exclude page content and URLs, and you can turn them off in Settings.",
          "The Edge listing shows the extension can access all http and https sites. Its permission list also includes scripting and context menus, which the privacy policy page does not mention."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements, not audit results. PromptQuorum has not inspected network traffic. For confidential pages, set up a local model first and check it is selected. This is general information, not security or legal advice."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Pricing and License",
        content: [
          "**Using your own model costs nothing at PageGrok; the built-in cloud AI uses credits, with one credit per summary or follow-up.** Prices are in US dollars."
        ],
        columns: [
          "Plan",
          "Price",
          "Includes"
        ],
        rows: [
          {
            Plan: "Trial",
            Price: "Free",
            Includes: "10 credits on install, 20 more after email verification"
          },
          {
            Plan: "Monthly",
            Price: "$5",
            Includes: "500 credits per month"
          },
          {
            Plan: "Annual",
            Price: "$10 per year",
            Includes: "1,500 credits"
          },
          {
            Plan: "Own model",
            Price: "Free",
            Includes: "Unlimited; Ollama, LM Studio, oMLX or your own API key"
          }
        ],
        note: "From the pricing page, read on 12 December 2026. The Edge listing still describes a different offer (US$5 for 500 answers over 30 days, first three answers free), so check the price at checkout."
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits and What We Could Not Verify",
        content: [
          "**PageGrok is a poor fit if nothing may ever leave your computer by accident: the cloud mode is the default.**"
        ],
        items: [
          "Auto-summarize on open sends the page as soon as the panel opens, unless you switch it off.",
          "Local mode still sends usage statistics until you disable them.",
          "Unverified: the legal entity and country; the privacy policy names neither.",
          "Unverified: an open-source licence or code repository; we found none.",
          "Unverified: summary quality and speed, with local or cloud models."
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "Alternatives",
        content: [
          "**Page Assist and Nanobrowser are open-source browser extensions that also work with local models.** PromptQuorum has not compared them hands-on."
        ],
        columns: [
          "Tool",
          "Noted in sources"
        ],
        rows: [
          {
            Tool: "PageGrok",
            "Noted in sources": "Page summaries; cloud by default, local optional; no source code found"
          },
          {
            Tool: "[Page Assist](/local-llms/page-assist-review)",
            "Noted in sources": "MIT; browser sidebar for Ollama and other endpoints"
          },
          {
            Tool: "[Nanobrowser](/power-local-llm/nanobrowser-review)",
            "Noted in sources": "Apache-2.0; agent that clicks and types for you; cloud or local models"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "Does PageGrok work without an account?",
            a: "Yes for the first trial credits and for your own model. The extra trial credits and paid plans need an email address; the maker says there is no password."
          },
          {
            q: "Can I use it on several computers?",
            a: "The pricing page says one pass works on up to 3 computers with a shared balance."
          },
          {
            q: "Can I get a refund?",
            a: "The maker states a full refund within 7 days of purchase if you have used 20 credits or fewer."
          },
          {
            q: "Does it keep my conversations?",
            a: "Per the privacy policy, conversations are saved in the browser, keyed by page address."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "**PageGrok is worth a look if you want one-click page summaries and are willing to set up Ollama or LM Studio for private reading.**",
          "Out of the box it is a cloud service, so do not treat it as local until you have changed the mode. If you want published source code, look at Page Assist first."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[PageGrok website](https://www.pagegrok.org) — features and browsers, checked 12 December 2026.",
          "[PageGrok pricing](https://www.pagegrok.org/pricing) — plans and refunds, checked 12 December 2026.",
          "[PageGrok privacy policy](https://www.pagegrok.org/privacy) — data flows, dated 8 December 2026, checked 12 December 2026.",
          "[PageGrok local AI guide](https://www.pagegrok.org/local-ai-browser) — local setup, dated 8 December 2026, checked 12 December 2026.",
          "[Edge Add-ons listing](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — version, update date and permissions, checked 12 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Page Assist Review](/local-llms/page-assist-review) — an open-source sidebar for local models.",
          "[Nanobrowser Review](/power-local-llm/nanobrowser-review) — an open-source AI browser agent.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-de.webp",
    title: "PageGrok im Überblick: KI-Zusammenfassung in der Seitenleiste mit lokaler Option",
    seoTitle: "PageGrok: KI-Zusammenfasser mit lokaler Ollama-Option",
    intro: "PageGrok ist eine Browser-Erweiterung, die die geöffnete Seite in einer Seitenleiste zusammenfasst und Rückfragen beantwortet. Standardmäßig nutzt sie eine eigene Cloud-KI; Sie können auf ein Modell auf Ihrem Rechner umstellen (Ollama, LM Studio oder oMLX). Grundlage sind Website, Datenschutzerklärung und Edge-Add-ons-Eintrag, gelesen am 12. Dezember 2026; PromptQuorum hat die Erweiterung nicht getestet.",
    metaDescription: "PageGrok fasst Webseiten in der Seitenleiste zusammen. Standard ist Cloud-KI, lokal per Ollama oder LM Studio möglich. Datenschutz und Preis, ungetestet.",
    twitterDescription: "PageGrok: Zusammenfassungen in der Seitenleiste, ab Werk Cloud, optional mit lokalem Modell. Was den Browser verlässt und was es kostet.",
    audience: "Für alle, die lange Webseiten zusammenfassen, und Nutzer von Ollama oder LM Studio",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok Erfahrungen",
      "PageGrok Ollama",
      "PageGrok Datenschutz",
      "PageGrok Preis",
      "lokale KI Zusammenfassung Erweiterung"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok (Version 1.1.4, aktualisiert am 9. Dezember 2026) fasst Seiten in der Seitenleiste zusammen und arbeitet in der Cloud, bis Sie auf ein eigenes Modell umstellen.** Mit Ollama, LM Studio oder oMLX bleibt der Seitentext laut Anbieter auf Ihrem Rechner.",
    quickAnswerTop: {
      de: {
        question: "Ist PageGrok eine lokale KI?",
        answer: "Nicht ab Werk. Standard ist „Built-in AI“: Der Seitentext geht über den PageGrok-Server an OpenRouter. Lokale KI müssen Sie selbst einstellen.",
        bullets: [
          "Stellen Sie auf das eigene Modell um, bevor Sie vertrauliche Seiten öffnen.",
          "Beim Öffnen der Seitenleiste startet die Zusammenfassung sofort, sofern Sie das nicht abschalten.",
          "Mit eigenem Modell ist die Nutzung laut Anbieter kostenlos und unbegrenzt."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Zusammenfassung",
        anchor: "tldr"
      },
      {
        label: "Überblick",
        anchor: "overview"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "Lokal oder Cloud: Wohin Ihre Seite geht",
        anchor: "local-vs-cloud"
      },
      {
        label: "Preise und Lizenz",
        anchor: "pricing"
      },
      {
        label: "Grenzen und offene Punkte",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen",
        anchor: "alternatives"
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
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PageGrok ist eine Erweiterung für Chromium-Browser, die die aktuelle Seite mit einem Cloud-Modell oder einem Modell auf Ihrem Rechner zusammenfasst."
          },
          {
            type: "plain-terms",
            text: "Sie öffnen die Seitenleiste und erhalten eine Zusammenfassung. Ohne Umstellung wird der Seitentext auf fremden Servern verarbeitet."
          }
        ],
        items: [
          "Lokale Option: Ollama, LM Studio oder oMLX auf Apple Silicon.",
          "Standard: Cloud über OpenRouter.",
          "Kostenlos starten: 30 Test-Credits oder unbegrenzt mit eigenem Modell.",
          "Telemetrie: anonyme Nutzungsstatistik ist ab Werk aktiv.",
          "Quellcode: weder Repository noch Lizenz gefunden."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind die eigenen Seiten des Anbieters und der Store-Eintrag, gelesen am 12. Dezember 2026. PromptQuorum hat PageGrok weder installiert noch ausgeführt; Qualität und Tempo sind nicht bewertet."
          }
        ]
      },
      overview: {
        id: "overview",
        title: "Überblick",
        content: [
          "**PageGrok liest den offenen Tab, sobald Sie die Seitenleiste öffnen, schreibt eine Zusammenfassung und schlägt Rückfragen vor.** Der Anbieter nennt außerdem einen Ausschnittmodus für markierte Seitenbereiche, eine Leseansicht und einen im Browser gespeicherten Verlauf.",
          "Die Website gibt es auf Englisch, Chinesisch, Japanisch und Russisch. In der Fußzeile steht „kuhung“ als Anbieter."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**PageGrok installieren Sie aus dem Chrome Web Store oder den Edge-Add-ons; für den Cloud-Modus brauchen Sie kein Terminal.** Für ein lokales Modell müssen Ollama, LM Studio oder oMLX separat installiert sein."
        ],
        columns: [
          "Weg",
          "Link"
        ],
        rows: [
          {
            Weg: "Chrome Web Store",
            Link: "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            Weg: "Microsoft Edge",
            Link: "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            Weg: "Website",
            Link: "[pagegrok.org](https://www.pagegrok.org)"
          },
          {
            Weg: "Datenschutzerklärung",
            Link: "[pagegrok.org/privacy](https://www.pagegrok.org/privacy)"
          }
        ],
        note: "Geprüfte Version: 1.1.4, zuletzt aktualisiert am 9. Dezember 2026 laut Edge-Add-ons. Den Eintrag im Chrome Web Store haben wir nicht gelesen; dessen Version ist nicht bestätigt. Laut Anbieter laufen auch andere Chromium-Browser mit Side-Panel-API wie Brave und Arc."
      },
      privacy: {
        id: "local-vs-cloud",
        title: "Lokal oder Cloud: Wohin Ihre Seite geht",
        content: [
          "**Der Modus entscheidet, wohin der Seitentext geht.** Im Standardmodus „Built-in AI“ gehen Seitentext und Frage an api.pagegrok.org und weiter an OpenRouter und einen Modellanbieter. Laut Richtlinie fordert PageGrok dort Zero Data Retention an und speichert Modell, Tokenzahl, Dauer, Kosten und Status, nicht aber Seiteninhalte, Fragen oder Antworten.",
          "Im lokalen Modus geht der Seitentext laut Richtlinie nur an den Modelldienst auf 127.0.0.1 oder localhost. Ein dritter Modus sendet ihn an den OpenAI-kompatiblen Anbieter, den Sie mit eigenem Schlüssel einrichten.",
          "Anonyme Nutzungsstatistiken sind in allen Modi ab Werk aktiv und gehen an Google Analytics 4. Laut Richtlinie enthalten sie keine Seiteninhalte oder URLs; abschaltbar in den Einstellungen.",
          "Laut Edge-Eintrag kann die Erweiterung auf alle http- und https-Seiten zugreifen. Dort stehen auch die Berechtigungen für Scripting und Kontextmenüs, die die Datenschutzseite nicht nennt."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Anbieters, keine Prüfergebnisse. PromptQuorum hat keinen Netzwerkverkehr untersucht. Richten Sie für vertrauliche Seiten zuerst ein lokales Modell ein und prüfen Sie, ob es ausgewählt ist. Allgemeine Information, keine Sicherheits- oder Rechtsberatung."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preise und Lizenz",
        content: [
          "**Mit eigenem Modell verlangt PageGrok nichts; die eingebaute Cloud-KI arbeitet mit Credits, einer je Zusammenfassung oder Rückfrage.** Die Preise sind in US-Dollar angegeben."
        ],
        columns: [
          "Tarif",
          "Preis",
          "Umfang"
        ],
        rows: [
          {
            Tarif: "Test",
            Preis: "Kostenlos",
            Umfang: "10 Credits bei Installation, 20 weitere nach E-Mail-Bestätigung"
          },
          {
            Tarif: "Monatlich",
            Preis: "5 $",
            Umfang: "500 Credits pro Monat"
          },
          {
            Tarif: "Jährlich",
            Preis: "10 $ pro Jahr",
            Umfang: "1.500 Credits"
          },
          {
            Tarif: "Eigenes Modell",
            Preis: "Kostenlos",
            Umfang: "Unbegrenzt; Ollama, LM Studio, oMLX oder eigener API-Schlüssel"
          }
        ],
        note: "Laut Preisseite, gelesen am 12. Dezember 2026. Der Edge-Eintrag beschreibt noch ein anderes Angebot (5 US-Dollar für 500 Antworten in 30 Tagen, erste drei Antworten gratis); prüfen Sie den Preis an der Kasse."
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen und offene Punkte",
        content: [
          "**PageGrok passt schlecht, wenn nie versehentlich etwas Ihren Rechner verlassen darf: Die Cloud ist voreingestellt.**"
        ],
        items: [
          "Die automatische Zusammenfassung sendet die Seite beim Öffnen der Leiste, bis Sie sie abschalten.",
          "Auch im lokalen Modus läuft die Nutzungsstatistik, bis Sie sie deaktivieren.",
          "Ungeklärt: Rechtsträger und Land; die Datenschutzerklärung nennt beides nicht.",
          "Ungeklärt: Open-Source-Lizenz oder Code-Repository; wir fanden keines.",
          "Ungeprüft: Qualität und Tempo der Zusammenfassungen, lokal wie in der Cloud."
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "Alternativen",
        content: [
          "**Page Assist und Nanobrowser sind quelloffene Erweiterungen, die ebenfalls mit lokalen Modellen arbeiten.** PromptQuorum hat sie nicht praktisch verglichen."
        ],
        columns: [
          "Tool",
          "Laut Quellen"
        ],
        rows: [
          {
            Tool: "PageGrok",
            "Laut Quellen": "Seitenzusammenfassung; ab Werk Cloud, lokal möglich; kein Quellcode gefunden"
          },
          {
            Tool: "[Page Assist](/de/local-llms/page-assist-review)",
            "Laut Quellen": "MIT; Seitenleiste für Ollama und andere Endpunkte"
          },
          {
            Tool: "[Nanobrowser](/de/power-local-llm/nanobrowser-review)",
            "Laut Quellen": "Apache-2.0; Agent, der für Sie klickt und tippt; Cloud oder lokal"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "Geht PageGrok ohne Konto?",
            a: "Ja, für die ersten Test-Credits und mit eigenem Modell. Für weitere Test-Credits und Bezahltarife ist eine E-Mail-Adresse nötig, laut Anbieter ohne Passwort."
          },
          {
            q: "Kann ich es auf mehreren Rechnern nutzen?",
            a: "Laut Preisseite gilt ein Pass auf bis zu 3 Rechnern mit gemeinsamem Guthaben."
          },
          {
            q: "Gibt es eine Erstattung?",
            a: "Der Anbieter nennt volle Erstattung innerhalb von 7 Tagen, wenn höchstens 20 Credits verbraucht sind."
          },
          {
            q: "Werden Gespräche gespeichert?",
            a: "Laut Datenschutzerklärung werden sie im Browser gespeichert, zugeordnet nach Seitenadresse."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "**PageGrok lohnt einen Blick, wenn Sie Zusammenfassungen mit einem Klick wollen und für vertrauliches Lesen Ollama oder LM Studio einrichten.**",
          "Ab Werk ist es ein Cloud-Dienst; behandeln Sie es erst nach dem Moduswechsel als lokal. Wenn Ihnen offener Quellcode wichtig ist, sehen Sie sich zuerst Page Assist an."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[PageGrok-Website](https://www.pagegrok.org) — Funktionen und Browser, abgerufen am 12. Dezember 2026.",
          "[PageGrok-Preise](https://www.pagegrok.org/pricing) — Tarife und Erstattung, abgerufen am 12. Dezember 2026.",
          "[PageGrok-Datenschutzerklärung](https://www.pagegrok.org/privacy) — Datenflüsse, Stand 8. Dezember 2026, abgerufen am 12. Dezember 2026.",
          "[PageGrok-Anleitung für lokale KI](https://www.pagegrok.org/local-ai-browser) — Einrichtung, Stand 8. Dezember 2026, abgerufen am 12. Dezember 2026.",
          "[Edge-Add-ons-Eintrag](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — Version, Datum und Berechtigungen, abgerufen am 12. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Page Assist im Überblick](/de/local-llms/page-assist-review) — quelloffene Seitenleiste für lokale Modelle.",
          "[Nanobrowser im Überblick](/de/power-local-llm/nanobrowser-review) — quelloffener KI-Browser-Agent.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-es.webp",
    title: "Reseña de PageGrok: resumidor con IA en la barra lateral y opción de modelo local",
    seoTitle: "PageGrok: resumidor con IA y opción local con Ollama",
    intro: "PageGrok es una extensión que resume en una barra lateral la página abierta y responde preguntas. Por defecto usa su propia IA en la nube y puedes cambiarla a un modelo en tu equipo con Ollama, LM Studio u oMLX. Esta reseña se basa en la web, la política de privacidad y la ficha de Edge Add-ons, leídas el 12 de diciembre de 2026; PromptQuorum no ha probado la extensión.",
    metaDescription: "PageGrok resume páginas web en la barra lateral. Usa IA en la nube por defecto y admite Ollama o LM Studio en local. Privacidad y precio; sin probar.",
    twitterDescription: "PageGrok: resúmenes en la barra lateral, en la nube por defecto y con modelo local opcional. Qué sale de tu navegador y cuánto cuesta.",
    audience: "Personas que resumen páginas largas y usuarios de Ollama o LM Studio",
    readTime: "4 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok reseña",
      "PageGrok Ollama",
      "PageGrok privacidad",
      "PageGrok precio",
      "extensión para resumir con IA local"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok (versión 1.1.4, actualizada el 9 de diciembre de 2026) resume páginas en la barra lateral y trabaja en la nube hasta que lo cambies a tu propio modelo.** Con Ollama, LM Studio u oMLX, según el desarrollador, el texto de la página se queda en tu equipo.",
    quickAnswerTop: {
      es: {
        question: "¿PageGrok es IA local?",
        answer: "No por defecto. El modo inicial es Built-in AI, que envía el texto de la página a OpenRouter a través del servidor de PageGrok. El uso local hay que elegirlo.",
        bullets: [
          "Cambia a tu propio modelo antes de abrir páginas que quieras mantener privadas.",
          "Al abrir el panel se genera un resumen al instante, salvo que lo desactives.",
          "Con tu propio modelo, el uso es gratuito e ilimitado según el desarrollador."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Puntos clave",
        anchor: "tldr"
      },
      {
        label: "Descripción general",
        anchor: "overview"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Local o nube: adónde va tu página",
        anchor: "local-vs-cloud"
      },
      {
        label: "Precio y licencia",
        anchor: "pricing"
      },
      {
        label: "Límites y lo que no pudimos verificar",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativas",
        anchor: "alternatives"
      },
      {
        label: "FAQ",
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
            text: "PageGrok es una extensión para navegadores Chromium que resume la página actual con un modelo en la nube o con uno que se ejecuta en tu equipo."
          },
          {
            type: "plain-terms",
            text: "Abres la barra lateral y obtienes un resumen. Si no cambias el ajuste, el texto se procesa en servidores remotos."
          }
        ],
        items: [
          "Opción local: Ollama, LM Studio u oMLX en Apple Silicon.",
          "Por defecto: nube, mediante OpenRouter.",
          "Inicio gratis: 30 créditos de prueba, o ilimitado con tu modelo.",
          "Telemetría: las estadísticas anónimas vienen activadas.",
          "Código fuente: no encontramos repositorio ni licencia."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en las páginas del desarrollador y en la ficha de la tienda, leídas el 12 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado PageGrok, así que no valora calidad ni velocidad."
          }
        ]
      },
      overview: {
        id: "overview",
        title: "Descripción general",
        content: [
          "**PageGrok lee la pestaña abierta cuando abres su barra lateral, escribe un resumen y propone preguntas.** El desarrollador menciona además un modo de recorte para preguntar sobre una zona de la página, una vista de lectura y un historial guardado en el navegador.",
          "La web está en inglés, chino, japonés y ruso. El pie de página indica «kuhung» como autor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Añade PageGrok desde Chrome Web Store o Edge Add-ons; el modo en la nube no requiere terminal.** Para un modelo local necesitas instalar Ollama, LM Studio u oMLX por separado."
        ],
        columns: [
          "Vía",
          "Enlace"
        ],
        rows: [
          {
            "Vía": "Chrome Web Store",
            Enlace: "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            "Vía": "Microsoft Edge",
            Enlace: "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            "Vía": "Sitio web",
            Enlace: "[pagegrok.org](https://www.pagegrok.org)"
          },
          {
            "Vía": "Política de privacidad",
            Enlace: "[pagegrok.org/privacy](https://www.pagegrok.org/privacy)"
          }
        ],
        note: "Versión revisada: 1.1.4, actualizada el 9 de diciembre de 2026 según Edge Add-ons. No leímos la ficha de Chrome Web Store, así que su versión no está confirmada. El desarrollador dice que también funcionan otros navegadores Chromium con Side Panel API, como Brave y Arc."
      },
      privacy: {
        id: "local-vs-cloud",
        title: "Local o nube: adónde va tu página",
        content: [
          "**El modo que uses decide adónde va el texto.** En Built-in AI, el modo por defecto, el texto y tu pregunta van a api.pagegrok.org y de ahí a OpenRouter y a un proveedor de modelos. La política dice que PageGrok solicita retención cero de datos y que guarda el modelo, los tokens, la duración, el coste y el estado, no el contenido, las preguntas ni las respuestas.",
          "En modo local, la política indica que el texto solo va al servicio de modelos en 127.0.0.1 o localhost. Un tercer modo lo envía al proveedor compatible con OpenAI que configures con tu clave.",
          "Las estadísticas anónimas vienen activadas en todos los modos y se reenvían a Google Analytics 4. La política dice que no incluyen contenido ni URL, y puedes desactivarlas en Ajustes.",
          "La ficha de Edge muestra que la extensión puede acceder a todos los sitios http y https. También incluye permisos de scripting y menús contextuales, que la página de privacidad no menciona."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador, no resultados de auditoría. PromptQuorum no ha inspeccionado el tráfico de red. Para páginas confidenciales, configura antes un modelo local y comprueba que está seleccionado. Información general, no asesoramiento legal ni de seguridad."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Precio y licencia",
        content: [
          "**Con tu propio modelo PageGrok no cobra; la IA en la nube integrada usa créditos, uno por resumen o pregunta.** Los precios están en dólares estadounidenses."
        ],
        columns: [
          "Plan",
          "Precio",
          "Incluye"
        ],
        rows: [
          {
            Plan: "Prueba",
            Precio: "Gratis",
            Incluye: "10 créditos al instalar y 20 más al verificar el correo"
          },
          {
            Plan: "Mensual",
            Precio: "5 $",
            Incluye: "500 créditos al mes"
          },
          {
            Plan: "Anual",
            Precio: "10 $ al año",
            Incluye: "1.500 créditos"
          },
          {
            Plan: "Modelo propio",
            Precio: "Gratis",
            Incluye: "Ilimitado; Ollama, LM Studio, oMLX o tu clave API"
          }
        ],
        note: "Según la página de precios, leída el 12 de diciembre de 2026. La ficha de Edge aún describe otra oferta (5 USD por 500 respuestas en 30 días, tres primeras gratis); comprueba el precio al pagar."
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites y lo que no pudimos verificar",
        content: [
          "**PageGrok no encaja si nada puede salir nunca de tu equipo por descuido: la nube viene por defecto.**"
        ],
        items: [
          "El resumen automático envía la página al abrir el panel, salvo que lo desactives.",
          "El modo local sigue enviando estadísticas hasta que las desactives.",
          "Sin verificar: la entidad legal y el país; la política no los indica.",
          "Sin verificar: licencia de código abierto o repositorio; no encontramos ninguno.",
          "Sin verificar: calidad y velocidad de los resúmenes, en local o en la nube."
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "Alternativas",
        content: [
          "**Page Assist y Nanobrowser son extensiones de código abierto que también funcionan con modelos locales.** PromptQuorum no las ha comparado en la práctica."
        ],
        columns: [
          "Herramienta",
          "Según las fuentes"
        ],
        rows: [
          {
            Herramienta: "PageGrok",
            "Según las fuentes": "Resúmenes de página; nube por defecto, local opcional; sin código fuente hallado"
          },
          {
            Herramienta: "[Page Assist](/es/local-llms/page-assist-review)",
            "Según las fuentes": "MIT; barra lateral para Ollama y otros puntos de acceso"
          },
          {
            Herramienta: "[Nanobrowser](/es/power-local-llm/nanobrowser-review)",
            "Según las fuentes": "Apache-2.0; agente que hace clic y escribe por ti; nube o local"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "¿Funciona PageGrok sin cuenta?",
            a: "Sí para los primeros créditos de prueba y con tu modelo. Los créditos extra y los planes de pago piden un correo; según el desarrollador, sin contraseña."
          },
          {
            q: "¿Puedo usarlo en varios equipos?",
            a: "La página de precios dice que un pase sirve en hasta 3 equipos con saldo compartido."
          },
          {
            q: "¿Hay reembolso?",
            a: "El desarrollador indica reembolso completo en los 7 días si has usado 20 créditos o menos."
          },
          {
            q: "¿Guarda las conversaciones?",
            a: "Según la política, se guardan en el navegador, asociadas a la dirección de cada página."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "**PageGrok merece una mirada si quieres resúmenes con un clic y estás dispuesto a configurar Ollama o LM Studio para leer en privado.**",
          "De fábrica es un servicio en la nube: no lo consideres local hasta cambiar el modo. Si quieres código publicado, mira antes Page Assist."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de PageGrok](https://www.pagegrok.org) — funciones y navegadores, consultada el 12 de diciembre de 2026.",
          "[Precios de PageGrok](https://www.pagegrok.org/pricing) — planes y reembolsos, consultados el 12 de diciembre de 2026.",
          "[Política de privacidad de PageGrok](https://www.pagegrok.org/privacy) — flujos de datos, fechada el 8 de diciembre de 2026, consultada el 12 de diciembre de 2026.",
          "[Guía de IA local de PageGrok](https://www.pagegrok.org/local-ai-browser) — configuración, fechada el 8 de diciembre de 2026, consultada el 12 de diciembre de 2026.",
          "[Ficha de Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — versión, fecha y permisos, consultada el 12 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Page Assist](/es/local-llms/page-assist-review) — barra lateral de código abierto para modelos locales.",
          "[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — agente de navegador con IA de código abierto.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-fr.webp",
    title: "PageGrok, notre avis : résumé par IA en panneau latéral avec option de modèle local",
    seoTitle: "PageGrok : résumé par IA avec option locale via Ollama",
    intro: "PageGrok est une extension qui résume la page ouverte dans un panneau latéral et répond aux questions. Elle utilise par défaut sa propre IA dans le cloud et peut passer sur un modèle de votre ordinateur avec Ollama, LM Studio ou oMLX. Cet avis repose sur le site, la politique de confidentialité et la fiche Edge Add-ons, lus le 12 décembre 2026 ; PromptQuorum n’a pas testé l’extension.",
    metaDescription: "PageGrok résume les pages web en panneau latéral. IA cloud par défaut, Ollama ou LM Studio en local en option. Confidentialité et prix, non testé.",
    twitterDescription: "PageGrok : des résumés en panneau latéral, cloud par défaut, modèle local en option. Ce qui quitte votre navigateur et ce que cela coûte.",
    audience: "Les personnes qui résument de longues pages et les utilisateurs d’Ollama ou de LM Studio",
    readTime: "4 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok avis",
      "PageGrok Ollama",
      "PageGrok confidentialité",
      "PageGrok prix",
      "extension résumé IA locale"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok (version 1.1.4, mise à jour le 9 décembre 2026) résume les pages en panneau latéral et fonctionne dans le cloud tant que vous ne choisissez pas votre propre modèle.** Avec Ollama, LM Studio ou oMLX, l’éditeur indique que le texte reste sur votre ordinateur.",
    quickAnswerTop: {
      fr: {
        question: "PageGrok est-il une IA locale ?",
        answer: "Pas par défaut. Le mode initial, Built-in AI, envoie le texte de la page à OpenRouter via le serveur de PageGrok. Le mode local doit être choisi.",
        bullets: [
          "Passez sur votre modèle avant d’ouvrir une page confidentielle.",
          "L’ouverture du panneau lance aussitôt un résumé, sauf si vous désactivez cette option.",
          "Avec votre propre modèle, l’usage est gratuit et illimité selon l’éditeur."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Points clés",
        anchor: "tldr"
      },
      {
        label: "Présentation",
        anchor: "overview"
      },
      {
        label: "Comment l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Local ou cloud : où va votre page",
        anchor: "local-vs-cloud"
      },
      {
        label: "Prix et licence",
        anchor: "pricing"
      },
      {
        label: "Limites et points non vérifiés",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternatives",
        anchor: "alternatives"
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
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PageGrok est une extension pour navigateurs Chromium qui résume la page en cours avec un modèle cloud ou un modèle tournant sur votre machine."
          },
          {
            type: "plain-terms",
            text: "Vous ouvrez le panneau latéral et obtenez un résumé. Sans changer le réglage, le texte est traité sur des serveurs distants."
          }
        ],
        items: [
          "Option locale : Ollama, LM Studio ou oMLX sur Apple Silicon.",
          "Par défaut : cloud, via OpenRouter.",
          "Essai : 30 crédits gratuits, ou illimité avec votre modèle.",
          "Télémétrie : statistiques anonymes activées par défaut.",
          "Code source : ni dépôt ni licence trouvés."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur les pages de l’éditeur et la fiche de la boutique, lues le 12 décembre 2026. PromptQuorum n’a ni installé ni exécuté PageGrok ; la qualité et la vitesse ne sont pas évaluées."
          }
        ]
      },
      overview: {
        id: "overview",
        title: "Présentation",
        content: [
          "**PageGrok lit l’onglet ouvert lorsque vous ouvrez le panneau, rédige un résumé et propose des questions.** L’éditeur cite aussi un mode découpe pour interroger une zone de la page, une vue lecture et un historique conservé dans le navigateur.",
          "Le site existe en anglais, chinois, japonais et russe. Le pied de page désigne « kuhung » comme auteur."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Comment l’obtenir",
        content: [
          "**Ajoutez PageGrok depuis le Chrome Web Store ou Edge Add-ons ; le mode cloud ne demande aucun terminal.** Un modèle local nécessite d’installer séparément Ollama, LM Studio ou oMLX."
        ],
        columns: [
          "Voie",
          "Lien"
        ],
        rows: [
          {
            Voie: "Chrome Web Store",
            Lien: "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            Voie: "Microsoft Edge",
            Lien: "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            Voie: "Site web",
            Lien: "[pagegrok.org](https://www.pagegrok.org)"
          },
          {
            Voie: "Politique de confidentialité",
            Lien: "[pagegrok.org/privacy](https://www.pagegrok.org/privacy)"
          }
        ],
        note: "Version examinée : 1.1.4, mise à jour le 9 décembre 2026 selon Edge Add-ons. Nous n’avons pas lu la fiche Chrome Web Store, sa version n’est donc pas confirmée. L’éditeur indique que d’autres navigateurs Chromium dotés de l’API Side Panel, comme Brave et Arc, conviennent aussi."
      },
      privacy: {
        id: "local-vs-cloud",
        title: "Local ou cloud : où va votre page",
        content: [
          "**Le mode choisi détermine où va le texte.** En Built-in AI, le mode par défaut, le texte et la question partent vers api.pagegrok.org puis vers OpenRouter et un fournisseur de modèle. La politique indique que PageGrok demande une rétention nulle et enregistre le modèle, les tokens, la durée, le coût et le statut, mais ni le contenu, ni les questions, ni les réponses.",
          "En mode local, la politique indique que le texte ne va qu’au service de modèles sur 127.0.0.1 ou localhost. Un troisième mode l’envoie au fournisseur compatible OpenAI que vous configurez avec votre clé.",
          "Des statistiques anonymes sont activées par défaut dans tous les modes et transmises à Google Analytics 4. La politique précise qu’elles excluent contenu et URL ; elles se désactivent dans les réglages.",
          "La fiche Edge montre que l’extension peut accéder à tous les sites http et https. Elle liste aussi les autorisations de scripting et de menus contextuels, absentes de la page de confidentialité."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur, pas un audit. PromptQuorum n’a pas inspecté le trafic réseau. Pour des pages confidentielles, configurez d’abord un modèle local et vérifiez qu’il est sélectionné. Information générale, pas un conseil juridique ou de sécurité."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Prix et licence",
        content: [
          "**Avec votre propre modèle, PageGrok ne facture rien ; l’IA cloud intégrée fonctionne par crédits, un par résumé ou question.** Les prix sont en dollars américains."
        ],
        columns: [
          "Formule",
          "Prix",
          "Contenu"
        ],
        rows: [
          {
            Formule: "Essai",
            Prix: "Gratuit",
            Contenu: "10 crédits à l’installation, 20 de plus après vérification de l’e-mail"
          },
          {
            Formule: "Mensuel",
            Prix: "5 $",
            Contenu: "500 crédits par mois"
          },
          {
            Formule: "Annuel",
            Prix: "10 $ par an",
            Contenu: "1 500 crédits"
          },
          {
            Formule: "Votre modèle",
            Prix: "Gratuit",
            Contenu: "Illimité ; Ollama, LM Studio, oMLX ou votre clé API"
          }
        ],
        note: "D’après la page tarifaire, lue le 12 décembre 2026. La fiche Edge décrit encore une autre offre (5 USD pour 500 réponses sur 30 jours, trois premières gratuites) ; vérifiez le prix au paiement."
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites et points non vérifiés",
        content: [
          "**PageGrok convient mal si rien ne doit jamais quitter votre ordinateur par mégarde : le cloud est réglé par défaut.**"
        ],
        items: [
          "Le résumé automatique envoie la page dès l’ouverture du panneau, sauf désactivation.",
          "Le mode local envoie encore des statistiques tant qu’elles sont activées.",
          "Non vérifié : l’entité juridique et le pays, absents de la politique.",
          "Non vérifié : licence libre ou dépôt de code ; nous n’en avons trouvé aucun.",
          "Non vérifié : qualité et vitesse des résumés, en local comme dans le cloud."
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "Alternatives",
        content: [
          "**Page Assist et Nanobrowser sont des extensions open source qui fonctionnent aussi avec des modèles locaux.** PromptQuorum ne les a pas comparées en pratique."
        ],
        columns: [
          "Outil",
          "Selon les sources"
        ],
        rows: [
          {
            Outil: "PageGrok",
            "Selon les sources": "Résumés de pages ; cloud par défaut, local en option ; code source non trouvé"
          },
          {
            Outil: "[Page Assist](/fr/local-llms/page-assist-review)",
            "Selon les sources": "MIT ; panneau latéral pour Ollama et d’autres points d’accès"
          },
          {
            Outil: "[Nanobrowser](/fr/power-local-llm/nanobrowser-review)",
            "Selon les sources": "Apache-2.0 ; agent qui clique et saisit à votre place ; cloud ou local"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "PageGrok fonctionne-t-il sans compte ?",
            a: "Oui pour les premiers crédits d’essai et avec votre modèle. Les crédits supplémentaires et les offres payantes demandent un e-mail, sans mot de passe selon l’éditeur."
          },
          {
            q: "Peut-on l’utiliser sur plusieurs ordinateurs ?",
            a: "La page tarifaire indique qu’un pass vaut pour 3 ordinateurs au maximum, avec un solde commun."
          },
          {
            q: "Peut-on être remboursé ?",
            a: "L’éditeur annonce un remboursement intégral sous 7 jours si 20 crédits au plus ont été utilisés."
          },
          {
            q: "Les conversations sont-elles conservées ?",
            a: "Selon la politique, elles sont enregistrées dans le navigateur, par adresse de page."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "**PageGrok mérite un coup d’œil si vous voulez des résumés en un clic et acceptez de configurer Ollama ou LM Studio pour les lectures privées.**",
          "Par défaut, c’est un service cloud : ne le considérez pas comme local avant d’avoir changé de mode. Si le code publié compte pour vous, regardez d’abord Page Assist."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de PageGrok](https://www.pagegrok.org) — fonctions et navigateurs, consulté le 12 décembre 2026.",
          "[Tarifs PageGrok](https://www.pagegrok.org/pricing) — formules et remboursement, consultés le 12 décembre 2026.",
          "[Politique de confidentialité PageGrok](https://www.pagegrok.org/privacy) — flux de données, datée du 8 décembre 2026, consultée le 12 décembre 2026.",
          "[Guide IA locale de PageGrok](https://www.pagegrok.org/local-ai-browser) — configuration, daté du 8 décembre 2026, consulté le 12 décembre 2026.",
          "[Fiche Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — version, date et autorisations, consultée le 12 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Page Assist](/fr/local-llms/page-assist-review) — panneau latéral open source pour modèles locaux.",
          "[Avis sur Nanobrowser](/fr/power-local-llm/nanobrowser-review) — agent de navigation IA open source.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-ja.webp",
    title: "PageGrok レビュー：ローカルモデルも使えるAI要約サイドバー",
    seoTitle: "PageGrokレビュー：Ollama対応のAI要約拡張機能",
    intro: "PageGrokは、開いているページをサイドパネルで要約し、追加の質問にも答えるブラウザ拡張機能です。初期設定では独自のクラウドAIを使い、Ollama、LM Studio、oMLXによるローカルモデルに切り替えられます。本レビューは2026年12月12日に確認した公式サイト、プライバシーポリシー、Edge Add-onsの掲載情報に基づきます。PromptQuorumは動作検証をしていません。",
    metaDescription: "PageGrokはWebページをサイドパネルで要約する拡張機能です。初期設定はクラウドAIで、OllamaやLM Studioのローカル利用も可能。料金とプライバシーを解説（未検証）。",
    twitterDescription: "PageGrokレビュー：初期設定はクラウド、ローカルモデルも選べる要約サイドバー。送信される情報と料金を解説します。",
    audience: "長いWebページを要約したい方、OllamaやLM Studioの利用者",
    readTime: "4分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok レビュー",
      "PageGrok Ollama",
      "PageGrok プライバシー",
      "PageGrok 料金",
      "ローカルAI 要約 拡張機能"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok（バージョン1.1.4、2026年12月9日更新）はサイドパネル型の要約ツールで、自分のモデルに切り替えない限りクラウドで動作します。**開発者によると、Ollama、LM Studio、oMLXを使えばページの本文は端末内にとどまります。",
    quickAnswerTop: {
      ja: {
        question: "PageGrokはローカルAIですか？",
        answer: "初期設定では違います。標準の「Built-in AI」は、ページ本文をPageGrokのサーバー経由でOpenRouterに送ります。ローカル利用は自分で設定します。",
        bullets: [
          "非公開にしたいページを開く前に、自分のモデルへ切り替えてください。",
          "無効にしない限り、パネルを開くとすぐに要約が始まります。",
          "開発者によると、自分のモデルなら無料で無制限です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "重要ポイント",
        anchor: "tldr"
      },
      {
        label: "概要",
        anchor: "overview"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "ローカルとクラウド：ページの送信先",
        anchor: "local-vs-cloud"
      },
      {
        label: "料金とライセンス",
        anchor: "pricing"
      },
      {
        label: "制限と未確認の点",
        anchor: "who-should-not-use"
      },
      {
        label: "代替ツール",
        anchor: "alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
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
            text: "PageGrokは、クラウドモデルまたは自分のPC上のモデルで現在のページを要約する、Chromium系ブラウザ向けの拡張機能です。"
          },
          {
            type: "plain-terms",
            text: "サイドパネルを開くと要約が表示されます。設定を変えなければ、本文は外部サーバーで処理されます。"
          }
        ],
        items: [
          "ローカル対応：Ollama、LM Studio、Apple SiliconではoMLX。",
          "初期設定：OpenRouter経由のクラウド。",
          "無料枠：試用30クレジット、自分のモデルなら無制限。",
          "利用統計：匿名の統計送信は初期状態で有効。",
          "ソースコード：リポジトリもライセンスも見つかりません。"
        ],
        callouts: [
          {
            type: "note",
            text: "本レビューは2026年12月12日に確認した開発者のページとストア掲載情報に基づきます。PromptQuorumはPageGrokをインストールも実行もしておらず、要約の品質と速度は評価していません。"
          }
        ]
      },
      overview: {
        id: "overview",
        title: "概要",
        content: [
          "**PageGrokはサイドパネルを開くと現在のタブを読み取り、要約と追加質問の候補を表示します。**開発者は、ページの一部を選んで質問するクリップモード、リーディングビュー、ブラウザ内の履歴も挙げています。",
          "公式サイトは英語、中国語、日本語、ロシア語に対応し、フッターには開発者として「kuhung」と記載されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Chrome ウェブストアまたはEdge Add-onsから追加します。クラウドモードならターミナル操作は不要です。**ローカルモデルには、Ollama、LM Studio、oMLXを別途インストールする必要があります。"
        ],
        columns: [
          "入手先",
          "リンク"
        ],
        rows: [
          {
            "入手先": "Chrome Web Store",
            "リンク": "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            "入手先": "Microsoft Edge",
            "リンク": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            "入手先": "公式サイト",
            "リンク": "[pagegrok.org](https://www.pagegrok.org/ja)"
          },
          {
            "入手先": "プライバシーポリシー",
            "リンク": "[pagegrok.org/privacy](https://www.pagegrok.org/ja/privacy)"
          }
        ],
        note: "確認したバージョン：1.1.4（Edge Add-onsによると2026年12月9日に最終更新）。Chrome ウェブストアの掲載は確認していないため、そちらのバージョンは未確認です。開発者によると、BraveやArcなどSide Panel APIに対応するChromium系ブラウザでも使えます。"
      },
      privacy: {
        id: "local-vs-cloud",
        title: "ローカルとクラウド：ページの送信先",
        content: [
          "**どのモードを使うかで本文の送信先が決まります。**初期設定のBuilt-in AIでは、本文と質問がapi.pagegrok.orgに送られ、OpenRouterとモデル提供元に転送されます。ポリシーによると、PageGrokはゼロデータ保持を要求し、モデル名、トークン数、時間、費用、状態は記録しますが、本文、質問、回答は保存しません。",
          "ローカルモードでは、本文は127.0.0.1またはlocalhostのモデルサービスにのみ送られるとされています。3つ目のモードでは、自分のキーで設定したOpenAI互換の提供元に送ります。",
          "匿名の利用統計はすべてのモードで初期状態から有効で、Google Analytics 4に転送されます。ポリシーによるとページ内容やURLは含まれず、設定で無効にできます。",
          "Edgeの掲載情報では、拡張機能はすべてのhttp・httpsサイトにアクセスできます。scriptingとコンテキストメニューの権限もありますが、プライバシーページには記載がありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明であり、監査結果ではありません。PromptQuorumは通信内容を調べていません。機密ページには、先にローカルモデルを設定し、選択されていることを確認してください。一般的な情報であり、法務やセキュリティの助言ではありません。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "料金とライセンス",
        content: [
          "**自分のモデルを使う場合、PageGrokへの支払いはありません。内蔵クラウドAIはクレジット制で、要約や質問1回につき1クレジットです。**価格は米ドルです。"
        ],
        columns: [
          "プラン",
          "価格",
          "内容"
        ],
        rows: [
          {
            "プラン": "試用",
            "価格": "無料",
            "内容": "インストール時に10、メール確認後にさらに20クレジット"
          },
          {
            "プラン": "月額",
            "価格": "$5",
            "内容": "月500クレジット"
          },
          {
            "プラン": "年額",
            "価格": "年$10",
            "内容": "1,500クレジット"
          },
          {
            "プラン": "自分のモデル",
            "価格": "無料",
            "内容": "無制限。Ollama、LM Studio、oMLX、自分のAPIキー"
          }
        ],
        note: "2026年12月12日に確認した料金ページによります。Edgeの掲載には別の内容（30日間500回答で5米ドル、最初の3回は無料）が残っているため、購入時に価格を確認してください。"
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "制限と未確認の点",
        content: [
          "**初期設定がクラウドのため、うっかりでも何も外に出したくない場合には向きません。**"
        ],
        items: [
          "自動要約は、無効にしない限りパネルを開いた時点でページを送信します。",
          "ローカルモードでも、無効にするまで利用統計は送信されます。",
          "未確認：運営主体と国。ポリシーに記載がありません。",
          "未確認：オープンソースのライセンスやコードの公開。見つかりませんでした。",
          "未確認：ローカル、クラウドそれぞれの要約品質と速度。"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "代替ツール",
        content: [
          "**Page AssistとNanobrowserは、ローカルモデルにも対応するオープンソースの拡張機能です。**PromptQuorumは実機で比較していません。"
        ],
        columns: [
          "ツール",
          "出典による特徴"
        ],
        rows: [
          {
            "ツール": "PageGrok",
            "出典による特徴": "ページ要約。初期はクラウド、ローカルも可。ソースコードは未発見"
          },
          {
            "ツール": "[Page Assist](/ja/local-llms/page-assist-review)",
            "出典による特徴": "MIT。Ollamaなどに接続するサイドバー"
          },
          {
            "ツール": "[Nanobrowser](/ja/power-local-llm/nanobrowser-review)",
            "出典による特徴": "Apache-2.0。クリックや入力を代行するエージェント。クラウドまたはローカル"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "アカウントなしで使えますか？",
            a: "最初の試用クレジットと自分のモデルは不要です。追加の試用分と有料プランにはメールアドレスが必要で、パスワードはないとされています。"
          },
          {
            q: "複数のPCで使えますか？",
            a: "料金ページによると、1つのパスを最大3台で使え、残高は共有されます。"
          },
          {
            q: "返金はありますか？",
            a: "購入から7日以内で使用が20クレジット以下なら全額返金すると開発者は述べています。"
          },
          {
            q: "会話は保存されますか？",
            a: "ポリシーによると、ページのアドレスごとにブラウザ内に保存されます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "**ワンクリックで要約したく、非公開の閲覧にはOllamaやLM Studioを設定する手間をかけられるなら、試す価値があります。**",
          "初期状態はクラウドサービスです。モードを切り替えるまではローカルと考えないでください。コード公開を重視する場合は、まずPage Assistを検討してください。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[PageGrok公式サイト](https://www.pagegrok.org/ja) — 機能と対応ブラウザ、2026年12月12日確認。",
          "[PageGrok料金ページ](https://www.pagegrok.org/ja/pricing) — プランと返金、2026年12月12日確認。",
          "[PageGrokプライバシーポリシー](https://www.pagegrok.org/ja/privacy) — データの流れ、2026年12月8日付、2026年12月12日確認。",
          "[PageGrokローカルAIガイド](https://www.pagegrok.org/ja/local-ai-browser) — 設定方法、2026年12月8日付、2026年12月12日確認。",
          "[Edge Add-ons掲載ページ](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — バージョン、更新日、権限、2026年12月12日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Page Assist レビュー](/ja/local-llms/page-assist-review) — ローカルモデル向けのオープンソースサイドバー。",
          "[Nanobrowser レビュー](/ja/power-local-llm/nanobrowser-review) — オープンソースのAIブラウザエージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-pt.webp",
    title: "Análise do PageGrok: resumidor com IA na barra lateral e opção de modelo local",
    seoTitle: "PageGrok: resumo com IA e opção local com Ollama",
    intro: "O PageGrok é uma extensão que resume em uma barra lateral a página aberta e responde a perguntas. Por padrão ele usa a própria IA na nuvem e pode ser trocado por um modelo no seu computador com Ollama, LM Studio ou oMLX. Esta análise se baseia no site, na política de privacidade e na página do Edge Add-ons, lidos em 12 de dezembro de 2026; o PromptQuorum não testou a extensão.",
    metaDescription: "O PageGrok resume páginas na barra lateral. Usa IA na nuvem por padrão e aceita Ollama ou LM Studio localmente. Privacidade e preço; não testado.",
    twitterDescription: "PageGrok: resumos na barra lateral, na nuvem por padrão e com modelo local opcional. O que sai do navegador e quanto custa.",
    audience: "Quem resume páginas longas e usuários de Ollama ou LM Studio",
    readTime: "4 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok análise",
      "PageGrok Ollama",
      "PageGrok privacidade",
      "PageGrok preço",
      "extensão de resumo com IA local"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**O PageGrok (versão 1.1.4, atualizada em 9 de dezembro de 2026) resume páginas na barra lateral e funciona na nuvem até você trocar para o seu próprio modelo.** Com Ollama, LM Studio ou oMLX, segundo o desenvolvedor, o texto da página fica no seu computador.",
    quickAnswerTop: {
      pt: {
        question: "O PageGrok é IA local?",
        answer: "Não por padrão. O modo inicial, Built-in AI, envia o texto da página ao OpenRouter pelo servidor do PageGrok. O uso local precisa ser escolhido.",
        bullets: [
          "Troque para o seu modelo antes de abrir páginas que devem ficar privadas.",
          "Abrir o painel gera um resumo na hora, a menos que você desative isso.",
          "Com seu próprio modelo, o uso é gratuito e ilimitado, segundo o desenvolvedor."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Pontos principais",
        anchor: "tldr"
      },
      {
        label: "Visão geral",
        anchor: "overview"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Local ou nuvem: para onde vai sua página",
        anchor: "local-vs-cloud"
      },
      {
        label: "Preço e licença",
        anchor: "pricing"
      },
      {
        label: "Limites e o que não pudemos verificar",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativas",
        anchor: "alternatives"
      },
      {
        label: "FAQ",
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
            text: "O PageGrok é uma extensão para navegadores Chromium que resume a página atual com um modelo na nuvem ou um modelo rodando na sua máquina."
          },
          {
            type: "plain-terms",
            text: "Você abre a barra lateral e recebe um resumo. Sem mudar a configuração, o texto é processado em servidores remotos."
          }
        ],
        items: [
          "Opção local: Ollama, LM Studio ou oMLX em Apple Silicon.",
          "Padrão: nuvem, via OpenRouter.",
          "Começo grátis: 30 créditos de teste, ou ilimitado com seu modelo.",
          "Telemetria: estatísticas anônimas vêm ativadas.",
          "Código-fonte: não encontramos repositório nem licença."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia nas páginas do desenvolvedor e na loja, lidas em 12 de dezembro de 2026. O PromptQuorum não instalou nem executou o PageGrok, por isso não avalia qualidade nem velocidade."
          }
        ]
      },
      overview: {
        id: "overview",
        title: "Visão geral",
        content: [
          "**O PageGrok lê a aba aberta quando você abre a barra lateral, escreve um resumo e sugere perguntas.** O desenvolvedor cita ainda um modo de recorte para perguntar sobre uma área da página, um modo leitura e um histórico guardado no navegador.",
          "O site está em inglês, chinês, japonês e russo. O rodapé indica \"kuhung\" como autor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Adicione o PageGrok pela Chrome Web Store ou pelo Edge Add-ons; o modo na nuvem não exige terminal.** Um modelo local requer instalar Ollama, LM Studio ou oMLX separadamente."
        ],
        columns: [
          "Caminho",
          "Link"
        ],
        rows: [
          {
            Caminho: "Chrome Web Store",
            Link: "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            Caminho: "Microsoft Edge",
            Link: "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            Caminho: "Site",
            Link: "[pagegrok.org](https://www.pagegrok.org)"
          },
          {
            Caminho: "Política de privacidade",
            Link: "[pagegrok.org/privacy](https://www.pagegrok.org/privacy)"
          }
        ],
        note: "Versão analisada: 1.1.4, atualizada em 9 de dezembro de 2026 segundo o Edge Add-ons. Não lemos a página da Chrome Web Store, então a versão lá não está confirmada. O desenvolvedor diz que outros navegadores Chromium com Side Panel API, como Brave e Arc, também funcionam."
      },
      privacy: {
        id: "local-vs-cloud",
        title: "Local ou nuvem: para onde vai sua página",
        content: [
          "**O modo escolhido define para onde vai o texto.** No Built-in AI, o padrão, o texto e a pergunta vão para api.pagegrok.org e depois para o OpenRouter e um provedor de modelo. A política diz que o PageGrok solicita retenção zero e grava modelo, tokens, duração, custo e status, mas não o conteúdo, as perguntas ou as respostas.",
          "No modo local, a política diz que o texto vai somente para o serviço de modelos em 127.0.0.1 ou localhost. Um terceiro modo o envia ao provedor compatível com OpenAI que você configurar com sua chave.",
          "Estatísticas anônimas vêm ativadas em todos os modos e são enviadas ao Google Analytics 4. A política diz que não incluem conteúdo nem URLs, e é possível desativá-las nas configurações.",
          "A página do Edge mostra que a extensão pode acessar todos os sites http e https. Ela também lista permissões de scripting e menus de contexto, que a página de privacidade não menciona."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede. Para páginas confidenciais, configure antes um modelo local e confira se ele está selecionado. Informação geral, não é aconselhamento jurídico ou de segurança."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preço e licença",
        content: [
          "**Com seu próprio modelo o PageGrok não cobra nada; a IA na nuvem integrada usa créditos, um por resumo ou pergunta.** Os preços são em dólares americanos."
        ],
        columns: [
          "Plano",
          "Preço",
          "Inclui"
        ],
        rows: [
          {
            Plano: "Teste",
            "Preço": "Grátis",
            Inclui: "10 créditos na instalação e mais 20 após verificar o e-mail"
          },
          {
            Plano: "Mensal",
            "Preço": "US$ 5",
            Inclui: "500 créditos por mês"
          },
          {
            Plano: "Anual",
            "Preço": "US$ 10 por ano",
            Inclui: "1.500 créditos"
          },
          {
            Plano: "Modelo próprio",
            "Preço": "Grátis",
            Inclui: "Ilimitado; Ollama, LM Studio, oMLX ou sua chave de API"
          }
        ],
        note: "Conforme a página de preços, lida em 12 de dezembro de 2026. A página do Edge ainda descreve outra oferta (US$ 5 por 500 respostas em 30 dias, três primeiras grátis); confira o preço no pagamento."
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites e o que não pudemos verificar",
        content: [
          "**O PageGrok não serve bem se nada pode sair do computador por descuido: a nuvem vem como padrão.**"
        ],
        items: [
          "O resumo automático envia a página ao abrir o painel, a menos que você desative.",
          "O modo local continua enviando estatísticas até você desativá-las.",
          "Não verificado: a entidade legal e o país, ausentes da política.",
          "Não verificado: licença aberta ou repositório de código; não encontramos.",
          "Não verificado: qualidade e velocidade dos resumos, no modo local ou na nuvem."
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "Alternativas",
        content: [
          "**Page Assist e Nanobrowser são extensões de código aberto que também funcionam com modelos locais.** O PromptQuorum não as comparou na prática."
        ],
        columns: [
          "Ferramenta",
          "Segundo as fontes"
        ],
        rows: [
          {
            Ferramenta: "PageGrok",
            "Segundo as fontes": "Resumo de páginas; nuvem por padrão, local opcional; código-fonte não encontrado"
          },
          {
            Ferramenta: "[Page Assist](/pt/local-llms/page-assist-review)",
            "Segundo as fontes": "MIT; barra lateral para Ollama e outros endpoints"
          },
          {
            Ferramenta: "[Nanobrowser](/pt/power-local-llm/nanobrowser-review)",
            "Segundo as fontes": "Apache-2.0; agente que clica e digita por você; nuvem ou local"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "O PageGrok funciona sem conta?",
            a: "Sim, para os primeiros créditos de teste e com seu modelo. Créditos extras e planos pagos pedem e-mail, sem senha segundo o desenvolvedor."
          },
          {
            q: "Posso usar em vários computadores?",
            a: "A página de preços diz que um passe vale em até 3 computadores, com saldo compartilhado."
          },
          {
            q: "Há reembolso?",
            a: "O desenvolvedor informa reembolso total em até 7 dias se você usou 20 créditos ou menos."
          },
          {
            q: "As conversas são salvas?",
            a: "Segundo a política, ficam salvas no navegador, associadas ao endereço da página."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "**Vale conhecer o PageGrok se você quer resumos em um clique e topa configurar Ollama ou LM Studio para leituras privadas.**",
          "De fábrica ele é um serviço em nuvem: não o trate como local antes de mudar o modo. Se código publicado for importante, veja primeiro o Page Assist."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do PageGrok](https://www.pagegrok.org) — recursos e navegadores, consultado em 12 de dezembro de 2026.",
          "[Preços do PageGrok](https://www.pagegrok.org/pricing) — planos e reembolso, consultados em 12 de dezembro de 2026.",
          "[Política de privacidade do PageGrok](https://www.pagegrok.org/privacy) — fluxos de dados, datada de 8 de dezembro de 2026, consultada em 12 de dezembro de 2026.",
          "[Guia de IA local do PageGrok](https://www.pagegrok.org/local-ai-browser) — configuração, datado de 8 de dezembro de 2026, consultado em 12 de dezembro de 2026.",
          "[Página no Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — versão, data e permissões, consultada em 12 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Page Assist](/pt/local-llms/page-assist-review) — barra lateral de código aberto para modelos locais.",
          "[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — agente de navegador com IA de código aberto.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-ar.webp",
    title: "مراجعة PageGrok: تلخيص بالذكاء الاصطناعي في شريط جانبي مع خيار النموذج المحلي",
    seoTitle: "مراجعة PageGrok: تلخيص الصفحات مع خيار Ollama المحلي",
    intro: "PageGrok إضافة للمتصفح تلخّص الصفحة المفتوحة في شريط جانبي وتجيب عن أسئلة المتابعة. تستخدم افتراضياً خدمتها السحابية، ويمكنك التحويل إلى نموذج على جهازك عبر Ollama أو LM Studio أو oMLX. تستند هذه المراجعة إلى الموقع وسياسة الخصوصية وصفحة Edge Add-ons التي قُرئت في 12 ديسمبر 2026، ولم يختبر PromptQuorum الإضافة.",
    metaDescription: "PageGrok يلخّص صفحات الويب في شريط جانبي. السحابة هي الإعداد الافتراضي مع إمكانية استخدام Ollama أو LM Studio محلياً. الخصوصية والسعر، دون اختبار.",
    twitterDescription: "مراجعة PageGrok: تلخيص في شريط جانبي، سحابي افتراضياً مع خيار نموذج محلي. ما الذي يغادر متصفحك وكم يكلّف.",
    audience: "من يلخّصون صفحات طويلة ومستخدمو Ollama أو LM Studio",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "مراجعة PageGrok",
      "PageGrok Ollama",
      "خصوصية PageGrok",
      "سعر PageGrok",
      "إضافة تلخيص بذكاء اصطناعي محلي"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok (الإصدار 1.1.4، حُدّث في 9 ديسمبر 2026) أداة تلخيص في شريط جانبي تعمل في السحابة ما لم تحوّلها إلى نموذجك الخاص.** ويقول المطوّر إن نص الصفحة يبقى على جهازك عند استخدام Ollama أو LM Studio أو oMLX.",
    quickAnswerTop: {
      ar: {
        question: "هل PageGrok ذكاء اصطناعي محلي؟",
        answer: "ليس افتراضياً. وضع Built-in AI هو الإعداد الأولي ويرسل نص الصفحة إلى OpenRouter عبر خادم PageGrok. أما الاستخدام المحلي فعليك اختياره.",
        bullets: [
          "حوّل إلى نموذجك قبل فتح صفحة تريد إبقاءها خاصة.",
          "يبدأ التلخيص فور فتح اللوحة ما لم توقف ذلك.",
          "بحسب المطوّر، استخدام نموذجك مجاني وغير محدود."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "النقاط الرئيسية",
        anchor: "tldr"
      },
      {
        label: "نظرة عامة",
        anchor: "overview"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "محلي أم سحابي: أين تذهب صفحتك",
        anchor: "local-vs-cloud"
      },
      {
        label: "السعر والترخيص",
        anchor: "pricing"
      },
      {
        label: "القيود وما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use"
      },
      {
        label: "البدائل",
        anchor: "alternatives"
      },
      {
        label: "FAQ",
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PageGrok إضافة لمتصفحات Chromium تلخّص الصفحة الحالية بنموذج سحابي أو بنموذج يعمل على جهازك."
          },
          {
            type: "plain-terms",
            text: "تفتح الشريط الجانبي فتحصل على ملخص. وما لم تغيّر الإعداد، يُعالَج النص على خوادم بعيدة."
          }
        ],
        items: [
          "الخيار المحلي: Ollama أو LM Studio أو oMLX على Apple Silicon.",
          "الافتراضي: سحابي عبر OpenRouter.",
          "بداية مجانية: 30 رصيداً تجريبياً، أو بلا حدود مع نموذجك.",
          "القياس عن بُعد: إحصاءات مجهولة مفعّلة افتراضياً.",
          "الشيفرة المصدرية: لم نجد مستودعاً ولا ترخيصاً."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المراجعة إلى صفحات المطوّر وصفحة المتجر التي قُرئت في 12 ديسمبر 2026. لم يثبّت PromptQuorum أداة PageGrok ولم يشغّلها، لذا لا تقييم للجودة أو السرعة."
          }
        ]
      },
      overview: {
        id: "overview",
        title: "نظرة عامة",
        content: [
          "**يقرأ PageGrok علامة التبويب المفتوحة عند فتح الشريط الجانبي ويكتب ملخصاً ويقترح أسئلة.** ويذكر المطوّر أيضاً وضع القص للسؤال عن جزء من الصفحة، وعرض القراءة، وسجلاً محفوظاً في المتصفح.",
          "الموقع متاح بالإنجليزية والصينية واليابانية والروسية، ويرد في أسفله اسم «kuhung» بوصفه المطوّر."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**أضف PageGrok من Chrome Web Store أو Edge Add-ons؛ ولا يحتاج الوضع السحابي إلى سطر أوامر.** أما النموذج المحلي فيتطلب تثبيت Ollama أو LM Studio أو oMLX بشكل منفصل."
        ],
        columns: [
          "الطريقة",
          "الرابط"
        ],
        rows: [
          {
            "الطريقة": "Chrome Web Store",
            "الرابط": "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            "الطريقة": "Microsoft Edge",
            "الرابط": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            "الطريقة": "الموقع",
            "الرابط": "[pagegrok.org](https://www.pagegrok.org)"
          },
          {
            "الطريقة": "سياسة الخصوصية",
            "الرابط": "[pagegrok.org/privacy](https://www.pagegrok.org/privacy)"
          }
        ],
        note: "الإصدار الذي راجعناه: 1.1.4، آخر تحديث في 9 ديسمبر 2026 بحسب Edge Add-ons. لم نقرأ صفحة Chrome Web Store، لذا فإصدارها غير مؤكد. ويقول المطوّر إن متصفحات Chromium أخرى تدعم Side Panel API مثل Brave وArc تعمل أيضاً."
      },
      privacy: {
        id: "local-vs-cloud",
        title: "محلي أم سحابي: أين تذهب صفحتك",
        content: [
          "**الوضع الذي تستخدمه يحدد وجهة النص.** في وضع Built-in AI الافتراضي يُرسل النص وسؤالك إلى api.pagegrok.org ثم إلى OpenRouter ومزوّد النموذج. وتقول السياسة إن PageGrok يطلب عدم الاحتفاظ بالبيانات، ويخزّن اسم النموذج وعدد الرموز والمدة والتكلفة والحالة، لا المحتوى ولا الأسئلة ولا الإجابات.",
          "في الوضع المحلي، تقول السياسة إن النص يذهب فقط إلى خدمة النموذج على 127.0.0.1 أو localhost. ووضع ثالث يرسله إلى المزوّد المتوافق مع OpenAI الذي تضبطه بمفتاحك.",
          "الإحصاءات المجهولة مفعّلة افتراضياً في كل الأوضاع وتُحوَّل إلى Google Analytics 4. وتقول السياسة إنها لا تشمل محتوى الصفحات ولا عناوينها، ويمكن إيقافها من الإعدادات.",
          "تُظهر صفحة Edge أن الإضافة تستطيع الوصول إلى جميع مواقع http وhttps. وتتضمن أيضاً صلاحيتي scripting وقوائم السياق، وهما غير مذكورتين في صفحة الخصوصية."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة. للصفحات السرية، اضبط نموذجاً محلياً أولاً وتأكد من اختياره. هذه معلومات عامة وليست نصيحة أمنية أو قانونية."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "السعر والترخيص",
        content: [
          "**لا يتقاضى PageGrok شيئاً عند استخدام نموذجك؛ أما الخدمة السحابية المدمجة فتعمل بالأرصدة، رصيد لكل ملخص أو سؤال.** الأسعار بالدولار الأمريكي."
        ],
        columns: [
          "الخطة",
          "السعر",
          "المحتوى"
        ],
        rows: [
          {
            "الخطة": "تجريبية",
            "السعر": "مجانية",
            "المحتوى": "10 أرصدة عند التثبيت و20 بعد تأكيد البريد"
          },
          {
            "الخطة": "شهرية",
            "السعر": "5 $",
            "المحتوى": "500 رصيد شهرياً"
          },
          {
            "الخطة": "سنوية",
            "السعر": "10 $ سنوياً",
            "المحتوى": "1,500 رصيد"
          },
          {
            "الخطة": "نموذجك",
            "السعر": "مجانية",
            "المحتوى": "بلا حدود؛ Ollama أو LM Studio أو oMLX أو مفتاح API خاص"
          }
        ],
        note: "بحسب صفحة الأسعار التي قُرئت في 12 ديسمبر 2026. ما تزال صفحة Edge تصف عرضاً مختلفاً (5 دولارات مقابل 500 إجابة خلال 30 يوماً وأول ثلاث مجانية)، لذا تحقق من السعر عند الدفع."
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "القيود وما لم نتمكن من التحقق منه",
        content: [
          "**لا يناسبك PageGrok إن كان ممنوعاً أن يغادر أي شيء جهازك سهواً، فالسحابة هي الإعداد الافتراضي.**"
        ],
        items: [
          "التلخيص التلقائي يرسل الصفحة عند فتح اللوحة ما لم توقفه.",
          "الوضع المحلي يستمر في إرسال الإحصاءات حتى تعطّلها.",
          "غير مؤكد: الجهة القانونية والبلد، فالسياسة لا تذكرهما.",
          "غير مؤكد: ترخيص مفتوح أو مستودع شيفرة، ولم نجد أياً منهما.",
          "غير مؤكد: جودة الملخصات وسرعتها محلياً أو سحابياً."
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "البدائل",
        content: [
          "**Page Assist وNanobrowser إضافتان مفتوحتا المصدر تعملان أيضاً مع النماذج المحلية.** لم يقارن PromptQuorum بينها عملياً."
        ],
        columns: [
          "الأداة",
          "بحسب المصادر"
        ],
        rows: [
          {
            "الأداة": "PageGrok",
            "بحسب المصادر": "تلخيص الصفحات؛ سحابي افتراضياً ومحلي اختيارياً؛ لم نجد شيفرة مصدرية"
          },
          {
            "الأداة": "[Page Assist](/ar/local-llms/page-assist-review)",
            "بحسب المصادر": "MIT؛ شريط جانبي لـ Ollama ونقاط وصول أخرى"
          },
          {
            "الأداة": "[Nanobrowser](/ar/power-local-llm/nanobrowser-review)",
            "بحسب المصادر": "Apache-2.0؛ وكيل ينقر ويكتب نيابة عنك؛ سحابي أو محلي"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "هل يعمل PageGrok دون حساب؟",
            a: "نعم لأرصدة التجربة الأولى ومع نموذجك. الأرصدة الإضافية والخطط المدفوعة تتطلب بريداً إلكترونياً دون كلمة مرور بحسب المطوّر."
          },
          {
            q: "هل يمكن استخدامه على عدة أجهزة؟",
            a: "تقول صفحة الأسعار إن الاشتراك الواحد يعمل على ما يصل إلى 3 أجهزة برصيد مشترك."
          },
          {
            q: "هل يوجد استرداد للمبلغ؟",
            a: "يذكر المطوّر استرداداً كاملاً خلال 7 أيام إذا استخدمت 20 رصيداً أو أقل."
          },
          {
            q: "هل تُحفظ المحادثات؟",
            a: "بحسب سياسة الخصوصية تُحفظ في المتصفح وفق عنوان كل صفحة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "**يستحق PageGrok التجربة إن أردت ملخصات بنقرة واحدة وكنت مستعداً لإعداد Ollama أو LM Studio للقراءة الخاصة.**",
          "هو خدمة سحابية بإعداده الأولي، فلا تعدّه محلياً قبل تغيير الوضع. وإن كانت الشيفرة المنشورة تهمك فانظر في Page Assist أولاً."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع PageGrok](https://www.pagegrok.org) — المزايا والمتصفحات، اطُّلع عليه في 12 ديسمبر 2026.",
          "[أسعار PageGrok](https://www.pagegrok.org/pricing) — الخطط والاسترداد، اطُّلع عليها في 12 ديسمبر 2026.",
          "[سياسة خصوصية PageGrok](https://www.pagegrok.org/privacy) — تدفق البيانات، بتاريخ 8 ديسمبر 2026، اطُّلع عليها في 12 ديسمبر 2026.",
          "[دليل PageGrok للذكاء الاصطناعي المحلي](https://www.pagegrok.org/local-ai-browser) — الإعداد، بتاريخ 8 ديسمبر 2026، اطُّلع عليه في 12 ديسمبر 2026.",
          "[صفحة Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — الإصدار وتاريخ التحديث والصلاحيات، اطُّلع عليها في 12 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Page Assist](/ar/local-llms/page-assist-review) — شريط جانبي مفتوح المصدر للنماذج المحلية.",
          "[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — وكيل تصفح ذكي مفتوح المصدر.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-zh.webp",
    title: "PageGrok 评测：支持本地模型的 AI 网页总结侧边栏",
    seoTitle: "PageGrok 评测：支持 Ollama 本地模型的总结插件",
    intro: "PageGrok 是一款浏览器扩展，在侧边栏总结当前网页并回答追问。默认使用其自带的云端 AI，也可切换到通过 Ollama、LM Studio 或 oMLX 在你电脑上运行的模型。本评测依据 2026 年 12 月 12 日查阅的官网、隐私政策和 Edge 加载项页面；PromptQuorum 未实测该扩展。",
    metaDescription: "PageGrok 在侧边栏总结网页，默认使用云端 AI，也可用 Ollama 或 LM Studio 本地运行。本文介绍其数据去向、价格与局限，未经实测。",
    twitterDescription: "PageGrok 评测：默认走云端、可选本地模型的网页总结侧边栏。哪些数据会离开浏览器，费用多少。",
    audience: "需要总结长网页的读者，以及 Ollama 或 LM Studio 用户",
    readTime: "阅读约4分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok 评测",
      "PageGrok Ollama",
      "PageGrok 隐私",
      "PageGrok 价格",
      "本地 AI 总结插件"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok（版本 1.1.4，2026 年 12 月 9 日更新）是一款侧边栏网页总结工具，在你切换到自己的模型之前，它运行在云端。** 开发者称，使用 Ollama、LM Studio 或 oMLX 时，网页文本留在你的电脑上。",
    quickAnswerTop: {
      zh: {
        question: "PageGrok 是本地 AI 吗？",
        answer: "默认不是。初始模式为 Built-in AI，会经 PageGrok 服务器把网页文本发送给 OpenRouter。本地模式需要自行选择。",
        bullets: [
          "打开需要保密的页面前，请先切换到自己的模型。",
          "除非关闭该选项，打开面板就会立即开始总结。",
          "开发者称使用自己的模型免费且不限次数。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "核心要点",
        anchor: "tldr"
      },
      {
        label: "概览",
        anchor: "overview"
      },
      {
        label: "如何获取",
        anchor: "get-it"
      },
      {
        label: "本地还是云端：网页内容去向",
        anchor: "local-vs-cloud"
      },
      {
        label: "价格与许可证",
        anchor: "pricing"
      },
      {
        label: "局限与未能核实的事项",
        anchor: "who-should-not-use"
      },
      {
        label: "替代工具",
        anchor: "alternatives"
      },
      {
        label: "FAQ",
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PageGrok 是面向 Chromium 浏览器的扩展，可用云端模型或本机运行的模型总结当前网页。"
          },
          {
            type: "plain-terms",
            text: "打开侧边栏即可得到摘要。不改设置的话，网页文本会在远程服务器上处理。"
          }
        ],
        items: [
          "本地选项：Ollama、LM Studio，Apple Silicon 上还支持 oMLX。",
          "默认：经 OpenRouter 的云端模式。",
          "免费起步：30 个试用点数，或用自己的模型不限次数。",
          "遥测：匿名使用统计默认开启。",
          "源代码：未找到代码仓库和许可证。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据 2026 年 12 月 12 日查阅的开发者页面和商店信息。PromptQuorum 未安装也未运行 PageGrok，因此不评价总结质量和速度。"
          }
        ]
      },
      overview: {
        id: "overview",
        title: "概览",
        content: [
          "**打开侧边栏时，PageGrok 读取当前标签页，生成摘要并建议追问。** 开发者还列出了可针对页面局部提问的截取模式、阅读视图，以及保存在浏览器中的历史记录。",
          "官网提供英文、中文、日文和俄文版本，页脚署名的开发者为“kuhung”。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取",
        content: [
          "**可从 Chrome 应用商店或 Edge 加载项安装；云端模式无需使用终端。** 本地模型需要另行安装 Ollama、LM Studio 或 oMLX。"
        ],
        columns: [
          "渠道",
          "链接"
        ],
        rows: [
          {
            "渠道": "Chrome Web Store",
            "链接": "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            "渠道": "Microsoft Edge",
            "链接": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            "渠道": "官网",
            "链接": "[pagegrok.org](https://www.pagegrok.org/zh)"
          },
          {
            "渠道": "隐私政策",
            "链接": "[pagegrok.org/privacy](https://www.pagegrok.org/zh/privacy)"
          }
        ],
        note: "评测版本：1.1.4，据 Edge 加载项页面，最后更新于 2026 年 12 月 9 日。我们未查阅 Chrome 应用商店页面，因此该处版本未经确认。开发者称 Brave、Arc 等支持 Side Panel API 的 Chromium 浏览器也可使用。"
      },
      privacy: {
        id: "local-vs-cloud",
        title: "本地还是云端：网页内容去向",
        content: [
          "**使用哪种模式决定网页文本发往何处。** 在默认的 Built-in AI 模式下，网页文本和问题发送到 api.pagegrok.org，再转给 OpenRouter 和模型提供商。隐私政策称 PageGrok 会要求零数据保留，只记录模型、token 数、耗时、费用和状态，不保存页面内容、问题或回答。",
          "在本地模式下，政策称网页文本只发送到 127.0.0.1 或 localhost 上的模型服务。第三种模式则发送给你用自己密钥配置的 OpenAI 兼容服务商。",
          "匿名使用统计在所有模式下默认开启，并转发到 Google Analytics 4。政策称其中不含页面内容和网址，可在设置中关闭。",
          "Edge 页面显示该扩展可访问所有 http 和 https 网站，还申请了 scripting 和右键菜单权限，而隐私政策页面未提及这两项。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上均为开发者的说法，并非审计结果。PromptQuorum 未检查网络流量。处理机密页面前，请先配置本地模型并确认已选中。本文仅为一般信息，不构成安全或法律建议。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "价格与许可证",
        content: [
          "**使用自己的模型时 PageGrok 不收费；内置云端 AI 按点数计费，每次总结或追问消耗 1 点。** 价格单位为美元。"
        ],
        columns: [
          "方案",
          "价格",
          "内容"
        ],
        rows: [
          {
            "方案": "试用",
            "价格": "免费",
            "内容": "安装送 10 点，验证邮箱再送 20 点"
          },
          {
            "方案": "月付",
            "价格": "$5",
            "内容": "每月 500 点"
          },
          {
            "方案": "年付",
            "价格": "每年 $10",
            "内容": "1,500 点"
          },
          {
            "方案": "自有模型",
            "价格": "免费",
            "内容": "不限次数；Ollama、LM Studio、oMLX 或自己的 API 密钥"
          }
        ],
        note: "依据 2026 年 12 月 12 日查阅的价格页面。Edge 页面仍写着另一套方案（30 天 500 次回答 5 美元，前三次免费），付款时请核对价格。"
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "局限与未能核实的事项",
        content: [
          "**默认走云端，因此如果绝不能有内容无意中离开电脑，PageGrok 并不合适。**"
        ],
        items: [
          "除非关闭自动总结，打开面板即会发送网页内容。",
          "本地模式下，关闭之前仍会发送使用统计。",
          "未核实：运营主体和所在国家，隐私政策均未说明。",
          "未核实：开源许可证或代码仓库，我们未找到。",
          "未核实：本地与云端模式的总结质量和速度。"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "替代工具",
        content: [
          "**Page Assist 和 Nanobrowser 是同样支持本地模型的开源扩展。** PromptQuorum 未做实际对比。"
        ],
        columns: [
          "工具",
          "来源所述"
        ],
        rows: [
          {
            "工具": "PageGrok",
            "来源所述": "网页总结；默认云端，可选本地；未找到源代码"
          },
          {
            "工具": "[Page Assist](/zh/local-llms/page-assist-review)",
            "来源所述": "MIT；连接 Ollama 等接口的侧边栏"
          },
          {
            "工具": "[Nanobrowser](/zh/power-local-llm/nanobrowser-review)",
            "来源所述": "Apache-2.0；代你点击和输入的智能体；云端或本地"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "没有账号能用 PageGrok 吗？",
            a: "首批试用点数和自有模型无需账号。额外试用点数和付费方案需要邮箱，开发者称无需密码。"
          },
          {
            q: "能在多台电脑上用吗？",
            a: "价格页面称一份通行证最多可用于 3 台电脑，余额共享。"
          },
          {
            q: "可以退款吗？",
            a: "开发者称购买后 7 天内且使用不超过 20 点可全额退款。"
          },
          {
            q: "对话会保存吗？",
            a: "据隐私政策，对话按页面网址保存在浏览器中。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "**如果你想一键总结网页，并愿意为私密阅读配置 Ollama 或 LM Studio，PageGrok 值得一试。**",
          "开箱状态下它是云服务，切换模式之前不要把它当作本地工具。如果看重公开源代码，请先看 Page Assist。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[PageGrok 官网](https://www.pagegrok.org/zh) — 功能与浏览器支持，2026 年 12 月 12 日查阅。",
          "[PageGrok 价格页面](https://www.pagegrok.org/zh/pricing) — 方案与退款，2026 年 12 月 12 日查阅。",
          "[PageGrok 隐私政策](https://www.pagegrok.org/zh/privacy) — 数据流向，日期为 2026 年 12 月 8 日，2026 年 12 月 12 日查阅。",
          "[PageGrok 本地 AI 指南](https://www.pagegrok.org/zh/local-ai-browser) — 配置方法，日期为 2026 年 12 月 8 日，2026 年 12 月 12 日查阅。",
          "[Edge 加载项页面](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — 版本、更新日期与权限，2026 年 12 月 12 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Page Assist 评测](/zh/local-llms/page-assist-review) — 面向本地模型的开源侧边栏。",
          "[Nanobrowser 评测](/zh/power-local-llm/nanobrowser-review) — 开源 AI 浏览器智能体。",
          "[本地 LLM 软件目录](/zh/directory) — 完整的本地 AI 工具清单。"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-12",
    dateModified: "2026-12-12",
    next_refresh_due: "2027-06-12",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pagegrok-review-hero-ko.webp",
    title: "PageGrok 리뷰: 로컬 모델도 지원하는 AI 요약 사이드바",
    seoTitle: "PageGrok 리뷰: Ollama 로컬 지원 AI 요약 확장",
    intro: "PageGrok은 열어 둔 페이지를 사이드 패널에서 요약하고 추가 질문에 답하는 브라우저 확장 프로그램입니다. 기본값은 자체 클라우드 AI이며 Ollama, LM Studio, oMLX를 통해 내 컴퓨터의 모델로 바꿀 수 있습니다. 이 리뷰는 2026년 12월 12일에 확인한 웹사이트, 개인정보처리방침, Edge Add-ons 페이지를 근거로 하며 PromptQuorum은 직접 테스트하지 않았습니다.",
    metaDescription: "PageGrok은 사이드 패널에서 웹페이지를 요약합니다. 기본은 클라우드 AI이며 Ollama·LM Studio 로컬 사용도 가능합니다. 개인정보와 가격 정리(미검증).",
    twitterDescription: "PageGrok 리뷰: 기본은 클라우드, 로컬 모델도 선택 가능한 요약 사이드바. 브라우저 밖으로 나가는 정보와 비용을 정리했습니다.",
    audience: "긴 웹페이지를 요약하려는 분과 Ollama·LM Studio 사용자",
    readTime: "4분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "PageGrok",
    targetKeywords: [
      "PageGrok 리뷰",
      "PageGrok Ollama",
      "PageGrok 개인정보",
      "PageGrok 가격",
      "로컬 AI 요약 확장"
    ],
    current_models_mentioned: [
      "Ollama",
      "LM Studio"
    ],
    leadAnswerBlock: "**PageGrok(버전 1.1.4, 2026년 12월 9일 업데이트)은 사이드 패널 요약 도구이며, 직접 모델을 바꾸기 전에는 클라우드에서 동작합니다.** 개발자에 따르면 Ollama, LM Studio, oMLX를 사용하면 페이지 본문이 컴퓨터에 남습니다.",
    quickAnswerTop: {
      ko: {
        question: "PageGrok은 로컬 AI입니까?",
        answer: "기본 설정에서는 아닙니다. 초기 모드인 Built-in AI는 페이지 본문을 PageGrok 서버를 거쳐 OpenRouter로 보냅니다. 로컬 모드는 직접 선택해야 합니다.",
        bullets: [
          "비공개로 둘 페이지를 열기 전에 자신의 모델로 바꾸십시오.",
          "끄지 않으면 패널을 여는 즉시 요약이 시작됩니다.",
          "개발자에 따르면 자신의 모델은 무료이며 무제한입니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "핵심 내용",
        anchor: "tldr"
      },
      {
        label: "개요",
        anchor: "overview"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "로컬과 클라우드: 페이지가 전송되는 곳",
        anchor: "local-vs-cloud"
      },
      {
        label: "가격과 라이선스",
        anchor: "pricing"
      },
      {
        label: "한계와 확인하지 못한 사항",
        anchor: "who-should-not-use"
      },
      {
        label: "대안",
        anchor: "alternatives"
      },
      {
        label: "FAQ",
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
        label: "함께 읽기",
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
            text: "PageGrok은 클라우드 모델이나 내 컴퓨터의 모델로 현재 페이지를 요약하는 Chromium 브라우저용 확장 프로그램입니다."
          },
          {
            type: "plain-terms",
            text: "사이드 패널을 열면 요약이 나옵니다. 설정을 바꾸지 않으면 본문은 원격 서버에서 처리됩니다."
          }
        ],
        items: [
          "로컬 선택지: Ollama, LM Studio, Apple Silicon에서는 oMLX.",
          "기본값: OpenRouter를 거치는 클라우드.",
          "무료 시작: 체험 크레딧 30개, 또는 자신의 모델로 무제한.",
          "원격 측정: 익명 사용 통계가 기본으로 켜져 있습니다.",
          "소스 코드: 저장소와 라이선스를 찾지 못했습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 2026년 12월 12일에 확인한 개발자 페이지와 스토어 정보를 근거로 합니다. PromptQuorum은 PageGrok을 설치하거나 실행하지 않았으므로 품질과 속도는 평가하지 않습니다."
          }
        ]
      },
      overview: {
        id: "overview",
        title: "개요",
        content: [
          "**PageGrok은 사이드 패널을 열면 현재 탭을 읽어 요약을 작성하고 추가 질문을 제안합니다.** 개발자는 페이지 일부를 골라 묻는 클립 모드, 읽기 보기, 브라우저에 저장되는 기록도 안내합니다.",
          "웹사이트는 영어, 중국어, 일본어, 러시아어를 지원하며 하단에 개발자로 \"kuhung\"이 표시되어 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**Chrome 웹 스토어나 Edge Add-ons에서 추가합니다. 클라우드 모드는 터미널이 필요 없습니다.** 로컬 모델은 Ollama, LM Studio, oMLX를 따로 설치해야 합니다."
        ],
        columns: [
          "경로",
          "링크"
        ],
        rows: [
          {
            "경로": "Chrome Web Store",
            "링크": "[PageGrok](https://chromewebstore.google.com/detail/pagegrok/ajemiedkkbheokigkmejodiadgmgbpll)"
          },
          {
            "경로": "Microsoft Edge",
            "링크": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea)"
          },
          {
            "경로": "웹사이트",
            "링크": "[pagegrok.org](https://www.pagegrok.org)"
          },
          {
            "경로": "개인정보처리방침",
            "링크": "[pagegrok.org/privacy](https://www.pagegrok.org/privacy)"
          }
        ],
        note: "확인한 버전: 1.1.4, Edge Add-ons 기준 최종 업데이트 2026년 12월 9일. Chrome 웹 스토어 페이지는 확인하지 않아 해당 버전은 미확인입니다. 개발자는 Brave, Arc처럼 Side Panel API를 지원하는 다른 Chromium 브라우저에서도 동작한다고 밝힙니다."
      },
      privacy: {
        id: "local-vs-cloud",
        title: "로컬과 클라우드: 페이지가 전송되는 곳",
        content: [
          "**어떤 모드를 쓰는지에 따라 본문이 가는 곳이 달라집니다.** 기본값인 Built-in AI에서는 본문과 질문이 api.pagegrok.org를 거쳐 OpenRouter와 모델 제공사로 전달됩니다. 방침에 따르면 PageGrok은 데이터 미보관을 요청하며 모델, 토큰 수, 소요 시간, 비용, 상태만 저장하고 본문, 질문, 답변은 저장하지 않습니다.",
          "로컬 모드에서는 본문이 127.0.0.1 또는 localhost의 모델 서비스로만 전송된다고 명시합니다. 세 번째 모드는 자신의 키로 설정한 OpenAI 호환 제공사로 보냅니다.",
          "익명 사용 통계는 모든 모드에서 기본으로 켜져 있으며 Google Analytics 4로 전달됩니다. 방침에 따르면 페이지 내용과 URL은 포함되지 않으며 설정에서 끌 수 있습니다.",
          "Edge 페이지를 보면 확장 프로그램은 모든 http·https 사이트에 접근할 수 있습니다. scripting과 컨텍스트 메뉴 권한도 있는데 개인정보 페이지에는 언급이 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다. 기밀 페이지는 먼저 로컬 모델을 설정하고 선택 여부를 확인하십시오. 일반 정보이며 보안·법률 자문이 아닙니다."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "가격과 라이선스",
        content: [
          "**자신의 모델을 쓰면 PageGrok에 지불할 비용이 없습니다. 내장 클라우드 AI는 크레딧제로, 요약이나 질문 1회에 1크레딧입니다.** 가격은 미국 달러 기준입니다."
        ],
        columns: [
          "요금제",
          "가격",
          "내용"
        ],
        rows: [
          {
            "요금제": "체험",
            "가격": "무료",
            "내용": "설치 시 10크레딧, 이메일 인증 후 20크레딧 추가"
          },
          {
            "요금제": "월간",
            "가격": "$5",
            "내용": "월 500크레딧"
          },
          {
            "요금제": "연간",
            "가격": "연 $10",
            "내용": "1,500크레딧"
          },
          {
            "요금제": "자체 모델",
            "가격": "무료",
            "내용": "무제한. Ollama, LM Studio, oMLX 또는 자신의 API 키"
          }
        ],
        note: "2026년 12월 12일에 확인한 가격 페이지 기준입니다. Edge 페이지에는 다른 조건(30일간 500회 답변 5달러, 처음 3회 무료)이 남아 있으므로 결제 시 가격을 확인하십시오."
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "한계와 확인하지 못한 사항",
        content: [
          "**클라우드가 기본값이므로 실수로라도 아무것도 밖으로 나가면 안 되는 경우에는 맞지 않습니다.**"
        ],
        items: [
          "자동 요약은 끄지 않으면 패널을 여는 순간 페이지를 전송합니다.",
          "로컬 모드에서도 끄기 전까지는 사용 통계가 전송됩니다.",
          "미확인: 운영 법인과 국가. 방침에 기재되어 있지 않습니다.",
          "미확인: 오픈소스 라이선스나 코드 저장소. 찾지 못했습니다.",
          "미확인: 로컬·클라우드 요약의 품질과 속도."
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        itemHeadings: true,
        title: "대안",
        content: [
          "**Page Assist와 Nanobrowser는 로컬 모델도 지원하는 오픈소스 확장 프로그램입니다.** PromptQuorum은 직접 비교하지 않았습니다."
        ],
        columns: [
          "도구",
          "출처 기준 특징"
        ],
        rows: [
          {
            "도구": "PageGrok",
            "출처 기준 특징": "페이지 요약. 기본 클라우드, 로컬 선택 가능. 소스 코드 미발견"
          },
          {
            "도구": "[Page Assist](/ko/local-llms/page-assist-review)",
            "출처 기준 특징": "MIT. Ollama 등에 연결하는 사이드바"
          },
          {
            "도구": "[Nanobrowser](/ko/power-local-llm/nanobrowser-review)",
            "출처 기준 특징": "Apache-2.0. 대신 클릭하고 입력하는 에이전트. 클라우드 또는 로컬"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "FAQ",
        faqs: [
          {
            q: "계정 없이 PageGrok을 쓸 수 있습니까?",
            a: "첫 체험 크레딧과 자체 모델은 계정이 필요 없습니다. 추가 체험분과 유료 요금제는 이메일이 필요하며 비밀번호는 없다고 합니다."
          },
          {
            q: "여러 컴퓨터에서 쓸 수 있습니까?",
            a: "가격 페이지에 따르면 이용권 하나를 최대 3대에서 잔액을 공유해 사용합니다."
          },
          {
            q: "환불이 됩니까?",
            a: "개발자는 구매 후 7일 이내, 사용량 20크레딧 이하이면 전액 환불한다고 안내합니다."
          },
          {
            q: "대화가 저장됩니까?",
            a: "방침에 따르면 페이지 주소별로 브라우저에 저장됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "**클릭 한 번으로 요약을 원하고, 비공개 읽기를 위해 Ollama나 LM Studio를 설정할 의향이 있다면 살펴볼 만합니다.**",
          "기본 상태에서는 클라우드 서비스이므로 모드를 바꾸기 전에는 로컬로 여기지 마십시오. 공개된 소스 코드가 중요하다면 Page Assist를 먼저 확인하십시오."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[PageGrok 웹사이트](https://www.pagegrok.org) — 기능과 지원 브라우저, 2026년 12월 12일 확인.",
          "[PageGrok 가격 페이지](https://www.pagegrok.org/pricing) — 요금제와 환불, 2026년 12월 12일 확인.",
          "[PageGrok 개인정보처리방침](https://www.pagegrok.org/privacy) — 데이터 흐름, 2026년 12월 8일자, 2026년 12월 12일 확인.",
          "[PageGrok 로컬 AI 안내](https://www.pagegrok.org/local-ai-browser) — 설정 방법, 2026년 12월 8일자, 2026년 12월 12일 확인.",
          "[Edge Add-ons 페이지](https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea) — 버전, 업데이트 날짜, 권한, 2026년 12월 12일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Page Assist 리뷰](/ko/local-llms/page-assist-review) — 로컬 모델용 오픈소스 사이드바.",
          "[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 오픈소스 AI 브라우저 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
