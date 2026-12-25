// Quo Review: free offline models, cloud credits, analytics on by default outside the EU
// Slug: quo-review
// Companion to: jan-review, lm-studio-review, msty-review
// Sources (all read 2026-12-25, no hands-on testing): quo.computer (robots.txt allows all; pricing, privacy, terms read from the website folder of the repository and the live site), github.com/quo-ai/quo (README, LICENSE Apache 2.0, CHANGELOG Desktop 1.9.8 dated 2026-12-22, tag desktop-v1.9.8).
// HQ: privacy policy and terms name Astra Labs Ltd, registered in England and Wales (GB). No US-dollar amounts typed in the article (prices change; reader is sent to the pricing page).

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      originalSource: 'https://quo.computer/',
      nugget: {
        angle: 'free offline models, paid cloud credits, analytics on by default outside the EU',
        fact: 'The pricing page says offline models are free with no account, cloud models beyond a free daily allowance use paid credits, and the privacy policy says usage and crash analytics are on by default outside the EU and EEA and can be turned off in Settings.',
        sourceUrl: 'https://quo.computer/privacy/',
        readDate: '2026-12-25',
      },
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quo Is Free Offline, but Cloud Models Cost Credits and Analytics Start On Outside the EU',
      seoTitle: 'Before You Install Quo: Cloud Credits and Analytics',
      intro: '[Quo](https://quo.computer/) is an open-source app that runs open models on your own computer, in a browser or on an Android phone, and also offers optional cloud models. Desktop version 1.9.8 is dated 22 December 2026. This review reflects the maker\'s website, privacy policy and GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested the app.',
      metaDescription: 'Quo runs open models offline for free, while cloud models need credits and analytics start on outside the EU. Features, limits, privacy and alternatives.',
      twitterDescription: 'Quo runs open models offline for free, while cloud models need credits and analytics start on outside the EU. Features, limits, privacy and alternatives.',
      audience: 'People who want to know what Quo runs offline, what the cloud options change, what its privacy policy says about analytics and sync, and which claims stay unconfirmed.',
      readTime: '6 min read',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Quo review',
      targetKeywords: [
        'quo review',
        'quo private ai',
        'quo offline ai app',
        'quo ai desktop',
        'quo ai open source',
        'quo vs jan',
        'quo llama.cpp app',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo (desktop version 1.9.8) is an open-source, Apache 2.0 app that runs open models such as Qwen, Gemma, Llama and Phi on your device, with optional cloud models and your own API keys.** **Per its pricing page, offline models are free with no account, while cloud models beyond a free daily allowance use paid credits.**',
      quickAnswerTop: {
        en: {
          question: 'What do I need to run Quo?',
          answer: 'A browser (Chrome or Edge on a computer), the desktop app for macOS, Windows or Linux, or the Android app. Models are downloaded once, and the maker says the app suggests one that fits your device.',
          bullets: [
            'Desktop: llama.cpp on the graphics card or processor, installers for macOS, Windows and Linux per the README.',
            'Web: Quo Web runs smaller models inside Chrome or Edge, per the maker.',
            'Android: the app has a model built in; an iPhone app is listed as coming soon.',
            'Cloud: optional models, or your own API keys such as OpenRouter, Anthropic, OpenAI or Ollama, per the README.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: 'Quick Answer',
          anchor: 'quick-answer',
        },
        {
          label: 'Before You Install Quo',
          anchor: 'before-you-install',
        },
        {
          label: 'What Is Quo?',
          anchor: 'what-is-quo',
        },
        {
          label: 'Get It',
          anchor: 'get-it',
        },
        {
          label: 'Key Features',
          anchor: 'key-features',
        },
        {
          label: 'Who Should Use It',
          anchor: 'who-should-use',
        },
        {
          label: 'What We Could Not Verify',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Competitors and Alternatives',
          anchor: 'vs-alternatives',
        },
        {
          label: 'Frequently Asked Questions',
          anchor: 'faq',
        },
        {
          label: 'Verdict',
          anchor: 'verdict',
        },
        {
          label: 'Sources',
          anchor: 'sources',
        },
        {
          label: 'Related Reading',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quo is a chat app that downloads open models and runs them on your own device, with optional cloud models, document chat, image generation and a code mode in the desktop app.',
            },
            {
              type: 'plain-terms',
              text: 'You install it (or open it in a browser), download a model, and chat without an account; if you want a larger cloud model, you sign in and spend credits or use your own key.',
            },
          ],
          items: [
            'Maintenance: the changelog dates Desktop 1.9.8 on 22 December 2026 and the repository carries the same tag, so no stale-project warning applies.',
            'Licence: Apache 2.0 code; the name and logo are covered by a separate trademarks file, per the README.',
            'Price: per the pricing page, offline models are free; cloud models use a free daily allowance, paid credits or your own keys.',
            'Company: the privacy policy names Astra Labs Ltd, registered in England and Wales.',
            'Basis: the maker\'s website, privacy policy and GitHub files, read on 25 December 2026, with no hands-on testing.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum has not installed, run or benchmarked Quo. Statements about offline use, privacy and performance are the maker\'s own.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Before You Install Quo',
          content: [
            '**Quo is free for offline models, but cloud models, Quo Sync and image generation in the cloud involve an account, credits or a provider, and usage analytics start on outside the EU.**',
          ],
          items: [
            'Cloud models: the [privacy policy](https://quo.computer/privacy/) says messages and attached files go to the model\'s provider when you choose a cloud model; the README says cloud models are clearly marked.',
            'Analytics: per the privacy policy, Quo uses Firebase Analytics and Crashlytics, asks consent first in the EU and EEA, and is on by default elsewhere; Settings turns it off. The policy says this data never includes chat content.',
            'Costs: see the [pricing page](https://quo.computer/pricing/) for the current plans, credit packs and the one-time phone upgrade; PromptQuorum does not repeat prices because they change.',
            'Install command: the README offers a one-line shell script piped from the maker\'s site; read it first or use the download links instead.',
            'Code mode and Claude Agent: the README lists a coding agent that asks before each change, and an option that uses your own Claude Code sign-in; PromptQuorum did not test either, and the second depends on your own plan with its provider.',
            'Alternatives: [Jan](/power-local-llm/jan-review), [LM Studio](/power-local-llm/lm-studio-review) or [Msty](/power-local-llm/msty-review) for desktop apps that run local models.',
          ],
          note: 'Read on 25 December 2026 from quo.computer and github.com/quo-ai/quo. PromptQuorum has not installed or tested Quo.',
        },
        overview: {
          id: 'what-is-quo',
          title: 'What Is Quo?',
          content: [
            '**Quo is an open-source app for running open AI models on your own device, which the maker calls private AI that works offline.** Per the README it chats, reads documents and photos, writes code in a desktop Code mode, makes images on your graphics card in the desktop app, and can search Hugging Face for GGUF models.',
            'The apps are Quo Web, a desktop app for macOS, Windows and Linux, and an Android app; the README lists an iPhone app as coming soon. The code is at [quo-ai/quo](https://github.com/quo-ai/quo), and the privacy policy names Astra Labs Ltd, registered in England and Wales, as the maker.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          content: [
            '**Quo is available as a browser app, desktop installers and an Android app, per the maker.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[quo.computer](https://quo.computer/) — official site',
            },
            {
              Option: 'Browser',
              Details: '[app.quo.computer](https://app.quo.computer/) — Quo Web; Chrome or Edge on a computer',
            },
            {
              Option: 'macOS, Windows, Linux',
              Details: '[GitHub releases](https://github.com/quo-ai/quo/releases/latest) — dmg, setup exe, AppImage per the README',
            },
            {
              Option: 'Android',
              Details: '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — model built in, per the README',
            },
            {
              Option: 'Source code',
              Details: '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              Option: 'Privacy policy',
              Details: '[quo.computer/privacy](https://quo.computer/privacy/) — privacy policy',
            },
            {
              Option: 'Price',
              Details: 'Offline models free; cloud models and sync paid, see [pricing](https://quo.computer/pricing/)',
            },
          ],
          note: 'Version reviewed: Desktop 1.9.8, dated 22 December 2026 in the [changelog](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md), the latest upstream update at the time of checking.',
        },
        features: {
          id: 'key-features',
          title: 'Key Features',
          content: [
            'Every item below comes from the README or the maker\'s pages; none has been tested.',
          ],
          items: [
            '**Offline models.** Qwen, Gemma, Llama, Phi and Ministral models run through llama.cpp on the desktop, and the maker says Quo suggests one that fits your memory.',
            '**Documents and photos.** The README says questions about documents and photos are processed on the device.',
            '**Code mode.** The desktop app has a coding agent that, per the README, waits for approval before each edit, command, commit and push.',
            '**Images.** Image models such as FLUX.2 klein and Z-Image Turbo run on your graphics card in the desktop app, per the README.',
            '**Cloud and sync.** Optional cloud models, your own API keys and encrypted Quo Sync across devices, per the privacy policy.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            '**People who want one app for offline models** on a computer, in a browser and on an Android phone.',
            '**Developers** curious about an open-source llama.cpp front end with a code mode and MCP tool servers, per the README.',
            '**Users who want to mix** offline models with occasional cloud models or their own API keys.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            '**Offline and privacy claims.** The README says nothing you type leaves your device; PromptQuorum did not audit the code or network traffic, and cloud use sends messages to a provider.',
            '**Performance.** No speed, quality or memory figure was measured here.',
            '**Code mode, images and Claude Agent.** None of these desktop features was run, so their behaviour and safeguards are untested.',
            '**Install script.** The one-line installer was not read or run.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Competitors and Alternatives',
          columns: [
            'App',
            'Platforms',
            'Price / license',
            'Key difference',
          ],
          rows: [
            {
              App: '[Jan](/power-local-llm/jan-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free / Apache 2.0 (variant)',
              'Key difference': 'Open-source desktop app with its own engine, MCP and a local API server',
            },
            {
              App: '[LM Studio](/power-local-llm/lm-studio-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free / proprietary',
              'Key difference': 'Closed-source desktop model runner with a built-in chat',
            },
            {
              App: '[Msty](/power-local-llm/msty-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free plan and paid plan / closed source',
              'Key difference': 'Chat client with built-in local model management; closed source',
            },
          ],
          note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Is Quo free?',
              a: 'Per the pricing page, offline models are free with no account and no limits, while cloud models use a free daily allowance, paid credits or your own API keys. Check the pricing page for current amounts.',
            },
            {
              q: 'Does Quo work offline?',
              a: 'The README says yes once a model is downloaded, on the desktop, in the browser and on Android. PromptQuorum did not test it.',
            },
            {
              q: 'Is Quo open source?',
              a: 'The README states Apache 2.0 for the code, and the name and logo are not covered by that licence. The code is at [github.com/quo-ai/quo](https://github.com/quo-ai/quo).',
            },
            {
              q: 'Does Quo collect analytics?',
              a: 'Per the privacy policy, it uses Firebase Analytics and Crashlytics without chat content, asks consent in the EU and EEA, and is on by default elsewhere; Settings turns it off.',
            },
            {
              q: 'Is there an iPhone version?',
              a: 'The README lists an iPhone and iPad app as coming soon. Android is on Google Play.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Quo is an open-source (Apache 2.0) app that runs open models on desktop, in a browser and on Android, with optional paid cloud models and sync. Its last update is dated 22 December 2026. It suits people who want one app for offline models and occasional cloud use. Against that, cloud use sends messages to a provider, analytics start on outside the EU, no iPhone app exists yet, and the privacy and offline claims are the maker\'s own and untested.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Quo website](https://quo.computer/) — product description and downloads, read on 25 December 2026.',
            '[Quo pricing](https://quo.computer/pricing/) — plans and credits.',
            '[Quo privacy policy](https://quo.computer/privacy/) — data handling and the company behind Quo.',
            '[Quo on GitHub](https://github.com/quo-ai/quo) — README, LICENSE and the [changelog](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Jan](/power-local-llm/jan-review) — open-source desktop app with its own engine and MCP.',
            '[LM Studio](/power-local-llm/lm-studio-review) — desktop model runner with a built-in chat.',
            '[Msty](/power-local-llm/msty-review) — chat client with local model management.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Quo Is Free Offline, but Cloud Models Cost Credits and Analytics Start On Outside the EU',
        description: 'Quo runs open models offline for free, while cloud models need credits and analytics start on outside the EU. Features, limits, privacy and alternatives.',
        url: 'https://www.promptquorum.com/power-local-llm/quo-review',
        inLanguage: 'en',
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: authorRef(),
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        educationalLevel: 'Beginner',
        proficiencyLevel: 'Beginner',
        audience: {
          '@type': 'Audience',
          audienceType: 'Users evaluating an open-source app that runs open models on a computer, in a browser and on Android',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'Quo',
          },
          {
            '@type': 'Thing',
            name: 'Local AI app',
          },
          {
            '@type': 'Thing',
            name: 'Offline open models with llama.cpp',
          },
          {
            '@type': 'Thing',
            name: 'Apache 2.0 open source',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/quo-review',
        },
      },
      breadcrumbSchema: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.promptquorum.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Power Local LLM',
            item: 'https://www.promptquorum.com/power-local-llm',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Quo Review',
            item: 'https://www.promptquorum.com/power-local-llm/quo-review',
          },
        ],
      },
    },
  de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quo ist offline gratis, doch Cloud-Modelle kosten Credits und die Analyse ist außerhalb der EU an',
      seoTitle: 'Vor der Installation von Quo: Credits und Analyse',
      intro: '[Quo](https://quo.computer/) ist eine Open-Source-App, die offene Modelle auf Ihrem Rechner, im Browser oder auf einem Android-Handy ausführt und optional Cloud-Modelle anbietet. Die Desktop-Version 1.9.8 ist auf den 22. Dezember 2026 datiert. Diese Rezension stützt sich auf Website, Datenschutzerklärung und GitHub-Repository des Entwicklers, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
      metaDescription: 'Quo führt offene Modelle offline kostenlos aus; Cloud-Modelle brauchen Credits, die Analyse ist außerhalb der EU an. Funktionen, Grenzen, Datenschutz.',
      twitterDescription: 'Quo führt offene Modelle offline kostenlos aus; Cloud-Modelle brauchen Credits, die Analyse ist außerhalb der EU an. Funktionen, Grenzen, Datenschutz.',
      audience: 'Menschen, die wissen möchten, was Quo offline ausführt, was die Cloud-Optionen ändern, was die Datenschutzerklärung zu Analyse und Synchronisierung sagt und welche Aussagen unbestätigt bleiben.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Quo Rezension',
      targetKeywords: [
        'quo rezension',
        'quo private ki',
        'quo offline ki app',
        'quo ki desktop',
        'quo ki open source',
        'quo vs jan',
        'quo llama.cpp app',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo (Desktop-Version 1.9.8) ist eine Open-Source-App unter Apache 2.0, die offene Modelle wie Qwen, Gemma, Llama und Phi auf Ihrem Gerät ausführt, mit optionalen Cloud-Modellen und eigenen API-Schlüsseln.** **Laut Preisseite sind Offline-Modelle ohne Konto kostenlos, während Cloud-Modelle über ein tägliches Gratiskontingent hinaus kostenpflichtige Credits verbrauchen.**',
      quickAnswerTop: {
        de: {
          question: 'Was brauche ich, um Quo zu nutzen?',
          answer: 'Einen Browser (Chrome oder Edge am Computer), die Desktop-App für macOS, Windows oder Linux oder die Android-App. Modelle werden einmal heruntergeladen, und laut Entwickler schlägt die App eines vor, das zu Ihrem Gerät passt.',
          bullets: [
            'Desktop: llama.cpp auf Grafikkarte oder Prozessor, laut README Installer für macOS, Windows und Linux.',
            'Web: Quo Web führt laut Entwickler kleinere Modelle in Chrome oder Edge aus.',
            'Android: Die App hat ein Modell eingebaut; eine iPhone-App ist als „bald verfügbar“ aufgeführt.',
            'Cloud: optionale Modelle oder eigene API-Schlüssel, etwa OpenRouter, Anthropic, OpenAI oder Ollama, laut README.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: 'Kurzantwort',
          anchor: 'quick-answer',
        },
        {
          label: 'Vor der Installation von Quo',
          anchor: 'before-you-install',
        },
        {
          label: 'Was ist Quo?',
          anchor: 'what-is-quo',
        },
        {
          label: 'Bezugsquelle',
          anchor: 'get-it',
        },
        {
          label: 'Wichtigste Funktionen',
          anchor: 'key-features',
        },
        {
          label: 'Für wen es geeignet ist',
          anchor: 'who-should-use',
        },
        {
          label: 'Was wir nicht prüfen konnten',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Alternativen und Konkurrenten',
          anchor: 'vs-alternatives',
        },
        {
          label: 'Häufig gestellte Fragen',
          anchor: 'faq',
        },
        {
          label: 'Fazit',
          anchor: 'verdict',
        },
        {
          label: 'Quellen',
          anchor: 'sources',
        },
        {
          label: 'Weiterführende Artikel',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Zusammenfassung',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quo ist eine Chat-App, die offene Modelle herunterlädt und auf Ihrem eigenen Gerät ausführt, mit optionalen Cloud-Modellen, Dokumenten-Chat, Bilderzeugung und einem Code-Modus in der Desktop-App.',
            },
            {
              type: 'plain-terms',
              text: 'Sie installieren sie (oder öffnen sie im Browser), laden ein Modell herunter und chatten ohne Konto; für ein größeres Cloud-Modell melden Sie sich an und geben Credits aus oder nutzen Ihren eigenen Schlüssel.',
            },
          ],
          items: [
            'Pflege: Der Changelog datiert Desktop 1.9.8 auf den 22. Dezember 2026, und das Repository trägt denselben Tag; ein Warnhinweis für veraltete Projekte entfällt.',
            'Lizenz: Apache-2.0-Code; Name und Logo fallen laut README unter eine separate Markendatei.',
            'Preis: Laut Preisseite sind Offline-Modelle kostenlos; Cloud-Modelle nutzen ein tägliches Gratiskontingent, kostenpflichtige Credits oder eigene Schlüssel.',
            'Unternehmen: Die Datenschutzerklärung nennt die Astra Labs Ltd, eingetragen in England und Wales.',
            'Grundlage: Website, Datenschutzerklärung und GitHub-Dateien des Entwicklers, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum hat Quo weder installiert noch ausgeführt oder gemessen. Aussagen zu Offline-Betrieb, Datenschutz und Leistung stammen vom Entwickler.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Vor der Installation von Quo',
          content: [
            '**Quo ist für Offline-Modelle kostenlos, doch Cloud-Modelle, Quo Sync und die Bilderzeugung in der Cloud setzen ein Konto, Credits oder einen Anbieter voraus, und die Nutzungsanalyse ist außerhalb der EU standardmäßig an.**',
          ],
          items: [
            'Cloud-Modelle: Laut [Datenschutzerklärung](https://quo.computer/privacy/) gehen Nachrichten und angehängte Dateien an den Anbieter des Modells, wenn Sie ein Cloud-Modell wählen; laut README sind Cloud-Modelle deutlich gekennzeichnet.',
            'Analyse: Laut Datenschutzerklärung nutzt Quo Firebase Analytics und Crashlytics, fragt in EU und EWR zuerst um Einwilligung und ist anderswo standardmäßig aktiv; die Einstellungen schalten sie ab. Laut Erklärung enthalten diese Daten nie Chat-Inhalte.',
            'Kosten: Aktuelle Tarife, Credit-Pakete und das einmalige Handy-Upgrade stehen auf der [Preisseite](https://quo.computer/pricing/); PromptQuorum wiederholt keine Preise, weil sie sich ändern.',
            'Installationsbefehl: Die README bietet ein Einzeilen-Shellskript von der Website des Entwicklers an; lesen Sie es zuerst oder nutzen Sie stattdessen die Download-Links.',
            'Code-Modus und Claude Agent: Die README nennt einen Coding-Agenten, der vor jeder Änderung fragt, und eine Option mit Ihrem eigenen Claude-Code-Login; PromptQuorum hat keines von beiden getestet, und das zweite hängt von Ihrem eigenen Tarif beim Anbieter ab.',
            'Alternativen: [Jan](/de/power-local-llm/jan-review), [LM Studio](/de/power-local-llm/lm-studio-review) oder [Msty](/de/power-local-llm/msty-review) für Desktop-Apps mit lokalen Modellen.',
          ],
          note: 'Am 25. Dezember 2026 auf quo.computer und github.com/quo-ai/quo gelesen. PromptQuorum hat Quo weder installiert noch getestet.',
        },
        overview: {
          id: 'what-is-quo',
          title: 'Was ist Quo?',
          content: [
            '**Quo ist eine Open-Source-App, um offene KI-Modelle auf dem eigenen Gerät auszuführen; der Entwickler nennt sie private KI, die offline funktioniert.** Laut README chattet sie, liest Dokumente und Fotos, schreibt Code in einem Code-Modus der Desktop-App, erzeugt Bilder auf Ihrer Grafikkarte in der Desktop-App und kann auf Hugging Face nach GGUF-Modellen suchen.',
            'Die Apps sind Quo Web, eine Desktop-App für macOS, Windows und Linux sowie eine Android-App; eine iPhone-App ist laut README bald verfügbar. Der Code liegt unter [quo-ai/quo](https://github.com/quo-ai/quo), und die Datenschutzerklärung nennt als Hersteller die Astra Labs Ltd, eingetragen in England und Wales.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          content: [
            '**Quo gibt es laut Entwickler als Browser-App, Desktop-Installer und Android-App.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[quo.computer](https://quo.computer/) — offizielle Website',
            },
            {
              Option: 'Browser',
              Details: '[app.quo.computer](https://app.quo.computer/) — Quo Web; Chrome oder Edge am Computer',
            },
            {
              Option: 'macOS, Windows, Linux',
              Details: '[GitHub-Releases](https://github.com/quo-ai/quo/releases/latest) — laut README dmg, Setup-exe und AppImage',
            },
            {
              Option: 'Android',
              Details: '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — laut README mit eingebautem Modell',
            },
            {
              Option: 'Quellcode',
              Details: '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              Option: 'Datenschutz',
              Details: '[quo.computer/privacy](https://quo.computer/privacy/) — Datenschutzerklärung',
            },
            {
              Option: 'Preis',
              Details: 'Offline-Modelle kostenlos; Cloud-Modelle und Sync kostenpflichtig, siehe [Preise](https://quo.computer/pricing/)',
            },
          ],
          note: 'Geprüfte Version: Desktop 1.9.8, im [Changelog](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md) auf den 22. Dezember 2026 datiert; das ist das jüngste Upstream-Update zum Prüfzeitpunkt.',
        },
        features: {
          id: 'key-features',
          title: 'Wichtigste Funktionen',
          content: [
            'Alle Punkte stammen aus der README oder den Seiten des Entwicklers; keiner wurde getestet.',
          ],
          items: [
            '**Offline-Modelle.** Qwen-, Gemma-, Llama-, Phi- und Ministral-Modelle laufen auf dem Desktop über llama.cpp, und laut Entwickler schlägt Quo eines vor, das in Ihren Speicher passt.',
            '**Dokumente und Fotos.** Laut README werden Fragen zu Dokumenten und Fotos auf dem Gerät verarbeitet.',
            '**Code-Modus.** Die Desktop-App hat einen Coding-Agenten, der laut README vor jeder Änderung, jedem Befehl, Commit und Push auf Freigabe wartet.',
            '**Bilder.** Bildmodelle wie FLUX.2 klein und Z-Image Turbo laufen laut README auf Ihrer Grafikkarte in der Desktop-App.',
            '**Cloud und Sync.** Optionale Cloud-Modelle, eigene API-Schlüssel und verschlüsseltes Quo Sync zwischen Geräten, laut Datenschutzerklärung.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es geeignet ist',
          items: [
            '**Menschen, die eine App für Offline-Modelle** am Computer, im Browser und auf einem Android-Handy wollen.',
            '**Entwickler,** die ein Open-Source-Frontend für llama.cpp mit Code-Modus und MCP-Tool-Servern kennenlernen wollen, laut README.',
            '**Nutzer, die Offline-Modelle** mit gelegentlichen Cloud-Modellen oder eigenen API-Schlüsseln mischen möchten.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            '**Aussagen zu Offline-Betrieb und Datenschutz.** Die README sagt, nichts von dem, was Sie tippen, verlasse Ihr Gerät; PromptQuorum hat weder Code noch Netzwerkverkehr geprüft, und bei Cloud-Nutzung gehen Nachrichten an einen Anbieter.',
            '**Leistung.** Weder Geschwindigkeit noch Qualität noch Speicherbedarf wurden hier gemessen.',
            '**Code-Modus, Bilder und Claude Agent.** Keine dieser Desktop-Funktionen wurde ausgeführt; Verhalten und Schutzmechanismen sind ungetestet.',
            '**Installationsskript.** Das Einzeilen-Installationsskript wurde weder gelesen noch ausgeführt.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Alternativen und Konkurrenten',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Wichtigster Unterschied',
          ],
          rows: [
            {
              App: '[Jan](/de/power-local-llm/jan-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Kostenlos / Apache 2.0 (Variante)',
              'Wichtigster Unterschied': 'Open-Source-Desktop-App mit eigener Engine, MCP und lokalem API-Server',
            },
            {
              App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Kostenlos / proprietär',
              'Wichtigster Unterschied': 'Closed-Source-Desktop-Modellrunner mit eingebautem Chat',
            },
            {
              App: '[Msty](/de/power-local-llm/msty-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Gratis-Tarif und Bezahltarif / Closed Source',
              'Wichtigster Unterschied': 'Chat-Client mit eingebauter Verwaltung lokaler Modelle; Closed Source',
            },
          ],
          note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Ist Quo kostenlos?',
              a: 'Laut Preisseite sind Offline-Modelle ohne Konto und ohne Limit kostenlos, während Cloud-Modelle ein tägliches Gratiskontingent, kostenpflichtige Credits oder eigene API-Schlüssel nutzen. Aktuelle Beträge stehen auf der Preisseite.',
            },
            {
              q: 'Funktioniert Quo offline?',
              a: 'Laut README ja, sobald ein Modell heruntergeladen ist, auf dem Desktop, im Browser und auf Android. PromptQuorum hat es nicht getestet.',
            },
            {
              q: 'Ist Quo Open Source?',
              a: 'Die README nennt Apache 2.0 für den Code; Name und Logo fallen nicht unter diese Lizenz. Der Code liegt unter [github.com/quo-ai/quo](https://github.com/quo-ai/quo).',
            },
            {
              q: 'Sammelt Quo Analysedaten?',
              a: 'Laut Datenschutzerklärung nutzt es Firebase Analytics und Crashlytics ohne Chat-Inhalte, fragt in EU und EWR um Einwilligung und ist anderswo standardmäßig aktiv; die Einstellungen schalten es ab.',
            },
            {
              q: 'Gibt es eine iPhone-Version?',
              a: 'Die README führt eine iPhone- und iPad-App als bald verfügbar. Android gibt es bei Google Play.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'Quo ist eine Open-Source-App (Apache 2.0), die offene Modelle auf dem Desktop, im Browser und auf Android ausführt, mit optionalen kostenpflichtigen Cloud-Modellen und Sync. Das letzte Update ist auf den 22. Dezember 2026 datiert. Sie passt zu Menschen, die eine App für Offline-Modelle und gelegentliche Cloud-Nutzung wollen. Dagegen gehen bei Cloud-Nutzung Nachrichten an einen Anbieter, die Analyse ist außerhalb der EU standardmäßig an, eine iPhone-App gibt es noch nicht, und die Aussagen zu Datenschutz und Offline-Betrieb stammen vom Entwickler und sind ungetestet.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Quo-Website](https://quo.computer/) — Produktbeschreibung und Downloads, gelesen am 25. Dezember 2026.',
            '[Quo-Preise](https://quo.computer/pricing/) — Tarife und Credits.',
            '[Quo-Datenschutzerklärung](https://quo.computer/privacy/) — Datenverarbeitung und das Unternehmen hinter Quo.',
            '[Quo auf GitHub](https://github.com/quo-ai/quo) — README, LICENSE und der [Changelog](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Jan](/de/power-local-llm/jan-review) — Open-Source-Desktop-App mit eigener Engine und MCP.',
            '[LM Studio](/de/power-local-llm/lm-studio-review) — Desktop-Modellrunner mit eingebautem Chat.',
            '[Msty](/de/power-local-llm/msty-review) — Chat-Client mit Verwaltung lokaler Modelle.',
            '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
          ],
        },
      },
    },
  es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quo es gratis sin conexión, pero los modelos en la nube cuestan créditos y el análisis viene activado fuera de la UE',
      seoTitle: 'Antes de instalar Quo: créditos en la nube y análisis',
      intro: '[Quo](https://quo.computer/) es una app de código abierto que ejecuta modelos abiertos en tu ordenador, en un navegador o en un móvil Android, y ofrece además modelos en la nube opcionales. La versión de escritorio 1.9.8 tiene fecha del 22 de diciembre de 2026. Esta reseña se basa en el sitio web, la política de privacidad y el repositorio de GitHub del desarrollador, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.',
      metaDescription: 'Quo ejecuta modelos abiertos sin conexión y gratis; la nube pide créditos y el análisis está activo fuera de la UE. Funciones, límites y privacidad.',
      twitterDescription: 'Quo ejecuta modelos abiertos sin conexión y gratis; la nube pide créditos y el análisis está activo fuera de la UE. Funciones, límites y privacidad.',
      audience: 'Personas que quieren saber qué ejecuta Quo sin conexión, qué cambian las opciones en la nube, qué dice su política de privacidad sobre análisis y sincronización, y qué afirmaciones siguen sin confirmar.',
      readTime: '6 min de lectura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de Quo',
      targetKeywords: [
        'reseña quo',
        'quo ia privada',
        'quo app ia sin conexión',
        'quo ia escritorio',
        'quo ia código abierto',
        'quo vs jan',
        'quo app llama.cpp',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo (versión de escritorio 1.9.8) es una app de código abierto con licencia Apache 2.0 que ejecuta modelos abiertos como Qwen, Gemma, Llama y Phi en tu dispositivo, con modelos en la nube opcionales y tus propias claves de API.** **Según su página de precios, los modelos sin conexión son gratis y sin cuenta, mientras que los modelos en la nube, más allá de una asignación diaria gratuita, usan créditos de pago.**',
      quickAnswerTop: {
        es: {
          question: '¿Qué necesito para usar Quo?',
          answer: 'Un navegador (Chrome o Edge en ordenador), la app de escritorio para macOS, Windows o Linux, o la app de Android. Los modelos se descargan una vez y, según el desarrollador, la app sugiere uno que encaje en tu dispositivo.',
          bullets: [
            'Escritorio: llama.cpp en la tarjeta gráfica o el procesador, con instaladores para macOS, Windows y Linux según el README.',
            'Web: Quo Web ejecuta modelos más pequeños en Chrome o Edge, según el desarrollador.',
            'Android: la app trae un modelo integrado; una app para iPhone figura como próximamente.',
            'Nube: modelos opcionales o tus propias claves de API, como OpenRouter, Anthropic, OpenAI u Ollama, según el README.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: 'Respuesta rápida',
          anchor: 'quick-answer',
        },
        {
          label: 'Antes de instalar Quo',
          anchor: 'before-you-install',
        },
        {
          label: '¿Qué es Quo?',
          anchor: 'what-is-quo',
        },
        {
          label: 'Cómo conseguirlo',
          anchor: 'get-it',
        },
        {
          label: 'Funciones principales',
          anchor: 'key-features',
        },
        {
          label: 'Para quién es',
          anchor: 'who-should-use',
        },
        {
          label: 'Lo que no pudimos verificar',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Competidores y alternativas',
          anchor: 'vs-alternatives',
        },
        {
          label: 'Preguntas frecuentes',
          anchor: 'faq',
        },
        {
          label: 'Veredicto',
          anchor: 'verdict',
        },
        {
          label: 'Fuentes',
          anchor: 'sources',
        },
        {
          label: 'Lecturas relacionadas',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Puntos clave',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quo es una app de chat que descarga modelos abiertos y los ejecuta en tu propio dispositivo, con modelos en la nube opcionales, chat con documentos, generación de imágenes y un modo de código en la app de escritorio.',
            },
            {
              type: 'plain-terms',
              text: 'La instalas (o la abres en un navegador), descargas un modelo y chateas sin cuenta; para un modelo en la nube más grande, inicias sesión y gastas créditos o usas tu propia clave.',
            },
          ],
          items: [
            'Mantenimiento: el registro de cambios fecha Desktop 1.9.8 el 22 de diciembre de 2026 y el repositorio lleva la misma etiqueta; no se aplica ningún aviso de proyecto abandonado.',
            'Licencia: código Apache 2.0; el nombre y el logotipo quedan cubiertos por un archivo de marcas aparte, según el README.',
            'Precio: según la página de precios, los modelos sin conexión son gratis; los de la nube usan una asignación diaria gratuita, créditos de pago o tus propias claves.',
            'Empresa: la política de privacidad nombra a Astra Labs Ltd, registrada en Inglaterra y Gales.',
            'Base: sitio web, política de privacidad y archivos de GitHub del desarrollador, leídos el 25 de diciembre de 2026, sin pruebas prácticas.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum no ha instalado, ejecutado ni medido Quo. Las afirmaciones sobre uso sin conexión, privacidad y rendimiento son del propio desarrollador.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar Quo',
          content: [
            '**Quo es gratis para los modelos sin conexión, pero los modelos en la nube, Quo Sync y la generación de imágenes en la nube implican una cuenta, créditos o un proveedor, y los análisis de uso vienen activados por defecto fuera de la UE.**',
          ],
          items: [
            'Modelos en la nube: según la [política de privacidad](https://quo.computer/privacy/), los mensajes y archivos adjuntos van al proveedor del modelo cuando eliges uno en la nube; según el README, estos modelos están claramente marcados.',
            'Análisis: según la política, Quo usa Firebase Analytics y Crashlytics, pide consentimiento antes en la UE y el EEE y los activa por defecto en otros lugares; los ajustes los desactivan. La política dice que estos datos nunca incluyen el contenido de los chats.',
            'Costes: los planes actuales, los paquetes de créditos y la mejora única para móvil están en la [página de precios](https://quo.computer/pricing/); PromptQuorum no repite precios porque cambian.',
            'Comando de instalación: el README ofrece un script de shell de una línea desde el sitio del desarrollador; léelo antes o usa los enlaces de descarga.',
            'Modo de código y Claude Agent: el README cita un agente de programación que pregunta antes de cada cambio y una opción que usa tu propio inicio de sesión de Claude Code; PromptQuorum no probó ninguno, y la segunda depende de tu propio plan con su proveedor.',
            'Alternativas: [Jan](/es/power-local-llm/jan-review), [LM Studio](/es/power-local-llm/lm-studio-review) o [Msty](/es/power-local-llm/msty-review) para apps de escritorio con modelos locales.',
          ],
          note: 'Leído el 25 de diciembre de 2026 en quo.computer y github.com/quo-ai/quo. PromptQuorum no ha instalado ni probado Quo.',
        },
        overview: {
          id: 'what-is-quo',
          title: '¿Qué es Quo?',
          content: [
            '**Quo es una app de código abierto para ejecutar modelos de IA abiertos en tu propio dispositivo, que el desarrollador describe como IA privada que funciona sin conexión.** Según el README, chatea, lee documentos y fotos, escribe código en un modo de código de la app de escritorio, genera imágenes en tu tarjeta gráfica en la app de escritorio y puede buscar modelos GGUF en Hugging Face.',
            'Las apps son Quo Web, una app de escritorio para macOS, Windows y Linux y una app de Android; el README indica que la app de iPhone llegará pronto. El código está en [quo-ai/quo](https://github.com/quo-ai/quo), y la política de privacidad nombra como responsable a Astra Labs Ltd, registrada en Inglaterra y Gales.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Según el desarrollador, Quo está disponible como app de navegador, instaladores de escritorio y app de Android.**',
          ],
          columns: [
            'Opción',
            'Detalles',
          ],
          rows: [
            {
              'Opción': 'Web',
              Detalles: '[quo.computer](https://quo.computer/) — sitio oficial',
            },
            {
              'Opción': 'Navegador',
              Detalles: '[app.quo.computer](https://app.quo.computer/) — Quo Web; Chrome o Edge en ordenador',
            },
            {
              'Opción': 'macOS, Windows, Linux',
              Detalles: '[Versiones de GitHub](https://github.com/quo-ai/quo/releases/latest) — dmg, exe de instalación y AppImage según el README',
            },
            {
              'Opción': 'Android',
              Detalles: '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — modelo integrado, según el README',
            },
            {
              'Opción': 'Código fuente',
              Detalles: '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              'Opción': 'Privacidad',
              Detalles: '[quo.computer/privacy](https://quo.computer/privacy/) — política de privacidad',
            },
            {
              'Opción': 'Precio',
              Detalles: 'Modelos sin conexión gratis; nube y sincronización de pago, ver [precios](https://quo.computer/pricing/)',
            },
          ],
          note: 'Versión revisada: Desktop 1.9.8, fechada el 22 de diciembre de 2026 en el [registro de cambios](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md), la última actualización upstream en el momento de la comprobación.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones principales',
          content: [
            'Cada punto procede del README o de las páginas del desarrollador; ninguno se ha probado.',
          ],
          items: [
            '**Modelos sin conexión.** Modelos Qwen, Gemma, Llama, Phi y Ministral se ejecutan con llama.cpp en el escritorio, y según el desarrollador Quo sugiere uno que quepa en tu memoria.',
            '**Documentos y fotos.** Según el README, las preguntas sobre documentos y fotos se procesan en el dispositivo.',
            '**Modo de código.** La app de escritorio tiene un agente de programación que, según el README, espera tu aprobación antes de cada edición, comando, commit y push.',
            '**Imágenes.** Modelos de imagen como FLUX.2 klein y Z-Image Turbo se ejecutan en tu tarjeta gráfica en la app de escritorio, según el README.',
            '**Nube y sincronización.** Modelos en la nube opcionales, tus propias claves de API y Quo Sync cifrado entre dispositivos, según la política de privacidad.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            '**Personas que quieren una app para modelos sin conexión** en ordenador, navegador y móvil Android.',
            '**Desarrolladores** curiosos por una interfaz de código abierto para llama.cpp con modo de código y servidores de herramientas MCP, según el README.',
            '**Usuarios que quieren combinar** modelos sin conexión con modelos en la nube ocasionales o sus propias claves de API.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            '**Afirmaciones sobre uso sin conexión y privacidad.** El README dice que nada de lo que escribes sale de tu dispositivo; PromptQuorum no auditó el código ni el tráfico de red, y el uso de la nube envía mensajes a un proveedor.',
            '**Rendimiento.** Aquí no se midió ninguna cifra de velocidad, calidad o memoria.',
            '**Modo de código, imágenes y Claude Agent.** Ninguna de estas funciones de escritorio se ejecutó, así que su comportamiento y salvaguardas no están probados.',
            '**Script de instalación.** El instalador de una línea no se leyó ni se ejecutó.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Competidores y alternativas',
          columns: [
            'App',
            'Plataformas',
            'Precio / licencia',
            'Diferencia clave',
          ],
          rows: [
            {
              App: '[Jan](/es/power-local-llm/jan-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Gratis / Apache 2.0 (variante)',
              'Diferencia clave': 'App de escritorio de código abierto con motor propio, MCP y servidor de API local',
            },
            {
              App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Gratis / propietaria',
              'Diferencia clave': 'Ejecutor de modelos de escritorio de código cerrado con chat integrado',
            },
            {
              App: '[Msty](/es/power-local-llm/msty-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Plan gratuito y plan de pago / código cerrado',
              'Diferencia clave': 'Cliente de chat con gestión integrada de modelos locales; código cerrado',
            },
          ],
          note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Es gratis Quo?',
              a: 'Según la página de precios, los modelos sin conexión son gratis, sin cuenta ni límites, mientras que los modelos en la nube usan una asignación diaria gratuita, créditos de pago o tus propias claves de API. Los importes actuales están en la página de precios.',
            },
            {
              q: '¿Funciona Quo sin conexión?',
              a: 'Según el README, sí una vez descargado un modelo, en el escritorio, en el navegador y en Android. PromptQuorum no lo ha probado.',
            },
            {
              q: '¿Es Quo de código abierto?',
              a: 'El README indica Apache 2.0 para el código; el nombre y el logotipo no quedan cubiertos por esa licencia. El código está en [github.com/quo-ai/quo](https://github.com/quo-ai/quo).',
            },
            {
              q: '¿Recoge Quo datos de análisis?',
              a: 'Según la política de privacidad, usa Firebase Analytics y Crashlytics sin contenido de chats, pide consentimiento en la UE y el EEE y lo activa por defecto en otros lugares; los ajustes lo desactivan.',
            },
            {
              q: '¿Hay versión para iPhone?',
              a: 'El README indica que la app de iPhone e iPad llegará pronto. Android está en Google Play.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'Quo es una app de código abierto (Apache 2.0) que ejecuta modelos abiertos en el escritorio, en un navegador y en Android, con modelos en la nube y sincronización opcionales y de pago. Su última actualización tiene fecha del 22 de diciembre de 2026. Encaja con quien quiere una app para modelos sin conexión y uso ocasional de la nube. A cambio, el uso de la nube envía mensajes a un proveedor, los análisis vienen activados fuera de la UE, aún no existe app para iPhone y las afirmaciones de privacidad y de uso sin conexión son del desarrollador y no están probadas.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio web de Quo](https://quo.computer/) — descripción del producto y descargas, leídas el 25 de diciembre de 2026.',
            '[Precios de Quo](https://quo.computer/pricing/) — planes y créditos.',
            '[Política de privacidad de Quo](https://quo.computer/privacy/) — tratamiento de datos y empresa detrás de Quo.',
            '[Quo en GitHub](https://github.com/quo-ai/quo) — README, LICENSE y [registro de cambios](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Jan](/es/power-local-llm/jan-review) — app de escritorio de código abierto con motor propio y MCP.',
            '[LM Studio](/es/power-local-llm/lm-studio-review) — ejecutor de modelos de escritorio con chat integrado.',
            '[Msty](/es/power-local-llm/msty-review) — cliente de chat con gestión de modelos locales.',
            '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
          ],
        },
      },
    },
  fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quo est gratuit hors ligne, mais les modèles cloud coûtent des crédits et l’analyse est activée hors UE',
      seoTitle: 'Avant d’installer Quo : crédits cloud et analyses',
      intro: '[Quo](https://quo.computer/) est une appli open source qui exécute des modèles ouverts sur votre ordinateur, dans un navigateur ou sur un téléphone Android, et propose aussi des modèles cloud facultatifs. La version de bureau 1.9.8 est datée du 22 décembre 2026. Cet avis s’appuie sur le site, la politique de confidentialité et le dépôt GitHub de l’éditeur, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé l’appli.',
      metaDescription: 'Quo exécute des modèles ouverts hors ligne gratuitement ; le cloud demande des crédits et l’analyse est active hors UE. Fonctions, limites et vie privée.',
      twitterDescription: 'Quo exécute des modèles ouverts hors ligne gratuitement ; le cloud demande des crédits et l’analyse est active hors UE. Fonctions, limites et vie privée.',
      audience: 'Personnes qui veulent savoir ce que Quo exécute hors ligne, ce que changent les options cloud, ce que dit la politique de confidentialité sur les analyses et la synchronisation, et quelles affirmations restent non confirmées.',
      readTime: '6 min de lecture',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'avis Quo',
      targetKeywords: [
        'avis quo',
        'quo ia privée',
        'quo appli ia hors ligne',
        'quo ia bureau',
        'quo ia open source',
        'quo vs jan',
        'quo appli llama.cpp',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo (version de bureau 1.9.8) est une appli open source sous licence Apache 2.0 qui exécute des modèles ouverts comme Qwen, Gemma, Llama et Phi sur votre appareil, avec des modèles cloud facultatifs et vos propres clés API.** **Selon sa page de tarifs, les modèles hors ligne sont gratuits sans compte, alors que les modèles cloud au-delà d’une dotation quotidienne gratuite consomment des crédits payants.**',
      quickAnswerTop: {
        fr: {
          question: 'De quoi ai-je besoin pour utiliser Quo ?',
          answer: 'D’un navigateur (Chrome ou Edge sur ordinateur), de l’appli de bureau pour macOS, Windows ou Linux, ou de l’appli Android. Les modèles se téléchargent une fois, et selon l’éditeur l’appli en propose un adapté à votre appareil.',
          bullets: [
            'Bureau : llama.cpp sur la carte graphique ou le processeur, installeurs macOS, Windows et Linux selon le README.',
            'Web : Quo Web exécute des modèles plus petits dans Chrome ou Edge, selon l’éditeur.',
            'Android : l’appli embarque un modèle ; une appli iPhone est annoncée comme bientôt disponible.',
            'Cloud : modèles facultatifs ou vos propres clés API, par exemple OpenRouter, Anthropic, OpenAI ou Ollama, selon le README.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: 'Réponse rapide',
          anchor: 'quick-answer',
        },
        {
          label: 'Avant d’installer Quo',
          anchor: 'before-you-install',
        },
        {
          label: 'Qu’est-ce que Quo ?',
          anchor: 'what-is-quo',
        },
        {
          label: 'Où l’obtenir',
          anchor: 'get-it',
        },
        {
          label: 'Fonctions principales',
          anchor: 'key-features',
        },
        {
          label: 'Pour qui',
          anchor: 'who-should-use',
        },
        {
          label: 'Ce que nous n’avons pas pu vérifier',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Concurrents et alternatives',
          anchor: 'vs-alternatives',
        },
        {
          label: 'Questions fréquentes',
          anchor: 'faq',
        },
        {
          label: 'Verdict',
          anchor: 'verdict',
        },
        {
          label: 'Sources',
          anchor: 'sources',
        },
        {
          label: 'À lire aussi',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Points clés',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quo est une appli de discussion qui télécharge des modèles ouverts et les exécute sur votre appareil, avec des modèles cloud facultatifs, la discussion sur documents, la génération d’images et un mode code dans l’appli de bureau.',
            },
            {
              type: 'plain-terms',
              text: 'Vous l’installez (ou l’ouvrez dans un navigateur), téléchargez un modèle et discutez sans compte ; pour un modèle cloud plus grand, vous vous connectez et dépensez des crédits ou utilisez votre propre clé.',
            },
          ],
          items: [
            'Maintenance : le journal des modifications date Desktop 1.9.8 du 22 décembre 2026 et le dépôt porte le même tag ; aucun avertissement de projet abandonné ne s’applique.',
            'Licence : code Apache 2.0 ; le nom et le logo relèvent d’un fichier de marques distinct, selon le README.',
            'Prix : selon la page de tarifs, les modèles hors ligne sont gratuits ; les modèles cloud utilisent une dotation quotidienne gratuite, des crédits payants ou vos propres clés.',
            'Société : la politique de confidentialité nomme Astra Labs Ltd, enregistrée en Angleterre et au pays de Galles.',
            'Base : site, politique de confidentialité et fichiers GitHub de l’éditeur, lus le 25 décembre 2026, sans test pratique.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Quo. Les affirmations sur l’usage hors ligne, la confidentialité et les performances sont celles de l’éditeur.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Avant d’installer Quo',
          content: [
            '**Quo est gratuit pour les modèles hors ligne, mais les modèles cloud, Quo Sync et la génération d’images dans le cloud supposent un compte, des crédits ou un fournisseur, et les analyses d’usage sont activées par défaut hors UE.**',
          ],
          items: [
            'Modèles cloud : selon la [politique de confidentialité](https://quo.computer/privacy/), les messages et fichiers joints vont au fournisseur du modèle quand vous choisissez un modèle cloud ; selon le README, ces modèles sont clairement signalés.',
            'Analyses : selon la politique, Quo utilise Firebase Analytics et Crashlytics, demande d’abord le consentement dans l’UE et l’EEE et l’active par défaut ailleurs ; les réglages la désactivent. La politique indique que ces données n’incluent jamais le contenu des discussions.',
            'Coûts : les offres actuelles, les packs de crédits et la mise à niveau unique pour téléphone figurent sur la [page de tarifs](https://quo.computer/pricing/) ; PromptQuorum ne répète pas les prix, car ils changent.',
            'Commande d’installation : le README propose un script shell en une ligne depuis le site de l’éditeur ; lisez-le d’abord ou utilisez plutôt les liens de téléchargement.',
            'Mode code et Claude Agent : le README cite un agent de programmation qui demande avant chaque modification et une option utilisant votre propre connexion Claude Code ; PromptQuorum n’a testé ni l’un ni l’autre, et la seconde dépend de votre propre abonnement chez son fournisseur.',
            'Alternatives : [Jan](/fr/power-local-llm/jan-review), [LM Studio](/fr/power-local-llm/lm-studio-review) ou [Msty](/fr/power-local-llm/msty-review) pour des applis de bureau avec modèles locaux.',
          ],
          note: 'Lu le 25 décembre 2026 sur quo.computer et github.com/quo-ai/quo. PromptQuorum n’a ni installé ni testé Quo.',
        },
        overview: {
          id: 'what-is-quo',
          title: 'Qu’est-ce que Quo ?',
          content: [
            '**Quo est une appli open source pour exécuter des modèles d’IA ouverts sur votre propre appareil, que l’éditeur présente comme une IA privée qui fonctionne hors ligne.** Selon le README, elle discute, lit des documents et des photos, écrit du code dans un mode code de l’appli de bureau, produit des images sur votre carte graphique dans l’appli de bureau et peut chercher des modèles GGUF sur Hugging Face.',
            'Les applis sont Quo Web, une appli de bureau pour macOS, Windows et Linux et une appli Android ; le README annonce une appli iPhone bientôt disponible. Le code est sur [quo-ai/quo](https://github.com/quo-ai/quo), et la politique de confidentialité nomme comme éditeur Astra Labs Ltd, enregistrée en Angleterre et au pays de Galles.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          content: [
            '**Quo existe, selon l’éditeur, en appli de navigateur, en installeurs de bureau et en appli Android.**',
          ],
          columns: [
            'Option',
            'Détails',
          ],
          rows: [
            {
              Option: 'Site web',
              'Détails': '[quo.computer](https://quo.computer/) — site officiel',
            },
            {
              Option: 'Navigateur',
              'Détails': '[app.quo.computer](https://app.quo.computer/) — Quo Web ; Chrome ou Edge sur ordinateur',
            },
            {
              Option: 'macOS, Windows, Linux',
              'Détails': '[Versions GitHub](https://github.com/quo-ai/quo/releases/latest) — dmg, exe d’installation et AppImage selon le README',
            },
            {
              Option: 'Android',
              'Détails': '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — modèle intégré, selon le README',
            },
            {
              Option: 'Code source',
              'Détails': '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              Option: 'Confidentialité',
              'Détails': '[quo.computer/privacy](https://quo.computer/privacy/) — politique de confidentialité',
            },
            {
              Option: 'Prix',
              'Détails': 'Modèles hors ligne gratuits ; cloud et synchronisation payants, voir les [tarifs](https://quo.computer/pricing/)',
            },
          ],
          note: 'Version examinée : Desktop 1.9.8, datée du 22 décembre 2026 dans le [journal des modifications](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md), soit la dernière mise à jour amont au moment de la vérification.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions principales',
          content: [
            'Chaque point provient du README ou des pages de l’éditeur ; aucun n’a été testé.',
          ],
          items: [
            '**Modèles hors ligne.** Des modèles Qwen, Gemma, Llama, Phi et Ministral s’exécutent via llama.cpp sur le bureau, et selon l’éditeur Quo en suggère un qui tient dans votre mémoire.',
            '**Documents et photos.** Selon le README, les questions sur des documents et des photos sont traitées sur l’appareil.',
            '**Mode code.** L’appli de bureau a un agent de programmation qui, selon le README, attend votre accord avant chaque modification, commande, commit et push.',
            '**Images.** Des modèles d’image comme FLUX.2 klein et Z-Image Turbo tournent sur votre carte graphique dans l’appli de bureau, selon le README.',
            '**Cloud et synchronisation.** Modèles cloud facultatifs, vos propres clés API et Quo Sync chiffré entre appareils, selon la politique de confidentialité.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            '**Ceux qui veulent une appli pour modèles hors ligne** sur ordinateur, dans un navigateur et sur téléphone Android.',
            '**Les développeurs** curieux d’une interface open source pour llama.cpp avec mode code et serveurs d’outils MCP, selon le README.',
            '**Les utilisateurs qui veulent mêler** modèles hors ligne, modèles cloud occasionnels ou leurs propres clés API.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            '**Affirmations hors ligne et confidentialité.** Le README dit que rien de ce que vous tapez ne quitte votre appareil ; PromptQuorum n’a audité ni le code ni le trafic réseau, et l’usage du cloud envoie des messages à un fournisseur.',
            '**Performances.** Aucune vitesse, qualité ou consommation de mémoire n’a été mesurée ici.',
            '**Mode code, images et Claude Agent.** Aucune de ces fonctions de bureau n’a été exécutée ; leur comportement et leurs garde-fous sont non testés.',
            '**Script d’installation.** Le script d’installation en une ligne n’a été ni lu ni exécuté.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Concurrents et alternatives',
          columns: [
            'Application',
            'Plateformes',
            'Prix / licence',
            'Différence principale',
          ],
          rows: [
            {
              Application: '[Jan](/fr/power-local-llm/jan-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Gratuit / Apache 2.0 (variante)',
              'Différence principale': 'Appli de bureau open source avec moteur propre, MCP et serveur d’API local',
            },
            {
              Application: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Gratuit / propriétaire',
              'Différence principale': 'Exécuteur de modèles de bureau à code fermé avec discussion intégrée',
            },
            {
              Application: '[Msty](/fr/power-local-llm/msty-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Offre gratuite et offre payante / code fermé',
              'Différence principale': 'Client de discussion avec gestion intégrée des modèles locaux ; code fermé',
            },
          ],
          note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Quo est-il gratuit ?',
              a: 'Selon la page de tarifs, les modèles hors ligne sont gratuits, sans compte ni limite, tandis que les modèles cloud utilisent une dotation quotidienne gratuite, des crédits payants ou vos propres clés API. Les montants actuels figurent sur la page de tarifs.',
            },
            {
              q: 'Quo fonctionne-t-il hors ligne ?',
              a: 'Selon le README, oui une fois un modèle téléchargé, sur le bureau, dans le navigateur et sur Android. PromptQuorum ne l’a pas testé.',
            },
            {
              q: 'Quo est-il open source ?',
              a: 'Le README indique Apache 2.0 pour le code ; le nom et le logo ne sont pas couverts par cette licence. Le code est sur [github.com/quo-ai/quo](https://github.com/quo-ai/quo).',
            },
            {
              q: 'Quo collecte-t-il des analyses ?',
              a: 'Selon la politique de confidentialité, il utilise Firebase Analytics et Crashlytics sans contenu de discussion, demande le consentement dans l’UE et l’EEE et l’active par défaut ailleurs ; les réglages le désactivent.',
            },
            {
              q: 'Existe-t-il une version iPhone ?',
              a: 'Le README annonce une appli iPhone et iPad bientôt disponible. Android est sur Google Play.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Quo est une appli open source (Apache 2.0) qui exécute des modèles ouverts sur le bureau, dans un navigateur et sur Android, avec des modèles cloud et une synchronisation facultatifs et payants. Sa dernière mise à jour est datée du 22 décembre 2026. Elle convient à ceux qui veulent une appli pour modèles hors ligne et un usage cloud occasionnel. En revanche, l’usage du cloud envoie des messages à un fournisseur, les analyses sont activées par défaut hors UE, il n’existe pas encore d’appli iPhone, et les affirmations de confidentialité et de mode hors ligne sont celles de l’éditeur, non testées.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site de Quo](https://quo.computer/) — description du produit et téléchargements, lus le 25 décembre 2026.',
            '[Tarifs de Quo](https://quo.computer/pricing/) — offres et crédits.',
            '[Politique de confidentialité de Quo](https://quo.computer/privacy/) — traitement des données et société derrière Quo.',
            '[Quo sur GitHub](https://github.com/quo-ai/quo) — README, LICENSE et [journal des modifications](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'À lire aussi',
          items: [
            '[Jan](/fr/power-local-llm/jan-review) — appli de bureau open source avec moteur propre et MCP.',
            '[LM Studio](/fr/power-local-llm/lm-studio-review) — exécuteur de modèles de bureau avec discussion intégrée.',
            '[Msty](/fr/power-local-llm/msty-review) — client de discussion avec gestion des modèles locaux.',
            '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
          ],
        },
      },
    },
  ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quoはオフラインなら無料、クラウドモデルはクレジット制で、EU域外では分析が初期オン',
      seoTitle: 'Quo導入前に確認すること：クラウドのクレジットと分析',
      intro: '[Quo](https://quo.computer/)は、オープンモデルを自分のパソコン、ブラウザ、Androidスマートフォンで動かすオープンソースのアプリで、任意のクラウドモデルも提供しています。デスクトップ版1.9.8の日付は2026年12月22日です。このレビューは、2026年12月25日に読んだ開発元のサイト、プライバシーポリシー、GitHubリポジトリに基づきます。PromptQuorumはアプリをインストールもテストもしていません。',
      metaDescription: 'Quoはオープンモデルをオフラインで無料実行でき、クラウドはクレジット制でEU域外では分析が初期オンです。機能、制限、プライバシーを詳しく解説します。',
      twitterDescription: 'Quoはオープンモデルをオフラインで無料実行でき、クラウドはクレジット制でEU域外では分析が初期オンです。機能、制限、プライバシーを詳しく解説します。',
      audience: 'Quoがオフラインで何を動かすのか、クラウド選択肢で何が変わるのか、分析と同期についてプライバシーポリシーが何と述べているのか、未確認の主張は何かを知りたい人。',
      readTime: '6分で読める',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Quo レビュー',
      targetKeywords: [
        'quo レビュー',
        'quo プライベートAI',
        'quo オフラインAIアプリ',
        'quo デスクトップ',
        'quo オープンソース',
        'quo jan 比較',
        'quo llama.cpp アプリ',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo（デスクトップ版1.9.8）は、Qwen、Gemma、Llama、Phiなどのオープンモデルを端末上で動かす、Apache 2.0のオープンソースアプリで、任意のクラウドモデルと自分のAPIキーも使えます。** **料金ページによると、オフラインモデルはアカウント不要で無料ですが、1日の無料枠を超えるクラウドモデルは有料のクレジットを使います。**',
      quickAnswerTop: {
        ja: {
          question: 'Quoを動かすには何が必要ですか？',
          answer: 'ブラウザ（パソコンのChromeまたはEdge）、macOS・Windows・Linux用のデスクトップアプリ、またはAndroidアプリです。モデルは一度ダウンロードし、開発元によるとアプリが端末に合うモデルを提案します。',
          bullets: [
            'デスクトップ：グラフィックスカードまたはプロセッサー上のllama.cpp。READMEによるとmacOS・Windows・Linuxのインストーラーあり。',
            'ウェブ：開発元によると、Quo WebはChromeまたはEdge内で小さめのモデルを動かします。',
            'Android：モデルを内蔵。iPhoneアプリは近日公開と記載されています。',
            'クラウド：READMEによると、任意のモデル、またはOpenRouter、Anthropic、OpenAI、Ollamaなど自分のAPIキー。',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: 'クイックアンサー',
          anchor: 'quick-answer',
        },
        {
          label: 'Quoを入れる前に',
          anchor: 'before-you-install',
        },
        {
          label: 'Quoとは？',
          anchor: 'what-is-quo',
        },
        {
          label: '入手方法',
          anchor: 'get-it',
        },
        {
          label: '主な機能',
          anchor: 'key-features',
        },
        {
          label: '向いている人',
          anchor: 'who-should-use',
        },
        {
          label: '確認できなかったこと',
          anchor: 'who-should-not-use',
        },
        {
          label: '競合と代替ツール',
          anchor: 'vs-alternatives',
        },
        {
          label: 'よくある質問',
          anchor: 'faq',
        },
        {
          label: '結論',
          anchor: 'verdict',
        },
        {
          label: '出典',
          anchor: 'sources',
        },
        {
          label: '関連記事',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '重要ポイント',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quoは、オープンモデルをダウンロードして自分の端末で動かすチャットアプリで、任意のクラウドモデル、文書チャット、画像生成、デスクトップアプリのコードモードを備えます。',
            },
            {
              type: 'plain-terms',
              text: 'インストールするかブラウザで開き、モデルをダウンロードして、アカウントなしでチャットします。大きなクラウドモデルを使うときはサインインしてクレジットを使うか、自分のキーを使います。',
            },
          ],
          items: [
            '保守状況：変更履歴ではDesktop 1.9.8が2026年12月22日付で、リポジトリにも同じタグがあるため、更新停止の警告は付きません。',
            'ライセンス：コードはApache 2.0。READMEによると名前とロゴは別の商標ファイルの対象です。',
            '価格：料金ページによるとオフラインモデルは無料で、クラウドモデルは1日の無料枠、有料クレジット、または自分のキーを使います。',
            '運営会社：プライバシーポリシーには、イングランド・ウェールズで登録されたAstra Labs Ltdと記載されています。',
            '根拠：2026年12月25日に読んだ開発元のサイト、プライバシーポリシー、GitHubのファイル。実機テストは行っていません。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorumはQuoをインストール・実行・計測していません。オフライン利用、プライバシー、性能に関する記述は開発元のものです。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Quoを入れる前に',
          content: [
            '**Quoはオフラインモデルなら無料ですが、クラウドモデル、Quo Sync、クラウドでの画像生成にはアカウント、クレジット、またはプロバイダーが関わり、利用状況の分析はEU域外では初期設定でオンです。**',
          ],
          items: [
            'クラウドモデル：[プライバシーポリシー](https://quo.computer/privacy/)によると、クラウドモデルを選ぶとメッセージと添付ファイルはモデルのプロバイダーに送られます。READMEによるとクラウドモデルには明確な表示があります。',
            '分析：ポリシーによるとQuoはFirebase AnalyticsとCrashlyticsを使い、EUとEEAでは先に同意を求め、それ以外では初期設定でオンです。設定でオフにできます。これらのデータにチャットの内容は含まれないとポリシーは述べています。',
            '費用：現在のプラン、クレジットパック、スマートフォンの買い切りアップグレードは[料金ページ](https://quo.computer/pricing/)にあります。価格は変わるため、PromptQuorumは金額を記載しません。',
            'インストールコマンド：READMEは開発元のサイトから取得する1行のシェルスクリプトを案内しています。先に内容を読むか、ダウンロードリンクを使ってください。',
            'コードモードとClaude Agent：READMEには、変更のたびに確認を求めるコーディングエージェントと、自分のClaude Codeサインインを使う選択肢が挙げられています。PromptQuorumはどちらもテストしておらず、後者はプロバイダーでの自分の契約に依存します。',
            '代替ツール：ローカルモデルを動かすデスクトップアプリなら[Jan](/ja/power-local-llm/jan-review)、[LM Studio](/ja/power-local-llm/lm-studio-review)、[Msty](/ja/power-local-llm/msty-review)。',
          ],
          note: '2026年12月25日にquo.computerとgithub.com/quo-ai/quoで読みました。PromptQuorumはQuoをインストールもテストもしていません。',
        },
        overview: {
          id: 'what-is-quo',
          title: 'Quoとは？',
          content: [
            '**Quoは、オープンなAIモデルを自分の端末で動かすオープンソースのアプリで、開発元はオフラインで動くプライベートAIと呼んでいます。** READMEによると、チャット、文書や写真の読み取り、デスクトップアプリのコードモードでのコード作成、デスクトップアプリでのグラフィックスカード上の画像生成、Hugging FaceでのGGUFモデル検索ができます。',
            'アプリはQuo Web、macOS・Windows・Linux用のデスクトップアプリ、Androidアプリで、READMEではiPhoneアプリは近日公開とされています。コードは[quo-ai/quo](https://github.com/quo-ai/quo)にあり、プライバシーポリシーは運営元としてイングランド・ウェールズで登録されたAstra Labs Ltdを挙げています。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**開発元によると、Quoはブラウザアプリ、デスクトップ用インストーラー、Androidアプリとして提供されています。**',
          ],
          columns: [
            '項目',
            '内容',
          ],
          rows: [
            {
              '項目': '公式サイト',
              '内容': '[quo.computer](https://quo.computer/) — 公式サイト',
            },
            {
              '項目': 'ブラウザ',
              '内容': '[app.quo.computer](https://app.quo.computer/) — Quo Web。パソコンのChromeまたはEdge',
            },
            {
              '項目': 'macOS・Windows・Linux',
              '内容': '[GitHubのリリース](https://github.com/quo-ai/quo/releases/latest) — READMEによるとdmg、セットアップexe、AppImage',
            },
            {
              '項目': 'Android',
              '内容': '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — READMEによるとモデル内蔵',
            },
            {
              '項目': 'ソースコード',
              '内容': '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              '項目': 'プライバシー',
              '内容': '[quo.computer/privacy](https://quo.computer/privacy/) — プライバシーポリシー',
            },
            {
              '項目': '価格',
              '内容': 'オフラインモデルは無料。クラウドと同期は有料、[料金](https://quo.computer/pricing/)を参照',
            },
          ],
          note: '確認したバージョン：Desktop 1.9.8。[変更履歴](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md)では2026年12月22日付で、確認時点で最新のアップストリーム更新です。',
        },
        features: {
          id: 'key-features',
          title: '主な機能',
          content: [
            '以下はすべてREADMEまたは開発元のページに基づく内容で、テストはしていません。',
          ],
          items: [
            '**オフラインモデル。** Qwen、Gemma、Llama、Phi、Ministralがデスクトップでllama.cpp経由で動き、開発元によるとQuoはメモリに収まるモデルを提案します。',
            '**文書と写真。** READMEによると、文書や写真についての質問は端末上で処理されます。',
            '**コードモード。** デスクトップアプリには、READMEによると編集、コマンド、コミット、プッシュのたびに承認を待つコーディングエージェントがあります。',
            '**画像。** READMEによると、FLUX.2 klein、Z-Image Turboなどの画像モデルがデスクトップアプリでグラフィックスカード上で動きます。',
            '**クラウドと同期。** プライバシーポリシーによると、任意のクラウドモデル、自分のAPIキー、端末間の暗号化されたQuo Syncがあります。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            '**オフラインモデル用のアプリが1つほしい人**。パソコン、ブラウザ、Androidスマートフォンで使えます。',
            '**開発者**で、READMEによるとコードモードとMCPツールサーバーを備えたllama.cppのオープンソースのフロントエンドに関心がある人。',
            '**オフラインモデルを軸に**、ときどきクラウドモデルや自分のAPIキーも使いたい人。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            '**オフラインとプライバシーに関する主張。** READMEは入力した内容は端末の外に出ないと述べていますが、PromptQuorumはコードやネットワーク通信を監査しておらず、クラウド利用時はメッセージがプロバイダーへ送られます。',
            '**性能。** 速度、品質、メモリ使用量の数値はここでは測定していません。',
            '**コードモード、画像、Claude Agent。** これらのデスクトップ機能は実行しておらず、動作と安全対策は未確認です。',
            '**インストールスクリプト。** 1行のインストーラーは読んでも実行してもいません。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '競合と代替ツール',
          columns: [
            'アプリ',
            '対応環境',
            '価格 / ライセンス',
            '主な違い',
          ],
          rows: [
            {
              'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料 / Apache 2.0（派生）',
              '主な違い': '独自エンジン、MCP、ローカルAPIサーバーを備えたオープンソースのデスクトップアプリ',
            },
            {
              'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料 / プロプライエタリ',
              '主な違い': 'チャットを内蔵したクローズドソースのデスクトップ用モデル実行アプリ',
            },
            {
              'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料プランと有料プラン / クローズドソース',
              '主な違い': 'ローカルモデルの管理機能を内蔵したチャットクライアント。クローズドソース',
            },
          ],
          note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'Quoは無料ですか？',
              a: '料金ページによると、オフラインモデルはアカウント不要・無制限で無料です。クラウドモデルは1日の無料枠、有料クレジット、または自分のAPIキーを使います。現在の金額は料金ページで確認してください。',
            },
            {
              q: 'Quoはオフラインで動きますか？',
              a: 'READMEによると、モデルをダウンロードした後はデスクトップ、ブラウザ、Androidで動きます。PromptQuorumはテストしていません。',
            },
            {
              q: 'Quoはオープンソースですか？',
              a: 'READMEはコードがApache 2.0であるとし、名前とロゴはそのライセンスの対象外です。コードは[github.com/quo-ai/quo](https://github.com/quo-ai/quo)にあります。',
            },
            {
              q: 'Quoは分析データを収集しますか？',
              a: 'プライバシーポリシーによると、チャットの内容を含まないFirebase AnalyticsとCrashlyticsを使い、EUとEEAでは同意を求め、それ以外では初期設定でオンです。設定でオフにできます。',
            },
            {
              q: 'iPhone版はありますか？',
              a: 'READMEはiPhone・iPadアプリを近日公開としています。AndroidはGoogle Playにあります。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'Quoは、オープンモデルをデスクトップ、ブラウザ、Androidで動かすオープンソース（Apache 2.0）のアプリで、任意の有料クラウドモデルと同期もあります。最終更新は2026年12月22日付です。オフラインモデル用のアプリが1つほしく、ときどきクラウドも使いたい人に向いています。一方で、クラウド利用ではメッセージがプロバイダーに送られ、EU域外では分析が初期設定でオンで、iPhoneアプリはまだなく、プライバシーとオフラインに関する記述は開発元のもので未検証です。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[Quoのサイト](https://quo.computer/) — 製品説明とダウンロード（2026年12月25日に確認）。',
            '[Quoの料金](https://quo.computer/pricing/) — プランとクレジット。',
            '[Quoのプライバシーポリシー](https://quo.computer/privacy/) — データの扱いとQuoの運営会社。',
            '[GitHubのQuo](https://github.com/quo-ai/quo) — README、LICENSE、[変更履歴](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md)。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Jan](/ja/power-local-llm/jan-review) — 独自エンジンとMCPを備えたオープンソースのデスクトップアプリ。',
            '[LM Studio](/ja/power-local-llm/lm-studio-review) — チャットを内蔵したデスクトップ用モデル実行アプリ。',
            '[Msty](/ja/power-local-llm/msty-review) — ローカルモデル管理を備えたチャットクライアント。',
            '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
          ],
        },
      },
    },
  pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'O Quo é grátis offline, mas modelos na nuvem custam créditos e a análise vem ativada fora da UE',
      seoTitle: 'Antes de instalar o Quo: créditos na nuvem e análises',
      intro: 'O [Quo](https://quo.computer/) é um app de código aberto que executa modelos abertos no seu computador, em um navegador ou em um celular Android, e também oferece modelos na nuvem opcionais. A versão para desktop 1.9.8 tem data de 22 de dezembro de 2026. Esta análise se baseia no site, na política de privacidade e no repositório do GitHub do desenvolvedor, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.',
      metaDescription: 'O Quo executa modelos abertos offline de graça; a nuvem exige créditos e a análise vem ativa fora da UE. Recursos, limites, privacidade e alternativas.',
      twitterDescription: 'O Quo executa modelos abertos offline de graça; a nuvem exige créditos e a análise vem ativa fora da UE. Recursos, limites, privacidade e alternativas.',
      audience: 'Pessoas que querem saber o que o Quo executa offline, o que as opções na nuvem mudam, o que a política de privacidade diz sobre análises e sincronização e quais afirmações seguem sem confirmação.',
      readTime: '6 min de leitura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'análise do Quo',
      targetKeywords: [
        'análise quo',
        'quo ia privada',
        'quo app ia offline',
        'quo ia desktop',
        'quo ia código aberto',
        'quo vs jan',
        'quo app llama.cpp',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**O Quo (versão para desktop 1.9.8) é um app de código aberto com licença Apache 2.0 que executa modelos abertos como Qwen, Gemma, Llama e Phi no seu dispositivo, com modelos na nuvem opcionais e suas próprias chaves de API.** **Segundo a página de preços, os modelos offline são grátis e sem conta, enquanto os modelos na nuvem, além de uma cota diária gratuita, usam créditos pagos.**',
      quickAnswerTop: {
        pt: {
          question: 'O que preciso para usar o Quo?',
          answer: 'Um navegador (Chrome ou Edge no computador), o app de desktop para macOS, Windows ou Linux, ou o app para Android. Os modelos são baixados uma vez e, segundo o desenvolvedor, o app sugere um que caiba no seu dispositivo.',
          bullets: [
            'Desktop: llama.cpp na placa de vídeo ou no processador, com instaladores para macOS, Windows e Linux segundo o README.',
            'Web: o Quo Web executa modelos menores no Chrome ou no Edge, segundo o desenvolvedor.',
            'Android: o app traz um modelo embutido; um app para iPhone aparece como em breve.',
            'Nuvem: modelos opcionais ou suas próprias chaves de API, como OpenRouter, Anthropic, OpenAI ou Ollama, segundo o README.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: 'Resposta rápida',
          anchor: 'quick-answer',
        },
        {
          label: 'Antes de instalar o Quo',
          anchor: 'before-you-install',
        },
        {
          label: 'O que é o Quo?',
          anchor: 'what-is-quo',
        },
        {
          label: 'Como obter',
          anchor: 'get-it',
        },
        {
          label: 'Principais recursos',
          anchor: 'key-features',
        },
        {
          label: 'Para quem é',
          anchor: 'who-should-use',
        },
        {
          label: 'O que não conseguimos verificar',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Concorrentes e alternativas',
          anchor: 'vs-alternatives',
        },
        {
          label: 'Perguntas frequentes',
          anchor: 'faq',
        },
        {
          label: 'Veredito',
          anchor: 'verdict',
        },
        {
          label: 'Fontes',
          anchor: 'sources',
        },
        {
          label: 'Leitura relacionada',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'Pontos principais',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'O Quo é um app de chat que baixa modelos abertos e os executa no seu próprio dispositivo, com modelos na nuvem opcionais, chat com documentos, geração de imagens e um modo de código no app de desktop.',
            },
            {
              type: 'plain-terms',
              text: 'Você o instala (ou abre no navegador), baixa um modelo e conversa sem conta; para um modelo maior na nuvem, entra na conta e gasta créditos ou usa sua própria chave.',
            },
          ],
          items: [
            'Manutenção: o registro de alterações data o Desktop 1.9.8 de 22 de dezembro de 2026 e o repositório traz a mesma tag; nenhum aviso de projeto abandonado se aplica.',
            'Licença: código Apache 2.0; o nome e o logotipo ficam sob um arquivo de marcas separado, segundo o README.',
            'Preço: segundo a página de preços, os modelos offline são grátis; os da nuvem usam uma cota diária gratuita, créditos pagos ou suas próprias chaves.',
            'Empresa: a política de privacidade cita a Astra Labs Ltd, registrada na Inglaterra e no País de Gales.',
            'Base: site, política de privacidade e arquivos do GitHub do desenvolvedor, lidos em 25 de dezembro de 2026, sem teste prático.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'A PromptQuorum não instalou, executou nem mediu o Quo. As afirmações sobre uso offline, privacidade e desempenho são do próprio desenvolvedor.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar o Quo',
          content: [
            '**O Quo é grátis para modelos offline, mas modelos na nuvem, o Quo Sync e a geração de imagens na nuvem envolvem uma conta, créditos ou um provedor, e as análises de uso vêm ativadas por padrão fora da UE.**',
          ],
          items: [
            'Modelos na nuvem: segundo a [política de privacidade](https://quo.computer/privacy/), as mensagens e os arquivos anexados vão ao provedor do modelo quando você escolhe um modelo na nuvem; segundo o README, esses modelos são claramente marcados.',
            'Análises: segundo a política, o Quo usa Firebase Analytics e Crashlytics, pede consentimento antes na UE e no EEE e as ativa por padrão em outros lugares; as configurações as desativam. A política diz que esses dados nunca incluem o conteúdo das conversas.',
            'Custos: os planos atuais, os pacotes de créditos e o upgrade único para celular estão na [página de preços](https://quo.computer/pricing/); a PromptQuorum não repete preços porque eles mudam.',
            'Comando de instalação: o README oferece um script de shell de uma linha do site do desenvolvedor; leia-o antes ou use os links de download.',
            'Modo de código e Claude Agent: o README cita um agente de programação que pergunta antes de cada alteração e uma opção que usa seu próprio login do Claude Code; a PromptQuorum não testou nenhum dos dois, e o segundo depende do seu próprio plano com o provedor.',
            'Alternativas: [Jan](/pt/power-local-llm/jan-review), [LM Studio](/pt/power-local-llm/lm-studio-review) ou [Msty](/pt/power-local-llm/msty-review) para apps de desktop com modelos locais.',
          ],
          note: 'Lido em 25 de dezembro de 2026 em quo.computer e github.com/quo-ai/quo. A PromptQuorum não instalou nem testou o Quo.',
        },
        overview: {
          id: 'what-is-quo',
          title: 'O que é o Quo?',
          content: [
            '**O Quo é um app de código aberto para executar modelos de IA abertos no seu próprio dispositivo, que o desenvolvedor descreve como IA privada que funciona offline.** Segundo o README, ele conversa, lê documentos e fotos, escreve código em um modo de código do app de desktop, gera imagens na sua placa de vídeo no app de desktop e pode buscar modelos GGUF no Hugging Face.',
            'Os apps são o Quo Web, um app de desktop para macOS, Windows e Linux e um app para Android; o README indica que o app para iPhone chega em breve. O código está em [quo-ai/quo](https://github.com/quo-ai/quo), e a política de privacidade cita como responsável a Astra Labs Ltd, registrada na Inglaterra e no País de Gales.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**Segundo o desenvolvedor, o Quo está disponível como app de navegador, instaladores de desktop e app para Android.**',
          ],
          columns: [
            'Opção',
            'Detalhes',
          ],
          rows: [
            {
              'Opção': 'Site',
              Detalhes: '[quo.computer](https://quo.computer/) — site oficial',
            },
            {
              'Opção': 'Navegador',
              Detalhes: '[app.quo.computer](https://app.quo.computer/) — Quo Web; Chrome ou Edge no computador',
            },
            {
              'Opção': 'macOS, Windows, Linux',
              Detalhes: '[Versões do GitHub](https://github.com/quo-ai/quo/releases/latest) — dmg, exe de instalação e AppImage segundo o README',
            },
            {
              'Opção': 'Android',
              Detalhes: '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — modelo embutido, segundo o README',
            },
            {
              'Opção': 'Código-fonte',
              Detalhes: '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              'Opção': 'Privacidade',
              Detalhes: '[quo.computer/privacy](https://quo.computer/privacy/) — política de privacidade',
            },
            {
              'Opção': 'Preço',
              Detalhes: 'Modelos offline grátis; nuvem e sincronização pagas, veja os [preços](https://quo.computer/pricing/)',
            },
          ],
          note: 'Versão analisada: Desktop 1.9.8, datada de 22 de dezembro de 2026 no [registro de alterações](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md), a atualização upstream mais recente no momento da verificação.',
        },
        features: {
          id: 'key-features',
          title: 'Principais recursos',
          content: [
            'Cada item vem do README ou das páginas do desenvolvedor; nenhum foi testado.',
          ],
          items: [
            '**Modelos offline.** Modelos Qwen, Gemma, Llama, Phi e Ministral rodam com llama.cpp no desktop e, segundo o desenvolvedor, o Quo sugere um que caiba na sua memória.',
            '**Documentos e fotos.** Segundo o README, perguntas sobre documentos e fotos são processadas no dispositivo.',
            '**Modo de código.** O app de desktop tem um agente de programação que, segundo o README, espera sua aprovação antes de cada edição, comando, commit e push.',
            '**Imagens.** Modelos de imagem como FLUX.2 klein e Z-Image Turbo rodam na sua placa de vídeo no app de desktop, segundo o README.',
            '**Nuvem e sincronização.** Modelos na nuvem opcionais, suas próprias chaves de API e Quo Sync criptografado entre dispositivos, segundo a política de privacidade.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            '**Pessoas que querem um app para modelos offline** no computador, no navegador e em um celular Android.',
            '**Desenvolvedores** curiosos por uma interface de código aberto para llama.cpp com modo de código e servidores de ferramentas MCP, segundo o README.',
            '**Usuários que querem combinar** modelos offline com modelos na nuvem ocasionais ou suas próprias chaves de API.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            '**Afirmações sobre uso offline e privacidade.** O README diz que nada do que você digita sai do seu dispositivo; a PromptQuorum não auditou o código nem o tráfego de rede, e o uso da nuvem envia mensagens a um provedor.',
            '**Desempenho.** Nenhum número de velocidade, qualidade ou memória foi medido aqui.',
            '**Modo de código, imagens e Claude Agent.** Nenhum desses recursos de desktop foi executado, então comportamento e salvaguardas não foram testados.',
            '**Script de instalação.** O instalador de uma linha não foi lido nem executado.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Concorrentes e alternativas',
          columns: [
            'App',
            'Plataformas',
            'Preço / licença',
            'Principal diferença',
          ],
          rows: [
            {
              App: '[Jan](/pt/power-local-llm/jan-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Grátis / Apache 2.0 (variante)',
              'Principal diferença': 'App de desktop de código aberto com motor próprio, MCP e servidor de API local',
            },
            {
              App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Grátis / proprietária',
              'Principal diferença': 'Executor de modelos de desktop de código fechado com chat integrado',
            },
            {
              App: '[Msty](/pt/power-local-llm/msty-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Plano grátis e plano pago / código fechado',
              'Principal diferença': 'Cliente de chat com gerenciamento integrado de modelos locais; código fechado',
            },
          ],
          note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O Quo é grátis?',
              a: 'Segundo a página de preços, os modelos offline são grátis, sem conta e sem limites, enquanto os modelos na nuvem usam uma cota diária gratuita, créditos pagos ou suas próprias chaves de API. Os valores atuais estão na página de preços.',
            },
            {
              q: 'O Quo funciona offline?',
              a: 'Segundo o README, sim, depois de baixar um modelo, no desktop, no navegador e no Android. A PromptQuorum não testou.',
            },
            {
              q: 'O Quo é de código aberto?',
              a: 'O README indica Apache 2.0 para o código; o nome e o logotipo não são cobertos por essa licença. O código está em [github.com/quo-ai/quo](https://github.com/quo-ai/quo).',
            },
            {
              q: 'O Quo coleta dados de análise?',
              a: 'Segundo a política de privacidade, usa Firebase Analytics e Crashlytics sem conteúdo de conversas, pede consentimento na UE e no EEE e os ativa por padrão em outros lugares; as configurações os desativam.',
            },
            {
              q: 'Existe versão para iPhone?',
              a: 'O README indica que o app para iPhone e iPad chega em breve. O Android está no Google Play.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O Quo é um app de código aberto (Apache 2.0) que executa modelos abertos no desktop, no navegador e no Android, com modelos na nuvem e sincronização opcionais e pagos. A última atualização tem data de 22 de dezembro de 2026. Serve a quem quer um app para modelos offline e uso ocasional da nuvem. Em contrapartida, o uso da nuvem envia mensagens a um provedor, as análises vêm ativadas fora da UE, ainda não existe app para iPhone e as afirmações de privacidade e de uso offline são do desenvolvedor e não foram testadas.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do Quo](https://quo.computer/) — descrição do produto e downloads, lidos em 25 de dezembro de 2026.',
            '[Preços do Quo](https://quo.computer/pricing/) — planos e créditos.',
            '[Política de privacidade do Quo](https://quo.computer/privacy/) — tratamento de dados e empresa por trás do Quo.',
            '[Quo no GitHub](https://github.com/quo-ai/quo) — README, LICENSE e [registro de alterações](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[Jan](/pt/power-local-llm/jan-review) — app de desktop de código aberto com motor próprio e MCP.',
            '[LM Studio](/pt/power-local-llm/lm-studio-review) — executor de modelos de desktop com chat integrado.',
            '[Msty](/pt/power-local-llm/msty-review) — cliente de chat com gerenciamento de modelos locais.',
            '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
          ],
        },
      },
    },
  ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quo مجاني دون اتصال، لكن النماذج السحابية تستهلك رصيدًا والتحليلات مفعّلة خارج الاتحاد الأوروبي',
      seoTitle: 'قبل تثبيت Quo: رصيد السحابة والتحليلات والخصوصية',
      intro: '[Quo](https://quo.computer/) تطبيق مفتوح المصدر يشغّل نماذج مفتوحة على حاسوبك أو في المتصفح أو على هاتف Android، ويقدّم أيضًا نماذج سحابية اختيارية. إصدار سطح المكتب 1.9.8 مؤرّخ في 22 ديسمبر 2026. تعتمد هذه المراجعة على موقع المطوّر وسياسة الخصوصية ومستودع GitHub، التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
      metaDescription: 'يشغّل Quo نماذج مفتوحة دون اتصال مجانًا، وتحتاج السحابة إلى رصيد، والتحليلات مفعّلة خارج الاتحاد الأوروبي. الميزات والقيود والخصوصية والبدائل.',
      twitterDescription: 'يشغّل Quo نماذج مفتوحة دون اتصال مجانًا، وتحتاج السحابة إلى رصيد، والتحليلات مفعّلة خارج الاتحاد الأوروبي. الميزات والقيود والخصوصية والبدائل.',
      audience: 'من يريدون معرفة ما يشغّله Quo دون اتصال، وما الذي تغيّره الخيارات السحابية، وما تقوله سياسة الخصوصية عن التحليلات والمزامنة، وأي الادعاءات لم يتأكد.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة Quo',
      targetKeywords: [
        'مراجعة quo',
        'quo ذكاء اصطناعي خاص',
        'quo تطبيق ذكاء اصطناعي دون اتصال',
        'quo سطح المكتب',
        'quo مفتوح المصدر',
        'quo مقابل jan',
        'quo تطبيق llama.cpp',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo (إصدار سطح المكتب 1.9.8) تطبيق مفتوح المصدر بترخيص Apache 2.0 يشغّل نماذج مفتوحة مثل Qwen وGemma وLlama وPhi على جهازك، مع نماذج سحابية اختيارية ومفاتيح API الخاصة بك.** **بحسب صفحة الأسعار، النماذج دون اتصال مجانية وبلا حساب، أما النماذج السحابية فتستهلك أرصدة مدفوعة بعد الحصة اليومية المجانية.**',
      quickAnswerTop: {
        ar: {
          question: 'ماذا أحتاج لتشغيل Quo؟',
          answer: 'متصفحًا (Chrome أو Edge على الحاسوب)، أو تطبيق سطح المكتب لنظام macOS أو Windows أو Linux، أو تطبيق Android. تُنزَّل النماذج مرة واحدة، وبحسب المطوّر يقترح التطبيق نموذجًا يناسب جهازك.',
          bullets: [
            'سطح المكتب: llama.cpp على بطاقة الرسوم أو المعالج، مع مثبّتات لـ macOS وWindows وLinux بحسب README.',
            'الويب: بحسب المطوّر يشغّل Quo Web نماذج أصغر داخل Chrome أو Edge.',
            'Android: يتضمن التطبيق نموذجًا مدمجًا؛ وتطبيق iPhone مذكور على أنه قريب.',
            'السحابة: نماذج اختيارية أو مفاتيح API الخاصة بك مثل OpenRouter وAnthropic وOpenAI وOllama، بحسب README.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: 'إجابة سريعة',
          anchor: 'quick-answer',
        },
        {
          label: 'قبل تثبيت Quo',
          anchor: 'before-you-install',
        },
        {
          label: 'ما هو Quo؟',
          anchor: 'what-is-quo',
        },
        {
          label: 'طريقة الحصول عليه',
          anchor: 'get-it',
        },
        {
          label: 'الميزات الرئيسية',
          anchor: 'key-features',
        },
        {
          label: 'لمن يناسب',
          anchor: 'who-should-use',
        },
        {
          label: 'ما لم نتمكن من التحقق منه',
          anchor: 'who-should-not-use',
        },
        {
          label: 'المنافسون والبدائل',
          anchor: 'vs-alternatives',
        },
        {
          label: 'الأسئلة الشائعة',
          anchor: 'faq',
        },
        {
          label: 'الحكم',
          anchor: 'verdict',
        },
        {
          label: 'المصادر',
          anchor: 'sources',
        },
        {
          label: 'قراءات ذات صلة',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: 'النقاط الرئيسية',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quo تطبيق محادثة ينزّل نماذج مفتوحة ويشغّلها على جهازك، مع نماذج سحابية اختيارية ومحادثة مع المستندات وتوليد صور ووضع برمجة في تطبيق سطح المكتب.',
            },
            {
              type: 'plain-terms',
              text: 'تثبّته (أو تفتحه في المتصفح) وتنزّل نموذجًا وتتحدث دون حساب؛ وإذا أردت نموذجًا سحابيًا أكبر فتسجّل الدخول وتنفق أرصدة أو تستخدم مفتاحك الخاص.',
            },
          ],
          items: [
            'الصيانة: يؤرّخ سجل التغييرات Desktop 1.9.8 بتاريخ 22 ديسمبر 2026، ويحمل المستودع الوسم نفسه، لذا لا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: الشيفرة بترخيص Apache 2.0؛ والاسم والشعار خاضعان لملف علامات تجارية منفصل بحسب README.',
            'السعر: بحسب صفحة الأسعار، النماذج دون اتصال مجانية؛ وتستخدم النماذج السحابية حصة يومية مجانية أو أرصدة مدفوعة أو مفاتيحك الخاصة.',
            'الشركة: تذكر سياسة الخصوصية شركة Astra Labs Ltd المسجلة في إنجلترا وويلز.',
            'الأساس: موقع المطوّر وسياسة الخصوصية وملفات GitHub، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'لم تثبّت PromptQuorum تطبيق Quo ولم تشغّله ولم تقِسه. العبارات عن العمل دون اتصال والخصوصية والأداء من المطوّر نفسه.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'قبل تثبيت Quo',
          content: [
            '**Quo مجاني للنماذج دون اتصال، لكن النماذج السحابية وQuo Sync وتوليد الصور في السحابة تتطلب حسابًا أو أرصدة أو مزوّدًا، وتحليلات الاستخدام مفعّلة افتراضيًا خارج الاتحاد الأوروبي.**',
          ],
          items: [
            'النماذج السحابية: بحسب [سياسة الخصوصية](https://quo.computer/privacy/) تُرسل الرسائل والملفات المرفقة إلى مزوّد النموذج عند اختيار نموذج سحابي؛ وبحسب README هذه النماذج مميّزة بوضوح.',
            'التحليلات: بحسب السياسة يستخدم Quo أدوات Firebase Analytics وCrashlytics، ويطلب الموافقة أولًا في الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية، ويفعّلها افتراضيًا في أماكن أخرى؛ ويمكن إيقافها من الإعدادات. وتقول السياسة إن هذه البيانات لا تتضمن محتوى المحادثات أبدًا.',
            'التكاليف: الخطط الحالية وحزم الأرصدة والترقية الواحدة للهاتف في [صفحة الأسعار](https://quo.computer/pricing/)؛ ولا تكرّر PromptQuorum الأسعار لأنها تتغير.',
            'أمر التثبيت: يقدّم README سكربت صدفة من سطر واحد من موقع المطوّر؛ اقرأه أولًا أو استخدم روابط التنزيل بدلًا منه.',
            'وضع البرمجة وClaude Agent: يذكر README وكيل برمجة يسأل قبل كل تغيير، وخيارًا يستخدم تسجيل دخولك الخاص إلى Claude Code؛ ولم تختبر PromptQuorum أيًّا منهما، ويعتمد الثاني على خطتك الخاصة لدى المزوّد.',
            'البدائل: [Jan](/ar/power-local-llm/jan-review) أو [LM Studio](/ar/power-local-llm/lm-studio-review) أو [Msty](/ar/power-local-llm/msty-review) لتطبيقات سطح المكتب التي تشغّل نماذج محلية.',
          ],
          note: 'قُرئ في 25 ديسمبر 2026 من quo.computer وgithub.com/quo-ai/quo. لم تثبّت PromptQuorum تطبيق Quo ولم تختبره.',
        },
        overview: {
          id: 'what-is-quo',
          title: 'ما هو Quo؟',
          content: [
            '**Quo تطبيق مفتوح المصدر لتشغيل نماذج ذكاء اصطناعي مفتوحة على جهازك، يصفه المطوّر بأنه ذكاء اصطناعي خاص يعمل دون اتصال.** بحسب README يتحدث ويقرأ المستندات والصور ويكتب شيفرة في وضع البرمجة بتطبيق سطح المكتب ويولّد صورًا على بطاقة الرسوم في تطبيق سطح المكتب ويمكنه البحث عن نماذج GGUF في Hugging Face.',
            'التطبيقات هي Quo Web وتطبيق سطح المكتب لنظام macOS وWindows وLinux وتطبيق Android؛ ويذكر README تطبيق iPhone على أنه قريب. الشيفرة في [quo-ai/quo](https://github.com/quo-ai/quo)، وتذكر سياسة الخصوصية شركة Astra Labs Ltd المسجلة في إنجلترا وويلز بوصفها المطوّرة.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'طريقة الحصول عليه',
          content: [
            '**بحسب المطوّر يتوفر Quo كتطبيق متصفح ومثبّتات سطح المكتب وتطبيق Android.**',
          ],
          columns: [
            'الخيار',
            'التفاصيل',
          ],
          rows: [
            {
              'الخيار': 'الموقع',
              'التفاصيل': '[quo.computer](https://quo.computer/) — الموقع الرسمي',
            },
            {
              'الخيار': 'المتصفح',
              'التفاصيل': '[app.quo.computer](https://app.quo.computer/) — Quo Web؛ Chrome أو Edge على الحاسوب',
            },
            {
              'الخيار': 'macOS وWindows وLinux',
              'التفاصيل': '[إصدارات GitHub](https://github.com/quo-ai/quo/releases/latest) — dmg وexe للتثبيت وAppImage بحسب README',
            },
            {
              'الخيار': 'Android',
              'التفاصيل': '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — نموذج مدمج بحسب README',
            },
            {
              'الخيار': 'الشيفرة المصدرية',
              'التفاصيل': '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              'الخيار': 'الخصوصية',
              'التفاصيل': '[quo.computer/privacy](https://quo.computer/privacy/) — سياسة الخصوصية',
            },
            {
              'الخيار': 'السعر',
              'التفاصيل': 'النماذج دون اتصال مجانية؛ السحابة والمزامنة مدفوعتان، انظر [الأسعار](https://quo.computer/pricing/)',
            },
          ],
          note: 'الإصدار المراجَع: Desktop 1.9.8، مؤرّخ في 22 ديسمبر 2026 في [سجل التغييرات](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md)، وهو أحدث تحديث أصلي وقت التحقق.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات الرئيسية',
          content: [
            'كل بند أدناه مأخوذ من README أو صفحات المطوّر؛ ولم يُختبر أي منها.',
          ],
          items: [
            '**نماذج دون اتصال.** تعمل نماذج Qwen وGemma وLlama وPhi وMinistral عبر llama.cpp على سطح المكتب، وبحسب المطوّر يقترح Quo نموذجًا يناسب ذاكرتك.',
            '**المستندات والصور.** بحسب README تُعالج الأسئلة عن المستندات والصور على الجهاز.',
            '**وضع البرمجة.** لدى تطبيق سطح المكتب وكيل برمجة ينتظر موافقتك، بحسب README، قبل كل تعديل وأمر وcommit وpush.',
            '**الصور.** تعمل نماذج صور مثل FLUX.2 klein وZ-Image Turbo على بطاقة الرسوم في تطبيق سطح المكتب بحسب README.',
            '**السحابة والمزامنة.** نماذج سحابية اختيارية ومفاتيح API الخاصة بك وQuo Sync المشفّر بين الأجهزة، بحسب سياسة الخصوصية.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            '**من يريدون تطبيقًا واحدًا للنماذج دون اتصال** على الحاسوب وفي المتصفح وعلى هاتف Android.',
            '**المطوّرون** المهتمون بواجهة مفتوحة المصدر لـ llama.cpp مع وضع برمجة وخوادم أدوات MCP، بحسب README.',
            '**المستخدمون الذين يريدون المزج** بين النماذج دون اتصال ونماذج سحابية عرضية أو مفاتيح API خاصة بهم.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            '**ادعاءات العمل دون اتصال والخصوصية.** يقول README إن ما تكتبه لا يغادر جهازك؛ ولم تدقّق PromptQuorum الشيفرة ولا حركة الشبكة، والاستخدام السحابي يرسل الرسائل إلى مزوّد.',
            '**الأداء.** لم تُقَس هنا أي أرقام للسرعة أو الجودة أو الذاكرة.',
            '**وضع البرمجة والصور وClaude Agent.** لم تُشغَّل أي من ميزات سطح المكتب هذه، فسلوكها وضماناتها غير مختبرة.',
            '**سكربت التثبيت.** لم يُقرأ المثبّت ذو السطر الواحد ولم يُشغَّل.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'المنافسون والبدائل',
          columns: [
            'التطبيق',
            'المنصات',
            'السعر / الترخيص',
            'الفرق الأساسي',
          ],
          rows: [
            {
              'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'مجاني / Apache 2.0 (نسخة معدّلة)',
              'الفرق الأساسي': 'تطبيق سطح مكتب مفتوح المصدر بمحرك خاص وMCP وخادم API محلي',
            },
            {
              'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'مجاني / مملوك',
              'الفرق الأساسي': 'مشغّل نماذج لسطح المكتب مغلق المصدر مع محادثة مدمجة',
            },
            {
              'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'خطة مجانية وخطة مدفوعة / مغلق المصدر',
              'الفرق الأساسي': 'عميل محادثة بإدارة مدمجة للنماذج المحلية؛ مغلق المصدر',
            },
          ],
          note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل Quo مجاني؟',
              a: 'بحسب صفحة الأسعار، النماذج دون اتصال مجانية وبلا حساب وبلا حدود، بينما تستخدم النماذج السحابية حصة يومية مجانية أو أرصدة مدفوعة أو مفاتيح API الخاصة بك. المبالغ الحالية في صفحة الأسعار.',
            },
            {
              q: 'هل يعمل Quo دون اتصال؟',
              a: 'بحسب README نعم بعد تنزيل نموذج، على سطح المكتب وفي المتصفح وعلى Android. ولم تختبره PromptQuorum.',
            },
            {
              q: 'هل Quo مفتوح المصدر؟',
              a: 'يذكر README ترخيص Apache 2.0 للشيفرة؛ ولا يشمل الترخيص الاسم والشعار. الشيفرة في [github.com/quo-ai/quo](https://github.com/quo-ai/quo).',
            },
            {
              q: 'هل يجمع Quo بيانات تحليلات؟',
              a: 'بحسب سياسة الخصوصية يستخدم Firebase Analytics وCrashlytics دون محتوى المحادثات، ويطلب الموافقة في الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية، ويفعّلها افتراضيًا في أماكن أخرى؛ ويمكن إيقافها من الإعدادات.',
            },
            {
              q: 'هل توجد نسخة iPhone؟',
              a: 'يذكر README تطبيق iPhone وiPad على أنه قريب. وتطبيق Android على Google Play.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الحكم',
          content: 'Quo تطبيق مفتوح المصدر (Apache 2.0) يشغّل نماذج مفتوحة على سطح المكتب وفي المتصفح وعلى Android، مع نماذج سحابية ومزامنة اختيارية مدفوعة. آخر تحديث له مؤرّخ في 22 ديسمبر 2026. يناسب من يريد تطبيقًا للنماذج دون اتصال مع استخدام سحابي عرضي. في المقابل، يرسل الاستخدام السحابي الرسائل إلى مزوّد، والتحليلات مفعّلة افتراضيًا خارج الاتحاد الأوروبي، ولا يوجد تطبيق iPhone بعد، وعبارات الخصوصية والعمل دون اتصال من المطوّر وغير مختبرة.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع Quo](https://quo.computer/) — وصف المنتج والتنزيلات، قُرئ في 25 ديسمبر 2026.',
            '[أسعار Quo](https://quo.computer/pricing/) — الخطط والأرصدة.',
            '[سياسة خصوصية Quo](https://quo.computer/privacy/) — معالجة البيانات والشركة وراء Quo.',
            '[Quo على GitHub](https://github.com/quo-ai/quo) — README وLICENSE و[سجل التغييرات](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[Jan](/ar/power-local-llm/jan-review) — تطبيق سطح مكتب مفتوح المصدر بمحرك خاص وMCP.',
            '[LM Studio](/ar/power-local-llm/lm-studio-review) — مشغّل نماذج لسطح المكتب مع محادثة مدمجة.',
            '[Msty](/ar/power-local-llm/msty-review) — عميل محادثة بإدارة النماذج المحلية.',
            '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
          ],
        },
      },
    },
  zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quo 离线免费，云端模型需要积分，欧盟以外默认开启分析',
      seoTitle: '安装 Quo 前须知：云端积分与默认开启的分析项',
      intro: '[Quo](https://quo.computer/) 是一款开源应用，可在你的电脑、浏览器或 Android 手机上运行开放模型，也提供可选的云端模型。桌面版 1.9.8 的日期为 2026 年 12 月 22 日。本评测依据 2026 年 12 月 25 日读取的开发者网站、隐私政策和 GitHub 仓库；PromptQuorum 没有安装或测试该应用。',
      metaDescription: 'Quo 可免费离线运行开放模型，云端模型需要积分，欧盟以外默认开启分析。功能、限制、隐私说明与替代方案一览，并说明哪些说法尚未经过测试，供安装前参考。',
      twitterDescription: 'Quo 可免费离线运行开放模型，云端模型需要积分，欧盟以外默认开启分析。功能、限制、隐私说明与替代方案一览，并说明哪些说法尚未经过测试，供安装前参考。',
      audience: '想了解 Quo 离线能运行什么、云端选项带来什么变化、隐私政策对分析和同步怎么说，以及哪些说法尚未证实的用户。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Quo 评测',
      targetKeywords: [
        'quo 评测',
        'quo 私密 ai',
        'quo 离线 ai 应用',
        'quo 桌面 ai',
        'quo 开源',
        'quo vs jan',
        'quo llama.cpp 应用',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo（桌面版 1.9.8）是一款 Apache 2.0 开源应用，可在你的设备上运行 Qwen、Gemma、Llama 和 Phi 等开放模型，并提供可选的云端模型和自带 API 密钥。** **据其价格页，离线模型免费且无需账号，而超出每日免费额度的云端模型要使用付费积分。**',
      quickAnswerTop: {
        zh: {
          question: '运行 Quo 需要什么？',
          answer: '一个浏览器（电脑上的 Chrome 或 Edge）、适用于 macOS、Windows 或 Linux 的桌面应用，或 Android 应用。模型只需下载一次，据开发者称，应用会推荐适合你设备的模型。',
          bullets: [
            '桌面：在显卡或处理器上运行 llama.cpp，据 README 提供 macOS、Windows 和 Linux 安装包。',
            '网页：据开发者，Quo Web 在 Chrome 或 Edge 中运行较小的模型。',
            'Android：应用内置一个模型；iPhone 应用列为即将推出。',
            '云端：据 README，可选云端模型，或自带 OpenRouter、Anthropic、OpenAI、Ollama 等的 API 密钥。',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: '快速回答',
          anchor: 'quick-answer',
        },
        {
          label: '安装 Quo 之前',
          anchor: 'before-you-install',
        },
        {
          label: 'Quo 是什么？',
          anchor: 'what-is-quo',
        },
        {
          label: '获取方式',
          anchor: 'get-it',
        },
        {
          label: '主要功能',
          anchor: 'key-features',
        },
        {
          label: '适合谁',
          anchor: 'who-should-use',
        },
        {
          label: '我们未能核实的内容',
          anchor: 'who-should-not-use',
        },
        {
          label: '竞品与替代方案',
          anchor: 'vs-alternatives',
        },
        {
          label: '常见问题',
          anchor: 'faq',
        },
        {
          label: '结论',
          anchor: 'verdict',
        },
        {
          label: '来源',
          anchor: 'sources',
        },
        {
          label: '相关阅读',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '核心要点',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quo 是一款聊天应用，下载开放模型并在你自己的设备上运行，带可选云端模型、文档对话、图像生成以及桌面应用中的代码模式。',
            },
            {
              type: 'plain-terms',
              text: '你安装它（或在浏览器中打开），下载一个模型，无需账号即可聊天；想用更大的云端模型时，登录后花费积分，或使用自己的密钥。',
            },
          ],
          items: [
            '维护状况：更新日志把 Desktop 1.9.8 标为 2026 年 12 月 22 日，仓库带有同名标签，因此不适用停更警告。',
            '许可证：代码为 Apache 2.0；据 README，名称和标志由单独的商标文件约束。',
            '价格：据价格页，离线模型免费；云端模型使用每日免费额度、付费积分或你自己的密钥。',
            '公司：隐私政策提到 Astra Labs Ltd，在英格兰和威尔士注册。',
            '依据：2026 年 12 月 25 日读取的开发者网站、隐私政策和 GitHub 文件，未做实机测试。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum 没有安装、运行或测量 Quo。关于离线使用、隐私和性能的说法均来自开发者。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: '安装 Quo 之前',
          content: [
            '**Quo 的离线模型免费，但云端模型、Quo Sync 和云端图像生成涉及账号、积分或提供商，而使用情况分析在欧盟以外默认开启。**',
          ],
          items: [
            '云端模型：据[隐私政策](https://quo.computer/privacy/)，选择云端模型时，消息和附加文件会发送给该模型的提供商；据 README，云端模型有明确标识。',
            '分析：据隐私政策，Quo 使用 Firebase Analytics 和 Crashlytics，在欧盟和欧洲经济区先征求同意，其他地区默认开启；可在设置中关闭。政策称这些数据从不包含聊天内容。',
            '费用：当前套餐、积分包和一次性手机升级见[价格页](https://quo.computer/pricing/)；价格会变化，PromptQuorum 不在此重复金额。',
            '安装命令：README 提供一条来自开发者网站的单行 shell 脚本；请先阅读，或改用下载链接。',
            '代码模式和 Claude Agent：README 列出了每次修改前都会询问的编程智能体，以及使用你自己 Claude Code 登录的选项；PromptQuorum 均未测试，后者取决于你在该提供商处自己的套餐。',
            '替代方案：运行本地模型的桌面应用可看 [Jan](/zh/power-local-llm/jan-review)、[LM Studio](/zh/power-local-llm/lm-studio-review) 或 [Msty](/zh/power-local-llm/msty-review)。',
          ],
          note: '2026 年 12 月 25 日读取自 quo.computer 和 github.com/quo-ai/quo。PromptQuorum 没有安装或测试 Quo。',
        },
        overview: {
          id: 'what-is-quo',
          title: 'Quo 是什么？',
          content: [
            '**Quo 是一款开源应用，用于在你自己的设备上运行开放 AI 模型，开发者称其为可离线使用的私密 AI。** 据 README，它可以聊天、读取文档和照片、在桌面应用的代码模式中写代码、在桌面应用里用你的显卡生成图像，并可在 Hugging Face 上搜索 GGUF 模型。',
            '应用包括 Quo Web、适用于 macOS、Windows 和 Linux 的桌面应用以及 Android 应用；README 把 iPhone 应用列为即将推出。代码位于 [quo-ai/quo](https://github.com/quo-ai/quo)，隐私政策把在英格兰和威尔士注册的 Astra Labs Ltd 列为开发方。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**据开发者称，Quo 提供浏览器应用、桌面安装包和 Android 应用。**',
          ],
          columns: [
            '项目',
            '详情',
          ],
          rows: [
            {
              '项目': '官网',
              '详情': '[quo.computer](https://quo.computer/) — 官方网站',
            },
            {
              '项目': '浏览器',
              '详情': '[app.quo.computer](https://app.quo.computer/) — Quo Web；电脑上的 Chrome 或 Edge',
            },
            {
              '项目': 'macOS、Windows、Linux',
              '详情': '[GitHub 发布页](https://github.com/quo-ai/quo/releases/latest) — 据 README 提供 dmg、安装 exe 和 AppImage',
            },
            {
              '项目': 'Android',
              '详情': '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — 据 README 内置模型',
            },
            {
              '项目': '源代码',
              '详情': '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              '项目': '隐私政策',
              '详情': '[quo.computer/privacy](https://quo.computer/privacy/) — 隐私政策',
            },
            {
              '项目': '价格',
              '详情': '离线模型免费；云端和同步收费，见[价格](https://quo.computer/pricing/)',
            },
          ],
          note: '所查版本：Desktop 1.9.8，[更新日志](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md)标注日期为 2026 年 12 月 22 日，是核查时最新的上游更新。',
        },
        features: {
          id: 'key-features',
          title: '主要功能',
          content: [
            '以下各项均来自 README 或开发者页面，均未经测试。',
          ],
          items: [
            '**离线模型。** Qwen、Gemma、Llama、Phi 和 Ministral 模型在桌面端通过 llama.cpp 运行，据开发者称，Quo 会推荐适合你内存的模型。',
            '**文档和照片。** 据 README，关于文档和照片的提问在设备上处理。',
            '**代码模式。** 桌面应用带有编程智能体，据 README，它在每次编辑、命令、提交和推送前都会等待你批准。',
            '**图像。** 据 README，FLUX.2 klein 和 Z-Image Turbo 等图像模型在桌面应用中运行在你的显卡上。',
            '**云端与同步。** 据隐私政策，有可选云端模型、自带 API 密钥和跨设备的加密 Quo Sync。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '**想用一个应用运行离线模型的人**，可在电脑、浏览器和 Android 手机上使用。',
            '**开发者**，据 README，对带代码模式和 MCP 工具服务器的开源 llama.cpp 前端感兴趣的人。',
            '**想把离线模型**与偶尔使用的云端模型或自己的 API 密钥搭配的用户。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '**离线与隐私说法。** README 称你输入的内容不会离开设备；PromptQuorum 没有审计代码或网络流量，使用云端时消息会发送给提供商。',
            '**性能。** 这里没有测量任何速度、质量或内存数据。',
            '**代码模式、图像和 Claude Agent。** 这些桌面功能均未运行，行为和安全措施均未测试。',
            '**安装脚本。** 单行安装脚本既未阅读也未运行。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '竞品与替代方案',
          columns: [
            '应用',
            '平台',
            '价格 / 许可证',
            '主要区别',
          ],
          rows: [
            {
              '应用': '[Jan](/zh/power-local-llm/jan-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费 / Apache 2.0（变体）',
              '主要区别': '开源桌面应用，自带引擎、MCP 和本地 API 服务器',
            },
            {
              '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费 / 专有',
              '主要区别': '闭源桌面模型运行器，内置聊天',
            },
            {
              '应用': '[Msty](/zh/power-local-llm/msty-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费版和付费版 / 闭源',
              '主要区别': '内置本地模型管理的聊天客户端；闭源',
            },
          ],
          note: '请以各项目当前页面为准；我们没有并排运行比较。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'Quo 免费吗？',
              a: '据价格页，离线模型免费，无需账号且不限量；云端模型使用每日免费额度、付费积分或你自己的 API 密钥。当前金额请看价格页。',
            },
            {
              q: 'Quo 可以离线使用吗？',
              a: '据 README，下载模型后可以，桌面、浏览器和 Android 均可。PromptQuorum 没有测试。',
            },
            {
              q: 'Quo 是开源的吗？',
              a: 'README 称代码采用 Apache 2.0；名称和标志不在该许可证范围内。代码位于 [github.com/quo-ai/quo](https://github.com/quo-ai/quo)。',
            },
            {
              q: 'Quo 会收集分析数据吗？',
              a: '据隐私政策，它使用不含聊天内容的 Firebase Analytics 和 Crashlytics，在欧盟和欧洲经济区征求同意，其他地区默认开启；可在设置中关闭。',
            },
            {
              q: '有 iPhone 版本吗？',
              a: 'README 把 iPhone 和 iPad 应用列为即将推出。Android 版在 Google Play 上。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'Quo 是一款开源（Apache 2.0）应用，可在桌面、浏览器和 Android 上运行开放模型，另有可选的付费云端模型和同步。最近一次更新日期为 2026 年 12 月 22 日。它适合想用一个应用运行离线模型、偶尔用云端的人。需要留意的是：使用云端时消息会发送给提供商，欧盟以外默认开启分析，尚无 iPhone 应用，且隐私和离线说法来自开发者、未经测试。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[Quo 网站](https://quo.computer/) — 产品描述和下载，2026 年 12 月 25 日读取。',
            '[Quo 价格](https://quo.computer/pricing/) — 套餐和积分。',
            '[Quo 隐私政策](https://quo.computer/privacy/) — 数据处理和 Quo 背后的公司。',
            '[GitHub 上的 Quo](https://github.com/quo-ai/quo) — README、LICENSE 和[更新日志](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md)。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Jan](/zh/power-local-llm/jan-review) — 自带引擎和 MCP 的开源桌面应用。',
            '[LM Studio](/zh/power-local-llm/lm-studio-review) — 内置聊天的桌面模型运行器。',
            '[Msty](/zh/power-local-llm/msty-review) — 带本地模型管理的聊天客户端。',
            '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
          ],
        },
      },
    },
  ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Quo는 오프라인에서 무료, 클라우드 모델은 크레딧 필요, EU 밖에서는 분석이 기본 켜짐',
      seoTitle: 'Quo 설치 전 확인할 점: 클라우드 크레딧과 분석',
      intro: '[Quo](https://quo.computer/)는 오픈 모델을 내 컴퓨터, 브라우저, Android 휴대폰에서 실행하는 오픈 소스 앱이며, 선택형 클라우드 모델도 제공합니다. 데스크톱 버전 1.9.8의 날짜는 2026년 12월 22일입니다. 이 리뷰는 2026년 12월 25일에 읽은 개발자 웹사이트, 개인정보 처리방침, GitHub 저장소를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.',
      metaDescription: 'Quo는 오픈 모델을 오프라인에서 무료로 실행하고, 클라우드는 크레딧이 필요하며 EU 밖에서는 분석이 기본 켜짐. 기능, 제한, 개인정보를 정리.',
      twitterDescription: 'Quo는 오픈 모델을 오프라인에서 무료로 실행하고, 클라우드는 크레딧이 필요하며 EU 밖에서는 분석이 기본 켜짐. 기능, 제한, 개인정보를 정리.',
      audience: 'Quo가 오프라인에서 무엇을 실행하는지, 클라우드 옵션이 무엇을 바꾸는지, 개인정보 처리방침이 분석과 동기화에 대해 무엇을 말하는지, 확인되지 않은 주장은 무엇인지 알고 싶은 사람.',
      readTime: '6분 읽기',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Quo 리뷰',
      targetKeywords: [
        'quo 리뷰',
        'quo 프라이빗 ai',
        'quo 오프라인 ai 앱',
        'quo 데스크톱',
        'quo 오픈 소스',
        'quo jan 비교',
        'quo llama.cpp 앱',
      ],
      current_models_mentioned: [
        'Qwen',
        'Gemma',
        'Llama',
        'Phi',
      ],
      current_hardware_mentioned: [
        'macOS, Windows or Linux computer',
        'Android phone',
        'Chrome or Edge browser',
      ],
      leadAnswerBlock: '**Quo(데스크톱 버전 1.9.8)는 Qwen, Gemma, Llama, Phi 같은 오픈 모델을 기기에서 실행하는 Apache 2.0 오픈 소스 앱이며, 선택형 클라우드 모델과 자신의 API 키도 쓸 수 있습니다.** **가격 페이지에 따르면 오프라인 모델은 계정 없이 무료이고, 하루 무료 한도를 넘는 클라우드 모델은 유료 크레딧을 사용합니다.**',
      quickAnswerTop: {
        ko: {
          question: 'Quo를 실행하려면 무엇이 필요합니까?',
          answer: '브라우저(컴퓨터의 Chrome 또는 Edge), macOS·Windows·Linux용 데스크톱 앱 또는 Android 앱이 필요합니다. 모델은 한 번 내려받으며, 개발자에 따르면 앱이 기기에 맞는 모델을 제안합니다.',
          bullets: [
            '데스크톱: 그래픽 카드 또는 프로세서에서 llama.cpp 실행. README에 따르면 macOS, Windows, Linux 설치 파일 제공.',
            '웹: 개발자에 따르면 Quo Web은 Chrome 또는 Edge에서 더 작은 모델을 실행합니다.',
            'Android: 모델이 내장되어 있으며 iPhone 앱은 곧 출시로 표기되어 있습니다.',
            '클라우드: README에 따르면 선택형 모델 또는 OpenRouter, Anthropic, OpenAI, Ollama 같은 자신의 API 키.',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: '빠른 답변',
          anchor: 'quick-answer',
        },
        {
          label: 'Quo를 설치하기 전에',
          anchor: 'before-you-install',
        },
        {
          label: 'Quo란?',
          anchor: 'what-is-quo',
        },
        {
          label: '설치 방법',
          anchor: 'get-it',
        },
        {
          label: '주요 기능',
          anchor: 'key-features',
        },
        {
          label: '누구에게 적합한가',
          anchor: 'who-should-use',
        },
        {
          label: '확인하지 못한 사항',
          anchor: 'who-should-not-use',
        },
        {
          label: '경쟁 도구와 대안',
          anchor: 'vs-alternatives',
        },
        {
          label: '자주 묻는 질문',
          anchor: 'faq',
        },
        {
          label: '결론',
          anchor: 'verdict',
        },
        {
          label: '출처',
          anchor: 'sources',
        },
        {
          label: '관련 글',
          anchor: 'related-reading',
        },
      ],
      sections: {
        tldr: {
          id: 'tldr',
          title: '핵심 내용',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Quo는 오픈 모델을 내려받아 내 기기에서 실행하는 채팅 앱으로, 선택형 클라우드 모델, 문서 채팅, 이미지 생성, 데스크톱 앱의 코드 모드를 제공합니다.',
            },
            {
              type: 'plain-terms',
              text: '설치하거나 브라우저에서 열고, 모델을 내려받아 계정 없이 채팅합니다. 더 큰 클라우드 모델을 쓰려면 로그인해 크레딧을 쓰거나 자신의 키를 사용합니다.',
            },
          ],
          items: [
            '유지 관리: 변경 이력은 Desktop 1.9.8의 날짜를 2026년 12월 22일로 적고 있고 저장소에도 같은 태그가 있어, 방치된 프로젝트 경고는 적용되지 않습니다.',
            '라이선스: 코드는 Apache 2.0이며, README에 따르면 이름과 로고는 별도의 상표 파일이 적용됩니다.',
            '가격: 가격 페이지에 따르면 오프라인 모델은 무료이고, 클라우드 모델은 하루 무료 한도, 유료 크레딧 또는 자신의 키를 사용합니다.',
            '회사: 개인정보 처리방침은 잉글랜드·웨일스에 등록된 Astra Labs Ltd를 밝힙니다.',
            '근거: 2026년 12월 25일에 읽은 개발자 웹사이트, 개인정보 처리방침, GitHub 파일. 직접 사용 테스트는 하지 않았습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum은 Quo를 설치, 실행, 측정하지 않았습니다. 오프라인 사용, 개인정보, 성능에 대한 설명은 개발자의 주장입니다.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Quo를 설치하기 전에',
          content: [
            '**Quo는 오프라인 모델에는 무료이지만, 클라우드 모델, Quo Sync, 클라우드 이미지 생성에는 계정, 크레딧 또는 제공업체가 관련되며, 사용 분석은 EU 밖에서 기본으로 켜져 있습니다.**',
          ],
          items: [
            '클라우드 모델: [개인정보 처리방침](https://quo.computer/privacy/)에 따르면 클라우드 모델을 고르면 메시지와 첨부 파일이 모델 제공업체로 전송됩니다. README에 따르면 클라우드 모델은 명확히 표시됩니다.',
            '분석: 처리방침에 따르면 Quo는 Firebase Analytics와 Crashlytics를 사용하며, EU와 EEA에서는 먼저 동의를 구하고 그 밖의 지역에서는 기본으로 켜져 있습니다. 설정에서 끌 수 있습니다. 이 데이터에는 채팅 내용이 포함되지 않는다고 처리방침은 밝힙니다.',
            '비용: 현재 요금제, 크레딧 팩, 휴대폰 일회성 업그레이드는 [가격 페이지](https://quo.computer/pricing/)에 있습니다. 가격은 바뀌므로 PromptQuorum은 금액을 적지 않습니다.',
            '설치 명령: README는 개발자 사이트에서 받는 한 줄 셸 스크립트를 안내합니다. 먼저 내용을 읽거나 다운로드 링크를 사용하십시오.',
            '코드 모드와 Claude Agent: README에는 변경 때마다 확인을 구하는 코딩 에이전트와 자신의 Claude Code 로그인을 쓰는 옵션이 나와 있습니다. PromptQuorum은 둘 다 테스트하지 않았으며, 후자는 제공업체에서의 자신의 요금제에 달려 있습니다.',
            '대안: 로컬 모델을 실행하는 데스크톱 앱으로는 [Jan](/ko/power-local-llm/jan-review), [LM Studio](/ko/power-local-llm/lm-studio-review), [Msty](/ko/power-local-llm/msty-review).',
          ],
          note: '2026년 12월 25일에 quo.computer와 github.com/quo-ai/quo에서 읽었습니다. PromptQuorum은 Quo를 설치하거나 테스트하지 않았습니다.',
        },
        overview: {
          id: 'what-is-quo',
          title: 'Quo란?',
          content: [
            '**Quo는 오픈 AI 모델을 내 기기에서 실행하는 오픈 소스 앱으로, 개발자는 오프라인에서 작동하는 프라이빗 AI라고 설명합니다.** README에 따르면 채팅, 문서와 사진 읽기, 데스크톱 앱 코드 모드에서의 코드 작성, 데스크톱 앱에서 그래픽 카드로 이미지 생성, Hugging Face에서 GGUF 모델 검색을 할 수 있습니다.',
            '앱은 Quo Web, macOS·Windows·Linux용 데스크톱 앱, Android 앱이며 README는 iPhone 앱을 곧 출시로 표기합니다. 코드는 [quo-ai/quo](https://github.com/quo-ai/quo)에 있고, 개인정보 처리방침은 잉글랜드·웨일스에 등록된 Astra Labs Ltd를 운영 주체로 밝힙니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**개발자에 따르면 Quo는 브라우저 앱, 데스크톱 설치 파일, Android 앱으로 제공됩니다.**',
          ],
          columns: [
            '항목',
            '내용',
          ],
          rows: [
            {
              '항목': '웹사이트',
              '내용': '[quo.computer](https://quo.computer/) — 공식 사이트',
            },
            {
              '항목': '브라우저',
              '내용': '[app.quo.computer](https://app.quo.computer/) — Quo Web, 컴퓨터의 Chrome 또는 Edge',
            },
            {
              '항목': 'macOS, Windows, Linux',
              '내용': '[GitHub 릴리스](https://github.com/quo-ai/quo/releases/latest) — README에 따르면 dmg, 설치 exe, AppImage',
            },
            {
              '항목': 'Android',
              '내용': '[Google Play](https://play.google.com/store/apps/details?id=com.quo.app) — README에 따르면 모델 내장',
            },
            {
              '항목': '소스 코드',
              '내용': '[github.com/quo-ai/quo](https://github.com/quo-ai/quo) — Apache 2.0',
            },
            {
              '항목': '개인정보',
              '내용': '[quo.computer/privacy](https://quo.computer/privacy/) — 개인정보 처리방침',
            },
            {
              '항목': '가격',
              '내용': '오프라인 모델은 무료, 클라우드와 동기화는 유료, [가격](https://quo.computer/pricing/) 참조',
            },
          ],
          note: '검토한 버전: Desktop 1.9.8. [변경 이력](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md)에 2026년 12월 22일로 적혀 있으며, 확인 시점에 가장 최근의 업스트림 업데이트입니다.',
        },
        features: {
          id: 'key-features',
          title: '주요 기능',
          content: [
            '아래 항목은 모두 README 또는 개발자 페이지에서 가져왔으며 테스트하지 않았습니다.',
          ],
          items: [
            '**오프라인 모델.** Qwen, Gemma, Llama, Phi, Ministral 모델이 데스크톱에서 llama.cpp로 실행되며, 개발자에 따르면 Quo는 메모리에 맞는 모델을 제안합니다.',
            '**문서와 사진.** README에 따르면 문서와 사진에 대한 질문은 기기에서 처리됩니다.',
            '**코드 모드.** 데스크톱 앱에는 README에 따르면 편집, 명령, 커밋, 푸시마다 승인을 기다리는 코딩 에이전트가 있습니다.',
            '**이미지.** README에 따르면 FLUX.2 klein, Z-Image Turbo 같은 이미지 모델이 데스크톱 앱에서 그래픽 카드로 실행됩니다.',
            '**클라우드와 동기화.** 개인정보 처리방침에 따르면 선택형 클라우드 모델, 자신의 API 키, 기기 간 암호화된 Quo Sync가 있습니다.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '누구에게 적합한가',
          items: [
            '**오프라인 모델용 앱 하나를 원하는 사람**으로, 컴퓨터, 브라우저, Android 휴대폰에서 쓸 수 있습니다.',
            '**개발자**로, README에 따르면 코드 모드와 MCP 도구 서버를 갖춘 llama.cpp 오픈 소스 프런트엔드에 관심 있는 사람.',
            '**오프라인 모델에** 가끔 클라우드 모델이나 자신의 API 키를 섞어 쓰고 싶은 사용자.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 사항',
          items: [
            '**오프라인과 개인정보 관련 주장.** README는 입력한 내용이 기기를 떠나지 않는다고 하지만, PromptQuorum은 코드와 네트워크 트래픽을 감사하지 않았고 클라우드를 쓰면 메시지가 제공업체로 전송됩니다.',
            '**성능.** 속도, 품질, 메모리 수치는 여기서 측정하지 않았습니다.',
            '**코드 모드, 이미지, Claude Agent.** 이 데스크톱 기능들은 실행하지 않았으므로 동작과 안전장치는 확인되지 않았습니다.',
            '**설치 스크립트.** 한 줄 설치 스크립트는 읽지도 실행하지도 않았습니다.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '경쟁 도구와 대안',
          columns: [
            '앱',
            '플랫폼',
            '가격 / 라이선스',
            '주요 차이',
          ],
          rows: [
            {
              '앱': '[Jan](/ko/power-local-llm/jan-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 / Apache 2.0(변형)',
              '주요 차이': '자체 엔진, MCP, 로컬 API 서버를 갖춘 오픈 소스 데스크톱 앱',
            },
            {
              '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 / 독점',
              '주요 차이': '채팅이 내장된 클로즈드 소스 데스크톱 모델 실행기',
            },
            {
              '앱': '[Msty](/ko/power-local-llm/msty-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 요금제와 유료 요금제 / 클로즈드 소스',
              '주요 차이': '로컬 모델 관리 기능을 내장한 채팅 클라이언트, 클로즈드 소스',
            },
          ],
          note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'Quo는 무료입니까?',
              a: '가격 페이지에 따르면 오프라인 모델은 계정 없이 제한 없이 무료이고, 클라우드 모델은 하루 무료 한도, 유료 크레딧 또는 자신의 API 키를 사용합니다. 현재 금액은 가격 페이지에서 확인하십시오.',
            },
            {
              q: 'Quo는 오프라인에서 작동합니까?',
              a: 'README에 따르면 모델을 내려받은 뒤에는 데스크톱, 브라우저, Android에서 작동합니다. PromptQuorum은 테스트하지 않았습니다.',
            },
            {
              q: 'Quo는 오픈 소스입니까?',
              a: 'README는 코드가 Apache 2.0이라고 밝히며, 이름과 로고는 그 라이선스에 포함되지 않습니다. 코드는 [github.com/quo-ai/quo](https://github.com/quo-ai/quo)에 있습니다.',
            },
            {
              q: 'Quo는 분석 데이터를 수집합니까?',
              a: '개인정보 처리방침에 따르면 채팅 내용을 제외한 Firebase Analytics와 Crashlytics를 사용하며, EU와 EEA에서는 동의를 구하고 그 밖의 지역에서는 기본으로 켜져 있습니다. 설정에서 끌 수 있습니다.',
            },
            {
              q: 'iPhone 버전이 있습니까?',
              a: 'README는 iPhone과 iPad 앱을 곧 출시로 표기합니다. Android는 Google Play에 있습니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'Quo는 오픈 모델을 데스크톱, 브라우저, Android에서 실행하는 오픈 소스(Apache 2.0) 앱이며, 선택형 유료 클라우드 모델과 동기화가 있습니다. 마지막 업데이트는 2026년 12월 22일자입니다. 오프라인 모델용 앱 하나와 가끔의 클라우드 사용을 원하는 사람에게 맞습니다. 반면 클라우드 사용 시 메시지가 제공업체로 전송되고, EU 밖에서는 분석이 기본으로 켜져 있으며, iPhone 앱은 아직 없고, 개인정보와 오프라인 관련 설명은 개발자의 주장이며 검증되지 않았습니다.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[Quo 웹사이트](https://quo.computer/) — 제품 설명과 다운로드(2026년 12월 25일 확인).',
            '[Quo 가격](https://quo.computer/pricing/) — 요금제와 크레딧.',
            '[Quo 개인정보 처리방침](https://quo.computer/privacy/) — 데이터 처리와 Quo를 운영하는 회사.',
            '[GitHub의 Quo](https://github.com/quo-ai/quo) — README, LICENSE, [변경 이력](https://github.com/quo-ai/quo/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Jan](/ko/power-local-llm/jan-review) — 자체 엔진과 MCP를 갖춘 오픈 소스 데스크톱 앱.',
            '[LM Studio](/ko/power-local-llm/lm-studio-review) — 채팅이 내장된 데스크톱 모델 실행기.',
            '[Msty](/ko/power-local-llm/msty-review) — 로컬 모델 관리를 갖춘 채팅 클라이언트.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          ],
        },
      },
    },
}
