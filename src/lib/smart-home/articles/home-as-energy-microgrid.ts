import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

// Slug: home-as-energy-microgrid
export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-en.webp',
    title: "Turning Your Home Into an Energy Microgrid (2026)",
    seoTitle: "Home Microgrid Setup: Backup, Sizing, Installer (2026)",
    intro:
      "A home microgrid is a house whose solar panels and battery can keep running when the grid goes down. A 2020 report by the US Department of Energy and NREL names a single home with solar and storage as one small-scale example of a microgrid, while a 2024 DOE fact sheet says some people call such a system a small microgrid and uses the word itself for systems that connect several buildings. What matters in practice is whether the system can island from the grid. This guide covers the backup types, how to size by kilowatts and kilowatt-hours, installer questions, electric cars and Home Assistant load shedding.",
    metaDescription:
      "Home microgrid setup guide: backup types, sizing by kW and kWh, installer questions, electric-car backup and Home Assistant load shedding in outages.",
    twitterDescription:
      "A home microgrid keeps chosen circuits on when the grid is down: backup types, sizing by kW and kWh, and installer questions.",
    readTime: "9 min read",
    educationalLevel: 'Intermediate',
    audience: "Smart home owners considering battery backup for outage independence",
    primaryTerm: "home energy microgrid",
    targetKeywords: [
      "home energy microgrid setup",
      "home microgrid",
      "microgrid installer",
      "home battery outage backup",
      "solar battery backup automation",
    ],
    leadAnswerBlock:
      "**A home microgrid is a house whose solar panels and battery can disconnect from the grid and power chosen circuits in an outage.** Per the DOE and NREL example, one home can fit the definition at small scale; a battery that stops when the grid fails cannot.",
    quickAnswerTop: {
      en: {
        question: "Can I turn my home into an energy microgrid?",
        answer:
          "Yes, if the system can island: solar panels, a battery and a backup-capable inverter that disconnects from the grid and powers chosen circuits. A 2020 DOE and NREL report (read on 22 December 2026) lists a single home with solar and storage as one small-scale microgrid case, while a 2024 DOE fact sheet (read on 22 December 2026) says only some call that a small microgrid and uses the term for multi-building systems. Vattenfall's German-language guide (read on 22 December 2026) says an ordinary grid-connected PV system switches off in an outage, and a battery alone does not change that. Check battery capacity in kWh and inverter output in kW on the data sheet, and compare both with your load list.",
        bullets: [
          "Microgrid test: can the home disconnect from the grid and keep running (DOE and NREL, 2020)",
          "Ordinary grid-connected solar switches off in an outage; backup needs a backup-capable inverter",
          "Four types: no backup, essential circuits, whole home, off-grid",
          "Size kWh for duration and kW for what runs at once",
          "Home Assistant can shed lower-priority loads, but the wiring is fixed at installation",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "What \"Home Microgrid\" Means", anchor: "what-it-means" },
      { label: "Four Kinds of Backup", anchor: "backup-types" },
      { label: "Sizing a Backup System", anchor: "sizing" },
      { label: "Choosing an Installer", anchor: "choosing-installer" },
      { label: "Automating Circuit Priority", anchor: "automating-priority" },
      { label: "Electric Cars", anchor: "electric-cars" },
      { label: "What This Doesn't Do", anchor: "limits" },
      { label: "FAQ", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "A home microgrid is a house whose solar panels and battery can island from the grid and keep chosen circuits powered in an outage; a battery that stops when the grid fails does not." },
      { type: 'plain-terms', content: "People use \"microgrid\" for anything from a utility campus to a house with a battery. The US Department of Energy's definition is about being able to disconnect from the grid and keep running; a 2020 DOE and NREL report counts a single home as a small-scale case, while a 2024 DOE fact sheet uses the word for systems that connect several buildings. This guide covers what a home needs for that: the right inverter, a backed-up circuit list, sizing in kWh and kW, and automation in Home Assistant." },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        items: [
          "A microgrid can connect to and disconnect from the grid; per DOE and NREL (2020), that islanding ability defines it, and a single home with solar and storage is one small-scale example, though a 2024 DOE fact sheet says only some call that a microgrid",
          "Per Vattenfall, an ordinary grid-connected PV system switches off in an outage, and a battery alone does not change that",
          "Four backup types: none, essential circuits, whole home and off-grid; ask which one a quote describes",
          "Size kWh (how long) and kW (what runs at once) against a written load list",
          "Home Assistant can shed lower-priority loads, but which circuits are backed up is decided by the wiring",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "What \"Home Microgrid\" Means",
        content:
          "**A home microgrid is a house that can disconnect from the grid and run on its own solar panels and battery; in the DOE and NREL definition, that ability to island is what makes it a microgrid.**",
        items: [
          "The DOE Microgrid Exchange Group defines a microgrid as \"a group of interconnected loads and distributed energy resources within clearly defined electrical boundaries that acts as a single controllable entity with respect to the grid\", able to connect and disconnect from it (quoted in the [DOE and NREL report \"Voices of Experience: Microgrids for Resiliency\"](https://www.energy.gov/documents/voices-experience-microgrids-resiliency), November 2020, read on 22 December 2026).",
          "The same report describes a \"behind the meter\" microgrid or nanogrid that is typically a single building, with a residential customer who has solar and storage paired with a smart inverter as its example, so one house can fit the definition at a small scale.",
          "A [DOE Grid Deployment Office fact sheet](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf) (\"Microgrid Overview\", January 2024, read on 22 December 2026) is more cautious: it says that pairing solar with storage to support a single building behind the utility meter \"may be considered a small microgrid by some\", but that the document itself uses \"microgrid\" for more complex systems that connect multiple buildings or facilities. Whether one house counts as a microgrid therefore depends on who defines the term.",
          "A battery that only works while the grid is present does not meet that test. [Vattenfall's German-language guide](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall) (created 27 October 2026, read on 22 December 2026) says an ordinary grid-connected PV system switches itself off in an outage and that an existing battery does not automatically change this.",
          "Commercial microgrids work the same way at larger scale. [Money Today](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501) (14 February 2026) describes LS Electric's microgrid in Uiwang, South Korea, which normally runs connected to the grid, separates from it by opening a breaker, and has a battery take over immediately; a microgrid controller manages the separation and reconnection.",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "Four Kinds of Backup",
        content:
          "**Solar and battery systems differ in what they do in an outage: some keep nothing running, some power a few circuits, some the whole house, and off-grid systems do not rely on the grid at all, so ask which one a quote describes.**",
        items: [
          "No backup (grid-connected only): the inverter disconnects when it detects a grid failure. Vattenfall's two German-language guides on backup power ([\"Notstrom und Ersatzstrom\"](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom), created 24 September 2026, and [\"PV-Anlage bei Stromausfall\"](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall), created 27 October 2026; read on 22 December 2026) describe this as a safety measure, so that no power flows into the public grid while crews work on it.",
          "Essential-circuit backup: the battery powers a separate circuit or panel holding chosen loads. [EnergySage's guide](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/) (page dated 25 August 2026, read on 22 December 2026) says some systems are set up for \"essential loads\" and that most battery installations route through a critical loads panel, a secondary panel that isolates just the chosen circuits.",
          "Whole-home backup: a switching device separates the house from the grid and powers all or most circuits. Vattenfall's guide says this needs a backup-capable hybrid inverter, a compatible battery and an automatic grid-disconnect device, and that even then not every appliance can run at once.",
          "Off-grid: no grid connection at all. That is a different project with different permit, utility and sizing questions, and this guide does not cover it.",
          "Two details separate quotes that look alike: how many phases are backed up (Vattenfall says single-phase emergency-power solutions often cannot run, or only partly run, electric ranges, heat pumps and wallboxes) and whether the transfer is automatic or manual.",
        ],
      },
      sizing: {
        id: "sizing",
        title: "Sizing a Backup System",
        content:
          "**Backup duration is battery kilowatt-hours divided by the load you run, and what you can run at once is capped by the inverter's kilowatt rating, so size both numbers against a written load list.**",
        items: [
          "Make the load list first: for each essential device note watts and hours per day (watts x hours / 1000 = kWh per day). EnergySage's guide (read on 22 December 2026) works one example at about 210 W continuous, roughly 5 kWh per day.",
          "Read capacity (kWh) and output (kW) separately on the data sheet. [Enphase's IQ Battery 5P North America data sheet](https://enphase.com/download/iq-battery-5p-data-sheet) (edition dated 6 May 2025, read on 22 December 2026) lists 5.0 kWh usable, up to 3.84 kVA continuous at 240 VAC, and says backup is not supported for 208 V single-phase operation.",
          "[Tesla's Powerwall 3 data sheet](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf) (UK edition, read on 22 December 2026) lists 13.5 kWh usable AC battery energy per unit and, for a system of up to four Powerwall 3 units plus up to three expansion units (seven units in total), up to 94.5 kWh and 44 kW AC continuous. Unit counts and ratings vary by market, so read the data sheet for your market.",
          "High-draw appliances are a kW question more than a kWh question: Vattenfall says that adding a heat pump or wallbox to backup can raise the requirement to 10 to 15 kW or more. Installers commonly leave central air conditioning, electric ranges and dryers off the backed-up list unless they size for them.",
          "Panels help recovery rather than the first hours: EnergySage's guide says a well-designed system can keep supplying power for days while sunshine recharges the battery. In winter or under cloud, plan on the battery alone.",
          "No prices are listed here: installed prices and incentives vary by country and change, so ask for itemised quotes built on the same load list.",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "Choosing a Home Battery Installer",
        content:
          "**A home battery backup system that ties into your electrical panel should be installed by a licensed electrician or licensed solar-and-storage contractor; before signing, check the licence, the manufacturer training for your battery brand, and who handles permits and utility approval.**",
        items: [
          "Say which backup type you want: ask whether the quote is for backup (and which circuits) or only for storage, because the two are priced and wired differently.",
          "Check the licence first: ask for a copy of the electrical or contractor licence your state, province or country requires, and confirm it with the licensing body rather than relying on the installer's website.",
          "Treat credentials as a secondary signal: [NABCEP's own site](https://www.nabcep.org/about-us/) (read on 22 December 2026) describes its aim as developing voluntary certification and credentialing programmes, so it is not a legal licence, and manufacturer-trained installers (for example for Tesla, Enphase or SolarEdge products) can matter for warranty coverage; confirm the exact terms with the manufacturer.",
          "Ask who does the work and the paperwork: whether subcontractors do the electrical work, who pulls the permit and books the inspection, and who files the utility interconnection application. Requirements and lead times vary by region, so check your local building department and utility.",
          "Get a written scope: the list of backed-up circuits, battery and inverter models, the load calculation behind the sizing, the workmanship warranty, and proof of liability and workers' compensation insurance. Then compare at least two quotes built on the same essential-circuit list.",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "Automating Circuit Priority",
        content:
          "**Home Assistant can shed lower-priority loads automatically when running on battery, which can stretch a limited battery during an outage; it uses the same patterns as the load-shifting examples in the local energy management guide.**",
        items: [
          "An automation triggered by an \"on battery power\" state (available once your inverter or battery integration exposes it; see the Matter inverter integration guide) can switch off non-essential smart plugs.",
          "Prioritise by importance: keep the refrigerator and networking equipment on, and shed discretionary loads (non-essential lighting, entertainment devices, EV charging) first.",
          "EnergySage's guide (read on 22 December 2026) notes that some newer systems use load-management software instead of a dedicated critical loads panel, shedding lower-priority loads when demand spikes. Software shedding sits on top of the electrical design; it does not replace it.",
          "Automation can reduce the load, but it does not add capacity, and which circuits are physically wired to the backup panel stays an installation decision.",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "Electric Cars and Backup",
        content:
          "**An electric car can supply a house only if the car and the charger are both bidirectional, and whether a given pairing works for home backup depends on the manufacturers and the utility.**",
        items: [
          "The US Department of Energy's [FEMP page on bidirectional charging](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage) (page dated 30 October 2025, read on 22 December 2026) says a bidirectional EV can provide energy to an external load when paired with a similarly capable charger. Its guidance is written for federal fleets.",
          "The same page advises contacting the serving utility early in planning. For a home, check the car maker's and charger maker's documentation and your utility's rules before buying either.",
          "A car is also a load: schedule or shed EV charging first in an outage. Vattenfall's guide lists wallboxes among the devices that raise backup requirements.",
        ],
      },
      limits: {
        id: "limits",
        title: "What This Doesn't Do",
        content:
          "**A home battery backup setup does not make a home independent of the grid for the long term, typically does not coordinate with neighbours' systems, and often cannot power whole-home heating or cooling loads in a long outage.**",
        items: [
          "Runtime is usable kWh divided by the load in kW. As an illustration, not a measurement, a 13.5 kWh battery carrying a steady 0.5 kW would last about 27 hours before conversion losses and reserve settings.",
          "A home's backup is usually independent of a neighbour's. A system that serves several buildings needs its own controller and, as the LS Electric example above shows, is a commercial project.",
          "Daylight matters for solar-only backup: [Sharp Japan's page on island operation](https://jp.sharp/sunvista/support/jiritsu/) (read on 22 December 2026) says that, without a battery, backup power is available only while the panels generate. Check which case your design is.",
          "High-draw loads such as central air conditioning or electric heating are usually excluded from the backed-up list unless the battery and inverter are sized for them; ask your installer for a written sizing rather than assuming.",
          "This guide is general information, not electrical or legal advice; ask a licensed electrician and your utility.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "Frequently Asked Questions",
        faqs: [
          { q: "How do I find a qualified home battery installer?", a: "Start with installers who hold the electrical or contractor licence your region requires, then check manufacturer training for your battery brand, insurance, workmanship warranty, and who handles permits and utility interconnection. Get at least two written quotes based on the same list of essential circuits and the same backup type." },
          { q: "Is a home microgrid the same as being off-grid?", a: "No. In the DOE and NREL definition (2020, read on 22 December 2026) a microgrid can connect to and disconnect from the grid. A home microgrid stays connected normally and islands during an outage; an off-grid home has no grid connection. A home's backup also typically does not coordinate with its neighbours' systems." },
          { q: "Will my solar panels and battery keep the house running in an outage?", a: "Not automatically. Vattenfall's guide (read on 22 December 2026) says an ordinary grid-connected PV system switches off in an outage and that an existing battery does not change this by itself. Backup needs a backup-capable inverter and a transfer device, so ask the installer which circuits are covered." },
          { q: "How long can a home battery back up my house?", a: "It depends on usable kWh against your load. Enphase's IQ Battery 5P data sheet lists 5.0 kWh usable and Tesla's Powerwall 3 data sheet lists 13.5 kWh usable (UK edition), and runtime also depends on inverter output in kW. Ask the installer for a calculation based on your own load list instead of assuming a fixed duration." },
          { q: "Do I need solar panels for battery backup to work?", a: "No. A battery can be charged from the grid and used for outage backup without solar. With panels, EnergySage's guide (read on 22 December 2026) says a well-designed backup system can keep recharging the battery during daylight while the grid is down." },
          { q: "Can Home Assistant control which circuits stay on during an outage?", a: "Home Assistant can automate which smart-plug-controlled loads shed first once your inverter or battery integration reports \"on battery\" status. Which circuits are physically wired to the backup panel is an electrical decision made during installation, not something software changes later." },
          { q: "Is this legal to install myself?", a: "Backup systems that tie into a home's electrical panel typically need a licensed electrician and, in many regions, utility notification or a permit. Rules differ by country and utility, so check them locally; this is not a smart-plug-level project. This guide is general information, not electrical or legal advice; ask a licensed electrician and your utility." },
          { q: "What's the difference between a grid-tied and a hybrid inverter for this?", a: "A grid-tied-only inverter switches off during a grid outage, which Vattenfall's guide describes as a safety measure. Vattenfall says whole-home backup needs a backup-capable hybrid inverter, a compatible battery and an automatic grid-disconnect device." },
          { q: "Should I size for whole-home backup or just essentials?", a: "Whole-home backup needs a larger inverter and often more battery than essentials alone, because high-draw appliances raise the kW requirement (Vattenfall mentions 10 to 15 kW or more when a heat pump or wallbox is included). Many households start by listing essentials; the installer can price both." },
          { q: "Can an electric car power my home?", a: "Only with a bidirectional car and a similarly capable charger, according to the US Department of Energy's FEMP page (read on 22 December 2026). Check both manufacturers' documentation and your utility's rules for home use before buying." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "Related Reading",
        items: [
          "[Local Smart Home Energy Management](/smart-home/local-smart-home-energy-management) — the overview this article extends",
          "[Matter Integration for Solar Inverters and Heat Pumps](/smart-home/matter-solar-inverter-heat-pump-integration) — exposing battery and inverter state to Home Assistant",
          "[Best Balcony Solar Home Battery (US)](/balcony-solar/best-balcony-solar-home-battery-us-2026) — cross-cluster: current battery hardware and pricing",
          "[Do You Need a Battery for Balcony Solar?](/balcony-solar/do-you-need-a-battery-balcony-solar) — cross-cluster: battery sizing fundamentals",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Turning Your Home Into an Energy Microgrid (2026)",
      description: "Home microgrid setup guide: backup types, sizing by kW and kWh, installer questions, electric-car backup and Home Assistant load shedding in outages.",
      url: "https://www.promptquorum.com/smart-home/home-as-energy-microgrid",
      inLanguage: "en",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "Home battery backup" }, { '@type': 'Thing', name: "Home microgrid" }, { '@type': 'Thing', name: "Outage automation" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "en",
      mainEntity: [
        { '@type': 'Question', name: "How do I find a qualified home battery installer?", acceptedAnswer: { '@type': 'Answer', text: "Start with installers who hold the electrical or contractor licence your region requires, then check manufacturer training for your battery brand, insurance, workmanship warranty, and who handles permits and utility interconnection. Get at least two written quotes based on the same list of essential circuits and the same backup type." } },
        { '@type': 'Question', name: "Is a home microgrid the same as being off-grid?", acceptedAnswer: { '@type': 'Answer', text: "No. In the DOE and NREL definition (2020, read on 22 December 2026) a microgrid can connect to and disconnect from the grid. A home microgrid stays connected normally and islands during an outage; an off-grid home has no grid connection. A home's backup also typically does not coordinate with its neighbours' systems." } },
        { '@type': 'Question', name: "Will my solar panels and battery keep the house running in an outage?", acceptedAnswer: { '@type': 'Answer', text: "Not automatically. Vattenfall's guide (read on 22 December 2026) says an ordinary grid-connected PV system switches off in an outage and that an existing battery does not change this by itself. Backup needs a backup-capable inverter and a transfer device, so ask the installer which circuits are covered." } },
        { '@type': 'Question', name: "How long can a home battery back up my house?", acceptedAnswer: { '@type': 'Answer', text: "It depends on usable kWh against your load. Enphase's IQ Battery 5P data sheet lists 5.0 kWh usable and Tesla's Powerwall 3 data sheet lists 13.5 kWh usable (UK edition), and runtime also depends on inverter output in kW. Ask the installer for a calculation based on your own load list instead of assuming a fixed duration." } },
        { '@type': 'Question', name: "Do I need solar panels for battery backup to work?", acceptedAnswer: { '@type': 'Answer', text: "No. A battery can be charged from the grid and used for outage backup without solar. With panels, EnergySage's guide (read on 22 December 2026) says a well-designed backup system can keep recharging the battery during daylight while the grid is down." } },
        { '@type': 'Question', name: "Can Home Assistant control which circuits stay on during an outage?", acceptedAnswer: { '@type': 'Answer', text: "Home Assistant can automate which smart-plug-controlled loads shed first once your inverter or battery integration reports \"on battery\" status. Which circuits are physically wired to the backup panel is an electrical decision made during installation, not something software changes later." } },
        { '@type': 'Question', name: "Is this legal to install myself?", acceptedAnswer: { '@type': 'Answer', text: "Backup systems that tie into a home's electrical panel typically need a licensed electrician and, in many regions, utility notification or a permit. Rules differ by country and utility, so check them locally; this is not a smart-plug-level project. This guide is general information, not electrical or legal advice; ask a licensed electrician and your utility." } },
        { '@type': 'Question', name: "What's the difference between a grid-tied and a hybrid inverter for this?", acceptedAnswer: { '@type': 'Answer', text: "A grid-tied-only inverter switches off during a grid outage, which Vattenfall's guide describes as a safety measure. Vattenfall says whole-home backup needs a backup-capable hybrid inverter, a compatible battery and an automatic grid-disconnect device." } },
        { '@type': 'Question', name: "Should I size for whole-home backup or just essentials?", acceptedAnswer: { '@type': 'Answer', text: "Whole-home backup needs a larger inverter and often more battery than essentials alone, because high-draw appliances raise the kW requirement (Vattenfall mentions 10 to 15 kW or more when a heat pump or wallbox is included). Many households start by listing essentials; the installer can price both." } },
        { '@type': 'Question', name: "Can an electric car power my home?", acceptedAnswer: { '@type': 'Answer', text: "Only with a bidirectional car and a similarly capable charger, according to the US Department of Energy's FEMP page (read on 22 December 2026). Check both manufacturers' documentation and your utility's rules for home use before buying." } },
      ],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-de.webp',
    title: "Ihr Zuhause zum Energie-Microgrid machen (2026)",
    seoTitle: "Microgrid mit Batteriespeicher im Haus: Notstrom (2026)",
    intro:
      "Ein Microgrid im Eigenheim ist ein Haus, dessen Solaranlage und Batteriespeicher bei einem Netzausfall weiterlaufen. Ein Bericht des US-Energieministeriums (DOE) und des NREL von 2020 nennt ein einzelnes Haus mit Solar und Speicher als Beispiel für ein Microgrid im Kleinen; ein DOE-Faktenblatt von 2024 sagt dagegen, manche würden ein solches System als kleines Microgrid bezeichnen, und verwendet den Begriff selbst für Systeme, die mehrere Gebäude verbinden. Entscheidend ist in der Praxis, ob sich das System vom Netz trennen und im Inselbetrieb weiterlaufen kann. Dieser Leitfaden behandelt Notstrom und Ersatzstrom, die Dimensionierung nach Kilowatt und Kilowattstunden, Fragen an den Installateur, Elektroautos und die Lastabwurf-Automatisierung mit Home Assistant.",
    metaDescription:
      "Microgrid mit Batteriespeicher im Haus: Notstrom oder Ersatzstrom, Dimensionierung nach kW und kWh, Installateur-Fragen und Lastabwurf mit Home Assistant.",
    twitterDescription:
      "Ein Heim-Microgrid hält ausgewählte Stromkreise bei Netzausfall am Laufen: Notstrom, Ersatzstrom, kW und kWh richtig dimensionieren.",
    readTime: "9 Min. Lesezeit",
    educationalLevel: 'Intermediate',
    audience: "Smart-Home-Besitzer, die einen Batteriespeicher mit Notstrom- oder Ersatzstromfunktion erwägen",
    primaryTerm: "Microgrid mit Batteriespeicher",
    targetKeywords: [
      "Microgrid Batteriespeicher Haus",
      "Heim-Microgrid",
      "Notstrom Ersatzstrom Photovoltaik",
      "Batteriespeicher Stromausfall",
      "Microgrid Installateur",
    ],
    leadAnswerBlock:
      "**Ein Microgrid im Eigenheim ist ein Haus, dessen Solaranlage und Batteriespeicher sich bei Netzausfall vom Netz trennen und ausgewählte Stromkreise weiter versorgen.** Nach dem DOE-/NREL-Beispiel kann schon ein einzelnes Haus die Definition im Kleinen erfüllen; ein Speicher, der bei Netzausfall abschaltet, tut das nicht.",
    quickAnswerTop: {
      de: {
        question: "Kann ich mein Zuhause in ein Energie-Microgrid verwandeln?",
        answer:
          "Ja, wenn das System im Inselbetrieb laufen kann: Solarmodule, ein Batteriespeicher und ein notstrom- oder ersatzstromfähiger Wechselrichter, der sich vom Netz trennt und ausgewählte Stromkreise versorgt. Ein DOE-/NREL-Bericht von 2020 (gelesen am 22. Dezember 2026) führt ein einzelnes Haus mit Solar und Speicher als kleinen Microgrid-Fall auf; ein DOE-Faktenblatt von 2024 (gelesen am 22. Dezember 2026) sagt, manche würden das ein kleines Microgrid nennen, und verwendet den Begriff für Systeme mit mehreren Gebäuden. Laut Vattenfall (gelesen am 22. Dezember 2026) schaltet sich eine herkömmliche PV-Anlage bei Stromausfall ab; ein vorhandener Speicher ändert das nicht automatisch. Prüfen Sie Speicherkapazität in kWh und Wechselrichterleistung in kW im Datenblatt und vergleichen Sie beides mit Ihrer Lastliste.",
        bullets: [
          "Microgrid-Kriterium: Das Haus kann sich vom Netz trennen und weiterlaufen (DOE und NREL, 2020)",
          "Eine herkömmliche PV-Anlage schaltet bei Netzausfall ab; Notstrom braucht einen dafür ausgelegten Wechselrichter",
          "Vier Arten: ohne Notstrom, Notstrom für einzelne Kreise, Ersatzstrom fürs ganze Haus, Inselanlage",
          "kWh bestimmen die Dauer, kW bestimmen, was gleichzeitig läuft",
          "Home Assistant kann Verbraucher abwerfen, die Verdrahtung legt aber die Installation fest",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "Was „Microgrid im Haus“ bedeutet", anchor: "what-it-means" },
      { label: "Vier Arten der Netzausfall-Versorgung", anchor: "backup-types" },
      { label: "Notstromsystem dimensionieren", anchor: "sizing" },
      { label: "Installateur auswählen", anchor: "choosing-installer" },
      { label: "Stromkreis-Prioritäten automatisieren", anchor: "automating-priority" },
      { label: "Elektroauto als Speicher", anchor: "electric-cars" },
      { label: "Was das System nicht leistet", anchor: "limits" },
      { label: "FAQ", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Ein Microgrid im Eigenheim ist ein Haus, dessen Solaranlage und Speicher sich vom Netz trennen und bei Netzausfall ausgewählte Stromkreise weiter versorgen; ein Speicher, der bei Netzausfall abschaltet, tut das nicht." },
      { type: 'plain-terms', content: "„Microgrid“ wird für vieles benutzt, vom Betriebsgelände bis zum Haus mit Batteriespeicher. Die Definition des US-Energieministeriums stellt darauf ab, ob sich das System vom Netz trennen und weiterlaufen kann; ein DOE-/NREL-Bericht von 2020 zählt ein einzelnes Haus als Kleinstfall, ein DOE-Faktenblatt von 2024 verwendet den Begriff dagegen für Systeme, die mehrere Gebäude verbinden. Dieser Leitfaden erklärt, was ein Haus dafür braucht: den passenden Wechselrichter, eine Liste der abgesicherten Stromkreise, die Dimensionierung in kWh und kW und die Automatisierung in Home Assistant." },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        items: [
          "Ein Microgrid kann sich mit dem Netz verbinden und davon trennen; laut DOE und NREL (2020) macht dieser Inselbetrieb es aus, und ein einzelnes Haus mit Solar und Speicher ist ein Beispiel im Kleinen; ein DOE-Faktenblatt von 2024 sagt, nur manche nennen das ein Microgrid",
          "Laut Vattenfall schaltet sich eine herkömmliche PV-Anlage bei Stromausfall ab; ein Speicher allein ändert daran nichts",
          "Vier Arten: ohne Notstrom, Notstrom, Ersatzstrom und Inselanlage; fragen Sie, welche das Angebot beschreibt",
          "kWh (wie lange) und kW (was gleichzeitig läuft) gegen eine schriftliche Lastliste dimensionieren",
          "Home Assistant kann Verbraucher abwerfen; welche Kreise abgesichert sind, legt die Verdrahtung fest",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "Was „Microgrid im Haus“ bedeutet",
        content:
          "**Ein Microgrid im Haus ist ein Gebäude, das sich vom Netz trennen und mit eigener Solaranlage und eigenem Speicher weiterlaufen kann; nach der Definition von DOE und NREL macht genau dieser Inselbetrieb ein Microgrid aus.**",
        items: [
          "Die DOE Microgrid Exchange Group definiert ein Microgrid (hier sinngemäß übersetzt) als eine Gruppe vernetzter Lasten und dezentraler Energiequellen innerhalb klar definierter elektrischer Grenzen, die gegenüber dem Netz wie eine einzige steuerbare Einheit auftritt und sich mit dem Netz verbinden und davon trennen kann (zitiert im [DOE-/NREL-Bericht „Voices of Experience: Microgrids for Resiliency“](https://www.energy.gov/documents/voices-experience-microgrids-resiliency), November 2020, gelesen am 22. Dezember 2026).",
          "Derselbe Bericht beschreibt ein „Behind the Meter“-Microgrid oder Nanogrid, das typischerweise ein einzelnes Gebäude umfasst; als Beispiel nennt er einen Privatkunden mit Solar und Speicher an einem intelligenten Wechselrichter. Ein einzelnes Haus kann die Definition also im kleinen Maßstab erfüllen.",
          "Ein [Faktenblatt des DOE Grid Deployment Office](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf) („Microgrid Overview“, Januar 2024, gelesen am 22. Dezember 2026) ist vorsichtiger: Es schreibt, dass die Kombination von Solar und Speicher für ein einzelnes Gebäude hinter dem Zähler „von manchen als kleines Microgrid betrachtet werden kann“, das Dokument selbst den Begriff aber für komplexere Systeme verwendet, die mehrere Gebäude oder Anlagen verbinden (hier sinngemäß übersetzt). Ob ein einzelnes Haus als Microgrid zählt, hängt also davon ab, wer den Begriff definiert.",
          "Ein Speicher, der nur arbeitet, solange das Netz da ist, besteht diesen Test nicht. Der [deutschsprachige Vattenfall-Ratgeber](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall) (erstellt am 27. Oktober 2026, gelesen am 22. Dezember 2026) schreibt, dass sich eine herkömmliche netzgekoppelte PV-Anlage bei Stromausfall abschaltet und ein vorhandener Batteriespeicher daran nicht automatisch etwas ändert.",
          "Gewerbliche Microgrids funktionieren nach demselben Prinzip im größeren Maßstab. [Money Today](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501) (14. Februar 2026) beschreibt das Microgrid von LS Electric im südkoreanischen Uiwang: Es läuft normalerweise am Netz, trennt sich über einen Leistungsschalter davon, und ein Batteriespeicher übernimmt sofort; ein Microgrid-Controller steuert Trennung und Wiederzuschaltung.",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "Vier Arten der Netzausfall-Versorgung",
        content:
          "**Solar- und Speichersysteme verhalten sich bei Netzausfall unterschiedlich: manche versorgen nichts, manche einzelne Kreise, manche das ganze Haus, und Inselanlagen kommen ohne Netz aus; fragen Sie deshalb, welche Art ein Angebot beschreibt.**",
        items: [
          "Ohne Notstromfunktion (nur netzgekoppelt): Der Wechselrichter trennt sich bei Netzausfall. Die beiden deutschsprachigen Vattenfall-Ratgeber zur Notstromversorgung ([„Notstrom und Ersatzstrom“](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom), erstellt am 24. September 2026, und [„PV-Anlage bei Stromausfall“](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall), erstellt am 27. Oktober 2026; gelesen am 22. Dezember 2026) beschreiben das als Sicherheitsmaßnahme, damit beim Arbeiten am Netz kein Strom von der Anlage ins öffentliche Netz fließt.",
          "Notstrom: Nach Vattenfall versorgt Notstrom einzelne Geräte oder einen separaten Stromkreis, etwa über eine Notstromsteckdose. Voraussetzung sind ein dafür ausgestatteter Hybrid-Wechselrichter und ein kompatibler Batteriespeicher; die Versorgung erfolgt häufig nur einphasig.",
          "Ersatzstrom: Eine Umschalteinrichtung trennt das Haus vom öffentlichen Netz und versorgt ausgewählte Kreise oder größere Teile des Hauses. Vattenfall nennt dafür einen ersatzstromfähigen Hybrid-Wechselrichter, einen kompatiblen Speicher und eine automatische Netztrenneinrichtung, und weist darauf hin, dass auch dann nicht alle Geräte gleichzeitig laufen.",
          "Inselanlage (Off-Grid): gar kein Netzanschluss. Das ist ein anderes Vorhaben mit eigenen Fragen zu Genehmigung, Netzbetreiber und Dimensionierung; dieser Leitfaden behandelt es nicht.",
          "Zwei Punkte unterscheiden ähnlich klingende Angebote: wie viele Phasen abgesichert sind (laut Vattenfall lassen sich Elektroherd, Wärmepumpe und Wallbox an einphasigen Notstromlösungen häufig nicht oder nur eingeschränkt betreiben) und ob die Umschaltung automatisch oder von Hand erfolgt.",
        ],
      },
      sizing: {
        id: "sizing",
        title: "Notstromsystem dimensionieren",
        content:
          "**Die Überbrückungsdauer ergibt sich aus den Kilowattstunden des Speichers geteilt durch die Last, und was gleichzeitig laufen kann, begrenzt die Kilowatt-Leistung des Wechselrichters; dimensionieren Sie beide Werte gegen eine schriftliche Lastliste.**",
        items: [
          "Erstellen Sie zuerst die Lastliste: Notieren Sie für jedes wichtige Gerät Watt und Betriebsstunden pro Tag (Watt x Stunden / 1000 = kWh pro Tag). Der [US-Ratgeber von EnergySage](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/) (gelesen am 22. Dezember 2026) rechnet ein Beispiel mit etwa 210 W Dauerleistung, also rund 5 kWh pro Tag.",
          "Lesen Sie Kapazität (kWh) und Leistung (kW) getrennt im Datenblatt. Das [Datenblatt des Enphase IQ Battery 5P für Nordamerika](https://enphase.com/download/iq-battery-5p-data-sheet) (Ausgabe vom 6. Mai 2025, gelesen am 22. Dezember 2026) nennt 5,0 kWh nutzbar und bis zu 3,84 kVA Dauerleistung bei 240 VAC; Notstrom wird dort für den einphasigen Betrieb mit 208 V nicht unterstützt.",
          "Das [Datenblatt des Tesla Powerwall 3](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf) (britische Ausgabe, gelesen am 22. Dezember 2026) nennt 13,5 kWh nutzbare AC-Batterieenergie je Einheit und für ein System aus bis zu vier Powerwall-3-Einheiten plus bis zu drei Erweiterungseinheiten (insgesamt sieben Einheiten) bis zu 94,5 kWh und 44 kW AC Dauerleistung. Stückzahlen und Leistungsdaten unterscheiden sich je nach Markt; lesen Sie das Datenblatt für Ihren Markt.",
          "Starke Verbraucher sind eher eine kW- als eine kWh-Frage: Vattenfall nennt für den Fall, dass Wärmepumpe oder Wallbox zur Ersatzstromversorgung gehören, einen Bedarf von 10 bis 15 kW oder mehr. Installateure lassen zentrale Klimaanlage, Elektroherd und Wäschetrockner oft außerhalb der abgesicherten Kreise, sofern sie diese nicht ausdrücklich einplanen.",
          "Die Solaranlage hilft bei der Erholung, weniger in den ersten Stunden: Nach dem EnergySage-Ratgeber kann ein gut ausgelegtes System tagelang laufen, solange die Sonne den Speicher nachlädt. Im Winter oder bei Bewölkung sollten Sie mit dem Speicher allein planen.",
          "Preise nennt dieser Leitfaden nicht: Anschaffungskosten und Förderung unterscheiden sich je nach Land und ändern sich; lassen Sie sich aufgeschlüsselte Angebote auf Basis derselben Lastliste geben.",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "Installateur auswählen",
        content:
          "**Ein Batteriesystem mit Notstrom- oder Ersatzstromfunktion greift in die Elektroinstallation ein und gehört in die Hände eines Elektrofachbetriebs; prüfen Sie vor der Unterschrift die Berechtigung, die Herstellerschulung für Ihre Speichermarke und wer Anmeldung und Netzbetreiber-Abstimmung übernimmt.**",
        items: [
          "Sagen Sie, welche Art Sie wollen: Fragen Sie, ob das Angebot Notstrom oder Ersatzstrom (und für welche Kreise) oder nur einen Speicher ohne Notstromfunktion beschreibt, denn beides wird unterschiedlich verbaut und kalkuliert.",
          "Prüfen Sie zuerst die Qualifikation: Lassen Sie sich nachweisen, dass der Betrieb die in Ihrem Land vorgeschriebene Berechtigung für Elektroarbeiten hat, und bestätigen Sie das bei der zuständigen Stelle statt nur auf der Website des Betriebs.",
          "Zertifikate sind ein zweites Signal: Auf der [Website der US-Organisation NABCEP](https://www.nabcep.org/about-us/) (gelesen am 22. Dezember 2026) beschreibt diese ihr Ziel als Entwicklung freiwilliger Zertifizierungs- und Qualifizierungsprogramme; sie ist also keine gesetzliche Zulassung. Herstellerschulungen (zum Beispiel für Tesla, Enphase oder SolarEdge) können für die Garantie eine Rolle spielen; klären Sie die genauen Bedingungen beim Hersteller.",
          "Fragen Sie, wer die Arbeit und den Papierkram erledigt: ob Subunternehmer die Elektroarbeiten ausführen, wer die Anmeldung beim Netzbetreiber stellt und Termine für Abnahme und Inbetriebnahme koordiniert. Anforderungen und Wartezeiten unterscheiden sich je nach Netzbetreiber.",
          "Lassen Sie den Umfang schriftlich festhalten: Liste der abgesicherten Kreise, Speicher- und Wechselrichtermodelle, die Lastberechnung hinter der Dimensionierung, Gewährleistung und Nachweis einer Betriebshaftpflicht. Vergleichen Sie mindestens zwei Angebote auf Basis derselben Kreisliste.",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "Stromkreis-Prioritäten automatisieren",
        content:
          "**Home Assistant kann im Batteriebetrieb weniger wichtige Verbraucher automatisch abwerfen und so einen begrenzten Speicher bei einem Ausfall länger nutzbar machen; dafür gelten dieselben Muster wie bei den Lastverschiebungs-Beispielen im Leitfaden zum lokalen Energiemanagement.**",
        items: [
          "Eine Automatisierung, die auf den Zustand „Batteriebetrieb“ reagiert (verfügbar, sobald Ihre Wechselrichter- oder Speicher-Integration ihn bereitstellt; siehe den Leitfaden zur Matter-Integration von Wechselrichtern), kann nicht notwendige Smart-Steckdosen abschalten.",
          "Setzen Sie Prioritäten: Kühlschrank und Netzwerktechnik bleiben an, Verzichtbares (Zusatzbeleuchtung, Unterhaltungsgeräte, Laden des Elektroautos) wird zuerst abgeworfen.",
          "Der EnergySage-Ratgeber (gelesen am 22. Dezember 2026) erwähnt, dass manche neueren Systeme statt eines eigenen Notstrom-Verteilers Lastmanagement-Software nutzen und bei Lastspitzen weniger wichtige Verbraucher abwerfen. Das Abwerfen per Software setzt auf der Elektroplanung auf und ersetzt sie nicht.",
          "Automatisierung kann die Last senken, schafft aber keine Kapazität; welche Kreise physisch am Notstrom- oder Ersatzstromverteiler hängen, bleibt eine Entscheidung bei der Installation.",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "Elektroauto als Speicher",
        content:
          "**Ein Elektroauto kann ein Haus nur versorgen, wenn Auto und Ladegerät beide bidirektional sind; ob eine bestimmte Kombination für die Hausversorgung funktioniert, hängt von den Herstellern und vom Netzbetreiber ab.**",
        items: [
          "Die [FEMP-Seite des US-Energieministeriums zum bidirektionalen Laden](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage) (Seite datiert vom 30. Oktober 2025, gelesen am 22. Dezember 2026) schreibt, dass ein bidirektionales Elektroauto Energie an einen externen Verbraucher abgeben kann, wenn es mit einem gleichwertig fähigen Ladegerät kombiniert wird. Die Hinweise richten sich an US-Behördenflotten.",
          "Dieselbe Seite rät, den zuständigen Versorger früh in die Planung einzubeziehen. Prüfen Sie für ein Haus vor dem Kauf die Unterlagen von Fahrzeug- und Wallbox-Hersteller sowie die Regeln Ihres Netzbetreibers.",
          "Ein Auto ist auch ein Verbraucher: Werfen Sie bei einem Ausfall zuerst das Laden des Elektroautos ab. Vattenfall nennt Wallboxen unter den Geräten, die die Anforderungen an die Notstromversorgung erhöhen.",
        ],
      },
      limits: {
        id: "limits",
        title: "Was das System nicht leistet",
        content:
          "**Ein Heim-Batteriesystem macht ein Haus nicht dauerhaft netzunabhängig, stimmt sich in der Regel nicht mit Nachbarsystemen ab und kann bei einem langen Ausfall oft keine Heiz- oder Kühllasten des ganzen Hauses tragen.**",
        items: [
          "Die Laufzeit ist die nutzbare kWh geteilt durch die Last in kW. Als Rechenbeispiel, nicht als Messung: Ein 13,5-kWh-Speicher, der konstant 0,5 kW liefert, hielte etwa 27 Stunden, vor Umwandlungsverlusten und Reserveeinstellungen.",
          "In der Regel sichert sich jedes Haus für sich ab. Ein System, das mehrere Gebäude versorgt, braucht einen eigenen Controller und ist, wie das LS-Electric-Beispiel oben zeigt, ein gewerbliches Projekt.",
          "Ohne Speicher kommt es auf das Tageslicht an: Die [Seite von Sharp Japan zum Inselbetrieb](https://jp.sharp/sunvista/support/jiritsu/) (gelesen am 22. Dezember 2026) nennt als Bedingung, dass bei Anlagen ohne Speicher nur Strom zur Verfügung steht, solange die Module erzeugen. Prüfen Sie, welcher Fall Ihre Planung ist.",
          "Starke Verbraucher wie Klimaanlage oder Elektroheizung bleiben meist außerhalb der abgesicherten Kreise, sofern Speicher und Wechselrichter nicht dafür ausgelegt sind; lassen Sie sich die Dimensionierung schriftlich geben.",
          "Dieser Leitfaden ist allgemeine Information und keine Elektro- oder Rechtsberatung; fragen Sie einen Elektrofachbetrieb und Ihren Netzbetreiber.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "Häufig gestellte Fragen",
        faqs: [
          { q: "Wie finde ich einen qualifizierten Installateur für einen Batteriespeicher?", a: "Beginnen Sie mit Betrieben, die die in Ihrem Land für Elektroarbeiten vorgeschriebene Berechtigung haben, und prüfen Sie dann Herstellerschulung für Ihre Speichermarke, Versicherung, Gewährleistung und wer Anmeldung und Netzbetreiber-Abstimmung übernimmt. Holen Sie mindestens zwei schriftliche Angebote ein, die auf derselben Liste der abgesicherten Kreise und derselben Art (Notstrom oder Ersatzstrom) beruhen." },
          { q: "Ist ein Heim-Microgrid dasselbe wie ein Inselsystem ohne Netz?", a: "Nein. Nach der DOE-/NREL-Definition (2020, gelesen am 22. Dezember 2026) kann ein Microgrid sich mit dem Netz verbinden und davon trennen. Ein Heim-Microgrid bleibt normalerweise am Netz und läuft nur bei Ausfall im Inselbetrieb; ein Inselsystem hat keinen Netzanschluss. Die Absicherung eines Hauses stimmt sich außerdem in der Regel nicht mit den Systemen der Nachbarn ab." },
          { q: "Versorgen Solaranlage und Speicher mein Haus bei einem Stromausfall?", a: "Nicht automatisch. Laut Vattenfall (gelesen am 22. Dezember 2026) schaltet sich eine herkömmliche netzgekoppelte PV-Anlage bei Stromausfall ab, und ein vorhandener Speicher ändert das nicht von selbst. Für Notstrom oder Ersatzstrom braucht es einen dafür ausgelegten Wechselrichter und eine Umschalteinrichtung; fragen Sie den Installateur, welche Kreise abgedeckt sind." },
          { q: "Wie lange kann ein Heimspeicher mein Haus versorgen?", a: "Das hängt von der nutzbaren kWh im Verhältnis zu Ihrer Last ab. Das Datenblatt des Enphase IQ Battery 5P nennt 5,0 kWh nutzbar, das des Tesla Powerwall 3 (britische Ausgabe) 13,5 kWh nutzbar; die Laufzeit hängt zusätzlich von der Wechselrichterleistung in kW ab. Lassen Sie sich vom Installateur eine Berechnung auf Basis Ihrer eigenen Lastliste geben, statt eine feste Dauer anzunehmen." },
          { q: "Brauche ich Solarmodule, damit die Speicher-Notstromversorgung funktioniert?", a: "Nein. Ein Speicher lässt sich aus dem Netz laden und ohne Solaranlage für den Ausfall nutzen. Mit Modulen kann laut EnergySage-Ratgeber (gelesen am 22. Dezember 2026) ein gut ausgelegtes System den Speicher tagsüber weiter laden, während das Netz ausgefallen ist." },
          { q: "Kann Home Assistant steuern, welche Stromkreise bei Ausfall weiterlaufen?", a: "Home Assistant kann automatisieren, welche über Smart-Steckdosen geschalteten Verbraucher zuerst abgeworfen werden, sobald Ihre Wechselrichter- oder Speicher-Integration den Status „Batteriebetrieb“ meldet. Welche Kreise physisch am Notstromverteiler hängen, ist eine elektrotechnische Entscheidung bei der Installation und lässt sich per Software nicht nachträglich ändern." },
          { q: "Darf ich das selbst installieren?", a: "Notstrom- und Ersatzstromsysteme greifen in die Elektroinstallation ein und erfordern in der Regel einen Elektrofachbetrieb sowie je nach Netzbetreiber eine Anmeldung. Die Vorgaben unterscheiden sich je nach Land und Netzbetreiber; prüfen Sie sie vor Ort. Das ist kein Projekt auf Smart-Steckdosen-Niveau. Dieser Leitfaden ist allgemeine Information und keine Elektro- oder Rechtsberatung; fragen Sie einen Elektrofachbetrieb und Ihren Netzbetreiber." },
          { q: "Was ist der Unterschied zwischen netzgekoppeltem und Hybrid-Wechselrichter?", a: "Ein rein netzgekoppelter Wechselrichter schaltet bei Netzausfall ab; Vattenfall beschreibt das als Sicherheitsmaßnahme. Für Ersatzstrom nennt Vattenfall einen ersatzstromfähigen Hybrid-Wechselrichter, einen kompatiblen Speicher und eine automatische Netztrenneinrichtung." },
          { q: "Soll ich für das ganze Haus oder nur für das Wichtigste dimensionieren?", a: "Ersatzstrom fürs ganze Haus braucht einen stärkeren Wechselrichter und oft mehr Speicher als die Absicherung weniger Geräte, weil starke Verbraucher den kW-Bedarf erhöhen (Vattenfall nennt 10 bis 15 kW oder mehr, wenn Wärmepumpe oder Wallbox dazugehören). Viele Haushalte beginnen mit einer Liste des Wichtigsten; der Installateur kann beide Varianten kalkulieren." },
          { q: "Kann ein Elektroauto mein Haus versorgen?", a: "Nur mit einem bidirektionalen Fahrzeug und einem gleichwertig fähigen Ladegerät, laut FEMP-Seite des US-Energieministeriums (gelesen am 22. Dezember 2026). Prüfen Sie vor dem Kauf die Unterlagen beider Hersteller und die Regeln Ihres Netzbetreibers für die Hausversorgung." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "Weiterführende Artikel",
        items: [
          "[Lokales Energiemanagement im Smart Home](/de/smart-home/local-smart-home-energy-management) — der Überblick, den dieser Artikel ergänzt",
          "[Matter-Integration für Solar-Wechselrichter und Wärmepumpen](/de/smart-home/matter-solar-inverter-heat-pump-integration) — Batterie- und Wechselrichterstatus in Home Assistant bereitstellen",
          "[Beste Balkonkraftwerk-Heimbatterien (USA)](/de/balcony-solar/best-balcony-solar-home-battery-us-2026) — themenübergreifend: aktuelle Batterie-Hardware und Preise",
          "[Brauchen Sie einen Speicher für Balkonsolar?](/de/balcony-solar/do-you-need-a-battery-balcony-solar) — themenübergreifend: Grundlagen der Speicherdimensionierung",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Ihr Zuhause zum Energie-Microgrid machen (2026)",
      description: "Microgrid mit Batteriespeicher im Haus: Notstrom oder Ersatzstrom, Dimensionierung nach kW und kWh, Installateur-Fragen und Lastabwurf mit Home Assistant.",
      url: "https://www.promptquorum.com/de/smart-home/home-as-energy-microgrid",
      inLanguage: "de",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "Heimspeicher Notstrom" }, { '@type': 'Thing', name: "Heim-Microgrid" }, { '@type': 'Thing', name: "Automatisierung bei Stromausfall" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "de",
      mainEntity: [
        { '@type': 'Question', name: "Wie finde ich einen qualifizierten Installateur für einen Batteriespeicher?", acceptedAnswer: { '@type': 'Answer', text: "Beginnen Sie mit Betrieben, die die in Ihrem Land für Elektroarbeiten vorgeschriebene Berechtigung haben, und prüfen Sie dann Herstellerschulung für Ihre Speichermarke, Versicherung, Gewährleistung und wer Anmeldung und Netzbetreiber-Abstimmung übernimmt. Holen Sie mindestens zwei schriftliche Angebote ein, die auf derselben Liste der abgesicherten Kreise und derselben Art (Notstrom oder Ersatzstrom) beruhen." } },
        { '@type': 'Question', name: "Ist ein Heim-Microgrid dasselbe wie ein Inselsystem ohne Netz?", acceptedAnswer: { '@type': 'Answer', text: "Nein. Nach der DOE-/NREL-Definition (2020, gelesen am 22. Dezember 2026) kann ein Microgrid sich mit dem Netz verbinden und davon trennen. Ein Heim-Microgrid bleibt normalerweise am Netz und läuft nur bei Ausfall im Inselbetrieb; ein Inselsystem hat keinen Netzanschluss. Die Absicherung eines Hauses stimmt sich außerdem in der Regel nicht mit den Systemen der Nachbarn ab." } },
        { '@type': 'Question', name: "Versorgen Solaranlage und Speicher mein Haus bei einem Stromausfall?", acceptedAnswer: { '@type': 'Answer', text: "Nicht automatisch. Laut Vattenfall (gelesen am 22. Dezember 2026) schaltet sich eine herkömmliche netzgekoppelte PV-Anlage bei Stromausfall ab, und ein vorhandener Speicher ändert das nicht von selbst. Für Notstrom oder Ersatzstrom braucht es einen dafür ausgelegten Wechselrichter und eine Umschalteinrichtung; fragen Sie den Installateur, welche Kreise abgedeckt sind." } },
        { '@type': 'Question', name: "Wie lange kann ein Heimspeicher mein Haus versorgen?", acceptedAnswer: { '@type': 'Answer', text: "Das hängt von der nutzbaren kWh im Verhältnis zu Ihrer Last ab. Das Datenblatt des Enphase IQ Battery 5P nennt 5,0 kWh nutzbar, das des Tesla Powerwall 3 (britische Ausgabe) 13,5 kWh nutzbar; die Laufzeit hängt zusätzlich von der Wechselrichterleistung in kW ab. Lassen Sie sich vom Installateur eine Berechnung auf Basis Ihrer eigenen Lastliste geben, statt eine feste Dauer anzunehmen." } },
        { '@type': 'Question', name: "Brauche ich Solarmodule, damit die Speicher-Notstromversorgung funktioniert?", acceptedAnswer: { '@type': 'Answer', text: "Nein. Ein Speicher lässt sich aus dem Netz laden und ohne Solaranlage für den Ausfall nutzen. Mit Modulen kann laut EnergySage-Ratgeber (gelesen am 22. Dezember 2026) ein gut ausgelegtes System den Speicher tagsüber weiter laden, während das Netz ausgefallen ist." } },
        { '@type': 'Question', name: "Kann Home Assistant steuern, welche Stromkreise bei Ausfall weiterlaufen?", acceptedAnswer: { '@type': 'Answer', text: "Home Assistant kann automatisieren, welche über Smart-Steckdosen geschalteten Verbraucher zuerst abgeworfen werden, sobald Ihre Wechselrichter- oder Speicher-Integration den Status „Batteriebetrieb“ meldet. Welche Kreise physisch am Notstromverteiler hängen, ist eine elektrotechnische Entscheidung bei der Installation und lässt sich per Software nicht nachträglich ändern." } },
        { '@type': 'Question', name: "Darf ich das selbst installieren?", acceptedAnswer: { '@type': 'Answer', text: "Notstrom- und Ersatzstromsysteme greifen in die Elektroinstallation ein und erfordern in der Regel einen Elektrofachbetrieb sowie je nach Netzbetreiber eine Anmeldung. Die Vorgaben unterscheiden sich je nach Land und Netzbetreiber; prüfen Sie sie vor Ort. Das ist kein Projekt auf Smart-Steckdosen-Niveau. Dieser Leitfaden ist allgemeine Information und keine Elektro- oder Rechtsberatung; fragen Sie einen Elektrofachbetrieb und Ihren Netzbetreiber." } },
        { '@type': 'Question', name: "Was ist der Unterschied zwischen netzgekoppeltem und Hybrid-Wechselrichter?", acceptedAnswer: { '@type': 'Answer', text: "Ein rein netzgekoppelter Wechselrichter schaltet bei Netzausfall ab; Vattenfall beschreibt das als Sicherheitsmaßnahme. Für Ersatzstrom nennt Vattenfall einen ersatzstromfähigen Hybrid-Wechselrichter, einen kompatiblen Speicher und eine automatische Netztrenneinrichtung." } },
        { '@type': 'Question', name: "Soll ich für das ganze Haus oder nur für das Wichtigste dimensionieren?", acceptedAnswer: { '@type': 'Answer', text: "Ersatzstrom fürs ganze Haus braucht einen stärkeren Wechselrichter und oft mehr Speicher als die Absicherung weniger Geräte, weil starke Verbraucher den kW-Bedarf erhöhen (Vattenfall nennt 10 bis 15 kW oder mehr, wenn Wärmepumpe oder Wallbox dazugehören). Viele Haushalte beginnen mit einer Liste des Wichtigsten; der Installateur kann beide Varianten kalkulieren." } },
        { '@type': 'Question', name: "Kann ein Elektroauto mein Haus versorgen?", acceptedAnswer: { '@type': 'Answer', text: "Nur mit einem bidirektionalen Fahrzeug und einem gleichwertig fähigen Ladegerät, laut FEMP-Seite des US-Energieministeriums (gelesen am 22. Dezember 2026). Prüfen Sie vor dem Kauf die Unterlagen beider Hersteller und die Regeln Ihres Netzbetreibers für die Hausversorgung." } },
      ],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-fr.webp',
    title: "Transformer votre maison en microgrid énergétique (2026)",
    seoTitle: "Microgrid domestique : solaire et batterie (2026)",
    intro:
      "Un microgrid domestique est une maison dont les panneaux solaires et la batterie continuent de fonctionner quand le réseau tombe en panne. Un rapport de 2020 du département américain de l'Énergie (DOE) et du NREL cite une maison seule avec solaire et stockage comme un exemple de microgrid à petite échelle ; une fiche du DOE de 2024 précise que certains qualifient un tel système de petit microgrid et réserve elle-même le terme aux systèmes qui relient plusieurs bâtiments. En pratique, ce qui compte, c'est que le système puisse se séparer du réseau et fonctionner en îlotage. Ce guide présente les types de secours, le dimensionnement en kilowatts et en kilowattheures, les questions à poser à l'installateur, les voitures électriques et le délestage avec Home Assistant.",
    metaDescription:
      "Microgrid domestique : types de secours, dimensionnement en kW et kWh, questions à l'installateur, voiture électrique et délestage avec Home Assistant.",
    twitterDescription:
      "Un microgrid domestique garde des circuits choisis sous tension en cas de panne : types de secours, kW et kWh, questions à l'installateur.",
    readTime: "9 min de lecture",
    educationalLevel: 'Intermediate',
    audience: "Propriétaires de maison connectée qui envisagent une batterie de secours en cas de coupure",
    primaryTerm: "microgrid domestique",
    targetKeywords: [
      "microgrid domestique",
      "home microgrid",
      "micro grid maison",
      "batterie de secours panne de courant",
      "onduleur hybride stockage batterie maison",
    ],
    leadAnswerBlock:
      "**Un microgrid domestique est une maison dont les panneaux solaires et la batterie peuvent se séparer du réseau et alimenter des circuits choisis pendant une panne.** Selon le DOE et le NREL, une maison peut y répondre à petite échelle ; une batterie arrêtée avec le réseau, non.",
    quickAnswerTop: {
      fr: {
        question: "Puis-je transformer ma maison en microgrid énergétique ?",
        answer:
          "Oui, si le système peut fonctionner en îlotage : panneaux solaires, batterie et onduleur compatible secours qui se sépare du réseau et alimente des circuits choisis. Un rapport DOE et NREL de 2020 (lu le 22 décembre 2026) cite une maison seule avec solaire et stockage comme un cas de microgrid à petite échelle, alors qu'une fiche du DOE de 2024 (lue le 22 décembre 2026) indique que certains seulement y voient un petit microgrid et emploie le terme pour des systèmes multi-bâtiments. Selon le guide allemand de Vattenfall (lu le 22 décembre 2026), une installation photovoltaïque classique raccordée au réseau s'arrête en cas de coupure, et une batterie seule ne change pas cela automatiquement. Lisez la capacité en kWh et la puissance de l'onduleur en kW dans la fiche technique, puis comparez-les à votre liste de charges.",
        bullets: [
          "Critère du microgrid : la maison peut se séparer du réseau et continuer à fonctionner (DOE et NREL, 2020)",
          "Le solaire classique raccordé au réseau s'arrête en cas de coupure ; le secours demande un onduleur prévu pour cela",
          "Quatre types : sans secours, circuits essentiels, toute la maison, site isolé",
          "Les kWh fixent la durée, les kW fixent ce qui tourne en même temps",
          "Home Assistant peut délester des charges, mais le câblage est fixé à l'installation",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "Ce que « microgrid domestique » signifie", anchor: "what-it-means" },
      { label: "Quatre types de secours", anchor: "backup-types" },
      { label: "Dimensionner un système de secours", anchor: "sizing" },
      { label: "Choisir un installateur", anchor: "choosing-installer" },
      { label: "Automatiser la priorité des circuits", anchor: "automating-priority" },
      { label: "Voiture électrique et secours", anchor: "electric-cars" },
      { label: "Ce que ce système ne fait pas", anchor: "limits" },
      { label: "FAQ", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Un microgrid domestique est une maison dont les panneaux solaires et la batterie peuvent se séparer du réseau et alimenter des circuits choisis pendant une panne ; une batterie qui s'arrête quand le réseau tombe n'en fait pas partie." },
      { type: 'plain-terms', content: "Le mot « microgrid » désigne tout, d'un site industriel à une maison avec batterie. La définition du département américain de l'Énergie repose sur la capacité à se séparer du réseau et à continuer de fonctionner, ce qu'une maison seule peut remplir à petite échelle selon un rapport DOE et NREL de 2020, alors qu'une fiche du DOE de 2024 emploie le terme pour des systèmes reliant plusieurs bâtiments. Ce guide explique ce qu'il faut pour cela : le bon onduleur, une liste de circuits secourus, un dimensionnement en kWh et en kW et l'automatisation dans Home Assistant." },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        items: [
          "Un microgrid peut se connecter au réseau et s'en séparer ; selon le DOE et le NREL (2020), cet îlotage le définit, et une maison seule avec solaire et stockage en est un exemple à petite échelle, même si une fiche du DOE de 2024 dit que certains seulement y voient un microgrid",
          "Selon Vattenfall, une installation photovoltaïque classique raccordée au réseau s'arrête en cas de coupure, et une batterie seule n'y change rien",
          "Quatre types de secours : aucun, circuits essentiels, toute la maison et site isolé ; demandez lequel décrit un devis",
          "Dimensionner les kWh (combien de temps) et les kW (ce qui tourne en même temps) à partir d'une liste de charges écrite",
          "Home Assistant peut délester des charges ; les circuits secourus sont fixés par le câblage",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "Ce que « microgrid domestique » signifie",
        content:
          "**Un microgrid domestique est une maison qui peut se séparer du réseau et fonctionner avec ses propres panneaux solaires et sa batterie ; dans la définition du DOE et du NREL, cette capacité d'îlotage est ce qui fait un microgrid.**",
        items: [
          "Le DOE Microgrid Exchange Group définit un microgrid (traduction libre) comme un ensemble de charges interconnectées et de ressources énergétiques distribuées dans des limites électriques clairement définies, qui agit comme une entité unique pilotable vis-à-vis du réseau et peut se connecter au réseau et s'en déconnecter (cité dans le [rapport DOE et NREL « Voices of Experience: Microgrids for Resiliency »](https://www.energy.gov/documents/voices-experience-microgrids-resiliency), novembre 2020, lu le 22 décembre 2026).",
          "Le même rapport décrit un microgrid ou nanogrid « derrière le compteur », généralement limité à un seul bâtiment, avec pour exemple un client résidentiel disposant de solaire et de stockage associés à un onduleur intelligent : une maison seule peut donc répondre à la définition à petite échelle.",
          "Une [fiche du DOE (Grid Deployment Office)](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf) (« Microgrid Overview », janvier 2024, lue le 22 décembre 2026) est plus prudente : elle indique que l'association de solaire et de stockage pour un seul bâtiment derrière le compteur « peut être considérée par certains comme un petit microgrid », mais que le document emploie lui-même « microgrid » pour des systèmes plus complexes reliant plusieurs bâtiments ou installations (traduction libre). Qu'une maison seule compte comme microgrid dépend donc de qui définit le terme.",
          "Une batterie qui ne fonctionne que tant que le réseau est présent ne passe pas ce test. Le [guide de Vattenfall en allemand](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall) (créé le 27 octobre 2026, lu le 22 décembre 2026) indique qu'une installation photovoltaïque classique raccordée au réseau s'éteint en cas de coupure et qu'une batterie existante ne change pas cela automatiquement.",
          "Les microgrids commerciaux reposent sur le même principe à plus grande échelle. [Money Today](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501) (14 février 2026) décrit le microgrid de LS Electric à Uiwang, en Corée du Sud : il fonctionne normalement raccordé au réseau, s'en sépare en ouvrant un disjoncteur, une batterie prend le relais immédiatement et un contrôleur de microgrid gère la séparation et la reconnexion.",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "Quatre types de secours",
        content:
          "**Les systèmes solaires avec batterie se comportent différemment pendant une panne : certains n'alimentent rien, d'autres quelques circuits, d'autres toute la maison, et les sites isolés se passent du réseau ; demandez donc quel type décrit un devis.**",
        items: [
          "Sans secours (raccordé au réseau uniquement) : l'onduleur se déconnecte quand il détecte une panne du réseau. Les deux guides de Vattenfall en allemand sur l'alimentation de secours ([« Notstrom und Ersatzstrom »](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom), créé le 24 septembre 2026, et [« PV-Anlage bei Stromausfall »](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall), créé le 27 octobre 2026 ; lus le 22 décembre 2026) y voient une mesure de sécurité, afin qu'aucun courant de l'installation ne parte dans le réseau public pendant que des équipes y travaillent.",
          "Secours de circuits essentiels : la batterie alimente un circuit ou un tableau séparé qui regroupe les charges choisies. Le [guide d'EnergySage](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/) (page datée du 25 août 2026, lu le 22 décembre 2026) indique que certains systèmes sont configurés pour les « essential loads » et que la plupart des installations de batterie passent par un tableau de charges critiques.",
          "Secours de toute la maison : un dispositif de commutation sépare la maison du réseau et alimente tous les circuits ou la plupart. Vattenfall indique qu'il faut pour cela un onduleur hybride compatible secours, une batterie compatible et un dispositif de déconnexion automatique du réseau, et que même alors tous les appareils ne peuvent pas fonctionner en même temps.",
          "Site isolé (hors réseau) : aucun raccordement au réseau. C'est un autre projet, avec d'autres questions d'autorisation, de gestionnaire de réseau et de dimensionnement ; ce guide ne le traite pas.",
          "Deux détails distinguent des devis d'apparence semblable : le nombre de phases secourues (Vattenfall indique que les solutions de secours monophasées ne permettent souvent pas, ou seulement en partie, d'utiliser cuisinière électrique, pompe à chaleur et borne de recharge) et le caractère automatique ou manuel de la bascule.",
        ],
      },
      sizing: {
        id: "sizing",
        title: "Dimensionner un système de secours",
        content:
          "**La durée de secours est le nombre de kilowattheures de la batterie divisé par la charge alimentée, et ce qui tourne en même temps est plafonné par la puissance en kilowatts de l'onduleur ; dimensionnez les deux valeurs à partir d'une liste de charges écrite.**",
        items: [
          "Commencez par la liste de charges : notez pour chaque appareil essentiel les watts et les heures par jour (watts x heures / 1000 = kWh par jour). Le guide américain d'EnergySage (lu le 22 décembre 2026) détaille un exemple d'environ 210 W en continu, soit environ 5 kWh par jour.",
          "Lisez séparément la capacité (kWh) et la puissance (kW) dans la fiche technique. La [fiche de l'Enphase IQ Battery 5P pour l'Amérique du Nord](https://enphase.com/download/iq-battery-5p-data-sheet) (édition du 6 mai 2025, lue le 22 décembre 2026) indique 5,0 kWh utilisables et jusqu'à 3,84 kVA en continu à 240 VAC, et précise que le secours n'est pas pris en charge en monophasé 208 V.",
          "La [fiche du Tesla Powerwall 3](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf) (édition britannique, lue le 22 décembre 2026) indique 13,5 kWh d'énergie de batterie utilisable en courant alternatif par unité et, pour un système de quatre unités Powerwall 3 au plus plus trois unités d'extension au plus (sept unités au total), jusqu'à 94,5 kWh et 44 kW en continu. Le nombre d'unités et les performances varient selon le marché ; lisez la fiche pour votre marché.",
          "Les gros consommateurs relèvent plus des kW que des kWh : selon Vattenfall, ajouter une pompe à chaleur ou une borne de recharge au secours peut faire monter le besoin à 10 à 15 kW ou davantage. Les installateurs laissent souvent la climatisation centrale, la cuisinière électrique et le sèche-linge hors de la liste des circuits secourus, sauf s'ils les dimensionnent.",
          "Les panneaux aident à la récupération plutôt que pendant les premières heures : selon le guide d'EnergySage, un système de secours bien conçu peut tenir plusieurs jours tant que le soleil recharge la batterie. En hiver ou par temps couvert, comptez sur la batterie seule.",
          "Ce guide n'indique pas de prix : les prix installés et les aides varient selon le pays et évoluent ; demandez des devis détaillés fondés sur la même liste de charges.",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "Choisir un installateur de batterie domestique",
        content:
          "**Un système de batterie de secours relié à votre tableau électrique doit être posé par un électricien ou un installateur solaire et stockage habilité ; avant de signer, vérifiez l'habilitation, la formation du fabricant pour votre marque de batterie et qui s'occupe des autorisations et de la demande au gestionnaire de réseau.**",
        items: [
          "Dites quel type vous voulez : demandez si le devis porte sur un secours (et sur quels circuits) ou seulement sur du stockage, car les deux ne sont ni câblés ni facturés de la même façon.",
          "Vérifiez d'abord l'habilitation : demandez la qualification exigée dans votre pays pour les travaux électriques et confirmez-la auprès de l'organisme compétent plutôt que sur le site de l'installateur.",
          "Les certifications sont un signal secondaire : le [site de NABCEP](https://www.nabcep.org/about-us/) (lu le 22 décembre 2026) décrit son objectif comme le développement de programmes volontaires de certification et de qualification ; ce n'est donc pas une habilitation légale. Les installateurs formés par un fabricant (par exemple pour Tesla, Enphase ou SolarEdge) peuvent compter pour la garantie ; confirmez les conditions exactes auprès du fabricant.",
          "Demandez qui fait le travail et les démarches : si des sous-traitants réalisent les travaux électriques, qui dépose la demande auprès du gestionnaire de réseau et organise l'inspection. Les exigences et les délais varient selon le gestionnaire de réseau.",
          "Faites écrire le périmètre : liste des circuits secourus, modèles de batterie et d'onduleur, calcul de charge derrière le dimensionnement, garantie de main-d'œuvre et attestation d'assurance responsabilité civile. Comparez au moins deux devis fondés sur la même liste de circuits.",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "Automatiser la priorité des circuits",
        content:
          "**Home Assistant peut délester automatiquement les charges peu prioritaires sur batterie, ce qui peut prolonger une batterie limitée pendant une panne ; il s'appuie sur les mêmes schémas que les exemples de décalage de charge du guide sur la gestion locale de l'énergie.**",
        items: [
          "Une automatisation déclenchée par l'état « sur batterie » (disponible dès que l'intégration de votre onduleur ou de votre batterie le fournit ; voir le guide sur l'intégration Matter des onduleurs) peut couper les prises connectées non essentielles.",
          "Fixez des priorités : gardez le réfrigérateur et le réseau, et délestez d'abord le superflu (éclairage non essentiel, appareils de loisirs, recharge de la voiture électrique).",
          "Le guide d'EnergySage (lu le 22 décembre 2026) note que certains systèmes récents utilisent un logiciel de gestion de charge à la place d'un tableau de charges critiques dédié, et délestent les charges peu prioritaires lors des pointes. Le délestage logiciel s'ajoute à la conception électrique et ne la remplace pas.",
          "L'automatisation peut réduire la charge mais n'ajoute pas de capacité, et les circuits câblés au tableau de secours restent une décision d'installation.",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "Voiture électrique et secours",
        content:
          "**Une voiture électrique ne peut alimenter une maison que si la voiture et la borne sont toutes deux bidirectionnelles ; que cette association fonctionne pour le secours domestique dépend des fabricants et du gestionnaire de réseau.**",
        items: [
          "La [page FEMP du département américain de l'Énergie sur la charge bidirectionnelle](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage) (page datée du 30 octobre 2025, lue le 22 décembre 2026) indique qu'une voiture électrique bidirectionnelle peut fournir de l'énergie à une charge externe lorsqu'elle est associée à une borne de capacité équivalente. Ses recommandations s'adressent aux flottes fédérales américaines.",
          "La même page conseille de contacter tôt le fournisseur d'électricité dans la planification. Pour une maison, consultez la documentation du constructeur de la voiture et de celui de la borne ainsi que les règles de votre gestionnaire de réseau avant tout achat.",
          "Une voiture est aussi une charge : délestez d'abord la recharge pendant une panne. Le guide de Vattenfall cite les bornes de recharge parmi les appareils qui augmentent les exigences du secours.",
        ],
      },
      limits: {
        id: "limits",
        title: "Ce que ce système ne fait pas",
        content:
          "**Un système de batterie de secours ne rend pas une maison indépendante du réseau sur la durée, ne se coordonne généralement pas avec les systèmes des voisins et ne peut souvent pas alimenter le chauffage ou la climatisation de toute la maison lors d'une longue coupure.**",
        items: [
          "L'autonomie est le nombre de kWh utilisables divisé par la charge en kW. À titre d'illustration, et non de mesure, une batterie de 13,5 kWh qui alimente une charge constante de 0,5 kW tiendrait environ 27 heures, avant pertes de conversion et réglages de réserve.",
          "Le secours de chaque maison est généralement indépendant de celui d'un voisin. Un système qui dessert plusieurs bâtiments exige son propre contrôleur et, comme le montre l'exemple de LS Electric plus haut, relève d'un projet commercial.",
          "Sans batterie, la lumière du jour compte : la [page de Sharp Japon sur le fonctionnement autonome](https://jp.sharp/sunvista/support/jiritsu/) (lue le 22 décembre 2026) indique que sans batterie, l'électricité n'est disponible que tant que les panneaux produisent. Vérifiez à quel cas correspond votre projet.",
          "Les gros consommateurs comme la climatisation centrale ou le chauffage électrique sont souvent exclus de la liste des circuits secourus, sauf si la batterie et l'onduleur sont dimensionnés pour eux ; demandez un dimensionnement écrit.",
          "Ce guide est une information générale, pas un conseil en électricité ni un conseil juridique ; consultez un électricien habilité et votre gestionnaire de réseau.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "Questions fréquentes",
        faqs: [
          { q: "Comment trouver un installateur de batterie domestique qualifié ?", a: "Commencez par les installateurs qui détiennent l'habilitation exigée dans votre pays pour les travaux électriques, puis vérifiez la formation du fabricant pour votre marque de batterie, l'assurance, la garantie de main-d'œuvre et qui gère les autorisations et la demande au gestionnaire de réseau. Obtenez au moins deux devis écrits fondés sur la même liste de circuits essentiels et le même type de secours." },
          { q: "Un microgrid domestique est-il la même chose qu'un site hors réseau ?", a: "Non. Selon la définition du DOE et du NREL (2020, lue le 22 décembre 2026), un microgrid peut se connecter au réseau et s'en séparer. Un microgrid domestique reste normalement raccordé et passe en îlotage pendant une panne ; une maison hors réseau n'a pas de raccordement. Le secours d'une maison ne se coordonne généralement pas non plus avec celui de ses voisins." },
          { q: "Mes panneaux solaires et ma batterie alimenteront-ils la maison pendant une coupure ?", a: "Pas automatiquement. Selon Vattenfall (lu le 22 décembre 2026), une installation photovoltaïque classique raccordée au réseau s'arrête en cas de coupure, et une batterie existante n'y change rien d'elle-même. Le secours exige un onduleur prévu pour cela et un dispositif de commutation ; demandez à l'installateur quels circuits sont couverts." },
          { q: "Combien de temps une batterie domestique peut-elle alimenter ma maison ?", a: "Cela dépend des kWh utilisables par rapport à votre charge. La fiche de l'Enphase IQ Battery 5P indique 5,0 kWh utilisables et celle du Tesla Powerwall 3 (édition britannique) 13,5 kWh utilisables ; l'autonomie dépend aussi de la puissance de l'onduleur en kW. Demandez à l'installateur un calcul fondé sur votre propre liste de charges plutôt que de supposer une durée fixe." },
          { q: "Ai-je besoin de panneaux solaires pour que le secours par batterie fonctionne ?", a: "Non. Une batterie peut être chargée depuis le réseau et servir au secours sans solaire. Avec des panneaux, le guide d'EnergySage (lu le 22 décembre 2026) indique qu'un système de secours bien conçu peut continuer à recharger la batterie en journée pendant que le réseau est coupé." },
          { q: "Home Assistant peut-il choisir quels circuits restent alimentés pendant une panne ?", a: "Home Assistant peut automatiser quelles charges commandées par prise connectée sont délestées en premier une fois que l'intégration de votre onduleur ou de votre batterie signale l'état « sur batterie ». Les circuits câblés au tableau de secours relèvent d'une décision électrique prise à l'installation, qu'un logiciel ne change pas après coup." },
          { q: "Puis-je l'installer moi-même ?", a: "Les systèmes de secours reliés au tableau électrique d'une maison exigent en général un électricien habilité et, dans de nombreuses régions, une déclaration ou une autorisation auprès du gestionnaire de réseau. Les règles diffèrent selon le pays et le gestionnaire ; renseignez-vous localement. Ce n'est pas un projet de niveau prise connectée. Ce guide est une information générale, pas un conseil en électricité ni un conseil juridique ; consultez un électricien habilité et votre gestionnaire de réseau." },
          { q: "Quelle différence entre un onduleur réseau et un onduleur hybride ici ?", a: "Un onduleur uniquement raccordé au réseau s'arrête pendant une panne ; Vattenfall y voit une mesure de sécurité. Pour un secours de toute la maison, Vattenfall cite un onduleur hybride compatible secours, une batterie compatible et un dispositif de déconnexion automatique du réseau." },
          { q: "Dois-je dimensionner pour toute la maison ou seulement l'essentiel ?", a: "Le secours de toute la maison demande un onduleur plus puissant et souvent plus de batterie que l'essentiel seul, car les gros consommateurs relèvent le besoin en kW (Vattenfall cite 10 à 15 kW ou plus si une pompe à chaleur ou une borne de recharge est incluse). Beaucoup de foyers commencent par une liste de l'essentiel ; l'installateur peut chiffrer les deux options." },
          { q: "Une voiture électrique peut-elle alimenter ma maison ?", a: "Seulement avec une voiture bidirectionnelle et une borne de capacité équivalente, selon la page FEMP du département américain de l'Énergie (lue le 22 décembre 2026). Consultez avant l'achat la documentation des deux fabricants et les règles de votre gestionnaire de réseau pour un usage domestique." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "Pour aller plus loin",
        items: [
          "[Gestion locale de l'énergie dans la maison connectée](/fr/smart-home/local-smart-home-energy-management) — la vue d'ensemble que cet article prolonge",
          "[Intégration Matter des onduleurs solaires et pompes à chaleur](/fr/smart-home/matter-solar-inverter-heat-pump-integration) — exposer l'état de la batterie et de l'onduleur à Home Assistant",
          "[Meilleures batteries domestiques pour le solaire de balcon (États-Unis)](/fr/balcony-solar/best-balcony-solar-home-battery-us-2026) — inter-cluster : matériel et prix actuels des batteries",
          "[Faut-il une batterie pour le solaire de balcon ?](/fr/balcony-solar/do-you-need-a-battery-balcony-solar) — inter-cluster : bases du dimensionnement des batteries",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Transformer votre maison en microgrid énergétique (2026)",
      description: "Microgrid domestique : types de secours, dimensionnement en kW et kWh, questions à l'installateur, voiture électrique et délestage avec Home Assistant.",
      url: "https://www.promptquorum.com/fr/smart-home/home-as-energy-microgrid",
      inLanguage: "fr",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "Batterie de secours domestique" }, { '@type': 'Thing', name: "Microgrid domestique" }, { '@type': 'Thing', name: "Automatisation en cas de panne" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "fr",
      mainEntity: [
        { '@type': 'Question', name: "Comment trouver un installateur de batterie domestique qualifié ?", acceptedAnswer: { '@type': 'Answer', text: "Commencez par les installateurs qui détiennent l'habilitation exigée dans votre pays pour les travaux électriques, puis vérifiez la formation du fabricant pour votre marque de batterie, l'assurance, la garantie de main-d'œuvre et qui gère les autorisations et la demande au gestionnaire de réseau. Obtenez au moins deux devis écrits fondés sur la même liste de circuits essentiels et le même type de secours." } },
        { '@type': 'Question', name: "Un microgrid domestique est-il la même chose qu'un site hors réseau ?", acceptedAnswer: { '@type': 'Answer', text: "Non. Selon la définition du DOE et du NREL (2020, lue le 22 décembre 2026), un microgrid peut se connecter au réseau et s'en séparer. Un microgrid domestique reste normalement raccordé et passe en îlotage pendant une panne ; une maison hors réseau n'a pas de raccordement. Le secours d'une maison ne se coordonne généralement pas non plus avec celui de ses voisins." } },
        { '@type': 'Question', name: "Mes panneaux solaires et ma batterie alimenteront-ils la maison pendant une coupure ?", acceptedAnswer: { '@type': 'Answer', text: "Pas automatiquement. Selon Vattenfall (lu le 22 décembre 2026), une installation photovoltaïque classique raccordée au réseau s'arrête en cas de coupure, et une batterie existante n'y change rien d'elle-même. Le secours exige un onduleur prévu pour cela et un dispositif de commutation ; demandez à l'installateur quels circuits sont couverts." } },
        { '@type': 'Question', name: "Combien de temps une batterie domestique peut-elle alimenter ma maison ?", acceptedAnswer: { '@type': 'Answer', text: "Cela dépend des kWh utilisables par rapport à votre charge. La fiche de l'Enphase IQ Battery 5P indique 5,0 kWh utilisables et celle du Tesla Powerwall 3 (édition britannique) 13,5 kWh utilisables ; l'autonomie dépend aussi de la puissance de l'onduleur en kW. Demandez à l'installateur un calcul fondé sur votre propre liste de charges plutôt que de supposer une durée fixe." } },
        { '@type': 'Question', name: "Ai-je besoin de panneaux solaires pour que le secours par batterie fonctionne ?", acceptedAnswer: { '@type': 'Answer', text: "Non. Une batterie peut être chargée depuis le réseau et servir au secours sans solaire. Avec des panneaux, le guide d'EnergySage (lu le 22 décembre 2026) indique qu'un système de secours bien conçu peut continuer à recharger la batterie en journée pendant que le réseau est coupé." } },
        { '@type': 'Question', name: "Home Assistant peut-il choisir quels circuits restent alimentés pendant une panne ?", acceptedAnswer: { '@type': 'Answer', text: "Home Assistant peut automatiser quelles charges commandées par prise connectée sont délestées en premier une fois que l'intégration de votre onduleur ou de votre batterie signale l'état « sur batterie ». Les circuits câblés au tableau de secours relèvent d'une décision électrique prise à l'installation, qu'un logiciel ne change pas après coup." } },
        { '@type': 'Question', name: "Puis-je l'installer moi-même ?", acceptedAnswer: { '@type': 'Answer', text: "Les systèmes de secours reliés au tableau électrique d'une maison exigent en général un électricien habilité et, dans de nombreuses régions, une déclaration ou une autorisation auprès du gestionnaire de réseau. Les règles diffèrent selon le pays et le gestionnaire ; renseignez-vous localement. Ce n'est pas un projet de niveau prise connectée. Ce guide est une information générale, pas un conseil en électricité ni un conseil juridique ; consultez un électricien habilité et votre gestionnaire de réseau." } },
        { '@type': 'Question', name: "Quelle différence entre un onduleur réseau et un onduleur hybride ici ?", acceptedAnswer: { '@type': 'Answer', text: "Un onduleur uniquement raccordé au réseau s'arrête pendant une panne ; Vattenfall y voit une mesure de sécurité. Pour un secours de toute la maison, Vattenfall cite un onduleur hybride compatible secours, une batterie compatible et un dispositif de déconnexion automatique du réseau." } },
        { '@type': 'Question', name: "Dois-je dimensionner pour toute la maison ou seulement l'essentiel ?", acceptedAnswer: { '@type': 'Answer', text: "Le secours de toute la maison demande un onduleur plus puissant et souvent plus de batterie que l'essentiel seul, car les gros consommateurs relèvent le besoin en kW (Vattenfall cite 10 à 15 kW ou plus si une pompe à chaleur ou une borne de recharge est incluse). Beaucoup de foyers commencent par une liste de l'essentiel ; l'installateur peut chiffrer les deux options." } },
        { '@type': 'Question', name: "Une voiture électrique peut-elle alimenter ma maison ?", acceptedAnswer: { '@type': 'Answer', text: "Seulement avec une voiture bidirectionnelle et une borne de capacité équivalente, selon la page FEMP du département américain de l'Énergie (lue le 22 décembre 2026). Consultez avant l'achat la documentation des deux fabricants et les règles de votre gestionnaire de réseau pour un usage domestique." } },
      ],
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-ja.webp',
    title: "家をエネルギーマイクログリッドに変える（2026年）",
    seoTitle: "家庭用マイクログリッド：太陽光と蓄電池（2026年）",
    intro:
      "家庭用マイクログリッドとは、系統が止まっても太陽光発電と蓄電池で動き続けられる住宅のことです。米国エネルギー省（DOE）とNRELの2020年の報告書は、太陽光と蓄電池を備えた1軒の住宅をマイクログリッドの小規模な例の1つに挙げています。一方、DOEの2024年のファクトシートは、そのようなシステムを小規模なマイクログリッドと見なす人もいると述べ、この用語自体は複数の建物をつなぐシステムに使っています。実際に重要なのは、系統から切り離して自立運転できるかどうかです。本ガイドでは、停電対策の種類、kWとkWhによる容量の考え方、施工業者への質問、電気自動車、Home Assistantによる負荷の自動遮断を扱います。",
    metaDescription:
      "家庭用マイクログリッド：全負荷型と特定負荷型、kWとkWhの考え方、施工業者への質問、EVとHome Assistantの負荷制御を解説します。",
    twitterDescription:
      "家庭用マイクログリッドは停電時に選んだ回路を動かし続けます。全負荷型と特定負荷型、kWとkWh、施工業者への質問を解説。",
    readTime: "9分で読めます",
    educationalLevel: 'Intermediate',
    audience: "停電時の備えとして蓄電池の自立運転機能を検討しているスマートホーム所有者",
    primaryTerm: "家庭用マイクログリッド",
    targetKeywords: [
      "家庭用マイクログリッド",
      "マイクログリッド 戸建て住宅",
      "蓄電池 自立運転 停電",
      "全負荷型 特定負荷型 違い",
      "太陽光 蓄電池 停電時 使える家電",
    ],
    leadAnswerBlock:
      "**家庭用マイクログリッドとは、太陽光発電と蓄電池が系統から切り離され、停電中も選んだ回路に給電し続けられる住宅のことです。**DOEとNRELの例では、1軒の住宅でも小規模ならこの定義に当てはまりますが、系統停止で止まる蓄電池は当てはまりません。",
    quickAnswerTop: {
      ja: {
        question: "自宅をエネルギーマイクログリッドに変えることはできますか？",
        answer:
          "自立運転できるシステムであれば可能です。太陽光パネル、蓄電池、そして停電時に系統から切り離して選んだ回路に給電できるパワーコンディショナーがその構成です。DOEとNRELの2020年の報告書（2026年12月22日に読み取った）は、太陽光と蓄電池を備えた1軒の住宅を小規模なマイクログリッドの例として挙げていますが、DOEの2024年のファクトシート（2026年12月22日に読み取った）は、そうしたシステムを小規模なマイクログリッドと見なす人もいると述べ、この用語自体は複数の建物をつなぐシステムに使っています。ヴァッテンフォールのドイツ語ガイド（2026年12月22日に読み取った）によれば、一般的な系統連系の太陽光発電は停電時に停止し、蓄電池があるだけでは自動的には変わりません。データシートで蓄電容量（kWh）と出力（kW）を確認し、停電時に使いたい機器の一覧と照らし合わせてください。",
        bullets: [
          "マイクログリッドの条件：系統から切り離して動き続けられること（DOEとNREL、2020年）",
          "一般的な系統連系の太陽光発電は停電時に停止するため、停電対策には対応したパワーコンディショナーが必要",
          "4種類：停電対策なし、特定の回路だけ、家全体、系統に接続しない独立型",
          "kWhは使える時間、kWは同時に使える機器を決める",
          "Home Assistantは負荷の自動遮断に使えるが、停電時に給電する回路は施工時の配線で決まる",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "「家庭用マイクログリッド」の意味", anchor: "what-it-means" },
      { label: "停電対策の4種類", anchor: "backup-types" },
      { label: "蓄電システムの容量の考え方", anchor: "sizing" },
      { label: "施工業者の選び方", anchor: "choosing-installer" },
      { label: "回路の優先順位を自動化する", anchor: "automating-priority" },
      { label: "電気自動車と停電対策", anchor: "electric-cars" },
      { label: "このシステムにできないこと", anchor: "limits" },
      { label: "よくある質問", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "家庭用マイクログリッドとは、太陽光発電と蓄電池が系統から切り離され、停電中も選んだ回路に給電し続けられる住宅のことで、停電時に停止する蓄電池は含まれません。" },
      { type: 'plain-terms', content: "「マイクログリッド」は、工場や団地の大規模なものから、蓄電池を備えた1軒の住宅まで幅広く使われる言葉です。米国エネルギー省の定義は、系統から切り離して動き続けられるかどうかに着目しています。2020年のDOEとNRELの報告書は1軒の住宅を小規模な例に数えますが、2024年のDOEのファクトシートはこの用語を複数の建物をつなぐシステムに使っています。本ガイドでは、そのために住宅に必要なもの、つまり対応したパワーコンディショナー、停電時に給電する回路の一覧、kWhとkWによる容量の考え方、Home Assistantによる自動化を説明します。" },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "要約",
        isTldr: true,
        items: [
          "マイクログリッドは系統と接続・切り離しができるもので、DOEとNREL（2020年）によればこの自立運転が条件であり、太陽光と蓄電池を備えた1軒の住宅は小規模な例の1つですが、DOEの2024年のファクトシートはそれをマイクログリッドと見なすのは一部の人だと述べている",
          "ヴァッテンフォールによれば、一般的な系統連系の太陽光発電は停電時に停止し、蓄電池だけでは変わらない",
          "4種類：停電対策なし、特定負荷型、全負荷型、独立型。見積もりがどれを指すか確認する",
          "kWh（使える時間）とkW（同時に使える機器）を、書面の使用機器リストと照らして決める",
          "Home Assistantで負荷を自動遮断できるが、給電する回路は配線で決まる",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "「家庭用マイクログリッド」の意味",
        content:
          "**家庭用マイクログリッドとは、系統から切り離され、自前の太陽光発電と蓄電池で動き続けられる住宅のことで、DOEとNRELの定義では、この自立運転できることがマイクログリッドの条件です。**",
        items: [
          "DOE Microgrid Exchange Groupは、マイクログリッドを、明確な電気的境界内にある相互接続された負荷と分散型エネルギー資源の集まりで、系統に対して1つの制御可能な主体として振る舞い、系統と接続・切り離しができるものと定義しています（意訳。DOEとNRELの[報告書「Voices of Experience: Microgrids for Resiliency」](https://www.energy.gov/documents/voices-experience-microgrids-resiliency)、2020年11月に引用、2026年12月22日に読み取った）。",
          "同じ報告書は、通常は1つの建物を対象とする「メーターの裏側」のマイクログリッド（ナノグリッド）を挙げ、例として太陽光と蓄電池をスマートインバーターと組み合わせた住宅の需要家を示しています。したがって1軒の住宅でも、小規模ならこの定義に当てはまります。",
          "[DOEグリッド展開オフィス（Grid Deployment Office）のファクトシート](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf)（「Microgrid Overview」、2024年1月、2026年12月22日に読み取った）はより慎重です。メーターの裏側で1棟の建物を支える太陽光と蓄電池の組み合わせは「一部には小規模なマイクログリッドと見なされることがある」としつつ、この文書自体は、複数の建物や施設をつなぐより複雑なシステムを指して「microgrid」と呼ぶとしています（意訳）。したがって、1軒の住宅がマイクログリッドに当たるかどうかは、誰がこの用語を定義するかによって変わります。",
          "系統がある間しか動かない蓄電池は、この条件を満たしません。[ヴァッテンフォールのドイツ語ガイド](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall)（2026年10月27日作成、2026年12月22日に読み取った）は、一般的な系統連系の太陽光発電は停電時に自動で停止し、蓄電池が既にあってもそれだけでは変わらないと述べています。",
          "事業用のマイクログリッドも同じ仕組みを大きな規模で使います。[マネートゥデイ](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501)（Money Today、2026年2月14日）は、韓国・義王市のLS ELECTRICのマイクログリッドを紹介しています。通常は系統に接続して運転し、遮断器を開いて系統から切り離すと蓄電池がすぐに電力を引き継ぎ、マイクログリッドコントローラーが切り離しと再連系を管理します。",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "停電対策の4種類",
        content:
          "**太陽光発電と蓄電池のシステムは停電時の動きが異なり、何も動かないもの、一部の回路だけ動くもの、家全体が動くもの、系統に接続しない独立型があるため、見積もりがどれを指すか確認してください。**",
        items: [
          "停電対策なし（系統連系のみ）：系統の停止を検知するとパワーコンディショナーが切り離されます。ヴァッテンフォールの停電時電力に関する2つのドイツ語ガイド（[「Notstrom und Ersatzstrom」](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom)は2026年9月24日作成、[「PV-Anlage bei Stromausfall」](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall)は2026年10月27日作成、いずれも2026年12月22日に読み取った）は、系統の作業中に設備から公共の系統へ電気が流れないようにする安全上の措置と説明しています。",
          "特定負荷型：蓄電池が、あらかじめ選んだ回路（コンセント）だけに給電します。[エコ発電本舗の解説記事](https://www.taiyoko-kakaku.jp/archives/1080477.html)（2026年12月22日に読み取った）によれば、導入費用を抑えやすい一方、停電時に使えるコンセントや家電が限定されるため、どのコンセントを非常用にするかを事前に決めておくことが重要です。",
          "全負荷型：家全体の機器に給電できるタイプです。同記事によれば、停電時も安心して生活を送りやすい反面、導入コストが高いとされています。ヴァッテンフォールは、家全体を給電するには、停電対応のハイブリッドインバーター、対応する蓄電池、自動の系統切り離し装置が必要で、それでもすべての機器を同時には使えないと述べています。",
          "独立型（オフグリッド）：系統に接続しません。許可、電力会社との協議、容量の考え方が異なる別のプロジェクトであり、本ガイドでは扱いません。",
          "似た見積もりを分ける点は2つあります。給電する相数（ヴァッテンフォールは、単相の非常用電源では電気コンロ、ヒートポンプ、充電器を使えないか、使えても制限付きになることが多いと述べています）と、切り替えが自動か手動か、そして切り替え時間です。エコ発電本舗の別の解説記事（[蓄電池の「停電検知」は何秒？家電への影響を解説](https://www.taiyoko-kakaku.jp/archives/1121188.html)、2026年6月23日投稿、2026年12月22日に読み取った）は、切り替えに1〜2秒以上かかる製品もあり、瞬断でデスクトップPCやWi-Fiルーターなどが再起動や停止する場合があると述べています。",
        ],
      },
      sizing: {
        id: "sizing",
        title: "蓄電システムの容量の考え方",
        content:
          "**停電時に使える時間は蓄電池のkWhを使う負荷で割った値で決まり、同時に使える機器はパワーコンディショナーのkW出力で上限が決まるため、書面の使用機器リストに照らして両方の数字を確認してください。**",
        items: [
          "最初に使用機器リストを作ります。停電時に必要な機器ごとにワット数と1日の使用時間を書き出します（ワット×時間÷1000＝1日のkWh）。米国の[EnergySageのガイド](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/)（ページの日付は2026年8月25日、2026年12月22日に読み取った）は、連続約210W、1日約5kWhという例を計算しています。",
          "データシートで容量（kWh）と出力（kW）を別々に確認します。[Enphase IQ Battery 5Pの北米版データシート](https://enphase.com/download/iq-battery-5p-data-sheet)（2025年5月6日付、2026年12月22日に読み取った）は、使用可能容量5.0kWh、240VACで連続最大3.84kVAと記載し、208V単相ではバックアップをサポートしないとしています。",
          "[Tesla Powerwall 3のデータシート](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf)（英国版、2026年12月22日に読み取った）は、使用可能なバッテリーエネルギー（AC）を1台あたり13.5kWhと記載し、最大4台のPowerwall 3と最大3台の拡張ユニット（合計7台）のシステムで最大94.5kWhおよび連続44kW ACとしています。台数や定格は市場によって異なるため、お住まいの市場向けのデータシートを確認してください。",
          "大きな消費電力の機器は、kWhよりもkWの問題です。ヴァッテンフォールは、ヒートポンプや充電器を停電時の給電に含めると、必要な出力が10〜15kW以上になり得ると述べています。施工業者は、家全体を冷やすセントラル空調、電気コンロ、乾燥機を、容量を見込まない限り、停電時に使う回路から外すことが多いです。",
          "太陽光パネルは、最初の数時間よりも回復の面で役立ちます。EnergySageのガイドによれば、太陽が蓄電池を充電し続ける限り、適切に設計されたバックアップシステムは数日間動作し得ます。冬や曇りの日は、蓄電池だけで考えてください。",
          "本ガイドは価格を掲載していません。設置価格や補助制度は国や地域で異なり変動するため、同じ使用機器リストに基づく内訳付きの見積もりを依頼してください。",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "施工業者の選び方",
        content:
          "**分電盤に接続する家庭用蓄電システムは、電気工事士の資格を持つ業者または太陽光・蓄電池の施工会社に依頼すべきで、契約前に資格、お使いの蓄電池メーカーの研修、手続きと電力会社への申請を誰が行うかを確認してください。**",
        items: [
          "どの種類を望むか伝えてください。見積もりが停電対策（どの回路か）なのか、蓄電のみなのかを確認します。配線も費用も異なります。",
          "最初に資格を確認します。電気工事に必要な資格の証明を求め、業者のサイトだけに頼らず発行元で確認してください。",
          "認定は二次的な目安です。米国の[NABCEPのサイト](https://www.nabcep.org/about-us/)（2026年12月22日に読み取った）は、自らの目的を任意の認証・資格プログラムの開発と説明しており、法的な免許ではありません。Tesla、Enphase、SolarEdgeなどのメーカー研修を受けた施工業者は保証の面で意味を持つことがあるため、正確な条件はメーカーに確認してください。",
          "誰が工事と手続きを行うかを聞きます。電気工事を下請けが行うのか、電力会社への系統連系の申請を誰が出し、検査や設定の日程を誰が調整するのか。要件や期間は電力会社によって異なります。",
          "工事範囲を書面にしてもらいます。停電時に給電する回路の一覧、蓄電池とパワーコンディショナーの型番、容量の根拠となる負荷計算、工事の保証、賠償責任保険の証明です。同じ回路リストに基づく見積もりを少なくとも2社から取って比較してください。",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "回路の優先順位を自動化する",
        content:
          "**Home Assistantは、蓄電池運転中に優先度の低い負荷を自動で遮断でき、限られた蓄電池を停電中に長く使う助けになります。ローカルエネルギー管理ガイドの負荷シフトの例と同じ考え方です。**",
        items: [
          "「蓄電池運転中」の状態をきっかけにした自動化（パワーコンディショナーや蓄電池の連携がその状態を公開している場合に利用可能。インバーターのMatter連携ガイドを参照）で、必須でないスマートプラグを切れます。",
          "優先順位を付けます。冷蔵庫とネットワーク機器は残し、なくても困らないもの（補助照明、娯楽機器、EVの充電）を先に遮断します。",
          "EnergySageのガイド（2026年12月22日に読み取った）は、一部の新しいシステムが専用の重要負荷パネルの代わりに負荷管理ソフトを使い、需要が急増すると優先度の低い負荷を遮断すると述べています。ソフトによる遮断は電気設計の上に成り立つもので、設計の代わりにはなりません。",
          "自動化は負荷を減らせますが、容量を増やすことはできません。どの回路が非常用の分電盤に配線されるかは、施工時の判断です。",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "電気自動車と停電対策",
        content:
          "**電気自動車が住宅に給電できるのは、車と充電器がどちらも双方向に対応している場合に限られ、その組み合わせが家庭の停電対策として使えるかどうかはメーカーと電力会社によります。**",
        items: [
          "米国エネルギー省の[FEMPによる双方向充電のページ](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage)（ページの日付は2025年10月30日、2026年12月22日に読み取った）は、双方向対応のEVは、同等の機能を持つ充電器と組み合わせれば外部の負荷にエネルギーを供給できると述べています。内容は米国の連邦政府の車両管理者向けです。",
          "日本の販売店エコ発電本舗の[V2H解説](https://www.taiyoko-kakaku.jp/archives/1127381.html)（2026年9月3日投稿、2026年12月22日に読み取った）によれば、V2Hは系統連系中に逆潮流を防ぐためEVから家庭への給電を遮断し、停電時に自立運転へ切り替えてEVの電力を家庭に供給します。同記事は、機種やシステム構成によっては通常時にもEVから家庭に給電できる場合があるとも述べています。",
          "同じFEMPのページは、計画の早い段階で電力会社に連絡することを勧めています。住宅では、購入前に車と充電器それぞれのメーカーの資料と、電力会社の規則を確認してください。",
          "車は負荷でもあります。停電中は、まずEVの充電を止めてください。ヴァッテンフォールは、充電器を停電対応の要件を引き上げる機器の1つに挙げています。",
        ],
      },
      limits: {
        id: "limits",
        title: "このシステムにできないこと",
        content:
          "**家庭用蓄電池による停電対策は、住宅を長期にわたって系統から独立させるものではなく、通常は近隣のシステムと連携することもなく、長い停電では家全体の冷暖房の負荷をまかなえないことが少なくありません。**",
        items: [
          "使用時間は使用可能なkWhを負荷のkWで割った値です。測定値ではなく計算の例として、13.5kWhの蓄電池が一定の0.5kWを供給し続けると、変換損失と予備容量の設定を除いて約27時間になります。",
          "各住宅の停電対策は、通常は近隣のものとは独立しています。複数の建物に給電するシステムには専用のコントローラーが必要で、前述のLS ELECTRICの例のように事業用のプロジェクトになります。",
          "手動の切り替えが必要な場合もあります。[三菱電機の自立運転のページ](https://www.mitsubishielectric.co.jp/service/taiyo/support/independent-operation/index.html)（2026年12月22日に読み取った）は、太陽光発電の自立運転は手動で切り替える必要があり、コンセントは1口あたり最大15A（100V）、運転開始には出力50W以上の目安となる日射量が必要で、自立運転から連系運転への自動復帰機能はないと説明しています。蓄電池付きかどうかや機種で異なるため、取扱説明書で確認してください。",
          "[シャープの自立運転のページ](https://jp.sharp/sunvista/support/jiritsu/)（2026年12月22日に読み取った）は、自立運転用のコンセントしか使えないこと、蓄電池がない太陽光のみの構成では太陽電池が発電している昼間だけ使えること、機種別の出力の目安（1.5kVAから5.5kVA、蓄電池のみは2.0〜4.0kVA）を挙げています。ご自宅の機種の仕様を確認してください。",
          "セントラル空調や電気暖房など消費電力の大きい機器は、蓄電池とパワーコンディショナーがそれに合わせて設計されていない限り、停電時に使う回路から外れることが多くなります。容量の根拠を施工業者に書面で出してもらってください。",
          "このガイドは一般的な情報であり、電気工事や法律に関する助言ではありません。電気工事士の資格を持つ業者と電力会社にご確認ください。",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "よくある質問",
        faqs: [
          { q: "家庭用蓄電池の信頼できる施工業者はどう探せばよいですか？", a: "電気工事に必要な資格を持つ業者から始め、お使いの蓄電池メーカーの研修、保険、工事の保証、手続きと電力会社への申請を誰が行うかを確認してください。同じ回路リストと同じ停電対策の種類に基づく書面の見積もりを、少なくとも2社から取ってください。" },
          { q: "家庭用マイクログリッドは、系統に接続しない独立型と同じですか？", a: "いいえ。DOEとNRELの定義（2020年、2026年12月22日に読み取った）では、マイクログリッドは系統と接続・切り離しができます。家庭用マイクログリッドは通常は系統につながったまま、停電時に自立運転します。独立型は系統に接続しません。また、住宅の停電対策は通常、近隣のシステムとは連携しません。" },
          { q: "太陽光パネルと蓄電池があれば、停電時も家は動き続けますか？", a: "自動的にはそうなりません。ヴァッテンフォール（2026年12月22日に読み取った）によれば、一般的な系統連系の太陽光発電は停電時に停止し、蓄電池があるだけでは変わりません。停電対策には対応したパワーコンディショナーと切り替え装置が必要です。どの回路が対象か施工業者に確認してください。" },
          { q: "家庭用蓄電池でどれくらいの時間、家を動かせますか？", a: "使用可能なkWhと負荷の比によります。Enphase IQ Battery 5Pのデータシートは使用可能容量5.0kWh、Tesla Powerwall 3のデータシート（英国版）は13.5kWhと記載しており、使用時間はパワーコンディショナーのkW出力にも左右されます。決まった時間を想定せず、ご自宅の使用機器リストに基づく計算を施工業者に依頼してください。" },
          { q: "蓄電池による停電対策には太陽光パネルが必要ですか？", a: "いいえ。蓄電池は系統から充電して、太陽光なしでも停電対策に使えます。パネルがある場合、EnergySageのガイド（2026年12月22日に読み取った）によれば、適切に設計されたシステムは系統が止まっている間も日中に蓄電池を充電し続けられます。" },
          { q: "Home Assistantで、停電時にどの回路が動き続けるかを決められますか？", a: "Home Assistantは、パワーコンディショナーや蓄電池の連携が「蓄電池運転中」を通知した後に、スマートプラグで制御する負荷のどれを先に遮断するかを自動化できます。非常用の分電盤に配線される回路は施工時の電気的な判断であり、あとからソフトウェアで変えることはできません。" },
          { q: "自分で取り付けても問題ありませんか？", a: "家の分電盤につなぐ停電対策システムは、通常は電気工事士の資格を持つ業者による工事が必要で、地域によっては電力会社への届け出や許可も必要です。規則は国や電力会社によって異なるため、お住まいの地域で確認してください。スマートプラグのような手軽な作業ではありません。 このガイドは一般的な情報であり、電気工事や法律に関する助言ではありません。電気工事士の資格を持つ業者と電力会社にご確認ください。" },
          { q: "系統連系のみのインバーターとハイブリッドインバーターは、この目的でどう違いますか？", a: "系統連系のみのインバーターは停電時に停止します。ヴァッテンフォールはこれを安全上の措置と説明しています。家全体への給電には、停電対応のハイブリッドインバーター、対応する蓄電池、自動の系統切り離し装置が必要だとヴァッテンフォールは述べています。" },
          { q: "家全体を対象にすべきですか、それとも必要最低限だけにすべきですか？", a: "家全体を給電するには、必要最低限だけの場合より大きなパワーコンディショナーと、多くの場合より大きな蓄電池が必要です。消費電力の大きい機器がkW出力の必要量を押し上げるためです（ヴァッテンフォールは、ヒートポンプや充電器を含めると10〜15kW以上と述べています）。多くの家庭はまず必要最低限の機器リストから始め、施工業者は両方の案を見積もれます。" },
          { q: "電気自動車で家に給電できますか？", a: "米国エネルギー省のFEMPのページ（2026年12月22日に読み取った）によれば、双方向対応の車と同等の機能を持つ充電器の組み合わせが必要です。購入前に両方のメーカーの資料と、電力会社の家庭向けの規則を確認してください。" },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "関連記事",
        items: [
          "[スマートホームのローカルエネルギー管理](/ja/smart-home/local-smart-home-energy-management) — 本記事の元になる概要",
          "[太陽光インバーターとヒートポンプのMatter連携](/ja/smart-home/matter-solar-inverter-heat-pump-integration) — 蓄電池とインバーターの状態をHome Assistantに公開する",
          "[ベランダ太陽光向けの家庭用蓄電池（米国）](/ja/balcony-solar/best-balcony-solar-home-battery-us-2026) — クラスター横断：現行の蓄電池ハードウェアと価格",
          "[ベランダ太陽光に蓄電池は必要か](/ja/balcony-solar/do-you-need-a-battery-balcony-solar) — クラスター横断：蓄電池の容量の基本",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "家をエネルギーマイクログリッドに変える（2026年）",
      description: "家庭用マイクログリッド：全負荷型と特定負荷型、kWとkWhの考え方、施工業者への質問、EVとHome Assistantの負荷制御を解説します。",
      url: "https://www.promptquorum.com/ja/smart-home/home-as-energy-microgrid",
      inLanguage: "ja",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "家庭用蓄電池の停電対策" }, { '@type': 'Thing', name: "家庭用マイクログリッド" }, { '@type': 'Thing', name: "停電時の自動化" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "ja",
      mainEntity: [
        { '@type': 'Question', name: "家庭用蓄電池の信頼できる施工業者はどう探せばよいですか？", acceptedAnswer: { '@type': 'Answer', text: "電気工事に必要な資格を持つ業者から始め、お使いの蓄電池メーカーの研修、保険、工事の保証、手続きと電力会社への申請を誰が行うかを確認してください。同じ回路リストと同じ停電対策の種類に基づく書面の見積もりを、少なくとも2社から取ってください。" } },
        { '@type': 'Question', name: "家庭用マイクログリッドは、系統に接続しない独立型と同じですか？", acceptedAnswer: { '@type': 'Answer', text: "いいえ。DOEとNRELの定義（2020年、2026年12月22日に読み取った）では、マイクログリッドは系統と接続・切り離しができます。家庭用マイクログリッドは通常は系統につながったまま、停電時に自立運転します。独立型は系統に接続しません。また、住宅の停電対策は通常、近隣のシステムとは連携しません。" } },
        { '@type': 'Question', name: "太陽光パネルと蓄電池があれば、停電時も家は動き続けますか？", acceptedAnswer: { '@type': 'Answer', text: "自動的にはそうなりません。ヴァッテンフォール（2026年12月22日に読み取った）によれば、一般的な系統連系の太陽光発電は停電時に停止し、蓄電池があるだけでは変わりません。停電対策には対応したパワーコンディショナーと切り替え装置が必要です。どの回路が対象か施工業者に確認してください。" } },
        { '@type': 'Question', name: "家庭用蓄電池でどれくらいの時間、家を動かせますか？", acceptedAnswer: { '@type': 'Answer', text: "使用可能なkWhと負荷の比によります。Enphase IQ Battery 5Pのデータシートは使用可能容量5.0kWh、Tesla Powerwall 3のデータシート（英国版）は13.5kWhと記載しており、使用時間はパワーコンディショナーのkW出力にも左右されます。決まった時間を想定せず、ご自宅の使用機器リストに基づく計算を施工業者に依頼してください。" } },
        { '@type': 'Question', name: "蓄電池による停電対策には太陽光パネルが必要ですか？", acceptedAnswer: { '@type': 'Answer', text: "いいえ。蓄電池は系統から充電して、太陽光なしでも停電対策に使えます。パネルがある場合、EnergySageのガイド（2026年12月22日に読み取った）によれば、適切に設計されたシステムは系統が止まっている間も日中に蓄電池を充電し続けられます。" } },
        { '@type': 'Question', name: "Home Assistantで、停電時にどの回路が動き続けるかを決められますか？", acceptedAnswer: { '@type': 'Answer', text: "Home Assistantは、パワーコンディショナーや蓄電池の連携が「蓄電池運転中」を通知した後に、スマートプラグで制御する負荷のどれを先に遮断するかを自動化できます。非常用の分電盤に配線される回路は施工時の電気的な判断であり、あとからソフトウェアで変えることはできません。" } },
        { '@type': 'Question', name: "自分で取り付けても問題ありませんか？", acceptedAnswer: { '@type': 'Answer', text: "家の分電盤につなぐ停電対策システムは、通常は電気工事士の資格を持つ業者による工事が必要で、地域によっては電力会社への届け出や許可も必要です。規則は国や電力会社によって異なるため、お住まいの地域で確認してください。スマートプラグのような手軽な作業ではありません。 このガイドは一般的な情報であり、電気工事や法律に関する助言ではありません。電気工事士の資格を持つ業者と電力会社にご確認ください。" } },
        { '@type': 'Question', name: "系統連系のみのインバーターとハイブリッドインバーターは、この目的でどう違いますか？", acceptedAnswer: { '@type': 'Answer', text: "系統連系のみのインバーターは停電時に停止します。ヴァッテンフォールはこれを安全上の措置と説明しています。家全体への給電には、停電対応のハイブリッドインバーター、対応する蓄電池、自動の系統切り離し装置が必要だとヴァッテンフォールは述べています。" } },
        { '@type': 'Question', name: "家全体を対象にすべきですか、それとも必要最低限だけにすべきですか？", acceptedAnswer: { '@type': 'Answer', text: "家全体を給電するには、必要最低限だけの場合より大きなパワーコンディショナーと、多くの場合より大きな蓄電池が必要です。消費電力の大きい機器がkW出力の必要量を押し上げるためです（ヴァッテンフォールは、ヒートポンプや充電器を含めると10〜15kW以上と述べています）。多くの家庭はまず必要最低限の機器リストから始め、施工業者は両方の案を見積もれます。" } },
        { '@type': 'Question', name: "電気自動車で家に給電できますか？", acceptedAnswer: { '@type': 'Answer', text: "米国エネルギー省のFEMPのページ（2026年12月22日に読み取った）によれば、双方向対応の車と同等の機能を持つ充電器の組み合わせが必要です。購入前に両方のメーカーの資料と、電力会社の家庭向けの規則を確認してください。" } },
      ],
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-zh.webp',
    title: "把你家变成能源微电网（2026年）",
    seoTitle: "家庭微电网搭建：备用类型、容量与安装商（2026年）",
    intro:
      "家庭微电网是指电网停电时，太阳能板和电池仍能继续运行的住宅。美国能源部（DOE）和NREL在2020年的报告中，把一栋配有光伏和储能的单户住宅列为小规模微电网的一种情形；而DOE 2024年的一份情况说明则称，有人把这类系统视为小型微电网，该文件自身则把这个词用于连接多栋建筑的系统。实际中的关键在于系统能否与电网断开并孤岛运行。本指南介绍备用类型、按千瓦和千瓦时确定容量的方法、选择安装商时要问的问题、电动汽车，以及用Home Assistant自动卸载负载。",
    metaDescription:
      "家庭微电网：备用类型、按kW和kWh确定容量、选择安装商要问的问题、电动汽车备电，以及停电时用Home Assistant自动卸载低优先级负载。",
    twitterDescription:
      "家庭微电网在停电时让选定回路继续供电：备用类型、kW与kWh、安装商问题。",
    readTime: "阅读约9分钟",
    educationalLevel: 'Intermediate',
    audience: "考虑用电池备用电源应对停电的智能家居用户",
    primaryTerm: "家庭微电网",
    targetKeywords: [
      "家庭微电网",
      "家用微电网搭建",
      "家用电池停电备用",
      "光伏储能停电备用",
      "微电网安装商",
    ],
    leadAnswerBlock:
      "**家庭微电网是指太阳能板和电池能与电网断开，并在停电期间继续为选定回路供电的住宅。**按DOE和NREL的例子，单户住宅在小规模上可以符合这一定义；停电时就停机的电池则不符合。",
    quickAnswerTop: {
      zh: {
        question: "我能把自己的家变成能源微电网吗？",
        answer:
          "可以，前提是系统能孤岛运行：太阳能板、电池，以及能与电网断开并为选定回路供电的支持备用的逆变器。DOE和NREL 2020年的报告（2026年12月22日读取）把配有光伏和储能的单户住宅列为小规模微电网的一种情形；DOE 2024年的情况说明（2026年12月22日读取）则称只有部分人把它视为小型微电网，并把这个词用于多栋建筑的系统。Vattenfall的德语指南（2026年12月22日读取）指出，普通并网光伏系统在停电时会关机，仅有电池并不会自动改变这一点。请在数据表中查看电池容量（kWh）和逆变器功率（kW），并与你的负载清单对照。",
        bullets: [
          "微电网的判断标准：住宅能与电网断开并继续运行（DOE和NREL，2020年）",
          "普通并网光伏在停电时关机；要备用供电需要支持备用的逆变器",
          "四种类型：无备用、关键回路、全屋备用、离网",
          "kWh决定能用多久，kW决定能同时运行什么",
          "Home Assistant可以卸载低优先级负载，但哪些回路有备用由接线在安装时决定",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "“家庭微电网”是什么意思", anchor: "what-it-means" },
      { label: "四种备用类型", anchor: "backup-types" },
      { label: "如何确定备用系统容量", anchor: "sizing" },
      { label: "如何选择安装商", anchor: "choosing-installer" },
      { label: "自动设定回路优先级", anchor: "automating-priority" },
      { label: "电动汽车与备用供电", anchor: "electric-cars" },
      { label: "这套系统做不到什么", anchor: "limits" },
      { label: "常见问题", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "家庭微电网是指太阳能板和电池能与电网断开，并在停电期间继续为选定回路供电的住宅；电网停电时就停机的电池做不到这一点。" },
      { type: 'plain-terms', content: "“微电网”这个词既指工业园区，也指带电池的单户住宅。美国能源部的定义看的是能否与电网断开并继续运行，2020年DOE和NREL的报告把单户住宅算作小规模的一种情形，而DOE 2024年的情况说明把这个词用于连接多栋建筑的系统。本指南说明住宅为此需要什么：合适的逆变器、有备用的回路清单、按kWh和kW的容量估算，以及在Home Assistant中的自动化。" },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "要点速览",
        isTldr: true,
        items: [
          "微电网可以与电网连接和断开；按DOE和NREL（2020年）的说法，孤岛运行能力是它的定义，配有光伏和储能的单户住宅是小规模的一个例子，但DOE 2024年的情况说明称只有部分人把它视为微电网",
          "据Vattenfall，普通并网光伏系统在停电时会关机，仅有电池并不改变这一点",
          "四种备用类型：无备用、关键回路、全屋备用、离网；先问清报价对应哪一种",
          "对照书面负载清单确定kWh（能用多久）和kW（能同时运行什么）",
          "Home Assistant可以卸载负载，但哪些回路有备用由接线决定",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "“家庭微电网”是什么意思",
        content:
          "**家庭微电网是能与电网断开、靠自家太阳能板和电池继续运行的住宅；按DOE和NREL的定义，能孤岛运行正是微电网的标志。**",
        items: [
          "DOE Microgrid Exchange Group把微电网定义为（此处为意译）：在明确电气边界内、由互联负载和分布式能源组成的一组设施，对电网而言表现为单一可控的整体，并且可以与电网连接和断开（引自[DOE和NREL报告《Voices of Experience: Microgrids for Resiliency》](https://www.energy.gov/documents/voices-experience-microgrids-resiliency)，2020年11月，2026年12月22日读取）。",
          "同一份报告还描述了“表后”微电网或纳米电网，通常只涉及一栋建筑，示例是把光伏和储能与智能逆变器配合使用的居民用户，所以单户住宅在小规模上可以符合这一定义。",
          "[DOE电网部署办公室（Grid Deployment Office）的情况说明](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf)（《Microgrid Overview》，2024年1月，2026年12月22日读取）更为谨慎：它指出，为表后的单栋建筑配置光伏加储能，“有些人可能视之为小型微电网”，但该文件自身把“微电网”用于连接多栋建筑或设施的更复杂系统（意译）。因此，单户住宅算不算微电网，取决于由谁来定义这个词。",
          "只在电网存在时才工作的电池通不过这项检验。[Vattenfall的德语指南](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall)（2026年10月27日创建，2026年12月22日读取）指出，普通并网光伏系统在停电时会自动关机，已有电池也不会自动改变这一点。",
          "商用微电网在更大规模上采用同样的思路。[Money Today](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501)（2026年2月14日）介绍了韩国义王市LS Electric的微电网：平时与电网并联运行，通过断开断路器与电网分离，电池立即接替供电，由微电网控制器管理分离和重新并网。",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "四种备用类型",
        content:
          "**光伏加电池系统在停电时的表现各不相同：有的什么都不供电，有的只给少数回路，有的给全屋，离网系统则完全不依赖电网，所以要先问清报价对应哪一种。**",
        items: [
          "无备用（仅并网）：逆变器检测到电网故障就断开。Vattenfall两篇关于备用供电的德语指南（[《Notstrom und Ersatzstrom》](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom)创建于2026年9月24日，[《PV-Anlage bei Stromausfall》](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall)创建于2026年10月27日，均于2026年12月22日读取）把这描述为安全措施，目的是在电网检修时不让系统的电流流入公共电网。",
          "关键回路备用：电池给单独的回路或配电盘供电，里面接着选定的负载。[EnergySage的指南](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/)（页面日期为2026年8月25日，2026年12月22日读取）指出，有些系统按“essential loads”配置，大多数电池安装会经过关键负载配电盘。",
          "全屋备用：切换装置把住宅与电网隔开，为全部或大部分回路供电。Vattenfall指出，这需要支持备用的混合逆变器、兼容的电池和自动电网断开装置，即使如此，也不是所有电器都能同时运行。",
          "离网：完全没有电网连接。这是另一类项目，许可、供电公司和容量估算的问题都不同，本指南不涉及。",
          "有两点可以区分看起来相似的报价：备用覆盖几相（Vattenfall指出，单相应急供电方案常常不能或只能部分运行电炉、热泵和充电桩），以及切换是自动还是手动。",
        ],
      },
      sizing: {
        id: "sizing",
        title: "如何确定备用系统容量",
        content:
          "**备用时长等于电池千瓦时除以所带负载，能同时运行什么则受逆变器千瓦额定值限制，所以要对照书面负载清单确定这两个数字。**",
        items: [
          "先列负载清单：为每个重要电器记下瓦数和每天的使用小时数（瓦数×小时÷1000＝每天kWh）。美国EnergySage的指南（2026年12月22日读取）计算了一个例子：连续约210W，约每天5kWh。",
          "在数据表里分别查看容量（kWh）和功率（kW）。[Enphase IQ Battery 5P北美版数据表](https://enphase.com/download/iq-battery-5p-data-sheet)（2025年5月6日版，2026年12月22日读取）列出可用容量5.0kWh、240VAC下最高3.84kVA持续功率，并说明208V单相运行不支持备用。",
          "[Tesla Powerwall 3的数据表](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf)（英国版，2026年12月22日读取）列出每台可用交流电池能量13.5kWh；由最多四台Powerwall 3加最多三个扩展单元（合计七台）组成的系统，最高94.5kWh和44kW交流持续功率。台数和额定值因市场而异，请阅读适用于你所在市场的数据表。",
          "大功率电器更多是kW问题，而不是kWh问题：Vattenfall指出，把热泵或充电桩纳入备用后，需求可能达到10至15kW或更高。安装商通常不会把中央空调、电炉和烘干机列入备用回路清单，除非专门为其配置。",
          "太阳能板对恢复有帮助，对最初几小时帮助不大：EnergySage的指南指出，只要阳光持续为电池充电，设计良好的备用系统可以运行数天。冬季或阴天，请按只有电池来规划。",
          "本指南不列价格：安装价格和补贴因国家而异且会变化，请要求基于同一负载清单的明细报价。",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "如何选择家用电池安装商",
        content:
          "**接入配电盘的家用电池备用系统应由持证电工或持证光伏储能承包商安装；签约前请核实资质、电池品牌的厂家培训，以及谁负责许可和供电公司审批。**",
        items: [
          "说明你想要哪一种：问清报价是备用供电（哪些回路），还是只有储能，两者的接线和价格不同。",
          "先查资质：索取你所在地区要求的电工或承包商资质证明，并向发证机构核实，而不是只看安装商的网站。",
          "认证是次要参考：[NABCEP的网站](https://www.nabcep.org/about-us/)（2026年12月22日读取）把自己的目标描述为开发自愿性的认证和资格项目，所以它不是法定执照；经Tesla、Enphase或SolarEdge等厂家培训的安装商可能对质保有影响，具体条款请向厂家确认。",
          "问清谁来施工、谁来办手续：电气工作是否外包，谁提交供电公司并网申请并安排验收。要求和周期因地区和供电公司而异。",
          "要求书面范围：备用回路清单、电池和逆变器型号、容量背后的负载计算、施工质保，以及责任险和工伤险证明。然后用同一份回路清单，对比至少两份报价。",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "自动设定回路优先级",
        content:
          "**Home Assistant可以在电池供电时自动卸载低优先级负载，有助于让有限的电池在停电时撑得更久；做法与本地能源管理指南中的负载转移示例相同。**",
        items: [
          "由“使用电池供电”状态触发的自动化（前提是逆变器或电池集成已提供该状态，见逆变器Matter集成指南）可以关闭不必要的智能插座。",
          "按重要性排序：保留冰箱和网络设备，先卸载可有可无的负载（非必要照明、娱乐设备、电动汽车充电）。",
          "EnergySage的指南（2026年12月22日读取）提到，一些较新的系统用负载管理软件代替专用关键负载配电盘，在需求高峰时卸载低优先级负载。软件卸载建立在电气设计之上，不能取代它。",
          "自动化可以降低负载，但不能增加容量；哪些回路物理上接到备用配电盘，仍是安装时的决定。",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "电动汽车与备用供电",
        content:
          "**电动汽车只有在车和充电桩都支持双向充放电时才能给住宅供电；具体组合能否用于家庭备用，取决于厂家和供电公司。**",
        items: [
          "[美国能源部FEMP关于双向充电的页面](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage)（页面日期为2025年10月30日，2026年12月22日读取）指出，双向电动汽车与同等能力的充电桩配合时，可以向外部负载供电。其指导面向美国联邦车队。",
          "同一页面建议在规划初期就联系所在地的供电公司。对住宅来说，购买前请查看车厂和充电桩厂家的文档以及供电公司的规定。",
          "汽车同时也是负载：停电时先卸载电动汽车充电。Vattenfall把充电桩列为会提高备用供电要求的设备之一。",
        ],
      },
      limits: {
        id: "limits",
        title: "这套系统做不到什么",
        content:
          "**家用电池备用系统不能让住宅长期脱离电网，通常不会与邻居的系统协调，在长时间停电时往往也带不动全屋的制冷或采暖负载。**",
        items: [
          "运行时间等于可用kWh除以负载kW。作为示意而非实测：一块13.5kWh的电池持续供给0.5kW，在扣除转换损耗和预留设置之前，大约能撑27小时。",
          "每户的备用通常相互独立。为多栋建筑供电的系统需要自己的控制器，如上文LS Electric的例子所示，那是商用项目。",
          "没有电池时，白天才有电：[Sharp Japan关于自立运行的页面](https://jp.sharp/sunvista/support/jiritsu/)（2026年12月22日读取）指出，没有电池时，只有太阳能板发电期间才能用电。请确认你的设计属于哪种情况。",
          "中央空调或电采暖等大功率负载，通常不在备用回路清单内，除非电池和逆变器专门为其配置；请让安装商出具书面容量方案，不要自行假设。",
          "本指南仅为一般性信息，不构成电气或法律建议；请咨询持证电工和供电公司。",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "常见问题",
        faqs: [
          { q: "如何找到合格的家用电池安装商？", a: "先找持有你所在地区要求的电工或承包商资质的安装商，再核实电池品牌的厂家培训、保险、施工质保，以及谁负责许可和供电公司并网申请。请基于同一份关键回路清单和同一种备用类型，取得至少两份书面报价。" },
          { q: "家庭微电网和离网是一回事吗？", a: "不是。按DOE和NREL的定义（2020年，2026年12月22日读取），微电网可以与电网连接和断开。家庭微电网平时保持并网，停电时孤岛运行；离网住宅没有电网连接。住宅的备用供电通常也不会与邻居的系统协调。" },
          { q: "停电时，我的太阳能板和电池能让房子继续运行吗？", a: "不会自动如此。据Vattenfall（2026年12月22日读取），普通并网光伏系统在停电时关机，已有电池本身并不改变这一点。备用供电需要支持备用的逆变器和切换装置，请问安装商覆盖哪些回路。" },
          { q: "家用电池能让我家撑多久？", a: "取决于可用kWh与负载的比值。Enphase IQ Battery 5P的数据表列出可用5.0kWh，Tesla Powerwall 3的数据表（英国版）列出可用13.5kWh；运行时间还取决于逆变器的kW功率。请让安装商按你自己的负载清单计算，不要假定固定时长。" },
          { q: "电池备用供电需要太阳能板吗？", a: "不需要。电池可以从电网充电，没有光伏也能用于停电备用。有太阳能板时，EnergySage的指南（2026年12月22日读取）指出，设计良好的备用系统可以在电网中断期间白天继续给电池充电。" },
          { q: "Home Assistant能控制停电时哪些回路继续供电吗？", a: "当逆变器或电池集成报告“使用电池供电”状态后，Home Assistant可以自动决定哪些由智能插座控制的负载先被卸载。哪些回路物理上接到备用配电盘，是安装时的电气决定，事后无法靠软件改变。" },
          { q: "我可以自己安装吗？", a: "接入住宅配电盘的备用系统通常需要持证电工，许多地区还需要向供电公司申报或取得许可。规则因国家和供电公司而异，请在当地核实；这不是智能插座级别的项目。 本指南仅为一般性信息，不构成电气或法律建议；请咨询持证电工和供电公司。" },
          { q: "并网逆变器和混合逆变器在这方面有什么区别？", a: "仅并网的逆变器在电网停电时会关机，Vattenfall把这描述为安全措施。对于全屋备用，Vattenfall指出需要支持备用的混合逆变器、兼容的电池和自动电网断开装置。" },
          { q: "应该按全屋备用还是只按关键负载来配置？", a: "全屋备用比只保关键负载需要更大的逆变器，通常也需要更多电池，因为大功率电器会抬高kW需求（Vattenfall提到纳入热泵或充电桩时为10至15kW或更高）。许多家庭先从关键负载清单开始，安装商可以对两种方案分别报价。" },
          { q: "电动汽车能给我家供电吗？", a: "据美国能源部FEMP页面（2026年12月22日读取），只有双向电动汽车配上同等能力的充电桩才行。购买前请查看两家厂商的文档以及供电公司对家庭使用的规定。" },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "相关阅读",
        items: [
          "[智能家居本地能源管理](/zh/smart-home/local-smart-home-energy-management) — 本文所扩展的概览",
          "[光伏逆变器和热泵的Matter集成](/zh/smart-home/matter-solar-inverter-heat-pump-integration) — 把电池和逆变器状态提供给Home Assistant",
          "[阳台光伏家用电池推荐（美国）](/zh/balcony-solar/best-balcony-solar-home-battery-us-2026) — 跨专题：当前电池硬件和价格",
          "[阳台光伏需要电池吗？](/zh/balcony-solar/do-you-need-a-battery-balcony-solar) — 跨专题：电池容量基础",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "把你家变成能源微电网（2026年）",
      description: "家庭微电网：备用类型、按kW和kWh确定容量、选择安装商要问的问题、电动汽车备电，以及停电时用Home Assistant自动卸载低优先级负载。",
      url: "https://www.promptquorum.com/zh/smart-home/home-as-energy-microgrid",
      inLanguage: "zh",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "家用电池备用电源" }, { '@type': 'Thing', name: "家庭微电网" }, { '@type': 'Thing', name: "停电自动化" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "zh",
      mainEntity: [
        { '@type': 'Question', name: "如何找到合格的家用电池安装商？", acceptedAnswer: { '@type': 'Answer', text: "先找持有你所在地区要求的电工或承包商资质的安装商，再核实电池品牌的厂家培训、保险、施工质保，以及谁负责许可和供电公司并网申请。请基于同一份关键回路清单和同一种备用类型，取得至少两份书面报价。" } },
        { '@type': 'Question', name: "家庭微电网和离网是一回事吗？", acceptedAnswer: { '@type': 'Answer', text: "不是。按DOE和NREL的定义（2020年，2026年12月22日读取），微电网可以与电网连接和断开。家庭微电网平时保持并网，停电时孤岛运行；离网住宅没有电网连接。住宅的备用供电通常也不会与邻居的系统协调。" } },
        { '@type': 'Question', name: "停电时，我的太阳能板和电池能让房子继续运行吗？", acceptedAnswer: { '@type': 'Answer', text: "不会自动如此。据Vattenfall（2026年12月22日读取），普通并网光伏系统在停电时关机，已有电池本身并不改变这一点。备用供电需要支持备用的逆变器和切换装置，请问安装商覆盖哪些回路。" } },
        { '@type': 'Question', name: "家用电池能让我家撑多久？", acceptedAnswer: { '@type': 'Answer', text: "取决于可用kWh与负载的比值。Enphase IQ Battery 5P的数据表列出可用5.0kWh，Tesla Powerwall 3的数据表（英国版）列出可用13.5kWh；运行时间还取决于逆变器的kW功率。请让安装商按你自己的负载清单计算，不要假定固定时长。" } },
        { '@type': 'Question', name: "电池备用供电需要太阳能板吗？", acceptedAnswer: { '@type': 'Answer', text: "不需要。电池可以从电网充电，没有光伏也能用于停电备用。有太阳能板时，EnergySage的指南（2026年12月22日读取）指出，设计良好的备用系统可以在电网中断期间白天继续给电池充电。" } },
        { '@type': 'Question', name: "Home Assistant能控制停电时哪些回路继续供电吗？", acceptedAnswer: { '@type': 'Answer', text: "当逆变器或电池集成报告“使用电池供电”状态后，Home Assistant可以自动决定哪些由智能插座控制的负载先被卸载。哪些回路物理上接到备用配电盘，是安装时的电气决定，事后无法靠软件改变。" } },
        { '@type': 'Question', name: "我可以自己安装吗？", acceptedAnswer: { '@type': 'Answer', text: "接入住宅配电盘的备用系统通常需要持证电工，许多地区还需要向供电公司申报或取得许可。规则因国家和供电公司而异，请在当地核实；这不是智能插座级别的项目。 本指南仅为一般性信息，不构成电气或法律建议；请咨询持证电工和供电公司。" } },
        { '@type': 'Question', name: "并网逆变器和混合逆变器在这方面有什么区别？", acceptedAnswer: { '@type': 'Answer', text: "仅并网的逆变器在电网停电时会关机，Vattenfall把这描述为安全措施。对于全屋备用，Vattenfall指出需要支持备用的混合逆变器、兼容的电池和自动电网断开装置。" } },
        { '@type': 'Question', name: "应该按全屋备用还是只按关键负载来配置？", acceptedAnswer: { '@type': 'Answer', text: "全屋备用比只保关键负载需要更大的逆变器，通常也需要更多电池，因为大功率电器会抬高kW需求（Vattenfall提到纳入热泵或充电桩时为10至15kW或更高）。许多家庭先从关键负载清单开始，安装商可以对两种方案分别报价。" } },
        { '@type': 'Question', name: "电动汽车能给我家供电吗？", acceptedAnswer: { '@type': 'Answer', text: "据美国能源部FEMP页面（2026年12月22日读取），只有双向电动汽车配上同等能力的充电桩才行。购买前请查看两家厂商的文档以及供电公司对家庭使用的规定。" } },
      ],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-es.webp',
    title: "Convertir tu hogar en una microrred de energía (2026)",
    seoTitle: "Microrred doméstica: respaldo y dimensionado (2026)",
    intro:
      "Una microrred doméstica es una vivienda cuyos paneles solares y batería siguen funcionando cuando falla la red eléctrica. Un informe de 2020 del Departamento de Energía de EE. UU. (DOE) y el NREL cita una vivienda con solar y almacenamiento como un ejemplo de microrred a pequeña escala, mientras que una ficha informativa del DOE de 2024 dice que algunos consideran ese sistema una microrred pequeña y usa el término para sistemas que conectan varios edificios. En la práctica, lo decisivo es si el sistema puede separarse de la red y funcionar en isla. Esta guía explica los tipos de respaldo, cómo dimensionar en kilovatios y kilovatios hora, qué preguntar al instalador, los coches eléctricos y la desconexión de cargas con Home Assistant.",
    metaDescription:
      "Microrred doméstica: tipos de respaldo, dimensionado en kW y kWh, preguntas al instalador, coche eléctrico y desconexión de cargas con Home Assistant.",
    twitterDescription:
      "Una microrred doméstica mantiene circuitos elegidos con energía en un apagón: tipos de respaldo, kW y kWh, preguntas al instalador.",
    readTime: "9 min de lectura",
    educationalLevel: 'Intermediate',
    audience: "Propietarios de casas inteligentes que valoran una batería de respaldo para apagones",
    primaryTerm: "microrred doméstica",
    targetKeywords: [
      "microrred doméstica",
      "microrred casa solar batería",
      "batería de respaldo apagón",
      "respaldo solar con batería",
      "instalador de baterías domésticas",
    ],
    leadAnswerBlock:
      "**Una microrred doméstica es una vivienda cuyos paneles solares y batería pueden separarse de la red y alimentar circuitos elegidos en un apagón.** Según el ejemplo del DOE y el NREL, una vivienda puede encajar en la definición a pequeña escala; una batería que se apaga sin red, no.",
    quickAnswerTop: {
      es: {
        question: "¿Puedo convertir mi casa en una microrred de energía?",
        answer:
          "Sí, si el sistema puede funcionar en isla: paneles solares, una batería y un inversor compatible con respaldo que se separe de la red y alimente circuitos elegidos. Un informe del DOE y el NREL de 2020 (leído el 22 de diciembre de 2026) cita una vivienda con solar y almacenamiento como un caso de microrred a pequeña escala, aunque una ficha del DOE de 2024 (leída el 22 de diciembre de 2026) dice que solo algunos lo consideran una microrred pequeña y usa el término para sistemas de varios edificios. La guía de Vattenfall en alemán (leída el 22 de diciembre de 2026) indica que una instalación fotovoltaica convencional conectada a la red se apaga en un apagón, y que una batería por sí sola no lo cambia automáticamente. Consulta en la hoja de datos la capacidad en kWh y la potencia del inversor en kW, y compáralas con tu lista de cargas.",
        bullets: [
          "Criterio de microrred: la casa puede separarse de la red y seguir funcionando (DOE y NREL, 2020)",
          "La solar convencional conectada a la red se apaga en un apagón; el respaldo necesita un inversor preparado para ello",
          "Cuatro tipos: sin respaldo, circuitos esenciales, toda la casa, aislada de la red",
          "Los kWh marcan la duración; los kW, lo que funciona a la vez",
          "Home Assistant puede desconectar cargas, pero el cableado se fija en la instalación",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "Qué significa «microrred doméstica»", anchor: "what-it-means" },
      { label: "Cuatro tipos de respaldo", anchor: "backup-types" },
      { label: "Dimensionar un sistema de respaldo", anchor: "sizing" },
      { label: "Elegir un instalador", anchor: "choosing-installer" },
      { label: "Automatizar la prioridad de los circuitos", anchor: "automating-priority" },
      { label: "Coche eléctrico y respaldo", anchor: "electric-cars" },
      { label: "Lo que este sistema no hace", anchor: "limits" },
      { label: "Preguntas frecuentes", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Una microrred doméstica es una vivienda cuyos paneles solares y batería pueden separarse de la red y mantener circuitos elegidos en marcha durante un apagón; una batería que se detiene cuando falla la red no lo hace." },
      { type: 'plain-terms', content: "La palabra «microrred» se usa para todo, desde un recinto industrial hasta una casa con batería. La definición del Departamento de Energía de EE. UU. se centra en poder separarse de la red y seguir funcionando; un informe del DOE y el NREL de 2020 cuenta una sola vivienda como caso a pequeña escala, mientras que una ficha del DOE de 2024 usa el término para sistemas que conectan varios edificios. Esta guía explica qué necesita una casa para eso: el inversor adecuado, una lista de circuitos con respaldo, el dimensionado en kWh y kW y la automatización en Home Assistant." },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        items: [
          "Una microrred puede conectarse a la red y desconectarse de ella; según el DOE y el NREL (2020), esa capacidad de funcionar en isla la define, y una vivienda con solar y almacenamiento es un ejemplo a pequeña escala, aunque una ficha del DOE de 2024 dice que solo algunos lo consideran una microrred",
          "Según Vattenfall, una instalación fotovoltaica convencional conectada a la red se apaga en un apagón, y una batería sola no lo cambia",
          "Cuatro tipos de respaldo: ninguno, circuitos esenciales, toda la casa y aislada de la red; pregunta cuál describe un presupuesto",
          "Dimensiona kWh (cuánto dura) y kW (qué funciona a la vez) con una lista de cargas por escrito",
          "Home Assistant puede desconectar cargas; los circuitos con respaldo los fija el cableado",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "Qué significa «microrred doméstica»",
        content:
          "**Una microrred doméstica es una casa que puede separarse de la red y funcionar con sus propios paneles solares y su batería; en la definición del DOE y el NREL, esa capacidad de funcionar en isla es lo que hace a una microrred.**",
        items: [
          "El DOE Microgrid Exchange Group define una microrred (traducción libre) como un grupo de cargas interconectadas y recursos energéticos distribuidos dentro de límites eléctricos claramente definidos, que actúa como una única entidad controlable respecto a la red y puede conectarse y desconectarse de ella (citado en el [informe del DOE y el NREL «Voices of Experience: Microgrids for Resiliency»](https://www.energy.gov/documents/voices-experience-microgrids-resiliency), noviembre de 2020, leído el 22 de diciembre de 2026).",
          "El mismo informe describe una microrred o nanorred «detrás del contador», que suele abarcar un solo edificio, y pone como ejemplo a un cliente residencial con solar y almacenamiento junto con un inversor inteligente; una vivienda puede, por tanto, encajar en la definición a pequeña escala.",
          "Una [ficha informativa de la Grid Deployment Office del DOE](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf) («Microgrid Overview», enero de 2024, leída el 22 de diciembre de 2026) es más cauta: indica que combinar solar con almacenamiento para un solo edificio detrás del contador «puede ser considerado por algunos una microrred pequeña», pero que el propio documento usa «microrred» para sistemas más complejos que conectan varios edificios o instalaciones (traducción libre). Que una sola vivienda cuente como microrred depende, por tanto, de quién defina el término.",
          "Una batería que solo funciona mientras hay red no supera esa prueba. La [guía de Vattenfall en alemán](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall) (creada el 27 de octubre de 2026, leída el 22 de diciembre de 2026) indica que una instalación fotovoltaica convencional conectada a la red se apaga sola en un apagón y que una batería ya instalada no cambia eso automáticamente.",
          "Las microrredes comerciales funcionan igual a mayor escala. [Money Today](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501) (14 de febrero de 2026) describe la microrred de LS Electric en Uiwang (Corea del Sur): normalmente opera conectada a la red, se separa abriendo un interruptor, una batería toma el relevo de inmediato y un controlador de microrred gestiona la separación y la reconexión.",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "Cuatro tipos de respaldo",
        content:
          "**Los sistemas solares con batería se comportan de forma distinta en un apagón: unos no alimentan nada, otros unos pocos circuitos, otros toda la casa, y los sistemas aislados no dependen de la red; pregunta qué tipo describe un presupuesto.**",
        items: [
          "Sin respaldo (solo conectado a la red): el inversor se desconecta al detectar un fallo de la red. Las dos guías de Vattenfall en alemán sobre alimentación de emergencia ([«Notstrom und Ersatzstrom»](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom), creada el 24 de septiembre de 2026, y [«PV-Anlage bei Stromausfall»](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall), creada el 27 de octubre de 2026; leídas el 22 de diciembre de 2026) lo describen como una medida de seguridad, para que no fluya corriente de la instalación a la red pública mientras se trabaja en ella.",
          "Respaldo de circuitos esenciales: la batería alimenta un circuito o cuadro aparte con las cargas elegidas. La [guía de EnergySage](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/) (página fechada el 25 de agosto de 2026, leída el 22 de diciembre de 2026) indica que algunos sistemas se configuran para «essential loads» y que la mayoría de las instalaciones de batería pasan por un cuadro de cargas críticas.",
          "Respaldo de toda la casa: un dispositivo de conmutación separa la vivienda de la red y alimenta todos los circuitos o la mayoría. Vattenfall indica que hace falta un inversor híbrido compatible con respaldo, una batería compatible y un dispositivo automático de desconexión de la red, y que aun así no todos los aparatos pueden funcionar a la vez.",
          "Aislada de la red (off-grid): sin conexión a la red. Es otro proyecto, con otras cuestiones de permisos, compañía eléctrica y dimensionado; esta guía no lo cubre.",
          "Dos detalles distinguen presupuestos que parecen iguales: cuántas fases tienen respaldo (Vattenfall indica que las soluciones de emergencia monofásicas a menudo no permiten usar, o solo en parte, cocina eléctrica, bomba de calor y punto de carga) y si la conmutación es automática o manual.",
        ],
      },
      sizing: {
        id: "sizing",
        title: "Dimensionar un sistema de respaldo",
        content:
          "**La duración del respaldo son los kilovatios hora de la batería divididos por la carga que alimentes, y lo que funciona a la vez lo limita la potencia en kilovatios del inversor; dimensiona ambos valores con una lista de cargas por escrito.**",
        items: [
          "Empieza por la lista de cargas: anota para cada aparato esencial los vatios y las horas al día (vatios x horas / 1000 = kWh al día). La guía estadounidense de EnergySage (leída el 22 de diciembre de 2026) desarrolla un ejemplo de unos 210 W continuos, aproximadamente 5 kWh al día.",
          "Lee la capacidad (kWh) y la potencia (kW) por separado en la hoja de datos. La [hoja de datos de la Enphase IQ Battery 5P para Norteamérica](https://enphase.com/download/iq-battery-5p-data-sheet) (edición del 6 de mayo de 2025, leída el 22 de diciembre de 2026) indica 5,0 kWh utilizables y hasta 3,84 kVA continuos a 240 VAC, y señala que el respaldo no es compatible con el funcionamiento monofásico a 208 V.",
          "La [hoja de datos de la Tesla Powerwall 3](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf) (edición del Reino Unido, leída el 22 de diciembre de 2026) indica 13,5 kWh de energía de batería utilizable en CA por unidad y, para un sistema de hasta cuatro unidades Powerwall 3 más hasta tres unidades de expansión (siete en total), hasta 94,5 kWh y 44 kW de CA continuos. El número de unidades y las potencias varían según el mercado; lee la hoja de datos de tu mercado.",
          "Los aparatos de alto consumo son más una cuestión de kW que de kWh: según Vattenfall, incluir una bomba de calor o un punto de carga en el respaldo puede elevar la necesidad a 10 o 15 kW o más. Los instaladores suelen dejar el aire acondicionado central, la cocina eléctrica y la secadora fuera de la lista de circuitos con respaldo, salvo que los dimensionen.",
          "Los paneles ayudan a la recuperación más que en las primeras horas: la guía de EnergySage indica que un sistema de respaldo bien diseñado puede funcionar varios días mientras el sol siga cargando la batería. En invierno o con nubes, cuenta solo con la batería.",
          "Esta guía no incluye precios: los precios instalados y los incentivos varían según el país y cambian; pide presupuestos desglosados basados en la misma lista de cargas.",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "Elegir un instalador de baterías domésticas",
        content:
          "**Un sistema de respaldo con batería que se conecta a tu cuadro eléctrico debe instalarlo un electricista autorizado o una empresa instaladora autorizada de solar y almacenamiento; antes de firmar, comprueba la habilitación, la formación del fabricante para tu marca de batería y quién se encarga de los permisos y de la gestión con la distribuidora.**",
        items: [
          "Di qué tipo quieres: pregunta si el presupuesto es de respaldo (y de qué circuitos) o solo de almacenamiento, porque se cablean y se presupuestan de forma distinta.",
          "Comprueba primero la habilitación: pide copia de la autorización que tu país exige para trabajos eléctricos y confírmala con el organismo competente, en lugar de fiarte solo de la web del instalador.",
          "Las certificaciones son una señal secundaria: el [sitio de NABCEP](https://www.nabcep.org/about-us/) (leído el 22 de diciembre de 2026) describe su objetivo como desarrollar programas voluntarios de certificación y acreditación, así que no es una licencia legal; los instaladores formados por fabricantes (por ejemplo, para productos de Tesla, Enphase o SolarEdge) pueden influir en la garantía; confirma las condiciones exactas con el fabricante.",
          "Pregunta quién hace el trabajo y los trámites: si subcontratan la parte eléctrica, quién presenta la solicitud a la distribuidora y quién coordina la inspección. Los requisitos y plazos varían según la región y la distribuidora.",
          "Pide el alcance por escrito: lista de circuitos con respaldo, modelos de batería e inversor, el cálculo de cargas en que se basa el dimensionado, la garantía de la mano de obra y el comprobante del seguro de responsabilidad civil. Después compara al menos dos presupuestos basados en la misma lista de circuitos.",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "Automatizar la prioridad de los circuitos",
        content:
          "**Home Assistant puede desconectar automáticamente las cargas de menor prioridad cuando funciona con batería, lo que puede alargar una batería limitada durante un apagón; usa los mismos patrones que los ejemplos de desplazamiento de carga de la guía de gestión local de la energía.**",
        items: [
          "Una automatización activada por el estado «funcionando con batería» (disponible cuando la integración de tu inversor o batería lo expone; consulta la guía de integración Matter de inversores) puede apagar enchufes inteligentes no esenciales.",
          "Prioriza por importancia: mantén la nevera y el equipo de red, y desconecta primero lo prescindible (iluminación no esencial, aparatos de ocio, carga del coche eléctrico).",
          "La guía de EnergySage (leída el 22 de diciembre de 2026) señala que algunos sistemas más recientes usan software de gestión de cargas en lugar de un cuadro de cargas críticas dedicado y desconectan las cargas de menor prioridad en los picos de demanda. El software se apoya en el diseño eléctrico y no lo sustituye.",
          "La automatización puede reducir la carga, pero no añade capacidad; qué circuitos están cableados físicamente al cuadro de respaldo sigue siendo una decisión de instalación.",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "Coche eléctrico y respaldo",
        content:
          "**Un coche eléctrico solo puede alimentar una casa si el coche y el cargador son ambos bidireccionales; que una combinación concreta sirva como respaldo doméstico depende de los fabricantes y de la distribuidora.**",
        items: [
          "La [página de FEMP del Departamento de Energía de EE. UU. sobre carga bidireccional](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage) (página fechada el 30 de octubre de 2025, leída el 22 de diciembre de 2026) indica que un coche eléctrico bidireccional puede suministrar energía a una carga externa si se combina con un cargador de capacidad equivalente. Sus indicaciones están pensadas para flotas federales de EE. UU.",
          "La misma página aconseja contactar pronto con la compañía eléctrica durante la planificación. En una vivienda, consulta la documentación del fabricante del coche y del cargador y las normas de tu distribuidora antes de comprar.",
          "Un coche también es una carga: en un apagón, desconecta primero la carga del coche eléctrico. Vattenfall incluye los puntos de carga entre los aparatos que elevan los requisitos del respaldo.",
        ],
      },
      limits: {
        id: "limits",
        title: "Lo que este sistema no hace",
        content:
          "**Un sistema doméstico de respaldo con batería no hace que una casa sea independiente de la red a largo plazo, normalmente no se coordina con los sistemas de los vecinos y, en un apagón largo, a menudo no puede alimentar la calefacción o refrigeración de toda la casa.**",
        items: [
          "La autonomía son los kWh utilizables divididos por la carga en kW. A modo de ilustración, no de medición, una batería de 13,5 kWh con una carga constante de 0,5 kW duraría unas 27 horas, antes de pérdidas de conversión y ajustes de reserva.",
          "El respaldo de cada casa suele ser independiente del de un vecino. Un sistema que abastece a varios edificios necesita su propio controlador y, como muestra el ejemplo de LS Electric, es un proyecto comercial.",
          "Sin batería, importa la luz del día: la [página de Sharp Japón sobre el funcionamiento autónomo](https://jp.sharp/sunvista/support/jiritsu/) (leída el 22 de diciembre de 2026) indica que, sin batería, solo hay electricidad mientras los paneles generan. Comprueba a qué caso corresponde tu diseño.",
          "Las cargas de alto consumo, como el aire acondicionado central o la calefacción eléctrica, suelen quedar fuera de la lista de circuitos con respaldo salvo que la batería y el inversor estén dimensionados para ellas; pide al instalador un dimensionado por escrito.",
          "Esta guía es información general, no asesoramiento eléctrico ni jurídico; consulta a un electricista autorizado y a tu distribuidora.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "Preguntas frecuentes",
        faqs: [
          { q: "¿Cómo encuentro un instalador de baterías domésticas cualificado?", a: "Empieza por instaladores que tengan la autorización que tu país exige para trabajos eléctricos y comprueba después la formación del fabricante para tu marca de batería, el seguro, la garantía de la mano de obra y quién gestiona los permisos y la solicitud a la distribuidora. Consigue al menos dos presupuestos por escrito basados en la misma lista de circuitos esenciales y el mismo tipo de respaldo." },
          { q: "¿Una microrred doméstica es lo mismo que estar aislado de la red?", a: "No. Según la definición del DOE y el NREL (2020, leída el 22 de diciembre de 2026), una microrred puede conectarse a la red y desconectarse de ella. Una microrred doméstica sigue conectada en condiciones normales y funciona en isla durante un apagón; una casa aislada no tiene conexión a la red. El respaldo de una casa tampoco suele coordinarse con los sistemas de sus vecinos." },
          { q: "¿Mis paneles solares y mi batería mantendrán la casa en marcha en un apagón?", a: "No automáticamente. Según Vattenfall (leído el 22 de diciembre de 2026), una instalación fotovoltaica convencional conectada a la red se apaga en un apagón y una batería ya instalada no lo cambia por sí sola. El respaldo necesita un inversor preparado para ello y un dispositivo de conmutación; pregunta al instalador qué circuitos cubre." },
          { q: "¿Cuánto tiempo puede mantener una batería doméstica mi casa?", a: "Depende de los kWh utilizables frente a tu carga. La hoja de datos de la Enphase IQ Battery 5P indica 5,0 kWh utilizables y la de la Tesla Powerwall 3 (edición del Reino Unido) 13,5 kWh utilizables; la duración también depende de la potencia del inversor en kW. Pide al instalador un cálculo basado en tu propia lista de cargas en lugar de suponer una duración fija." },
          { q: "¿Necesito paneles solares para que funcione el respaldo con batería?", a: "No. Una batería puede cargarse desde la red y usarse como respaldo sin solar. Con paneles, la guía de EnergySage (leída el 22 de diciembre de 2026) indica que un sistema de respaldo bien diseñado puede seguir cargando la batería de día mientras la red está caída." },
          { q: "¿Puede Home Assistant controlar qué circuitos siguen funcionando en un apagón?", a: "Home Assistant puede automatizar qué cargas controladas por enchufes inteligentes se desconectan primero cuando la integración de tu inversor o batería informa del estado «funcionando con batería». Qué circuitos están cableados físicamente al cuadro de respaldo es una decisión eléctrica de la instalación, que el software no cambia después." },
          { q: "¿Puedo instalarlo yo mismo?", a: "Los sistemas de respaldo que se conectan al cuadro eléctrico de una vivienda suelen requerir un electricista autorizado y, en muchas regiones, notificar a la distribuidora u obtener un permiso. Las normas varían según el país y la distribuidora; compruébalas en tu zona. No es un proyecto al nivel de un enchufe inteligente. Esta guía es información general, no asesoramiento eléctrico ni jurídico; consulta a un electricista autorizado y a tu distribuidora." },
          { q: "¿Qué diferencia hay entre un inversor conectado a la red y uno híbrido para esto?", a: "Un inversor solo conectado a la red se apaga en un apagón; Vattenfall lo describe como una medida de seguridad. Para el respaldo de toda la casa, Vattenfall menciona un inversor híbrido compatible con respaldo, una batería compatible y un dispositivo automático de desconexión de la red." },
          { q: "¿Debo dimensionar para toda la casa o solo para lo esencial?", a: "El respaldo de toda la casa necesita un inversor más potente y a menudo más batería que solo lo esencial, porque los aparatos de alto consumo elevan la necesidad de kW (Vattenfall menciona 10 o 15 kW o más al incluir una bomba de calor o un punto de carga). Muchos hogares empiezan por una lista de lo esencial; el instalador puede presupuestar ambas opciones." },
          { q: "¿Puede un coche eléctrico alimentar mi casa?", a: "Solo con un coche bidireccional y un cargador de capacidad equivalente, según la página de FEMP del Departamento de Energía de EE. UU. (leída el 22 de diciembre de 2026). Antes de comprar, consulta la documentación de ambos fabricantes y las normas de tu distribuidora para el uso doméstico." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "Lecturas relacionadas",
        items: [
          "[Gestión local de la energía en la casa inteligente](/es/smart-home/local-smart-home-energy-management) — la visión general que amplía este artículo",
          "[Integración Matter para inversores solares y bombas de calor](/es/smart-home/matter-solar-inverter-heat-pump-integration) — exponer el estado de la batería y del inversor a Home Assistant",
          "[Mejores baterías domésticas para solar de balcón (EE. UU.)](/es/balcony-solar/best-balcony-solar-home-battery-us-2026) — entre clústeres: hardware y precios actuales de baterías",
          "[¿Necesitas una batería para solar de balcón?](/es/balcony-solar/do-you-need-a-battery-balcony-solar) — entre clústeres: fundamentos del dimensionado de baterías",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Convertir tu hogar en una microrred de energía (2026)",
      description: "Microrred doméstica: tipos de respaldo, dimensionado en kW y kWh, preguntas al instalador, coche eléctrico y desconexión de cargas con Home Assistant.",
      url: "https://www.promptquorum.com/es/smart-home/home-as-energy-microgrid",
      inLanguage: "es",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "Batería de respaldo doméstica" }, { '@type': 'Thing', name: "Microrred doméstica" }, { '@type': 'Thing', name: "Automatización ante apagones" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "es",
      mainEntity: [
        { '@type': 'Question', name: "¿Cómo encuentro un instalador de baterías domésticas cualificado?", acceptedAnswer: { '@type': 'Answer', text: "Empieza por instaladores que tengan la autorización que tu país exige para trabajos eléctricos y comprueba después la formación del fabricante para tu marca de batería, el seguro, la garantía de la mano de obra y quién gestiona los permisos y la solicitud a la distribuidora. Consigue al menos dos presupuestos por escrito basados en la misma lista de circuitos esenciales y el mismo tipo de respaldo." } },
        { '@type': 'Question', name: "¿Una microrred doméstica es lo mismo que estar aislado de la red?", acceptedAnswer: { '@type': 'Answer', text: "No. Según la definición del DOE y el NREL (2020, leída el 22 de diciembre de 2026), una microrred puede conectarse a la red y desconectarse de ella. Una microrred doméstica sigue conectada en condiciones normales y funciona en isla durante un apagón; una casa aislada no tiene conexión a la red. El respaldo de una casa tampoco suele coordinarse con los sistemas de sus vecinos." } },
        { '@type': 'Question', name: "¿Mis paneles solares y mi batería mantendrán la casa en marcha en un apagón?", acceptedAnswer: { '@type': 'Answer', text: "No automáticamente. Según Vattenfall (leído el 22 de diciembre de 2026), una instalación fotovoltaica convencional conectada a la red se apaga en un apagón y una batería ya instalada no lo cambia por sí sola. El respaldo necesita un inversor preparado para ello y un dispositivo de conmutación; pregunta al instalador qué circuitos cubre." } },
        { '@type': 'Question', name: "¿Cuánto tiempo puede mantener una batería doméstica mi casa?", acceptedAnswer: { '@type': 'Answer', text: "Depende de los kWh utilizables frente a tu carga. La hoja de datos de la Enphase IQ Battery 5P indica 5,0 kWh utilizables y la de la Tesla Powerwall 3 (edición del Reino Unido) 13,5 kWh utilizables; la duración también depende de la potencia del inversor en kW. Pide al instalador un cálculo basado en tu propia lista de cargas en lugar de suponer una duración fija." } },
        { '@type': 'Question', name: "¿Necesito paneles solares para que funcione el respaldo con batería?", acceptedAnswer: { '@type': 'Answer', text: "No. Una batería puede cargarse desde la red y usarse como respaldo sin solar. Con paneles, la guía de EnergySage (leída el 22 de diciembre de 2026) indica que un sistema de respaldo bien diseñado puede seguir cargando la batería de día mientras la red está caída." } },
        { '@type': 'Question', name: "¿Puede Home Assistant controlar qué circuitos siguen funcionando en un apagón?", acceptedAnswer: { '@type': 'Answer', text: "Home Assistant puede automatizar qué cargas controladas por enchufes inteligentes se desconectan primero cuando la integración de tu inversor o batería informa del estado «funcionando con batería». Qué circuitos están cableados físicamente al cuadro de respaldo es una decisión eléctrica de la instalación, que el software no cambia después." } },
        { '@type': 'Question', name: "¿Puedo instalarlo yo mismo?", acceptedAnswer: { '@type': 'Answer', text: "Los sistemas de respaldo que se conectan al cuadro eléctrico de una vivienda suelen requerir un electricista autorizado y, en muchas regiones, notificar a la distribuidora u obtener un permiso. Las normas varían según el país y la distribuidora; compruébalas en tu zona. No es un proyecto al nivel de un enchufe inteligente. Esta guía es información general, no asesoramiento eléctrico ni jurídico; consulta a un electricista autorizado y a tu distribuidora." } },
        { '@type': 'Question', name: "¿Qué diferencia hay entre un inversor conectado a la red y uno híbrido para esto?", acceptedAnswer: { '@type': 'Answer', text: "Un inversor solo conectado a la red se apaga en un apagón; Vattenfall lo describe como una medida de seguridad. Para el respaldo de toda la casa, Vattenfall menciona un inversor híbrido compatible con respaldo, una batería compatible y un dispositivo automático de desconexión de la red." } },
        { '@type': 'Question', name: "¿Debo dimensionar para toda la casa o solo para lo esencial?", acceptedAnswer: { '@type': 'Answer', text: "El respaldo de toda la casa necesita un inversor más potente y a menudo más batería que solo lo esencial, porque los aparatos de alto consumo elevan la necesidad de kW (Vattenfall menciona 10 o 15 kW o más al incluir una bomba de calor o un punto de carga). Muchos hogares empiezan por una lista de lo esencial; el instalador puede presupuestar ambas opciones." } },
        { '@type': 'Question', name: "¿Puede un coche eléctrico alimentar mi casa?", acceptedAnswer: { '@type': 'Answer', text: "Solo con un coche bidireccional y un cargador de capacidad equivalente, según la página de FEMP del Departamento de Energía de EE. UU. (leída el 22 de diciembre de 2026). Antes de comprar, consulta la documentación de ambos fabricantes y las normas de tu distribuidora para el uso doméstico." } },
      ],
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-pt.webp',
    title: "Transformando sua casa em uma microrrede de energia (2026)",
    seoTitle: "Microrrede residencial: backup e dimensionamento (2026)",
    intro:
      "Uma microrrede residencial é uma casa cujos painéis solares e bateria continuam funcionando quando a rede elétrica cai. Um relatório de 2020 do Departamento de Energia dos EUA (DOE) e do NREL cita uma casa com solar e armazenamento como um exemplo de microrrede em pequena escala, enquanto uma folha informativa do DOE de 2024 diz que alguns consideram esse sistema uma microrrede pequena e usa o termo para sistemas que conectam vários edifícios. Na prática, o que importa é se o sistema consegue se separar da rede e operar em ilha. Este guia explica os tipos de backup, como dimensionar em quilowatts e quilowatts-hora, o que perguntar ao instalador, carros elétricos e o descarte de cargas com o Home Assistant.",
    metaDescription:
      "Microrrede residencial: tipos de backup, dimensionamento em kW e kWh, perguntas ao instalador, carro elétrico e descarte de cargas com Home Assistant.",
    twitterDescription:
      "Uma microrrede residencial mantém circuitos escolhidos ligados em uma queda de energia: tipos de backup, kW e kWh, perguntas ao instalador.",
    readTime: "9 min de leitura",
    educationalLevel: 'Intermediate',
    audience: "Proprietários de casas inteligentes que avaliam bateria de backup para quedas de energia",
    primaryTerm: "microrrede residencial",
    targetKeywords: [
      "microrrede residencial",
      "microrrede casa solar bateria",
      "bateria backup queda de energia",
      "backup solar com bateria",
      "instalador de bateria residencial",
    ],
    leadAnswerBlock:
      "**Uma microrrede residencial é uma casa cujos painéis solares e bateria conseguem se separar da rede e manter circuitos escolhidos ligados numa queda de energia.** Pelo exemplo do DOE e do NREL, uma casa pode se enquadrar na definição em pequena escala; bateria que para com a rede, não.",
    quickAnswerTop: {
      pt: {
        question: "Posso transformar minha casa em uma microrrede de energia?",
        answer:
          "Sim, se o sistema conseguir operar em ilha: painéis solares, uma bateria e um inversor compatível com backup que se separe da rede e alimente circuitos escolhidos. Um relatório do DOE e do NREL de 2020 (lido em 22 de dezembro de 2026) cita uma casa com solar e armazenamento como um caso de microrrede em pequena escala, embora uma folha informativa do DOE de 2024 (lida em 22 de dezembro de 2026) diga que só alguns a consideram uma microrrede pequena e use o termo para sistemas de vários edifícios. O guia da Vattenfall em alemão (lido em 22 de dezembro de 2026) afirma que um sistema fotovoltaico convencional conectado à rede desliga numa queda de energia e que uma bateria sozinha não muda isso automaticamente. Confira no datasheet a capacidade em kWh e a potência do inversor em kW e compare com a sua lista de cargas.",
        bullets: [
          "Critério de microrrede: a casa consegue se separar da rede e continuar funcionando (DOE e NREL, 2020)",
          "Solar convencional conectado à rede desliga numa queda de energia; o backup exige um inversor preparado para isso",
          "Quatro tipos: sem backup, circuitos essenciais, casa inteira, isolada da rede",
          "Os kWh definem a duração; os kW, o que funciona ao mesmo tempo",
          "O Home Assistant pode descartar cargas, mas a fiação é definida na instalação",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "O que \"microrrede residencial\" significa", anchor: "what-it-means" },
      { label: "Quatro tipos de backup", anchor: "backup-types" },
      { label: "Dimensionando um sistema de backup", anchor: "sizing" },
      { label: "Escolhendo um instalador", anchor: "choosing-installer" },
      { label: "Automatizando a prioridade dos circuitos", anchor: "automating-priority" },
      { label: "Carro elétrico e backup", anchor: "electric-cars" },
      { label: "O que este sistema não faz", anchor: "limits" },
      { label: "Perguntas frequentes", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Uma microrrede residencial é uma casa cujos painéis solares e bateria conseguem se separar da rede e manter circuitos escolhidos funcionando durante uma queda de energia; uma bateria que para quando a rede cai não faz isso." },
      { type: 'plain-terms', content: "A palavra \"microrrede\" é usada para tudo, de um parque industrial a uma casa com bateria. A definição do Departamento de Energia dos EUA se baseia em conseguir se separar da rede e continuar funcionando; um relatório do DOE e do NREL de 2020 conta uma única casa como caso em pequena escala, enquanto uma folha informativa do DOE de 2024 usa o termo para sistemas que conectam vários edifícios. Este guia explica o que uma casa precisa para isso: o inversor certo, uma lista de circuitos com backup, o dimensionamento em kWh e kW e a automação no Home Assistant." },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        items: [
          "Segundo o DOE e o NREL (2020), uma microrrede pode se conectar à rede e se desconectar dela; uma casa com solar e bateria é um exemplo em pequena escala, embora o DOE (2024) diga que só alguns a chamam assim",
          "Segundo a Vattenfall, um sistema fotovoltaico convencional conectado à rede desliga numa queda de energia, e uma bateria sozinha não muda isso",
          "Quatro tipos de backup: nenhum, circuitos essenciais, casa inteira e isolada da rede; pergunte qual deles um orçamento descreve",
          "Dimensione kWh (quanto tempo dura) e kW (o que funciona ao mesmo tempo) com uma lista de cargas por escrito",
          "O Home Assistant pode descartar cargas; os circuitos com backup são definidos pela fiação",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "O que \"microrrede residencial\" significa",
        content:
          "**Uma microrrede residencial é uma casa que consegue se separar da rede e funcionar com os próprios painéis solares e bateria; na definição do DOE e do NREL, essa capacidade de operar em ilha é o que torna algo uma microrrede.**",
        items: [
          "O DOE Microgrid Exchange Group define uma microrrede (tradução livre) como um conjunto de cargas interligadas e recursos energéticos distribuídos dentro de limites elétricos claramente definidos, que age como uma única entidade controlável em relação à rede e pode se conectar e se desconectar dela (citado no [relatório do DOE e do NREL \"Voices of Experience: Microgrids for Resiliency\"](https://www.energy.gov/documents/voices-experience-microgrids-resiliency), novembro de 2020, lido em 22 de dezembro de 2026).",
          "O mesmo relatório descreve uma microrrede ou nanorrede \"atrás do medidor\", normalmente restrita a um único edifício, e dá como exemplo um cliente residencial com solar e armazenamento associados a um inversor inteligente; uma casa pode, portanto, se enquadrar na definição em pequena escala.",
          "Uma [folha informativa da Grid Deployment Office do DOE](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf) (\"Microgrid Overview\", janeiro de 2024, lida em 22 de dezembro de 2026) é mais cautelosa: diz que combinar solar com armazenamento para um único edifício atrás do medidor \"pode ser considerado por alguns uma microrrede pequena\", mas que o próprio documento usa \"microrrede\" para sistemas mais complexos que conectam vários edifícios ou instalações (tradução livre). Se uma única casa conta como microrrede depende, portanto, de quem define o termo.",
          "Uma bateria que só funciona enquanto a rede está presente não passa nesse teste. O [guia da Vattenfall em alemão](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall) (criado em 27 de outubro de 2026, lido em 22 de dezembro de 2026) afirma que um sistema fotovoltaico convencional conectado à rede se desliga sozinho numa queda de energia e que uma bateria já instalada não muda isso automaticamente.",
          "Microrredes comerciais funcionam do mesmo jeito em escala maior. A [Money Today](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501) (14 de fevereiro de 2026) descreve a microrrede da LS Electric em Uiwang, na Coreia do Sul: normalmente opera conectada à rede, se separa abrindo um disjuntor, uma bateria assume na hora e um controlador de microrrede gerencia a separação e a reconexão.",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "Quatro tipos de backup",
        content:
          "**Sistemas solares com bateria se comportam de forma diferente numa queda de energia: alguns não alimentam nada, outros poucos circuitos, outros a casa inteira, e sistemas isolados não dependem da rede; pergunte qual tipo um orçamento descreve.**",
        items: [
          "Sem backup (só conectado à rede): o inversor se desconecta ao detectar uma falha da rede. Os dois guias da Vattenfall em alemão sobre alimentação de emergência ([\"Notstrom und Ersatzstrom\"](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom), criado em 24 de setembro de 2026, e [\"PV-Anlage bei Stromausfall\"](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall), criado em 27 de outubro de 2026; lidos em 22 de dezembro de 2026) descrevem isso como medida de segurança, para que nenhuma corrente do sistema flua para a rede pública enquanto há trabalho nela.",
          "Backup de circuitos essenciais: a bateria alimenta um circuito ou quadro separado com as cargas escolhidas. O [guia da EnergySage](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/) (página datada de 25 de agosto de 2026, lido em 22 de dezembro de 2026) afirma que alguns sistemas são configurados para \"essential loads\" e que a maioria das instalações de bateria passa por um quadro de cargas críticas.",
          "Backup da casa inteira: um dispositivo de transferência separa a casa da rede e alimenta todos os circuitos ou a maioria. A Vattenfall afirma que isso exige um inversor híbrido compatível com backup, uma bateria compatível e um dispositivo automático de desconexão da rede, e que mesmo assim nem todos os aparelhos funcionam ao mesmo tempo.",
          "Isolada da rede (off-grid): sem conexão com a rede. É outro projeto, com outras questões de licenciamento, concessionária e dimensionamento; este guia não o cobre.",
          "Dois detalhes diferenciam orçamentos parecidos: quantas fases têm backup (a Vattenfall afirma que soluções de emergência monofásicas muitas vezes não conseguem, ou só em parte, alimentar fogão elétrico, bomba de calor e carregador veicular) e se a transferência é automática ou manual.",
        ],
      },
      sizing: {
        id: "sizing",
        title: "Dimensionando um sistema de backup",
        content:
          "**A duração do backup é o número de quilowatts-hora da bateria dividido pela carga que você alimenta, e o que funciona ao mesmo tempo é limitado pela potência em quilowatts do inversor; dimensione os dois valores com uma lista de cargas por escrito.**",
        items: [
          "Comece pela lista de cargas: anote para cada aparelho essencial os watts e as horas por dia (watts x horas / 1000 = kWh por dia). O guia americano da EnergySage (lido em 22 de dezembro de 2026) calcula um exemplo de cerca de 210 W contínuos, aproximadamente 5 kWh por dia.",
          "Leia a capacidade (kWh) e a potência (kW) separadamente no datasheet. O [datasheet da Enphase IQ Battery 5P para a América do Norte](https://enphase.com/download/iq-battery-5p-data-sheet) (edição de 6 de maio de 2025, lido em 22 de dezembro de 2026) informa 5,0 kWh utilizáveis e até 3,84 kVA contínuos a 240 VAC, e diz que o backup não é compatível com operação monofásica a 208 V.",
          "O [datasheet da Tesla Powerwall 3](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf) (edição do Reino Unido, lido em 22 de dezembro de 2026) informa 13,5 kWh de energia de bateria utilizável em CA por unidade e, para um sistema de até quatro unidades Powerwall 3 mais até três unidades de expansão (sete no total), até 94,5 kWh e 44 kW de CA contínuos. A quantidade de unidades e as potências variam conforme o mercado; leia o datasheet do seu mercado.",
          "Aparelhos de alto consumo são mais uma questão de kW do que de kWh: segundo a Vattenfall, incluir uma bomba de calor ou um carregador veicular no backup pode elevar a necessidade para 10 a 15 kW ou mais. Os instaladores costumam deixar ar-condicionado central, fogão elétrico e secadora fora da lista de circuitos com backup, a menos que os dimensionem.",
          "Os painéis ajudam na recuperação mais do que nas primeiras horas: o guia da EnergySage afirma que um sistema de backup bem projetado pode funcionar por dias enquanto o sol continuar recarregando a bateria. No inverno ou com nuvens, conte só com a bateria.",
          "Este guia não lista preços: preços instalados e incentivos variam conforme o país e mudam; peça orçamentos detalhados com base na mesma lista de cargas.",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "Escolhendo um instalador de bateria residencial",
        content:
          "**Um sistema de backup com bateria ligado ao seu quadro elétrico deve ser instalado por eletricista habilitado ou empresa habilitada de solar e armazenamento; antes de assinar, confira a habilitação, o treinamento do fabricante para a sua marca de bateria e quem cuida das licenças e da aprovação junto à distribuidora.**",
        items: [
          "Diga que tipo você quer: pergunte se o orçamento é de backup (e de quais circuitos) ou só de armazenamento, porque a fiação e o preço são diferentes.",
          "Confira primeiro a habilitação: peça cópia do registro que o seu país exige para serviços elétricos e confirme com o órgão responsável, em vez de confiar só no site do instalador.",
          "Certificações são um sinal secundário: o [site da NABCEP](https://www.nabcep.org/about-us/) (lido em 22 de dezembro de 2026) descreve seu objetivo como desenvolver programas voluntários de certificação e credenciamento, então não é uma licença legal; instaladores treinados por fabricantes (por exemplo, para produtos Tesla, Enphase ou SolarEdge) podem importar para a garantia; confirme os termos exatos com o fabricante.",
          "Pergunte quem faz o trabalho e a papelada: se a parte elétrica é subcontratada, quem protocola o pedido de conexão na distribuidora e quem agenda a vistoria. Os requisitos e prazos variam conforme a região e a distribuidora.",
          "Peça o escopo por escrito: lista de circuitos com backup, modelos de bateria e inversor, o cálculo de cargas por trás do dimensionamento, a garantia do serviço e o comprovante de seguro de responsabilidade civil. Depois compare pelo menos dois orçamentos baseados na mesma lista de circuitos.",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "Automatizando a prioridade dos circuitos",
        content:
          "**O Home Assistant pode descartar automaticamente as cargas de menor prioridade quando o sistema opera na bateria, o que pode esticar uma bateria limitada durante uma queda de energia; ele usa os mesmos padrões dos exemplos de deslocamento de carga do guia de gestão local de energia.**",
        items: [
          "Uma automação disparada pelo estado \"operando na bateria\" (disponível quando a integração do seu inversor ou bateria o expõe; veja o guia de integração Matter de inversores) pode desligar tomadas inteligentes não essenciais.",
          "Priorize por importância: mantenha a geladeira e o equipamento de rede e descarte primeiro o que é dispensável (iluminação não essencial, aparelhos de entretenimento, recarga do carro elétrico).",
          "O guia da EnergySage (lido em 22 de dezembro de 2026) observa que alguns sistemas mais novos usam software de gestão de cargas em vez de um quadro de cargas críticas dedicado, descartando cargas de menor prioridade nos picos de demanda. O software se apoia no projeto elétrico e não o substitui.",
          "A automação pode reduzir a carga, mas não aumenta a capacidade; quais circuitos ficam fisicamente ligados ao quadro de backup continua sendo uma decisão da instalação.",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "Carro elétrico e backup",
        content:
          "**Um carro elétrico só pode alimentar uma casa se o carro e o carregador forem ambos bidirecionais; se uma combinação específica serve como backup residencial depende dos fabricantes e da distribuidora.**",
        items: [
          "A [página da FEMP, do Departamento de Energia dos EUA, sobre carregamento bidirecional](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage) (página datada de 30 de outubro de 2025, lida em 22 de dezembro de 2026) afirma que um carro elétrico bidirecional pode fornecer energia a uma carga externa quando combinado com um carregador de capacidade equivalente. As orientações se destinam a frotas federais dos EUA.",
          "A mesma página aconselha contatar cedo a companhia de energia no planejamento. Para uma casa, consulte a documentação do fabricante do carro e do carregador e as regras da sua distribuidora antes de comprar.",
          "Um carro também é uma carga: numa queda de energia, descarte primeiro a recarga do carro elétrico. A Vattenfall inclui os carregadores veiculares entre os equipamentos que elevam os requisitos do backup.",
        ],
      },
      limits: {
        id: "limits",
        title: "O que este sistema não faz",
        content:
          "**Um sistema residencial de backup com bateria não torna a casa independente da rede no longo prazo, normalmente não se coordena com os sistemas dos vizinhos e, numa queda longa, muitas vezes não consegue alimentar o aquecimento ou o ar-condicionado da casa toda.**",
        items: [
          "A autonomia é o kWh utilizável dividido pela carga em kW. Como ilustração, e não medição, uma bateria de 13,5 kWh com carga constante de 0,5 kW duraria cerca de 27 horas, antes de perdas de conversão e ajustes de reserva.",
          "O backup de cada casa costuma ser independente do de um vizinho. Um sistema que atende vários prédios precisa de controlador próprio e, como mostra o exemplo da LS Electric, é um projeto comercial.",
          "Sem bateria, a luz do dia importa: a [página da Sharp Japão sobre operação autônoma](https://jp.sharp/sunvista/support/jiritsu/) (lida em 22 de dezembro de 2026) afirma que, sem bateria, só há energia enquanto os painéis geram. Confira em qual caso o seu projeto se enquadra.",
          "Cargas de alto consumo, como ar-condicionado central ou aquecimento elétrico, costumam ficar fora da lista de circuitos com backup, a menos que a bateria e o inversor sejam dimensionados para elas; peça ao instalador um dimensionamento por escrito.",
          "Este guia é informação geral, não aconselhamento elétrico nem jurídico; consulte um eletricista habilitado e a sua distribuidora.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "Perguntas frequentes",
        faqs: [
          { q: "Como encontro um instalador de bateria residencial qualificado?", a: "Comece por instaladores que tenham a habilitação que o seu país exige para serviços elétricos e depois confira o treinamento do fabricante para a sua marca de bateria, o seguro, a garantia do serviço e quem cuida das licenças e do pedido de conexão na distribuidora. Consiga pelo menos dois orçamentos por escrito baseados na mesma lista de circuitos essenciais e no mesmo tipo de backup." },
          { q: "Uma microrrede residencial é a mesma coisa que ficar isolado da rede?", a: "Não. Pela definição do DOE e do NREL (2020, lida em 22 de dezembro de 2026), uma microrrede pode se conectar à rede e se desconectar dela. Uma microrrede residencial normalmente fica conectada e opera em ilha durante uma queda de energia; uma casa isolada não tem conexão com a rede. O backup de uma casa também normalmente não se coordena com os sistemas dos vizinhos." },
          { q: "Meus painéis solares e minha bateria mantêm a casa funcionando numa queda de energia?", a: "Não automaticamente. Segundo a Vattenfall (lido em 22 de dezembro de 2026), um sistema fotovoltaico convencional conectado à rede desliga numa queda de energia e uma bateria já instalada não muda isso por si só. O backup exige um inversor preparado para isso e um dispositivo de transferência; pergunte ao instalador quais circuitos são cobertos." },
          { q: "Quanto tempo uma bateria residencial consegue manter minha casa?", a: "Depende dos kWh utilizáveis em relação à sua carga. O datasheet da Enphase IQ Battery 5P informa 5,0 kWh utilizáveis e o da Tesla Powerwall 3 (edição do Reino Unido) 13,5 kWh utilizáveis; a duração também depende da potência do inversor em kW. Peça ao instalador um cálculo com base na sua própria lista de cargas em vez de supor uma duração fixa." },
          { q: "Preciso de painéis solares para o backup com bateria funcionar?", a: "Não. Uma bateria pode ser carregada pela rede e usada como backup sem solar. Com painéis, o guia da EnergySage (lido em 22 de dezembro de 2026) afirma que um sistema de backup bem projetado pode continuar recarregando a bateria durante o dia enquanto a rede está fora do ar." },
          { q: "O Home Assistant pode controlar quais circuitos continuam ligados numa queda de energia?", a: "O Home Assistant pode automatizar quais cargas controladas por tomadas inteligentes são descartadas primeiro quando a integração do seu inversor ou bateria informa o estado \"operando na bateria\". Quais circuitos ficam fisicamente ligados ao quadro de backup é uma decisão elétrica da instalação, que o software não muda depois." },
          { q: "Posso instalar isso por conta própria?", a: "Sistemas de backup ligados ao quadro elétrico de uma casa costumam exigir eletricista habilitado e, em muitas regiões, comunicação à distribuidora ou licença. As regras variam conforme o país e a distribuidora; confira na sua região. Não é um projeto do nível de uma tomada inteligente. Este guia é informação geral, não aconselhamento elétrico nem jurídico; consulte um eletricista habilitado e a sua distribuidora." },
          { q: "Qual a diferença entre inversor conectado à rede e híbrido para isso?", a: "Um inversor só conectado à rede desliga numa queda de energia; a Vattenfall descreve isso como medida de segurança. Para backup da casa inteira, a Vattenfall menciona um inversor híbrido compatível com backup, uma bateria compatível e um dispositivo automático de desconexão da rede." },
          { q: "Devo dimensionar para a casa inteira ou só para o essencial?", a: "O backup da casa inteira exige um inversor mais potente e muitas vezes mais bateria do que só o essencial, porque aparelhos de alto consumo elevam a necessidade de kW (a Vattenfall menciona 10 a 15 kW ou mais ao incluir bomba de calor ou carregador veicular). Muitas famílias começam por uma lista do essencial; o instalador pode orçar as duas opções." },
          { q: "Um carro elétrico pode alimentar minha casa?", a: "Só com um carro bidirecional e um carregador de capacidade equivalente, segundo a página da FEMP, do Departamento de Energia dos EUA (lida em 22 de dezembro de 2026). Antes de comprar, consulte a documentação dos dois fabricantes e as regras da sua distribuidora para uso residencial." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "Leituras relacionadas",
        items: [
          "[Gestão local de energia na casa inteligente](/pt/smart-home/local-smart-home-energy-management) — a visão geral que este artigo amplia",
          "[Integração Matter para inversores solares e bombas de calor](/pt/smart-home/matter-solar-inverter-heat-pump-integration) — expor o estado da bateria e do inversor ao Home Assistant",
          "[Melhores baterias residenciais para solar de varanda (EUA)](/pt/balcony-solar/best-balcony-solar-home-battery-us-2026) — entre clusters: hardware e preços atuais de baterias",
          "[Você precisa de bateria para solar de varanda?](/pt/balcony-solar/do-you-need-a-battery-balcony-solar) — entre clusters: fundamentos do dimensionamento de baterias",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Transformando sua casa em uma microrrede de energia (2026)",
      description: "Microrrede residencial: tipos de backup, dimensionamento em kW e kWh, perguntas ao instalador, carro elétrico e descarte de cargas com Home Assistant.",
      url: "https://www.promptquorum.com/pt/smart-home/home-as-energy-microgrid",
      inLanguage: "pt-BR",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "Bateria de backup residencial" }, { '@type': 'Thing', name: "Microrrede residencial" }, { '@type': 'Thing', name: "Automação em quedas de energia" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "pt-BR",
      mainEntity: [
        { '@type': 'Question', name: "Como encontro um instalador de bateria residencial qualificado?", acceptedAnswer: { '@type': 'Answer', text: "Comece por instaladores que tenham a habilitação que o seu país exige para serviços elétricos e depois confira o treinamento do fabricante para a sua marca de bateria, o seguro, a garantia do serviço e quem cuida das licenças e do pedido de conexão na distribuidora. Consiga pelo menos dois orçamentos por escrito baseados na mesma lista de circuitos essenciais e no mesmo tipo de backup." } },
        { '@type': 'Question', name: "Uma microrrede residencial é a mesma coisa que ficar isolado da rede?", acceptedAnswer: { '@type': 'Answer', text: "Não. Pela definição do DOE e do NREL (2020, lida em 22 de dezembro de 2026), uma microrrede pode se conectar à rede e se desconectar dela. Uma microrrede residencial normalmente fica conectada e opera em ilha durante uma queda de energia; uma casa isolada não tem conexão com a rede. O backup de uma casa também normalmente não se coordena com os sistemas dos vizinhos." } },
        { '@type': 'Question', name: "Meus painéis solares e minha bateria mantêm a casa funcionando numa queda de energia?", acceptedAnswer: { '@type': 'Answer', text: "Não automaticamente. Segundo a Vattenfall (lido em 22 de dezembro de 2026), um sistema fotovoltaico convencional conectado à rede desliga numa queda de energia e uma bateria já instalada não muda isso por si só. O backup exige um inversor preparado para isso e um dispositivo de transferência; pergunte ao instalador quais circuitos são cobertos." } },
        { '@type': 'Question', name: "Quanto tempo uma bateria residencial consegue manter minha casa?", acceptedAnswer: { '@type': 'Answer', text: "Depende dos kWh utilizáveis em relação à sua carga. O datasheet da Enphase IQ Battery 5P informa 5,0 kWh utilizáveis e o da Tesla Powerwall 3 (edição do Reino Unido) 13,5 kWh utilizáveis; a duração também depende da potência do inversor em kW. Peça ao instalador um cálculo com base na sua própria lista de cargas em vez de supor uma duração fixa." } },
        { '@type': 'Question', name: "Preciso de painéis solares para o backup com bateria funcionar?", acceptedAnswer: { '@type': 'Answer', text: "Não. Uma bateria pode ser carregada pela rede e usada como backup sem solar. Com painéis, o guia da EnergySage (lido em 22 de dezembro de 2026) afirma que um sistema de backup bem projetado pode continuar recarregando a bateria durante o dia enquanto a rede está fora do ar." } },
        { '@type': 'Question', name: "O Home Assistant pode controlar quais circuitos continuam ligados numa queda de energia?", acceptedAnswer: { '@type': 'Answer', text: "O Home Assistant pode automatizar quais cargas controladas por tomadas inteligentes são descartadas primeiro quando a integração do seu inversor ou bateria informa o estado \"operando na bateria\". Quais circuitos ficam fisicamente ligados ao quadro de backup é uma decisão elétrica da instalação, que o software não muda depois." } },
        { '@type': 'Question', name: "Posso instalar isso por conta própria?", acceptedAnswer: { '@type': 'Answer', text: "Sistemas de backup ligados ao quadro elétrico de uma casa costumam exigir eletricista habilitado e, em muitas regiões, comunicação à distribuidora ou licença. As regras variam conforme o país e a distribuidora; confira na sua região. Não é um projeto do nível de uma tomada inteligente. Este guia é informação geral, não aconselhamento elétrico nem jurídico; consulte um eletricista habilitado e a sua distribuidora." } },
        { '@type': 'Question', name: "Qual a diferença entre inversor conectado à rede e híbrido para isso?", acceptedAnswer: { '@type': 'Answer', text: "Um inversor só conectado à rede desliga numa queda de energia; a Vattenfall descreve isso como medida de segurança. Para backup da casa inteira, a Vattenfall menciona um inversor híbrido compatível com backup, uma bateria compatível e um dispositivo automático de desconexão da rede." } },
        { '@type': 'Question', name: "Devo dimensionar para a casa inteira ou só para o essencial?", acceptedAnswer: { '@type': 'Answer', text: "O backup da casa inteira exige um inversor mais potente e muitas vezes mais bateria do que só o essencial, porque aparelhos de alto consumo elevam a necessidade de kW (a Vattenfall menciona 10 a 15 kW ou mais ao incluir bomba de calor ou carregador veicular). Muitas famílias começam por uma lista do essencial; o instalador pode orçar as duas opções." } },
        { '@type': 'Question', name: "Um carro elétrico pode alimentar minha casa?", acceptedAnswer: { '@type': 'Answer', text: "Só com um carro bidirecional e um carregador de capacidade equivalente, segundo a página da FEMP, do Departamento de Energia dos EUA (lida em 22 de dezembro de 2026). Antes de comprar, consulte a documentação dos dois fabricantes e as regras da sua distribuidora para uso residencial." } },
      ],
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-ar.webp',
    title: "تحويل منزلك إلى شبكة طاقة صغيرة (2026)",
    seoTitle: "الشبكة الصغيرة المنزلية: طاقة شمسية وبطارية (2026)",
    intro:
      "الشبكة الصغيرة المنزلية (microgrid) هي منزل تواصل ألواحه الشمسية وبطاريته العمل عند انقطاع الشبكة الكهربائية. يذكر تقرير صدر عام 2020 عن وزارة الطاقة الأمريكية (DOE) ومختبر NREL منزلًا واحدًا مزودًا بطاقة شمسية وتخزين كمثال صغير على الشبكات الصغيرة، بينما تقول ورقة حقائق من DOE لعام 2024 إن بعضهم يعدّ هذا النظام شبكة صغيرة، وتستخدم المصطلح نفسه لأنظمة تربط عدة مبانٍ. والمهم عمليًا هو قدرة النظام على الانفصال عن الشبكة والعمل بشكل معزول. يغطي هذا الدليل أنواع الطاقة الاحتياطية، وتحديد السعة بالكيلوواط والكيلوواط ساعة، وأسئلة المُركِّب، والسيارات الكهربائية، وفصل الأحمال تلقائيًا عبر Home Assistant.",
    metaDescription:
      "الشبكة الصغيرة المنزلية: أنواع الطاقة الاحتياطية، وتحديد السعة بـ kW وkWh، وأسئلة المُركِّب، والسيارة الكهربائية، وفصل الأحمال عبر Home Assistant.",
    twitterDescription:
      "تُبقي الشبكة الصغيرة المنزلية دوائر مختارة تعمل عند انقطاع الكهرباء: أنواع الطاقة الاحتياطية، kW وkWh، وأسئلة المُركِّب.",
    readTime: "قراءة في 9 دقائق",
    educationalLevel: 'Intermediate',
    audience: "أصحاب المنازل الذكية الذين يدرسون بطارية احتياطية لانقطاع الكهرباء",
    primaryTerm: "الشبكة الصغيرة المنزلية",
    targetKeywords: [
      "الشبكة الصغيرة المنزلية",
      "microgrid منزلي",
      "بطارية احتياطية لانقطاع الكهرباء",
      "طاقة شمسية مع بطارية احتياطية",
      "مُركِّب بطارية منزلية",
    ],
    leadAnswerBlock:
      "**الشبكة الصغيرة المنزلية هي منزل تستطيع ألواحه الشمسية وبطاريته الانفصال عن الشبكة وإبقاء دوائر مختارة تعمل أثناء انقطاع الكهرباء.** وفق مثال DOE وNREL، يمكن لمنزل واحد أن يستوفي التعريف على نطاق صغير؛ أما البطارية التي تتوقف عند انقطاع الشبكة فلا.",
    quickAnswerTop: {
      ar: {
        question: "هل يمكنني تحويل منزلي إلى شبكة طاقة صغيرة؟",
        answer:
          "نعم، إذا كان النظام قادرًا على العمل بشكل معزول: ألواح شمسية وبطارية ومحوّل (inverter) يدعم الطاقة الاحتياطية وينفصل عن الشبكة ويغذي دوائر مختارة. يذكر تقرير DOE وNREL لعام 2020 (قُرئ في 22 ديسمبر 2026) منزلًا واحدًا مزودًا بطاقة شمسية وتخزين كحالة صغيرة من الشبكات الصغيرة، بينما تذكر ورقة حقائق من DOE لعام 2024 (قُرئت في 22 ديسمبر 2026) أن بعضهم فقط يعدّ ذلك شبكة صغيرة وأنها تستخدم المصطلح لأنظمة المباني المتعددة. ويذكر دليل Vattenfall بالألمانية (قُرئ في 22 ديسمبر 2026) أن نظام الطاقة الشمسية التقليدي المرتبط بالشبكة يتوقف عند انقطاع الكهرباء، وأن البطارية وحدها لا تغيّر ذلك تلقائيًا. راجع في ورقة البيانات سعة البطارية بالـ kWh وقدرة المحوّل بالـ kW، وقارنهما بقائمة أحمالك.",
        bullets: [
          "معيار الشبكة الصغيرة: يستطيع المنزل الانفصال عن الشبكة ومواصلة العمل (DOE وNREL، 2020)",
          "الطاقة الشمسية التقليدية المرتبطة بالشبكة تتوقف عند الانقطاع؛ والطاقة الاحتياطية تحتاج إلى محوّل مهيأ لها",
          "أربعة أنواع: بلا احتياط، دوائر أساسية، المنزل كله، معزول عن الشبكة",
          "الـ kWh تحدد المدة، والـ kW تحدد ما يعمل في الوقت نفسه",
          "يستطيع Home Assistant فصل الأحمال، لكن التوصيلات تحددها أعمال التركيب",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "ماذا تعني «الشبكة الصغيرة المنزلية»", anchor: "what-it-means" },
      { label: "أربعة أنواع من الطاقة الاحتياطية", anchor: "backup-types" },
      { label: "تحديد سعة نظام احتياطي", anchor: "sizing" },
      { label: "اختيار المُركِّب", anchor: "choosing-installer" },
      { label: "أتمتة أولوية الدوائر", anchor: "automating-priority" },
      { label: "السيارة الكهربائية والطاقة الاحتياطية", anchor: "electric-cars" },
      { label: "ما لا يفعله هذا النظام", anchor: "limits" },
      { label: "الأسئلة الشائعة", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "الشبكة الصغيرة المنزلية هي منزل تستطيع ألواحه الشمسية وبطاريته الانفصال عن الشبكة وإبقاء دوائر مختارة تعمل أثناء الانقطاع؛ أما البطارية التي تتوقف عند انقطاع الشبكة فلا تفعل ذلك." },
      { type: 'plain-terms', content: "تُستخدم كلمة «microgrid» لأشياء كثيرة، من مجمّع صناعي إلى منزل فيه بطارية. يركز تعريف وزارة الطاقة الأمريكية على القدرة على الانفصال عن الشبكة ومواصلة العمل؛ ويعدّ تقرير DOE وNREL لعام 2020 منزلًا واحدًا حالة على نطاق صغير، بينما تستخدم ورقة حقائق من DOE لعام 2024 المصطلح لأنظمة تربط عدة مبانٍ. يشرح هذا الدليل ما يحتاجه المنزل لذلك: المحوّل المناسب، وقائمة بالدوائر ذات الطاقة الاحتياطية، وتحديد السعة بـ kWh وkW، والأتمتة في Home Assistant." },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "الخلاصة",
        isTldr: true,
        items: [
          "تستطيع الشبكة الصغيرة الاتصال بالشبكة والانفصال عنها؛ ووفق DOE وNREL (2020) فإن هذه القدرة على العمل المعزول هي ما يعرّفها، ومنزل واحد فيه طاقة شمسية وتخزين مثال صغير عليها، مع أن ورقة حقائق من DOE لعام 2024 تقول إن بعضهم فقط يعدّه شبكة صغيرة",
          "وفق Vattenfall، يتوقف نظام الطاقة الشمسية التقليدي المرتبط بالشبكة عند انقطاع الكهرباء، والبطارية وحدها لا تغيّر ذلك",
          "أربعة أنواع: بلا احتياط، دوائر أساسية، المنزل كله، معزول عن الشبكة؛ اسأل أيها يصفه عرض السعر",
          "حدّد الـ kWh (المدة) والـ kW (ما يعمل معًا) بالاعتماد على قائمة أحمال مكتوبة",
          "يستطيع Home Assistant فصل الأحمال، أما الدوائر ذات الطاقة الاحتياطية فتحددها التوصيلات",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "ماذا تعني «الشبكة الصغيرة المنزلية»",
        content:
          "**الشبكة الصغيرة المنزلية هي منزل يستطيع الانفصال عن الشبكة والعمل بألواحه الشمسية وبطاريته؛ وفي تعريف DOE وNREL فإن هذه القدرة على العمل المعزول هي ما يجعل النظام شبكة صغيرة.**",
        items: [
          "تعرّف مجموعة DOE Microgrid Exchange Group الشبكة الصغيرة (ترجمة حرة) بأنها مجموعة من الأحمال المترابطة ومصادر الطاقة الموزعة داخل حدود كهربائية محددة بوضوح، تعمل مع الشبكة ككيان واحد قابل للتحكم، ويمكنها الاتصال بالشبكة والانفصال عنها (مقتبس من [تقرير DOE وNREL «Voices of Experience: Microgrids for Resiliency»](https://www.energy.gov/documents/voices-experience-microgrids-resiliency)، نوفمبر 2020، قُرئ في 22 ديسمبر 2026).",
          "ويصف التقرير نفسه شبكة صغيرة «خلف العداد» أو شبكة نانوية تقتصر عادةً على مبنى واحد، ومثالها عميل سكني لديه طاقة شمسية وتخزين مع محوّل ذكي؛ ولذلك قد يطابق منزل واحد التعريف على نطاق صغير.",
          "وتبدو [ورقة الحقائق الصادرة عن مكتب نشر الشبكات (Grid Deployment Office) في DOE](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf) («Microgrid Overview»، يناير 2024، قُرئت في 22 ديسمبر 2026) أكثر حذرًا: فهي تذكر أن الجمع بين الطاقة الشمسية والتخزين لدعم مبنى واحد خلف العداد «قد يعدّه بعضهم شبكة صغيرة»، لكن الوثيقة نفسها تستخدم مصطلح «microgrid» للأنظمة الأكثر تعقيدًا التي تربط عدة مبانٍ أو منشآت (ترجمة حرة). ولذلك يعتمد اعتبار منزل واحد شبكة صغيرة على من يعرّف المصطلح.",
          "البطارية التي تعمل فقط ما دامت الشبكة موجودة لا تجتاز هذا الاختبار. يذكر [دليل Vattenfall بالألمانية](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall) (أُنشئ في 27 أكتوبر 2026، قُرئ في 22 ديسمبر 2026) أن نظام الطاقة الشمسية التقليدي المرتبط بالشبكة يتوقف من تلقاء نفسه عند انقطاع الكهرباء، وأن وجود بطارية لا يغيّر ذلك تلقائيًا.",
          "تعمل الشبكات الصغيرة التجارية بالمبدأ نفسه على نطاق أكبر. تصف [Money Today](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501) (14 فبراير 2026) شبكة LS Electric الصغيرة في أويوانغ بكوريا الجنوبية: تعمل عادةً متصلة بالشبكة، وتنفصل عنها بفتح قاطع، وتتولى بطارية التغذية فورًا، ويدير متحكم الشبكة الصغيرة الانفصال وإعادة الاتصال.",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "أربعة أنواع من الطاقة الاحتياطية",
        content:
          "**تتصرف أنظمة الطاقة الشمسية مع البطارية بشكل مختلف عند الانقطاع: بعضها لا يغذي شيئًا، وبعضها دوائر قليلة، وبعضها المنزل كله، والأنظمة المعزولة لا تعتمد على الشبكة؛ لذلك اسأل أي نوع يصفه عرض السعر.**",
        items: [
          "بلا طاقة احتياطية (مرتبط بالشبكة فقط): ينفصل المحوّل عند اكتشاف عطل في الشبكة. يصف دليلا Vattenfall بالألمانية عن الطاقة الاحتياطية ([«Notstrom und Ersatzstrom»](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom)، أُنشئ في 24 سبتمبر 2026، و[«PV-Anlage bei Stromausfall»](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall)، أُنشئ في 27 أكتوبر 2026؛ قُرئا في 22 ديسمبر 2026) ذلك كإجراء أمان، حتى لا يتدفق تيار من النظام إلى الشبكة العامة أثناء العمل عليها.",
          "طاقة احتياطية للدوائر الأساسية: تغذي البطارية دائرة أو لوحة منفصلة تضم الأحمال المختارة. يذكر [دليل EnergySage](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/) (الصفحة مؤرخة في 25 أغسطس 2026، قُرئ في 22 ديسمبر 2026) أن بعض الأنظمة تُضبط لـ «essential loads»، وأن معظم تركيبات البطاريات تمر عبر لوحة أحمال حرجة.",
          "طاقة احتياطية للمنزل كله: جهاز تحويل يفصل المنزل عن الشبكة ويغذي كل الدوائر أو معظمها. يذكر Vattenfall أن ذلك يتطلب محوّلًا هجينًا يدعم الطاقة الاحتياطية وبطارية متوافقة وجهاز فصل تلقائي عن الشبكة، وأنه حتى حينئذ لا تعمل كل الأجهزة معًا.",
          "معزول عن الشبكة (off-grid): بلا اتصال بالشبكة. هذا مشروع مختلف له أسئلته الخاصة بالتصاريح وشركة الكهرباء وتحديد السعة، ولا يغطيه هذا الدليل.",
          "تفصيلان يميّزان عروضًا تبدو متشابهة: عدد الأطوار ذات الطاقة الاحتياطية (يذكر Vattenfall أن حلول الطوارئ أحادية الطور كثيرًا ما لا تشغّل الموقد الكهربائي والمضخة الحرارية وشاحن السيارة، أو تشغّلها جزئيًا فقط)، وهل التحويل تلقائي أم يدوي.",
        ],
      },
      sizing: {
        id: "sizing",
        title: "تحديد سعة نظام احتياطي",
        content:
          "**مدة الطاقة الاحتياطية هي كيلوواط ساعة البطارية مقسومة على الحمل الذي تغذيه، وما يعمل في الوقت نفسه تحدّه قدرة المحوّل بالكيلوواط؛ لذلك حدّد القيمتين بالاعتماد على قائمة أحمال مكتوبة.**",
        items: [
          "ابدأ بقائمة الأحمال: دوّن لكل جهاز أساسي الواط وساعات التشغيل يوميًا (الواط × الساعات ÷ 1000 = kWh يوميًا). يحسب دليل EnergySage الأمريكي (قُرئ في 22 ديسمبر 2026) مثالًا بنحو 210 واط مستمرة، أي نحو 5 kWh يوميًا.",
          "اقرأ السعة (kWh) والقدرة (kW) كلًّا على حدة في ورقة البيانات. تذكر [ورقة بيانات Enphase IQ Battery 5P لأمريكا الشمالية](https://enphase.com/download/iq-battery-5p-data-sheet) (إصدار 6 مايو 2025، قُرئت في 22 ديسمبر 2026) سعة قابلة للاستخدام 5.0 kWh وحتى 3.84 kVA بشكل مستمر عند 240 VAC، وتنص على أن الطاقة الاحتياطية غير مدعومة للتشغيل أحادي الطور عند 208 V.",
          "تذكر [ورقة بيانات Tesla Powerwall 3](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf) (الإصدار البريطاني، قُرئت في 22 ديسمبر 2026) طاقة بطارية قابلة للاستخدام بالتيار المتردد قدرها 13.5 kWh لكل وحدة، وحتى 94.5 kWh و44 kW بالتيار المتردد بشكل مستمر لنظام يضم حتى أربع وحدات Powerwall 3 مع ما يصل إلى ثلاث وحدات توسعة (سبع وحدات إجمالًا). يختلف عدد الوحدات والقدرات حسب السوق؛ اقرأ ورقة البيانات الخاصة بسوقك.",
          "الأجهزة ذات الاستهلاك العالي مسألة kW أكثر منها kWh: يذكر Vattenfall أن إضافة مضخة حرارية أو شاحن سيارة إلى الطاقة الاحتياطية قد ترفع المطلوب إلى 10–15 kW أو أكثر. وغالبًا ما يترك المُركِّبون أجهزة التكييف المركزي والموقد الكهربائي والمجفف خارج قائمة الدوائر ذات الطاقة الاحتياطية ما لم يحددوا سعة لها.",
          "تساعد الألواح الشمسية في التعافي أكثر مما تساعد في الساعات الأولى: يذكر دليل EnergySage أن نظامًا احتياطيًا جيد التصميم قد يعمل أيامًا ما دامت الشمس تواصل شحن البطارية. في الشتاء أو مع الغيوم، خطّط بالاعتماد على البطارية وحدها.",
          "لا يذكر هذا الدليل أسعارًا: فأسعار التركيب والحوافز تختلف بين البلدان وتتغير؛ اطلب عروضًا مفصلة مبنية على قائمة الأحمال نفسها.",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "اختيار مُركِّب بطارية منزلية",
        content:
          "**ينبغي أن يركّب نظام البطارية الاحتياطي المتصل بلوحة الكهرباء كهربائيٌّ مرخّص أو مقاول مرخّص للطاقة الشمسية والتخزين؛ وقبل التوقيع تحقق من الترخيص وتدريب الشركة المصنّعة لعلامة بطاريتك ومن يتولى التصاريح وموافقة شركة الكهرباء.**",
        items: [
          "حدّد النوع الذي تريده: اسأل هل عرض السعر لطاقة احتياطية (وأي دوائر) أم للتخزين فقط، فالتوصيل والسعر يختلفان.",
          "تحقق من الترخيص أولًا: اطلب نسخة من الترخيص الذي يشترطه بلدك للأعمال الكهربائية وأكّده لدى الجهة المختصة بدلًا من الاعتماد على موقع المُركِّب وحده.",
          "الشهادات إشارة ثانوية: يصف [موقع NABCEP](https://www.nabcep.org/about-us/) (قُرئ في 22 ديسمبر 2026) هدفه بأنه تطوير برامج اعتماد وتأهيل طوعية، فهو إذن ليس ترخيصًا قانونيًا؛ وقد يكون للمُركِّبين المدرَّبين من الشركات المصنّعة (مثل Tesla أو Enphase أو SolarEdge) أثر على الضمان، فأكّد الشروط الدقيقة مع الشركة المصنّعة.",
          "اسأل من ينفذ العمل ومن يتولى الأوراق: هل يتعاقد المُركِّب من الباطن للأعمال الكهربائية، ومن يقدّم طلب الربط إلى شركة الكهرباء وينسق الفحص. تختلف المتطلبات والمدد باختلاف المنطقة وشركة الكهرباء.",
          "اطلب نطاق العمل مكتوبًا: قائمة الدوائر ذات الطاقة الاحتياطية، وطرازا البطارية والمحوّل، وحساب الأحمال الذي بُني عليه تحديد السعة، وضمان التنفيذ، وإثبات تأمين المسؤولية. ثم قارن عرضين على الأقل مبنيين على قائمة الدوائر نفسها.",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "أتمتة أولوية الدوائر",
        content:
          "**يستطيع Home Assistant فصل الأحمال الأقل أولوية تلقائيًا عند العمل على البطارية، مما قد يُطيل عمر بطارية محدودة أثناء الانقطاع؛ وهو يستخدم الأنماط نفسها الواردة في أمثلة نقل الحمل في دليل إدارة الطاقة محليًا.**",
        items: [
          "يمكن لأتمتة تُفعَّل بحالة «العمل على البطارية» (تتوفر حين يعرض تكامل المحوّل أو البطارية هذه الحالة؛ انظر دليل تكامل Matter للمحولات) أن تطفئ المقابس الذكية غير الضرورية.",
          "رتّب حسب الأهمية: أبقِ الثلاجة ومعدات الشبكة، وافصل أولًا ما يمكن الاستغناء عنه (الإضاءة غير الضرورية وأجهزة الترفيه وشحن السيارة الكهربائية).",
          "يلاحظ دليل EnergySage (قُرئ في 22 ديسمبر 2026) أن بعض الأنظمة الأحدث تستخدم برنامج إدارة أحمال بدل لوحة أحمال حرجة مخصصة، فتفصل الأحمال الأقل أولوية عند ارتفاع الطلب. يعتمد الفصل البرمجي على التصميم الكهربائي ولا يحل محله.",
          "يمكن للأتمتة تقليل الحمل لكنها لا تزيد السعة؛ وأي الدوائر موصولة فعليًا بلوحة الطاقة الاحتياطية يبقى قرارًا يُتخذ عند التركيب.",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "السيارة الكهربائية والطاقة الاحتياطية",
        content:
          "**لا تستطيع السيارة الكهربائية تغذية منزل إلا إذا كانت السيارة والشاحن كلاهما ثنائي الاتجاه؛ وصلاحية تركيبة معينة للطاقة الاحتياطية المنزلية تعتمد على الشركات المصنّعة وشركة الكهرباء.**",
        items: [
          "تذكر [صفحة FEMP التابعة لوزارة الطاقة الأمريكية عن الشحن ثنائي الاتجاه](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage) (الصفحة مؤرخة في 30 أكتوبر 2025، قُرئت في 22 ديسمبر 2026) أن سيارة كهربائية ثنائية الاتجاه تستطيع تزويد حمل خارجي بالطاقة عند اقترانها بشاحن بقدرة مماثلة. وإرشاداتها موجهة لأساطيل السيارات الاتحادية الأمريكية.",
          "وتنصح الصفحة نفسها بالتواصل مبكرًا مع شركة الكهرباء أثناء التخطيط. وبالنسبة إلى المنزل، راجع وثائق مصنّع السيارة ومصنّع الشاحن وقواعد شركة الكهرباء قبل الشراء.",
          "السيارة حمل أيضًا: افصل شحن السيارة الكهربائية أولًا أثناء الانقطاع. يذكر Vattenfall شواحن السيارات بين الأجهزة التي ترفع متطلبات الطاقة الاحتياطية.",
        ],
      },
      limits: {
        id: "limits",
        title: "ما لا يفعله هذا النظام",
        content:
          "**نظام البطارية الاحتياطي المنزلي لا يجعل المنزل مستقلًا عن الشبكة على المدى الطويل، ولا ينسّق عادةً مع أنظمة الجيران، وكثيرًا ما لا يستطيع تشغيل أحمال التدفئة أو التبريد للمنزل كله في انقطاع طويل.**",
        items: [
          "مدة التشغيل هي الـ kWh القابلة للاستخدام مقسومة على الحمل بالـ kW. على سبيل التوضيح لا القياس: بطارية 13.5 kWh تغذي حملًا ثابتًا قدره 0.5 kW تدوم نحو 27 ساعة، قبل فواقد التحويل وإعدادات الاحتياطي.",
          "الطاقة الاحتياطية لكل منزل مستقلة عادةً عن منزل الجار. والنظام الذي يخدم عدة مباني يحتاج متحكمًا خاصًا به، وكما يبيّن مثال LS Electric أعلاه، فهو مشروع تجاري.",
          "من دون بطارية، تهم ساعات النهار: تذكر [صفحة Sharp اليابان عن التشغيل المستقل](https://jp.sharp/sunvista/support/jiritsu/) (قُرئت في 22 ديسمبر 2026) أنه من دون بطارية لا تتوفر الكهرباء إلا أثناء توليد الألواح. تحقق من الحالة التي ينطبق عليها تصميمك.",
          "الأحمال ذات الاستهلاك العالي مثل التكييف المركزي أو التدفئة الكهربائية تُستثنى عادةً من قائمة الدوائر ذات الطاقة الاحتياطية ما لم تُحدَّد البطارية والمحوّل لها؛ اطلب من المُركِّب تحديدًا مكتوبًا للسعة.",
          "هذا الدليل معلومات عامة وليس استشارة كهربائية أو قانونية؛ استشر كهربائيًا مرخّصًا وشركة الكهرباء.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "الأسئلة الشائعة",
        faqs: [
          { q: "كيف أجد مُركِّب بطارية منزلية مؤهلًا؟", a: "ابدأ بمن يحمل الترخيص الذي يشترطه بلدك للأعمال الكهربائية، ثم تحقق من تدريب الشركة المصنّعة لعلامة بطاريتك والتأمين وضمان التنفيذ ومن يتولى التصاريح وطلب الربط إلى شركة الكهرباء. احصل على عرضين مكتوبين على الأقل مبنيين على قائمة الدوائر الأساسية نفسها ونوع الطاقة الاحتياطية نفسه." },
          { q: "هل الشبكة الصغيرة المنزلية هي نفسها العزل التام عن الشبكة؟", a: "لا. وفق تعريف DOE وNREL (2020، قُرئ في 22 ديسمبر 2026) تستطيع الشبكة الصغيرة الاتصال بالشبكة والانفصال عنها. تبقى الشبكة الصغيرة المنزلية متصلة عادةً وتعمل بشكل معزول أثناء الانقطاع؛ أما المنزل المعزول فلا يملك اتصالًا بالشبكة. كما أن الطاقة الاحتياطية للمنزل لا تنسّق عادةً مع أنظمة الجيران." },
          { q: "هل تُبقي ألواحي الشمسية وبطاريتي المنزل يعمل عند انقطاع الكهرباء؟", a: "ليس تلقائيًا. وفق Vattenfall (قُرئ في 22 ديسمبر 2026) يتوقف نظام الطاقة الشمسية التقليدي المرتبط بالشبكة عند الانقطاع، ووجود بطارية لا يغيّر ذلك من تلقاء نفسه. تحتاج الطاقة الاحتياطية إلى محوّل مهيأ لها وجهاز تحويل؛ اسأل المُركِّب أي الدوائر تغطي." },
          { q: "كم تستطيع بطارية منزلية إبقاء منزلي يعمل؟", a: "يعتمد ذلك على الـ kWh القابلة للاستخدام مقارنة بحملك. تذكر ورقة بيانات Enphase IQ Battery 5P سعة قابلة للاستخدام 5.0 kWh، وورقة بيانات Tesla Powerwall 3 (الإصدار البريطاني) 13.5 kWh؛ كما تعتمد المدة على قدرة المحوّل بالـ kW. اطلب من المُركِّب حسابًا مبنيًا على قائمة أحمالك بدل افتراض مدة ثابتة." },
          { q: "هل أحتاج ألواحًا شمسية لتعمل الطاقة الاحتياطية بالبطارية؟", a: "لا. يمكن شحن البطارية من الشبكة واستخدامها للطاقة الاحتياطية من دون طاقة شمسية. ومع الألواح، يذكر دليل EnergySage (قُرئ في 22 ديسمبر 2026) أن نظامًا احتياطيًا جيد التصميم قد يواصل شحن البطارية نهارًا أثناء انقطاع الشبكة." },
          { q: "هل يستطيع Home Assistant التحكم في الدوائر التي تبقى تعمل عند الانقطاع؟", a: "يستطيع Home Assistant أتمتة الأحمال المتحكَّم بها عبر المقابس الذكية التي تُفصل أولًا حين يبلّغ تكامل المحوّل أو البطارية بحالة «العمل على البطارية». أما الدوائر الموصولة فعليًا بلوحة الطاقة الاحتياطية فهي قرار كهربائي يُتخذ عند التركيب ولا يغيّره البرنامج لاحقًا." },
          { q: "هل يمكنني تركيب ذلك بنفسي؟", a: "تتطلب أنظمة الطاقة الاحتياطية المتصلة بلوحة كهرباء المنزل عادةً كهربائيًا مرخّصًا، وفي مناطق كثيرة إخطار شركة الكهرباء أو الحصول على تصريح. تختلف القواعد حسب البلد وشركة الكهرباء، فتحقق منها محليًا؛ فهذا ليس مشروعًا بمستوى المقبس الذكي. هذا الدليل معلومات عامة وليس استشارة كهربائية أو قانونية؛ استشر كهربائيًا مرخّصًا وشركة الكهرباء." },
          { q: "ما الفرق بين المحوّل المرتبط بالشبكة والمحوّل الهجين لهذا الغرض؟", a: "المحوّل المرتبط بالشبكة فقط يتوقف عند انقطاع الكهرباء، ويصف Vattenfall ذلك كإجراء أمان. وللطاقة الاحتياطية للمنزل كله يذكر Vattenfall محوّلًا هجينًا يدعمها وبطارية متوافقة وجهاز فصل تلقائي عن الشبكة." },
          { q: "هل أحدد السعة للمنزل كله أم للضروريات فقط؟", a: "تحتاج الطاقة الاحتياطية للمنزل كله إلى محوّل أقوى وغالبًا بطارية أكبر من الضروريات وحدها، لأن الأجهزة ذات الاستهلاك العالي ترفع المطلوب من الـ kW (يذكر Vattenfall 10–15 kW أو أكثر عند إدراج مضخة حرارية أو شاحن سيارة). تبدأ أسر كثيرة بقائمة الضروريات، ويستطيع المُركِّب تسعير الخيارين." },
          { q: "هل تستطيع سيارة كهربائية تغذية منزلي؟", a: "فقط بسيارة ثنائية الاتجاه وشاحن بقدرة مماثلة، وفق صفحة FEMP التابعة لوزارة الطاقة الأمريكية (قُرئت في 22 ديسمبر 2026). راجع قبل الشراء وثائق الشركتين المصنّعتين وقواعد شركة الكهرباء للاستخدام المنزلي." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "قراءات ذات صلة",
        items: [
          "[إدارة الطاقة محليًا في المنزل الذكي](/ar/smart-home/local-smart-home-energy-management) — النظرة العامة التي يوسّعها هذا المقال",
          "[تكامل Matter لمحولات الطاقة الشمسية والمضخات الحرارية](/ar/smart-home/matter-solar-inverter-heat-pump-integration) — إتاحة حالة البطارية والمحوّل لـ Home Assistant",
          "[أفضل بطاريات منزلية للطاقة الشمسية للشرفات (الولايات المتحدة)](/ar/balcony-solar/best-balcony-solar-home-battery-us-2026) — عبر المجموعات: أجهزة البطاريات الحالية وأسعارها",
          "[هل تحتاج بطارية للطاقة الشمسية في الشرفة؟](/ar/balcony-solar/do-you-need-a-battery-balcony-solar) — عبر المجموعات: أساسيات تحديد سعة البطارية",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "تحويل منزلك إلى شبكة طاقة صغيرة (2026)",
      description: "الشبكة الصغيرة المنزلية: أنواع الطاقة الاحتياطية، وتحديد السعة بـ kW وkWh، وأسئلة المُركِّب، والسيارة الكهربائية، وفصل الأحمال عبر Home Assistant.",
      url: "https://www.promptquorum.com/ar/smart-home/home-as-energy-microgrid",
      inLanguage: "ar",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "بطارية احتياطية منزلية" }, { '@type': 'Thing', name: "الشبكة الصغيرة المنزلية" }, { '@type': 'Thing', name: "الأتمتة عند انقطاع الكهرباء" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "ar",
      mainEntity: [
        { '@type': 'Question', name: "كيف أجد مُركِّب بطارية منزلية مؤهلًا؟", acceptedAnswer: { '@type': 'Answer', text: "ابدأ بمن يحمل الترخيص الذي يشترطه بلدك للأعمال الكهربائية، ثم تحقق من تدريب الشركة المصنّعة لعلامة بطاريتك والتأمين وضمان التنفيذ ومن يتولى التصاريح وطلب الربط إلى شركة الكهرباء. احصل على عرضين مكتوبين على الأقل مبنيين على قائمة الدوائر الأساسية نفسها ونوع الطاقة الاحتياطية نفسه." } },
        { '@type': 'Question', name: "هل الشبكة الصغيرة المنزلية هي نفسها العزل التام عن الشبكة؟", acceptedAnswer: { '@type': 'Answer', text: "لا. وفق تعريف DOE وNREL (2020، قُرئ في 22 ديسمبر 2026) تستطيع الشبكة الصغيرة الاتصال بالشبكة والانفصال عنها. تبقى الشبكة الصغيرة المنزلية متصلة عادةً وتعمل بشكل معزول أثناء الانقطاع؛ أما المنزل المعزول فلا يملك اتصالًا بالشبكة. كما أن الطاقة الاحتياطية للمنزل لا تنسّق عادةً مع أنظمة الجيران." } },
        { '@type': 'Question', name: "هل تُبقي ألواحي الشمسية وبطاريتي المنزل يعمل عند انقطاع الكهرباء؟", acceptedAnswer: { '@type': 'Answer', text: "ليس تلقائيًا. وفق Vattenfall (قُرئ في 22 ديسمبر 2026) يتوقف نظام الطاقة الشمسية التقليدي المرتبط بالشبكة عند الانقطاع، ووجود بطارية لا يغيّر ذلك من تلقاء نفسه. تحتاج الطاقة الاحتياطية إلى محوّل مهيأ لها وجهاز تحويل؛ اسأل المُركِّب أي الدوائر تغطي." } },
        { '@type': 'Question', name: "كم تستطيع بطارية منزلية إبقاء منزلي يعمل؟", acceptedAnswer: { '@type': 'Answer', text: "يعتمد ذلك على الـ kWh القابلة للاستخدام مقارنة بحملك. تذكر ورقة بيانات Enphase IQ Battery 5P سعة قابلة للاستخدام 5.0 kWh، وورقة بيانات Tesla Powerwall 3 (الإصدار البريطاني) 13.5 kWh؛ كما تعتمد المدة على قدرة المحوّل بالـ kW. اطلب من المُركِّب حسابًا مبنيًا على قائمة أحمالك بدل افتراض مدة ثابتة." } },
        { '@type': 'Question', name: "هل أحتاج ألواحًا شمسية لتعمل الطاقة الاحتياطية بالبطارية؟", acceptedAnswer: { '@type': 'Answer', text: "لا. يمكن شحن البطارية من الشبكة واستخدامها للطاقة الاحتياطية من دون طاقة شمسية. ومع الألواح، يذكر دليل EnergySage (قُرئ في 22 ديسمبر 2026) أن نظامًا احتياطيًا جيد التصميم قد يواصل شحن البطارية نهارًا أثناء انقطاع الشبكة." } },
        { '@type': 'Question', name: "هل يستطيع Home Assistant التحكم في الدوائر التي تبقى تعمل عند الانقطاع؟", acceptedAnswer: { '@type': 'Answer', text: "يستطيع Home Assistant أتمتة الأحمال المتحكَّم بها عبر المقابس الذكية التي تُفصل أولًا حين يبلّغ تكامل المحوّل أو البطارية بحالة «العمل على البطارية». أما الدوائر الموصولة فعليًا بلوحة الطاقة الاحتياطية فهي قرار كهربائي يُتخذ عند التركيب ولا يغيّره البرنامج لاحقًا." } },
        { '@type': 'Question', name: "هل يمكنني تركيب ذلك بنفسي؟", acceptedAnswer: { '@type': 'Answer', text: "تتطلب أنظمة الطاقة الاحتياطية المتصلة بلوحة كهرباء المنزل عادةً كهربائيًا مرخّصًا، وفي مناطق كثيرة إخطار شركة الكهرباء أو الحصول على تصريح. تختلف القواعد حسب البلد وشركة الكهرباء، فتحقق منها محليًا؛ فهذا ليس مشروعًا بمستوى المقبس الذكي. هذا الدليل معلومات عامة وليس استشارة كهربائية أو قانونية؛ استشر كهربائيًا مرخّصًا وشركة الكهرباء." } },
        { '@type': 'Question', name: "ما الفرق بين المحوّل المرتبط بالشبكة والمحوّل الهجين لهذا الغرض؟", acceptedAnswer: { '@type': 'Answer', text: "المحوّل المرتبط بالشبكة فقط يتوقف عند انقطاع الكهرباء، ويصف Vattenfall ذلك كإجراء أمان. وللطاقة الاحتياطية للمنزل كله يذكر Vattenfall محوّلًا هجينًا يدعمها وبطارية متوافقة وجهاز فصل تلقائي عن الشبكة." } },
        { '@type': 'Question', name: "هل أحدد السعة للمنزل كله أم للضروريات فقط؟", acceptedAnswer: { '@type': 'Answer', text: "تحتاج الطاقة الاحتياطية للمنزل كله إلى محوّل أقوى وغالبًا بطارية أكبر من الضروريات وحدها، لأن الأجهزة ذات الاستهلاك العالي ترفع المطلوب من الـ kW (يذكر Vattenfall 10–15 kW أو أكثر عند إدراج مضخة حرارية أو شاحن سيارة). تبدأ أسر كثيرة بقائمة الضروريات، ويستطيع المُركِّب تسعير الخيارين." } },
        { '@type': 'Question', name: "هل تستطيع سيارة كهربائية تغذية منزلي؟", acceptedAnswer: { '@type': 'Answer', text: "فقط بسيارة ثنائية الاتجاه وشاحن بقدرة مماثلة، وفق صفحة FEMP التابعة لوزارة الطاقة الأمريكية (قُرئت في 22 ديسمبر 2026). راجع قبل الشراء وثائق الشركتين المصنّعتين وقواعد شركة الكهرباء للاستخدام المنزلي." } },
      ],
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Energy & Solar Integration',
    heroImage: '/images/home-as-energy-microgrid-2027-overview-hero-ko.webp',
    title: "집을 에너지 마이크로그리드로 만들기 (2026년)",
    seoTitle: "가정용 마이크로그리드: 태양광과 배터리 (2026년)",
    intro:
      "가정용 마이크로그리드는 전력망이 끊겨도 태양광 패널과 배터리로 계속 작동하는 집을 뜻합니다. 미국 에너지부(DOE)와 NREL의 2020년 보고서는 태양광과 저장장치를 갖춘 단독 주택을 소규모 마이크로그리드의 한 사례로 꼽습니다. 반면 DOE의 2024년 팩트시트는 이런 시스템을 소규모 마이크로그리드로 보는 사람도 있다고 하면서, 이 용어 자체는 여러 건물을 잇는 시스템에 쓴다고 밝힙니다. 실제로 중요한 것은 시스템이 전력망에서 분리되어 독립 운전을 할 수 있는지입니다. 이 가이드는 정전 대비 방식의 종류, kW와 kWh로 용량을 잡는 방법, 설치업체에 물어볼 질문, 전기차, Home Assistant를 이용한 부하 자동 차단을 다룹니다.",
    metaDescription:
      "가정용 마이크로그리드: 정전 대비 방식, kW와 kWh 용량 산정, 설치업체 질문, 전기차 백업과 Home Assistant 부하 차단을 설명합니다.",
    twitterDescription:
      "가정용 마이크로그리드는 정전 시 선택한 회로를 계속 작동시킵니다. 정전 대비 방식, kW와 kWh, 설치업체 질문을 정리했습니다.",
    readTime: "읽는 데 9분",
    educationalLevel: 'Intermediate',
    audience: "정전에 대비해 배터리 백업을 검토하는 스마트홈 사용자",
    primaryTerm: "가정용 마이크로그리드",
    targetKeywords: [
      "가정용 마이크로그리드",
      "가정용 ESS 정전",
      "태양광 ESS 비상전원",
      "마이크로그리드 설치업체",
      "단독주택 태양광 배터리 백업",
    ],
    leadAnswerBlock:
      "**가정용 마이크로그리드는 태양광 패널과 배터리가 전력망에서 분리되어 정전 중에도 선택한 회로에 전기를 계속 공급하는 집입니다.** DOE와 NREL의 예에서는 집 한 채도 소규모로 이 정의에 들어맞을 수 있으며, 정전 시 멈추는 배터리는 해당하지 않습니다.",
    quickAnswerTop: {
      ko: {
        question: "우리 집을 에너지 마이크로그리드로 만들 수 있나요?",
        answer:
          "시스템이 독립 운전을 할 수 있다면 가능합니다. 태양광 패널, 배터리, 그리고 전력망에서 분리되어 선택한 회로에 전기를 공급하는 백업 지원 인버터가 필요합니다. DOE와 NREL의 2020년 보고서(2026년 12월 22일 읽음)는 태양광과 저장장치를 갖춘 단독 주택을 소규모 마이크로그리드의 한 사례로 들지만, DOE의 2024년 팩트시트(2026년 12월 22일 읽음)는 그렇게 보는 사람은 일부이며 이 용어는 여러 건물을 잇는 시스템에 쓴다고 설명합니다. 독일 Vattenfall의 안내서(2026년 12월 22일 읽음)는 일반적인 계통연계 태양광 시스템이 정전 시 꺼지며 배터리만 있다고 자동으로 달라지지 않는다고 설명합니다. 데이터시트에서 배터리 용량(kWh)과 인버터 출력(kW)을 확인하고 사용할 기기 목록과 비교해 보십시오.",
        bullets: [
          "마이크로그리드 기준: 집이 전력망에서 분리되어 계속 작동할 수 있는지(DOE와 NREL, 2020년)",
          "일반적인 계통연계 태양광은 정전 시 꺼지며, 백업에는 이를 지원하는 인버터가 필요합니다",
          "네 가지 유형: 백업 없음, 필수 회로, 집 전체, 계통과 분리된 독립형",
          "kWh는 사용 시간을, kW는 동시에 쓸 수 있는 기기를 결정합니다",
          "Home Assistant는 부하를 차단할 수 있지만, 백업 회로는 설치 때의 배선으로 정해집니다",
        ],
      },
    },
    toc: [
      { label: "TL;DR", anchor: 'tldr' },
      { label: "\"가정용 마이크로그리드\"의 의미", anchor: "what-it-means" },
      { label: "정전 대비 네 가지 유형", anchor: "backup-types" },
      { label: "백업 시스템 용량 산정", anchor: "sizing" },
      { label: "설치업체 선택", anchor: "choosing-installer" },
      { label: "회로 우선순위 자동화", anchor: "automating-priority" },
      { label: "전기차와 백업", anchor: "electric-cars" },
      { label: "이 시스템이 하지 못하는 일", anchor: "limits" },
      { label: "자주 묻는 질문", anchor: "faq" },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "가정용 마이크로그리드는 태양광 패널과 배터리가 전력망에서 분리되어 정전 중에도 선택한 회로에 전기를 계속 공급하는 집이며, 전력망이 끊기면 멈추는 배터리는 해당하지 않습니다." },
      { type: 'plain-terms', content: "\"마이크로그리드\"는 산업단지부터 배터리를 단 한 채의 집까지 폭넓게 쓰이는 말입니다. 미국 에너지부의 정의는 전력망에서 분리되어 계속 작동할 수 있는지에 초점을 두며, 2020년 DOE와 NREL 보고서는 집 한 채를 소규모 사례로 꼽지만, 2024년 DOE 팩트시트는 이 용어를 여러 건물을 잇는 시스템에 씁니다. 이 가이드는 그 조건을 위해 집에 필요한 것을 설명합니다. 이를 지원하는 인버터, 백업 회로 목록, kWh와 kW 기준 용량 산정, Home Assistant 자동화입니다." },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "요약",
        isTldr: true,
        items: [
          "마이크로그리드는 전력망에 연결하고 분리할 수 있으며, DOE와 NREL(2020년)에 따르면 이 독립 운전 능력이 정의이고 태양광과 저장장치를 갖춘 집 한 채는 소규모 사례의 하나이지만, DOE의 2024년 팩트시트는 이를 마이크로그리드로 보는 사람이 일부라고 설명합니다",
          "Vattenfall에 따르면 일반적인 계통연계 태양광 시스템은 정전 시 꺼지며 배터리만으로는 달라지지 않습니다",
          "네 가지 유형: 백업 없음, 필수 회로, 집 전체, 독립형. 견적서가 어느 유형인지 물어보십시오",
          "kWh(사용 시간)와 kW(동시에 쓰는 기기)를 서면 부하 목록과 대조해 정하십시오",
          "Home Assistant는 부하를 차단할 수 있지만, 백업되는 회로는 배선으로 정해집니다",
        ],
      },
      whatItMeans: {
        id: "what-it-means",
        title: "\"가정용 마이크로그리드\"의 의미",
        content:
          "**가정용 마이크로그리드는 전력망에서 분리되어 자체 태양광 패널과 배터리로 계속 작동할 수 있는 집이며, DOE와 NREL의 정의에서는 이 독립 운전 능력이 마이크로그리드를 규정합니다.**",
        items: [
          "DOE Microgrid Exchange Group은 마이크로그리드를, 명확히 정해진 전기적 경계 안에서 서로 연결된 부하와 분산 에너지 자원의 집합으로 전력망에 대해 하나의 제어 가능한 주체처럼 작동하며 전력망에 연결하고 분리할 수 있는 것으로 정의합니다(의역. DOE와 NREL [보고서 「Voices of Experience: Microgrids for Resiliency」](https://www.energy.gov/documents/voices-experience-microgrids-resiliency), 2020년 11월에서 인용, 2026년 12월 22일 읽음).",
          "같은 보고서는 보통 건물 하나에 해당하는 \"계량기 뒤쪽\" 마이크로그리드(나노그리드)를 설명하며, 스마트 인버터와 짝을 이룬 태양광과 저장장치를 가진 주거용 고객을 예로 듭니다. 따라서 집 한 채도 소규모로는 이 정의에 들어맞을 수 있습니다.",
          "[DOE 그리드 배치 사무국(Grid Deployment Office)의 팩트시트](https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf)(\"Microgrid Overview\", 2024년 1월, 2026년 12월 22일 읽음)는 더 신중합니다. 계량기 뒤쪽에서 건물 한 채를 지원하는 태양광과 저장장치의 조합은 \"일부는 소규모 마이크로그리드로 볼 수 있다\"고 하면서도, 이 문서 자체는 여러 건물이나 시설을 잇는 더 복잡한 시스템에 \"microgrid\"라는 말을 쓴다고 밝힙니다(의역). 따라서 집 한 채가 마이크로그리드에 해당하는지는 누가 이 용어를 정의하느냐에 달려 있습니다.",
          "전력망이 있을 때만 작동하는 배터리는 이 기준을 통과하지 못합니다. [Vattenfall의 독일어 안내서](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall)(2026년 10월 27일 작성, 2026년 12월 22일 읽음)는 일반적인 계통연계 태양광 시스템이 정전 시 스스로 꺼지며 이미 설치된 배터리가 이를 자동으로 바꾸지는 않는다고 설명합니다.",
          "상업용 마이크로그리드도 더 큰 규모에서 같은 원리로 작동합니다. [머니투데이](https://www.mt.co.kr/industry/2026/02/14/2026021217130036501)(2026년 2월 14일)는 경기 의왕의 LS일렉트릭 마이크로그리드를 소개합니다. 평소에는 한전 계통과 연계해 운영하다가 차단기를 열어 분리하면 배터리에너지저장장치(ESS)가 곧바로 전력을 이어받고, MG 컨트롤러가 분리와 재연계를 조정합니다.",
        ],
      },
      backupTypes: {
        id: "backup-types",
        title: "정전 대비 네 가지 유형",
        content:
          "**태양광과 배터리 시스템은 정전 때 동작이 서로 달라서, 아무것도 공급하지 않는 것, 일부 회로만 공급하는 것, 집 전체에 공급하는 것, 계통에 의존하지 않는 독립형이 있으므로 견적서가 어느 유형인지 물어보십시오.**",
        items: [
          "백업 없음(계통연계만): 인버터가 전력망 고장을 감지하면 분리됩니다. 정전 시 전력 공급을 다룬 Vattenfall의 독일어 안내서 두 편([「Notstrom und Ersatzstrom」](https://www.vattenfall.de/infowelt-energie/solar/notstrom-ersatzstrom)은 2026년 9월 24일 작성, [「PV-Anlage bei Stromausfall」](https://www.vattenfall.de/infowelt-energie/solar/pv-anlage-stromausfall)은 2026년 10월 27일 작성, 둘 다 2026년 12월 22일 읽음)은 이를 안전 조치로 설명하며, 전력망 작업 중에 설비의 전기가 공공 전력망으로 흘러 들어가지 않게 하기 위한 것이라고 합니다.",
          "필수 회로 백업: 배터리가 선택한 부하가 연결된 별도의 회로나 분전반에 전기를 공급합니다. [EnergySage의 안내서](https://www.energysage.com/energy-storage/emergency-backup-solar-power-systems/)(페이지 날짜 2026년 8월 25일, 2026년 12월 22일 읽음)는 일부 시스템이 \"essential loads\"용으로 구성되며 대부분의 배터리 설치가 중요 부하 분전반을 거친다고 설명합니다.",
          "집 전체 백업: 전환 장치가 집을 전력망에서 분리하고 모든 회로 또는 대부분의 회로에 전기를 공급합니다. Vattenfall은 이를 위해 백업 지원 하이브리드 인버터, 호환 배터리, 자동 계통 분리 장치가 필요하며, 그래도 모든 기기를 동시에 쓸 수는 없다고 설명합니다.",
          "독립형(오프그리드): 전력망 연결이 전혀 없습니다. 인허가, 전력회사, 용량 산정이 다른 별개의 프로젝트이며 이 가이드는 다루지 않습니다.",
          "비슷해 보이는 견적서를 가르는 점이 두 가지 있습니다. 백업되는 상(phase)의 수(Vattenfall은 단상 비상전원 방식에서는 전기레인지, 히트펌프, 충전기를 쓰지 못하거나 제한적으로만 쓰는 경우가 많다고 설명합니다)와 전환이 자동인지 수동인지입니다.",
        ],
      },
      sizing: {
        id: "sizing",
        title: "백업 시스템 용량 산정",
        content:
          "**백업 지속 시간은 배터리 킬로와트시를 사용하는 부하로 나눈 값이고, 동시에 쓸 수 있는 기기는 인버터의 킬로와트 정격으로 제한되므로 서면 부하 목록과 대조해 두 숫자를 모두 정하십시오.**",
        items: [
          "먼저 부하 목록을 만드십시오. 필수 기기마다 와트와 하루 사용 시간을 적습니다(와트 x 시간 / 1000 = 하루 kWh). 미국 EnergySage 안내서(2026년 12월 22일 읽음)는 연속 약 210W, 하루 약 5kWh의 예를 계산합니다.",
          "데이터시트에서 용량(kWh)과 출력(kW)을 따로 확인하십시오. [Enphase IQ Battery 5P 북미용 데이터시트](https://enphase.com/download/iq-battery-5p-data-sheet)(2025년 5월 6일판, 2026년 12월 22일 읽음)는 사용 가능 용량 5.0kWh, 240VAC에서 최대 3.84kVA 연속 출력을 기재하고 208V 단상 운전에서는 백업을 지원하지 않는다고 밝힙니다.",
          "[Tesla Powerwall 3 데이터시트](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf)(영국판, 2026년 12월 22일 읽음)는 사용 가능한 AC 배터리 에너지를 유닛당 13.5kWh로 기재하며, Powerwall 3 최대 4대와 확장 유닛 최대 3개(총 7개)로 구성한 시스템에서는 최대 94.5kWh와 AC 연속 44kW라고 밝힙니다. 유닛 수와 정격은 시장에 따라 다르므로 해당 시장의 데이터시트를 확인하십시오.",
          "소비 전력이 큰 기기는 kWh보다 kW의 문제입니다. Vattenfall은 히트펌프나 충전기를 백업에 포함하면 필요한 출력이 10~15kW 이상이 될 수 있다고 설명합니다. 설치업체는 용량을 반영하지 않는 한 중앙 냉방, 전기레인지, 건조기를 백업 회로 목록에서 제외하는 경우가 많습니다.",
          "태양광 패널은 첫 몇 시간보다 회복에 도움이 됩니다. EnergySage 안내서에 따르면 햇빛이 계속 배터리를 충전하는 동안에는 잘 설계된 백업 시스템이 며칠 동안 작동할 수 있습니다. 겨울이나 흐린 날에는 배터리만으로 계획하십시오.",
          "이 가이드는 가격을 싣지 않습니다. 설치 가격과 지원 제도는 나라마다 다르고 바뀌므로 같은 부하 목록을 바탕으로 한 항목별 견적서를 요청하십시오.",
        ],
      },
      choosingInstaller: {
        id: "choosing-installer",
        title: "가정용 배터리 설치업체 선택",
        content:
          "**분전반에 연결되는 가정용 배터리 백업 시스템은 면허를 가진 전기 기술자 또는 면허를 가진 태양광·저장장치 시공업체가 설치해야 하며, 계약 전에 자격, 배터리 제조사 교육, 인허가와 전력회사 협의를 누가 맡는지 확인하십시오.**",
        items: [
          "원하는 유형을 알려 주십시오. 견적서가 백업(어느 회로인지)인지 저장만인지 물어보십시오. 배선과 가격이 서로 다릅니다.",
          "먼저 자격을 확인하십시오. 해당 국가가 전기 공사에 요구하는 등록이나 자격의 사본을 요청하고, 설치업체 웹사이트만 믿지 말고 발급 기관에 확인하십시오.",
          "인증은 부차적인 신호입니다. [NABCEP 웹사이트](https://www.nabcep.org/about-us/)(2026년 12월 22일 읽음)는 자신의 목표를 자발적 인증·자격 프로그램의 개발이라고 설명하므로 법적 면허가 아닙니다. Tesla, Enphase, SolarEdge 등 제조사 교육을 받은 설치업체는 보증에서 의미가 있을 수 있으니 정확한 조건은 제조사에 확인하십시오.",
          "누가 공사와 서류를 맡는지 물어보십시오. 전기 공사를 하도급하는지, 누가 전력회사에 계통 연계 신청을 내고 검사 일정을 조율하는지 확인합니다. 요건과 소요 기간은 지역과 전력회사마다 다릅니다.",
          "공사 범위를 서면으로 받으십시오. 백업 회로 목록, 배터리와 인버터 모델, 용량 산정의 바탕이 된 부하 계산, 시공 보증, 배상책임보험 증빙입니다. 그리고 같은 회로 목록을 바탕으로 한 견적서를 두 곳 이상에서 받아 비교하십시오.",
        ],
      },
      automatingPriority: {
        id: "automating-priority",
        title: "회로 우선순위 자동화",
        content:
          "**Home Assistant는 배터리로 운전할 때 우선순위가 낮은 부하를 자동으로 차단할 수 있어, 한정된 배터리를 정전 중에 더 오래 쓰는 데 도움이 될 수 있습니다. 로컬 에너지 관리 가이드의 부하 이동 예시와 같은 방식입니다.**",
        items: [
          "\"배터리 운전 중\" 상태를 조건으로 하는 자동화(인버터나 배터리 연동이 해당 상태를 제공할 때 사용 가능. 인버터 Matter 연동 가이드 참고)로 필수가 아닌 스마트 플러그를 끌 수 있습니다.",
          "중요도에 따라 우선순위를 정하십시오. 냉장고와 네트워크 장비는 유지하고, 없어도 되는 것(보조 조명, 오락 기기, 전기차 충전)을 먼저 차단합니다.",
          "EnergySage 안내서(2026년 12월 22일 읽음)는 일부 최신 시스템이 전용 중요 부하 분전반 대신 부하 관리 소프트웨어를 사용하며 수요가 급증할 때 우선순위가 낮은 부하를 차단한다고 설명합니다. 소프트웨어 차단은 전기 설계 위에서 작동하며 설계를 대신하지 않습니다.",
          "자동화는 부하를 줄일 수 있지만 용량을 늘리지는 못합니다. 어느 회로가 백업 분전반에 물리적으로 배선되는지는 설치 때 정하는 결정입니다.",
        ],
      },
      evAndGrid: {
        id: "electric-cars",
        title: "전기차와 백업",
        content:
          "**전기차가 집에 전기를 공급하려면 차량과 충전기가 모두 양방향을 지원해야 하며, 특정 조합이 가정용 백업으로 쓸 수 있는지는 제조사와 전력회사에 달려 있습니다.**",
        items: [
          "미국 에너지부 [FEMP의 양방향 충전 페이지](https://www.energy.gov/cmei/femp/bidirectional-charging-and-electric-vehicles-mobile-storage)(페이지 날짜 2025년 10월 30일, 2026년 12월 22일 읽음)는 양방향 전기차가 같은 수준의 능력을 갖춘 충전기와 짝을 이루면 외부 부하에 에너지를 공급할 수 있다고 설명합니다. 안내 대상은 미국 연방 차량 운영 기관입니다.",
          "같은 페이지는 계획 단계에서 일찍 전력회사와 협의하라고 권합니다. 가정이라면 구매 전에 차량 제조사와 충전기 제조사의 문서, 그리고 전력회사의 규정을 확인하십시오.",
          "자동차도 부하입니다. 정전 중에는 전기차 충전을 가장 먼저 차단하십시오. Vattenfall은 충전기를 백업 요건을 높이는 기기의 하나로 꼽습니다.",
        ],
      },
      limits: {
        id: "limits",
        title: "이 시스템이 하지 못하는 일",
        content:
          "**가정용 배터리 백업은 집을 장기간 전력망에서 독립시키지 못하고, 보통 이웃의 시스템과 연동하지 않으며, 긴 정전에서는 집 전체의 냉난방 부하를 감당하지 못하는 경우가 많습니다.**",
        items: [
          "운전 시간은 사용 가능 kWh를 kW 단위 부하로 나눈 값입니다. 측정값이 아니라 설명용 계산으로, 13.5kWh 배터리가 일정한 0.5kW를 공급하면 변환 손실과 예비 용량 설정을 제외하고 약 27시간입니다.",
          "집마다 백업은 보통 이웃의 것과 독립적입니다. 여러 건물에 공급하는 시스템은 자체 컨트롤러가 필요하며, 앞서 본 LS일렉트릭 사례처럼 상업용 프로젝트가 됩니다.",
          "배터리가 없으면 낮 시간이 중요합니다. 일본 샤프의 [자립운전 안내 페이지](https://jp.sharp/sunvista/support/jiritsu/)(2026년 12월 22일 읽음)는 배터리가 없으면 패널이 발전하는 동안에만 전기를 쓸 수 있다고 설명합니다. 본인의 설계가 어느 경우인지 확인하십시오.",
          "중앙 냉방이나 전기 난방 같은 대전력 부하는 배터리와 인버터가 그에 맞게 설계되지 않았다면 백업 회로 목록에서 빠지는 경우가 많습니다. 설치업체에 용량 산정을 서면으로 요청하십시오.",
          "주거 형태도 고려하십시오. [2025 인구주택총조사(등록센서스 방식) 결과](https://www.korea.kr/briefing/policyBriefingView.do?newsId=156772432)(정책브리핑 부처 브리핑, 2026년 7월 28일, 기준일 2025년 11월 1일, 2026년 12월 22일 읽음)에 따르면 아파트는 1,329만 호로 총주택의 65.8%이고 단독주택은 383만 호입니다. 이 가이드의 한 채 단위 시스템은 주로 단독주택에 해당하므로, 아파트 세대는 설치 가능 여부를 관리사무소에 먼저 문의하십시오.",
          "이 안내서는 일반 정보이며 전기 공사나 법률에 관한 조언이 아닙니다. 자격을 갖춘 전기 기술자와 전력회사에 문의하십시오.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: "자주 묻는 질문",
        faqs: [
          { q: "자격을 갖춘 가정용 배터리 설치업체는 어떻게 찾나요?", a: "해당 국가가 전기 공사에 요구하는 등록이나 자격을 갖춘 업체부터 시작해, 배터리 제조사 교육, 보험, 시공 보증, 인허가와 전력회사 계통 연계 신청을 누가 맡는지 확인하십시오. 같은 필수 회로 목록과 같은 백업 유형을 바탕으로 한 서면 견적서를 두 곳 이상에서 받으십시오." },
          { q: "가정용 마이크로그리드는 계통과 분리된 독립형과 같은가요?", a: "아닙니다. DOE와 NREL의 정의(2020년, 2026년 12월 22일 읽음)에 따르면 마이크로그리드는 전력망에 연결하고 분리할 수 있습니다. 가정용 마이크로그리드는 평소에는 연결된 상태를 유지하고 정전 때 독립 운전을 하며, 독립형은 전력망 연결이 없습니다. 집의 백업은 보통 이웃의 시스템과도 연동하지 않습니다." },
          { q: "태양광 패널과 배터리가 있으면 정전 중에도 집이 계속 작동하나요?", a: "자동으로는 아닙니다. Vattenfall(2026년 12월 22일 읽음)에 따르면 일반적인 계통연계 태양광 시스템은 정전 시 꺼지며, 이미 있는 배터리가 그것만으로 이를 바꾸지는 않습니다. 백업에는 이를 지원하는 인버터와 전환 장치가 필요하므로 설치업체에 어느 회로가 해당하는지 물어보십시오." },
          { q: "가정용 배터리로 집을 얼마나 오래 유지할 수 있나요?", a: "사용 가능 kWh와 부하의 비율에 달려 있습니다. Enphase IQ Battery 5P 데이터시트는 사용 가능 5.0kWh, Tesla Powerwall 3 데이터시트(영국판)는 13.5kWh를 기재하며, 운전 시간은 인버터의 kW 출력에도 좌우됩니다. 고정된 시간을 가정하지 말고 본인의 부하 목록을 바탕으로 한 계산을 설치업체에 요청하십시오." },
          { q: "배터리 백업이 작동하려면 태양광 패널이 필요한가요?", a: "아닙니다. 배터리는 전력망에서 충전해 태양광 없이 정전 대비용으로 쓸 수 있습니다. 패널이 있으면 EnergySage 안내서(2026년 12월 22일 읽음)에 따라 잘 설계된 시스템이 전력망이 끊긴 동안 낮에도 배터리를 계속 충전할 수 있습니다." },
          { q: "Home Assistant로 정전 시 어느 회로가 계속 작동할지 정할 수 있나요?", a: "인버터나 배터리 연동이 \"배터리 운전 중\" 상태를 알려 주면, Home Assistant는 스마트 플러그로 제어하는 부하 가운데 무엇을 먼저 차단할지 자동화할 수 있습니다. 백업 분전반에 물리적으로 배선되는 회로는 설치 때 내리는 전기적 결정이며 나중에 소프트웨어로 바꿀 수 없습니다." },
          { q: "직접 설치해도 되나요?", a: "집 분전반에 연결되는 백업 시스템은 보통 자격을 갖춘 전기 기술자가 시공해야 하며, 많은 지역에서 전력회사 신고나 허가가 필요합니다. 규정은 나라와 전력회사마다 다르므로 지역에서 확인하십시오. 스마트 플러그 수준의 작업이 아닙니다. 이 안내서는 일반 정보이며 전기 공사나 법률에 관한 조언이 아닙니다. 자격을 갖춘 전기 기술자와 전력회사에 문의하십시오." },
          { q: "이 용도에서 계통연계 인버터와 하이브리드 인버터는 무엇이 다른가요?", a: "계통연계 전용 인버터는 정전 시 꺼지며, Vattenfall은 이를 안전 조치로 설명합니다. 집 전체 백업에는 백업 지원 하이브리드 인버터, 호환 배터리, 자동 계통 분리 장치가 필요하다고 Vattenfall은 설명합니다." },
          { q: "집 전체를 기준으로 할까요, 필수 기기만 기준으로 할까요?", a: "집 전체 백업은 필수 기기만 백업할 때보다 더 큰 인버터와 대개 더 많은 배터리가 필요합니다. 소비 전력이 큰 기기가 필요 kW를 끌어올리기 때문입니다(Vattenfall은 히트펌프나 충전기를 포함하면 10~15kW 이상이라고 설명합니다). 많은 가구가 필수 기기 목록으로 시작하며, 설치업체는 두 안을 모두 견적할 수 있습니다." },
          { q: "전기차로 집에 전기를 공급할 수 있나요?", a: "미국 에너지부 FEMP 페이지(2026년 12월 22일 읽음)에 따르면 양방향 차량과 같은 수준의 능력을 갖춘 충전기가 함께 있어야 합니다. 구매 전에 두 제조사의 문서와 전력회사의 가정용 규정을 확인하십시오." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: "함께 읽으면 좋은 글",
        items: [
          "[스마트홈 로컬 에너지 관리](/ko/smart-home/local-smart-home-energy-management) — 이 글이 확장하는 개요",
          "[태양광 인버터와 히트펌프의 Matter 연동](/ko/smart-home/matter-solar-inverter-heat-pump-integration) — 배터리와 인버터 상태를 Home Assistant에 노출하기",
          "[발코니 태양광용 가정용 배터리 추천(미국)](/ko/balcony-solar/best-balcony-solar-home-battery-us-2026) — 클러스터 간: 현재 배터리 하드웨어와 가격",
          "[발코니 태양광에 배터리가 필요할까요?](/ko/balcony-solar/do-you-need-a-battery-balcony-solar) — 클러스터 간: 배터리 용량 산정의 기초",
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "집을 에너지 마이크로그리드로 만들기 (2026년)",
      description: "가정용 마이크로그리드: 정전 대비 방식, kW와 kWh 용량 산정, 설치업체 질문, 전기차 백업과 Home Assistant 부하 차단을 설명합니다.",
      url: "https://www.promptquorum.com/ko/smart-home/home-as-energy-microgrid",
      inLanguage: "ko",
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: "가정용 배터리 백업" }, { '@type': 'Thing', name: "가정용 마이크로그리드" }, { '@type': 'Thing', name: "정전 시 자동화" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: "ko",
      mainEntity: [
        { '@type': 'Question', name: "자격을 갖춘 가정용 배터리 설치업체는 어떻게 찾나요?", acceptedAnswer: { '@type': 'Answer', text: "해당 국가가 전기 공사에 요구하는 등록이나 자격을 갖춘 업체부터 시작해, 배터리 제조사 교육, 보험, 시공 보증, 인허가와 전력회사 계통 연계 신청을 누가 맡는지 확인하십시오. 같은 필수 회로 목록과 같은 백업 유형을 바탕으로 한 서면 견적서를 두 곳 이상에서 받으십시오." } },
        { '@type': 'Question', name: "가정용 마이크로그리드는 계통과 분리된 독립형과 같은가요?", acceptedAnswer: { '@type': 'Answer', text: "아닙니다. DOE와 NREL의 정의(2020년, 2026년 12월 22일 읽음)에 따르면 마이크로그리드는 전력망에 연결하고 분리할 수 있습니다. 가정용 마이크로그리드는 평소에는 연결된 상태를 유지하고 정전 때 독립 운전을 하며, 독립형은 전력망 연결이 없습니다. 집의 백업은 보통 이웃의 시스템과도 연동하지 않습니다." } },
        { '@type': 'Question', name: "태양광 패널과 배터리가 있으면 정전 중에도 집이 계속 작동하나요?", acceptedAnswer: { '@type': 'Answer', text: "자동으로는 아닙니다. Vattenfall(2026년 12월 22일 읽음)에 따르면 일반적인 계통연계 태양광 시스템은 정전 시 꺼지며, 이미 있는 배터리가 그것만으로 이를 바꾸지는 않습니다. 백업에는 이를 지원하는 인버터와 전환 장치가 필요하므로 설치업체에 어느 회로가 해당하는지 물어보십시오." } },
        { '@type': 'Question', name: "가정용 배터리로 집을 얼마나 오래 유지할 수 있나요?", acceptedAnswer: { '@type': 'Answer', text: "사용 가능 kWh와 부하의 비율에 달려 있습니다. Enphase IQ Battery 5P 데이터시트는 사용 가능 5.0kWh, Tesla Powerwall 3 데이터시트(영국판)는 13.5kWh를 기재하며, 운전 시간은 인버터의 kW 출력에도 좌우됩니다. 고정된 시간을 가정하지 말고 본인의 부하 목록을 바탕으로 한 계산을 설치업체에 요청하십시오." } },
        { '@type': 'Question', name: "배터리 백업이 작동하려면 태양광 패널이 필요한가요?", acceptedAnswer: { '@type': 'Answer', text: "아닙니다. 배터리는 전력망에서 충전해 태양광 없이 정전 대비용으로 쓸 수 있습니다. 패널이 있으면 EnergySage 안내서(2026년 12월 22일 읽음)에 따라 잘 설계된 시스템이 전력망이 끊긴 동안 낮에도 배터리를 계속 충전할 수 있습니다." } },
        { '@type': 'Question', name: "Home Assistant로 정전 시 어느 회로가 계속 작동할지 정할 수 있나요?", acceptedAnswer: { '@type': 'Answer', text: "인버터나 배터리 연동이 \"배터리 운전 중\" 상태를 알려 주면, Home Assistant는 스마트 플러그로 제어하는 부하 가운데 무엇을 먼저 차단할지 자동화할 수 있습니다. 백업 분전반에 물리적으로 배선되는 회로는 설치 때 내리는 전기적 결정이며 나중에 소프트웨어로 바꿀 수 없습니다." } },
        { '@type': 'Question', name: "직접 설치해도 되나요?", acceptedAnswer: { '@type': 'Answer', text: "집 분전반에 연결되는 백업 시스템은 보통 자격을 갖춘 전기 기술자가 시공해야 하며, 많은 지역에서 전력회사 신고나 허가가 필요합니다. 규정은 나라와 전력회사마다 다르므로 지역에서 확인하십시오. 스마트 플러그 수준의 작업이 아닙니다. 이 안내서는 일반 정보이며 전기 공사나 법률에 관한 조언이 아닙니다. 자격을 갖춘 전기 기술자와 전력회사에 문의하십시오." } },
        { '@type': 'Question', name: "이 용도에서 계통연계 인버터와 하이브리드 인버터는 무엇이 다른가요?", acceptedAnswer: { '@type': 'Answer', text: "계통연계 전용 인버터는 정전 시 꺼지며, Vattenfall은 이를 안전 조치로 설명합니다. 집 전체 백업에는 백업 지원 하이브리드 인버터, 호환 배터리, 자동 계통 분리 장치가 필요하다고 Vattenfall은 설명합니다." } },
        { '@type': 'Question', name: "집 전체를 기준으로 할까요, 필수 기기만 기준으로 할까요?", acceptedAnswer: { '@type': 'Answer', text: "집 전체 백업은 필수 기기만 백업할 때보다 더 큰 인버터와 대개 더 많은 배터리가 필요합니다. 소비 전력이 큰 기기가 필요 kW를 끌어올리기 때문입니다(Vattenfall은 히트펌프나 충전기를 포함하면 10~15kW 이상이라고 설명합니다). 많은 가구가 필수 기기 목록으로 시작하며, 설치업체는 두 안을 모두 견적할 수 있습니다." } },
        { '@type': 'Question', name: "전기차로 집에 전기를 공급할 수 있나요?", acceptedAnswer: { '@type': 'Answer', text: "미국 에너지부 FEMP 페이지(2026년 12월 22일 읽음)에 따르면 양방향 차량과 같은 수준의 능력을 갖춘 충전기가 함께 있어야 합니다. 구매 전에 두 제조사의 문서와 전력회사의 가정용 규정을 확인하십시오." } },
      ],
    },
  },
}
