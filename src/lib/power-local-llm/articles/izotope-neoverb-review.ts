// iZotope Neoverb review
// Slug: izotope-neoverb-review
// Sources (all read 2026-12-25, no hands-on testing): https://downloads.izotope.com/docs/neoverb/en/index.html, https://izotope.com/products/neoverb, https://www.izotope.com/en/products/release-notes/neoverb-release-notes;
// izotope.com/policies/privacy-policy (effective 2026-12-01), /pages/analytics-opt-in, /pages/software-license-agreement, Mixonline on the Boris FX purchase.
// Version 1.5.0, last upstream update 2026-11-19 (release notes) -> not stale. No heroImage (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    originalSource: 'https://izotope.com/products/neoverb',
    nugget: {
      angle: '1.5.0 drops macOS Sonoma',
      fact: 'Neoverb 1.5.0 (19 November 2026) requires macOS Sequoia 15.8 or later on the Mac; its release notes say Sonoma support was dropped.',
      sourceUrl: 'https://www.izotope.com/en/products/release-notes/neoverb-release-notes',
      readDate: '2026-12-25',
    },
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope Neoverb Review: AI-Assisted Reverb Plug-in',
    seoTitle: 'iZotope Neoverb Review: 1.5.0 Drops macOS Sonoma Support',
    intro: 'iZotope Neoverb is a $99 reverb plug-in for Mac and Windows with an assistant that listens to your material and proposes a reverb. Version 1.5.0 is dated 19 November 2026; the version before it, 1.4.0, dates from March 2025.',
    metaDescription: 'Neoverb 1.5.0 needs macOS Sequoia or later on the Mac. What the Reverb Assistant does, the $99 price, plug-in formats and what stays unverified.',
    twitterDescription: 'Neoverb review: what the Reverb Assistant and AI-powered EQ do, the new macOS floor, price and formats.',
    audience: 'Music producers who want to know what Neoverb’s assistant does on their own computer before buying.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb review',
    targetKeywords: [
      'izotope neoverb review',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb local AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverb is a locally installed reverb plug-in whose assistant analyses your audio and sets up the reverb and EQ.** **Version 1.5.0 no longer lists macOS Sonoma, so check your Mac before updating.**',
    quickAnswerTop: {
      en: {
        question: 'What does the AI in Neoverb actually do?',
        answer: 'According to iZotope’s user guide, Reverb Assistant uses artificial intelligence to analyse your music while it plays and then adjusts the basic reverb settings. Its EQ section also listens for muddiness and masking.',
        bullets: [
          '$99 list price on the product page.',
          'Ships as AAX, AU, VST3 and VST2, 64-bit only.',
          'A free trial is offered; the pages read do not state its length.',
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
        label: 'What Is iZotope Neoverb?',
        anchor: 'what-is',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What the Vendor Documents',
        anchor: 'key-features',
      },
      {
        label: 'Local Processing and Data',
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
            text: 'iZotope Neoverb is a reverb plug-in that helps you pick and tone a room or hall sound for a track.',
          },
          {
            type: 'plain-terms',
            text: 'You play your track, answer a few style choices, and the plug-in suggests a reverb you can then adjust.',
          },
        ],
        items: [
          'Release: version 1.5.0, dated 19 November 2026, so no stale-project warning applies.',
          'Assistant: AI-based setup that listens to the track, per the user guide.',
          'Mac users: macOS Sequoia 15.8 or later is now required.',
          'Price: $99, one plug-in.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on iZotope’s product pages, release notes, user guide and legal pages, read on 25 December 2026. PromptQuorum has not installed or tested iZotope Neoverb, so sound quality and performance are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is iZotope Neoverb?',
        content: [
          '**Neoverb blends up to three reverbs with a Blend Pad and shapes them with EQ, using engines from Exponential Audio.** Reverb Assistant offers a four-step setup; an advanced panel exposes the settings it changed.',
          'iZotope has belonged to [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) since July 2026; before that it was part of Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**$99 list price on the product page.** A free trial is offered; the pages read do not state its length.',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Website',
            Details: '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            Option: 'Price',
            Details: '$99',
          },
          {
            Option: 'Trial',
            Details: 'Offered; length not stated',
          },
          {
            Option: 'Platforms',
            Details: 'Mac and Windows (plug-in)',
          },
          {
            Option: 'Privacy policy',
            Details: '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            Option: 'Licence',
            Details: 'Proprietary, closed source; [licence agreement](https://izotope.com/pages/software-license-agreement) with Boris FX, Inc.',
          },
        ],
        note: 'Prices are the US-dollar prices shown on izotope.com.',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Operating system:** macOS Sequoia 15.8, Tahoe 26.7 or Golden Gate 27.2 (Intel or Apple silicon); Windows 10 22H2 or 11 24H2. The 1.5.0 notes say Sonoma was dropped.',
          '**Formats:** AAX, AU, VST2 and VST3, 64-bit only. You need a host program; no standalone app is listed.',
          '**Trial:** offered on the product page without a stated length.',
          '**Release pace:** 1.5.0 is mostly compatibility, display and licensing work, not new reverb features.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Vendor Documents',
        items: [
          '**Reverb Assistant.** Analyses the playing audio and sets basic and advanced controls.',
          '**Blend Pad.** Morphs among three reverb engines.',
          '**AI-powered EQ and Unmask.** Reduce build-up in the reverb and clashes with the dry signal.',
          '**Auto Cut.** Compares input and reverb output and suggests where to cut the input.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Local Processing and Data',
        content: [
          '**iZotope Neoverb is installed software that runs inside your own computer’s audio programs; none of the pages read describes uploading your audio for processing.** iZotope’s [analytics opt-in page](https://izotope.com/pages/analytics-opt-in) says: "We do not collect, listen to, or upload your audio files or samples." It does list system details, crash logs and feature usage, and says you can switch Usage Data off in the Product Portal preferences. That page still names Native Instruments USA as the company.',
          'The [privacy policy](https://izotope.com/policies/privacy-policy), effective 1 December 2026, names Artel Software, Inc., a Florida company that operates the iZotope brand, as controller. It also lists audio content that users upload or transmit through its "Services", which it says may be used for research and development. It does not spell out whether that covers audio handled inside the plug-ins, so ask iZotope before working with confidential material.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Producers who want a usable reverb quickly** and still adjust details afterwards.',
          '**Mixers working on vocals** who often fight muddy reverb tails.',
          '**Anyone preferring an installed plug-in** to an online processing service.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**How the suggestions sound.** PromptQuorum ran no audio through Neoverb.',
          '**Processor load and latency.** The pages read give no figures.',
          '**Trial length.** Not stated on the pages read.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'Price / licence',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[iZotope Nectar](/power-local-llm/izotope-nectar-review)',
            Platforms: 'Mac, Windows',
            'Price / licence': 'Paid, closed source',
            'Key difference': 'Vocal production chain with an assistant',
          },
          {
            Tool: '[iZotope Ozone](/power-local-llm/izotope-ozone-review)',
            Platforms: 'Mac, Windows',
            'Price / licence': 'Paid, closed source',
            'Key difference': 'Mastering suite for the final stereo mix',
          },
        ],
        note: 'Check current price, licence and platforms on each tool’s own page; none of them was tested against iZotope Neoverb.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Neoverb a convolution reverb?',
            a: 'The pages read describe three algorithmic reverb engines from Exponential Audio and do not mention impulse responses.',
          },
          {
            q: 'Can I use it without the assistant?',
            a: 'Yes. The advanced panel and presets give direct control over the reverb.',
          },
          {
            q: 'Is Neoverb also sold with Ozone or Nectar?',
            a: 'iZotope sells bundles; check the bundle page you consider, because PromptQuorum did not verify which ones include Neoverb.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Neoverb is a focused, inexpensive choice for producers who want help setting up reverb inside their own DAW. It is a mature plug-in whose latest update is about compatibility, and Mac users on Sonoma cannot use that update per the listed requirements. PromptQuorum has not judged how it sounds.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — product page, read 25 December 2026.',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — release notes: version numbers and dates.',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — user guide.',
          '[iZotope legal pages](https://izotope.com/policies/privacy-policy) — privacy policy, analytics page and licence agreement. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — report on the acquisition by Boris FX, July 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[iZotope Nectar](/power-local-llm/izotope-nectar-review) — Vocal production chain with an assistant',
          '[iZotope Ozone](/power-local-llm/izotope-ozone-review) — Mastering suite for the final stereo mix',
          '[Local LLM Software Directory](/directory) — the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'iZotope Neoverb Review: AI-Assisted Reverb Plug-in',
      description: 'Neoverb 1.5.0 needs macOS Sequoia or later on the Mac. What the Reverb Assistant does, the $99 price, plug-in formats and what stays unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/izotope-neoverb-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      about: [
        {
          '@type': 'Thing',
          name: 'iZotope Neoverb',
        },
        {
          '@type': 'Thing',
          name: 'Boris FX',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/izotope-neoverb-review',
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
          name: 'iZotope Neoverb Review',
          item: 'https://www.promptquorum.com/power-local-llm/izotope-neoverb-review',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope Neoverb im Überblick: Hall-Plug-in mit KI-Assistent',
    seoTitle: 'iZotope Neoverb: Version 1.5.0 streicht macOS Sonoma',
    intro: 'iZotope Neoverb ist ein Hall-Plug-in für $99 auf Mac und Windows. Ein Assistent hört Ihr Material und schlägt einen Hall vor. Version 1.5.0 ist auf den 19. November 2026 datiert, die Vorgängerversion 1.4.0 stammt von März 2025.',
    metaDescription: 'Neoverb 1.5.0 braucht auf dem Mac mindestens macOS Sequoia. Was der Reverb Assistant tut, Preis $99, Plug-in-Formate und was ungeprüft bleibt.',
    twitterDescription: 'Neoverb: was Reverb Assistant und KI-gestützter EQ tun, die neue macOS-Untergrenze, Preis und Formate.',
    audience: 'Musikproduzenten, die vor dem Kauf wissen wollen, was der Assistent von Neoverb auf dem eigenen Rechner macht.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb Test',
    targetKeywords: [
      'izotope neoverb Test',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb lokale KI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverb ist ein lokal installiertes Hall-Plug-in, dessen Assistent Ihr Audio analysiert und Hall und EQ einstellt.** **Version 1.5.0 führt macOS Sonoma nicht mehr auf; prüfen Sie Ihren Mac vor dem Update.**',
    quickAnswerTop: {
      de: {
        question: 'Was macht die KI in Neoverb?',
        answer: 'Laut Handbuch analysiert der Reverb Assistant mit künstlicher Intelligenz die laufende Musik und stellt danach die Grundparameter des Halls ein. Der EQ achtet außerdem auf Mulm und Maskierung.',
        bullets: [
          'Listenpreis $99 laut Produktseite.',
          'Formate: AAX, AU, VST3 und VST2, nur 64 Bit.',
          'Es gibt eine Testversion; die Dauer nennen die gelesenen Seiten nicht.',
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
        label: 'Was ist iZotope Neoverb?',
        anchor: 'what-is',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was der Hersteller dokumentiert',
        anchor: 'key-features',
      },
      {
        label: 'Lokale Verarbeitung und Daten',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es sich eignet',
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
            text: 'iZotope Neoverb ist ein Hall-Plug-in, das beim Auswählen und Abstimmen eines Raumklangs für eine Spur hilft.',
          },
          {
            type: 'plain-terms',
            text: 'Sie spielen die Spur ab, treffen ein paar Stilentscheidungen und erhalten einen Hallvorschlag zum Nachregeln.',
          },
        ],
        items: [
          'Stand: Version 1.5.0 vom 19. November 2026, daher kein Warnhinweis.',
          'Assistent: laut Handbuch KI-gestützte Einrichtung, die der Spur zuhört.',
          'Mac: nun ist macOS Sequoia 15.8 oder neuer nötig.',
          'Preis: $99 für das einzelne Plug-in.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf Produktseiten, Versionshinweise, Handbuch und Rechtstexte von iZotope, gelesen am 25. Dezember 2026. PromptQuorum hat iZotope Neoverb weder installiert noch getestet; Klangqualität und Leistung werden nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist iZotope Neoverb?',
        content: [
          '**Neoverb mischt bis zu drei Hallräume über ein Blend Pad und formt sie mit EQ; die Engines stammen von Exponential Audio.** Der Reverb Assistant richtet in vier Schritten ein, das Advanced Panel zeigt die geänderten Werte.',
          'iZotope gehört seit Juli 2026 zu [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope); zuvor war es Teil von Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Listenpreis $99 laut Produktseite.** Es gibt eine Testversion; die Dauer nennen die gelesenen Seiten nicht.',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            Punkt: 'Preis',
            Angaben: '$99',
          },
          {
            Punkt: 'Testversion',
            Angaben: 'Angeboten; Dauer nicht genannt',
          },
          {
            Punkt: 'Plattformen',
            Angaben: 'Mac und Windows (Plug-in)',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            Punkt: 'Lizenz',
            Angaben: 'Proprietär, kein Quellcode; [Lizenzvertrag](https://izotope.com/pages/software-license-agreement) mit Boris FX, Inc.',
          },
        ],
        note: 'Die Preise sind die auf izotope.com gezeigten US-Dollar-Preise; Preise in Deutschland können abweichen.',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Betriebssystem:** macOS Sequoia 15.8, Tahoe 26.7 oder Golden Gate 27.2 (Intel oder Apple Silicon); Windows 10 22H2 oder 11 24H2. Laut den Hinweisen zu 1.5.0 entfiel Sonoma.',
          '**Formate:** AAX, AU, VST2 und VST3, nur 64 Bit. Sie brauchen ein Host-Programm; eine eigenständige App ist nicht genannt.',
          '**Test:** auf der Produktseite angeboten, ohne Angabe der Dauer.',
          '**Entwicklung:** 1.5.0 betrifft vor allem Kompatibilität, Darstellung und Lizenzierung, nicht neue Hallfunktionen.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was der Hersteller dokumentiert',
        items: [
          '**Reverb Assistant.** Analysiert das laufende Audio und setzt Grund- und Detailregler.',
          '**Blend Pad.** Überblendet zwischen drei Hall-Engines.',
          '**KI-gestützter EQ und Unmask.** Verringern Aufstauungen im Hall und Überdeckung des Direktsignals.',
          '**Auto Cut.** Vergleicht Eingang und Hallausgang und schlägt Schnittfrequenzen für den Eingang vor.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Lokale Verarbeitung und Daten',
        content: [
          '**iZotope Neoverb ist installierte Software, die in den Audioprogrammen auf Ihrem eigenen Rechner läuft; keine der gelesenen Seiten beschreibt, dass Ihr Audio zur Verarbeitung hochgeladen wird.** Auf der [Analytics-Opt-in-Seite](https://izotope.com/pages/analytics-opt-in) von iZotope steht: „We do not collect, listen to, or upload your audio files or samples.“ Die Seite nennt aber Systemdaten, Absturzprotokolle und Funktionsnutzung und erklärt, dass sich „Usage Data“ in den Einstellungen des Product Portal abschalten lässt. Als Unternehmen nennt sie noch Native Instruments USA.',
          'Die [Datenschutzerklärung](https://izotope.com/policies/privacy-policy), gültig ab 1. Dezember 2026, nennt Artel Software, Inc., ein Unternehmen aus Florida, das die Marke iZotope betreibt, als Verantwortlichen. Sie führt außerdem Audioinhalte auf, die Nutzer über die „Services“ hochladen oder übertragen und die laut Erklärung für Forschung und Entwicklung genutzt werden können. Ob das auch in den Plug-ins verarbeitetes Audio umfasst, wird nicht ausgeführt; fragen Sie bei vertraulichem Material vorher bei iZotope nach.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Produzenten, die schnell einen brauchbaren Hall wollen** und danach nachjustieren.',
          '**Mischende mit viel Gesang**, die oft mit matschigen Hallfahnen kämpfen.',
          '**Wer ein installiertes Plug-in** einem Online-Dienst vorzieht.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Klang der Vorschläge.** PromptQuorum hat kein Audio durch Neoverb geschickt.',
          '**Prozessorlast und Latenz.** Die gelesenen Seiten nennen keine Werte.',
          '**Dauer der Testversion.** Nicht angegeben.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Werkzeug',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            Werkzeug: '[iZotope Nectar](/de/power-local-llm/izotope-nectar-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig, proprietär',
            Unterschied: 'Vocal-Produktionskette mit Assistent',
          },
          {
            Werkzeug: '[iZotope Ozone](/de/power-local-llm/izotope-ozone-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig, proprietär',
            Unterschied: 'Mastering-Suite für den fertigen Stereomix',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Werkzeugs; keines wurde mit iZotope Neoverb verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Neoverb ein Faltungshall?',
            a: 'Die gelesenen Seiten beschreiben drei algorithmische Hall-Engines von Exponential Audio und erwähnen keine Impulsantworten.',
          },
          {
            q: 'Geht es auch ohne Assistent?',
            a: 'Ja. Advanced Panel und Presets erlauben direkte Einstellung.',
          },
          {
            q: 'Ist Neoverb in Paketen enthalten?',
            a: 'iZotope verkauft Bundles; prüfen Sie die jeweilige Bundle-Seite, denn PromptQuorum hat nicht geprüft, welche Neoverb enthalten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Neoverb ist eine fokussierte, günstige Wahl für alle, die beim Einrichten von Hall in der eigenen DAW Hilfe möchten. Das Plug-in ist ausgereift, das jüngste Update betrifft die Kompatibilität, und laut Anforderungen bleibt Sonoma außen vor. Den Klang hat PromptQuorum nicht bewertet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — Produktseite, gelesen am 25. Dezember 2026.',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — Versionshinweise: Versionsnummern und Daten.',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — Benutzerhandbuch.',
          '[Rechtstexte von iZotope](https://izotope.com/policies/privacy-policy) — Datenschutzerklärung, Analytics-Seite und Lizenzvertrag. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Bericht zur Übernahme durch Boris FX, Juli 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[iZotope Nectar](/de/power-local-llm/izotope-nectar-review) — Vocal-Produktionskette mit Assistent',
          '[iZotope Ozone](/de/power-local-llm/izotope-ozone-review) — Mastering-Suite für den fertigen Stereomix',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Reseña de iZotope Neoverb: reverb con asistente de IA',
    seoTitle: 'iZotope Neoverb: la 1.5.0 deja fuera macOS Sonoma',
    intro: 'iZotope Neoverb es un plug-in de reverberación de $99 para Mac y Windows con un asistente que escucha tu material y propone una reverb. La versión 1.5.0 tiene fecha del 19 de noviembre de 2026; la anterior, 1.4.0, es de marzo de 2025.',
    metaDescription: 'Neoverb 1.5.0 requiere macOS Sequoia o posterior en Mac. Qué hace Reverb Assistant, el precio de $99, los formatos del plug-in y lo que no se verificó.',
    twitterDescription: 'Neoverb: qué hacen Reverb Assistant y el ecualizador con IA, el nuevo mínimo de macOS, precio y formatos.',
    audience: 'Productores que quieren saber qué hace el asistente de Neoverb en su propio equipo antes de comprar.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb reseña',
    targetKeywords: [
      'izotope neoverb reseña',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverb es un plug-in de reverb que se instala en tu equipo; su asistente analiza el audio y ajusta reverb y ecualización.** **La versión 1.5.0 ya no incluye macOS Sonoma, así que revisa tu Mac antes de actualizar.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué hace la IA de Neoverb?',
        answer: 'Según el manual, Reverb Assistant usa inteligencia artificial para analizar la música mientras suena y después ajusta los parámetros básicos. El ecualizador también vigila el embarrado y el enmascaramiento.',
        bullets: [
          'Precio de lista $99 según la página del producto.',
          'Formatos AAX, AU, VST3 y VST2, solo 64 bits.',
          'Hay prueba gratuita; las páginas leídas no indican su duración.',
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
        label: '¿Qué es iZotope Neoverb?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'Lo que documenta el fabricante',
        anchor: 'key-features',
      },
      {
        label: 'Procesamiento local y datos',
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
            text: 'iZotope Neoverb es un plug-in de reverberación que ayuda a elegir y afinar el sonido de sala de una pista.',
          },
          {
            type: 'plain-terms',
            text: 'Reproduces la pista, eliges algunas opciones de estilo y recibes una propuesta que puedes retocar.',
          },
        ],
        items: [
          'Versión 1.5.0, del 19 de noviembre de 2026, sin aviso de abandono.',
          'Asistente: configuración basada en IA que escucha la pista, según el manual.',
          'Mac: ahora hace falta macOS Sequoia 15.8 o posterior.',
          'Precio: $99 por el plug-in.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en las páginas de producto, las notas de versión, el manual y los textos legales de iZotope, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado iZotope Neoverb, así que no valora la calidad del sonido ni el rendimiento.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es iZotope Neoverb?',
        content: [
          '**Neoverb mezcla hasta tres reverberaciones con un Blend Pad y las moldea con ecualización, con motores de Exponential Audio.** Reverb Assistant configura en cuatro pasos y un panel avanzado muestra lo que cambió.',
          'iZotope pertenece a [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julio de 2026; antes formaba parte de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Precio de lista $99 según la página del producto.** Hay prueba gratuita; las páginas leídas no indican su duración.',
        ],
        columns: [
          'Dato',
          'Detalles',
        ],
        rows: [
          {
            Dato: 'Sitio web',
            Detalles: '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            Dato: 'Precio',
            Detalles: '$99',
          },
          {
            Dato: 'Prueba',
            Detalles: 'Disponible; duración no indicada',
          },
          {
            Dato: 'Plataformas',
            Detalles: 'Mac y Windows (plug-in)',
          },
          {
            Dato: 'Política de privacidad',
            Detalles: '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            Dato: 'Licencia',
            Detalles: 'Propietaria, sin código fuente; [contrato de licencia](https://izotope.com/pages/software-license-agreement) con Boris FX, Inc.',
          },
        ],
        note: 'Los precios son los que izotope.com muestra en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales.',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Sistema:** macOS Sequoia 15.8, Tahoe 26.7 o Golden Gate 27.2 (Intel o Apple silicon); Windows 10 22H2 u 11 24H2. Las notas de la 1.5.0 indican que se retiró Sonoma.',
          '**Formatos:** AAX, AU, VST2 y VST3, solo 64 bits. Necesitas un programa anfitrión; no figura aplicación independiente.',
          '**Prueba:** la ofrece la página del producto sin indicar plazo.',
          '**Ritmo:** la 1.5.0 trata sobre todo compatibilidad, pantalla y licencias, no funciones nuevas de reverb.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que documenta el fabricante',
        items: [
          '**Reverb Assistant.** Analiza el audio en reproducción y ajusta controles básicos y avanzados.',
          '**Blend Pad.** Funde entre tres motores de reverberación.',
          '**Ecualización con IA y Unmask.** Reducen la acumulación y el choque con la señal seca.',
          '**Auto Cut.** Compara entrada y salida y sugiere dónde recortar la entrada.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Procesamiento local y datos',
        content: [
          '**iZotope Neoverb es software instalado que funciona dentro de los programas de audio de tu propio ordenador; ninguna de las páginas leídas describe que tu audio se suba para procesarlo.** La [página de consentimiento de analíticas](https://izotope.com/pages/analytics-opt-in) de iZotope dice: "We do not collect, listen to, or upload your audio files or samples." Sí enumera datos del sistema, registros de fallos y uso de funciones, e indica que "Usage Data" puede desactivarse en las preferencias de Product Portal. Esa página aún nombra a Native Instruments USA como empresa.',
          'La [política de privacidad](https://izotope.com/policies/privacy-policy), en vigor desde el 1 de diciembre de 2026, nombra como responsable a Artel Software, Inc., una empresa de Florida que gestiona la marca iZotope. También menciona el contenido de audio que los usuarios suben o transmiten a través de sus "Services", que según la política puede usarse para investigación y desarrollo. No aclara si incluye el audio tratado dentro de los plug-ins, así que pregunta a iZotope antes de trabajar con material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Productores que quieren una reverb útil rápido** y retocarla después.',
          '**Quienes mezclan voces** y luchan con colas embarradas.',
          '**Quien prefiere un plug-in instalado** a un servicio en línea.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Cómo suenan las propuestas.** PromptQuorum no procesó audio con Neoverb.',
          '**Carga de CPU y latencia.** Las páginas leídas no dan cifras.',
          '**Duración de la prueba.** No se indica.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[iZotope Nectar](/es/power-local-llm/izotope-nectar-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago, propietario',
            'Diferencia principal': 'Cadena de producción vocal con asistente',
          },
          {
            Herramienta: '[iZotope Ozone](/es/power-local-llm/izotope-ozone-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago, propietario',
            'Diferencia principal': 'Suite de masterización para la mezcla final',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada herramienta; ninguna se ha probado frente a iZotope Neoverb.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es una reverb de convolución?',
            a: 'Las páginas leídas describen tres motores algorítmicos de Exponential Audio y no mencionan respuestas de impulso.',
          },
          {
            q: '¿Puedo usarlo sin el asistente?',
            a: 'Sí. El panel avanzado y los presets permiten control directo.',
          },
          {
            q: '¿Viene en algún paquete?',
            a: 'iZotope vende paquetes; revisa la página del que te interese, porque PromptQuorum no comprobó cuáles incluyen Neoverb.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Neoverb es una opción concreta y económica para quien quiere ayuda al configurar reverb en su propio DAW. Es un plug-in maduro cuya última actualización es de compatibilidad, y según los requisitos no sirve en Sonoma. PromptQuorum no ha valorado el sonido.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — página de producto, leída el 25 de diciembre de 2026.',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — notas de versión: números y fechas.',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — manual de usuario.',
          '[Textos legales de iZotope](https://izotope.com/policies/privacy-policy) — política de privacidad, página de analíticas y contrato de licencia. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — noticia sobre la compra por Boris FX, julio de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[iZotope Nectar](/es/power-local-llm/izotope-nectar-review) — Cadena de producción vocal con asistente',
          '[iZotope Ozone](/es/power-local-llm/izotope-ozone-review) — Suite de masterización para la mezcla final',
          '[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Avis sur iZotope Neoverb : réverbération assistée par IA',
    seoTitle: 'iZotope Neoverb : la 1.5.0 abandonne macOS Sonoma',
    intro: 'iZotope Neoverb est un plug-in de réverbération à $99 pour Mac et Windows, doté d’un assistant qui écoute votre son et propose une réverbération. La version 1.5.0 est datée du 19 novembre 2026 ; la précédente, 1.4.0, remonte à mars 2025.',
    metaDescription: 'Neoverb 1.5.0 exige macOS Sequoia ou plus récent sur Mac. Rôle du Reverb Assistant, tarif de $99, formats du plug-in et les points non vérifiés.',
    twitterDescription: 'Neoverb : rôle du Reverb Assistant et de l’EQ assisté par IA, nouveau seuil macOS, prix et formats.',
    audience: 'Producteurs qui veulent savoir ce que fait l’assistant de Neoverb sur leur ordinateur avant d’acheter.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb avis',
    targetKeywords: [
      'izotope neoverb avis',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb IA locale',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverb est un plug-in de réverbération installé sur votre machine : son assistant analyse le son et règle réverbération et égalisation.** **La version 1.5.0 ne mentionne plus macOS Sonoma : vérifiez votre Mac avant la mise à jour.**',
    quickAnswerTop: {
      fr: {
        question: 'Que fait l’IA dans Neoverb ?',
        answer: 'Selon le manuel, Reverb Assistant utilise l’intelligence artificielle pour analyser la musique pendant la lecture, puis ajuste les réglages de base. L’égaliseur surveille aussi les résonances boueuses et le masquage.',
        bullets: [
          'Prix catalogue de $99 sur la page produit.',
          'Formats AAX, AU, VST3 et VST2, 64 bits uniquement.',
          'Un essai est proposé ; sa durée n’est pas indiquée sur les pages lues.',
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
        label: 'Qu’est-ce que iZotope Neoverb ?',
        anchor: 'what-is',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Ce que documente l’éditeur',
        anchor: 'key-features',
      },
      {
        label: 'Traitement local et données',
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
            text: 'iZotope Neoverb est un plug-in de réverbération qui aide à choisir et à sculpter l’espace sonore d’une piste.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lancez la piste, faites quelques choix de style et obtenez une proposition que vous pouvez retoucher.',
          },
        ],
        items: [
          'Version 1.5.0 du 19 novembre 2026 : aucun avertissement d’abandon.',
          'Assistant : réglage par IA qui écoute la piste, selon le manuel.',
          'Mac : il faut désormais macOS Sequoia 15.8 ou ultérieur.',
          'Prix : $99 pour le plug-in.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur les pages produit, les notes de version, le manuel et les pages juridiques d’iZotope, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé iZotope Neoverb : la qualité sonore et les performances ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que iZotope Neoverb ?',
        content: [
          '**Neoverb mélange jusqu’à trois réverbérations avec un Blend Pad et les sculpte à l’égaliseur, avec des moteurs d’Exponential Audio.** Reverb Assistant configure en quatre étapes et un panneau avancé montre ce qui a changé.',
          'iZotope appartient à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) depuis juillet 2026 ; auparavant, il faisait partie de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Prix catalogue de $99 sur la page produit.** Un essai est proposé ; sa durée n’est pas indiquée sur les pages lues.',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            'Élément': 'Prix',
            'Détails': '$99',
          },
          {
            'Élément': 'Essai',
            'Détails': 'Proposé ; durée non indiquée',
          },
          {
            'Élément': 'Plateformes',
            'Détails': 'Mac et Windows (plug-in)',
          },
          {
            'Élément': 'Politique de confidentialité',
            'Détails': '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            'Élément': 'Licence',
            'Détails': 'Propriétaire, code fermé ; [contrat de licence](https://izotope.com/pages/software-license-agreement) avec Boris FX, Inc.',
          },
        ],
        note: 'Les prix sont ceux qu’affiche izotope.com en dollars américains ; les prix en France peuvent varier.',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Système :** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2 (Intel ou Apple silicon) ; Windows 10 22H2 ou 11 24H2. Les notes de la 1.5.0 indiquent le retrait de Sonoma.',
          '**Formats :** AAX, AU, VST2 et VST3, 64 bits uniquement. Un logiciel hôte est nécessaire ; aucune application autonome n’est mentionnée.',
          '**Essai :** proposé sur la page produit, sans durée indiquée.',
          '**Évolution :** la 1.5.0 porte surtout sur la compatibilité, l’affichage et les licences, pas sur de nouvelles fonctions de réverbération.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que documente l’éditeur',
        items: [
          '**Reverb Assistant.** Analyse le son en lecture et règle les commandes de base et avancées.',
          '**Blend Pad.** Passe d’un moteur à l’autre parmi trois.',
          '**EQ assisté par IA et Unmask.** Limitent l’accumulation et le conflit avec le son direct.',
          '**Auto Cut.** Compare entrée et sortie de réverbération et suggère où couper l’entrée.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Traitement local et données',
        content: [
          '**iZotope Neoverb est un logiciel installé qui fonctionne dans les programmes audio de votre propre ordinateur ; aucune des pages consultées ne décrit un envoi de votre audio pour traitement.** La [page de consentement aux statistiques](https://izotope.com/pages/analytics-opt-in) d’iZotope indique : « We do not collect, listen to, or upload your audio files or samples. » Elle cite en revanche des données système, des journaux de plantage et l’usage des fonctions, et précise que « Usage Data » peut être désactivé dans les préférences de Product Portal. La page nomme encore Native Instruments USA comme société.',
          'La [politique de confidentialité](https://izotope.com/policies/privacy-policy), en vigueur au 1er décembre 2026, désigne comme responsable Artel Software, Inc., société de Floride qui exploite la marque iZotope. Elle mentionne aussi les contenus audio que les utilisateurs envoient ou transmettent via ses « Services », qui peuvent selon elle servir à la recherche et au développement. Elle ne précise pas si cela couvre l’audio traité dans les plug-ins : interrogez iZotope avant de travailler sur des documents confidentiels.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Producteurs qui veulent vite une réverbération exploitable** puis l’affiner.',
          '**Mixeurs de voix** qui luttent contre les queues boueuses.',
          '**Ceux qui préfèrent un plug-in installé** à un service en ligne.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Le son des propositions.** PromptQuorum n’a traité aucun audio avec Neoverb.',
          '**La charge processeur et la latence.** Aucun chiffre sur les pages lues.',
          '**La durée de l’essai.** Non indiquée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[iZotope Nectar](/fr/power-local-llm/izotope-nectar-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant, propriétaire',
            'Différence principale': 'Chaîne de production vocale avec assistant',
          },
          {
            Outil: '[iZotope Ozone](/fr/power-local-llm/izotope-ozone-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant, propriétaire',
            'Différence principale': 'Suite de mastering pour le mix final',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes sur la page de chaque outil ; aucun n’a été testé face à iZotope Neoverb.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Est-ce une réverbération à convolution ?',
            a: 'Les pages lues décrivent trois moteurs algorithmiques d’Exponential Audio et n’évoquent pas de réponses impulsionnelles.',
          },
          {
            q: 'Peut-on se passer de l’assistant ?',
            a: 'Oui. Le panneau avancé et les presets donnent un contrôle direct.',
          },
          {
            q: 'Neoverb figure-t-il dans des bundles ?',
            a: 'iZotope vend des bundles ; consultez la page concernée, PromptQuorum n’ayant pas vérifié lesquels incluent Neoverb.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Neoverb est un choix ciblé et abordable pour qui veut de l’aide au réglage d’une réverbération dans sa propre DAW. Le plug-in est mûr, sa dernière mise à jour concerne la compatibilité, et selon les prérequis Sonoma est exclu. PromptQuorum n’a pas jugé le rendu sonore.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — page produit, consultée le 25 décembre 2026.',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — notes de version : numéros et dates.',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — manuel utilisateur.',
          '[Pages juridiques d’iZotope](https://izotope.com/policies/privacy-policy) — politique de confidentialité, page de statistiques et contrat de licence. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — article sur le rachat par Boris FX, juillet 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[iZotope Nectar](/fr/power-local-llm/izotope-nectar-review) — Chaîne de production vocale avec assistant',
          '[iZotope Ozone](/fr/power-local-llm/izotope-ozone-review) — Suite de mastering pour le mix final',
          '[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope Neoverbレビュー：AIアシスト付きリバーブ',
    seoTitle: 'iZotope Neoverb：1.5.0はmacOS Sonoma非対応',
    intro: 'iZotope NeoverbはMacとWindows向けの$99のリバーブプラグインで、素材を聴いてリバーブを提案するアシスタントを備えます。バージョン1.5.0の日付は2026年11月19日、その前の1.4.0は2025年3月です。',
    metaDescription: 'Neoverb 1.5.0はMacではmacOS Sequoia以降が必要です。Reverb Assistantの働き、$99の価格、プラグイン形式、未確認の点をまとめました。',
    twitterDescription: 'Neoverb：Reverb AssistantとAI搭載EQの内容、macOSの新しい要件、価格と形式。',
    audience: '購入前に、Neoverbのアシスタントが自分のパソコンで何をするかを知りたい音楽制作者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb レビュー',
    targetKeywords: [
      'izotope neoverb レビュー',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb ローカルAI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverbはパソコンにインストールするリバーブで、アシスタントが音声を解析してリバーブとEQを設定します。** **1.5.0の対応OSにmacOS Sonomaは含まれないため、更新前にMacを確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'NeoverbのAIは何をしますか？',
        answer: 'ユーザーガイドによると、Reverb Assistantは人工知能で再生中の音楽を解析し、基本設定を調整します。EQ部もこもりやマスキングを監視します。',
        bullets: [
          '製品ページの価格は$99。',
          '形式はAAX、AU、VST3、VST2（64ビットのみ）。',
          '体験版はありますが、期間の記載は確認できませんでした。',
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
        label: 'iZotope Neoverbとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'メーカーの公式情報にある機能',
        anchor: 'key-features',
      },
      {
        label: 'ローカル処理とデータの扱い',
        anchor: 'privacy',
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
        label: '競合と代替',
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
            text: 'iZotope Neoverbは、トラックの空間の響きを選んで整えるのを助けるリバーブプラグインです。',
          },
          {
            type: 'plain-terms',
            text: '曲を再生していくつか好みを選ぶと、後から調整できるリバーブ案が出てきます。',
          },
        ],
        items: [
          'バージョン1.5.0は2026年11月19日付のため、停滞の警告はありません。',
          'アシスタント：ガイドによれば、AIがトラックを聴いて設定します。',
          'Mac：macOS Sequoia 15.8以降が必要になりました。',
          '価格：単体で$99。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは2026年12月25日に確認したiZotopeの製品ページ、リリースノート、ユーザーガイド、法的ページに基づきます。PromptQuorumはiZotope Neoverbをインストールもテストもしていないため、音質と性能は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Neoverbとは',
        content: [
          '**Neoverbは最大3種類のリバーブをBlend Padで混ぜ、EQで整えます。エンジンはExponential Audio製です。** Reverb Assistantは4段階で設定し、詳細パネルで変更内容を確認できます。',
          'iZotopeは2026年7月から[Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)の傘下です。それ以前はNative Instrumentsの一部でした。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**製品ページの価格は$99。** 体験版はありますが、期間の記載は確認できませんでした。',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            '項目': '価格',
            '内容': '$99',
          },
          {
            '項目': '体験版',
            '内容': 'あり（期間の記載なし）',
          },
          {
            '項目': '対応環境',
            '内容': 'Mac・Windows（プラグイン）',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            '項目': 'ライセンス',
            '内容': 'プロプライエタリ（非公開ソース）。[使用許諾契約](https://izotope.com/pages/software-license-agreement)の相手はBoris FX, Inc.',
          },
        ],
        note: '価格はizotope.comの米ドル表示です。価格は地域や販売店により異なります。',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**OS：**macOS Sequoia 15.8、Tahoe 26.7、Golden Gate 27.2（IntelまたはApple silicon）。Windows 10 22H2または11 24H2。1.5.0のノートによりSonomaは対象外になりました。',
          '**形式：**AAX、AU、VST2、VST3（64ビットのみ）。ホストソフトが必要で、単体アプリの記載はありません。',
          '**体験版：**製品ページで案内されていますが期間の記載はありません。',
          '**更新内容：**1.5.0は主に互換性、表示、ライセンスの対応で、新しいリバーブ機能ではありません。',
        ],
      },
      features: {
        id: 'key-features',
        title: 'メーカーの公式情報にある機能',
        items: [
          '**Reverb Assistant。**再生音を解析し、基本と詳細の項目を設定します。',
          '**Blend Pad。**3つのリバーブエンジン間を移行します。',
          '**AI搭載EQとUnmask。**残響のたまりと原音との衝突を抑えます。',
          '**Auto Cut。**入力とリバーブ出力を比べ、入力のカット位置を提案します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ローカル処理とデータの扱い',
        content: [
          '**iZotope Neoverbは自分のコンピューターのオーディオソフト内で動くインストール型のソフトウェアで、確認したどのページにも処理のために音声をアップロードするという説明はありません。** iZotopeの[分析データの同意ページ](https://izotope.com/pages/analytics-opt-in)には「We do not collect, listen to, or upload your audio files or samples.」と書かれています。一方でシステム情報、クラッシュログ、機能の利用状況は収集対象として挙げられ、Product Portalの環境設定で「Usage Data」をオフにできるとしています。同ページの会社名は今もNative Instruments USAです。',
          '2026年12月1日発効の[プライバシーポリシー](https://izotope.com/policies/privacy-policy)は、iZotopeブランドを運営するフロリダ州の企業Artel Software, Inc.を管理者としています。また、利用者が「Services」を通じてアップロードまたは送信する音声コンテンツも挙げ、研究開発に使う場合があるとしています。プラグイン内で処理する音声が含まれるかは明記されていないため、機密素材を扱う前にiZotopeへ確認してください。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**素早く使えるリバーブが欲しく**、後で微調整する制作者。',
          '**ボーカルミックスで**こもった残響に悩む人。',
          '**オンライン処理よりインストール型を好む人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**提案の音質。**PromptQuorumはNeoverbで音を処理していません。',
          '**CPU負荷とレイテンシー。**確認したページに数値はありません。',
          '**体験版の期間。**記載がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'ツール',
          '対応OS',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[iZotope Nectar](/ja/power-local-llm/izotope-nectar-review)',
            '対応OS': 'Mac, Windows',
            '価格・ライセンス': '有料・非公開ソース',
            '主な違い': 'アシスタント付きのボーカル制作チェーン',
          },
          {
            'ツール': '[iZotope Ozone](/ja/power-local-llm/izotope-ozone-review)',
            '対応OS': 'Mac, Windows',
            '価格・ライセンス': '有料・非公開ソース',
            '主な違い': '仕上げのステレオミックス向けマスタリング',
          },
        ],
        note: '価格、ライセンス、対応OSは各ツールのページで確認してください。いずれもiZotope Neoverbとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'コンボリューションリバーブですか？',
            a: '確認したページはExponential Audioの3つのアルゴリズムエンジンを説明しており、インパルス応答には触れていません。',
          },
          {
            q: 'アシスタントなしでも使えますか？',
            a: 'はい。詳細パネルとプリセットで直接調整できます。',
          },
          {
            q: 'バンドルに含まれますか？',
            a: 'iZotopeはバンドルを販売しています。どれにNeoverbが含まれるかは未確認のため、各ページでご確認ください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Neoverbは、自分のDAWでリバーブ設定の手助けが欲しい人向けの、用途が絞られた手頃な選択肢です。成熟した製品で最新版は互換性対応が中心、要件上Sonomaでは使えません。音の良し悪しはPromptQuorumでは評価していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — 製品ページ（2026年12月25日確認）。',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — リリースノート（バージョンと日付）。',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — ユーザーガイド。',
          '[iZotopeの法的ページ](https://izotope.com/policies/privacy-policy) — プライバシーポリシー、分析データのページ、使用許諾契約。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FXによる買収の報道（2026年7月）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[iZotope Nectar](/ja/power-local-llm/izotope-nectar-review) — アシスタント付きのボーカル制作チェーン',
          '[iZotope Ozone](/ja/power-local-llm/izotope-ozone-review) — 仕上げのステレオミックス向けマスタリング',
          '[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールのカタログ。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Análise do iZotope Neoverb: reverb com assistente de IA',
    seoTitle: 'iZotope Neoverb: a versão 1.5.0 deixa o macOS Sonoma',
    intro: 'O iZotope Neoverb é um plug-in de reverb de $99 para Mac e Windows, com um assistente que ouve o seu material e propõe um reverb. A versão 1.5.0 tem data de 19 de novembro de 2026; a anterior, 1.4.0, é de março de 2025.',
    metaDescription: 'O Neoverb 1.5.0 exige macOS Sequoia ou posterior no Mac. O que faz o Reverb Assistant, o preço de $99, os formatos e o que ficou sem verificação.',
    twitterDescription: 'Neoverb: o que fazem o Reverb Assistant e o EQ com IA, o novo mínimo de macOS, preço e formatos.',
    audience: 'Produtores que querem saber o que o assistente do Neoverb faz no próprio computador antes de comprar.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb análise',
    targetKeywords: [
      'izotope neoverb análise',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**O Neoverb é um plug-in de reverb instalado no seu computador; o assistente analisa o áudio e ajusta reverb e EQ.** **A versão 1.5.0 não lista mais o macOS Sonoma, então confira seu Mac antes de atualizar.**',
    quickAnswerTop: {
      pt: {
        question: 'O que a IA do Neoverb faz?',
        answer: 'Segundo o manual, o Reverb Assistant usa inteligência artificial para analisar a música enquanto toca e então ajusta os parâmetros básicos. O EQ também observa embolamento e mascaramento.',
        bullets: [
          'Preço de tabela de $99 na página do produto.',
          'Formatos AAX, AU, VST3 e VST2, apenas 64 bits.',
          'Há versão de teste; as páginas lidas não informam a duração.',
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
        label: 'O que é o iZotope Neoverb?',
        anchor: 'what-is',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que o fabricante documenta',
        anchor: 'key-features',
      },
      {
        label: 'Processamento local e dados',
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
        label: 'Veredito',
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
            text: 'O iZotope Neoverb é um plug-in de reverb que ajuda a escolher e moldar o ambiente sonoro de uma faixa.',
          },
          {
            type: 'plain-terms',
            text: 'Você toca a faixa, escolhe algumas opções de estilo e recebe uma proposta que pode ajustar.',
          },
        ],
        items: [
          'Versão 1.5.0, de 19 de novembro de 2026; sem aviso de abandono.',
          'Assistente: configuração com IA que ouve a faixa, segundo o manual.',
          'Mac: agora é preciso macOS Sequoia 15.8 ou posterior.',
          'Preço: $99 pelo plug-in.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas páginas de produto, notas de versão, manual e textos legais da iZotope, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o iZotope Neoverb, portanto não avalia qualidade de som nem desempenho.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o iZotope Neoverb?',
        content: [
          '**O Neoverb mistura até três reverbs num Blend Pad e os molda com EQ, usando motores da Exponential Audio.** O Reverb Assistant configura em quatro passos e um painel avançado mostra o que mudou.',
          'A iZotope pertence à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julho de 2026; antes fazia parte da Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Preço de tabela de $99 na página do produto.** Há versão de teste; as páginas lidas não informam a duração.',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            Item: 'Preço',
            Detalhes: '$99',
          },
          {
            Item: 'Teste',
            Detalhes: 'Oferecido; prazo não informado',
          },
          {
            Item: 'Plataformas',
            Detalhes: 'Mac e Windows (plug-in)',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            Item: 'Licença',
            Detalhes: 'Proprietária, código fechado; [contrato de licença](https://izotope.com/pages/software-license-agreement) com a Boris FX, Inc.',
          },
        ],
        note: 'Os valores são os exibidos em dólares no izotope.com. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Sistema:** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2 (Intel ou Apple silicon); Windows 10 22H2 ou 11 24H2. As notas da 1.5.0 dizem que o Sonoma saiu.',
          '**Formatos:** AAX, AU, VST2 e VST3, só 64 bits. É preciso um programa hospedeiro; não há app independente listado.',
          '**Teste:** oferecido na página do produto, sem prazo informado.',
          '**Ritmo:** a 1.5.0 trata sobretudo de compatibilidade, tela e licenciamento, não de recursos novos de reverb.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que o fabricante documenta',
        items: [
          '**Reverb Assistant.** Analisa o áudio em reprodução e define controles básicos e avançados.',
          '**Blend Pad.** Transita entre três motores de reverb.',
          '**EQ com IA e Unmask.** Reduzem acúmulo e choque com o sinal seco.',
          '**Auto Cut.** Compara entrada e saída e sugere onde cortar a entrada.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Processamento local e dados',
        content: [
          '**O iZotope Neoverb é um software instalado que roda dentro dos programas de áudio do seu próprio computador; nenhuma das páginas lidas descreve o envio do seu áudio para processamento.** A [página de consentimento de análises](https://izotope.com/pages/analytics-opt-in) da iZotope diz: "We do not collect, listen to, or upload your audio files or samples." Ela lista, porém, dados do sistema, registros de falhas e uso de recursos, e informa que "Usage Data" pode ser desligado nas preferências do Product Portal. A página ainda cita a Native Instruments USA como empresa.',
          'A [política de privacidade](https://izotope.com/policies/privacy-policy), em vigor desde 1º de dezembro de 2026, aponta como controladora a Artel Software, Inc., empresa da Flórida que opera a marca iZotope. Ela também cita conteúdo de áudio que os usuários enviam ou transmitem pelos seus "Services", que, segundo a política, pode ser usado em pesquisa e desenvolvimento. Não esclarece se isso abrange o áudio tratado dentro dos plug-ins; consulte a iZotope antes de trabalhar com material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Produtores que querem um reverb utilizável rápido** e ajustar depois.',
          '**Quem mixa vozes** e sofre com caudas emboladas.',
          '**Quem prefere um plug-in instalado** a um serviço online.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Como soam as sugestões.** A PromptQuorum não processou áudio no Neoverb.',
          '**Uso de CPU e latência.** As páginas lidas não trazem números.',
          '**Duração do teste.** Não informada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            Ferramenta: '[iZotope Nectar](/pt/power-local-llm/izotope-nectar-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago, proprietário',
            'Diferença principal': 'Cadeia de produção vocal com assistente',
          },
          {
            Ferramenta: '[iZotope Ozone](/pt/power-local-llm/izotope-ozone-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago, proprietário',
            'Diferença principal': 'Suíte de masterização para a mix final',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada ferramenta; nenhuma foi testada em comparação com o iZotope Neoverb.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'É um reverb de convolução?',
            a: 'As páginas lidas descrevem três motores algorítmicos da Exponential Audio e não citam respostas ao impulso.',
          },
          {
            q: 'Dá para usar sem o assistente?',
            a: 'Sim. O painel avançado e os presets dão controle direto.',
          },
          {
            q: 'Ele vem em algum pacote?',
            a: 'A iZotope vende pacotes; veja a página do que interessa, pois a PromptQuorum não verificou quais incluem o Neoverb.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Neoverb é uma escolha focada e barata para quem quer ajuda ao configurar reverb na própria DAW. É um plug-in maduro, a última atualização trata de compatibilidade e, pelos requisitos, o Sonoma ficou de fora. A PromptQuorum não avaliou o som.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — página do produto, lida em 25 de dezembro de 2026.',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — notas de versão: números e datas.',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — manual do usuário.',
          '[Textos legais da iZotope](https://izotope.com/policies/privacy-policy) — política de privacidade, página de análises e contrato de licença. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — notícia sobre a aquisição pela Boris FX, julho de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[iZotope Nectar](/pt/power-local-llm/izotope-nectar-review) — Cadeia de produção vocal com assistente',
          '[iZotope Ozone](/pt/power-local-llm/izotope-ozone-review) — Suíte de masterização para a mix final',
          '[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة iZotope Neoverb: إضافة صدى بمساعد ذكي',
    seoTitle: 'iZotope Neoverb: الإصدار 1.5.0 لا يدعم macOS Sonoma',
    intro: 'iZotope Neoverb إضافة صدى (ريفيرب) بسعر $99 على Mac وWindows، ومعها مساعد يستمع إلى المادة ويقترح صدى مناسبًا. تاريخ الإصدار 1.5.0 هو 19 نوفمبر 2026، أما السابق 1.4.0 فيعود إلى مارس 2025.',
    metaDescription: 'يتطلب Neoverb 1.5.0 على Mac نظام macOS Sequoia أو أحدث. ماذا يفعل Reverb Assistant، وسعر $99، وصيغ الإضافة وما لم نتحقق منه.',
    twitterDescription: 'Neoverb: ماذا يفعل المساعد والمعادل المدعوم بالذكاء الاصطناعي، وحد macOS الجديد، والسعر والصيغ.',
    audience: 'منتجو الموسيقى الراغبون في معرفة ما يفعله مساعد Neoverb على حاسوبهم قبل الشراء.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb مراجعة',
    targetKeywords: [
      'izotope neoverb مراجعة',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverb إضافة صدى تُثبَّت على حاسوبك، ويحلل مساعدها الصوت ثم يضبط الصدى والمعادل.** **لم يعد الإصدار 1.5.0 يذكر macOS Sonoma، فتحقق من جهازك قبل التحديث.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا يفعل الذكاء الاصطناعي في Neoverb؟',
        answer: 'وفق دليل المستخدم، يستخدم Reverb Assistant الذكاء الاصطناعي لتحليل الموسيقى أثناء تشغيلها ثم يضبط الإعدادات الأساسية. كما يراقب المعادل الغموض وحجب الترددات.',
        bullets: [
          'السعر المعلن $99 في صفحة المنتج.',
          'الصيغ: AAX وAU وVST3 وVST2 بمعمارية 64 بت فقط.',
          'تتوفر تجربة مجانية دون ذكر مدتها في الصفحات المقروءة.',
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
        label: 'ما هو iZotope Neoverb؟',
        anchor: 'what-is',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما توثقه الشركة',
        anchor: 'key-features',
      },
      {
        label: 'المعالجة المحلية والبيانات',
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
        label: 'مقالات ذات صلة',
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
            text: 'iZotope Neoverb إضافة صدى تساعد على اختيار إحساس المكان لمسار صوتي وتشكيله.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّل المسار وتختار بعض التفضيلات فتحصل على اقتراح يمكنك تعديله.',
          },
        ],
        items: [
          'الإصدار 1.5.0 بتاريخ 19 نوفمبر 2026، فلا تحذير من التوقف.',
          'المساعد: إعداد بالذكاء الاصطناعي يستمع إلى المسار وفق الدليل.',
          'مستخدمو Mac: يلزم الآن macOS Sequoia 15.8 أو أحدث.',
          'السعر: $99 للإضافة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحات المنتج وملاحظات الإصدار ودليل المستخدم والصفحات القانونية لدى iZotope، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum برنامج iZotope Neoverb ولم تختبره، لذلك لا تقيّم جودة الصوت ولا الأداء.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو iZotope Neoverb؟',
        content: [
          '**يمزج Neoverb حتى ثلاثة أنواع من الصدى عبر Blend Pad ويشكلها بالمعادل، بمحركات من Exponential Audio.** يُعدّها Reverb Assistant في أربع خطوات وتُظهر اللوحة المتقدمة ما تغيّر.',
          'تتبع iZotope شركة [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) منذ يوليو 2026، وكانت قبل ذلك جزءًا من Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**السعر المعلن $99 في صفحة المنتج.** تتوفر تجربة مجانية دون ذكر مدتها في الصفحات المقروءة.',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': '$99',
          },
          {
            'البند': 'النسخة التجريبية',
            'التفاصيل': 'متاحة دون مدة محددة',
          },
          {
            'البند': 'المنصات',
            'التفاصيل': 'Mac وWindows (إضافة)',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            'البند': 'الترخيص',
            'التفاصيل': 'مملوكة ومغلقة المصدر؛ [اتفاقية الترخيص](https://izotope.com/pages/software-license-agreement) مع Boris FX, Inc.',
          },
        ],
        note: 'الأسعار هي أسعار الدولار الأمريكي المعروضة على izotope.com.',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**نظام التشغيل:** macOS Sequoia 15.8 أو Tahoe 26.7 أو Golden Gate 27.2 (Intel أو معالج Apple)؛ وWindows 10 22H2 أو 11 24H2. تذكر ملاحظات 1.5.0 إسقاط Sonoma.',
          '**الصيغ:** AAX وAU وVST2 وVST3 بمعمارية 64 بت فقط. يلزم برنامج مضيف ولا يُذكر تطبيق مستقل.',
          '**التجربة:** متاحة في صفحة المنتج دون مدة محددة.',
          '**التطوير:** يتعلق 1.5.0 أساسًا بالتوافق والعرض والترخيص لا بمزايا صدى جديدة.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما توثقه الشركة',
        items: [
          '**Reverb Assistant.** يحلل الصوت أثناء تشغيله ويضبط التحكمات الأساسية والمتقدمة.',
          '**Blend Pad.** ينتقل بين ثلاثة محركات صدى.',
          '**معادل بالذكاء الاصطناعي وUnmask.** يقللان التراكم والتعارض مع الإشارة الأصلية.',
          '**Auto Cut.** يقارن الدخل بخرج الصدى ويقترح موضع قطع الدخل.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'المعالجة المحلية والبيانات',
        content: [
          '**iZotope Neoverb برنامج يُثبَّت ويعمل داخل برامج الصوت على حاسوبك؛ ولا تصف أي من الصفحات المقروءة رفع صوتك لمعالجته.** تقول [صفحة الموافقة على التحليلات](https://izotope.com/pages/analytics-opt-in) لدى iZotope: "We do not collect, listen to, or upload your audio files or samples." لكنها تذكر بيانات النظام وسجلات الأعطال واستخدام المزايا، وتفيد بإمكانية إيقاف "Usage Data" من تفضيلات Product Portal. ولا تزال الصفحة تذكر Native Instruments USA بوصفها الشركة.',
          'تذكر [سياسة الخصوصية](https://izotope.com/policies/privacy-policy) السارية منذ 1 ديسمبر 2026 أن الجهة المتحكمة هي Artel Software, Inc.، وهي شركة في ولاية فلوريدا تدير علامة iZotope. وتورد أيضًا المحتوى الصوتي الذي يرفعه المستخدمون أو يرسلونه عبر "Services"، وتقول إنه قد يُستخدم في البحث والتطوير. ولا توضح ما إذا كان ذلك يشمل الصوت المعالَج داخل الإضافات، لذا اسأل iZotope قبل العمل على مواد سرية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**منتجون يريدون صدى صالحًا بسرعة** ثم تعديله.',
          '**من يمزج الغناء** ويعاني ذيول الصدى العكرة.',
          '**من يفضّل إضافة مثبّتة** على خدمة عبر الإنترنت.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**صوت الاقتراحات.** لم تعالج PromptQuorum أي صوت عبر Neoverb.',
          '**حمل المعالج والتأخير.** لا أرقام في الصفحات المقروءة.',
          '**مدة التجربة.** غير مذكورة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[iZotope Nectar](/ar/power-local-llm/izotope-nectar-review)',
            'المنصات': 'Mac, Windows',
            'السعر / الترخيص': 'مدفوع ومغلق المصدر',
            'الفرق الرئيسي': 'سلسلة إنتاج صوت غنائي مع مساعد',
          },
          {
            'الأداة': '[iZotope Ozone](/ar/power-local-llm/izotope-ozone-review)',
            'المنصات': 'Mac, Windows',
            'السعر / الترخيص': 'مدفوع ومغلق المصدر',
            'الفرق الرئيسي': 'حزمة ماسترينغ للمزيج النهائي',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات في صفحة كل أداة؛ لم تُختبر أي منها مقارنةً بـ iZotope Neoverb.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل هي صدى التفافي (convolution)؟',
            a: 'تصف الصفحات المقروءة ثلاثة محركات خوارزمية من Exponential Audio ولا تذكر الاستجابات النبضية.',
          },
          {
            q: 'هل يمكن استخدامها دون المساعد؟',
            a: 'نعم. اللوحة المتقدمة والإعدادات المسبقة تتيح تحكمًا مباشرًا.',
          },
          {
            q: 'هل تأتي ضمن حزم؟',
            a: 'تبيع iZotope حزمًا؛ راجع صفحة الحزمة المعنية، إذ لم تتحقق PromptQuorum أي الحزم تضم Neoverb.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Neoverb خيار مركز ومعقول السعر لمن يريد مساعدة في ضبط الصدى داخل برنامجه. هي إضافة ناضجة وآخر تحديث لها يخص التوافق، ووفق المتطلبات لا يشمل Sonoma. لم تقيّم PromptQuorum صوتها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — ملاحظات الإصدار: الأرقام والتواريخ.',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — دليل المستخدم.',
          '[الصفحات القانونية لدى iZotope](https://izotope.com/policies/privacy-policy) — سياسة الخصوصية وصفحة التحليلات واتفاقية الترخيص. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — تقرير عن استحواذ Boris FX، يوليو 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[iZotope Nectar](/ar/power-local-llm/izotope-nectar-review) — سلسلة إنتاج صوت غنائي مع مساعد',
          '[iZotope Ozone](/ar/power-local-llm/izotope-ozone-review) — حزمة ماسترينغ للمزيج النهائي',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope Neoverb 评测：带 AI 助手的混响插件',
    seoTitle: 'Neoverb 评测：1.5.0 移除 macOS Sonoma',
    intro: 'iZotope Neoverb 是售价 $99 的混响插件，支持 Mac 和 Windows，内置的助手会聆听素材并给出混响方案。版本 1.5.0 日期为 2026年11月19日，上一版 1.4.0 发布于 2025年3月。',
    metaDescription: 'Neoverb 1.5.0 在 Mac 上需要 macOS Sequoia 或更高版本。本文说明 Reverb Assistant 的作用、$99 售价、插件格式，以及尚未核实的内容。',
    twitterDescription: 'Neoverb：混响助手和 AI 均衡的作用、新的 macOS 最低版本、价格与格式。',
    audience: '购买前想了解 Neoverb 助手在本机做什么的音乐制作人。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb 评测',
    targetKeywords: [
      'izotope neoverb 评测',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb 本地 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverb 是安装在电脑上的混响插件，助手分析音频后设置混响和均衡。** **1.5.0 的系统要求不再包含 macOS Sonoma，更新前请检查你的 Mac。**',
    quickAnswerTop: {
      zh: {
        question: 'Neoverb 里的 AI 做什么？',
        answer: '用户手册称，Reverb Assistant 在音乐播放时用人工智能分析内容，再调整基本参数。均衡部分还会留意浑浊和掩蔽。',
        bullets: [
          '产品页标价 $99。',
          '格式为 AAX、AU、VST3、VST2，仅 64 位。',
          '提供试用，但所读页面未写明时长。',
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
        label: 'iZotope Neoverb 是什么？',
        anchor: 'what-is',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: '厂商公开说明的功能',
        anchor: 'key-features',
      },
      {
        label: '本地处理与数据',
        anchor: 'privacy',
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
        label: '同类产品与替代方案',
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
        label: '资料来源',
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
            text: 'iZotope Neoverb 是帮助为音轨挑选并塑造空间感的混响插件。',
          },
          {
            type: 'plain-terms',
            text: '播放音轨、做几个风格选择，就能得到一个可以继续调整的混响方案。',
          },
        ],
        items: [
          '版本 1.5.0，日期 2026年11月19日，不适用停更警告。',
          '助手：手册称由 AI 聆听音轨后完成设置。',
          'Mac：现在需要 macOS Sequoia 15.8 或更高版本。',
          '价格：单个插件 $99。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据 2026年12月25日查阅的 iZotope 产品页、版本说明、用户手册和法律条款页面。PromptQuorum 未安装或测试 iZotope Neoverb，因此不评价音质与性能。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Neoverb 是什么？',
        content: [
          '**Neoverb 通过 Blend Pad 混合最多三种混响并用均衡塑形，引擎来自 Exponential Audio。** Reverb Assistant 分四步设置，高级面板可查看它改动了什么。',
          'iZotope 自 2026年7月起归属 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)，此前是 Native Instruments 的一部分。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**产品页标价 $99。** 提供试用，但所读页面未写明时长。',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            '项目': '价格',
            '说明': '$99',
          },
          {
            '项目': '试用',
            '说明': '提供，时长未注明',
          },
          {
            '项目': '平台',
            '说明': 'Mac 与 Windows（插件）',
          },
          {
            '项目': '隐私政策',
            '说明': '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            '项目': '许可证',
            '说明': '专有闭源软件；[许可协议](https://izotope.com/pages/software-license-agreement)签约方为 Boris FX, Inc.',
          },
        ],
        note: '价格为 izotope.com 显示的美元价格。',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**操作系统：**macOS Sequoia 15.8、Tahoe 26.7 或 Golden Gate 27.2（Intel 或 Apple 芯片）；Windows 10 22H2 或 11 24H2。1.5.0 版本说明称已移除 Sonoma。',
          '**格式：**AAX、AU、VST2、VST3，仅 64 位。需要宿主软件，未列出独立应用。',
          '**试用：**产品页提供，未写时长。',
          '**更新内容：**1.5.0 主要是兼容性、界面显示和授权方面，没有新的混响功能。',
        ],
      },
      features: {
        id: 'key-features',
        title: '厂商公开说明的功能',
        items: [
          '**Reverb Assistant。**分析播放中的音频并设置基本和高级参数。',
          '**Blend Pad。**在三个混响引擎之间过渡。',
          '**AI 均衡与 Unmask。**减少混响堆积以及与干声的冲突。',
          '**Auto Cut。**比较输入与混响输出，建议输入的切除位置。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '本地处理与数据',
        content: [
          '**iZotope Neoverb 是安装在本机、在你自己电脑的音频软件中运行的程序；查阅过的页面都没有提到需要上传音频才能处理。** iZotope 的[分析数据选择页面](https://izotope.com/pages/analytics-opt-in)写明："We do not collect, listen to, or upload your audio files or samples." 但该页面也列出会收集系统信息、崩溃日志和功能使用情况，并说明可在 Product Portal 偏好设置中关闭 "Usage Data"。该页面仍以 Native Instruments USA 作为公司名称。',
          '自 2026年12月1日起生效的[隐私政策](https://izotope.com/policies/privacy-policy)指明数据控制者为运营 iZotope 品牌的佛罗里达州公司 Artel Software, Inc.。政策还提到用户通过其 "Services" 上传或传输的音频内容，并称可用于研发。政策没有说明这是否包括在插件内处理的音频，因此处理保密素材前请先向 iZotope 确认。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想快速得到可用混响**、之后再细调的制作人。',
          '**常混人声**、苦于混响尾部浑浊的人。',
          '**偏好本机插件**而非在线处理服务的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**建议方案的听感。**PromptQuorum 未用 Neoverb 处理任何音频。',
          '**处理器占用和延迟。**所读页面没有数据。',
          '**试用时长。**未写明。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类产品与替代方案',
        columns: [
          '工具',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[iZotope Nectar](/zh/power-local-llm/izotope-nectar-review)',
            '平台': 'Mac, Windows',
            '价格 / 许可': '付费、闭源',
            '主要区别': '带助手的人声制作链',
          },
          {
            '工具': '[iZotope Ozone](/zh/power-local-llm/izotope-ozone-review)',
            '平台': 'Mac, Windows',
            '价格 / 许可': '付费、闭源',
            '主要区别': '面向最终立体声混音的母带套件',
          },
        ],
        note: '价格、许可与平台请以各工具页面为准；本文未将它们与 iZotope Neoverb 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '它是卷积混响吗？',
            a: '所读页面描述的是 Exponential Audio 的三个算法混响引擎，没有提到脉冲响应。',
          },
          {
            q: '不用助手也能用吗？',
            a: '可以。高级面板和预设提供直接控制。',
          },
          {
            q: '是否包含在套装里？',
            a: 'iZotope 销售套装；PromptQuorum 未核实哪些包含 Neoverb，请查看相应页面。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Neoverb 是为想在自己的 DAW 中快速设置混响的人准备的专用、价格适中的选择。产品成熟，最新更新以兼容性为主，按系统要求不支持 Sonoma。PromptQuorum 未评价其音质。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — 产品页面，查阅于 2026年12月25日。',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — 版本说明：版本号与日期。',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — 用户手册。',
          '[iZotope 法律条款页面](https://izotope.com/policies/privacy-policy) — 隐私政策、分析数据页面与许可协议。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — 关于 Boris FX 收购的报道，2026年7月。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[iZotope Nectar](/zh/power-local-llm/izotope-nectar-review) — 带助手的人声制作链',
          '[iZotope Ozone](/zh/power-local-llm/izotope-ozone-review) — 面向最终立体声混音的母带套件',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具目录。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope Neoverb 리뷰: AI 어시스턴트 리버브',
    seoTitle: 'Neoverb 1.5.0: macOS Sonoma 지원 제외',
    intro: 'iZotope Neoverb는 Mac과 Windows용 $99 리버브 플러그인으로, 소리를 듣고 리버브를 제안하는 어시스턴트를 갖췄습니다. 버전 1.5.0의 날짜는 2026년 11월 19일이며 이전 버전 1.4.0은 2025년 3월입니다.',
    metaDescription: 'Neoverb 1.5.0은 Mac에서 macOS Sequoia 이상이 필요합니다. Reverb Assistant의 역할, $99 가격, 플러그인 형식, 확인하지 못한 사항을 정리했습니다.',
    twitterDescription: 'Neoverb: 리버브 어시스턴트와 AI EQ의 역할, 새 macOS 최소 버전, 가격과 형식.',
    audience: '구매 전에 Neoverb 어시스턴트가 내 컴퓨터에서 무엇을 하는지 알고 싶은 음악 프로듀서.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Neoverb 리뷰',
    targetKeywords: [
      'izotope neoverb 리뷰',
      'izotope neoverb',
      'izotope neoverb mac',
      'izotope neoverb windows',
      'izotope neoverb 로컬 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Neoverb는 컴퓨터에 설치하는 리버브 플러그인으로, 어시스턴트가 오디오를 분석해 리버브와 EQ를 설정합니다.** **1.5.0 요구 사항에서 macOS Sonoma가 빠졌으니 업데이트 전에 Mac을 확인하세요.**',
    quickAnswerTop: {
      ko: {
        question: 'Neoverb의 AI는 무엇을 하나요?',
        answer: '사용 설명서에 따르면 Reverb Assistant는 음악이 재생되는 동안 인공지능으로 분석한 뒤 기본 설정을 조정합니다. EQ도 뭉침과 마스킹을 살핍니다.',
        bullets: [
          '제품 페이지 가격 $99.',
          'AAX, AU, VST3, VST2, 64비트 전용.',
          '체험판이 있으나 기간은 확인한 페이지에 없습니다.',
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
        label: 'iZotope Neoverb란?',
        anchor: 'what-is',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: '제조사가 문서화한 기능',
        anchor: 'key-features',
      },
      {
        label: '로컬 처리와 데이터',
        anchor: 'privacy',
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
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '총평',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '함께 읽기',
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
            text: 'iZotope Neoverb는 트랙의 공간감을 고르고 다듬도록 돕는 리버브 플러그인입니다.',
          },
          {
            type: 'plain-terms',
            text: '트랙을 재생하고 몇 가지 스타일을 고르면 조정 가능한 리버브 제안을 받습니다.',
          },
        ],
        items: [
          '버전 1.5.0, 2026년 11월 19일자로 방치 경고 대상이 아닙니다.',
          '어시스턴트: 설명서에 따르면 AI가 트랙을 듣고 설정합니다.',
          'Mac: 이제 macOS Sequoia 15.8 이상이 필요합니다.',
          '가격: 플러그인 하나에 $99.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 확인한 iZotope 제품 페이지, 릴리스 노트, 사용 설명서, 법적 고지를 바탕으로 합니다. PromptQuorum은 iZotope Neoverb을(를) 설치하거나 테스트하지 않았으므로 음질과 성능은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Neoverb란?',
        content: [
          '**Neoverb는 Blend Pad로 최대 세 가지 리버브를 섞고 EQ로 다듬으며, 엔진은 Exponential Audio 것입니다.** Reverb Assistant는 네 단계로 설정하고 고급 패널에서 바뀐 값을 확인합니다.',
          'iZotope는 2026년 7월부터 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) 소속이며, 그전에는 Native Instruments의 일부였습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**제품 페이지 가격 $99.** 체험판이 있으나 기간은 확인한 페이지에 없습니다.',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[izotope.com](https://izotope.com/products/neoverb)',
          },
          {
            '항목': '가격',
            '내용': '$99',
          },
          {
            '항목': '체험판',
            '내용': '제공, 기간 미표기',
          },
          {
            '항목': '플랫폼',
            '내용': 'Mac, Windows(플러그인)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[izotope.com/policies/privacy-policy](https://izotope.com/policies/privacy-policy)',
          },
          {
            '항목': '라이선스',
            '내용': '독점 소프트웨어(비공개 소스). [라이선스 계약](https://izotope.com/pages/software-license-agreement) 상대방은 Boris FX, Inc.',
          },
        ],
        note: '가격은 izotope.com에 표시된 미국 달러 기준입니다. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      beforeInstall: {
        id: 'before-you-install',
        title: '설치 전 확인 사항',
        items: [
          '**운영체제:** macOS Sequoia 15.8, Tahoe 26.7, Golden Gate 27.2(Intel 또는 Apple 실리콘). Windows 10 22H2 또는 11 24H2. 1.5.0 노트에 따르면 Sonoma는 제외됐습니다.',
          '**형식:** AAX, AU, VST2, VST3, 64비트 전용. 호스트 프로그램이 필요하며 단독 앱은 표기돼 있지 않습니다.',
          '**체험판:** 제품 페이지에서 제공하지만 기간 표기가 없습니다.',
          '**업데이트 내용:** 1.5.0은 주로 호환성, 화면, 라이선스 관련이며 새 리버브 기능은 아닙니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '제조사가 문서화한 기능',
        items: [
          '**Reverb Assistant.** 재생 중인 오디오를 분석해 기본·고급 항목을 설정합니다.',
          '**Blend Pad.** 세 리버브 엔진 사이를 전환합니다.',
          '**AI EQ와 Unmask.** 잔향 누적과 원음과의 충돌을 줄입니다.',
          '**Auto Cut.** 입력과 리버브 출력을 비교해 입력의 컷 지점을 제안합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '로컬 처리와 데이터',
        content: [
          '**iZotope Neoverb은(는) 내 컴퓨터의 오디오 프로그램 안에서 실행되는 설치형 소프트웨어이며, 확인한 페이지 어디에도 처리를 위해 오디오를 업로드한다는 설명은 없습니다.** iZotope의 [분석 데이터 동의 페이지](https://izotope.com/pages/analytics-opt-in)에는 "We do not collect, listen to, or upload your audio files or samples."라고 되어 있습니다. 다만 시스템 정보, 충돌 로그, 기능 사용 내역은 수집 항목으로 나열되며 Product Portal 환경설정에서 "Usage Data"를 끌 수 있다고 합니다. 이 페이지는 여전히 회사명을 Native Instruments USA로 적고 있습니다.',
          '2026년 12월 1일 시행 [개인정보 처리방침](https://izotope.com/policies/privacy-policy)은 iZotope 브랜드를 운영하는 플로리다 기업 Artel Software, Inc.를 개인정보 관리 주체로 명시합니다. 또한 이용자가 "Services"를 통해 업로드하거나 전송하는 오디오 콘텐츠를 언급하며 연구개발에 사용할 수 있다고 합니다. 플러그인 안에서 처리하는 오디오가 포함되는지는 밝히지 않으므로, 기밀 자료를 다루기 전에 iZotope에 문의하세요.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**쓸 만한 리버브를 빠르게 원하고** 이후 다듬는 프로듀서.',
          '**보컬 믹싱에서** 탁한 잔향 꼬리에 시달리는 사람.',
          '**온라인 처리 서비스보다 설치형 플러그인을 선호하는 사람.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**제안 결과의 음질.** PromptQuorum은 Neoverb로 오디오를 처리하지 않았습니다.',
          '**CPU 부하와 지연 시간.** 확인한 페이지에 수치가 없습니다.',
          '**체험판 기간.** 표기가 없습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '도구',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[iZotope Nectar](/ko/power-local-llm/izotope-nectar-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료, 비공개 소스',
            '주요 차이': '어시스턴트가 있는 보컬 프로덕션 체인',
          },
          {
            '도구': '[iZotope Ozone](/ko/power-local-llm/izotope-ozone-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료, 비공개 소스',
            '주요 차이': '최종 스테레오 믹스용 마스터링 제품',
          },
        ],
        note: '가격, 라이선스, 지원 플랫폼은 각 도구의 페이지에서 확인하세요. 어느 것도 iZotope Neoverb과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '컨볼루션 리버브인가요?',
            a: '확인한 페이지는 Exponential Audio의 알고리즘 리버브 엔진 세 개를 설명하며 임펄스 응답은 언급하지 않습니다.',
          },
          {
            q: '어시스턴트 없이 쓸 수 있나요?',
            a: '네. 고급 패널과 프리셋으로 직접 조정할 수 있습니다.',
          },
          {
            q: '번들에 포함되나요?',
            a: 'iZotope는 번들을 판매합니다. 어느 번들에 Neoverb가 들어가는지는 확인하지 않았으니 해당 페이지를 보세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Neoverb는 자신의 DAW에서 리버브 설정에 도움을 원하는 사람을 위한 집중형의 저렴한 선택지입니다. 성숙한 제품이고 최신 업데이트는 호환성 위주이며, 요구 사항상 Sonoma는 제외됩니다. 음질은 PromptQuorum이 평가하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Neoverb](https://izotope.com/products/neoverb) — 제품 페이지, 2026년 12월 25일 확인.',
          '[Neoverb](https://www.izotope.com/en/products/release-notes/neoverb-release-notes) — 릴리스 노트: 버전과 날짜.',
          '[Neoverb](https://downloads.izotope.com/docs/neoverb/en/index.html) — 사용 설명서.',
          '[iZotope 법적 고지](https://izotope.com/policies/privacy-policy) — 개인정보 처리방침, 분석 데이터 페이지, 라이선스 계약. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FX 인수 보도, 2026년 7월.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[iZotope Nectar](/ko/power-local-llm/izotope-nectar-review) — 어시스턴트가 있는 보컬 프로덕션 체인',
          '[iZotope Ozone](/ko/power-local-llm/izotope-ozone-review) — 최종 스테레오 믹스용 마스터링 제품',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
