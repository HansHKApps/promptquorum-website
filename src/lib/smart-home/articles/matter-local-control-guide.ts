import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-en.webp',
    title: 'Matter & Local Control: An Internet-Independent Smart Home (2026)',
    seoTitle: 'Matter Local Control 2026: No-Cloud Smart Home',
    intro:
      'Matter over Thread can run a genuinely local smart home through a local controller like Home Assistant — no manufacturer cloud required. This guide clears up the nuance of whether Matter means local, explains Thread border routers and local-only commissioning, shows how to avoid cloud bridges, and walks through a local Matter setup with Home Assistant.',
    metaDescription:
      'Matter + Thread for local smart home control 2026: Thread border routers, local-only commissioning, avoiding cloud bridges — Home Assistant setup included.',
    twitterDescription:
      'Matter and Thread can run fully local through a controller like Home Assistant — no manufacturer cloud. How to commission locally and avoid cloud bridges.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience: 'Users building an internet-independent Matter setup',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'does matter work without internet',
      'matter over wi-fi',
      'matter controller',
      'matter local control no cloud',
      'matter thread local',
      'matter home assistant local',
      'thread border router',
      'internet independent smart home',
    ],
    leadAnswerBlock:
      '**Matter over Thread can run fully locally through a local controller such as Home Assistant — you commission the device to your local fabric, no manufacturer cloud needed.** A Thread border router connects Thread devices to your network; Home Assistant acts as the local controller.',
    quickAnswerTop: {
      en: {
        question: 'Does Matter work without the cloud?',
        answer:
          'Matter can work fully locally: when you commission a Matter device to a local controller like Home Assistant, control happens on your network with no manufacturer cloud. Thread-based Matter devices need a Thread border router. Some devices also offer cloud features, but local control does not require them.',
        bullets: [
          'Matter can run locally via a local controller (e.g. Home Assistant)',
          'Thread devices need a Thread border router',
          'Commission devices to your local fabric, not a vendor app',
          'Avoid cloud bridges to keep control internet-independent',
          'Some devices add optional cloud features you can skip',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Does Matter Mean Local?', anchor: 'matter-local' },
      { label: 'What Is a Matter Controller?', anchor: 'matter-controller' },
      { label: 'Does Matter Work Without Internet?', anchor: 'offline' },
      { label: 'Thread Border Routers', anchor: 'border-routers' },
      { label: 'Local-Only Commissioning', anchor: 'commissioning' },
      { label: 'Avoiding Cloud Bridges', anchor: 'avoid-bridges' },
      { label: 'Setup with Home Assistant', anchor: 'ha-setup' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter over Thread runs fully locally through a controller like Home Assistant; a Thread border router links Thread devices, and no manufacturer cloud is needed.' },
      { type: 'plain-terms', content: 'Matter is designed to work locally, but whether your setup actually stays off the cloud depends on how you commission devices and which controller you use. Pairing a Matter device to a local controller like Home Assistant — rather than only a vendor app — keeps control on your own network.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Matter can run fully locally through a local controller such as Home Assistant',
          'Thread-based Matter devices require a Thread border router on your network',
          'Commission devices to your local fabric, not just a manufacturer cloud app',
          'Avoid cloud bridges that route control through a vendor server',
          'Home Assistant acts as a local Matter controller for internet-independent control',
          'Some devices offer optional cloud features you can ignore for local control',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'Does Matter Mean Local?',
        content:
          '**Matter is designed for local control, but whether your setup stays local depends on the controller and how you commission devices.** Pairing to a local controller keeps control on your network.',
        items: [
          'Matter control between a device and a local controller happens on your LAN.',
          'Using only a vendor app may route some features through that vendor\'s cloud.',
          'For the protocol background, see [smart home protocols explained](/smart-home/smart-home-protocols-explained).',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: 'What Is a Matter Controller?',
        content:
          '**A Matter controller is the hub or app that adds Matter devices to your network and operates them.** Without one, a Matter device cannot be controlled from your phone or by automations.',
        items: [
          'Examples: Home Assistant with its Matter Server app, Apple HomePod and Apple TV, Google Nest Hub, several Amazon Echo models and SmartThings hubs.',
          'Open-source options include Home Assistant (its Matter Server is Apache 2.0 licensed) and the openHAB Matter binding.',
          'A Matter bridge is not a controller: it passes other devices, for example Zigbee ones, into Matter and still needs a controller.',
          'Several controllers can share one device through Matter’s multi-admin feature.',
        ],
      },
      offline: {
        id: 'offline',
        title: 'Does Matter Work Without Internet?',
        content:
          '**Yes for local control: a device paired to a local controller can be operated while the internet is down, as long as your home network stays up.** Remote access and cloud features stop.',
        items: [
          'Works: direct control from a local controller such as Home Assistant, and its automations that do not call a cloud service.',
          'Google Home: if the hub is on the home network but cut off from the cloud, Matter devices can still be controlled and eligible, already synced starter-triggered automations still run.',
          'Google Home in the same state cannot add devices, create automations or offer remote control.',
          'Usually needs internet: access from outside the home, cloud voice assistants, firmware updates and manufacturer cloud features.',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Thread Border Routers',
        content:
          '**Thread-based Matter devices need a Thread border router to bridge the Thread mesh to your IP network.** Many hubs and some speakers include one.',
        items: [
          'A border router connects low-power Thread devices to your LAN.',
          'Matter-over-Wi-Fi devices do not need Thread, but Thread suits battery devices.',
          'Check your controller or a compatible device provides a border router.',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: 'Local-Only Commissioning',
        content:
          '**Commission Matter devices directly to your local controller so control stays on your network.** Matter\'s multi-admin feature lets a device join more than one fabric, and Matter 1.6\'s Joint Fabric (released June 2026) formalizes this by letting multiple user-authorized controllers co-administer the same shared network — see [Matter 1.6 Explained](/smart-home/matter-1-6-explained) for the full spec change. Home Assistant’s Matter Server app lists Matter 1.6.1 support since version 9.3.0. That alone does not mean Joint Fabric or NFC setup works with your devices and ecosystem, and PromptQuorum has not tested either.',
        numberedItems: [
          'Add the Matter integration in your local controller (e.g. Home Assistant).',
          'Scan the device\'s Matter QR/pairing code from the controller — or use NFC tap-to-pair if both the device and your controller support Matter 1.6\'s NFC-based commissioning.',
          'Commission it to your local fabric on your network.',
          'Verify control works with the manufacturer app closed.',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: 'Avoiding Cloud Bridges',
        content:
          '**Avoid cloud bridges that relay device control through a vendor server, which defeats local operation.** Prefer direct local commissioning and local controllers.',
        items: [
          'A vendor app may route some features through that vendor’s cloud — use a local controller for control that must work offline.',
          'Keep the Thread border router and controller on your own network.',
          'Test that control survives an internet outage to confirm it is local.',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'Setup with Home Assistant',
        content:
          '**Home Assistant acts as a local Matter controller, so you commission devices to it and control them with no manufacturer cloud.** This is a direct path to internet-independent Matter.',
        items: [
          'Use the Home Assistant Matter integration as your controller — see [Home Assistant getting started](/smart-home/home-assistant-getting-started).',
          'Pair a Thread border router so Thread devices join your network.',
          'For the full local picture, see [the complete local smart home guide](/smart-home/local-smart-home-complete-guide).',
          'Home Assistant’s documentation asks for the Matter Server app (supported on Home Assistant OS), a phone with Bluetooth and the Companion app to add new devices, and IPv6 enabled on your network (no IPv6 internet connection needed). Keep controller, border router and Wi-Fi devices in the same network or VLAN.',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: 'Setup Paths Compared',
        content:
          '**Local commissioning to a local controller is internet-independent; vendor-cloud-only pairing is not.** Pick the local path.',
        columns: ['Setup path', 'Local-only?', 'Needs cloud bridge?'],
        rows: [
          { 'Setup path': 'Commission to Home Assistant (local controller)', 'Local-only?': 'Yes', 'Needs cloud bridge?': 'No' },
          { 'Setup path': 'Matter-over-Thread + local Thread border router', 'Local-only?': 'Yes', 'Needs cloud bridge?': 'No' },
          { 'Setup path': 'Vendor-app-only pairing', 'Local-only?': 'Partial', 'Needs cloud bridge?': 'Sometimes' },
          { 'Setup path': 'Cloud-bridged ecosystem', 'Local-only?': 'No', 'Needs cloud bridge?': 'Yes' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is Matter always local?', a: 'Matter is designed for local control, but whether your setup stays local depends on the controller and commissioning. Pairing devices to a local controller like Home Assistant keeps control on your network; relying only on a vendor cloud app may route features through the cloud.' },
          { q: 'Do I need a Thread border router?', a: 'Only for Thread-based Matter devices, which use the low-power Thread mesh. A Thread border router bridges them to your IP network and is built into some hubs and speakers. Matter-over-Wi-Fi devices do not need one.' },
          { q: 'Can I avoid the manufacturer app?', a: 'Often, yes. With Matter\'s commissioning you can pair a device directly to a local controller such as Home Assistant and control it without the manufacturer app. Some initial setup may use the app, but ongoing control can be local.' },
          { q: 'Does Matter work with Home Assistant?', a: 'Yes. Home Assistant includes a Matter integration and can act as a local Matter controller, commissioning devices to your local fabric and controlling them with no manufacturer cloud.' },
          { q: 'What is Joint Fabric in Matter?', a: 'Joint Fabric, added in Matter 1.6 (June 2026), lets multiple user-authorized controllers formally co-administer the same shared Matter network — so controllers from different makers can manage the same devices if each of them supports it. It builds on Matter\'s existing multi-admin capability rather than replacing it.' },
          { q: 'Do Matter automations work without an internet connection?', a: 'It depends on where the automation runs. Automations on a local controller such as Home Assistant keep running if they use only local devices and services. Google Home runs eligible starter-triggered automations locally if they were synced to the hub before the connection dropped.' },
          { q: 'What is the difference between Matter over Thread and Matter over Wi-Fi?', a: 'Matter is the common device language; Thread and Wi-Fi are networks that carry it. Thread is a low-power mesh that suits battery devices and needs a border router. Matter over Wi-Fi needs no border router, but it uses your Wi-Fi and usually more power.' },
          { q: 'Is there an open-source Matter controller?', a: 'Yes. Home Assistant works as a Matter controller through its Apache 2.0 licensed Matter Server, and openHAB offers a Matter binding. Thread devices still need a Thread border router with either one.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Smart Home Protocols Explained](/smart-home/smart-home-protocols-explained) — Matter, Thread, Zigbee, Z-Wave',
          '[The Complete Guide to a Local Smart Home](/smart-home/local-smart-home-complete-guide) — the local-first stack',
          '[Home Assistant: Getting-Started Guide](/smart-home/home-assistant-getting-started) — the local Matter controller',
          '[Why a Local Smart Home Beats the Cloud](/smart-home/why-local-smart-home-beats-cloud) — why internet-independence matters',
          '[Matter 1.6 Explained: What\'s New (2026)](/smart-home/matter-1-6-explained) — what changed in the latest Matter version',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter & Local Control: An Internet-Independent Smart Home (2026)',
      description: 'Matter + Thread for local smart home control 2026: Thread border routers, local-only commissioning, avoiding cloud bridges — Home Assistant setup included.',
      url: 'https://www.promptquorum.com/smart-home/matter-local-control-guide',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: 'Local control' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-ar.webp',
    title: '⁨Matter⁩ والتحكم المحلي: منزل ذكي مستقل عن الإنترنت (⁨2026⁩)',
    seoTitle: '⁨Matter + Thread 2026⁩: منزل ذكي محلي بلا سحابة',
    intro:
      'يمكن لـ Matter عبر Thread تشغيل منزل ذكي محلي حقيقي من خلال متحكم محلي مثل Home Assistant — دون الحاجة إلى سحابة مورِّد. يُوضِّح هذا الدليل ما إذا كان Matter يعني محليًا، ويشرح موجِّهات حدود Thread والتوصيل المحلي فقط، ويوضح كيفية تجنب الجسور السحابية، ويتناول إعداد Matter المحلي مع Home Assistant.',
    metaDescription:
      'Matter عبر Thread يعمل بلا سحابة مورِّد: موجِّهات حدود Thread، التوصيل المحلي فقط، تجنب الجسور السحابية — إعداد Home Assistant مُضمَّن.',
    twitterDescription:
      'يمكن لـ Matter وThread العمل محليًا بالكامل من خلال متحكم مثل Home Assistant — بدون سحابة مورِّد. كيفية التوصيل محليًا وتجنب الجسور السحابية.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'مستخدمون يبنون إعداد Matter مستقلًا عن الإنترنت',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'matter تحكم محلي بدون سحابة',
      'matter thread محلي',
      'matter home assistant محلي',
      'موجِّه حدود thread',
      'منزل ذكي مستقل عن الإنترنت',
    ],
    leadAnswerBlock:
      '**يمكن لـ Matter عبر Thread العمل محليًا بالكامل من خلال متحكم محلي مثل Home Assistant — توصِّل الجهاز بنسيجك المحلي، دون الحاجة إلى سحابة مورِّد.** يربط موجِّه حدود Thread أجهزة Thread بشبكتك؛ يعمل Home Assistant كمتحكم محلي.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Matter بدون سحابة؟',
        answer:
          'يمكن لـ Matter أن يعمل محليًا بالكامل: عند توصيل جهاز Matter بمتحكم محلي مثل Home Assistant، يحدث التحكم على شبكتك بدون سحابة مورِّد. تحتاج أجهزة Matter المبنية على Thread إلى موجِّه حدود Thread. تقدم بعض الأجهزة أيضًا ميزات سحابية، لكن التحكم المحلي لا يتطلبها.',
        bullets: [
          'يمكن لـ Matter العمل محليًا عبر متحكم محلي (مثل Home Assistant)',
          'تحتاج أجهزة Thread إلى موجِّه حدود Thread',
          'وصِّل الأجهزة بنسيجك المحلي، وليس تطبيق المورِّد',
          'تجنب الجسور السحابية لإبقاء التحكم مستقلًا عن الإنترنت',
          'تضيف بعض الأجهزة ميزات سحابية اختيارية يمكنك تخطيها',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'هل Matter يعني محليًا؟', anchor: 'matter-local' },
      { label: 'ما هو متحكم Matter؟', anchor: 'matter-controller' },
      { label: 'هل يعمل Matter بدون إنترنت؟', anchor: 'offline' },
      { label: 'موجِّهات حدود Thread', anchor: 'border-routers' },
      { label: 'التوصيل المحلي فقط', anchor: 'commissioning' },
      { label: 'تجنب الجسور السحابية', anchor: 'avoid-bridges' },
      { label: 'الإعداد مع Home Assistant', anchor: 'ha-setup' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'يعمل Matter عبر Thread محليًا بالكامل من خلال متحكم مثل Home Assistant؛ يربط موجِّه حدود Thread الأجهزة المبنية على Thread، ولا حاجة إلى سحابة مورِّد.' },
      { type: 'plain-terms', content: 'صُمِّم Matter للعمل محليًا، لكن ما إذا كان إعدادك يبقى بعيدًا عن السحابة فعليًا يعتمد على كيفية توصيل الأجهزة والمتحكم الذي تستخدمه. إقران جهاز Matter بمتحكم محلي مثل Home Assistant — بدلًا من تطبيق مورِّد فقط — يُبقي التحكم على شبكتك الخاصة.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'يمكن لـ Matter العمل محليًا بالكامل من خلال متحكم محلي مثل Home Assistant',
          'تتطلب أجهزة Matter المبنية على Thread موجِّه حدود Thread على شبكتك',
          'وصِّل الأجهزة بنسيجك المحلي، وليس فقط تطبيق سحابة مورِّد',
          'تجنب الجسور السحابية التي تُوجِّه التحكم عبر خادم مورِّد',
          'يعمل Home Assistant كمتحكم Matter محلي للتحكم المستقل عن الإنترنت',
          'تقدم بعض الأجهزة ميزات سحابية اختيارية يمكنك تجاهلها للتحكم المحلي',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'هل Matter يعني محليًا؟',
        content:
          '**صُمِّم Matter للتحكم المحلي، لكن ما إذا كان إعدادك يبقى محليًا يعتمد على المتحكم وكيفية توصيل الأجهزة.** الإقران بمتحكم محلي يُبقي التحكم على شبكتك.',
        items: [
          'التحكم في Matter بين جهاز ومتحكم محلي يحدث على شبكتك المحلية.',
          'استخدام تطبيق مورِّد فقط قد يُوجِّه بعض الميزات عبر سحابة ذلك المورِّد.',
          'للخلفية البروتوكولية، راجع [بروتوكولات المنزل الذكي موضَّحة](/ar/smart-home/smart-home-protocols-explained).',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: 'ما هو متحكم Matter؟',
        content:
          '**متحكم Matter هو المركز أو التطبيق الذي يضيف أجهزة Matter إلى شبكتك ويشغّلها.** من دونه لا يمكنك التحكم في جهاز Matter من هاتفك أو عبر الأتمتة.',
        items: [
          'أمثلة: Home Assistant مع تطبيق Matter Server، وApple HomePod وApple TV، وGoogle Nest Hub، وعدة طرازات من Amazon Echo، ومراكز SmartThings.',
          'من الخيارات مفتوحة المصدر Home Assistant (خادم Matter فيه مرخّص برخصة Apache 2.0) وربط Matter في openHAB.',
          'جسر Matter ليس متحكمًا: فهو ينقل أجهزة أخرى، مثل أجهزة Zigbee، إلى Matter ويبقى بحاجة إلى متحكم.',
          'تتيح ميزة الإدارة المتعددة في Matter لعدة متحكمات مشاركة جهاز واحد.',
        ],
      },
      offline: {
        id: 'offline',
        title: 'هل يعمل Matter بدون إنترنت؟',
        content:
          '**في التحكم المحلي نعم: يمكن تشغيل الجهاز المقترن بمتحكم محلي أثناء انقطاع الإنترنت ما دامت شبكتك المنزلية تعمل.** أما الوصول عن بُعد وميزات السحابة فتتوقف.',
        items: [
          'يعمل: التحكم المباشر من متحكم محلي مثل Home Assistant، وأتمتته التي لا تستدعي خدمة سحابية.',
          'Google Home: إذا كان المركز على الشبكة المنزلية لكنه منقطع عن السحابة، يبقى التحكم في أجهزة Matter ممكنًا وتستمر الأتمتة المؤهلة ذات المشغّل التي سبقت مزامنتها.',
          'في الحالة نفسها لا يستطيع Google Home إضافة أجهزة أو إنشاء أتمتة أو توفير تحكم عن بُعد.',
          'يحتاج عادةً إلى الإنترنت: الوصول من خارج المنزل، والمساعدات الصوتية السحابية، وتحديثات البرنامج الثابت، وميزات سحابة الشركة المصنّعة.',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'موجِّهات حدود Thread',
        content:
          '**تحتاج أجهزة Matter المبنية على Thread إلى موجِّه حدود Thread لجسر شبكة Thread إلى شبكة IP الخاصة بك.** يتضمنها كثير من المراكز وبعض مكبرات الصوت.',
        items: [
          'يربط موجِّه الحدود أجهزة Thread منخفضة الطاقة بشبكتك المحلية.',
          'أجهزة Matter عبر Wi-Fi لا تحتاج Thread، لكن Thread يناسب الأجهزة البطارية.',
          'تحقق من أن متحكمك أو جهازًا متوافقًا يوفر موجِّه حدود.',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: 'التوصيل المحلي فقط',
        content:
          '**وصِّل أجهزة Matter مباشرةً بمتحكمك المحلي حتى يبقى التحكم على شبكتك.** ميزة الإدارة المتعددة في Matter تتيح لجهاز الانضمام إلى أكثر من نسيج واحد، وتُضفي ميزة Joint Fabric في Matter 1.6 (الصادرة في يونيو 2026) طابعًا رسميًا على ذلك بالسماح لعدة متحكمات مخوَّلة بإدارة الشبكة المشتركة نفسها معًا — راجع [شرح Matter 1.6](/ar/smart-home/matter-1-6-explained) للاطلاع على التغيير الكامل في المواصفة. يذكر تطبيق Matter Server في Home Assistant دعم Matter 1.6.1 منذ الإصدار 9.3.0. ولا يعني ذلك وحده أن Joint Fabric أو التوصيل عبر NFC يعملان مع أجهزتك ومنظومتك، ولم تختبر PromptQuorum أيًا منهما.',
        numberedItems: [
          'أضف تكامل Matter في متحكمك المحلي (مثل Home Assistant).',
          'امسح رمز QR/الإقران الخاص بـ Matter للجهاز من المتحكم — أو استخدم الإقران بالمس عبر NFC إذا كان الجهاز والمتحكم يدعمان التوصيل القائم على NFC في Matter 1.6.',
          'وصِّله بنسيجك المحلي على شبكتك.',
          'تحقق من أن التحكم يعمل مع إغلاق تطبيق المورِّد.',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: 'تجنب الجسور السحابية',
        content:
          '**تجنب الجسور السحابية التي تُرحِّل التحكم في الأجهزة عبر خادم مورِّد، مما يبطل التشغيل المحلي.** فضِّل التوصيل المحلي المباشر والمتحكمات المحلية.',
        items: [
          'قد يوجّه تطبيق الشركة المصنّعة بعض الميزات عبر سحابتها — استخدم متحكمًا محليًا لما يجب أن يعمل دون إنترنت.',
          'احتفظ بموجِّه حدود Thread والمتحكم على شبكتك الخاصة.',
          'اختبر أن التحكم يصمد أثناء انقطاع الإنترنت للتأكد من أنه محلي.',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'الإعداد مع Home Assistant',
        content:
          '**يعمل Home Assistant كمتحكم Matter محلي، لذا توصِّل الأجهزة به وتتحكم فيها بدون سحابة مورِّد.** هذا مسار مباشر للتحكم في Matter بشكل مستقل عن الإنترنت.',
        items: [
          'استخدم تكامل Home Assistant Matter كمتحكمك — راجع [بدء استخدام Home Assistant](/ar/smart-home/home-assistant-getting-started).',
          'اقرن موجِّه حدود Thread حتى تنضم أجهزة Thread إلى شبكتك.',
          'للصورة المحلية الكاملة، راجع [الدليل الشامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide).',
          'تشترط وثائق Home Assistant تطبيق Matter Server (المدعوم على Home Assistant OS)، وهاتفًا يدعم Bluetooth مع تطبيق Companion لإضافة أجهزة جديدة، وتفعيل IPv6 على شبكتك (لا يلزم اتصال إنترنت عبر IPv6). أبقِ المتحكم وموجِّه الحدود وأجهزة Wi-Fi على الشبكة أو شبكة VLAN نفسها.',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: 'مقارنة مسارات الإعداد',
        content:
          '**التوصيل المحلي بمتحكم محلي مستقل عن الإنترنت؛ الإقران بسحابة مورِّد فقط ليس كذلك.** اختر المسار المحلي.',
        columns: ['مسار الإعداد', 'محلي فقط؟', 'يحتاج جسرًا سحابيًا؟'],
        rows: [
          { 'مسار الإعداد': 'توصيل بـ Home Assistant (متحكم محلي)', 'محلي فقط؟': 'نعم', 'يحتاج جسرًا سحابيًا؟': 'لا' },
          { 'مسار الإعداد': 'Matter عبر Thread + موجِّه حدود Thread محلي', 'محلي فقط؟': 'نعم', 'يحتاج جسرًا سحابيًا؟': 'لا' },
          { 'مسار الإعداد': 'إقران بتطبيق مورِّد فقط', 'محلي فقط؟': 'جزئي', 'يحتاج جسرًا سحابيًا؟': 'أحيانًا' },
          { 'مسار الإعداد': 'منظومة بجسر سحابي', 'محلي فقط؟': 'لا', 'يحتاج جسرًا سحابيًا؟': 'نعم' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل Matter دائمًا محلي؟', a: 'صُمِّم Matter للتحكم المحلي، لكن ما إذا كان إعدادك يبقى محليًا يعتمد على المتحكم والتوصيل. إقران الأجهزة بمتحكم محلي مثل Home Assistant يُبقي التحكم على شبكتك؛ الاعتماد فقط على تطبيق سحابة مورِّد قد يُوجِّه الميزات عبر السحابة.' },
          { q: 'هل أحتاج إلى موجِّه حدود Thread؟', a: 'فقط لأجهزة Matter المبنية على Thread، التي تستخدم شبكة Thread منخفضة الطاقة. يجسر موجِّه حدود Thread هذه الأجهزة بشبكة IP الخاصة بك وهو مدمج في بعض المراكز ومكبرات الصوت. أجهزة Matter عبر Wi-Fi لا تحتاجه.' },
          { q: 'هل يمكنني تجنب تطبيق المورِّد؟', a: 'في كثير من الأحيان، نعم. مع توصيل Matter يمكنك إقران جهاز مباشرةً بمتحكم محلي مثل Home Assistant والتحكم فيه بدون تطبيق المورِّد. قد يستخدم الإعداد الأولي التطبيق، لكن التحكم الجاري يمكن أن يكون محليًا.' },
          { q: 'هل يعمل Matter مع Home Assistant؟', a: 'نعم. يتضمن Home Assistant تكامل Matter ويمكنه العمل كمتحكم Matter محلي، يوصِّل الأجهزة بنسيجك المحلي ويتحكم فيها بدون سحابة مورِّد.' },
          { q: 'ما هي ميزة Joint Fabric في Matter؟', a: 'ميزة Joint Fabric، المُضافة في Matter 1.6 (يونيو 2026)، تتيح لعدة متحكمات مخوَّلة من قِبل المستخدم إدارة الشبكة المشتركة نفسها بشكل رسمي معًا — بحيث يمكن لمتحكمات من شركات مختلفة إدارة الأجهزة نفسها إذا كان كل منها يدعم ذلك. تُبنى هذه الميزة على قدرة الإدارة المتعددة الحالية في Matter بدلاً من استبدالها.' },
          { q: 'هل تعمل أتمتة Matter بدون اتصال بالإنترنت؟', a: 'يعتمد ذلك على المكان الذي تعمل فيه الأتمتة. تستمر أتمتة المتحكم المحلي مثل Home Assistant إذا استخدمت أجهزة وخدمات محلية فقط. وينفّذ Google Home محليًا الأتمتة المؤهلة ذات المشغّل إذا زُومنت مع المركز قبل الانقطاع.' },
          { q: 'ما الفرق بين Matter عبر Thread وMatter عبر Wi-Fi؟', a: 'Matter لغة مشتركة للأجهزة، وThread وWi-Fi شبكتان تنقلانها. Thread شبكة متداخلة منخفضة الطاقة تناسب أجهزة البطارية وتحتاج إلى موجِّه حدود. أما Matter عبر Wi-Fi فلا يحتاج إليه، لكنه يستخدم شبكة Wi-Fi ويستهلك طاقة أكبر عادةً.' },
          { q: 'هل يوجد متحكم Matter مفتوح المصدر؟', a: 'نعم. يعمل Home Assistant كمتحكم Matter عبر خادم Matter الخاص به (Apache 2.0)، ويوفّر openHAB ربط Matter. وفي الحالتين تحتاج أجهزة Thread إلى موجِّه حدود Thread.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[بروتوكولات المنزل الذكي موضَّحة](/ar/smart-home/smart-home-protocols-explained) — Matter وThread وZigbee وZ-Wave',
          '[الدليل الشامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide) — البنية المحلية أولًا',
          '[Home Assistant: دليل البدء](/ar/smart-home/home-assistant-getting-started) — متحكم Matter المحلي',
          '[لماذا المنزل الذكي المحلي يتفوق على السحابة](/ar/smart-home/why-local-smart-home-beats-cloud) — لماذا تهم الاستقلالية عن الإنترنت',
          '[شرح Matter 1.6: ما الجديد (2026)](/ar/smart-home/matter-1-6-explained) — ما الذي تغير في أحدث إصدار من Matter',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter والتحكم المحلي: منزل ذكي مستقل عن الإنترنت (2026)',
      description: 'Matter + Thread للتحكم المحلي في المنزل الذكي 2026: موجِّهات حدود Thread، التوصيل المحلي فقط، تجنب الجسور السحابية — إعداد Home Assistant مُضمَّن.',
      url: 'https://www.promptquorum.com/ar/smart-home/matter-local-control-guide',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: 'التحكم المحلي' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-de.webp',
    title: 'Matter & lokale Steuerung: Ein internetunabhängiges Smart Home (2026)',
    seoTitle: 'Matter lokale Steuerung 2026: Smart Home ohne Cloud',
    intro:
      'Matter über Thread kann ein echtes lokales Smart Home über einen lokalen Controller wie Home Assistant betreiben – ohne Hersteller-Cloud. Dieser Leitfaden klärt die Frage, ob Matter lokal bedeutet, erklärt Thread-Border-Router und das nur-lokale Einbinden, zeigt, wie man Cloud-Bridges vermeidet, und führt durch ein lokales Matter-Setup mit Home Assistant.',
    metaDescription:
      'Matter und Thread 2026 für echte lokale Steuerung: Thread-Border-Router, nur-lokales Pairing, Cloud-Bridges vermeiden — Home-Assistant-Setup inklusive.',
    twitterDescription:
      'Matter und Thread können über einen Controller wie Home Assistant vollständig lokal laufen – ohne Hersteller-Cloud. Wie man lokal einbindet und Cloud-Bridges vermeidet.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Nutzer, die ein internetunabhängiges Matter-Setup bauen',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'open source matter controller',
      'welcher matter controller funktioniert offline',
      'matter controller',
      'matter lokale steuerung ohne cloud',
      'matter thread lokal',
      'matter home assistant lokal',
      'thread border router',
      'internetunabhängiges smart home',
    ],
    leadAnswerBlock:
      '**Matter über Thread kann über einen lokalen Controller wie Home Assistant vollständig lokal laufen – Sie binden das Gerät in Ihr lokales Fabric ein, ohne Hersteller-Cloud.** Ein Thread-Border-Router verbindet Thread-Geräte mit Ihrem Netzwerk; Home Assistant fungiert als lokaler Controller.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Matter ohne die Cloud?',
        answer:
          'Matter kann vollständig lokal funktionieren: Wenn Sie ein Matter-Gerät in einen lokalen Controller wie Home Assistant einbinden, findet die Steuerung in Ihrem Netzwerk ohne Hersteller-Cloud statt. Thread-basierte Matter-Geräte benötigen einen Thread-Border-Router. Manche Geräte bieten auch Cloud-Funktionen, doch die lokale Steuerung erfordert sie nicht.',
        bullets: [
          'Matter kann über einen lokalen Controller lokal laufen (z. B. Home Assistant)',
          'Thread-Geräte benötigen einen Thread-Border-Router',
          'Binden Sie Geräte in Ihr lokales Fabric ein, nicht in eine Hersteller-App',
          'Vermeiden Sie Cloud-Bridges, um die Steuerung internetunabhängig zu halten',
          'Manche Geräte bieten optionale Cloud-Funktionen, die Sie überspringen können',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Bedeutet Matter lokal?', anchor: 'matter-local' },
      { label: 'Was ist ein Matter-Controller?', anchor: 'matter-controller' },
      { label: 'Funktioniert Matter ohne Internet?', anchor: 'offline' },
      { label: 'Thread-Border-Router', anchor: 'border-routers' },
      { label: 'Nur-lokales Einbinden', anchor: 'commissioning' },
      { label: 'Cloud-Bridges vermeiden', anchor: 'avoid-bridges' },
      { label: 'Setup mit Home Assistant', anchor: 'ha-setup' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter über Thread läuft über einen Controller wie Home Assistant vollständig lokal; ein Thread-Border-Router verbindet Thread-Geräte, und keine Hersteller-Cloud ist nötig.' },
      { type: 'plain-terms', content: 'Matter ist für lokalen Betrieb ausgelegt, aber ob Ihr Setup tatsächlich ohne Cloud bleibt, hängt davon ab, wie Sie Geräte einbinden und welchen Controller Sie nutzen. Ein Matter-Gerät in einen lokalen Controller wie Home Assistant zu koppeln – statt nur in eine Hersteller-App – hält die Steuerung in Ihrem eigenen Netzwerk.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Matter kann über einen lokalen Controller wie Home Assistant vollständig lokal laufen',
          'Thread-basierte Matter-Geräte benötigen einen Thread-Border-Router in Ihrem Netzwerk',
          'Binden Sie Geräte in Ihr lokales Fabric ein, nicht nur in eine Hersteller-Cloud-App',
          'Vermeiden Sie Cloud-Bridges, die die Steuerung über einen Hersteller-Server leiten',
          'Home Assistant fungiert als lokaler Matter-Controller für internetunabhängige Steuerung',
          'Manche Geräte bieten optionale Cloud-Funktionen, die Sie für lokale Steuerung ignorieren können',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'Bedeutet Matter lokal?',
        content:
          '**Matter ist für lokale Steuerung ausgelegt, aber ob Ihr Setup lokal bleibt, hängt vom Controller und davon ab, wie Sie Geräte einbinden.** Das Koppeln an einen lokalen Controller hält die Steuerung in Ihrem Netzwerk.',
        items: [
          'Die Matter-Steuerung zwischen einem Gerät und einem lokalen Controller findet in Ihrem LAN statt.',
          'Nur eine Hersteller-App zu nutzen, kann einige Funktionen über deren Cloud leiten.',
          'Zum Protokoll-Hintergrund siehe [Smart-Home-Protokolle erklärt](/de/smart-home/smart-home-protocols-explained).',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: 'Was ist ein Matter-Controller?',
        content:
          '**Ein Matter-Controller ist die Zentrale oder App, die Matter-Geräte in Ihr Netzwerk einbindet und steuert.** Ohne Controller lässt sich ein Matter-Gerät weder per Smartphone noch per Automation bedienen.',
        items: [
          'Beispiele: Home Assistant mit der Matter-Server-App, Apple HomePod und Apple TV, Google Nest Hub, mehrere Amazon-Echo-Modelle und SmartThings-Hubs.',
          'Quelloffene Optionen sind Home Assistant (der Matter Server steht unter Apache 2.0) und das Matter-Binding von openHAB.',
          'Eine Matter-Bridge ist kein Controller: Sie reicht andere Geräte, etwa Zigbee-Geräte, an Matter weiter und braucht selbst einen Controller.',
          'Über die Multi-Admin-Funktion von Matter können sich mehrere Controller ein Gerät teilen.',
        ],
      },
      offline: {
        id: 'offline',
        title: 'Funktioniert Matter ohne Internet?',
        content:
          '**Für die lokale Steuerung ja: Ein in einen lokalen Controller eingebundenes Gerät lässt sich auch bei Internetausfall bedienen, solange Ihr Heimnetz läuft.** Fernzugriff und Cloud-Funktionen fallen aus.',
        items: [
          'Funktioniert: die direkte Steuerung über einen lokalen Controller wie Home Assistant und dessen Automationen, die keinen Cloud-Dienst aufrufen.',
          'Google Home: Ist der Hub im Heimnetz, aber von der Cloud getrennt, lassen sich Matter-Geräte weiter steuern, und geeignete, bereits synchronisierte Automationen mit Auslöser laufen weiter.',
          'Im selben Zustand kann Google Home keine Geräte hinzufügen, keine Automationen anlegen und keinen Fernzugriff bieten.',
          'Braucht meist Internet: Zugriff von unterwegs, Cloud-Sprachassistenten, Firmware-Updates und Cloud-Funktionen der Hersteller.',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Thread-Border-Router',
        content:
          '**Thread-basierte Matter-Geräte benötigen einen Thread-Border-Router, um das Thread-Mesh mit Ihrem IP-Netzwerk zu verbinden.** Viele Hubs und manche Lautsprecher enthalten einen.',
        items: [
          'Ein Border-Router verbindet stromsparende Thread-Geräte mit Ihrem LAN.',
          'Matter-über-WLAN-Geräte brauchen kein Thread, doch Thread eignet sich für Akkugeräte.',
          'Prüfen Sie, ob Ihr Controller oder ein kompatibles Gerät einen Border-Router bereitstellt.',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: 'Nur-lokales Einbinden',
        content:
          '**Binden Sie Matter-Geräte direkt in Ihren lokalen Controller ein, damit die Steuerung in Ihrem Netzwerk bleibt.** Matters Multi-Admin-Funktion lässt ein Gerät mehr als einem Fabric beitreten, und Joint Fabric aus Matter 1.6 (veröffentlicht im Juni 2026) formalisiert dies: Mehrere vom Nutzer autorisierte Controller können dasselbe gemeinsame Netzwerk gemeinsam verwalten – siehe [Matter 1.6 erklärt](/de/smart-home/matter-1-6-explained) für die vollständige Spezifikationsänderung. Die Matter-Server-App von Home Assistant führt seit Version 9.3.0 Unterstützung für Matter 1.6.1 auf. Das allein heißt nicht, dass Joint Fabric oder die NFC-Einbindung mit Ihren Geräten und Ihrem Ökosystem funktionieren; PromptQuorum hat beides nicht getestet.',
        numberedItems: [
          'Fügen Sie die Matter-Integration in Ihrem lokalen Controller hinzu (z. B. Home Assistant).',
          'Scannen Sie den Matter-QR-/Kopplungscode des Geräts vom Controller aus – oder nutzen Sie NFC-Tap-to-Pair, falls Gerät und Controller die NFC-basierte Einbindung von Matter 1.6 unterstützen.',
          'Binden Sie es in Ihr lokales Fabric in Ihrem Netzwerk ein.',
          'Prüfen Sie, dass die Steuerung mit geschlossener Hersteller-App funktioniert.',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: 'Cloud-Bridges vermeiden',
        content:
          '**Vermeiden Sie Cloud-Bridges, die die Gerätesteuerung über einen Hersteller-Server leiten, was den lokalen Betrieb zunichtemacht.** Bevorzugen Sie direktes lokales Einbinden und lokale Controller.',
        items: [
          'Eine Hersteller-App kann einzelne Funktionen über die Hersteller-Cloud leiten – nutzen Sie für alles, was offline laufen muss, einen lokalen Controller.',
          'Halten Sie den Thread-Border-Router und Controller in Ihrem eigenen Netzwerk.',
          'Testen Sie, ob die Steuerung einen Internetausfall übersteht, um zu bestätigen, dass sie lokal ist.',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'Setup mit Home Assistant',
        content:
          '**Home Assistant fungiert als lokaler Matter-Controller, sodass Sie Geräte in ihn einbinden und ohne Hersteller-Cloud steuern.** Das ist ein direkter Weg zu internetunabhängigem Matter.',
        items: [
          'Nutzen Sie die Home-Assistant-Matter-Integration als Controller – siehe [Home Assistant: Erste Schritte](/de/smart-home/home-assistant-getting-started).',
          'Koppeln Sie einen Thread-Border-Router, damit Thread-Geräte Ihrem Netzwerk beitreten.',
          'Für das vollständige lokale Bild siehe [der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide).',
          'Die Dokumentation von Home Assistant verlangt die Matter-Server-App (unterstützt unter Home Assistant OS), ein Smartphone mit Bluetooth und Companion-App zum Hinzufügen neuer Geräte sowie aktiviertes IPv6 im Netzwerk (ein IPv6-Internetanschluss ist nicht nötig). Controller, Border-Router und WLAN-Geräte gehören ins selbe Netzwerk bzw. VLAN.',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: 'Setup-Wege im Vergleich',
        content:
          '**Lokales Einbinden in einen lokalen Controller ist internetunabhängig; das Koppeln nur über die Hersteller-Cloud nicht.** Wählen Sie den lokalen Weg.',
        columns: ['Setup-Weg', 'Nur lokal?', 'Braucht Cloud-Bridge?'],
        rows: [
          { 'Setup-Weg': 'In Home Assistant einbinden (lokaler Controller)', 'Nur lokal?': 'Ja', 'Braucht Cloud-Bridge?': 'Nein' },
          { 'Setup-Weg': 'Matter-über-Thread + lokaler Thread-Border-Router', 'Nur lokal?': 'Ja', 'Braucht Cloud-Bridge?': 'Nein' },
          { 'Setup-Weg': 'Koppeln nur über Hersteller-App', 'Nur lokal?': 'Teilweise', 'Braucht Cloud-Bridge?': 'Manchmal' },
          { 'Setup-Weg': 'Cloud-überbrücktes Ökosystem', 'Nur lokal?': 'Nein', 'Braucht Cloud-Bridge?': 'Ja' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Ist Matter immer lokal?', a: 'Matter ist für lokale Steuerung ausgelegt, aber ob Ihr Setup lokal bleibt, hängt vom Controller und dem Einbinden ab. Geräte in einen lokalen Controller wie Home Assistant zu koppeln hält die Steuerung in Ihrem Netzwerk; sich nur auf eine Hersteller-Cloud-App zu verlassen, kann Funktionen über die Cloud leiten.' },
          { q: 'Brauche ich einen Thread-Border-Router?', a: 'Nur für Thread-basierte Matter-Geräte, die das stromsparende Thread-Mesh nutzen. Ein Thread-Border-Router verbindet sie mit Ihrem IP-Netzwerk und ist in manchen Hubs und Lautsprechern eingebaut. Matter-über-WLAN-Geräte brauchen keinen.' },
          { q: 'Kann ich die Hersteller-App vermeiden?', a: 'Oft ja. Mit Matters Einbinden können Sie ein Gerät direkt in einen lokalen Controller wie Home Assistant koppeln und ohne die Hersteller-App steuern. Die Ersteinrichtung nutzt eventuell die App, doch die laufende Steuerung kann lokal sein.' },
          { q: 'Funktioniert Matter mit Home Assistant?', a: 'Ja. Home Assistant enthält eine Matter-Integration und kann als lokaler Matter-Controller fungieren, Geräte in Ihr lokales Fabric einbinden und ohne Hersteller-Cloud steuern.' },
          { q: 'Was ist Joint Fabric bei Matter?', a: 'Joint Fabric, eingeführt mit Matter 1.6 (Juni 2026), lässt mehrere vom Nutzer autorisierte Controller dasselbe gemeinsame Matter-Netzwerk formal gemeinsam verwalten – sodass Controller verschiedener Anbieter dieselben Geräte verwalten können, sofern jeder von ihnen das unterstützt. Es baut auf Matters bestehender Multi-Admin-Fähigkeit auf, statt sie zu ersetzen.' },
          { q: 'Funktionieren Matter-Automationen ohne Internetverbindung?', a: 'Das hängt davon ab, wo die Automation läuft. Automationen auf einem lokalen Controller wie Home Assistant laufen weiter, wenn sie nur lokale Geräte und Dienste nutzen. Google Home führt geeignete Automationen mit Auslöser lokal aus, wenn sie vor dem Ausfall mit dem Hub synchronisiert wurden.' },
          { q: 'Was ist der Unterschied zwischen Matter über Thread und Matter über WLAN?', a: 'Matter ist die gemeinsame Gerätesprache, Thread und WLAN sind Netze, die sie übertragen. Thread ist ein stromsparendes Mesh, eignet sich für Akkugeräte und braucht einen Border-Router. Matter über WLAN braucht keinen, nutzt aber Ihr WLAN und meist mehr Strom.' },
          { q: 'Gibt es einen quelloffenen Matter-Controller?', a: 'Ja. Home Assistant arbeitet über seinen Matter Server (Apache 2.0) als Matter-Controller, und openHAB bietet ein Matter-Binding. Thread-Geräte brauchen in beiden Fällen einen Thread-Border-Router.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Smart-Home-Protokolle erklärt](/de/smart-home/smart-home-protocols-explained) – Matter, Thread, Zigbee, Z-Wave',
          '[Der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide) – der Local-First-Stack',
          '[Home Assistant: Erste Schritte](/de/smart-home/home-assistant-getting-started) – der lokale Matter-Controller',
          '[Warum ein lokales Smart Home die Cloud schlägt](/de/smart-home/why-local-smart-home-beats-cloud) – warum Internetunabhängigkeit zählt',
          '[Matter 1.6 erklärt: Was ist neu (2026)](/de/smart-home/matter-1-6-explained) – was sich in der neuesten Matter-Version geändert hat',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter & lokale Steuerung: Ein internetunabhängiges Smart Home (2026)',
      description: 'Matter und Thread 2026 für echte lokale Steuerung: Thread-Border-Router, nur-lokales Pairing, Cloud-Bridges vermeiden — Home-Assistant-Setup inklusive.',
      url: 'https://www.promptquorum.com/de/smart-home/matter-local-control-guide',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: 'Lokale Steuerung' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-es.webp',
    title: 'Matter y Control Local: Un Smart Home Independiente de Internet (2026)',
    seoTitle: 'Matter Control Local 2026: Smart Home sin Nube',
    intro:
      'Matter sobre Thread puede ejecutar un smart home genuinamente local mediante un controlador local como Home Assistant, sin necesidad de la nube del fabricante. Esta guía aclara el matiz de si Matter significa local, explica los routers de borde Thread y la vinculación solo-local, muestra cómo evitar puentes en la nube y recorre una configuración local de Matter con Home Assistant.',
    metaDescription:
      'Matter y Thread 2026 para smart home local: Thread border routers, solo emparejamiento local, sin puentes cloud — configuración Home Assistant incluida.',
    twitterDescription:
      'Matter y Thread pueden funcionar totalmente local mediante un controlador como Home Assistant, sin nube del fabricante. Cómo vincular en local y evitar puentes en la nube.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Usuarios que construyen una configuración Matter independiente de internet',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'matter control local sin nube',
      'matter thread local',
      'matter home assistant local',
      'router de borde thread',
      'smart home independiente de internet',
    ],
    leadAnswerBlock:
      '**Matter sobre Thread puede funcionar totalmente en local mediante un controlador local como Home Assistant: vinculas el dispositivo a tu fabric local, sin necesidad de la nube del fabricante.** Un router de borde Thread conecta los dispositivos Thread a tu red; Home Assistant actúa como el controlador local.',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Matter sin la nube?',
        answer:
          'Matter puede funcionar totalmente en local: cuando vinculas un dispositivo Matter a un controlador local como Home Assistant, el control ocurre en tu red sin la nube del fabricante. Los dispositivos Matter basados en Thread necesitan un router de borde Thread. Algunos dispositivos también ofrecen funciones en la nube, pero el control local no las requiere.',
        bullets: [
          'Matter puede funcionar en local vía un controlador local (p. ej. Home Assistant)',
          'Los dispositivos Thread necesitan un router de borde Thread',
          'Vincula los dispositivos a tu fabric local, no a una app del fabricante',
          'Evita los puentes en la nube para mantener el control independiente de internet',
          'Algunos dispositivos añaden funciones en la nube opcionales que puedes omitir',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: '¿Matter significa local?', anchor: 'matter-local' },
      { label: '¿Qué es un controlador Matter?', anchor: 'matter-controller' },
      { label: '¿Funciona Matter sin internet?', anchor: 'offline' },
      { label: 'Routers de borde Thread', anchor: 'border-routers' },
      { label: 'Vinculación solo-local', anchor: 'commissioning' },
      { label: 'Evitar puentes en la nube', anchor: 'avoid-bridges' },
      { label: 'Configuración con Home Assistant', anchor: 'ha-setup' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter sobre Thread funciona totalmente en local mediante un controlador como Home Assistant; un router de borde Thread enlaza los dispositivos Thread y no se necesita la nube del fabricante.' },
      { type: 'plain-terms', content: 'Matter está diseñado para funcionar en local, pero si tu configuración realmente se mantiene fuera de la nube depende de cómo vincules los dispositivos y qué controlador uses. Emparejar un dispositivo Matter a un controlador local como Home Assistant —en lugar de solo a una app del fabricante— mantiene el control en tu propia red.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Matter puede funcionar totalmente en local mediante un controlador local como Home Assistant',
          'Los dispositivos Matter basados en Thread requieren un router de borde Thread en tu red',
          'Vincula los dispositivos a tu fabric local, no solo a una app en la nube del fabricante',
          'Evita los puentes en la nube que enrutan el control por un servidor del fabricante',
          'Home Assistant actúa como controlador Matter local para un control independiente de internet',
          'Algunos dispositivos ofrecen funciones en la nube opcionales que puedes ignorar para el control local',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: '¿Matter significa local?',
        content:
          '**Matter está diseñado para el control local, pero si tu configuración se mantiene local depende del controlador y de cómo vincules los dispositivos.** Emparejar a un controlador local mantiene el control en tu red.',
        items: [
          'El control Matter entre un dispositivo y un controlador local ocurre en tu LAN.',
          'Usar solo una app del fabricante puede enrutar algunas funciones por la nube de ese fabricante.',
          'Para el contexto del protocolo, consulta [protocolos del smart home explicados](/es/smart-home/smart-home-protocols-explained).',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: '¿Qué es un controlador Matter?',
        content:
          '**Un controlador Matter es el hub o la app que añade los dispositivos Matter a tu red y los maneja.** Sin él no puedes controlar un dispositivo Matter desde el móvil ni con automatizaciones.',
        items: [
          'Ejemplos: Home Assistant con su app Matter Server, Apple HomePod y Apple TV, Google Nest Hub, varios modelos de Amazon Echo y los hubs SmartThings.',
          'Entre las opciones de código abierto están Home Assistant (su Matter Server tiene licencia Apache 2.0) y el binding Matter de openHAB.',
          'Un puente Matter no es un controlador: traslada otros dispositivos, por ejemplo Zigbee, a Matter y sigue necesitando un controlador.',
          'Con la función multiadministrador de Matter, varios controladores pueden compartir un dispositivo.',
        ],
      },
      offline: {
        id: 'offline',
        title: '¿Funciona Matter sin internet?',
        content:
          '**Para el control local, sí: un dispositivo vinculado a un controlador local se puede manejar sin internet mientras tu red doméstica siga activa.** El acceso remoto y las funciones en la nube dejan de funcionar.',
        items: [
          'Funciona: el control directo desde un controlador local como Home Assistant y sus automatizaciones que no llaman a servicios en la nube.',
          'Google Home: si el hub está en la red doméstica pero sin conexión con la nube, los dispositivos Matter se pueden seguir controlando y las automatizaciones con activador aptas y ya sincronizadas siguen ejecutándose.',
          'En ese estado, Google Home no puede añadir dispositivos, crear automatizaciones ni ofrecer control remoto.',
          'Suele requerir internet: acceso desde fuera de casa, asistentes de voz en la nube, actualizaciones de firmware y funciones en la nube del fabricante.',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Routers de borde Thread',
        content:
          '**Los dispositivos Matter basados en Thread necesitan un router de borde Thread para puentear la malla Thread a tu red IP.** Muchos hubs y algunos altavoces incluyen uno.',
        items: [
          'Un router de borde conecta los dispositivos Thread de bajo consumo a tu LAN.',
          'Los dispositivos Matter-sobre-Wi-Fi no necesitan Thread, pero Thread encaja con los dispositivos a batería.',
          'Comprueba que tu controlador o un dispositivo compatible proporcione un router de borde.',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: 'Vinculación solo-local',
        content:
          '**Vincula los dispositivos Matter directamente a tu controlador local para que el control se quede en tu red.** La función multi-admin de Matter permite que un dispositivo se una a más de un fabric, y Joint Fabric de Matter 1.6 (publicado en junio de 2026) formaliza esto al permitir que varios controladores autorizados por el usuario administren juntos la misma red compartida — consulta [Matter 1.6 explicado](/es/smart-home/matter-1-6-explained) para conocer el cambio completo de la especificación. La app Matter Server de Home Assistant indica compatibilidad con Matter 1.6.1 desde la versión 9.3.0. Eso por sí solo no significa que Joint Fabric o la vinculación por NFC funcionen con tus dispositivos y tu ecosistema, y PromptQuorum no ha probado ninguna de las dos.',
        numberedItems: [
          'Añade la integración Matter en tu controlador local (p. ej. Home Assistant).',
          'Escanea el código QR/de emparejamiento Matter del dispositivo desde el controlador — o usa el emparejamiento por NFC si el dispositivo y tu controlador admiten la vinculación NFC de Matter 1.6.',
          'Vincúlalo a tu fabric local en tu red.',
          'Verifica que el control funciona con la app del fabricante cerrada.',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: 'Evitar puentes en la nube',
        content:
          '**Evita los puentes en la nube que retransmiten el control del dispositivo por un servidor del fabricante, lo que anula el funcionamiento local.** Prefiere la vinculación local directa y los controladores locales.',
        items: [
          'Una app del fabricante puede enviar algunas funciones por su nube: usa un controlador local para lo que deba funcionar sin internet.',
          'Mantén el router de borde Thread y el controlador en tu propia red.',
          'Prueba que el control sobreviva a una caída de internet para confirmar que es local.',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'Configuración con Home Assistant',
        content:
          '**Home Assistant actúa como controlador Matter local, así que vinculas los dispositivos a él y los controlas sin la nube del fabricante.** Es un camino directo hacia un Matter independiente de internet.',
        items: [
          'Usa la integración Matter de Home Assistant como tu controlador — consulta [Home Assistant: primeros pasos](/es/smart-home/home-assistant-getting-started).',
          'Empareja un router de borde Thread para que los dispositivos Thread se unan a tu red.',
          'Para la imagen local completa, consulta [la guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide).',
          'La documentación de Home Assistant pide la app Matter Server (compatible con Home Assistant OS), un móvil con Bluetooth y la app Companion para añadir dispositivos nuevos, e IPv6 activado en tu red (no hace falta conexión a internet por IPv6). Mantén controlador, router de borde y dispositivos Wi-Fi en la misma red o VLAN.',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: 'Caminos de configuración comparados',
        content:
          '**La vinculación local a un controlador local es independiente de internet; el emparejamiento solo a la nube del fabricante no lo es.** Elige el camino local.',
        columns: ['Camino de configuración', '¿Solo local?', '¿Necesita puente en la nube?'],
        rows: [
          { 'Camino de configuración': 'Vincular a Home Assistant (controlador local)', '¿Solo local?': 'Sí', '¿Necesita puente en la nube?': 'No' },
          { 'Camino de configuración': 'Matter-sobre-Thread + router de borde Thread local', '¿Solo local?': 'Sí', '¿Necesita puente en la nube?': 'No' },
          { 'Camino de configuración': 'Emparejamiento solo con app del fabricante', '¿Solo local?': 'Parcial', '¿Necesita puente en la nube?': 'A veces' },
          { 'Camino de configuración': 'Ecosistema puenteado por la nube', '¿Solo local?': 'No', '¿Necesita puente en la nube?': 'Sí' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Matter es siempre local?', a: 'Matter está diseñado para el control local, pero si tu configuración se mantiene local depende del controlador y la vinculación. Emparejar los dispositivos a un controlador local como Home Assistant mantiene el control en tu red; depender solo de una app en la nube del fabricante puede enrutar funciones por la nube.' },
          { q: '¿Necesito un router de borde Thread?', a: 'Solo para los dispositivos Matter basados en Thread, que usan la malla Thread de bajo consumo. Un router de borde Thread los puentea a tu red IP y viene integrado en algunos hubs y altavoces. Los dispositivos Matter-sobre-Wi-Fi no necesitan uno.' },
          { q: '¿Puedo evitar la app del fabricante?', a: 'A menudo, sí. Con la vinculación de Matter puedes emparejar un dispositivo directamente a un controlador local como Home Assistant y controlarlo sin la app del fabricante. La configuración inicial puede usar la app, pero el control continuo puede ser local.' },
          { q: '¿Funciona Matter con Home Assistant?', a: 'Sí. Home Assistant incluye una integración Matter y puede actuar como controlador Matter local, vinculando los dispositivos a tu fabric local y controlándolos sin la nube del fabricante.' },
          { q: '¿Qué es Joint Fabric en Matter?', a: 'Joint Fabric, añadido en Matter 1.6 (junio de 2026), permite que varios controladores autorizados por el usuario administren formalmente la misma red Matter compartida — de modo que controladores de distintos fabricantes pueden gestionar los mismos dispositivos si cada uno lo admite. Se apoya en la función multi-admin existente de Matter en lugar de reemplazarla.' },
          { q: '¿Funcionan las automatizaciones de Matter sin conexión a internet?', a: 'Depende de dónde se ejecute la automatización. Las de un controlador local como Home Assistant siguen funcionando si solo usan dispositivos y servicios locales. Google Home ejecuta en local las automatizaciones con activador aptas si se sincronizaron con el hub antes del corte.' },
          { q: '¿En qué se diferencian Matter sobre Thread y Matter sobre Wi-Fi?', a: 'Matter es el lenguaje común de los dispositivos; Thread y Wi-Fi son redes que lo transportan. Thread es una malla de bajo consumo, adecuada para dispositivos a batería, y necesita un router de borde. Matter sobre Wi-Fi no lo necesita, pero usa tu Wi-Fi y suele consumir más.' },
          { q: '¿Hay un controlador Matter de código abierto?', a: 'Sí. Home Assistant actúa como controlador Matter mediante su Matter Server (Apache 2.0) y openHAB ofrece un binding Matter. Los dispositivos Thread siguen necesitando un router de borde Thread en ambos casos.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Protocolos del smart home explicados](/es/smart-home/smart-home-protocols-explained) — Matter, Thread, Zigbee, Z-Wave',
          '[La guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide) — el stack local-first',
          '[Home Assistant: primeros pasos](/es/smart-home/home-assistant-getting-started) — el controlador Matter local',
          '[Por qué un smart home local supera a la nube](/es/smart-home/why-local-smart-home-beats-cloud) — por qué importa la independencia de internet',
          '[Matter 1.6 explicado: qué hay de nuevo (2026)](/es/smart-home/matter-1-6-explained) — qué cambió en la última versión de Matter',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter y Control Local: Un Smart Home Independiente de Internet (2026)',
      description: 'Matter y Thread 2026 para smart home local: Thread border routers, solo emparejamiento local, sin puentes cloud — configuración Home Assistant incluida.',
      url: 'https://www.promptquorum.com/es/smart-home/matter-local-control-guide',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: 'Control local' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-ko.webp',
    title: 'Matter와 로컬 제어: 인터넷 독립 스마트홈 구축 가이드 (2026)',
    seoTitle: 'Matter 로컬 제어 2026: 클라우드 없는 스마트홈',
    intro:
      'Matter over Thread는 Home Assistant와 같은 로컬 컨트롤러를 통해 진정한 로컬 스마트홈을 구동할 수 있습니다. 제조사 클라우드는 필요하지 않습니다. 이 가이드는 Matter가 로컬을 의미하는지에 대한 미묘한 차이를 명확히 정리하고, Thread 보더 라우터와 로컬 전용 커미셔닝을 설명하며, 클라우드 브리지를 피하는 방법과 Home Assistant를 활용한 로컬 Matter 설정 절차를 단계별로 안내합니다.',
    metaDescription:
      'Matter+Thread 로컬 스마트홈 제어 2026: Thread 보더 라우터 설정, 로컬 전용 커미셔닝, 클라우드 브리지 회피 방법, Home Assistant 설정 포함.',
    twitterDescription:
      'Matter와 Thread는 Home Assistant 같은 컨트롤러를 통해 완전히 로컬로 작동합니다. 제조사 클라우드 불필요. 로컬 커미셔닝 방법과 클라우드 브리지 회피법을 안내합니다.',
    readTime: '8분 분량',
    educationalLevel: 'Intermediate',
    audience: '인터넷 독립 Matter 구성을 구축하는 사용자',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'matter 로컬 제어 클라우드 없음',
      'matter thread 로컬',
      'matter home assistant 로컬',
      'thread 보더 라우터',
      '인터넷 독립 스마트홈',
    ],
    leadAnswerBlock:
      '**Matter over Thread는 Home Assistant와 같은 로컬 컨트롤러를 통해 완전히 로컬로 작동할 수 있습니다. 기기를 로컬 패브릭에 커미셔닝하면 제조사 클라우드가 필요하지 않습니다.** Thread 보더 라우터가 Thread 기기를 네트워크에 연결하고, Home Assistant가 로컬 컨트롤러 역할을 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Matter는 클라우드 없이 작동합니까?',
        answer:
          'Matter는 완전히 로컬로 작동할 수 있습니다. Matter 기기를 Home Assistant와 같은 로컬 컨트롤러에 커미셔닝하면 제조사 클라우드 없이 네트워크 내에서 제어가 이루어집니다. Thread 기반 Matter 기기는 Thread 보더 라우터가 필요합니다. 일부 기기는 클라우드 기능도 제공하지만, 로컬 제어에는 필요하지 않습니다.',
        bullets: [
          'Matter는 로컬 컨트롤러(예: Home Assistant)를 통해 로컬로 작동 가능합니다',
          'Thread 기기에는 Thread 보더 라우터가 필요합니다',
          '기기를 제조사 앱이 아닌 로컬 패브릭에 커미셔닝하십시오',
          '클라우드 브리지를 피해 제어를 인터넷 독립 상태로 유지하십시오',
          '일부 기기는 건너뛸 수 있는 선택적 클라우드 기능을 추가합니다',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: 'Matter는 로컬을 의미합니까?', anchor: 'matter-local' },
      { label: 'Matter 컨트롤러란 무엇입니까?', anchor: 'matter-controller' },
      { label: 'Matter는 인터넷 없이도 작동합니까?', anchor: 'offline' },
      { label: 'Thread 보더 라우터', anchor: 'border-routers' },
      { label: '로컬 전용 커미셔닝', anchor: 'commissioning' },
      { label: '클라우드 브리지 회피', anchor: 'avoid-bridges' },
      { label: 'Home Assistant 설정', anchor: 'ha-setup' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter over Thread는 Home Assistant와 같은 컨트롤러를 통해 완전히 로컬로 작동합니다. Thread 보더 라우터가 Thread 기기를 연결하며 제조사 클라우드는 필요하지 않습니다.' },
      { type: 'plain-terms', content: 'Matter는 로컬 작동을 위해 설계되었지만, 설정이 실제로 클라우드를 사용하지 않는지 여부는 기기를 어떻게 커미셔닝하고 어떤 컨트롤러를 사용하는지에 따라 달라집니다. Matter 기기를 제조사 앱만이 아닌 Home Assistant와 같은 로컬 컨트롤러에 페어링하면 제어가 자신의 네트워크 내에 유지됩니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          'Matter는 Home Assistant와 같은 로컬 컨트롤러를 통해 완전히 로컬로 작동할 수 있습니다',
          'Thread 기반 Matter 기기는 네트워크에 Thread 보더 라우터가 필요합니다',
          '기기를 제조사 클라우드 앱만이 아닌 로컬 패브릭에 커미셔닝하십시오',
          '제어를 제조사 서버를 통해 라우팅하는 클라우드 브리지를 피하십시오',
          'Home Assistant는 인터넷 독립 제어를 위한 로컬 Matter 컨트롤러 역할을 합니다',
          '일부 기기는 로컬 제어에서 무시할 수 있는 선택적 클라우드 기능을 제공합니다',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'Matter는 로컬을 의미합니까?',
        content:
          '**Matter는 로컬 제어를 위해 설계되었지만, 설정이 로컬로 유지되는지 여부는 컨트롤러와 기기 커미셔닝 방식에 따라 달라집니다.** 로컬 컨트롤러에 페어링하면 제어가 네트워크 내에 유지됩니다.',
        items: [
          '기기와 로컬 컨트롤러 간의 Matter 제어는 LAN에서 이루어집니다.',
          '제조사 앱만 사용하면 일부 기능이 해당 제조사의 클라우드를 통해 라우팅될 수 있습니다.',
          '프로토콜 배경은 [스마트홈 프로토콜 설명](/ko/smart-home/smart-home-protocols-explained)을 참조하십시오.',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: 'Matter 컨트롤러란 무엇입니까?',
        content:
          '**Matter 컨트롤러는 Matter 기기를 네트워크에 추가하고 조작하는 허브 또는 앱입니다.** 컨트롤러가 없으면 스마트폰이나 자동화로 Matter 기기를 제어할 수 없습니다.',
        items: [
          '예: Matter Server 앱을 사용하는 Home Assistant, Apple HomePod와 Apple TV, Google Nest Hub, 일부 Amazon Echo 모델, SmartThings 허브.',
          '오픈 소스 선택지로는 Home Assistant(Matter Server는 Apache 2.0 라이선스)와 openHAB의 Matter 바인딩이 있습니다.',
          'Matter 브리지는 컨트롤러가 아닙니다. Zigbee 기기 등을 Matter로 연결할 뿐이며 별도의 컨트롤러가 필요합니다.',
          'Matter의 멀티 어드민 기능을 사용하면 여러 컨트롤러가 한 기기를 공유할 수 있습니다.',
        ],
      },
      offline: {
        id: 'offline',
        title: 'Matter는 인터넷 없이도 작동합니까?',
        content:
          '**로컬 제어는 작동합니다. 로컬 컨트롤러에 연결된 기기는 가정 네트워크가 유지되는 한 인터넷이 끊겨도 조작할 수 있습니다.** 원격 접속과 클라우드 기능은 중단됩니다.',
        items: [
          '작동: Home Assistant 같은 로컬 컨트롤러의 직접 제어와 클라우드 서비스를 호출하지 않는 자동화.',
          'Google Home: 허브가 가정 네트워크에 있지만 클라우드와 끊긴 경우 Matter 기기를 계속 제어할 수 있고, 조건에 맞으며 이미 동기화된 트리거 방식 자동화는 계속 실행됩니다.',
          '같은 상태에서 Google Home은 기기 추가, 자동화 생성, 원격 제어를 할 수 없습니다.',
          '보통 인터넷이 필요한 것: 외부에서의 접속, 클라우드 음성 비서, 펌웨어 업데이트, 제조사 클라우드 기능.',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Thread 보더 라우터',
        content:
          '**Thread 기반 Matter 기기는 Thread 메시를 IP 네트워크에 브리징하는 Thread 보더 라우터가 필요합니다.** 많은 허브와 일부 스피커에 내장되어 있습니다.',
        items: [
          '보더 라우터는 저전력 Thread 기기를 LAN에 연결합니다.',
          'Matter-over-Wi-Fi 기기에는 Thread가 필요 없지만, Thread는 배터리 기기에 적합합니다.',
          '컨트롤러 또는 호환 기기가 보더 라우터를 제공하는지 확인하십시오.',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: '로컬 전용 커미셔닝',
        content:
          '**제어가 네트워크 내에 유지되도록 Matter 기기를 로컬 컨트롤러에 직접 커미셔닝하십시오.** Matter의 멀티-어드민 기능을 통해 기기가 여러 패브릭에 참여할 수 있습니다. Matter 1.6(2026년 6월 출시)의 Joint Fabric은 이를 공식화하여, 사용자가 승인한 여러 컨트롤러가 동일한 공유 네트워크를 함께 관리할 수 있게 합니다. 사양 변경의 전체 내용은 [Matter 1.6 해설](/ko/smart-home/matter-1-6-explained)을 참조하십시오. Home Assistant의 Matter Server 앱은 버전 9.3.0부터 Matter 1.6.1 지원을 명시합니다. 다만 이것만으로 Joint Fabric이나 NFC 커미셔닝이 사용 중인 기기와 생태계에서 작동한다고 볼 수는 없으며, PromptQuorum은 두 기능을 테스트하지 않았습니다.',
        numberedItems: [
          '로컬 컨트롤러(예: Home Assistant)에 Matter 통합을 추가하십시오.',
          '컨트롤러에서 기기의 Matter QR/페어링 코드를 스캔하십시오. 기기와 컨트롤러가 모두 Matter 1.6의 NFC 기반 커미셔닝을 지원하면 NFC 탭 페어링도 사용할 수 있습니다.',
          '네트워크의 로컬 패브릭에 커미셔닝하십시오.',
          '제조사 앱을 닫은 상태에서 제어가 작동하는지 확인하십시오.',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: '클라우드 브리지 회피',
        content:
          '**기기 제어를 제조사 서버를 통해 중계하는 클라우드 브리지는 로컬 작동을 무력화하므로 피하십시오.** 직접 로컬 커미셔닝과 로컬 컨트롤러를 선호하십시오.',
        items: [
          '제조사 앱은 일부 기능을 제조사 클라우드를 통해 처리할 수 있습니다. 오프라인에서도 작동해야 하는 제어에는 로컬 컨트롤러를 사용하십시오.',
          'Thread 보더 라우터와 컨트롤러를 자신의 네트워크에 유지하십시오.',
          '인터넷 중단 시에도 제어가 유지되는지 테스트하여 로컬 여부를 확인하십시오.',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'Home Assistant 설정',
        content:
          '**Home Assistant는 로컬 Matter 컨트롤러 역할을 하므로 기기를 커미셔닝하고 제조사 클라우드 없이 제어합니다.** 이는 인터넷 독립 Matter로 가는 직접적인 경로입니다.',
        items: [
          'Home Assistant Matter 통합을 컨트롤러로 사용하십시오. [Home Assistant 시작 가이드](/ko/smart-home/home-assistant-getting-started)를 참조하십시오.',
          'Thread 보더 라우터를 페어링하여 Thread 기기가 네트워크에 참여하도록 하십시오.',
          '전체 로컬 그림은 [로컬 스마트홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide)를 참조하십시오.',
          'Home Assistant 문서는 Matter Server 앱(Home Assistant OS에서 지원), 새 기기를 추가할 Bluetooth 지원 스마트폰과 Companion 앱, 네트워크의 IPv6 활성화(IPv6 인터넷 연결은 불필요)를 요구합니다. 컨트롤러, 보더 라우터, Wi-Fi 기기는 같은 네트워크 또는 VLAN에 두십시오.',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: '설정 경로 비교',
        content:
          '**로컬 컨트롤러에 로컬 커미셔닝하는 방식은 인터넷 독립적입니다. 제조사 클라우드 전용 페어링은 그렇지 않습니다.** 로컬 경로를 선택하십시오.',
        columns: ['설정 경로', '로컬 전용?', '클라우드 브리지 필요?'],
        rows: [
          { '설정 경로': 'Home Assistant에 커미셔닝(로컬 컨트롤러)', '로컬 전용?': '예', '클라우드 브리지 필요?': '아니오' },
          { '설정 경로': 'Matter-over-Thread + 로컬 Thread 보더 라우터', '로컬 전용?': '예', '클라우드 브리지 필요?': '아니오' },
          { '설정 경로': '제조사 앱 전용 페어링', '로컬 전용?': '부분', '클라우드 브리지 필요?': '경우에 따라' },
          { '설정 경로': '클라우드 브리지 에코시스템', '로컬 전용?': '아니오', '클라우드 브리지 필요?': '예' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Matter는 항상 로컬입니까?', a: 'Matter는 로컬 제어를 위해 설계되었지만, 설정이 로컬로 유지되는지 여부는 컨트롤러와 커미셔닝에 따라 달라집니다. Home Assistant와 같은 로컬 컨트롤러에 기기를 페어링하면 제어가 네트워크 내에 유지됩니다. 제조사 클라우드 앱에만 의존하면 기능이 클라우드를 통해 라우팅될 수 있습니다.' },
          { q: 'Thread 보더 라우터가 필요합니까?', a: '저전력 Thread 메시를 사용하는 Thread 기반 Matter 기기에만 필요합니다. Thread 보더 라우터는 해당 기기를 IP 네트워크에 브리징하며, 일부 허브와 스피커에 내장되어 있습니다. Matter-over-Wi-Fi 기기에는 필요하지 않습니다.' },
          { q: '제조사 앱을 피할 수 있습니까?', a: '대체로 가능합니다. Matter 커미셔닝을 통해 Home Assistant와 같은 로컬 컨트롤러에 기기를 직접 페어링하고 제조사 앱 없이 제어할 수 있습니다. 초기 설정에서 앱을 사용할 수도 있지만, 일상적인 제어는 로컬로 할 수 있습니다.' },
          { q: 'Matter는 Home Assistant에서 작동합니까?', a: '예. Home Assistant는 Matter 통합을 포함하며 로컬 Matter 컨트롤러 역할을 할 수 있습니다. 기기를 로컬 패브릭에 커미셔닝하고 제조사 클라우드 없이 제어합니다.' },
          { q: 'Matter의 Joint Fabric이란 무엇입니까?', a: 'Joint Fabric은 Matter 1.6(2026년 6월 출시)에서 추가된 기능으로, 사용자가 승인한 여러 컨트롤러가 동일한 공유 Matter 네트워크를 공식적으로 함께 관리할 수 있게 합니다. 따라서 각 컨트롤러가 이를 지원한다면 제조사가 다른 컨트롤러들이 같은 기기를 관리할 수 있습니다. 기존 멀티-어드민 기능을 대체하는 것이 아니라 그 위에 구축된 기능입니다.' },
          { q: '인터넷 연결 없이도 Matter 자동화가 작동합니까?', a: '자동화가 어디에서 실행되는지에 따라 다릅니다. Home Assistant 같은 로컬 컨트롤러의 자동화는 로컬 기기와 서비스만 사용하면 계속 실행됩니다. Google Home은 연결이 끊기기 전에 허브에 동기화된, 조건에 맞는 트리거 방식 자동화를 로컬에서 실행합니다.' },
          { q: 'Matter over Thread와 Matter over Wi-Fi의 차이는 무엇입니까?', a: 'Matter는 기기의 공통 언어이고 Thread와 Wi-Fi는 이를 전달하는 네트워크입니다. Thread는 저전력 메시 네트워크로 배터리 기기에 적합하며 보더 라우터가 필요합니다. Matter over Wi-Fi는 보더 라우터가 필요 없지만 Wi-Fi를 사용하고 대체로 전력을 더 씁니다.' },
          { q: '오픈 소스 Matter 컨트롤러가 있습니까?', a: '있습니다. Home Assistant는 Matter Server(Apache 2.0)를 통해 Matter 컨트롤러로 작동하고, openHAB은 Matter 바인딩을 제공합니다. 두 경우 모두 Thread 기기에는 Thread 보더 라우터가 필요합니다.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[스마트홈 프로토콜 설명](/ko/smart-home/smart-home-protocols-explained) — Matter, Thread, Zigbee, Z-Wave',
          '[로컬 스마트홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide) — 로컬 우선 구성',
          '[Home Assistant 시작 가이드](/ko/smart-home/home-assistant-getting-started) — 로컬 Matter 컨트롤러',
          '[로컬 스마트홈이 클라우드보다 나은 이유](/ko/smart-home/why-local-smart-home-beats-cloud) — 인터넷 독립의 중요성',
          '[Matter 1.6 해설: 무엇이 새로운가 (2026년)](/ko/smart-home/matter-1-6-explained) — 최신 Matter 버전에서 달라진 점',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter와 로컬 제어: 인터넷 독립 스마트홈 구축 가이드 (2026)',
      description: 'Matter+Thread 로컬 스마트홈 제어 2026: Thread 보더 라우터 설정, 로컬 전용 커미셔닝, 클라우드 브리지 회피 방법, Home Assistant 설정 포함.',
      url: 'https://www.promptquorum.com/ko/smart-home/matter-local-control-guide',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: '로컬 제어' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-fr.webp',
    title: 'Matter et Contrôle Local : Une Maison Connectée Indépendante d\'Internet (2026)',
    seoTitle: 'Matter Contrôle Local 2026 : Maison Connectée sans Cloud',
    intro:
      'Matter sur Thread peut faire tourner une maison connectée véritablement locale via un contrôleur local comme Home Assistant — sans cloud du fabricant. Ce guide clarifie la nuance de savoir si Matter signifie local, explique les routeurs de bordure Thread et l\'appairage uniquement local, montre comment éviter les ponts cloud et détaille une configuration Matter locale avec Home Assistant.',
    metaDescription:
      'Matter + Thread pour contrôle local 2026 : Thread border routers, appairage local seul, éviter les ponts cloud — configuration Home Assistant incluse.',
    twitterDescription:
      'Matter et Thread peuvent tourner entièrement en local via un contrôleur comme Home Assistant — sans cloud du fabricant. Comment appairer en local et éviter les ponts cloud.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs construisant une configuration Matter indépendante d\'internet',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'automatisations matter sans internet',
      'matter home assistant',
      'contrôleur matter',
      'matter contrôle local sans cloud',
      'matter thread local',
      'matter home assistant local',
      'routeur de bordure thread',
      'maison connectée indépendante d\'internet',
    ],
    leadAnswerBlock:
      '**Matter sur Thread peut tourner entièrement en local via un contrôleur local tel que Home Assistant — vous appairez l\'appareil à votre fabric local, sans cloud du fabricant.** Un routeur de bordure Thread connecte les appareils Thread à votre réseau ; Home Assistant agit comme contrôleur local.',
    quickAnswerTop: {
      fr: {
        question: 'Matter fonctionne-t-il sans le cloud ?',
        answer:
          'Matter peut fonctionner entièrement en local : lorsque vous appairez un appareil Matter à un contrôleur local comme Home Assistant, le contrôle se fait sur votre réseau sans cloud du fabricant. Les appareils Matter basés sur Thread ont besoin d\'un routeur de bordure Thread. Certains appareils offrent aussi des fonctions cloud, mais le contrôle local ne les nécessite pas.',
        bullets: [
          'Matter peut tourner en local via un contrôleur local (ex. Home Assistant)',
          'Les appareils Thread ont besoin d\'un routeur de bordure Thread',
          'Appairez les appareils à votre fabric local, pas à une app du fabricant',
          'Évitez les ponts cloud pour garder le contrôle indépendant d\'internet',
          'Certains appareils ajoutent des fonctions cloud optionnelles que vous pouvez ignorer',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Matter signifie-t-il local ?', anchor: 'matter-local' },
      { label: 'Qu’est-ce qu’un contrôleur Matter ?', anchor: 'matter-controller' },
      { label: 'Matter fonctionne-t-il sans internet ?', anchor: 'offline' },
      { label: 'Routeurs de bordure Thread', anchor: 'border-routers' },
      { label: 'Appairage uniquement local', anchor: 'commissioning' },
      { label: 'Éviter les ponts cloud', anchor: 'avoid-bridges' },
      { label: 'Configuration avec Home Assistant', anchor: 'ha-setup' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter sur Thread tourne entièrement en local via un contrôleur comme Home Assistant ; un routeur de bordure Thread relie les appareils Thread, et aucun cloud du fabricant n\'est nécessaire.' },
      { type: 'plain-terms', content: 'Matter est conçu pour fonctionner en local, mais le fait que votre configuration reste réellement hors du cloud dépend de la façon dont vous appairez les appareils et du contrôleur utilisé. Appairer un appareil Matter à un contrôleur local comme Home Assistant — plutôt qu\'à une seule app du fabricant — garde le contrôle sur votre propre réseau.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Matter peut tourner entièrement en local via un contrôleur local tel que Home Assistant',
          'Les appareils Matter basés sur Thread nécessitent un routeur de bordure Thread sur votre réseau',
          'Appairez les appareils à votre fabric local, pas seulement à une app cloud du fabricant',
          'Évitez les ponts cloud qui acheminent le contrôle via un serveur du fabricant',
          'Home Assistant agit comme contrôleur Matter local pour un contrôle indépendant d\'internet',
          'Certains appareils offrent des fonctions cloud optionnelles que vous pouvez ignorer pour le contrôle local',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'Matter signifie-t-il local ?',
        content:
          '**Matter est conçu pour le contrôle local, mais le fait que votre configuration reste locale dépend du contrôleur et de la façon dont vous appairez les appareils.** Appairer à un contrôleur local garde le contrôle sur votre réseau.',
        items: [
          'Le contrôle Matter entre un appareil et un contrôleur local se fait sur votre LAN.',
          'N\'utiliser qu\'une app du fabricant peut acheminer certaines fonctions via le cloud de ce fabricant.',
          'Pour le contexte du protocole, voir [les protocoles de la maison connectée expliqués](/fr/smart-home/smart-home-protocols-explained).',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: 'Qu’est-ce qu’un contrôleur Matter ?',
        content:
          '**Un contrôleur Matter est le hub ou l’application qui ajoute les appareils Matter à votre réseau et les pilote.** Sans lui, impossible de commander un appareil Matter depuis votre téléphone ou par des automatisations.',
        items: [
          'Exemples : Home Assistant avec son application Matter Server, Apple HomePod et Apple TV, Google Nest Hub, plusieurs modèles Amazon Echo et les hubs SmartThings.',
          'Parmi les solutions open source : Home Assistant (son Matter Server est sous licence Apache 2.0) et le binding Matter d’openHAB.',
          'Un pont Matter n’est pas un contrôleur : il relaie vers Matter d’autres appareils, par exemple Zigbee, et a toujours besoin d’un contrôleur.',
          'La fonction multi-administrateur de Matter permet à plusieurs contrôleurs de partager un appareil.',
        ],
      },
      offline: {
        id: 'offline',
        title: 'Matter fonctionne-t-il sans internet ?',
        content:
          '**Pour le contrôle local, oui : un appareil appairé à un contrôleur local reste pilotable sans internet tant que votre réseau domestique fonctionne.** L’accès à distance et les fonctions cloud s’arrêtent.',
        items: [
          'Fonctionne : le pilotage direct depuis un contrôleur local comme Home Assistant et ses automatisations qui n’appellent aucun service cloud.',
          'Google Home : si le hub est sur le réseau domestique mais coupé du cloud, les appareils Matter restent pilotables et les automatisations à déclencheur éligibles, déjà synchronisées, continuent de s’exécuter.',
          'Dans ce même état, Google Home ne permet ni d’ajouter des appareils, ni de créer des automatisations, ni de piloter à distance.',
          'Nécessitent en général internet : l’accès hors du domicile, les assistants vocaux cloud, les mises à jour de firmware et les fonctions cloud des fabricants.',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Routeurs de bordure Thread',
        content:
          '**Les appareils Matter basés sur Thread ont besoin d\'un routeur de bordure Thread pour relier le maillage Thread à votre réseau IP.** De nombreux hubs et certaines enceintes en intègrent un.',
        items: [
          'Un routeur de bordure connecte les appareils Thread basse consommation à votre LAN.',
          'Les appareils Matter-sur-Wi-Fi n\'ont pas besoin de Thread, mais Thread convient aux appareils sur batterie.',
          'Vérifiez que votre contrôleur ou un appareil compatible fournit un routeur de bordure.',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: 'Appairage uniquement local',
        content:
          '**Appairez les appareils Matter directement à votre contrôleur local pour que le contrôle reste sur votre réseau.** La fonction multi-admin de Matter permet à un appareil de rejoindre plus d\'un fabric, et Joint Fabric, introduit avec Matter 1.6 (juin 2026), formalise cela en permettant à plusieurs contrôleurs autorisés par l\'utilisateur de co-administrer le même réseau partagé — voir [Matter 1.6 expliqué](/fr/smart-home/matter-1-6-explained) pour le détail de cette évolution de la spécification. L’application Matter Server de Home Assistant annonce la prise en charge de Matter 1.6.1 depuis la version 9.3.0. Cela ne signifie pas à lui seul que Joint Fabric ou l’appairage NFC fonctionnent avec vos appareils et votre écosystème, et PromptQuorum n’a testé ni l’un ni l’autre.',
        numberedItems: [
          'Ajoutez l\'intégration Matter dans votre contrôleur local (ex. Home Assistant).',
          'Scannez le code QR/d\'appairage Matter de l\'appareil depuis le contrôleur — ou utilisez l\'appairage NFC si l\'appareil et votre contrôleur prennent en charge la mise en service NFC de Matter 1.6.',
          'Appairez-le à votre fabric local sur votre réseau.',
          'Vérifiez que le contrôle fonctionne avec l\'app du fabricant fermée.',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: 'Éviter les ponts cloud',
        content:
          '**Évitez les ponts cloud qui relaient le contrôle de l\'appareil via un serveur du fabricant, ce qui annule le fonctionnement local.** Préférez l\'appairage local direct et les contrôleurs locaux.',
        items: [
          'Une app de fabricant peut faire passer certaines fonctions par son cloud : pour ce qui doit fonctionner hors ligne, utilisez un contrôleur local.',
          'Gardez le routeur de bordure Thread et le contrôleur sur votre propre réseau.',
          'Testez que le contrôle survit à une coupure internet pour confirmer qu\'il est local.',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'Configuration avec Home Assistant',
        content:
          '**Home Assistant agit comme contrôleur Matter local, vous appairez donc les appareils à lui et les contrôlez sans cloud du fabricant.** C\'est une voie directe vers un Matter indépendant d\'internet.',
        items: [
          'Utilisez l\'intégration Matter de Home Assistant comme contrôleur — voir [Home Assistant : premiers pas](/fr/smart-home/home-assistant-getting-started).',
          'Appairez un routeur de bordure Thread pour que les appareils Thread rejoignent votre réseau.',
          'Pour la vue d\'ensemble locale, voir [le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide).',
          'La documentation de Home Assistant demande l’application Matter Server (prise en charge sur Home Assistant OS), un téléphone avec Bluetooth et l’application Companion pour ajouter de nouveaux appareils, ainsi qu’IPv6 activé sur le réseau (aucune connexion internet IPv6 nécessaire). Gardez contrôleur, routeur de bordure et appareils Wi-Fi sur le même réseau ou VLAN.',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: 'Voies de configuration comparées',
        content:
          '**L\'appairage local à un contrôleur local est indépendant d\'internet ; l\'appairage uniquement au cloud du fabricant ne l\'est pas.** Choisissez la voie locale.',
        columns: ['Voie de configuration', 'Uniquement local ?', 'Besoin d\'un pont cloud ?'],
        rows: [
          { 'Voie de configuration': 'Appairer à Home Assistant (contrôleur local)', 'Uniquement local ?': 'Oui', 'Besoin d\'un pont cloud ?': 'Non' },
          { 'Voie de configuration': 'Matter-sur-Thread + routeur de bordure Thread local', 'Uniquement local ?': 'Oui', 'Besoin d\'un pont cloud ?': 'Non' },
          { 'Voie de configuration': 'Appairage uniquement via app du fabricant', 'Uniquement local ?': 'Partiel', 'Besoin d\'un pont cloud ?': 'Parfois' },
          { 'Voie de configuration': 'Écosystème relié par le cloud', 'Uniquement local ?': 'Non', 'Besoin d\'un pont cloud ?': 'Oui' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Matter est-il toujours local ?', a: 'Matter est conçu pour le contrôle local, mais le fait que votre configuration reste locale dépend du contrôleur et de l\'appairage. Appairer les appareils à un contrôleur local comme Home Assistant garde le contrôle sur votre réseau ; ne compter que sur une app cloud du fabricant peut acheminer des fonctions via le cloud.' },
          { q: 'Ai-je besoin d\'un routeur de bordure Thread ?', a: 'Seulement pour les appareils Matter basés sur Thread, qui utilisent le maillage Thread basse consommation. Un routeur de bordure Thread les relie à votre réseau IP et est intégré à certains hubs et enceintes. Les appareils Matter-sur-Wi-Fi n\'en ont pas besoin.' },
          { q: 'Puis-je éviter l\'app du fabricant ?', a: 'Souvent, oui. Avec l\'appairage de Matter, vous pouvez appairer un appareil directement à un contrôleur local comme Home Assistant et le contrôler sans l\'app du fabricant. La configuration initiale peut utiliser l\'app, mais le contrôle continu peut être local.' },
          { q: 'Matter fonctionne-t-il avec Home Assistant ?', a: 'Oui. Home Assistant inclut une intégration Matter et peut agir comme contrôleur Matter local, appairant les appareils à votre fabric local et les contrôlant sans cloud du fabricant.' },
          { q: 'Qu\'est-ce que Joint Fabric dans Matter ?', a: 'Joint Fabric, ajouté avec Matter 1.6 (juin 2026), permet à plusieurs contrôleurs autorisés par l\'utilisateur de co-administrer formellement le même réseau Matter partagé — ainsi des contrôleurs de fabricants différents peuvent gérer les mêmes appareils si chacun le prend en charge. Cette fonction s\'appuie sur la capacité multi-admin existante de Matter plutôt que de la remplacer.' },
          { q: 'Les automatisations Matter fonctionnent-elles sans connexion internet ?', a: 'Cela dépend de l’endroit où l’automatisation s’exécute. Celles d’un contrôleur local comme Home Assistant continuent si elles n’utilisent que des appareils et services locaux. Google Home exécute localement les automatisations à déclencheur éligibles si elles ont été synchronisées avec le hub avant la coupure.' },
          { q: 'Quelle différence entre Matter sur Thread et Matter sur Wi-Fi ?', a: 'Matter est le langage commun des appareils ; Thread et Wi-Fi sont des réseaux qui le transportent. Thread est un maillage basse consommation, adapté aux appareils sur batterie, qui exige un routeur de bordure. Matter sur Wi-Fi s’en passe, mais utilise votre Wi-Fi et consomme généralement plus.' },
          { q: 'Existe-t-il un contrôleur Matter open source ?', a: 'Oui. Home Assistant fait office de contrôleur Matter grâce à son Matter Server (Apache 2.0), et openHAB propose un binding Matter. Dans les deux cas, les appareils Thread ont besoin d’un routeur de bordure Thread.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Les protocoles de la maison connectée expliqués](/fr/smart-home/smart-home-protocols-explained) — Matter, Thread, Zigbee, Z-Wave',
          '[Le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide) — le stack local-first',
          '[Home Assistant : premiers pas](/fr/smart-home/home-assistant-getting-started) — le contrôleur Matter local',
          '[Pourquoi une maison connectée locale bat le cloud](/fr/smart-home/why-local-smart-home-beats-cloud) — pourquoi l\'indépendance d\'internet compte',
          '[Matter 1.6 expliqué : les nouveautés (2026)](/fr/smart-home/matter-1-6-explained) — les nouveautés de la dernière version de Matter',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter et Contrôle Local : Une Maison Connectée Indépendante d\'Internet (2026)',
      description: 'Matter + Thread pour contrôle local 2026 : Thread border routers, appairage local seul, éviter les ponts cloud — configuration Home Assistant incluse.',
      url: 'https://www.promptquorum.com/fr/smart-home/matter-local-control-guide',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: 'Contrôle local' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-ja.webp',
    title: 'Matter とローカル制御：インターネットに依存しないスマートホーム（2026）',
    seoTitle: 'Matter ローカル制御 2026：クラウド不要のスマートホーム',
    intro:
      'Matter over Thread は、Home Assistant のようなローカルコントローラーを通じて真にローカルなスマートホームを動かせます——メーカーのクラウドは不要です。本ガイドは、Matter がローカルを意味するのかという機微を整理し、Thread ボーダールーターとローカルのみのコミッショニングを説明し、クラウドブリッジの回避方法を示し、Home Assistant でのローカル Matter 構成を順を追って解説します。',
    metaDescription:
      'MatterとThreadによるローカル制御の完全ガイド（2026年）：Threadボーダールーターの詳しい設定手順、クラウドブリッジを一切使わないローカルのみのコミッショニング手順、Home Assistantでの構成方法をステップごとに解説。',
    twitterDescription:
      'Matter と Thread は、Home Assistant のようなコントローラーで完全にローカルに動作できます——メーカーのクラウド不要。ローカルでコミッショニングし、クラウドブリッジを避ける方法。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    audience: 'インターネットに依存しない Matter 構成を作るユーザー',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'matter インターネットなし',
      'matterコントローラーとは',
      'matter over thread',
      'matter ローカル制御 クラウド不要',
      'matter thread ローカル',
      'matter home assistant ローカル',
      'thread ボーダールーター',
      'インターネット非依存 スマートホーム',
    ],
    leadAnswerBlock:
      '**Matter over Thread は、Home Assistant のようなローカルコントローラーを通じて完全にローカルに動作できます——機器を自分のローカルファブリックにコミッショニングし、メーカーのクラウドは不要です。** Thread ボーダールーターが Thread 機器をネットワークに接続し、Home Assistant がローカルコントローラーとして機能します。',
    quickAnswerTop: {
      ja: {
        question: 'Matter はクラウドなしで動きますか？',
        answer:
          'Matter は完全にローカルで動作できます：Matter 機器を Home Assistant のようなローカルコントローラーにコミッショニングすると、制御はメーカーのクラウドなしにあなたのネットワーク上で行われます。Thread ベースの Matter 機器は Thread ボーダールーターが必要です。一部の機器はクラウド機能も提供しますが、ローカル制御には不要です。',
        bullets: [
          'Matter はローカルコントローラー（例：Home Assistant）経由でローカルに動作できる',
          'Thread 機器は Thread ボーダールーターが必要',
          '機器はメーカーのアプリではなく、自分のローカルファブリックにコミッショニングする',
          '制御をインターネット非依存に保つため、クラウドブリッジを避ける',
          '一部の機器は省略できる任意のクラウド機能を追加する',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'Matter はローカルを意味するか', anchor: 'matter-local' },
      { label: 'Matterコントローラーとは？', anchor: 'matter-controller' },
      { label: 'Matterはインターネットなしで使える？', anchor: 'offline' },
      { label: 'Thread ボーダールーター', anchor: 'border-routers' },
      { label: 'ローカルのみのコミッショニング', anchor: 'commissioning' },
      { label: 'クラウドブリッジの回避', anchor: 'avoid-bridges' },
      { label: 'Home Assistant での構成', anchor: 'ha-setup' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter over Thread は Home Assistant のようなコントローラー経由で完全にローカルに動作し、Thread ボーダールーターが Thread 機器をつなぎ、メーカーのクラウドは不要です。' },
      { type: 'plain-terms', content: 'Matter はローカル動作を前提に設計されていますが、構成が実際にクラウドを使わずに済むかは、機器をどうコミッショニングし、どのコントローラーを使うかによります。Matter 機器をメーカーのアプリだけでなく Home Assistant のようなローカルコントローラーに接続すれば、制御は自分のネットワーク上にとどまります。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'Matter は Home Assistant のようなローカルコントローラー経由で完全にローカルに動作できる',
          'Thread ベースの Matter 機器はネットワーク上に Thread ボーダールーターを必要とする',
          '機器はメーカーのクラウドアプリだけでなく、自分のローカルファブリックにコミッショニングする',
          '制御をメーカーのサーバー経由にするクラウドブリッジを避ける',
          'Home Assistant はインターネット非依存の制御のためのローカル Matter コントローラーとして機能する',
          '一部の機器はローカル制御では無視できる任意のクラウド機能を提供する',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'Matter はローカルを意味するか',
        content:
          '**Matter はローカル制御向けに設計されていますが、構成がローカルにとどまるかはコントローラーと機器のコミッショニング方法次第です。** ローカルコントローラーに接続すれば、制御はあなたのネットワーク上にとどまります。',
        items: [
          '機器とローカルコントローラー間の Matter 制御は、あなたの LAN 上で行われます。',
          'メーカーのアプリだけを使うと、一部の機能がそのメーカーのクラウド経由になり得ます。',
          'プロトコルの背景は[スマートホームのプロトコル解説](/ja/smart-home/smart-home-protocols-explained)を参照。',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: 'Matterコントローラーとは？',
        content:
          '**Matterコントローラーは、Matter機器をネットワークに追加して操作するハブまたはアプリです。** コントローラーがなければ、スマートフォンや自動化からMatter機器を操作できません。',
        items: [
          '例：Matter Serverアプリを使うHome Assistant、Apple HomePodとApple TV、Google Nest Hub、一部のAmazon Echo、SmartThingsハブ。',
          'オープンソースの選択肢には、Home Assistant（Matter ServerはApache 2.0ライセンス）とopenHABのMatterバインディングがあります。',
          'Matterブリッジはコントローラーではありません。Zigbee機器などをMatterに橋渡しするもので、別途コントローラーが必要です。',
          'Matterのマルチアドミン機能により、複数のコントローラーで1台の機器を共有できます。',
        ],
      },
      offline: {
        id: 'offline',
        title: 'Matterはインターネットなしで使える？',
        content:
          '**ローカル制御は使えます。ローカルコントローラーに登録した機器は、家庭内ネットワークが動いていれば、インターネットが切れても操作できます。** 外出先からの操作やクラウド機能は止まります。',
        items: [
          '使える：Home Assistantなどのローカルコントローラーからの直接操作と、クラウドサービスを呼び出さない自動化。',
          'Google Home：ハブが家庭内ネットワークにありクラウドから切断されている場合、Matter機器は操作でき、対象となる同期済みのトリガー型自動化は実行されます。',
          '同じ状態では、Google Homeで機器の追加、自動化の作成、遠隔操作はできません。',
          '通常はインターネットが必要：外出先からのアクセス、クラウド型の音声アシスタント、ファームウェア更新、メーカーのクラウド機能。',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Thread ボーダールーター',
        content:
          '**Thread ベースの Matter 機器は、Thread メッシュを IP ネットワークに橋渡しする Thread ボーダールーターが必要です。** 多くのハブや一部のスピーカーに内蔵されています。',
        items: [
          'ボーダールーターは低消費電力の Thread 機器を LAN に接続します。',
          'Matter-over-Wi-Fi 機器に Thread は不要ですが、Thread は電池駆動機器に適します。',
          'コントローラーまたは互換機器がボーダールーターを提供するか確認しましょう。',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: 'ローカルのみのコミッショニング',
        content:
          '**制御がネットワーク上にとどまるよう、Matter 機器を直接ローカルコントローラーにコミッショニングしましょう。** Matter のマルチアドミン機能は、機器が複数のファブリックに参加することを可能にします。さらに Matter 1.6（2026年6月リリース）の Joint Fabric は、複数のユーザー承認済みコントローラーが同じ共有ネットワークを正式に共同管理できるようにする機能です——仕様変更の詳細は[Matter 1.6 解説](/ja/smart-home/matter-1-6-explained)を参照してください。 Home AssistantのMatter Serverアプリは、バージョン9.3.0以降でMatter 1.6.1への対応を掲げています。ただし、それだけでJoint FabricやNFCでの登録がお使いの機器とエコシステムで動くとは限りません。PromptQuorumはいずれも検証していません。',
        numberedItems: [
          'ローカルコントローラー（例：Home Assistant）に Matter 統合を追加します。',
          'コントローラーから機器の Matter QR／ペアリングコードをスキャンします——機器とコントローラーの両方が Matter 1.6 の NFC ベースのコミッショニングに対応していれば、NFC タップでのペアリングも使えます。',
          'ネットワーク上の自分のローカルファブリックにコミッショニングします。',
          'メーカーのアプリを閉じた状態で制御が機能することを確認します。',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: 'クラウドブリッジの回避',
        content:
          '**機器の制御をメーカーのサーバー経由で中継するクラウドブリッジは、ローカル動作を台無しにするので避けましょう。** 直接のローカルコミッショニングとローカルコントローラーを優先します。',
        items: [
          'メーカーのアプリは一部の機能を自社クラウド経由にすることがあります。オフラインで動かしたい操作にはローカルコントローラーを使ってください。',
          'Thread ボーダールーターとコントローラーを自分のネットワーク上に保ちます。',
          'インターネット障害でも制御が生き残るかをテストし、ローカルであることを確認します。',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'Home Assistant での構成',
        content:
          '**Home Assistant はローカル Matter コントローラーとして機能するため、機器をそれにコミッショニングし、メーカーのクラウドなしで制御します。** これはインターネット非依存の Matter への直接的な方法です。',
        items: [
          'Home Assistant の Matter 統合をコントローラーとして使う——[Home Assistant 入門](/ja/smart-home/home-assistant-getting-started)を参照。',
          'Thread ボーダールーターを接続し、Thread 機器をネットワークに参加させます。',
          'ローカルの全体像は[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide)を参照。',
          'Home Assistantのドキュメントでは、Matter Serverアプリ（Home Assistant OSで対応）、新しい機器を追加するためのBluetooth搭載スマートフォンとCompanionアプリ、ネットワークでのIPv6有効化（IPv6のインターネット接続は不要）が求められます。コントローラー、ボーダールーター、Wi-Fi機器は同じネットワークまたはVLANに置いてください。',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: '構成の道を比較',
        content:
          '**ローカルコントローラーへのローカルコミッショニングはインターネット非依存；メーカークラウドのみのペアリングはそうではありません。** ローカルの道を選びましょう。',
        columns: ['構成の道', 'ローカルのみ？', 'クラウドブリッジが必要？'],
        rows: [
          { '構成の道': 'Home Assistant にコミッショニング（ローカルコントローラー）', 'ローカルのみ？': 'はい', 'クラウドブリッジが必要？': 'いいえ' },
          { '構成の道': 'Matter-over-Thread + ローカルの Thread ボーダールーター', 'ローカルのみ？': 'はい', 'クラウドブリッジが必要？': 'いいえ' },
          { '構成の道': 'メーカーアプリのみでペアリング', 'ローカルのみ？': '部分的', 'クラウドブリッジが必要？': '場合による' },
          { '構成の道': 'クラウドで橋渡しされたエコシステム', 'ローカルのみ？': 'いいえ', 'クラウドブリッジが必要？': 'はい' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'Matter は常にローカルですか？', a: 'Matter はローカル制御向けに設計されていますが、構成がローカルにとどまるかはコントローラーとコミッショニング次第です。機器を Home Assistant のようなローカルコントローラーに接続すれば制御はネットワーク上にとどまります；メーカーのクラウドアプリだけに頼ると、機能がクラウド経由になり得ます。' },
          { q: 'Thread ボーダールーターは必要ですか？', a: '低消費電力の Thread メッシュを使う Thread ベースの Matter 機器の場合だけです。Thread ボーダールーターはそれらを IP ネットワークに橋渡しし、一部のハブやスピーカーに内蔵されています。Matter-over-Wi-Fi 機器には不要です。' },
          { q: 'メーカーのアプリを避けられますか？', a: 'たいてい避けられます。Matter のコミッショニングで、機器を Home Assistant のようなローカルコントローラーに直接接続し、メーカーのアプリなしで制御できます。初期設定でアプリを使う場合もありますが、日々の制御はローカルにできます。' },
          { q: 'Matter は Home Assistant で動きますか？', a: 'はい。Home Assistant は Matter 統合を備え、ローカル Matter コントローラーとして機能し、機器を自分のローカルファブリックにコミッショニングしてメーカーのクラウドなしで制御できます。' },
          { q: 'Matter の Joint Fabric とは何ですか？', a: 'Joint Fabric は Matter 1.6（2026年6月リリース）で追加された機能で、複数のユーザー承認済みコントローラーが同じ共有 Matter ネットワークを正式に共同管理できるようにします。そのため、各コントローラーが対応していれば、異なるメーカーのコントローラーが同じ機器を管理できます。既存のマルチアドミン機能を置き換えるのではなく、その上に構築されています。' },
          { q: 'Matterの自動化はインターネット接続なしで動きますか？', a: '自動化がどこで実行されるかによります。Home Assistantなどのローカルコントローラー上の自動化は、ローカルの機器とサービスだけを使う場合は動き続けます。Google Homeは、切断前にハブへ同期された対象のトリガー型自動化をローカルで実行します。' },
          { q: 'Matter over ThreadとMatter over Wi-Fiの違いは何ですか？', a: 'Matterは機器の共通言語で、ThreadとWi-Fiはそれを運ぶネットワークです。Threadは低消費電力のメッシュで電池式機器に向き、ボーダールーターが必要です。Matter over Wi-Fiは不要ですが、Wi-Fiを使い、消費電力は一般に大きくなります。' },
          { q: 'オープンソースのMatterコントローラーはありますか？', a: 'あります。Home AssistantはMatter Server（Apache 2.0）でMatterコントローラーとして動作し、openHABにはMatterバインディングがあります。どちらもThread機器にはThreadボーダールーターが必要です。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[スマートホームのプロトコル解説](/ja/smart-home/smart-home-protocols-explained) — Matter、Thread、Zigbee、Z-Wave',
          '[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide) — ローカルファースト構成',
          '[Home Assistant 入門](/ja/smart-home/home-assistant-getting-started) — ローカル Matter コントローラー',
          '[なぜローカルスマートホームはクラウドに勝るのか](/ja/smart-home/why-local-smart-home-beats-cloud) — インターネット非依存が重要な理由',
          '[Matter 1.6を解説：新機能とは（2026年）](/ja/smart-home/matter-1-6-explained) — 最新のMatterバージョンで変わったこと',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter とローカル制御：インターネットに依存しないスマートホーム（2026）',
      description: 'MatterとThreadによるローカル制御の完全ガイド（2026年）：Threadボーダールーターの詳しい設定手順、クラウドブリッジを一切使わないローカルのみのコミッショニング手順、Home Assistantでの構成方法をステップごとに解説。',
      url: 'https://www.promptquorum.com/ja/smart-home/matter-local-control-guide',
      inLanguage: 'ja',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: 'ローカル制御' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-pt.webp',
    title: 'Matter e Controle Local: Uma Casa Inteligente Independente da Internet (2026)',
    seoTitle: 'Matter Controle Local 2026: Casa Inteligente sem Nuvem',
    intro:
      'O Matter sobre Thread pode rodar uma casa inteligente genuinamente local por meio de um controlador local como o Home Assistant — sem necessidade da nuvem do fabricante. Este guia esclarece a nuance de se o Matter significa local, explica os roteadores de borda Thread e o emparelhamento somente-local, mostra como evitar pontes na nuvem e percorre uma configuração local de Matter com o Home Assistant.',
    metaDescription:
      'Matter + Thread para controle local 2026: Thread border routers, emparelhamento somente-local, sem pontes na nuvem. Configuração Home Assistant inclusa.',
    twitterDescription:
      'Matter e Thread podem rodar totalmente local por meio de um controlador como o Home Assistant — sem nuvem do fabricante. Como emparelhar localmente e evitar pontes na nuvem.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Usuários construindo uma configuração Matter independente da internet',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'matter controle local sem nuvem',
      'matter thread local',
      'matter home assistant local',
      'roteador de borda thread',
      'casa inteligente independente da internet',
    ],
    leadAnswerBlock:
      '**O Matter sobre Thread pode rodar totalmente local por meio de um controlador local como o Home Assistant — você emparelha o dispositivo ao seu fabric local, sem necessidade da nuvem do fabricante.** Um roteador de borda Thread conecta os dispositivos Thread à sua rede; o Home Assistant atua como o controlador local.',
    quickAnswerTop: {
      pt: {
        question: 'O Matter funciona sem a nuvem?',
        answer:
          'O Matter pode funcionar totalmente local: quando você emparelha um dispositivo Matter a um controlador local como o Home Assistant, o controle acontece na sua rede sem a nuvem do fabricante. Dispositivos Matter baseados em Thread precisam de um roteador de borda Thread. Alguns dispositivos também oferecem recursos na nuvem, mas o controle local não os exige.',
        bullets: [
          'O Matter pode rodar local via um controlador local (ex.: Home Assistant)',
          'Dispositivos Thread precisam de um roteador de borda Thread',
          'Emparelhe os dispositivos ao seu fabric local, não a um app do fabricante',
          'Evite pontes na nuvem para manter o controle independente da internet',
          'Alguns dispositivos adicionam recursos na nuvem opcionais que você pode pular',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Matter significa local?', anchor: 'matter-local' },
      { label: 'O que é um controlador Matter?', anchor: 'matter-controller' },
      { label: 'O Matter funciona sem internet?', anchor: 'offline' },
      { label: 'Roteadores de borda Thread', anchor: 'border-routers' },
      { label: 'Emparelhamento somente-local', anchor: 'commissioning' },
      { label: 'Evitar pontes na nuvem', anchor: 'avoid-bridges' },
      { label: 'Configuração com Home Assistant', anchor: 'ha-setup' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'O Matter sobre Thread roda totalmente local por meio de um controlador como o Home Assistant; um roteador de borda Thread liga os dispositivos Thread, e nenhuma nuvem do fabricante é necessária.' },
      { type: 'plain-terms', content: 'O Matter é projetado para funcionar local, mas se a sua configuração realmente fica fora da nuvem depende de como você emparelha os dispositivos e qual controlador usa. Parear um dispositivo Matter a um controlador local como o Home Assistant — em vez de apenas um app do fabricante — mantém o controle na sua própria rede.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'O Matter pode rodar totalmente local por meio de um controlador local como o Home Assistant',
          'Dispositivos Matter baseados em Thread exigem um roteador de borda Thread na sua rede',
          'Emparelhe os dispositivos ao seu fabric local, não só a um app na nuvem do fabricante',
          'Evite pontes na nuvem que roteiam o controle por um servidor do fabricante',
          'O Home Assistant atua como controlador Matter local para um controle independente da internet',
          'Alguns dispositivos oferecem recursos na nuvem opcionais que você pode ignorar para o controle local',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'Matter significa local?',
        content:
          '**O Matter é projetado para o controle local, mas se a sua configuração fica local depende do controlador e de como você emparelha os dispositivos.** Parear a um controlador local mantém o controle na sua rede.',
        items: [
          'O controle Matter entre um dispositivo e um controlador local acontece na sua LAN.',
          'Usar apenas um app do fabricante pode rotear alguns recursos pela nuvem desse fabricante.',
          'Para o contexto do protocolo, veja [protocolos da casa inteligente explicados](/pt/smart-home/smart-home-protocols-explained).',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: 'O que é um controlador Matter?',
        content:
          '**Um controlador Matter é o hub ou app que adiciona dispositivos Matter à sua rede e os opera.** Sem ele, não dá para controlar um dispositivo Matter pelo celular nem por automações.',
        items: [
          'Exemplos: Home Assistant com o app Matter Server, Apple HomePod e Apple TV, Google Nest Hub, vários modelos de Amazon Echo e hubs SmartThings.',
          'Entre as opções de código aberto estão o Home Assistant (o Matter Server usa licença Apache 2.0) e o binding Matter do openHAB.',
          'Uma ponte Matter não é um controlador: ela leva outros dispositivos, como os Zigbee, para o Matter e continua precisando de um controlador.',
          'Com o recurso multiadministrador do Matter, vários controladores podem compartilhar um dispositivo.',
        ],
      },
      offline: {
        id: 'offline',
        title: 'O Matter funciona sem internet?',
        content:
          '**Para controle local, sim: um dispositivo vinculado a um controlador local pode ser operado sem internet enquanto sua rede doméstica estiver ativa.** O acesso remoto e os recursos em nuvem param.',
        items: [
          'Funciona: o controle direto por um controlador local como o Home Assistant e suas automações que não chamam serviços em nuvem.',
          'Google Home: se o hub está na rede doméstica, mas sem conexão com a nuvem, os dispositivos Matter continuam controláveis e as automações com gatilho elegíveis, já sincronizadas, seguem rodando.',
          'Nesse estado, o Google Home não permite adicionar dispositivos, criar automações nem controlar remotamente.',
          'Em geral precisa de internet: acesso de fora de casa, assistentes de voz em nuvem, atualizações de firmware e recursos em nuvem do fabricante.',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Roteadores de borda Thread',
        content:
          '**Dispositivos Matter baseados em Thread precisam de um roteador de borda Thread para ligar a malha Thread à sua rede IP.** Muitos hubs e algumas caixas de som incluem um.',
        items: [
          'Um roteador de borda conecta os dispositivos Thread de baixo consumo à sua LAN.',
          'Dispositivos Matter-sobre-Wi-Fi não precisam de Thread, mas o Thread serve para dispositivos a bateria.',
          'Verifique se o seu controlador ou um dispositivo compatível fornece um roteador de borda.',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: 'Emparelhamento somente-local',
        content:
          '**Emparelhe os dispositivos Matter diretamente ao seu controlador local para que o controle fique na sua rede.** O recurso multi-admin do Matter permite que um dispositivo entre em mais de um fabric, e o Joint Fabric do Matter 1.6 (lançado em junho de 2026) formaliza isso, permitindo que vários controladores autorizados pelo usuário administrem juntos a mesma rede compartilhada — veja [Matter 1.6 explicado](/pt/smart-home/matter-1-6-explained) para a mudança completa na especificação. O app Matter Server do Home Assistant lista suporte ao Matter 1.6.1 desde a versão 9.3.0. Isso por si só não significa que o Joint Fabric ou a vinculação por NFC funcionem com seus dispositivos e seu ecossistema, e a PromptQuorum não testou nenhum dos dois.',
        numberedItems: [
          'Adicione a integração Matter no seu controlador local (ex.: Home Assistant).',
          'Escaneie o código QR/de emparelhamento Matter do dispositivo a partir do controlador — ou use o emparelhamento por NFC se o dispositivo e o seu controlador suportarem a comissão via NFC do Matter 1.6.',
          'Emparelhe-o ao seu fabric local na sua rede.',
          'Verifique se o controle funciona com o app do fabricante fechado.',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: 'Evitar pontes na nuvem',
        content:
          '**Evite pontes na nuvem que retransmitem o controle do dispositivo por um servidor do fabricante, o que anula a operação local.** Prefira o emparelhamento local direto e os controladores locais.',
        items: [
          'Um app do fabricante pode enviar alguns recursos pela nuvem dele: use um controlador local para o que precisa funcionar offline.',
          'Mantenha o roteador de borda Thread e o controlador na sua própria rede.',
          'Teste se o controle sobrevive a uma queda de internet para confirmar que é local.',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: 'Configuração com Home Assistant',
        content:
          '**O Home Assistant atua como controlador Matter local, então você emparelha os dispositivos a ele e os controla sem a nuvem do fabricante.** É um caminho direto para um Matter independente da internet.',
        items: [
          'Use a integração Matter do Home Assistant como seu controlador — veja [Home Assistant: primeiros passos](/pt/smart-home/home-assistant-getting-started).',
          'Pareie um roteador de borda Thread para que os dispositivos Thread entrem na sua rede.',
          'Para o panorama local completo, veja [o guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide).',
          'A documentação do Home Assistant pede o app Matter Server (compatível no Home Assistant OS), um celular com Bluetooth e o app Companion para adicionar novos dispositivos, além de IPv6 ativado na rede (não é preciso internet por IPv6). Mantenha controlador, roteador de borda e dispositivos Wi-Fi na mesma rede ou VLAN.',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: 'Caminhos de configuração comparados',
        content:
          '**O emparelhamento local a um controlador local é independente da internet; o pareamento somente com a nuvem do fabricante não é.** Escolha o caminho local.',
        columns: ['Caminho de configuração', 'Somente local?', 'Precisa de ponte na nuvem?'],
        rows: [
          { 'Caminho de configuração': 'Emparelhar ao Home Assistant (controlador local)', 'Somente local?': 'Sim', 'Precisa de ponte na nuvem?': 'Não' },
          { 'Caminho de configuração': 'Matter-sobre-Thread + roteador de borda Thread local', 'Somente local?': 'Sim', 'Precisa de ponte na nuvem?': 'Não' },
          { 'Caminho de configuração': 'Pareamento somente com app do fabricante', 'Somente local?': 'Parcial', 'Precisa de ponte na nuvem?': 'Às vezes' },
          { 'Caminho de configuração': 'Ecossistema ligado pela nuvem', 'Somente local?': 'Não', 'Precisa de ponte na nuvem?': 'Sim' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O Matter é sempre local?', a: 'O Matter é projetado para o controle local, mas se a sua configuração fica local depende do controlador e do emparelhamento. Parear os dispositivos a um controlador local como o Home Assistant mantém o controle na sua rede; depender apenas de um app na nuvem do fabricante pode rotear recursos pela nuvem.' },
          { q: 'Preciso de um roteador de borda Thread?', a: 'Apenas para os dispositivos Matter baseados em Thread, que usam a malha Thread de baixo consumo. Um roteador de borda Thread os liga à sua rede IP e vem integrado em alguns hubs e caixas de som. Dispositivos Matter-sobre-Wi-Fi não precisam de um.' },
          { q: 'Posso evitar o app do fabricante?', a: 'Muitas vezes, sim. Com o emparelhamento do Matter, você pode parear um dispositivo diretamente a um controlador local como o Home Assistant e controlá-lo sem o app do fabricante. A configuração inicial pode usar o app, mas o controle contínuo pode ser local.' },
          { q: 'O Matter funciona com o Home Assistant?', a: 'Sim. O Home Assistant inclui uma integração Matter e pode atuar como controlador Matter local, emparelhando os dispositivos ao seu fabric local e controlando-os sem a nuvem do fabricante.' },
          { q: 'O que é o Joint Fabric no Matter?', a: 'O Joint Fabric, adicionado no Matter 1.6 (junho de 2026), permite que vários controladores autorizados pelo usuário administrem formalmente a mesma rede Matter compartilhada — de modo que controladores de fabricantes diferentes podem gerenciar os mesmos dispositivos se cada um oferecer suporte. Ele se baseia no recurso multi-admin já existente do Matter, em vez de substituí-lo.' },
          { q: 'As automações Matter funcionam sem conexão com a internet?', a: 'Depende de onde a automação roda. As de um controlador local como o Home Assistant continuam se usarem apenas dispositivos e serviços locais. O Google Home executa localmente as automações com gatilho elegíveis, se elas foram sincronizadas com o hub antes da queda.' },
          { q: 'Qual é a diferença entre Matter sobre Thread e Matter sobre Wi-Fi?', a: 'Matter é a linguagem comum dos dispositivos; Thread e Wi-Fi são redes que a transportam. Thread é uma malha de baixo consumo, boa para aparelhos a bateria, e exige um roteador de borda. Matter sobre Wi-Fi dispensa o roteador, mas usa seu Wi-Fi e costuma gastar mais energia.' },
          { q: 'Existe um controlador Matter de código aberto?', a: 'Sim. O Home Assistant atua como controlador Matter por meio do Matter Server (Apache 2.0), e o openHAB oferece um binding Matter. Nos dois casos, os dispositivos Thread precisam de um roteador de borda Thread.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Protocolos da casa inteligente explicados](/pt/smart-home/smart-home-protocols-explained) — Matter, Thread, Zigbee, Z-Wave',
          '[O guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide) — o stack local-first',
          '[Home Assistant: primeiros passos](/pt/smart-home/home-assistant-getting-started) — o controlador Matter local',
          '[Por que uma casa inteligente local supera a nuvem](/pt/smart-home/why-local-smart-home-beats-cloud) — por que a independência da internet importa',
          '[Matter 1.6 explicado: o que há de novo (2026)](/pt/smart-home/matter-1-6-explained) — o que mudou na versão mais recente do Matter',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter e Controle Local: Uma Casa Inteligente Independente da Internet (2026)',
      description: 'Matter + Thread para controle local 2026: Thread border routers, emparelhamento somente-local, sem pontes na nuvem. Configuração Home Assistant inclusa.',
      url: 'https://www.promptquorum.com/pt/smart-home/matter-local-control-guide',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: 'Controle local' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/matter-local-control-guide-overview-hero-zh.webp',
    title: 'Matter 与本地控制：一个不依赖互联网的智能家居（2026）',
    seoTitle: 'Matter 本地控制 2026：无云端智能家居',
    intro:
      'Matter over Thread 可以通过像 Home Assistant 这样的本地控制器，运行一个真正本地的智能家居——无需厂商云端。本指南厘清“Matter 是否意味着本地”这一细节，解释 Thread 边界路由器与仅本地配网，展示如何避免云端网桥，并带你完成用 Home Assistant 的本地 Matter 配置。',
    metaDescription:
      '2026年利用Matter和Thread实现真正本地控制的完整智能家居指南：Thread边界路由器的详细配置步骤、纯本地配网完整流程、彻底绕开云端网桥的方法，以及在Home Assistant中完成全部设置的详细操作教程。',
    twitterDescription:
      'Matter 和 Thread 可通过像 Home Assistant 这样的控制器完全本地运行——无需厂商云端。如何在本地配网并避免云端网桥。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    audience: '构建不依赖互联网的 Matter 配置的用户',
    primaryTerm: 'Matter local control',
    targetKeywords: [
      'matter 本地控制 无云端',
      'matter thread 本地',
      'matter home assistant 本地',
      'thread 边界路由器',
      '不依赖互联网 智能家居',
    ],
    leadAnswerBlock:
      '**Matter over Thread 可通过像 Home Assistant 这样的本地控制器完全本地运行——你把设备配网到自己的本地 fabric，无需厂商云端。** Thread 边界路由器把 Thread 设备接入你的网络；Home Assistant 充当本地控制器。',
    quickAnswerTop: {
      zh: {
        question: 'Matter 不用云端能工作吗？',
        answer:
          'Matter 可以完全本地工作：当你把 Matter 设备配网到像 Home Assistant 这样的本地控制器时，控制就在你的网络上进行，无需厂商云端。基于 Thread 的 Matter 设备需要一个 Thread 边界路由器。有些设备也提供云端功能，但本地控制并不需要它们。',
        bullets: [
          'Matter 可经由本地控制器（如 Home Assistant）本地运行',
          'Thread 设备需要一个 Thread 边界路由器',
          '把设备配网到你的本地 fabric，而不是厂商应用',
          '避免云端网桥，以保持控制不依赖互联网',
          '有些设备会添加可跳过的可选云端功能',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: 'Matter 是否意味着本地？', anchor: 'matter-local' },
      { label: '什么是 Matter 控制器？', anchor: 'matter-controller' },
      { label: 'Matter 断网后还能用吗？', anchor: 'offline' },
      { label: 'Thread 边界路由器', anchor: 'border-routers' },
      { label: '仅本地配网', anchor: 'commissioning' },
      { label: '避免云端网桥', anchor: 'avoid-bridges' },
      { label: '用 Home Assistant 配置', anchor: 'ha-setup' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Matter over Thread 通过像 Home Assistant 这样的控制器完全本地运行；Thread 边界路由器连接 Thread 设备，且无需厂商云端。' },
      { type: 'plain-terms', content: 'Matter 的设计是本地工作的，但你的配置是否真正不走云端，取决于你如何为设备配网以及使用哪种控制器。把 Matter 设备配对到像 Home Assistant 这样的本地控制器——而不仅仅是厂商应用——能把控制保留在你自己的网络上。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          'Matter 可经由像 Home Assistant 这样的本地控制器完全本地运行',
          '基于 Thread 的 Matter 设备需要你网络上的一个 Thread 边界路由器',
          '把设备配网到你的本地 fabric，而不仅是厂商云端应用',
          '避免那些把控制经由厂商服务器中转的云端网桥',
          'Home Assistant 充当本地 Matter 控制器，实现不依赖互联网的控制',
          '有些设备提供可选云端功能，本地控制时可忽略',
        ],
      },
      matterLocal: {
        id: 'matter-local',
        title: 'Matter 是否意味着本地？',
        content:
          '**Matter 为本地控制而设计，但你的配置是否保持本地，取决于控制器以及你如何为设备配网。** 配对到本地控制器能把控制保留在你的网络上。',
        items: [
          '设备与本地控制器之间的 Matter 控制发生在你的局域网上。',
          '只使用厂商应用，可能会把某些功能经由该厂商的云端。',
          '关于协议背景，参见[智能家居协议详解](/zh/smart-home/smart-home-protocols-explained)。',
        ],
      },
      matterController: {
        id: 'matter-controller',
        title: '什么是 Matter 控制器？',
        content:
          '**Matter 控制器是把 Matter 设备加入网络并进行控制的中枢或应用。** 没有控制器，就无法用手机或自动化操作 Matter 设备。',
        items: [
          '示例：带 Matter Server 应用的 Home Assistant、Apple HomePod 与 Apple TV、Google Nest Hub、部分 Amazon Echo 机型以及 SmartThings 中枢。',
          '开源方案包括 Home Assistant（其 Matter Server 采用 Apache 2.0 许可）和 openHAB 的 Matter 绑定。',
          'Matter 桥接器不是控制器：它把 Zigbee 等其他设备接入 Matter，本身仍需要控制器。',
          '借助 Matter 的多管理员功能，多个控制器可以共享同一设备。',
        ],
      },
      offline: {
        id: 'offline',
        title: 'Matter 断网后还能用吗？',
        content:
          '**本地控制可以：只要家庭网络仍在运行，接入本地控制器的设备在断网时也能操作。** 远程访问和云功能会停止。',
        items: [
          '可用：通过 Home Assistant 等本地控制器直接控制，以及不调用云服务的自动化。',
          'Google Home：如果中枢在家庭网络中但与云端断开，仍可控制 Matter 设备，符合条件且已同步的触发式自动化继续运行。',
          '在同一状态下，Google Home 无法添加设备、创建自动化或远程控制。',
          '通常需要联网：在外远程访问、云端语音助手、固件更新以及厂商云功能。',
        ],
      },
      borderRouters: {
        id: 'border-routers',
        title: 'Thread 边界路由器',
        content:
          '**基于 Thread 的 Matter 设备需要一个 Thread 边界路由器，把 Thread 网状网络桥接到你的 IP 网络。** 许多中枢和部分音箱内置了它。',
        items: [
          '边界路由器把低功耗的 Thread 设备接入你的局域网。',
          'Matter-over-Wi-Fi 设备不需要 Thread，但 Thread 适合电池设备。',
          '检查你的控制器或一台兼容设备是否提供边界路由器。',
        ],
      },
      commissioning: {
        id: 'commissioning',
        title: '仅本地配网',
        content:
          '**把 Matter 设备直接配网到你的本地控制器，让控制保留在你的网络上。** Matter 的多管理员特性允许一台设备加入多个 fabric，Matter 1.6（2026年6月发布）的 Joint Fabric 将其正式化，允许多个经用户授权的控制器共同管理同一个共享网络——完整的规范变化参见[Matter 1.6 详解](/zh/smart-home/matter-1-6-explained)。 Home Assistant 的 Matter Server 应用自 9.3.0 版起标明支持 Matter 1.6.1。但仅凭这一点并不代表 Joint Fabric 或 NFC 配网能在你的设备和生态中使用，PromptQuorum 未测试过这两项功能。',
        numberedItems: [
          '在你的本地控制器（如 Home Assistant）中添加 Matter 集成。',
          '从控制器扫描设备的 Matter 二维码/配对码——如果设备和控制器都支持 Matter 1.6 的 NFC 配网，也可以使用 NFC 碰一碰配对。',
          '把它配网到你网络上的本地 fabric。',
          '在关闭厂商应用的情况下验证控制是否正常。',
        ],
      },
      avoidBridges: {
        id: 'avoid-bridges',
        title: '避免云端网桥',
        content:
          '**避免那些把设备控制经由厂商服务器中转的云端网桥，它会破坏本地运行。** 优先采用直接的本地配网和本地控制器。',
        items: [
          '厂商应用可能让部分功能经由其云端——必须离线可用的控制请交给本地控制器。',
          '把 Thread 边界路由器和控制器保留在你自己的网络上。',
          '测试控制能否在断网时仍然有效，以确认它是本地的。',
        ],
      },
      haSetup: {
        id: 'ha-setup',
        title: '用 Home Assistant 配置',
        content:
          '**Home Assistant 充当本地 Matter 控制器，因此你把设备配网到它，并在无厂商云端的情况下控制它们。** 这是实现不依赖互联网的 Matter 的直接途径。',
        items: [
          '把 Home Assistant 的 Matter 集成用作你的控制器——参见[Home Assistant 入门](/zh/smart-home/home-assistant-getting-started)。',
          '配对一个 Thread 边界路由器，让 Thread 设备加入你的网络。',
          '完整的本地全貌参见[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide)。',
          'Home Assistant 文档要求：Matter Server 应用（在 Home Assistant OS 上受支持）、添加新设备所需的带蓝牙手机和 Companion 应用，以及网络上启用 IPv6（无需 IPv6 互联网连接）。控制器、边界路由器和 Wi-Fi 设备应位于同一网络或 VLAN。',
        ],
      },
      haSetupTable: {
        id: 'ha-setup-table',
        title: '配置路径对比',
        content:
          '**配网到本地控制器是不依赖互联网的；仅配对到厂商云端则不是。** 选择本地路径。',
        columns: ['配置路径', '仅本地？', '需要云端网桥？'],
        rows: [
          { '配置路径': '配网到 Home Assistant（本地控制器）', '仅本地？': '是', '需要云端网桥？': '否' },
          { '配置路径': 'Matter-over-Thread + 本地 Thread 边界路由器', '仅本地？': '是', '需要云端网桥？': '否' },
          { '配置路径': '仅用厂商应用配对', '仅本地？': '部分', '需要云端网桥？': '有时' },
          { '配置路径': '经云端桥接的生态', '仅本地？': '否', '需要云端网桥？': '是' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Matter 总是本地的吗？', a: 'Matter 为本地控制而设计，但你的配置是否保持本地取决于控制器和配网方式。把设备配对到像 Home Assistant 这样的本地控制器能把控制保留在你的网络上；仅依赖厂商云端应用则可能把功能经由云端。' },
          { q: '我需要 Thread 边界路由器吗？', a: '只有基于 Thread 的 Matter 设备需要，它们使用低功耗的 Thread 网状网络。Thread 边界路由器把它们桥接到你的 IP 网络，并内置于部分中枢和音箱。Matter-over-Wi-Fi 设备则不需要。' },
          { q: '我能避开厂商应用吗？', a: '通常可以。借助 Matter 的配网，你可以把设备直接配对到像 Home Assistant 这样的本地控制器，并在没有厂商应用的情况下控制它。初次设置可能用到应用，但日常控制可以是本地的。' },
          { q: 'Matter 能与 Home Assistant 配合吗？', a: '能。Home Assistant 内置 Matter 集成，可充当本地 Matter 控制器，把设备配网到你的本地 fabric，并在无厂商云端的情况下控制它们。' },
          { q: 'Matter 中的 Joint Fabric 是什么？', a: 'Joint Fabric 是 Matter 1.6（2026年6月发布）新增的功能，允许多个经用户授权的控制器正式共同管理同一个共享 Matter 网络——因此只要各控制器都支持，不同厂商的控制器就能管理相同的设备。它建立在 Matter 现有的多管理员能力之上，而不是取代它。' },
          { q: '没有互联网时 Matter 自动化还能运行吗？', a: '取决于自动化在哪里运行。Home Assistant 等本地控制器上的自动化，只要仅使用本地设备和服务就会继续运行。Google Home 会在本地执行断网前已同步到中枢、且符合条件的触发式自动化。' },
          { q: 'Matter over Thread 和 Matter over Wi-Fi 有什么区别？', a: 'Matter 是设备的通用语言，Thread 和 Wi-Fi 是承载它的网络。Thread 是低功耗网状网络，适合电池设备，需要边界路由器。Matter over Wi-Fi 无需边界路由器，但占用你的 Wi-Fi，通常更耗电。' },
          { q: '有开源的 Matter 控制器吗？', a: '有。Home Assistant 通过其 Matter Server（Apache 2.0）充当 Matter 控制器，openHAB 提供 Matter 绑定。两者的 Thread 设备都仍需要 Thread 边界路由器。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Home Assistant: Matter](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Matter connectivity](https://www.home-assistant.io/connectivity/matter/)',
          '[Google Home Developers: Connectivity](https://developers.home.google.com/apis/ios/connectivity)',
          '[CSA: Matter 1.6 announcement](https://csa-iot.org/newsroom/matter-1-6-enables-more-intuitive-setup-multi-ecosystem-experiences-and-context-driven-control/)',
          '[Home Assistant Matter Server changelog](https://github.com/home-assistant/addons/blob/master/matter_server/CHANGELOG.md)',
          '[openHAB: Matter binding](https://www.openhab.org/addons/bindings/matter/)',
          '[matter-smarthome.de: What is a Matter controller?](https://matter-smarthome.de/en/know-how/what-is-a-matter-controller/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[智能家居协议详解](/zh/smart-home/smart-home-protocols-explained) — Matter、Thread、Zigbee、Z-Wave',
          '[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide) — 本地优先堆栈',
          '[Home Assistant 入门](/zh/smart-home/home-assistant-getting-started) — 本地 Matter 控制器',
          '[为何本地智能家居胜过云端](/zh/smart-home/why-local-smart-home-beats-cloud) — 为何不依赖互联网很重要',
          '[Matter 1.6 详解：有哪些新功能（2026年）](/zh/smart-home/matter-1-6-explained) — 最新Matter版本的变化',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Matter 与本地控制：一个不依赖互联网的智能家居（2026）',
      description: '2026年利用Matter和Thread实现真正本地控制的完整智能家居指南：Thread边界路由器的详细配置步骤、纯本地配网完整流程、彻底绕开云端网桥的方法，以及在Home Assistant中完成全部设置的详细操作教程。',
      url: 'https://www.promptquorum.com/zh/smart-home/matter-local-control-guide',
      inLanguage: 'zh',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Matter' }, { '@type': 'Thing', name: 'Thread' }, { '@type': 'Thing', name: '本地控制' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },
}
