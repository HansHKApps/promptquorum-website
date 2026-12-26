// Pastura Review: free iPhone app where local AI agents act out your scenarios; iPhone 15 Pro or newer and a 3 GB model download (FeatureAppPost)
// Slug: pastura-review
// Companion to: private-mind-review, kernelai-review, camel-review, crewai-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6788409688 and the iTunes lookup API (version 1.3, currentVersionReleaseDate 2026-09-28, free, iOS 18.0+),
// pastura.app (home, support, scenario guide, privacy policy effective 2026-04-25; robots.txt allows all), GitHub tyabu12/pastura (README, license MIT, tag v1.3+908).
// Operator is an individual developer; the privacy policy gives no address or country and there is no imprint: no HQ flag. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja local example: the app and website ship a Japanese version and the store lists English and Japanese; ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://pastura.app',
    nugget: {
      angle: 'device and download requirements',
      fact: 'Only the iPhone 15 Pro and newer on iOS 18 or later can run Pastura (about 6.5 GB of RAM), and the first launch needs a one-time model download of about 3 GB.',
      sourceUrl: 'https://pastura.app/',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Pastura Review: iPhone 15 Pro and a 3 GB Download',
    seoTitle: 'Pastura Review: iPhone 15 Pro and a 3 GB Download',
    intro: 'Pastura is a free iPhone app that, per its maker, lets local AI agents act out scenarios you write while you only watch. This review reflects its App Store listing, website, privacy policy and GitHub repository read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Pastura, a free iPhone app for watching local AI agents, needs an iPhone 15 Pro or newer and a one-time download of about 3 GB. Models, data flow, limits.',
    twitterDescription: 'Pastura, a free iPhone app for watching local AI agents, needs an iPhone 15 Pro or newer and a one-time download of about 3 GB. Models, data flow, limits.',
    audience: 'iPhone owners who want to know what Pastura needs, which local AI models it uses, what leaves the phone, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pastura review',
    targetKeywords: [
      'pastura review',
      'pastura app',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'pastura multi-agent simulator',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura (version 1.3, updated 28 September 2026) is a free iPhone app that, per its website, needs an iPhone 15 Pro or newer and a one-time download of about 3 GB before local AI agents can act out your scenarios.** You watch the agents; you cannot chat with them. Every behavior described here is the maker’s own statement, because PromptQuorum has not tested the app.',
    quickAnswerTop: {
      en: {
        question: 'Which iPhones can run Pastura?',
        answer: 'Per the maker, only the iPhone 15 Pro and newer on iOS 18 or later, because the on-device models need about 6.5 GB of memory. The first model, Gemma 4 E2B or Qwen 3 4B, is a one-time download of about 3 GB each.',
        bullets: [
          'Pastura is a simulator, not a chat app: you write a scenario and watch speech, inner voice, votes and scores arrive.',
          'Presets such as Word Wolf and Prisoner’s Dilemma are built in; you can write your own in a visual editor or in YAML.',
          'A curated gallery of shared scenarios is fetched from GitHub-hosted content when you open it.',
          'The app is free with no in-app purchases, and its source code is on GitHub under the MIT license.',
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
        label: 'Before You Install Pastura',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Pastura?',
        anchor: 'what-is-pastura',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'Pastura is a free iPhone app that, per its maker, runs AI agents through scenarios you write using a local model on the phone.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, download one model once, pick or write a scenario and watch; according to the maker, no data leaves the phone except the model download and the scenario gallery request.',
          },
        ],
        items: [
          'Maintenance: App Store version 1.3 is dated 28 September 2026, 89 days before this check, and the first release was on 23 July 2026; the 90-day stale warning is not on yet.',
          'Device: iPhone 15 Pro or newer with iOS 18 or later; older iPhones are out of scope, per the maker.',
          'Model: Gemma 4 E2B or Qwen 3 4B, about 3 GB each per the website, downloaded from Hugging Face on first use.',
          'Maker: an individual developer; the privacy policy gives no address or country, so no company location is shown.',
          'Basis: App Store listing, website, privacy policy and GitHub repository, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Pastura. Privacy, speed and offline statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Pastura',
        content: '**Pastura needs a recent iPhone and a model download of about 3 GB, and it does not let you talk to the agents.**',
        items: [
          'What the store text does not lead with: per the [FAQ on pastura.app](https://pastura.app/), only the iPhone 15 Pro or newer on iOS 18 or later can run it, and the first download is about 3 GB.',
          'Known limit: the maker’s own figure is roughly 9 to 16 tokens per second with Gemma 4 E2B on an iPhone 16e, and it says some heat is unavoidable in longer sessions.',
          'Be careful: the [privacy policy](https://pastura.app/legal/privacy-policy/) says future versions may add optional cloud features, with the policy revised first. The store lists mild mature themes and profanity (12+), so check the age setting for the person using it.',
          'Alternatives: [Private Mind](/power-local-llm/private-mind-review) or [KernelAI](/power-local-llm/kernelai-review) for chatting on the phone, [CAMEL](/power-local-llm/camel-review) or [CrewAI](/power-local-llm/crewai-review) for multi-agent work on a computer.',
          'What this page adds: the device and download requirements, the two outbound requests and the version date in one place.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested Pastura.',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'What Is Pastura?',
        content: [
          '**Pastura is an iPhone app that runs several AI agents through a scenario and, per its maker, does all the inference with a local model on the phone.** The maker calls this “AIgazing”: you watch what the agents say, think, vote and score, and you cannot join in, because joining makes the agents react to you.',
          'It is sold on the [App Store](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688) by an individual developer and described on [pastura.app](https://pastura.app); the source code is on [GitHub](https://github.com/tyabu12/pastura). A scenario is a YAML file with personas and phases, and the website’s [scenario guide](https://pastura.app/docs/scenario/) says you can also build it in a visual editor. Runs can be exported as Markdown.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Pastura is installed from the App Store; the source code is also published on GitHub.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'iPhone',
            'How to get it': '[App Store listing](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            Option: 'Website',
            'How to get it': '[pastura.app](https://pastura.app)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub repository](https://github.com/tyabu12/pastura)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            Option: 'Price on the US App Store',
            'How to get it': 'Free, no in-app purchases per the maker',
          },
        ],
        note: 'Version reviewed: 1.3, dated 28 September 2026 per the App Store lookup, which is the latest upstream update at the time of checking. The app itself is about 24 MB per the listing; the model is a separate download. The store’s device list also names recent iPad models, while the website only talks about iPhones.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Pastura needs iOS 18.0 or later and, per the maker, an iPhone 15 Pro or newer with about 6.5 GB of memory.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'iOS 18.0 or later',
          },
          {
            Item: 'Device',
            'What the sources say': 'iPhone 15 Pro or newer; iPhone 15 and earlier are out of scope',
          },
          {
            Item: 'Memory',
            'What the sources say': 'About 6.5 GB of RAM for the on-device models',
          },
          {
            Item: 'Models',
            'What the sources say': 'Gemma 4 E2B or Qwen 3 4B, about 3 GB each per the website',
          },
          {
            Item: 'Network',
            'What the sources say': 'Wi-Fi recommended for the first model download',
          },
          {
            Item: 'Languages',
            'What the sources say': 'English and Japanese per the store listing',
          },
        ],
        note: 'The maker measured about 9 to 16 tokens per second on an iPhone 16e; speed on your iPhone is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the listing, the website or the repository; none has been tested.**',
        ],
        items: [
          '**Built-in scenarios.** Presets such as Word Wolf, Prisoner’s Dilemma, Bokete and Score Race, per the scenario guide.',
          '**Your own scenarios.** A visual editor for names, personas, phases and win conditions, or YAML for full control.',
          '**Swappable models.** Gemma 4 E2B and Qwen 3 4B today; the maker says more models are on the way.',
          '**Shared Scenarios.** A curated gallery, official picks for now, with one-tap import.',
          '**Live view.** Speech, inner voice, votes and scores appear as they happen, with a live tokens-per-second readout.',
          '**Export.** Any run can be exported as Markdown.',
          '**Thermal pacing.** The app watches the thermal state and slows inference when the phone warms up, per the website.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy, effective 25 April 2026, Pastura collects no personal data, has no account system and ships with no third-party analytics, advertising or crash-reporting SDKs.** The App Store privacy label reads “Data Not Collected”, and the policy says all simulations run on the device with llama.cpp.',
          'The policy names two outbound requests: opening Shared Scenarios fetches an index from GitHub-hosted content, and installing or switching a model downloads it from Hugging Face. Both services see your IP address and a standard User-Agent string under their own policies. The policy also says future versions may offer optional, opt-in cloud features, that it would be revised to name the provider before such a feature ships, and that on-device would stay the default.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic. The policy calls the app 13+, while the store lists 12+.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**iPhone 15 Pro owners and newer who are curious** how small local AI models behave when they play roles, vote or bluff.',
          '**People who write scenarios** and want to re-run the same one on a different model and compare.',
          '**Anyone who wants an on-device AI app** without an account, ads or a subscription, and does not need a chat.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and battery.** Only the maker’s own figure for one iPhone model exists; nothing was reproduced.',
          '**Privacy statements.** The no-collection and on-device claims were not checked against network traffic.',
          '**Model quality.** No benchmark or sample output was verified; the website’s sample run is the maker’s demonstration.',
          '**Maker identity.** The seller is an individual developer; the policy gives no address, and no imprint was found.',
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
            App: '[Private Mind](/power-local-llm/private-mind-review)',
            Platforms: 'iPhone, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Offline chat app with on-device document questions',
          },
          {
            App: '[KernelAI](/power-local-llm/kernelai-review)',
            Platforms: 'iPhone, iPad, Android',
            'Price / license': 'Free / closed source',
            'Key difference': 'Chat app that downloads open models and runs them on the phone',
          },
          {
            App: '[CAMEL](/power-local-llm/camel-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Python framework for multi-agent societies, for developers',
          },
          {
            App: '[CrewAI](/power-local-llm/crewai-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Python framework for role-based multi-agent workflows',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Pastura.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which iPhones can run Pastura?',
            a: 'Per the maker, the iPhone 15 Pro and newer with iOS 18 or later, because the models need about 6.5 GB of memory.',
          },
          {
            q: 'Can I chat with the agents in Pastura?',
            a: 'No, by design. The maker says it is an app for watching agents, and that joining in would change how they behave.',
          },
          {
            q: 'Does Pastura send my scenarios to a server?',
            a: 'The maker says no: all simulations run on the device. The two outbound requests it names are the model download from Hugging Face and the Shared Scenarios index from GitHub. PromptQuorum has not verified this.',
          },
          {
            q: 'Is Pastura free?',
            a: 'Yes on the US App Store: the listing shows Free, and the maker says there is no subscription and there are no in-app purchases. The source code is on GitHub under the MIT license.',
          },
          {
            q: 'What is the latest version of Pastura?',
            a: 'The App Store lists version 1.3, dated 28 September 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Pastura is a free iPhone app that, per its maker, runs AI agents through scenarios you write with a local model on the phone and collects no data. Against that, it needs an iPhone 15 Pro or newer and a first download of about 3 GB, offers two models, does not let you chat, and none of its privacy or speed claims was tested here. The last update is 89 days old, so check the version before you rely on it. Try it on a supported iPhone with Wi-Fi for the download.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pastura on the App Store](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688) — version 1.3, price, requirements and release notes, checked 26 December 2026.',
          '[Pastura website](https://pastura.app) — product summary and FAQ, checked 26 December 2026.',
          '[Pastura privacy policy](https://pastura.app/legal/privacy-policy/) — effective 25 April 2026.',
          '[Pastura support page](https://pastura.app/support/) — supported devices.',
          '[Pastura scenario guide](https://pastura.app/docs/scenario/) — scenario format and presets.',
          '[Pastura on GitHub](https://github.com/tyabu12/pastura) — README, license and model list.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Private Mind Review](/power-local-llm/private-mind-review) — an open-source offline chat app for iPhone and Android.',
          '[KernelAI Review](/power-local-llm/kernelai-review) — a chat app that runs open models on the phone.',
          '[CAMEL Review](/power-local-llm/camel-review) — a multi-agent framework for computers.',
          '[CrewAI Review](/power-local-llm/crewai-review) — role-based multi-agent workflows.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Pastura Review: iPhone 15 Pro and a 3 GB Download',
      description: 'Pastura review: free iPhone app where local AI agents act out your scenarios. Device and download requirements, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/pastura-review',
      inLanguage: 'en',
      datePublished: '2026-12-26',
      dateModified: '2026-12-26',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'iPhone owners evaluating an on-device multi-agent simulator that uses local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Pastura',
          url: 'https://pastura.app',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'iOS',
          softwareVersion: '1.3',
          license: 'https://opensource.org/license/mit',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pastura-review',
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
          name: 'Pastura Review',
          item: 'https://www.promptquorum.com/power-local-llm/pastura-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Pastura-Rezension: iPhone 15 Pro und 3 GB Download',
    seoTitle: 'Pastura-Rezension: iPhone 15 Pro und 3 GB Download',
    intro: 'Pastura ist eine kostenlose iPhone-App, in der laut Hersteller lokale KI-Agenten Szenarien aufführen, die Sie schreiben, während Sie nur zusehen. Diese Rezension beruht auf dem App-Store-Eintrag, der Website, der Datenschutzerklärung und dem GitHub-Repository, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'Pastura, kostenlose iPhone-App zum Zusehen bei lokalen KI-Agenten, braucht ein iPhone 15 Pro oder neuer und einmalig rund 3 GB Download. Modelle, Daten.',
    twitterDescription: 'Pastura, kostenlose iPhone-App zum Zusehen bei lokalen KI-Agenten, braucht ein iPhone 15 Pro oder neuer und einmalig rund 3 GB Download. Modelle, Daten.',
    audience: 'iPhone-Besitzer, die wissen wollen, was Pastura braucht, welche lokalen KI-Modelle es nutzt, was das Telefon verlässt und welche Aussagen die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pastura Rezension',
    targetKeywords: [
      'pastura rezension',
      'pastura app',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'pastura multi-agenten simulator',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura (Version 1.3, aktualisiert am 28. September 2026) ist eine kostenlose iPhone-App, die laut Website ein iPhone 15 Pro oder neuer und einen einmaligen Download von rund 3 GB braucht, bevor lokale KI-Agenten Ihre Szenarien aufführen können.** Sie sehen den Agenten zu; mit ihnen chatten können Sie nicht. Alles hier Beschriebene ist die Aussage des Herstellers, denn PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Welche iPhones können Pastura ausführen?',
        answer: 'Laut Hersteller nur das iPhone 15 Pro und neuer mit iOS 18 oder höher, weil die Modelle auf dem Gerät rund 6,5 GB Speicher brauchen. Das erste Modell, Gemma 4 E2B oder Qwen 3 4B, ist ein einmaliger Download von je rund 3 GB.',
        bullets: [
          'Pastura ist ein Simulator, keine Chat-App: Sie schreiben ein Szenario und sehen Rede, innere Stimme, Abstimmungen und Punkte entstehen.',
          'Voreinstellungen wie Word Wolf und Prisoner’s Dilemma sind eingebaut; eigene Szenarien schreiben Sie in einem visuellen Editor oder in YAML.',
          'Eine kuratierte Galerie geteilter Szenarien wird beim Öffnen aus GitHub-gehosteten Inhalten geladen.',
          'Die App ist kostenlos ohne In-App-Käufe, der Quellcode liegt unter der MIT-Lizenz auf GitHub.',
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
        label: 'Vor der Installation von Pastura',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Pastura?',
        anchor: 'what-is-pastura',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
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
            text: 'Pastura ist eine kostenlose iPhone-App, die laut Hersteller KI-Agenten mit einem lokalen Modell auf dem Telefon durch Szenarien führt, die Sie schreiben.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, laden einmal ein Modell herunter, wählen oder schreiben ein Szenario und sehen zu; laut Hersteller verlassen nur der Modell-Download und die Abfrage der Szenario-Galerie das Telefon.',
          },
        ],
        items: [
          'Pflege: Die App-Store-Version 1.3 stammt vom 28. September 2026, 89 Tage vor dieser Prüfung; die erste Version erschien am 23. Juli 2026. Die 90-Tage-Warnung ist noch nicht aktiv.',
          'Gerät: iPhone 15 Pro oder neuer mit iOS 18 oder höher; ältere iPhones sind laut Hersteller nicht vorgesehen.',
          'Modell: Gemma 4 E2B oder Qwen 3 4B, laut Website je rund 3 GB, beim ersten Start von Hugging Face geladen.',
          'Hersteller: ein einzelner Entwickler; die Datenschutzerklärung nennt weder Adresse noch Land, daher wird kein Firmensitz angezeigt.',
          'Grundlage: App-Store-Eintrag, Website, Datenschutzerklärung und GitHub-Repository, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Pastura weder installiert noch ausgeführt oder gemessen. Aussagen zu Datenschutz, Tempo und Offline-Betrieb unten stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Pastura',
        content: '**Pastura braucht ein aktuelles iPhone und einen Modell-Download von rund 3 GB, und mit den Agenten sprechen können Sie nicht.**',
        items: [
          'Was der Store-Text nicht voranstellt: Laut [FAQ auf pastura.app](https://pastura.app/) läuft die App nur auf dem iPhone 15 Pro oder neuer mit iOS 18 oder höher, und der erste Download umfasst rund 3 GB.',
          'Bekannte Grenze: Der Hersteller nennt selbst etwa 9 bis 16 Token pro Sekunde mit Gemma 4 E2B auf einem iPhone 16e und sagt, bei längeren Sitzungen sei etwas Wärme unvermeidlich.',
          'Vorsicht: Laut [Datenschutzerklärung](https://pastura.app/legal/privacy-policy/) können künftige Versionen optionale Cloud-Funktionen bekommen, wobei die Erklärung vorher angepasst wird. Der Store nennt leichte reife Themen und Kraftausdrücke (ab 12); prüfen Sie die Altersfreigabe für die nutzende Person.',
          'Alternativen: [Private Mind](/de/power-local-llm/private-mind-review) oder [KernelAI](/de/power-local-llm/kernelai-review) zum Chatten auf dem Telefon, [CAMEL](/de/power-local-llm/camel-review) oder [CrewAI](/de/power-local-llm/crewai-review) für Multi-Agenten-Arbeit auf dem Computer.',
          'Was diese Seite ergänzt: Geräte- und Download-Anforderungen, die zwei ausgehenden Anfragen und das Versionsdatum an einem Ort.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat Pastura weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'Was ist Pastura?',
        content: [
          '**Pastura ist eine iPhone-App, die mehrere KI-Agenten durch ein Szenario führt und laut Hersteller die gesamte Inferenz mit einem lokalen Modell auf dem Telefon erledigt.** Der Hersteller nennt das „AIgazing“: Sie sehen, was die Agenten sagen, denken, abstimmen und erzielen, und Sie können nicht mitmachen, weil die Agenten sonst auf Sie reagieren.',
          'Verkauft wird die App im [App Store](https://apps.apple.com/de/app/pastura-local-llms-simulator/id6788409688) von einem einzelnen Entwickler und auf [pastura.app](https://pastura.app) beschrieben; der Quellcode liegt auf [GitHub](https://github.com/tyabu12/pastura). Ein Szenario ist eine YAML-Datei mit Personas und Phasen; laut [Szenario-Leitfaden](https://pastura.app/docs/scenario/) lässt es sich auch im visuellen Editor bauen. Durchläufe lassen sich als Markdown exportieren.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Pastura wird aus dem App Store installiert; der Quellcode ist zusätzlich auf GitHub veröffentlicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'iPhone',
            'So erhalten Sie sie': '[App-Store-Eintrag](https://apps.apple.com/de/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[pastura.app](https://pastura.app)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie sie': '[GitHub-Repository](https://github.com/tyabu12/pastura)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            Option: 'Preis im US-App-Store',
            'So erhalten Sie sie': 'Kostenlos, laut Hersteller ohne In-App-Käufe',
          },
        ],
        note: 'Geprüfte Version: 1.3, laut App-Store-Abfrage vom 28. September 2026; das ist zum Zeitpunkt der Prüfung das letzte Update des Herstellers. Die App selbst ist laut Eintrag rund 24 MB groß; das Modell ist ein separater Download. Die Geräteliste des Stores nennt auch neuere iPad-Modelle, die Website spricht nur von iPhones.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Pastura braucht iOS 18.0 oder neuer und laut Hersteller ein iPhone 15 Pro oder neuer mit rund 6,5 GB Speicher.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'iOS 18.0 oder neuer',
          },
          {
            Punkt: 'Gerät',
            'Was die Quellen sagen': 'iPhone 15 Pro oder neuer; iPhone 15 und älter nicht vorgesehen',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Rund 6,5 GB RAM für die Modelle auf dem Gerät',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'Gemma 4 E2B oder Qwen 3 4B, laut Website je rund 3 GB',
          },
          {
            Punkt: 'Netzwerk',
            'Was die Quellen sagen': 'WLAN für den ersten Modell-Download empfohlen',
          },
          {
            Punkt: 'Sprachen',
            'Was die Quellen sagen': 'Englisch und Japanisch laut Store-Eintrag',
          },
        ],
        note: 'Der Hersteller maß rund 9 bis 16 Token pro Sekunde auf einem iPhone 16e; das Tempo auf Ihrem iPhone ist unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus dem Eintrag, der Website oder dem Repository; nichts davon wurde getestet.**',
        ],
        items: [
          '**Eingebaute Szenarien.** Voreinstellungen wie Word Wolf, Prisoner’s Dilemma, Bokete und Score Race laut Szenario-Leitfaden.',
          '**Eigene Szenarien.** Ein visueller Editor für Namen, Personas, Phasen und Gewinnbedingungen oder YAML für volle Kontrolle.',
          '**Austauschbare Modelle.** Heute Gemma 4 E2B und Qwen 3 4B; weitere Modelle sind laut Hersteller unterwegs.',
          '**Geteilte Szenarien.** Eine kuratierte Galerie, vorerst offizielle Auswahl, mit Import per Fingertipp.',
          '**Live-Ansicht.** Rede, innere Stimme, Abstimmungen und Punkte erscheinen in Echtzeit, mit Anzeige der Token pro Sekunde.',
          '**Export.** Jeder Durchlauf lässt sich als Markdown exportieren.',
          '**Wärmesteuerung.** Laut Website beobachtet die App den Wärmezustand und drosselt die Inferenz, wenn das Telefon warm wird.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung (gültig ab 25. April 2026) erhebt Pastura keine personenbezogenen Daten, hat kein Kontosystem und enthält keine Analyse-, Werbe- oder Absturzberichts-SDKs von Dritten.** Das Datenschutzetikett im App Store lautet „Daten nicht erhoben“, und laut Erklärung laufen alle Simulationen mit llama.cpp auf dem Gerät.',
          'Die Erklärung nennt zwei ausgehende Anfragen: Beim Öffnen der geteilten Szenarien wird ein Index aus GitHub-gehosteten Inhalten geladen, und beim Installieren oder Wechseln eines Modells wird es von Hugging Face heruntergeladen. Beide Dienste sehen Ihre IP-Adresse und eine übliche User-Agent-Zeichenfolge nach ihren eigenen Richtlinien. Außerdem können künftige Versionen laut Erklärung optionale Cloud-Funktionen bieten; die Erklärung würde vorher um den Anbieter ergänzt, und der Betrieb auf dem Gerät bliebe Standard.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Erklärung nennt die App ab 13, der Store ab 12.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Besitzer eines iPhone 15 Pro oder neuer, die neugierig sind,** wie sich kleine lokale KI-Modelle in Rollen, Abstimmungen oder beim Bluffen verhalten.',
          '**Menschen, die Szenarien schreiben** und dasselbe Szenario mit einem anderen Modell erneut laufen lassen und vergleichen wollen.',
          '**Alle, die eine KI-App auf dem Gerät wollen,** ohne Konto, Werbung oder Abo, und keinen Chat brauchen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo und Akku.** Es gibt nur die eigene Angabe des Herstellers für ein iPhone-Modell; nichts wurde nachgemessen.',
          '**Datenschutzaussagen.** Die Aussagen zu fehlender Datenerhebung und Betrieb auf dem Gerät wurden nicht am Netzwerkverkehr geprüft.',
          '**Modellqualität.** Weder Benchmark noch Beispielausgabe wurde überprüft; der Beispieldurchlauf auf der Website ist die Vorführung des Herstellers.',
          '**Identität des Herstellers.** Verkäufer ist ein einzelner Entwickler; die Erklärung nennt keine Adresse, ein Impressum fanden wir nicht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Private Mind](/de/power-local-llm/private-mind-review)',
            Plattformen: 'iPhone, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Offline-Chat-App mit Dokumentfragen auf dem Gerät',
          },
          {
            App: '[KernelAI](/de/power-local-llm/kernelai-review)',
            Plattformen: 'iPhone, iPad, Android',
            'Preis / Lizenz': 'Kostenlos / Closed Source',
            Hauptunterschied: 'Chat-App, die offene Modelle lädt und auf dem Telefon ausführt',
          },
          {
            App: '[CAMEL](/de/power-local-llm/camel-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Python-Framework für Multi-Agenten-Gesellschaften, für Entwickler',
          },
          {
            App: '[CrewAI](/de/power-local-llm/crewai-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Python-Framework für rollenbasierte Multi-Agenten-Abläufe',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag. Keine wurde gegen Pastura getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche iPhones können Pastura ausführen?',
            a: 'Laut Hersteller das iPhone 15 Pro und neuer mit iOS 18 oder höher, weil die Modelle rund 6,5 GB Speicher brauchen.',
          },
          {
            q: 'Kann ich in Pastura mit den Agenten chatten?',
            a: 'Nein, das ist Absicht. Laut Hersteller ist es eine App zum Beobachten von Agenten, und Mitmachen würde ihr Verhalten verändern.',
          },
          {
            q: 'Sendet Pastura meine Szenarien an einen Server?',
            a: 'Laut Hersteller nein: Alle Simulationen laufen auf dem Gerät. Die zwei genannten ausgehenden Anfragen sind der Modell-Download von Hugging Face und der Index der geteilten Szenarien von GitHub. PromptQuorum hat das nicht überprüft.',
          },
          {
            q: 'Ist Pastura kostenlos?',
            a: 'Ja im US-App-Store: Der Eintrag zeigt Kostenlos, und laut Hersteller gibt es kein Abo und keine In-App-Käufe. Der Quellcode liegt unter der MIT-Lizenz auf GitHub.',
          },
          {
            q: 'Was ist die aktuelle Version von Pastura?',
            a: 'Der App Store führt Version 1.3 vom 28. September 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Pastura ist eine kostenlose iPhone-App, die laut Hersteller KI-Agenten mit einem lokalen Modell auf dem Telefon durch Ihre Szenarien führt und keine Daten erhebt. Dagegen stehen: ein iPhone 15 Pro oder neuer, ein erster Download von rund 3 GB, nur zwei Modelle, kein Chat, und keine der Datenschutz- oder Tempoaussagen wurde hier getestet. Das letzte Update ist 89 Tage alt; prüfen Sie die Version, bevor Sie sich darauf verlassen. Probieren Sie sie auf einem unterstützten iPhone mit WLAN für den Download.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Pastura im App Store](https://apps.apple.com/de/app/pastura-local-llms-simulator/id6788409688) — Version 1.3, Preis, Anforderungen und Versionshinweise, geprüft am 26. Dezember 2026.',
          '[Pastura-Website](https://pastura.app) — Produktübersicht und FAQ, geprüft am 26. Dezember 2026.',
          '[Pastura-Datenschutzerklärung](https://pastura.app/legal/privacy-policy/) — gültig ab 25. April 2026.',
          '[Pastura-Support-Seite](https://pastura.app/support/) — unterstützte Geräte.',
          '[Pastura-Szenario-Leitfaden](https://pastura.app/docs/scenario/) — Szenarioformat und Voreinstellungen.',
          '[Pastura auf GitHub](https://github.com/tyabu12/pastura) — README, Lizenz und Modellliste.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine Open-Source-Offline-Chat-App für iPhone und Android.',
          '[KernelAI-Rezension](/de/power-local-llm/kernelai-review) — eine Chat-App, die offene Modelle auf dem Telefon ausführt.',
          '[CAMEL-Rezension](/de/power-local-llm/camel-review) — ein Multi-Agenten-Framework für Computer.',
          '[CrewAI-Rezension](/de/power-local-llm/crewai-review) — rollenbasierte Multi-Agenten-Abläufe.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Reseña de Pastura: iPhone 15 Pro y 3 GB de descarga',
    seoTitle: 'Reseña de Pastura: iPhone 15 Pro y 3 GB de descarga',
    intro: 'Pastura es una app gratuita para iPhone en la que, según su creador, agentes de IA locales representan escenarios que tú escribes mientras tú solo observas. Esta reseña refleja su ficha de la App Store, su web, su política de privacidad y su repositorio de GitHub, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'Pastura, app gratuita para iPhone para observar agentes de IA locales, exige un iPhone 15 Pro o posterior y una descarga única de unos 3 GB. Modelos.',
    twitterDescription: 'Pastura, app gratuita para iPhone para observar agentes de IA locales, exige un iPhone 15 Pro o posterior y una descarga única de unos 3 GB. Modelos.',
    audience: 'Personas con iPhone que quieren saber qué necesita Pastura, qué modelos de IA locales usa, qué sale del teléfono y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Pastura',
    targetKeywords: [
      'reseña pastura',
      'app pastura',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'simulador multiagente pastura',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura (versión 1.3, actualizada el 28 de septiembre de 2026) es una app gratuita para iPhone que, según su web, exige un iPhone 15 Pro o posterior y una descarga única de unos 3 GB antes de que agentes de IA locales puedan representar tus escenarios.** Tú observas a los agentes; no puedes chatear con ellos. Todo lo descrito aquí es afirmación del creador, porque PromptQuorum no ha probado la app.',
    quickAnswerTop: {
      es: {
        question: '¿Qué iPhone pueden ejecutar Pastura?',
        answer: 'Según el creador, solo el iPhone 15 Pro y posteriores con iOS 18 o superior, porque los modelos en el dispositivo necesitan unos 6.5 GB de memoria. El primer modelo, Gemma 4 E2B o Qwen 3 4B, es una descarga única de unos 3 GB cada uno.',
        bullets: [
          'Pastura es un simulador, no una app de chat: escribes un escenario y ves llegar el habla, la voz interior, los votos y las puntuaciones.',
          'Incluye ajustes predefinidos como Word Wolf y el dilema del prisionero; los tuyos los escribes en un editor visual o en YAML.',
          'Una galería curada de escenarios compartidos se descarga de contenido alojado en GitHub cuando la abres.',
          'La app es gratuita, sin compras dentro de la app, y su código fuente está en GitHub con licencia MIT.',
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
        label: 'Antes de instalar Pastura',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Pastura?',
        anchor: 'what-is-pastura',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'Pastura es una app gratuita para iPhone que, según su creador, ejecuta agentes de IA por escenarios que tú escribes con un modelo local en el teléfono.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, descargas un modelo una vez, eliges o escribes un escenario y observas; según el creador, solo la descarga del modelo y la consulta de la galería de escenarios salen del teléfono.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.3 de la App Store es del 28 de septiembre de 2026, 89 días antes de esta comprobación, y la primera versión salió el 23 de julio de 2026; el aviso de 90 días aún no está activo.',
          'Dispositivo: iPhone 15 Pro o posterior con iOS 18 o superior; los iPhone anteriores quedan fuera, según el creador.',
          'Modelo: Gemma 4 E2B o Qwen 3 4B, unos 3 GB cada uno según la web, descargado de Hugging Face en el primer uso.',
          'Creador: un desarrollador individual; la política de privacidad no da dirección ni país, así que no se muestra sede.',
          'Base: ficha de la App Store, web, política de privacidad y repositorio de GitHub, leídos el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Pastura. Las afirmaciones de privacidad, velocidad y uso sin conexión de abajo son del creador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Pastura',
        content: '**Pastura exige un iPhone reciente y una descarga de modelo de unos 3 GB, y no permite hablar con los agentes.**',
        items: [
          'Lo que el texto de la tienda no pone primero: según las [preguntas frecuentes de pastura.app](https://pastura.app/), solo funciona en el iPhone 15 Pro o posterior con iOS 18 o superior, y la primera descarga es de unos 3 GB.',
          'Límite conocido: la cifra del propio creador es de unos 9 a 16 tokens por segundo con Gemma 4 E2B en un iPhone 16e, y dice que en sesiones largas es inevitable algo de calor.',
          'Ten cuidado: según la [política de privacidad](https://pastura.app/legal/privacy-policy/), futuras versiones podrían añadir funciones opcionales en la nube, y la política se revisaría antes. La tienda indica temas maduros leves y lenguaje soez (12+), así que revisa la edad de quien la use.',
          'Alternativas: [Private Mind](/es/power-local-llm/private-mind-review) o [KernelAI](/es/power-local-llm/kernelai-review) para chatear en el teléfono, [CAMEL](/es/power-local-llm/camel-review) o [CrewAI](/es/power-local-llm/crewai-review) para trabajo multiagente en un ordenador.',
          'Lo que añade esta página: los requisitos de dispositivo y descarga, las dos solicitudes salientes y la fecha de versión en un solo lugar.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado Pastura.',
      },
      overview: {
        id: 'what-is-pastura',
        title: '¿Qué es Pastura?',
        content: [
          '**Pastura es una app para iPhone que hace correr a varios agentes de IA por un escenario y, según su creador, hace toda la inferencia con un modelo local en el teléfono.** El creador lo llama «AIgazing»: ves lo que los agentes dicen, piensan, votan y puntúan, y no puedes unirte, porque entonces los agentes reaccionan a ti.',
          'Se vende en la [App Store](https://apps.apple.com/es/app/pastura-local-llms-simulator/id6788409688) por un desarrollador individual y se describe en [pastura.app](https://pastura.app); el código fuente está en [GitHub](https://github.com/tyabu12/pastura). Un escenario es un archivo YAML con personajes y fases, y la [guía de escenarios](https://pastura.app/docs/scenario/) dice que también puedes crearlo en un editor visual. Las ejecuciones se pueden exportar como Markdown.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Pastura se instala desde la App Store; el código fuente también está publicado en GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'iPhone',
            'Cómo conseguirla': '[Ficha de la App Store](https://apps.apple.com/es/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[pastura.app](https://pastura.app)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirla': '[Repositorio de GitHub](https://github.com/tyabu12/pastura)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            'Opción': 'Precio en la App Store de EE. UU.',
            'Cómo conseguirla': 'Gratis, sin compras dentro de la app según el creador',
          },
        ],
        note: 'Versión revisada: 1.3, del 28 de septiembre de 2026 según la consulta a la App Store, que es la última actualización del creador en el momento de la comprobación. La app pesa unos 24 MB según la ficha; el modelo es una descarga aparte. La lista de dispositivos de la tienda también nombra iPad recientes, mientras que la web solo habla de iPhone.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Pastura necesita iOS 18.0 o posterior y, según el creador, un iPhone 15 Pro o posterior con unos 6.5 GB de memoria.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'iOS 18.0 o posterior',
          },
          {
            Elemento: 'Dispositivo',
            'Qué dicen las fuentes': 'iPhone 15 Pro o posterior; iPhone 15 y anteriores quedan fuera',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': 'Unos 6.5 GB de RAM para los modelos en el dispositivo',
          },
          {
            Elemento: 'Modelos',
            'Qué dicen las fuentes': 'Gemma 4 E2B o Qwen 3 4B, unos 3 GB cada uno según la web',
          },
          {
            Elemento: 'Red',
            'Qué dicen las fuentes': 'Se recomienda Wi-Fi para la primera descarga del modelo',
          },
          {
            Elemento: 'Idiomas',
            'Qué dicen las fuentes': 'Inglés y japonés según la ficha de la tienda',
          },
        ],
        note: 'El creador midió unos 9 a 16 tokens por segundo en un iPhone 16e; se desconoce la velocidad en tu iPhone.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la ficha, la web o el repositorio; nada se ha probado.**',
        ],
        items: [
          '**Escenarios incluidos.** Ajustes como Word Wolf, el dilema del prisionero, Bokete y Score Race, según la guía de escenarios.',
          '**Tus propios escenarios.** Un editor visual para nombres, personajes, fases y condiciones de victoria, o YAML para control total.',
          '**Modelos intercambiables.** Hoy Gemma 4 E2B y Qwen 3 4B; el creador dice que vendrán más modelos.',
          '**Escenarios compartidos.** Una galería curada, por ahora selecciones oficiales, con importación en un toque.',
          '**Vista en vivo.** El habla, la voz interior, los votos y las puntuaciones aparecen en tiempo real, con indicador de tokens por segundo.',
          '**Exportación.** Cualquier ejecución se puede exportar como Markdown.',
          '**Control térmico.** Según la web, la app vigila el estado térmico y frena la inferencia cuando el teléfono se calienta.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad, vigente desde el 25 de abril de 2026, Pastura no recoge datos personales, no tiene sistema de cuentas y no incluye SDK de terceros de analítica, publicidad ni informes de fallos.** La etiqueta de privacidad de la App Store dice «Datos no recopilados», y la política afirma que todas las simulaciones se ejecutan en el dispositivo con llama.cpp.',
          'La política nombra dos solicitudes salientes: al abrir los escenarios compartidos se descarga un índice de contenido alojado en GitHub, y al instalar o cambiar un modelo se descarga de Hugging Face. Ambos servicios ven tu dirección IP y una cadena User-Agent estándar según sus propias políticas. La política añade que futuras versiones podrían ofrecer funciones opcionales en la nube, que se revisaría para nombrar al proveedor antes de lanzarlas y que el uso en el dispositivo seguiría siendo el predeterminado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red. La política habla de 13+, mientras que la tienda indica 12+.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes tienen un iPhone 15 Pro o posterior y sienten curiosidad** por cómo se comportan los modelos de IA locales pequeños al representar papeles, votar o farolear.',
          '**Quienes escriben escenarios** y quieren repetir el mismo con otro modelo y comparar.',
          '**Quien quiere una app de IA en el dispositivo** sin cuenta, anuncios ni suscripción, y no necesita un chat.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y batería.** Solo existe la cifra del propio creador para un modelo de iPhone; nada se reprodujo.',
          '**Afirmaciones de privacidad.** Que no se recojan datos y que todo ocurra en el dispositivo no se comprobó con el tráfico de red.',
          '**Calidad del modelo.** No se verificó ningún benchmark ni salida de ejemplo; la ejecución de muestra de la web es la demostración del creador.',
          '**Identidad del creador.** El vendedor es un desarrollador individual; la política no da dirección y no encontramos aviso legal.',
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
            App: '[Private Mind](/es/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de chat sin conexión con preguntas sobre documentos en el dispositivo',
          },
          {
            App: '[KernelAI](/es/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Precio / licencia': 'Gratis / código cerrado',
            'Diferencia clave': 'App de chat que descarga modelos abiertos y los ejecuta en el teléfono',
          },
          {
            App: '[CAMEL](/es/power-local-llm/camel-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Framework de Python para sociedades multiagente, para desarrolladores',
          },
          {
            App: '[CrewAI](/es/power-local-llm/crewai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Framework de Python para flujos multiagente por roles',
          },
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a Pastura.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué iPhone pueden ejecutar Pastura?',
            a: 'Según el creador, el iPhone 15 Pro y posteriores con iOS 18 o superior, porque los modelos necesitan unos 6.5 GB de memoria.',
          },
          {
            q: '¿Puedo chatear con los agentes en Pastura?',
            a: 'No, es a propósito. Según el creador, es una app para observar agentes, y participar cambiaría su comportamiento.',
          },
          {
            q: '¿Pastura envía mis escenarios a un servidor?',
            a: 'Según el creador, no: todas las simulaciones se ejecutan en el dispositivo. Las dos solicitudes salientes que nombra son la descarga del modelo desde Hugging Face y el índice de escenarios compartidos desde GitHub. PromptQuorum no lo ha verificado.',
          },
          {
            q: '¿Es gratuita Pastura?',
            a: 'Sí en la App Store de EE. UU.: la ficha muestra Gratis, y el creador dice que no hay suscripción ni compras dentro de la app. El código fuente está en GitHub con licencia MIT.',
          },
          {
            q: '¿Cuál es la última versión de Pastura?',
            a: 'La App Store indica la versión 1.3, del 28 de septiembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Pastura es una app gratuita para iPhone que, según su creador, ejecuta agentes de IA por escenarios que tú escribes con un modelo local en el teléfono y no recoge datos. En contra: exige un iPhone 15 Pro o posterior y una primera descarga de unos 3 GB, ofrece dos modelos, no permite chatear, y ninguna de sus afirmaciones de privacidad o velocidad se probó aquí. La última actualización tiene 89 días, así que comprueba la versión antes de fiarte. Pruébala en un iPhone compatible con Wi-Fi para la descarga.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Pastura en la App Store](https://apps.apple.com/es/app/pastura-local-llms-simulator/id6788409688) — versión 1.3, precio, requisitos y notas de versión, comprobado el 26 de diciembre de 2026.',
          '[Web de Pastura](https://pastura.app) — resumen del producto y preguntas frecuentes, comprobado el 26 de diciembre de 2026.',
          '[Política de privacidad de Pastura](https://pastura.app/legal/privacy-policy/) — vigente desde el 25 de abril de 2026.',
          '[Página de soporte de Pastura](https://pastura.app/support/) — dispositivos compatibles.',
          '[Guía de escenarios de Pastura](https://pastura.app/docs/scenario/) — formato de escenario y ajustes predefinidos.',
          '[Pastura en GitHub](https://github.com/tyabu12/pastura) — README, licencia y lista de modelos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión y de código abierto para iPhone y Android.',
          '[Reseña de KernelAI](/es/power-local-llm/kernelai-review) — una app de chat que ejecuta modelos abiertos en el teléfono.',
          '[Reseña de CAMEL](/es/power-local-llm/camel-review) — un framework multiagente para ordenadores.',
          '[Reseña de CrewAI](/es/power-local-llm/crewai-review) — flujos multiagente por roles.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Avis Pastura : iPhone 15 Pro et 3 Go à télécharger',
    seoTitle: 'Avis Pastura : iPhone 15 Pro et 3 Go à télécharger',
    intro: 'Pastura est une app gratuite pour iPhone où, selon son créateur, des agents d’IA locale jouent des scénarios que vous écrivez pendant que vous ne faites qu’observer. Cet avis reflète sa fiche App Store, son site, sa politique de confidentialité et son dépôt GitHub, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'Pastura, app gratuite pour iPhone qui fait observer des agents d’IA locale, exige un iPhone 15 Pro ou plus récent et un téléchargement d’environ 3 Go.',
    twitterDescription: 'Pastura, app gratuite pour iPhone qui fait observer des agents d’IA locale, exige un iPhone 15 Pro ou plus récent et un téléchargement d’environ 3 Go.',
    audience: 'Les possesseurs d’iPhone qui veulent savoir ce qu’exige Pastura, quels modèles d’IA locale elle utilise, ce qui quitte le téléphone et ce que les sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Pastura',
    targetKeywords: [
      'avis pastura',
      'app pastura',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'simulateur multi-agents pastura',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura (version 1.3, mise à jour le 28 septembre 2026) est une app gratuite pour iPhone qui, selon son site, exige un iPhone 15 Pro ou plus récent et un téléchargement unique d’environ 3 Go avant que des agents d’IA locale puissent jouer vos scénarios.** Vous observez les agents ; vous ne pouvez pas discuter avec eux. Tout ce qui est décrit ici est la déclaration du créateur, car PromptQuorum n’a pas testé l’app.',
    quickAnswerTop: {
      fr: {
        question: 'Quels iPhone peuvent exécuter Pastura ?',
        answer: 'Selon le créateur, seulement l’iPhone 15 Pro et les modèles plus récents sous iOS 18 ou version ultérieure, car les modèles sur l’appareil demandent environ 6,5 Go de mémoire. Le premier modèle, Gemma 4 E2B ou Qwen 3 4B, est un téléchargement unique d’environ 3 Go chacun.',
        bullets: [
          'Pastura est un simulateur, pas une app de discussion : vous écrivez un scénario et voyez arriver les paroles, la voix intérieure, les votes et les scores.',
          'Des préréglages comme Word Wolf et le dilemme du prisonnier sont intégrés ; les vôtres s’écrivent dans un éditeur visuel ou en YAML.',
          'Une galerie choisie de scénarios partagés est récupérée depuis du contenu hébergé sur GitHub quand vous l’ouvrez.',
          'L’app est gratuite, sans achat intégré, et son code source est sur GitHub sous licence MIT.',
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
        label: 'Avant d’installer Pastura',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Pastura ?',
        anchor: 'what-is-pastura',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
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
        label: 'Lectures associées',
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
            text: 'Pastura est une app gratuite pour iPhone qui, selon son créateur, fait jouer à des agents d’IA des scénarios que vous écrivez avec un modèle local sur le téléphone.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l’app, téléchargez un modèle une fois, choisissez ou écrivez un scénario et observez ; selon le créateur, seuls le téléchargement du modèle et la requête de la galerie de scénarios quittent le téléphone.',
          },
        ],
        items: [
          'Maintenance : la version 1.3 de l’App Store date du 28 septembre 2026, soit 89 jours avant cette vérification, et la première version est sortie le 23 juillet 2026 ; l’alerte des 90 jours n’est pas encore active.',
          'Appareil : iPhone 15 Pro ou plus récent sous iOS 18 ou ultérieur ; les iPhone plus anciens sont exclus, selon le créateur.',
          'Modèle : Gemma 4 E2B ou Qwen 3 4B, environ 3 Go chacun selon le site, téléchargé depuis Hugging Face au premier lancement.',
          'Créateur : un développeur individuel ; la politique de confidentialité ne donne ni adresse ni pays, donc aucun siège n’est affiché.',
          'Base : fiche App Store, site, politique de confidentialité et dépôt GitHub, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Pastura. Les déclarations de confidentialité, de vitesse et de fonctionnement hors ligne ci-dessous sont celles du créateur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Pastura',
        content: '**Pastura exige un iPhone récent et un téléchargement de modèle d’environ 3 Go, et elle ne permet pas de parler aux agents.**',
        items: [
          'Ce que le texte du store ne met pas en avant : selon la [FAQ de pastura.app](https://pastura.app/), seul l’iPhone 15 Pro ou plus récent sous iOS 18 ou ultérieur peut l’exécuter, et le premier téléchargement fait environ 3 Go.',
          'Limite connue : le chiffre du créateur lui-même est d’environ 9 à 16 jetons par seconde avec Gemma 4 E2B sur un iPhone 16e, et il dit qu’une certaine chaleur est inévitable lors de longues sessions.',
          'À surveiller : selon la [politique de confidentialité](https://pastura.app/legal/privacy-policy/), de futures versions pourraient ajouter des fonctions cloud facultatives, la politique étant alors révisée d’abord. Le store signale des thèmes matures légers et des grossièretés (12+) : vérifiez l’âge de la personne qui l’utilise.',
          'Alternatives : [Private Mind](/fr/power-local-llm/private-mind-review) ou [KernelAI](/fr/power-local-llm/kernelai-review) pour discuter sur le téléphone, [CAMEL](/fr/power-local-llm/camel-review) ou [CrewAI](/fr/power-local-llm/crewai-review) pour du multi-agents sur ordinateur.',
          'Ce que cette page ajoute : les exigences d’appareil et de téléchargement, les deux requêtes sortantes et la date de version au même endroit.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé Pastura.',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'Qu’est-ce que Pastura ?',
        content: [
          '**Pastura est une app pour iPhone qui fait évoluer plusieurs agents d’IA dans un scénario et, selon son créateur, réalise toute l’inférence avec un modèle local sur le téléphone.** Le créateur appelle cela « AIgazing » : vous regardez ce que les agents disent, pensent, votent et marquent, et vous ne pouvez pas participer, car les agents réagiraient alors à vous.',
          'Elle est vendue sur l’[App Store](https://apps.apple.com/fr/app/pastura-local-llms-simulator/id6788409688) par un développeur individuel et décrite sur [pastura.app](https://pastura.app) ; le code source est sur [GitHub](https://github.com/tyabu12/pastura). Un scénario est un fichier YAML avec des personas et des phases, et le [guide des scénarios](https://pastura.app/docs/scenario/) indique qu’on peut aussi le construire dans un éditeur visuel. Les exécutions peuvent être exportées en Markdown.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Pastura s’installe depuis l’App Store ; le code source est aussi publié sur GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'iPhone',
            'Comment l’obtenir': '[Fiche App Store](https://apps.apple.com/fr/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[pastura.app](https://pastura.app)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/tyabu12/pastura)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            Option: 'Prix sur l’App Store américain',
            'Comment l’obtenir': 'Gratuit, sans achat intégré selon le créateur',
          },
        ],
        note: 'Version examinée : 1.3, datée du 28 septembre 2026 d’après la requête App Store, soit la dernière mise à jour du créateur au moment de la vérification. L’app elle-même fait environ 24 Mo selon la fiche ; le modèle est un téléchargement séparé. La liste d’appareils du store cite aussi des iPad récents, alors que le site ne parle que d’iPhone.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Pastura demande iOS 18.0 ou ultérieur et, selon le créateur, un iPhone 15 Pro ou plus récent avec environ 6,5 Go de mémoire.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'iOS 18.0 ou ultérieur',
          },
          {
            'Élément': 'Appareil',
            'Ce que disent les sources': 'iPhone 15 Pro ou plus récent ; iPhone 15 et antérieurs exclus',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Environ 6,5 Go de RAM pour les modèles sur l’appareil',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Gemma 4 E2B ou Qwen 3 4B, environ 3 Go chacun selon le site',
          },
          {
            'Élément': 'Réseau',
            'Ce que disent les sources': 'Wi-Fi recommandé pour le premier téléchargement du modèle',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': 'Anglais et japonais selon la fiche du store',
          },
        ],
        note: 'Le créateur a mesuré environ 9 à 16 jetons par seconde sur un iPhone 16e ; la vitesse sur votre iPhone est inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient de la fiche, du site ou du dépôt ; rien n’a été testé.**',
        ],
        items: [
          '**Scénarios intégrés.** Des préréglages comme Word Wolf, le dilemme du prisonnier, Bokete et Score Race, d’après le guide des scénarios.',
          '**Vos propres scénarios.** Un éditeur visuel pour les noms, personas, phases et conditions de victoire, ou du YAML pour un contrôle total.',
          '**Modèles interchangeables.** Aujourd’hui Gemma 4 E2B et Qwen 3 4B ; le créateur annonce d’autres modèles.',
          '**Scénarios partagés.** Une galerie choisie, pour l’instant des sélections officielles, avec import d’une pression.',
          '**Vue en direct.** Paroles, voix intérieure, votes et scores apparaissent en temps réel, avec un affichage des jetons par seconde.',
          '**Export.** Toute exécution peut être exportée en Markdown.',
          '**Gestion thermique.** Selon le site, l’app surveille l’état thermique et ralentit l’inférence quand le téléphone chauffe.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité, en vigueur depuis le 25 avril 2026, Pastura ne collecte aucune donnée personnelle, n’a pas de système de compte et n’embarque aucun SDK tiers d’analyse, de publicité ou de rapport de plantage.** L’étiquette de confidentialité de l’App Store indique « Données non collectées », et la politique affirme que toutes les simulations s’exécutent sur l’appareil avec llama.cpp.',
          'La politique cite deux requêtes sortantes : l’ouverture des scénarios partagés récupère un index depuis du contenu hébergé sur GitHub, et l’installation ou le changement d’un modèle le télécharge depuis Hugging Face. Ces deux services voient votre adresse IP et une chaîne User-Agent standard selon leurs propres politiques. La politique ajoute que de futures versions pourraient proposer des fonctions cloud facultatives, qu’elle serait révisée pour nommer le fournisseur avant leur lancement, et que l’exécution sur l’appareil resterait la valeur par défaut.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du créateur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau. La politique indique 13+, alors que le store indique 12+.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les possesseurs d’un iPhone 15 Pro ou plus récent, curieux** de voir comment de petits modèles d’IA locale se comportent quand ils jouent des rôles, votent ou bluffent.',
          '**Ceux qui écrivent des scénarios** et veulent relancer le même avec un autre modèle pour comparer.',
          '**Ceux qui veulent une app d’IA sur l’appareil** sans compte, publicité ni abonnement, et qui n’ont pas besoin de discuter.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse et batterie.** Seul existe le chiffre du créateur pour un modèle d’iPhone ; rien n’a été reproduit.',
          '**Déclarations de confidentialité.** L’absence de collecte et le fonctionnement sur l’appareil n’ont pas été vérifiés sur le trafic réseau.',
          '**Qualité du modèle.** Aucun benchmark ni exemple de sortie n’a été vérifié ; l’exécution d’exemple du site est la démonstration du créateur.',
          '**Identité du créateur.** Le vendeur est un développeur individuel ; la politique ne donne pas d’adresse et nous n’avons trouvé aucune mention légale.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            App: '[Private Mind](/fr/power-local-llm/private-mind-review)',
            Plateformes: 'iPhone, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'App de discussion hors ligne avec questions sur documents sur l’appareil',
          },
          {
            App: '[KernelAI](/fr/power-local-llm/kernelai-review)',
            Plateformes: 'iPhone, iPad, Android',
            'Prix / licence': 'Gratuit / code fermé',
            'Différence clé': 'App de discussion qui télécharge des modèles ouverts et les exécute sur le téléphone',
          },
          {
            App: '[CAMEL](/fr/power-local-llm/camel-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Framework Python pour sociétés multi-agents, pour développeurs',
          },
          {
            App: '[CrewAI](/fr/power-local-llm/crewai-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Framework Python pour flux multi-agents par rôles',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque app. Aucune n’a été testée face à Pastura.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quels iPhone peuvent exécuter Pastura ?',
            a: 'Selon le créateur, l’iPhone 15 Pro et les modèles plus récents sous iOS 18 ou ultérieur, car les modèles demandent environ 6,5 Go de mémoire.',
          },
          {
            q: 'Puis-je discuter avec les agents dans Pastura ?',
            a: 'Non, c’est voulu. Selon le créateur, c’est une app pour observer des agents, et participer changerait leur comportement.',
          },
          {
            q: 'Pastura envoie-t-elle mes scénarios à un serveur ?',
            a: 'Selon le créateur, non : toutes les simulations s’exécutent sur l’appareil. Les deux requêtes sortantes qu’il cite sont le téléchargement du modèle depuis Hugging Face et l’index des scénarios partagés depuis GitHub. PromptQuorum ne l’a pas vérifié.',
          },
          {
            q: 'Pastura est-elle gratuite ?',
            a: 'Oui sur l’App Store américain : la fiche affiche Gratuit, et le créateur dit qu’il n’y a ni abonnement ni achat intégré. Le code source est sur GitHub sous licence MIT.',
          },
          {
            q: 'Quelle est la dernière version de Pastura ?',
            a: 'L’App Store indique la version 1.3, datée du 28 septembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Pastura est une app gratuite pour iPhone qui, selon son créateur, fait jouer à des agents d’IA vos scénarios avec un modèle local sur le téléphone et ne collecte aucune donnée. En face : un iPhone 15 Pro ou plus récent, un premier téléchargement d’environ 3 Go, deux modèles, aucune discussion possible, et aucune de ses déclarations de confidentialité ou de vitesse n’a été testée ici. La dernière mise à jour date de 89 jours : vérifiez la version avant de vous y fier. Essayez-la sur un iPhone compatible, avec le Wi-Fi pour le téléchargement.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Pastura sur l’App Store](https://apps.apple.com/fr/app/pastura-local-llms-simulator/id6788409688) — version 1.3, prix, exigences et notes de version, vérifiés le 26 décembre 2026.',
          '[Site de Pastura](https://pastura.app) — présentation du produit et FAQ, vérifiées le 26 décembre 2026.',
          '[Politique de confidentialité de Pastura](https://pastura.app/legal/privacy-policy/) — en vigueur depuis le 25 avril 2026.',
          '[Page d’assistance de Pastura](https://pastura.app/support/) — appareils pris en charge.',
          '[Guide des scénarios de Pastura](https://pastura.app/docs/scenario/) — format des scénarios et préréglages.',
          '[Pastura sur GitHub](https://github.com/tyabu12/pastura) — README, licence et liste des modèles.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une app de discussion hors ligne open source pour iPhone et Android.',
          '[Avis KernelAI](/fr/power-local-llm/kernelai-review) — une app de discussion qui exécute des modèles ouverts sur le téléphone.',
          '[Avis CAMEL](/fr/power-local-llm/camel-review) — un framework multi-agents pour ordinateurs.',
          '[Avis CrewAI](/fr/power-local-llm/crewai-review) — des flux multi-agents par rôles.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Pastura レビュー：iPhone 15 Pro と約3 GBのDL',
    seoTitle: 'Pastura レビュー：iPhone 15 Pro と約3 GBのDL',
    intro: 'Pastura は、開発者によると、自分で書いたシナリオをローカルAIのエージェントが演じ、ユーザーは見るだけという無料のiPhoneアプリです。このレビューは2026年12月26日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシー、GitHubリポジトリに基づきます。PromptQuorumはインストールも実行もしていません。',
    metaDescription: '無料のiPhoneアプリ Pastura はローカルAIエージェントを眺めるアプリ。iPhone 15 Pro以降と初回約3 GBのダウンロードが必要。モデル、データの流れ、制限を解説。',
    twitterDescription: '無料のiPhoneアプリ Pastura はローカルAIエージェントを眺めるアプリ。iPhone 15 Pro以降と初回約3 GBのダウンロードが必要。モデル、データの流れ、制限を解説。',
    audience: 'Pastura に何が必要か、どのローカルAIモデルを使うか、何が端末の外に出るか、情報源が確認していない点は何かを知りたいiPhoneユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pastura レビュー',
    targetKeywords: [
      'pastura レビュー',
      'pastura アプリ',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'pastura マルチエージェント',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura（バージョン1.3、2026年9月28日更新）は、公式サイトによると、ローカルAIのエージェントにシナリオを演じさせるために、iPhone 15 Pro以降と初回約3 GBのダウンロードが必要な無料のiPhoneアプリです。** ユーザーはエージェントを観察するだけで、会話はできません。ここに書いた動作はすべて開発者の説明です。PromptQuorumはこのアプリをテストしていません。',
    quickAnswerTop: {
      ja: {
        question: 'Pastura はどのiPhoneで動きますか？',
        answer: '開発者によると、iOS 18以降のiPhone 15 Pro以降のみです。端末上のモデルに約6.5 GBのメモリが必要なためです。最初のモデル（Gemma 4 E2BまたはQwen 3 4B）は、それぞれ約3 GBを1回だけダウンロードします。',
        bullets: [
          'Pastura はチャットアプリではなくシミュレーターです。シナリオを書くと、発言、心の声、投票、スコアが順に表示されます。',
          'ワードウルフや囚人のジレンマなどのプリセットが入っており、自作はビジュアルエディタまたはYAMLで書けます。',
          '共有シナリオの厳選ギャラリーは、開くときにGitHub上のコンテンツから取得されます。',
          'アプリは無料でアプリ内課金はなく、ソースコードはMITライセンスでGitHubに公開されています。',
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
        label: 'Pastura をインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Pastura とは？',
        anchor: 'what-is-pastura',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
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
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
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
            text: 'Pastura は、開発者によると、自分で書いたシナリオの中でAIエージェントを、端末上のローカルモデルで動かす無料のiPhoneアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れ、モデルを1回ダウンロードし、シナリオを選ぶか書いて見守ります。開発者によると、端末の外に出るのはモデルのダウンロードとシナリオギャラリーの取得だけです。',
          },
        ],
        items: [
          '更新状況：App Storeのバージョン1.3は2026年9月28日付で、今回の確認の89日前です。初回リリースは2026年7月23日で、90日の古さ警告はまだ出ていません。',
          '端末：iOS 18以降のiPhone 15 Pro以降。それより古いiPhoneは、開発者によると対象外です。',
          'モデル：Gemma 4 E2BまたはQwen 3 4B。サイトによるとそれぞれ約3 GBで、初回利用時にHugging Faceから取得します。',
          '開発者：個人開発者です。プライバシーポリシーに住所も国もないため、所在地は表示しません。',
          '根拠：App Storeの掲載情報、公式サイト、プライバシーポリシー、GitHubリポジトリ（2026年12月26日確認）。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはPasturaをインストール、実行、計測していません。以下のプライバシー、速度、オフラインに関する記述は開発者の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Pastura をインストールする前に',
        content: '**Pastura には新しめのiPhoneと約3 GBのモデルダウンロードが必要で、エージェントと会話することはできません。**',
        items: [
          'ストアの説明が前面に出していない点：[pastura.appのFAQ](https://pastura.app/ja/)によると、動くのはiOS 18以降のiPhone 15 Pro以降だけで、最初のダウンロードは約3 GBです。',
          '既知の制限：開発者自身の数値は、iPhone 16eでGemma 4 E2Bを使って毎秒およそ9〜16トークンです。長時間の利用では多少の発熱は避けられないとも述べています。',
          '注意点：[プライバシーポリシー](https://pastura.app/ja/legal/privacy-policy/)によると、将来のバージョンでオプションのクラウド機能が追加される可能性があり、その場合は先にポリシーが改訂されます。ストアには軽度の成人向けテーマと不適切な表現の注記（12+）があるため、使う人の年齢を確認してください。',
          '代替：スマホで会話するなら[Private Mind](/ja/power-local-llm/private-mind-review)や[KernelAI](/ja/power-local-llm/kernelai-review)、パソコンでのマルチエージェントなら[CAMEL](/ja/power-local-llm/camel-review)や[CrewAI](/ja/power-local-llm/crewai-review)。',
          'このページの追加点：端末とダウンロードの要件、外部への2種類の通信、バージョンの日付を1か所にまとめています。',
        ],
        note: '2026年12月26日確認。PromptQuorumはPasturaをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'Pastura とは？',
        content: [
          '**Pastura は、複数のAIエージェントにシナリオを演じさせるiPhoneアプリで、開発者によると推論はすべて端末上のローカルモデルで行います。** 開発者はこれを「AIgazing（AI観測）」と呼び、エージェントの発言、思考、投票、得点を眺めるだけで、参加はできません。参加するとエージェントがユーザーに反応し始めるためです。',
          '[App Store](https://apps.apple.com/jp/app/pastura-local-llms-simulator/id6788409688)で個人開発者が販売し、[pastura.app](https://pastura.app/ja/)で説明されています。ソースコードは[GitHub](https://github.com/tyabu12/pastura)にあります。シナリオはペルソナとフェーズを持つYAMLファイルで、[シナリオガイド](https://pastura.app/ja/docs/scenario/)によるとビジュアルエディタでも作れます。実行結果はMarkdownで書き出せます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Pastura はApp Storeからインストールします。ソースコードはGitHubでも公開されています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'iPhone',
            '入手方法': '[App Storeの掲載ページ](https://apps.apple.com/jp/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[pastura.app](https://pastura.app/ja/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHubリポジトリ](https://github.com/tyabu12/pastura)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[pastura.app/ja/legal/privacy-policy](https://pastura.app/ja/legal/privacy-policy/)',
          },
          {
            '項目': '米国App Storeの価格',
            '入手方法': '開発者によると無料、アプリ内課金なし',
          },
        ],
        note: '確認したバージョン：1.3。App Storeの照会では2026年9月28日付で、確認時点での開発元の最新アップデートです。アプリ本体は掲載情報で約24 MBで、モデルは別ダウンロードです。ストアの対応端末一覧には新しいiPadも含まれますが、公式サイトはiPhoneのみを説明しています。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Pastura にはiOS 18.0以降が必要で、開発者によるとメモリ約6.5 GBのiPhone 15 Pro以降が対象です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'iOS 18.0以降',
          },
          {
            '項目': '端末',
            '情報源の記載': 'iPhone 15 Pro以降。iPhone 15以前は対象外',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '端末上のモデル用に約6.5 GBのRAM',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'Gemma 4 E2BまたはQwen 3 4B、サイトによるとそれぞれ約3 GB',
          },
          {
            '項目': 'ネットワーク',
            '情報源の記載': '最初のモデル取得はWi-Fi推奨',
          },
          {
            '項目': '言語',
            '情報源の記載': '英語と日本語（ストア掲載情報）。公式サイトも日本語版あり',
          },
        ],
        note: '開発者はiPhone 16eで毎秒およそ9〜16トークンを測定したと述べています。お使いのiPhoneでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて掲載情報、公式サイト、リポジトリの記載で、テストはしていません。**',
        ],
        items: [
          '**組み込みシナリオ。** シナリオガイドによると、ワードウルフ、囚人のジレンマ、ボケて、スコアレースなどのプリセットがあります。',
          '**自作シナリオ。** 名前、ペルソナ、フェーズ、勝利条件をビジュアルエディタで設定でき、YAMLで細かく制御もできます。',
          '**モデルの切り替え。** 現在はGemma 4 E2BとQwen 3 4Bで、開発者によると今後モデルが追加されます。',
          '**共有シナリオ。** 厳選ギャラリーで、現時点は公式の選定のみ。ワンタップで取り込めます。',
          '**ライブ表示。** 発言、心の声、投票、スコアがリアルタイムで表示され、毎秒トークン数も確認できます。',
          '**書き出し。** どの実行もMarkdownで書き出せます。',
          '**発熱への配慮。** 公式サイトによると、端末の温度状態を見て、熱くなると推論のペースを落とします。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシー（2026年4月25日施行）によると、Pastura は個人データを収集せず、アカウントの仕組みもなく、第三者の分析、広告、クラッシュレポートSDKも含みません。** App Storeのプライバシー表示は「データの収集なし」で、ポリシーはすべてのシミュレーションがllama.cppで端末上で動くとしています。',
          'ポリシーが挙げる外部通信は2つです。共有シナリオを開くとGitHub上のコンテンツから一覧を取得し、モデルをインストールまたは切り替えるときはHugging Faceからダウンロードします。どちらのサービスも、それぞれのポリシーのもとでIPアドレスと標準的なUser-Agent文字列を確認できます。さらにポリシーは、将来オプションのクラウド機能を提供する可能性があり、その場合は公開前にポリシーを改訂して提供元を明記し、端末上での実行を既定のままにするとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信を検査していません。ポリシーは対象年齢を13歳以上としていますが、ストアでは12+です。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**iPhone 15 Pro以降を持ち、** 小さなローカルAIモデルが役を演じ、投票し、はったりをかけるとどうなるか知りたい人。',
          '**シナリオを書く人。** 同じシナリオを別のモデルで再実行して比べたい人。',
          '**端末上で動くAIアプリを使いたい人。** アカウント、広告、サブスクリプションが不要で、チャットは必要ない人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**速度とバッテリー。** あるのは開発者自身によるiPhone 1機種の数値だけで、再現していません。',
          '**プライバシーの記述。** 収集なし・端末内処理という説明を、ネットワーク通信で検証していません。',
          '**モデルの品質。** ベンチマークも出力例も検証していません。サイトのサンプル実行は開発者のデモです。',
          '**開発者の身元。** 販売者は個人開発者で、ポリシーに住所はなく、運営者情報の表記も見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            '対応環境': 'iPhone、Android',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '端末上で書類に質問できるオフラインチャットアプリ',
          },
          {
            'アプリ': '[KernelAI](/ja/power-local-llm/kernelai-review)',
            '対応環境': 'iPhone、iPad、Android',
            '価格／ライセンス': '無料／クローズドソース',
            '主な違い': 'オープンモデルをダウンロードしてスマホ上で動かすチャットアプリ',
          },
          {
            'アプリ': '[CAMEL](/ja/power-local-llm/camel-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '開発者向けのマルチエージェント社会用Pythonフレームワーク',
          },
          {
            'アプリ': '[CrewAI](/ja/power-local-llm/crewai-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '役割ベースのマルチエージェント用Pythonフレームワーク',
          },
        ],
        note: '競合の情報は頻繁に変わります。価格、ライセンス、対応環境は各アプリの掲載ページで確認してください。いずれもPasturaと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Pastura はどのiPhoneで動きますか？',
            a: '開発者によると、iOS 18以降のiPhone 15 Pro以降です。モデルに約6.5 GBのメモリが必要なためで、App Storeは要件を満たさない端末ではアプリを表示しません。',
          },
          {
            q: 'Pastura でエージェントとチャットできますか？',
            a: 'できません。意図的な仕様です。開発者によると、エージェントを観察するアプリであり、参加すると挙動が変わってしまうためです。',
          },
          {
            q: 'Pastura は自分のシナリオをサーバーに送りますか？',
            a: '開発者によると送りません。シミュレーションはすべて端末上で動きます。挙げられている外部通信は、Hugging Faceからのモデル取得とGitHubからの共有シナリオ一覧の取得です。PromptQuorumは未検証です。',
          },
          {
            q: 'Pastura は無料ですか？',
            a: '米国App Storeでは無料です。開発者によると、サブスクリプションもアプリ内課金もありません。ソースコードはMITライセンスでGitHubにあります。',
          },
          {
            q: 'Pastura の最新バージョンは？',
            a: 'App Storeではバージョン1.3（2026年9月28日付）です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Pastura は、開発者によると、自分で書いたシナリオの中でAIエージェントを端末上のローカルモデルで動かし、データを収集しない無料のiPhoneアプリです。一方で、iPhone 15 Pro以降と初回約3 GBのダウンロードが必要で、モデルは2つ、チャットはできず、プライバシーや速度の説明はここで検証していません。最終更新は89日前なので、頼る前にバージョンを確認してください。対応iPhoneで、ダウンロード用のWi-Fiを使って試すのがおすすめです。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのPastura](https://apps.apple.com/jp/app/pastura-local-llms-simulator/id6788409688)：バージョン1.3、価格、要件、リリースノート（2026年12月26日確認）。',
          '[Pastura公式サイト](https://pastura.app/ja/)：製品概要とFAQ（2026年12月26日確認）。',
          '[Pasturaのプライバシーポリシー](https://pastura.app/ja/legal/privacy-policy/)：2026年4月25日施行。',
          '[Pasturaのサポートページ](https://pastura.app/ja/support/)：対応端末。',
          '[Pasturaのシナリオガイド](https://pastura.app/ja/docs/scenario/)：シナリオの形式とプリセット。',
          '[GitHubのPastura](https://github.com/tyabu12/pastura)：README、ライセンス、モデル一覧。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Private Mind レビュー](/ja/power-local-llm/private-mind-review)：iPhoneとAndroid向けのオープンソースのオフラインチャットアプリ。',
          '[KernelAI レビュー](/ja/power-local-llm/kernelai-review)：オープンモデルをスマホ上で動かすチャットアプリ。',
          '[CAMEL レビュー](/ja/power-local-llm/camel-review)：パソコン向けのマルチエージェントフレームワーク。',
          '[CrewAI レビュー](/ja/power-local-llm/crewai-review)：役割ベースのマルチエージェントのワークフロー。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Análise do Pastura: iPhone 15 Pro e 3 GB de download',
    seoTitle: 'Análise do Pastura: iPhone 15 Pro e 3 GB de download',
    intro: 'O Pastura é um app gratuito para iPhone em que, segundo o criador, agentes de IA local encenam cenários que você escreve enquanto você só observa. Esta análise reflete a página da App Store, o site, a política de privacidade e o repositório do GitHub, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'Pastura, app gratuito para iPhone para observar agentes de IA local, exige iPhone 15 Pro ou mais novo e um download único de cerca de 3 GB. Modelos.',
    twitterDescription: 'Pastura, app gratuito para iPhone para observar agentes de IA local, exige iPhone 15 Pro ou mais novo e um download único de cerca de 3 GB. Modelos.',
    audience: 'Donos de iPhone que querem saber o que o Pastura exige, quais modelos de IA local usa, o que sai do celular e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Pastura',
    targetKeywords: [
      'análise pastura',
      'app pastura',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'simulador multiagente pastura',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**O Pastura (versão 1.3, atualizada em 28 de setembro de 2026) é um app gratuito para iPhone que, segundo o site, exige um iPhone 15 Pro ou mais novo e um download único de cerca de 3 GB antes que agentes de IA local possam encenar seus cenários.** Você observa os agentes; não é possível conversar com eles. Tudo o que está descrito aqui é afirmação do criador, porque a PromptQuorum não testou o app.',
    quickAnswerTop: {
      pt: {
        question: 'Quais iPhones conseguem executar o Pastura?',
        answer: 'Segundo o criador, só o iPhone 15 Pro e mais novos com iOS 18 ou superior, porque os modelos no aparelho precisam de cerca de 6.5 GB de memória. O primeiro modelo, Gemma 4 E2B ou Qwen 3 4B, é um download único de cerca de 3 GB cada.',
        bullets: [
          'O Pastura é um simulador, não um app de chat: você escreve um cenário e vê chegar a fala, a voz interior, os votos e as pontuações.',
          'Predefinições como Word Wolf e o dilema do prisioneiro vêm embutidas; os seus você escreve em um editor visual ou em YAML.',
          'Uma galeria selecionada de cenários compartilhados é buscada em conteúdo hospedado no GitHub quando você a abre.',
          'O app é gratuito, sem compras dentro do app, e o código-fonte está no GitHub sob a licença MIT.',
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
        label: 'Antes de instalar o Pastura',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Pastura?',
        anchor: 'what-is-pastura',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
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
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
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
            text: 'O Pastura é um app gratuito para iPhone que, segundo o criador, leva agentes de IA por cenários que você escreve usando um modelo local no celular.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, baixa um modelo uma vez, escolhe ou escreve um cenário e observa; segundo o criador, só o download do modelo e a consulta da galeria de cenários saem do celular.',
          },
        ],
        items: [
          'Manutenção: a versão 1.3 da App Store é de 28 de setembro de 2026, 89 dias antes desta verificação, e a primeira versão saiu em 23 de julho de 2026; o aviso de 90 dias ainda não está ativo.',
          'Aparelho: iPhone 15 Pro ou mais novo com iOS 18 ou superior; iPhones mais antigos ficam de fora, segundo o criador.',
          'Modelo: Gemma 4 E2B ou Qwen 3 4B, cerca de 3 GB cada segundo o site, baixado do Hugging Face no primeiro uso.',
          'Criador: um desenvolvedor individual; a política de privacidade não informa endereço nem país, então nenhuma sede é exibida.',
          'Base: página da App Store, site, política de privacidade e repositório do GitHub, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Pastura. As afirmações de privacidade, velocidade e uso offline abaixo são do criador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Pastura',
        content: '**O Pastura exige um iPhone recente e um download de modelo de cerca de 3 GB, e não permite conversar com os agentes.**',
        items: [
          'O que o texto da loja não destaca: segundo o [FAQ do pastura.app](https://pastura.app/), só o iPhone 15 Pro ou mais novo com iOS 18 ou superior consegue executá-lo, e o primeiro download tem cerca de 3 GB.',
          'Limite conhecido: o número do próprio criador é de cerca de 9 a 16 tokens por segundo com o Gemma 4 E2B em um iPhone 16e, e ele diz que algum calor é inevitável em sessões longas.',
          'Cuidado: segundo a [política de privacidade](https://pastura.app/legal/privacy-policy/), versões futuras podem trazer recursos opcionais na nuvem, com a política revisada antes. A loja indica temas adultos leves e palavrões (12+), então confira a idade de quem for usar.',
          'Alternativas: [Private Mind](/pt/power-local-llm/private-mind-review) ou [KernelAI](/pt/power-local-llm/kernelai-review) para conversar no celular, [CAMEL](/pt/power-local-llm/camel-review) ou [CrewAI](/pt/power-local-llm/crewai-review) para trabalho multiagente no computador.',
          'O que esta página acrescenta: os requisitos de aparelho e de download, as duas solicitações de saída e a data da versão em um só lugar.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o Pastura.',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'O que é o Pastura?',
        content: [
          '**O Pastura é um app para iPhone que leva vários agentes de IA por um cenário e, segundo o criador, faz toda a inferência com um modelo local no celular.** O criador chama isso de “AIgazing”: você vê o que os agentes dizem, pensam, votam e pontuam, e não pode participar, porque os agentes passariam a reagir a você.',
          'Ele é vendido na [App Store](https://apps.apple.com/br/app/pastura-local-llms-simulator/id6788409688) por um desenvolvedor individual e descrito em [pastura.app](https://pastura.app); o código-fonte está no [GitHub](https://github.com/tyabu12/pastura). Um cenário é um arquivo YAML com personas e fases, e o [guia de cenários](https://pastura.app/docs/scenario/) diz que também dá para montá-lo em um editor visual. As execuções podem ser exportadas em Markdown.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Pastura é instalado pela App Store; o código-fonte também está publicado no GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'iPhone',
            'Como obter': '[Página da App Store](https://apps.apple.com/br/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[pastura.app](https://pastura.app)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[Repositório do GitHub](https://github.com/tyabu12/pastura)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            'Opção': 'Preço na App Store dos EUA',
            'Como obter': 'Grátis, sem compras dentro do app segundo o criador',
          },
        ],
        note: 'Versão analisada: 1.3, de 28 de setembro de 2026 segundo a consulta à App Store, que é a última atualização do criador no momento da verificação. O app em si tem cerca de 24 MB segundo a página; o modelo é um download separado. A lista de aparelhos da loja também cita iPads recentes, enquanto o site só fala de iPhone.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Pastura precisa de iOS 18.0 ou superior e, segundo o criador, de um iPhone 15 Pro ou mais novo com cerca de 6.5 GB de memória.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'iOS 18.0 ou superior',
          },
          {
            Item: 'Aparelho',
            'O que dizem as fontes': 'iPhone 15 Pro ou mais novo; iPhone 15 e anteriores ficam de fora',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Cerca de 6.5 GB de RAM para os modelos no aparelho',
          },
          {
            Item: 'Modelos',
            'O que dizem as fontes': 'Gemma 4 E2B ou Qwen 3 4B, cerca de 3 GB cada segundo o site',
          },
          {
            Item: 'Rede',
            'O que dizem as fontes': 'Wi-Fi recomendado para o primeiro download do modelo',
          },
          {
            Item: 'Idiomas',
            'O que dizem as fontes': 'Inglês e japonês segundo a página da loja',
          },
        ],
        note: 'O criador mediu cerca de 9 a 16 tokens por segundo em um iPhone 16e; a velocidade no seu iPhone é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo o que segue vem da página da loja, do site ou do repositório; nada foi testado.**',
        ],
        items: [
          '**Cenários embutidos.** Predefinições como Word Wolf, dilema do prisioneiro, Bokete e Score Race, segundo o guia de cenários.',
          '**Seus próprios cenários.** Um editor visual para nomes, personas, fases e condições de vitória, ou YAML para controle total.',
          '**Modelos intercambiáveis.** Hoje Gemma 4 E2B e Qwen 3 4B; o criador diz que mais modelos estão a caminho.',
          '**Cenários compartilhados.** Uma galeria selecionada, por ora escolhas oficiais, com importação em um toque.',
          '**Visão ao vivo.** Fala, voz interior, votos e pontuações aparecem em tempo real, com um indicador de tokens por segundo.',
          '**Exportação.** Qualquer execução pode ser exportada em Markdown.',
          '**Controle térmico.** Segundo o site, o app acompanha o estado térmico e reduz a inferência quando o celular esquenta.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, em vigor desde 25 de abril de 2026, o Pastura não coleta dados pessoais, não tem sistema de contas e não inclui SDKs de terceiros de análise, publicidade ou relatório de falhas.** O rótulo de privacidade da App Store diz “Dados não coletados”, e a política afirma que todas as simulações rodam no aparelho com o llama.cpp.',
          'A política cita duas solicitações de saída: ao abrir os cenários compartilhados, um índice é buscado em conteúdo hospedado no GitHub, e ao instalar ou trocar um modelo ele é baixado do Hugging Face. Os dois serviços veem seu endereço IP e uma string User-Agent padrão, conforme as próprias políticas. A política acrescenta que versões futuras podem oferecer recursos opcionais na nuvem, que seria revisada para nomear o provedor antes do lançamento e que o uso no aparelho continuaria sendo o padrão.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede. A política fala em 13+, enquanto a loja indica 12+.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de iPhone 15 Pro ou mais novo curiosos** para ver como pequenos modelos de IA local se comportam ao interpretar papéis, votar ou blefar.',
          '**Quem escreve cenários** e quer repetir o mesmo com outro modelo para comparar.',
          '**Quem quer um app de IA no aparelho** sem conta, anúncios ou assinatura, e não precisa de chat.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e bateria.** Só existe o número do próprio criador para um modelo de iPhone; nada foi reproduzido.',
          '**Afirmações de privacidade.** A ausência de coleta e o funcionamento no aparelho não foram conferidos no tráfego de rede.',
          '**Qualidade do modelo.** Nenhum benchmark nem saída de exemplo foi verificado; a execução de exemplo do site é a demonstração do criador.',
          '**Identidade do criador.** O vendedor é um desenvolvedor individual; a política não traz endereço e não encontramos aviso legal.',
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
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Private Mind](/pt/power-local-llm/private-mind-review)',
            Plataformas: 'iPhone, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de chat offline com perguntas sobre documentos no aparelho',
          },
          {
            App: '[KernelAI](/pt/power-local-llm/kernelai-review)',
            Plataformas: 'iPhone, iPad, Android',
            'Preço / licença': 'Grátis / código fechado',
            'Diferença principal': 'App de chat que baixa modelos abertos e os executa no celular',
          },
          {
            App: '[CAMEL](/pt/power-local-llm/camel-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Framework Python para sociedades multiagente, para desenvolvedores',
          },
          {
            App: '[CrewAI](/pt/power-local-llm/crewai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Framework Python para fluxos multiagente por papéis',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Nenhum foi testado contra o Pastura.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais iPhones conseguem executar o Pastura?',
            a: 'Segundo o criador, o iPhone 15 Pro e mais novos com iOS 18 ou superior, porque os modelos precisam de cerca de 6.5 GB de memória.',
          },
          {
            q: 'Posso conversar com os agentes no Pastura?',
            a: 'Não, é de propósito. Segundo o criador, é um app para observar agentes, e participar mudaria o comportamento deles.',
          },
          {
            q: 'O Pastura envia meus cenários a um servidor?',
            a: 'Segundo o criador, não: todas as simulações rodam no aparelho. As duas solicitações de saída que ele cita são o download do modelo no Hugging Face e o índice de cenários compartilhados no GitHub. A PromptQuorum não verificou isso.',
          },
          {
            q: 'O Pastura é gratuito?',
            a: 'Sim na App Store dos EUA: a página mostra Grátis, e o criador diz que não há assinatura nem compras dentro do app. O código-fonte está no GitHub sob a licença MIT.',
          },
          {
            q: 'Qual é a versão mais recente do Pastura?',
            a: 'A App Store lista a versão 1.3, de 28 de setembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Pastura é um app gratuito para iPhone que, segundo o criador, leva agentes de IA por cenários que você escreve com um modelo local no celular e não coleta dados. Em contrapartida, exige um iPhone 15 Pro ou mais novo e um primeiro download de cerca de 3 GB, oferece dois modelos, não permite conversar, e nenhuma das afirmações de privacidade ou velocidade foi testada aqui. A última atualização tem 89 dias, então confira a versão antes de confiar. Experimente em um iPhone compatível com Wi-Fi para o download.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Pastura na App Store](https://apps.apple.com/br/app/pastura-local-llms-simulator/id6788409688) — versão 1.3, preço, requisitos e notas da versão, verificados em 26 de dezembro de 2026.',
          '[Site do Pastura](https://pastura.app) — resumo do produto e FAQ, verificados em 26 de dezembro de 2026.',
          '[Política de privacidade do Pastura](https://pastura.app/legal/privacy-policy/) — em vigor desde 25 de abril de 2026.',
          '[Página de suporte do Pastura](https://pastura.app/support/) — aparelhos compatíveis.',
          '[Guia de cenários do Pastura](https://pastura.app/docs/scenario/) — formato de cenário e predefinições.',
          '[Pastura no GitHub](https://github.com/tyabu12/pastura) — README, licença e lista de modelos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline de código aberto para iPhone e Android.',
          '[Análise do KernelAI](/pt/power-local-llm/kernelai-review) — um app de chat que executa modelos abertos no celular.',
          '[Análise do CAMEL](/pt/power-local-llm/camel-review) — um framework multiagente para computadores.',
          '[Análise do CrewAI](/pt/power-local-llm/crewai-review) — fluxos multiagente por papéis.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'مراجعة Pastura: يتطلب iPhone 15 Pro وتنزيل نحو 3 GB',
    seoTitle: 'مراجعة Pastura: يتطلب iPhone 15 Pro وتنزيل نحو 3 GB',
    intro: 'Pastura تطبيق مجاني لـ iPhone يجعل، بحسب مطوّره، وكلاء ذكاء اصطناعي محلي يمثّلون سيناريوهات تكتبها أنت بينما تكتفي بالمشاهدة. تعكس هذه المراجعة صفحة App Store والموقع الرسمي وسياسة الخصوصية ومستودع GitHub كما قرأناها في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Pastura تطبيق مجاني لـ iPhone لمشاهدة وكلاء ذكاء اصطناعي محلي، ويتطلب iPhone 15 Pro أو أحدث وتنزيلاً لمرة واحدة بحدود 3 GB. النماذج والحدود.',
    twitterDescription: 'Pastura تطبيق مجاني لـ iPhone لمشاهدة وكلاء ذكاء اصطناعي محلي، ويتطلب iPhone 15 Pro أو أحدث وتنزيلاً لمرة واحدة بحدود 3 GB. النماذج والحدود.',
    audience: 'أصحاب iPhone الذين يريدون معرفة ما يتطلبه Pastura، وأي نماذج ذكاء اصطناعي محلي يستخدم، وما الذي يغادر الهاتف، وأي ادعاءات لم تؤكدها المصادر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Pastura',
    targetKeywords: [
      'مراجعة pastura',
      'تطبيق pastura',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'محاكي pastura متعدد الوكلاء',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura (الإصدار 1.3، حُدّث في 28 سبتمبر 2026) تطبيق مجاني لـ iPhone يتطلب، بحسب موقعه، iPhone 15 Pro أو أحدث وتنزيلاً لمرة واحدة بحدود 3 GB قبل أن يتمكن وكلاء الذكاء الاصطناعي المحلي من تمثيل سيناريوهاتك.** أنت تراقب الوكلاء ولا تستطيع الدردشة معهم. كل ما يرد هنا هو أقوال المطوّر نفسه، لأن PromptQuorum لم تختبر التطبيق.',
    quickAnswerTop: {
      ar: {
        question: 'أي أجهزة iPhone تشغّل Pastura؟',
        answer: 'بحسب المطوّر، فقط iPhone 15 Pro وما بعده مع iOS 18 أو أحدث، لأن النماذج على الجهاز تحتاج نحو 6.5 GB من الذاكرة. النموذج الأول، Gemma 4 E2B أو Qwen 3 4B، تنزيل لمرة واحدة بحدود 3 GB لكل منهما.',
        bullets: [
          'Pastura محاكٍ وليس تطبيق دردشة: تكتب سيناريو وتشاهد الكلام والصوت الداخلي والتصويت والنقاط وهي تظهر.',
          'تتوفر إعدادات جاهزة مثل Word Wolf ومعضلة السجين، وتكتب سيناريوهاتك في محرر مرئي أو بصيغة YAML.',
          'تُجلب معرض السيناريوهات المشتركة المنتقاة من محتوى مستضاف على GitHub عند فتحه.',
          'التطبيق مجاني دون مشتريات داخلية، وشيفرته المصدرية على GitHub بترخيص MIT.',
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
        label: 'قبل تثبيت Pastura',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Pastura؟',
        anchor: 'what-is-pastura',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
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
        label: 'الخلاصة',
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
            text: 'Pastura تطبيق مجاني لـ iPhone يشغّل، بحسب مطوّره، وكلاء ذكاء اصطناعي في سيناريوهات تكتبها باستخدام نموذج محلي على الهاتف.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتنزّل نموذجاً مرة واحدة وتختار سيناريو أو تكتبه ثم تراقب؛ وبحسب المطوّر لا يغادر الهاتف سوى تنزيل النموذج وطلب معرض السيناريوهات.',
          },
        ],
        items: [
          'الصيانة: إصدار App Store 1.3 مؤرخ في 28 سبتمبر 2026، أي قبل 89 يوماً من هذا الفحص، وصدر أول إصدار في 23 يوليو 2026؛ ولم يُفعَّل بعد تحذير مرور 90 يوماً.',
          'الجهاز: iPhone 15 Pro أو أحدث مع iOS 18 أو أحدث؛ وأجهزة iPhone الأقدم خارج النطاق بحسب المطوّر.',
          'النموذج: Gemma 4 E2B أو Qwen 3 4B، بحدود 3 GB لكل منهما بحسب الموقع، ويُنزَّل من Hugging Face عند أول استخدام.',
          'المطوّر: مطوّر فرد؛ ولا تذكر سياسة الخصوصية عنواناً ولا بلداً، لذلك لا يُعرض مقر الشركة.',
          'الأساس: صفحة App Store والموقع وسياسة الخصوصية ومستودع GitHub، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Pastura ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن الخصوصية والسرعة والعمل دون إنترنت هو أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Pastura',
        content: '**يتطلب Pastura جهاز iPhone حديثاً وتنزيل نموذج بحدود 3 GB، ولا يتيح التحدث مع الوكلاء.**',
        items: [
          'ما لا يبرزه نص المتجر: بحسب [الأسئلة الشائعة في pastura.app](https://pastura.app/)، لا يعمل التطبيق إلا على iPhone 15 Pro أو أحدث مع iOS 18 أو أحدث، ويبلغ أول تنزيل نحو 3 GB.',
          'حد معروف: رقم المطوّر نفسه نحو 9 إلى 16 رمزاً (token) في الثانية مع Gemma 4 E2B على iPhone 16e، ويقول إن بعض السخونة لا مفر منها في الجلسات الطويلة.',
          'احذر: بحسب [سياسة الخصوصية](https://pastura.app/legal/privacy-policy/) قد تضيف الإصدارات المقبلة ميزات سحابية اختيارية، مع تعديل السياسة أولاً. ويذكر المتجر مواضيع ناضجة خفيفة وألفاظاً نابية (+12)، فتحقق من عمر المستخدم.',
          'البدائل: [Private Mind](/ar/power-local-llm/private-mind-review) أو [KernelAI](/ar/power-local-llm/kernelai-review) للدردشة على الهاتف، و[CAMEL](/ar/power-local-llm/camel-review) أو [CrewAI](/ar/power-local-llm/crewai-review) للعمل متعدد الوكلاء على الحاسوب.',
          'ما تضيفه هذه الصفحة: متطلبات الجهاز والتنزيل والطلبان الصادران وتاريخ الإصدار في مكان واحد.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Pastura ولم تختبره.',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'ما هو Pastura؟',
        content: [
          '**Pastura تطبيق لـ iPhone يمرّر عدة وكلاء ذكاء اصطناعي عبر سيناريو، وبحسب مطوّره يجري كل الاستدلال بنموذج محلي على الهاتف.** يسمي المطوّر ذلك «AIgazing»: تشاهد ما يقوله الوكلاء ويفكرون فيه ويصوّتون عليه ويحققونه من نقاط، ولا يمكنك المشاركة، لأن مشاركتك تجعل الوكلاء يتفاعلون معك.',
          'يُباع في [App Store](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688) عبر مطوّر فرد ويُشرح في [pastura.app](https://pastura.app)؛ والشيفرة المصدرية على [GitHub](https://github.com/tyabu12/pastura). السيناريو ملف YAML فيه شخصيات ومراحل، وبحسب [دليل السيناريوهات](https://pastura.app/docs/scenario/) يمكن بناؤه أيضاً في محرر مرئي. ويمكن تصدير التشغيلات بصيغة Markdown.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Pastura من App Store، والشيفرة المصدرية منشورة أيضاً على GitHub.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'iPhone',
            'كيف تحصل عليه': '[صفحة App Store](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[pastura.app](https://pastura.app)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[مستودع GitHub](https://github.com/tyabu12/pastura)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            'الخيار': 'السعر في App Store الأمريكي',
            'كيف تحصل عليه': 'مجاني ودون مشتريات داخلية بحسب المطوّر',
          },
        ],
        note: 'الإصدار الذي روجع: 1.3، مؤرخ في 28 سبتمبر 2026 بحسب استعلام App Store، وهو آخر تحديث من المطوّر وقت الفحص. حجم التطبيق نفسه نحو 24 MB بحسب الصفحة، أما النموذج فتنزيل منفصل. وتذكر قائمة أجهزة المتجر أجهزة iPad حديثة أيضاً، بينما يتحدث الموقع عن iPhone فقط.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يحتاج Pastura إلى iOS 18.0 أو أحدث، وبحسب المطوّر إلى iPhone 15 Pro أو أحدث بذاكرة نحو 6.5 GB.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'iOS 18.0 أو أحدث',
          },
          {
            'البند': 'الجهاز',
            'ما تقوله المصادر': 'iPhone 15 Pro أو أحدث؛ iPhone 15 وما قبله خارج النطاق',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'نحو 6.5 GB من RAM للنماذج على الجهاز',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'Gemma 4 E2B أو Qwen 3 4B، بحدود 3 GB لكل منهما بحسب الموقع',
          },
          {
            'البند': 'الشبكة',
            'ما تقوله المصادر': 'يُنصح بـ Wi-Fi لأول تنزيل للنموذج',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': 'الإنجليزية واليابانية بحسب صفحة المتجر',
          },
        ],
        note: 'قاس المطوّر نحو 9 إلى 16 رمزاً في الثانية على iPhone 16e؛ أما السرعة على جهازك فغير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحة المتجر أو الموقع أو المستودع، ولم يُختبر منه شيء.**',
        ],
        items: [
          '**سيناريوهات مدمجة.** بحسب دليل السيناريوهات: Word Wolf ومعضلة السجين وBokete وScore Race وغيرها.',
          '**سيناريوهاتك.** محرر مرئي للأسماء والشخصيات والمراحل وشروط الفوز، أو YAML لتحكم كامل.',
          '**نماذج قابلة للتبديل.** حالياً Gemma 4 E2B وQwen 3 4B؛ ويقول المطوّر إن المزيد في الطريق.',
          '**سيناريوهات مشتركة.** معرض منتقى، حالياً اختيارات رسمية، مع استيراد بلمسة واحدة.',
          '**عرض مباشر.** يظهر الكلام والصوت الداخلي والتصويت والنقاط لحظة حدوثها، مع مؤشر لعدد الرموز في الثانية.',
          '**التصدير.** يمكن تصدير أي تشغيل بصيغة Markdown.',
          '**ضبط الحرارة.** بحسب الموقع يراقب التطبيق الحالة الحرارية ويبطئ الاستدلال عندما يسخن الهاتف.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، السارية من 25 أبريل 2026، لا يجمع Pastura بيانات شخصية، ولا يملك نظام حسابات، ولا يتضمن حزم تحليلات أو إعلانات أو تقارير أعطال من أطراف ثالثة.** وتسمية الخصوصية في App Store تقول «لا يتم جمع البيانات»، وتؤكد السياسة أن جميع المحاكاة تعمل على الجهاز عبر llama.cpp.',
          'تذكر السياسة طلبين صادرين: عند فتح السيناريوهات المشتركة يُجلب فهرس من محتوى مستضاف على GitHub، وعند تثبيت نموذج أو تبديله يُنزَّل من Hugging Face. وتريان عنوان IP الخاص بك وسلسلة User-Agent قياسية وفق سياستيهما. وتضيف السياسة أن الإصدارات المقبلة قد تقدم ميزات سحابية اختيارية، وأنها ستُعدَّل لتسمية المزوّد قبل إطلاقها، وأن التشغيل على الجهاز سيبقى الافتراضي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة. تذكر السياسة أن التطبيق لعمر 13 سنة فأكثر، بينما يعرضه المتجر بتصنيف +12.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب iPhone 15 Pro أو أحدث الفضوليون** لمعرفة كيف تتصرف نماذج الذكاء الاصطناعي المحلي الصغيرة عندما تمثّل أدواراً أو تصوّت أو تخادع.',
          '**من يكتبون السيناريوهات** ويريدون إعادة تشغيل السيناريو نفسه بنموذج آخر ومقارنة النتائج.',
          '**من يريد تطبيق ذكاء اصطناعي على الجهاز** دون حساب أو إعلانات أو اشتراك، ولا يحتاج إلى دردشة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة والبطارية.** لا يوجد سوى رقم المطوّر نفسه لطراز iPhone واحد، ولم يُعد إنتاجه.',
          '**ادعاءات الخصوصية.** لم يُتحقق من عدم جمع البيانات ومن العمل على الجهاز بفحص حركة الشبكة.',
          '**جودة النموذج.** لم يُتحقق من أي اختبار أداء أو مخرجات نموذجية؛ وتشغيل العيّنة في الموقع هو عرض المطوّر.',
          '**هوية المطوّر.** البائع مطوّر فرد؛ ولا تذكر السياسة عنواناً ولم نجد بيانات قانونية للموقع.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iPhone وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق دردشة دون إنترنت مع أسئلة عن المستندات على الجهاز',
          },
          {
            'التطبيق': '[KernelAI](/ar/power-local-llm/kernelai-review)',
            'المنصات': 'iPhone وiPad وAndroid',
            'السعر / الترخيص': 'مجاني / مغلق المصدر',
            'الفرق الرئيسي': 'تطبيق دردشة ينزّل نماذج مفتوحة ويشغّلها على الهاتف',
          },
          {
            'التطبيق': '[CAMEL](/ar/power-local-llm/camel-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إطار عمل Python لمجتمعات الوكلاء المتعددين، للمطورين',
          },
          {
            'التطبيق': '[CrewAI](/ar/power-local-llm/crewai-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إطار عمل Python لسير عمل متعدد الوكلاء قائم على الأدوار',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيراً؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل Pastura.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'أي أجهزة iPhone تشغّل Pastura؟',
            a: 'بحسب المطوّر، iPhone 15 Pro وما بعده مع iOS 18 أو أحدث، لأن النماذج تحتاج نحو 6.5 GB من الذاكرة.',
          },
          {
            q: 'هل يمكنني الدردشة مع الوكلاء في Pastura؟',
            a: 'لا، وهذا مقصود. بحسب المطوّر هو تطبيق لمراقبة الوكلاء، والمشاركة ستغيّر سلوكهم.',
          },
          {
            q: 'هل يرسل Pastura سيناريوهاتي إلى خادم؟',
            a: 'بحسب المطوّر لا: كل المحاكاة تعمل على الجهاز. والطلبان الصادران اللذان يذكرهما هما تنزيل النموذج من Hugging Face وفهرس السيناريوهات المشتركة من GitHub. لم تتحقق PromptQuorum من ذلك.',
          },
          {
            q: 'هل Pastura مجاني؟',
            a: 'نعم في App Store الأمريكي: تعرض الصفحة Free، ويقول المطوّر إنه لا اشتراك ولا مشتريات داخلية. والشيفرة المصدرية على GitHub بترخيص MIT.',
          },
          {
            q: 'ما أحدث إصدار من Pastura؟',
            a: 'يعرض App Store الإصدار 1.3 المؤرخ في 28 سبتمبر 2026. جرى الفحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Pastura تطبيق مجاني لـ iPhone يشغّل، بحسب مطوّره، وكلاء ذكاء اصطناعي في سيناريوهاتك بنموذج محلي على الهاتف ولا يجمع بيانات. في المقابل يتطلب iPhone 15 Pro أو أحدث وتنزيلاً أولياً بحدود 3 GB، ويقدم نموذجين، ولا يتيح الدردشة، ولم تُختبر هنا ادعاءاته عن الخصوصية والسرعة. آخر تحديث قبل 89 يوماً، فتحقق من الإصدار قبل الاعتماد عليه. جرّبه على iPhone مدعوم مع Wi-Fi للتنزيل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Pastura في App Store](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688) — الإصدار 1.3 والسعر والمتطلبات وملاحظات الإصدار، فُحصت في 26 ديسمبر 2026.',
          '[موقع Pastura](https://pastura.app) — ملخص المنتج والأسئلة الشائعة، فُحص في 26 ديسمبر 2026.',
          '[سياسة خصوصية Pastura](https://pastura.app/legal/privacy-policy/) — سارية من 25 أبريل 2026.',
          '[صفحة دعم Pastura](https://pastura.app/support/) — الأجهزة المدعومة.',
          '[دليل سيناريوهات Pastura](https://pastura.app/docs/scenario/) — صيغة السيناريو والإعدادات الجاهزة.',
          '[Pastura على GitHub](https://github.com/tyabu12/pastura) — README والترخيص وقائمة النماذج.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مفتوح المصدر دون إنترنت لـ iPhone وAndroid.',
          '[مراجعة KernelAI](/ar/power-local-llm/kernelai-review) — تطبيق دردشة يشغّل نماذج مفتوحة على الهاتف.',
          '[مراجعة CAMEL](/ar/power-local-llm/camel-review) — إطار عمل متعدد الوكلاء للحاسوب.',
          '[مراجعة CrewAI](/ar/power-local-llm/crewai-review) — سير عمل متعدد الوكلاء قائم على الأدوار.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Pastura 评测：iPhone 15 Pro 与约3GB下载',
    seoTitle: 'Pastura 评测：iPhone 15 Pro 与约3GB下载',
    intro: 'Pastura 是一款免费的 iPhone 应用，据开发者称，它让本地 AI 智能体演绎你写的场景，而你只负责观察。本评测基于2026年12月26日查阅的 App Store 页面、官网、隐私政策和 GitHub 仓库；PromptQuorum 没有安装或运行过它。',
    metaDescription: '免费 iPhone 应用 Pastura 用来观察本地 AI 智能体，需要 iPhone 15 Pro 或更新机型，首次一次性下载约3 GB。模型、数据流向与局限一文看清。',
    twitterDescription: '免费 iPhone 应用 Pastura 用来观察本地 AI 智能体，需要 iPhone 15 Pro 或更新机型，首次一次性下载约3 GB。模型、数据流向与局限一文看清。',
    audience: '想了解 Pastura 需要什么、使用哪些本地 AI 模型、哪些数据会离开手机，以及哪些说法来源尚未证实的 iPhone 用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pastura 评测',
    targetKeywords: [
      'pastura 评测',
      'pastura 应用',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'pastura 多智能体模拟器',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura（版本1.3，2026年9月28日更新）是一款免费 iPhone 应用，据其官网称，需要 iPhone 15 Pro 或更新机型，并一次性下载约3 GB，本地 AI 智能体才能演绎你的场景。** 你只能观察智能体，不能和它们聊天。这里描述的一切都是开发者自己的说法，因为 PromptQuorum 没有测试过这款应用。',
    quickAnswerTop: {
      zh: {
        question: '哪些 iPhone 能运行 Pastura？',
        answer: '据开发者称，只有 iOS 18 或更高版本的 iPhone 15 Pro 及更新机型，因为设备端模型需要约6.5 GB 内存。第一个模型（Gemma 4 E2B 或 Qwen 3 4B）各约3 GB，只需下载一次。',
        bullets: [
          'Pastura 是模拟器而不是聊天应用：你写好场景，就能看到发言、内心独白、投票和得分陆续出现。',
          '内置“谁是卧底”式的 Word Wolf、囚徒困境等预设；自己的场景可用可视化编辑器或 YAML 编写。',
          '精选的共享场景库在你打开时从 GitHub 托管的内容中获取。',
          '应用免费，没有应用内购买，源代码以 MIT 许可证发布在 GitHub。',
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
        label: '安装 Pastura 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Pastura 是什么？',
        anchor: 'what-is-pastura',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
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
            text: 'Pastura 是一款免费 iPhone 应用，据开发者称，它用手机上的本地模型让 AI 智能体演绎你写的场景。',
          },
          {
            type: 'plain-terms',
            text: '安装应用，下载一次模型，选择或编写场景，然后观察；据开发者称，离开手机的只有模型下载和场景库请求。',
          },
        ],
        items: [
          '维护情况：App Store 版本1.3的日期是2026年9月28日，距本次核查89天，首个版本发布于2026年7月23日；90天过期警告尚未触发。',
          '设备：iOS 18 或更高版本的 iPhone 15 Pro 及更新机型；据开发者称，更早的 iPhone 不在支持范围内。',
          '模型：Gemma 4 E2B 或 Qwen 3 4B，官网称各约3 GB，首次使用时从 Hugging Face 下载。',
          '开发者：个人开发者；隐私政策未给出地址或国家，因此不显示公司所在地。',
          '依据：App Store 页面、官网、隐私政策和 GitHub 仓库，均于2026年12月26日查阅，未做实机测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 Pastura。下文关于隐私、速度和离线的说法均来自开发者。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Pastura 之前',
        content: '**Pastura 需要较新的 iPhone 和约3 GB 的模型下载，而且不能与智能体对话。**',
        items: [
          '商店文字没有放在前面的信息：据 [pastura.app 的常见问题](https://pastura.app/)，只有 iOS 18 或更高版本的 iPhone 15 Pro 及更新机型才能运行，首次下载约3 GB。',
          '已知局限：开发者自己给出的数字是，在 iPhone 16e 上用 Gemma 4 E2B 约每秒9到16个 token，并称长时间使用难免发热。',
          '需要留意：据[隐私政策](https://pastura.app/legal/privacy-policy/)，未来版本可能增加可选的云端功能，届时会先修订政策。商店标注有轻度成人主题和不雅用语（12+），请确认使用者的年龄。',
          '替代方案：想在手机上聊天可看 [Private Mind](/zh/power-local-llm/private-mind-review) 或 [KernelAI](/zh/power-local-llm/kernelai-review)，想在电脑上做多智能体可看 [CAMEL](/zh/power-local-llm/camel-review) 或 [CrewAI](/zh/power-local-llm/crewai-review)。',
          '本页补充的内容：设备与下载要求、两类外发请求以及版本日期，集中在一处。',
        ],
        note: '2026年12月26日查阅；PromptQuorum 没有安装或测试过 Pastura。',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'Pastura 是什么？',
        content: [
          '**Pastura 是一款 iPhone 应用，让多个 AI 智能体走完一个场景，据开发者称，全部推理都在手机上用本地模型完成。** 开发者称之为“AIgazing”：你看智能体说什么、想什么、怎么投票和得分，但不能加入，因为一加入，智能体就会开始对你做出反应。',
          '它由个人开发者在 [App Store](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688) 上架，并在 [pastura.app](https://pastura.app) 介绍；源代码在 [GitHub](https://github.com/tyabu12/pastura)。场景是带有角色和阶段的 YAML 文件，据[场景指南](https://pastura.app/docs/scenario/)，也可以在可视化编辑器中创建。运行记录可导出为 Markdown。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Pastura 通过 App Store 安装；源代码同时发布在 GitHub。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'iPhone',
            '获取方式': '[App Store 页面](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            '选项': '官网',
            '获取方式': '[pastura.app](https://pastura.app)',
          },
          {
            '选项': '源代码',
            '获取方式': '[GitHub 仓库](https://github.com/tyabu12/pastura)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            '选项': '美国 App Store 价格',
            '获取方式': '据开发者称免费，无应用内购买',
          },
        ],
        note: '评测版本：1.3，据 App Store 查询日期为2026年9月28日，是核查时开发方的最新更新。应用本身据页面约24 MB，模型需另行下载。商店的设备列表也列出了较新的 iPad，而官网只提到 iPhone。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Pastura 需要 iOS 18.0 或更高版本，据开发者称，还需约6.5 GB 内存的 iPhone 15 Pro 或更新机型。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'iOS 18.0 或更高版本',
          },
          {
            '项目': '设备',
            '来源的说法': 'iPhone 15 Pro 或更新；iPhone 15 及更早不在范围内',
          },
          {
            '项目': '内存',
            '来源的说法': '设备端模型约6.5 GB RAM',
          },
          {
            '项目': '模型',
            '来源的说法': 'Gemma 4 E2B 或 Qwen 3 4B，官网称各约3 GB',
          },
          {
            '项目': '网络',
            '来源的说法': '首次下载模型建议使用 Wi-Fi',
          },
          {
            '项目': '语言',
            '来源的说法': '商店页面显示英语和日语',
          },
        ],
        note: '开发者称在 iPhone 16e 上测得约每秒9到16个 token；你的 iPhone 上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自商店页面、官网或仓库，没有一项经过测试。**',
        ],
        items: [
          '**内置场景。** 据场景指南，有 Word Wolf、囚徒困境、Bokete 和 Score Race 等预设。',
          '**自定义场景。** 可视化编辑器可设置名称、角色、阶段和胜利条件，也可用 YAML 完全控制。',
          '**可切换模型。** 目前是 Gemma 4 E2B 和 Qwen 3 4B；开发者称还会增加更多模型。',
          '**共享场景。** 精选库，目前仅官方推荐，可一键导入。',
          '**实时视图。** 发言、内心独白、投票和得分实时出现，并显示每秒 token 数。',
          '**导出。** 任何一次运行都可导出为 Markdown。',
          '**温控。** 据官网，应用会监测温度状态，手机发热时放慢推理。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据其隐私政策（2026年4月25日生效），Pastura 不收集个人数据，没有账号系统，也不含第三方分析、广告或崩溃报告 SDK。** App Store 隐私标签为“未收集数据”，政策称所有模拟都用 llama.cpp 在设备上运行。',
          '政策列出两类外发请求：打开共享场景时，从 GitHub 托管的内容获取索引；安装或切换模型时，从 Hugging Face 下载。这两个服务会按各自的政策看到你的 IP 地址和标准 User-Agent 字符串。政策还称，未来版本可能提供可选、需主动开启的云端功能，上线前会先修订政策并写明服务提供方，设备端运行仍是默认。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量。政策称适合13岁以上，而商店标注为12+。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有 iPhone 15 Pro 或更新机型、想知道** 小型本地 AI 模型在扮演角色、投票或虚张声势时如何表现的人。',
          '**编写场景的人**，想用另一个模型重跑同一场景并对比。',
          '**想要设备端 AI 应用的人**：无需账号、广告或订阅，也不需要聊天。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**速度与电池。** 只有开发者自己给出的一款 iPhone 的数字，未能复现。',
          '**隐私说法。** “不收集数据”和“全部在设备上运行”没有用网络流量核实。',
          '**模型质量。** 没有核实任何基准测试或示例输出；官网的示例运行是开发者的演示。',
          '**开发者身份。** 卖家是个人开发者；政策没有地址，也没有找到法律声明页面。',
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
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iPhone、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '可在设备上对文档提问的离线聊天应用',
          },
          {
            '应用': '[KernelAI](/zh/power-local-llm/kernelai-review)',
            '平台': 'iPhone、iPad、Android',
            '价格 / 许可证': '免费 / 闭源',
            '主要区别': '下载开放模型并在手机上运行的聊天应用',
          },
          {
            '应用': '[CAMEL](/zh/power-local-llm/camel-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '面向开发者的多智能体社会 Python 框架',
          },
          {
            '应用': '[CrewAI](/zh/power-local-llm/crewai-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '基于角色的多智能体工作流 Python 框架',
          },
        ],
        note: '竞品信息经常变化，请在各应用自己的页面确认当前价格、许可证和平台。它们均未与 Pastura 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '哪些 iPhone 能运行 Pastura？',
            a: '据开发者称，是 iOS 18 或更高版本的 iPhone 15 Pro 及更新机型，因为模型需要约6.5 GB 内存。',
          },
          {
            q: '能在 Pastura 里和智能体聊天吗？',
            a: '不能，这是有意设计。据开发者称，它是用来观察智能体的应用，一旦参与就会改变它们的行为。',
          },
          {
            q: 'Pastura 会把我的场景发送到服务器吗？',
            a: '据开发者称不会：所有模拟都在设备上运行。它列出的两类外发请求是从 Hugging Face 下载模型，以及从 GitHub 获取共享场景索引。PromptQuorum 尚未核实。',
          },
          {
            q: 'Pastura 免费吗？',
            a: '在美国 App Store 免费：页面显示 Free，开发者称没有订阅，也没有应用内购买。源代码以 MIT 许可证发布在 GitHub。',
          },
          {
            q: 'Pastura 的最新版本是什么？',
            a: 'App Store 显示版本1.3，日期为2026年9月28日。2026年12月26日核查。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Pastura 是一款免费 iPhone 应用，据开发者称，它用手机上的本地模型让 AI 智能体演绎你写的场景，并且不收集数据。另一方面，它需要 iPhone 15 Pro 或更新机型和约3 GB 的首次下载，只有两个模型，不能聊天，其隐私和速度说法也没有在这里测试。最近一次更新在89天前，依赖它之前请先确认版本。建议在受支持的 iPhone 上用 Wi-Fi 下载后试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 Pastura](https://apps.apple.com/us/app/pastura-local-llms-simulator/id6788409688)：版本1.3、价格、要求和更新说明，2026年12月26日查阅。',
          '[Pastura 官网](https://pastura.app)：产品简介和常见问题，2026年12月26日查阅。',
          '[Pastura 隐私政策](https://pastura.app/legal/privacy-policy/)：2026年4月25日生效。',
          '[Pastura 支持页面](https://pastura.app/support/)：支持的设备。',
          '[Pastura 场景指南](https://pastura.app/docs/scenario/)：场景格式与预设。',
          '[GitHub 上的 Pastura](https://github.com/tyabu12/pastura)：README、许可证和模型列表。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Private Mind 评测](/zh/power-local-llm/private-mind-review)：面向 iPhone 和 Android 的开源离线聊天应用。',
          '[KernelAI 评测](/zh/power-local-llm/kernelai-review)：在手机上运行开放模型的聊天应用。',
          '[CAMEL 评测](/zh/power-local-llm/camel-review)：面向电脑的多智能体框架。',
          '[CrewAI 评测](/zh/power-local-llm/crewai-review)：基于角色的多智能体工作流。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Mobile & Edge LLMs',
    title: 'Pastura 리뷰: iPhone 15 Pro와 약 3 GB 다운로드',
    seoTitle: 'Pastura 리뷰: iPhone 15 Pro와 약 3 GB 다운로드',
    intro: 'Pastura는 제작자에 따르면 로컬 AI 에이전트가 사용자가 쓴 시나리오를 연기하고 사용자는 지켜보기만 하는 무료 iPhone 앱입니다. 이 리뷰는 2026년 12월 26일에 확인한 App Store 정보, 공식 웹사이트, 개인정보 처리방침, GitHub 저장소를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: '무료 iPhone 앱 Pastura는 로컬 AI 에이전트를 지켜보는 앱입니다. iPhone 15 Pro 이상과 최초 약 3 GB 다운로드가 필요합니다. 모델과 데이터 흐름, 한계.',
    twitterDescription: '무료 iPhone 앱 Pastura는 로컬 AI 에이전트를 지켜보는 앱입니다. iPhone 15 Pro 이상과 최초 약 3 GB 다운로드가 필요합니다. 모델과 데이터 흐름, 한계.',
    audience: 'Pastura에 무엇이 필요한지, 어떤 로컬 AI 모델을 쓰는지, 무엇이 휴대폰 밖으로 나가는지, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 iPhone 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Pastura 리뷰',
    targetKeywords: [
      'pastura 리뷰',
      'pastura 앱',
      'pastura local llms simulator',
      'pastura iphone',
      'pastura gemma 4',
      'pastura 멀티 에이전트 시뮬레이터',
      'pastura iphone 15 pro',
    ],
    current_hardware_mentioned: [
      'iPhone',
      'iPad',
    ],
    leadAnswerBlock: '**Pastura(버전 1.3, 2026년 9월 28일 업데이트)는 공식 웹사이트에 따르면 로컬 AI 에이전트가 시나리오를 연기하려면 iPhone 15 Pro 이상과 한 번의 약 3 GB 다운로드가 필요한 무료 iPhone 앱입니다.** 에이전트를 지켜볼 수만 있고 대화할 수는 없습니다. 여기에 적은 내용은 모두 제작자의 설명이며, PromptQuorum은 이 앱을 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: '어떤 iPhone에서 Pastura를 실행할 수 있나요?',
        answer: '제작자에 따르면 iOS 18 이상의 iPhone 15 Pro 이상뿐입니다. 기기 내 모델에 약 6.5 GB의 메모리가 필요하기 때문입니다. 첫 모델(Gemma 4 E2B 또는 Qwen 3 4B)은 각각 약 3 GB를 한 번만 내려받습니다.',
        bullets: [
          'Pastura는 채팅 앱이 아니라 시뮬레이터입니다. 시나리오를 쓰면 발언, 속마음, 투표, 점수가 차례로 나타납니다.',
          'Word Wolf와 죄수의 딜레마 같은 프리셋이 들어 있고, 직접 만든 시나리오는 시각 편집기나 YAML로 작성합니다.',
          '엄선된 공유 시나리오 갤러리는 열 때 GitHub에 호스팅된 콘텐츠에서 가져옵니다.',
          '앱은 무료이고 인앱 결제가 없으며, 소스 코드는 MIT 라이선스로 GitHub에 공개되어 있습니다.',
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
        label: 'Pastura를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Pastura란?',
        anchor: 'what-is-pastura',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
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
            text: 'Pastura는 제작자에 따르면 휴대폰의 로컬 모델로 AI 에이전트가 사용자가 쓴 시나리오를 수행하게 하는 무료 iPhone 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델을 한 번 내려받은 뒤 시나리오를 고르거나 써서 지켜봅니다. 제작자에 따르면 휴대폰 밖으로 나가는 것은 모델 다운로드와 시나리오 갤러리 요청뿐입니다.',
          },
        ],
        items: [
          '유지 관리: App Store 버전 1.3은 2026년 9월 28일자로 이번 확인 89일 전이며 첫 출시는 2026년 7월 23일입니다. 90일 경과 경고는 아직 켜지지 않았습니다.',
          '기기: iOS 18 이상의 iPhone 15 Pro 이상. 제작자에 따르면 그보다 오래된 iPhone은 대상이 아닙니다.',
          '모델: Gemma 4 E2B 또는 Qwen 3 4B. 웹사이트에 따르면 각각 약 3 GB이며 처음 사용할 때 Hugging Face에서 내려받습니다.',
          '제작자: 개인 개발자입니다. 개인정보 처리방침에 주소나 국가가 없어 소재지는 표시하지 않습니다.',
          '근거: App Store 정보, 웹사이트, 개인정보 처리방침, GitHub 저장소(2026년 12월 26일 확인). 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Pastura를 설치, 실행, 측정하지 않았습니다. 아래의 개인정보, 속도, 오프라인 관련 내용은 제작자의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Pastura를 설치하기 전에',
        content: '**Pastura에는 비교적 최신 iPhone과 약 3 GB의 모델 다운로드가 필요하며, 에이전트와 대화할 수는 없습니다.**',
        items: [
          '스토어 설명이 앞세우지 않는 점: [pastura.app의 FAQ](https://pastura.app/)에 따르면 iOS 18 이상의 iPhone 15 Pro 이상에서만 실행되고 첫 다운로드는 약 3 GB입니다.',
          '알려진 한계: 제작자 본인의 수치는 iPhone 16e에서 Gemma 4 E2B로 초당 약 9~16 토큰이며, 긴 세션에서는 어느 정도 발열이 불가피하다고 밝힙니다.',
          '주의할 점: [개인정보 처리방침](https://pastura.app/legal/privacy-policy/)에 따르면 향후 버전에 선택형 클라우드 기능이 추가될 수 있으며, 그 전에 방침이 먼저 개정됩니다. 스토어에는 가벼운 성인 주제와 비속어 표기(12+)가 있으니 사용자의 연령을 확인하십시오.',
          '대안: 휴대폰에서 대화하려면 [Private Mind](/ko/power-local-llm/private-mind-review)나 [KernelAI](/ko/power-local-llm/kernelai-review), 컴퓨터에서 멀티 에이전트 작업을 하려면 [CAMEL](/ko/power-local-llm/camel-review)이나 [CrewAI](/ko/power-local-llm/crewai-review).',
          '이 페이지가 더하는 것: 기기와 다운로드 요건, 두 가지 외부 요청, 버전 날짜를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 26일 확인. PromptQuorum은 Pastura를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-pastura',
        title: 'Pastura란?',
        content: [
          '**Pastura는 여러 AI 에이전트가 하나의 시나리오를 수행하게 하는 iPhone 앱이며, 제작자에 따르면 모든 추론을 휴대폰의 로컬 모델로 처리합니다.** 제작자는 이를 “AIgazing”이라고 부릅니다. 에이전트가 말하고, 생각하고, 투표하고, 점수를 얻는 모습을 지켜볼 뿐 참여할 수는 없습니다. 참여하면 에이전트가 사용자에게 반응하기 시작하기 때문입니다.',
          '개인 개발자가 [App Store](https://apps.apple.com/kr/app/pastura-local-llms-simulator/id6788409688)에서 판매하며 [pastura.app](https://pastura.app)에서 설명합니다. 소스 코드는 [GitHub](https://github.com/tyabu12/pastura)에 있습니다. 시나리오는 페르소나와 단계를 담은 YAML 파일이며, [시나리오 가이드](https://pastura.app/docs/scenario/)에 따르면 시각 편집기로도 만들 수 있습니다. 실행 결과는 Markdown으로 내보낼 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Pastura는 App Store에서 설치하며, 소스 코드는 GitHub에도 공개되어 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'iPhone',
            '입수 방법': '[App Store 페이지](https://apps.apple.com/kr/app/pastura-local-llms-simulator/id6788409688)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[pastura.app](https://pastura.app)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[GitHub 저장소](https://github.com/tyabu12/pastura)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[pastura.app/legal/privacy-policy](https://pastura.app/legal/privacy-policy/)',
          },
          {
            '항목': '미국 App Store 가격',
            '입수 방법': '제작자에 따르면 무료, 인앱 결제 없음',
          },
        ],
        note: '확인한 버전: 1.3. App Store 조회로 2026년 9월 28일자이며, 확인 시점의 개발 측 최신 업데이트입니다. 앱 자체는 페이지에 따르면 약 24 MB이고 모델은 별도로 내려받습니다. 스토어의 지원 기기 목록에는 최신 iPad도 있지만 웹사이트는 iPhone만 설명합니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Pastura에는 iOS 18.0 이상이 필요하며, 제작자에 따르면 메모리 약 6.5 GB의 iPhone 15 Pro 이상이어야 합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'iOS 18.0 이상',
          },
          {
            '항목': '기기',
            '출처의 설명': 'iPhone 15 Pro 이상. iPhone 15 및 이전 모델은 대상 아님',
          },
          {
            '항목': '메모리',
            '출처의 설명': '기기 내 모델용 RAM 약 6.5 GB',
          },
          {
            '항목': '모델',
            '출처의 설명': 'Gemma 4 E2B 또는 Qwen 3 4B, 웹사이트에 따르면 각각 약 3 GB',
          },
          {
            '항목': '네트워크',
            '출처의 설명': '첫 모델 다운로드는 Wi-Fi 권장',
          },
          {
            '항목': '언어',
            '출처의 설명': '스토어 정보에 따르면 영어와 일본어',
          },
        ],
        note: '제작자는 iPhone 16e에서 초당 약 9~16 토큰을 측정했다고 밝힙니다. 사용자의 iPhone에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 스토어 페이지, 웹사이트, 저장소의 내용이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**기본 시나리오.** 시나리오 가이드에 따르면 Word Wolf, 죄수의 딜레마, Bokete, Score Race 같은 프리셋이 있습니다.',
          '**직접 만드는 시나리오.** 시각 편집기에서 이름, 페르소나, 단계, 승리 조건을 설정하거나 YAML로 세밀하게 제어할 수 있습니다.',
          '**모델 교체.** 현재는 Gemma 4 E2B와 Qwen 3 4B이며, 제작자는 모델이 더 추가될 예정이라고 밝힙니다.',
          '**공유 시나리오.** 엄선된 갤러리이며 현재는 공식 선별본만 있고, 한 번 눌러 가져올 수 있습니다.',
          '**실시간 보기.** 발언, 속마음, 투표, 점수가 실시간으로 표시되고 초당 토큰 수도 보입니다.',
          '**내보내기.** 모든 실행을 Markdown으로 내보낼 수 있습니다.',
          '**발열 대응.** 웹사이트에 따르면 앱이 온도 상태를 살피다가 휴대폰이 뜨거워지면 추론 속도를 늦춥니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침(2026년 4월 25일 시행)에 따르면 Pastura는 개인 데이터를 수집하지 않고, 계정 시스템이 없으며, 제3자 분석·광고·충돌 보고 SDK도 포함하지 않습니다.** App Store 개인정보 라벨은 “데이터 수집 안 함”이며, 방침은 모든 시뮬레이션이 llama.cpp로 기기에서 실행된다고 밝힙니다.',
          '방침이 언급하는 외부 요청은 두 가지입니다. 공유 시나리오를 열면 GitHub에 호스팅된 콘텐츠에서 목록을 가져오고, 모델을 설치하거나 바꿀 때 Hugging Face에서 내려받습니다. 두 서비스는 각자의 방침에 따라 사용자의 IP 주소와 표준 User-Agent 문자열을 볼 수 있습니다. 방침은 또한 향후 선택형 클라우드 기능이 생길 수 있고, 출시 전에 방침을 개정해 제공업체를 밝히며, 기기 내 실행이 기본값으로 유지된다고 말합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 방침은 13세 이상이라고 하지만 스토어는 12+로 표시합니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**iPhone 15 Pro 이상을 가지고 있고** 작은 로컬 AI 모델이 역할을 맡거나 투표하거나 허세를 부릴 때 어떻게 행동하는지 궁금한 분.',
          '**시나리오를 쓰는 분.** 같은 시나리오를 다른 모델로 다시 돌려 비교하고 싶은 분.',
          '**기기 안에서 동작하는 AI 앱을 원하는 분.** 계정, 광고, 구독이 없고 채팅은 필요 없는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**속도와 배터리.** 제작자 본인이 밝힌 iPhone 한 기종의 수치뿐이며 재현하지 않았습니다.',
          '**개인정보 관련 설명.** 데이터를 수집하지 않고 기기에서만 처리한다는 주장은 네트워크 트래픽으로 검증하지 않았습니다.',
          '**모델 품질.** 벤치마크나 출력 예시를 검증하지 않았습니다. 웹사이트의 샘플 실행은 제작자의 시연입니다.',
          '**제작자 신원.** 판매자는 개인 개발자이며, 방침에 주소가 없고 사업자 정보 표기도 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iPhone, Android',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '기기 안에서 문서에 질문할 수 있는 오프라인 채팅 앱',
          },
          {
            '앱': '[KernelAI](/ko/power-local-llm/kernelai-review)',
            '플랫폼': 'iPhone, iPad, Android',
            '가격 / 라이선스': '무료 / 비공개 소스',
            '주요 차이': '오픈 모델을 내려받아 휴대폰에서 실행하는 채팅 앱',
          },
          {
            '앱': '[CAMEL](/ko/power-local-llm/camel-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '개발자용 멀티 에이전트 사회 Python 프레임워크',
          },
          {
            '앱': '[CrewAI](/ko/power-local-llm/crewai-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '역할 기반 멀티 에이전트 워크플로 Python 프레임워크',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 자체 페이지에서 확인하십시오. 어느 것도 Pastura와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어떤 iPhone에서 Pastura를 실행할 수 있나요?',
            a: '제작자에 따르면 iOS 18 이상의 iPhone 15 Pro 이상입니다. 모델에 약 6.5 GB의 메모리가 필요하기 때문입니다.',
          },
          {
            q: 'Pastura에서 에이전트와 채팅할 수 있나요?',
            a: '아니요, 의도된 설계입니다. 제작자에 따르면 에이전트를 관찰하는 앱이며, 참여하면 에이전트의 행동이 달라지기 때문입니다.',
          },
          {
            q: 'Pastura는 내 시나리오를 서버로 보내나요?',
            a: '제작자에 따르면 아니요. 모든 시뮬레이션은 기기에서 실행됩니다. 언급된 외부 요청은 Hugging Face의 모델 다운로드와 GitHub의 공유 시나리오 목록입니다. PromptQuorum은 이를 검증하지 않았습니다.',
          },
          {
            q: 'Pastura는 무료인가요?',
            a: '미국 App Store에서는 무료입니다. 제작자는 구독과 인앱 결제가 없다고 밝힙니다. 소스 코드는 MIT 라이선스로 GitHub에 있습니다.',
          },
          {
            q: 'Pastura의 최신 버전은 무엇인가요?',
            a: 'App Store에는 버전 1.3(2026년 9월 28일자)이 표시됩니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Pastura는 제작자에 따르면 휴대폰의 로컬 모델로 AI 에이전트가 사용자의 시나리오를 수행하게 하고 데이터를 수집하지 않는 무료 iPhone 앱입니다. 반면 iPhone 15 Pro 이상과 최초 약 3 GB 다운로드가 필요하고, 모델은 두 개이며, 채팅은 할 수 없고, 개인정보와 속도에 관한 설명은 여기서 테스트하지 않았습니다. 마지막 업데이트는 89일 전이므로 의존하기 전에 버전을 확인하십시오. 지원되는 iPhone에서 다운로드용 Wi-Fi를 이용해 써 보시기 바랍니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Pastura](https://apps.apple.com/kr/app/pastura-local-llms-simulator/id6788409688): 버전 1.3, 가격, 요건, 릴리스 노트(2026년 12월 26일 확인).',
          '[Pastura 웹사이트](https://pastura.app): 제품 개요와 FAQ(2026년 12월 26일 확인).',
          '[Pastura 개인정보 처리방침](https://pastura.app/legal/privacy-policy/): 2026년 4월 25일 시행.',
          '[Pastura 지원 페이지](https://pastura.app/support/): 지원 기기.',
          '[Pastura 시나리오 가이드](https://pastura.app/docs/scenario/): 시나리오 형식과 프리셋.',
          '[GitHub의 Pastura](https://github.com/tyabu12/pastura): README, 라이선스, 모델 목록.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review): iPhone과 Android용 오픈소스 오프라인 채팅 앱.',
          '[KernelAI 리뷰](/ko/power-local-llm/kernelai-review): 오픈 모델을 휴대폰에서 실행하는 채팅 앱.',
          '[CAMEL 리뷰](/ko/power-local-llm/camel-review): 컴퓨터용 멀티 에이전트 프레임워크.',
          '[CrewAI 리뷰](/ko/power-local-llm/crewai-review): 역할 기반 멀티 에이전트 워크플로.',
        ],
      },
    },
  },
}
