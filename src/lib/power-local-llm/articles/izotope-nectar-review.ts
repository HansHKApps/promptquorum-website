// iZotope Nectar 5 review
// Slug: izotope-nectar-review
// Sources (all read 2026-12-25, no hands-on testing): https://docs.izotope.com/nectar5/docs/, https://izotope.com/community/blog/text-based-vocal-effects, https://izotope.com/products/nectar, https://www.izotope.com/pages/release-notes/nectar;
// izotope.com/policies/privacy-policy (effective 2026-12-01), /pages/analytics-opt-in, /pages/software-license-agreement, Mixonline on the Boris FX purchase.
// Version 5.0.0, last upstream update 2026-11-23 (release notes) -> not stale. No heroImage (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    originalSource: 'https://izotope.com/collections/nectar',
    nugget: {
      angle: 'Moments needs an ARA-capable DAW',
      fact: 'Moments, the headline addition in Nectar 5, needs a DAW with ARA, is not supported in Ableton Live or FL Studio, and the system requirements exclude it on Intel Macs.',
      sourceUrl: 'https://izotope.com/products/nectar',
      readDate: '2026-12-25',
    },
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'iZotope Nectar 5 Review: Vocal Assistant and Moments',
    seoTitle: 'iZotope Nectar 5 Review: Moments Needs an ARA-Capable DAW',
    intro: 'iZotope Nectar 5 is a paid vocal-production plug-in for Mac and Windows. It has an assistant that builds a vocal chain from your recording and, in the full edition, a lyrics-based effects plug-in called Moments. Version 5.0.0 is dated 23 November 2026.',
    metaDescription: 'iZotope Nectar 5 adds lyrics-based vocal effects, but Moments needs an ARA host and skips Intel Macs. Editions, prices, requirements and data handling.',
    twitterDescription: 'Nectar 5 review: what the vocal assistant and Moments do, which hosts and Macs are left out, and what the two editions cost.',
    audience: 'Singers, producers and podcasters who want to know whether Nectar 5 runs their vocal workflow locally and which edition to buy.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar review',
    targetKeywords: [
      'izotope nectar review',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar local AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5 is a locally installed vocal plug-in whose assistant analyses your take and builds a processing chain.** **Its headline feature, Moments, needs a DAW with ARA support and is not available on Intel Macs.**',
    quickAnswerTop: {
      en: {
        question: 'Does Nectar 5 work in every DAW?',
        answer: 'Most of it does, but not Moments. iZotope lists ARA hosts for Moments: Logic Pro (under Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro and REAPER (VST3).',
        bullets: [
          'The full edition costs $249; Elements costs $55.',
          'Elements does not include Moments.',
          'A 10-day trial is offered.',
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
        label: 'What Is iZotope Nectar 5?',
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
            text: 'iZotope Nectar 5 is a plug-in suite that sets up and edits a vocal recording inside your music or video software.',
          },
          {
            type: 'plain-terms',
            text: 'You put it on a voice track, play the recording, and it suggests settings that you can then change yourself.',
          },
        ],
        items: [
          'Release: version 5.0.0, dated 23 November 2026, so no stale-project warning applies.',
          'Assistant: iZotope says Vocal Assistant analyses your sound and builds a chain; its FAQ calls the assistance AI-powered.',
          'Catch: Moments is missing from Ableton Live, FL Studio and Intel Macs.',
          'Price: $249 once, or through iZotope’s subscription at $25 a month (Pro).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on iZotope’s product pages, release notes, user guide and legal pages, read on 25 December 2026. PromptQuorum has not installed or tested iZotope Nectar 5, so sound quality and performance are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is iZotope Nectar 5?',
        content: [
          '**Nectar is iZotope’s channel strip for voices: tuning, compression, de-essing, EQ, reverb, delay, harmonies and related tools in one plug-in.** Nectar 5 adds Moments, the Serial Compressor, the Vocal Stabilizer and an Overview page. The full edition has 12 full modules, 2 mini-modules and 14 component plug-ins that also load on their own.',
          'iZotope has belonged to [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) since July 2026; before that it was part of Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The full edition costs $249; Elements costs $55.** A 10-day trial is offered.',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Website',
            Details: '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            Option: 'Price',
            Details: '$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 or Pro $25 a month',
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
          '**Operating system:** macOS Sequoia 15.8, Tahoe 26.7 or Golden Gate 27.2; Windows 10 22H2 or Windows 11 (the product page says 26H2, the release notes 24H2).',
          '**Formats:** AU, AAX and VST3, 64-bit only; the ARA formats exist for Moments.',
          '**Moments hosts:** not Ableton Live or FL Studio, and not on Intel Macs; in Logic Pro it is listed under Rosetta.',
          '**Edition:** Elements has the assistant and core controls, but no Moments, Breath Control or component plug-ins.',
          '**Transcription:** iZotope says you may need to correct more words in some languages; its own walkthrough shows a misheard word fixed by hand.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'What the Vendor Documents',
        items: [
          '**Vocal Assistant.** One-click chain, or a Custom Flow where you set style, register, key, intensity, space and an acapella reference.',
          '**Moments.** Turns the vocal into lyrics on the timeline and applies throws, delays, doubling, harmonies or pitch changes to chosen words.',
          '**Pitch.** Real-time correction, plus Melodyne essential for offline tuning.',
          '**Auto-Level and Vocal Unmask.** Level riding before processing, and making room for the voice in the backing track.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Local Processing and Data',
        content: [
          '**iZotope Nectar 5 is installed software that runs inside your own computer’s audio programs; none of the pages read describes uploading your audio for processing.** iZotope’s [analytics opt-in page](https://izotope.com/pages/analytics-opt-in) says: "We do not collect, listen to, or upload your audio files or samples." It does list system details, crash logs and feature usage, and says you can switch Usage Data off in the Product Portal preferences. That page still names Native Instruments USA as the company.',
          'The [privacy policy](https://izotope.com/policies/privacy-policy), effective 1 December 2026, names Artel Software, Inc., a Florida company that operates the iZotope brand, as controller. It also lists audio content that users upload or transmit through its "Services", which it says may be used for research and development. It does not spell out whether that covers audio handled inside the plug-ins, so ask iZotope before working with confidential material.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Vocal producers in an ARA host** who want word-level effects without drawing automation.',
          '**Home recorders** who want a starting chain and are content with Elements.',
          '**People who want vocal tools inside the DAW**; if recordings are confidential, first ask where Moments transcribes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Sound quality of the assistant’s chains.** PromptQuorum ran no audio through Nectar.',
          '**Where Moments transcribes.** The pages read say it works on your DAW’s timeline but do not state whether transcription runs on the machine.',
          '**Offline use and hardware load.** iZotope’s pages read give no RAM or CPU minimum.',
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
            Tool: '[iZotope Neoverb](/power-local-llm/izotope-neoverb-review)',
            Platforms: 'Mac, Windows',
            'Price / licence': 'Paid, closed source',
            'Key difference': 'Reverb plug-in with a setup assistant',
          },
          {
            Tool: '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / licence': 'Free / MIT',
            'Key difference': 'Free app that only splits stems',
          },
        ],
        note: 'Check current price, licence and platforms on each tool’s own page; none of them was tested against iZotope Nectar 5.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which languages does Moments transcribe?',
            a: 'iZotope says dozens, and that it works best with English, Spanish, Portuguese, Italian, German, Russian, Japanese, French, Polish, Turkish, Dutch and Indonesian.',
          },
          {
            q: 'Can owners of Nectar 4 upgrade?',
            a: 'Yes. iZotope says owners of Nectar 4 and earlier, including Elements, can sign in to see a loyalty price.',
          },
          {
            q: 'Can the modules be used separately?',
            a: 'In the full edition, yes: 14 component plug-ins load on their own in your DAW.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nectar 5 suits people who mix vocals in a supported DAW and want an assistant plus word-level effects in one package. Check your host and Mac first: without an ARA host, or on an Intel Mac, the main new feature is missing. PromptQuorum has not tested how good the results sound.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — product page, read 25 December 2026.',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — release notes: version numbers and dates.',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — user guide.',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[iZotope legal pages](https://izotope.com/policies/privacy-policy) — privacy policy, analytics page and licence agreement. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — report on the acquisition by Boris FX, July 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[iZotope RX](/power-local-llm/izotope-rx-review) — Audio repair editor and plug-ins',
          '[iZotope Neoverb](/power-local-llm/izotope-neoverb-review) — Reverb plug-in with a setup assistant',
          '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) — Free app that only splits stems',
          '[Local LLM Software Directory](/directory) — the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'iZotope Nectar 5 Review: Vocal Assistant and Moments',
      description: 'iZotope Nectar 5 adds lyrics-based vocal effects, but Moments needs an ARA host and skips Intel Macs. Editions, prices, requirements and data handling.',
      url: 'https://www.promptquorum.com/power-local-llm/izotope-nectar-review',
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
          name: 'iZotope Nectar',
        },
        {
          '@type': 'Thing',
          name: 'Boris FX',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/izotope-nectar-review',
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
          name: 'iZotope Nectar Review',
          item: 'https://www.promptquorum.com/power-local-llm/izotope-nectar-review',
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
    title: 'iZotope Nectar 5 im Überblick: Vocal Assistant und Moments',
    seoTitle: 'iZotope Nectar 5: Moments braucht eine DAW mit ARA',
    intro: 'iZotope Nectar 5 ist ein kostenpflichtiges Plug-in für die Gesangsproduktion auf Mac und Windows. Ein Assistent baut aus Ihrer Aufnahme eine Vocal-Kette, und die Vollversion bringt mit Moments Effekte auf Textbasis. Version 5.0.0 ist auf den 23. November 2026 datiert.',
    metaDescription: 'iZotope Nectar 5 bringt textbasierte Gesangseffekte, doch Moments braucht einen ARA-Host und läuft nicht auf Intel-Macs. Editionen, Preise, Daten.',
    twitterDescription: 'Nectar 5: was Vocal Assistant und Moments tun, welche Hosts und Macs außen vor sind und was die beiden Editionen kosten.',
    audience: 'Sänger, Produzenten und Podcaster, die wissen wollen, ob Nectar 5 lokal in ihrem Ablauf arbeitet und welche Edition passt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar Test',
    targetKeywords: [
      'izotope nectar Test',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar lokale KI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5 ist ein lokal installiertes Vocal-Plug-in, dessen Assistent Ihren Take analysiert und eine Bearbeitungskette aufbaut.** **Die wichtigste Neuerung, Moments, braucht eine DAW mit ARA und ist auf Intel-Macs nicht verfügbar.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Nectar 5 in jeder DAW?',
        answer: 'Größtenteils ja, Moments aber nicht. iZotope nennt dafür folgende ARA-Hosts: Logic Pro (unter Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro und REAPER (VST3).',
        bullets: [
          'Die Vollversion kostet $249, Elements $55.',
          'Elements enthält Moments nicht.',
          'Es gibt eine 10-Tage-Testversion.',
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
        label: 'Was ist iZotope Nectar 5?',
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
            text: 'iZotope Nectar 5 ist eine Plug-in-Suite, die eine Gesangsaufnahme in Ihrer Musik- oder Videosoftware einrichtet und bearbeitet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie legen es auf eine Stimmspur, spielen die Aufnahme ab, und es schlägt Einstellungen vor, die Sie selbst ändern können.',
          },
        ],
        items: [
          'Stand: Version 5.0.0 vom 23. November 2026, daher kein Warnhinweis für veraltete Software.',
          'Assistent: Laut iZotope analysiert Vocal Assistant den Klang und baut eine Kette; die FAQ nennt die Unterstützung KI-gestützt.',
          'Haken: Moments fehlt in Ableton Live, FL Studio und auf Intel-Macs.',
          'Preis: einmalig $249 oder über das Abo iZotope Pro für $25 im Monat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf Produktseiten, Versionshinweise, Handbuch und Rechtstexte von iZotope, gelesen am 25. Dezember 2026. PromptQuorum hat iZotope Nectar 5 weder installiert noch getestet; Klangqualität und Leistung werden nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist iZotope Nectar 5?',
        content: [
          '**Nectar ist iZotopes Channelstrip für Stimmen: Tonhöhe, Kompression, De-Essing, EQ, Hall, Delay, Harmonien und mehr in einem Plug-in.** Nectar 5 ergänzt Moments, den Serial Compressor, den Vocal Stabilizer und eine Overview-Seite. Die Vollversion hat 12 vollwertige Module, 2 Mini-Module und 14 Einzel-Plug-ins.',
          'iZotope gehört seit Juli 2026 zu [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope); zuvor war es Teil von Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Vollversion kostet $249, Elements $55.** Es gibt eine 10-Tage-Testversion.',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            Punkt: 'Preis',
            Angaben: '$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 oder Pro $25 im Monat',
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
          '**Betriebssystem:** macOS Sequoia 15.8, Tahoe 26.7 oder Golden Gate 27.2; Windows 10 22H2 oder Windows 11 (Produktseite: 26H2, Versionshinweise: 24H2).',
          '**Formate:** AU, AAX und VST3, nur 64 Bit; die ARA-Formate dienen Moments.',
          '**Hosts für Moments:** nicht Ableton Live oder FL Studio und nicht auf Intel-Macs; für Logic Pro ist Rosetta angegeben.',
          '**Edition:** Elements hat Assistent und Grundregler, aber weder Moments noch Breath Control noch Einzel-Plug-ins.',
          '**Transkription:** Laut iZotope müssen Sie in manchen Sprachen mehr Wörter korrigieren; die eigene Anleitung zeigt ein falsch erkanntes Wort, das von Hand korrigiert wird.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Was der Hersteller dokumentiert',
        items: [
          '**Vocal Assistant.** Kette mit einem Klick oder ein Custom Flow mit Stil, Stimmlage, Tonart, Intensität, Raum und Acapella-Referenz.',
          '**Moments.** Zeigt den Gesang als Text auf der Zeitleiste und legt Throws, Delays, Dopplungen, Harmonien oder Tonhöhenänderungen auf einzelne Wörter.',
          '**Pitch.** Korrektur in Echtzeit, dazu Melodyne essential für die Offline-Bearbeitung.',
          '**Auto-Level und Vocal Unmask.** Pegelausgleich vor der Bearbeitung und Platz für die Stimme im Playback.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Lokale Verarbeitung und Daten',
        content: [
          '**iZotope Nectar 5 ist installierte Software, die in den Audioprogrammen auf Ihrem eigenen Rechner läuft; keine der gelesenen Seiten beschreibt, dass Ihr Audio zur Verarbeitung hochgeladen wird.** Auf der [Analytics-Opt-in-Seite](https://izotope.com/pages/analytics-opt-in) von iZotope steht: „We do not collect, listen to, or upload your audio files or samples.“ Die Seite nennt aber Systemdaten, Absturzprotokolle und Funktionsnutzung und erklärt, dass sich „Usage Data“ in den Einstellungen des Product Portal abschalten lässt. Als Unternehmen nennt sie noch Native Instruments USA.',
          'Die [Datenschutzerklärung](https://izotope.com/policies/privacy-policy), gültig ab 1. Dezember 2026, nennt Artel Software, Inc., ein Unternehmen aus Florida, das die Marke iZotope betreibt, als Verantwortlichen. Sie führt außerdem Audioinhalte auf, die Nutzer über die „Services“ hochladen oder übertragen und die laut Erklärung für Forschung und Entwicklung genutzt werden können. Ob das auch in den Plug-ins verarbeitetes Audio umfasst, wird nicht ausgeführt; fragen Sie bei vertraulichem Material vorher bei iZotope nach.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Vocal-Produzenten mit ARA-Host**, die Effekte auf einzelne Wörter ohne Automationsfahrten wollen.',
          '**Home-Recording-Nutzer**, denen eine Startkette und Elements reichen.',
          '**Wer Vocal-Werkzeuge direkt in der DAW will**; bei vertraulichen Aufnahmen vorher klären, wo Moments transkribiert.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Klangqualität der vorgeschlagenen Ketten.** PromptQuorum hat kein Audio durch Nectar geschickt.',
          '**Ort der Transkription.** Die gelesenen Seiten sagen, Moments arbeite auf der Zeitleiste der DAW, aber nicht, ob die Erkennung auf dem Rechner läuft.',
          '**Offline-Betrieb und Systemlast.** Die gelesenen Seiten nennen kein Minimum für RAM oder CPU.',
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
            Werkzeug: '[iZotope Neoverb](/de/power-local-llm/izotope-neoverb-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig, proprietär',
            Unterschied: 'Hall-Plug-in mit Einrichtungsassistent',
          },
          {
            Werkzeug: '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Unterschied: 'Kostenlose App nur für Stem-Trennung',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Werkzeugs; keines wurde mit iZotope Nectar 5 verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche Sprachen transkribiert Moments?',
            a: 'iZotope spricht von Dutzenden; am besten klappe es mit Englisch, Spanisch, Portugiesisch, Italienisch, Deutsch, Russisch, Japanisch, Französisch, Polnisch, Türkisch, Niederländisch und Indonesisch.',
          },
          {
            q: 'Gibt es ein Upgrade von Nectar 4?',
            a: 'Ja. Laut iZotope sehen Besitzer von Nectar 4 und älter, auch Elements, nach der Anmeldung einen Treuepreis.',
          },
          {
            q: 'Lassen sich die Module einzeln nutzen?',
            a: 'In der Vollversion ja: 14 Einzel-Plug-ins lassen sich separat in der DAW laden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Nectar 5 passt zu Leuten, die Gesang in einer unterstützten DAW mischen und Assistent plus Wort-Effekte in einem Paket wollen. Prüfen Sie vorher Host und Mac: Ohne ARA-Host oder auf einem Intel-Mac fehlt die wichtigste Neuerung. Wie gut es klingt, hat PromptQuorum nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — Produktseite, gelesen am 25. Dezember 2026.',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — Versionshinweise: Versionsnummern und Daten.',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — Benutzerhandbuch.',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[Rechtstexte von iZotope](https://izotope.com/policies/privacy-policy) — Datenschutzerklärung, Analytics-Seite und Lizenzvertrag. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Bericht zur Übernahme durch Boris FX, Juli 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[iZotope RX](/de/power-local-llm/izotope-rx-review) — Audioreparatur: Editor und Plug-ins',
          '[iZotope Neoverb](/de/power-local-llm/izotope-neoverb-review) — Hall-Plug-in mit Einrichtungsassistent',
          '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) — Kostenlose App nur für Stem-Trennung',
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
    title: 'Reseña de iZotope Nectar 5: Vocal Assistant y Moments',
    seoTitle: 'iZotope Nectar 5: Moments necesita un DAW con ARA',
    intro: 'iZotope Nectar 5 es un plug-in de pago para producir voces en Mac y Windows. Un asistente crea una cadena vocal a partir de tu grabación y la edición completa añade Moments, efectos basados en la letra. La versión 5.0.0 tiene fecha del 23 de noviembre de 2026.',
    metaDescription: 'iZotope Nectar 5 añade efectos de voz por palabras, pero Moments exige un host ARA y no funciona en Macs Intel. Ediciones, precios, requisitos y datos.',
    twitterDescription: 'Nectar 5: qué hacen Vocal Assistant y Moments, qué programas y Macs quedan fuera y cuánto cuestan las dos ediciones.',
    audience: 'Cantantes, productores y podcasters que quieren saber si Nectar 5 trabaja en local en su flujo y qué edición elegir.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar reseña',
    targetKeywords: [
      'izotope nectar reseña',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5 es un plug-in vocal que se instala en tu equipo; su asistente analiza la toma y monta una cadena de procesado.** **Su gran novedad, Moments, necesita un DAW con ARA y no está disponible en Macs Intel.**',
    quickAnswerTop: {
      es: {
        question: '¿Nectar 5 funciona en cualquier DAW?',
        answer: 'Casi todo sí, pero Moments no. iZotope indica estos hosts ARA para Moments: Logic Pro (con Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro y REAPER (VST3).',
        bullets: [
          'La edición completa cuesta $249 y Elements $55.',
          'Elements no incluye Moments.',
          'Hay una prueba de 10 días.',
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
        label: '¿Qué es iZotope Nectar 5?',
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
            text: 'iZotope Nectar 5 es un paquete de plug-ins que prepara y edita una voz grabada dentro de tu programa de música o vídeo.',
          },
          {
            type: 'plain-terms',
            text: 'Lo pones en la pista de voz, reproduces la grabación y propone ajustes que luego puedes cambiar.',
          },
        ],
        items: [
          'Versión 5.0.0, del 23 de noviembre de 2026, así que no corresponde aviso de proyecto abandonado.',
          'Asistente: iZotope dice que Vocal Assistant analiza el sonido y crea una cadena; su FAQ lo describe como ayuda con IA.',
          'Pega: Moments no está en Ableton Live, FL Studio ni en Macs Intel.',
          'Precio: $249 en un pago o con la suscripción iZotope Pro por $25 al mes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en las páginas de producto, las notas de versión, el manual y los textos legales de iZotope, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado iZotope Nectar 5, así que no valora la calidad del sonido ni el rendimiento.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es iZotope Nectar 5?',
        content: [
          '**Nectar es la tira de canal de iZotope para voces: afinación, compresión, de-esser, ecualizador, reverberación, delay, armonías y más en un plug-in.** Nectar 5 añade Moments, Serial Compressor, Vocal Stabilizer y una página Overview. La edición completa tiene 12 módulos completos, 2 minimódulos y 14 plug-ins individuales.',
          'iZotope pertenece a [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julio de 2026; antes formaba parte de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La edición completa cuesta $249 y Elements $55.** Hay una prueba de 10 días.',
        ],
        columns: [
          'Dato',
          'Detalles',
        ],
        rows: [
          {
            Dato: 'Sitio web',
            Detalles: '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            Dato: 'Precio',
            Detalles: '$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 o Pro $25 al mes',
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
          '**Sistema:** macOS Sequoia 15.8, Tahoe 26.7 o Golden Gate 27.2; Windows 10 22H2 o Windows 11 (la página del producto dice 26H2 y las notas de versión 24H2).',
          '**Formatos:** AU, AAX y VST3, solo 64 bits; los formatos ARA son para Moments.',
          '**Hosts de Moments:** ni Ableton Live ni FL Studio, y tampoco en Macs Intel; en Logic Pro figura con Rosetta.',
          '**Edición:** Elements trae el asistente y los controles básicos, pero no Moments, Breath Control ni los plug-ins individuales.',
          '**Transcripción:** iZotope advierte que en algunos idiomas habrá que corregir más palabras; su propia guía muestra un error corregido a mano.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Lo que documenta el fabricante',
        items: [
          '**Vocal Assistant.** Cadena en un clic o un Custom Flow con estilo, registro, tonalidad, intensidad, espacio y referencia a capela.',
          '**Moments.** Convierte la voz en letra sobre la línea de tiempo y aplica efectos, dobles, armonías o cambios de tono a palabras concretas.',
          '**Pitch.** Corrección en tiempo real y Melodyne essential para afinar fuera del tiempo real.',
          '**Auto-Level y Vocal Unmask.** Nivela antes del procesado y abre hueco a la voz en la base.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Procesamiento local y datos',
        content: [
          '**iZotope Nectar 5 es software instalado que funciona dentro de los programas de audio de tu propio ordenador; ninguna de las páginas leídas describe que tu audio se suba para procesarlo.** La [página de consentimiento de analíticas](https://izotope.com/pages/analytics-opt-in) de iZotope dice: "We do not collect, listen to, or upload your audio files or samples." Sí enumera datos del sistema, registros de fallos y uso de funciones, e indica que "Usage Data" puede desactivarse en las preferencias de Product Portal. Esa página aún nombra a Native Instruments USA como empresa.',
          'La [política de privacidad](https://izotope.com/policies/privacy-policy), en vigor desde el 1 de diciembre de 2026, nombra como responsable a Artel Software, Inc., una empresa de Florida que gestiona la marca iZotope. También menciona el contenido de audio que los usuarios suben o transmiten a través de sus "Services", que según la política puede usarse para investigación y desarrollo. No aclara si incluye el audio tratado dentro de los plug-ins, así que pregunta a iZotope antes de trabajar con material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Productores de voz con un host ARA** que quieren efectos por palabra sin dibujar automatizaciones.',
          '**Quien graba en casa** y se conforma con una cadena inicial y Elements.',
          '**Quien quiere herramientas vocales dentro del DAW**; si las grabaciones son confidenciales, pregunta antes dónde transcribe Moments.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de las cadenas propuestas.** PromptQuorum no ha procesado audio con Nectar.',
          '**Dónde transcribe Moments.** Las páginas leídas dicen que trabaja en la línea de tiempo del DAW, pero no si el reconocimiento se ejecuta en el equipo.',
          '**Uso sin internet y carga del equipo.** Las páginas leídas no dan mínimos de RAM ni CPU.',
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
            Herramienta: '[iZotope Neoverb](/es/power-local-llm/izotope-neoverb-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago, propietario',
            'Diferencia principal': 'Plug-in de reverberación con asistente',
          },
          {
            Herramienta: '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App gratuita solo para separar pistas',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada herramienta; ninguna se ha probado frente a iZotope Nectar 5.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué idiomas transcribe Moments?',
            a: 'iZotope habla de decenas y dice que funciona mejor en inglés, español, portugués, italiano, alemán, ruso, japonés, francés, polaco, turco, neerlandés e indonesio.',
          },
          {
            q: '¿Se puede actualizar desde Nectar 4?',
            a: 'Sí. Según iZotope, los propietarios de Nectar 4 o anteriores, incluido Elements, ven un precio de fidelidad al iniciar sesión.',
          },
          {
            q: '¿Se usan los módulos por separado?',
            a: 'En la edición completa sí: 14 plug-ins individuales se cargan aparte en el DAW.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Nectar 5 encaja con quien mezcla voces en un DAW compatible y quiere asistente y efectos por palabra en un solo paquete. Comprueba antes tu host y tu Mac: sin un host ARA, o en un Mac Intel, falta la principal novedad. PromptQuorum no ha probado cómo suena.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — página de producto, leída el 25 de diciembre de 2026.',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — notas de versión: números y fechas.',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — manual de usuario.',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[Textos legales de iZotope](https://izotope.com/policies/privacy-policy) — política de privacidad, página de analíticas y contrato de licencia. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — noticia sobre la compra por Boris FX, julio de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[iZotope RX](/es/power-local-llm/izotope-rx-review) — Reparación de audio: editor y plug-ins',
          '[iZotope Neoverb](/es/power-local-llm/izotope-neoverb-review) — Plug-in de reverberación con asistente',
          '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — App gratuita solo para separar pistas',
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
    title: 'Avis sur iZotope Nectar 5 : Vocal Assistant et Moments',
    seoTitle: 'iZotope Nectar 5 : Moments exige une DAW compatible ARA',
    intro: 'iZotope Nectar 5 est un plug-in payant de production vocale pour Mac et Windows. Un assistant construit une chaîne vocale à partir de votre prise, et l’édition complète ajoute Moments, des effets pilotés par les paroles. La version 5.0.0 est datée du 23 novembre 2026.',
    metaDescription: 'iZotope Nectar 5 ajoute des effets vocaux mot par mot, mais Moments exige un hôte ARA et ignore les Mac Intel. Éditions, prix, prérequis et données.',
    twitterDescription: 'Nectar 5 : ce que font Vocal Assistant et Moments, les hôtes et Mac exclus et le prix des deux éditions.',
    audience: 'Chanteurs, producteurs et podcasteurs qui veulent savoir si Nectar 5 travaille en local et quelle édition choisir.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar avis',
    targetKeywords: [
      'izotope nectar avis',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar IA locale',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5 est un plug-in vocal installé sur votre ordinateur : son assistant analyse la prise et monte une chaîne de traitement.** **Sa principale nouveauté, Moments, exige une DAW compatible ARA et n’existe pas sur les Mac Intel.**',
    quickAnswerTop: {
      fr: {
        question: 'Nectar 5 fonctionne-t-il dans toutes les DAW ?',
        answer: 'Pour l’essentiel oui, mais pas Moments. iZotope cite ces hôtes ARA : Logic Pro (sous Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro et REAPER (VST3).',
        bullets: [
          'L’édition complète coûte $249, Elements $55.',
          'Elements n’inclut pas Moments.',
          'Un essai de 10 jours est proposé.',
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
        label: 'Qu’est-ce que iZotope Nectar 5 ?',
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
            text: 'iZotope Nectar 5 est une suite de plug-ins qui règle et retouche une voix enregistrée dans votre logiciel de musique ou de vidéo.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le placez sur la piste voix, lancez la lecture, et il propose des réglages que vous pouvez modifier.',
          },
        ],
        items: [
          'Version 5.0.0 du 23 novembre 2026 : aucun avertissement de logiciel délaissé.',
          'Assistant : selon iZotope, Vocal Assistant analyse le son et construit une chaîne ; la FAQ parle d’assistance par IA.',
          'Limite : Moments manque dans Ableton Live, FL Studio et sur Mac Intel.',
          'Prix : $249 à l’achat ou via l’abonnement iZotope Pro à $25 par mois.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur les pages produit, les notes de version, le manuel et les pages juridiques d’iZotope, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé iZotope Nectar 5 : la qualité sonore et les performances ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que iZotope Nectar 5 ?',
        content: [
          '**Nectar est la tranche de console vocale d’iZotope : justesse, compression, de-esser, égalisation, réverbération, delay, harmonies et plus dans un plug-in.** Nectar 5 ajoute Moments, le Serial Compressor, le Vocal Stabilizer et une page Overview. L’édition complète compte 12 modules complets, 2 mini-modules et 14 plug-ins séparés.',
          'iZotope appartient à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) depuis juillet 2026 ; auparavant, il faisait partie de Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**L’édition complète coûte $249, Elements $55.** Un essai de 10 jours est proposé.',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            'Élément': 'Prix',
            'Détails': '$249 (Nectar 5) ; $55 (Nectar 5 Elements) ; iZotope Plus $15 ou Pro $25 par mois',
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
          '**Système :** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2 ; Windows 10 22H2 ou Windows 11 (26H2 selon la page produit, 24H2 selon les notes de version).',
          '**Formats :** AU, AAX et VST3, en 64 bits uniquement ; les formats ARA servent à Moments.',
          '**Hôtes de Moments :** ni Ableton Live ni FL Studio, et pas sur Mac Intel ; dans Logic Pro, Rosetta est indiqué.',
          '**Édition :** Elements comprend l’assistant et les réglages de base, sans Moments, Breath Control ni plug-ins séparés.',
          '**Transcription :** iZotope prévient que certaines langues demandent plus de corrections ; son propre tutoriel montre un mot mal reconnu corrigé à la main.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Ce que documente l’éditeur',
        items: [
          '**Vocal Assistant.** Chaîne en un clic ou Custom Flow avec style, tessiture, tonalité, intensité, espace et référence a cappella.',
          '**Moments.** Affiche les paroles sur la timeline et applique throws, delays, doublages, harmonies ou changements de hauteur à des mots précis.',
          '**Pitch.** Correction en temps réel, avec Melodyne essential pour la retouche hors temps réel.',
          '**Auto-Level et Vocal Unmask.** Nivellement avant traitement et place faite à la voix dans l’instrumental.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Traitement local et données',
        content: [
          '**iZotope Nectar 5 est un logiciel installé qui fonctionne dans les programmes audio de votre propre ordinateur ; aucune des pages consultées ne décrit un envoi de votre audio pour traitement.** La [page de consentement aux statistiques](https://izotope.com/pages/analytics-opt-in) d’iZotope indique : « We do not collect, listen to, or upload your audio files or samples. » Elle cite en revanche des données système, des journaux de plantage et l’usage des fonctions, et précise que « Usage Data » peut être désactivé dans les préférences de Product Portal. La page nomme encore Native Instruments USA comme société.',
          'La [politique de confidentialité](https://izotope.com/policies/privacy-policy), en vigueur au 1er décembre 2026, désigne comme responsable Artel Software, Inc., société de Floride qui exploite la marque iZotope. Elle mentionne aussi les contenus audio que les utilisateurs envoient ou transmettent via ses « Services », qui peuvent selon elle servir à la recherche et au développement. Elle ne précise pas si cela couvre l’audio traité dans les plug-ins : interrogez iZotope avant de travailler sur des documents confidentiels.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Producteurs vocaux équipés d’un hôte ARA** qui veulent des effets par mot sans tracer d’automation.',
          '**Home studistes** à qui une chaîne de départ et Elements suffisent.',
          '**Ceux qui veulent les outils vocaux dans la DAW** ; pour des prises confidentielles, demandez d’abord où Moments transcrit.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**La qualité des chaînes proposées.** PromptQuorum n’a traité aucun son avec Nectar.',
          '**Le lieu de la transcription.** Les pages lues disent que Moments travaille sur la timeline de la DAW, sans préciser si la reconnaissance s’exécute sur la machine.',
          '**L’usage hors ligne et la charge processeur.** Les pages lues ne donnent aucun minimum de RAM ou de CPU.',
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
            Outil: '[iZotope Neoverb](/fr/power-local-llm/izotope-neoverb-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant, propriétaire',
            'Différence principale': 'Plug-in de réverbération avec assistant',
          },
          {
            Outil: '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Application gratuite de séparation de pistes',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes sur la page de chaque outil ; aucun n’a été testé face à iZotope Nectar 5.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelles langues Moments transcrit-il ?',
            a: 'iZotope en annonce des dizaines et dit que l’anglais, l’espagnol, le portugais, l’italien, l’allemand, le russe, le japonais, le français, le polonais, le turc, le néerlandais et l’indonésien donnent les meilleurs résultats.',
          },
          {
            q: 'Peut-on passer de Nectar 4 à Nectar 5 ?',
            a: 'Oui. Selon iZotope, les détenteurs de Nectar 4 ou antérieur, Elements compris, voient un tarif fidélité après connexion.',
          },
          {
            q: 'Les modules s’utilisent-ils séparément ?',
            a: 'Dans l’édition complète, oui : 14 plug-ins se chargent séparément dans la DAW.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nectar 5 convient à ceux qui mixent des voix dans une DAW compatible et veulent assistant et effets par mot dans un même ensemble. Vérifiez d’abord votre hôte et votre Mac : sans hôte ARA, ou sur un Mac Intel, la principale nouveauté manque. PromptQuorum n’a pas testé le rendu sonore.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — page produit, consultée le 25 décembre 2026.',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — notes de version : numéros et dates.',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — manuel utilisateur.',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[Pages juridiques d’iZotope](https://izotope.com/policies/privacy-policy) — politique de confidentialité, page de statistiques et contrat de licence. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — article sur le rachat par Boris FX, juillet 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[iZotope RX](/fr/power-local-llm/izotope-rx-review) — Réparation audio : éditeur et plug-ins',
          '[iZotope Neoverb](/fr/power-local-llm/izotope-neoverb-review) — Plug-in de réverbération avec assistant',
          '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — Application gratuite de séparation de pistes',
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
    title: 'iZotope Nectar 5レビュー：Vocal AssistantとMoments',
    seoTitle: 'iZotope Nectar 5：MomentsはARA対応DAWが必須',
    intro: 'iZotope Nectar 5はMacとWindows向けの有料ボーカル制作プラグインです。録音からボーカルチェーンを組むアシスタントを備え、上位版には歌詞ベースでエフェクトをかけるMomentsが加わります。バージョン5.0.0の日付は2026年11月23日です。',
    metaDescription: 'Nectar 5は単語単位のボーカルエフェクトを追加。ただしMomentsはARA対応ホストが必要で、Intel Macでは使えません。価格、要件、データの扱いを整理します。',
    twitterDescription: 'Nectar 5：Vocal AssistantとMomentsの内容、非対応のホストとMac、2つのエディションの価格。',
    audience: 'Nectar 5が手元の環境でローカルに動くか、どのエディションを選ぶべきかを知りたい歌い手、制作者、ポッドキャスター。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar レビュー',
    targetKeywords: [
      'izotope nectar レビュー',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar ローカルAI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5はパソコンにインストールするボーカル用プラグインで、アシスタントがテイクを解析して処理チェーンを組みます。** **目玉機能のMomentsはARA対応DAWが必要で、Intel Macでは利用できません。**',
    quickAnswerTop: {
      ja: {
        question: 'Nectar 5はどのDAWでも使えますか？',
        answer: '大部分は使えますが、Momentsは別です。iZotopeはARA対応ホストとしてLogic Pro（Rosetta）、Pro Tools、Cubase、Nuendo、Fender Studio Pro、REAPER（VST3）を挙げています。',
        bullets: [
          '上位版は$249、Elementsは$55。',
          'ElementsにMomentsは含まれません。',
          '10日間の体験版があります。',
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
        label: 'iZotope Nectar 5とは',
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
            text: 'iZotope Nectar 5は、音楽や映像のソフト内で録音した声の設定と編集を行うプラグイン群です。',
          },
          {
            type: 'plain-terms',
            text: 'ボーカルトラックに挿して再生すると設定案が出て、あとから自分で調整できます。',
          },
        ],
        items: [
          'バージョン5.0.0は2026年11月23日付のため、更新停滞の警告は対象外です。',
          'アシスタント：Vocal Assistantは音を解析してチェーンを組むとされ、FAQはAIによる支援と説明しています。',
          '注意点：MomentsはAbleton Live、FL Studio、Intel Macで使えません。',
          '価格：買い切り$249、またはサブスクiZotope Pro（月$25）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは2026年12月25日に確認したiZotopeの製品ページ、リリースノート、ユーザーガイド、法的ページに基づきます。PromptQuorumはiZotope Nectar 5をインストールもテストもしていないため、音質と性能は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Nectar 5とは',
        content: [
          '**Nectarはボーカル用のチャンネルストリップで、ピッチ補正、コンプ、ディエッサー、EQ、リバーブ、ディレイ、ハーモニーなどを1つのプラグインにまとめています。** Nectar 5ではMoments、Serial Compressor、Vocal Stabilizer、Overviewページが追加されました。上位版は12のフルモジュール、2つのミニモジュール、14の単体プラグインを備えます。',
          'iZotopeは2026年7月から[Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)の傘下です。それ以前はNative Instrumentsの一部でした。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**上位版は$249、Elementsは$55。** 10日間の体験版があります。',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            '項目': '価格',
            '内容': '$249（Nectar 5）、$55（Nectar 5 Elements）、iZotope Plus月$15またはPro月$25',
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
          '**OS：**macOS Sequoia 15.8、Tahoe 26.7、Golden Gate 27.2。Windows 10 22H2またはWindows 11（製品ページは26H2、リリースノートは24H2）。',
          '**形式：**AU、AAX、VST3（64ビットのみ）。ARA形式はMoments用です。',
          '**Momentsの対応：**Ableton LiveとFL Studioは非対応、Intel Macも対象外。Logic ProはRosettaでの利用とされています。',
          '**エディション：**Elementsはアシスタントと基本操作のみで、Moments、Breath Control、単体プラグインは含まれません。',
          '**文字起こし：**言語によっては修正が増えるとiZotopeは述べています。公式の解説でも誤認識した単語を手で直しています。',
        ],
      },
      features: {
        id: 'key-features',
        title: 'メーカーの公式情報にある機能',
        items: [
          '**Vocal Assistant。**ワンクリックでチェーンを作成。Custom Flowではスタイル、声域、キー、強さ、空間、アカペラの参照音源を指定できます。',
          '**Moments。**歌詞をタイムライン上に表示し、選んだ単語にスロー、ディレイ、ダブリング、ハーモニー、ピッチ変更をかけます。',
          '**Pitch。**リアルタイム補正。オフライン編集用のMelodyne essentialも付属します。',
          '**Auto-LevelとVocal Unmask。**処理前の音量調整と、伴奏内で声の居場所を作る機能です。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ローカル処理とデータの扱い',
        content: [
          '**iZotope Nectar 5は自分のコンピューターのオーディオソフト内で動くインストール型のソフトウェアで、確認したどのページにも処理のために音声をアップロードするという説明はありません。** iZotopeの[分析データの同意ページ](https://izotope.com/pages/analytics-opt-in)には「We do not collect, listen to, or upload your audio files or samples.」と書かれています。一方でシステム情報、クラッシュログ、機能の利用状況は収集対象として挙げられ、Product Portalの環境設定で「Usage Data」をオフにできるとしています。同ページの会社名は今もNative Instruments USAです。',
          '2026年12月1日発効の[プライバシーポリシー](https://izotope.com/policies/privacy-policy)は、iZotopeブランドを運営するフロリダ州の企業Artel Software, Inc.を管理者としています。また、利用者が「Services」を通じてアップロードまたは送信する音声コンテンツも挙げ、研究開発に使う場合があるとしています。プラグイン内で処理する音声が含まれるかは明記されていないため、機密素材を扱う前にiZotopeへ確認してください。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**ARA対応ホストを使う制作者**で、オートメーションを描かずに単語単位の演出をしたい人。',
          '**宅録ユーザー**で、出発点のチェーンとElementsで足りる人。',
          '**ボーカル処理をDAW内で完結させたい人。**機密の録音を扱う場合は、Momentsの文字起こしがどこで実行されるかを先に確認してください。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**提案されるチェーンの音質。**PromptQuorumはNectarで音を処理していません。',
          '**Momentsの文字起こしの実行場所。**確認したページはDAWのタイムライン上で動くとしていますが、認識が端末内で実行されるかは書かれていません。',
          '**オフライン利用と負荷。**確認したページにRAMやCPUの最低要件はありません。',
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
            'ツール': '[iZotope Neoverb](/ja/power-local-llm/izotope-neoverb-review)',
            '対応OS': 'Mac, Windows',
            '価格・ライセンス': '有料・非公開ソース',
            '主な違い': '設定アシスタント付きリバーブ',
          },
          {
            'ツール': '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)',
            '対応OS': 'Windows, Mac, Linux',
            '価格・ライセンス': '無料・MIT',
            '主な違い': 'ステム分離に特化した無料アプリ',
          },
        ],
        note: '価格、ライセンス、対応OSは各ツールのページで確認してください。いずれもiZotope Nectar 5との比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Momentsはどの言語を文字起こしできますか？',
            a: 'iZotopeは数十言語としています。英語、スペイン語、ポルトガル語、イタリア語、ドイツ語、ロシア語、日本語、フランス語、ポーランド語、トルコ語、オランダ語、インドネシア語が特に良好とのことです。',
          },
          {
            q: 'Nectar 4からアップグレードできますか？',
            a: 'はい。iZotopeによると、Elementsを含むNectar 4以前の所有者はログインすると優待価格を確認できます。',
          },
          {
            q: 'モジュールは単体で使えますか？',
            a: '上位版では14の単体プラグインをDAWに個別に挿せます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Nectar 5は、対応DAWでボーカルを仕上げ、アシスタントと単語単位の演出をまとめて使いたい人向けです。先にホストとMacを確認してください。ARA対応ホストがない場合やIntel Macでは、主な新機能が使えません。仕上がりの音はPromptQuorumでは検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — 製品ページ（2026年12月25日確認）。',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — リリースノート（バージョンと日付）。',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — ユーザーガイド。',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[iZotopeの法的ページ](https://izotope.com/policies/privacy-policy) — プライバシーポリシー、分析データのページ、使用許諾契約。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FXによる買収の報道（2026年7月）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[iZotope RX](/ja/power-local-llm/izotope-rx-review) — 音声修復エディターとプラグイン',
          '[iZotope Neoverb](/ja/power-local-llm/izotope-neoverb-review) — 設定アシスタント付きリバーブ',
          '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review) — ステム分離に特化した無料アプリ',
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
    title: 'Análise do iZotope Nectar 5: Vocal Assistant e Moments',
    seoTitle: 'iZotope Nectar 5: o Moments exige uma DAW com ARA',
    intro: 'O iZotope Nectar 5 é um plug-in pago de produção vocal para Mac e Windows. Um assistente monta uma cadeia vocal a partir da sua gravação, e a edição completa traz o Moments, com efeitos guiados pela letra. A versão 5.0.0 tem data de 23 de novembro de 2026.',
    metaDescription: 'O iZotope Nectar 5 traz efeitos de voz por palavra, mas o Moments exige host ARA e não roda em Macs Intel. Edições, preços, requisitos e dados.',
    twitterDescription: 'Nectar 5: o que fazem o Vocal Assistant e o Moments, quais hosts e Macs ficam de fora e quanto custam as edições.',
    audience: 'Cantores, produtores e podcasters que querem saber se o Nectar 5 roda localmente no seu fluxo e qual edição escolher.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar análise',
    targetKeywords: [
      'izotope nectar análise',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar IA local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**O Nectar 5 é um plug-in vocal instalado no seu computador; o assistente analisa a tomada e monta uma cadeia de processamento.** **A principal novidade, o Moments, exige uma DAW com ARA e não existe em Macs Intel.**',
    quickAnswerTop: {
      pt: {
        question: 'O Nectar 5 funciona em qualquer DAW?',
        answer: 'Quase tudo sim, mas o Moments não. A iZotope lista estes hosts ARA: Logic Pro (com Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro e REAPER (VST3).',
        bullets: [
          'A edição completa custa $249 e a Elements, $55.',
          'A Elements não inclui o Moments.',
          'Há um teste de 10 dias.',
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
        label: 'O que é o iZotope Nectar 5?',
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
            text: 'O iZotope Nectar 5 é um pacote de plug-ins que ajusta e edita uma voz gravada dentro do seu programa de música ou vídeo.',
          },
          {
            type: 'plain-terms',
            text: 'Você o coloca na faixa de voz, toca a gravação e ele sugere ajustes que podem ser mudados.',
          },
        ],
        items: [
          'Versão 5.0.0, de 23 de novembro de 2026; não cabe aviso de projeto parado.',
          'Assistente: a iZotope diz que o Vocal Assistant analisa o som e monta a cadeia; a FAQ fala em assistência com IA.',
          'Porém: o Moments não está no Ableton Live, no FL Studio nem em Macs Intel.',
          'Preço: $249 à vista ou pela assinatura iZotope Pro por $25 ao mês.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas páginas de produto, notas de versão, manual e textos legais da iZotope, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o iZotope Nectar 5, portanto não avalia qualidade de som nem desempenho.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o iZotope Nectar 5?',
        content: [
          '**O Nectar é o channel strip da iZotope para vozes: afinação, compressão, de-esser, EQ, reverb, delay, harmonias e mais em um plug-in.** O Nectar 5 acrescenta o Moments, o Serial Compressor, o Vocal Stabilizer e uma página Overview. A edição completa tem 12 módulos completos, 2 minimódulos e 14 plug-ins avulsos.',
          'A iZotope pertence à [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) desde julho de 2026; antes fazia parte da Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A edição completa custa $249 e a Elements, $55.** Há um teste de 10 dias.',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            Item: 'Preço',
            Detalhes: '$249 (Nectar 5); $55 (Nectar 5 Elements); iZotope Plus $15 ou Pro $25 por mês',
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
          '**Sistema:** macOS Sequoia 15.8, Tahoe 26.7 ou Golden Gate 27.2; Windows 10 22H2 ou Windows 11 (26H2 na página do produto, 24H2 nas notas de versão).',
          '**Formatos:** AU, AAX e VST3, apenas 64 bits; os formatos ARA servem ao Moments.',
          '**Hosts do Moments:** nem Ableton Live nem FL Studio, e não em Macs Intel; no Logic Pro consta com Rosetta.',
          '**Edição:** a Elements tem o assistente e os controles básicos, sem Moments, Breath Control nem plug-ins avulsos.',
          '**Transcrição:** a iZotope avisa que em alguns idiomas é preciso corrigir mais palavras; o próprio tutorial mostra um erro corrigido à mão.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'O que o fabricante documenta',
        items: [
          '**Vocal Assistant.** Cadeia em um clique ou Custom Flow com estilo, extensão, tom, intensidade, espaço e referência a cappella.',
          '**Moments.** Mostra a letra na linha do tempo e aplica throws, delays, dobras, harmonias ou mudanças de altura a palavras escolhidas.',
          '**Pitch.** Correção em tempo real, com Melodyne essential para afinação offline.',
          '**Auto-Level e Vocal Unmask.** Nivelamento antes do processamento e espaço para a voz na base.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Processamento local e dados',
        content: [
          '**O iZotope Nectar 5 é um software instalado que roda dentro dos programas de áudio do seu próprio computador; nenhuma das páginas lidas descreve o envio do seu áudio para processamento.** A [página de consentimento de análises](https://izotope.com/pages/analytics-opt-in) da iZotope diz: "We do not collect, listen to, or upload your audio files or samples." Ela lista, porém, dados do sistema, registros de falhas e uso de recursos, e informa que "Usage Data" pode ser desligado nas preferências do Product Portal. A página ainda cita a Native Instruments USA como empresa.',
          'A [política de privacidade](https://izotope.com/policies/privacy-policy), em vigor desde 1º de dezembro de 2026, aponta como controladora a Artel Software, Inc., empresa da Flórida que opera a marca iZotope. Ela também cita conteúdo de áudio que os usuários enviam ou transmitem pelos seus "Services", que, segundo a política, pode ser usado em pesquisa e desenvolvimento. Não esclarece se isso abrange o áudio tratado dentro dos plug-ins; consulte a iZotope antes de trabalhar com material confidencial.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Produtores de voz com host ARA** que querem efeitos por palavra sem desenhar automação.',
          '**Quem grava em casa** e se contenta com uma cadeia inicial e a Elements.',
          '**Quem quer ferramentas vocais dentro da DAW**; com gravações confidenciais, pergunte antes onde o Moments transcreve.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**A qualidade das cadeias sugeridas.** A PromptQuorum não processou áudio no Nectar.',
          '**Onde o Moments transcreve.** As páginas lidas dizem que ele trabalha na linha do tempo da DAW, mas não se o reconhecimento roda no computador.',
          '**Uso offline e carga da máquina.** As páginas lidas não informam mínimo de RAM ou CPU.',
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
            Ferramenta: '[iZotope Neoverb](/pt/power-local-llm/izotope-neoverb-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago, proprietário',
            'Diferença principal': 'Plug-in de reverb com assistente',
          },
          {
            Ferramenta: '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App grátis só para separar stems',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada ferramenta; nenhuma foi testada em comparação com o iZotope Nectar 5.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais idiomas o Moments transcreve?',
            a: 'A iZotope fala em dezenas e diz que funciona melhor em inglês, espanhol, português, italiano, alemão, russo, japonês, francês, polonês, turco, holandês e indonésio.',
          },
          {
            q: 'Dá para atualizar do Nectar 4?',
            a: 'Sim. Segundo a iZotope, donos do Nectar 4 ou anterior, inclusive Elements, veem um preço de fidelidade ao entrar na conta.',
          },
          {
            q: 'Os módulos podem ser usados separadamente?',
            a: 'Na edição completa, sim: 14 plug-ins avulsos carregam à parte na DAW.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Nectar 5 serve a quem mixa vozes em uma DAW compatível e quer assistente e efeitos por palavra num só pacote. Confira antes o host e o Mac: sem host ARA, ou em um Mac Intel, a principal novidade fica de fora. A PromptQuorum não testou o resultado sonoro.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — página do produto, lida em 25 de dezembro de 2026.',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — notas de versão: números e datas.',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — manual do usuário.',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[Textos legais da iZotope](https://izotope.com/policies/privacy-policy) — política de privacidade, página de análises e contrato de licença. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — notícia sobre a aquisição pela Boris FX, julho de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[iZotope RX](/pt/power-local-llm/izotope-rx-review) — Reparo de áudio: editor e plug-ins',
          '[iZotope Neoverb](/pt/power-local-llm/izotope-neoverb-review) — Plug-in de reverb com assistente',
          '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — App grátis só para separar stems',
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
    title: 'مراجعة iZotope Nectar 5: مساعد الصوت وميزة Moments',
    seoTitle: 'iZotope Nectar 5: ميزة Moments تتطلب DAW تدعم ARA',
    intro: 'iZotope Nectar 5 إضافة مدفوعة لإنتاج الغناء على Mac وWindows. يبني مساعدها سلسلة معالجة للصوت من تسجيلك، وتضيف النسخة الكاملة ميزة Moments لتأثيرات تعتمد على كلمات الأغنية. تاريخ الإصدار 5.0.0 هو 23 نوفمبر 2026.',
    metaDescription: 'يضيف iZotope Nectar 5 تأثيرات على مستوى الكلمة، لكن Moments تحتاج مضيفًا يدعم ARA ولا تعمل على Mac بمعالج Intel. الأسعار والمتطلبات.',
    twitterDescription: 'Nectar 5: ماذا يفعل المساعد وMoments، وأي البرامج وأجهزة Mac غير مدعومة، وكم سعر النسختين.',
    audience: 'المغنون والمنتجون وصناع البودكاست الراغبون في معرفة ما إذا كان Nectar 5 يعمل محليًا ضمن سير عملهم وأي نسخة تناسبهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar مراجعة',
    targetKeywords: [
      'izotope nectar مراجعة',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5 إضافة صوتية تُثبَّت على حاسوبك، ويحلل مساعدها التسجيل ويبني سلسلة معالجة.** **أما الميزة الأبرز Moments فتتطلب DAW تدعم ARA ولا تتوفر على أجهزة Mac بمعالج Intel.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Nectar 5 في كل برامج DAW؟',
        answer: 'معظمه نعم، أما Moments فلا. تذكر iZotope مضيفات ARA التالية: Logic Pro (عبر Rosetta) وPro Tools وCubase وNuendo وFender Studio Pro وREAPER (VST3).',
        bullets: [
          'النسخة الكاملة بسعر $249 ونسخة Elements بسعر $55.',
          'نسخة Elements لا تتضمن Moments.',
          'تتوفر تجربة لمدة 10 أيام.',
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
        label: 'ما هو iZotope Nectar 5؟',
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
            text: 'iZotope Nectar 5 حزمة إضافات تضبط الصوت الغنائي المسجل وتحرره داخل برنامج الموسيقى أو الفيديو.',
          },
          {
            type: 'plain-terms',
            text: 'تضعها على مسار الصوت وتشغّل التسجيل فتقترح إعدادات يمكنك تعديلها بنفسك.',
          },
        ],
        items: [
          'الإصدار 5.0.0 بتاريخ 23 نوفمبر 2026، فلا ينطبق تحذير البرامج المتوقفة.',
          'المساعد: تقول iZotope إن Vocal Assistant يحلل الصوت ويبني السلسلة، وتصف الأسئلة الشائعة المساعدة بأنها مدعومة بالذكاء الاصطناعي.',
          'القيد: لا تتوفر Moments في Ableton Live وFL Studio ولا على Mac بمعالج Intel.',
          'السعر: $249 دفعة واحدة أو عبر اشتراك iZotope Pro مقابل $25 شهريًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحات المنتج وملاحظات الإصدار ودليل المستخدم والصفحات القانونية لدى iZotope، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum برنامج iZotope Nectar 5 ولم تختبره، لذلك لا تقيّم جودة الصوت ولا الأداء.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو iZotope Nectar 5؟',
        content: [
          '**Nectar هو شريط القناة الصوتية من iZotope: ضبط النغمة والضغط وإزالة الصفير والمعادل والصدى والتأخير والتناغمات وغيرها في إضافة واحدة.** يضيف Nectar 5 ميزة Moments وSerial Compressor وVocal Stabilizer وصفحة Overview. وتضم النسخة الكاملة 12 وحدة كاملة ووحدتين مصغرتين و14 إضافة منفصلة.',
          'تتبع iZotope شركة [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) منذ يوليو 2026، وكانت قبل ذلك جزءًا من Native Instruments.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**النسخة الكاملة بسعر $249 ونسخة Elements بسعر $55.** تتوفر تجربة لمدة 10 أيام.',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': '$249 (Nectar 5)، $55 (Nectar 5 Elements)، iZotope Plus بـ $15 أو Pro بـ $25 شهريًا',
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
          '**نظام التشغيل:** macOS Sequoia 15.8 أو Tahoe 26.7 أو Golden Gate 27.2؛ وWindows 10 22H2 أو Windows 11 (تذكر صفحة المنتج 26H2 وملاحظات الإصدار 24H2).',
          '**الصيغ:** AU وAAX وVST3 بمعمارية 64 بت فقط؛ وصيغ ARA مخصصة لـ Moments.',
          '**مضيفات Moments:** لا Ableton Live ولا FL Studio، ولا أجهزة Mac بمعالج Intel؛ وفي Logic Pro يُذكر Rosetta.',
          '**النسخة:** تضم Elements المساعد والتحكمات الأساسية دون Moments أو Breath Control أو الإضافات المنفصلة.',
          '**النسخ النصي:** تنبّه iZotope إلى أن بعض اللغات تحتاج تصحيحًا أكثر، ويعرض شرحها الرسمي كلمة أُسيء التعرف عليها وصُححت يدويًا.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما توثقه الشركة',
        items: [
          '**Vocal Assistant.** سلسلة بنقرة واحدة أو Custom Flow يحدد الأسلوب والطبقة والمقام والشدة والمساحة ومرجعًا صوتيًا.',
          '**Moments.** تعرض كلمات الغناء على الخط الزمني وتطبق التأثيرات أو المضاعفة أو التناغم أو تغيير النغمة على كلمات محددة.',
          '**Pitch.** تصحيح لحظي، مع Melodyne essential للتحرير دون تشغيل لحظي.',
          '**Auto-Level وVocal Unmask.** تسوية المستوى قبل المعالجة وإفساح مكان للصوت داخل الموسيقى.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'المعالجة المحلية والبيانات',
        content: [
          '**iZotope Nectar 5 برنامج يُثبَّت ويعمل داخل برامج الصوت على حاسوبك؛ ولا تصف أي من الصفحات المقروءة رفع صوتك لمعالجته.** تقول [صفحة الموافقة على التحليلات](https://izotope.com/pages/analytics-opt-in) لدى iZotope: "We do not collect, listen to, or upload your audio files or samples." لكنها تذكر بيانات النظام وسجلات الأعطال واستخدام المزايا، وتفيد بإمكانية إيقاف "Usage Data" من تفضيلات Product Portal. ولا تزال الصفحة تذكر Native Instruments USA بوصفها الشركة.',
          'تذكر [سياسة الخصوصية](https://izotope.com/policies/privacy-policy) السارية منذ 1 ديسمبر 2026 أن الجهة المتحكمة هي Artel Software, Inc.، وهي شركة في ولاية فلوريدا تدير علامة iZotope. وتورد أيضًا المحتوى الصوتي الذي يرفعه المستخدمون أو يرسلونه عبر "Services"، وتقول إنه قد يُستخدم في البحث والتطوير. ولا توضح ما إذا كان ذلك يشمل الصوت المعالَج داخل الإضافات، لذا اسأل iZotope قبل العمل على مواد سرية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**منتجو الغناء على مضيف يدعم ARA** ممن يريدون تأثيرات للكلمات دون رسم الأتمتة.',
          '**من يسجل في المنزل** ويكتفي بسلسلة أولية ونسخة Elements.',
          '**من يريد أدوات الغناء داخل برنامج DAW**؛ وإن كانت التسجيلات سرية فليسأل أولًا أين تُجري Moments النسخ النصي.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة السلاسل المقترحة.** لم تعالج PromptQuorum أي صوت عبر Nectar.',
          '**مكان النسخ النصي.** تذكر الصفحات أن Moments تعمل على الخط الزمني للبرنامج دون أن تحدد إن كان التعرف يجري على الجهاز.',
          '**العمل دون اتصال وحمل الجهاز.** لا تذكر الصفحات المقروءة حدًا أدنى للذاكرة أو المعالج.',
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
            'الأداة': '[iZotope Neoverb](/ar/power-local-llm/izotope-neoverb-review)',
            'المنصات': 'Mac, Windows',
            'السعر / الترخيص': 'مدفوع ومغلق المصدر',
            'الفرق الرئيسي': 'إضافة صدى مع مساعد إعداد',
          },
          {
            'الأداة': '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق مجاني لفصل المسارات فقط',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات في صفحة كل أداة؛ لم تُختبر أي منها مقارنةً بـ iZotope Nectar 5.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما اللغات التي تنسخها Moments؟',
            a: 'تقول iZotope إنها العشرات، وأفضل النتائج مع الإنجليزية والإسبانية والبرتغالية والإيطالية والألمانية والروسية واليابانية والفرنسية والبولندية والتركية والهولندية والإندونيسية.',
          },
          {
            q: 'هل يمكن الترقية من Nectar 4؟',
            a: 'نعم. وفق iZotope يرى مالكو Nectar 4 والإصدارات الأقدم، ومنها Elements، سعر ولاء بعد تسجيل الدخول.',
          },
          {
            q: 'هل تُستخدم الوحدات منفصلة؟',
            a: 'في النسخة الكاملة نعم: 14 إضافة منفصلة تُحمّل وحدها في DAW.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Nectar 5 من يمزج الغناء في برنامج مدعوم ويريد المساعد وتأثيرات الكلمات في حزمة واحدة. تحقق أولًا من المضيف وجهاز Mac: فبلا مضيف يدعم ARA، أو على Mac بمعالج Intel، تغيب الميزة الجديدة الأبرز. لم تختبر PromptQuorum جودة الصوت الناتج.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — ملاحظات الإصدار: الأرقام والتواريخ.',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — دليل المستخدم.',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[الصفحات القانونية لدى iZotope](https://izotope.com/policies/privacy-policy) — سياسة الخصوصية وصفحة التحليلات واتفاقية الترخيص. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — تقرير عن استحواذ Boris FX، يوليو 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[iZotope RX](/ar/power-local-llm/izotope-rx-review) — محرر وإضافات لإصلاح الصوت',
          '[iZotope Neoverb](/ar/power-local-llm/izotope-neoverb-review) — إضافة صدى مع مساعد إعداد',
          '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — تطبيق مجاني لفصل المسارات فقط',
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
    title: 'iZotope Nectar 5 评测：人声助手与 Moments',
    seoTitle: 'Nectar 5 评测：Moments 需 ARA 宿主',
    intro: 'iZotope Nectar 5 是面向 Mac 和 Windows 的付费人声制作插件。它的助手根据你的录音搭建人声处理链，完整版还提供按歌词添加效果的 Moments。版本 5.0.0 的日期为 2026年11月23日。',
    metaDescription: 'iZotope Nectar 5 新增逐词人声效果，但 Moments 需要支持 ARA 的宿主，且不支持 Intel Mac。本文整理版本差异、价格、系统要求以及数据处理方式。',
    twitterDescription: 'Nectar 5：人声助手与 Moments 的功能、不受支持的宿主和 Mac，以及两个版本的价格。',
    audience: '想了解 Nectar 5 能否在本机完成其工作流程、应选哪个版本的歌手、制作人和播客创作者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar 评测',
    targetKeywords: [
      'izotope nectar 评测',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar 本地 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5 是安装在电脑上的人声插件，助手会分析录音并搭建处理链。** **主打功能 Moments 需要支持 ARA 的 DAW，且不支持 Intel Mac。**',
    quickAnswerTop: {
      zh: {
        question: 'Nectar 5 在所有 DAW 中都能用吗？',
        answer: '大部分可以，但 Moments 不行。iZotope 列出的 ARA 宿主为 Logic Pro（Rosetta 模式）、Pro Tools、Cubase、Nuendo、Fender Studio Pro 和 REAPER（VST3）。',
        bullets: [
          '完整版 $249，Elements 版 $55。',
          'Elements 版不含 Moments。',
          '提供 10 天试用。',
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
        label: 'iZotope Nectar 5 是什么？',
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
            text: 'iZotope Nectar 5 是在音乐或视频软件中对人声录音进行设置和编辑的插件套装。',
          },
          {
            type: 'plain-terms',
            text: '把它挂在人声轨上播放录音，它会给出设置建议，你可以再自行修改。',
          },
        ],
        items: [
          '版本 5.0.0，日期 2026年11月23日，不适用停更警告。',
          '助手：iZotope 称 Vocal Assistant 会分析声音并搭建处理链，常见问题中称其为 AI 辅助。',
          '短板：Ableton Live、FL Studio 和 Intel Mac 无法使用 Moments。',
          '价格：买断 $249，或订阅 iZotope Pro（每月 $25）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据 2026年12月25日查阅的 iZotope 产品页、版本说明、用户手册和法律条款页面。PromptQuorum 未安装或测试 iZotope Nectar 5，因此不评价音质与性能。',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Nectar 5 是什么？',
        content: [
          '**Nectar 是 iZotope 的人声通道条，把音高修正、压缩、去齿音、均衡、混响、延迟、和声等集中在一个插件里。** Nectar 5 新增 Moments、Serial Compressor、Vocal Stabilizer 和 Overview 页面。完整版包含 12 个完整模块、2 个迷你模块和 14 个独立插件。',
          'iZotope 自 2026年7月起归属 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope)，此前是 Native Instruments 的一部分。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**完整版 $249，Elements 版 $55。** 提供 10 天试用。',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            '项目': '价格',
            '说明': '$249（Nectar 5）；$55（Nectar 5 Elements）；iZotope Plus 每月 $15 或 Pro 每月 $25',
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
          '**操作系统：**macOS Sequoia 15.8、Tahoe 26.7 或 Golden Gate 27.2；Windows 10 22H2 或 Windows 11（产品页写 26H2，版本说明写 24H2）。',
          '**格式：**AU、AAX、VST3，仅 64 位；ARA 格式供 Moments 使用。',
          '**Moments 支持范围：**不支持 Ableton Live 和 FL Studio，也不支持 Intel Mac；Logic Pro 中标注需 Rosetta。',
          '**版本差异：**Elements 只有助手和基本控制，没有 Moments、Breath Control 和独立插件。',
          '**转写：**iZotope 表示部分语言需要更多修正；官方教程中也手动改正了一个识别错误的词。',
        ],
      },
      features: {
        id: 'key-features',
        title: '厂商公开说明的功能',
        items: [
          '**Vocal Assistant。**一键生成处理链，或用 Custom Flow 指定风格、声区、调性、强度、空间和清唱参考。',
          '**Moments。**在时间线上显示歌词，对选定词语添加甩尾、延迟、叠唱、和声或音高变化。',
          '**Pitch。**实时修音，另附用于离线修音的 Melodyne essential。',
          '**Auto-Level 与 Vocal Unmask。**处理前自动调整电平，并在伴奏中为人声让出空间。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '本地处理与数据',
        content: [
          '**iZotope Nectar 5 是安装在本机、在你自己电脑的音频软件中运行的程序；查阅过的页面都没有提到需要上传音频才能处理。** iZotope 的[分析数据选择页面](https://izotope.com/pages/analytics-opt-in)写明："We do not collect, listen to, or upload your audio files or samples." 但该页面也列出会收集系统信息、崩溃日志和功能使用情况，并说明可在 Product Portal 偏好设置中关闭 "Usage Data"。该页面仍以 Native Instruments USA 作为公司名称。',
          '自 2026年12月1日起生效的[隐私政策](https://izotope.com/policies/privacy-policy)指明数据控制者为运营 iZotope 品牌的佛罗里达州公司 Artel Software, Inc.。政策还提到用户通过其 "Services" 上传或传输的音频内容，并称可用于研发。政策没有说明这是否包括在插件内处理的音频，因此处理保密素材前请先向 iZotope 确认。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**使用 ARA 宿主的人声制作人**，想逐词加效果又不愿画自动化。',
          '**家庭录音用户**，一个起始处理链加 Elements 即可。',
          '**想在 DAW 内直接处理人声的人。**若录音涉密，请先确认 Moments 在哪里转写。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**建议处理链的音质。**PromptQuorum 未用 Nectar 处理任何音频。',
          '**Moments 在哪里转写。**所读页面称它在 DAW 时间线上工作，但未说明识别是否在本机运行。',
          '**离线使用与系统占用。**所读页面没有给出内存或处理器最低要求。',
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
            '工具': '[iZotope Neoverb](/zh/power-local-llm/izotope-neoverb-review)',
            '平台': 'Mac, Windows',
            '价格 / 许可': '付费、闭源',
            '主要区别': '带设置助手的混响插件',
          },
          {
            '工具': '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '只做音轨分离的免费应用',
          },
        ],
        note: '价格、许可与平台请以各工具页面为准；本文未将它们与 iZotope Nectar 5 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Moments 支持转写哪些语言？',
            a: 'iZotope 称支持数十种，其中英语、西班牙语、葡萄牙语、意大利语、德语、俄语、日语、法语、波兰语、土耳其语、荷兰语和印尼语效果最好。',
          },
          {
            q: '可以从 Nectar 4 升级吗？',
            a: '可以。iZotope 称 Nectar 4 及更早版本（含 Elements）用户登录后可看到忠诚价。',
          },
          {
            q: '模块能单独使用吗？',
            a: '完整版可以：14 个独立插件能在 DAW 中单独加载。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Nectar 5 适合在受支持的 DAW 中混人声、希望一套工具同时提供助手和逐词效果的用户。购买前请先确认宿主和 Mac：没有支持 ARA 的宿主，或使用 Intel Mac，就用不了主打新功能。实际音质 PromptQuorum 未作测试。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — 产品页面，查阅于 2026年12月25日。',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — 版本说明：版本号与日期。',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — 用户手册。',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[iZotope 法律条款页面](https://izotope.com/policies/privacy-policy) — 隐私政策、分析数据页面与许可协议。 [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — 关于 Boris FX 收购的报道，2026年7月。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[iZotope RX](/zh/power-local-llm/izotope-rx-review) — 音频修复编辑器与插件',
          '[iZotope Neoverb](/zh/power-local-llm/izotope-neoverb-review) — 带设置助手的混响插件',
          '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) — 只做音轨分离的免费应用',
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
    title: 'iZotope Nectar 5 리뷰: 보컬 어시스턴트와 Moments',
    seoTitle: 'iZotope Nectar 5: Moments는 ARA DAW 필요',
    intro: 'iZotope Nectar 5는 Mac과 Windows용 유료 보컬 프로덕션 플러그인입니다. 어시스턴트가 녹음에 맞춰 보컬 체인을 구성하고, 정식판에는 가사 기반 효과 도구 Moments가 있습니다. 버전 5.0.0의 날짜는 2026년 11월 23일입니다.',
    metaDescription: 'Nectar 5는 단어 단위 보컬 효과를 추가했지만 Moments는 ARA 호스트가 필요하고 Intel Mac에서는 쓸 수 없습니다. 에디션, 가격, 요구 사항과 데이터 처리.',
    twitterDescription: 'Nectar 5: 보컬 어시스턴트와 Moments의 기능, 지원하지 않는 호스트와 Mac, 두 에디션의 가격.',
    audience: 'Nectar 5가 내 작업 환경에서 로컬로 동작하는지, 어떤 에디션을 고를지 알고 싶은 보컬리스트, 프로듀서, 팟캐스터.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'iZotope Nectar 리뷰',
    targetKeywords: [
      'izotope nectar 리뷰',
      'izotope nectar 5',
      'izotope nectar mac',
      'izotope nectar windows',
      'izotope nectar 로컬 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Nectar 5는 컴퓨터에 설치하는 보컬 플러그인으로, 어시스턴트가 녹음을 분석해 처리 체인을 만듭니다.** **핵심 신기능 Moments는 ARA 지원 DAW가 필요하며 Intel Mac에서는 사용할 수 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Nectar 5는 모든 DAW에서 작동하나요?',
        answer: '대부분은 되지만 Moments는 아닙니다. iZotope가 밝힌 ARA 호스트는 Logic Pro(Rosetta), Pro Tools, Cubase, Nuendo, Fender Studio Pro, REAPER(VST3)입니다.',
        bullets: [
          '정식판은 $249, Elements는 $55입니다.',
          'Elements에는 Moments가 없습니다.',
          '10일 체험판이 있습니다.',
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
        label: 'iZotope Nectar 5란?',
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
            text: 'iZotope Nectar 5는 음악·영상 소프트웨어 안에서 녹음한 보컬을 설정하고 편집하는 플러그인 모음입니다.',
          },
          {
            type: 'plain-terms',
            text: '보컬 트랙에 걸고 녹음을 재생하면 설정을 제안하고, 이후 직접 바꿀 수 있습니다.',
          },
        ],
        items: [
          '버전 5.0.0, 2026년 11월 23일자이므로 방치 경고 대상이 아닙니다.',
          '어시스턴트: iZotope는 Vocal Assistant가 소리를 분석해 체인을 만든다고 하며, FAQ는 AI 기반 지원이라고 설명합니다.',
          '제약: Ableton Live, FL Studio, Intel Mac에서는 Moments를 쓸 수 없습니다.',
          '가격: $249 일시 구매 또는 iZotope Pro 구독 월 $25.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 확인한 iZotope 제품 페이지, 릴리스 노트, 사용 설명서, 법적 고지를 바탕으로 합니다. PromptQuorum은 iZotope Nectar 5을(를) 설치하거나 테스트하지 않았으므로 음질과 성능은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is',
        title: 'iZotope Nectar 5란?',
        content: [
          '**Nectar는 iZotope의 보컬용 채널 스트립으로, 음정 보정, 컴프레서, 디에서, EQ, 리버브, 딜레이, 화음 등을 하나의 플러그인에 담았습니다.** Nectar 5에는 Moments, Serial Compressor, Vocal Stabilizer, Overview 페이지가 추가됐습니다. 정식판은 정규 모듈 12개, 미니 모듈 2개, 개별 플러그인 14개를 제공합니다.',
          'iZotope는 2026년 7월부터 [Boris FX](https://www.mixonline.com/business/boris-fx-acquires-izotope) 소속이며, 그전에는 Native Instruments의 일부였습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**정식판은 $249, Elements는 $55입니다.** 10일 체험판이 있습니다.',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[izotope.com](https://izotope.com/products/nectar)',
          },
          {
            '항목': '가격',
            '내용': '$249(Nectar 5), $55(Nectar 5 Elements), iZotope Plus 월 $15 또는 Pro 월 $25',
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
          '**운영체제:** macOS Sequoia 15.8, Tahoe 26.7, Golden Gate 27.2. Windows 10 22H2 또는 Windows 11(제품 페이지는 26H2, 릴리스 노트는 24H2).',
          '**형식:** AU, AAX, VST3, 64비트 전용. ARA 형식은 Moments용입니다.',
          '**Moments 지원:** Ableton Live와 FL Studio는 미지원이며 Intel Mac도 제외됩니다. Logic Pro는 Rosetta로 표기돼 있습니다.',
          '**에디션:** Elements는 어시스턴트와 기본 조작만 있고 Moments, Breath Control, 개별 플러그인은 없습니다.',
          '**전사:** iZotope는 일부 언어에서 수정이 더 필요할 수 있다고 하며, 공식 해설에서도 잘못 인식한 단어를 직접 고칩니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '제조사가 문서화한 기능',
        items: [
          '**Vocal Assistant.** 한 번의 클릭으로 체인을 만들거나 Custom Flow에서 스타일, 음역, 조성, 강도, 공간, 아카펠라 참고 음원을 지정합니다.',
          '**Moments.** 타임라인에 가사를 표시하고 고른 단어에 스로, 딜레이, 더블링, 화음, 음높이 변화를 적용합니다.',
          '**Pitch.** 실시간 보정과 오프라인 편집용 Melodyne essential.',
          '**Auto-Level과 Vocal Unmask.** 처리 전 레벨 조정과 반주 속에서 보컬 자리를 만드는 기능.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '로컬 처리와 데이터',
        content: [
          '**iZotope Nectar 5은(는) 내 컴퓨터의 오디오 프로그램 안에서 실행되는 설치형 소프트웨어이며, 확인한 페이지 어디에도 처리를 위해 오디오를 업로드한다는 설명은 없습니다.** iZotope의 [분석 데이터 동의 페이지](https://izotope.com/pages/analytics-opt-in)에는 "We do not collect, listen to, or upload your audio files or samples."라고 되어 있습니다. 다만 시스템 정보, 충돌 로그, 기능 사용 내역은 수집 항목으로 나열되며 Product Portal 환경설정에서 "Usage Data"를 끌 수 있다고 합니다. 이 페이지는 여전히 회사명을 Native Instruments USA로 적고 있습니다.',
          '2026년 12월 1일 시행 [개인정보 처리방침](https://izotope.com/policies/privacy-policy)은 iZotope 브랜드를 운영하는 플로리다 기업 Artel Software, Inc.를 개인정보 관리 주체로 명시합니다. 또한 이용자가 "Services"를 통해 업로드하거나 전송하는 오디오 콘텐츠를 언급하며 연구개발에 사용할 수 있다고 합니다. 플러그인 안에서 처리하는 오디오가 포함되는지는 밝히지 않으므로, 기밀 자료를 다루기 전에 iZotope에 문의하세요.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**ARA 호스트를 쓰는 보컬 프로듀서**로 오토메이션 없이 단어 효과를 원하는 사람.',
          '**홈 레코딩 사용자**로 시작 체인과 Elements면 충분한 사람.',
          '**보컬 도구를 DAW 안에서 쓰고 싶은 사람.** 기밀 녹음이라면 Moments의 전사가 어디에서 실행되는지 먼저 확인하세요.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**제안되는 체인의 음질.** PromptQuorum은 Nectar로 오디오를 처리하지 않았습니다.',
          '**Moments 전사의 실행 위치.** 확인한 페이지는 DAW 타임라인에서 작동한다고만 하고, 인식이 기기에서 실행되는지는 밝히지 않습니다.',
          '**오프라인 사용과 시스템 부하.** 확인한 페이지에는 RAM·CPU 최소 사양이 없습니다.',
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
            '도구': '[iZotope Neoverb](/ko/power-local-llm/izotope-neoverb-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료, 비공개 소스',
            '주요 차이': '설정 어시스턴트가 있는 리버브 플러그인',
          },
          {
            '도구': '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '스템 분리만 하는 무료 앱',
          },
        ],
        note: '가격, 라이선스, 지원 플랫폼은 각 도구의 페이지에서 확인하세요. 어느 것도 iZotope Nectar 5과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Moments는 어떤 언어를 전사하나요?',
            a: 'iZotope는 수십 개 언어를 지원하며 영어, 스페인어, 포르투갈어, 이탈리아어, 독일어, 러시아어, 일본어, 프랑스어, 폴란드어, 튀르키예어, 네덜란드어, 인도네시아어에서 가장 잘 작동한다고 합니다.',
          },
          {
            q: 'Nectar 4에서 업그레이드할 수 있나요?',
            a: '네. iZotope에 따르면 Elements를 포함한 Nectar 4 이하 보유자는 로그인하면 우대 가격을 볼 수 있습니다.',
          },
          {
            q: '모듈을 따로 쓸 수 있나요?',
            a: '정식판은 개별 플러그인 14개를 DAW에 따로 불러올 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Nectar 5는 지원 DAW에서 보컬을 믹스하며 어시스턴트와 단어 효과를 한 번에 원하는 사람에게 맞습니다. 먼저 호스트와 Mac을 확인하세요. ARA 호스트가 없거나 Intel Mac이면 핵심 신기능이 빠집니다. 실제 음질은 PromptQuorum이 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Nectar](https://izotope.com/products/nectar) — 제품 페이지, 2026년 12월 25일 확인.',
          '[Nectar](https://www.izotope.com/pages/release-notes/nectar) — 릴리스 노트: 버전과 날짜.',
          '[Nectar 5](https://docs.izotope.com/nectar5/docs/) — 사용 설명서.',
          '[Nectar 5 Moments](https://izotope.com/community/blog/text-based-vocal-effects)',
          '[iZotope 법적 고지](https://izotope.com/policies/privacy-policy) — 개인정보 처리방침, 분석 데이터 페이지, 라이선스 계약. [Analytics](https://izotope.com/pages/analytics-opt-in), [EULA](https://izotope.com/pages/software-license-agreement).',
          '[Mixonline](https://www.mixonline.com/business/boris-fx-acquires-izotope) — Boris FX 인수 보도, 2026년 7월.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[iZotope RX](/ko/power-local-llm/izotope-rx-review) — 오디오 복원 편집기와 플러그인',
          '[iZotope Neoverb](/ko/power-local-llm/izotope-neoverb-review) — 설정 어시스턴트가 있는 리버브 플러그인',
          '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review) — 스템 분리만 하는 무료 앱',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
