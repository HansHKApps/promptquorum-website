import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-en.webp',
    title: 'Sensor Fusion in the Smart Home: Radar and PIR (2026)',
    seoTitle: 'Sensor Fusion in the Smart Home: Radar and PIR (2026)',
    intro:
      'Sensor fusion means combining several sensor types (motion, radar, contact, camera, audio) into one automation decision instead of triggering off a single sensor. Depending on the rule, it can cut false alarms or missed events, usually at the cost of the other. This article explains the pattern with radar-plus-motion occupancy as the running example, how to build it in Home Assistant, and where it stops helping.',
    metaDescription:
      'Sensor fusion in the smart home: how radar, PIR and door-contact rules trade false alarms against missed events, and where fusion stops helping.',
    twitterDescription:
      'Requiring sensors to agree can cut false alarms but miss real events; accepting either signal does the opposite. How to choose the fusion rule.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    audience:
      'Home Assistant users building automations that need to reduce false triggers',
    primaryTerm: 'sensor fusion home automation',
    targetKeywords: [
      'sensor fusion home automation',
      'combine sensors smart home accuracy',
      'reduce false positives home assistant',
      'multi sensor automation logic',
      'radar and motion sensor combination',
      'security sensor fusion',
      'fusion motion sensor',
    ],
    leadAnswerBlock:
      '**Sensor fusion combines several sensor types into one automation decision, such as keeping a room "occupied" while radar still sees presence after the PIR sensor goes quiet. Requiring agreement tends to cut false alarms but can miss real events; accepting either signal does the opposite.**',
    quickAnswerTop: {
      en: {
        question: 'How does combining multiple sensors improve home automation accuracy?',
        answer:
          'Each sensor type fails in its own way: a PIR motion sensor can miss a person sitting still, radar can react to other movement such as fans or pets, and a contact sensor only knows open or closed. Sensor fusion is the rule that combines them, and the rule decides which error you trade. Requiring agreement tends to reduce false alarms but can miss real events; accepting either signal does the opposite. The Home Assistant Bayesian documentation describes the same trade-off for its threshold: higher values reduce false positives and increase false negatives.',
        bullets: [
          'Each sensor type has its own failure modes when used alone',
          'Requiring agreement tends to cut false alarms but can miss real events',
          'Accepting either signal does the opposite: fewer misses, more false alarms',
          'Built with standard Home Assistant template sensors or multi-condition triggers',
        ],
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Why One Sensor Isn\'t Enough', anchor: 'why-one-sensor-fails' },
      { label: 'Building a Fusion Automation', anchor: 'building-fusion' },
      { label: 'Common Fusion Patterns', anchor: 'common-patterns' },
      { label: 'Choosing the Fusion Rule', anchor: 'fusion-rules' },
      { label: 'Weighted Fusion and Robustness', anchor: 'weighted-fusion' },
      { label: 'More Signals: BLE, Wi-Fi Sensing and Matter', anchor: 'more-signals' },
      { label: 'Limits, Safety and Privacy', anchor: 'limits' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Sensor fusion combines several sensor types (radar, motion, contact, camera) into one automation decision, and the rule you choose decides whether false alarms or missed events go down.' },
      { type: 'plain-terms', content: 'One sensor can be wrong in its own way: a motion sensor can miss someone sitting still, a door sensor does not know who opened the door. Sensor fusion means writing an automation that checks more than one sensor. If it acts only when they agree, it tends to raise fewer false alarms but may miss real events; if it acts when either fires, it misses less but may raise more false alarms.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Each sensor type has its own failure modes; fusion combines them but does not remove them',
          'The fusion rule trades one error for the other: requiring agreement tends to cut false alarms but can miss real events, and accepting either signal does the opposite',
          'Built with standard Home Assistant conditions (multi-condition triggers or template sensors), not special hardware',
          'Common pattern: radar plus PIR for occupancy, with an off-delay so a brief gap does not flip the room to empty',
          'For several imperfect signals, the Bayesian binary sensor weighs each one by reliability instead of using fixed AND/OR rules',
          'Extra signals such as BLE, Wi-Fi sensing (IEEE 802.11bf) or Matter occupancy sensors can add evidence but have limits of their own',
          'Fusion does not fix bad placement, pets or errors that all inputs share, and occupancy history can show when people are home, so check where it is stored',
          'See the radar presence sensing guide for the sensor type most commonly fused with motion detection',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: 'Why One Sensor Isn\'t Enough',
        content:
          '**Every sensor type has a specific blind spot: PIR motion sensors can miss still occupants, radar can react to other movement such as fans or pets, contact sensors do not identify who triggered them, and cameras capture images, which raises privacy questions that sensors without a camera do not raise.**',
        items: [
          'A PIR-only occupancy automation can turn off lights on someone sitting still. A [Texas Instruments technical article](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB) (May 2018, read on 22 December 2026) reports that PIR and ultrasonic sensors lack the fidelity to detect small motion such as typing or breathing; TI sells radar chips, so read it as a vendor view.',
          'A radar-only automation can register other movement. The [SONOFF presence-sensor guide](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide) (read on 22 December 2026) lists fans, curtains, air conditioners, washing machines, pets, robot vacuums and neighbouring rooms behind thin walls as possible false-trigger sources for its sensor.',
          'A contact sensor reports only open or closed, not who opened the door or whether anyone came through.',
          'Relying on any single sensor means inheriting that sensor\'s failure mode in every automation built on it.',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: 'Building a Fusion Automation',
        content:
          '**In Home Assistant, sensor fusion is typically built as a template binary sensor that combines two or more source sensors\' states with AND/OR logic, which downstream automations then treat as a single trigger.**',
        items: [
          'A basic occupancy-fusion template sensor might report "occupied" when either the radar sensor is active or the PIR sensor triggered within the last few minutes. This OR-style rule covers instant detection and the stationary-occupant case; the cost is that a false radar reading alone can keep the room occupied.',
          'For security notifications, requiring a contact sensor (door opened) and a camera person-detection event (see the local AI security camera guide) to agree tends to reduce false alarms. The cost is that a real entry the camera does not see is not reported by that rule, so for anything safety-relevant alert on either signal.',
          'Keep the fusion logic in one template sensor rather than duplicating the multi-condition logic across several separate automations. This makes it easier to tune later.',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: 'Common Fusion Patterns',
        content:
          '**The most common fusion patterns are occupancy (radar + motion), security (contact + camera detection) and environmental (several temperature or humidity sensors averaged to smooth out one sensor\'s placement bias).**',
        items: [
          'Occupancy: radar for stationary detection and PIR for instant motion response, combined so lighting automations can react quickly and do not time out on someone sitting still.',
          'Security: door or window contact sensors combined with camera-based person detection, so a notification fires when a physical entry event and a visual confirmation align. An AND rule can suppress a real event when one input misses it.',
          'Environmental: averaging several temperature sensors in a room to reduce the impact of one sensor being placed in a draft or near a heat source, giving climate automations a more representative reading.',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: 'Choosing the Fusion Rule',
        content:
          '**The rule decides which error you accept: accepting either signal (OR) tends to miss fewer real events but can add false alarms, requiring both (AND) tends to cut false alarms but can miss real events, and a delay or hold time shapes how fast the result changes.**',
        items: [
          'OR rule: the room counts as occupied when radar or PIR reports presence. It suits lights, where a missed detection is more annoying than a light that stays on a little long. An [ESP32 mmWave-plus-PIR guide](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/) (read on 22 December 2026) notes that OR fusion does not remove radar false positives: a curtain or fan that makes the radar report presence still turns the fused sensor on.',
          'PIR arms, radar holds: the same guide describes a stricter pattern in which a PIR trigger starts occupancy and radar keeps it alive until both sensors are clear. Its stated trade-off is that the PIR must see the entry, otherwise the fusion logic never arms.',
          'AND rule or high threshold: acting only when both agree tends to reduce false alarms but can miss real events. The [Home Assistant Bayesian documentation](https://www.home-assistant.io/integrations/bayesian/) (read on 22 December 2026) says the same about its probability threshold: use higher values to reduce false positives and increase false negatives.',
          'Off-delay per room: the ESP32 guide suggests starting points of 5 to 15 seconds in a hallway and 30 to 120 seconds in a bedroom, and keeping a separate, longer delay in Home Assistant before the light switches off. In ESPHome, [binary sensor filters](https://esphome.io/components/binary_sensor/) such as delayed_off do this on the device; Home Assistant template binary sensors have delay_off.',
          'Door-contact evidence: a [Home Assistant community post](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327) (22 July 2026, read on 22 December 2026) describes a custom integration that treats a door that has stayed closed since someone was last seen as evidence the room is still occupied. This is the project\'s own description; PromptQuorum has not tested it.',
          'Keep the raw sensors as separate entities next to the fused one, so you can see which input caused a wrong result. Fuse on the device in ESPHome when the rule is simple, or in Home Assistant when it needs several integrations.',
          'Product example: the TP-Link Tapo T150 offers a hybrid mode that combines radar and PIR. The [TP-Link support FAQ](https://www.tp-link.com/en/support/faq/5066/) (dated 15 December 2026, read on 22 December 2026) says its fusion mechanism needs both the PIR sensor and the millimetre-wave radar to trigger to confirm presence, and that it cannot guarantee consistent monitoring during sleep.',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: 'Weighted Fusion and Robustness',
        content:
          '**When simple AND/OR rules are not enough, Home Assistant\'s Bayesian binary sensor weighs sensors probabilistically: each observation moves a probability up or down, and the sensor turns on once it passes a threshold.**',
        items: [
          'Bayesian binary sensor: you set a prior (the baseline probability), then give each observation (a state, numeric range or template) a prob_given_true and a prob_given_false. The sensor turns on when the resulting probability exceeds probability_threshold (default 0.5). It can be set up in the UI (percentages) or in YAML (values from 0 to 1).',
          'Choose fixed template logic when the rule fits in one sentence (radar OR a recent PIR trigger). Choose the Bayesian sensor when several imperfect signals — radar, PIR, a light switch, a phone\'s presence — each carry partial evidence. You estimate the probabilities yourself, so start simple and tune.',
          'Add a delay off to the fused template binary sensor so brief gaps between sensor reports do not flip a room to unoccupied. Template binary sensors support delay_on and delay_off in YAML and under Additional options in the UI helper.',
          'Handle offline inputs deliberately: a template entity is available by default unless you configure an availability template, so an offline source sensor simply fails its \'on\' test. Check source availability in the template if a missing input must not be read as \'no activity\'.',
          'For environmental fusion, the Min/Max helper combines two or more sensors that share a unit into a mean, median, minimum or maximum value (UI helper or YAML).',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: 'More Signals: BLE, Wi-Fi Sensing and Matter',
        content:
          '**Radar and PIR are the usual starting pair, and extra signals can add evidence: Bluetooth Low Energy (BLE) device tracking, Wi-Fi sensing, ultrasonic sensors and Matter occupancy sensors, each with limits.**',
        items: [
          'BLE: the community [Bermuda integration](https://github.com/agittins/bermuda) (read on 22 December 2026) tracks Bluetooth devices by area using ESPHome Bluetooth proxies, and its README says area-based device location is working reasonably well. It sees a device someone carries, not a person, so it fits as extra evidence rather than as the only presence signal.',
          'Wi-Fi sensing: [IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/) is listed as an active standard for WLAN sensing, approved on 28 May 2025 and published on 26 September 2025 (IEEE SA page, read on 22 December 2026). A published standard does not mean products you can fuse today, and this article does not cover a Home Assistant integration for it.',
          'Matter: the [Matter occupancy sensing cluster](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml) (data model revision 4, read on 22 December 2026) defines the sensor types PIR, ultrasonic, PIR and ultrasonic combined, and physical contact, with delay attributes for the change from occupied to unoccupied. A Matter occupancy sensor reports one value, so check what the vendor documents about how it was combined.',
          'Cameras and microphones can add evidence, but they capture images or sound. Use them last and only where a camera-free signal is not enough (see the local AI security camera guide).',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits, Safety and Privacy',
        content:
          '**Fusion combines evidence; it does not correct wrong inputs, and presence data describes people at home, so treat placement, safety use and storage deliberately.**',
        items: [
          'Shared errors: a [ZimaSpace article](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection) (14 August 2026, read on 22 December 2026) notes that fusion cannot fix correlated errors such as a wrongly assigned room or a network outage that delays every input. Fix placement first: the SONOFF guide suggests keeping several presence sensors at least 1.5 m apart and not facing each other.',
          'Pets: the TP-Link FAQ above says pet movement can trigger both the PIR and the radar of the Tapo T150, so an AND rule does not remove pet triggers (PromptQuorum\'s reading). Test the setup with pets in the room.',
          'Not a safety device: PromptQuorum does not recommend a fused presence sensor as the only input for alarms, heating or other safety functions. This is a precaution, not legal or electrical advice.',
          'Privacy: the [Seeed Studio wiki](https://wiki.seeedstudio.com/mmwave_radar_Intro/) (read on 22 December 2026) says mmWave radar does not capture identifiable images. Occupancy history can still show when people are home, and the LD2450 radar reports X/Y positions per the [ESPHome documentation](https://esphome.io/components/sensor/ld2450/). Keep this data local where you can. This is not legal advice.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Do I need special hardware for sensor fusion?', a: 'No — it\'s an automation-logic pattern built with standard Home Assistant template sensors and multi-condition triggers, combining whatever sensors you already have.' },
          { q: 'What is the simplest fusion motion sensor setup to start with?', a: 'Combining a radar presence sensor with a PIR motion sensor for occupancy is a common starting point, because it addresses the PIR limitation of missing a stationary person. TP-Link\'s Tapo T150 offers a hybrid radar-plus-PIR mode as a ready-made example.' },
          { q: 'Does sensor fusion add noticeable automation complexity?', a: 'Some: you write a template sensor with combined logic instead of pointing an automation at one sensor directly. For automations that matter, such as security notifications, it can reduce false triggers, but the rule you pick decides which error goes down.' },
          { q: 'Can I fuse a local LLM\'s reasoning with sensor data?', a: 'Yes — once fused sensor data is exposed as a standard Home Assistant entity, an LLM automation (see the AI automations guide) can reason over it the same way it would any other sensor, potentially adding further context-aware logic on top.' },
          { q: 'Is this the same as a home digital twin?', a: 'Related but narrower — sensor fusion combines a few sensors for one specific automation decision. A digital twin (see that guide) is a broader, ongoing model of the whole home\'s state that many automations could draw from.' },
          { q: 'When should I use the Bayesian sensor instead of a template sensor?', a: 'Use a template sensor when a simple AND/OR rule captures the logic. Use the Bayesian binary sensor when several imperfect signals each give partial evidence and you want them weighed by reliability — it needs a prior and per-observation probabilities that you estimate yourself.' },
          { q: 'What happens to a fused sensor when one input sensor goes offline?', a: 'By default a template sensor stays available and an offline input simply fails its condition, so the fused result can be wrong without any warning. Add an availability template or check the input states if the result must not be trusted while an input is missing.' },
          { q: 'Does sensor fusion work with pets?', a: 'Not automatically. TP-Link\'s support FAQ for the Tapo T150 says pet movement can trigger both its PIR and radar, so requiring both does not remove pet triggers (PromptQuorum\'s reading). Test with pets in the room and consider placement, sensitivity and an off-delay.' },
          { q: 'How does security sensor fusion work, and can it trigger an alarm?', a: 'Security sensor fusion usually combines a door contact with motion, radar or camera person detection, so a notification fires when they agree. Requiring agreement can miss a real entry the camera does not see, so alert on either signal for anything safety-relevant. PromptQuorum does not recommend a fused sensor as the only input for alarms, heating or other safety functions; this is a precaution, not legal or electrical advice.' },
          { q: 'Which extra signals can I add to radar and PIR?', a: 'Door contacts, light sensors, BLE device tracking (for example the Bermuda integration) and Matter occupancy sensors can add evidence. Wi-Fi sensing has a published standard (IEEE 802.11bf-2025), but this article does not cover a Home Assistant integration for it.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Radar Presence Sensing: Room Occupancy Without a Camera](/smart-home/radar-presence-sensing-no-camera) — the sensor most commonly fused with motion detection',
          '[Home Digital Twin Explained](/smart-home/home-digital-twin-explained) — the broader whole-home state model',
          '[Smarter Home Automations with a Local LLM](/smart-home/ai-automations-local-llm) — reasoning over fused sensor data',
          '[Local AI Security Cameras with Frigate](/smart-home/local-ai-security-camera) — the camera side of security-focused fusion',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Sensor Fusion in the Smart Home: Radar and PIR (2026)',
      description:
        'Sensor fusion in the smart home: how radar, PIR and door-contact rules trade false alarms against missed events, and where fusion stops helping.',
      url: 'https://www.promptquorum.com/smart-home/sensor-fusion-smart-home',
      inLanguage: 'en',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: 'Sensor fusion' },
        { '@type': 'Thing', name: 'Home automation reliability' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [
        { '@type': 'Question', name: 'Do I need special hardware for sensor fusion?', acceptedAnswer: { '@type': 'Answer', text: 'No — it\'s an automation-logic pattern built with standard Home Assistant template sensors and multi-condition triggers, combining whatever sensors you already have.' } },
        { '@type': 'Question', name: 'What is the simplest fusion motion sensor setup to start with?', acceptedAnswer: { '@type': 'Answer', text: 'Combining a radar presence sensor with a PIR motion sensor for occupancy is a common starting point, because it addresses the PIR limitation of missing a stationary person. TP-Link\'s Tapo T150 offers a hybrid radar-plus-PIR mode as a ready-made example.' } },
        { '@type': 'Question', name: 'Does sensor fusion add noticeable automation complexity?', acceptedAnswer: { '@type': 'Answer', text: 'Some: you write a template sensor with combined logic instead of pointing an automation at one sensor directly. For automations that matter, such as security notifications, it can reduce false triggers, but the rule you pick decides which error goes down.' } },
        { '@type': 'Question', name: 'Can I fuse a local LLM\'s reasoning with sensor data?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — once fused sensor data is exposed as a standard Home Assistant entity, an LLM automation (see the AI automations guide) can reason over it the same way it would any other sensor, potentially adding further context-aware logic on top.' } },
        { '@type': 'Question', name: 'Is this the same as a home digital twin?', acceptedAnswer: { '@type': 'Answer', text: 'Related but narrower — sensor fusion combines a few sensors for one specific automation decision. A digital twin (see that guide) is a broader, ongoing model of the whole home\'s state that many automations could draw from.' } },
        { '@type': 'Question', name: 'When should I use the Bayesian sensor instead of a template sensor?', acceptedAnswer: { '@type': 'Answer', text: 'Use a template sensor when a simple AND/OR rule captures the logic. Use the Bayesian binary sensor when several imperfect signals each give partial evidence and you want them weighed by reliability — it needs a prior and per-observation probabilities that you estimate yourself.' } },
        { '@type': 'Question', name: 'What happens to a fused sensor when one input sensor goes offline?', acceptedAnswer: { '@type': 'Answer', text: 'By default a template sensor stays available and an offline input simply fails its condition, so the fused result can be wrong without any warning. Add an availability template or check the input states if the result must not be trusted while an input is missing.' } },
        { '@type': 'Question', name: 'Does sensor fusion work with pets?', acceptedAnswer: { '@type': 'Answer', text: 'Not automatically. TP-Link\'s support FAQ for the Tapo T150 says pet movement can trigger both its PIR and radar, so requiring both does not remove pet triggers (PromptQuorum\'s reading). Test with pets in the room and consider placement, sensitivity and an off-delay.' } },
        { '@type': 'Question', name: 'How does security sensor fusion work, and can it trigger an alarm?', acceptedAnswer: { '@type': 'Answer', text: 'Security sensor fusion usually combines a door contact with motion, radar or camera person detection, so a notification fires when they agree. Requiring agreement can miss a real entry the camera does not see, so alert on either signal for anything safety-relevant. PromptQuorum does not recommend a fused sensor as the only input for alarms, heating or other safety functions; this is a precaution, not legal or electrical advice.' } },
        { '@type': 'Question', name: 'Which extra signals can I add to radar and PIR?', acceptedAnswer: { '@type': 'Answer', text: 'Door contacts, light sensors, BLE device tracking (for example the Bermuda integration) and Matter occupancy sensors can add evidence. Wi-Fi sensing has a published standard (IEEE 802.11bf-2025), but this article does not cover a Home Assistant integration for it.' } },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-de.webp',
    title: 'Sensorfusion im Smart Home: Radar und PIR (2026)',
    seoTitle: 'Sensorfusion im Smart Home: Radar und PIR (2026)',
    intro:
      'Sensorfusion (auch Sensordatenfusion) bedeutet, mehrere Sensortypen – Bewegung, Radar, Kontakt, Kamera, Audio – zu einer einzigen Automatisierungsentscheidung zu kombinieren, statt sich auf einen einzelnen Sensor zu verlassen. Je nach Regel kann das Fehlalarme oder verpasste Ereignisse verringern, meist auf Kosten des jeweils anderen. Dieser Artikel erklärt das Muster am Beispiel Radar plus Bewegungsmelder, zeigt den Aufbau in Home Assistant und benennt die Grenzen.',
    metaDescription:
      'Sensorfusion im Smart Home: Wie Regeln für Radar, PIR und Türkontakt Fehlalarme gegen verpasste Ereignisse abwägen und wo die Fusion nicht mehr hilft.',
    twitterDescription:
      'Wenn Sensoren übereinstimmen müssen, sinken oft die Fehlalarme, aber echte Ereignisse können fehlen; zählt jedes Signal, ist es umgekehrt. So wählen Sie die Regel.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience:
      'Home-Assistant-Nutzer, die Automatisierungen bauen, die Fehlauslösungen reduzieren müssen',
    primaryTerm: 'sensorfusion hausautomation',
    targetKeywords: [
      'sensorfusion hausautomation',
      'sensoren kombinieren smart home genauigkeit',
      'falsch positive reduzieren home assistant',
      'multi sensor automatisierungslogik',
      'radar und bewegungssensor kombination',
      'sensorfusion',
      'sensordatenfusion',
    ],
    leadAnswerBlock:
      '**Sensorfusion kombiniert mehrere Sensortypen zu einer Automatisierungsentscheidung, etwa einen Raum als „belegt“ zu halten, solange das Radar noch Anwesenheit sieht, obwohl der PIR-Sensor ruhig ist. Verlangt man Übereinstimmung, sinken Fehlalarme tendenziell, aber echte Ereignisse können fehlen; gilt jedes Signal, ist es umgekehrt.**',
    quickAnswerTop: {
      de: {
        question: 'Wie verbessert die Kombination mehrerer Sensoren die Genauigkeit der Hausautomation?',
        answer:
          'Jeder Sensortyp liegt auf eigene Weise falsch: Ein PIR-Bewegungssensor kann eine still sitzende Person übersehen, Radar kann auf andere Bewegung wie Ventilatoren oder Haustiere reagieren, und ein Kontaktsensor kennt nur „offen“ oder „geschlossen“. Sensorfusion ist die Regel, die diese Signale verknüpft, und die Regel bestimmt, welchen Fehler Sie eintauschen. Verlangt sie Übereinstimmung, sinken Fehlalarme tendenziell, aber echte Ereignisse können fehlen; gilt jedes Signal, ist es umgekehrt. Die Home-Assistant-Dokumentation zum Bayes’schen Sensor beschreibt denselben Zielkonflikt für den Schwellenwert: Höhere Werte verringern False Positives und erhöhen False Negatives.',
        bullets: [
          'Jeder Sensortyp hat allein verwendet eigene Fehlerquellen',
          'Verlangte Übereinstimmung senkt Fehlalarme tendenziell, kann aber echte Ereignisse verpassen',
          'Gilt jedes Signal, ist es umgekehrt: weniger verpasste Ereignisse, mehr Fehlalarme',
          'Umgesetzt mit Standard-Template-Sensoren oder Multi-Condition-Triggern in Home Assistant',
        ],
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Warum ein Sensor nicht ausreicht', anchor: 'why-one-sensor-fails' },
      { label: 'Eine Fusions-Automatisierung erstellen', anchor: 'building-fusion' },
      { label: 'Häufige Fusionsmuster', anchor: 'common-patterns' },
      { label: 'Die Fusionsregel wählen', anchor: 'fusion-rules' },
      { label: 'Gewichtete Fusion und Robustheit', anchor: 'weighted-fusion' },
      { label: 'Entwicklung der Sensorfusion: BLE, WLAN-Sensing und Matter', anchor: 'more-signals' },
      { label: 'Grenzen, Sicherheit und Datenschutz', anchor: 'limits' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Sensorfusion kombiniert mehrere Sensortypen (Radar, Bewegung, Kontakt, Kamera) zu einer Automatisierungsentscheidung, und die gewählte Regel bestimmt, ob Fehlalarme oder verpasste Ereignisse sinken.' },
      { type: 'plain-terms', content: 'Ein einzelner Sensor kann auf seine eigene Art falsch liegen: Ein Bewegungssensor kann jemanden übersehen, der still sitzt, ein Türsensor weiß nicht, wer die Tür geöffnet hat. Sensorfusion heißt, eine Automatisierung zu schreiben, die mehr als einen Sensor prüft. Handelt sie nur bei Übereinstimmung, löst sie tendenziell seltener Fehlalarme aus, kann aber echte Ereignisse verpassen; handelt sie, sobald einer anschlägt, verpasst sie weniger, löst aber womöglich öfter fälschlich aus.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Jeder Sensortyp hat eigene Fehlerquellen; Fusion kombiniert sie, beseitigt sie aber nicht',
          'Die Fusionsregel tauscht einen Fehler gegen den anderen: Verlangte Übereinstimmung senkt Fehlalarme tendenziell, kann aber echte Ereignisse verpassen; gilt jedes Signal, ist es umgekehrt',
          'Umgesetzt mit Standard-Bedingungen in Home Assistant (Multi-Condition-Trigger oder Template-Sensoren), keine spezielle Hardware',
          'Häufiges Muster: Radar plus PIR für Anwesenheit, mit einer Abschaltverzögerung, damit eine kurze Lücke den Raum nicht auf „leer“ kippt',
          'Bei mehreren unvollkommenen Signalen gewichtet der Bayes’sche Binärsensor jedes nach Zuverlässigkeit, statt feste UND/ODER-Regeln zu nutzen',
          'Weitere Signale wie BLE, WLAN-Sensing (IEEE 802.11bf) oder Matter-Anwesenheitssensoren können Hinweise liefern, haben aber eigene Grenzen',
          'Fusion behebt weder schlechte Platzierung noch Haustiere noch Fehler, die alle Eingänge teilen; der Anwesenheitsverlauf kann zeigen, wann jemand zu Hause ist, prüfen Sie daher, wo er gespeichert wird',
          'Siehe den Leitfaden zur Radar-Anwesenheitserkennung für den Sensortyp, der am häufigsten mit Bewegungserkennung fusioniert wird',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: 'Warum ein Sensor nicht ausreicht',
        content:
          '**Jeder Sensortyp hat einen eigenen blinden Fleck: PIR-Bewegungssensoren können still sitzende Personen übersehen, Radar kann auf andere Bewegung wie Ventilatoren oder Haustiere reagieren, Kontaktsensoren identifizieren nicht, wer sie ausgelöst hat, und Kameras nehmen Bilder auf, was Datenschutzfragen aufwirft, die Sensoren ohne Kamera nicht aufwerfen.**',
        items: [
          'Eine reine PIR-Anwesenheitsautomatisierung kann das Licht bei jemandem ausschalten, der still sitzt. Ein [technischer Artikel von Texas Instruments](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB) (Mai 2018, gelesen am 22. Dezember 2026) berichtet, PIR- und Ultraschallsensoren fehle die Genauigkeit, um kleine Bewegungen wie Tippen oder Atmen zu erkennen; TI verkauft Radarchips, lesen Sie dies also als Herstellersicht.',
          'Eine reine Radar-Automatisierung kann andere Bewegung registrieren. Der [SONOFF-Leitfaden zu Präsenzsensoren](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide) (gelesen am 22. Dezember 2026) nennt Ventilatoren, Vorhänge, Klimaanlagen, Waschmaschinen, Haustiere, Saugroboter und Nachbarräume hinter dünnen Wänden als mögliche Fehlauslöser für den eigenen Sensor.',
          'Ein Kontaktsensor meldet nur „offen“ oder „geschlossen“, nicht wer die Tür geöffnet hat oder ob jemand hindurchgegangen ist.',
          'Sich auf einen einzelnen Sensor zu verlassen bedeutet, dessen Fehlerquelle in jeder darauf aufgebauten Automatisierung zu übernehmen.',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: 'Eine Fusions-Automatisierung erstellen',
        content:
          '**In Home Assistant wird Sensorfusion typischerweise als Template-Binärsensor umgesetzt, der die Zustände von zwei oder mehr Quellsensoren mit UND/ODER-Logik kombiniert und der von nachgelagerten Automatisierungen als ein einziger Trigger behandelt wird.**',
        items: [
          'Ein einfacher Anwesenheits-Fusions-Template-Sensor könnte „belegt“ melden, wenn entweder der Radarsensor aktiv ist oder der PIR-Sensor innerhalb der letzten paar Minuten ausgelöst hat. Diese ODER-Regel deckt die sofortige Erkennung und den Fall einer still sitzenden Person ab; der Preis ist, dass eine falsche Radarmeldung allein den Raum belegt halten kann.',
          'Für Sicherheitsbenachrichtigungen senkt es tendenziell die Fehlalarme, wenn ein Kontaktsensor (Tür geöffnet) und ein kamerabasiertes Personenerkennungsereignis (siehe den Leitfaden zu lokalen KI-Sicherheitskameras) übereinstimmen müssen. Der Preis: Ein echter Zutritt, den die Kamera nicht sieht, wird von dieser Regel nicht gemeldet; alarmieren Sie bei allem Sicherheitsrelevanten daher bei jedem der beiden Signale.',
          'Halten Sie die Fusionslogik in einem Template-Sensor, statt die Multi-Condition-Logik über mehrere separate Automatisierungen zu duplizieren. Das erleichtert spätere Anpassungen.',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: 'Häufige Fusionsmuster',
        content:
          '**Die häufigsten Fusionsmuster sind Anwesenheit (Radar + Bewegung), Sicherheit (Kontakt + Kameraerkennung) und Umgebungsdaten (mehrere Temperatur- oder Feuchtigkeitssensoren gemittelt, um die Platzierungsverzerrung eines einzelnen Sensors auszugleichen).**',
        items: [
          'Anwesenheit: Radar für die Erkennung stillsitzender Personen und PIR für sofortige Bewegungsreaktion, kombiniert, damit Lichtautomatisierungen schnell reagieren und nicht bei einer still sitzenden Person abschalten.',
          'Sicherheit: Tür- oder Fensterkontakte kombiniert mit kamerabasierter Personenerkennung, sodass eine Benachrichtigung auslöst, wenn ein physisches Eintrittsereignis und eine visuelle Bestätigung zusammenpassen. Eine UND-Regel kann ein echtes Ereignis unterdrücken, wenn ein Eingang es verpasst.',
          'Umgebung: Mittelung mehrerer Temperatursensoren in einem Raum, um den Einfluss eines Sensors zu verringern, der im Luftzug oder nahe einer Wärmequelle sitzt, damit Klimaautomatisierungen einen repräsentativeren Messwert erhalten.',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: 'Die Fusionsregel wählen',
        content:
          '**Die Regel bestimmt, welchen Fehler Sie in Kauf nehmen: Gilt jedes Signal (ODER), werden tendenziell weniger echte Ereignisse verpasst, aber es können mehr Fehlalarme entstehen; müssen beide zutreffen (UND), sinken Fehlalarme tendenziell, aber echte Ereignisse können fehlen; eine Verzögerung oder Haltezeit bestimmt, wie schnell sich das Ergebnis ändert.**',
        items: [
          'ODER-Regel: Der Raum gilt als belegt, wenn Radar oder PIR Anwesenheit melden. Sie passt zu Licht, wo eine verpasste Erkennung lästiger ist als ein etwas zu lange brennendes Licht. Ein [ESP32-Leitfaden zu mmWave plus PIR](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/) (gelesen am 22. Dezember 2026) weist darauf hin, dass ODER-Fusion Radar-Fehlalarme nicht beseitigt: Ein Vorhang oder Ventilator, der das Radar Anwesenheit melden lässt, schaltet den fusionierten Sensor trotzdem ein.',
          'PIR schärft, Radar hält: Derselbe Leitfaden beschreibt ein strengeres Muster, bei dem ein PIR-Auslöser die Belegung startet und das Radar sie aufrechterhält, bis beide Sensoren frei sind. Als Nachteil nennt er, dass der PIR den Zutritt sehen muss, sonst schärft die Logik nie.',
          'UND-Regel oder hoher Schwellenwert: Nur zu handeln, wenn beide übereinstimmen, senkt Fehlalarme tendenziell, kann aber echte Ereignisse verpassen. Die [Home-Assistant-Dokumentation zum Bayes’schen Sensor](https://www.home-assistant.io/integrations/bayesian/) (gelesen am 22. Dezember 2026) sagt dasselbe über ihren Wahrscheinlichkeitsschwellenwert: Höhere Werte verringern False Positives und erhöhen False Negatives.',
          'Abschaltverzögerung je Raum: Der ESP32-Leitfaden nennt als Startwerte 5 bis 15 Sekunden im Flur und 30 bis 120 Sekunden im Schlafzimmer und empfiehlt, in Home Assistant eine eigene, längere Verzögerung vor dem Ausschalten des Lichts zu behalten. In ESPHome erledigen [Binärsensor-Filter](https://esphome.io/components/binary_sensor/) wie delayed_off das auf dem Gerät; Template-Binärsensoren in Home Assistant haben delay_off.',
          'Türkontakt als Hinweis: Ein [Beitrag in der Home-Assistant-Community](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327) (22. Juli 2026, gelesen am 22. Dezember 2026) beschreibt eine eigene Integration, die eine Tür, die seit der letzten Sichtung geschlossen blieb, als Hinweis wertet, dass der Raum belegt bleibt. Das ist die Eigenbeschreibung des Projekts; PromptQuorum hat es nicht getestet.',
          'Behalten Sie die Rohsensoren als eigene Entitäten neben dem fusionierten Sensor, damit Sie sehen, welcher Eingang ein falsches Ergebnis verursacht hat. Fusionieren Sie bei einfacher Regel direkt auf dem Gerät in ESPHome, bei mehreren Integrationen in Home Assistant.',
          'Produktbeispiel: Der TP-Link Tapo T150 bietet einen Hybridmodus, der Radar und PIR kombiniert. Die [Support-FAQ von TP-Link Deutschland](https://www.tp-link.com/de/support/faq/5066/) (datiert auf den 15. Dezember 2026, gelesen am 22. Dezember 2026) erklärt, der Fusionsmechanismus verlange, dass sowohl der PIR-Sensor als auch das Millimeterwellen-Radar auslösen, um Anwesenheit zu bestätigen, und dass eine durchgehende Überwachung im Schlaf nicht garantiert werden kann.',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: 'Gewichtete Fusion und Robustheit',
        content:
          '**Wenn einfache UND/ODER-Regeln nicht reichen, gewichtet der Bayes’sche Binärsensor von Home Assistant Sensoren probabilistisch: Jede Beobachtung verschiebt eine Wahrscheinlichkeit nach oben oder unten, und der Sensor schaltet ein, sobald sie einen Schwellenwert überschreitet.**',
        items: [
          'Bayes’scher Binärsensor: Sie legen einen Prior (die Basiswahrscheinlichkeit) fest und geben jeder Beobachtung (Zustand, Zahlenbereich oder Template) ein prob_given_true und ein prob_given_false. Der Sensor schaltet ein, wenn die resultierende Wahrscheinlichkeit probability_threshold (Standard 0,5) übersteigt. Einrichtung in der UI (Prozent) oder in YAML (Werte von 0 bis 1).',
          'Nehmen Sie feste Template-Logik, wenn die Regel in einen Satz passt (Radar ODER kürzlicher PIR-Trigger). Nehmen Sie den Bayes’schen Sensor, wenn mehrere unvollkommene Signale – Radar, PIR, ein Lichtschalter, die Anwesenheit eines Telefons – jeweils Teilbeweise liefern. Die Wahrscheinlichkeiten schätzen Sie selbst, starten Sie also einfach und justieren Sie nach.',
          'Fügen Sie dem fusionierten Template-Binärsensor eine Abschaltverzögerung (delay off) hinzu, damit kurze Lücken zwischen Sensormeldungen einen Raum nicht auf „unbelegt“ kippen. Template-Binärsensoren unterstützen delay_on und delay_off in YAML und unter „Zusätzliche Optionen“ im UI-Helfer.',
          'Gehen Sie bewusst mit ausgefallenen Eingängen um: Eine Template-Entität ist standardmäßig verfügbar, solange Sie kein Availability-Template konfigurieren – ein offline gegangener Quellsensor besteht also einfach seinen „an“-Test nicht. Prüfen Sie die Verfügbarkeit der Quellen im Template, wenn ein fehlender Eingang nicht als „keine Aktivität“ gelesen werden darf.',
          'Für die Umgebungsfusion kombiniert der Min/Max-Helfer zwei oder mehr Sensoren mit gleicher Einheit zu Mittelwert, Median, Minimum oder Maximum (UI-Helfer oder YAML).',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: 'Entwicklung der Sensorfusion: BLE, WLAN-Sensing und Matter',
        content:
          '**Die Entwicklung geht über Radar und PIR hinaus: Bluetooth-Low-Energy-Ortung (BLE), WLAN-Sensing, Ultraschallsensoren und Matter-Anwesenheitssensoren können Hinweise ergänzen, jeweils mit Grenzen.**',
        items: [
          'BLE: Die Community-[Integration Bermuda](https://github.com/agittins/bermuda) (gelesen am 22. Dezember 2026) ortet Bluetooth-Geräte räumlich über ESPHome-Bluetooth-Proxys, und ihre README nennt die raumgenaue Geräteortung „einigermaßen gut funktionierend“. Sie sieht ein mitgeführtes Gerät, keine Person, und eignet sich daher als zusätzlicher Hinweis, nicht als einziges Anwesenheitssignal.',
          'WLAN-Sensing: [IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/) ist als aktiver Standard für WLAN-Sensing geführt, am 28. Mai 2025 genehmigt und am 26. September 2025 veröffentlicht (IEEE-SA-Seite, gelesen am 22. Dezember 2026). Ein veröffentlichter Standard bedeutet nicht, dass es heute Produkte zum Fusionieren gibt, und dieser Artikel behandelt keine Home-Assistant-Integration dafür.',
          'Matter: Der [Matter-Cluster „Occupancy Sensing“](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml) (Datenmodell Revision 4, gelesen am 22. Dezember 2026) definiert die Sensortypen PIR, Ultraschall, PIR und Ultraschall kombiniert sowie physischer Kontakt, mit Verzögerungsattributen für den Wechsel von belegt auf unbelegt. Ein Matter-Anwesenheitssensor meldet einen einzigen Wert; prüfen Sie, was der Hersteller zur Kombination dokumentiert.',
          'Kameras und Mikrofone können Hinweise ergänzen, nehmen aber Bilder oder Ton auf. Setzen Sie sie zuletzt ein und nur dort, wo ein kamerafreies Signal nicht reicht (siehe den Leitfaden zu lokalen KI-Sicherheitskameras).',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen, Sicherheit und Datenschutz',
        content:
          '**Fusion kombiniert Hinweise, korrigiert aber keine falschen Eingänge, und Anwesenheitsdaten beschreiben Menschen zu Hause; gehen Sie mit Platzierung, Sicherheitseinsatz und Speicherung bewusst um.**',
        items: [
          'Geteilte Fehler: Ein [Artikel von ZimaSpace](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection) (14. August 2026, gelesen am 22. Dezember 2026) hält fest, dass Fusion korrelierte Fehler nicht beheben kann, etwa einen falsch zugeordneten Raum oder einen Netzausfall, der alle Eingänge verzögert. Klären Sie zuerst die Platzierung: Der SONOFF-Leitfaden empfiehlt, mehrere Präsenzsensoren mindestens 1,5 m auseinander und nicht gegeneinander ausgerichtet zu montieren.',
          'Haustiere: Die oben genannte TP-Link-FAQ sagt, Haustierbewegung könne beim Tapo T150 sowohl PIR als auch Radar auslösen; eine UND-Regel beseitigt Haustier-Auslöser also nicht (Einschätzung von PromptQuorum). Testen Sie den Aufbau mit Haustieren im Raum.',
          'Kein Sicherheitsgerät: PromptQuorum empfiehlt nicht, einen fusionierten Anwesenheitssensor als einzigen Eingang für Alarme, Heizung oder andere Sicherheitsfunktionen zu nutzen. Das ist eine Vorsichtsmaßnahme, keine Rechts- oder Elektroberatung.',
          'Datenschutz: Das [Seeed-Studio-Wiki](https://wiki.seeedstudio.com/mmwave_radar_Intro/) (gelesen am 22. Dezember 2026) sagt, mmWave-Radar erfasse keine identifizierbaren Bilder. Der Anwesenheitsverlauf kann dennoch zeigen, wann jemand zu Hause ist, und das LD2450-Radar liefert laut [ESPHome-Dokumentation](https://esphome.io/components/sensor/ld2450/) X/Y-Positionen. Halten Sie diese Daten möglichst lokal. Das ist keine Rechtsberatung.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Brauche ich spezielle Hardware für Sensorfusion?', a: 'Nein – es ist ein Automatisierungslogik-Muster, das mit Standard-Home-Assistant-Template-Sensoren und Multi-Condition-Triggern umgesetzt wird und die Sensoren kombiniert, die Sie bereits besitzen.' },
          { q: 'Was ist das einfachste Sensorfusions-Beispiel zum Einstieg?', a: 'Ein häufiger Einstieg ist die Kombination eines Radar-Anwesenheitssensors mit einem PIR-Bewegungssensor, weil sie die PIR-Einschränkung adressiert, eine still sitzende Person zu übersehen. Der Tapo T150 von TP-Link bietet einen Hybridmodus aus Radar und PIR als fertiges Beispiel.' },
          { q: 'Erhöht Sensorfusion die Automatisierungskomplexität spürbar?', a: 'Etwas: Sie schreiben einen Template-Sensor mit kombinierter Logik, statt eine Automatisierung direkt auf einen Sensor zu richten. Bei wichtigen Automatisierungen wie Sicherheitsbenachrichtigungen kann das Fehlauslösungen verringern, doch die gewählte Regel bestimmt, welcher Fehler sinkt.' },
          { q: 'Kann ich die Logik eines lokalen LLM mit Sensordaten fusionieren?', a: 'Ja – sobald fusionierte Sensordaten als Standard-Home-Assistant-Entität verfügbar sind, kann eine LLM-Automatisierung (siehe den Leitfaden zu KI-Automatisierungen) genauso darüber schlussfolgern wie über jeden anderen Sensor und potenziell weitere kontextbewusste Logik hinzufügen.' },
          { q: 'Ist das dasselbe wie ein digitaler Zwilling des Zuhauses?', a: 'Verwandt, aber enger gefasst: Sensorfusion kombiniert wenige Sensoren für eine spezifische Automatisierungsentscheidung. Ein digitaler Zwilling (siehe diesen Leitfaden) ist ein breiteres, fortlaufendes Modell des gesamten Hauszustands, aus dem viele Automatisierungen schöpfen könnten.' },
          { q: 'Wann sollte ich den Bayes’schen Sensor statt eines Template-Sensors nutzen?', a: 'Nutzen Sie einen Template-Sensor, wenn eine einfache UND/ODER-Regel die Logik abdeckt. Nutzen Sie den Bayes’schen Binärsensor, wenn mehrere unvollkommene Signale jeweils Teilbeweise liefern und nach Zuverlässigkeit gewichtet werden sollen – er braucht einen Prior und Wahrscheinlichkeiten je Beobachtung, die Sie selbst schätzen.' },
          { q: 'Was passiert mit einem fusionierten Sensor, wenn ein Eingangssensor offline geht?', a: 'Standardmäßig bleibt ein Template-Sensor verfügbar, und ein ausgefallener Eingang erfüllt seine Bedingung einfach nicht – das fusionierte Ergebnis kann also ohne Warnung falsch sein. Fügen Sie ein Availability-Template hinzu oder prüfen Sie die Eingangszustände, wenn dem Ergebnis bei fehlendem Eingang nicht vertraut werden darf.' },
          { q: 'Funktioniert Sensorfusion mit Haustieren?', a: 'Nicht automatisch. Die Support-FAQ von TP-Link zum Tapo T150 sagt, Haustierbewegung könne PIR und Radar gleichzeitig auslösen; verlangte Übereinstimmung beseitigt Haustier-Auslöser also nicht (Einschätzung von PromptQuorum). Testen Sie mit Haustieren im Raum und beachten Sie Platzierung, Empfindlichkeit und eine Abschaltverzögerung.' },
          { q: 'Wie funktioniert Sicherheits-Sensorfusion, und kann sie einen Alarm auslösen?', a: 'Sicherheits-Sensorfusion kombiniert meist einen Türkontakt mit Bewegung, Radar oder kamerabasierter Personenerkennung, sodass eine Benachrichtigung auslöst, wenn sie übereinstimmen. Verlangte Übereinstimmung kann einen echten Zutritt verpassen, den die Kamera nicht sieht; alarmieren Sie daher bei allem Sicherheitsrelevanten bei jedem der Signale. PromptQuorum empfiehlt einen fusionierten Sensor nicht als einzigen Eingang für Alarme, Heizung oder andere Sicherheitsfunktionen; das ist eine Vorsichtsmaßnahme, keine Rechts- oder Elektroberatung.' },
          { q: 'Welche zusätzlichen Signale kann ich zu Radar und PIR ergänzen?', a: 'Türkontakte, Lichtsensoren, BLE-Geräteortung (zum Beispiel die Integration Bermuda) und Matter-Anwesenheitssensoren können Hinweise liefern. Für WLAN-Sensing gibt es einen veröffentlichten Standard (IEEE 802.11bf-2025), doch dieser Artikel behandelt keine Home-Assistant-Integration dafür.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Radar-Anwesenheitserkennung: Raumbelegung ohne Kamera](/de/smart-home/radar-presence-sensing-no-camera) — der Sensor, der am häufigsten mit Bewegungserkennung fusioniert wird',
          '[Digitaler Zwilling des Zuhauses erklärt](/de/smart-home/home-digital-twin-explained) — das breitere Modell des gesamten Hauszustands',
          '[Intelligentere Hausautomationen mit einem lokalen LLM](/de/smart-home/ai-automations-local-llm) — Schlussfolgern über fusionierte Sensordaten',
          '[Lokale KI-Sicherheitskameras mit Frigate](/de/smart-home/local-ai-security-camera) — die Kameraseite der sicherheitsfokussierten Fusion',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Sensorfusion im Smart Home: Radar und PIR (2026)',
      description:
        'Sensorfusion im Smart Home: Wie Regeln für Radar, PIR und Türkontakt Fehlalarme gegen verpasste Ereignisse abwägen und wo die Fusion nicht mehr hilft.',
      url: 'https://www.promptquorum.com/de/smart-home/sensor-fusion-smart-home',
      inLanguage: 'de',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: 'Sensorfusion' },
        { '@type': 'Thing', name: 'Zuverlässigkeit der Hausautomation' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [
        { '@type': 'Question', name: 'Brauche ich spezielle Hardware für Sensorfusion?', acceptedAnswer: { '@type': 'Answer', text: 'Nein – es ist ein Automatisierungslogik-Muster, das mit Standard-Home-Assistant-Template-Sensoren und Multi-Condition-Triggern umgesetzt wird und die Sensoren kombiniert, die Sie bereits besitzen.' } },
        { '@type': 'Question', name: 'Was ist das einfachste Sensorfusions-Beispiel zum Einstieg?', acceptedAnswer: { '@type': 'Answer', text: 'Ein häufiger Einstieg ist die Kombination eines Radar-Anwesenheitssensors mit einem PIR-Bewegungssensor, weil sie die PIR-Einschränkung adressiert, eine still sitzende Person zu übersehen. Der Tapo T150 von TP-Link bietet einen Hybridmodus aus Radar und PIR als fertiges Beispiel.' } },
        { '@type': 'Question', name: 'Erhöht Sensorfusion die Automatisierungskomplexität spürbar?', acceptedAnswer: { '@type': 'Answer', text: 'Etwas: Sie schreiben einen Template-Sensor mit kombinierter Logik, statt eine Automatisierung direkt auf einen Sensor zu richten. Bei wichtigen Automatisierungen wie Sicherheitsbenachrichtigungen kann das Fehlauslösungen verringern, doch die gewählte Regel bestimmt, welcher Fehler sinkt.' } },
        { '@type': 'Question', name: 'Kann ich die Logik eines lokalen LLM mit Sensordaten fusionieren?', acceptedAnswer: { '@type': 'Answer', text: 'Ja – sobald fusionierte Sensordaten als Standard-Home-Assistant-Entität verfügbar sind, kann eine LLM-Automatisierung (siehe den Leitfaden zu KI-Automatisierungen) genauso darüber schlussfolgern wie über jeden anderen Sensor und potenziell weitere kontextbewusste Logik hinzufügen.' } },
        { '@type': 'Question', name: 'Ist das dasselbe wie ein digitaler Zwilling des Zuhauses?', acceptedAnswer: { '@type': 'Answer', text: 'Verwandt, aber enger gefasst: Sensorfusion kombiniert wenige Sensoren für eine spezifische Automatisierungsentscheidung. Ein digitaler Zwilling (siehe diesen Leitfaden) ist ein breiteres, fortlaufendes Modell des gesamten Hauszustands, aus dem viele Automatisierungen schöpfen könnten.' } },
        { '@type': 'Question', name: 'Wann sollte ich den Bayes’schen Sensor statt eines Template-Sensors nutzen?', acceptedAnswer: { '@type': 'Answer', text: 'Nutzen Sie einen Template-Sensor, wenn eine einfache UND/ODER-Regel die Logik abdeckt. Nutzen Sie den Bayes’schen Binärsensor, wenn mehrere unvollkommene Signale jeweils Teilbeweise liefern und nach Zuverlässigkeit gewichtet werden sollen – er braucht einen Prior und Wahrscheinlichkeiten je Beobachtung, die Sie selbst schätzen.' } },
        { '@type': 'Question', name: 'Was passiert mit einem fusionierten Sensor, wenn ein Eingangssensor offline geht?', acceptedAnswer: { '@type': 'Answer', text: 'Standardmäßig bleibt ein Template-Sensor verfügbar, und ein ausgefallener Eingang erfüllt seine Bedingung einfach nicht – das fusionierte Ergebnis kann also ohne Warnung falsch sein. Fügen Sie ein Availability-Template hinzu oder prüfen Sie die Eingangszustände, wenn dem Ergebnis bei fehlendem Eingang nicht vertraut werden darf.' } },
        { '@type': 'Question', name: 'Funktioniert Sensorfusion mit Haustieren?', acceptedAnswer: { '@type': 'Answer', text: 'Nicht automatisch. Die Support-FAQ von TP-Link zum Tapo T150 sagt, Haustierbewegung könne PIR und Radar gleichzeitig auslösen; verlangte Übereinstimmung beseitigt Haustier-Auslöser also nicht (Einschätzung von PromptQuorum). Testen Sie mit Haustieren im Raum und beachten Sie Platzierung, Empfindlichkeit und eine Abschaltverzögerung.' } },
        { '@type': 'Question', name: 'Wie funktioniert Sicherheits-Sensorfusion, und kann sie einen Alarm auslösen?', acceptedAnswer: { '@type': 'Answer', text: 'Sicherheits-Sensorfusion kombiniert meist einen Türkontakt mit Bewegung, Radar oder kamerabasierter Personenerkennung, sodass eine Benachrichtigung auslöst, wenn sie übereinstimmen. Verlangte Übereinstimmung kann einen echten Zutritt verpassen, den die Kamera nicht sieht; alarmieren Sie daher bei allem Sicherheitsrelevanten bei jedem der Signale. PromptQuorum empfiehlt einen fusionierten Sensor nicht als einzigen Eingang für Alarme, Heizung oder andere Sicherheitsfunktionen; das ist eine Vorsichtsmaßnahme, keine Rechts- oder Elektroberatung.' } },
        { '@type': 'Question', name: 'Welche zusätzlichen Signale kann ich zu Radar und PIR ergänzen?', acceptedAnswer: { '@type': 'Answer', text: 'Türkontakte, Lichtsensoren, BLE-Geräteortung (zum Beispiel die Integration Bermuda) und Matter-Anwesenheitssensoren können Hinweise liefern. Für WLAN-Sensing gibt es einen veröffentlichten Standard (IEEE 802.11bf-2025), doch dieser Artikel behandelt keine Home-Assistant-Integration dafür.' } },
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-fr.webp',
    title: 'Fusion de capteurs : radar et PIR en domotique (2026)',
    seoTitle: 'Fusion de capteurs : radar et PIR en domotique (2026)',
    intro:
      'La fusion de capteurs consiste à combiner plusieurs types de capteurs (mouvement, radar, contact, caméra, audio) en une seule décision d\'automatisation, plutôt que de se déclencher sur un seul capteur. Selon la règle choisie, elle peut réduire les fausses alertes ou les événements manqués, le plus souvent au prix de l\'autre. Cet article explique le principe avec la présence radar plus mouvement comme exemple, sa mise en place dans Home Assistant et ses limites.',
    metaDescription:
      'Fusion de capteurs en domotique : comment les règles radar, PIR et contact de porte échangent fausses alertes et événements manqués, et leurs limites.',
    twitterDescription:
      'Exiger l\'accord des capteurs peut réduire les fausses alertes mais manquer de vrais événements ; accepter l\'un ou l\'autre fait l\'inverse. Comment choisir la règle.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    audience:
      'Utilisateurs de Home Assistant construisant des automatisations qui doivent réduire les déclenchements erronés',
    primaryTerm: 'fusion de capteurs automatisation domestique',
    targetKeywords: [
      'fusion de capteurs automatisation domestique',
      'combiner capteurs precision maison connectee',
      'reduire faux positifs home assistant',
      'logique automatisation multi capteurs',
      'combinaison capteur radar et mouvement',
    ],
    leadAnswerBlock:
      '**La fusion combine plusieurs capteurs en une décision, par exemple garder une pièce « occupée » tant que le radar voit une présence malgré un PIR calme. Exiger l\'accord tend à réduire les fausses alertes mais peut manquer des événements réels ; accepter l\'un ou l\'autre fait l\'inverse.**',
    quickAnswerTop: {
      fr: {
        question: 'Comment la combinaison de plusieurs capteurs améliore-t-elle la précision de l\'automatisation domestique ?',
        answer:
          'Chaque type de capteur se trompe à sa manière : un capteur de mouvement PIR peut manquer une personne immobile, un radar peut réagir à d\'autres mouvements comme des ventilateurs ou des animaux, et un capteur de contact ne connaît que l\'état ouvert ou fermé. La fusion de capteurs est la règle qui les combine, et cette règle décide quelle erreur vous échangez. Exiger l\'accord tend à réduire les fausses alertes mais peut manquer de vrais événements ; accepter l\'un ou l\'autre fait l\'inverse. La documentation bayésienne de Home Assistant décrit le même compromis pour son seuil : des valeurs plus élevées réduisent les faux positifs et augmentent les faux négatifs.',
        bullets: [
          'Chaque type de capteur a ses propres modes de défaillance lorsqu\'il est utilisé seul',
          'Exiger l\'accord tend à réduire les fausses alertes mais peut manquer de vrais événements',
          'Accepter l\'un ou l\'autre fait l\'inverse : moins d\'événements manqués, plus de fausses alertes',
          'Construit avec des capteurs modèles ou des déclencheurs multi-conditions standard de Home Assistant',
        ],
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: 'Pourquoi un seul capteur ne suffit pas', anchor: 'why-one-sensor-fails' },
      { label: 'Construire une automatisation de fusion', anchor: 'building-fusion' },
      { label: 'Modèles de fusion courants', anchor: 'common-patterns' },
      { label: 'Choisir la règle de fusion', anchor: 'fusion-rules' },
      { label: 'Fusion pondérée et robustesse', anchor: 'weighted-fusion' },
      { label: 'Autres signaux : BLE, détection Wi-Fi et Matter', anchor: 'more-signals' },
      { label: 'Limites, sécurité et vie privée', anchor: 'limits' },
      { label: 'Questions fréquentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'La fusion de capteurs combine plusieurs types de capteurs (radar, mouvement, contact, caméra) en une seule décision d\'automatisation, et la règle choisie décide si ce sont les fausses alertes ou les événements manqués qui diminuent.' },
      { type: 'plain-terms', content: 'Un capteur peut se tromper à sa manière : un capteur de mouvement peut manquer quelqu\'un d\'immobile, un capteur de porte ne sait pas qui l\'a ouverte. La fusion de capteurs consiste à écrire une automatisation qui vérifie plus d\'un capteur. Si elle n\'agit que lorsqu\'ils concordent, elle tend à donner moins de fausses alertes mais peut manquer de vrais événements ; si elle agit dès que l\'un se déclenche, elle manque moins mais peut donner plus de fausses alertes.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        items: [
          'Chaque type de capteur a ses propres modes de défaillance ; la fusion les combine mais ne les supprime pas',
          'La règle de fusion échange une erreur contre l\'autre : exiger l\'accord tend à réduire les fausses alertes mais peut manquer de vrais événements, accepter l\'un ou l\'autre fait l\'inverse',
          'Construit avec des conditions d\'automatisation standard de Home Assistant (déclencheurs multi-conditions ou capteurs modèles), sans matériel spécial',
          'Modèle courant : radar plus PIR pour l\'occupation, avec un délai d\'extinction pour qu\'une brève interruption ne fasse pas passer la pièce à « vide »',
          'Avec plusieurs signaux imparfaits, le capteur binaire bayésien de Home Assistant pondère chacun selon sa fiabilité au lieu de règles ET/OU fixes',
          'D\'autres signaux comme le BLE, la détection Wi-Fi (IEEE 802.11bf) ou les capteurs d\'occupation Matter peuvent ajouter des indices mais ont leurs propres limites',
          'La fusion ne corrige ni un mauvais emplacement, ni les animaux, ni les erreurs communes à toutes les entrées ; l\'historique d\'occupation peut montrer quand des personnes sont chez elles, vérifiez donc où il est stocké',
          'Consultez le guide de détection de présence radar pour le type de capteur le plus souvent fusionné avec la détection de mouvement',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: 'Pourquoi un seul capteur ne suffit pas',
        content:
          '**Chaque type de capteur a un angle mort précis : les capteurs de mouvement PIR peuvent manquer les occupants immobiles, le radar peut réagir à d\'autres mouvements comme des ventilateurs ou des animaux, les capteurs de contact n\'identifient pas qui les a déclenchés, et les caméras captent des images, ce qui soulève des questions de vie privée que les capteurs sans caméra ne soulèvent pas.**',
        items: [
          'Une automatisation d\'occupation uniquement PIR peut éteindre la lumière sur quelqu\'un d\'immobile. Un [article technique de Texas Instruments](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB) (mai 2018, lu le 22 décembre 2026) indique que les capteurs PIR et à ultrasons n\'ont pas la finesse nécessaire pour détecter de petits mouvements comme la frappe au clavier ou la respiration ; TI vend des puces radar, lisez-le donc comme un point de vue de fabricant.',
          'Une automatisation uniquement radar peut enregistrer d\'autres mouvements. Le [guide SONOFF sur les capteurs de présence](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide) (lu le 22 décembre 2026) cite les ventilateurs, rideaux, climatiseurs, lave-linge, animaux, robots aspirateurs et pièces voisines derrière des cloisons fines comme sources possibles de faux déclenchements pour son capteur.',
          'Un capteur de contact indique seulement ouvert ou fermé, pas qui a ouvert la porte ni si quelqu\'un est passé.',
          'S\'appuyer sur un seul capteur revient à hériter de son mode de défaillance dans chaque automatisation construite dessus.',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: 'Construire une automatisation de fusion',
        content:
          '**Dans Home Assistant, la fusion de capteurs se construit généralement comme un capteur binaire modèle qui combine les états de deux capteurs sources ou plus avec une logique ET/OU, que les automatisations en aval traitent ensuite comme un déclencheur unique.**',
        items: [
          'Un capteur modèle de fusion d\'occupation de base peut indiquer « occupé » lorsque le capteur radar est actif ou que le capteur PIR s\'est déclenché dans les dernières minutes. Cette règle de type OU couvre la détection instantanée et le cas de l\'occupant immobile ; le prix est qu\'une fausse lecture radar seule peut garder la pièce occupée.',
          'Pour les notifications de sécurité, exiger qu\'un capteur de contact (porte ouverte) et un événement de détection de personne par caméra (voir le guide des caméras de sécurité IA locales) concordent tend à réduire les fausses alertes. Le prix : une vraie entrée que la caméra ne voit pas n\'est pas signalée par cette règle ; pour tout ce qui touche à la sécurité, alertez donc sur l\'un ou l\'autre signal.',
          'Gardez la logique de fusion dans un seul capteur modèle plutôt que de dupliquer la logique multi-conditions dans plusieurs automatisations séparées. Cela facilite les réglages ultérieurs.',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: 'Modèles de fusion courants',
        content:
          '**Les modèles de fusion les plus courants sont l\'occupation (radar + mouvement), la sécurité (contact + détection par caméra) et l\'environnement (plusieurs capteurs de température ou d\'humidité moyennés pour atténuer le biais d\'emplacement d\'un seul capteur).**',
        items: [
          'Occupation : radar pour la détection de personnes immobiles et PIR pour la réaction instantanée au mouvement, combinés pour que les automatisations d\'éclairage réagissent vite et ne s\'éteignent pas sur quelqu\'un d\'immobile.',
          'Sécurité : capteurs de contact de portes ou fenêtres combinés à la détection de personnes par caméra, de sorte qu\'une notification se déclenche lorsqu\'un événement d\'entrée physique et une confirmation visuelle coïncident. Une règle ET peut supprimer un vrai événement si une entrée le manque.',
          'Environnement : moyenne de plusieurs capteurs de température dans une pièce pour réduire l\'impact d\'un capteur placé dans un courant d\'air ou près d\'une source de chaleur, afin de donner aux automatisations de climatisation une lecture plus représentative.',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: 'Choisir la règle de fusion',
        content:
          '**La règle décide quelle erreur vous acceptez : accepter l\'un ou l\'autre signal (OU) tend à manquer moins de vrais événements mais peut ajouter des fausses alertes, exiger les deux (ET) tend à réduire les fausses alertes mais peut manquer de vrais événements, et un délai ou un temps de maintien règle la vitesse de changement du résultat.**',
        items: [
          'Règle OU : la pièce est occupée quand le radar ou le PIR signale une présence. Elle convient à l\'éclairage, où une détection manquée gêne plus qu\'une lumière qui reste allumée un peu trop longtemps. Un [guide ESP32 mmWave plus PIR](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/) (lu le 22 décembre 2026) note que la fusion OU n\'élimine pas les faux positifs du radar : un rideau ou un ventilateur qui fait signaler une présence au radar allume quand même le capteur fusionné.',
          'Le PIR arme, le radar maintient : le même guide décrit un modèle plus strict où un déclenchement PIR démarre l\'occupation et où le radar la maintient jusqu\'à ce que les deux capteurs soient libres. Son compromis annoncé : le PIR doit voir l\'entrée, sinon la logique ne s\'arme jamais.',
          'Règle ET ou seuil élevé : n\'agir que lorsque les deux concordent tend à réduire les fausses alertes mais peut manquer de vrais événements. La [documentation bayésienne de Home Assistant](https://www.home-assistant.io/integrations/bayesian/) (lu le 22 décembre 2026) dit la même chose de son seuil de probabilité : des valeurs plus élevées réduisent les faux positifs et augmentent les faux négatifs.',
          'Délai d\'extinction par pièce : le guide ESP32 propose comme points de départ 5 à 15 secondes dans un couloir et 30 à 120 secondes dans une chambre, et de garder dans Home Assistant un délai distinct, plus long, avant d\'éteindre la lumière. Dans ESPHome, les [filtres de capteur binaire](https://esphome.io/components/binary_sensor/) comme delayed_off le font sur l\'appareil ; les capteurs binaires modèles de Home Assistant ont delay_off.',
          'Contact de porte comme indice : un [message de la communauté Home Assistant](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327) (22 juillet 2026, lu le 22 décembre 2026) décrit une intégration personnalisée qui considère une porte restée fermée depuis la dernière détection comme un indice que la pièce reste occupée. C\'est la description du projet lui-même ; PromptQuorum ne l\'a pas testé.',
          'Conservez les capteurs bruts comme entités distinctes à côté du capteur fusionné, pour voir quelle entrée a causé un mauvais résultat. Fusionnez sur l\'appareil dans ESPHome quand la règle est simple, ou dans Home Assistant quand elle fait intervenir plusieurs intégrations.',
          'Exemple de produit : le TP-Link Tapo T150 propose un mode hybride qui combine radar et PIR. La [FAQ d\'assistance de TP-Link France](https://www.tp-link.com/fr/support/faq/5066/) (date affichée sur la page : 6 août 2026, lu le 22 décembre 2026) indique que son mécanisme de fusion exige que le capteur PIR et le radar à ondes millimétriques se déclenchent tous les deux pour confirmer la présence, et qu\'il ne peut pas garantir une surveillance continue pendant le sommeil.',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: 'Fusion pondérée et robustesse',
        content:
          '**Quand de simples règles ET/OU ne suffisent pas, le capteur binaire bayésien de Home Assistant pondère les capteurs de façon probabiliste : chaque observation fait monter ou descendre une probabilité, et le capteur s\'active dès qu\'elle dépasse un seuil.**',
        items: [
          'Capteur binaire bayésien : vous définissez un a priori (la probabilité de base), puis vous donnez à chaque observation (un état, une plage numérique ou un template) un prob_given_true et un prob_given_false. Le capteur s\'active lorsque la probabilité obtenue dépasse probability_threshold (0,5 par défaut). Configuration dans l\'interface (pourcentages) ou en YAML (valeurs de 0 à 1).',
          'Choisissez une logique de template fixe quand la règle tient en une phrase (radar OU déclenchement PIR récent). Choisissez le capteur bayésien quand plusieurs signaux imparfaits — radar, PIR, un interrupteur, la présence d\'un téléphone — apportent chacun une preuve partielle. Vous estimez vous-même les probabilités : commencez simple, puis ajustez.',
          'Ajoutez un délai d\'extinction (delay off) au capteur binaire template fusionné pour que de brèves interruptions entre les relevés ne basculent pas une pièce sur « inoccupée ». Les capteurs binaires template prennent en charge delay_on et delay_off en YAML et sous « Options supplémentaires » dans l\'assistant d\'interface.',
          'Traitez volontairement les entrées hors ligne : une entité template est disponible par défaut tant que vous ne configurez pas de template de disponibilité, donc un capteur source hors ligne échoue simplement à son test « on ». Vérifiez la disponibilité des sources dans le template si une entrée manquante ne doit pas être lue comme « aucune activité ».',
          'Pour la fusion environnementale, l\'assistant Min/Max combine deux capteurs ou plus partageant la même unité en moyenne, médiane, minimum ou maximum (assistant d\'interface ou YAML).',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: 'Autres signaux : BLE, détection Wi-Fi et Matter',
        content:
          '**Radar et PIR forment la paire de départ habituelle, et d\'autres signaux peuvent ajouter des indices : suivi d\'appareils Bluetooth Low Energy (BLE), détection Wi-Fi, capteurs à ultrasons et capteurs d\'occupation Matter, chacun avec ses limites.**',
        items: [
          'BLE : l\'[intégration communautaire Bermuda](https://github.com/agittins/bermuda) (lu le 22 décembre 2026) suit des appareils Bluetooth par pièce grâce aux proxys Bluetooth ESPHome, et son README indique que la localisation d\'appareils par zone fonctionne raisonnablement bien. Elle voit un appareil porté, pas une personne ; elle sert donc d\'indice supplémentaire, pas de signal de présence unique.',
          'Détection Wi-Fi : l\'[IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/) est indiquée comme norme active pour la détection WLAN, approuvée le 28 mai 2025 et publiée le 26 septembre 2025 (page IEEE SA, lu le 22 décembre 2026). Une norme publiée ne signifie pas des produits à fusionner dès aujourd\'hui, et cet article ne couvre pas d\'intégration Home Assistant pour elle.',
          'Matter : le [cluster Matter « Occupancy Sensing »](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml) (modèle de données révision 4, lu le 22 décembre 2026) définit les types de capteur PIR, ultrasons, PIR et ultrasons combinés, et contact physique, avec des attributs de délai pour le passage d\'occupé à inoccupé. Un capteur d\'occupation Matter ne rapporte qu\'une valeur ; vérifiez ce que le fabricant documente sur sa combinaison.',
          'Les caméras et microphones peuvent ajouter des indices, mais ils captent des images ou du son. Utilisez-les en dernier et seulement quand un signal sans caméra ne suffit pas (voir le guide des caméras de sécurité IA locales).',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites, sécurité et vie privée',
        content:
          '**La fusion combine des indices ; elle ne corrige pas des entrées erronées, et les données de présence décrivent des personnes chez elles : traitez avec soin l\'emplacement, l\'usage pour la sécurité et le stockage.**',
        items: [
          'Erreurs communes : un [article de ZimaSpace](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection) (14 août 2026, lu le 22 décembre 2026) note que la fusion ne peut pas corriger des erreurs corrélées, comme une pièce mal attribuée ou une panne réseau qui retarde toutes les entrées. Corrigez d\'abord l\'emplacement : le guide SONOFF suggère de garder plusieurs capteurs de présence à au moins 1,5 m l\'un de l\'autre et non face à face.',
          'Animaux : la FAQ TP-Link citée plus haut indique que le mouvement d\'un animal peut déclencher à la fois le PIR et le radar du Tapo T150 ; une règle ET ne supprime donc pas les déclenchements dus aux animaux (lecture de PromptQuorum). Testez l\'installation avec les animaux dans la pièce.',
          'Pas un dispositif de sécurité : PromptQuorum ne recommande pas un capteur de présence fusionné comme seule entrée pour des alarmes, le chauffage ou d\'autres fonctions de sécurité. C\'est une précaution, pas un avis juridique ou électrique.',
          'Vie privée : le [wiki Seeed Studio](https://wiki.seeedstudio.com/mmwave_radar_Intro/) (lu le 22 décembre 2026) indique que le radar mmWave ne capture pas d\'images identifiables. L\'historique d\'occupation peut cependant montrer quand des personnes sont chez elles, et le radar LD2450 fournit des positions X/Y selon la [documentation ESPHome](https://esphome.io/components/sensor/ld2450/). Gardez ces données en local si possible. Ce n\'est pas un avis juridique.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Ai-je besoin de matériel spécial pour la fusion de capteurs ?', a: 'Non — c\'est un modèle de logique d\'automatisation construit avec des capteurs modèles Home Assistant standard et des déclencheurs multi-conditions, combinant les capteurs que vous possédez déjà.' },
          { q: 'Quel est l\'exemple de fusion de capteurs le plus simple pour commencer ?', a: 'Combiner un capteur de présence radar avec un capteur de mouvement PIR pour l\'occupation est un point de départ courant, car cela répond à la limite du PIR qui manque une personne immobile. Le Tapo T150 de TP-Link propose un mode hybride radar plus PIR comme exemple prêt à l\'emploi.' },
          { q: 'La fusion de capteurs ajoute-t-elle une complexité d\'automatisation notable ?', a: 'Un peu : vous écrivez un capteur modèle avec une logique combinée au lieu de pointer une automatisation directement vers un seul capteur. Pour les automatisations importantes, comme les notifications de sécurité, cela peut réduire les déclenchements erronés, mais la règle choisie décide quelle erreur diminue.' },
          { q: 'Puis-je fusionner le raisonnement d\'un LLM local avec des données de capteurs ?', a: 'Oui — une fois que les données de capteurs fusionnées sont exposées comme une entité Home Assistant standard, une automatisation LLM (voir le guide des automatisations IA) peut raisonner dessus de la même manière que sur tout autre capteur, en ajoutant potentiellement une logique contextuelle supplémentaire.' },
          { q: 'Est-ce la même chose qu\'un jumeau numérique domestique ?', a: 'Lié mais plus étroit — la fusion de capteurs combine quelques capteurs pour une décision d\'automatisation spécifique. Un jumeau numérique (voir ce guide) est un modèle plus large et continu de l\'état de toute la maison dont de nombreuses automatisations pourraient tirer parti.' },
          { q: 'Quand utiliser le capteur bayésien plutôt qu\'un capteur template ?', a: 'Utilisez un capteur template quand une règle ET/OU simple suffit. Utilisez le capteur binaire bayésien quand plusieurs signaux imparfaits apportent chacun une preuve partielle et que vous voulez les pondérer selon leur fiabilité — il exige un a priori et des probabilités par observation que vous estimez vous-même.' },
          { q: 'Que se passe-t-il pour un capteur fusionné quand une entrée passe hors ligne ?', a: 'Par défaut, un capteur template reste disponible et une entrée hors ligne ne remplit simplement pas sa condition : le résultat fusionné peut donc être faux sans avertissement. Ajoutez un template de disponibilité ou vérifiez les états d\'entrée si le résultat ne doit pas être cru lorsqu\'une entrée manque.' },
          { q: 'La fusion de capteurs fonctionne-t-elle avec des animaux ?', a: 'Pas automatiquement. La FAQ d\'assistance de TP-Link pour le Tapo T150 indique que le mouvement d\'un animal peut déclencher à la fois son PIR et son radar ; exiger les deux ne supprime donc pas ces déclenchements (lecture de PromptQuorum). Testez avec les animaux dans la pièce et réglez emplacement, sensibilité et délai d\'extinction.' },
          { q: 'Comment fonctionne la fusion de capteurs de sécurité, et peut-elle déclencher une alarme ?', a: 'La fusion de capteurs de sécurité combine généralement un contact de porte avec le mouvement, le radar ou la détection de personnes par caméra, afin qu\'une notification se déclenche lorsqu\'ils concordent. Exiger l\'accord peut manquer une vraie entrée que la caméra ne voit pas : pour tout ce qui touche à la sécurité, alertez donc sur l\'un ou l\'autre signal. PromptQuorum ne recommande pas un capteur fusionné comme seule entrée pour des alarmes, le chauffage ou d\'autres fonctions de sécurité ; c\'est une précaution, pas un avis juridique ou électrique.' },
          { q: 'Quels signaux supplémentaires ajouter au radar et au PIR ?', a: 'Les contacts de porte, capteurs de luminosité, le suivi d\'appareils BLE (par exemple l\'intégration Bermuda) et les capteurs d\'occupation Matter peuvent ajouter des indices. La détection Wi-Fi dispose d\'une norme publiée (IEEE 802.11bf-2025), mais cet article ne couvre pas d\'intégration Home Assistant pour elle.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Détection de présence radar : occupation de pièce sans caméra](/fr/smart-home/radar-presence-sensing-no-camera) — le capteur le plus souvent fusionné avec la détection de mouvement',
          '[Jumeau numérique domestique expliqué](/fr/smart-home/home-digital-twin-explained) — le modèle plus large de l\'état de toute la maison',
          '[Automatisations domestiques plus intelligentes avec un LLM local](/fr/smart-home/ai-automations-local-llm) — raisonner sur des données de capteurs fusionnées',
          '[Caméras de sécurité IA locales avec Frigate](/fr/smart-home/local-ai-security-camera) — le côté caméra de la fusion axée sécurité',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Fusion de capteurs : radar et PIR en domotique (2026)',
      description:
        'Fusion de capteurs en domotique : comment les règles radar, PIR et contact de porte échangent fausses alertes et événements manqués, et leurs limites.',
      url: 'https://www.promptquorum.com/fr/smart-home/sensor-fusion-smart-home',
      inLanguage: 'fr',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: 'Fusion de capteurs' },
        { '@type': 'Thing', name: 'Fiabilité de l\'automatisation domestique' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: [
        { '@type': 'Question', name: 'Ai-je besoin de matériel spécial pour la fusion de capteurs ?', acceptedAnswer: { '@type': 'Answer', text: 'Non — c\'est un modèle de logique d\'automatisation construit avec des capteurs modèles Home Assistant standard et des déclencheurs multi-conditions, combinant les capteurs que vous possédez déjà.' } },
        { '@type': 'Question', name: 'Quel est l\'exemple de fusion de capteurs le plus simple pour commencer ?', acceptedAnswer: { '@type': 'Answer', text: 'Combiner un capteur de présence radar avec un capteur de mouvement PIR pour l\'occupation est un point de départ courant, car cela répond à la limite du PIR qui manque une personne immobile. Le Tapo T150 de TP-Link propose un mode hybride radar plus PIR comme exemple prêt à l\'emploi.' } },
        { '@type': 'Question', name: 'La fusion de capteurs ajoute-t-elle une complexité d\'automatisation notable ?', acceptedAnswer: { '@type': 'Answer', text: 'Un peu : vous écrivez un capteur modèle avec une logique combinée au lieu de pointer une automatisation directement vers un seul capteur. Pour les automatisations importantes, comme les notifications de sécurité, cela peut réduire les déclenchements erronés, mais la règle choisie décide quelle erreur diminue.' } },
        { '@type': 'Question', name: 'Puis-je fusionner le raisonnement d\'un LLM local avec des données de capteurs ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui — une fois que les données de capteurs fusionnées sont exposées comme une entité Home Assistant standard, une automatisation LLM (voir le guide des automatisations IA) peut raisonner dessus de la même manière que sur tout autre capteur, en ajoutant potentiellement une logique contextuelle supplémentaire.' } },
        { '@type': 'Question', name: 'Est-ce la même chose qu\'un jumeau numérique domestique ?', acceptedAnswer: { '@type': 'Answer', text: 'Lié mais plus étroit — la fusion de capteurs combine quelques capteurs pour une décision d\'automatisation spécifique. Un jumeau numérique (voir ce guide) est un modèle plus large et continu de l\'état de toute la maison dont de nombreuses automatisations pourraient tirer parti.' } },
        { '@type': 'Question', name: 'Quand utiliser le capteur bayésien plutôt qu\'un capteur template ?', acceptedAnswer: { '@type': 'Answer', text: 'Utilisez un capteur template quand une règle ET/OU simple suffit. Utilisez le capteur binaire bayésien quand plusieurs signaux imparfaits apportent chacun une preuve partielle et que vous voulez les pondérer selon leur fiabilité — il exige un a priori et des probabilités par observation que vous estimez vous-même.' } },
        { '@type': 'Question', name: 'Que se passe-t-il pour un capteur fusionné quand une entrée passe hors ligne ?', acceptedAnswer: { '@type': 'Answer', text: 'Par défaut, un capteur template reste disponible et une entrée hors ligne ne remplit simplement pas sa condition : le résultat fusionné peut donc être faux sans avertissement. Ajoutez un template de disponibilité ou vérifiez les états d\'entrée si le résultat ne doit pas être cru lorsqu\'une entrée manque.' } },
        { '@type': 'Question', name: 'La fusion de capteurs fonctionne-t-elle avec des animaux ?', acceptedAnswer: { '@type': 'Answer', text: 'Pas automatiquement. La FAQ d\'assistance de TP-Link pour le Tapo T150 indique que le mouvement d\'un animal peut déclencher à la fois son PIR et son radar ; exiger les deux ne supprime donc pas ces déclenchements (lecture de PromptQuorum). Testez avec les animaux dans la pièce et réglez emplacement, sensibilité et délai d\'extinction.' } },
        { '@type': 'Question', name: 'Comment fonctionne la fusion de capteurs de sécurité, et peut-elle déclencher une alarme ?', acceptedAnswer: { '@type': 'Answer', text: 'La fusion de capteurs de sécurité combine généralement un contact de porte avec le mouvement, le radar ou la détection de personnes par caméra, afin qu\'une notification se déclenche lorsqu\'ils concordent. Exiger l\'accord peut manquer une vraie entrée que la caméra ne voit pas : pour tout ce qui touche à la sécurité, alertez donc sur l\'un ou l\'autre signal. PromptQuorum ne recommande pas un capteur fusionné comme seule entrée pour des alarmes, le chauffage ou d\'autres fonctions de sécurité ; c\'est une précaution, pas un avis juridique ou électrique.' } },
        { '@type': 'Question', name: 'Quels signaux supplémentaires ajouter au radar et au PIR ?', acceptedAnswer: { '@type': 'Answer', text: 'Les contacts de porte, capteurs de luminosité, le suivi d\'appareils BLE (par exemple l\'intégration Bermuda) et les capteurs d\'occupation Matter peuvent ajouter des indices. La détection Wi-Fi dispose d\'une norme publiée (IEEE 802.11bf-2025), mais cet article ne couvre pas d\'intégration Home Assistant pour elle.' } },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-ja.webp',
    title: 'センサーフュージョン：レーダーとPIRの組み合わせ（2026年）',
    seoTitle: 'センサーフュージョン：レーダーとPIRの組み合わせ（2026年）',
    intro:
      'センサーフュージョン（センサフュージョンとも表記されます）とは、モーション、レーダー、接点、カメラ、音声など複数のセンサータイプを組み合わせて1つの自動化判断にすることで、単一のセンサーだけをトリガーにする方法とは異なります。どのルールを選ぶかによって、誤検知か検知漏れのどちらかを減らせることがありますが、通常はもう一方が増えるという代償があります。この記事では、レーダーとモーションを組み合わせた在室検知を例に、このパターンの考え方、Home Assistantでの構築方法、役に立たなくなる場面を解説します。',
    metaDescription:
      'スマートホームのセンサーフュージョン：レーダー、PIR、ドア接点のルールが誤検知と検知漏れをどう入れ替えるか、そしてフュージョンが役に立たなくなる場面を解説します。',
    twitterDescription:
      'センサーの一致を求めると誤検知は減りやすい一方、本物のイベントを逃すことがあります。どちらかの信号で動作させると逆になります。ルールの選び方を解説します。',
    readTime: '読了時間6分',
    educationalLevel: 'Intermediate',
    audience: '誤検知を減らす自動化を構築したいHome Assistantユーザー',
    primaryTerm: 'センサーフュージョン ホームオートメーション',
    targetKeywords: [
      'センサーフュージョン ホームオートメーション',
      'センサー 組み合わせ スマートホーム 精度',
      '誤検知 削減 home assistant',
      'マルチセンサー 自動化ロジック',
      'レーダー モーションセンサー 組み合わせ',
    ],
    leadAnswerBlock:
      '**センサーフュージョンは複数のセンサータイプを1つの自動化判断にまとめる手法で、たとえばPIRセンサーが静かになってもレーダーが在室を検知している間は部屋を「在室」のままにします。一致を求めると誤検知は減りやすい一方で本物のイベントを逃すことがあり、どちらかの信号で動作させると逆になります。**',
    quickAnswerTop: {
      ja: {
        question: '複数のセンサーを組み合わせるとホームオートメーションの精度はどう向上しますか?',
        answer:
          'センサーの種類ごとに間違い方が異なります。PIRモーションセンサーはじっと座っている人を見逃すことがあり、レーダーは扇風機やペットなど他の動きに反応することがあり、接点センサーは開閉の状態しか分かりません。センサーフュージョンはそれらを組み合わせるルールであり、そのルールがどちらの誤りを選ぶかを決めます。一致を求めると誤検知は減りやすい一方で本物のイベントを逃すことがあり、どちらかの信号で動作させると逆になります。Home Assistantのベイジアンセンサーのドキュメントも、しきい値について同じトレードオフを述べています。値を高くすると偽陽性が減り、偽陰性が増えます。',
        bullets: [
          '各センサータイプは単独で使うと固有の失敗パターンがあります',
          '一致を求めると誤検知は減りやすい一方、本物のイベントを逃すことがあります',
          'どちらかの信号で動作させると逆になり、見逃しは減りますが誤検知は増えます',
          'Home Assistantの標準的なテンプレートセンサーやマルチ条件トリガーで構築します',
        ],
      },
    },
    toc: [
      { label: '要約', anchor: 'tldr' },
      { label: '単一センサーでは不十分な理由', anchor: 'why-one-sensor-fails' },
      { label: 'フュージョン自動化の構築', anchor: 'building-fusion' },
      { label: '一般的なフュージョンパターン', anchor: 'common-patterns' },
      { label: 'フュージョンルールの選び方', anchor: 'fusion-rules' },
      { label: '重み付けフュージョンと堅牢性', anchor: 'weighted-fusion' },
      { label: 'その他の信号：BLE、Wi-Fiセンシング、Matter', anchor: 'more-signals' },
      { label: '限界、安全性、プライバシー', anchor: 'limits' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'センサーフュージョンは複数のセンサータイプ（レーダー、モーション、接点、カメラ）を1つの自動化判断にまとめる手法で、選んだルールによって減るのが誤検知か検知漏れかが決まります。' },
      { type: 'plain-terms', content: '1つのセンサーは、そのセンサー特有の間違い方をします。モーションセンサーはじっと座っている人を見逃すことがあり、ドアセンサーは誰が開けたかを知りません。センサーフュージョンとは、複数のセンサーを確認する自動化を書くことです。一致したときだけ動作させると誤検知は減りやすい一方で本物のイベントを逃すことがあり、どれか1つが反応したら動作させると見逃しは減りますが誤検知は増えることがあります。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        items: [
          '各センサータイプには固有の失敗パターンがあり、フュージョンはそれらを組み合わせますが、なくすわけではありません',
          'フュージョンルールは一方の誤りをもう一方と引き換えにします。一致を求めると誤検知は減りやすい一方で本物のイベントを逃すことがあり、どちらかの信号で動作させると逆になります',
          '特別なハードウェアではなく、標準的なHome Assistantの自動化条件（マルチ条件トリガーやテンプレートセンサー）で構築します',
          '一般的なパターン：在室検知にはレーダーとPIRを組み合わせ、短い途切れで部屋が不在に切り替わらないようオフ遅延を付けます',
          '不完全な信号が複数ある場合、ベイジアン・バイナリセンサーは固定のAND/OR規則ではなく、各信号を信頼性で重み付けします',
          'BLE、Wi-Fiセンシング（IEEE 802.11bf）、Matterの在室センサーなどの追加信号は手がかりを増やせますが、それぞれ限界があります',
          'フュージョンは設置位置の不備、ペット、すべての入力に共通する誤りを直せません。在室の履歴は在宅の時間帯を示す可能性があるため、保存場所を確認してください',
          'モーション検知と最もよく組み合わされるセンサータイプについては、レーダー在室検知ガイドをご覧ください',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: '単一センサーでは不十分な理由',
        content:
          '**センサータイプごとに固有の死角があります。PIRモーションセンサーはじっとしている在室者を見逃すことがあり、レーダーは扇風機やペットなど他の動きに反応することがあり、接点センサーは誰が作動させたかを識別できず、カメラは画像を撮影するため、カメラのないセンサーでは生じないプライバシーの問題が生じます。**',
        items: [
          'PIRのみの在室自動化は、じっと座っている人がいても照明を消すことがあります。[Texas Instrumentsの技術記事](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB)（2018年5月、2026年12月22日に読み取った）は、PIRと超音波センサーにはタイピングや呼吸のような小さな動きを検知する精度がないと報告しています。TIはレーダーチップを販売しているため、メーカー側の見解として読んでください。',
          'レーダーのみの自動化は、他の動きを拾うことがあります。[SONOFFの在室センサーガイド](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide)（2026年12月22日に読み取った）は、扇風機、カーテン、エアコン、洗濯機、ペット、ロボット掃除機、薄い壁越しの隣の部屋を、同社センサーの誤作動の原因になり得るものとして挙げています。',
          '接点センサーが報告するのは開閉の状態だけで、誰がドアを開けたか、誰かが通ったかどうかは分かりません。',
          '単一のセンサーに頼ると、そのセンサー固有の失敗パターンを、それを基にしたすべての自動化に引き継ぐことになります。',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: 'フュージョン自動化の構築',
        content:
          '**Home Assistantでは、センサーフュージョンは通常、2つ以上の元センサーの状態をAND/OR論理で組み合わせるテンプレート・バイナリセンサーとして構築し、後続の自動化はそれを1つのトリガーとして扱います。**',
        items: [
          '基本的な在室フュージョンのテンプレートセンサーは、レーダーセンサーが作動中、またはPIRセンサーが直近数分以内に作動したときに「在室」と報告するようにできます。このOR型のルールは、即時検知とじっと座っている人の両方に対応しますが、レーダーの誤検知だけで部屋が在室のままになることがあるという代償があります。',
          'セキュリティ通知では、接点センサー（ドアが開いた）とカメラによる人物検知イベント（ローカルAIセキュリティカメラのガイドを参照）の一致を求めると、誤検知は減りやすくなります。代償として、カメラが捉えなかった実際の侵入はこのルールでは通知されないため、安全に関わる用途ではどちらかの信号で通知してください。',
          'フュージョンのロジックは、複数の自動化にマルチ条件ロジックを重複して書くのではなく、1つのテンプレートセンサーにまとめてください。後で調整しやすくなります。',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: '一般的なフュージョンパターン',
        content:
          '**最も一般的なフュージョンパターンは、在室（レーダー＋モーション）、セキュリティ（接点＋カメラ検知）、環境（複数の温度・湿度センサーの平均で、1つのセンサーの設置位置による偏りをならす）です。**',
        items: [
          '在室：静止した人の検知にはレーダー、モーションへの即時応答にはPIRを使い、組み合わせることで、照明の自動化が素早く反応し、じっと座っている人がいても消灯しにくくなります。',
          'セキュリティ：ドア・窓の接点センサーとカメラによる人物検知を組み合わせ、物理的な侵入イベントと映像による確認が一致したときに通知します。入力の1つがイベントを見逃した場合、AND規則では本物のイベントが抑えられることがあります。',
          '環境：部屋にある複数の温度センサーの平均を取り、隙間風の当たる場所や熱源の近くに置かれた1つのセンサーの影響を減らし、空調の自動化により代表的な測定値を与えます。',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: 'フュージョンルールの選び方',
        content:
          '**ルールによって、どちらの誤りを受け入れるかが決まります。どちらかの信号で動作させる（OR）と本物のイベントの見逃しは減りやすい一方で誤検知が増えることがあり、両方の一致を求める（AND）と誤検知は減りやすい一方で本物のイベントを逃すことがあり、遅延や保持時間は結果が変わる速さを左右します。**',
        items: [
          'ORルール：レーダーまたはPIRが在室を報告したら、部屋を在室とみなします。検知漏れで照明が消えてしまうほうが、照明が少し長く点灯したままになるよりも煩わしい場面に向いています。[ESP32のmmWaveとPIRのガイド](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/)（2026年12月22日に読み取った）は、OR型のフュージョンではレーダーの誤検知はなくならないと指摘しています。カーテンや扇風機でレーダーが在室を報告すれば、融合センサーはそのままオンになります。',
          'PIRが開始し、レーダーが保持する：同じガイドは、PIRの作動で在室を開始し、両方のセンサーが空になるまでレーダーが保持する、より厳格なパターンを紹介しています。ガイドが挙げる代償は、PIRが入室を検知できなければロジックが開始されないことです。',
          'ANDルールまたは高いしきい値：両方が一致したときだけ動作させると誤検知は減りやすい一方で、本物のイベントを逃すことがあります。[Home Assistantのベイジアンのドキュメント](https://www.home-assistant.io/integrations/bayesian/)（2026年12月22日に読み取った）も確率のしきい値について、値を高くすると偽陽性が減り偽陰性が増えると述べています。',
          '部屋ごとのオフ遅延：ESP32のガイドは、出発点として廊下は5〜15秒、寝室は30〜120秒を挙げ、Home Assistant側には照明を消す前に別の、より長い遅延を持たせることを提案しています。ESPHomeではdelayed_offなどの[バイナリセンサーのフィルター](https://esphome.io/components/binary_sensor/)がデバイス上でこれを行い、Home Assistantのテンプレート・バイナリセンサーにはdelay_offがあります。',
          'ドア接点を手がかりにする：[Home Assistantコミュニティの投稿](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327)（2026年7月22日、2026年12月22日に読み取った）は、最後に人を検知してからドアが閉じたままであることを、部屋がまだ在室である手がかりとして扱うカスタム統合を紹介しています。これはプロジェクト自身の説明であり、PromptQuorumは試していません。',
          '生のセンサーは、融合したセンサーの隣に別のエンティティとして残してください。どの入力が誤った結果を招いたかが分かります。ルールが単純ならESPHomeでデバイス上で、複数の統合が関わる場合はHome Assistantで融合します。',
          '製品例：TP-Link Tapo T150は、レーダーとPIRを組み合わせるハイブリッドモードを備えています。[TP-Link Japanのサポートに掲載のFAQ](https://www.tp-link.com/jp/support/faq/5066/)（2026年12月15日付、2026年12月22日に読み取った）によると、同製品のフュージョン機構は在室の確認にPIRセンサーとミリ波レーダーの両方の作動を必要とし、睡眠中の継続的な監視は保証できないとのことです。',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: '重み付けフュージョンと堅牢性',
        content:
          '**単純なAND/OR規則では足りない場合、Home Assistantのベイジアン・バイナリセンサーが確率的にセンサーを重み付けします。各観測が確率を上下させ、しきい値を超えるとセンサーがオンになります。**',
        items: [
          'ベイジアン・バイナリセンサー：事前確率（prior、基準となる確率）を設定し、各観測（状態、数値範囲、テンプレート）にprob_given_trueとprob_given_falseを与えます。得られた確率がprobability_threshold（デフォルト0.5）を超えるとオンになります。UI（パーセント）またはYAML（0〜1の値）で設定できます。',
          'ルールが一文で言える場合（レーダー OR 直近のPIR作動）は固定のテンプレートロジックを選びます。レーダー、PIR、照明スイッチ、スマートフォンの在宅状態など、複数の不完全な信号がそれぞれ部分的な根拠を持つ場合はベイジアンセンサーを選びます。確率は自分で見積もるので、まず単純に始めて調整してください。',
          '融合したテンプレート・バイナリセンサーにオフ遅延（delay off）を追加すると、センサー報告の短い途切れで部屋が「不在」に切り替わるのを防げます。テンプレート・バイナリセンサーはYAMLのdelay_on／delay_off、およびUIヘルパーの「追加オプション」で利用できます。',
          'オフラインの入力は意図的に扱います。可用性（availability）テンプレートを設定しない限りテンプレートエンティティはデフォルトで利用可能なので、オフラインの元センサーは単に「オン」の条件を満たさないだけになります。入力の欠落を「活動なし」と読み取らせたくない場合は、テンプレート内で元センサーの可用性を確認してください。',
          '環境データの融合では、Min/Maxヘルパーが同じ単位の2つ以上のセンサーを平均値、中央値、最小値、最大値にまとめます（UIヘルパーまたはYAML）。',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: 'その他の信号：BLE、Wi-Fiセンシング、Matter',
        content:
          '**レーダーとPIRが通常の出発点であり、Bluetooth Low Energy（BLE）によるデバイス追跡、Wi-Fiセンシング、超音波センサー、Matterの在室センサーなどの追加信号が手がかりを補えますが、それぞれ限界があります。**',
        items: [
          'BLE：コミュニティ製の[Bermuda統合](https://github.com/agittins/bermuda)（2026年12月22日に読み取った）は、ESPHomeのBluetoothプロキシを使ってBluetoothデバイスをエリア単位で追跡し、READMEはエリア単位のデバイス位置特定が「まずまず機能している」と述べています。見ているのは人が持ち歩くデバイスであって人そのものではないため、唯一の在室信号ではなく追加の手がかりとして使うのが適しています。',
          'Wi-Fiセンシング：[IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/)はWLANセンシングの現行規格として掲載され、2025年5月28日に承認、2025年9月26日に発行されました（IEEE SAのページ、2026年12月22日に読み取った）。規格が発行されたことは、今日すぐ融合に使える製品があることを意味せず、この記事ではHome Assistantの対応統合は扱いません。',
          'Matter：[Matterの在室検知クラスター](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml)（データモデル リビジョン4、2026年12月22日に読み取った）は、PIR、超音波、PIRと超音波の併用、物理接触というセンサータイプと、在室から不在に変わるときの遅延属性を定義しています。Matterの在室センサーは1つの値を報告するため、メーカーが組み合わせ方についてどう記載しているか確認してください。',
          'カメラとマイクは手がかりを補えますが、画像や音声を取得します。最後に使い、カメラを使わない信号では足りない場合に限ってください（ローカルAIセキュリティカメラのガイドを参照）。',
        ],
      },
      limits: {
        id: 'limits',
        title: '限界、安全性、プライバシー',
        content:
          '**フュージョンは手がかりを組み合わせるだけで、誤った入力を正すわけではありません。在室データは家にいる人の情報なので、設置位置、安全用途、保存方法は慎重に扱ってください。**',
        items: [
          '共通の誤り：[ZimaSpaceの記事](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection)（2026年8月14日、2026年12月22日に読み取った）は、部屋の割り当て違いや、すべての入力を遅らせるネットワーク障害のような相関した誤りはフュージョンで直せないと指摘しています。まず設置位置を見直してください。SONOFFのガイドは、複数の在室センサーを1.5m以上離し、向かい合わせにしないよう勧めています。',
          'ペット：前述のTP-LinkのFAQは、ペットの動きがTapo T150のPIRとレーダーの両方を作動させ得ると述べているため、ANDルールでもペットによる作動はなくなりません（PromptQuorumの解釈）。ペットが部屋にいる状態で試してください。',
          '安全機器ではありません：PromptQuorumは、融合した在室センサーを警報、暖房、その他の安全機能の唯一の入力として使うことを推奨していません。これは予防的な注意であり、法的・電気的な助言ではありません。',
          'プライバシー：[Seeed Studioのウィキ](https://wiki.seeedstudio.com/ja/mmwave_radar_Intro/)（2026年12月22日に読み取った）は、ミリ波レーダーは個人を識別できる画像を取得しないと述べています。それでも在室の履歴は在宅の時間帯を示す可能性があり、[ESPHomeのドキュメント](https://esphome.io/components/sensor/ld2450/)によればLD2450レーダーはX/Y位置を報告します。可能な限りこれらのデータはローカルに保ってください。これは法的助言ではありません。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'センサーフュージョンには特別なハードウェアが必要ですか?', a: 'いいえ——これは標準的なHome Assistantのテンプレートセンサーとマルチ条件トリガーで構築される自動化ロジックのパターンであり、すでに持っているセンサーを組み合わせるだけです。' },
          { q: '最も簡単なセンサーフュージョンの例は何ですか？', a: 'レーダー在室センサーとPIRモーションセンサーを組み合わせた在室検知が一般的な出発点で、PIRがじっとしている人を見逃すという弱点に対処できます。日本では、TP-LinkのTapo T150がレーダーとPIRのハイブリッドモードを備えた製品例で、同社の日本向けサポート情報に仕組みと制約が記載されています。' },
          { q: 'センサーフュージョンは自動化の複雑さを目に見えて増やしますか？', a: '多少は増えます。自動化を1つのセンサーに直接向けるのではなく、組み合わせたロジックを持つテンプレートセンサーを書くことになります。セキュリティ通知のような重要な自動化では誤動作を減らせることがありますが、選んだルールによって減る誤りの種類が決まります。' },
          { q: 'ローカルLLMの推論とセンサーデータを融合できますか?', a: 'はい——融合されたセンサーデータが標準的なHome Assistantエンティティとして公開されれば、LLM自動化(AI自動化ガイドを参照)は他のセンサーと同じようにそれを推論に利用でき、さらに文脈を考慮したロジックを追加できる可能性があります。' },
          { q: 'これはホームデジタルツインと同じものですか?', a: '関連はしていますが、より狭い概念です——センサーフュージョンは1つの具体的な自動化判断のためにいくつかのセンサーを組み合わせます。デジタルツイン(該当ガイドを参照)は、多くの自動化が利用できる、家全体の状態に関するより広範で継続的なモデルです。' },
          { q: 'テンプレートセンサーではなくベイジアンセンサーを使うのはどんなときですか？', a: '単純なAND/OR規則でロジックを表せるならテンプレートセンサーを使います。複数の不完全な信号がそれぞれ部分的な根拠を持ち、信頼性で重み付けしたい場合はベイジアン・バイナリセンサーを使います。事前確率と各観測の確率が必要で、これらは自分で見積もります。' },
          { q: '入力センサーの1つがオフラインになると、融合センサーはどうなりますか？', a: 'デフォルトではテンプレートセンサーは利用可能のままで、オフラインの入力は条件を満たさないだけなので、警告なしに融合結果が誤る可能性があります。入力が欠けている間は結果を信頼できない場合、可用性テンプレートを追加するか入力の状態を確認してください。' },
          { q: 'センサーフュージョンはペットがいても使えますか？', a: '自動では対応できません。Tapo T150に関するTP-Linkのサポート情報は、ペットの動きがPIRとレーダーの両方を作動させ得ると述べているため、両方の一致を求めてもペットによる作動はなくなりません（PromptQuorumの解釈）。ペットが部屋にいる状態で試し、設置位置、感度、オフ遅延を調整してください。' },
          { q: 'セキュリティ向けのセンサーフュージョンはどう動作し、警報を作動させられますか？', a: 'セキュリティ向けのセンサーフュージョンは、ドア接点とモーション、レーダー、カメラによる人物検知を組み合わせ、一致したときに通知するのが一般的です。一致を求めると、カメラが捉えなかった実際の侵入を逃すことがあるため、安全に関わる用途ではどちらかの信号で通知してください。PromptQuorumは、融合したセンサーを警報、暖房、その他の安全機能の唯一の入力として使うことを推奨していません。これは予防的な注意であり、法的・電気的な助言ではありません。' },
          { q: 'レーダーとPIRのほかに、どんな信号を追加できますか？', a: 'ドア接点、照度センサー、BLEによるデバイス追跡（たとえばBermuda統合）、Matterの在室センサーが手がかりを補えます。Wi-Fiセンシングには発行済みの規格（IEEE 802.11bf-2025）がありますが、この記事ではHome Assistantの対応統合は扱いません。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[レーダー在室検知:カメラなしで部屋の在室状況を把握する](/ja/smart-home/radar-presence-sensing-no-camera) — モーション検知と最もよく組み合わされるセンサー',
          '[ホームデジタルツインを解説](/ja/smart-home/home-digital-twin-explained) — より広範な家全体の状態モデル',
          '[ローカルLLMでより賢いホームオートメーションを実現](/ja/smart-home/ai-automations-local-llm) — 融合されたセンサーデータを使った推論',
          '[Frigateを使ったローカルAIセキュリティカメラ](/ja/smart-home/local-ai-security-camera) — セキュリティ重視のフュージョンにおけるカメラ側',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'センサーフュージョン：レーダーとPIRの組み合わせ（2026年）',
      description:
        'スマートホームのセンサーフュージョン：レーダー、PIR、ドア接点のルールが誤検知と検知漏れをどう入れ替えるか、そしてフュージョンが役に立たなくなる場面を解説します。',
      url: 'https://www.promptquorum.com/ja/smart-home/sensor-fusion-smart-home',
      inLanguage: 'ja',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: 'センサーフュージョン' },
        { '@type': 'Thing', name: 'ホームオートメーションの信頼性' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ja',
      mainEntity: [
        { '@type': 'Question', name: 'センサーフュージョンには特別なハードウェアが必要ですか?', acceptedAnswer: { '@type': 'Answer', text: 'いいえ——これは標準的なHome Assistantのテンプレートセンサーとマルチ条件トリガーで構築される自動化ロジックのパターンであり、すでに持っているセンサーを組み合わせるだけです。' } },
        { '@type': 'Question', name: '最も簡単なセンサーフュージョンの例は何ですか？', acceptedAnswer: { '@type': 'Answer', text: 'レーダー在室センサーとPIRモーションセンサーを組み合わせた在室検知が一般的な出発点で、PIRがじっとしている人を見逃すという弱点に対処できます。日本では、TP-LinkのTapo T150がレーダーとPIRのハイブリッドモードを備えた製品例で、同社の日本向けサポート情報に仕組みと制約が記載されています。' } },
        { '@type': 'Question', name: 'センサーフュージョンは自動化の複雑さを目に見えて増やしますか？', acceptedAnswer: { '@type': 'Answer', text: '多少は増えます。自動化を1つのセンサーに直接向けるのではなく、組み合わせたロジックを持つテンプレートセンサーを書くことになります。セキュリティ通知のような重要な自動化では誤動作を減らせることがありますが、選んだルールによって減る誤りの種類が決まります。' } },
        { '@type': 'Question', name: 'ローカルLLMの推論とセンサーデータを融合できますか?', acceptedAnswer: { '@type': 'Answer', text: 'はい——融合されたセンサーデータが標準的なHome Assistantエンティティとして公開されれば、LLM自動化(AI自動化ガイドを参照)は他のセンサーと同じようにそれを推論に利用でき、さらに文脈を考慮したロジックを追加できる可能性があります。' } },
        { '@type': 'Question', name: 'これはホームデジタルツインと同じものですか?', acceptedAnswer: { '@type': 'Answer', text: '関連はしていますが、より狭い概念です——センサーフュージョンは1つの具体的な自動化判断のためにいくつかのセンサーを組み合わせます。デジタルツイン(該当ガイドを参照)は、多くの自動化が利用できる、家全体の状態に関するより広範で継続的なモデルです。' } },
        { '@type': 'Question', name: 'テンプレートセンサーではなくベイジアンセンサーを使うのはどんなときですか？', acceptedAnswer: { '@type': 'Answer', text: '単純なAND/OR規則でロジックを表せるならテンプレートセンサーを使います。複数の不完全な信号がそれぞれ部分的な根拠を持ち、信頼性で重み付けしたい場合はベイジアン・バイナリセンサーを使います。事前確率と各観測の確率が必要で、これらは自分で見積もります。' } },
        { '@type': 'Question', name: '入力センサーの1つがオフラインになると、融合センサーはどうなりますか？', acceptedAnswer: { '@type': 'Answer', text: 'デフォルトではテンプレートセンサーは利用可能のままで、オフラインの入力は条件を満たさないだけなので、警告なしに融合結果が誤る可能性があります。入力が欠けている間は結果を信頼できない場合、可用性テンプレートを追加するか入力の状態を確認してください。' } },
        { '@type': 'Question', name: 'センサーフュージョンはペットがいても使えますか？', acceptedAnswer: { '@type': 'Answer', text: '自動では対応できません。Tapo T150に関するTP-Linkのサポート情報は、ペットの動きがPIRとレーダーの両方を作動させ得ると述べているため、両方の一致を求めてもペットによる作動はなくなりません（PromptQuorumの解釈）。ペットが部屋にいる状態で試し、設置位置、感度、オフ遅延を調整してください。' } },
        { '@type': 'Question', name: 'セキュリティ向けのセンサーフュージョンはどう動作し、警報を作動させられますか？', acceptedAnswer: { '@type': 'Answer', text: 'セキュリティ向けのセンサーフュージョンは、ドア接点とモーション、レーダー、カメラによる人物検知を組み合わせ、一致したときに通知するのが一般的です。一致を求めると、カメラが捉えなかった実際の侵入を逃すことがあるため、安全に関わる用途ではどちらかの信号で通知してください。PromptQuorumは、融合したセンサーを警報、暖房、その他の安全機能の唯一の入力として使うことを推奨していません。これは予防的な注意であり、法的・電気的な助言ではありません。' } },
        { '@type': 'Question', name: 'レーダーとPIRのほかに、どんな信号を追加できますか？', acceptedAnswer: { '@type': 'Answer', text: 'ドア接点、照度センサー、BLEによるデバイス追跡（たとえばBermuda統合）、Matterの在室センサーが手がかりを補えます。Wi-Fiセンシングには発行済みの規格（IEEE 802.11bf-2025）がありますが、この記事ではHome Assistantの対応統合は扱いません。' } },
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-zh.webp',
    title: '智能家居中的传感器融合：雷达与PIR（2026年）',
    seoTitle: '智能家居中的传感器融合：雷达与PIR（2026年）',
    intro:
      '传感器融合是指把多种传感器类型（运动、雷达、接触、摄像头、音频）组合成一个自动化判断，而不是只依赖单一传感器触发。根据所选规则，它可以减少误报或漏报，但通常要以另一方为代价。本文以雷达加运动的在室检测为贯穿示例，介绍这种模式、在Home Assistant中的搭建方法，以及它在哪些情况下不再有帮助。',
    metaDescription:
      '智能家居中的传感器融合：雷达、PIR与门磁规则如何在误报与漏报之间取舍，以及融合在哪些情况下不再有帮助，并说明如何选择规则、设置关闭延迟，以及哪些情况需要谨慎。',
    twitterDescription: '要求传感器一致往往能减少误报，但可能漏掉真实事件；任一信号即触发则相反。如何选择融合规则。',
    readTime: '阅读需6分钟',
    educationalLevel: 'Intermediate',
    audience: '希望构建能减少误触发的自动化的Home Assistant用户',
    primaryTerm: '传感器融合 家庭自动化',
    targetKeywords: ['传感器融合 家庭自动化', '组合传感器 智能家居 准确性', '减少误报 home assistant', '多传感器 自动化逻辑', '雷达和运动传感器组合'],
    leadAnswerBlock:
      '**传感器融合把多种传感器类型组合成一个自动化判断，例如在PIR传感器安静之后，只要雷达仍检测到有人，就保持房间为“有人”。要求一致往往能减少误报，但可能漏掉真实事件；任一信号即触发则相反。**',
    quickAnswerTop: {
      zh: {
        question: '组合多个传感器如何提升家庭自动化的准确性？',
        answer:
          '每种传感器都有自己的出错方式：PIR运动传感器可能漏掉静坐不动的人，雷达可能对风扇或宠物等其他运动作出反应，接触传感器只知道开或关。传感器融合就是把它们组合起来的规则，而这条规则决定你拿哪种错误去换另一种。要求一致往往能减少误报，但可能漏掉真实事件；任一信号即触发则相反。Home Assistant的贝叶斯文档对其阈值描述了同样的取舍：较高的值会减少假阳性并增加假阴性。',
        bullets: [
          '每种传感器类型单独使用时都有自己的失效模式',
          '要求一致往往能减少误报，但可能漏掉真实事件',
          '任一信号即触发则相反：漏报更少，误报更多',
          '使用Home Assistant标准的模板传感器或多条件触发器搭建',
        ],
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: '为什么单一传感器不够', anchor: 'why-one-sensor-fails' },
      { label: '构建融合自动化', anchor: 'building-fusion' },
      { label: '常见融合模式', anchor: 'common-patterns' },
      { label: '选择融合规则', anchor: 'fusion-rules' },
      { label: '加权融合与稳健性', anchor: 'weighted-fusion' },
      { label: '更多信号：BLE、Wi-Fi感知与Matter', anchor: 'more-signals' },
      { label: '局限、安全与隐私', anchor: 'limits' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '传感器融合把多种传感器类型（雷达、运动、接触、摄像头）组合成一个自动化判断，所选规则决定减少的是误报还是漏报。' },
      { type: 'plain-terms', content: '一个传感器可能以自己的方式出错：运动传感器可能漏掉静坐的人，门传感器不知道是谁开的门。传感器融合就是编写一个检查多个传感器的自动化。如果只在它们一致时才行动，往往误报更少，但可能漏掉真实事件；如果任一触发就行动，漏报更少，但误报可能更多。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        items: [
          '每种传感器类型都有自己的失效模式；融合是把它们组合起来，而不是消除它们',
          '融合规则是用一种错误去换另一种：要求一致往往能减少误报但可能漏掉真实事件，任一信号即触发则相反',
          '使用标准的Home Assistant自动化条件（多条件触发器或模板传感器）构建，不需要特殊硬件',
          '常见模式：在室检测使用雷达加PIR，并设置关闭延迟，避免短暂中断让房间被判为无人',
          '面对多个不完美的信号，贝叶斯二元传感器会按可靠性为每个信号加权，而不是使用固定的AND/OR规则',
          'BLE、Wi-Fi感知（IEEE 802.11bf）或Matter在室传感器等额外信号可以补充线索，但各有局限',
          '融合无法修复安装位置不当、宠物干扰或所有输入共有的错误；在室历史记录可能显示家中何时有人，请确认它存放在哪里',
          '关于最常与运动检测组合使用的传感器类型，请参阅雷达在室检测指南',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: '为什么单一传感器不够',
        content:
          '**每种传感器类型都有特定盲区：PIR运动传感器可能漏掉静止的住户，雷达可能对风扇或宠物等其他运动作出反应，接触传感器无法识别是谁触发了它，而摄像头会采集图像，带来无摄像头传感器不会带来的隐私问题。**',
        items: [
          '只用PIR的在室自动化可能在有人静坐时关灯。一篇[德州仪器技术文章](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB)（2018年5月，于2026年12月22日读取）指出，PIR和超声波传感器缺乏检测打字或呼吸等细微动作的保真度；德州仪器销售雷达芯片，因此请将其视为厂商观点。',
          '只用雷达的自动化可能记录到其他运动。[SONOFF在室传感器指南](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide)（于2026年12月22日读取）把风扇、窗帘、空调、洗衣机、宠物、扫地机器人以及薄墙后的相邻房间列为其传感器可能的误触发来源。',
          '接触传感器只报告开或关，不会告诉你是谁开的门，也不知道是否有人经过。',
          '依赖单一传感器，意味着在基于它构建的每个自动化中都继承了它的失效模式。',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: '构建融合自动化',
        content:
          '**在Home Assistant中，传感器融合通常构建为一个模板二元传感器，用AND/OR逻辑组合两个或更多源传感器的状态，后续自动化再把它当作单一触发器。**',
        items: [
          '一个基础的在室融合模板传感器，可以在雷达传感器处于活动状态，或PIR传感器在最近几分钟内触发过时，报告“有人”。这条OR式规则兼顾即时检测和静坐的情况；代价是仅凭一次错误的雷达读数就可能让房间一直显示有人。',
          '对于安全通知，要求接触传感器（门被打开）与基于摄像头的人员检测事件（参见本地AI安防摄像头指南）一致，往往能减少误报。代价是摄像头没拍到的真实进入不会被这条规则报告，因此涉及安全的场景请在任一信号出现时就提醒。',
          '把融合逻辑放在一个模板传感器里，而不是在多个独立自动化中重复多条件逻辑。这样以后更容易调整。',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: '常见融合模式',
        content: '**最常见的融合模式是在室（雷达+运动）、安全（接触+摄像头检测）和环境（多个温度或湿度传感器取平均，以平滑单个传感器的位置偏差）。**',
        items: [
          '在室：雷达用于检测静止的人，PIR用于对运动的即时响应，两者组合后，照明自动化既能快速响应，也不会在有人静坐时超时关灯。',
          '安全：门窗接触传感器与基于摄像头的人员检测组合，当物理进入事件与视觉确认同时出现时才发出通知。如果某个输入漏掉了事件，AND规则可能会压住真实事件。',
          '环境：对房间内多个温度传感器取平均，以减弱某个传感器放在风口或热源附近带来的影响，让气候自动化获得更具代表性的读数。',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: '选择融合规则',
        content:
          '**规则决定你接受哪种错误：任一信号即触发（OR）往往漏掉的真实事件更少，但可能增加误报；要求两者同时成立（AND）往往能减少误报，但可能漏掉真实事件；延迟或保持时间则决定结果变化的快慢。**',
        items: [
          'OR规则：雷达或PIR报告有人时，房间即视为有人。它适合照明，因为漏检比灯多亮一会儿更令人困扰。一篇[ESP32 mmWave加PIR指南](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/)（于2026年12月22日读取）指出，OR融合并不会消除雷达的误报：窗帘或风扇让雷达报告有人，融合传感器仍会被打开。',
          'PIR启动、雷达保持：同一指南介绍了更严格的模式，由PIR触发开始在室状态，雷达在PIR恢复后继续保持，直到两个传感器都空闲。它自己说明的代价是PIR必须看到进入的人，否则逻辑永远不会启动。',
          'AND规则或高阈值：只在两者一致时才行动，往往能减少误报，但可能漏掉真实事件。[Home Assistant贝叶斯文档](https://www.home-assistant.io/integrations/bayesian/)（于2026年12月22日读取）对其概率阈值说的是同一件事：较高的值会减少假阳性并增加假阴性。',
          '按房间设置关闭延迟：ESP32指南建议起始值为走廊5至15秒、卧室30至120秒，并在Home Assistant中另设一个更长的延迟，再关灯。在ESPHome中，delayed_off等[二元传感器过滤器](https://esphome.io/components/binary_sensor/)可在设备上完成这一点；Home Assistant的模板二元传感器有delay_off。',
          '门磁作为线索：一篇[Home Assistant社区帖子](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327)（2026年7月22日，于2026年12月22日读取）介绍了一个自定义集成，把自上次看到有人以来一直关着的门视为房间仍有人的线索。这是项目自己的描述，PromptQuorum没有测试过。',
          '把原始传感器作为独立实体保留在融合传感器旁边，这样可以看出是哪个输入导致了错误结果。规则简单时在ESPHome中于设备端融合，涉及多个集成时在Home Assistant中融合。',
          '产品示例：TP-Link Tapo T150提供结合雷达与PIR的混合模式。[TP-Link支持FAQ](https://www.tp-link.com/en/support/faq/5066/)（页面日期为2026年12月15日，于2026年12月22日读取）称，其融合机制需要PIR传感器与毫米波雷达都触发才能确认有人，并且无法保证睡眠期间的持续监测。',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: '加权融合与稳健性',
        content:
          '**当简单的AND/OR规则不够用时，Home Assistant的贝叶斯二元传感器会以概率方式为传感器加权：每个观测会使概率上升或下降，一旦超过阈值，传感器就会变为开启。**',
        items: [
          '贝叶斯二元传感器：先设定先验概率（prior，即基准概率），再为每个观测（状态、数值范围或模板）给出prob_given_true和prob_given_false。当得出的概率超过probability_threshold（默认0.5）时传感器开启。可在界面（百分比）或YAML（0到1的数值）中配置。',
          '规则能用一句话说清时（雷达 OR 最近一次PIR触发），选用固定的模板逻辑。当雷达、PIR、灯光开关、手机在家状态等多个不完美信号各自提供部分证据时，选用贝叶斯传感器。概率需要你自己估计，因此先从简单做起再逐步调整。',
          '为融合后的模板二元传感器添加关闭延迟（delay off），避免传感器上报之间的短暂间隔让房间被误判为无人。模板二元传感器在YAML中支持delay_on和delay_off，在界面辅助元素的“其他选项”中也可设置。',
          '有意识地处理离线输入：除非配置可用性（availability）模板，模板实体默认可用，因此离线的源传感器只是无法通过“开启”的判断。如果缺失的输入不能被当作“无活动”，请在模板中检查源传感器的可用性。',
          '对于环境数据融合，Min/Max辅助元素可把两个或更多单位相同的传感器合并为平均值、中位数、最小值或最大值（界面辅助元素或YAML）。',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: '更多信号：BLE、Wi-Fi感知与Matter',
        content:
          '**雷达和PIR是常见的起步组合，其他信号可以补充线索：低功耗蓝牙（BLE）设备追踪、Wi-Fi感知、超声波传感器和Matter在室传感器，各有局限。**',
        items: [
          'BLE：社区的[Bermuda集成](https://github.com/agittins/bermuda)（于2026年12月22日读取）借助ESPHome蓝牙代理按区域追踪蓝牙设备，其README称按区域定位设备的效果相当不错。它看到的是人携带的设备，而不是人本身，因此适合作为补充线索，而不是唯一的在室信号。',
          'Wi-Fi感知：[IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/)被列为WLAN感知的有效标准，于2025年5月28日批准，2025年9月26日发布（IEEE SA页面，于2026年12月22日读取）。标准已发布并不意味着今天就有可供融合的产品，本文也不涉及相应的Home Assistant集成。',
          'Matter：[Matter在室感知集群](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml)（数据模型第4版，于2026年12月22日读取）定义了PIR、超声波、PIR加超声波组合和物理接触等传感器类型，并带有从有人变为无人的延迟属性。Matter在室传感器只报告一个值，请查看厂商对其组合方式的说明。',
          '摄像头和麦克风可以补充线索，但会采集图像或声音。请最后再用，并且只在无摄像头信号不够用时使用（参见本地AI安防摄像头指南）。',
        ],
      },
      limits: {
        id: 'limits',
        title: '局限、安全与隐私',
        content: '**融合只是组合线索，无法纠正错误的输入；在室数据描述的是家中的人，因此请审慎对待安装位置、安全用途和存储。**',
        items: [
          '共有错误：一篇[ZimaSpace文章](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection)（2026年8月14日，于2026年12月22日读取）指出，融合无法修复相关联的错误，例如房间归属错误，或网络中断让所有输入同时延迟。请先解决安装位置：SONOFF指南建议多个在室传感器相距至少1.5米，且不要相互正对。',
          '宠物：上文的TP-Link FAQ称，宠物的移动可能同时触发Tapo T150的PIR和雷达，因此AND规则并不能消除宠物触发（PromptQuorum的解读）。请在宠物在场的房间里测试。',
          '不是安全设备：PromptQuorum不建议把融合后的在室传感器作为警报、供暖或其他安全功能的唯一输入。这是预防性建议，不是法律或电气方面的意见。',
          '隐私：[Seeed Studio文档](https://wiki.seeedstudio.com/mmwave_radar_Intro/)（于2026年12月22日读取）称毫米波雷达不会采集可识别的图像。但在室历史记录仍可能显示家中何时有人，而且根据[ESPHome文档](https://esphome.io/components/sensor/ld2450/)，LD2450雷达会报告X/Y位置。请尽量把这些数据保存在本地。这不是法律意见。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '传感器融合需要特殊硬件吗？', a: '不需要——这是一种自动化逻辑模式，用标准的Home Assistant模板传感器和多条件触发器构建，组合你已经拥有的任何传感器即可。' },
          { q: '最简单的传感器融合示例是什么？', a: '将雷达在室传感器与PIR运动传感器组合用于在室检测，是常见的入门方式，因为它解决了PIR会漏掉静止不动的人这一局限。TP-Link Tapo T150提供雷达加PIR的混合模式，可作为现成示例。' },
          { q: '传感器融合会明显增加自动化的复杂度吗？', a: '会有一些：你需要编写一个带有组合逻辑的模板传感器，而不是让自动化直接指向单一传感器。对于安全通知这类重要自动化，它可以减少误触发，但所选规则决定减少的是哪一种错误。' },
          { q: '可以将本地LLM的推理与传感器数据融合吗？', a: '可以——一旦融合后的传感器数据以标准的Home Assistant实体形式暴露出来，LLM自动化（参见AI自动化指南）就可以像处理其他任何传感器一样对其进行推理，并有可能在此基础上添加更多具备上下文感知能力的逻辑。' },
          { q: '这和家庭数字孪生是一回事吗？', a: '相关但范围更窄——传感器融合是为某一个具体的自动化判断组合少数几个传感器。数字孪生（参见该指南）则是对整个家庭状态更广泛、持续更新的模型，许多自动化都可以从中取用数据。' },
          { q: '什么时候该用贝叶斯传感器而不是模板传感器？', a: '简单的AND/OR规则就能表达逻辑时，用模板传感器。当多个不完美信号各自提供部分证据、并希望按可靠性加权时，用贝叶斯二元传感器——它需要先验概率和每个观测的概率，这些都要你自己估计。' },
          { q: '某个输入传感器离线时，融合传感器会怎样？', a: '默认情况下模板传感器保持可用，离线的输入只是不满足其条件，因此融合结果可能在没有任何提示的情况下出错。如果输入缺失时不应信任结果，请添加可用性模板或检查输入状态。' },
          { q: '传感器融合能应对宠物吗？', a: '不会自动应对。TP-Link关于Tapo T150的支持FAQ称，宠物的移动可能同时触发其PIR和雷达，因此要求两者一致并不能消除宠物触发（PromptQuorum的解读）。请在宠物在场时测试，并留意安装位置、灵敏度和关闭延迟。' },
          { q: '安防传感器融合是如何工作的，能触发警报吗？', a: '安防传感器融合通常把门磁与运动、雷达或摄像头人员检测组合起来，在它们一致时发出通知。要求一致可能漏掉摄像头没拍到的真实进入，因此涉及安全的场景请在任一信号出现时就提醒。PromptQuorum不建议把融合后的传感器作为警报、供暖或其他安全功能的唯一输入；这是预防性建议，不是法律或电气方面的意见。' },
          { q: '除了雷达和PIR，还能加哪些信号？', a: '门磁、光照传感器、BLE设备追踪（例如Bermuda集成）和Matter在室传感器都可以补充线索。Wi-Fi感知已有已发布的标准（IEEE 802.11bf-2025），但本文不涉及相应的Home Assistant集成。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[雷达在室检测：无需摄像头也能感知房间是否有人](/zh/smart-home/radar-presence-sensing-no-camera) — 最常与运动检测组合使用的传感器',
          '[家庭数字孪生详解](/zh/smart-home/home-digital-twin-explained) — 更广泛的全屋状态模型',
          '[用本地LLM打造更智能的家庭自动化](/zh/smart-home/ai-automations-local-llm) — 对融合后的传感器数据进行推理',
          '[基于Frigate的本地AI安全摄像头](/zh/smart-home/local-ai-security-camera) — 安全导向融合中的摄像头部分',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '智能家居中的传感器融合：雷达与PIR（2026年）',
      description:
        '智能家居中的传感器融合：雷达、PIR与门磁规则如何在误报与漏报之间取舍，以及融合在哪些情况下不再有帮助，并说明如何选择规则、设置关闭延迟，以及哪些情况需要谨慎。',
      url: 'https://www.promptquorum.com/zh/smart-home/sensor-fusion-smart-home',
      inLanguage: 'zh',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: '传感器融合' },
        { '@type': 'Thing', name: '家庭自动化可靠性' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'zh',
      mainEntity: [
        { '@type': 'Question', name: '传感器融合需要特殊硬件吗？', acceptedAnswer: { '@type': 'Answer', text: '不需要——这是一种自动化逻辑模式，用标准的Home Assistant模板传感器和多条件触发器构建，组合你已经拥有的任何传感器即可。' } },
        { '@type': 'Question', name: '最简单的传感器融合示例是什么？', acceptedAnswer: { '@type': 'Answer', text: '将雷达在室传感器与PIR运动传感器组合用于在室检测，是常见的入门方式，因为它解决了PIR会漏掉静止不动的人这一局限。TP-Link Tapo T150提供雷达加PIR的混合模式，可作为现成示例。' } },
        { '@type': 'Question', name: '传感器融合会明显增加自动化的复杂度吗？', acceptedAnswer: { '@type': 'Answer', text: '会有一些：你需要编写一个带有组合逻辑的模板传感器，而不是让自动化直接指向单一传感器。对于安全通知这类重要自动化，它可以减少误触发，但所选规则决定减少的是哪一种错误。' } },
        { '@type': 'Question', name: '可以将本地LLM的推理与传感器数据融合吗？', acceptedAnswer: { '@type': 'Answer', text: '可以——一旦融合后的传感器数据以标准的Home Assistant实体形式暴露出来，LLM自动化（参见AI自动化指南）就可以像处理其他任何传感器一样对其进行推理，并有可能在此基础上添加更多具备上下文感知能力的逻辑。' } },
        { '@type': 'Question', name: '这和家庭数字孪生是一回事吗？', acceptedAnswer: { '@type': 'Answer', text: '相关但范围更窄——传感器融合是为某一个具体的自动化判断组合少数几个传感器。数字孪生（参见该指南）则是对整个家庭状态更广泛、持续更新的模型，许多自动化都可以从中取用数据。' } },
        { '@type': 'Question', name: '什么时候该用贝叶斯传感器而不是模板传感器？', acceptedAnswer: { '@type': 'Answer', text: '简单的AND/OR规则就能表达逻辑时，用模板传感器。当多个不完美信号各自提供部分证据、并希望按可靠性加权时，用贝叶斯二元传感器——它需要先验概率和每个观测的概率，这些都要你自己估计。' } },
        { '@type': 'Question', name: '某个输入传感器离线时，融合传感器会怎样？', acceptedAnswer: { '@type': 'Answer', text: '默认情况下模板传感器保持可用，离线的输入只是不满足其条件，因此融合结果可能在没有任何提示的情况下出错。如果输入缺失时不应信任结果，请添加可用性模板或检查输入状态。' } },
        { '@type': 'Question', name: '传感器融合能应对宠物吗？', acceptedAnswer: { '@type': 'Answer', text: '不会自动应对。TP-Link关于Tapo T150的支持FAQ称，宠物的移动可能同时触发其PIR和雷达，因此要求两者一致并不能消除宠物触发（PromptQuorum的解读）。请在宠物在场时测试，并留意安装位置、灵敏度和关闭延迟。' } },
        { '@type': 'Question', name: '安防传感器融合是如何工作的，能触发警报吗？', acceptedAnswer: { '@type': 'Answer', text: '安防传感器融合通常把门磁与运动、雷达或摄像头人员检测组合起来，在它们一致时发出通知。要求一致可能漏掉摄像头没拍到的真实进入，因此涉及安全的场景请在任一信号出现时就提醒。PromptQuorum不建议把融合后的传感器作为警报、供暖或其他安全功能的唯一输入；这是预防性建议，不是法律或电气方面的意见。' } },
        { '@type': 'Question', name: '除了雷达和PIR，还能加哪些信号？', acceptedAnswer: { '@type': 'Answer', text: '门磁、光照传感器、BLE设备追踪（例如Bermuda集成）和Matter在室传感器都可以补充线索。Wi-Fi感知已有已发布的标准（IEEE 802.11bf-2025），但本文不涉及相应的Home Assistant集成。' } },
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-es.webp',
    title: 'Fusión de sensores en el hogar: radar y PIR (2026)',
    seoTitle: 'Fusión de sensores en el hogar: radar y PIR (2026)',
    intro:
      'La fusión de sensores consiste en combinar varios tipos de sensor (movimiento, radar, contacto, cámara, audio) en una sola decisión de automatización, en lugar de activarse con un único sensor. Según la regla elegida, puede reducir las falsas alarmas o los eventos perdidos, normalmente a costa del otro. Este artículo explica el patrón con la detección de ocupación por radar más movimiento como ejemplo, cómo construirlo en Home Assistant y dónde deja de ayudar.',
    metaDescription:
      'Fusión de sensores en casa: cómo las reglas de radar, PIR y contacto de puerta cambian falsas alarmas por eventos perdidos, y dónde deja de ayudar.',
    twitterDescription:
      'Exigir que los sensores coincidan puede reducir las falsas alarmas pero perder eventos reales; aceptar cualquiera de las señales hace lo contrario. Cómo elegir la regla.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    audience:
      'Usuarios de Home Assistant que crean automatizaciones que necesitan reducir los falsos disparos',
    primaryTerm: 'fusion de sensores automatizacion del hogar',
    targetKeywords: [
      'fusion de sensores automatizacion del hogar',
      'combinar sensores precision hogar inteligente',
      'reducir falsos positivos home assistant',
      'logica de automatizacion multisensor',
      'combinacion sensor radar y movimiento',
    ],
    leadAnswerBlock:
      '**La fusión de sensores combina varios sensores en una decisión de automatización, por ejemplo mantener una habitación como "ocupada" mientras el radar ve presencia con el PIR en silencio. Exigir coincidencia tiende a reducir las falsas alarmas pero puede perder eventos reales; aceptar cualquier señal hace lo contrario.**',
    quickAnswerTop: {
      es: {
        question: '¿Cómo mejora la precisión de la automatización del hogar al combinar varios sensores?',
        answer:
          'Cada tipo de sensor falla a su manera: un sensor de movimiento PIR puede pasar por alto a una persona sentada sin moverse, el radar puede reaccionar a otros movimientos como ventiladores o mascotas, y un sensor de contacto solo sabe si algo está abierto o cerrado. La fusión de sensores es la regla que los combina, y esa regla decide qué error cambias por el otro. Exigir coincidencia tiende a reducir las falsas alarmas pero puede perder eventos reales; aceptar cualquiera de las señales hace lo contrario. La documentación bayesiana de Home Assistant describe el mismo equilibrio para su umbral: los valores más altos reducen los falsos positivos y aumentan los falsos negativos.',
        bullets: [
          'Cada tipo de sensor tiene sus propios modos de fallo cuando se usa solo',
          'Exigir coincidencia tiende a reducir las falsas alarmas pero puede perder eventos reales',
          'Aceptar cualquiera de las señales hace lo contrario: menos eventos perdidos, más falsas alarmas',
          'Se construye con sensores de plantilla o disparadores multicondición estándar de Home Assistant',
        ],
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Por qué un solo sensor no es suficiente', anchor: 'why-one-sensor-fails' },
      { label: 'Construir una automatización de fusión', anchor: 'building-fusion' },
      { label: 'Patrones de fusión comunes', anchor: 'common-patterns' },
      { label: 'Elegir la regla de fusión', anchor: 'fusion-rules' },
      { label: 'Fusión ponderada y robustez', anchor: 'weighted-fusion' },
      { label: 'Más señales: BLE, detección Wi-Fi y Matter', anchor: 'more-signals' },
      { label: 'Límites, seguridad y privacidad', anchor: 'limits' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'La fusión de sensores combina varios tipos de sensor (radar, movimiento, contacto, cámara) en una sola decisión de automatización, y la regla elegida decide si bajan las falsas alarmas o los eventos perdidos.' },
      { type: 'plain-terms', content: 'Un sensor puede equivocarse a su manera: uno de movimiento puede pasar por alto a alguien sentado sin moverse, y uno de puerta no sabe quién la abrió. La fusión de sensores consiste en escribir una automatización que revise más de un sensor. Si actúa solo cuando coinciden, tiende a dar menos falsas alarmas pero puede perder eventos reales; si actúa cuando cualquiera se activa, pierde menos pero puede dar más falsas alarmas.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Cada tipo de sensor tiene sus propios modos de fallo; la fusión los combina pero no los elimina',
          'La regla de fusión cambia un error por el otro: exigir coincidencia tiende a reducir las falsas alarmas pero puede perder eventos reales, y aceptar cualquiera de las señales hace lo contrario',
          'Se construye con condiciones de automatización estándar de Home Assistant (disparadores multicondición o sensores de plantilla), sin hardware especial',
          'Patrón común: radar más PIR para ocupación, con un retardo de apagado para que un hueco breve no pase la habitación a vacía',
          'Con varias señales imperfectas, el sensor binario bayesiano pondera cada una según su fiabilidad en lugar de usar reglas fijas AND/OR',
          'Otras señales como BLE, la detección Wi-Fi (IEEE 802.11bf) o los sensores de ocupación Matter pueden aportar indicios, pero tienen sus propios límites',
          'La fusión no corrige una mala colocación, las mascotas ni los errores que comparten todas las entradas; el historial de ocupación puede mostrar cuándo hay gente en casa, así que revisa dónde se guarda',
          'Consulta la guía de detección de presencia por radar para conocer el tipo de sensor que se fusiona con más frecuencia con la detección de movimiento',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: 'Por qué un solo sensor no es suficiente',
        content:
          '**Cada tipo de sensor tiene un punto ciego específico: los sensores de movimiento PIR pueden pasar por alto a ocupantes inmóviles, el radar puede reaccionar a otros movimientos como ventiladores o mascotas, los sensores de contacto no identifican quién los activó, y las cámaras capturan imágenes, lo que plantea cuestiones de privacidad que los sensores sin cámara no plantean.**',
        items: [
          'Una automatización de ocupación basada solo en PIR puede apagar las luces de alguien sentado sin moverse. Un [artículo técnico de Texas Instruments](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB) (mayo de 2018, leído el 22 de diciembre de 2026) indica que los sensores PIR y de ultrasonidos carecen de la fidelidad para detectar movimientos pequeños como teclear o respirar; TI vende chips de radar, así que léelo como una visión del fabricante.',
          'Una automatización basada solo en radar puede registrar otros movimientos. La [guía de SONOFF sobre sensores de presencia](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide) (leído el 22 de diciembre de 2026) cita ventiladores, cortinas, aires acondicionados, lavadoras, mascotas, robots aspiradora y habitaciones contiguas tras paredes finas como posibles fuentes de falsos disparos de su sensor.',
          'Un sensor de contacto solo informa de abierto o cerrado, no de quién abrió la puerta ni de si alguien pasó.',
          'Depender de un único sensor significa heredar el modo de fallo de ese sensor en cada automatización construida sobre él.',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: 'Construir una automatización de fusión',
        content:
          '**En Home Assistant, la fusión de sensores se construye típicamente como un sensor binario de plantilla que combina los estados de dos o más sensores de origen con lógica AND/OR, que las automatizaciones posteriores tratan como un único disparador.**',
        items: [
          'Un sensor de plantilla básico de fusión de ocupación podría informar "ocupado" cuando el radar está activo o cuando el PIR se activó en los últimos minutos. Esta regla de tipo OR cubre la detección instantánea y el caso del ocupante inmóvil; el coste es que una falsa lectura del radar por sí sola puede mantener la habitación ocupada.',
          'Para notificaciones de seguridad, exigir que coincidan un sensor de contacto (puerta abierta) y un evento de detección de personas por cámara (consulta la guía de cámaras de seguridad con IA local) tiende a reducir las falsas alarmas. El coste: una entrada real que la cámara no ve no la comunica esa regla; para todo lo relacionado con la seguridad, avisa con cualquiera de las dos señales.',
          'Mantén la lógica de fusión en un único sensor de plantilla en lugar de duplicar la lógica multicondición en varias automatizaciones separadas. Así es más fácil ajustarla más adelante.',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: 'Patrones de fusión comunes',
        content:
          '**Los patrones de fusión más comunes son ocupación (radar + movimiento), seguridad (contacto + detección por cámara) y ambiental (varios sensores de temperatura o humedad promediados para suavizar el sesgo de ubicación de un solo sensor).**',
        items: [
          'Ocupación: radar para detectar personas inmóviles y PIR para responder al instante al movimiento, combinados para que las automatizaciones de iluminación reaccionen rápido y no se apaguen con alguien sentado sin moverse.',
          'Seguridad: sensores de contacto de puertas o ventanas combinados con detección de personas por cámara, de modo que una notificación se dispare cuando coincidan un evento físico de entrada y una confirmación visual. Una regla AND puede suprimir un evento real si una entrada lo pierde.',
          'Ambiental: promediar varios sensores de temperatura en una habitación para reducir el impacto de un sensor colocado en una corriente de aire o cerca de una fuente de calor, de modo que las automatizaciones de climatización reciban una lectura más representativa.',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: 'Elegir la regla de fusión',
        content:
          '**La regla decide qué error aceptas: aceptar cualquiera de las señales (OR) tiende a perder menos eventos reales pero puede añadir falsas alarmas, exigir ambas (AND) tiende a reducir las falsas alarmas pero puede perder eventos reales, y un retardo o tiempo de mantenimiento marca la rapidez con que cambia el resultado.**',
        items: [
          'Regla OR: la habitación cuenta como ocupada cuando el radar o el PIR indican presencia. Encaja con la iluminación, donde una detección perdida molesta más que una luz encendida un poco más de la cuenta. Una [guía de ESP32 con mmWave y PIR](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/) (leído el 22 de diciembre de 2026) señala que la fusión OR no elimina los falsos positivos del radar: una cortina o un ventilador que haga que el radar indique presencia sigue encendiendo el sensor fusionado.',
          'El PIR arma, el radar mantiene: la misma guía describe un patrón más estricto en el que un disparo del PIR inicia la ocupación y el radar la mantiene hasta que ambos sensores quedan libres. Su contrapartida declarada es que el PIR debe ver la entrada; si no, la lógica nunca se arma.',
          'Regla AND o umbral alto: actuar solo cuando coinciden ambos tiende a reducir las falsas alarmas pero puede perder eventos reales. La [documentación bayesiana de Home Assistant](https://www.home-assistant.io/integrations/bayesian/) (leído el 22 de diciembre de 2026) dice lo mismo de su umbral de probabilidad: los valores más altos reducen los falsos positivos y aumentan los falsos negativos.',
          'Retardo de apagado por habitación: la guía de ESP32 propone como puntos de partida de 5 a 15 segundos en un pasillo y de 30 a 120 segundos en un dormitorio, y mantener en Home Assistant un retardo aparte, más largo, antes de apagar la luz. En ESPHome, los [filtros de sensor binario](https://esphome.io/components/binary_sensor/) como delayed_off lo hacen en el dispositivo; los sensores binarios de plantilla de Home Assistant tienen delay_off.',
          'Contacto de puerta como indicio: una [publicación de la comunidad de Home Assistant](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327) (22 de julio de 2026, leído el 22 de diciembre de 2026) describe una integración personalizada que trata una puerta que sigue cerrada desde la última vez que se vio a alguien como indicio de que la habitación sigue ocupada. Es la descripción del propio proyecto; PromptQuorum no la ha probado.',
          'Conserva los sensores sin procesar como entidades separadas junto al fusionado, para ver qué entrada causó un resultado erróneo. Fusiona en el dispositivo con ESPHome cuando la regla es simple, o en Home Assistant cuando intervienen varias integraciones.',
          'Ejemplo de producto: el TP-Link Tapo T150 ofrece un modo híbrido que combina radar y PIR. La [FAQ de soporte de TP-Link España](https://www.tp-link.com/es/support/faq/5066/) (fechada el 15 de diciembre de 2026, leído el 22 de diciembre de 2026) indica que su mecanismo de fusión exige que se activen tanto el sensor PIR como el radar de ondas milimétricas para confirmar la presencia, y que no puede garantizar una monitorización constante durante el sueño.',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: 'Fusión ponderada y robustez',
        content:
          '**Cuando las reglas simples AND/OR no bastan, el sensor binario bayesiano de Home Assistant pondera los sensores de forma probabilística: cada observación sube o baja una probabilidad y el sensor se activa cuando supera un umbral.**',
        items: [
          'Sensor binario bayesiano: defines una probabilidad a priori (la probabilidad base) y das a cada observación (un estado, un rango numérico o una plantilla) un prob_given_true y un prob_given_false. El sensor se activa cuando la probabilidad resultante supera probability_threshold (0,5 por defecto). Se configura en la interfaz (porcentajes) o en YAML (valores de 0 a 1).',
          'Elige lógica de plantilla fija cuando la regla cabe en una frase (radar OR un disparo reciente del PIR). Elige el sensor bayesiano cuando varias señales imperfectas — radar, PIR, un interruptor de luz, la presencia de un teléfono — aportan cada una evidencia parcial. Las probabilidades las estimas tú, así que empieza simple y ajusta.',
          'Añade un retardo de apagado (delay off) al sensor binario de plantilla fusionado para que breves huecos entre informes de los sensores no cambien una habitación a “desocupada”. Los sensores binarios de plantilla admiten delay_on y delay_off en YAML y en “Opciones adicionales” del asistente de la interfaz.',
          'Gestiona las entradas sin conexión de forma deliberada: una entidad de plantilla está disponible por defecto salvo que configures una plantilla de disponibilidad, así que un sensor de origen sin conexión simplemente no supera su prueba de “encendido”. Comprueba la disponibilidad de las fuentes en la plantilla si una entrada ausente no debe leerse como “sin actividad”.',
          'Para la fusión ambiental, el asistente Min/Max combina dos o más sensores con la misma unidad en una media, mediana, mínimo o máximo (asistente de la interfaz o YAML).',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: 'Más señales: BLE, detección Wi-Fi y Matter',
        content:
          '**Radar y PIR son la pareja habitual de partida, y otras señales pueden aportar indicios: seguimiento de dispositivos Bluetooth Low Energy (BLE), detección Wi-Fi, sensores de ultrasonidos y sensores de ocupación Matter, cada uno con sus límites.**',
        items: [
          'BLE: la [integración comunitaria Bermuda](https://github.com/agittins/bermuda) (leído el 22 de diciembre de 2026) sigue dispositivos Bluetooth por zona con proxies Bluetooth de ESPHome, y su README dice que la ubicación de dispositivos por área funciona razonablemente bien. Ve un dispositivo que alguien lleva, no a una persona, así que sirve como indicio adicional y no como única señal de presencia.',
          'Detección Wi-Fi: el [IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/) figura como estándar activo para la detección WLAN, aprobado el 28 de mayo de 2025 y publicado el 26 de septiembre de 2025 (página de IEEE SA, leído el 22 de diciembre de 2026). Un estándar publicado no implica productos que puedas fusionar hoy, y este artículo no cubre una integración de Home Assistant para él.',
          'Matter: el [clúster Matter de detección de ocupación](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml) (modelo de datos, revisión 4, leído el 22 de diciembre de 2026) define los tipos de sensor PIR, ultrasonidos, PIR y ultrasonidos combinados y contacto físico, con atributos de retardo para el paso de ocupado a desocupado. Un sensor de ocupación Matter informa de un único valor; comprueba qué documenta el fabricante sobre cómo se combinó.',
          'Las cámaras y los micrófonos pueden aportar indicios, pero capturan imágenes o sonido. Úsalos al final y solo cuando una señal sin cámara no baste (consulta la guía de cámaras de seguridad con IA local).',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites, seguridad y privacidad',
        content:
          '**La fusión combina indicios; no corrige entradas erróneas, y los datos de presencia describen a personas en su casa, así que trata con cuidado la colocación, el uso en seguridad y el almacenamiento.**',
        items: [
          'Errores compartidos: un [artículo de ZimaSpace](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection) (14 de agosto de 2026, leído el 22 de diciembre de 2026) señala que la fusión no puede corregir errores correlacionados, como una habitación mal asignada o un corte de red que retrasa todas las entradas. Corrige primero la colocación: la guía de SONOFF sugiere separar varios sensores de presencia al menos 1,5 m y no orientarlos uno hacia otro.',
          'Mascotas: la FAQ de TP-Link citada arriba dice que el movimiento de una mascota puede activar a la vez el PIR y el radar del Tapo T150, por lo que una regla AND no elimina esos disparos (lectura de PromptQuorum). Prueba la instalación con las mascotas en la habitación.',
          'No es un dispositivo de seguridad: PromptQuorum no recomienda un sensor de presencia fusionado como única entrada para alarmas, calefacción u otras funciones de seguridad. Es una precaución, no asesoramiento legal ni eléctrico.',
          'Privacidad: la [wiki de Seeed Studio](https://wiki.seeedstudio.com/es/mmwave_radar_Intro/) (leído el 22 de diciembre de 2026) dice que el radar mmWave no captura imágenes identificables. Aun así, el historial de ocupación puede mostrar cuándo hay gente en casa, y el radar LD2450 informa de posiciones X/Y según la [documentación de ESPHome](https://esphome.io/components/sensor/ld2450/). Mantén estos datos en local cuando puedas. No es asesoramiento legal.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Necesito hardware especial para la fusión de sensores?', a: 'No — es un patrón de lógica de automatización construido con sensores de plantilla y disparadores multicondición estándar de Home Assistant, combinando los sensores que ya tienes.' },
          { q: '¿Cuál es el ejemplo de fusión de sensores más sencillo para empezar?', a: 'Combinar un sensor de presencia por radar con un sensor de movimiento PIR para la ocupación es un punto de partida común, porque aborda la limitación del PIR de no detectar a una persona inmóvil. El Tapo T150 de TP-Link ofrece un modo híbrido de radar más PIR como ejemplo listo para usar.' },
          { q: '¿Añade la fusión de sensores una complejidad de automatización notable?', a: 'Algo: escribes un sensor de plantilla con lógica combinada en lugar de apuntar una automatización directamente a un solo sensor. En las automatizaciones importantes, como las notificaciones de seguridad, puede reducir los disparos erróneos, pero la regla que elijas decide qué error baja.' },
          { q: '¿Puedo fusionar el razonamiento de un LLM local con datos de sensores?', a: 'Sí — una vez que los datos de sensores fusionados se exponen como una entidad estándar de Home Assistant, una automatización con LLM (consulta la guía de automatizaciones con IA) puede razonar sobre ellos igual que sobre cualquier otro sensor, añadiendo potencialmente más lógica consciente del contexto.' },
          { q: '¿Es esto lo mismo que un gemelo digital del hogar?', a: 'Está relacionado pero es más limitado — la fusión de sensores combina unos pocos sensores para una decisión de automatización específica. Un gemelo digital (consulta esa guía) es un modelo más amplio y continuo del estado de toda la casa del que muchas automatizaciones podrían nutrirse.' },
          { q: '¿Cuándo debo usar el sensor bayesiano en lugar de un sensor de plantilla?', a: 'Usa un sensor de plantilla cuando una regla AND/OR simple recoja la lógica. Usa el sensor binario bayesiano cuando varias señales imperfectas aporten cada una evidencia parcial y quieras ponderarlas según su fiabilidad: requiere una probabilidad a priori y probabilidades por observación que estimas tú mismo.' },
          { q: '¿Qué ocurre con un sensor fusionado cuando una entrada se queda sin conexión?', a: 'Por defecto, un sensor de plantilla sigue disponible y una entrada sin conexión simplemente no cumple su condición, de modo que el resultado fusionado puede ser erróneo sin aviso. Añade una plantilla de disponibilidad o comprueba los estados de entrada si no debe confiarse en el resultado mientras falte una entrada.' },
          { q: '¿Funciona la fusión de sensores con mascotas?', a: 'No de forma automática. La FAQ de soporte de TP-Link para el Tapo T150 dice que el movimiento de una mascota puede activar a la vez su PIR y su radar, por lo que exigir ambos no elimina esos disparos (lectura de PromptQuorum). Prueba con las mascotas en la habitación y ajusta colocación, sensibilidad y retardo de apagado.' },
          { q: '¿Cómo funciona la fusión de sensores de seguridad y puede activar una alarma?', a: 'La fusión de sensores de seguridad suele combinar un contacto de puerta con movimiento, radar o detección de personas por cámara, de modo que se envía una notificación cuando coinciden. Exigir coincidencia puede perder una entrada real que la cámara no ve, así que para todo lo relacionado con la seguridad avisa con cualquiera de las señales. PromptQuorum no recomienda un sensor fusionado como única entrada para alarmas, calefacción u otras funciones de seguridad; es una precaución, no asesoramiento legal ni eléctrico.' },
          { q: '¿Qué señales adicionales puedo añadir al radar y al PIR?', a: 'Los contactos de puerta, los sensores de luz, el seguimiento de dispositivos BLE (por ejemplo la integración Bermuda) y los sensores de ocupación Matter pueden aportar indicios. La detección Wi-Fi tiene un estándar publicado (IEEE 802.11bf-2025), pero este artículo no cubre una integración de Home Assistant para ella.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Detección de presencia por radar: ocupación de la habitación sin cámara](/es/smart-home/radar-presence-sensing-no-camera) — el sensor que se fusiona con más frecuencia con la detección de movimiento',
          '[El gemelo digital del hogar explicado](/es/smart-home/home-digital-twin-explained) — el modelo más amplio del estado de toda la casa',
          '[Automatizaciones del hogar más inteligentes con un LLM local](/es/smart-home/ai-automations-local-llm) — razonar sobre datos de sensores fusionados',
          '[Cámaras de seguridad con IA local con Frigate](/es/smart-home/local-ai-security-camera) — el lado de cámara de la fusión enfocada en seguridad',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Fusión de sensores en el hogar: radar y PIR (2026)',
      description:
        'Fusión de sensores en casa: cómo las reglas de radar, PIR y contacto de puerta cambian falsas alarmas por eventos perdidos, y dónde deja de ayudar.',
      url: 'https://www.promptquorum.com/es/smart-home/sensor-fusion-smart-home',
      inLanguage: 'es',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: 'Fusión de sensores' },
        { '@type': 'Thing', name: 'Fiabilidad de la automatización del hogar' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [
        { '@type': 'Question', name: '¿Necesito hardware especial para la fusión de sensores?', acceptedAnswer: { '@type': 'Answer', text: 'No — es un patrón de lógica de automatización construido con sensores de plantilla y disparadores multicondición estándar de Home Assistant, combinando los sensores que ya tienes.' } },
        { '@type': 'Question', name: '¿Cuál es el ejemplo de fusión de sensores más sencillo para empezar?', acceptedAnswer: { '@type': 'Answer', text: 'Combinar un sensor de presencia por radar con un sensor de movimiento PIR para la ocupación es un punto de partida común, porque aborda la limitación del PIR de no detectar a una persona inmóvil. El Tapo T150 de TP-Link ofrece un modo híbrido de radar más PIR como ejemplo listo para usar.' } },
        { '@type': 'Question', name: '¿Añade la fusión de sensores una complejidad de automatización notable?', acceptedAnswer: { '@type': 'Answer', text: 'Algo: escribes un sensor de plantilla con lógica combinada en lugar de apuntar una automatización directamente a un solo sensor. En las automatizaciones importantes, como las notificaciones de seguridad, puede reducir los disparos erróneos, pero la regla que elijas decide qué error baja.' } },
        { '@type': 'Question', name: '¿Puedo fusionar el razonamiento de un LLM local con datos de sensores?', acceptedAnswer: { '@type': 'Answer', text: 'Sí — una vez que los datos de sensores fusionados se exponen como una entidad estándar de Home Assistant, una automatización con LLM (consulta la guía de automatizaciones con IA) puede razonar sobre ellos igual que sobre cualquier otro sensor, añadiendo potencialmente más lógica consciente del contexto.' } },
        { '@type': 'Question', name: '¿Es esto lo mismo que un gemelo digital del hogar?', acceptedAnswer: { '@type': 'Answer', text: 'Está relacionado pero es más limitado — la fusión de sensores combina unos pocos sensores para una decisión de automatización específica. Un gemelo digital (consulta esa guía) es un modelo más amplio y continuo del estado de toda la casa del que muchas automatizaciones podrían nutrirse.' } },
        { '@type': 'Question', name: '¿Cuándo debo usar el sensor bayesiano en lugar de un sensor de plantilla?', acceptedAnswer: { '@type': 'Answer', text: 'Usa un sensor de plantilla cuando una regla AND/OR simple recoja la lógica. Usa el sensor binario bayesiano cuando varias señales imperfectas aporten cada una evidencia parcial y quieras ponderarlas según su fiabilidad: requiere una probabilidad a priori y probabilidades por observación que estimas tú mismo.' } },
        { '@type': 'Question', name: '¿Qué ocurre con un sensor fusionado cuando una entrada se queda sin conexión?', acceptedAnswer: { '@type': 'Answer', text: 'Por defecto, un sensor de plantilla sigue disponible y una entrada sin conexión simplemente no cumple su condición, de modo que el resultado fusionado puede ser erróneo sin aviso. Añade una plantilla de disponibilidad o comprueba los estados de entrada si no debe confiarse en el resultado mientras falte una entrada.' } },
        { '@type': 'Question', name: '¿Funciona la fusión de sensores con mascotas?', acceptedAnswer: { '@type': 'Answer', text: 'No de forma automática. La FAQ de soporte de TP-Link para el Tapo T150 dice que el movimiento de una mascota puede activar a la vez su PIR y su radar, por lo que exigir ambos no elimina esos disparos (lectura de PromptQuorum). Prueba con las mascotas en la habitación y ajusta colocación, sensibilidad y retardo de apagado.' } },
        { '@type': 'Question', name: '¿Cómo funciona la fusión de sensores de seguridad y puede activar una alarma?', acceptedAnswer: { '@type': 'Answer', text: 'La fusión de sensores de seguridad suele combinar un contacto de puerta con movimiento, radar o detección de personas por cámara, de modo que se envía una notificación cuando coinciden. Exigir coincidencia puede perder una entrada real que la cámara no ve, así que para todo lo relacionado con la seguridad avisa con cualquiera de las señales. PromptQuorum no recomienda un sensor fusionado como única entrada para alarmas, calefacción u otras funciones de seguridad; es una precaución, no asesoramiento legal ni eléctrico.' } },
        { '@type': 'Question', name: '¿Qué señales adicionales puedo añadir al radar y al PIR?', acceptedAnswer: { '@type': 'Answer', text: 'Los contactos de puerta, los sensores de luz, el seguimiento de dispositivos BLE (por ejemplo la integración Bermuda) y los sensores de ocupación Matter pueden aportar indicios. La detección Wi-Fi tiene un estándar publicado (IEEE 802.11bf-2025), pero este artículo no cubre una integración de Home Assistant para ella.' } },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-pt.webp',
    title: 'Fusão de sensores na casa inteligente: radar e PIR (2026)',
    seoTitle: 'Fusão de sensores na casa inteligente: radar e PIR (2026)',
    intro:
      'A fusão de sensores significa combinar vários tipos de sensor (movimento, radar, contato, câmera, áudio) em uma única decisão de automação, em vez de disparar com um sensor só. Dependendo da regra, ela pode reduzir alarmes falsos ou eventos perdidos, em geral à custa do outro. Este artigo explica o padrão com a detecção de ocupação por radar mais movimento como exemplo, como montá-lo no Home Assistant e onde ele deixa de ajudar.',
    metaDescription:
      'Fusão de sensores em casa: como regras de radar, PIR e contato de porta trocam alarmes falsos por eventos perdidos, e onde a fusão deixa de ajudar.',
    twitterDescription:
      'Exigir que os sensores concordem pode reduzir alarmes falsos, mas perder eventos reais; aceitar qualquer um dos sinais faz o oposto. Como escolher a regra.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    audience:
      'Usuários do Home Assistant que criam automações e precisam reduzir disparos falsos',
    primaryTerm: 'fusão de sensores automação residencial',
    targetKeywords: [
      'fusão de sensores automação residencial',
      'combinar sensores precisão casa inteligente',
      'reduzir falsos positivos home assistant',
      'lógica de automação multi-sensor',
      'combinação de sensor radar e movimento',
    ],
    leadAnswerBlock:
      '**A fusão de sensores combina vários sensores em uma decisão de automação, por exemplo manter um cômodo como "ocupado" enquanto o radar vê presença com o PIR em silêncio. Exigir concordância tende a reduzir alarmes falsos, mas pode perder eventos reais; aceitar qualquer sinal faz o oposto.**',
    quickAnswerTop: {
      pt: {
        question: 'Como a combinação de vários sensores melhora a precisão da automação residencial?',
        answer:
          'Cada tipo de sensor falha do seu jeito: um sensor de movimento PIR pode não perceber uma pessoa sentada parada, o radar pode reagir a outros movimentos, como ventiladores ou animais de estimação, e um sensor de contato só sabe se algo está aberto ou fechado. A fusão de sensores é a regra que os combina, e essa regra decide qual erro você troca pelo outro. Exigir concordância tende a reduzir alarmes falsos, mas pode perder eventos reais; aceitar qualquer sinal faz o oposto. A documentação bayesiana do Home Assistant descreve a mesma troca para o seu limiar: valores mais altos reduzem falsos positivos e aumentam falsos negativos.',
        bullets: [
          'Cada tipo de sensor tem seus próprios modos de falha quando usado sozinho',
          'Exigir concordância tende a reduzir alarmes falsos, mas pode perder eventos reais',
          'Aceitar qualquer sinal faz o oposto: menos eventos perdidos, mais alarmes falsos',
          'Montada com sensores de template ou gatilhos multicondição padrão do Home Assistant',
        ],
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Por que um único sensor não é suficiente', anchor: 'why-one-sensor-fails' },
      { label: 'Construindo uma automação de fusão', anchor: 'building-fusion' },
      { label: 'Padrões comuns de fusão', anchor: 'common-patterns' },
      { label: 'Escolhendo a regra de fusão', anchor: 'fusion-rules' },
      { label: 'Fusão ponderada e robustez', anchor: 'weighted-fusion' },
      { label: 'Mais sinais: BLE, sensoriamento Wi-Fi e Matter', anchor: 'more-signals' },
      { label: 'Limites, segurança e privacidade', anchor: 'limits' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'A fusão de sensores combina vários tipos de sensor (radar, movimento, contato, câmera) em uma única decisão de automação, e a regra escolhida decide se caem os alarmes falsos ou os eventos perdidos.' },
      { type: 'plain-terms', content: 'Um sensor pode errar do seu jeito: um sensor de movimento pode não perceber alguém sentado parado, e um sensor de porta não sabe quem a abriu. Fusão de sensores é escrever uma automação que confere mais de um sensor. Se ela só age quando concordam, tende a dar menos alarmes falsos, mas pode perder eventos reais; se age quando qualquer um dispara, perde menos, mas pode dar mais alarmes falsos.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Cada tipo de sensor tem seus próprios modos de falha; a fusão os combina, mas não os elimina',
          'A regra de fusão troca um erro pelo outro: exigir concordância tende a reduzir alarmes falsos, mas pode perder eventos reais, e aceitar qualquer sinal faz o oposto',
          'Montada com condições de automação padrão do Home Assistant (gatilhos multicondição ou sensores de template), sem hardware especial',
          'Padrão comum: radar mais PIR para ocupação, com um atraso de desligamento para que uma falha breve não transforme o cômodo em vazio',
          'Com vários sinais imperfeitos, o sensor binário bayesiano pondera cada um pela confiabilidade em vez de usar regras fixas E/OU',
          'Outros sinais, como BLE, sensoriamento Wi-Fi (IEEE 802.11bf) ou sensores de ocupação Matter, podem agregar indícios, mas têm limites próprios',
          'A fusão não corrige má posição, animais de estimação nem erros que todas as entradas compartilham; o histórico de ocupação pode mostrar quando há pessoas em casa, então verifique onde ele é guardado',
          'Veja o guia de detecção de presença por radar para conhecer o tipo de sensor mais fundido com detecção de movimento',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: 'Por que um único sensor não é suficiente',
        content:
          '**Cada tipo de sensor tem um ponto cego específico: sensores de movimento PIR podem não perceber ocupantes parados, o radar pode reagir a outros movimentos, como ventiladores ou animais, sensores de contato não identificam quem os acionou, e câmeras capturam imagens, o que levanta questões de privacidade que sensores sem câmera não levantam.**',
        items: [
          'Uma automação de ocupação só com PIR pode apagar as luzes de alguém sentado parado. Um [artigo técnico da Texas Instruments](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB) (maio de 2018, lido em 22 de dezembro de 2026) relata que sensores PIR e ultrassônicos não têm fidelidade para detectar movimentos pequenos, como digitar ou respirar; a TI vende chips de radar, então leia como a visão de um fabricante.',
          'Uma automação só com radar pode registrar outros movimentos. O [guia da SONOFF sobre sensores de presença](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide) (lido em 22 de dezembro de 2026) cita ventiladores, cortinas, ar-condicionado, máquinas de lavar, animais, robôs aspiradores e cômodos vizinhos atrás de paredes finas como possíveis fontes de disparos falsos do seu sensor.',
          'Um sensor de contato informa apenas aberto ou fechado, não quem abriu a porta nem se alguém passou.',
          'Depender de um único sensor significa herdar o modo de falha dele em cada automação construída sobre ele.',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: 'Construindo uma automação de fusão',
        content:
          '**No Home Assistant, a fusão de sensores é normalmente montada como um sensor binário de template que combina os estados de dois ou mais sensores de origem com lógica E/OU, que as automações seguintes tratam como um único gatilho.**',
        items: [
          'Um sensor de template básico de fusão de ocupação pode informar "ocupado" quando o radar está ativo ou o PIR disparou nos últimos minutos. Essa regra do tipo OU cobre a detecção instantânea e o caso do ocupante parado; o custo é que uma leitura falsa do radar sozinha pode manter o cômodo ocupado.',
          'Para notificações de segurança, exigir que um sensor de contato (porta aberta) e um evento de detecção de pessoas por câmera (veja o guia de câmeras de segurança com IA local) concordem tende a reduzir alarmes falsos. O custo: uma entrada real que a câmera não vê não é comunicada por essa regra; para qualquer coisa ligada à segurança, avise com qualquer um dos dois sinais.',
          'Mantenha a lógica de fusão em um único sensor de template em vez de duplicar a lógica multicondição em várias automações separadas. Isso facilita o ajuste depois.',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: 'Padrões comuns de fusão',
        content:
          '**Os padrões de fusão mais comuns são ocupação (radar + movimento), segurança (contato + detecção por câmera) e ambiental (vários sensores de temperatura ou umidade em média, para suavizar o viés de posição de um único sensor).**',
        items: [
          'Ocupação: radar para detectar pessoas paradas e PIR para resposta instantânea ao movimento, combinados para que automações de iluminação reajam rápido e não desliguem com alguém sentado parado.',
          'Segurança: sensores de contato de portas ou janelas combinados com detecção de pessoas por câmera, de modo que uma notificação dispare quando um evento físico de entrada e uma confirmação visual coincidem. Uma regra E pode suprimir um evento real se uma entrada o perder.',
          'Ambiental: tirar a média de vários sensores de temperatura em um cômodo para reduzir o impacto de um sensor colocado em uma corrente de ar ou perto de uma fonte de calor, dando às automações de climatização uma leitura mais representativa.',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: 'Escolhendo a regra de fusão',
        content:
          '**A regra decide qual erro você aceita: aceitar qualquer sinal (OU) tende a perder menos eventos reais, mas pode somar alarmes falsos; exigir os dois (E) tende a reduzir alarmes falsos, mas pode perder eventos reais; e um atraso ou tempo de retenção define a rapidez com que o resultado muda.**',
        items: [
          'Regra OU: o cômodo conta como ocupado quando o radar ou o PIR indica presença. Combina com iluminação, onde uma detecção perdida incomoda mais do que uma luz acesa um pouco além da conta. Um [guia de ESP32 com mmWave e PIR](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/) (lido em 22 de dezembro de 2026) observa que a fusão OU não elimina os falsos positivos do radar: uma cortina ou um ventilador que faça o radar indicar presença ainda liga o sensor fundido.',
          'O PIR arma, o radar mantém: o mesmo guia descreve um padrão mais rígido em que um disparo do PIR inicia a ocupação e o radar a mantém até que os dois sensores fiquem livres. A contrapartida declarada é que o PIR precisa ver a entrada; senão a lógica nunca arma.',
          'Regra E ou limiar alto: agir só quando os dois concordam tende a reduzir alarmes falsos, mas pode perder eventos reais. A [documentação bayesiana do Home Assistant](https://www.home-assistant.io/integrations/bayesian/) (lido em 22 de dezembro de 2026) diz o mesmo sobre o limiar de probabilidade: valores mais altos reduzem falsos positivos e aumentam falsos negativos.',
          'Atraso de desligamento por cômodo: o guia de ESP32 sugere como pontos de partida de 5 a 15 segundos em um corredor e de 30 a 120 segundos em um quarto, mantendo no Home Assistant um atraso separado e mais longo antes de apagar a luz. No ESPHome, os [filtros de sensor binário](https://esphome.io/components/binary_sensor/), como delayed_off, fazem isso no dispositivo; os sensores binários de template do Home Assistant têm delay_off.',
          'Contato de porta como indício: uma [publicação da comunidade do Home Assistant](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327) (22 de julho de 2026, lido em 22 de dezembro de 2026) descreve uma integração personalizada que trata uma porta que ficou fechada desde a última vez que alguém foi visto como indício de que o cômodo continua ocupado. É a descrição do próprio projeto; a PromptQuorum não a testou.',
          'Mantenha os sensores brutos como entidades separadas ao lado do fundido, para ver qual entrada causou um resultado errado. Funda no dispositivo, no ESPHome, quando a regra é simples, ou no Home Assistant quando ela envolve várias integrações.',
          'Exemplo de produto: o TP-Link Tapo T150 oferece um modo híbrido que combina radar e PIR. A [FAQ de suporte da TP-Link Brasil](https://www.tp-link.com/br/support/faq/5066/) (data exibida na página: 4 de setembro de 2026, lido em 22 de dezembro de 2026) diz que o mecanismo de fusão exige que o sensor PIR e o radar de ondas milimétricas disparem juntos para confirmar a presença e que não pode garantir monitoramento constante durante o sono.',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: 'Fusão ponderada e robustez',
        content:
          '**Quando regras simples E/OU não bastam, o sensor binário bayesiano do Home Assistant pondera os sensores de forma probabilística: cada observação aumenta ou diminui uma probabilidade, e o sensor liga quando ela passa de um limite.**',
        items: [
          'Sensor binário bayesiano: você define uma probabilidade a priori (a probabilidade base) e dá a cada observação (um estado, uma faixa numérica ou um template) um prob_given_true e um prob_given_false. O sensor liga quando a probabilidade resultante ultrapassa probability_threshold (padrão 0,5). Pode ser configurado na interface (porcentagens) ou em YAML (valores de 0 a 1).',
          'Escolha lógica de template fixa quando a regra cabe em uma frase (radar OU um disparo recente do PIR). Escolha o sensor bayesiano quando vários sinais imperfeitos — radar, PIR, um interruptor de luz, a presença de um celular — trazem, cada um, evidência parcial. Você mesmo estima as probabilidades, então comece simples e ajuste.',
          'Adicione um atraso de desligamento (delay off) ao sensor binário template fundido para que pequenas lacunas entre os relatos dos sensores não mudem um cômodo para “desocupado”. Sensores binários template aceitam delay_on e delay_off em YAML e em “Opções adicionais” no auxiliar da interface.',
          'Trate as entradas offline de forma deliberada: uma entidade template está disponível por padrão a menos que você configure um template de disponibilidade, então um sensor de origem offline simplesmente não passa no teste de “ligado”. Verifique a disponibilidade das fontes no template se uma entrada ausente não puder ser lida como “sem atividade”.',
          'Para a fusão ambiental, o auxiliar Min/Max combina dois ou mais sensores com a mesma unidade em média, mediana, mínimo ou máximo (auxiliar da interface ou YAML).',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: 'Mais sinais: BLE, sensoriamento Wi-Fi e Matter',
        content:
          '**Radar e PIR são o par inicial habitual, e outros sinais podem agregar indícios: rastreamento de dispositivos Bluetooth Low Energy (BLE), sensoriamento Wi-Fi, sensores ultrassônicos e sensores de ocupação Matter, cada um com limites.**',
        items: [
          'BLE: a [integração comunitária Bermuda](https://github.com/agittins/bermuda) (lido em 22 de dezembro de 2026) rastreia dispositivos Bluetooth por área usando proxies Bluetooth do ESPHome, e o README diz que a localização de dispositivos por área funciona razoavelmente bem. Ela vê um aparelho que alguém carrega, não uma pessoa, então serve como indício adicional, não como único sinal de presença.',
          'Sensoriamento Wi-Fi: o [IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/) consta como padrão ativo para sensoriamento WLAN, aprovado em 28 de maio de 2025 e publicado em 26 de setembro de 2025 (página da IEEE SA, lido em 22 de dezembro de 2026). Um padrão publicado não significa produtos que você possa fundir hoje, e este artigo não cobre uma integração do Home Assistant para ele.',
          'Matter: o [cluster Matter de detecção de ocupação](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml) (modelo de dados, revisão 4, lido em 22 de dezembro de 2026) define os tipos de sensor PIR, ultrassônico, PIR e ultrassônico combinados e contato físico, com atributos de atraso para a mudança de ocupado para desocupado. Um sensor de ocupação Matter informa um único valor; confira o que o fabricante documenta sobre como ele foi combinado.',
          'Câmeras e microfones podem agregar indícios, mas capturam imagens ou som. Use-os por último e só onde um sinal sem câmera não basta (veja o guia de câmeras de segurança com IA local).',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites, segurança e privacidade',
        content:
          '**A fusão combina indícios; não corrige entradas erradas, e dados de presença descrevem pessoas em casa, então trate com cuidado posição, uso em segurança e armazenamento.**',
        items: [
          'Erros compartilhados: um [artigo da ZimaSpace](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection) (14 de agosto de 2026, lido em 22 de dezembro de 2026) observa que a fusão não corrige erros correlacionados, como um cômodo atribuído errado ou uma queda de rede que atrasa todas as entradas. Corrija primeiro a posição: o guia da SONOFF sugere manter vários sensores de presença a pelo menos 1,5 m e não voltados um para o outro.',
          'Animais de estimação: a FAQ da TP-Link citada acima diz que o movimento de animais pode disparar o PIR e o radar do Tapo T150 ao mesmo tempo, então uma regra E não elimina esses disparos (leitura da PromptQuorum). Teste a instalação com os animais no cômodo.',
          'Não é um dispositivo de segurança: a PromptQuorum não recomenda um sensor de presença fundido como única entrada para alarmes, aquecimento ou outras funções de segurança. É uma precaução, não aconselhamento jurídico nem elétrico.',
          'Privacidade: a [wiki da Seeed Studio](https://wiki.seeedstudio.com/mmwave_radar_Intro/) (lido em 22 de dezembro de 2026) diz que o radar mmWave não captura imagens identificáveis. Ainda assim, o histórico de ocupação pode mostrar quando há pessoas em casa, e o radar LD2450 informa posições X/Y segundo a [documentação do ESPHome](https://esphome.io/components/sensor/ld2450/). Mantenha esses dados locais quando puder. Isto não é aconselhamento jurídico.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Preciso de hardware especial para fusão de sensores?', a: 'Não — é um padrão de lógica de automação construído com sensores de template e gatilhos multicondição padrão do Home Assistant, combinando os sensores que você já tem.' },
          { q: 'Qual é o exemplo mais simples de fusão de sensores para começar?', a: 'Combinar um sensor de presença por radar com um sensor de movimento PIR para ocupação é um ponto de partida comum, pois resolve a limitação do PIR de não perceber uma pessoa parada. O Tapo T150 da TP-Link oferece um modo híbrido de radar mais PIR como exemplo pronto.' },
          { q: 'A fusão de sensores adiciona complexidade perceptível à automação?', a: 'Alguma: você escreve um sensor de template com lógica combinada em vez de apontar uma automação diretamente para um sensor. Em automações importantes, como notificações de segurança, ela pode reduzir disparos falsos, mas a regra escolhida decide qual erro cai.' },
          { q: 'Posso fundir o raciocínio de um LLM local com dados de sensores?', a: 'Sim — uma vez que os dados de sensores fundidos são expostos como uma entidade padrão do Home Assistant, uma automação com LLM (veja o guia de automações com IA) pode raciocinar sobre eles da mesma forma que faria com qualquer outro sensor, potencialmente adicionando lógica com mais contexto.' },
          { q: 'Isso é a mesma coisa que um gêmeo digital da casa?', a: 'Relacionado, mas mais restrito — a fusão de sensores combina alguns sensores para uma decisão de automação específica. Um gêmeo digital (veja esse guia) é um modelo mais amplo e contínuo do estado de toda a casa do qual várias automações podem se beneficiar.' },
          { q: 'Quando devo usar o sensor bayesiano em vez de um sensor template?', a: 'Use um sensor template quando uma regra E/OU simples resolve a lógica. Use o sensor binário bayesiano quando vários sinais imperfeitos trazem, cada um, evidência parcial e você quer ponderá-los pela confiabilidade — ele exige uma probabilidade a priori e probabilidades por observação que você mesmo estima.' },
          { q: 'O que acontece com um sensor fundido quando uma entrada fica offline?', a: 'Por padrão, um sensor template continua disponível e uma entrada offline simplesmente não cumpre sua condição, então o resultado fundido pode estar errado sem nenhum aviso. Adicione um template de disponibilidade ou verifique os estados das entradas se o resultado não puder ser confiável enquanto faltar uma entrada.' },
          { q: 'A fusão de sensores funciona com animais de estimação?', a: 'Não automaticamente. A FAQ de suporte da TP-Link para o Tapo T150 diz que o movimento de animais pode disparar o PIR e o radar ao mesmo tempo, então exigir os dois não elimina esses disparos (leitura da PromptQuorum). Teste com os animais no cômodo e ajuste posição, sensibilidade e atraso de desligamento.' },
          { q: 'Como funciona a fusão de sensores de segurança e ela pode disparar um alarme?', a: 'A fusão de sensores de segurança costuma combinar um contato de porta com movimento, radar ou detecção de pessoas por câmera, de modo que uma notificação dispare quando coincidem. Exigir concordância pode perder uma entrada real que a câmera não vê, então para tudo que envolva segurança avise com qualquer um dos sinais. A PromptQuorum não recomenda um sensor fundido como única entrada para alarmes, aquecimento ou outras funções de segurança; é uma precaução, não aconselhamento jurídico nem elétrico.' },
          { q: 'Que sinais extras posso somar ao radar e ao PIR?', a: 'Contatos de porta, sensores de luz, rastreamento de dispositivos BLE (por exemplo a integração Bermuda) e sensores de ocupação Matter podem agregar indícios. O sensoriamento Wi-Fi tem um padrão publicado (IEEE 802.11bf-2025), mas este artigo não cobre uma integração do Home Assistant para ele.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Detecção de presença por radar: ocupação do cômodo sem câmera](/pt/smart-home/radar-presence-sensing-no-camera) — o sensor mais comumente fundido com a detecção de movimento',
          '[Gêmeo digital da casa explicado](/pt/smart-home/home-digital-twin-explained) — o modelo mais amplo do estado de toda a casa',
          '[Automações residenciais mais inteligentes com um LLM local](/pt/smart-home/ai-automations-local-llm) — raciocinando sobre dados de sensores fundidos',
          '[Câmeras de segurança com IA local com Frigate](/pt/smart-home/local-ai-security-camera) — o lado da câmera na fusão focada em segurança',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Fusão de sensores na casa inteligente: radar e PIR (2026)',
      description:
        'Fusão de sensores em casa: como regras de radar, PIR e contato de porta trocam alarmes falsos por eventos perdidos, e onde a fusão deixa de ajudar.',
      url: 'https://www.promptquorum.com/pt/smart-home/sensor-fusion-smart-home',
      inLanguage: 'pt-BR',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: 'Fusão de sensores' },
        { '@type': 'Thing', name: 'Confiabilidade da automação residencial' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [
        { '@type': 'Question', name: 'Preciso de hardware especial para fusão de sensores?', acceptedAnswer: { '@type': 'Answer', text: 'Não — é um padrão de lógica de automação construído com sensores de template e gatilhos multicondição padrão do Home Assistant, combinando os sensores que você já tem.' } },
        { '@type': 'Question', name: 'Qual é o exemplo mais simples de fusão de sensores para começar?', acceptedAnswer: { '@type': 'Answer', text: 'Combinar um sensor de presença por radar com um sensor de movimento PIR para ocupação é um ponto de partida comum, pois resolve a limitação do PIR de não perceber uma pessoa parada. O Tapo T150 da TP-Link oferece um modo híbrido de radar mais PIR como exemplo pronto.' } },
        { '@type': 'Question', name: 'A fusão de sensores adiciona complexidade perceptível à automação?', acceptedAnswer: { '@type': 'Answer', text: 'Alguma: você escreve um sensor de template com lógica combinada em vez de apontar uma automação diretamente para um sensor. Em automações importantes, como notificações de segurança, ela pode reduzir disparos falsos, mas a regra escolhida decide qual erro cai.' } },
        { '@type': 'Question', name: 'Posso fundir o raciocínio de um LLM local com dados de sensores?', acceptedAnswer: { '@type': 'Answer', text: 'Sim — uma vez que os dados de sensores fundidos são expostos como uma entidade padrão do Home Assistant, uma automação com LLM (veja o guia de automações com IA) pode raciocinar sobre eles da mesma forma que faria com qualquer outro sensor, potencialmente adicionando lógica com mais contexto.' } },
        { '@type': 'Question', name: 'Isso é a mesma coisa que um gêmeo digital da casa?', acceptedAnswer: { '@type': 'Answer', text: 'Relacionado, mas mais restrito — a fusão de sensores combina alguns sensores para uma decisão de automação específica. Um gêmeo digital (veja esse guia) é um modelo mais amplo e contínuo do estado de toda a casa do qual várias automações podem se beneficiar.' } },
        { '@type': 'Question', name: 'Quando devo usar o sensor bayesiano em vez de um sensor template?', acceptedAnswer: { '@type': 'Answer', text: 'Use um sensor template quando uma regra E/OU simples resolve a lógica. Use o sensor binário bayesiano quando vários sinais imperfeitos trazem, cada um, evidência parcial e você quer ponderá-los pela confiabilidade — ele exige uma probabilidade a priori e probabilidades por observação que você mesmo estima.' } },
        { '@type': 'Question', name: 'O que acontece com um sensor fundido quando uma entrada fica offline?', acceptedAnswer: { '@type': 'Answer', text: 'Por padrão, um sensor template continua disponível e uma entrada offline simplesmente não cumpre sua condição, então o resultado fundido pode estar errado sem nenhum aviso. Adicione um template de disponibilidade ou verifique os estados das entradas se o resultado não puder ser confiável enquanto faltar uma entrada.' } },
        { '@type': 'Question', name: 'A fusão de sensores funciona com animais de estimação?', acceptedAnswer: { '@type': 'Answer', text: 'Não automaticamente. A FAQ de suporte da TP-Link para o Tapo T150 diz que o movimento de animais pode disparar o PIR e o radar ao mesmo tempo, então exigir os dois não elimina esses disparos (leitura da PromptQuorum). Teste com os animais no cômodo e ajuste posição, sensibilidade e atraso de desligamento.' } },
        { '@type': 'Question', name: 'Como funciona a fusão de sensores de segurança e ela pode disparar um alarme?', acceptedAnswer: { '@type': 'Answer', text: 'A fusão de sensores de segurança costuma combinar um contato de porta com movimento, radar ou detecção de pessoas por câmera, de modo que uma notificação dispare quando coincidem. Exigir concordância pode perder uma entrada real que a câmera não vê, então para tudo que envolva segurança avise com qualquer um dos sinais. A PromptQuorum não recomenda um sensor fundido como única entrada para alarmes, aquecimento ou outras funções de segurança; é uma precaução, não aconselhamento jurídico nem elétrico.' } },
        { '@type': 'Question', name: 'Que sinais extras posso somar ao radar e ao PIR?', acceptedAnswer: { '@type': 'Answer', text: 'Contatos de porta, sensores de luz, rastreamento de dispositivos BLE (por exemplo a integração Bermuda) e sensores de ocupação Matter podem agregar indícios. O sensoriamento Wi-Fi tem um padrão publicado (IEEE 802.11bf-2025), mas este artigo não cobre uma integração do Home Assistant para ele.' } },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-ar.webp',
    title: 'دمج بيانات الاستشعار في المنزل الذكي: رادار وPIR (2026)',
    seoTitle: 'دمج بيانات الاستشعار في المنزل الذكي: رادار وPIR (2026)',
    intro:
      'دمج بيانات الاستشعار (Sensor Fusion) يعني الجمع بين عدة أنواع من أجهزة الاستشعار — الحركة، الرادار، التلامس، الكاميرا، الصوت — في قرار أتمتة واحد، بدلًا من الاعتماد على جهاز استشعار واحد فقط. وبحسب القاعدة المختارة، قد يقلل الإنذارات الخاطئة أو الأحداث الفائتة، وعادةً على حساب الآخر. يشرح هذا المقال النمط مستخدمًا كشف الإشغال بالرادار مع الحركة مثالًا أساسيًا، وكيفية بنائه في Home Assistant، والحالات التي لا يفيد فيها.',
    metaDescription:
      'دمج بيانات الاستشعار في المنزل الذكي: كيف تبادل قواعد الرادار وPIR وملامس الباب الإنذارات الخاطئة بالأحداث الفائتة، ومتى يتوقف الدمج عن الفائدة.',
    twitterDescription:
      'اشتراط توافق المستشعرات قد يقلل الإنذارات الخاطئة لكنه قد يفوّت أحداثًا حقيقية، وقبول أي إشارة يفعل العكس. كيف تختار قاعدة الدمج.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience:
      'مستخدمو Home Assistant الذين يبنون أتمتة تحتاج إلى تقليل المشغّلات الخاطئة',
    primaryTerm: 'دمج بيانات الاستشعار في المنزل الذكي',
    targetKeywords: [
      'دمج بيانات الاستشعار في المنزل الذكي',
      'دمج أجهزة الاستشعار لتحسين الدقة',
      'تقليل الإيجابيات الخاطئة home assistant',
      'منطق أتمتة متعدد أجهزة الاستشعار',
      'الجمع بين الرادار وجهاز استشعار الحركة',
    ],
    leadAnswerBlock:
      '**دمج بيانات الاستشعار يجمع عدة أنواع من المستشعرات في قرار أتمتة واحد، مثل إبقاء الغرفة «مشغولة» ما دام الرادار يرى حضورًا رغم هدوء مستشعر PIR. اشتراط التوافق يميل إلى تقليل الإنذارات الخاطئة لكنه قد يفوّت أحداثًا حقيقية، وقبول أي إشارة يفعل العكس.**',
    quickAnswerTop: {
      ar: {
        question: 'كيف يحسّن الجمع بين عدة أجهزة استشعار دقة أتمتة المنزل؟',
        answer:
          'لكل نوع من المستشعرات طريقته في الخطأ: فمستشعر الحركة PIR قد لا يلتقط شخصًا جالسًا دون حركة، والرادار قد يتفاعل مع حركة أخرى مثل المراوح أو الحيوانات الأليفة، ومستشعر التلامس لا يعرف سوى الفتح أو الإغلاق. دمج بيانات الاستشعار هو القاعدة التي تجمعها، وهذه القاعدة هي التي تحدد أي خطأ تقايضه بالآخر. اشتراط التوافق يميل إلى تقليل الإنذارات الخاطئة لكنه قد يفوّت أحداثًا حقيقية، وقبول أي إشارة يفعل العكس. وتصف وثائق Bayesian في Home Assistant المقايضة نفسها لعتبتها: القيم الأعلى تقلل الإيجابيات الخاطئة وتزيد السلبيات الخاطئة.',
        bullets: [
          'لكل نوع من المستشعرات أنماط فشل خاصة به عند استخدامه بمفرده',
          'اشتراط التوافق يميل إلى تقليل الإنذارات الخاطئة لكنه قد يفوّت أحداثًا حقيقية',
          'قبول أي إشارة يفعل العكس: أحداث فائتة أقل وإنذارات خاطئة أكثر',
          'يُبنى بمستشعرات القوالب أو المشغّلات متعددة الشروط القياسية في Home Assistant',
        ],
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'لماذا لا يكفي جهاز استشعار واحد', anchor: 'why-one-sensor-fails' },
      { label: 'بناء أتمتة دمج بيانات الاستشعار', anchor: 'building-fusion' },
      { label: 'أنماط الدمج الشائعة', anchor: 'common-patterns' },
      { label: 'اختيار قاعدة الدمج', anchor: 'fusion-rules' },
      { label: 'الدمج الموزون والمتانة', anchor: 'weighted-fusion' },
      { label: 'إشارات إضافية: BLE وWi-Fi وMatter', anchor: 'more-signals' },
      { label: 'الحدود والسلامة والخصوصية', anchor: 'limits' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'دمج بيانات الاستشعار يجمع عدة أنواع من المستشعرات (الرادار، الحركة، التلامس، الكاميرا) في قرار أتمتة واحد، وتحدد القاعدة المختارة ما إذا كانت الإنذارات الخاطئة أم الأحداث الفائتة هي التي تنخفض.' },
      { type: 'plain-terms', content: 'قد يخطئ جهاز استشعار واحد بطريقته الخاصة: مستشعر الحركة قد لا يلتقط شخصًا جالسًا دون حركة، ومستشعر الباب لا يعرف من فتحه. دمج بيانات الاستشعار يعني كتابة أتمتة تفحص أكثر من مستشعر. فإن تصرفت عند توافقها فقط مالت إلى إنذارات خاطئة أقل لكنها قد تفوّت أحداثًا حقيقية، وإن تصرفت عند تفعيل أي منها فاتها أقل لكن قد تزيد الإنذارات الخاطئة.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'لكل نوع من المستشعرات أنماط فشل خاصة به؛ الدمج يجمعها لكنه لا يزيلها',
          'قاعدة الدمج تقايض خطأً بآخر: اشتراط التوافق يميل إلى تقليل الإنذارات الخاطئة لكنه قد يفوّت أحداثًا حقيقية، وقبول أي إشارة يفعل العكس',
          'يُبنى بشروط أتمتة قياسية في Home Assistant (مشغّلات متعددة الشروط أو مستشعرات قوالب) دون أجهزة خاصة',
          'النمط الشائع: الرادار + PIR للإشغال، مع تأخير إيقاف حتى لا تحوّل فجوة قصيرة الغرفة إلى «فارغة»',
          'عند وجود عدة إشارات غير مثالية، يوزّن مستشعر Bayesian الثنائي كل إشارة بحسب موثوقيتها بدلًا من قواعد AND/OR الثابتة',
          'إشارات إضافية مثل BLE واستشعار Wi-Fi (IEEE 802.11bf) أو مستشعرات الإشغال في Matter قد تضيف أدلة لكن لكلٍّ منها حدوده',
          'الدمج لا يصلح سوء التركيب ولا الحيوانات الأليفة ولا الأخطاء التي تشترك فيها كل المدخلات؛ وسجل الإشغال قد يكشف متى يكون الناس في المنزل، فتحقق من مكان تخزينه',
          'راجع دليل استشعار الحضور بالرادار لمعرفة نوع جهاز الاستشعار الأكثر دمجًا مع كشف الحركة',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: 'لماذا لا يكفي جهاز استشعار واحد',
        content:
          '**لكل نوع من المستشعرات نقطة عمياء محددة: مستشعرات الحركة PIR قد لا تلتقط الشاغلين الساكنين، والرادار قد يتفاعل مع حركة أخرى مثل المراوح أو الحيوانات الأليفة، ومستشعرات التلامس لا تحدد من شغّلها، والكاميرات تلتقط صورًا، مما يثير أسئلة خصوصية لا تثيرها المستشعرات بلا كاميرا.**',
        items: [
          'أتمتة إشغال تعتمد على PIR فقط قد تطفئ الأضواء على شخص جالس دون حركة. تفيد [مقالة تقنية من Texas Instruments](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB) (مايو 2018، قُرئ في 22 ديسمبر 2026) بأن مستشعرات PIR والموجات فوق الصوتية تفتقر إلى الدقة اللازمة لكشف حركات صغيرة مثل الكتابة أو التنفس؛ وTI تبيع شرائح رادار، فاقرأها بوصفها وجهة نظر الشركة المصنّعة.',
          'أتمتة تعتمد على الرادار فقط قد تسجل حركة أخرى. يذكر [دليل SONOFF لمستشعرات الحضور](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide) (قُرئ في 22 ديسمبر 2026) المراوح والستائر ومكيفات الهواء وغسالات الملابس والحيوانات الأليفة وروبوتات الكنس والغرف المجاورة خلف جدران رقيقة مصادرَ محتملة لتشغيل خاطئ في مستشعره.',
          'مستشعر التلامس يبلّغ عن الفتح أو الإغلاق فقط، لا عمّن فتح الباب ولا عمّا إذا مرّ أحد.',
          'الاعتماد على مستشعر واحد يعني وراثة نمط فشله في كل أتمتة مبنية عليه.',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: 'بناء أتمتة دمج بيانات الاستشعار',
        content:
          '**في Home Assistant يُبنى دمج بيانات الاستشعار عادةً مستشعرًا ثنائيًا قائمًا على قالب يجمع حالات مستشعرين مصدريْن أو أكثر بمنطق AND/OR، ثم تتعامل معه الأتمتة اللاحقة بوصفه مشغّلًا واحدًا.**',
        items: [
          'قد يبلّغ مستشعر قالب أساسي لدمج الإشغال عن «مشغول» عندما يكون مستشعر الرادار نشطًا أو عندما يكون مستشعر PIR قد عمل خلال الدقائق الأخيرة. تغطي قاعدة OR هذه الكشف الفوري وحالة الشاغل الساكن؛ والثمن أن قراءة رادار خاطئة وحدها قد تُبقي الغرفة مشغولة.',
          'في إشعارات الأمن، اشتراط توافق مستشعر تلامس (فتح الباب) وحدث كشف أشخاص بالكاميرا (راجع دليل كاميرات الأمن المحلية بالذكاء الاصطناعي) يميل إلى تقليل الإنذارات الخاطئة. والثمن أن دخولًا حقيقيًا لم تره الكاميرا لن تبلّغ عنه هذه القاعدة، فلكل ما يتعلق بالسلامة نبّه عند أي من الإشارتين.',
          'أبقِ منطق الدمج في مستشعر قالب واحد بدلًا من تكرار المنطق متعدد الشروط في عدة أتمتات منفصلة. هذا يسهّل ضبطه لاحقًا.',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: 'أنماط الدمج الشائعة',
        content:
          '**أشيع أنماط الدمج هي الإشغال (الرادار + الحركة)، والأمن (التلامس + كشف الكاميرا)، والبيئة (متوسط عدة مستشعرات حرارة أو رطوبة لتخفيف انحياز موضع مستشعر واحد).**',
        items: [
          'الإشغال: الرادار لكشف الأشخاص الساكنين وPIR للاستجابة الفورية للحركة، يُجمعان لتتفاعل أتمتة الإضاءة بسرعة ولا تنطفئ على شخص جالس دون حركة.',
          'الأمن: مستشعرات تلامس الأبواب والنوافذ مع كشف الأشخاص بالكاميرا، فيصدر إشعار عندما يتوافق حدث دخول مادي مع تأكيد مرئي. وقد تكتم قاعدة AND حدثًا حقيقيًا إذا فاته أحد المدخلات.',
          'البيئة: حساب متوسط عدة مستشعرات حرارة في غرفة لتقليل أثر مستشعر وُضع في تيار هواء أو قرب مصدر حرارة، فتحصل أتمتة التكييف على قراءة أكثر تمثيلًا.',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: 'اختيار قاعدة الدمج',
        content:
          '**القاعدة هي التي تحدد أي خطأ تقبله: قبول أي إشارة (OR) يميل إلى تفويت أحداث حقيقية أقل لكنه قد يزيد الإنذارات الخاطئة، واشتراط الاثنتين معًا (AND) يميل إلى تقليل الإنذارات الخاطئة لكنه قد يفوّت أحداثًا حقيقية، والتأخير أو زمن الإبقاء يحدد سرعة تغيّر النتيجة.**',
        items: [
          'قاعدة OR: تُعد الغرفة مشغولة عندما يبلّغ الرادار أو PIR عن حضور. تناسب الإضاءة، حيث يزعج الكشف الفائت أكثر من ضوء يبقى مضاءً وقتًا أطول قليلًا. يشير [دليل ESP32 عن mmWave وPIR](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/) (قُرئ في 22 ديسمبر 2026) إلى أن دمج OR لا يزيل الإيجابيات الخاطئة للرادار: ستارة أو مروحة تجعل الرادار يبلّغ عن حضور تظل تشغّل المستشعر المدمج.',
          'PIR يهيّئ والرادار يُبقي: يصف الدليل نفسه نمطًا أكثر صرامة يبدأ فيه تشغيل PIR الإشغال ثم يُبقيه الرادار حتى يصبح المستشعران خاليين. والمقايضة التي يذكرها هي أن PIR يجب أن يرى الدخول، وإلا لا يتهيأ المنطق أبدًا.',
          'قاعدة AND أو عتبة عالية: التصرف فقط عند توافق الاثنين يميل إلى تقليل الإنذارات الخاطئة لكنه قد يفوّت أحداثًا حقيقية. تقول [وثائق Bayesian في Home Assistant](https://www.home-assistant.io/integrations/bayesian/) (قُرئ في 22 ديسمبر 2026) الشيء نفسه عن عتبة الاحتمال: القيم الأعلى تقلل الإيجابيات الخاطئة وتزيد السلبيات الخاطئة.',
          'تأخير الإيقاف لكل غرفة: يقترح دليل ESP32 نقاط بداية من 5 إلى 15 ثانية في الممر ومن 30 إلى 120 ثانية في غرفة النوم، مع إبقاء تأخير منفصل أطول في Home Assistant قبل إطفاء الضوء. في ESPHome تؤدي [مرشحات المستشعر الثنائي](https://esphome.io/components/binary_sensor/) مثل delayed_off ذلك على الجهاز نفسه؛ وللمستشعرات الثنائية القائمة على القوالب في Home Assistant خيار delay_off.',
          'ملامس الباب بوصفه دليلًا: يصف [منشور في مجتمع Home Assistant](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327) (22 يوليو 2026، قُرئ في 22 ديسمبر 2026) تكاملًا مخصصًا يعد الباب الذي بقي مغلقًا منذ آخر مرة رُئي فيها شخص دليلًا على أن الغرفة ما زالت مشغولة. هذا وصف المشروع لنفسه، ولم تختبره PromptQuorum.',
          'أبقِ المستشعرات الخام كيانات منفصلة بجانب المستشعر المدمج، لتعرف أي مدخل تسبب في نتيجة خاطئة. ادمج على الجهاز في ESPHome عندما تكون القاعدة بسيطة، أو في Home Assistant عندما تشمل عدة تكاملات.',
          'مثال منتج: يقدّم TP-Link Tapo T150 وضعًا هجينًا يجمع الرادار وPIR. تقول [الأسئلة الشائعة للدعم لدى TP-Link](https://www.tp-link.com/ar/support/faq/5066/) (بتاريخ 15 ديسمبر 2026، قُرئ في 22 ديسمبر 2026) إن آلية الدمج لديه تتطلب أن يعمل مستشعر PIR ورادار الموجات المليمترية معًا لتأكيد الحضور، وإنه لا يمكنه ضمان مراقبة متسقة أثناء النوم.',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: 'الدمج الموزون والمتانة',
        content:
          '**عندما لا تكفي قواعد AND/OR البسيطة، يوزّن مستشعر Bayesian الثنائي في Home Assistant المستشعرات احتماليًا: كل ملاحظة ترفع الاحتمال أو تخفضه، ويتحول المستشعر إلى وضع التشغيل عندما يتجاوز عتبة محددة.**',
        items: [
          'مستشعر Bayesian الثنائي: تحدد احتمالًا مسبقًا (prior، أي الاحتمال الأساسي)، ثم تمنح كل ملاحظة (حالة أو نطاقًا رقميًا أو قالبًا) قيمتي prob_given_true وprob_given_false. يتحول المستشعر إلى وضع التشغيل عندما يتجاوز الاحتمال الناتج probability_threshold (الافتراضي 0.5). يمكن إعداده من الواجهة (نسب مئوية) أو عبر YAML (قيم من 0 إلى 1).',
          'اختر منطق القالب الثابت عندما تُختصر القاعدة في جملة واحدة (الرادار OR تشغيل PIR حديث). واختر مستشعر Bayesian عندما تقدّم عدة إشارات غير مثالية — الرادار وPIR ومفتاح الإضاءة ووجود الهاتف — دليلًا جزئيًا كلٌّ على حدة. أنت من يقدّر الاحتمالات بنفسك، فابدأ ببساطة ثم اضبط.',
          'أضف تأخير الإيقاف (delay off) إلى المستشعر الثنائي المدمج المعتمد على القالب حتى لا تحوّل الفجوات القصيرة بين تقارير المستشعرات الغرفة إلى «غير مشغولة». تدعم المستشعرات الثنائية القائمة على القوالب delay_on وdelay_off في YAML وضمن «خيارات إضافية» في مساعد الواجهة.',
          'تعامل مع المدخلات غير المتصلة بشكل متعمد: كيان القالب متاح افتراضيًا ما لم تضبط قالب توفر (availability)، لذا فإن المستشعر المصدر غير المتصل لا يجتاز ببساطة اختبار «التشغيل». تحقق من توفر المصادر داخل القالب إذا كان لا يجوز قراءة المدخل المفقود على أنه «لا نشاط».',
          'لدمج البيانات البيئية، يجمع مساعد Min/Max مستشعرين أو أكثر بنفس الوحدة في متوسط أو وسيط أو حد أدنى أو حد أقصى (مساعد الواجهة أو YAML).',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: 'إشارات إضافية: BLE وWi-Fi وMatter',
        content:
          '**الرادار وPIR هما الثنائي المعتاد للبداية، وقد تضيف إشارات أخرى أدلة: تتبع أجهزة Bluetooth Low Energy (BLE)، واستشعار Wi-Fi، ومستشعرات الموجات فوق الصوتية، ومستشعرات الإشغال في Matter، ولكلٍّ منها حدوده.**',
        items: [
          'BLE: يتتبع [تكامل Bermuda](https://github.com/agittins/bermuda) من المجتمع (قُرئ في 22 ديسمبر 2026) أجهزة Bluetooth بحسب المنطقة باستخدام وسائط Bluetooth في ESPHome، ويذكر ملف README أن تحديد موقع الجهاز بحسب المنطقة يعمل بشكل جيد إلى حد معقول. هو يرى جهازًا يحمله شخص لا الشخص نفسه، فيناسب دليلًا إضافيًا لا إشارة الحضور الوحيدة.',
          'استشعار Wi-Fi: يُدرج [IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/) معيارًا ساريًا لاستشعار الشبكات اللاسلكية المحلية، اعتُمد في 28 مايو 2025 ونُشر في 26 سبتمبر 2025 (صفحة IEEE SA، قُرئ في 22 ديسمبر 2026). صدور معيار لا يعني وجود منتجات يمكن دمجها اليوم، ولا يغطي هذا المقال تكاملًا في Home Assistant له.',
          'Matter: تعرّف [مجموعة Matter لاستشعار الإشغال](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml) (نموذج البيانات، المراجعة 4، قُرئ في 22 ديسمبر 2026) أنواع المستشعرات PIR والموجات فوق الصوتية والجمع بينهما والتلامس المادي، مع سمات تأخير للانتقال من مشغول إلى غير مشغول. مستشعر الإشغال في Matter يبلّغ بقيمة واحدة، فتحقق مما توثقه الشركة المصنّعة عن طريقة جمعه.',
          'الكاميرات والميكروفونات قد تضيف أدلة لكنها تلتقط صورًا أو صوتًا. استخدمها أخيرًا وفقط حين لا تكفي إشارة بلا كاميرا (راجع دليل كاميرات الأمن المحلية بالذكاء الاصطناعي).',
        ],
      },
      limits: {
        id: 'limits',
        title: 'الحدود والسلامة والخصوصية',
        content:
          '**الدمج يجمع الأدلة ولا يصحح المدخلات الخاطئة، وبيانات الحضور تصف أشخاصًا في بيوتهم، فتعامل بعناية مع موضع التركيب واستخدامه في السلامة وطريقة التخزين.**',
        items: [
          'أخطاء مشتركة: تشير [مقالة ZimaSpace](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection) (14 أغسطس 2026، قُرئ في 22 ديسمبر 2026) إلى أن الدمج لا يستطيع إصلاح الأخطاء المترابطة، مثل إسناد غرفة خاطئة أو انقطاع شبكة يؤخر كل المدخلات. أصلح الموضع أولًا: يقترح دليل SONOFF إبقاء عدة مستشعرات حضور على مسافة 1.5 م على الأقل وعدم توجيهها نحو بعضها.',
          'الحيوانات الأليفة: تقول الأسئلة الشائعة لدى TP-Link المذكورة أعلاه إن حركة الحيوانات الأليفة قد تشغّل PIR والرادار معًا في Tapo T150، فلا تزيل قاعدة AND هذا التشغيل (قراءة PromptQuorum). اختبر الإعداد بوجود الحيوانات في الغرفة.',
          'ليس جهاز سلامة: لا توصي PromptQuorum باستخدام مستشعر حضور مدمج مدخلًا وحيدًا للإنذارات أو التدفئة أو وظائف السلامة الأخرى. هذا احتياط وليس استشارة قانونية أو كهربائية.',
          'الخصوصية: يذكر [ويكي Seeed Studio](https://wiki.seeedstudio.com/mmwave_radar_Intro/) (قُرئ في 22 ديسمبر 2026) أن رادار mmWave لا يلتقط صورًا يمكن التعرف على أصحابها. ومع ذلك قد يكشف سجل الإشغال متى يكون الناس في المنزل، ويبلّغ رادار LD2450 عن مواضع X/Y بحسب [وثائق ESPHome](https://esphome.io/components/sensor/ld2450/). أبقِ هذه البيانات محليةً ما أمكن. هذا ليس استشارة قانونية.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل أحتاج إلى أجهزة خاصة لدمج بيانات الاستشعار؟', a: 'لا — إنه نمط منطق أتمتة يُبنى باستخدام أجهزة استشعار قوالب قياسية في Home Assistant ومشغّلات متعددة الشروط، تجمع بين أي أجهزة استشعار تمتلكها بالفعل.' },
          { q: 'ما هو أبسط مثال لدمج بيانات الاستشعار للبدء به؟', a: 'الجمع بين مستشعر حضور بالرادار ومستشعر حركة PIR لكشف الإشغال نقطة انطلاق شائعة، لأنه يعالج قيد PIR في عدم التقاط الشخص الساكن. ويقدّم TP-Link Tapo T150 وضعًا هجينًا من الرادار وPIR مثالًا جاهزًا.' },
          { q: 'هل يضيف دمج بيانات الاستشعار تعقيدًا ملحوظًا للأتمتة؟', a: 'بعض الشيء: تكتب مستشعر قالب بمنطق مدمج بدلًا من توجيه أتمتة إلى مستشعر واحد مباشرة. وفي الأتمتة المهمة مثل إشعارات الأمن قد يقلل المشغّلات الخاطئة، لكن القاعدة المختارة هي التي تحدد أي خطأ ينخفض.' },
          { q: 'هل يمكنني دمج استدلال نموذج لغوي محلي مع بيانات الاستشعار؟', a: 'نعم — بمجرد أن تُعرض بيانات الاستشعار المدمجة ككيان قياسي في Home Assistant، يمكن لأتمتة نموذج لغوي (راجع دليل أتمتة الذكاء الاصطناعي) أن تستدل عليها بنفس طريقة أي جهاز استشعار آخر، وربما تضيف منطقًا أكثر وعيًا بالسياق فوقها.' },
          { q: 'هل هذا نفس التوأم الرقمي للمنزل؟', a: 'مرتبط لكنه أضيق نطاقًا — دمج بيانات الاستشعار يجمع بين عدد قليل من أجهزة الاستشعار لقرار أتمتة واحد محدد. التوأم الرقمي (راجع ذلك الدليل) هو نموذج أوسع ومستمر لحالة المنزل بأكمله يمكن أن تستمد منه أتمتة عديدة.' },
          { q: 'متى أستخدم مستشعر Bayesian بدلًا من مستشعر القالب؟', a: 'استخدم مستشعر القالب عندما تغطي قاعدة AND/OR بسيطة المنطق. واستخدم مستشعر Bayesian الثنائي عندما تقدّم عدة إشارات غير مثالية دليلًا جزئيًا كلٌّ على حدة وتريد توزينها بحسب موثوقيتها — فهو يحتاج إلى احتمال مسبق واحتمالات لكل ملاحظة تقدّرها بنفسك.' },
          { q: 'ماذا يحدث للمستشعر المدمج عندما ينقطع اتصال أحد مستشعرات المدخل؟', a: 'افتراضيًا يبقى مستشعر القالب متاحًا ولا يستوفي المدخل غير المتصل شرطه ببساطة، لذا قد تكون النتيجة المدمجة خاطئة دون أي تحذير. أضف قالب توفر أو تحقق من حالات المدخلات إذا كان لا يجوز الوثوق بالنتيجة أثناء غياب أحد المدخلات.' },
          { q: 'هل يعمل دمج بيانات الاستشعار مع الحيوانات الأليفة؟', a: 'ليس تلقائيًا. تقول الأسئلة الشائعة للدعم لدى TP-Link عن Tapo T150 إن حركة الحيوانات الأليفة قد تشغّل PIR والرادار معًا، فاشتراط توافقهما لا يزيل هذا التشغيل (قراءة PromptQuorum). اختبر بوجود الحيوانات في الغرفة واضبط الموضع والحساسية وتأخير الإيقاف.' },
          { q: 'كيف يعمل دمج مستشعرات الأمن، وهل يمكنه تشغيل إنذار؟', a: 'يجمع دمج مستشعرات الأمن عادةً ملامس باب مع الحركة أو الرادار أو كشف الأشخاص بالكاميرا، فيصدر إشعار عندما تتوافق. وقد يفوّت اشتراط التوافق دخولًا حقيقيًا لا تراه الكاميرا، فلكل ما يتعلق بالسلامة نبّه عند أي من الإشارتين. لا توصي PromptQuorum باستخدام مستشعر مدمج مدخلًا وحيدًا للإنذارات أو التدفئة أو وظائف السلامة الأخرى؛ هذا احتياط وليس استشارة قانونية أو كهربائية.' },
          { q: 'ما الإشارات الإضافية التي يمكنني إضافتها إلى الرادار وPIR؟', a: 'ملامس الأبواب ومستشعرات الإضاءة وتتبع أجهزة BLE (مثل تكامل Bermuda) ومستشعرات الإشغال في Matter قد تضيف أدلة. ولاستشعار Wi-Fi معيار منشور (IEEE 802.11bf-2025)، لكن هذا المقال لا يغطي تكاملًا في Home Assistant له.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[استشعار الحضور بالرادار: كشف إشغال الغرفة دون كاميرا](/ar/smart-home/radar-presence-sensing-no-camera) — جهاز الاستشعار الأكثر دمجًا مع كشف الحركة',
          '[شرح التوأم الرقمي للمنزل](/ar/smart-home/home-digital-twin-explained) — النموذج الأوسع لحالة المنزل بأكمله',
          '[أتمتة منزل أذكى باستخدام نموذج لغوي محلي](/ar/smart-home/ai-automations-local-llm) — الاستدلال على بيانات الاستشعار المدمجة',
          '[كاميرات أمن بالذكاء الاصطناعي المحلي مع Frigate](/ar/smart-home/local-ai-security-camera) — جانب الكاميرا في الدمج الموجّه للأمن',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'دمج بيانات الاستشعار في المنزل الذكي: رادار وPIR (2026)',
      description:
        'دمج بيانات الاستشعار في المنزل الذكي: كيف تبادل قواعد الرادار وPIR وملامس الباب الإنذارات الخاطئة بالأحداث الفائتة، ومتى يتوقف الدمج عن الفائدة.',
      url: 'https://www.promptquorum.com/ar/smart-home/sensor-fusion-smart-home',
      inLanguage: 'ar',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: 'دمج بيانات الاستشعار' },
        { '@type': 'Thing', name: 'موثوقية أتمتة المنزل' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        { '@type': 'Question', name: 'هل أحتاج إلى أجهزة خاصة لدمج بيانات الاستشعار؟', acceptedAnswer: { '@type': 'Answer', text: 'لا — إنه نمط منطق أتمتة يُبنى باستخدام أجهزة استشعار قوالب قياسية في Home Assistant ومشغّلات متعددة الشروط، تجمع بين أي أجهزة استشعار تمتلكها بالفعل.' } },
        { '@type': 'Question', name: 'ما هو أبسط مثال لدمج بيانات الاستشعار للبدء به؟', acceptedAnswer: { '@type': 'Answer', text: 'الجمع بين مستشعر حضور بالرادار ومستشعر حركة PIR لكشف الإشغال نقطة انطلاق شائعة، لأنه يعالج قيد PIR في عدم التقاط الشخص الساكن. ويقدّم TP-Link Tapo T150 وضعًا هجينًا من الرادار وPIR مثالًا جاهزًا.' } },
        { '@type': 'Question', name: 'هل يضيف دمج بيانات الاستشعار تعقيدًا ملحوظًا للأتمتة؟', acceptedAnswer: { '@type': 'Answer', text: 'بعض الشيء: تكتب مستشعر قالب بمنطق مدمج بدلًا من توجيه أتمتة إلى مستشعر واحد مباشرة. وفي الأتمتة المهمة مثل إشعارات الأمن قد يقلل المشغّلات الخاطئة، لكن القاعدة المختارة هي التي تحدد أي خطأ ينخفض.' } },
        { '@type': 'Question', name: 'هل يمكنني دمج استدلال نموذج لغوي محلي مع بيانات الاستشعار؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم — بمجرد أن تُعرض بيانات الاستشعار المدمجة ككيان قياسي في Home Assistant، يمكن لأتمتة نموذج لغوي (راجع دليل أتمتة الذكاء الاصطناعي) أن تستدل عليها بنفس طريقة أي جهاز استشعار آخر، وربما تضيف منطقًا أكثر وعيًا بالسياق فوقها.' } },
        { '@type': 'Question', name: 'هل هذا نفس التوأم الرقمي للمنزل؟', acceptedAnswer: { '@type': 'Answer', text: 'مرتبط لكنه أضيق نطاقًا — دمج بيانات الاستشعار يجمع بين عدد قليل من أجهزة الاستشعار لقرار أتمتة واحد محدد. التوأم الرقمي (راجع ذلك الدليل) هو نموذج أوسع ومستمر لحالة المنزل بأكمله يمكن أن تستمد منه أتمتة عديدة.' } },
        { '@type': 'Question', name: 'متى أستخدم مستشعر Bayesian بدلًا من مستشعر القالب؟', acceptedAnswer: { '@type': 'Answer', text: 'استخدم مستشعر القالب عندما تغطي قاعدة AND/OR بسيطة المنطق. واستخدم مستشعر Bayesian الثنائي عندما تقدّم عدة إشارات غير مثالية دليلًا جزئيًا كلٌّ على حدة وتريد توزينها بحسب موثوقيتها — فهو يحتاج إلى احتمال مسبق واحتمالات لكل ملاحظة تقدّرها بنفسك.' } },
        { '@type': 'Question', name: 'ماذا يحدث للمستشعر المدمج عندما ينقطع اتصال أحد مستشعرات المدخل؟', acceptedAnswer: { '@type': 'Answer', text: 'افتراضيًا يبقى مستشعر القالب متاحًا ولا يستوفي المدخل غير المتصل شرطه ببساطة، لذا قد تكون النتيجة المدمجة خاطئة دون أي تحذير. أضف قالب توفر أو تحقق من حالات المدخلات إذا كان لا يجوز الوثوق بالنتيجة أثناء غياب أحد المدخلات.' } },
        { '@type': 'Question', name: 'هل يعمل دمج بيانات الاستشعار مع الحيوانات الأليفة؟', acceptedAnswer: { '@type': 'Answer', text: 'ليس تلقائيًا. تقول الأسئلة الشائعة للدعم لدى TP-Link عن Tapo T150 إن حركة الحيوانات الأليفة قد تشغّل PIR والرادار معًا، فاشتراط توافقهما لا يزيل هذا التشغيل (قراءة PromptQuorum). اختبر بوجود الحيوانات في الغرفة واضبط الموضع والحساسية وتأخير الإيقاف.' } },
        { '@type': 'Question', name: 'كيف يعمل دمج مستشعرات الأمن، وهل يمكنه تشغيل إنذار؟', acceptedAnswer: { '@type': 'Answer', text: 'يجمع دمج مستشعرات الأمن عادةً ملامس باب مع الحركة أو الرادار أو كشف الأشخاص بالكاميرا، فيصدر إشعار عندما تتوافق. وقد يفوّت اشتراط التوافق دخولًا حقيقيًا لا تراه الكاميرا، فلكل ما يتعلق بالسلامة نبّه عند أي من الإشارتين. لا توصي PromptQuorum باستخدام مستشعر مدمج مدخلًا وحيدًا للإنذارات أو التدفئة أو وظائف السلامة الأخرى؛ هذا احتياط وليس استشارة قانونية أو كهربائية.' } },
        { '@type': 'Question', name: 'ما الإشارات الإضافية التي يمكنني إضافتها إلى الرادار وPIR؟', acceptedAnswer: { '@type': 'Answer', text: 'ملامس الأبواب ومستشعرات الإضاءة وتتبع أجهزة BLE (مثل تكامل Bermuda) ومستشعرات الإشغال في Matter قد تضيف أدلة. ولاستشعار Wi-Fi معيار منشور (IEEE 802.11bf-2025)، لكن هذا المقال لا يغطي تكاملًا في Home Assistant له.' } },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Advanced Local AI',
    heroImage: '/images/sensor-fusion-smart-home-2027-overview-hero-ko.webp',
    title: '스마트홈의 센서 퓨전: 레이더와 PIR (2026년)',
    seoTitle: '스마트홈의 센서 퓨전: 레이더와 PIR (2026년)',
    intro:
      '센서 퓨전은 모션, 레이더, 접점, 카메라, 오디오 등 여러 센서 유형을 하나의 자동화 판단으로 결합하는 것으로, 센서 하나만으로 작동시키는 방식과 다릅니다. 어떤 규칙을 고르느냐에 따라 오탐이나 미탐 중 하나를 줄일 수 있으며, 보통은 다른 쪽이 늘어나는 대가가 따릅니다. 이 글은 레이더와 모션을 결합한 재실 감지를 예로 들어 이 패턴을 설명하고, Home Assistant에서 구축하는 방법과 도움이 되지 않는 경우를 다룹니다.',
    metaDescription:
      '스마트홈 센서 퓨전: 레이더, PIR, 도어 접점 규칙이 오탐과 미탐을 어떻게 맞바꾸는지, 그리고 퓨전이 도움이 되지 않는 경우를 설명합니다.',
    twitterDescription:
      '센서가 일치하도록 요구하면 오탐은 줄어들기 쉽지만 실제 이벤트를 놓칠 수 있고, 어느 한쪽 신호만으로 작동시키면 반대가 됩니다. 규칙을 고르는 방법입니다.',
    readTime: '6분 소요',
    educationalLevel: 'Intermediate',
    audience: '오탐을 줄여야 하는 자동화를 구축하는 Home Assistant 사용자',
    primaryTerm: '센서 퓨전 홈 오토메이션',
    targetKeywords: ['센서 퓨전 홈 오토메이션', '센서 결합 스마트홈 정확도', '오탐 줄이기 home assistant', '다중 센서 자동화 로직', '레이더와 모션 센서 결합'],
    leadAnswerBlock:
      '**센서 퓨전은 여러 센서 유형을 하나의 자동화 판단으로 결합하는 방식으로, 예를 들어 PIR 센서가 조용해진 뒤에도 레이더가 재실을 감지하는 동안 방을 \'재실\'로 유지합니다. 일치를 요구하면 오탐은 줄어들기 쉽지만 실제 이벤트를 놓칠 수 있고, 어느 한쪽 신호로 작동시키면 반대가 됩니다.**',
    quickAnswerTop: {
      ko: {
        question: '여러 센서를 결합하면 홈 오토메이션 정확도가 어떻게 향상되나요?',
        answer:
          '센서 유형마다 틀리는 방식이 다릅니다. PIR 모션 센서는 가만히 앉아 있는 사람을 놓칠 수 있고, 레이더는 선풍기나 반려동물 같은 다른 움직임에 반응할 수 있으며, 접점 센서는 열림과 닫힘만 알 수 있습니다. 센서 퓨전은 이들을 결합하는 규칙이며, 그 규칙이 어느 쪽 오류를 맞바꿀지 결정합니다. 일치를 요구하면 오탐은 줄어들기 쉽지만 실제 이벤트를 놓칠 수 있고, 어느 한쪽 신호로 작동시키면 반대가 됩니다. Home Assistant 베이지안 센서 문서도 임계값에 대해 같은 상충 관계를 설명합니다. 값을 높이면 거짓 양성이 줄고 거짓 음성이 늘어납니다.',
        bullets: [
          '각 센서 유형은 단독으로 쓰면 고유한 실패 방식이 있습니다',
          '일치를 요구하면 오탐은 줄어들기 쉽지만 실제 이벤트를 놓칠 수 있습니다',
          '어느 한쪽 신호로 작동시키면 반대가 되어 미탐은 줄고 오탐은 늘어납니다',
          'Home Assistant의 표준 템플릿 센서나 다중 조건 트리거로 구축합니다',
        ],
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '센서 하나만으로는 부족한 이유', anchor: 'why-one-sensor-fails' },
      { label: '퓨전 자동화 구축하기', anchor: 'building-fusion' },
      { label: '일반적인 퓨전 패턴', anchor: 'common-patterns' },
      { label: '퓨전 규칙 고르기', anchor: 'fusion-rules' },
      { label: '가중 퓨전과 견고성', anchor: 'weighted-fusion' },
      { label: '더 많은 신호: BLE, Wi-Fi 센싱, Matter', anchor: 'more-signals' },
      { label: '한계, 안전, 개인정보', anchor: 'limits' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '센서 퓨전은 여러 센서 유형(레이더, 모션, 접점, 카메라)을 하나의 자동화 판단으로 결합하며, 고른 규칙에 따라 줄어드는 쪽이 오탐인지 미탐인지가 정해집니다.' },
      { type: 'plain-terms', content: '센서 하나는 자기만의 방식으로 틀릴 수 있습니다. 모션 센서는 가만히 앉아 있는 사람을 놓칠 수 있고, 도어 센서는 누가 문을 열었는지 모릅니다. 센서 퓨전은 센서를 둘 이상 확인하는 자동화를 작성하는 것입니다. 일치할 때만 동작하면 오탐은 줄어들기 쉽지만 실제 이벤트를 놓칠 수 있고, 하나라도 반응할 때 동작하면 놓치는 일은 줄지만 오탐은 늘 수 있습니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '각 센서 유형에는 고유한 실패 방식이 있으며, 퓨전은 이를 결합할 뿐 없애지는 못합니다',
          '퓨전 규칙은 한쪽 오류를 다른 쪽과 맞바꿉니다. 일치를 요구하면 오탐은 줄어들기 쉽지만 실제 이벤트를 놓칠 수 있고, 어느 한쪽 신호로 작동시키면 반대가 됩니다',
          '특수한 하드웨어가 아니라 Home Assistant의 표준 자동화 조건(다중 조건 트리거 또는 템플릿 센서)으로 구축합니다',
          '일반적인 패턴: 재실 감지에는 레이더와 PIR을 결합하고, 짧은 끊김으로 방이 \'비어 있음\'으로 바뀌지 않도록 꺼짐 지연을 둡니다',
          '불완전한 신호가 여러 개일 때 베이지안 바이너리 센서는 고정된 AND/OR 규칙 대신 각 신호를 신뢰도에 따라 가중합니다',
          'BLE, Wi-Fi 센싱(IEEE 802.11bf), Matter 재실 센서 같은 추가 신호는 단서를 더할 수 있지만 저마다 한계가 있습니다',
          '퓨전은 잘못된 설치 위치, 반려동물, 모든 입력이 공유하는 오류를 고치지 못합니다. 재실 기록은 집에 사람이 있는 시간을 드러낼 수 있으므로 저장 위치를 확인하십시오',
          '모션 감지와 가장 흔히 결합되는 센서 유형은 레이더 재실 감지 가이드를 참고하십시오',
        ],
      },
      whyOneSensorFails: {
        id: 'why-one-sensor-fails',
        title: '센서 하나만으로는 부족한 이유',
        content:
          '**센서 유형마다 고유한 사각지대가 있습니다. PIR 모션 센서는 가만히 있는 거주자를 놓칠 수 있고, 레이더는 선풍기나 반려동물 같은 다른 움직임에 반응할 수 있으며, 접점 센서는 누가 작동시켰는지 식별하지 못하고, 카메라는 영상을 촬영하므로 카메라 없는 센서에는 없는 개인정보 문제가 생깁니다.**',
        items: [
          'PIR만 쓰는 재실 자동화는 가만히 앉아 있는 사람이 있어도 조명을 끌 수 있습니다. [Texas Instruments 기술 문서](https://ti.com/document-viewer/lit/html/SSZT759/GUID-D9C9512F-6363-4E76-82C1-2962305141BB)(2018년 5월, 2026년 12월 22일에 읽은 문서)는 PIR과 초음파 센서에는 타이핑이나 호흡 같은 작은 움직임을 감지할 정밀도가 없다고 설명합니다. TI는 레이더 칩을 판매하므로 제조사의 관점으로 읽으십시오.',
          '레이더만 쓰는 자동화는 다른 움직임을 감지할 수 있습니다. [SONOFF 재실 센서 가이드](https://sonoff.tech/blogs/news/home-assistant-presence-detection-zigbee-setup-guide)(2026년 12월 22일에 읽은 문서)는 선풍기, 커튼, 에어컨, 세탁기, 반려동물, 로봇 청소기, 얇은 벽 너머의 옆방을 자사 센서의 오작동 원인이 될 수 있는 요소로 꼽습니다.',
          '접점 센서는 열림 또는 닫힘만 알려 줄 뿐, 누가 문을 열었는지나 누군가 지나갔는지는 알 수 없습니다.',
          '센서 하나에 의존하면 그 센서의 실패 방식을 그 위에 만든 모든 자동화가 물려받게 됩니다.',
        ],
      },
      buildingFusion: {
        id: 'building-fusion',
        title: '퓨전 자동화 구축하기',
        content:
          '**Home Assistant에서 센서 퓨전은 보통 둘 이상의 원본 센서 상태를 AND/OR 논리로 결합하는 템플릿 바이너리 센서로 구축하며, 이후의 자동화는 이를 하나의 트리거로 취급합니다.**',
        items: [
          '기본적인 재실 퓨전 템플릿 센서는 레이더 센서가 활성이거나 PIR 센서가 최근 몇 분 안에 작동했을 때 \'재실\'로 보고하도록 만들 수 있습니다. 이 OR 방식 규칙은 즉시 감지와 가만히 앉아 있는 사람을 모두 다루지만, 레이더의 오탐 하나만으로도 방이 재실로 유지될 수 있다는 대가가 있습니다.',
          '보안 알림에서는 접점 센서(문 열림)와 카메라 기반 사람 감지 이벤트(로컬 AI 보안 카메라 가이드 참고)가 일치하도록 요구하면 오탐이 줄어들기 쉽습니다. 대가로, 카메라가 보지 못한 실제 침입은 이 규칙으로 알릴 수 없으므로 안전과 관련된 용도에서는 어느 한쪽 신호로도 알림을 보내십시오.',
          '퓨전 로직은 여러 개의 자동화에 다중 조건 로직을 중복해서 쓰지 말고 하나의 템플릿 센서에 두십시오. 나중에 조정하기가 쉬워집니다.',
        ],
      },
      commonPatterns: {
        id: 'common-patterns',
        title: '일반적인 퓨전 패턴',
        content:
          '**가장 흔한 퓨전 패턴은 재실(레이더 + 모션), 보안(접점 + 카메라 감지), 환경(센서 하나의 설치 위치 편향을 완화하기 위해 여러 온도·습도 센서를 평균)입니다.**',
        items: [
          '재실: 정지한 사람은 레이더로, 움직임에 대한 즉각적인 반응은 PIR로 감지하고 둘을 결합해, 조명 자동화가 빠르게 반응하면서도 가만히 앉아 있는 사람이 있을 때 꺼지지 않도록 합니다.',
          '보안: 문·창문 접점 센서와 카메라 기반 사람 감지를 결합해, 물리적인 출입 이벤트와 영상 확인이 맞아떨어질 때 알림을 보냅니다. 입력 하나가 이벤트를 놓치면 AND 규칙은 실제 이벤트를 억제할 수 있습니다.',
          '환경: 방 안의 여러 온도 센서를 평균해, 바람이 드는 곳이나 열원 근처에 놓인 센서 하나의 영향을 줄이고 냉난방 자동화에 더 대표적인 측정값을 제공합니다.',
        ],
      },
      fusionRules: {
        id: 'fusion-rules',
        title: '퓨전 규칙 고르기',
        content:
          '**규칙에 따라 어느 쪽 오류를 감수할지 정해집니다. 어느 한쪽 신호로 동작(OR)하면 실제 이벤트를 놓치는 일은 줄기 쉽지만 오탐이 늘 수 있고, 둘 다 요구(AND)하면 오탐은 줄기 쉽지만 실제 이벤트를 놓칠 수 있으며, 지연이나 유지 시간은 결과가 바뀌는 속도를 좌우합니다.**',
        items: [
          'OR 규칙: 레이더 또는 PIR이 재실을 보고하면 방을 재실로 간주합니다. 감지를 놓치는 것이 조명이 조금 더 오래 켜져 있는 것보다 불편한 조명에 어울립니다. [ESP32 mmWave와 PIR 가이드](https://esp32.co.uk/esp32-mmwave-pir-presence-fusion-home-assistant-esphome/)(2026년 12월 22일에 읽은 문서)는 OR 퓨전이 레이더의 오탐을 없애지 못한다고 지적합니다. 커튼이나 선풍기 때문에 레이더가 재실을 보고하면 퓨전 센서도 그대로 켜집니다.',
          'PIR이 시작하고 레이더가 유지: 같은 가이드는 PIR 작동으로 재실이 시작되고 두 센서가 모두 비워질 때까지 레이더가 이를 유지하는, 더 엄격한 패턴을 설명합니다. 가이드가 밝히는 대가는 PIR이 출입을 봐야 한다는 점으로, 그렇지 않으면 로직이 시작되지 않습니다.',
          'AND 규칙 또는 높은 임계값: 둘이 일치할 때만 동작하면 오탐은 줄기 쉽지만 실제 이벤트를 놓칠 수 있습니다. [Home Assistant 베이지안 문서](https://www.home-assistant.io/integrations/bayesian/)(2026년 12월 22일에 읽은 문서)도 확률 임계값에 대해 값을 높이면 거짓 양성이 줄고 거짓 음성이 늘어난다고 설명합니다.',
          '방별 꺼짐 지연: ESP32 가이드는 시작값으로 복도 5~15초, 침실 30~120초를 제안하며, Home Assistant에서 조명을 끄기 전에 별도의 더 긴 지연을 두라고 권합니다. ESPHome에서는 delayed_off 같은 [바이너리 센서 필터](https://esphome.io/components/binary_sensor/)가 기기에서 이를 처리하고, Home Assistant의 템플릿 바이너리 센서에는 delay_off가 있습니다.',
          '도어 접점을 단서로 활용: [Home Assistant 커뮤니티 게시글](https://community.home-assistant.io/t/ha-soft-presence-sensor-fusion-for-reliable-room-occupancy/1018327)(2026년 7월 22일, 2026년 12월 22일에 읽은 문서)은 마지막으로 사람이 감지된 뒤 문이 계속 닫혀 있었다면 방에 아직 사람이 있다는 단서로 보는 커스텀 통합을 소개합니다. 이는 프로젝트 자체의 설명이며 PromptQuorum은 테스트하지 않았습니다.',
          '원시 센서는 퓨전 센서 옆에 별도의 엔티티로 남겨 두십시오. 어느 입력 때문에 잘못된 결과가 나왔는지 볼 수 있습니다. 규칙이 단순하면 ESPHome에서 기기 자체에서, 여러 통합이 얽히면 Home Assistant에서 퓨전 로직을 구성하십시오.',
          '한국에서 판매되는 제품 예: TP-Link Tapo T150은 레이더와 PIR을 결합하는 하이브리드 모드를 제공합니다. [TP-Link 코리아 Tapo T150 제품 페이지](https://www.tp-link.com/kr/smart-home/smart-sensor/tapo-t150/)(2026년 12월 22일에 읽은 문서)는 하이브리드 모드(레이더 + PIR), Matter 지원, 최대 6 m 재실 감지(대상이 센서를 정면으로 향할 때 기준)를 제조사 설명으로 소개합니다. [TP-Link 코리아 지원 FAQ](https://www.tp-link.com/kr/support/faq/5066/)(페이지 표시 날짜 2026년 7월 9일, 2026년 12월 22일에 읽은 문서)는 재실 확인에 PIR과 밀리미터파 레이더가 모두 작동해야 하는 퓨전 감지 메커니즘을 사용하며, 수면 중 일관된 모니터링은 보장할 수 없다고 밝힙니다.',
        ],
      },
      weightedFusion: {
        id: 'weighted-fusion',
        title: '가중 퓨전과 견고성',
        content:
          '**단순한 AND/OR 규칙으로 부족할 때, Home Assistant의 베이지안 바이너리 센서는 센서를 확률적으로 가중합니다. 각 관측이 확률을 올리거나 내리고, 임계값을 넘으면 센서가 켜집니다.**',
        items: [
          '베이지안 바이너리 센서: 사전 확률(prior, 기준 확률)을 정한 뒤 각 관측(상태, 숫자 범위 또는 템플릿)에 prob_given_true와 prob_given_false를 지정합니다. 결과 확률이 probability_threshold(기본값 0.5)를 넘으면 센서가 켜집니다. UI(퍼센트) 또는 YAML(0~1 값)로 설정할 수 있습니다.',
          '규칙이 한 문장으로 설명된다면(레이더 OR 최근 PIR 작동) 고정 템플릿 로직을 선택하십시오. 레이더, PIR, 조명 스위치, 휴대폰 재실 정보처럼 불완전한 신호 여러 개가 각각 부분적 근거를 줄 때는 베이지안 센서를 선택하십시오. 확률은 직접 추정해야 하므로 단순하게 시작해서 조정하십시오.',
          '퓨전 템플릿 바이너리 센서에 꺼짐 지연(delay off)을 추가하면 센서 보고 사이의 짧은 공백 때문에 방이 \'비어 있음\'으로 바뀌는 일을 막을 수 있습니다. 템플릿 바이너리 센서는 YAML의 delay_on·delay_off와 UI 헬퍼의 \'추가 옵션\'에서 지원됩니다.',
          '오프라인 입력은 의도적으로 처리하십시오. 가용성(availability) 템플릿을 설정하지 않으면 템플릿 엔티티는 기본적으로 사용 가능 상태이므로, 오프라인인 소스 센서는 단지 \'켜짐\' 조건을 충족하지 못할 뿐입니다. 빠진 입력을 \'활동 없음\'으로 읽으면 안 된다면 템플릿에서 소스의 가용성을 확인하십시오.',
          '환경 데이터 퓨전에는 Min/Max 헬퍼가 단위가 같은 센서 둘 이상을 평균, 중앙값, 최솟값, 최댓값으로 결합합니다(UI 헬퍼 또는 YAML).',
        ],
      },
      moreSignals: {
        id: 'more-signals',
        title: '더 많은 신호: BLE, Wi-Fi 센싱, Matter',
        content:
          '**레이더와 PIR이 일반적인 출발 조합이며, 저전력 블루투스(BLE) 기기 추적, Wi-Fi 센싱, 초음파 센서, Matter 재실 센서 같은 추가 신호가 단서를 더할 수 있지만 저마다 한계가 있습니다.**',
        items: [
          'BLE: 커뮤니티 [Bermuda 통합](https://github.com/agittins/bermuda)(2026년 12월 22일에 읽은 문서)은 ESPHome 블루투스 프록시로 블루투스 기기를 구역별로 추적하며, README는 구역 단위 기기 위치 파악이 꽤 잘 작동한다고 설명합니다. 보는 것은 사람이 들고 다니는 기기이지 사람 자체가 아니므로, 유일한 재실 신호가 아니라 추가 단서로 적합합니다.',
          'Wi-Fi 센싱: [IEEE 802.11bf-2025](https://standards.ieee.org/ieee/12207/10365/)는 WLAN 센싱을 위한 현행 표준으로 올라 있으며 2025년 5월 28일에 승인되고 2025년 9월 26일에 발행되었습니다(IEEE SA 페이지, 2026년 12월 22일에 읽은 문서). 표준이 발행되었다고 해서 오늘 바로 센서 퓨전에 쓸 수 있는 제품이 있다는 뜻은 아니며, 이 글은 이를 위한 Home Assistant 통합은 다루지 않습니다.',
          'Matter: [Matter 재실 감지 클러스터](https://pigweed.googlesource.com/third_party/github/project-chip/connectedhomeip/+/3ebfbcfbd2b22b33e1d00192d1fe3bfaeee71c09/data_model/clusters/OccupancySensing.xml)(데이터 모델 리비전 4, 2026년 12월 22일에 읽은 문서)는 PIR, 초음파, PIR과 초음파 결합, 물리적 접촉이라는 센서 유형과 재실에서 비재실로 바뀔 때의 지연 속성을 정의합니다. Matter 재실 센서는 하나의 값을 보고하므로, 제조사가 결합 방식에 대해 어떻게 문서화했는지 확인하십시오.',
          '카메라와 마이크는 단서를 더할 수 있지만 영상이나 음성을 수집합니다. 마지막에 사용하고, 카메라 없는 신호로 부족할 때만 쓰십시오(로컬 AI 보안 카메라 가이드 참고).',
        ],
      },
      limits: {
        id: 'limits',
        title: '한계, 안전, 개인정보',
        content:
          '**퓨전은 단서를 결합할 뿐 잘못된 입력을 바로잡지 못하며, 재실 데이터는 집에 있는 사람에 관한 정보이므로 설치 위치, 안전 용도, 저장 방식을 신중하게 다루십시오.**',
        items: [
          '공통 오류: [ZimaSpace 글](https://shop.zimaspace.com/blogs/tech-ai-hub/sensor-fusion-improves-local-presence-detection)(2026년 8월 14일, 2026년 12월 22일에 읽은 문서)은 방이 잘못 지정되거나 네트워크 장애로 모든 입력이 지연되는 것처럼 서로 연관된 오류는 퓨전으로 고칠 수 없다고 지적합니다. 먼저 설치 위치를 바로잡으십시오. SONOFF 가이드는 재실 센서 여러 개를 1.5 m 이상 떨어뜨리고 서로 마주 보지 않게 두라고 제안합니다.',
          '반려동물: 앞서 소개한 TP-Link FAQ는 반려동물의 움직임이 Tapo T150의 PIR과 레이더를 모두 작동시킬 수 있다고 하므로, AND 규칙으로도 반려동물 때문에 생기는 작동은 사라지지 않습니다(PromptQuorum의 해석). 반려동물이 방에 있는 상태에서 시험하십시오.',
          '안전 장치가 아닙니다: PromptQuorum은 퓨전 재실 센서를 경보, 난방, 그 밖의 안전 기능의 유일한 입력으로 쓰는 것을 권하지 않습니다. 이는 예방 차원의 안내이며 법률 또는 전기 관련 조언이 아닙니다.',
          '개인정보: [Seeed Studio 위키](https://wiki.seeedstudio.com/mmwave_radar_Intro/)(2026년 12월 22일에 읽은 문서)는 mmWave 레이더가 식별 가능한 영상을 촬영하지 않는다고 설명합니다. 그래도 재실 기록은 집에 사람이 있는 시간을 드러낼 수 있으며, [ESPHome 문서](https://esphome.io/components/sensor/ld2450/)에 따르면 LD2450 레이더는 X/Y 위치를 보고합니다. 가능하면 이 데이터는 로컬에 보관하십시오. 법률 조언이 아닙니다.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '센서 퓨전에 특수한 하드웨어가 필요한가요?', a: '아니요. 이는 이미 가지고 있는 센서를 결합하는, 표준 Home Assistant 템플릿 센서와 다중 조건 트리거로 구축되는 자동화 로직 패턴입니다.' },
          { q: '시작하기 가장 간단한 센서 퓨전 예시는 무엇인가요?', a: '재실 감지를 위해 레이더 재실 센서와 PIR 모션 센서를 결합하는 것이 흔한 출발점이며, PIR이 정지한 사람을 놓치는 한계를 해결합니다. 한국에서 판매되는 제품 예로 TP-Link Tapo T150이 레이더와 PIR의 하이브리드 모드를 제공하며, TP-Link 코리아 제품 페이지가 이 모드와 Matter 지원을 제조사 설명으로 소개합니다.' },
          { q: '센서 퓨전은 자동화 복잡성을 눈에 띄게 늘리나요?', a: '어느 정도는 그렇습니다. 자동화를 단일 센서에 직접 연결하는 대신 결합 로직을 가진 템플릿 센서를 작성하게 됩니다. 보안 알림처럼 중요한 자동화에서는 오작동을 줄일 수 있지만, 고른 규칙에 따라 줄어드는 오류의 종류가 정해집니다.' },
          { q: '로컬 LLM의 추론을 센서 데이터와 결합할 수 있나요?', a: '네. 결합된 센서 데이터가 표준 Home Assistant 엔티티로 노출되면, LLM 자동화(AI 자동화 가이드 참고)는 다른 센서와 마찬가지로 그것에 대해 추론할 수 있으며, 그 위에 맥락을 더 잘 인식하는 로직을 추가할 수도 있습니다.' },
          { q: '이것은 홈 디지털 트윈과 같은 것인가요?', a: '관련은 있지만 더 좁은 개념입니다. 센서 퓨전은 하나의 특정 자동화 결정을 위해 몇 개의 센서를 결합합니다. 디지털 트윈(해당 가이드 참고)은 여러 자동화가 활용할 수 있는, 집 전체 상태에 대한 더 넓고 지속적인 모델입니다.' },
          { q: '템플릿 센서 대신 베이지안 센서를 언제 써야 하나요?', a: '단순한 AND/OR 규칙으로 로직을 표현할 수 있다면 템플릿 센서를 쓰십시오. 불완전한 신호 여러 개가 각각 부분적 근거를 주고 신뢰도에 따라 가중하고 싶다면 베이지안 바이너리 센서를 쓰십시오. 사전 확률과 관측별 확률이 필요하며 직접 추정해야 합니다.' },
          { q: '입력 센서 하나가 오프라인이 되면 퓨전 센서는 어떻게 되나요?', a: '기본적으로 템플릿 센서는 계속 사용 가능 상태이고 오프라인 입력은 조건을 충족하지 못할 뿐이어서, 경고 없이 퓨전 결과가 틀릴 수 있습니다. 입력이 빠진 동안 결과를 신뢰하면 안 된다면 가용성 템플릿을 추가하거나 입력 상태를 확인하십시오.' },
          { q: '센서 퓨전은 반려동물이 있어도 작동하나요?', a: '자동으로 해결되지는 않습니다. Tapo T150에 대한 TP-Link 지원 FAQ는 반려동물의 움직임이 PIR과 레이더를 모두 작동시킬 수 있다고 하므로, 둘의 일치를 요구해도 반려동물로 인한 작동은 사라지지 않습니다(PromptQuorum의 해석). 반려동물이 방에 있는 상태에서 시험하고 설치 위치, 감도, 꺼짐 지연을 조정하십시오.' },
          { q: '보안용 센서 퓨전은 어떻게 작동하며 경보를 작동시킬 수 있나요?', a: '보안용 센서 퓨전은 보통 도어 접점을 모션, 레이더, 카메라 기반 사람 감지와 결합해 이들이 일치할 때 알림을 보냅니다. 일치를 요구하면 카메라가 보지 못한 실제 침입을 놓칠 수 있으므로 안전과 관련된 용도에서는 어느 한쪽 신호로도 알림을 보내십시오. PromptQuorum은 퓨전 센서를 경보, 난방, 그 밖의 안전 기능의 유일한 입력으로 쓰는 것을 권하지 않습니다. 이는 예방 차원의 안내이며 법률 또는 전기 관련 조언이 아닙니다.' },
          { q: '레이더와 PIR 외에 어떤 신호를 추가할 수 있나요?', a: '도어 접점, 조도 센서, BLE 기기 추적(예: Bermuda 통합), Matter 재실 센서가 단서를 더할 수 있습니다. Wi-Fi 센싱에는 발행된 표준(IEEE 802.11bf-2025)이 있지만, 이 글은 이를 위한 Home Assistant 통합은 다루지 않습니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[레이더 재실 감지: 카메라 없이 방 재실 확인하기](/ko/smart-home/radar-presence-sensing-no-camera) — 모션 감지와 가장 흔히 결합되는 센서',
          '[홈 디지털 트윈 해설](/ko/smart-home/home-digital-twin-explained) — 더 넓은 집 전체 상태 모델',
          '[로컬 LLM으로 더 똑똑한 홈 자동화 구축하기](/ko/smart-home/ai-automations-local-llm) — 결합된 센서 데이터에 대한 추론',
          '[Frigate를 활용한 로컬 AI 보안 카메라](/ko/smart-home/local-ai-security-camera) — 보안 중심 퓨전의 카메라 측면',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '스마트홈의 센서 퓨전: 레이더와 PIR (2026년)',
      description:
        '스마트홈 센서 퓨전: 레이더, PIR, 도어 접점 규칙이 오탐과 미탐을 어떻게 맞바꾸는지, 그리고 퓨전이 도움이 되지 않는 경우를 설명합니다.',
      url: 'https://www.promptquorum.com/ko/smart-home/sensor-fusion-smart-home',
      inLanguage: 'ko',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-22',
      about: [
        { '@type': 'Thing', name: '센서 퓨전' },
        { '@type': 'Thing', name: '홈 오토메이션 신뢰성' },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        { '@type': 'Question', name: '센서 퓨전에 특수한 하드웨어가 필요한가요?', acceptedAnswer: { '@type': 'Answer', text: '아니요. 이는 이미 가지고 있는 센서를 결합하는, 표준 Home Assistant 템플릿 센서와 다중 조건 트리거로 구축되는 자동화 로직 패턴입니다.' } },
        { '@type': 'Question', name: '시작하기 가장 간단한 센서 퓨전 예시는 무엇인가요?', acceptedAnswer: { '@type': 'Answer', text: '재실 감지를 위해 레이더 재실 센서와 PIR 모션 센서를 결합하는 것이 흔한 출발점이며, PIR이 정지한 사람을 놓치는 한계를 해결합니다. 한국에서 판매되는 제품 예로 TP-Link Tapo T150이 레이더와 PIR의 하이브리드 모드를 제공하며, TP-Link 코리아 제품 페이지가 이 모드와 Matter 지원을 제조사 설명으로 소개합니다.' } },
        { '@type': 'Question', name: '센서 퓨전은 자동화 복잡성을 눈에 띄게 늘리나요?', acceptedAnswer: { '@type': 'Answer', text: '어느 정도는 그렇습니다. 자동화를 단일 센서에 직접 연결하는 대신 결합 로직을 가진 템플릿 센서를 작성하게 됩니다. 보안 알림처럼 중요한 자동화에서는 오작동을 줄일 수 있지만, 고른 규칙에 따라 줄어드는 오류의 종류가 정해집니다.' } },
        { '@type': 'Question', name: '로컬 LLM의 추론을 센서 데이터와 결합할 수 있나요?', acceptedAnswer: { '@type': 'Answer', text: '네. 결합된 센서 데이터가 표준 Home Assistant 엔티티로 노출되면, LLM 자동화(AI 자동화 가이드 참고)는 다른 센서와 마찬가지로 그것에 대해 추론할 수 있으며, 그 위에 맥락을 더 잘 인식하는 로직을 추가할 수도 있습니다.' } },
        { '@type': 'Question', name: '이것은 홈 디지털 트윈과 같은 것인가요?', acceptedAnswer: { '@type': 'Answer', text: '관련은 있지만 더 좁은 개념입니다. 센서 퓨전은 하나의 특정 자동화 결정을 위해 몇 개의 센서를 결합합니다. 디지털 트윈(해당 가이드 참고)은 여러 자동화가 활용할 수 있는, 집 전체 상태에 대한 더 넓고 지속적인 모델입니다.' } },
        { '@type': 'Question', name: '템플릿 센서 대신 베이지안 센서를 언제 써야 하나요?', acceptedAnswer: { '@type': 'Answer', text: '단순한 AND/OR 규칙으로 로직을 표현할 수 있다면 템플릿 센서를 쓰십시오. 불완전한 신호 여러 개가 각각 부분적 근거를 주고 신뢰도에 따라 가중하고 싶다면 베이지안 바이너리 센서를 쓰십시오. 사전 확률과 관측별 확률이 필요하며 직접 추정해야 합니다.' } },
        { '@type': 'Question', name: '입력 센서 하나가 오프라인이 되면 퓨전 센서는 어떻게 되나요?', acceptedAnswer: { '@type': 'Answer', text: '기본적으로 템플릿 센서는 계속 사용 가능 상태이고 오프라인 입력은 조건을 충족하지 못할 뿐이어서, 경고 없이 퓨전 결과가 틀릴 수 있습니다. 입력이 빠진 동안 결과를 신뢰하면 안 된다면 가용성 템플릿을 추가하거나 입력 상태를 확인하십시오.' } },
        { '@type': 'Question', name: '센서 퓨전은 반려동물이 있어도 작동하나요?', acceptedAnswer: { '@type': 'Answer', text: '자동으로 해결되지는 않습니다. Tapo T150에 대한 TP-Link 지원 FAQ는 반려동물의 움직임이 PIR과 레이더를 모두 작동시킬 수 있다고 하므로, 둘의 일치를 요구해도 반려동물로 인한 작동은 사라지지 않습니다(PromptQuorum의 해석). 반려동물이 방에 있는 상태에서 시험하고 설치 위치, 감도, 꺼짐 지연을 조정하십시오.' } },
        { '@type': 'Question', name: '보안용 센서 퓨전은 어떻게 작동하며 경보를 작동시킬 수 있나요?', acceptedAnswer: { '@type': 'Answer', text: '보안용 센서 퓨전은 보통 도어 접점을 모션, 레이더, 카메라 기반 사람 감지와 결합해 이들이 일치할 때 알림을 보냅니다. 일치를 요구하면 카메라가 보지 못한 실제 침입을 놓칠 수 있으므로 안전과 관련된 용도에서는 어느 한쪽 신호로도 알림을 보내십시오. PromptQuorum은 퓨전 센서를 경보, 난방, 그 밖의 안전 기능의 유일한 입력으로 쓰는 것을 권하지 않습니다. 이는 예방 차원의 안내이며 법률 또는 전기 관련 조언이 아닙니다.' } },
        { '@type': 'Question', name: '레이더와 PIR 외에 어떤 신호를 추가할 수 있나요?', acceptedAnswer: { '@type': 'Answer', text: '도어 접점, 조도 센서, BLE 기기 추적(예: Bermuda 통합), Matter 재실 센서가 단서를 더할 수 있습니다. Wi-Fi 센싱에는 발행된 표준(IEEE 802.11bf-2025)이 있지만, 이 글은 이를 위한 Home Assistant 통합은 다루지 않습니다.' } },
      ],
    },
  },
}
