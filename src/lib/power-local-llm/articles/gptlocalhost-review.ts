// GPTLocalhost Review: local AI add-in for Microsoft Word
// Slug: gptlocalhost-review
// Companion to: thunderai-review, onlyoffice-docs-review, linguister-review
// Sources (all read 2026-12-25, no hands-on testing): gptlocalhost.com home, /about, /faq, /pricing, /changelog, /refund-policy,
// /installing-certificate-on-windows, the maker's OpenRouter guide, the Mac App Store listing and github.com/GPTLocalhost/gptlocalhost-app.
// Privacy policy and terms load by JavaScript and were not readable in a text-only check. Vendor price is billed in USD only (fallback note in de/fr/es/ja/pt/ko). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    originalSource: "https://gptlocalhost.com/",
    nugget: {
      angle: "One Year of Updates",
      fact: "The pricing page says a lifetime license is perpetual, but the support period is limited to one year from purchase, after which no further software updates, bug fixes or technical support are provided.",
      sourceUrl: "https://gptlocalhost.com/pricing/",
      readDate: "2026-12-25",
    },
    title: "GPTLocalhost Review: Lifetime License, One Year of Updates",
    seoTitle: "GPTLocalhost Review: Lifetime License, One Year of Updates",
    intro: "GPTLocalhost is an add-in that connects Microsoft Word to an AI model server you run yourself, such as Ollama or LM Studio. This review is based on the [official website](https://gptlocalhost.com/), the Mac App Store listing and the public release files, checked on 25 December 2026; PromptQuorum has not installed or tested GPTLocalhost.",
    metaDescription: "GPTLocalhost review: a Microsoft Word add-in for local AI. The pricing page limits lifetime license updates to one year. Certificate and setup facts.",
    twitterDescription: "GPTLocalhost review: local AI inside Microsoft Word. What the lifetime license covers, the certificate step and what you still have to install.",
    audience: "Microsoft Word users who want local AI inside their documents and need to know the price terms, the certificate step and what they must install themselves.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "GPTLocalhost review",
    targetKeywords: [
      "gptlocalhost review",
      "gptlocalhost word add-in",
      "local ai in microsoft word",
      "ollama word add-in",
      "lm studio microsoft word",
      "offline copilot alternative for word",
      "gptlocalhost price",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**GPTLocalhost brings local AI into Microsoft Word, but its \"lifetime\" license comes with only one year of updates and support.** **The pricing page says the license itself is perpetual, and that bug fixes and updates stop after that year.**",
    quickAnswerTop: {
      en: {
        question: "What should you know before you pay for GPTLocalhost?",
        answer: "You buy a perpetual right to use the software, not permanent updates. The developer also states that GPTLocalhost provides no model server, so you install one separately.",
        bullets: [
          "Version 1.1.10, dated 13 December 2026 in the changelog.",
          "Downloads: Apple Silicon Mac build and Windows installer.",
          "Free tier without sign-up or credit card.",
          "The installer adds a local certificate so Word can connect over HTTPS.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install",
        anchor: "before-you-install",
      },
      {
        label: "What Is GPTLocalhost?",
        anchor: "what-is",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "Requirements",
        anchor: "requirements",
      },
      {
        label: "Features the Sources Describe",
        anchor: "key-features",
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy",
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use",
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhost is a closed-source Word add-in that sends your text to a model server you choose, on your own computer or in the cloud.",
          },
          {
            type: "plain-terms",
            text: "You run a model on your machine, install the add-in, and draft, rewrite, summarize or translate without leaving Word.",
          },
        ],
        items: [
          "Maintenance: the changelog lists 1.1.10 on 13 December 2026, so no stale-project warning applies.",
          "Price: free basic tier; the developer's own guide quotes a one-time $30 lifetime license.",
          "Engine: none included; it works with OpenAI-compatible servers.",
          "Cloud: optional, with your own API key.",
          "Platforms: Word on Windows and Mac.",
        ],
        callouts: [
          {
            type: "note",
            text: "This review relies on the maker's pages and public listings. PromptQuorum has not installed GPTLocalhost or checked its network traffic.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**What is not said up front:** the lifetime license carries one year of updates and support, according to the [pricing page](https://gptlocalhost.com/pricing/).",
          "**Known issue, now fixed per the changelog:** version 1.0.56 addressed macOS blocking the add-in because of its certificate lifetime.",
          "**Reason for care:** setup asks you to trust a certificate, on Mac with your macOS password.",
          "**Version gap:** the [Mac App Store listing](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) showed 1.0.33 from 24 October 2025, older than the direct download.",
          "**Alternative:** if you want an office editor you host yourself instead of Word, see ONLYOFFICE Docs below.",
        ],
      },
      overview: {
        id: "what-is",
        title: "What Is GPTLocalhost?",
        content: [
          "**GPTLocalhost is a locally installed add-in that puts a chat and editing panel for AI models inside Microsoft Word.** The developer describes drafting, rewriting, expanding and shortening text, summarizing long documents, translating whole documents and writing content across several open documents.",
          "It is an independent product and, per its website, not affiliated with Microsoft. The Mac App Store names PatentLM LLC as the seller.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The developer's [download page](https://gptlocalhost.com/pricing/) offers installers for Mac and Windows; no Linux or mobile version is listed.**",
        ],
        columns: [
          "Option",
          "How to get it",
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "How to get it": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            Option: "Windows",
            "How to get it": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            Option: "Mac App Store",
            "How to get it": "[Older build 1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12), listed as free",
          },
          {
            Option: "Website",
            "How to get it": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            Option: "Release files",
            "How to get it": "[GitHub release repository](https://github.com/GPTLocalhost/gptlocalhost-app), no source code",
          },
        ],
        note: "The maker's [OpenRouter guide](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/) quotes a one-time $30 lifetime license with one year of support. The pricing page also offers a monthly plan, whose amount our check did not find. Prices exclude tax. The refund page gives 30 days.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**You need Microsoft Word, the add-in and a model server with at least one model.**",
        ],
        columns: [
          "Item",
          "What the sources say",
        ],
        rows: [
          {
            Item: "Word on Windows",
            "What the sources say": "Word 2016 or later",
          },
          {
            Item: "Word on Mac",
            "What the sources say": "Microsoft 365, or Word 2019 or later",
          },
          {
            Item: "Model server",
            "What the sources say": "Not included; Ollama, LM Studio, llama.cpp, LocalAI and others",
          },
          {
            Item: "Certificate",
            "What the sources say": "Self-signed local certificate, installed during setup",
          },
          {
            Item: "Hardware",
            "What the sources say": "No figure stated; depends on the model you load",
          },
        ],
        note: "On Windows the [certificate instructions](https://gptlocalhost.com/installing-certificate-on-windows/) say to install a certification authority. The FAQ says the installer also creates a network share so Word can sideload the add-in.",
      },
      features: {
        id: "key-features",
        title: "Features the Sources Describe",
        content: [
          "**These points come from the website and changelog; none has been tested.**",
        ],
        items: [
          "**One model list.** Local and cloud models appear in the same dropdown.",
          "**Custom server.** Since 1.1.1 you can point Word at an OpenAI-compatible server on your local network, such as a shared workstation.",
          "**Replace in place.** Since 1.0.58 results can replace the selected text, including inside tables.",
          "**Free-tier limit.** The pricing page shows a maximum length of 20,000 characters as a launch promotion; advanced features are paid.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**With a local model, the developer says your document content is processed on your own computer.** If you choose a cloud provider, the text you send goes to that provider under its terms.",
          "Version 1.1.6 added an optional Redaction Shield that hides names and words you choose before text goes to a cloud model. The Mac App Store label reads \"Data Not Collected\", as declared by the developer and not verified by Apple.",
        ],
        callouts: [
          {
            type: "note",
            text: "The privacy policy and terms pages load through a third-party script that needs JavaScript, so our text-only check could not read them. Read them in your browser before relying on the privacy claims.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Word users who already run a local server** and want AI help without copying text into another app.",
          "**People who handle documents they should not upload** and can verify their own network setup.",
          "**Buyers who prefer a one-time payment** and accept that updates are time-limited.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**Offline use.** The home page says local models need no account, while the FAQ says the add-in works offline \"after login\". We could not settle which applies to the free tier.",
          "**Updates after year one.** No renewal price was found.",
          "**Output quality and speed.** These depend on your model and hardware, and we ran no tests.",
          "**Source code.** The GitHub repository holds release files, not the program.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference",
        ],
        rows: [
          {
            App: "[ThunderAI](/power-local-llm/thunderai-review)",
            Platforms: "Thunderbird",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "AI help for email, not for Word documents",
          },
          {
            App: "[ONLYOFFICE Docs](/power-local-llm/onlyoffice-docs-review)",
            Platforms: "Linux, Windows server",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Self-hosted editors with an AI plugin",
          },
          {
            App: "[Linguist](/power-local-llm/linguister-review)",
            Platforms: "Chrome, Firefox",
            "Price / license": "Free / open source",
            "Key difference": "Translates web pages, with an offline option",
          },
        ],
        note: "For a wider view see the [writing and document apps comparison](/power-local-llm/local-ai-writing-document-apps-compared).",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is GPTLocalhost a replacement for Microsoft Copilot?",
            a: "It covers drafting and editing with models you pick. The sources we read describe no access to Microsoft 365 organization data, and the developer says you can keep both installed.",
          },
          {
            q: "Which local model should I use with it?",
            a: "The developer does not ship one. Pick a model that fits your RAM and run it in your server; answer quality will follow that choice.",
          },
          {
            q: "Can a team share one model server?",
            a: "Yes, according to the changelog: the Custom option accepts a server address on your network. Secure that server yourself.",
          },
          {
            q: "Where do I report problems?",
            a: "The developer gives support@gptlocalhost.com as the contact address.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "GPTLocalhost is an actively updated way to use your own models inside Word, with a free tier for a first try. Check two things before paying: according to the pricing page, updates and support end after one year even on the lifetime license, and setup adds a certificate to your system. We have not tested it.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GPTLocalhost home page](https://gptlocalhost.com/) and [About](https://gptlocalhost.com/about/), checked 25 December 2026.",
          "[Pricing and download page](https://gptlocalhost.com/pricing/) and [refund policy](https://gptlocalhost.com/refund-policy/), checked 25 December 2026.",
          "[Changelog](https://gptlocalhost.com/changelog/) and [FAQ](https://gptlocalhost.com/faq/), checked 25 December 2026.",
          "[Mac App Store listing](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) and [GitHub release repository](https://github.com/GPTLocalhost/gptlocalhost-app), checked 25 December 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[ThunderAI Review](/power-local-llm/thunderai-review): local or cloud AI for Thunderbird email.",
          "[ONLYOFFICE Docs Review](/power-local-llm/onlyoffice-docs-review): a self-hosted office suite with an AI plugin.",
          "[Writing and document apps compared](/power-local-llm/local-ai-writing-document-apps-compared): the category guide.",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "GPTLocalhost Review: Lifetime License, One Year of Updates",
      description: "GPTLocalhost review: a Microsoft Word add-in for local AI. The pricing page limits lifetime license updates to one year. Certificate and setup facts.",
      url: "https://www.promptquorum.com/power-local-llm/gptlocalhost-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Microsoft Word users evaluating local AI add-ins",
      },
      about: [
        {
          "@type": "Thing",
          name: "GPTLocalhost",
        },
        {
          "@type": "Thing",
          name: "Microsoft Word add-in",
        },
        {
          "@type": "Thing",
          name: "Local AI",
        },
        {
          "@type": "Thing",
          name: "Ollama",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/gptlocalhost-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "GPTLocalhost Review",
          item: "https://www.promptquorum.com/power-local-llm/gptlocalhost-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "GPTLocalhost: Lifetime-Lizenz, nur ein Jahr Updates",
    seoTitle: "GPTLocalhost: Lifetime-Lizenz, nur ein Jahr Updates",
    intro: "GPTLocalhost ist ein Add-in, das Microsoft Word mit einem selbst betriebenen KI-Modellserver wie Ollama oder LM Studio verbindet. Diese Rezension stützt sich auf die [offizielle Website](https://gptlocalhost.com/), den Eintrag im Mac App Store und die öffentlichen Release-Dateien, geprüft am 25. Dezember 2026; PromptQuorum hat GPTLocalhost weder installiert noch getestet.",
    metaDescription: "GPTLocalhost im Check: Word-Add-in für lokale KI. Laut Preisseite gibt es bei der Lifetime-Lizenz nur ein Jahr Updates. Fakten zu Zertifikat und Setup.",
    twitterDescription: "GPTLocalhost im Check: lokale KI in Microsoft Word. Was die Lifetime-Lizenz umfasst, der Zertifikatsschritt und was Sie selbst installieren müssen.",
    audience: "Word-Nutzer, die lokale KI in ihren Dokumenten möchten und die Preisbedingungen, den Zertifikatsschritt und die eigenen Installationsaufgaben kennen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "GPTLocalhost Rezension",
    targetKeywords: [
      "gptlocalhost test",
      "gptlocalhost word add-in",
      "lokale ki in microsoft word",
      "ollama word add-in",
      "lm studio word",
      "copilot alternative offline",
      "gptlocalhost preis",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**GPTLocalhost bringt lokale KI in Microsoft Word, doch die „Lifetime“-Lizenz enthält nur ein Jahr Updates und Support.** **Laut Preisseite ist die Lizenz selbst unbefristet, Fehlerbehebungen und Updates enden aber nach diesem Jahr.**",
    quickAnswerTop: {
      de: {
        question: "Was sollten Sie wissen, bevor Sie für GPTLocalhost bezahlen?",
        answer: "Sie kaufen ein dauerhaftes Nutzungsrecht, keine dauerhaften Updates. Außerdem stellt der Entwickler keinen Modellserver bereit; diesen installieren Sie separat.",
        bullets: [
          "Version 1.1.10, im Changelog auf den 13. Dezember 2026 datiert.",
          "Downloads: Mac-Version für Apple Silicon und Windows-Installer.",
          "Gratisstufe ohne Anmeldung und Kreditkarte.",
          "Der Installer legt ein lokales Zertifikat an, damit Word per HTTPS verbindet.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install",
      },
      {
        label: "Was ist GPTLocalhost?",
        anchor: "what-is",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
      },
      {
        label: "Anforderungen",
        anchor: "requirements",
      },
      {
        label: "Funktionen laut den Quellen",
        anchor: "key-features",
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy",
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use",
      },
      {
        label: "Was wir nicht überprüfen konnten",
        anchor: "who-should-not-use",
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhost ist ein Word-Add-in mit geschlossenem Quellcode, das Ihren Text an einen Modellserver Ihrer Wahl sendet, lokal oder in der Cloud.",
          },
          {
            type: "plain-terms",
            text: "Sie betreiben ein Modell auf Ihrem Rechner, installieren das Add-in und entwerfen, überarbeiten, fassen zusammen oder übersetzen direkt in Word.",
          },
        ],
        items: [
          "Pflege: Das Changelog nennt 1.1.10 am 13. Dezember 2026; eine Warnung wegen veralteten Projekts entfällt.",
          "Preis: kostenlose Basisstufe; der Leitfaden des Entwicklers nennt einmalig $30 für die Lifetime-Lizenz.",
          "Engine: keine enthalten; es arbeitet mit OpenAI-kompatiblen Servern.",
          "Cloud: optional, mit eigenem API-Schlüssel.",
          "Plattformen: Word unter Windows und macOS.",
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf den Seiten des Herstellers und öffentlichen Einträgen. PromptQuorum hat GPTLocalhost nicht installiert und den Netzwerkverkehr nicht geprüft.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Was nicht vorne steht:** Die Lifetime-Lizenz umfasst laut [Preisseite](https://gptlocalhost.com/pricing/) ein Jahr Updates und Support.",
          "**Bekanntes Problem, laut Changelog behoben:** Version 1.0.56 reagierte darauf, dass macOS das Add-in wegen der Zertifikatslaufzeit blockierte.",
          "**Grund zur Vorsicht:** Bei der Einrichtung müssen Sie einem Zertifikat vertrauen, auf dem Mac mit Ihrem macOS-Passwort.",
          "**Versionsabstand:** Der [Mac-App-Store-Eintrag](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) zeigte 1.0.33 vom 24. Oktober 2025, älter als der Direktdownload.",
          "**Alternative:** Wer statt Word einen selbst gehosteten Office-Editor möchte, findet unten ONLYOFFICE Docs.",
        ],
      },
      overview: {
        id: "what-is",
        title: "Was ist GPTLocalhost?",
        content: [
          "**GPTLocalhost ist ein lokal installiertes Add-in, das einen Bereich für KI-Modelle zum Schreiben und Bearbeiten in Microsoft Word einfügt.** Der Entwickler nennt Entwerfen, Umschreiben, Erweitern und Kürzen, das Zusammenfassen langer Dokumente, das Übersetzen ganzer Dokumente und Inhalte aus mehreren geöffneten Dokumenten.",
          "Es ist ein unabhängiges Produkt und laut Website nicht mit Microsoft verbunden. Der Mac App Store nennt PatentLM LLC als Verkäufer.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die [Download-Seite](https://gptlocalhost.com/pricing/) des Entwicklers bietet Installer für Mac und Windows; eine Linux- oder Mobilversion ist nicht gelistet.**",
        ],
        columns: [
          "Option",
          "Bezug",
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            Bezug: "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            Option: "Windows",
            Bezug: "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            Option: "Mac App Store",
            Bezug: "[Ältere Version 1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12), als kostenlos gelistet",
          },
          {
            Option: "Website",
            Bezug: "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            Option: "Release-Dateien",
            Bezug: "[GitHub-Release-Repository](https://github.com/GPTLocalhost/gptlocalhost-app), ohne Quellcode",
          },
        ],
        note: "Der [OpenRouter-Leitfaden](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/) des Herstellers nennt einmalig $30 für die Lifetime-Lizenz mit einem Jahr Support. Die Preisseite bietet auch ein Monatsabo, dessen Betrag unsere Prüfung nicht fand. Preise ohne Steuer. Die Erstattungsfrist beträgt 30 Tage. Preise in US-Dollar; die Preise in Deutschland können abweichen.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Sie brauchen Microsoft Word, das Add-in und einen Modellserver mit mindestens einem Modell.**",
        ],
        columns: [
          "Punkt",
          "Laut den Quellen",
        ],
        rows: [
          {
            Punkt: "Word unter Windows",
            "Laut den Quellen": "Word 2016 oder neuer",
          },
          {
            Punkt: "Word auf dem Mac",
            "Laut den Quellen": "Microsoft 365 oder Word 2019 oder neuer",
          },
          {
            Punkt: "Modellserver",
            "Laut den Quellen": "Nicht enthalten; Ollama, LM Studio, llama.cpp, LocalAI u. a.",
          },
          {
            Punkt: "Zertifikat",
            "Laut den Quellen": "Selbstsigniertes lokales Zertifikat aus der Installation",
          },
          {
            Punkt: "Hardware",
            "Laut den Quellen": "Keine Angabe; abhängig vom geladenen Modell",
          },
        ],
        note: "Unter Windows verlangt die [Zertifikatsanleitung](https://gptlocalhost.com/installing-certificate-on-windows/) die Installation einer Zertifizierungsstelle. Laut FAQ legt der Installer zudem eine Netzwerkfreigabe an, damit Word das Add-in laden kann.",
      },
      features: {
        id: "key-features",
        title: "Funktionen laut den Quellen",
        content: [
          "**Diese Punkte stammen von Website und Changelog; keiner wurde getestet.**",
        ],
        items: [
          "**Eine Modellliste.** Lokale und Cloud-Modelle stehen in derselben Auswahl.",
          "**Eigener Server.** Seit 1.1.1 lässt sich Word auf einen OpenAI-kompatiblen Server im lokalen Netz richten, etwa eine gemeinsame Workstation.",
          "**Ersetzen an Ort und Stelle.** Seit 1.0.58 können Ergebnisse den markierten Text ersetzen, auch in Tabellen.",
          "**Grenze der Gratisstufe.** Die Preisseite nennt eine Höchstlänge von 20.000 Zeichen als Einführungsaktion; erweiterte Funktionen kosten.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Mit einem lokalen Modell verarbeitet laut Entwickler Ihr eigener Rechner die Dokumentinhalte.** Wählen Sie einen Cloud-Anbieter, geht der gesendete Text nach dessen Bedingungen an ihn.",
          "Version 1.1.6 ergänzte optional eine „Redaction Shield“, die Namen und selbst gewählte Wörter vor dem Senden an ein Cloud-Modell verbirgt. Das Label im Mac App Store lautet „Data Not Collected“; es ist eine Angabe des Entwicklers, die Apple nicht geprüft hat.",
        ],
        callouts: [
          {
            type: "note",
            text: "Datenschutzerklärung und Nutzungsbedingungen werden über ein Drittskript geladen, das JavaScript braucht; unsere reine Textprüfung konnte sie nicht lesen. Lesen Sie sie im Browser, bevor Sie sich auf Datenschutzaussagen verlassen.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Word-Nutzer mit eigenem lokalem Server,** die KI-Hilfe ohne Kopieren in eine andere App möchten.",
          "**Personen mit Dokumenten, die sie nicht hochladen sollten,** und die ihr Netzwerk selbst prüfen können.",
          "**Käufer, die eine Einmalzahlung bevorzugen** und befristete Updates akzeptieren.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht überprüfen konnten",
        items: [
          "**Offline-Nutzung.** Die Startseite sagt, lokale Modelle brauchten kein Konto; laut FAQ läuft das Add-in „nach dem Login“ offline. Was für die Gratisstufe gilt, blieb offen.",
          "**Updates nach dem ersten Jahr.** Ein Verlängerungspreis wurde nicht gefunden.",
          "**Qualität und Tempo.** Sie hängen von Modell und Hardware ab; wir haben nichts gemessen.",
          "**Quellcode.** Das GitHub-Repository enthält Release-Dateien, nicht das Programm.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied",
        ],
        rows: [
          {
            App: "[ThunderAI](/de/power-local-llm/thunderai-review)",
            Plattformen: "Thunderbird",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wesentlicher Unterschied": "KI-Hilfe für E-Mail, nicht für Word-Dokumente",
          },
          {
            App: "[ONLYOFFICE Docs](/de/power-local-llm/onlyoffice-docs-review)",
            Plattformen: "Linux-, Windows-Server",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wesentlicher Unterschied": "Selbst gehostete Editoren mit KI-Plugin",
          },
          {
            App: "[Linguist](/de/power-local-llm/linguister-review)",
            Plattformen: "Chrome, Firefox",
            "Preis / Lizenz": "Kostenlos / Open Source",
            "Wesentlicher Unterschied": "Übersetzt Webseiten, mit Offline-Option",
          },
        ],
        note: "Mehr Überblick bietet der [Vergleich der Schreib- und Dokumenten-Apps](/de/power-local-llm/local-ai-writing-document-apps-compared).",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ersetzt GPTLocalhost Microsoft Copilot?",
            a: "Es deckt Entwerfen und Bearbeiten mit selbst gewählten Modellen ab. Einen Zugriff auf Daten Ihrer Microsoft-365-Organisation beschreiben die gelesenen Quellen nicht; laut Entwickler können beide installiert bleiben.",
          },
          {
            q: "Welches lokale Modell passt dazu?",
            a: "Der Entwickler liefert keines mit. Wählen Sie ein Modell, das in Ihren Arbeitsspeicher passt; die Antwortqualität folgt dieser Wahl.",
          },
          {
            q: "Kann ein Team einen Modellserver teilen?",
            a: "Laut Changelog ja: Die Option „Custom“ nimmt eine Serveradresse im Netzwerk an. Sichern Sie diesen Server selbst ab.",
          },
          {
            q: "Wo melde ich Probleme?",
            a: "Der Entwickler nennt support@gptlocalhost.com als Kontaktadresse.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "GPTLocalhost ist ein aktiv aktualisierter Weg, eigene Modelle in Word zu nutzen, mit Gratisstufe zum Ausprobieren. Prüfen Sie vor dem Kauf zwei Punkte: laut Preisseite enden Updates und Support auch bei der Lifetime-Lizenz nach einem Jahr, und die Einrichtung fügt Ihrem System ein Zertifikat hinzu. Getestet haben wir es nicht.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Startseite](https://gptlocalhost.com/) und [About-Seite](https://gptlocalhost.com/about/) von GPTLocalhost, geprüft am 25. Dezember 2026.",
          "[Preis- und Download-Seite](https://gptlocalhost.com/pricing/) und [Erstattungsrichtlinie](https://gptlocalhost.com/refund-policy/), geprüft am 25. Dezember 2026.",
          "[Changelog](https://gptlocalhost.com/changelog/) und [FAQ](https://gptlocalhost.com/faq/), geprüft am 25. Dezember 2026.",
          "[Mac-App-Store-Eintrag](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) und [GitHub-Release-Repository](https://github.com/GPTLocalhost/gptlocalhost-app), geprüft am 25. Dezember 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[ThunderAI Rezension](/de/power-local-llm/thunderai-review): lokale oder Cloud-KI für Thunderbird-E-Mails.",
          "[ONLYOFFICE Docs Rezension](/de/power-local-llm/onlyoffice-docs-review): selbst gehostete Office-Suite mit KI-Plugin.",
          "[Schreib- und Dokumenten-Apps im Vergleich](/de/power-local-llm/local-ai-writing-document-apps-compared): der Kategorie-Leitfaden.",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "GPTLocalhost : licence à vie, un an de mises à jour",
    seoTitle: "GPTLocalhost : licence à vie, un an de mises à jour",
    intro: "GPTLocalhost est un complément qui relie Microsoft Word à un serveur de modèles que vous exécutez vous-même, par exemple Ollama ou LM Studio. Cet avis s'appuie sur le [site officiel](https://gptlocalhost.com/), la fiche du Mac App Store et les fichiers publiés, consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé GPTLocalhost.",
    metaDescription: "Avis GPTLocalhost : complément Word pour l'IA locale. La page des prix limite à un an les mises à jour de la licence à vie. Certificat et installation.",
    twitterDescription: "Avis GPTLocalhost : l'IA locale dans Microsoft Word. Ce que couvre la licence à vie, l'étape du certificat et ce qu'il vous reste à installer.",
    audience: "Les utilisateurs de Word qui veulent une IA locale dans leurs documents et doivent connaître les conditions de prix, l'étape du certificat et ce qu'ils installent eux-mêmes.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis GPTLocalhost",
    targetKeywords: [
      "avis gptlocalhost",
      "gptlocalhost complément word",
      "ia locale dans microsoft word",
      "complément word ollama",
      "lm studio word",
      "alternative copilot hors ligne",
      "prix gptlocalhost",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**GPTLocalhost apporte l'IA locale dans Microsoft Word, mais sa licence « à vie » ne comprend qu'un an de mises à jour et d'assistance.** **La page des prix indique que la licence elle-même est perpétuelle, mais que les correctifs et mises à jour s'arrêtent après cette année.**",
    quickAnswerTop: {
      fr: {
        question: "Que faut-il savoir avant de payer GPTLocalhost ?",
        answer: "Vous achetez un droit d'usage perpétuel, pas des mises à jour perpétuelles. Le développeur ne fournit pas non plus de serveur de modèles : vous l'installez à part.",
        bullets: [
          "Version 1.1.10, datée du 13 décembre 2026 dans le journal des modifications.",
          "Téléchargements : version Mac Apple Silicon et installeur Windows.",
          "Offre gratuite sans inscription ni carte bancaire.",
          "L'installeur ajoute un certificat local pour que Word se connecte en HTTPS.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d'installer",
        anchor: "before-you-install",
      },
      {
        label: "Qu'est-ce que GPTLocalhost ?",
        anchor: "what-is",
      },
      {
        label: "Obtenir",
        anchor: "get-it",
      },
      {
        label: "Prérequis",
        anchor: "requirements",
      },
      {
        label: "Fonctions décrites par les sources",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "Pour qui",
        anchor: "who-should-use",
      },
      {
        label: "Ce que nous n'avons pas pu vérifier",
        anchor: "who-should-not-use",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "À lire aussi",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhost est un complément Word à code fermé qui envoie votre texte à un serveur de modèles de votre choix, en local ou dans le cloud.",
          },
          {
            type: "plain-terms",
            text: "Vous exécutez un modèle sur votre machine, installez le complément, puis rédigez, reformulez, résumez ou traduisez sans quitter Word.",
          },
        ],
        items: [
          "Maintenance : le journal indique la 1.1.10 le 13 décembre 2026 ; aucun avertissement de projet délaissé.",
          "Prix : offre de base gratuite ; le guide du développeur cite une licence à vie à $30 en une fois.",
          "Moteur : aucun fourni ; fonctionne avec les serveurs compatibles OpenAI.",
          "Cloud : facultatif, avec votre propre clé API.",
          "Plateformes : Word sous Windows et macOS.",
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur les pages de l'éditeur et des fiches publiques. PromptQuorum n'a pas installé GPTLocalhost ni contrôlé son trafic réseau.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer",
        items: [
          "**Ce qui n'est pas mis en avant :** selon la [page des prix](https://gptlocalhost.com/pricing/), la licence à vie comprend un an de mises à jour et d'assistance.",
          "**Problème connu, corrigé selon le journal :** la version 1.0.56 répondait au blocage du complément par macOS à cause de la durée du certificat.",
          "**Prudence :** l'installation demande de faire confiance à un certificat, sur Mac avec votre mot de passe macOS.",
          "**Écart de version :** la [fiche du Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) affichait la 1.0.33 du 24 octobre 2025, plus ancienne que le téléchargement direct.",
          "**Alternative :** si vous préférez un éditeur bureautique auto-hébergé à Word, voyez ONLYOFFICE Docs plus bas.",
        ],
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que GPTLocalhost ?",
        content: [
          "**GPTLocalhost est un complément installé localement qui ajoute dans Microsoft Word un volet d'IA pour écrire et corriger.** Le développeur cite la rédaction, la reformulation, l'allongement et le raccourcissement de texte, le résumé de longs documents, la traduction de documents entiers et la rédaction à partir de plusieurs documents ouverts.",
          "C'est un produit indépendant, sans lien avec Microsoft selon son site. Le Mac App Store désigne PatentLM LLC comme vendeur.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        content: [
          "**La [page de téléchargement](https://gptlocalhost.com/pricing/) du développeur propose des installeurs Mac et Windows ; aucune version Linux ou mobile n'est listée.**",
        ],
        columns: [
          "Option",
          "Comment l'obtenir",
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "Comment l'obtenir": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            Option: "Windows",
            "Comment l'obtenir": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            Option: "Mac App Store",
            "Comment l'obtenir": "[Ancienne version 1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12), affichée gratuite",
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            Option: "Politique de confidentialité",
            "Comment l'obtenir": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            Option: "Fichiers publiés",
            "Comment l'obtenir": "[Dépôt GitHub des versions](https://github.com/GPTLocalhost/gptlocalhost-app), sans code source",
          },
        ],
        note: "Le [guide OpenRouter](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/) de l'éditeur cite une licence à vie à $30 en une fois avec un an d'assistance. La page des prix propose aussi un abonnement mensuel dont notre contrôle n'a pas trouvé le montant. Prix hors taxes. Le remboursement est possible sous 30 jours. Prix en dollars US ; les prix en France peuvent varier.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Il vous faut Microsoft Word, le complément et un serveur de modèles avec au moins un modèle.**",
        ],
        columns: [
          "Élément",
          "Ce que disent les sources",
        ],
        rows: [
          {
            "Élément": "Word sous Windows",
            "Ce que disent les sources": "Word 2016 ou ultérieur",
          },
          {
            "Élément": "Word sur Mac",
            "Ce que disent les sources": "Microsoft 365, ou Word 2019 ou ultérieur",
          },
          {
            "Élément": "Serveur de modèles",
            "Ce que disent les sources": "Non fourni ; Ollama, LM Studio, llama.cpp, LocalAI, etc.",
          },
          {
            "Élément": "Certificat",
            "Ce que disent les sources": "Certificat local auto-signé ajouté à l'installation",
          },
          {
            "Élément": "Matériel",
            "Ce que disent les sources": "Aucun chiffre ; dépend du modèle chargé",
          },
        ],
        note: "Sous Windows, les [instructions sur le certificat](https://gptlocalhost.com/installing-certificate-on-windows/) demandent d'installer une autorité de certification. Selon la FAQ, l'installeur crée aussi un partage réseau pour que Word charge le complément.",
      },
      features: {
        id: "key-features",
        title: "Fonctions décrites par les sources",
        content: [
          "**Ces points viennent du site et du journal des modifications ; aucun n'a été testé.**",
        ],
        items: [
          "**Une seule liste de modèles.** Modèles locaux et cloud figurent dans le même menu.",
          "**Serveur personnalisé.** Depuis la 1.1.1, Word peut viser un serveur compatible OpenAI de votre réseau, comme une station partagée.",
          "**Remplacement sur place.** Depuis la 1.0.58, le résultat peut remplacer la sélection, y compris dans un tableau.",
          "**Limite gratuite.** La page des prix affiche une longueur maximale de 20 000 caractères en offre de lancement ; les fonctions avancées sont payantes.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Avec un modèle local, le développeur indique que le contenu du document est traité sur votre ordinateur.** Si vous choisissez un fournisseur cloud, le texte envoyé lui parvient selon ses conditions.",
          "La version 1.1.6 a ajouté un bouclier de masquage facultatif qui cache les noms et mots choisis avant l'envoi à un modèle cloud. L'étiquette du Mac App Store indique « Data Not Collected », déclaration du développeur non vérifiée par Apple.",
        ],
        callouts: [
          {
            type: "note",
            text: "La politique de confidentialité et les conditions se chargent via un script tiers nécessitant JavaScript ; notre contrôle en texte seul n'a pas pu les lire. Lisez-les dans votre navigateur avant de vous fier aux promesses de confidentialité.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les utilisateurs de Word qui ont déjà un serveur local** et veulent de l'aide sans copier leur texte ailleurs.",
          "**Les personnes dont les documents ne doivent pas être téléversés** et qui peuvent contrôler leur réseau.",
          "**Les acheteurs qui préfèrent payer une fois** et acceptent des mises à jour limitées dans le temps.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n'avons pas pu vérifier",
        items: [
          "**Usage hors ligne.** La page d'accueil dit que les modèles locaux ne demandent aucun compte, alors que la FAQ dit que le complément fonctionne hors ligne « après connexion ». Nous n'avons pas pu trancher pour l'offre gratuite.",
          "**Mises à jour après la première année.** Aucun prix de renouvellement trouvé.",
          "**Qualité et vitesse.** Elles dépendent du modèle et du matériel ; nous n'avons rien mesuré.",
          "**Code source.** Le dépôt GitHub contient les fichiers publiés, pas le programme.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale",
        ],
        rows: [
          {
            Application: "[ThunderAI](/fr/power-local-llm/thunderai-review)",
            Plateformes: "Thunderbird",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Aide IA pour l'e-mail, pas pour Word",
          },
          {
            Application: "[ONLYOFFICE Docs](/fr/power-local-llm/onlyoffice-docs-review)",
            Plateformes: "Serveur Linux, Windows",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Éditeurs auto-hébergés avec plugin IA",
          },
          {
            Application: "[Linguist](/fr/power-local-llm/linguister-review)",
            Plateformes: "Chrome, Firefox",
            "Prix / licence": "Gratuit / open source",
            "Différence principale": "Traduit les pages web, avec option hors ligne",
          },
        ],
        note: "Pour une vue plus large, voir le [comparatif des applications d'écriture et de documents](/fr/power-local-llm/local-ai-writing-document-apps-compared).",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "GPTLocalhost remplace-t-il Microsoft Copilot ?",
            a: "Il couvre la rédaction et la correction avec les modèles choisis. Les sources consultées ne décrivent aucun accès aux données de votre organisation Microsoft 365 ; le développeur précise que les deux peuvent rester installés.",
          },
          {
            q: "Quel modèle local utiliser ?",
            a: "Aucun n'est fourni. Choisissez un modèle adapté à votre mémoire ; la qualité des réponses en dépendra.",
          },
          {
            q: "Une équipe peut-elle partager un serveur ?",
            a: "Oui d'après le journal : l'option Custom accepte une adresse de serveur sur le réseau. Sécurisez ce serveur vous-même.",
          },
          {
            q: "Où signaler un problème ?",
            a: "Le développeur indique l'adresse support@gptlocalhost.com.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "GPTLocalhost est un moyen régulièrement mis à jour d'utiliser vos modèles dans Word, avec une offre gratuite pour essayer. Vérifiez deux points avant de payer : selon la page des prix, mises à jour et assistance s'arrêtent au bout d'un an, même avec la licence à vie, et l'installation ajoute un certificat à votre système. Nous ne l'avons pas testé.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page d'accueil](https://gptlocalhost.com/) et [page About](https://gptlocalhost.com/about/) de GPTLocalhost, consultées le 25 décembre 2026.",
          "[Page des prix et téléchargements](https://gptlocalhost.com/pricing/) et [politique de remboursement](https://gptlocalhost.com/refund-policy/), consultées le 25 décembre 2026.",
          "[Journal des modifications](https://gptlocalhost.com/changelog/) et [FAQ](https://gptlocalhost.com/faq/), consultés le 25 décembre 2026.",
          "[Fiche Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) et [dépôt GitHub des versions](https://github.com/GPTLocalhost/gptlocalhost-app), consultés le 25 décembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis ThunderAI](/fr/power-local-llm/thunderai-review) : IA locale ou cloud pour les e-mails Thunderbird.",
          "[Avis ONLYOFFICE Docs](/fr/power-local-llm/onlyoffice-docs-review) : suite bureautique auto-hébergée avec plugin IA.",
          "[Comparatif des applications d'écriture](/fr/power-local-llm/local-ai-writing-document-apps-compared) : le guide de la catégorie.",
          "[Annuaire des applications d'IA locale](/fr/directory) : le catalogue complet des outils d'IA locale.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "GPTLocalhost: licencia de por vida, un año de mejoras",
    seoTitle: "GPTLocalhost: licencia de por vida, un año de mejoras",
    intro: "GPTLocalhost es un complemento que conecta Microsoft Word con un servidor de modelos que ejecutas tú, como Ollama o LM Studio. Esta reseña se basa en el [sitio oficial](https://gptlocalhost.com/), la ficha del Mac App Store y los archivos publicados, consultados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    metaDescription: "Reseña de GPTLocalhost: complemento de Word para IA local. La página de precios limita a un año las actualizaciones de la licencia de por vida.",
    twitterDescription: "Reseña de GPTLocalhost: IA local en Microsoft Word. Qué cubre la licencia de por vida, el paso del certificado y qué tienes que instalar tú.",
    audience: "Usuarios de Word que quieren IA local en sus documentos y necesitan conocer las condiciones de precio, el paso del certificado y lo que deben instalar.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña GPTLocalhost",
    targetKeywords: [
      "gptlocalhost opiniones",
      "complemento word gptlocalhost",
      "ia local en microsoft word",
      "ollama en word",
      "lm studio word",
      "alternativa a copilot sin conexión",
      "precio gptlocalhost",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**GPTLocalhost lleva la IA local a Microsoft Word, pero su licencia «de por vida» incluye solo un año de actualizaciones y soporte.** **La página de precios dice que la licencia es perpetua, pero que las correcciones y actualizaciones terminan tras ese año.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué conviene saber antes de pagar GPTLocalhost?",
        answer: "Compras un derecho de uso permanente, no actualizaciones permanentes. Además, el desarrollador no incluye un servidor de modelos: lo instalas por separado.",
        bullets: [
          "Versión 1.1.10, fechada el 13 de diciembre de 2026 en el registro de cambios.",
          "Descargas: versión para Mac con Apple Silicon e instalador para Windows.",
          "Plan gratuito sin registro ni tarjeta.",
          "El instalador añade un certificado local para que Word se conecte por HTTPS.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es GPTLocalhost?",
        anchor: "what-is",
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Funciones según las fuentes",
        anchor: "key-features",
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy",
      },
      {
        label: "Para quién es",
        anchor: "who-should-use",
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhost es un complemento de Word de código cerrado que envía tu texto a un servidor de modelos que tú eliges, local o en la nube.",
          },
          {
            type: "plain-terms",
            text: "Ejecutas un modelo en tu equipo, instalas el complemento y redactas, reescribes, resumes o traduces sin salir de Word.",
          },
        ],
        items: [
          "Mantenimiento: el registro muestra la 1.1.10 el 13 de diciembre de 2026; no hay aviso de proyecto abandonado.",
          "Precio: plan básico gratis; la guía del desarrollador cita una licencia de por vida de $30 en un solo pago.",
          "Motor: no incluye ninguno; usa servidores compatibles con OpenAI.",
          "Nube: opcional, con tu propia clave API.",
          "Plataformas: Word en Windows y macOS.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en las páginas del fabricante y fichas públicas. PromptQuorum no ha instalado GPTLocalhost ni revisado su tráfico de red.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Lo que no se destaca:** según la [página de precios](https://gptlocalhost.com/pricing/), la licencia de por vida incluye un año de actualizaciones y soporte.",
          "**Problema conocido, corregido según el registro:** la versión 1.0.56 atendió que macOS bloqueaba el complemento por la vigencia del certificado.",
          "**Motivo de cautela:** la configuración pide confiar en un certificado; en Mac, con tu contraseña de macOS.",
          "**Diferencia de versión:** la [ficha del Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) mostraba la 1.0.33 del 24 de octubre de 2025, anterior a la descarga directa.",
          "**Alternativa:** si prefieres un editor ofimático autoalojado en lugar de Word, mira ONLYOFFICE Docs más abajo.",
        ],
      },
      overview: {
        id: "what-is",
        title: "¿Qué es GPTLocalhost?",
        content: [
          "**GPTLocalhost es un complemento instalado localmente que añade a Microsoft Word un panel de IA para escribir y editar.** El desarrollador menciona redactar, reescribir, ampliar y acortar texto, resumir documentos largos, traducir documentos completos y generar contenido a partir de varios documentos abiertos.",
          "Es un producto independiente y, según su web, sin vínculo con Microsoft. El Mac App Store indica PatentLM LLC como vendedor.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La [página de descargas](https://gptlocalhost.com/pricing/) del desarrollador ofrece instaladores para Mac y Windows; no figura versión para Linux ni móvil.**",
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo",
        ],
        rows: [
          {
            Opción: "Mac (Apple Silicon)",
            "Cómo conseguirlo": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            Opción: "Windows",
            "Cómo conseguirlo": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            Opción: "Mac App Store",
            "Cómo conseguirlo": "[Versión anterior 1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12), indicada como gratis",
          },
          {
            Opción: "Sitio web",
            "Cómo conseguirlo": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            Opción: "Política de privacidad",
            "Cómo conseguirlo": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            Opción: "Archivos publicados",
            "Cómo conseguirlo": "[Repositorio de versiones en GitHub](https://github.com/GPTLocalhost/gptlocalhost-app), sin código fuente",
          },
        ],
        note: "La [guía de OpenRouter](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/) del fabricante cita una licencia de por vida de $30 en un solo pago con un año de soporte. La página de precios ofrece además un plan mensual cuyo importe no encontramos. Precios sin impuestos. El reembolso admite 30 días. Los precios en tu país pueden variar según impuestos locales.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Necesitas Microsoft Word, el complemento y un servidor de modelos con al menos un modelo.**",
        ],
        columns: [
          "Elemento",
          "Según las fuentes",
        ],
        rows: [
          {
            Elemento: "Word en Windows",
            "Según las fuentes": "Word 2016 o posterior",
          },
          {
            Elemento: "Word en Mac",
            "Según las fuentes": "Microsoft 365, o Word 2019 o posterior",
          },
          {
            Elemento: "Servidor de modelos",
            "Según las fuentes": "No incluido; Ollama, LM Studio, llama.cpp, LocalAI y otros",
          },
          {
            Elemento: "Certificado",
            "Según las fuentes": "Certificado local autofirmado que se instala",
          },
          {
            Elemento: "Hardware",
            "Según las fuentes": "Sin cifra; depende del modelo que cargues",
          },
        ],
        note: "En Windows, las [instrucciones del certificado](https://gptlocalhost.com/installing-certificate-on-windows/) piden instalar una autoridad de certificación. Según las preguntas frecuentes, el instalador también crea un recurso compartido de red para que Word cargue el complemento.",
      },
      features: {
        id: "key-features",
        title: "Funciones según las fuentes",
        content: [
          "**Estos puntos proceden de la web y del registro de cambios; ninguno se ha probado.**",
        ],
        items: [
          "**Una sola lista de modelos.** Los modelos locales y en la nube aparecen en el mismo menú.",
          "**Servidor propio.** Desde la 1.1.1 puedes apuntar Word a un servidor compatible con OpenAI de tu red, como una estación compartida.",
          "**Sustitución en el sitio.** Desde la 1.0.58 el resultado puede sustituir la selección, también en tablas.",
          "**Límite gratuito.** La página de precios indica una longitud máxima de 20.000 caracteres como promoción de lanzamiento; las funciones avanzadas son de pago.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Con un modelo local, el desarrollador dice que el contenido del documento se procesa en tu equipo.** Si eliges un proveedor en la nube, el texto que envíes llega a él según sus condiciones.",
          "La versión 1.1.6 añadió un escudo de ocultación opcional que tapa nombres y palabras elegidas antes de enviar texto a un modelo en la nube. La etiqueta del Mac App Store dice «Data Not Collected», declaración del desarrollador que Apple no ha verificado.",
        ],
        callouts: [
          {
            type: "note",
            text: "La política de privacidad y las condiciones se cargan con un script externo que requiere JavaScript, por lo que nuestra comprobación de solo texto no pudo leerlas. Léelas en tu navegador antes de fiarte de las promesas de privacidad.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de Word que ya tienen un servidor local** y quieren ayuda sin copiar texto a otra app.",
          "**Quienes manejan documentos que no deben subirse** y pueden revisar su propia red.",
          "**Compradores que prefieren un pago único** y aceptan actualizaciones con plazo.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Uso sin conexión.** La portada dice que los modelos locales no requieren cuenta, mientras las preguntas frecuentes dicen que funciona sin conexión «tras iniciar sesión». No pudimos aclarar qué se aplica al plan gratuito.",
          "**Actualizaciones tras el primer año.** No encontramos precio de renovación.",
          "**Calidad y velocidad.** Dependen del modelo y del hardware; no medimos nada.",
          "**Código fuente.** El repositorio de GitHub tiene archivos publicados, no el programa.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal",
        ],
        rows: [
          {
            Aplicación: "[ThunderAI](/es/power-local-llm/thunderai-review)",
            Plataformas: "Thunderbird",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "IA para correo, no para documentos de Word",
          },
          {
            Aplicación: "[ONLYOFFICE Docs](/es/power-local-llm/onlyoffice-docs-review)",
            Plataformas: "Servidor Linux, Windows",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Editores autoalojados con complemento de IA",
          },
          {
            Aplicación: "[Linguist](/es/power-local-llm/linguister-review)",
            Plataformas: "Chrome, Firefox",
            "Precio / licencia": "Gratis / código abierto",
            "Diferencia principal": "Traduce páginas web, con opción sin conexión",
          },
        ],
        note: "Para una visión más amplia, consulta la [comparativa de apps de escritura y documentos](/es/power-local-llm/local-ai-writing-document-apps-compared).",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿GPTLocalhost sustituye a Microsoft Copilot?",
            a: "Cubre la redacción y edición con los modelos que elijas. Las fuentes leídas no describen acceso a los datos de tu organización de Microsoft 365; el desarrollador indica que puedes tener ambos.",
          },
          {
            q: "¿Qué modelo local conviene?",
            a: "No incluye ninguno. Elige uno que quepa en tu memoria; de ello dependerá la calidad de las respuestas.",
          },
          {
            q: "¿Puede un equipo compartir un servidor?",
            a: "Según el registro, sí: la opción Custom admite la dirección de un servidor de la red. Protégelo tú mismo.",
          },
          {
            q: "¿Dónde informo de fallos?",
            a: "El desarrollador indica support@gptlocalhost.com como contacto.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "GPTLocalhost es una forma actualizada con regularidad de usar tus modelos dentro de Word, con un plan gratuito para probar. Antes de pagar comprueba dos cosas: según la página de precios, las actualizaciones y el soporte terminan al año incluso con la licencia de por vida, y la configuración añade un certificado a tu sistema. No lo hemos probado.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Portada](https://gptlocalhost.com/) y [página About](https://gptlocalhost.com/about/) de GPTLocalhost, consultadas el 25 de diciembre de 2026.",
          "[Página de precios y descargas](https://gptlocalhost.com/pricing/) y [política de reembolsos](https://gptlocalhost.com/refund-policy/), consultadas el 25 de diciembre de 2026.",
          "[Registro de cambios](https://gptlocalhost.com/changelog/) y [preguntas frecuentes](https://gptlocalhost.com/faq/), consultados el 25 de diciembre de 2026.",
          "[Ficha del Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) y [repositorio de versiones en GitHub](https://github.com/GPTLocalhost/gptlocalhost-app), consultados el 25 de diciembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de ThunderAI](/es/power-local-llm/thunderai-review): IA local o en la nube para el correo en Thunderbird.",
          "[Reseña de ONLYOFFICE Docs](/es/power-local-llm/onlyoffice-docs-review): suite ofimática autoalojada con complemento de IA.",
          "[Comparativa de apps de escritura](/es/power-local-llm/local-ai-writing-document-apps-compared): la guía de la categoría.",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local.",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "GPTLocalhost: licença vitalícia, um ano de atualização",
    seoTitle: "GPTLocalhost: licença vitalícia, um ano de atualização",
    intro: "O GPTLocalhost é um suplemento que conecta o Microsoft Word a um servidor de modelos que você mesmo executa, como Ollama ou LM Studio. Esta análise se baseia no [site oficial](https://gptlocalhost.com/), na ficha da Mac App Store e nos arquivos publicados, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o GPTLocalhost.",
    metaDescription: "Análise do GPTLocalhost: suplemento do Word para IA local. A página de preços limita a um ano as atualizações da licença vitalícia. Veja os detalhes.",
    twitterDescription: "Análise do GPTLocalhost: IA local no Microsoft Word. O que a licença vitalícia cobre, a etapa do certificado e o que você precisa instalar.",
    audience: "Usuários do Word que querem IA local nos documentos e precisam conhecer as condições de preço, a etapa do certificado e o que devem instalar.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise GPTLocalhost",
    targetKeywords: [
      "gptlocalhost análise",
      "suplemento word gptlocalhost",
      "ia local no microsoft word",
      "ollama no word",
      "lm studio word",
      "alternativa ao copilot offline",
      "preço gptlocalhost",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**O GPTLocalhost leva a IA local ao Microsoft Word, mas a licença \"vitalícia\" inclui apenas um ano de atualizações e suporte.** **A página de preços diz que a licença é perpétua, mas que correções e atualizações terminam depois desse ano.**",
    quickAnswerTop: {
      pt: {
        question: "O que saber antes de pagar pelo GPTLocalhost?",
        answer: "Você compra o direito de uso permanente, não atualizações permanentes. O desenvolvedor também não fornece servidor de modelos: você o instala separadamente.",
        bullets: [
          "Versão 1.1.10, datada de 13 de dezembro de 2026 no histórico de alterações.",
          "Downloads: versão para Mac com Apple Silicon e instalador para Windows.",
          "Plano gratuito sem cadastro nem cartão.",
          "O instalador adiciona um certificado local para o Word se conectar por HTTPS.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install",
      },
      {
        label: "O que é o GPTLocalhost?",
        anchor: "what-is",
      },
      {
        label: "Como obter",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Recursos descritos pelas fontes",
        anchor: "key-features",
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy",
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use",
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredito",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O GPTLocalhost é um suplemento do Word de código fechado que envia seu texto a um servidor de modelos escolhido por você, local ou na nuvem.",
          },
          {
            type: "plain-terms",
            text: "Você executa um modelo no seu computador, instala o suplemento e redige, reescreve, resume ou traduz sem sair do Word.",
          },
        ],
        items: [
          "Manutenção: o histórico lista a 1.1.10 em 13 de dezembro de 2026; não há aviso de projeto parado.",
          "Preço: plano básico gratuito; o guia do desenvolvedor cita licença vitalícia de $30 em pagamento único.",
          "Motor: nenhum incluído; usa servidores compatíveis com OpenAI.",
          "Nuvem: opcional, com sua própria chave de API.",
          "Plataformas: Word no Windows e no macOS.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia nas páginas do fabricante e em fichas públicas. A PromptQuorum não instalou o GPTLocalhost nem verificou o tráfego de rede.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**O que não aparece em destaque:** segundo a [página de preços](https://gptlocalhost.com/pricing/), a licença vitalícia inclui um ano de atualizações e suporte.",
          "**Problema conhecido, corrigido segundo o histórico:** a versão 1.0.56 tratou o bloqueio do suplemento pelo macOS por causa da validade do certificado.",
          "**Motivo de cautela:** a configuração pede que você confie em um certificado; no Mac, com a senha do macOS.",
          "**Diferença de versão:** a [ficha da Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) mostrava a 1.0.33 de 24 de outubro de 2025, mais antiga que o download direto.",
          "**Alternativa:** se quiser um editor de escritório auto-hospedado no lugar do Word, veja o ONLYOFFICE Docs abaixo.",
        ],
      },
      overview: {
        id: "what-is",
        title: "O que é o GPTLocalhost?",
        content: [
          "**O GPTLocalhost é um suplemento instalado localmente que adiciona ao Microsoft Word um painel de IA para escrever e editar.** O desenvolvedor cita redigir, reescrever, ampliar e encurtar textos, resumir documentos longos, traduzir documentos inteiros e gerar conteúdo a partir de vários documentos abertos.",
          "É um produto independente e, segundo o site, sem vínculo com a Microsoft. A Mac App Store indica a PatentLM LLC como vendedora.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A [página de download](https://gptlocalhost.com/pricing/) do desenvolvedor oferece instaladores para Mac e Windows; não há versão para Linux nem para celular.**",
        ],
        columns: [
          "Opção",
          "Como obter",
        ],
        rows: [
          {
            Opção: "Mac (Apple Silicon)",
            "Como obter": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            Opção: "Windows",
            "Como obter": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            Opção: "Mac App Store",
            "Como obter": "[Versão antiga 1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12), listada como gratuita",
          },
          {
            Opção: "Site",
            "Como obter": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            Opção: "Política de privacidade",
            "Como obter": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            Opção: "Arquivos publicados",
            "Como obter": "[Repositório de versões no GitHub](https://github.com/GPTLocalhost/gptlocalhost-app), sem código-fonte",
          },
        ],
        note: "O [guia do OpenRouter](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/) do fabricante cita uma licença vitalícia de $30 em pagamento único com um ano de suporte. A página de preços também oferece um plano mensal cujo valor não encontramos. Preços sem impostos. O reembolso vale por 30 dias. Os preços no Brasil podem variar bastante devido a impostos de importação.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Você precisa do Microsoft Word, do suplemento e de um servidor de modelos com pelo menos um modelo.**",
        ],
        columns: [
          "Item",
          "O que dizem as fontes",
        ],
        rows: [
          {
            Item: "Word no Windows",
            "O que dizem as fontes": "Word 2016 ou posterior",
          },
          {
            Item: "Word no Mac",
            "O que dizem as fontes": "Microsoft 365, ou Word 2019 ou posterior",
          },
          {
            Item: "Servidor de modelos",
            "O que dizem as fontes": "Não incluído; Ollama, LM Studio, llama.cpp, LocalAI e outros",
          },
          {
            Item: "Certificado",
            "O que dizem as fontes": "Certificado local autoassinado instalado na configuração",
          },
          {
            Item: "Hardware",
            "O que dizem as fontes": "Sem número; depende do modelo carregado",
          },
        ],
        note: "No Windows, as [instruções do certificado](https://gptlocalhost.com/installing-certificate-on-windows/) pedem a instalação de uma autoridade certificadora. Segundo o FAQ, o instalador também cria um compartilhamento de rede para o Word carregar o suplemento.",
      },
      features: {
        id: "key-features",
        title: "Recursos descritos pelas fontes",
        content: [
          "**Estes pontos vêm do site e do histórico de alterações; nenhum foi testado.**",
        ],
        items: [
          "**Uma única lista de modelos.** Modelos locais e na nuvem aparecem no mesmo menu.",
          "**Servidor próprio.** Desde a 1.1.1 o Word pode apontar para um servidor compatível com OpenAI na sua rede, como uma estação compartilhada.",
          "**Substituição no lugar.** Desde a 1.0.58 o resultado pode substituir a seleção, inclusive em tabelas.",
          "**Limite gratuito.** A página de preços indica um tamanho máximo de 20.000 caracteres como promoção de lançamento; recursos avançados são pagos.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Com um modelo local, o desenvolvedor afirma que o conteúdo do documento é processado no seu computador.** Se você escolher um provedor na nuvem, o texto enviado vai para ele conforme os termos dele.",
          "A versão 1.1.6 trouxe um escudo de ocultação opcional que esconde nomes e palavras escolhidas antes de enviar texto a um modelo na nuvem. O rótulo da Mac App Store diz \"Data Not Collected\", declaração do desenvolvedor não verificada pela Apple.",
        ],
        callouts: [
          {
            type: "note",
            text: "A política de privacidade e os termos carregam por um script de terceiros que exige JavaScript, por isso nossa verificação apenas de texto não conseguiu lê-los. Leia-os no navegador antes de confiar nas promessas de privacidade.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários do Word que já têm um servidor local** e querem ajuda sem copiar texto para outro app.",
          "**Quem lida com documentos que não devem ser enviados** e consegue verificar a própria rede.",
          "**Compradores que preferem pagar uma vez** e aceitam atualizações com prazo.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**Uso offline.** A página inicial diz que modelos locais não exigem conta, mas o FAQ diz que o suplemento funciona offline \"após o login\". Não conseguimos definir o que vale no plano gratuito.",
          "**Atualizações após o primeiro ano.** Não encontramos preço de renovação.",
          "**Qualidade e velocidade.** Dependem do modelo e do hardware; não medimos nada.",
          "**Código-fonte.** O repositório no GitHub tem arquivos publicados, não o programa.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença",
        ],
        rows: [
          {
            Aplicativo: "[ThunderAI](/pt/power-local-llm/thunderai-review)",
            Plataformas: "Thunderbird",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "IA para e-mail, não para documentos do Word",
          },
          {
            Aplicativo: "[ONLYOFFICE Docs](/pt/power-local-llm/onlyoffice-docs-review)",
            Plataformas: "Servidor Linux, Windows",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Editores auto-hospedados com plugin de IA",
          },
          {
            Aplicativo: "[Linguist](/pt/power-local-llm/linguister-review)",
            Plataformas: "Chrome, Firefox",
            "Preço / licença": "Grátis / código aberto",
            "Principal diferença": "Traduz páginas web, com opção offline",
          },
        ],
        note: "Para uma visão mais ampla, veja o [comparativo de apps de escrita e documentos](/pt/power-local-llm/local-ai-writing-document-apps-compared).",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O GPTLocalhost substitui o Microsoft Copilot?",
            a: "Ele cobre redação e edição com os modelos escolhidos. As fontes lidas não descrevem acesso aos dados da sua organização no Microsoft 365; o desenvolvedor diz que os dois podem ficar instalados.",
          },
          {
            q: "Qual modelo local usar?",
            a: "Nenhum vem incluído. Escolha um que caiba na sua memória; a qualidade das respostas depende disso.",
          },
          {
            q: "Uma equipe pode dividir um servidor?",
            a: "Segundo o histórico, sim: a opção Custom aceita o endereço de um servidor na rede. Proteja esse servidor.",
          },
          {
            q: "Onde relatar problemas?",
            a: "O desenvolvedor informa support@gptlocalhost.com como contato.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O GPTLocalhost é uma forma atualizada com frequência de usar seus próprios modelos no Word, com plano gratuito para experimentar. Antes de pagar, confira dois pontos: segundo a página de preços, atualizações e suporte terminam em um ano mesmo na licença vitalícia, e a configuração adiciona um certificado ao seu sistema. Nós não o testamos.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial](https://gptlocalhost.com/) e [página About](https://gptlocalhost.com/about/) do GPTLocalhost, consultadas em 25 de dezembro de 2026.",
          "[Página de preços e downloads](https://gptlocalhost.com/pricing/) e [política de reembolso](https://gptlocalhost.com/refund-policy/), consultadas em 25 de dezembro de 2026.",
          "[Histórico de alterações](https://gptlocalhost.com/changelog/) e [FAQ](https://gptlocalhost.com/faq/), consultados em 25 de dezembro de 2026.",
          "[Ficha da Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) e [repositório de versões no GitHub](https://github.com/GPTLocalhost/gptlocalhost-app), consultados em 25 de dezembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do ThunderAI](/pt/power-local-llm/thunderai-review): IA local ou na nuvem para e-mails no Thunderbird.",
          "[Análise do ONLYOFFICE Docs](/pt/power-local-llm/onlyoffice-docs-review): suíte de escritório auto-hospedada com plugin de IA.",
          "[Comparativo de apps de escrita](/pt/power-local-llm/local-ai-writing-document-apps-compared): o guia da categoria.",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "GPTLocalhost：買い切りでも更新は1年間",
    seoTitle: "GPTLocalhost：買い切りでも更新は1年間",
    intro: "GPTLocalhostは、OllamaやLM Studioなど自分で動かすモデルサーバーにMicrosoft Wordを接続するアドインです。本レビューは[公式サイト](https://gptlocalhost.com/)、Mac App Storeの掲載ページ、公開されている配布ファイルを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールも動作確認もしていません。",
    metaDescription: "GPTLocalhostはWordでローカルAIを使うアドインです。料金ページでは買い切りライセンスの更新とサポートが1年間に限られます。証明書と導入条件も解説します。",
    twitterDescription: "GPTLocalhostのレビュー。WordでローカルAIを使う際の買い切りライセンスの範囲、証明書の手順、別途必要なものを整理します。",
    audience: "Wordの文書内でローカルAIを使いたい人で、料金条件、証明書の手順、自分で用意するものを把握しておきたい方向けです。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "GPTLocalhost レビュー",
    targetKeywords: [
      "gptlocalhost レビュー",
      "gptlocalhost word アドイン",
      "word ローカルAI",
      "ollama word 連携",
      "lm studio word",
      "copilot 代替 オフライン",
      "gptlocalhost 料金",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**GPTLocalhostはWordでローカルAIを使えるアドインですが、「買い切り（lifetime）」ライセンスの更新とサポートは1年間だけです。** **料金ページによると利用権そのものは無期限ですが、不具合修正と更新は1年で終わります。**",
    quickAnswerTop: {
      ja: {
        question: "GPTLocalhostに支払う前に知っておくことは？",
        answer: "購入できるのは無期限の利用権であり、無期限の更新ではありません。またモデルサーバーは含まれないため、別に導入する必要があります。",
        bullets: [
          "更新履歴に記載の最新版は1.1.10（2026年12月13日）。",
          "配布はApple Silicon向けMac版とWindowsインストーラー。",
          "登録やクレジットカード不要の無料プランあり。",
          "WordがHTTPSで接続できるよう、インストーラーがローカル証明書を追加します。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "要点の回答",
        anchor: "quick-answer",
      },
      {
        label: "インストール前に",
        anchor: "before-you-install",
      },
      {
        label: "GPTLocalhostとは",
        anchor: "what-is",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "必要な環境",
        anchor: "requirements",
      },
      {
        label: "情報源が示す機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "向いている人",
        anchor: "who-should-use",
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use",
      },
      {
        label: "競合と代替手段",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "まとめ",
        anchor: "verdict",
      },
      {
        label: "情報源",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhostは、選んだモデルサーバー（手元のPCまたはクラウド）に文章を送るクローズドソースのWordアドインです。",
          },
          {
            type: "plain-terms",
            text: "自分のPCでモデルを動かしてアドインを入れると、Wordを離れずに下書き、書き換え、要約、翻訳ができます。",
          },
        ],
        items: [
          "保守状況：更新履歴に2026年12月13日の1.1.10があり、更新停止の警告は不要です。",
          "料金：基本機能は無料。開発元のガイドは買い切り$30を示しています。",
          "エンジン：同梱なし。OpenAI互換サーバーで動作します。",
          "クラウド：任意で、自分のAPIキーを使います。",
          "対応：Windows版とmacOS版のWord。",
        ],
        callouts: [
          {
            type: "note",
            text: "本レビューは開発元のページと公開情報に基づきます。PromptQuorumはGPTLocalhostを導入しておらず、通信内容も確認していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に",
        items: [
          "**目立たない点：**[料金ページ](https://gptlocalhost.com/pricing/)では、買い切りライセンスの更新とサポートは1年間です。",
          "**既知の問題（更新履歴上は修正済み）：**1.0.56で、証明書の有効期間が原因でmacOSがアドインをブロックする問題に対応しています。",
          "**注意点：**設定時に証明書の信頼が必要で、MacではmacOSのパスワードを入力します。",
          "**版の差：**[Mac App Storeの掲載版](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)は2025年10月24日の1.0.33で、直接配布版より古いものでした。",
          "**代替案：**Wordではなく自前で運用するオフィス編集環境がよければ、下のONLYOFFICE Docsをご覧ください。",
        ],
      },
      overview: {
        id: "what-is",
        title: "GPTLocalhostとは",
        content: [
          "**GPTLocalhostは、Wordの中に文章作成と編集用のAIパネルを追加する、手元にインストールするアドインです。** 開発元は、下書き、書き換え、加筆と短縮、長文の要約、文書全体の翻訳、開いている複数の文書を使った作成を挙げています。",
          "独立した製品で、公式サイトによるとMicrosoftとは無関係です。Mac App Storeでは販売者がPatentLM LLCと表示されています。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**開発元の[ダウンロードページ](https://gptlocalhost.com/pricing/)ではMacとWindowsのインストーラーを配布しています。Linux版やモバイル版の掲載はありません。**",
        ],
        columns: [
          "項目",
          "入手先",
        ],
        rows: [
          {
            "項目": "Mac（Apple Silicon）",
            "入手先": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            "項目": "Windows",
            "入手先": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            "項目": "Mac App Store",
            "入手先": "[旧版1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)（無料表示）",
          },
          {
            "項目": "公式サイト",
            "入手先": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            "項目": "配布ファイル",
            "入手先": "[GitHubの配布用リポジトリ](https://github.com/GPTLocalhost/gptlocalhost-app)（ソースなし）",
          },
        ],
        note: "開発元の[OpenRouterガイド](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/)は、1年間のサポート付き買い切りライセンスを$30としています。料金ページには月額プランもありますが、金額は確認できませんでした。税別表示で、返金は30日以内です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要な環境",
        content: [
          "**Microsoft Word、アドイン、そしてモデルを1つ以上入れたモデルサーバーが必要です。**",
        ],
        columns: [
          "項目",
          "情報源の記載",
        ],
        rows: [
          {
            "項目": "Windows版Word",
            "情報源の記載": "Word 2016以降",
          },
          {
            "項目": "Mac版Word",
            "情報源の記載": "Microsoft 365またはWord 2019以降",
          },
          {
            "項目": "モデルサーバー",
            "情報源の記載": "同梱なし。Ollama、LM Studio、llama.cpp、LocalAIなど",
          },
          {
            "項目": "証明書",
            "情報源の記載": "導入時に入る自己署名のローカル証明書",
          },
          {
            "項目": "ハードウェア",
            "情報源の記載": "数値の記載なし。読み込むモデル次第",
          },
        ],
        note: "Windowsでは[証明書の手順](https://gptlocalhost.com/installing-certificate-on-windows/)で認証局のインストールを求めています。FAQによると、Wordがアドインを読み込めるようネットワーク共有も作成されます。",
      },
      features: {
        id: "key-features",
        title: "情報源が示す機能",
        content: [
          "**以下は公式サイトと更新履歴の記載で、いずれも検証していません。**",
        ],
        items: [
          "**モデル一覧は1つ。** ローカルとクラウドのモデルが同じ選択欄に並びます。",
          "**独自サーバー。** 1.1.1以降、共有ワークステーションなど社内ネットワーク上のOpenAI互換サーバーを指定できます。",
          "**その場で置換。** 1.0.58以降、結果で選択範囲を置き換えられ、表の中でも使えます。",
          "**無料版の上限。** 料金ページは発売記念として最大20,000文字と表示しています。高度な機能は有料です。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**ローカルモデルを使う場合、文書の内容は自分のPCで処理されると開発元は説明しています。** クラウド事業者を選ぶと、送った文章はその事業者の条件に従って送信されます。",
          "1.1.6では、クラウドに送る前に名前や指定した語を隠す任意の「Redaction Shield」が追加されました。Mac App Storeの表示は「Data Not Collected」ですが、開発者の申告でAppleは検証していません。",
        ],
        callouts: [
          {
            type: "note",
            text: "プライバシーポリシーと利用規約はJavaScriptが必要な外部スクリプトで読み込まれるため、テキストのみの今回の確認では読めませんでした。プライバシーの説明を頼りにする前に、ブラウザで内容を読んでください。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**すでにローカルサーバーを使っているWord利用者**で、別アプリへの貼り付けなしにAIを使いたい人。",
          "**アップロードしてはいけない文書を扱う人**で、自分のネットワーク設定を確認できる人。",
          "**一括払いを好み**、更新期限を受け入れられる人。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**オフライン利用。** トップページはローカルモデルならアカウント不要とする一方、FAQは「ログイン後」にオフラインで動くと説明しています。無料版にどちらが当てはまるかは判断できませんでした。",
          "**2年目以降の更新。** 更新料金は見つかりませんでした。",
          "**品質と速度。** モデルとハードウェア次第で、当方は測定していません。",
          "**ソースコード。** GitHubにあるのは配布ファイルで、プログラム本体ではありません。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替手段",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い",
        ],
        rows: [
          {
            "アプリ": "[ThunderAI](/ja/power-local-llm/thunderai-review)",
            "対応環境": "Thunderbird",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "Wordではなくメール向けのAI支援",
          },
          {
            "アプリ": "[ONLYOFFICE Docs](/ja/power-local-llm/onlyoffice-docs-review)",
            "対応環境": "Linux、Windowsサーバー",
            "価格／ライセンス": "フリーミアム／AGPL-3.0",
            "主な違い": "AIプラグイン付きの自己ホスト型エディタ",
          },
          {
            "アプリ": "[Linguist](/ja/power-local-llm/linguister-review)",
            "対応環境": "Chrome、Firefox",
            "価格／ライセンス": "無料／オープンソース",
            "主な違い": "Webページを翻訳、オフライン機能あり",
          },
        ],
        note: "全体像は[文章・文書アプリの比較](/ja/power-local-llm/local-ai-writing-document-apps-compared)をご覧ください。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Microsoft Copilotの代わりになりますか？",
            a: "選んだモデルでの下書きと編集には使えます。確認した情報源にはMicrosoft 365の組織データを参照する記述はなく、開発元は両方を併用できると説明しています。",
          },
          {
            q: "どのローカルモデルを使えばよいですか？",
            a: "同梱はありません。メモリに収まるモデルを選んでください。回答の質はその選択で決まります。",
          },
          {
            q: "チームで1台のサーバーを共有できますか？",
            a: "更新履歴によると、Customでネットワーク上のサーバーアドレスを指定できます。サーバーの保護はご自身で行ってください。",
          },
          {
            q: "不具合の連絡先は？",
            a: "開発元はsupport@gptlocalhost.comを案内しています。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "GPTLocalhostは頻繁に更新されている、Wordで自分のモデルを使う手段で、無料プランで試せます。支払う前に2点を確認してください。料金ページによると買い切りでも更新とサポートは1年で終わること、そして設定でシステムに証明書が追加されることです。当方は動作確認をしていません。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "GPTLocalhostの[トップページ](https://gptlocalhost.com/)と[Aboutページ](https://gptlocalhost.com/about/)（2026年12月25日確認）",
          "[料金・ダウンロードページ](https://gptlocalhost.com/pricing/)と[返金ポリシー](https://gptlocalhost.com/refund-policy/)（2026年12月25日確認）",
          "[更新履歴](https://gptlocalhost.com/changelog/)と[FAQ](https://gptlocalhost.com/faq/)（2026年12月25日確認）",
          "[Mac App Storeの掲載ページ](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)と[GitHub配布リポジトリ](https://github.com/GPTLocalhost/gptlocalhost-app)（2026年12月25日確認）",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ThunderAIレビュー](/ja/power-local-llm/thunderai-review)：Thunderbirdのメール向けローカル／クラウドAI。",
          "[ONLYOFFICE Docsレビュー](/ja/power-local-llm/onlyoffice-docs-review)：AIプラグイン付きの自己ホスト型オフィス。",
          "[文章・文書アプリ比較](/ja/power-local-llm/local-ai-writing-document-apps-compared)：カテゴリーの解説。",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ。",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "GPTLocalhost评测：终身授权只含一年更新",
    seoTitle: "GPTLocalhost评测：终身授权只含一年更新",
    intro: "GPTLocalhost是一款加载项，把Microsoft Word连接到你自己运行的模型服务器，例如Ollama或LM Studio。本评测依据[官方网站](https://gptlocalhost.com/)、Mac App Store页面和公开发布文件，于2026年12月25日查阅；PromptQuorum未安装或测试过GPTLocalhost。",
    metaDescription: "GPTLocalhost是在Word中使用本地AI的加载项。定价页说明终身授权的更新与支持仅限一年。本文梳理证书步骤、所需环境和需要自行安装的组件，帮助你付款前判断。",
    twitterDescription: "GPTLocalhost评测：在Word中使用本地AI，终身授权包含什么、证书步骤以及你需要自己安装什么。",
    audience: "希望在Word文档中使用本地AI、并需要了解价格条款、证书步骤和自行安装内容的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "GPTLocalhost 评测",
    targetKeywords: [
      "gptlocalhost 评测",
      "gptlocalhost word 加载项",
      "word 本地AI",
      "ollama word 插件",
      "lm studio word",
      "离线 copilot 替代",
      "gptlocalhost 价格",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**GPTLocalhost让Word用上本地AI，但其“终身”授权只包含一年的更新与支持。** **定价页说明授权本身永久有效，但漏洞修复和更新在一年后停止。**",
    quickAnswerTop: {
      zh: {
        question: "付费购买GPTLocalhost前应该知道什么？",
        answer: "你买到的是永久使用权，而不是永久更新。开发者也不提供模型服务器，需要你另行安装。",
        bullets: [
          "更新日志中的版本为1.1.10，日期为2026年12月13日。",
          "下载：Apple Silicon版Mac安装包和Windows安装程序。",
          "免费版无需注册和信用卡。",
          "安装程序会添加本地证书，让Word通过HTTPS连接。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装前须知",
        anchor: "before-you-install",
      },
      {
        label: "什么是GPTLocalhost？",
        anchor: "what-is",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "系统要求",
        anchor: "requirements",
      },
      {
        label: "来源中描述的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "适合谁",
        anchor: "who-should-use",
      },
      {
        label: "我们未能核实的内容",
        anchor: "who-should-not-use",
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "来源",
        anchor: "sources",
      },
      {
        label: "相关阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhost是闭源的Word加载项，把你的文字发送到你选择的模型服务器，可以在本机，也可以在云端。",
          },
          {
            type: "plain-terms",
            text: "在电脑上运行一个模型并安装加载项，就能在Word内起草、改写、总结和翻译。",
          },
        ],
        items: [
          "维护情况：更新日志显示2026年12月13日发布1.1.10，无需过时项目警告。",
          "价格：基础版免费；开发者指南给出一次性$30终身授权。",
          "引擎：不附带；可连接兼容OpenAI的服务器。",
          "云端：可选，使用你自己的API密钥。",
          "平台：Windows和macOS版Word。",
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据厂商页面和公开信息。PromptQuorum没有安装GPTLocalhost，也未检查其网络流量。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**没有放在显眼处的信息：**根据[定价页](https://gptlocalhost.com/pricing/)，终身授权含一年更新与支持。",
          "**已知问题（更新日志称已修复）：**1.0.56处理了macOS因证书有效期过长而拦截加载项的问题。",
          "**需要留意：**设置时要信任一个证书，在Mac上需输入macOS密码。",
          "**版本差距：**[Mac App Store页面](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)显示的是2025年10月24日的1.0.33，比官网直接下载版旧。",
          "**替代方案：**如果想要自己托管的办公编辑器而非Word，请看下面的ONLYOFFICE Docs。",
        ],
      },
      overview: {
        id: "what-is",
        title: "什么是GPTLocalhost？",
        content: [
          "**GPTLocalhost是本地安装的加载项，在Microsoft Word中添加用于写作和编辑的AI面板。** 开发者列出的功能包括起草、改写、扩写和缩写、总结长文档、翻译整篇文档，以及基于多个已打开文档生成内容。",
          "它是独立产品，官网称与微软无关。Mac App Store显示卖家为PatentLM LLC。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**开发者的[下载页](https://gptlocalhost.com/pricing/)提供Mac和Windows安装包，未列出Linux或移动版本。**",
        ],
        columns: [
          "项目",
          "获取方式",
        ],
        rows: [
          {
            "项目": "Mac（Apple Silicon）",
            "获取方式": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            "项目": "Windows",
            "获取方式": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            "项目": "Mac App Store",
            "获取方式": "[旧版1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)，标注免费",
          },
          {
            "项目": "官网",
            "获取方式": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            "项目": "隐私政策",
            "获取方式": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            "项目": "发布文件",
            "获取方式": "[GitHub发布仓库](https://github.com/GPTLocalhost/gptlocalhost-app)，不含源代码",
          },
        ],
        note: "厂商的[OpenRouter指南](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/)给出一次性$30终身授权，含一年支持。定价页还提供月付方案，但本次核查未找到金额。价格不含税，30天内可申请退款。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**需要Microsoft Word、该加载项，以及至少装有一个模型的模型服务器。**",
        ],
        columns: [
          "项目",
          "来源说明",
        ],
        rows: [
          {
            "项目": "Windows版Word",
            "来源说明": "Word 2016及以上",
          },
          {
            "项目": "Mac版Word",
            "来源说明": "Microsoft 365或Word 2019及以上",
          },
          {
            "项目": "模型服务器",
            "来源说明": "不附带；Ollama、LM Studio、llama.cpp、LocalAI等",
          },
          {
            "项目": "证书",
            "来源说明": "安装时加入的自签名本地证书",
          },
          {
            "项目": "硬件",
            "来源说明": "未给出数值，取决于所加载的模型",
          },
        ],
        note: "在Windows上，[证书说明](https://gptlocalhost.com/installing-certificate-on-windows/)要求安装证书颁发机构。FAQ称安装程序还会创建网络共享，以便Word加载该加载项。",
      },
      features: {
        id: "key-features",
        title: "来源中描述的功能",
        content: [
          "**以下内容来自官网和更新日志，均未经测试。**",
        ],
        items: [
          "**统一模型列表。** 本地和云端模型出现在同一下拉菜单。",
          "**自定义服务器。** 自1.1.1起，可让Word指向局域网内兼容OpenAI的服务器，如共享工作站。",
          "**原地替换。** 自1.0.58起，结果可直接替换选中文字，表格内也可以。",
          "**免费版限制。** 定价页显示最大长度20,000字符（上线优惠），高级功能需付费。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**开发者称，使用本地模型时，文档内容在你自己的电脑上处理。** 如果选择云端服务商，你发送的文字会按其条款传给对方。",
          "1.1.6增加了可选的脱敏盾功能，可在发往云端模型前隐藏姓名和你指定的词。Mac App Store标签为“Data Not Collected”，这是开发者的声明，苹果未核实。",
        ],
        callouts: [
          {
            type: "note",
            text: "隐私政策和服务条款通过需要JavaScript的第三方脚本加载，本次纯文本核查无法读取。在依赖隐私承诺前，请在浏览器中阅读。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**已经运行本地服务器的Word用户**，不想把文字复制到其他应用。",
          "**处理不宜上传文档的人**，并能自行核查网络设置。",
          "**偏好一次性付费**且能接受更新有期限的买家。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们未能核实的内容",
        items: [
          "**离线使用。** 首页称本地模型无需账号，FAQ则称加载项在“登录后”可离线工作。我们无法确认免费版适用哪种说法。",
          "**第一年之后的更新。** 未找到续费价格。",
          "**质量和速度。** 取决于模型和硬件，我们没有测量。",
          "**源代码。** GitHub仓库只有发布文件，没有程序本体。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别",
        ],
        rows: [
          {
            "应用": "[ThunderAI](/zh/power-local-llm/thunderai-review)",
            "平台": "Thunderbird",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "面向邮件而非Word文档的AI辅助",
          },
          {
            "应用": "[ONLYOFFICE Docs](/zh/power-local-llm/onlyoffice-docs-review)",
            "平台": "Linux、Windows服务器",
            "价格／许可证": "免费增值／AGPL-3.0",
            "主要区别": "带AI插件的自托管编辑器",
          },
          {
            "应用": "[Linguist](/zh/power-local-llm/linguister-review)",
            "平台": "Chrome、Firefox",
            "价格／许可证": "免费／开源",
            "主要区别": "翻译网页，支持离线选项",
          },
        ],
        note: "更全面的信息见[写作与文档应用对比](/zh/power-local-llm/local-ai-writing-document-apps-compared)。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "GPTLocalhost能替代Microsoft Copilot吗？",
            a: "它能用你选的模型完成起草和编辑，查阅的来源没有提到可访问Microsoft 365组织数据；开发者称两者可同时安装。",
          },
          {
            q: "该配哪个本地模型？",
            a: "它不附带模型。请选择能装进内存的模型，回答质量取决于该选择。",
          },
          {
            q: "团队能共享一台模型服务器吗？",
            a: "更新日志显示可以：Custom选项接受网络中的服务器地址。请自行做好安全防护。",
          },
          {
            q: "在哪里反馈问题？",
            a: "开发者提供的联系地址是support@gptlocalhost.com。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "GPTLocalhost更新频繁，是在Word里使用自有模型的一种方式，免费版可先试用。付款前请确认两点：定价页称即使是终身授权，更新和支持也在一年后结束；设置过程会向系统添加证书。我们没有测试过它。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "GPTLocalhost[首页](https://gptlocalhost.com/)和[About页面](https://gptlocalhost.com/about/)，2026年12月25日查阅。",
          "[定价与下载页](https://gptlocalhost.com/pricing/)和[退款政策](https://gptlocalhost.com/refund-policy/)，2026年12月25日查阅。",
          "[更新日志](https://gptlocalhost.com/changelog/)和[FAQ](https://gptlocalhost.com/faq/)，2026年12月25日查阅。",
          "[Mac App Store页面](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)和[GitHub发布仓库](https://github.com/GPTLocalhost/gptlocalhost-app)，2026年12月25日查阅。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[ThunderAI评测](/zh/power-local-llm/thunderai-review)：面向Thunderbird邮件的本地或云端AI。",
          "[ONLYOFFICE Docs评测](/zh/power-local-llm/onlyoffice-docs-review)：带AI插件的自托管办公套件。",
          "[写作与文档应用对比](/zh/power-local-llm/local-ai-writing-document-apps-compared)：分类指南。",
          "[本地AI应用目录](/zh/directory)：完整的本地AI工具清单。",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة GPTLocalhost: رخصة دائمة وتحديثات لعام واحد",
    seoTitle: "مراجعة GPTLocalhost: رخصة دائمة وتحديثات لعام واحد",
    intro: "GPTLocalhost إضافة تربط Microsoft Word بخادم نماذج تشغّله بنفسك مثل Ollama أو LM Studio. تستند هذه المراجعة إلى [الموقع الرسمي](https://gptlocalhost.com/) وصفحة Mac App Store وملفات الإصدارات المنشورة، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum الإضافة ولم تختبرها.",
    metaDescription: "مراجعة GPTLocalhost، إضافة Word للذكاء الاصطناعي المحلي: صفحة الأسعار تحصر تحديثات الرخصة الدائمة ودعمها بعام واحد. مع تفاصيل الشهادة والإعداد.",
    twitterDescription: "مراجعة GPTLocalhost: ذكاء اصطناعي محلي داخل Word. ما تشمله الرخصة الدائمة وخطوة الشهادة وما يلزمك تثبيته بنفسك.",
    audience: "مستخدمو Word الذين يريدون ذكاءً اصطناعياً محلياً داخل مستنداتهم ويحتاجون إلى معرفة شروط السعر وخطوة الشهادة وما عليهم تثبيته.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة GPTLocalhost",
    targetKeywords: [
      "مراجعة GPTLocalhost",
      "إضافة GPTLocalhost لبرنامج Word",
      "ذكاء اصطناعي محلي في Word",
      "إضافة Ollama لبرنامج Word",
      "LM Studio مع Word",
      "بديل Copilot دون اتصال",
      "سعر GPTLocalhost",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**تجلب GPTLocalhost الذكاء الاصطناعي المحلي إلى Microsoft Word، لكن رخصتها «مدى الحياة» لا تشمل سوى عام واحد من التحديثات والدعم.** **تقول صفحة الأسعار إن الرخصة نفسها دائمة، غير أن إصلاحات الأخطاء والتحديثات تتوقف بعد ذلك العام.**",
    quickAnswerTop: {
      ar: {
        question: "ما الذي ينبغي معرفته قبل الدفع مقابل GPTLocalhost؟",
        answer: "تشتري حق استخدام دائماً لا تحديثات دائمة. كما لا يوفر المطوّر خادم نماذج، فعليك تثبيته بشكل منفصل.",
        bullets: [
          "الإصدار 1.1.10 المؤرخ 13 ديسمبر 2026 في سجل التغييرات.",
          "التنزيلات: نسخة Mac لمعالجات Apple Silicon ومثبّت Windows.",
          "خطة مجانية دون تسجيل أو بطاقة ائتمان.",
          "يضيف المثبّت شهادة محلية ليتصل Word عبر HTTPS.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install",
      },
      {
        label: "ما هي GPTLocalhost؟",
        anchor: "what-is",
      },
      {
        label: "الحصول عليها",
        anchor: "get-it",
      },
      {
        label: "المتطلبات",
        anchor: "requirements",
      },
      {
        label: "الميزات كما تصفها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "لمن تناسب",
        anchor: "who-should-use",
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhost إضافة Word مغلقة المصدر ترسل نصك إلى خادم نماذج تختاره، على جهازك أو في السحابة.",
          },
          {
            type: "plain-terms",
            text: "تشغّل نموذجاً على جهازك وتثبّت الإضافة، فتكتب وتعيد الصياغة وتلخّص وتترجم دون مغادرة Word.",
          },
        ],
        items: [
          "الصيانة: يُدرج سجل التغييرات الإصدار 1.1.10 بتاريخ 13 ديسمبر 2026، فلا حاجة إلى تحذير مشروع متوقف.",
          "السعر: خطة أساسية مجانية؛ ودليل المطوّر يذكر رخصة دائمة بدفعة واحدة قدرها $30.",
          "المحرك: غير مرفق؛ تعمل مع خوادم متوافقة مع OpenAI.",
          "السحابة: اختيارية بمفتاح API الخاص بك.",
          "المنصات: Word على Windows وmacOS.",
        ],
        callouts: [
          {
            type: "note",
            text: "تعتمد هذه المراجعة على صفحات الشركة المطوّرة والإدراجات العامة. لم تثبّت PromptQuorum الإضافة ولم تفحص اتصالاتها الشبكية.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**ما لا يظهر في الواجهة:** بحسب [صفحة الأسعار](https://gptlocalhost.com/pricing/)، تشمل الرخصة الدائمة عاماً واحداً من التحديثات والدعم.",
          "**مشكلة معروفة أُصلحت بحسب السجل:** عالج الإصدار 1.0.56 حظر macOS للإضافة بسبب مدة صلاحية الشهادة.",
          "**سبب للحذر:** يطلب الإعداد الوثوق بشهادة، وعلى Mac بكلمة مرور macOS.",
          "**فارق الإصدارات:** أظهرت [صفحة Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) الإصدار 1.0.33 المؤرخ 24 أكتوبر 2025، وهو أقدم من التنزيل المباشر.",
          "**بديل:** إن أردت محرر مكتب تستضيفه بنفسك بدلاً من Word، فانظر ONLYOFFICE Docs أدناه.",
        ],
      },
      overview: {
        id: "what-is",
        title: "ما هي GPTLocalhost؟",
        content: [
          "**GPTLocalhost إضافة تُثبَّت محلياً وتضيف إلى Microsoft Word لوحة ذكاء اصطناعي للكتابة والتحرير.** يذكر المطوّر صياغة المسودات وإعادة الكتابة والتوسيع والاختصار وتلخيص المستندات الطويلة وترجمة مستندات كاملة وتوليد محتوى من عدة مستندات مفتوحة.",
          "وهي منتج مستقل لا صلة له بمايكروسوفت بحسب موقعه. ويذكر Mac App Store أن البائع هو PatentLM LLC.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليها",
        content: [
          "**تقدّم [صفحة التنزيل](https://gptlocalhost.com/pricing/) مثبّتين لنظامي Mac وWindows، ولا تظهر نسخة لـLinux أو للأجهزة المحمولة.**",
        ],
        columns: [
          "الخيار",
          "طريقة الحصول",
        ],
        rows: [
          {
            "الخيار": "Mac (Apple Silicon)",
            "طريقة الحصول": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            "الخيار": "Mac App Store",
            "طريقة الحصول": "[إصدار أقدم 1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)، مُدرج كمجاني",
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            "الخيار": "ملفات الإصدارات",
            "طريقة الحصول": "[مستودع الإصدارات على GitHub](https://github.com/GPTLocalhost/gptlocalhost-app)، دون شيفرة مصدرية",
          },
        ],
        note: "يذكر [دليل OpenRouter](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/) الصادر عن الشركة رخصة دائمة بدفعة واحدة قدرها $30 مع عام من الدعم. وتعرض صفحة الأسعار خطة شهرية أيضاً لم نجد مبلغها. الأسعار دون ضرائب، ومهلة الاسترداد 30 يوماً.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**تحتاج إلى Microsoft Word والإضافة وخادم نماذج فيه نموذج واحد على الأقل.**",
        ],
        columns: [
          "البند",
          "ما تقوله المصادر",
        ],
        rows: [
          {
            "البند": "Word على Windows",
            "ما تقوله المصادر": "Word 2016 أو أحدث",
          },
          {
            "البند": "Word على Mac",
            "ما تقوله المصادر": "Microsoft 365 أو Word 2019 أو أحدث",
          },
          {
            "البند": "خادم النماذج",
            "ما تقوله المصادر": "غير مرفق؛ Ollama وLM Studio وllama.cpp وLocalAI وغيرها",
          },
          {
            "البند": "الشهادة",
            "ما تقوله المصادر": "شهادة محلية ذاتية التوقيع تُثبَّت أثناء الإعداد",
          },
          {
            "البند": "العتاد",
            "ما تقوله المصادر": "لا رقم محدد؛ يعتمد على النموذج المحمّل",
          },
        ],
        note: "على Windows تطلب [تعليمات الشهادة](https://gptlocalhost.com/installing-certificate-on-windows/) تثبيت سلطة تصديق. وتقول صفحة الأسئلة إن المثبّت ينشئ أيضاً مشاركة شبكية كي يحمّل Word الإضافة.",
      },
      features: {
        id: "key-features",
        title: "الميزات كما تصفها المصادر",
        content: [
          "**هذه النقاط مأخوذة من الموقع وسجل التغييرات، ولم يُختبر أي منها.**",
        ],
        items: [
          "**قائمة نماذج واحدة.** تظهر النماذج المحلية والسحابية في القائمة نفسها.",
          "**خادم مخصص.** منذ 1.1.1 يمكن توجيه Word إلى خادم متوافق مع OpenAI على شبكتك، مثل محطة عمل مشتركة.",
          "**استبدال في الموضع.** منذ 1.0.58 يمكن للنتيجة أن تحل محل النص المحدد، حتى داخل الجداول.",
          "**حد الخطة المجانية.** تعرض صفحة الأسعار حداً أقصى للطول قدره 20,000 حرف ضمن عرض الإطلاق؛ والميزات المتقدمة مدفوعة.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول المطوّر إن محتوى المستند يُعالَج على جهازك عند استخدام نموذج محلي.** وإذا اخترت مزوّداً سحابياً، ينتقل النص المرسل إليه وفق شروطه.",
          "أضاف الإصدار 1.1.6 درع حجب اختيارياً يخفي الأسماء والكلمات التي تحددها قبل إرسالها إلى نموذج سحابي. وتقول بطاقة Mac App Store «Data Not Collected»، وهو تصريح من المطوّر لم تتحقق منه Apple.",
        ],
        callouts: [
          {
            type: "note",
            text: "تُحمَّل سياسة الخصوصية والشروط عبر سكربت خارجي يتطلب JavaScript، فلم يتمكن فحصنا النصي من قراءتها. اقرأها في متصفحك قبل الاعتماد على وعود الخصوصية.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن تناسب",
        items: [
          "**مستخدمو Word الذين يشغّلون خادماً محلياً** ويريدون المساعدة دون نسخ النص إلى تطبيق آخر.",
          "**من يتعامل مع مستندات لا ينبغي رفعها** ويستطيع فحص إعداد شبكته.",
          "**من يفضّل الدفع مرة واحدة** ويقبل بتحديثات محدودة المدة.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**العمل دون اتصال.** تقول الصفحة الرئيسية إن النماذج المحلية لا تتطلب حساباً، بينما تقول صفحة الأسئلة إن الإضافة تعمل دون اتصال «بعد تسجيل الدخول». لم نستطع حسم ما ينطبق على الخطة المجانية.",
          "**التحديثات بعد العام الأول.** لم نجد سعراً للتجديد.",
          "**الجودة والسرعة.** تعتمدان على النموذج والعتاد ولم نقِس شيئاً.",
          "**الشيفرة المصدرية.** يحوي مستودع GitHub ملفات الإصدارات لا البرنامج.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفارق الأساسي",
        ],
        rows: [
          {
            "التطبيق": "[ThunderAI](/ar/power-local-llm/thunderai-review)",
            "المنصات": "Thunderbird",
            "السعر / الرخصة": "مجاني / GPL-3.0",
            "الفارق الأساسي": "مساعدة في البريد لا في مستندات Word",
          },
          {
            "التطبيق": "[ONLYOFFICE Docs](/ar/power-local-llm/onlyoffice-docs-review)",
            "المنصات": "خادم Linux وWindows",
            "السعر / الرخصة": "Freemium / AGPL-3.0",
            "الفارق الأساسي": "محررات ذاتية الاستضافة مع إضافة ذكاء اصطناعي",
          },
          {
            "التطبيق": "[Linguist](/ar/power-local-llm/linguister-review)",
            "المنصات": "Chrome وFirefox",
            "السعر / الرخصة": "مجاني / مفتوح المصدر",
            "الفارق الأساسي": "يترجم صفحات الويب مع خيار دون اتصال",
          },
        ],
        note: "لنظرة أوسع راجع [مقارنة تطبيقات الكتابة والمستندات](/ar/power-local-llm/local-ai-writing-document-apps-compared).",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل تحل GPTLocalhost محل Microsoft Copilot؟",
            a: "تغطي الصياغة والتحرير بالنماذج التي تختارها، ولا تذكر المصادر التي قرأناها أي وصول إلى بيانات مؤسستك في Microsoft 365؛ ويقول المطوّر إنه يمكن إبقاء الاثنين مثبتين.",
          },
          {
            q: "أي نموذج محلي أستخدم؟",
            a: "لا يأتي معها أي نموذج. اختر ما يتسع في ذاكرة جهازك، فجودة الإجابات تتبع ذلك.",
          },
          {
            q: "هل يمكن لفريق مشاركة خادم واحد؟",
            a: "بحسب السجل نعم: يقبل خيار Custom عنوان خادم على الشبكة. أمّن الخادم بنفسك.",
          },
          {
            q: "أين أبلغ عن المشكلات؟",
            a: "يذكر المطوّر العنوان support@gptlocalhost.com للتواصل.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "GPTLocalhost طريقة تُحدَّث بانتظام لاستخدام نماذجك داخل Word، مع خطة مجانية للتجربة. تحقق من أمرين قبل الدفع: بحسب صفحة الأسعار تنتهي التحديثات والدعم بعد عام حتى مع الرخصة الدائمة، ويضيف الإعداد شهادة إلى نظامك. لم نختبرها.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية](https://gptlocalhost.com/) و[صفحة About](https://gptlocalhost.com/about/) لموقع GPTLocalhost، اطلعنا عليهما في 25 ديسمبر 2026.",
          "[صفحة الأسعار والتنزيل](https://gptlocalhost.com/pricing/) و[سياسة الاسترداد](https://gptlocalhost.com/refund-policy/)، في 25 ديسمبر 2026.",
          "[سجل التغييرات](https://gptlocalhost.com/changelog/) و[الأسئلة الشائعة](https://gptlocalhost.com/faq/)، في 25 ديسمبر 2026.",
          "[صفحة Mac App Store](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12) و[مستودع الإصدارات على GitHub](https://github.com/GPTLocalhost/gptlocalhost-app)، في 25 ديسمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة ThunderAI](/ar/power-local-llm/thunderai-review): ذكاء اصطناعي محلي أو سحابي لبريد Thunderbird.",
          "[مراجعة ONLYOFFICE Docs](/ar/power-local-llm/onlyoffice-docs-review): مجموعة مكتبية ذاتية الاستضافة مع إضافة ذكاء اصطناعي.",
          "[مقارنة تطبيقات الكتابة](/ar/power-local-llm/local-ai-writing-document-apps-compared): دليل الفئة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "GPTLocalhost 리뷰: 평생 라이선스, 업데이트는 1년",
    seoTitle: "GPTLocalhost 리뷰: 평생 라이선스, 업데이트는 1년",
    intro: "GPTLocalhost는 Microsoft Word를 Ollama나 LM Studio처럼 직접 실행하는 모델 서버에 연결하는 추가 기능입니다. 이 리뷰는 [공식 웹사이트](https://gptlocalhost.com/), Mac App Store 페이지, 공개 배포 파일을 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 설치하거나 시험하지 않았습니다.",
    metaDescription: "GPTLocalhost는 Word에서 로컬 AI를 쓰는 추가 기능입니다. 요금 페이지는 평생 라이선스의 업데이트와 지원을 1년으로 제한합니다. 인증서와 설치 조건도 정리합니다.",
    twitterDescription: "GPTLocalhost 리뷰: Word 안의 로컬 AI. 평생 라이선스의 범위, 인증서 단계, 직접 설치해야 하는 항목을 정리합니다.",
    audience: "Word 문서 안에서 로컬 AI를 쓰고 싶고 가격 조건, 인증서 단계, 직접 설치할 항목을 알아야 하는 사용자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "GPTLocalhost 리뷰",
    targetKeywords: [
      "gptlocalhost 리뷰",
      "gptlocalhost 워드 추가 기능",
      "워드 로컬 AI",
      "ollama 워드 연동",
      "lm studio 워드",
      "오프라인 copilot 대안",
      "gptlocalhost 가격",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Windows PC",
      "Apple Silicon",
    ],
    leadAnswerBlock: "**GPTLocalhost는 Word에 로컬 AI를 더하지만, \"평생\" 라이선스의 업데이트와 지원은 1년뿐입니다.** **요금 페이지에 따르면 사용 권한은 영구적이지만 버그 수정과 업데이트는 1년 후 중단됩니다.**",
    quickAnswerTop: {
      ko: {
        question: "GPTLocalhost 결제 전에 알아야 할 것은?",
        answer: "영구 사용 권한을 사는 것이지 영구 업데이트를 사는 것은 아닙니다. 모델 서버도 제공하지 않으므로 따로 설치해야 합니다.",
        bullets: [
          "변경 기록의 최신 버전은 2026년 12월 13일자 1.1.10입니다.",
          "다운로드: Apple Silicon용 Mac 버전과 Windows 설치 파일.",
          "가입과 신용카드 없이 쓰는 무료 등급이 있습니다.",
          "Word가 HTTPS로 연결하도록 설치 프로그램이 로컬 인증서를 추가합니다.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "GPTLocalhost란?",
        anchor: "what-is",
      },
      {
        label: "다운로드",
        anchor: "get-it",
      },
      {
        label: "요구 사항",
        anchor: "requirements",
      },
      {
        label: "자료에 소개된 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "추천 대상",
        anchor: "who-should-use",
      },
      {
        label: "확인하지 못한 점",
        anchor: "who-should-not-use",
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "총평",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "GPTLocalhost는 선택한 모델 서버(내 컴퓨터 또는 클라우드)로 글을 보내는 비공개 소스 Word 추가 기능입니다.",
          },
          {
            type: "plain-terms",
            text: "컴퓨터에서 모델을 실행하고 추가 기능을 설치하면 Word를 벗어나지 않고 초안 작성, 고쳐 쓰기, 요약, 번역을 할 수 있습니다.",
          },
        ],
        items: [
          "유지 관리: 변경 기록에 2026년 12월 13일 1.1.10이 있어 방치 경고는 해당하지 않습니다.",
          "가격: 기본 등급 무료. 개발사 가이드는 일회성 $30 평생 라이선스를 제시합니다.",
          "엔진: 포함되지 않으며 OpenAI 호환 서버와 작동합니다.",
          "클라우드: 본인 API 키로 선택적으로 사용합니다.",
          "플랫폼: Windows와 macOS의 Word.",
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 개발사 페이지와 공개 정보를 바탕으로 합니다. PromptQuorum은 GPTLocalhost를 설치하지 않았고 네트워크 통신도 확인하지 않았습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**눈에 띄지 않는 내용:** [요금 페이지](https://gptlocalhost.com/pricing/)에 따르면 평생 라이선스에는 1년의 업데이트와 지원이 포함됩니다.",
          "**알려진 문제(변경 기록상 수정됨):** 1.0.56은 인증서 유효 기간 때문에 macOS가 추가 기능을 차단하던 문제를 처리했습니다.",
          "**주의할 점:** 설정 중 인증서를 신뢰해야 하며 Mac에서는 macOS 암호를 입력합니다.",
          "**버전 차이:** [Mac App Store 페이지](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)의 버전은 2025년 10월 24일자 1.0.33으로 직접 다운로드보다 오래됐습니다.",
          "**대안:** Word 대신 직접 호스팅하는 오피스 편집기를 원하면 아래 ONLYOFFICE Docs를 보세요.",
        ],
      },
      overview: {
        id: "what-is",
        title: "GPTLocalhost란?",
        content: [
          "**GPTLocalhost는 로컬에 설치하는 추가 기능으로, Microsoft Word 안에 글쓰기와 편집용 AI 패널을 더합니다.** 개발사는 초안 작성, 고쳐 쓰기, 늘리기와 줄이기, 긴 문서 요약, 문서 전체 번역, 열려 있는 여러 문서를 활용한 생성을 소개합니다.",
          "독립 제품이며 웹사이트에 따르면 Microsoft와 무관합니다. Mac App Store에는 판매자가 PatentLM LLC로 표시됩니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**개발사의 [다운로드 페이지](https://gptlocalhost.com/pricing/)는 Mac과 Windows 설치 파일을 제공하며 Linux나 모바일 버전은 나와 있지 않습니다.**",
        ],
        columns: [
          "항목",
          "받는 방법",
        ],
        rows: [
          {
            "항목": "Mac (Apple Silicon)",
            "받는 방법": "[GPTLocalhost-1.1.10-arm64.dmg](https://gptlocalhost.com/pricing/)",
          },
          {
            "항목": "Windows",
            "받는 방법": "[GPTLocalhost-Setup-1.1.10.exe](https://gptlocalhost.com/pricing/)",
          },
          {
            "항목": "Mac App Store",
            "받는 방법": "[이전 버전 1.0.33](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12), 무료 표시",
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[gptlocalhost.com](https://gptlocalhost.com/)",
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[gptlocalhost.com/privacy-policy](https://gptlocalhost.com/privacy-policy/)",
          },
          {
            "항목": "배포 파일",
            "받는 방법": "[GitHub 배포 저장소](https://github.com/GPTLocalhost/gptlocalhost-app), 소스 코드 없음",
          },
        ],
        note: "개발사의 [OpenRouter 가이드](https://gptlocalhost.com/hybrid-llms-in-microsoft-word/hybrid-ai-in-word-openrouter-free-models/)는 1년 지원을 포함한 일회성 $30 평생 라이선스를 제시합니다. 요금 페이지에는 월간 요금제도 있으나 금액은 찾지 못했습니다. 세금 별도이며 환불 기간은 30일입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Microsoft Word, 추가 기능, 그리고 모델이 하나 이상 있는 모델 서버가 필요합니다.**",
        ],
        columns: [
          "항목",
          "자료의 설명",
        ],
        rows: [
          {
            "항목": "Windows의 Word",
            "자료의 설명": "Word 2016 이상",
          },
          {
            "항목": "Mac의 Word",
            "자료의 설명": "Microsoft 365 또는 Word 2019 이상",
          },
          {
            "항목": "모델 서버",
            "자료의 설명": "미포함. Ollama, LM Studio, llama.cpp, LocalAI 등",
          },
          {
            "항목": "인증서",
            "자료의 설명": "설치 중 추가되는 자체 서명 로컬 인증서",
          },
          {
            "항목": "하드웨어",
            "자료의 설명": "수치 없음. 불러오는 모델에 따라 다름",
          },
        ],
        note: "Windows의 [인증서 안내](https://gptlocalhost.com/installing-certificate-on-windows/)는 인증 기관 설치를 요구합니다. FAQ에 따르면 Word가 추가 기능을 불러올 수 있도록 네트워크 공유도 만듭니다.",
      },
      features: {
        id: "key-features",
        title: "자료에 소개된 기능",
        content: [
          "**아래 내용은 웹사이트와 변경 기록에서 가져온 것이며 시험하지 않았습니다.**",
        ],
        items: [
          "**하나의 모델 목록.** 로컬 모델과 클라우드 모델이 같은 메뉴에 표시됩니다.",
          "**사용자 지정 서버.** 1.1.1부터 공유 워크스테이션처럼 네트워크의 OpenAI 호환 서버를 지정할 수 있습니다.",
          "**제자리 바꾸기.** 1.0.58부터 결과가 선택한 글을 대체하며 표 안에서도 됩니다.",
          "**무료 등급 제한.** 요금 페이지는 출시 프로모션으로 최대 길이 20,000자를 표시하며 고급 기능은 유료입니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개발사는 로컬 모델을 쓰면 문서 내용이 내 컴퓨터에서 처리된다고 설명합니다.** 클라우드 제공업체를 선택하면 보낸 글은 해당 업체의 약관에 따라 전달됩니다.",
          "1.1.6은 클라우드 모델로 보내기 전에 이름과 지정한 단어를 가리는 선택형 가림 기능을 추가했습니다. Mac App Store 표시는 \"Data Not Collected\"이며 이는 개발자의 신고로 Apple이 검증하지 않았습니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "개인정보처리방침과 약관은 JavaScript가 필요한 외부 스크립트로 불러와져 텍스트만 확인한 저희는 읽지 못했습니다. 개인정보 약속을 믿기 전에 브라우저에서 직접 읽으세요.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**이미 로컬 서버를 쓰는 Word 사용자**로, 다른 앱에 복사하지 않고 AI 도움을 원하는 분.",
          "**업로드하면 안 되는 문서를 다루고** 네트워크 설정을 직접 확인할 수 있는 분.",
          "**일회성 결제를 선호하고** 업데이트 기한을 받아들이는 분.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 점",
        items: [
          "**오프라인 사용.** 홈페이지는 로컬 모델에 계정이 필요 없다고 하지만 FAQ는 \"로그인 후\" 오프라인으로 작동한다고 합니다. 무료 등급에 어느 쪽이 적용되는지 확인하지 못했습니다.",
          "**1년 이후 업데이트.** 갱신 가격을 찾지 못했습니다.",
          "**품질과 속도.** 모델과 하드웨어에 따라 다르며 측정하지 않았습니다.",
          "**소스 코드.** GitHub 저장소에는 프로그램이 아닌 배포 파일만 있습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이",
        ],
        rows: [
          {
            "앱": "[ThunderAI](/ko/power-local-llm/thunderai-review)",
            "플랫폼": "Thunderbird",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "핵심 차이": "Word 문서가 아닌 이메일용 AI",
          },
          {
            "앱": "[ONLYOFFICE Docs](/ko/power-local-llm/onlyoffice-docs-review)",
            "플랫폼": "Linux, Windows 서버",
            "가격 / 라이선스": "프리미엄 / AGPL-3.0",
            "핵심 차이": "AI 플러그인이 있는 자체 호스팅 편집기",
          },
          {
            "앱": "[Linguist](/ko/power-local-llm/linguister-review)",
            "플랫폼": "Chrome, Firefox",
            "가격 / 라이선스": "무료 / 오픈 소스",
            "핵심 차이": "웹 페이지 번역, 오프라인 옵션",
          },
        ],
        note: "전체 비교는 [글쓰기·문서 앱 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared)를 보세요.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "GPTLocalhost가 Microsoft Copilot을 대신하나요?",
            a: "선택한 모델로 초안 작성과 편집은 가능합니다. 확인한 자료에는 Microsoft 365 조직 데이터 접근에 관한 설명이 없으며 개발사는 둘 다 설치해 둘 수 있다고 설명합니다.",
          },
          {
            q: "어떤 로컬 모델을 써야 하나요?",
            a: "모델은 포함되지 않습니다. 메모리에 맞는 모델을 고르세요. 답변 품질은 그 선택에 달려 있습니다.",
          },
          {
            q: "팀이 서버 하나를 함께 쓸 수 있나요?",
            a: "변경 기록에 따르면 Custom 옵션에 네트워크 서버 주소를 입력할 수 있습니다. 서버 보안은 직접 관리하세요.",
          },
          {
            q: "문제는 어디에 알리나요?",
            a: "개발사는 support@gptlocalhost.com을 연락처로 안내합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "GPTLocalhost는 자주 업데이트되는 Word용 자체 모델 활용 도구이며 무료 등급으로 먼저 써 볼 수 있습니다. 결제 전에 두 가지를 확인하세요. 요금 페이지에 따르면 평생 라이선스도 업데이트와 지원은 1년 후 끝나고, 설정 과정에서 시스템에 인증서가 추가됩니다. 저희는 시험하지 않았습니다.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "GPTLocalhost [홈페이지](https://gptlocalhost.com/)와 [About 페이지](https://gptlocalhost.com/about/), 2026년 12월 25일 확인.",
          "[요금·다운로드 페이지](https://gptlocalhost.com/pricing/)와 [환불 정책](https://gptlocalhost.com/refund-policy/), 2026년 12월 25일 확인.",
          "[변경 기록](https://gptlocalhost.com/changelog/)과 [FAQ](https://gptlocalhost.com/faq/), 2026년 12월 25일 확인.",
          "[Mac App Store 페이지](https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12)와 [GitHub 배포 저장소](https://github.com/GPTLocalhost/gptlocalhost-app), 2026년 12월 25일 확인.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[ThunderAI 리뷰](/ko/power-local-llm/thunderai-review): Thunderbird 이메일용 로컬·클라우드 AI.",
          "[ONLYOFFICE Docs 리뷰](/ko/power-local-llm/onlyoffice-docs-review): AI 플러그인이 있는 자체 호스팅 오피스.",
          "[글쓰기 앱 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 카테고리 안내.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
