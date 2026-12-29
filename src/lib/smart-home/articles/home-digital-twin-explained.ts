import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-en.webp',
    title: 'Home Digital Twin (2026): What Home Assistant Provides',
    seoTitle: 'Home Digital Twin (2026): What Home Assistant Provides',
    intro:
      'A home digital twin is a live, unified model of your home\'s state — every device, sensor reading, and occupancy signal combined into one representation an automation or local LLM can reason over, rather than checking each entity individually. This is an emerging pattern built on top of existing Home Assistant entities and sensor fusion, not an established off-the-shelf product category — this article scopes what\'s realistically achievable today versus what remains conceptual.',
    metaDescription:
      'A home digital twin is a live model of your home\'s state. What Home Assistant already provides, where its limits are, and what to restrict first.',
    twitterDescription:
      'What a "home digital twin" means for smart homes: a unified live state model, built on existing Home Assistant entities and sensor fusion.',
    readTime: '7 min read',
    educationalLevel: 'Advanced',
    audience: 'Advanced Home Assistant users interested in more sophisticated whole-home automation reasoning',
    primaryTerm: 'smart home digital twin',
    targetKeywords: [
      'smart home digital twin',
      'digital twin home automation',
      'unified home state model',
      'home assistant whole home reasoning',
      'llm home state model',
    ],
    leadAnswerBlock:
      '**A home digital twin is a live, combined model of your home\'s state: entities, sensor readings and derived signals that an automation or local LLM can query together.** It is a still-emerging pattern you build on Home Assistant, not a product you buy.',
    quickAnswerTop: {
      en: {
        question: 'What is a smart home digital twin?',
        answer:
          'A digital twin in this context is a live, combined model of your home\'s state — every device, sensor, and derived signal (like a fused occupancy reading) represented together, so an automation or LLM can reason about the whole home at once rather than checking individual entities one at a time. Today, this is best understood as a pattern you build on top of Home Assistant\'s existing entity data (plus any sensor fusion you\'ve set up), not an established off-the-shelf product — keep expectations scoped to what your own entity data can actually support.',
        bullets: [
          'A unified, live model of home state — not a single new device or app you buy',
          'Built on existing Home Assistant entities plus any sensor fusion already in place',
          'Lets an automation or local LLM reason across the whole home at once, not entity-by-entity',
          'This is an emerging pattern, not an established product category — scope expectations accordingly',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: "What 'Digital Twin' Means Here", anchor: 'what-it-means' },
      { label: 'How This Builds on What You Already Have', anchor: 'builds-on-existing' },
      { label: "Built-In Home Assistant Pieces", anchor: 'built-in-building-blocks' },
      { label: 'Current State and History', anchor: 'memory' },
      { label: 'What This Enables', anchor: 'what-it-enables' },
      { label: 'Current Limits', anchor: 'limits' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "A home digital twin is a live, unified model of a home's entities, sensors, and derived signals that an automation or local LLM can reason over together, built on existing Home Assistant data rather than a new product." },
      { type: 'plain-terms', content: 'Right now, your smart home has dozens of separate pieces of information — is the door locked, is the living room occupied, what\'s the temperature. A digital twin is the idea of combining all of that into one live picture of your home, so a local AI assistant can answer a question like "is everything normal right now" by looking at the whole picture at once, instead of you or an automation checking each piece separately.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          "A home digital twin means a live, combined model of every entity, sensor, and derived signal in your home — not a separate product",
          "Built on your existing Home Assistant entity data, plus any sensor fusion (see that guide) you've already set up",
          "Lets an automation or local LLM reason across the whole home at once — e.g., 'is anything unusual right now' — rather than checking entities individually",
          "This is an emerging, conceptual pattern as of this writing, not an established off-the-shelf feature — keep expectations modest and scoped to what your own entity data supports",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: "What 'Digital Twin' Means Here",
        content:
          "**Borrowed from industrial digital-twin concepts (a live software model of physical equipment), the home version means a single, queryable representation of every entity's current state plus derived signals like fused occupancy — not a 3D visual model, which is a different and separate idea.**",
        items: [
          'The industrial usage of "digital twin" often implies a detailed simulation model; the home smart-home usage discussed here is simpler — a combined current-state snapshot, not a predictive simulation.',
          "This distinction matters: don't expect a home digital twin to simulate or predict future states the way an industrial digital twin might — today it's realistically a state-aggregation pattern.",
          'The value is in combining state, not visualizing it — though a dashboard visualization is a reasonable optional layer on top.',
          "**A home digital twin is a live, unified representation of your home's state — combining every entity, sensor reading, and derived signal (like fused occupancy) into one model that automations or a local LLM can query and reason over together, instead of checking each entity separately.** This is an emerging pattern built on your existing Home Assistant setup, not a specific product you buy.",
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: 'How This Builds on What You Already Have',
        content:
          "**If you've already set up Home Assistant with reasonably complete entity coverage and some sensor fusion, you have most of the raw material for a basic digital twin — the main addition is a way to query all of it together.**",
        items: [
          'Home Assistant\'s state machine already holds the current state of every entity — the twin concept is largely about aggregating and querying that data together, not creating new source data.',
          'Sensor fusion (see that guide) already produces some of the "derived signal" layer — a fused occupancy reading is a simple example of a digital-twin-style combined signal.',
          'A local LLM with access to your entity list (see the Ollama integration guide) can already answer combined questions to a degree — asking "is anything unusual" and having it check several entities is a basic digital-twin-style interaction, even without a formal "twin" system built.',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "Built-In Home Assistant Pieces You Can Use Today",
        content:
          '**Home Assistant\'s official MCP Server integration (introduced in 2025.2) already provides part of the plumbing. It has two built-in sets of AI tools: Device control, which reads and controls only the entities you expose to voice assistants, and Home Assistant, which reads all entities, logs and history and can perform any action (administrators only).**',
        items: [
          'With default settings, the main URL (/api/mcp) offers every set of AI tools and requires an administrator account. A client connected there is not limited to your Assist exposure list and can change things. Older installations may differ, so check Settings > System > AI. Home Assistant\'s tools do not ask for confirmation themselves, so keep your client\'s approval prompts on.',
          'To limit a client to exposed entities, connect it to the Device control URL (/api/mcp/assist). It can still control those devices. Sign the client in with a separate account without administrator rights: the URL alone is not a permission boundary, and an administrator sign-in can also use the other URLs. For read-only access, use the main URL with "Expose all AI tools" turned off, only Device control selected and "Read-only" turned on. For that account to use the main URL, also turn off "Require an administrator account" under Settings > System > AI > "Configure" next to "Main URL".',
          'When a URL exposes Device control, the server also offers homeassistant://assist/context-snapshot, a read-only snapshot of the current state of your exposed entities — the closest first-party equivalent to the unified state this article describes.',
          'Review the [exposed entities](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/) first: by default, Assist gets new entities of common kinds automatically, including garage doors and motion or presence sensors. Locks and alarm panels are not exposed automatically. Lock status sensors are.',
          'A cloud-hosted AI app needs your instance to be reachable from the internet, and what it reads is sent to that provider. To keep the data at home, run the AI model and the client on your own network.',
          "[Home Assistant MCP Server documentation](https://www.home-assistant.io/integrations/mcp_server/) — the source for the details above.",
        ],
      },
      memory: {
        id: 'memory',
        title: 'What the Twin Remembers: Current State and History',
        content:
          '**A current-state snapshot cannot tell you what changed since you left. That needs history, which Home Assistant records separately from current states.**',
        items: [
          'By default, the Recorder keeps the detailed history of your entities for 10 days and then purges it.',
          'Sensors with a state class of measurement, total or total_increasing also get long-term statistics: hourly values that are not purged automatically.',
          'The context snapshot covers current state only. The History panel shows past values, and the Home Assistant tool set can read logs and history. Its history tool returns statistics, not individual changes such as a door opening.',
          'History can show when people were home and when doors opened, so treat it as sensitive: exclude entities you do not need from the Recorder and protect your backups.',
          '[History documentation](https://www.home-assistant.io/integrations/history/) and [Recorder documentation](https://www.home-assistant.io/integrations/recorder/) — the sources for this section.',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: 'What This Enables',
        content:
          '**The practical benefit is answering or automating around whole-home questions — "is everything normal," "what changed since I left" — that require synthesizing many entities together, rather than checking one at a time.** Questions about what changed need stored history, not only the current state.',
        items: [
          'A local LLM automation with a well-scoped entity list (see the small language models guide for the model-size trade-offs involved) can answer synthesis questions like this directly.',
          'Anomaly-style automations ("notify me if something is unusual") become more tractable when the model or automation logic has a combined view of normal state to compare against, rather than one entity\'s threshold in isolation.',
          'This is additive to, not a replacement for, specific automations — a digital-twin-style query complements targeted automations rather than replacing them.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Current Limits',
        content:
          '**This is an emerging pattern, not a mature product category — expect to build it yourself from existing Home Assistant data and an LLM integration, rather than finding a polished off-the-shelf "digital twin" feature.**',
        items: [
          'We know of no established product that delivers the combined state model described here. This article describes an architecture pattern you assemble from existing pieces (Home Assistant, sensor fusion, a local LLM), not a specific SKU.',
          '"Is anything unusual" style reasoning depends heavily on how well-defined "normal" is for your specific home, which requires some manual tuning rather than working automatically out of the box.',
          'Treat conceptual claims in this space cautiously — the value today is real but modest: better-combined queries over data you already have, not a fundamentally new capability.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is a home digital twin a product I can buy?', a: 'Not as an established, dedicated product today — it\'s an architecture pattern built from your existing Home Assistant setup, sensor fusion, and a local LLM integration.' },
          { q: 'Do I need sensor fusion to have a digital twin?', a: 'Not strictly, but sensor fusion (see that guide) provides some of the derived-signal layer that makes a combined model more useful than raw individual entity states alone.' },
          { q: 'Is this the same as a 3D floor-plan visualization?', a: 'No — this article covers a data-model concept (combining live state), not a visual/spatial representation, which is a separate and different idea sometimes also called a "digital twin." Apps offered under that name can be 3D views: the Homey app [Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/), for example, shows device states in a 3D model of your house.' },
          { q: 'Can a local LLM already do some of this without a formal system?', a: 'Yes — a local LLM with access to your entity list can already answer some combined, whole-home questions directly, which is a basic version of the pattern described here.' },
          { q: 'Is this worth building for a typical smart home?', a: 'It\'s more relevant for advanced setups with many entities and existing sensor fusion, where combining data manually would be tedious. For a smaller setup, checking a few entities directly may be simpler than building this pattern.' },
          { q: "Does Home Assistant have a built-in combined state snapshot?", a: 'Partly. When a URL of Home Assistant\'s MCP Server exposes Device control, it offers a read-only context snapshot of your exposed entities. It covers current state only, with no history or prediction.' },
          { q: "Where do warranties, manuals and repair history of my devices fit in?", a: "Not in the twin: a twin is live state, while warranties, manuals and repair history are a lasting record per device. [Homaic](https://homaic.io), a home maintenance app, offers such a record. Its open-source [Home Assistant integration](https://github.com/homaic/ha-homaic) (Apache-2.0, last commit 16 December 2026) sends each device's name, maker, model, serial number, versions and area to your Homaic account. According to its README (read on 29 December 2026), it never sends entity IDs or names, other states or MAC addresses; low batteries (15% or less) and due filters (10% or less) go as tasks. You need a Homaic account, and its [privacy policy](https://homaic.io/privacy) (version 0.12, read on 29 December 2026) says AI processing is on by default and can be switched off in Settings, so check it before you connect." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Sensor Fusion in the Smart Home](/smart-home/sensor-fusion-smart-home) — the derived-signal layer this builds on',
          '[Run Your Smart Home on a Local LLM](/smart-home/local-llm-smart-home-complete-guide) — the reasoning layer over combined state',
          '[Connect Ollama to Home Assistant: Local AI Assistant](/smart-home/home-assistant-ollama-integration) — the entity-access integration',
          '[Small Language Models for Smart Home Control](/smart-home/local-small-language-models-smart-home) — model-size trade-offs for this kind of reasoning',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Home Digital Twin (2026): What Home Assistant Provides',
      description: "Home digital twin explained: a live, unified model of your home's state that automations and a local LLM can reason over, built on existing Home Assistant data.",
      url: 'https://www.promptquorum.com/smart-home/home-digital-twin-explained',
      inLanguage: 'en',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Home digital twin' }, { '@type': 'Thing', name: 'Whole-home state model' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [
        { '@type': 'Question', name: 'Is a home digital twin a product I can buy?', acceptedAnswer: { '@type': 'Answer', text: 'Not as an established, dedicated product today — it\'s an architecture pattern built from your existing Home Assistant setup, sensor fusion, and a local LLM integration.' } },
        { '@type': 'Question', name: 'Do I need sensor fusion to have a digital twin?', acceptedAnswer: { '@type': 'Answer', text: 'Not strictly, but sensor fusion (see that guide) provides some of the derived-signal layer that makes a combined model more useful than raw individual entity states alone.' } },
        { '@type': 'Question', name: 'Is this the same as a 3D floor-plan visualization?', acceptedAnswer: { '@type': 'Answer', text: 'No — this article covers a data-model concept (combining live state), not a visual/spatial representation, which is a separate and different idea sometimes also called a "digital twin." Apps offered under that name can be 3D views: the Homey app Digital Twin, for example, shows device states in a 3D model of your house.' } },
        { '@type': 'Question', name: 'Can a local LLM already do some of this without a formal system?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — a local LLM with access to your entity list can already answer some combined, whole-home questions directly, which is a basic version of the pattern described here.' } },
        { '@type': 'Question', name: 'Is this worth building for a typical smart home?', acceptedAnswer: { '@type': 'Answer', text: 'It\'s more relevant for advanced setups with many entities and existing sensor fusion, where combining data manually would be tedious. For a smaller setup, checking a few entities directly may be simpler than building this pattern.' } },
        { '@type': 'Question', name: 'Does Home Assistant have a built-in combined state snapshot?', acceptedAnswer: { '@type': 'Answer', text: 'Partly. When a URL of Home Assistant\'s MCP Server exposes Device control, it offers a read-only context snapshot of your exposed entities. It covers current state only, with no history or prediction.' } },
        { '@type': 'Question', name: "Where do warranties, manuals and repair history of my devices fit in?", acceptedAnswer: { '@type': 'Answer', text: "Not in the twin: a twin is live state, while warranties, manuals and repair history are a lasting record per device. Homaic, a home maintenance app, offers such a record. Its open-source Home Assistant integration (Apache-2.0, last commit 16 December 2026) sends each device's name, maker, model, serial number, versions and area to your Homaic account. According to its README (read on 29 December 2026), it never sends entity IDs or names, other states or MAC addresses; low batteries (15% or less) and due filters (10% or less) go as tasks. You need a Homaic account, and its privacy policy (version 0.12, read on 29 December 2026) says AI processing is on by default and can be switched off in Settings, so check it before you connect." } },
      ],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-de.webp',
    title: 'Home Digital Twin (2026): Was Home Assistant schon kann',
    seoTitle: 'Home Digital Twin (2026): Was Home Assistant schon kann',
    intro:
      'Ein Home Digital Twin ist ein live aktualisiertes, einheitliches Modell des Zustands deines Zuhauses — jedes Gerät, jeder Sensorwert und jedes Anwesenheitssignal wird zu einer einzigen Darstellung zusammengeführt, über die eine Automatisierung oder ein lokales LLM nachdenken kann, statt jede Entität einzeln zu prüfen. Dies ist ein aufkommendes Muster, das auf bestehenden Home-Assistant-Entitäten und Sensorfusion aufbaut, keine etablierte Produktkategorie von der Stange — dieser Artikel grenzt ab, was heute realistisch erreichbar ist, gegenüber dem, was noch konzeptionell bleibt.',
    metaDescription:
      'Ein Home Digital Twin ist ein Live-Modell deines Zuhauses. Was Home Assistant schon mitbringt, wo Grenzen liegen und was du einschränken solltest.',
    twitterDescription:
      'Was ein "Home Digital Twin" für Smart Homes bedeutet: ein einheitliches Live-Zustandsmodell, aufbauend auf bestehenden Home-Assistant-Entitäten und Sensorfusion.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Advanced',
    audience: 'Fortgeschrittene Home-Assistant-Nutzer, die an anspruchsvollerem Reasoning für Ganzhaus-Automatisierung interessiert sind',
    primaryTerm: 'smart home digitaler zwilling',
    targetKeywords: [
      'smart home digitaler zwilling',
      'digitaler zwilling hausautomation',
      'einheitliches hausstatusmodell',
      'home assistant gesamthausanalyse',
      'llm hausstatusmodell',
    ],
    leadAnswerBlock:
      '**Ein Home Digital Twin ist ein kombiniertes Live-Modell deines Zuhauses: Entitäten, Sensorwerte und abgeleitete Signale, die eine Automatisierung oder ein lokales LLM gemeinsam abfragen kann.** Du baust dieses noch junge Muster auf Home Assistant auf; es ist kein Produkt, das du kaufst.',
    quickAnswerTop: {
      de: {
        question: 'Was ist ein Smart-Home-Digital-Twin?',
        answer:
          'Ein Digital Twin bedeutet in diesem Zusammenhang ein live aktualisiertes, kombiniertes Modell des Zustands deines Zuhauses — jedes Gerät, jeder Sensor und jedes abgeleitete Signal (wie ein fusionierter Anwesenheitswert) wird gemeinsam dargestellt, sodass eine Automatisierung oder ein LLM über das gesamte Zuhause auf einmal nachdenken kann, statt einzelne Entitäten nacheinander zu prüfen. Heute versteht man das am besten als ein Muster, das du auf den bestehenden Entitätsdaten von Home Assistant (plus jeder eingerichteten Sensorfusion) aufbaust, nicht als etabliertes Produkt von der Stange — halte die Erwartungen auf das begrenzt, was deine eigenen Entitätsdaten tatsächlich unterstützen können.',
        bullets: [
          'Ein einheitliches, live aktualisiertes Modell des Hauszustands — kein einzelnes neues Gerät oder App, das du kaufst',
          'Baut auf bestehenden Home-Assistant-Entitäten und jeder bereits vorhandenen Sensorfusion auf',
          'Lässt eine Automatisierung oder ein lokales LLM über das gesamte Zuhause auf einmal nachdenken, nicht Entität für Entität',
          'Dies ist ein aufkommendes Muster, keine etablierte Produktkategorie — Erwartungen entsprechend begrenzen',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: "Was 'Digital Twin' hier bedeutet", anchor: 'what-it-means' },
      { label: 'Wie das auf dem aufbaut, was du bereits hast', anchor: 'builds-on-existing' },
      { label: "Eingebaute Home-Assistant-Bausteine", anchor: 'built-in-building-blocks' },
      { label: 'Zustand und Verlauf', anchor: 'memory' },
      { label: 'Was das ermöglicht', anchor: 'what-it-enables' },
      { label: 'Aktuelle Grenzen', anchor: 'limits' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ein Home Digital Twin ist ein live aktualisiertes, einheitliches Modell der Entitäten, Sensoren und abgeleiteten Signale eines Zuhauses, über das eine Automatisierung oder ein lokales LLM gemeinsam nachdenken kann, aufbauend auf bestehenden Home-Assistant-Daten statt auf einem neuen Produkt.' },
      { type: 'plain-terms', content: 'Gerade jetzt hat dein Smart Home Dutzende getrennter Informationsteile — ist die Tür verschlossen, ist das Wohnzimmer belegt, wie ist die Temperatur. Ein Digital Twin ist die Idee, all das zu einem live aktualisierten Gesamtbild deines Zuhauses zusammenzuführen, sodass ein lokaler KI-Assistent eine Frage wie "ist gerade alles normal" beantworten kann, indem er das gesamte Bild auf einmal betrachtet, statt dass du oder eine Automatisierung jedes Teil einzeln prüft.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Ein Home Digital Twin bedeutet ein live aktualisiertes, kombiniertes Modell jeder Entität, jedes Sensors und jedes abgeleiteten Signals in deinem Zuhause — kein separates Produkt',
          'Baut auf deinen bestehenden Home-Assistant-Entitätsdaten auf, plus jeder Sensorfusion (siehe diesen Leitfaden), die du bereits eingerichtet hast',
          "Lässt eine Automatisierung oder ein lokales LLM über das gesamte Zuhause auf einmal nachdenken — z. B. 'ist gerade irgendetwas ungewöhnlich' — statt Entitäten einzeln zu prüfen",
          'Dies ist zum Zeitpunkt dieses Artikels ein aufkommendes, konzeptionelles Muster, kein etabliertes Feature von der Stange — halte die Erwartungen bescheiden und begrenzt auf das, was deine eigenen Entitätsdaten unterstützen',
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: "Was 'Digital Twin' hier bedeutet",
        content:
          "**Entlehnt aus industriellen Digital-Twin-Konzepten (ein live aktualisiertes Softwaremodell physischer Anlagen) bedeutet die Heimversion eine einzige, abfragbare Darstellung des aktuellen Zustands jeder Entität plus abgeleiteter Signale wie fusionierter Anwesenheit — kein 3D-visuelles Modell, was eine andere, separate Idee ist.**",
        items: [
          'Die industrielle Verwendung von "Digital Twin" impliziert oft ein detailliertes Simulationsmodell; die hier besprochene Smart-Home-Verwendung ist einfacher — ein kombinierter Momentanzustand, keine vorausschauende Simulation.',
          'Diese Unterscheidung ist wichtig: Erwarte nicht, dass ein Home Digital Twin zukünftige Zustände simuliert oder vorhersagt, wie es ein industrieller Digital Twin könnte — heute ist es realistisch ein Muster zur Zustandsaggregation.',
          'Der Wert liegt in der Kombination von Zustand, nicht in seiner Visualisierung — obwohl eine Dashboard-Visualisierung eine sinnvolle optionale Schicht obendrauf ist.',
          '**Ein Home Digital Twin ist eine live aktualisierte, einheitliche Darstellung des Zustands deines Zuhauses — sie kombiniert jede Entität, jeden Sensorwert und jedes abgeleitete Signal (wie eine fusionierte Anwesenheitserkennung) zu einem Modell, das Automatisierungen oder ein lokales LLM gemeinsam abfragen und darüber nachdenken können, statt jede Entität einzeln zu prüfen.** Dies ist ein aufkommendes Muster, das auf deinem bestehenden Home-Assistant-Setup aufbaut, kein konkretes Produkt, das du kaufst.',
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: 'Wie das auf dem aufbaut, was du bereits hast',
        content:
          '**Wenn du Home Assistant bereits mit einigermaßen vollständiger Entitätsabdeckung und etwas Sensorfusion eingerichtet hast, besitzt du bereits das meiste Rohmaterial für einen einfachen Digital Twin — die Hauptergänzung ist eine Möglichkeit, all das gemeinsam abzufragen.**',
        items: [
          'Die State Machine von Home Assistant hält bereits den aktuellen Zustand jeder Entität — beim Twin-Konzept geht es größtenteils darum, diese Daten zu aggregieren und gemeinsam abzufragen, nicht darum, neue Quelldaten zu erzeugen.',
          'Sensorfusion (siehe diesen Leitfaden) erzeugt bereits einen Teil der Schicht "abgeleitetes Signal" — ein fusionierter Anwesenheitswert ist ein einfaches Beispiel für ein kombiniertes Signal im Digital-Twin-Stil.',
          'Ein lokales LLM mit Zugriff auf deine Entitätsliste (siehe den Ollama-Integrationsleitfaden) kann bereits zu einem gewissen Grad kombinierte Fragen beantworten — die Frage "ist irgendetwas ungewöhnlich" zu stellen und mehrere Entitäten prüfen zu lassen, ist eine grundlegende Digital-Twin-artige Interaktion, auch ohne ein formal gebautes "Twin"-System.',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "Eingebaute Home-Assistant-Bausteine, die du heute nutzen kannst",
        content:
          '**Die offizielle MCP-Server-Integration von Home Assistant (eingeführt in 2025.2) liefert bereits einen Teil der Infrastruktur. Sie hat zwei eingebaute Sätze von KI-Werkzeugen: „Device control“ liest und steuert nur die Entitäten, die du für Sprachassistenten freigibst, „Home Assistant“ liest alle Entitäten, Protokolle und den Verlauf und kann jede Aktion ausführen (nur Administratoren).**',
        items: [
          'Mit den Standardeinstellungen bietet die Haupt-URL (/api/mcp) alle Werkzeugsätze an und verlangt ein Administratorkonto. Ein dort verbundener Client ist nicht auf deine Assist-Freigabeliste beschränkt und kann Dinge verändern. Ältere Installationen können abweichen, prüfe daher Einstellungen > System > KI. Die Werkzeuge von Home Assistant fragen selbst nicht nach, lass also die Bestätigungsabfragen deines Clients aktiviert.',
          'Um einen Client auf freigegebene Entitäten zu beschränken, verbinde ihn mit der URL für Device control (/api/mcp/assist). Er kann diese Geräte weiterhin steuern. Melde den Client mit einem eigenen Konto ohne Administratorrechte an: Die URL allein ist keine Berechtigungsgrenze, und eine Administrator-Anmeldung kann auch die anderen URLs nutzen. Für reinen Lesezugriff nutze die Haupt-URL mit deaktiviertem „Expose all AI tools“, nur Device control ausgewählt und aktiviertem „Read-only“. Damit dieses Konto die Haupt-URL nutzen kann, schalte außerdem „Require an administrator account“ unter Einstellungen > System > KI > „Configure“ neben „Main URL“ aus.',
          'Wenn eine URL Device control bereitstellt, bietet der Server außerdem homeassistant://assist/context-snapshot an, einen schreibgeschützten Schnappschuss des aktuellen Zustands deiner freigegebenen Entitäten — das nächstliegende Erstanbieter-Gegenstück zum einheitlichen Zustand, den dieser Artikel beschreibt.',
          'Prüfe zuerst die [freigegebenen Entitäten](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): Standardmäßig bekommt Assist neue Entitäten gängiger Arten automatisch, darunter Garagentore sowie Bewegungs- und Anwesenheitssensoren. Schlösser und Alarmzentralen werden nicht automatisch freigegeben. Sensoren für den Schlossstatus dagegen schon.',
          'Eine in der Cloud gehostete KI-App braucht eine aus dem Internet erreichbare Instanz, und was sie liest, geht an diesen Anbieter. Damit die Daten zu Hause bleiben, betreibe KI-Modell und Client in deinem eigenen Netzwerk.',
          "[Dokumentation zum Home-Assistant-MCP-Server](https://www.home-assistant.io/integrations/mcp_server/) — die Quelle der obigen Angaben.",
        ],
      },
      memory: {
        id: 'memory',
        title: 'Was sich der Twin merkt: aktueller Zustand und Verlauf',
        content:
          '**Ein Schnappschuss des aktuellen Zustands kann dir nicht sagen, was sich geändert hat, seit du weg bist. Dafür braucht es den Verlauf, den Home Assistant getrennt von den aktuellen Zuständen aufzeichnet.**',
        items: [
          'Standardmäßig speichert der Recorder den detaillierten Verlauf deiner Entitäten 10 Tage lang und löscht ihn dann.',
          'Sensoren mit der Zustandsklasse measurement, total oder total_increasing erhalten zusätzlich Langzeitstatistiken: Stundenwerte, die nicht automatisch gelöscht werden.',
          'Der Kontext-Schnappschuss umfasst nur den aktuellen Zustand. Das Verlaufs-Panel zeigt frühere Werte, und der Werkzeugsatz „Home Assistant“ kann Protokolle und Verlauf lesen. Sein Verlaufswerkzeug liefert Statistiken, keine einzelnen Änderungen wie das Öffnen einer Tür.',
          'Der Verlauf kann zeigen, wann jemand zu Hause war und wann Türen geöffnet wurden. Behandle ihn deshalb als sensibel: Schließe nicht benötigte Entitäten vom Recorder aus und schütze deine Backups.',
          '[Dokumentation zum Verlauf](https://www.home-assistant.io/integrations/history/) und [Dokumentation zum Recorder](https://www.home-assistant.io/integrations/recorder/) — die Quellen dieses Abschnitts.',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: 'Was das ermöglicht',
        content:
          '**Der praktische Nutzen liegt darin, Ganzhaus-Fragen zu beantworten oder zu automatisieren — "ist alles normal", "was hat sich geändert, seit ich weg bin" — die eine Synthese vieler Entitäten zusammen erfordern, statt eine nach der anderen zu prüfen.** Fragen danach, was sich geändert hat, brauchen den gespeicherten Verlauf, nicht nur den aktuellen Zustand.',
        items: [
          'Eine lokale LLM-Automatisierung mit einer gut abgegrenzten Entitätsliste (siehe den Leitfaden zu Small Language Models für die dabei relevanten Modellgrößen-Kompromisse) kann solche Synthesefragen direkt beantworten.',
          'Anomalie-artige Automatisierungen ("benachrichtige mich, wenn etwas ungewöhnlich ist") werden handhabbarer, wenn das Modell oder die Automatisierungslogik eine kombinierte Sicht auf den Normalzustand zum Vergleich hat, statt nur den Schwellenwert einer isolierten Entität.',
          'Das ist eine Ergänzung zu, kein Ersatz für spezifische Automatisierungen — eine Digital-Twin-artige Abfrage ergänzt gezielte Automatisierungen, statt sie zu ersetzen.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Aktuelle Grenzen',
        content:
          '**Dies ist ein aufkommendes Muster, keine ausgereifte Produktkategorie — erwarte, es selbst aus bestehenden Home-Assistant-Daten und einer LLM-Integration zu bauen, statt ein ausgereiftes Digital-Twin-Feature von der Stange zu finden.**',
        items: [
          'Uns ist kein etabliertes Produkt bekannt, das das hier beschriebene kombinierte Zustandsmodell liefert. Dieser Artikel beschreibt ein Architekturmuster, das du aus bestehenden Bausteinen zusammensetzt (Home Assistant, Sensorfusion, ein lokales LLM), keine konkrete Produktnummer.',
          'Reasoning im Stil "ist irgendetwas ungewöhnlich" hängt stark davon ab, wie gut "normal" für dein spezifisches Zuhause definiert ist, was etwas manuelle Feinabstimmung erfordert, statt automatisch von der Stange zu funktionieren.',
          'Behandle konzeptionelle Behauptungen in diesem Bereich vorsichtig — der Nutzen ist heute real, aber bescheiden: besser kombinierte Abfragen über Daten, die du bereits hast, keine grundlegend neue Fähigkeit.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Ist ein Home Digital Twin ein Produkt, das ich kaufen kann?', a: 'Heute nicht als etabliertes, dediziertes Produkt — es ist ein Architekturmuster, das aus deinem bestehenden Home-Assistant-Setup, Sensorfusion und einer lokalen LLM-Integration aufgebaut wird.' },
          { q: 'Brauche ich Sensorfusion, um einen Digital Twin zu haben?', a: 'Nicht zwingend, aber Sensorfusion (siehe diesen Leitfaden) liefert einen Teil der Schicht abgeleiteter Signale, die ein kombiniertes Modell nützlicher machen als reine einzelne Entitätszustände allein.' },
          { q: 'Ist das dasselbe wie eine 3D-Grundriss-Visualisierung?', a: 'Nein — dieser Artikel behandelt ein Datenmodell-Konzept (Kombination von Live-Zustand), keine visuelle/räumliche Darstellung, was eine separate, andere Idee ist, die manchmal ebenfalls "Digital Twin" genannt wird. Apps, die unter diesem Namen angeboten werden, können 3D-Ansichten sein: Die Homey-App [Digital Twin](https://homey.app/de-de/app/eu.paulkok.digitaltwin/) zeigt zum Beispiel Gerätezustände in einem 3D-Modell deines Hauses.' },
          { q: 'Kann ein lokales LLM einen Teil davon schon ohne formales System leisten?', a: 'Ja — ein lokales LLM mit Zugriff auf deine Entitätsliste kann bereits einige kombinierte Ganzhaus-Fragen direkt beantworten, was eine grundlegende Version des hier beschriebenen Musters ist.' },
          { q: 'Lohnt sich das für ein typisches Smart Home?', a: 'Es ist relevanter für fortgeschrittene Setups mit vielen Entitäten und bestehender Sensorfusion, wo das manuelle Kombinieren von Daten mühsam wäre. Für ein kleineres Setup kann das direkte Prüfen einiger Entitäten einfacher sein, als dieses Muster aufzubauen.' },
          { q: "Hat Home Assistant einen eingebauten kombinierten Zustands-Schnappschuss?", a: 'Teilweise. Wenn eine URL des MCP-Servers von Home Assistant Device control bereitstellt, bietet er einen schreibgeschützten Kontext-Schnappschuss deiner freigegebenen Entitäten an. Er umfasst nur den aktuellen Zustand, ohne Verlauf oder Vorhersage.' },
          { q: 'Wie bekomme ich meinen Grundriss in Home Assistant angezeigt?', a: 'Das ist die Ansichtsebene, die auf denselben Entitäten aufsetzt. Ohne Zusatzsoftware platziert die eingebaute [Picture-Elements-Karte](https://www.home-assistant.io/dashboards/picture-elements/) Symbole, Texte und Schaltflächen nach Koordinaten auf einem Bild, etwa deinem Grundriss. Aus der Community kommen [ha-floorplan](https://github.com/ExperienceLovelace/ha-floorplan), das Entitäten mit Objekten einer SVG-Zeichnung verknüpft, sowie [NextFloor](https://github.com/therealMRBK/NextFloor) und [Diorama](https://github.com/CarlesRojas/ha-diorama), in denen du Räume zeichnest und in 3D siehst. Letzte Aktualisierung laut GitHub (geprüft am 19.12.2026): NextFloor 16.12.2026, Diorama 02.12.2026, ha-floorplan 13.09.2026, also vor mehr als drei Monaten. Die drei Projekte sind Software von Dritten, lies vor der Installation die jeweilige Beschreibung.' },
          { q: "Wo passen Garantien, Handbücher und Reparaturhistorie meiner Geräte hin?", a: "Nicht in den Digital Twin: Ein Twin bildet den Live-Zustand ab, Garantien, Handbücher und Reparaturhistorie sind dagegen eine dauerhafte Akte pro Gerät. [Homaic](https://homaic.io), eine App für die Instandhaltung des Hauses, bietet so eine Akte. Die quelloffene [Home-Assistant-Integration](https://github.com/homaic/ha-homaic) (Apache-2.0, letzter Commit am 16.12.2026) sendet Name, Hersteller, Modell, Seriennummer, Versionen und Bereich jedes Geräts an dein Homaic-Konto. Laut README (geprüft am 29.12.2026) sendet sie keine Entitäts-IDs oder -Namen, keine weiteren Zustände und keine MAC-Adressen; niedrige Batteriestände (15 % oder weniger) und fällige Filter (10 % oder weniger) werden als Aufgaben übertragen. Du brauchst ein Homaic-Konto, und laut der [Datenschutzerklärung](https://homaic.io/privacy) (Version 0.12, geprüft am 29.12.2026) ist die KI-Verarbeitung standardmäßig eingeschaltet und in den Einstellungen abschaltbar. Prüfe das, bevor du verbindest." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Sensorfusion im Smart Home](/de/smart-home/sensor-fusion-smart-home) — die Schicht abgeleiteter Signale, auf der das hier aufbaut',
          '[Betreibe dein Smart Home mit einem lokalen LLM](/de/smart-home/local-llm-smart-home-complete-guide) — die Reasoning-Schicht über kombiniertem Zustand',
          '[Ollama mit Home Assistant verbinden: Lokaler KI-Assistent](/de/smart-home/home-assistant-ollama-integration) — die Integration für den Entitätszugriff',
          '[Small Language Models für die Smart-Home-Steuerung](/de/smart-home/local-small-language-models-smart-home) — Modellgrößen-Kompromisse für diese Art von Reasoning',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Home Digital Twin (2026): Was Home Assistant schon kann',
      description: 'Home Digital Twin erklärt: ein live aktualisiertes, einheitliches Modell des Zustands deines Zuhauses, über das Automatisierungen und ein lokales LLM nachdenken können, aufbauend auf bestehenden Home-Assistant-Daten.',
      url: 'https://www.promptquorum.com/de/smart-home/home-digital-twin-explained',
      inLanguage: 'de',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Home Digital Twin' }, { '@type': 'Thing', name: 'Ganzhaus-Zustandsmodell' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [
        { '@type': 'Question', name: 'Ist ein Home Digital Twin ein Produkt, das ich kaufen kann?', acceptedAnswer: { '@type': 'Answer', text: 'Heute nicht als etabliertes, dediziertes Produkt — es ist ein Architekturmuster, das aus deinem bestehenden Home-Assistant-Setup, Sensorfusion und einer lokalen LLM-Integration aufgebaut wird.' } },
        { '@type': 'Question', name: 'Brauche ich Sensorfusion, um einen Digital Twin zu haben?', acceptedAnswer: { '@type': 'Answer', text: 'Nicht zwingend, aber Sensorfusion (siehe diesen Leitfaden) liefert einen Teil der Schicht abgeleiteter Signale, die ein kombiniertes Modell nützlicher machen als reine einzelne Entitätszustände allein.' } },
        { '@type': 'Question', name: 'Ist das dasselbe wie eine 3D-Grundriss-Visualisierung?', acceptedAnswer: { '@type': 'Answer', text: 'Nein — dieser Artikel behandelt ein Datenmodell-Konzept (Kombination von Live-Zustand), keine visuelle/räumliche Darstellung, was eine separate, andere Idee ist, die manchmal ebenfalls "Digital Twin" genannt wird. Apps, die unter diesem Namen angeboten werden, können 3D-Ansichten sein: Die Homey-App Digital Twin zeigt zum Beispiel Gerätezustände in einem 3D-Modell deines Hauses.' } },
        { '@type': 'Question', name: 'Kann ein lokales LLM einen Teil davon schon ohne formales System leisten?', acceptedAnswer: { '@type': 'Answer', text: 'Ja — ein lokales LLM mit Zugriff auf deine Entitätsliste kann bereits einige kombinierte Ganzhaus-Fragen direkt beantworten, was eine grundlegende Version des hier beschriebenen Musters ist.' } },
        { '@type': 'Question', name: 'Lohnt sich das für ein typisches Smart Home?', acceptedAnswer: { '@type': 'Answer', text: 'Es ist relevanter für fortgeschrittene Setups mit vielen Entitäten und bestehender Sensorfusion, wo das manuelle Kombinieren von Daten mühsam wäre. Für ein kleineres Setup kann das direkte Prüfen einiger Entitäten einfacher sein, als dieses Muster aufzubauen.' } },
        { '@type': 'Question', name: 'Hat Home Assistant einen eingebauten kombinierten Zustands-Schnappschuss?', acceptedAnswer: { '@type': 'Answer', text: 'Teilweise. Wenn eine URL des MCP-Servers von Home Assistant Device control bereitstellt, bietet er einen schreibgeschützten Kontext-Schnappschuss deiner freigegebenen Entitäten an. Er umfasst nur den aktuellen Zustand, ohne Verlauf oder Vorhersage.' } },
        { '@type': 'Question', name: 'Wie bekomme ich meinen Grundriss in Home Assistant angezeigt?', acceptedAnswer: { '@type': 'Answer', text: 'Das ist die Ansichtsebene, die auf denselben Entitäten aufsetzt. Ohne Zusatzsoftware platziert die eingebaute Picture-Elements-Karte Symbole, Texte und Schaltflächen nach Koordinaten auf einem Bild, etwa deinem Grundriss. Aus der Community kommen ha-floorplan, das Entitäten mit Objekten einer SVG-Zeichnung verknüpft, sowie NextFloor und Diorama, in denen du Räume zeichnest und in 3D siehst. Letzte Aktualisierung laut GitHub (geprüft am 19.12.2026): NextFloor 16.12.2026, Diorama 02.12.2026, ha-floorplan 13.09.2026, also vor mehr als drei Monaten. Die drei Projekte sind Software von Dritten, lies vor der Installation die jeweilige Beschreibung.' } },
        { '@type': 'Question', name: "Wo passen Garantien, Handbücher und Reparaturhistorie meiner Geräte hin?", acceptedAnswer: { '@type': 'Answer', text: "Nicht in den Digital Twin: Ein Twin bildet den Live-Zustand ab, Garantien, Handbücher und Reparaturhistorie sind dagegen eine dauerhafte Akte pro Gerät. Homaic, eine App für die Instandhaltung des Hauses, bietet so eine Akte. Die quelloffene Home-Assistant-Integration (Apache-2.0, letzter Commit am 16.12.2026) sendet Name, Hersteller, Modell, Seriennummer, Versionen und Bereich jedes Geräts an dein Homaic-Konto. Laut README (geprüft am 29.12.2026) sendet sie keine Entitäts-IDs oder -Namen, keine weiteren Zustände und keine MAC-Adressen; niedrige Batteriestände (15 % oder weniger) und fällige Filter (10 % oder weniger) werden als Aufgaben übertragen. Du brauchst ein Homaic-Konto, und laut der Datenschutzerklärung (Version 0.12, geprüft am 29.12.2026) ist die KI-Verarbeitung standardmäßig eingeschaltet und in den Einstellungen abschaltbar. Prüfe das, bevor du verbindest." } },
      ],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-fr.webp',
    title: 'Jumeau numérique de la maison avec Home Assistant (2026)',
    seoTitle: 'Jumeau numérique de la maison avec Home Assistant (2026)',
    intro:
      "Un jumeau numérique de la maison est un modèle unifié et en temps réel de l'état de votre maison — chaque appareil, chaque relevé de capteur et chaque signal de présence combinés en une seule représentation qu'une automatisation ou un LLM local peut exploiter, plutôt que de vérifier chaque entité individuellement. Il s'agit d'un modèle émergent construit sur les entités Home Assistant existantes et la fusion de capteurs, pas d'une catégorie de produit établie et prête à l'emploi — cet article délimite ce qui est réalistement atteignable aujourd'hui par rapport à ce qui reste conceptuel.",
    metaDescription:
      'Un jumeau numérique de la maison est un modèle en direct de son état. Ce que Home Assistant fournit déjà, ses limites et les accès à restreindre.',
    twitterDescription:
      "Ce que signifie un « jumeau numérique de la maison » pour les maisons connectées : un modèle d'état unifié en temps réel, construit sur les entités Home Assistant existantes et la fusion de capteurs.",
    readTime: '7 min de lecture',
    educationalLevel: 'Advanced',
    audience: "Utilisateurs avancés de Home Assistant intéressés par un raisonnement d'automatisation plus sophistiqué à l'échelle de la maison entière",
    primaryTerm: 'jumeau numerique maison connectee',
    targetKeywords: [
      'jumeau numerique maison connectee',
      'jumeau numerique domotique',
      'modele unifie etat maison',
      'home assistant raisonnement maison entiere',
      'llm modele etat maison',
    ],
    leadAnswerBlock:
      '**Un jumeau numérique de la maison est un modèle combiné et en direct de son état : entités, relevés de capteurs et signaux dérivés qu\'une automatisation ou un LLM local peut interroger ensemble.** C\'est un schéma encore émergent que vous construisez sur Home Assistant, pas un produit que vous achetez.',
    quickAnswerTop: {
      fr: {
        question: "Qu'est-ce qu'un jumeau numérique de maison connectée ?",
        answer:
          "Un jumeau numérique, dans ce contexte, est un modèle combiné et en temps réel de l'état de votre maison — chaque appareil, capteur et signal dérivé (comme un relevé de présence fusionné) représenté ensemble, afin qu'une automatisation ou un LLM puisse raisonner sur la maison entière à la fois plutôt que de vérifier les entités une par une. Aujourd'hui, il vaut mieux comprendre cela comme un modèle que vous construisez sur les données d'entités existantes de Home Assistant (plus toute fusion de capteurs que vous avez mise en place), pas comme un produit établi et prêt à l'emploi — limitez vos attentes à ce que vos propres données d'entités peuvent réellement supporter.",
        bullets: [
          "Un modèle unifié et en temps réel de l'état de la maison — pas un nouvel appareil ou une application unique que vous achetez",
          'Construit sur les entités Home Assistant existantes plus toute fusion de capteurs déjà en place',
          "Permet à une automatisation ou un LLM local de raisonner sur la maison entière à la fois, pas entité par entité",
          "Il s'agit d'un modèle émergent, pas d'une catégorie de produit établie — limitez vos attentes en conséquence",
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: "Ce que signifie « jumeau numérique » ici", anchor: 'what-it-means' },
      { label: "Comment cela s'appuie sur ce que vous avez déjà", anchor: 'builds-on-existing' },
      { label: "Briques Home Assistant intégrées", anchor: 'built-in-building-blocks' },
      { label: 'État actuel et historique', anchor: 'memory' },
      { label: 'Ce que cela permet', anchor: 'what-it-enables' },
      { label: 'Limites actuelles', anchor: 'limits' },
      { label: 'Questions fréquentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Un jumeau numérique de la maison est un modèle unifié et en temps réel des entités, capteurs et signaux dérivés d'une maison, qu'une automatisation ou un LLM local peut exploiter ensemble, construit sur les données Home Assistant existantes plutôt que sur un nouveau produit." },
      { type: 'plain-terms', content: "En ce moment, votre maison connectée dispose de dizaines d'informations séparées — la porte est-elle verrouillée, le salon est-il occupé, quelle est la température. Un jumeau numérique est l'idée de combiner tout cela en une seule image en temps réel de votre maison, afin qu'un assistant IA local puisse répondre à une question comme « est-ce que tout est normal en ce moment » en regardant l'ensemble du tableau d'un coup, plutôt que vous ou une automatisation ne vérifiiez chaque élément séparément." },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        items: [
          "Un jumeau numérique de la maison signifie un modèle combiné et en temps réel de chaque entité, capteur et signal dérivé de votre maison — pas un produit séparé",
          "Construit sur vos données d'entités Home Assistant existantes, plus toute fusion de capteurs (voir ce guide) déjà mise en place",
          "Permet à une automatisation ou un LLM local de raisonner sur la maison entière à la fois — par exemple « est-ce que quelque chose d'inhabituel se passe en ce moment » — plutôt que de vérifier les entités individuellement",
          "Il s'agit à ce jour d'un modèle émergent et conceptuel, pas d'une fonctionnalité établie et prête à l'emploi — gardez des attentes modestes et limitées à ce que vos propres données d'entités supportent",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: "Ce que signifie « jumeau numérique » ici",
        content:
          "**Emprunté aux concepts industriels de jumeau numérique (un modèle logiciel en temps réel d'un équipement physique), la version domestique désigne une représentation unique et interrogeable de l'état actuel de chaque entité plus des signaux dérivés comme une présence fusionnée — pas un modèle visuel 3D, qui est une idée différente et séparée.**",
        items: [
          "L'usage industriel de « jumeau numérique » implique souvent un modèle de simulation détaillé ; l'usage domestique évoqué ici est plus simple — un instantané combiné de l'état actuel, pas une simulation prédictive.",
          "Cette distinction compte : ne vous attendez pas à ce qu'un jumeau numérique de la maison simule ou prédise des états futurs comme pourrait le faire un jumeau numérique industriel — aujourd'hui, il s'agit réalistiquement d'un modèle d'agrégation d'état.",
          "La valeur réside dans la combinaison de l'état, pas dans sa visualisation — bien qu'une visualisation en tableau de bord soit une couche optionnelle raisonnable par-dessus.",
          "**Un jumeau numérique de la maison est une représentation unifiée et en temps réel de l'état de votre maison — combinant chaque entité, chaque relevé de capteur et chaque signal dérivé (comme une présence fusionnée) en un seul modèle qu'une automatisation ou un LLM local peut interroger et exploiter ensemble, plutôt que de vérifier chaque entité séparément.** Il s'agit d'un modèle émergent construit sur votre installation Home Assistant existante, pas d'un produit spécifique que vous achetez.",
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: "Comment cela s'appuie sur ce que vous avez déjà",
        content:
          "**Si vous avez déjà configuré Home Assistant avec une couverture d'entités raisonnablement complète et une certaine fusion de capteurs, vous disposez déjà de l'essentiel de la matière première pour un jumeau numérique basique — le principal ajout est un moyen d'interroger le tout ensemble.**",
        items: [
          'La machine à états de Home Assistant contient déjà l\'état actuel de chaque entité — le concept de jumeau consiste largement à agréger et interroger ces données ensemble, pas à créer de nouvelles données sources.',
          "La fusion de capteurs (voir ce guide) produit déjà une partie de la couche de « signal dérivé » — un relevé de présence fusionné est un exemple simple de signal combiné dans l'esprit d'un jumeau numérique.",
          "Un LLM local ayant accès à votre liste d'entités (voir le guide d'intégration Ollama) peut déjà répondre à un certain degré à des questions combinées — demander « est-ce que quelque chose est inhabituel » et le laisser vérifier plusieurs entités est une interaction basique dans l'esprit du jumeau numérique, même sans système de « jumeau » formellement construit.",
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "Les briques Home Assistant intégrées que vous pouvez utiliser dès aujourd'hui",
        content:
          '**L\'intégration officielle Serveur MCP de Home Assistant (introduite dans la version 2025.2) fournit déjà une partie de la tuyauterie. Elle comporte deux ensembles d\'outils IA intégrés : « Device control », qui lit et contrôle uniquement les entités que vous exposez aux assistants vocaux, et « Home Assistant », qui lit toutes les entités, les journaux et l\'historique et peut exécuter n\'importe quelle action (administrateurs uniquement).**',
        items: [
          'Avec les réglages par défaut, l\'URL principale (/api/mcp) propose tous les ensembles d\'outils et exige un compte administrateur. Un client connecté à cette adresse n\'est pas limité à votre liste d\'exposition Assist et peut modifier des choses. Les installations plus anciennes peuvent différer : vérifiez dans Paramètres > Système > IA. Les outils de Home Assistant ne demandent pas eux-mêmes de confirmation : laissez activées les demandes d\'approbation de votre client.',
          'Pour limiter un client aux entités exposées, connectez-le à l\'URL Device control (/api/mcp/assist). Il peut toujours contrôler ces appareils. Connectez le client avec un compte distinct sans droits d\'administrateur : l\'URL seule n\'est pas une limite d\'autorisation, et une connexion administrateur peut aussi utiliser les autres URL. Pour un accès en lecture seule, utilisez l\'URL principale avec « Expose all AI tools » désactivé, seul Device control sélectionné et « Read-only » activé. Pour que ce compte puisse utiliser l\'URL principale, désactivez aussi « Require an administrator account » dans Paramètres > Système > IA > « Configure » à côté de « Main URL ».',
          'Lorsqu\'une URL expose Device control, le serveur propose aussi homeassistant://assist/context-snapshot, un instantané en lecture seule de l\'état actuel de vos entités exposées — l\'équivalent officiel le plus proche de l\'état unifié décrit dans cet article.',
          'Vérifiez d\'abord les [entités exposées](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/) : par défaut, Assist reçoit automatiquement les nouvelles entités de types courants, dont les portes de garage et les capteurs de mouvement ou de présence. Les serrures et les centrales d\'alarme ne sont pas exposées automatiquement. Les capteurs d\'état de serrure, eux, le sont.',
          'Une application d\'IA hébergée dans le cloud exige que votre instance soit joignable depuis Internet, et ce qu\'elle lit est envoyé à ce fournisseur. Pour garder les données chez vous, exécutez le modèle d\'IA et le client sur votre propre réseau.',
          "[Documentation du serveur MCP de Home Assistant](https://www.home-assistant.io/integrations/mcp_server/) — la source des informations ci-dessus.",
        ],
      },
      memory: {
        id: 'memory',
        title: 'Ce que le jumeau retient : état actuel et historique',
        content:
          '**Un instantané de l\'état actuel ne peut pas vous dire ce qui a changé depuis votre départ. Il faut pour cela un historique, que Home Assistant enregistre à part des états actuels.**',
        items: [
          'Par défaut, le Recorder conserve l\'historique détaillé de vos entités pendant 10 jours, puis le purge.',
          'Les capteurs dont la classe d\'état est measurement, total ou total_increasing ont aussi des statistiques à long terme : des valeurs horaires qui ne sont pas purgées automatiquement.',
          'L\'instantané de contexte ne couvre que l\'état actuel. Le panneau Historique montre les valeurs passées, et l\'ensemble d\'outils « Home Assistant » peut lire les journaux et l\'historique. Son outil d\'historique renvoie des statistiques, pas les changements individuels comme l\'ouverture d\'une porte.',
          'L\'historique peut révéler quand des personnes étaient chez elles et quand des portes ont été ouvertes. Traitez-le comme une donnée sensible : excluez du Recorder les entités inutiles et protégez vos sauvegardes.',
          '[Documentation de l\'historique](https://www.home-assistant.io/integrations/history/) et [documentation du Recorder](https://www.home-assistant.io/integrations/recorder/) — les sources de cette section.',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: 'Ce que cela permet',
        content:
          "**L'avantage pratique est de répondre à des questions ou d'automatiser autour de questions concernant la maison entière — « est-ce que tout est normal », « qu'est-ce qui a changé depuis mon départ » — qui nécessitent de synthétiser de nombreuses entités ensemble, plutôt que de les vérifier une par une.** Les questions sur ce qui a changé nécessitent un historique enregistré, pas seulement l\'état actuel.",
        items: [
          "Une automatisation par LLM local avec une liste d'entités bien délimitée (voir le guide sur les petits modèles de langage pour les compromis de taille de modèle impliqués) peut répondre directement à ce type de questions de synthèse.",
          "Les automatisations de type anomalie (« préviens-moi si quelque chose est inhabituel ») deviennent plus praticables lorsque le modèle ou la logique d'automatisation dispose d'une vue combinée de l'état normal à comparer, plutôt que du seuil d'une seule entité isolée.",
          "Ceci s'ajoute aux automatisations spécifiques plutôt que de les remplacer — une requête dans l'esprit du jumeau numérique complète des automatisations ciblées plutôt que de les remplacer.",
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites actuelles',
        content:
          "**Il s'agit d'un modèle émergent, pas d'une catégorie de produit mature — attendez-vous à devoir le construire vous-même à partir des données Home Assistant existantes et d'une intégration LLM, plutôt qu'à trouver une fonctionnalité « jumeau numérique » aboutie et prête à l'emploi.**",
        items: [
          'Nous ne connaissons aucun produit établi qui fournisse le modèle d\'état combiné décrit ici. Cet article décrit un modèle d\'architecture que vous assemblez à partir d\'éléments existants (Home Assistant, fusion de capteurs, un LLM local), pas une référence produit spécifique.',
          "Le raisonnement de type « est-ce que quelque chose est inhabituel » dépend fortement de la manière dont le « normal » est bien défini pour votre maison spécifique, ce qui nécessite un certain réglage manuel plutôt que de fonctionner automatiquement dès la sortie de la boîte.",
          "Traitez les affirmations conceptuelles dans ce domaine avec prudence — la valeur aujourd'hui est réelle mais modeste : de meilleures requêtes combinées sur des données que vous possédez déjà, pas une capacité fondamentalement nouvelle.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Un jumeau numérique de la maison est-il un produit que je peux acheter ?', a: "Pas aujourd'hui en tant que produit établi et dédié — c'est un modèle d'architecture construit à partir de votre installation Home Assistant existante, de la fusion de capteurs et d'une intégration LLM locale." },
          { q: 'Ai-je besoin de la fusion de capteurs pour avoir un jumeau numérique ?', a: "Pas strictement, mais la fusion de capteurs (voir ce guide) fournit une partie de la couche de signal dérivé qui rend un modèle combiné plus utile que de simples états d'entités individuelles bruts." },
          { q: "Est-ce la même chose qu'une visualisation de plan 3D ?", a: 'Non — cet article couvre un concept de modèle de données (combiner l\'état en temps réel), pas une représentation visuelle/spatiale, qui est une idée différente et séparée, parfois également appelée « jumeau numérique ». Des applications proposées sous ce nom peuvent être des vues 3D : l\'application Homey [Digital Twin](https://homey.app/fr-fr/app/eu.paulkok.digitaltwin/), par exemple, affiche l\'état des appareils dans un modèle 3D de votre maison.' },
          { q: 'Un LLM local peut-il déjà faire une partie de cela sans système formel ?', a: "Oui — un LLM local ayant accès à votre liste d'entités peut déjà répondre directement à certaines questions combinées sur la maison entière, ce qui constitue une version basique du modèle décrit ici." },
          { q: 'Est-ce que cela vaut la peine à construire pour une maison connectée typique ?', a: "C'est plus pertinent pour des installations avancées avec de nombreuses entités et une fusion de capteurs déjà en place, où combiner les données manuellement serait fastidieux. Pour une installation plus petite, vérifier directement quelques entités peut être plus simple que de construire ce modèle." },
          { q: "Home Assistant propose-t-il un instantané d'état combiné intégré ?", a: 'En partie. Lorsqu\'une URL du serveur MCP de Home Assistant expose Device control, il propose un instantané de contexte en lecture seule de vos entités exposées. Il ne couvre que l\'état actuel, sans historique ni prédiction.' },
          { q: "Où se placent les garanties, les notices et l'historique de réparation de mes appareils ?", a: "Pas dans le jumeau : un jumeau reflète l'état en direct, alors que garanties, notices et historique de réparation forment un dossier durable par appareil. [Homaic](https://homaic.io), une application d'entretien de la maison, propose ce dossier. Son [intégration Home Assistant](https://github.com/homaic/ha-homaic) open source (Apache-2.0, dernier commit le 16 décembre 2026) envoie le nom, le fabricant, le modèle, le numéro de série, les versions et la pièce de chaque appareil à votre compte Homaic. Selon son README (vérifié le 29 décembre 2026), elle n'envoie ni identifiants ou noms d'entités, ni autres états, ni adresses MAC ; les piles faibles (15 % ou moins) et les filtres à changer (10 % ou moins) sont transmis comme tâches. Un compte Homaic est nécessaire et, d'après sa [politique de confidentialité](https://homaic.io/privacy) (version 0.12, vérifiée le 29 décembre 2026), le traitement par IA est activé par défaut et désactivable dans les réglages : vérifiez-le avant de vous connecter." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          "[La fusion de capteurs dans la maison connectée](/fr/smart-home/sensor-fusion-smart-home) — la couche de signal dérivé sur laquelle cela s'appuie",
          "[Faites fonctionner votre maison connectée avec un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide) — la couche de raisonnement sur l'état combiné",
          '[Connecter Ollama à Home Assistant : assistant IA local](/fr/smart-home/home-assistant-ollama-integration) — l\'intégration pour l\'accès aux entités',
          '[Petits modèles de langage pour le contrôle de la maison connectée](/fr/smart-home/local-small-language-models-smart-home) — les compromis de taille de modèle pour ce type de raisonnement',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Jumeau numérique de la maison avec Home Assistant (2026)',
      description: "Jumeau numérique de la maison expliqué : un modèle unifié et en temps réel de l'état de votre maison, que les automatisations et un LLM local peuvent exploiter, construit sur les données Home Assistant existantes.",
      url: 'https://www.promptquorum.com/fr/smart-home/home-digital-twin-explained',
      inLanguage: 'fr',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Jumeau numérique de la maison' }, { '@type': 'Thing', name: "Modèle d'état de la maison entière" }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: [
        { '@type': 'Question', name: 'Un jumeau numérique de la maison est-il un produit que je peux acheter ?', acceptedAnswer: { '@type': 'Answer', text: 'Pas aujourd\'hui en tant que produit établi et dédié — c\'est un modèle d\'architecture construit à partir de votre installation Home Assistant existante, de la fusion de capteurs et d\'une intégration LLM locale.' } },
        { '@type': 'Question', name: 'Ai-je besoin de la fusion de capteurs pour avoir un jumeau numérique ?', acceptedAnswer: { '@type': 'Answer', text: 'Pas strictement, mais la fusion de capteurs (voir ce guide) fournit une partie de la couche de signal dérivé qui rend un modèle combiné plus utile que de simples états d\'entités individuelles bruts.' } },
        { '@type': 'Question', name: 'Est-ce la même chose qu\'une visualisation de plan 3D ?', acceptedAnswer: { '@type': 'Answer', text: 'Non — cet article couvre un concept de modèle de données (combiner l\'état en temps réel), pas une représentation visuelle/spatiale, qui est une idée différente et séparée, parfois également appelée « jumeau numérique ». Des applications proposées sous ce nom peuvent être des vues 3D : l\'application Homey Digital Twin, par exemple, affiche l\'état des appareils dans un modèle 3D de votre maison.' } },
        { '@type': 'Question', name: 'Un LLM local peut-il déjà faire une partie de cela sans système formel ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui — un LLM local ayant accès à votre liste d\'entités peut déjà répondre directement à certaines questions combinées sur la maison entière, ce qui constitue une version basique du modèle décrit ici.' } },
        { '@type': 'Question', name: 'Est-ce que cela vaut la peine à construire pour une maison connectée typique ?', acceptedAnswer: { '@type': 'Answer', text: 'C\'est plus pertinent pour des installations avancées avec de nombreuses entités et une fusion de capteurs déjà en place, où combiner les données manuellement serait fastidieux. Pour une installation plus petite, vérifier directement quelques entités peut être plus simple que de construire ce modèle.' } },
        { '@type': 'Question', name: 'Home Assistant propose-t-il un instantané d\'état combiné intégré ?', acceptedAnswer: { '@type': 'Answer', text: 'En partie. Lorsqu\'une URL du serveur MCP de Home Assistant expose Device control, il propose un instantané de contexte en lecture seule de vos entités exposées. Il ne couvre que l\'état actuel, sans historique ni prédiction.' } },
        { '@type': 'Question', name: "Où se placent les garanties, les notices et l'historique de réparation de mes appareils ?", acceptedAnswer: { '@type': 'Answer', text: "Pas dans le jumeau : un jumeau reflète l'état en direct, alors que garanties, notices et historique de réparation forment un dossier durable par appareil. Homaic, une application d'entretien de la maison, propose ce dossier. Son intégration Home Assistant open source (Apache-2.0, dernier commit le 16 décembre 2026) envoie le nom, le fabricant, le modèle, le numéro de série, les versions et la pièce de chaque appareil à votre compte Homaic. Selon son README (vérifié le 29 décembre 2026), elle n'envoie ni identifiants ou noms d'entités, ni autres états, ni adresses MAC ; les piles faibles (15 % ou moins) et les filtres à changer (10 % ou moins) sont transmis comme tâches. Un compte Homaic est nécessaire et, d'après sa politique de confidentialité (version 0.12, vérifiée le 29 décembre 2026), le traitement par IA est activé par défaut et désactivable dans les réglages : vérifiez-le avant de vous connecter." } },
      ],
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-ja.webp',
    title: 'ホームデジタルツインとHome Assistant（2026年）',
    seoTitle: 'ホームデジタルツインとHome Assistant（2026年）',
    intro:
      'ホームデジタルツインとは、家のあらゆるデバイス、センサーの値、在室状況の信号をひとつの表現にまとめた、ライブで統一的な家の状態モデルであり、オートメーションやローカルLLMが各エンティティを個別に確認する代わりにまとめて推論できるようにするものです。これは既存のHome Assistantエンティティとセンサーフュージョンの上に構築される新興のパターンであり、確立された既製の製品カテゴリではありません — この記事では、今日現実的に実現可能なことと、まだ概念にとどまっていることの範囲を明確にします。',
    metaDescription:
      'ホームデジタルツインを解説：オートメーションやローカルLLMが推論に使える、既存のHome Assistantデータをもとにしたライブで統一的な家の状態モデル。',
    twitterDescription:
      '「ホームデジタルツイン」がスマートホームにとって何を意味するか：既存のHome Assistantエンティティとセンサーフュージョンをもとにした統一的なライブ状態モデル。',
    readTime: '読了時間7分',
    educationalLevel: 'Advanced',
    audience: 'より高度なホーム全体のオートメーション推論に関心がある上級Home Assistantユーザー',
    primaryTerm: 'スマートホーム デジタルツイン',
    targetKeywords: [
      'スマートホーム デジタルツイン',
      'デジタルツイン ホームオートメーション',
      '統一 家 状態モデル',
      'home assistant ホーム全体推論',
      'llm 家 状態モデル',
    ],
    leadAnswerBlock:
      '**ホームデジタルツインは、エンティティ、センサー値、派生信号をまとめ、自動化やローカルLLMが一括で参照できる家のライブな状態モデルです。**購入する製品ではなく、Home Assistant上に組み立てる、まだ新興のパターンです。',
    quickAnswerTop: {
      ja: {
        question: 'スマートホームのデジタルツインとは何ですか？',
        answer:
          'この文脈でのデジタルツインとは、家の状態をライブで統合的にまとめたモデルのことです — あらゆるデバイス、センサー、そして（統合された在室状況の値のような）派生信号がまとめて表現され、オートメーションやLLMが個々のエンティティを一つずつ確認するのではなく、家全体について一度に推論できるようになります。今日の時点では、これは既製の確立された製品ではなく、Home Assistantの既存のエンティティデータ（と設定済みのセンサーフュージョン）の上に構築するパターンとして理解するのが最も適切です — 自分自身のエンティティデータが実際にサポートできる範囲に期待を絞ってください。',
        bullets: [
          '家の状態をライブで統一的にまとめたモデルであり、購入する単一の新しいデバイスやアプリではない',
          '既存のHome Assistantエンティティと、すでに導入済みのセンサーフュージョンの上に構築される',
          'オートメーションやローカルLLMがエンティティごとではなく家全体について一度に推論できるようにする',
          'これは新興のパターンであり、確立された製品カテゴリではない — それに応じて期待を絞る',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要約', anchor: 'tldr' },
      { label: 'ここでの「デジタルツイン」の意味', anchor: 'what-it-means' },
      { label: 'すでに持っているものの上にどう構築するか', anchor: 'builds-on-existing' },
      { label: "Home Assistant の組み込み機能", anchor: 'built-in-building-blocks' },
      { label: '現在の状態と履歴', anchor: 'memory' },
      { label: 'これによって何ができるか', anchor: 'what-it-enables' },
      { label: '現時点での限界', anchor: 'limits' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ホームデジタルツインとは、オートメーションやローカルLLMがまとめて推論できるように、家のエンティティ、センサー、派生信号をライブで統一的にまとめたモデルであり、新しい製品ではなく既存のHome Assistantデータの上に構築されます。' },
      { type: 'plain-terms', content: '今、あなたのスマートホームには何十もの個別の情報がバラバラに存在しています — ドアは施錠されているか、リビングには人がいるか、温度はどうか。デジタルツインとは、それらすべてを家のライブな一枚の全体像にまとめるという発想で、ローカルAIアシスタントが「今すべて正常か」といった質問に対し、あなたやオートメーションが一つひとつ個別に確認する代わりに、全体像を一度に見て答えられるようにするものです。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        items: [
          'ホームデジタルツインとは、家のあらゆるエンティティ、センサー、派生信号をライブでまとめたモデルを意味し、別個の製品ではない',
          '既存のHome Assistantエンティティデータと、すでに設定済みのセンサーフュージョン（そのガイドを参照）の上に構築される',
          'オートメーションやローカルLLMが個々のエンティティを確認する代わりに、「今何か異常はないか」のように家全体について一度に推論できるようにする',
          '執筆時点では新興の概念的なパターンであり、確立された既製の機能ではない — 期待は控えめに、自分自身のエンティティデータがサポートする範囲に限定する',
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'ここでの「デジタルツイン」の意味',
        content:
          '**産業用のデジタルツインの概念（物理設備のライブなソフトウェアモデル）から借用したもので、家庭版では、あらゆるエンティティの現在状態と、統合された在室状況のような派生信号を、単一の問い合わせ可能な表現としてまとめることを意味します — 3Dの視覚モデルとは異なる、別個の考え方です。**',
        items: [
          '産業用の「デジタルツイン」という言葉は、多くの場合、詳細なシミュレーションモデルを意味します。ここで扱うスマートホーム版はもっとシンプルで、組み合わせた現在状態のスナップショットであり、予測シミュレーションではありません。',
          'この区別は重要です：産業用デジタルツインのように将来の状態をシミュレーションしたり予測したりすることをホームデジタルツインに期待しないでください — 今日現実的には、状態を集約するパターンです。',
          '価値は状態を組み合わせることにあり、それを可視化することにあるわけではありません — もっとも、ダッシュボードでの可視化はその上に載せる妥当なオプションのレイヤーです。',
          '**ホームデジタルツインとは、家の状態をライブで統一的に表現したもの — あらゆるエンティティ、センサーの値、そして（統合された在室状況のような）派生信号をひとつのモデルにまとめ、オートメーションやローカルLLMが各エンティティを個別に確認する代わりに、まとめて問い合わせ、推論できるようにするものです。** これは既存のHome Assistantの設定の上に構築される新興のパターンであり、購入する特定の製品ではありません。',
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: 'すでに持っているものの上にどう構築するか',
        content:
          '**すでにHome Assistantをある程度網羅的なエンティティカバレッジとある程度のセンサーフュージョンで構築しているなら、基本的なデジタルツインのための原材料の大部分をすでに持っています — 主に必要なのは、それらをまとめて問い合わせる方法です。**',
        items: [
          'Home Assistantのステートマシンは、すでにすべてのエンティティの現在の状態を保持しています — ツインの概念は、その大部分がこのデータを集約してまとめて問い合わせることであり、新しい元データを作り出すことではありません。',
          'センサーフュージョン（そのガイドを参照）はすでに「派生信号」層の一部を生み出しています — 統合された在室状況の値は、デジタルツイン的な組み合わせ信号のシンプルな例です。',
          'あなたのエンティティ一覧にアクセスできるローカルLLM（Ollama統合ガイドを参照）は、ある程度すでに組み合わせた質問に答えられます — 「何か異常はないか」と尋ね、複数のエンティティを確認させることは、正式な「ツイン」システムを構築していなくても、基本的なデジタルツイン的なやり取りです。',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "今日から使える Home Assistant の組み込み機能",
        content:
          '**Home Assistant公式のMCPサーバー統合（2025.2で導入）は、すでに仕組みの一部を提供しています。組み込みのAIツールセットは2つあります。「Device control」は音声アシスタントに公開したエンティティだけを読み取り・操作し、「Home Assistant」はすべてのエンティティ、ログ、履歴を読み取り、あらゆる操作を実行できます（管理者のみ）。**',
        items: [
          '既定の設定では、メインURL（/api/mcp）はすべてのツールセットを提供し、管理者アカウントを必要とします。そこに接続したクライアントはAssistの公開リストに制限されず、変更操作もできます。以前から導入している環境では異なる場合があるため、設定 > システム > AI で確認してください。Home Assistantのツール自体は確認を求めないため、クライアント側の承認確認はオンのままにしてください。',
          'クライアントを公開済みエンティティに限定するには、Device controlのURL（/api/mcp/assist）に接続します。この場合も公開した機器は操作できます。クライアントは管理者権限のない専用アカウントでサインインさせてください。URLだけでは権限の境界にならず、管理者としてサインインすると他のURLも利用できます。読み取り専用にするには、メインURLで「Expose all AI tools」をオフにし、Device controlだけを選び、「Read-only」をオンにします。そのアカウントでメインURLを使うには、設定 > システム > AI で「Main URL」の横にある「Configure」を開き、「Require an administrator account」もオフにします。',
          'URLがDevice controlを公開している場合、サーバーは homeassistant://assist/context-snapshot も提供します。これは公開済みエンティティの現在の状態をまとめた読み取り専用のスナップショットで、本記事が説明する統合された状態に最も近い公式の仕組みです。',
          '最初に[公開済みエンティティ](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)を確認してください。既定では、一般的な種類の新しいエンティティはAssistに自動で公開され、ガレージドアや動体・在室センサーも含まれます。錠やアラームパネルは自動では公開されません。ただし、錠の状態を示すセンサーは自動で公開されます。',
          'クラウドで提供されるAIアプリを使うにはインスタンスをインターネットから到達可能にする必要があり、読み取った内容はその事業者に送られます。データを自宅に留めるには、AIモデルとクライアントを自分のネットワーク内で実行してください。',
          "[Home Assistant MCP サーバーのドキュメント](https://www.home-assistant.io/integrations/mcp_server/) — 上記の内容の出典です。",
        ],
      },
      memory: {
        id: 'memory',
        title: 'ツインが覚えていること：現在の状態と履歴',
        content:
          '**現在の状態のスナップショットでは、外出してから何が変わったかは分かりません。それには履歴が必要で、Home Assistantは現在の状態とは別に記録します。**',
        items: [
          '既定では、Recorderはエンティティの詳細な履歴を10日間保持し、その後削除します。',
          '状態クラスが measurement、total、total_increasing のセンサーには長期統計もあります。1時間ごとの値で、自動では削除されません。',
          'コンテキストスナップショットの対象は現在の状態のみです。過去の値は履歴パネルで確認でき、「Home Assistant」ツールセットはログと履歴を読み取れます。ただし、その履歴ツールが返すのは統計であり、ドアの開閉のような個々の変化ではありません。',
          '履歴からは在宅していた時間やドアが開いた時間が分かるため、機密情報として扱ってください。不要なエンティティはRecorderの対象から外し、バックアップを保護します。',
          '[履歴のドキュメント](https://www.home-assistant.io/integrations/history/)と[Recorderのドキュメント](https://www.home-assistant.io/integrations/recorder/) — このセクションの出典です。',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: 'これによって何ができるか',
        content:
          '**実用的なメリットは、「すべて正常か」「外出してから何が変わったか」といった、多数のエンティティを一つずつ確認するのではなくまとめて統合する必要がある家全体に関する質問に答えたり、それを中心に自動化したりできることです。**何が変わったかという質問には、現在の状態だけでなく保存された履歴が必要です。',
        items: [
          '適切に範囲を絞ったエンティティ一覧を持つローカルLLMオートメーション（関連するモデルサイズのトレードオフについては小規模言語モデルのガイドを参照）は、このような統合質問に直接答えられます。',
          '「何か異常があれば通知して」のような異常検知型のオートメーションは、モデルやオートメーションのロジックが、孤立したひとつのエンティティのしきい値ではなく、比較対象となる正常状態のまとまった見方を持っているときに、より扱いやすくなります。',
          'これは特定のオートメーションを置き換えるものではなく、それに追加されるものです — デジタルツイン的な問い合わせは、狙いを定めたオートメーションを置き換えるのではなく補完します。',
        ],
      },
      limits: {
        id: 'limits',
        title: '現時点での限界',
        content:
          '**これは新興のパターンであり、成熟した製品カテゴリではありません — 洗練された既製の「デジタルツイン」機能を見つけるのではなく、既存のHome AssistantデータとLLMの統合から自分で構築することを想定してください。**',
        items: [
          'ここで説明する統合状態モデルを提供する確立された製品は、確認できていません。この記事は特定の製品名ではなく、既存の要素（Home Assistant、センサーフュージョン、ローカルLLM）から組み立てるアーキテクチャパターンを説明しています。',
          '「何か異常はないか」というスタイルの推論は、あなたの特定の家にとって「正常」がどれだけ明確に定義されているかに大きく依存し、既製で自動的に動作するのではなく、ある程度の手動調整が必要です。',
          'この分野の概念的な主張は慎重に扱ってください — 今日の価値は現実的ですが控えめです：すでに持っているデータに対するより良い統合クエリであり、根本的に新しい能力ではありません。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'ホームデジタルツインは購入できる製品ですか？', a: '今日の時点では確立された専用の製品としては存在しません — 既存のHome Assistantの設定、センサーフュージョン、ローカルLLM統合から構築するアーキテクチャパターンです。' },
          { q: 'デジタルツインを持つにはセンサーフュージョンが必要ですか？', a: '厳密には必須ではありませんが、センサーフュージョン（そのガイドを参照）は、個々のエンティティの生の状態だけよりも組み合わせたモデルを有用にする派生信号層の一部を提供します。' },
          { q: 'これは3Dの間取り可視化と同じですか？', a: 'いいえ — この記事はデータモデルの概念（ライブ状態の組み合わせ）を扱っており、視覚的・空間的な表現（時に「デジタルツイン」とも呼ばれる別個の異なる考え方）ではありません。この名前で提供されるアプリが3D表示の場合もあります。たとえばHomeyアプリの[Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/)は、家の3Dモデル上に機器の状態を表示します。' },
          { q: 'ローカルLLMは正式なシステムなしですでにこの一部をできますか？', a: 'はい — あなたのエンティティ一覧にアクセスできるローカルLLMは、すでにいくつかの統合的な家全体の質問に直接答えられます。これはここで説明したパターンの基本版です。' },
          { q: '典型的なスマートホームにとって構築する価値はありますか？', a: '多数のエンティティと既存のセンサーフュージョンを持つ高度な設定でより関連性が高く、そこでは手動でデータを組み合わせるのが面倒になります。より小規模な設定では、いくつかのエンティティを直接確認する方が、このパターンを構築するより簡単な場合があります。' },
          { q: "Home Assistant には状態をまとめて取得できる組み込みのスナップショットがありますか？", a: '一部あります。Home AssistantのMCPサーバーのURLがDevice controlを公開している場合、公開済みエンティティの読み取り専用コンテキストスナップショットが提供されます。対象は現在の状態のみで、履歴や予測は含まれません。' },
          { q: 'Home Assistantで自宅の間取り図に機器を表示するには？', a: '間取り表示は、同じエンティティの上に載せる「見た目」の層です。追加ソフトなしなら、標準の[Picture elementsカード](https://www.home-assistant.io/dashboards/picture-elements/)で、間取り図などの画像の上に座標を指定してアイコン、文字、ボタンを配置できます。コミュニティ製では、SVG図面の要素にエンティティを割り当てる[ha-floorplan](https://github.com/ExperienceLovelace/ha-floorplan)や、部屋を描いて3Dで表示する[NextFloor](https://github.com/therealMRBK/NextFloor)と[Diorama](https://github.com/CarlesRojas/ha-diorama)があります。GitHub上の最終更新日（2026年12月19日確認）は、NextFloorが2026年12月16日、Dioramaが2026年12月2日、ha-floorplanが2026年9月13日（3か月以上前）です。この3つは第三者製のため、導入前に各プロジェクトの説明を確認してください。' },
          { q: "機器の保証書、取扱説明書、修理履歴はどこに置けばよいですか？", a: "デジタルツインには置きません。デジタルツインはリアルタイムの状態を表すもので、保証書・取扱説明書・修理履歴は機器ごとの長期的な記録です。住まいのメンテナンスアプリ[Homaic](https://homaic.io)は、そうした記録を提供しています。オープンソースの[Home Assistant連携](https://github.com/homaic/ha-homaic)（Apache-2.0、最終コミットは2026年12月16日）は、各機器の名前、メーカー、型番、シリアル番号、バージョン、エリアをHomaicのアカウントに送信します。READMEによると（2026年12月29日確認）、エンティティIDや名前、その他の状態、MACアドレスは送信されず、電池残量低下（15%以下）とフィルター交換時期（10%以下）はタスクとして送られます。利用にはHomaicのアカウントが必要です。[プライバシーポリシー](https://homaic.io/privacy)（バージョン0.12、2026年12月29日確認）では、AI処理は初期設定で有効で、設定でオフにできるとされています。接続前に確認してください。" },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[スマートホームにおけるセンサーフュージョン](/ja/smart-home/sensor-fusion-smart-home) — これが基盤とする派生信号層',
          '[スマートホームをローカルLLMで動かす](/ja/smart-home/local-llm-smart-home-complete-guide) — 組み合わせた状態の上での推論層',
          '[OllamaとHome Assistantを接続：ローカルAIアシスタント](/ja/smart-home/home-assistant-ollama-integration) — エンティティアクセスの統合',
          '[スマートホーム制御のための小規模言語モデル](/ja/smart-home/local-small-language-models-smart-home) — この種の推論におけるモデルサイズのトレードオフ',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ホームデジタルツインとHome Assistant（2026年）',
      description: 'ホームデジタルツインを解説：オートメーションやローカルLLMが推論に使える、既存のHome Assistantデータをもとにしたライブで統一的な家の状態モデル。',
      url: 'https://www.promptquorum.com/ja/smart-home/home-digital-twin-explained',
      inLanguage: 'ja',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'ホームデジタルツイン' }, { '@type': 'Thing', name: 'ホーム全体の状態モデル' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ja',
      mainEntity: [
        { '@type': 'Question', name: 'ホームデジタルツインは購入できる製品ですか？', acceptedAnswer: { '@type': 'Answer', text: '今日の時点では確立された専用の製品としては存在しません — 既存のHome Assistantの設定、センサーフュージョン、ローカルLLM統合から構築するアーキテクチャパターンです。' } },
        { '@type': 'Question', name: 'デジタルツインを持つにはセンサーフュージョンが必要ですか？', acceptedAnswer: { '@type': 'Answer', text: '厳密には必須ではありませんが、センサーフュージョン（そのガイドを参照）は、個々のエンティティの生の状態だけよりも組み合わせたモデルを有用にする派生信号層の一部を提供します。' } },
        { '@type': 'Question', name: 'これは3Dの間取り可視化と同じですか？', acceptedAnswer: { '@type': 'Answer', text: 'いいえ — この記事はデータモデルの概念（ライブ状態の組み合わせ）を扱っており、視覚的・空間的な表現（時に「デジタルツイン」とも呼ばれる別個の異なる考え方）ではありません。この名前で提供されるアプリが3D表示の場合もあります。たとえばHomeyアプリのDigital Twinは、家の3Dモデル上に機器の状態を表示します。' } },
        { '@type': 'Question', name: 'ローカルLLMは正式なシステムなしですでにこの一部をできますか？', acceptedAnswer: { '@type': 'Answer', text: 'はい — あなたのエンティティ一覧にアクセスできるローカルLLMは、すでにいくつかの統合的な家全体の質問に直接答えられます。これはここで説明したパターンの基本版です。' } },
        { '@type': 'Question', name: '典型的なスマートホームにとって構築する価値はありますか？', acceptedAnswer: { '@type': 'Answer', text: '多数のエンティティと既存のセンサーフュージョンを持つ高度な設定でより関連性が高く、そこでは手動でデータを組み合わせるのが面倒になります。より小規模な設定では、いくつかのエンティティを直接確認する方が、このパターンを構築するより簡単な場合があります。' } },
        { '@type': 'Question', name: 'Home Assistant には状態をまとめて取得できる組み込みのスナップショットがありますか？', acceptedAnswer: { '@type': 'Answer', text: '一部あります。Home AssistantのMCPサーバーのURLがDevice controlを公開している場合、公開済みエンティティの読み取り専用コンテキストスナップショットが提供されます。対象は現在の状態のみで、履歴や予測は含まれません。' } },
        { '@type': 'Question', name: 'Home Assistantで自宅の間取り図に機器を表示するには？', acceptedAnswer: { '@type': 'Answer', text: '間取り表示は、同じエンティティの上に載せる「見た目」の層です。追加ソフトなしなら、標準のPicture elementsカードで、間取り図などの画像の上に座標を指定してアイコン、文字、ボタンを配置できます。コミュニティ製では、SVG図面の要素にエンティティを割り当てるha-floorplanや、部屋を描いて3Dで表示するNextFloorとDioramaがあります。GitHub上の最終更新日（2026年12月19日確認）は、NextFloorが2026年12月16日、Dioramaが2026年12月2日、ha-floorplanが2026年9月13日（3か月以上前）です。この3つは第三者製のため、導入前に各プロジェクトの説明を確認してください。' } },
        { '@type': 'Question', name: "機器の保証書、取扱説明書、修理履歴はどこに置けばよいですか？", acceptedAnswer: { '@type': 'Answer', text: "デジタルツインには置きません。デジタルツインはリアルタイムの状態を表すもので、保証書・取扱説明書・修理履歴は機器ごとの長期的な記録です。住まいのメンテナンスアプリHomaicは、そうした記録を提供しています。オープンソースのHome Assistant連携（Apache-2.0、最終コミットは2026年12月16日）は、各機器の名前、メーカー、型番、シリアル番号、バージョン、エリアをHomaicのアカウントに送信します。READMEによると（2026年12月29日確認）、エンティティIDや名前、その他の状態、MACアドレスは送信されず、電池残量低下（15%以下）とフィルター交換時期（10%以下）はタスクとして送られます。利用にはHomaicのアカウントが必要です。プライバシーポリシー（バージョン0.12、2026年12月29日確認）では、AI処理は初期設定で有効で、設定でオフにできるとされています。接続前に確認してください。" } },
      ],
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-zh.webp',
    title: '家庭数字孪生：Home Assistant能做什么（2026年）',
    seoTitle: '家庭数字孪生：Home Assistant能做什么（2026年）',
    intro:
      '家庭数字孪生是你家中状态的实时统一模型——将每个设备、每个传感器读数和每个占用信号合并为单一表示，供自动化或本地LLM整体推理，而不是逐个检查每个实体。这是一种建立在现有Home Assistant实体和传感器融合之上的新兴模式，而不是一个成熟的现成产品类别——本文界定了今天实际可实现的内容，以及哪些仍停留在概念阶段。',
    metaDescription:
      '家庭数字孪生是一个实时的全屋状态模型。本文说明Home Assistant目前已经提供哪些基础功能、它的局限在哪里，以及接入AI客户端之前应当先限制哪些访问权限。',
    twitterDescription:
      '"家庭数字孪生"对智能家居意味着什么：一个基于现有Home Assistant实体和传感器融合构建的统一实时状态模型。',
    readTime: '阅读时间7分钟',
    educationalLevel: 'Advanced',
    audience: '对更高级的全屋自动化推理感兴趣的高级Home Assistant用户',
    primaryTerm: '智能家居数字孪生',
    targetKeywords: [
      '智能家居数字孪生',
      '数字孪生家庭自动化',
      '统一家庭状态模型',
      'home assistant 全屋推理',
      'llm 家庭状态模型',
    ],
    leadAnswerBlock:
      '**家庭数字孪生是一个实时合并的全屋状态模型：实体、传感器读数和衍生信号可由自动化或本地LLM一起查询。**它是在Home Assistant之上搭建的新兴模式，而不是可以购买的产品。',
    quickAnswerTop: {
      zh: {
        question: '什么是智能家居数字孪生？',
        answer:
          '在此语境中，数字孪生是你家中状态的实时组合模型——每个设备、传感器和衍生信号（例如融合后的占用读数）被一起表示出来，使自动化或LLM能够一次性对整个家进行推理，而不是逐个检查单独的实体。目前，最好将其理解为一种建立在Home Assistant现有实体数据（以及你已设置的任何传感器融合）之上的模式，而不是一个成熟的现成产品——请把期望限定在你自己的实体数据实际能支持的范围内。',
        bullets: [
          '家庭状态的统一实时模型——而不是你购买的某个新设备或应用',
          '建立在现有的Home Assistant实体以及已有的任何传感器融合之上',
          '让自动化或本地LLM能够一次性对整个家进行推理，而不是逐个实体地推理',
          '这是一种新兴模式，而不是成熟的产品类别——请相应地限定期望',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: '这里的"数字孪生"是什么意思', anchor: 'what-it-means' },
      { label: '这如何建立在你已有的基础之上', anchor: 'builds-on-existing' },
      { label: "Home Assistant 内置组件", anchor: 'built-in-building-blocks' },
      { label: '当前状态与历史记录', anchor: 'memory' },
      { label: '这能实现什么', anchor: 'what-it-enables' },
      { label: '当前的局限', anchor: 'limits' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '家庭数字孪生是一个家庭实体、传感器和衍生信号的实时统一模型，供自动化或本地LLM共同推理，建立在现有的Home Assistant数据之上，而不是一个新产品。' },
      { type: 'plain-terms', content: '现在，你的智能家居有数十条分散的独立信息——门锁了吗，客厅有人吗，温度是多少。数字孪生的理念是把所有这些整合成你家的一幅实时全景图，这样本地AI助手就能通过一次性查看整幅图景来回答"现在一切正常吗"这样的问题，而不是由你或某个自动化逐一检查每一项。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        items: [
          '家庭数字孪生意味着你家中每个实体、传感器和衍生信号的实时组合模型——而不是一个独立的产品',
          '建立在你现有的Home Assistant实体数据之上，加上你已经设置好的任何传感器融合（参见该指南）',
          '让自动化或本地LLM能够一次性对整个家进行推理——例如"现在有什么异常吗"——而不是逐个检查实体',
          '截至本文撰写时，这是一种新兴的概念性模式，而不是成熟的现成功能——请保持适度的期望，并将其限定在你自己的实体数据所能支持的范围内',
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: '这里的"数字孪生"是什么意思',
        content:
          '**借用自工业数字孪生的概念（物理设备的实时软件模型），家庭版本指的是每个实体当前状态加上衍生信号（如融合后的占用状态）的单一、可查询的表示——而不是3D可视化模型，后者是一个不同的、独立的概念。**',
        items: [
          '"数字孪生"在工业领域的用法通常意味着详细的仿真模型；这里讨论的家庭智能家居用法更简单——是一个组合的当前状态快照，而不是预测性仿真。',
          '这个区别很重要：不要期望家庭数字孪生像工业数字孪生那样模拟或预测未来状态——目前，它实际上是一种状态聚合模式。',
          '价值在于组合状态本身，而不在于将其可视化——尽管仪表盘可视化是其上一个合理的可选层。',
          '**家庭数字孪生是你家中状态的实时统一表示——将每个实体、每个传感器读数以及每个衍生信号（例如融合后的占用状态）合并为一个模型，供自动化或本地LLM共同查询和推理，而不是逐个检查每个实体。**这是一种建立在你现有Home Assistant配置之上的新兴模式，而不是你购买的某个具体产品。',
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: '这如何建立在你已有的基础之上',
        content:
          '**如果你已经搭建了Home Assistant，具备相当完整的实体覆盖和一些传感器融合，那么你已经拥有构建基础数字孪生所需的大部分原材料——主要需要补充的是一种能将它们一起查询的方式。**',
        items: [
          'Home Assistant的状态机已经保存着每个实体的当前状态——数字孪生的概念很大程度上是关于聚合并一起查询这些数据，而不是创建新的源数据。',
          '传感器融合（参见该指南）已经产生了部分"衍生信号"层——融合后的占用读数就是数字孪生风格组合信号的一个简单例子。',
          '一个能够访问你实体列表的本地LLM（参见Ollama集成指南）在一定程度上已经能够回答组合问题——询问"有什么异常吗"并让它检查多个实体，就是一种基础的数字孪生风格交互，即使没有构建正式的"孪生"系统。',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "现在就能用上的 Home Assistant 内置组件",
        content:
          '**Home Assistant官方的MCP服务器集成（2025.2版本引入）已经提供了部分底层能力。它有两个内置的AI工具集：“Device control”只能读取和控制你向语音助手开放的实体；“Home Assistant”可以读取所有实体、日志和历史记录，并能执行任何操作（仅限管理员）。**',
        items: [
          '在默认设置下，主URL（/api/mcp）提供所有工具集，并要求使用管理员账户。连接到该地址的客户端不受Assist开放列表限制，而且可以做出更改。较早安装的系统可能不同，请在 设置 > 系统 > AI 中核对。Home Assistant的工具本身不会要求确认，请保持客户端的授权提示开启。',
          '若要把客户端限制在已开放的实体上，请连接Device control的URL（/api/mcp/assist）。它仍然可以控制这些设备。请让客户端使用单独的非管理员账户登录：仅靠URL并不构成权限边界，以管理员身份登录还可以使用其他URL。若只需只读访问，请在主URL上关闭“Expose all AI tools”，只选择Device control，并开启“Read-only”。若要让该账户使用主URL，还需在 设置 > 系统 > AI 中点击“Main URL”旁的“Configure”，并关闭“Require an administrator account”。',
          '当某个URL开放Device control时，服务器还会提供 homeassistant://assist/context-snapshot，即已开放实体当前状态的只读快照——也是与本文所述统一状态最接近的官方机制。',
          '请先检查[已开放的实体](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)：默认情况下，常见类型的新实体会自动向Assist开放，其中包括车库门以及运动或存在传感器。门锁和报警面板不会自动开放。但门锁状态传感器会自动开放。',
          '云端托管的AI应用需要你的实例可从互联网访问，它读取的内容会发送给该服务商。要让数据留在家中，请在自己的网络内运行AI模型和客户端。',
          "[Home Assistant MCP 服务器文档](https://www.home-assistant.io/integrations/mcp_server/)——以上细节的来源。",
        ],
      },
      memory: {
        id: 'memory',
        title: '数字孪生记得什么：当前状态与历史记录',
        content:
          '**当前状态的快照无法告诉你离开后发生了什么变化。这需要历史记录，而Home Assistant将其与当前状态分开记录。**',
        items: [
          '默认情况下，Recorder会保留实体的详细历史记录10天，之后清除。',
          '状态类别为 measurement、total 或 total_increasing 的传感器还有长期统计：按小时保存的数值，不会自动清除。',
          '上下文快照只涵盖当前状态。过去的数值可在历史面板中查看，“Home Assistant”工具集可以读取日志和历史记录。但其历史工具返回的是统计数据，而不是开门这类单次变化。',
          '历史记录可能显示家中何时有人、门何时被打开，因此应视为敏感信息：在Recorder中排除不需要的实体，并保护好备份。',
          '[历史记录文档](https://www.home-assistant.io/integrations/history/)和[Recorder文档](https://www.home-assistant.io/integrations/recorder/)——本节的来源。',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: '这能实现什么',
        content:
          '**实际的好处在于回答或围绕全屋级别的问题进行自动化——"一切正常吗""我离开后有什么变化"——这些问题需要综合多个实体一起分析，而不是逐个检查。**关于发生了什么变化的问题需要已保存的历史记录，而不仅是当前状态。',
        items: [
          '一个具有精心限定的实体列表的本地LLM自动化（有关涉及的模型规模权衡，请参见小型语言模型指南）可以直接回答此类综合性问题。',
          '当模型或自动化逻辑拥有可供比较的正常状态组合视图，而不是单个孤立实体的阈值时，"如果有异常就通知我"这类异常检测型自动化会变得更加可行。',
          '这是对特定自动化的补充，而不是取代——数字孪生风格的查询补充而非取代有针对性的自动化。',
        ],
      },
      limits: {
        id: 'limits',
        title: '当前的局限',
        content:
          '**这是一种新兴模式，而不是成熟的产品类别——预计你需要自己从现有的Home Assistant数据和LLM集成中构建它，而不是找到一个成熟的现成"数字孪生"功能。**',
        items: [
          '据我们所知，目前没有成熟的产品能提供本文所述的合并状态模型。本文描述的是一种由现有组件（Home Assistant、传感器融合、本地LLM）组装而成的架构模式，而不是某个具体的产品型号。',
          '"有什么异常吗"这类推理在很大程度上取决于你特定家庭的"正常"定义得有多清晰，这需要一定的手动调优，而不是开箱即用地自动运作。',
          '对这一领域的概念性说法要谨慎对待——今天的价值是真实但有限的：对你已经拥有的数据进行更好的组合查询，而不是一种从根本上全新的能力。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '家庭数字孪生是我可以购买的产品吗？', a: '目前还不是一个成熟的、专门的产品——它是一种基于你现有的Home Assistant配置、传感器融合和本地LLM集成构建的架构模式。' },
          { q: '拥有数字孪生需要传感器融合吗？', a: '严格来说不是必需的，但传感器融合（参见该指南）提供了部分衍生信号层，使组合模型比单纯的原始单个实体状态更有用。' },
          { q: '这和3D平面图可视化是一回事吗？', a: '不是——本文讨论的是一个数据模型概念（组合实时状态），而不是视觉/空间表示，后者是一个有时也被称为"数字孪生"的、不同的独立概念。以这个名称提供的应用也可能只是3D视图：例如Homey应用[Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/)会在房屋的3D模型中显示设备状态。' },
          { q: '本地LLM在没有正式系统的情况下已经能做到一部分这样的事吗？', a: '是的——一个能够访问你实体列表的本地LLM已经可以直接回答一些组合性的全屋问题，这是这里所描述模式的一个基础版本。' },
          { q: '对于典型的智能家居来说，构建这个值得吗？', a: '对于拥有大量实体和现有传感器融合的高级配置来说更有意义，在这种情况下手动组合数据会很繁琐。对于较小的配置，直接检查几个实体可能比构建这种模式更简单。' },
          { q: "Home Assistant 有内置的合并状态快照吗？", a: '部分有。当Home Assistant MCP服务器的某个URL开放Device control时，它会提供已开放实体的只读上下文快照。它只涵盖当前状态，没有历史记录或预测。' },
          { q: "设备的保修、说明书和维修记录应该放在哪里？", a: "不放在数字孪生里：数字孪生反映的是实时状态，而保修、说明书和维修记录是每台设备的长期档案。家居维护应用 [Homaic](https://homaic.io) 提供这样的档案。它的开源 [Home Assistant 集成](https://github.com/homaic/ha-homaic)（Apache-2.0，最近一次提交于 2026 年 12 月 16 日）会把每台设备的名称、制造商、型号、序列号、版本和区域发送到你的 Homaic 账户。根据其 README（2026 年 12 月 29 日核查），它不会发送实体 ID 或名称、其他状态和 MAC 地址；电池电量低（15% 或以下）和滤网到期（10% 或以下）会作为任务发送。使用需要 Homaic 账户，而且根据其[隐私政策](https://homaic.io/privacy)（0.12 版，2026 年 12 月 29 日核查），AI 处理默认开启，可在设置中关闭，连接前请先确认。" },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[智能家居中的传感器融合](/zh/smart-home/sensor-fusion-smart-home) — 本文所依赖的衍生信号层',
          '[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide) — 组合状态之上的推理层',
          '[将Ollama连接到Home Assistant：本地AI助手](/zh/smart-home/home-assistant-ollama-integration) — 实体访问集成',
          '[用于智能家居控制的小型语言模型](/zh/smart-home/local-small-language-models-smart-home) — 这类推理的模型规模权衡',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '家庭数字孪生：Home Assistant能做什么（2026年）',
      description: '家庭数字孪生详解：一个实时统一的家庭状态模型，自动化和本地LLM可以据此推理，建立在现有的Home Assistant数据之上。',
      url: 'https://www.promptquorum.com/zh/smart-home/home-digital-twin-explained',
      inLanguage: 'zh',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: '家庭数字孪生' }, { '@type': 'Thing', name: '全屋状态模型' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'zh',
      mainEntity: [
        { '@type': 'Question', name: '家庭数字孪生是我可以购买的产品吗？', acceptedAnswer: { '@type': 'Answer', text: '目前还不是一个成熟的、专门的产品——它是一种基于你现有的Home Assistant配置、传感器融合和本地LLM集成构建的架构模式。' } },
        { '@type': 'Question', name: '拥有数字孪生需要传感器融合吗？', acceptedAnswer: { '@type': 'Answer', text: '严格来说不是必需的，但传感器融合（参见该指南）提供了部分衍生信号层，使组合模型比单纯的原始单个实体状态更有用。' } },
        { '@type': 'Question', name: '这和3D平面图可视化是一回事吗？', acceptedAnswer: { '@type': 'Answer', text: '不是——本文讨论的是一个数据模型概念（组合实时状态），而不是视觉/空间表示，后者是一个有时也被称为"数字孪生"的、不同的独立概念。以这个名称提供的应用也可能只是3D视图：例如Homey应用Digital Twin会在房屋的3D模型中显示设备状态。' } },
        { '@type': 'Question', name: '本地LLM在没有正式系统的情况下已经能做到一部分这样的事吗？', acceptedAnswer: { '@type': 'Answer', text: '是的——一个能够访问你实体列表的本地LLM已经可以直接回答一些组合性的全屋问题，这是这里所描述模式的一个基础版本。' } },
        { '@type': 'Question', name: '对于典型的智能家居来说，构建这个值得吗？', acceptedAnswer: { '@type': 'Answer', text: '对于拥有大量实体和现有传感器融合的高级配置来说更有意义，在这种情况下手动组合数据会很繁琐。对于较小的配置，直接检查几个实体可能比构建这种模式更简单。' } },
        { '@type': 'Question', name: 'Home Assistant 有内置的合并状态快照吗？', acceptedAnswer: { '@type': 'Answer', text: '部分有。当Home Assistant MCP服务器的某个URL开放Device control时，它会提供已开放实体的只读上下文快照。它只涵盖当前状态，没有历史记录或预测。' } },
        { '@type': 'Question', name: "设备的保修、说明书和维修记录应该放在哪里？", acceptedAnswer: { '@type': 'Answer', text: "不放在数字孪生里：数字孪生反映的是实时状态，而保修、说明书和维修记录是每台设备的长期档案。家居维护应用 Homaic 提供这样的档案。它的开源 Home Assistant 集成（Apache-2.0，最近一次提交于 2026 年 12 月 16 日）会把每台设备的名称、制造商、型号、序列号、版本和区域发送到你的 Homaic 账户。根据其 README（2026 年 12 月 29 日核查），它不会发送实体 ID 或名称、其他状态和 MAC 地址；电池电量低（15% 或以下）和滤网到期（10% 或以下）会作为任务发送。使用需要 Homaic 账户，而且根据其隐私政策（0.12 版，2026 年 12 月 29 日核查），AI 处理默认开启，可在设置中关闭，连接前请先确认。" } },
      ],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-es.webp',
    title: 'Gemelo digital del hogar (2026) con Home Assistant',
    seoTitle: 'Gemelo digital del hogar (2026) con Home Assistant',
    intro:
      'Un gemelo digital del hogar es un modelo unificado y en vivo del estado de tu casa — cada dispositivo, lectura de sensor y señal de ocupación combinados en una sola representación sobre la que una automatización o un LLM local puede razonar, en lugar de comprobar cada entidad individualmente. Se trata de un patrón emergente construido sobre las entidades de Home Assistant existentes y la fusión de sensores, no una categoría de producto establecida y lista para usar — este artículo delimita lo que hoy es realistamente alcanzable frente a lo que sigue siendo conceptual.',
    metaDescription:
      'Un gemelo digital del hogar es un modelo en vivo del estado de tu casa. Qué aporta ya Home Assistant, dónde están sus límites y qué restringir primero.',
    twitterDescription:
      'Qué significa un "gemelo digital del hogar" para los hogares inteligentes: un modelo de estado unificado en vivo, construido sobre entidades existentes de Home Assistant y fusión de sensores.',
    readTime: '7 min de lectura',
    educationalLevel: 'Advanced',
    audience: 'Usuarios avanzados de Home Assistant interesados en un razonamiento de automatización de todo el hogar más sofisticado',
    primaryTerm: 'gemelo digital hogar inteligente',
    targetKeywords: [
      'gemelo digital hogar inteligente',
      'gemelo digital automatizacion del hogar',
      'modelo unificado estado del hogar',
      'home assistant razonamiento todo el hogar',
      'llm modelo estado del hogar',
    ],
    leadAnswerBlock:
      '**Un gemelo digital del hogar es un modelo combinado y en vivo del estado de tu casa: entidades, lecturas de sensores y señales derivadas que una automatización o un LLM local pueden consultar juntos.** Es un patrón aún emergente que construyes sobre Home Assistant, no un producto que compras.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es un gemelo digital de hogar inteligente?',
        answer:
          'Un gemelo digital, en este contexto, es un modelo combinado y en vivo del estado de tu casa — cada dispositivo, sensor y señal derivada (como una lectura de ocupación fusionada) representados juntos, de modo que una automatización o un LLM pueda razonar sobre toda la casa a la vez en lugar de comprobar entidades individuales una por una. Hoy en día, esto se entiende mejor como un patrón que construyes sobre los datos de entidades existentes de Home Assistant (más cualquier fusión de sensores que hayas configurado), no como un producto establecido y listo para usar — mantén las expectativas limitadas a lo que tus propios datos de entidades realmente pueden respaldar.',
        bullets: [
          'Un modelo unificado y en vivo del estado del hogar — no un único dispositivo o aplicación nueva que compras',
          'Construido sobre entidades existentes de Home Assistant más cualquier fusión de sensores ya implementada',
          'Permite que una automatización o un LLM local razone sobre toda la casa a la vez, no entidad por entidad',
          'Se trata de un patrón emergente, no una categoría de producto establecida — limita las expectativas en consecuencia',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: "Qué significa 'gemelo digital' aquí", anchor: 'what-it-means' },
      { label: 'Cómo esto se construye sobre lo que ya tienes', anchor: 'builds-on-existing' },
      { label: "Piezas integradas de Home Assistant", anchor: 'built-in-building-blocks' },
      { label: 'Estado actual e historial', anchor: 'memory' },
      { label: 'Qué permite esto', anchor: 'what-it-enables' },
      { label: 'Límites actuales', anchor: 'limits' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Un gemelo digital del hogar es un modelo unificado y en vivo de las entidades, sensores y señales derivadas de una casa sobre el que una automatización o un LLM local puede razonar en conjunto, construido sobre datos existentes de Home Assistant en lugar de un producto nuevo.' },
      { type: 'plain-terms', content: 'Ahora mismo, tu hogar inteligente tiene docenas de piezas de información separadas — si la puerta está cerrada, si el salón está ocupado, cuál es la temperatura. Un gemelo digital es la idea de combinar todo eso en una sola imagen en vivo de tu casa, de modo que un asistente de IA local pueda responder a una pregunta como "¿está todo normal ahora mismo?" mirando el panorama completo de una vez, en lugar de que tú o una automatización comprueben cada pieza por separado.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Un gemelo digital del hogar significa un modelo combinado y en vivo de cada entidad, sensor y señal derivada de tu casa — no un producto aparte',
          'Construido sobre tus datos de entidades existentes de Home Assistant, más cualquier fusión de sensores (ver esa guía) que ya hayas configurado',
          "Permite que una automatización o un LLM local razone sobre toda la casa a la vez — por ejemplo, 'si hay algo inusual ahora mismo' — en lugar de comprobar entidades individualmente",
          'Este es, a fecha de este escrito, un patrón emergente y conceptual, no una función establecida y lista para usar — mantén expectativas modestas y limitadas a lo que tus propios datos de entidades respaldan',
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: "Qué significa 'gemelo digital' aquí",
        content:
          '**Tomado de los conceptos industriales de gemelo digital (un modelo de software en vivo de un equipo físico), la versión del hogar significa una representación única y consultable del estado actual de cada entidad más señales derivadas como la ocupación fusionada — no un modelo visual en 3D, que es una idea distinta y separada.**',
        items: [
          'El uso industrial de "gemelo digital" a menudo implica un modelo de simulación detallado; el uso doméstico aquí tratado es más sencillo — una instantánea combinada del estado actual, no una simulación predictiva.',
          'Esta distinción importa: no esperes que un gemelo digital del hogar simule o prediga estados futuros como podría hacerlo un gemelo digital industrial — hoy en día, es realistamente un patrón de agregación de estado.',
          'El valor está en combinar el estado, no en visualizarlo — aunque una visualización en un panel de control es una capa opcional razonable por encima.',
          '**Un gemelo digital del hogar es una representación unificada y en vivo del estado de tu casa — combina cada entidad, lectura de sensor y señal derivada (como una ocupación fusionada) en un solo modelo que las automatizaciones o un LLM local pueden consultar y sobre el que pueden razonar juntos, en lugar de comprobar cada entidad por separado.** Se trata de un patrón emergente construido sobre tu configuración existente de Home Assistant, no un producto específico que compras.',
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: 'Cómo esto se construye sobre lo que ya tienes',
        content:
          '**Si ya has configurado Home Assistant con una cobertura de entidades razonablemente completa y algo de fusión de sensores, ya tienes la mayor parte de la materia prima para un gemelo digital básico — el principal añadido es una forma de consultarlo todo junto.**',
        items: [
          'La máquina de estados de Home Assistant ya guarda el estado actual de cada entidad — el concepto de gemelo consiste en gran medida en agregar y consultar esos datos juntos, no en crear nuevos datos de origen.',
          'La fusión de sensores (ver esa guía) ya produce parte de la capa de "señal derivada" — una lectura de ocupación fusionada es un ejemplo simple de señal combinada al estilo de un gemelo digital.',
          'Un LLM local con acceso a tu lista de entidades (ver la guía de integración de Ollama) ya puede responder hasta cierto punto preguntas combinadas — preguntar "¿hay algo inusual?" y hacer que compruebe varias entidades es una interacción básica al estilo de un gemelo digital, incluso sin un sistema de "gemelo" formalmente construido.',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "Piezas integradas de Home Assistant que puedes usar hoy",
        content:
          '**La integración oficial Servidor MCP de Home Assistant (introducida en la versión 2025.2) ya aporta parte de la infraestructura. Tiene dos conjuntos de herramientas de IA integrados: «Device control», que lee y controla solo las entidades que expones a los asistentes de voz, y «Home Assistant», que lee todas las entidades, los registros y el historial y puede ejecutar cualquier acción (solo administradores).**',
        items: [
          'Con los ajustes por defecto, la URL principal (/api/mcp) ofrece todos los conjuntos de herramientas y exige una cuenta de administrador. Un cliente conectado ahí no está limitado a tu lista de exposición de Assist y puede cambiar cosas. Las instalaciones antiguas pueden ser distintas, así que revisa Ajustes > Sistema > IA. Las herramientas de Home Assistant no piden confirmación por sí mismas, así que mantén activadas las solicitudes de aprobación de tu cliente.',
          'Para limitar un cliente a las entidades expuestas, conéctalo a la URL de Device control (/api/mcp/assist). Seguirá pudiendo controlar esos dispositivos. Inicia sesión en el cliente con una cuenta aparte sin permisos de administrador: la URL por sí sola no es un límite de permisos, y una sesión de administrador también puede usar las demás URL. Para acceso de solo lectura, usa la URL principal con «Expose all AI tools» desactivado, solo Device control seleccionado y «Read-only» activado. Para que esa cuenta pueda usar la URL principal, desactiva además «Require an administrator account» en Ajustes > Sistema > IA > «Configure» junto a «Main URL».',
          'Cuando una URL expone Device control, el servidor también ofrece homeassistant://assist/context-snapshot, una instantánea de solo lectura del estado actual de tus entidades expuestas: el equivalente oficial más cercano al estado unificado que describe este artículo.',
          'Revisa primero las [entidades expuestas](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): por defecto, Assist recibe automáticamente las entidades nuevas de tipos comunes, incluidas las puertas de garaje y los sensores de movimiento o presencia. Las cerraduras y las centrales de alarma no se exponen automáticamente. Los sensores del estado de la cerradura sí.',
          'Una aplicación de IA alojada en la nube necesita que tu instancia sea accesible desde internet, y lo que lee se envía a ese proveedor. Para que los datos se queden en casa, ejecuta el modelo de IA y el cliente en tu propia red.',
          "[Documentación del servidor MCP de Home Assistant](https://www.home-assistant.io/integrations/mcp_server/) — la fuente de los datos anteriores.",
        ],
      },
      memory: {
        id: 'memory',
        title: 'Qué recuerda el gemelo: estado actual e historial',
        content:
          '**Una instantánea del estado actual no puede decirte qué cambió desde que saliste. Para eso hace falta un historial, que Home Assistant registra aparte de los estados actuales.**',
        items: [
          'Por defecto, el Recorder conserva el historial detallado de tus entidades durante 10 días y después lo purga.',
          'Los sensores con clase de estado measurement, total o total_increasing tienen además estadísticas a largo plazo: valores por hora que no se purgan automáticamente.',
          'La instantánea de contexto solo cubre el estado actual. El panel Historial muestra valores pasados, y el conjunto de herramientas «Home Assistant» puede leer registros e historial. Su herramienta de historial devuelve estadísticas, no cambios individuales como la apertura de una puerta.',
          'El historial puede revelar cuándo había gente en casa y cuándo se abrieron puertas, así que trátalo como información sensible: excluye del Recorder las entidades que no necesites y protege tus copias de seguridad.',
          '[Documentación del historial](https://www.home-assistant.io/integrations/history/) y [documentación del Recorder](https://www.home-assistant.io/integrations/recorder/): las fuentes de esta sección.',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: 'Qué permite esto',
        content:
          '**El beneficio práctico es responder o automatizar en torno a preguntas de toda la casa — "¿está todo normal?", "¿qué cambió desde que salí?" — que requieren sintetizar muchas entidades juntas, en lugar de comprobarlas una a una.** Las preguntas sobre qué cambió necesitan el historial guardado, no solo el estado actual.',
        items: [
          'Una automatización con LLM local con una lista de entidades bien delimitada (ver la guía de modelos de lenguaje pequeños para las compensaciones de tamaño de modelo implicadas) puede responder directamente a este tipo de preguntas de síntesis.',
          'Las automatizaciones de tipo anomalía ("avísame si algo es inusual") se vuelven más manejables cuando el modelo o la lógica de automatización tienen una vista combinada del estado normal con la que comparar, en lugar del umbral de una sola entidad aislada.',
          'Esto complementa, no reemplaza, a las automatizaciones específicas — una consulta al estilo de gemelo digital complementa las automatizaciones dirigidas en lugar de reemplazarlas.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites actuales',
        content:
          '**Se trata de un patrón emergente, no una categoría de producto madura — espera tener que construirlo tú mismo a partir de datos existentes de Home Assistant y una integración con un LLM, en lugar de encontrar una función "gemelo digital" pulida y lista para usar.**',
        items: [
          'No conocemos ningún producto consolidado que ofrezca el modelo de estado combinado que se describe aquí. Este artículo describe un patrón de arquitectura que ensamblas a partir de piezas existentes (Home Assistant, fusión de sensores, un LLM local), no una referencia de producto específica.',
          'El razonamiento del tipo "¿hay algo inusual?" depende en gran medida de qué tan bien definido esté lo "normal" para tu casa específica, lo que requiere algo de ajuste manual en lugar de funcionar automáticamente de fábrica.',
          'Trata las afirmaciones conceptuales en este ámbito con cautela — el valor hoy es real pero modesto: consultas mejor combinadas sobre datos que ya tienes, no una capacidad fundamentalmente nueva.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Un gemelo digital del hogar es un producto que puedo comprar?', a: 'No como un producto establecido y dedicado hoy en día — es un patrón de arquitectura construido a partir de tu configuración existente de Home Assistant, la fusión de sensores y una integración con un LLM local.' },
          { q: '¿Necesito fusión de sensores para tener un gemelo digital?', a: 'No estrictamente, pero la fusión de sensores (ver esa guía) proporciona parte de la capa de señal derivada que hace que un modelo combinado sea más útil que los estados brutos de entidades individuales por sí solos.' },
          { q: '¿Es esto lo mismo que una visualización de plano 3D?', a: 'No — este artículo cubre un concepto de modelo de datos (combinar el estado en vivo), no una representación visual/espacial, que es una idea distinta y separada a veces también llamada "gemelo digital". Las aplicaciones que se ofrecen con ese nombre pueden ser vistas 3D: la app de Homey [Digital Twin](https://homey.app/es-es/app/eu.paulkok.digitaltwin/), por ejemplo, muestra el estado de los dispositivos en un modelo 3D de tu casa.' },
          { q: '¿Un LLM local ya puede hacer parte de esto sin un sistema formal?', a: 'Sí — un LLM local con acceso a tu lista de entidades ya puede responder directamente algunas preguntas combinadas sobre toda la casa, lo cual es una versión básica del patrón descrito aquí.' },
          { q: '¿Vale la pena construir esto para un hogar inteligente típico?', a: 'Es más relevante para configuraciones avanzadas con muchas entidades y fusión de sensores existente, donde combinar datos manualmente sería tedioso. Para una configuración más pequeña, comprobar directamente unas pocas entidades puede ser más simple que construir este patrón.' },
          { q: "¿Tiene Home Assistant una instantánea de estado combinada integrada?", a: 'En parte. Cuando una URL del servidor MCP de Home Assistant expone Device control, ofrece una instantánea de contexto de solo lectura de tus entidades expuestas. Solo cubre el estado actual, sin historial ni predicción.' },
          { q: "¿Dónde encajan las garantías, los manuales y el historial de reparaciones de mis dispositivos?", a: "No en el gemelo digital: un gemelo refleja el estado en directo, mientras que garantías, manuales e historial de reparaciones son un registro duradero por dispositivo. [Homaic](https://homaic.io), una app de mantenimiento del hogar, ofrece ese registro. Su [integración con Home Assistant](https://github.com/homaic/ha-homaic) de código abierto (Apache-2.0, último commit el 16 de diciembre de 2026) envía el nombre, el fabricante, el modelo, el número de serie, las versiones y el área de cada dispositivo a tu cuenta de Homaic. Según su README (consultado el 29 de diciembre de 2026), no envía IDs ni nombres de entidades, otros estados ni direcciones MAC; las pilas bajas (15 % o menos) y los filtros pendientes (10 % o menos) se envían como tareas. Necesitas una cuenta de Homaic y, según su [política de privacidad](https://homaic.io/privacy) (versión 0.12, consultada el 29 de diciembre de 2026), el procesamiento con IA viene activado por defecto y se puede desactivar en Ajustes. Revísalo antes de conectar." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Fusión de sensores en el hogar inteligente](/es/smart-home/sensor-fusion-smart-home) — la capa de señal derivada sobre la que se construye esto',
          '[Ejecuta tu hogar inteligente con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide) — la capa de razonamiento sobre el estado combinado',
          '[Conecta Ollama a Home Assistant: asistente de IA local](/es/smart-home/home-assistant-ollama-integration) — la integración de acceso a entidades',
          '[Modelos de lenguaje pequeños para el control del hogar inteligente](/es/smart-home/local-small-language-models-smart-home) — compensaciones de tamaño de modelo para este tipo de razonamiento',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Gemelo digital del hogar (2026) con Home Assistant',
      description: 'Gemelo digital del hogar explicado: un modelo unificado y en vivo del estado de tu casa sobre el que las automatizaciones y un LLM local pueden razonar, construido sobre datos existentes de Home Assistant.',
      url: 'https://www.promptquorum.com/es/smart-home/home-digital-twin-explained',
      inLanguage: 'es',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Gemelo digital del hogar' }, { '@type': 'Thing', name: 'Modelo de estado de toda la casa' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [
        { '@type': 'Question', name: '¿Un gemelo digital del hogar es un producto que puedo comprar?', acceptedAnswer: { '@type': 'Answer', text: 'No como un producto establecido y dedicado hoy en día — es un patrón de arquitectura construido a partir de tu configuración existente de Home Assistant, la fusión de sensores y una integración con un LLM local.' } },
        { '@type': 'Question', name: '¿Necesito fusión de sensores para tener un gemelo digital?', acceptedAnswer: { '@type': 'Answer', text: 'No estrictamente, pero la fusión de sensores (ver esa guía) proporciona parte de la capa de señal derivada que hace que un modelo combinado sea más útil que los estados brutos de entidades individuales por sí solos.' } },
        { '@type': 'Question', name: '¿Es esto lo mismo que una visualización de plano 3D?', acceptedAnswer: { '@type': 'Answer', text: 'No — este artículo cubre un concepto de modelo de datos (combinar el estado en vivo), no una representación visual/espacial, que es una idea distinta y separada a veces también llamada "gemelo digital". Las aplicaciones que se ofrecen con ese nombre pueden ser vistas 3D: la app de Homey Digital Twin, por ejemplo, muestra el estado de los dispositivos en un modelo 3D de tu casa.' } },
        { '@type': 'Question', name: '¿Un LLM local ya puede hacer parte de esto sin un sistema formal?', acceptedAnswer: { '@type': 'Answer', text: 'Sí — un LLM local con acceso a tu lista de entidades ya puede responder directamente algunas preguntas combinadas sobre toda la casa, lo cual es una versión básica del patrón descrito aquí.' } },
        { '@type': 'Question', name: '¿Vale la pena construir esto para un hogar inteligente típico?', acceptedAnswer: { '@type': 'Answer', text: 'Es más relevante para configuraciones avanzadas con muchas entidades y fusión de sensores existente, donde combinar datos manualmente sería tedioso. Para una configuración más pequeña, comprobar directamente unas pocas entidades puede ser más simple que construir este patrón.' } },
        { '@type': 'Question', name: '¿Tiene Home Assistant una instantánea de estado combinada integrada?', acceptedAnswer: { '@type': 'Answer', text: 'En parte. Cuando una URL del servidor MCP de Home Assistant expone Device control, ofrece una instantánea de contexto de solo lectura de tus entidades expuestas. Solo cubre el estado actual, sin historial ni predicción.' } },
        { '@type': 'Question', name: "¿Dónde encajan las garantías, los manuales y el historial de reparaciones de mis dispositivos?", acceptedAnswer: { '@type': 'Answer', text: "No en el gemelo digital: un gemelo refleja el estado en directo, mientras que garantías, manuales e historial de reparaciones son un registro duradero por dispositivo. Homaic, una app de mantenimiento del hogar, ofrece ese registro. Su integración con Home Assistant de código abierto (Apache-2.0, último commit el 16 de diciembre de 2026) envía el nombre, el fabricante, el modelo, el número de serie, las versiones y el área de cada dispositivo a tu cuenta de Homaic. Según su README (consultado el 29 de diciembre de 2026), no envía IDs ni nombres de entidades, otros estados ni direcciones MAC; las pilas bajas (15 % o menos) y los filtros pendientes (10 % o menos) se envían como tareas. Necesitas una cuenta de Homaic y, según su política de privacidad (versión 0.12, consultada el 29 de diciembre de 2026), el procesamiento con IA viene activado por defecto y se puede desactivar en Ajustes. Revísalo antes de conectar." } },
      ],
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-pt.webp',
    title: 'Gêmeo digital da casa (2026) com o Home Assistant',
    seoTitle: 'Gêmeo digital da casa (2026) com o Home Assistant',
    intro:
      'Um gêmeo digital da casa é um modelo unificado e ao vivo do estado da sua casa — cada dispositivo, leitura de sensor e sinal de ocupação combinados em uma única representação sobre a qual uma automação ou um LLM local pode raciocinar, em vez de verificar cada entidade individualmente. Este é um padrão emergente construído sobre as entidades já existentes do Home Assistant e a fusão de sensores, não uma categoria de produto estabelecida e pronta para uso — este artigo delimita o que é realisticamente alcançável hoje em comparação com o que ainda é conceitual.',
    metaDescription:
      'Um gêmeo digital da casa é um modelo ao vivo do estado do imóvel. O que o Home Assistant já oferece, onde estão os limites e o que restringir primeiro.',
    twitterDescription:
      'O que um "gêmeo digital da casa" significa para casas inteligentes: um modelo de estado unificado e ao vivo, construído sobre entidades já existentes do Home Assistant e fusão de sensores.',
    readTime: '7 min de leitura',
    educationalLevel: 'Advanced',
    audience: 'Usuários avançados do Home Assistant interessados em um raciocínio de automação de casa inteira mais sofisticado',
    primaryTerm: 'gemeo digital casa inteligente',
    targetKeywords: [
      'gemeo digital casa inteligente',
      'gemeo digital automacao residencial',
      'modelo unificado estado da casa',
      'home assistant raciocinio casa inteira',
      'llm modelo estado da casa',
    ],
    leadAnswerBlock:
      '**Um gêmeo digital da casa é um modelo combinado e ao vivo do estado dela: entidades, leituras de sensores e sinais derivados que uma automação ou um LLM local podem consultar em conjunto.** É um padrão emergente que você monta sobre o Home Assistant, não um produto que se compra.',
    quickAnswerTop: {
      pt: {
        question: 'O que é um gêmeo digital de casa inteligente?',
        answer:
          'Um gêmeo digital, neste contexto, é um modelo combinado e ao vivo do estado da sua casa — cada dispositivo, sensor e sinal derivado (como uma leitura de ocupação fundida) representados juntos, para que uma automação ou LLM possa raciocinar sobre a casa inteira de uma vez, em vez de verificar entidades individuais uma a uma. Hoje, isso é melhor entendido como um padrão que você constrói sobre os dados de entidades já existentes do Home Assistant (além de qualquer fusão de sensores que você tenha configurado), não como um produto estabelecido e pronto para uso — mantenha as expectativas limitadas ao que seus próprios dados de entidades realmente conseguem suportar.',
        bullets: [
          'Um modelo unificado e ao vivo do estado da casa — não um único dispositivo novo ou aplicativo que você compra',
          'Construído sobre entidades já existentes do Home Assistant, além de qualquer fusão de sensores já implementada',
          'Permite que uma automação ou um LLM local raciocine sobre a casa inteira de uma vez, não entidade por entidade',
          'Este é um padrão emergente, não uma categoria de produto estabelecida — limite as expectativas de acordo',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: "O que 'gêmeo digital' significa aqui", anchor: 'what-it-means' },
      { label: 'Como isso se constrói sobre o que você já tem', anchor: 'builds-on-existing' },
      { label: "Peças integradas do Home Assistant", anchor: 'built-in-building-blocks' },
      { label: 'Estado atual e histórico', anchor: 'memory' },
      { label: 'O que isso permite', anchor: 'what-it-enables' },
      { label: 'Limites atuais', anchor: 'limits' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Um gêmeo digital da casa é um modelo unificado e ao vivo das entidades, sensores e sinais derivados de uma casa, sobre o qual uma automação ou um LLM local pode raciocinar em conjunto, construído sobre dados já existentes do Home Assistant em vez de um novo produto.' },
      { type: 'plain-terms', content: 'Agora mesmo, sua casa inteligente tem dezenas de pedaços de informação separados — a porta está trancada, a sala está ocupada, qual é a temperatura. Um gêmeo digital é a ideia de combinar tudo isso em uma única imagem ao vivo da sua casa, para que um assistente de IA local possa responder a uma pergunta como "está tudo normal agora" observando o quadro completo de uma vez, em vez de você ou uma automação verificarem cada pedaço separadamente.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Um gêmeo digital da casa significa um modelo combinado e ao vivo de cada entidade, sensor e sinal derivado da sua casa — não um produto separado',
          'Construído sobre seus dados de entidades já existentes do Home Assistant, além de qualquer fusão de sensores (veja esse guia) que você já tenha configurado',
          "Permite que uma automação ou um LLM local raciocine sobre a casa inteira de uma vez — por exemplo, 'há algo incomum agora' — em vez de verificar entidades individualmente",
          'Este é, no momento em que este texto foi escrito, um padrão emergente e conceitual, não um recurso estabelecido e pronto para uso — mantenha expectativas modestas e limitadas ao que seus próprios dados de entidades suportam',
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: "O que 'gêmeo digital' significa aqui",
        content:
          '**Emprestado dos conceitos industriais de gêmeo digital (um modelo de software ao vivo de equipamentos físicos), a versão residencial significa uma representação única e consultável do estado atual de cada entidade, além de sinais derivados como ocupação fundida — não um modelo visual 3D, que é uma ideia diferente e separada.**',
        items: [
          'O uso industrial de "gêmeo digital" muitas vezes implica um modelo de simulação detalhado; o uso residencial discutido aqui é mais simples — um instantâneo combinado do estado atual, não uma simulação preditiva.',
          'Essa distinção importa: não espere que um gêmeo digital da casa simule ou preveja estados futuros como um gêmeo digital industrial poderia fazer — hoje, é realisticamente um padrão de agregação de estado.',
          'O valor está em combinar o estado, não em visualizá-lo — embora uma visualização em painel seja uma camada opcional razoável por cima.',
          '**Um gêmeo digital da casa é uma representação unificada e ao vivo do estado da sua casa — combinando cada entidade, leitura de sensor e sinal derivado (como uma ocupação fundida) em um único modelo que automações ou um LLM local podem consultar e sobre o qual podem raciocinar em conjunto, em vez de verificar cada entidade separadamente.** Este é um padrão emergente construído sobre sua configuração já existente do Home Assistant, não um produto específico que você compra.',
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: 'Como isso se constrói sobre o que você já tem',
        content:
          '**Se você já configurou o Home Assistant com cobertura de entidades razoavelmente completa e alguma fusão de sensores, você já tem a maior parte da matéria-prima para um gêmeo digital básico — o principal acréscimo é uma forma de consultar tudo junto.**',
        items: [
          'A máquina de estados do Home Assistant já guarda o estado atual de cada entidade — o conceito de gêmeo trata em grande parte de agregar e consultar esses dados juntos, não de criar novos dados de origem.',
          'A fusão de sensores (veja esse guia) já produz parte da camada de "sinal derivado" — uma leitura de ocupação fundida é um exemplo simples de sinal combinado no estilo de um gêmeo digital.',
          'Um LLM local com acesso à sua lista de entidades (veja o guia de integração do Ollama) já consegue responder até certo ponto a perguntas combinadas — perguntar "há algo incomum" e fazer com que ele verifique várias entidades é uma interação básica no estilo de gêmeo digital, mesmo sem um sistema de "gêmeo" formalmente construído.',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "Peças integradas do Home Assistant que você pode usar hoje",
        content:
          '**A integração oficial Servidor MCP do Home Assistant (introduzida na versão 2025.2) já fornece parte da infraestrutura. Ela tem dois conjuntos de ferramentas de IA integrados: “Device control”, que lê e controla apenas as entidades que você expõe aos assistentes de voz, e “Home Assistant”, que lê todas as entidades, os registros e o histórico e pode executar qualquer ação (somente administradores).**',
        items: [
          'Com as configurações padrão, a URL principal (/api/mcp) oferece todos os conjuntos de ferramentas e exige uma conta de administrador. Um cliente conectado ali não fica limitado à sua lista de exposição do Assist e pode alterar coisas. Instalações antigas podem ser diferentes, então confira em Configurações > Sistema > IA. As ferramentas do Home Assistant não pedem confirmação por conta própria; mantenha ativados os pedidos de aprovação do seu cliente.',
          'Para limitar um cliente às entidades expostas, conecte-o à URL do Device control (/api/mcp/assist). Ele ainda pode controlar esses dispositivos. Entre no cliente com uma conta separada sem direitos de administrador: a URL sozinha não é um limite de permissão, e um login de administrador também pode usar as outras URLs. Para acesso somente leitura, use a URL principal com “Expose all AI tools” desativado, apenas Device control selecionado e “Read-only” ativado. Para que essa conta possa usar a URL principal, desative também “Require an administrator account” em Configurações > Sistema > IA > “Configure” ao lado de “Main URL”.',
          'Quando uma URL expõe o Device control, o servidor também oferece homeassistant://assist/context-snapshot, um instantâneo somente leitura do estado atual das entidades expostas — o equivalente oficial mais próximo do estado unificado descrito neste artigo.',
          'Revise primeiro as [entidades expostas](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): por padrão, o Assist recebe automaticamente as entidades novas de tipos comuns, incluindo portões de garagem e sensores de movimento ou presença. Fechaduras e centrais de alarme não são expostas automaticamente. Já os sensores de estado da fechadura são.',
          'Um aplicativo de IA hospedado na nuvem exige que sua instância seja acessível pela internet, e o que ele lê é enviado a esse provedor. Para manter os dados em casa, execute o modelo de IA e o cliente na sua própria rede.',
          "[Documentação do servidor MCP do Home Assistant](https://www.home-assistant.io/integrations/mcp_server/) — a fonte das informações acima.",
        ],
      },
      memory: {
        id: 'memory',
        title: 'O que o gêmeo lembra: estado atual e histórico',
        content:
          '**Um instantâneo do estado atual não diz o que mudou desde que você saiu. Para isso é preciso histórico, que o Home Assistant registra separadamente dos estados atuais.**',
        items: [
          'Por padrão, o Recorder mantém o histórico detalhado das entidades por 10 dias e depois o apaga.',
          'Sensores com classe de estado measurement, total ou total_increasing também têm estatísticas de longo prazo: valores por hora que não são apagados automaticamente.',
          'O instantâneo de contexto cobre apenas o estado atual. O painel Histórico mostra valores passados, e o conjunto de ferramentas “Home Assistant” pode ler registros e histórico. A ferramenta de histórico dele retorna estatísticas, não mudanças individuais como a abertura de uma porta.',
          'O histórico pode mostrar quando havia pessoas em casa e quando portas foram abertas, por isso trate-o como dado sensível: exclua do Recorder as entidades desnecessárias e proteja seus backups.',
          '[Documentação do histórico](https://www.home-assistant.io/integrations/history/) e [documentação do Recorder](https://www.home-assistant.io/integrations/recorder/) — as fontes desta seção.',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: 'O que isso permite',
        content:
          '**O benefício prático é responder ou automatizar em torno de perguntas sobre a casa inteira — "está tudo normal", "o que mudou desde que eu saí" — que exigem sintetizar muitas entidades em conjunto, em vez de verificá-las uma de cada vez.** Perguntas sobre o que mudou precisam do histórico armazenado, não apenas do estado atual.',
        items: [
          'Uma automação com LLM local com uma lista de entidades bem delimitada (veja o guia de modelos de linguagem pequenos para as trocas de tamanho de modelo envolvidas) pode responder diretamente a esse tipo de pergunta de síntese.',
          'Automações do tipo anomalia ("me avise se algo estiver incomum") tornam-se mais viáveis quando o modelo ou a lógica de automação tem uma visão combinada do estado normal para comparar, em vez do limite de uma única entidade isolada.',
          'Isso é um complemento, não um substituto, para automações específicas — uma consulta no estilo de gêmeo digital complementa automações direcionadas em vez de substituí-las.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites atuais',
        content:
          '**Este é um padrão emergente, não uma categoria de produto madura — espere ter que construí-lo você mesmo a partir de dados já existentes do Home Assistant e uma integração com LLM, em vez de encontrar um recurso "gêmeo digital" pronto e polido.**',
        items: [
          'Não conhecemos nenhum produto consolidado que entregue o modelo de estado combinado descrito aqui. Este artigo descreve um padrão de arquitetura que você monta a partir de peças já existentes (Home Assistant, fusão de sensores, um LLM local), não uma referência de produto específica.',
          'O raciocínio do tipo "há algo incomum" depende muito de quão bem definido é o "normal" para a sua casa específica, o que exige algum ajuste manual em vez de funcionar automaticamente pronto para uso.',
          'Trate afirmações conceituais nessa área com cautela — o valor hoje é real, mas modesto: consultas melhor combinadas sobre dados que você já possui, não uma capacidade fundamentalmente nova.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Um gêmeo digital da casa é um produto que posso comprar?', a: 'Não como um produto estabelecido e dedicado hoje — é um padrão de arquitetura construído a partir da sua configuração já existente do Home Assistant, fusão de sensores e uma integração com LLM local.' },
          { q: 'Preciso de fusão de sensores para ter um gêmeo digital?', a: 'Não estritamente, mas a fusão de sensores (veja esse guia) fornece parte da camada de sinal derivado que torna um modelo combinado mais útil do que apenas os estados brutos de entidades individuais.' },
          { q: 'Isso é o mesmo que uma visualização de planta baixa em 3D?', a: 'Não — este artigo trata de um conceito de modelo de dados (combinar o estado ao vivo), não uma representação visual/espacial, que é uma ideia diferente e separada, às vezes também chamada de "gêmeo digital". Aplicativos oferecidos com esse nome podem ser visões 3D: o app da Homey [Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/), por exemplo, mostra o estado dos dispositivos em um modelo 3D da sua casa.' },
          { q: 'Um LLM local já consegue fazer parte disso sem um sistema formal?', a: 'Sim — um LLM local com acesso à sua lista de entidades já pode responder diretamente a algumas perguntas combinadas sobre a casa inteira, o que é uma versão básica do padrão descrito aqui.' },
          { q: 'Vale a pena construir isso para uma casa inteligente típica?', a: 'É mais relevante para configurações avançadas com muitas entidades e fusão de sensores já existente, onde combinar dados manualmente seria tedioso. Para uma configuração menor, verificar diretamente algumas entidades pode ser mais simples do que construir esse padrão.' },
          { q: "O Home Assistant tem um instantâneo de estado combinado integrado?", a: 'Em parte. Quando uma URL do servidor MCP do Home Assistant expõe o Device control, ele oferece um instantâneo de contexto somente leitura das entidades expostas. Cobre apenas o estado atual, sem histórico nem previsão.' },
          { q: "Onde ficam as garantias, os manuais e o histórico de reparos dos meus dispositivos?", a: "Não no gêmeo digital: um gêmeo reflete o estado ao vivo, enquanto garantias, manuais e histórico de reparos são um registro duradouro por dispositivo. O [Homaic](https://homaic.io), um app de manutenção da casa, oferece esse registro. A [integração com o Home Assistant](https://github.com/homaic/ha-homaic), de código aberto (Apache-2.0, último commit em 16 de dezembro de 2026), envia nome, fabricante, modelo, número de série, versões e ambiente de cada dispositivo para a sua conta Homaic. Segundo o README (consultado em 29 de dezembro de 2026), ela não envia IDs nem nomes de entidades, outros estados ou endereços MAC; pilhas fracas (15% ou menos) e filtros a trocar (10% ou menos) vão como tarefas. É preciso ter uma conta Homaic e, segundo a [política de privacidade](https://homaic.io/privacy) (versão 0.12, consultada em 29 de dezembro de 2026), o processamento por IA vem ativado por padrão e pode ser desligado nas Configurações. Confira isso antes de conectar." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Fusão de sensores na casa inteligente](/pt/smart-home/sensor-fusion-smart-home) — a camada de sinal derivado sobre a qual isso se constrói',
          '[Rode sua casa inteligente com um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide) — a camada de raciocínio sobre o estado combinado',
          '[Conecte o Ollama ao Home Assistant: assistente de IA local](/pt/smart-home/home-assistant-ollama-integration) — a integração de acesso a entidades',
          '[Modelos de linguagem pequenos para controle de casa inteligente](/pt/smart-home/local-small-language-models-smart-home) — trocas de tamanho de modelo para esse tipo de raciocínio',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Gêmeo digital da casa (2026) com o Home Assistant',
      description: 'Gêmeo digital da casa explicado: um modelo unificado e ao vivo do estado da sua casa sobre o qual automações e um LLM local podem raciocinar, construído sobre dados já existentes do Home Assistant.',
      url: 'https://www.promptquorum.com/pt/smart-home/home-digital-twin-explained',
      inLanguage: 'pt-BR',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Gêmeo digital da casa' }, { '@type': 'Thing', name: 'Modelo de estado da casa inteira' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [
        { '@type': 'Question', name: 'Um gêmeo digital da casa é um produto que posso comprar?', acceptedAnswer: { '@type': 'Answer', text: 'Não como um produto estabelecido e dedicado hoje — é um padrão de arquitetura construído a partir da sua configuração já existente do Home Assistant, fusão de sensores e uma integração com LLM local.' } },
        { '@type': 'Question', name: 'Preciso de fusão de sensores para ter um gêmeo digital?', acceptedAnswer: { '@type': 'Answer', text: 'Não estritamente, mas a fusão de sensores (veja esse guia) fornece parte da camada de sinal derivado que torna um modelo combinado mais útil do que apenas os estados brutos de entidades individuais.' } },
        { '@type': 'Question', name: 'Isso é o mesmo que uma visualização de planta baixa em 3D?', acceptedAnswer: { '@type': 'Answer', text: 'Não — este artigo trata de um conceito de modelo de dados (combinar o estado ao vivo), não uma representação visual/espacial, que é uma ideia diferente e separada, às vezes também chamada de "gêmeo digital". Aplicativos oferecidos com esse nome podem ser visões 3D: o app da Homey Digital Twin, por exemplo, mostra o estado dos dispositivos em um modelo 3D da sua casa.' } },
        { '@type': 'Question', name: 'Um LLM local já consegue fazer parte disso sem um sistema formal?', acceptedAnswer: { '@type': 'Answer', text: 'Sim — um LLM local com acesso à sua lista de entidades já pode responder diretamente a algumas perguntas combinadas sobre a casa inteira, o que é uma versão básica do padrão descrito aqui.' } },
        { '@type': 'Question', name: 'Vale a pena construir isso para uma casa inteligente típica?', acceptedAnswer: { '@type': 'Answer', text: 'É mais relevante para configurações avançadas com muitas entidades e fusão de sensores já existente, onde combinar dados manualmente seria tedioso. Para uma configuração menor, verificar diretamente algumas entidades pode ser mais simples do que construir esse padrão.' } },
        { '@type': 'Question', name: 'O Home Assistant tem um instantâneo de estado combinado integrado?', acceptedAnswer: { '@type': 'Answer', text: 'Em parte. Quando uma URL do servidor MCP do Home Assistant expõe o Device control, ele oferece um instantâneo de contexto somente leitura das entidades expostas. Cobre apenas o estado atual, sem histórico nem previsão.' } },
        { '@type': 'Question', name: "Onde ficam as garantias, os manuais e o histórico de reparos dos meus dispositivos?", acceptedAnswer: { '@type': 'Answer', text: "Não no gêmeo digital: um gêmeo reflete o estado ao vivo, enquanto garantias, manuais e histórico de reparos são um registro duradouro por dispositivo. O Homaic, um app de manutenção da casa, oferece esse registro. A integração com o Home Assistant, de código aberto (Apache-2.0, último commit em 16 de dezembro de 2026), envia nome, fabricante, modelo, número de série, versões e ambiente de cada dispositivo para a sua conta Homaic. Segundo o README (consultado em 29 de dezembro de 2026), ela não envia IDs nem nomes de entidades, outros estados ou endereços MAC; pilhas fracas (15% ou menos) e filtros a trocar (10% ou menos) vão como tarefas. É preciso ter uma conta Homaic e, segundo a política de privacidade (versão 0.12, consultada em 29 de dezembro de 2026), o processamento por IA vem ativado por padrão e pode ser desligado nas Configurações. Confira isso antes de conectar." } },
      ],
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-ar.webp',
    title: 'التوأم الرقمي للمنزل مع Home Assistant (⁨2026⁩)',
    seoTitle: 'التوأم الرقمي للمنزل مع Home Assistant (⁨2026⁩)',
    intro:
      'التوأم الرقمي للمنزل هو نموذج حي وموحّد لحالة منزلك — يجمع كل جهاز، وقراءة حساس، وإشارة إشغال في تمثيل واحد يمكن لأتمتة أو نموذج لغوي محلي كبير أن يفكر فيه بدلاً من التحقق من كل كيان على حدة. هذا نمط ناشئ مبني فوق كيانات Home Assistant الحالية ودمج الحساسات، وليس فئة منتج جاهزة ومستقرة — يحدد هذا المقال ما هو قابل للتحقيق واقعيًا اليوم مقابل ما يظل مفاهيميًا.',
    metaDescription:
      'شرح التوأم الرقمي للمنزل: نموذج حي وموحّد لحالة منزلك يمكن للأتمتة ونموذج لغوي محلي كبير التفكير فيه، مبني على بيانات Home Assistant الحالية.',
    twitterDescription:
      'ماذا يعني "التوأم الرقمي للمنزل" بالنسبة للمنازل الذكية: نموذج حالة حي وموحّد، مبني على كيانات Home Assistant الحالية ودمج الحساسات.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Advanced',
    audience: 'مستخدمو Home Assistant المتقدمون المهتمون بتفكير أتمتة أكثر تطورًا على مستوى المنزل بأكمله',
    primaryTerm: 'التوأم الرقمي للمنزل الذكي',
    targetKeywords: [
      'التوأم الرقمي للمنزل الذكي',
      'التوأم الرقمي أتمتة المنزل',
      'نموذج موحد لحالة المنزل',
      'home assistant تفكير المنزل بأكمله',
      'llm نموذج حالة المنزل',
    ],
    leadAnswerBlock:
      '**التوأم الرقمي للمنزل نموذج حي ومجمّع لحالة منزلك: كيانات وقراءات حساسات وإشارات مشتقة يمكن لأتمتة أو نموذج لغوي محلي الاستعلام عنها معًا.** إنه نمط ناشئ تبنيه فوق Home Assistant، وليس منتجًا تشتريه.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو التوأم الرقمي للمنزل الذكي؟',
        answer:
          'التوأم الرقمي في هذا السياق هو نموذج حي ومجمّع لحالة منزلك — يُمثَّل فيه كل جهاز وحساس وإشارة مشتقة (مثل قراءة إشغال مدمجة) معًا، بحيث يمكن لأتمتة أو نموذج لغوي كبير أن يفكر في المنزل بأكمله دفعة واحدة بدلاً من التحقق من الكيانات الفردية واحدًا تلو الآخر. اليوم، يُفهم هذا بشكل أفضل كنمط تبنيه فوق بيانات كيانات Home Assistant الحالية (بالإضافة إلى أي دمج حساسات أعددته)، وليس كمنتج جاهز ومستقر — أبقِ التوقعات محدودة بما يمكن أن تدعمه بيانات كياناتك الخاصة فعليًا.',
        bullets: [
          'نموذج حي وموحّد لحالة المنزل — وليس جهازًا أو تطبيقًا واحدًا جديدًا تشتريه',
          'مبني فوق كيانات Home Assistant الحالية بالإضافة إلى أي دمج حساسات قائم بالفعل',
          'يتيح لأتمتة أو نموذج لغوي محلي كبير التفكير في المنزل بأكمله دفعة واحدة، وليس كيانًا تلو الآخر',
          'هذا نمط ناشئ، وليس فئة منتج راسخة — حدد التوقعات وفقًا لذلك',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'ماذا يعني "التوأم الرقمي" هنا', anchor: 'what-it-means' },
      { label: 'كيف يبني هذا على ما تملكه بالفعل', anchor: 'builds-on-existing' },
      { label: "مكوّنات Home Assistant المدمجة", anchor: 'built-in-building-blocks' },
      { label: 'الحالة الحالية والسجل', anchor: 'memory' },
      { label: 'ما الذي يتيحه هذا', anchor: 'what-it-enables' },
      { label: 'القيود الحالية', anchor: 'limits' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'التوأم الرقمي للمنزل هو نموذج حي وموحّد لكيانات المنزل وحساساته وإشاراته المشتقة، يمكن لأتمتة أو نموذج لغوي محلي كبير التفكير فيه معًا، مبني على بيانات Home Assistant الحالية بدلاً من منتج جديد.' },
      { type: 'plain-terms', content: 'الآن، يحتوي منزلك الذكي على عشرات المعلومات المنفصلة — هل الباب مقفل، هل غرفة المعيشة مشغولة، ما هي درجة الحرارة. التوأم الرقمي هو فكرة دمج كل ذلك في صورة حية واحدة لمنزلك، بحيث يمكن لمساعد ذكاء اصطناعي محلي الإجابة على سؤال مثل "هل كل شيء طبيعي الآن" من خلال النظر إلى الصورة الكاملة دفعة واحدة، بدلاً من أن تتحقق أنت أو أتمتة ما من كل جزء على حدة.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'التوأم الرقمي للمنزل يعني نموذجًا حيًا ومجمّعًا لكل كيان وحساس وإشارة مشتقة في منزلك — وليس منتجًا منفصلاً',
          'مبني فوق بيانات كيانات Home Assistant الحالية لديك، بالإضافة إلى أي دمج حساسات (راجع ذلك الدليل) قمت بإعداده بالفعل',
          'يتيح لأتمتة أو نموذج لغوي محلي كبير التفكير في المنزل بأكمله دفعة واحدة — مثلاً "هل هناك أي شيء غير معتاد الآن" — بدلاً من التحقق من الكيانات فرديًا',
          'هذا نمط ناشئ ومفاهيمي حتى وقت كتابة هذا، وليس ميزة راسخة جاهزة — أبقِ التوقعات متواضعة ومحدودة بما تدعمه بيانات كياناتك الخاصة',
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'ماذا يعني "التوأم الرقمي" هنا',
        content:
          '**مستعار من مفاهيم التوأم الرقمي الصناعي (نموذج برمجي حي لمعدات مادية)، يعني الإصدار المنزلي تمثيلاً واحدًا قابلاً للاستعلام للحالة الحالية لكل كيان بالإضافة إلى إشارات مشتقة مثل الإشغال المدمج — وليس نموذجًا مرئيًا ثلاثي الأبعاد، وهي فكرة مختلفة ومنفصلة.**',
        items: [
          'الاستخدام الصناعي لـ "التوأم الرقمي" غالبًا ما يعني نموذج محاكاة مفصّلاً؛ استخدام المنزل الذكي الذي نناقشه هنا أبسط — لقطة حالة مجمّعة حالية، وليست محاكاة تنبؤية.',
          'هذا التمييز مهم: لا تتوقع أن يحاكي التوأم الرقمي للمنزل أو يتنبأ بحالات مستقبلية كما قد يفعل التوأم الرقمي الصناعي — اليوم، هو واقعيًا نمط تجميع حالة.',
          'القيمة تكمن في تجميع الحالة، وليس في تصورها — رغم أن التصور عبر لوحة معلومات هو طبقة اختيارية معقولة فوق ذلك.',
          '**التوأم الرقمي للمنزل هو تمثيل حي وموحّد لحالة منزلك — يجمع كل كيان، وقراءة حساس، وإشارة مشتقة (مثل إشغال مدمج) في نموذج واحد يمكن للأتمتة أو نموذج لغوي محلي كبير الاستعلام عنه والتفكير فيه معًا، بدلاً من التحقق من كل كيان على حدة.** هذا نمط ناشئ مبني فوق إعداد Home Assistant الحالي لديك، وليس منتجًا محددًا تشتريه.',
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: 'كيف يبني هذا على ما تملكه بالفعل',
        content:
          '**إذا كنت قد أعددت بالفعل Home Assistant بتغطية كيانات كاملة إلى حد معقول وبعض دمج الحساسات، فأنت تمتلك بالفعل معظم المواد الخام لتوأم رقمي أساسي — الإضافة الرئيسية هي طريقة للاستعلام عن كل ذلك معًا.**',
        items: [
          'تحتفظ آلة الحالات في Home Assistant بالفعل بالحالة الحالية لكل كيان — مفهوم التوأم يتعلق إلى حد كبير بتجميع تلك البيانات والاستعلام عنها معًا، وليس بإنشاء بيانات مصدرية جديدة.',
          'دمج الحساسات (راجع ذلك الدليل) ينتج بالفعل جزءًا من طبقة "الإشارة المشتقة" — قراءة الإشغال المدمجة مثال بسيط لإشارة مجمّعة بأسلوب التوأم الرقمي.',
          'نموذج لغوي محلي كبير لديه وصول إلى قائمة كياناتك (راجع دليل تكامل Ollama) يمكنه بالفعل الإجابة إلى حد ما على أسئلة مجمّعة — طرح سؤال "هل هناك شيء غير معتاد" وجعله يتحقق من عدة كيانات هو تفاعل أساسي بأسلوب التوأم الرقمي، حتى دون بناء نظام "توأم" رسمي.',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "مكوّنات Home Assistant المدمجة التي يمكنك استخدامها اليوم",
        content:
          '**يوفّر تكامل MCP Server الرسمي في Home Assistant (أُدخل في الإصدار 2025.2) جزءًا من البنية التحتية بالفعل. وفيه مجموعتان مدمجتان من أدوات الذكاء الاصطناعي: «Device control» التي تقرأ وتتحكم فقط في الكيانات التي تتيحها للمساعدات الصوتية، و«Home Assistant» التي تقرأ جميع الكيانات والسجلات والتاريخ ويمكنها تنفيذ أي إجراء (للمسؤولين فقط).**',
        items: [
          'بالإعدادات الافتراضية يقدّم الرابط الرئيسي (/api/mcp) جميع مجموعات الأدوات ويشترط حساب مسؤول. والعميل المتصل به لا يقتصر على قائمة الإتاحة في Assist ويمكنه إجراء تغييرات. قد تختلف التثبيتات الأقدم، فتحقق من الإعدادات > النظام > الذكاء الاصطناعي. أدوات Home Assistant لا تطلب التأكيد بنفسها، فأبقِ طلبات الموافقة في العميل مفعّلة.',
          'لقصر العميل على الكيانات المتاحة، صِله برابط Device control (/api/mcp/assist). ويبقى قادرًا على التحكم في تلك الأجهزة. سجّل دخول العميل بحساب منفصل دون صلاحيات المسؤول: الرابط وحده ليس حدًّا للصلاحيات، ودخول المسؤول يمكنه استخدام الروابط الأخرى أيضًا. وللوصول للقراءة فقط، استخدم الرابط الرئيسي مع إيقاف «Expose all AI tools» واختيار Device control وحده وتفعيل «Read-only». ولكي يستخدم ذلك الحساب الرابط الرئيسي، أوقف أيضًا «Require an administrator account» من الإعدادات > النظام > الذكاء الاصطناعي > «Configure» بجوار «Main URL».',
          'عندما يتيح رابطٌ مجموعة Device control، يوفّر الخادم أيضًا homeassistant://assist/context-snapshot، وهي لقطة للقراءة فقط للحالة الحالية لكياناتك المتاحة — وأقرب مكافئ رسمي للحالة الموحّدة التي يصفها هذا المقال.',
          'راجع أولًا [الكيانات المتاحة](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/): افتراضيًا تُتاح لـ Assist تلقائيًا الكيانات الجديدة من الأنواع الشائعة، ومنها أبواب المرآب وحساسات الحركة أو الوجود. أما الأقفال ولوحات الإنذار فلا تُتاح تلقائيًا. أما حساسات حالة القفل فتُتاح تلقائيًا.',
          'يحتاج تطبيق الذكاء الاصطناعي المستضاف في السحابة إلى أن يكون نظامك قابلًا للوصول من الإنترنت، وما يقرؤه يُرسل إلى ذلك المزوّد. ولإبقاء البيانات في المنزل، شغّل نموذج الذكاء الاصطناعي والعميل داخل شبكتك.',
          "[وثائق خادم MCP في Home Assistant](https://www.home-assistant.io/integrations/mcp_server/) — مصدر التفاصيل أعلاه.",
        ],
      },
      memory: {
        id: 'memory',
        title: 'ما يتذكره التوأم: الحالة الحالية والسجل',
        content:
          '**لا يمكن للقطة الحالة الحالية أن تخبرك بما تغير منذ أن غادرت. يتطلب ذلك سجلًا يدوّنه Home Assistant منفصلًا عن الحالات الحالية.**',
        items: [
          'افتراضيًا يحتفظ Recorder بالسجل المفصل لكياناتك لمدة 10 أيام ثم يحذفه.',
          'الحساسات ذات فئة الحالة measurement أو total أو total_increasing لها أيضًا إحصاءات طويلة المدى: قيم لكل ساعة لا تُحذف تلقائيًا.',
          'لقطة السياق تغطي الحالة الحالية فقط. تعرض لوحة السجل القيم السابقة، ويمكن لمجموعة أدوات «Home Assistant» قراءة السجلات والتاريخ. لكن أداة السجل فيها تُرجع إحصاءات، لا تغييرات فردية مثل فتح باب.',
          'قد يكشف السجل متى كان أحد في المنزل ومتى فُتحت الأبواب، فتعامل معه كبيانات حساسة: استبعد من Recorder الكيانات التي لا تحتاجها واحمِ نسخك الاحتياطية.',
          '[وثائق السجل](https://www.home-assistant.io/integrations/history/) و[وثائق Recorder](https://www.home-assistant.io/integrations/recorder/) — مصدرا هذا القسم.',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: 'ما الذي يتيحه هذا',
        content:
          '**الفائدة العملية هي الإجابة على أسئلة تخص المنزل بأكمله أو الأتمتة حولها — "هل كل شيء طبيعي"، "ما الذي تغير منذ أن غادرت" — وهي أسئلة تتطلب توليف العديد من الكيانات معًا، بدلاً من التحقق منها واحدة تلو الأخرى.** الأسئلة عمّا تغير تحتاج إلى سجل محفوظ، لا إلى الحالة الحالية وحدها.',
        items: [
          'يمكن لأتمتة نموذج لغوي محلي كبير مع قائمة كيانات محددة النطاق جيدًا (راجع دليل النماذج اللغوية الصغيرة لمعرفة المفاضلات في حجم النموذج المتعلقة بذلك) الإجابة مباشرة على أسئلة التوليف من هذا النوع.',
          'تصبح الأتمتة من نوع الشذوذ ("أخبرني إذا كان هناك شيء غير معتاد") أكثر قابلية للتحقيق عندما يكون لدى النموذج أو منطق الأتمتة رؤية مجمّعة للحالة الطبيعية للمقارنة بها، بدلاً من عتبة كيان واحد معزول.',
          'هذا إضافة إلى الأتمتة المحددة وليس بديلاً عنها — الاستعلام بأسلوب التوأم الرقمي يكمّل الأتمتة المستهدفة بدلاً من استبدالها.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'القيود الحالية',
        content:
          '**هذا نمط ناشئ، وليس فئة منتج ناضجة — توقع أن تبنيه بنفسك من بيانات Home Assistant الحالية وتكامل مع نموذج لغوي كبير، بدلاً من العثور على ميزة "توأم رقمي" مصقولة وجاهزة.**',
        items: [
          'لا نعرف منتجًا راسخًا يقدّم نموذج الحالة المجمّعة الموصوف هنا. يصف هذا المقال نمط بنية معمارية تجمعه من قطع موجودة (Home Assistant، دمج الحساسات، نموذج لغوي محلي كبير)، وليس رقم منتج محدد.',
          'التفكير من نوع "هل هناك شيء غير معتاد" يعتمد بشدة على مدى وضوح تعريف "الطبيعي" لمنزلك المحدد، وهو ما يتطلب بعض الضبط اليدوي بدلاً من العمل تلقائيًا مباشرة.',
          'تعامل مع الادعاءات المفاهيمية في هذا المجال بحذر — القيمة اليوم حقيقية لكنها متواضعة: استعلامات أفضل تجميعًا على بيانات تمتلكها بالفعل، وليست قدرة جديدة جذريًا.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل التوأم الرقمي للمنزل منتج يمكنني شراؤه؟', a: 'ليس اليوم كمنتج راسخ ومخصص — إنه نمط بنية معمارية مبني من إعداد Home Assistant الحالي لديك، ودمج الحساسات، وتكامل مع نموذج لغوي محلي كبير.' },
          { q: 'هل أحتاج إلى دمج الحساسات لامتلاك توأم رقمي؟', a: 'ليس بالضرورة، لكن دمج الحساسات (راجع ذلك الدليل) يوفر جزءًا من طبقة الإشارة المشتقة التي تجعل النموذج المجمّع أكثر فائدة من مجرد حالات الكيانات الفردية الخام وحدها.' },
          { q: 'هل هذا نفس تصور المخطط ثلاثي الأبعاد؟', a: 'لا — يغطي هذا المقال مفهوم نموذج بيانات (تجميع الحالة الحية)، وليس تمثيلاً مرئيًا/مكانيًا، وهو فكرة مختلفة ومنفصلة تُسمى أحيانًا أيضًا "توأمًا رقميًا". وقد تكون التطبيقات المطروحة بهذا الاسم عروضًا ثلاثية الأبعاد: فتطبيق Homey المسمى [Digital Twin](https://homey.app/en-us/app/eu.paulkok.digitaltwin/) مثلًا يعرض حالات الأجهزة داخل نموذج ثلاثي الأبعاد لمنزلك.' },
          { q: 'هل يمكن للنموذج اللغوي المحلي الكبير أن يفعل بعض ذلك بالفعل دون نظام رسمي؟', a: 'نعم — يمكن لنموذج لغوي محلي كبير لديه وصول إلى قائمة كياناتك أن يجيب بالفعل بشكل مباشر على بعض الأسئلة المجمّعة الخاصة بالمنزل بأكمله، وهي نسخة أساسية من النمط الموصوف هنا.' },
          { q: 'هل يستحق بناء هذا لمنزل ذكي نموذجي؟', a: 'إنه أكثر أهمية للإعدادات المتقدمة التي تضم العديد من الكيانات ودمج حساسات قائم بالفعل، حيث سيكون دمج البيانات يدويًا مملاً. بالنسبة لإعداد أصغر، قد يكون التحقق مباشرة من بضعة كيانات أبسط من بناء هذا النمط.' },
          { q: "هل يوفّر Home Assistant لقطة حالة مجمّعة مدمجة؟", a: 'جزئيًا. عندما يتيح رابط من خادم MCP في Home Assistant مجموعة Device control، فإنه يقدّم لقطة سياق للقراءة فقط لكياناتك المتاحة. وهي تغطي الحالة الحالية فقط، دون سجل أو تنبؤ.' },
          { q: "أين تندرج الضمانات والأدلة وسجل الإصلاحات لأجهزتي؟", a: "ليس في التوأم الرقمي: فالتوأم يعكس الحالة الحية، أما الضمانات والأدلة وسجل الإصلاحات فهي سجل دائم لكل جهاز. يقدّم [Homaic](https://homaic.io)، وهو تطبيق لصيانة المنزل، مثل هذا السجل. ويرسل [تكامل Home Assistant](https://github.com/homaic/ha-homaic) المفتوح المصدر (Apache-2.0، آخر commit بتاريخ 16 ديسمبر 2026) اسم كل جهاز وصانعه وطرازه ورقمه التسلسلي وإصداراته ومنطقته إلى حسابك في Homaic. وبحسب ملف README (تم التحقق منه في 29 ديسمبر 2026) لا يرسل التكامل معرّفات الكيانات أو أسماءها ولا حالات أخرى ولا عناوين MAC؛ أما البطاريات المنخفضة (15% أو أقل) والمرشحات المستحقة (10% أو أقل) فتُرسل كمهام. يلزم حساب في Homaic، وبحسب [سياسة الخصوصية](https://homaic.io/privacy) (الإصدار 0.12، تم التحقق منها في 29 ديسمبر 2026) تكون معالجة الذكاء الاصطناعي مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات. تحقق من ذلك قبل الربط." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[دمج الحساسات في المنزل الذكي](/ar/smart-home/sensor-fusion-smart-home) — طبقة الإشارة المشتقة التي يبني هذا عليها',
          '[شغّل منزلك الذكي بنموذج لغوي محلي كبير](/ar/smart-home/local-llm-smart-home-complete-guide) — طبقة التفكير فوق الحالة المجمّعة',
          '[ربط Ollama بـ Home Assistant: مساعد ذكاء اصطناعي محلي](/ar/smart-home/home-assistant-ollama-integration) — تكامل الوصول إلى الكيانات',
          '[النماذج اللغوية الصغيرة للتحكم في المنزل الذكي](/ar/smart-home/local-small-language-models-smart-home) — مفاضلات حجم النموذج لهذا النوع من التفكير',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'التوأم الرقمي للمنزل مع Home Assistant (⁨2026⁩)',
      description: 'شرح التوأم الرقمي للمنزل: نموذج حي وموحّد لحالة منزلك يمكن للأتمتة ونموذج لغوي محلي كبير التفكير فيه، مبني على بيانات Home Assistant الحالية.',
      url: 'https://www.promptquorum.com/ar/smart-home/home-digital-twin-explained',
      inLanguage: 'ar',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'التوأم الرقمي للمنزل' }, { '@type': 'Thing', name: 'نموذج حالة المنزل بأكمله' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        { '@type': 'Question', name: 'هل التوأم الرقمي للمنزل منتج يمكنني شراؤه؟', acceptedAnswer: { '@type': 'Answer', text: 'ليس اليوم كمنتج راسخ ومخصص — إنه نمط بنية معمارية مبني من إعداد Home Assistant الحالي لديك، ودمج الحساسات، وتكامل مع نموذج لغوي محلي كبير.' } },
        { '@type': 'Question', name: 'هل أحتاج إلى دمج الحساسات لامتلاك توأم رقمي؟', acceptedAnswer: { '@type': 'Answer', text: 'ليس بالضرورة، لكن دمج الحساسات (راجع ذلك الدليل) يوفر جزءًا من طبقة الإشارة المشتقة التي تجعل النموذج المجمّع أكثر فائدة من مجرد حالات الكيانات الفردية الخام وحدها.' } },
        { '@type': 'Question', name: 'هل هذا نفس تصور المخطط ثلاثي الأبعاد؟', acceptedAnswer: { '@type': 'Answer', text: 'لا — يغطي هذا المقال مفهوم نموذج بيانات (تجميع الحالة الحية)، وليس تمثيلاً مرئيًا/مكانيًا، وهو فكرة مختلفة ومنفصلة تُسمى أحيانًا أيضًا "توأمًا رقميًا". وقد تكون التطبيقات المطروحة بهذا الاسم عروضًا ثلاثية الأبعاد: فتطبيق Homey المسمى Digital Twin مثلًا يعرض حالات الأجهزة داخل نموذج ثلاثي الأبعاد لمنزلك.' } },
        { '@type': 'Question', name: 'هل يمكن للنموذج اللغوي المحلي الكبير أن يفعل بعض ذلك بالفعل دون نظام رسمي؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم — يمكن لنموذج لغوي محلي كبير لديه وصول إلى قائمة كياناتك أن يجيب بالفعل بشكل مباشر على بعض الأسئلة المجمّعة الخاصة بالمنزل بأكمله، وهي نسخة أساسية من النمط الموصوف هنا.' } },
        { '@type': 'Question', name: 'هل يستحق بناء هذا لمنزل ذكي نموذجي؟', acceptedAnswer: { '@type': 'Answer', text: 'إنه أكثر أهمية للإعدادات المتقدمة التي تضم العديد من الكيانات ودمج حساسات قائم بالفعل، حيث سيكون دمج البيانات يدويًا مملاً. بالنسبة لإعداد أصغر، قد يكون التحقق مباشرة من بضعة كيانات أبسط من بناء هذا النمط.' } },
        { '@type': 'Question', name: 'هل يوفّر Home Assistant لقطة حالة مجمّعة مدمجة؟', acceptedAnswer: { '@type': 'Answer', text: 'جزئيًا. عندما يتيح رابط من خادم MCP في Home Assistant مجموعة Device control، فإنه يقدّم لقطة سياق للقراءة فقط لكياناتك المتاحة. وهي تغطي الحالة الحالية فقط، دون سجل أو تنبؤ.' } },
        { '@type': 'Question', name: "أين تندرج الضمانات والأدلة وسجل الإصلاحات لأجهزتي؟", acceptedAnswer: { '@type': 'Answer', text: "ليس في التوأم الرقمي: فالتوأم يعكس الحالة الحية، أما الضمانات والأدلة وسجل الإصلاحات فهي سجل دائم لكل جهاز. يقدّم Homaic، وهو تطبيق لصيانة المنزل، مثل هذا السجل. ويرسل تكامل Home Assistant المفتوح المصدر (Apache-2.0، آخر commit بتاريخ 16 ديسمبر 2026) اسم كل جهاز وصانعه وطرازه ورقمه التسلسلي وإصداراته ومنطقته إلى حسابك في Homaic. وبحسب ملف README (تم التحقق منه في 29 ديسمبر 2026) لا يرسل التكامل معرّفات الكيانات أو أسماءها ولا حالات أخرى ولا عناوين MAC؛ أما البطاريات المنخفضة (15% أو أقل) والمرشحات المستحقة (10% أو أقل) فتُرسل كمهام. يلزم حساب في Homaic، وبحسب سياسة الخصوصية (الإصدار 0.12، تم التحقق منها في 29 ديسمبر 2026) تكون معالجة الذكاء الاصطناعي مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات. تحقق من ذلك قبل الربط." } },
      ],
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    heroImage: '/images/home-digital-twin-explained-overview-hero-ko.webp',
    title: '홈 디지털 트윈과 Home Assistant (2026년)',
    seoTitle: '홈 디지털 트윈과 Home Assistant (2026년)',
    intro:
      '홈 디지털 트윈이란 집의 상태를 실시간으로 통합한 모델로, 모든 기기, 센서 값, 재실 신호를 하나의 표현으로 결합하여 자동화나 로컬 LLM이 각 엔티티를 개별적으로 확인하는 대신 한꺼번에 추론할 수 있게 해줍니다. 이는 기존 Home Assistant 엔티티와 센서 퓨전 위에 구축되는 신흥 패턴이지 확립된 기성 제품 카테고리가 아닙니다 — 이 글은 오늘날 현실적으로 달성 가능한 것과 여전히 개념적인 것의 범위를 구분합니다.',
    metaDescription:
      '홈 디지털 트윈 해설: 자동화와 로컬 LLM이 추론에 활용할 수 있는, 기존 Home Assistant 데이터를 기반으로 한 실시간 통합 홈 상태 모델.',
    twitterDescription:
      '스마트홈에서 "홈 디지털 트윈"이 의미하는 바: 기존 Home Assistant 엔티티와 센서 퓨전을 기반으로 구축된 통합 실시간 상태 모델.',
    readTime: '읽는 시간 7분',
    educationalLevel: 'Advanced',
    audience: '더 정교한 전체 집 자동화 추론에 관심이 있는 고급 Home Assistant 사용자',
    primaryTerm: '스마트홈 디지털 트윈',
    targetKeywords: [
      '스마트홈 디지털 트윈',
      '디지털 트윈 홈 오토메이션',
      '통합 홈 상태 모델',
      'home assistant 전체 집 추론',
      'llm 홈 상태 모델',
    ],
    leadAnswerBlock:
      '**홈 디지털 트윈은 엔티티, 센서 값, 파생 신호를 결합해 자동화나 로컬 LLM이 함께 조회할 수 있게 만든 실시간 집 상태 모델입니다.** 구매하는 제품이 아니라 Home Assistant 위에 직접 구성하는 신흥 패턴입니다.',
    quickAnswerTop: {
      ko: {
        question: '스마트홈 디지털 트윈이란 무엇인가요?',
        answer:
          '이 맥락에서 디지털 트윈이란 집의 상태를 실시간으로 결합한 모델을 의미합니다 — 모든 기기, 센서, 그리고 (융합된 재실 값 같은) 파생 신호가 함께 표현되어, 자동화나 LLM이 개별 엔티티를 하나씩 확인하는 대신 집 전체에 대해 한 번에 추론할 수 있습니다. 오늘날 이것은 Home Assistant의 기존 엔티티 데이터(그리고 설정해 둔 모든 센서 퓨전)를 기반으로 구축하는 패턴으로 이해하는 것이 가장 적절하며, 확립된 기성 제품이 아닙니다 — 기대치를 자신의 엔티티 데이터가 실제로 뒷받침할 수 있는 범위로 한정하세요.',
        bullets: [
          '집 상태의 통합된 실시간 모델이지, 구매하는 새로운 기기나 앱 하나가 아님',
          '기존 Home Assistant 엔티티와 이미 구축된 센서 퓨전을 기반으로 함',
          '자동화나 로컬 LLM이 엔티티별이 아니라 집 전체에 대해 한 번에 추론할 수 있게 함',
          '이는 신흥 패턴이지 확립된 제품 카테고리가 아님 — 그에 맞게 기대치를 설정할 것',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: "여기서 '디지털 트윈'이 의미하는 것", anchor: 'what-it-means' },
      { label: '이것이 이미 가진 것 위에 어떻게 구축되는가', anchor: 'builds-on-existing' },
      { label: "Home Assistant 내장 기능", anchor: 'built-in-building-blocks' },
      { label: '현재 상태와 기록', anchor: 'memory' },
      { label: '이것이 가능하게 하는 것', anchor: 'what-it-enables' },
      { label: '현재의 한계', anchor: 'limits' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '홈 디지털 트윈은 집의 엔티티, 센서, 파생 신호를 실시간으로 통합한 모델로, 자동화나 로컬 LLM이 함께 추론할 수 있으며, 새로운 제품이 아니라 기존 Home Assistant 데이터를 기반으로 구축됩니다.' },
      { type: 'plain-terms', content: '지금 당신의 스마트홈에는 문이 잠겼는지, 거실에 사람이 있는지, 온도가 몇 도인지 등 수십 개의 개별 정보가 흩어져 있습니다. 디지털 트윈이란 이 모든 것을 집의 하나의 실시간 그림으로 결합한다는 아이디어로, 로컬 AI 어시스턴트가 "지금 모든 게 정상인가"와 같은 질문에 당신이나 자동화가 각 항목을 개별적으로 확인하는 대신 전체 그림을 한 번에 보고 답할 수 있게 합니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '홈 디지털 트윈은 집 안의 모든 엔티티, 센서, 파생 신호를 실시간으로 결합한 모델을 의미하며, 별도의 제품이 아닙니다',
          '기존 Home Assistant 엔티티 데이터와 이미 설정해 둔 센서 퓨전(해당 가이드 참고) 위에 구축됩니다',
          "자동화나 로컬 LLM이 개별 엔티티를 확인하는 대신 '지금 뭔가 이상한 게 있는지'처럼 집 전체에 대해 한 번에 추론할 수 있게 합니다",
          '작성 시점 기준으로 이는 신흥하는 개념적 패턴이며, 확립된 기성 기능이 아닙니다 — 기대치를 낮게, 그리고 자신의 엔티티 데이터가 뒷받침하는 범위로 한정하세요',
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: "여기서 '디지털 트윈'이 의미하는 것",
        content:
          '**산업용 디지털 트윈 개념(물리적 장비의 실시간 소프트웨어 모델)에서 차용한 것으로, 가정용 버전은 각 엔티티의 현재 상태와 융합된 재실 정보 같은 파생 신호를 하나의 조회 가능한 표현으로 나타내는 것을 의미합니다 — 별개의 아이디어인 3D 시각 모델이 아닙니다.**',
        items: [
          '산업 분야에서 "디지털 트윈"이라는 용어는 흔히 상세한 시뮬레이션 모델을 의미합니다. 여기서 다루는 스마트홈 용법은 더 단순하며, 결합된 현재 상태의 스냅샷이지 예측 시뮬레이션이 아닙니다.',
          '이 구분은 중요합니다: 산업용 디지털 트윈이 할 수 있는 것처럼 홈 디지털 트윈이 미래 상태를 시뮬레이션하거나 예측할 것이라 기대하지 마세요 — 오늘날 현실적으로 이는 상태 집계 패턴입니다.',
          '가치는 상태를 시각화하는 것이 아니라 결합하는 데 있습니다 — 다만 대시보드 시각화는 그 위에 얹을 수 있는 합리적인 선택적 계층입니다.',
          '**홈 디지털 트윈이란 집의 상태를 실시간으로 통합해서 표현한 것으로 — 모든 엔티티, 센서 값, 그리고 (융합된 재실 정보 같은) 파생 신호를 하나의 모델로 결합하여, 자동화나 로컬 LLM이 각 엔티티를 따로 확인하는 대신 함께 조회하고 추론할 수 있게 합니다.** 이는 기존의 Home Assistant 설정 위에 구축되는 신흥 패턴이지, 구매하는 특정 제품이 아닙니다.',
        ],
      },
      buildsOnExisting: {
        id: 'builds-on-existing',
        title: '이것이 이미 가진 것 위에 어떻게 구축되는가',
        content:
          '**이미 Home Assistant를 상당히 완전한 엔티티 커버리지와 어느 정도의 센서 퓨전으로 설정해 두었다면, 기본적인 디지털 트윈을 위한 원재료 대부분을 이미 갖춘 것입니다 — 주로 추가해야 할 것은 그것들을 함께 조회하는 방법입니다.**',
        items: [
          'Home Assistant의 상태 머신은 이미 모든 엔티티의 현재 상태를 보관합니다 — 트윈 개념은 대체로 새로운 소스 데이터를 만드는 것이 아니라 이 데이터를 함께 집계하고 조회하는 것입니다.',
          '센서 퓨전(해당 가이드 참고)은 이미 "파생 신호" 계층의 일부를 생성합니다 — 융합된 재실 값은 디지털 트윈 스타일의 결합 신호의 간단한 예입니다.',
          '엔티티 목록에 접근할 수 있는 로컬 LLM(Ollama 통합 가이드 참고)은 이미 어느 정도 결합된 질문에 답할 수 있습니다 — "뭔가 이상한 게 있는지" 물어보고 여러 엔티티를 확인하게 하는 것은 공식적인 "트윈" 시스템을 구축하지 않고도 가능한 기본적인 디지털 트윈 스타일의 상호작용입니다.',
        ],
      },
      builtInBuildingBlocks: {
        id: 'built-in-building-blocks',
        title: "지금 바로 쓸 수 있는 Home Assistant 내장 기능",
        content:
          '**Home Assistant의 공식 MCP 서버 통합(2025.2에서 도입)은 이미 기반 기능의 일부를 제공합니다. 기본 제공 AI 도구 세트는 두 가지입니다. "Device control"은 음성 어시스턴트에 노출한 엔티티만 읽고 제어하며, "Home Assistant"는 모든 엔티티, 로그, 기록을 읽고 어떤 동작이든 수행할 수 있습니다(관리자 전용).**',
        items: [
          '기본 설정에서 메인 URL(/api/mcp)은 모든 도구 세트를 제공하며 관리자 계정이 필요합니다. 여기에 연결한 클라이언트는 Assist 노출 목록에 제한되지 않고 변경도 할 수 있습니다. 예전에 설치한 환경은 다를 수 있으니 설정 > 시스템 > AI에서 확인하세요. Home Assistant 도구 자체는 확인을 요청하지 않으므로 클라이언트의 승인 요청을 켜 두세요.',
          '클라이언트를 노출된 엔티티로 제한하려면 Device control URL(/api/mcp/assist)에 연결하세요. 이 경우에도 해당 기기는 제어할 수 있습니다. 클라이언트는 관리자 권한이 없는 별도 계정으로 로그인하세요. URL만으로는 권한 경계가 되지 않으며, 관리자 로그인은 다른 URL도 사용할 수 있습니다. 읽기 전용으로 쓰려면 메인 URL에서 "Expose all AI tools"를 끄고 Device control만 선택한 뒤 "Read-only"를 켜세요. 그 계정이 메인 URL을 사용하려면 설정 > 시스템 > AI에서 "Main URL" 옆의 "Configure"를 열고 "Require an administrator account"도 꺼야 합니다.',
          'URL이 Device control을 노출하면 서버는 homeassistant://assist/context-snapshot 도 제공합니다. 노출된 엔티티의 현재 상태를 담은 읽기 전용 스냅샷으로, 이 글이 설명하는 통합 상태에 가장 가까운 공식 기능입니다.',
          '먼저 [노출된 엔티티](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/)를 점검하세요. 기본적으로 흔한 종류의 새 엔티티는 Assist에 자동으로 노출되며, 차고 문과 동작·재실 센서도 포함됩니다. 도어록과 경보 패널은 자동으로 노출되지 않습니다. 다만 잠금 상태 센서는 자동으로 노출됩니다.',
          '클라우드에서 호스팅되는 AI 앱을 쓰려면 인스턴스가 인터넷에서 접근 가능해야 하며, 앱이 읽은 내용은 해당 업체로 전송됩니다. 데이터를 집 안에 두려면 AI 모델과 클라이언트를 자신의 네트워크에서 실행하세요.',
          "[Home Assistant MCP 서버 문서](https://www.home-assistant.io/integrations/mcp_server/) — 위 내용의 출처입니다.",
        ],
      },
      memory: {
        id: 'memory',
        title: '트윈이 기억하는 것: 현재 상태와 기록',
        content:
          '**현재 상태 스냅샷만으로는 외출한 뒤 무엇이 바뀌었는지 알 수 없습니다. 그러려면 기록이 필요하며, Home Assistant는 이를 현재 상태와 별도로 저장합니다.**',
        items: [
          '기본적으로 Recorder는 엔티티의 상세 기록을 10일 동안 보관한 뒤 삭제합니다.',
          '상태 클래스가 measurement, total, total_increasing인 센서에는 장기 통계도 있습니다. 시간 단위 값이며 자동으로 삭제되지 않습니다.',
          '컨텍스트 스냅샷은 현재 상태만 다룹니다. 과거 값은 기록 패널에서 볼 수 있고, "Home Assistant" 도구 세트는 로그와 기록을 읽을 수 있습니다. 다만 기록 도구는 통계를 반환하며, 문 열림 같은 개별 변화는 반환하지 않습니다.',
          '기록에는 사람이 집에 있던 시간과 문이 열린 시간이 드러날 수 있으므로 민감한 정보로 다루세요. 필요 없는 엔티티는 Recorder에서 제외하고 백업을 보호하세요.',
          '[기록 문서](https://www.home-assistant.io/integrations/history/)와 [Recorder 문서](https://www.home-assistant.io/integrations/recorder/) — 이 섹션의 출처입니다.',
        ],
      },
      whatItEnables: {
        id: 'what-it-enables',
        title: '이것이 가능하게 하는 것',
        content:
          '**실질적인 이점은 "모든 게 정상인가", "내가 나간 뒤 무엇이 바뀌었나"처럼 여러 엔티티를 하나씩 확인하는 대신 함께 종합해야 하는 집 전체 질문에 답하거나 이를 중심으로 자동화하는 것입니다.** 무엇이 바뀌었는지 묻는 질문에는 현재 상태뿐 아니라 저장된 기록이 필요합니다.',
        items: [
          '범위가 잘 정해진 엔티티 목록을 가진 로컬 LLM 자동화(관련된 모델 크기 트레이드오프는 소형 언어 모델 가이드 참고)는 이런 종합 질문에 직접 답할 수 있습니다.',
          '모델이나 자동화 로직이 고립된 하나의 엔티티 임계값이 아니라 비교할 수 있는 정상 상태의 결합된 시각을 가지고 있을 때, "뭔가 이상하면 알려줘" 같은 이상 감지형 자동화가 더 다루기 쉬워집니다.',
          '이는 특정 자동화를 대체하는 것이 아니라 보완하는 것입니다 — 디지털 트윈 스타일의 조회는 목표가 명확한 자동화를 대체하기보다 보완합니다.',
        ],
      },
      limits: {
        id: 'limits',
        title: '현재의 한계',
        content:
          '**이는 신흥 패턴이지 성숙한 제품 카테고리가 아닙니다 — 완성된 기성 "디지털 트윈" 기능을 찾기보다는 기존 Home Assistant 데이터와 LLM 통합으로 직접 구축해야 한다고 예상하세요.**',
        items: [
          '이 글에서 설명하는 통합 상태 모델을 제공하는 확립된 제품은 알려진 바가 없습니다. 이 글은 특정 제품 번호가 아니라 기존 요소(Home Assistant, 센서 퓨전, 로컬 LLM)로 조립하는 아키텍처 패턴을 설명합니다.',
          '"뭔가 이상한 게 있는지" 같은 추론은 특정 집에서 "정상"이 얼마나 잘 정의되어 있는지에 크게 좌우되며, 이는 기성으로 자동 작동하기보다 어느 정도 수동 조정이 필요합니다.',
          '이 분야의 개념적 주장은 신중하게 다루세요 — 오늘날의 가치는 실질적이지만 소박합니다: 이미 가지고 있는 데이터에 대한 더 나은 결합 조회이지, 근본적으로 새로운 기능이 아닙니다.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '홈 디지털 트윈은 구매할 수 있는 제품인가요?', a: '오늘날 확립된 전용 제품으로는 존재하지 않습니다 — 기존 Home Assistant 설정, 센서 퓨전, 로컬 LLM 통합으로 구축하는 아키텍처 패턴입니다.' },
          { q: '디지털 트윈을 가지려면 센서 퓨전이 필요한가요?', a: '엄격히 필수는 아니지만, 센서 퓨전(해당 가이드 참고)은 결합 모델을 개별 엔티티 상태 원본만보다 더 유용하게 만드는 파생 신호 계층의 일부를 제공합니다.' },
          { q: '이것이 3D 평면도 시각화와 같은 것인가요?', a: '아니요 — 이 글은 데이터 모델 개념(실시간 상태 결합)을 다루며, 때때로 마찬가지로 "디지털 트윈"이라 불리는 별개의 다른 개념인 시각적/공간적 표현이 아닙니다. 이 이름으로 제공되는 앱은 3D 보기일 수도 있습니다. 예를 들어 Homey 앱 [Digital Twin](https://homey.app/ko-kr/app/eu.paulkok.digitaltwin/)은 집의 3D 모델에 기기 상태를 표시합니다.' },
          { q: '공식 시스템 없이도 로컬 LLM이 이미 이런 일의 일부를 할 수 있나요?', a: '네 — 엔티티 목록에 접근할 수 있는 로컬 LLM은 이미 일부 결합된 집 전체 질문에 직접 답할 수 있으며, 이는 여기서 설명한 패턴의 기본 버전입니다.' },
          { q: '일반적인 스마트홈에 이것을 구축할 가치가 있나요?', a: '엔티티가 많고 기존 센서 퓨전이 있는 고급 설정에서 더 관련성이 높으며, 그런 경우 데이터를 수동으로 결합하는 것은 번거롭습니다. 더 작은 설정에서는 몇 개의 엔티티를 직접 확인하는 것이 이 패턴을 구축하는 것보다 더 간단할 수 있습니다.' },
          { q: "Home Assistant에는 상태를 합쳐 보여주는 내장 스냅샷이 있나요?", a: '부분적으로 있습니다. Home Assistant MCP 서버의 URL이 Device control을 노출하면, 노출된 엔티티의 읽기 전용 컨텍스트 스냅샷을 제공합니다. 현재 상태만 다루며 기록이나 예측은 없습니다.' },
          { q: 'Home Assistant에서 우리 집 평면도에 기기를 표시하려면 어떻게 하나요?', a: '평면도 화면은 같은 엔티티 위에 얹는 보기 계층입니다. 추가 소프트웨어 없이는 기본 제공 [Picture elements 카드](https://www.home-assistant.io/dashboards/picture-elements/)로 평면도 같은 이미지 위에 좌표를 지정해 아이콘, 글자, 버튼을 배치할 수 있습니다. 커뮤니티 프로젝트로는 SVG 도면의 객체에 엔티티를 연결하는 [ha-floorplan](https://github.com/ExperienceLovelace/ha-floorplan), 방을 직접 그려 3D로 보는 [NextFloor](https://github.com/therealMRBK/NextFloor)와 [Diorama](https://github.com/CarlesRojas/ha-diorama)가 있습니다. GitHub 기준 마지막 업데이트(2026년 12월 19일 확인)는 NextFloor 2026년 12월 16일, Diorama 2026년 12월 2일, ha-floorplan 2026년 9월 13일(3개월 이상 전)입니다. 세 가지 모두 제3자 소프트웨어이므로 설치 전에 각 프로젝트 설명을 확인하세요.' },
          { q: '삼성 SmartThings 맵 뷰나 LG ThinQ 3D 홈뷰가 홈 디지털 트윈인가요?', a: '두 기능은 평면도 위에서 기기를 보고 다루는 제조사 앱 화면이며, 이 글이 말하는 "자동화나 로컬 LLM이 조회하는 상태 모델"과는 초점이 다릅니다. [삼성 영국 지원 페이지](https://www.samsung.com/uk/support/apps-services/what-is-the-smartthings-map-view/)(2024년 12월 10일 갱신)에 따르면 SmartThings 맵 뷰는 평면도를 가상 이미지로 만들어 연결 기기를 모아 실시간으로 보여주며, 휴대폰은 Android 10 이상(RAM 6GB 이상) 또는 iOS 16 이상(RAM 3GB 이상, A12 Bionic 이상) 등의 조건이 있습니다. LG ThinQ의 3D 홈뷰는 [2024년 8월 27일 출시 안내](https://www.lge.co.kr/support/software-SW20240827414003) 기준으로 공간별 가전과 조명 상태, 에너지 사용량을 보여주며 아파트·오피스텔 등 공동주택만 생성할 수 있고 RAM 6GB 미만 단말은 지원하지 않습니다. [2025년 5월 21일 안내](https://www.lge.co.kr/support/software-SW20250521481001)에서는 평면도 직접 그리기가 추가됐습니다. 지원 기기와 조건은 지역, 모델, 앱 버전에 따라 다를 수 있습니다(2026년 12월 19일 확인).' },
          { q: "기기의 보증서, 사용 설명서, 수리 이력은 어디에 두어야 합니까?", a: "디지털 트윈에는 두지 않습니다. 디지털 트윈은 실시간 상태를 나타내고, 보증서·사용 설명서·수리 이력은 기기별로 오래 보관하는 기록입니다. 집 유지관리 앱 [Homaic](https://homaic.io)이 그런 기록을 제공합니다. 오픈소스 [Home Assistant 연동](https://github.com/homaic/ha-homaic)(Apache-2.0, 마지막 커밋 2026년 12월 16일)은 각 기기의 이름, 제조사, 모델, 일련번호, 버전, 영역을 Homaic 계정으로 보냅니다. README에 따르면(2026년 12월 29일 확인) 엔티티 ID나 이름, 그 밖의 상태, MAC 주소는 보내지 않으며, 배터리 부족(15% 이하)과 교체 시기가 된 필터(10% 이하)는 작업으로 전송됩니다. Homaic 계정이 필요하며, [개인정보 처리방침](https://homaic.io/privacy)(버전 0.12, 2026년 12월 29일 확인)에 따르면 AI 처리는 기본으로 켜져 있고 설정에서 끌 수 있습니다. 연결하기 전에 확인하십시오." },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[스마트홈에서의 센서 퓨전](/ko/smart-home/sensor-fusion-smart-home) — 이것이 기반으로 삼는 파생 신호 계층',
          '[로컬 LLM으로 스마트홈 운영하기](/ko/smart-home/local-llm-smart-home-complete-guide) — 결합된 상태 위의 추론 계층',
          '[Ollama를 Home Assistant에 연결하기: 로컬 AI 어시스턴트](/ko/smart-home/home-assistant-ollama-integration) — 엔티티 접근 통합',
          '[스마트홈 제어를 위한 소형 언어 모델](/ko/smart-home/local-small-language-models-smart-home) — 이런 종류의 추론을 위한 모델 크기 트레이드오프',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '홈 디지털 트윈과 Home Assistant (2026년)',
      description: '홈 디지털 트윈 해설: 자동화와 로컬 LLM이 추론에 활용할 수 있는, 기존 Home Assistant 데이터를 기반으로 한 실시간 통합 홈 상태 모델.',
      url: 'https://www.promptquorum.com/ko/smart-home/home-digital-twin-explained',
      inLanguage: 'ko',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: '홈 디지털 트윈' }, { '@type': 'Thing', name: '전체 집 상태 모델' }],
      'proficiencyLevel': 'Advanced',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        { '@type': 'Question', name: '홈 디지털 트윈은 구매할 수 있는 제품인가요?', acceptedAnswer: { '@type': 'Answer', text: '오늘날 확립된 전용 제품으로는 존재하지 않습니다 — 기존 Home Assistant 설정, 센서 퓨전, 로컬 LLM 통합으로 구축하는 아키텍처 패턴입니다.' } },
        { '@type': 'Question', name: '디지털 트윈을 가지려면 센서 퓨전이 필요한가요?', acceptedAnswer: { '@type': 'Answer', text: '엄격히 필수는 아니지만, 센서 퓨전(해당 가이드 참고)은 결합 모델을 개별 엔티티 상태 원본만보다 더 유용하게 만드는 파생 신호 계층의 일부를 제공합니다.' } },
        { '@type': 'Question', name: '이것이 3D 평면도 시각화와 같은 것인가요?', acceptedAnswer: { '@type': 'Answer', text: '아니요 — 이 글은 데이터 모델 개념(실시간 상태 결합)을 다루며, 때때로 마찬가지로 "디지털 트윈"이라 불리는 별개의 다른 개념인 시각적/공간적 표현이 아닙니다. 이 이름으로 제공되는 앱은 3D 보기일 수도 있습니다. 예를 들어 Homey 앱 Digital Twin은 집의 3D 모델에 기기 상태를 표시합니다.' } },
        { '@type': 'Question', name: '공식 시스템 없이도 로컬 LLM이 이미 이런 일의 일부를 할 수 있나요?', acceptedAnswer: { '@type': 'Answer', text: '네 — 엔티티 목록에 접근할 수 있는 로컬 LLM은 이미 일부 결합된 집 전체 질문에 직접 답할 수 있으며, 이는 여기서 설명한 패턴의 기본 버전입니다.' } },
        { '@type': 'Question', name: '일반적인 스마트홈에 이것을 구축할 가치가 있나요?', acceptedAnswer: { '@type': 'Answer', text: '엔티티가 많고 기존 센서 퓨전이 있는 고급 설정에서 더 관련성이 높으며, 그런 경우 데이터를 수동으로 결합하는 것은 번거롭습니다. 더 작은 설정에서는 몇 개의 엔티티를 직접 확인하는 것이 이 패턴을 구축하는 것보다 더 간단할 수 있습니다.' } },
        { '@type': 'Question', name: 'Home Assistant에는 상태를 합쳐 보여주는 내장 스냅샷이 있나요?', acceptedAnswer: { '@type': 'Answer', text: '부분적으로 있습니다. Home Assistant MCP 서버의 URL이 Device control을 노출하면, 노출된 엔티티의 읽기 전용 컨텍스트 스냅샷을 제공합니다. 현재 상태만 다루며 기록이나 예측은 없습니다.' } },
        { '@type': 'Question', name: 'Home Assistant에서 우리 집 평면도에 기기를 표시하려면 어떻게 하나요?', acceptedAnswer: { '@type': 'Answer', text: '평면도 화면은 같은 엔티티 위에 얹는 보기 계층입니다. 추가 소프트웨어 없이는 기본 제공 Picture elements 카드로 평면도 같은 이미지 위에 좌표를 지정해 아이콘, 글자, 버튼을 배치할 수 있습니다. 커뮤니티 프로젝트로는 SVG 도면의 객체에 엔티티를 연결하는 ha-floorplan, 방을 직접 그려 3D로 보는 NextFloor와 Diorama가 있습니다. GitHub 기준 마지막 업데이트(2026년 12월 19일 확인)는 NextFloor 2026년 12월 16일, Diorama 2026년 12월 2일, ha-floorplan 2026년 9월 13일(3개월 이상 전)입니다. 세 가지 모두 제3자 소프트웨어이므로 설치 전에 각 프로젝트 설명을 확인하세요.' } },
        { '@type': 'Question', name: '삼성 SmartThings 맵 뷰나 LG ThinQ 3D 홈뷰가 홈 디지털 트윈인가요?', acceptedAnswer: { '@type': 'Answer', text: '두 기능은 평면도 위에서 기기를 보고 다루는 제조사 앱 화면이며, 이 글이 말하는 "자동화나 로컬 LLM이 조회하는 상태 모델"과는 초점이 다릅니다. 삼성 영국 지원 페이지(2024년 12월 10일 갱신)에 따르면 SmartThings 맵 뷰는 평면도를 가상 이미지로 만들어 연결 기기를 모아 실시간으로 보여주며, 휴대폰은 Android 10 이상(RAM 6GB 이상) 또는 iOS 16 이상(RAM 3GB 이상, A12 Bionic 이상) 등의 조건이 있습니다. LG ThinQ의 3D 홈뷰는 2024년 8월 27일 출시 안내 기준으로 공간별 가전과 조명 상태, 에너지 사용량을 보여주며 아파트·오피스텔 등 공동주택만 생성할 수 있고 RAM 6GB 미만 단말은 지원하지 않습니다. 2025년 5월 21일 안내에서는 평면도 직접 그리기가 추가됐습니다. 지원 기기와 조건은 지역, 모델, 앱 버전에 따라 다를 수 있습니다(2026년 12월 19일 확인).' } },
        { '@type': 'Question', name: "기기의 보증서, 사용 설명서, 수리 이력은 어디에 두어야 합니까?", acceptedAnswer: { '@type': 'Answer', text: "디지털 트윈에는 두지 않습니다. 디지털 트윈은 실시간 상태를 나타내고, 보증서·사용 설명서·수리 이력은 기기별로 오래 보관하는 기록입니다. 집 유지관리 앱 Homaic이 그런 기록을 제공합니다. 오픈소스 Home Assistant 연동(Apache-2.0, 마지막 커밋 2026년 12월 16일)은 각 기기의 이름, 제조사, 모델, 일련번호, 버전, 영역을 Homaic 계정으로 보냅니다. README에 따르면(2026년 12월 29일 확인) 엔티티 ID나 이름, 그 밖의 상태, MAC 주소는 보내지 않으며, 배터리 부족(15% 이하)과 교체 시기가 된 필터(10% 이하)는 작업으로 전송됩니다. Homaic 계정이 필요하며, 개인정보 처리방침(버전 0.12, 2026년 12월 29일 확인)에 따르면 AI 처리는 기본으로 켜져 있고 설정에서 끌 수 있습니다. 연결하기 전에 확인하십시오." } },
      ],
    },
  },
}
