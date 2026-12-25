// YouCoded Review: Open-Source AI Assistant App, but Local Models Do Not Run on Android
// Slug: youcoded-review
// Companion to: hermes-desktop-review, cowork-os-review, aionui-review
// Sources (all read 2026-12-25, no hands-on testing): youcoded.ai (robots.txt allows all except /site/), youcoded.ai/privacy.html and security.html, the itsdestin/youcoded GitHub repository
// (README, CHANGELOG, PRIVACY, TERMS, docs/engine-dependencies.md, curated-models.json) and the v1.3.6 release page (14 December 2026; newest commit on master 25 December 2026).
// HQ US: privacy policy and terms name Destin's Adventures, LLC, Arizona, United States; governing law State of Arizona. No imprint page exists.
// The app is free; no prices are published, so non-EN blocks carry no currency figures. No pictures (owner rule 2026-12-25): no heroImage in any block.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://youcoded.ai/",
    nugget: {
      angle: "local models do not run on Android",
      fact: "The 1.3.5 changelog lists as a known issue that Assistant settings shows the Local models page on Android, but local models do not run on phones.",
      sourceUrl: "https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md",
      readDate: "2026-12-25",
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "YouCoded Review: Open-Source AI Assistant, but Local Models Do Not Run on Android",
    seoTitle: "YouCoded Review: Local Models Do Not Run on Android",
    intro: "YouCoded is a free, MIT-licensed assistant app for Windows, macOS, Linux and Android that can run on your own Claude or ChatGPT plan, on other providers or on a downloaded local model. This review reflects the official site, the project's README, changelog, privacy policy and terms, and the v1.3.6 release, checked on 25 December 2026; PromptQuorum has not installed or tested YouCoded.",
    metaDescription: "YouCoded is a free open-source AI assistant app for desktop and Android. Local models run on desktop, not on Android. Needs, privacy statements and limits.",
    twitterDescription: "YouCoded review: free open-source AI assistant for desktop and Android. Local models run on desktop but not on Android. What it needs and what is unverified.",
    audience: "Readers considering an open-source AI assistant app who want to know which models it can use, where local models work and do not, what it sends out by default and which of its safety and privacy claims the sources leave unconfirmed.",
    readTime: "7 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "YouCoded review",
    targetKeywords: [
      "youcoded review",
      "youcoded local models",
      "open source ai assistant app",
      "youcoded android",
      "youcoded claude chatgpt plan",
      "ai assistant app with local models",
      "youcoded privacy",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded (version 1.3.6) is a free, open-source assistant app that works with Claude, ChatGPT, other providers or a downloaded local model.** **Per its own changelog, local models do not run on Android phones, so the offline option applies to the desktop apps only.**",
    quickAnswerTop: {
      en: {
        question: "Does YouCoded run local models on every platform?",
        answer: "No. The desktop apps can run downloaded open models through a bundled llama.cpp engine, but the changelog lists as a known issue that local models do not run on Android phones. On a phone the models therefore come from a cloud provider.",
        bullets: [
          "Free under the MIT licence; the code is public.",
          "Models: Claude through the Claude Code CLI, ChatGPT through a sign-in, other providers, OpenRouter or API keys, or a local model.",
          "The app asks before it acts; the maker says a full-auto mode lets it act without asking.",
          "A once-a-day usage count is on by default and can be turned off, according to the privacy policy.",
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
        label: "Before You Install YouCoded",
        anchor: "before-you-install",
      },
      {
        label: "What Is YouCoded?",
        anchor: "what-is-youcoded",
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
        label: "Features Confirmed by the Sources",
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
            text: "YouCoded is a free, open-source AI assistant app for desktop and Android that can use your own Claude or ChatGPT plan, other providers or a downloaded local model.",
          },
          {
            type: "plain-terms",
            text: "You install the app, pick a model source and ask the assistant to work with your files, documents and pages; the maker says it asks before it takes actions.",
          },
        ],
        items: [
          "Maintenance: the newest release, version 1.3.6, is from 14 December 2026 and the newest code change on the master branch is from 25 December 2026, so no stale-project warning applies.",
          "Models: Claude, ChatGPT, other providers, OpenRouter, API keys, or a bundled llama.cpp engine with downloaded open models; local models do not run on Android.",
          "Platforms: Windows, macOS, Linux and Android; the iPhone app is a TestFlight beta.",
          "Licence: MIT for YouCoded's own code.",
          "Maker: Destin's Adventures, LLC, Arizona, United States, named in the privacy policy and terms; the site calls it a one-person project.",
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the YouCoded site, repository, changelog, privacy policy, terms and release page, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked YouCoded, so speed, answer quality and the safety of its actions are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install YouCoded",
        content: "**YouCoded's local-model option works on desktop only, and the app can act on your files, so check the model route and the permission mode before you rely on it.**",
        items: [
          "What the headline does not say: the [1.3.5 changelog](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) lists as a known issue that the Local models page shows on Android but local models do not run on phones, and the site names no minimum memory or disk for local models.",
          "Known limits: the maker describes it as a one-person project, the [security page](https://youcoded.ai/security.html) calls it hobbyist scale, the iPhone app is a TestFlight beta, and the maker's Windows instructions tell you to click through a SmartScreen warning (\"More info\", then \"Run anyway\").",
          "Be careful: the assistant can act on files and a browser; it asks before it acts, but the maker's FAQ says a full-auto mode lets it act without asking. Claude and ChatGPT are used on your own plan, and the [terms](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) tell you to follow each provider's rules.",
          "Alternatives: [Hermes One](/power-local-llm/hermes-desktop-review), [CoWork OS](/power-local-llm/cowork-os-review) or [AionUi](/power-local-llm/aionui-review), other desktop assistant apps.",
          "What this page adds: the local-versus-cloud split in one place and the Android limit that the homepage does not mention.",
        ],
        note: "Read on 25 December 2026; PromptQuorum has not installed or tested YouCoded.",
      },
      overview: {
        id: "what-is-youcoded",
        title: "What Is YouCoded?",
        content: [
          "**YouCoded is an AI assistant app that can work with your files, search the web, read and write documents and build pages and themes you describe to it.** Per the README it is a free, open-source \"everything app\" for Windows, macOS, Linux and Android, with browser access through remote access and an iPhone app in beta. It is published by Destin's Adventures, LLC at [youcoded.ai](https://youcoded.ai), with the code at [itsdestin/youcoded](https://github.com/itsdestin/youcoded).",
          "For local models the app bundles a llama.cpp engine (build b13146 in the 1.3.5 notes) and offers a curated list of open models from the Qwen, Gemma and GPT-OSS families, from 2B to 122B parameters; a fit badge shows the memory a model needs against what the computer has. Cloud routes are Claude through the Claude Code CLI, ChatGPT through a sign-in, Google Antigravity, OpenRouter and API keys.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**YouCoded is a free download from youcoded.ai or the GitHub releases page, with one build per platform.**",
        ],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: "Windows",
            "How to get it": "YouCoded-Installer-1.3.6.exe on the [release page](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); Windows may show a SmartScreen warning",
          },
          {
            Option: "macOS",
            "How to get it": "Two .dmg files (Apple Silicon and Intel) on the [release page](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            Option: "Linux",
            "How to get it": ".AppImage, .deb, .rpm and .pacman packages on the [release page](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            Option: "Android",
            "How to get it": "YouCoded-1.3.6.apk on the [release page](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); local models do not run on phones",
          },
          {
            Option: "iPhone",
            "How to get it": "TestFlight beta; the README says iOS and iPadOS are in exploration",
          },
          {
            Option: "Price",
            "How to get it": "Free",
          },
          {
            Option: "Website",
            "How to get it": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded) (MIT)",
          },
        ],
        note: "Version reviewed: 1.3.6, released on 14 December 2026 per the GitHub release page. The newest code change on the master branch is from 25 December 2026; it may not be in that release. File names are as listed on the release page.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**YouCoded publishes no minimum memory or disk for local models, so the model you pick sets what your computer needs.**",
        ],
        columns: ["Item", "What the sources say"],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Windows, macOS (Apple Silicon and Intel), Linux, Android",
          },
          {
            Item: "Local models",
            "What the sources say": "Desktop only; the fit badge shows the memory a model needs against your computer",
          },
          {
            Item: "Local models on Android",
            "What the sources say": "Do not run; listed as a known issue in the 1.3.5 changelog",
          },
          {
            Item: "Memory and disk",
            "What the sources say": "No minimum published; depends on the model, which ranges from 2B to 122B parameters",
          },
          {
            Item: "Cloud models",
            "What the sources say": "Your own Claude or ChatGPT plan, an OpenRouter account or an API key",
          },
          {
            Item: "GitHub account",
            "What the sources say": "The homepage lists a free account as needed for sync and the marketplace; the install dialog calls sign-in optional",
          },
          {
            Item: "Internet",
            "What the sources say": "Needed for cloud models, model downloads and updates",
          },
        ],
        note: "The sources give no speed figures for any model. Whether a given model fits is shown by the app itself and was not checked by PromptQuorum.",
      },
      features: {
        id: "key-features",
        title: "Features Confirmed by the Sources",
        content: [
          "**Every item below comes from the YouCoded site, README or changelog; none has been tested.**",
        ],
        items: [
          "**Model choice.** The site says you can switch models mid-conversation between Claude, ChatGPT, Google Antigravity, OpenRouter models and local models.",
          "**Local models.** A bundled llama.cpp engine runs downloaded open models on your computer; the site says YouCoded can run entirely offline with no external connections.",
          "**Permission prompts.** The maker says nothing happens without permission, permission modes set how much it may do on its own, and standing permissions are listed on one screen where you can revoke them.",
          "**Files and Office.** Attach a spreadsheet or document and the assistant works on it in a side panel; the README lists Word, Excel and PowerPoint editing and a browser the assistant can use with your permission on desktop.",
          "**Pages, themes and skills.** You describe a page, theme or skill and the app builds it; a community marketplace shares them.",
          "**Sync and remote access.** Sync across devices goes through your own private GitHub, and a desktop session can be reached from a browser through Tailscale.",
          "**Games.** Chess, Connect Four, Flappy and 2048 are built in to play while it works.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**According to the privacy policy, YouCoded sends a once-a-day usage count by default: a hashed device code, the app version and platform, plus country and region from the IP address; it can be turned off, and the iPhone app sends none.** The site adds that YouCoded collects no personal data apart from a count of active users.",
          "Cloud models receive your prompts and attachments under their own providers' policies. The privacy policy and terms name Destin's Adventures, LLC, Arizona, United States, as the company, with Arizona governing law.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements, not audit results. PromptQuorum has not inspected the app's network traffic or source code for them.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Desktop users who want one open-source assistant** that can use their own Claude or ChatGPT plan, other providers or a downloaded local model.",
          "**People who want an offline option on a desktop** and are willing to download a model that fits their memory.",
          "**Readers who accept a one-person project** and a Windows SmartScreen warning.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**Local models on phones.** The changelog says they do not run on Android.",
          "**Speed and answer quality.** PromptQuorum ran no model, and the sources give no figures.",
          "**Hardware needs.** No minimum memory or disk is published for local models.",
          "**Safety of actions.** How reliably the permission prompts work, and what full-auto mode can do, was not checked.",
          "**Provider rules.** Whether using a Claude or ChatGPT plan inside a third-party app fits that provider's terms was not checked; the terms put that on the user.",
          "**Privacy statements.** Not checked against the source code or network traffic.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: ["App", "Platforms", "Price / license", "Key difference"],
        rows: [
          {
            App: "[Hermes One](/power-local-llm/hermes-desktop-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Community desktop app for Hermes Agent, with local model servers or cloud providers",
          },
          {
            App: "[CoWork OS](/power-local-llm/cowork-os-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop agent with approval profiles that can run on Ollama; its review notes installers that are not notarized or code signed",
          },
          {
            App: "[AionUi](/power-local-llm/aionui-review)",
            Platforms: "Mac, Windows, Linux, self-hosted",
            "Price / license": "Free app / Apache-2.0",
            "Key difference": "Graphical agent app over local or cloud models; the team says the new website version requires sign-in",
          },
        ],
        note: "Compare current price, license and platforms on each app's own page before choosing; none of these was tested against YouCoded.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do local models work in the Android app?",
            a: "No. The 1.3.5 changelog lists as a known issue that Assistant settings shows the Local models page on Android, but local models do not run on phones.",
          },
          {
            q: "Can I use my Claude or ChatGPT plan?",
            a: "The maker says YouCoded works with your own Claude or ChatGPT subscription. The terms tell you to follow each provider's terms, including its rules on using an account in other apps, and say YouCoded does not provide, resell or pay for any AI service; check your provider's rules.",
          },
          {
            q: "Can I turn off the usage count?",
            a: "Yes, per the privacy policy the once-a-day count can be turned off, and the iPhone app sends none.",
          },
          {
            q: "Is there an iPhone app?",
            a: "There is a TestFlight beta; the README says iOS and iPadOS are in exploration.",
          },
          {
            q: "Who makes YouCoded and where do I report problems?",
            a: "The privacy policy and terms name Destin's Adventures, LLC. Bugs and ideas go to the [GitHub issue tracker](https://github.com/itsdestin/youcoded/issues); security problems are reported privately, per the project's security policy.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "YouCoded is a free, open-source assistant app that lets you choose between your own Claude or ChatGPT plan, other providers and a downloaded local model, and its changelog states the Android limit plainly. Against that, local models do not run on Android, it is a one-person project, the Windows installer needs a SmartScreen click-through, the iPhone app is a beta, no minimum hardware for local models is published, and PromptQuorum tested none of its privacy, safety or sign-in claims. It suits desktop users who want one assistant across several model sources; anyone who needs local models on a phone should look at the alternatives above.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[YouCoded website](https://youcoded.ai) — product description, features, downloads and FAQ, checked 25 December 2026.",
          "[YouCoded README](https://github.com/itsdestin/youcoded) — platforms, features and licence, checked 25 December 2026.",
          "[Changelog](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — local models, the Android known issue and the llama.cpp build, checked 25 December 2026.",
          "[Privacy policy](https://youcoded.ai/privacy.html) and [terms](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — usage count, company, provider rules, checked 25 December 2026.",
          "[Release v1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — files and release date, 14 December 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Hermes One Review](/power-local-llm/hermes-desktop-review) — a community desktop app for Hermes Agent.",
          "[CoWork OS Review](/power-local-llm/cowork-os-review) — a free desktop agent with approval profiles.",
          "[AionUi Review](/power-local-llm/aionui-review) — a graphical agent app over local or cloud models.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "YouCoded Review: Open-Source AI Assistant, but Local Models Do Not Run on Android",
      description: "YouCoded review: a free open-source AI assistant app for desktop and Android that runs on your own Claude or ChatGPT plan, other providers or a downloaded local model. What it needs, why local models do not run on Android, privacy statements and what the sources leave unconfirmed.",
      url: "https://www.promptquorum.com/power-local-llm/youcoded-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Readers evaluating an open-source AI assistant app with an optional local-model engine",
      },
      about: [
        {
          "@type": "Thing",
          name: "YouCoded",
        },
        {
          "@type": "Thing",
          name: "Local AI",
        },
        {
          "@type": "Thing",
          name: "AI assistant app",
        },
        {
          "@type": "Thing",
          name: "llama.cpp",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/youcoded-review",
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
          name: "YouCoded Review",
          item: "https://www.promptquorum.com/power-local-llm/youcoded-review",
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
    title: "YouCoded-Rezension: Open-Source-KI-Assistent, aber lokale Modelle laufen nicht unter Android",
    seoTitle: "YouCoded-Rezension: Lokale Modelle nicht auf Android",
    intro: "YouCoded ist eine kostenlose, MIT-lizenzierte Assistenten-App für Windows, macOS, Linux und Android, die mit Ihrem eigenen Claude- oder ChatGPT-Tarif, mit anderen Anbietern oder mit einem heruntergeladenen lokalen Modell laufen kann. Diese Rezension stützt sich auf die offizielle Website, die README, das Änderungsprotokoll, die Datenschutzerklärung und die Nutzungsbedingungen des Projekts sowie das Release v1.3.6, geprüft am 25. Dezember 2026; PromptQuorum hat YouCoded weder installiert noch getestet.",
    metaDescription: "YouCoded ist eine kostenlose Open-Source-KI-App für Desktop und Android. Lokale Modelle laufen am Desktop, nicht unter Android. Bedarf und Grenzen.",
    twitterDescription: "YouCoded-Rezension: kostenloser Open-Source-KI-Assistent für Desktop und Android. Lokale Modelle laufen am Desktop, nicht unter Android. Bedarf und Ungeprüftes.",
    audience: "Leser, die eine Open-Source-KI-Assistenten-App erwägen und wissen möchten, welche Modelle sie nutzen kann, wo lokale Modelle funktionieren und wo nicht, was sie standardmäßig sendet und welche Sicherheits- und Datenschutzangaben die Quellen offenlassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "YouCoded Rezension",
    targetKeywords: [
      "youcoded rezension",
      "youcoded lokale modelle",
      "open source ki assistent app",
      "youcoded android",
      "youcoded claude chatgpt tarif",
      "ki assistent app mit lokalen modellen",
      "youcoded datenschutz",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded (Version 1.3.6) ist eine kostenlose Open-Source-Assistenten-App, die mit Claude, ChatGPT, anderen Anbietern oder einem heruntergeladenen lokalen Modell arbeitet.** **Laut eigenem Änderungsprotokoll laufen lokale Modelle nicht auf Android-Smartphones; die Offline-Option gilt daher nur für die Desktop-Apps.**",
    quickAnswerTop: {
      de: {
        question: "Führt YouCoded lokale Modelle auf jeder Plattform aus?",
        answer: "Nein. Die Desktop-Apps können heruntergeladene offene Modelle über eine mitgelieferte llama.cpp-Engine ausführen, doch das Änderungsprotokoll nennt als bekanntes Problem, dass lokale Modelle auf Android-Smartphones nicht laufen. Auf dem Telefon stammen die Modelle daher von einem Cloud-Anbieter.",
        bullets: [
          "Kostenlos unter der MIT-Lizenz; der Code ist öffentlich.",
          "Modelle: Claude über die Claude-Code-CLI, ChatGPT über eine Anmeldung, andere Anbieter, OpenRouter oder API-Schlüssel oder ein lokales Modell.",
          "Die App fragt vor Aktionen nach; laut Hersteller erlaubt ein Vollautomatik-Modus Aktionen ohne Nachfrage.",
          "Laut Datenschutzerklärung ist eine tägliche Nutzungszählung standardmäßig aktiv und lässt sich abschalten.",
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
        label: "Bevor Sie YouCoded installieren",
        anchor: "before-you-install",
      },
      {
        label: "Was ist YouCoded?",
        anchor: "what-is-youcoded",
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
        label: "Von den Quellen bestätigte Funktionen",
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
            text: "YouCoded ist eine kostenlose Open-Source-KI-Assistenten-App für Desktop und Android, die Ihren eigenen Claude- oder ChatGPT-Tarif, andere Anbieter oder ein heruntergeladenes lokales Modell nutzen kann.",
          },
          {
            type: "plain-terms",
            text: "Sie installieren die App, wählen eine Modellquelle und lassen den Assistenten mit Ihren Dateien, Dokumenten und Seiten arbeiten; laut Hersteller fragt er vor Aktionen nach.",
          },
        ],
        items: [
          "Pflege: Das neueste Release, Version 1.3.6, stammt vom 14. Dezember 2026, die neueste Code-Änderung im Zweig master vom 25. Dezember 2026; eine Warnung vor einem verwaisten Projekt entfällt.",
          "Modelle: Claude, ChatGPT, andere Anbieter, OpenRouter, API-Schlüssel oder eine mitgelieferte llama.cpp-Engine mit heruntergeladenen offenen Modellen; lokale Modelle laufen nicht unter Android.",
          "Plattformen: Windows, macOS, Linux und Android; die iPhone-App ist eine TestFlight-Beta.",
          "Lizenz: MIT für den eigenen Code von YouCoded.",
          "Hersteller: Destin's Adventures, LLC, Arizona, USA, genannt in Datenschutzerklärung und Nutzungsbedingungen; die Website nennt es ein Ein-Personen-Projekt.",
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension stützt sich auf Website, Repository, Änderungsprotokoll, Datenschutzerklärung, Nutzungsbedingungen und Release-Seite von YouCoded, geprüft am 25. Dezember 2026. PromptQuorum hat YouCoded weder installiert noch ausgeführt oder gemessen; Tempo, Antwortqualität und die Sicherheit seiner Aktionen werden daher nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie YouCoded installieren",
        content: "**Die lokale Modelloption von YouCoded funktioniert nur am Desktop, und die App kann auf Ihre Dateien zugreifen; prüfen Sie Modellweg und Berechtigungsmodus, bevor Sie sich darauf verlassen.**",
        items: [
          "Was die Überschrift nicht sagt: Das [Änderungsprotokoll zu 1.3.5](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) nennt als bekanntes Problem, dass die Seite „Lokale Modelle“ unter Android erscheint, lokale Modelle auf Smartphones aber nicht laufen; für lokale Modelle nennt die Website weder Mindestspeicher noch Mindestplatz.",
          "Bekannte Grenzen: Der Hersteller beschreibt es als Ein-Personen-Projekt, die [Sicherheitsseite](https://youcoded.ai/security.html) spricht von Hobby-Größenordnung, die iPhone-App ist eine TestFlight-Beta, und die Windows-Anleitung des Herstellers verlangt, eine SmartScreen-Warnung zu übergehen („Weitere Informationen“, dann „Trotzdem ausführen“).",
          "Vorsicht: Der Assistent kann auf Dateien und einen Browser zugreifen; er fragt vor Aktionen nach, doch laut FAQ des Herstellers erlaubt ein Vollautomatik-Modus Aktionen ohne Nachfrage. Claude und ChatGPT werden mit Ihrem eigenen Tarif genutzt, und die [Nutzungsbedingungen](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) verlangen, die Regeln des jeweiligen Anbieters einzuhalten.",
          "Alternativen: [Hermes One](/de/power-local-llm/hermes-desktop-review), [CoWork OS](/de/power-local-llm/cowork-os-review) oder [AionUi](/de/power-local-llm/aionui-review), weitere Desktop-Assistenten-Apps.",
          "Was diese Seite ergänzt: die Aufteilung zwischen lokal und Cloud an einer Stelle sowie die Android-Grenze, die die Startseite nicht erwähnt.",
        ],
        note: "Gelesen am 25. Dezember 2026; PromptQuorum hat YouCoded weder installiert noch getestet.",
      },
      overview: {
        id: "what-is-youcoded",
        title: "Was ist YouCoded?",
        content: [
          "**YouCoded ist eine KI-Assistenten-App, die mit Ihren Dateien arbeiten, im Web suchen, Dokumente lesen und schreiben sowie Seiten und Designs bauen kann, die Sie ihr beschreiben.** Laut README ist sie eine kostenlose Open-Source-„Alles-App“ für Windows, macOS, Linux und Android mit Browserzugriff per Fernzugriff und einer iPhone-App in der Beta. Veröffentlicht wird sie von Destin's Adventures, LLC auf [youcoded.ai](https://youcoded.ai), der Code liegt unter [itsdestin/youcoded](https://github.com/itsdestin/youcoded).",
          "Für lokale Modelle bringt die App eine llama.cpp-Engine mit (Build b13146 in den Notizen zu 1.3.5) und bietet eine kuratierte Liste offener Modelle aus den Familien Qwen, Gemma und GPT-OSS von 2B bis 122B Parametern; ein Passform-Symbol zeigt den Speicherbedarf eines Modells im Vergleich zum Rechner. Cloud-Wege sind Claude über die Claude-Code-CLI, ChatGPT über eine Anmeldung, Google Antigravity, OpenRouter und API-Schlüssel.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**YouCoded ist ein kostenloser Download von youcoded.ai oder der GitHub-Release-Seite, mit einem Build je Plattform.**",
        ],
        columns: ["Option", "Bezug"],
        rows: [
          {
            Option: "Windows",
            Bezug: "YouCoded-Installer-1.3.6.exe auf der [Release-Seite](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); Windows zeigt möglicherweise eine SmartScreen-Warnung",
          },
          {
            Option: "macOS",
            Bezug: "Zwei .dmg-Dateien (Apple Silicon und Intel) auf der [Release-Seite](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            Option: "Linux",
            Bezug: "Pakete .AppImage, .deb, .rpm und .pacman auf der [Release-Seite](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            Option: "Android",
            Bezug: "YouCoded-1.3.6.apk auf der [Release-Seite](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); lokale Modelle laufen nicht auf Smartphones",
          },
          {
            Option: "iPhone",
            Bezug: "TestFlight-Beta; laut README sind iOS und iPadOS in Prüfung",
          },
          {
            Option: "Preis",
            Bezug: "Kostenlos",
          },
          {
            Option: "Website",
            Bezug: "[youcoded.ai](https://youcoded.ai)",
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            Option: "Quellcode",
            Bezug: "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded) (MIT)",
          },
        ],
        note: "Geprüfte Version: 1.3.6, laut GitHub-Release-Seite am 14. Dezember 2026 veröffentlicht. Die neueste Code-Änderung im Zweig master stammt vom 25. Dezember 2026 und ist möglicherweise nicht in diesem Release enthalten. Dateinamen wie auf der Release-Seite aufgeführt.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**YouCoded nennt keinen Mindestspeicher und keinen Mindestplatz für lokale Modelle; das gewählte Modell bestimmt, was Ihr Rechner braucht.**",
        ],
        columns: ["Punkt", "Angaben der Quellen"],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Angaben der Quellen": "Windows, macOS (Apple Silicon und Intel), Linux, Android",
          },
          {
            Punkt: "Lokale Modelle",
            "Angaben der Quellen": "Nur am Desktop; das Passform-Symbol zeigt den Speicherbedarf des Modells im Vergleich zu Ihrem Rechner",
          },
          {
            Punkt: "Lokale Modelle unter Android",
            "Angaben der Quellen": "Laufen nicht; als bekanntes Problem im Änderungsprotokoll zu 1.3.5 aufgeführt",
          },
          {
            Punkt: "Speicher und Platz",
            "Angaben der Quellen": "Kein Minimum genannt; hängt vom Modell ab, das von 2B bis 122B Parametern reicht",
          },
          {
            Punkt: "Cloud-Modelle",
            "Angaben der Quellen": "Ihr eigener Claude- oder ChatGPT-Tarif, ein OpenRouter-Konto oder ein API-Schlüssel",
          },
          {
            Punkt: "GitHub-Konto",
            "Angaben der Quellen": "Die Startseite nennt ein kostenloses Konto für Synchronisierung und Marktplatz; der Installationsdialog nennt die Anmeldung optional",
          },
          {
            Punkt: "Internet",
            "Angaben der Quellen": "Nötig für Cloud-Modelle, Modell-Downloads und Updates",
          },
        ],
        note: "Die Quellen nennen für kein Modell Tempoangaben. Ob ein Modell passt, zeigt die App selbst an; PromptQuorum hat das nicht geprüft.",
      },
      features: {
        id: "key-features",
        title: "Von den Quellen bestätigte Funktionen",
        content: [
          "**Alle Punkte unten stammen von der YouCoded-Website, der README oder dem Änderungsprotokoll; keiner wurde getestet.**",
        ],
        items: [
          "**Modellwahl.** Laut Website können Sie mitten im Gespräch zwischen Claude, ChatGPT, Google Antigravity, OpenRouter-Modellen und lokalen Modellen wechseln.",
          "**Lokale Modelle.** Eine mitgelieferte llama.cpp-Engine führt heruntergeladene offene Modelle auf Ihrem Rechner aus; laut Website kann YouCoded vollständig offline ohne externe Verbindungen laufen.",
          "**Berechtigungsabfragen.** Laut Hersteller geschieht nichts ohne Erlaubnis, Berechtigungsmodi legen fest, wie viel es allein tun darf, und dauerhafte Berechtigungen stehen auf einem Bildschirm, wo Sie sie widerrufen können.",
          "**Dateien und Office.** Hängen Sie eine Tabelle oder ein Dokument an, und der Assistent bearbeitet es in einem Seitenbereich; die README nennt Word-, Excel- und PowerPoint-Bearbeitung sowie einen Browser, den der Assistent am Desktop mit Ihrer Erlaubnis nutzen kann.",
          "**Seiten, Designs und Skills.** Sie beschreiben eine Seite, ein Design oder einen Skill, und die App baut es; ein Community-Marktplatz teilt sie.",
          "**Synchronisierung und Fernzugriff.** Die Synchronisierung läuft über Ihr eigenes privates GitHub, und eine Desktop-Sitzung ist per Tailscale aus einem Browser erreichbar.",
          "**Spiele.** Schach, Vier gewinnt, Flappy und 2048 sind eingebaut, damit Sie spielen können, während es arbeitet.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung sendet YouCoded standardmäßig eine tägliche Nutzungszählung: einen gehashten Gerätecode, die App-Version und die Plattform sowie Land und Region aus der IP-Adresse; sie lässt sich abschalten, und die iPhone-App sendet keine.** Die Website ergänzt, YouCoded erhebe außer einer Zählung aktiver Nutzer keine personenbezogenen Daten.",
          "Cloud-Modelle erhalten Ihre Eingaben und Anhänge nach den Richtlinien ihrer jeweiligen Anbieter. Datenschutzerklärung und Nutzungsbedingungen nennen als Unternehmen Destin's Adventures, LLC, Arizona, USA, mit dem Recht des Staates Arizona.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode der App darauf untersucht.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Desktop-Nutzer, die einen Open-Source-Assistenten wollen**, der ihren eigenen Claude- oder ChatGPT-Tarif, andere Anbieter oder ein heruntergeladenes lokales Modell nutzen kann.",
          "**Wer am Desktop eine Offline-Option möchte** und bereit ist, ein zum Speicher passendes Modell herunterzuladen.",
          "**Leser, die ein Ein-Personen-Projekt** und eine Windows-SmartScreen-Warnung in Kauf nehmen.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht überprüfen konnten",
        items: [
          "**Lokale Modelle auf Smartphones.** Laut Änderungsprotokoll laufen sie unter Android nicht.",
          "**Tempo und Antwortqualität.** PromptQuorum hat kein Modell ausgeführt, und die Quellen nennen keine Zahlen.",
          "**Hardwarebedarf.** Für lokale Modelle ist kein Mindestspeicher und kein Mindestplatz genannt.",
          "**Sicherheit der Aktionen.** Wie zuverlässig die Berechtigungsabfragen sind und was der Vollautomatik-Modus kann, wurde nicht geprüft.",
          "**Regeln der Anbieter.** Ob die Nutzung eines Claude- oder ChatGPT-Tarifs in einer Drittanbieter-App zu den Bedingungen des Anbieters passt, wurde nicht geprüft; die Nutzungsbedingungen legen das in die Verantwortung der Nutzer.",
          "**Datenschutzangaben.** Weder mit dem Quellcode noch mit dem Netzwerkverkehr abgeglichen.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: ["App", "Plattformen", "Preis / Lizenz", "Wichtigster Unterschied"],
        rows: [
          {
            App: "[Hermes One](/de/power-local-llm/hermes-desktop-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Community-Desktop-App für Hermes Agent, mit lokalen Modellservern oder Cloud-Anbietern",
          },
          {
            App: "[CoWork OS](/de/power-local-llm/cowork-os-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-Agent mit Freigabeprofilen, der mit Ollama laufen kann; seine Rezension nennt nicht notarisierte oder nicht code-signierte Installer",
          },
          {
            App: "[AionUi](/de/power-local-llm/aionui-review)",
            Plattformen: "Mac, Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlose App / Apache-2.0",
            "Wichtigster Unterschied": "Grafische Agenten-App über lokale oder Cloud-Modelle; laut Team verlangt die neue Website-Version eine Anmeldung",
          },
        ],
        note: "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen vor der Wahl auf der Seite der jeweiligen App; keine davon wurde gegen YouCoded getestet.",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktionieren lokale Modelle in der Android-App?",
            a: "Nein. Das Änderungsprotokoll zu 1.3.5 nennt als bekanntes Problem, dass die Seite „Lokale Modelle“ in den Assistenten-Einstellungen unter Android erscheint, lokale Modelle auf Smartphones aber nicht laufen.",
          },
          {
            q: "Kann ich meinen Claude- oder ChatGPT-Tarif nutzen?",
            a: "Laut Hersteller arbeitet YouCoded mit Ihrem eigenen Claude- oder ChatGPT-Abonnement. Die Nutzungsbedingungen verlangen, die Bedingungen des jeweiligen Anbieters einzuhalten, auch dessen Regeln zur Nutzung eines Kontos in anderen Apps, und besagen, dass YouCoded keinen KI-Dienst bereitstellt, weiterverkauft oder bezahlt; prüfen Sie die Regeln Ihres Anbieters.",
          },
          {
            q: "Kann ich die Nutzungszählung abschalten?",
            a: "Ja, laut Datenschutzerklärung lässt sich die tägliche Zählung abschalten, und die iPhone-App sendet keine.",
          },
          {
            q: "Gibt es eine iPhone-App?",
            a: "Es gibt eine TestFlight-Beta; laut README sind iOS und iPadOS in Prüfung.",
          },
          {
            q: "Wer stellt YouCoded her, und wo melde ich Probleme?",
            a: "Datenschutzerklärung und Nutzungsbedingungen nennen Destin's Adventures, LLC. Fehler und Ideen gehören in den [GitHub-Issue-Tracker](https://github.com/itsdestin/youcoded/issues); Sicherheitsprobleme werden laut Sicherheitsrichtlinie des Projekts privat gemeldet.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "YouCoded ist eine kostenlose Open-Source-Assistenten-App, mit der Sie zwischen Ihrem eigenen Claude- oder ChatGPT-Tarif, anderen Anbietern und einem heruntergeladenen lokalen Modell wählen können; das Änderungsprotokoll nennt die Android-Grenze offen. Dem stehen gegenüber: Lokale Modelle laufen unter Android nicht, es ist ein Ein-Personen-Projekt, der Windows-Installer erfordert das Übergehen einer SmartScreen-Warnung, die iPhone-App ist eine Beta, für lokale Modelle ist keine Mindesthardware genannt, und PromptQuorum hat weder Datenschutz- noch Sicherheits- noch Anmeldeangaben getestet. Es passt zu Desktop-Nutzern, die einen Assistenten über mehrere Modellquellen wollen; wer lokale Modelle auf dem Smartphone braucht, sollte die Alternativen oben ansehen.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[YouCoded-Website](https://youcoded.ai) — Produktbeschreibung, Funktionen, Downloads und FAQ, geprüft am 25. Dezember 2026.",
          "[YouCoded-README](https://github.com/itsdestin/youcoded) — Plattformen, Funktionen und Lizenz, geprüft am 25. Dezember 2026.",
          "[Änderungsprotokoll](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — lokale Modelle, das bekannte Android-Problem und der llama.cpp-Build, geprüft am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://youcoded.ai/privacy.html) und [Nutzungsbedingungen](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — Nutzungszählung, Unternehmen, Anbieterregeln, geprüft am 25. Dezember 2026.",
          "[Release v1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — Dateien und Veröffentlichungsdatum, 14. Dezember 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Hermes-One-Rezension](/de/power-local-llm/hermes-desktop-review) — eine Community-Desktop-App für Hermes Agent.",
          "[CoWork-OS-Rezension](/de/power-local-llm/cowork-os-review) — ein kostenloser Desktop-Agent mit Freigabeprofilen.",
          "[AionUi-Rezension](/de/power-local-llm/aionui-review) — eine grafische Agenten-App über lokale oder Cloud-Modelle.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.",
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
    title: "Reseña de YouCoded: asistente de IA de código abierto, pero sin modelos locales en Android",
    seoTitle: "Reseña de YouCoded: sin modelos locales en Android",
    intro: "YouCoded es una app de asistente gratuita con licencia MIT para Windows, macOS, Linux y Android que puede funcionar con tu propio plan de Claude o ChatGPT, con otros proveedores o con un modelo local descargado. Esta reseña se basa en el sitio oficial, el README, el registro de cambios, la política de privacidad y los términos del proyecto y la versión v1.3.6, revisados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado YouCoded.",
    metaDescription: "YouCoded es un asistente de IA gratuito y de código abierto para escritorio y Android. Los modelos locales van en escritorio, no en Android. Requisitos.",
    twitterDescription: "Reseña de YouCoded: asistente de IA gratuito y de código abierto para escritorio y Android. Modelos locales en escritorio, no en Android. Requisitos y lo no verificado.",
    audience: "Lectores que valoran una app de asistente de IA de código abierto y quieren saber qué modelos puede usar, dónde funcionan los modelos locales y dónde no, qué envía por defecto y qué afirmaciones de seguridad y privacidad las fuentes dejan sin confirmar.",
    readTime: "7 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña YouCoded",
    targetKeywords: [
      "reseña youcoded",
      "youcoded modelos locales",
      "app asistente de ia de código abierto",
      "youcoded android",
      "youcoded plan claude chatgpt",
      "app de asistente de ia con modelos locales",
      "youcoded privacidad",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded (versión 1.3.6) es una app de asistente gratuita y de código abierto que funciona con Claude, ChatGPT, otros proveedores o un modelo local descargado.** **Según su propio registro de cambios, los modelos locales no funcionan en teléfonos Android, así que la opción sin conexión solo vale para las apps de escritorio.**",
    quickAnswerTop: {
      es: {
        question: "¿YouCoded ejecuta modelos locales en todas las plataformas?",
        answer: "No. Las apps de escritorio pueden ejecutar modelos abiertos descargados mediante un motor llama.cpp incluido, pero el registro de cambios señala como problema conocido que los modelos locales no funcionan en teléfonos Android. En el teléfono, los modelos vienen por tanto de un proveedor en la nube.",
        bullets: [
          "Gratis con licencia MIT; el código es público.",
          "Modelos: Claude mediante la CLI de Claude Code, ChatGPT mediante un inicio de sesión, otros proveedores, OpenRouter o claves de API, o un modelo local.",
          "La app pregunta antes de actuar; según el creador, un modo totalmente automático le permite actuar sin preguntar.",
          "Según la política de privacidad, un recuento de uso diario está activado por defecto y se puede desactivar.",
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
        label: "Antes de instalar YouCoded",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es YouCoded?",
        anchor: "what-is-youcoded",
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Funciones confirmadas por las fuentes",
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
            text: "YouCoded es una app de asistente de IA gratuita y de código abierto para escritorio y Android que puede usar tu propio plan de Claude o ChatGPT, otros proveedores o un modelo local descargado.",
          },
          {
            type: "plain-terms",
            text: "Instalas la app, eliges una fuente de modelos y pides al asistente que trabaje con tus archivos, documentos y páginas; según el creador, pregunta antes de actuar.",
          },
        ],
        items: [
          "Mantenimiento: la última versión, la 1.3.6, es del 14 de diciembre de 2026 y el último cambio de código en la rama master es del 25 de diciembre de 2026, por lo que no hay aviso de proyecto abandonado.",
          "Modelos: Claude, ChatGPT, otros proveedores, OpenRouter, claves de API o un motor llama.cpp incluido con modelos abiertos descargados; los modelos locales no funcionan en Android.",
          "Plataformas: Windows, macOS, Linux y Android; la app para iPhone es una beta de TestFlight.",
          "Licencia: MIT para el código propio de YouCoded.",
          "Creador: Destin's Adventures, LLC, Arizona, Estados Unidos, nombrada en la política de privacidad y los términos; el sitio lo describe como un proyecto de una sola persona.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en el sitio, el repositorio, el registro de cambios, la política de privacidad, los términos y la página de la versión de YouCoded, revisados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido YouCoded, por lo que no se evalúan la velocidad, la calidad de las respuestas ni la seguridad de sus acciones.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar YouCoded",
        content: "**La opción de modelos locales de YouCoded solo funciona en escritorio y la app puede actuar sobre tus archivos; comprueba la vía de modelos y el modo de permisos antes de depender de ella.**",
        items: [
          "Lo que el titular no dice: el [registro de cambios de 1.3.5](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) señala como problema conocido que la página de modelos locales aparece en Android pero los modelos locales no funcionan en teléfonos; el sitio no indica memoria ni disco mínimos para modelos locales.",
          "Límites conocidos: el creador lo describe como un proyecto de una sola persona, la [página de seguridad](https://youcoded.ai/security.html) habla de escala de aficionado, la app para iPhone es una beta de TestFlight y las instrucciones del creador para Windows piden saltarse un aviso de SmartScreen («Más información» y luego «Ejecutar de todas formas»).",
          "Ten cuidado: el asistente puede actuar sobre archivos y un navegador; pregunta antes de actuar, pero las preguntas frecuentes del creador dicen que un modo totalmente automático le permite actuar sin preguntar. Claude y ChatGPT se usan con tu propio plan, y los [términos](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) piden respetar las normas de cada proveedor.",
          "Alternativas: [Hermes One](/es/power-local-llm/hermes-desktop-review), [CoWork OS](/es/power-local-llm/cowork-os-review) o [AionUi](/es/power-local-llm/aionui-review), otras apps de asistente de escritorio.",
          "Qué añade esta página: la división entre local y nube en un solo lugar y el límite de Android que la página de inicio no menciona.",
        ],
        note: "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado YouCoded.",
      },
      overview: {
        id: "what-is-youcoded",
        title: "¿Qué es YouCoded?",
        content: [
          "**YouCoded es una app de asistente de IA que puede trabajar con tus archivos, buscar en la web, leer y escribir documentos y crear páginas y temas que le describes.** Según el README es una «app para todo» gratuita y de código abierto para Windows, macOS, Linux y Android, con acceso desde el navegador mediante acceso remoto y una app para iPhone en beta. La publica Destin's Adventures, LLC en [youcoded.ai](https://youcoded.ai), con el código en [itsdestin/youcoded](https://github.com/itsdestin/youcoded).",
          "Para modelos locales, la app incluye un motor llama.cpp (compilación b13146 en las notas de 1.3.5) y ofrece una lista curada de modelos abiertos de las familias Qwen, Gemma y GPT-OSS, de 2B a 122B de parámetros; una insignia de ajuste muestra la memoria que necesita un modelo frente a la del ordenador. Las vías en la nube son Claude mediante la CLI de Claude Code, ChatGPT mediante un inicio de sesión, Google Antigravity, OpenRouter y claves de API.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**YouCoded es una descarga gratuita desde youcoded.ai o la página de versiones de GitHub, con una compilación por plataforma.**",
        ],
        columns: ["Opción", "Cómo obtenerlo"],
        rows: [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "YouCoded-Installer-1.3.6.exe en la [página de la versión](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); Windows puede mostrar un aviso de SmartScreen",
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "Dos archivos .dmg (Apple Silicon e Intel) en la [página de la versión](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "Paquetes .AppImage, .deb, .rpm y .pacman en la [página de la versión](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            "Opción": "Android",
            "Cómo obtenerlo": "YouCoded-1.3.6.apk en la [página de la versión](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); los modelos locales no funcionan en teléfonos",
          },
          {
            "Opción": "iPhone",
            "Cómo obtenerlo": "Beta de TestFlight; el README dice que iOS e iPadOS están en exploración",
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded) (MIT)",
          },
        ],
        note: "Versión revisada: 1.3.6, publicada el 14 de diciembre de 2026 según la página de versiones de GitHub. El último cambio de código en la rama master es del 25 de diciembre de 2026 y puede no estar en esa versión. Los nombres de archivo son los que figuran en la página de la versión.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**YouCoded no publica memoria ni disco mínimos para modelos locales, así que el modelo que elijas fija lo que necesita tu ordenador.**",
        ],
        columns: ["Elemento", "Lo que dicen las fuentes"],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dicen las fuentes": "Windows, macOS (Apple Silicon e Intel), Linux, Android",
          },
          {
            Elemento: "Modelos locales",
            "Lo que dicen las fuentes": "Solo en escritorio; la insignia de ajuste muestra la memoria que necesita el modelo frente a tu ordenador",
          },
          {
            Elemento: "Modelos locales en Android",
            "Lo que dicen las fuentes": "No funcionan; figuran como problema conocido en el registro de cambios de 1.3.5",
          },
          {
            Elemento: "Memoria y disco",
            "Lo que dicen las fuentes": "Sin mínimo publicado; depende del modelo, que va de 2B a 122B de parámetros",
          },
          {
            Elemento: "Modelos en la nube",
            "Lo que dicen las fuentes": "Tu propio plan de Claude o ChatGPT, una cuenta de OpenRouter o una clave de API",
          },
          {
            Elemento: "Cuenta de GitHub",
            "Lo que dicen las fuentes": "La página de inicio indica una cuenta gratuita para sincronizar y para el mercado; el diálogo de instalación llama opcional al inicio de sesión",
          },
          {
            Elemento: "Internet",
            "Lo que dicen las fuentes": "Necesario para modelos en la nube, descargas de modelos y actualizaciones",
          },
        ],
        note: "Las fuentes no dan cifras de velocidad de ningún modelo. La propia app muestra si un modelo cabe; PromptQuorum no lo comprobó.",
      },
      features: {
        id: "key-features",
        title: "Funciones confirmadas por las fuentes",
        content: [
          "**Todo lo siguiente procede del sitio de YouCoded, el README o el registro de cambios; nada se ha probado.**",
        ],
        items: [
          "**Elección de modelo.** Según el sitio, puedes cambiar de modelo a mitad de conversación entre Claude, ChatGPT, Google Antigravity, modelos de OpenRouter y modelos locales.",
          "**Modelos locales.** Un motor llama.cpp incluido ejecuta en tu ordenador modelos abiertos descargados; según el sitio, YouCoded puede funcionar totalmente sin conexión y sin conexiones externas.",
          "**Peticiones de permiso.** El creador dice que no ocurre nada sin permiso, que los modos de permisos fijan cuánto puede hacer por su cuenta y que los permisos permanentes se listan en una pantalla donde puedes revocarlos.",
          "**Archivos y Office.** Adjuntas una hoja de cálculo o un documento y el asistente trabaja en él en un panel lateral; el README cita edición de Word, Excel y PowerPoint y un navegador que el asistente puede usar con tu permiso en escritorio.",
          "**Páginas, temas y habilidades.** Describes una página, un tema o una habilidad y la app lo construye; un mercado comunitario los comparte.",
          "**Sincronización y acceso remoto.** La sincronización entre dispositivos pasa por tu propio GitHub privado y se puede acceder a una sesión de escritorio desde un navegador mediante Tailscale.",
          "**Juegos.** Ajedrez, Conecta 4, Flappy y 2048 vienen integrados para jugar mientras trabaja.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la política de privacidad, YouCoded envía por defecto un recuento de uso diario: un código de dispositivo con hash, la versión de la app y la plataforma, además del país y la región según la dirección IP; se puede desactivar y la app para iPhone no envía ninguno.** El sitio añade que YouCoded no recoge datos personales aparte de un recuento de usuarios activos.",
          "Los modelos en la nube reciben tus peticiones y adjuntos según las políticas de sus proveedores. La política de privacidad y los términos nombran como empresa a Destin's Adventures, LLC, Arizona, Estados Unidos, con ley aplicable del estado de Arizona.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente de la app para comprobarlas.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de escritorio que quieren un asistente de código abierto** que pueda usar su propio plan de Claude o ChatGPT, otros proveedores o un modelo local descargado.",
          "**Quienes quieren una opción sin conexión en escritorio** y están dispuestos a descargar un modelo que quepa en su memoria.",
          "**Lectores que aceptan un proyecto de una sola persona** y un aviso de SmartScreen en Windows.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Modelos locales en teléfonos.** Según el registro de cambios, no funcionan en Android.",
          "**Velocidad y calidad de respuesta.** PromptQuorum no ejecutó ningún modelo y las fuentes no dan cifras.",
          "**Necesidades de hardware.** No se publica memoria ni disco mínimos para modelos locales.",
          "**Seguridad de las acciones.** No se comprobó la fiabilidad de las peticiones de permiso ni lo que puede hacer el modo totalmente automático.",
          "**Normas de los proveedores.** No se comprobó si usar un plan de Claude o ChatGPT dentro de una app de terceros encaja con las condiciones del proveedor; los términos lo dejan en manos del usuario.",
          "**Declaraciones de privacidad.** No se contrastaron con el código fuente ni con el tráfico de red.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: ["App", "Plataformas", "Precio / licencia", "Diferencia clave"],
        rows: [
          {
            App: "[Hermes One](/es/power-local-llm/hermes-desktop-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de escritorio comunitaria para Hermes Agent, con servidores de modelos locales o proveedores en la nube",
          },
          {
            App: "[CoWork OS](/es/power-local-llm/cowork-os-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente de escritorio con perfiles de aprobación que puede funcionar con Ollama; su reseña señala instaladores sin notarizar ni firma de código",
          },
          {
            App: "[AionUi](/es/power-local-llm/aionui-review)",
            Plataformas: "Mac, Windows, Linux, autoalojado",
            "Precio / licencia": "App gratis / Apache-2.0",
            "Diferencia clave": "App gráfica de agentes sobre modelos locales o en la nube; según el equipo, la nueva versión del sitio exige iniciar sesión",
          },
        ],
        note: "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir; ninguna se probó frente a YouCoded.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funcionan los modelos locales en la app de Android?",
            a: "No. El registro de cambios de 1.3.5 señala como problema conocido que los ajustes del asistente muestran la página de modelos locales en Android, pero los modelos locales no funcionan en teléfonos.",
          },
          {
            q: "¿Puedo usar mi plan de Claude o ChatGPT?",
            a: "Según el creador, YouCoded funciona con tu propia suscripción de Claude o ChatGPT. Los términos piden respetar las condiciones de cada proveedor, incluidas sus normas sobre usar una cuenta en otras apps, y dicen que YouCoded no proporciona, revende ni paga ningún servicio de IA; consulta las normas de tu proveedor.",
          },
          {
            q: "¿Puedo desactivar el recuento de uso?",
            a: "Sí; según la política de privacidad, el recuento diario se puede desactivar y la app para iPhone no envía ninguno.",
          },
          {
            q: "¿Hay una app para iPhone?",
            a: "Hay una beta de TestFlight; el README dice que iOS e iPadOS están en exploración.",
          },
          {
            q: "¿Quién hace YouCoded y dónde informo de problemas?",
            a: "La política de privacidad y los términos nombran a Destin's Adventures, LLC. Los errores y las ideas van al [rastreador de incidencias de GitHub](https://github.com/itsdestin/youcoded/issues); los problemas de seguridad se comunican en privado, según la política de seguridad del proyecto.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "YouCoded es una app de asistente gratuita y de código abierto que te deja elegir entre tu propio plan de Claude o ChatGPT, otros proveedores y un modelo local descargado, y su registro de cambios expone con claridad el límite de Android. En contra: los modelos locales no funcionan en Android, es un proyecto de una sola persona, el instalador de Windows exige saltarse un aviso de SmartScreen, la app para iPhone es una beta, no se publica hardware mínimo para modelos locales y PromptQuorum no probó ninguna de sus afirmaciones de privacidad, seguridad o inicio de sesión. Encaja con usuarios de escritorio que quieren un asistente sobre varias fuentes de modelos; quien necesite modelos locales en el teléfono debería mirar antes las alternativas anteriores.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de YouCoded](https://youcoded.ai) — descripción del producto, funciones, descargas y preguntas frecuentes, revisado el 25 de diciembre de 2026.",
          "[README de YouCoded](https://github.com/itsdestin/youcoded) — plataformas, funciones y licencia, revisado el 25 de diciembre de 2026.",
          "[Registro de cambios](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — modelos locales, el problema conocido de Android y la compilación de llama.cpp, revisado el 25 de diciembre de 2026.",
          "[Política de privacidad](https://youcoded.ai/privacy.html) y [términos](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — recuento de uso, empresa y normas de proveedores, revisado el 25 de diciembre de 2026.",
          "[Versión v1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — archivos y fecha de publicación, 14 de diciembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Hermes One](/es/power-local-llm/hermes-desktop-review) — una app de escritorio comunitaria para Hermes Agent.",
          "[Reseña de CoWork OS](/es/power-local-llm/cowork-os-review) — un agente de escritorio gratuito con perfiles de aprobación.",
          "[Reseña de AionUi](/es/power-local-llm/aionui-review) — una app gráfica de agentes sobre modelos locales o en la nube.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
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
    title: "Avis sur YouCoded : assistant IA open source, mais sans modèles locaux sur Android",
    seoTitle: "Avis sur YouCoded : pas de modèles locaux sur Android",
    intro: "YouCoded est une appli d'assistant gratuite sous licence MIT pour Windows, macOS, Linux et Android, qui peut fonctionner avec votre propre abonnement Claude ou ChatGPT, avec d'autres fournisseurs ou avec un modèle local téléchargé. Cet avis s'appuie sur le site officiel, le README, le journal des modifications, la politique de confidentialité et les conditions du projet ainsi que sur la version v1.3.6, consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé YouCoded.",
    metaDescription: "YouCoded est un assistant IA gratuit et open source pour ordinateur et Android. Les modèles locaux tournent sur ordinateur, pas sur Android. Limites.",
    twitterDescription: "Avis sur YouCoded : assistant IA gratuit et open source pour ordinateur et Android. Modèles locaux sur ordinateur, pas sur Android. Besoins et points non vérifiés.",
    audience: "Lecteurs qui envisagent une appli d'assistant IA open source et veulent savoir quels modèles elle peut utiliser, où les modèles locaux fonctionnent ou non, ce qu'elle envoie par défaut et quelles affirmations de sécurité et de confidentialité restent non confirmées par les sources.",
    readTime: "7 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis YouCoded",
    targetKeywords: [
      "avis youcoded",
      "youcoded modèles locaux",
      "appli assistant ia open source",
      "youcoded android",
      "youcoded abonnement claude chatgpt",
      "appli assistant ia modèles locaux",
      "youcoded confidentialité",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded (version 1.3.6) est une appli d'assistant gratuite et open source qui fonctionne avec Claude, ChatGPT, d'autres fournisseurs ou un modèle local téléchargé.** **Selon son propre journal des modifications, les modèles locaux ne tournent pas sur les téléphones Android ; l'option hors ligne ne concerne donc que les applis de bureau.**",
    quickAnswerTop: {
      fr: {
        question: "YouCoded exécute-t-elle des modèles locaux sur toutes les plateformes ?",
        answer: "Non. Les applis de bureau peuvent exécuter des modèles ouverts téléchargés grâce à un moteur llama.cpp intégré, mais le journal des modifications signale comme problème connu que les modèles locaux ne tournent pas sur les téléphones Android. Sur un téléphone, les modèles viennent donc d'un fournisseur cloud.",
        bullets: [
          "Gratuite sous licence MIT ; le code est public.",
          "Modèles : Claude via la CLI Claude Code, ChatGPT via une connexion, d'autres fournisseurs, OpenRouter ou clés d'API, ou un modèle local.",
          "L'appli demande avant d'agir ; selon l'auteur, un mode entièrement automatique lui permet d'agir sans demander.",
          "Selon la politique de confidentialité, un comptage d'utilisation quotidien est activé par défaut et peut être désactivé.",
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
        label: "Avant d’installer YouCoded",
        anchor: "before-you-install",
      },
      {
        label: "Qu'est-ce que YouCoded ?",
        anchor: "what-is-youcoded",
      },
      {
        label: "Où l'obtenir",
        anchor: "get-it",
      },
      {
        label: "Prérequis",
        anchor: "requirements",
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "À qui s'adresse-t-il",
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
        label: "Lectures associées",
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
            text: "YouCoded est une appli d'assistant IA gratuite et open source pour ordinateur et Android, qui peut utiliser votre propre abonnement Claude ou ChatGPT, d'autres fournisseurs ou un modèle local téléchargé.",
          },
          {
            type: "plain-terms",
            text: "Vous installez l'appli, choisissez une source de modèles et demandez à l'assistant de travailler avec vos fichiers, documents et pages ; selon l'auteur, il demande avant d'agir.",
          },
        ],
        items: [
          "Maintenance : la dernière version, la 1.3.6, date du 14 décembre 2026 et la dernière modification du code sur la branche master du 25 décembre 2026 ; aucun avertissement de projet à l'abandon ne s'applique.",
          "Modèles : Claude, ChatGPT, d'autres fournisseurs, OpenRouter, clés d'API ou un moteur llama.cpp intégré avec des modèles ouverts téléchargés ; les modèles locaux ne tournent pas sur Android.",
          "Plateformes : Windows, macOS, Linux et Android ; l'appli iPhone est une bêta TestFlight.",
          "Licence : MIT pour le code propre de YouCoded.",
          "Auteur : Destin's Adventures, LLC, Arizona, États-Unis, nommée dans la politique de confidentialité et les conditions ; le site parle d'un projet d'une seule personne.",
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis s'appuie sur le site, le dépôt, le journal des modifications, la politique de confidentialité, les conditions et la page de version de YouCoded, consultés le 25 décembre 2026. PromptQuorum n'a ni installé, ni exécuté, ni mesuré YouCoded ; la vitesse, la qualité des réponses et la sûreté de ses actions ne sont donc pas évaluées.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer YouCoded",
        content: "**L'option de modèles locaux de YouCoded ne fonctionne que sur ordinateur et l'appli peut agir sur vos fichiers ; vérifiez la voie des modèles et le mode d'autorisation avant de vous y fier.**",
        items: [
          "Ce que le titre ne dit pas : le [journal des modifications de la 1.3.5](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) signale comme problème connu que la page des modèles locaux apparaît sur Android alors que les modèles locaux ne tournent pas sur les téléphones ; le site n'indique ni mémoire ni disque minimaux pour les modèles locaux.",
          "Limites connues : l'auteur le décrit comme un projet d'une seule personne, la [page de sécurité](https://youcoded.ai/security.html) parle d'échelle amateur, l'appli iPhone est une bêta TestFlight, et les instructions de l'auteur pour Windows demandent de passer outre un avertissement SmartScreen (« Informations complémentaires », puis « Exécuter quand même »).",
          "Soyez prudent : l'assistant peut agir sur des fichiers et un navigateur ; il demande avant d'agir, mais la FAQ de l'auteur indique qu'un mode entièrement automatique lui permet d'agir sans demander. Claude et ChatGPT s'utilisent avec votre propre abonnement, et les [conditions](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) demandent de respecter les règles de chaque fournisseur.",
          "Alternatives : [Hermes One](/fr/power-local-llm/hermes-desktop-review), [CoWork OS](/fr/power-local-llm/cowork-os-review) ou [AionUi](/fr/power-local-llm/aionui-review), d'autres applis d'assistant de bureau.",
          "Ce que cette page ajoute : la répartition entre local et cloud au même endroit et la limite Android que la page d'accueil ne mentionne pas.",
        ],
        note: "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé YouCoded.",
      },
      overview: {
        id: "what-is-youcoded",
        title: "Qu'est-ce que YouCoded ?",
        content: [
          "**YouCoded est une appli d'assistant IA qui peut travailler avec vos fichiers, chercher sur le web, lire et écrire des documents et créer des pages et des thèmes que vous lui décrivez.** D'après le README, c'est une « appli pour tout » gratuite et open source pour Windows, macOS, Linux et Android, avec un accès par navigateur via l'accès à distance et une appli iPhone en bêta. Elle est publiée par Destin's Adventures, LLC sur [youcoded.ai](https://youcoded.ai), le code se trouvant sur [itsdestin/youcoded](https://github.com/itsdestin/youcoded).",
          "Pour les modèles locaux, l'appli intègre un moteur llama.cpp (version b13146 dans les notes de la 1.3.5) et propose une liste choisie de modèles ouverts des familles Qwen, Gemma et GPT-OSS, de 2B à 122B de paramètres ; un badge d'adéquation indique la mémoire dont un modèle a besoin face à celle de l'ordinateur. Les voies cloud sont Claude via la CLI Claude Code, ChatGPT via une connexion, Google Antigravity, OpenRouter et les clés d'API.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Où l'obtenir",
        content: [
          "**YouCoded se télécharge gratuitement sur youcoded.ai ou sur la page des versions GitHub, avec une version par plateforme.**",
        ],
        columns: ["Option", "Comment l'obtenir"],
        rows: [
          {
            Option: "Windows",
            "Comment l'obtenir": "YouCoded-Installer-1.3.6.exe sur la [page de la version](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) ; Windows peut afficher un avertissement SmartScreen",
          },
          {
            Option: "macOS",
            "Comment l'obtenir": "Deux fichiers .dmg (Apple Silicon et Intel) sur la [page de la version](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            Option: "Linux",
            "Comment l'obtenir": "Paquets .AppImage, .deb, .rpm et .pacman sur la [page de la version](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            Option: "Android",
            "Comment l'obtenir": "YouCoded-1.3.6.apk sur la [page de la version](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) ; les modèles locaux ne tournent pas sur les téléphones",
          },
          {
            Option: "iPhone",
            "Comment l'obtenir": "Bêta TestFlight ; le README indique qu'iOS et iPadOS sont à l'étude",
          },
          {
            Option: "Prix",
            "Comment l'obtenir": "Gratuit",
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            Option: "Politique de confidentialité",
            "Comment l'obtenir": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded) (MIT)",
          },
        ],
        note: "Version examinée : 1.3.6, publiée le 14 décembre 2026 selon la page de version GitHub. La dernière modification de code sur la branche master date du 25 décembre 2026 et ne figure peut-être pas dans cette version. Les noms de fichiers sont ceux de la page de version.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**YouCoded ne publie ni mémoire ni disque minimaux pour les modèles locaux ; c'est le modèle choisi qui fixe ce dont votre ordinateur a besoin.**",
        ],
        columns: ["Élément", "Ce que disent les sources"],
        rows: [
          {
            "Élément": "Système d'exploitation",
            "Ce que disent les sources": "Windows, macOS (Apple Silicon et Intel), Linux, Android",
          },
          {
            "Élément": "Modèles locaux",
            "Ce que disent les sources": "Sur ordinateur uniquement ; le badge d'adéquation indique la mémoire dont le modèle a besoin face à votre ordinateur",
          },
          {
            "Élément": "Modèles locaux sur Android",
            "Ce que disent les sources": "Ne tournent pas ; signalé comme problème connu dans le journal de la 1.3.5",
          },
          {
            "Élément": "Mémoire et disque",
            "Ce que disent les sources": "Aucun minimum publié ; dépend du modèle, de 2B à 122B de paramètres",
          },
          {
            "Élément": "Modèles cloud",
            "Ce que disent les sources": "Votre propre abonnement Claude ou ChatGPT, un compte OpenRouter ou une clé d'API",
          },
          {
            "Élément": "Compte GitHub",
            "Ce que disent les sources": "La page d'accueil mentionne un compte gratuit pour la synchronisation et la place de marché ; la boîte d'installation parle d'une connexion facultative",
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Nécessaire pour les modèles cloud, les téléchargements de modèles et les mises à jour",
          },
        ],
        note: "Les sources ne donnent aucun chiffre de vitesse pour un modèle. L'appli indique elle-même si un modèle convient ; PromptQuorum ne l'a pas vérifié.",
      },
      features: {
        id: "key-features",
        title: "Fonctions confirmées par les sources",
        content: [
          "**Tout ce qui suit provient du site de YouCoded, du README ou du journal des modifications ; rien n'a été testé.**",
        ],
        items: [
          "**Choix du modèle.** Selon le site, vous pouvez changer de modèle en pleine conversation entre Claude, ChatGPT, Google Antigravity, des modèles OpenRouter et des modèles locaux.",
          "**Modèles locaux.** Un moteur llama.cpp intégré exécute sur votre ordinateur des modèles ouverts téléchargés ; selon le site, YouCoded peut fonctionner entièrement hors ligne, sans connexion externe.",
          "**Demandes d'autorisation.** L'auteur dit que rien ne se passe sans autorisation, que des modes d'autorisation règlent ce qu'il peut faire seul et que les autorisations permanentes sont listées sur un écran où vous pouvez les révoquer.",
          "**Fichiers et Office.** Joignez un tableur ou un document et l'assistant y travaille dans un panneau latéral ; le README cite l'édition Word, Excel et PowerPoint et un navigateur que l'assistant peut utiliser avec votre autorisation sur ordinateur.",
          "**Pages, thèmes et compétences.** Vous décrivez une page, un thème ou une compétence et l'appli la construit ; une place de marché communautaire les partage.",
          "**Synchronisation et accès à distance.** La synchronisation entre appareils passe par votre propre GitHub privé, et une session de bureau est accessible depuis un navigateur via Tailscale.",
          "**Jeux.** Échecs, Puissance 4, Flappy et 2048 sont intégrés pour jouer pendant qu'il travaille.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la politique de confidentialité, YouCoded envoie par défaut un comptage d'utilisation quotidien : un code d'appareil haché, la version de l'appli et la plateforme, ainsi que le pays et la région déduits de l'adresse IP ; il peut être désactivé, et l'appli iPhone n'en envoie aucun.** Le site ajoute que YouCoded ne collecte aucune donnée personnelle en dehors d'un comptage des utilisateurs actifs.",
          "Les modèles cloud reçoivent vos requêtes et pièces jointes selon les politiques de leurs fournisseurs. La politique de confidentialité et les conditions nomment comme entreprise Destin's Adventures, LLC, Arizona, États-Unis, avec le droit de l'État d'Arizona.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l'auteur, pas des résultats d'audit. PromptQuorum n'a examiné ni le trafic réseau ni le code source de l'appli pour les vérifier.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s'adresse-t-il",
        items: [
          "**Utilisateurs de bureau qui veulent un assistant open source** pouvant utiliser leur propre abonnement Claude ou ChatGPT, d'autres fournisseurs ou un modèle local téléchargé.",
          "**Ceux qui veulent une option hors ligne sur ordinateur** et acceptent de télécharger un modèle adapté à leur mémoire.",
          "**Lecteurs qui acceptent un projet d'une seule personne** et un avertissement SmartScreen sous Windows.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n'avons pas pu vérifier",
        items: [
          "**Modèles locaux sur téléphone.** Selon le journal des modifications, ils ne tournent pas sur Android.",
          "**Vitesse et qualité des réponses.** PromptQuorum n'a exécuté aucun modèle et les sources ne donnent aucun chiffre.",
          "**Besoins matériels.** Aucun minimum de mémoire ni de disque n'est publié pour les modèles locaux.",
          "**Sûreté des actions.** La fiabilité des demandes d'autorisation et ce que peut faire le mode entièrement automatique n'ont pas été vérifiées.",
          "**Règles des fournisseurs.** Il n'a pas été vérifié si utiliser un abonnement Claude ou ChatGPT dans une appli tierce respecte les conditions du fournisseur ; les conditions en laissent la charge à l'utilisateur.",
          "**Déclarations de confidentialité.** Non vérifiées par rapport au code source ni au trafic réseau.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: ["Application", "Plateformes", "Prix / licence", "Différence principale"],
        rows: [
          {
            Application: "[Hermes One](/fr/power-local-llm/hermes-desktop-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Appli de bureau communautaire pour Hermes Agent, avec des serveurs de modèles locaux ou des fournisseurs cloud",
          },
          {
            Application: "[CoWork OS](/fr/power-local-llm/cowork-os-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent de bureau avec profils d'approbation pouvant fonctionner avec Ollama ; son avis note des installateurs non notarisés ni signés",
          },
          {
            Application: "[AionUi](/fr/power-local-llm/aionui-review)",
            Plateformes: "Mac, Windows, Linux, auto-hébergé",
            "Prix / licence": "Appli gratuite / Apache-2.0",
            "Différence principale": "Appli graphique d'agents sur modèles locaux ou cloud ; selon l'équipe, la nouvelle version du site exige une connexion",
          },
        ],
        note: "Comparez le prix, la licence et les plateformes actuels sur la page de chaque appli avant de choisir ; aucune n'a été testée face à YouCoded.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Les modèles locaux fonctionnent-ils dans l'appli Android ?",
            a: "Non. Le journal des modifications de la 1.3.5 signale comme problème connu que les réglages de l'assistant affichent la page des modèles locaux sur Android, alors que les modèles locaux ne tournent pas sur les téléphones.",
          },
          {
            q: "Puis-je utiliser mon abonnement Claude ou ChatGPT ?",
            a: "Selon l'auteur, YouCoded fonctionne avec votre propre abonnement Claude ou ChatGPT. Les conditions demandent de respecter celles de chaque fournisseur, y compris ses règles sur l'usage d'un compte dans d'autres applis, et disent que YouCoded ne fournit, ne revend ni ne paie aucun service d'IA ; vérifiez les règles de votre fournisseur.",
          },
          {
            q: "Puis-je désactiver le comptage d'utilisation ?",
            a: "Oui, selon la politique de confidentialité, le comptage quotidien peut être désactivé, et l'appli iPhone n'en envoie aucun.",
          },
          {
            q: "Existe-t-il une appli iPhone ?",
            a: "Il existe une bêta TestFlight ; le README indique qu'iOS et iPadOS sont à l'étude.",
          },
          {
            q: "Qui fait YouCoded et où signaler les problèmes ?",
            a: "La politique de confidentialité et les conditions nomment Destin's Adventures, LLC. Les bogues et idées vont au [suivi des tickets GitHub](https://github.com/itsdestin/youcoded/issues) ; les problèmes de sécurité se signalent en privé, selon la politique de sécurité du projet.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "YouCoded est une appli d'assistant gratuite et open source qui permet de choisir entre votre propre abonnement Claude ou ChatGPT, d'autres fournisseurs et un modèle local téléchargé, et son journal des modifications énonce clairement la limite d'Android. En face : les modèles locaux ne tournent pas sur Android, c'est un projet d'une seule personne, l'installateur Windows demande de passer outre un avertissement SmartScreen, l'appli iPhone est une bêta, aucun matériel minimal n'est publié pour les modèles locaux, et PromptQuorum n'a testé aucune de ses affirmations de confidentialité, de sécurité ou de connexion. Elle convient aux utilisateurs de bureau qui veulent un assistant sur plusieurs sources de modèles ; qui a besoin de modèles locaux sur téléphone devrait d'abord regarder les alternatives ci-dessus.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de YouCoded](https://youcoded.ai) — description du produit, fonctions, téléchargements et FAQ, consulté le 25 décembre 2026.",
          "[README de YouCoded](https://github.com/itsdestin/youcoded) — plateformes, fonctions et licence, consulté le 25 décembre 2026.",
          "[Journal des modifications](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — modèles locaux, problème connu d'Android et version de llama.cpp, consulté le 25 décembre 2026.",
          "[Politique de confidentialité](https://youcoded.ai/privacy.html) et [conditions](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — comptage d'utilisation, entreprise et règles des fournisseurs, consultées le 25 décembre 2026.",
          "[Version v1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — fichiers et date de publication, 14 décembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur Hermes One](/fr/power-local-llm/hermes-desktop-review) — une appli de bureau communautaire pour Hermes Agent.",
          "[Avis sur CoWork OS](/fr/power-local-llm/cowork-os-review) — un agent de bureau gratuit avec profils d'approbation.",
          "[Avis sur AionUi](/fr/power-local-llm/aionui-review) — une appli graphique d'agents sur modèles locaux ou cloud.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale.",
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
    title: "YouCoded レビュー：オープンソースのAIアシスタント、Androidではローカルモデル非対応",
    seoTitle: "YouCoded レビュー：Androidでローカルモデルは動かない",
    intro: "YouCodedは、Windows・macOS・Linux・Android向けの無料のMITライセンスのアシスタントアプリで、自分のClaudeやChatGPTのプラン、他のプロバイダー、ダウンロードしたローカルモデルで動かせます。このレビューは、公式サイト、プロジェクトのREADME、変更履歴、プライバシーポリシー、利用規約、v1.3.6リリースを2026年12月25日に確認した内容に基づいており、PromptQuorumはYouCodedをインストールもテストもしていません。",
    metaDescription: "YouCodedはデスクトップとAndroid向けの無料オープンソースのAIアシスタントアプリです。ローカルモデルはデスクトップで動き、Androidでは動きません。必要環境と制限。",
    twitterDescription: "YouCodedレビュー：デスクトップとAndroid向けの無料オープンソースAIアシスタント。ローカルモデルはデスクトップのみ。必要環境と未検証の点。",
    audience: "オープンソースのAIアシスタントアプリを検討していて、使えるモデル、ローカルモデルが動く場所と動かない場所、既定で送信される情報、そして安全性とプライバシーに関する主張のうち情報源が確認していない点を知りたい読者。",
    readTime: "7分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "YouCoded レビュー",
    targetKeywords: [
      "youcoded レビュー",
      "youcoded ローカルモデル",
      "オープンソース aiアシスタント アプリ",
      "youcoded android",
      "youcoded claude chatgpt プラン",
      "ローカルモデル対応 aiアシスタント",
      "youcoded プライバシー",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded（バージョン1.3.6）は、Claude、ChatGPT、他のプロバイダー、ダウンロードしたローカルモデルで動く、無料のオープンソースのアシスタントアプリです。** **自身の変更履歴によると、Androidスマートフォンではローカルモデルが動かないため、オフラインの選択肢はデスクトップ版にのみ当てはまります。**",
    quickAnswerTop: {
      ja: {
        question: "YouCodedはすべてのプラットフォームでローカルモデルを実行できますか？",
        answer: "いいえ。デスクトップ版は同梱のllama.cppエンジンでダウンロードしたオープンモデルを実行できますが、変更履歴は、Androidスマートフォンではローカルモデルが動かないことを既知の問題として挙げています。そのため、スマートフォンのモデルはクラウドのプロバイダーから来ます。",
        bullets: [
          "MITライセンスで無料。コードは公開されています。",
          "モデル：Claude Code CLI経由のClaude、サインイン経由のChatGPT、他のプロバイダー、OpenRouterまたはAPIキー、あるいはローカルモデル。",
          "アプリは操作の前に確認します。作者によると、フルオートモードでは確認なしで動作できます。",
          "プライバシーポリシーによると、1日1回の利用カウントは既定で有効ですが、オフにできます。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "簡易回答",
        anchor: "quick-answer",
      },
      {
        label: "YouCodedをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "YouCodedとは",
        anchor: "what-is-youcoded",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "必要環境",
        anchor: "requirements",
      },
      {
        label: "情報源で確認できた機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "こんな人向け",
        anchor: "who-should-use",
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use",
      },
      {
        label: "競合と代替",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "総評",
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
            text: "YouCodedは、自分のClaudeやChatGPTのプラン、他のプロバイダー、ダウンロードしたローカルモデルを使える、デスクトップとAndroid向けの無料オープンソースのAIアシスタントアプリです。",
          },
          {
            type: "plain-terms",
            text: "アプリをインストールしてモデルの提供元を選び、ファイル、書類、ページの作業をアシスタントに頼みます。作者によると、操作の前に確認が入ります。",
          },
        ],
        items: [
          "メンテナンス：最新リリースのバージョン1.3.6は2026年12月14日、masterブランチの最新のコード変更は2026年12月25日のもので、放置プロジェクトの警告は該当しません。",
          "モデル：Claude、ChatGPT、他のプロバイダー、OpenRouter、APIキー、またはダウンロードしたオープンモデルを使う同梱のllama.cppエンジン。ローカルモデルはAndroidでは動きません。",
          "対応：Windows、macOS、Linux、Android。iPhone版はTestFlightのベータ版です。",
          "ライセンス：YouCoded自身のコードはMIT。",
          "作者：Destin's Adventures, LLC（米国アリゾナ州）。プライバシーポリシーと利用規約に記載があり、サイトは個人1人のプロジェクトだと述べています。",
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは、YouCodedのサイト、リポジトリ、変更履歴、プライバシーポリシー、利用規約、リリースページを2026年12月25日に確認した内容に基づいています。PromptQuorumはYouCodedをインストール・実行・計測していないため、速度、回答の品質、操作の安全性は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "YouCodedをインストールする前に",
        content: "**YouCodedのローカルモデルはデスクトップでのみ動き、アプリはファイルを操作できるため、頼る前にモデルの経路と権限モードを確認してください。**",
        items: [
          "見出しに書かれていないこと：[1.3.5の変更履歴](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md)は、ローカルモデルのページはAndroidでも表示されるが、ローカルモデルはスマートフォンでは動かない、と既知の問題として挙げています。サイトはローカルモデルに必要な最小メモリやディスクも示していません。",
          "既知の制限：作者は個人1人のプロジェクトと説明し、[セキュリティのページ](https://youcoded.ai/security.html)は趣味の規模と述べ、iPhone版はTestFlightのベータ版で、作者のWindows向け案内ではSmartScreenの警告（「詳細情報」から「実行」）を進むよう求めています。",
          "注意：アシスタントはファイルやブラウザーを操作できます。操作の前に確認しますが、作者のFAQによるとフルオートモードでは確認なしで動作できます。ClaudeとChatGPTは自分のプランで使い、[利用規約](https://github.com/itsdestin/youcoded/blob/master/TERMS.md)は各プロバイダーの規則を守るよう求めています。",
          "代替：デスクトップ向けの他のアシスタントアプリとして、[Hermes One](/ja/power-local-llm/hermes-desktop-review)、[CoWork OS](/ja/power-local-llm/cowork-os-review)、[AionUi](/ja/power-local-llm/aionui-review)があります。",
          "このページが加えるもの：ローカルとクラウドの区分を1か所にまとめ、トップページが触れていないAndroidの制限を示しています。",
        ],
        note: "2026年12月25日に確認。PromptQuorumはYouCodedをインストールもテストもしていません。",
      },
      overview: {
        id: "what-is-youcoded",
        title: "YouCodedとは",
        content: [
          "**YouCodedは、ファイルを扱い、ウェブを検索し、書類を読み書きし、頼んだとおりのページやテーマを作れるAIアシスタントアプリです。** READMEによると、Windows・macOS・Linux・Android向けの無料オープンソースの「何でもアプリ」で、リモートアクセス経由でブラウザーからも使え、iPhone版はベータ版です。公開しているのはDestin's Adventures, LLCで、サイトは[youcoded.ai](https://youcoded.ai)、コードは[itsdestin/youcoded](https://github.com/itsdestin/youcoded)にあります。",
          "ローカルモデル用に、アプリはllama.cppエンジン（1.3.5のノートではビルドb13146）を同梱し、Qwen、Gemma、GPT-OSSの系列から2Bから122Bパラメーターまでのオープンモデルを厳選したリストで提供します。適合バッジが、モデルに必要なメモリとパソコンのメモリを比較して表示します。クラウド側は、Claude Code CLI経由のClaude、サインイン経由のChatGPT、Google Antigravity、OpenRouter、APIキーです。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**YouCodedは、youcoded.aiまたはGitHubのリリースページから無料でダウンロードでき、プラットフォームごとにビルドがあります。**",
        ],
        columns: ["項目", "入手方法"],
        rows: [
          {
            "項目": "Windows",
            "入手方法": "[リリースページ](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)のYouCoded-Installer-1.3.6.exe。WindowsがSmartScreenの警告を表示することがあります",
          },
          {
            "項目": "macOS",
            "入手方法": "[リリースページ](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)に.dmgが2つ（Apple SiliconとIntel）",
          },
          {
            "項目": "Linux",
            "入手方法": "[リリースページ](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)に.AppImage、.deb、.rpm、.pacmanのパッケージ",
          },
          {
            "項目": "Android",
            "入手方法": "[リリースページ](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)のYouCoded-1.3.6.apk。ローカルモデルはスマートフォンでは動きません",
          },
          {
            "項目": "iPhone",
            "入手方法": "TestFlightのベータ版。READMEはiOSとiPadOSを検討中としています",
          },
          {
            "項目": "価格",
            "入手方法": "無料",
          },
          {
            "項目": "公式サイト",
            "入手方法": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded)（MIT）",
          },
        ],
        note: "確認したバージョン：1.3.6。GitHubのリリースページによると2026年12月14日公開です。masterブランチの最新のコード変更は2026年12月25日のもので、このリリースには含まれていない可能性があります。ファイル名はリリースページの表記どおりです。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要環境",
        content: ["**YouCodedはローカルモデルに必要な最小メモリやディスクを公表していないため、選んだモデルがパソコンに必要な条件を決めます。**"],
        columns: ["項目", "情報源の記載"],
        rows: [
          {
            "項目": "OS",
            "情報源の記載": "Windows、macOS（Apple SiliconとIntel）、Linux、Android",
          },
          {
            "項目": "ローカルモデル",
            "情報源の記載": "デスクトップのみ。適合バッジが、モデルに必要なメモリとお使いのパソコンのメモリを比較して表示",
          },
          {
            "項目": "Androidでのローカルモデル",
            "情報源の記載": "動かない。1.3.5の変更履歴に既知の問題として記載",
          },
          {
            "項目": "メモリとディスク",
            "情報源の記載": "最小値は非公表。モデルによって異なり、2Bから122Bパラメーターまで",
          },
          {
            "項目": "クラウドモデル",
            "情報源の記載": "自分のClaudeまたはChatGPTのプラン、OpenRouterのアカウント、またはAPIキー",
          },
          {
            "項目": "GitHubアカウント",
            "情報源の記載": "トップページは同期とマーケットプレイスに無料アカウントが必要と記載。インストール時のダイアログではサインインは任意",
          },
          {
            "項目": "インターネット",
            "情報源の記載": "クラウドモデル、モデルのダウンロード、更新に必要",
          },
        ],
        note: "情報源には、どのモデルについても速度の数値がありません。モデルが収まるかどうかはアプリ自身が表示し、PromptQuorumは確認していません。",
      },
      features: {
        id: "key-features",
        title: "情報源で確認できた機能",
        content: ["**以下はすべてYouCodedのサイト、README、変更履歴の記載で、いずれもテストしていません。**"],
        items: [
          "**モデルの選択。** サイトによると、Claude、ChatGPT、Google Antigravity、OpenRouterのモデル、ローカルモデルの間で、会話の途中でも切り替えられます。",
          "**ローカルモデル。** 同梱のllama.cppエンジンが、ダウンロードしたオープンモデルをお使いのパソコン上で実行します。サイトによると、YouCodedは外部接続なしで完全にオフラインでも動作できます。",
          "**権限の確認。** 作者によると、許可なしには何も起こらず、権限モードでどこまで自動で行うかを設定でき、継続的な許可は1つの画面に一覧表示されて取り消せます。",
          "**ファイルとOffice。** スプレッドシートや書類を添付すると、アシスタントがサイドパネルで作業します。READMEには、Word、Excel、PowerPointの編集と、デスクトップで許可を得てアシスタントが使えるブラウザーが記載されています。",
          "**ページ、テーマ、スキル。** ページ、テーマ、スキルを言葉で説明するとアプリが作り、コミュニティのマーケットプレイスで共有できます。",
          "**同期とリモートアクセス。** デバイス間の同期は自分のプライベートなGitHubを経由し、デスクトップのセッションにはTailscale経由でブラウザーからアクセスできます。",
          "**ゲーム。** 作業中に遊べるよう、チェス、四目並べ、Flappy、2048が内蔵されています。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プライバシーポリシーによると、YouCodedは既定で1日1回の利用カウントを送信します。内容はハッシュ化したデバイスコード、アプリのバージョンとプラットフォーム、IPアドレスから判定した国と地域で、オフにでき、iPhone版は一切送信しません。** サイトは、アクティブユーザー数のカウント以外に個人データは収集しないと付け加えています。",
          "クラウドモデルは、プロンプトと添付ファイルを各プロバイダー自身のポリシーに従って受け取ります。プライバシーポリシーと利用規約は、運営会社をDestin's Adventures, LLC（米国アリゾナ州）とし、準拠法はアリゾナ州法です。",
        ],
        callouts: [
          {
            type: "note",
            text: "これは作者の説明であり、監査の結果ではありません。PromptQuorumは、これらの点についてアプリの通信やソースコードを調べていません。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "こんな人向け",
        items: [
          "**オープンソースのアシスタントを求めるデスクトップユーザー**で、自分のClaudeやChatGPTのプラン、他のプロバイダー、ダウンロードしたローカルモデルを使いたい人。",
          "**デスクトップでオフラインの選択肢が欲しい人**で、メモリに合うモデルをダウンロードできる人。",
          "**個人1人のプロジェクトを受け入れられる読者**で、WindowsのSmartScreen警告も許容できる人。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**スマートフォンでのローカルモデル。** 変更履歴によると、Androidでは動きません。",
          "**速度と回答の品質。** PromptQuorumはモデルを実行しておらず、情報源にも数値はありません。",
          "**ハードウェア要件。** ローカルモデルの最小メモリとディスクは公表されていません。",
          "**操作の安全性。** 権限の確認がどれだけ確実に働くか、フルオートモードで何ができるかは確認していません。",
          "**プロバイダーの規則。** サードパーティのアプリでClaudeやChatGPTのプランを使うことがプロバイダーの規約に合うかは確認しておらず、利用規約はそれを利用者の責任としています。",
          "**プライバシーの説明。** ソースコードや通信内容とは照合していません。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: ["アプリ", "対応", "価格／ライセンス", "主な違い"],
        rows: [
          {
            "アプリ": "[Hermes One](/ja/power-local-llm/hermes-desktop-review)",
            "対応": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Hermes Agent向けのコミュニティ製デスクトップアプリ。ローカルのモデルサーバーまたはクラウドのプロバイダーに対応",
          },
          {
            "アプリ": "[CoWork OS](/ja/power-local-llm/cowork-os-review)",
            "対応": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "承認プロファイルを持つデスクトップエージェントで、Ollamaでも動作可能。そのレビューは、公証もコード署名もないインストーラーに言及",
          },
          {
            "アプリ": "[AionUi](/ja/power-local-llm/aionui-review)",
            "対応": "Mac、Windows、Linux、セルフホスト",
            "価格／ライセンス": "アプリは無料／Apache-2.0",
            "主な違い": "ローカルまたはクラウドのモデルを使うグラフィカルなエージェントアプリ。チームによると、新しいウェブ版はサインインが必要",
          },
        ],
        note: "選ぶ前に、各アプリのページで現在の価格、ライセンス、対応プラットフォームを比較してください。いずれもYouCodedとの比較テストは行っていません。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Android版でローカルモデルは動きますか？",
            a: "いいえ。1.3.5の変更履歴は、アシスタント設定にローカルモデルのページがAndroidで表示されるものの、ローカルモデルはスマートフォンでは動かない、と既知の問題として挙げています。",
          },
          {
            q: "自分のClaudeやChatGPTのプランを使えますか？",
            a: "作者によると、YouCodedは自分のClaudeまたはChatGPTのサブスクリプションで動作します。利用規約は、他のアプリでアカウントを使うことに関する規則を含め、各プロバイダーの規約を守るよう求め、YouCodedはAIサービスを提供・再販・支払いしないと述べています。お使いのプロバイダーの規則を確認してください。",
          },
          {
            q: "利用カウントをオフにできますか？",
            a: "はい。プライバシーポリシーによると、1日1回のカウントはオフにでき、iPhone版は一切送信しません。",
          },
          {
            q: "iPhone版はありますか？",
            a: "TestFlightのベータ版があります。READMEはiOSとiPadOSを検討中としています。",
          },
          {
            q: "YouCodedは誰が作っていて、問題はどこに報告しますか？",
            a: "プライバシーポリシーと利用規約にはDestin's Adventures, LLCの名前があります。不具合やアイデアは[GitHubのIssue](https://github.com/itsdestin/youcoded/issues)へ。セキュリティの問題は、プロジェクトのセキュリティポリシーに従い非公開で報告します。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "YouCodedは、自分のClaudeやChatGPTのプラン、他のプロバイダー、ダウンロードしたローカルモデルから選べる無料のオープンソースのアシスタントアプリで、変更履歴はAndroidの制限を率直に述べています。一方で、Androidではローカルモデルが動かないこと、個人1人のプロジェクトであること、WindowsのインストーラーでSmartScreenの警告を進む必要があること、iPhone版がベータ版であること、ローカルモデルの最小ハードウェアが非公表であること、そしてプライバシー・安全性・サインインに関する主張をPromptQuorumが一切テストしていないことが挙げられます。複数のモデル提供元をまたいで1つのアシスタントを使いたいデスクトップユーザーに向いています。スマートフォンでローカルモデルが必要な人は、まず上記の代替を確認してください。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[YouCoded公式サイト](https://youcoded.ai) — 製品説明、機能、ダウンロード、FAQ。2026年12月25日に確認。",
          "[YouCoded README](https://github.com/itsdestin/youcoded) — 対応プラットフォーム、機能、ライセンス。2026年12月25日に確認。",
          "[変更履歴](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — ローカルモデル、Androidの既知の問題、llama.cppのビルド。2026年12月25日に確認。",
          "[プライバシーポリシー](https://youcoded.ai/privacy.html)と[利用規約](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — 利用カウント、運営会社、プロバイダーの規則。2026年12月25日に確認。",
          "[リリースv1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — ファイルと公開日。2026年12月14日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Hermes Oneのレビュー](/ja/power-local-llm/hermes-desktop-review) — Hermes Agent向けのコミュニティ製デスクトップアプリ。",
          "[CoWork OSのレビュー](/ja/power-local-llm/cowork-os-review) — 承認プロファイルを持つ無料のデスクトップエージェント。",
          "[AionUiのレビュー](/ja/power-local-llm/aionui-review) — ローカルまたはクラウドのモデルを使うグラフィカルなエージェントアプリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。",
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
    title: "Análise do YouCoded: assistente de IA de código aberto, mas sem modelos locais no Android",
    seoTitle: "Análise do YouCoded: modelos locais não rodam no Android",
    intro: "O YouCoded é um app de assistente gratuito, com licença MIT, para Windows, macOS, Linux e Android, que pode funcionar com o seu próprio plano do Claude ou do ChatGPT, com outros provedores ou com um modelo local baixado. Esta análise se baseia no site oficial, no README, no registro de alterações, na política de privacidade e nos termos do projeto e na versão v1.3.6, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o YouCoded.",
    metaDescription: "O YouCoded é um assistente de IA gratuito e de código aberto para desktop e Android. Modelos locais rodam no desktop, não no Android. Requisitos.",
    twitterDescription: "Análise do YouCoded: assistente de IA gratuito e de código aberto para desktop e Android. Modelos locais no desktop, não no Android. Requisitos e o que não foi verificado.",
    audience: "Leitores que avaliam um app de assistente de IA de código aberto e querem saber quais modelos ele pode usar, onde os modelos locais funcionam e onde não, o que ele envia por padrão e quais afirmações de segurança e privacidade as fontes deixam sem confirmação.",
    readTime: "7 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise YouCoded",
    targetKeywords: [
      "análise youcoded",
      "youcoded modelos locais",
      "app assistente de ia de código aberto",
      "youcoded android",
      "youcoded plano claude chatgpt",
      "app assistente de ia com modelos locais",
      "youcoded privacidade",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**O YouCoded (versão 1.3.6) é um app de assistente gratuito e de código aberto que funciona com Claude, ChatGPT, outros provedores ou um modelo local baixado.** **Segundo o próprio registro de alterações, modelos locais não rodam em celulares Android; a opção offline vale, portanto, só para os apps de desktop.**",
    quickAnswerTop: {
      pt: {
        question: "O YouCoded executa modelos locais em todas as plataformas?",
        answer: "Não. Os apps de desktop podem executar modelos abertos baixados por meio de um mecanismo llama.cpp incluído, mas o registro de alterações lista como problema conhecido que modelos locais não rodam em celulares Android. No celular, os modelos vêm, portanto, de um provedor na nuvem.",
        bullets: [
          "Grátis sob a licença MIT; o código é público.",
          "Modelos: Claude pela CLI do Claude Code, ChatGPT por login, outros provedores, OpenRouter ou chaves de API, ou um modelo local.",
          "O app pergunta antes de agir; segundo o criador, um modo totalmente automático permite agir sem perguntar.",
          "Segundo a política de privacidade, uma contagem de uso diária vem ativada por padrão e pode ser desativada.",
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
        label: "Antes de instalar o YouCoded",
        anchor: "before-you-install",
      },
      {
        label: "O que é o YouCoded?",
        anchor: "what-is-youcoded",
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
        label: "Recursos confirmados pelas fontes",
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
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leituras relacionadas",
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
            text: "O YouCoded é um app de assistente de IA gratuito e de código aberto para desktop e Android que pode usar o seu próprio plano do Claude ou do ChatGPT, outros provedores ou um modelo local baixado.",
          },
          {
            type: "plain-terms",
            text: "Você instala o app, escolhe uma fonte de modelos e pede ao assistente que trabalhe com seus arquivos, documentos e páginas; segundo o criador, ele pergunta antes de agir.",
          },
        ],
        items: [
          "Manutenção: a versão mais recente, a 1.3.6, é de 14 de dezembro de 2026 e a alteração de código mais recente no ramo master é de 25 de dezembro de 2026, então não há aviso de projeto abandonado.",
          "Modelos: Claude, ChatGPT, outros provedores, OpenRouter, chaves de API ou um mecanismo llama.cpp incluído com modelos abertos baixados; modelos locais não rodam no Android.",
          "Plataformas: Windows, macOS, Linux e Android; o app para iPhone é uma beta do TestFlight.",
          "Licença: MIT para o código próprio do YouCoded.",
          "Criador: Destin's Adventures, LLC, Arizona, Estados Unidos, citada na política de privacidade e nos termos; o site fala em um projeto de uma só pessoa.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no site, no repositório, no registro de alterações, na política de privacidade, nos termos e na página da versão do YouCoded, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o YouCoded, então velocidade, qualidade das respostas e segurança de suas ações não são avaliadas.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o YouCoded",
        content: "**A opção de modelos locais do YouCoded só funciona no desktop e o app pode agir sobre seus arquivos; confira a via de modelos e o modo de permissões antes de depender dele.**",
        items: [
          "O que o título não diz: o [registro de alterações da 1.3.5](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) lista como problema conhecido que a página de modelos locais aparece no Android, mas os modelos locais não rodam em celulares; o site não informa memória nem disco mínimos para modelos locais.",
          "Limites conhecidos: o criador o descreve como um projeto de uma só pessoa, a [página de segurança](https://youcoded.ai/security.html) fala em escala de hobby, o app para iPhone é uma beta do TestFlight e as instruções do criador para Windows pedem para ignorar um aviso do SmartScreen («Mais informações» e depois «Executar assim mesmo»).",
          "Cuidado: o assistente pode agir sobre arquivos e um navegador; ele pergunta antes de agir, mas o FAQ do criador diz que um modo totalmente automático permite agir sem perguntar. Claude e ChatGPT são usados com o seu próprio plano, e os [termos](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) pedem que você siga as regras de cada provedor.",
          "Alternativas: [Hermes One](/pt/power-local-llm/hermes-desktop-review), [CoWork OS](/pt/power-local-llm/cowork-os-review) ou [AionUi](/pt/power-local-llm/aionui-review), outros apps de assistente para desktop.",
          "O que esta página acrescenta: a divisão entre local e nuvem em um só lugar e o limite do Android que a página inicial não menciona.",
        ],
        note: "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o YouCoded.",
      },
      overview: {
        id: "what-is-youcoded",
        title: "O que é o YouCoded?",
        content: [
          "**O YouCoded é um app de assistente de IA que pode trabalhar com seus arquivos, pesquisar na web, ler e escrever documentos e criar páginas e temas que você descreve.** Segundo o README, é um «app para tudo» gratuito e de código aberto para Windows, macOS, Linux e Android, com acesso pelo navegador via acesso remoto e um app para iPhone em beta. É publicado pela Destin's Adventures, LLC em [youcoded.ai](https://youcoded.ai), com o código em [itsdestin/youcoded](https://github.com/itsdestin/youcoded).",
          "Para modelos locais, o app inclui um mecanismo llama.cpp (build b13146 nas notas da 1.3.5) e oferece uma lista selecionada de modelos abertos das famílias Qwen, Gemma e GPT-OSS, de 2B a 122B de parâmetros; um selo de adequação mostra a memória de que um modelo precisa em comparação com a do computador. As vias na nuvem são Claude pela CLI do Claude Code, ChatGPT por login, Google Antigravity, OpenRouter e chaves de API.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O YouCoded é um download gratuito em youcoded.ai ou na página de versões do GitHub, com uma versão por plataforma.**",
        ],
        columns: ["Opção", "Como obter"],
        rows: [
          {
            "Opção": "Windows",
            "Como obter": "YouCoded-Installer-1.3.6.exe na [página da versão](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); o Windows pode mostrar um aviso do SmartScreen",
          },
          {
            "Opção": "macOS",
            "Como obter": "Dois arquivos .dmg (Apple Silicon e Intel) na [página da versão](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            "Opção": "Linux",
            "Como obter": "Pacotes .AppImage, .deb, .rpm e .pacman na [página da versão](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            "Opção": "Android",
            "Como obter": "YouCoded-1.3.6.apk na [página da versão](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6); modelos locais não rodam em celulares",
          },
          {
            "Opção": "iPhone",
            "Como obter": "Beta do TestFlight; o README diz que iOS e iPadOS estão em exploração",
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis",
          },
          {
            "Opção": "Site",
            "Como obter": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded) (MIT)",
          },
        ],
        note: "Versão analisada: 1.3.6, publicada em 14 de dezembro de 2026 segundo a página de versão do GitHub. A alteração de código mais recente no ramo master é de 25 de dezembro de 2026 e pode não estar nessa versão. Os nomes de arquivo são os da página da versão.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O YouCoded não publica memória nem disco mínimos para modelos locais; o modelo que você escolher define o que o seu computador precisa.**",
        ],
        columns: ["Item", "O que dizem as fontes"],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "Windows, macOS (Apple Silicon e Intel), Linux, Android",
          },
          {
            Item: "Modelos locais",
            "O que dizem as fontes": "Só no desktop; o selo de adequação mostra a memória de que o modelo precisa em comparação com o seu computador",
          },
          {
            Item: "Modelos locais no Android",
            "O que dizem as fontes": "Não rodam; listados como problema conhecido no registro de alterações da 1.3.5",
          },
          {
            Item: "Memória e disco",
            "O que dizem as fontes": "Sem mínimo publicado; depende do modelo, que vai de 2B a 122B de parâmetros",
          },
          {
            Item: "Modelos na nuvem",
            "O que dizem as fontes": "Seu próprio plano do Claude ou do ChatGPT, uma conta OpenRouter ou uma chave de API",
          },
          {
            Item: "Conta do GitHub",
            "O que dizem as fontes": "A página inicial indica uma conta gratuita para sincronização e para o mercado; a caixa de instalação chama o login de opcional",
          },
          {
            Item: "Internet",
            "O que dizem as fontes": "Necessária para modelos na nuvem, downloads de modelos e atualizações",
          },
        ],
        note: "As fontes não dão números de velocidade para nenhum modelo. O próprio app mostra se um modelo cabe; a PromptQuorum não conferiu.",
      },
      features: {
        id: "key-features",
        title: "Recursos confirmados pelas fontes",
        content: [
          "**Tudo abaixo vem do site do YouCoded, do README ou do registro de alterações; nada foi testado.**",
        ],
        items: [
          "**Escolha de modelo.** Segundo o site, você pode trocar de modelo no meio da conversa entre Claude, ChatGPT, Google Antigravity, modelos do OpenRouter e modelos locais.",
          "**Modelos locais.** Um mecanismo llama.cpp incluído executa no seu computador modelos abertos baixados; segundo o site, o YouCoded pode funcionar totalmente offline, sem conexões externas.",
          "**Pedidos de permissão.** O criador diz que nada acontece sem permissão, que modos de permissão definem quanto ele pode fazer sozinho e que as permissões permanentes ficam listadas em uma tela onde você pode revogá-las.",
          "**Arquivos e Office.** Você anexa uma planilha ou um documento e o assistente trabalha nele em um painel lateral; o README cita edição de Word, Excel e PowerPoint e um navegador que o assistente pode usar com a sua permissão no desktop.",
          "**Páginas, temas e habilidades.** Você descreve uma página, um tema ou uma habilidade e o app a constrói; um mercado da comunidade os compartilha.",
          "**Sincronização e acesso remoto.** A sincronização entre dispositivos passa pelo seu próprio GitHub privado, e uma sessão de desktop pode ser acessada de um navegador pelo Tailscale.",
          "**Jogos.** Xadrez, Ligue 4, Flappy e 2048 vêm integrados para jogar enquanto ele trabalha.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política de privacidade, o YouCoded envia por padrão uma contagem de uso diária: um código de dispositivo com hash, a versão do app e a plataforma, além de país e região obtidos pelo endereço IP; ela pode ser desativada e o app para iPhone não envia nenhuma.** O site acrescenta que o YouCoded não coleta dados pessoais além de uma contagem de usuários ativos.",
          "Modelos na nuvem recebem seus pedidos e anexos conforme as políticas de seus provedores. A política de privacidade e os termos nomeiam como empresa a Destin's Adventures, LLC, Arizona, Estados Unidos, com lei aplicável do estado do Arizona.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte do app para conferi-las.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de desktop que querem um assistente de código aberto** capaz de usar o próprio plano do Claude ou do ChatGPT, outros provedores ou um modelo local baixado.",
          "**Quem quer uma opção offline no desktop** e aceita baixar um modelo que caiba na memória.",
          "**Leitores que aceitam um projeto de uma só pessoa** e um aviso do SmartScreen no Windows.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**Modelos locais em celulares.** Segundo o registro de alterações, não rodam no Android.",
          "**Velocidade e qualidade das respostas.** A PromptQuorum não executou nenhum modelo e as fontes não dão números.",
          "**Necessidades de hardware.** Não há memória nem disco mínimos publicados para modelos locais.",
          "**Segurança das ações.** Não foi verificada a confiabilidade dos pedidos de permissão nem o que o modo totalmente automático pode fazer.",
          "**Regras dos provedores.** Não foi verificado se usar um plano do Claude ou do ChatGPT em um app de terceiros cumpre as condições do provedor; os termos deixam isso por conta do usuário.",
          "**Declarações de privacidade.** Não conferidas com o código-fonte nem com o tráfego de rede.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: ["App", "Plataformas", "Preço / licença", "Principal diferença"],
        rows: [
          {
            App: "[Hermes One](/pt/power-local-llm/hermes-desktop-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de desktop da comunidade para o Hermes Agent, com servidores de modelos locais ou provedores na nuvem",
          },
          {
            App: "[CoWork OS](/pt/power-local-llm/cowork-os-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente de desktop com perfis de aprovação que pode rodar com o Ollama; a análise dele aponta instaladores sem notarização nem assinatura de código",
          },
          {
            App: "[AionUi](/pt/power-local-llm/aionui-review)",
            Plataformas: "Mac, Windows, Linux, auto-hospedado",
            "Preço / licença": "App grátis / Apache-2.0",
            "Principal diferença": "App gráfico de agentes sobre modelos locais ou na nuvem; segundo a equipe, a nova versão do site exige login",
          },
        ],
        note: "Compare preço, licença e plataformas atuais na página de cada app antes de escolher; nenhum deles foi testado contra o YouCoded.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Os modelos locais funcionam no app Android?",
            a: "Não. O registro de alterações da 1.3.5 lista como problema conhecido que as configurações do assistente mostram a página de modelos locais no Android, mas os modelos locais não rodam em celulares.",
          },
          {
            q: "Posso usar meu plano do Claude ou do ChatGPT?",
            a: "Segundo o criador, o YouCoded funciona com a sua própria assinatura do Claude ou do ChatGPT. Os termos pedem que você siga os termos de cada provedor, incluindo as regras sobre usar uma conta em outros apps, e dizem que o YouCoded não fornece, revende nem paga nenhum serviço de IA; confira as regras do seu provedor.",
          },
          {
            q: "Posso desativar a contagem de uso?",
            a: "Sim; segundo a política de privacidade, a contagem diária pode ser desativada e o app para iPhone não envia nenhuma.",
          },
          {
            q: "Existe um app para iPhone?",
            a: "Existe uma beta do TestFlight; o README diz que iOS e iPadOS estão em exploração.",
          },
          {
            q: "Quem faz o YouCoded e onde relato problemas?",
            a: "A política de privacidade e os termos nomeiam a Destin's Adventures, LLC. Erros e ideias vão para o [rastreador de issues do GitHub](https://github.com/itsdestin/youcoded/issues); problemas de segurança são relatados em particular, segundo a política de segurança do projeto.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O YouCoded é um app de assistente gratuito e de código aberto que permite escolher entre o seu próprio plano do Claude ou do ChatGPT, outros provedores e um modelo local baixado, e o registro de alterações expõe com clareza o limite do Android. Em contrapartida: modelos locais não rodam no Android, é um projeto de uma só pessoa, o instalador do Windows exige ignorar um aviso do SmartScreen, o app para iPhone é uma beta, não há hardware mínimo publicado para modelos locais e a PromptQuorum não testou nenhuma das afirmações de privacidade, segurança ou login. Serve para usuários de desktop que querem um assistente sobre várias fontes de modelos; quem precisa de modelos locais no celular deve olhar antes as alternativas acima.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do YouCoded](https://youcoded.ai) — descrição do produto, recursos, downloads e FAQ, consultado em 25 de dezembro de 2026.",
          "[README do YouCoded](https://github.com/itsdestin/youcoded) — plataformas, recursos e licença, consultado em 25 de dezembro de 2026.",
          "[Registro de alterações](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — modelos locais, o problema conhecido do Android e o build do llama.cpp, consultado em 25 de dezembro de 2026.",
          "[Política de privacidade](https://youcoded.ai/privacy.html) e [termos](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — contagem de uso, empresa e regras dos provedores, consultados em 25 de dezembro de 2026.",
          "[Versão v1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — arquivos e data de publicação, 14 de dezembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Hermes One](/pt/power-local-llm/hermes-desktop-review) — um app de desktop da comunidade para o Hermes Agent.",
          "[Análise do CoWork OS](/pt/power-local-llm/cowork-os-review) — um agente de desktop gratuito com perfis de aprovação.",
          "[Análise do AionUi](/pt/power-local-llm/aionui-review) — um app gráfico de agentes sobre modelos locais ou na nuvem.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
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
    title: "مراجعة YouCoded: مساعد ذكاء اصطناعي مفتوح المصدر، لكن النماذج المحلية لا تعمل على Android",
    seoTitle: "مراجعة YouCoded: النماذج المحلية لا تعمل على Android",
    intro: "YouCoded تطبيق مساعد مجاني بترخيص MIT لأنظمة Windows وmacOS وLinux وAndroid، يمكنه العمل بخطتك الخاصة في Claude أو ChatGPT أو بمزوّدين آخرين أو بنموذج محلي منزَّل. تعتمد هذه المراجعة على الموقع الرسمي وملف README وسجل التغييرات وسياسة الخصوصية وشروط الاستخدام للمشروع وإصدار v1.3.6، وقد اطلعنا عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق YouCoded ولم تختبره.",
    metaDescription: "YouCoded تطبيق مساعد ذكاء اصطناعي مجاني ومفتوح المصدر لسطح المكتب وAndroid. النماذج المحلية تعمل على سطح المكتب لا على Android. المتطلبات والحدود.",
    twitterDescription: "مراجعة YouCoded: مساعد ذكاء اصطناعي مجاني ومفتوح المصدر لسطح المكتب وAndroid. النماذج المحلية على سطح المكتب فقط. المتطلبات وما لم يُتحقق منه.",
    audience: "قرّاء يدرسون تطبيق مساعد ذكاء اصطناعي مفتوح المصدر ويريدون معرفة النماذج التي يمكنه استخدامها، وأين تعمل النماذج المحلية وأين لا تعمل، وما يرسله افتراضيًا، وأي ادعاءات عن الأمان والخصوصية لم تؤكدها المصادر.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة YouCoded",
    targetKeywords: [
      "مراجعة youcoded",
      "youcoded نماذج محلية",
      "تطبيق مساعد ذكاء اصطناعي مفتوح المصدر",
      "youcoded android",
      "youcoded خطة claude chatgpt",
      "تطبيق مساعد ذكاء اصطناعي بنماذج محلية",
      "youcoded الخصوصية",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded (الإصدار 1.3.6) تطبيق مساعد مجاني ومفتوح المصدر يعمل مع Claude وChatGPT ومزوّدين آخرين أو نموذج محلي منزَّل.** **بحسب سجل التغييرات الخاص به، لا تعمل النماذج المحلية على هواتف Android، لذا فخيار العمل دون اتصال ينطبق على تطبيقات سطح المكتب فقط.**",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل YouCoded النماذج المحلية على كل المنصات؟",
        answer: "لا. يمكن لتطبيقات سطح المكتب تشغيل نماذج مفتوحة منزَّلة عبر محرك llama.cpp المضمَّن، لكن سجل التغييرات يذكر كمشكلة معروفة أن النماذج المحلية لا تعمل على هواتف Android. لذلك تأتي النماذج على الهاتف من مزوّد سحابي.",
        bullets: [
          "مجاني بترخيص MIT؛ والشيفرة علنية.",
          "النماذج: Claude عبر واجهة Claude Code CLI، وChatGPT عبر تسجيل الدخول، ومزوّدون آخرون، أو OpenRouter أو مفاتيح API، أو نموذج محلي.",
          "يسأل التطبيق قبل أن يتصرف؛ وبحسب الصانع يتيح وضع تلقائي كامل التصرف دون سؤال.",
          "بحسب سياسة الخصوصية، عدّاد الاستخدام اليومي مفعَّل افتراضيًا ويمكن إيقافه.",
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
        label: "قبل تثبيت YouCoded",
        anchor: "before-you-install",
      },
      {
        label: "ما هو YouCoded؟",
        anchor: "what-is-youcoded",
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "المتطلبات",
        anchor: "requirements",
      },
      {
        label: "الميزات التي أكدتها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "لمن يناسب",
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
            text: "YouCoded تطبيق مساعد ذكاء اصطناعي مجاني ومفتوح المصدر لسطح المكتب وAndroid، يمكنه استخدام خطتك الخاصة في Claude أو ChatGPT أو مزوّدين آخرين أو نموذجًا محليًا منزَّلًا.",
          },
          {
            type: "plain-terms",
            text: "تثبّت التطبيق وتختار مصدر النموذج ثم تطلب من المساعد العمل على ملفاتك ومستنداتك وصفحاتك؛ وبحسب الصانع يسأل قبل أن يتصرف.",
          },
        ],
        items: [
          "الصيانة: أحدث إصدار، 1.3.6، صدر في 14 ديسمبر 2026، وأحدث تغيير في الشيفرة على الفرع master بتاريخ 25 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "النماذج: Claude وChatGPT ومزوّدون آخرون وOpenRouter ومفاتيح API، أو محرك llama.cpp مضمَّن مع نماذج مفتوحة منزَّلة؛ ولا تعمل النماذج المحلية على Android.",
          "المنصات: Windows وmacOS وLinux وAndroid؛ وتطبيق iPhone نسخة تجريبية عبر TestFlight.",
          "الترخيص: MIT للشيفرة الخاصة بـ YouCoded.",
          "الصانع: Destin's Adventures, LLC، أريزونا، الولايات المتحدة، المذكورة في سياسة الخصوصية والشروط؛ ويصفه الموقع بأنه مشروع شخص واحد.",
        ],
        callouts: [
          {
            type: "note",
            text: "تعتمد هذه المراجعة على موقع YouCoded ومستودعه وسجل التغييرات وسياسة الخصوصية والشروط وصفحة الإصدار، وقد اطلعنا عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق YouCoded ولم تشغّله ولم تقِس أداءه، لذلك لا تُقيَّم السرعة ولا جودة الإجابات ولا أمان إجراءاته.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت YouCoded",
        content: "**خيار النماذج المحلية في YouCoded يعمل على سطح المكتب فقط، ويمكن للتطبيق التصرف في ملفاتك، فتحقق من مسار النموذج ووضع الأذونات قبل الاعتماد عليه.**",
        items: [
          "ما لا يقوله العنوان: يذكر [سجل التغييرات للإصدار 1.3.5](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) كمشكلة معروفة أن صفحة النماذج المحلية تظهر على Android لكن النماذج المحلية لا تعمل على الهواتف؛ ولا يذكر الموقع حدًا أدنى للذاكرة أو القرص للنماذج المحلية.",
          "حدود معروفة: يصفه الصانع بأنه مشروع شخص واحد، وتصفه [صفحة الأمان](https://youcoded.ai/security.html) بأنه بحجم هواية، وتطبيق iPhone نسخة تجريبية عبر TestFlight، وتطلب تعليمات الصانع لنظام Windows تجاوز تحذير SmartScreen («More info» ثم «Run anyway»).",
          "احذر: يمكن للمساعد التصرف في الملفات والمتصفح؛ ويسأل قبل أن يتصرف، لكن الأسئلة الشائعة لدى الصانع تقول إن وضعًا تلقائيًا كاملًا يتيح التصرف دون سؤال. ويُستخدم Claude وChatGPT بخطتك الخاصة، وتطلب [الشروط](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) الالتزام بقواعد كل مزوّد.",
          "البدائل: تطبيقات مساعدة أخرى لسطح المكتب: [Hermes One](/ar/power-local-llm/hermes-desktop-review) و[CoWork OS](/ar/power-local-llm/cowork-os-review) و[AionUi](/ar/power-local-llm/aionui-review).",
          "ما تضيفه هذه الصفحة: التقسيم بين المحلي والسحابي في مكان واحد وحد Android الذي لا تذكره الصفحة الرئيسية.",
        ],
        note: "اطلعنا عليه في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق YouCoded ولم تختبره.",
      },
      overview: {
        id: "what-is-youcoded",
        title: "ما هو YouCoded؟",
        content: [
          "**YouCoded تطبيق مساعد ذكاء اصطناعي يمكنه العمل على ملفاتك والبحث في الويب وقراءة المستندات وكتابتها وبناء صفحات وسمات تصفها له.** بحسب README هو «تطبيق لكل شيء» مجاني ومفتوح المصدر لأنظمة Windows وmacOS وLinux وAndroid، مع وصول من المتصفح عبر الوصول عن بُعد وتطبيق iPhone في مرحلة تجريبية. تنشره Destin's Adventures, LLC على [youcoded.ai](https://youcoded.ai)، والشيفرة في [itsdestin/youcoded](https://github.com/itsdestin/youcoded).",
          "للنماذج المحلية يضمّن التطبيق محرك llama.cpp (الإصدار b13146 في ملاحظات 1.3.5) ويقدّم قائمة منتقاة من النماذج المفتوحة من عائلات Qwen وGemma وGPT-OSS بأحجام من 2B إلى 122B معامل؛ وتعرض شارة الملاءمة الذاكرة التي يحتاجها النموذج مقارنةً بذاكرة الحاسوب. والمسارات السحابية هي Claude عبر Claude Code CLI، وChatGPT عبر تسجيل الدخول، وGoogle Antigravity، وOpenRouter، ومفاتيح API.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يُنزَّل YouCoded مجانًا من youcoded.ai أو من صفحة الإصدارات على GitHub، بإصدار لكل منصة.**",
        ],
        columns: ["الخيار", "كيفية الحصول عليه"],
        rows: [
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": "الملف YouCoded-Installer-1.3.6.exe في [صفحة الإصدار](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)؛ وقد يعرض Windows تحذير SmartScreen",
          },
          {
            "الخيار": "macOS",
            "كيفية الحصول عليه": "ملفان بصيغة dmg. (Apple Silicon وIntel) في [صفحة الإصدار](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول عليه": "حزم AppImage. وdeb. وrpm. وpacman. في [صفحة الإصدار](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)",
          },
          {
            "الخيار": "Android",
            "كيفية الحصول عليه": "الملف YouCoded-1.3.6.apk في [صفحة الإصدار](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)؛ والنماذج المحلية لا تعمل على الهواتف",
          },
          {
            "الخيار": "iPhone",
            "كيفية الحصول عليه": "نسخة تجريبية عبر TestFlight؛ ويقول README إن iOS وiPadOS قيد الدراسة",
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني",
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded) (MIT)",
          },
        ],
        note: "الإصدار الذي اطلعنا عليه: 1.3.6، صدر في 14 ديسمبر 2026 بحسب صفحة الإصدار على GitHub. أحدث تغيير في الشيفرة على الفرع master بتاريخ 25 ديسمبر 2026 وقد لا يكون ضمن هذا الإصدار. أسماء الملفات كما هي مدرجة في صفحة الإصدار.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**لا ينشر YouCoded حدًا أدنى للذاكرة أو القرص للنماذج المحلية، لذا فالنموذج الذي تختاره يحدد ما يحتاجه حاسوبك.**",
        ],
        columns: ["البند", "ما تقوله المصادر"],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows وmacOS (Apple Silicon وIntel) وLinux وAndroid",
          },
          {
            "البند": "النماذج المحلية",
            "ما تقوله المصادر": "على سطح المكتب فقط؛ وتعرض شارة الملاءمة الذاكرة التي يحتاجها النموذج مقارنةً بحاسوبك",
          },
          {
            "البند": "النماذج المحلية على Android",
            "ما تقوله المصادر": "لا تعمل؛ مدرجة كمشكلة معروفة في سجل التغييرات للإصدار 1.3.5",
          },
          {
            "البند": "الذاكرة والقرص",
            "ما تقوله المصادر": "لا حد أدنى منشور؛ يعتمد على النموذج، من 2B إلى 122B معامل",
          },
          {
            "البند": "النماذج السحابية",
            "ما تقوله المصادر": "خطتك الخاصة في Claude أو ChatGPT، أو حساب OpenRouter، أو مفتاح API",
          },
          {
            "البند": "حساب GitHub",
            "ما تقوله المصادر": "تذكر الصفحة الرئيسية حسابًا مجانيًا للمزامنة والسوق؛ ويصف مربع التثبيت تسجيل الدخول بأنه اختياري",
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "مطلوب للنماذج السحابية وتنزيل النماذج والتحديثات",
          },
        ],
        note: "لا تذكر المصادر أرقام سرعة لأي نموذج. ويعرض التطبيق نفسه ما إذا كان النموذج يلائم الجهاز، ولم تتحقق PromptQuorum من ذلك.",
      },
      features: {
        id: "key-features",
        title: "الميزات التي أكدتها المصادر",
        content: [
          "**كل ما يلي مأخوذ من موقع YouCoded أو README أو سجل التغييرات، ولم يُختبر أي منه.**",
        ],
        items: [
          "**اختيار النموذج.** بحسب الموقع يمكنك التبديل بين Claude وChatGPT وGoogle Antigravity ونماذج OpenRouter والنماذج المحلية في منتصف المحادثة.",
          "**النماذج المحلية.** يشغّل محرك llama.cpp المضمَّن نماذج مفتوحة منزَّلة على حاسوبك؛ ويقول الموقع إن YouCoded يمكنه العمل دون اتصال بالكامل ودون أي اتصالات خارجية.",
          "**طلبات الإذن.** يقول الصانع إن شيئًا لا يحدث دون إذن، وإن أوضاع الأذونات تحدد ما يفعله بمفرده، وإن الأذونات الدائمة مدرجة في شاشة واحدة يمكنك فيها سحبها.",
          "**الملفات وOffice.** ترفق جدول بيانات أو مستندًا فيعمل عليه المساعد في لوحة جانبية؛ ويذكر README تحرير Word وExcel وPowerPoint ومتصفحًا يمكن للمساعد استخدامه بإذنك على سطح المكتب.",
          "**الصفحات والسمات والمهارات.** تصف صفحة أو سمة أو مهارة فيبنيها التطبيق، ويتيح سوق المجتمع مشاركتها.",
          "**المزامنة والوصول عن بُعد.** تتم المزامنة بين الأجهزة عبر حسابك الخاص على GitHub، ويمكن الوصول إلى جلسة سطح المكتب من متصفح عبر Tailscale.",
          "**الألعاب.** الشطرنج وأربعة في صف وFlappy و2048 مدمجة للعب أثناء عمله.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب سياسة الخصوصية، يرسل YouCoded افتراضيًا عدّاد استخدام يوميًا: رمز جهاز مجزّأ وإصدار التطبيق والمنصة، إضافة إلى البلد والمنطقة من عنوان IP؛ ويمكن إيقافه، ولا يرسل تطبيق iPhone أي شيء.** ويضيف الموقع أن YouCoded لا يجمع بيانات شخصية سوى عدّ المستخدمين النشطين.",
          "تتلقى النماذج السحابية مطالباتك ومرفقاتك وفق سياسات مزوّديها. وتسمّي سياسة الخصوصية والشروط الشركة Destin's Adventures, LLC، أريزونا، الولايات المتحدة، مع قانون ولاية أريزونا واجب التطبيق.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال الصانع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق ولا شيفرته المصدرية للتحقق منها.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو سطح المكتب الذين يريدون مساعدًا مفتوح المصدر** يمكنه استخدام خطتهم الخاصة في Claude أو ChatGPT أو مزوّدين آخرين أو نموذجًا محليًا منزَّلًا.",
          "**من يريدون خيار العمل دون اتصال على سطح المكتب** ويقبلون تنزيل نموذج يلائم ذاكرتهم.",
          "**قرّاء يقبلون مشروع شخص واحد** وتحذير SmartScreen على Windows.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**النماذج المحلية على الهواتف.** بحسب سجل التغييرات لا تعمل على Android.",
          "**السرعة وجودة الإجابات.** لم تشغّل PromptQuorum أي نموذج، ولا تذكر المصادر أرقامًا.",
          "**متطلبات العتاد.** لا حد أدنى منشور للذاكرة أو القرص للنماذج المحلية.",
          "**أمان الإجراءات.** لم نتحقق من موثوقية طلبات الإذن ولا مما يستطيعه الوضع التلقائي الكامل.",
          "**قواعد المزوّدين.** لم نتحقق من ملاءمة استخدام خطة Claude أو ChatGPT داخل تطبيق طرف ثالث لشروط المزوّد؛ وتترك الشروط ذلك للمستخدم.",
          "**أقوال الخصوصية.** لم تُقارن بالشيفرة المصدرية ولا بحركة الشبكة.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: ["التطبيق", "المنصات", "السعر / الترخيص", "الفرق الأبرز"],
        rows: [
          {
            "التطبيق": "[Hermes One](/ar/power-local-llm/hermes-desktop-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "تطبيق سطح مكتب من المجتمع لـ Hermes Agent، بخوادم نماذج محلية أو مزوّدين سحابيين",
          },
          {
            "التطبيق": "[CoWork OS](/ar/power-local-llm/cowork-os-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "وكيل لسطح المكتب بملفات تعريف موافقة يمكنه العمل مع Ollama؛ وتشير مراجعته إلى مثبّتات غير موثَّقة ولا موقّعة رقميًا",
          },
          {
            "التطبيق": "[AionUi](/ar/power-local-llm/aionui-review)",
            "المنصات": "Mac وWindows وLinux، استضافة ذاتية",
            "السعر / الترخيص": "التطبيق مجاني / Apache-2.0",
            "الفرق الأبرز": "تطبيق وكلاء رسومي فوق نماذج محلية أو سحابية؛ ويقول الفريق إن نسخة الموقع الجديدة تتطلب تسجيل الدخول",
          },
        ],
        note: "قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل YouCoded.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل تعمل النماذج المحلية في تطبيق Android؟",
            a: "لا. يذكر سجل التغييرات للإصدار 1.3.5 كمشكلة معروفة أن إعدادات المساعد تعرض صفحة النماذج المحلية على Android، لكن النماذج المحلية لا تعمل على الهواتف.",
          },
          {
            q: "هل يمكنني استخدام خطتي في Claude أو ChatGPT؟",
            a: "بحسب الصانع يعمل YouCoded مع اشتراكك الخاص في Claude أو ChatGPT. وتطلب الشروط الالتزام بشروط كل مزوّد، بما فيها قواعده بشأن استخدام الحساب في تطبيقات أخرى، وتقول إن YouCoded لا يوفّر أي خدمة ذكاء اصطناعي ولا يعيد بيعها ولا يدفع ثمنها؛ فراجع قواعد مزوّدك.",
          },
          {
            q: "هل يمكنني إيقاف عدّاد الاستخدام؟",
            a: "نعم، بحسب سياسة الخصوصية يمكن إيقاف العدّاد اليومي، ولا يرسل تطبيق iPhone أي شيء.",
          },
          {
            q: "هل يوجد تطبيق iPhone؟",
            a: "توجد نسخة تجريبية عبر TestFlight؛ ويقول README إن iOS وiPadOS قيد الدراسة.",
          },
          {
            q: "من يصنع YouCoded وأين أبلّغ عن المشكلات؟",
            a: "تذكر سياسة الخصوصية والشروط Destin's Adventures, LLC. تُرسل الأخطاء والأفكار إلى [متتبع المشكلات على GitHub](https://github.com/itsdestin/youcoded/issues)؛ وتُبلَّغ مشكلات الأمان بشكل خاص وفق سياسة الأمان للمشروع.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "YouCoded تطبيق مساعد مجاني ومفتوح المصدر يتيح الاختيار بين خطتك الخاصة في Claude أو ChatGPT ومزوّدين آخرين ونموذج محلي منزَّل، ويذكر سجل التغييرات حد Android بوضوح. في المقابل لا تعمل النماذج المحلية على Android، وهو مشروع شخص واحد، ويتطلب مثبّت Windows تجاوز تحذير SmartScreen، وتطبيق iPhone نسخة تجريبية، ولا يوجد حد أدنى منشور للعتاد للنماذج المحلية، ولم تختبر PromptQuorum أيًّا من ادعاءاته عن الخصوصية أو الأمان أو تسجيل الدخول. يناسب مستخدمي سطح المكتب الذين يريدون مساعدًا واحدًا فوق عدة مصادر للنماذج؛ ومن يحتاج نماذج محلية على الهاتف فعليه أن ينظر أولًا في البدائل أعلاه.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع YouCoded](https://youcoded.ai) — وصف المنتج والميزات والتنزيلات والأسئلة الشائعة، اطلعنا عليه في 25 ديسمبر 2026.",
          "[ملف README لـ YouCoded](https://github.com/itsdestin/youcoded) — المنصات والميزات والترخيص، اطلعنا عليه في 25 ديسمبر 2026.",
          "[سجل التغييرات](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — النماذج المحلية ومشكلة Android المعروفة وإصدار llama.cpp، اطلعنا عليه في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://youcoded.ai/privacy.html) و[الشروط](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — عدّاد الاستخدام والشركة وقواعد المزوّدين، اطلعنا عليهما في 25 ديسمبر 2026.",
          "[الإصدار v1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — الملفات وتاريخ النشر، 14 ديسمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Hermes One](/ar/power-local-llm/hermes-desktop-review) — تطبيق سطح مكتب من المجتمع لـ Hermes Agent.",
          "[مراجعة CoWork OS](/ar/power-local-llm/cowork-os-review) — وكيل مجاني لسطح المكتب بملفات تعريف موافقة.",
          "[مراجعة AionUi](/ar/power-local-llm/aionui-review) — تطبيق وكلاء رسومي فوق نماذج محلية أو سحابية.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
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
    title: "YouCoded 点评：开源 AI 助手应用，但 Android 上无法运行本地模型",
    seoTitle: "YouCoded 点评：本地模型无法在 Android 上运行",
    intro: "YouCoded 是一款免费的 MIT 许可助手应用，支持 Windows、macOS、Linux 和 Android，可使用你自己的 Claude 或 ChatGPT 套餐、其他服务商，或下载的本地模型。本点评依据官方网站、项目的 README、更新日志、隐私政策和服务条款以及 v1.3.6 版本，于 2026 年 12 月 25 日查阅；PromptQuorum 没有安装或测试过 YouCoded。",
    metaDescription: "YouCoded 是免费开源的 AI 助手应用，支持桌面和 Android。本地模型可在桌面运行，Android 上不能。本文介绍所需配置、隐私说明与限制。",
    twitterDescription: "YouCoded 点评：免费开源的桌面与 Android AI 助手。本地模型只能在桌面运行。所需配置与未经验证之处。",
    audience: "正在考虑开源 AI 助手应用的读者，想了解它能用哪些模型、本地模型在哪里能用、哪里不能用、默认会发送什么，以及资料对其安全和隐私说法中哪些尚未证实。",
    readTime: "阅读约7分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "YouCoded 点评",
    targetKeywords: [
      "youcoded 点评",
      "youcoded 本地模型",
      "开源 ai 助手应用",
      "youcoded android",
      "youcoded claude chatgpt 套餐",
      "支持本地模型的 ai 助手应用",
      "youcoded 隐私",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded（1.3.6 版）是一款免费的开源助手应用，可使用 Claude、ChatGPT、其他服务商或下载的本地模型。** **据其自身的更新日志，本地模型无法在 Android 手机上运行，因此离线选项只适用于桌面版。**",
    quickAnswerTop: {
      zh: {
        question: "YouCoded 能在所有平台上运行本地模型吗？",
        answer: "不能。桌面版可通过内置的 llama.cpp 引擎运行下载的开放模型，但更新日志把“本地模型无法在 Android 手机上运行”列为已知问题。因此在手机上，模型来自云端服务商。",
        bullets: [
          "采用 MIT 许可，免费；代码公开。",
          "模型：通过 Claude Code CLI 使用 Claude，通过登录使用 ChatGPT，其他服务商，OpenRouter 或 API 密钥，或本地模型。",
          "应用在操作前会先询问；据作者说，全自动模式可让它不经询问直接操作。",
          "据隐私政策，每日一次的使用计数默认开启，可以关闭。",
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
        label: "安装 YouCoded 之前",
        anchor: "before-you-install",
      },
      {
        label: "YouCoded 是什么？",
        anchor: "what-is-youcoded",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "运行要求",
        anchor: "requirements",
      },
      {
        label: "资料确认的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "适合谁使用",
        anchor: "who-should-use",
      },
      {
        label: "我们无法核实的内容",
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
        label: "资料来源",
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
            text: "YouCoded 是一款免费开源的桌面与 Android AI 助手应用，可使用你自己的 Claude 或 ChatGPT 套餐、其他服务商或下载的本地模型。",
          },
          {
            type: "plain-terms",
            text: "安装应用，选择模型来源，然后让助手处理你的文件、文档和页面；据作者说，它在操作前会先询问。",
          },
        ],
        items: [
          "维护情况：最新版本 1.3.6 发布于 2026 年 12 月 14 日，master 分支最新的代码变更是 2026 年 12 月 25 日，因此不适用项目停更警告。",
          "模型：Claude、ChatGPT、其他服务商、OpenRouter、API 密钥，或内置 llama.cpp 引擎配合下载的开放模型；本地模型无法在 Android 上运行。",
          "平台：Windows、macOS、Linux 和 Android；iPhone 版是 TestFlight 测试版。",
          "许可：YouCoded 自身代码采用 MIT。",
          "作者：Destin's Adventures, LLC，美国亚利桑那州，见隐私政策和服务条款；网站称这是一人项目。",
        ],
        callouts: [
          {
            type: "note",
            text: "本点评依据 YouCoded 的网站、代码仓库、更新日志、隐私政策、服务条款和版本发布页，于 2026 年 12 月 25 日查阅。PromptQuorum 没有安装、运行或测量过 YouCoded，因此不评估速度、回答质量和其操作的安全性。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 YouCoded 之前",
        content: "**YouCoded 的本地模型选项只能在桌面使用，而且应用可以操作你的文件，依赖它之前请先确认模型来源和权限模式。**",
        items: [
          "标题没有说明的一点：[1.3.5 更新日志](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md)把“本地模型页面在 Android 上也会显示，但本地模型无法在手机上运行”列为已知问题；网站也没有给出本地模型所需的最低内存或磁盘空间。",
          "已知限制：作者称这是一人项目，[安全页面](https://youcoded.ai/security.html)称其为业余规模，iPhone 版是 TestFlight 测试版，作者的 Windows 说明要求你点过 SmartScreen 警告（“更多信息”，然后“仍要运行”）。",
          "请注意：助手可以操作文件和浏览器；它在操作前会询问，但作者的常见问题说，全自动模式可让它不经询问直接操作。Claude 和 ChatGPT 使用你自己的套餐，[服务条款](https://github.com/itsdestin/youcoded/blob/master/TERMS.md)要求你遵守各服务商的规则。",
          "替代方案：其他桌面助手应用有 [Hermes One](/zh/power-local-llm/hermes-desktop-review)、[CoWork OS](/zh/power-local-llm/cowork-os-review) 和 [AionUi](/zh/power-local-llm/aionui-review)。",
          "本页补充的内容：把本地与云端的划分集中在一处，并说明首页没有提到的 Android 限制。",
        ],
        note: "查阅于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 YouCoded。",
      },
      overview: {
        id: "what-is-youcoded",
        title: "YouCoded 是什么？",
        content: [
          "**YouCoded 是一款 AI 助手应用，可处理你的文件、搜索网页、读写文档，并按你的描述构建页面和主题。** 据 README，它是面向 Windows、macOS、Linux 和 Android 的免费开源“万能应用”，可通过远程访问在浏览器中使用，iPhone 版处于测试阶段。它由 Destin's Adventures, LLC 发布，网站为 [youcoded.ai](https://youcoded.ai)，代码在 [itsdestin/youcoded](https://github.com/itsdestin/youcoded)。",
          "对于本地模型，应用内置 llama.cpp 引擎（1.3.5 说明中的版本为 b13146），并提供来自 Qwen、Gemma 和 GPT-OSS 系列、参数量从 2B 到 122B 的精选开放模型列表；适配徽章会显示模型所需内存与电脑内存的对比。云端途径包括通过 Claude Code CLI 使用 Claude、通过登录使用 ChatGPT、Google Antigravity、OpenRouter 和 API 密钥。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: ["**YouCoded 可从 youcoded.ai 或 GitHub 发布页免费下载，每个平台对应一个版本。**"],
        columns: ["选项", "获取方式"],
        rows: [
          {
            "选项": "Windows",
            "获取方式": "[发布页](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)上的 YouCoded-Installer-1.3.6.exe；Windows 可能显示 SmartScreen 警告",
          },
          {
            "选项": "macOS",
            "获取方式": "[发布页](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)上有两个 .dmg 文件（Apple Silicon 和 Intel）",
          },
          {
            "选项": "Linux",
            "获取方式": "[发布页](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)上有 .AppImage、.deb、.rpm 和 .pacman 软件包",
          },
          {
            "选项": "Android",
            "获取方式": "[发布页](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)上的 YouCoded-1.3.6.apk；本地模型无法在手机上运行",
          },
          {
            "选项": "iPhone",
            "获取方式": "TestFlight 测试版；README 称 iOS 和 iPadOS 仍在探索中",
          },
          {
            "选项": "价格",
            "获取方式": "免费",
          },
          {
            "选项": "官方网站",
            "获取方式": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            "选项": "隐私政策",
            "获取方式": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded)（MIT）",
          },
        ],
        note: "查阅的版本：1.3.6，据 GitHub 发布页发布于 2026 年 12 月 14 日。master 分支最新的代码变更是 2026 年 12 月 25 日，可能不在该版本中。文件名以发布页所列为准。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: ["**YouCoded 没有公布本地模型所需的最低内存或磁盘空间，因此你选的模型决定了电脑的需求。**"],
        columns: ["项目", "资料所述"],
        rows: [
          {
            "项目": "操作系统",
            "资料所述": "Windows、macOS（Apple Silicon 和 Intel）、Linux、Android",
          },
          {
            "项目": "本地模型",
            "资料所述": "仅限桌面；适配徽章显示模型所需内存与你电脑内存的对比",
          },
          {
            "项目": "Android 上的本地模型",
            "资料所述": "无法运行；列为 1.3.5 更新日志中的已知问题",
          },
          {
            "项目": "内存与磁盘",
            "资料所述": "未公布最低要求；取决于模型，参数量从 2B 到 122B",
          },
          {
            "项目": "云端模型",
            "资料所述": "你自己的 Claude 或 ChatGPT 套餐、OpenRouter 账号或 API 密钥",
          },
          {
            "项目": "GitHub 账号",
            "资料所述": "首页称同步和应用市场需要免费账号；安装对话框称登录为可选",
          },
          {
            "项目": "网络",
            "资料所述": "云端模型、模型下载和更新需要联网",
          },
        ],
        note: "资料中没有任何模型的速度数字。模型是否适配由应用自己显示，PromptQuorum 没有核实。",
      },
      features: {
        id: "key-features",
        title: "资料确认的功能",
        content: ["**以下内容均来自 YouCoded 网站、README 或更新日志，均未经测试。**"],
        items: [
          "**模型选择。** 据网站，你可以在对话进行中在 Claude、ChatGPT、Google Antigravity、OpenRouter 模型和本地模型之间切换。",
          "**本地模型。** 内置的 llama.cpp 引擎在你的电脑上运行下载的开放模型；据网站，YouCoded 可以在没有任何外部连接的情况下完全离线运行。",
          "**权限确认。** 作者称，没有许可什么都不会发生，权限模式设定它能自行做多少，长期权限会列在一个页面上供你撤销。",
          "**文件与 Office。** 附上电子表格或文档，助手会在侧边面板中处理；README 提到 Word、Excel 和 PowerPoint 编辑，以及助手在桌面上经你许可可使用的浏览器。",
          "**页面、主题和技能。** 你描述一个页面、主题或技能，应用就会构建它，并通过社区市场分享。",
          "**同步与远程访问。** 跨设备同步通过你自己的私有 GitHub 进行，桌面会话可通过 Tailscale 从浏览器访问。",
          "**游戏。** 内置国际象棋、四子棋、Flappy 和 2048，可在它工作时游玩。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据隐私政策，YouCoded 默认每天发送一次使用计数：哈希处理的设备码、应用版本和平台，以及根据 IP 地址得出的国家和地区；可以关闭，iPhone 版不发送任何计数。** 网站补充说，除活跃用户计数外，YouCoded 不收集个人数据。",
          "云端模型按各服务商自己的政策接收你的提示和附件。隐私政策和服务条款将 Destin's Adventures, LLC（美国亚利桑那州）列为公司，适用亚利桑那州法律。",
        ],
        callouts: [
          {
            type: "note",
            text: "这些是作者的说法，不是审计结果。PromptQuorum 没有为此检查应用的网络流量或源代码。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁使用",
        items: [
          "**想要开源助手的桌面用户**，希望使用自己的 Claude 或 ChatGPT 套餐、其他服务商或下载的本地模型。",
          "**想在桌面上有离线选项的人**，并愿意下载与自己内存相匹配的模型。",
          "**能接受一人项目的读者**，以及 Windows 上的 SmartScreen 警告。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们无法核实的内容",
        items: [
          "**手机上的本地模型。** 据更新日志，Android 上无法运行。",
          "**速度与回答质量。** PromptQuorum 没有运行任何模型，资料中也没有数字。",
          "**硬件需求。** 没有公布本地模型的最低内存或磁盘空间。",
          "**操作的安全性。** 权限确认有多可靠、全自动模式能做什么，均未核实。",
          "**服务商的规则。** 在第三方应用中使用 Claude 或 ChatGPT 套餐是否符合服务商条款，未经核实；服务条款把这一点交给用户。",
          "**隐私说法。** 未与源代码或网络流量核对。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: ["应用", "平台", "价格 / 许可证", "主要区别"],
        rows: [
          {
            "应用": "[Hermes One](/zh/power-local-llm/hermes-desktop-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向 Hermes Agent 的社区桌面应用，支持本地模型服务器或云端服务商",
          },
          {
            "应用": "[CoWork OS](/zh/power-local-llm/cowork-os-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带审批配置文件的桌面智能体，可配合 Ollama 运行；其点评提到安装程序未经公证也无代码签名",
          },
          {
            "应用": "[AionUi](/zh/power-local-llm/aionui-review)",
            "平台": "Mac、Windows、Linux、自托管",
            "价格 / 许可证": "应用免费 / Apache-2.0",
            "主要区别": "基于本地或云端模型的图形化智能体应用；团队称新的网站版需要登录",
          },
        ],
        note: "选择前请在各应用自己的页面上比较当前的价格、许可证和平台；它们都没有与 YouCoded 对比测试过。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "本地模型能在 Android 应用中运行吗？",
            a: "不能。1.3.5 更新日志把“助手设置在 Android 上也会显示本地模型页面，但本地模型无法在手机上运行”列为已知问题。",
          },
          {
            q: "我可以使用自己的 Claude 或 ChatGPT 套餐吗？",
            a: "据作者说，YouCoded 可配合你自己的 Claude 或 ChatGPT 订阅使用。服务条款要求你遵守各服务商的条款，包括关于在其他应用中使用账号的规定，并称 YouCoded 不提供、不转售也不支付任何 AI 服务；请查看你所用服务商的规则。",
          },
          {
            q: "可以关闭使用计数吗？",
            a: "可以，据隐私政策，每日计数可以关闭，iPhone 版不发送任何计数。",
          },
          {
            q: "有 iPhone 版吗？",
            a: "有 TestFlight 测试版；README 称 iOS 和 iPadOS 仍在探索中。",
          },
          {
            q: "YouCoded 由谁制作，问题该在哪里反馈？",
            a: "隐私政策和服务条款列出了 Destin's Adventures, LLC。错误和想法请提交到 [GitHub 问题页](https://github.com/itsdestin/youcoded/issues)；安全问题按项目的安全政策私下报告。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "YouCoded 是一款免费开源的助手应用，可在你自己的 Claude 或 ChatGPT 套餐、其他服务商和下载的本地模型之间选择，更新日志也坦率说明了 Android 的限制。另一方面，本地模型无法在 Android 上运行，它是一人项目，Windows 安装程序需要点过 SmartScreen 警告，iPhone 版是测试版，本地模型的最低硬件要求未公布，而且 PromptQuorum 没有测试其隐私、安全或登录方面的任何说法。它适合想在多个模型来源之上使用同一个助手的桌面用户；如果你需要在手机上使用本地模型，请先看上面的替代方案。",
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[YouCoded 官方网站](https://youcoded.ai) — 产品说明、功能、下载和常见问题，查阅于 2026 年 12 月 25 日。",
          "[YouCoded README](https://github.com/itsdestin/youcoded) — 平台、功能和许可证，查阅于 2026 年 12 月 25 日。",
          "[更新日志](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — 本地模型、Android 已知问题和 llama.cpp 版本，查阅于 2026 年 12 月 25 日。",
          "[隐私政策](https://youcoded.ai/privacy.html)和[服务条款](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — 使用计数、公司和服务商规则，查阅于 2026 年 12 月 25 日。",
          "[v1.3.6 版本](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — 文件和发布日期，2026 年 12 月 14 日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Hermes One 点评](/zh/power-local-llm/hermes-desktop-review) — 面向 Hermes Agent 的社区桌面应用。",
          "[CoWork OS 点评](/zh/power-local-llm/cowork-os-review) — 带审批配置文件的免费桌面智能体。",
          "[AionUi 点评](/zh/power-local-llm/aionui-review) — 基于本地或云端模型的图形化智能体应用。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。",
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
    title: "YouCoded 리뷰: 오픈소스 AI 어시스턴트, 하지만 Android에서는 로컬 모델 미지원",
    seoTitle: "YouCoded 리뷰: Android에서 로컬 모델은 작동 안 함",
    intro: "YouCoded는 Windows, macOS, Linux, Android용 무료 MIT 라이선스 어시스턴트 앱으로, 본인의 Claude 또는 ChatGPT 요금제, 다른 제공업체, 내려받은 로컬 모델로 쓸 수 있습니다. 이 리뷰는 공식 사이트, 프로젝트의 README, 변경 기록, 개인정보 처리방침, 이용약관, v1.3.6 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 하며, PromptQuorum은 YouCoded를 설치하거나 테스트하지 않았습니다.",
    metaDescription: "YouCoded는 데스크톱과 Android용 무료 오픈소스 AI 어시스턴트 앱입니다. 로컬 모델은 데스크톱에서 작동하고 Android에서는 작동하지 않습니다. 요구 사항과 제한.",
    twitterDescription: "YouCoded 리뷰: 데스크톱과 Android용 무료 오픈소스 AI 어시스턴트. 로컬 모델은 데스크톱에서만 작동. 요구 사항과 미확인 사항.",
    audience: "오픈소스 AI 어시스턴트 앱을 검토 중이며, 쓸 수 있는 모델, 로컬 모델이 작동하는 곳과 작동하지 않는 곳, 기본으로 전송되는 정보, 그리고 안전과 개인정보 주장 가운데 자료가 확인하지 않은 부분을 알고 싶은 독자.",
    readTime: "7분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "YouCoded 리뷰",
    targetKeywords: [
      "youcoded 리뷰",
      "youcoded 로컬 모델",
      "오픈소스 ai 어시스턴트 앱",
      "youcoded android",
      "youcoded claude chatgpt 요금제",
      "로컬 모델 지원 ai 어시스턴트 앱",
      "youcoded 개인정보",
    ],
    current_models_mentioned: ["Qwen", "Gemma", "GPT-OSS"],
    leadAnswerBlock: "**YouCoded(버전 1.3.6)는 Claude, ChatGPT, 다른 제공업체, 내려받은 로컬 모델과 함께 쓰는 무료 오픈소스 어시스턴트 앱입니다.** **자체 변경 기록에 따르면 Android 휴대폰에서는 로컬 모델이 작동하지 않으므로, 오프라인 옵션은 데스크톱 앱에만 해당합니다.**",
    quickAnswerTop: {
      ko: {
        question: "YouCoded는 모든 플랫폼에서 로컬 모델을 실행하나요?",
        answer: "아니요. 데스크톱 앱은 내장된 llama.cpp 엔진으로 내려받은 오픈 모델을 실행할 수 있지만, 변경 기록은 Android 휴대폰에서 로컬 모델이 작동하지 않는 것을 알려진 문제로 올려 두었습니다. 따라서 휴대폰에서는 모델이 클라우드 제공업체에서 옵니다.",
        bullets: [
          "MIT 라이선스로 무료이며 코드는 공개되어 있습니다.",
          "모델: Claude Code CLI를 통한 Claude, 로그인을 통한 ChatGPT, 다른 제공업체, OpenRouter 또는 API 키, 또는 로컬 모델.",
          "앱은 동작 전에 먼저 묻습니다. 제작자에 따르면 완전 자동 모드에서는 묻지 않고 동작할 수 있습니다.",
          "개인정보 처리방침에 따르면 하루 한 번의 사용 집계가 기본으로 켜져 있으며 끌 수 있습니다.",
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
        label: "YouCoded 설치 전에",
        anchor: "before-you-install",
      },
      {
        label: "YouCoded란 무엇인가",
        anchor: "what-is-youcoded",
      },
      {
        label: "입수 방법",
        anchor: "get-it",
      },
      {
        label: "요구 사항",
        anchor: "requirements",
      },
      {
        label: "자료로 확인된 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "이런 분께 적합",
        anchor: "who-should-use",
      },
      {
        label: "확인하지 못한 내용",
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
            text: "YouCoded는 본인의 Claude 또는 ChatGPT 요금제, 다른 제공업체, 내려받은 로컬 모델을 쓸 수 있는 데스크톱·Android용 무료 오픈소스 AI 어시스턴트 앱입니다.",
          },
          {
            type: "plain-terms",
            text: "앱을 설치하고 모델 출처를 고른 뒤 어시스턴트에게 파일, 문서, 페이지 작업을 맡깁니다. 제작자에 따르면 동작 전에 먼저 묻습니다.",
          },
        ],
        items: [
          "유지보수: 최신 릴리스인 버전 1.3.6은 2026년 12월 14일, master 브랜치의 최신 코드 변경은 2026년 12월 25일로, 방치 프로젝트 경고는 해당하지 않습니다.",
          "모델: Claude, ChatGPT, 다른 제공업체, OpenRouter, API 키, 또는 내려받은 오픈 모델을 쓰는 내장 llama.cpp 엔진. 로컬 모델은 Android에서 작동하지 않습니다.",
          "플랫폼: Windows, macOS, Linux, Android. iPhone 앱은 TestFlight 베타입니다.",
          "라이선스: YouCoded 자체 코드는 MIT.",
          "제작자: Destin's Adventures, LLC(미국 애리조나). 개인정보 처리방침과 이용약관에 기재되어 있으며, 사이트는 1인 프로젝트라고 밝힙니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 YouCoded의 사이트, 저장소, 변경 기록, 개인정보 처리방침, 이용약관, 릴리스 페이지를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 YouCoded를 설치, 실행, 측정하지 않았으므로 속도, 답변 품질, 동작의 안전성은 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "YouCoded 설치 전에",
        content: "**YouCoded의 로컬 모델 옵션은 데스크톱에서만 작동하고 앱이 파일에 작업할 수 있으므로, 의존하기 전에 모델 경로와 권한 모드를 확인하세요.**",
        items: [
          "제목에 나오지 않는 점: [1.3.5 변경 기록](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md)은 로컬 모델 페이지가 Android에도 표시되지만 로컬 모델은 휴대폰에서 작동하지 않는다는 점을 알려진 문제로 올렸습니다. 사이트는 로컬 모델에 필요한 최소 메모리나 디스크도 밝히지 않습니다.",
          "알려진 제한: 제작자는 1인 프로젝트라고 설명하고, [보안 페이지](https://youcoded.ai/security.html)는 취미 규모라고 하며, iPhone 앱은 TestFlight 베타이고, 제작자의 Windows 안내는 SmartScreen 경고(\"추가 정보\" 후 \"실행\")를 넘어가라고 안내합니다.",
          "주의: 어시스턴트는 파일과 브라우저에 작업할 수 있습니다. 동작 전에 묻지만, 제작자의 FAQ에 따르면 완전 자동 모드에서는 묻지 않고 동작할 수 있습니다. Claude와 ChatGPT는 본인 요금제로 쓰며, [이용약관](https://github.com/itsdestin/youcoded/blob/master/TERMS.md)은 각 제공업체의 규칙을 따르라고 안내합니다.",
          "대안: 다른 데스크톱 어시스턴트 앱으로 [Hermes One](/ko/power-local-llm/hermes-desktop-review), [CoWork OS](/ko/power-local-llm/cowork-os-review), [AionUi](/ko/power-local-llm/aionui-review)가 있습니다.",
          "이 페이지가 더하는 것: 로컬과 클라우드의 구분을 한곳에 모았고, 홈페이지가 언급하지 않는 Android 제한을 알려 줍니다.",
        ],
        note: "2026년 12월 25일에 확인했습니다. PromptQuorum은 YouCoded를 설치하거나 테스트하지 않았습니다.",
      },
      overview: {
        id: "what-is-youcoded",
        title: "YouCoded란 무엇인가",
        content: [
          "**YouCoded는 파일을 다루고, 웹을 검색하고, 문서를 읽고 쓰며, 말로 설명한 페이지와 테마를 만들 수 있는 AI 어시스턴트 앱입니다.** README에 따르면 Windows, macOS, Linux, Android용 무료 오픈소스 \"만능 앱\"이며 원격 접속으로 브라우저에서도 쓸 수 있고 iPhone 앱은 베타입니다. 공개한 곳은 Destin's Adventures, LLC이며, 사이트는 [youcoded.ai](https://youcoded.ai), 코드는 [itsdestin/youcoded](https://github.com/itsdestin/youcoded)에 있습니다.",
          "로컬 모델용으로 앱은 llama.cpp 엔진(1.3.5 노트 기준 빌드 b13146)을 내장하고, Qwen, Gemma, GPT-OSS 계열의 2B에서 122B 파라미터까지 엄선한 오픈 모델 목록을 제공합니다. 적합도 배지가 모델에 필요한 메모리와 컴퓨터가 가진 메모리를 비교해 보여 줍니다. 클라우드 경로는 Claude Code CLI를 통한 Claude, 로그인을 통한 ChatGPT, Google Antigravity, OpenRouter, API 키입니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**YouCoded는 youcoded.ai 또는 GitHub 릴리스 페이지에서 무료로 내려받으며, 플랫폼마다 빌드가 하나씩 있습니다.**",
        ],
        columns: ["옵션", "입수 방법"],
        rows: [
          {
            "옵션": "Windows",
            "입수 방법": "[릴리스 페이지](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)의 YouCoded-Installer-1.3.6.exe. Windows가 SmartScreen 경고를 표시할 수 있음",
          },
          {
            "옵션": "macOS",
            "입수 방법": "[릴리스 페이지](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)에 .dmg 파일 2개(Apple Silicon과 Intel)",
          },
          {
            "옵션": "Linux",
            "입수 방법": "[릴리스 페이지](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)에 .AppImage, .deb, .rpm, .pacman 패키지",
          },
          {
            "옵션": "Android",
            "입수 방법": "[릴리스 페이지](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6)의 YouCoded-1.3.6.apk. 로컬 모델은 휴대폰에서 작동하지 않음",
          },
          {
            "옵션": "iPhone",
            "입수 방법": "TestFlight 베타. README는 iOS와 iPadOS를 검토 중이라고 밝힘",
          },
          {
            "옵션": "가격",
            "입수 방법": "무료",
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[youcoded.ai](https://youcoded.ai)",
          },
          {
            "옵션": "개인정보 처리방침",
            "입수 방법": "[youcoded.ai/privacy.html](https://youcoded.ai/privacy.html)",
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "[github.com/itsdestin/youcoded](https://github.com/itsdestin/youcoded) (MIT)",
          },
        ],
        note: "확인한 버전: 1.3.6, GitHub 릴리스 페이지에 따르면 2026년 12월 14일에 공개되었습니다. master 브랜치의 최신 코드 변경은 2026년 12월 25일이며 이 릴리스에 들어 있지 않을 수 있습니다. 파일 이름은 릴리스 페이지에 적힌 대로입니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**YouCoded는 로컬 모델에 필요한 최소 메모리나 디스크를 공개하지 않으므로, 고른 모델이 컴퓨터에 필요한 사양을 정합니다.**",
        ],
        columns: ["항목", "자료의 설명"],
        rows: [
          {
            "항목": "운영체제",
            "자료의 설명": "Windows, macOS(Apple Silicon과 Intel), Linux, Android",
          },
          {
            "항목": "로컬 모델",
            "자료의 설명": "데스크톱에서만. 적합도 배지가 모델에 필요한 메모리와 컴퓨터의 메모리를 비교해 표시",
          },
          {
            "항목": "Android의 로컬 모델",
            "자료의 설명": "작동하지 않음. 1.3.5 변경 기록에 알려진 문제로 기재",
          },
          {
            "항목": "메모리와 디스크",
            "자료의 설명": "최소치 미공개. 2B에서 122B 파라미터까지 모델에 따라 다름",
          },
          {
            "항목": "클라우드 모델",
            "자료의 설명": "본인의 Claude 또는 ChatGPT 요금제, OpenRouter 계정 또는 API 키",
          },
          {
            "항목": "GitHub 계정",
            "자료의 설명": "홈페이지는 동기화와 마켓플레이스에 무료 계정이 필요하다고 기재. 설치 대화상자는 로그인이 선택 사항이라고 안내",
          },
          {
            "항목": "인터넷",
            "자료의 설명": "클라우드 모델, 모델 다운로드, 업데이트에 필요",
          },
        ],
        note: "자료에는 어느 모델의 속도 수치도 없습니다. 모델이 들어맞는지는 앱이 직접 표시하며, PromptQuorum은 확인하지 않았습니다.",
      },
      features: {
        id: "key-features",
        title: "자료로 확인된 기능",
        content: [
          "**아래 내용은 모두 YouCoded 사이트, README, 변경 기록에서 가져온 것이며, 어느 것도 테스트하지 않았습니다.**",
        ],
        items: [
          "**모델 선택.** 사이트에 따르면 대화 도중에도 Claude, ChatGPT, Google Antigravity, OpenRouter 모델, 로컬 모델 사이를 전환할 수 있습니다.",
          "**로컬 모델.** 내장 llama.cpp 엔진이 내려받은 오픈 모델을 내 컴퓨터에서 실행합니다. 사이트에 따르면 YouCoded는 외부 연결 없이 완전히 오프라인으로 동작할 수 있습니다.",
          "**권한 확인.** 제작자에 따르면 허락 없이는 아무 일도 일어나지 않으며, 권한 모드가 스스로 할 수 있는 범위를 정하고, 상시 권한은 한 화면에 목록으로 나와 철회할 수 있습니다.",
          "**파일과 Office.** 스프레드시트나 문서를 첨부하면 어시스턴트가 옆 패널에서 작업합니다. README에는 Word, Excel, PowerPoint 편집과 데스크톱에서 허락을 받아 어시스턴트가 쓸 수 있는 브라우저가 나옵니다.",
          "**페이지, 테마, 스킬.** 페이지, 테마, 스킬을 말로 설명하면 앱이 만들고, 커뮤니티 마켓플레이스에서 공유합니다.",
          "**동기화와 원격 접속.** 기기 간 동기화는 내 비공개 GitHub를 거치며, 데스크톱 세션은 Tailscale을 통해 브라우저에서 접속할 수 있습니다.",
          "**게임.** 작업하는 동안 즐기도록 체스, 사목, Flappy, 2048이 내장되어 있습니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개인정보 처리방침에 따르면 YouCoded는 기본으로 하루 한 번 사용 집계를 보냅니다. 해시된 기기 코드, 앱 버전과 플랫폼, IP 주소로 파악한 국가와 지역이 포함되며, 끌 수 있고 iPhone 앱은 아무것도 보내지 않습니다.** 사이트는 활성 사용자 수 집계 외에는 개인 데이터를 수집하지 않는다고 덧붙입니다.",
          "클라우드 모델은 프롬프트와 첨부 파일을 각 제공업체 자체의 정책에 따라 받습니다. 개인정보 처리방침과 이용약관은 회사를 Destin's Adventures, LLC(미국 애리조나)로 적고, 준거법은 애리조나주 법입니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 제작자의 설명이지 감사 결과가 아닙니다. PromptQuorum은 이를 확인하려고 앱의 네트워크 트래픽이나 소스 코드를 점검하지 않았습니다.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합",
        items: [
          "**오픈소스 어시스턴트를 원하는 데스크톱 사용자**로, 본인의 Claude 또는 ChatGPT 요금제, 다른 제공업체, 내려받은 로컬 모델을 쓰고 싶은 사람.",
          "**데스크톱에서 오프라인 옵션을 원하는 사람**으로, 메모리에 맞는 모델을 내려받을 수 있는 사람.",
          "**1인 프로젝트를 받아들일 수 있는 독자**로, Windows의 SmartScreen 경고도 감수할 수 있는 사람.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 내용",
        items: [
          "**휴대폰의 로컬 모델.** 변경 기록에 따르면 Android에서는 작동하지 않습니다.",
          "**속도와 답변 품질.** PromptQuorum은 어떤 모델도 실행하지 않았고 자료에도 수치가 없습니다.",
          "**하드웨어 요구 사항.** 로컬 모델의 최소 메모리와 디스크는 공개되어 있지 않습니다.",
          "**동작의 안전성.** 권한 확인이 얼마나 확실히 작동하는지, 완전 자동 모드에서 무엇을 할 수 있는지는 확인하지 않았습니다.",
          "**제공업체 규칙.** 서드파티 앱에서 Claude나 ChatGPT 요금제를 쓰는 것이 제공업체 약관에 맞는지는 확인하지 않았으며, 이용약관은 이를 사용자 책임으로 둡니다.",
          "**개인정보 설명.** 소스 코드나 네트워크 트래픽과 대조하지 않았습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: ["앱", "플랫폼", "가격 / 라이선스", "주요 차이"],
        rows: [
          {
            "앱": "[Hermes One](/ko/power-local-llm/hermes-desktop-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Hermes Agent용 커뮤니티 데스크톱 앱. 로컬 모델 서버 또는 클라우드 제공업체 사용 가능",
          },
          {
            "앱": "[CoWork OS](/ko/power-local-llm/cowork-os-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "승인 프로필이 있는 데스크톱 에이전트로 Ollama에서도 실행 가능. 리뷰는 공증도 코드 서명도 없는 설치 파일을 언급",
          },
          {
            "앱": "[AionUi](/ko/power-local-llm/aionui-review)",
            "플랫폼": "Mac, Windows, Linux, 셀프 호스팅",
            "가격 / 라이선스": "앱 무료 / Apache-2.0",
            "주요 차이": "로컬 또는 클라우드 모델을 쓰는 그래픽 에이전트 앱. 팀에 따르면 새 웹사이트 버전은 로그인이 필요",
          },
        ],
        note: "고르기 전에 각 앱의 페이지에서 현재 가격, 라이선스, 플랫폼을 비교하세요. 어느 것도 YouCoded와 직접 비교 테스트하지 않았습니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Android 앱에서 로컬 모델이 작동하나요?",
            a: "아니요. 1.3.5 변경 기록은 어시스턴트 설정에 로컬 모델 페이지가 Android에서도 표시되지만 로컬 모델은 휴대폰에서 작동하지 않는다는 점을 알려진 문제로 올렸습니다.",
          },
          {
            q: "내 Claude나 ChatGPT 요금제를 쓸 수 있나요?",
            a: "제작자에 따르면 YouCoded는 본인의 Claude 또는 ChatGPT 구독으로 작동합니다. 이용약관은 다른 앱에서 계정을 쓰는 것에 관한 규칙을 포함해 각 제공업체의 약관을 따르라고 안내하며, YouCoded는 어떤 AI 서비스도 제공, 재판매, 비용 지불을 하지 않는다고 밝힙니다. 사용하는 제공업체의 규칙을 확인하세요.",
          },
          {
            q: "사용 집계를 끌 수 있나요?",
            a: "네. 개인정보 처리방침에 따르면 하루 한 번의 집계는 끌 수 있고, iPhone 앱은 아무것도 보내지 않습니다.",
          },
          {
            q: "iPhone 앱이 있나요?",
            a: "TestFlight 베타가 있습니다. README는 iOS와 iPadOS를 검토 중이라고 밝힙니다.",
          },
          {
            q: "YouCoded는 누가 만들고, 문제는 어디에 알리나요?",
            a: "개인정보 처리방침과 이용약관에 Destin's Adventures, LLC가 적혀 있습니다. 버그와 아이디어는 [GitHub 이슈 트래커](https://github.com/itsdestin/youcoded/issues)로 보내고, 보안 문제는 프로젝트의 보안 정책에 따라 비공개로 신고합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "YouCoded는 본인의 Claude 또는 ChatGPT 요금제, 다른 제공업체, 내려받은 로컬 모델 중에서 고를 수 있는 무료 오픈소스 어시스턴트 앱이며, 변경 기록이 Android의 제한을 솔직하게 밝힙니다. 반면 Android에서는 로컬 모델이 작동하지 않고, 1인 프로젝트이며, Windows 설치 파일은 SmartScreen 경고를 넘어가야 하고, iPhone 앱은 베타이며, 로컬 모델의 최소 하드웨어가 공개되지 않았고, PromptQuorum은 개인정보·안전·로그인 관련 주장을 하나도 테스트하지 않았습니다. 여러 모델 출처 위에서 하나의 어시스턴트를 쓰고 싶은 데스크톱 사용자에게 맞습니다. 휴대폰에서 로컬 모델이 필요하다면 먼저 위의 대안을 살펴보세요.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[YouCoded 웹사이트](https://youcoded.ai) — 제품 설명, 기능, 다운로드, FAQ. 2026년 12월 25일 확인.",
          "[YouCoded README](https://github.com/itsdestin/youcoded) — 플랫폼, 기능, 라이선스. 2026년 12월 25일 확인.",
          "[변경 기록](https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md) — 로컬 모델, Android의 알려진 문제, llama.cpp 빌드. 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://youcoded.ai/privacy.html)과 [이용약관](https://github.com/itsdestin/youcoded/blob/master/TERMS.md) — 사용 집계, 회사, 제공업체 규칙. 2026년 12월 25일 확인.",
          "[릴리스 v1.3.6](https://github.com/itsdestin/youcoded/releases/tag/v1.3.6) — 파일과 공개일. 2026년 12월 14일.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Hermes One 리뷰](/ko/power-local-llm/hermes-desktop-review) — Hermes Agent용 커뮤니티 데스크톱 앱.",
          "[CoWork OS 리뷰](/ko/power-local-llm/cowork-os-review) — 승인 프로필이 있는 무료 데스크톱 에이전트.",
          "[AionUi 리뷰](/ko/power-local-llm/aionui-review) — 로컬 또는 클라우드 모델을 쓰는 그래픽 에이전트 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.",
        ],
      },
    },
  },
}
