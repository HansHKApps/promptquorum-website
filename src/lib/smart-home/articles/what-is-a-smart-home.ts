import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-en.webp',
    title: 'What Is a Smart Home? A 2026 Beginner\'s Guide',
    seoTitle: 'What Is a Smart Home? Complete 2026 Beginner\'s Guide',
    intro:
      'A smart home is a set of connected devices you monitor, automate, and control by app or voice. This beginner\'s guide explains the core idea, the device categories, how hubs tie devices together, the cloud-versus-local choice that defines privacy in 2026, the major ecosystems, and where to go next if you want a private setup.',
    metaDescription:
      'A smart home is connected devices you control by app or voice. The 2026 beginner\'s guide: categories, hubs, the cloud-vs-local choice, and major ecosystems.',
    twitterDescription:
      'What is a smart home? Connected devices you automate and control by app or voice. The 2026 beginner\'s guide to categories, hubs, and cloud vs local.',
    readTime: '9 min read',
    educationalLevel: 'Beginner',
    audience: 'Newcomers planning their first smart home',
    primaryTerm: 'smart home',
    targetKeywords: [
      'what is a smart home',
      'smart home explained',
      'smart home basics',
      'smart home for beginners',
      'cloud vs local smart home',
    ],
    leadAnswerBlock:
      '**A smart home is a collection of internet- or hub-connected devices — lights, thermostats, locks, cameras, sensors — that you can monitor, automate, and control from an app or by voice.** A key 2026 decision is cloud versus local control, because it shapes your privacy and reliability.',
    quickAnswerTop: {
      en: {
        question: 'What is a smart home?',
        answer:
          'A smart home is a home where connected devices can be controlled and automated through an app, a hub, or voice commands. Devices span lighting, climate, security, entertainment, and sensors. Whether they run through a manufacturer cloud or locally on a hub determines how private and reliable the system is.',
        bullets: [
          'Connected devices controlled by app, hub, or voice',
          'Categories: lighting, climate, security, entertainment, sensors',
          'A hub ties devices together and runs automations',
          'Cloud vs local control is the key 2026 choice',
          'Major ecosystems: Alexa, Google Home, Apple Home, Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'The Core Idea', anchor: 'core-idea' },
      { label: 'The Device Categories', anchor: 'categories' },
      { label: 'How It Works', anchor: 'how-it-works' },
      { label: 'Hubs and How Devices Talk', anchor: 'hubs' },
      { label: 'Cloud vs Local', anchor: 'cloud-vs-local' },
      { label: 'The Major Ecosystems', anchor: 'ecosystems' },
      { label: 'Benefits and Drawbacks', anchor: 'pros-cons' },
      { label: 'Where to Go Next', anchor: 'next' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'A smart home is connected devices — lights, thermostats, locks, cameras, sensors — that you monitor, automate, and control by app or voice.' },
      { type: 'plain-terms', content: 'A smart home just means everyday devices that can talk to each other and to you. You can turn the lights off from your phone, have the heating drop when you leave, or ask a speaker to lock the door. The big choice is whether all of that runs through a company\'s cloud or stays on a hub in your home.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'A smart home is connected devices controlled by app, hub, or voice',
          'The five common categories are lighting, climate, security, entertainment, and sensors',
          'A hub coordinates devices and runs automations so they work together',
          'Cloud control routes commands through a vendor server; local control keeps them at home',
          'Local control means more privacy and offline reliability — the key 2026 distinction',
          'The four major ecosystems are Amazon Alexa, Google Home, Apple Home, and Home Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: 'The Core Idea',
        content:
          '**A smart home turns ordinary devices into ones you can monitor, automate, and control remotely or by voice.** Automation — devices acting on their own based on triggers — is what separates a smart home from a collection of remote-controlled gadgets.',
        items: [
          '**Monitor:** see device state (is the door locked, is it warm) from anywhere.',
          '**Automate:** set rules ("turn the porch light on at sunset") so devices act without you.',
          '**Control:** use an app or a voice assistant to operate devices directly.',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'How Does a Smart Home Work?',
        content:
          '**A smart home works by linking devices to a controller that receives a trigger and sends a command.** The controller can be a manufacturer app in the cloud, a voice assistant, or a hub in your home.',
        items: [
          '**Device:** a sensor reports something (motion, temperature, an open door) or an actuator does something (a bulb, plug, lock, or thermostat).',
          '**Connection:** devices communicate over Wi-Fi, Zigbee, Z-Wave, or Thread.',
          '**Controller:** an app, speaker, or hub knows which devices you have and passes commands to them.',
          '**Automation:** a rule joins a trigger to an action, for example "if motion is detected after sunset, turn on the hall light".',
        ],
      },
      categories: {
        id: 'categories',
        title: 'The Five Smart Home Device Categories',
        content:
          '**Most smart home devices fall into five categories: lighting, climate, security, entertainment, and sensors.** Many devices come in both cloud-only and local-capable versions.',
        columns: ['Category', 'Example devices', 'Cloud or local'],
        rows: [
          { 'Category': 'Lighting', 'Example devices': 'Smart bulbs, switches, plugs', 'Cloud or local': 'Both (Zigbee/Matter are local)' },
          { 'Category': 'Climate', 'Example devices': 'Thermostats, smart radiator valves', 'Cloud or local': 'Both' },
          { 'Category': 'Security', 'Example devices': 'Cameras, smart locks, doorbells', 'Cloud or local': 'Often cloud; local options exist' },
          { 'Category': 'Entertainment', 'Example devices': 'Speakers, TVs, streaming devices', 'Cloud or local': 'Mostly cloud' },
          { 'Category': 'Sensors', 'Example devices': 'Motion, door/window, temperature', 'Cloud or local': 'Both (Zigbee/Z-Wave are local)' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: 'What Is a Smart Home Hub?',
        content:
          '**A hub is the coordinator that lets devices talk to each other and run automations, often bridging different wireless protocols.** Some ecosystems use a dedicated hub; others use a speaker or your phone.',
        items: [
          'A hub bridges protocols like Zigbee and Z-Wave to your network — see [smart home protocols explained](/smart-home/smart-home-protocols-explained).',
          'Local hubs (like Home Assistant) run automations without the internet.',
          'Cloud ecosystems may not need a separate hub but depend on their servers.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Cloud vs Local: The 2026 Dividing Line',
        content:
          '**Cloud control sends your commands to a vendor server; local control keeps them inside your home.** This is the choice that determines privacy, offline reliability, and whether a vendor can change or discontinue your devices.',
        items: [
          '**Cloud:** easy setup, but data leaves your home and features can stop if the service does.',
          '**Local:** more setup, but private, offline-capable, and not dependent on a vendor cloud — see [the complete local smart home guide](/smart-home/local-smart-home-complete-guide).',
          '**Why beginners should care:** the choice is hard to reverse later, so it is worth deciding early.',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: 'The Major Ecosystems',
        content:
          '**The four major ecosystems are Amazon Alexa, Google Home, Apple Home, and Home Assistant — they differ most on privacy and local control.** Home Assistant is built around local control; Alexa and Google are cloud-first.',
        items: [
          '**Amazon Alexa:** wide device support, cloud-first, voice-led.',
          '**Google Home:** broad support and strong voice, cloud-first.',
          '**Apple Home:** more privacy-focused, with some local control via a home hub.',
          '**Home Assistant:** open-source and local-first, with privacy as a stated goal — compared in [ecosystems compared](/smart-home/smart-home-ecosystems-compared).',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: 'Benefits and Drawbacks of a Smart Home',
        content:
          '**A smart home mainly adds convenience and remote control, in exchange for setup effort, cost, and new privacy and security questions.** How the trade-off turns out depends on the devices you choose and where they are controlled from.',
        items: [
          '**Benefit, convenience:** routines handle repeated tasks such as switching lights or changing the temperature.',
          '**Benefit, energy:** schedules and presence detection can cut wasted heating and lighting; the savings depend on your home and habits.',
          '**Benefit, awareness and accessibility:** you get alerts about open doors or water leaks, and voice control can help people with limited mobility.',
          '**Drawback, cost and effort:** devices, a hub, and setup time add up.',
          '**Drawback, compatibility:** not every device works with every ecosystem.',
          '**Drawback, privacy and dependency:** cloud devices send data to vendor servers and can lose features when the internet or the service is unavailable.',
        ],
      },
      next: {
        id: 'next',
        title: 'Where to Go Next',
        content:
          '**If privacy matters, start down the local-first path; if you just want convenience, a cloud ecosystem is the quickest start.** Either way, begin with one room.',
        items: [
          'New and want a step-by-step path? See [smart home for beginners: where to start](/smart-home/smart-home-for-beginners-where-to-start).',
          'Care about privacy? See [the complete local smart home guide](/smart-home/local-smart-home-complete-guide).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Do I need a hub for a smart home?', a: 'Not always. Wi-Fi devices and cloud ecosystems can work without a dedicated hub, but a hub is needed for local protocols like Zigbee and Z-Wave and for running automations locally. A local hub like Home Assistant also keeps your system working offline.' },
          { q: 'Is a smart home secure?', a: 'It can be, but security depends on the devices and setup. Cloud devices expose data to vendor servers; local setups keep data at home. Use strong passwords, keep firmware updated, and prefer local-capable devices for sensitive areas like cameras.' },
          { q: 'Cloud or local — which is better for beginners?', a: 'Cloud ecosystems are easier to start with; local setups take more effort but offer privacy and offline reliability. If privacy matters to you, starting local-first avoids a harder migration later.' },
          { q: 'What is the cheapest way to start a smart home?', a: 'Begin with one room and a few inexpensive local-capable devices (a couple of smart bulbs or plugs and a sensor) plus a hub. Expanding gradually avoids overspending and lets you learn before committing to an ecosystem.' },
          { q: 'What is Matter, and do I need it for a smart home?', a: 'Matter is a shared connectivity standard — backed by Amazon, Google, Apple, Samsung, and other manufacturers through the Connectivity Standards Alliance — that lets certified devices work across more than one ecosystem instead of locking you into a single app. You do not need Matter to build a smart home; Zigbee, Z-Wave, and Wi-Fi devices still work fine on their own. Choosing Matter-certified devices where available simply reduces the risk of being stuck if you switch ecosystems later.' },
          { q: 'Can I mix devices from different smart home ecosystems?', a: 'Yes, within limits. Matter-certified devices can join more than one ecosystem — a Matter lock, for example, can work with both Apple Home and Google Home. Devices without Matter support are usually tied to their own manufacturer app or protocol, so mixing brands works best when you check for Matter support first or choose a hub, like Home Assistant, that is built to bridge multiple protocols.' },
          { q: 'Does a smart home still work if the internet goes down?', a: 'It depends on whether control is local or cloud-based. Locally controlled devices — using Zigbee, Z-Wave, Thread, or a local hub like Home Assistant — keep running automations without internet. Cloud-controlled devices lose remote access and voice control during an outage, though many keep basic manual operation (a light switch still works even when the app does not).' },
          { q: 'What is a smart home device?', a: 'A smart home device is a product that connects to a network so you can control it remotely or have it act automatically. Common examples are smart bulbs, plugs, thermostats, locks, cameras, speakers, and motion or door sensors.' },
          { q: 'What is a smart home system?', a: 'A smart home system is the devices plus the software that coordinates them: an app, a voice assistant, or a hub with automation rules. The terms smart house and home automation usually describe the same idea.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[The Complete Guide to a Local Smart Home](/smart-home/local-smart-home-complete-guide) — the private, no-cloud path',
          '[The History of Smart Home Technology](/smart-home/history-of-smart-home-technology) — how we got here',
          '[Smart Home for Beginners: Where to Start](/smart-home/smart-home-for-beginners-where-to-start) — your first steps',
          '[Smart Home Ecosystems Compared](/smart-home/smart-home-ecosystems-compared) — pick a platform',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'What Is a Smart Home? A 2026 Beginner\'s Guide',
      description: 'A smart home is connected devices you control by app or voice. The 2026 beginner\'s guide: categories, hubs, the cloud-vs-local choice, and major ecosystems.',
      url: 'https://www.promptquorum.com/smart-home/what-is-a-smart-home',
      inLanguage: 'en',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Smart home' }, { '@type': 'Thing', name: 'Home automation' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-ar.webp',
    title: 'ما هو المنزل الذكي؟ دليل المبتدئين لعام ⁨2026⁩',
    seoTitle: 'ما هو المنزل الذكي؟ الدليل الشامل للمبتدئين ⁨2026⁩',
    intro:
      'المنزل الذكي مجموعة من الأجهزة المتصلة التي تراقبها وتُشغّلها تلقائيًا وتتحكم بها عبر تطبيق أو صوت. يشرح هذا الدليل للمبتدئين الفكرة الأساسية وفئات الأجهزة وكيف تربط المحاور الأجهزة ببعضها، واختيار السحابة مقابل المحلي الذي يحدد الخصوصية في 2026، والمنظومات الرئيسية، وما الذي تفعله لاحقًا إذا أردت إعدادًا خاصًا.',
    metaDescription:
      '5 فئات من الأجهزة، 4 منظومات رئيسية، وقرار واحد محوري: السحابة أم المحلي. دليل المبتدئين الشامل لبناء المنزل الذكي في 2026.',
    twitterDescription:
      'ما هو المنزل الذكي؟ أجهزة متصلة تُشغّلها تلقائيًا وتتحكم بها عبر تطبيق أو صوت. دليل المبتدئين 2026 للفئات والمحاور والسحابة مقابل المحلي.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Beginner',
    audience: 'المبتدئون الذين يخططون لمنزلهم الذكي الأول',
    primaryTerm: 'smart home',
    targetKeywords: [
      'ما هو المنزل الذكي',
      'شرح المنزل الذكي',
      'أساسيات المنزل الذكي',
      'المنزل الذكي للمبتدئين',
      'السحابة مقابل المحلي في المنزل الذكي',
    ],
    leadAnswerBlock:
      '**المنزل الذكي مجموعة من الأجهزة المتصلة عبر الإنترنت أو محور — مصابيح وموازنات حرارة وأقفال وكاميرات وحساسات — يمكنك مراقبتها وتشغيلها تلقائيًا والتحكم بها من تطبيق أو بالصوت.** من القرارات الأساسية في 2026 الاختيار بين السحابة والتحكم المحلي، لأنه يؤثر في خصوصيتك وموثوقية نظامك.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو المنزل الذكي؟',
        answer:
          'المنزل الذكي منزل تُتحكَّم بأجهزته المتصلة وتُشغَّل تلقائيًا عبر تطبيق أو محور أو أوامر صوتية. تشمل الأجهزة الإضاءة والمناخ والأمن والترفيه والحساسات. ما إذا كانت تعمل عبر سحابة المصنّع أو محليًا على محور يحدد مدى خصوصية النظام وموثوقيته.',
        bullets: [
          'أجهزة متصلة تُتحكَّم بها بتطبيق أو محور أو صوت',
          'الفئات: الإضاءة والمناخ والأمن والترفيه والحساسات',
          'المحور يربط الأجهزة ويُشغّل الأتمتات',
          'السحابة مقابل التحكم المحلي هو الاختيار الرئيسي في 2026',
          'المنظومات الرئيسية: Alexa وGoogle Home وApple Home وHome Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'الفكرة الأساسية', anchor: 'core-idea' },
      { label: 'فئات الأجهزة', anchor: 'categories' },
      { label: 'طريقة العمل', anchor: 'how-it-works' },
      { label: 'المحاور وطريقة تواصل الأجهزة', anchor: 'hubs' },
      { label: 'السحابة مقابل المحلي', anchor: 'cloud-vs-local' },
      { label: 'المنظومات الرئيسية', anchor: 'ecosystems' },
      { label: 'المزايا والعيوب', anchor: 'pros-cons' },
      { label: 'ما تفعله لاحقًا', anchor: 'next' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'المنزل الذكي أجهزة متصلة — مصابيح وموازنات حرارة وأقفال وكاميرات وحساسات — تراقبها وتُشغّلها تلقائيًا وتتحكم بها بتطبيق أو صوت.' },
      { type: 'plain-terms', content: 'المنزل الذكي يعني ببساطة أجهزة يومية تتواصل مع بعضها ومعك. يمكنك إطفاء الأضواء من هاتفك، وتخفيض التدفئة عند خروجك، أو مطالبة سماعة بقفل الباب. السؤال الكبير هو ما إذا كان كل ذلك يعمل عبر سحابة شركة ما أو يبقى على محور في منزلك.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'المنزل الذكي أجهزة متصلة تُتحكَّم بها بتطبيق أو محور أو صوت',
          'الفئات الخمس الشائعة: الإضاءة والمناخ والأمن والترفيه والحساسات',
          'المحور ينسّق الأجهزة ويُشغّل الأتمتات لتعمل معًا',
          'التحكم السحابي يُوجّه الأوامر عبر خادم المورد؛ المحلي يُبقيها في المنزل',
          'التحكم المحلي يعني خصوصية أكبر وموثوقية بلا إنترنت — التمييز الرئيسي في 2026',
          'المنظومات الأربع الكبرى: Amazon Alexa وGoogle Home وApple Home وHome Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: 'الفكرة الأساسية',
        content:
          '**المنزل الذكي يحوّل الأجهزة العادية إلى أجهزة يمكنك مراقبتها وتشغيلها تلقائيًا والتحكم بها عن بُعد أو بالصوت.** الأتمتة — وهي تصرّف الأجهزة من تلقاء نفسها بناءً على محفّزات — هي ما يُميّز المنزل الذكي عن مجموعة من الأدوات التي تعمل عن بُعد.',
        items: [
          '**المراقبة:** رؤية حالة الجهاز (هل الباب مقفل، هل الجو دافئ) من أي مكان.',
          '**الأتمتة:** وضع قواعد ("أضئ ضوء الشرفة عند الغروب") لتتصرف الأجهزة دونك.',
          '**التحكم:** استخدام تطبيق أو مساعد صوتي لتشغيل الأجهزة مباشرة.',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'كيف يعمل المنزل الذكي؟',
        content:
          '**يعمل المنزل الذكي بربط الأجهزة بوحدة تحكم تستقبل محفّزًا ثم ترسل أمرًا.** قد تكون وحدة التحكم تطبيق الشركة المصنّعة في السحابة، أو مساعدًا صوتيًا، أو محورًا في منزلك.',
        items: [
          '**الجهاز:** يبلّغ الحساس عن حدث (حركة أو حرارة أو باب مفتوح)، أو ينفّذ جهاز آخر فعلًا (مصباح أو قابس أو قفل أو موازن حرارة).',
          '**الاتصال:** تتواصل الأجهزة عبر Wi-Fi أو Zigbee أو Z-Wave أو Thread.',
          '**وحدة التحكم:** يعرف التطبيق أو السماعة أو المحور أجهزتك وينقل الأوامر إليها.',
          '**الأتمتة:** تربط القاعدة بين محفّز وإجراء، مثل "إذا رُصدت حركة بعد الغروب فأضئ مصباح الممر".',
        ],
      },
      categories: {
        id: 'categories',
        title: 'فئات أجهزة المنزل الذكي الخمس',
        content:
          '**تقع معظم أجهزة المنزل الذكي في خمس فئات: الإضاءة والمناخ والأمن والترفيه والحساسات.** كثير من الأجهزة متاح بنسختَين: سحابية فقط أو قادرة على العمل محليًا.',
        columns: ['الفئة', 'أمثلة على الأجهزة', 'السحابة أم المحلي'],
        rows: [
          { 'الفئة': 'الإضاءة', 'أمثلة على الأجهزة': 'مصابيح ذكية ومفاتيح وقوابس', 'السحابة أم المحلي': 'الاثنان (Zigbee/Matter محلي)' },
          { 'الفئة': 'المناخ', 'أمثلة على الأجهزة': 'موازنات حرارة وصمامات مشعّات ذكية', 'السحابة أم المحلي': 'الاثنان' },
          { 'الفئة': 'الأمن', 'أمثلة على الأجهزة': 'كاميرات وأقفال ذكية وأجراس أبواب', 'السحابة أم المحلي': 'غالبًا سحابي؛ توجد خيارات محلية' },
          { 'الفئة': 'الترفيه', 'أمثلة على الأجهزة': 'سماعات وتلفزيونات وأجهزة بث', 'السحابة أم المحلي': 'سحابي في معظمه' },
          { 'الفئة': 'الحساسات', 'أمثلة على الأجهزة': 'حركة وباب/نافذة ودرجة حرارة', 'السحابة أم المحلي': 'الاثنان (Zigbee/Z-Wave محلي)' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: 'ما هو محور المنزل الذكي؟',
        content:
          '**المحور هو المنسّق الذي يُمكّن الأجهزة من التواصل مع بعضها وتشغيل الأتمتات، وغالبًا يجسر بروتوكولات لاسلكية مختلفة.** بعض المنظومات تستخدم محورًا مخصصًا؛ وأخرى تستخدم سماعة أو هاتفك.',
        items: [
          'المحور يجسر بروتوكولات مثل Zigbee وZ-Wave إلى شبكتك — اطّلع على [شرح بروتوكولات المنزل الذكي](/ar/smart-home/smart-home-protocols-explained).',
          'المحاور المحلية (مثل Home Assistant) تُشغّل الأتمتات بدون إنترنت.',
          'المنظومات السحابية قد لا تحتاج محورًا منفصلًا لكنها تعتمد على خوادمها.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'السحابة مقابل المحلي: خط الفصل في 2026',
        content:
          '**التحكم السحابي يُرسل أوامرك إلى خادم المورد؛ التحكم المحلي يُبقيها داخل منزلك.** هذا هو الاختيار الذي يحدد الخصوصية والموثوقية بلا إنترنت وما إذا كان المورد قادرًا على تغيير أجهزتك أو إيقافها.',
        items: [
          '**السحابة:** إعداد سهل، لكن البيانات تغادر منزلك وقد تتوقف الميزات إذا أُوقفت الخدمة.',
          '**المحلي:** يتطلب إعدادًا أكثر، لكنه خاص وقادر على العمل بلا إنترنت وغير تابع لسحابة المورد — اطّلع على [الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide).',
          '**لماذا يجب على المبتدئين الاهتمام:** القرار يصعب التراجع عنه لاحقًا، لذا من الأفضل اتخاذه مبكرًا.',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: 'المنظومات الرئيسية',
        content:
          '**المنظومات الأربع الكبرى هي Amazon Alexa وGoogle Home وApple Home وHome Assistant — وتتمايز أكثر ما تتمايز في الخصوصية والتحكم المحلي.** Home Assistant مصمَّم حول التحكم المحلي؛ Alexa وGoogle سحابيان أولًا.',
        items: [
          '**Amazon Alexa:** دعم واسع للأجهزة، سحابي أولًا، يقوده الصوت.',
          '**Google Home:** دعم واسع وصوت قوي، سحابي أولًا.',
          '**Apple Home:** أكثر تركيزًا على الخصوصية مع بعض التحكم المحلي عبر محور المنزل.',
          '**Home Assistant:** مفتوح المصدر، محلي أولًا، والخصوصية هدف معلن له — مقارن في [مقارنة المنظومات](/ar/smart-home/smart-home-ecosystems-compared).',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: 'مزايا المنزل الذكي وعيوبه',
        content:
          '**يوفر المنزل الذكي أساسًا الراحة والتحكم عن بُعد، مقابل جهد في الإعداد وتكلفة وأسئلة جديدة حول الخصوصية والأمان.** وتتوقف الموازنة على الأجهزة التي تختارها والمكان الذي تُدار منه.',
        items: [
          '**ميزة، الراحة:** تتولى الروتينات المهام المتكررة مثل تشغيل الأضواء أو ضبط الحرارة.',
          '**ميزة، الطاقة:** قد تقلل الجداول ورصد الوجود التدفئة والإضاءة غير الضرورية، ويتوقف التوفير على منزلك وعاداتك.',
          '**ميزة، التنبيهات وسهولة الوصول:** تصلك تنبيهات بالأبواب المفتوحة أو تسرب المياه، وقد يساعد التحكم الصوتي محدودي الحركة.',
          '**عيب، التكلفة والجهد:** تتراكم تكلفة الأجهزة والمحور ووقت الإعداد.',
          '**عيب، التوافق:** لا يعمل كل جهاز مع كل منظومة.',
          '**عيب، الخصوصية والاعتماد:** ترسل الأجهزة السحابية البيانات إلى خوادم المورد وقد تفقد ميزات عند تعذر الإنترنت أو الخدمة.',
        ],
      },
      next: {
        id: 'next',
        title: 'ما تفعله لاحقًا',
        content:
          '**إذا كانت الخصوصية مهمة، ابدأ مسار المحلي أولًا؛ وإذا أردت الراحة فقط، فالمنظومة السحابية أسرع بداية.** في كلتا الحالتين، ابدأ بغرفة واحدة.',
        items: [
          'جديد وتريد مسارًا خطوة بخطوة؟ اطّلع على [المنزل الذكي للمبتدئين: من أين تبدأ](/ar/smart-home/smart-home-for-beginners-where-to-start).',
          'تهتم بالخصوصية؟ اطّلع على [الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل أحتاج محورًا للمنزل الذكي؟', a: 'ليس دائمًا. أجهزة Wi-Fi والمنظومات السحابية تعمل بدون محور مخصص، لكن المحور ضروري للبروتوكولات المحلية مثل Zigbee وZ-Wave وللتشغيل المحلي للأتمتات. المحور المحلي مثل Home Assistant يُبقي نظامك يعمل بلا إنترنت أيضًا.' },
          { q: 'هل المنزل الذكي آمن؟', a: 'يمكن أن يكون كذلك، لكن الأمان يعتمد على الأجهزة والإعداد. الأجهزة السحابية تُعرّض البيانات لخوادم المورد؛ الإعدادات المحلية تُبقي البيانات في المنزل. استخدم كلمات مرور قوية وحدّث البرامج الثابتة وفضّل الأجهزة القادرة محليًا للمناطق الحساسة كالكاميرات.' },
          { q: 'السحابة أم المحلي — أيهما أفضل للمبتدئين؟', a: 'المنظومات السحابية أسهل في البداية؛ الإعداد المحلي يتطلب جهدًا أكثر لكنه يوفر الخصوصية والموثوقية بلا إنترنت. إذا كانت الخصوصية تهمك، فالبداية المحلية تتجنب انتقالًا أصعب لاحقًا.' },
          { q: 'ما أرخص طريقة لبدء منزل ذكي؟', a: 'ابدأ بغرفة واحدة وبضعة أجهزة قادرة محليًا وبسعر معقول (مصباحان أو قابسان وحساس) إضافةً إلى محور. التوسع التدريجي يتجنب الإنفاق الزائد ويتيح لك التعلم قبل الالتزام بمنظومة.' },
          { q: 'ما هو Matter، وهل أحتاجه للمنزل الذكي؟', a: 'Matter معيار اتصال مشترك — تدعمه Amazon وGoogle وApple وSamsung وشركات أخرى عبر Connectivity Standards Alliance — يتيح للأجهزة المعتمدة العمل مع أكثر من منظومة بدلًا من حصرك في تطبيق واحد. لست بحاجة إلى Matter لبناء منزل ذكي؛ أجهزة Zigbee وZ-Wave وWi-Fi تعمل جيدًا بمفردها. اختيار أجهزة معتمدة من Matter عند توفرها يقلّل فقط من خطر التقيّد إذا غيّرت المنظومة لاحقًا.' },
          { q: 'هل يمكنني مزج أجهزة من منظومات منزل ذكي مختلفة؟', a: 'نعم، ضمن حدود. الأجهزة المعتمدة من Matter يمكنها الانضمام إلى أكثر من منظومة — فقفل Matter مثلًا يعمل مع Apple Home وGoogle Home معًا. الأجهزة غير المدعومة بـMatter تبقى عادة مرتبطة بتطبيق أو بروتوكول الشركة المصنّعة، لذا يعمل مزج العلامات التجارية بشكل أفضل إذا تحققت أولًا من دعم Matter أو اخترت محورًا مثل Home Assistant مصمَّمًا لربط بروتوكولات متعددة.' },
          { q: 'هل يستمر المنزل الذكي بالعمل إذا انقطع الإنترنت؟', a: 'يعتمد ذلك على ما إذا كان التحكم محليًا أم سحابيًا. الأجهزة التي تُتحكَّم بها محليًا — عبر Zigbee أوZ-Wave أوThread أو محور محلي مثل Home Assistant — تواصل تشغيل الأتمتات بدون إنترنت. الأجهزة السحابية تفقد الوصول عن بُعد والتحكم الصوتي أثناء الانقطاع، لكن كثيرًا منها يحتفظ بالتشغيل اليدوي الأساسي (مفتاح الإضاءة يعمل حتى لو تعطّل التطبيق).' },
          { q: 'ما هو جهاز المنزل الذكي؟', a: 'منتج يتصل بشبكة فيمكنك التحكم به عن بُعد أو يعمل تلقائيًا. من الأمثلة الشائعة المصابيح والقوابس وموازنات الحرارة والأقفال والكاميرات والسماعات وحساسات الحركة وفتح الأبواب.' },
          { q: 'ما هو نظام المنزل الذكي؟', a: 'هو الأجهزة مع البرمجيات التي تنسّقها: تطبيق أو مساعد صوتي أو محور فيه قواعد أتمتة. ويشير مصطلحا البيت الذكي وأتمتة المنزل عادةً إلى الفكرة نفسها.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide) — المسار الخاص بلا سحابة',
          '[تاريخ تكنولوجيا المنزل الذكي](/ar/smart-home/history-of-smart-home-technology) — كيف وصلنا إلى هنا',
          '[المنزل الذكي للمبتدئين: من أين تبدأ](/ar/smart-home/smart-home-for-beginners-where-to-start) — خطواتك الأولى',
          '[مقارنة منظومات المنزل الذكي](/ar/smart-home/smart-home-ecosystems-compared) — اختَر منصة',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ما هو المنزل الذكي؟ دليل المبتدئين لعام 2026',
      description: 'المنزل الذكي هو أجهزة متصلة تتحكم بها عبر تطبيق أو صوت. دليل المبتدئين 2026: الفئات والمحاور واختيار السحابة مقابل المحلي والمنظومات الرئيسية.',
      url: 'https://www.promptquorum.com/ar/smart-home/what-is-a-smart-home',
      inLanguage: 'ar',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'المنزل الذكي' }, { '@type': 'Thing', name: 'أتمتة المنزل' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-de.webp',
    title: 'Was ist ein Smart Home? Ein Einsteiger-Leitfaden für 2026',
    seoTitle: 'Was ist ein Smart Home? Einsteiger-Leitfaden 2026',
    intro:
      'Ein Smart Home ist eine Reihe vernetzter Geräte, die Sie per App oder Stimme überwachen, automatisieren und steuern. Dieser Einsteiger-Leitfaden erklärt die Grundidee, die Gerätekategorien, wie Hubs Geräte verbinden, die Cloud-gegen-lokal-Entscheidung, die 2026 über den Datenschutz bestimmt, die großen Ökosysteme und wohin Sie als Nächstes gehen, wenn Sie eine private Lösung wollen.',
    metaDescription:
      'Ein Smart Home sind vernetzte Geräte, die Sie per App oder Stimme steuern. Der Einsteiger-Leitfaden 2026: Kategorien, Hubs, Cloud gegen lokal und Ökosysteme.',
    twitterDescription:
      'Was ist ein Smart Home? Vernetzte Geräte, die Sie per App oder Stimme automatisieren und steuern. Der Einsteiger-Leitfaden 2026 zu Kategorien, Hubs und Cloud gegen lokal.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Beginner',
    audience: 'Einsteiger, die ihr erstes Smart Home planen',
    primaryTerm: 'smart home',
    targetKeywords: [
      'was ist ein smart home',
      'smart home erklärt',
      'smart home grundlagen',
      'smart home für einsteiger',
      'cloud gegen lokal smart home',
    ],
    leadAnswerBlock:
      '**Ein Smart Home ist eine Sammlung über Internet oder Hub vernetzter Geräte – Lampen, Thermostate, Schlösser, Kameras, Sensoren –, die Sie per App oder Stimme überwachen, automatisieren und steuern können.** Eine zentrale Entscheidung 2026 ist Cloud gegen lokale Steuerung, denn sie prägt Ihren Datenschutz und Ihre Zuverlässigkeit.',
    quickAnswerTop: {
      de: {
        question: 'Was ist ein Smart Home?',
        answer:
          'Ein Smart Home ist ein Zuhause, in dem vernetzte Geräte über eine App, einen Hub oder Sprachbefehle gesteuert und automatisiert werden. Die Geräte reichen von Beleuchtung über Klima und Sicherheit bis zu Unterhaltung und Sensoren. Ob sie über eine Hersteller-Cloud oder lokal auf einem Hub laufen, bestimmt, wie privat und zuverlässig das System ist.',
        bullets: [
          'Vernetzte Geräte, gesteuert per App, Hub oder Stimme',
          'Kategorien: Beleuchtung, Klima, Sicherheit, Unterhaltung, Sensoren',
          'Ein Hub verbindet Geräte und führt Automatisierungen aus',
          'Cloud gegen lokale Steuerung ist die zentrale Entscheidung 2026',
          'Große Ökosysteme: Alexa, Google Home, Apple Home, Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Die Grundidee', anchor: 'core-idea' },
      { label: 'Die Gerätekategorien', anchor: 'categories' },
      { label: 'So funktioniert es', anchor: 'how-it-works' },
      { label: 'Hubs und wie Geräte sprechen', anchor: 'hubs' },
      { label: 'Cloud gegen lokal', anchor: 'cloud-vs-local' },
      { label: 'Die großen Ökosysteme', anchor: 'ecosystems' },
      { label: 'Vor- und Nachteile', anchor: 'pros-cons' },
      { label: 'Wohin als Nächstes', anchor: 'next' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ein Smart Home sind vernetzte Geräte – Lampen, Thermostate, Schlösser, Kameras, Sensoren –, die Sie per App oder Stimme überwachen, automatisieren und steuern.' },
      { type: 'plain-terms', content: 'Ein Smart Home bedeutet einfach Alltagsgeräte, die miteinander und mit Ihnen kommunizieren können. Sie schalten das Licht per Handy aus, lassen die Heizung beim Verlassen herunterfahren oder bitten einen Lautsprecher, die Tür zu verriegeln. Die große Frage ist, ob all das über die Cloud eines Unternehmens läuft oder auf einem Hub bei Ihnen zu Hause bleibt.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Ein Smart Home sind vernetzte Geräte, gesteuert per App, Hub oder Stimme',
          'Die fünf üblichen Kategorien sind Beleuchtung, Klima, Sicherheit, Unterhaltung und Sensoren',
          'Ein Hub koordiniert Geräte und führt Automatisierungen aus, damit sie zusammenarbeiten',
          'Cloud-Steuerung leitet Befehle über einen Hersteller-Server; lokale Steuerung hält sie zu Hause',
          'Lokale Steuerung bedeutet mehr Datenschutz und Offline-Zuverlässigkeit – die zentrale Unterscheidung 2026',
          'Die vier großen Ökosysteme sind Amazon Alexa, Google Home, Apple Home und Home Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: 'Die Grundidee',
        content:
          '**Ein Smart Home macht aus gewöhnlichen Geräten solche, die Sie überwachen, automatisieren und aus der Ferne oder per Stimme steuern können.** Automatisierung – Geräte handeln aufgrund von Auslösern von selbst – unterscheidet ein Smart Home von einer Sammlung ferngesteuerter Geräte.',
        items: [
          '**Überwachen:** den Gerätezustand (ist die Tür verriegelt, ist es warm) von überall sehen.',
          '**Automatisieren:** Regeln festlegen („Schalte das Außenlicht bei Sonnenuntergang ein"), damit Geräte ohne Sie handeln.',
          '**Steuern:** eine App oder einen Sprachassistenten nutzen, um Geräte direkt zu bedienen.',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Wie funktioniert ein Smart Home?',
        content:
          '**Ein Smart Home funktioniert, indem Geräte mit einer Steuerzentrale verbunden sind, die auf einen Auslöser hin einen Befehl sendet.** Diese Zentrale kann eine Hersteller-App in der Cloud, ein Sprachassistent oder ein Hub bei Ihnen zu Hause sein.',
        items: [
          '**Gerät:** Ein Sensor meldet etwas (Bewegung, Temperatur, offene Tür) oder ein Aktor führt etwas aus (Lampe, Steckdose, Schloss oder Thermostat).',
          '**Verbindung:** Die Geräte kommunizieren über WLAN, Zigbee, Z-Wave oder Thread.',
          '**Steuerzentrale:** Eine App, ein Lautsprecher oder ein Hub kennt Ihre Geräte und gibt Befehle an sie weiter.',
          '**Automatisierung:** Eine Regel verknüpft Auslöser und Aktion, zum Beispiel „Bei Bewegung nach Sonnenuntergang das Flurlicht einschalten“.',
        ],
      },
      categories: {
        id: 'categories',
        title: 'Die fünf Smart-Home-Gerätekategorien',
        content:
          '**Die meisten Smart-Home-Geräte fallen in fünf Kategorien: Beleuchtung, Klima, Sicherheit, Unterhaltung und Sensoren.** Viele Geräte gibt es sowohl in reinen Cloud- als auch in lokal-fähigen Varianten.',
        columns: ['Kategorie', 'Beispielgeräte', 'Cloud oder lokal'],
        rows: [
          { 'Kategorie': 'Beleuchtung', 'Beispielgeräte': 'Smarte Leuchtmittel, Schalter, Steckdosen', 'Cloud oder lokal': 'Beides (Zigbee/Matter sind lokal)' },
          { 'Kategorie': 'Klima', 'Beispielgeräte': 'Thermostate, smarte Heizkörperventile', 'Cloud oder lokal': 'Beides' },
          { 'Kategorie': 'Sicherheit', 'Beispielgeräte': 'Kameras, smarte Schlösser, Türklingeln', 'Cloud oder lokal': 'Oft Cloud; lokale Optionen vorhanden' },
          { 'Kategorie': 'Unterhaltung', 'Beispielgeräte': 'Lautsprecher, Fernseher, Streaming-Geräte', 'Cloud oder lokal': 'Meist Cloud' },
          { 'Kategorie': 'Sensoren', 'Beispielgeräte': 'Bewegung, Tür/Fenster, Temperatur', 'Cloud oder lokal': 'Beides (Zigbee/Z-Wave sind lokal)' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: 'Was ist ein Smart-Home-Hub?',
        content:
          '**Ein Hub ist der Koordinator, der Geräte miteinander sprechen lässt und Automatisierungen ausführt, oft als Brücke zwischen verschiedenen Funkprotokollen.** Manche Ökosysteme nutzen einen dedizierten Hub, andere einen Lautsprecher oder Ihr Handy.',
        items: [
          'Ein Hub überbrückt Protokolle wie Zigbee und Z-Wave zu Ihrem Netzwerk – siehe [Smart-Home-Protokolle erklärt](/de/smart-home/smart-home-protocols-explained).',
          'Lokale Hubs (wie Home Assistant) führen Automatisierungen ohne Internet aus.',
          'Cloud-Ökosysteme brauchen vielleicht keinen separaten Hub, hängen aber von ihren Servern ab.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Cloud gegen lokal: Die Trennlinie 2026',
        content:
          '**Cloud-Steuerung sendet Ihre Befehle an einen Hersteller-Server; lokale Steuerung hält sie in Ihrem Zuhause.** Diese Wahl bestimmt Datenschutz, Offline-Zuverlässigkeit und ob ein Hersteller Ihre Geräte ändern oder einstellen kann.',
        items: [
          '**Cloud:** einfache Einrichtung, aber Daten verlassen Ihr Zuhause und Funktionen können enden, wenn der Dienst endet.',
          '**Lokal:** mehr Einrichtung, aber privat, offline-fähig und unabhängig von einer Hersteller-Cloud – siehe [der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide).',
          '**Warum Einsteiger das interessieren sollte:** Die Wahl ist später schwer rückgängig zu machen, daher lohnt sich eine frühe Entscheidung.',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: 'Die großen Ökosysteme',
        content:
          '**Die vier großen Ökosysteme sind Amazon Alexa, Google Home, Apple Home und Home Assistant – sie unterscheiden sich am stärksten bei Datenschutz und lokaler Steuerung.** Home Assistant ist auf lokale Steuerung ausgelegt; Alexa und Google sind Cloud-zuerst.',
        items: [
          '**Amazon Alexa:** breite Geräteunterstützung, Cloud-zuerst, sprachgeführt.',
          '**Google Home:** breite Unterstützung und starke Sprachsteuerung, Cloud-zuerst.',
          '**Apple Home:** stärker datenschutzorientiert, mit etwas lokaler Steuerung über einen Home-Hub.',
          '**Home Assistant:** Open Source und lokal-zuerst, mit Datenschutz als erklärtem Ziel – verglichen in [Ökosysteme im Vergleich](/de/smart-home/smart-home-ecosystems-compared).',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: 'Vor- und Nachteile eines Smart Home',
        content:
          '**Ein Smart Home bringt vor allem Komfort und Fernsteuerung, verlangt dafür aber Einrichtungsaufwand, Geld und wirft neue Fragen zu Datenschutz und Sicherheit auf.** Wie die Abwägung ausfällt, hängt von den gewählten Geräten und vom Ort der Steuerung ab.',
        items: [
          '**Vorteil, Komfort:** Routinen übernehmen wiederkehrende Aufgaben wie Licht schalten oder die Temperatur ändern.',
          '**Vorteil, Energie:** Zeitpläne und Anwesenheitserkennung können unnötiges Heizen und Beleuchten verringern; die Einsparung hängt von Wohnung und Gewohnheiten ab.',
          '**Vorteil, Überblick und Barrierefreiheit:** Sie erhalten Hinweise zu offenen Türen oder Wasserlecks, und Sprachsteuerung kann Menschen mit eingeschränkter Mobilität helfen.',
          '**Nachteil, Kosten und Aufwand:** Geräte, Hub und Einrichtungszeit summieren sich.',
          '**Nachteil, Kompatibilität:** Nicht jedes Gerät funktioniert mit jedem Ökosystem.',
          '**Nachteil, Datenschutz und Abhängigkeit:** Cloud-Geräte senden Daten an Hersteller-Server und können Funktionen verlieren, wenn Internet oder Dienst ausfallen.',
        ],
      },
      next: {
        id: 'next',
        title: 'Wohin als Nächstes',
        content:
          '**Wenn Datenschutz zählt, schlagen Sie den Local-First-Weg ein; wenn Sie nur Komfort wollen, ist ein Cloud-Ökosystem der schnellste Start.** So oder so: Beginnen Sie mit einem Raum.',
        items: [
          'Neu und ein Schritt-für-Schritt-Weg gewünscht? Siehe [Smart Home für Einsteiger: Wo Sie starten](/de/smart-home/smart-home-for-beginners-where-to-start).',
          'Datenschutz wichtig? Siehe [der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Brauche ich einen Hub für ein Smart Home?', a: 'Nicht immer. WLAN-Geräte und Cloud-Ökosysteme funktionieren ohne dedizierten Hub, aber ein Hub ist für lokale Protokolle wie Zigbee und Z-Wave und für lokal ausgeführte Automatisierungen nötig. Ein lokaler Hub wie Home Assistant hält Ihr System zudem offline am Laufen.' },
          { q: 'Ist ein Smart Home sicher?', a: 'Es kann sicher sein, aber die Sicherheit hängt von den Geräten und der Einrichtung ab. Cloud-Geräte legen Daten auf Hersteller-Servern offen; lokale Lösungen halten Daten zu Hause. Nutzen Sie starke Passwörter, halten Sie die Firmware aktuell und bevorzugen Sie für sensible Bereiche wie Kameras lokal-fähige Geräte.' },
          { q: 'Cloud oder lokal – was ist für Einsteiger besser?', a: 'Cloud-Ökosysteme sind einfacher zu starten; lokale Lösungen erfordern mehr Aufwand, bieten aber Datenschutz und Offline-Zuverlässigkeit. Wenn Datenschutz für Sie zählt, vermeidet ein Local-First-Start eine spätere, aufwendigere Migration.' },
          { q: 'Was ist der günstigste Weg, ein Smart Home zu starten?', a: 'Beginnen Sie mit einem Raum und ein paar günstigen lokal-fähigen Geräten (ein paar smarte Leuchtmittel oder Steckdosen und ein Sensor) plus einem Hub. Schrittweises Erweitern vermeidet Überausgaben und lässt Sie lernen, bevor Sie sich auf ein Ökosystem festlegen.' },
          { q: 'Was ist Matter, und brauche ich es für ein Smart Home?', a: 'Matter ist ein gemeinsamer Konnektivitätsstandard – unterstützt von Amazon, Google, Apple, Samsung und weiteren Herstellern über die Connectivity Standards Alliance –, der zertifizierten Geräten erlaubt, mit mehr als einem Ökosystem zu funktionieren, statt Sie an eine einzige App zu binden. Sie brauchen Matter nicht, um ein Smart Home aufzubauen; Zigbee-, Z-Wave- und WLAN-Geräte funktionieren weiterhin gut für sich allein. Matter-zertifizierte Geräte zu wählen, wo verfügbar, verringert lediglich das Risiko, bei einem späteren Ökosystemwechsel festzustecken.' },
          { q: 'Kann ich Geräte aus verschiedenen Smart-Home-Ökosystemen mischen?', a: 'Ja, mit Einschränkungen. Matter-zertifizierte Geräte können mehr als einem Ökosystem beitreten – ein Matter-Schloss etwa kann sowohl mit Apple Home als auch mit Google Home funktionieren. Geräte ohne Matter-Unterstützung sind meist an die App oder das Protokoll des jeweiligen Herstellers gebunden. Das Mischen von Marken funktioniert daher am besten, wenn Sie zuerst auf Matter-Unterstützung prüfen oder einen Hub wie Home Assistant wählen, der mehrere Protokolle verbindet.' },
          { q: 'Funktioniert ein Smart Home noch, wenn das Internet ausfällt?', a: 'Das hängt davon ab, ob die Steuerung lokal oder cloudbasiert ist. Lokal gesteuerte Geräte – über Zigbee, Z-Wave, Thread oder einen lokalen Hub wie Home Assistant – führen Automatisierungen auch ohne Internet weiter aus. Cloudgesteuerte Geräte verlieren Fernzugriff und Sprachsteuerung bei einem Ausfall, viele behalten aber die einfache manuelle Bedienung (ein Lichtschalter funktioniert weiterhin, auch wenn die App das nicht tut).' },
          { q: 'Was ist ein Smart-Home-Gerät?', a: 'Ein Smart-Home-Gerät ist ein Produkt, das sich mit einem Netzwerk verbindet, sodass Sie es aus der Ferne steuern oder automatisch handeln lassen können. Typische Beispiele sind smarte Leuchtmittel, Steckdosen, Thermostate, Schlösser, Kameras, Lautsprecher sowie Bewegungs- und Türsensoren.' },
          { q: 'Was ist ein Smart-Home-System?', a: 'Ein Smart-Home-System besteht aus den Geräten und der Software, die sie koordiniert: eine App, ein Sprachassistent oder ein Hub mit Automatisierungsregeln. Die Begriffe intelligentes Zuhause und Heimautomatisierung meinen in der Regel dasselbe.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide) – der private, cloudfreie Weg',
          '[Die Geschichte der Smart-Home-Technik](/de/smart-home/history-of-smart-home-technology) – wie wir hierher kamen',
          '[Smart Home für Einsteiger: Wo Sie starten](/de/smart-home/smart-home-for-beginners-where-to-start) – Ihre ersten Schritte',
          '[Smart-Home-Ökosysteme im Vergleich](/de/smart-home/smart-home-ecosystems-compared) – wählen Sie eine Plattform',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Was ist ein Smart Home? Ein Einsteiger-Leitfaden für 2026',
      description: 'Ein Smart Home sind vernetzte Geräte, die Sie per App oder Stimme steuern. Der Einsteiger-Leitfaden 2026: Kategorien, Hubs, Cloud gegen lokal und Ökosysteme.',
      url: 'https://www.promptquorum.com/de/smart-home/what-is-a-smart-home',
      inLanguage: 'de',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Smart Home' }, { '@type': 'Thing', name: 'Heimautomatisierung' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-es.webp',
    title: '¿Qué Es un Smart Home? Guía para Principiantes 2026',
    seoTitle: '¿Qué Es un Smart Home? Guía para Principiantes 2026',
    intro:
      'Un smart home es un conjunto de dispositivos conectados que monitoreas, automatizas y controlas por app o por voz. Esta guía para principiantes explica la idea central, las categorías de dispositivos, cómo los hubs unen los dispositivos, la decisión nube-frente-a-local que define la privacidad en 2026, los grandes ecosistemas y a dónde ir después si quieres una opción privada.',
    metaDescription:
      'Un smart home son dispositivos conectados que controlas por app o voz. Guía 2026: categorías, hubs, la elección nube-vs-local y los grandes ecosistemas.',
    twitterDescription:
      '¿Qué es un smart home? Dispositivos conectados que automatizas y controlas por app o por voz. La guía para principiantes 2026 sobre categorías, hubs y nube vs local.',
    readTime: '9 min de lectura',
    educationalLevel: 'Beginner',
    audience: 'Recién llegados que planifican su primer smart home',
    primaryTerm: 'smart home',
    targetKeywords: [
      'qué es un smart home',
      'smart home explicado',
      'fundamentos del smart home',
      'smart home para principiantes',
      'nube vs local smart home',
    ],
    leadAnswerBlock:
      '**Un smart home es un conjunto de dispositivos conectados por internet o por hub —luces, termostatos, cerraduras, cámaras, sensores— que puedes monitorear, automatizar y controlar desde una app o por voz.** Una decisión clave en 2026 es nube frente a control local, porque influye en tu privacidad y tu fiabilidad.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es un smart home?',
        answer:
          'Un smart home es una vivienda donde dispositivos conectados se controlan y automatizan a través de una app, un hub o comandos de voz. Los dispositivos abarcan iluminación, clima, seguridad, entretenimiento y sensores. Que funcionen mediante la nube de un fabricante o localmente en un hub determina lo privado y fiable que es el sistema.',
        bullets: [
          'Dispositivos conectados controlados por app, hub o voz',
          'Categorías: iluminación, clima, seguridad, entretenimiento, sensores',
          'Un hub une los dispositivos y ejecuta automatizaciones',
          'Nube frente a control local es la decisión clave en 2026',
          'Grandes ecosistemas: Alexa, Google Home, Apple Home, Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'La idea central', anchor: 'core-idea' },
      { label: 'Las categorías de dispositivos', anchor: 'categories' },
      { label: 'Cómo funciona', anchor: 'how-it-works' },
      { label: 'Los hubs y cómo hablan los dispositivos', anchor: 'hubs' },
      { label: 'Nube frente a local', anchor: 'cloud-vs-local' },
      { label: 'Los grandes ecosistemas', anchor: 'ecosystems' },
      { label: 'Ventajas e inconvenientes', anchor: 'pros-cons' },
      { label: 'A dónde ir después', anchor: 'next' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Un smart home son dispositivos conectados —luces, termostatos, cerraduras, cámaras, sensores— que monitoreas, automatizas y controlas por app o por voz.' },
      { type: 'plain-terms', content: 'Un smart home simplemente significa dispositivos cotidianos que pueden hablar entre sí y contigo. Puedes apagar las luces desde el móvil, hacer que la calefacción baje cuando sales, o pedirle a un altavoz que cierre la puerta. La gran decisión es si todo eso pasa por la nube de una empresa o se queda en un hub en tu casa.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Un smart home son dispositivos conectados controlados por app, hub o voz',
          'Las cinco categorías comunes son iluminación, clima, seguridad, entretenimiento y sensores',
          'Un hub coordina los dispositivos y ejecuta automatizaciones para que trabajen juntos',
          'El control en la nube enruta los comandos por un servidor del fabricante; el local los mantiene en casa',
          'El control local significa más privacidad y fiabilidad sin conexión: la distinción clave en 2026',
          'Los cuatro grandes ecosistemas son Amazon Alexa, Google Home, Apple Home y Home Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: 'La idea central',
        content:
          '**Un smart home convierte dispositivos corrientes en otros que puedes monitorear, automatizar y controlar en remoto o por voz.** La automatización —que los dispositivos actúen solos según disparadores— es lo que separa a un smart home de una colección de aparatos con mando a distancia.',
        items: [
          '**Monitorear:** ver el estado del dispositivo (si la puerta está cerrada, si hace calor) desde cualquier sitio.',
          '**Automatizar:** definir reglas ("enciende la luz del porche al atardecer") para que los dispositivos actúen sin ti.',
          '**Controlar:** usar una app o un asistente de voz para operar los dispositivos directamente.',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: '¿Cómo funciona un smart home?',
        content:
          '**Un smart home funciona conectando dispositivos a un controlador que recibe un disparador y envía una orden.** Ese controlador puede ser la app en la nube de un fabricante, un asistente de voz o un hub en tu casa.',
        items: [
          '**Dispositivo:** un sensor informa de algo (movimiento, temperatura, puerta abierta) o un actuador hace algo (bombilla, enchufe, cerradura o termostato).',
          '**Conexión:** los dispositivos se comunican por Wi-Fi, Zigbee, Z-Wave o Thread.',
          '**Controlador:** una app, un altavoz o un hub sabe qué dispositivos tienes y les transmite las órdenes.',
          '**Automatización:** una regla une un disparador con una acción, por ejemplo «si hay movimiento después del atardecer, enciende la luz del pasillo».',
        ],
      },
      categories: {
        id: 'categories',
        title: 'Las cinco categorías de dispositivos del smart home',
        content:
          '**La mayoría de los dispositivos del smart home caen en cinco categorías: iluminación, clima, seguridad, entretenimiento y sensores.** Muchos dispositivos vienen en versiones tanto solo-nube como con capacidad local.',
        columns: ['Categoría', 'Dispositivos de ejemplo', 'Nube o local'],
        rows: [
          { 'Categoría': 'Iluminación', 'Dispositivos de ejemplo': 'Bombillas inteligentes, interruptores, enchufes', 'Nube o local': 'Ambos (Zigbee/Matter son locales)' },
          { 'Categoría': 'Clima', 'Dispositivos de ejemplo': 'Termostatos, válvulas inteligentes de radiador', 'Nube o local': 'Ambos' },
          { 'Categoría': 'Seguridad', 'Dispositivos de ejemplo': 'Cámaras, cerraduras inteligentes, timbres', 'Nube o local': 'A menudo nube; existen opciones locales' },
          { 'Categoría': 'Entretenimiento', 'Dispositivos de ejemplo': 'Altavoces, televisores, dispositivos de streaming', 'Nube o local': 'Mayormente nube' },
          { 'Categoría': 'Sensores', 'Dispositivos de ejemplo': 'Movimiento, puerta/ventana, temperatura', 'Nube o local': 'Ambos (Zigbee/Z-Wave son locales)' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: '¿Qué es un hub de smart home?',
        content:
          '**Un hub es el coordinador que permite que los dispositivos hablen entre sí y ejecuten automatizaciones, a menudo haciendo de puente entre distintos protocolos inalámbricos.** Algunos ecosistemas usan un hub dedicado; otros usan un altavoz o tu móvil.',
        items: [
          'Un hub conecta protocolos como Zigbee y Z-Wave a tu red: consulta [protocolos del smart home explicados](/es/smart-home/smart-home-protocols-explained).',
          'Los hubs locales (como Home Assistant) ejecutan automatizaciones sin internet.',
          'Los ecosistemas en la nube quizá no necesiten un hub aparte, pero dependen de sus servidores.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Nube frente a local: la línea divisoria de 2026',
        content:
          '**El control en la nube envía tus comandos a un servidor del fabricante; el control local los mantiene dentro de tu casa.** Esta elección determina la privacidad, la fiabilidad sin conexión y si un fabricante puede cambiar o discontinuar tus dispositivos.',
        items: [
          '**Nube:** configuración fácil, pero los datos salen de tu casa y las funciones pueden detenerse si el servicio se detiene.',
          '**Local:** más configuración, pero privado, capaz de funcionar sin conexión e independiente de la nube de un fabricante: consulta [la guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide).',
          '**Por qué debería importar a los principiantes:** la elección es difícil de revertir después, así que conviene decidir pronto.',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: 'Los grandes ecosistemas',
        content:
          '**Los cuatro grandes ecosistemas son Amazon Alexa, Google Home, Apple Home y Home Assistant: se diferencian sobre todo en privacidad y control local.** Home Assistant está diseñado en torno al control local; Alexa y Google son nube-primero.',
        items: [
          '**Amazon Alexa:** amplia compatibilidad de dispositivos, nube-primero, guiado por voz.',
          '**Google Home:** amplia compatibilidad y voz potente, nube-primero.',
          '**Apple Home:** más orientado a la privacidad, con algo de control local mediante un home hub.',
          '**Home Assistant:** de código abierto, local-primero, con la privacidad como objetivo declarado: comparado en [ecosistemas comparados](/es/smart-home/smart-home-ecosystems-compared).',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: 'Ventajas e inconvenientes de un smart home',
        content:
          '**Un smart home aporta sobre todo comodidad y control remoto, a cambio de esfuerzo de instalación, coste y nuevas preguntas de privacidad y seguridad.** El resultado depende de los dispositivos que elijas y desde dónde se controlen.',
        items: [
          '**Ventaja, comodidad:** las rutinas resuelven tareas repetidas como encender luces o ajustar la temperatura.',
          '**Ventaja, energía:** los horarios y la detección de presencia pueden reducir calefacción e iluminación innecesarias; el ahorro depende de tu casa y tus hábitos.',
          '**Ventaja, avisos y accesibilidad:** recibes alertas de puertas abiertas o fugas de agua, y el control por voz puede ayudar a personas con movilidad reducida.',
          '**Inconveniente, coste y esfuerzo:** los dispositivos, el hub y el tiempo de configuración suman.',
          '**Inconveniente, compatibilidad:** no todos los dispositivos funcionan con todos los ecosistemas.',
          '**Inconveniente, privacidad y dependencia:** los dispositivos en la nube envían datos a servidores del fabricante y pueden perder funciones si falta internet o el servicio.',
        ],
      },
      next: {
        id: 'next',
        title: 'A dónde ir después',
        content:
          '**Si la privacidad importa, toma el camino local-first; si solo quieres comodidad, un ecosistema en la nube es el arranque más rápido.** En cualquier caso, empieza por una habitación.',
        items: [
          '¿Nuevo y quieres un camino paso a paso? Consulta [smart home para principiantes: por dónde empezar](/es/smart-home/smart-home-for-beginners-where-to-start).',
          '¿Te importa la privacidad? Consulta [la guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Necesito un hub para un smart home?', a: 'No siempre. Los dispositivos Wi-Fi y los ecosistemas en la nube funcionan sin un hub dedicado, pero hace falta un hub para protocolos locales como Zigbee y Z-Wave y para ejecutar automatizaciones localmente. Un hub local como Home Assistant también mantiene tu sistema funcionando sin conexión.' },
          { q: '¿Es seguro un smart home?', a: 'Puede serlo, pero la seguridad depende de los dispositivos y la configuración. Los dispositivos en la nube exponen datos en servidores del fabricante; las configuraciones locales mantienen los datos en casa. Usa contraseñas fuertes, mantén el firmware actualizado y prefiere dispositivos con capacidad local para zonas sensibles como las cámaras.' },
          { q: '¿Nube o local para principiantes?', a: 'Los ecosistemas en la nube son más fáciles de empezar; las configuraciones locales requieren más esfuerzo pero ofrecen privacidad y fiabilidad sin conexión. Si te importa la privacidad, empezar local-first evita una migración más difícil después.' },
          { q: '¿Cuál es la forma más barata de empezar un smart home?', a: 'Empieza con una habitación y unos pocos dispositivos con capacidad local y económicos (un par de bombillas o enchufes inteligentes y un sensor) más un hub. Ampliar poco a poco evita gastar de más y te deja aprender antes de comprometerte con un ecosistema.' },
          { q: '¿Qué es Matter y lo necesito para un smart home?', a: 'Matter es un estándar de conectividad compartido —respaldado por Amazon, Google, Apple, Samsung y otros fabricantes a través de la Connectivity Standards Alliance— que permite que los dispositivos certificados funcionen en más de un ecosistema en lugar de dejarte atado a una sola app. No necesitas Matter para montar un smart home; los dispositivos Zigbee, Z-Wave y Wi-Fi siguen funcionando bien por sí solos. Elegir dispositivos certificados con Matter cuando estén disponibles simplemente reduce el riesgo de quedar atrapado si cambias de ecosistema más adelante.' },
          { q: '¿Puedo mezclar dispositivos de distintos ecosistemas de smart home?', a: 'Sí, con límites. Los dispositivos certificados con Matter pueden unirse a más de un ecosistema —una cerradura Matter, por ejemplo, puede funcionar tanto con Apple Home como con Google Home—. Los dispositivos sin Matter suelen quedar atados a la app o el protocolo de su propio fabricante, así que mezclar marcas funciona mejor si primero revisas el soporte de Matter o eliges un hub, como Home Assistant, diseñado para unir varios protocolos.' },
          { q: '¿Un smart home sigue funcionando si se cae internet?', a: 'Depende de si el control es local o basado en la nube. Los dispositivos con control local —mediante Zigbee, Z-Wave, Thread o un hub local como Home Assistant— siguen ejecutando automatizaciones sin internet. Los dispositivos controlados por la nube pierden el acceso remoto y el control por voz durante un corte, aunque muchos conservan el funcionamiento manual básico (un interruptor de luz sigue funcionando aunque la app no lo haga).' },
          { q: '¿Qué es un dispositivo de smart home?', a: 'Es un producto conectado a una red que puedes controlar a distancia o que actúa automáticamente. Ejemplos comunes son bombillas, enchufes, termostatos, cerraduras, cámaras, altavoces y sensores de movimiento o de apertura.' },
          { q: '¿Qué es un sistema smart home?', a: 'Es el conjunto de dispositivos y el software que los coordina: una app, un asistente de voz o un hub con reglas de automatización. Los términos casa inteligente y domótica suelen describir la misma idea.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[La guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide) — el camino privado y sin nube',
          '[La historia de la tecnología del smart home](/es/smart-home/history-of-smart-home-technology) — cómo llegamos aquí',
          '[Smart home para principiantes: por dónde empezar](/es/smart-home/smart-home-for-beginners-where-to-start) — tus primeros pasos',
          '[Ecosistemas de smart home comparados](/es/smart-home/smart-home-ecosystems-compared) — elige una plataforma',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '¿Qué Es un Smart Home? Guía para Principiantes 2026',
      description: 'Un smart home son dispositivos conectados que controlas por app o voz. Guía 2026: categorías, hubs, la elección nube-vs-local y los grandes ecosistemas.',
      url: 'https://www.promptquorum.com/es/smart-home/what-is-a-smart-home',
      inLanguage: 'es',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Smart home' }, { '@type': 'Thing', name: 'Domótica' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-ko.webp',
    title: '스마트홈이란? 카테고리부터 허브까지, 2026 입문자 가이드',
    seoTitle: '스마트홈이란? 카테고리·허브·클라우드 대 로컬까지 2026 완전 가이드',
    intro:
      '스마트홈은 앱이나 음성으로 모니터링·자동화·제어할 수 있는 연결된 기기의 집합입니다. 이 입문자 가이드는 핵심 개념, 기기 카테고리, 허브가 기기를 연결하는 방법, 2026년 개인정보를 결정하는 클라우드 대 로컬 선택, 주요 생태계, 그리고 프라이빗 설정을 원할 때 다음 단계를 설명합니다.',
    metaDescription:
      '스마트홈은 앱이나 음성으로 제어하는 연결된 기기입니다. 2026 입문자 가이드: 카테고리, 허브, 클라우드 대 로컬 선택, 주요 생태계.',
    twitterDescription:
      '스마트홈이란? 앱이나 음성으로 자동화하고 제어하는 연결된 기기입니다. 카테고리, 허브, 클라우드 대 로컬에 관한 2026 입문자 가이드.',
    readTime: '9분 분량',
    educationalLevel: 'Beginner',
    audience: '첫 번째 스마트홈을 계획하는 입문자',
    primaryTerm: 'smart home',
    targetKeywords: [
      '스마트홈이란',
      '스마트홈 설명',
      '스마트홈 기초',
      '스마트홈 입문자 가이드',
      '클라우드 대 로컬 스마트홈',
    ],
    leadAnswerBlock:
      '**스마트홈은 인터넷 또는 허브로 연결된 기기의 집합입니다. 조명, 온도 조절기, 잠금장치, 카메라, 센서를 앱이나 음성으로 모니터링·자동화·제어할 수 있습니다.** 2026년의 핵심 선택 중 하나는 클라우드 대 로컬 제어이며, 이는 개인정보와 신뢰성에 영향을 줍니다.',
    quickAnswerTop: {
      ko: {
        question: '스마트홈이란 무엇입니까?',
        answer:
          '스마트홈은 연결된 기기를 앱, 허브, 또는 음성 명령을 통해 제어하고 자동화하는 가정입니다. 기기는 조명, 기후, 보안, 엔터테인먼트, 센서를 아우릅니다. 제조사 클라우드를 통해 실행되는지 허브에서 로컬로 실행되는지에 따라 시스템의 프라이빗 수준과 신뢰성이 결정됩니다.',
        bullets: [
          '앱, 허브, 또는 음성으로 제어하는 연결된 기기',
          '카테고리: 조명, 기후, 보안, 엔터테인먼트, 센서',
          '허브가 기기를 연결하고 자동화를 실행합니다',
          '클라우드 대 로컬 제어가 2026년 핵심 선택입니다',
          '주요 생태계: Alexa, Google Home, Apple Home, Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '핵심 개념', anchor: 'core-idea' },
      { label: '기기 카테고리', anchor: 'categories' },
      { label: '작동 방식', anchor: 'how-it-works' },
      { label: '허브와 기기 통신 방식', anchor: 'hubs' },
      { label: '클라우드 대 로컬', anchor: 'cloud-vs-local' },
      { label: '주요 생태계', anchor: 'ecosystems' },
      { label: '장점과 단점', anchor: 'pros-cons' },
      { label: '다음 단계', anchor: 'next' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '스마트홈은 연결된 기기(조명, 온도 조절기, 잠금장치, 카메라, 센서)를 앱이나 음성으로 모니터링·자동화·제어하는 것입니다.' },
      { type: 'plain-terms', content: '스마트홈은 일상 기기들이 서로, 그리고 사용자와 통신할 수 있다는 것을 의미합니다. 핸드폰으로 조명을 끄거나, 외출 시 난방이 내려가도록 하거나, 스피커에 문을 잠그라고 요청할 수 있습니다. 중요한 선택은 이 모든 것이 기업의 클라우드를 통해 실행되는지, 아니면 집 안의 허브에서 유지되는지입니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '스마트홈은 앱, 허브, 또는 음성으로 제어하는 연결된 기기입니다',
          '5가지 공통 카테고리는 조명, 기후, 보안, 엔터테인먼트, 센서입니다',
          '허브는 기기를 조율하고 자동화를 실행하여 함께 작동하도록 합니다',
          '클라우드 제어는 명령을 제조사 서버를 통해 라우팅하고, 로컬 제어는 집 안에 유지합니다',
          '로컬 제어는 더 많은 개인정보와 오프라인 신뢰성을 의미합니다. 2026년 핵심 구분점입니다',
          '4대 주요 생태계는 Amazon Alexa, Google Home, Apple Home, Home Assistant입니다',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: '핵심 개념',
        content:
          '**스마트홈은 일반 기기를 원격 또는 음성으로 모니터링·자동화·제어할 수 있는 기기로 전환합니다.** 자동화(트리거에 따라 기기가 스스로 작동하는 것)가 스마트홈을 원격 제어 기기의 집합과 구분하는 요소입니다.',
        items: [
          '**모니터링:** 어디서든 기기 상태(문이 잠겼는지, 온도가 어떤지)를 확인합니다.',
          '**자동화:** 규칙을 설정합니다("일몰 시 현관 조명 켜기"). 기기가 알아서 작동합니다.',
          '**제어:** 앱이나 음성 어시스턴트를 사용하여 기기를 직접 조작합니다.',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: '스마트홈은 어떻게 작동합니까?',
        content:
          '**스마트홈은 기기를 컨트롤러에 연결하고, 컨트롤러가 트리거를 받으면 명령을 보내는 방식으로 작동합니다.** 컨트롤러는 제조사의 클라우드 앱, 음성 비서 또는 집 안의 허브일 수 있습니다.',
        items: [
          '**기기:** 센서가 상황(움직임, 온도, 열린 문)을 알리고, 전구·플러그·잠금장치·온도 조절기가 동작합니다.',
          '**연결:** 기기는 Wi-Fi, Zigbee, Z-Wave 또는 Thread로 통신합니다.',
          '**컨트롤러:** 앱, 스피커 또는 허브가 보유한 기기를 파악하고 명령을 전달합니다.',
          '**자동화:** 규칙이 트리거와 동작을 연결합니다. 예를 들어 "일몰 후 움직임이 감지되면 복도 조명을 켠다"와 같습니다.',
        ],
      },
      categories: {
        id: 'categories',
        title: '스마트홈 기기의 5가지 카테고리',
        content:
          '**대부분의 스마트홈 기기는 5가지 카테고리에 속합니다: 조명, 기후, 보안, 엔터테인먼트, 센서.** 많은 기기가 클라우드 전용 버전과 로컬 가능 버전 모두 제공됩니다.',
        columns: ['카테고리', '예시 기기', '클라우드 또는 로컬'],
        rows: [
          { '카테고리': '조명', '예시 기기': '스마트 전구, 스위치, 플러그', '클라우드 또는 로컬': '둘 다 (Zigbee/Matter는 로컬)' },
          { '카테고리': '기후', '예시 기기': '온도 조절기, 스마트 라디에이터 밸브', '클라우드 또는 로컬': '둘 다' },
          { '카테고리': '보안', '예시 기기': '카메라, 스마트 잠금장치, 도어벨', '클라우드 또는 로컬': '대개 클라우드; 로컬 옵션 존재' },
          { '카테고리': '엔터테인먼트', '예시 기기': '스피커, TV, 스트리밍 기기', '클라우드 또는 로컬': '주로 클라우드' },
          { '카테고리': '센서', '예시 기기': '모션, 도어/창문, 온도', '클라우드 또는 로컬': '둘 다 (Zigbee/Z-Wave는 로컬)' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: '스마트홈 허브란 무엇입니까?',
        content:
          '**허브는 기기들이 서로 통신하고 자동화를 실행하도록 하는 코디네이터로, 종종 서로 다른 무선 프로토콜을 연결합니다.** 일부 생태계는 전용 허브를 사용하고, 다른 생태계는 스피커나 스마트폰을 사용합니다.',
        items: [
          '허브는 Zigbee, Z-Wave 같은 프로토콜을 네트워크에 연결합니다 — [스마트홈 프로토콜 설명](/ko/smart-home/smart-home-protocols-explained)을 참조하십시오.',
          '로컬 허브(Home Assistant 등)는 인터넷 없이 자동화를 실행합니다.',
          '클라우드 생태계는 별도의 허브가 필요 없을 수 있지만 서버에 의존합니다.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: '클라우드 대 로컬: 2026년 분기점',
        content:
          '**클라우드 제어는 명령을 제조사 서버로 전송하고, 로컬 제어는 집 안에 유지합니다.** 이 선택이 개인정보, 오프라인 신뢰성, 제조사가 기기를 변경하거나 중단할 수 있는지를 결정합니다.',
        items: [
          '**클라우드:** 설정이 쉽지만 데이터가 집을 떠나며 서비스가 종료되면 기능도 중단될 수 있습니다.',
          '**로컬:** 설정이 더 많이 필요하지만 프라이빗하고, 오프라인 가능하며, 제조사 클라우드에 의존하지 않습니다 — [완전한 로컬 스마트홈 가이드](/ko/smart-home/local-smart-home-complete-guide)를 참조하십시오.',
          '**입문자가 중요시해야 하는 이유:** 선택을 나중에 되돌리기 어렵기 때문에 일찍 결정하는 것이 좋습니다.',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: '주요 생태계',
        content:
          '**4대 주요 생태계는 Amazon Alexa, Google Home, Apple Home, Home Assistant입니다. 개인정보와 로컬 제어에서 가장 크게 차이가 납니다.** Home Assistant는 로컬 제어를 중심으로 설계되었으며, Alexa와 Google은 클라우드 우선입니다.',
        items: [
          '**Amazon Alexa:** 넓은 기기 지원, 클라우드 우선, 음성 중심.',
          '**Google Home:** 넓은 지원과 강력한 음성, 클라우드 우선.',
          '**Apple Home:** 개인정보에 더 중점, 홈 허브를 통한 일부 로컬 제어.',
          '**Home Assistant:** 오픈 소스, 로컬 우선이며 개인정보 보호를 목표로 내세웁니다 — [생태계 비교](/ko/smart-home/smart-home-ecosystems-compared)에서 비교됩니다.',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: '스마트홈의 장점과 단점',
        content:
          '**스마트홈은 주로 편리함과 원격 제어를 제공하지만, 설정 노력과 비용, 개인정보 및 보안 문제가 따릅니다.** 어느 쪽이 더 큰지는 선택한 기기와 제어 위치에 따라 달라집니다.',
        items: [
          '**장점(편리함):** 조명 켜기나 온도 조절 같은 반복 작업을 루틴이 처리합니다.',
          '**장점(에너지):** 일정과 재실 감지로 불필요한 난방과 조명을 줄일 수 있으며, 절감 정도는 주거 환경과 습관에 따라 다릅니다.',
          '**장점(알림과 접근성):** 열린 문이나 누수를 알려 주고, 음성 제어는 거동이 불편한 사람에게 도움이 됩니다.',
          '**단점(비용과 노력):** 기기, 허브, 설정 시간이 쌓입니다.',
          '**단점(호환성):** 모든 기기가 모든 생태계에서 작동하는 것은 아닙니다.',
          '**단점(개인정보와 의존성):** 클라우드 기기는 제조사 서버로 데이터를 보내며, 인터넷이나 서비스를 쓸 수 없으면 기능을 잃을 수 있습니다.',
        ],
      },
      next: {
        id: 'next',
        title: '다음 단계',
        content:
          '**개인정보가 중요하면 로컬 우선 경로를 시작하고, 편의만 원하면 클라우드 생태계가 가장 빠른 시작입니다.** 어느 쪽이든 방 하나부터 시작하십시오.',
        items: [
          '입문자이고 단계별 경로를 원하십니까? [스마트홈 입문자: 어디서 시작할까요](/ko/smart-home/smart-home-for-beginners-where-to-start)를 참조하십시오.',
          '개인정보가 중요하십니까? [완전한 로컬 스마트홈 가이드](/ko/smart-home/local-smart-home-complete-guide)를 참조하십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '스마트홈에 허브가 필요합니까?', a: '항상 필요한 것은 아닙니다. Wi-Fi 기기와 클라우드 생태계는 전용 허브 없이 작동할 수 있지만, Zigbee와 Z-Wave 같은 로컬 프로토콜과 로컬 자동화 실행에는 허브가 필요합니다. Home Assistant 같은 로컬 허브는 인터넷 없이도 시스템이 작동하도록 합니다.' },
          { q: '스마트홈은 안전합니까?', a: '안전할 수 있지만 보안은 기기와 설정에 따라 다릅니다. 클라우드 기기는 데이터를 제조사 서버에 노출하고, 로컬 설정은 데이터를 집 안에 유지합니다. 강력한 비밀번호를 사용하고 펌웨어를 업데이트하며 카메라 같은 민감한 영역에는 로컬 가능 기기를 사용하십시오.' },
          { q: '입문자에게는 클라우드와 로컬 중 어느 것이 좋습니까?', a: '클라우드 생태계가 시작하기 쉽고, 로컬 설정은 더 많은 노력이 필요하지만 개인정보와 오프라인 신뢰성을 제공합니다. 개인정보가 중요하다면 로컬 우선으로 시작하면 나중에 더 어려운 이전을 피할 수 있습니다.' },
          { q: '스마트홈을 시작하는 가장 저렴한 방법은 무엇입니까?', a: '방 하나와 몇 가지 저렴한 로컬 가능 기기(스마트 전구 또는 플러그 몇 개와 센서) 그리고 허브로 시작하십시오. 점진적으로 확장하면 과도한 지출을 피하고 생태계를 선택하기 전에 배울 수 있습니다.' },
          { q: 'Matter란 무엇이며, 스마트홈에 꼭 필요합니까?', a: 'Matter는 Amazon, Google, Apple, Samsung 등 여러 제조사가 Connectivity Standards Alliance를 통해 지원하는 공통 연결 표준으로, 인증된 기기가 하나의 앱에 묶이지 않고 여러 생태계에서 작동하도록 합니다. 스마트홈을 구축하는 데 Matter가 반드시 필요한 것은 아닙니다. Zigbee, Z-Wave, Wi-Fi 기기는 단독으로도 잘 작동합니다. 가능하다면 Matter 인증 기기를 선택하면 나중에 생태계를 바꿀 때 발이 묶일 위험을 줄일 수 있습니다.' },
          { q: '서로 다른 스마트홈 생태계의 기기를 혼합해서 사용할 수 있습니까?', a: '어느 정도는 가능합니다. Matter 인증 기기는 여러 생태계에 동시에 연결될 수 있습니다. 예를 들어 Matter 인증 잠금장치는 Apple Home과 Google Home 모두에서 작동합니다. Matter를 지원하지 않는 기기는 대개 자사 앱이나 프로토콜에 묶여 있으므로, 먼저 Matter 지원 여부를 확인하거나 Home Assistant처럼 여러 프로토콜을 연결하도록 설계된 허브를 선택하는 것이 브랜드를 혼합하는 데 가장 효과적입니다.' },
          { q: '인터넷이 끊겨도 스마트홈이 계속 작동합니까?', a: '제어 방식이 로컬인지 클라우드 기반인지에 따라 다릅니다. Zigbee, Z-Wave, Thread, 또는 Home Assistant 같은 로컬 허브로 로컬 제어되는 기기는 인터넷 없이도 자동화를 계속 실행합니다. 클라우드로 제어되는 기기는 장애 발생 시 원격 접속과 음성 제어를 잃지만, 많은 기기가 기본적인 수동 조작은 유지합니다(앱이 작동하지 않아도 조명 스위치는 작동합니다).' },
          { q: '스마트홈 기기란 무엇입니까?', a: '네트워크에 연결되어 원격으로 제어하거나 자동으로 동작하는 제품입니다. 스마트 전구, 플러그, 온도 조절기, 잠금장치, 카메라, 스피커, 움직임 센서와 문 열림 센서가 대표적입니다.' },
          { q: '스마트홈 시스템이란 무엇입니까?', a: '기기와 이를 조율하는 소프트웨어(앱, 음성 비서, 자동화 규칙을 갖춘 허브)를 함께 이르는 말입니다. 스마트 하우스와 홈 오토메이션도 대체로 같은 개념입니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[완전한 로컬 스마트홈 가이드](/ko/smart-home/local-smart-home-complete-guide) — 프라이빗하고 클라우드 없는 경로',
          '[스마트홈 기술의 역사](/ko/smart-home/history-of-smart-home-technology) — 어떻게 여기까지 왔는가',
          '[스마트홈 입문자: 어디서 시작할까요](/ko/smart-home/smart-home-for-beginners-where-to-start) — 첫 번째 단계',
          '[스마트홈 생태계 비교](/ko/smart-home/smart-home-ecosystems-compared) — 플랫폼 선택',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '스마트홈이란? 카테고리부터 허브까지, 2026 입문자 가이드',
      description: '스마트홈은 앱이나 음성으로 제어하는 연결된 기기입니다. 2026 입문자 가이드: 카테고리, 허브, 클라우드 대 로컬 선택, 주요 생태계.',
      url: 'https://www.promptquorum.com/ko/smart-home/what-is-a-smart-home',
      inLanguage: 'ko',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: '스마트홈' }, { '@type': 'Thing', name: '홈 자동화' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-fr.webp',
    title: 'Qu\'est-ce qu\'une Maison Connectée ? Guide Débutant 2026',
    seoTitle: 'Qu\'est-ce qu\'une Maison Connectée ? Guide Débutant 2026',
    intro:
      'Une maison connectée est un ensemble d\'appareils reliés que vous surveillez, automatisez et commandez par application ou à la voix. Ce guide débutant explique l\'idée de base, les catégories d\'appareils, comment les hubs relient les appareils, le choix cloud-contre-local qui définit la confidentialité en 2026, les grands écosystèmes et où aller ensuite si vous voulez une option privée.',
    metaDescription:
      'Une maison connectée, ce sont des appareils reliés commandés par app ou à la voix. Guide 2026 : catégories, hubs, cloud contre local et écosystèmes.',
    twitterDescription:
      'Qu\'est-ce qu\'une maison connectée ? Des appareils reliés que vous automatisez et commandez par application ou à la voix. Le guide débutant 2026 : catégories, hubs, cloud vs local.',
    readTime: '9 min de lecture',
    educationalLevel: 'Beginner',
    audience: 'Novices préparant leur première maison connectée',
    primaryTerm: 'smart home',
    targetKeywords: [
      'qu\'est-ce qu\'une maison connectée',
      'maison connectée expliquée',
      'bases de la maison connectée',
      'maison connectée pour débutants',
      'cloud contre local maison connectée',
    ],
    leadAnswerBlock:
      '**Une maison connectée est un ensemble d\'appareils reliés par internet ou par hub — lumières, thermostats, serrures, caméras, capteurs — que vous pouvez surveiller, automatiser et commander depuis une application ou à la voix.** Un choix clé en 2026 est cloud contre contrôle local, car il influence votre confidentialité et votre fiabilité.',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce qu\'une maison connectée ?',
        answer:
          'Une maison connectée est un logement où des appareils reliés sont commandés et automatisés via une application, un hub ou des commandes vocales. Les appareils couvrent l\'éclairage, le climat, la sécurité, le divertissement et les capteurs. Qu\'ils fonctionnent via le cloud d\'un fabricant ou localement sur un hub détermine à quel point le système est privé et fiable.',
        bullets: [
          'Des appareils reliés commandés par application, hub ou voix',
          'Catégories : éclairage, climat, sécurité, divertissement, capteurs',
          'Un hub relie les appareils et exécute les automatisations',
          'Cloud contre contrôle local est le choix clé en 2026',
          'Grands écosystèmes : Alexa, Google Home, Apple Home, Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'L\'idée de base', anchor: 'core-idea' },
      { label: 'Les catégories d\'appareils', anchor: 'categories' },
      { label: 'Fonctionnement', anchor: 'how-it-works' },
      { label: 'Les hubs et comment les appareils dialoguent', anchor: 'hubs' },
      { label: 'Cloud contre local', anchor: 'cloud-vs-local' },
      { label: 'Les grands écosystèmes', anchor: 'ecosystems' },
      { label: 'Avantages et limites', anchor: 'pros-cons' },
      { label: 'Où aller ensuite', anchor: 'next' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Une maison connectée, ce sont des appareils reliés — lumières, thermostats, serrures, caméras, capteurs — que vous surveillez, automatisez et commandez par application ou à la voix.' },
      { type: 'plain-terms', content: 'Une maison connectée signifie simplement des appareils du quotidien capables de dialoguer entre eux et avec vous. Vous éteignez les lumières depuis votre téléphone, faites baisser le chauffage en partant, ou demandez à une enceinte de verrouiller la porte. La grande question est de savoir si tout cela passe par le cloud d\'une entreprise ou reste sur un hub chez vous.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Une maison connectée, ce sont des appareils reliés commandés par application, hub ou voix',
          'Les cinq catégories courantes sont l\'éclairage, le climat, la sécurité, le divertissement et les capteurs',
          'Un hub coordonne les appareils et exécute les automatisations pour qu\'ils fonctionnent ensemble',
          'Le contrôle cloud fait passer les commandes par un serveur du fabricant ; le local les garde à la maison',
          'Le contrôle local signifie plus de confidentialité et de fiabilité hors ligne — la distinction clé en 2026',
          'Les quatre grands écosystèmes sont Amazon Alexa, Google Home, Apple Home et Home Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: 'L\'idée de base',
        content:
          '**Une maison connectée transforme des appareils ordinaires en appareils que vous pouvez surveiller, automatiser et commander à distance ou à la voix.** L\'automatisation — des appareils qui agissent seuls selon des déclencheurs — est ce qui distingue une maison connectée d\'une collection d\'appareils télécommandés.',
        items: [
          '**Surveiller :** voir l\'état d\'un appareil (la porte est-elle verrouillée, fait-il chaud) de n\'importe où.',
          '**Automatiser :** définir des règles (« allume la lumière du porche au coucher du soleil ») pour que les appareils agissent sans vous.',
          '**Commander :** utiliser une application ou un assistant vocal pour piloter les appareils directement.',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Comment fonctionne une maison connectée ?',
        content:
          '**Une maison connectée relie des appareils à un contrôleur qui reçoit un déclencheur et envoie une commande.** Ce contrôleur peut être une application du fabricant dans le cloud, un assistant vocal ou un hub chez vous.',
        items: [
          '**Appareil :** un capteur signale un événement (mouvement, température, porte ouverte) ou un actionneur agit (ampoule, prise, serrure, thermostat).',
          '**Connexion :** les appareils communiquent en Wi-Fi, Zigbee, Z-Wave ou Thread.',
          '**Contrôleur :** une application, une enceinte ou un hub connaît vos appareils et leur transmet les commandes.',
          '**Automatisation :** une règle associe un déclencheur à une action, par exemple « en cas de mouvement après le coucher du soleil, allumer le couloir ».',
        ],
      },
      categories: {
        id: 'categories',
        title: 'Les cinq catégories d\'appareils de la maison connectée',
        content:
          '**La plupart des appareils de la maison connectée relèvent de cinq catégories : éclairage, climat, sécurité, divertissement et capteurs.** Beaucoup d\'appareils existent en versions tout-cloud et à capacité locale.',
        columns: ['Catégorie', 'Appareils d\'exemple', 'Cloud ou local'],
        rows: [
          { 'Catégorie': 'Éclairage', 'Appareils d\'exemple': 'Ampoules connectées, interrupteurs, prises', 'Cloud ou local': 'Les deux (Zigbee/Matter sont locaux)' },
          { 'Catégorie': 'Climat', 'Appareils d\'exemple': 'Thermostats, vannes de radiateur connectées', 'Cloud ou local': 'Les deux' },
          { 'Catégorie': 'Sécurité', 'Appareils d\'exemple': 'Caméras, serrures connectées, sonnettes', 'Cloud ou local': 'Souvent cloud ; options locales existantes' },
          { 'Catégorie': 'Divertissement', 'Appareils d\'exemple': 'Enceintes, téléviseurs, appareils de streaming', 'Cloud ou local': 'Majoritairement cloud' },
          { 'Catégorie': 'Capteurs', 'Appareils d\'exemple': 'Mouvement, porte/fenêtre, température', 'Cloud ou local': 'Les deux (Zigbee/Z-Wave sont locaux)' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: 'Qu\'est-ce qu\'un hub de maison connectée ?',
        content:
          '**Un hub est le coordinateur qui permet aux appareils de dialoguer entre eux et d\'exécuter des automatisations, souvent en faisant le pont entre différents protocoles sans fil.** Certains écosystèmes utilisent un hub dédié ; d\'autres une enceinte ou votre téléphone.',
        items: [
          'Un hub relie des protocoles comme Zigbee et Z-Wave à votre réseau — voir [les protocoles de la maison connectée expliqués](/fr/smart-home/smart-home-protocols-explained).',
          'Les hubs locaux (comme Home Assistant) exécutent les automatisations sans internet.',
          'Les écosystèmes cloud n\'ont peut-être pas besoin d\'un hub séparé, mais dépendent de leurs serveurs.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Cloud contre local : la ligne de partage de 2026',
        content:
          '**Le contrôle cloud envoie vos commandes à un serveur du fabricant ; le contrôle local les garde dans votre maison.** Ce choix détermine la confidentialité, la fiabilité hors ligne et la possibilité pour un fabricant de modifier ou d\'arrêter vos appareils.',
        items: [
          '**Cloud :** configuration facile, mais les données quittent votre maison et des fonctions peuvent s\'arrêter si le service s\'arrête.',
          '**Local :** plus de configuration, mais privé, capable de fonctionner hors ligne et indépendant du cloud d\'un fabricant — voir [le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide).',
          '**Pourquoi cela devrait intéresser les débutants :** le choix est difficile à inverser plus tard, il vaut donc la peine de décider tôt.',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: 'Les grands écosystèmes',
        content:
          '**Les quatre grands écosystèmes sont Amazon Alexa, Google Home, Apple Home et Home Assistant — ils diffèrent surtout par la confidentialité et le contrôle local.** Home Assistant est conçu autour du contrôle local ; Alexa et Google sont cloud d\'abord.',
        items: [
          '**Amazon Alexa :** large prise en charge des appareils, cloud d\'abord, piloté par la voix.',
          '**Google Home :** large prise en charge et voix puissante, cloud d\'abord.',
          '**Apple Home :** plus axé sur la confidentialité, avec un peu de contrôle local via un home hub.',
          '**Home Assistant :** open source et local d\'abord, la confidentialité étant un objectif affiché — comparé dans [écosystèmes comparés](/fr/smart-home/smart-home-ecosystems-compared).',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: 'Avantages et limites d\'une maison connectée',
        content:
          '**Une maison connectée apporte surtout du confort et le contrôle à distance, en échange d\'un effort d\'installation, d\'un coût et de nouvelles questions de confidentialité et de sécurité.** Le bilan dépend des appareils choisis et de l\'endroit d\'où ils sont pilotés.',
        items: [
          '**Avantage, confort :** des routines gèrent les tâches répétitives comme l\'éclairage ou la température.',
          '**Avantage, énergie :** la programmation et la détection de présence peuvent limiter le chauffage et l\'éclairage inutiles ; le gain dépend du logement et des habitudes.',
          '**Avantage, vigilance et accessibilité :** vous recevez des alertes de porte ouverte ou de fuite d\'eau, et la commande vocale peut aider les personnes à mobilité réduite.',
          '**Limite, coût et effort :** les appareils, le hub et le temps de configuration s\'additionnent.',
          '**Limite, compatibilité :** tous les appareils ne fonctionnent pas avec tous les écosystèmes.',
          '**Limite, confidentialité et dépendance :** les appareils cloud envoient des données aux serveurs du fabricant et peuvent perdre des fonctions si internet ou le service est indisponible.',
        ],
      },
      next: {
        id: 'next',
        title: 'Où aller ensuite',
        content:
          '**Si la confidentialité compte, empruntez la voie local-first ; si vous voulez juste de la commodité, un écosystème cloud est le démarrage le plus rapide.** Dans les deux cas, commencez par une pièce.',
        items: [
          'Débutant et vous voulez un parcours pas à pas ? Voir [maison connectée pour débutants : par où commencer](/fr/smart-home/smart-home-for-beginners-where-to-start).',
          'La confidentialité vous importe ? Voir [le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Ai-je besoin d\'un hub pour une maison connectée ?', a: 'Pas toujours. Les appareils Wi-Fi et les écosystèmes cloud fonctionnent sans hub dédié, mais un hub est nécessaire pour les protocoles locaux comme Zigbee et Z-Wave et pour exécuter les automatisations localement. Un hub local comme Home Assistant garde aussi votre système opérationnel hors ligne.' },
          { q: 'Une maison connectée est-elle sûre ?', a: 'Elle peut l\'être, mais la sécurité dépend des appareils et de la configuration. Les appareils cloud exposent des données sur les serveurs du fabricant ; les configurations locales gardent les données à la maison. Utilisez des mots de passe forts, maintenez le firmware à jour et privilégiez les appareils à capacité locale pour les zones sensibles comme les caméras.' },
          { q: 'Cloud ou local pour les débutants ?', a: 'Les écosystèmes cloud sont plus faciles à démarrer ; les configurations locales demandent plus d\'effort mais offrent confidentialité et fiabilité hors ligne. Si la confidentialité vous importe, démarrer en local-first évite une migration plus difficile plus tard.' },
          { q: 'Quelle est la façon la moins chère de démarrer une maison connectée ?', a: 'Commencez par une pièce et quelques appareils à capacité locale peu coûteux (deux ou trois ampoules ou prises connectées et un capteur) plus un hub. Étendre progressivement évite de trop dépenser et vous laisse apprendre avant de vous engager dans un écosystème.' },
          { q: 'Qu\'est-ce que Matter, et en ai-je besoin pour une maison connectée ?', a: 'Matter est une norme de connectivité commune — soutenue par Amazon, Google, Apple, Samsung et d\'autres fabricants via la Connectivity Standards Alliance — qui permet aux appareils certifiés de fonctionner avec plusieurs écosystèmes au lieu de vous enfermer dans une seule application. Matter n\'est pas indispensable : les appareils Zigbee, Z-Wave et Wi-Fi fonctionnent très bien seuls. Choisir des appareils certifiés Matter quand c\'est possible réduit simplement le risque d\'être bloqué si vous changez d\'écosystème plus tard.' },
          { q: 'Puis-je mélanger des appareils de différents écosystèmes de maison connectée ?', a: 'Oui, dans une certaine mesure. Les appareils certifiés Matter peuvent rejoindre plusieurs écosystèmes — une serrure Matter, par exemple, fonctionne avec Apple Home et Google Home. Les appareils sans Matter restent liés à l\'application ou au protocole de leur fabricant. Mélanger les marques fonctionne donc mieux si vous vérifiez d\'abord la compatibilité Matter ou choisissez un hub, comme Home Assistant, conçu pour relier plusieurs protocoles.' },
          { q: 'Une maison connectée fonctionne-t-elle encore sans internet ?', a: 'Cela dépend si le contrôle est local ou basé sur le cloud. Les appareils en contrôle local — via Zigbee, Z-Wave, Thread ou un hub local comme Home Assistant — continuent d\'exécuter les automatisations sans internet. Les appareils contrôlés par le cloud perdent l\'accès à distance et la commande vocale lors d\'une coupure, mais beaucoup conservent un fonctionnement manuel de base (un interrupteur fonctionne encore, même si l\'application non).' },
          { q: 'Qu\'est-ce qu\'un appareil de maison connectée ?', a: 'C\'est un produit relié à un réseau, que vous pouvez commander à distance ou qui agit automatiquement. Exemples courants : ampoules, prises, thermostats, serrures, caméras, enceintes et capteurs de mouvement ou d\'ouverture.' },
          { q: 'Qu\'est-ce qu\'un système de maison connectée ?', a: 'C\'est l\'ensemble des appareils et du logiciel qui les coordonne : application, assistant vocal ou hub avec des règles d\'automatisation. Les expressions smart home et domotique désignent généralement la même idée.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide) — la voie privée et sans cloud',
          '[L\'histoire de la technologie de la maison connectée](/fr/smart-home/history-of-smart-home-technology) — comment nous en sommes arrivés là',
          '[Maison connectée pour débutants : par où commencer](/fr/smart-home/smart-home-for-beginners-where-to-start) — vos premiers pas',
          '[Écosystèmes de maison connectée comparés](/fr/smart-home/smart-home-ecosystems-compared) — choisissez une plateforme',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Qu\'est-ce qu\'une Maison Connectée ? Guide Débutant 2026',
      description: 'Une maison connectée, ce sont des appareils reliés commandés par app ou à la voix. Guide 2026 : catégories, hubs, cloud contre local et écosystèmes.',
      url: 'https://www.promptquorum.com/fr/smart-home/what-is-a-smart-home',
      inLanguage: 'fr',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Maison connectée' }, { '@type': 'Thing', name: 'Domotique' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-ja.webp',
    title: 'スマートホームとは？2026年版 初心者ガイド',
    seoTitle: 'スマートホームとは？アプリ・音声制御から始める2026年版初心者ガイド',
    intro:
      'スマートホームとは、アプリや音声で監視・自動化・制御できる接続機器の集まりです。本初心者ガイドでは、基本的な考え方、機器のカテゴリー、ハブが機器をどうつなぐか、2026年のプライバシーを左右するクラウド対ローカルの選択、主要なエコシステム、そしてプライベートな選択肢を求める場合の次の一歩を説明します。',
    metaDescription:
      'スマートホームとはアプリや音声で操作できる接続機器の集まりです。2026年版ガイドでは照明から防犯まで5カテゴリー、ハブの仕組み、クラウド対ローカル制御の違い、主要4エコシステムをわかりやすく解説します。',
    twitterDescription:
      'スマートホームとは？アプリや音声で自動化・制御する接続機器。2026年版初心者ガイドでカテゴリー、ハブ、クラウド対ローカルを解説。',
    readTime: '9分で読める',
    educationalLevel: 'Beginner',
    audience: '初めてのスマートホームを計画する初心者',
    primaryTerm: 'smart home',
    targetKeywords: [
      'スマートホームとは',
      'スマートホーム 解説',
      'スマートホーム 基礎',
      'スマートホーム 初心者',
      'クラウド対ローカル スマートホーム',
    ],
    leadAnswerBlock:
      '**スマートホームとは、インターネットまたはハブで接続された機器——照明、サーモスタット、ロック、カメラ、センサー——の集まりで、アプリや音声で監視・自動化・制御できます。** 2026年の重要な選択の一つがクラウド対ローカル制御です。これはプライバシーと信頼性に影響します。',
    quickAnswerTop: {
      ja: {
        question: 'スマートホームとは何ですか？',
        answer:
          'スマートホームとは、接続された機器をアプリ・ハブ・音声コマンドで制御し自動化する住まいです。機器は照明、空調、セキュリティ、エンターテインメント、センサーに及びます。それらがメーカーのクラウド経由で動くか、ハブ上でローカルに動くかが、システムの私的性と信頼性を決めます。',
        bullets: [
          'アプリ・ハブ・音声で制御される接続機器',
          'カテゴリー：照明、空調、セキュリティ、エンタメ、センサー',
          'ハブが機器をつなぎ、自動化を実行する',
          'クラウド対ローカル制御が2026年の鍵となる選択',
          '主要エコシステム：Alexa、Google Home、Apple Home、Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: '基本の考え方', anchor: 'core-idea' },
      { label: '機器のカテゴリー', anchor: 'categories' },
      { label: '仕組み', anchor: 'how-it-works' },
      { label: 'ハブと機器の通信', anchor: 'hubs' },
      { label: 'クラウド対ローカル', anchor: 'cloud-vs-local' },
      { label: '主要なエコシステム', anchor: 'ecosystems' },
      { label: 'メリットとデメリット', anchor: 'pros-cons' },
      { label: '次の一歩', anchor: 'next' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'スマートホームとは、接続機器——照明、サーモスタット、ロック、カメラ、センサー——をアプリや音声で監視・自動化・制御するものです。' },
      { type: 'plain-terms', content: 'スマートホームとは要するに、互いに、そしてあなたと通信できる日常機器のことです。スマホで照明を消し、外出時に暖房を下げ、スピーカーにドアの施錠を頼めます。大きな問いは、それらすべてが企業のクラウドを経由するのか、家のハブにとどまるのかです。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'スマートホームとは、アプリ・ハブ・音声で制御される接続機器',
          '一般的な5カテゴリーは照明、空調、セキュリティ、エンターテインメント、センサー',
          'ハブが機器を調整し、連携して動くよう自動化を実行する',
          'クラウド制御は命令をメーカーのサーバー経由にする；ローカル制御は家にとどめる',
          'ローカル制御はより高いプライバシーとオフラインの信頼性を意味する——2026年の鍵となる区別',
          '主要4エコシステムは Amazon Alexa、Google Home、Apple Home、Home Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: '基本の考え方',
        content:
          '**スマートホームは、普通の機器を、遠隔または音声で監視・自動化・制御できるものに変えます。** 自動化——機器が引き金に応じて自ら動くこと——こそが、スマートホームを単なる遠隔操作機器の集まりと分けるものです。',
        items: [
          '**監視：** 機器の状態（ドアは施錠されているか、暖かいか）をどこからでも確認する。',
          '**自動化：** ルールを設定し（「日没にポーチの照明をつける」）、機器をあなたなしで動かす。',
          '**制御：** アプリや音声アシスタントで機器を直接操作する。',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'スマートホームはどのように動くのですか？',
        content:
          '**スマートホームは、機器をコントローラーにつなぎ、きっかけに応じて命令を送ることで動きます。** コントローラーは、メーカーのクラウドアプリ、音声アシスタント、または自宅のハブです。',
        items: [
          '**機器：** センサーが状況（動き、温度、ドアの開閉）を知らせ、電球・プラグ・ロック・サーモスタットなどが動作します。',
          '**接続：** 機器は Wi-Fi、Zigbee、Z-Wave、Thread で通信します。',
          '**コントローラー：** アプリ、スピーカー、ハブが機器を把握し、命令を伝えます。',
          '**自動化：** ルールがきっかけと動作を結びます。例：「日没後に動きを検知したら廊下の照明をつける」。',
        ],
      },
      categories: {
        id: 'categories',
        title: 'スマートホーム機器の5カテゴリー',
        content:
          '**ほとんどのスマートホーム機器は5つのカテゴリーに収まります：照明、空調、セキュリティ、エンターテインメント、センサー。** 多くの機器にはクラウド専用版とローカル対応版の両方があります。',
        columns: ['カテゴリー', '機器の例', 'クラウドかローカルか'],
        rows: [
          { 'カテゴリー': '照明', '機器の例': 'スマート電球、スイッチ、プラグ', 'クラウドかローカルか': '両方（Zigbee/Matter はローカル）' },
          { 'カテゴリー': '空調', '機器の例': 'サーモスタット、スマートラジエーターバルブ', 'クラウドかローカルか': '両方' },
          { 'カテゴリー': 'セキュリティ', '機器の例': 'カメラ、スマートロック、ドアベル', 'クラウドかローカルか': '多くはクラウド；ローカルの選択肢あり' },
          { 'カテゴリー': 'エンターテインメント', '機器の例': 'スピーカー、テレビ、ストリーミング機器', 'クラウドかローカルか': 'ほぼクラウド' },
          { 'カテゴリー': 'センサー', '機器の例': '人感、ドア/窓、温度', 'クラウドかローカルか': '両方（Zigbee/Z-Wave はローカル）' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: 'スマートホームハブとは？',
        content:
          '**ハブとは、機器同士を通信させ自動化を実行する調整役で、異なる無線プロトコルを橋渡しすることも多いです。** 専用ハブを使うエコシステムもあれば、スピーカーやスマホを使うものもあります。',
        items: [
          'ハブは Zigbee や Z-Wave のようなプロトコルをあなたのネットワークへ橋渡しします——[スマートホームのプロトコル解説](/ja/smart-home/smart-home-protocols-explained)を参照。',
          'ローカルハブ（Home Assistant など）はインターネットなしで自動化を実行します。',
          'クラウドエコシステムは別途ハブを必要としないかもしれませんが、そのサーバーに依存します。',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'クラウド対ローカル：2026年の分かれ目',
        content:
          '**クラウド制御は命令をメーカーのサーバーへ送り、ローカル制御はそれを家の中にとどめます。** この選択がプライバシー、オフラインの信頼性、そしてメーカーがあなたの機器を変更・終了できるかどうかを決めます。',
        items: [
          '**クラウド：** 設定は簡単ですが、データが家を出て、サービス終了で機能が止まる可能性があります。',
          '**ローカル：** 設定は多いですが、私的でオフライン対応、メーカーのクラウドに依存しません——[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide)を参照。',
          '**なぜ初心者が気にすべきか：** この選択は後から覆しにくいため、早めに決める価値があります。',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: '主要なエコシステム',
        content:
          '**主要4エコシステムは Amazon Alexa、Google Home、Apple Home、Home Assistant で、最も大きく異なるのはプライバシーとローカル制御です。** Home Assistant はローカル制御を中心に設計され、Alexa と Google はクラウド優先です。',
        items: [
          '**Amazon Alexa：** 最も広い機器対応、クラウド優先、音声主導。',
          '**Google Home：** 広い対応と強力な音声、クラウド優先。',
          '**Apple Home：** よりプライバシー重視で、ホームハブ経由のローカル制御もあり。',
          '**Home Assistant：** オープンソース、ローカル優先で、プライバシー重視を掲げています——[エコシステム比較](/ja/smart-home/smart-home-ecosystems-compared)で比較。',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: 'スマートホームのメリットとデメリット',
        content:
          '**スマートホームは主に利便性と遠隔操作をもたらす一方、設定の手間、費用、プライバシーとセキュリティの課題が伴います。** どちらが勝るかは、選ぶ機器と制御する場所によって変わります。',
        items: [
          '**メリット（利便性）：** 照明の操作や温度調整などの繰り返し作業を自動化できます。',
          '**メリット（省エネ）：** スケジュールや在室検知で無駄な暖房や照明を減らせる場合があります。効果は住まいと生活習慣によります。',
          '**メリット（見守りとアクセシビリティ）：** ドアの開けっ放しや水漏れを通知でき、音声操作は移動が難しい人の助けになります。',
          '**デメリット（費用と手間）：** 機器、ハブ、設定時間の負担が積み重なります。',
          '**デメリット（互換性）：** すべての機器がすべてのエコシステムで使えるわけではありません。',
          '**デメリット（プライバシーと依存）：** クラウド機器はメーカーのサーバーにデータを送り、ネットやサービスが使えないと機能を失うことがあります。',
        ],
      },
      next: {
        id: 'next',
        title: '次の一歩',
        content:
          '**プライバシーが重要ならローカルファーストの道へ；利便性だけが目的ならクラウドエコシステムが最速の出発点です。** いずれにせよ、一部屋から始めましょう。',
        items: [
          '初めてで手順が欲しい方は[スマートホーム初心者：どこから始めるか](/ja/smart-home/smart-home-for-beginners-where-to-start)を参照。',
          'プライバシーが気になる方は[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide)を参照。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'スマートホームにハブは必要ですか？', a: '常にではありません。Wi-Fi 機器やクラウドエコシステムは専用ハブなしで動きますが、Zigbee や Z-Wave のようなローカルプロトコルや、ローカルでの自動化実行にはハブが必要です。Home Assistant のようなローカルハブはシステムをオフラインでも動かし続けます。' },
          { q: 'スマートホームは安全ですか？', a: '安全にできますが、安全性は機器と設定次第です。クラウド機器はメーカーのサーバーにデータをさらし、ローカル構成はデータを家に保ちます。強いパスワードを使い、ファームウェアを最新に保ち、カメラなど機微な領域にはローカル対応機器を優先してください。' },
          { q: '初心者はクラウドとローカルのどちらが良いですか？', a: 'クラウドエコシステムは始めやすく、ローカル構成は手間が増えますがプライバシーとオフラインの信頼性をもたらします。プライバシーが重要なら、ローカルファーストで始めると後の難しい移行を避けられます。' },
          { q: 'スマートホームを最も安く始める方法は？', a: '一部屋と、安価なローカル対応機器（スマート電球やプラグ数個とセンサー）にハブを加えて始めましょう。少しずつ拡張すれば使いすぎを避けられ、エコシステムを決める前に学べます。' },
          { q: 'Matterとは何ですか？スマートホームに必要ですか？', a: 'Matterは、Amazon、Google、Apple、Samsungなどのメーカーが Connectivity Standards Alliance を通じて支持する共通の接続規格で、対応機器を1つのアプリに縛られず複数のエコシステムで使えるようにします。スマートホームを作るのにMatterは必須ではありません。Zigbee、Z-Wave、Wi-Fi機器は単独でも問題なく動作します。可能であればMatter対応機器を選ぶと、後でエコシステムを変える際に行き詰まるリスクを減らせます。' },
          { q: '異なるスマートホームエコシステムの機器を混在させられますか？', a: 'ある程度は可能です。Matter対応機器は複数のエコシステムに参加できます。たとえばMatter対応スマートロックはApple HomeとGoogle Homeの両方で動作します。Matter非対応機器は通常、自社のアプリやプロトコルに縛られます。そのため、まずMatter対応かどうかを確認するか、Home Assistantのような複数プロトコルを橋渡しするハブを選ぶと、ブランドの混在がうまくいきます。' },
          { q: 'インターネットが止まってもスマートホームは動きますか？', a: '制御がローカルかクラウドかによります。Zigbee、Z-Wave、Thread、またはHome Assistantのようなローカルハブでローカル制御される機器は、インターネットなしでも自動化を実行し続けます。クラウド制御の機器は障害時にリモートアクセスと音声制御を失いますが、多くは基本的な手動操作を維持します（アプリが使えなくても照明のスイッチは動きます）。' },
          { q: 'スマートホーム機器とは何ですか？', a: 'ネットワークにつながり、遠隔操作や自動動作ができる製品です。代表例は、スマート電球、プラグ、サーモスタット、ロック、カメラ、スピーカー、人感センサーや開閉センサーです。' },
          { q: 'スマートホームシステムとは何ですか？', a: '機器と、それらをまとめるソフトウェア（アプリ、音声アシスタント、自動化ルールを持つハブ）の全体を指します。「スマートハウス」や「ホームオートメーション」もおおむね同じ考え方です。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide) — 私的でクラウド不要の道',
          '[スマートホーム技術の歴史](/ja/smart-home/history-of-smart-home-technology) — ここに至るまで',
          '[スマートホーム初心者：どこから始めるか](/ja/smart-home/smart-home-for-beginners-where-to-start) — 最初の一歩',
          '[スマートホームのエコシステム比較](/ja/smart-home/smart-home-ecosystems-compared) — プラットフォームを選ぶ',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'スマートホームとは？2026年版 初心者ガイド',
      description: 'スマートホームとはアプリや音声で操作できる接続機器の集まりです。2026年版ガイドでは照明から防犯まで5カテゴリー、ハブの仕組み、クラウド対ローカル制御の違い、主要4エコシステムをわかりやすく解説します。',
      url: 'https://www.promptquorum.com/ja/smart-home/what-is-a-smart-home',
      inLanguage: 'ja',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'スマートホーム' }, { '@type': 'Thing', name: 'ホームオートメーション' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-pt.webp',
    title: 'O Que É uma Casa Inteligente? Guia para Iniciantes 2026',
    seoTitle: 'O Que É uma Casa Inteligente? Guia Iniciantes 2026',
    intro:
      'Uma casa inteligente é um conjunto de dispositivos conectados que você monitora, automatiza e controla por aplicativo ou voz. Este guia para iniciantes explica a ideia central, as categorias de dispositivos, como os hubs unem os dispositivos, a decisão nuvem-versus-local que define a privacidade em 2026, os grandes ecossistemas e para onde ir depois se você quer uma opção privada.',
    metaDescription:
      'Uma casa inteligente são dispositivos conectados que você controla por aplicativo ou voz. Guia 2026: categorias, hubs, a decisão nuvem-vs-local e ecossistemas.',
    twitterDescription:
      'O que é uma casa inteligente? Dispositivos conectados que você automatiza e controla por aplicativo ou voz. O guia para iniciantes 2026: categorias, hubs e nuvem vs local.',
    readTime: '9 min de leitura',
    educationalLevel: 'Beginner',
    audience: 'Iniciantes planejando sua primeira casa inteligente',
    primaryTerm: 'smart home',
    targetKeywords: [
      'o que é uma casa inteligente',
      'casa inteligente explicada',
      'fundamentos da casa inteligente',
      'casa inteligente para iniciantes',
      'nuvem vs local casa inteligente',
    ],
    leadAnswerBlock:
      '**Uma casa inteligente é um conjunto de dispositivos conectados por internet ou hub — luzes, termostatos, fechaduras, câmeras, sensores — que você pode monitorar, automatizar e controlar por aplicativo ou voz.** Uma decisão central em 2026 é nuvem versus controle local, porque ela influencia sua privacidade e sua confiabilidade.',
    quickAnswerTop: {
      pt: {
        question: 'O que é uma casa inteligente?',
        answer:
          'Uma casa inteligente é uma residência em que dispositivos conectados são controlados e automatizados por meio de um aplicativo, um hub ou comandos de voz. Os dispositivos abrangem iluminação, climatização, segurança, entretenimento e sensores. Se eles funcionam pela nuvem de um fabricante ou localmente em um hub determina o quanto o sistema é privado e confiável.',
        bullets: [
          'Dispositivos conectados controlados por aplicativo, hub ou voz',
          'Categorias: iluminação, climatização, segurança, entretenimento, sensores',
          'Um hub une os dispositivos e executa automações',
          'Nuvem versus controle local é a decisão-chave em 2026',
          'Grandes ecossistemas: Alexa, Google Home, Apple Home, Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'A ideia central', anchor: 'core-idea' },
      { label: 'As categorias de dispositivos', anchor: 'categories' },
      { label: 'Como funciona', anchor: 'how-it-works' },
      { label: 'Os hubs e como os dispositivos se comunicam', anchor: 'hubs' },
      { label: 'Nuvem versus local', anchor: 'cloud-vs-local' },
      { label: 'Os grandes ecossistemas', anchor: 'ecosystems' },
      { label: 'Vantagens e desvantagens', anchor: 'pros-cons' },
      { label: 'Para onde ir depois', anchor: 'next' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Uma casa inteligente são dispositivos conectados — luzes, termostatos, fechaduras, câmeras, sensores — que você monitora, automatiza e controla por aplicativo ou voz.' },
      { type: 'plain-terms', content: 'Uma casa inteligente simplesmente significa dispositivos do dia a dia que conseguem conversar entre si e com você. Você apaga as luzes pelo celular, faz o aquecimento abaixar quando sai, ou pede a uma caixa de som para trancar a porta. A grande questão é se tudo isso passa pela nuvem de uma empresa ou fica em um hub na sua casa.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Uma casa inteligente são dispositivos conectados controlados por aplicativo, hub ou voz',
          'As cinco categorias comuns são iluminação, climatização, segurança, entretenimento e sensores',
          'Um hub coordena os dispositivos e executa automações para que trabalhem juntos',
          'O controle na nuvem roteia os comandos por um servidor do fabricante; o local os mantém em casa',
          'O controle local significa mais privacidade e confiabilidade offline — a distinção-chave em 2026',
          'Os quatro grandes ecossistemas são Amazon Alexa, Google Home, Apple Home e Home Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: 'A ideia central',
        content:
          '**Uma casa inteligente transforma dispositivos comuns em outros que você pode monitorar, automatizar e controlar remotamente ou por voz.** A automação — dispositivos agindo sozinhos com base em gatilhos — é o que separa uma casa inteligente de uma coleção de aparelhos com controle remoto.',
        items: [
          '**Monitorar:** ver o estado do dispositivo (a porta está trancada, está quente) de qualquer lugar.',
          '**Automatizar:** definir regras ("acenda a luz da varanda ao pôr do sol") para que os dispositivos ajam sem você.',
          '**Controlar:** usar um aplicativo ou um assistente de voz para operar os dispositivos diretamente.',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Como funciona uma casa inteligente?',
        content:
          '**Uma casa inteligente funciona ligando dispositivos a um controlador que recebe um gatilho e envia um comando.** Esse controlador pode ser o app em nuvem de um fabricante, um assistente de voz ou um hub na sua casa.',
        items: [
          '**Dispositivo:** um sensor informa algo (movimento, temperatura, porta aberta) ou um atuador faz algo (lâmpada, tomada, fechadura ou termostato).',
          '**Conexão:** os dispositivos se comunicam por Wi-Fi, Zigbee, Z-Wave ou Thread.',
          '**Controlador:** um app, uma caixa de som ou um hub sabe quais dispositivos você tem e repassa os comandos.',
          '**Automação:** uma regra une um gatilho a uma ação, por exemplo "se houver movimento depois do pôr do sol, acenda a luz do corredor".',
        ],
      },
      categories: {
        id: 'categories',
        title: 'As cinco categorias de dispositivos da casa inteligente',
        content:
          '**A maioria dos dispositivos da casa inteligente se enquadra em cinco categorias: iluminação, climatização, segurança, entretenimento e sensores.** Muitos dispositivos vêm em versões tanto só-nuvem quanto com capacidade local.',
        columns: ['Categoria', 'Dispositivos de exemplo', 'Nuvem ou local'],
        rows: [
          { 'Categoria': 'Iluminação', 'Dispositivos de exemplo': 'Lâmpadas inteligentes, interruptores, tomadas', 'Nuvem ou local': 'Ambos (Zigbee/Matter são locais)' },
          { 'Categoria': 'Climatização', 'Dispositivos de exemplo': 'Termostatos, válvulas inteligentes de radiador', 'Nuvem ou local': 'Ambos' },
          { 'Categoria': 'Segurança', 'Dispositivos de exemplo': 'Câmeras, fechaduras inteligentes, campainhas', 'Nuvem ou local': 'Muitas vezes nuvem; há opções locais' },
          { 'Categoria': 'Entretenimento', 'Dispositivos de exemplo': 'Caixas de som, TVs, dispositivos de streaming', 'Nuvem ou local': 'Majoritariamente nuvem' },
          { 'Categoria': 'Sensores', 'Dispositivos de exemplo': 'Movimento, porta/janela, temperatura', 'Nuvem ou local': 'Ambos (Zigbee/Z-Wave são locais)' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: 'O que é um hub de casa inteligente?',
        content:
          '**Um hub é o coordenador que permite que os dispositivos conversem entre si e executem automações, muitas vezes fazendo a ponte entre diferentes protocolos sem fio.** Alguns ecossistemas usam um hub dedicado; outros usam uma caixa de som ou o seu celular.',
        items: [
          'Um hub conecta protocolos como Zigbee e Z-Wave à sua rede — veja [protocolos da casa inteligente explicados](/pt/smart-home/smart-home-protocols-explained).',
          'Hubs locais (como o Home Assistant) executam automações sem internet.',
          'Ecossistemas na nuvem talvez não precisem de um hub separado, mas dependem dos servidores deles.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Nuvem versus local: a linha divisória de 2026',
        content:
          '**O controle na nuvem envia seus comandos a um servidor do fabricante; o controle local os mantém dentro de casa.** Essa escolha determina a privacidade, a confiabilidade offline e se um fabricante pode alterar ou descontinuar seus dispositivos.',
        items: [
          '**Nuvem:** configuração fácil, mas os dados saem de casa e as funções podem parar se o serviço parar.',
          '**Local:** mais configuração, mas privado, capaz de funcionar offline e independente da nuvem de um fabricante — veja [o guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide).',
          '**Por que iniciantes deveriam se importar:** a escolha é difícil de reverter depois, então vale decidir cedo.',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: 'Os grandes ecossistemas',
        content:
          '**Os quatro grandes ecossistemas são Amazon Alexa, Google Home, Apple Home e Home Assistant — eles diferem mais em privacidade e controle local.** O Home Assistant é construído em torno do controle local; Alexa e Google são nuvem em primeiro lugar.',
        items: [
          '**Amazon Alexa:** o mais amplo suporte a dispositivos, nuvem em primeiro lugar, guiado por voz.',
          '**Google Home:** amplo suporte e voz forte, nuvem em primeiro lugar.',
          '**Apple Home:** mais voltado à privacidade, com algum controle local via um home hub.',
          '**Home Assistant:** de código aberto, local em primeiro lugar, com a privacidade como objetivo declarado — comparado em [ecossistemas comparados](/pt/smart-home/smart-home-ecosystems-compared).',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: 'Vantagens e desvantagens de uma casa inteligente',
        content:
          '**Uma casa inteligente traz principalmente comodidade e controle remoto, em troca de trabalho de instalação, custo e novas questões de privacidade e segurança.** O resultado depende dos dispositivos escolhidos e de onde eles são controlados.',
        items: [
          '**Vantagem, comodidade:** rotinas cuidam de tarefas repetidas, como acender luzes ou ajustar a temperatura.',
          '**Vantagem, energia:** horários e detecção de presença podem reduzir aquecimento e iluminação desnecessários; a economia depende da casa e dos hábitos.',
          '**Vantagem, alertas e acessibilidade:** você recebe avisos de portas abertas ou vazamentos, e o controle por voz pode ajudar pessoas com mobilidade reduzida.',
          '**Desvantagem, custo e esforço:** dispositivos, hub e tempo de configuração somam.',
          '**Desvantagem, compatibilidade:** nem todo dispositivo funciona com todo ecossistema.',
          '**Desvantagem, privacidade e dependência:** dispositivos na nuvem enviam dados a servidores do fabricante e podem perder funções se a internet ou o serviço ficarem indisponíveis.',
        ],
      },
      next: {
        id: 'next',
        title: 'Para onde ir depois',
        content:
          '**Se a privacidade importa, siga o caminho local-first; se você só quer comodidade, um ecossistema na nuvem é o começo mais rápido.** De qualquer forma, comece por um cômodo.',
        items: [
          'Novo e quer um caminho passo a passo? Veja [casa inteligente para iniciantes: por onde começar](/pt/smart-home/smart-home-for-beginners-where-to-start).',
          'Importa-se com a privacidade? Veja [o guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Preciso de um hub para uma casa inteligente?', a: 'Nem sempre. Dispositivos Wi-Fi e ecossistemas na nuvem funcionam sem um hub dedicado, mas um hub é necessário para protocolos locais como Zigbee e Z-Wave e para executar automações localmente. Um hub local como o Home Assistant também mantém seu sistema funcionando offline.' },
          { q: 'Uma casa inteligente é segura?', a: 'Pode ser, mas a segurança depende dos dispositivos e da configuração. Dispositivos na nuvem expõem dados em servidores do fabricante; configurações locais mantêm os dados em casa. Use senhas fortes, mantenha o firmware atualizado e prefira dispositivos com capacidade local para áreas sensíveis como câmeras.' },
          { q: 'Nuvem ou local para iniciantes?', a: 'Ecossistemas na nuvem são mais fáceis de começar; configurações locais exigem mais esforço, mas oferecem privacidade e confiabilidade offline. Se a privacidade importa, começar local-first evita uma migração mais difícil depois.' },
          { q: 'Qual a forma mais barata de começar uma casa inteligente?', a: 'Comece com um cômodo e alguns dispositivos com capacidade local e baratos (algumas lâmpadas ou tomadas inteligentes e um sensor) mais um hub. Expandir aos poucos evita gastar demais e deixa você aprender antes de se comprometer com um ecossistema.' },
          { q: 'O que é o Matter, e eu preciso dele para uma casa inteligente?', a: 'O Matter é um padrão de conectividade compartilhado — apoiado pela Amazon, Google, Apple, Samsung e outros fabricantes por meio da Connectivity Standards Alliance — que permite que dispositivos certificados funcionem em mais de um ecossistema, em vez de prender você a um único aplicativo. Você não precisa do Matter para montar uma casa inteligente; dispositivos Zigbee, Z-Wave e Wi-Fi continuam funcionando bem sozinhos. Escolher dispositivos certificados pelo Matter quando disponíveis apenas reduz o risco de ficar preso caso você troque de ecossistema depois.' },
          { q: 'Posso misturar dispositivos de ecossistemas de casa inteligente diferentes?', a: 'Sim, com limites. Dispositivos certificados pelo Matter podem entrar em mais de um ecossistema — uma fechadura Matter, por exemplo, funciona tanto com o Apple Home quanto com o Google Home. Dispositivos sem suporte a Matter costumam ficar presos ao aplicativo ou protocolo do próprio fabricante, então misturar marcas funciona melhor quando você verifica o suporte a Matter primeiro ou escolhe um hub, como o Home Assistant, feito para conectar vários protocolos.' },
          { q: 'Uma casa inteligente ainda funciona se a internet cair?', a: 'Depende se o controle é local ou baseado em nuvem. Dispositivos com controle local — usando Zigbee, Z-Wave, Thread ou um hub local como o Home Assistant — continuam executando automações sem internet. Dispositivos controlados pela nuvem perdem o acesso remoto e o controle por voz durante uma queda, mas muitos mantêm a operação manual básica (um interruptor de luz continua funcionando mesmo quando o aplicativo não funciona).' },
          { q: 'O que é um dispositivo de casa inteligente?', a: 'É um produto conectado a uma rede que você controla à distância ou que age automaticamente. Exemplos comuns são lâmpadas, tomadas, termostatos, fechaduras, câmeras, caixas de som e sensores de movimento ou de abertura.' },
          { q: 'O que é um sistema de casa inteligente?', a: 'É o conjunto de dispositivos e o software que os coordena: um app, um assistente de voz ou um hub com regras de automação. Os termos smart home e automação residencial costumam descrever a mesma ideia.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[O guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide) — o caminho privado e sem nuvem',
          '[A história da tecnologia de casa inteligente](/pt/smart-home/history-of-smart-home-technology) — como chegamos aqui',
          '[Casa inteligente para iniciantes: por onde começar](/pt/smart-home/smart-home-for-beginners-where-to-start) — seus primeiros passos',
          '[Ecossistemas de casa inteligente comparados](/pt/smart-home/smart-home-ecosystems-compared) — escolha uma plataforma',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'O Que É uma Casa Inteligente? Guia para Iniciantes 2026',
      description: 'Uma casa inteligente são dispositivos conectados que você controla por aplicativo ou voz. Guia 2026: categorias, hubs, a decisão nuvem-vs-local e ecossistemas.',
      url: 'https://www.promptquorum.com/pt/smart-home/what-is-a-smart-home',
      inLanguage: 'pt-BR',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Casa inteligente' }, { '@type': 'Thing', name: 'Automação residencial' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Smart Home Foundations',
    designSkin: 'hub',
    heroImage: '/images/what-is-a-smart-home-overview-hero-zh.webp',
    title: '什么是智能家居？设备类别与中枢入门 2026新手指南',
    seoTitle: '什么是智能家居？应用与语音控制、生态系统与云端本地对比 2026新手指南',
    intro:
      '智能家居是一组联网设备，你可以通过应用或语音来监控、自动化和控制它们。本新手指南讲解核心理念、设备类别、中枢如何连接设备、在2026年决定隐私的云端对本地之选、主要生态系统，以及如果你想要更私密的方案下一步去哪里。',
    metaDescription:
      '智能家居是指通过应用或语音控制的联网设备集合，涵盖照明、温控、安防等五大类别。本篇2026新手指南详细解析中枢作用、云端对本地控制的关键区别以及四大主流生态系统。',
    twitterDescription:
      '什么是智能家居？你用应用或语音自动化与控制的联网设备。2026新手指南讲解类别、中枢与云端对本地。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Beginner',
    audience: '规划第一套智能家居的新手',
    primaryTerm: 'smart home',
    targetKeywords: [
      '什么是智能家居',
      '智能家居 解释',
      '智能家居 基础',
      '智能家居 新手',
      '云端对本地 智能家居',
    ],
    leadAnswerBlock:
      '**智能家居是一组通过互联网或中枢联网的设备——灯具、温控器、门锁、摄像头、传感器——你可以通过应用或语音来监控、自动化和控制它们。** 2026年的一个关键选择是云端还是本地控制，它会影响你的隐私与可靠性。',
    quickAnswerTop: {
      zh: {
        question: '什么是智能家居？',
        answer:
          '智能家居是指联网设备通过应用、中枢或语音命令被控制和自动化的住宅。设备涵盖照明、温控、安防、娱乐和传感器。它们是经由厂商云端运行，还是在中枢上本地运行，决定了系统的私密性与可靠性。',
        bullets: [
          '由应用、中枢或语音控制的联网设备',
          '类别：照明、温控、安防、娱乐、传感器',
          '中枢连接设备并执行自动化',
          '云端对本地控制是2026年的关键抉择',
          '主要生态：Alexa、Google Home、Apple Home、Home Assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '核心理念', anchor: 'core-idea' },
      { label: '设备类别', anchor: 'categories' },
      { label: '工作原理', anchor: 'how-it-works' },
      { label: '中枢与设备如何通信', anchor: 'hubs' },
      { label: '云端对本地', anchor: 'cloud-vs-local' },
      { label: '主要生态系统', anchor: 'ecosystems' },
      { label: '优点与缺点', anchor: 'pros-cons' },
      { label: '下一步去哪里', anchor: 'next' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '智能家居是联网设备——灯具、温控器、门锁、摄像头、传感器——你用应用或语音来监控、自动化和控制。' },
      { type: 'plain-terms', content: '智能家居其实就是能彼此通信、也能与你通信的日常设备。你可以用手机关灯、出门时让暖气调低，或让音箱锁门。最大的问题是这一切是经过某家公司的云端，还是留在你家中的中枢上。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          '智能家居是由应用、中枢或语音控制的联网设备',
          '五个常见类别是照明、温控、安防、娱乐和传感器',
          '中枢协调设备并执行自动化，使其协同工作',
          '云端控制把命令经由厂商服务器；本地控制将其留在家中',
          '本地控制意味着更高的隐私和离线可靠性——2026年的关键区别',
          '四大生态系统是 Amazon Alexa、Google Home、Apple Home 和 Home Assistant',
        ],
      },
      coreIdea: {
        id: 'core-idea',
        title: '核心理念',
        content:
          '**智能家居把普通设备变成可以远程或语音监控、自动化和控制的设备。** 自动化——设备根据触发条件自行动作——正是把智能家居与一堆遥控设备区分开来的关键。',
        items: [
          '**监控：** 随处查看设备状态（门是否锁好、是否温暖）。',
          '**自动化：** 设定规则（“日落时打开门廊灯”），让设备无需你便自行动作。',
          '**控制：** 用应用或语音助手直接操作设备。',
        ],
      },
      howItWorks: {
        id: 'how-it-works',
        title: '智能家居是如何工作的？',
        content:
          '**智能家居的工作方式是：设备连接到控制端，控制端接收触发条件后发出指令。** 控制端可以是厂商的云端应用、语音助手或家中的中枢。',
        items: [
          '**设备：** 传感器上报情况（移动、温度、门开着），执行设备完成动作（灯泡、插座、门锁或温控器）。',
          '**连接：** 设备通过 Wi-Fi、Zigbee、Z-Wave 或 Thread 通信。',
          '**控制端：** 应用、音箱或中枢记录你的设备并向它们传达指令。',
          '**自动化：** 规则把触发条件和动作连起来，例如“日落后检测到移动就打开走廊灯”。',
        ],
      },
      categories: {
        id: 'categories',
        title: '智能家居设备的五大类别',
        content:
          '**大多数智能家居设备归入五类：照明、温控、安防、娱乐和传感器。** 许多设备同时有仅云端版和支持本地版。',
        columns: ['类别', '示例设备', '云端还是本地'],
        rows: [
          { '类别': '照明', '示例设备': '智能灯泡、开关、插座', '云端还是本地': '两者（Zigbee/Matter 为本地）' },
          { '类别': '温控', '示例设备': '温控器、智能暖气阀', '云端还是本地': '两者' },
          { '类别': '安防', '示例设备': '摄像头、智能门锁、门铃', '云端还是本地': '常为云端；存在本地选项' },
          { '类别': '娱乐', '示例设备': '音箱、电视、流媒体设备', '云端还是本地': '多为云端' },
          { '类别': '传感器', '示例设备': '人体、门窗、温度', '云端还是本地': '两者（Zigbee/Z-Wave 为本地）' },
        ],
      },
      hubs: {
        id: 'hubs',
        title: '什么是智能家居中枢？',
        content:
          '**中枢是让设备彼此通信并执行自动化的协调者，常常在不同无线协议之间充当桥梁。** 有些生态系统使用专用中枢，有些则用音箱或你的手机。',
        items: [
          '中枢把 Zigbee、Z-Wave 等协议桥接到你的网络——参见[智能家居协议详解](/zh/smart-home/smart-home-protocols-explained)。',
          '本地中枢（如 Home Assistant）在无网络时也能执行自动化。',
          '云端生态或许不需要单独的中枢，但要依赖其服务器。',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: '云端对本地：2026年的分界线',
        content:
          '**云端控制把你的命令发到厂商服务器；本地控制将其留在你家中。** 这一选择决定了隐私、离线可靠性，以及厂商能否更改或停用你的设备。',
        items: [
          '**云端：** 设置简单，但数据离开你家，服务停止时功能可能终止。',
          '**本地：** 设置更多，但私密、可离线、不依赖厂商云端——参见[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide)。',
          '**为何新手应当在意：** 这一选择日后难以逆转，因此值得尽早决定。',
        ],
      },
      ecosystems: {
        id: 'ecosystems',
        title: '主要生态系统',
        content:
          '**四大生态系统是 Amazon Alexa、Google Home、Apple Home 和 Home Assistant——它们最大的差异在于隐私和本地控制。** Home Assistant 以本地控制为核心；Alexa 和 Google 以云端为先。',
        items: [
          '**Amazon Alexa：** 设备支持最广，云端为先，语音主导。',
          '**Google Home：** 支持广泛、语音强大，云端为先。',
          '**Apple Home：** 更注重隐私，借助 home hub 提供一些本地控制。',
          '**Home Assistant：** 开源、本地为先，并把隐私作为明确目标——在[生态系统对比](/zh/smart-home/smart-home-ecosystems-compared)中比较。',
        ],
      },
      prosCons: {
        id: 'pros-cons',
        title: '智能家居的优点与缺点',
        content:
          '**智能家居主要带来便利和远程控制，代价是设置精力、费用以及新的隐私与安全问题。** 利弊如何取决于你选择的设备以及从哪里控制它们。',
        items: [
          '**优点（便利）：** 自动处理开灯、调温等重复事务。',
          '**优点（节能）：** 定时和人员感应可以减少不必要的供暖与照明，节省多少取决于住房和习惯。',
          '**优点（提醒与无障碍）：** 可收到门未关或漏水提醒，语音控制能帮助行动不便的人。',
          '**缺点（费用与精力）：** 设备、中枢和配置时间加起来并不少。',
          '**缺点（兼容性）：** 并非所有设备都支持所有生态系统。',
          '**缺点（隐私与依赖）：** 云端设备会把数据发送到厂商服务器，网络或服务不可用时可能失去功能。',
        ],
      },
      next: {
        id: 'next',
        title: '下一步去哪里',
        content:
          '**如果你看重隐私，走本地优先之路；如果只想要便利，云端生态是最快的起点。** 无论哪种，从一个房间开始。',
        items: [
          '新手并想要分步路径？参见[智能家居新手：从何处开始](/zh/smart-home/smart-home-for-beginners-where-to-start)。',
          '在意隐私？参见[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide)。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '智能家居需要中枢吗？', a: '不总是。Wi-Fi 设备和云端生态无需专用中枢即可工作，但 Zigbee、Z-Wave 等本地协议以及本地执行的自动化需要中枢。像 Home Assistant 这样的本地中枢还能让你的系统在离线时继续运行。' },
          { q: '智能家居安全吗？', a: '可以安全，但安全性取决于设备和配置。云端设备把数据暴露在厂商服务器上；本地配置把数据留在家中。请使用强密码、保持固件更新，并为摄像头等敏感区域优先选择支持本地的设备。' },
          { q: '新手该选云端还是本地？', a: '云端生态更易上手；本地配置需要更多投入，但提供隐私和离线可靠性。如果你看重隐私，从本地优先起步能避免日后更困难的迁移。' },
          { q: '开始智能家居最便宜的方式是什么？', a: '从一个房间和几件便宜的、支持本地的设备（几只智能灯泡或插座加一个传感器）以及一个中枢开始。逐步扩展可避免超支，并让你在确定生态之前先行学习。' },
          { q: 'Matter是什么？智能家居需要它吗？', a: 'Matter是一个共享的连接标准——由Amazon、Google、Apple、Samsung等厂商通过Connectivity Standards Alliance共同支持——让通过认证的设备可以在多个生态系统中使用，而不是被锁定在单一应用里。搭建智能家居并不需要Matter；Zigbee、Z-Wave和Wi-Fi设备单独使用也完全正常。在可选情况下选择通过Matter认证的设备，只是能降低日后更换生态系统时被卡住的风险。' },
          { q: '可以混用不同智能家居生态系统的设备吗？', a: '可以，但有限度。通过Matter认证的设备可以加入多个生态系统——例如一把Matter门锁可以同时兼容Apple Home和Google Home。不支持Matter的设备通常被锁定在自家厂商的应用或协议中，因此混用品牌时，最好先确认是否支持Matter，或选择像Home Assistant这样专为桥接多种协议设计的中枢。' },
          { q: '断网后智能家居还能用吗？', a: '这取决于控制方式是本地还是云端。使用Zigbee、Z-Wave、Thread或Home Assistant等本地中枢进行本地控制的设备，即使没有网络也能继续执行自动化。云端控制的设备在断网期间会失去远程访问和语音控制，但很多设备仍保留基本的手动操作（即使应用无法使用，灯的开关仍然能用）。' },
          { q: '什么是智能家居设备？', a: '指能连接网络、可远程控制或自动运行的产品。常见的有智能灯泡、插座、温控器、门锁、摄像头、音箱，以及人体移动和门窗传感器。' },
          { q: '什么是智能家居系统？', a: '指设备加上协调它们的软件：应用、语音助手，或带自动化规则的中枢。“智能住宅”和“家居自动化”通常指同一概念。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide) — 私密、无云端的路径',
          '[智能家居技术的历史](/zh/smart-home/history-of-smart-home-technology) — 我们如何走到今天',
          '[智能家居新手：从何处开始](/zh/smart-home/smart-home-for-beginners-where-to-start) — 你的第一步',
          '[智能家居生态系统对比](/zh/smart-home/smart-home-ecosystems-compared) — 选择一个平台',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '什么是智能家居？设备类别与中枢入门 2026新手指南',
      description: '智能家居是指通过应用或语音控制的联网设备集合，涵盖照明、温控、安防等五大类别。本篇2026新手指南详细解析中枢作用、云端对本地控制的关键区别以及四大主流生态系统。',
      url: 'https://www.promptquorum.com/zh/smart-home/what-is-a-smart-home',
      inLanguage: 'zh',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: '智能家居' }, { '@type': 'Thing', name: '家庭自动化' }],
      'proficiencyLevel': 'Beginner',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },
}
