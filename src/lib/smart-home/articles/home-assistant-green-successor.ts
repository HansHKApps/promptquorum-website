// Home Assistant Green Successor 2027: Wait or Buy Now?
// Slug: home-assistant-green-successor  (cluster: smart-home, theme Buyer's Guides)
// Keep separate from: best-smart-home-hubs-2027 (the "best hub" comparison; do not repeat it here)
// Sources (read 2026-12-28, documentation only, NO hands-on testing): home-assistant.io (green, yellow, connect/zbt-2, installation, common-tasks/general/backups),
// nabucasa.com news index + 2026-01-08 Green pricing post, raspberrypi.com 2026-02-02 price post, homey.app, tbreak.com and raspberry.tips (for the October 2026 Verge interview;
// the Verge article itself could not be opened by our tools), community.home-assistant.io thread (Nov 2026), BerryBase shop page.
// NOT confirmed (do not state as fact): Verge wording; "two 2026 price increases" (only the 2026-01-08 post is sourced); Yellow end-of-production date;
// current absolute Raspberry Pi 5 and N100/N150 mini PC prices; power draw of the alternatives.
// Recheck this page when Nabu Casa announces new hardware.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.home-assistant.io/green/',
    nugget: {
      angle: 'no successor is announced, only reported for 2027',
      fact: 'The Nabu Casa news index lists no Green successor post as of 28 December 2026; the 2027 plan comes from press coverage of an October 2026 interview.',
      sourceUrl: 'https://www.nabucasa.com/news/',
      readDate: '2026-12-28',
    },
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Home Assistant Green Successor 2027: Wait or Buy Now?',
    seoTitle: 'Home Assistant Green Successor 2027: Wait or Buy Now?',
    intro:
      'A simpler successor to the Home Assistant Green is reported for 2027, but nothing has been unveiled: no date, no specifications, no price. This page separates what is confirmed from what is not, shows what Green costs and does today, and lists what to buy instead if you do not want to wait. It is based on the maker\'s pages, press coverage and shop listings read on 28 December 2026; PromptQuorum has not tested any of the hardware.',
    metaDescription:
      'No Home Assistant Green successor has been unveiled; 2027 is only reported. What is known, what Green costs today and which alternatives to buy now.',
    twitterDescription:
      'Home Assistant Green successor: reported for 2027, no date or price. What is confirmed, what Green costs today and alternatives you can buy now.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    audience: 'People deciding whether to buy a Home Assistant Green now or wait for a successor',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'home assistant green successor',
      'home assistant green nachfolger',
      'home assistant green alternative',
      'home assistant green 2027',
      'home assistant green price',
      'home assistant yellow discontinued',
    ],
    leadAnswerBlock:
      '**As of 28 December 2026, no Home Assistant Green successor has been unveiled.** Press coverage of an October 2026 interview with founder Paulus Schoutsen says a simpler device is planned for 2027, with no date, specifications or price. There is no confirmed reason to hold off buying if you need a hub now.',
    quickAnswerTop: {
      en: {
        question: 'Is there a Home Assistant Green successor, and should I wait?',
        answer:
          'Not officially. A successor is reported for 2027, but Nabu Casa has published no announcement, so there is nothing concrete to wait for. Buy now if you need a hub; wait only if you can live without one.',
        bullets: [
          'Nothing official: the Nabu Casa news page has no successor post (read 28 December 2026).',
          'Green today: $199 / €179 recommended price, no built-in Zigbee or Thread.',
          'Alternatives: a Raspberry Pi 5, an N100/N150 mini PC or Homey Pro.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Short Answer', anchor: 'short-answer' },
      { label: 'What Is Confirmed and What Is Not', anchor: 'confirmed' },
      { label: 'Home Assistant Green Today', anchor: 'green-today' },
      { label: 'Wait or Buy?', anchor: 'wait-or-buy' },
      { label: 'Alternatives You Can Buy Now', anchor: 'alternatives' },
      { label: 'Moving to New Hardware Later', anchor: 'migrate' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'A simpler Home Assistant Green successor is reported for 2027, but no date, specifications or price exist, so waiting has no confirmed payoff.' },
      { type: 'plain-terms', content: 'Home Assistant Green is a small box that runs Home Assistant for you. A newer box is rumoured for 2027, but until the maker announces it you can only compare what is on sale today.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Not announced: Nabu Casa has published no successor post; 2027 comes from press coverage of an October 2026 interview.',
          'Green still sells at $199 / €179 recommended price; retailers can charge more.',
          'It has no built-in Zigbee or Thread; the Connect ZBT-2 adds one of them for $49 / €45.',
          'Yellow is discontinued; Raspberry Pi 5, a mini PC and Homey Pro are the current alternatives.',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: 'Short Answer',
        content:
          '**There is no announced successor, so there is no date to wait for.** The table gives the facts we could confirm.',
        columns: ['Question', 'Answer'],
        rows: [
          { Question: 'Announced?', Answer: 'No official announcement found' },
          { Question: 'Date?', Answer: 'Reported for 2027; no date' },
          { Question: 'Price or specs?', Answer: 'None published' },
          { Question: 'Should I wait?', Answer: 'Only if you can do without a hub' },
        ],
        note: 'Based on the Nabu Casa news page and press coverage read on 28 December 2026.',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: 'What Is Confirmed and What Is Not',
        content:
          '**Only one thing is reported: a simpler successor for 2027.** The tbreak.com report on an October 2026 interview with Home Assistant founder Paulus Schoutsen says it should feel more like adding a Philips Hue hub, and that no date, specifications or price were given. raspberry.tips describes the same hint. We could not open The Verge article behind these reports, so we do not quote it.',
        items: [
          '**Official:** the [Nabu Casa news page](https://www.nabucasa.com/news/) lists no successor post; the newest items are from December 2026.',
          '**Reported:** a simpler device for 2027, per [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) and [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison).',
          '**Not known:** name, price, specifications, whether Green stays on sale, and how it relates to Yellow.',
          '**Opinion only:** a November 2026 forum thread asks about a successor without an official reply.',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: 'Home Assistant Green Today',
        content:
          '**Green is a small box with a Rockchip RK3566, 4 GB RAM and 32 GB storage that runs Home Assistant out of the box.** Specifications are from the [official Green page](https://www.home-assistant.io/green/): Gigabit Ethernet, two USB 2.0 ports, about 1.7 W idle and 3 W under load.',
        items: [
          '**Price:** $199 excluding tax or €179 including tax, according to the official page; it adds that prices differ by region.',
          '**Price change:** Nabu Casa [announced in January 2026](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/) that retail prices would rise because component costs had nearly doubled.',
          '**Retail example:** BerryBase in Germany showed €189.00 and "not available" on 28 December 2026.',
          '**Radios:** no built-in Zigbee or Thread; the [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) costs $49 / €45 and runs Zigbee or Thread, one at a time.',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: 'Wait or Buy?',
        content:
          '**Buy now if you need a hub; there is no confirmed release to wait for.** If you already own a Green, nothing reported so far is a reason to replace it.',
        columns: ['Your situation', 'What fits'],
        rows: [
          { 'Your situation': 'Starting now', 'What fits': 'Green or a Pi 5 / mini PC' },
          { 'Your situation': 'Already own a Green', 'What fits': 'Keep it; nothing announced' },
          { 'Your situation': 'Need Zigbee or Thread', 'What fits': 'Green + ZBT-2, or Homey Pro' },
          { 'Your situation': 'Want cameras or local AI', 'What fits': 'A mini PC (see below)' },
        ],
        note: 'Local AI and camera recording need more memory than Green offers; see the mini-PC guide linked below.',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives You Can Buy Now',
        content:
          '**Three routes are on sale today; Yellow is not one of them.** The [official installation page](https://www.home-assistant.io/installation/) lists Green, a dedicated device such as a Raspberry Pi or mini PC, or a shared system. The [Yellow page](https://www.home-assistant.io/yellow/) says it is discontinued and no longer in production but still receives software updates. We could not confirm current prices for the Pi and mini PCs, so check a shop before buying.',
        columns: ['Option', 'Price', 'Effort', 'Zigbee / Thread', 'Best for'],
        rows: [
          { Option: 'Home Assistant Green', Price: '$199 / €179 (MSRP)', Effort: 'Plug in', 'Zigbee / Thread': 'Needs ZBT-2', 'Best for': 'Easiest start' },
          { Option: 'Raspberry Pi 5', Price: 'Varies by RAM', Effort: 'Install HAOS', 'Zigbee / Thread': 'Needs dongle', 'Best for': 'Tinkerers' },
          { Option: 'N100/N150 mini PC', Price: 'Varies; check shop', Effort: 'Install HAOS', 'Zigbee / Thread': 'Needs dongle', 'Best for': 'Cameras, local AI' },
          { Option: 'Homey Pro', Price: '$449 (mini $249)', Effort: 'Plug in', 'Zigbee / Thread': 'Built in', 'Best for': 'Built-in radios' },
        ],
        note: 'Raspberry Pi raised prices in February 2026 by $10 (2 GB), $15 (4 GB), $30 (8 GB) and $60 (16 GB); the 1 GB stays $45, per its official post. We did not confirm power use for the alternatives.',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: 'Moving to New Hardware Later',
        content:
          '**A backup restores onto different hardware, so buying now does not lock you in.** The [official backup guide](https://www.home-assistant.io/common-tasks/general/backups/) says migration works across hardware types, for example from a Raspberry Pi to another device.',
        items: [
          'Restore during onboarding: upload the backup and enter the encryption key from the emergency kit.',
          'Plug the Zigbee or Z-Wave radio into the new device first; a different radio means Zigbee must be migrated.',
          'The new device needs more free storage than the old "Disk used" plus 2 GB; a large restore can take about 45 minutes.',
          'Logs, caches and external databases are not included unless the database runs as an app.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is Home Assistant Green being discontinued?', a: 'We found no announcement saying so. The official page still lists Green at $199 / €179, and Nabu Casa started a refurbished-Green programme in March 2026.' },
          { q: 'Does the Yellow still exist?', a: 'The official page marks it discontinued and no longer in production, but says it continues to receive software updates. It gives no end-of-production date.' },
          { q: 'Do I need the ZBT-2?', a: 'Only for Zigbee or Thread on a Green, which has no built-in radio. The ZBT-2 runs one of the two at a time; its predecessor, the ZBT-1, is discontinued.' },
          { q: 'Is the Green still worth buying?', a: 'Yes for automations with the least setup. If you also want cameras or local AI, a mini PC fits better, so compare before you buy.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/), [Yellow](https://www.home-assistant.io/yellow/), [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) and [installation](https://www.home-assistant.io/installation/), read 28 December 2026.',
          '[Backups and restore](https://www.home-assistant.io/common-tasks/general/backups/), read 28 December 2026.',
          '[Nabu Casa news](https://www.nabucasa.com/news/) and the [January 2026 Green pricing post](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          'Press on the October 2026 interview: [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) and [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison); original on [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out) (not opened by us).',
          '[Raspberry Pi price post, 2 February 2026](https://www.raspberrypi.com/news/more-memory-driven-price-rises/) and [Homey Pro](https://homey.app/en-us/homey-pro/).',
          '[BerryBase listing](https://www.berrybase.de/home-assistant-green-smart-home-zentrale), read 28 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best smart home hubs for local control](/smart-home/best-smart-home-hubs-2027) compares Green with Hubitat, Homey and others.',
          '[Home Assistant getting-started guide](/smart-home/home-assistant-getting-started) covers installing it on any of these devices.',
          '[GMKtec G3 Plus for local AI](/smart-home/gmktec-g3-plus-local-ai-review) is one mini-PC option.',
          '[Home Assistant Assist review](/power-local-llm/home-assistant-assist-review) looks at its built-in voice assistant.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Home Assistant Green Nachfolger 2027: Warten oder kaufen?',
    seoTitle: 'Home Assistant Green Nachfolger 2027: Warten oder kaufen?',
    intro:
      'Ein einfacherer Nachfolger des Home Assistant Green wird für 2027 berichtet, vorgestellt wurde aber nichts: kein Termin, keine technischen Daten, kein Preis. Diese Seite trennt, was bestätigt ist und was nicht, zeigt, was der Green heute kostet und kann, und nennt Alternativen, wenn Sie nicht warten möchten. Grundlage sind die Seiten des Herstellers, Presseberichte und Shop-Einträge, gelesen am 28. Dezember 2026; PromptQuorum hat keine der Hardware-Geräte getestet.',
    metaDescription:
      'Home Assistant Green Nachfolger: laut Presse für 2027 geplant, ohne Termin und Preis. Was bekannt ist, was Green kostet und welche Alternativen es gibt.',
    twitterDescription:
      'Home Assistant Green Nachfolger: für 2027 berichtet, ohne Termin und Preis. Was bestätigt ist, was der Green heute kostet und welche Alternativen Sie jetzt kaufen können.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    audience: 'Menschen, die entscheiden, ob sie einen Home Assistant Green jetzt kaufen oder auf einen Nachfolger warten',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'home assistant green nachfolger',
      'home assistant green alternative',
      'home assistant green alternativen',
      'home assistant green kaufen',
      'home assistant green preis',
      'home assistant green 2027',
    ],
    leadAnswerBlock:
      '**Stand 28. Dezember 2026 wurde kein Nachfolger des Home Assistant Green vorgestellt.** Presseberichte über ein Interview mit Gründer Paulus Schoutsen vom Oktober 2026 nennen ein einfacheres Gerät für 2027, ohne Termin, technische Daten oder Preis. Es gibt keinen bestätigten Grund, den Kauf aufzuschieben, wenn Sie jetzt einen Hub brauchen.',
    quickAnswerTop: {
      de: {
        question: 'Gibt es einen Nachfolger für den Home Assistant Green, und sollte ich warten?',
        answer:
          'Offiziell nein. Ein Nachfolger wird für 2027 berichtet, aber Nabu Casa hat nichts angekündigt, es gibt also nichts Konkretes, auf das sich das Warten lohnt. Kaufen Sie jetzt, wenn Sie einen Hub brauchen; warten Sie nur, wenn es auch ohne geht.',
        bullets: [
          'Nichts Offizielles: Die Nachrichtenseite von Nabu Casa enthält keinen Beitrag zu einem Nachfolger (gelesen am 28. Dezember 2026).',
          'Green heute: 179 € empfohlener Preis (in den USA 199 US-Dollar), kein eingebautes Zigbee oder Thread.',
          'Alternativen: ein Raspberry Pi 5, ein N100/N150-Mini-PC oder Homey Pro.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Kurze Antwort', anchor: 'short-answer' },
      { label: 'Was bestätigt ist und was nicht', anchor: 'confirmed' },
      { label: 'Home Assistant Green heute', anchor: 'green-today' },
      { label: 'Warten oder kaufen?', anchor: 'wait-or-buy' },
      { label: 'Alternativen, die Sie jetzt kaufen können', anchor: 'alternatives' },
      { label: 'Später auf neue Hardware umziehen', anchor: 'migrate' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ein einfacherer Nachfolger des Home Assistant Green wird für 2027 berichtet, aber es gibt weder Termin noch technische Daten oder Preis, daher hat das Warten keinen bestätigten Nutzen.' },
      { type: 'plain-terms', content: 'Home Assistant Green ist eine kleine Box, die Home Assistant für Sie betreibt. Eine neuere Box wird für 2027 gemunkelt, doch solange der Hersteller sie nicht ankündigt, können Sie nur vergleichen, was heute im Handel ist.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Nicht angekündigt: Nabu Casa hat keinen Beitrag zu einem Nachfolger veröffentlicht; 2027 stammt aus Presseberichten über ein Interview vom Oktober 2026.',
          'Der Green wird weiter für 179 € empfohlenen Preis verkauft (in den USA 199 US-Dollar); Händler können mehr verlangen.',
          'Er hat kein eingebautes Zigbee oder Thread; der Connect ZBT-2 ergänzt eines von beiden für 45 € (in den USA 49 US-Dollar).',
          'Der Yellow ist eingestellt; Raspberry Pi 5, ein Mini-PC und Homey Pro sind die aktuellen Alternativen.',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: 'Kurze Antwort',
        content:
          '**Es gibt keinen angekündigten Nachfolger, also keinen Termin, auf den Sie warten könnten.** Die Tabelle zeigt die Fakten, die wir bestätigen konnten.',
        columns: ['Frage', 'Antwort'],
        rows: [
          { Frage: 'Angekündigt?', Antwort: 'Keine offizielle Ankündigung gefunden' },
          { Frage: 'Termin?', Antwort: 'Für 2027 berichtet; kein Termin' },
          { Frage: 'Preis oder technische Daten?', Antwort: 'Keine veröffentlicht' },
          { Frage: 'Sollte ich warten?', Antwort: 'Nur, wenn es ohne Hub geht' },
        ],
        note: 'Auf Grundlage der Nachrichtenseite von Nabu Casa und von Presseberichten, gelesen am 28. Dezember 2026.',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: 'Was bestätigt ist und was nicht',
        content:
          '**Berichtet wird nur eines: ein einfacherer Nachfolger für 2027.** Der Bericht von tbreak.com über ein Interview mit Home-Assistant-Gründer Paulus Schoutsen vom Oktober 2026 sagt, er solle sich eher anfühlen wie das Hinzufügen eines Philips-Hue-Hubs, und dass weder Termin noch technische Daten oder Preis genannt wurden. raspberry.tips beschreibt denselben Hinweis. Den Artikel von The Verge hinter diesen Berichten konnten wir nicht öffnen, deshalb zitieren wir ihn nicht.',
        items: [
          '**Offiziell:** Die [Nachrichtenseite von Nabu Casa](https://www.nabucasa.com/news/) enthält keinen Beitrag zu einem Nachfolger; die neuesten Einträge stammen vom Dezember 2026.',
          '**Berichtet:** ein einfacheres Gerät für 2027, laut [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) und [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison).',
          '**Nicht bekannt:** Name, Preis, technische Daten, ob der Green weiter verkauft wird und wie das Gerät zum Yellow steht.',
          '**Nur Meinung:** Ein Forenbeitrag vom November 2026 fragt nach einem Nachfolger, ohne dass eine offizielle Antwort vorliegt.',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: 'Home Assistant Green heute',
        content:
          '**Der Green ist eine kleine Box mit Rockchip RK3566, 4 GB RAM und 32 GB Speicher, die Home Assistant ab Werk betreibt.** Die technischen Daten stammen von der [offiziellen Green-Seite](https://www.home-assistant.io/green/): Gigabit-Ethernet, zwei USB-2.0-Anschlüsse, etwa 1,7 W im Leerlauf und 3 W unter Last.',
        items: [
          '**Preis:** 179 € inklusive Steuern (in den USA 199 US-Dollar ohne Steuern), laut offizieller Seite; sie fügt hinzu, dass die Preise je nach Region abweichen.',
          '**Preisänderung:** Nabu Casa [kündigte im Januar 2026 an](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/), dass die Verkaufspreise steigen würden, weil sich die Bauteilkosten fast verdoppelt hätten.',
          '**Beispiel aus dem Handel:** BerryBase in Deutschland zeigte am 28. Dezember 2026 189,00 € und „nicht verfügbar“.',
          '**Funkmodule:** kein eingebautes Zigbee oder Thread; der [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) kostet 45 € (in den USA 49 US-Dollar) und betreibt Zigbee oder Thread, jeweils nur eines.',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: 'Warten oder kaufen?',
        content:
          '**Kaufen Sie jetzt, wenn Sie einen Hub brauchen; es gibt keinen bestätigten Release, auf den sich das Warten lohnt.** Wenn Sie bereits einen Green besitzen, ist nichts bisher Berichtetes ein Grund, ihn zu ersetzen.',
        columns: ['Ihre Situation', 'Was passt'],
        rows: [
          { 'Ihre Situation': 'Sie fangen jetzt an', 'Was passt': 'Green oder Pi 5 / Mini-PC' },
          { 'Ihre Situation': 'Sie besitzen schon einen Green', 'Was passt': 'Behalten; nichts angekündigt' },
          { 'Ihre Situation': 'Sie brauchen Zigbee oder Thread', 'Was passt': 'Green + ZBT-2 oder Homey Pro' },
          { 'Ihre Situation': 'Sie wollen Kameras oder lokale KI', 'Was passt': 'Ein Mini-PC (siehe unten)' },
        ],
        note: 'Lokale KI und Kameraaufzeichnung brauchen mehr Speicher, als der Green bietet; siehe die unten verlinkte Mini-PC-Anleitung.',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativen, die Sie jetzt kaufen können',
        content:
          '**Drei Wege sind heute im Handel; der Yellow gehört nicht dazu.** Die [offizielle Installationsseite](https://www.home-assistant.io/installation/) nennt den Green, ein dediziertes Gerät wie einen Raspberry Pi oder Mini-PC oder ein gemeinsam genutztes System. Die [Yellow-Seite](https://www.home-assistant.io/yellow/) sagt, er sei eingestellt und nicht mehr in Produktion, erhalte aber weiter Software-Updates. Aktuelle Preise für den Pi und Mini-PCs konnten wir nicht bestätigen, prüfen Sie daher vor dem Kauf einen Shop.',
        columns: ['Option', 'Preis', 'Aufwand', 'Zigbee / Thread', 'Am besten für'],
        rows: [
          { Option: 'Home Assistant Green', Preis: '179 € UVP (US: 199 US-Dollar)', Aufwand: 'Einstecken', 'Zigbee / Thread': 'Braucht ZBT-2', 'Am besten für': 'Einfachster Start' },
          { Option: 'Raspberry Pi 5', Preis: 'Je nach RAM', Aufwand: 'HAOS installieren', 'Zigbee / Thread': 'Braucht Dongle', 'Am besten für': 'Bastler' },
          { Option: 'N100/N150-Mini-PC', Preis: 'Schwankt; Shop prüfen', Aufwand: 'HAOS installieren', 'Zigbee / Thread': 'Braucht Dongle', 'Am besten für': 'Kameras, lokale KI' },
          { Option: 'Homey Pro', Preis: '449 US-Dollar (mini 249 US-Dollar)', Aufwand: 'Einstecken', 'Zigbee / Thread': 'Eingebaut', 'Am besten für': 'Eingebaute Funkmodule' },
        ],
        note: 'Raspberry Pi hob die Preise im Februar 2026 an, um 10 US-Dollar (2 GB), 15 US-Dollar (4 GB), 30 US-Dollar (8 GB) und 60 US-Dollar (16 GB); das 1-GB-Modell bleibt bei 45 US-Dollar, laut dem offiziellen Beitrag. Den Stromverbrauch der Alternativen haben wir nicht bestätigt.',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: 'Später auf neue Hardware umziehen',
        content:
          '**Ein Backup lässt sich auf anderer Hardware wiederherstellen, ein Kauf jetzt bindet Sie also nicht fest.** Die [offizielle Backup-Anleitung](https://www.home-assistant.io/common-tasks/general/backups/) sagt, die Migration funktioniere zwischen Hardwaretypen, zum Beispiel von einem Raspberry Pi auf ein anderes Gerät.',
        items: [
          'Stellen Sie beim Onboarding wieder her: Laden Sie das Backup hoch und geben Sie den Verschlüsselungsschlüssel aus dem Notfall-Kit ein.',
          'Stecken Sie das Zigbee- oder Z-Wave-Funkmodul zuerst in das neue Gerät; bei einem anderen Funkmodul muss Zigbee migriert werden.',
          'Das neue Gerät braucht mehr freien Speicher als der bisherige Wert „Disk used“ plus 2 GB; eine große Wiederherstellung kann etwa 45 Minuten dauern.',
          'Logs, Caches und externe Datenbanken sind nicht enthalten, es sei denn, die Datenbank läuft als App.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Wird der Home Assistant Green eingestellt?', a: 'Eine entsprechende Ankündigung haben wir nicht gefunden. Die offizielle Seite führt den Green weiter für 179 € (in den USA 199 US-Dollar), und Nabu Casa hat im März 2026 ein Programm für generalüberholte Green gestartet.' },
          { q: 'Gibt es den Yellow noch?', a: 'Die offizielle Seite kennzeichnet ihn als eingestellt und nicht mehr in Produktion, sagt aber, er erhalte weiter Software-Updates. Ein Datum für das Ende der Produktion nennt sie nicht.' },
          { q: 'Brauche ich den ZBT-2?', a: 'Nur für Zigbee oder Thread an einem Green, der kein eingebautes Funkmodul hat. Der ZBT-2 betreibt jeweils eines von beiden; sein Vorgänger, der ZBT-1, ist eingestellt.' },
          { q: 'Lohnt sich der Green noch?', a: 'Ja für Automatisierungen mit dem geringsten Einrichtungsaufwand. Wenn Sie auch Kameras oder lokale KI wollen, passt ein Mini-PC besser, vergleichen Sie also vor dem Kauf.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/), [Yellow](https://www.home-assistant.io/yellow/), [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) und [Installation](https://www.home-assistant.io/installation/), gelesen am 28. Dezember 2026.',
          '[Backups und Wiederherstellung](https://www.home-assistant.io/common-tasks/general/backups/), gelesen am 28. Dezember 2026.',
          '[Nabu-Casa-Nachrichten](https://www.nabucasa.com/news/) und der [Beitrag zur Green-Preisänderung vom Januar 2026](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          'Presse zum Interview vom Oktober 2026: [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) und [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison); Original bei [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out) (von uns nicht geöffnet).',
          '[Raspberry-Pi-Beitrag zu den Preisen, 2. Februar 2026](https://www.raspberrypi.com/news/more-memory-driven-price-rises/) und [Homey Pro](https://homey.app/en-us/homey-pro/).',
          '[BerryBase-Eintrag](https://www.berrybase.de/home-assistant-green-smart-home-zentrale), gelesen am 28. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Die besten Smart-Home-Hubs für lokale Steuerung](/de/smart-home/best-smart-home-hubs-2027) vergleicht den Green mit Hubitat, Homey und anderen.',
          '[Home-Assistant-Einsteiger-Leitfaden](/de/smart-home/home-assistant-getting-started) zeigt die Installation auf all diesen Geräten.',
          '[GMKtec G3 Plus für lokale KI](/de/smart-home/gmktec-g3-plus-local-ai-review) ist eine Mini-PC-Option.',
          '[Home Assistant Assist im Test](/de/power-local-llm/home-assistant-assist-review) betrachtet den eingebauten Sprachassistenten.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Successeur du Home Assistant Green 2027 : attendre ou acheter ?',
    seoTitle: 'Successeur du Home Assistant Green 2027 : attendre ?',
    intro:
      'Un successeur plus simple au Home Assistant Green est évoqué pour 2027, mais rien n\'a été dévoilé : ni date, ni caractéristiques, ni prix. Cette page distingue ce qui est confirmé de ce qui ne l\'est pas, montre ce que coûte et ce que fait le Green aujourd\'hui, et liste quoi acheter à la place si vous ne voulez pas attendre. Elle repose sur les pages de l\'éditeur, la presse et des fiches de boutiques lues le 28 décembre 2026 ; PromptQuorum n\'a testé aucun de ces matériels.',
    metaDescription:
      'Aucun successeur du Home Assistant Green n\'est dévoilé : 2027 n\'est que rapporté, sans date ni prix. Ce qui est établi, prix du Green, alternatives.',
    twitterDescription:
      'Successeur du Home Assistant Green : évoqué pour 2027, sans date ni prix. Ce qui est confirmé, ce que coûte le Green aujourd\'hui et les alternatives à acheter maintenant.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    audience: 'Personnes qui hésitent entre acheter un Home Assistant Green maintenant ou attendre un successeur',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'successeur home assistant green',
      'home assistant green nouvelle version',
      'alternative home assistant green',
      'home assistant green 2027',
      'prix home assistant green',
      'home assistant yellow arrêté',
    ],
    leadAnswerBlock:
      '**Au 28 décembre 2026, aucun successeur du Home Assistant Green n\'a été dévoilé.** D\'après la presse, qui relaie un entretien d\'octobre 2026 avec le fondateur Paulus Schoutsen, un appareil plus simple est prévu pour 2027, sans date, caractéristiques ni prix. Rien de confirmé ne justifie de repousser l\'achat si vous avez besoin d\'un hub dès maintenant.',
    quickAnswerTop: {
      fr: {
        question: 'Existe-t-il un successeur au Home Assistant Green, et faut-il attendre ?',
        answer:
          'Pas officiellement. Un successeur est rapporté pour 2027, mais Nabu Casa n\'a publié aucune annonce : il n\'y a donc rien de concret à attendre. Achetez maintenant si vous avez besoin d\'un hub ; n\'attendez que si vous pouvez vous en passer.',
        bullets: [
          'Rien d\'officiel : la page d\'actualités de Nabu Casa ne contient aucun article sur un successeur (lue le 28 décembre 2026).',
          'Le Green aujourd\'hui : prix recommandé de 199 $ / 179 €, sans Zigbee ni Thread intégré.',
          'Alternatives : un Raspberry Pi 5, un mini-PC N100/N150 ou le Homey Pro.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Réponse courte', anchor: 'short-answer' },
      { label: 'Ce qui est confirmé et ce qui ne l\'est pas', anchor: 'confirmed' },
      { label: 'Le Home Assistant Green aujourd\'hui', anchor: 'green-today' },
      { label: 'Attendre ou acheter ?', anchor: 'wait-or-buy' },
      { label: 'Alternatives à acheter maintenant', anchor: 'alternatives' },
      { label: 'Passer plus tard à un autre matériel', anchor: 'migrate' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Pour aller plus loin', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Un successeur plus simple au Home Assistant Green est rapporté pour 2027, mais il n\'existe ni date, ni caractéristiques, ni prix : attendre n\'a donc aucun bénéfice confirmé.' },
      { type: 'plain-terms', content: 'Home Assistant Green est un petit boîtier qui fait tourner Home Assistant pour vous. Un boîtier plus récent est évoqué pour 2027, mais tant que l\'éditeur ne l\'a pas annoncé, vous ne pouvez comparer que ce qui est en vente aujourd\'hui.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        items: [
          'Non annoncé : Nabu Casa n\'a publié aucun article sur un successeur ; 2027 vient de la presse qui relaie un entretien d\'octobre 2026.',
          'Le Green se vend toujours au prix recommandé de 199 $ / 179 € ; les revendeurs peuvent demander plus.',
          'Il n\'a ni Zigbee ni Thread intégré ; le Connect ZBT-2 en ajoute un des deux pour 49 $ / 45 €.',
          'Le Yellow est arrêté ; Raspberry Pi 5, un mini-PC et le Homey Pro sont les alternatives actuelles.',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: 'Réponse courte',
        content:
          '**Aucun successeur n\'est annoncé, il n\'y a donc pas de date à attendre.** Le tableau donne les faits que nous avons pu confirmer.',
        columns: ['Question', 'Réponse'],
        rows: [
          { Question: 'Annoncé ?', Réponse: 'Aucune annonce officielle trouvée' },
          { Question: 'Date ?', Réponse: 'Rapporté pour 2027 ; pas de date' },
          { Question: 'Prix ou caractéristiques ?', Réponse: 'Rien de publié' },
          { Question: 'Faut-il attendre ?', Réponse: 'Seulement si vous pouvez vous passer de hub' },
        ],
        note: 'D\'après la page d\'actualités de Nabu Casa et la presse, lues le 28 décembre 2026.',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: 'Ce qui est confirmé et ce qui ne l\'est pas',
        content:
          '**Une seule chose est rapportée : un successeur plus simple pour 2027.** L\'article de tbreak.com sur un entretien d\'octobre 2026 avec le fondateur de Home Assistant, Paulus Schoutsen, indique qu\'il devrait ressembler davantage à l\'ajout d\'un hub Philips Hue, et qu\'aucune date, caractéristique ni prix n\'a été donné. raspberry.tips décrit la même allusion. Nous n\'avons pas pu ouvrir l\'article de The Verge à l\'origine de ces comptes rendus, et ne le citons donc pas.',
        items: [
          '**Officiel :** la [page d\'actualités de Nabu Casa](https://www.nabucasa.com/news/) ne liste aucun article sur un successeur ; les plus récents datent de décembre 2026.',
          '**Rapporté :** un appareil plus simple pour 2027, selon [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) et [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison).',
          '**Inconnu :** le nom, le prix, les caractéristiques, si le Green reste en vente et le lien avec le Yellow.',
          '**Simple opinion :** un fil de forum de novembre 2026 pose la question d\'un successeur sans réponse officielle.',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: 'Le Home Assistant Green aujourd\'hui',
        content:
          '**Le Green est un petit boîtier avec un Rockchip RK3566, 4 GB de RAM et 32 GB de stockage, qui fait tourner Home Assistant dès la sortie de la boîte.** Les caractéristiques proviennent de la [page officielle du Green](https://www.home-assistant.io/green/) : Ethernet Gigabit, deux ports USB 2.0, environ 1.7 W au repos et 3 W en charge.',
        items: [
          '**Prix :** 199 $ hors taxes ou 179 € TTC, selon la page officielle, qui précise que les prix varient selon les régions.',
          '**Évolution du prix :** Nabu Casa a [annoncé en janvier 2026](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/) que les prix de vente allaient augmenter, les coûts des composants ayant presque doublé.',
          '**Exemple en boutique :** BerryBase, en Allemagne, affichait 189,00 € et « non disponible » le 28 décembre 2026.',
          '**Radios :** pas de Zigbee ni de Thread intégré ; le [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) coûte 49 $ / 45 € et fait fonctionner Zigbee ou Thread, un à la fois.',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: 'Attendre ou acheter ?',
        content:
          '**Achetez maintenant si vous avez besoin d\'un hub : aucune sortie confirmée ne justifie d\'attendre.** Si vous possédez déjà un Green, rien de ce qui a été rapporté jusqu\'ici ne justifie de le remplacer.',
        columns: ['Votre situation', 'Ce qui convient'],
        rows: [
          { 'Votre situation': 'Vous démarrez maintenant', 'Ce qui convient': 'Green ou Pi 5 / mini-PC' },
          { 'Votre situation': 'Vous avez déjà un Green', 'Ce qui convient': 'Gardez-le ; rien d\'annoncé' },
          { 'Votre situation': 'Il vous faut Zigbee ou Thread', 'Ce qui convient': 'Green + ZBT-2, ou Homey Pro' },
          { 'Votre situation': 'Caméras ou IA locale', 'Ce qui convient': 'Un mini-PC (voir ci-dessous)' },
        ],
        note: 'L\'IA locale et l\'enregistrement des caméras demandent plus de mémoire que n\'en offre le Green ; voir le guide des mini-PC en lien ci-dessous.',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives à acheter maintenant',
        content:
          '**Trois voies sont en vente aujourd\'hui ; le Yellow n\'en fait pas partie.** La [page d\'installation officielle](https://www.home-assistant.io/installation/) cite le Green, un appareil dédié comme un Raspberry Pi ou un mini-PC, ou un système partagé. La [page du Yellow](https://www.home-assistant.io/yellow/) indique qu\'il est arrêté et n\'est plus fabriqué, mais qu\'il reçoit encore des mises à jour logicielles. Nous n\'avons pas pu confirmer les prix actuels du Pi et des mini-PC ; consultez une boutique avant d\'acheter.',
        columns: ['Option', 'Prix', 'Effort', 'Zigbee / Thread', 'Idéal pour'],
        rows: [
          { Option: 'Home Assistant Green', Prix: '199 $ / 179 € (prix recommandé)', Effort: 'Brancher', 'Zigbee / Thread': 'ZBT-2 requis', 'Idéal pour': 'Démarrage le plus simple' },
          { Option: 'Raspberry Pi 5', Prix: 'Selon la RAM', Effort: 'Installer HAOS', 'Zigbee / Thread': 'Clé requise', 'Idéal pour': 'Bricoleurs' },
          { Option: 'Mini-PC N100/N150', Prix: 'Variable ; voir en boutique', Effort: 'Installer HAOS', 'Zigbee / Thread': 'Clé requise', 'Idéal pour': 'Caméras, IA locale' },
          { Option: 'Homey Pro', Prix: '449 $ (mini : 249 $)', Effort: 'Brancher', 'Zigbee / Thread': 'Intégré', 'Idéal pour': 'Radios intégrées' },
        ],
        note: 'Raspberry Pi a augmenté ses prix en février 2026 de 10 $ (2 GB), 15 $ (4 GB), 30 $ (8 GB) et 60 $ (16 GB) ; le modèle 1 GB reste à 45 $, selon son article officiel. Nous n\'avons pas confirmé la consommation électrique des alternatives.',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: 'Passer plus tard à un autre matériel',
        content:
          '**Une sauvegarde se restaure sur un autre matériel : acheter maintenant ne vous enferme donc pas.** Le [guide officiel des sauvegardes](https://www.home-assistant.io/common-tasks/general/backups/) indique que la migration fonctionne d\'un type de matériel à l\'autre, par exemple d\'un Raspberry Pi vers un autre appareil.',
        items: [
          'Restaurez pendant la configuration initiale : importez la sauvegarde et saisissez la clé de chiffrement figurant dans le kit d\'urgence.',
          'Branchez d\'abord la radio Zigbee ou Z-Wave sur le nouvel appareil ; avec une radio différente, il faut migrer Zigbee.',
          'Le nouvel appareil doit avoir plus d\'espace libre que le « Disk used » de l\'ancien plus 2 GB ; une restauration volumineuse peut prendre environ 45 minutes.',
          'Les journaux, les caches et les bases de données externes ne sont pas inclus, sauf si la base de données tourne comme une application.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Le Home Assistant Green est-il arrêté ?', a: 'Nous n\'avons trouvé aucune annonce en ce sens. La page officielle affiche toujours le Green à 199 $ / 179 €, et Nabu Casa a lancé un programme de Green reconditionnés en mars 2026.' },
          { q: 'Le Yellow existe-t-il encore ?', a: 'La page officielle le signale comme arrêté et n\'étant plus fabriqué, mais précise qu\'il continue de recevoir des mises à jour logicielles. Elle ne donne aucune date de fin de production.' },
          { q: 'Ai-je besoin du ZBT-2 ?', a: 'Seulement pour Zigbee ou Thread sur un Green, qui n\'a pas de radio intégrée. Le ZBT-2 fait fonctionner l\'un des deux à la fois ; son prédécesseur, le ZBT-1, est arrêté.' },
          { q: 'Le Green vaut-il encore la peine d\'être acheté ?', a: 'Oui pour des automatisations avec le moins de configuration possible. Si vous voulez aussi des caméras ou de l\'IA locale, un mini-PC convient mieux ; comparez avant d\'acheter.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/), [Yellow](https://www.home-assistant.io/yellow/), [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) et [installation](https://www.home-assistant.io/installation/), lus le 28 décembre 2026.',
          '[Sauvegardes et restauration](https://www.home-assistant.io/common-tasks/general/backups/), lu le 28 décembre 2026.',
          '[Actualités de Nabu Casa](https://www.nabucasa.com/news/) et [article de janvier 2026 sur le prix du Green](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          'Presse sur l\'entretien d\'octobre 2026 : [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) et [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison) ; original sur [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out) (non ouvert par nos soins).',
          '[Article de Raspberry Pi sur les prix, 2 février 2026](https://www.raspberrypi.com/news/more-memory-driven-price-rises/) et [Homey Pro](https://homey.app/en-us/homey-pro/).',
          '[Fiche BerryBase](https://www.berrybase.de/home-assistant-green-smart-home-zentrale), lue le 28 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[Meilleurs hubs de maison connectée pour un contrôle local](/fr/smart-home/best-smart-home-hubs-2027) compare le Green avec Hubitat, Homey et d\'autres.',
          '[Guide de démarrage de Home Assistant](/fr/smart-home/home-assistant-getting-started) explique comment l\'installer sur chacun de ces appareils.',
          '[GMKtec G3 Plus pour l\'IA locale](/fr/smart-home/gmktec-g3-plus-local-ai-review) est une option de mini-PC.',
          '[Test de Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) examine son assistant vocal intégré.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Sucesor de Home Assistant Green 2027: ¿esperar o comprar?',
    seoTitle: 'Sucesor de Home Assistant Green 2027: ¿esperar o comprar?',
    intro:
      'Se rumorea un sucesor más sencillo de Home Assistant Green para 2027, pero no se ha presentado nada: ni fecha, ni especificaciones, ni precio. Esta página separa lo confirmado de lo que no lo está, muestra cuánto cuesta y qué hace Green hoy, y enumera qué comprar en su lugar si no quieres esperar. Se basa en las páginas del fabricante, la cobertura de prensa y fichas de tiendas leídas el 28 de diciembre de 2026; PromptQuorum no ha probado ninguno de los equipos.',
    metaDescription:
      'Sin sucesor oficial de Home Assistant Green: la prensa habla de 2027, sin fecha ni precio. Qué se sabe, qué cuesta Green hoy y alternativas para comprar.',
    twitterDescription:
      'Sucesor de Home Assistant Green: previsto para 2027 según la prensa, sin fecha ni precio. Qué está confirmado, cuánto cuesta Green hoy y alternativas que puedes comprar ya.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    audience: 'Personas que deciden si comprar un Home Assistant Green ahora o esperar a un sucesor',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'sucesor home assistant green',
      'home assistant green sucesor 2027',
      'alternativa a home assistant green',
      'home assistant green 2027',
      'home assistant green precio',
      'home assistant yellow descatalogado',
    ],
    leadAnswerBlock:
      '**A 28 de diciembre de 2026, no se ha presentado ningún sucesor de Home Assistant Green.** La cobertura de prensa de una entrevista de octubre de 2026 con el fundador Paulus Schoutsen dice que se planea un dispositivo más sencillo para 2027, sin fecha, especificaciones ni precio. No hay ninguna razón confirmada para aplazar la compra si necesitas un hub ahora.',
    quickAnswerTop: {
      es: {
        question: '¿Hay un sucesor de Home Assistant Green y debo esperar?',
        answer:
          'Oficialmente no. Se informa de un sucesor para 2027, pero Nabu Casa no ha publicado ningún anuncio, así que no hay nada concreto que esperar. Compra ahora si necesitas un hub; espera solo si puedes prescindir de él.',
        bullets: [
          'Nada oficial: la página de noticias de Nabu Casa no tiene ninguna entrada sobre un sucesor (leída el 28 de diciembre de 2026).',
          'Green hoy: precio recomendado de €179 / $199 USD, sin Zigbee ni Thread integrados.',
          'Alternativas: una Raspberry Pi 5, un mini PC con N100/N150 o Homey Pro.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Respuesta breve', anchor: 'short-answer' },
      { label: 'Qué está confirmado y qué no', anchor: 'confirmed' },
      { label: 'Home Assistant Green hoy', anchor: 'green-today' },
      { label: '¿Esperar o comprar?', anchor: 'wait-or-buy' },
      { label: 'Alternativas que puedes comprar ya', anchor: 'alternatives' },
      { label: 'Pasar a otro hardware más adelante', anchor: 'migrate' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Se rumorea un sucesor más sencillo de Home Assistant Green para 2027, pero no existen fecha, especificaciones ni precio, así que esperar no tiene una recompensa confirmada.' },
      { type: 'plain-terms', content: 'Home Assistant Green es una pequeña caja que ejecuta Home Assistant por ti. Se rumorea una caja más nueva para 2027, pero hasta que el fabricante la anuncie solo puedes comparar lo que se vende hoy.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        items: [
          'No anunciado: Nabu Casa no ha publicado ninguna entrada sobre un sucesor; lo de 2027 procede de la cobertura de prensa de una entrevista de octubre de 2026.',
          'Green sigue a un precio recomendado de €179 / $199 USD; los minoristas pueden cobrar más.',
          'No trae Zigbee ni Thread integrados; el Connect ZBT-2 añade uno de los dos por €45 / $49 USD.',
          'Yellow está descatalogado; Raspberry Pi 5, un mini PC y Homey Pro son las alternativas actuales.',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: 'Respuesta breve',
        content:
          '**No hay un sucesor anunciado, así que no hay una fecha que esperar.** La tabla recoge los datos que pudimos confirmar.',
        columns: ['Pregunta', 'Respuesta'],
        rows: [
          { Pregunta: '¿Anunciado?', Respuesta: 'No se encontró ningún anuncio oficial' },
          { Pregunta: '¿Fecha?', Respuesta: 'Se informa de 2027; sin fecha' },
          { Pregunta: '¿Precio o especificaciones?', Respuesta: 'Ninguno publicado' },
          { Pregunta: '¿Debo esperar?', Respuesta: 'Solo si puedes prescindir de un hub' },
        ],
        note: 'Basado en la página de noticias de Nabu Casa y en la cobertura de prensa leídas el 28 de diciembre de 2026.',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: 'Qué está confirmado y qué no',
        content:
          '**Solo se informa de una cosa: un sucesor más sencillo para 2027.** El artículo de tbreak.com sobre una entrevista de octubre de 2026 con Paulus Schoutsen, fundador de Home Assistant, dice que debería parecerse más a añadir un hub Philips Hue, y que no se dieron fecha, especificaciones ni precio. raspberry.tips describe la misma insinuación. No pudimos abrir el artículo de The Verge en el que se basan estos reportajes, así que no lo citamos.',
        items: [
          '**Oficial:** la [página de noticias de Nabu Casa](https://www.nabucasa.com/news/) no lista ninguna entrada sobre un sucesor; las más recientes son de diciembre de 2026.',
          '**Informado:** un dispositivo más sencillo para 2027, según [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) y [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison).',
          '**Se desconoce:** nombre, precio, especificaciones, si Green seguirá a la venta y cómo se relaciona con Yellow.',
          '**Solo opinión:** un hilo del foro de noviembre de 2026 pregunta por un sucesor sin respuesta oficial.',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: 'Home Assistant Green hoy',
        content:
          '**Green es una pequeña caja con un Rockchip RK3566, 4 GB de RAM y 32 GB de almacenamiento que ejecuta Home Assistant desde el primer momento.** Las especificaciones proceden de la [página oficial de Green](https://www.home-assistant.io/green/): Ethernet Gigabit, dos puertos USB 2.0, unos 1.7 W en reposo y 3 W bajo carga.',
        items: [
          '**Precio:** $199 USD sin impuestos o €179 con impuestos, según la página oficial; añade que los precios varían según la región.',
          '**Cambio de precio:** Nabu Casa [anunció en enero de 2026](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/) que los precios de venta subirían porque los costes de los componentes casi se habían duplicado.',
          '**Ejemplo de tienda:** BerryBase, en Alemania, mostraba €189.00 y «no disponible» el 28 de diciembre de 2026.',
          '**Radios:** sin Zigbee ni Thread integrados; el [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) cuesta €45 / $49 USD y funciona con Zigbee o Thread, uno a la vez.',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: '¿Esperar o comprar?',
        content:
          '**Compra ahora si necesitas un hub; no hay un lanzamiento confirmado que esperar.** Si ya tienes un Green, nada de lo informado hasta ahora es motivo para sustituirlo.',
        columns: ['Tu situación', 'Qué encaja'],
        rows: [
          { 'Tu situación': 'Empiezas ahora', 'Qué encaja': 'Green o una Pi 5 / mini PC' },
          { 'Tu situación': 'Ya tienes un Green', 'Qué encaja': 'Consérvalo; nada anunciado' },
          { 'Tu situación': 'Necesitas Zigbee o Thread', 'Qué encaja': 'Green + ZBT-2, o Homey Pro' },
          { 'Tu situación': 'Quieres cámaras o IA local', 'Qué encaja': 'Un mini PC (ver abajo)' },
        ],
        note: 'La IA local y la grabación de cámaras necesitan más memoria de la que ofrece Green; consulta la guía de mini PC enlazada abajo.',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas que puedes comprar ya',
        content:
          '**Hoy hay tres opciones a la venta; Yellow no es una de ellas.** La [página oficial de instalación](https://www.home-assistant.io/installation/) lista Green, un dispositivo dedicado como una Raspberry Pi o un mini PC, o un sistema compartido. La [página de Yellow](https://www.home-assistant.io/yellow/) dice que está descatalogado y ya no se fabrica, pero sigue recibiendo actualizaciones de software. No pudimos confirmar los precios actuales de la Pi y los mini PC, así que consulta una tienda antes de comprar.',
        columns: ['Opción', 'Precio', 'Esfuerzo', 'Zigbee / Thread', 'Ideal para'],
        rows: [
          { Opción: 'Home Assistant Green', Precio: '€179 / $199 USD (PVP rec.)', Esfuerzo: 'Conectar y listo', 'Zigbee / Thread': 'Necesita ZBT-2', 'Ideal para': 'Empezar fácil' },
          { Opción: 'Raspberry Pi 5', Precio: 'Según la RAM', Esfuerzo: 'Instalar HAOS', 'Zigbee / Thread': 'Necesita dongle', 'Ideal para': 'Aficionados' },
          { Opción: 'Mini PC N100/N150', Precio: 'Variable; consulta la tienda', Esfuerzo: 'Instalar HAOS', 'Zigbee / Thread': 'Necesita dongle', 'Ideal para': 'Cámaras, IA local' },
          { Opción: 'Homey Pro', Precio: '$449 USD (mini $249 USD)', Esfuerzo: 'Conectar y listo', 'Zigbee / Thread': 'Integrado', 'Ideal para': 'Radios integradas' },
        ],
        note: 'Raspberry Pi subió precios en febrero de 2026: $10 USD (2 GB), $15 USD (4 GB), $30 USD (8 GB) y $60 USD (16 GB); el de 1 GB se mantiene en $45 USD, según su publicación oficial. No confirmamos el consumo eléctrico de las alternativas. Los precios en tu país pueden variar según impuestos locales.',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: 'Pasar a otro hardware más adelante',
        content:
          '**Una copia de seguridad se restaura en otro hardware, así que comprar ahora no te ata.** La [guía oficial de copias de seguridad](https://www.home-assistant.io/common-tasks/general/backups/) dice que la migración funciona entre tipos de hardware, por ejemplo de una Raspberry Pi a otro dispositivo.',
        items: [
          'Restaura durante la configuración inicial: sube la copia e introduce la clave de cifrado del kit de emergencia.',
          'Conecta primero al nuevo dispositivo la radio Zigbee o Z-Wave; con una radio distinta hay que migrar Zigbee.',
          'El nuevo dispositivo necesita más espacio libre que el «Disk used» (espacio usado) actual más 2 GB; una restauración grande puede tardar unos 45 minutos.',
          'Los registros, las cachés y las bases de datos externas no se incluyen salvo que la base de datos se ejecute como app.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Van a descatalogar Home Assistant Green?', a: 'No encontramos ningún anuncio que lo diga. La página oficial sigue listando Green a €179 / $199 USD, y Nabu Casa puso en marcha un programa de Green reacondicionados en marzo de 2026.' },
          { q: '¿Sigue existiendo Yellow?', a: 'La página oficial lo marca como descatalogado y fuera de producción, pero dice que sigue recibiendo actualizaciones de software. No indica ninguna fecha de fin de producción.' },
          { q: '¿Necesito el ZBT-2?', a: 'Solo para Zigbee o Thread en un Green, que no tiene radio integrada. El ZBT-2 funciona con uno de los dos a la vez; su predecesor, el ZBT-1, está descatalogado.' },
          { q: '¿Sigue valiendo la pena comprar Green?', a: 'Sí, para automatizaciones con la menor configuración. Si además quieres cámaras o IA local, encaja mejor un mini PC, así que compara antes de comprar.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/), [Yellow](https://www.home-assistant.io/yellow/), [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) e [instalación](https://www.home-assistant.io/installation/), leídas el 28 de diciembre de 2026.',
          '[Copias de seguridad y restauración](https://www.home-assistant.io/common-tasks/general/backups/), leído el 28 de diciembre de 2026.',
          '[Noticias de Nabu Casa](https://www.nabucasa.com/news/) y la [publicación de enero de 2026 sobre los precios de Green](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          'Prensa sobre la entrevista de octubre de 2026: [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) y [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison); original en [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out) (no lo abrimos nosotros).',
          '[Publicación de Raspberry Pi sobre precios, 2 de febrero de 2026](https://www.raspberrypi.com/news/more-memory-driven-price-rises/) y [Homey Pro](https://homey.app/en-us/homey-pro/).',
          '[Ficha de BerryBase](https://www.berrybase.de/home-assistant-green-smart-home-zentrale), leída el 28 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Los mejores hubs de smart home para control local](/es/smart-home/best-smart-home-hubs-2027) compara Green con Hubitat, Homey y otros.',
          '[Guía para empezar con Home Assistant](/es/smart-home/home-assistant-getting-started) explica cómo instalarlo en cualquiera de estos dispositivos.',
          '[GMKtec G3 Plus para IA local](/es/smart-home/gmktec-g3-plus-local-ai-review) es una opción de mini PC.',
          '[Reseña de Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) analiza su asistente de voz integrado.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Sucessor do Home Assistant Green 2027: esperar ou comprar?',
    seoTitle: 'Sucessor do Home Assistant Green 2027: esperar ou comprar?',
    intro:
      'Um sucessor mais simples do Home Assistant Green é relatado para 2027, mas nada foi apresentado: sem data, sem especificações, sem preço. Esta página separa o que está confirmado do que não está, mostra quanto o Green custa e o que ele faz hoje e lista o que comprar no lugar se você não quiser esperar. Ela se baseia nas páginas do fabricante, na cobertura da imprensa e em anúncios de lojas lidos em 28 de dezembro de 2026; a PromptQuorum não testou nenhum dos equipamentos.',
    metaDescription:
      'Nenhum sucessor do Home Assistant Green foi apresentado; 2027 é só relato da imprensa, sem data nem preço. O que se sabe e alternativas para comprar já.',
    twitterDescription:
      'Sucessor do Home Assistant Green: relatado para 2027, sem data nem preço. O que está confirmado, quanto o Green custa hoje e alternativas para comprar agora.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    audience: 'Pessoas decidindo se compram um Home Assistant Green agora ou esperam por um sucessor',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'sucessor home assistant green',
      'home assistant green 2027',
      'alternativa ao home assistant green',
      'home assistant green preço',
      'home assistant green vale a pena',
      'home assistant yellow descontinuado',
    ],
    leadAnswerBlock:
      '**Em 28 de dezembro de 2026, nenhum sucessor do Home Assistant Green foi apresentado.** A cobertura da imprensa sobre uma entrevista de outubro de 2026 com o fundador Paulus Schoutsen diz que um dispositivo mais simples está planejado para 2027, sem data, especificações nem preço. Não há motivo confirmado para adiar a compra se você precisa de um hub agora.',
    quickAnswerTop: {
      pt: {
        question: 'Existe um sucessor do Home Assistant Green, e devo esperar?',
        answer:
          'Oficialmente, não. Um sucessor é relatado para 2027, mas a Nabu Casa não publicou nenhum anúncio, então não há nada concreto para esperar. Compre agora se você precisa de um hub; espere apenas se puder ficar sem um.',
        bullets: [
          'Nada oficial: a página de notícias da Nabu Casa não tem post sobre sucessor (lida em 28 de dezembro de 2026).',
          'Green hoje: preço recomendado de US$ 199 / €179, sem Zigbee nem Thread integrados.',
          'Alternativas: uma Raspberry Pi 5, um mini PC N100/N150 ou o Homey Pro.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Resposta curta', anchor: 'short-answer' },
      { label: 'O que está confirmado e o que não está', anchor: 'confirmed' },
      { label: 'Home Assistant Green hoje', anchor: 'green-today' },
      { label: 'Esperar ou comprar?', anchor: 'wait-or-buy' },
      { label: 'Alternativas para comprar agora', anchor: 'alternatives' },
      { label: 'Mudar para outro hardware depois', anchor: 'migrate' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leitura relacionada', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Um sucessor mais simples do Home Assistant Green é relatado para 2027, mas não existem data, especificações nem preço, então esperar não tem vantagem confirmada.' },
      { type: 'plain-terms', content: 'O Home Assistant Green é uma caixa pequena que roda o Home Assistant para você. Uma caixa mais nova é rumor para 2027, mas, até o fabricante anunciar, você só pode comparar o que está à venda hoje.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        items: [
          'Não anunciado: a Nabu Casa não publicou nenhum post sobre sucessor; 2027 vem da cobertura da imprensa sobre uma entrevista de outubro de 2026.',
          'O Green ainda é vendido pelo preço recomendado de US$ 199 / €179; varejistas podem cobrar mais.',
          'Ele não tem Zigbee nem Thread integrados; o Connect ZBT-2 adiciona um dos dois por US$ 49 / €45.',
          'O Yellow foi descontinuado; Raspberry Pi 5, um mini PC e o Homey Pro são as alternativas atuais.',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: 'Resposta curta',
        content:
          '**Não há sucessor anunciado, então não há data para esperar.** A tabela traz os fatos que conseguimos confirmar.',
        columns: ['Pergunta', 'Resposta'],
        rows: [
          { Pergunta: 'Anunciado?', Resposta: 'Nenhum anúncio oficial encontrado' },
          { Pergunta: 'Data?', Resposta: 'Relatado para 2027; sem data' },
          { Pergunta: 'Preço ou especificações?', Resposta: 'Nada publicado' },
          { Pergunta: 'Devo esperar?', Resposta: 'Só se puder ficar sem um hub' },
        ],
        note: 'Com base na página de notícias da Nabu Casa e na cobertura da imprensa lidas em 28 de dezembro de 2026.',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: 'O que está confirmado e o que não está',
        content:
          '**Só uma coisa é relatada: um sucessor mais simples para 2027.** A reportagem do tbreak.com sobre uma entrevista de outubro de 2026 com o fundador do Home Assistant, Paulus Schoutsen, diz que ele deve dar a sensação de adicionar um hub Philips Hue e que não foram dadas data, especificações nem preço. O raspberry.tips descreve a mesma indicação. Não conseguimos abrir o artigo do The Verge por trás desses relatos, por isso não o citamos.',
        items: [
          '**Oficial:** a [página de notícias da Nabu Casa](https://www.nabucasa.com/news/) não lista nenhum post sobre sucessor; os itens mais recentes são de dezembro de 2026.',
          '**Relatado:** um dispositivo mais simples para 2027, segundo o [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) e o [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison).',
          '**Desconhecido:** nome, preço, especificações, se o Green continua à venda e como ele se relaciona com o Yellow.',
          '**Apenas opinião:** um tópico de fórum de novembro de 2026 pergunta sobre um sucessor, sem resposta oficial.',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: 'Home Assistant Green hoje',
        content:
          '**O Green é uma caixa pequena com Rockchip RK3566, 4 GB de RAM e 32 GB de armazenamento que roda o Home Assistant logo de saída.** As especificações vêm da [página oficial do Green](https://www.home-assistant.io/green/): Gigabit Ethernet, duas portas USB 2.0, cerca de 1.7 W em repouso e 3 W sob carga.',
        items: [
          '**Preço:** US$ 199 sem impostos ou €179 com impostos, segundo a página oficial, que acrescenta que os preços variam por região.',
          '**Mudança de preço:** a Nabu Casa [anunciou em janeiro de 2026](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/) que os preços de varejo subiriam porque o custo dos componentes quase dobrou.',
          '**Exemplo de varejo:** a BerryBase, na Alemanha, mostrava €189.00 e "indisponível" em 28 de dezembro de 2026.',
          '**Rádios:** sem Zigbee nem Thread integrados; o [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) custa US$ 49 / €45 e roda Zigbee ou Thread, um de cada vez.',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: 'Esperar ou comprar?',
        content:
          '**Compre agora se precisa de um hub; não há lançamento confirmado para esperar.** Se você já tem um Green, nada do que foi relatado até agora é motivo para trocá-lo.',
        columns: ['Sua situação', 'O que combina'],
        rows: [
          { 'Sua situação': 'Começando agora', 'O que combina': 'Green ou uma Pi 5 / mini PC' },
          { 'Sua situação': 'Já tem um Green', 'O que combina': 'Mantenha; nada anunciado' },
          { 'Sua situação': 'Precisa de Zigbee ou Thread', 'O que combina': 'Green + ZBT-2, ou Homey Pro' },
          { 'Sua situação': 'Quer câmeras ou IA local', 'O que combina': 'Um mini PC (veja abaixo)' },
        ],
        note: 'IA local e gravação de câmeras exigem mais memória do que o Green oferece; veja o guia de mini PC linkado abaixo.',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas para comprar agora',
        content:
          '**Três caminhos estão à venda hoje; o Yellow não é um deles.** A [página oficial de instalação](https://www.home-assistant.io/installation/) lista o Green, um dispositivo dedicado como uma Raspberry Pi ou mini PC, ou um sistema compartilhado. A [página do Yellow](https://www.home-assistant.io/yellow/) diz que ele foi descontinuado e não está mais em produção, mas continua recebendo atualizações de software. Não conseguimos confirmar os preços atuais da Pi e dos mini PCs, então consulte uma loja antes de comprar.',
        columns: ['Opção', 'Preço', 'Esforço', 'Zigbee / Thread', 'Ideal para'],
        rows: [
          { Opção: 'Home Assistant Green', Preço: 'US$ 199 / €179 (sugerido)', Esforço: 'Ligar na tomada', 'Zigbee / Thread': 'Precisa do ZBT-2', 'Ideal para': 'Começo mais fácil' },
          { Opção: 'Raspberry Pi 5', Preço: 'Varia conforme a RAM', Esforço: 'Instalar o HAOS', 'Zigbee / Thread': 'Precisa de dongle', 'Ideal para': 'Quem gosta de mexer' },
          { Opção: 'Mini PC N100/N150', Preço: 'Varia; consulte a loja', Esforço: 'Instalar o HAOS', 'Zigbee / Thread': 'Precisa de dongle', 'Ideal para': 'Câmeras, IA local' },
          { Opção: 'Homey Pro', Preço: 'US$ 449 (mini US$ 249)', Esforço: 'Ligar na tomada', 'Zigbee / Thread': 'Integrado', 'Ideal para': 'Rádios integrados' },
        ],
        note: 'A Raspberry Pi aumentou os preços em fevereiro de 2026 em US$ 10 (2 GB), US$ 15 (4 GB), US$ 30 (8 GB) e US$ 60 (16 GB); o de 1 GB continua em US$ 45, segundo seu post oficial. Não confirmamos o consumo de energia das alternativas. Os preços no Brasil podem variar bastante devido a impostos de importação.',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: 'Mudar para outro hardware depois',
        content:
          '**Um backup restaura em outro hardware, então comprar agora não prende você.** O [guia oficial de backup](https://www.home-assistant.io/common-tasks/general/backups/) diz que a migração funciona entre tipos de hardware, por exemplo de uma Raspberry Pi para outro dispositivo.',
        items: [
          'Restaure durante o onboarding: envie o backup e informe a chave de criptografia do kit de emergência.',
          'Conecte primeiro o rádio Zigbee ou Z-Wave ao novo dispositivo; um rádio diferente significa que o Zigbee precisa ser migrado.',
          'O novo dispositivo precisa de mais armazenamento livre do que o "Disk used" antigo mais 2 GB; uma restauração grande pode levar cerca de 45 minutos.',
          'Logs, caches e bancos de dados externos não são incluídos, a menos que o banco rode como um app.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O Home Assistant Green vai ser descontinuado?', a: 'Não encontramos nenhum anúncio nesse sentido. A página oficial ainda lista o Green por US$ 199 / €179, e a Nabu Casa iniciou um programa de Green recondicionado em março de 2026.' },
          { q: 'O Yellow ainda existe?', a: 'A página oficial o marca como descontinuado e fora de produção, mas diz que ele continua recebendo atualizações de software. Ela não informa data de fim de produção.' },
          { q: 'Preciso do ZBT-2?', a: 'Só para Zigbee ou Thread em um Green, que não tem rádio integrado. O ZBT-2 roda um dos dois por vez; seu antecessor, o ZBT-1, foi descontinuado.' },
          { q: 'Ainda vale a pena comprar o Green?', a: 'Sim, para automações com o mínimo de configuração. Se você também quer câmeras ou IA local, um mini PC se encaixa melhor, então compare antes de comprar.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/), [Yellow](https://www.home-assistant.io/yellow/), [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) e [instalação](https://www.home-assistant.io/installation/), lidos em 28 de dezembro de 2026.',
          '[Backups e restauração](https://www.home-assistant.io/common-tasks/general/backups/), lido em 28 de dezembro de 2026.',
          '[Notícias da Nabu Casa](https://www.nabucasa.com/news/) e o [post de janeiro de 2026 sobre o preço do Green](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          'Imprensa sobre a entrevista de outubro de 2026: [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) e [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison); original no [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out) (não aberto por nós).',
          '[Post de preços da Raspberry Pi, 2 de fevereiro de 2026](https://www.raspberrypi.com/news/more-memory-driven-price-rises/) e [Homey Pro](https://homey.app/en-us/homey-pro/).',
          '[Anúncio da BerryBase](https://www.berrybase.de/home-assistant-green-smart-home-zentrale), lido em 28 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Melhores hubs de casa inteligente para controle local](/pt/smart-home/best-smart-home-hubs-2027) compara o Green com Hubitat, Homey e outros.',
          '[Guia para começar com o Home Assistant](/pt/smart-home/home-assistant-getting-started) cobre como instalá-lo em qualquer um desses dispositivos.',
          '[GMKtec G3 Plus para IA local](/pt/smart-home/gmktec-g3-plus-local-ai-review) é uma opção de mini PC.',
          '[Análise do Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) examina seu assistente de voz integrado.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Home Assistant Green後継機2027：待つべきか今買うべきか',
    seoTitle: 'Home Assistant Green後継機2027：待つ？今買う？代替も',
    intro:
      'Home Assistant Greenのよりシンプルな後継機は2027年に登場すると報じられていますが、まだ何も発表されていません。日付も仕様も価格も不明です。このページでは、確認できていることと確認できていないことを分け、Greenの現在の価格と機能を示し、待ちたくない場合に買える代替を挙げます。内容は提供元のページ、報道、販売店の掲載情報に基づき、2026年12月28日に確認しました。PromptQuorumは、いずれのハードウェアも検証していません。',
    metaDescription:
      'Home Assistant Greenの後継機は未発表で、2027年登場は報道のみ。確認できた事実、Greenの現在の価格、今買える代替を整理します。',
    twitterDescription:
      'Home Assistant Greenの後継機は2027年に登場と報じられるのみで、日付も価格も未発表。確認済みの事実、Greenの現在の価格、今買える代替を解説。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    audience: 'Home Assistant Greenを今買うか、後継機を待つかを決めようとしている人',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'home assistant green 後継',
      'home assistant green 後継機',
      'home assistant green 代替',
      'home assistant green 2027',
      'home assistant green 価格',
      'home assistant yellow 販売終了',
    ],
    leadAnswerBlock:
      '**2026年12月28日時点で、Home Assistant Greenの後継機は発表されていません。**創設者Paulus Schoutsen氏への2026年10月のインタビューを伝える報道によれば、よりシンプルな機器が2027年に予定されていますが、日付も仕様も価格も示されていません。今すぐハブが必要なら、購入を見送る確かな理由はありません。',
    quickAnswerTop: {
      ja: {
        question: 'Home Assistant Greenの後継機はありますか？待つべきですか？',
        answer:
          '公式にはありません。後継機は2027年に登場すると報じられていますが、Nabu Casaは発表を出していないため、待つ根拠になる具体的な情報はありません。ハブが必要なら今買い、なくても困らない場合に限って待ちましょう。',
        bullets: [
          '公式情報なし：Nabu Casaのニュースページに後継機の記事はありません（2026年12月28日確認）。',
          'Greenの現状：推奨価格は米国$199 / EU €179、Zigbee・Threadは内蔵していません。',
          '代替：Raspberry Pi 5、N100/N150搭載のミニPC、Homey Pro。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: '先に結論', anchor: 'short-answer' },
      { label: '確認できたことと確認できていないこと', anchor: 'confirmed' },
      { label: '現在のHome Assistant Green', anchor: 'green-today' },
      { label: '待つか、買うか', anchor: 'wait-or-buy' },
      { label: '今買える代替', anchor: 'alternatives' },
      { label: '後で新しいハードに移すには', anchor: 'migrate' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'よりシンプルなHome Assistant Greenの後継機は2027年と報じられていますが、日付・仕様・価格がなく、待って得をする確かな根拠はありません。' },
      { type: 'plain-terms', content: 'Home Assistant Greenは、Home Assistantを代わりに動かしてくれる小さな箱です。新しい箱が2027年に出るといううわさがありますが、提供元が発表するまでは、今売られているものを比べるしかありません。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          '未発表：Nabu Casaは後継機の記事を出していません。2027年という情報は、2026年10月のインタビューを伝える報道によるものです。',
          'Greenの推奨価格は今も$199（米国）/ €179（EU）で、販売店はこれより高く設定することがあります。価格は米ドル・ユーロ表記で、日本での価格は地域や販売店によって異なります。',
          'ZigbeeもThreadも内蔵しておらず、Connect ZBT-2（$49（米国）/ €45（EU））でどちらか一方を追加できます。',
          'Yellowは販売終了です。現在の代替は、Raspberry Pi 5、ミニPC、Homey Proです。',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: '先に結論',
        content:
          '**発表された後継機はなく、待つべき日付もありません。**表は、確認できた事実をまとめたものです。',
        columns: ['質問', '回答'],
        rows: [
          { '質問': '発表された？', '回答': '公式の発表は見つからない' },
          { '質問': '日付は？', '回答': '2027年と報じられるのみ。日付なし' },
          { '質問': '価格や仕様は？', '回答': '公表されていない' },
          { '質問': '待つべき？', '回答': 'ハブなしで困らない場合だけ' },
        ],
        note: '2026年12月28日に確認したNabu Casaのニュースページと報道に基づきます。',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: '確認できたことと確認できていないこと',
        content:
          '**報じられているのは、2027年によりシンプルな後継機が出るということだけです。**tbreak.comは、Home Assistant創設者Paulus Schoutsen氏への2026年10月のインタビューについて、Philips Hueのハブを追加する感覚に近いものになるはずだと伝えており、日付・仕様・価格は示されなかったとしています。raspberry.tipsも同じ示唆を伝えています。これらの報道の元になったThe Vergeの記事は開けなかったため、引用していません。',
        items: [
          '**公式：**[Nabu Casaのニュースページ](https://www.nabucasa.com/news/)に後継機の記事はなく、最新の項目は2026年12月のものです。',
          '**報道：**2027年に、よりシンプルな機器。[tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/)と[raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison)による。',
          '**不明：**名称、価格、仕様、Greenの販売が続くかどうか、Yellowとの関係。',
          '**意見のみ：**2026年11月のフォーラムのスレッドで後継機について質問が出ていますが、公式の返答はありません。',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: '現在のHome Assistant Green',
        content:
          '**Greenは、Rockchip RK3566、4 GB RAM、32 GBストレージを備えた小さな箱で、箱から出してすぐHome Assistantが動きます。**仕様は[公式のGreenのページ](https://www.home-assistant.io/green/)によります。ギガビットイーサネット、USB 2.0ポート2つ、消費電力はアイドル時で約1.7 W、負荷時で3 Wです。',
        items: [
          '**価格：**公式ページによれば、税別$199（米国）または税込€179（EU）です。地域によって価格が異なるとも記されています。',
          '**価格の変更：**Nabu Casaは、部品コストがほぼ倍増したため小売価格を引き上げると、[2026年1月に発表しました](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/)。',
          '**販売店の例：**ドイツのBerryBaseは、2026年12月28日時点で€189.00、かつ「入荷なし」と表示していました。',
          '**無線：**ZigbeeもThreadも内蔵していません。[Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/)は$49（米国）/ €45（EU）で、ZigbeeかThreadのどちらか一方を動かせます。',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: '待つか、買うか',
        content:
          '**ハブが必要なら今買いましょう。待つべき確かな発売情報はありません。**すでにGreenを持っているなら、これまでの報道には買い替える理由になるものはありません。',
        columns: ['あなたの状況', '向いている選択'],
        rows: [
          { 'あなたの状況': 'これから始める', '向いている選択': 'GreenかPi 5/ミニPC' },
          { 'あなたの状況': 'すでにGreenがある', '向いている選択': '使い続ける。発表はなし' },
          { 'あなたの状況': 'ZigbeeやThreadが必要', '向いている選択': 'Green＋ZBT-2、またはHomey Pro' },
          { 'あなたの状況': 'カメラやローカルAIも使いたい', '向いている選択': 'ミニPC（下記参照）' },
        ],
        note: 'ローカルAIやカメラ録画にはGreenより多くのメモリが必要です。下にリンクしたミニPCのガイドを参照してください。',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: '今買える代替',
        content:
          '**今売られている選択肢は3つで、Yellowは含まれません。**[公式のインストールページ](https://www.home-assistant.io/installation/)には、Green、Raspberry PiやミニPCなどの専用機器、共有システムが挙げられています。[Yellowのページ](https://www.home-assistant.io/yellow/)は、販売終了で生産も終了しているが、ソフトウェアの更新は引き続き受けられるとしています。PiとミニPCの現在の価格は確認できなかったため、購入前に販売店で確かめてください。',
        columns: ['選択肢', '価格', '手間', 'Zigbee / Thread', '向いている人'],
        rows: [
          { '選択肢': 'Home Assistant Green', '価格': '$199（米国）/ €179（EU）（推奨価格）', '手間': '電源を入れるだけ', 'Zigbee / Thread': 'ZBT-2が必要', '向いている人': '最も簡単に始めたい人' },
          { '選択肢': 'Raspberry Pi 5', '価格': 'RAM容量で変わる', '手間': 'HAOSをインストール', 'Zigbee / Thread': 'ドングルが必要', '向いている人': '自分でいじりたい人' },
          { '選択肢': 'N100/N150ミニPC', '価格': '機種で変わる。販売店で確認', '手間': 'HAOSをインストール', 'Zigbee / Thread': 'ドングルが必要', '向いている人': 'カメラ、ローカルAI' },
          { '選択肢': 'Homey Pro', '価格': '$449（mini $249）（米国）', '手間': '電源を入れるだけ', 'Zigbee / Thread': '内蔵', '向いている人': '無線を内蔵したい人' },
        ],
        note: 'Raspberry Piは2026年2月に、公式発表によれば2 GBで$10、4 GBで$15、8 GBで$30、16 GBで$60値上げしました。1 GBは$45のままです（いずれもUSD）。代替機器の消費電力は確認していません。',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: '後で新しいハードに移すには',
        content:
          '**バックアップは別のハードウェアにも復元できるため、今買っても縛られることはありません。**[公式のバックアップガイド](https://www.home-assistant.io/common-tasks/general/backups/)によれば、Raspberry Piから別の機器へなど、ハードウェアの種類をまたいで移行できます。',
        items: [
          '復元は初期設定中に行います。バックアップをアップロードし、緊急キットにある暗号化キーを入力します。',
          'ZigbeeまたはZ-Waveの無線機器は、先に新しい機器へ接続してください。無線機器が変わる場合は、Zigbeeの移行が必要です。',
          '新しい機器には、古い機器の「使用ディスク容量」に2 GBを足した以上の空き容量が必要です。大きなバックアップの復元には約45分かかることがあります。',
          'ログ、キャッシュ、外部データベースは、データベースがアプリとして動いていない限り含まれません。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'Home Assistant Greenは販売終了になりますか？', a: 'そう述べた発表は見つかりませんでした。公式ページは今もGreenを$199（米国）/ €179（EU）で掲載しており、Nabu Casaは2026年3月に再生品のGreenのプログラムを始めました。' },
          { q: 'Yellowはまだありますか？', a: '公式ページは販売終了で生産も終了と記していますが、ソフトウェアの更新は引き続き受けられるとしています。生産終了の日付は示されていません。' },
          { q: 'ZBT-2は必要ですか？', a: 'GreenでZigbeeやThreadを使う場合だけです。Greenには無線機能が内蔵されていません。ZBT-2は2つのうち一方を動かせ、前の製品であるZBT-1は販売終了です。' },
          { q: 'Greenは今も買う価値がありますか？', a: '最小限のセットアップで自動化を始めたいなら、はい。カメラやローカルAIも使いたいなら、ミニPCのほうが向いているため、買う前に比べてください。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/)、[Yellow](https://www.home-assistant.io/yellow/)、[Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/)、[インストール](https://www.home-assistant.io/installation/)（2026年12月28日確認）。',
          '[バックアップと復元](https://www.home-assistant.io/common-tasks/general/backups/)（2026年12月28日確認）。',
          '[Nabu Casaのニュース](https://www.nabucasa.com/news/)と[2026年1月のGreen価格に関する記事](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/)。',
          '2026年10月のインタビューを伝える報道：[tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/)と[raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison)。元記事は[The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out)（当サイトでは開けませんでした）。',
          '[Raspberry Piの価格に関する記事（2026年2月2日）](https://www.raspberrypi.com/news/more-memory-driven-price-rises/)と[Homey Pro](https://homey.app/en-us/homey-pro/)。',
          '[BerryBaseの掲載ページ](https://www.berrybase.de/home-assistant-green-smart-home-zentrale)（2026年12月28日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカル制御に向いたスマートホームハブ比較](/ja/smart-home/best-smart-home-hubs-2027) — GreenをHubitat、Homeyなどと比較。',
          '[Home Assistant完全入門ガイド](/ja/smart-home/home-assistant-getting-started) — いずれの機器にもインストールする方法。',
          '[ローカルAI向けGMKtec G3 Plus](/ja/smart-home/gmktec-g3-plus-local-ai-review) — ミニPCの一例。',
          '[Home Assistant Assistのレビュー](/ja/power-local-llm/home-assistant-assist-review) — 内蔵の音声アシスタントを解説。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Home Assistant Green 新一代 2027：该等还是现在买？',
    seoTitle: 'Home Assistant Green 新一代 2027：等还是现在买？',
    intro:
      '据报道，Home Assistant Green 的更简单的继任产品将在 2027 年推出，但目前尚未发布任何内容：没有日期、没有规格、没有价格。本页区分哪些信息已确认、哪些没有，说明 Green 目前的价格和功能，并列出不想等待时可以购买的替代方案。内容依据开发者页面、媒体报道和商店页面，阅读日期为 2026 年 12 月 28 日；PromptQuorum 没有测试过其中任何硬件。',
    metaDescription:
      'Home Assistant Green 的继任者尚未发布，2027 年只是媒体报道。本文说明已知信息、Green 目前的价格，以及现在就能买的替代方案。',
    twitterDescription:
      'Home Assistant Green 继任者：据报道在 2027 年，无日期无价格。已确认的信息、Green 当前价格和现在可买的替代方案。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    audience: '正在决定现在购买 Home Assistant Green 还是等待继任产品的人',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'home assistant green 继任者',
      'home assistant green 新一代',
      'home assistant green 替代品',
      'home assistant green 2027',
      'home assistant green 价格',
      'home assistant yellow 停产',
    ],
    leadAnswerBlock:
      '**截至 2026 年 12 月 28 日，Home Assistant Green 的继任产品尚未发布。**媒体对 2026 年 10 月对创始人 Paulus Schoutsen 的一次采访的报道称，一款更简单的设备计划于 2027 年推出，但没有日期、规格或价格。如果你现在就需要一个中枢，没有任何已确认的理由让你推迟购买。',
    quickAnswerTop: {
      zh: {
        question: 'Home Assistant Green 有继任产品吗？我应该等吗？',
        answer:
          '官方没有。据报道继任产品将在 2027 年推出，但 Nabu Casa 没有发布任何公告，因此没有具体的东西可等。如果你需要中枢就现在买；只有在没有中枢也能过的情况下才值得等。',
        bullets: [
          '官方没有消息：Nabu Casa 新闻页面没有继任产品的文章（阅读日期 2026 年 12 月 28 日）。',
          '目前的 Green：建议零售价 $199（美国）/ €179（欧盟），没有内置 Zigbee 或 Thread。',
          '替代方案：Raspberry Pi 5、N100/N150 迷你 PC 或 Homey Pro。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '简短回答', anchor: 'short-answer' },
      { label: '哪些已确认，哪些没有', anchor: 'confirmed' },
      { label: '目前的 Home Assistant Green', anchor: 'green-today' },
      { label: '等还是买？', anchor: 'wait-or-buy' },
      { label: '现在就能买的替代方案', anchor: 'alternatives' },
      { label: '以后迁移到新硬件', anchor: 'migrate' },
      { label: '常见问题', anchor: 'faq' },
      { label: '参考资料', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '据报道，更简单的 Home Assistant Green 继任产品将在 2027 年推出，但没有日期、规格或价格，因此等待没有已确认的回报。' },
      { type: 'plain-terms', content: 'Home Assistant Green 是一个替你运行 Home Assistant 的小盒子。传闻 2027 年会有新盒子，但在开发者正式发布之前，你只能比较目前在售的产品。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        items: [
          '未发布：Nabu Casa 没有发布继任产品的文章；2027 年的说法来自媒体对 2026 年 10 月一次采访的报道。',
          'Green 仍按建议零售价 $199（美国）/ €179（欧盟）销售；零售商可能收取更高价格。',
          '它没有内置 Zigbee 或 Thread；Connect ZBT-2 可添加其中一种，价格 $49（美国）/ €45（欧盟）。',
          'Yellow 已停产；目前的替代方案是 Raspberry Pi 5、迷你 PC 和 Homey Pro。',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: '简短回答',
        content:
          '**目前没有已发布的继任产品，所以没有日期可等。**下表列出我们能确认的事实。',
        columns: ['问题', '回答'],
        rows: [
          { '问题': '已发布？', '回答': '未找到官方公告' },
          { '问题': '日期？', '回答': '据报道在 2027 年；无具体日期' },
          { '问题': '价格或规格？', '回答': '均未公布' },
          { '问题': '我该等吗？', '回答': '只有没有中枢也能过时才值得等' },
        ],
        note: '依据 2026 年 12 月 28 日阅读的 Nabu Casa 新闻页面和媒体报道。',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: '哪些已确认，哪些没有',
        content:
          '**只有一件事见诸报道：2027 年会有一款更简单的继任产品。**tbreak.com 对 2026 年 10 月对 Home Assistant 创始人 Paulus Schoutsen 的采访的报道称，它的使用感受应该更像添加一个 Philips Hue 网关，并称没有给出日期、规格或价格。raspberry.tips 描述了同样的暗示。我们无法打开这些报道所依据的 The Verge 文章，所以不引用它。',
        items: [
          '**官方：**[Nabu Casa 新闻页面](https://www.nabucasa.com/news/)没有继任产品的文章；最新的条目来自 2026 年 12 月。',
          '**据报道：**2027 年推出一款更简单的设备，来源为 [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) 和 [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison)。',
          '**未知：**名称、价格、规格、Green 是否继续销售，以及它与 Yellow 的关系。',
          '**仅为意见：**2026 年 11 月的一个论坛帖子询问继任产品，没有得到官方回复。',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: '目前的 Home Assistant Green',
        content:
          '**Green 是一个搭载 Rockchip RK3566、4 GB 内存和 32 GB 存储的小盒子，开箱即可运行 Home Assistant。**规格来自[官方 Green 页面](https://www.home-assistant.io/green/)：千兆以太网、两个 USB 2.0 接口，空闲约 1.7 W，负载时约 3 W。',
        items: [
          '**价格：**据官方页面，$199（美国，不含税）或 €179（欧盟，含税）；页面还称各地区价格不同。',
          '**价格变动：**Nabu Casa 在 2026 年 1 月[宣布](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/)，由于元件成本几乎翻倍，零售价将上涨。',
          '**零售示例：**2026 年 12 月 28 日，德国的 BerryBase 显示 €189.00 并标注“暂无货”。',
          '**无线模块：**没有内置 Zigbee 或 Thread；[Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) 价格 $49（美国）/ €45（欧盟），可运行 Zigbee 或 Thread，同一时间只能运行其中一种。',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: '等还是买？',
        content:
          '**如果你需要中枢就现在买；没有已确认的发布可等。**如果你已经有 Green，目前的报道都不构成更换它的理由。',
        columns: ['你的情况', '适合的选择'],
        rows: [
          { '你的情况': '现在开始', '适合的选择': 'Green 或 Pi 5 / 迷你 PC' },
          { '你的情况': '已有 Green', '适合的选择': '继续用；无任何发布' },
          { '你的情况': '需要 Zigbee 或 Thread', '适合的选择': 'Green + ZBT-2，或 Homey Pro' },
          { '你的情况': '想要摄像头或本地 AI', '适合的选择': '迷你 PC（见下文）' },
        ],
        note: '本地 AI 和摄像头录像所需的内存比 Green 提供的更多；请参阅下方链接的迷你 PC 指南。',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: '现在就能买的替代方案',
        content:
          '**目前在售的有三条路线；Yellow 不在其中。**[官方安装页面](https://www.home-assistant.io/installation/)列出了 Green、Raspberry Pi 或迷你 PC 这类专用设备，或共享系统。[Yellow 页面](https://www.home-assistant.io/yellow/)称它已停产、不再生产，但仍会收到软件更新。我们无法确认 Pi 和迷你 PC 的当前价格，所以购买前请查看商店。',
        columns: ['选项', '价格', '上手难度', 'Zigbee / Thread', '最适合'],
        rows: [
          { '选项': 'Home Assistant Green', '价格': '$199 美国 / €179 欧盟（建议价）', '上手难度': '插电即用', 'Zigbee / Thread': '需要 ZBT-2', '最适合': '最容易上手' },
          { '选项': 'Raspberry Pi 5', '价格': '随内存而异', '上手难度': '安装 HAOS', 'Zigbee / Thread': '需要加密狗', '最适合': '喜欢折腾的人' },
          { '选项': 'N100/N150 迷你 PC', '价格': '不定；请查商店', '上手难度': '安装 HAOS', 'Zigbee / Thread': '需要加密狗', '最适合': '摄像头、本地 AI' },
          { '选项': 'Homey Pro', '价格': '$449（mini $249）', '上手难度': '插电即用', 'Zigbee / Thread': '内置', '最适合': '内置无线模块' },
        ],
        note: '据 Raspberry Pi 官方文章，2026 年 2 月涨价：2 GB 涨 $10，4 GB 涨 $15，8 GB 涨 $30，16 GB 涨 $60；1 GB 保持 $45。我们没有确认这些替代方案的功耗。',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: '以后迁移到新硬件',
        content:
          '**备份可以恢复到不同的硬件上，所以现在购买不会把你锁死。**[官方备份指南](https://www.home-assistant.io/common-tasks/general/backups/)称，迁移可以在不同硬件类型之间进行，例如从 Raspberry Pi 迁移到另一台设备。',
        items: [
          '在首次设置时恢复：上传备份，并输入紧急工具包中的加密密钥。',
          '先把 Zigbee 或 Z-Wave 无线模块插到新设备上；如果更换了无线模块，就需要迁移 Zigbee。',
          '新设备的可用存储空间需要超过旧设备的“已用磁盘”再加 2 GB；大型恢复可能需要约 45 分钟。',
          '日志、缓存和外部数据库不包含在内，除非数据库作为应用运行。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Home Assistant Green 会停产吗？', a: '我们没有找到这样说的公告。官方页面仍以 $199（美国）/ €179（欧盟）列出 Green，Nabu Casa 还在 2026 年 3 月启动了翻新版 Green 计划。' },
          { q: 'Yellow 还存在吗？', a: '官方页面把它标为已停产、不再生产，但称它仍会收到软件更新。页面没有给出停产日期。' },
          { q: '我需要 ZBT-2 吗？', a: '只有在 Green 上使用 Zigbee 或 Thread 时才需要，因为它没有内置无线模块。ZBT-2 同一时间只能运行两者之一；它的前代 ZBT-1 已停产。' },
          { q: 'Green 现在还值得买吗？', a: '值得，如果你想用最少的设置来做自动化。如果你还想要摄像头或本地 AI，迷你 PC 更合适，所以购买前请先比较。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/)、[Yellow](https://www.home-assistant.io/yellow/)、[Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) 和[安装页面](https://www.home-assistant.io/installation/)，阅读日期 2026 年 12 月 28 日。',
          '[备份与恢复](https://www.home-assistant.io/common-tasks/general/backups/)，阅读日期 2026 年 12 月 28 日。',
          '[Nabu Casa 新闻](https://www.nabucasa.com/news/)和 [2026 年 1 月的 Green 价格文章](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/)。',
          '关于 2026 年 10 月采访的媒体报道：[tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) 和 [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison)；原文在 [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out)（我们未能打开）。',
          '[Raspberry Pi 价格文章，2026 年 2 月 2 日](https://www.raspberrypi.com/news/more-memory-driven-price-rises/)和 [Homey Pro](https://homey.app/en-us/homey-pro/)。',
          '[BerryBase 商品页面](https://www.berrybase.de/home-assistant-green-smart-home-zentrale)，阅读日期 2026 年 12 月 28 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地控制的最佳智能家居中枢](/zh/smart-home/best-smart-home-hubs-2027)把 Green 与 Hubitat、Homey 等做了对比。',
          '[Home Assistant 入门指南](/zh/smart-home/home-assistant-getting-started)介绍如何在这些设备上安装它。',
          '[用于本地 AI 的 GMKtec G3 Plus](/zh/smart-home/gmktec-g3-plus-local-ai-review) 是一种迷你 PC 选择。',
          '[Home Assistant Assist 评测](/zh/power-local-llm/home-assistant-assist-review)介绍其内置语音助手。',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'خليفة Home Assistant Green في 2027: هل تنتظر أم تشتري الآن؟',
    seoTitle: 'خليفة Home Assistant Green 2027: تنتظر أم تشتري؟',
    intro:
      'يُذكر في التقارير أن خليفة أبسط لجهاز Home Assistant Green سيصدر في 2027، لكن لم يُكشف عن شيء بعد: لا موعد ولا مواصفات ولا سعر. تفصل هذه الصفحة بين المؤكَّد وغير المؤكَّد، وتبيّن سعر Green وما يفعله اليوم، وتعرض بدائل يمكنك شراؤها إن لم تشأ الانتظار. تستند الصفحة إلى صفحات الشركة المصنِّعة والتغطية الصحفية وقوائم المتاجر المقروءة في 28 ديسمبر 2026؛ ولم تختبر PromptQuorum أياً من هذه الأجهزة.',
    metaDescription:
      'لم يُكشف عن خليفة Home Assistant Green، و2027 مجرد تقارير بلا موعد أو سعر. ما المعروف، وسعر Green اليوم، والبدائل التي يمكنك شراؤها الآن دون انتظار.',
    twitterDescription:
      'خليفة Home Assistant Green: تقارير عن 2027 بلا موعد أو سعر. ما المؤكَّد، وسعر Green اليوم، وبدائل متاحة للشراء الآن.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    audience: 'من يقرّرون هل يشترون Home Assistant Green الآن أم ينتظرون خليفة له',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'خليفة Home Assistant Green',
      'بديل Home Assistant Green',
      'Home Assistant Green 2027',
      'سعر Home Assistant Green',
      'شراء Home Assistant Green',
      'إيقاف Home Assistant Yellow',
    ],
    leadAnswerBlock:
      '**حتى 28 ديسمبر 2026، لم يُكشف عن أي خليفة لـ Home Assistant Green.** تذكر تغطية صحفية لمقابلة أُجريت في أكتوبر 2026 مع المؤسس Paulus Schoutsen أن جهازاً أبسط مخطط له في 2027، دون موعد أو مواصفات أو سعر. ولا يوجد سبب مؤكَّد لتأجيل الشراء إن كنت بحاجة إلى مركز تحكم الآن.',
    quickAnswerTop: {
      ar: {
        question: 'هل يوجد خليفة لـ Home Assistant Green، وهل أنتظر؟',
        answer:
          'ليس رسمياً. تذكر التقارير خليفة في 2027، لكن Nabu Casa لم تنشر أي إعلان، فلا يوجد شيء ملموس لتنتظره. اشترِ الآن إن كنت تحتاج إلى مركز تحكم؛ وانتظر فقط إن كان بوسعك الاستغناء عنه.',
        bullets: [
          'لا شيء رسمياً: لا تتضمن صفحة أخبار Nabu Casa أي منشور عن خليفة (قُرئت في 28 ديسمبر 2026).',
          'Green اليوم: السعر الموصى به 199 دولاراً أمريكياً / 179 يورو، دون Zigbee أو Thread مدمجين.',
          'البدائل: Raspberry Pi 5 أو mini PC بمعالج N100/N150 أو Homey Pro.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'الإجابة المختصرة', anchor: 'short-answer' },
      { label: 'المؤكَّد وغير المؤكَّد', anchor: 'confirmed' },
      { label: 'Home Assistant Green اليوم', anchor: 'green-today' },
      { label: 'الانتظار أم الشراء؟', anchor: 'wait-or-buy' },
      { label: 'بدائل يمكنك شراؤها الآن', anchor: 'alternatives' },
      { label: 'الانتقال إلى جهاز جديد لاحقاً', anchor: 'migrate' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'تذكر التقارير خليفة أبسط لـ Home Assistant Green في 2027، لكن لا موعد ولا مواصفات ولا سعر، فلا مكسب مؤكَّداً من الانتظار.' },
      { type: 'plain-terms', content: 'Home Assistant Green صندوق صغير يشغّل Home Assistant نيابة عنك. يُشاع أن صندوقاً أحدث سيصدر في 2027، لكن إلى أن تعلنه الشركة المصنِّعة لا يمكنك سوى مقارنة ما هو معروض للبيع اليوم.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'غير معلَن: لم تنشر Nabu Casa أي منشور عن خليفة؛ وموعد 2027 مصدره تغطية صحفية لمقابلة أُجريت في أكتوبر 2026.',
          'لا يزال Green يُباع بالسعر الموصى به 199 دولاراً أمريكياً / 179 يورو؛ وقد يطلب تجار التجزئة أكثر.',
          'لا يتضمن Zigbee أو Thread مدمجين؛ ويضيف Connect ZBT-2 أحدهما مقابل 49 دولاراً أمريكياً / 45 يورو.',
          'توقف إنتاج Yellow؛ والبدائل الحالية هي Raspberry Pi 5 وmini PC وHomey Pro.',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: 'الإجابة المختصرة',
        content:
          '**لا يوجد خليفة معلَن، فلا موعد تنتظره.** يعرض الجدول الحقائق التي استطعنا تأكيدها.',
        columns: ['السؤال', 'الإجابة'],
        rows: [
          { 'السؤال': 'هل أُعلن عنه؟', 'الإجابة': 'لم نجد إعلاناً رسمياً' },
          { 'السؤال': 'الموعد؟', 'الإجابة': 'تقارير عن 2027؛ دون موعد' },
          { 'السؤال': 'السعر أو المواصفات؟', 'الإجابة': 'لم يُنشر شيء' },
          { 'السؤال': 'هل أنتظر؟', 'الإجابة': 'فقط إن كان بوسعك الاستغناء عن مركز تحكم' },
        ],
        note: 'استناداً إلى صفحة أخبار Nabu Casa والتغطية الصحفية المقروءتين في 28 ديسمبر 2026.',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: 'المؤكَّد وغير المؤكَّد',
        content:
          '**المذكور في التقارير شيء واحد فقط: خليفة أبسط في 2027.** يقول تقرير tbreak.com عن مقابلة أُجريت في أكتوبر 2026 مع مؤسس Home Assistant، Paulus Schoutsen، إن تجربته ينبغي أن تشبه إضافة مركز Philips Hue، وإنه لم يُذكر موعد ولا مواصفات ولا سعر. ويصف raspberry.tips التلميح نفسه. لم نتمكن من فتح مقال The Verge الذي تستند إليه هذه التقارير، ولذلك لا نقتبس منه.',
        items: [
          '**رسمي:** لا تتضمن [صفحة أخبار Nabu Casa](https://www.nabucasa.com/news/) أي منشور عن خليفة؛ وأحدث بنودها من ديسمبر 2026.',
          '**وفق التقارير:** جهاز أبسط في 2027، بحسب [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) و[raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison).',
          '**غير معروف:** الاسم والسعر والمواصفات، وهل يبقى Green معروضاً للبيع، وما علاقته بـ Yellow.',
          '**رأي فقط:** يسأل موضوع في المنتدى من نوفمبر 2026 عن خليفة دون رد رسمي.',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: 'Home Assistant Green اليوم',
        content:
          '**Green صندوق صغير بمعالج Rockchip RK3566 وذاكرة 4 GB وتخزين 32 GB يشغّل Home Assistant جاهزاً للاستخدام.** المواصفات من [صفحة Green الرسمية](https://www.home-assistant.io/green/): Gigabit Ethernet ومنفذا USB 2.0 واستهلاك نحو 1.7 W في وضع الخمول و3 W تحت الحمل.',
        items: [
          '**السعر:** 199 دولاراً أمريكياً دون ضريبة أو 179 يورو شاملة الضريبة، بحسب الصفحة الرسمية التي تضيف أن الأسعار تختلف بحسب المنطقة.',
          '**تغيّر السعر:** [أعلنت](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/) Nabu Casa في يناير 2026 أن أسعار التجزئة سترتفع لأن تكاليف المكوّنات تضاعفت تقريباً.',
          '**مثال من التجزئة:** عرض متجر BerryBase في ألمانيا السعر 189.00 يورو وحالة «غير متوفر» في 28 ديسمبر 2026.',
          '**الراديو:** لا Zigbee ولا Thread مدمجين؛ ويكلّف [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) مبلغ 49 دولاراً أمريكياً / 45 يورو ويشغّل Zigbee أو Thread، واحداً في كل مرة.',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: 'الانتظار أم الشراء؟',
        content:
          '**اشترِ الآن إن كنت تحتاج إلى مركز تحكم؛ فلا يوجد إصدار مؤكَّد تنتظره.** وإن كنت تملك Green بالفعل، فلا شيء مما ذُكر حتى الآن يستدعي استبداله.',
        columns: ['وضعك', 'الأنسب'],
        rows: [
          { 'وضعك': 'تبدأ الآن', 'الأنسب': 'Green أو Pi 5 / mini PC' },
          { 'وضعك': 'تملك Green بالفعل', 'الأنسب': 'احتفظ به؛ لا شيء معلَن' },
          { 'وضعك': 'تحتاج Zigbee أو Thread', 'الأنسب': 'Green + ZBT-2، أو Homey Pro' },
          { 'وضعك': 'تريد كاميرات أو ذكاء اصطناعي محلياً', 'الأنسب': 'mini PC (انظر أدناه)' },
        ],
        note: 'يحتاج الذكاء الاصطناعي المحلي وتسجيل الكاميرات إلى ذاكرة أكبر مما يوفره Green؛ راجع دليل mini PC المرتبط أدناه.',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: 'بدائل يمكنك شراؤها الآن',
        content:
          '**ثلاثة مسارات معروضة للبيع اليوم؛ وYellow ليس منها.** تذكر [صفحة التثبيت الرسمية](https://www.home-assistant.io/installation/) الجهاز Green، أو جهازاً مخصصاً مثل Raspberry Pi أو mini PC، أو نظاماً مشتركاً. وتقول [صفحة Yellow](https://www.home-assistant.io/yellow/) إنه متوقف ولم يعد في الإنتاج، لكنه لا يزال يتلقى تحديثات البرمجيات. لم نتمكن من تأكيد الأسعار الحالية لـ Pi وmini PC، فتحقق من أحد المتاجر قبل الشراء.',
        columns: ['الخيار', 'السعر', 'الجهد', 'Zigbee / Thread', 'الأنسب لـ'],
        rows: [
          { 'الخيار': 'Home Assistant Green', 'السعر': '199 دولاراً / 179 يورو (موصى به)', 'الجهد': 'يُوصَل ويعمل', 'Zigbee / Thread': 'يحتاج ZBT-2', 'الأنسب لـ': 'أسهل بداية' },
          { 'الخيار': 'Raspberry Pi 5', 'السعر': 'يتفاوت بحسب الذاكرة', 'الجهد': 'تثبيت HAOS', 'Zigbee / Thread': 'يحتاج دونغل', 'الأنسب لـ': 'الهواة' },
          { 'الخيار': 'mini PC بمعالج N100/N150', 'السعر': 'يتفاوت؛ راجع المتجر', 'الجهد': 'تثبيت HAOS', 'Zigbee / Thread': 'يحتاج دونغل', 'الأنسب لـ': 'الكاميرات، ذكاء اصطناعي محلي' },
          { 'الخيار': 'Homey Pro', 'السعر': '449 دولاراً (mini: 249 دولاراً)', 'الجهد': 'يُوصَل ويعمل', 'Zigbee / Thread': 'مدمج', 'الأنسب لـ': 'راديو مدمج' },
        ],
        note: 'رفعت Raspberry Pi أسعارها في فبراير 2026 بمقدار 10 دولارات (2 GB) و15 دولاراً (4 GB) و30 دولاراً (8 GB) و60 دولاراً (16 GB)؛ ويبقى طراز 1 GB عند 45 دولاراً، بحسب منشورها الرسمي. لم نؤكد استهلاك الطاقة للبدائل.',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: 'الانتقال إلى جهاز جديد لاحقاً',
        content:
          '**تُستعاد النسخة الاحتياطية على جهاز مختلف، فالشراء الآن لا يقيّدك.** يقول [دليل النسخ الاحتياطي الرسمي](https://www.home-assistant.io/common-tasks/general/backups/) إن الترحيل يعمل بين أنواع الأجهزة، مثل الانتقال من Raspberry Pi إلى جهاز آخر.',
        items: [
          'استعد النسخة أثناء الإعداد الأول: ارفع النسخة الاحتياطية وأدخل مفتاح التشفير من مجموعة الطوارئ.',
          'وصّل راديو Zigbee أو Z-Wave بالجهاز الجديد أولاً؛ وإذا اختلف الراديو فيجب ترحيل Zigbee.',
          'يحتاج الجهاز الجديد إلى مساحة تخزين فارغة أكبر من «Disk used» القديم بمقدار 2 GB؛ وقد تستغرق استعادة كبيرة نحو 45 دقيقة.',
          'لا تُدرج السجلات وذاكرات التخزين المؤقت وقواعد البيانات الخارجية ما لم تعمل قاعدة البيانات كتطبيق.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل سيتوقف Home Assistant Green؟', a: 'لم نجد إعلاناً بذلك. لا تزال الصفحة الرسمية تعرض Green بسعر 199 دولاراً أمريكياً / 179 يورو، وقد أطلقت Nabu Casa في مارس 2026 برنامجاً لأجهزة Green المجدَّدة (refurbished).' },
          { q: 'هل لا يزال Yellow موجوداً؟', a: 'تصفه الصفحة الرسمية بأنه متوقف ولم يعد في الإنتاج، لكنها تقول إنه يواصل تلقي تحديثات البرمجيات. ولا تذكر تاريخاً لانتهاء الإنتاج.' },
          { q: 'هل أحتاج إلى ZBT-2؟', a: 'فقط لاستخدام Zigbee أو Thread مع Green، فهو بلا راديو مدمج. يشغّل ZBT-2 أحدهما في كل مرة؛ أما سلفه ZBT-1 فقد توقف.' },
          { q: 'هل يستحق Green الشراء؟', a: 'نعم للأتمتة بأقل جهد في الإعداد. وإن أردت أيضاً كاميرات أو ذكاء اصطناعياً محلياً فـ mini PC أنسب، فقارن قبل الشراء.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/) و[Yellow](https://www.home-assistant.io/yellow/) و[Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/) و[التثبيت](https://www.home-assistant.io/installation/)، قُرئت في 28 ديسمبر 2026.',
          '[النسخ الاحتياطي والاستعادة](https://www.home-assistant.io/common-tasks/general/backups/)، قُرئ في 28 ديسمبر 2026.',
          '[أخبار Nabu Casa](https://www.nabucasa.com/news/) و[منشور تسعير Green في يناير 2026](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          'الصحافة عن مقابلة أكتوبر 2026: [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/) و[raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison)؛ والأصل في [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out) (لم نفتحه).',
          '[منشور أسعار Raspberry Pi، 2 فبراير 2026](https://www.raspberrypi.com/news/more-memory-driven-price-rises/) و[Homey Pro](https://homey.app/en-us/homey-pro/).',
          '[قائمة BerryBase](https://www.berrybase.de/home-assistant-green-smart-home-zentrale)، قُرئت في 28 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل مراكز المنزل الذكي للتحكم المحلي](/ar/smart-home/best-smart-home-hubs-2027) يقارن Green بـ Hubitat وHomey وغيرها.',
          '[دليل البدء مع Home Assistant](/ar/smart-home/home-assistant-getting-started) يشرح تثبيته على أي من هذه الأجهزة.',
          '[GMKtec G3 Plus للذكاء الاصطناعي المحلي](/ar/smart-home/gmktec-g3-plus-local-ai-review) أحد خيارات mini PC.',
          '[مراجعة Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) تتناول مساعده الصوتي المدمج.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-28',
    dateModified: '2026-12-28',
    next_refresh_due: '2027-03-28',
    theme: "Buyer's Guides",
    designSkin: 'hub',
    title: 'Home Assistant Green 후속 모델 2027: 기다릴까, 지금 살까?',
    seoTitle: 'Home Assistant Green 후속 2027: 기다릴까?',
    intro:
      'Home Assistant Green의 더 단순한 후속 모델이 2027년에 나온다는 보도가 있지만, 공개된 것은 없습니다. 출시일도, 사양도, 가격도 없습니다. 이 페이지는 확인된 사실과 확인되지 않은 내용을 구분하고, 지금 Green의 가격과 기능을 보여 주며, 기다리고 싶지 않을 때 살 수 있는 대안을 정리합니다. 2026년 12월 28일에 확인한 개발사 페이지, 언론 보도, 판매처 목록을 바탕으로 하며, PromptQuorum은 어떤 하드웨어도 테스트하지 않았습니다.',
    metaDescription:
      'Home Assistant Green 후속 모델은 공개되지 않았고 2027년은 보도일 뿐입니다. 확인된 내용, 현재 Green 가격, 지금 살 수 있는 대안을 정리했습니다.',
    twitterDescription:
      'Home Assistant Green 후속 모델: 2027년 보도, 출시일·가격 없음. 확인된 사실, 현재 Green 가격, 지금 살 수 있는 대안.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    audience: 'Home Assistant Green을 지금 살지 후속 모델을 기다릴지 고민하는 사람들',
    primaryTerm: 'Home Assistant Green successor',
    targetKeywords: [
      'home assistant green 후속 모델',
      'home assistant green 후속',
      'home assistant green 대안',
      'home assistant green 2027',
      'home assistant green 가격',
      'home assistant yellow 단종',
    ],
    leadAnswerBlock:
      '**2026년 12월 28일 기준으로 Home Assistant Green의 후속 모델은 공개되지 않았습니다.** 창립자 Paulus Schoutsen의 2026년 10월 인터뷰를 다룬 언론 보도는 더 단순한 기기가 2027년에 계획되어 있다고 전하지만, 출시일, 사양, 가격은 없습니다. 지금 허브가 필요하다면 구매를 미룰 확실한 이유는 없습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Home Assistant Green 후속 모델이 있습니까? 기다려야 합니까?',
        answer:
          '공식적으로는 없습니다. 후속 모델이 2027년에 나온다는 보도는 있지만 Nabu Casa는 아무 발표도 하지 않았으므로 기다릴 구체적인 대상이 없습니다. 허브가 필요하면 지금 구매하고, 허브 없이 지낼 수 있는 경우에만 기다리십시오.',
        bullets: [
          '공식 발표 없음: Nabu Casa 뉴스 페이지에 후속 모델 글이 없습니다(2026년 12월 28일 확인).',
          '현재 Green: 권장 가격 $199 / €179, Zigbee나 Thread 내장 없음.',
          '대안: Raspberry Pi 5, N100/N150 미니 PC, Homey Pro.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '짧은 답변', anchor: 'short-answer' },
      { label: '확인된 것과 확인되지 않은 것', anchor: 'confirmed' },
      { label: '현재의 Home Assistant Green', anchor: 'green-today' },
      { label: '기다릴까, 살까?', anchor: 'wait-or-buy' },
      { label: '지금 살 수 있는 대안', anchor: 'alternatives' },
      { label: '나중에 새 하드웨어로 옮기기', anchor: 'migrate' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '더 단순한 Home Assistant Green 후속 모델이 2027년에 나온다는 보도가 있지만 출시일, 사양, 가격이 없으므로 기다려서 얻을 이점은 확인되지 않았습니다.' },
      { type: 'plain-terms', content: 'Home Assistant Green은 Home Assistant를 대신 실행해 주는 작은 상자입니다. 2027년에 더 새로운 상자가 나온다는 소문이 있지만, 개발사가 발표하기 전에는 지금 판매 중인 제품만 비교할 수 있습니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        items: [
          '발표되지 않음: Nabu Casa는 후속 모델 글을 올린 적이 없으며, 2027년이라는 시점은 2026년 10월 인터뷰를 다룬 언론 보도에서 나왔습니다.',
          'Green은 여전히 권장 가격 $199 / €179에 판매되며, 판매처는 더 받을 수 있습니다.',
          'Zigbee나 Thread가 내장되어 있지 않으며, Connect ZBT-2를 $49 / €45에 추가하면 둘 중 하나를 쓸 수 있습니다.',
          'Yellow는 단종되었고, 현재의 대안은 Raspberry Pi 5, 미니 PC, Homey Pro입니다.',
        ],
      },
      shortAnswer: {
        id: 'short-answer',
        title: '짧은 답변',
        content:
          '**발표된 후속 모델이 없으므로 기다릴 만한 날짜도 없습니다.** 아래 표는 우리가 확인할 수 있었던 사실입니다.',
        columns: ['질문', '답변'],
        rows: [
          { '질문': '발표되었습니까?', '답변': '공식 발표를 찾지 못함' },
          { '질문': '출시일은?', '답변': '2027년으로 보도됨; 날짜 없음' },
          { '질문': '가격이나 사양은?', '답변': '공개된 것 없음' },
          { '질문': '기다려야 합니까?', '답변': '허브 없이 지낼 수 있을 때만' },
        ],
        note: '2026년 12월 28일에 확인한 Nabu Casa 뉴스 페이지와 언론 보도를 바탕으로 합니다.',
        itemHeadings: true,
      },
      confirmed: {
        id: 'confirmed',
        title: '확인된 것과 확인되지 않은 것',
        content:
          '**보도된 것은 한 가지뿐입니다. 2027년에 더 단순한 후속 모델이 나온다는 것입니다.** Home Assistant 창립자 Paulus Schoutsen의 2026년 10월 인터뷰를 다룬 tbreak.com 보도는 Philips Hue 허브를 추가하는 느낌에 더 가까울 것이라고 전하며, 날짜, 사양, 가격은 언급되지 않았다고 합니다. raspberry.tips도 같은 암시를 설명합니다. 이 보도들의 바탕이 된 The Verge 기사는 열 수 없었으므로 인용하지 않습니다.',
        items: [
          '**공식:** [Nabu Casa 뉴스 페이지](https://www.nabucasa.com/news/)에는 후속 모델 글이 없으며, 가장 최근 항목은 2026년 12월의 것입니다.',
          '**보도됨:** [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/)과 [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison)에 따르면 2027년에 더 단순한 기기가 나옵니다.',
          '**알 수 없음:** 이름, 가격, 사양, Green의 판매 지속 여부, Yellow와의 관계.',
          '**의견일 뿐:** 2026년 11월의 포럼 글이 후속 모델을 묻지만 공식 답변은 없습니다.',
        ],
      },
      greenToday: {
        id: 'green-today',
        title: '현재의 Home Assistant Green',
        content:
          '**Green은 Rockchip RK3566, RAM 4 GB, 저장공간 32 GB를 갖춘 작은 상자로, 별도 설정 없이 Home Assistant를 실행합니다.** 사양은 [공식 Green 페이지](https://www.home-assistant.io/green/)에 따른 것입니다. 기가비트 이더넷, USB 2.0 포트 2개, 유휴 시 약 1.7 W, 부하 시 3 W입니다.',
        items: [
          '**가격:** 공식 페이지에 따르면 세금 제외 $199 또는 세금 포함 €179이며, 지역마다 가격이 다르다고 덧붙입니다. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          '**가격 변동:** Nabu Casa는 부품 가격이 거의 두 배가 되었다며 소매 가격이 오를 것이라고 [2026년 1월에 발표했습니다](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          '**판매처 예시:** 독일의 BerryBase는 2026년 12월 28일에 €189.00과 “품절”을 표시했습니다.',
          '**무선 통신:** Zigbee나 Thread는 내장되어 있지 않으며, [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/)는 $49 / €45이고 Zigbee 또는 Thread를 한 번에 하나씩 실행합니다.',
        ],
      },
      waitOrBuy: {
        id: 'wait-or-buy',
        title: '기다릴까, 살까?',
        content:
          '**허브가 필요하다면 지금 구매하십시오. 기다릴 만한 확정된 출시는 없습니다.** 이미 Green이 있다면 지금까지 보도된 어떤 내용도 교체할 이유가 되지 않습니다.',
        columns: ['상황', '적합한 선택'],
        rows: [
          { '상황': '지금 시작', '적합한 선택': 'Green 또는 Pi 5 / 미니 PC' },
          { '상황': '이미 Green 보유', '적합한 선택': '유지; 발표된 것 없음' },
          { '상황': 'Zigbee나 Thread 필요', '적합한 선택': 'Green + ZBT-2, 또는 Homey Pro' },
          { '상황': '카메라나 로컬 AI 원함', '적합한 선택': '미니 PC(아래 참조)' },
        ],
        note: '로컬 AI와 카메라 녹화에는 Green이 제공하는 것보다 많은 메모리가 필요합니다. 아래에 링크한 미니 PC 가이드를 참조하십시오.',
        itemHeadings: true,
      },
      alternatives: {
        id: 'alternatives',
        title: '지금 살 수 있는 대안',
        content:
          '**지금 판매되는 방법은 세 가지이며, Yellow는 포함되지 않습니다.** [공식 설치 페이지](https://www.home-assistant.io/installation/)는 Green, Raspberry Pi나 미니 PC 같은 전용 기기, 공유 시스템을 나열합니다. [Yellow 페이지](https://www.home-assistant.io/yellow/)는 단종되어 더 이상 생산되지 않지만 소프트웨어 업데이트는 계속 받는다고 밝힙니다. Pi와 미니 PC의 현재 가격은 확인하지 못했으므로 구매 전에 판매처에서 확인하십시오.',
        columns: ['선택지', '가격', '작업량', 'Zigbee / Thread', '적합한 용도'],
        rows: [
          { '선택지': 'Home Assistant Green', '가격': '$199 / €179 (권장가)', '작업량': '연결만 하면 됨', 'Zigbee / Thread': 'ZBT-2 필요', '적합한 용도': '가장 쉬운 시작' },
          { '선택지': 'Raspberry Pi 5', '가격': 'RAM에 따라 다름', '작업량': 'HAOS 설치', 'Zigbee / Thread': '동글 필요', '적합한 용도': '직접 만지는 사용자' },
          { '선택지': 'N100/N150 미니 PC', '가격': '다양함; 판매처 확인', '작업량': 'HAOS 설치', 'Zigbee / Thread': '동글 필요', '적합한 용도': '카메라, 로컬 AI' },
          { '선택지': 'Homey Pro', '가격': '$449 (mini $249)', '작업량': '연결만 하면 됨', 'Zigbee / Thread': '내장', '적합한 용도': '내장 무선 통신' },
        ],
        note: 'Raspberry Pi는 공식 글에 따라 2026년 2월에 가격을 2 GB는 $10, 4 GB는 $15, 8 GB는 $30, 16 GB는 $60 올렸으며, 1 GB는 $45로 유지됩니다. 대안들의 소비 전력은 확인하지 못했습니다.',
        itemHeadings: true,
      },
      migrate: {
        id: 'migrate',
        title: '나중에 새 하드웨어로 옮기기',
        content:
          '**백업은 다른 하드웨어에도 복원할 수 있으므로 지금 구매해도 묶이지 않습니다.** [공식 백업 가이드](https://www.home-assistant.io/common-tasks/general/backups/)는 예를 들어 Raspberry Pi에서 다른 기기로 하드웨어 종류를 넘나드는 이전이 가능하다고 밝힙니다.',
        items: [
          '초기 설정 중에 복원합니다. 백업을 올리고 비상 키트의 암호화 키를 입력하십시오.',
          'Zigbee나 Z-Wave 무선 장치는 먼저 새 기기에 꽂으십시오. 무선 장치가 다르면 Zigbee를 이전해야 합니다.',
          '새 기기에는 기존의 “사용 중인 디스크”에 2 GB를 더한 것보다 많은 여유 저장공간이 필요하며, 큰 복원은 약 45분이 걸릴 수 있습니다.',
          '로그, 캐시, 외부 데이터베이스는 데이터베이스가 앱으로 실행되는 경우가 아니면 포함되지 않습니다.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Home Assistant Green은 단종됩니까?', a: '그렇다는 발표는 찾지 못했습니다. 공식 페이지는 여전히 Green을 $199 / €179에 올려 두었고, Nabu Casa는 2026년 3월에 리퍼비시 Green 프로그램을 시작했습니다.' },
          { q: 'Yellow는 아직 있습니까?', a: '공식 페이지는 단종되어 더 이상 생산되지 않는다고 표시하지만 소프트웨어 업데이트는 계속 받는다고 밝힙니다. 생산 종료일은 밝히지 않습니다.' },
          { q: 'ZBT-2가 필요합니까?', a: '내장 무선 통신이 없는 Green에서 Zigbee나 Thread를 쓸 때만 필요합니다. ZBT-2는 둘 중 하나를 한 번에 하나씩 실행하며, 전작 ZBT-1은 단종되었습니다.' },
          { q: 'Green은 여전히 살 만합니까?', a: '설정을 최소로 하고 자동화를 하려면 그렇습니다. 카메라나 로컬 AI도 원한다면 미니 PC가 더 적합하므로 구매 전에 비교하십시오.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/), [Yellow](https://www.home-assistant.io/yellow/), [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/), [설치](https://www.home-assistant.io/installation/), 2026년 12월 28일 확인.',
          '[백업과 복원](https://www.home-assistant.io/common-tasks/general/backups/), 2026년 12월 28일 확인.',
          '[Nabu Casa 뉴스](https://www.nabucasa.com/news/)와 [2026년 1월 Green 가격 글](https://www.nabucasa.com/news/2026-01-08-green-pricing-change/).',
          '2026년 10월 인터뷰에 관한 보도: [tbreak.com](https://tbreak.com/home-assistant-link-replaces-cloud/)과 [raspberry.tips](https://raspberry.tips/en/raspberrypi-tutorials/home-assistant-green-vs-yellow-comparison); 원문은 [The Verge](https://www.theverge.com/tech/1003936/home-assistant-says-big-tech-ruined-the-cloud-so-were-out)(우리는 열지 못함).',
          '[Raspberry Pi 가격 글, 2026년 2월 2일](https://www.raspberrypi.com/news/more-memory-driven-price-rises/)과 [Homey Pro](https://homey.app/en-us/homey-pro/).',
          '[BerryBase 상품 페이지](https://www.berrybase.de/home-assistant-green-smart-home-zentrale), 2026년 12월 28일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 제어를 위한 최고의 스마트 홈 허브](/ko/smart-home/best-smart-home-hubs-2027)에서 Green을 Hubitat, Homey 등과 비교합니다.',
          '[Home Assistant 시작 가이드](/ko/smart-home/home-assistant-getting-started)는 이 기기들 어디에든 설치하는 방법을 다룹니다.',
          '[로컬 AI용 GMKtec G3 Plus](/ko/smart-home/gmktec-g3-plus-local-ai-review)는 미니 PC 선택지 중 하나입니다.',
          '[Home Assistant Assist 리뷰](/ko/power-local-llm/home-assistant-assist-review)는 내장 음성 비서를 살펴봅니다.',
        ],
      },
    },
  },
}
