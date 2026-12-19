import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-en.webp',
    title: 'Smart Home for Beginners: Where to Start in 2026',
    seoTitle: 'Smart Home for Beginners 2026: Which Hub & Where to Start',
    intro:
      'The reliable way to start a smart home in 2026 is to pick one hub, set up one room, add a few local-capable devices, and automate a couple of routines before expanding. This beginner\'s guide gives a step-by-step path, recommends a local-first approach for privacy, and flags the mistakes that lead to a drawer of incompatible gadgets.',
    metaDescription:
      'New to smart homes? What to buy first, whether you need a hub, and how to set up one room with local-capable devices and simple automations.',
    twitterDescription:
      'New to smart homes? What you need, how to pick a hub, and a one-room starter setup with local-capable devices and a couple of automations.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    audience: 'First-time smart home builders',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      'how to start smart home',
      'smart home for beginners',
      'smart home starter guide',
      'first smart home setup',
      'beginner smart home 2026',
      'which smart home hub to buy',
      'what do I need for a smart home',
      'smart home small apartment',
    ],
    leadAnswerBlock:
      '**Start by picking one hub, setting up one room, adding a few local-capable devices, and automating a couple of routines — then expand once it works.** Choosing a local-first hub like Home Assistant early avoids a harder migration later if privacy matters to you.',
    quickAnswerTop: {
      en: {
        question: 'How do I start a smart home as a beginner?',
        answer:
          'Pick one hub, start with a single room, add a few local-capable devices (bulbs, a sensor, a plug), and set up one or two automations. Get that working before expanding. Choosing a local-first hub such as Home Assistant from the start helps keep your data private and can save you re-doing your setup later.',
        bullets: [
          'Step 1: pick a hub (local-first if privacy matters)',
          'Step 2: start with one room',
          'Step 3: add a few local-capable devices',
          'Step 4: create one or two automations',
          'Step 5: add voice/AI later, then expand',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'What You Need', anchor: 'what-you-need' },
      { label: 'Do You Need a Hub?', anchor: 'need-hub' },
      { label: 'Step 1: Pick a Hub', anchor: 'step-hub' },
      { label: 'Which Hub to Buy', anchor: 'hub-choice' },
      { label: 'Step 2: One Room', anchor: 'step-room' },
      { label: 'Step 3: Add Devices', anchor: 'step-devices' },
      { label: 'Small Apartment Setup', anchor: 'small-apartment' },
      { label: 'Step 4: First Automations', anchor: 'step-automations' },
      { label: 'Step 5: Voice and AI Later', anchor: 'step-voice' },
      { label: 'Common Mistakes', anchor: 'mistakes' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Start a smart home by picking one hub, setting up one room with a few local-capable devices, automating a routine, then expanding.' },
      { type: 'plain-terms', content: 'The biggest beginner mistake is buying lots of devices at once. Instead, pick a hub, get one room working with a couple of local devices, set up a simple automation, and grow from there. Starting local-first helps keep your data private and can save redoing your setup later.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Pick one hub first — a local-first hub like Home Assistant if privacy matters',
          'Start with a single room, not the whole house',
          'Add a few local-capable devices (Zigbee bulbs, a sensor, a plug)',
          'Create one or two simple automations to learn how it works',
          'Add voice and AI control later, once the basics are reliable',
          'Avoid the common mistake of buying many cloud-only devices up front',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'What Do You Need to Start a Smart Home?',
        content:
          '**A basic smart home needs four things: a hub or controller, a few devices, a stable home network, and a phone or voice assistant to control it.** You do not need a whole-house kit or a large budget to begin.',
        items: [
          'A hub or controller — the "brain" that connects devices and runs automations. This can be a Home Assistant box, a smart speaker or display with Matter support, or a brand hub such as IKEA DIRIGERA.',
          'A radio for non-Wi-Fi devices — Zigbee devices need a coordinator and Thread devices need a border router. Many hubs include one; otherwise a USB dongle adds it (see [best Zigbee and Thread dongles](/smart-home/best-zigbee-thread-dongles-2027)).',
          'Two or three starter devices — a smart bulb or plug plus one motion or door sensor is enough to learn how everything fits together.',
          'A stable home network — ideally connect the hub to your router by Ethernet cable and keep your Wi-Fi reliable.',
          'A phone app, and optionally voice control — voice can wait until the basics work (see Step 5).',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: 'Do You Need a Smart Home Hub?',
        content:
          '**Not always: a Wi-Fi device can run from its maker\'s app, while Zigbee devices need a coordinator and Thread devices need a border router.** A hub pays off once you want devices from several brands to work together in one app and one set of automations.',
        columns: ['Device type', 'Extra hardware', 'What it means'],
        rows: [
          { 'Device type': 'Wi-Fi', 'Extra hardware': 'No separate hub', 'What it means': 'Often controlled through the maker\'s app' },
          { 'Device type': 'Matter over Wi-Fi', 'Extra hardware': 'A Matter controller', 'What it means': 'A smart speaker or hub adds it to one app' },
          { 'Device type': 'Zigbee', 'Extra hardware': 'Zigbee coordinator', 'What it means': 'Built into many hubs, or a USB stick' },
          { 'Device type': 'Thread (incl. Matter)', 'Extra hardware': 'Thread border router', 'What it means': 'Some speakers, TV boxes and hubs have one' },
          { 'Device type': 'Infrared TV or AC', 'Extra hardware': 'Infrared (IR) hub', 'What it means': 'Stands in for the appliance\'s remote' },
        ],
        items: [
          '**Standalone devices or a hub:** standalone devices are quick to set up but are often split across several apps. A hub puts them in one place and lets one device\'s sensor switch another on.',
          '**You can start without a hub and add one later.** Matter devices can be added to a compatible controller, so choose Matter or Zigbee if you plan to grow.',
          '**Examples of Thread border routers:** HomePod mini, HomePod (2nd generation), Apple TV 4K (2nd generation, or 3rd generation with Ethernet), Nest Hub (2nd gen), Nest Wifi Pro, Google TV Streamer (4K), and Echo (4th Gen).',
          '**Mixing brands:** how many controllers you need depends on how your devices connect. [Matter](https://csa-iot.org/all-solutions/matter/) is used on several platforms, including SmartThings, so check for Matter support before you buy.',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: 'Step 1: Pick a Hub',
        content:
          '**Choose a hub first, because it determines which devices work together and whether your system runs locally.** For privacy and offline reliability, a local-first hub like Home Assistant is the recommended path.',
        items: [
          'Use Home Assistant for full local control — see [Home Assistant getting started](/smart-home/home-assistant-getting-started).',
          'Run it on a Raspberry Pi for basics, or a mini PC if you want local AI later.',
          'If you only want plug-and-play convenience, a cloud ecosystem is the easier start.',
          '[Home Assistant Green](https://www.home-assistant.io/green/) has a recommended price of US$199 before tax or €179 including tax (checked December 19, 2026); a Zigbee or Thread adapter is extra. The optional Home Assistant Link subscription is recommended for Google or Alexa voice control.',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: 'Which Smart Home Hub Should a Beginner Buy?',
        content:
          '**Choose your first hub by your main priority — privacy, simplicity, or the ecosystem you already own — not by brand popularity.** Because Matter devices can usually be moved between compatible controllers, this choice is less permanent than it used to be.',
        columns: ['Your situation', 'Start with', 'Main trade-off'],
        rows: [
          { 'Your situation': 'Privacy and offline control matter most', 'Start with': 'Home Assistant on a dedicated device', 'Main trade-off': 'More initial setup than a smart speaker' },
          { 'Your situation': 'You want the simplest start and own an Echo or Nest speaker', 'Start with': 'Your existing Alexa or Google Home with Matter devices', 'Main trade-off': 'Some features depend on the vendor cloud' },
          { 'Your situation': 'You use an iPhone and want a polished, simple app', 'Start with': 'Apple Home with a HomePod or Apple TV as home hub', 'Main trade-off': 'Best with Apple devices; fewer device choices' },
          { 'Your situation': 'You mostly buy IKEA devices', 'Start with': 'IKEA DIRIGERA hub', 'Main trade-off': 'Works best with IKEA devices' },
        ],
        items: [
          'Compare the options in detail: [best smart home hubs](/smart-home/best-smart-home-hubs-2027) and [Home Assistant vs Alexa vs Google](/smart-home/home-assistant-vs-alexa-vs-google).',
          'Learn how Matter affects switching later: [Matter and local control](/smart-home/matter-local-control-guide).',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: 'Step 2: Start With One Room',
        content:
          '**Set up a single room first so you learn the system before scaling.** One room is enough to test devices, automations, and reliability.',
        items: [
          'Pick a room you use daily (living room or bedroom).',
          'Get a couple of devices working there before buying more.',
          'Confirm everything responds locally and reliably.',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: 'Step 3: Add a Few Local-Capable Devices',
        content:
          '**Add a small number of local-capable devices — Zigbee bulbs, a motion sensor, a plug — rather than many cloud-only gadgets.** This helps keep your setup private and expandable.',
        items: [
          'Choose Zigbee, Z-Wave, or Matter devices for local control — see [best smart home devices 2026](/smart-home/best-smart-home-devices-2026).',
          'Add a Zigbee coordinator to your hub for Zigbee devices.',
          'Avoid devices that need a cloud account for basic control.',
          'A smart plug is an easy first device: it needs no wiring and makes an existing lamp switchable.',
          'Before buying a Wi-Fi device, check which Wi-Fi band it needs, and keep the Matter setup code that comes with a Matter device.',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: 'A Starter Setup for a Small Apartment',
        content:
          '**In a small apartment, one hub, two or three bulbs or plugs, a motion sensor, and a door sensor cover the living room and bedroom.** Radio range is rarely a problem in a small space, so you can skip repeaters at first.',
        items: [
          'Place the hub near your router and connect it by Ethernet if you can.',
          'Renting? Choose screw-in bulbs and plug-in smart plugs, and avoid replacing wall switches without your landlord\'s permission.',
          'First automations: a hallway light on motion at night, a lamp at sunset, and one "goodnight" button that switches everything off.',
          'Add one device category at a time and check that it stays reliable before buying more.',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: 'Step 4: Create Your First Automations',
        content:
          '**Build one or two simple automations to learn the basics — for example, a light that turns on at sunset.** Automations are what make a home "smart" rather than just remotely controlled.',
        items: [
          'Start with time- or sensor-based rules (sunset light, motion-triggered hallway light).',
          'Test each automation and adjust before adding more.',
          'No coding is required for common automations in Home Assistant.',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: 'Step 5: Add Voice and AI Later',
        content:
          '**Add voice and AI control once the basics work, not on day one.** A local voice assistant and an LLM brain are powerful but easier to add to a stable foundation.',
        items: [
          'Add a local voice assistant for hands-free control — see [build a fully local voice assistant](/smart-home/local-voice-assistant-smart-home).',
          'Add a local LLM brain for natural-language control — see [running your smart home on a local LLM](/smart-home/local-llm-smart-home-complete-guide).',
          'Expand room by room as you get comfortable.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Common Beginner Mistakes',
        content:
          '**The biggest mistakes are buying too much at once, choosing cloud-only devices, and skipping the hub decision.** Avoid these and the rest is straightforward.',
        items: [
          'Cutting power at the wall switch also cuts off a smart bulb. Leave that switch on, or use a smart switch or button instead. Have a qualified electrician install any in-wall switch.',
          'Buying before checking that a device works with your hub and whether any feature needs a paid subscription.',
          'Skipping security basics: install updates, use unique passwords, and turn on two-factor sign-in where offered.',
        ],
        columns: ['Stage', 'What to buy', 'Relative cost'],
        rows: [
          { 'Stage': 'Hub', 'What to buy': 'Local hub + Zigbee coordinator', 'Relative cost': 'Low–medium' },
          { 'Stage': 'First room', 'What to buy': '2–3 Zigbee bulbs/switches', 'Relative cost': 'Low' },
          { 'Stage': 'Sensors', 'What to buy': '1–2 motion/door sensors', 'Relative cost': 'Low' },
          { 'Stage': 'Expand', 'What to buy': 'More local devices as needed', 'Relative cost': 'Scales with you' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'What should I buy first for a smart home?', a: 'Buy a hub first, ideally a local-first one like Home Assistant, plus a Zigbee coordinator and a couple of Zigbee bulbs or a sensor. The hub determines what works together, so it should come before individual devices.' },
          { q: 'Is it expensive to start a smart home?', a: 'No, if you start small. A local hub and a few Zigbee devices in one room is inexpensive, and you expand gradually. Costs rise only if you buy many devices at once or choose premium cloud ecosystems with subscriptions.' },
          { q: 'Do I need to code to set up a smart home?', a: 'No. Common setups and automations in Home Assistant and cloud ecosystems are configured through a graphical interface. Advanced users can use YAML for complex automations, but it is optional for getting started.' },
          { q: 'How do I choose a smart home hub as a beginner?', a: 'Choose by priority. For privacy and offline control, start with Home Assistant. For the simplest start, use the Alexa, Google Home, or Apple Home hub you already own with Matter devices. If you mostly buy IKEA, the DIRIGERA hub is a low-cost entry. Matter devices can usually move between compatible controllers later.' },
          { q: 'What do I need to start a smart home?', a: 'A hub or controller, two or three starter devices such as a bulb or plug and a sensor, a stable home network, and a phone app. Zigbee or Thread devices also need a coordinator or border router, which many hubs already include.' },
          { q: 'What is the best smart home setup for a small apartment?', a: 'One hub near the router, two or three bulbs or plugs, one motion sensor, and one door sensor. Renters should prefer plug-in devices over in-wall switches and add automations such as a night-time hallway light before expanding.' },
          { q: 'Cloud or local for beginners?', a: 'Cloud ecosystems are easier to start with, but a local-first hub helps keep your data private and works offline. If privacy matters to you, starting local-first can save you a harder migration later, and it is still beginner-friendly.' },
          { q: 'Do I need a smart home hub?', a: 'Not for every device. Wi-Fi devices often work with their own app, but Zigbee devices need a coordinator, Thread devices need a border router, and a hub is what joins different brands into shared automations.' },
          { q: 'Is there a smart home starter kit for beginners?', a: 'Some brands sell kits, but you can assemble your own: a hub, one smart plug or bulb, and one sensor. Before buying a kit, check that its devices use Matter or Zigbee and work with the hub you chose.' },
          { q: 'Can I control my TV and air conditioner too?', a: 'If they have an infrared remote, an IR hub such as SwitchBot Hub Mini can send the remote\'s commands. Check that your model is supported before buying.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Home Assistant: Getting-Started Guide](/smart-home/home-assistant-getting-started) — set up the local hub',
          '[The Complete Guide to a Local Smart Home](/smart-home/local-smart-home-complete-guide) — the full local-first picture',
          '[Best Smart Home Devices 2026](/smart-home/best-smart-home-devices-2026) — what to buy by category',
          '[Best Smart Home Hubs](/smart-home/best-smart-home-hubs-2027) — compare hubs before you buy',
          '[What Is a Smart Home?](/smart-home/what-is-a-smart-home) — the basics first',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/): price and add-on radios',
          '[Home Assistant Zigbee (ZHA) documentation](https://www.home-assistant.io/integrations/zha/): Zigbee coordinators',
          '[Apple Support: Thread border routers](https://support.apple.com/en-us/102078)',
          '[Google Nest Help: Thread](https://support.google.com/googlenest/answer/9249088?hl=en)',
          '[Amazon Developer: Thread support](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html)',
          '[Connectivity Standards Alliance: Matter](https://csa-iot.org/all-solutions/matter/)',
          '[SwitchBot API documentation](https://github.com/OpenWonderLabs/SwitchBotAPI): infrared remote devices',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Smart Home for Beginners: Where to Start in 2026',
      description: 'New to smart homes? What to buy first, whether you need a hub, and how to set up one room with local-capable devices and simple automations.',
      url: 'https://www.promptquorum.com/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Smart home setup' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-ar.webp',
    title: 'المنزل الذكي للمبتدئين: من أين تبدأ في ⁨2026⁩',
    seoTitle: 'المنزل الذكي للمبتدئين ⁨2026⁩: أي مركز ومن أين تبدأ',
    intro:
      'الطريقة الموثوقة لبدء منزل ذكي في 2026 هي اختيار مركز واحد، وإعداد غرفة واحدة، وإضافة عدد قليل من الأجهزة ذات القدرة المحلية، وأتمتة بضع روتينات قبل التوسع. يقدم هذا الدليل للمبتدئين مسارًا خطوة بخطوة، ويوصي بنهج محلي أولًا للخصوصية، ويُشير إلى الأخطاء التي تؤدي إلى درج مليء بأجهزة غير متوافقة.',
    metaDescription:
      'جديد على المنازل الذكية؟ ماذا تشتري أولًا، وهل تحتاج إلى مركز، وكيف تجهّز غرفة واحدة بأجهزة ذات قدرة محلية وأتمتات بسيطة خطوة بخطوة.',
    twitterDescription:
      'جديد على المنازل الذكية؟ ما تحتاجه، وكيف تختار المركز، وإعداد غرفة واحدة بأجهزة ذات قدرة محلية وبضع أتمتات.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    audience: 'أول بانيي المنازل الذكية',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      'كيف تبدأ منزل ذكي',
      'المنزل الذكي للمبتدئين',
      'دليل بدء المنزل الذكي',
      'إعداد المنزل الذكي لأول مرة',
      'مبتدئ المنزل الذكي 2026',
      'أي مركز منزل ذكي أشتري',
      'ماذا أحتاج لمنزل ذكي',
      'المنزل الذكي في شقة صغيرة',
    ],
    leadAnswerBlock:
      '**ابدأ باختيار مركز واحد، وإعداد غرفة واحدة، وإضافة عدد قليل من الأجهزة ذات القدرة المحلية، وأتمتة بضع روتينات — ثم وسّع بمجرد أن يعمل كل شيء.** اختيار مركز محلي أولًا مثل Home Assistant مبكرًا يتجنب ترحيلًا أصعب لاحقًا إذا كانت الخصوصية تهمك.',
    quickAnswerTop: {
      ar: {
        question: 'كيف أبدأ منزلًا ذكيًا كمبتدئ؟',
        answer:
          'اختر مركزًا، وابدأ بغرفة واحدة، وأضف عدة أجهزة ذات قدرة محلية (مصابيح وحساسًا وقابس)، وأعدّ أتمتة أو اثنتين. اجعل ذلك يعمل قبل التوسع. اختيار مركز محلي أولًا مثل Home Assistant من البداية يساعد على إبقاء بياناتك خاصة وقد يوفّر عليك إعادة إعداد نظامك لاحقًا.',
        bullets: [
          'الخطوة 1: اختر مركزًا (محلي أولًا إذا كانت الخصوصية تهم)',
          'الخطوة 2: ابدأ بغرفة واحدة',
          'الخطوة 3: أضف عدة أجهزة ذات قدرة محلية',
          'الخطوة 4: أنشئ أتمتة أو اثنتين',
          'الخطوة 5: أضف الصوت/الذكاء الاصطناعي لاحقًا، ثم وسّع',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'ما الذي تحتاجه', anchor: 'what-you-need' },
      { label: 'هل تحتاج إلى مركز؟', anchor: 'need-hub' },
      { label: 'الخطوة 1: اختر مركزًا', anchor: 'step-hub' },
      { label: 'أي مركز تشتري', anchor: 'hub-choice' },
      { label: 'الخطوة 2: غرفة واحدة', anchor: 'step-room' },
      { label: 'الخطوة 3: أضف الأجهزة', anchor: 'step-devices' },
      { label: 'إعداد شقة صغيرة', anchor: 'small-apartment' },
      { label: 'الخطوة 4: أولى الأتمتات', anchor: 'step-automations' },
      { label: 'الخطوة 5: الصوت والذكاء الاصطناعي لاحقًا', anchor: 'step-voice' },
      { label: 'الأخطاء الشائعة', anchor: 'mistakes' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ابدأ منزلًا ذكيًا باختيار مركز، وإعداد غرفة ببضعة أجهزة محلية، وأتمتة روتين، ثم التوسع.' },
      { type: 'plain-terms', content: 'أكبر خطأ للمبتدئ هو شراء الكثير من الأجهزة دفعة واحدة. بدلًا من ذلك، اختر مركزًا، وجهّز غرفة ببضعة أجهزة محلية، وأعدّ أتمتة بسيطة، ثم انمُ من هناك. البدء محليًا أولًا يساعد على إبقاء بياناتك خاصة وقد يوفّر عليك إعادة الإعداد لاحقًا.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'اختر مركزًا أولًا — مركز محلي أولًا مثل Home Assistant إذا كانت الخصوصية تهم',
          'ابدأ بغرفة واحدة، وليس المنزل بأكمله',
          'أضف عدة أجهزة ذات قدرة محلية (مصابيح Zigbee وحساسًا وقابسًا)',
          'أنشئ أتمتة أو اثنتين بسيطتين لتتعلم كيف يعمل النظام',
          'أضف الصوت والذكاء الاصطناعي لاحقًا، بمجرد أن تصبح الأساسيات موثوقة',
          'تجنب الخطأ الشائع بشراء الكثير من الأجهزة السحابية فقط مسبقًا',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'ما الذي تحتاجه لبدء منزل ذكي؟',
        content:
          '**يحتاج المنزل الذكي الأساسي إلى أربعة أشياء: مركز أو وحدة تحكم، وبضعة أجهزة، وشبكة منزلية مستقرة، وهاتف أو مساعد صوتي للتحكم به.** لا تحتاج إلى طقم لكامل المنزل ولا إلى ميزانية كبيرة للبدء.',
        items: [
          'مركز أو وحدة تحكم — «العقل المدبّر» الذي يربط الأجهزة ويشغّل الأتمتات. يمكن أن يكون جهاز Home Assistant، أو مكبّر صوت أو شاشة ذكية تدعم Matter، أو مركزًا من علامة تجارية مثل IKEA DIRIGERA.',
          'راديو للأجهزة غير العاملة بـ Wi-Fi — تحتاج أجهزة Zigbee إلى منسق (coordinator)، وتحتاج أجهزة Thread إلى جهاز توجيه حدودي (border router). تتضمن مراكز كثيرة واحدًا منهما؛ وإلا يمكن إضافته بمحوّل USB (راجع [أفضل محوّلات Zigbee وThread](/ar/smart-home/best-zigbee-thread-dongles-2027)).',
          'جهازان أو ثلاثة للبدء — يكفي مصباح أو قابس ذكي مع حساس حركة أو باب واحد لتتعلم كيف تترابط الأجزاء.',
          'شبكة منزلية مستقرة — يُفضَّل توصيل المركز بالراتر بكابل Ethernet والحفاظ على موثوقية Wi-Fi.',
          'تطبيق على الهاتف، ويمكن اختياريًا التحكم الصوتي — يمكن تأجيل الصوت حتى تعمل الأساسيات (راجع الخطوة 5).',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: 'هل تحتاج إلى مركز للمنزل الذكي؟',
        content:
          '**ليس دائمًا: كثير من أجهزة Wi-Fi يعمل بتطبيق الشركة المصنّعة، أما أجهزة Zigbee فتحتاج إلى منسّق، وأجهزة Thread إلى موجّه حدودي.** يفيدك المركز عندما تريد أن تعمل علامات مختلفة معًا في تطبيق واحد وأتمتات مشتركة.',
        columns: ['نوع الجهاز', 'عتاد إضافي', 'ماذا يعني'],
        rows: [
          { 'نوع الجهاز': 'Wi-Fi', 'عتاد إضافي': 'لا يحتاج مركزًا منفصلًا', 'ماذا يعني': 'يُتحكم به غالبًا بتطبيق الشركة' },
          { 'نوع الجهاز': 'Matter عبر Wi-Fi', 'عتاد إضافي': 'متحكم Matter', 'ماذا يعني': 'سماعة ذكية أو مركز يضيفه إلى تطبيق واحد' },
          { 'نوع الجهاز': 'Zigbee', 'عتاد إضافي': 'منسّق Zigbee', 'ماذا يعني': 'مدمج في مراكز كثيرة أو قطعة USB' },
          { 'نوع الجهاز': 'Thread (ومنه Matter)', 'عتاد إضافي': 'موجّه حدودي Thread', 'ماذا يعني': 'مدمج في بعض السماعات وأجهزة التلفاز والمراكز' },
          { 'نوع الجهاز': 'تلفاز أو مكيف بالأشعة', 'عتاد إضافي': 'مركز أشعة تحت الحمراء', 'ماذا يعني': 'يحل محل جهاز التحكم عن بُعد' },
        ],
        items: [
          '**أجهزة مستقلة أم مركز:** الأجهزة المستقلة سريعة الإعداد لكنها تتوزع غالبًا على عدة تطبيقات. المركز يجمعها ويتيح لمستشعر واحد تشغيل جهاز آخر.',
          '**يمكنك البدء دون مركز وإضافته لاحقًا.** يمكن إضافة أجهزة Matter إلى متحكم متوافق، فاختر Matter أو Zigbee إن كنت ستتوسع.',
          '**أمثلة على موجّهات Thread الحدودية:** HomePod mini وHomePod (الجيل الثاني) وApple TV 4K (الجيل الثاني، أو الثالث بمنفذ Ethernet) وNest Hub (الجيل الثاني) وNest Wifi Pro وGoogle TV Streamer (4K) وEcho (الجيل الرابع).',
          '**عند خلط العلامات:** يعتمد عدد المتحكمات المطلوبة على طريقة اتصال أجهزتك. يُستخدم [Matter](https://csa-iot.org/all-solutions/matter/) في منصات عدة، منها SmartThings، لذا تحقّق من دعم Matter قبل الشراء.',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: 'الخطوة 1: اختر مركزًا',
        content:
          '**اختر مركزًا أولًا، لأنه يحدد الأجهزة التي تعمل معًا وما إذا كان نظامك يعمل محليًا.** للخصوصية والموثوقية بدون اتصال، يُعدّ المركز المحلي أولًا مثل Home Assistant المسار الموصى به.',
        items: [
          'استخدم Home Assistant للتحكم المحلي الكامل — راجع [Home Assistant: دليل البدء](/ar/smart-home/home-assistant-getting-started).',
          'شغّله على Raspberry Pi للأساسيات، أو على mini PC إذا أردت ذكاءً اصطناعيًا محليًا لاحقًا.',
          'إذا أردت مجرد سهولة التوصيل والتشغيل، فالمنظومة السحابية هي البداية الأسهل.',
          'السعر الموصى به لجهاز [Home Assistant Green](https://www.home-assistant.io/green/) هو 199 دولارًا أمريكيًا قبل الضريبة (تم التحقق في 19 ديسمبر 2026)؛ ومحوّل Zigbee أو Thread يُشترى منفصلًا، وقد تختلف الأسعار المحلية. يُوصى بالاشتراك الاختياري Home Assistant Link للتحكم الصوتي عبر Google أو Alexa.',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: 'أي مركز منزل ذكي يجب أن يشتريه المبتدئ؟',
        content:
          '**اختر مركزك الأول بحسب أولويتك الرئيسية — الخصوصية أو البساطة أو المنظومة التي تملكها بالفعل — وليس بحسب شهرة العلامة.** وبما أنه يمكن عادةً نقل أجهزة Matter بين وحدات التحكم المتوافقة، فإن هذا القرار أقل دوامًا مما كان عليه.',
        columns: ['وضعك', 'ابدأ بـ', 'المفاضلة الرئيسية'],
        rows: [
          { 'وضعك': 'الخصوصية والتحكم دون اتصال هما الأهم', 'ابدأ بـ': 'Home Assistant على جهاز مخصص', 'المفاضلة الرئيسية': 'إعداد أولي أكثر من مكبّر صوت ذكي' },
          { 'وضعك': 'تريد أبسط بداية وتملك مكبّر Echo أو Nest', 'ابدأ بـ': 'Alexa أو Google Home الموجود لديك مع أجهزة Matter', 'المفاضلة الرئيسية': 'بعض الميزات تعتمد على سحابة الشركة' },
          { 'وضعك': 'تستخدم iPhone وتريد تطبيقًا بسيطًا وأنيقًا', 'ابدأ بـ': 'Apple Home مع HomePod أو Apple TV كمركز منزلي', 'المفاضلة الرئيسية': 'الأفضل مع أجهزة Apple؛ خيارات أجهزة أقل' },
          { 'وضعك': 'تشتري في الغالب أجهزة IKEA', 'ابدأ بـ': 'مركز IKEA DIRIGERA', 'المفاضلة الرئيسية': 'يعمل بأفضل شكل مع أجهزة IKEA' },
        ],
        items: [
          'اطّلع على الخيارات بالتفصيل: [أفضل مراكز المنزل الذكي](/ar/smart-home/best-smart-home-hubs-2027) و[Home Assistant مقابل Alexa مقابل Google](/ar/smart-home/home-assistant-vs-alexa-vs-google).',
          'تعرّف على أثر Matter في التبديل لاحقًا: [Matter والتحكم المحلي](/ar/smart-home/matter-local-control-guide).',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: 'الخطوة 2: ابدأ بغرفة واحدة',
        content:
          '**أعدّ غرفة واحدة أولًا لتتعلم النظام قبل التوسع.** غرفة واحدة كافية لاختبار الأجهزة والأتمتات والموثوقية.',
        items: [
          'اختر غرفة تستخدمها يوميًا (غرفة المعيشة أو غرفة النوم).',
          'جهّز بضعة أجهزة هناك قبل شراء المزيد.',
          'تأكد من أن كل شيء يستجيب محليًا وبشكل موثوق.',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: 'الخطوة 3: أضف عدة أجهزة ذات قدرة محلية',
        content:
          '**أضف عددًا صغيرًا من الأجهزة ذات القدرة المحلية — مصابيح Zigbee وحساس حركة وقابس — بدلًا من كثير من الأجهزة السحابية فقط.** هذا يساعد على إبقاء إعدادك خاصًا وقابلًا للتوسع.',
        items: [
          'اختر أجهزة Zigbee أو Z-Wave أو Matter للتحكم المحلي — راجع [أفضل أجهزة المنزل الذكي 2026](/ar/smart-home/best-smart-home-devices-2026).',
          'أضف منسق Zigbee إلى مركزك للأجهزة العاملة بـ Zigbee.',
          'تجنب الأجهزة التي تحتاج حسابًا سحابيًا للتحكم الأساسي.',
          'القابس الذكي جهاز أول سهل: لا يحتاج إلى تمديدات ويجعل مصباحك الحالي قابلًا للتحكم.',
          'قبل شراء جهاز Wi-Fi تحقّق من نطاق Wi-Fi الذي يحتاجه، واحتفظ برمز الإعداد لأجهزة Matter.',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: 'إعداد مبدئي لشقة صغيرة',
        content:
          '**في شقة صغيرة، يغطي مركز واحد مع مصباحين أو ثلاثة أو قابسين وحساس حركة وحساس باب غرفة المعيشة وغرفة النوم.** نادرًا ما يكون مدى الراديو مشكلة في مساحة صغيرة، لذا يمكنك الاستغناء عن المكرّرات في البداية.',
        items: [
          'ضع المركز بالقرب من الراتر ووصّله بكابل Ethernet إن أمكن.',
          'مستأجر؟ اختر مصابيح تُركَّب بالحلزون وقابسات ذكية توصَل بالمقبس، وتجنب استبدال مفاتيح الجدار دون إذن المالك.',
          'أولى الأتمتات: ضوء ممر يعمل بالحركة ليلًا، ومصباح عند الغروب، وزر «تصبح على خير» واحد يطفئ كل شيء.',
          'أضف فئة أجهزة واحدة في كل مرة وتأكد من بقائها موثوقة قبل شراء المزيد.',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: 'الخطوة 4: أنشئ أولى الأتمتات',
        content:
          '**ابنِ أتمتة أو اثنتين بسيطتين لتتعلم الأساسيات — مثلًا، مصباح يضيء عند الغروب.** الأتمتات هي ما يجعل المنزل "ذكيًا" وليس مجرد متحكَّم به عن بُعد.',
        items: [
          'ابدأ بقواعد زمنية أو مبنية على حساسات (إضاءة عند الغروب، ضوء ممر مُشغَّل بالحركة).',
          'اختبر كل أتمتة وعدّلها قبل إضافة المزيد.',
          'لا يلزم برمجة للأتمتات الشائعة في Home Assistant.',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: 'الخطوة 5: أضف الصوت والذكاء الاصطناعي لاحقًا',
        content:
          '**أضف التحكم الصوتي وبالذكاء الاصطناعي بعد أن تعمل الأساسيات، ليس في اليوم الأول.** المساعد الصوتي المحلي وعقل نموذج اللغة قويان لكنهما أسهل إضافةً على أساس مستقر.',
        items: [
          'أضف مساعدًا صوتيًا محليًا للتحكم اليدوي الحر — راجع [بناء مساعد صوتي محلي بالكامل](/ar/smart-home/local-voice-assistant-smart-home).',
          'أضف عقل نموذج لغوي محلي للتحكم باللغة الطبيعية — راجع [تشغيل منزلك الذكي على نموذج لغوي محلي](/ar/smart-home/local-llm-smart-home-complete-guide).',
          'وسّع غرفةً غرفةً مع اكتسابك الثقة.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'الأخطاء الشائعة للمبتدئين',
        content:
          '**أكبر الأخطاء هي الشراء الزائد دفعة واحدة، واختيار أجهزة سحابية فقط، وتجاهل قرار المركز.** تجنّب هذه الأخطاء والباقي سهل.',
        items: [
          'قطع الكهرباء من مفتاح الحائط يفصل المصباح الذكي أيضًا. أبقِ المفتاح مشغّلًا أو استخدم مفتاحًا أو زرًا ذكيًا. يجب أن يتولى كهربائي مؤهل تركيب أي مفتاح داخل الجدار.',
          'الشراء دون التحقق من توافق الجهاز مع مركزك ومن وجود ميزات تتطلب اشتراكًا مدفوعًا.',
          'إهمال أساسيات الأمان: ثبّت التحديثات واستخدم كلمات مرور فريدة وفعّل التحقق بخطوتين إن توفر.',
        ],
        columns: ['المرحلة', 'ما تشتريه', 'التكلفة النسبية'],
        rows: [
          { 'المرحلة': 'المركز', 'ما تشتريه': 'مركز محلي + منسق Zigbee', 'التكلفة النسبية': 'منخفضة–متوسطة' },
          { 'المرحلة': 'أولى الغرف', 'ما تشتريه': '2–3 مصابيح/مفاتيح Zigbee', 'التكلفة النسبية': 'منخفضة' },
          { 'المرحلة': 'الحساسات', 'ما تشتريه': '1–2 حساس حركة/باب', 'التكلفة النسبية': 'منخفضة' },
          { 'المرحلة': 'التوسع', 'ما تشتريه': 'المزيد من الأجهزة المحلية حسب الحاجة', 'التكلفة النسبية': 'تتوسع معك' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'ما الذي يجب أن أشتريه أولًا للمنزل الذكي؟', a: 'اشترِ مركزًا أولًا، ويُفضَّل أن يكون محليًا أولًا مثل Home Assistant، إضافةً إلى منسق Zigbee وبضعة مصابيح أو حساس Zigbee. المركز يحدد ما يعمل معًا، لذا يجب أن يأتي قبل الأجهزة الفردية.' },
          { q: 'هل بدء منزل ذكي مكلف؟', a: 'لا، إذا بدأت بصغير. مركز محلي وبضعة أجهزة Zigbee في غرفة واحدة غير مكلف، وتتوسع تدريجيًا. ترتفع التكاليف فقط إذا اشتريت أجهزة كثيرة دفعة واحدة أو اخترت منظومات سحابية متميزة بالاشتراكات.' },
          { q: 'هل أحتاج إلى برمجة لإعداد منزل ذكي؟', a: 'لا. تُهيَّأ الإعدادات والأتمتات الشائعة في Home Assistant والمنظومات السحابية عبر واجهة رسومية. يمكن للمستخدمين المتقدمين استخدام YAML للأتمتات المعقدة، لكنه اختياري للبدء.' },
          { q: 'كيف أختار مركز منزل ذكي كمبتدئ؟', a: 'اختر بحسب الأولوية. للخصوصية والتحكم دون اتصال، ابدأ بـ Home Assistant. لأبسط بداية، استخدم مركز Alexa أو Google Home أو Apple Home الذي تملكه بالفعل مع أجهزة Matter. وإذا كنت تشتري في الغالب من IKEA، فمركز DIRIGERA مدخل منخفض التكلفة. ويمكن عادةً نقل أجهزة Matter لاحقًا بين وحدات التحكم المتوافقة.' },
          { q: 'ماذا أحتاج لبدء منزل ذكي؟', a: 'مركز أو وحدة تحكم، وجهازان أو ثلاثة للبدء مثل مصباح أو قابس وحساس، وشبكة منزلية مستقرة، وتطبيق على الهاتف. تحتاج أجهزة Zigbee أو Thread أيضًا إلى منسق أو جهاز توجيه حدودي، وتتضمنه مراكز كثيرة بالفعل.' },
          { q: 'ما أفضل إعداد منزل ذكي لشقة صغيرة؟', a: 'مركز واحد قرب الراتر، ومصباحان أو ثلاثة أو قابسان، وحساس حركة واحد، وحساس باب واحد. ويُفضَّل للمستأجرين الأجهزة التي توصَل بالمقبس بدلًا من مفاتيح الجدار، مع إضافة أتمتات مثل ضوء ممر ليلي قبل التوسع.' },
          { q: 'سحابة أم محلي للمبتدئين؟', a: 'المنظومات السحابية أسهل للبدء، لكن المركز المحلي أولًا يساعد على إبقاء بياناتك خاصة ويعمل بدون اتصال. إذا كانت الخصوصية تهمك، فإن البدء محليًا أولًا قد يوفّر عليك ترحيلًا أصعب لاحقًا، ولا يزال مناسبًا للمبتدئين.' },
          { q: 'هل أحتاج إلى مركز للمنزل الذكي؟', a: 'ليس لكل جهاز. أجهزة Wi-Fi تعمل غالبًا بتطبيقها، لكن Zigbee يحتاج إلى منسّق وThread إلى موجّه حدودي، والمركز هو ما يجمع العلامات المختلفة في أتمتات مشتركة.' },
          { q: 'هل يوجد طقم منزل ذكي للمبتدئين؟', a: 'تبيع بعض العلامات أطقمًا، ويمكنك تجميع طقمك: مركز وقابس أو مصباح ذكي ومستشعر. قبل شراء طقم تأكد أن أجهزته تدعم Matter أو Zigbee وتعمل مع مركزك.' },
          { q: 'هل يمكنني التحكم بالتلفاز والمكيف أيضًا؟', a: 'إذا كانا يعملان بجهاز تحكم بالأشعة تحت الحمراء، فيمكن لمركز مثل SwitchBot Hub Mini إرسال أوامره. تأكد من دعم طرازك قبل الشراء.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Home Assistant: دليل البدء](/ar/smart-home/home-assistant-getting-started) — إعداد المركز المحلي',
          '[الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide) — الصورة الكاملة للمحلي أولًا',
          '[أفضل أجهزة المنزل الذكي 2026](/ar/smart-home/best-smart-home-devices-2026) — ما تشتريه حسب الفئة',
          '[أفضل مراكز المنزل الذكي](/ar/smart-home/best-smart-home-hubs-2027) — قارن المراكز قبل أن تشتري',
          '[ما هو المنزل الذكي؟](/ar/smart-home/what-is-a-smart-home) — الأساسيات أولًا',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/): السعر ومحوّلات الراديو',
          '[توثيق Zigbee (ZHA) في Home Assistant](https://www.home-assistant.io/integrations/zha/): منسّقات Zigbee',
          '[دعم Apple: موجّهات Thread الحدودية](https://support.apple.com/en-us/102078) (بالإنجليزية)',
          '[مساعدة Google Nest: Thread](https://support.google.com/googlenest/answer/9249088?hl=ar)',
          '[Amazon Developer: دعم Thread](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html) (بالإنجليزية)',
          '[Connectivity Standards Alliance: Matter](https://csa-iot.org/all-solutions/matter/)',
          '[توثيق واجهة SwitchBot البرمجية](https://github.com/OpenWonderLabs/SwitchBotAPI): أجهزة الأشعة تحت الحمراء',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'المنزل الذكي للمبتدئين: من أين تبدأ في 2026',
      description: 'جديد على المنازل الذكية؟ ماذا تشتري أولًا، وهل تحتاج إلى مركز، وكيف تجهّز غرفة واحدة بأجهزة ذات قدرة محلية وأتمتات بسيطة خطوة بخطوة.',
      url: 'https://www.promptquorum.com/ar/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'إعداد المنزل الذكي' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-de.webp',
    title: 'Smart Home für Einsteiger: Wo Sie 2026 starten',
    seoTitle: 'Smart Home für Einsteiger 2026: Welcher Hub, wo anfangen',
    intro:
      'Der zuverlässige Weg, 2026 ein Smart Home zu starten, ist: einen Hub wählen, einen Raum einrichten, ein paar lokal-fähige Geräte hinzufügen und ein paar Routinen automatisieren, bevor Sie erweitern. Dieser Einsteiger-Leitfaden gibt einen Schritt-für-Schritt-Weg, empfiehlt für den Datenschutz einen Local-First-Ansatz und benennt die Fehler, die zu einer Schublade voller inkompatibler Geräte führen.',
    metaDescription:
      'Smart Home für Anfänger: Brauchen Sie einen Hub, was kaufen Sie zuerst und wie richten Sie den ersten Raum ein? Schritt für Schritt mit lokalen Geräten.',
    twitterDescription:
      'Neu im Smart Home? Was Sie brauchen, wie Sie einen Hub wählen und ein Starter-Setup für einen Raum mit lokal-fähigen Geräten und ein paar Automatisierungen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    audience: 'Erstmalige Smart-Home-Aufbauer',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      'smart home starten',
      'smart home für einsteiger',
      'smart home starter leitfaden',
      'erstes smart home einrichten',
      'einsteiger smart home 2026',
      'welchen smart home hub kaufen',
      'was brauche ich für ein smart home',
      'smart home kleine wohnung',
    ],
    leadAnswerBlock:
      '**Beginnen Sie damit, einen Hub zu wählen, einen Raum einzurichten, ein paar lokal-fähige Geräte hinzuzufügen und ein paar Routinen zu automatisieren – und erweitern Sie dann, wenn es funktioniert.** Einen Local-First-Hub wie Home Assistant früh zu wählen vermeidet eine spätere, aufwendigere Migration, falls Datenschutz für Sie zählt.',
    quickAnswerTop: {
      de: {
        question: 'Wie starte ich als Einsteiger ein Smart Home?',
        answer:
          'Wählen Sie einen Hub, beginnen Sie mit einem einzigen Raum, fügen Sie ein paar lokal-fähige Geräte hinzu (Leuchtmittel, einen Sensor, eine Steckdose) und richten Sie ein oder zwei Automatisierungen ein. Bringen Sie das zum Laufen, bevor Sie erweitern. Einen Local-First-Hub wie Home Assistant von Anfang an zu wählen hilft, Ihre Daten privat zu halten, und kann Ihnen eine spätere Neueinrichtung ersparen.',
        bullets: [
          'Schritt 1: einen Hub wählen (Local-First, wenn Datenschutz zählt)',
          'Schritt 2: mit einem Raum beginnen',
          'Schritt 3: ein paar lokal-fähige Geräte hinzufügen',
          'Schritt 4: ein oder zwei Automatisierungen erstellen',
          'Schritt 5: Sprache/KI später hinzufügen, dann erweitern',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Was Sie brauchen', anchor: 'what-you-need' },
      { label: 'Brauchen Sie einen Hub?', anchor: 'need-hub' },
      { label: 'Schritt 1: Einen Hub wählen', anchor: 'step-hub' },
      { label: 'Welchen Hub kaufen', anchor: 'hub-choice' },
      { label: 'Schritt 2: Ein Raum', anchor: 'step-room' },
      { label: 'Schritt 3: Geräte hinzufügen', anchor: 'step-devices' },
      { label: 'Setup für kleine Wohnungen', anchor: 'small-apartment' },
      { label: 'Schritt 4: Erste Automatisierungen', anchor: 'step-automations' },
      { label: 'Schritt 5: Sprache und KI später', anchor: 'step-voice' },
      { label: 'Häufige Fehler', anchor: 'mistakes' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Starten Sie ein Smart Home, indem Sie einen Hub wählen, einen Raum mit ein paar lokal-fähigen Geräten einrichten, eine Routine automatisieren und dann erweitern.' },
      { type: 'plain-terms', content: 'Der größte Einsteigerfehler ist, viele Geräte auf einmal zu kaufen. Wählen Sie stattdessen einen Hub, bringen Sie einen Raum mit ein paar lokalen Geräten zum Laufen, richten Sie eine einfache Automatisierung ein und wachsen Sie von dort. Local-First zu starten hilft, Ihre Daten privat zu halten, und kann Ihnen ersparen, Ihr Setup später neu zu machen.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Wählen Sie zuerst einen Hub – einen Local-First-Hub wie Home Assistant, wenn Datenschutz zählt',
          'Beginnen Sie mit einem einzigen Raum, nicht dem ganzen Haus',
          'Fügen Sie ein paar lokal-fähige Geräte hinzu (Zigbee-Leuchtmittel, einen Sensor, eine Steckdose)',
          'Erstellen Sie ein oder zwei einfache Automatisierungen, um zu lernen, wie es funktioniert',
          'Fügen Sie Sprache und KI später hinzu, sobald die Grundlagen zuverlässig sind',
          'Vermeiden Sie den häufigen Fehler, im Voraus viele nur-Cloud-Geräte zu kaufen',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'Was brauchen Sie, um ein Smart Home zu starten?',
        content:
          '**Ein einfaches Smart Home braucht vier Dinge: einen Hub oder Controller, ein paar Geräte, ein stabiles Heimnetzwerk und ein Smartphone oder einen Sprachassistenten zur Steuerung.** Für den Anfang brauchen Sie weder ein Komplettpaket fürs ganze Haus noch ein großes Budget.',
        items: [
          'Einen Hub oder Controller – das „Gehirn“, das Geräte verbindet und Automatisierungen ausführt. Das kann ein Home-Assistant-Gerät sein, ein Smart Speaker oder Display mit Matter-Unterstützung oder ein Hersteller-Hub wie IKEA DIRIGERA.',
          'Ein Funkmodul für Nicht-WLAN-Geräte – Zigbee-Geräte brauchen einen Koordinator, Thread-Geräte einen Border Router. Viele Hubs bringen eines mit; andernfalls rüstet ein USB-Stick es nach (siehe [beste Zigbee- und Thread-Dongles](/de/smart-home/best-zigbee-thread-dongles-2027)).',
          'Zwei oder drei Starter-Geräte – ein smartes Leuchtmittel oder eine Steckdose plus ein Bewegungs- oder Türsensor genügen, um zu verstehen, wie alles zusammenspielt.',
          'Ein stabiles Heimnetzwerk – am besten verbinden Sie den Hub per Ethernet-Kabel mit dem Router und sorgen für ein zuverlässiges WLAN.',
          'Eine Smartphone-App und optional Sprachsteuerung – Sprache kann warten, bis die Grundlagen funktionieren (siehe Schritt 5).',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: 'Brauchen Sie einen Smart-Home-Hub?',
        content:
          '**Nicht immer: Ein WLAN-Gerät läuft oft über die App des Herstellers, Zigbee-Geräte brauchen dagegen einen Koordinator und Thread-Geräte einen Border Router.** Ein Hub lohnt sich, sobald Geräte mehrerer Marken in einer App und in gemeinsamen Automatisierungen zusammenarbeiten sollen.',
        columns: ['Gerätetyp', 'Zusätzliche Hardware', 'Bedeutung'],
        rows: [
          { 'Gerätetyp': 'WLAN', 'Zusätzliche Hardware': 'Kein eigener Hub', 'Bedeutung': 'Oft über die Hersteller-App steuerbar' },
          { 'Gerätetyp': 'Matter über WLAN', 'Zusätzliche Hardware': 'Ein Matter-Controller', 'Bedeutung': 'Lautsprecher oder Hub bindet es in eine App ein' },
          { 'Gerätetyp': 'Zigbee', 'Zusätzliche Hardware': 'Zigbee-Koordinator', 'Bedeutung': 'In vielen Hubs enthalten oder als USB-Stick' },
          { 'Gerätetyp': 'Thread (auch Matter)', 'Zusätzliche Hardware': 'Thread Border Router', 'Bedeutung': 'In manchen Lautsprechern, TV-Boxen und Hubs' },
          { 'Gerätetyp': 'Infrarot-TV/-Klima', 'Zusätzliche Hardware': 'Infrarot-Hub', 'Bedeutung': 'Ersetzt die Fernbedienung des Geräts' },
        ],
        items: [
          '**Einzelgeräte oder Hub:** Einzelgeräte sind schnell eingerichtet, verteilen sich aber oft auf mehrere Apps. Ein Hub bündelt sie, sodass ein Sensor auch ein Gerät anderer Art schalten kann.',
          '**Sie können ohne Hub beginnen und ihn später ergänzen.** Matter-Geräte lassen sich in einen kompatiblen Controller aufnehmen; wählen Sie deshalb Matter oder Zigbee, wenn Sie wachsen möchten.',
          '**Beispiele für Thread Border Router:** HomePod mini, HomePod (2. Generation), Apple TV 4K (2. Generation oder 3. Generation mit Ethernet), Nest Hub (2. Generation), Nest Wifi Pro, Google TV Streamer (4K) und Echo (4. Generation).',
          '**Marken mischen:** Wie viele Controller Sie brauchen, hängt davon ab, wie Ihre Geräte verbunden sind. [Matter](https://csa-iot.org/all-solutions/matter/) wird auf mehreren Plattformen genutzt, darunter SmartThings; prüfen Sie daher vor dem Kauf die Matter-Unterstützung.',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: 'Schritt 1: Einen Hub wählen',
        content:
          '**Wählen Sie zuerst einen Hub, denn er bestimmt, welche Geräte zusammenarbeiten und ob Ihr System lokal läuft.** Für Datenschutz und Offline-Zuverlässigkeit ist ein Local-First-Hub wie Home Assistant der empfohlene Weg.',
        items: [
          'Nutzen Sie Home Assistant für volle lokale Steuerung – siehe [Home Assistant: Erste Schritte](/de/smart-home/home-assistant-getting-started).',
          'Betreiben Sie ihn für die Grundlagen auf einem Raspberry Pi oder auf einem Mini-PC, wenn Sie später lokale KI wollen.',
          'Wenn Sie nur Plug-and-Play-Komfort wollen, ist ein Cloud-Ökosystem der einfachere Start.',
          '[Home Assistant Green](https://www.home-assistant.io/green/) hat eine unverbindliche Preisempfehlung von 179 € inklusive Steuern (Stand 19. Dezember 2026); ein Zigbee- oder Thread-Adapter kostet extra. Das optionale Abo Home Assistant Link wird für die Sprachsteuerung über Google oder Alexa empfohlen.',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: 'Welchen Smart-Home-Hub sollten Einsteiger kaufen?',
        content:
          '**Wählen Sie Ihren ersten Hub nach Ihrer wichtigsten Priorität – Datenschutz, Einfachheit oder das Ökosystem, das Sie bereits besitzen – und nicht nach der Beliebtheit einer Marke.** Da Matter-Geräte in der Regel zwischen kompatiblen Controllern wechseln können, ist diese Entscheidung weniger endgültig als früher.',
        columns: ['Ihre Situation', 'Starten mit', 'Wichtigster Kompromiss'],
        rows: [
          { 'Ihre Situation': 'Datenschutz und Offline-Steuerung sind am wichtigsten', 'Starten mit': 'Home Assistant auf einem dedizierten Gerät', 'Wichtigster Kompromiss': 'Mehr Einrichtungsaufwand als bei einem Smart Speaker' },
          { 'Ihre Situation': 'Sie wollen den einfachsten Start und besitzen einen Echo- oder Nest-Lautsprecher', 'Starten mit': 'Ihr vorhandenes Alexa oder Google Home mit Matter-Geräten', 'Wichtigster Kompromiss': 'Manche Funktionen hängen von der Cloud des Herstellers ab' },
          { 'Ihre Situation': 'Sie nutzen ein iPhone und wollen eine ausgereifte, einfache App', 'Starten mit': 'Apple Home mit einem HomePod oder Apple TV als Home-Hub', 'Wichtigster Kompromiss': 'Am besten mit Apple-Geräten; weniger Geräteauswahl' },
          { 'Ihre Situation': 'Sie kaufen überwiegend IKEA-Geräte', 'Starten mit': 'IKEA DIRIGERA Hub', 'Wichtigster Kompromiss': 'Funktioniert am besten mit IKEA-Geräten' },
        ],
        items: [
          'Die Optionen im Detail vergleichen: [beste Smart-Home-Hubs](/de/smart-home/best-smart-home-hubs-2027) und [Home Assistant vs. Alexa vs. Google](/de/smart-home/home-assistant-vs-alexa-vs-google).',
          'Erfahren Sie, wie Matter einen späteren Wechsel beeinflusst: [Matter und lokale Steuerung](/de/smart-home/matter-local-control-guide).',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: 'Schritt 2: Mit einem Raum beginnen',
        content:
          '**Richten Sie zuerst einen einzigen Raum ein, damit Sie das System verstehen, bevor Sie skalieren.** Ein Raum genügt, um Geräte, Automatisierungen und Zuverlässigkeit zu testen.',
        items: [
          'Wählen Sie einen Raum, den Sie täglich nutzen (Wohnzimmer oder Schlafzimmer).',
          'Bringen Sie ein paar Geräte dort zum Laufen, bevor Sie mehr kaufen.',
          'Bestätigen Sie, dass alles lokal und zuverlässig reagiert.',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: 'Schritt 3: Ein paar lokal-fähige Geräte hinzufügen',
        content:
          '**Fügen Sie eine kleine Anzahl lokal-fähiger Geräte hinzu – Zigbee-Leuchtmittel, einen Bewegungssensor, eine Steckdose – statt vieler nur-Cloud-Geräte.** Das hilft, Ihr Setup privat und erweiterbar zu halten.',
        items: [
          'Wählen Sie Zigbee-, Z-Wave- oder Matter-Geräte für lokale Steuerung – siehe [beste Smart-Home-Geräte 2026](/de/smart-home/best-smart-home-devices-2026).',
          'Fügen Sie Ihrem Hub einen Zigbee-Koordinator für Zigbee-Geräte hinzu.',
          'Vermeiden Sie Geräte, die für die Grundsteuerung ein Cloud-Konto brauchen.',
          'Eine smarte Steckdose ist ein einfaches erstes Gerät: Sie braucht keine Verkabelung und macht eine vorhandene Lampe schaltbar.',
          'Prüfen Sie vor dem Kauf eines WLAN-Geräts, welches WLAN-Band es benötigt, und bewahren Sie bei Matter-Geräten den Einrichtungscode auf.',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: 'Ein Starter-Setup für eine kleine Wohnung',
        content:
          '**In einer kleinen Wohnung decken ein Hub, zwei oder drei Leuchtmittel oder Steckdosen, ein Bewegungssensor und ein Türsensor Wohnzimmer und Schlafzimmer ab.** Die Funkreichweite ist auf kleinem Raum selten ein Problem, daher können Sie Repeater zunächst weglassen.',
        items: [
          'Stellen Sie den Hub in die Nähe Ihres Routers und verbinden Sie ihn, wenn möglich, per Ethernet.',
          'Zur Miete? Wählen Sie Leuchtmittel zum Einschrauben und Zwischenstecker-Steckdosen und tauschen Sie keine Wandschalter ohne Erlaubnis Ihres Vermieters aus.',
          'Erste Automatisierungen: ein Flurlicht bei Bewegung in der Nacht, eine Lampe bei Sonnenuntergang und eine „Gute Nacht“-Taste, die alles ausschaltet.',
          'Fügen Sie jeweils eine Gerätekategorie hinzu und prüfen Sie, ob sie zuverlässig läuft, bevor Sie mehr kaufen.',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: 'Schritt 4: Ihre ersten Automatisierungen erstellen',
        content:
          '**Bauen Sie ein oder zwei einfache Automatisierungen, um die Grundlagen zu lernen – etwa ein Licht, das bei Sonnenuntergang angeht.** Automatisierungen machen ein Zuhause „smart" statt nur ferngesteuert.',
        items: [
          'Beginnen Sie mit zeit- oder sensorbasierten Regeln (Licht bei Sonnenuntergang, bewegungsausgelöstes Flurlicht).',
          'Testen Sie jede Automatisierung und passen Sie sie an, bevor Sie mehr hinzufügen.',
          'Für übliche Automatisierungen in Home Assistant ist kein Programmieren nötig.',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: 'Schritt 5: Sprache und KI später hinzufügen',
        content:
          '**Fügen Sie Sprache und KI-Steuerung hinzu, sobald die Grundlagen funktionieren, nicht am ersten Tag.** Ein lokaler Sprachassistent und ein LLM-Gehirn sind leistungsfähig, lassen sich aber leichter auf eine stabile Basis aufsetzen.',
        items: [
          'Fügen Sie einen lokalen Sprachassistenten für freihändige Steuerung hinzu – siehe [einen vollständig lokalen Sprachassistenten bauen](/de/smart-home/local-voice-assistant-smart-home).',
          'Fügen Sie ein lokales LLM-Gehirn für natürlichsprachliche Steuerung hinzu – siehe [Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide).',
          'Erweitern Sie Raum für Raum, sobald Sie sich sicher fühlen.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Häufige Einsteigerfehler',
        content:
          '**Die größten Fehler sind, zu viel auf einmal zu kaufen, nur-Cloud-Geräte zu wählen und die Hub-Entscheidung zu überspringen.** Vermeiden Sie diese, und der Rest ist unkompliziert.',
        items: [
          'Wird die Lampe am Wandschalter stromlos, ist auch die smarte Glühlampe nicht erreichbar. Lassen Sie den Schalter an oder nutzen Sie einen smarten Schalter oder Taster. Unterputz-Schalter sollte eine Elektrofachkraft einbauen.',
          'Kaufen, ohne zu prüfen, ob das Gerät mit Ihrem Hub funktioniert und ob Funktionen ein kostenpflichtiges Abo erfordern.',
          'Sicherheitsgrundlagen auslassen: Updates einspielen, eigene Passwörter verwenden und, wo angeboten, die Zwei-Faktor-Anmeldung aktivieren.',
        ],
        columns: ['Phase', 'Was kaufen', 'Relative Kosten'],
        rows: [
          { 'Phase': 'Hub', 'Was kaufen': 'Lokaler Hub + Zigbee-Koordinator', 'Relative Kosten': 'Niedrig–mittel' },
          { 'Phase': 'Erster Raum', 'Was kaufen': '2–3 Zigbee-Leuchtmittel/-Schalter', 'Relative Kosten': 'Niedrig' },
          { 'Phase': 'Sensoren', 'Was kaufen': '1–2 Bewegungs-/Türsensoren', 'Relative Kosten': 'Niedrig' },
          { 'Phase': 'Erweitern', 'Was kaufen': 'Weitere lokale Geräte nach Bedarf', 'Relative Kosten': 'Wächst mit Ihnen' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Was sollte ich zuerst für ein Smart Home kaufen?', a: 'Kaufen Sie zuerst einen Hub, idealerweise einen Local-First-Hub wie Home Assistant, plus einen Zigbee-Koordinator und ein paar Zigbee-Leuchtmittel oder einen Sensor. Der Hub bestimmt, was zusammenarbeitet, daher sollte er vor einzelnen Geräten kommen.' },
          { q: 'Ist es teuer, ein Smart Home zu starten?', a: 'Nein, wenn Sie klein anfangen. Ein lokaler Hub und ein paar Zigbee-Geräte in einem Raum sind günstig, und Sie erweitern schrittweise. Kosten steigen nur, wenn Sie viele Geräte auf einmal kaufen oder Premium-Cloud-Ökosysteme mit Abonnements wählen.' },
          { q: 'Muss ich programmieren, um ein Smart Home einzurichten?', a: 'Nein. Übliche Setups und Automatisierungen in Home Assistant und Cloud-Ökosystemen werden über eine grafische Oberfläche konfiguriert. Fortgeschrittene Nutzer können YAML für komplexe Automatisierungen verwenden, doch für den Start ist es optional.' },
          { q: 'Wie wähle ich als Einsteiger einen Smart-Home-Hub?', a: 'Wählen Sie nach Priorität. Für Datenschutz und Offline-Steuerung starten Sie mit Home Assistant. Für den einfachsten Start nutzen Sie den Alexa-, Google-Home- oder Apple-Home-Hub, den Sie bereits besitzen, mit Matter-Geräten. Wenn Sie überwiegend IKEA kaufen, ist der DIRIGERA-Hub ein günstiger Einstieg. Matter-Geräte können später in der Regel zwischen kompatiblen Controllern wechseln.' },
          { q: 'Was brauche ich, um ein Smart Home zu starten?', a: 'Einen Hub oder Controller, zwei oder drei Starter-Geräte wie ein Leuchtmittel oder eine Steckdose und einen Sensor, ein stabiles Heimnetzwerk und eine Smartphone-App. Zigbee- oder Thread-Geräte brauchen zusätzlich einen Koordinator oder Border Router, den viele Hubs bereits enthalten.' },
          { q: 'Was ist das beste Smart-Home-Setup für eine kleine Wohnung?', a: 'Ein Hub in der Nähe des Routers, zwei oder drei Leuchtmittel oder Steckdosen, ein Bewegungssensor und ein Türsensor. Mieter sollten Zwischenstecker-Geräte gegenüber Wandschaltern bevorzugen und Automatisierungen wie ein nächtliches Flurlicht einrichten, bevor sie erweitern.' },
          { q: 'Cloud oder lokal für Einsteiger?', a: 'Cloud-Ökosysteme sind einfacher zu starten, aber ein Local-First-Hub hilft, Ihre Daten privat zu halten, und funktioniert offline. Wenn Datenschutz für Sie zählt, kann Ihnen ein Local-First-Start eine spätere, aufwendigere Migration ersparen – und er ist trotzdem einsteigerfreundlich.' },
          { q: 'Brauche ich einen Smart-Home-Hub?', a: 'Nicht für jedes Gerät. WLAN-Geräte funktionieren oft mit eigener App, Zigbee-Geräte brauchen aber einen Koordinator und Thread-Geräte einen Border Router. Erst ein Hub verbindet verschiedene Marken in gemeinsamen Automatisierungen.' },
          { q: 'Gibt es ein Smart-Home-Starterset für Einsteiger?', a: 'Manche Marken verkaufen Sets, Sie können aber selbst zusammenstellen: Hub, eine smarte Steckdose oder Lampe und ein Sensor. Prüfen Sie vor dem Kauf eines Sets, ob die Geräte Matter oder Zigbee nutzen und mit Ihrem Hub funktionieren.' },
          { q: 'Kann ich auch Fernseher und Klimagerät steuern?', a: 'Wenn sie eine Infrarot-Fernbedienung haben, kann ein IR-Hub wie der SwitchBot Hub Mini deren Befehle senden. Prüfen Sie vor dem Kauf, ob Ihr Modell unterstützt wird.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Home Assistant: Erste Schritte](/de/smart-home/home-assistant-getting-started) – den lokalen Hub einrichten',
          '[Der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide) – das vollständige Local-First-Bild',
          '[Beste Smart-Home-Geräte 2026](/de/smart-home/best-smart-home-devices-2026) – was man nach Kategorie kauft',
          '[Beste Smart-Home-Hubs](/de/smart-home/best-smart-home-hubs-2027) – Hubs vergleichen, bevor Sie kaufen',
          '[Was ist ein Smart Home?](/de/smart-home/what-is-a-smart-home) – zuerst die Grundlagen',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/): Preis und Funkadapter',
          '[Home-Assistant-Dokumentation zu Zigbee (ZHA)](https://www.home-assistant.io/integrations/zha/): Zigbee-Koordinatoren',
          '[Apple Support: Thread Border Router](https://support.apple.com/de-de/102078)',
          '[Google-Nest-Hilfe: Thread](https://support.google.com/googlenest/answer/9249088?hl=de)',
          '[Amazon Developer: Thread-Unterstützung](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html)',
          '[Connectivity Standards Alliance: Matter](https://csa-iot.org/all-solutions/matter/)',
          '[SwitchBot-API-Dokumentation](https://github.com/OpenWonderLabs/SwitchBotAPI): Infrarot-Geräte',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Smart Home für Einsteiger: Wo Sie 2026 starten',
      description: 'Smart Home für Anfänger: Brauchen Sie einen Hub, was kaufen Sie zuerst und wie richten Sie den ersten Raum ein? Schritt für Schritt mit lokalen Geräten.',
      url: 'https://www.promptquorum.com/de/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Smart-Home-Einrichtung' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-es.webp',
    title: 'Smart Home para Principiantes: Por Dónde Empezar en 2026',
    seoTitle: 'Smart Home para Principiantes 2026: Qué Hub y Cómo Empezar',
    intro:
      'La forma fiable de empezar un smart home en 2026 es: elegir un hub, montar una habitación, añadir unos pocos dispositivos con capacidad local y automatizar un par de rutinas antes de ampliar. Esta guía para principiantes da un camino paso a paso, recomienda un enfoque local-first por la privacidad y señala los errores que llevan a un cajón de dispositivos incompatibles.',
    metaDescription:
      '¿Nuevo en smart home? Qué comprar primero, si necesitas un hub y cómo montar una habitación con dispositivos locales y automatizaciones sencillas.',
    twitterDescription:
      '¿Nuevo en smart home? Qué necesitas, cómo elegir un hub y una configuración inicial de una habitación con dispositivos con capacidad local y un par de automatizaciones.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    audience: 'Personas que montan su primer smart home',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      'cómo empezar smart home',
      'smart home para principiantes',
      'guía inicio smart home',
      'primera configuración smart home',
      'smart home principiante 2026',
      'qué hub de smart home comprar',
      'qué necesito para un smart home',
      'smart home piso pequeño',
    ],
    leadAnswerBlock:
      '**Empieza eligiendo un hub, montando una habitación, añadiendo unos pocos dispositivos con capacidad local y automatizando un par de rutinas; luego amplía cuando funcione.** Elegir pronto un hub local-first como Home Assistant evita una migración más difícil después si la privacidad te importa.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo empiezo un smart home como principiante?',
        answer:
          'Elige un hub, empieza con una sola habitación, añade unos pocos dispositivos con capacidad local (bombillas, un sensor, un enchufe) y configura una o dos automatizaciones. Haz que eso funcione antes de ampliar. Elegir un hub local-first como Home Assistant desde el principio ayuda a mantener tus datos privados y puede ahorrarte tener que rehacer la configuración después.',
        bullets: [
          'Paso 1: elige un hub (local-first si la privacidad importa)',
          'Paso 2: empieza con una habitación',
          'Paso 3: añade unos pocos dispositivos con capacidad local',
          'Paso 4: crea una o dos automatizaciones',
          'Paso 5: añade voz/IA después, luego amplía',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Qué necesitas', anchor: 'what-you-need' },
      { label: '¿Necesitas un hub?', anchor: 'need-hub' },
      { label: 'Paso 1: Elige un hub', anchor: 'step-hub' },
      { label: 'Qué hub comprar', anchor: 'hub-choice' },
      { label: 'Paso 2: Una habitación', anchor: 'step-room' },
      { label: 'Paso 3: Añade dispositivos', anchor: 'step-devices' },
      { label: 'Configuración para un piso pequeño', anchor: 'small-apartment' },
      { label: 'Paso 4: Primeras automatizaciones', anchor: 'step-automations' },
      { label: 'Paso 5: Voz e IA después', anchor: 'step-voice' },
      { label: 'Errores comunes', anchor: 'mistakes' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Empieza un smart home eligiendo un hub, montando una habitación con unos pocos dispositivos con capacidad local, automatizando una rutina y luego ampliando.' },
      { type: 'plain-terms', content: 'El mayor error de principiante es comprar muchos dispositivos a la vez. En su lugar, elige un hub, haz funcionar una habitación con un par de dispositivos locales, configura una automatización simple y crece desde ahí. Empezar local-first ayuda a mantener tus datos privados y puede ahorrarte rehacer tu configuración después.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Elige primero un hub: un hub local-first como Home Assistant si la privacidad importa',
          'Empieza con una sola habitación, no con toda la casa',
          'Añade unos pocos dispositivos con capacidad local (bombillas Zigbee, un sensor, un enchufe)',
          'Crea una o dos automatizaciones simples para aprender cómo funciona',
          'Añade voz e IA después, una vez que lo básico sea fiable',
          'Evita el error común de comprar muchos dispositivos solo-nube por adelantado',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: '¿Qué necesitas para empezar un smart home?',
        content:
          '**Un smart home básico necesita cuatro cosas: un hub o controlador, unos pocos dispositivos, una red doméstica estable y un móvil o asistente de voz para controlarlo.** No necesitas un kit para toda la casa ni un gran presupuesto para empezar.',
        items: [
          'Un hub o controlador: el "cerebro" que conecta los dispositivos y ejecuta las automatizaciones. Puede ser una caja con Home Assistant, un altavoz o pantalla inteligente con soporte Matter, o un hub de marca como IKEA DIRIGERA.',
          'Una radio para dispositivos que no usan Wi-Fi: los dispositivos Zigbee necesitan un coordinador y los dispositivos Thread necesitan un border router. Muchos hubs ya incluyen uno; si no, un dongle USB lo añade (consulta [mejores dongles Zigbee y Thread](/es/smart-home/best-zigbee-thread-dongles-2027)).',
          'Dos o tres dispositivos iniciales: una bombilla o enchufe inteligente más un sensor de movimiento o de puerta basta para aprender cómo encaja todo.',
          'Una red doméstica estable: lo ideal es conectar el hub al router con un cable Ethernet y mantener un Wi-Fi fiable.',
          'Una app en el móvil y, opcionalmente, control por voz: la voz puede esperar hasta que lo básico funcione (consulta el Paso 5).',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: '¿Necesitas un hub de smart home?',
        content:
          '**No siempre: un dispositivo Wi-Fi suele funcionar con la app de su fabricante, mientras que Zigbee necesita un coordinador y Thread un router de borde.** Un hub compensa cuando quieres que varias marcas funcionen juntas en una sola app y con automatizaciones comunes.',
        columns: ['Tipo de dispositivo', 'Hardware extra', 'Qué implica'],
        rows: [
          { 'Tipo de dispositivo': 'Wi-Fi', 'Hardware extra': 'Sin hub aparte', 'Qué implica': 'Suele controlarse con la app del fabricante' },
          { 'Tipo de dispositivo': 'Matter por Wi-Fi', 'Hardware extra': 'Un controlador Matter', 'Qué implica': 'Un altavoz o hub lo añade a una sola app' },
          { 'Tipo de dispositivo': 'Zigbee', 'Hardware extra': 'Coordinador Zigbee', 'Qué implica': 'Incluido en muchos hubs, o en memoria USB' },
          { 'Tipo de dispositivo': 'Thread (incl. Matter)', 'Hardware extra': 'Router de borde Thread', 'Qué implica': 'Lo traen algunos altavoces, TV boxes y hubs' },
          { 'Tipo de dispositivo': 'TV o aire infrarrojo', 'Hardware extra': 'Hub de infrarrojos (IR)', 'Qué implica': 'Sustituye al mando del aparato' },
        ],
        items: [
          '**Dispositivos sueltos o hub:** los sueltos se configuran rápido, pero a menudo quedan repartidos en varias apps. Un hub los reúne y permite que un sensor active otro dispositivo.',
          '**Puedes empezar sin hub y añadirlo después.** Los dispositivos Matter se pueden añadir a un controlador compatible; elige Matter o Zigbee si piensas crecer.',
          '**Ejemplos de routers de borde Thread:** HomePod mini, HomePod (2.ª generación), Apple TV 4K (2.ª generación, o 3.ª con Ethernet), Nest Hub (2.ª generación), Nest Wifi Pro, Google TV Streamer (4K) y Echo (4.ª generación).',
          '**Si mezclas marcas:** cuántos controladores necesitas depende de cómo se conectan tus dispositivos. [Matter](https://csa-iot.org/all-solutions/matter/) se usa en varias plataformas, incluida SmartThings, así que comprueba la compatibilidad con Matter antes de comprar.',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: 'Paso 1: Elige un hub',
        content:
          '**Elige primero un hub, porque determina qué dispositivos funcionan juntos y si tu sistema corre localmente.** Por privacidad y fiabilidad sin conexión, un hub local-first como Home Assistant es el camino recomendado.',
        items: [
          'Usa Home Assistant para control local total — consulta [Home Assistant: primeros pasos](/es/smart-home/home-assistant-getting-started).',
          'Ejecútalo en una Raspberry Pi para lo básico, o en un mini PC si quieres IA local más adelante.',
          'Si solo quieres comodidad plug-and-play, un ecosistema en la nube es el arranque más fácil.',
          '[Home Assistant Green](https://www.home-assistant.io/green/) tiene un precio recomendado de 179 € con impuestos o 199 US$ sin ellos (comprobado el 19 de diciembre de 2026); el adaptador Zigbee o Thread va aparte. La suscripción opcional Home Assistant Link se recomienda para el control por voz con Google o Alexa.',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: '¿Qué hub de smart home debería comprar un principiante?',
        content:
          '**Elige tu primer hub según tu prioridad principal —privacidad, sencillez o el ecosistema que ya tienes— y no por la popularidad de la marca.** Como los dispositivos Matter normalmente se pueden mover entre controladores compatibles, esta decisión es menos definitiva que antes.',
        columns: ['Tu situación', 'Empieza con', 'Principal desventaja'],
        rows: [
          { 'Tu situación': 'La privacidad y el control sin conexión son lo más importante', 'Empieza con': 'Home Assistant en un dispositivo dedicado', 'Principal desventaja': 'Más configuración inicial que un altavoz inteligente' },
          { 'Tu situación': 'Quieres el arranque más sencillo y tienes un altavoz Echo o Nest', 'Empieza con': 'Tu Alexa o Google Home actual con dispositivos Matter', 'Principal desventaja': 'Algunas funciones dependen de la nube del fabricante' },
          { 'Tu situación': 'Usas un iPhone y quieres una app pulida y sencilla', 'Empieza con': 'Apple Home con un HomePod o Apple TV como hub doméstico', 'Principal desventaja': 'Funciona mejor con dispositivos Apple; menos opciones de dispositivos' },
          { 'Tu situación': 'Compras sobre todo dispositivos IKEA', 'Empieza con': 'Hub IKEA DIRIGERA', 'Principal desventaja': 'Funciona mejor con dispositivos IKEA' },
        ],
        items: [
          'Compara las opciones en detalle: [mejores hubs de smart home](/es/smart-home/best-smart-home-hubs-2027) y [Home Assistant vs Alexa vs Google](/es/smart-home/home-assistant-vs-alexa-vs-google).',
          'Descubre cómo afecta Matter a un cambio posterior: [Matter y control local](/es/smart-home/matter-local-control-guide).',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: 'Paso 2: Empieza con una habitación',
        content:
          '**Monta primero una sola habitación para aprender el sistema antes de escalar.** Una habitación basta para probar dispositivos, automatizaciones y fiabilidad.',
        items: [
          'Elige una habitación que uses a diario (salón o dormitorio).',
          'Haz funcionar un par de dispositivos ahí antes de comprar más.',
          'Confirma que todo responde local y fiablemente.',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: 'Paso 3: Añade unos pocos dispositivos con capacidad local',
        content:
          '**Añade un número pequeño de dispositivos con capacidad local —bombillas Zigbee, un sensor de movimiento, un enchufe— en vez de muchos aparatos solo-nube.** Esto ayuda a mantener tu configuración privada y ampliable.',
        items: [
          'Elige dispositivos Zigbee, Z-Wave o Matter para control local — consulta [mejores dispositivos de smart home 2026](/es/smart-home/best-smart-home-devices-2026).',
          'Añade un coordinador Zigbee a tu hub para los dispositivos Zigbee.',
          'Evita dispositivos que necesiten una cuenta en la nube para el control básico.',
          'Un enchufe inteligente es un buen primer dispositivo: no necesita cableado y permite controlar una lámpara que ya tienes.',
          'Antes de comprar un dispositivo Wi-Fi, comprueba qué banda Wi-Fi necesita y guarda el código de configuración de los dispositivos Matter.',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: 'Una configuración inicial para un piso pequeño',
        content:
          '**En un piso pequeño, un hub, dos o tres bombillas o enchufes, un sensor de movimiento y un sensor de puerta cubren el salón y el dormitorio.** El alcance de la radio rara vez es un problema en un espacio reducido, así que al principio puedes prescindir de repetidores.',
        items: [
          'Coloca el hub cerca del router y conéctalo por Ethernet si puedes.',
          '¿Vives de alquiler? Elige bombillas de rosca y enchufes inteligentes, y evita cambiar los interruptores de pared sin permiso del propietario.',
          'Primeras automatizaciones: una luz de pasillo con movimiento por la noche, una lámpara al atardecer y un botón de "buenas noches" que apague todo.',
          'Añade una categoría de dispositivos cada vez y comprueba que sigue siendo fiable antes de comprar más.',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: 'Paso 4: Crea tus primeras automatizaciones',
        content:
          '**Construye una o dos automatizaciones simples para aprender lo básico —por ejemplo, una luz que se enciende al atardecer.** Las automatizaciones son lo que hace una casa "inteligente" en lugar de solo controlada en remoto.',
        items: [
          'Empieza con reglas por tiempo o sensor (luz al atardecer, luz de pasillo por movimiento).',
          'Prueba cada automatización y ajústala antes de añadir más.',
          'No hace falta programar para las automatizaciones comunes en Home Assistant.',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: 'Paso 5: Añade voz e IA después',
        content:
          '**Añade voz y control por IA una vez que lo básico funcione, no el primer día.** Un asistente de voz local y un cerebro LLM son potentes pero más fáciles de añadir sobre una base estable.',
        items: [
          'Añade un asistente de voz local para control manos libres — consulta [montar un asistente de voz totalmente local](/es/smart-home/local-voice-assistant-smart-home).',
          'Añade un cerebro LLM local para control en lenguaje natural — consulta [ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide).',
          'Amplía habitación por habitación a medida que te sientas cómodo.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Errores comunes de principiante',
        content:
          '**Los mayores errores son comprar demasiado a la vez, elegir dispositivos solo-nube y saltarse la decisión del hub.** Evítalos y el resto es sencillo.',
        items: [
          'Cortar la corriente en el interruptor de la pared deja sin conexión a la bombilla inteligente. Déjalo encendido o usa un interruptor o botón inteligente. La instalación de cualquier interruptor empotrado debe hacerla un electricista cualificado.',
          'Comprar sin comprobar que el dispositivo funciona con tu hub y si alguna función exige una suscripción de pago.',
          'Saltarse la seguridad básica: instala actualizaciones, usa contraseñas únicas y activa la verificación en dos pasos cuando exista.',
        ],
        columns: ['Etapa', 'Qué comprar', 'Coste relativo'],
        rows: [
          { 'Etapa': 'Hub', 'Qué comprar': 'Hub local + coordinador Zigbee', 'Coste relativo': 'Bajo–medio' },
          { 'Etapa': 'Primera habitación', 'Qué comprar': '2–3 bombillas/interruptores Zigbee', 'Coste relativo': 'Bajo' },
          { 'Etapa': 'Sensores', 'Qué comprar': '1–2 sensores de movimiento/puerta', 'Coste relativo': 'Bajo' },
          { 'Etapa': 'Ampliar', 'Qué comprar': 'Más dispositivos locales según necesites', 'Coste relativo': 'Crece contigo' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Qué debería comprar primero para un smart home?', a: 'Compra primero un hub, idealmente uno local-first como Home Assistant, más un coordinador Zigbee y un par de bombillas o un sensor Zigbee. El hub determina qué funciona junto, así que debería ir antes que los dispositivos individuales.' },
          { q: '¿Es caro empezar un smart home?', a: 'No, si empiezas en pequeño. Un hub local y unos pocos dispositivos Zigbee en una habitación es barato, y amplías poco a poco. Los costes solo suben si compras muchos dispositivos a la vez o eliges ecosistemas premium en la nube con suscripciones.' },
          { q: '¿Necesito programar para montar un smart home?', a: 'No. Las configuraciones y automatizaciones comunes en Home Assistant y los ecosistemas en la nube se configuran mediante una interfaz gráfica. Los usuarios avanzados pueden usar YAML para automatizaciones complejas, pero es opcional para empezar.' },
          { q: '¿Cómo elijo un hub de smart home siendo principiante?', a: 'Elige según tu prioridad. Para privacidad y control sin conexión, empieza con Home Assistant. Para el arranque más sencillo, usa el hub de Alexa, Google Home o Apple Home que ya tengas con dispositivos Matter. Si compras sobre todo IKEA, el hub DIRIGERA es una entrada económica. Los dispositivos Matter normalmente se pueden mover después entre controladores compatibles.' },
          { q: '¿Qué necesito para empezar un smart home?', a: 'Un hub o controlador, dos o tres dispositivos iniciales como una bombilla o enchufe y un sensor, una red doméstica estable y una app en el móvil. Los dispositivos Zigbee o Thread también necesitan un coordinador o border router, que muchos hubs ya incluyen.' },
          { q: '¿Cuál es la mejor configuración de smart home para un piso pequeño?', a: 'Un hub cerca del router, dos o tres bombillas o enchufes, un sensor de movimiento y un sensor de puerta. Quien vive de alquiler debería preferir dispositivos enchufables a interruptores empotrados y añadir automatizaciones como una luz de pasillo nocturna antes de ampliar.' },
          { q: '¿Nube o local para principiantes?', a: 'Los ecosistemas en la nube son más fáciles de empezar, pero un hub local-first ayuda a mantener tus datos privados y funciona sin conexión. Si la privacidad te importa, empezar local-first puede ahorrarte una migración más difícil después, y sigue siendo apto para principiantes.' },
          { q: '¿Necesito un hub de smart home?', a: 'No para todos los dispositivos. Los Wi-Fi suelen funcionar con su propia app, pero Zigbee necesita un coordinador y Thread un router de borde; el hub une marcas distintas en automatizaciones comunes.' },
          { q: '¿Hay kits de inicio de smart home para principiantes?', a: 'Algunas marcas venden kits, pero puedes montar el tuyo: un hub, un enchufe o bombilla y un sensor. Antes de comprar un kit, comprueba que sus dispositivos usan Matter o Zigbee y funcionan con tu hub.' },
          { q: '¿Puedo controlar también la tele y el aire acondicionado?', a: 'Si tienen mando por infrarrojos, un hub IR como SwitchBot Hub Mini puede enviar sus órdenes. Comprueba que tu modelo es compatible antes de comprar.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Home Assistant: primeros pasos](/es/smart-home/home-assistant-getting-started) — monta el hub local',
          '[La guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide) — la imagen local-first completa',
          '[Mejores dispositivos de smart home 2026](/es/smart-home/best-smart-home-devices-2026) — qué comprar por categoría',
          '[Mejores hubs de smart home](/es/smart-home/best-smart-home-hubs-2027) — compara hubs antes de comprar',
          '[¿Qué es un smart home?](/es/smart-home/what-is-a-smart-home) — primero lo básico',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/): precio y adaptadores de radio',
          '[Documentación de Zigbee (ZHA) de Home Assistant](https://www.home-assistant.io/integrations/zha/): coordinadores Zigbee',
          '[Soporte de Apple: routers de borde Thread](https://support.apple.com/es-es/102078)',
          '[Ayuda de Google Nest: Thread](https://support.google.com/googlenest/answer/9249088?hl=es)',
          '[Amazon Developer: compatibilidad con Thread](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html)',
          '[Connectivity Standards Alliance: Matter](https://csa-iot.org/all-solutions/matter/)',
          '[Documentación de la API de SwitchBot](https://github.com/OpenWonderLabs/SwitchBotAPI): dispositivos infrarrojos',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Smart Home para Principiantes: Por Dónde Empezar en 2026',
      description: '¿Nuevo en smart home? Qué comprar primero, si necesitas un hub y cómo montar una habitación con dispositivos locales y automatizaciones sencillas.',
      url: 'https://www.promptquorum.com/es/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Configuración de smart home' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-ko.webp',
    title: '스마트홈 입문: 2026년 시작 방법 완전 가이드',
    seoTitle: '스마트홈 입문 2026: 원룸 최소 구성과 허브 고르기',
    intro:
      '2026년 스마트홈을 시작하는 안정적인 방법은 허브를 선택하고, 한 방을 구성하고, 로컬 지원 기기 몇 가지를 추가하고, 확장하기 전에 루틴 자동화 한두 개를 설정하는 것입니다. 이 입문 가이드는 단계별 경로를 제공하고, 프라이버시를 위한 로컬 우선 접근 방식을 추천하며, 호환되지 않는 기기 서랍으로 이어지는 실수를 짚어줍니다.',
    metaDescription:
      '스마트홈이 처음이라면? 원룸에서 먼저 살 것, 허브가 필요한 경우, 로컬 지원 기기와 간단한 자동화로 한 방을 구성하는 방법을 안내합니다.',
    twitterDescription:
      '스마트홈이 처음이라면? 필요한 준비물, 허브 선택법, 로컬 지원 기기와 자동화 몇 가지로 한 방을 구성하는 방법.',
    readTime: '8분 분량',
    educationalLevel: 'Beginner',
    audience: '첫 번째 스마트홈을 구성하는 사용자',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      '스마트홈 시작하는 방법',
      '스마트홈 입문',
      '스마트홈 시작 가이드',
      '첫 번째 스마트홈 설정',
      '스마트홈 초보자 2026',
      '스마트홈 허브 추천',
      '스마트홈 시작 준비물',
      '스마트홈 원룸 작은 집',
    ],
    leadAnswerBlock:
      '**허브를 선택하고, 한 방을 구성하고, 로컬 지원 기기 몇 가지를 추가하고, 루틴 자동화 몇 가지를 설정한 뒤 확장하십시오.** Home Assistant와 같은 로컬 우선 허브를 일찍 선택하면 나중에 더 어려운 마이그레이션을 피할 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: '초보자로서 스마트홈을 어떻게 시작합니까?',
        answer:
          '허브를 선택하고, 한 방만 시작하고, 로컬 지원 기기(전구, 센서, 플러그) 몇 가지를 추가하고, 자동화 한두 개를 설정하십시오. 확장하기 전에 그것이 잘 작동하도록 하십시오. 처음부터 Home Assistant와 같은 로컬 우선 허브를 선택하면 데이터를 비공개로 유지하는 데 도움이 되고 나중에 다시 설정하는 수고를 덜 수 있습니다.',
        bullets: [
          '1단계: 허브 선택(프라이버시가 중요하다면 로컬 우선)',
          '2단계: 한 방으로 시작',
          '3단계: 로컬 지원 기기 몇 가지 추가',
          '4단계: 자동화 한두 개 만들기',
          '5단계: 이후 음성/AI 추가, 그 다음 확장',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '필요한 준비물', anchor: 'what-you-need' },
      { label: '허브가 꼭 필요할까?', anchor: 'need-hub' },
      { label: '1단계: 허브 선택', anchor: 'step-hub' },
      { label: '어떤 허브를 살까', anchor: 'hub-choice' },
      { label: '2단계: 한 방으로 시작', anchor: 'step-room' },
      { label: '3단계: 기기 추가', anchor: 'step-devices' },
      { label: '작은 집 구성', anchor: 'small-apartment' },
      { label: '4단계: 첫 번째 자동화', anchor: 'step-automations' },
      { label: '5단계: 이후 음성·AI', anchor: 'step-voice' },
      { label: '흔한 실수', anchor: 'mistakes' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '허브를 선택하고, 로컬 지원 기기 몇 가지로 한 방을 구성하고, 루틴 자동화 하나를 설정한 뒤 확장하는 것으로 스마트홈을 시작하십시오.' },
      { type: 'plain-terms', content: '초보자의 가장 큰 실수는 한꺼번에 기기를 많이 구매하는 것입니다. 대신 허브를 선택하고, 로컬 기기 한두 개로 한 방을 작동시키고, 간단한 자동화를 설정한 뒤 거기서부터 성장하십시오. 로컬 우선으로 시작하면 데이터를 비공개로 유지하는 데 도움이 되고 나중에 설정을 다시 하는 수고를 덜 수 있습니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '허브를 먼저 선택하십시오: 프라이버시가 중요하다면 Home Assistant와 같은 로컬 우선 허브',
          '집 전체가 아닌 한 방으로 시작하십시오',
          '로컬 지원 기기 몇 가지를 추가하십시오(Zigbee 전구, 센서, 플러그)',
          '작동 방식을 익히기 위해 간단한 자동화 한두 개를 만드십시오',
          '기본이 안정적으로 작동하면 이후 음성·AI를 추가하십시오',
          '미리 클라우드 전용 기기를 많이 구매하는 흔한 실수를 피하십시오',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: '스마트홈을 시작하려면 무엇이 필요합니까?',
        content:
          '**기본 스마트홈에는 허브 또는 컨트롤러, 기기 몇 개, 안정적인 가정 네트워크, 그리고 제어할 스마트폰이나 음성 어시스턴트의 네 가지가 필요합니다.** 시작하는 데 집 전체 키트나 큰 예산은 필요하지 않습니다.',
        items: [
          '허브 또는 컨트롤러 — 기기를 연결하고 자동화를 실행하는 "두뇌"입니다. Home Assistant 기기, Matter를 지원하는 스마트 스피커나 디스플레이, 또는 IKEA DIRIGERA 같은 브랜드 허브가 될 수 있습니다.',
          'Wi-Fi가 아닌 기기를 위한 무선 장치 — Zigbee 기기에는 코디네이터가, Thread 기기에는 보더 라우터가 필요합니다. 많은 허브에 이미 포함되어 있으며, 그렇지 않다면 USB 동글로 추가할 수 있습니다([최고의 Zigbee·Thread 동글](/ko/smart-home/best-zigbee-thread-dongles-2027) 참조).',
          '입문용 기기 두세 개 — 스마트 전구 또는 플러그 하나와 동작 센서 또는 도어 센서 하나면 전체가 어떻게 맞물리는지 익히기에 충분합니다.',
          '안정적인 가정 네트워크 — 가능하면 허브를 이더넷 케이블로 공유기에 연결하고 Wi-Fi를 안정적으로 유지하십시오.',
          '스마트폰 앱, 그리고 선택 사항으로 음성 제어 — 음성은 기본이 작동할 때까지 미뤄도 됩니다(5단계 참조).',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: '스마트홈 허브가 꼭 필요합니까?',
        content:
          '**항상 필요한 것은 아닙니다. Wi-Fi 기기는 제조사 앱으로 쓰는 경우가 많지만, Zigbee 기기에는 코디네이터가, Thread 기기에는 보더 라우터가 필요합니다.** 여러 브랜드 기기를 하나의 앱과 공통 자동화로 묶고 싶을 때 허브가 유용합니다.',
        columns: ['기기 유형', '추가 하드웨어', '의미'],
        rows: [
          { '기기 유형': 'Wi-Fi', '추가 하드웨어': '별도 허브 불필요', '의미': '제조사 앱으로 제어하는 경우가 많음' },
          { '기기 유형': 'Wi-Fi 방식 Matter', '추가 하드웨어': 'Matter 컨트롤러', '의미': '스피커나 허브로 한 앱에 추가' },
          { '기기 유형': 'Zigbee', '추가 하드웨어': 'Zigbee 코디네이터', '의미': '여러 허브에 내장, 또는 USB 동글' },
          { '기기 유형': 'Thread(Matter 포함)', '추가 하드웨어': 'Thread 보더 라우터', '의미': '일부 스피커, TV 박스, 허브에 내장' },
          { '기기 유형': '적외선 TV·에어컨', '추가 하드웨어': '적외선(IR) 허브', '의미': '가전 리모컨 역할을 대신함' },
        ],
        items: [
          '**단독 기기와 허브의 차이:** 단독 기기는 설정이 빠르지만 앱이 여러 개로 나뉘기 쉽습니다. 허브로 묶으면 한 센서가 다른 기기를 작동시킬 수 있습니다.',
          '**허브 없이 시작한 뒤 나중에 추가할 수 있습니다.** Matter 기기는 호환 컨트롤러에 추가할 수 있으므로, 확장 계획이 있다면 Matter나 Zigbee를 고르십시오.',
          '**Thread 보더 라우터 예시:** HomePod mini, HomePod(2세대), Apple TV 4K(2세대, 또는 3세대 이더넷 모델), Nest Hub(2세대), Nest Wifi Pro, Google TV Streamer(4K), Echo(4세대).',
          '**여러 브랜드를 섞을 때:** 필요한 컨트롤러 수는 기기의 통신 방식에 따라 다릅니다. [Matter](https://csa-iot.org/all-solutions/matter/)는 SmartThings를 포함한 여러 플랫폼에서 사용되므로, 구매 전 Matter 지원 여부를 확인하십시오.',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: '1단계: 허브 선택',
        content:
          '**허브를 먼저 선택하십시오. 어떤 기기가 함께 작동하는지와 시스템이 로컬로 실행되는지 여부가 결정되기 때문입니다.** 프라이버시와 오프라인 신뢰성을 위해 Home Assistant와 같은 로컬 우선 허브가 권장 경로입니다.',
        items: [
          '완전한 로컬 제어를 위해 Home Assistant를 사용하십시오 — [Home Assistant 시작 가이드](/ko/smart-home/home-assistant-getting-started)를 참조하십시오.',
          '기본 사양에는 Raspberry Pi, 나중에 로컬 AI를 원한다면 미니 PC에서 실행하십시오.',
          '플러그-앤-플레이 편의성만 원한다면 클라우드 에코시스템이 가장 쉬운 출발점입니다.',
          '[Home Assistant Green](https://www.home-assistant.io/green/)의 권장 소비자가는 세금 별도 199달러입니다(2026년 12월 19일 확인). Zigbee·Thread 어댑터는 별도이며 국내 판매가는 다를 수 있습니다. Google이나 Alexa 음성 제어에는 선택형 구독 서비스 Home Assistant Link가 권장됩니다.',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: '입문자는 어떤 스마트홈 허브를 사야 합니까?',
        content:
          '**첫 허브는 브랜드 인지도가 아니라 가장 중요한 우선순위, 즉 프라이버시, 단순함, 이미 가진 에코시스템에 따라 고르십시오.** Matter 기기는 보통 호환되는 컨트롤러 사이에서 옮길 수 있으므로 이 선택은 예전만큼 영구적이지 않습니다.',
        columns: ['상황', '추천 시작', '주요 단점'],
        rows: [
          { '상황': '프라이버시와 오프라인 제어가 가장 중요함', '추천 시작': '전용 기기에서 Home Assistant 실행', '주요 단점': '스마트 스피커보다 초기 설정이 많음' },
          { '상황': '가장 간단한 시작을 원하고 Echo나 Nest 스피커가 있음', '추천 시작': '이미 가진 Alexa 또는 Google Home과 Matter 기기', '주요 단점': '일부 기능이 업체 클라우드에 의존함' },
          { '상황': 'iPhone을 쓰고 세련되고 단순한 앱을 원함', '추천 시작': 'HomePod 또는 Apple TV를 홈 허브로 쓰는 Apple Home', '주요 단점': 'Apple 기기와 가장 잘 맞고 기기 선택지가 적음' },
          { '상황': '주로 IKEA 기기를 구매함', '추천 시작': 'IKEA DIRIGERA 허브', '주요 단점': 'IKEA 기기와 가장 잘 작동함' },
        ],
        items: [
          '옵션을 자세히 비교해 보십시오: [최고의 스마트홈 허브](/ko/smart-home/best-smart-home-hubs-2027), [Home Assistant vs Alexa vs Google](/ko/smart-home/home-assistant-vs-alexa-vs-google).',
          '나중에 갈아타는 데 Matter가 미치는 영향은 [Matter와 로컬 제어](/ko/smart-home/matter-local-control-guide)에서 확인하십시오.',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: '2단계: 한 방으로 시작',
        content:
          '**확장하기 전에 시스템을 익히기 위해 먼저 한 방을 구성하십시오.** 한 방으로도 기기, 자동화, 신뢰성을 테스트하기에 충분합니다.',
        items: [
          '매일 사용하는 방(거실 또는 침실)을 선택하십시오.',
          '더 많이 구매하기 전에 기기 한두 개가 그 방에서 작동하도록 하십시오.',
          '모든 것이 로컬에서 안정적으로 반응하는지 확인하십시오.',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: '3단계: 로컬 지원 기기 몇 가지 추가',
        content:
          '**클라우드 전용 기기를 많이 구매하는 대신 로컬 지원 기기(Zigbee 전구, 동작 센서, 플러그) 몇 가지를 추가하십시오.** 이렇게 하면 설정을 프라이빗하고 확장 가능하게 유지하는 데 도움이 됩니다.',
        items: [
          '로컬 제어를 위해 Zigbee, Z-Wave 또는 Matter 기기를 선택하십시오 — [2026 최고의 스마트홈 기기](/ko/smart-home/best-smart-home-devices-2026)를 참조하십시오.',
          'Zigbee 기기를 위해 허브에 Zigbee 코디네이터를 추가하십시오.',
          '기본 제어에 클라우드 계정이 필요한 기기는 피하십시오.',
          '첫 기기로는 스마트 플러그가 간편합니다. 배선 작업 없이 기존 조명을 켜고 끌 수 있습니다.',
          'Wi-Fi 기기를 사기 전에 필요한 Wi-Fi 주파수 대역을 확인하고, Matter 기기의 설정 코드는 보관하십시오.',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: '작은 집을 위한 입문 구성',
        content:
          '**작은 집에서는 허브 하나, 전구나 플러그 두세 개, 동작 센서와 도어 센서 하나씩이면 거실과 침실을 충분히 커버할 수 있습니다.** 좁은 공간에서는 무선 도달 거리가 문제가 되는 경우가 드물어 처음에는 리피터를 생략해도 됩니다.',
        items: [
          '허브는 공유기 가까이에 두고 가능하면 이더넷으로 연결하십시오.',
          '월세 거주라면 돌려 끼우는 전구와 콘센트에 꽂는 스마트 플러그를 고르고, 집주인의 허락 없이 벽 스위치를 교체하지 마십시오.',
          '첫 자동화: 밤에 동작 감지 시 복도 조명, 일몰 시 조명 켜기, 모든 기기를 끄는 "잘 자요" 버튼 하나.',
          '한 번에 한 가지 기기 종류만 추가하고, 더 구매하기 전에 안정적으로 작동하는지 확인하십시오.',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: '4단계: 첫 번째 자동화 만들기',
        content:
          '**기본을 익히기 위해 간단한 자동화 한두 개를 만드십시오(예: 일몰 시 켜지는 조명).** 자동화가 집을 단순히 원격 제어되는 것이 아닌 "스마트"하게 만드는 것입니다.',
        items: [
          '시간 또는 센서 기반 규칙으로 시작하십시오(일몰 시 조명, 동작 감지 시 복도 조명).',
          '더 많이 추가하기 전에 각 자동화를 테스트하고 조정하십시오.',
          'Home Assistant의 일반적인 자동화에는 프로그래밍이 필요하지 않습니다.',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: '5단계: 이후 음성·AI 추가',
        content:
          '**첫날이 아니라 기본이 작동한 후에 음성 및 AI 제어를 추가하십시오.** 로컬 음성 어시스턴트와 LLM 두뇌는 강력하지만 안정적인 기반 위에 추가하는 것이 더 쉽습니다.',
        items: [
          '핸즈프리 제어를 위해 로컬 음성 어시스턴트를 추가하십시오 — [완전 로컬 음성 어시스턴트 구축](/ko/smart-home/local-voice-assistant-smart-home)을 참조하십시오.',
          '자연어 제어를 위해 로컬 LLM 두뇌를 추가하십시오 — [로컬 LLM으로 스마트홈 운영](/ko/smart-home/local-llm-smart-home-complete-guide)을 참조하십시오.',
          '편안함을 느낄 때마다 방 단위로 확장하십시오.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: '흔한 초보자 실수',
        content:
          '**가장 큰 실수는 한꺼번에 너무 많이 구매하고, 클라우드 전용 기기를 선택하고, 허브 결정을 건너뛰는 것입니다.** 이를 피하면 나머지는 간단합니다.',
        items: [
          '벽 스위치로 전원을 끄면 스마트 전구도 제어할 수 없습니다. 스위치는 켜 두거나 스마트 스위치·버튼을 사용하십시오. 벽면 매립형 스위치는 자격을 갖춘 전기 기술자에게 설치를 맡기십시오.',
          '보유한 허브와 호환되는지, 유료 구독이 필요한 기능이 있는지 확인하지 않고 구매하는 것.',
          '기본 보안 생략: 업데이트를 설치하고, 고유한 비밀번호를 쓰고, 지원하면 2단계 인증을 켜십시오.',
        ],
        columns: ['단계', '구매 항목', '상대적 비용'],
        rows: [
          { '단계': '허브', '구매 항목': '로컬 허브 + Zigbee 코디네이터', '상대적 비용': '저~중' },
          { '단계': '첫 번째 방', '구매 항목': 'Zigbee 전구/스위치 2~3개', '상대적 비용': '저' },
          { '단계': '센서', '구매 항목': '동작/도어 센서 1~2개', '상대적 비용': '저' },
          { '단계': '확장', '구매 항목': '필요에 따라 로컬 기기 추가', '상대적 비용': '함께 성장' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '스마트홈을 위해 무엇을 먼저 구매해야 합니까?', a: '먼저 허브를 구매하십시오. 이상적으로는 Home Assistant와 같은 로컬 우선 허브와 Zigbee 코디네이터 그리고 Zigbee 전구나 센서 한두 개입니다. 허브가 무엇이 함께 작동하는지를 결정하므로 개별 기기보다 먼저 선택해야 합니다.' },
          { q: '스마트홈 시작이 비쌉니까?', a: '작게 시작하면 그렇지 않습니다. 로컬 허브와 한 방의 Zigbee 기기 몇 개는 저렴하며 점진적으로 확장할 수 있습니다. 비용은 한꺼번에 많은 기기를 구매하거나 구독이 포함된 프리미엄 클라우드 에코시스템을 선택할 때만 높아집니다.' },
          { q: '스마트홈 구성에 프로그래밍이 필요합니까?', a: '아닙니다. Home Assistant 및 클라우드 에코시스템의 일반적인 설정과 자동화는 그래픽 인터페이스를 통해 구성됩니다. 고급 사용자는 복잡한 자동화에 YAML을 사용할 수 있지만 시작하기 위해서는 선택 사항입니다.' },
          { q: '초보자는 스마트홈 허브를 어떻게 고릅니까?', a: '우선순위에 따라 고르십시오. 프라이버시와 오프라인 제어가 중요하다면 Home Assistant로 시작하십시오. 가장 간단한 시작을 원한다면 이미 가진 Alexa, Google Home 또는 Apple Home 허브에 Matter 기기를 연결하십시오. 주로 IKEA 제품을 산다면 DIRIGERA 허브가 저렴한 진입점입니다. Matter 기기는 보통 나중에 호환되는 컨트롤러 사이에서 옮길 수 있습니다.' },
          { q: '스마트홈을 시작하려면 무엇이 필요합니까?', a: '허브 또는 컨트롤러, 전구나 플러그와 센서 같은 입문용 기기 두세 개, 안정적인 가정 네트워크, 스마트폰 앱이 필요합니다. Zigbee 또는 Thread 기기에는 코디네이터나 보더 라우터도 필요한데, 많은 허브에 이미 포함되어 있습니다.' },
          { q: '작은 집에 가장 좋은 스마트홈 구성은 무엇입니까?', a: '공유기 근처의 허브 하나, 전구나 플러그 두세 개, 동작 센서 하나, 도어 센서 하나입니다. 월세 거주자는 벽 스위치보다 콘센트에 꽂는 기기를 선택하고, 확장하기 전에 밤에 복도 조명을 켜는 것 같은 자동화를 추가하는 것이 좋습니다.' },
          { q: '초보자에게는 클라우드가 낫습니까, 로컬이 낫습니까?', a: '클라우드 에코시스템이 시작하기 더 쉽지만 로컬 우선 허브는 데이터를 비공개로 유지하는 데 도움이 되고 오프라인에서도 작동합니다. 프라이버시가 중요하다면 로컬 우선으로 시작하면 나중에 더 어려운 마이그레이션을 덜 수 있으며 여전히 초보자에게도 적합합니다.' },
          { q: '스마트홈 허브가 꼭 필요합니까?', a: '모든 기기에 필요한 것은 아닙니다. Wi-Fi 기기는 전용 앱으로 쓰는 경우가 많지만 Zigbee는 코디네이터, Thread는 보더 라우터가 필요합니다. 여러 브랜드를 함께 자동화할 때 허브가 유용합니다.' },
          { q: '원룸 스마트홈 스타터 키트가 필요합니까, 뭘 먼저 사야 합니까?', a: '키트가 꼭 필요하지는 않습니다. 브랜드별 키트도 있지만 허브, 스마트 플러그나 전구, 센서 하나로 직접 구성할 수 있습니다. 키트를 사기 전에 Matter나 Zigbee를 지원하고 허브와 호환되는지 확인하십시오.' },
          { q: 'TV와 에어컨도 제어할 수 있습니까?', a: '적외선 리모컨을 쓰는 가전이라면 SwitchBot Hub Mini 같은 적외선 허브가 리모컨 신호를 보낼 수 있습니다. 구매 전에 지원 여부를 확인하십시오.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Home Assistant 시작 가이드](/ko/smart-home/home-assistant-getting-started) — 로컬 허브 구성',
          '[로컬 스마트홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide) — 로컬 우선 완전한 그림',
          '[2026 최고의 스마트홈 기기](/ko/smart-home/best-smart-home-devices-2026) — 카테고리별 구매 가이드',
          '[최고의 스마트홈 허브](/ko/smart-home/best-smart-home-hubs-2027) — 구매 전에 허브 비교',
          '[스마트홈이란?](/ko/smart-home/what-is-a-smart-home) — 기초부터',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/): 가격 및 무선 어댑터',
          '[Home Assistant Zigbee(ZHA) 문서](https://www.home-assistant.io/integrations/zha/): Zigbee 코디네이터',
          '[Apple 지원: Thread 보더 라우터](https://support.apple.com/en-us/102078) (영문)',
          '[Google Nest 고객센터: Thread](https://support.google.com/googlenest/answer/9249088?hl=ko)',
          '[Amazon Developer: Thread 지원](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html) (영문)',
          '[Connectivity Standards Alliance: Matter](https://csa-iot.org/all-solutions/matter/)',
          '[SwitchBot API 문서](https://github.com/OpenWonderLabs/SwitchBotAPI): 적외선 가전',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '스마트홈 입문: 2026년 시작 방법 완전 가이드',
      description: '스마트홈이 처음이라면? 원룸에서 먼저 살 것, 허브가 필요한 경우, 로컬 지원 기기와 간단한 자동화로 한 방을 구성하는 방법을 안내합니다.',
      url: 'https://www.promptquorum.com/ko/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: '스마트홈 설정' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-fr.webp',
    title: 'Maison Connectée pour Débutants : Par Où Commencer en 2026',
    seoTitle: 'Maison Connectée Débutant 2026 : Quel Hub, Où Commencer',
    intro:
      'La façon fiable de démarrer une maison connectée en 2026 est : choisir un hub, configurer une pièce, ajouter quelques appareils à capacité locale et automatiser quelques routines avant d\'étendre. Ce guide débutant donne un parcours pas à pas, recommande une approche local-first pour la confidentialité et signale les erreurs qui mènent à un tiroir d\'appareils incompatibles.',
    metaDescription:
      'Maison connectée pour débutant : quoi acheter en premier, faut-il un hub et comment démarrer sans abonnement obligatoire, pièce par pièce, en local.',
    twitterDescription:
      'Nouveau dans la maison connectée ? Ce qu\'il faut, comment choisir un hub et une installation de départ pour une pièce avec des appareils à capacité locale et quelques automatisations.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    audience: 'Personnes montant leur première maison connectée',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      'comment démarrer maison connectée',
      'maison connectée pour débutants',
      'guide démarrage maison connectée',
      'première configuration maison connectée',
      'débutant maison connectée 2026',
      'quel hub maison connectée acheter',
      'que faut-il pour une maison connectée',
      'maison connectée petit appartement',
    ],
    leadAnswerBlock:
      '**Commencez par choisir un hub, configurer une pièce, ajouter quelques appareils à capacité locale et automatiser quelques routines — puis étendez une fois que ça fonctionne.** Choisir tôt un hub local-first comme Home Assistant évite une migration plus difficile plus tard si la confidentialité vous importe.',
    quickAnswerTop: {
      fr: {
        question: 'Comment démarrer une maison connectée en tant que débutant ?',
        answer:
          'Choisissez un hub, commencez par une seule pièce, ajoutez quelques appareils à capacité locale (ampoules, un capteur, une prise) et configurez une ou deux automatisations. Faites fonctionner cela avant d\'étendre. Choisir un hub local-first comme Home Assistant dès le départ aide à garder vos données privées et peut vous éviter de refaire votre installation plus tard.',
        bullets: [
          'Étape 1 : choisir un hub (local-first si la confidentialité compte)',
          'Étape 2 : commencer par une pièce',
          'Étape 3 : ajouter quelques appareils à capacité locale',
          'Étape 4 : créer une ou deux automatisations',
          'Étape 5 : ajouter voix/IA plus tard, puis étendre',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Ce qu\'il vous faut', anchor: 'what-you-need' },
      { label: 'Faut-il un hub ?', anchor: 'need-hub' },
      { label: 'Étape 1 : Choisir un hub', anchor: 'step-hub' },
      { label: 'Quel hub acheter', anchor: 'hub-choice' },
      { label: 'Étape 2 : Une pièce', anchor: 'step-room' },
      { label: 'Étape 3 : Ajouter des appareils', anchor: 'step-devices' },
      { label: 'Installation pour petit appartement', anchor: 'small-apartment' },
      { label: 'Étape 4 : Premières automatisations', anchor: 'step-automations' },
      { label: 'Étape 5 : Voix et IA plus tard', anchor: 'step-voice' },
      { label: 'Erreurs fréquentes', anchor: 'mistakes' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Démarrez une maison connectée en choisissant un hub, en configurant une pièce avec quelques appareils à capacité locale, en automatisant une routine, puis en étendant.' },
      { type: 'plain-terms', content: 'La plus grosse erreur de débutant est d\'acheter beaucoup d\'appareils d\'un coup. Choisissez plutôt un hub, faites fonctionner une pièce avec deux ou trois appareils locaux, configurez une automatisation simple et grandissez à partir de là. Démarrer en local-first aide à garder vos données privées et peut vous éviter de refaire votre installation plus tard.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Choisissez d\'abord un hub — un hub local-first comme Home Assistant si la confidentialité compte',
          'Commencez par une seule pièce, pas toute la maison',
          'Ajoutez quelques appareils à capacité locale (ampoules Zigbee, un capteur, une prise)',
          'Créez une ou deux automatisations simples pour apprendre comment ça marche',
          'Ajoutez voix et IA plus tard, une fois les bases fiables',
          'Évitez l\'erreur fréquente d\'acheter d\'avance beaucoup d\'appareils tout-cloud',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'De quoi avez-vous besoin pour démarrer une maison connectée ?',
        content:
          '**Une maison connectée de base demande quatre choses : un hub ou contrôleur, quelques appareils, un réseau domestique stable et un téléphone ou un assistant vocal pour la piloter.** Vous n\'avez besoin ni d\'un kit pour toute la maison ni d\'un gros budget pour commencer.',
        items: [
          'Un hub ou contrôleur — le « cerveau » qui relie les appareils et exécute les automatisations. Ce peut être un boîtier Home Assistant, une enceinte ou un écran connecté compatible Matter, ou un hub de marque comme IKEA DIRIGERA.',
          'Une radio pour les appareils non Wi-Fi — les appareils Zigbee ont besoin d\'un coordinateur et les appareils Thread d\'un routeur de bordure (border router). De nombreux hubs en intègrent un ; sinon une clé USB l\'ajoute (voir [meilleures clés Zigbee et Thread](/fr/smart-home/best-zigbee-thread-dongles-2027)).',
          'Deux ou trois appareils de départ — une ampoule ou une prise connectée plus un capteur de mouvement ou de porte suffisent pour comprendre comment tout s\'articule.',
          'Un réseau domestique stable — idéalement, reliez le hub à votre routeur par câble Ethernet et gardez un Wi-Fi fiable.',
          'Une application mobile, et éventuellement la commande vocale — la voix peut attendre que les bases fonctionnent (voir l\'étape 5).',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: 'Faut-il un hub pour une maison connectée ?',
        content:
          '**Pas toujours : un appareil Wi-Fi fonctionne souvent avec l\'application de son fabricant, alors que Zigbee exige un coordinateur et Thread un routeur de bordure.** Un hub devient utile quand vous voulez réunir plusieurs marques dans une application et des automatisations communes.',
        columns: ['Type d\'appareil', 'Matériel en plus', 'Ce que cela change'],
        rows: [
          { 'Type d\'appareil': 'Wi-Fi', 'Matériel en plus': 'Pas de hub séparé', 'Ce que cela change': 'Souvent piloté par l\'application du fabricant' },
          { 'Type d\'appareil': 'Matter sur Wi-Fi', 'Matériel en plus': 'Un contrôleur Matter', 'Ce que cela change': 'Une enceinte ou un hub l\'ajoute à une application' },
          { 'Type d\'appareil': 'Zigbee', 'Matériel en plus': 'Coordinateur Zigbee', 'Ce que cela change': 'Intégré à de nombreux hubs, ou clé USB' },
          { 'Type d\'appareil': 'Thread (dont Matter)', 'Matériel en plus': 'Routeur de bordure Thread', 'Ce que cela change': 'Présent dans certaines enceintes, box et hubs' },
          { 'Type d\'appareil': 'TV/clim infrarouge', 'Matériel en plus': 'Hub infrarouge', 'Ce que cela change': 'Remplace la télécommande de l\'appareil' },
        ],
        items: [
          '**Appareils autonomes ou hub :** les appareils autonomes s\'installent vite mais se répartissent souvent entre plusieurs applications. Un hub les regroupe et permet à un capteur d\'en commander un autre.',
          '**Vous pouvez commencer sans hub et l\'ajouter ensuite.** Les appareils Matter peuvent être ajoutés à un contrôleur compatible : choisissez Matter ou Zigbee si vous comptez agrandir.',
          '**Exemples de routeurs de bordure Thread :** HomePod mini, HomePod (2e génération), Apple TV 4K (2e génération, ou 3e génération avec Ethernet), Nest Hub (2e génération), Nest Wifi Pro, Google TV Streamer (4K) et Echo (4e génération).',
          '**Mélanger les marques :** le nombre de contrôleurs nécessaires dépend du mode de connexion de vos appareils. [Matter](https://csa-iot.org/all-solutions/matter/) est utilisé sur plusieurs plateformes, dont SmartThings : vérifiez la prise en charge de Matter avant d\'acheter.',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: 'Étape 1 : Choisir un hub',
        content:
          '**Choisissez d\'abord un hub, car il détermine quels appareils fonctionnent ensemble et si votre système tourne localement.** Pour la confidentialité et la fiabilité hors ligne, un hub local-first comme Home Assistant est le parcours recommandé.',
        items: [
          'Utilisez Home Assistant pour un contrôle local complet — voir [Home Assistant : premiers pas](/fr/smart-home/home-assistant-getting-started).',
          'Exécutez-le sur une Raspberry Pi pour les bases, ou sur un mini-PC si vous voulez de l\'IA locale plus tard.',
          'Si vous voulez juste la commodité prête à l\'emploi, un écosystème cloud est le démarrage le plus facile.',
          '[Home Assistant Green](https://www.home-assistant.io/green/) a un prix public conseillé de 179 € taxes comprises (vérifié le 19 décembre 2026) ; un adaptateur Zigbee ou Thread est en plus. L\'abonnement facultatif Home Assistant Link est recommandé pour la commande vocale Google ou Alexa.',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: 'Quel hub de maison connectée un débutant doit-il acheter ?',
        content:
          '**Choisissez votre premier hub selon votre priorité principale — confidentialité, simplicité ou écosystème que vous possédez déjà — et non selon la popularité d\'une marque.** Comme les appareils Matter peuvent généralement passer d\'un contrôleur compatible à un autre, ce choix est moins définitif qu\'avant.',
        columns: ['Votre situation', 'Commencer avec', 'Principal compromis'],
        rows: [
          { 'Votre situation': 'La confidentialité et le contrôle hors ligne comptent le plus', 'Commencer avec': 'Home Assistant sur un appareil dédié', 'Principal compromis': 'Plus de configuration initiale qu\'avec une enceinte connectée' },
          { 'Votre situation': 'Vous voulez le démarrage le plus simple et possédez une enceinte Echo ou Nest', 'Commencer avec': 'Votre Alexa ou Google Home existant avec des appareils Matter', 'Principal compromis': 'Certaines fonctions dépendent du cloud du fabricant' },
          { 'Votre situation': 'Vous utilisez un iPhone et voulez une application soignée et simple', 'Commencer avec': 'Apple Home avec un HomePod ou une Apple TV comme hub domestique', 'Principal compromis': 'Fonctionne mieux avec les appareils Apple ; moins de choix d\'appareils' },
          { 'Votre situation': 'Vous achetez surtout des appareils IKEA', 'Commencer avec': 'Hub IKEA DIRIGERA', 'Principal compromis': 'Fonctionne mieux avec les appareils IKEA' },
        ],
        items: [
          'Comparez les options en détail : [meilleurs hubs de maison connectée](/fr/smart-home/best-smart-home-hubs-2027) et [Home Assistant vs Alexa vs Google](/fr/smart-home/home-assistant-vs-alexa-vs-google).',
          'Découvrez comment Matter influence un changement ultérieur : [Matter et contrôle local](/fr/smart-home/matter-local-control-guide).',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: 'Étape 2 : Commencer par une pièce',
        content:
          '**Configurez d\'abord une seule pièce pour apprendre le système avant de passer à l\'échelle.** Une pièce suffit pour tester appareils, automatisations et fiabilité.',
        items: [
          'Choisissez une pièce que vous utilisez quotidiennement (salon ou chambre).',
          'Faites fonctionner deux ou trois appareils là avant d\'en acheter d\'autres.',
          'Confirmez que tout répond localement et de façon fiable.',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: 'Étape 3 : Ajouter quelques appareils à capacité locale',
        content:
          '**Ajoutez un petit nombre d\'appareils à capacité locale — ampoules Zigbee, un capteur de mouvement, une prise — plutôt que beaucoup d\'appareils tout-cloud.** Cela aide à garder votre installation privée et extensible.',
        items: [
          'Choisissez des appareils Zigbee, Z-Wave ou Matter pour le contrôle local — voir [meilleurs appareils de maison connectée 2026](/fr/smart-home/best-smart-home-devices-2026).',
          'Ajoutez un coordinateur Zigbee à votre hub pour les appareils Zigbee.',
          'Évitez les appareils qui nécessitent un compte cloud pour le contrôle de base.',
          'Une prise connectée est un premier appareil facile : aucun câblage, et une lampe existante devient pilotable.',
          'Avant d\'acheter un appareil Wi-Fi, vérifiez la bande Wi-Fi qu\'il demande et conservez le code de configuration des appareils Matter.',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: 'Une installation de départ pour un petit appartement',
        content:
          '**Dans un petit appartement, un hub, deux ou trois ampoules ou prises, un capteur de mouvement et un capteur de porte couvrent le salon et la chambre.** La portée radio est rarement un problème dans un petit espace ; vous pouvez donc vous passer de répéteurs au début.',
        items: [
          'Placez le hub près de votre routeur et reliez-le par Ethernet si possible.',
          'Locataire ? Choisissez des ampoules à visser et des prises connectées à brancher, et évitez de remplacer des interrupteurs muraux sans l\'accord de votre propriétaire.',
          'Premières automatisations : une lumière de couloir déclenchée par le mouvement la nuit, une lampe au coucher du soleil et un bouton « bonne nuit » qui éteint tout.',
          'Ajoutez une catégorie d\'appareils à la fois et vérifiez qu\'elle reste fiable avant d\'en acheter d\'autres.',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: 'Étape 4 : Créer vos premières automatisations',
        content:
          '**Construisez une ou deux automatisations simples pour apprendre les bases — par exemple, une lumière qui s\'allume au coucher du soleil.** Les automatisations sont ce qui rend une maison « connectée » plutôt que simplement télécommandée.',
        items: [
          'Commencez par des règles temporelles ou de capteur (lumière au coucher du soleil, lumière de couloir déclenchée par le mouvement).',
          'Testez chaque automatisation et ajustez-la avant d\'en ajouter d\'autres.',
          'Aucune programmation n\'est requise pour les automatisations courantes dans Home Assistant.',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: 'Étape 5 : Ajouter voix et IA plus tard',
        content:
          '**Ajoutez la voix et le contrôle par IA une fois que les bases fonctionnent, pas dès le premier jour.** Un assistant vocal local et un cerveau LLM sont puissants mais plus faciles à ajouter sur une base stable.',
        items: [
          'Ajoutez un assistant vocal local pour un contrôle mains libres — voir [construire un assistant vocal entièrement local](/fr/smart-home/local-voice-assistant-smart-home).',
          'Ajoutez un cerveau LLM local pour un contrôle en langage naturel — voir [faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide).',
          'Étendez pièce par pièce à mesure que vous prenez de l\'assurance.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Erreurs fréquentes de débutant',
        content:
          '**Les plus grosses erreurs sont d\'acheter trop d\'un coup, de choisir des appareils tout-cloud et de sauter la décision du hub.** Évitez-les et le reste est simple.',
        items: [
          'Couper le courant à l\'interrupteur mural rend aussi l\'ampoule connectée injoignable. Laissez l\'interrupteur allumé, ou utilisez un interrupteur ou un bouton connecté. Faites installer tout interrupteur encastré par un électricien qualifié.',
          'Acheter sans vérifier que l\'appareil fonctionne avec votre hub et si certaines fonctions exigent un abonnement payant.',
          'Négliger la sécurité de base : installer les mises à jour, utiliser des mots de passe uniques et activer la double authentification quand elle existe.',
        ],
        columns: ['Étape', 'Quoi acheter', 'Coût relatif'],
        rows: [
          { 'Étape': 'Hub', 'Quoi acheter': 'Hub local + coordinateur Zigbee', 'Coût relatif': 'Faible–moyen' },
          { 'Étape': 'Première pièce', 'Quoi acheter': '2–3 ampoules/interrupteurs Zigbee', 'Coût relatif': 'Faible' },
          { 'Étape': 'Capteurs', 'Quoi acheter': '1–2 capteurs de mouvement/porte', 'Coût relatif': 'Faible' },
          { 'Étape': 'Étendre', 'Quoi acheter': 'D\'autres appareils locaux au besoin', 'Coût relatif': 'Grandit avec vous' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Que devrais-je acheter en premier pour une maison connectée ?', a: 'Achetez d\'abord un hub, idéalement un hub local-first comme Home Assistant, plus un coordinateur Zigbee et deux ou trois ampoules ou un capteur Zigbee. Le hub détermine ce qui fonctionne ensemble, il devrait donc venir avant les appareils individuels.' },
          { q: 'Est-ce cher de démarrer une maison connectée ?', a: 'Non, si vous commencez petit. Un hub local et quelques appareils Zigbee dans une pièce sont peu coûteux, et vous étendez progressivement. Les coûts n\'augmentent que si vous achetez beaucoup d\'appareils d\'un coup ou choisissez des écosystèmes cloud premium avec abonnements.' },
          { q: 'Dois-je programmer pour monter une maison connectée ?', a: 'Non. Les configurations et automatisations courantes dans Home Assistant et les écosystèmes cloud se configurent via une interface graphique. Les utilisateurs avancés peuvent utiliser YAML pour des automatisations complexes, mais c\'est optionnel pour démarrer.' },
          { q: 'Comment choisir un hub de maison connectée quand on débute ?', a: 'Choisissez selon votre priorité. Pour la confidentialité et le contrôle hors ligne, commencez avec Home Assistant. Pour le démarrage le plus simple, utilisez le hub Alexa, Google Home ou Apple Home que vous possédez déjà avec des appareils Matter. Si vous achetez surtout IKEA, le hub DIRIGERA est une entrée peu coûteuse. Les appareils Matter peuvent généralement passer plus tard d\'un contrôleur compatible à un autre.' },
          { q: 'De quoi ai-je besoin pour démarrer une maison connectée ?', a: 'D\'un hub ou contrôleur, de deux ou trois appareils de départ comme une ampoule ou une prise et un capteur, d\'un réseau domestique stable et d\'une application mobile. Les appareils Zigbee ou Thread demandent aussi un coordinateur ou un routeur de bordure, que de nombreux hubs intègrent déjà.' },
          { q: 'Quelle est la meilleure installation de maison connectée pour un petit appartement ?', a: 'Un hub près du routeur, deux ou trois ampoules ou prises, un capteur de mouvement et un capteur de porte. Les locataires devraient privilégier les appareils à brancher plutôt que les interrupteurs encastrés et ajouter des automatisations comme une lumière de couloir nocturne avant d\'étendre.' },
          { q: 'Cloud ou local pour les débutants ?', a: 'Les écosystèmes cloud sont plus faciles à démarrer, mais un hub local-first aide à garder vos données privées et fonctionne hors ligne. Si la confidentialité vous importe, démarrer en local-first peut vous épargner une migration plus difficile plus tard, et reste adapté aux débutants.' },
          { q: 'Ai-je besoin d\'un hub de maison connectée ?', a: 'Pas pour chaque appareil. Les appareils Wi-Fi fonctionnent souvent avec leur propre application, mais Zigbee exige un coordinateur et Thread un routeur de bordure ; le hub réunit les marques dans des automatisations communes.' },
          { q: 'Existe-t-il un kit de démarrage pour débutants ?', a: 'Certaines marques vendent des kits, mais vous pouvez composer le vôtre : un hub, une prise ou une ampoule connectée et un capteur. Avant d\'acheter un kit, vérifiez que ses appareils utilisent Matter ou Zigbee et fonctionnent avec votre hub.' },
          { q: 'Puis-je aussi piloter la télévision et la climatisation ?', a: 'Si elles ont une télécommande infrarouge, un hub IR comme le SwitchBot Hub Mini peut envoyer ses commandes. Vérifiez que votre modèle est pris en charge avant d\'acheter.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Home Assistant : premiers pas](/fr/smart-home/home-assistant-getting-started) — configurer le hub local',
          '[Le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide) — la vue d\'ensemble local-first',
          '[Meilleurs appareils de maison connectée 2026](/fr/smart-home/best-smart-home-devices-2026) — quoi acheter par catégorie',
          '[Meilleurs hubs de maison connectée](/fr/smart-home/best-smart-home-hubs-2027) — comparer les hubs avant d\'acheter',
          '[Qu\'est-ce qu\'une maison connectée ?](/fr/smart-home/what-is-a-smart-home) — d\'abord les bases',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/) : prix et adaptateurs radio',
          '[Documentation Zigbee (ZHA) de Home Assistant](https://www.home-assistant.io/integrations/zha/) : coordinateurs Zigbee',
          '[Assistance Apple : routeurs de bordure Thread](https://support.apple.com/en-us/102078) (en anglais)',
          '[Aide Google Nest : Thread](https://support.google.com/googlenest/answer/9249088?hl=fr)',
          '[Amazon Developer : prise en charge de Thread](https://developer.amazon.com/fr-FR/docs/alexa/smarthome/thread-support.html)',
          '[Connectivity Standards Alliance : Matter](https://csa-iot.org/all-solutions/matter/)',
          '[Documentation API SwitchBot](https://github.com/OpenWonderLabs/SwitchBotAPI) : appareils infrarouges',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Maison Connectée pour Débutants : Par Où Commencer en 2026',
      description: 'Maison connectée pour débutant : quoi acheter en premier, faut-il un hub et comment démarrer sans abonnement obligatoire, pièce par pièce, en local.',
      url: 'https://www.promptquorum.com/fr/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Configuration de maison connectée' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-ja.webp',
    title: 'スマートホーム初心者：2026年 どこから始めるか',
    seoTitle: 'スマートホーム初心者ガイド2026：ハブの選び方と始め方',
    intro:
      '2026年にスマートホームを始める確実な方法は、ハブを選び、一部屋を整え、ローカル対応機器をいくつか追加し、拡張する前にいくつかのルーティンを自動化することです。本初心者ガイドは手順を示し、プライバシーのためにローカルファーストのアプローチを勧め、非互換機器でいっぱいの引き出しにつながる失敗を指摘します。',
    metaDescription:
      'スマートホーム初心者向けに、最初に買うもの、ハブが必要なケース、ローカル対応機器を使った一部屋の整え方と簡単な自動化を、順を追って解説します。',
    twitterDescription:
      'スマートホーム初心者？ 必要なもの、ハブの選び方、ローカル対応機器と少数の自動化で始める一部屋のスターター構成を紹介。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    audience: '初めてスマートホームを構築する人',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      'スマートホーム 始め方',
      'スマートホーム 初心者',
      'スマートホーム スターターガイド',
      '初めての スマートホーム 設定',
      '初心者 スマートホーム 2026',
      'スマートホーム ハブ 選び方',
      'スマートホーム 必要なもの',
      'スマートホーム 一人暮らし 小さな部屋',
    ],
    leadAnswerBlock:
      '**ハブを選び、一部屋を整え、ローカル対応機器をいくつか追加し、いくつかのルーティンを自動化することから始め——うまくいったら拡張しましょう。** プライバシーが重要なら、Home Assistant のようなローカルファーストのハブを早めに選ぶと、後の面倒な移行を避けられます。',
    quickAnswerTop: {
      ja: {
        question: '初心者はどうやってスマートホームを始めればいいですか？',
        answer:
          'ハブを選び、一部屋から始め、ローカル対応機器をいくつか（電球、センサー、プラグ）追加し、1〜2 個の自動化を設定します。それを動かしてから拡張しましょう。Home Assistant のようなローカルファーストのハブを最初から選べば、データをプライベートに保ちやすくなり、後で設定をやり直す手間を省ける可能性があります。',
        bullets: [
          'ステップ1：ハブを選ぶ（プライバシー重視ならローカルファースト）',
          'ステップ2：一部屋から始める',
          'ステップ3：ローカル対応機器をいくつか追加',
          'ステップ4：1〜2 個の自動化を作る',
          'ステップ5：音声/AI は後で追加し、それから拡張',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: '必要なもの', anchor: 'what-you-need' },
      { label: 'ハブは必要？', anchor: 'need-hub' },
      { label: 'ステップ1：ハブを選ぶ', anchor: 'step-hub' },
      { label: 'どのハブを買うか', anchor: 'hub-choice' },
      { label: 'ステップ2：一部屋', anchor: 'step-room' },
      { label: 'ステップ3：機器を追加', anchor: 'step-devices' },
      { label: '小さな部屋のセットアップ', anchor: 'small-apartment' },
      { label: 'ステップ4：最初の自動化', anchor: 'step-automations' },
      { label: 'ステップ5：音声とAIは後で', anchor: 'step-voice' },
      { label: 'よくある失敗', anchor: 'mistakes' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ハブを選び、ローカル対応機器をいくつか入れた一部屋を整え、ルーティンを自動化し、それから拡張することでスマートホームを始めます。' },
      { type: 'plain-terms', content: '最大の初心者の失敗は、機器を一度にたくさん買うことです。代わりにハブを選び、ローカル機器を2〜3 個入れた一部屋を動かし、簡単な自動化を設定し、そこから育てましょう。ローカルファーストで始めればデータをプライベートに保ちやすくなり、後で設定をやり直す手間を省ける可能性があります。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'まずハブを選ぶ——プライバシーが重要なら Home Assistant のようなローカルファーストのハブ',
          '家全体ではなく、一部屋から始める',
          'ローカル対応機器をいくつか追加する（Zigbee 電球、センサー、プラグ）',
          '仕組みを学ぶために 1〜2 個の簡単な自動化を作る',
          '基本が安定したら、音声と AI を後から追加する',
          '前もって多くのクラウド専用機器を買う、よくある失敗を避ける',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'スマートホームを始めるのに必要なものは？',
        content:
          '**基本的なスマートホームに必要なのは、ハブ（コントローラー）、いくつかの機器、安定した家庭内ネットワーク、操作用のスマホか音声アシスタントの4つです。** 始めるために、家全体のキットや大きな予算は必要ありません。',
        items: [
          'ハブ（コントローラー）——機器をつなぎ自動化を動かす「頭脳」です。Home Assistant の機器、Matter 対応のスマートスピーカーやディスプレイ、IKEA DIRIGERA のようなメーカー製ハブなどが使えます。',
          'Wi-Fi 以外の機器のための無線——Zigbee 機器にはコーディネーター、Thread 機器にはボーダールーターが必要です。多くのハブには内蔵されており、なければ USB ドングルで追加できます（[最適な Zigbee・Thread ドングル](/ja/smart-home/best-zigbee-thread-dongles-2027)を参照）。',
          'スターター機器2〜3個——スマート電球かプラグに、人感センサーかドアセンサーを1つ加えれば、全体の仕組みを学ぶのに十分です。',
          '安定した家庭内ネットワーク——できればハブをイーサネットケーブルでルーターに接続し、Wi-Fi も安定させましょう。',
          'スマホアプリ、必要なら音声操作——音声は基本が動いてからで構いません（ステップ5を参照）。',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: 'スマートホームにハブは必要ですか？',
        content:
          '**必ずしも必要ではありません。Wi-Fi機器はメーカーのアプリで使えることが多い一方、Zigbee機器にはコーディネーター、Thread機器にはボーダールーターが必要です。** 複数メーカーの機器を一つのアプリと共通の自動化でまとめたいときに、ハブが役立ちます。',
        columns: ['機器の種類', '追加で必要なもの', 'ポイント'],
        rows: [
          { '機器の種類': 'Wi-Fi', '追加で必要なもの': '専用ハブは不要', 'ポイント': 'メーカーのアプリで操作することが多い' },
          { '機器の種類': 'Matter（Wi-Fi接続）', '追加で必要なもの': 'Matterコントローラー', 'ポイント': 'スピーカーやハブで一つのアプリに追加' },
          { '機器の種類': 'Zigbee', '追加で必要なもの': 'Zigbeeコーディネーター', 'ポイント': '多くのハブに内蔵、またはUSBスティック' },
          { '機器の種類': 'Thread（Matter含む）', '追加で必要なもの': 'Threadボーダールーター', 'ポイント': '一部のスピーカーやTV機器、ハブに内蔵' },
          { '機器の種類': '赤外線のテレビ・エアコン', '追加で必要なもの': '赤外線（IR）ハブ', 'ポイント': '家電のリモコンの代わりになる' },
        ],
        items: [
          '**単体機器とハブの違い：** 単体機器は設定が簡単ですが、アプリが分かれがちです。ハブでまとめると、あるセンサーをきっかけに別の機器を動かせます。',
          '**ハブなしで始めて、後から追加することもできます。** Matter機器は対応コントローラーに登録できるため、拡張する予定ならMatterかZigbeeを選びましょう。',
          '**Threadボーダールーターの例：** HomePod mini、HomePod（第2世代）、Apple TV 4K（第2世代、または第3世代のEthernetモデル）、Nest Hub（第2世代）、Nest Wifi Pro、Google TV Streamer（4K）、Echo（第4世代）。',
          '**複数メーカーを組み合わせる場合：** 必要なコントローラーの数は、機器の接続方式によって異なります。[Matter](https://csa-iot.org/all-solutions/matter/)はSmartThingsを含む複数のプラットフォームで使われているため、購入前にMatter対応を確認してください。',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: 'ステップ1：ハブを選ぶ',
        content:
          '**まずハブを選びましょう。どの機器が連携し、システムがローカルで動くかを決めるからです。** プライバシーとオフラインの信頼性には、Home Assistant のようなローカルファーストのハブが推奨の道です。',
        items: [
          '完全なローカル制御には Home Assistant を使う——[Home Assistant 入門](/ja/smart-home/home-assistant-getting-started)を参照。',
          '基本なら Raspberry Pi、後でローカル AI も欲しいならミニPCで動かす。',
          '手軽さだけが目的なら、クラウドエコシステムの方が始めやすいです。',
          '[Home Assistant Green](https://www.home-assistant.io/green/) の希望小売価格は税抜199米ドルです（2026年12月19日確認）。ZigbeeやThreadのアダプターは別売りで、日本での販売価格は異なる場合があります。GoogleやAlexaで音声操作するには、任意の有料サービスHome Assistant Linkが推奨されています。',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: '初心者はどのスマートホームハブを買うべきですか？',
        content:
          '**最初のハブは、ブランドの人気ではなく、最優先事項——プライバシー、手軽さ、すでに持っているエコシステム——で選びましょう。** Matter 機器は通常、対応するコントローラー間で移せるため、この選択は以前ほど後戻りできないものではありません。',
        columns: ['あなたの状況', 'まず選ぶもの', '主なトレードオフ'],
        rows: [
          { 'あなたの状況': 'プライバシーとオフライン制御を最重視', 'まず選ぶもの': '専用機器で動かす Home Assistant', '主なトレードオフ': 'スマートスピーカーより初期設定が多い' },
          { 'あなたの状況': '最も簡単に始めたい、Echo か Nest のスピーカーを持っている', 'まず選ぶもの': '手持ちの Alexa または Google Home と Matter 機器', '主なトレードオフ': '一部の機能はメーカーのクラウドに依存' },
          { 'あなたの状況': 'iPhone を使っていて、洗練されたシンプルなアプリが欲しい', 'まず選ぶもの': 'HomePod または Apple TV をホームハブにした Apple Home', '主なトレードオフ': 'Apple 製品との組み合わせが最適で、機器の選択肢は少なめ' },
          { 'あなたの状況': '主に IKEA の機器を買う', 'まず選ぶもの': 'IKEA DIRIGERA ハブ', '主なトレードオフ': 'IKEA の機器との組み合わせが最適' },
        ],
        items: [
          '選択肢を詳しく比較：[最適なスマートホームハブ](/ja/smart-home/best-smart-home-hubs-2027)と [Home Assistant・Alexa・Google の比較](/ja/smart-home/home-assistant-vs-alexa-vs-google)。',
          'Matter が後の乗り換えにどう影響するか：[Matter とローカル制御](/ja/smart-home/matter-local-control-guide)。',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: 'ステップ2：一部屋から始める',
        content:
          '**規模を広げる前にシステムを学べるよう、まず一部屋を整えましょう。** 機器、自動化、信頼性を試すには一部屋で十分です。',
        items: [
          '毎日使う部屋を選ぶ（リビングか寝室）。',
          'もっと買う前に、そこで 2〜3 個の機器を動かす。',
          'すべてがローカルかつ確実に反応することを確認する。',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: 'ステップ3：ローカル対応機器をいくつか追加',
        content:
          '**多くのクラウド専用機器ではなく、少数のローカル対応機器——Zigbee 電球、人感センサー、プラグ——を追加しましょう。** これで設定をプライベートかつ拡張可能に保ちやすくなります。',
        items: [
          'ローカル制御には Zigbee、Z-Wave、Matter の機器を選ぶ——[最適なスマートホーム機器 2026](/ja/smart-home/best-smart-home-devices-2026)を参照。',
          'Zigbee 機器のためにハブへ Zigbee コーディネーターを追加。',
          '基本制御にクラウドアカウントを要する機器は避ける。',
          '最初の機器にはスマートプラグが手軽です。配線工事なしで、今ある照明をオン・オフできるようになります。',
          'Wi-Fi機器を買う前に必要なWi-Fiの周波数帯を確認し、Matter機器の設定コードは保管しておきましょう。',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: '小さな部屋向けのスターター構成',
        content:
          '**小さな部屋なら、ハブ1台、電球かプラグ2〜3個、人感センサー、ドアセンサーで、リビングと寝室をカバーできます。** 狭い空間では無線の到達範囲が問題になることはまれなので、最初は中継機を省けます。',
        items: [
          'ハブはルーターの近くに置き、可能ならイーサネットで接続する。',
          '賃貸なら、ねじ込み式の電球とコンセント差し込み型のスマートプラグを選び、大家さんの許可なく壁スイッチを交換するのは避ける。',
          '最初の自動化：夜間に人感で点く廊下灯、日没に点くランプ、すべてを消す「おやすみ」ボタン1つ。',
          '機器のカテゴリーは一度に1つずつ追加し、安定して動くことを確認してから買い足す。',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: 'ステップ4：最初の自動化を作る',
        content:
          '**基本を学ぶため、1〜2 個の簡単な自動化を作りましょう——たとえば日没に点灯する照明。** 自動化こそが、単なる遠隔操作ではなく家を「スマート」にします。',
        items: [
          '時間やセンサーに基づくルールから始める（日没の照明、人感で点く廊下灯）。',
          'もっと追加する前に、各自動化をテストし調整する。',
          'Home Assistant の一般的な自動化にプログラミングは不要。',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: 'ステップ5：音声とAIは後で追加',
        content:
          '**音声と AI 制御は、初日ではなく基本が動いてから追加しましょう。** ローカル音声アシスタントと LLM の頭脳は強力ですが、安定した土台に乗せる方が簡単です。',
        items: [
          'ハンズフリー制御のためにローカル音声アシスタントを追加——[完全ローカルの音声アシスタントを作る](/ja/smart-home/local-voice-assistant-smart-home)を参照。',
          '自然言語制御のためにローカル LLM の頭脳を追加——[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide)を参照。',
          '慣れてきたら、部屋ごとに拡張する。',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'よくある初心者の失敗',
        content:
          '**最大の失敗は、一度に買いすぎること、クラウド専用機器を選ぶこと、ハブの決定を飛ばすことです。** これらを避ければ、あとは簡単です。',
        items: [
          '壁のスイッチで電源を切ると、スマート電球は操作できなくなります。スイッチは入れたままにするか、スマートスイッチやボタンを使いましょう。壁に埋め込むスイッチの取り付けは、資格のある電気工事士に依頼してください。',
          '手持ちのハブで使えるか、有料サブスクリプションが必要な機能がないかを確認せずに買うこと。',
          '基本のセキュリティを省くこと。更新を適用し、使い回さないパスワードを使い、二段階認証があれば有効にしましょう。',
        ],
        columns: ['段階', '何を買うか', '相対コスト'],
        rows: [
          { '段階': 'ハブ', '何を買うか': 'ローカルハブ + Zigbee コーディネーター', '相対コスト': '低〜中' },
          { '段階': '最初の部屋', '何を買うか': 'Zigbee 電球/スイッチ 2〜3 個', '相対コスト': '低' },
          { '段階': 'センサー', '何を買うか': '人感/ドアセンサー 1〜2 個', '相対コスト': '低' },
          { '段階': '拡張', '何を買うか': '必要に応じて追加のローカル機器', '相対コスト': 'あなたに合わせて増える' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'スマートホームに最初に何を買うべきですか？', a: 'まずハブ、できれば Home Assistant のようなローカルファーストのもの、それに Zigbee コーディネーターと Zigbee の電球かセンサーをいくつか。ハブが何を連携させるかを決めるので、個々の機器より先に買うべきです。' },
          { q: 'スマートホームを始めるのは高いですか？', a: '小さく始めれば高くありません。ローカルハブと一部屋分の Zigbee 機器なら安価で、少しずつ拡張します。コストが上がるのは、一度に多くの機器を買うか、サブスク付きのプレミアムなクラウドエコシステムを選ぶ場合だけです。' },
          { q: 'スマートホームの設定にプログラミングは必要ですか？', a: 'いいえ。Home Assistant やクラウドエコシステムの一般的な設定と自動化はグラフィカルな画面で行います。高度な自動化に YAML を使えますが、始めるには任意です。' },
          { q: '初心者はスマートホームハブをどう選べばいいですか？', a: '優先事項で選びましょう。プライバシーとオフライン制御なら Home Assistant から。最も簡単に始めるなら、すでに持っている Alexa、Google Home、Apple Home のハブと Matter 機器を使います。主に IKEA 製品を買うなら、DIRIGERA ハブが低コストな入り口です。Matter 機器は通常、後から対応する別のコントローラーに移せます。' },
          { q: 'スマートホームを始めるのに何が必要ですか？', a: 'ハブ（コントローラー）、電球やプラグとセンサーなどのスターター機器2〜3個、安定した家庭内ネットワーク、スマホアプリです。Zigbee や Thread の機器にはコーディネーターやボーダールーターも必要ですが、多くのハブにはすでに含まれています。' },
          { q: '小さな部屋に最適なスマートホーム構成は？', a: 'ルーターの近くにハブ1台、電球かプラグ2〜3個、人感センサー1つ、ドアセンサー1つです。賃貸の方は壁スイッチよりプラグ式の機器を選び、夜間の廊下灯などの自動化を足してから拡張しましょう。' },
          { q: '初心者はクラウドとローカルのどちらが良いですか？', a:  'クラウドエコシステムは始めやすいですが、ローカルファーストのハブはデータをプライベートに保ちやすく、オフラインで動きます。プライバシーが重要なら、ローカルファーストで始めると後の面倒な移行を避けられる可能性があり、それでも初心者向けです。' },
          { q: 'スマートホームにハブは必要ですか？', a: 'すべての機器に必要なわけではありません。Wi-Fi機器は専用アプリで使えることが多いですが、Zigbeeはコーディネーター、Threadはボーダールーターが必要です。メーカーをまたぐ自動化にはハブが役立ちます。' },
          { q: '初心者向けのスターターキットはありますか？', a: 'メーカー各社のセットもありますが、ハブ、スマートプラグか電球、センサー1個で自分でも組めます。キットを買う前に、MatterかZigbee対応で手持ちのハブで使えるか確認してください。' },
          { q: 'テレビやエアコンも操作できますか？', a: '赤外線リモコン対応の家電なら、SwitchBot Hub Miniなどの赤外線ハブでリモコン信号を送れます。購入前に対応を確認してください。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Home Assistant 入門](/ja/smart-home/home-assistant-getting-started) — ローカルハブを設定する',
          '[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide) — 完全なローカルファーストの全体像',
          '[最適なスマートホーム機器 2026](/ja/smart-home/best-smart-home-devices-2026) — カテゴリー別に何を買うか',
          '[最適なスマートホームハブ](/ja/smart-home/best-smart-home-hubs-2027) — 購入前にハブを比較する',
          '[スマートホームとは？](/ja/smart-home/what-is-a-smart-home) — まず基本',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/)：価格と無線アダプター',
          '[Home AssistantのZigbee（ZHA）ドキュメント](https://www.home-assistant.io/integrations/zha/)：Zigbeeコーディネーター',
          '[Appleサポート：Threadボーダールーター](https://support.apple.com/ja-jp/102078)',
          '[Google Nestヘルプ：Thread](https://support.google.com/googlenest/answer/9249088?hl=ja)',
          '[Amazon Developer：Thread対応](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html)',
          '[Connectivity Standards Alliance：Matter](https://csa-iot.org/all-solutions/matter/)',
          '[SwitchBot APIドキュメント](https://github.com/OpenWonderLabs/SwitchBotAPI)：赤外線家電',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'スマートホーム初心者：2026年 どこから始めるか',
      description: 'スマートホーム初心者向けに、最初に買うもの、ハブが必要なケース、ローカル対応機器を使った一部屋の整え方と簡単な自動化を、順を追って解説します。',
      url: 'https://www.promptquorum.com/ja/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'ja',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'スマートホームの設定' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-pt.webp',
    title: 'Casa Inteligente para Iniciantes: Por Onde Começar em 2026',
    seoTitle: 'Casa Inteligente para Iniciantes 2026: Qual Hub Comprar',
    intro:
      'A forma confiável de começar uma casa inteligente em 2026 é: escolher um hub, montar um cômodo, adicionar alguns dispositivos com capacidade local e automatizar algumas rotinas antes de expandir. Este guia para iniciantes dá um caminho passo a passo, recomenda uma abordagem local-first pela privacidade e aponta os erros que levam a uma gaveta de dispositivos incompatíveis.',
    metaDescription:
      'Novo em casa inteligente? O que comprar primeiro, se você precisa de um hub e como montar um cômodo com dispositivos locais e automações simples.',
    twitterDescription:
      'Novo em casa inteligente? O que você precisa, como escolher um hub e uma configuração inicial de um cômodo com dispositivos com capacidade local e algumas automações.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    audience: 'Pessoas montando sua primeira casa inteligente',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      'como começar casa inteligente',
      'casa inteligente para iniciantes',
      'guia inicial casa inteligente',
      'primeira configuração casa inteligente',
      'iniciante casa inteligente 2026',
      'qual hub de casa inteligente comprar',
      'o que preciso para uma casa inteligente',
      'casa inteligente apartamento pequeno',
    ],
    leadAnswerBlock:
      '**Comece escolhendo um hub, montando um cômodo, adicionando alguns dispositivos com capacidade local e automatizando algumas rotinas — depois expanda quando funcionar.** Escolher cedo um hub local-first como o Home Assistant evita uma migração mais difícil depois, se a privacidade importa para você.',
    quickAnswerTop: {
      pt: {
        question: 'Como começo uma casa inteligente como iniciante?',
        answer:
          'Escolha um hub, comece por um único cômodo, adicione alguns dispositivos com capacidade local (lâmpadas, um sensor, uma tomada) e configure uma ou duas automações. Faça isso funcionar antes de expandir. Escolher um hub local-first como o Home Assistant desde o início ajuda a manter seus dados privados e pode poupar você de refazer a configuração depois.',
        bullets: [
          'Passo 1: escolha um hub (local-first se a privacidade importa)',
          'Passo 2: comece por um cômodo',
          'Passo 3: adicione alguns dispositivos com capacidade local',
          'Passo 4: crie uma ou duas automações',
          'Passo 5: adicione voz/IA depois, então expanda',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'O que você precisa', anchor: 'what-you-need' },
      { label: 'Precisa de um hub?', anchor: 'need-hub' },
      { label: 'Passo 1: Escolha um hub', anchor: 'step-hub' },
      { label: 'Qual hub comprar', anchor: 'hub-choice' },
      { label: 'Passo 2: Um cômodo', anchor: 'step-room' },
      { label: 'Passo 3: Adicione dispositivos', anchor: 'step-devices' },
      { label: 'Configuração para apartamento pequeno', anchor: 'small-apartment' },
      { label: 'Passo 4: Primeiras automações', anchor: 'step-automations' },
      { label: 'Passo 5: Voz e IA depois', anchor: 'step-voice' },
      { label: 'Erros comuns', anchor: 'mistakes' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Comece uma casa inteligente escolhendo um hub, montando um cômodo com alguns dispositivos com capacidade local, automatizando uma rotina e depois expandindo.' },
      { type: 'plain-terms', content: 'O maior erro de iniciante é comprar muitos dispositivos de uma vez. Em vez disso, escolha um hub, faça um cômodo funcionar com dois ou três dispositivos locais, configure uma automação simples e cresça a partir daí. Começar local-first ajuda a manter seus dados privados e pode poupar você de refazer a configuração depois.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Escolha primeiro um hub — um hub local-first como o Home Assistant se a privacidade importa',
          'Comece por um único cômodo, não a casa inteira',
          'Adicione alguns dispositivos com capacidade local (lâmpadas Zigbee, um sensor, uma tomada)',
          'Crie uma ou duas automações simples para aprender como funciona',
          'Adicione voz e IA depois, quando o básico estiver confiável',
          'Evite o erro comum de comprar antecipadamente muitos dispositivos só-nuvem',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'O que você precisa para começar uma casa inteligente?',
        content:
          '**Uma casa inteligente básica precisa de quatro coisas: um hub ou controlador, alguns dispositivos, uma rede doméstica estável e um celular ou assistente de voz para controlá-la.** Você não precisa de um kit para a casa toda nem de um orçamento grande para começar.',
        items: [
          'Um hub ou controlador: o "cérebro" que conecta os dispositivos e executa as automações. Pode ser uma caixa com Home Assistant, um alto-falante ou tela inteligente com suporte a Matter, ou um hub de marca como o IKEA DIRIGERA.',
          'Um rádio para dispositivos que não usam Wi-Fi: dispositivos Zigbee precisam de um coordenador e dispositivos Thread precisam de um border router. Muitos hubs já incluem um; se não, um dongle USB o adiciona (veja [melhores dongles Zigbee e Thread](/pt/smart-home/best-zigbee-thread-dongles-2027)).',
          'Dois ou três dispositivos iniciais: uma lâmpada ou tomada inteligente mais um sensor de movimento ou de porta basta para aprender como tudo se encaixa.',
          'Uma rede doméstica estável: o ideal é conectar o hub ao roteador por cabo Ethernet e manter o Wi-Fi confiável.',
          'Um app no celular e, opcionalmente, controle por voz: a voz pode esperar até o básico funcionar (veja o Passo 5).',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: 'Você precisa de um hub de casa inteligente?',
        content:
          '**Nem sempre: um aparelho Wi-Fi costuma funcionar pelo app do fabricante, enquanto Zigbee precisa de um coordenador e Thread de um roteador de borda.** Um hub compensa quando você quer várias marcas em um só app e com automações em comum.',
        columns: ['Tipo de aparelho', 'Hardware extra', 'O que significa'],
        rows: [
          { 'Tipo de aparelho': 'Wi-Fi', 'Hardware extra': 'Sem hub separado', 'O que significa': 'Muitas vezes controlado pelo app do fabricante' },
          { 'Tipo de aparelho': 'Matter por Wi-Fi', 'Hardware extra': 'Um controlador Matter', 'O que significa': 'Alto-falante ou hub o coloca em um só app' },
          { 'Tipo de aparelho': 'Zigbee', 'Hardware extra': 'Coordenador Zigbee', 'O que significa': 'Embutido em muitos hubs ou em um pendrive USB' },
          { 'Tipo de aparelho': 'Thread (inclui Matter)', 'Hardware extra': 'Roteador de borda Thread', 'O que significa': 'Presente em certos alto-falantes, TV boxes e hubs' },
          { 'Tipo de aparelho': 'TV ou ar infravermelho', 'Hardware extra': 'Hub infravermelho (IR)', 'O que significa': 'Faz o papel do controle remoto' },
        ],
        items: [
          '**Aparelhos avulsos ou hub:** os avulsos são rápidos de configurar, mas costumam ficar espalhados em vários apps. Um hub os reúne e permite que um sensor acione outro aparelho.',
          '**Você pode começar sem hub e adicionar depois.** Aparelhos Matter podem ser adicionados a um controlador compatível; prefira Matter ou Zigbee se pretende crescer.',
          '**Exemplos de roteadores de borda Thread:** HomePod mini, HomePod (2ª geração), Apple TV 4K (2ª geração, ou 3ª com Ethernet), Nest Hub (2ª geração), Nest Wifi Pro, Google TV Streamer (4K) e Echo (4ª geração).',
          '**Misturando marcas:** quantos controladores você precisa depende de como os aparelhos se conectam. O [Matter](https://csa-iot.org/all-solutions/matter/) é usado em várias plataformas, incluindo o SmartThings, então confira o suporte a Matter antes de comprar.',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: 'Passo 1: Escolha um hub',
        content:
          '**Escolha primeiro um hub, porque ele determina quais dispositivos funcionam juntos e se o seu sistema roda localmente.** Por privacidade e confiabilidade offline, um hub local-first como o Home Assistant é o caminho recomendado.',
        items: [
          'Use o Home Assistant para controle local total — veja [Home Assistant: primeiros passos](/pt/smart-home/home-assistant-getting-started).',
          'Rode-o em uma Raspberry Pi para o básico, ou em um mini PC se quiser IA local mais tarde.',
          'Se você só quer comodidade plug-and-play, um ecossistema na nuvem é o começo mais fácil.',
          'O [Home Assistant Green](https://www.home-assistant.io/green/) tem preço sugerido de US$ 199 sem impostos (verificado em 19 de dezembro de 2026); o adaptador Zigbee ou Thread é à parte, e o preço no Brasil pode variar bastante por causa dos impostos de importação. A assinatura opcional Home Assistant Link é recomendada para controle por voz com Google ou Alexa.',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: 'Qual hub de casa inteligente um iniciante deve comprar?',
        content:
          '**Escolha seu primeiro hub pela sua prioridade principal — privacidade, simplicidade ou o ecossistema que você já tem — e não pela popularidade da marca.** Como os dispositivos Matter normalmente podem ser movidos entre controladores compatíveis, essa escolha é menos definitiva do que já foi.',
        columns: ['Sua situação', 'Comece com', 'Principal desvantagem'],
        rows: [
          { 'Sua situação': 'Privacidade e controle offline importam mais', 'Comece com': 'Home Assistant em um dispositivo dedicado', 'Principal desvantagem': 'Mais configuração inicial do que um alto-falante inteligente' },
          { 'Sua situação': 'Você quer o começo mais simples e tem um alto-falante Echo ou Nest', 'Comece com': 'Sua Alexa ou Google Home atual com dispositivos Matter', 'Principal desvantagem': 'Alguns recursos dependem da nuvem do fabricante' },
          { 'Sua situação': 'Você usa iPhone e quer um app polido e simples', 'Comece com': 'Apple Home com um HomePod ou Apple TV como hub da casa', 'Principal desvantagem': 'Funciona melhor com dispositivos Apple; menos opções de dispositivos' },
          { 'Sua situação': 'Você compra principalmente dispositivos IKEA', 'Comece com': 'Hub IKEA DIRIGERA', 'Principal desvantagem': 'Funciona melhor com dispositivos IKEA' },
        ],
        items: [
          'Compare as opções em detalhe: [melhores hubs de casa inteligente](/pt/smart-home/best-smart-home-hubs-2027) e [Home Assistant vs Alexa vs Google](/pt/smart-home/home-assistant-vs-alexa-vs-google).',
          'Veja como o Matter afeta uma troca futura: [Matter e controle local](/pt/smart-home/matter-local-control-guide).',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: 'Passo 2: Comece por um cômodo',
        content:
          '**Monte primeiro um único cômodo para aprender o sistema antes de escalar.** Um cômodo basta para testar dispositivos, automações e confiabilidade.',
        items: [
          'Escolha um cômodo que você usa todos os dias (sala ou quarto).',
          'Faça dois ou três dispositivos funcionarem ali antes de comprar mais.',
          'Confirme que tudo responde local e de forma confiável.',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: 'Passo 3: Adicione alguns dispositivos com capacidade local',
        content:
          '**Adicione um número pequeno de dispositivos com capacidade local — lâmpadas Zigbee, um sensor de movimento, uma tomada — em vez de muitos aparelhos só-nuvem.** Isso ajuda a manter sua configuração privada e expansível.',
        items: [
          'Escolha dispositivos Zigbee, Z-Wave ou Matter para controle local — veja [melhores dispositivos de casa inteligente 2026](/pt/smart-home/best-smart-home-devices-2026).',
          'Adicione um coordenador Zigbee ao seu hub para os dispositivos Zigbee.',
          'Evite dispositivos que precisam de uma conta na nuvem para o controle básico.',
          'Uma tomada inteligente é um bom primeiro aparelho: não exige fiação e permite controlar um abajur que você já tem.',
          'Antes de comprar um aparelho Wi-Fi, veja qual banda de Wi-Fi ele exige e guarde o código de configuração dos aparelhos Matter.',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: 'Uma configuração inicial para um apartamento pequeno',
        content:
          '**Em um apartamento pequeno, um hub, duas ou três lâmpadas ou tomadas, um sensor de movimento e um sensor de porta cobrem a sala e o quarto.** O alcance do rádio raramente é um problema em um espaço pequeno, então você pode dispensar repetidores no início.',
        items: [
          'Coloque o hub perto do roteador e conecte-o por Ethernet, se puder.',
          'Mora de aluguel? Escolha lâmpadas de rosca e tomadas inteligentes de encaixe, e evite trocar interruptores de parede sem a permissão do proprietário.',
          'Primeiras automações: uma luz de corredor por movimento à noite, um abajur ao pôr do sol e um botão de "boa noite" que desliga tudo.',
          'Adicione uma categoria de dispositivos por vez e confira se continua confiável antes de comprar mais.',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: 'Passo 4: Crie suas primeiras automações',
        content:
          '**Construa uma ou duas automações simples para aprender o básico — por exemplo, uma luz que acende ao pôr do sol.** As automações são o que tornam uma casa "inteligente" em vez de só controlada remotamente.',
        items: [
          'Comece com regras por horário ou sensor (luz ao pôr do sol, luz de corredor por movimento).',
          'Teste cada automação e ajuste antes de adicionar mais.',
          'Não é preciso programar para as automações comuns no Home Assistant.',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: 'Passo 5: Adicione voz e IA depois',
        content:
          '**Adicione voz e controle por IA quando o básico funcionar, não no primeiro dia.** Um assistente de voz local e um cérebro LLM são poderosos, mas mais fáceis de adicionar sobre uma base estável.',
        items: [
          'Adicione um assistente de voz local para controle mãos-livres — veja [montar um assistente de voz totalmente local](/pt/smart-home/local-voice-assistant-smart-home).',
          'Adicione um cérebro LLM local para controle em linguagem natural — veja [rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide).',
          'Expanda cômodo por cômodo à medida que ficar confortável.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Erros comuns de iniciante',
        content:
          '**Os maiores erros são comprar demais de uma vez, escolher dispositivos só-nuvem e pular a decisão do hub.** Evite-os e o resto é simples.',
        items: [
          'Cortar a energia no interruptor da parede também desliga a lâmpada inteligente da rede. Deixe-o ligado ou use um interruptor ou botão inteligente. A instalação de qualquer interruptor embutido na parede deve ser feita por um eletricista qualificado.',
          'Comprar sem conferir se o aparelho funciona com o seu hub e se algum recurso exige assinatura paga.',
          'Pular o básico de segurança: instale atualizações, use senhas únicas e ative a verificação em duas etapas quando houver.',
        ],
        columns: ['Etapa', 'O que comprar', 'Custo relativo'],
        rows: [
          { 'Etapa': 'Hub', 'O que comprar': 'Hub local + coordenador Zigbee', 'Custo relativo': 'Baixo–médio' },
          { 'Etapa': 'Primeiro cômodo', 'O que comprar': '2–3 lâmpadas/interruptores Zigbee', 'Custo relativo': 'Baixo' },
          { 'Etapa': 'Sensores', 'O que comprar': '1–2 sensores de movimento/porta', 'Custo relativo': 'Baixo' },
          { 'Etapa': 'Expandir', 'O que comprar': 'Mais dispositivos locais conforme precisar', 'Custo relativo': 'Cresce com você' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O que devo comprar primeiro para uma casa inteligente?', a: 'Compre primeiro um hub, idealmente um local-first como o Home Assistant, mais um coordenador Zigbee e algumas lâmpadas ou um sensor Zigbee. O hub determina o que funciona junto, então deve vir antes dos dispositivos individuais.' },
          { q: 'É caro começar uma casa inteligente?', a: 'Não, se você começar pequeno. Um hub local e alguns dispositivos Zigbee em um cômodo é barato, e você expande aos poucos. Os custos só sobem se você comprar muitos dispositivos de uma vez ou escolher ecossistemas premium na nuvem com assinaturas.' },
          { q: 'Preciso programar para montar uma casa inteligente?', a: 'Não. As configurações e automações comuns no Home Assistant e nos ecossistemas na nuvem são configuradas por uma interface gráfica. Usuários avançados podem usar YAML para automações complexas, mas é opcional para começar.' },
          { q: 'Como escolho um hub de casa inteligente sendo iniciante?', a: 'Escolha pela sua prioridade. Para privacidade e controle offline, comece com o Home Assistant. Para o começo mais simples, use o hub de Alexa, Google Home ou Apple Home que você já tem com dispositivos Matter. Se você compra principalmente IKEA, o hub DIRIGERA é uma entrada de baixo custo. Os dispositivos Matter normalmente podem ser movidos depois entre controladores compatíveis.' },
          { q: 'O que preciso para começar uma casa inteligente?', a: 'Um hub ou controlador, dois ou três dispositivos iniciais, como uma lâmpada ou tomada e um sensor, uma rede doméstica estável e um app no celular. Dispositivos Zigbee ou Thread também precisam de um coordenador ou border router, que muitos hubs já incluem.' },
          { q: 'Qual é a melhor configuração de casa inteligente para um apartamento pequeno?', a: 'Um hub perto do roteador, duas ou três lâmpadas ou tomadas, um sensor de movimento e um sensor de porta. Quem mora de aluguel deve preferir dispositivos de encaixe a interruptores embutidos e adicionar automações, como uma luz de corredor noturna, antes de expandir.' },
          { q: 'Nuvem ou local para iniciantes?', a: 'Ecossistemas na nuvem são mais fáceis de começar, mas um hub local-first ajuda a manter seus dados privados e funciona offline. Se a privacidade importa, começar local-first pode poupar você de uma migração mais difícil depois, e ainda é amigável para iniciantes.' },
          { q: 'Preciso de um hub de casa inteligente?', a: 'Não para todo aparelho. Os de Wi-Fi costumam funcionar com o próprio app, mas Zigbee precisa de um coordenador e Thread de um roteador de borda; o hub une marcas diferentes em automações em comum.' },
          { q: 'Existe kit inicial de casa inteligente para iniciantes?', a: 'Algumas marcas vendem kits, mas você pode montar o seu: um hub, uma tomada ou lâmpada e um sensor. Antes de comprar um kit, confira se os aparelhos usam Matter ou Zigbee e funcionam com o seu hub.' },
          { q: 'Dá para controlar também a TV e o ar-condicionado?', a: 'Se eles têm controle por infravermelho, um hub IR como o SwitchBot Hub Mini pode enviar os comandos. Confirme se o seu modelo é compatível antes de comprar.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Home Assistant: primeiros passos](/pt/smart-home/home-assistant-getting-started) — monte o hub local',
          '[O guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide) — o panorama local-first completo',
          '[Melhores dispositivos de casa inteligente 2026](/pt/smart-home/best-smart-home-devices-2026) — o que comprar por categoria',
          '[Melhores hubs de casa inteligente](/pt/smart-home/best-smart-home-hubs-2027) — compare hubs antes de comprar',
          '[O que é uma casa inteligente?](/pt/smart-home/what-is-a-smart-home) — primeiro o básico',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/): preço e adaptadores de rádio',
          '[Documentação de Zigbee (ZHA) do Home Assistant](https://www.home-assistant.io/integrations/zha/): coordenadores Zigbee',
          '[Suporte da Apple: roteadores de borda Thread](https://support.apple.com/pt-br/102078)',
          '[Ajuda do Google Nest: Thread](https://support.google.com/googlenest/answer/9249088?hl=pt-BR)',
          '[Amazon Developer: suporte a Thread](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html)',
          '[Connectivity Standards Alliance: Matter](https://csa-iot.org/all-solutions/matter/)',
          '[Documentação da API SwitchBot](https://github.com/OpenWonderLabs/SwitchBotAPI): aparelhos infravermelhos',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Casa Inteligente para Iniciantes: Por Onde Começar em 2026',
      description: 'Novo em casa inteligente? O que comprar primeiro, se você precisa de um hub e como montar um cômodo com dispositivos locais e automações simples.',
      url: 'https://www.promptquorum.com/pt/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Configuração de casa inteligente' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Smart Home Foundations',
    heroImage: '/images/smart-home-for-beginners-where-to-start-overview-hero-zh.webp',
    title: '智能家居新手：2026 从何处开始',
    seoTitle: '智能家居新手入门2026：如何选中枢、从哪里开始',
    intro:
      '2026 年开始智能家居的可靠方法是：选一个中枢、布置一个房间、添加少量支持本地的设备，并在扩展前自动化几条日常。本新手指南给出分步路径，出于隐私推荐本地优先的方式，并指出会导致一抽屉互不兼容设备的错误。',
    metaDescription:
      '智能家居新手入门：先买什么、是否需要中枢，如何用支持本地控制的设备和简单自动化一步步搭建第一个房间，并避开布线、订阅和兼容性方面的常见错误。',
    twitterDescription:
      '智能家居新手？需要准备什么、如何选中枢，以及用支持本地的设备和几条自动化搭建一个房间的入门方案。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    audience: '首次搭建智能家居的人',
    primaryTerm: 'how to start a smart home',
    targetKeywords: [
      '如何开始 智能家居',
      '智能家居 新手',
      '智能家居 入门指南',
      '第一次 智能家居 配置',
      '新手 智能家居 2026',
      '智能家居 中枢 怎么选',
      '智能家居 需要什么',
      '小户型 智能家居',
    ],
    leadAnswerBlock:
      '**先从选一个中枢、布置一个房间、添加少量支持本地的设备并自动化几条日常开始——跑通后再扩展。** 如果你看重隐私，早早选择像 Home Assistant 这样的本地优先中枢，能避免日后更困难的迁移。',
    quickAnswerTop: {
      zh: {
        question: '新手该如何开始智能家居？',
        answer:
          '选一个中枢，从单个房间起步，添加少量支持本地的设备（灯泡、一个传感器、一个插座），并设置一两条自动化。先把这些跑通再扩展。从一开始就选择像 Home Assistant 这样的本地优先中枢，有助于让数据保持私密，也可能省去日后重新设置的麻烦。',
        bullets: [
          '第一步：选中枢（看重隐私就选本地优先）',
          '第二步：从一个房间开始',
          '第三步：添加少量支持本地的设备',
          '第四步：创建一两条自动化',
          '第五步：以后再加语音/AI，然后扩展',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '需要准备什么', anchor: 'what-you-need' },
      { label: '需要中枢吗？', anchor: 'need-hub' },
      { label: '第一步：选一个中枢', anchor: 'step-hub' },
      { label: '该买哪种中枢', anchor: 'hub-choice' },
      { label: '第二步：一个房间', anchor: 'step-room' },
      { label: '第三步：添加设备', anchor: 'step-devices' },
      { label: '小户型入门方案', anchor: 'small-apartment' },
      { label: '第四步：第一条自动化', anchor: 'step-automations' },
      { label: '第五步：语音和AI以后再说', anchor: 'step-voice' },
      { label: '常见错误', anchor: 'mistakes' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '通过选一个中枢、布置一个带少量支持本地设备的房间、自动化一条日常，然后扩展，来开始智能家居。' },
      { type: 'plain-terms', content: '最大的新手错误是一次买太多设备。相反，先选一个中枢，用两三件本地设备把一个房间跑通，设置一条简单自动化，再从那里成长。本地优先起步有助于让数据保持私密，也可能省去日后重做配置的麻烦。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          '先选中枢——看重隐私就选像 Home Assistant 这样的本地优先中枢',
          '从单个房间开始，而非整座房子',
          '添加少量支持本地的设备（Zigbee 灯泡、一个传感器、一个插座）',
          '创建一两条简单自动化，以了解它的工作方式',
          '等基础稳定后，再添加语音和 AI',
          '避免提前买入很多仅限云端设备的常见错误',
        ],
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: '开始智能家居需要准备什么？',
        content:
          '**基础的智能家居需要四样东西：一个中枢或控制器、几件设备、稳定的家庭网络，以及用来控制的手机或语音助手。** 起步并不需要全屋套装或很大的预算。',
        items: [
          '中枢或控制器——连接设备并运行自动化的“大脑”。可以是 Home Assistant 设备、支持 Matter 的智能音箱或显示屏，也可以是 IKEA DIRIGERA 这样的品牌中枢。',
          '用于非 Wi-Fi 设备的无线电——Zigbee 设备需要协调器，Thread 设备需要边界路由器。许多中枢已内置；否则可用 USB 适配器添加（参见[最佳 Zigbee 和 Thread 适配器](/zh/smart-home/best-zigbee-thread-dongles-2027)）。',
          '两三件入门设备——一只智能灯泡或插座，加一个人体或门窗传感器，就足以了解整套系统如何配合。',
          '稳定的家庭网络——最好用网线把中枢连到路由器，并保持 Wi-Fi 可靠。',
          '手机 App，以及可选的语音控制——语音可以等基础跑通后再加（参见第五步）。',
        ],
      },
      needHub: {
        id: 'need-hub',
        title: '智能家居一定需要中枢吗？',
        content:
          '**不一定：Wi-Fi 设备通常可以用厂商自己的 App，而 Zigbee 设备需要协调器，Thread 设备需要边界路由器。** 当你想让多个品牌在同一个 App 里联动时，中枢才真正有价值。',
        columns: ['设备类型', '额外硬件', '说明'],
        rows: [
          { '设备类型': 'Wi-Fi', '额外硬件': '无需单独中枢', '说明': '多数通过厂商 App 控制' },
          { '设备类型': '基于 Wi-Fi 的 Matter', '额外硬件': 'Matter 控制器', '说明': '用智能音箱或中枢加入同一个 App' },
          { '设备类型': 'Zigbee', '额外硬件': 'Zigbee 协调器', '说明': '许多中枢内置，或用 USB 适配器' },
          { '设备类型': 'Thread（含 Matter）', '额外硬件': 'Thread 边界路由器', '说明': '部分音箱、电视盒子和中枢内置' },
          { '设备类型': '红外电视或空调', '额外硬件': '红外（IR）中枢', '说明': '代替电器遥控器' },
        ],
        items: [
          '**单独设备与中枢的区别：** 单独设备上手快，但常常分散在多个 App 里。中枢把它们集中起来，让一个传感器可以触发另一台设备。',
          '**可以先不买中枢，以后再加。** Matter 设备可以添加到兼容的控制器中，计划扩展时优先选 Matter 或 Zigbee。',
          '**Thread 边界路由器示例：** HomePod mini、HomePod（第 2 代）、Apple TV 4K（第 2 代，或带以太网的第 3 代）、Nest Hub（第 2 代）、Nest Wifi Pro、Google TV Streamer（4K）和 Echo（第 4 代）。',
          '**混用不同品牌时：** 需要几个控制器取决于设备的连接方式。[Matter](https://csa-iot.org/all-solutions/matter/) 已用于包括 SmartThings 在内的多个平台，购买前请确认是否支持 Matter。',
        ],
      },
      stepHub: {
        id: 'step-hub',
        title: '第一步：选一个中枢',
        content:
          '**先选中枢，因为它决定哪些设备协同工作，以及你的系统是否本地运行。** 出于隐私和离线可靠性，像 Home Assistant 这样的本地优先中枢是推荐之路。',
        items: [
          '要完全本地控制就用 Home Assistant——参见[Home Assistant 入门](/zh/smart-home/home-assistant-getting-started)。',
          '基础用途用 Raspberry Pi；若日后还想要本地 AI，就用迷你 PC。',
          '若只想要即插即用的便利，云端生态起步更容易。',
          '[Home Assistant Green](https://www.home-assistant.io/green/) 的建议零售价为 199 美元（不含税，2026 年 12 月 19 日核对）；Zigbee 或 Thread 适配器另购。用 Google 或 Alexa 语音控制时，建议订阅可选服务 Home Assistant Link。',
        ],
      },
      hubChoice: {
        id: 'hub-choice',
        title: '新手应该买哪种智能家居中枢？',
        content:
          '**选择第一个中枢要看你最看重什么——隐私、简单，还是你已有的生态——而不是品牌的热门程度。** 由于 Matter 设备通常可以在兼容的控制器之间迁移，这个选择不再像过去那样难以更改。',
        columns: ['你的情况', '建议起步选择', '主要取舍'],
        rows: [
          { '你的情况': '最看重隐私和离线控制', '建议起步选择': '在专用设备上运行 Home Assistant', '主要取舍': '初始设置比智能音箱更多' },
          { '你的情况': '想要最简单的起步，并且已有 Echo 或 Nest 音箱', '建议起步选择': '用现有的 Alexa 或 Google Home 搭配 Matter 设备', '主要取舍': '部分功能依赖厂商云端' },
          { '你的情况': '使用 iPhone，想要精致简洁的 App', '建议起步选择': '以 HomePod 或 Apple TV 作为家庭中枢的 Apple Home', '主要取舍': '搭配 Apple 设备效果最佳；可选设备较少' },
          { '你的情况': '主要购买 IKEA 设备', '建议起步选择': 'IKEA DIRIGERA 中枢', '主要取舍': '搭配 IKEA 设备效果最佳' },
        ],
        items: [
          '详细比较各种选择：[最佳智能家居中枢](/zh/smart-home/best-smart-home-hubs-2027)和 [Home Assistant、Alexa、Google 对比](/zh/smart-home/home-assistant-vs-alexa-vs-google)。',
          '了解 Matter 如何影响日后更换：[Matter 与本地控制](/zh/smart-home/matter-local-control-guide)。',
        ],
      },
      stepRoom: {
        id: 'step-room',
        title: '第二步：从一个房间开始',
        content:
          '**先布置单个房间，在扩大规模前先了解系统。** 一个房间就足以测试设备、自动化和可靠性。',
        items: [
          '选一个你每天使用的房间（客厅或卧室）。',
          '在买更多之前，先让两三件设备在那里跑通。',
          '确认一切都能本地且可靠地响应。',
        ],
      },
      stepDevices: {
        id: 'step-devices',
        title: '第三步：添加少量支持本地的设备',
        content:
          '**添加少量支持本地的设备——Zigbee 灯泡、一个人体传感器、一个插座——而不是许多仅限云端的设备。** 这有助于让你的配置保持私密且可扩展。',
        items: [
          '为本地控制选择 Zigbee、Z-Wave 或 Matter 设备——参见[最佳智能家居设备 2026](/zh/smart-home/best-smart-home-devices-2026)。',
          '为 Zigbee 设备给中枢添加一个 Zigbee 协调器。',
          '避免基础控制就要求云端账户的设备。',
          '智能插座是很好的第一件设备：无需布线，就能让现有台灯可控。',
          '购买 Wi-Fi 设备前先确认它需要哪个 Wi-Fi 频段，Matter 设备的设置码请保存好。',
        ],
      },
      smallApartment: {
        id: 'small-apartment',
        title: '小户型的入门方案',
        content:
          '**在小户型里，一个中枢、两三只灯泡或插座、一个人体传感器和一个门窗传感器，就能覆盖客厅和卧室。** 在小空间里无线信号范围很少成为问题，所以起步时可以不用中继器。',
        items: [
          '把中枢放在路由器附近，可以的话用网线连接。',
          '租房？选择螺口灯泡和插入式智能插座，未经房东许可不要更换墙壁开关。',
          '第一批自动化：夜间人体触发的走廊灯、日落时亮起的台灯，以及一个关闭所有设备的“晚安”按钮。',
          '一次只添加一类设备，确认运行稳定后再继续购买。',
        ],
      },
      stepAutomations: {
        id: 'step-automations',
        title: '第四步：创建你的第一条自动化',
        content:
          '**做一两条简单自动化来学习基础——例如日落时点亮的灯。** 自动化正是让家“智能”而非仅仅被遥控的关键。',
        items: [
          '从基于时间或传感器的规则开始（日落开灯、人体触发的走廊灯）。',
          '在添加更多之前，测试并调整每条自动化。',
          'Home Assistant 中常见的自动化无需编程。',
        ],
      },
      stepVoice: {
        id: 'step-voice',
        title: '第五步：语音和AI以后再加',
        content:
          '**等基础跑通后再添加语音和 AI 控制，而不是第一天就上。** 本地语音助手和 LLM 大脑很强大，但更适合在稳定的基础之上添加。',
        items: [
          '为免手控制添加本地语音助手——参见[搭建完全本地的语音助手](/zh/smart-home/local-voice-assistant-smart-home)。',
          '为自然语言控制添加本地 LLM 大脑——参见[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide)。',
          '随着上手，逐个房间扩展。',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: '常见新手错误',
        content:
          '**最大的错误是一次买太多、选仅限云端的设备，以及跳过中枢的决定。** 避开这些，其余便很简单。',
        items: [
          '用墙壁开关断电后，智能灯泡也会离线。请保持开关常开，或改用智能开关、按钮。任何墙内开关都应请持证电工安装。',
          '没确认设备能否配合你的中枢、哪些功能需要付费订阅就下单。',
          '忽略基本安全：及时更新、使用不重复的密码，支持时开启两步验证。',
        ],
        columns: ['阶段', '买什么', '相对成本'],
        rows: [
          { '阶段': '中枢', '买什么': '本地中枢 + Zigbee 协调器', '相对成本': '低–中' },
          { '阶段': '第一个房间', '买什么': '2–3 只 Zigbee 灯泡/开关', '相对成本': '低' },
          { '阶段': '传感器', '买什么': '1–2 个人体/门窗传感器', '相对成本': '低' },
          { '阶段': '扩展', '买什么': '按需添加更多本地设备', '相对成本': '随你增长' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '智能家居该先买什么？', a: '先买一个中枢，最好是像 Home Assistant 这样的本地优先中枢，再加一个 Zigbee 协调器和几只 Zigbee 灯泡或一个传感器。中枢决定什么能协同工作，因此应先于单个设备。' },
          { q: '开始智能家居贵吗？', a: '小步起步就不贵。一个本地中枢加一个房间的若干 Zigbee 设备很便宜，再逐步扩展。只有当你一次买很多设备，或选择带订阅的高端云端生态时，成本才会上升。' },
          { q: '搭建智能家居需要编程吗？', a: '不需要。Home Assistant 和云端生态中常见的配置与自动化都通过图形界面完成。高级用户可用 YAML 做复杂自动化，但入门时是可选的。' },
          { q: '新手如何选择智能家居中枢？', a: '按优先级选择。看重隐私和离线控制，就从 Home Assistant 开始；想要最简单的起步，就用你已有的 Alexa、Google Home 或 Apple Home 中枢搭配 Matter 设备；如果主要买 IKEA，DIRIGERA 中枢是成本较低的入门选择。Matter 设备通常之后可以迁移到兼容的其他控制器。' },
          { q: '开始智能家居需要准备什么？', a: '一个中枢或控制器、两三件入门设备（例如灯泡或插座加一个传感器）、稳定的家庭网络和一个手机 App。Zigbee 或 Thread 设备还需要协调器或边界路由器，许多中枢已经内置。' },
          { q: '小户型最适合什么样的智能家居方案？', a: '路由器附近放一个中枢，两三只灯泡或插座，一个人体传感器和一个门窗传感器。租房者应优先选择插入式设备而不是墙内开关，并在扩展前先加上夜间走廊灯之类的自动化。' },
          { q: '新手该选云端还是本地？', a:  '云端生态更易上手，但本地优先中枢有助于让数据保持私密，并可离线工作。如果你看重隐私，从本地优先起步也可能省去日后更困难的迁移，而且对新手依然友好。' },
          { q: '智能家居需要中枢吗？', a: '并非每台设备都需要。Wi-Fi 设备常可用自带 App，但 Zigbee 需要协调器，Thread 需要边界路由器；跨品牌联动则要靠中枢。' },
          { q: '有适合新手的智能家居入门套装吗？', a: '部分品牌有套装，也可以自己搭：一个中枢、一个智能插座或灯泡、一个传感器。买套装前先确认设备支持 Matter 或 Zigbee，并能配合你的中枢。' },
          { q: '电视和空调也能控制吗？', a: '如果它们使用红外遥控器，SwitchBot Hub Mini 这类红外中枢可以发送遥控指令。购买前请确认型号是否支持。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Home Assistant 入门](/zh/smart-home/home-assistant-getting-started) — 配置本地中枢',
          '[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide) — 完整的本地优先全貌',
          '[最佳智能家居设备 2026](/zh/smart-home/best-smart-home-devices-2026) — 按类别买什么',
          '[最佳智能家居中枢](/zh/smart-home/best-smart-home-hubs-2027) — 购买前先比较中枢',
          '[什么是智能家居？](/zh/smart-home/what-is-a-smart-home) — 先打基础',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Home Assistant Green](https://www.home-assistant.io/green/)：价格与无线适配器',
          '[Home Assistant Zigbee（ZHA）文档](https://www.home-assistant.io/integrations/zha/)：Zigbee 协调器',
          '[Apple 支持：Thread 边界路由器](https://support.apple.com/en-us/102078)（英文）',
          '[Google Nest 帮助：Thread](https://support.google.com/googlenest/answer/9249088?hl=zh-Hans)',
          '[Amazon Developer：Thread 支持](https://developer.amazon.com/en-US/docs/alexa/smarthome/thread-support.html)',
          '[Connectivity Standards Alliance：Matter](https://csa-iot.org/all-solutions/matter/)',
          '[SwitchBot API 文档](https://github.com/OpenWonderLabs/SwitchBotAPI)：红外家电',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '智能家居新手：2026 从何处开始',
      description: '智能家居新手入门：先买什么、是否需要中枢，如何用支持本地控制的设备和简单自动化一步步搭建第一个房间，并避开布线、订阅和兼容性方面的常见错误。',
      url: 'https://www.promptquorum.com/zh/smart-home/smart-home-for-beginners-where-to-start',
      inLanguage: 'zh',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: '智能家居配置' }, { '@type': 'Thing', name: 'Home Assistant' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },
}
