// iZotope RX 12 review
// Slug: izotope-rx-review
// Sources (all read 2026-12-25, no hands-on testing): https://docs.izotope.com/rx12/en/authorization.html, https://docs.izotope.com/rx12/en/dialogue-isolate.html, https://izotope.com/products/rx-standard, https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes, https://www.izotope.com/pages/release-notes/rx-standard, https://www.soundonsound.com/reviews/izotope-rx12-advanced;
// izotope.com/policies/privacy-policy (effective 2026-12-01), /pages/analytics-opt-in, /pages/software-license-agreement, Mixonline on the Boris FX purchase.
// Version 12.1.0, last upstream update 2026-11-21 (release notes) -> not stale. No heroImage (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    originalSource: 'https://izotope.com/collections/rx',
    nugget: {
      angle: 'What Standard leaves to Advanced',
      fact: 'Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, EQ matching and De-rustle are Advanced-only ($1,399 against $399 for Standard).',
      sourceUrl: 'https://izotope.com/products/rx-advanced',
      readDate: '2026-12-25',
    },
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope RX 12 Review: Machine-Learning Audio Repair',
    seoTitle: 'iZotope RX 12 Review: What Standard Leaves to Advanced',
    intro: 'iZotope RX 12 is paid audio-repair software for Mac and Windows, with its own editor and DAW plug-ins. It uses neural networks to separate dialogue, noise and reverb and to split music into stems. The current version is 12.1.0.',
    metaDescription: 'RX 12 Standard costs $399, but Scene Rebalance and several dialogue tools sit in the $1,399 Advanced edition. Machine learning, requirements, data.',
    twitterDescription: 'RX 12 review: what the neural modules do, which tools are Advanced-only, offline authorisation and requirements.',
    audience: 'Editors, podcasters and post-production staff who want repair tools on their own computer and need to choose an edition.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX review',
    targetKeywords: [
      'izotope rx review',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx local AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12 is a locally installed repair suite that uses machine learning to remove noise, reverb, bleed and breaths and to rebalance mixes.** **Film-and-TV tools such as Scene Rebalance are only in the Advanced edition.**',
    quickAnswerTop: {
      en: {
        question: 'Can RX 12 work on a computer without internet?',
        answer: 'iZotope’s guide lists offline authorisation as one of three activation methods, next to online and iLok. Its Dialogue Isolate also has an offline quality mode, which refers to processing speed, not to the network.',
        bullets: [
          'Elements $99, Standard $399, Advanced $1,399.',
          '10-day trial, then a limited demo mode.',
          'Dialogue Isolate offers a real-time and a higher-quality offline mode.',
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
        label: 'What Is iZotope RX 12?',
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
            text: 'iZotope RX 12 is software that cleans up recordings: noise, echo, clicks, clipping and unwanted sounds.',
          },
          {
            type: 'plain-terms',
            text: 'You open a recording, let the software find the problem, and remove it in the editor or with a plug-in.',
          },
        ],
        items: [
          'Release: version 12.1.0; iZotope dates it 15 October 2026 (Advanced notes) and 21 November 2026 (Standard notes).',
          'Machine learning: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant and more.',
          'Edition: several post-production modules are Advanced-only.',
          'Price: from $99 to $1,399, or via subscription.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on iZotope’s product pages, release notes, user guide and legal pages, read on 25 December 2026. PromptQuorum has not installed or tested iZotope RX 12, so sound quality and performance are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is iZotope RX 12?',
        content: [
          '**RX combines a spectral audio editor with repair plug-ins.** RX 12, launched in April 2026, rebuilt De-bleed and Breath Control, added real-time plug-ins and introduced Scene Rebalance. Version 12.1.0 mainly fixes installation permissions and subscription activation.',
          'iZotope has belonged to [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) since July 2026; before that it was part of Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate offers a real-time and a higher-quality offline mode.',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Website',
            Details: '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            Option: 'Price',
            Details: '$99 Elements, $399 Standard, $1,399 Advanced; RX 12 Standard is also in iZotope Pro at $25 a month',
          },
          {
            Option: 'Trial',
            Details: 'Free 10-day trial',
          },
          {
            Option: 'Platforms',
            Details: 'Mac and Windows (editor and plug-ins)',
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
          '**Operating system:** macOS Sonoma 14.7, Sequoia 15.8 or Tahoe 26.x (Intel or Apple silicon); Windows 10 22H2 or 11 24H2.',
          '**Formats:** AU, AAX, AudioSuite, VST3 and ARA, 64-bit only; several modules exist in only some formats.',
          '**Advanced-only:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, EQ matching and De-rustle.',
          '**Speed:** the best Dialogue Isolate quality runs offline with higher latency, so it suits renders more than live monitoring.',
          '**Stems:** Sound On Sound’s July 2026 review notes that Music Rebalance gives four stems while some competitors offer more.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Vendor Documents',
        items: [
          '**Dialogue Isolate.** A machine-learning algorithm trained on speech, noise and reverberant data separates the three so you can set each level.',
          '**Repair Assistant.** Listens to a selection or playback and proposes repair settings.',
          '**Music Rebalance.** Neural nets split vocals, bass, percussion and other parts, offline or in real time.',
          '**De-bleed and Breath Control.** Rebuilt with new neural nets; De-bleed no longer needs a reference track.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Local Processing and Data',
        content: [
          '**iZotope RX 12 is installed software that runs inside your own computer’s audio programs; none of the pages read describes uploading your audio for processing.** iZotope’s [analytics opt-in page](https://izotope.com/pages/analytics-opt-in) says: "We do not collect, listen to, or upload your audio files or samples." It does list system details, crash logs and feature usage, and says you can switch Usage Data off in the Product Portal preferences. That page still names Native Instruments USA as the company.',
          'The [privacy policy](https://izotope.com/policies/privacy-policy), effective 1 December 2026, names Artel Software, Inc., a Florida company that operates the iZotope brand, as controller. It also lists audio content that users upload or transmit through its "Services", which it says may be used for research and development. It does not spell out whether that covers audio handled inside the plug-ins, so ask iZotope before working with confidential material.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Podcast and interview editors** who want noise and reverb removal on their own machine.',
          '**Post-production teams** who need Scene Rebalance or Ambience Match and can justify Advanced.',
          '**Musicians repairing takes** who may manage with Elements or Standard.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Repair quality.** PromptQuorum processed no files with RX.',
          '**Speed on a given computer.** The pages read give no benchmarks or RAM minimum.',
          '**Network use during processing.** The pages read do not describe any, and PromptQuorum did not measure traffic.',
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
            Tool: '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / licence': 'Free / MIT',
            'Key difference': 'Free app that only splits stems',
          },
          {
            Tool: '[AudioSmith](/power-local-llm/audiosmith-review)',
            Platforms: 'Mac',
            'Price / licence': 'Free / AGPL-3.0',
            'Key difference': 'Open-source voice studio with voice isolation',
          },
          {
            Tool: '[iZotope Ozone](/power-local-llm/izotope-ozone-review)',
            Platforms: 'Mac, Windows',
            'Price / licence': 'Paid, closed source',
            'Key difference': 'Mastering suite for the final stereo mix',
          },
        ],
        note: 'Check current price, licence and platforms on each tool’s own page; none of them was tested against iZotope RX 12.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What happens after the trial?',
            a: 'iZotope’s guide says the software continues in a demo mode with limitations after the 10-day trial.',
          },
          {
            q: 'Is there a standalone application?',
            a: 'Yes. RX includes the RX Audio Editor besides the plug-ins.',
          },
          {
            q: 'Is RX 12 Standard enough for dialogue?',
            a: 'It includes core tools such as De-bleed and Breath Control; check iZotope’s edition table for the dialogue modules you need.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RX 12 is a deep repair toolkit that keeps the work in your own editor or DAW and documents machine learning in its key modules. Buy the edition by the modules you need, not by name: the film-and-TV tools cost far more. PromptQuorum has not tested how well it repairs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — product page, read 25 December 2026.',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — release notes: version numbers and dates.',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — release notes: version numbers and dates.',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — user guide.',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — user guide.',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[iZotope legal pages](https://izotope.com/policies/privacy-policy) — privacy policy, analytics page and licence agreement. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — report on the acquisition by Boris FX, July 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) — Free app that only splits stems',
          '[AudioSmith](/power-local-llm/audiosmith-review) — Open-source voice studio with voice isolation',
          '[iZotope Ozone](/power-local-llm/izotope-ozone-review) — Mastering suite for the final stereo mix',
          '[Local LLM Software Directory](/directory) — the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'iZotope RX 12 Review: Machine-Learning Audio Repair',
      description: 'RX 12 Standard costs $399, but Scene Rebalance and several dialogue tools sit in the $1,399 Advanced edition. Machine learning, requirements, data.',
      url: 'https://www.promptquorum.com/power-local-llm/izotope-rx-review',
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
          name: 'iZotope RX',
        },
        {
          '@type': 'Thing',
          name: 'Boris FX',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/izotope-rx-review',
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
          name: 'iZotope RX Review',
          item: 'https://www.promptquorum.com/power-local-llm/izotope-rx-review',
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
    title: 'iZotope RX 12 im Überblick: Audioreparatur mit ML',
    seoTitle: 'iZotope RX 12: was nur die Advanced-Edition bietet',
    intro: 'iZotope RX 12 ist kostenpflichtige Software zur Audioreparatur für Mac und Windows mit eigenem Editor und DAW-Plug-ins. Neuronale Netze trennen Dialog, Rauschen und Hall und zerlegen Musik in Stems. Aktuell ist Version 12.1.0.',
    metaDescription: 'RX 12 Standard kostet $399, doch Scene Rebalance und mehrere Dialogwerkzeuge stecken in Advanced für $1,399. Maschinelles Lernen, Anforderungen.',
    twitterDescription: 'RX 12: was die neuronalen Module tun, welche Werkzeuge nur in Advanced stecken, Offline-Aktivierung und Anforderungen.',
    audience: 'Cutter, Podcaster und Postproduktion, die Reparaturwerkzeuge auf dem eigenen Rechner wollen und eine Edition wählen müssen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX Test',
    targetKeywords: [
      'izotope rx Test',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx lokale KI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12 ist eine lokal installierte Reparatursuite, die mit maschinellem Lernen Rauschen, Hall, Übersprechen und Atmer entfernt und Mixe neu ausbalanciert.** **Film- und TV-Werkzeuge wie Scene Rebalance gibt es nur in Advanced.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert RX 12 auf einem Rechner ohne Internet?',
        answer: 'Das Handbuch nennt die Offline-Aktivierung als eine von drei Methoden neben Online und iLok. Der Offline-Qualitätsmodus von Dialogue Isolate bezieht sich dagegen auf die Rechenzeit, nicht aufs Netz.',
        bullets: [
          'Elements $99, Standard $399, Advanced $1,399.',
          '10 Tage Testphase, danach ein eingeschränkter Demomodus.',
          'Dialogue Isolate bietet einen Echtzeit- und einen hochwertigeren Offline-Modus.',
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
        label: 'Was ist iZotope RX 12?',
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
            text: 'iZotope RX 12 ist Software, die Aufnahmen säubert: Rauschen, Echo, Knackser, Übersteuerung und Störgeräusche.',
          },
          {
            type: 'plain-terms',
            text: 'Sie öffnen eine Aufnahme, lassen das Problem finden und entfernen es im Editor oder per Plug-in.',
          },
        ],
        items: [
          'Stand: Version 12.1.0; iZotope datiert sie auf den 15. Oktober 2026 (Advanced-Hinweise) und den 21. November 2026 (Standard-Hinweise).',
          'Maschinelles Lernen: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant und mehr.',
          'Edition: mehrere Postproduktionsmodule gibt es nur in Advanced.',
          'Preis: von $99 bis $1,399 oder per Abo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf Produktseiten, Versionshinweise, Handbuch und Rechtstexte von iZotope, gelesen am 25. Dezember 2026. PromptQuorum hat iZotope RX 12 weder installiert noch getestet; Klangqualität und Leistung werden nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist iZotope RX 12?',
        content: [
          '**RX verbindet einen Spektral-Editor mit Reparatur-Plug-ins.** RX 12 vom April 2026 hat De-bleed und Breath Control neu gebaut, Echtzeit-Plug-ins ergänzt und Scene Rebalance eingeführt. 12.1.0 behebt vor allem Berechtigungen bei der Installation und die Abo-Aktivierung.',
          'iZotope gehört seit Juli 2026 zu [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope); zuvor war es Teil von Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate bietet einen Echtzeit- und einen hochwertigeren Offline-Modus.',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            Punkt: 'Preis',
            Angaben: '$99 Elements, $399 Standard, $1,399 Advanced; RX 12 Standard steckt auch in iZotope Pro für $25 im Monat',
          },
          {
            Punkt: 'Testversion',
            Angaben: 'Kostenlose 10-Tage-Testversion',
          },
          {
            Punkt: 'Plattformen',
            Angaben: 'Mac und Windows (Editor und Plug-ins)',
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
          '**Betriebssystem:** macOS Sonoma 14.7, Sequoia 15.8 oder Tahoe 26.x (Intel oder Apple Silicon); Windows 10 22H2 oder 11 24H2.',
          '**Formate:** AU, AAX, AudioSuite, VST3 und ARA, nur 64 Bit; manche Module gibt es nur in einigen Formaten.',
          '**Nur Advanced:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, EQ-Matching und De-rustle.',
          '**Tempo:** Die beste Qualität von Dialogue Isolate läuft offline mit höherer Latenz und eignet sich eher zum Rendern als zum Live-Abhören.',
          '**Stems:** Sound On Sound merkt im Test vom Juli 2026 an, dass Music Rebalance vier Stems liefert, manche Konkurrenten mehr.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was der Hersteller dokumentiert',
        items: [
          '**Dialogue Isolate.** Ein mit Sprache, Störgeräusch und Halldaten trainierter Algorithmus trennt alle drei; jeder Pegel ist regelbar.',
          '**Repair Assistant.** Hört eine Auswahl oder die Wiedergabe und schlägt Reparatureinstellungen vor.',
          '**Music Rebalance.** Neuronale Netze trennen Gesang, Bass, Percussion und Rest, offline oder in Echtzeit.',
          '**De-bleed und Breath Control.** Mit neuen neuronalen Netzen neu gebaut; De-bleed braucht keine Referenzspur mehr.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Lokale Verarbeitung und Daten',
        content: [
          '**iZotope RX 12 ist installierte Software, die in den Audioprogrammen auf Ihrem eigenen Rechner läuft; keine der gelesenen Seiten beschreibt, dass Ihr Audio zur Verarbeitung hochgeladen wird.** Auf der [Analytics-Opt-in-Seite](https://izotope.com/pages/analytics-opt-in) von iZotope steht: „We do not collect, listen to, or upload your audio files or samples.“ Die Seite nennt aber Systemdaten, Absturzprotokolle und Funktionsnutzung und erklärt, dass sich „Usage Data“ in den Einstellungen des Product Portal abschalten lässt. Als Unternehmen nennt sie noch Native Instruments USA.',
          'Die [Datenschutzerklärung](https://izotope.com/policies/privacy-policy), gültig ab 1. Dezember 2026, nennt Artel Software, Inc., ein Unternehmen aus Florida, das die Marke iZotope betreibt, als Verantwortlichen. Sie führt außerdem Audioinhalte auf, die Nutzer über die „Services“ hochladen oder übertragen und die laut Erklärung für Forschung und Entwicklung genutzt werden können. Ob das auch in den Plug-ins verarbeitetes Audio umfasst, wird nicht ausgeführt; fragen Sie bei vertraulichem Material vorher bei iZotope nach.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Podcast- und Interview-Cutter**, die Rauschen und Hall auf dem eigenen Rechner entfernen wollen.',
          '**Postproduktionsteams**, die Scene Rebalance oder Ambience Match brauchen und Advanced rechtfertigen können.',
          '**Musiker, die Takes reparieren** und vielleicht mit Elements oder Standard auskommen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität der Reparatur.** PromptQuorum hat keine Datei mit RX bearbeitet.',
          '**Tempo auf einem bestimmten Rechner.** Die gelesenen Seiten nennen weder Benchmarks noch ein RAM-Minimum.',
          '**Netzverkehr bei der Verarbeitung.** Die gelesenen Seiten beschreiben keinen, gemessen hat PromptQuorum nicht.',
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
            Werkzeug: '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Unterschied: 'Kostenlose App nur für Stem-Trennung',
          },
          {
            Werkzeug: '[AudioSmith](/de/power-local-llm/audiosmith-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            Unterschied: 'Open-Source-Sprachstudio mit Stimmisolierung',
          },
          {
            Werkzeug: '[iZotope Ozone](/de/power-local-llm/izotope-ozone-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig, proprietär',
            Unterschied: 'Mastering-Suite für den fertigen Stereomix',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Werkzeugs; keines wurde mit iZotope RX 12 verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was passiert nach der Testphase?',
            a: 'Laut Handbuch läuft die Software nach 10 Tagen in einem eingeschränkten Demomodus weiter.',
          },
          {
            q: 'Gibt es ein eigenständiges Programm?',
            a: 'Ja. Neben den Plug-ins gehört der RX Audio Editor dazu.',
          },
          {
            q: 'Reicht Standard für Dialog?',
            a: 'Kernwerkzeuge wie De-bleed und Breath Control sind dabei; prüfen Sie in iZotopes Editionstabelle, ob Ihre Dialogmodule enthalten sind.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'RX 12 ist ein tiefer Reparaturbaukasten, der die Arbeit im eigenen Editor oder in der DAW belässt und maschinelles Lernen für zentrale Module dokumentiert. Wählen Sie die Edition nach benötigten Modulen: Die Film-und-TV-Werkzeuge kosten deutlich mehr. Die Reparaturqualität hat PromptQuorum nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — Produktseite, gelesen am 25. Dezember 2026.',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — Versionshinweise: Versionsnummern und Daten.',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — Versionshinweise: Versionsnummern und Daten.',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — Benutzerhandbuch.',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — Benutzerhandbuch.',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[Rechtstexte von iZotope](https://izotope.com/policies/privacy-policy) — Datenschutzerklärung, Analytics-Seite und Lizenzvertrag. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Bericht zur Übernahme durch Boris FX, Juli 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) — Kostenlose App nur für Stem-Trennung',
          '[AudioSmith](/de/power-local-llm/audiosmith-review) — Open-Source-Sprachstudio mit Stimmisolierung',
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
    title: 'Reseña de iZotope RX 12: reparación de audio con ML',
    seoTitle: 'iZotope RX 12: lo que solo trae la edición Advanced',
    intro: 'iZotope RX 12 es un software de pago para reparar audio en Mac y Windows, con editor propio y plug-ins para DAW. Usa redes neuronales para separar diálogo, ruido y reverberación y dividir música en pistas. La versión actual es la 12.1.0.',
    metaDescription: 'RX 12 Standard cuesta $399, pero Scene Rebalance y varias herramientas de diálogo están en Advanced, de $1,399. Aprendizaje automático y requisitos.',
    twitterDescription: 'RX 12: qué hacen los módulos neuronales, qué herramientas son solo de Advanced, activación sin conexión y requisitos.',
    audience: 'Editores, podcasters y equipos de posproducción que quieren reparar en su equipo y deben elegir edición.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX reseña',
    targetKeywords: [
      'izotope rx reseña',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12 es una suite de reparación instalada en tu equipo que usa aprendizaje automático para quitar ruido, reverberación, fugas y respiraciones y reequilibrar mezclas.** **Herramientas de cine y TV como Scene Rebalance solo están en Advanced.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona RX 12 en un ordenador sin internet?',
        answer: 'El manual indica la autorización sin conexión como uno de tres métodos, junto a la en línea e iLok. El modo de calidad offline de Dialogue Isolate se refiere al tiempo de cálculo, no a la red.',
        bullets: [
          'Elements $99, Standard $399, Advanced $1,399.',
          'Prueba de 10 días y después un modo demo limitado.',
          'Dialogue Isolate ofrece modo en tiempo real y otro offline de mayor calidad.',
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
        label: '¿Qué es iZotope RX 12?',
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
            text: 'iZotope RX 12 es un programa que limpia grabaciones: ruido, eco, chasquidos, saturación y sonidos no deseados.',
          },
          {
            type: 'plain-terms',
            text: 'Abres una grabación, dejas que detecte el problema y lo eliminas en el editor o con un plug-in.',
          },
        ],
        items: [
          'Versión 12.1.0; iZotope la fecha el 15 de octubre de 2026 (notas de Advanced) y el 21 de noviembre de 2026 (notas de Standard).',
          'Aprendizaje automático: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant y más.',
          'Edición: varios módulos de posproducción son solo de Advanced.',
          'Precio: de $99 a $1,399 o por suscripción.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en las páginas de producto, las notas de versión, el manual y los textos legales de iZotope, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado iZotope RX 12, así que no valora la calidad del sonido ni el rendimiento.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es iZotope RX 12?',
        content: [
          '**RX une un editor espectral con plug-ins de reparación.** RX 12, lanzado en abril de 2026, rehízo De-bleed y Breath Control, añadió plug-ins en tiempo real y Scene Rebalance. La 12.1.0 corrige sobre todo permisos de instalación y la activación por suscripción.',
          'iZotope pertenece a [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julio de 2026; antes formaba parte de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate ofrece modo en tiempo real y otro offline de mayor calidad.',
        ],
        columns: [
          'Dato',
          'Detalles',
        ],
        rows: [
          {
            Dato: 'Sitio web',
            Detalles: '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            Dato: 'Precio',
            Detalles: '$99 Elements, $399 Standard, $1,399 Advanced; RX 12 Standard también está en iZotope Pro por $25 al mes',
          },
          {
            Dato: 'Prueba',
            Detalles: 'Prueba gratuita de 10 días',
          },
          {
            Dato: 'Plataformas',
            Detalles: 'Mac y Windows (editor y plug-ins)',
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
          '**Sistema:** macOS Sonoma 14.7, Sequoia 15.8 o Tahoe 26.x (Intel o Apple silicon); Windows 10 22H2 u 11 24H2.',
          '**Formatos:** AU, AAX, AudioSuite, VST3 y ARA, solo 64 bits; algunos módulos existen solo en ciertos formatos.',
          '**Solo en Advanced:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, ajuste de EQ y De-rustle.',
          '**Velocidad:** la mejor calidad de Dialogue Isolate va offline con más latencia, mejor para renderizar que para escuchar en directo.',
          '**Pistas:** la reseña de Sound On Sound de julio de 2026 señala que Music Rebalance da cuatro pistas y algunos rivales más.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que documenta el fabricante',
        items: [
          '**Dialogue Isolate.** Un algoritmo entrenado con voz, ruido y reverberación separa los tres para ajustar cada nivel.',
          '**Repair Assistant.** Escucha una selección o la reproducción y propone ajustes.',
          '**Music Rebalance.** Redes neuronales separan voz, bajo, percusión y resto, offline o en tiempo real.',
          '**De-bleed y Breath Control.** Rehechos con redes nuevas; De-bleed ya no necesita pista de referencia.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Procesamiento local y datos',
        content: [
          '**iZotope RX 12 es software instalado que funciona dentro de los programas de audio de tu propio ordenador; ninguna de las páginas leídas describe que tu audio se suba para procesarlo.** La [página de consentimiento de analíticas](https://izotope.com/pages/analytics-opt-in) de iZotope dice: "We do not collect, listen to, or upload your audio files or samples." Sí enumera datos del sistema, registros de fallos y uso de funciones, e indica que "Usage Data" puede desactivarse en las preferencias de Product Portal. Esa página aún nombra a Native Instruments USA como empresa.',
          'La [política de privacidad](https://izotope.com/policies/privacy-policy), en vigor desde el 1 de diciembre de 2026, nombra como responsable a Artel Software, Inc., una empresa de Florida que gestiona la marca iZotope. También menciona el contenido de audio que los usuarios suben o transmiten a través de sus "Services", que según la política puede usarse para investigación y desarrollo. No aclara si incluye el audio tratado dentro de los plug-ins, así que pregunta a iZotope antes de trabajar con material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Editores de pódcast y entrevistas** que quieren quitar ruido y reverberación en su equipo.',
          '**Equipos de posproducción** que necesitan Scene Rebalance o Ambience Match y justifican Advanced.',
          '**Músicos que reparan tomas** y quizá tengan bastante con Elements o Standard.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de la reparación.** PromptQuorum no procesó ningún archivo con RX.',
          '**Velocidad en un equipo concreto.** Las páginas leídas no dan pruebas de rendimiento ni mínimo de RAM.',
          '**Uso de la red al procesar.** Las páginas leídas no describen ninguno y PromptQuorum no midió tráfico.',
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
            Herramienta: '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App gratuita solo para separar pistas',
          },
          {
            Herramienta: '[AudioSmith](/es/power-local-llm/audiosmith-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Estudio de voz de código abierto con aislamiento de voz',
          },
          {
            Herramienta: '[iZotope Ozone](/es/power-local-llm/izotope-ozone-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago, propietario',
            'Diferencia principal': 'Suite de masterización para la mezcla final',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada herramienta; ninguna se ha probado frente a iZotope RX 12.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué pasa tras la prueba?',
            a: 'Según el manual, después de 10 días sigue en modo demo con limitaciones.',
          },
          {
            q: '¿Hay aplicación independiente?',
            a: 'Sí. Además de los plug-ins incluye RX Audio Editor.',
          },
          {
            q: '¿Basta Standard para diálogo?',
            a: 'Trae herramientas clave como De-bleed y Breath Control; revisa la tabla de ediciones de iZotope para tus módulos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'RX 12 es un conjunto de reparación profundo que deja el trabajo en tu editor o DAW y documenta aprendizaje automático en módulos clave. Elige la edición por los módulos que necesitas: las herramientas de cine y TV cuestan mucho más. PromptQuorum no ha probado la calidad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — página de producto, leída el 25 de diciembre de 2026.',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — notas de versión: números y fechas.',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — notas de versión: números y fechas.',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — manual de usuario.',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — manual de usuario.',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[Textos legales de iZotope](https://izotope.com/policies/privacy-policy) — política de privacidad, página de analíticas y contrato de licencia. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — noticia sobre la compra por Boris FX, julio de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — App gratuita solo para separar pistas',
          '[AudioSmith](/es/power-local-llm/audiosmith-review) — Estudio de voz de código abierto con aislamiento de voz',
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
    title: 'Avis sur iZotope RX 12 : réparation audio par apprentissage',
    seoTitle: 'iZotope RX 12 : ce qui est réservé à l’édition Advanced',
    intro: 'iZotope RX 12 est un logiciel payant de réparation audio pour Mac et Windows, avec son éditeur et des plug-ins pour DAW. Des réseaux neuronaux séparent dialogue, bruit et réverbération et découpent la musique en pistes. La version actuelle est la 12.1.0.',
    metaDescription: 'RX 12 Standard coûte $399, mais Scene Rebalance et plusieurs outils de dialogue sont dans Advanced à $1,399. Apprentissage, prérequis et données.',
    twitterDescription: 'RX 12 : le rôle des modules neuronaux, les outils réservés à Advanced, l’activation hors ligne et les prérequis.',
    audience: 'Monteurs, podcasteurs et équipes de postproduction qui veulent réparer en local et doivent choisir une édition.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX avis',
    targetKeywords: [
      'izotope rx avis',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx IA locale',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12 est une suite de réparation installée sur votre ordinateur qui utilise l’apprentissage automatique contre le bruit, la réverbération, la repisse et les respirations.** **Les outils cinéma et télé comme Scene Rebalance sont réservés à Advanced.**',
    quickAnswerTop: {
      fr: {
        question: 'RX 12 fonctionne-t-il sans internet ?',
        answer: 'Le manuel cite l’autorisation hors ligne parmi trois méthodes, avec l’activation en ligne et iLok. Le mode de qualité « offline » de Dialogue Isolate concerne le temps de calcul, pas le réseau.',
        bullets: [
          'Elements $99, Standard $399, Advanced $1,399.',
          'Essai de 10 jours, puis un mode démo limité.',
          'Dialogue Isolate propose un mode temps réel et un mode hors temps réel de meilleure qualité.',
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
        label: 'Qu’est-ce que iZotope RX 12 ?',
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
            text: 'iZotope RX 12 est un logiciel qui nettoie les enregistrements : bruit, écho, clics, saturation et sons indésirables.',
          },
          {
            type: 'plain-terms',
            text: 'Vous ouvrez un enregistrement, laissez le logiciel repérer le défaut et le retirez dans l’éditeur ou avec un plug-in.',
          },
        ],
        items: [
          'Version 12.1.0 ; iZotope la date du 15 octobre 2026 (notes Advanced) et du 21 novembre 2026 (notes Standard).',
          'Apprentissage automatique : Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant et autres.',
          'Édition : plusieurs modules de postproduction sont réservés à Advanced.',
          'Prix : de $99 à $1,399, ou par abonnement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur les pages produit, les notes de version, le manuel et les pages juridiques d’iZotope, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé iZotope RX 12 : la qualité sonore et les performances ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que iZotope RX 12 ?',
        content: [
          '**RX associe un éditeur spectral à des plug-ins de réparation.** RX 12, lancé en avril 2026, a reconstruit De-bleed et Breath Control, ajouté des plug-ins temps réel et Scene Rebalance. La 12.1.0 corrige surtout des permissions d’installation et l’activation par abonnement.',
          'iZotope appartient à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) depuis juillet 2026 ; auparavant, il faisait partie de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate propose un mode temps réel et un mode hors temps réel de meilleure qualité.',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            'Élément': 'Prix',
            'Détails': '$99 Elements, $399 Standard, $1,399 Advanced ; RX 12 Standard est aussi dans iZotope Pro à $25 par mois',
          },
          {
            'Élément': 'Essai',
            'Détails': 'Essai gratuit de 10 jours',
          },
          {
            'Élément': 'Plateformes',
            'Détails': 'Mac et Windows (éditeur et plug-ins)',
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
          '**Système :** macOS Sonoma 14.7, Sequoia 15.8 ou Tahoe 26.x (Intel ou Apple silicon) ; Windows 10 22H2 ou 11 24H2.',
          '**Formats :** AU, AAX, AudioSuite, VST3 et ARA, 64 bits uniquement ; certains modules n’existent que dans quelques formats.',
          '**Réservés à Advanced :** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, correspondance d’EQ et De-rustle.',
          '**Vitesse :** la meilleure qualité de Dialogue Isolate se calcule hors temps réel avec plus de latence, plutôt pour le rendu que pour l’écoute en direct.',
          '**Pistes :** le test de Sound On Sound (juillet 2026) relève que Music Rebalance fournit quatre pistes quand certains concurrents en offrent plus.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que documente l’éditeur',
        items: [
          '**Dialogue Isolate.** Un algorithme entraîné sur parole, bruit et réverbération sépare les trois pour régler chaque niveau.',
          '**Repair Assistant.** Écoute une sélection ou la lecture et propose des réglages.',
          '**Music Rebalance.** Des réseaux neuronaux isolent voix, basse, percussions et reste, en temps réel ou non.',
          '**De-bleed et Breath Control.** Reconstruits avec de nouveaux réseaux ; De-bleed n’exige plus de piste de référence.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Traitement local et données',
        content: [
          '**iZotope RX 12 est un logiciel installé qui fonctionne dans les programmes audio de votre propre ordinateur ; aucune des pages consultées ne décrit un envoi de votre audio pour traitement.** La [page de consentement aux statistiques](https://izotope.com/pages/analytics-opt-in) d’iZotope indique : « We do not collect, listen to, or upload your audio files or samples. » Elle cite en revanche des données système, des journaux de plantage et l’usage des fonctions, et précise que « Usage Data » peut être désactivé dans les préférences de Product Portal. La page nomme encore Native Instruments USA comme société.',
          'La [politique de confidentialité](https://izotope.com/policies/privacy-policy), en vigueur au 1er décembre 2026, désigne comme responsable Artel Software, Inc., société de Floride qui exploite la marque iZotope. Elle mentionne aussi les contenus audio que les utilisateurs envoient ou transmettent via ses « Services », qui peuvent selon elle servir à la recherche et au développement. Elle ne précise pas si cela couvre l’audio traité dans les plug-ins : interrogez iZotope avant de travailler sur des documents confidentiels.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Monteurs de podcasts et d’interviews** qui veulent retirer bruit et réverbération sur leur machine.',
          '**Équipes de postproduction** qui ont besoin de Scene Rebalance ou Ambience Match et peuvent justifier Advanced.',
          '**Musiciens qui réparent des prises** et peuvent se contenter d’Elements ou Standard.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**La qualité de la réparation.** PromptQuorum n’a traité aucun fichier avec RX.',
          '**La vitesse sur une machine donnée.** Ni mesures ni RAM minimale sur les pages lues.',
          '**L’usage du réseau pendant le traitement.** Les pages lues n’en décrivent aucun et PromptQuorum n’a pas mesuré le trafic.',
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
            Outil: '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Application gratuite de séparation de pistes',
          },
          {
            Outil: '[AudioSmith](/fr/power-local-llm/audiosmith-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Studio vocal open source avec isolation de la voix',
          },
          {
            Outil: '[iZotope Ozone](/fr/power-local-llm/izotope-ozone-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant, propriétaire',
            'Différence principale': 'Suite de mastering pour le mix final',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes sur la page de chaque outil ; aucun n’a été testé face à iZotope RX 12.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Que se passe-t-il après l’essai ?',
            a: 'Selon le manuel, le logiciel continue en mode démo limité après les 10 jours.',
          },
          {
            q: 'Existe-t-il une application autonome ?',
            a: 'Oui. RX comprend le RX Audio Editor en plus des plug-ins.',
          },
          {
            q: 'Standard suffit-il pour le dialogue ?',
            a: 'Elle inclut des outils clés comme De-bleed et Breath Control ; vérifiez vos modules dans le tableau des éditions d’iZotope.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RX 12 est une boîte à outils de réparation approfondie qui garde le travail dans votre éditeur ou DAW et documente l’apprentissage automatique pour ses modules clés. Choisissez l’édition selon les modules nécessaires : les outils cinéma et télé coûtent bien plus. PromptQuorum n’a pas testé la qualité.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — page produit, consultée le 25 décembre 2026.',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — notes de version : numéros et dates.',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — notes de version : numéros et dates.',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — manuel utilisateur.',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — manuel utilisateur.',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[Pages juridiques d’iZotope](https://izotope.com/policies/privacy-policy) — politique de confidentialité, page de statistiques et contrat de licence. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — article sur le rachat par Boris FX, juillet 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — Application gratuite de séparation de pistes',
          '[AudioSmith](/fr/power-local-llm/audiosmith-review) — Studio vocal open source avec isolation de la voix',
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
    title: 'iZotope RX 12レビュー：機械学習による音声修復',
    seoTitle: 'iZotope RX 12：Advanced限定の機能に注意',
    intro: 'iZotope RX 12はMacとWindows向けの有料音声修復ソフトで、専用エディターとDAW用プラグインがあります。ニューラルネットで台詞・ノイズ・残響を分離し、音楽をステムに分けます。現行版は12.1.0です。',
    metaDescription: 'RX 12 Standardは$399ですが、Scene Rebalanceなど一部の台詞向け機能は$1,399のAdvancedにしかありません。機械学習、要件、データを解説。',
    twitterDescription: 'RX 12：ニューラル系モジュールの内容、Advanced限定の機能、オフライン認証と要件。',
    audience: '自分のパソコンで音声修復をしたく、エディション選びが必要な編集者、ポッドキャスター、ポストプロダクション担当者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX レビュー',
    targetKeywords: [
      'izotope rx レビュー',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx ローカルAI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12はパソコンにインストールする修復スイートで、機械学習を使ってノイズ、残響、かぶり、ブレスを除き、ミックスのバランスを調整します。** **Scene Rebalanceなど映像向けの機能はAdvancedのみです。**',
    quickAnswerTop: {
      ja: {
        question: 'RX 12はインターネットのないPCで使えますか？',
        answer: 'ガイドはオンライン、iLokと並ぶ3つの認証方法の1つとしてオフライン認証を挙げています。Dialogue Isolateの「オフライン」品質モードは処理時間の話で、通信の有無ではありません。',
        bullets: [
          'Elements $99、Standard $399、Advanced $1,399。',
          '10日間の体験版の後は機能制限付きのデモになります。',
          'Dialogue Isolateはリアルタイムと高品質オフラインの2モードです。',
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
        label: 'iZotope RX 12とは',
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
            text: 'iZotope RX 12は、ノイズ、反響、クリック、音割れ、不要な音を取り除く録音クリーニングソフトです。',
          },
          {
            type: 'plain-terms',
            text: '録音を開いて問題を検出させ、エディターかプラグインで取り除きます。',
          },
        ],
        items: [
          'バージョン12.1.0。iZotopeの日付は2026年10月15日（Advancedのノート）と11月21日（Standardのノート）です。',
          '機械学習：Dialogue Isolate、Music Rebalance、Breath Control、De-bleed、Repair Assistantなど。',
          'エディション：ポストプロ向けの一部モジュールはAdvanced限定。',
          '価格：$99から$1,399、またはサブスク。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは2026年12月25日に確認したiZotopeの製品ページ、リリースノート、ユーザーガイド、法的ページに基づきます。PromptQuorumはiZotope RX 12をインストールもテストもしていないため、音質と性能は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope RX 12とは',
        content: [
          '**RXはスペクトル編集エディターと修復プラグインを組み合わせた製品です。** 2026年4月に登場したRX 12はDe-bleedとBreath Controlを作り直し、リアルタイムプラグインとScene Rebalanceを追加しました。12.1.0は主にインストール時の権限とサブスク認証の修正です。',
          'iZotopeは2026年7月から[Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)の傘下です。それ以前はNative Instrumentsの一部でした。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Elements $99、Standard $399、Advanced $1,399。** Dialogue Isolateはリアルタイムと高品質オフラインの2モードです。',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            '項目': '価格',
            '内容': 'Elements $99、Standard $399、Advanced $1,399。RX 12 StandardはiZotope Pro（月$25）にも含まれます',
          },
          {
            '項目': '体験版',
            '内容': '10日間の無料体験版',
          },
          {
            '項目': '対応環境',
            '内容': 'Mac・Windows（エディターとプラグイン）',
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
          '**OS：**macOS Sonoma 14.7、Sequoia 15.8、Tahoe 26.x（IntelまたはApple silicon）。Windows 10 22H2または11 24H2。',
          '**形式：**AU、AAX、AudioSuite、VST3、ARA（64ビットのみ）。一部モジュールは限られた形式のみです。',
          '**Advanced限定：**Scene Rebalance、Trim Silence、Ambience Match、Dialogue Contour、EQマッチング、De-rustle。',
          '**速度：**Dialogue Isolateの最高品質はオフライン処理で遅延が大きく、書き出し向きです。',
          '**ステム：**Sound On Soundの2026年7月のレビューは、Music Rebalanceは4ステムで、より多く分離できる競合もあると指摘しています。',
        ],
      },
      features: {
        id: 'key-features',
        title: 'メーカーの公式情報にある機能',
        items: [
          '**Dialogue Isolate。**音声、ノイズ、残響データで学習したアルゴリズムが3つに分離し、それぞれの音量を調整できます。',
          '**Repair Assistant。**選択範囲や再生音を聴いて修復設定を提案します。',
          '**Music Rebalance。**ニューラルネットがボーカル、ベース、打楽器、その他をオフラインまたはリアルタイムで分けます。',
          '**De-bleedとBreath Control。**新しいニューラルネットで再構築。De-bleedは参照トラックが不要になりました。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ローカル処理とデータの扱い',
        content: [
          '**iZotope RX 12は自分のコンピューターのオーディオソフト内で動くインストール型のソフトウェアで、確認したどのページにも処理のために音声をアップロードするという説明はありません。** iZotopeの[分析データの同意ページ](https://izotope.com/pages/analytics-opt-in)には「We do not collect, listen to, or upload your audio files or samples.」と書かれています。一方でシステム情報、クラッシュログ、機能の利用状況は収集対象として挙げられ、Product Portalの環境設定で「Usage Data」をオフにできるとしています。同ページの会社名は今もNative Instruments USAです。',
          '2026年12月1日発効の[プライバシーポリシー](https://izotope.com/policies/privacy-policy)は、iZotopeブランドを運営するフロリダ州の企業Artel Software, Inc.を管理者としています。また、利用者が「Services」を通じてアップロードまたは送信する音声コンテンツも挙げ、研究開発に使う場合があるとしています。プラグイン内で処理する音声が含まれるかは明記されていないため、機密素材を扱う前にiZotopeへ確認してください。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**手元でノイズと残響を除きたい**ポッドキャストやインタビューの編集者。',
          '**Scene RebalanceやAmbience Matchが必要で**、Advancedの費用を正当化できるポストプロ。',
          '**テイクを直したい音楽家**は、ElementsやStandardで足りる場合もあります。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**修復の品質。**PromptQuorumはRXでファイルを処理していません。',
          '**特定のPCでの速度。**確認したページにベンチマークやRAM最低要件はありません。',
          '**処理中の通信。**確認したページに説明はなく、通信量も測定していません。',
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
            'ツール': '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)',
            '対応OS': 'Windows, Mac, Linux',
            '価格・ライセンス': '無料・MIT',
            '主な違い': 'ステム分離に特化した無料アプリ',
          },
          {
            'ツール': '[AudioSmith](/ja/power-local-llm/audiosmith-review)',
            '対応OS': 'Mac',
            '価格・ライセンス': '無料・AGPL-3.0',
            '主な違い': '音声分離も備えたオープンソース音声スタジオ',
          },
          {
            'ツール': '[iZotope Ozone](/ja/power-local-llm/izotope-ozone-review)',
            '対応OS': 'Mac, Windows',
            '価格・ライセンス': '有料・非公開ソース',
            '主な違い': '仕上げのステレオミックス向けマスタリング',
          },
        ],
        note: '価格、ライセンス、対応OSは各ツールのページで確認してください。いずれもiZotope RX 12との比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '体験期間が終わるとどうなりますか？',
            a: 'ガイドによると、10日後は制限付きのデモモードで動きます。',
          },
          {
            q: '単体アプリはありますか？',
            a: 'はい。プラグインに加えてRX Audio Editorが付属します。',
          },
          {
            q: '台詞編集はStandardで足りますか？',
            a: 'De-bleedやBreath Controlなど主要機能はあります。必要なモジュールはiZotopeのエディション表で確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'RX 12は作業を自分のエディターやDAWに残したまま使える奥の深い修復ツールで、主要モジュールの機械学習が文書化されています。エディションは必要なモジュールで選んでください。映像向けの機能は価格が大きく上がります。修復の品質はPromptQuorumでは検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — 製品ページ（2026年12月25日確認）。',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — リリースノート（バージョンと日付）。',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — リリースノート（バージョンと日付）。',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — ユーザーガイド。',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — ユーザーガイド。',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[iZotopeの法的ページ](https://izotope.com/policies/privacy-policy) — プライバシーポリシー、分析データのページ、使用許諾契約。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FXによる買収の報道（2026年7月）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review) — ステム分離に特化した無料アプリ',
          '[AudioSmith](/ja/power-local-llm/audiosmith-review) — 音声分離も備えたオープンソース音声スタジオ',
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
    title: 'Análise do iZotope RX 12: reparo de áudio com ML',
    seoTitle: 'iZotope RX 12: o que fica apenas na edição Advanced',
    intro: 'O iZotope RX 12 é um software pago de reparo de áudio para Mac e Windows, com editor próprio e plug-ins para DAW. Redes neurais separam diálogo, ruído e reverberação e dividem músicas em stems. A versão atual é a 12.1.0.',
    metaDescription: 'O RX 12 Standard custa $399, mas Scene Rebalance e outras ferramentas de diálogo ficam no Advanced de $1,399. Aprendizado, requisitos e dados.',
    twitterDescription: 'RX 12: o que fazem os módulos neurais, o que é exclusivo da Advanced, ativação offline e requisitos.',
    audience: 'Editores, podcasters e pós-produção que querem reparar áudio no próprio computador e precisam escolher a edição.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX análise',
    targetKeywords: [
      'izotope rx análise',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**O RX 12 é uma suíte de reparo instalada no computador que usa aprendizado de máquina para remover ruído, reverberação, vazamento e respirações e rebalancear mixes.** **Ferramentas de cinema e TV como o Scene Rebalance são só da Advanced.**',
    quickAnswerTop: {
      pt: {
        question: 'O RX 12 funciona num computador sem internet?',
        answer: 'O manual cita a autorização offline como um dos três métodos, ao lado da online e do iLok. O modo de qualidade offline do Dialogue Isolate refere-se ao tempo de processamento, não à rede.',
        bullets: [
          'Elements $99, Standard $399, Advanced $1,399.',
          'Teste de 10 dias e depois um modo demo limitado.',
          'O Dialogue Isolate tem modo em tempo real e modo offline de maior qualidade.',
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
        label: 'O que é o iZotope RX 12?',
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
            text: 'O iZotope RX 12 é um software que limpa gravações: ruído, eco, estalos, clipping e sons indesejados.',
          },
          {
            type: 'plain-terms',
            text: 'Você abre uma gravação, deixa o programa achar o problema e o remove no editor ou com um plug-in.',
          },
        ],
        items: [
          'Versão 12.1.0; a iZotope a data em 15 de outubro de 2026 (notas da Advanced) e 21 de novembro de 2026 (notas da Standard).',
          'Aprendizado de máquina: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant e outros.',
          'Edição: vários módulos de pós-produção são exclusivos da Advanced.',
          'Preço: de $99 a $1,399 ou por assinatura.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas páginas de produto, notas de versão, manual e textos legais da iZotope, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o iZotope RX 12, portanto não avalia qualidade de som nem desempenho.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o iZotope RX 12?',
        content: [
          '**O RX junta um editor espectral a plug-ins de reparo.** O RX 12, lançado em abril de 2026, refez o De-bleed e o Breath Control, trouxe plug-ins em tempo real e o Scene Rebalance. A 12.1.0 corrige principalmente permissões de instalação e a ativação por assinatura.',
          'A iZotope pertence à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julho de 2026; antes fazia parte da Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Elements $99, Standard $399, Advanced $1,399.** O Dialogue Isolate tem modo em tempo real e modo offline de maior qualidade.',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            Item: 'Preço',
            Detalhes: '$99 Elements, $399 Standard, $1,399 Advanced; o RX 12 Standard também está no iZotope Pro por $25 ao mês',
          },
          {
            Item: 'Teste',
            Detalhes: 'Teste grátis de 10 dias',
          },
          {
            Item: 'Plataformas',
            Detalhes: 'Mac e Windows (editor e plug-ins)',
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
          '**Sistema:** macOS Sonoma 14.7, Sequoia 15.8 ou Tahoe 26.x (Intel ou Apple silicon); Windows 10 22H2 ou 11 24H2.',
          '**Formatos:** AU, AAX, AudioSuite, VST3 e ARA, só 64 bits; alguns módulos existem apenas em certos formatos.',
          '**Só na Advanced:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, casamento de EQ e De-rustle.',
          '**Velocidade:** a melhor qualidade do Dialogue Isolate roda offline com mais latência, mais para renderizar que para ouvir ao vivo.',
          '**Stems:** a análise da Sound On Sound de julho de 2026 nota que o Music Rebalance entrega quatro stems, menos que alguns concorrentes.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que o fabricante documenta',
        items: [
          '**Dialogue Isolate.** Um algoritmo treinado com fala, ruído e reverberação separa os três para ajustar cada nível.',
          '**Repair Assistant.** Ouve uma seleção ou a reprodução e propõe ajustes.',
          '**Music Rebalance.** Redes neurais separam voz, baixo, percussão e o resto, offline ou em tempo real.',
          '**De-bleed e Breath Control.** Refeitos com novas redes; o De-bleed não precisa mais de faixa de referência.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Processamento local e dados',
        content: [
          '**O iZotope RX 12 é um software instalado que roda dentro dos programas de áudio do seu próprio computador; nenhuma das páginas lidas descreve o envio do seu áudio para processamento.** A [página de consentimento de análises](https://izotope.com/pages/analytics-opt-in) da iZotope diz: "We do not collect, listen to, or upload your audio files or samples." Ela lista, porém, dados do sistema, registros de falhas e uso de recursos, e informa que "Usage Data" pode ser desligado nas preferências do Product Portal. A página ainda cita a Native Instruments USA como empresa.',
          'A [política de privacidade](https://izotope.com/policies/privacy-policy), em vigor desde 1º de dezembro de 2026, aponta como controladora a Artel Software, Inc., empresa da Flórida que opera a marca iZotope. Ela também cita conteúdo de áudio que os usuários enviam ou transmitem pelos seus "Services", que, segundo a política, pode ser usado em pesquisa e desenvolvimento. Não esclarece se isso abrange o áudio tratado dentro dos plug-ins; consulte a iZotope antes de trabalhar com material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Editores de podcast e entrevistas** que querem tirar ruído e reverberação no próprio computador.',
          '**Equipes de pós-produção** que precisam de Scene Rebalance ou Ambience Match e justificam a Advanced.',
          '**Músicos que consertam tomadas** e talvez se virem com Elements ou Standard.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**A qualidade do reparo.** A PromptQuorum não processou arquivos no RX.',
          '**Velocidade num computador específico.** As páginas lidas não trazem benchmarks nem mínimo de RAM.',
          '**Uso de rede no processamento.** As páginas lidas não descrevem nenhum, e a PromptQuorum não mediu o tráfego.',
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
            Ferramenta: '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App grátis só para separar stems',
          },
          {
            Ferramenta: '[AudioSmith](/pt/power-local-llm/audiosmith-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Estúdio de voz open source com isolamento de voz',
          },
          {
            Ferramenta: '[iZotope Ozone](/pt/power-local-llm/izotope-ozone-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago, proprietário',
            'Diferença principal': 'Suíte de masterização para a mix final',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada ferramenta; nenhuma foi testada em comparação com o iZotope RX 12.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que acontece depois do teste?',
            a: 'Segundo o manual, após 10 dias o programa segue em modo demo com limitações.',
          },
          {
            q: 'Existe aplicativo independente?',
            a: 'Sim. Além dos plug-ins há o RX Audio Editor.',
          },
          {
            q: 'A Standard basta para diálogo?',
            a: 'Ela traz ferramentas centrais como De-bleed e Breath Control; confira seus módulos na tabela de edições da iZotope.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O RX 12 é um kit de reparo profundo que mantém o trabalho no seu editor ou DAW e documenta aprendizado de máquina nos módulos principais. Escolha a edição pelos módulos necessários: as ferramentas de cinema e TV custam bem mais. A PromptQuorum não testou a qualidade.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — página do produto, lida em 25 de dezembro de 2026.',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — notas de versão: números e datas.',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — notas de versão: números e datas.',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — manual do usuário.',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — manual do usuário.',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[Textos legais da iZotope](https://izotope.com/policies/privacy-policy) — política de privacidade, página de análises e contrato de licença. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — notícia sobre a aquisição pela Boris FX, julho de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — App grátis só para separar stems',
          '[AudioSmith](/pt/power-local-llm/audiosmith-review) — Estúdio de voz open source com isolamento de voz',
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
    title: 'مراجعة iZotope RX 12: إصلاح الصوت بتعلم الآلة',
    seoTitle: 'iZotope RX 12: أدوات لا تتوفر إلا في نسخة Advanced',
    intro: 'iZotope RX 12 برنامج مدفوع لإصلاح الصوت على Mac وWindows، له محرر خاص وإضافات لبرامج DAW. تفصل الشبكات العصبية فيه الحوار عن الضجيج والصدى وتقسم الموسيقى إلى مسارات. الإصدار الحالي 12.1.0.',
    metaDescription: 'سعر RX 12 Standard هو $399، لكن Scene Rebalance وأدوات حوار أخرى في Advanced بسعر $1,399. تعلم الآلة والمتطلبات والبيانات.',
    twitterDescription: 'RX 12: ماذا تفعل الوحدات العصبية، وما الحصري لـ Advanced، والتفعيل دون اتصال والمتطلبات.',
    audience: 'المحررون وصناع البودكاست وفرق ما بعد الإنتاج الذين يريدون إصلاح الصوت على أجهزتهم ويحتاجون لاختيار النسخة.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX مراجعة',
    targetKeywords: [
      'izotope rx مراجعة',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12 حزمة إصلاح تُثبَّت على حاسوبك وتستخدم تعلم الآلة لإزالة الضجيج والصدى والتسرب وأصوات التنفس وإعادة موازنة المزيج.** **وأدوات السينما والتلفزيون مثل Scene Rebalance متاحة في Advanced فقط.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل RX 12 على حاسوب بلا إنترنت؟',
        answer: 'يذكر الدليل التفعيل دون اتصال ضمن ثلاث طرق إلى جانب التفعيل عبر الإنترنت وiLok. أما وضع الجودة "offline" في Dialogue Isolate فيتعلق بزمن المعالجة لا بالشبكة.',
        bullets: [
          'Elements بسعر $99 وStandard بسعر $399 وAdvanced بسعر $1,399.',
          'تجربة 10 أيام ثم وضع عرض محدود.',
          'لـ Dialogue Isolate وضع لحظي ووضع غير لحظي أعلى جودة.',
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
        label: 'ما هو iZotope RX 12؟',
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
            text: 'iZotope RX 12 برنامج ينظف التسجيلات من الضجيج والصدى والطقطقات والتشويه والأصوات غير المرغوبة.',
          },
          {
            type: 'plain-terms',
            text: 'تفتح التسجيل وتدع البرنامج يكتشف المشكلة ثم تزيلها في المحرر أو بإضافة.',
          },
        ],
        items: [
          'الإصدار 12.1.0؛ تؤرخه iZotope بـ 15 أكتوبر 2026 (ملاحظات Advanced) و21 نوفمبر 2026 (ملاحظات Standard).',
          'تعلم الآلة: Dialogue Isolate وMusic Rebalance وBreath Control وDe-bleed وRepair Assistant وغيرها.',
          'النسخة: عدة وحدات لما بعد الإنتاج حصرية لـ Advanced.',
          'السعر: من $99 إلى $1,399 أو بالاشتراك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحات المنتج وملاحظات الإصدار ودليل المستخدم والصفحات القانونية لدى iZotope، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum برنامج iZotope RX 12 ولم تختبره، لذلك لا تقيّم جودة الصوت ولا الأداء.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو iZotope RX 12؟',
        content: [
          '**يجمع RX بين محرر طيفي وإضافات إصلاح.** أعاد RX 12 الصادر في أبريل 2026 بناء De-bleed وBreath Control وأضاف إضافات لحظية وScene Rebalance. ويصلح 12.1.0 أساسًا صلاحيات التثبيت وتفعيل الاشتراك.',
          'تتبع iZotope شركة [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) منذ يوليو 2026، وكانت قبل ذلك جزءًا من Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**Elements بسعر $99 وStandard بسعر $399 وAdvanced بسعر $1,399.** لـ Dialogue Isolate وضع لحظي ووضع غير لحظي أعلى جودة.',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': '$99 لـ Elements و$399 لـ Standard و$1,399 لـ Advanced؛ ويشمل iZotope Pro بـ $25 شهريًا نسخة RX 12 Standard',
          },
          {
            'البند': 'النسخة التجريبية',
            'التفاصيل': 'تجربة مجانية لمدة 10 أيام',
          },
          {
            'البند': 'المنصات',
            'التفاصيل': 'Mac وWindows (محرر وإضافات)',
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
          '**نظام التشغيل:** macOS Sonoma 14.7 أو Sequoia 15.8 أو Tahoe 26.x (Intel أو معالج Apple)؛ وWindows 10 22H2 أو 11 24H2.',
          '**الصيغ:** AU وAAX وAudioSuite وVST3 وARA بمعمارية 64 بت فقط؛ وبعض الوحدات في صيغ محددة فقط.',
          '**حصرية لـ Advanced:** Scene Rebalance وTrim Silence وAmbience Match وDialogue Contour ومطابقة المعادل وDe-rustle.',
          '**السرعة:** أعلى جودة في Dialogue Isolate تعمل غير لحظيًا بتأخير أكبر، فهي للتصدير أكثر من المراقبة المباشرة.',
          '**المسارات:** تشير مراجعة Sound On Sound في يوليو 2026 إلى أن Music Rebalance يخرج أربعة مسارات بينما يقدم بعض المنافسين أكثر.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما توثقه الشركة',
        items: [
          '**Dialogue Isolate.** خوارزمية مدربة على الكلام والضجيج والصدى تفصل الثلاثة لضبط مستوى كل منها.',
          '**Repair Assistant.** يستمع إلى تحديد أو إلى التشغيل ويقترح إعدادات إصلاح.',
          '**Music Rebalance.** تفصل الشبكات العصبية الغناء والجهير والإيقاع والباقي، لحظيًا أو غير لحظي.',
          '**De-bleed وBreath Control.** أُعيد بناؤهما بشبكات جديدة، ولم يعد De-bleed يحتاج مسارًا مرجعيًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'المعالجة المحلية والبيانات',
        content: [
          '**iZotope RX 12 برنامج يُثبَّت ويعمل داخل برامج الصوت على حاسوبك؛ ولا تصف أي من الصفحات المقروءة رفع صوتك لمعالجته.** تقول [صفحة الموافقة على التحليلات](https://izotope.com/pages/analytics-opt-in) لدى iZotope: "We do not collect, listen to, or upload your audio files or samples." لكنها تذكر بيانات النظام وسجلات الأعطال واستخدام المزايا، وتفيد بإمكانية إيقاف "Usage Data" من تفضيلات Product Portal. ولا تزال الصفحة تذكر Native Instruments USA بوصفها الشركة.',
          'تذكر [سياسة الخصوصية](https://izotope.com/policies/privacy-policy) السارية منذ 1 ديسمبر 2026 أن الجهة المتحكمة هي Artel Software, Inc.، وهي شركة في ولاية فلوريدا تدير علامة iZotope. وتورد أيضًا المحتوى الصوتي الذي يرفعه المستخدمون أو يرسلونه عبر "Services"، وتقول إنه قد يُستخدم في البحث والتطوير. ولا توضح ما إذا كان ذلك يشمل الصوت المعالَج داخل الإضافات، لذا اسأل iZotope قبل العمل على مواد سرية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**محررو البودكاست والمقابلات** الراغبون بإزالة الضجيج والصدى على أجهزتهم.',
          '**فرق ما بعد الإنتاج** التي تحتاج Scene Rebalance أو Ambience Match وتبرر تكلفة Advanced.',
          '**موسيقيون يصلحون تسجيلاتهم** وقد تكفيهم Elements أو Standard.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإصلاح.** لم تعالج PromptQuorum أي ملف بـ RX.',
          '**السرعة على جهاز معين.** لا اختبارات أداء ولا حد أدنى للذاكرة في الصفحات المقروءة.',
          '**استخدام الشبكة أثناء المعالجة.** لا تصفه الصفحات المقروءة ولم تقس PromptQuorum حركة البيانات.',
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
            'الأداة': '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق مجاني لفصل المسارات فقط',
          },
          {
            'الأداة': '[AudioSmith](/ar/power-local-llm/audiosmith-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'استوديو صوت مفتوح المصدر مع عزل الصوت',
          },
          {
            'الأداة': '[iZotope Ozone](/ar/power-local-llm/izotope-ozone-review)',
            'المنصات': 'Mac, Windows',
            'السعر / الترخيص': 'مدفوع ومغلق المصدر',
            'الفرق الرئيسي': 'حزمة ماسترينغ للمزيج النهائي',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات في صفحة كل أداة؛ لم تُختبر أي منها مقارنةً بـ iZotope RX 12.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ماذا يحدث بعد التجربة؟',
            a: 'وفق الدليل يستمر البرنامج بعد 10 أيام في وضع عرض بقيود.',
          },
          {
            q: 'هل يوجد تطبيق مستقل؟',
            a: 'نعم. يتضمن RX محرر RX Audio Editor إلى جانب الإضافات.',
          },
          {
            q: 'هل تكفي Standard للحوار؟',
            a: 'تتضمن أدوات أساسية مثل De-bleed وBreath Control؛ راجع جدول النسخ لدى iZotope للوحدات التي تحتاجها.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'RX 12 مجموعة إصلاح عميقة تُبقي العمل في محررك أو برنامج DAW وتوثق تعلم الآلة في وحداتها الأساسية. اختر النسخة حسب الوحدات المطلوبة، فأدوات السينما والتلفزيون أغلى بكثير. لم تختبر PromptQuorum جودة الإصلاح.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — ملاحظات الإصدار: الأرقام والتواريخ.',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — ملاحظات الإصدار: الأرقام والتواريخ.',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — دليل المستخدم.',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — دليل المستخدم.',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[الصفحات القانونية لدى iZotope](https://izotope.com/policies/privacy-policy) — سياسة الخصوصية وصفحة التحليلات واتفاقية الترخيص. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — تقرير عن استحواذ Boris FX، يوليو 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — تطبيق مجاني لفصل المسارات فقط',
          '[AudioSmith](/ar/power-local-llm/audiosmith-review) — استوديو صوت مفتوح المصدر مع عزل الصوت',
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
    title: 'iZotope RX 12 评测：基于机器学习的音频修复',
    seoTitle: 'iZotope RX 12 评测：哪些功能仅限 Advanced',
    intro: 'iZotope RX 12 是面向 Mac 和 Windows 的付费音频修复软件，带独立编辑器和 DAW 插件。它用神经网络分离对白、噪声和混响，并把音乐拆成分轨。当前版本为 12.1.0。',
    metaDescription: 'RX 12 Standard 售价 $399，但 Scene Rebalance 等对白工具只在 $1,399 的 Advanced 版中。本文说明机器学习模块、系统要求和数据处理。',
    twitterDescription: 'RX 12：神经网络模块的作用、Advanced 专属工具、离线授权与系统要求。',
    audience: '想在本机修复音频、需要选择版本的剪辑师、播客创作者和后期制作人员。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX 评测',
    targetKeywords: [
      'izotope rx 评测',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx 本地 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12 是安装在电脑上的修复套件，用机器学习去除噪声、混响、串音和呼吸声，并重新平衡混音。** **Scene Rebalance 等影视工具仅限 Advanced 版。**',
    quickAnswerTop: {
      zh: {
        question: 'RX 12 能在没有网络的电脑上使用吗？',
        answer: '手册把离线授权列为三种授权方式之一，另两种是在线和 iLok。Dialogue Isolate 的 "offline" 质量模式指的是处理耗时，与网络无关。',
        bullets: [
          'Elements $99，Standard $399，Advanced $1,399。',
          '10 天试用，之后为受限的演示模式。',
          'Dialogue Isolate 提供实时和更高质量的离线两种模式。',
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
        label: 'iZotope RX 12 是什么？',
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
            text: 'iZotope RX 12 是清理录音中噪声、回声、爆音、削波和杂音的软件。',
          },
          {
            type: 'plain-terms',
            text: '打开录音，让软件找出问题，再在编辑器或插件里去掉它。',
          },
        ],
        items: [
          '版本 12.1.0；iZotope 标注的日期为 2026年10月15日（Advanced 说明）和 2026年11月21日（Standard 说明）。',
          '机器学习：Dialogue Isolate、Music Rebalance、Breath Control、De-bleed、Repair Assistant 等。',
          '版本差异：多个后期模块仅限 Advanced。',
          '价格：$99 至 $1,399，也可订阅。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据 2026年12月25日查阅的 iZotope 产品页、版本说明、用户手册和法律条款页面。PromptQuorum 未安装或测试 iZotope RX 12，因此不评价音质与性能。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope RX 12 是什么？',
        content: [
          '**RX 由频谱编辑器和修复插件组成。** 2026年4月发布的 RX 12 重做了 De-bleed 和 Breath Control，新增实时插件和 Scene Rebalance。12.1.0 主要修复安装权限和订阅激活问题。',
          'iZotope 自 2026年7月起归属 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)，此前是 Native Instruments 的一部分。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Elements $99，Standard $399，Advanced $1,399。** Dialogue Isolate 提供实时和更高质量的离线两种模式。',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            '项目': '价格',
            '说明': 'Elements $99、Standard $399、Advanced $1,399；每月 $25 的 iZotope Pro 含 RX 12 Standard',
          },
          {
            '项目': '试用',
            '说明': '10 天免费试用',
          },
          {
            '项目': '平台',
            '说明': 'Mac 与 Windows（编辑器和插件）',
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
          '**操作系统：**macOS Sonoma 14.7、Sequoia 15.8 或 Tahoe 26.x（Intel 或 Apple 芯片）；Windows 10 22H2 或 11 24H2。',
          '**格式：**AU、AAX、AudioSuite、VST3 和 ARA，仅 64 位；部分模块只支持部分格式。',
          '**仅限 Advanced：**Scene Rebalance、Trim Silence、Ambience Match、Dialogue Contour、均衡匹配和 De-rustle。',
          '**速度：**Dialogue Isolate 最高质量为离线处理、延迟较高，更适合导出而非实时监听。',
          '**分轨：**Sound On Sound 2026年7月的评测指出 Music Rebalance 只有四轨，部分竞品更多。',
        ],
      },
      features: {
        id: 'key-features',
        title: '厂商公开说明的功能',
        items: [
          '**Dialogue Isolate。**用语音、噪声和混响数据训练的算法将三者分离，可分别调节。',
          '**Repair Assistant。**聆听选区或播放内容并建议修复设置。',
          '**Music Rebalance。**神经网络分离人声、贝斯、打击乐和其他部分，支持离线或实时。',
          '**De-bleed 与 Breath Control。**用新网络重做；De-bleed 不再需要参考轨。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '本地处理与数据',
        content: [
          '**iZotope RX 12 是安装在本机、在你自己电脑的音频软件中运行的程序；查阅过的页面都没有提到需要上传音频才能处理。** iZotope 的[分析数据选择页面](https://izotope.com/pages/analytics-opt-in)写明："We do not collect, listen to, or upload your audio files or samples." 但该页面也列出会收集系统信息、崩溃日志和功能使用情况，并说明可在 Product Portal 偏好设置中关闭 "Usage Data"。该页面仍以 Native Instruments USA 作为公司名称。',
          '自 2026年12月1日起生效的[隐私政策](https://izotope.com/policies/privacy-policy)指明数据控制者为运营 iZotope 品牌的佛罗里达州公司 Artel Software, Inc.。政策还提到用户通过其 "Services" 上传或传输的音频内容，并称可用于研发。政策没有说明这是否包括在插件内处理的音频，因此处理保密素材前请先向 iZotope 确认。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想在本机去噪去混响的**播客和访谈剪辑师。',
          '**需要 Scene Rebalance 或 Ambience Match**、能负担 Advanced 的后期团队。',
          '**修复录音的音乐人**，Elements 或 Standard 或许就够。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**修复质量。**PromptQuorum 未用 RX 处理任何文件。',
          '**特定电脑上的速度。**所读页面没有跑分或内存最低要求。',
          '**处理时是否联网。**所读页面未描述，PromptQuorum 也未测量流量。',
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
            '工具': '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '只做音轨分离的免费应用',
          },
          {
            '工具': '[AudioSmith](/zh/power-local-llm/audiosmith-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费 / AGPL-3.0',
            '主要区别': '带人声分离的开源语音工作室',
          },
          {
            '工具': '[iZotope Ozone](/zh/power-local-llm/izotope-ozone-review)',
            '平台': 'Mac, Windows',
            '价格 / 许可': '付费、闭源',
            '主要区别': '面向最终立体声混音的母带套件',
          },
        ],
        note: '价格、许可与平台请以各工具页面为准；本文未将它们与 iZotope RX 12 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '试用到期后怎样？',
            a: '手册称 10 天后进入功能受限的演示模式。',
          },
          {
            q: '有独立应用吗？',
            a: '有。除插件外还包含 RX Audio Editor。',
          },
          {
            q: '处理对白用 Standard 够吗？',
            a: '它包含 De-bleed、Breath Control 等核心工具；请在 iZotope 版本对照表中确认所需模块。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'RX 12 是功能深入的修复工具箱，工作留在你自己的编辑器或 DAW 里，关键模块写明使用机器学习。请按所需模块选版本，影视工具价格高出很多。修复效果 PromptQuorum 未作测试。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — 产品页面，查阅于 2026年12月25日。',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — 版本说明：版本号与日期。',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — 版本说明：版本号与日期。',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — 用户手册。',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — 用户手册。',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[iZotope 法律条款页面](https://izotope.com/policies/privacy-policy) — 隐私政策、分析数据页面与许可协议。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — 关于 Boris FX 收购的报道，2026年7月。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) — 只做音轨分离的免费应用',
          '[AudioSmith](/zh/power-local-llm/audiosmith-review) — 带人声分离的开源语音工作室',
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
    title: 'iZotope RX 12 리뷰: 머신러닝 오디오 복원',
    seoTitle: 'iZotope RX 12: Advanced 전용 기능 확인',
    intro: 'iZotope RX 12는 Mac과 Windows용 유료 오디오 복원 소프트웨어로 자체 편집기와 DAW 플러그인을 제공합니다. 신경망이 대사, 잡음, 잔향을 분리하고 음악을 스템으로 나눕니다. 현재 버전은 12.1.0입니다.',
    metaDescription: 'RX 12 Standard는 $399지만 Scene Rebalance 등 일부 대사 도구는 $1,399 Advanced에만 있습니다. 머신러닝 모듈, 요구 사항, 데이터 처리를 정리.',
    twitterDescription: 'RX 12: 신경망 모듈의 역할, Advanced 전용 도구, 오프라인 인증과 요구 사항.',
    audience: '내 컴퓨터에서 오디오를 복원하며 에디션을 골라야 하는 편집자, 팟캐스터, 후반 작업 담당자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope RX 리뷰',
    targetKeywords: [
      'izotope rx 리뷰',
      'izotope rx 12',
      'izotope rx mac',
      'izotope rx windows',
      'izotope rx 로컬 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**RX 12는 컴퓨터에 설치하는 복원 제품군으로, 머신러닝으로 잡음, 잔향, 누화, 숨소리를 제거하고 믹스를 다시 맞춥니다.** **Scene Rebalance 같은 영상용 도구는 Advanced에만 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: '인터넷 없는 컴퓨터에서도 RX 12를 쓸 수 있나요?',
        answer: '설명서는 온라인, iLok과 함께 세 가지 인증 방법 중 하나로 오프라인 인증을 안내합니다. Dialogue Isolate의 offline 품질 모드는 처리 시간 얘기이지 네트워크와는 무관합니다.',
        bullets: [
          'Elements $99, Standard $399, Advanced $1,399.',
          '10일 체험 후 제한된 데모 모드.',
          'Dialogue Isolate는 실시간 모드와 더 높은 품질의 오프라인 모드가 있습니다.',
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
        label: 'iZotope RX 12란?',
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
            text: 'iZotope RX 12는 잡음, 반향, 클릭, 클리핑, 원치 않는 소리를 제거해 녹음을 정리하는 소프트웨어입니다.',
          },
          {
            type: 'plain-terms',
            text: '녹음을 열어 문제를 찾게 한 뒤 편집기나 플러그인으로 제거합니다.',
          },
        ],
        items: [
          '버전 12.1.0. iZotope 표기 날짜는 2026년 10월 15일(Advanced 노트)과 11월 21일(Standard 노트)입니다.',
          '머신러닝: Dialogue Isolate, Music Rebalance, Breath Control, De-bleed, Repair Assistant 등.',
          '에디션: 후반 작업용 모듈 여러 개는 Advanced 전용.',
          '가격: $99~$1,399 또는 구독.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 확인한 iZotope 제품 페이지, 릴리스 노트, 사용 설명서, 법적 고지를 바탕으로 합니다. PromptQuorum은 iZotope RX 12을(를) 설치하거나 테스트하지 않았으므로 음질과 성능은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope RX 12란?',
        content: [
          '**RX는 스펙트럼 편집기와 복원 플러그인을 결합한 제품입니다.** 2026년 4월 출시된 RX 12는 De-bleed와 Breath Control을 다시 만들고 실시간 플러그인과 Scene Rebalance를 추가했습니다. 12.1.0은 주로 설치 권한과 구독 활성화를 고쳤습니다.',
          'iZotope는 2026년 7월부터 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) 소속이며, 그전에는 Native Instruments의 일부였습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Elements $99, Standard $399, Advanced $1,399.** Dialogue Isolate는 실시간 모드와 더 높은 품질의 오프라인 모드가 있습니다.',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[izotope.com](https://izotope.com/products/rx-standard)',
          },
          {
            '항목': '가격',
            '내용': 'Elements $99, Standard $399, Advanced $1,399. iZotope Pro 월 $25에 RX 12 Standard 포함',
          },
          {
            '항목': '체험판',
            '내용': '10일 무료 체험',
          },
          {
            '항목': '플랫폼',
            '내용': 'Mac, Windows(편집기와 플러그인)',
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
          '**운영체제:** macOS Sonoma 14.7, Sequoia 15.8, Tahoe 26.x(Intel 또는 Apple 실리콘). Windows 10 22H2 또는 11 24H2.',
          '**형식:** AU, AAX, AudioSuite, VST3, ARA, 64비트 전용. 일부 모듈은 특정 형식만 지원합니다.',
          '**Advanced 전용:** Scene Rebalance, Trim Silence, Ambience Match, Dialogue Contour, EQ 매칭, De-rustle.',
          '**속도:** Dialogue Isolate 최고 품질은 지연이 큰 오프라인 처리라 실시간 모니터링보다 렌더링에 적합합니다.',
          '**스템:** Sound On Sound의 2026년 7월 리뷰는 Music Rebalance가 4개 스템이며 더 많이 분리하는 경쟁 제품도 있다고 지적합니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '제조사가 문서화한 기능',
        items: [
          '**Dialogue Isolate.** 음성·잡음·잔향 데이터로 학습한 알고리즘이 셋을 분리해 각각 조절합니다.',
          '**Repair Assistant.** 선택 구간이나 재생음을 듣고 복원 설정을 제안합니다.',
          '**Music Rebalance.** 신경망이 보컬, 베이스, 타악기, 나머지를 오프라인 또는 실시간으로 나눕니다.',
          '**De-bleed와 Breath Control.** 새 신경망으로 재구축했으며 De-bleed는 참조 트랙이 필요 없습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '로컬 처리와 데이터',
        content: [
          '**iZotope RX 12은(는) 내 컴퓨터의 오디오 프로그램 안에서 실행되는 설치형 소프트웨어이며, 확인한 페이지 어디에도 처리를 위해 오디오를 업로드한다는 설명은 없습니다.** iZotope의 [분석 데이터 동의 페이지](https://izotope.com/pages/analytics-opt-in)에는 "We do not collect, listen to, or upload your audio files or samples."라고 되어 있습니다. 다만 시스템 정보, 충돌 로그, 기능 사용 내역은 수집 항목으로 나열되며 Product Portal 환경설정에서 "Usage Data"를 끌 수 있다고 합니다. 이 페이지는 여전히 회사명을 Native Instruments USA로 적고 있습니다.',
          '2026년 12월 1일 시행 [개인정보 처리방침](https://izotope.com/policies/privacy-policy)은 iZotope 브랜드를 운영하는 플로리다 기업 Artel Software, Inc.를 개인정보 관리 주체로 명시합니다. 또한 이용자가 "Services"를 통해 업로드하거나 전송하는 오디오 콘텐츠를 언급하며 연구개발에 사용할 수 있다고 합니다. 플러그인 안에서 처리하는 오디오가 포함되는지는 밝히지 않으므로, 기밀 자료를 다루기 전에 iZotope에 문의하세요.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**내 컴퓨터에서 잡음과 잔향을 제거하려는** 팟캐스트·인터뷰 편집자.',
          '**Scene Rebalance나 Ambience Match가 필요하고** Advanced 비용을 감당할 후반 작업 팀.',
          '**녹음을 손보는 음악가**는 Elements나 Standard로 충분할 수 있습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**복원 품질.** PromptQuorum은 RX로 파일을 처리하지 않았습니다.',
          '**특정 컴퓨터에서의 속도.** 확인한 페이지에 벤치마크나 RAM 최소치가 없습니다.',
          '**처리 중 네트워크 사용.** 확인한 페이지에 설명이 없고 트래픽도 측정하지 않았습니다.',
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
            '도구': '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '스템 분리만 하는 무료 앱',
          },
          {
            '도구': '[AudioSmith](/ko/power-local-llm/audiosmith-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '음성 분리를 갖춘 오픈소스 음성 스튜디오',
          },
          {
            '도구': '[iZotope Ozone](/ko/power-local-llm/izotope-ozone-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료, 비공개 소스',
            '주요 차이': '최종 스테레오 믹스용 마스터링 제품',
          },
        ],
        note: '가격, 라이선스, 지원 플랫폼은 각 도구의 페이지에서 확인하세요. 어느 것도 iZotope RX 12과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '체험 기간이 끝나면 어떻게 되나요?',
            a: '설명서에 따르면 10일 뒤에는 제한이 있는 데모 모드로 동작합니다.',
          },
          {
            q: '단독 앱이 있나요?',
            a: '네. 플러그인 외에 RX Audio Editor가 포함됩니다.',
          },
          {
            q: '대사 작업에 Standard로 충분한가요?',
            a: 'De-bleed, Breath Control 같은 핵심 도구는 있습니다. 필요한 모듈은 iZotope의 에디션 표에서 확인하세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'RX 12는 작업을 내 편집기나 DAW에 둔 채 쓰는 깊이 있는 복원 도구이며 핵심 모듈의 머신러닝을 문서화합니다. 필요한 모듈을 기준으로 에디션을 고르세요. 영상용 도구는 훨씬 비쌉니다. 복원 품질은 PromptQuorum이 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[RX 12 Standard](https://izotope.com/products/rx-standard) — 제품 페이지, 2026년 12월 25일 확인.',
          '[RX Standard](https://www.izotope.com/pages/release-notes/rx-standard) — 릴리스 노트: 버전과 날짜.',
          '[RX Advanced](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) — 릴리스 노트: 버전과 날짜.',
          '[RX 12 Dialogue Isolate](https://docs.izotope.com/rx12/en/dialogue-isolate.html) — 사용 설명서.',
          '[RX 12 Authorization](https://docs.izotope.com/rx12/en/authorization.html) — 사용 설명서.',
          '[Sound On Sound: RX 12 Advanced](https://www.soundonsound.com/reviews/izotope-rx12-advanced)',
          '[iZotope 법적 고지](https://izotope.com/policies/privacy-policy) — 개인정보 처리방침, 분석 데이터 페이지, 라이선스 계약. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FX 인수 보도, 2026년 7월.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review) — 스템 분리만 하는 무료 앱',
          '[AudioSmith](/ko/power-local-llm/audiosmith-review) — 음성 분리를 갖춘 오픈소스 음성 스튜디오',
          '[iZotope Ozone](/ko/power-local-llm/izotope-ozone-review) — 최종 스테레오 믹스용 마스터링 제품',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
