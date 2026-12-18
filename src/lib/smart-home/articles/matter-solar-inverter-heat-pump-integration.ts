import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

// Sources verified 2026-12-18: CSA newsroom posts for Matter 1.3, 1.4, 1.5 and 1.6; CSA product
// database; Distributed Compliance Ledger; MatterCatalog (third-party tally); Home Assistant and Alexa
// Matter documentation. Matter has solar, battery and heat pump device types since 1.4; the ledger
// shows only first entries. Keep claims to what these sources say; no product is named as supporting
// the energy device types. FAQPage and TechArticle JSON-LD are built by page-helpers.tsx.

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-en.webp',
    title: 'Matter Solar and Heat Pump Support: Still Early (2026)',
    seoTitle: 'Matter Solar + Heat Pumps: Still Early Days (2026)',
    intro:
      'Matter\'s specification has had device types for solar power, home batteries and heat pumps since version 1.4, and EV chargers came one release earlier, in 1.3. Buying hardware that uses them is another matter: for solar and batteries certification records show only first entries, and app support is uneven. This explainer covers what the specification defines, what the certification records show, what to check before you buy, and how this differs from the monitoring-only setups that work without it.',
    metaDescription:
      'Matter solar and heat pump device types exist since 1.4, yet certified hardware is scarce and app support uneven. See what to check before you buy.',
    twitterDescription:
      'Matter solar and heat pump device types exist, but certified hardware is scarce and app support is uneven. What to check before you buy.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    audience: 'Smart home owners with a solar inverter, battery, or heat pump who want to know when local Matter control becomes a real option',
    primaryTerm: 'matter solar inverter heat pump integration',
    targetKeywords: [
      'matter solar',
      'matter energy management',
      'matter smart home inverter heat pump',
      'home assistant matter solar inverter',
      'matter heat pump integration',
    ],
    leadAnswerBlock:
      '**Still early. Matter has had solar, battery and heat pump device types since 1.4, yet this page could name no inverter, home battery or heating heat pump to buy with them.** For solar and batteries, records show only first entries; for heating heat pumps, we found none.',
    quickAnswerTop: {
      en: {
        question: 'Can I control my solar inverter or heat pump locally with Matter today?',
        answer:
          'In most homes, not yet. The specification has had solar power, battery and heat pump device types since Matter 1.4, and EV chargers since 1.3. A third-party tally of the Connectivity Standards Alliance\'s certification ledger shows two certified solar or battery models without naming them, and this page found no inverter, home battery or heating heat pump it could name as buyable with these device types. Check the certification record and your controller app before you buy.',
        bullets: [
          'Solar, battery and heat pump device types arrived with Matter 1.4; EV chargers with Matter 1.3',
          'For solar and batteries, records show first entries only, and a certificate does not mean a product is on sale near you',
          'Your controller app must support the device type too; support differs between platforms',
          'Monitoring through a CT clamp or a manufacturer local API works today without Matter energy support',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'What Matter Defines for Energy Hardware', anchor: 'what-matter-defines' },
      { label: 'How the Spec Has Moved Since Matter 1.3', anchor: 'spec-timeline' },
      { label: 'Inverters and Batteries: Where Things Stand', anchor: 'inverters-batteries' },
      { label: 'Heat Pumps: Where Things Stand', anchor: 'heat-pumps' },
      { label: 'How This Differs from Monitoring-Only Integrations', anchor: 'differs-from-monitoring' },
      { label: 'What to Check Before You Buy', anchor: 'check-before-buying' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter has had solar, battery and heat pump device types since version 1.4, but certified hardware is scarce and controller support is uneven, so check both before you buy.' },
      { type: 'plain-terms', content: 'Matter is a shared language that smart devices use to talk to a hub or app. It now has words for solar inverters, home batteries, heat pumps and EV chargers. A word in the language does not mean a manufacturer sells a device that speaks it, or that your app understands it.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'EV chargers joined Matter in version 1.3; version 1.4 then brought solar power, batteries, heat pumps and water heaters',
          'For solar and batteries, certification records show first entries, but this page could not name a buyable inverter, home battery or heating heat pump with these device types',
          'Heat pump thermostats and room air conditioners with Matter are not the same thing as a Matter heat pump device',
          'Controller support is uneven: Homey states support for solar panels, heat pumps and EV chargers, while the Home Assistant Matter documentation names no solar, battery or heat pump handling. Its source code does include test devices for Matter solar and battery readings, so check your release',
          'If you want something that works now, use monitoring through a CT clamp or a manufacturer local API',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'What Matter Defines for Energy Hardware',
        content:
          '**Matter\'s energy device types describe what a product reports, such as power, energy and operating state, and which commands it may accept. A device type in the specification is a template for manufacturers, not proof that a product exists.**',
        items: [
          'The specification covers solar power (inverters, panel arrays and hybrid solar and battery systems), battery storage, heat pumps, water heaters, EV chargers (called EVSE) and a Device Energy Management function that lets a controller adjust when a device draws power.',
          'A controller only offers what it has implemented. A certified device can be added to your network while an app shows few or none of its energy readings, so check the platform before you buy.',
          'Expect partial implementations at first: a product may report readings without accepting every command the device type allows.',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'How the Spec Has Moved Since Matter 1.3',
        content:
          '**Matter 1.3 brought EV charging and energy reporting, 1.4 added solar, battery, heat pump and water heater device types, 1.5 added tariff and grid-limit data, and 1.6 added Thermostat Suggestions. The specification has moved faster than the products.**',
        items: [
          'Matter 1.3 (2024): added EV charger support and energy reporting. The CSA said solar, battery, heat pump and water heater device types would follow.',
          'Matter 1.4 (2024): added solar power, battery, heat pump and water heater device types, plus Device Energy Management.',
          'Matter 1.5 (2025): added an electrical energy tariff device type so utilities can send pricing and carbon-intensity data, plus better smart metering, grid connection and power-limit sharing, and EV charging enhancements.',
          'Matter 1.6 (2026): focused on NFC commissioning, Joint Fabric and Thermostat Suggestions. It adds no new inverter, battery or heat pump device type.',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: 'Inverters and Batteries: Where Things Stand',
        content:
          '**A tally of the certification ledger by MatterCatalog counts two certified solar and battery models on Matter 1.4 and names neither, so this page cannot tell you that any particular inverter or battery supports it.**',
        items: [
          'The same site lists no solar inverter or home battery in its own product catalog. A certificate records that a model passed testing, not that it is on sale in your country.',
          'A vendor of a Matter energy hub told the Matter Smart Home blog in 2025 that it had not yet found any real energy products with this integration in the wild.',
          'The CSA product database also shows Matter energy gateways, for example from Panasonic. A gateway is not an inverter or a battery.',
          'Once a suitable product exists and your app supports it, automations could react to generation and battery state, as in the local energy management overview.',
        ],
        callouts: [
          { type: 'warning', text: 'Do not change grid export, charge limits or battery settings in a way the manufacturer or your grid operator does not allow. Wiring and grid-connection work belongs to a qualified electrician. This article is general information, not electrical or legal advice.' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: 'Heat Pumps: Where Things Stand',
        content:
          '**Certification records contain many air conditioners and some heat pump thermostats, but this page found no heating heat pump it could name that is certified as a Matter heat pump device.**',
        items: [
          'MatterCatalog groups air conditioners and heat pumps in one category with more than 200 certified models, which does not separate room air conditioners from heating heat pumps.',
          'Example: the certification ledger records the Bosch Climate 2200i as a room air conditioner device type, not as a heat pump device type.',
          'The CSA database lists entries named Smart Heat Pump from Tuya, described as smart thermostats for heat pump systems. A thermostat controls a heating system; it is not the heat pump reporting as a Matter heat pump.',
          'If your heat pump connects only through its maker app or a local API, that stays the practical route for now.',
        ],
        callouts: [
          { type: 'warning', text: 'Heating, refrigerant and mains work on a heat pump must be done by a qualified installer. Automations must not override the manufacturer\'s protective functions such as defrost, minimum run times or frost protection. Check your warranty terms before adding third-party control.' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: 'How This Differs from Monitoring-Only Integrations',
        content:
          '**Monitoring reads usage or generation data through a CT clamp or a manufacturer local API and works today. Matter control of an inverter, battery or heat pump depends on a certified product and on a controller that supports its device type.**',
        items: [
          'Our balcony solar Home Assistant guide covers monitoring: it reads inverter output into Home Assistant. That works now and remains the practical option.',
          'With a suitable certified product and a controller that supports its device type, Matter could add local control without a manufacturer-specific integration. How much you get depends on both.',
          'Until then, the monitoring approach in the balcony solar guides is the dependable starting point. Treat Matter energy support as a possible later addition.',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: 'What to Check Before You Buy',
        content:
          '**Buy on what a product does today, and treat Matter energy support as a bonus you have verified rather than a promise.**',
        items: [
          'Find the exact model number in the CSA product database and note its certificate ID and listed product type. A Matter logo alone does not tell you the device type.',
          'Confirm your controller app supports that device type: read its current documentation, not only the Matter version number.',
          'Ask the manufacturer which readings and commands work over Matter and whether they need a firmware update.',
          'Ask whether the product still works through a local API if Matter support falls short.',
          'Have a qualified electrician plan inverter and battery installation, and register the system where your grid operator or authorities require it.',
        ],
        callouts: [
          { type: 'warning', text: 'Work on mains wiring, inverters, batteries and heat pumps can cause electric shock, fire or damage. Use a qualified electrician or installer and follow the manufacturer instructions and local regulations. This page is not electrical or legal advice.' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Does Matter support solar inverters today?', a: 'The specification does: solar power has been a device type since Matter 1.4. Buyable hardware is another question. A third-party ledger tally counts two certified solar or battery models without naming them, and this page found no inverter it could name. Check the certificate of the exact model.' },
          { q: 'Can I control my heat pump temperature through Home Assistant via Matter?', a: 'A Matter thermostat that drives your heating can be controlled like any other thermostat. Control of the heat pump itself as a Matter heat pump device is a different thing: this page found no certified product to name, and the Home Assistant Matter documentation describes no heat pump handling.' },
          { q: 'Is this the same as the balcony solar Home Assistant integration guides?', a: 'No. Those guides cover reading inverter data into Home Assistant for monitoring, which works today. This article covers Matter-native energy device types, where certified hardware is scarce.' },
          { q: 'What happens if my inverter is not Matter certified?', a: 'Then it will not appear as a Matter energy device. Monitoring through a manufacturer local API or a CT clamp is the usual route for usage tracking and basic automation; see the balcony solar integration guides.' },
          { q: 'Do I need a new inverter to get Matter support?', a: 'Not necessarily, but do not count on an update. Whether existing hardware gains Matter support depends on your manufacturer, so ask for a written statement or wait for a certificate before buying something for this feature.' },
          { q: 'Does Matter energy support work with a battery without solar panels?', a: 'In the specification, yes: battery storage is its own device type. In practice it needs a certified battery and a controller that supports the type, and this page found no battery it could name.' },
          { q: 'Can an automation combine Matter energy data with a local LLM?', a: 'If your hub exposes inverter, battery or heat pump readings as ordinary entities, a local LLM automation can use them like any other data. Keep safety-relevant switching in fixed rules rather than in model output.' },
          { q: 'Where do I check Matter certification for a specific product?', a: 'Search the Connectivity Standards Alliance product database or the certification ledger for the exact model, and read the listed device type. Marketing text such as Matter compatible does not say which energy features are included.' },
          { q: 'Which Matter version added solar inverter and heat pump device types?', a: 'Matter 1.4, released by the Connectivity Standards Alliance in 2024. EV chargers came with Matter 1.3. Matter 1.5 (2025) and 1.6 (2026) added tariff, grid-limit and thermostat features but no new inverter or heat pump device type.' },
          { q: 'Does Matter 1.6 make heat pumps easier to automate?', a: 'Not directly. Matter 1.6 adds Thermostat Suggestions, which lets a thermostat weigh suggestions from a smart home ecosystem against your preferences before acting, and a product has to implement it.' },
          { q: 'Which smart home platforms support Matter energy devices?', a: 'Support differs. Homey announced Matter 1.5 certification with support for EV chargers, heat pumps and solar panels. Home Assistant documents a water heater boost action among energy devices. The Alexa list of supported Matter categories names no solar, battery or EV charger category. Check the current list of your platform.' },
          { q: 'Which inverters integrate with smart meters, heat pumps and energy management systems today?', a: 'Outside Matter, this depends on the maker ecosystem and its interfaces. SMA, for example, states that its home energy solution integrates compatible heat pumps. Ask each maker which meters and heat pumps are supported and whether there is a local API.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[CSA: Matter 1.3 announcement](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/) and [Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/)',
          '[CSA: Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) and [Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[CSA product database](https://csa-iot.org/csa-iot_products/) and [Distributed Compliance Ledger record for the Bosch Climate 2200i](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog: certified models by Matter version](https://mattercatalog.com/blog/matter-versions-explained), [energy devices](https://mattercatalog.com/blog/matter-energy-management-devices) and [air conditioners and heat pumps](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps) (third party, not the CSA)',
          '[Matter Smart Home: energy management with Matter](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/)',
          '[Home Assistant Matter documentation](https://www.home-assistant.io/integrations/matter/), [Alexa Matter categories](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html) and [Matter Alpha on Homey](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar)',
          '[Home Assistant Matter test devices (source code)](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution](https://www.sma.de/en/sma-home-energy-solution)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Smart Home Energy Management](/smart-home/local-smart-home-energy-management-2027) — the overview this article narrows into',
          '[Matter 1.6 Explained: What\'s New](/smart-home/matter-1-6-explained) — the broader spec update',
          '[Matter & Local Control: An Internet-Independent Smart Home](/smart-home/matter-local-control-guide) — local commissioning fundamentals',
          '[Best Balcony Solar Microinverters](/balcony-solar/best-balcony-solar-microinverters) — current inverter hardware picks that work today',
          '[Home Assistant + Balcony Solar, No Cloud](/balcony-solar/home-assistant-balcony-solar-no-cloud) — the monitoring-only integration path that works today',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-de.webp',
    title: 'Matter Solar und Wärmepumpe: noch am Anfang (2026)',
    seoTitle: 'Matter für Solar und Wärmepumpen: Noch früh (2026)',
    intro:
      'Die Matter-Spezifikation kennt seit Version 1.4 Gerätetypen für Solarstrom, Heimbatterien und Wärmepumpen; E-Auto-Ladegeräte kamen eine Version früher, mit 1.3. Passende Hardware zu kaufen ist etwas anderes: Für Solar und Batterien zeigen die Zertifizierungsdaten erst erste Einträge, und die App-Unterstützung ist uneinheitlich. Dieser Artikel erklärt, was die Spezifikation definiert, was die Zertifizierungsdaten zeigen, was Sie vor dem Kauf prüfen sollten und worin sich das von reinem Monitoring unterscheidet, das ohne diese Gerätetypen funktioniert.',
    metaDescription:
      'Matter-Gerätetypen für Solar und Wärmepumpen gibt es seit 1.4, doch zertifizierte Hardware ist selten, der App-Support lückenhaft. Was zu prüfen ist.',
    twitterDescription:
      'Matter kennt Solar- und Wärmepumpen-Gerätetypen, doch zertifizierte Hardware ist selten und die App-Unterstützung lückenhaft. Das vor dem Kauf prüfen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Smart-Home-Besitzer mit Solarwechselrichter, Batterie oder Wärmepumpe, die wissen wollen, wann lokale Matter-Steuerung eine echte Option wird',
    primaryTerm: 'matter solarwechselrichter waermepumpe integration',
    targetKeywords: [
      'matter solar',
      'matter energiemanagement',
      'matter smart home wechselrichter waermepumpe',
      'home assistant matter solarwechselrichter',
      'matter waermepumpen integration',
    ],
    leadAnswerBlock:
      '**Noch am Anfang. Matter kennt seit 1.4 Gerätetypen für Solar, Batterien und Wärmepumpen, doch wir konnten weder Wechselrichter noch Speicher noch Heizungs-Wärmepumpe damit zum Kauf benennen.** Für Solar und Batterien gibt es erst erste Einträge, für eine Heizungs-Wärmepumpe keinen.',
    quickAnswerTop: {
      de: {
        question: 'Kann ich meinen Solarwechselrichter oder meine Wärmepumpe heute lokal mit Matter steuern?',
        answer:
          'In den meisten Haushalten noch nicht. Die Spezifikation kennt seit Matter 1.4 Gerätetypen für Solarstrom, Batterien und Wärmepumpen und seit 1.3 E-Auto-Ladegeräte. Eine Drittanbieter-Auswertung des Zertifizierungsregisters der Connectivity Standards Alliance zählt zwei zertifizierte Solar- oder Batteriemodelle, ohne sie zu nennen, und diese Seite konnte weder Wechselrichter noch Heimspeicher noch Heizungs-Wärmepumpe als mit diesen Gerätetypen käuflich benennen. Prüfen Sie vor dem Kauf den Zertifikatseintrag und Ihre Steuerungs-App.',
        bullets: [
          'Solar, Batterie und Wärmepumpe kamen als Gerätetypen mit Matter 1.4, E-Auto-Ladegeräte mit Matter 1.3',
          'Für Solar und Batterien gibt es erst erste Einträge; ein Zertifikat heißt nicht, dass ein Produkt bei Ihnen erhältlich ist',
          'Auch Ihre Steuerungs-App muss den Gerätetyp unterstützen; die Plattformen unterscheiden sich',
          'Monitoring per Stromwandlerzange oder lokaler Hersteller-API funktioniert heute schon ohne Matter-Energieunterstützung',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Was Matter für Energiehardware definiert', anchor: 'what-matter-defines' },
      { label: 'Wie sich die Spezifikation seit Matter 1.3 entwickelt hat', anchor: 'spec-timeline' },
      { label: 'Wechselrichter und Batterien: der Stand', anchor: 'inverters-batteries' },
      { label: 'Wärmepumpen: der Stand', anchor: 'heat-pumps' },
      { label: 'Unterschied zu reinen Monitoring-Integrationen', anchor: 'differs-from-monitoring' },
      { label: 'Was Sie vor dem Kauf prüfen sollten', anchor: 'check-before-buying' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter kennt seit Version 1.4 Gerätetypen für Solar, Batterien und Wärmepumpen, doch zertifizierte Hardware ist selten und die Unterstützung der Steuerungen uneinheitlich; prüfen Sie beides vor dem Kauf.' },
      { type: 'plain-terms', content: 'Matter ist eine gemeinsame Sprache, mit der Smart-Home-Geräte mit einem Hub oder einer App sprechen. Sie hat inzwischen Wörter für Solarwechselrichter, Heimbatterien, Wärmepumpen und E-Auto-Ladegeräte. Ein Wort in der Sprache heißt noch nicht, dass ein Hersteller ein Gerät verkauft, das es spricht, oder dass Ihre App es versteht.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Matter ergänzte E-Auto-Ladegeräte mit Version 1.3 sowie Solarstrom, Batterien, Wärmepumpen und Warmwasserbereiter mit 1.4',
          'Für Solar und Batterien zeigen die Zertifizierungsdaten erste Einträge, doch diese Seite konnte weder Wechselrichter noch Heimspeicher noch Heizungs-Wärmepumpe mit diesen Gerätetypen zum Kauf benennen',
          'Wärmepumpen-Thermostate und Klimageräte mit Matter sind nicht dasselbe wie ein Matter-Wärmepumpengerät',
          'Die Unterstützung der Steuerungen ist uneinheitlich: Homey nennt Unterstützung für Solarmodule, Wärmepumpen und E-Auto-Ladegeräte, die Matter-Dokumentation von Home Assistant nennt nichts zu Solar, Batterie oder Wärmepumpe. Im Quellcode gibt es allerdings Testgeräte für Matter-Solar- und Batteriewerte; prüfen Sie Ihre Version',
          'Wer jetzt etwas Funktionierendes will, nutzt Monitoring per Stromwandlerzange oder lokaler Hersteller-API',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'Was Matter für Energiehardware definiert',
        content:
          '**Die Energie-Gerätetypen von Matter beschreiben, was ein Produkt meldet, etwa Leistung, Energie und Betriebszustand, und welche Befehle es annehmen darf. Ein Gerätetyp in der Spezifikation ist eine Vorlage für Hersteller, kein Beleg, dass es ein Produkt gibt.**',
        items: [
          'Die Spezifikation umfasst Solarstrom (Wechselrichter, Modulfelder und hybride Solar-Batterie-Systeme), Batteriespeicher, Wärmepumpen, Warmwasserbereiter, E-Auto-Ladegeräte (EVSE genannt) und eine Funktion namens Device Energy Management, mit der eine Steuerung beeinflussen kann, wann ein Gerät Strom bezieht.',
          'Eine Steuerung bietet nur, was sie umgesetzt hat. Ein zertifiziertes Gerät kann sich ins Netz einbinden lassen, während eine App wenige oder keine Energiewerte zeigt; prüfen Sie daher die Plattform vor dem Kauf.',
          'Rechnen Sie anfangs mit Teilumsetzungen: Ein Produkt kann Werte melden, ohne jeden Befehl anzunehmen, den der Gerätetyp erlaubt.',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'Wie sich die Spezifikation seit Matter 1.3 entwickelt hat',
        content:
          '**Matter 1.3 brachte E-Auto-Laden und Energiemeldungen, 1.4 die Gerätetypen Solar, Batterie, Wärmepumpe und Warmwasserbereiter, 1.5 Tarif- und Netzlimit-Daten und 1.6 Thermostat Suggestions. Die Spezifikation ist schneller als die Produkte.**',
        items: [
          'Matter 1.3 (2024): ergänzte die Unterstützung für E-Auto-Ladegeräte und Energiemeldungen. Die CSA kündigte Gerätetypen für Solar, Batterie, Wärmepumpe und Warmwasserbereiter an.',
          'Matter 1.4 (2024): ergänzte die Gerätetypen Solarstrom, Batterie, Wärmepumpe und Warmwasserbereiter sowie Device Energy Management.',
          'Matter 1.5 (2025): ergänzte einen Gerätetyp für elektrische Energietarife, damit Versorger Preis- und CO₂-Intensitätsdaten senden können, außerdem besseres Smart Metering, die Übermittlung von Netzanschluss- und Leistungsgrenzen sowie Verbesserungen beim E-Auto-Laden.',
          'Matter 1.6 (2026): Schwerpunkt auf NFC-Inbetriebnahme, Joint Fabric und Thermostat Suggestions. Einen neuen Gerätetyp für Wechselrichter, Batterien oder Wärmepumpen bringt es nicht.',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: 'Wechselrichter und Batterien: der Stand',
        content:
          '**Eine Auswertung des Zertifizierungsregisters durch MatterCatalog zählt zwei zertifizierte Solar- und Batteriemodelle mit Matter 1.4 und nennt keines davon; diese Seite kann daher für keinen bestimmten Wechselrichter oder Speicher sagen, dass er es unterstützt.**',
        items: [
          'Dieselbe Website führt in ihrem eigenen Produktkatalog keinen Solarwechselrichter und keinen Heimspeicher. Ein Zertifikat hält fest, dass ein Modell die Prüfung bestanden hat, nicht dass es in Ihrem Land verkauft wird.',
          'Ein Anbieter eines Matter-Energie-Hubs sagte 2025 dem Blog Matter Smart Home, er habe bisher keine echten Energieprodukte mit dieser Integration im Markt gefunden.',
          'Die Produktdatenbank der CSA zeigt auch Matter-Energie-Gateways, etwa von Panasonic. Ein Gateway ist weder Wechselrichter noch Batterie.',
          'Gibt es ein passendes Produkt und unterstützt Ihre App es, könnten Automatisierungen auf Erzeugung und Batteriestand reagieren, wie im Überblick zum lokalen Energiemanagement.',
        ],
        callouts: [
          { type: 'warning', text: 'Ändern Sie Netzeinspeisung, Ladegrenzen oder Batterieeinstellungen nicht in einer Weise, die Hersteller oder Netzbetreiber nicht erlauben. Verdrahtung und Netzanschluss gehören in die Hände einer Elektrofachkraft. Dieser Artikel ist eine allgemeine Information, keine Elektro- oder Rechtsberatung.' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: 'Wärmepumpen: der Stand',
        content:
          '**Die Zertifizierungsdaten enthalten viele Klimageräte und einige Wärmepumpen-Thermostate, doch diese Seite fand keine Heizungs-Wärmepumpe, die sich als Matter-Wärmepumpengerät zertifiziert benennen ließe.**',
        items: [
          'MatterCatalog fasst Klimageräte und Wärmepumpen in einer Kategorie mit mehr als 200 zertifizierten Modellen zusammen, die Raumklimageräte nicht von Heizungs-Wärmepumpen trennt.',
          'Beispiel: Das Zertifizierungsregister führt die Bosch Climate 2200i mit dem Gerätetyp Raumklimagerät, nicht Wärmepumpe.',
          'Die CSA-Datenbank führt Einträge namens Smart Heat Pump von Tuya, beschrieben als smarte Thermostate für Wärmepumpensysteme. Ein Thermostat steuert die Heizung; es ist nicht die Wärmepumpe, die sich als Matter-Wärmepumpe meldet.',
          'Ist Ihre Wärmepumpe nur über die Hersteller-App oder eine lokale API erreichbar, bleibt das vorerst der praktische Weg.',
        ],
        callouts: [
          { type: 'warning', text: 'Arbeiten an Heizung, Kältemittel und Netzspannung einer Wärmepumpe darf nur ein qualifizierter Fachbetrieb ausführen. Automatisierungen dürfen Schutzfunktionen des Herstellers wie Abtauung, Mindestlaufzeiten oder Frostschutz nicht übersteuern. Prüfen Sie die Garantiebedingungen, bevor Sie eine Fremdsteuerung ergänzen.' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: 'Unterschied zu reinen Monitoring-Integrationen',
        content:
          '**Monitoring liest Verbrauchs- oder Erzeugungsdaten über eine Stromwandlerzange oder eine lokale Hersteller-API und funktioniert heute. Die Matter-Steuerung von Wechselrichter, Batterie oder Wärmepumpe setzt ein zertifiziertes Produkt und eine Steuerung voraus, die dessen Gerätetyp unterstützt.**',
        items: [
          'Unser Home-Assistant-Leitfaden für Balkonsolar behandelt das Monitoring: Er liest die Wechselrichterleistung in Home Assistant ein. Das funktioniert jetzt und bleibt die praktische Option.',
          'Mit einem passenden zertifizierten Produkt und einer Steuerung, die dessen Gerätetyp unterstützt, könnte Matter lokale Steuerung ohne herstellerspezifische Integration bringen. Wie viel davon möglich ist, hängt von beiden ab.',
          'Bis dahin ist der Monitoring-Ansatz aus den Balkonsolar-Leitfäden der verlässliche Einstieg. Betrachten Sie Matter-Energieunterstützung als mögliche spätere Ergänzung.',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: 'Was Sie vor dem Kauf prüfen sollten',
        content:
          '**Kaufen Sie nach dem, was ein Produkt heute kann, und behandeln Sie Matter-Energieunterstützung als geprüften Bonus statt als Versprechen.**',
        items: [
          'Suchen Sie die genaue Modellnummer in der CSA-Produktdatenbank und notieren Sie Zertifikats-ID und Produkttyp. Ein Matter-Logo allein nennt den Gerätetyp nicht.',
          'Prüfen Sie, ob Ihre Steuerungs-App diesen Gerätetyp unterstützt: Lesen Sie die aktuelle Dokumentation, nicht nur die Matter-Versionsnummer.',
          'Fragen Sie den Hersteller, welche Werte und Befehle über Matter funktionieren und ob ein Firmware-Update nötig ist.',
          'Fragen Sie, ob das Produkt über eine lokale API nutzbar bleibt, falls die Matter-Unterstützung nicht reicht.',
          'Lassen Sie Wechselrichter und Speicher von einer Elektrofachkraft planen und melden Sie die Anlage dort an, wo Netzbetreiber oder Behörden es verlangen.',
        ],
        callouts: [
          { type: 'warning', text: 'Arbeiten an Netzverdrahtung, Wechselrichtern, Batterien und Wärmepumpen können Stromschlag, Brand oder Schäden verursachen. Beauftragen Sie eine Elektrofachkraft oder einen Fachbetrieb und beachten Sie Herstellerangaben und örtliche Vorschriften. Diese Seite ist keine Elektro- oder Rechtsberatung.' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Unterstützt Matter heute Solarwechselrichter?', a: 'Die Spezifikation tut es: Solarstrom ist seit Matter 1.4 ein Gerätetyp. Käufliche Hardware ist eine andere Frage. Eine Drittanbieter-Auswertung des Registers zählt zwei zertifizierte Solar- oder Batteriemodelle, ohne sie zu nennen, und diese Seite fand keinen Wechselrichter, den sie benennen könnte. Prüfen Sie das Zertifikat des genauen Modells.' },
          { q: 'Kann ich die Temperatur meiner Wärmepumpe über Home Assistant per Matter steuern?', a: 'Ein Matter-Thermostat, das Ihre Heizung regelt, lässt sich wie jedes andere Thermostat steuern. Die Wärmepumpe selbst als Matter-Wärmepumpengerät zu steuern ist etwas anderes: Diese Seite fand kein zertifiziertes Produkt, das sie nennen könnte, und die Matter-Dokumentation von Home Assistant beschreibt keine Wärmepumpen-Funktionen.' },
          { q: 'Ist das dasselbe wie die Home-Assistant-Integrationsleitfäden für Balkonsolar?', a: 'Nein. Diese Leitfäden behandeln das Einlesen von Wechselrichterdaten in Home Assistant zur Überwachung, was heute funktioniert. Dieser Artikel behandelt native Matter-Energiegerätetypen, für die zertifizierte Hardware selten ist.' },
          { q: 'Was passiert, wenn mein Wechselrichter nicht Matter-zertifiziert ist?', a: 'Dann erscheint er nicht als Matter-Energiegerät. Monitoring über eine lokale Hersteller-API oder eine Stromwandlerzange ist der übliche Weg für Verbrauchsübersicht und einfache Automatisierung; siehe die Integrationsleitfäden zu Balkonsolar.' },
          { q: 'Brauche ich einen neuen Wechselrichter für Matter-Unterstützung?', a: 'Nicht unbedingt, verlassen Sie sich aber nicht auf ein Update. Ob vorhandene Hardware Matter erhält, entscheidet Ihr Hersteller. Lassen Sie es sich schriftlich bestätigen oder warten Sie auf ein Zertifikat, bevor Sie wegen dieser Funktion etwas kaufen.' },
          { q: 'Funktioniert Matter-Energieunterstützung auch bei einem Speicher ohne Solarmodule?', a: 'In der Spezifikation ja: Batteriespeicher ist ein eigener Gerätetyp. In der Praxis braucht es einen zertifizierten Speicher und eine Steuerung, die den Typ unterstützt, und diese Seite fand keinen Speicher, den sie nennen könnte.' },
          { q: 'Kann eine Automatisierung Matter-Energiedaten mit einem lokalen LLM kombinieren?', a: 'Stellt Ihr Hub Werte von Wechselrichter, Speicher oder Wärmepumpe als normale Entitäten bereit, kann eine lokale-LLM-Automatisierung sie wie andere Daten nutzen. Sicherheitsrelevante Schaltvorgänge gehören in feste Regeln, nicht in Modellausgaben.' },
          { q: 'Wo prüfe ich die Matter-Zertifizierung eines bestimmten Produkts?', a: 'Suchen Sie das genaue Modell in der Produktdatenbank der Connectivity Standards Alliance oder im Zertifizierungsregister und lesen Sie den eingetragenen Gerätetyp. Werbetexte wie Matter-kompatibel sagen nicht, welche Energiefunktionen enthalten sind.' },
          { q: 'Welche Matter-Version hat Gerätetypen für Solarwechselrichter und Wärmepumpen eingeführt?', a: 'Matter 1.4, veröffentlicht 2024 von der Connectivity Standards Alliance. E-Auto-Ladegeräte kamen mit Matter 1.3. Matter 1.5 (2025) und 1.6 (2026) ergänzten Tarif-, Netzlimit- und Thermostatfunktionen, aber keinen neuen Gerätetyp für Wechselrichter oder Wärmepumpen.' },
          { q: 'Macht Matter 1.6 Wärmepumpen leichter automatisierbar?', a: 'Nicht direkt. Matter 1.6 bringt Thermostat Suggestions, womit ein Thermostat Vorschläge eines Smart-Home-Ökosystems gegen Ihre Präferenzen abwägt, bevor er handelt, und ein Produkt muss das umsetzen.' },
          { q: 'Welche Smart-Home-Plattformen unterstützen Matter-Energiegeräte?', a: 'Das ist unterschiedlich. Homey meldete die Matter-1.5-Zertifizierung mit Unterstützung für E-Auto-Ladegeräte, Wärmepumpen und Solarmodule. Home Assistant dokumentiert unter den Energiegeräten eine Boost-Aktion für Warmwasserbereiter. Die Alexa-Liste unterstützter Matter-Kategorien nennt keine Kategorie für Solar, Speicher oder Wallbox. Prüfen Sie die aktuelle Liste Ihrer Plattform.' },
          { q: 'Welche Wechselrichter arbeiten heute mit Smart Metern, Wärmepumpen und Energiemanagementsystemen zusammen?', a: 'Außerhalb von Matter hängt das vom Ökosystem des Herstellers und seinen Schnittstellen ab. SMA gibt zum Beispiel an, kompatible Wärmepumpen in seine Heimenergielösung einzubinden. Fragen Sie jeden Hersteller, welche Zähler und Wärmepumpen unterstützt werden und ob es eine lokale API gibt.' },
          { q: 'Wie nutze ich heute PV-Überschuss mit der Wärmepumpe, wenn Matter noch fehlt?', a: 'Prüfen Sie, ob Ihre Wärmepumpe das Label SG Ready des Bundesverbands Wärmepumpe (BWP) trägt. Es kennzeichnet Wärmepumpen, die über eine definierte Schnittstelle angesteuert werden können; laut BWP lässt sich diese auch nutzen, um möglichst viel Solarstrom selbst zu verbrauchen. SG Ready ist nicht Matter, und Ihr Energiemanager muss zur Schnittstelle Ihres Modells passen. Manche Systeme verwenden stattdessen EEBUS: Der Energie-Hub-Anbieter Hosenso sagte Ende 2025, Wärmepumpenhersteller in Deutschland bevorzugten noch andere Protokolle wie EEBUS. Modell in der BWP-Datenbank prüfen und den Anschluss vom Fachbetrieb ausführen lassen.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[CSA: Ankündigung Matter 1.3](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/) und [Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/) (englisch)',
          '[CSA: Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) und [Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) (englisch)',
          '[CSA-Produktdatenbank](https://csa-iot.org/csa-iot_products/) und [Registereintrag zur Bosch Climate 2200i](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog: zertifizierte Modelle je Matter-Version](https://mattercatalog.com/blog/matter-versions-explained), [Energiegeräte](https://mattercatalog.com/blog/matter-energy-management-devices) und [Klimageräte und Wärmepumpen](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps) (Drittanbieter, nicht die CSA)',
          '[Matter Smart Home: Energiemanagement mit Matter](https://matter-smarthome.de/produkte/energiemanagement-mit-matter-out-of-the-box/)',
          '[Matter-Dokumentation von Home Assistant](https://www.home-assistant.io/integrations/matter/), [Alexa-Matter-Kategorien](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html) und [Matter Alpha zu Homey](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar) (englisch)',
          '[Matter-Testgeräte im Quellcode von Home Assistant](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution](https://www.sma.de/sma-home-energy-solution)',
          '[BWP: SG Ready-Label und Modelldatenbank](https://www.waermepumpe.de/normen-technik/sg-ready/) (abgerufen am 18. Dezember 2026)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Themen',
        items: [
          '[Lokales Energiemanagement im Smart Home](/de/smart-home/local-smart-home-energy-management-2027) — der Überblick, in den dieser Artikel sich einordnet',
          '[Matter 1.6 erklärt: Was ist neu](/de/smart-home/matter-1-6-explained) — das größere Spezifikations-Update',
          '[Matter & lokale Steuerung: Ein internetunabhängiges Smart Home](/de/smart-home/matter-local-control-guide) — Grundlagen zum lokalen Anlernen',
          '[Beste Balkonsolar-Mikrowechselrichter](/de/balcony-solar/best-balcony-solar-microinverters) — aktuelle Wechselrichter-Hardware, die schon heute funktioniert',
          '[Home Assistant + Balkonsolar, ohne Cloud](/de/balcony-solar/home-assistant-balcony-solar-no-cloud) — der reine Monitoring-Integrationspfad, der schon heute funktioniert',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-fr.webp',
    title: 'Matter solaire et pompe à chaleur : encore tôt (2026)',
    seoTitle: 'Matter solaire et pompe à chaleur : encore tôt (2026)',
    intro:
      'La spécification Matter prévoit des types d\'appareils pour le solaire, les batteries domestiques et les pompes à chaleur depuis la version 1.4 ; les bornes de recharge sont arrivées une version plus tôt, avec la 1.3. Acheter du matériel qui les utilise est une autre affaire : pour le solaire et les batteries, les registres de certification ne montrent que de premières entrées et la prise en charge par les applications est inégale. Cet article explique ce que définit la spécification, ce que montrent les registres, ce qu\'il faut vérifier avant d\'acheter et la différence avec la simple surveillance, qui fonctionne sans ces types d\'appareils.',
    metaDescription:
      'Matter solaire et pompe à chaleur (Matter Solar) : types prévus depuis la version 1.4, mais matériel certifié encore rare. À vérifier avant d\'acheter.',
    twitterDescription:
      'Matter solaire et pompe à chaleur : les types existent, le matériel certifié reste rare. À vérifier avant d\'acheter.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Propriétaires de maison connectée avec onduleur solaire, batterie ou pompe à chaleur voulant savoir quand le contrôle local Matter deviendra une vraie option',
    primaryTerm: 'matter onduleur solaire pompe a chaleur integration',
    targetKeywords: [
      'matter solaire',
      'matter solar',
      'matter panneaux solaires',
      'home assistant matter onduleur solaire',
      'matter pompe a chaleur',
    ],
    leadAnswerBlock:
      '**Il est encore tôt. Matter prévoit le solaire, les batteries et les pompes à chaleur depuis la 1.4, mais aucun appareil achetable avec ces types n\'a pu être nommé.** Solaire et batteries : de premières entrées seulement ; aucune trouvée pour une pompe à chaleur de chauffage.',
    quickAnswerTop: {
      fr: {
        question: 'Puis-je piloter localement avec Matter mon onduleur solaire ou ma pompe à chaleur aujourd\'hui ?',
        answer:
          'Dans la plupart des foyers, pas encore. La spécification prévoit le solaire, les batteries et les pompes à chaleur depuis Matter 1.4, et les bornes de recharge depuis la 1.3. Un décompte tiers du registre de certification de la Connectivity Standards Alliance recense deux modèles solaires ou batteries certifiés sans les nommer, et cette page n\'a trouvé aucun onduleur, batterie ou pompe à chaleur de chauffage qu\'elle puisse désigner comme achetable avec ces types. Vérifiez le certificat et votre application de contrôle avant d\'acheter.',
        bullets: [
          'Le solaire, la batterie et la pompe à chaleur sont arrivés avec Matter 1.4, les bornes de recharge avec Matter 1.3',
          'Pour le solaire et les batteries, seulement de premières entrées, et un certificat ne signifie pas qu\'un produit est en vente chez vous',
          'Votre application doit aussi prendre en charge le type d\'appareil ; les plateformes diffèrent',
          'La surveillance par pince ampèremétrique ou API locale du fabricant fonctionne dès aujourd\'hui sans Matter énergie',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: 'Ce que Matter définit pour le matériel énergétique', anchor: 'what-matter-defines' },
      { label: 'Comment la spécification a évolué depuis Matter 1.3', anchor: 'spec-timeline' },
      { label: 'Onduleurs et batteries : la situation', anchor: 'inverters-batteries' },
      { label: 'Pompes à chaleur : la situation', anchor: 'heat-pumps' },
      { label: 'Différence avec les intégrations de surveillance seule', anchor: 'differs-from-monitoring' },
      { label: 'À vérifier avant d\'acheter', anchor: 'check-before-buying' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter prévoit le solaire, les batteries et les pompes à chaleur depuis la version 1.4, mais le matériel certifié est rare et la prise en charge inégale : vérifiez les deux avant d\'acheter.' },
      { type: 'plain-terms', content: 'Matter est un langage commun qui permet aux objets connectés de parler à une box ou à une application. Il a désormais des mots pour les onduleurs solaires, les batteries, les pompes à chaleur et les bornes de recharge. Un mot dans le langage ne veut pas dire qu\'un fabricant vend un appareil qui le parle, ni que votre application le comprend.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        items: [
          'Matter a ajouté les bornes de recharge avec la version 1.3, puis le solaire, les batteries, les pompes à chaleur et les chauffe-eau avec la 1.4',
          'Pour le solaire et les batteries, les registres montrent de premières entrées, mais cette page n\'a pu nommer aucun onduleur, batterie ou pompe à chaleur de chauffage achetable avec ces types',
          'Un thermostat de pompe à chaleur ou un climatiseur compatible Matter n\'est pas la même chose qu\'une pompe à chaleur Matter',
          'La prise en charge est inégale : Homey annonce le solaire, les pompes à chaleur et les bornes, tandis que la documentation Matter de Home Assistant ne mentionne rien pour le solaire, la batterie ou la pompe à chaleur. Son code source contient toutefois des appareils de test pour les mesures solaires et de batterie Matter : vérifiez votre version',
          'Pour une solution qui fonctionne maintenant, utilisez la surveillance par pince ampèremétrique ou API locale du fabricant',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'Ce que Matter définit pour le matériel énergétique',
        content:
          '**Les types d\'appareils énergétiques de Matter décrivent ce qu\'un produit remonte, comme la puissance, l\'énergie et l\'état de fonctionnement, et les commandes qu\'il peut accepter. Un type dans la spécification est un gabarit pour les fabricants, pas la preuve qu\'un produit existe.**',
        items: [
          'La spécification couvre le solaire (onduleurs, champs de panneaux et systèmes hybrides solaire et batterie), le stockage par batterie, les pompes à chaleur, les chauffe-eau, les bornes de recharge (EVSE) et une fonction Device Energy Management qui permet à un contrôleur d\'ajuster le moment où un appareil consomme.',
          'Un contrôleur n\'offre que ce qu\'il a implémenté. Un appareil certifié peut être ajouté au réseau alors qu\'une application n\'affiche que peu ou pas de mesures d\'énergie : vérifiez la plateforme avant d\'acheter.',
          'Attendez-vous d\'abord à des implémentations partielles : un produit peut remonter des mesures sans accepter toutes les commandes prévues par le type.',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'Comment la spécification a évolué depuis Matter 1.3',
        content:
          '**Matter 1.3 a apporté la recharge et la remontée d\'énergie, la 1.4 les types solaire, batterie, pompe à chaleur et chauffe-eau, la 1.5 les tarifs et limites de réseau et la 1.6 Thermostat Suggestions. La spécification va plus vite que les produits.**',
        items: [
          'Matter 1.3 (2024) : prise en charge des bornes de recharge et de la remontée d\'énergie. La CSA annonçait ensuite les types solaire, batterie, pompe à chaleur et chauffe-eau.',
          'Matter 1.4 (2024) : ajout des types solaire, batterie, pompe à chaleur et chauffe-eau, ainsi que de Device Energy Management.',
          'Matter 1.5 (2025) : ajout d\'un type tarif d\'électricité pour que les fournisseurs transmettent prix et intensité carbone, meilleur comptage intelligent, partage des limites de raccordement et de puissance, et améliorations pour la recharge.',
          'Matter 1.6 (2026) : mise en service par NFC, Joint Fabric et Thermostat Suggestions. Aucun nouveau type pour les onduleurs, batteries ou pompes à chaleur.',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: 'Onduleurs et batteries : la situation',
        content:
          '**Un décompte du registre de certification par MatterCatalog recense deux modèles solaires et batteries certifiés en Matter 1.4 sans en nommer aucun : cette page ne peut donc affirmer qu\'un onduleur ou une batterie précis le prend en charge.**',
        items: [
          'Le même site ne liste aucun onduleur solaire ni batterie domestique dans son propre catalogue. Un certificat atteste qu\'un modèle a passé les tests, pas qu\'il est vendu dans votre pays.',
          'Un éditeur de hub énergie Matter a déclaré en 2025 au blog Matter Smart Home n\'avoir encore trouvé sur le marché aucun vrai produit énergétique avec cette intégration.',
          'La base de produits de la CSA montre aussi des passerelles énergie Matter, par exemple de Panasonic. Une passerelle n\'est ni un onduleur ni une batterie.',
          'Avec un produit adapté et une application qui le prend en charge, des automatisations pourraient réagir à la production et à l\'état de la batterie, comme dans la synthèse sur la gestion locale de l\'énergie.',
        ],
        callouts: [
          { type: 'warning', text: 'Ne modifiez pas l\'injection sur le réseau, les limites de charge ou les réglages de batterie d\'une façon non autorisée par le fabricant ou le gestionnaire de réseau. Le câblage et le raccordement relèvent d\'un électricien qualifié. Cet article est une information générale, pas un conseil électrique ou juridique.' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: 'Pompes à chaleur : la situation',
        content:
          '**Les registres contiennent de nombreux climatiseurs et quelques thermostats pour pompes à chaleur, mais cette page n\'a trouvé aucune pompe à chaleur de chauffage qu\'elle puisse désigner comme certifiée en tant que pompe à chaleur Matter.**',
        items: [
          'MatterCatalog regroupe climatiseurs et pompes à chaleur dans une catégorie de plus de 200 modèles certifiés, qui ne sépare pas les climatiseurs de pièce des pompes à chaleur de chauffage.',
          'Exemple : le registre de certification enregistre le Bosch Climate 2200i comme climatiseur de pièce, et non comme pompe à chaleur.',
          'La base de la CSA liste des entrées Smart Heat Pump de Tuya, décrites comme des thermostats intelligents pour systèmes à pompe à chaleur. Un thermostat pilote le chauffage ; ce n\'est pas la pompe à chaleur qui se déclare comme pompe à chaleur Matter.',
          'Si votre pompe à chaleur n\'est accessible que par l\'application du fabricant ou une API locale, c\'est pour l\'instant la voie pratique.',
        ],
        callouts: [
          { type: 'warning', text: 'Les interventions sur le chauffage, le fluide frigorigène et le secteur d\'une pompe à chaleur doivent être confiées à un installateur qualifié. Les automatisations ne doivent pas contourner les protections du fabricant, comme le dégivrage, les durées minimales de fonctionnement ou le hors-gel. Vérifiez la garantie avant d\'ajouter un pilotage tiers.' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: 'Différence avec les intégrations de surveillance seule',
        content:
          '**La surveillance lit les données de consommation ou de production via une pince ampèremétrique ou une API locale et fonctionne aujourd\'hui. Le pilotage Matter d\'un onduleur, d\'une batterie ou d\'une pompe à chaleur exige un produit certifié et un contrôleur qui prend en charge son type.**',
        items: [
          'Notre guide Home Assistant pour le solaire de balcon porte sur la surveillance : il lit la production de l’onduleur dans Home Assistant. Cela fonctionne maintenant et reste l\'option pratique.',
          'Avec un produit certifié adapté et un contrôleur qui prend en charge son type, Matter pourrait apporter un pilotage local sans intégration propre au fabricant. L\'étendue dépend des deux.',
          'D\'ici là, l\'approche de surveillance des guides solaire de balcon est le point de départ fiable. Considérez Matter énergie comme un ajout possible plus tard.',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: 'À vérifier avant d\'acheter',
        content:
          '**Achetez pour ce que le produit fait aujourd\'hui et considérez Matter énergie comme un bonus vérifié, pas comme une promesse.**',
        items: [
          'Cherchez la référence exacte dans la base de produits de la CSA et notez l\'identifiant du certificat et le type de produit. Un logo Matter seul n\'indique pas le type d\'appareil.',
          'Vérifiez que votre application prend en charge ce type : lisez sa documentation à jour, pas seulement le numéro de version Matter.',
          'Demandez au fabricant quelles mesures et commandes passent par Matter et s\'il faut une mise à jour du micrologiciel.',
          'Demandez si le produit reste utilisable via une API locale si la prise en charge Matter est insuffisante.',
          'Faites étudier l\'onduleur et la batterie par un électricien qualifié et déclarez l\'installation là où le gestionnaire de réseau ou l\'administration l\'exigent.',
        ],
        callouts: [
          { type: 'warning', text: 'Les travaux sur le câblage secteur, les onduleurs, les batteries et les pompes à chaleur exposent à l\'électrocution, à l\'incendie ou à des dommages. Faites appel à un électricien ou installateur qualifié et respectez les consignes du fabricant et la réglementation locale. Cette page n\'est pas un conseil électrique ou juridique.' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Matter prend-il en charge les onduleurs solaires aujourd\'hui ?', a: 'La spécification, oui : le solaire est un type d\'appareil depuis Matter 1.4. Le matériel achetable est une autre question. Un décompte tiers du registre recense deux modèles solaires ou batteries certifiés sans les nommer, et cette page n\'a trouvé aucun onduleur qu\'elle puisse nommer. Vérifiez le certificat du modèle exact.' },
          { q: 'Puis-je régler la température de ma pompe à chaleur depuis Home Assistant via Matter ?', a: 'Un thermostat Matter qui commande votre chauffage se pilote comme tout autre thermostat. Piloter la pompe à chaleur elle-même en tant que pompe à chaleur Matter est différent : cette page n\'a trouvé aucun produit certifié à citer, et la documentation Matter de Home Assistant ne décrit aucune gestion des pompes à chaleur.' },
          { q: 'Est-ce la même chose que les guides d\'intégration Home Assistant du solaire de balcon ?', a: 'Non. Ces guides portent sur la lecture des données d\'onduleur dans Home Assistant pour la surveillance, qui fonctionne aujourd\'hui. Cet article traite des types d\'appareils énergétiques Matter, pour lesquels le matériel certifié est rare.' },
          { q: 'Que se passe-t-il si mon onduleur n\'est pas certifié Matter ?', a: 'Il n\'apparaîtra pas comme appareil énergétique Matter. La surveillance via une API locale du fabricant ou une pince ampèremétrique est la voie habituelle pour suivre la consommation et automatiser simplement ; voyez les guides d\'intégration du solaire de balcon.' },
          { q: 'Faut-il un nouvel onduleur pour avoir Matter ?', a: 'Pas forcément, mais ne comptez pas sur une mise à jour. C\'est le fabricant qui décide si un matériel existant recevra Matter : demandez une réponse écrite ou attendez un certificat avant d\'acheter pour cette fonction.' },
          { q: 'Matter énergie fonctionne-t-il avec une batterie sans panneaux solaires ?', a: 'Dans la spécification, oui : le stockage par batterie est un type à part. En pratique, il faut une batterie certifiée et un contrôleur compatible, et cette page n\'a trouvé aucune batterie qu\'elle puisse nommer.' },
          { q: 'Une automatisation peut-elle combiner les données énergie Matter avec un LLM local ?', a: 'Si votre box expose les mesures de l\'onduleur, de la batterie ou de la pompe à chaleur comme des entités ordinaires, une automatisation avec LLM local peut les utiliser comme les autres données. Gardez les commutations liées à la sécurité dans des règles fixes, pas dans les réponses d\'un modèle.' },
          { q: 'Où vérifier la certification Matter d\'un produit précis ?', a: 'Cherchez le modèle exact dans la base de produits de la Connectivity Standards Alliance ou dans le registre de certification et lisez le type d\'appareil inscrit. Une mention compatible Matter ne dit pas quelles fonctions énergie sont incluses.' },
          { q: 'Quelle version de Matter a ajouté les onduleurs solaires et les pompes à chaleur ?', a: 'Matter 1.4, publiée en 2024 par la Connectivity Standards Alliance. Les bornes de recharge sont arrivées avec Matter 1.3. Matter 1.5 (2025) et 1.6 (2026) ont ajouté tarifs, limites de réseau et fonctions de thermostat, sans nouveau type d\'onduleur ou de pompe à chaleur.' },
          { q: 'Matter 1.6 facilite-t-il l\'automatisation des pompes à chaleur ?', a: 'Pas directement. Matter 1.6 ajoute Thermostat Suggestions, qui permet à un thermostat de mettre en balance les suggestions d\'un écosystème domotique et vos préférences avant d\'agir, et un produit doit l\'implémenter.' },
          { q: 'Quelles plateformes prennent en charge les appareils énergie Matter ?', a: 'Cela varie. Homey a annoncé sa certification Matter 1.5 avec bornes de recharge, pompes à chaleur et panneaux solaires. Home Assistant documente une action boost pour chauffe-eau parmi les appareils énergie. La liste Alexa des catégories Matter ne mentionne ni solaire, ni batterie, ni borne. Consultez la liste à jour de votre plateforme.' },
          { q: 'Quels onduleurs fonctionnent aujourd\'hui avec compteurs intelligents, pompes à chaleur et gestion d\'énergie ?', a: 'Hors Matter, cela dépend de l\'écosystème du fabricant et de ses interfaces. SMA indique par exemple intégrer les pompes à chaleur compatibles dans sa solution énergétique. Demandez à chaque fabricant quels compteurs et pompes sont pris en charge et s\'il existe une API locale.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[CSA : annonce de Matter 1.3](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/) et [Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/) (en anglais)',
          '[CSA : Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) et [Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) (en anglais)',
          '[Base de produits de la CSA](https://csa-iot.org/csa-iot_products/) et [fiche du registre pour le Bosch Climate 2200i](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog : modèles certifiés par version](https://mattercatalog.com/blog/matter-versions-explained), [appareils énergie](https://mattercatalog.com/blog/matter-energy-management-devices) et [climatiseurs et pompes à chaleur](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps) (tiers, pas la CSA)',
          '[Matter Smart Home : gestion de l\'énergie avec Matter](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/) (en anglais)',
          '[Documentation Matter de Home Assistant](https://www.home-assistant.io/integrations/matter/), [catégories Matter d\'Alexa](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html) et [Matter Alpha sur Homey](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar) (en anglais)',
          '[Appareils de test Matter dans le code de Home Assistant](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution](https://www.sma.de/fr/sma-home-energy-solution)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Gestion locale de l\'énergie dans la maison connectée](/fr/smart-home/local-smart-home-energy-management-2027) — la synthèse dans laquelle s\'inscrit cet article',
          '[Matter 1.6 expliqué : les nouveautés](/fr/smart-home/matter-1-6-explained) — la mise à jour de spécification plus large',
          '[Matter & contrôle local : une maison connectée indépendante d\'internet](/fr/smart-home/matter-local-control-guide) — fondamentaux de l\'appairage local',
          '[Meilleurs micro-onduleurs solaires de balcon](/fr/balcony-solar/best-balcony-solar-microinverters) — choix de matériel onduleur actuel qui fonctionne dès aujourd\'hui',
          '[Home Assistant + solaire de balcon, sans cloud](/fr/balcony-solar/home-assistant-balcony-solar-no-cloud) — la voie d\'intégration de surveillance seule qui fonctionne dès aujourd\'hui',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-ja.webp',
    title: 'Matterの太陽光・ヒートポンプ対応はまだ初期（2026年）',
    seoTitle: 'Matter対応の太陽光・ヒートポンプはまだ初期（2026年）',
    intro:
      'Matterの仕様には、バージョン1.4から太陽光発電、家庭用蓄電池、ヒートポンプのデバイスタイプがあります。EV充電器はその前の1.3で追加されました。ただし対応製品を買えるかは別の話です。太陽光と蓄電池の認証記録はまだ最初の登録だけで、アプリ側の対応もまちまちです。本記事では、仕様が定義する内容、認証記録の状況、購入前の確認点、そしてこれらのデバイスタイプなしで動く監視専用の構成との違いを解説します。',
    metaDescription:
      'Matterの太陽光・ヒートポンプ対応は1.4で仕様化されましたが、認証済み製品はまだ少なく、アプリ対応も不揃いです。購入前に確認すべき点を整理します。',
    twitterDescription:
      'Matterには太陽光とヒートポンプのデバイスタイプがありますが、認証済み製品はまだ少数です。購入前の確認点をまとめました。',
    readTime: '7分で読めます',
    educationalLevel: 'Intermediate',
    audience: '太陽光インバーター、バッテリー、ヒートポンプを持ち、ローカルMatter制御がいつ現実の選択肢になるか知りたいスマートホーム所有者',
    primaryTerm: 'matter 太陽光インバーター ヒートポンプ 連携',
    targetKeywords: [
      'matter 太陽光',
      'matter エネルギー管理',
      'matter 太陽光インバーター',
      'home assistant matter 太陽光',
      'matter ヒートポンプ',
    ],
    leadAnswerBlock:
      '**まだ初期段階です。Matterにはバージョン1.4から太陽光、蓄電池、ヒートポンプのデバイスタイプがありますが、本ページの調査では、これらに対応して購入できるインバーター、家庭用蓄電池、暖房用ヒートポンプを一つも特定できませんでした。** 太陽光と蓄電池の認証記録は最初の登録にとどまり、暖房用ヒートポンプの登録は見つかりませんでした。',
    quickAnswerTop: {
      ja: {
        question: '太陽光インバーターやヒートポンプを、今すぐMatterでローカル制御できますか？',
        answer:
          'ほとんどの家庭ではまだできません。仕様にはMatter 1.4から太陽光、蓄電池、ヒートポンプが、1.3からEV充電器があります。Connectivity Standards Allianceの認証台帳を第三者が集計したところ、太陽光または蓄電池の認証モデルは2件ですが製品名は示されていません。本ページでは、これらのデバイスタイプで購入できると名指しできるインバーター、蓄電池、暖房用ヒートポンプは見つかりませんでした。購入前に認証情報と操作アプリを確認してください。',
        bullets: [
          '太陽光・蓄電池・ヒートポンプはMatter 1.4、EV充電器はMatter 1.3で追加',
          '太陽光と蓄電池の認証記録はまだ最初の登録段階で、認証があってもお住まいの地域で販売されているとは限らない',
          '操作アプリ側もそのデバイスタイプに対応している必要があり、対応状況はプラットフォームで異なる',
          'CTクランプやメーカーのローカルAPIによる監視は、Matterのエネルギー対応なしで今日使える',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要約', anchor: 'tldr' },
      { label: 'Matterがエネルギー機器向けに定義するもの', anchor: 'what-matter-defines' },
      { label: 'Matter 1.3以降の仕様の進展', anchor: 'spec-timeline' },
      { label: 'インバーターと蓄電池：現状', anchor: 'inverters-batteries' },
      { label: 'ヒートポンプ：現状', anchor: 'heat-pumps' },
      { label: '監視専用連携との違い', anchor: 'differs-from-monitoring' },
      { label: '購入前に確認すること', anchor: 'check-before-buying' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matterにはバージョン1.4から太陽光、蓄電池、ヒートポンプのデバイスタイプがありますが、認証済み製品は少なく操作側の対応も不揃いなので、購入前に両方を確認してください。' },
      { type: 'plain-terms', content: 'Matterは、スマート機器がハブやアプリと会話するための共通言語です。今では太陽光インバーター、家庭用蓄電池、ヒートポンプ、EV充電器を表す言葉があります。言葉があっても、メーカーがそれを話す機器を売っているとは限らず、アプリが理解できるとも限りません。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        items: [
          'Matterは1.3でEV充電器を、1.4で太陽光、蓄電池、ヒートポンプ、給湯器を追加しました',
          '太陽光と蓄電池には最初の認証登録がありますが、本ページではこれらのタイプで購入できるインバーター、蓄電池、暖房用ヒートポンプを特定できませんでした',
          'Matter対応のヒートポンプ用サーモスタットやエアコンは、Matterのヒートポンプ機器とは別物です',
          '対応はまちまちで、Homeyは太陽光パネル、ヒートポンプ、EV充電器への対応を表明していますが、Home AssistantのMatterドキュメントには太陽光、蓄電池、ヒートポンプの扱いの記載がありません。ただしソースコードにはMatterの太陽光・蓄電池の値を扱うテスト用機器があるため、お使いのバージョンで確認してください',
          '今すぐ使いたい場合は、CTクランプかメーカーのローカルAPIによる監視を使います',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'Matterがエネルギー機器向けに定義するもの',
        content:
          '**Matterのエネルギー系デバイスタイプは、電力、電力量、動作状態など製品が報告する内容と、受け付けられる命令を定義します。仕様上のデバイスタイプはメーカー向けのひな形であり、製品が存在する証拠ではありません。**',
        items: [
          '仕様は太陽光発電（インバーター、パネルアレイ、太陽光と蓄電のハイブリッド）、蓄電池、ヒートポンプ、給湯器、EV充電器（EVSE）、そして機器が電力を使うタイミングを調整できるDevice Energy Managementを対象にしています。',
          '操作側は実装した機能しか提供しません。認証済み機器がネットワークに追加できても、アプリにエネルギー値がほとんど表示されないことがあるため、購入前にプラットフォームを確認してください。',
          '当初は部分的な実装を想定してください。値は報告しても、デバイスタイプが許すすべての命令を受け付けるとは限りません。',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'Matter 1.3以降の仕様の進展',
        content:
          '**Matter 1.3でEV充電とエネルギー報告が、1.4で太陽光・蓄電池・ヒートポンプ・給湯器のデバイスタイプが、1.5で料金と系統制限のデータが、1.6でThermostat Suggestionsが加わりました。仕様は製品より先に進んでいます。**',
        items: [
          'Matter 1.3（2024年）：EV充電器とエネルギー報告に対応。CSAは太陽光、蓄電池、ヒートポンプ、給湯器のデバイスタイプが今後続くと説明しました。',
          'Matter 1.4（2024年）：太陽光、蓄電池、ヒートポンプ、給湯器のデバイスタイプとDevice Energy Managementを追加。',
          'Matter 1.5（2025年）：電力会社が料金と炭素強度を送れる電気料金のデバイスタイプ、スマートメーター機能の改善、系統接続と出力制限の共有、EV充電の強化を追加。',
          'Matter 1.6（2026年）：NFCによる初期設定、Joint Fabric、Thermostat Suggestionsが中心。インバーター、蓄電池、ヒートポンプの新しいデバイスタイプはありません。',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: 'インバーターと蓄電池：現状',
        content:
          '**MatterCatalogによる認証台帳の集計では、Matter 1.4の太陽光・蓄電池の認証モデルは2件ですが製品名は示されていないため、特定のインバーターや蓄電池が対応しているとは本ページでは言えません。**',
        items: [
          '同サイトの製品カタログには、太陽光インバーターも家庭用蓄電池も掲載されていません。認証はモデルが試験に合格した記録であり、お住まいの国で販売されている意味ではありません。',
          'Matterのエネルギーハブを提供する企業は2025年にブログMatter Smart Homeに対し、この連携を持つ実際のエネルギー製品はまだ市場で見つからないと述べています。',
          'CSAの製品データベースには、Panasonicなどのエネルギーゲートウェイも掲載されています。ゲートウェイはインバーターでも蓄電池でもありません。',
          '適した製品があり、アプリが対応すれば、ローカルエネルギー管理の概要記事のように発電量や蓄電状態に応じた自動化が可能になり得ます。',
        ],
        callouts: [
          { type: 'warning', text: '系統への逆潮流、充電上限、蓄電池の設定は、メーカーや送配電事業者が認めない形で変更しないでください。配線と系統連系の作業は有資格の電気工事士に依頼してください。本記事は一般的な情報であり、電気工事や法律に関する助言ではありません。' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: 'ヒートポンプ：現状',
        content:
          '**認証記録には多くのエアコンと一部のヒートポンプ用サーモスタットがありますが、本ページではMatterのヒートポンプ機器として認証されたと名指しできる暖房用ヒートポンプは見つかりませんでした。**',
        items: [
          'MatterCatalogはエアコンとヒートポンプを1つの分類にまとめ、200を超える認証モデルを掲載していますが、ルームエアコンと暖房用ヒートポンプは区別されていません。',
          '例：認証台帳ではBosch Climate 2200iはヒートポンプではなくルームエアコンのデバイスタイプで登録されています。',
          'CSAのデータベースにはTuyaのSmart Heat Pumpという登録があり、ヒートポンプシステム向けのスマートサーモスタットと説明されています。サーモスタットは暖房を制御する機器で、ヒートポンプ自体がMatterのヒートポンプとして名乗るものではありません。',
          'ヒートポンプがメーカーアプリやローカルAPIでしか接続できない場合は、当面それが現実的な方法です。',
        ],
        callouts: [
          { type: 'warning', text: 'ヒートポンプの暖房配管、冷媒、電源に関わる作業は有資格の施工業者に依頼してください。自動化で除霜、最低運転時間、凍結防止などメーカーの保護機能を上書きしないでください。第三者の制御を追加する前に保証条件を確認してください。' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: '監視専用連携との違い',
        content:
          '**監視はCTクランプやメーカーのローカルAPIで使用量や発電量を読み取る方法で、今日使えます。インバーター、蓄電池、ヒートポンプのMatter制御には、認証製品とそのデバイスタイプに対応した操作側の両方が必要です。**',
        items: [
          '当サイトのバルコニーソーラー向けHome Assistantガイドは監視が中心で、インバーターの出力をHome Assistantに読み込みます。これは今すぐ機能し、実用的な選択肢であり続けます。',
          '適した認証製品と、そのデバイスタイプに対応した操作側があれば、Matterによりメーカー固有の連携なしでローカル制御できる可能性があります。どこまで使えるかは両方しだいです。',
          'それまでは、バルコニーソーラーガイドの監視方式が確実な出発点です。Matterのエネルギー対応は将来の追加機能と考えてください。',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: '購入前に確認すること',
        content:
          '**製品が今できることを基準に購入し、Matterのエネルギー対応は約束ではなく、確認できた場合の付加価値と考えてください。**',
        items: [
          'CSAの製品データベースで正確な型番を検索し、認証IDと製品タイプを控えます。Matterのロゴだけではデバイスタイプは分かりません。',
          '操作アプリがそのデバイスタイプに対応しているか、Matterのバージョン番号だけでなく最新のドキュメントで確認します。',
          'どの値と命令がMatter経由で使えるか、ファームウェア更新が必要かをメーカーに質問します。',
          'Matter対応が不十分な場合でもローカルAPIで使い続けられるかを確認します。',
          'インバーターと蓄電池は有資格の電気工事士に設計を依頼し、送配電事業者や行政が求める届け出を行います。',
        ],
        callouts: [
          { type: 'warning', text: '商用電源の配線、インバーター、蓄電池、ヒートポンプの作業は、感電、火災、機器の破損を招くおそれがあります。有資格の電気工事士や施工業者に依頼し、メーカーの指示と地域の法令に従ってください。本ページは電気工事や法律に関する助言ではありません。' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'Matterは今、太陽光インバーターに対応していますか？', a: '仕様上は対応しています。太陽光はMatter 1.4からのデバイスタイプです。買える製品があるかは別の問題です。第三者の台帳集計では太陽光または蓄電池の認証モデルは2件ですが製品名はなく、本ページで名前を挙げられるインバーターは見つかりませんでした。正確な型番の認証を確認してください。' },
          { q: 'Home AssistantからMatterでヒートポンプの温度を操作できますか？', a: '暖房を制御するMatter対応サーモスタットは、他のサーモスタットと同様に操作できます。ヒートポンプ自体をMatterのヒートポンプとして操作するのは別の話で、本ページで挙げられる認証製品はなく、Home AssistantのMatterドキュメントにもヒートポンプの扱いは記載されていません。' },
          { q: 'バルコニーソーラーのHome Assistant連携ガイドと同じ内容ですか？', a: 'いいえ。あのガイドはインバーターのデータをHome Assistantに取り込んで監視する方法で、今日使えます。本記事は認証製品がまだ少ないMatterのエネルギー系デバイスタイプを扱います。' },
          { q: 'インバーターがMatter認証されていない場合はどうなりますか？', a: 'Matterのエネルギー機器としては表示されません。使用量の把握や簡単な自動化には、メーカーのローカルAPIやCTクランプによる監視が一般的です。バルコニーソーラーの連携ガイドを参照してください。' },
          { q: 'Matter対応のために新しいインバーターが必要ですか？', a: '必ずしもそうではありませんが、更新を当てにしないでください。既存機器がMatterに対応するかはメーカー次第です。この機能を目的に購入する前に、書面での回答か認証を待ってください。' },
          { q: '太陽光パネルなしの蓄電池でもMatterのエネルギー対応は使えますか？', a: '仕様上は使えます。蓄電池は独立したデバイスタイプです。実際には認証蓄電池と対応した操作側が必要で、本ページで名前を挙げられる蓄電池は見つかりませんでした。' },
          { q: 'Matterのエネルギーデータをローカル LLMの自動化と組み合わせられますか？', a: 'ハブがインバーター、蓄電池、ヒートポンプの値を通常のエンティティとして公開すれば、ローカル LLMの自動化は他のデータと同様に利用できます。安全に関わる切り替えはモデルの出力ではなく固定ルールにしてください。' },
          { q: '特定の製品のMatter認証はどこで確認できますか？', a: 'Connectivity Standards Allianceの製品データベースか認証台帳で正確な型番を検索し、登録されたデバイスタイプを確認してください。「Matter対応」という宣伝文句では、どのエネルギー機能が含まれるか分かりません。' },
          { q: '太陽光インバーターとヒートポンプのデバイスタイプを追加したMatterのバージョンは？', a: '2024年にConnectivity Standards Allianceが公開したMatter 1.4です。EV充電器は1.3で追加されました。1.5（2025年）と1.6（2026年）は料金、系統制限、サーモスタット機能を加えましたが、インバーターやヒートポンプの新タイプはありません。' },
          { q: 'Matter 1.6でヒートポンプの自動化は楽になりますか？', a: '直接は変わりません。Matter 1.6のThermostat Suggestionsは、スマートホームのエコシステムからの提案を、サーモスタットがユーザーの好みと照らして判断する仕組みで、製品側の実装が必要です。' },
          { q: 'Matterのエネルギー機器に対応するスマートホーム基盤はどれですか？', a: '対応はさまざまです。HomeyはEV充電器、ヒートポンプ、太陽光パネルに対応したMatter 1.5認証を発表しました。Home Assistantはエネルギー機器として給湯器のブースト操作を文書化しています。AlexaのMatter対応カテゴリー一覧に太陽光、蓄電池、EV充電器はありません。お使いの基盤の最新一覧を確認してください。' },
          { q: 'スマートメーター、ヒートポンプ、エネルギー管理システムと今日連携できるインバーターは？', a: 'Matter以外では、メーカーのエコシステムとインターフェースによります。たとえばSMAは、対応ヒートポンプを自社の家庭向けエネルギーソリューションに組み込むと説明しています。対応するメーターとヒートポンプ、ローカルAPIの有無を各メーカーに確認してください。' },
          { q: 'MatterとECHONET Liteはつながりますか？', a: 'ブリッジを作るための技術文書はありますが、太陽光や蓄電池の対応製品があるという意味ではありません。エコーネットコンソーシアムは2024年6月に「Matter ECHONET Liteブリッジ適用事例 第1版」を公開しており、適用例は照明とエアコンです。2025年3月の同団体の資料は、太陽光や蓄電池を含むMatter 1.4向けの第2版を2025年度上期に策定する予定としていましたが、2026年12月18日に規格書ページを確認した時点で掲載されていたのは第1版のみでした。日本の太陽光発電や蓄電池では、ECHONET Lite AIF認証を取得した機器とHEMSコントローラの組み合わせも確認してください。' },
          { q: 'パナソニックのAiSEG3はMatterに対応しています。太陽光もMatterで操作できますか？', a: 'パナソニックが2025年10月に発表した内容は、2026年1月21日のバージョンアップで、Matter接続によりAiSEG3とスマートスピーカーを直接つなげられるようになるというものです。この発表には、Matterの太陽光や蓄電池のデバイスタイプに対応するとは書かれていません。AiSEG3と太陽光、蓄電池、エコキュートの連携条件は、同社の対応機器情報で確認してください。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[CSA：Matter 1.3の発表](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/)と[Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/)（英語）',
          '[CSA：Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/)と[Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)（英語）',
          '[CSA製品データベース](https://csa-iot.org/csa-iot_products/)と[Bosch Climate 2200iの台帳記録](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog：バージョン別の認証モデル](https://mattercatalog.com/blog/matter-versions-explained)、[エネルギー機器](https://mattercatalog.com/blog/matter-energy-management-devices)、[エアコンとヒートポンプ](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps)（CSAではない第三者）',
          '[Matter Smart Home：Matterのエネルギー管理](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/)（英語）',
          '[Home AssistantのMatterドキュメント](https://www.home-assistant.io/integrations/matter/)、[AlexaのMatterカテゴリー](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html)、[Homeyに関するMatter Alpha](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar)（英語）',
          '[Home AssistantのソースコードにあるMatterテスト用機器](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution（英語）](https://www.sma.de/en/sma-home-energy-solution)',
          '[エコーネットコンソーシアム：規格書・仕様書（Matter ECHONET Liteブリッジ適用事例）](https://echonet.jp/spec_g/)（2026年12月18日確認）と[2025年3月の連携技術検討の資料](https://echonet.jp/wp/wp-content/uploads/pdf/General/Download/2025_symposium/Symposium2025_6_Murakami.pdf)',
          '[ECHONET Lite AIF認証製品の一覧](https://echonet.jp/product/aif/)（2026年12月18日確認）',
          '[パナソニック：AiSEG3の2026年1月バージョンアップ](https://news.panasonic.com/jp/topics/206429)（2025年10月3日発表）',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルなスマートホームのエネルギー管理](/ja/smart-home/local-smart-home-energy-management-2027) — 本記事が掘り下げる概要記事',
          '[Matter 1.6解説：新機能](/ja/smart-home/matter-1-6-explained) — より広範な仕様アップデート',
          '[Matter＆ローカル制御：インターネット非依存のスマートホーム](/ja/smart-home/matter-local-control-guide) — ローカルペアリングの基礎',
          '[バルコニーソーラー用マイクロインバーターおすすめ](/ja/balcony-solar/best-balcony-solar-microinverters) — 今日から機能する現行インバーターハードウェアの選択肢',
          '[Home Assistant＋バルコニーソーラー、クラウドなし](/ja/balcony-solar/home-assistant-balcony-solar-no-cloud) — 今日から機能する監視専用連携の道',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-zh.webp',
    title: 'Matter 太阳能与热泵支持：仍处早期阶段（2026年）',
    seoTitle: 'Matter 太阳能和热泵设备支持：目前仍在早期（2026年）',
    intro:
      'Matter规范从1.4版起就包含太阳能发电、家用电池和热泵的设备类型，电动汽车充电桩则更早，在1.3版加入。但能否买到使用这些类型的硬件是另一回事：太阳能和电池的认证记录只有最早的几条条目，应用端的支持也参差不齐。本文介绍规范定义了什么、认证记录显示了什么、购买前应核对什么，以及它与无需这些设备类型即可运行的纯监测方案有何区别。',
    metaDescription:
      'Matter太阳能与热泵设备类型自1.4版起已写入规范，但认证硬件仍然很少，各应用支持也不一致。了解购买前应核对的认证编号、设备类型和应用支持。',
    twitterDescription:
      'Matter已有太阳能与热泵设备类型，但认证硬件很少，应用支持不一。购买前请先核对这些要点。',
    readTime: '阅读需7分钟',
    educationalLevel: 'Intermediate',
    audience: '拥有太阳能逆变器、电池或热泵，想知道本地Matter控制何时会成为真正选项的智能家居用户',
    primaryTerm: 'matter 太阳能逆变器 热泵 集成',
    targetKeywords: [
      'matter 太阳能',
      'matter 能源管理',
      'matter 太阳能逆变器',
      'home assistant matter 太阳能',
      'matter 热泵',
    ],
    leadAnswerBlock:
      '**仍处早期。Matter从1.4版起就有太阳能、电池和热泵设备类型，但本页调研未能指出任何一款可以买到、并使用这些类型的逆变器、家用电池或供暖热泵。** 太阳能和电池的认证记录只有最早的条目，供暖热泵的条目我们没有找到。',
    quickAnswerTop: {
      zh: {
        question: '现在能用Matter在本地控制我的太阳能逆变器或热泵吗？',
        answer:
          '对多数家庭来说还不能。规范自Matter 1.4起包含太阳能、电池和热泵，自1.3起包含电动汽车充电桩。第三方对Connectivity Standards Alliance认证账本的统计显示有两款认证的太阳能或电池型号，但未给出名称；本页也没有找到能确认使用这些设备类型且可以买到的逆变器、电池或供暖热泵。购买前请核对认证信息和你的控制应用。',
        bullets: [
          '太阳能、电池和热泵随Matter 1.4加入，充电桩随Matter 1.3加入',
          '太阳能和电池的认证记录只有最早的条目，而且有证书不代表产品在你所在地区销售',
          '控制应用也必须支持该设备类型，各平台情况不同',
          '通过CT钳表或厂商本地API做监测，今天无需Matter能源支持即可使用',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: 'Matter为能源硬件定义了什么', anchor: 'what-matter-defines' },
      { label: 'Matter 1.3以来规范的演进', anchor: 'spec-timeline' },
      { label: '逆变器与电池：现状', anchor: 'inverters-batteries' },
      { label: '热泵：现状', anchor: 'heat-pumps' },
      { label: '与纯监测集成的区别', anchor: 'differs-from-monitoring' },
      { label: '购买前要核对什么', anchor: 'check-before-buying' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter从1.4版起包含太阳能、电池和热泵设备类型，但认证硬件很少、控制端支持不一，购买前两者都要核对。' },
      { type: 'plain-terms', content: 'Matter是智能设备与中枢或应用交流的通用语言。如今它有了描述太阳能逆变器、家用电池、热泵和充电桩的词汇。语言里有这个词，并不代表有厂商在卖会说它的设备，也不代表你的应用听得懂。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        items: [
          'Matter在1.3版加入电动汽车充电桩，在1.4版加入太阳能、电池、热泵和热水器',
          '太阳能和电池已有最早的认证条目，但本页未能指出任何使用这些类型、可以买到的逆变器、电池或供暖热泵',
          '支持Matter的热泵温控器或空调，并不等同于Matter热泵设备',
          '支持程度不一：Homey称支持太阳能板、热泵和充电桩，而Home Assistant的Matter文档没有提到太阳能、电池或热泵的处理。不过其源代码中有用于Matter太阳能和电池读数的测试设备，请核对你所用的版本',
          '如果现在就要能用的方案，请用CT钳表或厂商本地API做监测',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'Matter为能源硬件定义了什么',
        content:
          '**Matter的能源设备类型描述产品上报的内容，例如功率、电量和运行状态，以及可以接受的指令。规范中的设备类型是给厂商的模板，并不能证明产品已经存在。**',
        items: [
          '规范涵盖太阳能发电（逆变器、组件阵列以及光储混合系统）、电池储能、热泵、热水器、电动汽车充电桩（EVSE），以及让控制器调整设备用电时间的Device Energy Management功能。',
          '控制端只提供它实现了的功能。认证设备可以加入网络，但应用可能只显示很少甚至不显示能源数据，所以购买前要核实平台。',
          '初期应预期部分实现：产品可能上报读数，但不接受该设备类型允许的全部指令。',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'Matter 1.3以来规范的演进',
        content:
          '**Matter 1.3带来电动汽车充电和能耗上报，1.4加入太阳能、电池、热泵和热水器设备类型，1.5加入电价和电网限制数据，1.6加入Thermostat Suggestions。规范走得比产品快。**',
        items: [
          'Matter 1.3（2024年）：加入电动汽车充电桩和能耗上报。CSA表示太阳能、电池、热泵和热水器设备类型将随后推出。',
          'Matter 1.4（2024年）：加入太阳能、电池、热泵和热水器设备类型，以及Device Energy Management。',
          'Matter 1.5（2025年）：新增电价设备类型，让电力公司发送价格和碳强度数据，并改进智能计量、电网接入与功率限制信息以及充电功能。',
          'Matter 1.6（2026年）：重点是NFC配网、Joint Fabric和Thermostat Suggestions，没有新增逆变器、电池或热泵设备类型。',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: '逆变器与电池：现状',
        content:
          '**MatterCatalog对认证账本的统计显示，Matter 1.4的太阳能和电池认证型号有两款，但没有给出名称，因此本页无法说某款具体逆变器或电池支持它。**',
        items: [
          '该网站自己的产品目录中没有列出任何太阳能逆变器或家用电池。证书记录的是型号通过了测试，并不代表在你的国家有售。',
          '一家Matter能源中枢厂商2025年对博客Matter Smart Home表示，尚未在市场上发现带有这种集成的真实能源产品。',
          'CSA产品数据库中也有Matter能源网关，例如Panasonic的产品。网关既不是逆变器也不是电池。',
          '如果有合适的产品且应用支持，自动化就可能根据发电量和电池状态做出反应，如本地能源管理概览中所述。',
        ],
        callouts: [
          { type: 'warning', text: '请勿以厂商或电网运营方不允许的方式更改并网馈电、充电上限或电池设置。布线和并网工作应由持证电工完成。本文仅为一般信息，不构成电气或法律建议。' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: '热泵：现状',
        content:
          '**认证记录中有很多空调和一些热泵温控器，但本页没有找到可以确认并点名、已作为Matter热泵设备认证的供暖热泵。**',
        items: [
          'MatterCatalog把空调和热泵归为一类，认证型号超过200款，但没有把房间空调和供暖热泵分开。',
          '例如：认证账本将Bosch Climate 2200i登记为房间空调设备类型，而非热泵。',
          'CSA数据库列有Tuya名为Smart Heat Pump的条目，描述为用于热泵系统的智能温控器。温控器控制供暖系统，并不是热泵自身以Matter热泵身份出现。',
          '如果你的热泵只能通过厂商应用或本地API连接，目前这仍是实际可行的途径。',
        ],
        callouts: [
          { type: 'warning', text: '热泵的供暖、制冷剂和市电相关作业必须由合格安装商完成。自动化不得绕过厂商的保护功能，例如除霜、最短运行时间或防冻保护。添加第三方控制前请核对保修条款。' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: '与纯监测集成的区别',
        content:
          '**监测是通过CT钳表或厂商本地API读取用电或发电数据，今天就能用。对逆变器、电池或热泵做Matter控制，则需要认证产品和支持其设备类型的控制端。**',
        items: [
          '我们的阳台光伏Home Assistant指南讲的是监测：把逆变器输出读入Home Assistant。这目前有效，并且仍是实用的选择。',
          '如果有合适的认证产品和支持其设备类型的控制端，Matter可能实现无需厂商专属集成的本地控制。能用到什么程度取决于两者。',
          '在此之前，阳台光伏指南中的监测方案是可靠的起点。请把Matter能源支持看作日后可能的补充。',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: '购买前要核对什么',
        content:
          '**按产品今天能做什么来购买，把Matter能源支持当作经过核实的加分项，而不是承诺。**',
        items: [
          '在CSA产品数据库中查找准确型号，记下证书编号和产品类型。仅有Matter标志并不能说明设备类型。',
          '确认你的控制应用支持该设备类型：阅读当前文档，而不只是看Matter版本号。',
          '向厂商询问哪些读数和指令可通过Matter使用，是否需要固件更新。',
          '询问如果Matter支持不足，产品能否继续通过本地API使用。',
          '请持证电工规划逆变器和电池安装，并按电网运营方或主管部门要求办理登记。',
        ],
        callouts: [
          { type: 'warning', text: '市电布线、逆变器、电池和热泵作业可能导致触电、火灾或设备损坏。请委托持证电工或安装商，并遵守厂商说明和当地法规。本页不构成电气或法律建议。' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Matter现在支持太阳能逆变器吗？', a: '规范支持：太阳能自Matter 1.4起就是一种设备类型。能否买到硬件是另一个问题。第三方账本统计有两款认证的太阳能或电池型号但未给出名称，本页也没有找到可以点名的逆变器。请核对准确型号的证书。' },
          { q: '可以通过Matter在Home Assistant里调节热泵温度吗？', a: '控制供暖的Matter温控器可以像其他温控器一样操作。把热泵本身作为Matter热泵设备来控制是另一回事：本页没有可点名的认证产品，Home Assistant的Matter文档也未描述热泵处理。' },
          { q: '这和阳台光伏的Home Assistant集成指南是一回事吗？', a: '不是。那些指南讲的是把逆变器数据读入Home Assistant做监测，今天就能用。本文讲的是Matter原生能源设备类型，相关认证硬件很少。' },
          { q: '如果我的逆变器没有Matter认证怎么办？', a: '它不会作为Matter能源设备出现。通常用厂商本地API或CT钳表监测来跟踪用电并做简单自动化，请参阅阳台光伏集成指南。' },
          { q: '要获得Matter支持必须换新逆变器吗？', a: '不一定，但别指望固件更新。现有硬件是否获得Matter支持取决于厂商，为这个功能购买前请索取书面说明或等待认证。' },
          { q: '没有太阳能板的电池能用Matter能源支持吗？', a: '按规范可以：电池储能是独立的设备类型。实际需要认证电池和支持该类型的控制端，本页没有找到可点名的电池。' },
          { q: '能把Matter能源数据和本地 LLM自动化结合吗？', a: '如果中枢把逆变器、电池或热泵读数作为普通实体提供，本地 LLM自动化就能像使用其他数据一样使用它们。涉及安全的开关操作应写成固定规则，不要交给模型输出。' },
          { q: '在哪里核对某个产品的Matter认证？', a: '在Connectivity Standards Alliance产品数据库或认证账本中查找准确型号，并查看登记的设备类型。“兼容Matter”之类的宣传语并未说明包含哪些能源功能。' },
          { q: '哪个Matter版本加入了太阳能逆变器和热泵设备类型？', a: 'Connectivity Standards Alliance于2024年发布的Matter 1.4。充电桩随1.3加入。1.5（2025年）和1.6（2026年）增加了电价、电网限制和温控器功能，但没有新增逆变器或热泵类型。' },
          { q: 'Matter 1.6让热泵自动化更容易了吗？', a: '没有直接改变。1.6的Thermostat Suggestions让温控器在执行前，将智能家居生态系统的建议与你的偏好进行权衡，但需要产品实现。' },
          { q: '哪些智能家居平台支持Matter能源设备？', a: '情况不一。Homey宣布通过Matter 1.5认证，支持充电桩、热泵和太阳能板。Home Assistant在能源设备中记录了热水器的增强加热操作。Alexa支持的Matter类别列表中没有太阳能、电池或充电桩。请查看你所用平台的最新列表。' },
          { q: '目前哪些逆变器能与智能电表、热泵和能源管理系统协同？', a: '在Matter之外，这取决于厂商生态及其接口。例如SMA称其家庭能源方案可接入兼容热泵。请向各厂商确认支持哪些电表和热泵，是否提供本地API。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[CSA：Matter 1.3发布说明](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/)与[Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/)（英文）',
          '[CSA：Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/)与[Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)（英文）',
          '[CSA产品数据库](https://csa-iot.org/csa-iot_products/)与[Bosch Climate 2200i账本记录](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog：按版本统计的认证型号](https://mattercatalog.com/blog/matter-versions-explained)、[能源设备](https://mattercatalog.com/blog/matter-energy-management-devices)和[空调与热泵](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps)（第三方，非CSA）',
          '[Matter Smart Home：Matter能源管理](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/)（英文）',
          '[Home Assistant的Matter文档](https://www.home-assistant.io/integrations/matter/)、[Alexa的Matter类别](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html)和[Matter Alpha关于Homey的报道](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar)（英文）',
          '[Home Assistant源代码中的Matter测试设备](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution（英文）](https://www.sma.de/en/sma-home-energy-solution)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[本地智能家居能源管理](/zh/smart-home/local-smart-home-energy-management-2027) — 本文所细化的概览文章',
          '[Matter 1.6解读：新变化](/zh/smart-home/matter-1-6-explained) — 更广泛的规范更新',
          '[Matter与本地控制：不依赖互联网的智能家居](/zh/smart-home/matter-local-control-guide) — 本地配对基础',
          '[阳台光伏微型逆变器推荐](/zh/balcony-solar/best-balcony-solar-microinverters) — 今天就能用的现行逆变器硬件选择',
          '[Home Assistant + 阳台光伏，无需云端](/zh/balcony-solar/home-assistant-balcony-solar-no-cloud) — 今天就能用的纯监测集成路径',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-es.webp',
    title: 'Matter para solar y bombas de calor: aún es pronto (2026)',
    seoTitle: 'Matter solar y bombas de calor: todavía incipiente (2026)',
    intro:
      'La especificación Matter tiene tipos de dispositivo para energía solar, baterías domésticas y bombas de calor desde la versión 1.4; los cargadores de vehículos eléctricos llegaron una versión antes, con la 1.3. Comprar hardware que los use es otra cosa: para solar y baterías, los registros de certificación solo muestran las primeras entradas y la compatibilidad de las aplicaciones es desigual. Este artículo explica qué define la especificación, qué muestran los registros, qué comprobar antes de comprar y en qué se diferencia del simple monitoreo, que funciona sin estos tipos de dispositivo.',
    metaDescription:
      'Matter tiene tipos para solar y bombas de calor desde la 1.4, pero el hardware certificado escasea y el soporte es desigual. Qué mirar antes de comprar.',
    twitterDescription:
      'Matter tiene tipos para solar y bombas de calor, pero el hardware certificado escasea y el soporte es desigual. Qué comprobar antes de comprar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Propietarios de hogar inteligente con inversor solar, batería o bomba de calor que quieren saber cuándo el control local Matter será una opción real',
    primaryTerm: 'matter inversor solar bomba de calor integracion',
    targetKeywords: [
      'matter solar',
      'matter gestion de energia',
      'matter inversor solar',
      'home assistant matter inversor solar',
      'matter bomba de calor',
    ],
    leadAnswerBlock:
      '**Aún es pronto. Matter tiene tipos para solar, baterías y bombas de calor desde la 1.4, pero no pudimos nombrar ningún equipo comprable con ellos.** Para solar y baterías hay solo primeras entradas; no encontramos ninguna de bomba de calor de calefacción.',
    quickAnswerTop: {
      es: {
        question: '¿Puedo controlar hoy en local con Matter mi inversor solar o mi bomba de calor?',
        answer:
          'En la mayoría de hogares, todavía no. La especificación incluye solar, baterías y bombas de calor desde Matter 1.4, y cargadores de vehículo eléctrico desde la 1.3. Un recuento de terceros del registro de certificación de la Connectivity Standards Alliance cuenta dos modelos solares o de batería certificados sin nombrarlos, y esta página no encontró ningún inversor, batería o bomba de calor de calefacción que pueda señalar como comprable con estos tipos. Comprueba el certificado y tu aplicación de control antes de comprar.',
        bullets: [
          'Solar, batería y bomba de calor llegaron con Matter 1.4; los cargadores, con Matter 1.3',
          'Para solar y baterías hay solo primeras entradas, y un certificado no significa que el producto se venda donde vives',
          'Tu aplicación de control también debe admitir el tipo de dispositivo; las plataformas difieren',
          'El monitoreo con pinza amperimétrica o API local del fabricante funciona hoy sin soporte energético Matter',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Qué define Matter para el hardware energético', anchor: 'what-matter-defines' },
      { label: 'Cómo ha avanzado la especificación desde Matter 1.3', anchor: 'spec-timeline' },
      { label: 'Inversores y baterías: la situación', anchor: 'inverters-batteries' },
      { label: 'Bombas de calor: la situación', anchor: 'heat-pumps' },
      { label: 'Diferencia con las integraciones de solo monitoreo', anchor: 'differs-from-monitoring' },
      { label: 'Qué comprobar antes de comprar', anchor: 'check-before-buying' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter tiene tipos para solar, baterías y bombas de calor desde la versión 1.4, pero el hardware certificado escasea y el soporte es desigual: comprueba ambas cosas antes de comprar.' },
      { type: 'plain-terms', content: 'Matter es un idioma común con el que los dispositivos inteligentes hablan con un hub o una aplicación. Ya tiene palabras para inversores solares, baterías, bombas de calor y cargadores de coche. Que exista la palabra no significa que un fabricante venda un aparato que la hable ni que tu aplicación la entienda.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Matter añadió los cargadores de vehículo eléctrico en la versión 1.3, y solar, baterías, bombas de calor y calentadores de agua en la 1.4',
          'Para solar y baterías, los registros muestran las primeras entradas, pero esta página no pudo nombrar ningún inversor, batería o bomba de calor de calefacción comprable con estos tipos',
          'Un termostato de bomba de calor o un aire acondicionado con Matter no es lo mismo que una bomba de calor Matter',
          'El soporte es desigual: Homey declara soporte para paneles solares, bombas de calor y cargadores, mientras la documentación Matter de Home Assistant no menciona nada de solar, batería o bomba de calor. Su código fuente sí incluye dispositivos de prueba para lecturas solares y de batería Matter, así que revisa tu versión',
          'Si quieres algo que funcione ahora, usa monitoreo con pinza amperimétrica o API local del fabricante',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'Qué define Matter para el hardware energético',
        content:
          '**Los tipos de dispositivo energético de Matter describen lo que un producto informa, como potencia, energía y estado de funcionamiento, y qué órdenes puede aceptar. Un tipo en la especificación es una plantilla para fabricantes, no una prueba de que exista el producto.**',
        items: [
          'La especificación cubre energía solar (inversores, campos de paneles y sistemas híbridos solar y batería), almacenamiento en batería, bombas de calor, calentadores de agua, cargadores de vehículo eléctrico (EVSE) y una función Device Energy Management que permite a un controlador ajustar cuándo consume un aparato.',
          'Un controlador solo ofrece lo que ha implementado. Un aparato certificado puede añadirse a la red aunque una aplicación muestre pocos o ningún dato de energía; revisa la plataforma antes de comprar.',
          'Espera implementaciones parciales al principio: un producto puede informar lecturas sin aceptar todas las órdenes que permite el tipo.',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'Cómo ha avanzado la especificación desde Matter 1.3',
        content:
          '**Matter 1.3 trajo la recarga de vehículos y la información de energía, la 1.4 los tipos solar, batería, bomba de calor y calentador de agua, la 1.5 datos de tarifas y límites de red y la 1.6 Thermostat Suggestions. La especificación va más rápido que los productos.**',
        items: [
          'Matter 1.3 (2024): añadió los cargadores de vehículo eléctrico y la información de energía. La CSA anunció que después llegarían los tipos solar, batería, bomba de calor y calentador de agua.',
          'Matter 1.4 (2024): añadió los tipos solar, batería, bomba de calor y calentador de agua, además de Device Energy Management.',
          'Matter 1.5 (2025): añadió un tipo de tarifa eléctrica para que las compañías envíen precios e intensidad de carbono, mejor medición inteligente, límites de conexión y potencia y mejoras en la recarga de vehículos.',
          'Matter 1.6 (2026): puesta en marcha por NFC, Joint Fabric y Thermostat Suggestions. No añade ningún tipo nuevo de inversor, batería o bomba de calor.',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: 'Inversores y baterías: la situación',
        content:
          '**Un recuento del registro de certificación hecho por MatterCatalog cuenta dos modelos solares y de batería certificados en Matter 1.4 sin nombrar ninguno, así que esta página no puede afirmar que un inversor o batería concreto lo admita.**',
        items: [
          'El mismo sitio no incluye ningún inversor solar ni batería doméstica en su propio catálogo. Un certificado indica que un modelo superó las pruebas, no que se venda en tu país.',
          'Un proveedor de un hub energético Matter dijo en 2025 al blog Matter Smart Home que aún no había encontrado en el mercado productos energéticos reales con esta integración.',
          'La base de productos de la CSA muestra también pasarelas de energía Matter, por ejemplo de Panasonic. Una pasarela no es un inversor ni una batería.',
          'Con un producto adecuado y una aplicación que lo admita, las automatizaciones podrían reaccionar a la generación y al estado de la batería, como en el resumen de gestión local de energía.',
        ],
        callouts: [
          { type: 'warning', text: 'No cambies el vertido a la red, los límites de carga ni los ajustes de la batería de forma no permitida por el fabricante o la distribuidora. El cableado y la conexión a la red son trabajo de un electricista cualificado. Este artículo es información general, no asesoramiento eléctrico ni legal.' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: 'Bombas de calor: la situación',
        content:
          '**Los registros contienen muchos aires acondicionados y algunos termostatos para bombas de calor, pero esta página no encontró ninguna bomba de calor de calefacción que pueda señalar como certificada como dispositivo bomba de calor Matter.**',
        items: [
          'MatterCatalog agrupa aires acondicionados y bombas de calor en una categoría con más de 200 modelos certificados, que no separa los aparatos de habitación de las bombas de calor de calefacción.',
          'Ejemplo: el registro de certificación anota el Bosch Climate 2200i como aire acondicionado de habitación, no como bomba de calor.',
          'La base de la CSA incluye entradas Smart Heat Pump de Tuya, descritas como termostatos inteligentes para sistemas con bomba de calor. Un termostato controla la calefacción; no es la bomba de calor presentándose como bomba de calor Matter.',
          'Si tu bomba de calor solo se conecta con la aplicación del fabricante o una API local, esa sigue siendo por ahora la vía práctica.',
        ],
        callouts: [
          { type: 'warning', text: 'Los trabajos en la calefacción, el refrigerante y la red eléctrica de una bomba de calor deben hacerlos instaladores cualificados. Las automatizaciones no deben anular las protecciones del fabricante, como el desescarche, los tiempos mínimos de funcionamiento o la protección antihielo. Revisa la garantía antes de añadir un control de terceros.' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: 'Diferencia con las integraciones de solo monitoreo',
        content:
          '**El monitoreo lee datos de consumo o generación con una pinza amperimétrica o una API local del fabricante y funciona hoy. El control Matter de un inversor, batería o bomba de calor depende de un producto certificado y de un controlador que admita su tipo.**',
        items: [
          'Nuestra guía de Home Assistant para solar de balcón trata el monitoreo: lee la salida del inversor en Home Assistant. Eso funciona ahora y sigue siendo la opción práctica.',
          'Con un producto certificado adecuado y un controlador que admita su tipo, Matter podría aportar control local sin una integración propia del fabricante. Cuánto obtengas depende de ambos.',
          'Hasta entonces, el enfoque de monitoreo de las guías de solar de balcón es el punto de partida fiable. Considera el soporte energético Matter como un posible añadido posterior.',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: 'Qué comprobar antes de comprar',
        content:
          '**Compra por lo que el producto hace hoy y trata el soporte energético Matter como un extra verificado, no como una promesa.**',
        items: [
          'Busca el modelo exacto en la base de productos de la CSA y anota el identificador del certificado y el tipo de producto. Un logotipo Matter por sí solo no indica el tipo de dispositivo.',
          'Confirma que tu aplicación admite ese tipo: lee su documentación actual, no solo el número de versión de Matter.',
          'Pregunta al fabricante qué lecturas y órdenes funcionan por Matter y si hace falta actualizar el firmware.',
          'Pregunta si el producto sigue siendo utilizable con una API local si el soporte Matter no basta.',
          'Encarga el diseño del inversor y la batería a un electricista cualificado y registra la instalación donde lo exijan la distribuidora o las autoridades.',
        ],
        callouts: [
          { type: 'warning', text: 'Los trabajos en cableado de red, inversores, baterías y bombas de calor pueden causar descargas, incendios o daños. Recurre a un electricista o instalador cualificado y sigue las instrucciones del fabricante y la normativa local. Esta página no es asesoramiento eléctrico ni legal.' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Matter admite hoy inversores solares?', a: 'La especificación sí: la energía solar es un tipo de dispositivo desde Matter 1.4. Que haya hardware comprable es otra cuestión. Un recuento de terceros del registro cuenta dos modelos solares o de batería certificados sin nombrarlos, y esta página no encontró ningún inversor que pueda nombrar. Comprueba el certificado del modelo exacto.' },
          { q: '¿Puedo controlar la temperatura de mi bomba de calor desde Home Assistant con Matter?', a: 'Un termostato Matter que gobierne tu calefacción se controla como cualquier otro. Controlar la propia bomba de calor como bomba de calor Matter es otra cosa: esta página no encontró ningún producto certificado que citar, y la documentación Matter de Home Assistant no describe ninguna gestión de bombas de calor.' },
          { q: '¿Es lo mismo que las guías de integración de solar de balcón con Home Assistant?', a: 'No. Esas guías tratan de leer datos del inversor en Home Assistant para monitoreo, algo que funciona hoy. Este artículo trata los tipos de dispositivo energético de Matter, para los que el hardware certificado escasea.' },
          { q: '¿Qué pasa si mi inversor no está certificado Matter?', a: 'No aparecerá como dispositivo energético Matter. El monitoreo con una API local del fabricante o una pinza amperimétrica es la vía habitual para seguir el consumo y automatizar lo básico; consulta las guías de integración de solar de balcón.' },
          { q: '¿Necesito un inversor nuevo para tener Matter?', a: 'No necesariamente, pero no cuentes con una actualización. Que un equipo existente reciba Matter depende del fabricante: pide una respuesta por escrito o espera un certificado antes de comprar por esta función.' },
          { q: '¿Funciona el soporte energético Matter con una batería sin paneles solares?', a: 'En la especificación sí: el almacenamiento en batería es un tipo propio. En la práctica hace falta una batería certificada y un controlador compatible, y esta página no encontró ninguna batería que pueda nombrar.' },
          { q: '¿Puede una automatización combinar datos de energía Matter con un LLM local?', a: 'Si tu hub expone las lecturas del inversor, la batería o la bomba de calor como entidades normales, una automatización con LLM local puede usarlas como cualquier otro dato. Deja las conmutaciones relevantes para la seguridad en reglas fijas, no en la salida de un modelo.' },
          { q: '¿Dónde compruebo la certificación Matter de un producto concreto?', a: 'Busca el modelo exacto en la base de productos de la Connectivity Standards Alliance o en el registro de certificación y lee el tipo de dispositivo anotado. Textos como compatible con Matter no dicen qué funciones de energía incluye.' },
          { q: '¿Qué versión de Matter añadió los inversores solares y las bombas de calor?', a: 'Matter 1.4, publicada en 2024 por la Connectivity Standards Alliance. Los cargadores de vehículo eléctrico llegaron con Matter 1.3. Matter 1.5 (2025) y 1.6 (2026) añadieron tarifas, límites de red y funciones de termostato, sin ningún tipo nuevo de inversor o bomba de calor.' },
          { q: '¿Matter 1.6 facilita automatizar bombas de calor?', a: 'No directamente. Matter 1.6 añade Thermostat Suggestions, que permite a un termostato sopesar las sugerencias de un ecosistema domótico frente a tus preferencias antes de actuar, y un producto tiene que implementarlo.' },
          { q: '¿Qué plataformas admiten dispositivos de energía Matter?', a: 'Varía. Homey anunció la certificación Matter 1.5 con soporte para cargadores, bombas de calor y paneles solares. Home Assistant documenta una acción de refuerzo para calentadores de agua entre los dispositivos de energía. La lista de categorías Matter de Alexa no menciona solar, batería ni cargador. Consulta la lista actual de tu plataforma.' },
          { q: '¿Qué inversores se integran hoy con contadores inteligentes, bombas de calor y sistemas de gestión de energía?', a: 'Fuera de Matter depende del ecosistema del fabricante y sus interfaces. SMA afirma, por ejemplo, que integra bombas de calor compatibles en su solución energética. Pregunta a cada fabricante qué contadores y bombas admite y si hay API local.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[CSA: anuncio de Matter 1.3](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/) y [Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/) (en inglés)',
          '[CSA: Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) y [Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) (en inglés)',
          '[Base de productos de la CSA](https://csa-iot.org/csa-iot_products/) y [ficha del registro del Bosch Climate 2200i](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog: modelos certificados por versión](https://mattercatalog.com/blog/matter-versions-explained), [dispositivos de energía](https://mattercatalog.com/blog/matter-energy-management-devices) y [aires acondicionados y bombas de calor](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps) (terceros, no la CSA)',
          '[Matter Smart Home: gestión de energía con Matter](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/) (en inglés)',
          '[Documentación Matter de Home Assistant](https://www.home-assistant.io/integrations/matter/), [categorías Matter de Alexa](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html) y [Matter Alpha sobre Homey](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar) (en inglés)',
          '[Dispositivos de prueba Matter en el código de Home Assistant](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution](https://www.sma.de/es/sma-home-energy-solution)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Gestión local de energía en el hogar inteligente](/es/smart-home/local-smart-home-energy-management-2027) — el resumen en el que se enfoca este artículo',
          '[Matter 1.6 explicado: novedades](/es/smart-home/matter-1-6-explained) — la actualización de especificación más amplia',
          '[Matter y control local: un hogar inteligente independiente de internet](/es/smart-home/matter-local-control-guide) — fundamentos de emparejamiento local',
          '[Mejores microinversores solares de balcón](/es/balcony-solar/best-balcony-solar-microinverters) — elecciones de hardware de inversor actual que funcionan hoy',
          '[Home Assistant + solar de balcón, sin nube](/es/balcony-solar/home-assistant-balcony-solar-no-cloud) — el camino de integración de solo monitoreo que funciona hoy',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-pt.webp',
    title: 'Matter para solar e bomba de calor: ainda é cedo (2026)',
    seoTitle: 'Matter solar e bombas de calor: ainda no começo (2026)',
    intro:
      'A especificação Matter tem tipos de dispositivo para energia solar, baterias domésticas e bombas de calor desde a versão 1.4; os carregadores de veículos elétricos chegaram uma versão antes, na 1.3. Comprar hardware que os use é outra história: para solar e baterias, os registros de certificação mostram apenas as primeiras entradas e o suporte dos aplicativos é desigual. Este artigo explica o que a especificação define, o que os registros mostram, o que verificar antes de comprar e a diferença para o simples monitoramento, que funciona sem esses tipos de dispositivo.',
    metaDescription:
      'O Matter tem tipos para solar e bomba de calor desde a 1.4, mas o hardware certificado é raro e o suporte é desigual. Veja o que checar antes de comprar.',
    twitterDescription:
      'O Matter tem tipos para solar e bomba de calor, mas o hardware certificado é raro e o suporte é desigual. O que verificar antes de comprar.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Donos de casa inteligente com inversor solar, bateria ou bomba de calor que querem saber quando o controle local Matter será uma opção real',
    primaryTerm: 'matter inversor solar bomba de calor integracao',
    targetKeywords: [
      'matter solar',
      'matter gerenciamento de energia',
      'matter inversor solar',
      'home assistant matter inversor solar',
      'matter bomba de calor',
    ],
    leadAnswerBlock:
      '**Ainda é cedo. O Matter tem tipos para solar, baterias e bombas de calor desde a 1.4, mas não conseguimos citar nenhum equipamento à venda com eles.** Para solar e baterias há apenas primeiras entradas; nenhuma para bomba de calor de aquecimento.',
    quickAnswerTop: {
      pt: {
        question: 'Posso controlar hoje localmente, com Matter, meu inversor solar ou minha bomba de calor?',
        answer:
          'Na maioria das casas, ainda não. A especificação inclui solar, baterias e bombas de calor desde o Matter 1.4, e carregadores de veículos elétricos desde a 1.3. Uma contagem de terceiros do registro de certificação da Connectivity Standards Alliance aponta dois modelos solares ou de bateria certificados sem nomeá-los, e esta página não encontrou nenhum inversor, bateria ou bomba de calor de aquecimento que possa indicar como à venda com esses tipos. Confira o certificado e o seu aplicativo de controle antes de comprar.',
        bullets: [
          'Solar, bateria e bomba de calor chegaram no Matter 1.4; os carregadores, no Matter 1.3',
          'Para solar e baterias há apenas as primeiras entradas, e um certificado não significa que o produto é vendido onde você mora',
          'Seu aplicativo de controle também precisa suportar o tipo de dispositivo; as plataformas variam',
          'O monitoramento com alicate amperímetro ou API local do fabricante funciona hoje sem suporte de energia Matter',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'O que o Matter define para o hardware energético', anchor: 'what-matter-defines' },
      { label: 'Como a especificação evoluiu desde o Matter 1.3', anchor: 'spec-timeline' },
      { label: 'Inversores e baterias: a situação', anchor: 'inverters-batteries' },
      { label: 'Bombas de calor: a situação', anchor: 'heat-pumps' },
      { label: 'Diferença para integrações apenas de monitoramento', anchor: 'differs-from-monitoring' },
      { label: 'O que verificar antes de comprar', anchor: 'check-before-buying' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'O Matter tem tipos para solar, baterias e bombas de calor desde a versão 1.4, mas o hardware certificado é raro e o suporte é desigual: verifique os dois antes de comprar.' },
      { type: 'plain-terms', content: 'Matter é um idioma comum que os dispositivos inteligentes usam para falar com um hub ou aplicativo. Agora ele tem palavras para inversores solares, baterias, bombas de calor e carregadores de carro. Existir a palavra não significa que um fabricante venda um aparelho que a fale, nem que seu aplicativo a entenda.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'O Matter adicionou os carregadores de veículos elétricos na versão 1.3, e solar, baterias, bombas de calor e aquecedores de água na 1.4',
          'Para solar e baterias, os registros mostram as primeiras entradas, mas esta página não conseguiu citar nenhum inversor, bateria ou bomba de calor de aquecimento à venda com esses tipos',
          'Um termostato de bomba de calor ou um ar-condicionado com Matter não é o mesmo que uma bomba de calor Matter',
          'O suporte é desigual: a Homey declara suporte a painéis solares, bombas de calor e carregadores, enquanto a documentação Matter do Home Assistant não cita nada de solar, bateria ou bomba de calor. Já o código-fonte inclui dispositivos de teste para leituras solares e de bateria Matter; confira a sua versão',
          'Se quer algo que funcione agora, use monitoramento com alicate amperímetro ou API local do fabricante',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'O que o Matter define para o hardware energético',
        content:
          '**Os tipos de dispositivo de energia do Matter descrevem o que um produto informa, como potência, energia e estado de operação, e quais comandos pode aceitar. Um tipo na especificação é um modelo para fabricantes, não prova de que o produto existe.**',
        items: [
          'A especificação cobre energia solar (inversores, conjuntos de painéis e sistemas híbridos solar e bateria), armazenamento em bateria, bombas de calor, aquecedores de água, carregadores de veículos elétricos (EVSE) e uma função Device Energy Management que permite a um controlador ajustar quando um aparelho consome.',
          'Um controlador só oferece o que implementou. Um aparelho certificado pode entrar na rede enquanto um aplicativo mostra poucos ou nenhum dado de energia; verifique a plataforma antes de comprar.',
          'Espere implementações parciais no início: um produto pode informar leituras sem aceitar todos os comandos que o tipo permite.',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'Como a especificação evoluiu desde o Matter 1.3',
        content:
          '**O Matter 1.3 trouxe a recarga de veículos e o relatório de energia, o 1.4 os tipos solar, bateria, bomba de calor e aquecedor de água, o 1.5 dados de tarifa e limites da rede e o 1.6 Thermostat Suggestions. A especificação anda mais rápido que os produtos.**',
        items: [
          'Matter 1.3 (2024): adicionou carregadores de veículos elétricos e relatório de energia. A CSA anunciou que depois viriam os tipos solar, bateria, bomba de calor e aquecedor de água.',
          'Matter 1.4 (2024): adicionou os tipos solar, bateria, bomba de calor e aquecedor de água, além do Device Energy Management.',
          'Matter 1.5 (2025): adicionou um tipo de tarifa de energia elétrica para que as distribuidoras enviem preços e intensidade de carbono, medição inteligente melhor, limites de conexão e potência e melhorias na recarga de veículos.',
          'Matter 1.6 (2026): foco em comissionamento por NFC, Joint Fabric e Thermostat Suggestions. Não traz tipo novo de inversor, bateria ou bomba de calor.',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: 'Inversores e baterias: a situação',
        content:
          '**Uma contagem do registro de certificação feita pelo MatterCatalog aponta dois modelos solares e de bateria certificados em Matter 1.4 sem nomear nenhum, então esta página não pode afirmar que um inversor ou bateria específico tenha suporte.**',
        items: [
          'O mesmo site não lista nenhum inversor solar nem bateria doméstica em seu próprio catálogo. Um certificado registra que um modelo passou nos testes, não que ele é vendido no seu país.',
          'Um fornecedor de hub de energia Matter disse em 2025 ao blog Matter Smart Home que ainda não havia encontrado no mercado produtos de energia reais com essa integração.',
          'A base de produtos da CSA também mostra gateways de energia Matter, por exemplo da Panasonic. Um gateway não é inversor nem bateria.',
          'Com um produto adequado e um aplicativo que o suporte, automações poderiam reagir à geração e ao estado da bateria, como na visão geral sobre gestão local de energia.',
        ],
        callouts: [
          { type: 'warning', text: 'Não altere a injeção na rede, os limites de carga ou os ajustes da bateria de forma não permitida pelo fabricante ou pela distribuidora. Fiação e conexão à rede são trabalho de eletricista qualificado. Este artigo é informação geral, não orientação elétrica nem jurídica.' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: 'Bombas de calor: a situação',
        content:
          '**Os registros contêm muitos ares-condicionados e alguns termostatos para bombas de calor, mas esta página não encontrou nenhuma bomba de calor de aquecimento que possa indicar como certificada como dispositivo bomba de calor Matter.**',
        items: [
          'O MatterCatalog agrupa ares-condicionados e bombas de calor em uma categoria com mais de 200 modelos certificados, sem separar aparelhos de ambiente de bombas de calor de aquecimento.',
          'Exemplo: o registro de certificação anota o Bosch Climate 2200i como ar-condicionado de ambiente, não como bomba de calor.',
          'A base da CSA lista entradas Smart Heat Pump da Tuya, descritas como termostatos inteligentes para sistemas com bomba de calor. Um termostato controla o aquecimento; não é a bomba de calor se apresentando como bomba de calor Matter.',
          'Se sua bomba de calor só se conecta pelo aplicativo do fabricante ou por uma API local, esse continua sendo o caminho prático por enquanto.',
        ],
        callouts: [
          { type: 'warning', text: 'Serviços no aquecimento, no fluido refrigerante e na rede elétrica de uma bomba de calor devem ser feitos por instalador qualificado. Automações não devem sobrepor as proteções do fabricante, como degelo, tempos mínimos de funcionamento ou proteção contra congelamento. Confira a garantia antes de adicionar controle de terceiros.' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: 'Diferença para integrações apenas de monitoramento',
        content:
          '**O monitoramento lê dados de consumo ou geração com um alicate amperímetro ou uma API local do fabricante e funciona hoje. O controle Matter de um inversor, bateria ou bomba de calor depende de um produto certificado e de um controlador que suporte o seu tipo.**',
        items: [
          'Nosso guia de Home Assistant para energia solar de varanda trata de monitoramento: lê a saída do inversor no Home Assistant. Isso funciona agora e continua sendo a opção prática.',
          'Com um produto certificado adequado e um controlador que suporte o seu tipo, o Matter poderia trazer controle local sem integração própria do fabricante. O quanto você terá depende dos dois.',
          'Até lá, a abordagem de monitoramento dos guias de energia solar de varanda é o ponto de partida confiável. Trate o suporte de energia Matter como um possível acréscimo futuro.',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: 'O que verificar antes de comprar',
        content:
          '**Compre pelo que o produto faz hoje e trate o suporte de energia Matter como um bônus verificado, não como promessa.**',
        items: [
          'Procure o modelo exato na base de produtos da CSA e anote o ID do certificado e o tipo de produto. Só o logotipo Matter não informa o tipo de dispositivo.',
          'Confirme que seu aplicativo suporta esse tipo: leia a documentação atual, não apenas o número da versão Matter.',
          'Pergunte ao fabricante quais leituras e comandos funcionam via Matter e se é preciso atualizar o firmware.',
          'Pergunte se o produto continua utilizável por uma API local caso o suporte Matter não baste.',
          'Peça a um eletricista qualificado que projete inversor e bateria e registre o sistema onde a distribuidora ou as autoridades exigirem.',
        ],
        callouts: [
          { type: 'warning', text: 'Serviços em fiação da rede, inversores, baterias e bombas de calor podem causar choque, incêndio ou danos. Contrate eletricista ou instalador qualificado e siga as instruções do fabricante e as normas locais. Esta página não é orientação elétrica nem jurídica.' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O Matter suporta inversores solares hoje?', a: 'A especificação, sim: energia solar é um tipo de dispositivo desde o Matter 1.4. Ter hardware à venda é outra questão. Uma contagem de terceiros do registro aponta dois modelos solares ou de bateria certificados sem nomeá-los, e esta página não encontrou nenhum inversor que possa citar. Confira o certificado do modelo exato.' },
          { q: 'Posso controlar a temperatura da minha bomba de calor pelo Home Assistant via Matter?', a: 'Um termostato Matter que comande seu aquecimento é controlado como qualquer outro. Controlar a própria bomba de calor como bomba de calor Matter é diferente: esta página não encontrou produto certificado para citar, e a documentação Matter do Home Assistant não descreve recursos para bombas de calor.' },
          { q: 'É o mesmo que os guias de integração de energia solar de varanda com o Home Assistant?', a: 'Não. Esses guias tratam de ler dados do inversor no Home Assistant para monitoramento, o que funciona hoje. Este artigo trata dos tipos de dispositivo de energia do Matter, para os quais o hardware certificado é raro.' },
          { q: 'O que acontece se meu inversor não for certificado Matter?', a: 'Ele não aparecerá como dispositivo de energia Matter. O monitoramento por API local do fabricante ou alicate amperímetro é o caminho usual para acompanhar o consumo e automatizar o básico; veja os guias de integração de energia solar de varanda.' },
          { q: 'Preciso de um inversor novo para ter Matter?', a: 'Não necessariamente, mas não conte com atualização. Se um equipamento existente receberá Matter depende do fabricante: peça resposta por escrito ou espere um certificado antes de comprar por essa função.' },
          { q: 'O suporte de energia Matter funciona com bateria sem painéis solares?', a: 'Na especificação, sim: armazenamento em bateria é um tipo próprio. Na prática, é preciso uma bateria certificada e um controlador compatível, e esta página não encontrou nenhuma bateria que possa citar.' },
          { q: 'Uma automação pode combinar dados de energia Matter com um LLM local?', a: 'Se o seu hub expõe as leituras do inversor, da bateria ou da bomba de calor como entidades comuns, uma automação com LLM local pode usá-las como qualquer outro dado. Deixe comutações ligadas à segurança em regras fixas, não na saída de um modelo.' },
          { q: 'Onde verifico a certificação Matter de um produto específico?', a: 'Procure o modelo exato na base de produtos da Connectivity Standards Alliance ou no registro de certificação e leia o tipo de dispositivo anotado. Textos como compatível com Matter não dizem quais funções de energia estão incluídas.' },
          { q: 'Qual versão do Matter adicionou inversores solares e bombas de calor?', a: 'O Matter 1.4, lançado em 2024 pela Connectivity Standards Alliance. Os carregadores de veículos elétricos vieram no Matter 1.3. O Matter 1.5 (2025) e o 1.6 (2026) adicionaram tarifas, limites da rede e funções de termostato, sem tipo novo de inversor ou bomba de calor.' },
          { q: 'O Matter 1.6 facilita a automação de bombas de calor?', a: 'Não diretamente. O Matter 1.6 traz Thermostat Suggestions, que permite a um termostato pesar sugestões de um ecossistema de casa inteligente contra suas preferências antes de agir, e um produto precisa implementar isso.' },
          { q: 'Quais plataformas suportam dispositivos de energia Matter?', a: 'Varia. A Homey anunciou certificação Matter 1.5 com suporte a carregadores, bombas de calor e painéis solares. O Home Assistant documenta uma ação de reforço para aquecedores de água entre os dispositivos de energia. A lista de categorias Matter da Alexa não cita solar, bateria nem carregador. Consulte a lista atual da sua plataforma.' },
          { q: 'Quais inversores se integram hoje a medidores inteligentes, bombas de calor e sistemas de gestão de energia?', a: 'Fora do Matter, depende do ecossistema do fabricante e das interfaces dele. A SMA afirma, por exemplo, integrar bombas de calor compatíveis à sua solução de energia. Pergunte a cada fabricante quais medidores e bombas são suportados e se há API local.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[CSA: anúncio do Matter 1.3](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/) e [Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/) (em inglês)',
          '[CSA: Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) e [Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) (em inglês)',
          '[Base de produtos da CSA](https://csa-iot.org/csa-iot_products/) e [registro do Bosch Climate 2200i](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog: modelos certificados por versão](https://mattercatalog.com/blog/matter-versions-explained), [dispositivos de energia](https://mattercatalog.com/blog/matter-energy-management-devices) e [ares-condicionados e bombas de calor](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps) (terceiros, não a CSA)',
          '[Matter Smart Home: gestão de energia com Matter](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/) (em inglês)',
          '[Documentação Matter do Home Assistant](https://www.home-assistant.io/integrations/matter/), [categorias Matter da Alexa](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html) e [Matter Alpha sobre a Homey](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar) (em inglês)',
          '[Dispositivos de teste Matter no código do Home Assistant](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution (em inglês)](https://www.sma.de/en/sma-home-energy-solution)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Gestão local de energia na casa inteligente](/pt/smart-home/local-smart-home-energy-management-2027) — a visão geral que este artigo detalha',
          '[Matter 1.6 explicado: novidades](/pt/smart-home/matter-1-6-explained) — a atualização de especificação mais ampla',
          '[Matter e controle local: uma casa inteligente independente de internet](/pt/smart-home/matter-local-control-guide) — fundamentos de pareamento local',
          '[Melhores microinversores solares de varanda](/pt/balcony-solar/best-balcony-solar-microinverters) — escolhas de hardware de inversor atual que funcionam hoje',
          '[Home Assistant + energia solar de varanda, sem nuvem](/pt/balcony-solar/home-assistant-balcony-solar-no-cloud) — o caminho de integração apenas de monitoramento que funciona hoje',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-ar.webp',
    title: 'دعم Matter للطاقة الشمسية ومضخات الحرارة لا يزال مبكرا (⁨2026⁩)',
    seoTitle: 'دعم Matter للطاقة الشمسية ومضخات الحرارة مبكر (⁨2026⁩)',
    intro:
      'تتضمن مواصفة Matter أنواع أجهزة للطاقة الشمسية وبطاريات المنزل ومضخات الحرارة منذ الإصدار 1.4، أما شواحن السيارات الكهربائية فجاءت قبل ذلك بإصدار، مع 1.3. لكن شراء عتاد يستخدمها أمر آخر: سجلات اعتماد الطاقة الشمسية والبطاريات لا تعرض سوى المدخلات الأولى، ودعم التطبيقات متفاوت. يشرح هذا المقال ما تحدده المواصفة، وما تظهره سجلات الاعتماد، وما ينبغي التحقق منه قبل الشراء، والفرق عن المراقبة فقط التي تعمل دون هذه الأنواع.',
    metaDescription:
      'أنواع أجهزة Matter للطاقة الشمسية ومضخات الحرارة موجودة منذ الإصدار 1.4، لكن العتاد المعتمد نادر والدعم متفاوت. إليك ما يجب فحصه قبل الشراء.',
    twitterDescription:
      'لدى Matter أنواع للطاقة الشمسية ومضخات الحرارة، لكن العتاد المعتمد نادر ودعم التطبيقات متفاوت. تحقق قبل الشراء.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'أصحاب المنازل الذكية الذين لديهم عاكس شمسي أو بطارية أو مضخة حرارة ويريدون معرفة متى يصبح التحكم المحلي عبر Matter خيارًا حقيقيًا',
    primaryTerm: 'matter solar inverter heat pump integration',
    targetKeywords: [
      'matter solar',
      'matter energy management',
      'matter للطاقة الشمسية',
      'home assistant matter solar',
      'matter مضخة حرارة',
    ],
    leadAnswerBlock:
      '**لا يزال الأمر مبكرا. تتضمن Matter أنواعا للطاقة الشمسية والبطاريات ومضخات الحرارة منذ الإصدار 1.4، لكننا لم نتمكن من تسمية أي جهاز يمكن شراؤه بها.** بالنسبة للطاقة الشمسية والبطاريات لا توجد سوى مدخلات أولى، ولم نجد أي مدخل لمضخة حرارة للتدفئة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني اليوم التحكم محليا عبر Matter في العاكس الشمسي أو مضخة الحرارة؟',
        answer:
          'في معظم المنازل ليس بعد. تتضمن المواصفة الطاقة الشمسية والبطاريات ومضخات الحرارة منذ Matter 1.4، وشواحن السيارات منذ 1.3. يحصي تجميع من طرف ثالث لسجل الاعتماد لدى Connectivity Standards Alliance طرازين معتمدين للطاقة الشمسية أو البطاريات دون تسميتهما، ولم تعثر هذه الصفحة على عاكس أو بطارية أو مضخة حرارة للتدفئة يمكن تسميتها على أنها متاحة للشراء بهذه الأنواع. تحقق من الشهادة ومن تطبيق التحكم قبل الشراء.',
        bullets: [
          'أضيفت الطاقة الشمسية والبطارية ومضخة الحرارة مع Matter 1.4، وشواحن السيارات مع Matter 1.3',
          'سجلات الطاقة الشمسية والبطاريات تعرض المدخلات الأولى فقط، والشهادة لا تعني أن المنتج يباع في بلدك',
          'يجب أن يدعم تطبيق التحكم نوع الجهاز أيضا، وتختلف المنصات',
          'المراقبة عبر مشبك تيار أو واجهة محلية من الشركة المصنعة تعمل اليوم دون دعم الطاقة في Matter',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'ما يحدده Matter لعتاد الطاقة', anchor: 'what-matter-defines' },
      { label: 'كيف تطورت المواصفة منذ Matter 1.3', anchor: 'spec-timeline' },
      { label: 'العاكسات والبطاريات: الوضع الحالي', anchor: 'inverters-batteries' },
      { label: 'مضخات الحرارة: الوضع الحالي', anchor: 'heat-pumps' },
      { label: 'الفرق عن تكاملات المراقبة فقط', anchor: 'differs-from-monitoring' },
      { label: 'ما ينبغي التحقق منه قبل الشراء', anchor: 'check-before-buying' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'تتضمن Matter أنواعا للطاقة الشمسية والبطاريات ومضخات الحرارة منذ الإصدار 1.4، لكن العتاد المعتمد نادر ودعم أجهزة التحكم متفاوت، فتحقق من الأمرين قبل الشراء.' },
      { type: 'plain-terms', content: 'Matter لغة مشتركة تتحدث بها الأجهزة الذكية مع الموزع أو التطبيق. صار لديها كلمات للعاكسات الشمسية وبطاريات المنزل ومضخات الحرارة وشواحن السيارات. وجود الكلمة لا يعني أن شركة تبيع جهازا ينطقها، ولا أن تطبيقك يفهمها.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'أضافت Matter شواحن السيارات الكهربائية في الإصدار 1.3، ثم الطاقة الشمسية والبطاريات ومضخات الحرارة وسخانات الماء في 1.4',
          'للطاقة الشمسية والبطاريات مدخلات اعتماد أولى، لكن هذه الصفحة لم تتمكن من تسمية عاكس أو بطارية أو مضخة حرارة للتدفئة متاحة للشراء بهذه الأنواع',
          'منظم حرارة لمضخة أو مكيف يدعم Matter ليس هو نفسه جهاز مضخة حرارة في Matter',
          'الدعم متفاوت: تعلن Homey دعم الألواح الشمسية ومضخات الحرارة والشواحن، بينما لا تذكر وثائق Matter في Home Assistant شيئا عن الطاقة الشمسية أو البطارية أو مضخة الحرارة. لكن شيفرته المصدرية تتضمن أجهزة اختبار لقراءات الطاقة الشمسية والبطارية عبر Matter، فتحقق من إصدارك',
          'إذا أردت حلا يعمل الآن فاستخدم المراقبة عبر مشبك تيار أو واجهة محلية من الشركة المصنعة',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'ما يحدده Matter لعتاد الطاقة',
        content:
          '**تصف أنواع أجهزة الطاقة في Matter ما يبلغ عنه المنتج، مثل القدرة والطاقة وحالة التشغيل، وما قد يقبله من أوامر. نوع الجهاز في المواصفة قالب للشركات المصنعة، وليس دليلا على وجود منتج.**',
        items: [
          'تغطي المواصفة الطاقة الشمسية (العاكسات ومصفوفات الألواح والأنظمة الهجينة للطاقة الشمسية والبطارية) وتخزين البطاريات ومضخات الحرارة وسخانات الماء وشواحن السيارات الكهربائية (EVSE) ووظيفة Device Energy Management التي تتيح لجهاز التحكم ضبط وقت استهلاك الأجهزة للكهرباء.',
          'لا يقدم جهاز التحكم إلا ما نفذه. قد يضاف جهاز معتمد إلى الشبكة بينما يعرض التطبيق قليلا من قراءات الطاقة أو لا شيء، فتحقق من المنصة قبل الشراء.',
          'توقع تنفيذا جزئيا في البداية: قد يبلغ المنتج عن قراءات دون قبول كل الأوامر التي يسمح بها النوع.',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'كيف تطورت المواصفة منذ Matter 1.3',
        content:
          '**جاء Matter 1.3 بشحن السيارات وتقارير الطاقة، و1.4 بأنواع الطاقة الشمسية والبطارية ومضخة الحرارة وسخان الماء، و1.5 ببيانات التعرفة وحدود الشبكة، و1.6 بميزة Thermostat Suggestions. المواصفة تسبق المنتجات.**',
        items: [
          'Matter 1.3 (⁨2024⁩): أضاف شواحن السيارات الكهربائية وتقارير الطاقة. وقالت CSA إن أنواع الطاقة الشمسية والبطارية ومضخة الحرارة وسخان الماء ستتبع.',
          'Matter 1.4 (⁨2024⁩): أضاف أنواع الطاقة الشمسية والبطارية ومضخة الحرارة وسخان الماء، ومعها Device Energy Management.',
          'Matter 1.5 (⁨2025⁩): أضاف نوع تعرفة كهرباء لتمكين شركات الكهرباء من إرسال الأسعار وكثافة الكربون، وحسن القياس الذكي ومشاركة حدود الربط والقدرة وشحن السيارات.',
          'Matter 1.6 (⁨2026⁩): ركز على الإعداد عبر NFC وJoint Fabric وThermostat Suggestions، دون نوع جديد للعاكسات أو البطاريات أو مضخات الحرارة.',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: 'العاكسات والبطاريات: الوضع الحالي',
        content:
          '**يحصي تجميع MatterCatalog لسجل الاعتماد طرازين معتمدين للطاقة الشمسية والبطاريات على Matter 1.4 دون تسمية أي منهما، لذلك لا تستطيع هذه الصفحة القول إن عاكسا أو بطارية بعينها تدعمه.**',
        items: [
          'لا يدرج الموقع نفسه أي عاكس شمسي أو بطارية منزلية في دليل منتجاته. تثبت الشهادة أن الطراز اجتاز الاختبار، لا أنه يباع في بلدك.',
          'قالت شركة تقدم موزع طاقة يعمل بـ Matter لمدونة Matter Smart Home في ⁨2025⁩ إنها لم تعثر بعد في السوق على منتجات طاقة حقيقية بهذا التكامل.',
          'تعرض قاعدة منتجات CSA أيضا بوابات طاقة Matter، من Panasonic مثلا. والبوابة ليست عاكسا ولا بطارية.',
          'عند توفر منتج مناسب وتطبيق يدعمه، يمكن للأتمتة أن تستجيب للتوليد وحالة البطارية، كما في النظرة العامة على إدارة الطاقة المحلية.',
        ],
        callouts: [
          { type: 'warning', text: 'لا تغير التصدير إلى الشبكة أو حدود الشحن أو إعدادات البطارية بطريقة لا تسمح بها الشركة المصنعة أو مشغل الشبكة. أعمال التوصيل والربط بالشبكة من اختصاص كهربائي مؤهل. هذا المقال معلومات عامة وليس استشارة كهربائية أو قانونية.' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: 'مضخات الحرارة: الوضع الحالي',
        content:
          '**تحتوي سجلات الاعتماد على مكيفات كثيرة وبعض منظمات الحرارة لمضخات الحرارة، لكن هذه الصفحة لم تعثر على مضخة حرارة للتدفئة يمكن تسميتها على أنها معتمدة كجهاز مضخة حرارة في Matter.**',
        items: [
          'يجمع MatterCatalog المكيفات ومضخات الحرارة في فئة واحدة تضم أكثر من ⁨200⁩ طراز معتمد، دون فصل مكيفات الغرف عن مضخات التدفئة.',
          'مثال: يسجل سجل الاعتماد Bosch Climate 2200i كنوع مكيف غرفة، لا كمضخة حرارة.',
          'تدرج قاعدة CSA مدخلات باسم Smart Heat Pump من Tuya، موصوفة كمنظمات حرارة ذكية لأنظمة مضخات الحرارة. منظم الحرارة يتحكم في التدفئة، وليس هو المضخة التي تعرف نفسها كمضخة حرارة في Matter.',
          'إذا كانت مضخة الحرارة تتصل فقط عبر تطبيق الشركة أو واجهة محلية، فهذا يبقى الطريق العملي حاليا.',
        ],
        callouts: [
          { type: 'warning', text: 'يجب أن يقوم فني مؤهل بأعمال التدفئة وغاز التبريد والكهرباء في مضخة الحرارة. يجب ألا تتجاوز الأتمتة وظائف الحماية التي وضعتها الشركة المصنعة مثل إذابة الجليد وأدنى مدد التشغيل والحماية من التجمد. راجع شروط الضمان قبل إضافة تحكم من طرف ثالث.' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: 'الفرق عن تكاملات المراقبة فقط',
        content:
          '**تقرأ المراقبة بيانات الاستهلاك أو التوليد عبر مشبك تيار أو واجهة محلية من الشركة المصنعة وتعمل اليوم. أما التحكم عبر Matter في عاكس أو بطارية أو مضخة حرارة فيتطلب منتجا معتمدا وجهاز تحكم يدعم نوعه.**',
        items: [
          'يتناول دليلنا للطاقة الشمسية للشرفة مع Home Assistant المراقبة: قراءة إخراج العاكس في Home Assistant. هذا يعمل الآن ويظل الخيار العملي.',
          'مع منتج معتمد مناسب وجهاز تحكم يدعم نوعه، قد يتيح Matter تحكما محليا دون تكامل خاص بالشركة المصنعة. ومدى ما تحصل عليه يعتمد على الاثنين.',
          'إلى ذلك الحين، تبقى المراقبة في أدلة الطاقة الشمسية للشرفة نقطة البداية الموثوقة. اعتبر دعم الطاقة في Matter إضافة محتملة لاحقا.',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: 'ما ينبغي التحقق منه قبل الشراء',
        content:
          '**اشتر بناء على ما يفعله المنتج اليوم، واعتبر دعم الطاقة في Matter ميزة إضافية تحققت منها لا وعدا.**',
        items: [
          'ابحث عن رقم الطراز الدقيق في قاعدة منتجات CSA ودون رقم الشهادة ونوع المنتج. شعار Matter وحده لا يبين نوع الجهاز.',
          'تأكد أن تطبيق التحكم يدعم هذا النوع بقراءة وثائقه الحالية، لا رقم إصدار Matter وحده.',
          'اسأل الشركة المصنعة عن القراءات والأوامر التي تعمل عبر Matter وهل يلزم تحديث البرنامج الثابت.',
          'اسأل هل يبقى المنتج قابلا للاستخدام عبر واجهة محلية إذا لم يكف دعم Matter.',
          'اطلب من كهربائي مؤهل تخطيط تركيب العاكس والبطارية، وسجل النظام حيث يشترط مشغل الشبكة أو الجهات المختصة.',
        ],
        callouts: [
          { type: 'warning', text: 'قد تسبب أعمال أسلاك الشبكة والعاكسات والبطاريات ومضخات الحرارة صعقا أو حريقا أو أضرارا. استعن بكهربائي أو فني مؤهل واتبع تعليمات الشركة المصنعة واللوائح المحلية. هذه الصفحة ليست استشارة كهربائية أو قانونية.' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل تدعم Matter العاكسات الشمسية اليوم؟', a: 'المواصفة تدعمها: الطاقة الشمسية نوع جهاز منذ Matter 1.4. أما توفر العتاد للشراء فمسألة أخرى. يحصي تجميع من طرف ثالث للسجل طرازين معتمدين للطاقة الشمسية أو البطاريات دون تسميتهما، ولم تعثر هذه الصفحة على عاكس يمكن تسميته. تحقق من شهادة الطراز الدقيق.' },
          { q: 'هل يمكنني ضبط حرارة مضخة الحرارة من Home Assistant عبر Matter؟', a: 'منظم حرارة يدعم Matter ويتحكم في التدفئة يمكن التحكم فيه مثل أي منظم. أما التحكم في المضخة نفسها كمضخة حرارة في Matter فأمر آخر: لا يوجد منتج معتمد تذكره هذه الصفحة، ولا تصف وثائق Matter في Home Assistant أي تعامل مع مضخات الحرارة.' },
          { q: 'هل هذا مثل أدلة تكامل الطاقة الشمسية للشرفة مع Home Assistant؟', a: 'لا. تلك الأدلة تتناول قراءة بيانات العاكس في Home Assistant للمراقبة، وهي تعمل اليوم. أما هذا المقال فيتناول أنواع أجهزة الطاقة في Matter التي يندر عتادها المعتمد.' },
          { q: 'ماذا لو لم يكن العاكس لدي معتمدا من Matter؟', a: 'لن يظهر كجهاز طاقة في Matter. المراقبة عبر واجهة محلية من الشركة أو مشبك تيار هي الطريق المعتاد لتتبع الاستهلاك والأتمتة البسيطة، راجع أدلة التكامل للطاقة الشمسية للشرفة.' },
          { q: 'هل أحتاج إلى عاكس جديد للحصول على دعم Matter؟', a: 'ليس بالضرورة، لكن لا تعول على تحديث. القرار بيد الشركة المصنعة، فاطلب ردا مكتوبا أو انتظر شهادة قبل الشراء من أجل هذه الميزة.' },
          { q: 'هل يعمل دعم الطاقة في Matter مع بطارية دون ألواح شمسية؟', a: 'في المواصفة نعم: تخزين البطاريات نوع مستقل. عمليا يلزم بطارية معتمدة وجهاز تحكم يدعم النوع، ولم تعثر هذه الصفحة على بطارية يمكن تسميتها.' },
          { q: 'هل يمكن للأتمتة دمج بيانات طاقة Matter مع نموذج LLM محلي؟', a: 'إذا عرض الموزع قراءات العاكس أو البطارية أو مضخة الحرارة كعناصر عادية، يستطيع التشغيل الآلي المعتمد على نموذج LLM محلي استخدامها كأي بيانات أخرى. أبق عمليات التبديل المتعلقة بالسلامة في قواعد ثابتة لا في مخرجات النموذج.' },
          { q: 'أين أتحقق من اعتماد Matter لمنتج معين؟', a: 'ابحث عن الطراز الدقيق في قاعدة منتجات Connectivity Standards Alliance أو في سجل الاعتماد واقرأ نوع الجهاز المسجل. عبارات مثل متوافق مع Matter لا تبين ميزات الطاقة المشمولة.' },
          { q: 'أي إصدار من Matter أضاف أنواع العاكسات الشمسية ومضخات الحرارة؟', a: 'إصدار Matter 1.4 الذي نشرته Connectivity Standards Alliance في ⁨2024⁩. وجاءت شواحن السيارات مع 1.3. أضاف 1.5 (⁨2025⁩) و1.6 (⁨2026⁩) وظائف التعرفة وحدود الشبكة ومنظم الحرارة دون نوع جديد للعاكسات أو مضخات الحرارة.' },
          { q: 'هل يسهل Matter 1.6 أتمتة مضخات الحرارة؟', a: 'ليس مباشرة. تتيح Thermostat Suggestions في 1.6 لمنظم الحرارة موازنة اقتراحات منظومة المنزل الذكي مع تفضيلاتك قبل التنفيذ، ويجب أن ينفذها المنتج.' },
          { q: 'ما منصات المنزل الذكي التي تدعم أجهزة طاقة Matter؟', a: 'يختلف الأمر. أعلنت Homey اعتماد Matter 1.5 مع دعم شواحن السيارات ومضخات الحرارة والألواح الشمسية. توثق Home Assistant إجراء تعزيز لسخان الماء ضمن أجهزة الطاقة. ولا تذكر قائمة فئات Matter في Alexa الطاقة الشمسية أو البطارية أو الشاحن. راجع القائمة الحالية لمنصتك.' },
          { q: 'ما العاكسات التي تتكامل اليوم مع العدادات الذكية ومضخات الحرارة وأنظمة إدارة الطاقة؟', a: 'خارج Matter يعتمد ذلك على منظومة الشركة المصنعة وواجهاتها. تقول SMA مثلا إنها تدمج مضخات الحرارة المتوافقة في حل الطاقة المنزلي. اسأل كل شركة عن العدادات والمضخات المدعومة وهل توفر واجهة محلية.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[CSA: إعلان Matter 1.3](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/) و[Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/) (بالإنجليزية)',
          '[CSA: Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) و[Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) (بالإنجليزية)',
          '[قاعدة منتجات CSA](https://csa-iot.org/csa-iot_products/) و[سجل Bosch Climate 2200i](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog: الطرازات المعتمدة حسب الإصدار](https://mattercatalog.com/blog/matter-versions-explained) و[أجهزة الطاقة](https://mattercatalog.com/blog/matter-energy-management-devices) و[المكيفات ومضخات الحرارة](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps) (طرف ثالث وليس CSA)',
          '[Matter Smart Home: إدارة الطاقة مع Matter](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/) (بالإنجليزية)',
          '[وثائق Matter في Home Assistant](https://www.home-assistant.io/integrations/matter/) و[فئات Matter في Alexa](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html) و[Matter Alpha عن Homey](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar) (بالإنجليزية)',
          '[أجهزة اختبار Matter في شيفرة Home Assistant](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution (بالإنجليزية)](https://www.sma.de/en/sma-home-energy-solution)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[إدارة الطاقة المحلية في المنزل الذكي](/ar/smart-home/local-smart-home-energy-management-2027) — النظرة العامة التي يتعمق فيها هذا المقال',
          '[شرح Matter 1.6: ما الجديد](/ar/smart-home/matter-1-6-explained) — تحديث المواصفة الأوسع',
          '[Matter والتحكم المحلي: منزل ذكي مستقل عن الإنترنت](/ar/smart-home/matter-local-control-guide) — أساسيات الإقران المحلي',
          '[أفضل عاكسات دقيقة للطاقة الشمسية للشرفة](/ar/balcony-solar/best-balcony-solar-microinverters) — خيارات عتاد العاكس الحالية التي تعمل اليوم',
          '[Home Assistant + الطاقة الشمسية للشرفة، دون سحابة](/ar/balcony-solar/home-assistant-balcony-solar-no-cloud) — طريق التكامل القائم على المراقبة فقط الذي يعمل اليوم',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/matter-solar-inverter-heat-pump-integration-overview-hero-ko.webp',
    title: 'Matter 태양광·히트펌프 지원: 아직 초기 단계 (2026년)',
    seoTitle: 'Matter 태양광과 히트펌프 지원은 아직 시작 단계 (2026년)',
    intro:
      'Matter 사양에는 버전 1.4부터 태양광 발전, 가정용 배터리, 히트펌프 기기 유형이 있으며, 전기차 충전기는 그보다 앞선 1.3에서 추가되었습니다. 하지만 이를 사용하는 하드웨어를 살 수 있는지는 별개의 문제입니다. 태양광과 배터리의 인증 기록에는 첫 항목들만 있고 앱 지원도 제각각입니다. 이 글은 사양이 정의하는 것, 인증 기록이 보여주는 것, 구매 전 확인할 점, 그리고 이런 기기 유형 없이도 작동하는 모니터링 전용 구성과의 차이를 설명합니다.',
    metaDescription:
      'Matter 태양광·히트펌프 기기 유형은 1.4부터 사양에 있지만 인증 하드웨어는 아직 드물고 앱 지원도 제각각입니다. 구매 전에 확인할 항목을 정리했습니다.',
    twitterDescription:
      'Matter에는 태양광·히트펌프 기기 유형이 있지만 인증 하드웨어는 드뭅니다. 구매 전 확인할 항목을 정리했습니다.',
    readTime: '7분 소요',
    educationalLevel: 'Intermediate',
    audience: '태양광 인버터, 배터리, 히트펌프를 보유하고 로컬 Matter 제어가 언제 실제 옵션이 될지 알고 싶은 스마트홈 소유자',
    primaryTerm: 'matter 태양광 인버터 히트펌프 연동',
    targetKeywords: [
      'matter 태양광',
      'matter 에너지 관리',
      'matter 태양광 인버터',
      'home assistant matter 태양광',
      'matter 히트펌프',
    ],
    leadAnswerBlock:
      '**아직 초기 단계입니다. Matter에는 버전 1.4부터 태양광, 배터리, 히트펌프 기기 유형이 있지만, 이 페이지의 조사에서는 이를 사용하는 구매 가능한 인버터, 가정용 배터리, 난방 히트펌프를 하나도 특정하지 못했습니다.** 태양광과 배터리는 첫 인증 항목만 있고, 난방 히트펌프 항목은 찾지 못했습니다.',
    quickAnswerTop: {
      ko: {
        question: '지금 Matter로 태양광 인버터나 히트펌프를 로컬에서 제어할 수 있나요?',
        answer:
          '대부분의 가정에서는 아직 어렵습니다. 사양에는 Matter 1.4부터 태양광, 배터리, 히트펌프가, 1.3부터 전기차 충전기가 있습니다. Connectivity Standards Alliance 인증 원장을 제3자가 집계한 결과 인증된 태양광 또는 배터리 모델은 2개지만 이름은 제시되지 않았고, 이 페이지는 해당 기기 유형으로 구매할 수 있다고 지목할 만한 인버터, 배터리, 난방 히트펌프를 찾지 못했습니다. 구매 전에 인증 정보와 제어 앱을 확인하십시오.',
        bullets: [
          '태양광·배터리·히트펌프는 Matter 1.4, 전기차 충전기는 Matter 1.3에서 추가',
          '태양광·배터리 인증 기록은 첫 항목 수준이며, 인증이 있다고 해당 지역에서 판매되는 것은 아님',
          '제어 앱도 그 기기 유형을 지원해야 하며 플랫폼마다 다름',
          'CT 클램프나 제조사 로컬 API를 통한 모니터링은 Matter 에너지 지원 없이 지금 작동함',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: 'Matter가 에너지 하드웨어에 정의하는 것', anchor: 'what-matter-defines' },
      { label: 'Matter 1.3 이후 사양의 진전', anchor: 'spec-timeline' },
      { label: '인버터와 배터리: 현황', anchor: 'inverters-batteries' },
      { label: '히트펌프: 현황', anchor: 'heat-pumps' },
      { label: '모니터링 전용 연동과의 차이', anchor: 'differs-from-monitoring' },
      { label: '구매 전에 확인할 것', anchor: 'check-before-buying' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter에는 버전 1.4부터 태양광, 배터리, 히트펌프 기기 유형이 있지만 인증 하드웨어가 드물고 제어 쪽 지원이 제각각이므로 구매 전에 둘 다 확인해야 합니다.' },
      { type: 'plain-terms', content: 'Matter는 스마트 기기가 허브나 앱과 대화할 때 쓰는 공통 언어입니다. 이제 태양광 인버터, 가정용 배터리, 히트펌프, 전기차 충전기를 가리키는 단어가 있습니다. 단어가 있다고 해서 제조사가 그 말을 하는 기기를 판다는 뜻도, 앱이 알아듣는다는 뜻도 아닙니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          'Matter는 1.3에서 전기차 충전기를, 1.4에서 태양광, 배터리, 히트펌프, 온수기를 추가했습니다',
          '태양광·배터리 인증 기록에 첫 항목은 있지만 이 페이지는 해당 유형으로 구매 가능한 인버터, 배터리, 난방 히트펌프를 특정하지 못했습니다',
          'Matter를 지원하는 히트펌프용 온도조절기나 에어컨은 Matter 히트펌프 기기와 다릅니다',
          '지원은 제각각입니다. Homey는 태양광 패널, 히트펌프, 충전기 지원을 밝혔지만 Home Assistant의 Matter 문서에는 태양광, 배터리, 히트펌프 처리에 관한 언급이 없습니다. 다만 소스 코드에는 Matter 태양광·배터리 값을 다루는 테스트 기기가 있으므로 사용 중인 버전을 확인하십시오',
          '지금 작동하는 방법을 원하면 CT 클램프나 제조사 로컬 API로 모니터링하십시오',
        ],
      },
      whatMatterDefines: {
        id: 'what-matter-defines',
        title: 'Matter가 에너지 하드웨어에 정의하는 것',
        content:
          '**Matter의 에너지 기기 유형은 전력, 전력량, 작동 상태처럼 제품이 보고하는 내용과 받아들일 수 있는 명령을 정의합니다. 사양의 기기 유형은 제조사를 위한 틀이며 제품이 존재한다는 증거가 아닙니다.**',
        items: [
          '사양은 태양광 발전(인버터, 패널 배열, 태양광·배터리 하이브리드), 배터리 저장장치, 히트펌프, 온수기, 전기차 충전기(EVSE), 그리고 컨트롤러가 기기의 전력 사용 시점을 조정할 수 있게 하는 Device Energy Management를 다룹니다.',
          '컨트롤러는 구현한 기능만 제공합니다. 인증 기기를 네트워크에 추가해도 앱에 에너지 값이 거의 또는 전혀 보이지 않을 수 있으니 구매 전에 플랫폼을 확인하십시오.',
          '초기에는 부분 구현을 예상하십시오. 값을 보고하더라도 기기 유형이 허용하는 모든 명령을 받지 않을 수 있습니다.',
        ],
      },
      specTimeline: {
        id: 'spec-timeline',
        title: 'Matter 1.3 이후 사양의 진전',
        content:
          '**Matter 1.3은 전기차 충전과 에너지 보고를, 1.4는 태양광·배터리·히트펌프·온수기 기기 유형을, 1.5는 요금과 계통 제한 데이터를, 1.6은 Thermostat Suggestions를 더했습니다. 사양이 제품보다 앞서 있습니다.**',
        items: [
          'Matter 1.3 (2024년): 전기차 충전기와 에너지 보고를 추가했습니다. CSA는 태양광, 배터리, 히트펌프, 온수기 기기 유형이 뒤따를 것이라고 밝혔습니다.',
          'Matter 1.4 (2024년): 태양광, 배터리, 히트펌프, 온수기 기기 유형과 Device Energy Management를 추가했습니다.',
          'Matter 1.5 (2025년): 전력회사가 가격과 탄소 집약도 데이터를 보낼 수 있는 전기요금 기기 유형, 향상된 스마트 계량, 계통 연결 및 전력 제한 공유, 전기차 충전 개선을 추가했습니다.',
          'Matter 1.6 (2026년): NFC 초기 설정, Joint Fabric, Thermostat Suggestions가 중심이며 인버터, 배터리, 히트펌프의 새 기기 유형은 없습니다.',
        ],
      },
      invertersBatteries: {
        id: 'inverters-batteries',
        title: '인버터와 배터리: 현황',
        content:
          '**MatterCatalog의 인증 원장 집계에 따르면 Matter 1.4 태양광·배터리 인증 모델은 2개지만 이름이 없어, 이 페이지는 특정 인버터나 배터리가 지원한다고 말할 수 없습니다.**',
        items: [
          '같은 사이트의 자체 제품 목록에는 태양광 인버터나 가정용 배터리가 하나도 없습니다. 인증은 모델이 시험을 통과했다는 기록이지 해당 국가에서 판매된다는 뜻이 아닙니다.',
          '한 Matter 에너지 허브 업체는 2025년 블로그 Matter Smart Home에 이런 연동을 갖춘 실제 에너지 제품을 아직 시장에서 찾지 못했다고 말했습니다.',
          'CSA 제품 데이터베이스에는 Panasonic 등의 Matter 에너지 게이트웨이도 있습니다. 게이트웨이는 인버터도 배터리도 아닙니다.',
          '적합한 제품이 있고 앱이 지원하면, 로컬 에너지 관리 개요 글처럼 발전량과 배터리 상태에 반응하는 자동화가 가능해질 수 있습니다.',
        ],
        callouts: [
          { type: 'warning', text: '계통 송전, 충전 한도, 배터리 설정을 제조사나 전력망 운영자가 허용하지 않는 방식으로 바꾸지 마십시오. 배선과 계통 연계 작업은 자격을 갖춘 전기 기술자에게 맡기십시오. 이 글은 일반 정보이며 전기 또는 법률 자문이 아닙니다.' },
        ],
      },
      heatPumps: {
        id: 'heat-pumps',
        title: '히트펌프: 현황',
        content:
          '**인증 기록에는 에어컨이 많고 히트펌프용 온도조절기도 일부 있지만, 이 페이지는 Matter 히트펌프 기기로 인증되었다고 지목할 수 있는 난방 히트펌프를 찾지 못했습니다.**',
        items: [
          'MatterCatalog는 에어컨과 히트펌프를 한 범주로 묶어 200개가 넘는 인증 모델을 올려 두었지만, 실내 에어컨과 난방 히트펌프를 구분하지 않습니다.',
          '예: 인증 원장에는 Bosch Climate 2200i가 히트펌프가 아니라 실내 에어컨 기기 유형으로 기록되어 있습니다.',
          'CSA 데이터베이스에는 Tuya의 Smart Heat Pump 항목이 있으며 히트펌프 시스템용 스마트 온도조절기로 설명됩니다. 온도조절기는 난방을 제어할 뿐, 히트펌프 자체가 Matter 히트펌프로 나타나는 것은 아닙니다.',
          '히트펌프가 제조사 앱이나 로컬 API로만 연결된다면 당분간은 그것이 현실적인 방법입니다.',
        ],
        callouts: [
          { type: 'warning', text: '히트펌프의 난방 배관, 냉매, 전원 관련 작업은 자격을 갖춘 설치업체가 해야 합니다. 자동화가 제상, 최소 운전 시간, 동파 방지 같은 제조사의 보호 기능을 무시해서는 안 됩니다. 타사 제어를 추가하기 전에 보증 조건을 확인하십시오.' },
        ],
      },
      differsFromMonitoring: {
        id: 'differs-from-monitoring',
        title: '모니터링 전용 연동과의 차이',
        content:
          '**모니터링은 CT 클램프나 제조사 로컬 API로 사용량이나 발전량을 읽는 방식이며 지금 작동합니다. 인버터, 배터리, 히트펌프의 Matter 제어는 인증 제품과 그 기기 유형을 지원하는 컨트롤러가 모두 필요합니다.**',
        items: [
          '발코니 태양광용 Home Assistant 가이드는 모니터링을 다루며, 인버터 출력을 Home Assistant로 읽어들입니다. 이는 지금 작동하며 실용적인 옵션으로 남아 있습니다.',
          '적합한 인증 제품과 그 기기 유형을 지원하는 컨트롤러가 있다면, Matter로 제조사 전용 연동 없이 로컬 제어가 가능할 수 있습니다. 어디까지 되는지는 둘 다에 달려 있습니다.',
          '그때까지는 발코니 태양광 가이드의 모니터링 방식이 믿을 만한 출발점입니다. Matter 에너지 지원은 나중에 더해질 수 있는 기능으로 보십시오.',
        ],
      },
      checkBeforeBuying: {
        id: 'check-before-buying',
        title: '구매 전에 확인할 것',
        content:
          '**제품이 지금 할 수 있는 것을 기준으로 구매하고, Matter 에너지 지원은 약속이 아니라 확인된 덤으로 여기십시오.**',
        items: [
          'CSA 제품 데이터베이스에서 정확한 모델명을 찾아 인증 ID와 제품 유형을 적어 두십시오. Matter 로고만으로는 기기 유형을 알 수 없습니다.',
          '제어 앱이 그 기기 유형을 지원하는지 Matter 버전 번호만 보지 말고 최신 문서로 확인하십시오.',
          '어떤 값과 명령이 Matter로 작동하는지, 펌웨어 업데이트가 필요한지 제조사에 문의하십시오.',
          'Matter 지원이 부족할 때 로컬 API로 계속 쓸 수 있는지 확인하십시오.',
          '인버터와 배터리는 자격을 갖춘 전기 기술자에게 설계를 맡기고, 전력망 운영자나 관청이 요구하는 등록을 하십시오.',
        ],
        callouts: [
          { type: 'warning', text: '전원 배선, 인버터, 배터리, 히트펌프 작업은 감전, 화재, 손상을 일으킬 수 있습니다. 자격을 갖춘 전기 기술자나 설치업체에 맡기고 제조사 지침과 현지 법규를 따르십시오. 이 페이지는 전기 또는 법률 자문이 아닙니다.' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Matter는 지금 태양광 인버터를 지원하나요?', a: '사양은 지원합니다. 태양광은 Matter 1.4부터 기기 유형입니다. 살 수 있는 하드웨어가 있는지는 다른 문제입니다. 제3자의 원장 집계에는 인증된 태양광 또는 배터리 모델이 2개지만 이름이 없고, 이 페이지는 이름을 댈 수 있는 인버터를 찾지 못했습니다. 정확한 모델의 인증을 확인하십시오.' },
          { q: 'Matter로 Home Assistant에서 히트펌프 온도를 조절할 수 있나요?', a: '난방을 제어하는 Matter 온도조절기는 다른 온도조절기처럼 제어할 수 있습니다. 히트펌프 자체를 Matter 히트펌프로 제어하는 것은 다릅니다. 이 페이지가 지목할 인증 제품은 없고 Home Assistant의 Matter 문서에도 히트펌프 처리 설명이 없습니다.' },
          { q: '발코니 태양광 Home Assistant 연동 가이드와 같은 내용인가요?', a: '아닙니다. 그 가이드는 인버터 데이터를 Home Assistant로 읽어 모니터링하는 방법이며 지금 작동합니다. 이 글은 인증 하드웨어가 드문 Matter 에너지 기기 유형을 다룹니다.' },
          { q: '내 인버터가 Matter 인증이 없으면 어떻게 되나요?', a: 'Matter 에너지 기기로 표시되지 않습니다. 제조사 로컬 API나 CT 클램프 모니터링이 사용량 추적과 간단한 자동화의 일반적인 방법입니다. 발코니 태양광 연동 가이드를 참조하십시오.' },
          { q: 'Matter를 쓰려면 새 인버터가 필요한가요?', a: '꼭 그렇지는 않지만 업데이트를 기대하지 마십시오. 기존 장비가 Matter를 지원할지는 제조사에 달려 있습니다. 이 기능 때문에 구매하기 전에 서면 답변을 받거나 인증을 기다리십시오.' },
          { q: '태양광 패널 없는 배터리에서도 Matter 에너지 지원이 되나요?', a: '사양상으로는 됩니다. 배터리 저장장치는 별도의 기기 유형입니다. 실제로는 인증 배터리와 지원 컨트롤러가 필요하며, 이 페이지는 이름을 댈 수 있는 배터리를 찾지 못했습니다.' },
          { q: 'Matter 에너지 데이터를 로컬 LLM 자동화와 결합할 수 있나요?', a: '허브가 인버터, 배터리, 히트펌프 값을 일반 엔터티로 제공하면 로컬 LLM 자동화가 다른 데이터처럼 쓸 수 있습니다. 안전과 관련된 전환은 모델 출력이 아니라 고정 규칙에 두십시오.' },
          { q: '특정 제품의 Matter 인증은 어디서 확인하나요?', a: 'Connectivity Standards Alliance 제품 데이터베이스나 인증 원장에서 정확한 모델을 찾아 등록된 기기 유형을 확인하십시오. Matter 호환이라는 문구는 어떤 에너지 기능이 포함되는지 알려주지 않습니다.' },
          { q: '태양광 인버터와 히트펌프 기기 유형을 추가한 Matter 버전은 무엇인가요?', a: 'Connectivity Standards Alliance가 2024년에 발표한 Matter 1.4입니다. 전기차 충전기는 1.3에서 추가되었습니다. 1.5(2025년)와 1.6(2026년)은 요금, 계통 제한, 온도조절기 기능을 더했지만 인버터나 히트펌프의 새 유형은 없습니다.' },
          { q: 'Matter 1.6은 히트펌프 자동화를 쉽게 해주나요?', a: '직접적으로는 아닙니다. 1.6의 Thermostat Suggestions는 온도조절기가 스마트홈 생태계의 제안을 사용자 선호와 비교한 뒤 동작하게 하며, 제품이 구현해야 합니다.' },
          { q: '어떤 스마트홈 플랫폼이 Matter 에너지 기기를 지원하나요?', a: '플랫폼마다 다릅니다. Homey는 전기차 충전기, 히트펌프, 태양광 패널을 지원하는 Matter 1.5 인증을 발표했습니다. Home Assistant는 에너지 기기 중 온수기 부스트 동작을 문서화합니다. Alexa의 Matter 지원 범주 목록에는 태양광, 배터리, 충전기가 없습니다. 사용하는 플랫폼의 최신 목록을 확인하십시오.' },
          { q: '스마트 미터, 히트펌프, 에너지 관리 시스템과 지금 연동되는 인버터는 무엇인가요?', a: 'Matter 밖에서는 제조사 생태계와 인터페이스에 달려 있습니다. 예를 들어 SMA는 호환 히트펌프를 자사 가정용 에너지 솔루션에 연동한다고 밝힙니다. 지원하는 미터와 히트펌프, 로컬 API 유무를 제조사마다 확인하십시오.' },
          { q: '삼성 SmartThings는 Matter 태양광·배터리·히트펌프 기기를 지원하나요?', a: '삼성전자는 2025년 4월 9일 글로벌 뉴스룸에서 SmartThings가 Matter 1.4 지원을 확대한다고 발표하면서 온수기, 히트펌프, 태양광 발전 기기, 배터리 저장장치를 포함한 에너지 관리 기기를 언급했습니다. 이는 플랫폼 쪽의 지원 발표이며, 해당 유형으로 인증되어 국내에서 판매되는 제품이 있다는 뜻은 아닙니다. 삼성 브랜드 난방 기기라도 Matter 히트펌프 기기 유형으로 인증되었는지는 모델별로 확인하고, 앱에서 어떤 값이 보이는지도 확인하십시오.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[CSA: Matter 1.3 발표](https://csa-iot.org/newsroom/matter-enabling-universal-grid-friendly-integration-for-energy-smart-appliances-and-more/) 및 [Matter 1.4](https://csa-iot.org/newsroom/matter-1-4-enables-more-capable-smart-homes/) (영어)',
          '[CSA: Matter 1.5](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) 및 [Matter 1.6](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) (영어)',
          '[CSA 제품 데이터베이스](https://csa-iot.org/csa-iot_products/) 및 [Bosch Climate 2200i 원장 기록](https://on.dcl.csa-iot.org/dcl/model/models/4617/32864)',
          '[MatterCatalog: 버전별 인증 모델](https://mattercatalog.com/blog/matter-versions-explained), [에너지 기기](https://mattercatalog.com/blog/matter-energy-management-devices), [에어컨과 히트펌프](https://mattercatalog.com/matter-certified/air-conditioners-and-heat-pumps) (CSA가 아닌 제3자)',
          '[Matter Smart Home: Matter 에너지 관리](https://matter-smarthome.de/en/products/energy-management-with-matter-out-of-the-box/) (영어)',
          '[Home Assistant Matter 문서](https://www.home-assistant.io/integrations/matter/), [Alexa Matter 범주](https://developer.amazon.com/en-US/docs/alexa/smarthome/matter-support.html), [Homey 관련 Matter Alpha](https://www.matteralpha.com/news/homey-matter-1-5-upgrade-ev-chargers-heat-pumps-solar) (영어)',
          '[Home Assistant 소스 코드의 Matter 테스트 기기](https://github.com/home-assistant/core/tree/dev/tests/components/matter/fixtures/nodes)',
          '[SMA Home Energy Solution (영어)](https://www.sma.de/en/sma-home-energy-solution)',
          '[Samsung Newsroom: SmartThings 업데이트와 Matter 1.4 지원](https://news.samsung.com/global/samsung-announces-latest-smartthings-update) (2025년 4월 9일, 영어)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[로컬 스마트홈 에너지 관리](/ko/smart-home/local-smart-home-energy-management-2027) — 이 글이 좁혀 들어가는 개요 글',
          '[Matter 1.6 해설: 새로운 점](/ko/smart-home/matter-1-6-explained) — 더 폭넓은 사양 업데이트',
          '[Matter와 로컬 제어: 인터넷에 독립적인 스마트홈](/ko/smart-home/matter-local-control-guide) — 로컬 페어링 기초',
          '[베스트 발코니 태양광 마이크로 인버터](/ko/balcony-solar/best-balcony-solar-microinverters) — 오늘 작동하는 현행 인버터 하드웨어 선택',
          '[Home Assistant + 발코니 태양광, 클라우드 없이](/ko/balcony-solar/home-assistant-balcony-solar-no-cloud) — 오늘 작동하는 모니터링 전용 연동 경로',
        ],
      },
    },
  },
}
