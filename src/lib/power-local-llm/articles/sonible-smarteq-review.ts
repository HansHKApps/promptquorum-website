// sonible smart:EQ 4 Review: intelligent equalizer plug-in (sonible GmbH)
// Slug: sonible-smarteq-review
// Sources (all read 2026-12-25, no hands-on testing): sonible.com/products/smarteq4 (features, FAQ, specs, changelog 1.0.0 to 1.2.0, prices in EUR),
// sonible.com/blog/plugins-with-ai (maker on machine learning; written about smart:EQ 3), sonible.com/blog/everything-new-smarteq4, sonible.com/impressum.
// help.sonible.com (manual) answered 403 and was not read. No sonible page read states in words that the analysis works offline.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://www.sonible.com/products/smarteq4/',
    nugget: {"angle": "AI-powered equalizer plug-in for Mac and Windows", "fact": "smart:EQ 4 is sonible's AI-powered equalizer plug-in for Mac and Windows.", "sourceUrl": "https://www.sonible.com/products/smarteq4/", "readDate": "2026-12-25"},
    title: 'smart:EQ 4 Review: AI Equalizer Plug-In, Mac and Windows',
    seoTitle: 'smart:EQ 4 Review: AI Equalizer Plug-In, Mac and Windows',
    intro: 'smart:EQ 4 is a paid, closed-source equalizer plug-in from [sonible](https://www.sonible.com/products/smarteq4/) in Graz, Austria. It runs inside your audio software on Mac or Windows and analyses a signal to build a filter curve for a target profile. The latest version is 1.2.0, dated 28 October 2026. This review is based on sonible’s own pages, read on 25 December 2026; PromptQuorum has not installed or tested the plug-in.',
    metaDescription: 'smart:EQ 4 is sonible\'s AI-powered equalizer plug-in for Mac and Windows. Formats, system requirements, price and licensing explained.',
    twitterDescription: 'smart:EQ 4 is sonible\'s AI-powered equalizer plug-in for Mac and Windows. Formats, system requirements, price and licensing explained.',
    audience: 'Home and project studio users who want to know whether smart:EQ 4 runs in their DAW and what it costs before starting the trial.',
    readTime: '4 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 review',
    targetKeywords: [
      'smart:EQ 4 review',
      'sonible smart:EQ 4',
      'smart eq 4 plugin',
      'intelligent equalizer plugin',
      'ai eq plugin',
      'smart eq sandboxing',
      'local ai mixing plugin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4 is sonible’s AI-powered equalizer plug-in for Mac and Windows.** **Check your DAW first: sonible says the plug-in will not work in fully sandboxed DAWs, because its instances communicate through shared processes.**',
    quickAnswerTop: {
      en: {
        question: 'Will smart:EQ 4 run in every DAW?',
        answer: 'No. sonible’s FAQ says it will not work, for now, in fully sandboxed DAWs. It also says you cannot mix plug-in types, such as AU and VST3, inside one group.',
        bullets: [
          'Formats: VST, VST3, AU and AAX on Mac; VST, VST3 and AAX on Windows.',
          'Price shown on 25 December 2026: 79 € on sale, 129 € list.',
          'Licensing is machine-based or through iLok.',
          'Minimum: Windows 10 64-bit or macOS 10.14, 4 GB of RAM.',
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
        label: 'Before You Install smart:EQ 4',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is smart:EQ 4?',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Data and Privacy',
        anchor: 'privacy',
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
            text: 'smart:EQ 4 is a commercial equalizer that listens to a track for a few seconds and proposes a filter curve you can then edit.',
          },
          {
            type: 'plain-terms',
            text: 'You pick a profile such as vocals or drums, play the track, and the plug-in suggests how to balance its frequencies.',
          },
        ],
        items: [
          'Maintenance: version 1.2.0 is dated 28 October 2026; the previous one, 1.1.1, is dated 11 September 2025.',
          'Analysis: the learning time is at least six seconds of active audio and can be set longer.',
          'Mix view: up to ten instances form a group with front, middle and back layers to reduce masking.',
          'Cost: paid and closed source, with a sale price on the day it was read.',
          'Maker: sonible GmbH, Graz, Austria.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or listened to smart:EQ 4. Sound quality and the accuracy of its curves are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install smart:EQ 4',
        content: '**Check your DAW, your plug-in format and the licence method before you install.**',
        items: [
          'Not said at the top of the page: smart:EQ 4 will not work in fully sandboxed DAWs, per sonible’s [FAQ](https://www.sonible.com/products/smarteq4/).',
          'Known limit: all members of a group must use the same plug-in type.',
          'Licence: machine-based or iLok authorization; version 1.2.0 added iLok activation on machine and network locations.',
          'Alternatives: [sonible smart:chain](/power-local-llm/sonible-smartchain-review) if you want a full channel strip.',
          'What this page adds: the DAW limits, requirements and version history together.',
        ],
        note: 'The pages read do not say whether the analysis works without internet. Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: 'What Is smart:EQ 4?',
        content: [
          '**smart:EQ 4 is an equalizer whose smart:filter analyses audio and balances frequencies toward a target profile.** Profiles cover instruments, vocals, genres and your own reference tracks, and standard EQ bands with dynamic behaviour work alongside or instead of it.',
          'sonible explains the machine learning in its smart plug-ins in a [blog interview](https://www.sonible.com/blog/plugins-with-ai/), including a neural network trained on audio for the earlier smart:EQ 3, which smart:EQ 4 replaced.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**smart:EQ 4 is sold on sonible’s website with a 30-day free trial.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            Item: 'Price',
            Details: '79 € during a sale, 129 € list; also in several sonible bundles',
          },
          {
            Item: 'Trial',
            Details: '30 days; e-mail and acceptance of terms required',
          },
          {
            Item: 'Mac',
            Details: 'VST, VST3, AU, AAX; macOS 10.14+; native on Apple Silicon',
          },
          {
            Item: 'Windows',
            Details: 'VST, VST3, AAX; Windows 10 64-bit',
          },
          {
            Item: 'Hardware',
            Details: '4 GB RAM, Intel Core i5 or Apple Silicon, OpenGL 3.2+',
          },
        ],
        note: 'Prices are sonible’s euro prices as shown on 25 December 2026. Sample rates of 44.1 to 192 kHz are supported.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**These functions are described by sonible; none has been tested.**',
        ],
        items: [
          '**Three filter modes.** Track balances one signal, Group reduces masking against group members, and Track and Group does both.',
          '**Remote control.** Any instance in a group can view and edit the curves of the others.',
          '**Curve control.** Smoothing softens the result, an adaptive option follows dynamic material, and you can limit the frequency range.',
          '**Extra tools.** Dynamic bands, Mid/Side processing, Auto Gain and a minimal latency mode.',
          '**Reference tracks.** A loaded reference can become the target profile.',
          '**Version 1.2.0.** Adds iLok machine and network activations and stability improvements.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data and Privacy',
        content: [
          '**smart:EQ 4 is installed software that processes audio inside your DAW, but sonible’s pages do not say in words that the analysis stays on your computer.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No network behaviour was inspected, and licensing through iLok involves a third-party service whose terms were not read.',
          },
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
            App: '[sonible smart:chain](/power-local-llm/sonible-smartchain-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Channel strip with EQ, dynamics, saturation and level balance',
          },
          {
            App: '[AudioSmith](/power-local-llm/audiosmith-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Voice and music generation studio, not an equalizer',
          },
          {
            App: '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Separates stems; does not equalize them',
          },
        ],
        note: 'These tools do different jobs; none was tested against smart:EQ 4.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How long does it need to listen?',
            a: 'At least six seconds of active audio. With a longer maximum set, you can fetch the result after six seconds or wait, and pause to continue on another section.',
          },
          {
            q: 'Can I use it as a normal equalizer?',
            a: 'Yes. sonible says the standard bands work alongside or instead of the smart:filter.',
          },
          {
            q: 'Is there a Linux version?',
            a: 'The specifications list only Mac and Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'smart:EQ 4 combines a learned filter with a full manual equalizer and group unmasking. It suits people who mix many tracks in a DAW that does not fully sandbox plug-ins. Run the trial in your own setup, keep one plug-in format per group, and ask sonible about offline activation if that matters.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[smart:EQ 4 product page](https://www.sonible.com/products/smarteq4/): features, FAQ, specifications, changelog and prices, read 25 December 2026.',
          '[sonible blog: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): profiles and modes, read 25 December 2026.',
          '[sonible blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): the maker on machine learning, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[sonible smart:chain Review](/power-local-llm/sonible-smartchain-review): the channel strip from the same maker.',
          '[AudioSmith Review](/power-local-llm/audiosmith-review): a local voice and music studio for Mac.',
          '[Local AI App Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'smart:EQ 4 Review: AI Equalizer Plug-In, Mac and Windows',
      description: 'smart:EQ 4 is sonible\'s AI-powered equalizer plug-in for Mac and Windows. Formats, system requirements, price and licensing explained.',
      url: 'https://www.promptquorum.com/power-local-llm/sonible-smarteq-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Home and project studio users choosing an intelligent equalizer',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'smart:EQ 4',
        },
        {
          '@type': 'Thing',
          name: 'sonible',
        },
        {
          '@type': 'Thing',
          name: 'Audio plug-in',
        },
        {
          '@type': 'Thing',
          name: 'Intelligent equalizer',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/sonible-smarteq-review',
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
          name: 'smart:EQ 4 Review',
          item: 'https://www.promptquorum.com/power-local-llm/sonible-smarteq-review',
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
    title: 'smart:EQ 4 im Check: KI-Equalizer-Plug-in für Mac, Windows',
    seoTitle: 'smart:EQ 4 im Check: KI-Equalizer-Plug-in für Mac, Windows',
    intro: 'smart:EQ 4 ist ein kostenpflichtiges Equalizer-Plug-in mit geschlossenem Quellcode von [sonible](https://www.sonible.com/products/smarteq4/) aus Graz. Es läuft in Ihrer Audiosoftware unter macOS oder Windows und analysiert ein Signal, um eine Filterkurve für ein Zielprofil zu bilden. Die neueste Version ist 1.2.0 vom 28. Oktober 2026. Dieser Test stützt sich auf die Seiten des Herstellers, gelesen am 25. Dezember 2026; PromptQuorum hat das Plug-in weder installiert noch getestet.',
    metaDescription: 'smart:EQ 4 ist sonibles KI-gestütztes Equalizer-Plug-in für Mac und Windows. Formate, Systemvoraussetzungen, Preis und Lizenzierung erklärt.',
    twitterDescription: 'smart:EQ 4 ist sonibles KI-gestütztes Equalizer-Plug-in für Mac und Windows. Formate, Systemvoraussetzungen, Preis und Lizenzierung erklärt.',
    audience: 'Nutzer von Heim- und Projektstudios, die vor der Testversion wissen wollen, ob smart:EQ 4 in ihrer DAW läuft und was es kostet.',
    readTime: '4 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 Test',
    targetKeywords: [
      'smart:EQ 4 Test',
      'sonible smart:EQ 4',
      'smart eq 4 Plugin',
      'intelligenter Equalizer Plugin',
      'KI EQ Plugin',
      'smart eq Sandboxing',
      'lokale KI Mixing Plugin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4 ist das KI-Equalizer-Plug-in von sonible für macOS und Windows.** **Prüfen Sie zuerst Ihre DAW: Laut sonible funktioniert es in vollständig sandboxenden DAWs nicht, weil die Instanzen über gemeinsame Prozesse kommunizieren.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft smart:EQ 4 in jeder DAW?',
        answer: 'Nein. Laut den FAQ von sonible funktioniert es derzeit nicht in vollständig sandboxenden DAWs. Außerdem lassen sich Plug-in-Typen wie AU und VST3 nicht in einer Gruppe mischen.',
        bullets: [
          'Formate: VST, VST3, AU und AAX auf dem Mac; VST, VST3 und AAX unter Windows.',
          'Preis am 25. Dezember 2026: 79 € im Angebot, 129 € Listenpreis.',
          'Lizenzierung maschinengebunden oder über iLok.',
          'Mindestens Windows 10 64-bit oder macOS 10.14 und 4 GB RAM.',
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
        label: 'Bevor Sie smart:EQ 4 installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist smart:EQ 4?',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Daten und Datenschutz',
        anchor: 'privacy',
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
            text: 'smart:EQ 4 ist ein kommerzieller Equalizer, der einige Sekunden an einer Spur mithört und eine editierbare Filterkurve vorschlägt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen ein Profil wie Gesang oder Schlagzeug, spielen die Spur ab, und das Plug-in schlägt vor, wie die Frequenzen ausbalanciert werden.',
          },
        ],
        items: [
          'Pflege: Version 1.2.0 ist auf den 28. Oktober 2026 datiert, die vorherige 1.1.1 auf den 11. September 2025.',
          'Analyse: Die Lernzeit beträgt mindestens sechs Sekunden aktives Audio und lässt sich verlängern.',
          'Mix-Ansicht: Bis zu zehn Instanzen bilden eine Gruppe mit vorderer, mittlerer und hinterer Ebene gegen Maskierung.',
          'Kosten: kostenpflichtig und nicht quelloffen, beim Abruf mit Aktionspreis.',
          'Hersteller: sonible GmbH, Graz, Österreich.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat smart:EQ 4 nicht installiert, ausgeführt oder angehört. Klang und Genauigkeit der Kurven werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie smart:EQ 4 installieren',
        content: '**Prüfen Sie vor der Installation Ihre DAW, das Plug-in-Format und das Lizenzverfahren.**',
        items: [
          'Steht nicht oben auf der Seite: smart:EQ 4 funktioniert laut den [FAQ](https://www.sonible.com/products/smarteq4/) nicht in vollständig sandboxenden DAWs.',
          'Bekannte Grenze: Alle Mitglieder einer Gruppe müssen denselben Plug-in-Typ nutzen.',
          'Lizenz: Maschinen- oder iLok-Autorisierung; Version 1.2.0 ergänzte iLok-Aktivierungen an Maschinen- und Netzwerkstandorten.',
          'Alternativen: [sonible smart:chain](/de/power-local-llm/sonible-smartchain-review), wenn Sie einen kompletten Channel Strip suchen.',
          'Was diese Seite ergänzt: DAW-Grenzen, Anforderungen und Versionshistorie an einer Stelle.',
        ],
        note: 'Die gelesenen Seiten sagen nicht, ob die Analyse ohne Internet arbeitet. Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: 'Was ist smart:EQ 4?',
        content: [
          '**smart:EQ 4 ist ein Equalizer, dessen smart:filter das Audio analysiert und die Frequenzen auf ein Zielprofil ausbalanciert.** Profile gibt es für Instrumente, Gesang, Genres und eigene Referenzspuren; Standardbänder mit dynamischem Verhalten arbeiten zusätzlich oder stattdessen.',
          'Das maschinelle Lernen seiner smart-Plug-ins erklärt sonible in einem [Blog-Interview](https://www.sonible.com/blog/plugins-with-ai/), darunter ein auf Audio trainiertes neuronales Netz für das frühere smart:EQ 3, das smart:EQ 4 abgelöst hat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        itemHeadings: true,
        content: [
          '**smart:EQ 4 wird auf der Website von sonible mit 30-tägiger Gratis-Testversion verkauft.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            Punkt: 'Preis',
            Angaben: '79 € im Angebot, 129 € Liste; auch in mehreren sonible-Bundles',
          },
          {
            Punkt: 'Testversion',
            Angaben: '30 Tage; E-Mail und Zustimmung zu den Bedingungen nötig',
          },
          {
            Punkt: 'Mac',
            Angaben: 'VST, VST3, AU, AAX; ab macOS 10.14; nativ auf Apple Silicon',
          },
          {
            Punkt: 'Windows',
            Angaben: 'VST, VST3, AAX; Windows 10 64-bit',
          },
          {
            Punkt: 'Hardware',
            Angaben: '4 GB RAM, Intel Core i5 oder Apple Silicon, OpenGL 3.2+',
          },
        ],
        note: 'Es handelt sich um die Euro-Preise von sonible vom 25. Dezember 2026. Unterstützt werden 44,1 bis 192 kHz.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Funktionen beschreibt sonible; keine wurde getestet.**',
        ],
        items: [
          '**Drei Filtermodi.** Track balanciert ein Signal, Group verringert Maskierung in der Gruppe, Track and Group tut beides.',
          '**Fernsteuerung.** Jede Instanz einer Gruppe kann die Kurven der anderen sehen und bearbeiten.',
          '**Kurvenkontrolle.** Smoothing glättet, eine adaptive Option folgt dynamischem Material, und der Frequenzbereich lässt sich begrenzen.',
          '**Zusatzwerkzeuge.** Dynamische Bänder, Mid/Side, Auto Gain und ein Modus mit minimaler Latenz.',
          '**Referenzspuren.** Eine geladene Referenz kann zum Zielprofil werden.',
          '**Version 1.2.0.** Ergänzt iLok-Aktivierungen für Maschinen und Netzwerk sowie Stabilitätsverbesserungen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Daten und Datenschutz',
        content: [
          '**smart:EQ 4 ist installierte Software, die Audio in Ihrer DAW verarbeitet, doch die Seiten von sonible sagen nicht ausdrücklich, dass die Analyse auf Ihrem Rechner bleibt.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das Netzwerkverhalten wurde nicht untersucht; die iLok-Lizenzierung nutzt einen Drittdienst, dessen Bedingungen nicht gelesen wurden.',
          },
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
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[sonible smart:chain](/de/power-local-llm/sonible-smartchain-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig / proprietär',
            'Wichtigster Unterschied': 'Channel Strip mit EQ, Dynamik, Sättigung und Pegelbalance',
          },
          {
            App: '[AudioSmith](/de/power-local-llm/audiosmith-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Studio für Stimme und Musik, kein Equalizer',
          },
          {
            App: '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Trennt Stems, entzerrt sie nicht',
          },
        ],
        note: 'Die Werkzeuge erfüllen verschiedene Aufgaben; keines wurde gegen smart:EQ 4 getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie lange muss es mithören?',
            a: 'Mindestens sechs Sekunden aktives Audio. Mit längerem Maximum holen Sie das Ergebnis nach sechs Sekunden ab oder warten, und Sie können pausieren und an anderer Stelle weiterlernen.',
          },
          {
            q: 'Kann ich es als normalen Equalizer nutzen?',
            a: 'Ja. Laut sonible arbeiten die Standardbänder zusätzlich zum smart:filter oder an seiner Stelle.',
          },
          {
            q: 'Gibt es eine Linux-Version?',
            a: 'Die technischen Daten nennen nur Mac und Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'smart:EQ 4 verbindet einen gelernten Filter mit einem vollen manuellen Equalizer und Entmaskierung in Gruppen. Es passt zu Leuten, die viele Spuren in einer DAW mischen, die Plug-ins nicht vollständig sandboxt. Testen Sie es in Ihrem Setup, bleiben Sie pro Gruppe bei einem Plug-in-Format und fragen Sie bei Bedarf nach Offline-Aktivierung.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Produktseite smart:EQ 4](https://www.sonible.com/products/smarteq4/): Funktionen, FAQ, Daten, Änderungsprotokoll und Preise, gelesen am 25. Dezember 2026.',
          '[sonible-Blog: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): Profile und Modi, gelesen am 25. Dezember 2026.',
          '[sonible-Blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): der Hersteller über maschinelles Lernen, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[sonible smart:chain im Test](/de/power-local-llm/sonible-smartchain-review): der Channel Strip desselben Herstellers.',
          '[AudioSmith im Test](/de/power-local-llm/audiosmith-review): ein lokales Stimm- und Musikstudio für den Mac.',
          '[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'smart:EQ 4 : égaliseur IA en plug-in pour Mac et Windows',
    seoTitle: 'smart:EQ 4 : égaliseur IA en plug-in pour Mac et Windows',
    intro: 'smart:EQ 4 est un plug-in d’égalisation payant et propriétaire de [sonible](https://www.sonible.com/products/smarteq4/), à Graz, en Autriche. Il fonctionne dans votre logiciel audio sur Mac ou Windows et analyse un signal pour construire une courbe de filtre vers un profil cible. La version la plus récente est la 1.2.0, datée du 28 octobre 2026. Cet avis repose sur les pages de l’éditeur, lues le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé le plug-in.',
    metaDescription: 'smart:EQ 4 est le plug-in d’égalisation assisté par IA de sonible pour Mac et Windows. Formats, configuration requise, prix et licence expliqués.',
    twitterDescription: 'smart:EQ 4 est le plug-in d’égalisation assisté par IA de sonible pour Mac et Windows. Formats, configuration requise, prix et licence expliqués.',
    audience: 'Utilisateurs de home studio qui veulent savoir si smart:EQ 4 tourne dans leur DAW et ce qu’il coûte avant l’essai.',
    readTime: '4 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 avis',
    targetKeywords: [
      'smart:EQ 4 avis',
      'sonible smart:EQ 4',
      'plugin smart eq 4',
      'égaliseur intelligent plugin',
      'plugin EQ IA',
      'smart eq sandboxing',
      'IA locale mixage',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4 est le plug-in d’égalisation à IA de sonible pour Mac et Windows.** **Vérifiez d’abord votre DAW : selon sonible, il ne fonctionne pas dans les DAW entièrement sandboxées, car ses instances communiquent par des processus partagés.**',
    quickAnswerTop: {
      fr: {
        question: 'smart:EQ 4 fonctionne-t-il dans toutes les DAW ?',
        answer: 'Non. La FAQ de sonible indique qu’il ne fonctionne pas, pour l’instant, dans les DAW entièrement sandboxées. On ne peut pas non plus mêler des types de plug-ins, comme AU et VST3, dans un même groupe.',
        bullets: [
          'Formats : VST, VST3, AU et AAX sur Mac ; VST, VST3 et AAX sous Windows.',
          'Prix affiché le 25 décembre 2026 : 79 € en promotion, 129 € au tarif normal.',
          'Licence liée à la machine ou via iLok.',
          'Minimum : Windows 10 64 bits ou macOS 10.14, 4 Go de RAM.',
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
        label: 'Avant d’installer smart:EQ 4',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que smart:EQ 4 ?',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Données et confidentialité',
        anchor: 'privacy',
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
            text: 'smart:EQ 4 est un égaliseur commercial qui écoute une piste quelques secondes et propose une courbe de filtre modifiable.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez un profil, par exemple voix ou batterie, vous lancez la piste et le plug-in suggère comment équilibrer les fréquences.',
          },
        ],
        items: [
          'Suivi : la version 1.2.0 est datée du 28 octobre 2026 ; la précédente, 1.1.1, du 11 septembre 2025.',
          'Analyse : au moins six secondes d’audio actif, avec une durée maximale réglable.',
          'Vue du mix : jusqu’à dix instances forment un groupe à trois plans pour réduire le masquage.',
          'Coût : payant et propriétaire, en promotion le jour de la lecture.',
          'Éditeur : sonible GmbH, Graz, Autriche.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni lancé, ni écouté smart:EQ 4. Le son et la justesse des courbes ne sont pas évalués.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer smart:EQ 4',
        content: '**Vérifiez votre DAW, le format du plug-in et le mode de licence avant d’installer.**',
        items: [
          'Non dit en haut de page : smart:EQ 4 ne fonctionne pas dans les DAW entièrement sandboxées, selon la [FAQ](https://www.sonible.com/products/smarteq4/).',
          'Limite connue : tous les membres d’un groupe doivent utiliser le même type de plug-in.',
          'Licence : autorisation liée à la machine ou via iLok ; la version 1.2.0 ajoute des activations iLok sur machine et sur réseau.',
          'Alternative : [sonible smart:chain](/fr/power-local-llm/sonible-smartchain-review) pour une tranche de console complète.',
          'Apport de cette page : limites des DAW, configuration et historique réunis.',
        ],
        note: 'Les pages lues ne disent pas si l’analyse fonctionne sans internet. Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: 'Qu’est-ce que smart:EQ 4 ?',
        content: [
          '**smart:EQ 4 est un égaliseur dont le smart:filter analyse le signal et équilibre les fréquences vers un profil cible.** Les profils couvrent instruments, voix, genres et vos pistes de référence ; des bandes classiques à comportement dynamique s’ajoutent ou le remplacent.',
          'sonible explique l’apprentissage automatique de ses plug-ins smart dans un [entretien sur son blog](https://www.sonible.com/blog/plugins-with-ai/), dont un réseau de neurones entraîné sur de l’audio pour l’ancien smart:EQ 3, remplacé par smart:EQ 4.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        itemHeadings: true,
        content: [
          '**smart:EQ 4 est vendu sur le site de sonible avec un essai gratuit de 30 jours.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            'Élément': 'Prix',
            Détails: '79 € en promotion, 129 € au tarif ; aussi dans des packs sonible',
          },
          {
            'Élément': 'Essai',
            Détails: '30 jours ; e-mail et acceptation des conditions requis',
          },
          {
            'Élément': 'Mac',
            Détails: 'VST, VST3, AU, AAX ; macOS 10.14+ ; natif Apple Silicon',
          },
          {
            'Élément': 'Windows',
            Détails: 'VST, VST3, AAX ; Windows 10 64 bits',
          },
          {
            'Élément': 'Matériel',
            Détails: '4 Go de RAM, Intel Core i5 ou Apple Silicon, OpenGL 3.2+',
          },
        ],
        note: 'Il s’agit des prix en euros de sonible au 25 décembre 2026. Fréquences de 44,1 à 192 kHz prises en charge.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Ces fonctions sont décrites par sonible ; aucune n’a été testée.**',
        ],
        items: [
          '**Trois modes de filtre.** Track équilibre un signal, Group réduit le masquage dans le groupe, Track and Group fait les deux.',
          '**Télécommande.** Chaque instance d’un groupe peut voir et modifier les courbes des autres.',
          '**Contrôle de la courbe.** Le lissage adoucit, une option adaptative suit les signaux dynamiques et la plage de fréquences peut être limitée.',
          '**Outils en plus.** Bandes dynamiques, Mid/Side, gain automatique et mode à latence minimale.',
          '**Pistes de référence.** Une référence chargée peut devenir le profil cible.',
          '**Version 1.2.0.** Ajoute les activations iLok machine et réseau et des améliorations de stabilité.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Données et confidentialité',
        content: [
          '**smart:EQ 4 est un logiciel installé qui traite l’audio dans votre DAW, mais les pages de sonible ne disent pas expressément que l’analyse reste sur votre ordinateur.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le comportement réseau n’a pas été examiné ; la licence iLok passe par un service tiers dont les conditions n’ont pas été lues.',
          },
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
            Application: '[sonible smart:chain](/fr/power-local-llm/sonible-smartchain-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant / propriétaire',
            'Différence principale': 'Tranche avec EQ, dynamique, saturation et niveaux',
          },
          {
            Application: '[AudioSmith](/fr/power-local-llm/audiosmith-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Studio voix et musique, pas un égaliseur',
          },
          {
            Application: '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Sépare les pistes, ne les égalise pas',
          },
        ],
        note: 'Ces outils n’ont pas la même fonction ; aucun n’a été testé face à smart:EQ 4.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Combien de temps doit-il écouter ?',
            a: 'Au moins six secondes d’audio actif. Avec un maximum plus long, vous récupérez le résultat après six secondes ou attendez, et pouvez mettre en pause pour continuer ailleurs.',
          },
          {
            q: 'Peut-on l’utiliser comme égaliseur classique ?',
            a: 'Oui. Selon sonible, les bandes standard s’ajoutent au smart:filter ou le remplacent.',
          },
          {
            q: 'Existe-t-il une version Linux ?',
            a: 'Les spécifications n’indiquent que Mac et Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'smart:EQ 4 associe un filtre appris à un égaliseur manuel complet et au démasquage de groupe. Il convient à ceux qui mixent beaucoup de pistes dans une DAW qui ne sandboxe pas totalement les plug-ins. Essayez-le chez vous, gardez un seul format par groupe et renseignez-vous sur l’activation hors ligne si besoin.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit smart:EQ 4](https://www.sonible.com/products/smarteq4/) : fonctions, FAQ, fiche technique, historique et prix, lu le 25 décembre 2026.',
          '[Blog sonible : Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/) : profils et modes, lu le 25 décembre 2026.',
          '[Blog sonible : Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) : l’éditeur sur l’apprentissage automatique, lu le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sonible smart:chain](/fr/power-local-llm/sonible-smartchain-review) : la tranche de console du même éditeur.',
          '[Avis AudioSmith](/fr/power-local-llm/audiosmith-review) : un studio voix et musique local pour Mac.',
          '[Annuaire des applis d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale.',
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
    title: 'smart:EQ 4: ecualizador con IA para Mac y Windows',
    seoTitle: 'smart:EQ 4: ecualizador con IA para Mac y Windows',
    intro: 'smart:EQ 4 es un plug-in de ecualización de pago y código cerrado de [sonible](https://www.sonible.com/products/smarteq4/), de Graz (Austria). Funciona dentro de tu programa de audio en Mac o Windows y analiza una señal para crear una curva de filtro hacia un perfil objetivo. La versión más reciente es la 1.2.0, del 28 de octubre de 2026. Este análisis se basa en las páginas del fabricante, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado el plug-in.',
    metaDescription: 'smart:EQ 4 es el plug-in ecualizador con IA de sonible para Mac y Windows. Formatos, requisitos del sistema, precio y licencia explicados.',
    twitterDescription: 'smart:EQ 4 es el plug-in ecualizador con IA de sonible para Mac y Windows. Formatos, requisitos del sistema, precio y licencia explicados.',
    audience: 'Usuarios de estudios caseros que quieren saber si smart:EQ 4 funciona en su DAW y cuánto cuesta antes de la prueba.',
    readTime: '4 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 análisis',
    targetKeywords: [
      'smart:EQ 4 análisis',
      'sonible smart:EQ 4',
      'plugin smart eq 4',
      'ecualizador inteligente plugin',
      'plugin EQ con IA',
      'smart eq sandbox',
      'IA local mezcla',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4 es el plug-in de ecualización con IA de sonible para Mac y Windows.** **Comprueba antes tu DAW: según sonible, no funciona en DAW con sandbox completo, porque sus instancias se comunican mediante procesos compartidos.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona smart:EQ 4 en cualquier DAW?',
        answer: 'No. Las preguntas frecuentes de sonible dicen que, por ahora, no funciona en DAW con sandbox completo. Tampoco se pueden mezclar tipos de plug-in, como AU y VST3, en un mismo grupo.',
        bullets: [
          'Formatos: VST, VST3, AU y AAX en Mac; VST, VST3 y AAX en Windows.',
          'Precio visto el 25 de diciembre de 2026: 79 € en oferta, 129 € de tarifa.',
          'Licencia ligada al equipo o mediante iLok.',
          'Mínimo: Windows 10 de 64 bits o macOS 10.14 y 4 GB de RAM.',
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
        label: 'Antes de instalar smart:EQ 4',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es smart:EQ 4?',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Datos y privacidad',
        anchor: 'privacy',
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
            text: 'smart:EQ 4 es un ecualizador comercial que escucha una pista unos segundos y propone una curva de filtro editable.',
          },
          {
            type: 'plain-terms',
            text: 'Eliges un perfil, por ejemplo voz o batería, reproduces la pista y el plug-in sugiere cómo equilibrar las frecuencias.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.2.0 es del 28 de octubre de 2026; la anterior, 1.1.1, del 11 de septiembre de 2025.',
          'Análisis: al menos seis segundos de audio activo, con un máximo ajustable.',
          'Vista de mezcla: hasta diez instancias forman un grupo con tres capas para reducir el enmascaramiento.',
          'Coste: de pago y código cerrado, con precio de oferta el día de la lectura.',
          'Fabricante: sonible GmbH, Graz, Austria.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni escuchado smart:EQ 4. No se valoran el sonido ni la precisión de sus curvas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar smart:EQ 4',
        content: '**Revisa tu DAW, el formato del plug-in y el método de licencia antes de instalar.**',
        items: [
          'No se dice al principio de la página: smart:EQ 4 no funciona en DAW con sandbox completo, según las [preguntas frecuentes](https://www.sonible.com/products/smarteq4/).',
          'Límite conocido: todos los miembros de un grupo deben usar el mismo tipo de plug-in.',
          'Licencia: autorización ligada al equipo o por iLok; la versión 1.2.0 añadió activaciones iLok en equipos y en red.',
          'Alternativa: [sonible smart:chain](/es/power-local-llm/sonible-smartchain-review) si buscas una tira de canal completa.',
          'Qué aporta esta página: límites de DAW, requisitos e historial juntos.',
        ],
        note: 'Las páginas leídas no dicen si el análisis funciona sin internet. Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: '¿Qué es smart:EQ 4?',
        content: [
          '**smart:EQ 4 es un ecualizador cuyo smart:filter analiza el audio y equilibra las frecuencias hacia un perfil objetivo.** Hay perfiles de instrumentos, voces, géneros y pistas de referencia propias; bandas convencionales con comportamiento dinámico se suman o lo sustituyen.',
          'sonible explica el aprendizaje automático de sus plug-ins smart en una [entrevista en su blog](https://www.sonible.com/blog/plugins-with-ai/), incluida una red neuronal entrenada con audio para el anterior smart:EQ 3, sustituido por smart:EQ 4.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**smart:EQ 4 se vende en la web de sonible con prueba gratuita de 30 días.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Web',
            Detalles: '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            Elemento: 'Precio',
            Detalles: '79 € en oferta, 129 € de tarifa; también en paquetes de sonible',
          },
          {
            Elemento: 'Prueba',
            Detalles: '30 días; exige correo y aceptar las condiciones',
          },
          {
            Elemento: 'Mac',
            Detalles: 'VST, VST3, AU, AAX; macOS 10.14+; nativo en Apple Silicon',
          },
          {
            Elemento: 'Windows',
            Detalles: 'VST, VST3, AAX; Windows 10 de 64 bits',
          },
          {
            Elemento: 'Hardware',
            Detalles: '4 GB de RAM, Intel Core i5 o Apple Silicon, OpenGL 3.2+',
          },
        ],
        note: 'Son los precios en euros de sonible a 25 de diciembre de 2026. Admite de 44,1 a 192 kHz.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Estas funciones las describe sonible; ninguna se ha probado.**',
        ],
        items: [
          '**Tres modos de filtro.** Track equilibra una señal, Group reduce el enmascaramiento en el grupo y Track and Group hace ambas cosas.',
          '**Control remoto.** Cada instancia de un grupo puede ver y editar las curvas de las demás.',
          '**Control de la curva.** El suavizado la modera, una opción adaptativa sigue material dinámico y puedes limitar el rango de frecuencias.',
          '**Herramientas extra.** Bandas dinámicas, Mid/Side, ganancia automática y modo de latencia mínima.',
          '**Pistas de referencia.** Una referencia cargada puede ser el perfil objetivo.',
          '**Versión 1.2.0.** Añade activaciones iLok en equipo y red y mejoras de estabilidad.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datos y privacidad',
        content: [
          '**smart:EQ 4 es software instalado que procesa el audio dentro de tu DAW, pero las páginas de sonible no dicen expresamente que el análisis se quede en tu equipo.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No se ha examinado el tráfico de red; la licencia iLok usa un servicio de terceros cuyas condiciones no se leyeron.',
          },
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[sonible smart:chain](/es/power-local-llm/sonible-smartchain-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago / propietario',
            'Diferencia principal': 'Tira de canal con EQ, dinámica, saturación y niveles',
          },
          {
            App: '[AudioSmith](/es/power-local-llm/audiosmith-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Estudio de voz y música, no un ecualizador',
          },
          {
            App: '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Separa pistas; no las ecualiza',
          },
        ],
        note: 'Estas herramientas hacen trabajos distintos; ninguna se ha probado frente a smart:EQ 4.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánto tiempo necesita escuchar?',
            a: 'Al menos seis segundos de audio activo. Con un máximo mayor, puedes obtener el resultado a los seis segundos o esperar, y pausar para seguir en otra parte.',
          },
          {
            q: '¿Se puede usar como ecualizador normal?',
            a: 'Sí. Según sonible, las bandas estándar funcionan junto al smart:filter o en su lugar.',
          },
          {
            q: '¿Hay versión para Linux?',
            a: 'Las especificaciones solo recogen Mac y Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'smart:EQ 4 une un filtro aprendido con un ecualizador manual completo y el desenmascaramiento por grupos. Encaja con quien mezcla muchas pistas en una DAW que no aísla por completo los plug-ins. Pruébalo en tu equipo, usa un solo formato por grupo y pregunta por la activación sin conexión si te importa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página de smart:EQ 4](https://www.sonible.com/products/smarteq4/): funciones, preguntas frecuentes, ficha técnica, historial y precios, leído el 25 de diciembre de 2026.',
          '[Blog de sonible: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): perfiles y modos, leído el 25 de diciembre de 2026.',
          '[Blog de sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): el fabricante sobre aprendizaje automático, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de sonible smart:chain](/es/power-local-llm/sonible-smartchain-review): la tira de canal del mismo fabricante.',
          '[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review): un estudio local de voz y música para Mac.',
          '[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'smart:EQ 4: equalizador com IA para Mac e Windows',
    seoTitle: 'smart:EQ 4: equalizador com IA para Mac e Windows',
    intro: 'O smart:EQ 4 é um plug-in equalizador pago e de código fechado da [sonible](https://www.sonible.com/products/smarteq4/), de Graz, na Áustria. Ele roda dentro do seu programa de áudio no Mac ou no Windows e analisa um sinal para montar uma curva de filtro em direção a um perfil-alvo. A versão mais recente é a 1.2.0, de 28 de outubro de 2026. Esta análise se baseia nas páginas da fabricante, lidas em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o plug-in.',
    metaDescription: 'smart:EQ 4 é o plug-in equalizador com IA da sonible para Mac e Windows. Formatos, requisitos de sistema, preço e licenciamento explicados.',
    twitterDescription: 'smart:EQ 4 é o plug-in equalizador com IA da sonible para Mac e Windows. Formatos, requisitos de sistema, preço e licenciamento explicados.',
    audience: 'Usuários de estúdio caseiro que querem saber se o smart:EQ 4 roda na sua DAW e quanto custa antes do teste.',
    readTime: '4 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 análise',
    targetKeywords: [
      'smart:EQ 4 análise',
      'sonible smart:EQ 4',
      'plugin smart eq 4',
      'equalizador inteligente plugin',
      'plugin de EQ com IA',
      'smart eq sandbox',
      'IA local mixagem',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O smart:EQ 4 é o plug-in equalizador com IA da sonible para Mac e Windows.** **Confira primeiro a sua DAW: segundo a sonible, ele não funciona em DAWs com sandbox total, porque as instâncias se comunicam por processos compartilhados.**',
    quickAnswerTop: {
      pt: {
        question: 'O smart:EQ 4 roda em qualquer DAW?',
        answer: 'Não. As perguntas frequentes da sonible dizem que, por enquanto, ele não funciona em DAWs com sandbox total. Também não dá para misturar tipos de plug-in, como AU e VST3, em um mesmo grupo.',
        bullets: [
          'Formatos: VST, VST3, AU e AAX no Mac; VST, VST3 e AAX no Windows.',
          'Preço visto em 25 de dezembro de 2026: 79 € em promoção, 129 € de tabela.',
          'Licença vinculada à máquina ou via iLok.',
          'Mínimo: Windows 10 de 64 bits ou macOS 10.14 e 4 GB de RAM.',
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
        label: 'Antes de instalar o smart:EQ 4',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o smart:EQ 4?',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Dados e privacidade',
        anchor: 'privacy',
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
            text: 'O smart:EQ 4 é um equalizador comercial que ouve uma faixa por alguns segundos e propõe uma curva de filtro editável.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe um perfil, como voz ou bateria, toca a faixa e o plug-in sugere como equilibrar as frequências.',
          },
        ],
        items: [
          'Manutenção: a versão 1.2.0 é de 28 de outubro de 2026; a anterior, 1.1.1, de 11 de setembro de 2025.',
          'Análise: pelo menos seis segundos de áudio ativo, com máximo ajustável.',
          'Visão da mix: até dez instâncias formam um grupo com três camadas para reduzir o mascaramento.',
          'Custo: pago e de código fechado, com preço promocional no dia da leitura.',
          'Fabricante: sonible GmbH, Graz, Áustria.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem ouviu o smart:EQ 4. O som e a precisão das curvas não são avaliados.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o smart:EQ 4',
        content: '**Confira a sua DAW, o formato do plug-in e o método de licença antes de instalar.**',
        items: [
          'Não aparece no topo da página: o smart:EQ 4 não funciona em DAWs com sandbox total, segundo as [perguntas frequentes](https://www.sonible.com/products/smarteq4/).',
          'Limite conhecido: todos os membros de um grupo precisam usar o mesmo tipo de plug-in.',
          'Licença: autorização por máquina ou iLok; a versão 1.2.0 acrescentou ativações iLok em máquina e em rede.',
          'Alternativa: [sonible smart:chain](/pt/power-local-llm/sonible-smartchain-review), se você quer um channel strip completo.',
          'O que esta página acrescenta: limites de DAW, requisitos e histórico juntos.',
        ],
        note: 'As páginas lidas não dizem se a análise funciona sem internet. Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: 'O que é o smart:EQ 4?',
        content: [
          '**O smart:EQ 4 é um equalizador cujo smart:filter analisa o áudio e equilibra as frequências rumo a um perfil-alvo.** Há perfis de instrumentos, vozes, gêneros e faixas de referência próprias; bandas convencionais com comportamento dinâmico somam-se a ele ou o substituem.',
          'A sonible explica o aprendizado de máquina dos plug-ins smart em uma [entrevista no blog](https://www.sonible.com/blog/plugins-with-ai/), inclusive uma rede neural treinada com áudio para o antigo smart:EQ 3, substituído pelo smart:EQ 4.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O smart:EQ 4 é vendido no site da sonible com teste grátis de 30 dias.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            Item: 'Preço',
            Detalhes: '79 € em promoção, 129 € de tabela; também em pacotes da sonible',
          },
          {
            Item: 'Teste',
            Detalhes: '30 dias; exige e-mail e aceite dos termos',
          },
          {
            Item: 'Mac',
            Detalhes: 'VST, VST3, AU, AAX; macOS 10.14+; nativo no Apple Silicon',
          },
          {
            Item: 'Windows',
            Detalhes: 'VST, VST3, AAX; Windows 10 de 64 bits',
          },
          {
            Item: 'Hardware',
            Detalhes: '4 GB de RAM, Intel Core i5 ou Apple Silicon, OpenGL 3.2+',
          },
        ],
        note: 'São os preços em euros da sonible em 25 de dezembro de 2026. Suporta de 44,1 a 192 kHz.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Estes recursos são descritos pela sonible; nenhum foi testado.**',
        ],
        items: [
          '**Três modos de filtro.** Track equilibra um sinal, Group reduz o mascaramento no grupo e Track and Group faz os dois.',
          '**Controle remoto.** Cada instância de um grupo pode ver e editar as curvas das outras.',
          '**Controle da curva.** A suavização ameniza, uma opção adaptativa acompanha material dinâmico e é possível limitar a faixa de frequências.',
          '**Ferramentas extras.** Bandas dinâmicas, Mid/Side, ganho automático e modo de latência mínima.',
          '**Faixas de referência.** Uma referência carregada pode virar o perfil-alvo.',
          '**Versão 1.2.0.** Acrescenta ativações iLok em máquina e rede e melhorias de estabilidade.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Dados e privacidade',
        content: [
          '**O smart:EQ 4 é um software instalado que processa o áudio dentro da sua DAW, mas as páginas da sonible não dizem expressamente que a análise fica no seu computador.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O tráfego de rede não foi examinado; a licença iLok usa um serviço de terceiros cujos termos não foram lidos.',
          },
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
            App: '[sonible smart:chain](/pt/power-local-llm/sonible-smartchain-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago / proprietário',
            'Principal diferença': 'Channel strip com EQ, dinâmica, saturação e volume',
          },
          {
            App: '[AudioSmith](/pt/power-local-llm/audiosmith-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Estúdio de voz e música, não um equalizador',
          },
          {
            App: '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Separa stems; não os equaliza',
          },
        ],
        note: 'São ferramentas com funções diferentes; nenhuma foi testada contra o smart:EQ 4.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanto tempo ele precisa ouvir?',
            a: 'Pelo menos seis segundos de áudio ativo. Com um máximo maior, você pega o resultado aos seis segundos ou espera, e pode pausar para continuar em outro trecho.',
          },
          {
            q: 'Dá para usar como equalizador comum?',
            a: 'Sim. Segundo a sonible, as bandas padrão funcionam junto do smart:filter ou no lugar dele.',
          },
          {
            q: 'Existe versão para Linux?',
            a: 'As especificações listam apenas Mac e Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O smart:EQ 4 junta um filtro aprendido a um equalizador manual completo e ao desmascaramento em grupo. Serve a quem mixa muitas faixas em uma DAW que não isola totalmente os plug-ins. Teste no seu setup, use um só formato por grupo e pergunte sobre ativação offline, se isso importar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do smart:EQ 4](https://www.sonible.com/products/smarteq4/): recursos, perguntas frequentes, ficha técnica, histórico e preços, lido em 25 de dezembro de 2026.',
          '[Blog da sonible: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): perfis e modos, lido em 25 de dezembro de 2026.',
          '[Blog da sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): a fabricante sobre aprendizado de máquina, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do sonible smart:chain](/pt/power-local-llm/sonible-smartchain-review): o channel strip da mesma fabricante.',
          '[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review): um estúdio local de voz e música para Mac.',
          '[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'smart:EQ 4：Mac・Windows用AIイコライザー',
    seoTitle: 'smart:EQ 4：Mac・Windows用AIイコライザー',
    intro: 'smart:EQ 4は、オーストリア・グラーツの[sonible](https://www.sonible.com/products/smarteq4/)が販売する有料・クローズドソースのイコライザープラグインです。MacまたはWindowsの音楽制作ソフト内で動作し、信号を解析して目標プロファイルに向けたフィルターカーブを作ります。最新版は2026年10月28日付の1.2.0です。このレビューは2026年12月25日に確認したメーカーのページに基づき、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'smart:EQ 4はsonibleのAI搭載イコライザープラグインで、MacとWindowsに対応します。対応フォーマット、動作環境、価格、ライセンスを解説します。',
    twitterDescription: 'smart:EQ 4はsonibleのAI搭載イコライザープラグインで、MacとWindowsに対応します。対応フォーマット、動作環境、価格、ライセンスを解説します。',
    audience: '試用前に、自分のDAWでsmart:EQ 4が動くか、価格はいくらかを知りたい自宅スタジオの利用者。',
    readTime: '4分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 レビュー',
    targetKeywords: [
      'smart:EQ 4 レビュー',
      'sonible smart:EQ 4',
      'smart eq 4 プラグイン',
      'インテリジェントEQ プラグイン',
      'AI EQ プラグイン',
      'smart eq サンドボックス',
      'ローカルAI ミックス',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4は、MacとWindows向けのsonibleのAIイコライザーです。** **まずDAWを確認してください。sonibleによると、インスタンス間の通信に共有プロセスを使うため、完全にサンドボックス化するDAWでは動作しません。**',
    quickAnswerTop: {
      ja: {
        question: 'smart:EQ 4はどのDAWでも動きますか？',
        answer: 'いいえ。sonibleのFAQは、現時点で完全にサンドボックス化するDAWでは動作しないと説明しています。また、AUとVST3のように異なる形式を同じグループに混在できません。',
        bullets: [
          '形式：MacはVST・VST3・AU・AAX、WindowsはVST・VST3・AAX。',
          '2026年12月25日の表示価格：セール79 €、定価129 €。',
          '認証はマシン単位またはiLok。',
          '最低要件はWindows 10（64bit）またはmacOS 10.14、RAM 4 GB。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'smart:EQ 4をインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'smart:EQ 4とは？',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能',
        anchor: 'key-features',
      },
      {
        label: 'データとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合と代替候補',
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
            text: 'smart:EQ 4は、トラックを数秒聴いて編集可能なフィルターカーブを提案する商用イコライザーです。',
          },
          {
            type: 'plain-terms',
            text: 'ボーカルやドラムなどのプロファイルを選んで再生すると、周波数の整え方を提案します。',
          },
        ],
        items: [
          '更新状況：1.2.0は2026年10月28日付、前の1.1.1は2025年9月11日付です。',
          '解析：有効な音声が最低6秒必要で、上限時間は延ばせます。',
          '全体表示：最大10インスタンスで前・中・後の3層グループを作り、マスキングを減らします。',
          '費用：有料のクローズドソースで、確認日はセール価格でした。',
          '開発元：sonible GmbH（オーストリア、グラーツ）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはsmart:EQ 4をインストール、実行、試聴していません。音質やカーブの正確さは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'smart:EQ 4をインストールする前に',
        content: '**インストール前に、DAW、プラグイン形式、認証方式を確認してください。**',
        items: [
          'ページ冒頭で触れていない点：[FAQ](https://www.sonible.com/products/smarteq4/)によると、完全サンドボックス型DAWでは動作しません。',
          '既知の制限：同じグループのメンバーは同じプラグイン形式が必要です。',
          '認証：マシン認証またはiLok。1.2.0でマシン・ネットワーク上のiLok認証が追加されました。',
          '代替：チャンネルストリップ全体が欲しいなら[sonible smart:chain](/ja/power-local-llm/sonible-smartchain-review)。',
          'このページの役割：DAWの制限、必要環境、更新履歴をまとめています。',
        ],
        note: '確認したページには、インターネットなしで解析できるかの記載がありません。2026年12月25日確認。',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: 'smart:EQ 4とは？',
        content: [
          '**smart:EQ 4は、smart:filterが音声を解析し、目標プロファイルに合わせて周波数を整えるイコライザーです。** 楽器、ボーカル、ジャンル、参照トラックのプロファイルがあり、ダイナミック動作する通常バンドを併用または代替できます。',
          'sonibleは[ブログのインタビュー](https://www.sonible.com/blog/plugins-with-ai/)で、smartシリーズの機械学習を説明しています。smart:EQ 4が置き換えた旧smart:EQ 3では、音声で学習したニューラルネットワークを使っていました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**smart:EQ 4は、30日間の無料試用付きでsonibleのサイトで販売されています。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            '項目': '価格',
            '内容': 'セール79 €、定価129 €。sonibleの各種バンドルにも収録',
          },
          {
            '項目': '試用',
            '内容': '30日間。メールと規約への同意が必要',
          },
          {
            '項目': 'Mac',
            '内容': 'VST、VST3、AU、AAX。macOS 10.14以降、Apple Siliconネイティブ',
          },
          {
            '項目': 'Windows',
            '内容': 'VST、VST3、AAX。Windows 10（64bit）',
          },
          {
            '項目': 'ハードウェア',
            '内容': 'RAM 4 GB、Intel Core i5またはApple Silicon、OpenGL 3.2+',
          },
        ],
        note: '2026年12月25日時点のsonibleのユーロ価格です。サンプルレートは44.1〜192 kHzに対応します。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          '**以下はsonibleが説明する機能で、いずれも未検証です。**',
        ],
        items: [
          '**3つのフィルターモード。** Trackは単体の補正、Groupはグループ内のマスキング軽減、Track and Groupは両方を行います。',
          '**リモート操作。** グループ内のどのインスタンスからも他のカーブを確認・編集できます。',
          '**カーブの調整。** スムージングで穏やかにし、アダプティブで動的な素材に追従し、周波数範囲も限定できます。',
          '**追加機能。** ダイナミックバンド、Mid/Side、オートゲイン、最小レイテンシーモード。',
          '**参照トラック。** 読み込んだ参照音源を目標プロファイルにできます。',
          '**バージョン1.2.0。** マシンとネットワークのiLok認証追加と安定性の改善。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データとプライバシー',
        content: [
          '**smart:EQ 4はDAW内で音声を処理するインストール型ソフトですが、解析が自分のコンピューター内で完結するとはsonibleのページに明記されていません。**',
        ],
        callouts: [
          {
            type: 'note',
            text: '通信の挙動は調べていません。iLok認証は第三者サービスを利用し、その規約は確認していません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[sonible smart:chain](/ja/power-local-llm/sonible-smartchain-review)',
            '対応環境': 'Mac、Windows',
            '価格／ライセンス': '有料／プロプライエタリ',
            '主な違い': 'EQ、ダイナミクス、サチュレーション、音量調整の一体型',
          },
          {
            'アプリ': '[AudioSmith](/ja/power-local-llm/audiosmith-review)',
            '対応環境': 'Mac',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': '音声・音楽生成スタジオで、EQではない',
          },
          {
            'アプリ': '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)',
            '対応環境': 'Windows、Mac、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ステム分離用で、EQはしない',
          },
        ],
        note: '用途が異なるツールで、smart:EQ 4との比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'どのくらい音を聴かせる必要がありますか？',
            a: '有効な音声が最低6秒です。上限を長くした場合は6秒後に結果を取得するか待つことができ、一時停止して別の箇所で続けることもできます。',
          },
          {
            q: '普通のEQとしても使えますか？',
            a: '使えます。sonibleによると、通常バンドはsmart:filterと併用も代替もできます。',
          },
          {
            q: 'Linux版はありますか？',
            a: '仕様に記載されているのはMacとWindowsだけです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'smart:EQ 4は、学習型フィルターと本格的な手動EQ、グループでのマスキング解消を組み合わせています。プラグインを完全には隔離しないDAWで多くのトラックをミックスする人向けです。自分の環境で試用し、グループ内は同じ形式にそろえ、オフライン認証が必要なら問い合わせてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[smart:EQ 4製品ページ](https://www.sonible.com/products/smarteq4/) — 機能、FAQ、仕様、更新履歴、価格。2026年12月25日確認。',
          '[sonibleブログ：Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/) — プロファイルとモード。2026年12月25日確認。',
          '[sonibleブログ：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) — 機械学習についてのメーカー解説。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[sonible smart:chainレビュー](/ja/power-local-llm/sonible-smartchain-review) — 同じメーカーのチャンネルストリップ。',
          '[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review) — Mac向けのローカル音声・音楽スタジオ。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'smart:EQ 4：Mac/Windows 的 AI 均衡器',
    seoTitle: 'smart:EQ 4：Mac/Windows 的 AI 均衡器',
    intro: 'smart:EQ 4 是奥地利格拉茨公司 [sonible](https://www.sonible.com/products/smarteq4/) 的付费闭源均衡器插件。它在 Mac 或 Windows 的音频软件内运行，分析信号后朝目标配置文件生成滤波曲线。最新版本为 1.2.0，日期 2026 年 10 月 28 日。本文依据 2026 年 12 月 25 日读取的厂商页面，PromptQuorum 未安装或测试过该插件。',
    metaDescription: 'smart:EQ 4 是 sonible 推出的 AI 均衡器插件，支持 Mac 和 Windows。介绍格式、系统要求、价格与授权。',
    twitterDescription: 'smart:EQ 4 是 sonible 推出的 AI 均衡器插件，支持 Mac 和 Windows。介绍格式、系统要求、价格与授权。',
    audience: '想在试用前确认 smart:EQ 4 能否在自己的 DAW 中运行及价格的家庭录音室用户。',
    readTime: '阅读约4分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 评测',
    targetKeywords: [
      'smart:EQ 4 评测',
      'sonible smart:EQ 4',
      'smart eq 4 插件',
      '智能均衡器插件',
      'AI 均衡器插件',
      'smart eq 沙盒',
      '本地 AI 混音',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4 是 sonible 面向 Mac 和 Windows 的 AI 均衡器插件。** **请先确认你的 DAW：sonible 表示，由于各实例通过共享进程通信，该插件无法在完全沙盒化的 DAW 中运行。**',
    quickAnswerTop: {
      zh: {
        question: 'smart:EQ 4 能在任何 DAW 里运行吗？',
        answer: '不能。sonible 的常见问题说明，目前它无法在完全沙盒化的 DAW 中工作；同一编组内也不能混用 AU 与 VST3 等不同插件类型。',
        bullets: [
          '格式：Mac 支持 VST、VST3、AU、AAX；Windows 支持 VST、VST3、AAX。',
          '2026 年 12 月 25 日显示价格：促销 79 €，原价 129 €。',
          '授权方式为按设备授权或 iLok。',
          '最低要求：Windows 10 64 位或 macOS 10.14，4 GB 内存。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速解答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 smart:EQ 4 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 smart:EQ 4？',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据与隐私',
        anchor: 'privacy',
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
            text: 'smart:EQ 4 是一款商业均衡器，听几秒音轨后给出可编辑的滤波曲线。',
          },
          {
            type: 'plain-terms',
            text: '选一个人声或鼓组等配置文件，播放音轨，插件就会建议如何平衡频率。',
          },
        ],
        items: [
          '维护情况：1.2.0 日期为 2026 年 10 月 28 日，上一版 1.1.1 为 2025 年 9 月 11 日。',
          '分析：至少需要 6 秒有效音频，可把上限调长。',
          '整体视图：最多十个实例组成带前、中、后三层的编组，以减少掩蔽。',
          '费用：付费闭源，读取当天为促销价。',
          '厂商：sonible GmbH，奥地利格拉茨。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或试听 smart:EQ 4，未评价音质和曲线的准确性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 smart:EQ 4 之前',
        content: '**安装前请确认 DAW、插件格式和授权方式。**',
        items: [
          '页面开头没有强调：据[常见问题](https://www.sonible.com/products/smarteq4/)，它无法在完全沙盒化的 DAW 中运行。',
          '已知限制：同一编组内所有成员必须使用同一插件类型。',
          '授权：设备授权或 iLok；1.2.0 版增加了设备和网络位置的 iLok 激活。',
          '替代方案：需要完整通道条可看 [sonible smart:chain](/zh/power-local-llm/sonible-smartchain-review)。',
          '本页补充：把 DAW 限制、系统要求和版本历史放在一起。',
        ],
        note: '所读页面没有说明分析是否可以离线进行。读取日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: '什么是 smart:EQ 4？',
        content: [
          '**smart:EQ 4 是一款均衡器，其 smart:filter 分析音频并朝目标配置文件平衡频率。** 配置文件涵盖乐器、人声、流派和你自己的参考轨；带动态行为的常规频段可与之并用或替代它。',
          'sonible 在[博客访谈](https://www.sonible.com/blog/plugins-with-ai/)中说明了 smart 系列插件的机器学习，其中包括早期 smart:EQ 3 使用的、以音频训练的神经网络，该版本已被 smart:EQ 4 取代。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        itemHeadings: true,
        content: [
          '**smart:EQ 4 在 sonible 官网销售，提供 30 天免费试用。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            '项目': '价格',
            '说明': '促销 79 €，原价 129 €；也收录于多个 sonible 套装',
          },
          {
            '项目': '试用',
            '说明': '30 天；需填写邮箱并同意条款',
          },
          {
            '项目': 'Mac',
            '说明': 'VST、VST3、AU、AAX；macOS 10.14+；原生支持 Apple Silicon',
          },
          {
            '项目': 'Windows',
            '说明': 'VST、VST3、AAX；Windows 10 64 位',
          },
          {
            '项目': '硬件',
            '说明': '4 GB 内存、Intel Core i5 或 Apple Silicon、OpenGL 3.2+',
          },
        ],
        note: '以上为 sonible 在 2026 年 12 月 25 日显示的欧元价格。支持 44.1 至 192 kHz 采样率。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          '**以下功能为 sonible 的说明，均未经测试。**',
        ],
        items: [
          '**三种滤波模式。** Track 平衡单轨，Group 减少编组内掩蔽，Track and Group 两者兼做。',
          '**远程控制。** 编组内任一实例都能查看并编辑其他实例的曲线。',
          '**曲线控制。** 平滑使效果更柔和，自适应选项跟随动态素材，还可限定频率范围。',
          '**附加工具。** 动态频段、中/侧处理、自动增益和最小延迟模式。',
          '**参考轨。** 载入的参考音频可作为目标配置文件。',
          '**1.2.0 版本。** 增加设备和网络的 iLok 激活，并改进稳定性。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据与隐私',
        content: [
          '**smart:EQ 4 是安装在本机、在 DAW 内处理音频的软件，但 sonible 页面并未明确写出分析只在你的电脑上进行。**',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文没有检查网络行为；iLok 授权涉及第三方服务，其条款未阅读。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[sonible smart:chain](/zh/power-local-llm/sonible-smartchain-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可': '付费 / 专有',
            '主要区别': '含均衡、动态、饱和与电平平衡的通道条',
          },
          {
            '应用': '[AudioSmith](/zh/power-local-llm/audiosmith-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费 / AGPL-3.0',
            '主要区别': '语音与音乐生成工具，不是均衡器',
          },
          {
            '应用': '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)',
            '平台': 'Windows、Mac、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '分离音轨，不做均衡',
          },
        ],
        note: '这些工具用途不同，均未与 smart:EQ 4 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '它需要听多久？',
            a: '至少 6 秒有效音频。若把上限调长，可在 6 秒后取结果或继续等待，也可暂停后换一段继续学习。',
          },
          {
            q: '能当普通均衡器用吗？',
            a: '可以。sonible 称常规频段可与 smart:filter 并用或替代它。',
          },
          {
            q: '有 Linux 版本吗？',
            a: '规格中只列出 Mac 和 Windows。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'smart:EQ 4 把学习型滤波器、完整的手动均衡和编组去掩蔽结合起来，适合在不完全隔离插件的 DAW 中混很多音轨的人。请在自己的环境中试用，每个编组使用同一种插件格式；如在意离线激活，请向 sonible 询问。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[smart:EQ 4 产品页](https://www.sonible.com/products/smarteq4/)：功能、常见问题、规格、更新记录和价格，2026 年 12 月 25 日读取。',
          '[sonible 博客：Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/)：配置文件与模式，2026 年 12 月 25 日读取。',
          '[sonible 博客：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/)：厂商谈机器学习，2026 年 12 月 25 日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[sonible smart:chain 评测](/zh/power-local-llm/sonible-smartchain-review)：同一厂商的通道条插件。',
          '[AudioSmith 评测](/zh/power-local-llm/audiosmith-review)：Mac 上的本地语音与音乐工作室。',
          '[本地 AI 应用目录](/zh/directory)：本地 AI 工具总目录。',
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
    title: 'smart:EQ 4: إضافة موازن صوتي بالذكاء لماك وويندوز',
    seoTitle: 'smart:EQ 4: إضافة موازن صوتي بالذكاء لماك وويندوز',
    intro: 'smart:EQ 4 إضافة معادل صوتي مدفوعة ومغلقة المصدر من [sonible](https://www.sonible.com/products/smarteq4/) في غراتس بالنمسا. تعمل داخل برنامج الصوت على Mac أو Windows، وتحلّل الإشارة لتبني منحنى ترشيح نحو ملف هدف. أحدث إصدار هو 1.2.0 بتاريخ 28 أكتوبر 2026. تستند هذه المراجعة إلى صفحات الشركة التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum الإضافة ولم تختبرها.',
    metaDescription: 'smart:EQ 4 إضافة موازن صوتي مدعومة بالذكاء الاصطناعي من sonible لماك وويندوز. الصيغ ومتطلبات النظام والسعر والترخيص.',
    twitterDescription: 'smart:EQ 4 إضافة موازن صوتي مدعومة بالذكاء الاصطناعي من sonible لماك وويندوز. الصيغ ومتطلبات النظام والسعر والترخيص.',
    audience: 'مستخدمو الاستوديو المنزلي الراغبون في معرفة إن كان smart:EQ 4 يعمل في برنامجهم وكم يكلّف قبل التجربة.',
    readTime: '4 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة smart:EQ 4',
    targetKeywords: [
      'مراجعة smart:EQ 4',
      'sonible smart:EQ 4',
      'إضافة smart eq 4',
      'معادل ذكي',
      'إضافة معادل بالذكاء الاصطناعي',
      'عزل smart eq',
      'ذكاء اصطناعي محلي للمزج',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4 هو معادل sonible المعتمد على الذكاء الاصطناعي لنظامي Mac وWindows.** **تحقّق أولًا من برنامجك: تقول sonible إنه لا يعمل في برامج الإنتاج ذات العزل الكامل لأن نسخه تتواصل عبر عمليات مشتركة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل smart:EQ 4 في كل برامج الإنتاج؟',
        answer: 'لا. تذكر الأسئلة الشائعة لدى sonible أنه لا يعمل حاليًا في برامج العزل الكامل، ولا يمكن خلط أنواع مثل AU وVST3 داخل مجموعة واحدة.',
        bullets: [
          'الصيغ: VST وVST3 وAU وAAX على Mac، وVST وVST3 وAAX على Windows.',
          'السعر المعروض في 25 ديسمبر 2026: ‏79 € في التخفيض و129 € السعر الأصلي.',
          'الترخيص مرتبط بالجهاز أو عبر iLok.',
          'الحد الأدنى: Windows 10 ‏64 بت أو macOS 10.14 وذاكرة 4 GB.',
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
        label: 'قبل تثبيت smart:EQ 4',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو smart:EQ 4؟',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'smart:EQ 4 معادل تجاري يستمع إلى المسار بضع ثوانٍ ويقترح منحنى ترشيح قابلًا للتعديل.',
          },
          {
            type: 'plain-terms',
            text: 'تختار ملفًا مثل الغناء أو الطبول وتشغّل المسار، فتقترح الإضافة كيفية موازنة الترددات.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.2.0 مؤرخ في 28 أكتوبر 2026، والسابق 1.1.1 في 11 سبتمبر 2025.',
          'التحليل: ست ثوانٍ على الأقل من صوت فعلي، ويمكن رفع الحد الأقصى.',
          'نظرة على المزج: حتى عشر نسخ في مجموعة بثلاث طبقات لتقليل الحجب بين المسارات.',
          'التكلفة: مدفوعة ومغلقة المصدر، وكانت بسعر مخفّض يوم القراءة.',
          'المطوّر: sonible GmbH في غراتس بالنمسا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum معادل smart:EQ 4 ولم تشغّله ولم تستمع إليه، ولا تقيّم الصوت أو دقة المنحنيات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت smart:EQ 4',
        content: '**تحقّق قبل التثبيت من برنامجك وصيغة الإضافة وطريقة الترخيص.**',
        items: [
          'ما لا يرد في أعلى الصفحة: لا يعمل في برامج العزل الكامل، وفق [الأسئلة الشائعة](https://www.sonible.com/products/smarteq4/).',
          'قيد معروف: يجب أن يستخدم كل أعضاء المجموعة نوع الإضافة نفسه.',
          'الترخيص: مرتبط بالجهاز أو عبر iLok، وأضاف الإصدار 1.2.0 تفعيل iLok على الجهاز وعبر الشبكة.',
          'بديل: [sonible smart:chain](/ar/power-local-llm/sonible-smartchain-review) إن أردت معالج قناة كاملًا.',
          'ما تضيفه هذه الصفحة: قيود البرامج والمتطلبات وسجل الإصدارات معًا.',
        ],
        note: 'لا تذكر الصفحات المقروءة إن كان التحليل يعمل دون إنترنت. قُرئت في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: 'ما هو smart:EQ 4؟',
        content: [
          '**smart:EQ 4 معادل يحلّل فيه smart:filter الصوت ويوازن الترددات نحو ملف هدف.** تشمل الملفات الآلات والأصوات والأنماط ومسارات مرجعية خاصة بك، وتعمل نطاقات تقليدية ذات سلوك ديناميكي إلى جانبه أو بدلًا منه.',
          'تشرح sonible التعلّم الآلي في إضافاتها smart ضمن [مقابلة على مدونتها](https://www.sonible.com/blog/plugins-with-ai/)، ومنه شبكة عصبية دُرّبت على الصوت في smart:EQ 3 السابق الذي حلّ محله smart:EQ 4.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُباع smart:EQ 4 على موقع sonible مع تجربة مجانية 30 يومًا.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع',
            'التفاصيل': '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': '79 € في التخفيض و129 € أصلًا، وضمن حزم sonible',
          },
          {
            'البند': 'التجربة',
            'التفاصيل': '30 يومًا مع بريد إلكتروني وقبول الشروط',
          },
          {
            'البند': 'Mac',
            'التفاصيل': 'VST وVST3 وAU وAAX على macOS 10.14+ وأصليًا على Apple Silicon',
          },
          {
            'البند': 'Windows',
            'التفاصيل': 'VST وVST3 وAAX على Windows 10 ‏64 بت',
          },
          {
            'البند': 'العتاد',
            'التفاصيل': 'ذاكرة 4 GB ومعالج i5 أو Apple Silicon وOpenGL 3.2+',
          },
        ],
        note: 'هذه أسعار sonible باليورو كما ظهرت في 25 ديسمبر 2026. تُدعم معدلات 44.1 إلى 192 kHz.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**هذه الوظائف وفق وصف sonible، ولم يُختبر أي منها.**',
        ],
        items: [
          '**ثلاثة أنماط ترشيح.** ‏Track يوازن إشارة واحدة، وGroup يقلل الحجب داخل المجموعة، وTrack and Group يجمع بينهما.',
          '**تحكم عن بُعد.** أي نسخة في المجموعة ترى منحنيات الأخرى وتعدّلها.',
          '**ضبط المنحنى.** التنعيم يلطّف النتيجة، وخيار تكيّفي يتبع المادة الديناميكية، ويمكن تحديد نطاق الترددات.',
          '**أدوات إضافية.** نطاقات ديناميكية ومعالجة Mid/Side وموازنة كسب تلقائية ووضع أدنى تأخير.',
          '**مسارات مرجعية.** يمكن أن يصبح المرجع المحمَّل ملف الهدف.',
          '**الإصدار 1.2.0.** يضيف تفعيل iLok على الجهاز والشبكة وتحسينات للاستقرار.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'البيانات والخصوصية',
        content: [
          '**smart:EQ 4 برنامج مثبّت يعالج الصوت داخل برنامج الإنتاج، لكن صفحات sonible لا تنصّ صراحة على أن التحليل يبقى على جهازك.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يُفحص سلوك الشبكة، ويمر ترخيص iLok بخدمة خارجية لم تُقرأ شروطها.',
          },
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
            'التطبيق': '[sonible smart:chain](/ar/power-local-llm/sonible-smartchain-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'مدفوعة / مملوكة',
            'الفرق الرئيسي': 'معالج قناة بمعادل وديناميكا وتشبّع ومستويات',
          },
          {
            'التطبيق': '[AudioSmith](/ar/power-local-llm/audiosmith-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'استوديو صوت وموسيقى وليس معادلًا',
          },
          {
            'التطبيق': '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)',
            'المنصات': 'Windows وMac وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'يفصل المسارات ولا يعادلها',
          },
        ],
        note: 'هذه أدوات بوظائف مختلفة، ولم يُختبر أي منها مقابل smart:EQ 4.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم من الوقت يحتاج للاستماع؟',
            a: 'ست ثوانٍ على الأقل من صوت فعلي. ومع حد أقصى أطول يمكنك أخذ النتيجة بعد ست ثوانٍ أو الانتظار، أو الإيقاف المؤقت والمتابعة في مقطع آخر.',
          },
          {
            q: 'هل يمكن استخدامه معادلًا عاديًا؟',
            a: 'نعم. تقول sonible إن النطاقات القياسية تعمل مع smart:filter أو بدلًا منه.',
          },
          {
            q: 'هل يوجد إصدار لنظام Linux؟',
            a: 'تذكر المواصفات Mac وWindows فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يجمع smart:EQ 4 بين مرشّح متعلَّم ومعادل يدوي كامل وإزالة الحجب داخل المجموعات. يناسب من يمزج مسارات كثيرة في برنامج لا يعزل الإضافات كليًا. جرّبه في إعدادك، واستخدم صيغة واحدة لكل مجموعة، واسأل عن التفعيل دون اتصال إن كان يهمك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة smart:EQ 4](https://www.sonible.com/products/smarteq4/): الوظائف والأسئلة الشائعة والمواصفات وسجل التغييرات والأسعار، قُرئت في 25 ديسمبر 2026.',
          '[مدونة sonible: ‏Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): الملفات والأنماط، قُرئت في 25 ديسمبر 2026.',
          '[مدونة sonible: ‏Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): المطوّر عن التعلّم الآلي، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة sonible smart:chain](/ar/power-local-llm/sonible-smartchain-review): معالج القناة من الشركة نفسها.',
          '[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review): استوديو محلي للصوت والموسيقى على Mac.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل للأدوات المحلية.',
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
    title: 'smart:EQ 4: Mac·Windows용 AI 이퀄라이저',
    seoTitle: 'smart:EQ 4: Mac·Windows용 AI 이퀄라이저',
    intro: 'smart:EQ 4는 오스트리아 그라츠의 [sonible](https://www.sonible.com/products/smarteq4/)이 판매하는 유료 비공개 소스 이퀄라이저 플러그인입니다. Mac 또는 Windows의 오디오 프로그램 안에서 작동하며 신호를 분석해 목표 프로필에 맞춘 필터 커브를 만듭니다. 최신 버전은 2026년 10월 28일자 1.2.0입니다. 이 리뷰는 2026년 12월 25일에 확인한 제조사 페이지를 바탕으로 하며, PromptQuorum은 플러그인을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'smart:EQ 4는 sonible의 AI 기반 이퀄라이저 플러그인으로 Mac과 Windows를 지원합니다. 포맷, 시스템 요구 사항, 가격, 라이선스를 정리했습니다.',
    twitterDescription: 'smart:EQ 4는 sonible의 AI 기반 이퀄라이저 플러그인으로 Mac과 Windows를 지원합니다. 포맷, 시스템 요구 사항, 가격, 라이선스를 정리했습니다.',
    audience: '체험판 전에 smart:EQ 4가 자신의 DAW에서 작동하는지와 가격을 알고 싶은 홈 스튜디오 사용자.',
    readTime: '4분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:EQ 4 리뷰',
    targetKeywords: [
      'smart:EQ 4 리뷰',
      'sonible smart:EQ 4',
      'smart eq 4 플러그인',
      '지능형 이퀄라이저 플러그인',
      'AI EQ 플러그인',
      'smart eq 샌드박스',
      '로컬 AI 믹싱',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**smart:EQ 4는 Mac과 Windows용 sonible의 AI 이퀄라이저입니다.** **먼저 DAW를 확인하세요. sonible에 따르면 인스턴스가 공유 프로세스로 통신하기 때문에 완전히 샌드박스 처리하는 DAW에서는 작동하지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'smart:EQ 4는 모든 DAW에서 작동하나요?',
        answer: '아닙니다. sonible FAQ는 현재로서는 완전 샌드박스 DAW에서 작동하지 않는다고 안내합니다. AU와 VST3처럼 다른 형식을 한 그룹에 섞을 수도 없습니다.',
        bullets: [
          '형식: Mac은 VST·VST3·AU·AAX, Windows는 VST·VST3·AAX.',
          '2026년 12월 25일 표시 가격: 할인 79 €, 정가 129 €.',
          '라이선스는 기기 인증 또는 iLok.',
          '최소 사양: Windows 10 64비트 또는 macOS 10.14, RAM 4 GB.',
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
        label: 'smart:EQ 4 설치 전 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'smart:EQ 4란 무엇인가요?',
        anchor: 'what-is-smart-eq-4',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터와 개인정보',
        anchor: 'privacy',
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
            text: 'smart:EQ 4는 트랙을 몇 초 듣고 편집 가능한 필터 커브를 제안하는 상용 이퀄라이저입니다.',
          },
          {
            type: 'plain-terms',
            text: '보컬이나 드럼 같은 프로필을 고르고 트랙을 재생하면 주파수 균형을 맞추는 방법을 제안합니다.',
          },
        ],
        items: [
          '유지 관리: 1.2.0은 2026년 10월 28일자이며 이전 1.1.1은 2025년 9월 11일자입니다.',
          '분석: 유효한 오디오가 최소 6초 필요하며 최대 시간을 늘릴 수 있습니다.',
          '믹스 보기: 최대 10개 인스턴스가 앞·중간·뒤 3층 그룹을 이뤄 마스킹을 줄입니다.',
          '비용: 유료 비공개 소스이며 확인일에는 할인 가격이었습니다.',
          '제조사: sonible GmbH, 오스트리아 그라츠.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 smart:EQ 4를 설치, 실행, 청취하지 않았으며 음질과 커브의 정확성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'smart:EQ 4 설치 전 확인할 점',
        content: '**설치 전에 DAW, 플러그인 형식, 라이선스 방식을 확인하세요.**',
        items: [
          '페이지 상단에서 강조하지 않는 점: [FAQ](https://www.sonible.com/products/smarteq4/)에 따르면 완전 샌드박스 DAW에서는 작동하지 않습니다.',
          '알려진 제한: 한 그룹의 모든 구성원은 같은 플러그인 형식을 써야 합니다.',
          '라이선스: 기기 인증 또는 iLok. 1.2.0에서 기기·네트워크 위치의 iLok 활성화가 추가되었습니다.',
          '대안: 채널 스트립 전체가 필요하면 [sonible smart:chain](/ko/power-local-llm/sonible-smartchain-review).',
          '이 페이지가 더하는 것: DAW 제한, 요구 사항, 버전 이력을 함께 정리했습니다.',
        ],
        note: '확인한 페이지에는 인터넷 없이 분석되는지 나와 있지 않습니다. 2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-smart-eq-4',
        title: 'smart:EQ 4란 무엇인가요?',
        content: [
          '**smart:EQ 4는 smart:filter가 오디오를 분석해 목표 프로필에 맞춰 주파수를 정돈하는 이퀄라이저입니다.** 악기, 보컬, 장르, 직접 고른 레퍼런스 트랙 프로필이 있으며, 다이내믹 동작하는 일반 밴드를 함께 또는 대신 쓸 수 있습니다.',
          'sonible은 [블로그 인터뷰](https://www.sonible.com/blog/plugins-with-ai/)에서 smart 플러그인의 머신러닝을 설명합니다. smart:EQ 4가 대체한 이전 smart:EQ 3은 오디오로 학습한 신경망을 사용했습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**smart:EQ 4는 30일 무료 체험과 함께 sonible 웹사이트에서 판매됩니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[sonible.com/products/smarteq4](https://www.sonible.com/products/smarteq4/)',
          },
          {
            '항목': '가격',
            '내용': '할인 79 €, 정가 129 €. sonible 번들에도 포함',
          },
          {
            '항목': '체험',
            '내용': '30일. 이메일과 약관 동의 필요',
          },
          {
            '항목': 'Mac',
            '내용': 'VST, VST3, AU, AAX. macOS 10.14 이상, Apple Silicon 네이티브',
          },
          {
            '항목': 'Windows',
            '내용': 'VST, VST3, AAX. Windows 10 64비트',
          },
          {
            '항목': '하드웨어',
            '내용': 'RAM 4 GB, Intel Core i5 또는 Apple Silicon, OpenGL 3.2+',
          },
        ],
        note: '2026년 12월 25일에 표시된 sonible의 유로 가격입니다. 44.1~192 kHz를 지원합니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**다음은 sonible이 설명하는 기능이며 검증하지 않았습니다.**',
        ],
        items: [
          '**세 가지 필터 모드.** Track은 한 신호를 보정하고 Group은 그룹 내 마스킹을 줄이며 Track and Group은 둘 다 합니다.',
          '**원격 제어.** 그룹의 어느 인스턴스에서든 다른 커브를 보고 편집합니다.',
          '**커브 조절.** 스무딩으로 부드럽게 하고, 적응 옵션이 동적인 소재를 따라가며, 주파수 범위를 제한할 수 있습니다.',
          '**추가 도구.** 다이내믹 밴드, Mid/Side, 오토 게인, 최소 지연 모드.',
          '**레퍼런스 트랙.** 불러온 레퍼런스를 목표 프로필로 만들 수 있습니다.',
          '**버전 1.2.0.** 기기·네트워크 iLok 활성화와 안정성 개선이 추가되었습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터와 개인정보',
        content: [
          '**smart:EQ 4는 DAW 안에서 오디오를 처리하는 설치형 소프트웨어이지만, 분석이 사용자 컴퓨터에만 머문다고 sonible 페이지에 명시되어 있지는 않습니다.**',
        ],
        callouts: [
          {
            type: 'note',
            text: '네트워크 동작은 조사하지 않았습니다. iLok 라이선스는 외부 서비스를 사용하며 해당 약관은 확인하지 않았습니다.',
          },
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
            '앱': '[sonible smart:chain](/ko/power-local-llm/sonible-smartchain-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료 / 독점',
            '주요 차이': 'EQ, 다이내믹, 새추레이션, 레벨을 묶은 채널 스트립',
          },
          {
            '앱': '[AudioSmith](/ko/power-local-llm/audiosmith-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '음성·음악 생성 도구로 이퀄라이저가 아님',
          },
          {
            '앱': '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '스템을 분리하며 EQ는 하지 않음',
          },
        ],
        note: '용도가 다른 도구들이며 smart:EQ 4와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '얼마나 들려줘야 하나요?',
            a: '유효한 오디오가 최소 6초입니다. 최대 시간을 늘리면 6초 뒤 결과를 받거나 기다릴 수 있고, 일시정지 후 다른 구간에서 이어 학습할 수도 있습니다.',
          },
          {
            q: '일반 이퀄라이저로도 쓸 수 있나요?',
            a: '네. sonible에 따르면 표준 밴드는 smart:filter와 함께 또는 대신 작동합니다.',
          },
          {
            q: 'Linux 버전이 있나요?',
            a: '사양에는 Mac과 Windows만 나와 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'smart:EQ 4는 학습형 필터, 완전한 수동 이퀄라이저, 그룹 마스킹 해소를 결합합니다. 플러그인을 완전히 격리하지 않는 DAW에서 많은 트랙을 믹싱하는 사람에게 맞습니다. 자신의 환경에서 체험하고 그룹마다 한 가지 형식만 쓰며, 오프라인 인증이 중요하면 문의하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[smart:EQ 4 제품 페이지](https://www.sonible.com/products/smarteq4/): 기능, FAQ, 사양, 변경 기록, 가격. 2026년 12월 25일 확인.',
          '[sonible 블로그: Everything that’s new in smart:EQ 4](https://www.sonible.com/blog/everything-new-smarteq4/): 프로필과 모드. 2026년 12월 25일 확인.',
          '[sonible 블로그: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): 제조사의 머신러닝 설명. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[sonible smart:chain 리뷰](/ko/power-local-llm/sonible-smartchain-review): 같은 제조사의 채널 스트립.',
          '[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac용 로컬 음성·음악 스튜디오.',
          '[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
