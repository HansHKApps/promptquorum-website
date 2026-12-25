// sonible smart:chain Review: AI-assisted channel strip plug-in (sonible GmbH)
// Slug: sonible-smartchain-review
// Sources (all read 2026-12-25, no hands-on testing): sonible.com/products/smartchain (features, FAQ, specs, changelog 1.0.0 to 1.1.0, prices in EUR),
// sonible.com/blog/plugins-with-ai (maker on machine learning; written about smart:EQ 3), sonible.com/impressum and /privacy-policy.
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
    originalSource: 'https://www.sonible.com/products/smartchain/',
    nugget: {
      angle: 'Low Latency mode drops Gate and De-Esser',
      fact: 'sonible’s FAQ says Low Latency mode runs with zero latency but disables Gate, De-Esser/De-Harsh and oversampling.',
      sourceUrl: 'https://www.sonible.com/products/smartchain/',
      readDate: '2026-12-25',
    },
    title: 'smart:chain Review: Low Latency Drops Gate and De-Esser',
    seoTitle: 'smart:chain Review: Low Latency Drops Gate and De-Esser',
    intro: 'smart:chain is a paid, closed-source channel strip plug-in from [sonible](https://www.sonible.com/products/smartchain/), a company in Graz, Austria. It runs inside your audio software on Mac or Windows and, according to sonible, analyses a track to suggest settings for its processors. The latest version is 1.1.0, dated 28 September 2026. This review is based on sonible’s own pages, read on 25 December 2026; PromptQuorum has not installed or tested the plug-in.',
    metaDescription: 'smart:chain review: sonible’s AI-assisted channel strip, what Low Latency mode switches off, formats, price, trial terms and what stays unstated.',
    twitterDescription: 'sonible’s smart:chain: AI-assisted channel strip. Low Latency mode switches off Gate and De-Esser. Formats, price and open questions.',
    audience: 'Home and project studio users who want to know what smart:chain needs, what it costs and where it limits them before starting the trial.',
    readTime: '4 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain review',
    targetKeywords: [
      'smart:chain review',
      'sonible smart:chain',
      'smart chain plugin',
      'sonible channel strip',
      'ai channel strip plugin',
      'smart:chain low latency',
      'local ai mixing plugin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chain is sonible’s AI-assisted channel strip plug-in for Mac and Windows.** **If you record or monitor through it, note that the zero-latency mode switches off the Gate and the De-Esser/De-Harsh.**',
    quickAnswerTop: {
      en: {
        question: 'Can you record through smart:chain without latency?',
        answer: 'Yes, with a trade-off: sonible’s FAQ says Low Latency mode processes with zero latency, but Gate, De-Esser/De-Harsh and oversampling are unavailable while it is on.',
        bullets: [
          'Formats: VST3, AU and AAX on Mac; VST3 and AAX on Windows.',
          'Price shown on 25 December 2026: 99 € on sale, 179 € list.',
          'A 30-day trial is offered; the form asks for an e-mail address.',
          'No Linux or VST2 version is listed.',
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
        label: 'Before You Install smart:chain',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is smart:chain?',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chain is a commercial plug-in that analyses audio in your DAW and proposes starting settings for a fixed chain of mixing processors.',
          },
          {
            type: 'plain-terms',
            text: 'You put it on a track, let it listen, and it gives you a first sound that you can then change knob by knob.',
          },
        ],
        items: [
          'Maintenance: version 1.1.0 is dated 28 September 2026; the first release, 1.0.0, is dated 26 August 2026.',
          'Processors: eight connected modules, including EQ, compressor, de-harsh/de-esser, gate, saturation and level rider.',
          'Mix view: instances talk to each other for Groups, depth layers and project-wide Auto Leveling.',
          'Cost: paid and closed source, with a sale price on the day it was read.',
          'Maker: sonible GmbH, Graz, Austria.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or listened to smart:chain. Sound quality and the usefulness of its suggestions are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install smart:chain',
        content: '**Check the latency mode, your plug-in format and the trial terms before you install.**',
        items: [
          'Not said at the top of the page: Low Latency mode disables Gate, De-Esser/De-Harsh and oversampling, per sonible’s [FAQ](https://www.sonible.com/products/smartchain/).',
          'Known limits: the module order is fixed, third-party plug-ins cannot be loaded into it, and a Group holds up to ten instances.',
          'Be careful: the pages read do not state the activation method, whether the analysis works without internet, or what data the plug-in sends.',
          'Alternatives: [sonible smart:EQ 4](/power-local-llm/sonible-smarteq-review) if you only need the equalizer.',
          'What this page adds: the latency trade-off, the version history and the open points in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: 'What Is smart:chain?',
        content: [
          '**smart:chain is an intelligent channel strip: one plug-in with several mixing processors that share a single analysis of the audio.** sonible calls it AI-assistive and says every parameter stays editable.',
          'sonible has described the machine learning behind its smart plug-ins, including neural networks trained on audio, in a [blog interview](https://www.sonible.com/blog/plugins-with-ai/). That text refers to the earlier smart:EQ 3, not to smart:chain.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**smart:chain is sold on sonible’s website as a paid plug-in with a 30-day trial.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            Item: 'Price',
            Details: '99 € during a sale, 179 € list price; also part of the Studio Bundle',
          },
          {
            Item: 'Trial',
            Details: '30 days without limitations, per sonible; e-mail and consent required',
          },
          {
            Item: 'Mac',
            Details: 'VST3, AU, AAX; macOS 11 or newer',
          },
          {
            Item: 'Windows',
            Details: 'VST3, AAX',
          },
          {
            Item: 'Privacy policy',
            Details: '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: 'Prices are sonible’s euro prices as shown on 25 December 2026 and can change when the sale ends.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**These functions are described by sonible; none has been tested.**',
        ],
        items: [
          '**Starting points.** One analysis of the audio sets up the modules, with sound-shaping controls to try other directions.',
          '**Depth staging.** Instances can be placed in Front, Middle or Back layers inside a Group, which changes EQ, compressor behaviour and level.',
          '**Auto Leveling.** Levels of all learned instances are balanced by genre profile, with Mix, Group and Track trim.',
          '**Learning advice.** sonible says to pick the right profile and learn on a passage where the instrument plays clearly.',
          '**One place per track.** The FAQ warns against using it on a bus and its single tracks at once.',
          '**Version 1.1.0.** Adds profile selection, mute, solo and trim in the instance overview, plus crash and stability fixes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data and Privacy',
        content: [
          '**smart:chain is installed software that processes audio inside your DAW, but sonible’s pages do not say in words that the analysis stays on your computer.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No network behaviour was inspected. sonible’s privacy policy was read for the company address; the pages read do not document what the plug-in itself transmits.',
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
            App: '[sonible smart:EQ 4](/power-local-llm/sonible-smarteq-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Paid / closed source',
            'Key difference': 'Equalizer only, with more detailed EQ control',
          },
          {
            App: '[AudioSmith](/power-local-llm/audiosmith-review)',
            Platforms: 'Mac',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Voice and music generation studio, not a mixing plug-in',
          },
          {
            App: '[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Separates stems; does not mix them',
          },
        ],
        note: 'These tools do different jobs; none was tested against smart:chain.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is smart:chain the same as running sonible’s single plug-ins?',
            a: 'No. sonible says the modules share one analysis in a fixed signal flow and need less CPU than the separate plug-ins, which in turn offer more detailed controls.',
          },
          {
            q: 'Can I load my other sonible plug-ins into it?',
            a: 'No. sonible states that it is not a plug-in host, so neither its own nor third-party plug-ins can be loaded.',
          },
          {
            q: 'Is there a Linux version?',
            a: 'The specifications list only Mac and Windows formats.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'smart:chain puts several assisted mixing processors and a session-wide level balance into one plug-in. It fits mixing work better than tracking if you rely on the gate or de-esser, because both are off in the zero-latency mode. Test it in your own DAW during the trial and ask sonible about activation and offline use if those matter to you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[smart:chain product page](https://www.sonible.com/products/smartchain/): features, FAQ, specifications, changelog and prices, read 25 December 2026.',
          '[sonible blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): the maker on machine learning, read 25 December 2026.',
          '[sonible legal information](https://www.sonible.com/impressum/): company address, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[sonible smart:EQ 4 Review](/power-local-llm/sonible-smarteq-review): the intelligent equalizer from the same maker.',
          '[AudioSmith Review](/power-local-llm/audiosmith-review): a local voice and music studio for Mac.',
          '[Local AI App Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'smart:chain Review: Low Latency Drops Gate and De-Esser',
      description: 'smart:chain review: sonible’s AI-assisted channel strip, what Low Latency mode switches off, formats, price, trial terms and what stays unstated.',
      url: 'https://www.promptquorum.com/power-local-llm/sonible-smartchain-review',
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
        audienceType: 'Home and project studio users choosing a mixing plug-in',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'smart:chain',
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
          name: 'AI-assisted mixing',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/sonible-smartchain-review',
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
          name: 'smart:chain Review',
          item: 'https://www.promptquorum.com/power-local-llm/sonible-smartchain-review',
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
    title: 'smart:chain Test: Ohne Latenz fehlen Gate und De-Esser',
    seoTitle: 'smart:chain Test: Ohne Latenz fehlen Gate und De-Esser',
    intro: 'smart:chain ist ein kostenpflichtiges Channel-Strip-Plug-in mit geschlossenem Quellcode von [sonible](https://www.sonible.com/products/smartchain/) aus Graz. Es läuft in Ihrer Audiosoftware unter macOS oder Windows und analysiert laut sonible eine Spur, um Einstellungen für seine Prozessoren vorzuschlagen. Die neueste Version ist 1.1.0 vom 28. September 2026. Dieser Test stützt sich auf die Seiten des Herstellers, gelesen am 25. Dezember 2026; PromptQuorum hat das Plug-in weder installiert noch getestet.',
    metaDescription: 'smart:chain im Check: sonibles KI-gestützter Channel Strip, was der Low-Latency-Modus abschaltet, Formate, Preis, Testversion und offene Punkte.',
    twitterDescription: 'smart:chain von sonible: KI-gestützter Channel Strip. Im Low-Latency-Modus fehlen Gate und De-Esser. Formate, Preis, offene Fragen.',
    audience: 'Nutzer von Heim- und Projektstudios, die vor der Testversion wissen wollen, was smart:chain braucht, kostet und wo es Grenzen setzt.',
    readTime: '4 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain Test',
    targetKeywords: [
      'smart:chain Test',
      'sonible smart:chain',
      'smart chain Plugin',
      'sonible Channel Strip',
      'KI Channel Strip Plugin',
      'smart:chain Latenz',
      'lokale KI Mixing Plugin',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chain ist das KI-gestützte Channel-Strip-Plug-in von sonible für macOS und Windows.** **Wer darüber aufnimmt oder abhört, sollte wissen: Im latenzfreien Modus sind Gate und De-Esser/De-Harsh abgeschaltet.**',
    quickAnswerTop: {
      de: {
        question: 'Kann man mit smart:chain latenzfrei aufnehmen?',
        answer: 'Ja, mit Einschränkung: Laut den FAQ von sonible arbeitet der Low-Latency-Modus ohne Latenz, Gate, De-Esser/De-Harsh und Oversampling stehen dann aber nicht zur Verfügung.',
        bullets: [
          'Formate: VST3, AU und AAX auf dem Mac; VST3 und AAX unter Windows.',
          'Preis am 25. Dezember 2026: 99 € im Angebot, 179 € Listenpreis.',
          'Es gibt eine 30-tägige Testversion; das Formular verlangt eine E-Mail-Adresse.',
          'Eine Linux- oder VST2-Version ist nicht aufgeführt.',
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
        label: 'Bevor Sie smart:chain installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist smart:chain?',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chain ist ein kommerzielles Plug-in, das Audio in Ihrer DAW analysiert und Ausgangseinstellungen für eine feste Kette von Mixing-Prozessoren vorschlägt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie legen es auf eine Spur, lassen es zuhören und erhalten einen ersten Klang, den Sie dann Regler für Regler ändern.',
          },
        ],
        items: [
          'Pflege: Version 1.1.0 ist auf den 28. September 2026 datiert, die erste Version 1.0.0 auf den 26. August 2026.',
          'Prozessoren: acht verbundene Module, darunter EQ, Kompressor, De-Harsh/De-Esser, Gate, Sättigung und Level Rider.',
          'Mix-Ansicht: Instanzen tauschen sich für Gruppen, Tiefenebenen und projektweites Auto Leveling aus.',
          'Kosten: kostenpflichtig und nicht quelloffen, beim Abruf mit Aktionspreis.',
          'Hersteller: sonible GmbH, Graz, Österreich.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat smart:chain nicht installiert, ausgeführt oder angehört. Klangqualität und Nutzen der Vorschläge werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie smart:chain installieren',
        content: '**Prüfen Sie vor der Installation den Latenzmodus, Ihr Plug-in-Format und die Testbedingungen.**',
        items: [
          'Steht nicht oben auf der Seite: Der Low-Latency-Modus deaktiviert laut den [FAQ](https://www.sonible.com/products/smartchain/) Gate, De-Esser/De-Harsh und Oversampling.',
          'Bekannte Grenzen: Die Modulreihenfolge ist fest, fremde Plug-ins lassen sich nicht laden, und eine Gruppe fasst bis zu zehn Instanzen.',
          'Vorsicht: Die gelesenen Seiten nennen weder das Aktivierungsverfahren noch, ob die Analyse ohne Internet arbeitet oder welche Daten das Plug-in sendet.',
          'Alternativen: [sonible smart:EQ 4](/de/power-local-llm/sonible-smarteq-review), wenn Sie nur den Equalizer brauchen.',
          'Was diese Seite ergänzt: die Latenz-Abwägung, die Versionshistorie und die offenen Punkte an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: 'Was ist smart:chain?',
        content: [
          '**smart:chain ist ein intelligenter Channel Strip: ein Plug-in mit mehreren Mixing-Prozessoren, die sich eine gemeinsame Analyse des Audiosignals teilen.** sonible nennt es KI-unterstützt und gibt an, dass jeder Parameter editierbar bleibt.',
          'Das maschinelle Lernen hinter seinen smart-Plug-ins, darunter auf Audio trainierte neuronale Netze, beschreibt sonible in einem [Blog-Interview](https://www.sonible.com/blog/plugins-with-ai/). Der Text bezieht sich auf das frühere smart:EQ 3, nicht auf smart:chain.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        itemHeadings: true,
        content: [
          '**smart:chain wird auf der Website von sonible als kostenpflichtiges Plug-in mit 30-tägiger Testversion verkauft.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            Punkt: 'Preis',
            Angaben: '99 € im Angebot, 179 € Listenpreis; auch im Studio Bundle',
          },
          {
            Punkt: 'Testversion',
            Angaben: '30 Tage ohne Einschränkungen laut sonible; E-Mail und Zustimmung nötig',
          },
          {
            Punkt: 'Mac',
            Angaben: 'VST3, AU, AAX; ab macOS 11',
          },
          {
            Punkt: 'Windows',
            Angaben: 'VST3, AAX',
          },
          {
            Punkt: 'Datenschutz',
            Angaben: '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: 'Es handelt sich um die Euro-Preise von sonible vom 25. Dezember 2026; sie können sich nach Ende der Aktion ändern.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Funktionen beschreibt sonible; keine wurde getestet.**',
        ],
        items: [
          '**Ausgangspunkte.** Eine Analyse des Signals richtet die Module ein, Klangregler erlauben andere Richtungen.',
          '**Tiefenstaffelung.** Instanzen lassen sich in einer Gruppe auf vordere, mittlere oder hintere Ebene legen, was EQ, Kompressorverhalten und Pegel verändert.',
          '**Auto Leveling.** Die Pegel aller gelernten Instanzen werden nach Genre-Profil ausbalanciert, mit Mix-, Gruppen- und Spur-Trim.',
          '**Hinweis zum Lernen.** sonible rät, das richtige Profil zu wählen und an einer Stelle zu lernen, an der das Instrument klar spielt.',
          '**Nur einmal pro Signal.** Die FAQ raten davon ab, es gleichzeitig auf einem Bus und dessen Einzelspuren zu nutzen.',
          '**Version 1.1.0.** Ergänzt Profilwahl, Mute, Solo und Trim in der Instanzübersicht sowie Absturz- und Stabilitätskorrekturen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Daten und Datenschutz',
        content: [
          '**smart:chain ist installierte Software, die Audio in Ihrer DAW verarbeitet, doch die Seiten von sonible sagen nicht ausdrücklich, dass die Analyse auf Ihrem Rechner bleibt.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das Netzwerkverhalten wurde nicht untersucht. Die Datenschutzerklärung wurde für die Firmenanschrift gelesen; was das Plug-in selbst überträgt, ist auf den gelesenen Seiten nicht dokumentiert.',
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
            App: '[sonible smart:EQ 4](/de/power-local-llm/sonible-smarteq-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Kostenpflichtig / proprietär',
            'Wichtigster Unterschied': 'Nur Equalizer, mit detaillierterer EQ-Kontrolle',
          },
          {
            App: '[AudioSmith](/de/power-local-llm/audiosmith-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Studio für Stimme und Musik, kein Mixing-Plug-in',
          },
          {
            App: '[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Trennt Stems, mischt sie nicht',
          },
        ],
        note: 'Die Werkzeuge erfüllen verschiedene Aufgaben; keines wurde gegen smart:chain getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist smart:chain dasselbe wie die einzelnen Plug-ins von sonible?',
            a: 'Nein. Laut sonible teilen sich die Module eine Analyse in fester Signalkette und brauchen weniger CPU als die Einzel-Plug-ins, die wiederum feinere Regler bieten.',
          },
          {
            q: 'Kann ich andere sonible-Plug-ins darin laden?',
            a: 'Nein. sonible erklärt, dass es kein Plug-in-Host ist; weder eigene noch fremde Plug-ins lassen sich laden.',
          },
          {
            q: 'Gibt es eine Linux-Version?',
            a: 'Die technischen Daten nennen nur Formate für Mac und Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'smart:chain vereint mehrere unterstützte Mixing-Prozessoren und eine projektweite Pegelbalance in einem Plug-in. Wer auf Gate oder De-Esser angewiesen ist, nutzt es eher beim Mischen als beim Aufnehmen, denn im latenzfreien Modus sind beide aus. Testen Sie es in Ihrer DAW und fragen Sie sonible nach Aktivierung und Offline-Betrieb, falls das für Sie zählt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Produktseite smart:chain](https://www.sonible.com/products/smartchain/): Funktionen, FAQ, Daten, Änderungsprotokoll und Preise, gelesen am 25. Dezember 2026.',
          '[sonible-Blog: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): der Hersteller über maschinelles Lernen, gelesen am 25. Dezember 2026.',
          '[Impressum von sonible](https://www.sonible.com/impressum/): Firmenanschrift, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[sonible smart:EQ 4 im Test](/de/power-local-llm/sonible-smarteq-review): der intelligente Equalizer desselben Herstellers.',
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
    title: 'smart:chain : sans latence, ni gate ni de-esser',
    seoTitle: 'Avis smart:chain : sans latence, ni gate ni de-esser',
    intro: 'smart:chain est un plug-in de tranche de console payant et propriétaire de [sonible](https://www.sonible.com/products/smartchain/), entreprise de Graz, en Autriche. Il fonctionne dans votre logiciel audio sur Mac ou Windows et, selon sonible, analyse une piste pour proposer des réglages à ses processeurs. La version la plus récente est la 1.1.0, datée du 28 septembre 2026. Cet avis repose sur les pages de l’éditeur, lues le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé le plug-in.',
    metaDescription: 'Avis smart:chain : la tranche assistée par IA de sonible, ce que coupe le mode basse latence, les formats, le prix, l’essai et les points flous.',
    twitterDescription: 'smart:chain de sonible : tranche assistée par IA. Le mode basse latence coupe gate et de-esser. Formats, prix et questions ouvertes.',
    audience: 'Utilisateurs de home studio qui veulent connaître les exigences, le prix et les limites de smart:chain avant de lancer l’essai.',
    readTime: '4 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain avis',
    targetKeywords: [
      'smart:chain avis',
      'sonible smart:chain',
      'plugin smart chain',
      'tranche de console sonible',
      'plugin mixage IA',
      'smart:chain latence',
      'IA locale mixage',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chain est la tranche de console assistée par IA de sonible pour Mac et Windows.** **Si vous enregistrez à travers ce plug-in, sachez que le mode sans latence désactive le gate et le de-esser/de-harsh.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on enregistrer sans latence avec smart:chain ?',
        answer: 'Oui, avec une contrepartie : la FAQ de sonible indique que le mode Low Latency traite sans latence, mais que le gate, le de-esser/de-harsh et le suréchantillonnage sont alors indisponibles.',
        bullets: [
          'Formats : VST3, AU et AAX sur Mac ; VST3 et AAX sous Windows.',
          'Prix affiché le 25 décembre 2026 : 99 € en promotion, 179 € au tarif normal.',
          'Un essai de 30 jours est proposé ; le formulaire demande une adresse e-mail.',
          'Aucune version Linux ou VST2 n’est indiquée.',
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
        label: 'Avant d’installer smart:chain',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que smart:chain ?',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chain est un plug-in commercial qui analyse l’audio dans votre DAW et propose des réglages de départ pour une chaîne fixe de processeurs de mixage.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’insérez sur une piste, vous le laissez écouter et il vous donne un premier son que vous ajustez ensuite bouton par bouton.',
          },
        ],
        items: [
          'Suivi : la version 1.1.0 est datée du 28 septembre 2026 ; la première, 1.0.0, du 26 août 2026.',
          'Processeurs : huit modules reliés, dont EQ, compresseur, de-harsh/de-esser, gate, saturation et level rider.',
          'Vue du mix : les instances communiquent pour les groupes, les plans de profondeur et le nivellement automatique du projet.',
          'Coût : payant et propriétaire, en promotion le jour de la lecture.',
          'Éditeur : sonible GmbH, Graz, Autriche.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni lancé, ni écouté smart:chain. La qualité sonore et la pertinence des suggestions ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer smart:chain',
        content: '**Vérifiez le mode de latence, votre format de plug-in et les conditions d’essai avant d’installer.**',
        items: [
          'Non dit en haut de page : le mode Low Latency désactive le gate, le de-esser/de-harsh et le suréchantillonnage, selon la [FAQ](https://www.sonible.com/products/smartchain/).',
          'Limites connues : l’ordre des modules est fixe, aucun plug-in tiers ne peut y être chargé et un groupe compte au maximum dix instances.',
          'Prudence : les pages lues n’indiquent ni le mode d’activation, ni si l’analyse fonctionne sans internet, ni les données envoyées.',
          'Alternative : [sonible smart:EQ 4](/fr/power-local-llm/sonible-smarteq-review) si seul l’égaliseur vous intéresse.',
          'Apport de cette page : le compromis de latence, l’historique des versions et les points ouverts réunis.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: 'Qu’est-ce que smart:chain ?',
        content: [
          '**smart:chain est une tranche intelligente : un seul plug-in avec plusieurs processeurs qui partagent une même analyse du signal.** sonible la dit assistée par IA et précise que chaque paramètre reste modifiable.',
          'sonible décrit l’apprentissage automatique de ses plug-ins smart, dont des réseaux de neurones entraînés sur de l’audio, dans un [entretien sur son blog](https://www.sonible.com/blog/plugins-with-ai/). Ce texte porte sur l’ancien smart:EQ 3, pas sur smart:chain.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        itemHeadings: true,
        content: [
          '**smart:chain est vendu sur le site de sonible comme plug-in payant avec un essai de 30 jours.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            'Élément': 'Prix',
            Détails: '99 € en promotion, 179 € au tarif normal ; inclus aussi dans le Studio Bundle',
          },
          {
            'Élément': 'Essai',
            Détails: '30 jours sans limitation selon sonible ; e-mail et consentement requis',
          },
          {
            'Élément': 'Mac',
            Détails: 'VST3, AU, AAX ; macOS 11 ou plus récent',
          },
          {
            'Élément': 'Windows',
            Détails: 'VST3, AAX',
          },
          {
            'Élément': 'Confidentialité',
            Détails: '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: 'Il s’agit des prix en euros de sonible au 25 décembre 2026 ; ils peuvent changer après la promotion.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Ces fonctions sont décrites par sonible ; aucune n’a été testée.**',
        ],
        items: [
          '**Points de départ.** Une analyse du signal règle les modules, et des commandes de couleur permettent d’explorer d’autres directions.',
          '**Profondeur.** Dans un groupe, chaque instance peut être placée au premier, au second ou à l’arrière-plan, ce qui modifie EQ, compression et niveau.',
          '**Auto Leveling.** Les niveaux de toutes les instances apprises sont équilibrés selon un profil de genre, avec réglage du mix, du groupe et de la piste.',
          '**Apprentissage.** sonible conseille de choisir le bon profil et d’apprendre sur un passage où l’instrument joue clairement.',
          '**Une fois par signal.** La FAQ déconseille de l’utiliser à la fois sur un bus et sur ses pistes.',
          '**Version 1.1.0.** Ajoute le choix du profil, mute, solo et trim dans la vue des instances, avec des correctifs de stabilité.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Données et confidentialité',
        content: [
          '**smart:chain est un logiciel installé qui traite l’audio dans votre DAW, mais les pages de sonible ne disent pas expressément que l’analyse reste sur votre ordinateur.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le comportement réseau n’a pas été examiné. La politique de confidentialité a été lue pour l’adresse de l’entreprise ; les pages lues ne documentent pas ce que le plug-in transmet.',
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
            Application: '[sonible smart:EQ 4](/fr/power-local-llm/sonible-smarteq-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Payant / propriétaire',
            'Différence principale': 'Égaliseur seul, avec des réglages EQ plus détaillés',
          },
          {
            Application: '[AudioSmith](/fr/power-local-llm/audiosmith-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Studio voix et musique, pas un plug-in de mixage',
          },
          {
            Application: '[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Sépare les pistes, ne les mixe pas',
          },
        ],
        note: 'Ces outils n’ont pas la même fonction ; aucun n’a été testé face à smart:chain.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'smart:chain équivaut-il aux plug-ins sonible séparés ?',
            a: 'Non. Selon sonible, les modules partagent une analyse dans une chaîne fixe et consomment moins de processeur que les plug-ins séparés, qui offrent des réglages plus fins.',
          },
          {
            q: 'Puis-je y charger d’autres plug-ins sonible ?',
            a: 'Non. sonible précise que ce n’est pas un hôte : aucun plug-in, maison ou tiers, ne peut y être chargé.',
          },
          {
            q: 'Existe-t-il une version Linux ?',
            a: 'Les spécifications n’indiquent que des formats Mac et Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'smart:chain réunit plusieurs processeurs assistés et un équilibrage des niveaux de la session. Si vous comptez sur le gate ou le de-esser, il convient mieux au mixage qu’à la prise, car les deux sont coupés en mode sans latence. Essayez-le dans votre DAW et interrogez sonible sur l’activation et l’usage hors ligne si cela compte.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit smart:chain](https://www.sonible.com/products/smartchain/) : fonctions, FAQ, fiche technique, historique et prix, lu le 25 décembre 2026.',
          '[Blog sonible : Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) : l’éditeur sur l’apprentissage automatique, lu le 25 décembre 2026.',
          '[Mentions légales de sonible](https://www.sonible.com/impressum/) : adresse de l’entreprise, lu le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sonible smart:EQ 4](/fr/power-local-llm/sonible-smarteq-review) : l’égaliseur intelligent du même éditeur.',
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
    title: 'smart:chain: sin latencia pierdes puerta y de-esser',
    seoTitle: 'smart:chain: sin latencia pierdes puerta y de-esser',
    intro: 'smart:chain es un plug-in de tira de canal, de pago y código cerrado, de [sonible](https://www.sonible.com/products/smartchain/), empresa de Graz (Austria). Funciona dentro de tu programa de audio en Mac o Windows y, según sonible, analiza una pista para proponer ajustes a sus procesadores. La versión más reciente es la 1.1.0, con fecha del 28 de septiembre de 2026. Este análisis se basa en las páginas del fabricante, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado el plug-in.',
    metaDescription: 'Análisis de smart:chain: la tira de canal con IA de sonible, qué apaga el modo de baja latencia, formatos, precio, prueba y lo que no se aclara.',
    twitterDescription: 'smart:chain de sonible: tira de canal con IA. El modo de baja latencia apaga puerta y de-esser. Formatos, precio y dudas abiertas.',
    audience: 'Usuarios de estudios caseros que quieren saber qué exige smart:chain, cuánto cuesta y dónde limita antes de empezar la prueba.',
    readTime: '4 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain análisis',
    targetKeywords: [
      'smart:chain análisis',
      'sonible smart:chain',
      'plugin smart chain',
      'tira de canal sonible',
      'plugin de mezcla con IA',
      'smart:chain latencia',
      'IA local mezcla',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chain es la tira de canal asistida por IA de sonible para Mac y Windows.** **Si grabas a través de ella, ten en cuenta que el modo sin latencia desactiva la puerta de ruido y el de-esser/de-harsh.**',
    quickAnswerTop: {
      es: {
        question: '¿Se puede grabar sin latencia con smart:chain?',
        answer: 'Sí, con una renuncia: las preguntas frecuentes de sonible dicen que el modo Low Latency procesa sin latencia, pero la puerta, el de-esser/de-harsh y el sobremuestreo no están disponibles mientras está activo.',
        bullets: [
          'Formatos: VST3, AU y AAX en Mac; VST3 y AAX en Windows.',
          'Precio visto el 25 de diciembre de 2026: 99 € en oferta, 179 € de tarifa.',
          'Hay una prueba de 30 días; el formulario pide un correo electrónico.',
          'No se indica versión para Linux ni VST2.',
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
        label: 'Antes de instalar smart:chain',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es smart:chain?',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chain es un plug-in comercial que analiza el audio en tu DAW y propone ajustes iniciales para una cadena fija de procesadores de mezcla.',
          },
          {
            type: 'plain-terms',
            text: 'Lo pones en una pista, dejas que escuche y te da un primer sonido que luego cambias control por control.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.1.0 es del 28 de septiembre de 2026; la primera, 1.0.0, del 26 de agosto de 2026.',
          'Procesadores: ocho módulos conectados, entre ellos EQ, compresor, de-harsh/de-esser, puerta, saturación y level rider.',
          'Vista de mezcla: las instancias se comunican para grupos, capas de profundidad y nivelado automático de todo el proyecto.',
          'Coste: de pago y código cerrado, con precio de oferta el día de la lectura.',
          'Fabricante: sonible GmbH, Graz, Austria.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni escuchado smart:chain. No se valoran el sonido ni la utilidad de sus propuestas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar smart:chain',
        content: '**Revisa el modo de latencia, tu formato de plug-in y las condiciones de prueba antes de instalar.**',
        items: [
          'No se dice al principio de la página: el modo Low Latency desactiva la puerta, el de-esser/de-harsh y el sobremuestreo, según las [preguntas frecuentes](https://www.sonible.com/products/smartchain/).',
          'Límites conocidos: el orden de los módulos es fijo, no admite plug-ins de terceros y un grupo tiene como máximo diez instancias.',
          'Precaución: las páginas leídas no indican el método de activación, si el análisis funciona sin internet ni qué datos envía.',
          'Alternativa: [sonible smart:EQ 4](/es/power-local-llm/sonible-smarteq-review) si solo necesitas el ecualizador.',
          'Qué aporta esta página: la renuncia de latencia, el historial de versiones y las dudas en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: '¿Qué es smart:chain?',
        content: [
          '**smart:chain es una tira de canal inteligente: un plug-in con varios procesadores que comparten un único análisis del audio.** sonible la describe como asistida por IA y afirma que todos los parámetros siguen siendo editables.',
          'sonible explica el aprendizaje automático de sus plug-ins smart, incluidas redes neuronales entrenadas con audio, en una [entrevista en su blog](https://www.sonible.com/blog/plugins-with-ai/). Ese texto trata del anterior smart:EQ 3, no de smart:chain.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**smart:chain se vende en la web de sonible como plug-in de pago con prueba de 30 días.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Web',
            Detalles: '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            Elemento: 'Precio',
            Detalles: '99 € en oferta, 179 € de tarifa; también dentro del Studio Bundle',
          },
          {
            Elemento: 'Prueba',
            Detalles: '30 días sin limitaciones según sonible; exige correo y consentimiento',
          },
          {
            Elemento: 'Mac',
            Detalles: 'VST3, AU, AAX; macOS 11 o posterior',
          },
          {
            Elemento: 'Windows',
            Detalles: 'VST3, AAX',
          },
          {
            Elemento: 'Privacidad',
            Detalles: '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: 'Son los precios en euros de sonible a 25 de diciembre de 2026 y pueden cambiar al terminar la oferta.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Estas funciones las describe sonible; ninguna se ha probado.**',
        ],
        items: [
          '**Puntos de partida.** Un análisis del audio configura los módulos y unos controles de carácter permiten probar otras direcciones.',
          '**Profundidad.** Dentro de un grupo se puede situar cada instancia en primer plano, plano medio o fondo, lo que cambia EQ, compresión y nivel.',
          '**Auto Leveling.** Equilibra los niveles de todas las instancias aprendidas según un perfil de género, con ajuste de mezcla, grupo y pista.',
          '**Aprendizaje.** sonible aconseja elegir el perfil correcto y aprender en un pasaje donde el instrumento suene con claridad.',
          '**Una vez por señal.** Las preguntas frecuentes desaconsejan usarlo a la vez en un bus y en sus pistas.',
          '**Versión 1.1.0.** Añade selección de perfil, mute, solo y trim en la vista de instancias, además de correcciones de estabilidad.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datos y privacidad',
        content: [
          '**smart:chain es software instalado que procesa el audio dentro de tu DAW, pero las páginas de sonible no dicen expresamente que el análisis se quede en tu equipo.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No se ha examinado el tráfico de red. La política de privacidad se leyó para conocer la dirección de la empresa; las páginas leídas no documentan qué transmite el plug-in.',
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
            App: '[sonible smart:EQ 4](/es/power-local-llm/sonible-smarteq-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'De pago / propietario',
            'Diferencia principal': 'Solo ecualizador, con control de EQ más detallado',
          },
          {
            App: '[AudioSmith](/es/power-local-llm/audiosmith-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Estudio de voz y música, no un plug-in de mezcla',
          },
          {
            App: '[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Separa pistas; no las mezcla',
          },
        ],
        note: 'Estas herramientas hacen trabajos distintos; ninguna se ha probado frente a smart:chain.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es smart:chain lo mismo que los plug-ins sueltos de sonible?',
            a: 'No. Según sonible, los módulos comparten un análisis en una cadena fija y gastan menos CPU que los plug-ins separados, que ofrecen controles más detallados.',
          },
          {
            q: '¿Puedo cargar dentro otros plug-ins de sonible?',
            a: 'No. sonible indica que no es un anfitrión de plug-ins, así que no se pueden cargar ni propios ni de terceros.',
          },
          {
            q: '¿Hay versión para Linux?',
            a: 'Las especificaciones solo recogen formatos de Mac y Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'smart:chain reúne varios procesadores asistidos y un equilibrio de niveles de toda la sesión en un plug-in. Si dependes de la puerta o del de-esser, sirve mejor para mezclar que para grabar, porque ambos se apagan en el modo sin latencia. Pruébalo en tu DAW y pregunta a sonible por la activación y el uso sin conexión si te importan.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página de smart:chain](https://www.sonible.com/products/smartchain/): funciones, preguntas frecuentes, ficha técnica, historial y precios, leído el 25 de diciembre de 2026.',
          '[Blog de sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): el fabricante sobre aprendizaje automático, leído el 25 de diciembre de 2026.',
          '[Información legal de sonible](https://www.sonible.com/impressum/): dirección de la empresa, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de sonible smart:EQ 4](/es/power-local-llm/sonible-smarteq-review): el ecualizador inteligente del mismo fabricante.',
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
    title: 'smart:chain: sem latência, sem gate nem de-esser',
    seoTitle: 'smart:chain: sem latência, sem gate nem de-esser',
    intro: 'O smart:chain é um plug-in de channel strip pago e de código fechado da [sonible](https://www.sonible.com/products/smartchain/), empresa de Graz, na Áustria. Ele roda dentro do seu programa de áudio no Mac ou no Windows e, segundo a sonible, analisa uma faixa para sugerir ajustes aos processadores. A versão mais recente é a 1.1.0, datada de 28 de setembro de 2026. Esta análise se baseia nas páginas da fabricante, lidas em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o plug-in.',
    metaDescription: 'Análise do smart:chain: o channel strip com IA da sonible, o que o modo de baixa latência desliga, formatos, preço, teste e o que não é dito.',
    twitterDescription: 'smart:chain da sonible: channel strip com IA. No modo de baixa latência saem gate e de-esser. Formatos, preço e dúvidas.',
    audience: 'Usuários de estúdio caseiro que querem saber o que o smart:chain exige, quanto custa e onde limita antes de iniciar o teste.',
    readTime: '4 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain análise',
    targetKeywords: [
      'smart:chain análise',
      'sonible smart:chain',
      'plugin smart chain',
      'channel strip sonible',
      'plugin de mixagem com IA',
      'smart:chain latência',
      'IA local mixagem',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**O smart:chain é o channel strip assistido por IA da sonible para Mac e Windows.** **Se você grava passando por ele, saiba que o modo sem latência desativa o gate e o de-esser/de-harsh.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para gravar sem latência com o smart:chain?',
        answer: 'Sim, com uma perda: as perguntas frequentes da sonible dizem que o modo Low Latency processa sem latência, mas gate, de-esser/de-harsh e oversampling ficam indisponíveis enquanto ele está ligado.',
        bullets: [
          'Formatos: VST3, AU e AAX no Mac; VST3 e AAX no Windows.',
          'Preço visto em 25 de dezembro de 2026: 99 € em promoção, 179 € de tabela.',
          'Há um teste de 30 dias; o formulário pede um endereço de e-mail.',
          'Não há versão para Linux nem VST2 listada.',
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
        label: 'Antes de instalar o smart:chain',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o smart:chain?',
        anchor: 'what-is-smart-chain',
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
            text: 'O smart:chain é um plug-in comercial que analisa o áudio na sua DAW e propõe ajustes iniciais para uma cadeia fixa de processadores de mixagem.',
          },
          {
            type: 'plain-terms',
            text: 'Você o coloca em uma faixa, deixa ele ouvir e recebe um primeiro som que depois ajusta controle por controle.',
          },
        ],
        items: [
          'Manutenção: a versão 1.1.0 é de 28 de setembro de 2026; a primeira, 1.0.0, de 26 de agosto de 2026.',
          'Processadores: oito módulos conectados, entre eles EQ, compressor, de-harsh/de-esser, gate, saturação e level rider.',
          'Visão da mix: as instâncias se comunicam para grupos, camadas de profundidade e nivelamento automático do projeto.',
          'Custo: pago e de código fechado, com preço promocional no dia da leitura.',
          'Fabricante: sonible GmbH, Graz, Áustria.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem ouviu o smart:chain. A qualidade do som e a utilidade das sugestões não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o smart:chain',
        content: '**Confira o modo de latência, o seu formato de plug-in e as condições do teste antes de instalar.**',
        items: [
          'Não aparece no topo da página: o modo Low Latency desativa gate, de-esser/de-harsh e oversampling, segundo as [perguntas frequentes](https://www.sonible.com/products/smartchain/).',
          'Limites conhecidos: a ordem dos módulos é fixa, não é possível carregar plug-ins de terceiros e um grupo tem no máximo dez instâncias.',
          'Atenção: as páginas lidas não informam o método de ativação, se a análise funciona sem internet nem que dados são enviados.',
          'Alternativa: [sonible smart:EQ 4](/pt/power-local-llm/sonible-smarteq-review), se você só precisa do equalizador.',
          'O que esta página acrescenta: a troca pela latência, o histórico de versões e as dúvidas em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: 'O que é o smart:chain?',
        content: [
          '**O smart:chain é um channel strip inteligente: um plug-in com vários processadores que compartilham uma única análise do áudio.** A sonible o chama de assistido por IA e diz que todos os parâmetros continuam editáveis.',
          'A sonible descreve o aprendizado de máquina dos plug-ins smart, inclusive redes neurais treinadas com áudio, em uma [entrevista no blog](https://www.sonible.com/blog/plugins-with-ai/). O texto trata do antigo smart:EQ 3, não do smart:chain.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O smart:chain é vendido no site da sonible como plug-in pago com teste de 30 dias.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            Item: 'Preço',
            Detalhes: '99 € em promoção, 179 € de tabela; também no Studio Bundle',
          },
          {
            Item: 'Teste',
            Detalhes: '30 dias sem limitações segundo a sonible; exige e-mail e consentimento',
          },
          {
            Item: 'Mac',
            Detalhes: 'VST3, AU, AAX; macOS 11 ou mais recente',
          },
          {
            Item: 'Windows',
            Detalhes: 'VST3, AAX',
          },
          {
            Item: 'Privacidade',
            Detalhes: '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: 'São os preços em euros da sonible em 25 de dezembro de 2026 e podem mudar quando a promoção acabar.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Estes recursos são descritos pela sonible; nenhum foi testado.**',
        ],
        items: [
          '**Pontos de partida.** Uma análise do áudio configura os módulos, e controles de timbre permitem explorar outras direções.',
          '**Profundidade.** Em um grupo, cada instância pode ir para a frente, o meio ou o fundo, o que muda EQ, compressão e volume.',
          '**Auto Leveling.** Equilibra os níveis de todas as instâncias aprendidas conforme um perfil de gênero, com ajuste de mix, grupo e faixa.',
          '**Aprendizado.** A sonible recomenda escolher o perfil certo e aprender em um trecho em que o instrumento toca com clareza.',
          '**Uma vez por sinal.** As perguntas frequentes desaconselham usá-lo ao mesmo tempo no bus e nas faixas dele.',
          '**Versão 1.1.0.** Acrescenta escolha de perfil, mute, solo e trim na visão das instâncias, além de correções de estabilidade.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Dados e privacidade',
        content: [
          '**O smart:chain é um software instalado que processa o áudio dentro da sua DAW, mas as páginas da sonible não dizem expressamente que a análise fica no seu computador.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O tráfego de rede não foi examinado. A política de privacidade foi lida para obter o endereço da empresa; as páginas lidas não documentam o que o plug-in transmite.',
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
            App: '[sonible smart:EQ 4](/pt/power-local-llm/sonible-smarteq-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Pago / proprietário',
            'Principal diferença': 'Só equalizador, com controle de EQ mais detalhado',
          },
          {
            App: '[AudioSmith](/pt/power-local-llm/audiosmith-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Estúdio de voz e música, não um plug-in de mixagem',
          },
          {
            App: '[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Separa stems; não os mixa',
          },
        ],
        note: 'São ferramentas com funções diferentes; nenhuma foi testada contra o smart:chain.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O smart:chain é igual aos plug-ins avulsos da sonible?',
            a: 'Não. Segundo a sonible, os módulos compartilham uma análise em cadeia fixa e usam menos CPU que os plug-ins separados, que oferecem controles mais detalhados.',
          },
          {
            q: 'Posso carregar outros plug-ins da sonible nele?',
            a: 'Não. A sonible diz que ele não é um host, então não dá para carregar plug-ins próprios nem de terceiros.',
          },
          {
            q: 'Existe versão para Linux?',
            a: 'As especificações listam apenas formatos de Mac e Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O smart:chain reúne vários processadores assistidos e um equilíbrio de volume de toda a sessão em um só plug-in. Quem depende de gate ou de-esser vai usá-lo mais na mixagem do que na gravação, porque os dois saem no modo sem latência. Teste na sua DAW e pergunte à sonible sobre ativação e uso offline, se isso for importante.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do smart:chain](https://www.sonible.com/products/smartchain/): recursos, perguntas frequentes, ficha técnica, histórico e preços, lido em 25 de dezembro de 2026.',
          '[Blog da sonible: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): a fabricante sobre aprendizado de máquina, lido em 25 de dezembro de 2026.',
          '[Informações legais da sonible](https://www.sonible.com/impressum/): endereço da empresa, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do sonible smart:EQ 4](/pt/power-local-llm/sonible-smarteq-review): o equalizador inteligente da mesma fabricante.',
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
    title: 'smart:chainレビュー：低遅延時はゲートとディエッサーが停止',
    seoTitle: 'smart:chain：低遅延ではゲートとディエッサーが停止',
    intro: 'smart:chainは、オーストリア・グラーツの[sonible](https://www.sonible.com/products/smartchain/)が販売する有料・クローズドソースのチャンネルストリップ型プラグインです。MacまたはWindowsの音楽制作ソフト内で動作し、sonibleによるとトラックを解析して各プロセッサーの設定を提案します。最新版は2026年9月28日付の1.1.0です。このレビューは2026年12月25日に確認したメーカーのページに基づくもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'smart:chainレビュー。sonibleのAI支援チャンネルストリップで、低遅延モードで停止する機能、対応形式、価格、試用条件、未公表の点を整理します。',
    twitterDescription: 'sonibleのAI支援チャンネルストリップsmart:chain。低遅延モードではゲートとディエッサーが使えません。',
    audience: '試用を始める前に、smart:chainの要件・価格・制限を知りたい自宅スタジオの利用者。',
    readTime: '4分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain レビュー',
    targetKeywords: [
      'smart:chain レビュー',
      'sonible smart:chain',
      'smart chain プラグイン',
      'sonible チャンネルストリップ',
      'AI ミックス プラグイン',
      'smart:chain レイテンシー',
      'ローカルAI ミックス',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chainは、MacとWindowsに対応するsonibleのAI支援チャンネルストリップです。** **録音時のモニターに使う場合、遅延ゼロのモードではゲートとディエッサー／ディハーシュが停止する点に注意してください。**',
    quickAnswerTop: {
      ja: {
        question: 'smart:chainは遅延なしで録音できますか？',
        answer: 'できますが制約があります。sonibleのFAQによると、Low Latencyモードは遅延ゼロで処理しますが、その間はゲート、ディエッサー／ディハーシュ、オーバーサンプリングが使えません。',
        bullets: [
          '形式：MacはVST3・AU・AAX、WindowsはVST3・AAX。',
          '2026年12月25日の表示価格：セール99 €、定価179 €。',
          '30日間の試用があり、申込みにはメールアドレスが必要です。',
          'LinuxやVST2版の記載はありません。',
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
        label: 'smart:chainをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'smart:chainとは？',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chainは、DAW内の音声を解析し、固定されたミックス処理チェーンの初期設定を提案する商用プラグインです。',
          },
          {
            type: 'plain-terms',
            text: 'トラックに挿して聴かせると最初の音が作られ、そのあと各つまみを自分で調整できます。',
          },
        ],
        items: [
          '更新状況：1.1.0は2026年9月28日付、初版1.0.0は2026年8月26日付です。',
          '処理：EQ、コンプレッサー、ディハーシュ／ディエッサー、ゲート、サチュレーション、レベルライダーを含む8つの連携モジュール。',
          '全体表示：インスタンス同士が連携し、グループ、奥行きレイヤー、プロジェクト全体の自動レベル調整を行います。',
          '費用：有料のクローズドソースで、確認日はセール価格でした。',
          '開発元：sonible GmbH（オーストリア、グラーツ）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはsmart:chainをインストール、実行、試聴していません。音質や提案の有用性は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'smart:chainをインストールする前に',
        content: '**インストール前に、遅延モード、使うプラグイン形式、試用条件を確認してください。**',
        items: [
          'ページ冒頭では触れていない点：[FAQ](https://www.sonible.com/products/smartchain/)によると、Low Latencyモードではゲート、ディエッサー／ディハーシュ、オーバーサンプリングが無効になります。',
          '既知の制限：モジュールの順序は固定で、他社プラグインは読み込めず、1グループは最大10インスタンスです。',
          '注意：確認したページには、認証方法、インターネットなしで解析できるか、送信されるデータの記載がありません。',
          '代替：EQだけが必要なら[sonible smart:EQ 4](/ja/power-local-llm/sonible-smarteq-review)。',
          'このページの役割：遅延の代償、バージョン履歴、未確認の点をまとめています。',
        ],
        note: '2026年12月25日確認。',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: 'smart:chainとは？',
        content: [
          '**smart:chainは、複数のミックス処理が1つの解析結果を共有するインテリジェントなチャンネルストリップです。** sonibleはAI支援型と説明し、全パラメーターを編集できるとしています。',
          'sonibleは、音声で学習させたニューラルネットワークなど、smartシリーズの機械学習を[ブログのインタビュー](https://www.sonible.com/blog/plugins-with-ai/)で説明しています。ただしこの記事は旧製品smart:EQ 3が対象で、smart:chainではありません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**smart:chainは、30日間の試用が付く有料プラグインとしてsonibleのサイトで販売されています。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            '項目': '価格',
            '内容': 'セール99 €、定価179 €。Studio Bundleにも収録',
          },
          {
            '項目': '試用',
            '内容': 'sonibleによると制限なしで30日。メールと同意が必要',
          },
          {
            '項目': 'Mac',
            '内容': 'VST3、AU、AAX。macOS 11以降',
          },
          {
            '項目': 'Windows',
            '内容': 'VST3、AAX',
          },
          {
            '項目': 'プライバシー',
            '内容': '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: '2026年12月25日時点のsonibleのユーロ価格です。セール終了後は変わる可能性があります。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          '**以下はsonibleが説明する機能で、いずれも未検証です。**',
        ],
        items: [
          '**初期設定。** 音声の解析1回で各モジュールを設定し、音色調整で別の方向も試せます。',
          '**奥行き配置。** グループ内で前・中・後のレイヤーに置くと、EQ、コンプの挙動、音量が変わります。',
          '**Auto Leveling。** 学習済みの全インスタンスの音量をジャンルプロファイルに沿って整え、ミックス・グループ・トラックで微調整できます。',
          '**学習のコツ。** sonibleは正しいプロファイルを選び、楽器がはっきり鳴る箇所で学習するよう勧めています。',
          '**二重がけを避ける。** FAQは、バスとその個別トラックに同時に使わないよう注意しています。',
          '**バージョン1.1.0。** インスタンス一覧でのプロファイル選択、ミュート、ソロ、トリムと、安定性の修正が加わりました。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データとプライバシー',
        content: [
          '**smart:chainはDAW内で音声を処理するインストール型ソフトですが、解析が自分のコンピューター内で完結するとはsonibleのページに明記されていません。**',
        ],
        callouts: [
          {
            type: 'note',
            text: '通信の挙動は調べていません。プライバシーポリシーは会社所在地の確認に使いました。プラグイン自体が送信する内容は、確認したページには書かれていません。',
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
            'アプリ': '[sonible smart:EQ 4](/ja/power-local-llm/sonible-smarteq-review)',
            '対応環境': 'Mac、Windows',
            '価格／ライセンス': '有料／プロプライエタリ',
            '主な違い': 'EQ専用で、より細かいEQ操作',
          },
          {
            'アプリ': '[AudioSmith](/ja/power-local-llm/audiosmith-review)',
            '対応環境': 'Mac',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': '音声・音楽生成スタジオで、ミックス用ではない',
          },
          {
            'アプリ': '[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)',
            '対応環境': 'Windows、Mac、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ステム分離用で、ミックスはしない',
          },
        ],
        note: '用途が異なるツールで、smart:chainとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'sonibleの単体プラグインを使うのと同じですか？',
            a: '同じではありません。sonibleによると、各モジュールは固定の信号経路で解析を共有し、単体を並べるよりCPU負荷が低い一方、単体版のほうが細かく調整できます。',
          },
          {
            q: '他のsonibleプラグインを読み込めますか？',
            a: '読み込めません。sonibleはプラグインホストではないと説明しており、自社・他社いずれも不可です。',
          },
          {
            q: 'Linux版はありますか？',
            a: '仕様に記載されているのはMacとWindowsの形式だけです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'smart:chainは、複数の支援型ミックス処理とセッション全体の音量調整を1つにまとめたプラグインです。ゲートやディエッサーに頼る場合、遅延ゼロモードでは両方停止するため、録音よりミックス向きです。試用で自分のDAWに入れて確かめ、認証やオフライン利用が重要ならsonibleに問い合わせてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[smart:chain製品ページ](https://www.sonible.com/products/smartchain/) — 機能、FAQ、仕様、更新履歴、価格。2026年12月25日確認。',
          '[sonibleブログ：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/) — 機械学習についてのメーカー解説。2026年12月25日確認。',
          '[sonibleの法的表示](https://www.sonible.com/impressum/) — 会社所在地。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[sonible smart:EQ 4レビュー](/ja/power-local-llm/sonible-smarteq-review) — 同じメーカーのインテリジェントEQ。',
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
    title: 'smart:chain 评测：低延迟模式会关闭噪声门和齿音消除',
    seoTitle: 'smart:chain 评测：低延迟模式关闭噪声门与齿音消除',
    intro: 'smart:chain 是奥地利格拉茨公司 [sonible](https://www.sonible.com/products/smartchain/) 推出的付费闭源通道条插件。它在 Mac 或 Windows 的音频软件内运行，据 sonible 介绍，会分析音轨并为各处理器建议参数。最新版本为 1.1.0，日期 2026 年 9 月 28 日。本文依据 2026 年 12 月 25 日读取的厂商页面，PromptQuorum 未安装或测试过该插件。',
    metaDescription: 'smart:chain 评测：sonible 的 AI 辅助通道条插件。低延迟模式会关闭哪些模块、支持格式、价格、试用条件，以及官方没有说明的事项。',
    twitterDescription: 'sonible smart:chain 是 AI 辅助通道条插件，低延迟模式下噪声门和齿音消除不可用。',
    audience: '想在试用前了解 smart:chain 的要求、价格和限制的家庭录音室用户。',
    readTime: '阅读约4分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain 评测',
    targetKeywords: [
      'smart:chain 评测',
      'sonible smart:chain',
      'smart chain 插件',
      'sonible 通道条',
      'AI 混音插件',
      'smart:chain 延迟',
      '本地 AI 混音',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chain 是 sonible 面向 Mac 和 Windows 的 AI 辅助通道条插件。** **如果你要带着它录音监听，请注意零延迟模式会关闭噪声门和齿音消除/去刺耳模块。**',
    quickAnswerTop: {
      zh: {
        question: '用 smart:chain 可以无延迟录音吗？',
        answer: '可以，但有取舍：sonible 的常见问题说明，Low Latency 模式以零延迟处理，开启时噪声门、齿音消除/去刺耳和过采样均不可用。',
        bullets: [
          '格式：Mac 支持 VST3、AU、AAX；Windows 支持 VST3、AAX。',
          '2026 年 12 月 25 日显示价格：促销 99 €，原价 179 €。',
          '提供 30 天试用，表单要求填写电子邮箱。',
          '未列出 Linux 或 VST2 版本。',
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
        label: '安装 smart:chain 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 smart:chain？',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chain 是一款商业插件，在 DAW 中分析音频，为一条固定的混音处理链给出初始设置。',
          },
          {
            type: 'plain-terms',
            text: '把它挂到音轨上让它“听”一段，就能得到一个初步音色，之后每个旋钮都可以自己改。',
          },
        ],
        items: [
          '维护情况：1.1.0 版本日期为 2026 年 9 月 28 日，首个版本 1.0.0 为 2026 年 8 月 26 日。',
          '处理器：八个联动模块，包括均衡、压缩、去刺耳/齿音消除、噪声门、饱和和电平控制。',
          '整体视图：多个实例互相通信，支持编组、纵深层次和全工程自动电平平衡。',
          '费用：付费闭源，读取当天为促销价。',
          '厂商：sonible GmbH，奥地利格拉茨。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或试听 smart:chain，未评价音质和建议的实用性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 smart:chain 之前',
        content: '**安装前请确认延迟模式、插件格式和试用条件。**',
        items: [
          '页面开头没有强调：据[常见问题](https://www.sonible.com/products/smartchain/)，Low Latency 模式会停用噪声门、齿音消除/去刺耳和过采样。',
          '已知限制：模块顺序固定，无法加载第三方插件，每个编组最多十个实例。',
          '注意：所读页面未说明激活方式、分析是否可离线进行，以及插件发送哪些数据。',
          '替代方案：如果只需要均衡器，可看 [sonible smart:EQ 4](/zh/power-local-llm/sonible-smarteq-review)。',
          '本页补充：把延迟取舍、版本历史和未明事项放在一起。',
        ],
        note: '读取日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: '什么是 smart:chain？',
        content: [
          '**smart:chain 是智能通道条：一个插件内的多个混音处理器共享同一次音频分析。** sonible 称其为 AI 辅助，并表示所有参数仍可编辑。',
          'sonible 在[博客访谈](https://www.sonible.com/blog/plugins-with-ai/)中介绍了其 smart 系列插件使用的机器学习，包括用音频训练的神经网络。该文针对早期的 smart:EQ 3，而非 smart:chain。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        itemHeadings: true,
        content: [
          '**smart:chain 在 sonible 官网作为付费插件销售，提供 30 天试用。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            '项目': '价格',
            '说明': '促销 99 €，原价 179 €；也包含在 Studio Bundle 中',
          },
          {
            '项目': '试用',
            '说明': 'sonible 称 30 天无功能限制；需邮箱并同意条款',
          },
          {
            '项目': 'Mac',
            '说明': 'VST3、AU、AAX；macOS 11 及以上',
          },
          {
            '项目': 'Windows',
            '说明': 'VST3、AAX',
          },
          {
            '项目': '隐私政策',
            '说明': '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: '以上为 sonible 在 2026 年 12 月 25 日显示的欧元价格，促销结束后可能变化。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          '**以下功能为 sonible 的说明，均未经测试。**',
        ],
        items: [
          '**初始设置。** 一次音频分析即可配置各模块，还有音色控件用于尝试其他方向。',
          '**纵深编排。** 在编组内可把实例放在前、中、后层，从而改变均衡、压缩特性和电平。',
          '**Auto Leveling。** 按流派配置平衡所有已学习实例的电平，并提供混音、编组和音轨微调。',
          '**学习建议。** sonible 建议选对配置文件，并在乐器清晰演奏的段落上学习。',
          '**不要重复处理。** 常见问题提醒不要同时用在总线和其中的单轨上。',
          '**1.1.0 版本。** 在实例总览中加入配置选择、静音、独奏和微调，并修复崩溃与稳定性问题。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据与隐私',
        content: [
          '**smart:chain 是安装在本机、在 DAW 内处理音频的软件，但 sonible 页面并未明确写出分析只在你的电脑上进行。**',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文没有检查网络行为。隐私政策仅用于确认公司地址；所读页面没有记录插件本身传输什么。',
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
            '应用': '[sonible smart:EQ 4](/zh/power-local-llm/sonible-smarteq-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可': '付费 / 专有',
            '主要区别': '仅均衡器，均衡控制更细',
          },
          {
            '应用': '[AudioSmith](/zh/power-local-llm/audiosmith-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费 / AGPL-3.0',
            '主要区别': '语音与音乐生成工具，不是混音插件',
          },
          {
            '应用': '[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)',
            '平台': 'Windows、Mac、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '分离音轨，不做混音',
          },
        ],
        note: '这些工具用途不同，均未与 smart:chain 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '它和单独使用 sonible 各插件一样吗？',
            a: '不一样。sonible 称各模块在固定信号链中共享分析，比分别加载插件更省 CPU，而单独插件的控制更细致。',
          },
          {
            q: '能在里面加载其他 sonible 插件吗？',
            a: '不能。sonible 明确说明它不是插件宿主，自家和第三方插件都无法加载。',
          },
          {
            q: '有 Linux 版本吗？',
            a: '规格中只列出 Mac 和 Windows 格式。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'smart:chain 把多个辅助混音处理器和全工程电平平衡放进一个插件。若依赖噪声门或齿音消除，它更适合混音而非录音，因为零延迟模式下两者都会关闭。建议用试用版在自己的 DAW 中验证；如在意激活方式和离线使用，请向 sonible 询问。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[smart:chain 产品页](https://www.sonible.com/products/smartchain/)：功能、常见问题、规格、更新记录和价格，2026 年 12 月 25 日读取。',
          '[sonible 博客：Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/)：厂商谈机器学习，2026 年 12 月 25 日读取。',
          '[sonible 法律信息](https://www.sonible.com/impressum/)：公司地址，2026 年 12 月 25 日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[sonible smart:EQ 4 评测](/zh/power-local-llm/sonible-smarteq-review)：同一厂商的智能均衡器。',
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
    title: 'مراجعة smart:chain: وضع التأخير المنخفض يعطّل البوابة',
    seoTitle: 'مراجعة smart:chain: التأخير المنخفض يعطّل البوابة',
    intro: 'smart:chain إضافة مدفوعة ومغلقة المصدر لمعالجة قناة صوتية من شركة [sonible](https://www.sonible.com/products/smartchain/) في غراتس بالنمسا. تعمل داخل برنامج الصوت على Mac أو Windows، وتقول sonible إنها تحلّل المسار وتقترح إعدادات لمعالجاتها. أحدث إصدار هو 1.1.0 بتاريخ 28 سبتمبر 2026. تستند هذه المراجعة إلى صفحات الشركة التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum الإضافة ولم تختبرها.',
    metaDescription: 'مراجعة smart:chain من sonible: إضافة مزج بمساعدة الذكاء الاصطناعي، وما يعطّله وضع التأخير المنخفض، والصيغ والسعر وشروط التجربة وما لم يُذكر.',
    twitterDescription: 'إضافة smart:chain من sonible بمساعدة الذكاء الاصطناعي. في وضع التأخير المنخفض تتعطّل البوابة ومزيل الصفير.',
    audience: 'مستخدمو الاستوديو المنزلي الراغبون في معرفة متطلبات smart:chain وسعرها وحدودها قبل بدء التجربة.',
    readTime: '4 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة smart:chain',
    targetKeywords: [
      'مراجعة smart:chain',
      'sonible smart:chain',
      'إضافة smart chain',
      'معالج قناة sonible',
      'إضافة مزج بالذكاء الاصطناعي',
      'تأخير smart:chain',
      'ذكاء اصطناعي محلي للمزج',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chain هي إضافة معالجة القناة بمساعدة الذكاء الاصطناعي من sonible لنظامي Mac وWindows.** **إذا كنت تسجّل وتراقب الصوت عبرها، فانتبه إلى أن وضع التأخير الصفري يعطّل البوابة ومزيل الصفير.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن التسجيل عبر smart:chain دون تأخير؟',
        answer: 'نعم مع مقايضة: تذكر الأسئلة الشائعة لدى sonible أن وضع Low Latency يعالج دون تأخير، لكن البوابة ومزيل الصفير والحدّة والمعالجة بمعدل عيّنات مضاعف لا تتوفر أثناء تفعيله.',
        bullets: [
          'الصيغ: VST3 وAU وAAX على Mac، وVST3 وAAX على Windows.',
          'السعر المعروض في 25 ديسمبر 2026: ‏99 € أثناء التخفيض و179 € السعر الأصلي.',
          'تتوفر تجربة 30 يومًا، ويطلب النموذج عنوان بريد إلكتروني.',
          'لا يُذكر إصدار لنظام Linux أو بصيغة VST2.',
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
        label: 'قبل تثبيت smart:chain',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو smart:chain؟',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chain إضافة تجارية تحلّل الصوت داخل برنامج الإنتاج وتقترح إعدادات أولية لسلسلة ثابتة من معالجات المزج.',
          },
          {
            type: 'plain-terms',
            text: 'تضعها على المسار وتتركها تستمع، فتمنحك صوتًا أوليًا تعدّله بعد ذلك مقبضًا بمقبض.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.1.0 مؤرخ في 28 سبتمبر 2026، والأول 1.0.0 في 26 أغسطس 2026.',
          'المعالجات: ثماني وحدات مترابطة منها المعادل والضاغط ومزيل الحدّة والصفير والبوابة والتشبّع وضابط المستوى.',
          'نظرة على المزج: تتواصل النسخ فيما بينها لإنشاء مجموعات وطبقات عمق وموازنة تلقائية للمستويات في المشروع.',
          'التكلفة: مدفوعة ومغلقة المصدر، وكانت بسعر مخفّض يوم القراءة.',
          'المطوّر: sonible GmbH في غراتس بالنمسا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum إضافة smart:chain ولم تشغّلها ولم تستمع إليها، ولا تقيّم جودة الصوت أو فائدة الاقتراحات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت smart:chain',
        content: '**تحقّق قبل التثبيت من وضع التأخير وصيغة الإضافة وشروط التجربة.**',
        items: [
          'ما لا يرد في أعلى الصفحة: وضع Low Latency يعطّل البوابة ومزيل الصفير والمعالجة المضاعفة، وفق [الأسئلة الشائعة](https://www.sonible.com/products/smartchain/).',
          'حدود معروفة: ترتيب الوحدات ثابت، ولا يمكن تحميل إضافات خارجية داخلها، وتضم المجموعة عشر نسخ على الأكثر.',
          'انتبه: الصفحات المقروءة لا تذكر طريقة التفعيل، ولا إن كان التحليل يعمل دون إنترنت، ولا البيانات التي تُرسل.',
          'بديل: [sonible smart:EQ 4](/ar/power-local-llm/sonible-smarteq-review) إن كنت تحتاج المعادل فقط.',
          'ما تضيفه هذه الصفحة: مقايضة التأخير وسجل الإصدارات والنقاط المفتوحة في مكان واحد.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: 'ما هو smart:chain؟',
        content: [
          '**smart:chain معالج قناة ذكي: إضافة واحدة تضم عدة معالجات تتشارك تحليلًا واحدًا للصوت.** تصفها sonible بأنها تعمل بمساعدة الذكاء الاصطناعي، وتقول إن كل المعاملات تبقى قابلة للتعديل.',
          'تشرح sonible التعلّم الآلي في إضافاتها smart، ومنه شبكات عصبية دُرّبت على الصوت، في [مقابلة على مدونتها](https://www.sonible.com/blog/plugins-with-ai/). ويتعلق النص بالإصدار السابق smart:EQ 3 لا بإضافة smart:chain.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**تُباع smart:chain على موقع sonible إضافةً مدفوعة مع تجربة 30 يومًا.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع',
            'التفاصيل': '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': '99 € في التخفيض و179 € أصلًا، وضمن حزمة Studio Bundle',
          },
          {
            'البند': 'التجربة',
            'التفاصيل': '30 يومًا دون قيود وفق sonible مع بريد وموافقة',
          },
          {
            'البند': 'Mac',
            'التفاصيل': 'VST3 وAU وAAX على macOS 11 فأحدث',
          },
          {
            'البند': 'Windows',
            'التفاصيل': 'VST3 وAAX',
          },
          {
            'البند': 'الخصوصية',
            'التفاصيل': '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: 'هذه أسعار sonible باليورو كما ظهرت في 25 ديسمبر 2026، وقد تتغيّر بانتهاء التخفيض.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**هذه الوظائف وفق وصف sonible، ولم يُختبر أي منها.**',
        ],
        items: [
          '**نقطة انطلاق.** تحليل واحد للصوت يضبط الوحدات، وأدوات لتشكيل الطابع تتيح تجربة اتجاهات أخرى.',
          '**ترتيب العمق.** يمكن وضع كل نسخة داخل المجموعة في الأمام أو الوسط أو الخلف، فيتغيّر المعادل وسلوك الضغط والمستوى.',
          '**Auto Leveling.** يوازن مستويات كل النسخ المتعلّمة حسب نمط موسيقي مع ضبط للمزج والمجموعة والمسار.',
          '**نصيحة للتعلّم.** تنصح sonible باختيار الملف الصحيح والتعلّم من مقطع تُعزف فيه الآلة بوضوح.',
          '**مرة واحدة لكل إشارة.** تحذّر الأسئلة الشائعة من استخدامها على المسار الجامع ومساراته معًا.',
          '**الإصدار 1.1.0.** يضيف اختيار الملف والكتم والعزل والضبط في عرض النسخ مع إصلاحات للاستقرار.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'البيانات والخصوصية',
        content: [
          '**smart:chain برنامج مثبّت يعالج الصوت داخل برنامج الإنتاج، لكن صفحات sonible لا تنصّ صراحة على أن التحليل يبقى على جهازك.**',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يُفحص سلوك الشبكة. قُرئت سياسة الخصوصية لمعرفة عنوان الشركة، ولا توثّق الصفحات المقروءة ما ترسله الإضافة نفسها.',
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
            'التطبيق': '[sonible smart:EQ 4](/ar/power-local-llm/sonible-smarteq-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'مدفوعة / مملوكة',
            'الفرق الرئيسي': 'معادل فقط بتحكم أدق',
          },
          {
            'التطبيق': '[AudioSmith](/ar/power-local-llm/audiosmith-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الرئيسي': 'استوديو صوت وموسيقى وليس إضافة مزج',
          },
          {
            'التطبيق': '[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)',
            'المنصات': 'Windows وMac وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'يفصل المسارات ولا يمزجها',
          },
        ],
        note: 'هذه أدوات بوظائف مختلفة، ولم يُختبر أي منها مقابل smart:chain.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل هي مثل استخدام إضافات sonible منفردة؟',
            a: 'لا. تقول sonible إن الوحدات تتشارك تحليلًا واحدًا ضمن مسار ثابت وتستهلك المعالج أقل من الإضافات المنفصلة، التي تتيح تحكمًا أدق.',
          },
          {
            q: 'هل يمكن تحميل إضافات sonible أخرى داخلها؟',
            a: 'لا. توضح sonible أنها ليست مضيفًا للإضافات، فلا تُحمّل إضافاتها ولا إضافات غيرها.',
          },
          {
            q: 'هل يوجد إصدار لنظام Linux؟',
            a: 'تذكر المواصفات صيغ Mac وWindows فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'تجمع smart:chain عدة معالجات مساعدة وموازنة مستويات للمشروع كله في إضافة واحدة. وإن كنت تعتمد على البوابة أو مزيل الصفير فهي أنسب للمزج منها للتسجيل، لأن كليهما يتوقف في وضع التأخير الصفري. جرّبها في برنامجك، واسأل sonible عن التفعيل والعمل دون اتصال إن كان ذلك يهمك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة smart:chain](https://www.sonible.com/products/smartchain/): الوظائف والأسئلة الشائعة والمواصفات وسجل التغييرات والأسعار، قُرئت في 25 ديسمبر 2026.',
          '[مدونة sonible: ‏Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): المطوّر عن التعلّم الآلي، قُرئت في 25 ديسمبر 2026.',
          '[البيانات القانونية لشركة sonible](https://www.sonible.com/impressum/): عنوان الشركة، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة sonible smart:EQ 4](/ar/power-local-llm/sonible-smarteq-review): المعادل الذكي من الشركة نفسها.',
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
    title: 'smart:chain 리뷰: 저지연 모드는 게이트와 디에서를 끕니다',
    seoTitle: 'smart:chain 리뷰: 저지연 모드는 게이트를 끕니다',
    intro: 'smart:chain은 오스트리아 그라츠의 [sonible](https://www.sonible.com/products/smartchain/)이 판매하는 유료 비공개 소스 채널 스트립 플러그인입니다. Mac 또는 Windows의 오디오 프로그램 안에서 작동하며, sonible에 따르면 트랙을 분석해 각 프로세서의 설정을 제안합니다. 최신 버전은 2026년 9월 28일자 1.1.0입니다. 이 리뷰는 2026년 12월 25일에 확인한 제조사 페이지를 바탕으로 하며, PromptQuorum은 플러그인을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'smart:chain 리뷰: sonible의 AI 보조 채널 스트립. 저지연 모드에서 꺼지는 기능, 지원 형식, 가격, 체험 조건과 밝혀지지 않은 점을 정리합니다.',
    twitterDescription: 'sonible smart:chain은 AI 보조 채널 스트립입니다. 저지연 모드에서는 게이트와 디에서를 쓸 수 없습니다.',
    audience: '체험판을 시작하기 전에 smart:chain의 요구 사항, 가격, 한계를 알고 싶은 홈 스튜디오 사용자.',
    readTime: '4분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'smart:chain 리뷰',
    targetKeywords: [
      'smart:chain 리뷰',
      'sonible smart:chain',
      'smart chain 플러그인',
      'sonible 채널 스트립',
      'AI 믹싱 플러그인',
      'smart:chain 지연',
      '로컬 AI 믹싱',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
    ],
    leadAnswerBlock: '**smart:chain은 Mac과 Windows용 sonible의 AI 보조 채널 스트립입니다.** **이 플러그인을 거쳐 녹음·모니터링한다면, 지연 없는 모드에서는 게이트와 디에서/디하시가 꺼진다는 점을 알아야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'smart:chain으로 지연 없이 녹음할 수 있나요?',
        answer: '가능하지만 대가가 있습니다. sonible FAQ에 따르면 Low Latency 모드는 지연 없이 처리하지만, 켜져 있는 동안 게이트, 디에서/디하시, 오버샘플링을 사용할 수 없습니다.',
        bullets: [
          '형식: Mac은 VST3·AU·AAX, Windows는 VST3·AAX.',
          '2026년 12월 25일 표시 가격: 할인 99 €, 정가 179 €.',
          '30일 체험판이 있으며 신청서에 이메일 주소가 필요합니다.',
          'Linux나 VST2 버전은 안내되어 있지 않습니다.',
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
        label: 'smart:chain 설치 전 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'smart:chain란 무엇인가요?',
        anchor: 'what-is-smart-chain',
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
            text: 'smart:chain은 DAW에서 오디오를 분석해 고정된 믹싱 프로세서 체인의 시작 설정을 제안하는 상용 플러그인입니다.',
          },
          {
            type: 'plain-terms',
            text: '트랙에 걸고 소리를 들려주면 첫 사운드가 만들어지고, 이후 노브를 하나씩 직접 조절합니다.',
          },
        ],
        items: [
          '유지 관리: 1.1.0은 2026년 9월 28일자이며, 첫 버전 1.0.0은 2026년 8월 26일자입니다.',
          '프로세서: EQ, 컴프레서, 디하시/디에서, 게이트, 새추레이션, 레벨 라이더 등 연동 모듈 8개.',
          '믹스 보기: 인스턴스끼리 통신해 그룹, 깊이 레이어, 프로젝트 전체 자동 레벨 조정을 합니다.',
          '비용: 유료 비공개 소스이며 확인일에는 할인 가격이었습니다.',
          '제조사: sonible GmbH, 오스트리아 그라츠.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 smart:chain을 설치, 실행, 청취하지 않았으며 음질과 제안의 유용성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'smart:chain 설치 전 확인할 점',
        content: '**설치 전에 지연 모드, 사용할 플러그인 형식, 체험 조건을 확인하세요.**',
        items: [
          '페이지 상단에서 강조하지 않는 점: [FAQ](https://www.sonible.com/products/smartchain/)에 따르면 Low Latency 모드는 게이트, 디에서/디하시, 오버샘플링을 비활성화합니다.',
          '알려진 제한: 모듈 순서는 고정이고 타사 플러그인을 불러올 수 없으며, 그룹은 최대 10개 인스턴스입니다.',
          '주의: 확인한 페이지에는 인증 방식, 인터넷 없이 분석이 되는지, 플러그인이 보내는 데이터가 나와 있지 않습니다.',
          '대안: EQ만 필요하다면 [sonible smart:EQ 4](/ko/power-local-llm/sonible-smarteq-review).',
          '이 페이지가 더하는 것: 지연 관련 대가, 버전 이력, 미확인 사항을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-smart-chain',
        title: 'smart:chain란 무엇인가요?',
        content: [
          '**smart:chain은 여러 믹싱 프로세서가 하나의 오디오 분석을 공유하는 지능형 채널 스트립입니다.** sonible은 AI 보조형이라고 설명하며 모든 파라미터를 편집할 수 있다고 밝힙니다.',
          'sonible은 오디오로 학습한 신경망 등 smart 플러그인의 머신러닝을 [블로그 인터뷰](https://www.sonible.com/blog/plugins-with-ai/)에서 설명합니다. 해당 글은 이전 제품 smart:EQ 3에 관한 것이며 smart:chain에 관한 것은 아닙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**smart:chain은 30일 체험판이 있는 유료 플러그인으로 sonible 웹사이트에서 판매됩니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[sonible.com/products/smartchain](https://www.sonible.com/products/smartchain/)',
          },
          {
            '항목': '가격',
            '내용': '할인 99 €, 정가 179 €. Studio Bundle에도 포함',
          },
          {
            '항목': '체험',
            '내용': 'sonible에 따르면 제한 없이 30일. 이메일과 동의 필요',
          },
          {
            '항목': 'Mac',
            '내용': 'VST3, AU, AAX. macOS 11 이상',
          },
          {
            '항목': 'Windows',
            '내용': 'VST3, AAX',
          },
          {
            '항목': '개인정보',
            '내용': '[sonible.com/privacy-policy](https://www.sonible.com/privacy-policy/)',
          },
        ],
        note: '2026년 12월 25일에 표시된 sonible의 유로 가격이며, 할인 종료 후 달라질 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**다음은 sonible이 설명하는 기능이며 검증하지 않았습니다.**',
        ],
        items: [
          '**시작점.** 한 번의 오디오 분석으로 모듈을 설정하고, 음색 컨트롤로 다른 방향도 시도할 수 있습니다.',
          '**깊이 배치.** 그룹 안에서 앞·중간·뒤 레이어에 두면 EQ, 컴프레서 동작, 레벨이 달라집니다.',
          '**Auto Leveling.** 학습한 모든 인스턴스의 레벨을 장르 프로필에 맞추고 믹스·그룹·트랙 단위로 미세 조정합니다.',
          '**학습 요령.** sonible은 알맞은 프로필을 고르고 악기가 또렷이 연주되는 구간에서 학습하라고 권합니다.',
          '**중복 처리 피하기.** FAQ는 버스와 그 개별 트랙에 동시에 쓰지 말라고 안내합니다.',
          '**버전 1.1.0.** 인스턴스 화면에 프로필 선택, 뮤트, 솔로, 트림이 추가되고 안정성 오류가 수정되었습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터와 개인정보',
        content: [
          '**smart:chain은 DAW 안에서 오디오를 처리하는 설치형 소프트웨어이지만, 분석이 사용자 컴퓨터에만 머문다고 sonible 페이지에 명시되어 있지는 않습니다.**',
        ],
        callouts: [
          {
            type: 'note',
            text: '네트워크 동작은 조사하지 않았습니다. 개인정보 처리방침은 회사 주소 확인에 사용했으며, 플러그인이 무엇을 전송하는지는 확인한 페이지에 없습니다.',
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
            '앱': '[sonible smart:EQ 4](/ko/power-local-llm/sonible-smarteq-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '유료 / 독점',
            '주요 차이': 'EQ 전용으로 더 세밀한 EQ 제어',
          },
          {
            '앱': '[AudioSmith](/ko/power-local-llm/audiosmith-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '음성·음악 생성 도구로 믹싱 플러그인이 아님',
          },
          {
            '앱': '[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '스템을 분리하며 믹싱은 하지 않음',
          },
        ],
        note: '용도가 다른 도구들이며 smart:chain과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'sonible의 개별 플러그인을 쓰는 것과 같나요?',
            a: '다릅니다. sonible에 따르면 모듈이 고정 신호 흐름에서 분석을 공유해 개별 플러그인보다 CPU를 덜 쓰며, 개별 제품은 더 세밀한 조절을 제공합니다.',
          },
          {
            q: '다른 sonible 플러그인을 안에 불러올 수 있나요?',
            a: '불가능합니다. sonible은 플러그인 호스트가 아니라고 밝혀, 자사·타사 플러그인 모두 불러올 수 없습니다.',
          },
          {
            q: 'Linux 버전이 있나요?',
            a: '사양에는 Mac과 Windows 형식만 나와 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'smart:chain은 여러 보조형 믹싱 프로세서와 세션 전체 레벨 조정을 하나에 담은 플러그인입니다. 게이트나 디에서에 의존한다면 지연 없는 모드에서 둘 다 꺼지므로 녹음보다 믹싱에 적합합니다. 체험판으로 자신의 DAW에서 확인하고, 인증과 오프라인 사용이 중요하면 sonible에 문의하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[smart:chain 제품 페이지](https://www.sonible.com/products/smartchain/): 기능, FAQ, 사양, 변경 기록, 가격. 2026년 12월 25일 확인.',
          '[sonible 블로그: Artificial Intelligence inside](https://www.sonible.com/blog/plugins-with-ai/): 제조사의 머신러닝 설명. 2026년 12월 25일 확인.',
          '[sonible 법적 고지](https://www.sonible.com/impressum/): 회사 주소. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[sonible smart:EQ 4 리뷰](/ko/power-local-llm/sonible-smarteq-review): 같은 제조사의 지능형 EQ.',
          '[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review): Mac용 로컬 음성·음악 스튜디오.',
          '[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
