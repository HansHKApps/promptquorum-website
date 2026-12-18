import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-en.webp',
    title: 'Radar Presence Sensing: Room Occupancy Without a Camera (2026)',
    seoTitle: 'Radar Presence Sensor: Detect People, No Camera (2026)',
    // Verified 2026-07-16 against Aqara's own spec page ([us.aqara.com/pages/product-specs/presence-sensor-fp-2](https://us.aqara.com/pages/product-specs/presence-sensor-fp-2)),
    // major US retailer listings (Amazon, Best Buy, Home Depot) for the Aqara FP2, and SmartHomeScene's
    // mmWave sensor module roundup + ESPHome's own LD2410 component docs for the Hi-Link LD2410/LD2410C/LD2450
    // DIY chips. Exact retail price fluctuates by retailer/promo — the range below is a checked snapshot, not
    // a fixed figure.
    intro:
      'mmWave radar sensors detect room occupancy and even micro-movements like breathing without capturing any image, making them a more privacy-respecting alternative to a camera for presence-based automation. The Aqara FP2 ($82.99 list price in Aqara\'s US store on 18 December 2026) is a ready-made option, while Hi-Link\'s LD2410/LD2410C/LD2450 modules (a DIY ESPHome build with an LD2410C and an ESP32 board starts at about $10 in parts, an estimate that varies by seller) are the common lower-cost route. This article covers how radar presence sensing works, which module to choose, where to mount it, where it beats a camera or a motion sensor, and how to fit it into Home Assistant.',
    metaDescription:
      'Radar presence sensors notice a person sitting still without a camera. Compare LD2410C, LD2450, Aqara FP2 and FP300 on price, power and placement.',
    twitterDescription:
      'mmWave radar sensors detect room occupancy without a camera — more accurate than PIR motion sensors, more private than a camera.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    audience: 'Smart home owners wanting accurate presence detection without adding a camera',
    primaryTerm: 'radar presence sensor smart home',
    targetKeywords: [
      'radar presence sensor smart home',
      'mmwave occupancy sensor no camera',
      'room presence detection without camera',
      'radar sensor home assistant',
      'privacy occupancy sensor',
    ],
    leadAnswerBlock:
      '**A radar (mmWave) presence sensor notices an occupied room, even someone sitting still, without capturing an image. That beats a PIR motion sensor for still people and is more private than a camera. Ready-made: Aqara FP2. DIY: Hi-Link LD2410C with an ESP32.**',
    quickAnswerTop: {
      en: {
        question: 'Can I detect room occupancy without a camera?',
        answer:
          'Yes — mmWave radar presence sensors detect whether someone is in a room, including when they\'re sitting still, by sensing motion and micro-movement (like breathing) via radio waves, without capturing any image. This solves the main limitation of passive-infrared (PIR) motion sensors, which stop detecting a stationary person after a short timeout. The Aqara FP2 ($82.99 list price in Aqara\'s US store, wired, Wi-Fi + Bluetooth, no hub required) is a ready-to-use option that pairs with Home Assistant locally via the HomeKit Controller integration; Hi-Link\'s LD2410/LD2410C/LD2450 modules (a DIY LD2410C build with an ESP32 board starts at about $10 in parts) are the cheaper, more hands-on path with native ESPHome support.',
        bullets: [
          'Radar sensors detect stationary occupancy, not just motion — solves PIR\'s "stops detecting when still" problem',
          'No image is captured — more private than a camera for presence detection',
          'Aqara FP2: $82.99 list price, ready-to-use, pairs with Home Assistant locally via HomeKit Controller',
          'Hi-Link LD2410/LD2410C/LD2450: DIY ESPHome build from about $10 in parts with an LD2410C, native ESPHome component support',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'How Radar Presence Sensing Works', anchor: 'how-it-works' },
      { label: 'Radar vs PIR Motion vs Camera', anchor: 'radar-vs-alternatives' },
      { label: 'Which Radar Module or Sensor to Choose', anchor: 'which-module' },
      { label: 'Placement Decides How Reliable Radar Is', anchor: 'placement' },
      { label: 'Home Assistant Integration', anchor: 'ha-integration' },
      { label: 'Camera-Free Monitoring', anchor: 'camera-free-security' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Radar (mmWave) presence sensors detect room occupancy, including a stationary person, without capturing an image — more accurate than motion sensors and more private than a camera.' },
      { type: 'plain-terms', content: 'A regular motion sensor only notices when something moves, so it can think a room is empty even while you\'re sitting still reading. A radar sensor uses radio waves instead of light and can pick up tiny movements such as breathing, so it can notice someone sitting still, all without taking a picture of the room.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'mmWave radar sensors detect occupancy including a stationary person, unlike PIR motion sensors which need movement to trigger',
          'No image is captured — presence data only, which is more private than a camera for this use case',
          'Ready-to-use option: Aqara FP2 ($82.99 list price, wired, no hub required, pairs locally via HomeKit Controller). DIY option: Hi-Link LD2410/LD2410C/LD2450 (from about $10 in parts with an LD2410C and ESP32 board, native ESPHome support)',
          'Integrates into Home Assistant as a standard presence/occupancy entity, usable in any automation the same way a motion sensor would be',
          'See the sensor fusion guide for combining radar with other sensor types to reduce false positives further',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'How Radar Presence Sensing Works',
        content:
          '**A radar sensor emits low-power radio waves and measures the reflections to detect movement and even micro-movements like breathing, which is what lets it register a stationary person as "present" rather than timing out.**',
        items: [
          'This is fundamentally different from a passive-infrared (PIR) motion sensor, which only detects heat-signature changes from movement and cannot distinguish a stationary occupant from an empty room.',
          'Because it works with radio waves rather than light or images, a radar module does not need a window in its case: Hi-Link says the LD2410C can work hidden inside a housing without holes, as long as the housing passes 24 GHz signals and contains no metal.',
          'Some radar sensors report distance and zone information in addition to a simple occupied/unoccupied state, letting automations react to where in a room someone is, not just whether the room is occupied — the Aqara FP2, for example, divides a monitored room into up to 30 zones and can track up to 5 people simultaneously. Aqara states these figures for wall mounting, in rooms of up to 40 m², with best results for no more than three people.',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: 'Radar vs PIR Motion vs Camera',
        content:
          '**Choose radar when you need accurate stationary-occupancy detection without a camera; choose PIR motion sensors for simple, low-cost trigger-on-movement automations; choose a camera when you need to identify what or who is present, not just whether the room is occupied.**',
        items: [
          'PIR motion sensors are cheaper and sufficient for automations that only need to detect movement, like a hallway light that turns on when you walk through — they aren\'t suited to "keep the lights on while someone is sitting still" automations without workarounds.',
          'A camera (see the local AI security camera guide) can identify specific objects or people, which radar cannot — use a camera when identification matters, not just presence.',
          'Radar sensors record no images, so automations that only need to know "is someone here" do not require a camera in rooms like bedrooms or bathrooms. Presence data itself can still reveal when you are home, so keep it local where you can.',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: 'Which Radar Module or Sensor to Choose',
        content:
          '**For a first DIY sensor that has to notice someone sitting still, start with the LD2410C. Choose the LD2450 for positions of moving people, the Aqara FP2 for a finished zone sensor, and the FP300 where there is no socket.**',
        columns: ['Option', 'Radar', 'What it reports', 'Power'],
        rows: [
          { 'Option': 'Hi-Link LD2410C', 'Radar': '24 GHz', 'What it reports': 'Moving and still, distance', 'Power': '5 V, 79 mA average' },
          { 'Option': 'Hi-Link LD2450', 'Radar': '24 GHz', 'What it reports': 'Position of 3 moving targets', 'Power': '5 V, 120 mA average' },
          { 'Option': 'Aqara FP2', 'Radar': 'mmWave', 'What it reports': 'Up to 30 zones, 5 people', 'Power': 'Wired, USB-C' },
          { 'Option': 'Aqara FP300', 'Radar': 'PIR + 60 GHz', 'What it reports': 'Presence up to 6 m', 'Power': '2x CR2450 battery' },
        ],
        items: [
          'The LD2410C manual covers moving, standing, sitting and lying people. Its specification table lists an adjustable range of 0.75–6 m, while its introduction says up to 5 m.',
          'The LD2450 is a motion target tracking module: it reports position and speed of up to three targets within 6 m. It is built around movement, so it is not the safer first choice for a person who stays completely still.',
          'Cheap does not mean low power: at 79 mA and 120 mA average on 5 V, both modules suit USB or mains adapters, and the manuals ask for a supply of more than 200 mA. For battery operation, look at a finished battery sensor such as the FP300.',
          'ESPHome has a built-in component for both: the LD2410 one exposes moving and still presence, distance and per-gate sensitivity; the LD2450 one exposes target positions and configurable zones.',
        ],
      },
      placement: {
        id: 'placement',
        title: 'Placement Decides How Reliable Radar Is',
        content:
          '**Many false triggers come from things that move, reflect strongly or sit behind the sensor, so mounting and tuning matter as much as the module.**',
        items: [
          'Hi-Link’s manuals name pets, swinging curtains, large plants facing an air outlet, air conditioners, fans and strong reflectors as sources of interference.',
          'For the LD2410C, the manual suggests ceiling mounting at 2.6–3 m or wall mounting at 1.5–2 m; for the LD2450, wall mounting at 1.5–2 m.',
          'The LD2410C can pick up movement behind the module; the manual suggests a metal shield there, and the cover in front must not contain metal.',
          'Set range and sensitivity for each room. ESPHome’s LD2410 background calibration needs firmware V2.44 or newer and nobody in the room.',
          'The LD2410C has Bluetooth with the default password HiLink: change it or turn Bluetooth off, so that people nearby cannot alter the settings.',
          'Do not point several 24 GHz radar modules at each other.',
        ],
        callouts: [{ type: 'warning', text: 'Humid rooms: Aqara rates the FP2 sensor IPX5 but says its USB-A power adapter and the wall outlet should be waterproof. Do not open mains adapters or change fixed wiring, and follow local electrical rules. This is general information, not electrical advice; ask a qualified electrician if unsure. A self-built ESP32 sensor has no moisture rating; do not use it in bathrooms or other wet areas.' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Home Assistant Integration',
        content:
          '**A radar presence sensor typically integrates into Home Assistant as a binary occupancy sensor (and sometimes additional zone/distance sensors), usable in any automation the same way a motion sensor entity would be.**',
        items: [
          'The Aqara FP2 connects over Wi-Fi (2.4GHz) plus Bluetooth, and pairs with Home Assistant through the local HomeKit Controller integration — no Aqara hub is required; Aqara notes that some newer features may require an Aqara subscription. Hi-Link LD2410/LD2410C/LD2450-based DIY builds run on an ESP32 with ESPHome, which is local by design. Check the specific product\'s integration method before buying if local control matters to you — not every radar sensor on the market avoids a cloud dependency.',
          'Because the entity behaves like a standard presence sensor, existing automations built around motion sensors can often be adapted to a radar sensor with minimal changes — replace the trigger entity, keep the automation logic.',
          'Combining radar with other sensor types (contact sensors, a camera, audio) via sensor fusion can reduce false positives further — see the sensor fusion in the smart home guide.',
          'Battery-powered option: the Aqara FP300 combines PIR and 60 GHz mmWave radar, runs on two CR2450 cells (Aqara claims about 3 years on Zigbee, about 2 years on Thread) and lists at $49.99 in Aqara\'s US store (list price on 18 December 2026), with a claimed range of up to 6 m. It pairs through a Zigbee coordinator, or over Thread with a Matter controller that supports Thread, instead of Wi-Fi, which suits rooms without a nearby power outlet.',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: 'Camera-Free Monitoring: Loitering and Sensitive Areas',
        content:
          '**Radar can raise an alert when a room has been occupied longer than expected, or when movement appears in a room that should be empty, without any image ever being captured — but it reports that someone is there, never who or what they are.**',
        items: [
          'Loitering and overstay alerts are timer logic on top of a presence sensor: in Home Assistant, trigger when the presence entity stays on longer than a set time, for example a bathroom occupied for 30 minutes.',
          'For an empty-room alert, arm the automation only in away or night mode and notify when a radar entity in that room or zone turns on. Radar can mistake pets or moving objects for people unless you tune zones and sensitivity, so test for false alarms before relying on it as an alarm.',
          'Radar sensors such as the Aqara FP2 reach Home Assistant and HomeKit, which can send the notifications. Whether a professionally monitored alarm provider accepts third-party presence sensors depends on the provider, so ask before buying.',
          'Presence data can still be personal data when it is tied to a person or used to monitor employees or residents. In the EU, monitoring in a workplace or care facility can require a legal basis, notice and works-council involvement even without a camera; get legal advice before deploying it outside your own home.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Does a radar sensor capture any images?', a: 'No — radar presence sensors detect occupancy via radio wave reflection, not image capture. This is the core privacy advantage over a camera for presence detection.' },
          { q: 'Can radar sensors detect a person who is sitting completely still?', a: 'Yes — this is the main advantage over PIR motion sensors, which rely on movement and typically time out when someone stops moving. Radar can detect micro-movements like breathing to register continued occupancy.' },
          { q: 'How much do radar presence sensors cost?', a: 'In Aqara\'s US store on 18 December 2026, the FP2 lists at $82.99 and the battery-powered FP300 at $49.99; other sellers\' prices differ. A DIY build using a Hi-Link LD2410, LD2410C or LD2450 module with an ESP32 board starts at about $10 in parts for the LD2410C version: on 18 December 2026, LCSC listed the LD2410C-P module at $5.10 for one unit and Seeed the XIAO ESP32-C3 board at $4.90. Shipping and a USB power supply are extra, and marketplace sellers can charge noticeably more. Check current listings before buying.' },
          { q: 'Do radar sensors work through walls or doors?', a: 'To a limited, unreliable degree — a user in the Home Assistant community thread on the Hi-Link LD2410 (linked under Sources) notes that radar goes through walls, especially thin wooden ones, which can cause false positives rather than useful detection. Don\'t design an automation around deliberate through-wall sensing; tune the detection range and sensitivity down if you\'re seeing triggers from an adjacent room.' },
          { q: 'Is a radar sensor better than a PIR motion sensor for every use case?', a: 'No — PIR sensors are cheaper and perfectly adequate for simple trigger-on-movement automations. Radar is worth the added cost specifically when you need accurate stationary-occupancy detection.' },
          { q: 'Can I use a radar sensor for security instead of a camera?', a: 'Radar can detect presence/intrusion but cannot identify who or what triggered it the way a camera can — for security applications requiring identification, a camera (or radar plus camera together via sensor fusion) is the more complete solution.' },
          { q: 'Does a radar sensor need internet access to work?', a: 'This depends on the specific product\'s integration — check whether it uses a local integration (Zigbee, ESPHome) versus a cloud-dependent app before buying if offline reliability matters to you.' },
          { q: 'Can radar detect loitering without a camera?', a: 'Yes, in the sense of detecting that a space has been continuously occupied for longer than a set time: a presence sensor plus a timer. It cannot tell who is there or what they are doing, so it suits overstay alerts in bathrooms or storage rooms, not identification.' },
          { q: 'Can a home security provider monitor indoor movement without a camera?', a: 'Radar and PIR sensors can supply indoor presence alerts through Home Assistant or HomeKit notifications. Whether a professionally monitored alarm service accepts third-party presence sensors depends on the provider, so ask before buying.' },
          { q: 'Which radar sensor module should I use for presence detection?', a: 'For a person who may sit completely still, start with the Hi-Link LD2410C, whose manual covers moving and stationary presence. Choose the LD2450 when you need the positions of up to three moving targets, and a finished sensor such as the Aqara FP2 or FP300 if you do not want to build one.' },
          { q: 'Is there a cheap, low-power radar sensor for human detection?', a: 'Cheap, yes: a DIY build with an LD2410-class module and an ESP32 board starts at about $10 in parts, an estimate that varies by seller. Low power, not really: the LD2410C manual lists 79 mA average at 5 V and the LD2450 manual 120 mA, so plan on USB or mains power. For battery use, a finished PIR plus radar sensor such as the Aqara FP300 fits better.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Sensor Fusion in the Smart Home](/smart-home/sensor-fusion-smart-home-2027) — combining radar with other sensor types',
          '[Local AI Security Cameras with Frigate](/smart-home/local-ai-security-camera) — the identification alternative to presence-only radar',
          '[Smart Home Privacy Risks](/smart-home/smart-home-privacy-risks) — the broader privacy context radar sensing addresses',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Aqara: FP2 Presence Sensor – product page](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – product page](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[Aqara US store: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[Aqara US store: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – manual v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – manual v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – component documentation](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – component documentation](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: HomeKit Device integration](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Home Assistant Community: LD2410 ESPHome tips (user report)](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Radar Presence Sensing: Room Occupancy Without a Camera (2026)',
      description: 'Radar presence sensors for room occupancy detection without a camera: how mmWave sensing works and where it beats motion sensors or cameras.',
      url: 'https://www.promptquorum.com/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Radar presence sensor' }, { '@type': 'Thing', name: 'mmWave sensing' }, { '@type': 'Thing', name: 'Occupancy detection' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-de.webp',
    title: 'Radarpräsenzsensorik: Raumbelegung ohne Kamera (2026)',
    seoTitle: 'Radar-Präsenzmelder ohne Kamera: Module & Preise (2026)',
    intro:
      'mmWave-Radarsensoren erkennen Raumbelegung und sogar Mikrobewegungen wie Atmung, ohne dabei ein Bild aufzunehmen — das macht sie zu einer datenschutzfreundlicheren Alternative zu einer Kamera für präsenzbasierte Automatisierungen. Der Aqara FP2 (82,99 $ Listenpreis im US-Shop von Aqara, geprüft am 18. Dezember 2026) ist eine gebrauchsfertige Option, während Hi-Links Module LD2410/LD2410C/LD2450 (ein DIY-ESPHome-Build mit LD2410C und ESP32-Board beginnt bei etwa 10 $ an Teilen, eine Schätzung, die je nach Händler schwankt) der übliche kostengünstigere Weg sind. Dieser Artikel erklärt, wie Radarpräsenzsensorik funktioniert, welches Modul Sie wählen, wo Sie es montieren, wo es eine Kamera oder einen Bewegungsmelder übertrifft und wie Sie es in Home Assistant einbinden.',
    metaDescription:
      'Radar-Präsenzmelder erkennen auch still sitzende Personen ohne Kamera. LD2410C, LD2450, Aqara FP2 und FP300 nach Preis, Strom und Montage verglichen.',
    twitterDescription:
      'mmWave-Radarsensoren erkennen Raumbelegung ohne Kamera — genauer als PIR-Bewegungsmelder, datenschutzfreundlicher als eine Kamera.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Smart-Home-Besitzer, die präzise Präsenzerkennung ohne zusätzliche Kamera wünschen',
    primaryTerm: 'radar praesenzsensor smart home',
    targetKeywords: [
      'radar praesenzsensor smart home',
      'mmwave belegungssensor ohne kamera',
      'raumpraesenzerkennung ohne kamera',
      'radarsensor home assistant',
      'datenschutzfreundlicher belegungssensor',
    ],
    leadAnswerBlock:
      '**Ein Radar-(mmWave-)Präsenzmelder erkennt, dass ein Raum belegt ist, auch wenn jemand still sitzt, ohne ein Bild aufzunehmen. Er ist bei stillen Personen besser als ein PIR-Bewegungsmelder und datenschutzfreundlicher als eine Kamera. Fertig: Aqara FP2. Selbstbau: Hi-Link LD2410C mit ESP32.**',
    quickAnswerTop: {
      de: {
        question: 'Kann ich Raumbelegung ohne Kamera erkennen?',
        answer:
          'Ja — mmWave-Radar-Präsenzsensoren erkennen, ob sich jemand in einem Raum befindet, auch wenn die Person still sitzt, indem sie Bewegung und Mikrobewegungen (wie Atmung) über Radiowellen erfassen, ohne dabei ein Bild aufzunehmen. Das löst die Hauptschwäche passiver Infrarot-(PIR-)Bewegungsmelder, die eine regungslose Person nach einem kurzen Timeout nicht mehr erkennen. Der Aqara FP2 (82,99 $ Listenpreis im US-Shop von Aqara, kabelgebunden, Wi-Fi + Bluetooth, ohne Hub) ist eine gebrauchsfertige Option, die sich lokal über die HomeKit-Controller-Integration mit Home Assistant koppeln lässt; Hi-Links LD2410/LD2410C/LD2450-Module (ein Selbstbau mit LD2410C und ESP32-Board beginnt bei etwa 10 $ an Teilen) sind der günstigere, arbeitsintensivere Weg mit nativer ESPHome-Unterstützung.',
        bullets: [
          'Radarsensoren erkennen regungslose Belegung, nicht nur Bewegung — löst das Problem von PIR, dass die Erkennung bei Stillstand aufhört',
          'Es wird kein Bild aufgenommen — datenschutzfreundlicher als eine Kamera zur Präsenzerkennung',
          'Aqara FP2: 82,99 $ Listenpreis, gebrauchsfertig, koppelt sich lokal über HomeKit Controller mit Home Assistant',
          'Hi-Link LD2410/LD2410C/LD2450: DIY-ESPHome-Build mit dem LD2410C ab etwa 10 $ an Teilen, native ESPHome-Komponentenunterstützung',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Wie Radarpräsenzsensorik funktioniert', anchor: 'how-it-works' },
      { label: 'Radar vs. PIR-Bewegungsmelder vs. Kamera', anchor: 'radar-vs-alternatives' },
      { label: 'Welches Radarmodul oder welchen Sensor wählen', anchor: 'which-module' },
      { label: 'Die Montage entscheidet über die Zuverlässigkeit', anchor: 'placement' },
      { label: 'Home-Assistant-Integration', anchor: 'ha-integration' },
      { label: 'Überwachung ohne Kamera', anchor: 'camera-free-security' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Radar-(mmWave-)Präsenzsensoren erkennen Raumbelegung, einschließlich einer regungslosen Person, ohne dabei ein Bild aufzunehmen — genauer als Bewegungsmelder und datenschutzfreundlicher als eine Kamera.' },
      { type: 'plain-terms', content: 'Ein gewöhnlicher Bewegungsmelder bemerkt nur, wenn sich etwas bewegt, und kann deshalb glauben, ein Raum sei leer, obwohl Sie still sitzen und lesen. Ein Radarsensor nutzt Radiowellen statt Licht und erfasst auch kleinste Bewegungen wie das Atmen. So bemerkt er eine still sitzende Person, ohne ein Bild vom Raum aufzunehmen.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'mmWave-Radarsensoren erkennen Belegung einschließlich einer regungslosen Person, im Gegensatz zu PIR-Bewegungsmeldern, die Bewegung zum Auslösen benötigen',
          'Es wird kein Bild aufgenommen — nur Präsenzdaten, was für diesen Einsatzzweck datenschutzfreundlicher ist als eine Kamera',
          'Gebrauchsfertige Option: Aqara FP2 (82,99 $ Listenpreis, kabelgebunden, ohne Hub, koppelt lokal über HomeKit Controller). DIY-Option: Hi-Link LD2410/LD2410C/LD2450 (mit LD2410C und ESP32-Board ab etwa 10 $ an Teilen, native ESPHome-Unterstützung)',
          'Lässt sich in Home Assistant als Standard-Präsenz-/Belegungsentität einbinden, nutzbar in jeder Automatisierung genau wie ein Bewegungsmelder',
          'Im Sensor-Fusion-Leitfaden steht mehr zum Kombinieren von Radar mit anderen Sensortypen, um Fehlalarme weiter zu reduzieren',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Wie Radarpräsenzsensorik funktioniert',
        content:
          '**Ein Radarsensor sendet energiearme Radiowellen aus und misst die Reflexionen, um Bewegung und sogar Mikrobewegungen wie Atmung zu erkennen — dadurch registriert er eine regungslose Person als „anwesend" statt sie nach einem Timeout als abwesend zu werten.**',
        items: [
          'Das unterscheidet sich grundlegend von einem passiven Infrarot-(PIR-)Bewegungsmelder, der nur Wärmesignaturänderungen durch Bewegung erkennt und eine regungslose anwesende Person nicht von einem leeren Raum unterscheiden kann.',
          'Da er mit Funkwellen statt mit Licht oder Bildern arbeitet, braucht ein Radarmodul keine Öffnung im Gehäuse: Laut Hi-Link funktioniert der LD2410C auch verdeckt in einem Gehäuse ohne Löcher, sofern dieses 24-GHz-Signale durchlässt und kein Metall enthält.',
          'Manche Radarsensoren melden zusätzlich zu einem einfachen Belegt/Unbelegt-Status auch Entfernungs- und Zoneninformationen, sodass Automatisierungen darauf reagieren können, wo genau sich jemand im Raum befindet, nicht nur ob der Raum belegt ist — der Aqara FP2 zum Beispiel unterteilt einen überwachten Raum in bis zu 30 Zonen und kann bis zu 5 Personen gleichzeitig verfolgen. Aqara nennt diese Werte für Wandmontage, in Räumen bis 40 m², mit den besten Ergebnissen bei höchstens drei Personen.',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: 'Radar vs. PIR-Bewegungsmelder vs. Kamera',
        content:
          '**Wählen Sie Radar, wenn Sie eine genaue Erkennung regungsloser Belegung ohne Kamera brauchen; wählen Sie PIR-Bewegungsmelder für einfache, kostengünstige Bewegungsauslöser-Automatisierungen; wählen Sie eine Kamera, wenn Sie erkennen müssen, was oder wer anwesend ist, nicht nur ob der Raum belegt ist.**',
        items: [
          'PIR-Bewegungsmelder sind günstiger und ausreichend für Automatisierungen, die nur Bewegung erkennen müssen, etwa ein Flurlicht, das beim Durchgehen angeht — sie eignen sich ohne Workarounds nicht für Automatisierungen wie „Licht anlassen, solange jemand regungslos sitzt".',
          'Eine Kamera (mehr im Leitfaden zu lokalen KI-Sicherheitskameras) kann bestimmte Objekte oder Personen identifizieren, was Radar nicht kann — nutzen Sie eine Kamera, wenn Identifikation wichtig ist, nicht nur Präsenz.',
          'Radarsensoren nehmen keine Bilder auf; Automatisierungen, die nur wissen müssen „ist jemand hier“, kommen daher in Räumen wie Schlaf- oder Badezimmern ohne Kamera aus. Die Präsenzdaten selbst können trotzdem verraten, wann Sie zu Hause sind, behalten Sie sie also möglichst lokal.',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: 'Welches Radarmodul oder welchen Sensor wählen',
        content:
          '**Für einen ersten Selbstbau, der eine still sitzende Person bemerken soll, beginnen Sie mit dem LD2410C. Wählen Sie den LD2450 für Positionen bewegter Personen, den Aqara FP2 als fertigen Zonensensor und den FP300, wo keine Steckdose ist.**',
        columns: ['Option', 'Radar', 'Was gemeldet wird', 'Stromversorgung'],
        rows: [
          { 'Option': 'Hi-Link LD2410C', 'Radar': '24 GHz', 'Was gemeldet wird': 'Bewegt und still, Distanz', 'Stromversorgung': '5 V, Ø 79 mA' },
          { 'Option': 'Hi-Link LD2450', 'Radar': '24 GHz', 'Was gemeldet wird': 'Position von 3 bewegten Zielen', 'Stromversorgung': '5 V, Ø 120 mA' },
          { 'Option': 'Aqara FP2', 'Radar': 'mmWave', 'Was gemeldet wird': 'Bis 30 Zonen, 5 Personen', 'Stromversorgung': 'Kabel, USB-C' },
          { 'Option': 'Aqara FP300', 'Radar': 'PIR + 60 GHz', 'Was gemeldet wird': 'Präsenz bis 6 m', 'Stromversorgung': '2x CR2450-Batterie' },
        ],
        items: [
          'Das Handbuch des LD2410C nennt bewegte, stehende, sitzende und liegende Personen. Die Spezifikationstabelle gibt einen einstellbaren Bereich von 0,75–6 m an, die Einleitung dagegen bis zu 5 m.',
          'Der LD2450 ist ein Modul zur Verfolgung bewegter Ziele: Er meldet Position und Geschwindigkeit von bis zu drei Zielen innerhalb von 6 m. Er ist auf Bewegung ausgelegt und daher nicht die sicherere erste Wahl für eine völlig regungslose Person.',
          'Günstig heißt nicht stromsparend: Mit durchschnittlich 79 mA und 120 mA bei 5 V passen beide Module zu USB- oder Netzteilbetrieb, und die Handbücher verlangen eine Versorgung von mehr als 200 mA. Für Batteriebetrieb eignet sich ein fertiger Batteriesensor wie der FP300.',
          'ESPHome hat für beide eine eingebaute Komponente: Die LD2410-Komponente liefert Bewegt- und Still-Präsenz, Distanz und Empfindlichkeit je Gate, die LD2450-Komponente Zielpositionen und konfigurierbare Zonen.',
        ],
      },
      placement: {
        id: 'placement',
        title: 'Die Montage entscheidet über die Zuverlässigkeit',
        content:
          '**Viele Fehlauslösungen stammen von Dingen, die sich bewegen, stark reflektieren oder hinter dem Sensor liegen. Montage und Abstimmung zählen daher so viel wie das Modul.**',
        items: [
          'Die Handbücher von Hi-Link nennen Haustiere, wehende Vorhänge, große Pflanzen vor einem Luftauslass, Klimaanlagen, Ventilatoren und starke Reflektoren als Störquellen.',
          'Für den LD2410C empfiehlt das Handbuch Deckenmontage in 2,6–3 m oder Wandmontage in 1,5–2 m Höhe, für den LD2450 Wandmontage in 1,5–2 m Höhe.',
          'Der LD2410C kann Bewegungen hinter dem Modul erfassen; das Handbuch rät dort zu einer Metallabschirmung, und die Abdeckung davor darf kein Metall enthalten.',
          'Stellen Sie Reichweite und Empfindlichkeit für jeden Raum ein. Die Hintergrundkalibrierung des LD2410 in ESPHome braucht Firmware V2.44 oder neuer und einen leeren Raum.',
          'Der LD2410C hat Bluetooth mit dem Standardpasswort HiLink: Ändern Sie es oder schalten Sie Bluetooth aus, damit Personen in der Nähe die Einstellungen nicht ändern können.',
          'Richten Sie nicht mehrere 24-GHz-Radarmodule aufeinander.',
        ],
        callouts: [{ type: 'warning', text: 'Feuchträume: Aqara gibt für den FP2-Sensor IPX5 an, weist aber darauf hin, dass USB-A-Netzteil und Steckdose wasserdicht sein sollten. Öffnen Sie keine Netzteile, ändern Sie keine feste Verkabelung und beachten Sie die örtlichen Elektrovorschriften. Dies ist eine allgemeine Information, keine Elektroberatung; fragen Sie im Zweifel eine Elektrofachkraft. Ein selbst gebauter ESP32-Sensor hat keine Schutzart gegen Feuchtigkeit; setzen Sie ihn nicht in Bädern oder anderen Nassbereichen ein.' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Home-Assistant-Integration',
        content:
          '**Ein Radar-Präsenzsensor bindet sich typischerweise als binärer Belegungssensor (und manchmal zusätzliche Zonen-/Entfernungssensoren) in Home Assistant ein und ist in jeder Automatisierung genau wie eine Bewegungsmelder-Entität nutzbar.**',
        items: [
          'Der Aqara FP2 verbindet sich über Wi-Fi (2,4 GHz) plus Bluetooth und koppelt sich über die lokale HomeKit-Controller-Integration mit Home Assistant — ein Aqara-Hub ist nicht nötig; Aqara weist darauf hin, dass einige neuere Funktionen ein Aqara-Abonnement erfordern können. DIY-Builds auf Basis von Hi-Link LD2410/LD2410C/LD2450 laufen auf einem ESP32 mit ESPHome, das von Haus aus lokal ist. Prüfen Sie vor dem Kauf die Integrationsmethode des konkreten Produkts, falls Ihnen lokale Steuerung wichtig ist — nicht jeder Radarsensor auf dem Markt vermeidet eine Cloud-Abhängigkeit.',
          'Da sich die Entität wie ein Standard-Präsenzsensor verhält, lassen sich bestehende, um Bewegungsmelder herum gebaute Automatisierungen oft mit minimalen Änderungen an einen Radarsensor anpassen — die Auslöser-Entität ersetzen, die Automatisierungslogik beibehalten.',
          'Das Kombinieren von Radar mit anderen Sensortypen (Kontaktsensoren, einer Kamera, Audio) per Sensor-Fusion kann Fehlalarme weiter reduzieren — Details im Leitfaden zur Sensor-Fusion im Smart Home.',
          'Batteriebetriebene Option: Der Aqara FP300 kombiniert PIR und 60-GHz-mmWave-Radar, läuft mit zwei CR2450-Zellen (laut Aqara etwa 3 Jahre mit Zigbee, etwa 2 Jahre mit Thread) und hat im US-Shop von Aqara einen Listenpreis von 49,99 $; die angegebene Reichweite beträgt bis zu 6 m. Er koppelt über einen Zigbee-Koordinator oder über Thread mit einem Thread-fähigen Matter-Controller statt über WLAN — passend für Räume ohne Steckdose in der Nähe.',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: 'Überwachung ohne Kamera: Verweildauer und sensible Bereiche',
        content:
          '**Radar kann einen Alarm auslösen, wenn ein Raum länger als erwartet belegt ist oder wenn sich in einem Raum, der leer sein sollte, etwas bewegt — ohne dass je ein Bild entsteht. Es meldet aber nur, dass jemand da ist, nie wer oder was.**',
        items: [
          'Warnungen bei zu langer Verweildauer sind Timer-Logik auf einem Präsenzsensor: In Home Assistant löst die Automatisierung aus, wenn die Präsenz-Entität länger als eine festgelegte Zeit aktiv bleibt, etwa ein Badezimmer, das 30 Minuten belegt ist.',
          'Für einen Alarm in einem leeren Raum aktivieren Sie die Automatisierung nur im Abwesenheits- oder Nachtmodus und benachrichtigen, sobald eine Radar-Entität in diesem Raum oder dieser Zone auf „an“ springt. Radar kann Haustiere oder bewegte Gegenstände mit Personen verwechseln, wenn Zonen und Empfindlichkeit nicht abgestimmt sind; testen Sie daher auf Fehlalarme, bevor Sie sich als Alarmanlage darauf verlassen.',
          'Radarsensoren wie der Aqara FP2 lassen sich in Home Assistant und HomeKit einbinden, die die Benachrichtigungen senden können. Ob ein professionell überwachter Alarmdienst Präsenzsensoren von Drittanbietern akzeptiert, hängt vom Anbieter ab — fragen Sie vor dem Kauf nach.',
          'Präsenzdaten können personenbezogene Daten sein, wenn sie einer Person zugeordnet werden oder Beschäftigte oder Bewohner überwachen. In der EU kann eine Überwachung am Arbeitsplatz oder in Pflegeeinrichtungen auch ohne Kamera eine Rechtsgrundlage, Information und die Beteiligung des Betriebsrats erfordern; holen Sie rechtlichen Rat ein, bevor Sie sie außerhalb Ihres eigenen Zuhauses einsetzen.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Nimmt ein Radarsensor Bilder auf?', a: 'Nein — Radar-Präsenzsensoren erkennen Belegung über Funkwellenreflexion, nicht über Bildaufnahme. Das ist der wesentliche Datenschutzvorteil gegenüber einer Kamera zur Präsenzerkennung.' },
          { q: 'Können Radarsensoren eine völlig regungslos sitzende Person erkennen?', a: 'Ja — das ist der Hauptvorteil gegenüber PIR-Bewegungsmeldern, die auf Bewegung angewiesen sind und typischerweise nach einem Timeout abschalten, sobald sich jemand nicht mehr bewegt. Radar kann Mikrobewegungen wie Atmung erkennen, um fortbestehende Belegung zu registrieren.' },
          { q: 'Wie viel kosten Radar-Präsenzsensoren?', a: 'Im US-Shop von Aqara, geprüft am 18. Dezember 2026, kostet der FP2 laut Liste 82,99 $ und der batteriebetriebene FP300 49,99 $; bei anderen Händlern weichen die Preise ab. Ein Selbstbau mit einem Hi-Link-Modul LD2410, LD2410C oder LD2450 und einem ESP32-Board beginnt in der LD2410C-Variante bei etwa 10 $ an Teilen: Am 18. Dezember 2026 führte LCSC das Modul LD2410C-P mit 5,10 $ für ein Stück und Seeed das Board XIAO ESP32-C3 mit 4,90 $. Versand und USB-Netzteil kommen hinzu, und Marktplatzhändler verlangen teils deutlich mehr. Prüfen Sie vor dem Kauf aktuelle Angebote.' },
          { q: 'Funktionieren Radarsensoren durch Wände oder Türen hindurch?', a: 'In begrenztem, unzuverlässigem Maß — ein Nutzer im Home-Assistant-Community-Thread zum Hi-Link LD2410 (unter Quellen verlinkt) weist darauf hin, dass Radar durch Wände dringt, besonders durch dünne Holzwände, was eher zu Fehlalarmen als zu nützlicher Erkennung führen kann. Bauen Sie keine Automatisierung auf gezielter Durch-Wand-Erkennung auf; reduzieren Sie Erkennungsreichweite und Empfindlichkeit, wenn Sie Auslöser aus einem Nachbarraum bemerken.' },
          { q: 'Ist ein Radarsensor für jeden Einsatzzweck besser als ein PIR-Bewegungsmelder?', a: 'Nein — PIR-Sensoren sind günstiger und für einfache Bewegungsauslöser-Automatisierungen völlig ausreichend. Radar lohnt die Mehrkosten speziell dann, wenn Sie eine genaue Erkennung regungsloser Belegung brauchen.' },
          { q: 'Kann ich einen Radarsensor statt einer Kamera für Sicherheit nutzen?', a: 'Radar kann Präsenz/Eindringen erkennen, aber nicht identifizieren, wer oder was es ausgelöst hat, so wie es eine Kamera kann — für Sicherheitsanwendungen, die Identifikation erfordern, ist eine Kamera (oder Radar plus Kamera zusammen per Sensor-Fusion) die vollständigere Lösung.' },
          { q: 'Braucht ein Radarsensor Internetzugang, um zu funktionieren?', a: 'Das hängt von der Integration des konkreten Produkts ab — prüfen Sie vor dem Kauf, ob es eine lokale Integration (Zigbee, ESPHome) oder eine cloudabhängige App nutzt, falls Ihnen Offline-Zuverlässigkeit wichtig ist.' },
          { q: 'Kann Radar Herumlungern ohne Kamera erkennen?', a: 'Ja, im Sinne von „ein Raum ist länger als eine festgelegte Zeit durchgehend belegt“: ein Präsenzsensor plus ein Timer. Radar kann nicht erkennen, wer da ist oder was die Person tut — es eignet sich also für Warnungen bei zu langer Verweildauer in Bädern oder Abstellräumen, nicht zur Identifikation.' },
          { q: 'Kann ein Sicherheitsanbieter Bewegungen im Innenraum ohne Kamera überwachen?', a: 'Radar- und PIR-Sensoren können Präsenzmeldungen im Innenraum über Home Assistant oder HomeKit-Benachrichtigungen liefern. Ob ein professionell überwachter Alarmdienst Präsenzsensoren von Drittanbietern akzeptiert, hängt vom Anbieter ab — fragen Sie vor dem Kauf nach.' },
          { q: 'Welches Radarsensor-Modul eignet sich zur Präsenzerkennung?', a: 'Für eine Person, die völlig still sitzen kann, beginnen Sie mit dem Hi-Link LD2410C, dessen Handbuch bewegte und ruhende Präsenz abdeckt. Wählen Sie den LD2450, wenn Sie die Positionen von bis zu drei bewegten Zielen brauchen, und einen fertigen Sensor wie den Aqara FP2 oder FP300, wenn Sie nicht selbst bauen möchten.' },
          { q: 'Gibt es einen günstigen, stromsparenden Radarsensor zur Personenerkennung?', a: 'Günstig ja: Ein Selbstbau mit einem Modul der LD2410-Klasse und einem ESP32-Board beginnt bei etwa 10 $ an Teilen, eine Schätzung, die je nach Händler schwankt. Stromsparend eher nicht: Das LD2410C-Handbuch nennt durchschnittlich 79 mA bei 5 V und das LD2450-Handbuch 120 mA, planen Sie also USB- oder Netzbetrieb ein. Für Batteriebetrieb passt ein fertiger Sensor mit PIR und Radar wie der Aqara FP300 besser.' },
          { q: 'Gibt es einen Radar-Präsenzmelder mit Zigbee und Netzbetrieb?', a: 'Ein Beispiel ist der Sonoff SNZB-06P. Laut [Hersteller-Handbuch](https://help.sonoff.tech/docs/snzb-06p/) arbeitet er mit 5,8-GHz-Radar und Zigbee 3.0, wird über USB-C mit 5 V versorgt und erfasst radial etwa 4 m. Gateways von Philips, IKEA und Fritzbox werden laut Handbuch nicht unterstützt. [Zigbee2MQTT](https://www.zigbee2mqtt.io/devices/SNZB-06P.html) führt das Gerät mit Belegung, drei Empfindlichkeitsstufen und Helligkeit (hell/dunkel); so lässt es sich auch in Home Assistant nutzen (geprüft am 18. Dezember 2026).' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Sensor-Fusion im Smart Home](/de/smart-home/sensor-fusion-smart-home-2027) — Radar mit anderen Sensortypen kombinieren',
          '[Lokale KI-Sicherheitskameras mit Frigate](/de/smart-home/local-ai-security-camera) — die Identifikationsalternative zu reiner Präsenzerkennung per Radar',
          '[Datenschutzrisiken im Smart Home](/de/smart-home/smart-home-privacy-risks) — der breitere Datenschutzkontext, den Radarsensorik adressiert',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Aqara: FP2 Presence Sensor – Produktseite](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – Produktseite](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[US-Shop von Aqara: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[US-Shop von Aqara: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – Handbuch v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – Handbuch v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – Komponentendokumentation](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – Komponentendokumentation](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: Integration HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Home-Assistant-Community: LD2410-ESPHome-Tipps (Nutzerbericht)](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
          '[Sonoff: SNZB-06P – Handbuch](https://help.sonoff.tech/docs/snzb-06p/)',
          '[Zigbee2MQTT: SONOFF SNZB-06P](https://www.zigbee2mqtt.io/devices/SNZB-06P.html)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Radarpräsenzsensorik: Raumbelegung ohne Kamera (2026)',
      description: 'Radarpräsenzsensoren zur Raumbelegungserkennung ohne Kamera: wie mmWave-Sensorik funktioniert und wo sie Bewegungsmelder oder Kameras übertrifft.',
      url: 'https://www.promptquorum.com/de/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Radar-Präsenzsensor' }, { '@type': 'Thing', name: 'mmWave-Sensorik' }, { '@type': 'Thing', name: 'Belegungserkennung' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-fr.webp',
    title: "Détection de présence radar : occupation d'une pièce sans caméra (2026)",
    seoTitle: 'Capteur de présence radar sans caméra : guide (2026)',
    intro:
      'Les capteurs radar mmWave détectent l\'occupation d\'une pièce et même des micro-mouvements comme la respiration, sans capturer aucune image, ce qui en fait une alternative plus respectueuse de la vie privée qu\'une caméra pour les automatisations basées sur la présence. L\'Aqara FP2 (82,99 $ au prix catalogue de la boutique américaine d\'Aqara) est une option prête à l\'emploi, tandis que les modules LD2410/LD2410C/LD2450 de Hi-Link (un montage DIY ESPHome avec un LD2410C et une carte ESP32 démarre à environ 10 $ de pièces, une estimation qui varie selon le vendeur) constituent la voie courante à moindre coût. Cet article explique comment fonctionne la détection de présence radar, quel module choisir, où le fixer, où il surpasse une caméra ou un capteur de mouvement, et comment l\'intégrer à Home Assistant.',
    metaDescription:
      'Les capteurs de présence radar repèrent une personne immobile sans caméra. LD2410C, LD2450, Aqara FP2 et FP300 comparés : prix, alimentation, pose.',
    twitterDescription:
      "Les capteurs radar mmWave détectent l'occupation d'une pièce sans caméra — plus précis que les capteurs de mouvement PIR, plus respectueux de la vie privée qu'une caméra.",
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Propriétaires de maison connectée souhaitant une détection de présence précise sans ajouter de caméra',
    primaryTerm: 'capteur radar presence maison connectee',
    targetKeywords: [
      'capteur radar presence maison connectee',
      'capteur occupation mmwave sans camera',
      'detection presence piece sans camera',
      'capteur radar home assistant',
      'capteur occupation respect vie privee',
    ],
    leadAnswerBlock:
      '**Un capteur de présence radar (mmWave) sait qu\'une pièce est occupée, même par une personne immobile, sans capturer d\'image. Il dépasse le PIR pour les personnes immobiles et préserve mieux la vie privée qu\'une caméra. Prêt à l\'emploi : Aqara FP2. En DIY : Hi-Link LD2410C avec ESP32.**',
    quickAnswerTop: {
      fr: {
        question: "Puis-je détecter l'occupation d'une pièce sans caméra ?",
        answer:
          'Oui — les capteurs de présence radar mmWave détectent si quelqu\'un se trouve dans une pièce, y compris lorsqu\'il est assis immobile, en détectant le mouvement et les micro-mouvements (comme la respiration) via des ondes radio, sans capturer aucune image. Cela résout la principale limite des capteurs de mouvement infrarouges passifs (PIR), qui cessent de détecter une personne immobile après un court délai. L\'Aqara FP2 (82,99 $ au prix catalogue de la boutique américaine d\'Aqara, filaire, Wi-Fi + Bluetooth, sans hub requis) est une option prête à l\'emploi qui s\'associe localement à Home Assistant via l\'intégration HomeKit Controller ; les modules LD2410/LD2410C/LD2450 de Hi-Link (un montage DIY avec un LD2410C et une carte ESP32 démarre à environ 10 $ de pièces) constituent la voie moins chère et plus pratique, avec prise en charge native ESPHome.',
        bullets: [
          "Les capteurs radar détectent l'occupation immobile, pas seulement le mouvement — résout le problème du PIR qui « cesse de détecter à l'arrêt »",
          "Aucune image n'est capturée — plus respectueux de la vie privée qu'une caméra pour la détection de présence",
          'Aqara FP2 : 82,99 $ au prix catalogue, prêt à l\'emploi, s\'associe localement à Home Assistant via HomeKit Controller',
          'Hi-Link LD2410/LD2410C/LD2450 : montage DIY ESPHome avec le LD2410C à partir d\'environ 10 $ de pièces, prise en charge native des composants ESPHome',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: 'Comment fonctionne la détection de présence radar', anchor: 'how-it-works' },
      { label: 'Radar vs mouvement PIR vs caméra', anchor: 'radar-vs-alternatives' },
      { label: 'Quel module ou capteur radar choisir', anchor: 'which-module' },
      { label: 'L\'emplacement décide de la fiabilité', anchor: 'placement' },
      { label: 'Intégration Home Assistant', anchor: 'ha-integration' },
      { label: 'Surveillance sans caméra', anchor: 'camera-free-security' },
      { label: 'Questions fréquentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Les capteurs de présence radar (mmWave) détectent l'occupation d'une pièce, y compris une personne immobile, sans capturer d'image — plus précis que les capteurs de mouvement et plus respectueux de la vie privée qu'une caméra." },
      { type: 'plain-terms', content: "Un capteur de mouvement classique ne remarque que ce qui bouge, il peut donc penser qu'une pièce est vide alors que vous êtes assis immobile en train de lire. Un capteur radar utilise des ondes radio au lieu de la lumière et capte de très petits mouvements comme la respiration : il repère ainsi une personne immobile, sans photographier la pièce." },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        items: [
          "Les capteurs radar mmWave détectent l'occupation, y compris une personne immobile, contrairement aux capteurs de mouvement PIR qui nécessitent un mouvement pour se déclencher",
          "Aucune image n'est capturée — seulement des données de présence, ce qui est plus respectueux de la vie privée qu'une caméra pour cet usage",
          'Option prête à l\'emploi : Aqara FP2 (82,99 $ au prix catalogue, filaire, sans hub requis, s\'associe localement via HomeKit Controller). Option DIY : Hi-Link LD2410/LD2410C/LD2450 (à partir d\'environ 10 $ de pièces avec un LD2410C et une carte ESP32, prise en charge native ESPHome)',
          "S'intègre à Home Assistant comme une entité de présence/occupation standard, utilisable dans n'importe quelle automatisation comme le serait un capteur de mouvement",
          "Voir le guide de fusion de capteurs pour combiner le radar avec d'autres types de capteurs afin de réduire davantage les faux positifs",
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Comment fonctionne la détection de présence radar',
        content:
          "**Un capteur radar émet des ondes radio à faible puissance et mesure les réflexions pour détecter le mouvement et même des micro-mouvements comme la respiration, ce qui lui permet d'enregistrer une personne immobile comme « présente » plutôt que de la considérer absente après un délai.**",
        items: [
          "Cela diffère fondamentalement d'un capteur de mouvement infrarouge passif (PIR), qui ne détecte que les changements de signature thermique dus au mouvement et ne peut pas distinguer un occupant immobile d'une pièce vide.",
          'Comme il fonctionne avec des ondes radio et non avec la lumière ou des images, un module radar n\'a pas besoin d\'ouverture dans son boîtier : selon Hi-Link, le LD2410C peut fonctionner caché dans un boîtier sans trous, à condition que celui-ci laisse passer le 24 GHz et ne contienne pas de métal.',
          'Certains capteurs radar rapportent des informations de distance et de zone en plus d\'un simple état occupé/inoccupé, permettant aux automatisations de réagir à l\'endroit précis où se trouve quelqu\'un dans une pièce, pas seulement si la pièce est occupée — l\'Aqara FP2, par exemple, divise une pièce surveillée en jusqu\'à 30 zones et peut suivre jusqu\'à 5 personnes simultanément. Aqara annonce ces chiffres pour une pose murale, dans des pièces de 40 m² au maximum, avec les meilleurs résultats pour trois personnes au plus.',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: 'Radar vs mouvement PIR vs caméra',
        content:
          "**Choisissez le radar quand vous avez besoin d'une détection précise de l'occupation immobile sans caméra ; choisissez les capteurs de mouvement PIR pour des automatisations simples et peu coûteuses déclenchées par le mouvement ; choisissez une caméra quand vous devez identifier ce qui ou qui est présent, pas seulement si la pièce est occupée.**",
        items: [
          "Les capteurs de mouvement PIR sont moins chers et suffisants pour les automatisations qui n'ont besoin de détecter que le mouvement, comme une lumière de couloir qui s'allume à votre passage — ils ne conviennent pas, sans contournement, aux automatisations du type « garder la lumière allumée tant que quelqu'un est assis immobile ».",
          "Une caméra (voir le guide des caméras de sécurité IA locales) peut identifier des objets ou des personnes spécifiques, ce que le radar ne peut pas faire — utilisez une caméra quand l'identification compte, pas seulement la présence.",
          "Les capteurs radar n'enregistrent aucune image : les automatisations qui doivent seulement savoir « quelqu'un est-il ici » se passent donc de caméra dans des pièces comme les chambres ou les salles de bains. Les données de présence peuvent tout de même révéler quand vous êtes chez vous ; gardez-les en local si possible.",
        ],
      },
      whichModule: {
        id: 'which-module',
        title: 'Quel module ou capteur radar choisir',
        content:
          '**Pour un premier montage DIY qui doit repérer une personne immobile, commencez par le LD2410C. Choisissez le LD2450 pour la position de personnes en mouvement, l\'Aqara FP2 pour un capteur à zones prêt à l\'emploi, et le FP300 sans prise à proximité.**',
        columns: ['Option', 'Radar', 'Ce qui est signalé', 'Alimentation'],
        rows: [
          { 'Option': 'Hi-Link LD2410C', 'Radar': '24 GHz', 'Ce qui est signalé': 'Mouvement et immobile, distance', 'Alimentation': '5 V, 79 mA en moyenne' },
          { 'Option': 'Hi-Link LD2450', 'Radar': '24 GHz', 'Ce qui est signalé': 'Position de 3 cibles mobiles', 'Alimentation': '5 V, 120 mA en moyenne' },
          { 'Option': 'Aqara FP2', 'Radar': 'mmWave', 'Ce qui est signalé': 'Jusqu\'à 30 zones, 5 personnes', 'Alimentation': 'Filaire, USB-C' },
          { 'Option': 'Aqara FP300', 'Radar': 'PIR + 60 GHz', 'Ce qui est signalé': 'Présence jusqu\'à 6 m', 'Alimentation': '2 piles CR2450' },
        ],
        items: [
          'Le manuel du LD2410C couvre les personnes en mouvement, debout, assises et allongées. Son tableau de caractéristiques indique une plage réglable de 0,75–6 m, alors que son introduction annonce jusqu\'à 5 m.',
          'Le LD2450 est un module de suivi de cibles en mouvement : il donne la position et la vitesse de trois cibles au maximum dans un rayon de 6 m. Conçu autour du mouvement, il n\'est pas le premier choix le plus sûr pour une personne totalement immobile.',
          'Bon marché ne veut pas dire sobre : avec 79 mA et 120 mA en moyenne sous 5 V, les deux modules conviennent à une alimentation USB ou secteur, et les manuels demandent une source de plus de 200 mA. Sur piles, regardez un capteur fini comme le FP300.',
          'ESPHome possède un composant intégré pour chacun : celui du LD2410 expose la présence en mouvement et immobile, la distance et la sensibilité par porte ; celui du LD2450 les positions des cibles et des zones configurables.',
        ],
      },
      placement: {
        id: 'placement',
        title: 'L\'emplacement décide de la fiabilité',
        content:
          '**Beaucoup de faux déclenchements viennent d\'éléments qui bougent, réfléchissent fortement ou se trouvent derrière le capteur : la pose et le réglage comptent autant que le module.**',
        items: [
          'Les manuels Hi-Link citent les animaux, les rideaux qui bougent, les grandes plantes face à une bouche d\'air, les climatiseurs, les ventilateurs et les surfaces très réfléchissantes comme sources d\'interférences.',
          'Pour le LD2410C, le manuel suggère une pose au plafond à 2,6–3 m ou au mur à 1,5–2 m ; pour le LD2450, une pose au mur à 1,5–2 m.',
          'Le LD2410C peut capter des mouvements derrière le module ; le manuel suggère un blindage métallique à cet endroit, et le cache placé devant ne doit pas contenir de métal.',
          'Réglez la portée et la sensibilité pièce par pièce. La calibration du bruit de fond du LD2410 dans ESPHome exige le firmware V2.44 ou plus récent et une pièce vide.',
          'Le LD2410C dispose du Bluetooth avec le mot de passe par défaut HiLink : changez-le ou coupez le Bluetooth pour que des personnes à proximité ne puissent pas modifier les réglages.',
          'N\'orientez pas plusieurs modules radar 24 GHz les uns vers les autres.',
        ],
        callouts: [{ type: 'warning', text: 'Pièces humides : Aqara classe le capteur FP2 IPX5 mais précise que l\'adaptateur USB-A et la prise murale devraient être étanches. N\'ouvrez pas les adaptateurs secteur, ne modifiez pas l\'installation fixe et respectez les règles électriques locales. Information générale, pas un conseil en électricité ; en cas de doute, consultez un électricien qualifié. Un capteur ESP32 monté soi-même n\'a aucun indice de protection contre l\'humidité ; ne l\'installez pas dans une salle de bains ou une zone humide.' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Intégration Home Assistant',
        content:
          "**Un capteur de présence radar s'intègre généralement à Home Assistant comme un capteur d'occupation binaire (et parfois des capteurs de zone/distance supplémentaires), utilisable dans n'importe quelle automatisation comme le serait une entité de capteur de mouvement.**",
        items: [
          'L\'Aqara FP2 se connecte en Wi-Fi (2,4 GHz) plus Bluetooth, et s\'associe à Home Assistant via l\'intégration locale HomeKit Controller — aucun hub Aqara n\'est requis ; Aqara précise que certaines fonctions récentes peuvent exiger un abonnement Aqara. Les montages DIY basés sur Hi-Link LD2410/LD2410C/LD2450 tournent sur un ESP32 avec ESPHome, qui est local par conception. Vérifiez la méthode d\'intégration du produit spécifique avant l\'achat si le contrôle local compte pour vous — tous les capteurs radar du marché n\'évitent pas une dépendance cloud.',
          "Comme l'entité se comporte comme un capteur de présence standard, les automatisations existantes construites autour de capteurs de mouvement peuvent souvent être adaptées à un capteur radar avec des changements minimes — remplacez l'entité déclencheuse, conservez la logique d'automatisation.",
          "Combiner le radar avec d'autres types de capteurs (capteurs de contact, une caméra, l'audio) via la fusion de capteurs peut réduire davantage les faux positifs — voir la fusion de capteurs dans le guide de la maison connectée.",
          'Option sur batterie : l\'Aqara FP300 associe PIR et radar mmWave 60 GHz, fonctionne avec deux piles CR2450 (Aqara annonce environ 3 ans en Zigbee, environ 2 ans en Thread) et est affiché à 49,99 $ dans la boutique américaine d\'Aqara, pour une portée annoncée jusqu\'à 6 m. Il s\'appaire via un coordinateur Zigbee, ou en Thread avec un contrôleur Matter compatible Thread, plutôt qu\'en Wi-Fi, ce qui convient aux pièces sans prise à proximité.',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: 'Surveillance sans caméra : stationnement prolongé et zones sensibles',
        content:
          '**Un radar peut déclencher une alerte lorsqu\'une pièce est occupée plus longtemps que prévu, ou lorsqu\'un mouvement apparaît dans une pièce censée être vide, sans qu\'aucune image ne soit jamais capturée — mais il signale qu\'une personne est là, jamais qui ou quoi.**',
        items: [
          'Les alertes de stationnement prolongé reposent sur une logique de minuterie ajoutée à un capteur de présence : dans Home Assistant, l\'automatisation se déclenche quand l\'entité de présence reste active au-delà d\'une durée définie, par exemple une salle de bain occupée pendant 30 minutes.',
          'Pour une alerte dans une pièce vide, n\'activez l\'automatisation qu\'en mode absence ou nuit et notifiez quand une entité radar de cette pièce ou zone passe à « actif ». Un radar peut confondre animaux ou objets en mouvement avec des personnes si vous ne réglez pas les zones et la sensibilité ; testez les fausses alarmes avant de vous y fier comme alarme.',
          'Des capteurs radar comme l\'Aqara FP2 se connectent à Home Assistant et HomeKit, qui peuvent envoyer les notifications. Qu\'un service d\'alarme télésurveillé accepte des capteurs de présence tiers dépend du prestataire : demandez avant d\'acheter.',
          'Les données de présence peuvent rester des données personnelles lorsqu\'elles sont liées à une personne ou servent à surveiller des salariés ou des résidents. Dans l\'UE, une surveillance sur un lieu de travail ou en établissement de soins peut exiger une base légale, une information et l\'implication des représentants du personnel, même sans caméra ; demandez un avis juridique avant un déploiement hors de votre domicile.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Un capteur radar capture-t-il des images ?', a: "Non — les capteurs de présence radar détectent l'occupation par réflexion d'ondes radio, pas par capture d'image. C'est l'avantage clé en matière de confidentialité par rapport à une caméra pour la détection de présence." },
          { q: 'Les capteurs radar peuvent-ils détecter une personne complètement immobile ?', a: "Oui — c'est le principal avantage par rapport aux capteurs de mouvement PIR, qui dépendent du mouvement et s'arrêtent généralement après un délai lorsque quelqu'un cesse de bouger. Le radar peut détecter des micro-mouvements comme la respiration pour enregistrer une occupation continue." },
          { q: 'Combien coûtent les capteurs de présence radar ?', a: 'Dans la boutique américaine d\'Aqara, vérifiée le 18 décembre 2026, le FP2 est affiché à 82,99 $ et le FP300 sur piles à 49,99 $ ; les prix d\'autres vendeurs diffèrent. Un montage DIY avec un module Hi-Link LD2410, LD2410C ou LD2450 et une carte ESP32 démarre à environ 10 $ de pièces pour la version LD2410C : le 18 décembre 2026, LCSC affichait le module LD2410C-P à 5,10 $ à l\'unité et Seeed la carte XIAO ESP32-C3 à 4,90 $. La livraison et l\'alimentation USB sont en sus, et les vendeurs de places de marché peuvent demander nettement plus. Vérifiez les offres actuelles avant d\'acheter.' },
          { q: 'Les capteurs radar fonctionnent-ils à travers les murs ou les portes ?', a: "Dans une mesure limitée et peu fiable — un utilisateur du fil de la communauté Home Assistant sur le Hi-Link LD2410 (lien dans les sources) signale que le radar traverse les murs, surtout les cloisons fines en bois, ce qui peut causer des faux positifs plutôt qu'une détection utile. Ne concevez pas une automatisation autour d'une détection délibérée à travers les murs ; réduisez la portée et la sensibilité de détection si vous observez des déclenchements depuis une pièce adjacente." },
          { q: 'Un capteur radar est-il meilleur qu\'un capteur de mouvement PIR pour tous les usages ?', a: "Non — les capteurs PIR sont moins chers et parfaitement adéquats pour les automatisations simples déclenchées par le mouvement. Le radar vaut le coût supplémentaire spécifiquement quand vous avez besoin d'une détection précise de l'occupation immobile." },
          { q: 'Puis-je utiliser un capteur radar pour la sécurité à la place d\'une caméra ?', a: "Le radar peut détecter une présence/intrusion mais ne peut pas identifier qui ou quoi l'a déclenchée comme le ferait une caméra — pour les applications de sécurité nécessitant l'identification, une caméra (ou le radar combiné à une caméra via la fusion de capteurs) est la solution la plus complète." },
          { q: 'Un capteur radar a-t-il besoin d\'un accès internet pour fonctionner ?', a: "Cela dépend de l'intégration du produit spécifique — vérifiez s'il utilise une intégration locale (Zigbee, ESPHome) ou une application dépendante du cloud avant l'achat si la fiabilité hors ligne compte pour vous." },
          { q: 'Un radar peut-il détecter le stationnement prolongé sans caméra ?', a: 'Oui, au sens où il détecte qu\'un espace est occupé en continu au-delà d\'une durée définie : un capteur de présence plus une minuterie. Il ne peut pas dire qui est là ni ce que la personne fait ; il convient donc aux alertes de durée excessive dans des salles de bain ou des réserves, pas à l\'identification.' },
          { q: 'Un prestataire de sécurité peut-il surveiller les mouvements intérieurs sans caméra ?', a: 'Les capteurs radar et PIR peuvent fournir des alertes de présence intérieure via les notifications de Home Assistant ou HomeKit. Qu\'un service d\'alarme télésurveillé accepte des capteurs de présence tiers dépend du prestataire : demandez avant d\'acheter.' },
          { q: 'Quel module radar choisir pour la détection de présence ?', a: 'Pour une personne qui peut rester totalement immobile, commencez par le Hi-Link LD2410C, dont le manuel couvre la présence en mouvement et immobile. Choisissez le LD2450 si vous avez besoin de la position de trois cibles mobiles au maximum, et un capteur fini comme l\'Aqara FP2 ou FP300 si vous ne voulez pas monter le vôtre.' },
          { q: 'Existe-t-il un capteur radar bon marché et basse consommation pour détecter les personnes ?', a: 'Bon marché, oui : un montage DIY avec un module de la classe LD2410 et une carte ESP32 démarre à environ 10 $ de pièces, une estimation qui varie selon le vendeur. Basse consommation, pas vraiment : le manuel du LD2410C indique 79 mA en moyenne sous 5 V et celui du LD2450 120 mA ; prévoyez une alimentation USB ou secteur. Sur piles, un capteur fini PIR plus radar comme l\'Aqara FP300 convient mieux.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          "[Fusion de capteurs dans la maison connectée](/fr/smart-home/sensor-fusion-smart-home-2027) — combiner le radar avec d'autres types de capteurs",
          '[Caméras de sécurité IA locales avec Frigate](/fr/smart-home/local-ai-security-camera) — l\'alternative d\'identification au radar de présence seule',
          '[Risques pour la vie privée dans la maison connectée](/fr/smart-home/smart-home-privacy-risks) — le contexte de confidentialité plus large que la détection radar aborde',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Aqara: FP2 Presence Sensor – page produit](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – page produit](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[boutique américaine Aqara: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[boutique américaine Aqara: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – manuel v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – manuel v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – documentation du composant](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – documentation du composant](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: intégration HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Communauté Home Assistant : astuces LD2410 ESPHome (retour d’utilisateur)](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Détection de présence radar : occupation d'une pièce sans caméra (2026)",
      description: "Capteurs de présence radar pour détecter l'occupation d'une pièce sans caméra : comment fonctionne la détection mmWave et où elle surpasse les capteurs de mouvement ou les caméras.",
      url: 'https://www.promptquorum.com/fr/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Capteur de présence radar' }, { '@type': 'Thing', name: 'Détection mmWave' }, { '@type': 'Thing', name: "Détection d'occupation" }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-ja.webp',
    title: 'レーダー式人感センサー：カメラなしの部屋の在室検知（2026年）',
    seoTitle: 'レーダー式人感センサー：カメラなしで在室検知（2026年）',
    intro:
      'mmWaveレーダーセンサーは、画像を一切撮影することなく部屋の在室状況や呼吸のような微小な動きまで検知できるため、プレゼンスベースの自動化においてカメラよりプライバシーに配慮した代替手段となります。Aqara FP2（Aqara米国ストアの定価82.99ドル、2026年12月18日確認）はすぐに使えるオプションであり、Hi-LinkのLD2410/LD2410C/LD2450モジュール（LD2410CとESP32ボードを使ったDIY ESPHomeビルドは部品代約10ドルから、販売店によって変わる目安）は一般的な低コストの選択肢です。この記事では、レーダー式人感検知の仕組み、どのモジュールを選ぶか、どこに取り付けるか、カメラや人感センサーより優れている点、そしてHome Assistantへの組み込み方を解説します。',
    metaDescription:
      'レーダー式人感センサーは、カメラなしで静止した人も検知します。LD2410C、LD2450、Aqara FP2とFP300を価格・電源・設置で比較し、誤検知の対策も解説。',
    twitterDescription:
      'mmWaveレーダーセンサーはカメラなしで部屋の在室を検知します — PIR人感センサーより正確で、カメラよりプライバシーに配慮しています。',
    readTime: '読了時間6分',
    educationalLevel: 'Intermediate',
    audience: 'カメラを追加せずに正確な在室検知を求めるスマートホーム所有者',
    primaryTerm: 'radar 人感センサー スマートホーム',
    targetKeywords: [
      'radar 人感センサー スマートホーム',
      'mmwave 在室センサー カメラなし',
      '部屋 在室検知 カメラなし',
      'radar センサー home assistant',
      'プライバシー配慮 在室センサー',
    ],
    leadAnswerBlock:
      '**レーダー（mmWave）式人感センサーは、じっとしている人がいる部屋でも、画像を撮らずに在室を検知します。静止した人の検知ではPIRより優れ、カメラよりプライバシーに配慮できます。完成品はAqara FP2、自作はHi-Link LD2410CとESP32です。**',
    quickAnswerTop: {
      ja: {
        question: 'カメラなしで部屋の在室を検知できますか？',
        answer:
          'はい — mmWaveレーダー人感センサーは、電波を使って動きや呼吸のような微小な動きを感知することで、じっと座っている場合を含め、誰かが部屋にいるかどうかを検知でき、画像は一切撮影しません。これは、静止している人を短いタイムアウト後に検知しなくなるパッシブ赤外線（PIR）人感センサーの主な弱点を解決します。Aqara FP2（Aqara米国ストアの定価82.99ドル、有線、Wi-Fi + Bluetooth、ハブ不要）はすぐに使えるオプションで、HomeKitコントローラー連携を通じてHome Assistantとローカルでペアリングできます。Hi-LinkのLD2410/LD2410C/LD2450モジュール（LD2410CとESP32ボードのDIYビルドは部品代約10ドルから）は、より安価で手間のかかる選択肢で、ESPHomeをネイティブにサポートしています。',
        bullets: [
          'レーダーセンサーは単なる動きではなく静止時の在室も検知 — PIRの「静止すると検知しなくなる」問題を解決',
          '画像は一切撮影されない — 在室検知においてカメラよりプライバシーに配慮',
          'Aqara FP2：定価82.99ドル、すぐに使える、HomeKitコントローラー経由でHome Assistantとローカルにペアリング',
          'Hi-Link LD2410/LD2410C/LD2450：LD2410CのDIY ESPHomeビルドは部品代約10ドルから、ESPHomeコンポーネントをネイティブサポート',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要約', anchor: 'tldr' },
      { label: 'レーダー式人感検知の仕組み', anchor: 'how-it-works' },
      { label: 'レーダー vs PIR人感センサー vs カメラ', anchor: 'radar-vs-alternatives' },
      { label: 'レーダー式人感センサーのモジュールと製品の選び方', anchor: 'which-module' },
      { label: '信頼性は設置場所で決まる', anchor: 'placement' },
      { label: 'Home Assistant連携', anchor: 'ha-integration' },
      { label: 'カメラなしの見守り', anchor: 'camera-free-security' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'レーダー（mmWave）人感センサーは、静止している人も含めて部屋の在室を検知しますが、画像は一切撮影しません — 人感センサーより正確で、カメラよりプライバシーに配慮しています。' },
      { type: 'plain-terms', content: '通常の人感センサーは動いたものにしか気づかないため、あなたがじっと座って読書していても部屋が空だと判断してしまうことがあります。レーダーセンサーは光の代わりに電波を使い、呼吸のようなごく小さな動きも捉えるため、じっと座っている人にも気づけます。部屋の写真は一切撮影しません。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        items: [
          'mmWaveレーダーセンサーは、動きが必要なPIR人感センサーとは異なり、静止している人を含めて在室を検知する',
          '画像は撮影されない — 在室データのみで、この用途ではカメラよりプライバシーに配慮している',
          'すぐに使えるオプション：Aqara FP2（定価82.99ドル、有線、ハブ不要、HomeKitコントローラー経由でローカルにペアリング）。DIYオプション：Hi-Link LD2410/LD2410C/LD2450（LD2410CとESP32ボードの部品代約10ドルから、ESPHomeをネイティブサポート）',
          'Home Assistantに標準的な在室/占有エンティティとして組み込まれ、人感センサーと同じようにあらゆる自動化で利用可能',
          'レーダーを他のセンサータイプと組み合わせて誤検知をさらに減らす方法はセンサーフュージョンガイドを参照',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'レーダー式人感検知の仕組み',
        content:
          '**レーダーセンサーは低出力の電波を発し、その反射を測定することで動きや呼吸のような微小な動きまで検知し、これにより静止している人をタイムアウトさせるのではなく「在室」として登録できます。**',
        items: [
          'これは、動きによる熱シグネチャの変化しか検知できず、静止している在室者と空の部屋を区別できないパッシブ赤外線（PIR）人感センサーとは根本的に異なります。',
          '光や画像ではなく電波で動作するため、レーダーモジュールはケースに開口部が必要ありません。Hi-Linkによると、LD2410Cは24 GHzの信号を通し金属を含まないケースであれば、穴のないケースに隠した状態でも動作します。',
          '一部のレーダーセンサーは、単純な在室/不在の状態に加えて距離やゾーン情報も報告するため、自動化は部屋が在室かどうかだけでなく、部屋のどこに人がいるかにも反応できます — 例えばAqara FP2は、監視対象の部屋を最大30ゾーンに分割し、最大5人を同時に追跡できます。Aqaraはこの数値を、壁設置かつ40 m²以下の部屋での値とし、3人以下で最も良い結果になるとしています。',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: 'レーダー vs PIR人感センサー vs カメラ',
        content:
          '**カメラなしで正確な静止時在室検知が必要な場合はレーダーを選び、シンプルで低コストな動作トリガー自動化にはPIR人感センサーを選び、部屋が在室かどうかだけでなく何が、あるいは誰がいるかを特定する必要がある場合はカメラを選んでください。**',
        items: [
          'PIR人感センサーは安価で、廊下を通ったときに点灯する照明のような、動きの検知だけが必要な自動化には十分です — 「誰かがじっと座っている間は照明を点けたままにする」といった自動化には、回避策なしでは向いていません。',
          'カメラ（ローカルAIセキュリティカメラのガイドを参照）は特定の物や人を識別できますが、レーダーにはそれができません — 在室だけでなく識別が重要な場合はカメラを使ってください。',
          'レーダーセンサーは画像を記録しないため、「誰かがいるかどうか」だけを知ればよい自動化なら、寝室や浴室のような部屋にカメラは不要です。ただし在室データ自体から在宅時間が分かることがあるので、可能ならローカルで保管してください。',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: 'レーダー式人感センサーのモジュールと製品の選び方',
        content:
          '**じっと座っている人を検知したい最初の自作には、LD2410Cから始めてください。動いている人の位置が必要ならLD2450、完成品のゾーンセンサーならAqara FP2、コンセントがない場所にはFP300です。**',
        columns: ['選択肢', 'レーダー', '検知できる内容', '電源'],
        rows: [
          { '選択肢': 'Hi-Link LD2410C', 'レーダー': '24 GHz', '検知できる内容': '動作と静止、距離', '電源': '5 V、平均79 mA' },
          { '選択肢': 'Hi-Link LD2450', 'レーダー': '24 GHz', '検知できる内容': '動く対象3つまでの位置', '電源': '5 V、平均120 mA' },
          { '選択肢': 'Aqara FP2', 'レーダー': 'mmWave', '検知できる内容': '最大30ゾーン、5人', '電源': '有線、USB-C' },
          { '選択肢': 'Aqara FP300', 'レーダー': 'PIR + 60 GHz', '検知できる内容': '在室、最大6 m', '電源': 'CR2450電池2個' },
        ],
        items: [
          'LD2410Cのマニュアルは、動いている人、立っている人、座っている人、横になっている人を対象にしています。仕様表の調整範囲は0.75〜6 mですが、冒頭の説明では最大5 mです。',
          'LD2450は動く対象を追跡するモジュールで、6 m以内の最大3つの対象の位置と速度を報告します。動きを前提にした設計のため、完全に静止している人が相手なら最初の選択肢としてはあまり確実ではありません。',
          '安価でも省電力ではありません。5 Vで平均79 mAと120 mAを消費するため、両モジュールともUSBまたはACアダプター向けで、マニュアルは200 mAを超える電源を求めています。電池で使うならFP300のような完成品の電池式センサーを検討してください。',
          'ESPHomeには両方の組み込みコンポーネントがあります。LD2410用は動作と静止の在室、距離、ゲートごとの感度を、LD2450用は対象の位置と設定可能なゾーンを提供します。',
          '海外通販のモジュールやESP32ボードを日本で使う場合は、先に技適マークを確認してください。マークのない無線機は、使うと電波法違反となるおそれがあります（[近畿総合通信局の案内](https://www.soumu.go.jp/soutsu/kinki/kankyou/guide/gaikoku.html)、2026年12月18日確認）。',
        ],
      },
      placement: {
        id: 'placement',
        title: '信頼性は設置場所で決まる',
        content:
          '**誤検知の多くは、動くもの、強く反射するもの、センサーの背後にあるものが原因です。そのため取り付けと調整は、モジュール選びと同じくらい重要です。**',
        items: [
          'Hi-Linkのマニュアルは、ペット、揺れるカーテン、送風口に向いた大きな植物、エアコン、扇風機、強い反射物を干渉源として挙げています。',
          'LD2410Cについてマニュアルは、高さ2.6〜3 mの天井設置か1.5〜2 mの壁設置を、LD2450については1.5〜2 mの壁設置を推奨しています。',
          'LD2410Cはモジュールの背後の動きを拾うことがあります。マニュアルは背面に金属シールドを推奨し、前面のカバーに金属を含めないよう求めています。',
          '部屋ごとに検知範囲と感度を設定してください。ESPHomeのLD2410の背景キャリブレーションには、ファームウェアV2.44以降と無人の部屋が必要です。',
          'LD2410CはBluetoothを備え、初期パスワードはHiLinkです。近くの人に設定を変えられないよう、パスワードを変更するかBluetoothをオフにしてください。',
          '複数の24 GHzレーダーモジュールを互いに向き合わせないでください。',
        ],
        callouts: [{ type: 'warning', text: '湿気の多い部屋：AqaraはFP2センサーをIPX5としていますが、USB-A電源アダプターと壁のコンセントは防水であることが望ましいとしています。ACアダプターを分解したり固定配線を変更したりせず、現地の電気に関する規則に従ってください。これは一般的な情報であり、電気工事の助言ではありません。不明な場合は有資格の電気工事士に相談してください。自作のESP32センサーには防水・防湿の保護等級がありません。浴室などの水回りでは使わないでください。' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Home Assistant連携',
        content:
          '**レーダー人感センサーは通常、Home Assistantにバイナリの在室センサー（場合によっては追加のゾーン/距離センサー）として組み込まれ、人感センサーエンティティと同じようにあらゆる自動化で利用できます。**',
        items: [
          'Aqara FP2はWi-Fi（2.4GHz）とBluetoothで接続し、ローカルのHomeKitコントローラー連携を通じてHome Assistantとペアリングします — Aqaraハブは不要です。ただしAqaraは、一部の新機能にはAqaraのサブスクリプションが必要な場合があるとしています。Hi-Link LD2410/LD2410C/LD2450ベースのDIYビルドは、本来ローカルであるESPHomeを使ってESP32上で動作します。ローカル制御が重要な場合は、購入前に具体的な製品の連携方法を確認してください — 市場のすべてのレーダーセンサーがクラウド依存を回避しているわけではありません。',
          'エンティティは標準的な人感センサーのように振る舞うため、人感センサーを中心に構築された既存の自動化は、多くの場合、最小限の変更でレーダーセンサーに適応できます — トリガーエンティティを置き換え、自動化ロジックはそのまま維持します。',
          'センサーフュージョンによりレーダーを他のセンサータイプ（接点センサー、カメラ、音声）と組み合わせることで、誤検知をさらに減らせます — スマートホームガイドのセンサーフュージョンを参照してください。',
          '電池式の選択肢：Aqara FP300はPIRと60GHz mmWaveレーダーを組み合わせ、CR2450電池2個で動作します（Aqara公表値でZigbeeなら約3年、Threadなら約2年）。Aqara米国ストアの定価は49.99ドルで、公称検知距離は最大6mです。Wi-Fiではなく、Zigbeeコーディネーター経由、またはThread対応のMatterコントローラーを使うThread接続でペアリングするため、近くにコンセントがない部屋に向いています。',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: 'カメラなしの見守り：長時間滞在とセンシティブな場所',
        content:
          '**レーダーは、部屋が想定より長く使用されている場合や、無人のはずの部屋で動きがある場合に、画像を一切撮影せずにアラートを出せます。ただし分かるのは「誰かがいる」ことだけで、誰か・何かは分かりません。**',
        items: [
          '長時間滞在のアラートは、在室センサーにタイマーを組み合わせた仕組みです。Home Assistantでは、在室エンティティが設定時間（例：バスルームが30分間使用中）を超えてオンのままのときに動作させます。',
          '無人の部屋の警報にするには、外出モードや夜間モードのときだけオートメーションを有効にし、その部屋やゾーンのレーダーエンティティがオンになったら通知します。ゾーンや感度を調整しないと、ペットや動く物を人と誤検知することがあるため、警報として頼る前に誤報をテストしてください。',
          'Aqara FP2のようなレーダーセンサーはHome AssistantやHomeKitに接続でき、通知を送れます。有人監視の警備サービスがサードパーティ製の在室センサーを受け付けるかは事業者によるため、購入前に確認してください。',
          '在室データも、特定の人に結び付けたり、従業員や入居者の監視に使ったりすれば個人データになり得ます。EUでは、カメラがなくても職場や介護施設での監視には法的根拠、通知、従業員代表の関与が必要になる場合があります。自宅以外で導入する前に法的助言を受けてください。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'レーダーセンサーは画像を撮影しますか？', a: 'いいえ — レーダー人感センサーは電波の反射によって在室を検知し、画像は撮影しません。これが、在室検知においてカメラに対する中核的なプライバシー上の利点です。' },
          { q: 'レーダーセンサーは完全に静止して座っている人を検知できますか？', a: 'はい — これがPIR人感センサーに対する主な利点です。PIRは動きに依存し、通常は誰かが動かなくなるとタイムアウトします。レーダーは呼吸のような微小な動きを検知して、在室が続いていることを登録できます。' },
          { q: 'レーダー人感センサーの価格はどのくらいですか？', a: '2026年12月18日に確認したAqara米国ストアの定価は、FP2が82.99ドル、電池式のFP300が49.99ドルです。他の販売店の価格は異なります。Hi-LinkのLD2410、LD2410C、LD2450モジュールとESP32ボードを使う自作は、LD2410C版で部品代約10ドルからです。2026年12月18日時点の掲載価格は、LCSCのLD2410C-Pモジュールが1個5.10ドル、SeeedのXIAO ESP32-C3ボードが4.90ドルでした。送料とUSB電源は別途で、マーケットプレイスの販売者はかなり高い場合があります。購入前に現在の価格を確認してください。' },
          { q: 'レーダーセンサーは壁やドア越しに機能しますか？', a: '限定的で不確実な範囲でのみです — Hi-Link LD2410に関するHome Assistantコミュニティのスレッド（出典にリンク）では、ある利用者が、レーダーは壁、特に薄い木の壁を通り抜けると指摘しています。これは有用な検知ではなく誤検知の原因になることがあります。壁越しの意図的な検知を前提に自動化を設計しないでください。隣室からのトリガーが見られる場合は、検知範囲と感度を下げてください。' },
          { q: 'レーダーセンサーはあらゆる用途でPIR人感センサーより優れていますか？', a: 'いいえ — PIRセンサーは安価で、シンプルな動作トリガー自動化には十分です。レーダーは、正確な静止時在室検知が特に必要な場合に、追加コストに見合う価値があります。' },
          { q: 'カメラの代わりにレーダーセンサーをセキュリティ用途に使えますか？', a: 'レーダーは在室/侵入を検知できますが、カメラのように誰が、あるいは何がそれを引き起こしたのかを識別することはできません — 識別が必要なセキュリティ用途には、カメラ（またはセンサーフュージョンによるレーダーとカメラの併用）がより完全なソリューションです。' },
          { q: 'レーダーセンサーが動作するのにインターネットアクセスは必要ですか？', a: 'これは具体的な製品の連携方法によります — オフラインでの信頼性が重要な場合は、購入前にローカル連携（Zigbee、ESPHome）を使うか、クラウド依存のアプリを使うかを確認してください。' },
          { q: 'カメラなしでレーダーは長時間の居座りを検知できますか？', a: 'はい。空間が設定時間を超えて継続的に使われていることを、在室センサーとタイマーの組み合わせで検知できます。誰がいるか、何をしているかは分からないため、バスルームや倉庫での長時間滞在アラートには向きますが、人物の特定には向きません。' },
          { q: '警備会社はカメラなしで屋内の動きを監視できますか？', a: 'レーダーやPIRセンサーは、Home AssistantやHomeKitの通知を通じて屋内の在室アラートを送れます。有人監視の警備サービスがサードパーティ製の在室センサーを受け付けるかは事業者によるため、購入前に確認してください。' },
          { q: 'レーダー式の人感センサーにはどのモジュールを選べばよいですか？', a: '完全にじっとしている可能性がある人を検知するなら、マニュアルが動作と静止の在室を対象にしているHi-Link LD2410Cから始めてください。動く対象3つまでの位置が必要ならLD2450、自作したくない場合はAqara FP2やFP300のような完成品を選びます。' },
          { q: '安くて省電力な人体検知用レーダーセンサーはありますか？', a: '安いものはあります。LD2410クラスのモジュールとESP32ボードの自作なら部品代は約10ドルからで、販売店によって変わる目安です。省電力とは言えません。LD2410Cのマニュアルは5 Vで平均79 mA、LD2450は120 mAとしているため、USBか商用電源を前提にしてください。電池で使うなら、Aqara FP300のようなPIRとレーダーの完成品が適しています。' },
          { q: '海外から取り寄せたレーダーセンサーやモジュールは日本で使えますか？', a: '使う前に技適マーク（技術基準適合証明）を確認してください。総務省の[近畿総合通信局の案内](https://www.soumu.go.jp/soutsu/kinki/kankyou/guide/gaikoku.html)は、外国規格の無線機を国内で使うと電波法違反となるおそれがあるとしています（2026年12月18日確認）。海外ストアで買うレーダーセンサーのほか、自作に使うレーダーモジュールやESP32ボードも電波を出すため、型番ごとに確認が必要です。この記事で紹介した製品の技適取得状況は確認していません。一般的な情報であり、法的な助言ではありません。' },
          { q: '日本の販売店で買える電池式のミリ波人感センサーはありますか？', a: '選択肢の一つがSwitchBot 人感センサーProです。[SwitchBotの発表](https://prtimes.jp/main/html/rd/p/000000132.000057002.html)によると、PIRと60GHzミリ波レーダーを搭載し、単4電池2本で約2年（1日約10回、1回30分の反応を想定した目安）、検知範囲は動いている人で最大約8m、静止している人で約5mです。2025年10月31日の発売時の公式価格は4,980円（税込）でした。[Home AssistantのSwitchBot連携](https://www.home-assistant.io/integrations/switchbot/)にはPresence Sensorの記載がありますが、手元の型番が対象かは購入前に確認してください（2026年12月18日確認）。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[スマートホームにおけるセンサーフュージョン](/ja/smart-home/sensor-fusion-smart-home-2027) — レーダーと他のセンサータイプの組み合わせ',
          '[Frigateを使ったローカルAIセキュリティカメラ](/ja/smart-home/local-ai-security-camera) — 在室のみのレーダーに対する識別の代替手段',
          '[スマートホームのプライバシーリスク](/ja/smart-home/smart-home-privacy-risks) — レーダー式人感検知が対応するより広いプライバシー上の文脈',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考資料',
        items: [
          '[Aqara: FP2 Presence Sensor – 製品ページ](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – 製品ページ](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[Aqara米国ストア: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[Aqara米国ストア: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – マニュアル v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – マニュアル v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – コンポーネント文書](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – コンポーネント文書](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: HomeKit Device連携](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Home Assistantコミュニティ：LD2410 ESPHomeのヒント（利用者の報告）](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
          '[近畿総合通信局：外国製無線機と技適マーク](https://www.soumu.go.jp/soutsu/kinki/kankyou/guide/gaikoku.html)',
          '[SwitchBot：人感センサーPro発売の発表](https://prtimes.jp/main/html/rd/p/000000132.000057002.html)',
          '[Home Assistant: SwitchBot Bluetooth連携](https://www.home-assistant.io/integrations/switchbot/)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'レーダー式人感センサー：カメラなしの部屋の在室検知（2026年）',
      description: 'カメラなしで部屋の在室を検知するレーダー人感センサー：mmWaveセンシングの仕組みと、人感センサーやカメラより優れている点。',
      url: 'https://www.promptquorum.com/ja/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'ja',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'レーダー人感センサー' }, { '@type': 'Thing', name: 'mmWaveセンシング' }, { '@type': 'Thing', name: '在室検知' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-zh.webp',
    title: '雷达人体存在感应：无需摄像头的房间占用检测（2026年）',
    seoTitle: '雷达人体存在传感器：无需摄像头的检测指南（2026年）',
    intro:
      '毫米波（mmWave）雷达传感器可以检测房间的占用情况，甚至呼吸等微小动作，而无需捕获任何图像，这使其成为基于存在感应自动化时比摄像头更注重隐私的替代方案。Aqara FP2（Aqara美国商店标价82.99美元，2026年12月18日核实）是一款即插即用的选择，而Hi-Link的LD2410/LD2410C/LD2450模块（用LD2410C配合ESP32开发板进行DIY ESPHome构建，零件约10美元起，为估算值，因卖家而异）是常见的低成本方案。本文介绍雷达存在感应的工作原理、该选哪个模块、安装在哪里、它在哪些方面优于摄像头或运动传感器，以及如何将其接入Home Assistant。',
    metaDescription:
      '雷达人体存在传感器无需摄像头即可发现静坐的人。从价格、供电和安装位置比较LD2410C、LD2450、Aqara FP2与FP300，并说明如何减少误报。',
    twitterDescription:
      '毫米波雷达传感器无需摄像头即可检测房间占用——比PIR运动传感器更准确，比摄像头更注重隐私。',
    readTime: '阅读时间6分钟',
    educationalLevel: 'Intermediate',
    audience: '希望在不添加摄像头的情况下实现精准存在检测的智能家居用户',
    primaryTerm: 'radar 存在传感器 智能家居',
    targetKeywords: [
      'radar 存在传感器 智能家居',
      'mmwave 占用传感器 无摄像头',
      '房间存在检测 无摄像头',
      'radar 传感器 home assistant',
      '隐私友好 占用传感器',
    ],
    leadAnswerBlock:
      '**雷达（毫米波）存在传感器不拍摄任何图像，就能发现房间里有人，即使对方静坐不动。检测静止的人，它胜过PIR运动传感器，也比摄像头更注重隐私。现成产品：Aqara FP2；自制：Hi-Link LD2410C加ESP32。**',
    quickAnswerTop: {
      zh: {
        question: '我可以在不使用摄像头的情况下检测房间占用吗？',
        answer:
          '可以——毫米波雷达存在传感器通过无线电波感应运动和呼吸等微小动作，即使有人一动不动地坐着，也能检测出房间是否有人，且不捕获任何图像。这解决了被动红外（PIR）运动传感器的主要局限：在短暂超时后就无法再检测静止不动的人。Aqara FP2（Aqara美国商店标价82.99美元，有线连接，Wi-Fi + 蓝牙，无需网关）是一款即插即用的产品，可通过HomeKit Controller集成在本地与Home Assistant配对；Hi-Link的LD2410/LD2410C/LD2450模块（用LD2410C配合ESP32开发板自制，零件约10美元起）则是更便宜、需要更多动手操作的方案，原生支持ESPHome。',
        bullets: [
          '雷达传感器可检测静止占用，而不仅仅是运动——解决了PIR传感器"静止后无法检测"的问题',
          '不捕获任何图像——在存在检测方面比摄像头更注重隐私',
          'Aqara FP2：标价82.99美元，即插即用，通过HomeKit Controller在本地与Home Assistant配对',
          'Hi-Link LD2410/LD2410C/LD2450：用LD2410C进行DIY ESPHome构建，零件约10美元起，原生支持ESPHome组件',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: '雷达存在感应的工作原理', anchor: 'how-it-works' },
      { label: '雷达 vs PIR运动传感器 vs 摄像头', anchor: 'radar-vs-alternatives' },
      { label: '如何选择雷达模块或传感器', anchor: 'which-module' },
      { label: '安装位置决定可靠性', anchor: 'placement' },
      { label: 'Home Assistant集成', anchor: 'ha-integration' },
      { label: '无摄像头监测', anchor: 'camera-free-security' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '雷达（毫米波）存在传感器可以检测房间占用情况，包括静止不动的人，且无需捕获图像——比运动传感器更准确，比摄像头更注重隐私。' },
      { type: 'plain-terms', content: '普通运动传感器只能察觉到移动的物体，因此即使你静静地坐着阅读，它也可能认为房间是空的。雷达传感器使用无线电波而非光线，能捕捉呼吸等极微小的动作，因此能发现静坐不动的人，而且全程不拍摄房间图像。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        items: [
          '毫米波雷达传感器可以检测包括静止不动的人在内的占用情况，而PIR运动传感器则需要运动才能触发',
          '不捕获任何图像——仅有存在数据，在此用途上比摄像头更注重隐私',
          '即插即用方案：Aqara FP2（标价82.99美元，有线，无需网关，通过HomeKit Controller在本地配对）。DIY方案：Hi-Link LD2410/LD2410C/LD2450（用LD2410C配合ESP32开发板，零件约10美元起，原生支持ESPHome）',
          '可作为标准的存在/占用实体接入Home Assistant，可像运动传感器一样用于任何自动化',
          '有关将雷达与其他传感器类型结合以进一步减少误报，请参阅传感器融合指南',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: '雷达存在感应的工作原理',
        content:
          '**雷达传感器发射低功率无线电波并测量其反射，以检测运动甚至呼吸等微小动作，这使其能够将静止不动的人识别为"在场"，而不是在超时后判定为无人。**',
        items: [
          '这与被动红外（PIR）运动传感器有本质区别，后者只能检测由运动引起的热特征变化，无法区分静止的在场人员与空房间。',
          '由于它依靠无线电波而非光线或图像工作，雷达模块的外壳无需开孔：Hi-Link称，只要外壳能透过24 GHz信号且不含金属，LD2410C可以藏在无孔外壳内工作。',
          '除了简单的占用/未占用状态外，一些雷达传感器还能报告距离和区域信息，使自动化不仅能响应房间是否有人，还能响应房间内的具体位置——例如Aqara FP2可将监测房间划分为最多30个区域，并可同时追踪最多5人。Aqara称这些数值适用于壁装、面积不超过40平方米的房间，且人数不超过三人时效果最好。',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: '雷达 vs PIR运动传感器 vs 摄像头',
        content:
          '**当你需要在不使用摄像头的情况下精准检测静止占用时选择雷达；当你需要简单、低成本的运动触发自动化时选择PIR运动传感器；当你需要识别在场的是什么或是谁，而不仅仅是房间是否有人时选择摄像头。**',
        items: [
          'PIR运动传感器更便宜，足以满足只需检测运动的自动化需求，比如你经过时自动亮起的走廊灯——但对于"只要有人静坐就保持灯亮"这类自动化，若不采用变通方法，PIR并不适合。',
          '摄像头（参见本地AI安防摄像头指南）可以识别具体的物体或人，而雷达无法做到——当识别比单纯的存在检测更重要时，请使用摄像头。',
          '雷达传感器不记录图像，因此只需知道"是否有人在这里"的自动化，在卧室或浴室这类房间无需安装摄像头。不过存在数据本身仍可能暴露您何时在家，请尽量保存在本地。',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: '如何选择雷达模块或传感器',
        content:
          '**第一次自制、需要发现静坐的人，请从LD2410C开始。需要移动人员的位置选LD2450，需要现成的分区传感器选Aqara FP2，附近没有插座时选FP300。**',
        columns: ['选项', '雷达', '可报告内容', '供电'],
        rows: [
          { '选项': 'Hi-Link LD2410C', '雷达': '24 GHz', '可报告内容': '运动与静止、距离', '供电': '5 V，平均79 mA' },
          { '选项': 'Hi-Link LD2450', '雷达': '24 GHz', '可报告内容': '最多3个移动目标的位置', '供电': '5 V，平均120 mA' },
          { '选项': 'Aqara FP2', '雷达': 'mmWave', '可报告内容': '最多30个区域、5人', '供电': '有线，USB-C' },
          { '选项': 'Aqara FP300', '雷达': 'PIR + 60 GHz', '可报告内容': '存在检测，最远6米', '供电': '2节CR2450电池' },
        ],
        items: [
          'LD2410C手册涵盖运动、站立、静坐和躺卧的人。其规格表给出0.75–6米的可调范围，而手册简介则称最远5米。',
          'LD2450是运动目标跟踪模块：可报告6米内最多三个目标的位置和速度。它围绕运动设计，因此对于完全静止的人，并不是更稳妥的首选。',
          '便宜不等于省电：两款模块在5 V下平均电流分别为79 mA和120 mA，适合USB或电源适配器供电，手册要求电源能力大于200 mA。需要电池供电时，请考虑FP300这类成品电池传感器。',
          'ESPHome为两者都提供内置组件：LD2410组件提供运动与静止存在、距离和各距离门灵敏度；LD2450组件提供目标位置和可配置区域。',
        ],
      },
      placement: {
        id: 'placement',
        title: '安装位置决定可靠性',
        content:
          '**许多误触发来自会移动、反射强烈或位于传感器背后的物体，因此安装和调校与模块本身同样重要。**',
        items: [
          'Hi-Link手册将宠物、摆动的窗帘、正对出风口的大型植物、空调、风扇和强反射物列为干扰源。',
          '对于LD2410C，手册建议吸顶安装高度2.6–3米或壁装1.5–2米；对于LD2450，建议壁装1.5–2米。',
          'LD2410C可能探测到模块背后的运动；手册建议在背面加金属屏蔽，且正面外壳不得含金属。',
          '按房间分别设置探测距离和灵敏度。ESPHome中LD2410的背景校准需要V2.44或更高版本固件，且房间内无人。',
          'LD2410C带蓝牙，默认密码为HiLink：请修改密码或关闭蓝牙，避免附近的人更改设置。',
          '不要让多个24 GHz雷达模块相互对射。',
        ],
        callouts: [{ type: 'warning', text: '潮湿房间：Aqara称FP2传感器为IPX5防护，但提示USB-A电源适配器和墙上插座应具备防水条件。请勿拆开电源适配器或改动固定布线，并遵守当地电气规范。本内容为一般性信息，并非电气建议；如有疑问，请咨询有资质的电工。自制的ESP32传感器没有防潮防水等级，请勿在浴室等潮湿区域使用。' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Home Assistant集成',
        content:
          '**雷达存在传感器通常作为二元占用传感器（有时还包括额外的区域/距离传感器）接入Home Assistant，可像运动传感器实体一样用于任何自动化。**',
        items: [
          'Aqara FP2通过Wi-Fi（2.4GHz）加蓝牙连接，并通过本地HomeKit Controller集成与Home Assistant配对——无需Aqara网关；Aqara提示部分新功能可能需要Aqara订阅。基于Hi-Link LD2410/LD2410C/LD2450的DIY构建运行在ESP32上，使用天生本地化的ESPHome。如果本地控制对你很重要，购买前请确认具体产品的集成方式——并非市场上所有雷达传感器都能避免云依赖。',
          '由于该实体的行为与标准存在传感器相同，围绕运动传感器构建的现有自动化通常只需极少改动即可适配雷达传感器——替换触发实体，保留自动化逻辑不变。',
          '通过传感器融合将雷达与其他类型的传感器（接触传感器、摄像头、音频）结合，可进一步减少误报——请参阅智能家居指南中的传感器融合部分。',
          '电池供电选项：Aqara FP300结合PIR与60 GHz mmWave雷达，使用两节CR2450电池（Aqara称Zigbee模式约3年、Thread模式约2年），Aqara美国商店标价49.99美元，标称探测距离最远6米。它通过Zigbee协调器配对，或通过支持Thread的Matter控制器以Thread方式配对，而非Wi-Fi，适合附近没有插座的房间。',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: '无摄像头监测：滞留检测与敏感区域',
        content:
          '**雷达可以在房间被占用时间超出预期，或本应无人的房间出现移动时发出提醒，全程不采集任何图像——但它只能报告“有人在”，无法判断是谁或是什么。**',
        items: [
          '滞留提醒是在存在传感器之上叠加计时逻辑：在Home Assistant中，当存在实体持续为开启状态超过设定时间（例如卫生间被占用30分钟）时触发。',
          '对于空房间提醒，仅在离家或夜间模式下启用自动化，并在该房间或区域的雷达实体变为开启时发送通知。如果不调整区域和灵敏度，雷达可能把宠物或移动物体误判为人，因此在将其作为警报依赖之前，请先测试误报。',
          'Aqara FP2等雷达传感器可接入Home Assistant和HomeKit，由它们发送通知。有专业监控的报警服务商是否接受第三方存在传感器取决于服务商，购买前请先询问。',
          '当存在数据与具体个人关联，或用于监控员工或住户时，仍可能属于个人数据。在欧盟，即使没有摄像头，工作场所或护理机构的监控也可能需要法律依据、告知以及劳资委员会的参与；在自己家之外部署前，请先获取法律意见。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '雷达传感器会捕获图像吗？', a: '不会——雷达存在传感器通过无线电波反射检测占用情况，而非图像捕获。这是它相较于摄像头在存在检测方面的核心隐私优势。' },
          { q: '雷达传感器能检测完全静止不动的人吗？', a: '能——这是它相较于PIR运动传感器的主要优势，PIR依赖运动，通常在有人停止移动后会超时失效。雷达可以检测呼吸等微小动作，以确认持续占用。' },
          { q: '雷达存在传感器的价格是多少？', a: '2026年12月18日核实的Aqara美国商店标价：FP2为82.99美元，电池供电的FP300为49.99美元；其他卖家价格会有差异。使用Hi-Link LD2410、LD2410C或LD2450模块搭配ESP32开发板自制，LD2410C版本零件约10美元起：2026年12月18日，LCSC上LD2410C-P模块单件标价5.10美元，Seeed的XIAO ESP32-C3开发板标价4.90美元。运费和USB电源另计，电商平台卖家的价格可能明显更高。购买前请核实当前价格。' },
          { q: '雷达传感器能穿透墙壁或门检测吗？', a: '只能在有限且不太可靠的程度上——Home Assistant社区关于Hi-Link LD2410的帖子（链接见来源）中，一位用户指出雷达会穿透墙壁，尤其是薄木墙，这可能导致误报而非有用的检测。不要围绕刻意的隔墙检测来设计自动化；如果发现来自相邻房间的触发，请降低检测范围和灵敏度。' },
          { q: '雷达传感器在所有用例中都比PIR运动传感器更好吗？', a: '不是——PIR传感器更便宜，对于简单的运动触发自动化来说完全够用。只有当你确实需要精准的静止占用检测时，雷达的额外成本才值得。' },
          { q: '我可以用雷达传感器代替摄像头来实现安防吗？', a: '雷达可以检测存在/入侵，但无法像摄像头那样识别触发的是谁或是什么——对于需要识别功能的安防应用，摄像头（或通过传感器融合将雷达与摄像头结合）是更完整的解决方案。' },
          { q: '雷达传感器工作需要联网吗？', a: '这取决于具体产品的集成方式——如果离线可靠性对你很重要，购买前请确认它使用的是本地集成（Zigbee、ESPHome）还是依赖云端的应用程序。' },
          { q: '雷达能在没有摄像头的情况下检测滞留吗？', a: '可以，即检测某个空间被持续占用超过设定时间：存在传感器加计时器。它无法判断是谁在场或在做什么，因此适合卫生间或储物间的超时提醒，不适合身份识别。' },
          { q: '家庭安防服务商能在没有摄像头的情况下监测室内移动吗？', a: '雷达和PIR传感器可通过Home Assistant或HomeKit通知提供室内存在提醒。有专业监控的报警服务商是否接受第三方存在传感器取决于服务商，购买前请先询问。' },
          { q: '存在检测应该选哪种雷达传感器模块？', a: '如果对象可能完全静坐不动，请从Hi-Link LD2410C开始，其手册涵盖运动和静止存在。需要最多三个移动目标的位置时选LD2450；不想自己动手时，选Aqara FP2或FP300这类成品。' },
          { q: '有没有便宜又省电的人体检测雷达传感器？', a: '便宜的有：用LD2410级模块加ESP32开发板自制，零件约10美元起，为估算值，因卖家而异。省电则谈不上：LD2410C手册标注5 V下平均79 mA，LD2450手册为120 mA，请按USB或市电供电规划。需要电池供电时，Aqara FP300这类PIR加雷达的成品更合适。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[智能家居中的传感器融合](/zh/smart-home/sensor-fusion-smart-home-2027) — 将雷达与其他类型的传感器结合',
          '[使用Frigate的本地AI安防摄像头](/zh/smart-home/local-ai-security-camera) — 纯存在检测雷达的识别替代方案',
          '[智能家居隐私风险](/zh/smart-home/smart-home-privacy-risks) — 雷达存在感应所应对的更广泛隐私背景',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          '[Aqara: FP2 Presence Sensor – 产品页面](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – 产品页面](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[Aqara美国商店: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[Aqara美国商店: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – 手册 v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – 手册 v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – 组件文档](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – 组件文档](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: HomeKit Device集成](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Home Assistant社区：LD2410 ESPHome技巧（用户反馈）](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '雷达人体存在感应：无需摄像头的房间占用检测（2026年）',
      description: '无需摄像头即可检测房间占用的雷达存在传感器：毫米波感应的工作原理，以及它优于运动传感器或摄像头的地方。',
      url: 'https://www.promptquorum.com/zh/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'zh',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: '雷达存在传感器' }, { '@type': 'Thing', name: '毫米波感应' }, { '@type': 'Thing', name: '占用检测' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-es.webp',
    title: 'Detección de presencia por radar: ocupación de habitaciones sin cámara (2026)',
    seoTitle: 'Sensor de presencia por radar sin cámara: guía (2026)',
    intro:
      'Los sensores de radar mmWave detectan la ocupación de una habitación e incluso micromovimientos como la respiración sin capturar ninguna imagen, lo que los convierte en una alternativa más respetuosa con la privacidad que una cámara para automatizaciones basadas en presencia. El Aqara FP2 (82,99 $ de precio de lista en la tienda estadounidense de Aqara, comprobado el 18 de diciembre de 2026) es una opción lista para usar, mientras que los módulos LD2410/LD2410C/LD2450 de Hi-Link (un montaje DIY con ESPHome, un LD2410C y una placa ESP32 parte de unos 10 $ en piezas, una estimación que varía según el vendedor) son la vía habitual de menor coste. Este artículo explica cómo funciona la detección de presencia por radar, qué módulo elegir, dónde montarlo, en qué casos supera a una cámara o a un sensor de movimiento y cómo integrarlo en Home Assistant.',
    metaDescription:
      'Los sensores de presencia por radar detectan a una persona quieta sin cámara. LD2410C, LD2450, Aqara FP2 y FP300 según precio, consumo y montaje.',
    twitterDescription:
      'Los sensores de radar mmWave detectan la ocupación de una habitación sin cámara: más precisos que los sensores de movimiento PIR y más respetuosos con la privacidad que una cámara.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Propietarios de casas inteligentes que desean una detección de presencia precisa sin añadir una cámara',
    primaryTerm: 'sensor radar presencia casa inteligente',
    targetKeywords: [
      'sensor radar presencia casa inteligente',
      'sensor ocupacion mmwave sin camara',
      'deteccion presencia habitacion sin camara',
      'sensor radar home assistant',
      'sensor ocupacion respetuoso privacidad',
    ],
    leadAnswerBlock:
      '**Un sensor de presencia por radar (mmWave) sabe que una habitación está ocupada, incluso por alguien quieto, sin capturar imágenes. Supera al PIR con personas quietas y respeta más la privacidad que una cámara. Listo para usar: Aqara FP2. DIY: Hi-Link LD2410C con ESP32.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo detectar la ocupación de una habitación sin cámara?',
        answer:
          'Sí: los sensores de presencia por radar mmWave detectan si hay alguien en una habitación, incluso cuando está sentado sin moverse, mediante la detección de movimiento y micromovimientos (como la respiración) a través de ondas de radio, sin capturar ninguna imagen. Esto resuelve la principal limitación de los sensores de movimiento por infrarrojos pasivos (PIR), que dejan de detectar a una persona inmóvil tras un breve período de espera. El Aqara FP2 (82,99 $ de precio de lista en la tienda estadounidense de Aqara, con cable, Wi-Fi + Bluetooth, sin necesidad de hub) es una opción lista para usar que se empareja localmente con Home Assistant a través de la integración HomeKit Controller; los módulos LD2410/LD2410C/LD2450 de Hi-Link (un montaje DIY con un LD2410C y una placa ESP32 parte de unos 10 $ en piezas) son la vía más económica y práctica, con soporte nativo de ESPHome.',
        bullets: [
          'Los sensores de radar detectan la ocupación estática, no solo el movimiento: resuelven el problema del PIR de "dejar de detectar al quedarse quieto"',
          'No se captura ninguna imagen: más respetuoso con la privacidad que una cámara para la detección de presencia',
          'Aqara FP2: 82,99 $ de precio de lista, listo para usar, se empareja localmente con Home Assistant a través de HomeKit Controller',
          'Hi-Link LD2410/LD2410C/LD2450: montaje DIY con ESPHome y el LD2410C desde unos 10 $ en piezas, soporte nativo de componentes ESPHome',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Cómo funciona la detección de presencia por radar', anchor: 'how-it-works' },
      { label: 'Radar vs. movimiento PIR vs. cámara', anchor: 'radar-vs-alternatives' },
      { label: 'Qué módulo o sensor de radar elegir', anchor: 'which-module' },
      { label: 'La colocación decide la fiabilidad', anchor: 'placement' },
      { label: 'Integración con Home Assistant', anchor: 'ha-integration' },
      { label: 'Vigilancia sin cámara', anchor: 'camera-free-security' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Los sensores de presencia por radar (mmWave) detectan la ocupación de una habitación, incluida una persona inmóvil, sin capturar ninguna imagen: más precisos que los sensores de movimiento y más respetuosos con la privacidad que una cámara.' },
      { type: 'plain-terms', content: 'Un sensor de movimiento normal solo detecta lo que se mueve, por lo que puede pensar que una habitación está vacía aunque estés sentado sin moverte leyendo. Un sensor de radar usa ondas de radio en lugar de luz y capta movimientos mínimos como la respiración, así que puede notar a alguien sentado e inmóvil sin tomar ninguna imagen de la habitación.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Los sensores de radar mmWave detectan la ocupación, incluida una persona inmóvil, a diferencia de los sensores de movimiento PIR, que necesitan movimiento para activarse',
          'No se captura ninguna imagen: solo datos de presencia, lo que resulta más respetuoso con la privacidad que una cámara para este uso',
          'Opción lista para usar: Aqara FP2 (82,99 $ de precio de lista, con cable, sin necesidad de hub, se empareja localmente a través de HomeKit Controller). Opción DIY: Hi-Link LD2410/LD2410C/LD2450 (desde unos 10 $ en piezas con un LD2410C y una placa ESP32, soporte nativo de ESPHome)',
          'Se integra en Home Assistant como una entidad estándar de presencia/ocupación, utilizable en cualquier automatización igual que un sensor de movimiento',
          'Consulta la guía de fusión de sensores para combinar el radar con otros tipos de sensores y reducir aún más los falsos positivos',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Cómo funciona la detección de presencia por radar',
        content:
          '**Un sensor de radar emite ondas de radio de baja potencia y mide las reflexiones para detectar movimiento e incluso micromovimientos como la respiración, lo que le permite registrar a una persona inmóvil como "presente" en lugar de darla por ausente tras un tiempo de espera.**',
        items: [
          'Esto difiere fundamentalmente de un sensor de movimiento por infrarrojos pasivo (PIR), que solo detecta cambios de firma térmica provocados por el movimiento y no puede distinguir a un ocupante inmóvil de una habitación vacía.',
          'Como funciona con ondas de radio y no con luz ni imágenes, un módulo de radar no necesita una abertura en su carcasa: según Hi-Link, el LD2410C puede funcionar oculto en una carcasa sin agujeros, siempre que esta deje pasar la señal de 24 GHz y no contenga metal.',
          'Algunos sensores de radar informan de la distancia y la zona además de un simple estado ocupado/desocupado, lo que permite que las automatizaciones reaccionen según dónde se encuentra alguien en la habitación, no solo si está ocupada: el Aqara FP2, por ejemplo, divide una habitación monitorizada en hasta 30 zonas y puede seguir hasta 5 personas simultáneamente. Aqara da estas cifras para montaje en pared, en habitaciones de hasta 40 m², con los mejores resultados con un máximo de tres personas.',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: 'Radar vs. movimiento PIR vs. cámara',
        content:
          '**Elige radar cuando necesites una detección precisa de ocupación estática sin cámara; elige sensores de movimiento PIR para automatizaciones sencillas y económicas activadas por movimiento; elige una cámara cuando necesites identificar qué o quién está presente, no solo si la habitación está ocupada.**',
        items: [
          'Los sensores de movimiento PIR son más baratos y suficientes para automatizaciones que solo necesitan detectar movimiento, como una luz de pasillo que se enciende al pasar; sin soluciones alternativas, no son adecuados para automatizaciones del tipo "mantener la luz encendida mientras alguien está sentado sin moverse".',
          'Una cámara (consulta la guía de cámaras de seguridad con IA local) puede identificar objetos o personas específicas, algo que el radar no puede hacer: usa una cámara cuando la identificación importe, no solo la presencia.',
          'Los sensores de radar no graban imágenes, así que las automatizaciones que solo necesitan saber "hay alguien aquí" no requieren una cámara en habitaciones como dormitorios o baños. Aun así, los datos de presencia pueden revelar cuándo estás en casa, por lo que conviene mantenerlos en local.',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: 'Qué módulo o sensor de radar elegir',
        content:
          '**Para un primer montaje DIY que deba detectar a alguien sentado sin moverse, empieza con el LD2410C. Elige el LD2450 para la posición de personas en movimiento, el Aqara FP2 como sensor de zonas ya montado y el FP300 donde no haya enchufe.**',
        columns: ['Opción', 'Radar', 'Qué informa', 'Alimentación'],
        rows: [
          { 'Opción': 'Hi-Link LD2410C', 'Radar': '24 GHz', 'Qué informa': 'Movimiento y quietud, distancia', 'Alimentación': '5 V, 79 mA de media' },
          { 'Opción': 'Hi-Link LD2450', 'Radar': '24 GHz', 'Qué informa': 'Posición de 3 blancos móviles', 'Alimentación': '5 V, 120 mA de media' },
          { 'Opción': 'Aqara FP2', 'Radar': 'mmWave', 'Qué informa': 'Hasta 30 zonas, 5 personas', 'Alimentación': 'Con cable, USB-C' },
          { 'Opción': 'Aqara FP300', 'Radar': 'PIR + 60 GHz', 'Qué informa': 'Presencia hasta 6 m', 'Alimentación': '2 pilas CR2450' },
        ],
        items: [
          'El manual del LD2410C contempla personas en movimiento, de pie, sentadas y tumbadas. Su tabla de especificaciones indica un alcance ajustable de 0,75–6 m, mientras que su introducción habla de hasta 5 m.',
          'El LD2450 es un módulo de seguimiento de blancos en movimiento: informa la posición y la velocidad de hasta tres blancos en un radio de 6 m. Está pensado para el movimiento, así que no es la primera opción más segura para una persona totalmente quieta.',
          'Barato no significa bajo consumo: con 79 mA y 120 mA de media a 5 V, ambos módulos son para alimentación USB o con adaptador, y los manuales piden una fuente de más de 200 mA. Para funcionar con pilas, mira un sensor ya montado como el FP300.',
          'ESPHome tiene un componente integrado para ambos: el del LD2410 ofrece presencia en movimiento y en quietud, distancia y sensibilidad por puerta; el del LD2450, posiciones de los blancos y zonas configurables.',
        ],
      },
      placement: {
        id: 'placement',
        title: 'La colocación decide la fiabilidad',
        content:
          '**Muchas falsas activaciones proceden de cosas que se mueven, reflejan mucho o están detrás del sensor, así que el montaje y el ajuste importan tanto como el módulo.**',
        items: [
          'Los manuales de Hi-Link citan como fuentes de interferencia las mascotas, las cortinas que se mueven, las plantas grandes frente a una salida de aire, los aires acondicionados, los ventiladores y los reflectores fuertes.',
          'Para el LD2410C, el manual propone montaje en techo a 2,6–3 m o en pared a 1,5–2 m; para el LD2450, en pared a 1,5–2 m.',
          'El LD2410C puede captar movimiento detrás del módulo; el manual propone un blindaje metálico ahí, y la tapa delantera no debe contener metal.',
          'Ajusta el alcance y la sensibilidad en cada habitación. La calibración de fondo del LD2410 en ESPHome requiere firmware V2.44 o posterior y la habitación vacía.',
          'El LD2410C tiene Bluetooth con la contraseña predeterminada HiLink: cámbiala o desactiva el Bluetooth para que personas cercanas no puedan alterar los ajustes.',
          'No apuntes varios módulos de radar de 24 GHz entre sí.',
        ],
        callouts: [{ type: 'warning', text: 'Estancias húmedas: Aqara califica el sensor FP2 como IPX5, pero indica que el adaptador USB-A y el enchufe de pared deberían ser estancos. No abras adaptadores de corriente ni modifiques la instalación fija, y cumple la normativa eléctrica local. Es información general, no asesoramiento eléctrico; en caso de duda, consulta a un electricista cualificado. Un sensor ESP32 montado en casa no tiene grado de protección contra la humedad; no lo uses en baños ni zonas húmedas.' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Integración con Home Assistant',
        content:
          '**Un sensor de presencia por radar normalmente se integra en Home Assistant como un sensor de ocupación binario (y a veces sensores adicionales de zona/distancia), utilizable en cualquier automatización igual que lo sería una entidad de sensor de movimiento.**',
        items: [
          'El Aqara FP2 se conecta por Wi-Fi (2,4 GHz) además de Bluetooth, y se empareja con Home Assistant mediante la integración local de HomeKit Controller — no se necesita un hub Aqara; Aqara advierte de que algunas funciones nuevas pueden requerir una suscripción de Aqara. Los montajes DIY basados en Hi-Link LD2410/LD2410C/LD2450 funcionan en un ESP32 con ESPHome, que es local por diseño. Comprueba el método de integración del producto concreto antes de comprarlo si el control local te importa: no todos los sensores de radar del mercado evitan una dependencia de la nube.',
          'Como la entidad se comporta como un sensor de presencia estándar, las automatizaciones existentes creadas en torno a sensores de movimiento a menudo pueden adaptarse a un sensor de radar con cambios mínimos: sustituye la entidad activadora y mantén la lógica de la automatización.',
          'Combinar el radar con otros tipos de sensores (sensores de contacto, una cámara, audio) mediante fusión de sensores puede reducir aún más los falsos positivos: consulta la fusión de sensores en la guía de la casa inteligente.',
          'Opción con batería: el Aqara FP300 combina PIR y radar mmWave de 60 GHz, funciona con dos pilas CR2450 (Aqara indica unos 3 años con Zigbee y unos 2 con Thread) y figura a 49,99 $ en la tienda estadounidense de Aqara, con un alcance declarado de hasta 6 m. Se empareja mediante un coordinador Zigbee, o por Thread con un controlador Matter compatible con Thread, en lugar de Wi-Fi, lo que encaja en estancias sin enchufe cerca.',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: 'Vigilancia sin cámara: permanencia prolongada y zonas sensibles',
        content:
          '**Un radar puede lanzar una alerta cuando una sala lleva ocupada más tiempo del esperado, o cuando aparece movimiento en una sala que debería estar vacía, sin capturar nunca ninguna imagen; pero solo informa de que hay alguien, nunca de quién o qué es.**',
        items: [
          'Las alertas de permanencia prolongada son lógica de temporizador sobre un sensor de presencia: en Home Assistant, la automatización se dispara cuando la entidad de presencia permanece activa más de un tiempo definido, por ejemplo un baño ocupado durante 30 minutos.',
          'Para una alerta en una sala vacía, activa la automatización solo en modo ausente o nocturno y notifica cuando una entidad de radar de esa sala o zona pase a activa. El radar puede confundir mascotas u objetos en movimiento con personas si no ajustas zonas y sensibilidad; prueba las falsas alarmas antes de confiar en él como alarma.',
          'Sensores de radar como el Aqara FP2 se conectan a Home Assistant y HomeKit, que pueden enviar las notificaciones. Que un servicio de alarma con monitorización profesional acepte sensores de presencia de terceros depende del proveedor, así que pregunta antes de comprar.',
          'Los datos de presencia pueden seguir siendo datos personales cuando se vinculan a una persona o se usan para vigilar a empleados o residentes. En la UE, la vigilancia en un lugar de trabajo o un centro asistencial puede requerir base jurídica, información y participación de los representantes de los trabajadores aunque no haya cámara; consulta a un asesor jurídico antes de desplegarlo fuera de tu propia casa.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Un sensor de radar captura imágenes?', a: 'No: los sensores de presencia por radar detectan la ocupación mediante la reflexión de ondas de radio, no mediante captura de imágenes. Esta es la principal ventaja de privacidad frente a una cámara para la detección de presencia.' },
          { q: '¿Los sensores de radar pueden detectar a una persona completamente inmóvil?', a: 'Sí: esta es la principal ventaja frente a los sensores de movimiento PIR, que dependen del movimiento y suelen dejar de detectar tras un tiempo de espera cuando alguien deja de moverse. El radar puede detectar micromovimientos como la respiración para registrar la ocupación continuada.' },
          { q: '¿Cuánto cuestan los sensores de presencia por radar?', a: 'En la tienda estadounidense de Aqara, comprobada el 18 de diciembre de 2026, el FP2 figura a 82,99 $ y el FP300 a pilas a 49,99 $; los precios de otros vendedores difieren. Un montaje DIY con un módulo Hi-Link LD2410, LD2410C o LD2450 y una placa ESP32 parte de unos 10 $ en piezas en la versión LD2410C: el 18 de diciembre de 2026, LCSC listaba el módulo LD2410C-P a 5,10 $ por unidad y Seeed la placa XIAO ESP32-C3 a 4,90 $. El envío y la fuente USB van aparte, y los vendedores de marketplaces pueden cobrar bastante más. Comprueba las ofertas actuales antes de comprar.' },
          { q: '¿Los sensores de radar funcionan a través de paredes o puertas?', a: 'En un grado limitado y poco fiable: un usuario del hilo de la comunidad de Home Assistant sobre el Hi-Link LD2410 (enlazado en las fuentes) señala que el radar atraviesa las paredes, sobre todo las finas de madera, lo que puede provocar falsos positivos en lugar de una detección útil. No diseñes una automatización basándote en la detección deliberada a través de paredes; reduce el alcance de detección y la sensibilidad si observas activaciones desde una habitación contigua.' },
          { q: '¿Es un sensor de radar mejor que un sensor de movimiento PIR para todos los casos de uso?', a: 'No: los sensores PIR son más baratos y perfectamente adecuados para automatizaciones sencillas activadas por movimiento. El radar merece el coste adicional específicamente cuando necesitas una detección precisa de ocupación estática.' },
          { q: '¿Puedo usar un sensor de radar para seguridad en lugar de una cámara?', a: 'El radar puede detectar presencia/intrusión, pero no puede identificar quién o qué lo activó como sí puede hacer una cámara: para aplicaciones de seguridad que requieren identificación, una cámara (o el radar junto con una cámara mediante fusión de sensores) es la solución más completa.' },
          { q: '¿Un sensor de radar necesita acceso a internet para funcionar?', a: 'Esto depende de la integración del producto concreto: comprueba si utiliza una integración local (Zigbee, ESPHome) o una aplicación dependiente de la nube antes de comprar, si la fiabilidad sin conexión te importa.' },
          { q: '¿Puede un radar detectar permanencia prolongada sin cámara?', a: 'Sí, en el sentido de detectar que un espacio lleva ocupado de forma continua más de un tiempo definido: un sensor de presencia más un temporizador. No puede decir quién está ni qué hace, así que sirve para alertas de exceso de tiempo en baños o trasteros, no para identificar.' },
          { q: '¿Puede un proveedor de seguridad vigilar el movimiento interior sin cámara?', a: 'Los sensores de radar y PIR pueden aportar alertas de presencia interior mediante las notificaciones de Home Assistant o HomeKit. Que un servicio de alarma con monitorización profesional acepte sensores de presencia de terceros depende del proveedor, así que pregunta antes de comprar.' },
          { q: '¿Qué módulo de radar debo usar para detectar presencia?', a: 'Para una persona que puede quedarse totalmente quieta, empieza con el Hi-Link LD2410C, cuyo manual contempla la presencia en movimiento y en reposo. Elige el LD2450 si necesitas la posición de hasta tres blancos móviles, y un sensor ya montado como el Aqara FP2 o FP300 si no quieres construir uno.' },
          { q: '¿Hay un sensor de radar barato y de bajo consumo para detectar personas?', a: 'Barato, sí: un montaje DIY con un módulo de la clase LD2410 y una placa ESP32 parte de unos 10 $ en piezas, una estimación que varía según el vendedor. De bajo consumo, en realidad no: el manual del LD2410C indica 79 mA de media a 5 V y el del LD2450, 120 mA, así que prevé alimentación USB o de red. Con pilas encaja mejor un sensor PIR más radar ya montado como el Aqara FP300.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Fusión de sensores en la casa inteligente](/es/smart-home/sensor-fusion-smart-home-2027) — combinar el radar con otros tipos de sensores',
          '[Cámaras de seguridad con IA local con Frigate](/es/smart-home/local-ai-security-camera) — la alternativa de identificación al radar de solo presencia',
          '[Riesgos de privacidad en la casa inteligente](/es/smart-home/smart-home-privacy-risks) — el contexto de privacidad más amplio que aborda la detección por radar',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Aqara: FP2 Presence Sensor – página del producto](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – página del producto](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[tienda estadounidense de Aqara: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[tienda estadounidense de Aqara: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – manual v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – manual v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – documentación del componente](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – documentación del componente](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: integración HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Comunidad de Home Assistant: trucos LD2410 ESPHome (testimonio de usuario)](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Detección de presencia por radar: ocupación de habitaciones sin cámara (2026)',
      description: 'Sensores de presencia por radar para detectar la ocupación de una habitación sin cámara: cómo funciona la detección mmWave y en qué supera a los sensores de movimiento o a las cámaras.',
      url: 'https://www.promptquorum.com/es/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Sensor de presencia por radar' }, { '@type': 'Thing', name: 'Detección mmWave' }, { '@type': 'Thing', name: 'Detección de ocupación' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-pt.webp',
    title: 'Detecção de presença por radar: ocupação de ambientes sem câmera (2026)',
    seoTitle: 'Sensor de presença por radar sem câmera: guia (2026)',
    intro:
      'Sensores de radar mmWave detectam a ocupação de um ambiente e até micromovimentos como a respiração sem captar nenhuma imagem, tornando-os uma alternativa mais respeitosa com a privacidade do que uma câmera para automações baseadas em presença. O Aqara FP2 (US$ 82,99 de preço de tabela na loja da Aqara nos EUA, verificado em 18 de dezembro de 2026) é uma opção pronta para uso, enquanto os módulos LD2410/LD2410C/LD2450 da Hi-Link (uma montagem DIY com ESPHome, um LD2410C e uma placa ESP32 parte de cerca de US$ 10 em peças, uma estimativa que varia conforme o vendedor) são o caminho comum de menor custo. Este artigo explica como funciona a detecção de presença por radar, qual módulo escolher, onde instalar, em quais situações ela supera uma câmera ou um sensor de movimento e como integrá-la ao Home Assistant.',
    metaDescription:
      'Sensores de presença por radar percebem uma pessoa parada sem câmera. LD2410C, LD2450, Aqara FP2 e FP300 comparados por preço, consumo e instalação.',
    twitterDescription:
      'Sensores de radar mmWave detectam a ocupação de um ambiente sem câmera — mais precisos que sensores de movimento PIR, mais respeitosos com a privacidade que uma câmera.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Donos de casas inteligentes que desejam detecção de presença precisa sem adicionar uma câmera',
    primaryTerm: 'sensor radar presenca casa inteligente',
    targetKeywords: [
      'sensor radar presenca casa inteligente',
      'sensor ocupacao mmwave sem camera',
      'deteccao presenca ambiente sem camera',
      'sensor radar home assistant',
      'sensor ocupacao respeita privacidade',
    ],
    leadAnswerBlock:
      '**Um sensor de presença por radar (mmWave) percebe que um ambiente está ocupado, mesmo por alguém parado, sem captar imagens. Supera o PIR com pessoas paradas e respeita mais a privacidade que uma câmera. Pronto: Aqara FP2. DIY: Hi-Link LD2410C com ESP32.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso detectar a ocupação de um ambiente sem câmera?',
        answer:
          'Sim — sensores de presença por radar mmWave detectam se há alguém em um ambiente, mesmo quando essa pessoa está sentada e parada, sensoriando movimento e micromovimentos (como a respiração) via ondas de rádio, sem captar nenhuma imagem. Isso resolve a principal limitação dos sensores de movimento por infravermelho passivo (PIR), que param de detectar uma pessoa parada após um curto período. O Aqara FP2 (US$ 82,99 de preço de tabela na loja da Aqara nos EUA, com fio, Wi-Fi + Bluetooth, sem necessidade de hub) é uma opção pronta para uso que se conecta localmente ao Home Assistant via integração HomeKit Controller; os módulos LD2410/LD2410C/LD2450 da Hi-Link (uma montagem DIY com um LD2410C e uma placa ESP32 parte de cerca de US$ 10 em peças) são o caminho mais barato e mais prático, com suporte nativo ao ESPHome.',
        bullets: [
          'Sensores de radar detectam ocupação parada, não apenas movimento — resolve o problema do PIR de "parar de detectar quando a pessoa fica imóvel"',
          'Nenhuma imagem é captada — mais respeitoso com a privacidade que uma câmera para detecção de presença',
          'Aqara FP2: US$ 82,99 de preço de tabela, pronto para uso, conecta-se localmente ao Home Assistant via HomeKit Controller',
          'Hi-Link LD2410/LD2410C/LD2450: montagem DIY com ESPHome e o LD2410C a partir de cerca de US$ 10 em peças, suporte nativo a componentes ESPHome',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Como funciona a detecção de presença por radar', anchor: 'how-it-works' },
      { label: 'Radar vs. movimento PIR vs. câmera', anchor: 'radar-vs-alternatives' },
      { label: 'Qual módulo ou sensor de radar escolher', anchor: 'which-module' },
      { label: 'A instalação define a confiabilidade', anchor: 'placement' },
      { label: 'Integração com o Home Assistant', anchor: 'ha-integration' },
      { label: 'Monitoramento sem câmera', anchor: 'camera-free-security' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Sensores de presença por radar (mmWave) detectam a ocupação de um ambiente, incluindo uma pessoa parada, sem captar nenhuma imagem — mais precisos que sensores de movimento e mais respeitosos com a privacidade que uma câmera.' },
      { type: 'plain-terms', content: 'Um sensor de movimento comum só percebe o que se move, então pode achar que um ambiente está vazio mesmo enquanto você está sentado, parado, lendo. Um sensor de radar usa ondas de rádio em vez de luz e capta movimentos mínimos como a respiração, por isso percebe alguém sentado e parado sem tirar nenhuma foto do ambiente.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Sensores de radar mmWave detectam ocupação incluindo uma pessoa parada, diferentemente de sensores de movimento PIR, que precisam de movimento para acionar',
          'Nenhuma imagem é captada — apenas dados de presença, o que é mais respeitoso com a privacidade que uma câmera para esse uso',
          'Opção pronta para uso: Aqara FP2 (US$ 82,99 de preço de tabela, com fio, sem necessidade de hub, conecta-se localmente via HomeKit Controller). Opção DIY: Hi-Link LD2410/LD2410C/LD2450 (a partir de cerca de US$ 10 em peças com um LD2410C e uma placa ESP32, suporte nativo ao ESPHome)',
          'Integra-se ao Home Assistant como uma entidade padrão de presença/ocupação, utilizável em qualquer automação da mesma forma que um sensor de movimento',
          'Veja o guia de fusão de sensores para combinar radar com outros tipos de sensores e reduzir ainda mais os falsos positivos',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Como funciona a detecção de presença por radar',
        content:
          '**Um sensor de radar emite ondas de rádio de baixa potência e mede as reflexões para detectar movimento e até micromovimentos como a respiração, o que permite registrar uma pessoa parada como "presente" em vez de considerá-la ausente após um período de espera.**',
        items: [
          'Isso é fundamentalmente diferente de um sensor de movimento por infravermelho passivo (PIR), que detecta apenas mudanças na assinatura térmica causadas por movimento e não consegue distinguir um ocupante parado de um ambiente vazio.',
          'Como funciona com ondas de rádio, e não com luz ou imagens, um módulo de radar não precisa de abertura na caixa: segundo a Hi-Link, o LD2410C pode funcionar escondido em uma caixa sem furos, desde que ela deixe passar o sinal de 24 GHz e não contenha metal.',
          'Alguns sensores de radar informam distância e informações de zona além de um simples estado ocupado/desocupado, permitindo que automações reajam a onde alguém está no ambiente, não apenas se o ambiente está ocupado — o Aqara FP2, por exemplo, divide um ambiente monitorado em até 30 zonas e pode rastrear até 5 pessoas simultaneamente. A Aqara informa esses números para instalação na parede, em ambientes de até 40 m², com os melhores resultados com no máximo três pessoas.',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: 'Radar vs. movimento PIR vs. câmera',
        content:
          '**Escolha radar quando precisar de detecção precisa de ocupação parada sem câmera; escolha sensores de movimento PIR para automações simples e de baixo custo acionadas por movimento; escolha uma câmera quando precisar identificar o que ou quem está presente, não apenas se o ambiente está ocupado.**',
        items: [
          'Sensores de movimento PIR são mais baratos e suficientes para automações que só precisam detectar movimento, como uma luz de corredor que acende quando você passa — eles não são adequados, sem soluções alternativas, para automações do tipo "manter a luz acesa enquanto alguém está sentado e parado".',
          'Uma câmera (veja o guia de câmeras de segurança com IA local) pode identificar objetos ou pessoas específicas, algo que o radar não consegue — use uma câmera quando a identificação for importante, não apenas a presença.',
          'Sensores de radar não gravam imagens, então automações que só precisam saber "há alguém aqui" dispensam uma câmera em ambientes como quartos ou banheiros. Ainda assim, os dados de presença podem revelar quando você está em casa; mantenha-os locais sempre que puder.',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: 'Qual módulo ou sensor de radar escolher',
        content:
          '**Para uma primeira montagem DIY que precise perceber alguém sentado e parado, comece pelo LD2410C. Escolha o LD2450 para posições de pessoas em movimento, o Aqara FP2 como sensor de zonas pronto e o FP300 onde não houver tomada.**',
        columns: ['Opção', 'Radar', 'O que informa', 'Alimentação'],
        rows: [
          { 'Opção': 'Hi-Link LD2410C', 'Radar': '24 GHz', 'O que informa': 'Movimento e parado, distância', 'Alimentação': '5 V, 79 mA em média' },
          { 'Opção': 'Hi-Link LD2450', 'Radar': '24 GHz', 'O que informa': 'Posição de 3 alvos móveis', 'Alimentação': '5 V, 120 mA em média' },
          { 'Opção': 'Aqara FP2', 'Radar': 'mmWave', 'O que informa': 'Até 30 zonas, 5 pessoas', 'Alimentação': 'Com fio, USB-C' },
          { 'Opção': 'Aqara FP300', 'Radar': 'PIR + 60 GHz', 'O que informa': 'Presença até 6 m', 'Alimentação': '2 pilhas CR2450' },
        ],
        items: [
          'O manual do LD2410C contempla pessoas em movimento, em pé, sentadas e deitadas. A tabela de especificações indica alcance ajustável de 0,75–6 m, enquanto a introdução fala em até 5 m.',
          'O LD2450 é um módulo de rastreamento de alvos em movimento: informa posição e velocidade de até três alvos em um raio de 6 m. Ele é voltado ao movimento, portanto não é a primeira escolha mais segura para uma pessoa totalmente parada.',
          'Barato não significa baixo consumo: com média de 79 mA e 120 mA a 5 V, os dois módulos são para alimentação USB ou por fonte, e os manuais pedem uma fonte acima de 200 mA. Para usar pilhas, considere um sensor pronto como o FP300.',
          'O ESPHome tem componente próprio para os dois: o do LD2410 expõe presença em movimento e parada, distância e sensibilidade por faixa; o do LD2450, posições dos alvos e zonas configuráveis.',
        ],
      },
      placement: {
        id: 'placement',
        title: 'A instalação define a confiabilidade',
        content:
          '**Muitos acionamentos falsos vêm de coisas que se movem, refletem muito ou ficam atrás do sensor, por isso a instalação e o ajuste importam tanto quanto o módulo.**',
        items: [
          'Os manuais da Hi-Link citam como fontes de interferência animais de estimação, cortinas balançando, plantas grandes diante de uma saída de ar, ar-condicionado, ventiladores e refletores fortes.',
          'Para o LD2410C, o manual sugere instalação no teto a 2,6–3 m ou na parede a 1,5–2 m; para o LD2450, na parede a 1,5–2 m.',
          'O LD2410C pode captar movimento atrás do módulo; o manual sugere uma blindagem metálica ali, e a tampa frontal não pode conter metal.',
          'Ajuste alcance e sensibilidade em cada cômodo. A calibração de fundo do LD2410 no ESPHome exige firmware V2.44 ou mais recente e o ambiente vazio.',
          'O LD2410C tem Bluetooth com a senha padrão HiLink: troque-a ou desligue o Bluetooth para que pessoas próximas não alterem as configurações.',
          'Não aponte vários módulos de radar de 24 GHz um para o outro.',
        ],
        callouts: [{ type: 'warning', text: 'Ambientes úmidos: a Aqara classifica o sensor FP2 como IPX5, mas diz que o adaptador USB-A e a tomada de parede devem, de preferência, ser à prova d’água. Não abra fontes nem altere a fiação fixa, e siga as normas elétricas locais. Esta é uma informação geral, não uma orientação elétrica; em caso de dúvida, consulte um eletricista qualificado. Um sensor ESP32 montado em casa não tem grau de proteção contra umidade; não o use em banheiros nem áreas molhadas.' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Integração com o Home Assistant',
        content:
          '**Um sensor de presença por radar normalmente se integra ao Home Assistant como um sensor de ocupação binário (e às vezes sensores adicionais de zona/distância), utilizável em qualquer automação da mesma forma que uma entidade de sensor de movimento seria.**',
        items: [
          'O Aqara FP2 se conecta via Wi-Fi (2,4 GHz) mais Bluetooth, e se conecta ao Home Assistant através da integração local HomeKit Controller — não é preciso um hub Aqara; a Aqara avisa que alguns recursos novos podem exigir uma assinatura Aqara. Montagens DIY baseadas em Hi-Link LD2410/LD2410C/LD2450 rodam em um ESP32 com ESPHome, que é local por design. Verifique o método de integração do produto específico antes de comprar se o controle local for importante para você — nem todo sensor de radar do mercado evita uma dependência de nuvem.',
          'Como a entidade se comporta como um sensor de presença padrão, automações existentes construídas em torno de sensores de movimento muitas vezes podem ser adaptadas para um sensor de radar com mudanças mínimas — substitua a entidade de gatilho, mantenha a lógica da automação.',
          'Combinar radar com outros tipos de sensores (sensores de contato, uma câmera, áudio) via fusão de sensores pode reduzir ainda mais os falsos positivos — veja a fusão de sensores no guia de casa inteligente.',
          'Opção a bateria: o Aqara FP300 combina PIR e radar mmWave de 60 GHz, funciona com duas pilhas CR2450 (a Aqara informa cerca de 3 anos com Zigbee e cerca de 2 anos com Thread) e aparece por US$ 49,99 na loja da Aqara nos EUA, com alcance declarado de até 6 m. Ele é pareado por um coordenador Zigbee, ou via Thread com um controlador Matter compatível com Thread, em vez de Wi-Fi, o que combina com cômodos sem tomada por perto.',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: 'Monitoramento sem câmera: permanência prolongada e áreas sensíveis',
        content:
          '**Um radar pode disparar um alerta quando um cômodo fica ocupado por mais tempo que o esperado, ou quando surge movimento em um cômodo que deveria estar vazio, sem que nenhuma imagem seja capturada — mas ele informa apenas que há alguém, nunca quem ou o quê.**',
        items: [
          'Alertas de permanência prolongada são lógica de temporizador sobre um sensor de presença: no Home Assistant, a automação dispara quando a entidade de presença permanece ativa por mais que um tempo definido, por exemplo um banheiro ocupado por 30 minutos.',
          'Para um alerta em um cômodo vazio, ative a automação apenas nos modos ausente ou noturno e notifique quando uma entidade de radar daquele cômodo ou zona ficar ativa. O radar pode confundir animais de estimação ou objetos em movimento com pessoas se você não ajustar zonas e sensibilidade; teste falsos alarmes antes de depender dele como alarme.',
          'Sensores de radar como o Aqara FP2 se conectam ao Home Assistant e ao HomeKit, que podem enviar as notificações. Se um serviço de alarme com monitoramento profissional aceita sensores de presença de terceiros depende do fornecedor, então pergunte antes de comprar.',
          'Dados de presença ainda podem ser dados pessoais quando vinculados a uma pessoa ou usados para monitorar funcionários ou moradores. Na UE, o monitoramento em local de trabalho ou instituição de cuidados pode exigir base legal, informação e participação dos representantes dos trabalhadores mesmo sem câmera; busque orientação jurídica antes de usar fora da sua própria casa.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Um sensor de radar captura imagens?', a: 'Não — sensores de presença por radar detectam a ocupação por reflexão de ondas de rádio, não por captura de imagem. Essa é a principal vantagem de privacidade em relação a uma câmera para detecção de presença.' },
          { q: 'Sensores de radar conseguem detectar uma pessoa completamente parada?', a: 'Sim — essa é a principal vantagem em relação aos sensores de movimento PIR, que dependem de movimento e normalmente param após um período quando alguém para de se mover. O radar pode detectar micromovimentos como a respiração para registrar ocupação contínua.' },
          { q: 'Quanto custam os sensores de presença por radar?', a: 'Na loja da Aqara nos EUA, verificada em 18 de dezembro de 2026, o FP2 aparece por US$ 82,99 e o FP300 a pilhas por US$ 49,99; os preços de outros vendedores são diferentes. Uma montagem DIY com um módulo Hi-Link LD2410, LD2410C ou LD2450 e uma placa ESP32 parte de cerca de US$ 10 em peças na versão LD2410C: em 18 de dezembro de 2026, a LCSC listava o módulo LD2410C-P a US$ 5,10 a unidade e a Seeed a placa XIAO ESP32-C3 a US$ 4,90. Frete e fonte USB são à parte, e vendedores de marketplaces podem cobrar bem mais. Confira as ofertas atuais antes de comprar.' },
          { q: 'Sensores de radar funcionam através de paredes ou portas?', a: 'Em um grau limitado e pouco confiável — um usuário do tópico da comunidade do Home Assistant sobre o Hi-Link LD2410 (link nas fontes) observa que o radar atravessa paredes, principalmente as finas de madeira, o que pode causar falsos positivos em vez de detecção útil. Não projete uma automação em torno de detecção proposital através de paredes; reduza o alcance de detecção e a sensibilidade se você estiver notando acionamentos vindos de um ambiente adjacente.' },
          { q: 'Um sensor de radar é melhor que um sensor de movimento PIR para todos os casos de uso?', a: 'Não — sensores PIR são mais baratos e perfeitamente adequados para automações simples acionadas por movimento. O radar vale o custo adicional especificamente quando você precisa de detecção precisa de ocupação parada.' },
          { q: 'Posso usar um sensor de radar para segurança em vez de uma câmera?', a: 'O radar pode detectar presença/intrusão, mas não consegue identificar quem ou o que acionou como uma câmera consegue — para aplicações de segurança que exigem identificação, uma câmera (ou radar mais câmera juntos via fusão de sensores) é a solução mais completa.' },
          { q: 'Um sensor de radar precisa de acesso à internet para funcionar?', a: 'Isso depende da integração do produto específico — verifique se ele usa uma integração local (Zigbee, ESPHome) ou um aplicativo dependente de nuvem antes de comprar, se a confiabilidade offline for importante para você.' },
          { q: 'Um radar consegue detectar permanência prolongada sem câmera?', a: 'Sim, no sentido de detectar que um espaço está ocupado continuamente por mais que um tempo definido: um sensor de presença mais um temporizador. Ele não diz quem está lá nem o que a pessoa faz, então serve para alertas de tempo excessivo em banheiros ou depósitos, não para identificação.' },
          { q: 'Um provedor de segurança consegue monitorar movimento interno sem câmera?', a: 'Sensores de radar e PIR podem fornecer alertas de presença interna pelas notificações do Home Assistant ou do HomeKit. Se um serviço de alarme com monitoramento profissional aceita sensores de presença de terceiros depende do provedor, então pergunte antes de comprar.' },
          { q: 'Qual módulo de radar usar para detecção de presença?', a: 'Para uma pessoa que pode ficar totalmente parada, comece pelo Hi-Link LD2410C, cujo manual contempla presença em movimento e parada. Escolha o LD2450 quando precisar da posição de até três alvos móveis, e um sensor pronto como o Aqara FP2 ou FP300 se não quiser montar o seu.' },
          { q: 'Existe um sensor de radar barato e de baixo consumo para detectar pessoas?', a: 'Barato, sim: uma montagem DIY com um módulo da classe LD2410 e uma placa ESP32 parte de cerca de US$ 10 em peças, uma estimativa que varia conforme o vendedor. De baixo consumo, na prática não: o manual do LD2410C indica média de 79 mA a 5 V e o do LD2450, 120 mA, então planeje alimentação USB ou da rede. Para pilhas, um sensor pronto com PIR e radar como o Aqara FP300 é mais adequado.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Fusão de sensores na casa inteligente](/pt/smart-home/sensor-fusion-smart-home-2027) — combinando radar com outros tipos de sensores',
          '[Câmeras de segurança com IA local com Frigate](/pt/smart-home/local-ai-security-camera) — a alternativa de identificação ao radar somente de presença',
          '[Riscos de privacidade na casa inteligente](/pt/smart-home/smart-home-privacy-risks) — o contexto de privacidade mais amplo que a detecção por radar aborda',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Aqara: FP2 Presence Sensor – página do produto](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – página do produto](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[loja da Aqara nos EUA: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[loja da Aqara nos EUA: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – manual v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – manual v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – documentação do componente](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – documentação do componente](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: integração HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Comunidade do Home Assistant: dicas de LD2410 no ESPHome (relato de usuário)](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Detecção de presença por radar: ocupação de ambientes sem câmera (2026)',
      description: 'Sensores de presença por radar para detecção de ocupação de ambientes sem câmera: como funciona a detecção mmWave e onde ela supera sensores de movimento ou câmeras.',
      url: 'https://www.promptquorum.com/pt/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'Sensor de presença por radar' }, { '@type': 'Thing', name: 'Detecção mmWave' }, { '@type': 'Thing', name: 'Detecção de ocupação' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-ar.webp',
    title: 'استشعار الحضور بالرادار: اكتشاف إشغال الغرفة دون كاميرا (2026)',
    seoTitle: 'مستشعر الحضور بالرادار دون كاميرا: دليل (2026)',
    intro:
      'تكتشف مستشعرات الرادار بموجات المليمتر (mmWave) إشغال الغرفة، بل وحتى الحركات الدقيقة مثل التنفس، دون التقاط أي صورة، مما يجعلها بديلاً أكثر مراعاة للخصوصية من الكاميرا في أتمتة قائمة على الحضور. يُعد Aqara FP2 (بسعر معلن 82.99 دولارًا في متجر Aqara الأمريكي، تم التحقق منه في 18 ديسمبر 2026) خيارًا جاهزًا للاستخدام، بينما تُعد وحدات Hi-Link من طراز LD2410/LD2410C/LD2450 (يبدأ التركيب الذاتي باستخدام ESPHome بوحدة LD2410C ولوحة ESP32 من نحو 10 دولارات للقطع، وهو تقدير يختلف حسب البائع) الطريق الشائع الأقل تكلفة. يتناول هذا المقال كيفية عمل استشعار الحضور بالرادار، وأي وحدة تختار، وأين تُركّبها، والحالات التي يتفوق فيها على الكاميرا أو مستشعر الحركة، وكيفية ربطه بـ Home Assistant.',
    metaDescription:
      'تكتشف مستشعرات الحضور بالرادار شخصًا ساكنًا دون كاميرا. قارن LD2410C وLD2450 وAqara FP2 وFP300 من حيث السعر والطاقة ومكان التركيب.',
    twitterDescription:
      'تكتشف مستشعرات الرادار بموجات المليمتر إشغال الغرفة دون كاميرا — أدق من مستشعرات الحركة PIR، وأكثر مراعاة للخصوصية من الكاميرا.',
    readTime: 'وقت القراءة 6 دقائق',
    educationalLevel: 'Intermediate',
    audience: 'مالكو المنازل الذكية الراغبون في اكتشاف حضور دقيق دون إضافة كاميرا',
    primaryTerm: 'مستشعر حضور رادار منزل ذكي',
    targetKeywords: [
      'مستشعر حضور رادار منزل ذكي',
      'مستشعر إشغال mmwave دون كاميرا',
      'اكتشاف حضور الغرفة دون كاميرا',
      'مستشعر رادار home assistant',
      'مستشعر إشغال يراعي الخصوصية',
    ],
    leadAnswerBlock:
      '**يعرف مستشعر الحضور بالرادار (mmWave) أن الغرفة مشغولة، حتى بشخص ساكن، دون التقاط أي صورة. وهو أفضل من PIR مع الساكنين وأكثر مراعاة للخصوصية من الكاميرا. الجاهز: Aqara FP2. للتركيب الذاتي: Hi-Link LD2410C مع ESP32.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني اكتشاف إشغال الغرفة دون كاميرا؟',
        answer:
          'نعم — تكتشف مستشعرات الحضور بالرادار mmWave ما إذا كان هناك شخص في الغرفة، حتى عندما يكون جالسًا بلا حراك، من خلال استشعار الحركة والحركات الدقيقة (مثل التنفس) عبر موجات الراديو، دون التقاط أي صورة. يحل هذا القيد الرئيسي لمستشعرات الحركة بالأشعة تحت الحمراء السلبية (PIR)، التي تتوقف عن اكتشاف الشخص الثابت بعد مهلة قصيرة. يُعد Aqara FP2 (بسعر معلن 82.99 دولارًا في متجر Aqara الأمريكي، سلكي، واي فاي + بلوتوث، دون الحاجة إلى محور) خيارًا جاهزًا للاستخدام يقترن محليًا بـ Home Assistant عبر تكامل HomeKit Controller؛ أما وحدات Hi-Link من طراز LD2410/LD2410C/LD2450 (يبدأ التركيب الذاتي بوحدة LD2410C ولوحة ESP32 من نحو 10 دولارات للقطع) فهي الطريق الأرخص والأكثر عملية يدويًا، مع دعم أصلي لـ ESPHome.',
        bullets: [
          'تكتشف مستشعرات الرادار الإشغال الثابت، وليس مجرد الحركة — تحل مشكلة PIR المتمثلة في "التوقف عن الاكتشاف عند الثبات"',
          'لا تُلتقط أي صورة — أكثر مراعاة للخصوصية من الكاميرا في اكتشاف الحضور',
          'Aqara FP2: سعر معلن 82.99 دولارًا، جاهز للاستخدام، يقترن محليًا بـ Home Assistant عبر HomeKit Controller',
          'Hi-Link LD2410/LD2410C/LD2450: تركيب ذاتي باستخدام ESPHome ووحدة LD2410C من نحو 10 دولارات للقطع، مع دعم أصلي لمكونات ESPHome',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'كيف يعمل استشعار الحضور بالرادار', anchor: 'how-it-works' },
      { label: 'الرادار مقابل حركة PIR مقابل الكاميرا', anchor: 'radar-vs-alternatives' },
      { label: 'أي وحدة أو مستشعر رادار تختار', anchor: 'which-module' },
      { label: 'مكان التركيب يحدد الموثوقية', anchor: 'placement' },
      { label: 'التكامل مع Home Assistant', anchor: 'ha-integration' },
      { label: 'المراقبة دون كاميرا', anchor: 'camera-free-security' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'تكتشف مستشعرات الحضور بالرادار (mmWave) إشغال الغرفة، بما في ذلك وجود شخص ثابت، دون التقاط أي صورة — أدق من مستشعرات الحركة وأكثر مراعاة للخصوصية من الكاميرا.' },
      { type: 'plain-terms', content: 'لا يلاحظ مستشعر الحركة العادي سوى ما يتحرك، لذا قد يعتقد أن الغرفة فارغة حتى وأنت جالس بلا حراك تقرأ. يستخدم مستشعر الرادار موجات الراديو بدلًا من الضوء، ويلتقط حركات دقيقة جدًا مثل التنفس، فيلاحظ شخصًا جالسًا بلا حراك دون التقاط أي صورة للغرفة.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'تكتشف مستشعرات الرادار mmWave الإشغال بما في ذلك وجود شخص ثابت، على عكس مستشعرات الحركة PIR التي تحتاج إلى حركة لتُفعَّل',
          'لا تُلتقط أي صورة — بيانات الحضور فقط، وهذا أكثر مراعاة للخصوصية من الكاميرا لهذا الاستخدام',
          'خيار جاهز للاستخدام: Aqara FP2 (سعر معلن 82.99 دولارًا، سلكي، دون الحاجة إلى محور، يقترن محليًا عبر HomeKit Controller). خيار تركيب ذاتي: Hi-Link LD2410/LD2410C/LD2450 (من نحو 10 دولارات للقطع بوحدة LD2410C ولوحة ESP32، مع دعم أصلي لـ ESPHome)',
          'يندمج في Home Assistant ككيان حضور/إشغال قياسي، يمكن استخدامه في أي أتمتة بنفس طريقة مستشعر الحركة',
          'راجع دليل دمج المستشعرات لمعرفة كيفية الجمع بين الرادار وأنواع مستشعرات أخرى لتقليل الإيجابيات الكاذبة أكثر',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'كيف يعمل استشعار الحضور بالرادار',
        content:
          '**يُصدر مستشعر الرادار موجات راديو منخفضة الطاقة ويقيس انعكاساتها لاكتشاف الحركة وحتى الحركات الدقيقة مثل التنفس، وهذا ما يتيح له تسجيل الشخص الثابت كـ"حاضر" بدلًا من اعتباره غير موجود بعد مهلة زمنية.**',
        items: [
          'يختلف هذا اختلافًا جوهريًا عن مستشعر الحركة بالأشعة تحت الحمراء السلبي (PIR)، الذي يكتشف فقط التغيرات في البصمة الحرارية الناتجة عن الحركة، ولا يستطيع التمييز بين شخص ثابت موجود وغرفة فارغة.',
          'ولأنه يعمل بموجات الراديو لا بالضوء أو الصور، لا تحتاج وحدة الرادار إلى فتحة في غلافها: تقول Hi-Link إن LD2410C يمكن أن يعمل مخفيًا داخل غلاف بلا ثقوب، ما دام الغلاف يمرر إشارة 24 GHz ولا يحتوي على معدن.',
          'تُبلغ بعض مستشعرات الرادار عن معلومات المسافة والمنطقة بالإضافة إلى حالة بسيطة مشغول/غير مشغول، مما يتيح للأتمتة الاستجابة لمكان وجود الشخص داخل الغرفة، وليس فقط ما إذا كانت الغرفة مشغولة — فمثلًا يقسّم Aqara FP2 الغرفة المراقَبة إلى ما يصل إلى 30 منطقة، ويمكنه تتبع ما يصل إلى 5 أشخاص في آنٍ واحد. وتذكر Aqara هذه الأرقام للتركيب على الجدار، في غرف لا تتجاوز 40 م²، مع أفضل النتائج لثلاثة أشخاص على الأكثر.',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: 'الرادار مقابل حركة PIR مقابل الكاميرا',
        content:
          '**اختر الرادار عندما تحتاج إلى اكتشاف دقيق للإشغال الثابت دون كاميرا؛ واختر مستشعرات الحركة PIR للأتمتة البسيطة منخفضة التكلفة القائمة على تفعيل الحركة؛ واختر الكاميرا عندما تحتاج إلى تحديد ما أو من الموجود، وليس فقط ما إذا كانت الغرفة مشغولة.**',
        items: [
          'مستشعرات الحركة PIR أرخص وكافية للأتمتة التي تحتاج فقط إلى اكتشاف الحركة، مثل إضاءة الممر التي تُضاء عند مرورك — وهي غير مناسبة، دون حلول بديلة، للأتمتة من نوع "إبقاء الإضاءة مضاءة طالما كان شخص ما جالسًا بلا حراك".',
          'يمكن للكاميرا (راجع دليل كاميرات الأمان بالذكاء الاصطناعي المحلي) تحديد أشياء أو أشخاص معينين، وهو ما لا يستطيعه الرادار — استخدم الكاميرا عندما يكون التحديد مهمًا، وليس مجرد الحضور.',
          'لا تسجل مستشعرات الرادار أي صور، لذا فإن الأتمتة التي تحتاج فقط إلى معرفة "هل يوجد أحد هنا" لا تتطلب كاميرا في غرف مثل غرف النوم أو الحمامات. ومع ذلك قد تكشف بيانات الحضور نفسها متى تكون في المنزل، فاحتفظ بها محليًا قدر الإمكان.',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: 'أي وحدة أو مستشعر رادار تختار',
        content:
          '**لأول مشروع تركيب ذاتي يجب أن يلاحظ شخصًا جالسًا بلا حراك، ابدأ بـ LD2410C. اختر LD2450 لمواقع الأشخاص المتحركين، وAqara FP2 كمستشعر مناطق جاهز، وFP300 حيث لا يوجد مأخذ كهرباء.**',
        columns: ['الخيار', 'الرادار', 'ما الذي يبلّغ عنه', 'الطاقة'],
        rows: [
          { 'الخيار': 'Hi-Link LD2410C', 'الرادار': '24 GHz', 'ما الذي يبلّغ عنه': 'الحركة والسكون والمسافة', 'الطاقة': '5 V، بمتوسط 79 mA' },
          { 'الخيار': 'Hi-Link LD2450', 'الرادار': '24 GHz', 'ما الذي يبلّغ عنه': 'موقع 3 أهداف متحركة', 'الطاقة': '5 V، بمتوسط 120 mA' },
          { 'الخيار': 'Aqara FP2', 'الرادار': 'mmWave', 'ما الذي يبلّغ عنه': 'حتى 30 منطقة و5 أشخاص', 'الطاقة': 'سلكي، USB-C' },
          { 'الخيار': 'Aqara FP300', 'الرادار': 'PIR + 60 GHz', 'ما الذي يبلّغ عنه': 'الحضور حتى 6 م', 'الطاقة': 'بطاريتا CR2450' },
        ],
        items: [
          'يشمل دليل LD2410C الأشخاص المتحركين والواقفين والجالسين والمستلقين. ويذكر جدول مواصفاته مدى قابلًا للضبط بين 0.75 و6 م، بينما تقول مقدمته إنه يصل إلى 5 م.',
          'LD2450 وحدة لتتبع الأهداف المتحركة: تبلّغ عن موقع وسرعة ما يصل إلى ثلاثة أهداف ضمن 6 م. وهي مبنية على الحركة، لذا ليست الخيار الأول الأضمن لشخص ساكن تمامًا.',
          'الرخيص لا يعني منخفض الاستهلاك: بمتوسط 79 mA و120 mA عند 5 V تناسب الوحدتان مقبس USB أو محول التيار، ويطلب الدليلان مصدرًا يزيد على 200 mA. للتشغيل بالبطارية انظر إلى مستشعر جاهز مثل FP300.',
          'يوفر ESPHome مكوّنًا مدمجًا لكليهما: مكوّن LD2410 يعرض الحضور المتحرك والساكن والمسافة وحساسية كل بوابة، ومكوّن LD2450 يعرض مواقع الأهداف ومناطق قابلة للإعداد.',
        ],
      },
      placement: {
        id: 'placement',
        title: 'مكان التركيب يحدد الموثوقية',
        content:
          '**كثير من التفعيلات الكاذبة مصدرها أشياء تتحرك أو تعكس بقوة أو تقع خلف المستشعر، لذا يهم التركيب والضبط بقدر أهمية الوحدة نفسها.**',
        items: [
          'تذكر أدلة Hi-Link الحيوانات الأليفة والستائر المتمايلة والنباتات الكبيرة المقابلة لمخرج الهواء والمكيّفات والمراوح والأسطح شديدة الانعكاس بوصفها مصادر تشويش.',
          'بالنسبة إلى LD2410C يقترح الدليل التركيب في السقف على ارتفاع 2.6–3 م أو على الجدار على 1.5–2 م، وبالنسبة إلى LD2450 على الجدار على 1.5–2 م.',
          'قد يلتقط LD2410C حركة خلف الوحدة؛ ويقترح الدليل درعًا معدنيًا هناك، ويجب ألا يحتوي الغطاء الأمامي على معدن.',
          'اضبط المدى والحساسية لكل غرفة. وتتطلب معايرة الخلفية لـ LD2410 في ESPHome برنامجًا ثابتًا V2.44 أو أحدث وغرفة خالية.',
          'يحتوي LD2410C على بلوتوث بكلمة المرور الافتراضية HiLink: غيّرها أو أوقف البلوتوث حتى لا يتمكن من حولك من تغيير الإعدادات.',
          'لا توجّه عدة وحدات رادار 24 GHz بعضها نحو بعض.',
        ],
        callouts: [{ type: 'warning', text: 'الغرف الرطبة: تصنّف Aqara مستشعر FP2 بدرجة IPX5 لكنها تنص على أن محول الطاقة USB-A ومأخذ الجدار ينبغي أن يكونا مقاومين للماء. لا تفتح محولات التيار ولا تغيّر التمديدات الثابتة، واتبع القواعد الكهربائية المحلية. هذه معلومات عامة وليست استشارة كهربائية؛ استشر كهربائيًا مؤهلًا عند الشك. لا يملك مستشعر ESP32 المصنوع ذاتيًا تصنيف حماية من الرطوبة، فلا تستخدمه في الحمامات أو الأماكن المبتلة.' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'التكامل مع Home Assistant',
        content:
          '**عادةً ما يندمج مستشعر الحضور بالرادار في Home Assistant ككيان استشعار إشغال ثنائي (وأحيانًا مستشعرات منطقة/مسافة إضافية)، يمكن استخدامه في أي أتمتة بنفس طريقة كيان مستشعر الحركة.**',
        items: [
          'يتصل Aqara FP2 عبر واي فاي (2.4 جيجاهرتز) بالإضافة إلى بلوتوث، ويقترن بـ Home Assistant من خلال تكامل HomeKit Controller المحلي — ولا يلزم محور Aqara؛ وتنبّه Aqara إلى أن بعض الميزات الأحدث قد تتطلب اشتراك Aqara. تعمل مشاريع التركيب الذاتي المعتمدة على Hi-Link LD2410/LD2410C/LD2450 على لوحة ESP32 باستخدام ESPHome، وهو محلي بطبيعته. تحقق من طريقة تكامل المنتج المحدد قبل الشراء إذا كان التحكم المحلي مهمًا بالنسبة لك — فليست كل مستشعرات الرادار في السوق تتجنب الاعتماد على السحابة.',
          'نظرًا لأن الكيان يتصرف مثل مستشعر حضور قياسي، يمكن غالبًا تكييف الأتمتة الحالية المبنية حول مستشعرات الحركة لتعمل مع مستشعر الرادار بتغييرات طفيفة — استبدل كيان التفعيل، واحتفظ بمنطق الأتمتة.',
          'يمكن أن يؤدي الجمع بين الرادار وأنواع مستشعرات أخرى (مستشعرات التلامس، كاميرا، الصوت) عبر دمج المستشعرات إلى تقليل الإيجابيات الكاذبة أكثر — راجع دمج المستشعرات في دليل المنزل الذكي.',
          'خيار يعمل بالبطارية: يجمع Aqara FP300 بين PIR ورادار mmWave بتردد 60 GHz، ويعمل ببطاريتي CR2450 (تذكر Aqara نحو 3 سنوات مع Zigbee ونحو سنتين مع Thread)، وسعره المعلن في متجر Aqara الأمريكي 49.99 دولارًا، بمدى معلن يصل إلى 6 م. يُقرن عبر منسّق Zigbee، أو عبر Thread مع وحدة تحكم Matter تدعم Thread، بدل Wi-Fi، وهذا يناسب الغرف التي لا يوجد بقربها مأخذ كهرباء.',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: 'المراقبة دون كاميرا: البقاء المطوّل والمناطق الحساسة',
        content:
          '**يمكن للرادار إطلاق تنبيه عندما تبقى غرفة مشغولة أطول من المتوقع، أو عندما تظهر حركة في غرفة يُفترض أن تكون فارغة، دون التقاط أي صورة — لكنه يخبرك بوجود شخص فقط، ولا يخبرك من هو أو ما هو.**',
        items: [
          'تنبيهات البقاء المطوّل هي منطق مؤقّت فوق حساس تواجد: في Home Assistant تُشغَّل الأتمتة عندما يبقى كيان التواجد قيد التشغيل أطول من مدة محددة، مثل حمّام مشغول لمدة 30 دقيقة.',
          'لتنبيه غرفة فارغة، فعّل الأتمتة فقط في وضع الغياب أو الليل وأرسل إشعارًا عندما يتحول كيان الرادار في تلك الغرفة أو المنطقة إلى التشغيل. قد يخلط الرادار بين الحيوانات الأليفة أو الأجسام المتحركة والأشخاص ما لم تضبط المناطق والحساسية، لذا اختبر الإنذارات الكاذبة قبل الاعتماد عليه كجهاز إنذار.',
          'تتصل حساسات الرادار مثل Aqara FP2 مع Home Assistant وHomeKit اللذين يمكنهما إرسال الإشعارات. أما قبول خدمة إنذار بمراقبة احترافية لحساسات تواجد من جهات خارجية فيعتمد على المزوّد، لذا اسأل قبل الشراء.',
          'قد تبقى بيانات التواجد بيانات شخصية عندما تُربط بشخص أو تُستخدم لمراقبة الموظفين أو المقيمين. في الاتحاد الأوروبي قد تتطلب المراقبة في مكان العمل أو دور الرعاية أساسًا قانونيًا وإخطارًا ومشاركة ممثلي العاملين حتى دون كاميرا؛ احصل على استشارة قانونية قبل استخدامها خارج منزلك.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل يلتقط مستشعر الرادار أي صور؟', a: 'لا — تكتشف مستشعرات الحضور بالرادار الإشغال عبر انعكاس موجات الراديو، وليس عبر التقاط الصور. هذه هي الميزة الأساسية للخصوصية مقارنة بالكاميرا في اكتشاف الحضور.' },
          { q: 'هل يمكن لمستشعرات الرادار اكتشاف شخص جالس بلا حراك تمامًا؟', a: 'نعم — هذه هي الميزة الرئيسية مقارنة بمستشعرات الحركة PIR، التي تعتمد على الحركة وعادةً ما تنتهي مهلتها عندما يتوقف شخص ما عن الحركة. يمكن للرادار اكتشاف الحركات الدقيقة مثل التنفس لتسجيل استمرار الإشغال.' },
          { q: 'كم تكلف مستشعرات الحضور بالرادار؟', a: 'في متجر Aqara الأمريكي، بعد التحقق في 18 ديسمبر 2026، يبلغ السعر المعلن لـ FP2 82.99 دولارًا ولـ FP300 العامل بالبطارية 49.99 دولارًا؛ وتختلف أسعار البائعين الآخرين. أما التركيب الذاتي بوحدة Hi-Link من طراز LD2410 أو LD2410C أو LD2450 مع لوحة ESP32 فيبدأ بنسخة LD2410C من نحو 10 دولارات للقطع: في 18 ديسمبر 2026 عرضت LCSC وحدة LD2410C-P بسعر 5.10 دولارات للقطعة الواحدة، وعرضت Seeed لوحة XIAO ESP32-C3 بسعر 4.90 دولارات. الشحن ومزود طاقة USB إضافيان، وقد يطلب بائعو الأسواق الإلكترونية أكثر بكثير. تحقق من العروض الحالية قبل الشراء.' },
          { q: 'هل تعمل مستشعرات الرادار عبر الجدران أو الأبواب؟', a: 'بدرجة محدودة وغير موثوقة — يشير أحد المستخدمين في موضوع مجتمع Home Assistant حول Hi-Link LD2410 (الرابط ضمن المصادر) إلى أن الرادار ينفذ عبر الجدران، وخاصة الخشبية الرقيقة، مما قد يتسبب في إيجابيات كاذبة بدلًا من اكتشاف مفيد. لا تصمم أتمتة تعتمد على الاكتشاف المتعمد عبر الجدران؛ قلل نطاق الاكتشاف والحساسية إذا كنت تلاحظ تفعيلات من غرفة مجاورة.' },
          { q: 'هل مستشعر الرادار أفضل من مستشعر الحركة PIR في جميع حالات الاستخدام؟', a: 'لا — مستشعرات PIR أرخص وكافية تمامًا للأتمتة البسيطة القائمة على تفعيل الحركة. يستحق الرادار التكلفة الإضافية تحديدًا عندما تحتاج إلى اكتشاف دقيق للإشغال الثابت.' },
          { q: 'هل يمكنني استخدام مستشعر رادار للأمان بدلًا من الكاميرا؟', a: 'يمكن للرادار اكتشاف الحضور/التسلل لكنه لا يستطيع تحديد من أو ما الذي فعّله كما تستطيع الكاميرا — بالنسبة لتطبيقات الأمان التي تتطلب التحديد، تُعد الكاميرا (أو الرادار مع الكاميرا معًا عبر دمج المستشعرات) الحل الأكثر اكتمالًا.' },
          { q: 'هل يحتاج مستشعر الرادار إلى الوصول إلى الإنترنت للعمل؟', a: 'يعتمد ذلك على تكامل المنتج المحدد — تحقق مما إذا كان يستخدم تكاملًا محليًا (Zigbee، ESPHome) مقابل تطبيق يعتمد على السحابة قبل الشراء إذا كانت الموثوقية دون اتصال بالإنترنت مهمة بالنسبة لك.' },
          { q: 'هل يستطيع الرادار كشف البقاء المطوّل دون كاميرا؟', a: 'نعم، بمعنى كشف أن مساحة ما مشغولة باستمرار لأكثر من مدة محددة: حساس تواجد مع مؤقّت. لكنه لا يعرف من الموجود ولا ماذا يفعل، لذا يناسب تنبيهات تجاوز المدة في الحمّامات أو المخازن، لا تحديد الهوية.' },
          { q: 'هل يمكن لمزوّد أمن منزلي مراقبة الحركة الداخلية دون كاميرا؟', a: 'يمكن لحساسات الرادار وPIR توفير تنبيهات تواجد داخلية عبر إشعارات Home Assistant أو HomeKit. أما قبول خدمة إنذار بمراقبة احترافية لحساسات تواجد من جهات خارجية فيعتمد على المزوّد، لذا اسأل قبل الشراء.' },
          { q: 'أي وحدة رادار أستخدم لاكتشاف الحضور؟', a: 'لشخص قد يجلس ساكنًا تمامًا، ابدأ بـ Hi-Link LD2410C الذي يشمل دليله الحضور المتحرك والساكن. اختر LD2450 عندما تحتاج إلى مواقع ما يصل إلى ثلاثة أهداف متحركة، ومستشعرًا جاهزًا مثل Aqara FP2 أو FP300 إذا لم ترغب في بنائه بنفسك.' },
          { q: 'هل يوجد مستشعر رادار رخيص ومنخفض الطاقة لاكتشاف الأشخاص؟', a: 'الرخيص موجود: مشروع تركيب ذاتي بوحدة من فئة LD2410 ولوحة ESP32 يبدأ من نحو 10 دولارات للقطع، وهو تقدير يختلف حسب البائع. أما منخفض الطاقة فليس كذلك فعليًا: يذكر دليل LD2410C متوسط 79 mA عند 5 V ودليل LD2450 متوسط 120 mA، لذا خطط للتغذية عبر USB أو التيار الكهربائي. وللتشغيل بالبطارية يناسبك أكثر مستشعر جاهز يجمع PIR والرادار مثل Aqara FP300.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[دمج المستشعرات في المنزل الذكي](/ar/smart-home/sensor-fusion-smart-home-2027) — الجمع بين الرادار وأنواع مستشعرات أخرى',
          '[كاميرات الأمان بالذكاء الاصطناعي المحلي باستخدام Frigate](/ar/smart-home/local-ai-security-camera) — بديل التحديد لرادار الحضور فقط',
          '[مخاطر الخصوصية في المنزل الذكي](/ar/smart-home/smart-home-privacy-risks) — السياق الأوسع للخصوصية الذي يعالجه استشعار الرادار',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Aqara: FP2 Presence Sensor – صفحة المنتج](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – صفحة المنتج](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[متجر Aqara الأمريكي: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[متجر Aqara الأمريكي: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – الدليل v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – الدليل v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – توثيق المكوّن](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – توثيق المكوّن](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: تكامل HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[مجتمع Home Assistant: نصائح LD2410 ESPHome (تقرير مستخدم)](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'استشعار الحضور بالرادار: اكتشاف إشغال الغرفة دون كاميرا (2026)',
      description: 'مستشعرات حضور بالرادار لاكتشاف إشغال الغرفة دون كاميرا: كيف يعمل الاستشعار بموجات المليمتر وأين يتفوق على مستشعرات الحركة أو الكاميرات.',
      url: 'https://www.promptquorum.com/ar/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: 'مستشعر حضور بالرادار' }, { '@type': 'Thing', name: 'الاستشعار بموجات المليمتر' }, { '@type': 'Thing', name: 'اكتشاف الإشغال' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Advanced Local AI',
    designSkin: 'hub',
    heroImage: '/images/radar-presence-sensing-no-camera-overview-hero-ko.webp',
    title: '레이더 존재 감지: 카메라 없이 방 재실 여부 파악하기 (2026년)',
    seoTitle: '카메라 없는 레이더 재실 센서: 선택과 설치 (2026년)',
    intro:
      'mmWave 레이더 센서는 이미지를 전혀 촬영하지 않고도 방의 재실 여부는 물론 호흡과 같은 미세한 움직임까지 감지할 수 있어, 존재 감지 기반 자동화에서 카메라보다 프라이버시 친화적인 대안이 됩니다. Aqara FP2(Aqara 미국 스토어 표시가 82.99달러, 2026년 12월 18일 확인)는 바로 사용 가능한 옵션이며, Hi-Link의 LD2410/LD2410C/LD2450 모듈(LD2410C와 ESP32 보드를 사용한 DIY ESPHome 빌드는 부품값 약 10달러부터이며, 판매처에 따라 달라지는 추정치)은 일반적인 저비용 대안입니다. 이 글에서는 레이더 존재 감지의 작동 방식, 어떤 모듈을 고를지, 어디에 설치할지, 카메라나 동작 센서보다 뛰어난 부분, 그리고 Home Assistant에 연동하는 방법을 다룹니다.',
    metaDescription:
      '레이더 재실 센서는 카메라 없이 가만히 앉은 사람도 감지합니다. LD2410C, LD2450, Aqara FP2·FP300을 가격, 전원, 설치 위치로 비교합니다.',
    twitterDescription:
      'mmWave 레이더 센서는 카메라 없이 방의 재실 여부를 감지합니다 — PIR 동작 센서보다 정확하고, 카메라보다 프라이버시 친화적입니다.',
    readTime: '읽는 데 6분',
    educationalLevel: 'Intermediate',
    audience: '카메라를 추가하지 않고 정확한 존재 감지를 원하는 스마트홈 소유자',
    primaryTerm: 'radar 존재 센서 스마트홈',
    targetKeywords: [
      'radar 존재 센서 스마트홈',
      'mmwave 재실 센서 카메라 없이',
      '방 존재 감지 카메라 없이',
      'radar 센서 home assistant',
      '프라이버시 친화적 재실 센서',
    ],
    leadAnswerBlock:
      '**레이더(mmWave) 재실 센서는 가만히 있는 사람이 있는 방도 이미지 촬영 없이 감지합니다. 정지한 사람 감지는 PIR보다 낫고 카메라보다 프라이버시 친화적입니다. 완제품은 Aqara FP2, 직접 제작은 Hi-Link LD2410C와 ESP32입니다.**',
    quickAnswerTop: {
      ko: {
        question: '카메라 없이 방의 재실 여부를 감지할 수 있나요?',
        answer:
          '네 — mmWave 레이더 존재 센서는 전파를 통해 동작과 호흡 같은 미세한 움직임을 감지함으로써, 사람이 가만히 앉아 있을 때도 방에 사람이 있는지 감지할 수 있으며 이미지는 전혀 촬영하지 않습니다. 이는 짧은 시간이 지나면 가만히 있는 사람을 더 이상 감지하지 못하는 수동 적외선(PIR) 동작 센서의 주요 한계를 해결합니다. Aqara FP2(Aqara 미국 스토어 표시가 82.99달러, 유선, Wi-Fi + 블루투스, 허브 불필요)는 HomeKit Controller 연동을 통해 Home Assistant와 로컬로 페어링되는 바로 사용 가능한 옵션이며, Hi-Link의 LD2410/LD2410C/LD2450 모듈(LD2410C와 ESP32 보드로 직접 만들면 부품값 약 10달러부터)은 ESPHome을 기본 지원하는 더 저렴하고 손이 많이 가는 대안입니다.',
        bullets: [
          '레이더 센서는 단순 동작이 아니라 정지 상태의 재실도 감지 — PIR의 "정지하면 감지 중단" 문제를 해결',
          '이미지가 전혀 촬영되지 않음 — 존재 감지에서 카메라보다 프라이버시 친화적',
          'Aqara FP2: 표시가 82.99달러, 바로 사용 가능, HomeKit Controller를 통해 Home Assistant와 로컬 페어링',
          'Hi-Link LD2410/LD2410C/LD2450: LD2410C DIY ESPHome 빌드는 부품값 약 10달러부터, ESPHome 구성 요소 기본 지원',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '레이더 존재 감지 작동 방식', anchor: 'how-it-works' },
      { label: '레이더 vs PIR 동작 센서 vs 카메라', anchor: 'radar-vs-alternatives' },
      { label: '어떤 레이더 모듈이나 센서를 고를까', anchor: 'which-module' },
      { label: '신뢰성은 설치 위치에서 결정됩니다', anchor: 'placement' },
      { label: 'Home Assistant 연동', anchor: 'ha-integration' },
      { label: '카메라 없는 모니터링', anchor: 'camera-free-security' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '레이더(mmWave) 존재 센서는 가만히 앉아 있는 사람을 포함해 방의 재실 여부를 이미지 촬영 없이 감지합니다 — 동작 센서보다 정확하고 카메라보다 프라이버시 친화적입니다.' },
      { type: 'plain-terms', content: '일반 동작 센서는 움직이는 것만 감지하기 때문에, 당신이 가만히 앉아 책을 읽고 있어도 방이 비어 있다고 판단할 수 있습니다. 레이더 센서는 빛 대신 전파를 사용하며 호흡 같은 아주 작은 움직임까지 포착하므로, 가만히 앉아 있는 사람도 알아챌 수 있습니다. 방의 사진은 전혀 찍지 않습니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          'mmWave 레이더 센서는 동작이 있어야 작동하는 PIR 동작 센서와 달리, 가만히 있는 사람을 포함한 재실을 감지함',
          '이미지가 전혀 촬영되지 않음 — 재실 데이터만 사용하며, 이 용도에서는 카메라보다 프라이버시 친화적',
          '바로 사용 가능한 옵션: Aqara FP2(표시가 82.99달러, 유선, 허브 불필요, HomeKit Controller를 통해 로컬 페어링). DIY 옵션: Hi-Link LD2410/LD2410C/LD2450(LD2410C와 ESP32 보드 부품값 약 10달러부터, ESPHome 기본 지원)',
          'Home Assistant에 표준 재실/존재 엔티티로 연동되며, 동작 센서와 동일한 방식으로 모든 자동화에 사용 가능',
          '레이더를 다른 센서 유형과 결합해 오탐을 더 줄이는 방법은 센서 퓨전 가이드를 참고',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: '레이더 존재 감지 작동 방식',
        content:
          '**레이더 센서는 저출력 전파를 방출하고 반사파를 측정해 동작과 호흡 같은 미세한 움직임까지 감지하며, 이를 통해 가만히 있는 사람을 시간 초과로 처리하는 대신 "재실 중"으로 등록할 수 있습니다.**',
        items: [
          '이는 동작으로 인한 열 신호 변화만 감지할 수 있고 가만히 있는 재실자와 빈 방을 구분할 수 없는 수동 적외선(PIR) 동작 센서와는 근본적으로 다릅니다.',
          '빛이나 이미지가 아니라 전파로 작동하므로 레이더 모듈은 케이스에 구멍을 낼 필요가 없습니다. Hi-Link에 따르면 LD2410C는 24GHz 신호를 통과시키고 금속이 없는 케이스라면 구멍 없는 케이스 안에 숨겨도 작동합니다.',
          '일부 레이더 센서는 단순한 재실/공실 상태 외에도 거리와 구역 정보를 보고하여, 자동화가 방이 재실 중인지 여부뿐 아니라 사람이 방 안 어디에 있는지에도 반응할 수 있게 합니다 — 예를 들어 Aqara FP2는 감시 대상 방을 최대 30개 구역으로 나누고 최대 5명을 동시에 추적할 수 있습니다. Aqara는 이 수치가 벽 설치, 40m² 이하의 방 기준이며 3명 이하일 때 결과가 가장 좋다고 설명합니다.',
        ],
      },
      radarVsAlternatives: {
        id: 'radar-vs-alternatives',
        title: '레이더 vs PIR 동작 센서 vs 카메라',
        content:
          '**카메라 없이 정확한 정지 재실 감지가 필요할 때는 레이더를 선택하고, 간단하고 저렴한 동작 트리거 자동화에는 PIR 동작 센서를 선택하며, 방이 재실 중인지 여부뿐 아니라 무엇 또는 누가 있는지 식별해야 할 때는 카메라를 선택하세요.**',
        items: [
          'PIR 동작 센서는 더 저렴하며, 지나갈 때 켜지는 복도 조명처럼 동작 감지만 필요한 자동화에는 충분합니다 — 하지만 우회 방법 없이는 "누군가 가만히 앉아 있는 동안 조명을 켜 둔다" 같은 자동화에는 적합하지 않습니다.',
          '카메라(로컬 AI 보안 카메라 가이드 참고)는 레이더가 할 수 없는 특정 사물이나 사람 식별이 가능합니다 — 단순한 존재 여부가 아니라 식별이 중요할 때는 카메라를 사용하세요.',
          '레이더 센서는 이미지를 기록하지 않으므로, "여기에 누군가 있는지"만 알면 되는 자동화라면 침실이나 욕실 같은 공간에 카메라가 필요하지 않습니다. 다만 재실 데이터만으로도 집에 있는 시간이 드러날 수 있으니 가능하면 로컬에 보관하세요.',
        ],
      },
      whichModule: {
        id: 'which-module',
        title: '어떤 레이더 모듈이나 센서를 고를까',
        content:
          '**가만히 앉아 있는 사람을 감지해야 하는 첫 DIY라면 LD2410C로 시작하세요. 움직이는 사람의 위치가 필요하면 LD2450, 완제품 구역 센서가 필요하면 Aqara FP2, 콘센트가 없는 곳에는 FP300을 선택하세요.**',
        columns: ['선택지', '레이더', '보고 내용', '전원'],
        rows: [
          { '선택지': 'Hi-Link LD2410C', '레이더': '24 GHz', '보고 내용': '움직임과 정지, 거리', '전원': '5 V, 평균 79 mA' },
          { '선택지': 'Hi-Link LD2450', '레이더': '24 GHz', '보고 내용': '움직이는 대상 3개의 위치', '전원': '5 V, 평균 120 mA' },
          { '선택지': 'Aqara FP2', '레이더': 'mmWave', '보고 내용': '최대 30구역, 5명', '전원': '유선, USB-C' },
          { '선택지': 'Aqara FP300', '레이더': 'PIR + 60 GHz', '보고 내용': '재실, 최대 6m', '전원': 'CR2450 배터리 2개' },
        ],
        items: [
          'LD2410C 설명서는 움직이거나 서 있거나 앉아 있거나 누워 있는 사람을 다룹니다. 사양표에는 조절 범위가 0.75~6m로 나오지만 도입부에는 최대 5m라고 되어 있습니다.',
          'LD2450은 움직이는 대상을 추적하는 모듈로, 6m 안의 대상 최대 3개의 위치와 속도를 보고합니다. 움직임을 중심으로 설계되었기 때문에 완전히 가만히 있는 사람에게는 더 확실한 첫 선택은 아닙니다.',
          '저렴하다고 저전력은 아닙니다. 5V에서 평균 79mA와 120mA이므로 두 모듈 모두 USB나 어댑터 전원에 적합하며, 설명서는 200mA가 넘는 전원을 요구합니다. 배터리로 쓰려면 FP300 같은 완제품 배터리 센서를 살펴보세요.',
          'ESPHome에는 두 모듈용 구성 요소가 모두 내장되어 있습니다. LD2410용은 움직임과 정지 재실, 거리, 게이트별 감도를 제공하고, LD2450용은 대상 위치와 설정 가능한 구역을 제공합니다.',
          '모듈이나 ESP32 보드를 해외직구한다면 전파인증(KC) 면제는 개인 사용 목적의 1대 기준이며, 제품별로 적용됩니다([국립전파연구원 면제 안내](https://www.rra.go.kr/ko/popup/popup_100430.jsp), [중고판매 안내](https://www.rra.go.kr/ko/notice/noticeList_view.do?nb_seq=4992&nb_type=0), 2026년 12월 18일 확인).',
        ],
      },
      placement: {
        id: 'placement',
        title: '신뢰성은 설치 위치에서 결정됩니다',
        content:
          '**오작동의 상당수는 움직이거나 강하게 반사하거나 센서 뒤에 있는 것에서 생기므로, 설치와 조정이 모듈만큼 중요합니다.**',
        items: [
          'Hi-Link 설명서는 반려동물, 흔들리는 커튼, 송풍구를 향한 큰 화분, 에어컨, 선풍기, 강한 반사체를 간섭 요인으로 꼽습니다.',
          'LD2410C는 2.6~3m 천장 설치 또는 1.5~2m 벽 설치를, LD2450은 1.5~2m 벽 설치를 설명서가 권장합니다.',
          'LD2410C는 모듈 뒤쪽의 움직임도 감지할 수 있습니다. 설명서는 뒤쪽에 금속 차폐를 권장하며, 앞쪽 덮개에는 금속이 없어야 합니다.',
          '방마다 감지 거리와 감도를 설정하세요. ESPHome의 LD2410 배경 보정에는 V2.44 이상의 펌웨어와 사람이 없는 방이 필요합니다.',
          'LD2410C에는 기본 비밀번호가 HiLink인 블루투스가 있습니다. 주변 사람이 설정을 바꾸지 못하도록 비밀번호를 바꾸거나 블루투스를 끄세요.',
          '24GHz 레이더 모듈 여러 개를 서로 마주 보게 두지 마세요.',
        ],
        callouts: [{ type: 'warning', text: '습한 공간: Aqara는 FP2 센서를 IPX5 등급이라고 하지만 USB-A 전원 어댑터와 벽면 콘센트는 방수인 것이 좋다고 안내합니다. 전원 어댑터를 분해하거나 고정 배선을 변경하지 말고 현지 전기 규정을 따르세요. 이는 일반 정보이며 전기 자문이 아닙니다. 확실하지 않으면 자격을 갖춘 전기 기술자에게 문의하세요. 직접 만든 ESP32 센서는 방수·방습 등급이 없으므로 욕실 등 물기 있는 곳에서는 사용하지 마세요.' }],
      },
      haIntegration: {
        id: 'ha-integration',
        title: 'Home Assistant 연동',
        content:
          '**레이더 존재 센서는 일반적으로 Home Assistant에 바이너리 재실 센서(때로는 추가 구역/거리 센서 포함)로 연동되며, 동작 센서 엔티티와 동일한 방식으로 모든 자동화에 사용할 수 있습니다.**',
        items: [
          'Aqara FP2는 Wi-Fi(2.4GHz)와 블루투스로 연결되며, 로컬 HomeKit Controller 연동을 통해 Home Assistant와 페어링됩니다 — Aqara 허브는 필요하지 않습니다. 다만 Aqara는 일부 최신 기능에 Aqara 구독이 필요할 수 있다고 안내합니다. Hi-Link LD2410/LD2410C/LD2450 기반 DIY 빌드는 본질적으로 로컬인 ESPHome을 사용해 ESP32에서 구동됩니다. 로컬 제어가 중요하다면 구매 전 해당 제품의 구체적인 연동 방식을 확인하세요 — 시장의 모든 레이더 센서가 클라우드 의존성을 피하는 것은 아닙니다.',
          '이 엔티티는 표준 존재 센서처럼 동작하므로, 동작 센서를 중심으로 구축된 기존 자동화는 대개 최소한의 변경만으로 레이더 센서에 맞게 조정할 수 있습니다 — 트리거 엔티티만 교체하고 자동화 로직은 그대로 유지하세요.',
          '센서 퓨전을 통해 레이더를 다른 유형의 센서(접촉 센서, 카메라, 오디오)와 결합하면 오탐을 더 줄일 수 있습니다 — 스마트홈 가이드의 센서 퓨전 부분을 참고하세요.',
          '배터리 옵션: Aqara FP300은 PIR과 60GHz mmWave 레이더를 결합하고 CR2450 배터리 2개로 작동합니다(Aqara 발표 기준 Zigbee에서 약 3년, Thread에서 약 2년). Aqara 미국 스토어 표시가는 49.99달러, 공칭 감지 거리는 최대 6m입니다. Wi-Fi 대신 Zigbee 코디네이터로, 또는 Thread를 지원하는 Matter 컨트롤러를 통해 Thread로 페어링하므로 근처에 콘센트가 없는 방에 적합합니다.',
        ],
      },
      cameraFreeSecurity: {
        id: 'camera-free-security',
        title: '카메라 없는 모니터링: 장시간 체류와 민감한 공간',
        content:
          '**레이더는 방이 예상보다 오래 사용 중이거나 비어 있어야 할 방에서 움직임이 나타나면 이미지를 전혀 촬영하지 않고도 알림을 보낼 수 있습니다. 다만 "누군가 있다"는 사실만 알려줄 뿐, 누구인지 무엇인지는 알려주지 않습니다.**',
        items: [
          '장시간 체류 알림은 재실 센서 위에 타이머 로직을 얹은 것입니다. Home Assistant에서는 재실 엔티티가 정해진 시간(예: 욕실 30분 사용 중) 이상 켜져 있을 때 자동화가 동작합니다.',
          '빈 방 알림은 외출 또는 야간 모드에서만 자동화를 활성화하고, 해당 방이나 구역의 레이더 엔티티가 켜지면 알림을 보내도록 설정하세요. 구역과 감도를 조정하지 않으면 레이더가 반려동물이나 움직이는 물체를 사람으로 오인할 수 있으므로, 경보로 의존하기 전에 오경보를 테스트하세요.',
          'Aqara FP2 같은 레이더 센서는 Home Assistant와 HomeKit에 연결되며, 이 플랫폼이 알림을 보낼 수 있습니다. 전문 관제 경보 서비스가 서드파티 재실 센서를 받아주는지는 업체에 따라 다르므로 구매 전에 문의하세요.',
          '재실 데이터도 특정인과 연결되거나 직원·거주자 감시에 쓰이면 개인정보가 될 수 있습니다. EU에서는 카메라가 없어도 직장이나 돌봄 시설의 모니터링에 법적 근거, 고지, 근로자 대표의 참여가 필요할 수 있습니다. 자택 밖에 설치하기 전에 법률 자문을 받으세요.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '레이더 센서가 이미지를 촬영하나요?', a: '아니요 — 레이더 존재 센서는 전파 반사를 통해 재실 여부를 감지하며, 이미지를 촬영하지 않습니다. 이것이 존재 감지에서 카메라 대비 핵심적인 프라이버시 장점입니다.' },
          { q: '레이더 센서가 완전히 가만히 앉아 있는 사람을 감지할 수 있나요?', a: '네 — 이는 동작에 의존하며 사람이 움직임을 멈추면 보통 시간 초과로 감지를 중단하는 PIR 동작 센서 대비 주요 장점입니다. 레이더는 호흡 같은 미세한 움직임을 감지해 지속적인 재실을 등록할 수 있습니다.' },
          { q: '레이더 존재 센서의 가격은 얼마인가요?', a: '2026년 12월 18일에 확인한 Aqara 미국 스토어 표시가는 FP2가 82.99달러, 배터리형 FP300이 49.99달러이며 다른 판매처의 가격은 다릅니다. Hi-Link LD2410, LD2410C, LD2450 모듈과 ESP32 보드로 직접 만들면 LD2410C 버전은 부품값이 약 10달러부터입니다. 2026년 12월 18일 기준으로 LCSC는 LD2410C-P 모듈을 1개 5.10달러, Seeed는 XIAO ESP32-C3 보드를 4.90달러에 게시했습니다. 배송비와 USB 전원은 별도이며, 오픈마켓 판매자는 훨씬 비쌀 수 있습니다. 구매 전에 현재 가격을 확인하세요.' },
          { q: '레이더 센서가 벽이나 문을 통과해서도 작동하나요?', a: '제한적이고 신뢰할 수 없는 수준입니다 — Hi-Link LD2410에 관한 Home Assistant 커뮤니티 글(출처에 링크)에서 한 사용자는 레이더가 벽, 특히 얇은 나무 벽을 통과한다고 지적합니다. 이는 유용한 감지가 아닌 오탐의 원인이 될 수 있습니다. 의도적인 벽 통과 감지를 전제로 자동화를 설계하지 마세요. 인접한 방에서 오는 트리거가 감지된다면 감지 범위와 민감도를 낮추세요.' },
          { q: '레이더 센서가 모든 용도에서 PIR 동작 센서보다 나은가요?', a: '아니요 — PIR 센서는 더 저렴하며 간단한 동작 트리거 자동화에는 충분히 적합합니다. 레이더는 정확한 정지 재실 감지가 필요한 경우에 한해 추가 비용을 지불할 가치가 있습니다.' },
          { q: '카메라 대신 레이더 센서를 보안용으로 사용할 수 있나요?', a: '레이더는 존재/침입을 감지할 수 있지만, 카메라처럼 누가 또는 무엇이 이를 유발했는지 식별할 수는 없습니다 — 식별이 필요한 보안 용도에는 카메라(또는 센서 퓨전을 통한 레이더와 카메라의 조합)가 더 완전한 해결책입니다.' },
          { q: '레이더 센서가 작동하려면 인터넷 접속이 필요한가요?', a: '이는 해당 제품의 연동 방식에 따라 다릅니다 — 오프라인 신뢰성이 중요하다면 구매 전 로컬 연동(Zigbee, ESPHome)을 사용하는지 클라우드 의존형 앱을 사용하는지 확인하세요.' },
          { q: '카메라 없이 레이더로 장시간 배회를 감지할 수 있나요?', a: '네, 공간이 정해진 시간보다 오래 계속 사용 중인 것을 감지한다는 의미에서 가능합니다. 재실 센서와 타이머의 조합입니다. 누가 있는지, 무엇을 하는지는 알 수 없으므로 욕실이나 창고의 체류 시간 초과 알림에는 적합하지만 신원 확인에는 맞지 않습니다.' },
          { q: '보안 업체가 카메라 없이 실내 움직임을 모니터링할 수 있나요?', a: '레이더와 PIR 센서는 Home Assistant나 HomeKit 알림을 통해 실내 재실 알림을 제공할 수 있습니다. 전문 관제 경보 서비스가 서드파티 재실 센서를 받아주는지는 업체에 따라 다르므로 구매 전에 문의하세요.' },
          { q: '재실 감지에는 어떤 레이더 센서 모듈을 써야 하나요?', a: '완전히 가만히 앉아 있을 수 있는 사람이라면 설명서가 움직임과 정지 재실을 모두 다루는 Hi-Link LD2410C로 시작하세요. 움직이는 대상 최대 3개의 위치가 필요하면 LD2450을, 직접 만들고 싶지 않다면 Aqara FP2나 FP300 같은 완제품을 고르세요.' },
          { q: '사람 감지용으로 저렴하고 저전력인 레이더 센서가 있나요?', a: '저렴한 것은 있습니다. LD2410급 모듈과 ESP32 보드로 직접 만들면 부품값이 약 10달러부터이며, 판매처에 따라 달라지는 추정치입니다. 저전력이라고 하기는 어렵습니다. LD2410C 설명서는 5V에서 평균 79mA, LD2450 설명서는 120mA로 명시하므로 USB나 상시 전원을 전제로 하세요. 배터리로 쓰려면 Aqara FP300 같은 PIR과 레이더 결합 완제품이 더 적합합니다.' },
          { q: '레이더 센서나 모듈을 해외직구해도 되나요?', a: '국립전파연구원의 [적합성평가 면제 안내](https://www.rra.go.kr/ko/popup/popup_100430.jsp)에 따르면 개인이 사용할 목적으로 반입하는 기자재는 1대가 면제 대상이며, 반입일로부터 1년 이내에 판매하는 경우는 제외됩니다. [연구원의 중고판매 안내](https://www.rra.go.kr/ko/notice/noticeList_view.do?nb_seq=4992&nb_type=0)는 이 1대를 제품별로 적용한다고 설명합니다. 따라서 여러 방에 달려고 같은 모듈이나 센서를 여러 개 들여오면 면제 범위를 넘을 수 있습니다(2026년 12월 18일 확인). 이 글에 나온 제품의 KC 인증 여부는 확인하지 못했습니다. 일반 정보이며 법률 자문이 아닙니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[스마트홈에서의 센서 퓨전](/ko/smart-home/sensor-fusion-smart-home-2027) — 레이더와 다른 센서 유형 결합하기',
          '[Frigate를 활용한 로컬 AI 보안 카메라](/ko/smart-home/local-ai-security-camera) — 존재 감지만 하는 레이더의 식별 대안',
          '[스마트홈 프라이버시 위험](/ko/smart-home/smart-home-privacy-risks) — 레이더 존재 감지가 다루는 더 넓은 프라이버시 맥락',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Aqara: FP2 Presence Sensor – 제품 페이지](https://www.aqara.com/us/product/presence-sensor-fp2/)',
          '[Aqara: Presence Multi-Sensor FP300 – 제품 페이지](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)',
          '[Aqara 미국 스토어: FP2](https://us.aqara.com/products/presence-sensor-fp2)',
          '[Aqara 미국 스토어: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)',
          '[Hi-Link HLK-LD2410C – 설명서 v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)',
          '[Hi-Link HLK-LD2450 – 설명서 v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)',
          '[ESPHome: LD2410 – 구성 요소 문서](https://esphome.io/components/sensor/ld2410/)',
          '[ESPHome: LD2450 – 구성 요소 문서](https://esphome.io/components/sensor/ld2450/)',
          '[Home Assistant: HomeKit Device 통합](https://www.home-assistant.io/integrations/homekit_controller/)',
          '[Home Assistant 커뮤니티: LD2410 ESPHome 팁 (사용자 보고)](https://community.home-assistant.io/t/ld2410-esphome-tips/477058/728)',
          '[LCSC: HLK-LD2410C-P](https://www.lcsc.com/product-image/C19723500.html)',
          '[Seeed Studio: XIAO ESP32-C3](https://www.seeedstudio.com/Seeed-XIAO-ESP32C3-p-5431.html)',
          '[국립전파연구원: 적합성평가 면제 세부범위](https://www.rra.go.kr/ko/popup/popup_100430.jsp)',
          '[국립전파연구원: 해외직구 제품 중고판매 안내](https://www.rra.go.kr/ko/notice/noticeList_view.do?nb_seq=4992&nb_type=0)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '레이더 존재 감지: 카메라 없이 방 재실 여부 파악하기 (2026년)',
      description: '카메라 없이 방 재실 여부를 감지하는 레이더 존재 센서: mmWave 감지 방식과 동작 센서나 카메라보다 뛰어난 부분.',
      url: 'https://www.promptquorum.com/ko/smart-home/radar-presence-sensing-no-camera',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-18',
      about: [{ '@type': 'Thing', name: '레이더 존재 센서' }, { '@type': 'Thing', name: 'mmWave 감지' }, { '@type': 'Thing', name: '재실 감지' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },
}
