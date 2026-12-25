// iZotope Ozone 12 review
// Slug: izotope-ozone-review
// Sources (all read 2026-12-25, no hands-on testing): https://docs.izotope.com/ozone12/en/master-assistant.html, https://izotope.com/products/ozone-advanced, https://www.izotope.com/pages/release-notes/ozone-advanced;
// izotope.com/policies/privacy-policy (effective 2026-12-01), /pages/analytics-opt-in, /pages/software-license-agreement, Mixonline on the Boris FX purchase.
// Version 12.2.0, last upstream update 2026-10-20 (release notes) -> not stale. No heroImage (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    originalSource: 'https://izotope.com/collections/ozone',
    nugget: {
      angle: 'Only Advanced has component plug-ins',
      fact: 'Only Ozone 12 Advanced loads its modules as separate plug-ins; Standard runs 14 modules inside the Ozone window and Elements includes none individually.',
      sourceUrl: 'https://izotope.com/products/ozone-advanced',
      readDate: '2026-12-25',
    },
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope Ozone 12 Review: AI Mastering Inside Your DAW',
    seoTitle: 'iZotope Ozone 12: Only Advanced Has Component Plugins',
    intro: 'iZotope Ozone 12 is a paid mastering suite for Mac and Windows that runs as a plug-in in your DAW. Its Master Assistant listens to your mix and builds a starting chain. Version 12.2.0 is dated 20 October 2026.',
    metaDescription: 'Ozone 12 comes in three editions from $55 to $499, and only Advanced loads modules as separate plug-ins. Master Assistant, requirements, data.',
    twitterDescription: 'Ozone 12 review: what separates Elements, Standard and Advanced, how Master Assistant works and what the new subscription chat adds.',
    audience: 'Producers and mastering engineers comparing Ozone 12 editions and wanting to know what runs on their own machine.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone review',
    targetKeywords: [
      'izotope ozone review',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone local AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12 is a locally installed mastering suite whose Master Assistant analyses a passage of your mix and proposes a processing chain.** **Which edition you buy decides what you can use outside the main window.**',
    quickAnswerTop: {
      en: {
        question: 'Which Ozone 12 edition has separate plug-ins?',
        answer: 'Only Advanced. It offers its 20 modules as individual plug-ins; Standard runs 14 modules inside the Ozone window only, and Elements includes no individual modules.',
        bullets: [
          'Elements $55, Standard $219, Advanced $499.',
          'A 10-day trial is offered.',
          'Master Assistant needs at least 8 seconds of audio.',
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
        label: 'What Is iZotope Ozone 12?',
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
            text: 'iZotope Ozone 12 is mastering software that polishes a finished stereo mix for loudness and tonal balance.',
          },
          {
            type: 'plain-terms',
            text: 'You play the loudest part of your song, the assistant suggests settings, and you refine them.',
          },
        ],
        items: [
          'Release: version 12.2.0, dated 20 October 2026, so no stale-project warning applies.',
          'AI: Master Assistant, plus machine learning in the Advanced-only Unlimiter and neural nets in Stem Focus.',
          'Editions: separate component plug-ins are Advanced-only.',
          'New: 12.2.0 adds a chat assistant for subscribers.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on iZotope’s product pages, release notes, user guide and legal pages, read on 25 December 2026. PromptQuorum has not installed or tested iZotope Ozone 12, so sound quality and performance are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is iZotope Ozone 12?',
        content: [
          '**Ozone covers the last stage of a mix: equaliser, dynamics, imaging, limiting and vintage-style processors, plus assistants and reference matching.** Version 12 introduced Stem EQ, Bass Control and Unlimiter. Advanced has 20 modules.',
          'iZotope has belonged to [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) since July 2026; before that it was part of Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Elements $55, Standard $219, Advanced $499.** Master Assistant needs at least 8 seconds of audio.',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Website',
            Details: '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            Option: 'Price',
            Details: '$55 Elements, $219 Standard, $499 Advanced; iZotope Pro $25 a month includes Advanced',
          },
          {
            Option: 'Trial',
            Details: 'Free 10-day trial',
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
          '**Operating system:** macOS Sonoma 14.8, Sequoia 15.8 or Tahoe 26.x (Intel or Apple silicon); Windows 10 22H2 or 11 24H2.',
          '**Formats:** AAX, AU and VST3, 64-bit only; VST2 is no longer supported.',
          '**Edition:** Stem EQ, Unlimiter and Clarity are Advanced-only.',
          '**Assistant input:** play the loudest section; analysis covers at most 60 seconds, so final integrated loudness can differ from the target.',
          '**Chat assistant:** subscription-only, and the pages read do not say where it processes what you type.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Vendor Documents',
        items: [
          '**Master Assistant.** Analyses the track against genre targets or your own reference files from your computer, then builds a chain with adjustable intensity and loudness target.',
          '**Unlimiter.** Uses machine learning to bring back transients lost to heavy compression.',
          '**Stem Focus and Stem EQ.** Neural nets split stems so parts of a stereo mix can be treated separately.',
          '**Component plug-ins.** In Advanced, each module can sit on any track or bus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Local Processing and Data',
        content: [
          '**iZotope Ozone 12 is installed software that runs inside your own computer’s audio programs; none of the pages read describes uploading your audio for processing.** iZotope’s [analytics opt-in page](https://izotope.com/pages/analytics-opt-in) says: "We do not collect, listen to, or upload your audio files or samples." It does list system details, crash logs and feature usage, and says you can switch Usage Data off in the Product Portal preferences. That page still names Native Instruments USA as the company.',
          'The [privacy policy](https://izotope.com/policies/privacy-policy), effective 1 December 2026, names Artel Software, Inc., a Florida company that operates the iZotope brand, as controller. It also lists audio content that users upload or transmit through its "Services", which it says may be used for research and development. It does not spell out whether that covers audio handled inside the plug-ins, so ask iZotope before working with confidential material.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Self-releasing musicians** who want a starting master and will adjust it by ear.',
          '**Mastering engineers** who need the modules individually and should look at Advanced.',
          '**Studios wanting local tools** instead of an upload-and-wait mastering service.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality of the assistant’s masters.** PromptQuorum mastered nothing with Ozone.',
          '**Where the chat assistant runs.** Not documented on the pages read.',
          '**Processor load.** The pages read give no RAM or CPU minimum.',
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
            Tool: '[iZotope RX](/power-local-llm/izotope-rx-review)',
            Platforms: 'Mac, Windows',
            'Price / licence': 'Paid, closed source',
            'Key difference': 'Audio repair editor and plug-ins',
          },
          {
            Tool: '[iZotope Nectar](/power-local-llm/izotope-nectar-review)',
            Platforms: 'Mac, Windows',
            'Price / licence': 'Paid, closed source',
            'Key difference': 'Vocal production chain with an assistant',
          },
        ],
        note: 'Check current price, licence and platforms on each tool’s own page; none of them was tested against iZotope Ozone 12.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I match my own reference track?',
            a: 'Yes. iZotope’s guide says you can import audio files from your computer as custom targets; the assistant learns their loudest eight seconds.',
          },
          {
            q: 'Will the master be exactly at my target loudness?',
            a: 'Not necessarily. The guide says only part of the track is analysed, and suggests RX Loudness Control for strict compliance.',
          },
          {
            q: 'Is there a subscription?',
            a: 'Yes. iZotope Pro at $25 a month includes Ozone 12 Advanced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ozone 12 is a broad mastering toolbox with an assistant that runs where your audio already is, your DAW. Buy by edition: Elements for the assistant, Standard for the module set, Advanced for stems, Unlimiter and component plug-ins. PromptQuorum has not tested the results.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — product page, read 25 December 2026.',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — release notes: version numbers and dates.',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — user guide.',
          '[iZotope legal pages](https://izotope.com/policies/privacy-policy) — privacy policy, analytics page and licence agreement. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — report on the acquisition by Boris FX, July 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[iZotope RX](/power-local-llm/izotope-rx-review) — Audio repair editor and plug-ins',
          '[iZotope Nectar](/power-local-llm/izotope-nectar-review) — Vocal production chain with an assistant',
          '[Local LLM Software Directory](/directory) — the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'iZotope Ozone 12 Review: AI Mastering Inside Your DAW',
      description: 'Ozone 12 comes in three editions from $55 to $499, and only Advanced loads modules as separate plug-ins. Master Assistant, requirements, data.',
      url: 'https://www.promptquorum.com/power-local-llm/izotope-ozone-review',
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
          name: 'iZotope Ozone',
        },
        {
          '@type': 'Thing',
          name: 'Boris FX',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/izotope-ozone-review',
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
          name: 'iZotope Ozone Review',
          item: 'https://www.promptquorum.com/power-local-llm/izotope-ozone-review',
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
    title: 'iZotope Ozone 12 im Überblick: KI-Mastering in der DAW',
    seoTitle: 'iZotope Ozone 12: Einzel-Plug-ins nur in Advanced',
    intro: 'iZotope Ozone 12 ist eine kostenpflichtige Mastering-Suite für Mac und Windows, die als Plug-in in Ihrer DAW läuft. Der Master Assistant hört Ihren Mix und baut eine Ausgangskette. Version 12.2.0 ist auf den 20. Oktober 2026 datiert.',
    metaDescription: 'Ozone 12 gibt es in drei Editionen von $55 bis $499; nur Advanced lädt Module als einzelne Plug-ins. Master Assistant, Anforderungen und Daten.',
    twitterDescription: 'Ozone 12: Unterschiede zwischen Elements, Standard und Advanced, Arbeitsweise des Master Assistant und der neue Abo-Chat.',
    audience: 'Produzenten und Mastering-Engineers, die Ozone-12-Editionen vergleichen und wissen wollen, was auf dem eigenen Rechner läuft.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone Test',
    targetKeywords: [
      'izotope ozone Test',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone lokale KI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12 ist eine lokal installierte Mastering-Suite, deren Master Assistant einen Abschnitt Ihres Mixes analysiert und eine Bearbeitungskette vorschlägt.** **Die Edition entscheidet, was Sie außerhalb des Hauptfensters nutzen können.**',
    quickAnswerTop: {
      de: {
        question: 'Welche Ozone-12-Edition hat einzelne Plug-ins?',
        answer: 'Nur Advanced. Dort gibt es die 20 Module als einzelne Plug-ins; Standard führt 14 Module nur im Ozone-Fenster aus, Elements enthält keine einzelnen Module.',
        bullets: [
          'Elements $55, Standard $219, Advanced $499.',
          'Es gibt eine 10-Tage-Testversion.',
          'Der Master Assistant braucht mindestens 8 Sekunden Audio.',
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
        label: 'Was ist iZotope Ozone 12?',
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
            text: 'iZotope Ozone 12 ist Mastering-Software, die einem fertigen Stereomix Lautheit und Klangbalance gibt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie spielen die lauteste Stelle des Songs ab, der Assistent schlägt Einstellungen vor, Sie verfeinern sie.',
          },
        ],
        items: [
          'Stand: Version 12.2.0 vom 20. Oktober 2026, daher kein Warnhinweis.',
          'KI: Master Assistant sowie maschinelles Lernen im Unlimiter (nur Advanced) und neuronale Netze in Stem Focus.',
          'Editionen: Einzel-Plug-ins gibt es nur in Advanced.',
          'Neu: 12.2.0 bringt einen Chat-Assistenten für Abonnenten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf Produktseiten, Versionshinweise, Handbuch und Rechtstexte von iZotope, gelesen am 25. Dezember 2026. PromptQuorum hat iZotope Ozone 12 weder installiert noch getestet; Klangqualität und Leistung werden nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist iZotope Ozone 12?',
        content: [
          '**Ozone deckt die letzte Stufe eines Mixes ab: EQ, Dynamik, Stereobreite, Limiting und Vintage-Prozessoren plus Assistenten und Referenzabgleich.** Version 12 führte Stem EQ, Bass Control und Unlimiter ein. Advanced hat 20 Module.',
          'iZotope gehört seit Juli 2026 zu [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope); zuvor war es Teil von Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Elements $55, Standard $219, Advanced $499.** Der Master Assistant braucht mindestens 8 Sekunden Audio.',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            Punkt: 'Preis',
            Angaben: '$55 Elements, $219 Standard, $499 Advanced; iZotope Pro für $25 im Monat enthält Advanced',
          },
          {
            Punkt: 'Testversion',
            Angaben: 'Kostenlose 10-Tage-Testversion',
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
          '**Betriebssystem:** macOS Sonoma 14.8, Sequoia 15.8 oder Tahoe 26.x (Intel oder Apple Silicon); Windows 10 22H2 oder 11 24H2.',
          '**Formate:** AAX, AU und VST3, nur 64 Bit; VST2 entfällt.',
          '**Edition:** Stem EQ, Unlimiter und Clarity gibt es nur in Advanced.',
          '**Analyse:** die lauteste Stelle abspielen; maximal 60 Sekunden werden ausgewertet, die integrierte Lautheit kann also vom Ziel abweichen.',
          '**Chat-Assistent:** nur im Abo, und die gelesenen Seiten sagen nicht, wo Ihre Eingaben verarbeitet werden.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was der Hersteller dokumentiert',
        items: [
          '**Master Assistant.** Vergleicht den Track mit Genre-Zielen oder eigenen Referenzdateien vom Rechner und baut eine Kette mit regelbarer Intensität und Ziellautheit.',
          '**Unlimiter.** Holt mit maschinellem Lernen Transienten zurück, die durch starke Kompression verloren gingen.',
          '**Stem Focus und Stem EQ.** Neuronale Netze trennen Stems, um Teile eines Stereomixes gezielt zu bearbeiten.',
          '**Einzel-Plug-ins.** In Advanced kann jedes Modul auf jeder Spur oder jedem Bus liegen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Lokale Verarbeitung und Daten',
        content: [
          '**iZotope Ozone 12 ist installierte Software, die in den Audioprogrammen auf Ihrem eigenen Rechner läuft; keine der gelesenen Seiten beschreibt, dass Ihr Audio zur Verarbeitung hochgeladen wird.** Auf der [Analytics-Opt-in-Seite](https://izotope.com/pages/analytics-opt-in) von iZotope steht: „We do not collect, listen to, or upload your audio files or samples.“ Die Seite nennt aber Systemdaten, Absturzprotokolle und Funktionsnutzung und erklärt, dass sich „Usage Data“ in den Einstellungen des Product Portal abschalten lässt. Als Unternehmen nennt sie noch Native Instruments USA.',
          'Die [Datenschutzerklärung](https://izotope.com/policies/privacy-policy), gültig ab 1. Dezember 2026, nennt Artel Software, Inc., ein Unternehmen aus Florida, das die Marke iZotope betreibt, als Verantwortlichen. Sie führt außerdem Audioinhalte auf, die Nutzer über die „Services“ hochladen oder übertragen und die laut Erklärung für Forschung und Entwicklung genutzt werden können. Ob das auch in den Plug-ins verarbeitetes Audio umfasst, wird nicht ausgeführt; fragen Sie bei vertraulichem Material vorher bei iZotope nach.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Musiker mit eigenem Release**, die ein Ausgangsmaster wollen und nach Gehör anpassen.',
          '**Mastering-Engineers**, die einzelne Module brauchen und Advanced ansehen sollten.',
          '**Studios, die lokale Werkzeuge** statt eines Upload-Masteringdienstes wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität der Master des Assistenten.** PromptQuorum hat nichts mit Ozone gemastert.',
          '**Wo der Chat-Assistent läuft.** Auf den gelesenen Seiten nicht dokumentiert.',
          '**Prozessorlast.** Keine RAM- oder CPU-Mindestangabe auf den gelesenen Seiten.',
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
            Werkzeug: '[iZotope RX](/de/power-local-llm/izotope-rx-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig, proprietär',
            Unterschied: 'Audioreparatur: Editor und Plug-ins',
          },
          {
            Werkzeug: '[iZotope Nectar](/de/power-local-llm/izotope-nectar-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig, proprietär',
            Unterschied: 'Vocal-Produktionskette mit Assistent',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Werkzeugs; keines wurde mit iZotope Ozone 12 verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich eine eigene Referenz verwenden?',
            a: 'Ja. Laut Handbuch importieren Sie Audiodateien vom Rechner als eigene Ziele; der Assistent lernt deren lauteste acht Sekunden.',
          },
          {
            q: 'Trifft das Master exakt meine Ziellautheit?',
            a: 'Nicht unbedingt. Laut Handbuch wird nur ein Teil analysiert; für strenge Vorgaben nennt es RX Loudness Control.',
          },
          {
            q: 'Gibt es ein Abo?',
            a: 'Ja. iZotope Pro für $25 im Monat enthält Ozone 12 Advanced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Ozone 12 ist ein breiter Mastering-Werkzeugkasten mit einem Assistenten, der dort läuft, wo Ihr Audio liegt: in der DAW. Wählen Sie nach Edition: Elements für den Assistenten, Standard für den Modulsatz, Advanced für Stems, Unlimiter und Einzel-Plug-ins. Die Ergebnisse hat PromptQuorum nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — Produktseite, gelesen am 25. Dezember 2026.',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — Versionshinweise: Versionsnummern und Daten.',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — Benutzerhandbuch.',
          '[Rechtstexte von iZotope](https://izotope.com/policies/privacy-policy) — Datenschutzerklärung, Analytics-Seite und Lizenzvertrag. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Bericht zur Übernahme durch Boris FX, Juli 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[iZotope RX](/de/power-local-llm/izotope-rx-review) — Audioreparatur: Editor und Plug-ins',
          '[iZotope Nectar](/de/power-local-llm/izotope-nectar-review) — Vocal-Produktionskette mit Assistent',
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
    title: 'Reseña de iZotope Ozone 12: masterización con IA en tu DAW',
    seoTitle: 'iZotope Ozone 12: plug-ins sueltos solo en Advanced',
    intro: 'iZotope Ozone 12 es una suite de masterización de pago para Mac y Windows que funciona como plug-in en tu DAW. Master Assistant escucha tu mezcla y crea una cadena de partida. La versión 12.2.0 tiene fecha del 20 de octubre de 2026.',
    metaDescription: 'Ozone 12 tiene tres ediciones de $55 a $499 y solo Advanced carga los módulos como plug-ins sueltos. Master Assistant, requisitos y tus datos.',
    twitterDescription: 'Ozone 12: diferencias entre Elements, Standard y Advanced, cómo funciona Master Assistant y el nuevo chat por suscripción.',
    audience: 'Productores e ingenieros que comparan ediciones de Ozone 12 y quieren saber qué se ejecuta en su equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone reseña',
    targetKeywords: [
      'izotope ozone reseña',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12 es una suite de masterización instalada en tu equipo; Master Assistant analiza un fragmento de la mezcla y propone una cadena.** **La edición que compres decide qué puedes usar fuera de la ventana principal.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué edición de Ozone 12 tiene plug-ins individuales?',
        answer: 'Solo Advanced. Ofrece sus 20 módulos como plug-ins separados; Standard usa 14 módulos solo dentro de Ozone y Elements no incluye módulos individuales.',
        bullets: [
          'Elements $55, Standard $219, Advanced $499.',
          'Hay una prueba de 10 días.',
          'Master Assistant necesita al menos 8 segundos de audio.',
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
        label: '¿Qué es iZotope Ozone 12?',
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
            text: 'iZotope Ozone 12 es un programa de masterización que da volumen y equilibrio tonal a una mezcla estéreo terminada.',
          },
          {
            type: 'plain-terms',
            text: 'Reproduces la parte más fuerte de la canción, el asistente propone ajustes y tú los afinas.',
          },
        ],
        items: [
          'Versión 12.2.0, del 20 de octubre de 2026, sin aviso de abandono.',
          'IA: Master Assistant, aprendizaje automático en Unlimiter (solo Advanced) y redes neuronales en Stem Focus.',
          'Ediciones: los plug-ins sueltos son solo de Advanced.',
          'Novedad: 12.2.0 añade un asistente de chat para suscriptores.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en las páginas de producto, las notas de versión, el manual y los textos legales de iZotope, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado iZotope Ozone 12, así que no valora la calidad del sonido ni el rendimiento.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es iZotope Ozone 12?',
        content: [
          '**Ozone cubre la última etapa de la mezcla: ecualizador, dinámica, imagen estéreo, limitación y procesadores vintage, además de asistentes y comparación con referencias.** La versión 12 trajo Stem EQ, Bass Control y Unlimiter. Advanced tiene 20 módulos.',
          'iZotope pertenece a [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julio de 2026; antes formaba parte de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Elements $55, Standard $219, Advanced $499.** Master Assistant necesita al menos 8 segundos de audio.',
        ],
        columns: [
          'Dato',
          'Detalles',
        ],
        rows: [
          {
            Dato: 'Sitio web',
            Detalles: '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            Dato: 'Precio',
            Detalles: '$55 Elements, $219 Standard, $499 Advanced; iZotope Pro por $25 al mes incluye Advanced',
          },
          {
            Dato: 'Prueba',
            Detalles: 'Prueba gratuita de 10 días',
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
          '**Sistema:** macOS Sonoma 14.8, Sequoia 15.8 o Tahoe 26.x (Intel o Apple silicon); Windows 10 22H2 u 11 24H2.',
          '**Formatos:** AAX, AU y VST3, solo 64 bits; VST2 ya no se admite.',
          '**Edición:** Stem EQ, Unlimiter y Clarity son solo de Advanced.',
          '**Análisis:** reproduce la parte más fuerte; se analizan como máximo 60 segundos, así que el volumen integrado final puede diferir del objetivo.',
          '**Asistente de chat:** solo con suscripción y las páginas leídas no dicen dónde procesa lo que escribes.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que documenta el fabricante',
        items: [
          '**Master Assistant.** Compara la pista con objetivos por género o con referencias propias de tu equipo y monta una cadena con intensidad y volumen ajustables.',
          '**Unlimiter.** Recupera con aprendizaje automático los transitorios perdidos por compresión fuerte.',
          '**Stem Focus y Stem EQ.** Redes neuronales separan pistas para tratar partes de una mezcla estéreo.',
          '**Plug-ins individuales.** En Advanced cada módulo puede ir en cualquier pista o bus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Procesamiento local y datos',
        content: [
          '**iZotope Ozone 12 es software instalado que funciona dentro de los programas de audio de tu propio ordenador; ninguna de las páginas leídas describe que tu audio se suba para procesarlo.** La [página de consentimiento de analíticas](https://izotope.com/pages/analytics-opt-in) de iZotope dice: "We do not collect, listen to, or upload your audio files or samples." Sí enumera datos del sistema, registros de fallos y uso de funciones, e indica que "Usage Data" puede desactivarse en las preferencias de Product Portal. Esa página aún nombra a Native Instruments USA como empresa.',
          'La [política de privacidad](https://izotope.com/policies/privacy-policy), en vigor desde el 1 de diciembre de 2026, nombra como responsable a Artel Software, Inc., una empresa de Florida que gestiona la marca iZotope. También menciona el contenido de audio que los usuarios suben o transmiten a través de sus "Services", que según la política puede usarse para investigación y desarrollo. No aclara si incluye el audio tratado dentro de los plug-ins, así que pregunta a iZotope antes de trabajar con material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Músicos que autoeditan** y quieren un máster de partida para ajustar de oído.',
          '**Ingenieros de masterización** que necesitan módulos sueltos y deben mirar Advanced.',
          '**Estudios que prefieren herramientas locales** a un servicio de subir y esperar.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de los másteres del asistente.** PromptQuorum no masterizó nada con Ozone.',
          '**Dónde se ejecuta el chat.** No se documenta en las páginas leídas.',
          '**Carga del procesador.** Sin mínimos de RAM o CPU en las páginas leídas.',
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
            Herramienta: '[iZotope RX](/es/power-local-llm/izotope-rx-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago, propietario',
            'Diferencia principal': 'Reparación de audio: editor y plug-ins',
          },
          {
            Herramienta: '[iZotope Nectar](/es/power-local-llm/izotope-nectar-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago, propietario',
            'Diferencia principal': 'Cadena de producción vocal con asistente',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada herramienta; ninguna se ha probado frente a iZotope Ozone 12.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar mi propia referencia?',
            a: 'Sí. Según el manual, importas archivos de tu equipo como objetivos propios; el asistente aprende sus ocho segundos más fuertes.',
          },
          {
            q: '¿El máster quedará exactamente en mi volumen objetivo?',
            a: 'No necesariamente. El manual dice que solo se analiza una parte y remite a RX Loudness Control para normas estrictas.',
          },
          {
            q: '¿Hay suscripción?',
            a: 'Sí. iZotope Pro por $25 al mes incluye Ozone 12 Advanced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Ozone 12 es una caja de herramientas amplia con un asistente que trabaja donde ya está tu audio: el DAW. Elige por edición: Elements para el asistente, Standard para el juego de módulos y Advanced para pistas separadas, Unlimiter y plug-ins sueltos. PromptQuorum no ha probado los resultados.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — página de producto, leída el 25 de diciembre de 2026.',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — notas de versión: números y fechas.',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — manual de usuario.',
          '[Textos legales de iZotope](https://izotope.com/policies/privacy-policy) — política de privacidad, página de analíticas y contrato de licencia. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — noticia sobre la compra por Boris FX, julio de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[iZotope RX](/es/power-local-llm/izotope-rx-review) — Reparación de audio: editor y plug-ins',
          '[iZotope Nectar](/es/power-local-llm/izotope-nectar-review) — Cadena de producción vocal con asistente',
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
    title: 'Avis sur iZotope Ozone 12 : mastering par IA dans la DAW',
    seoTitle: 'iZotope Ozone 12 : plug-ins séparés dans Advanced seul',
    intro: 'iZotope Ozone 12 est une suite de mastering payante pour Mac et Windows qui fonctionne comme plug-in dans votre DAW. Master Assistant écoute le mix et construit une chaîne de départ. La version 12.2.0 est datée du 20 octobre 2026.',
    metaDescription: 'Ozone 12 existe en trois éditions de $55 à $499, et seule Advanced charge les modules en plug-ins séparés. Master Assistant, prérequis et données.',
    twitterDescription: 'Ozone 12 : ce qui sépare Elements, Standard et Advanced, le fonctionnement de Master Assistant et le nouveau chat par abonnement.',
    audience: 'Producteurs et ingénieurs mastering qui comparent les éditions d’Ozone 12 et veulent savoir ce qui tourne sur leur machine.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone avis',
    targetKeywords: [
      'izotope ozone avis',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone IA locale',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12 est une suite de mastering installée sur votre ordinateur : Master Assistant analyse un passage du mix et propose une chaîne.** **L’édition achetée détermine ce que vous pouvez utiliser hors de la fenêtre principale.**',
    quickAnswerTop: {
      fr: {
        question: 'Quelle édition d’Ozone 12 propose des plug-ins séparés ?',
        answer: 'Seulement Advanced, avec ses 20 modules en plug-ins individuels ; Standard fait tourner 14 modules dans la fenêtre Ozone uniquement et Elements n’en propose aucun séparément.',
        bullets: [
          'Elements $55, Standard $219, Advanced $499.',
          'Un essai de 10 jours est proposé.',
          'Master Assistant a besoin d’au moins 8 secondes de son.',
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
        label: 'Qu’est-ce que iZotope Ozone 12 ?',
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
            text: 'iZotope Ozone 12 est un logiciel de mastering qui donne à un mix stéréo terminé son niveau et son équilibre tonal.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lisez la partie la plus forte du morceau, l’assistant propose des réglages et vous les affinez.',
          },
        ],
        items: [
          'Version 12.2.0 du 20 octobre 2026 : aucun avertissement d’abandon.',
          'IA : Master Assistant, apprentissage automatique dans Unlimiter (Advanced seul) et réseaux neuronaux dans Stem Focus.',
          'Éditions : les plug-ins séparés sont réservés à Advanced.',
          'Nouveauté : la 12.2.0 ajoute un assistant conversationnel pour les abonnés.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur les pages produit, les notes de version, le manuel et les pages juridiques d’iZotope, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé iZotope Ozone 12 : la qualité sonore et les performances ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que iZotope Ozone 12 ?',
        content: [
          '**Ozone couvre la dernière étape du mix : égalisation, dynamique, image stéréo, limitation et processeurs vintage, plus assistants et comparaison à une référence.** La version 12 a introduit Stem EQ, Bass Control et Unlimiter. Advanced compte 20 modules.',
          'iZotope appartient à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) depuis juillet 2026 ; auparavant, il faisait partie de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Elements $55, Standard $219, Advanced $499.** Master Assistant a besoin d’au moins 8 secondes de son.',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            'Élément': 'Prix',
            'Détails': '$55 Elements, $219 Standard, $499 Advanced ; iZotope Pro à $25 par mois inclut Advanced',
          },
          {
            'Élément': 'Essai',
            'Détails': 'Essai gratuit de 10 jours',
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
          '**Système :** macOS Sonoma 14.8, Sequoia 15.8 ou Tahoe 26.x (Intel ou Apple silicon) ; Windows 10 22H2 ou 11 24H2.',
          '**Formats :** AAX, AU et VST3, 64 bits uniquement ; le VST2 n’est plus pris en charge.',
          '**Édition :** Stem EQ, Unlimiter et Clarity sont réservés à Advanced.',
          '**Analyse :** lisez la partie la plus forte ; 60 secondes au maximum sont analysées, le niveau intégré final peut donc différer de la cible.',
          '**Assistant conversationnel :** réservé à l’abonnement ; les pages lues ne disent pas où vos saisies sont traitées.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que documente l’éditeur',
        items: [
          '**Master Assistant.** Compare le morceau à des cibles par genre ou à vos références locales et bâtit une chaîne à intensité et niveau réglables.',
          '**Unlimiter.** Restaure par apprentissage automatique les transitoires écrasés par une forte compression.',
          '**Stem Focus et Stem EQ.** Des réseaux neuronaux séparent les pistes pour traiter des parties d’un mix stéréo.',
          '**Plug-ins individuels.** Dans Advanced, chaque module peut aller sur n’importe quelle piste ou bus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Traitement local et données',
        content: [
          '**iZotope Ozone 12 est un logiciel installé qui fonctionne dans les programmes audio de votre propre ordinateur ; aucune des pages consultées ne décrit un envoi de votre audio pour traitement.** La [page de consentement aux statistiques](https://izotope.com/pages/analytics-opt-in) d’iZotope indique : « We do not collect, listen to, or upload your audio files or samples. » Elle cite en revanche des données système, des journaux de plantage et l’usage des fonctions, et précise que « Usage Data » peut être désactivé dans les préférences de Product Portal. La page nomme encore Native Instruments USA comme société.',
          'La [politique de confidentialité](https://izotope.com/policies/privacy-policy), en vigueur au 1er décembre 2026, désigne comme responsable Artel Software, Inc., société de Floride qui exploite la marque iZotope. Elle mentionne aussi les contenus audio que les utilisateurs envoient ou transmettent via ses « Services », qui peuvent selon elle servir à la recherche et au développement. Elle ne précise pas si cela couvre l’audio traité dans les plug-ins : interrogez iZotope avant de travailler sur des documents confidentiels.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Artistes qui s’autoproduisent** et veulent un master de départ à ajuster à l’oreille.',
          '**Ingénieurs mastering** qui ont besoin de modules séparés et doivent regarder Advanced.',
          '**Studios qui préfèrent des outils locaux** à un service d’envoi en ligne.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**La qualité des masters de l’assistant.** PromptQuorum n’a rien masterisé avec Ozone.',
          '**Le lieu d’exécution du chat.** Non documenté sur les pages lues.',
          '**La charge processeur.** Aucun minimum de RAM ou de CPU indiqué.',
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
            Outil: '[iZotope RX](/fr/power-local-llm/izotope-rx-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant, propriétaire',
            'Différence principale': 'Réparation audio : éditeur et plug-ins',
          },
          {
            Outil: '[iZotope Nectar](/fr/power-local-llm/izotope-nectar-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant, propriétaire',
            'Différence principale': 'Chaîne de production vocale avec assistant',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes sur la page de chaque outil ; aucun n’a été testé face à iZotope Ozone 12.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je utiliser ma propre référence ?',
            a: 'Oui. Selon le manuel, vous importez des fichiers de votre ordinateur comme cibles ; l’assistant apprend leurs huit secondes les plus fortes.',
          },
          {
            q: 'Le master atteindra-t-il exactement le niveau visé ?',
            a: 'Pas forcément. Le manuel précise qu’une partie seulement est analysée et renvoie à RX Loudness Control pour les normes strictes.',
          },
          {
            q: 'Existe-t-il un abonnement ?',
            a: 'Oui. iZotope Pro à $25 par mois inclut Ozone 12 Advanced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ozone 12 est une large boîte à outils de mastering avec un assistant qui travaille là où se trouve déjà votre son : la DAW. Choisissez par édition : Elements pour l’assistant, Standard pour les modules, Advanced pour les pistes, Unlimiter et les plug-ins séparés. PromptQuorum n’a pas testé les résultats.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — page produit, consultée le 25 décembre 2026.',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — notes de version : numéros et dates.',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — manuel utilisateur.',
          '[Pages juridiques d’iZotope](https://izotope.com/policies/privacy-policy) — politique de confidentialité, page de statistiques et contrat de licence. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — article sur le rachat par Boris FX, juillet 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[iZotope RX](/fr/power-local-llm/izotope-rx-review) — Réparation audio : éditeur et plug-ins',
          '[iZotope Nectar](/fr/power-local-llm/izotope-nectar-review) — Chaîne de production vocale avec assistant',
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
    title: 'iZotope Ozone 12レビュー：DAW内で使うAIマスタリング',
    seoTitle: 'Ozone 12：単体プラグインはAdvancedのみ',
    intro: 'iZotope Ozone 12はMacとWindows向けの有料マスタリングスイートで、DAW内のプラグインとして動きます。Master Assistantがミックスを聴いて出発点となるチェーンを作ります。バージョン12.2.0の日付は2026年10月20日です。',
    metaDescription: 'Ozone 12は$55から$499の3エディションで、モジュールを単体プラグインにできるのはAdvancedだけ。アシスタント、要件、データの扱いを解説。',
    twitterDescription: 'Ozone 12：Elements、Standard、Advancedの違い、Master Assistantの仕組み、サブスク向けチャット。',
    audience: 'Ozone 12のエディションを比較し、何が自分のマシンで動くのかを知りたい制作者やマスタリングエンジニア。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone レビュー',
    targetKeywords: [
      'izotope ozone レビュー',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone ローカルAI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12はパソコンにインストールするマスタリングスイートで、Master Assistantが曲の一部を解析して処理チェーンを提案します。** **メインの画面以外で何が使えるかは、選ぶエディション次第です。**',
    quickAnswerTop: {
      ja: {
        question: '単体プラグインがあるのはどのエディション？',
        answer: 'Advancedのみです。20モジュールを単体プラグインとして使えます。Standardの14モジュールはOzoneの画面内だけで、Elementsに単体モジュールはありません。',
        bullets: [
          'Elements $55、Standard $219、Advanced $499。',
          '10日間の体験版があります。',
          'Master Assistantには最低8秒の音声が必要です。',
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
        label: 'iZotope Ozone 12とは',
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
            text: 'iZotope Ozone 12は、完成したステレオミックスの音量と音色バランスを整えるマスタリングソフトです。',
          },
          {
            type: 'plain-terms',
            text: '曲の一番大きい部分を再生するとアシスタントが設定を提案し、それを自分で詰めます。',
          },
        ],
        items: [
          'バージョン12.2.0は2026年10月20日付のため、停滞の警告はありません。',
          'AI：Master Assistantに加え、Unlimiter（Advancedのみ）の機械学習とStem Focusのニューラルネット。',
          'エディション：単体プラグインはAdvancedのみ。',
          '新機能：12.2.0でサブスク加入者向けのチャットアシスタントが追加されました。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは2026年12月25日に確認したiZotopeの製品ページ、リリースノート、ユーザーガイド、法的ページに基づきます。PromptQuorumはiZotope Ozone 12をインストールもテストもしていないため、音質と性能は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Ozone 12とは',
        content: [
          '**OzoneはEQ、ダイナミクス、ステレオイメージ、リミッター、ヴィンテージ系処理に、アシスタントとリファレンス比較を加えた仕上げ工程の道具です。** バージョン12ではStem EQ、Bass Control、Unlimiterが加わりました。Advancedは20モジュールです。',
          'iZotopeは2026年7月から[Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)の傘下です。それ以前はNative Instrumentsの一部でした。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Elements $55、Standard $219、Advanced $499。** Master Assistantには最低8秒の音声が必要です。',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            '項目': '価格',
            '内容': 'Elements $55、Standard $219、Advanced $499。iZotope Pro（月$25）にはAdvancedが含まれます',
          },
          {
            '項目': '体験版',
            '内容': '10日間の無料体験版',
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
          '**OS：**macOS Sonoma 14.8、Sequoia 15.8、Tahoe 26.x（IntelまたはApple silicon）。Windows 10 22H2または11 24H2。',
          '**形式：**AAX、AU、VST3（64ビットのみ）。VST2は非対応です。',
          '**エディション：**Stem EQ、Unlimiter、ClarityはAdvancedのみ。',
          '**解析：**最も大きい部分を再生してください。解析は最長60秒のため、最終的な統合ラウドネスが目標とずれることがあります。',
          '**チャットアシスタント：**サブスク限定で、入力内容の処理場所は確認したページに記載がありません。',
        ],
      },
      features: {
        id: 'key-features',
        title: 'メーカーの公式情報にある機能',
        items: [
          '**Master Assistant。**ジャンル別ターゲットやパソコン内の参照ファイルと比較し、強さと目標ラウドネスを調整できるチェーンを作ります。',
          '**Unlimiter。**機械学習で、強い圧縮で失われたトランジェントを戻します。',
          '**Stem FocusとStem EQ。**ニューラルネットでステムを分け、ステレオミックスの一部を個別に処理します。',
          '**単体プラグイン。**Advancedでは各モジュールを任意のトラックやバスに挿せます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ローカル処理とデータの扱い',
        content: [
          '**iZotope Ozone 12は自分のコンピューターのオーディオソフト内で動くインストール型のソフトウェアで、確認したどのページにも処理のために音声をアップロードするという説明はありません。** iZotopeの[分析データの同意ページ](https://izotope.com/pages/analytics-opt-in)には「We do not collect, listen to, or upload your audio files or samples.」と書かれています。一方でシステム情報、クラッシュログ、機能の利用状況は収集対象として挙げられ、Product Portalの環境設定で「Usage Data」をオフにできるとしています。同ページの会社名は今もNative Instruments USAです。',
          '2026年12月1日発効の[プライバシーポリシー](https://izotope.com/policies/privacy-policy)は、iZotopeブランドを運営するフロリダ州の企業Artel Software, Inc.を管理者としています。また、利用者が「Services」を通じてアップロードまたは送信する音声コンテンツも挙げ、研究開発に使う場合があるとしています。プラグイン内で処理する音声が含まれるかは明記されていないため、機密素材を扱う前にiZotopeへ確認してください。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**自主リリースの音楽家**で、出発点のマスターを耳で調整する人。',
          '**単体モジュールが必要なマスタリングエンジニア**はAdvancedを検討してください。',
          '**アップロード型サービスより手元の道具を使いたいスタジオ。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**アシスタントの仕上がり。**PromptQuorumはOzoneで何もマスタリングしていません。',
          '**チャットの実行場所。**確認したページに記載がありません。',
          '**CPU負荷。**RAMやCPUの最低要件は確認できませんでした。',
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
            'ツール': '[iZotope RX](/ja/power-local-llm/izotope-rx-review)',
            '対応OS': 'Mac, Windows',
            '価格・ライセンス': '有料・非公開ソース',
            '主な違い': '音声修復エディターとプラグイン',
          },
          {
            'ツール': '[iZotope Nectar](/ja/power-local-llm/izotope-nectar-review)',
            '対応OS': 'Mac, Windows',
            '価格・ライセンス': '有料・非公開ソース',
            '主な違い': 'アシスタント付きのボーカル制作チェーン',
          },
        ],
        note: '価格、ライセンス、対応OSは各ツールのページで確認してください。いずれもiZotope Ozone 12との比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '自分の参照曲を使えますか？',
            a: 'はい。ガイドによると、パソコンの音声ファイルを独自ターゲットにでき、最も大きい8秒を学習します。',
          },
          {
            q: '目標ラウドネスにぴったりになりますか？',
            a: '必ずしもそうではありません。解析は一部のみで、厳密な基準にはRX Loudness Controlが案内されています。',
          },
          {
            q: 'サブスクはありますか？',
            a: 'はい。月$25のiZotope ProにOzone 12 Advancedが含まれます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Ozone 12は幅広いマスタリング道具箱で、アシスタントは音声がある場所、つまりDAWで働きます。選び方はエディション次第です。アシスタントならElements、モジュール一式ならStandard、ステム、Unlimiter、単体プラグインならAdvanced。仕上がりはPromptQuorumでは検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — 製品ページ（2026年12月25日確認）。',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — リリースノート（バージョンと日付）。',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — ユーザーガイド。',
          '[iZotopeの法的ページ](https://izotope.com/policies/privacy-policy) — プライバシーポリシー、分析データのページ、使用許諾契約。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FXによる買収の報道（2026年7月）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[iZotope RX](/ja/power-local-llm/izotope-rx-review) — 音声修復エディターとプラグイン',
          '[iZotope Nectar](/ja/power-local-llm/izotope-nectar-review) — アシスタント付きのボーカル制作チェーン',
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
    title: 'Análise do iZotope Ozone 12: masterização com IA na DAW',
    seoTitle: 'iZotope Ozone 12: plug-ins avulsos só no Advanced',
    intro: 'O iZotope Ozone 12 é uma suíte paga de masterização para Mac e Windows que roda como plug-in na sua DAW. O Master Assistant ouve a mix e monta uma cadeia inicial. A versão 12.2.0 tem data de 20 de outubro de 2026.',
    metaDescription: 'O Ozone 12 tem três edições de $55 a $499 e só a Advanced carrega os módulos como plug-ins avulsos. Master Assistant, requisitos e seus dados.',
    twitterDescription: 'Ozone 12: o que separa Elements, Standard e Advanced, como funciona o Master Assistant e o novo chat por assinatura.',
    audience: 'Produtores e engenheiros que comparam edições do Ozone 12 e querem saber o que roda no próprio computador.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone análise',
    targetKeywords: [
      'izotope ozone análise',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**O Ozone 12 é uma suíte de masterização instalada no computador; o Master Assistant analisa um trecho da mix e propõe uma cadeia.** **A edição escolhida define o que dá para usar fora da janela principal.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual edição do Ozone 12 tem plug-ins avulsos?',
        answer: 'Só a Advanced, que oferece os 20 módulos como plug-ins separados; a Standard usa 14 módulos apenas dentro do Ozone e a Elements não traz módulos individuais.',
        bullets: [
          'Elements $55, Standard $219, Advanced $499.',
          'Há um teste de 10 dias.',
          'O Master Assistant precisa de pelo menos 8 segundos de áudio.',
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
        label: 'O que é o iZotope Ozone 12?',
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
            text: 'O iZotope Ozone 12 é um software de masterização que dá volume e equilíbrio tonal a uma mix estéreo pronta.',
          },
          {
            type: 'plain-terms',
            text: 'Você toca a parte mais alta da música, o assistente sugere ajustes e você refina.',
          },
        ],
        items: [
          'Versão 12.2.0, de 20 de outubro de 2026; sem aviso de abandono.',
          'IA: Master Assistant, aprendizado de máquina no Unlimiter (só Advanced) e redes neurais no Stem Focus.',
          'Edições: plug-ins avulsos são exclusivos da Advanced.',
          'Novidade: a 12.2.0 acrescenta um assistente de chat para assinantes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas páginas de produto, notas de versão, manual e textos legais da iZotope, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o iZotope Ozone 12, portanto não avalia qualidade de som nem desempenho.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o iZotope Ozone 12?',
        content: [
          '**O Ozone cobre a última etapa da mix: EQ, dinâmica, imagem estéreo, limitação e processadores vintage, além de assistentes e comparação com referência.** A versão 12 trouxe Stem EQ, Bass Control e Unlimiter. A Advanced tem 20 módulos.',
          'A iZotope pertence à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julho de 2026; antes fazia parte da Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Elements $55, Standard $219, Advanced $499.** O Master Assistant precisa de pelo menos 8 segundos de áudio.',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            Item: 'Preço',
            Detalhes: '$55 Elements, $219 Standard, $499 Advanced; iZotope Pro por $25 ao mês inclui a Advanced',
          },
          {
            Item: 'Teste',
            Detalhes: 'Teste grátis de 10 dias',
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
          '**Sistema:** macOS Sonoma 14.8, Sequoia 15.8 ou Tahoe 26.x (Intel ou Apple silicon); Windows 10 22H2 ou 11 24H2.',
          '**Formatos:** AAX, AU e VST3, só 64 bits; VST2 não é mais suportado.',
          '**Edição:** Stem EQ, Unlimiter e Clarity só na Advanced.',
          '**Análise:** toque a parte mais alta; no máximo 60 segundos são analisados, então o volume integrado final pode diferir da meta.',
          '**Assistente de chat:** só na assinatura, e as páginas lidas não dizem onde ele processa o que você digita.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que o fabricante documenta',
        items: [
          '**Master Assistant.** Compara a faixa com alvos por gênero ou referências do seu computador e monta uma cadeia com intensidade e volume ajustáveis.',
          '**Unlimiter.** Recupera com aprendizado de máquina os transientes perdidos por compressão pesada.',
          '**Stem Focus e Stem EQ.** Redes neurais separam stems para tratar partes de uma mix estéreo.',
          '**Plug-ins avulsos.** Na Advanced, cada módulo pode ir em qualquer faixa ou bus.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Processamento local e dados',
        content: [
          '**O iZotope Ozone 12 é um software instalado que roda dentro dos programas de áudio do seu próprio computador; nenhuma das páginas lidas descreve o envio do seu áudio para processamento.** A [página de consentimento de análises](https://izotope.com/pages/analytics-opt-in) da iZotope diz: "We do not collect, listen to, or upload your audio files or samples." Ela lista, porém, dados do sistema, registros de falhas e uso de recursos, e informa que "Usage Data" pode ser desligado nas preferências do Product Portal. A página ainda cita a Native Instruments USA como empresa.',
          'A [política de privacidade](https://izotope.com/policies/privacy-policy), em vigor desde 1º de dezembro de 2026, aponta como controladora a Artel Software, Inc., empresa da Flórida que opera a marca iZotope. Ela também cita conteúdo de áudio que os usuários enviam ou transmitem pelos seus "Services", que, segundo a política, pode ser usado em pesquisa e desenvolvimento. Não esclarece se isso abrange o áudio tratado dentro dos plug-ins; consulte a iZotope antes de trabalhar com material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Músicos independentes** que querem um master inicial para ajustar de ouvido.',
          '**Engenheiros de masterização** que precisam dos módulos separados e devem olhar a Advanced.',
          '**Estúdios que preferem ferramentas locais** a um serviço de enviar e esperar.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**A qualidade dos masters do assistente.** A PromptQuorum não masterizou nada no Ozone.',
          '**Onde o chat roda.** Não documentado nas páginas lidas.',
          '**Uso de CPU.** Sem mínimos de RAM ou CPU nas páginas lidas.',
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
            Ferramenta: '[iZotope RX](/pt/power-local-llm/izotope-rx-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago, proprietário',
            'Diferença principal': 'Reparo de áudio: editor e plug-ins',
          },
          {
            Ferramenta: '[iZotope Nectar](/pt/power-local-llm/izotope-nectar-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago, proprietário',
            'Diferença principal': 'Cadeia de produção vocal com assistente',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada ferramenta; nenhuma foi testada em comparação com o iZotope Ozone 12.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar minha própria referência?',
            a: 'Sim. Segundo o manual, você importa arquivos do computador como alvos; o assistente aprende os oito segundos mais altos.',
          },
          {
            q: 'O master ficará exatamente no volume desejado?',
            a: 'Não necessariamente. O manual diz que só parte da faixa é analisada e indica o RX Loudness Control para normas rígidas.',
          },
          {
            q: 'Existe assinatura?',
            a: 'Sim. O iZotope Pro por $25 ao mês inclui o Ozone 12 Advanced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Ozone 12 é uma caixa de ferramentas ampla com um assistente que trabalha onde seu áudio já está: a DAW. Escolha pela edição: Elements para o assistente, Standard para o conjunto de módulos e Advanced para stems, Unlimiter e plug-ins avulsos. A PromptQuorum não testou os resultados.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — página do produto, lida em 25 de dezembro de 2026.',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — notas de versão: números e datas.',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — manual do usuário.',
          '[Textos legais da iZotope](https://izotope.com/policies/privacy-policy) — política de privacidade, página de análises e contrato de licença. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — notícia sobre a aquisição pela Boris FX, julho de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[iZotope RX](/pt/power-local-llm/izotope-rx-review) — Reparo de áudio: editor e plug-ins',
          '[iZotope Nectar](/pt/power-local-llm/izotope-nectar-review) — Cadeia de produção vocal com assistente',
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
    title: 'مراجعة iZotope Ozone 12: ماسترينغ بالذكاء الاصطناعي',
    seoTitle: 'iZotope Ozone 12: الإضافات المنفصلة في Advanced فقط',
    intro: 'iZotope Ozone 12 حزمة ماسترينغ مدفوعة على Mac وWindows تعمل كإضافة داخل برنامج DAW. يستمع Master Assistant إلى المزيج ويبني سلسلة أولية. تاريخ الإصدار 12.2.0 هو 20 أكتوبر 2026.',
    metaDescription: 'لـ Ozone 12 ثلاث نسخ من $55 إلى $499، ونسخة Advanced وحدها تحمّل الوحدات كإضافات منفصلة. المساعد والمتطلبات والبيانات.',
    twitterDescription: 'Ozone 12: الفرق بين Elements وStandard وAdvanced، وطريقة عمل Master Assistant، ومحادثة المشتركين الجديدة.',
    audience: 'المنتجون ومهندسو الماسترينغ الذين يقارنون نسخ Ozone 12 ويريدون معرفة ما يعمل على أجهزتهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone مراجعة',
    targetKeywords: [
      'izotope ozone مراجعة',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12 حزمة ماسترينغ تُثبَّت على حاسوبك، ويحلل Master Assistant مقطعًا من المزيج ويقترح سلسلة معالجة.** **والنسخة التي تشتريها تحدد ما يمكنك استخدامه خارج النافذة الرئيسية.**',
    quickAnswerTop: {
      ar: {
        question: 'أي نسخة من Ozone 12 تتيح إضافات منفصلة؟',
        answer: 'Advanced فقط، إذ تقدم وحداتها العشرين كإضافات مستقلة؛ أما Standard فتشغّل 14 وحدة داخل نافذة Ozone فقط، ولا تتضمن Elements وحدات منفردة.',
        bullets: [
          'Elements بسعر $55 وStandard بسعر $219 وAdvanced بسعر $499.',
          'تتوفر تجربة لمدة 10 أيام.',
          'يحتاج Master Assistant إلى 8 ثوانٍ من الصوت على الأقل.',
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
        label: 'ما هو iZotope Ozone 12؟',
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
            text: 'iZotope Ozone 12 برنامج ماسترينغ يمنح المزيج الاستريو النهائي علوّه وتوازنه اللوني.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّل أعلى جزء من الأغنية فيقترح المساعد إعدادات تصقلها بنفسك.',
          },
        ],
        items: [
          'الإصدار 12.2.0 بتاريخ 20 أكتوبر 2026، فلا تحذير من التوقف.',
          'الذكاء الاصطناعي: Master Assistant، وتعلم الآلة في Unlimiter (في Advanced فقط)، وشبكات عصبية في Stem Focus.',
          'النسخ: الإضافات المنفصلة حصرية لـ Advanced.',
          'الجديد: يضيف 12.2.0 مساعد محادثة للمشتركين.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحات المنتج وملاحظات الإصدار ودليل المستخدم والصفحات القانونية لدى iZotope، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum برنامج iZotope Ozone 12 ولم تختبره، لذلك لا تقيّم جودة الصوت ولا الأداء.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو iZotope Ozone 12؟',
        content: [
          '**يغطي Ozone المرحلة الأخيرة من المزيج: المعادل والديناميكيات والصورة المجسمة والتحديد ومعالجات كلاسيكية، مع مساعدين ومطابقة مرجعية.** أدخل الإصدار 12 أدوات Stem EQ وBass Control وUnlimiter. وتضم Advanced عشرين وحدة.',
          'تتبع iZotope شركة [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) منذ يوليو 2026، وكانت قبل ذلك جزءًا من Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**Elements بسعر $55 وStandard بسعر $219 وAdvanced بسعر $499.** يحتاج Master Assistant إلى 8 ثوانٍ من الصوت على الأقل.',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': '$55 لـ Elements و$219 لـ Standard و$499 لـ Advanced؛ واشتراك iZotope Pro بـ $25 شهريًا يشمل Advanced',
          },
          {
            'البند': 'النسخة التجريبية',
            'التفاصيل': 'تجربة مجانية لمدة 10 أيام',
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
          '**نظام التشغيل:** macOS Sonoma 14.8 أو Sequoia 15.8 أو Tahoe 26.x (Intel أو معالج Apple)؛ وWindows 10 22H2 أو 11 24H2.',
          '**الصيغ:** AAX وAU وVST3 بمعمارية 64 بت فقط؛ ولم تعد VST2 مدعومة.',
          '**النسخة:** Stem EQ وUnlimiter وClarity في Advanced فقط.',
          '**التحليل:** شغّل أعلى جزء؛ يُحلَّل 60 ثانية كحد أقصى، لذا قد يختلف العلو المتكامل النهائي عن الهدف.',
          '**مساعد المحادثة:** للمشتركين فقط، ولا تذكر الصفحات المقروءة أين يعالج ما تكتبه.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما توثقه الشركة',
        items: [
          '**Master Assistant.** يقارن المقطع بأهداف حسب النوع أو بملفاتك المرجعية على الحاسوب ثم يبني سلسلة بشدة وعلو قابلين للضبط.',
          '**Unlimiter.** يستعيد بتعلم الآلة العناصر العابرة المفقودة بسبب الضغط الشديد.',
          '**Stem Focus وStem EQ.** تفصل الشبكات العصبية المسارات لمعالجة أجزاء من المزيج.',
          '**الإضافات المنفصلة.** في Advanced يمكن وضع أي وحدة على أي مسار أو ناقل.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'المعالجة المحلية والبيانات',
        content: [
          '**iZotope Ozone 12 برنامج يُثبَّت ويعمل داخل برامج الصوت على حاسوبك؛ ولا تصف أي من الصفحات المقروءة رفع صوتك لمعالجته.** تقول [صفحة الموافقة على التحليلات](https://izotope.com/pages/analytics-opt-in) لدى iZotope: "We do not collect, listen to, or upload your audio files or samples." لكنها تذكر بيانات النظام وسجلات الأعطال واستخدام المزايا، وتفيد بإمكانية إيقاف "Usage Data" من تفضيلات Product Portal. ولا تزال الصفحة تذكر Native Instruments USA بوصفها الشركة.',
          'تذكر [سياسة الخصوصية](https://izotope.com/policies/privacy-policy) السارية منذ 1 ديسمبر 2026 أن الجهة المتحكمة هي Artel Software, Inc.، وهي شركة في ولاية فلوريدا تدير علامة iZotope. وتورد أيضًا المحتوى الصوتي الذي يرفعه المستخدمون أو يرسلونه عبر "Services"، وتقول إنه قد يُستخدم في البحث والتطوير. ولا توضح ما إذا كان ذلك يشمل الصوت المعالَج داخل الإضافات، لذا اسأل iZotope قبل العمل على مواد سرية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**موسيقيون ينشرون بأنفسهم** ويريدون ماستر أوليًا يعدلونه بالأذن.',
          '**مهندسو ماسترينغ** يحتاجون الوحدات منفردة وعليهم النظر في Advanced.',
          '**استوديوهات تفضّل أدوات محلية** على خدمة الرفع والانتظار.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة نتائج المساعد.** لم تنجز PromptQuorum أي ماسترينغ بـ Ozone.',
          '**مكان تشغيل المحادثة.** غير موثق في الصفحات المقروءة.',
          '**حمل المعالج.** لا حد أدنى للذاكرة أو المعالج في الصفحات المقروءة.',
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
            'الأداة': '[iZotope RX](/ar/power-local-llm/izotope-rx-review)',
            'المنصات': 'Mac, Windows',
            'السعر / الترخيص': 'مدفوع ومغلق المصدر',
            'الفرق الرئيسي': 'محرر وإضافات لإصلاح الصوت',
          },
          {
            'الأداة': '[iZotope Nectar](/ar/power-local-llm/izotope-nectar-review)',
            'المنصات': 'Mac, Windows',
            'السعر / الترخيص': 'مدفوع ومغلق المصدر',
            'الفرق الرئيسي': 'سلسلة إنتاج صوت غنائي مع مساعد',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات في صفحة كل أداة؛ لم تُختبر أي منها مقارنةً بـ iZotope Ozone 12.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أستخدم مرجعي الخاص؟',
            a: 'نعم. وفق الدليل تستورد ملفات من حاسوبك كأهداف مخصصة، ويتعلم المساعد أعلى ثماني ثوانٍ منها.',
          },
          {
            q: 'هل يبلغ الماستر العلو المستهدف بدقة؟',
            a: 'ليس بالضرورة. يذكر الدليل أن جزءًا فقط يُحلَّل ويحيل إلى RX Loudness Control للمعايير الصارمة.',
          },
          {
            q: 'هل يوجد اشتراك؟',
            a: 'نعم. اشتراك iZotope Pro بمبلغ $25 شهريًا يشمل Ozone 12 Advanced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Ozone 12 صندوق أدوات ماسترينغ واسع بمساعد يعمل حيث يوجد صوتك أصلًا، أي داخل DAW. اختر بحسب النسخة: Elements للمساعد، وStandard لمجموعة الوحدات، وAdvanced للمسارات وUnlimiter والإضافات المنفصلة. لم تختبر PromptQuorum النتائج.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — ملاحظات الإصدار: الأرقام والتواريخ.',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — دليل المستخدم.',
          '[الصفحات القانونية لدى iZotope](https://izotope.com/policies/privacy-policy) — سياسة الخصوصية وصفحة التحليلات واتفاقية الترخيص. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — تقرير عن استحواذ Boris FX، يوليو 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[iZotope RX](/ar/power-local-llm/izotope-rx-review) — محرر وإضافات لإصلاح الصوت',
          '[iZotope Nectar](/ar/power-local-llm/izotope-nectar-review) — سلسلة إنتاج صوت غنائي مع مساعد',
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
    title: 'iZotope Ozone 12 评测：在 DAW 内完成的 AI 母带处理',
    seoTitle: 'Ozone 12 评测：独立插件仅 Advanced 版提供',
    intro: 'iZotope Ozone 12 是面向 Mac 和 Windows 的付费母带套件，以插件形式在 DAW 中运行。Master Assistant 会聆听混音并搭建起始处理链。版本 12.2.0 的日期为 2026年10月20日。',
    metaDescription: 'Ozone 12 分三个版本，价格从 $55 到 $499，只有 Advanced 能把模块作为独立插件加载。本文说明母带助手、系统要求和数据处理。',
    twitterDescription: 'Ozone 12：Elements、Standard、Advanced 的区别，母带助手的工作方式，以及订阅用户的新聊天助手。',
    audience: '正在比较 Ozone 12 各版本、想了解哪些功能在本机运行的制作人和母带工程师。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone 评测',
    targetKeywords: [
      'izotope ozone 评测',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone 本地 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12 是安装在电脑上的母带套件，Master Assistant 分析混音片段后给出处理链。** **能否在主窗口之外使用模块，取决于你买哪个版本。**',
    quickAnswerTop: {
      zh: {
        question: '哪个版本提供独立插件？',
        answer: '只有 Advanced，20 个模块都能作为独立插件使用；Standard 的 14 个模块只能在 Ozone 窗口内运行，Elements 不含单独模块。',
        bullets: [
          'Elements $55，Standard $219，Advanced $499。',
          '提供 10 天试用。',
          '母带助手至少需要 8 秒音频。',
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
        label: 'iZotope Ozone 12 是什么？',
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
            text: 'iZotope Ozone 12 是为完成的立体声混音调整响度和音色平衡的母带软件。',
          },
          {
            type: 'plain-terms',
            text: '播放歌曲最响的部分，助手给出设置建议，你再细调。',
          },
        ],
        items: [
          '版本 12.2.0，日期 2026年10月20日，不适用停更警告。',
          'AI：母带助手，加上 Unlimiter（仅 Advanced）的机器学习和 Stem Focus 的神经网络。',
          '版本差异：独立插件为 Advanced 专属。',
          '新增：12.2.0 为订阅用户加入聊天助手。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据 2026年12月25日查阅的 iZotope 产品页、版本说明、用户手册和法律条款页面。PromptQuorum 未安装或测试 iZotope Ozone 12，因此不评价音质与性能。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Ozone 12 是什么？',
        content: [
          '**Ozone 负责混音的最后一步：均衡、动态、声场、限制和复古处理器，另有助手和参考曲匹配。** 12 版加入了 Stem EQ、Bass Control 和 Unlimiter。Advanced 共 20 个模块。',
          'iZotope 自 2026年7月起归属 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)，此前是 Native Instruments 的一部分。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Elements $55，Standard $219，Advanced $499。** 母带助手至少需要 8 秒音频。',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            '项目': '价格',
            '说明': 'Elements $55、Standard $219、Advanced $499；iZotope Pro 每月 $25 含 Advanced',
          },
          {
            '项目': '试用',
            '说明': '10 天免费试用',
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
          '**操作系统：**macOS Sonoma 14.8、Sequoia 15.8 或 Tahoe 26.x（Intel 或 Apple 芯片）；Windows 10 22H2 或 11 24H2。',
          '**格式：**AAX、AU、VST3，仅 64 位；不再支持 VST2。',
          '**版本：**Stem EQ、Unlimiter 和 Clarity 仅限 Advanced。',
          '**分析：**请播放最响部分；最多分析 60 秒，因此最终整体响度可能与目标不同。',
          '**聊天助手：**仅限订阅用户，所读页面未说明输入内容在何处处理。',
        ],
      },
      features: {
        id: 'key-features',
        title: '厂商公开说明的功能',
        items: [
          '**Master Assistant。**按曲风目标或本机参考文件分析音轨，生成强度和响度目标可调的处理链。',
          '**Unlimiter。**用机器学习找回因重度压缩丢失的瞬态。',
          '**Stem Focus 与 Stem EQ。**神经网络分离分轨，单独处理立体声混音中的部分。',
          '**独立插件。**Advanced 中每个模块都能放到任意音轨或总线。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '本地处理与数据',
        content: [
          '**iZotope Ozone 12 是安装在本机、在你自己电脑的音频软件中运行的程序；查阅过的页面都没有提到需要上传音频才能处理。** iZotope 的[分析数据选择页面](https://izotope.com/pages/analytics-opt-in)写明："We do not collect, listen to, or upload your audio files or samples." 但该页面也列出会收集系统信息、崩溃日志和功能使用情况，并说明可在 Product Portal 偏好设置中关闭 "Usage Data"。该页面仍以 Native Instruments USA 作为公司名称。',
          '自 2026年12月1日起生效的[隐私政策](https://izotope.com/policies/privacy-policy)指明数据控制者为运营 iZotope 品牌的佛罗里达州公司 Artel Software, Inc.。政策还提到用户通过其 "Services" 上传或传输的音频内容，并称可用于研发。政策没有说明这是否包括在插件内处理的音频，因此处理保密素材前请先向 iZotope 确认。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**自行发行的音乐人**，想要一个可凭耳朵调整的起始母带。',
          '**需要单独模块的母带工程师**，应看 Advanced。',
          '**偏好本机工具**而非上传等待式母带服务的工作室。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**助手母带的质量。**PromptQuorum 未用 Ozone 做过任何母带。',
          '**聊天助手在哪里运行。**所读页面未说明。',
          '**处理器占用。**所读页面没有内存或处理器最低要求。',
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
            '工具': '[iZotope RX](/zh/power-local-llm/izotope-rx-review)',
            '平台': 'Mac, Windows',
            '价格 / 许可': '付费、闭源',
            '主要区别': '音频修复编辑器与插件',
          },
          {
            '工具': '[iZotope Nectar](/zh/power-local-llm/izotope-nectar-review)',
            '平台': 'Mac, Windows',
            '价格 / 许可': '付费、闭源',
            '主要区别': '带助手的人声制作链',
          },
        ],
        note: '价格、许可与平台请以各工具页面为准；本文未将它们与 iZotope Ozone 12 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能用自己的参考曲吗？',
            a: '可以。手册称可从本机导入音频作为自定义目标，助手学习其中最响的八秒。',
          },
          {
            q: '母带会精确达到目标响度吗？',
            a: '不一定。手册称只分析部分内容，严格的响度规范建议使用 RX Loudness Control。',
          },
          {
            q: '有订阅吗？',
            a: '有。每月 $25 的 iZotope Pro 包含 Ozone 12 Advanced。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Ozone 12 是功能全面的母带工具箱，助手就在音频所在的 DAW 里工作。按版本选择：要助手选 Elements，要整套模块选 Standard，要分轨、Unlimiter 和独立插件选 Advanced。处理效果 PromptQuorum 未作测试。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — 产品页面，查阅于 2026年12月25日。',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — 版本说明：版本号与日期。',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — 用户手册。',
          '[iZotope 法律条款页面](https://izotope.com/policies/privacy-policy) — 隐私政策、分析数据页面与许可协议。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — 关于 Boris FX 收购的报道，2026年7月。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[iZotope RX](/zh/power-local-llm/izotope-rx-review) — 音频修复编辑器与插件',
          '[iZotope Nectar](/zh/power-local-llm/izotope-nectar-review) — 带助手的人声制作链',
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
    title: 'iZotope Ozone 12 리뷰: DAW 안의 AI 마스터링',
    seoTitle: 'Ozone 12: 개별 플러그인은 Advanced만 제공',
    intro: 'iZotope Ozone 12는 Mac과 Windows용 유료 마스터링 제품군으로 DAW 안에서 플러그인으로 실행됩니다. Master Assistant가 믹스를 듣고 시작 체인을 만듭니다. 버전 12.2.0의 날짜는 2026년 10월 20일입니다.',
    metaDescription: 'Ozone 12는 $55부터 $499까지 세 에디션이며, 모듈을 개별 플러그인으로 쓰는 것은 Advanced뿐입니다. 어시스턴트, 요구 사항, 데이터 처리.',
    twitterDescription: 'Ozone 12: Elements, Standard, Advanced의 차이, Master Assistant의 작동 방식, 구독자용 새 채팅.',
    audience: 'Ozone 12 에디션을 비교하며 무엇이 내 컴퓨터에서 실행되는지 알고 싶은 프로듀서와 마스터링 엔지니어.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Ozone 리뷰',
    targetKeywords: [
      'izotope ozone 리뷰',
      'izotope ozone 12',
      'izotope ozone mac',
      'izotope ozone windows',
      'izotope ozone 로컬 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Ozone 12는 컴퓨터에 설치하는 마스터링 제품으로, Master Assistant가 믹스 일부를 분석해 처리 체인을 제안합니다.** **메인 창 밖에서 무엇을 쓸 수 있는지는 에디션에 따라 다릅니다.**',
    quickAnswerTop: {
      ko: {
        question: '개별 플러그인은 어느 에디션에 있나요?',
        answer: 'Advanced에만 있습니다. 20개 모듈을 개별 플러그인으로 쓸 수 있고, Standard의 14개 모듈은 Ozone 창 안에서만, Elements에는 개별 모듈이 없습니다.',
        bullets: [
          'Elements $55, Standard $219, Advanced $499.',
          '10일 체험판이 있습니다.',
          'Master Assistant는 최소 8초의 오디오가 필요합니다.',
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
        label: 'iZotope Ozone 12란?',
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
            text: 'iZotope Ozone 12는 완성된 스테레오 믹스의 음량과 음색 균형을 다듬는 마스터링 소프트웨어입니다.',
          },
          {
            type: 'plain-terms',
            text: '곡에서 가장 큰 부분을 재생하면 어시스턴트가 설정을 제안하고 직접 다듬습니다.',
          },
        ],
        items: [
          '버전 12.2.0, 2026년 10월 20일자로 방치 경고 대상이 아닙니다.',
          'AI: Master Assistant, Unlimiter(Advanced 전용)의 머신러닝, Stem Focus의 신경망.',
          '에디션: 개별 플러그인은 Advanced 전용.',
          '신규: 12.2.0에 구독자용 채팅 어시스턴트가 추가됐습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 확인한 iZotope 제품 페이지, 릴리스 노트, 사용 설명서, 법적 고지를 바탕으로 합니다. PromptQuorum은 iZotope Ozone 12을(를) 설치하거나 테스트하지 않았으므로 음질과 성능은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Ozone 12란?',
        content: [
          '**Ozone은 EQ, 다이내믹스, 스테레오 이미지, 리미팅, 빈티지 프로세서에 어시스턴트와 레퍼런스 매칭을 더한 마무리 도구입니다.** 버전 12에서 Stem EQ, Bass Control, Unlimiter가 추가됐고 Advanced는 모듈 20개입니다.',
          'iZotope는 2026년 7월부터 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) 소속이며, 그전에는 Native Instruments의 일부였습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Elements $55, Standard $219, Advanced $499.** Master Assistant는 최소 8초의 오디오가 필요합니다.',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[izotope.com](https://izotope.com/products/ozone-advanced)',
          },
          {
            '항목': '가격',
            '내용': 'Elements $55, Standard $219, Advanced $499. iZotope Pro 월 $25에 Advanced 포함',
          },
          {
            '항목': '체험판',
            '내용': '10일 무료 체험',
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
          '**운영체제:** macOS Sonoma 14.8, Sequoia 15.8, Tahoe 26.x(Intel 또는 Apple 실리콘). Windows 10 22H2 또는 11 24H2.',
          '**형식:** AAX, AU, VST3, 64비트 전용. VST2는 더 이상 지원하지 않습니다.',
          '**에디션:** Stem EQ, Unlimiter, Clarity는 Advanced 전용입니다.',
          '**분석:** 가장 큰 구간을 재생하세요. 최대 60초만 분석하므로 최종 통합 라우드니스가 목표와 다를 수 있습니다.',
          '**채팅 어시스턴트:** 구독 전용이며 입력 내용이 어디서 처리되는지는 확인한 페이지에 없습니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '제조사가 문서화한 기능',
        items: [
          '**Master Assistant.** 장르 타깃이나 컴퓨터의 레퍼런스 파일과 비교해 강도와 목표 음량을 조절할 수 있는 체인을 만듭니다.',
          '**Unlimiter.** 머신러닝으로 강한 압축에 사라진 트랜지언트를 되살립니다.',
          '**Stem Focus와 Stem EQ.** 신경망이 스템을 분리해 스테레오 믹스의 일부를 따로 처리합니다.',
          '**개별 플러그인.** Advanced에서는 각 모듈을 어느 트랙이나 버스에든 걸 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '로컬 처리와 데이터',
        content: [
          '**iZotope Ozone 12은(는) 내 컴퓨터의 오디오 프로그램 안에서 실행되는 설치형 소프트웨어이며, 확인한 페이지 어디에도 처리를 위해 오디오를 업로드한다는 설명은 없습니다.** iZotope의 [분석 데이터 동의 페이지](https://izotope.com/pages/analytics-opt-in)에는 "We do not collect, listen to, or upload your audio files or samples."라고 되어 있습니다. 다만 시스템 정보, 충돌 로그, 기능 사용 내역은 수집 항목으로 나열되며 Product Portal 환경설정에서 "Usage Data"를 끌 수 있다고 합니다. 이 페이지는 여전히 회사명을 Native Instruments USA로 적고 있습니다.',
          '2026년 12월 1일 시행 [개인정보 처리방침](https://izotope.com/policies/privacy-policy)은 iZotope 브랜드를 운영하는 플로리다 기업 Artel Software, Inc.를 개인정보 관리 주체로 명시합니다. 또한 이용자가 "Services"를 통해 업로드하거나 전송하는 오디오 콘텐츠를 언급하며 연구개발에 사용할 수 있다고 합니다. 플러그인 안에서 처리하는 오디오가 포함되는지는 밝히지 않으므로, 기밀 자료를 다루기 전에 iZotope에 문의하세요.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**직접 발매하는 음악가**로 시작 마스터를 귀로 조정하려는 사람.',
          '**개별 모듈이 필요한 마스터링 엔지니어**는 Advanced를 살펴보세요.',
          '**업로드형 서비스보다 로컬 도구를 원하는 스튜디오.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**어시스턴트 결과물의 품질.** PromptQuorum은 Ozone으로 마스터링하지 않았습니다.',
          '**채팅의 실행 위치.** 확인한 페이지에 문서화돼 있지 않습니다.',
          '**CPU 부하.** RAM·CPU 최소 사양이 확인되지 않았습니다.',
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
            '도구': '[iZotope RX](/ko/power-local-llm/izotope-rx-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료, 비공개 소스',
            '주요 차이': '오디오 복원 편집기와 플러그인',
          },
          {
            '도구': '[iZotope Nectar](/ko/power-local-llm/izotope-nectar-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료, 비공개 소스',
            '주요 차이': '어시스턴트가 있는 보컬 프로덕션 체인',
          },
        ],
        note: '가격, 라이선스, 지원 플랫폼은 각 도구의 페이지에서 확인하세요. 어느 것도 iZotope Ozone 12과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '내 레퍼런스를 쓸 수 있나요?',
            a: '네. 설명서에 따르면 컴퓨터의 오디오 파일을 맞춤 타깃으로 가져오며 가장 큰 8초를 학습합니다.',
          },
          {
            q: '목표 음량에 정확히 맞춰지나요?',
            a: '반드시 그렇지는 않습니다. 일부만 분석하며, 엄격한 기준에는 RX Loudness Control을 안내합니다.',
          },
          {
            q: '구독 상품이 있나요?',
            a: '네. 월 $25인 iZotope Pro에 Ozone 12 Advanced가 포함됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Ozone 12는 폭넓은 마스터링 도구 모음이며, 어시스턴트는 오디오가 있는 DAW에서 일합니다. 에디션으로 고르세요. 어시스턴트는 Elements, 모듈 구성은 Standard, 스템·Unlimiter·개별 플러그인은 Advanced입니다. 결과물은 PromptQuorum이 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ozone 12 Advanced](https://izotope.com/products/ozone-advanced) — 제품 페이지, 2026년 12월 25일 확인.',
          '[Ozone](https://www.izotope.com/pages/release-notes/ozone-advanced) — 릴리스 노트: 버전과 날짜.',
          '[Ozone 12 Master Assistant](https://docs.izotope.com/ozone12/en/master-assistant.html) — 사용 설명서.',
          '[iZotope 법적 고지](https://izotope.com/policies/privacy-policy) — 개인정보 처리방침, 분석 데이터 페이지, 라이선스 계약. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FX 인수 보도, 2026년 7월.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[iZotope RX](/ko/power-local-llm/izotope-rx-review) — 오디오 복원 편집기와 플러그인',
          '[iZotope Nectar](/ko/power-local-llm/izotope-nectar-review) — 어시스턴트가 있는 보컬 프로덕션 체인',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
