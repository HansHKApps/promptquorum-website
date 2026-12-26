import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-en.webp',
    title: 'Matter, Thread, Zigbee, Z-Wave: Protocols Explained (2026)',
    seoTitle: 'Smart Home Protocols 2026: Matter, Thread, Zigbee, Z-Wave',
    intro:
      'Smart home protocols decide how your devices communicate, how far they reach, and whether they work locally. This plain-English guide explains Zigbee, Z-Wave, Thread, and Matter — their range, power use, interoperability, and which are local by default — so you can choose the right ones for a reliable, private setup.',
    metaDescription:
      'Smart home protocols and standards compared: Matter, Thread, Zigbee and Z-Wave by range, power, mesh and local control, with current versions.',
    twitterDescription:
      'Smart home protocols compared: Zigbee vs Z-Wave vs Thread vs Matter on range, power, local control and current versions.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience: 'People choosing smart home devices by protocol',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'matter thread zigbee z-wave difference',
      'smart home protocols explained',
      'zigbee vs z-wave',
      'what is matter smart home',
      'thread protocol smart home',
    ],
    leadAnswerBlock:
      '**Zigbee and Z-Wave are mature low-power mesh protocols, Thread is the modern IP-based low-power mesh, and Matter is the application-layer standard that runs over Thread, Wi-Fi, and Ethernet to unify devices.** Zigbee, Z-Wave, and Thread are local by default; Matter can run locally through a local controller. Current versions are Matter 1.6.1, Thread 1.4, Zigbee 4.0, and Z-Wave Long Range.',
    quickAnswerTop: {
      en: {
        question: 'What is the difference between Matter, Thread, Zigbee, and Z-Wave?',
        answer:
          'Zigbee and Z-Wave are established low-power wireless mesh protocols for sensors and controls. Thread is a newer IP-based low-power mesh. Matter is not a radio but a standard that runs over Thread, Wi-Fi, and Ethernet so devices from different brands work together. Zigbee, Z-Wave, and Thread are local by default.',
        bullets: [
          'Zigbee: 2.4 GHz open mesh, huge device range',
          'Z-Wave: sub-GHz mesh, less interference, long range',
          'Thread: modern IP-based low-power mesh',
          'Matter: a standard over Thread/Wi-Fi/Ethernet, not a radio',
          'Zigbee, Z-Wave, Thread are local by default',
          'Current versions: Matter 1.6.1, Thread 1.4, Zigbee 4.0, Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Why Protocols Matter', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter (the Unifier)', anchor: 'matter' },
      { label: 'Does Matter Have Range?', anchor: 'matter-range' },
      { label: 'Frequencies', anchor: 'frequencies' },
      { label: 'Sensors', anchor: 'sensors' },
      { label: 'What to Check in a Hub', anchor: 'hub-checklist' },
      { label: 'Which to Choose', anchor: 'which-to-choose' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee and Z-Wave are mature low-power mesh radios, Thread is the modern IP-based mesh, and Matter is a standard that runs over Thread, Wi-Fi and Ethernet to unify devices; bridges can add Zigbee and Z-Wave devices.' },
      { type: 'plain-terms', content: 'Protocols are the languages smart home devices speak. Zigbee and Z-Wave are older, reliable wireless meshes. Thread is a newer mesh built on internet standards. Matter is not a radio at all — it is a shared standard that lets devices from different brands work together, and it can run without the cloud.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Zigbee: 2.4 GHz open mesh with a large device ecosystem; needs a coordinator',
          'Z-Wave: sub-GHz mesh with less interference and good range; mature and reliable',
          'Thread: modern IP-based low-power mesh that underpins much of Matter',
          'Matter: an application-layer standard (not a radio) over Thread, Wi-Fi, and Ethernet',
          'Zigbee, Z-Wave, and Thread are local by default; Matter runs locally via a local controller',
          'Choose by device availability and whether you want sub-GHz range (Z-Wave) or broad choice (Zigbee)',
          'Versions: Matter 1.6.1, Thread 1.4, Zigbee 4.0 (with sub-GHz Suzi), and Z-Wave Long Range; Zigbee 4.0 is backward compatible with Zigbee 3.0, and Z-Wave LR keeps Z-Wave backward compatibility',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: 'Why Protocols Matter',
        content:
          '**The protocol a device uses determines its range, battery life, reliability, and whether it can work without the cloud.** Picking compatible protocols avoids a drawer of incompatible gadgets.',
        items: [
          '**Reliability:** mesh protocols relay signals between devices, extending coverage.',
          '**Local control:** local protocols work through a hub with no internet — see [the complete local smart home guide](/smart-home/local-smart-home-complete-guide).',
          '**Compatibility:** a hub that speaks your devices\' protocols ties them together.',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee is an open 2.4 GHz low-power mesh protocol with a large range of affordable devices.** It needs a coordinator (a USB stick or hub) and relays through mains-powered devices.',
        items: [
          'Huge ecosystem of bulbs, sensors, plugs, and switches.',
          'Shares the 2.4 GHz band with Wi-Fi, so placement matters.',
          'Local by default through a Zigbee coordinator on your hub.',
          'Zigbee 4.0 adds sub-GHz operation (branded Suzi) and Zigbee Direct onboarding and stays backward compatible with Zigbee 3.0; sub-GHz needs new hardware, and Suzi product certification is open.',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave is a sub-GHz low-power mesh protocol with less interference and good range, known for reliable home-control devices.** It uses a separate frequency band from Wi-Fi and Zigbee.',
        items: [
          'Operates in sub-GHz bands (regional frequencies), avoiding 2.4 GHz congestion.',
          'Strong reputation for reliable locks, sensors, and controls.',
          'Local by default through a Z-Wave controller.',
          'The Z-Wave Alliance gives Z-Wave Long Range (LR) a range of up to 1.5 miles (about 2.4 km) as a best case; expect less with walls. LR supports up to 4,000 nodes in a star topology to the hub instead of hopping.',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread is a modern IPv6-based low-power mesh that gives each device an IP address and underpins much of Matter.** It needs a Thread border router to connect to your network.',
        items: [
          'IP-based, so it integrates cleanly with modern networks.',
          'Requires a Thread border router (built into some hubs and speakers).',
          'A foundation for Matter devices — see [Matter local control](/smart-home/matter-local-control-guide).',
          'Thread 1.4 adds credential sharing so border routers can join an existing Thread network instead of forming a separate one; cross-brand behavior still depends on each platform. The Thread Group has also approved work on sub-GHz Thread, which is still in development.',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter: The Unifier',
        content:
          '**Matter is an application-layer standard — not a radio — that runs over Thread, Wi-Fi, and Ethernet so devices from different brands interoperate.** It can run locally through a local controller, reducing cloud dependence.',
        items: [
          'Matter standardises how devices are described and controlled across brands.',
          'It runs on top of Thread (low-power devices) or Wi-Fi/Ethernet (mains devices).',
          'Local control is possible with a local Matter controller like Home Assistant.',
          'Matter 1.6.1 is a maintenance release published in September 2026; Matter 1.5 added cameras. Whether your hub supports a release depends on its own software updates.',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'Does Matter Have Range?',
        content:
          '**Matter has no radio and therefore no range of its own — a Matter device reaches as far as the network it runs on.** Wi-Fi and Ethernet devices depend on your router; Thread devices depend on the Thread mesh.',
        items: [
          'Matter over Wi-Fi: range is your Wi-Fi coverage, so a weak signal in the garage means an unreliable device.',
          'Matter over Thread: every mains-powered device relays, so more routers extend reach; battery devices only need to reach the nearest router.',
          'Matter over Ethernet: no wireless range limit at all.',
          'For long distances or thick walls, sub-GHz protocols such as Z-Wave are generally the stronger choice, bridged into Matter through a hub.',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: 'Wireless Standards: Which Frequency Does Each Use?',
        content:
          '**Zigbee and Thread use 2.4 GHz, Z-Wave uses sub-GHz bands, and Matter has no frequency of its own because it runs over Thread, Wi-Fi, or Ethernet.** Zigbee 4.0 also defines sub-GHz operation in the 800 MHz (Europe) and 900 MHz (North America) bands.',
        columns: ['Protocol', 'Frequency', 'What it needs'],
        rows: [
          { 'Protocol': 'Zigbee', 'Frequency': '2.4 GHz; Suzi: 800/900 MHz', 'What it needs': 'Coordinator' },
          { 'Protocol': 'Z-Wave', 'Frequency': 'Sub-GHz, differs by region', 'What it needs': 'Controller' },
          { 'Protocol': 'Thread', 'Frequency': '2.4 GHz', 'What it needs': 'Thread border router' },
          { 'Protocol': 'Matter', 'Frequency': 'Uses Thread, Wi-Fi or Ethernet', 'What it needs': 'Matter controller' },
          { 'Protocol': 'Wi-Fi', 'Frequency': '2.4, 5 or 6 GHz', 'What it needs': 'Wi-Fi router' },
          { 'Protocol': 'Proprietary', 'Frequency': 'Set by the vendor', 'What it needs': 'Vendor hub or app' },
        ],
        items: [
          'Z-Wave hardware is region-specific (for example about 868 MHz in Europe and 908 MHz in the US), so buy devices and a controller for your region.',
          'Proprietary radios and app-only Wi-Fi devices work with the maker\'s hub or app unless another platform adds support for them.',
          'A Matter bridge can make Zigbee or Z-Wave devices visible to Matter apps without replacing them.',
        ],
      },
      sensors: {
        id: 'sensors',
        title: 'Zigbee, Z-Wave or Thread for Sensors?',
        content:
          '**No single protocol is best for every sensor: pick the one your hub already supports, then decide by range and device choice.** You can run several in one home if the hub has the radios.',
        items: [
          '**Zigbee:** a large choice of motion, contact, leak, and temperature sensors at low cost.',
          '**Z-Wave:** sub-GHz signals suit thick walls and distant spots such as a gate or an outbuilding.',
          '**Thread:** a fit for new Matter-over-Thread sensors; you need a Thread border router.',
          '**Mesh density:** battery sensors usually do not relay for others; mains-powered plugs, switches, and bulbs do.',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: 'What to Check in a Smart Home Hub',
        content:
          '**For reliability and future device support, check which radios the hub has, whether it runs automations locally, and whether its firmware is still being updated.** These matter more than the headline spec sheet.',
        items: [
          'Radios: Zigbee, Z-Wave, and a Thread border router, built in or as USB add-ons, cover the low-power protocols in this guide; a Matter controller ties them together.',
          'Local processing: automations should run on the hub without internet so they keep working during outages.',
          'Update policy: Matter, Thread, and Zigbee keep releasing versions, so a hub with a record of firmware updates or replaceable USB radios ages better.',
          'Breadth: hubs that combine open radios with a local Matter controller, such as Home Assistant with USB radios, support the widest range of protocols; many closed ecosystem hubs cover only some. See [best smart home hubs](/smart-home/best-smart-home-hubs-2027).',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: 'Which Protocol Should You Choose?',
        content:
          '**Choose Zigbee for a large choice of affordable devices, Z-Wave for sub-GHz range and less interference, and Matter-over-Thread for cross-brand interoperability.** A hub like Home Assistant can speak all of them with the right radios.',
        columns: ['Protocol', 'Band / range', 'Power', 'Mesh', 'Local by default', 'Maturity'],
        rows: [
          { 'Protocol': 'Zigbee', 'Band / range': '2.4 GHz, medium', 'Power': 'Low', 'Mesh': 'Yes', 'Local by default': 'Yes', 'Maturity': 'Mature' },
          { 'Protocol': 'Z-Wave', 'Band / range': 'Sub-GHz, good', 'Power': 'Low', 'Mesh': 'Yes', 'Local by default': 'Yes', 'Maturity': 'Mature' },
          { 'Protocol': 'Thread', 'Band / range': '2.4 GHz, medium', 'Power': 'Low', 'Mesh': 'Yes', 'Local by default': 'Yes', 'Maturity': 'Growing' },
          { 'Protocol': 'Matter', 'Band / range': 'Over Thread/Wi-Fi', 'Power': 'Varies', 'Mesh': 'Via Thread', 'Local by default': 'With local controller', 'Maturity': 'Growing' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is Matter a protocol or a standard?', a: 'Matter is an application-layer standard, not a radio protocol. It defines how devices are described and controlled and runs on top of transport layers like Thread, Wi-Fi, and Ethernet, which is why it can unify devices from different brands.' },
          { q: 'Do I need Thread?', a: 'Only if you use Thread-based or Matter-over-Thread devices, which need a Thread border router. Many hubs and some speakers include one. Zigbee and Z-Wave devices do not use Thread and need their own coordinator instead.' },
          { q: 'Zigbee vs Z-Wave — which is better?', a: 'Zigbee offers a large, affordable device selection on the 2.4 GHz band; Z-Wave uses sub-GHz frequencies with less interference and good range. Choose Zigbee for device choice and Z-Wave for reliability in congested 2.4 GHz environments.' },
          { q: 'Are these protocols local or cloud?', a: 'Zigbee, Z-Wave, and Thread are local by default and work through a hub with no internet. Matter can run locally through a local controller, though some Matter devices may also offer cloud features.' },
          { q: 'What are smart home protocols?', a: 'Smart home protocols are the communication standards devices use to talk to each other and to a hub. Zigbee, Z-Wave, and Thread are wireless radio protocols, while Matter is a standard that runs over Thread, Wi-Fi and Ethernet so that different brands work together. The protocol determines range, battery life, and whether a device works without the cloud.' },
          { q: 'What is the range of Matter?', a: 'Matter has no range of its own because it is not a radio. A Matter device reaches as far as the network it runs on: your Wi-Fi coverage, the Thread mesh, or a wired Ethernet connection. For long range, sub-GHz protocols such as Z-Wave are generally stronger.' },
          { q: 'Which hub supports the widest range of protocols?', a: 'A hub with Zigbee, Z-Wave, and Thread radios plus a local Matter controller covers the widest range. Open platforms like Home Assistant achieve this with USB radios, while many ecosystem hubs support only some protocols, so check the spec sheet before buying.' },
          { q: 'Is Zigbee, Z-Wave, or Thread better for smart home sensors?', a: 'None wins in every case. Zigbee offers a large choice of low-cost sensors, Z-Wave suits thick walls and longer distances, and Thread suits new Matter-over-Thread sensors. Start with the radio your hub already has.' },
          { q: 'What frequency does Matter use?', a: 'Matter has no frequency of its own. It runs over Thread (2.4 GHz), Wi-Fi (the bands your device and router support), or wired Ethernet.' },
          { q: 'Which speakers and hubs have a built-in Thread border router?', a: 'Apple lists HomePod mini, HomePod (2nd generation) and Apple TV 4K (2nd generation, and the 3rd generation Wi-Fi + Ethernet model). Google lists Nest Hub (2nd gen), Nest Hub Max, Google TV Streamer (4K) and Nest Wifi Pro; Nest Audio and Nest Mini are Matter hubs without a Thread border router.' },
          { q: 'Does adding more Thread devices make the network more stable?', a: 'It can, if the added devices are mains-powered ones that act as routers and relay traffic. Battery-powered devices such as most sensors usually do not relay, so they add no coverage.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Matter 1.5 announcement](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Zigbee 4.0 and Suzi announcement](https://csa-iot.org/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[All about Z-Wave Long Range](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Thread Group news on Thread and sub-GHz work](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Thread border router support on Apple devices](https://support.apple.com/102078) — Apple',
          '[Matter and Thread support on Google devices](https://developers.home.google.com/matter/supported-devices) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Matter & Local Control](/smart-home/matter-local-control-guide) — using Matter and Thread without cloud bridges',
          '[Home Assistant: Getting-Started Guide](/smart-home/home-assistant-getting-started) — a hub that speaks all these protocols',
          '[Smart Home Ecosystems Compared](/smart-home/smart-home-ecosystems-compared) — platforms built on these protocols',
          '[The Complete Guide to a Local Smart Home](/smart-home/local-smart-home-complete-guide) — the local-first picture',
          '[Thread and Wi-Fi 7 Routers for Smart Homes (2026)](/smart-home/thread-14-wifi-7-routers-guide) — Thread border routers and Wi-Fi 7 networking',
          '[IKEA\'s Matter Ecosystem: Complete Guide (2026)](/smart-home/ikea-matter-ecosystem-guide-2027) — an ecosystem built on these protocols',
          '[Matter 1.6 Explained](/smart-home/matter-1-6-explained) — what the current Matter release adds',
          '[Best Smart Home Hubs](/smart-home/best-smart-home-hubs-2027) — hubs compared by protocol support',
          '[Best Zigbee and Thread Dongles](/smart-home/best-zigbee-thread-dongles-2027) — USB radios that add protocols to a hub',
        ],
      },
    },
  },

  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-ar.webp',
    title: '⁨Matter⁩ و⁨Thread⁩ و⁨Zigbee⁩ و⁨Z-Wave⁩: شرح البروتوكولات (⁨2026⁩)',
    seoTitle: '⁨Zigbee⁩ و⁨Z-Wave⁩ و⁨Matter⁩ و⁨Thread⁩: الدليل ⁨2026⁩',
    intro:
      'تحدد بروتوكولات المنزل الذكي كيفية تواصل أجهزتك ومداها وما إذا كانت تعمل محليًا. يشرح هذا الدليل البسيط بروتوكولات Zigbee وZ-Wave وThread وMatter — مداها واستهلاكها للطاقة وقابلية التشغيل المتبادل وأيها محلي بشكل افتراضي — حتى تتمكن من اختيار المناسب لإعداد موثوق وخاص.',
    metaDescription:
      'مقارنة بروتوكولات ومعايير المنزل الذكي: Matter وThread وZigbee وZ-Wave من حيث المدى والطاقة والشبكة المتداخلة والتحكم المحلي، مع أحدث الإصدارات.',
    twitterDescription:
      'مقارنة بروتوكولات المنزل الذكي: Zigbee مقابل Z-Wave مقابل Thread مقابل Matter في المدى والطاقة والتحكم المحلي وأحدث الإصدارات.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'الأشخاص الذين يختارون أجهزة المنزل الذكي حسب البروتوكول',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'الفرق بين matter thread zigbee z-wave',
      'شرح بروتوكولات المنزل الذكي',
      'zigbee مقابل z-wave',
      'ما هو matter للمنزل الذكي',
      'بروتوكول thread للمنزل الذكي',
    ],
    leadAnswerBlock:
      '**Zigbee وZ-Wave بروتوكولات شبكية ناضجة منخفضة الطاقة، وThread هو الشبكة الشبكية الحديثة المبنية على IP منخفضة الطاقة، وMatter هو معيار طبقة التطبيقات الذي يعمل عبر Thread وWi-Fi وEthernet لتوحيد الأجهزة.** Zigbee وZ-Wave وThread محلية بشكل افتراضي؛ يمكن تشغيل Matter محليًا من خلال متحكم محلي. الإصدارات الحالية هي Matter 1.6.1 وThread 1.4 وZigbee 4.0 وZ-Wave Long Range.',
    quickAnswerTop: {
      ar: {
        question: 'ما الفرق بين Matter وThread وZigbee وZ-Wave؟',
        answer:
          'Zigbee وZ-Wave بروتوكولا شبكة لاسلكية شبكية منخفضة الطاقة راسخان للحساسات وأدوات التحكم. Thread شبكة شبكية حديثة منخفضة الطاقة مبنية على IP. Matter ليس تردد لاسلكي بل معيار يعمل عبر Thread وWi-Fi وEthernet لتمكين التفاهم بين الأجهزة من علامات تجارية مختلفة. Zigbee وZ-Wave وThread محلية بشكل افتراضي.',
        bullets: [
          'Zigbee: شبكة شبكية مفتوحة بـ 2.4 GHz، نطاق أجهزة ضخم',
          'Z-Wave: شبكة شبكية دون GHz، تداخل أقل، مدى جيد',
          'Thread: شبكة شبكية حديثة منخفضة الطاقة مبنية على IP',
          'Matter: معيار عبر Thread/Wi-Fi/Ethernet، وليس تردد لاسلكي',
          'Zigbee وZ-Wave وThread محلية بشكل افتراضي',
          'الإصدارات الحالية: Matter 1.6.1 وThread 1.4 وZigbee 4.0 وZ-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'لماذا تهم البروتوكولات', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter (الموحِّد)', anchor: 'matter' },
      { label: 'هل لـ Matter مدى؟', anchor: 'matter-range' },
      { label: 'الترددات', anchor: 'frequencies' },
      { label: 'الحساسات', anchor: 'sensors' },
      { label: 'ما الذي تفحصه في المحور', anchor: 'hub-checklist' },
      { label: 'أيها تختار', anchor: 'which-to-choose' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee وZ-Wave ترددات لاسلكية شبكية ناضجة منخفضة الطاقة، وThread الشبكة الشبكية الحديثة المبنية على IP، وMatter معيار يعمل عبر Thread وWi-Fi وEthernet لتوحيد الأجهزة؛ ويمكن للجسور إضافة أجهزة Zigbee وZ-Wave.' },
      { type: 'plain-terms', content: 'البروتوكولات هي اللغات التي تتحدثها أجهزة المنزل الذكي. Zigbee وZ-Wave شبكات لاسلكية قديمة وموثوقة. Thread شبكة شبكية أحدث مبنية على معايير الإنترنت. Matter ليس تردد لاسلكي على الإطلاق — بل معيار مشترك يجعل الأجهزة من علامات تجارية مختلفة تعمل معًا، ويمكنه العمل دون سحابة.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'Zigbee: شبكة شبكية مفتوحة بـ 2.4 GHz بمنظومة أجهزة واسعة؛ يحتاج منسقًا',
          'Z-Wave: شبكة شبكية دون GHz بتداخل أقل ومدى جيد؛ ناضجة وموثوقة',
          'Thread: شبكة شبكية حديثة منخفضة الطاقة مبنية على IPv6 تدعم كثيرًا من Matter',
          'Matter: معيار طبقة تطبيق (وليس تردد لاسلكي) عبر Thread وWi-Fi وEthernet',
          'Zigbee وZ-Wave وThread محلية بشكل افتراضي؛ Matter يعمل محليًا عبر متحكم محلي',
          'اختر حسب توفر الأجهزة وما إذا أردت مدى دون GHz (Z-Wave) أو اختيارًا واسعًا (Zigbee)',
          'الإصدارات: Matter 1.6.1 وThread 1.4 وZigbee 4.0 (مع Suzi في النطاق دون الجيجاهرتز) وZ-Wave Long Range؛ Zigbee 4.0 متوافق مع Zigbee 3.0، ويحافظ Z-Wave LR على التوافق مع Z-Wave',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: 'لماذا تهم البروتوكولات',
        content:
          '**يحدد البروتوكول الذي يستخدمه الجهاز مداه وعمر البطارية والموثوقية وما إذا كان يعمل دون سحابة.** اختيار بروتوكولات متوافقة يتجنب درجًا مليئًا بأجهزة غير متوافقة.',
        items: [
          '**الموثوقية:** تُمرّر البروتوكولات الشبكية الإشارات بين الأجهزة، مما يمدد التغطية.',
          '**التحكم المحلي:** البروتوكولات المحلية تعمل عبر مركز بلا إنترنت — راجع [الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide).',
          '**التوافق:** المركز الذي يتحدث بروتوكولات أجهزتك يربطها معًا.',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee بروتوكول شبكي مفتوح منخفض الطاقة بـ 2.4 GHz مع تشكيلة كبيرة من الأجهزة الميسورة.** يحتاج منسقًا (عصا USB أو مركز) ويمرر الإشارات عبر الأجهزة المتصلة بالكهرباء.',
        items: [
          'نظام بيئي ضخم من المصابيح والحساسات والقوابس والمفاتيح.',
          'يشترك في نطاق 2.4 GHz مع Wi-Fi، لذا يهم موضع التثبيت.',
          'محلي بشكل افتراضي عبر منسق Zigbee على مركزك.',
          'يضيف Zigbee 4.0 التشغيل في النطاق دون الجيجاهرتز (بعلامة Suzi) وإعداد Zigbee Direct، ويظل متوافقًا مع Zigbee 3.0؛ ويتطلب النطاق دون الجيجاهرتز عتادًا جديدًا، وقد فُتح اعتماد منتجات Suzi.',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave بروتوكول شبكي منخفض الطاقة دون GHz بتداخل أقل ومدى جيد، مشهور بأجهزة تحكم منزلية موثوقة.** يستخدم نطاق تردد منفصلًا عن Wi-Fi وZigbee.',
        items: [
          'يعمل في نطاقات دون GHz (ترددات إقليمية)، متجنبًا ازدحام 2.4 GHz.',
          'سمعة قوية في الأقفال والحساسات وأدوات التحكم الموثوقة.',
          'محلي بشكل افتراضي عبر متحكم Z-Wave.',
          'يذكر تحالف Z-Wave لـ Z-Wave Long Range (LR) مدى يصل إلى 1.5 ميل (نحو 2.4 كم) في أفضل الأحوال، ويقل مع وجود الجدران. يدعم LR حتى 4,000 عقدة بطوبولوجيا نجمية نحو المحور بدلًا من القفزات.',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread شبكة شبكية حديثة منخفضة الطاقة مبنية على IPv6 تمنح كل جهاز عنوان IP وتدعم كثيرًا من Matter.** يحتاج موجه حدودي Thread للاتصال بشبكتك.',
        items: [
          'مبني على IP، فيتكامل بسلاسة مع الشبكات الحديثة.',
          'يتطلب موجه حدودي Thread (مدمج في بعض المراكز والسماعات).',
          'أساس لأجهزة Matter — راجع [التحكم المحلي بـ Matter](/ar/smart-home/matter-local-control-guide).',
          'يضيف Thread 1.4 مشاركة بيانات الاعتماد ليتمكن موجّه الحدود من الانضمام إلى شبكة Thread قائمة بدلًا من إنشاء شبكة منفصلة؛ ولا يزال السلوك بين العلامات التجارية يعتمد على كل منصة. كما وافقت Thread Group على العمل على Thread دون الجيجاهرتز، وهو قيد التطوير.',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter: الموحِّد',
        content:
          '**Matter معيار طبقة تطبيق — وليس تردد لاسلكي — يعمل عبر Thread وWi-Fi وEthernet لتمكين التشغيل المتبادل بين الأجهزة من علامات تجارية مختلفة.** يمكنه العمل محليًا عبر متحكم محلي، مما يُقلل الاعتماد على السحابة.',
        items: [
          'يوحّد Matter كيفية وصف الأجهزة والتحكم فيها عبر العلامات التجارية.',
          'يعمل فوق Thread (للأجهزة منخفضة الطاقة) أو Wi-Fi/Ethernet (للأجهزة المتصلة بالكهرباء).',
          'التحكم المحلي ممكن مع متحكم Matter محلي مثل Home Assistant.',
          'Matter 1.6.1 إصدار صيانة نُشر في سبتمبر 2026، وأضاف Matter 1.5 دعم الكاميرات. ويتوقف دعم محورك لأي إصدار على تحديثاته البرمجية.',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'هل لـ Matter مدى؟',
        content:
          '**Matter ليس جهاز راديو، لذلك لا مدى خاص به؛ يصل جهاز Matter إلى حيث تصل الشبكة التي يعمل عليها.** تعتمد أجهزة Wi-Fi وEthernet على الموجّه، وتعتمد أجهزة Thread على شبكة Thread المتداخلة.',
        items: [
          'Matter عبر Wi-Fi: المدى هو تغطية Wi-Fi لديك، فالإشارة الضعيفة في المرآب تعني جهازًا غير موثوق.',
          'Matter عبر Thread: يعيد كل جهاز موصول بالكهرباء إرسال الإشارة، فزيادة الموجّهات توسّع المدى؛ وتحتاج الأجهزة التي تعمل بالبطارية فقط إلى الوصول لأقرب موجّه.',
          'Matter عبر Ethernet: لا حدّ لمدى لاسلكي إطلاقًا.',
          'للمسافات الطويلة أو الجدران السميكة، تكون بروتوكولات النطاق دون الجيجاهرتز مثل Z-Wave عادةً الخيار الأقوى، وتُربط بـ Matter عبر محور.',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: 'المعايير اللاسلكية: ما التردد الذي يستخدمه كل منها؟',
        content:
          '**يستخدم Zigbee وThread نطاق 2.4 GHz، ويستخدم Z-Wave نطاقات دون GHz، أما Matter فلا تردد خاصًا به لأنه يعمل عبر Thread أو Wi-Fi أو Ethernet.** ويعرّف Zigbee 4.0 أيضًا التشغيل دون الجيجاهرتز في نطاقي 800 MHz (أوروبا) و900 MHz (أمريكا الشمالية).',
        columns: ['البروتوكول', 'التردد', 'ما يحتاجه'],
        rows: [
          { 'البروتوكول': 'Zigbee', 'التردد': '2.4 GHz؛ Suzi: 800/900 MHz', 'ما يحتاجه': 'منسّق' },
          { 'البروتوكول': 'Z-Wave', 'التردد': 'دون GHz، يختلف حسب المنطقة', 'ما يحتاجه': 'متحكم' },
          { 'البروتوكول': 'Thread', 'التردد': '2.4 GHz', 'ما يحتاجه': 'موجه حدودي Thread' },
          { 'البروتوكول': 'Matter', 'التردد': 'عبر Thread أو Wi-Fi أو Ethernet', 'ما يحتاجه': 'متحكم Matter' },
          { 'البروتوكول': 'Wi-Fi', 'التردد': '2.4 أو 5 أو 6 GHz', 'ما يحتاجه': 'موجّه Wi-Fi' },
          { 'البروتوكول': 'خاص بالشركة', 'التردد': 'تحدده الشركة المصنعة', 'ما يحتاجه': 'محور الشركة أو تطبيقها' },
        ],
        items: [
          'تختلف ترددات عتاد Z-Wave حسب المنطقة (نحو 868 MHz في أوروبا و908 MHz في الولايات المتحدة)، فاشترِ الأجهزة والمتحكم المناسبين لمنطقتك.',
          'تعمل الأنظمة اللاسلكية الخاصة وأجهزة Wi-Fi المقيدة بتطبيق مع محور الشركة أو تطبيقها، ما لم تدعمها منصة أخرى.',
          'يمكن لجسر Matter إظهار أجهزة Zigbee أو Z-Wave في تطبيقات Matter دون استبدالها.',
        ],
      },
      sensors: {
        id: 'sensors',
        title: 'Zigbee أم Z-Wave أم Thread للحساسات؟',
        content:
          '**لا يوجد بروتوكول هو الأفضل لكل حساس: ابدأ بما يدعمه محورك، ثم قرر حسب المدى وتنوع الأجهزة.** ويمكنك الجمع بين عدة بروتوكولات عند توفر أجهزة الراديو المناسبة.',
        items: [
          '**Zigbee:** تشكيلة كبيرة من حساسات الحركة والأبواب والتسرب والحرارة بتكلفة منخفضة.',
          '**Z-Wave:** تناسب إشارة دون GHz الجدران السميكة والأماكن البعيدة مثل البوابة أو الملحق.',
          '**Thread:** يناسب حساسات Matter-over-Thread الجديدة، وتحتاج إلى موجه حدودي Thread.',
          '**كثافة الشبكة:** لا تعيد حساسات البطارية الإرسال عادةً، بينما تفعل المقابس والمفاتيح والمصابيح المتصلة بالكهرباء.',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: 'ما الذي تفحصه في محور المنزل الذكي',
        content:
          '**للموثوقية ودعم الأجهزة مستقبلًا، افحص أجهزة الراديو في المحور، وهل ينفّذ الأتمتة محليًا، وهل لا يزال برنامجه الثابت يتلقى التحديثات.** هذه أهم من جدول المواصفات على العلبة.',
        items: [
          'أجهزة الراديو: Zigbee وZ-Wave وموجّه حدود Thread، مدمجة أو كإضافات USB، تغطي البروتوكولات منخفضة الطاقة في هذا الدليل؛ ويربطها متحكّم Matter.',
          'المعالجة المحلية: يجب أن تعمل الأتمتة على المحور دون إنترنت لتستمر أثناء الانقطاعات.',
          'سياسة التحديث: تواصل Matter وThread وZigbee إصدار نسخ جديدة، لذا يتقدّم في العمر بشكل أفضل المحور ذو السجل في تحديث البرنامج الثابت أو أجهزة راديو USB القابلة للاستبدال.',
          'الاتساع: المحاور التي تجمع أجهزة راديو مفتوحة مع متحكّم Matter محلي، مثل Home Assistant مع راديوهات USB، تدعم أوسع نطاق من البروتوكولات؛ وكثير من محاور المنظومات المغلقة تغطي بعضها فقط. راجع [أفضل محاور المنزل الذكي](/ar/smart-home/best-smart-home-hubs-2027).',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: 'أي بروتوكول تختار؟',
        content:
          '**اختر Zigbee لتشكيلة كبيرة من الأجهزة الميسورة، وZ-Wave للمدى دون GHz والتداخل الأقل، وMatter-over-Thread للتشغيل المتبادل بين العلامات التجارية.** يستطيع مركز مثل Home Assistant التعامل معها جميعًا عند توفر أجهزة الراديو المناسبة.',
        columns: ['البروتوكول', 'النطاق / المدى', 'الطاقة', 'شبكة شبكية', 'محلي بشكل افتراضي', 'النضج'],
        rows: [
          { 'البروتوكول': 'Zigbee', 'النطاق / المدى': '2.4 GHz، متوسط', 'الطاقة': 'منخفضة', 'شبكة شبكية': 'نعم', 'محلي بشكل افتراضي': 'نعم', 'النضج': 'ناضج' },
          { 'البروتوكول': 'Z-Wave', 'النطاق / المدى': 'دون GHz، جيد', 'الطاقة': 'منخفضة', 'شبكة شبكية': 'نعم', 'محلي بشكل افتراضي': 'نعم', 'النضج': 'ناضج' },
          { 'البروتوكول': 'Thread', 'النطاق / المدى': '2.4 GHz، متوسط', 'الطاقة': 'منخفضة', 'شبكة شبكية': 'نعم', 'محلي بشكل افتراضي': 'نعم', 'النضج': 'في نمو' },
          { 'البروتوكول': 'Matter', 'النطاق / المدى': 'عبر Thread/Wi-Fi', 'الطاقة': 'متفاوتة', 'شبكة شبكية': 'عبر Thread', 'محلي بشكل افتراضي': 'مع متحكم محلي', 'النضج': 'في نمو' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل Matter بروتوكول أم معيار؟', a: 'Matter معيار طبقة تطبيق، وليس بروتوكول لاسلكي. يحدد كيفية وصف الأجهزة والتحكم فيها ويعمل فوق طبقات النقل مثل Thread وWi-Fi وEthernet، ولهذا يمكنه توحيد الأجهزة من علامات تجارية مختلفة.' },
          { q: 'هل أحتاج إلى Thread؟', a: 'فقط إذا كنت تستخدم أجهزة مبنية على Thread أو Matter-over-Thread، التي تحتاج موجه حدودي Thread. كثير من المراكز وبعض السماعات تتضمنه. أجهزة Zigbee وZ-Wave لا تستخدم Thread وتحتاج منسقها الخاص.' },
          { q: 'Zigbee مقابل Z-Wave — أيهما أفضل؟', a: 'يوفر Zigbee تشكيلة كبيرة من الأجهزة الميسورة على نطاق 2.4 GHz؛ ويستخدم Z-Wave ترددات دون GHz بتداخل أقل ومدى جيد. اختر Zigbee لتنوع الأجهزة وZ-Wave للموثوقية في بيئات 2.4 GHz المزدحمة.' },
          { q: 'هل هذه البروتوكولات محلية أم سحابية؟', a: 'Zigbee وZ-Wave وThread محلية بشكل افتراضي وتعمل عبر مركز بلا إنترنت. Matter يمكنه العمل محليًا عبر متحكم محلي، وإن كانت بعض أجهزة Matter قد تقدم ميزات سحابية أيضًا.' },
          { q: 'ما هي بروتوكولات المنزل الذكي؟', a: 'بروتوكولات المنزل الذكي هي معايير الاتصال التي تستخدمها الأجهزة للتخاطب فيما بينها ومع المحور. Zigbee وZ-Wave وThread بروتوكولات راديو لاسلكية، أما Matter فمعيار يعمل عبر Thread وWi-Fi وEthernet ويتيح لعلامات تجارية مختلفة العمل معًا. ويحدد البروتوكول المدى وعمر البطارية وما إذا كان الجهاز يعمل دون السحابة.' },
          { q: 'ما مدى Matter؟', a: 'لا مدى خاص بـ Matter لأنه ليس جهاز راديو. يصل جهاز Matter إلى حيث تصل الشبكة التي يعمل عليها: تغطية Wi-Fi لديك أو شبكة Thread المتداخلة أو اتصال Ethernet سلكي. وللمدى البعيد تكون بروتوكولات النطاق دون الجيجاهرتز مثل Z-Wave عادةً أقوى.' },
          { q: 'أي محور يدعم أوسع نطاق من البروتوكولات؟', a: 'المحور المزوّد بأجهزة راديو Zigbee وZ-Wave وThread مع متحكّم Matter محلي يغطي أوسع نطاق. تحقق المنصات المفتوحة مثل Home Assistant ذلك عبر راديوهات USB، بينما تدعم كثير من محاور المنظومات بعض البروتوكولات فقط، فراجع جدول المواصفات قبل الشراء.' },
          { q: 'أيهما أفضل لحساسات المنزل الذكي: Zigbee أم Z-Wave أم Thread؟', a: 'لا يتفوق أي منها في كل الحالات. يوفر Zigbee حساسات رخيصة كثيرة، ويناسب Z-Wave الجدران السميكة والمسافات الأطول، ويناسب Thread حساسات Matter-over-Thread الجديدة. ابدأ بالراديو الموجود في محورك.' },
          { q: 'ما التردد الذي يستخدمه Matter؟', a: 'لا تردد خاصًا بـ Matter. فهو يعمل عبر Thread (2.4 GHz) أو Wi-Fi (النطاقات التي يدعمها الجهاز والموجّه) أو Ethernet السلكي.' },
          { q: 'أي السماعات والمحاور تتضمن موجه حدودي Thread مدمجًا؟', a: 'تذكر Apple: HomePod mini وHomePod (الجيل الثاني) وApple TV 4K (الجيل الثاني، وطراز الجيل الثالث Wi-Fi + Ethernet). وتذكر Google: Nest Hub (الجيل الثاني) وNest Hub Max وGoogle TV Streamer (4K) وNest Wifi Pro؛ أما Nest Audio وNest Mini فهما محورا Matter دون موجه حدودي Thread.' },
          { q: 'هل تزيد إضافة أجهزة Thread من استقرار الشبكة؟', a: 'قد يحدث ذلك إذا كانت الأجهزة المضافة متصلة بالكهرباء وتعمل كموجّهات تعيد الإرسال. أما أجهزة البطارية كمعظم الحساسات فلا تعيد الإرسال عادةً، فلا توسّع التغطية.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[إعلان Matter 1.6 (بالإنجليزية)](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[إعلان Matter 1.5 (بالإنجليزية)](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[إعلان Zigbee 4.0 وSuzi (بالإنجليزية)](https://csa-iot.org/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[نظرة على Z-Wave Long Range (بالإنجليزية)](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[بيان Thread Group حول Thread ودون الجيجاهرتز (بالإنجليزية)](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[دعم Thread في أجهزة Apple](https://support.apple.com/ar-ae/102078) — Apple',
          '[دعم Matter وThread في أجهزة Google](https://developers.home.google.com/matter/supported-devices?hl=ar) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Matter والتحكم المحلي](/ar/smart-home/matter-local-control-guide) — استخدام Matter وThread بدون جسور سحابية',
          '[Home Assistant: دليل البدء](/ar/smart-home/home-assistant-getting-started) — مركز يتحدث كل هذه البروتوكولات',
          '[مقارنة منظومات المنزل الذكي](/ar/smart-home/smart-home-ecosystems-compared) — المنصات المبنية على هذه البروتوكولات',
          '[الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide) — الصورة الكاملة للمحلي أولًا',
          '[Thread وأجهزة توجيه Wi-Fi 7 للمنازل الذكية (2026)](/ar/smart-home/thread-14-wifi-7-routers-guide) — موجّهات Thread الحدودية وشبكات Wi-Fi 7',
          '[نظام IKEA البيئي لـ Matter: دليل شامل (2026)](/ar/smart-home/ikea-matter-ecosystem-guide-2027) — نظام بيئي مبني على هذه البروتوكولات',
          '[شرح Matter 1.6](/ar/smart-home/matter-1-6-explained) — ما الذي يضيفه إصدار Matter الحالي',
          '[أفضل محاور المنزل الذكي](/ar/smart-home/best-smart-home-hubs-2027) — محاور مقارنة بحسب دعم البروتوكولات',
          '[أفضل دونغلات Zigbee وThread](/ar/smart-home/best-zigbee-thread-dongles-2027) — راديوهات USB تضيف بروتوكولات إلى المحور',
        ],
      },
    },
  },

  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-de.webp',
    title: 'Matter, Thread, Zigbee, Z-Wave: Protokolle erklärt (2026)',
    seoTitle: 'Smart-Home-Protokolle 2026: Matter, Thread, Zigbee, Z-Wave',
    intro:
      'Smart-Home-Protokolle bestimmen, wie Ihre Geräte kommunizieren, wie weit sie reichen und ob sie lokal funktionieren. Dieser verständliche Leitfaden erklärt Zigbee, Z-Wave, Thread und Matter – ihre Reichweite, ihren Stromverbrauch, ihre Interoperabilität und welche standardmäßig lokal sind –, damit Sie die richtigen für ein zuverlässiges, privates Setup wählen.',
    metaDescription:
      'Smart-Home-Protokolle und Standards im Vergleich: Matter, Thread, Zigbee und Z-Wave nach Reichweite, Strom, Mesh und lokaler Steuerung – mit aktuellen Versionen.',
    twitterDescription:
      'Smart-Home-Protokolle im Vergleich: Zigbee vs Z-Wave vs Thread vs Matter bei Reichweite, Strom, lokaler Steuerung und aktuellen Versionen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Menschen, die Smart-Home-Geräte nach Protokoll wählen',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'matter thread zigbee z-wave unterschied',
      'smart home protokolle erklärt',
      'zigbee vs z-wave',
      'was ist matter smart home',
      'thread protokoll smart home',
    ],
    leadAnswerBlock:
      '**Zigbee und Z-Wave sind ausgereifte stromsparende Mesh-Protokolle, Thread ist das moderne IP-basierte stromsparende Mesh, und Matter ist der Standard auf Anwendungsebene, der über Thread, WLAN und Ethernet läuft, um Geräte zu vereinheitlichen.** Zigbee, Z-Wave und Thread sind standardmäßig lokal; Matter kann über einen lokalen Controller lokal laufen. Aktuelle Versionen sind Matter 1.6.1, Thread 1.4, Zigbee 4.0 und Z-Wave Long Range.',
    quickAnswerTop: {
      de: {
        question: 'Was ist der Unterschied zwischen Matter, Thread, Zigbee und Z-Wave?',
        answer:
          'Zigbee und Z-Wave sind etablierte stromsparende drahtlose Mesh-Protokolle für Sensoren und Steuerungen. Thread ist ein neueres IP-basiertes stromsparendes Mesh. Matter ist kein Funk, sondern ein Standard, der über Thread, WLAN und Ethernet läuft, damit Geräte verschiedener Marken zusammenarbeiten. Zigbee, Z-Wave und Thread sind standardmäßig lokal.',
        bullets: [
          'Zigbee: 2.4 GHz offenes Mesh, riesige Geräteauswahl',
          'Z-Wave: Sub-GHz-Mesh, weniger Störungen, gute Reichweite',
          'Thread: modernes IP-basiertes stromsparendes Mesh',
          'Matter: ein Standard über Thread/WLAN/Ethernet, kein Funk',
          'Zigbee, Z-Wave, Thread sind standardmäßig lokal',
          'Aktuelle Versionen: Matter 1.6.1, Thread 1.4, Zigbee 4.0, Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Warum Protokolle wichtig sind', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter (der Vereinheitlicher)', anchor: 'matter' },
      { label: 'Hat Matter eine Reichweite?', anchor: 'matter-range' },
      { label: 'Frequenzen', anchor: 'frequencies' },
      { label: 'Sensoren', anchor: 'sensors' },
      { label: 'Worauf es beim Hub ankommt', anchor: 'hub-checklist' },
      { label: 'Welches wählen', anchor: 'which-to-choose' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee und Z-Wave sind ausgereifte stromsparende Mesh-Funks, Thread ist das moderne IP-basierte Mesh, und Matter ist ein Standard, der über Thread, WLAN und Ethernet läuft, um Geräte zu vereinheitlichen; Bridges können Zigbee- und Z-Wave-Geräte einbinden.' },
      { type: 'plain-terms', content: 'Protokolle sind die Sprachen, die Smart-Home-Geräte sprechen. Zigbee und Z-Wave sind ältere, zuverlässige drahtlose Meshes. Thread ist ein neueres Mesh auf Basis von Internet-Standards. Matter ist überhaupt kein Funk – es ist ein gemeinsamer Standard, der Geräte verschiedener Marken zusammenarbeiten lässt, und kann ohne Cloud laufen.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Zigbee: 2.4 GHz offenes Mesh mit großer Geräteauswahl; benötigt einen Koordinator',
          'Z-Wave: Sub-GHz-Mesh mit weniger Störungen und guter Reichweite; ausgereift und zuverlässig',
          'Thread: modernes IP-basiertes stromsparendes Mesh, das viel von Matter trägt',
          'Matter: ein Standard auf Anwendungsebene (kein Funk) über Thread, WLAN und Ethernet',
          'Zigbee, Z-Wave und Thread sind standardmäßig lokal; Matter läuft lokal über einen lokalen Controller',
          'Wählen Sie nach Geräteverfügbarkeit und ob Sie Sub-GHz-Reichweite (Z-Wave) oder breite Auswahl (Zigbee) wollen',
          'Versionen: Matter 1.6.1, Thread 1.4, Zigbee 4.0 (mit Sub-GHz-Suzi) und Z-Wave Long Range; Zigbee 4.0 ist abwärtskompatibel zu Zigbee 3.0, und Z-Wave LR bleibt abwärtskompatibel zu Z-Wave',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: 'Warum Protokolle wichtig sind',
        content:
          '**Das Protokoll eines Geräts bestimmt seine Reichweite, Akkulaufzeit, Zuverlässigkeit und ob es ohne Cloud funktionieren kann.** Kompatible Protokolle zu wählen vermeidet eine Schublade voller inkompatibler Geräte.',
        items: [
          '**Zuverlässigkeit:** Mesh-Protokolle leiten Signale zwischen Geräten weiter und erweitern die Abdeckung.',
          '**Lokale Steuerung:** Lokale Protokolle funktionieren über einen Hub ohne Internet – siehe [der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide).',
          '**Kompatibilität:** Ein Hub, der die Protokolle Ihrer Geräte spricht, verbindet sie miteinander.',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee ist ein offenes, stromsparendes 2.4-GHz-Mesh-Protokoll mit großer Auswahl an erschwinglichen Geräten.** Es benötigt einen Koordinator (einen USB-Stick oder Hub) und leitet über netzbetriebene Geräte weiter.',
        items: [
          'Riesiges Ökosystem aus Leuchtmitteln, Sensoren, Steckdosen und Schaltern.',
          'Teilt das 2.4-GHz-Band mit WLAN, daher ist die Platzierung wichtig.',
          'Standardmäßig lokal über einen Zigbee-Koordinator an Ihrem Hub.',
          'Zigbee 4.0 ergänzt Sub-GHz-Betrieb (Marke Suzi) und die Einrichtung über Zigbee Direct und bleibt abwärtskompatibel zu Zigbee 3.0; Sub-GHz erfordert neue Hardware, die Suzi-Produktzertifizierung ist eröffnet.',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave ist ein Sub-GHz-stromsparendes Mesh-Protokoll mit weniger Störungen und guter Reichweite, bekannt für zuverlässige Steuergeräte.** Es nutzt ein anderes Frequenzband als WLAN und Zigbee.',
        items: [
          'Arbeitet in Sub-GHz-Bändern (regionale Frequenzen) und vermeidet die 2.4-GHz-Überlastung.',
          'Starker Ruf für zuverlässige Schlösser, Sensoren und Steuerungen.',
          'Standardmäßig lokal über einen Z-Wave-Controller.',
          'Die Z-Wave Alliance nennt für Z-Wave Long Range (LR) bis zu 1,5 Meilen (rund 2,4 km) Reichweite als Bestfall; mit Wänden ist weniger zu erwarten. LR unterstützt bis zu 4.000 Knoten in einer Sterntopologie zum Hub statt Weiterleitung über Hops.',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread ist ein modernes IPv6-basiertes stromsparendes Mesh, das jedem Gerät eine IP-Adresse gibt und viel von Matter trägt.** Es benötigt einen Thread-Border-Router, um sich mit Ihrem Netzwerk zu verbinden.',
        items: [
          'IP-basiert, lässt sich daher sauber in moderne Netzwerke integrieren.',
          'Benötigt einen Thread-Border-Router (in manchen Hubs und Lautsprechern eingebaut).',
          'Eine Grundlage für Matter-Geräte – siehe [Matter lokale Steuerung](/de/smart-home/matter-local-control-guide).',
          'Thread 1.4 bringt Credential Sharing, damit Border-Router einem bestehenden Thread-Netzwerk beitreten können, statt ein separates zu bilden; das markenübergreifende Verhalten hängt weiterhin von der jeweiligen Plattform ab. Die Thread Group hat außerdem Arbeiten an Thread im Sub-GHz-Band beschlossen, die noch laufen.',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter: Der Vereinheitlicher',
        content:
          '**Matter ist ein Standard auf Anwendungsebene – kein Funk –, der über Thread, WLAN und Ethernet läuft, damit Geräte verschiedener Marken interoperabel sind.** Es kann über einen lokalen Controller lokal laufen und so die Cloud-Abhängigkeit verringern.',
        items: [
          'Matter standardisiert, wie Geräte markenübergreifend beschrieben und gesteuert werden.',
          'Es läuft auf Thread (stromsparende Geräte) oder WLAN/Ethernet (netzbetriebene Geräte).',
          'Lokale Steuerung ist mit einem lokalen Matter-Controller wie Home Assistant möglich.',
          'Matter 1.6.1 ist ein Wartungsrelease vom September 2026; Matter 1.5 brachte Kameras. Ob Ihr Hub eine Version unterstützt, hängt von seinen eigenen Software-Updates ab.',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'Hat Matter eine Reichweite?',
        content:
          '**Matter ist kein Funk und hat daher keine eigene Reichweite – ein Matter-Gerät reicht so weit wie das Netzwerk, in dem es läuft.** WLAN- und Ethernet-Geräte hängen von Ihrem Router ab, Thread-Geräte vom Thread-Mesh.',
        items: [
          'Matter über WLAN: Die Reichweite ist Ihre WLAN-Abdeckung; ein schwaches Signal in der Garage bedeutet ein unzuverlässiges Gerät.',
          'Matter über Thread: Jedes netzbetriebene Gerät leitet weiter, mehr Router erweitern also die Reichweite; Batteriegeräte müssen nur den nächsten Router erreichen.',
          'Matter über Ethernet: keinerlei Funkreichweitenbegrenzung.',
          'Für große Entfernungen oder dicke Wände sind Sub-GHz-Protokolle wie Z-Wave meist die stärkere Wahl und werden über einen Hub in Matter eingebunden.',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: 'Smart-Home-Funkstandards: Welche Frequenz nutzt welcher?',
        content:
          '**Zigbee und Thread funken auf 2.4 GHz, Z-Wave in Sub-GHz-Bändern, und Matter hat keine eigene Frequenz, weil es über Thread, WLAN oder Ethernet läuft.** Zigbee 4.0 definiert zusätzlich Sub-GHz-Betrieb im 800-MHz-Band (Europa) und 900-MHz-Band (Nordamerika).',
        columns: ['Protokoll', 'Frequenz', 'Benötigt'],
        rows: [
          { 'Protokoll': 'Zigbee', 'Frequenz': '2.4 GHz; Suzi: 800/900 MHz', 'Benötigt': 'Koordinator' },
          { 'Protokoll': 'Z-Wave', 'Frequenz': 'Sub-GHz, je nach Region', 'Benötigt': 'Controller' },
          { 'Protokoll': 'Thread', 'Frequenz': '2.4 GHz', 'Benötigt': 'Thread-Border-Router' },
          { 'Protokoll': 'Matter', 'Frequenz': 'Nutzt Thread, WLAN, Ethernet', 'Benötigt': 'Matter-Controller' },
          { 'Protokoll': 'WLAN (Wi-Fi)', 'Frequenz': '2.4, 5 oder 6 GHz', 'Benötigt': 'WLAN-Router' },
          { 'Protokoll': 'Proprietär', 'Frequenz': 'Vom Hersteller festgelegt', 'Benötigt': 'Hersteller-Hub oder App' },
        ],
        items: [
          'Z-Wave-Hardware ist regionsgebunden (in Europa etwa 868 MHz, in den USA etwa 908 MHz): Kaufen Sie Geräte und Controller für Ihre Region.',
          'Proprietäre Funksysteme und reine App-WLAN-Geräte funktionieren mit Hub oder App des Herstellers, sofern keine andere Plattform sie unterstützt.',
          'Eine Matter-Bridge kann Zigbee- oder Z-Wave-Geräte in Matter-Apps sichtbar machen, ohne dass Sie sie ersetzen.',
        ],
      },
      sensors: {
        id: 'sensors',
        title: 'Zigbee, Z-Wave oder Thread für Sensoren?',
        content:
          '**Kein Protokoll ist für jeden Sensor das beste: Nehmen Sie das, was Ihr Hub bereits unterstützt, und entscheiden Sie dann nach Reichweite und Geräteauswahl.** Mit den passenden Funkmodulen können Sie mehrere parallel betreiben.',
        items: [
          '**Zigbee:** große Auswahl an günstigen Bewegungs-, Tür-/Fenster-, Wasser- und Temperatursensoren.',
          '**Z-Wave:** Sub-GHz-Funk eignet sich für dicke Wände und entfernte Stellen wie Tor oder Nebengebäude.',
          '**Thread:** passend für neue Matter-über-Thread-Sensoren; Sie brauchen einen Thread-Border-Router.',
          '**Mesh-Dichte:** Batteriesensoren leiten meist nicht für andere weiter; netzbetriebene Steckdosen, Schalter und Lampen schon.',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: 'Worauf es bei einem Smart-Home-Hub ankommt',
        content:
          '**Für Zuverlässigkeit und künftige Geräteunterstützung prüfen Sie, welche Funkmodule der Hub hat, ob er Automationen lokal ausführt und ob seine Firmware noch aktualisiert wird.** Das zählt mehr als das Datenblatt auf der Verpackung.',
        items: [
          'Funkmodule: Zigbee, Z-Wave und ein Thread-Border-Router – eingebaut oder als USB-Erweiterung – decken die stromsparenden Protokolle dieses Leitfadens ab; ein Matter-Controller verbindet sie.',
          'Lokale Verarbeitung: Automationen sollten ohne Internet auf dem Hub laufen, damit sie bei Ausfällen weiterarbeiten.',
          'Update-Politik: Matter, Thread und Zigbee veröffentlichen weiter neue Versionen; ein Hub mit Firmware-Update-Historie oder austauschbaren USB-Funkmodulen altert besser.',
          'Breite: Hubs, die offene Funkmodule mit einem lokalen Matter-Controller kombinieren, etwa Home Assistant mit USB-Funkmodulen, unterstützen die größte Protokollvielfalt; viele geschlossene Ökosystem-Hubs decken nur einen Teil ab. Siehe [beste Smart-Home-Hubs](/de/smart-home/best-smart-home-hubs-2027).',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: 'Welches Protokoll sollten Sie wählen?',
        content:
          '**Wählen Sie Zigbee für eine große Auswahl erschwinglicher Geräte, Z-Wave für Sub-GHz-Reichweite und weniger Störungen und Matter-über-Thread für markenübergreifende Interoperabilität.** Ein Hub wie Home Assistant kann mit den passenden Funkmodulen alle sprechen.',
        columns: ['Protokoll', 'Band / Reichweite', 'Strom', 'Mesh', 'Standardmäßig lokal', 'Reife'],
        rows: [
          { 'Protokoll': 'Zigbee', 'Band / Reichweite': '2.4 GHz, mittel', 'Strom': 'Niedrig', 'Mesh': 'Ja', 'Standardmäßig lokal': 'Ja', 'Reife': 'Ausgereift' },
          { 'Protokoll': 'Z-Wave', 'Band / Reichweite': 'Sub-GHz, gut', 'Strom': 'Niedrig', 'Mesh': 'Ja', 'Standardmäßig lokal': 'Ja', 'Reife': 'Ausgereift' },
          { 'Protokoll': 'Thread', 'Band / Reichweite': '2.4 GHz, mittel', 'Strom': 'Niedrig', 'Mesh': 'Ja', 'Standardmäßig lokal': 'Ja', 'Reife': 'Wachsend' },
          { 'Protokoll': 'Matter', 'Band / Reichweite': 'Über Thread/WLAN', 'Strom': 'Variiert', 'Mesh': 'Über Thread', 'Standardmäßig lokal': 'Mit lokalem Controller', 'Reife': 'Wachsend' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Ist Matter ein Protokoll oder ein Standard?', a: 'Matter ist ein Standard auf Anwendungsebene, kein Funkprotokoll. Es definiert, wie Geräte beschrieben und gesteuert werden, und läuft auf Transportschichten wie Thread, WLAN und Ethernet – deshalb kann es Geräte verschiedener Marken vereinheitlichen.' },
          { q: 'Brauche ich Thread?', a: 'Nur wenn Sie Thread-basierte oder Matter-über-Thread-Geräte nutzen, die einen Thread-Border-Router benötigen. Viele Hubs und manche Lautsprecher enthalten einen. Zigbee- und Z-Wave-Geräte nutzen kein Thread und brauchen stattdessen ihren eigenen Koordinator.' },
          { q: 'Zigbee vs Z-Wave – was ist besser?', a: 'Zigbee bietet eine große, günstige Geräteauswahl im 2.4-GHz-Band; Z-Wave nutzt Sub-GHz-Frequenzen mit weniger Störungen und guter Reichweite. Wählen Sie Zigbee für die Geräteauswahl und Z-Wave für Zuverlässigkeit in überlasteten 2.4-GHz-Umgebungen.' },
          { q: 'Sind diese Protokolle lokal oder Cloud?', a: 'Zigbee, Z-Wave und Thread sind standardmäßig lokal und funktionieren über einen Hub ohne Internet. Matter kann über einen lokalen Controller lokal laufen, obwohl manche Matter-Geräte auch Cloud-Funktionen bieten können.' },
          { q: 'Was sind Smart-Home-Protokolle?', a: 'Smart-Home-Protokolle sind die Kommunikationsstandards, mit denen Geräte untereinander und mit einem Hub sprechen. Zigbee, Z-Wave und Thread sind drahtlose Funkprotokolle, Matter ist ein Standard, der über Thread, WLAN und Ethernet läuft und verschiedene Marken zusammenarbeiten lässt. Das Protokoll bestimmt Reichweite, Akkulaufzeit und ob ein Gerät ohne Cloud funktioniert.' },
          { q: 'Welche Reichweite hat Matter?', a: 'Matter hat keine eigene Reichweite, weil es kein Funk ist. Ein Matter-Gerät reicht so weit wie das Netzwerk, in dem es läuft: Ihre WLAN-Abdeckung, das Thread-Mesh oder eine kabelgebundene Ethernet-Verbindung. Für große Reichweiten sind Sub-GHz-Protokolle wie Z-Wave meist stärker.' },
          { q: 'Welcher Hub unterstützt die meisten Protokolle?', a: 'Ein Hub mit Zigbee-, Z-Wave- und Thread-Funk plus lokalem Matter-Controller deckt die größte Bandbreite ab. Offene Plattformen wie Home Assistant erreichen das mit USB-Funkmodulen, während viele Ökosystem-Hubs nur einen Teil der Protokolle unterstützen – prüfen Sie das Datenblatt vor dem Kauf.' },
          { q: 'Ist Zigbee, Z-Wave oder Thread besser für Smart-Home-Sensoren?', a: 'Keines gewinnt in jedem Fall. Zigbee bietet viele günstige Sensoren, Z-Wave eignet sich für dicke Wände und größere Entfernungen, Thread für neue Matter-über-Thread-Sensoren. Beginnen Sie mit dem Funk, den Ihr Hub schon hat.' },
          { q: 'Auf welcher Frequenz funkt Matter?', a: 'Matter hat keine eigene Frequenz. Es läuft über Thread (2.4 GHz), WLAN (die Bänder, die Gerät und Router unterstützen) oder kabelgebundenes Ethernet.' },
          { q: 'Welche Lautsprecher und Hubs haben einen Thread-Border-Router eingebaut?', a: 'Apple nennt HomePod mini, HomePod (2. Generation) und Apple TV 4K (2. Generation sowie das Modell der 3. Generation mit Wi-Fi + Ethernet). Google nennt Nest Hub (2. Gen.), Nest Hub Max, Google TV Streamer (4K) und Nest Wifi Pro; Nest Audio und Nest Mini sind Matter-Hubs ohne Thread-Border-Router.' },
          { q: 'Wird das Netz stabiler, wenn man mehr Thread-Geräte hinzufügt?', a: 'Das kann es, wenn die neuen Geräte netzbetrieben sind, als Router arbeiten und Daten weiterleiten. Batteriegeräte wie die meisten Sensoren leiten meist nicht weiter und vergrößern die Abdeckung nicht.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ankündigung Matter 1.6 (Englisch)](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Ankündigung Matter 1.5 (Englisch)](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Ankündigung Zigbee 4.0 und Suzi (Englisch)](https://csa-iot.org/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[Überblick Z-Wave Long Range (Englisch)](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Thread-Group-Meldung zu Thread und Sub-GHz (Englisch)](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Thread-Border-Router bei Apple-Geräten](https://support.apple.com/de-de/102078) — Apple',
          '[Matter- und Thread-Unterstützung bei Google-Geräten](https://developers.home.google.com/matter/supported-devices?hl=de) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Matter & lokale Steuerung](/de/smart-home/matter-local-control-guide) – Matter und Thread ohne Cloud-Bridges nutzen',
          '[Home Assistant: Erste Schritte](/de/smart-home/home-assistant-getting-started) – ein Hub, der all diese Protokolle spricht',
          '[Smart-Home-Ökosysteme im Vergleich](/de/smart-home/smart-home-ecosystems-compared) – Plattformen auf Basis dieser Protokolle',
          '[Der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide) – das Local-First-Gesamtbild',
          '[Thread und Wi-Fi-7-Router für Smart Homes (2026)](/de/smart-home/thread-14-wifi-7-routers-guide) – Thread-Border-Router und Wi-Fi-7-Netzwerke',
          '[Das Matter-Ökosystem von IKEA: Kompletter Leitfaden (2026)](/de/smart-home/ikea-matter-ecosystem-guide-2027) – ein Ökosystem auf Basis dieser Protokolle',
          '[Matter 1.6 erklärt](/de/smart-home/matter-1-6-explained) – was die aktuelle Matter-Version bringt',
          '[Beste Smart-Home-Hubs](/de/smart-home/best-smart-home-hubs-2027) – Hubs im Vergleich nach Protokollunterstützung',
          '[Beste Zigbee- und Thread-Dongles](/de/smart-home/best-zigbee-thread-dongles-2027) – USB-Funkmodule, die einem Hub Protokolle hinzufügen',
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-es.webp',
    title: 'Matter, Thread, Zigbee, Z-Wave: Protocolos Explicados (2026)',
    seoTitle: 'Protocolos Smart Home 2026: Matter, Thread, Zigbee, Z-Wave',
    intro:
      'Los protocolos del smart home deciden cómo se comunican tus dispositivos, hasta dónde llegan y si funcionan localmente. Esta guía en lenguaje claro explica Zigbee, Z-Wave, Thread y Matter —su alcance, consumo, interoperabilidad y cuáles son locales por defecto— para que elijas los adecuados para una configuración fiable y privada.',
    metaDescription:
      'Protocolos y estándares del hogar inteligente comparados: Matter, Thread, Zigbee y Z-Wave por alcance, consumo, malla y control local, con las versiones actuales.',
    twitterDescription:
      'Protocolos del hogar inteligente: Zigbee vs Z-Wave vs Thread vs Matter en alcance, consumo, control local y versiones actuales.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Personas que eligen dispositivos de smart home por protocolo',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'diferencia matter thread zigbee z-wave',
      'protocolos smart home explicados',
      'zigbee vs z-wave',
      'qué es matter smart home',
      'protocolo thread smart home',
    ],
    leadAnswerBlock:
      '**Zigbee y Z-Wave son protocolos mesh de bajo consumo maduros, Thread es el mesh moderno de bajo consumo basado en IP, y Matter es el estándar de capa de aplicación que corre sobre Thread, Wi-Fi y Ethernet para unificar dispositivos.** Zigbee, Z-Wave y Thread son locales por defecto; Matter puede correr localmente mediante un controlador local. Las versiones actuales son Matter 1.6.1, Thread 1.4, Zigbee 4.0 y Z-Wave Long Range.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la diferencia entre Matter, Thread, Zigbee y Z-Wave?',
        answer:
          'Zigbee y Z-Wave son protocolos mesh inalámbricos de bajo consumo establecidos para sensores y controles. Thread es un mesh más nuevo de bajo consumo basado en IP. Matter no es una radio sino un estándar que corre sobre Thread, Wi-Fi y Ethernet para que dispositivos de distintas marcas funcionen juntos. Zigbee, Z-Wave y Thread son locales por defecto.',
        bullets: [
          'Zigbee: mesh abierto de 2.4 GHz, enorme gama de dispositivos',
          'Z-Wave: mesh sub-GHz, menos interferencias, buen alcance',
          'Thread: mesh moderno de bajo consumo basado en IP',
          'Matter: un estándar sobre Thread/Wi-Fi/Ethernet, no una radio',
          'Zigbee, Z-Wave, Thread son locales por defecto',
          'Versiones actuales: Matter 1.6.1, Thread 1.4, Zigbee 4.0, Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Por qué importan los protocolos', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter (el unificador)', anchor: 'matter' },
      { label: '¿Tiene alcance Matter?', anchor: 'matter-range' },
      { label: 'Frecuencias', anchor: 'frequencies' },
      { label: 'Sensores', anchor: 'sensors' },
      { label: 'Qué revisar en un hub', anchor: 'hub-checklist' },
      { label: 'Cuál elegir', anchor: 'which-to-choose' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee y Z-Wave son radios mesh de bajo consumo maduras, Thread es el mesh moderno basado en IP, y Matter es un estándar que funciona sobre Thread, Wi-Fi y Ethernet para unificar dispositivos; los puentes pueden añadir dispositivos Zigbee y Z-Wave.' },
      { type: 'plain-terms', content: 'Los protocolos son los idiomas que hablan los dispositivos del smart home. Zigbee y Z-Wave son mesh inalámbricas más antiguas y fiables. Thread es un mesh más nuevo construido sobre estándares de internet. Matter no es una radio en absoluto: es un estándar común que permite que dispositivos de distintas marcas funcionen juntos, y puede correr sin la nube.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Zigbee: mesh abierto de 2.4 GHz con un amplio ecosistema de dispositivos; necesita un coordinador',
          'Z-Wave: mesh sub-GHz con menos interferencias y buen alcance; maduro y fiable',
          'Thread: mesh moderno de bajo consumo basado en IP que sustenta buena parte de Matter',
          'Matter: un estándar de capa de aplicación (no una radio) sobre Thread, Wi-Fi y Ethernet',
          'Zigbee, Z-Wave y Thread son locales por defecto; Matter corre localmente mediante un controlador local',
          'Elige por disponibilidad de dispositivos y si quieres alcance sub-GHz (Z-Wave) o amplia variedad (Zigbee)',
          'Versiones: Matter 1.6.1, Thread 1.4, Zigbee 4.0 (con Suzi en sub-GHz) y Z-Wave Long Range; Zigbee 4.0 es compatible con Zigbee 3.0 y Z-Wave LR mantiene la compatibilidad con Z-Wave',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: 'Por qué importan los protocolos',
        content:
          '**El protocolo que usa un dispositivo determina su alcance, su duración de batería, su fiabilidad y si puede funcionar sin la nube.** Elegir protocolos compatibles evita un cajón de aparatos incompatibles.',
        items: [
          '**Fiabilidad:** los protocolos mesh retransmiten señales entre dispositivos, ampliando la cobertura.',
          '**Control local:** los protocolos locales funcionan mediante un hub sin internet — consulta [la guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide).',
          '**Compatibilidad:** un hub que habla los protocolos de tus dispositivos los une entre sí.',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee es un protocolo mesh abierto de 2.4 GHz y bajo consumo con una gran variedad de dispositivos asequibles.** Necesita un coordinador (un stick USB o un hub) y retransmite a través de dispositivos con alimentación de red.',
        items: [
          'Enorme ecosistema de bombillas, sensores, enchufes e interruptores.',
          'Comparte la banda de 2.4 GHz con el Wi-Fi, así que la ubicación importa.',
          'Local por defecto mediante un coordinador Zigbee en tu hub.',
          'Zigbee 4.0 añade funcionamiento en sub-GHz (marca Suzi) y la incorporación con Zigbee Direct, y sigue siendo compatible con Zigbee 3.0; el sub-GHz requiere hardware nuevo y la certificación de productos Suzi ya está abierta.',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave es un protocolo mesh sub-GHz de bajo consumo con menos interferencias y buen alcance, conocido por dispositivos de control fiables.** Usa una banda de frecuencia distinta del Wi-Fi y Zigbee.',
        items: [
          'Opera en bandas sub-GHz (frecuencias regionales), evitando la congestión de 2.4 GHz.',
          'Sólida reputación de cerraduras, sensores y controles fiables.',
          'Local por defecto mediante un controlador Z-Wave.',
          'La Z-Wave Alliance indica para Z-Wave Long Range (LR) un alcance de hasta 1.5 millas (unos 2,4 km) en el mejor caso; con paredes cabe esperar menos. LR admite hasta 4.000 nodos en topología de estrella hacia el hub en lugar de saltos.',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread es un mesh moderno de bajo consumo basado en IPv6 que da una dirección IP a cada dispositivo y sustenta buena parte de Matter.** Necesita un router de borde Thread para conectarse a tu red.',
        items: [
          'Basado en IP, así que se integra limpiamente con las redes modernas.',
          'Requiere un router de borde Thread (incorporado en algunos hubs y altavoces).',
          'Una base para los dispositivos Matter — consulta [control local con Matter](/es/smart-home/matter-local-control-guide).',
          'Thread 1.4 añade el uso compartido de credenciales para que los border routers se unan a una red Thread existente en lugar de crear otra; el comportamiento entre marcas sigue dependiendo de cada plataforma. El Thread Group también ha aprobado trabajar en Thread sub-GHz, aún en desarrollo.',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter: el unificador',
        content:
          '**Matter es un estándar de capa de aplicación —no una radio— que corre sobre Thread, Wi-Fi y Ethernet para que dispositivos de distintas marcas interoperen.** Puede correr localmente mediante un controlador local, reduciendo la dependencia de la nube.',
        items: [
          'Matter estandariza cómo se describen y controlan los dispositivos entre marcas.',
          'Corre sobre Thread (dispositivos de bajo consumo) o Wi-Fi/Ethernet (dispositivos con alimentación de red).',
          'El control local es posible con un controlador Matter local como Home Assistant.',
          'Matter 1.6.1 es una versión de mantenimiento publicada en septiembre de 2026; Matter 1.5 añadió cámaras. Que tu hub admita una versión depende de sus propias actualizaciones de software.',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: '¿Tiene alcance Matter?',
        content:
          '**Matter no es una radio y por tanto no tiene alcance propio: un dispositivo Matter llega tan lejos como la red en la que funciona.** Los dispositivos Wi-Fi y Ethernet dependen de su router; los de Thread, de la malla Thread.',
        items: [
          'Matter sobre Wi-Fi: el alcance es su cobertura Wi-Fi, así que una señal débil en el garaje significa un dispositivo poco fiable.',
          'Matter sobre Thread: cada dispositivo conectado a la red eléctrica retransmite, así que más routers amplían el alcance; los de batería solo necesitan llegar al router más cercano.',
          'Matter sobre Ethernet: sin límite de alcance inalámbrico.',
          'Para largas distancias o paredes gruesas, los protocolos sub-GHz como Z-Wave suelen ser la mejor opción, integrados en Matter mediante un hub.',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: 'Estándares inalámbricos: ¿qué frecuencia usa cada uno?',
        content:
          '**Zigbee y Thread usan 2.4 GHz, Z-Wave usa bandas sub-GHz y Matter no tiene frecuencia propia porque funciona sobre Thread, Wi-Fi o Ethernet.** Zigbee 4.0 define además funcionamiento sub-GHz en las bandas de 800 MHz (Europa) y 900 MHz (Norteamérica).',
        columns: ['Protocolo', 'Frecuencia', 'Qué necesita'],
        rows: [
          { 'Protocolo': 'Zigbee', 'Frecuencia': '2.4 GHz; Suzi: 800/900 MHz', 'Qué necesita': 'Coordinador' },
          { 'Protocolo': 'Z-Wave', 'Frecuencia': 'Sub-GHz, según la región', 'Qué necesita': 'Controlador' },
          { 'Protocolo': 'Thread', 'Frecuencia': '2.4 GHz', 'Qué necesita': 'Border router Thread' },
          { 'Protocolo': 'Matter', 'Frecuencia': 'Usa Thread, Wi-Fi o Ethernet', 'Qué necesita': 'Controlador Matter' },
          { 'Protocolo': 'Wi-Fi', 'Frecuencia': '2.4, 5 o 6 GHz', 'Qué necesita': 'Router Wi-Fi' },
          { 'Protocolo': 'Propietario', 'Frecuencia': 'La fija el fabricante', 'Qué necesita': 'Hub o app del fabricante' },
        ],
        items: [
          'El hardware Z-Wave depende de la región (unos 868 MHz en Europa y 908 MHz en EE. UU.): compra dispositivos y controlador para la tuya.',
          'Las radios propietarias y los dispositivos Wi-Fi solo con app funcionan con el hub o la app del fabricante, salvo que otra plataforma los admita.',
          'Un puente Matter puede mostrar dispositivos Zigbee o Z-Wave en apps Matter sin sustituirlos.',
        ],
      },
      sensors: {
        id: 'sensors',
        title: '¿Zigbee, Z-Wave o Thread para sensores?',
        content:
          '**Ningún protocolo es el mejor para todos los sensores: usa el que tu hub ya admite y decide después por alcance y oferta de dispositivos.** Con las radios adecuadas puedes combinar varios.',
        items: [
          '**Zigbee:** amplia oferta de sensores de movimiento, contacto, fugas y temperatura a bajo coste.',
          '**Z-Wave:** la señal sub-GHz va bien con paredes gruesas y puntos alejados como una verja o un anexo.',
          '**Thread:** encaja con sensores nuevos Matter-sobre-Thread; necesitas un border router Thread.',
          '**Densidad de la malla:** los sensores a batería no suelen retransmitir; los enchufes, interruptores y bombillas conectados a la red sí.',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: 'Qué revisar en un hub del hogar inteligente',
        content:
          '**Para fiabilidad y compatibilidad futura, revise qué radios tiene el hub, si ejecuta las automatizaciones en local y si su firmware sigue actualizándose.** Esto importa más que la ficha técnica de la caja.',
        items: [
          'Radios: Zigbee, Z-Wave y un border router Thread, integrados o como complementos USB, cubren los protocolos de bajo consumo de esta guía; un controlador Matter los une.',
          'Procesamiento local: las automatizaciones deben ejecutarse en el hub sin internet para seguir funcionando durante cortes.',
          'Política de actualizaciones: Matter, Thread y Zigbee siguen publicando versiones, así que un hub con historial de actualizaciones de firmware o radios USB reemplazables envejece mejor.',
          'Amplitud: los hubs que combinan radios abiertas con un controlador Matter local, como Home Assistant con radios USB, admiten la mayor variedad de protocolos; muchos hubs de ecosistemas cerrados cubren solo algunos. Consulte los [mejores hubs para el hogar inteligente](/es/smart-home/best-smart-home-hubs-2027).',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: '¿Qué protocolo deberías elegir?',
        content:
          '**Elige Zigbee por la amplia oferta de dispositivos asequibles, Z-Wave por el alcance sub-GHz y menos interferencias, y Matter-sobre-Thread por la interoperabilidad entre marcas.** Un hub como Home Assistant puede hablarlos todos con las radios adecuadas.',
        columns: ['Protocolo', 'Banda / alcance', 'Consumo', 'Mesh', 'Local por defecto', 'Madurez'],
        rows: [
          { 'Protocolo': 'Zigbee', 'Banda / alcance': '2.4 GHz, medio', 'Consumo': 'Bajo', 'Mesh': 'Sí', 'Local por defecto': 'Sí', 'Madurez': 'Maduro' },
          { 'Protocolo': 'Z-Wave', 'Banda / alcance': 'Sub-GHz, bueno', 'Consumo': 'Bajo', 'Mesh': 'Sí', 'Local por defecto': 'Sí', 'Madurez': 'Maduro' },
          { 'Protocolo': 'Thread', 'Banda / alcance': '2.4 GHz, medio', 'Consumo': 'Bajo', 'Mesh': 'Sí', 'Local por defecto': 'Sí', 'Madurez': 'En crecimiento' },
          { 'Protocolo': 'Matter', 'Banda / alcance': 'Sobre Thread/Wi-Fi', 'Consumo': 'Variable', 'Mesh': 'Vía Thread', 'Local por defecto': 'Con controlador local', 'Madurez': 'En crecimiento' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Matter es un protocolo o un estándar?', a: 'Matter es un estándar de capa de aplicación, no una radio. Define cómo se describen y controlan los dispositivos y corre sobre capas de transporte como Thread, Wi-Fi y Ethernet, por eso puede unificar dispositivos de distintas marcas.' },
          { q: '¿Necesito Thread?', a: 'Solo si usas dispositivos basados en Thread o Matter-sobre-Thread, que necesitan un router de borde Thread. Muchos hubs y algunos altavoces incluyen uno. Los dispositivos Zigbee y Z-Wave no usan Thread y en su lugar necesitan su propio coordinador.' },
          { q: 'Zigbee vs Z-Wave, ¿cuál es mejor?', a: 'Zigbee ofrece una amplia selección de dispositivos asequibles en la banda de 2.4 GHz; Z-Wave usa frecuencias sub-GHz con menos interferencias y buen alcance. Elige Zigbee por variedad de dispositivos y Z-Wave por fiabilidad en entornos de 2.4 GHz congestionados.' },
          { q: '¿Estos protocolos son locales o nube?', a: 'Zigbee, Z-Wave y Thread son locales por defecto y funcionan mediante un hub sin internet. Matter puede correr localmente mediante un controlador local, aunque algunos dispositivos Matter también pueden ofrecer funciones en la nube.' },
          { q: '¿Qué son los protocolos del hogar inteligente?', a: 'Los protocolos del hogar inteligente son los estándares de comunicación que usan los dispositivos para hablar entre sí y con un hub. Zigbee, Z-Wave y Thread son protocolos de radio inalámbricos, mientras que Matter es un estándar que funciona sobre Thread, Wi-Fi y Ethernet y permite que distintas marcas funcionen juntas. El protocolo determina el alcance, la duración de la batería y si un dispositivo funciona sin la nube.' },
          { q: '¿Qué alcance tiene Matter?', a: 'Matter no tiene alcance propio porque no es una radio. Un dispositivo Matter llega tan lejos como la red en la que funciona: su cobertura Wi-Fi, la malla Thread o una conexión Ethernet por cable. Para largo alcance, los protocolos sub-GHz como Z-Wave suelen ser más fuertes.' },
          { q: '¿Qué hub admite la mayor variedad de protocolos?', a: 'Un hub con radios Zigbee, Z-Wave y Thread más un controlador Matter local cubre la mayor variedad. Plataformas abiertas como Home Assistant lo logran con radios USB, mientras que muchos hubs de ecosistema solo admiten algunos protocolos, así que revise la ficha técnica antes de comprar.' },
          { q: '¿Qué es mejor para sensores: Zigbee, Z-Wave o Thread?', a: 'Ninguno gana en todos los casos. Zigbee ofrece muchos sensores económicos, Z-Wave va bien con paredes gruesas y distancias largas, y Thread con sensores nuevos Matter-sobre-Thread. Empieza por la radio que tu hub ya tiene.' },
          { q: '¿Qué frecuencia usa Matter?', a: 'Matter no tiene frecuencia propia. Funciona sobre Thread (2.4 GHz), Wi-Fi (las bandas que admitan el dispositivo y el router) o Ethernet por cable.' },
          { q: '¿Qué altavoces y hubs tienen un border router Thread integrado?', a: 'Apple indica HomePod mini, HomePod (2.ª generación) y Apple TV 4K (2.ª generación y el modelo de 3.ª generación con Wi-Fi + Ethernet). Google indica Nest Hub (2.ª gen.), Nest Hub Max, Google TV Streamer (4K) y Nest Wifi Pro; Nest Audio y Nest Mini son hubs Matter sin border router Thread.' },
          { q: '¿Añadir más dispositivos Thread hace la red más estable?', a: 'Puede hacerlo si los nuevos se alimentan de la red, actúan como routers y retransmiten. Los dispositivos a batería, como la mayoría de sensores, no suelen retransmitir y no amplían la cobertura.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Anuncio de Matter 1.6 (en inglés)](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Anuncio de Matter 1.5 (en inglés)](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Anuncio de Zigbee 4.0 y Suzi](https://csa-iot.org/es/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0/) — Connectivity Standards Alliance',
          '[Todo sobre Z-Wave Long Range (en inglés)](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Noticia del Thread Group sobre Thread y sub-GHz (en inglés)](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Compatibilidad Thread en dispositivos Apple](https://support.apple.com/es-es/102078) — Apple',
          '[Compatibilidad Matter y Thread en dispositivos Google](https://developers.home.google.com/matter/supported-devices?hl=es) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Matter y control local](/es/smart-home/matter-local-control-guide) — usar Matter y Thread sin puentes en la nube',
          '[Home Assistant: primeros pasos](/es/smart-home/home-assistant-getting-started) — un hub que habla todos estos protocolos',
          '[Ecosistemas de smart home comparados](/es/smart-home/smart-home-ecosystems-compared) — plataformas basadas en estos protocolos',
          '[La guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide) — la imagen local-first',
          '[Thread y routers Wi-Fi 7 para hogares inteligentes (2026)](/es/smart-home/thread-14-wifi-7-routers-guide) — routers frontera Thread y redes Wi-Fi 7',
          '[El ecosistema Matter de IKEA: guía completa (2026)](/es/smart-home/ikea-matter-ecosystem-guide-2027) — un ecosistema basado en estos protocolos',
          '[Matter 1.6 explicado](/es/smart-home/matter-1-6-explained) — qué aporta la versión actual de Matter',
          '[Mejores hubs para el hogar inteligente](/es/smart-home/best-smart-home-hubs-2027) — hubs comparados por compatibilidad de protocolos',
          '[Mejores dongles Zigbee y Thread](/es/smart-home/best-zigbee-thread-dongles-2027) — radios USB que añaden protocolos a un hub',
        ],
      },
    },
  },

  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-ko.webp',
    title: 'Matter, Thread, Zigbee, Z-Wave: 프로토콜 설명 (2026)',
    seoTitle: '스마트홈 프로토콜 2026: Matter, Thread, Zigbee, Z-Wave',
    intro:
      '스마트홈 프로토콜은 기기 간 통신 방식, 도달 범위, 로컬 작동 여부를 결정합니다. 이 가이드는 Zigbee, Z-Wave, Thread, Matter의 범위·전력 소비·상호 운용성, 그리고 기본적으로 로컬인 프로토콜을 알기 쉽게 설명합니다. 신뢰할 수 있는 프라이빗 설정을 위한 올바른 선택을 돕습니다.',
    metaDescription:
      '스마트홈 프로토콜과 표준 비교: Matter, Thread, Zigbee, Z-Wave를 통신 거리, 전력, 메시, 로컬 제어 기준으로 정리하고 최신 버전을 안내합니다.',
    twitterDescription:
      '스마트홈 프로토콜 비교: Zigbee vs Z-Wave vs Thread vs Matter의 통신 거리, 전력, 로컬 제어, 최신 버전.',
    readTime: '8분 분량',
    educationalLevel: 'Intermediate',
    audience: '프로토콜 기준으로 스마트홈 기기를 선택하는 사람',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'Matter Thread Zigbee Z-Wave 차이',
      '스마트홈 프로토콜 설명',
      'Zigbee vs Z-Wave',
      'Matter 스마트홈이란',
      'Thread 프로토콜 스마트홈',
    ],
    leadAnswerBlock:
      '**Zigbee와 Z-Wave는 성숙한 저전력 메시 프로토콜이고, Thread는 현대적인 IP 기반 저전력 메시이며, Matter는 Thread·Wi-Fi·Ethernet 위에서 실행되어 기기를 통합하는 애플리케이션 계층 표준입니다.** Zigbee, Z-Wave, Thread는 기본적으로 로컬이며 Matter는 로컬 컨트롤러를 통해 로컬로 실행될 수 있습니다. 현재 버전은 Matter 1.6.1, Thread 1.4, Zigbee 4.0, Z-Wave Long Range입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Matter, Thread, Zigbee, Z-Wave의 차이는 무엇입니까?',
        answer:
          'Zigbee와 Z-Wave는 센서 및 제어 장치를 위한 검증된 저전력 무선 메시 프로토콜입니다. Thread는 IP 기반의 최신 저전력 메시입니다. Matter는 무선 방식이 아니라 Thread·Wi-Fi·Ethernet 위에서 실행되어 서로 다른 브랜드의 기기가 함께 작동하도록 하는 표준입니다. Zigbee, Z-Wave, Thread는 기본적으로 로컬입니다.',
        bullets: [
          'Zigbee: 2.4 GHz 개방형 메시, 방대한 기기 선택지',
          'Z-Wave: 서브 GHz 메시, 간섭 적음, 긴 범위',
          'Thread: 현대적인 IP 기반 저전력 메시',
          'Matter: Thread/Wi-Fi/Ethernet 위의 표준, 무선 방식 아님',
          'Zigbee, Z-Wave, Thread는 기본적으로 로컬',
          '현재 버전: Matter 1.6.1, Thread 1.4, Zigbee 4.0, Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '프로토콜이 중요한 이유', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter (통합자)', anchor: 'matter' },
      { label: 'Matter에 통신 거리가 있나요?', anchor: 'matter-range' },
      { label: '주파수', anchor: 'frequencies' },
      { label: '센서', anchor: 'sensors' },
      { label: '허브에서 확인할 점', anchor: 'hub-checklist' },
      { label: '선택 기준', anchor: 'which-to-choose' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee와 Z-Wave는 성숙한 저전력 메시 무선 방식이고, Thread는 현대적인 IP 기반 메시이며, Matter는 Thread, Wi-Fi, 이더넷 위에서 실행되어 기기를 통합하는 표준입니다. 브리지를 쓰면 Zigbee와 Z-Wave 기기도 추가할 수 있습니다.' },
      { type: 'plain-terms', content: '프로토콜은 스마트홈 기기가 사용하는 언어입니다. Zigbee와 Z-Wave는 오래되고 신뢰할 수 있는 무선 메시입니다. Thread는 인터넷 표준을 기반으로 한 최신 메시입니다. Matter는 무선 방식이 전혀 아닙니다. 서로 다른 브랜드 기기가 함께 작동하도록 하는 공통 표준이며 클라우드 없이 실행될 수 있습니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          'Zigbee: 폭넓은 기기 생태계를 가진 2.4 GHz 개방형 메시, 코디네이터 필요',
          'Z-Wave: 간섭 적고 범위 좋은 서브 GHz 메시, 성숙하고 신뢰할 수 있음',
          'Thread: Matter의 많은 부분을 지탱하는 현대적인 IP 기반 저전력 메시',
          'Matter: Thread, Wi-Fi, Ethernet 위의 애플리케이션 계층 표준(무선 방식 아님)',
          'Zigbee, Z-Wave, Thread는 기본적으로 로컬; Matter는 로컬 컨트롤러를 통해 로컬로 실행',
          '기기 가용성, 서브 GHz 범위(Z-Wave) 또는 폭넓은 선택지(Zigbee) 중 원하는 것에 따라 선택',
          '버전: Matter 1.6.1, Thread 1.4, Zigbee 4.0(서브 GHz Suzi 포함), Z-Wave Long Range. Zigbee 4.0은 Zigbee 3.0과 하위 호환되며, Z-Wave LR도 Z-Wave와의 하위 호환을 유지합니다',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: '프로토콜이 중요한 이유',
        content:
          '**기기가 사용하는 프로토콜은 범위, 배터리 수명, 신뢰성, 클라우드 없이 작동 가능 여부를 결정합니다.** 호환 프로토콜을 선택하면 호환되지 않는 기기로 가득 찬 서랍을 피할 수 있습니다.',
        items: [
          '**신뢰성:** 메시 프로토콜은 기기 간 신호를 중계하여 커버리지를 확장합니다.',
          '**로컬 제어:** 로컬 프로토콜은 인터넷 없이 허브를 통해 작동합니다 — [완전한 로컬 스마트홈 가이드](/ko/smart-home/local-smart-home-complete-guide)를 참조하십시오.',
          '**호환성:** 기기의 프로토콜을 지원하는 허브가 기기를 연결합니다.',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee는 저렴한 기기 선택지가 풍부한 개방형 2.4 GHz 저전력 메시 프로토콜입니다.** 코디네이터(USB 스틱 또는 허브)가 필요하며 유선 전원 기기를 통해 중계합니다.',
        items: [
          '전구, 센서, 플러그, 스위치의 방대한 생태계를 보유합니다.',
          'Wi-Fi와 2.4 GHz 대역을 공유하므로 배치 위치가 중요합니다.',
          '허브의 Zigbee 코디네이터를 통해 기본적으로 로컬입니다.',
          'Zigbee 4.0은 서브 GHz 동작(브랜드명 Suzi)과 Zigbee Direct 등록을 추가하고 Zigbee 3.0과 하위 호환을 유지합니다. 서브 GHz에는 새 하드웨어가 필요하며, Suzi 제품 인증은 접수가 시작되었습니다.',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave는 간섭이 적고 범위가 좋은 서브 GHz 저전력 메시 프로토콜로, 신뢰할 수 있는 홈 컨트롤 기기로 유명합니다.** Wi-Fi 및 Zigbee와 다른 주파수 대역을 사용합니다.',
        items: [
          '서브 GHz 대역(지역별 주파수)에서 작동하여 2.4 GHz 혼잡을 피합니다.',
          '신뢰할 수 있는 잠금장치, 센서, 제어 장치로 강한 명성을 가집니다.',
          'Z-Wave 컨트롤러를 통해 기본적으로 로컬입니다.',
          'Z-Wave Alliance는 Z-Wave Long Range(LR)의 도달 거리를 최상의 조건에서 최대 1.5마일(약 2.4 km)로 제시합니다. 벽이 있으면 더 짧아집니다. LR은 홉 대신 허브로 직접 연결되는 스타 토폴로지로 최대 4,000개 노드를 지원합니다.',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread는 각 기기에 IP 주소를 부여하고 Matter의 많은 부분을 지탱하는 현대적인 IPv6 기반 저전력 메시입니다.** 네트워크에 연결하려면 Thread 보더 라우터가 필요합니다.',
        items: [
          'IP 기반이므로 현대 네트워크와 깔끔하게 통합됩니다.',
          'Thread 보더 라우터가 필요합니다(일부 허브와 스피커에 내장).',
          'Matter 기기의 기반입니다 — [Matter 로컬 제어](/ko/smart-home/matter-local-control-guide)를 참조하십시오.',
          'Thread 1.4는 자격 증명 공유를 추가해 보더 라우터가 별도 네트워크를 만들지 않고 기존 Thread 네트워크에 참여할 수 있게 합니다. 브랜드 간 동작은 여전히 각 플랫폼에 따라 다릅니다. Thread Group은 서브 GHz Thread 작업도 승인했으며 현재 개발 중입니다.',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter: 통합자',
        content:
          '**Matter는 무선 방식이 아닌 애플리케이션 계층 표준으로, Thread·Wi-Fi·Ethernet 위에서 실행되어 서로 다른 브랜드 기기가 상호 운용되도록 합니다.** 로컬 컨트롤러를 통해 로컬로 실행될 수 있어 클라우드 의존도를 줄입니다.',
        items: [
          'Matter는 브랜드 전반에서 기기를 설명하고 제어하는 방식을 표준화합니다.',
          'Thread(저전력 기기) 또는 Wi-Fi/Ethernet(유선 전원 기기) 위에서 실행됩니다.',
          'Home Assistant와 같은 로컬 Matter 컨트롤러로 로컬 제어가 가능합니다.',
          'Matter 1.6.1은 2026년 9월에 공개된 유지보수 릴리스이며, Matter 1.5에서 카메라가 추가되었습니다. 사용 중인 허브의 지원 여부는 해당 허브의 소프트웨어 업데이트에 달려 있습니다.',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'Matter에 통신 거리가 있나요?',
        content:
          '**Matter는 무선 방식이 아니므로 자체 통신 거리가 없으며, Matter 기기는 실행되는 네트워크가 닿는 만큼 도달합니다.** Wi-Fi와 이더넷 기기는 공유기에, Thread 기기는 Thread 메시에 달려 있습니다.',
        items: [
          'Wi-Fi 기반 Matter: 통신 거리는 Wi-Fi 커버리지이므로 차고의 신호가 약하면 기기도 불안정합니다.',
          'Thread 기반 Matter: 전원 연결 기기가 모두 중계하므로 라우터가 많을수록 범위가 넓어지며, 배터리 기기는 가장 가까운 라우터에만 닿으면 됩니다.',
          '이더넷 기반 Matter: 무선 거리 제한이 없습니다.',
          '장거리나 두꺼운 벽에는 Z-Wave 같은 서브 GHz 프로토콜이 대체로 유리하며, 허브를 통해 Matter로 연결할 수 있습니다.',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: '무선 표준별 주파수: 각각 무엇을 사용합니까?',
        content:
          '**Zigbee와 Thread는 2.4 GHz를, Z-Wave는 서브 GHz 대역을 사용하며, Matter는 Thread, Wi-Fi, Ethernet 위에서 동작하므로 자체 주파수가 없습니다.** Zigbee 4.0은 800 MHz(유럽)와 900 MHz(북미) 대역의 서브 GHz 동작도 정의합니다.',
        columns: ['프로토콜', '주파수', '필요한 장비'],
        rows: [
          { '프로토콜': 'Zigbee', '주파수': '2.4 GHz, Suzi: 800/900 MHz', '필요한 장비': '코디네이터' },
          { '프로토콜': 'Z-Wave', '주파수': '서브 GHz(지역별 상이)', '필요한 장비': '컨트롤러' },
          { '프로토콜': 'Thread', '주파수': '2.4 GHz', '필요한 장비': 'Thread 보더 라우터' },
          { '프로토콜': 'Matter', '주파수': 'Thread·Wi-Fi·Ethernet 사용', '필요한 장비': 'Matter 컨트롤러' },
          { '프로토콜': 'Wi-Fi', '주파수': '2.4, 5 또는 6 GHz', '필요한 장비': 'Wi-Fi 공유기' },
          { '프로토콜': '독자 규격', '주파수': '제조사가 결정', '필요한 장비': '제조사 허브 또는 앱' },
        ],
        items: [
          'Z-Wave 하드웨어는 지역별로 주파수가 다릅니다(예: 유럽 약 868 MHz, 미국 약 908 MHz). 거주 지역용 기기와 컨트롤러를 구입하십시오.',
          '독자 무선 방식과 전용 앱만 쓰는 Wi-Fi 기기는 다른 플랫폼이 지원하지 않는 한 제조사의 허브나 앱으로 사용합니다.',
          'Matter 브리지를 사용하면 Zigbee나 Z-Wave 기기를 교체하지 않고 Matter 앱에서 볼 수 있습니다.',
        ],
      },
      sensors: {
        id: 'sensors',
        title: '센서에는 Zigbee, Z-Wave, Thread 중 무엇이 좋습니까?',
        content:
          '**모든 센서에 가장 좋은 단일 프로토콜은 없습니다. 먼저 허브가 이미 지원하는 것을 고른 뒤 범위와 기기 선택지로 판단하십시오.** 알맞은 무선 모듈이 있으면 여러 개를 함께 쓸 수 있습니다.',
        items: [
          '**Zigbee:** 동작, 문열림, 누수, 온도 센서를 저렴하게 폭넓게 고를 수 있습니다.',
          '**Z-Wave:** 서브 GHz 신호는 두꺼운 벽이나 대문, 별채처럼 먼 곳에 적합합니다.',
          '**Thread:** 새 Matter-over-Thread 센서에 적합하며 Thread 보더 라우터가 필요합니다.',
          '**메시 밀도:** 배터리 센서는 대개 중계하지 않으며, 전원에 연결된 플러그, 스위치, 전구는 중계합니다.',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: '스마트홈 허브에서 확인할 점',
        content:
          '**안정성과 향후 기기 지원을 위해 허브의 무선 모듈, 자동화의 로컬 실행 여부, 펌웨어 업데이트 지속 여부를 확인하세요.** 포장지의 사양표보다 중요합니다.',
        items: [
          '무선 모듈: Zigbee, Z-Wave, Thread 보더 라우터(내장 또는 USB 추가)가 이 가이드의 저전력 프로토콜을 다루며, Matter 컨트롤러가 이를 묶어 줍니다.',
          '로컬 처리: 자동화는 인터넷 없이 허브에서 실행되어야 장애 중에도 계속 작동합니다.',
          '업데이트 정책: Matter, Thread, Zigbee는 계속 새 버전을 내므로 펌웨어 업데이트 이력이 있거나 USB 무선 모듈을 교체할 수 있는 허브가 더 오래 갑니다.',
          '폭넓은 지원: USB 무선 모듈을 단 Home Assistant처럼 개방형 무선 모듈과 로컬 Matter 컨트롤러를 결합한 허브가 가장 다양한 프로토콜을 지원하며, 폐쇄형 생태계 허브는 일부만 지원하는 경우가 많습니다. [최고의 스마트홈 허브](/ko/smart-home/best-smart-home-hubs-2027)를 참고하세요.',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: '어떤 프로토콜을 선택해야 합니까?',
        content:
          '**저렴한 기기 선택지가 풍부한 쪽을 원하면 Zigbee, 서브 GHz 범위와 적은 간섭을 원하면 Z-Wave, 브랜드 간 상호 운용성을 원하면 Matter-over-Thread를 선택하십시오.** Home Assistant 같은 허브는 알맞은 무선 모듈이 있으면 이 모두를 지원합니다.',
        columns: ['프로토콜', '대역/범위', '전력', '메시', '기본 로컬', '성숙도'],
        rows: [
          { '프로토콜': 'Zigbee', '대역/범위': '2.4 GHz, 중간', '전력': '낮음', '메시': '예', '기본 로컬': '예', '성숙도': '성숙' },
          { '프로토콜': 'Z-Wave', '대역/범위': '서브 GHz, 양호', '전력': '낮음', '메시': '예', '기본 로컬': '예', '성숙도': '성숙' },
          { '프로토콜': 'Thread', '대역/범위': '2.4 GHz, 중간', '전력': '낮음', '메시': '예', '기본 로컬': '예', '성숙도': '성장 중' },
          { '프로토콜': 'Matter', '대역/범위': 'Thread/Wi-Fi 위', '전력': '다양', '메시': 'Thread 경유', '기본 로컬': '로컬 컨트롤러 필요', '성숙도': '성장 중' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Matter는 프로토콜입니까, 표준입니까?', a: 'Matter는 무선 프로토콜이 아닌 애플리케이션 계층 표준입니다. 기기를 설명하고 제어하는 방식을 정의하며 Thread·Wi-Fi·Ethernet 같은 전송 계층 위에서 실행됩니다. 그렇기 때문에 서로 다른 브랜드의 기기를 통합할 수 있습니다.' },
          { q: 'Thread가 필요합니까?', a: 'Thread 보더 라우터가 필요한 Thread 기반 또는 Matter-over-Thread 기기를 사용할 경우에만 필요합니다. 많은 허브와 일부 스피커에 내장되어 있습니다. Zigbee 및 Z-Wave 기기는 Thread를 사용하지 않으며 별도의 코디네이터가 필요합니다.' },
          { q: 'Zigbee vs Z-Wave — 어느 것이 더 낫습니까?', a: 'Zigbee는 2.4 GHz 대역에서 저렴한 기기 선택지가 풍부합니다. Z-Wave는 간섭이 적고 범위가 좋은 서브 GHz 주파수를 사용합니다. 기기 선택지를 위해서는 Zigbee를, 2.4 GHz 혼잡 환경에서의 신뢰성을 위해서는 Z-Wave를 선택하십시오.' },
          { q: '이 프로토콜들은 로컬입니까, 클라우드입니까?', a: 'Zigbee, Z-Wave, Thread는 기본적으로 로컬이며 인터넷 없이 허브를 통해 작동합니다. Matter는 로컬 컨트롤러를 통해 로컬로 실행될 수 있지만 일부 Matter 기기는 클라우드 기능도 제공할 수 있습니다.' },
          { q: '스마트홈 프로토콜이란 무엇인가요?', a: '스마트홈 프로토콜은 기기끼리, 그리고 허브와 통신하는 데 쓰는 통신 표준입니다. Zigbee, Z-Wave, Thread는 무선 프로토콜이고, Matter는 Thread, Wi-Fi, 이더넷 위에서 실행되어 서로 다른 브랜드를 함께 작동하게 하는 표준입니다. 프로토콜에 따라 통신 거리, 배터리 수명, 클라우드 없이 작동하는지가 달라집니다.' },
          { q: 'Matter의 통신 거리는 얼마인가요?', a: 'Matter는 무선 방식이 아니므로 자체 통신 거리가 없습니다. Matter 기기는 실행되는 네트워크(Wi-Fi 커버리지, Thread 메시, 유선 이더넷)가 닿는 만큼 도달합니다. 장거리에는 Z-Wave 같은 서브 GHz 프로토콜이 대체로 유리합니다.' },
          { q: '어떤 허브가 가장 다양한 프로토콜을 지원하나요?', a: 'Zigbee, Z-Wave, Thread 무선 모듈과 로컬 Matter 컨트롤러를 갖춘 허브가 가장 폭넓게 지원합니다. Home Assistant 같은 개방형 플랫폼은 USB 무선 모듈로 이를 구현하지만, 많은 생태계 허브는 일부 프로토콜만 지원하므로 구매 전 사양을 확인하세요.' },
          { q: '스마트홈 센서에는 Zigbee, Z-Wave, Thread 중 무엇이 더 좋습니까?', a: '모든 경우에 앞서는 것은 없습니다. Zigbee는 저렴한 센서가 많고, Z-Wave는 두꺼운 벽과 먼 거리에 적합하며, Thread는 새 Matter-over-Thread 센서에 적합합니다. 허브에 이미 있는 무선부터 시작하십시오.' },
          { q: 'Matter는 어떤 주파수를 사용합니까?', a: 'Matter에는 자체 주파수가 없습니다. Thread(2.4 GHz), Wi-Fi(기기와 공유기가 지원하는 대역) 또는 유선 Ethernet 위에서 동작합니다.' },
          { q: 'Thread 보더 라우터가 내장된 스피커와 허브는 무엇입니까?', a: 'Apple은 HomePod mini, HomePod(2세대), Apple TV 4K(2세대 및 3세대 Wi-Fi + Ethernet 모델)를 안내합니다. Google은 Nest Hub(2세대), Nest Hub Max, Google TV Streamer(4K), Nest Wifi Pro를 안내하며, Nest Audio와 Nest Mini는 Thread 보더 라우터가 없는 Matter 허브입니다.' },
          { q: 'Thread 기기를 늘리면 네트워크가 더 안정적이 됩니까?', a: '추가하는 기기가 전원에 연결되어 라우터로서 통신을 중계한다면 그럴 수 있습니다. 대부분의 센서 같은 배터리 기기는 대개 중계하지 않으므로 범위가 넓어지지 않습니다.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Matter 1.6 발표(영문)](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Matter 1.5 발표(영문)](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Zigbee 4.0 및 Suzi 발표(영문)](https://csa-iot.org/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[Z-Wave Long Range 소개(영문)](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Thread와 서브 GHz 관련 Thread Group 발표(영문)](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Apple 기기의 Thread 보더 라우터 지원](https://support.apple.com/ko-kr/102078) — Apple',
          '[Google 기기의 Matter 및 Thread 지원](https://developers.home.google.com/matter/supported-devices?hl=ko) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[Matter와 로컬 제어](/ko/smart-home/matter-local-control-guide) — 클라우드 브리지 없이 Matter와 Thread 사용하기',
          '[Home Assistant: 시작하기 가이드](/ko/smart-home/home-assistant-getting-started) — 이 모든 프로토콜을 지원하는 허브',
          '[스마트홈 생태계 비교](/ko/smart-home/smart-home-ecosystems-compared) — 이 프로토콜을 기반으로 하는 플랫폼',
          '[완전한 로컬 스마트홈 가이드](/ko/smart-home/local-smart-home-complete-guide) — 로컬 우선 전체 그림',
          '[스마트홈을 위한 Thread와 Wi-Fi 7 라우터 (2026년)](/ko/smart-home/thread-14-wifi-7-routers-guide) — Thread 경계 라우터와 Wi-Fi 7 네트워크',
          '[IKEA의 Matter 생태계: 완전 가이드 (2026년)](/ko/smart-home/ikea-matter-ecosystem-guide-2027) — 이 프로토콜을 기반으로 하는 생태계',
          '[Matter 1.6 해설](/ko/smart-home/matter-1-6-explained) — 현재 Matter 버전의 새 기능',
          '[최고의 스마트홈 허브](/ko/smart-home/best-smart-home-hubs-2027) — 프로토콜 지원으로 비교한 허브',
          '[최고의 Zigbee·Thread 동글](/ko/smart-home/best-zigbee-thread-dongles-2027) — 허브에 프로토콜을 추가하는 USB 무선 모듈',
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-fr.webp',
    title: 'Matter, Thread, Zigbee, Z-Wave : Protocoles Expliqués (2026)',
    seoTitle: 'Protocoles de la Maison Connectée Expliqués (2026)',
    intro:
      'Les protocoles de la maison connectée déterminent comment vos appareils communiquent, jusqu\'où ils portent et s\'ils fonctionnent localement. Ce guide en langage clair explique Zigbee, Z-Wave, Thread et Matter — leur portée, leur consommation, leur interopérabilité et lesquels sont locaux par défaut — pour que vous choisissiez les bons pour une installation fiable et privée.',
    metaDescription:
      'Protocoles et standards de la maison connectée comparés : Matter, Thread, Zigbee et Z-Wave par portée, consommation, maillage et contrôle local, avec les versions actuelles.',
    twitterDescription:
      'Protocoles de la maison connectée : Zigbee vs Z-Wave vs Thread vs Matter en portée, consommation, contrôle local et versions actuelles.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Personnes choisissant des appareils de maison connectée par protocole',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'différence matter thread zigbee z-wave',
      'protocoles maison connectée expliqués',
      'zigbee vs z-wave',
      'qu\'est-ce que matter maison connectée',
      'protocole thread maison connectée',
    ],
    leadAnswerBlock:
      '**Zigbee et Z-Wave sont des protocoles mesh basse consommation matures, Thread est le mesh moderne basse consommation basé sur IP, et Matter est le standard de couche application qui tourne sur Thread, Wi-Fi et Ethernet pour unifier les appareils.** Zigbee, Z-Wave et Thread sont locaux par défaut ; Matter peut tourner localement via un contrôleur local. Les versions actuelles sont Matter 1.6.1, Thread 1.4, Zigbee 4.0 et Z-Wave Long Range.',
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la différence entre Matter, Thread, Zigbee et Z-Wave ?',
        answer:
          'Zigbee et Z-Wave sont des protocoles mesh sans fil basse consommation établis pour les capteurs et les commandes. Thread est un mesh plus récent basse consommation basé sur IP. Matter n\'est pas une radio mais un standard qui tourne sur Thread, Wi-Fi et Ethernet pour que des appareils de marques différentes fonctionnent ensemble. Zigbee, Z-Wave et Thread sont locaux par défaut.',
        bullets: [
          'Zigbee : mesh ouvert 2.4 GHz, énorme gamme d\'appareils',
          'Z-Wave : mesh sub-GHz, moins d\'interférences, bonne portée',
          'Thread : mesh moderne basse consommation basé sur IP',
          'Matter : un standard sur Thread/Wi-Fi/Ethernet, pas une radio',
          'Zigbee, Z-Wave, Thread sont locaux par défaut',
          'Versions actuelles : Matter 1.6.1, Thread 1.4, Zigbee 4.0, Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Pourquoi les protocoles comptent', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter (l\'unificateur)', anchor: 'matter' },
      { label: 'Matter a-t-il une portée ?', anchor: 'matter-range' },
      { label: 'Fréquences', anchor: 'frequencies' },
      { label: 'Capteurs', anchor: 'sensors' },
      { label: 'Que vérifier sur un hub', anchor: 'hub-checklist' },
      { label: 'Lequel choisir', anchor: 'which-to-choose' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee et Z-Wave sont des radios mesh basse consommation matures, Thread est le mesh moderne basé sur IP, et Matter est un standard qui fonctionne sur Thread, Wi-Fi et Ethernet pour unifier les appareils ; des ponts permettent d’ajouter des appareils Zigbee et Z-Wave.' },
      { type: 'plain-terms', content: 'Les protocoles sont les langages que parlent les appareils de la maison connectée. Zigbee et Z-Wave sont des meshes sans fil plus anciens et fiables. Thread est un mesh plus récent bâti sur des standards internet. Matter n\'est pas du tout une radio — c\'est un standard commun qui permet à des appareils de marques différentes de fonctionner ensemble, et il peut tourner sans le cloud.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Zigbee : mesh ouvert 2.4 GHz avec un large écosystème d\'appareils ; nécessite un coordinateur',
          'Z-Wave : mesh sub-GHz avec moins d\'interférences et bonne portée ; mature et fiable',
          'Thread : mesh moderne basse consommation basé sur IP qui sous-tend une grande partie de Matter',
          'Matter : un standard de couche application (pas une radio) sur Thread, Wi-Fi et Ethernet',
          'Zigbee, Z-Wave et Thread sont locaux par défaut ; Matter tourne localement via un contrôleur local',
          'Choisissez selon la disponibilité des appareils et si vous voulez la portée sub-GHz (Z-Wave) ou un large choix (Zigbee)',
          'Versions : Matter 1.6.1, Thread 1.4, Zigbee 4.0 (avec Suzi en sub-GHz) et Z-Wave Long Range ; Zigbee 4.0 est rétrocompatible avec Zigbee 3.0 et Z-Wave LR conserve la compatibilité Z-Wave',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: 'Pourquoi les protocoles comptent',
        content:
          '**Le protocole d\'un appareil détermine sa portée, son autonomie, sa fiabilité et s\'il peut fonctionner sans le cloud.** Choisir des protocoles compatibles évite un tiroir d\'appareils incompatibles.',
        items: [
          '**Fiabilité :** les protocoles mesh relaient les signaux entre appareils, étendant la couverture.',
          '**Contrôle local :** les protocoles locaux fonctionnent via un hub sans internet — voir [le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide).',
          '**Compatibilité :** un hub qui parle les protocoles de vos appareils les relie entre eux.',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee est un protocole mesh ouvert 2.4 GHz basse consommation avec une large gamme d\'appareils abordables.** Il nécessite un coordinateur (une clé USB ou un hub) et relaie via les appareils alimentés sur secteur.',
        items: [
          'Énorme écosystème d\'ampoules, capteurs, prises et interrupteurs.',
          'Partage la bande 2.4 GHz avec le Wi-Fi, le placement compte donc.',
          'Local par défaut via un coordinateur Zigbee sur votre hub.',
          'Zigbee 4.0 ajoute le fonctionnement sub-GHz (marque Suzi) et l\'appairage Zigbee Direct, et reste rétrocompatible avec Zigbee 3.0 ; le sub-GHz nécessite du nouveau matériel et la certification des produits Suzi est ouverte.',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave est un protocole mesh sub-GHz basse consommation avec moins d\'interférences et une bonne portée, réputé pour ses appareils de commande fiables.** Il utilise une bande de fréquence différente du Wi-Fi et de Zigbee.',
        items: [
          'Opère dans des bandes sub-GHz (fréquences régionales), évitant la congestion 2.4 GHz.',
          'Solide réputation de serrures, capteurs et commandes fiables.',
          'Local par défaut via un contrôleur Z-Wave.',
          'La Z-Wave Alliance indique pour Z-Wave Long Range (LR) une portée allant jusqu\'à 1,5 mile (environ 2,4 km) au mieux ; avec des murs, attendez moins. LR gère jusqu\'à 4 000 nœuds en topologie en étoile vers le hub plutôt que par sauts.',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread est un mesh moderne basse consommation basé sur IPv6 qui donne une adresse IP à chaque appareil et sous-tend une grande partie de Matter.** Il nécessite un routeur de bordure Thread pour se connecter à votre réseau.',
        items: [
          'Basé sur IP, il s\'intègre proprement aux réseaux modernes.',
          'Nécessite un routeur de bordure Thread (intégré à certains hubs et enceintes).',
          'Une base pour les appareils Matter — voir [contrôle local avec Matter](/fr/smart-home/matter-local-control-guide).',
          'Thread 1.4 ajoute le partage d\'identifiants afin que les routeurs de bordure rejoignent un réseau Thread existant au lieu d\'en créer un autre ; le comportement entre marques dépend encore de chaque plateforme. Le Thread Group a aussi approuvé des travaux sur Thread en sub-GHz, encore en cours.',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter : l\'unificateur',
        content:
          '**Matter est un standard de couche application — pas une radio — qui tourne sur Thread, Wi-Fi et Ethernet pour que des appareils de marques différentes interopèrent.** Il peut tourner localement via un contrôleur local, réduisant la dépendance au cloud.',
        items: [
          'Matter standardise la façon dont les appareils sont décrits et commandés entre marques.',
          'Il tourne sur Thread (appareils basse consommation) ou Wi-Fi/Ethernet (appareils sur secteur).',
          'Le contrôle local est possible avec un contrôleur Matter local comme Home Assistant.',
          'Matter 1.6.1 est une version de maintenance publiée en septembre 2026 ; Matter 1.5 a ajouté les caméras. La prise en charge par votre hub dépend de ses propres mises à jour logicielles.',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'Matter a-t-il une portée ?',
        content:
          '**Matter n\'est pas une radio et n\'a donc pas de portée propre : un appareil Matter porte aussi loin que le réseau sur lequel il fonctionne.** Les appareils Wi-Fi et Ethernet dépendent de votre routeur ; les appareils Thread, du maillage Thread.',
        items: [
          'Matter sur Wi-Fi : la portée est votre couverture Wi-Fi ; un signal faible dans le garage rend l\'appareil peu fiable.',
          'Matter sur Thread : chaque appareil sur secteur relaie le signal, donc plus de routeurs étendent la portée ; les appareils sur pile doivent seulement atteindre le routeur le plus proche.',
          'Matter sur Ethernet : aucune limite de portée sans fil.',
          'Pour de longues distances ou des murs épais, les protocoles sub-GHz comme Z-Wave sont généralement le meilleur choix, intégrés à Matter via un hub.',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: 'Protocoles radio : quelle fréquence utilise chacun ?',
        content:
          '**Zigbee et Thread utilisent le 2.4 GHz, Z-Wave les bandes sub-GHz, et Matter n\'a pas de fréquence propre car il fonctionne sur Thread, Wi-Fi ou Ethernet.** Zigbee 4.0 définit aussi un fonctionnement sub-GHz dans les bandes 800 MHz (Europe) et 900 MHz (Amérique du Nord).',
        columns: ['Protocole', 'Fréquence', 'Équipement requis'],
        rows: [
          { 'Protocole': 'Zigbee', 'Fréquence': '2.4 GHz ; Suzi : 800/900 MHz', 'Équipement requis': 'Coordinateur' },
          { 'Protocole': 'Z-Wave', 'Fréquence': 'Sub-GHz, selon la région', 'Équipement requis': 'Contrôleur' },
          { 'Protocole': 'Thread', 'Fréquence': '2.4 GHz', 'Équipement requis': 'Routeur de bordure Thread' },
          { 'Protocole': 'Matter', 'Fréquence': 'Via Thread, Wi-Fi ou Ethernet', 'Équipement requis': 'Contrôleur Matter' },
          { 'Protocole': 'Wi-Fi', 'Fréquence': '2.4, 5 ou 6 GHz', 'Équipement requis': 'Routeur Wi-Fi' },
          { 'Protocole': 'Propriétaire', 'Fréquence': 'Définie par le fabricant', 'Équipement requis': 'Hub ou appli du fabricant' },
        ],
        items: [
          'Le matériel Z-Wave dépend de la région (environ 868 MHz en Europe, 908 MHz aux États-Unis) : achetez appareils et contrôleur pour la vôtre.',
          'Les radios propriétaires et les appareils Wi-Fi limités à une appli fonctionnent avec le hub ou l\'appli du fabricant, sauf si une autre plateforme les prend en charge.',
          'Un pont Matter peut rendre des appareils Zigbee ou Z-Wave visibles dans les applis Matter sans les remplacer.',
        ],
      },
      sensors: {
        id: 'sensors',
        title: 'Zigbee, Z-Wave ou Thread pour les capteurs ?',
        content:
          '**Aucun protocole n\'est le meilleur pour tous les capteurs : prenez celui que votre hub gère déjà, puis décidez selon la portée et le choix d\'appareils.** Avec les bonnes radios, vous pouvez en combiner plusieurs.',
        items: [
          '**Zigbee :** un large choix de capteurs de mouvement, d\'ouverture, de fuite et de température à petit prix.',
          '**Z-Wave :** le sub-GHz convient aux murs épais et aux points éloignés comme un portail ou une dépendance.',
          '**Thread :** adapté aux nouveaux capteurs Matter-sur-Thread ; il faut un routeur de bordure Thread.',
          '**Densité du mesh :** les capteurs sur pile ne relaient généralement pas ; les prises, interrupteurs et ampoules sur secteur, oui.',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: 'Que vérifier sur un hub domotique',
        content:
          '**Pour la fiabilité et la compatibilité future, vérifiez les radios du hub, s\'il exécute les automatisations en local et si son firmware est encore mis à jour.** Cela compte plus que la fiche technique sur la boîte.',
        items: [
          'Radios : Zigbee, Z-Wave et un routeur de bordure Thread, intégrés ou en clés USB, couvrent les protocoles basse consommation de ce guide ; un contrôleur Matter les relie.',
          'Traitement local : les automatisations doivent s\'exécuter sur le hub sans internet pour continuer à fonctionner pendant une panne.',
          'Politique de mises à jour : Matter, Thread et Zigbee continuent de publier des versions ; un hub avec un historique de mises à jour du firmware ou des radios USB remplaçables vieillit mieux.',
          'Étendue : les hubs qui combinent des radios ouvertes et un contrôleur Matter local, comme Home Assistant avec des radios USB, gèrent la plus grande variété de protocoles ; de nombreux hubs d\'écosystèmes fermés n\'en couvrent qu\'une partie. Voir les [meilleurs hubs domotiques](/fr/smart-home/best-smart-home-hubs-2027).',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: 'Quel protocole choisir ?',
        content:
          '**Choisissez Zigbee pour un large choix d\'appareils abordables, Z-Wave pour la portée sub-GHz et moins d\'interférences, et Matter-sur-Thread pour l\'interopérabilité entre marques.** Un hub comme Home Assistant peut tous les parler avec les bonnes radios.',
        columns: ['Protocole', 'Bande / portée', 'Consommation', 'Mesh', 'Local par défaut', 'Maturité'],
        rows: [
          { 'Protocole': 'Zigbee', 'Bande / portée': '2.4 GHz, moyenne', 'Consommation': 'Faible', 'Mesh': 'Oui', 'Local par défaut': 'Oui', 'Maturité': 'Mature' },
          { 'Protocole': 'Z-Wave', 'Bande / portée': 'Sub-GHz, bonne', 'Consommation': 'Faible', 'Mesh': 'Oui', 'Local par défaut': 'Oui', 'Maturité': 'Mature' },
          { 'Protocole': 'Thread', 'Bande / portée': '2.4 GHz, moyenne', 'Consommation': 'Faible', 'Mesh': 'Oui', 'Local par défaut': 'Oui', 'Maturité': 'En croissance' },
          { 'Protocole': 'Matter', 'Bande / portée': 'Sur Thread/Wi-Fi', 'Consommation': 'Variable', 'Mesh': 'Via Thread', 'Local par défaut': 'Avec contrôleur local', 'Maturité': 'En croissance' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Matter est-il un protocole ou un standard ?', a: 'Matter est un standard de couche application, pas une radio. Il définit comment les appareils sont décrits et commandés et tourne sur des couches de transport comme Thread, Wi-Fi et Ethernet — c\'est pourquoi il peut unifier des appareils de marques différentes.' },
          { q: 'Ai-je besoin de Thread ?', a: 'Seulement si vous utilisez des appareils basés sur Thread ou Matter-sur-Thread, qui nécessitent un routeur de bordure Thread. De nombreux hubs et certaines enceintes en intègrent un. Les appareils Zigbee et Z-Wave n\'utilisent pas Thread et nécessitent plutôt leur propre coordinateur.' },
          { q: 'Zigbee vs Z-Wave, lequel est meilleur ?', a: 'Zigbee offre un large choix d\'appareils abordables sur la bande 2.4 GHz ; Z-Wave utilise des fréquences sub-GHz avec moins d\'interférences et une bonne portée. Choisissez Zigbee pour le choix d\'appareils et Z-Wave pour la fiabilité dans des environnements 2.4 GHz encombrés.' },
          { q: 'Ces protocoles sont-ils locaux ou cloud ?', a: 'Zigbee, Z-Wave et Thread sont locaux par défaut et fonctionnent via un hub sans internet. Matter peut tourner localement via un contrôleur local, même si certains appareils Matter peuvent aussi offrir des fonctions cloud.' },
          { q: 'Que sont les protocoles de la maison connectée ?', a: 'Les protocoles de la maison connectée sont les standards de communication que les appareils utilisent pour dialoguer entre eux et avec un hub. Zigbee, Z-Wave et Thread sont des protocoles radio sans fil, tandis que Matter est un standard qui fonctionne sur Thread, Wi-Fi et Ethernet et permet à différentes marques de fonctionner ensemble. Le protocole détermine la portée, l\'autonomie et si un appareil fonctionne sans le cloud.' },
          { q: 'Quelle est la portée de Matter ?', a: 'Matter n\'a pas de portée propre, car ce n\'est pas une radio. Un appareil Matter porte aussi loin que le réseau sur lequel il fonctionne : votre couverture Wi-Fi, le maillage Thread ou une connexion Ethernet filaire. Pour une longue portée, les protocoles sub-GHz comme Z-Wave sont généralement plus performants.' },
          { q: 'Quel hub prend en charge le plus de protocoles ?', a: 'Un hub avec des radios Zigbee, Z-Wave et Thread plus un contrôleur Matter local couvre la plus grande variété. Les plateformes ouvertes comme Home Assistant y parviennent avec des radios USB, alors que de nombreux hubs d\'écosystème ne gèrent qu\'une partie des protocoles ; vérifiez la fiche technique avant d\'acheter.' },
          { q: 'Zigbee, Z-Wave ou Thread : que choisir pour des capteurs ?', a: 'Aucun ne l\'emporte dans tous les cas. Zigbee propose beaucoup de capteurs abordables, Z-Wave convient aux murs épais et aux grandes distances, Thread aux nouveaux capteurs Matter-sur-Thread. Commencez par la radio que votre hub possède déjà.' },
          { q: 'Quelle fréquence utilise Matter ?', a: 'Matter n\'a pas de fréquence propre. Il fonctionne sur Thread (2.4 GHz), en Wi-Fi (les bandes gérées par l\'appareil et le routeur) ou en Ethernet filaire.' },
          { q: 'Quelles enceintes et quels hubs intègrent un routeur de bordure Thread ?', a: 'Apple cite HomePod mini, HomePod (2e génération) et Apple TV 4K (2e génération et le modèle de 3e génération Wi-Fi + Ethernet). Google cite Nest Hub (2e gén.), Nest Hub Max, Google TV Streamer (4K) et Nest Wifi Pro ; Nest Audio et Nest Mini sont des hubs Matter sans routeur de bordure Thread.' },
          { q: 'Ajouter des appareils Thread rend-il le réseau plus stable ?', a: 'C\'est possible si les nouveaux appareils sont alimentés sur secteur, font office de routeurs et relaient le trafic. Les appareils sur pile, comme la plupart des capteurs, ne relaient généralement pas et n\'étendent pas la couverture.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Annonce Matter 1.6 (en anglais)](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Annonce Matter 1.5 (en anglais)](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Annonce Zigbee 4.0 et Suzi](https://csa-iot.org/fr/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[Présentation de Z-Wave Long Range (en anglais)](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Communiqué du Thread Group sur Thread et le sub-GHz (en anglais)](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Prise en charge de Thread sur les appareils Apple](https://support.apple.com/fr-fr/102078) — Apple',
          '[Prise en charge de Matter et Thread sur les appareils Google](https://developers.home.google.com/matter/supported-devices?hl=fr) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Matter & contrôle local](/fr/smart-home/matter-local-control-guide) — utiliser Matter et Thread sans ponts cloud',
          '[Home Assistant : premiers pas](/fr/smart-home/home-assistant-getting-started) — un hub qui parle tous ces protocoles',
          '[Écosystèmes de maison connectée comparés](/fr/smart-home/smart-home-ecosystems-compared) — plateformes bâties sur ces protocoles',
          '[Le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide) — la vue d\'ensemble local-first',
          '[Thread et routeurs Wi-Fi 7 pour maisons connectées (2026)](/fr/smart-home/thread-14-wifi-7-routers-guide) — routeurs frontaliers Thread et réseaux Wi-Fi 7',
          '[L\'écosystème Matter d\'IKEA : guide complet (2026)](/fr/smart-home/ikea-matter-ecosystem-guide-2027) — un écosystème bâti sur ces protocoles',
          '[Matter 1.6 expliqué](/fr/smart-home/matter-1-6-explained) — ce qu\'apporte la version actuelle de Matter',
          '[Meilleurs hubs domotiques](/fr/smart-home/best-smart-home-hubs-2027) — hubs comparés selon la prise en charge des protocoles',
          '[Meilleures clés Zigbee et Thread](/fr/smart-home/best-zigbee-thread-dongles-2027) — radios USB qui ajoutent des protocoles à un hub',
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-ja.webp',
    title: 'Matter・Thread・Zigbee・Z-Wave：プロトコル解説（2026）',
    seoTitle: 'スマートホームプロトコル完全解説（2026年版）：メッシュ・ローカル・互換性',
    intro:
      'スマートホームのプロトコルは、機器がどう通信し、どこまで届き、ローカルで動くかを決めます。本ガイドは分かりやすく Zigbee、Z-Wave、Thread、Matter を解説します——到達距離、消費電力、相互運用性、どれが標準でローカルか——信頼でき、プライベートな構成のために正しいものを選べます。',
    metaDescription:
      'スマートホームのプロトコルと規格を比較：Matter、Thread、Zigbee、Z-Waveを通信距離・消費電力・メッシュ・ローカル制御で解説。最新バージョンも掲載。',
    twitterDescription:
      'スマートホームのプロトコル比較：Zigbee・Z-Wave・Thread・Matterの通信距離、消費電力、ローカル制御、最新バージョン。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    audience: 'プロトコルでスマートホーム機器を選ぶ人',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'matter thread zigbee z-wave 違い',
      'スマートホーム プロトコル 解説',
      'zigbee 対 z-wave',
      'matter とは スマートホーム',
      'thread プロトコル スマートホーム',
    ],
    leadAnswerBlock:
      '**Zigbee と Z-Wave は成熟した低消費電力のメッシュプロトコル、Thread は現代的な IP ベースの低消費電力メッシュ、Matter は機器を統一するために Thread・Wi-Fi・Ethernet 上で動くアプリケーション層の規格です。** Zigbee・Z-Wave・Thread は標準でローカル；Matter はローカルコントローラー経由でローカル動作できます。最新バージョンはMatter 1.6.1、Thread 1.4、Zigbee 4.0、Z-Wave Long Rangeです。',
    quickAnswerTop: {
      ja: {
        question: 'Matter・Thread・Zigbee・Z-Wave の違いは何ですか？',
        answer:
          'Zigbee と Z-Wave は、センサーや制御向けに確立した低消費電力の無線メッシュプロトコルです。Thread はより新しい IP ベースの低消費電力メッシュです。Matter は無線ではなく、Thread・Wi-Fi・Ethernet 上で動き、異なるブランドの機器を協調させる規格です。Zigbee・Z-Wave・Thread は標準でローカルです。',
        bullets: [
          'Zigbee：2.4 GHz のオープンなメッシュ、膨大な機器対応',
          'Z-Wave：サブ GHz メッシュ、干渉が少なく到達距離が良い',
          'Thread：現代的な IP ベースの低消費電力メッシュ',
          'Matter：Thread/Wi-Fi/Ethernet 上の規格であって無線ではない',
          'Zigbee・Z-Wave・Thread は標準でローカル',
          '最新バージョン：Matter 1.6.1、Thread 1.4、Zigbee 4.0、Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'プロトコルが重要な理由', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter（統一役）', anchor: 'matter' },
      { label: 'Matterに通信距離はある？', anchor: 'matter-range' },
      { label: '周波数', anchor: 'frequencies' },
      { label: 'センサー', anchor: 'sensors' },
      { label: 'ハブで確認すべきこと', anchor: 'hub-checklist' },
      { label: 'どれを選ぶか', anchor: 'which-to-choose' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee と Z-Wave は成熟した低消費電力メッシュ無線、Thread は現代的な IP ベースのメッシュ、Matter は Thread・Wi-Fi・イーサネット上で動いて機器を統一する規格です。ブリッジを使えば Zigbee や Z-Wave の機器も追加できます。' },
      { type: 'plain-terms', content: 'プロトコルはスマートホーム機器が話す言語です。Zigbee と Z-Wave は古くからの信頼できる無線メッシュ。Thread はインターネット標準の上に作られた新しいメッシュ。Matter は無線ではなく、異なるブランドの機器を協調させる共通規格で、クラウドなしで動作できます。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'Zigbee：幅広い機器エコシステムを持つ 2.4 GHz のオープンなメッシュ；コーディネーターが必要',
          'Z-Wave：干渉が少なく到達距離が良いサブ GHz メッシュ；成熟して信頼できる',
          'Thread：Matter の多くを支える現代的な IP ベースの低消費電力メッシュ',
          'Matter：Thread・Wi-Fi・Ethernet 上のアプリケーション層規格（無線ではない）',
          'Zigbee・Z-Wave・Thread は標準でローカル；Matter はローカルコントローラー経由でローカル動作',
          '機器の入手性と、サブ GHz の到達距離（Z-Wave）か幅広い選択肢（Zigbee）かで選ぶ',
          'バージョン：Matter 1.6.1、Thread 1.4、Zigbee 4.0（Sub-GHzのSuzi対応）、Z-Wave Long Range。Zigbee 4.0はZigbee 3.0と後方互換性があり、Z-Wave LRもZ-Waveとの後方互換性を保ちます',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: 'プロトコルが重要な理由',
        content:
          '**機器が使うプロトコルは、その到達距離、電池寿命、信頼性、そしてクラウドなしで動けるかを決めます。** 互換性のあるプロトコルを選べば、非互換のガジェットでいっぱいの引き出しを避けられます。',
        items: [
          '**信頼性：** メッシュプロトコルは機器間で信号を中継し、カバー範囲を広げます。',
          '**ローカル制御：** ローカルプロトコルはインターネットなしにハブ経由で動作します——[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide)を参照。',
          '**互換性：** あなたの機器のプロトコルを話すハブが、それらをまとめます。',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee は、手頃な機器が豊富にそろう、オープンな 2.4 GHz 低消費電力メッシュプロトコルです。** コーディネーター（USB スティックまたはハブ）が必要で、電源接続機器を介して中継します。',
        items: [
          '電球、センサー、プラグ、スイッチの巨大なエコシステム。',
          '2.4 GHz 帯を Wi-Fi と共有するため、設置場所が重要。',
          'ハブ上の Zigbee コーディネーター経由で標準でローカル。',
          'Zigbee 4.0はSub-GHz動作（Suzi）とZigbee Direct方式のセットアップを追加し、Zigbee 3.0との後方互換性を維持します。Sub-GHzには新しいハードウェアが必要で、Suzi製品の認証はすでに受け付けています。',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave は、干渉が少なく到達距離が良いサブ GHz の低消費電力メッシュプロトコルで、信頼できる制御機器で知られています。** Wi-Fi や Zigbee とは別の周波数帯を使います。',
        items: [
          'サブ GHz 帯（地域ごとの周波数）で動作し、2.4 GHz の混雑を避けます。',
          '信頼できるロック、センサー、制御機器としての確かな評価。',
          'Z-Wave コントローラー経由で標準でローカル。',
          'Z-Wave Allianceは、Z-Wave Long Range（LR）の到達距離を最良条件で最大1.5マイル（約2.4 km）としています。壁がある環境ではこれより短くなります。LRはホップではなくハブへのスター型で、最大4,000ノードをサポートします。',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread は、各機器に IP アドレスを与え、Matter の多くを支える現代的な IPv6 ベースの低消費電力メッシュです。** ネットワークに接続するには Thread ボーダールーターが必要です。',
        items: [
          'IP ベースなので、現代のネットワークときれいに統合できます。',
          'Thread ボーダールーターが必要（一部のハブやスピーカーに内蔵）。',
          'Matter 機器の基盤——[Matter のローカル制御](/ja/smart-home/matter-local-control-guide)を参照。',
          'Thread 1.4は認証情報の共有を追加し、ボーダールーターが別のネットワークを作らず既存のThreadネットワークに参加できます。ブランド間の動作は引き続き各プラットフォームに依存します。Thread GroupはSub-GHz版Threadの作業も承認しており、現在開発中です。',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter：統一役',
        content:
          '**Matter は無線ではなくアプリケーション層の規格で、Thread・Wi-Fi・Ethernet 上で動き、異なるブランドの機器を相互運用させます。** ローカルコントローラー経由でローカル動作でき、クラウド依存を減らせます。',
        items: [
          'Matter は、機器の記述と制御の仕方をブランド横断で標準化します。',
          'Thread（低消費電力機器）または Wi-Fi/Ethernet（電源接続機器）上で動きます。',
          'Home Assistant のようなローカル Matter コントローラーでローカル制御が可能です。',
          'Matter 1.6.1は2026年9月公開のメンテナンスリリースで、Matter 1.5ではカメラが追加されました。お使いのハブの対応は、そのハブのソフトウェア更新次第です。',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'Matterに通信距離はある？',
        content:
          '**Matterは無線ではないため独自の通信距離はなく、Matterデバイスは動作するネットワークの届く範囲まで到達します。** Wi-FiとEthernetのデバイスはルーターに、ThreadデバイスはThreadメッシュに依存します。',
        items: [
          'Wi-Fi上のMatter：通信距離はWi-Fiの電波範囲で決まり、ガレージの電波が弱ければデバイスも不安定になります。',
          'Thread上のMatter：電源接続のデバイスがすべて中継するため、ルーターを増やすと範囲が広がります。電池式デバイスは最寄りのルーターに届けば十分です。',
          'Ethernet上のMatter：無線の距離制限はありません。',
          '長距離や厚い壁には、Z-WaveなどのSub-GHzプロトコルが一般に有利で、ハブ経由でMatterに橋渡しできます。',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: '無線規格の周波数：それぞれ何を使う？',
        content:
          '**Zigbee と Thread は 2.4 GHz、Z-Wave はサブ GHz 帯を使います。Matter は Thread、Wi-Fi、Ethernet 上で動くため、独自の周波数はありません。** Zigbee 4.0 は 800 MHz 帯（欧州）と 900 MHz 帯（北米）のサブ GHz 動作も定義しています。',
        columns: ['プロトコル', '周波数', '必要な機器'],
        rows: [
          { 'プロトコル': 'Zigbee', '周波数': '2.4 GHz、Suzi は 800/900 MHz', '必要な機器': 'コーディネーター' },
          { 'プロトコル': 'Z-Wave', '周波数': 'サブ GHz（地域で異なる）', '必要な機器': 'コントローラー' },
          { 'プロトコル': 'Thread', '周波数': '2.4 GHz', '必要な機器': 'Thread ボーダールーター' },
          { 'プロトコル': 'Matter', '周波数': 'Thread・Wi-Fi・Ethernet を利用', '必要な機器': 'Matter コントローラー' },
          { 'プロトコル': 'Wi-Fi', '周波数': '2.4・5・6 GHz', '必要な機器': 'Wi-Fi ルーター' },
          { 'プロトコル': '独自規格', '周波数': 'メーカーが決定', '必要な機器': 'メーカーのハブやアプリ' },
        ],
        items: [
          'Z-Wave 機器は地域ごとに周波数が異なります（欧州は約 868 MHz、米国は約 908 MHz など）。お住まいの地域向けの機器とコントローラーを購入してください。',
          '独自無線やアプリ専用の Wi-Fi 機器は、他のプラットフォームが対応しない限り、メーカーのハブやアプリで使います。',
          'Matter ブリッジを使うと、Zigbee や Z-Wave の機器を買い替えずに Matter アプリから扱えます。',
        ],
      },
      sensors: {
        id: 'sensors',
        title: 'センサーには Zigbee・Z-Wave・Thread のどれ？',
        content:
          '**すべてのセンサーに最適なプロトコルはありません。まずハブが対応している無線を選び、次に到達距離と機器の選択肢で判断しましょう。** 対応する無線があれば複数を併用できます。',
        items: [
          '**Zigbee：**人感、開閉、水漏れ、温度のセンサーが低価格で豊富にそろいます。',
          '**Z-Wave：**サブ GHz の電波は、厚い壁や門・離れのような遠い場所に向いています。',
          '**Thread：**新しい Matter-over-Thread センサー向けです。Thread ボーダールーターが必要です。',
          '**メッシュの密度：**電池式センサーは通常中継しません。電源接続のプラグ、スイッチ、電球は中継します。',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: 'スマートホームハブで確認すべきこと',
        content:
          '**信頼性と将来のデバイス対応のため、ハブの無線の種類、オートメーションをローカルで実行できるか、ファームウェアが更新され続けているかを確認してください。** パッケージのスペック表よりも重要です。',
        items: [
          '無線：Zigbee、Z-Wave、Threadボーダールーター（内蔵またはUSB追加）で本ガイドの低消費電力プロトコルをカバーでき、Matterコントローラーがそれらをまとめます。',
          'ローカル処理：停電や回線障害時も動くよう、オートメーションはインターネットなしでハブ上で動作するべきです。',
          'アップデート方針：Matter、Thread、Zigbeeは新バージョンが出続けるため、ファームウェア更新の実績があるハブや交換可能なUSB無線を持つハブが長持ちします。',
          '対応の幅：Home AssistantとUSB無線のように、オープンな無線とローカルMatterコントローラーを組み合わせたハブが最も幅広いプロトコルに対応します。クローズドなエコシステムのハブは一部のみ対応の場合が多いです。[おすすめスマートホームハブ](/ja/smart-home/best-smart-home-hubs-2027)を参照してください。',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: 'どのプロトコルを選ぶべきか',
        content:
          '**手頃な機器の豊富さなら Zigbee、サブ GHz の到達距離と少ない干渉なら Z-Wave、ブランドをまたぐ相互運用なら Matter-over-Thread を選びましょう。** Home Assistant のようなハブは、対応する無線があればこれらすべてを扱えます。',
        columns: ['プロトコル', '帯域 / 到達距離', '消費電力', 'メッシュ', '標準でローカル', '成熟度'],
        rows: [
          { 'プロトコル': 'Zigbee', '帯域 / 到達距離': '2.4 GHz、中程度', '消費電力': '低い', 'メッシュ': 'あり', '標準でローカル': 'はい', '成熟度': '成熟' },
          { 'プロトコル': 'Z-Wave', '帯域 / 到達距離': 'サブ GHz、良好', '消費電力': '低い', 'メッシュ': 'あり', '標準でローカル': 'はい', '成熟度': '成熟' },
          { 'プロトコル': 'Thread', '帯域 / 到達距離': '2.4 GHz、中程度', '消費電力': '低い', 'メッシュ': 'あり', '標準でローカル': 'はい', '成熟度': '拡大中' },
          { 'プロトコル': 'Matter', '帯域 / 到達距離': 'Thread/Wi-Fi 上', '消費電力': '可変', 'メッシュ': 'Thread 経由', '標準でローカル': 'ローカルコントローラーで', '成熟度': '拡大中' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'Matter はプロトコルですか、規格ですか？', a: 'Matter はアプリケーション層の規格であって、無線プロトコルではありません。機器の記述と制御の仕方を定義し、Thread・Wi-Fi・Ethernet のような搬送層の上で動きます。だからこそ異なるブランドの機器を統一できます。' },
          { q: 'Thread は必要ですか？', a: 'Thread ボーダールーターを必要とする Thread ベースまたは Matter-over-Thread 機器を使う場合だけです。多くのハブや一部のスピーカーに内蔵されています。Zigbee と Z-Wave の機器は Thread を使わず、代わりに専用のコーディネーターが必要です。' },
          { q: 'Zigbee と Z-Wave、どちらが良いですか？', a: 'Zigbee は 2.4 GHz 帯で手頃な機器が豊富です。Z-Wave はサブ GHz の周波数を使い、干渉が少なく到達距離が良好です。機器の選択肢なら Zigbee、混雑した 2.4 GHz 環境での信頼性なら Z-Wave を選びましょう。' },
          { q: 'これらのプロトコルはローカルですか、クラウドですか？', a: 'Zigbee・Z-Wave・Thread は標準でローカルで、インターネットなしにハブ経由で動きます。Matter はローカルコントローラー経由でローカル動作できますが、一部の Matter 機器はクラウド機能も提供する場合があります。' },
          { q: 'スマートホームのプロトコルとは？', a: 'スマートホームのプロトコルとは、デバイス同士やハブと通信するための通信規格です。Zigbee、Z-Wave、Threadは無線プロトコルで、MatterはThread・Wi-Fi・イーサネット上で動き、異なるブランドを連携させる規格です。プロトコルによって通信距離、電池寿命、クラウドなしで動作するかが決まります。' },
          { q: 'Matterの通信距離は？', a: 'Matterは無線ではないため、独自の通信距離はありません。Matterデバイスは、動作するネットワーク（Wi-Fiの電波範囲、Threadメッシュ、有線Ethernet）の範囲まで届きます。長距離にはZ-WaveなどのSub-GHzプロトコルが一般に有利です。' },
          { q: '最も多くのプロトコルに対応するハブは？', a: 'Zigbee、Z-Wave、Threadの無線とローカルMatterコントローラーを備えたハブが最も幅広くカバーします。Home Assistantのようなオープンなプラットフォームは、USB無線でこれを実現します。エコシステムのハブは一部のプロトコルのみ対応の場合が多いので、購入前にスペックを確認してください。' },
          { q: 'スマートホームのセンサーには Zigbee、Z-Wave、Thread のどれが良いですか？', a: 'どれか一つが常に優れているわけではありません。Zigbee は安価なセンサーが豊富で、Z-Wave は厚い壁や長い距離に向き、Thread は新しい Matter-over-Thread センサー向けです。まずはハブが持っている無線から始めましょう。' },
          { q: 'Matter はどの周波数を使いますか？', a: 'Matter に独自の周波数はありません。Thread（2.4 GHz）、Wi-Fi（機器とルーターが対応する帯域）、有線の Ethernet 上で動作します。' },
          { q: 'Thread ボーダールーターを内蔵するスピーカーやハブはどれですか？', a: 'Apple は HomePod mini、HomePod（第2世代）、Apple TV 4K（第2世代と、第3世代の Wi-Fi + Ethernet モデル）を挙げています。Google は Nest Hub（第2世代）、Nest Hub Max、Google TV Streamer（4K）、Nest Wifi Pro を挙げています。Nest Audio と Nest Mini は Thread ボーダールーターを持たない Matter ハブです。' },
          { q: 'Thread 機器を増やすとネットワークは安定しますか？', a: '追加する機器が電源接続で、ルーターとして通信を中継するなら安定する場合があります。多くのセンサーのような電池式機器は通常中継しないため、カバー範囲は広がりません。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Matter 1.6 の発表（英語）](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Matter 1.5 の発表（英語）](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Zigbee 4.0 と Suzi の発表](https://csa-iot.org/ja/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[Z-Wave Long Range の概要（英語）](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Thread とサブ GHz に関する Thread Group の発表（英語）](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Apple 製品の Thread ボーダールーター対応](https://support.apple.com/ja-jp/102078) — Apple',
          '[Google 製品の Matter・Thread 対応](https://developers.home.google.com/matter/supported-devices?hl=ja) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Matter とローカル制御](/ja/smart-home/matter-local-control-guide) — クラウドブリッジなしで Matter と Thread を使う',
          '[Home Assistant 入門](/ja/smart-home/home-assistant-getting-started) — これらすべてのプロトコルを話すハブ',
          '[スマートホームのエコシステム比較](/ja/smart-home/smart-home-ecosystems-compared) — これらのプロトコル上のプラットフォーム',
          '[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide) — ローカルファーストの全体像',
          '[スマートホーム向けThreadとWi-Fi 7ルーター（2026年）](/ja/smart-home/thread-14-wifi-7-routers-guide) — Threadボーダールーターと Wi-Fi 7 ネットワーク',
          '[IKEAのMatterエコシステム：完全ガイド（2026年）](/ja/smart-home/ikea-matter-ecosystem-guide-2027) — これらのプロトコル上に構築されたエコシステム',
          '[Matter 1.6解説](/ja/smart-home/matter-1-6-explained) — 現行Matterバージョンの新機能',
          '[おすすめスマートホームハブ](/ja/smart-home/best-smart-home-hubs-2027) — プロトコル対応で比較したハブ',
          '[おすすめZigbee・Threadドングル](/ja/smart-home/best-zigbee-thread-dongles-2027) — ハブにプロトコルを追加するUSB無線',
        ],
      },
    },
  },

  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-pt.webp',
    title: 'Matter, Thread, Zigbee, Z-Wave: Protocolos Explicados (2026)',
    seoTitle: 'Protocolos da Casa Inteligente 2026: Matter, Thread, Zigbee',
    intro:
      'Os protocolos da casa inteligente decidem como seus dispositivos se comunicam, até onde alcançam e se funcionam localmente. Este guia em linguagem clara explica Zigbee, Z-Wave, Thread e Matter — seu alcance, consumo, interoperabilidade e quais são locais por padrão — para que você escolha os certos para uma configuração confiável e privada.',
    metaDescription:
      'Protocolos e padrões de casa inteligente comparados: Matter, Thread, Zigbee e Z-Wave por alcance, consumo, malha e controle local, com as versões atuais.',
    twitterDescription:
      'Protocolos de casa inteligente: Zigbee vs Z-Wave vs Thread vs Matter em alcance, consumo, controle local e versões atuais.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Pessoas escolhendo dispositivos de casa inteligente por protocolo',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'diferença matter thread zigbee z-wave',
      'protocolos casa inteligente explicados',
      'zigbee vs z-wave',
      'o que é matter casa inteligente',
      'protocolo thread casa inteligente',
    ],
    leadAnswerBlock:
      '**Zigbee e Z-Wave são protocolos mesh de baixo consumo maduros, Thread é o mesh moderno de baixo consumo baseado em IP, e Matter é o padrão de camada de aplicação que roda sobre Thread, Wi-Fi e Ethernet para unificar dispositivos.** Zigbee, Z-Wave e Thread são locais por padrão; o Matter pode rodar localmente por meio de um controlador local. As versões atuais são Matter 1.6.1, Thread 1.4, Zigbee 4.0 e Z-Wave Long Range.',
    quickAnswerTop: {
      pt: {
        question: 'Qual a diferença entre Matter, Thread, Zigbee e Z-Wave?',
        answer:
          'Zigbee e Z-Wave são protocolos mesh sem fio de baixo consumo estabelecidos para sensores e controles. Thread é um mesh mais novo de baixo consumo baseado em IP. O Matter não é um rádio, mas um padrão que roda sobre Thread, Wi-Fi e Ethernet para que dispositivos de marcas diferentes funcionem juntos. Zigbee, Z-Wave e Thread são locais por padrão.',
        bullets: [
          'Zigbee: mesh aberto de 2.4 GHz, enorme variedade de dispositivos',
          'Z-Wave: mesh sub-GHz, menos interferência, bom alcance',
          'Thread: mesh moderno de baixo consumo baseado em IP',
          'Matter: um padrão sobre Thread/Wi-Fi/Ethernet, não um rádio',
          'Zigbee, Z-Wave, Thread são locais por padrão',
          'Versões atuais: Matter 1.6.1, Thread 1.4, Zigbee 4.0, Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Por que os protocolos importam', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter (o unificador)', anchor: 'matter' },
      { label: 'O Matter tem alcance?', anchor: 'matter-range' },
      { label: 'Frequências', anchor: 'frequencies' },
      { label: 'Sensores', anchor: 'sensors' },
      { label: 'O que verificar em um hub', anchor: 'hub-checklist' },
      { label: 'Qual escolher', anchor: 'which-to-choose' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee e Z-Wave são rádios mesh de baixo consumo maduros, Thread é o mesh moderno baseado em IP, e o Matter é um padrão que roda sobre Thread, Wi-Fi e Ethernet para unificar dispositivos; pontes permitem adicionar dispositivos Zigbee e Z-Wave.' },
      { type: 'plain-terms', content: 'Protocolos são os idiomas que os dispositivos da casa inteligente falam. Zigbee e Z-Wave são meshes sem fio mais antigos e confiáveis. Thread é um mesh mais novo construído sobre padrões da internet. O Matter não é um rádio: é um padrão comum que permite que dispositivos de marcas diferentes funcionem juntos, e pode rodar sem a nuvem.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Zigbee: mesh aberto de 2.4 GHz com um amplo ecossistema de dispositivos; precisa de um coordenador',
          'Z-Wave: mesh sub-GHz com menos interferência e bom alcance; maduro e confiável',
          'Thread: mesh moderno de baixo consumo baseado em IP que sustenta boa parte do Matter',
          'Matter: um padrão de camada de aplicação (não um rádio) sobre Thread, Wi-Fi e Ethernet',
          'Zigbee, Z-Wave e Thread são locais por padrão; o Matter roda localmente por meio de um controlador local',
          'Escolha pela disponibilidade de dispositivos e se você quer alcance sub-GHz (Z-Wave) ou ampla variedade (Zigbee)',
          'Versões: Matter 1.6.1, Thread 1.4, Zigbee 4.0 (com Suzi em sub-GHz) e Z-Wave Long Range; o Zigbee 4.0 é compatível com o Zigbee 3.0, e o Z-Wave LR mantém a compatibilidade com o Z-Wave',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: 'Por que os protocolos importam',
        content:
          '**O protocolo que um dispositivo usa determina seu alcance, sua duração de bateria, sua confiabilidade e se ele pode funcionar sem a nuvem.** Escolher protocolos compatíveis evita uma gaveta cheia de aparelhos incompatíveis.',
        items: [
          '**Confiabilidade:** protocolos mesh retransmitem sinais entre dispositivos, ampliando a cobertura.',
          '**Controle local:** protocolos locais funcionam por meio de um hub sem internet — veja [o guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide).',
          '**Compatibilidade:** um hub que fala os protocolos dos seus dispositivos os une.',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**O Zigbee é um protocolo mesh aberto de 2.4 GHz e baixo consumo com grande variedade de dispositivos acessíveis.** Precisa de um coordenador (um pen drive USB ou hub) e retransmite por meio de dispositivos ligados à tomada.',
        items: [
          'Enorme ecossistema de lâmpadas, sensores, tomadas e interruptores.',
          'Compartilha a faixa de 2.4 GHz com o Wi-Fi, então o posicionamento importa.',
          'Local por padrão por meio de um coordenador Zigbee no seu hub.',
          'O Zigbee 4.0 adiciona operação em sub-GHz (marca Suzi) e a configuração via Zigbee Direct, e continua compatível com o Zigbee 3.0; o sub-GHz exige hardware novo, e a certificação de produtos Suzi já está aberta.',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**O Z-Wave é um protocolo mesh sub-GHz de baixo consumo com menos interferência e bom alcance, conhecido por dispositivos de controle confiáveis.** Usa uma faixa de frequência diferente do Wi-Fi e do Zigbee.',
        items: [
          'Opera em faixas sub-GHz (frequências regionais), evitando o congestionamento de 2.4 GHz.',
          'Forte reputação de fechaduras, sensores e controles confiáveis.',
          'Local por padrão por meio de um controlador Z-Wave.',
          'A Z-Wave Alliance informa para o Z-Wave Long Range (LR) alcance de até 1,5 milha (cerca de 2,4 km) no melhor caso; com paredes, espere menos. O LR suporta até 4.000 nós em topologia em estrela até o hub em vez de saltos.',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**O Thread é um mesh moderno de baixo consumo baseado em IPv6 que dá um endereço IP a cada dispositivo e sustenta boa parte do Matter.** Precisa de um roteador de borda Thread para se conectar à sua rede.',
        items: [
          'Baseado em IP, então se integra de forma limpa às redes modernas.',
          'Requer um roteador de borda Thread (embutido em alguns hubs e caixas de som).',
          'Uma base para os dispositivos Matter — veja [controle local com Matter](/pt/smart-home/matter-local-control-guide).',
          'O Thread 1.4 adiciona o compartilhamento de credenciais para que border routers entrem em uma rede Thread existente em vez de criar outra; o comportamento entre marcas ainda depende de cada plataforma. O Thread Group também aprovou trabalhos em Thread sub-GHz, ainda em desenvolvimento.',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter: o unificador',
        content:
          '**O Matter é um padrão de camada de aplicação — não um rádio — que roda sobre Thread, Wi-Fi e Ethernet para que dispositivos de marcas diferentes interoperem.** Pode rodar localmente por meio de um controlador local, reduzindo a dependência da nuvem.',
        items: [
          'O Matter padroniza como os dispositivos são descritos e controlados entre marcas.',
          'Roda sobre Thread (dispositivos de baixo consumo) ou Wi-Fi/Ethernet (dispositivos ligados à tomada).',
          'O controle local é possível com um controlador Matter local como o Home Assistant.',
          'O Matter 1.6.1 é uma versão de manutenção publicada em setembro de 2026; o Matter 1.5 adicionou câmeras. O suporte do seu hub depende das atualizações de software dele.',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'O Matter tem alcance?',
        content:
          '**O Matter não é um rádio e, portanto, não tem alcance próprio: um dispositivo Matter chega tão longe quanto a rede em que funciona.** Dispositivos Wi-Fi e Ethernet dependem do seu roteador; os Thread, da malha Thread.',
        items: [
          'Matter sobre Wi-Fi: o alcance é a sua cobertura Wi-Fi, então um sinal fraco na garagem significa um dispositivo pouco confiável.',
          'Matter sobre Thread: todo dispositivo ligado à tomada retransmite, então mais roteadores ampliam o alcance; dispositivos a bateria só precisam alcançar o roteador mais próximo.',
          'Matter sobre Ethernet: nenhum limite de alcance sem fio.',
          'Para longas distâncias ou paredes grossas, protocolos sub-GHz como o Z-Wave costumam ser a melhor escolha, integrados ao Matter por meio de um hub.',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: 'Padrões sem fio: qual frequência cada um usa?',
        content:
          '**Zigbee e Thread usam 2.4 GHz, o Z-Wave usa faixas sub-GHz, e o Matter não tem frequência própria porque roda sobre Thread, Wi-Fi ou Ethernet.** O Zigbee 4.0 também define operação sub-GHz nas faixas de 800 MHz (Europa) e 900 MHz (América do Norte).',
        columns: ['Protocolo', 'Frequência', 'O que precisa'],
        rows: [
          { 'Protocolo': 'Zigbee', 'Frequência': '2.4 GHz; Suzi: 800/900 MHz', 'O que precisa': 'Coordenador' },
          { 'Protocolo': 'Z-Wave', 'Frequência': 'Sub-GHz, varia por região', 'O que precisa': 'Controlador' },
          { 'Protocolo': 'Thread', 'Frequência': '2.4 GHz', 'O que precisa': 'Border router Thread' },
          { 'Protocolo': 'Matter', 'Frequência': 'Usa Thread, Wi-Fi ou Ethernet', 'O que precisa': 'Controlador Matter' },
          { 'Protocolo': 'Wi-Fi', 'Frequência': '2.4, 5 ou 6 GHz', 'O que precisa': 'Roteador Wi-Fi' },
          { 'Protocolo': 'Proprietário', 'Frequência': 'Definida pelo fabricante', 'O que precisa': 'Hub ou app do fabricante' },
        ],
        items: [
          'O hardware Z-Wave varia por região (cerca de 868 MHz na Europa e 908 MHz nos EUA): compre dispositivos e controlador para a sua.',
          'Rádios proprietários e dispositivos Wi-Fi presos a um app funcionam com o hub ou app do fabricante, a menos que outra plataforma os suporte.',
          'Uma ponte Matter pode exibir dispositivos Zigbee ou Z-Wave em apps Matter sem substituí-los.',
        ],
      },
      sensors: {
        id: 'sensors',
        title: 'Zigbee, Z-Wave ou Thread para sensores?',
        content:
          '**Nenhum protocolo é o melhor para todo sensor: use o que seu hub já suporta e depois decida pelo alcance e pela variedade de dispositivos.** Com os rádios certos, dá para combinar vários.',
        items: [
          '**Zigbee:** grande variedade de sensores de movimento, contato, vazamento e temperatura a baixo custo.',
          '**Z-Wave:** o sinal sub-GHz serve para paredes grossas e pontos distantes, como um portão ou edícula.',
          '**Thread:** indicado para sensores novos Matter-sobre-Thread; você precisa de um border router Thread.',
          '**Densidade da malha:** sensores a bateria em geral não retransmitem; tomadas, interruptores e lâmpadas ligados à rede retransmitem.',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: 'O que verificar em um hub de casa inteligente',
        content:
          '**Para confiabilidade e suporte futuro a dispositivos, verifique quais rádios o hub tem, se ele executa as automações localmente e se o firmware ainda recebe atualizações.** Isso importa mais do que a ficha técnica da caixa.',
        items: [
          'Rádios: Zigbee, Z-Wave e um border router Thread, embutidos ou como adaptadores USB, cobrem os protocolos de baixo consumo deste guia; um controlador Matter os une.',
          'Processamento local: as automações devem rodar no hub sem internet para continuar funcionando durante quedas.',
          'Política de atualização: Matter, Thread e Zigbee continuam lançando versões, então um hub com histórico de atualizações de firmware ou rádios USB substituíveis envelhece melhor.',
          'Amplitude: hubs que combinam rádios abertos com um controlador Matter local, como o Home Assistant com rádios USB, suportam a maior variedade de protocolos; muitos hubs de ecossistemas fechados cobrem apenas alguns. Veja os [melhores hubs de casa inteligente](/pt/smart-home/best-smart-home-hubs-2027).',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: 'Qual protocolo você deve escolher?',
        content:
          '**Escolha o Zigbee pela grande variedade de dispositivos acessíveis, o Z-Wave pelo alcance sub-GHz e menos interferência, e o Matter-sobre-Thread pela interoperabilidade entre marcas.** Um hub como o Home Assistant pode falar todos com os rádios certos.',
        columns: ['Protocolo', 'Faixa / alcance', 'Consumo', 'Mesh', 'Local por padrão', 'Maturidade'],
        rows: [
          { 'Protocolo': 'Zigbee', 'Faixa / alcance': '2.4 GHz, médio', 'Consumo': 'Baixo', 'Mesh': 'Sim', 'Local por padrão': 'Sim', 'Maturidade': 'Maduro' },
          { 'Protocolo': 'Z-Wave', 'Faixa / alcance': 'Sub-GHz, bom', 'Consumo': 'Baixo', 'Mesh': 'Sim', 'Local por padrão': 'Sim', 'Maturidade': 'Maduro' },
          { 'Protocolo': 'Thread', 'Faixa / alcance': '2.4 GHz, médio', 'Consumo': 'Baixo', 'Mesh': 'Sim', 'Local por padrão': 'Sim', 'Maturidade': 'Em crescimento' },
          { 'Protocolo': 'Matter', 'Faixa / alcance': 'Sobre Thread/Wi-Fi', 'Consumo': 'Variável', 'Mesh': 'Via Thread', 'Local por padrão': 'Com controlador local', 'Maturidade': 'Em crescimento' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O Matter é um protocolo ou um padrão?', a: 'O Matter é um padrão de camada de aplicação, não um rádio. Ele define como os dispositivos são descritos e controlados e roda sobre camadas de transporte como Thread, Wi-Fi e Ethernet — por isso pode unificar dispositivos de marcas diferentes.' },
          { q: 'Preciso de Thread?', a: 'Apenas se você usa dispositivos baseados em Thread ou Matter-sobre-Thread, que precisam de um roteador de borda Thread. Muitos hubs e algumas caixas de som incluem um. Dispositivos Zigbee e Z-Wave não usam Thread e, em vez disso, precisam do próprio coordenador.' },
          { q: 'Zigbee vs Z-Wave, qual é melhor?', a: 'O Zigbee oferece grande variedade de dispositivos acessíveis na faixa de 2.4 GHz; o Z-Wave usa frequências sub-GHz com menos interferência e bom alcance. Escolha o Zigbee pela variedade de dispositivos e o Z-Wave pela confiabilidade em ambientes de 2.4 GHz congestionados.' },
          { q: 'Esses protocolos são locais ou nuvem?', a: 'Zigbee, Z-Wave e Thread são locais por padrão e funcionam por meio de um hub sem internet. O Matter pode rodar localmente por meio de um controlador local, embora alguns dispositivos Matter também possam oferecer recursos na nuvem.' },
          { q: 'O que são protocolos de casa inteligente?', a: 'Protocolos de casa inteligente são os padrões de comunicação que os dispositivos usam para conversar entre si e com um hub. Zigbee, Z-Wave e Thread são protocolos de rádio sem fio, enquanto o Matter é um padrão que roda sobre Thread, Wi-Fi e Ethernet e permite que marcas diferentes funcionem juntas. O protocolo determina o alcance, a duração da bateria e se um dispositivo funciona sem a nuvem.' },
          { q: 'Qual é o alcance do Matter?', a: 'O Matter não tem alcance próprio porque não é um rádio. Um dispositivo Matter chega tão longe quanto a rede em que funciona: sua cobertura Wi-Fi, a malha Thread ou uma conexão Ethernet com fio. Para longo alcance, protocolos sub-GHz como o Z-Wave costumam ser mais fortes.' },
          { q: 'Qual hub suporta a maior variedade de protocolos?', a: 'Um hub com rádios Zigbee, Z-Wave e Thread mais um controlador Matter local cobre a maior variedade. Plataformas abertas como o Home Assistant conseguem isso com rádios USB, enquanto muitos hubs de ecossistema suportam apenas alguns protocolos; confira a ficha técnica antes de comprar.' },
          { q: 'Zigbee, Z-Wave ou Thread: qual é melhor para sensores?', a: 'Nenhum vence em todos os casos. O Zigbee tem muitos sensores baratos, o Z-Wave serve para paredes grossas e distâncias maiores, e o Thread para sensores novos Matter-sobre-Thread. Comece pelo rádio que seu hub já tem.' },
          { q: 'Qual frequência o Matter usa?', a: 'O Matter não tem frequência própria. Ele roda sobre Thread (2.4 GHz), Wi-Fi (as faixas que o dispositivo e o roteador suportam) ou Ethernet cabeada.' },
          { q: 'Quais caixas de som e hubs têm border router Thread integrado?', a: 'A Apple lista HomePod mini, HomePod (2ª geração) e Apple TV 4K (2ª geração e o modelo de 3ª geração Wi-Fi + Ethernet). O Google lista Nest Hub (2ª geração), Nest Hub Max, Google TV Streamer (4K) e Nest Wifi Pro; Nest Audio e Nest Mini são hubs Matter sem border router Thread.' },
          { q: 'Adicionar mais dispositivos Thread deixa a rede mais estável?', a: 'Pode deixar, se os novos forem ligados à rede elétrica, atuarem como roteadores e retransmitirem. Dispositivos a bateria, como a maioria dos sensores, em geral não retransmitem e não ampliam a cobertura.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Anúncio do Matter 1.6 (em inglês)](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Anúncio do Matter 1.5 (em inglês)](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Anúncio do Zigbee 4.0 e Suzi](https://csa-iot.org/pt/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[Tudo sobre o Z-Wave Long Range (em inglês)](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Comunicado do Thread Group sobre Thread e sub-GHz (em inglês)](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Suporte a Thread em dispositivos Apple](https://support.apple.com/pt-br/102078) — Apple',
          '[Suporte a Matter e Thread em dispositivos Google](https://developers.home.google.com/matter/supported-devices?hl=pt-br) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Matter e controle local](/pt/smart-home/matter-local-control-guide) — usar Matter e Thread sem pontes na nuvem',
          '[Home Assistant: primeiros passos](/pt/smart-home/home-assistant-getting-started) — um hub que fala todos esses protocolos',
          '[Ecossistemas de casa inteligente comparados](/pt/smart-home/smart-home-ecosystems-compared) — plataformas baseadas nesses protocolos',
          '[O guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide) — o panorama local-first',
          '[Thread e roteadores Wi-Fi 7 para casas inteligentes (2026)](/pt/smart-home/thread-14-wifi-7-routers-guide) — roteadores de fronteira Thread e redes Wi-Fi 7',
          '[O ecossistema Matter da IKEA: guia completo (2026)](/pt/smart-home/ikea-matter-ecosystem-guide-2027) — um ecossistema construído sobre esses protocolos',
          '[Matter 1.6 explicado](/pt/smart-home/matter-1-6-explained) — o que a versão atual do Matter traz',
          '[Melhores hubs de casa inteligente](/pt/smart-home/best-smart-home-hubs-2027) — hubs comparados por suporte a protocolos',
          '[Melhores dongles Zigbee e Thread](/pt/smart-home/best-zigbee-thread-dongles-2027) — rádios USB que adicionam protocolos a um hub',
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-18',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-protocols-explained-overview-hero-zh.webp',
    title: 'Matter、Thread、Zigbee、Z-Wave：协议详解（2026）',
    seoTitle: '智能家居通信协议深度解析2026：网状、本地控制与协议互操作全面对比',
    intro:
      '智能家居协议决定你的设备如何通信、能传多远，以及是否本地工作。本指南用通俗语言讲解 Zigbee、Z-Wave、Thread 和 Matter——它们的覆盖范围、功耗、互操作性，以及哪些默认本地——帮助你为可靠且私密的配置选对协议。',
    metaDescription:
      '智能家居协议与标准对比：Matter、Thread、Zigbee、Z-Wave 在覆盖范围、功耗、Mesh 和本地控制上的差异，并附当前版本。',
    twitterDescription:
      '智能家居协议对比：Zigbee、Z-Wave、Thread、Matter 的覆盖范围、功耗、本地控制与当前版本。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    audience: '按协议选购智能家居设备的人',
    primaryTerm: 'smart home protocols',
    targetKeywords: [
      'matter thread zigbee z-wave 区别',
      '智能家居协议 详解',
      'zigbee 对 z-wave',
      'matter 是什么 智能家居',
      'thread 协议 智能家居',
    ],
    leadAnswerBlock:
      '**Zigbee 和 Z-Wave 是成熟的低功耗网状协议，Thread 是现代基于 IP 的低功耗网状，Matter 是运行在 Thread、Wi-Fi 和以太网之上、用于统一设备的应用层标准。** Zigbee、Z-Wave、Thread 默认本地；Matter 可经由本地控制器本地运行。当前版本为 Matter 1.6.1、Thread 1.4、Zigbee 4.0 和 Z-Wave Long Range。',
    quickAnswerTop: {
      zh: {
        question: 'Matter、Thread、Zigbee 和 Z-Wave 有什么区别？',
        answer:
          'Zigbee 和 Z-Wave 是面向传感器和控制的成熟低功耗无线网状协议。Thread 是较新的基于 IP 的低功耗网状。Matter 不是无线电，而是运行在 Thread、Wi-Fi 和以太网之上、让不同品牌设备协同工作的标准。Zigbee、Z-Wave 和 Thread 默认本地。',
        bullets: [
          'Zigbee：2.4 GHz 开放网状，设备种类极广',
          'Z-Wave：亚 GHz 网状，干扰更少，覆盖更好',
          'Thread：现代基于 IP 的低功耗网状',
          'Matter：运行在 Thread/Wi-Fi/以太网之上的标准，并非无线电',
          'Zigbee、Z-Wave、Thread 默认本地',
          '当前版本：Matter 1.6.1、Thread 1.4、Zigbee 4.0、Z-Wave Long Range',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '协议为何重要', anchor: 'why-protocols' },
      { label: 'Zigbee', anchor: 'zigbee' },
      { label: 'Z-Wave', anchor: 'z-wave' },
      { label: 'Thread', anchor: 'thread' },
      { label: 'Matter（统一者）', anchor: 'matter' },
      { label: 'Matter 有覆盖范围吗？', anchor: 'matter-range' },
      { label: '频率', anchor: 'frequencies' },
      { label: '传感器', anchor: 'sensors' },
      { label: '选网关要看什么', anchor: 'hub-checklist' },
      { label: '该选哪个', anchor: 'which-to-choose' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Zigbee 和 Z-Wave 是成熟的低功耗网状无线电，Thread 是现代基于 IP 的网状，Matter 是运行在 Thread、Wi-Fi 和以太网之上、用于统一设备的标准；借助网桥还可以接入 Zigbee 和 Z-Wave 设备。' },
      { type: 'plain-terms', content: '协议是智能家居设备所说的“语言”。Zigbee 和 Z-Wave 是较老且可靠的无线网状。Thread 是建立在互联网标准之上的较新网状。Matter 根本不是无线电——它是一个共同标准，让不同品牌的设备协同工作，并且可以不依赖云端运行。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          'Zigbee：设备生态丰富的 2.4 GHz 开放网状；需要一个协调器',
          'Z-Wave：干扰更少、覆盖更好的亚 GHz 网状；成熟可靠',
          'Thread：支撑 Matter 很大一部分的现代基于 IP 的低功耗网状',
          'Matter：运行在 Thread、Wi-Fi 和以太网之上的应用层标准（并非无线电）',
          'Zigbee、Z-Wave、Thread 默认本地；Matter 经由本地控制器本地运行',
          '按设备可得性，以及你想要亚 GHz 覆盖（Z-Wave）还是广泛选择（Zigbee）来选',
          '版本：Matter 1.6.1、Thread 1.4、Zigbee 4.0（含 Sub-GHz 的 Suzi）和 Z-Wave Long Range；Zigbee 4.0 向后兼容 Zigbee 3.0，Z-Wave LR 保持与 Z-Wave 向后兼容',
        ],
      },
      whyProtocols: {
        id: 'why-protocols',
        title: '协议为何重要',
        content:
          '**设备所用的协议决定其覆盖范围、电池寿命、可靠性，以及能否在没有云端的情况下工作。** 选择兼容的协议，可以避免一抽屉互不兼容的设备。',
        items: [
          '**可靠性：** 网状协议在设备之间中继信号，扩大覆盖。',
          '**本地控制：** 本地协议经由中枢在无网络时工作——参见[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide)。',
          '**兼容性：** 能说你设备协议的中枢，会把它们连到一起。',
        ],
      },
      zigbee: {
        id: 'zigbee',
        title: 'Zigbee',
        content:
          '**Zigbee 是一种开放的 2.4 GHz 低功耗网状协议，实惠设备选择丰富。** 它需要一个协调器（USB 接收器或中枢），并通过市电供电设备中继。',
        items: [
          '由灯泡、传感器、插座和开关组成的庞大生态。',
          '与 Wi-Fi 共享 2.4 GHz 频段，因此摆放位置很重要。',
          '经由中枢上的 Zigbee 协调器默认本地。',
          'Zigbee 4.0 新增 Sub-GHz 运行（品牌名 Suzi）和 Zigbee Direct 入网方式，并保持与 Zigbee 3.0 向后兼容；Sub-GHz 需要新硬件，Suzi 产品认证已经开放。',
        ],
      },
      zwave: {
        id: 'z-wave',
        title: 'Z-Wave',
        content:
          '**Z-Wave 是一种亚 GHz 低功耗网状协议，干扰更少、覆盖更好，以可靠的控制设备著称。** 它使用与 Wi-Fi 和 Zigbee 不同的频段。',
        items: [
          '工作在亚 GHz 频段（各地区频率），避开 2.4 GHz 拥堵。',
          '在可靠门锁、传感器和控制设备方面口碑扎实。',
          '经由 Z-Wave 控制器默认本地。',
          'Z-Wave Alliance 给出的 Z-Wave Long Range（LR）最佳情况覆盖距离最高 1.5 英里（约 2.4 公里）；有墙体时会更短。LR 采用到网关的星形拓扑而非多跳转发，最多支持 4,000 个节点。',
        ],
      },
      thread: {
        id: 'thread',
        title: 'Thread',
        content:
          '**Thread 是一种现代基于 IPv6 的低功耗网状，为每个设备分配 IP 地址，并支撑 Matter 的很大一部分。** 它需要一个 Thread 边界路由器来接入你的网络。',
        items: [
          '基于 IP，因此能与现代网络干净地整合。',
          '需要 Thread 边界路由器（内置于部分中枢和音箱）。',
          'Matter 设备的基础——参见[Matter 本地控制](/zh/smart-home/matter-local-control-guide)。',
          'Thread 1.4 新增凭据共享，使边界路由器可加入现有 Thread 网络，而不是另建一个；跨品牌的实际表现仍取决于各平台。Thread Group 还批准了 Sub-GHz 版 Thread 的工作，目前仍在开发中。',
        ],
      },
      matter: {
        id: 'matter',
        title: 'Matter：统一者',
        content:
          '**Matter 是一个应用层标准——并非无线电——运行在 Thread、Wi-Fi 和以太网之上，让不同品牌的设备互操作。** 它可经由本地控制器本地运行，降低云端依赖。',
        items: [
          'Matter 统一了跨品牌描述与控制设备的方式。',
          '它运行在 Thread（低功耗设备）或 Wi-Fi/以太网（市电供电设备）之上。',
          '借助像 Home Assistant 这样的本地 Matter 控制器即可实现本地控制。',
          'Matter 1.6.1 是 2026 年 9 月发布的维护版本；Matter 1.5 新增了摄像头支持。你的中枢是否支持某一版本，取决于它自身的软件更新。',
        ],
      },
      matterRange: {
        id: 'matter-range',
        title: 'Matter 有覆盖范围吗？',
        content:
          '**Matter 不是无线电，因此没有自己的覆盖范围——Matter 设备能到多远，取决于它所运行的网络。** Wi-Fi 和以太网设备取决于您的路由器；Thread 设备取决于 Thread Mesh。',
        items: [
          'Wi-Fi 上的 Matter：覆盖范围就是您的 Wi-Fi 覆盖，车库信号弱，设备就不可靠。',
          'Thread 上的 Matter：每个市电供电设备都会中继，路由节点越多覆盖越广；电池设备只需连到最近的路由节点。',
          '以太网上的 Matter：没有无线距离限制。',
          '对于长距离或厚墙，Z-Wave 等 Sub-GHz 协议通常更强，可通过网关桥接到 Matter。',
        ],
      },
      frequencies: {
        id: 'frequencies',
        title: '无线标准：各自使用什么频率？',
        content:
          '**Zigbee 和 Thread 使用 2.4 GHz，Z-Wave 使用亚 GHz 频段，Matter 运行在 Thread、Wi-Fi 或以太网之上，没有自己的频率。** Zigbee 4.0 还定义了 800 MHz（欧洲）和 900 MHz（北美）频段的亚 GHz 运行。',
        columns: ['协议', '频率', '所需设备'],
        rows: [
          { '协议': 'Zigbee', '频率': '2.4 GHz；Suzi：800/900 MHz', '所需设备': '协调器' },
          { '协议': 'Z-Wave', '频率': '亚 GHz，因地区而异', '所需设备': '控制器' },
          { '协议': 'Thread', '频率': '2.4 GHz', '所需设备': 'Thread 边界路由器' },
          { '协议': 'Matter', '频率': '借助 Thread、Wi-Fi 或以太网', '所需设备': 'Matter 控制器' },
          { '协议': 'Wi-Fi', '频率': '2.4、5 或 6 GHz', '所需设备': 'Wi-Fi 路由器' },
          { '协议': '专有协议', '频率': '由厂商决定', '所需设备': '厂商网关或应用' },
        ],
        items: [
          'Z-Wave 硬件按地区区分频率（例如欧洲约 868 MHz，美国约 908 MHz），请购买适用于你所在地区的设备和控制器。',
          '专有无线和仅支持自家应用的 Wi-Fi 设备只能配合厂商的网关或应用使用，除非其他平台提供支持。',
          'Matter 桥接器可让 Zigbee 或 Z-Wave 设备出现在 Matter 应用中，无需更换设备。',
        ],
      },
      sensors: {
        id: 'sensors',
        title: '传感器该选 Zigbee、Z-Wave 还是 Thread？',
        content:
          '**没有哪种协议对所有传感器都最好：先用中枢已经支持的协议，再按覆盖范围和设备选择来决定。** 只要配有相应无线模块，可以同时使用多种。',
        items: [
          '**Zigbee：**人体移动、门窗、漏水和温度传感器选择丰富且价格低。',
          '**Z-Wave：**亚 GHz 信号适合厚墙和远处位置，例如院门或附属建筑。',
          '**Thread：**适合新的 Matter-over-Thread 传感器；需要 Thread 边界路由器。',
          '**网状密度：**电池传感器通常不为其他设备中继；接市电的插座、开关和灯泡会中继。',
        ],
      },
      hubChecklist: {
        id: 'hub-checklist',
        title: '选择智能家居网关要看什么',
        content:
          '**为了可靠性和未来的设备支持，请查看网关有哪些无线模块、是否在本地运行自动化，以及固件是否仍在更新。** 这些比包装盒上的参数表更重要。',
        items: [
          '无线模块：Zigbee、Z-Wave 和 Thread 边界路由器（内置或 USB 扩展）可覆盖本指南的低功耗协议；Matter 控制器将它们连接起来。',
          '本地处理：自动化应在网关上无需互联网即可运行，断网时仍能工作。',
          '更新策略：Matter、Thread 和 Zigbee 仍在发布新版本，因此有固件更新记录或可更换 USB 无线模块的网关更耐用。',
          '覆盖广度：将开放无线模块与本地 Matter 控制器结合的网关（如搭配 USB 无线模块的 Home Assistant）支持的协议最广；许多封闭生态的网关只覆盖部分协议。参见[最佳智能家居网关](/zh/smart-home/best-smart-home-hubs-2027)。',
        ],
      },
      whichToChoose: {
        id: 'which-to-choose',
        title: '你该选择哪个协议？',
        content:
          '**想要丰富的实惠设备就选 Zigbee，想要亚 GHz 覆盖与更少干扰就选 Z-Wave，想要跨品牌互操作就选 Matter-over-Thread。** 像 Home Assistant 这样的中枢在配上相应无线模块后能支持全部。',
        columns: ['协议', '频段 / 覆盖', '功耗', '网状', '默认本地', '成熟度'],
        rows: [
          { '协议': 'Zigbee', '频段 / 覆盖': '2.4 GHz，中等', '功耗': '低', '网状': '是', '默认本地': '是', '成熟度': '成熟' },
          { '协议': 'Z-Wave', '频段 / 覆盖': '亚 GHz，良好', '功耗': '低', '网状': '是', '默认本地': '是', '成熟度': '成熟' },
          { '协议': 'Thread', '频段 / 覆盖': '2.4 GHz，中等', '功耗': '低', '网状': '是', '默认本地': '是', '成熟度': '增长中' },
          { '协议': 'Matter', '频段 / 覆盖': '基于 Thread/Wi-Fi', '功耗': '不定', '网状': '经由 Thread', '默认本地': '配本地控制器', '成熟度': '增长中' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Matter 是协议还是标准？', a: 'Matter 是应用层标准，不是无线电协议。它定义设备如何被描述与控制，并运行在 Thread、Wi-Fi、以太网等传输层之上——这正是它能统一不同品牌设备的原因。' },
          { q: '我需要 Thread 吗？', a: '只有当你使用需要 Thread 边界路由器的 Thread 设备或 Matter-over-Thread 设备时才需要。许多中枢和部分音箱内置了它。Zigbee 和 Z-Wave 设备不使用 Thread，而是需要各自的协调器。' },
          { q: 'Zigbee 与 Z-Wave 哪个更好？', a: 'Zigbee 在 2.4 GHz 频段提供丰富而实惠的设备选择；Z-Wave 使用亚 GHz 频率，干扰更少、覆盖更好。看重设备选择就选 Zigbee，看重在拥堵的 2.4 GHz 环境中的可靠性就选 Z-Wave。' },
          { q: '这些协议是本地还是云端？', a: 'Zigbee、Z-Wave 和 Thread 默认本地，经由中枢在无网络时工作。Matter 可经由本地控制器本地运行，尽管某些 Matter 设备也可能提供云端功能。' },
          { q: '什么是智能家居协议？', a: '智能家居协议是设备之间以及设备与网关通信所用的标准。Zigbee、Z-Wave 和 Thread 是无线电协议，而 Matter 是运行在 Thread、Wi-Fi 和以太网之上的标准，让不同品牌协同工作。协议决定覆盖范围、电池寿命，以及设备是否能脱离云运行。' },
          { q: 'Matter 的覆盖范围是多少？', a: 'Matter 不是无线电，因此没有自己的覆盖范围。Matter 设备能到多远，取决于它所运行的网络：您的 Wi-Fi 覆盖、Thread Mesh 或有线以太网。需要远距离时，Z-Wave 等 Sub-GHz 协议通常更强。' },
          { q: '哪种网关支持的协议最多？', a: '配备 Zigbee、Z-Wave、Thread 无线模块并带本地 Matter 控制器的网关覆盖最广。Home Assistant 等开放平台通过 USB 无线模块实现这一点，而许多生态网关只支持部分协议，购买前请查看规格表。' },
          { q: '智能家居传感器用 Zigbee、Z-Wave 还是 Thread 更好？', a: '没有哪一种在所有情况下都胜出。Zigbee 低价传感器很多，Z-Wave 适合厚墙和较远距离，Thread 适合新的 Matter-over-Thread 传感器。先从中枢已有的无线协议开始。' },
          { q: 'Matter 使用什么频率？', a: 'Matter 没有自己的频率。它运行在 Thread（2.4 GHz）、Wi-Fi（设备和路由器支持的频段）或有线以太网之上。' },
          { q: '哪些音箱和中枢内置 Thread 边界路由器？', a: 'Apple 列出了 HomePod mini、HomePod（第 2 代）以及 Apple TV 4K（第 2 代，和第 3 代 Wi-Fi + 以太网型号）。Google 列出了 Nest Hub（第 2 代）、Nest Hub Max、Google TV Streamer（4K）和 Nest Wifi Pro；Nest Audio 和 Nest Mini 是不带 Thread 边界路由器的 Matter 中枢。' },
          { q: '增加 Thread 设备会让网络更稳定吗？', a: '如果新增的是接市电、充当路由器并转发数据的设备，可能会更稳定。多数传感器等电池设备通常不转发，因此不会扩大覆盖。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Matter 1.6 发布公告（英文）](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/) — Connectivity Standards Alliance',
          '[Matter 1.5 发布公告（英文）](https://csa-iot.org/newsroom/matter-1-5-introduces-cameras-closures-and-enhanced-energy-management-capabilities/) — Connectivity Standards Alliance',
          '[Zigbee 4.0 与 Suzi 发布公告](https://csa-iot.org/zh-CN/newsroom/the-connectivity-standards-alliance-announces-zigbee-4-0-and-suzi-empowering-the-next-generation-of-secure-interoperable-iot-devices/) — Connectivity Standards Alliance',
          '[Z-Wave Long Range 介绍（英文）](https://z-wavealliance.org/all-about-z-wave-long-range/) — Z-Wave Alliance',
          '[Thread Group 关于 Thread 与亚 GHz 的公告（英文）](https://www.threadgroup.org/newsroom/press-release/thread-group-appoints-ann-olivo-as-its-new-president) — Thread Group',
          '[Apple 设备的 Thread 边界路由器支持](https://support.apple.com/zh-cn/102078) — Apple',
          '[Google 设备的 Matter 与 Thread 支持](https://developers.home.google.com/matter/supported-devices?hl=zh-cn) — Google',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Matter 与本地控制](/zh/smart-home/matter-local-control-guide) — 在不经云端网桥的情况下使用 Matter 和 Thread',
          '[Home Assistant 入门](/zh/smart-home/home-assistant-getting-started) — 能说所有这些协议的中枢',
          '[智能家居生态系统对比](/zh/smart-home/smart-home-ecosystems-compared) — 建立在这些协议之上的平台',
          '[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide) — 本地优先全貌',
          '[智能家居的Thread与Wi-Fi 7路由器（2026年）](/zh/smart-home/thread-14-wifi-7-routers-guide) — Thread边界路由器与Wi-Fi 7网络',
          '[宜家的Matter生态系统：完整指南（2026年）](/zh/smart-home/ikea-matter-ecosystem-guide-2027) — 建立在这些协议之上的生态系统',
          '[Matter 1.6 详解](/zh/smart-home/matter-1-6-explained) — 当前 Matter 版本带来了什么',
          '[最佳智能家居网关](/zh/smart-home/best-smart-home-hubs-2027) — 按协议支持对比的网关',
          '[最佳 Zigbee 与 Thread 适配器](/zh/smart-home/best-zigbee-thread-dongles-2027) — 为网关增加协议的 USB 无线模块',
        ],
      },
    },
  },
}
