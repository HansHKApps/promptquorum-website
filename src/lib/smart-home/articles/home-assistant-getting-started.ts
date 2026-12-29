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
    heroImage: '/images/home-assistant-getting-started-overview-hero-en.webp',
    title: 'Home Assistant: Complete Getting-Started Guide (2026)',
    seoTitle: 'Home Assistant 2026: Complete Local Smart Home Setup',
    intro:
      'Home Assistant is a local-first smart home hub: install it on a Raspberry Pi or mini PC, add integrations, and control local devices without a cloud. This getting-started guide covers why Home Assistant, the install options, first integrations, the dashboard, your first automation, and where to add local AI later.',
    metaDescription:
      'Home Assistant 2026 beginner tutorial: install on a Pi, mini PC, or Windows/macOS/Linux VM, add integrations, and build your first local automation.',
    twitterDescription:
      'Home Assistant getting-started guide: install on a Pi or mini PC, add integrations, build your first local automation. The local-first hub.',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    audience: 'People setting up their first Home Assistant hub',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'home assistant getting started',
      'home assistant setup',
      'home assistant install',
      'home assistant raspberry pi vs mini pc',
      'home assistant beginner guide',
    ],
    leadAnswerBlock:
      '**Home Assistant is free, open-source, local-first smart home software you install on a Raspberry Pi or mini PC — add integrations, build a dashboard, and control devices locally with no cloud.** Use Home Assistant OS (HAOS) on dedicated hardware for the easiest start.',
    quickAnswerTop: {
      en: {
        question: 'How do I get started with Home Assistant?',
        answer:
          'Install Home Assistant OS on a Raspberry Pi, a mini PC, or dedicated Home Assistant hardware, open the web interface, and add integrations for your devices. Build a dashboard, create a first automation, and add a Zigbee or Z-Wave coordinator for local devices. Local devices are controlled locally, with no cloud account required.',
        bullets: [
          'Install Home Assistant OS (HAOS) for the easiest setup',
          'Run it on a Raspberry Pi (basics) or mini PC (basics + local AI)',
          'Add integrations for your devices through the UI',
          'Add a Zigbee/Z-Wave coordinator for local protocols',
          'Build a dashboard and a first automation — all local',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Why Home Assistant', anchor: 'why-ha' },
      { label: 'Install Options', anchor: 'install' },
      { label: 'Windows, macOS & Linux', anchor: 'install-desktop' },
      { label: 'First Start', anchor: 'first-start' },
      { label: 'First Integrations', anchor: 'integrations' },
      { label: 'The Dashboard', anchor: 'dashboard' },
      { label: 'Your First Automation', anchor: 'automation' },
      { label: 'Adding AI Later', anchor: 'ai-later' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant is free, open-source, local-first hub software you install on a Pi or mini PC to control devices locally with no cloud.' },
      { type: 'plain-terms', content: 'Home Assistant is the software that runs your smart home on your own hardware instead of a company cloud. You install it on a small computer, connect your devices, and build dashboards and automations. It is the foundation of a private, local-first smart home.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Home Assistant is free, open-source, and local-first — the standard private smart home hub',
          'Install Home Assistant OS (HAOS) on dedicated hardware for the easiest start',
          'Raspberry Pi handles the basics; a mini PC is better if you also want local AI',
          'Add integrations through the UI; no coding needed for common devices',
          'Add a Zigbee or Z-Wave coordinator (USB stick) for local protocols',
          'Add a local LLM brain later, once devices and automations work',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: 'Why Home Assistant?',
        content:
          '**Home Assistant is the foundation of a local smart home because it runs on your own hardware, supports major local protocols such as Zigbee, Z-Wave, and Matter, and keeps automations working offline.**',
        items: [
          'Local-first: control and automations run without the cloud.',
          'Broad support: thousands of integrations across brands and protocols.',
          'Foundation for local AI — see [running your smart home on a local LLM](/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      install: {
        id: 'install',
        title: 'Which Install Option Should You Choose?',
        content:
          '**Use Home Assistant OS (HAOS) on dedicated hardware for the simplest setup, a container install if you already run a server, and choose a Raspberry Pi for basics or a mini PC if you want local AI.** HAOS includes apps (formerly add-ons), which you will likely want.',
        columns: ['Install method', 'Difficulty', 'Best for'],
        rows: [
          { 'Install method': 'HAOS on dedicated device', 'Difficulty': 'Easiest', 'Best for': 'Most users; full support for apps' },
          { 'Install method': 'HAOS on Raspberry Pi', 'Difficulty': 'Easy', 'Best for': 'Basics, low power' },
          { 'Install method': 'HAOS on mini PC', 'Difficulty': 'Easy', 'Best for': 'Basics + local AI' },
          { 'Install method': 'Container (Docker)', 'Difficulty': 'Moderate', 'Best for': 'Existing home servers/NAS' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Raspberry Pi vs mini PC for Home Assistant: a Pi handles dashboards, automations, and Zigbee/Z-Wave at low power; a mini PC adds headroom for a local LLM via Ollama, larger Whisper voice models, and Frigate camera detection on the same box.',
        items: [
          'For hardware sizing including a local LLM, see [best hardware for a local smart home](/smart-home/best-hardware-for-local-smart-home).',
          'Raspberry Pi: flash the card with Raspberry Pi Imager (Other specific-purpose OS → Home automation → Home Assistant). Use a microSD card of at least 32 GB (A2 recommended) and an Ethernet cable for the installation.',
          'Home Assistant Installer, a desktop app for Windows, macOS, and Linux that writes HAOS to an SD card or a mini PC drive, is in beta (1.0.0-beta.2, December 2, 2026). It erases the target drive; PromptQuorum has not tested it. [Installer releases](https://github.com/home-assistant/installer/releases).',
          'Security: run Home Assistant 2026.12.2 or later, released on December 10, 2026 to fix critical vulnerabilities. [Home Assistant blog](https://www.home-assistant.io/blog/).',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'Installing Home Assistant on Windows, macOS, or Linux',
        content:
          '**Windows and macOS can run Home Assistant only as Home Assistant OS inside a virtual machine; Linux can run HAOS or the Container install directly.** Home Assistant OS is a purpose-built operating system for home automation, and a desktop PC works for testing but is a poor 24/7 host.',
        items: [
          'Windows: create a UEFI virtual machine in VirtualBox, VMware Workstation, or Hyper-V with at least 2 GB RAM and 2 vCPUs, attach the HAOS disk image, and set the network to bridged. Hyper-V cannot pass USB Zigbee or Z-Wave sticks through to the VM.',
          'macOS: use a hypervisor such as VirtualBox (Apple silicon uses the ARM 64-bit option) with the same bridged-network setup.',
          'Linux: run HAOS in a VM (for example KVM) or use the Container install with Docker Compose. Container has no apps (formerly add-ons), so Thread and Z-Wave need separate setup.',
          'Once the VM boots, open homeassistant.local in any browser (if that fails, add port :8123 or use the IP address of the VM); because you control it through a browser, it works from any desktop operating system.',
          'For always-on use, choose a dedicated device — Home Assistant Green (recommended price $199 / €179, 4 GB RAM, 32 GB storage) or a Raspberry Pi 4 or 5 with at least 2 GB RAM — so the hub keeps running when your PC sleeps. See [the official installation guide](https://www.home-assistant.io/installation/).',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: 'First Start: How Do You Open Home Assistant at homeassistant.local?',
        content:
          '**Open homeassistant.local in a browser on the same network; if it does not load, try homeassistant.local:8123 or the IP address of the device.** A Container install is reached on port 8123 of the host.',
        items: [
          'The first start shows “Preparing Home Assistant” and can take 20 minutes or more, depending on hardware and internet connection.',
          'Select “Create my smart home” and set up the owner account. It lives on your own device, and the password cannot be recovered from inside Home Assistant, so store it safely.',
          'Set your home location, or restore an existing backup instead.',
          'If homeassistant.local does not resolve: check that your computer and Home Assistant are on the same network or VLAN, look up the IP address in your router, and reserve that address.',
          'For access away from home, use Home Assistant Link or a VPN such as Tailscale.',
        ],
      },
      integrations: {
        id: 'integrations',
        title: 'Adding Your First Integrations',
        content:
          '**Add integrations through Settings → Devices & Services; many devices are auto-discovered on your network.** For Zigbee or Z-Wave devices, add a coordinator first.',
        items: [
          'Auto-discovery finds many Wi-Fi and Matter devices automatically.',
          'Add a Zigbee coordinator (and the ZHA or Zigbee2MQTT integration) for Zigbee devices — see [smart home protocols explained](/smart-home/smart-home-protocols-explained).',
          'Expose only the entities you want, especially before connecting voice or AI.',
          'Since version 2026.11, Settings → Marketplace installs community integrations, dashboard cards, and themes (it replaces HACS). The Home Assistant project does not test or support these community projects.',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: 'The Dashboard',
        content:
          '**Home Assistant auto-generates a dashboard you can customise with cards for your devices.** Start with the default and refine it over time.',
        items: [
          'The default dashboard lists your devices and areas automatically.',
          'Add cards for the controls you use most.',
          'Create per-room views as your setup grows.',
          'To build your own: Settings → Dashboards → Add dashboard, then select the pencil icon, add a view (Sections layout), and add cards. Back up before editing YAML.',
          'AI and dashboards: the built-in AI tools can set up the Energy dashboard and explain automations, but the documentation does not describe building general dashboards. An AI model can draft card YAML that you paste into a manual card; check every entity ID. [Configuring with AI](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/).',
        ],
      },
      automation: {
        id: 'automation',
        title: 'Your First Automation',
        content:
          '**Create a simple automation in Settings → Automations using the visual editor — for example, turn on a light at sunset.** No coding is required for common rules.',
        numberedItems: [
          'Open Settings → Automations & Scenes → Create Automation.',
          'Choose a trigger (time, sunset, or a sensor state).',
          'Choose an action (turn on a light, send a notification).',
          'Save and test it, then refine.',
          'For context-aware rules later, see [AI automations with a local LLM](/smart-home/ai-automations-local-llm).',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'The 4 steps to your first Home Assistant automation: create the automation, choose a trigger (time, sunset, or sensor state), choose an action (turn on a light or send a notification), then save and test — all in the visual editor with no coding required.',
      },
      aiLater: {
        id: 'ai-later',
        title: 'Adding AI Later',
        content:
          '**Once the basics work, add a local LLM as a conversation agent — but do that after your devices and automations are stable.** The linked guides below cover the Ollama setup.',
        items: [
          'Wire a local model via the [Ollama integration](/smart-home/home-assistant-ollama-integration).',
          'For Ollama setup and model choice, see [how to install Ollama](/local-llms/how-to-install-ollama) (cross-cluster).',
          'Add a local voice front-end with [the local voice assistant guide](/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Raspberry Pi or mini PC for Home Assistant?', a: 'A Raspberry Pi runs Home Assistant well for typical smart home use. Choose a mini PC if you also want to run a local LLM, larger Whisper models, or Frigate camera detection on the same box, since those need more compute.' },
          { q: 'Is Home Assistant free?', a: 'Yes. Home Assistant is free and open-source. You only pay for the hardware it runs on and any optional extras such as Home Assistant Link (formerly Home Assistant Cloud) for remote access: $6.50 per month or $65 per year with a 31-day trial (vendor price, December 2026). Core local control needs no subscription.' },
          { q: 'Do I need to code to use Home Assistant?', a: 'No. Common setups, dashboards, and automations are built through a graphical interface. YAML configuration is available for advanced automations but is optional for getting started.' },
          { q: 'Can Home Assistant run AI?', a: 'Yes. Home Assistant integrates with Ollama so a local model can act as a conversation agent, and it supports local voice with Whisper and Piper. Running these on a mini PC keeps everything local. See the Ollama integration guide for setup.' },
          { q: 'Can I install Home Assistant on Windows or macOS?', a: 'Yes, but only as Home Assistant OS inside a virtual machine (VirtualBox, VMware, or Hyper-V on Windows). Give the VM at least 2 GB RAM and 2 vCPUs, UEFI boot, and a bridged network. Linux can also run the Container install directly.' },
          { q: 'What is Home Assistant OS?', a: 'Home Assistant OS (HAOS) is a minimal operating system built only to run Home Assistant. It includes apps, backups, and one-click updates, and it is the installation type Home Assistant recommends for most users.' },
          { q: 'What is Home Assistant and how does it work?', a: 'Home Assistant is free, open-source software that runs on your own hardware. Integrations connect your devices, and you control and automate them from a dashboard in a browser or the Companion app. Automations run on the Home Assistant device itself, so local devices keep working without the internet.' },
          { q: 'Which hardware does Home Assistant support, and what are the minimum requirements?', a: 'Home Assistant Green, Raspberry Pi 4 or 5 (at least 2 GB RAM, microSD card of 32 GB or more), ODROID boards, generic x86-64 PCs, and virtual machines (at least 2 GB RAM and 2 vCPUs). The Container install needs Docker.' },
          { q: 'Why does homeassistant.local not open?', a: 'Try homeassistant.local:8123, then homeassistant, then the IP address from your router. The .local name often fails when the computer is on another network or VLAN, or when a second device uses the same name.' },
          { q: 'Can AI create a Home Assistant dashboard?', a: 'Partly. The built-in AI tools can set up the Energy dashboard, but the documentation does not describe creating general dashboards. An AI model can write card YAML for you to paste and check. PromptQuorum has not tested this.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[The Complete Guide to a Local Smart Home](/smart-home/local-smart-home-complete-guide) — the full local-first stack',
          '[Connect Ollama to Home Assistant](/smart-home/home-assistant-ollama-integration) — add a local AI agent',
          '[Best Hardware for a Local Smart Home](/smart-home/best-hardware-for-local-smart-home) — choose the right box',
          '[How to Install Ollama](/local-llms/how-to-install-ollama) — cross-cluster: run a local model',
          '[Best Balcony Solar Kits 2026](/balcony-solar/best-balcony-solar-kits-2026) — add solar monitoring to your Home Assistant setup',
          '[Home Assistant Energy Dashboard: Complete Setup Guide (2026)](/smart-home/home-assistant-energy-dashboard-guide) — track and visualize your home energy use',
          '[Home Assistant Green Successor 2027: Wait or Buy Now?](/smart-home/home-assistant-green-successor) — if you are still choosing a hub, check first whether a successor is coming',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-ar.webp',
    title: '⁨Home Assistant⁩: دليل البدء الشامل (⁨2026⁩)',
    seoTitle: '⁨Home Assistant 2026⁩: إعداد المنزل الذكي المحلي',
    intro:
      'Home Assistant هو مركز منزل ذكي محلي أولًا: ثبّته على Raspberry Pi أو mini PC، أضف التكاملات، وتحكم في الأجهزة المحلية بدون سحابة. يغطي هذا الدليل للمبتدئين سبب اختيار Home Assistant وخيارات التثبيت والتكاملات الأولى ولوحة التحكم وأول أتمتة وكيفية إضافة الذكاء الاصطناعي المحلي لاحقًا.',
    metaDescription:
      'دليل Home Assistant 2026 للمبتدئين: ثبّته على Pi أو mini PC أو جهاز افتراضي Windows/macOS/Linux، وأضف التكاملات، وابنِ أول أتمتة محلية.',
    twitterDescription:
      'دليل البدء مع Home Assistant: ثبّته على Pi أو mini PC، أضف التكاملات، وابنِ أول أتمتة محلية. المركز المحلي أولًا.',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'من يُعدّون أول مركز Home Assistant لهم',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'Home Assistant للمبتدئين',
      'إعداد Home Assistant',
      'تثبيت Home Assistant',
      'Home Assistant raspberry pi مقابل mini pc',
      'دليل مبتدئ Home Assistant',
    ],
    leadAnswerBlock:
      '**Home Assistant برنامج منزل ذكي مجاني ومفتوح المصدر ومحلي أولًا تُثبّته على Raspberry Pi أو mini PC — أضف التكاملات وابنِ لوحة تحكم وتحكم في الأجهزة محليًا بدون سحابة.** استخدم Home Assistant OS (HAOS) على جهاز مخصص للبدء الأسهل.',
    quickAnswerTop: {
      ar: {
        question: 'كيف أبدأ مع Home Assistant؟',
        answer:
          'ثبّت Home Assistant OS على Raspberry Pi أو mini PC أو جهاز Home Assistant مخصص، افتح واجهة الويب، وأضف تكاملات لأجهزتك. ابنِ لوحة تحكم وأنشئ أول أتمتة وأضف منسّق Zigbee أو Z-Wave للأجهزة المحلية. يتم التحكم في الأجهزة المحلية محليًا دون حاجة إلى حساب سحابي.',
        bullets: [
          'ثبّت Home Assistant OS (HAOS) للإعداد الأسهل',
          'شغّله على Raspberry Pi (أساسيات) أو mini PC (أساسيات + ذكاء اصطناعي محلي)',
          'أضف تكاملات لأجهزتك عبر واجهة المستخدم',
          'أضف منسّق Zigbee/Z-Wave للبروتوكولات المحلية',
          'ابنِ لوحة تحكم وأول أتمتة — كل ذلك محليًا',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'لماذا Home Assistant', anchor: 'why-ha' },
      { label: 'خيارات التثبيت', anchor: 'install' },
      { label: 'Windows وmacOS وLinux', anchor: 'install-desktop' },
      { label: 'التشغيل الأول', anchor: 'first-start' },
      { label: 'التكاملات الأولى', anchor: 'integrations' },
      { label: 'لوحة التحكم', anchor: 'dashboard' },
      { label: 'أول أتمتة', anchor: 'automation' },
      { label: 'إضافة الذكاء الاصطناعي لاحقًا', anchor: 'ai-later' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant برنامج مركز مجاني ومفتوح المصدر محلي أولًا تُثبّته على Pi أو mini PC للتحكم في الأجهزة محليًا بدون سحابة.' },
      { type: 'plain-terms', content: 'Home Assistant هو البرنامج الذي يشغّل منزلك الذكي على جهازك الخاص بدلًا من سحابة شركة. تُثبّته على حاسوب صغير وتوصّل أجهزتك وتبني لوحات تحكم وأتمتة. إنه أساس منزل ذكي خاص ومحلي.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'Home Assistant مجاني ومفتوح المصدر ومحلي أولًا — المركز الخاص المعياري للمنزل الذكي',
          'ثبّت Home Assistant OS (HAOS) على جهاز مخصص للبدء الأسهل',
          'Raspberry Pi يتعامل مع الأساسيات؛ mini PC أفضل إذا أردت أيضًا ذكاءً اصطناعيًا محليًا',
          'أضف التكاملات عبر واجهة المستخدم؛ لا حاجة للبرمجة للأجهزة الشائعة',
          'أضف منسّق Zigbee أو Z-Wave (عصا USB) للبروتوكولات المحلية',
          'أضف دماغ نموذج LLM محلي لاحقًا بعد أن تعمل الأجهزة والأتمتة',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: 'لماذا Home Assistant؟',
        content:
          '**Home Assistant هو أساس المنزل الذكي المحلي لأنه يعمل على جهازك الخاص ويدعم البروتوكولات المحلية الرئيسية مثل Zigbee وZ-Wave وMatter ويُبقي الأتمتة تعمل دون إنترنت.**',
        items: [
          'محلي أولًا: التحكم والأتمتة تعمل بدون السحابة.',
          'دعم واسع: آلاف التكاملات عبر الماركات والبروتوكولات.',
          'أساس للذكاء الاصطناعي المحلي — راجع [تشغيل منزلك الذكي على نموذج LLM محلي](/ar/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      install: {
        id: 'install',
        title: 'أي خيار تثبيت تختار؟',
        content:
          '**استخدم Home Assistant OS (HAOS) على جهاز مخصص للإعداد الأبسط، وتثبيت حاوية إذا كنت تشغّل بالفعل خادمًا، واختر Raspberry Pi للأساسيات أو mini PC إذا أردت الذكاء الاصطناعي المحلي.** يتضمن HAOS التطبيقات (الإضافات سابقًا) التي ستحتاجها غالبًا.',
        columns: ['طريقة التثبيت', 'الصعوبة', 'الأفضل لـ'],
        rows: [
          { 'طريقة التثبيت': 'HAOS على جهاز مخصص', 'الصعوبة': 'الأسهل', 'الأفضل لـ': 'معظم المستخدمين؛ دعم كامل للتطبيقات' },
          { 'طريقة التثبيت': 'HAOS على Raspberry Pi', 'الصعوبة': 'سهل', 'الأفضل لـ': 'الأساسيات، منخفض الطاقة' },
          { 'طريقة التثبيت': 'HAOS على mini PC', 'الصعوبة': 'سهل', 'الأفضل لـ': 'الأساسيات + ذكاء اصطناعي محلي' },
          { 'طريقة التثبيت': 'حاوية (Docker)', 'الصعوبة': 'متوسط', 'الأفضل لـ': 'الخوادم المنزلية/NAS الموجودة' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Raspberry Pi مقابل mini PC لـ Home Assistant: يتولى الـ Pi لوحات التحكم والأتمتة وZigbee/Z-Wave بطاقة منخفضة؛ يضيف mini PC القدرة على تشغيل نموذج LLM محلي عبر Ollama، ونماذج Whisper صوتية أكبر، وكشف كاميرا Frigate على نفس الجهاز.',
        items: [
          'لتحديد حجم الأجهزة بما في ذلك نموذج LLM محلي، راجع [أفضل أجهزة المنزل الذكي المحلي](/ar/smart-home/best-hardware-for-local-smart-home).',
          'Raspberry Pi: اكتب البطاقة باستخدام Raspberry Pi Imager (Other specific-purpose OS → Home automation → Home Assistant). استخدم بطاقة microSD بسعة 32 GB على الأقل (يُفضّل A2) وكابل Ethernet أثناء التثبيت.',
          'تطبيق Home Assistant Installer لسطح المكتب على Windows وmacOS وLinux يكتب HAOS على بطاقة SD أو قرص mini PC، وهو في المرحلة التجريبية (1.0.0-beta.2، 2 ديسمبر 2026). يمسح القرص الهدف، ولم يختبره PromptQuorum. [إصدارات أداة التثبيت](https://github.com/home-assistant/installer/releases).',
          'الأمان: استخدم Home Assistant 2026.12.2 أو أحدث، الصادر في 10 ديسمبر 2026 لإصلاح ثغرات خطيرة. [مدونة Home Assistant](https://www.home-assistant.io/blog/).',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'تثبيت Home Assistant على Windows أو macOS أو Linux',
        content:
          '**على Windows وmacOS يعمل Home Assistant فقط بصيغة Home Assistant OS داخل جهاز افتراضي، بينما يستطيع Linux تشغيل HAOS أو تثبيت Container مباشرة.** Home Assistant OS نظام تشغيل مصمم خصيصًا لأتمتة المنزل، والحاسوب المكتبي مناسب للتجربة لكنه مضيف ضعيف للتشغيل المستمر على مدار الساعة.',
        items: [
          'Windows: أنشئ جهازًا افتراضيًا بنظام UEFI في VirtualBox أو VMware Workstation أو Hyper-V بذاكرة لا تقل عن 2 GB ومعالجين افتراضيين، وأرفق صورة قرص HAOS واضبط الشبكة على وضع الجسر (Bridged). لا يستطيع Hyper-V تمرير محوّلات USB الخاصة بـ Zigbee أو Z-Wave إلى الجهاز الافتراضي.',
          'macOS: استخدم مدير أجهزة افتراضية مثل VirtualBox (يستخدم Apple silicon خيار ARM بنظام 64 بت) مع إعداد شبكة الجسر نفسه.',
          'Linux: شغّل HAOS في جهاز افتراضي (مثل KVM) أو استخدم تثبيت Container مع Docker Compose. لا يتضمن Container التطبيقات (الإضافات سابقًا)، لذا يحتاج Thread وZ-Wave إلى إعداد منفصل.',
          'بعد إقلاع الجهاز الافتراضي، افتح homeassistant.local في أي متصفح (وإن تعذّر ذلك فأضف المنفذ :8123 أو استخدم عنوان IP للجهاز الافتراضي)؛ ولأن التحكم يتم عبر المتصفح فهو يعمل على أي نظام تشغيل مكتبي.',
          'للتشغيل المستمر اختر جهازًا مخصصًا — Home Assistant Green (السعر الموصى به 199 دولارًا وقد تختلف الأسعار المحلية حسب السوق، ذاكرة 4 GB وتخزين 32 GB) أو Raspberry Pi 4 أو 5 بذاكرة لا تقل عن 2 GB — ليستمر المركز في العمل عندما يدخل حاسوبك في وضع السكون. راجع [دليل التثبيت الرسمي](https://www.home-assistant.io/installation/).',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: 'التشغيل الأول: كيف تفتح Home Assistant على homeassistant.local؟',
        content:
          '**افتح homeassistant.local في متصفح على الشبكة نفسها؛ وإن لم تُحمَّل الصفحة فجرّب homeassistant.local:8123 أو عنوان IP للجهاز.** تثبيت Container يُفتح على المنفذ 8123 للمضيف.',
        items: [
          'يعرض التشغيل الأول عبارة «Preparing Home Assistant» وقد يستغرق 20 دقيقة أو أكثر حسب العتاد والاتصال.',
          'اختر «إنشاء منزلي الذكي» وأنشئ حساب المالك. الحساب محفوظ على جهازك، ولا يمكن استرجاع كلمة المرور من داخل Home Assistant، فاحفظها جيدًا.',
          'حدّد موقع منزلك، أو استعد نسخة احتياطية موجودة.',
          'إذا لم يعمل homeassistant.local: تأكد أن الحاسوب وHome Assistant على الشبكة أو VLAN نفسها، وابحث عن عنوان IP في الموجّه واحجزه.',
          'للوصول من خارج المنزل استخدم Home Assistant Link أو VPN مثل Tailscale.',
        ],
      },
      integrations: {
        id: 'integrations',
        title: 'إضافة أول تكاملاتك',
        content:
          '**أضف التكاملات عبر الإعدادات ← الأجهزة والخدمات؛ يتم اكتشاف كثير من الأجهزة تلقائيًا على شبكتك.** لأجهزة Zigbee أو Z-Wave، أضف منسّقًا أولًا.',
        items: [
          'الاكتشاف التلقائي يعثر على كثير من أجهزة Wi-Fi وMatter تلقائيًا.',
          'أضف منسّق Zigbee (وتكامل ZHA أو Zigbee2MQTT) لأجهزة Zigbee — راجع [بروتوكولات المنزل الذكي شرح](/ar/smart-home/smart-home-protocols-explained).',
          'اعرض فقط الكيانات التي تريدها، خاصةً قبل توصيل الصوت أو الذكاء الاصطناعي.',
          'منذ الإصدار 2026.11 يتيح الإعدادات → Marketplace تثبيت تكاملات المجتمع وبطاقات لوحات التحكم والسمات (بديلًا عن HACS). لا يختبر مشروع Home Assistant هذه المشاريع ولا يدعمها.',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: 'لوحة التحكم',
        content:
          '**ينشئ Home Assistant تلقائيًا لوحة تحكم يمكنك تخصيصها ببطاقات لأجهزتك.** ابدأ بالافتراضي وحسّنه تدريجيًا.',
        items: [
          'لوحة التحكم الافتراضية تُدرج أجهزتك ومناطقك تلقائيًا.',
          'أضف بطاقات للعناصر التحكمية الأكثر استخدامًا.',
          'أنشئ طرق عرض لكل غرفة مع نمو إعدادك.',
          'لإنشاء لوحتك: الإعدادات → لوحات التحكم → إضافة لوحة، ثم أيقونة القلم، وأضف عرضًا (تخطيط Sections) وبطاقات. خذ نسخة احتياطية قبل تعديل YAML.',
          'الذكاء الاصطناعي ولوحات التحكم: تستطيع أدوات الذكاء الاصطناعي المدمجة إعداد لوحة الطاقة وشرح الأتمتة، لكن التوثيق لا يصف إنشاء لوحات عامة. يمكن لنموذج ذكاء اصطناعي صياغة YAML لبطاقة تلصقها في بطاقة يدوية، مع التحقق من كل معرّف كيان. [الإعداد بالذكاء الاصطناعي](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/).',
        ],
      },
      automation: {
        id: 'automation',
        title: 'أول أتمتة',
        content:
          '**أنشئ أتمتة بسيطة في الإعدادات ← الأتمتة باستخدام المحرر المرئي — مثلًا، تشغيل ضوء عند الغروب.** لا يلزم برمجة للقواعد الشائعة.',
        numberedItems: [
          'افتح الإعدادات ← الأتمتة والمشاهد ← إنشاء أتمتة.',
          'اختر محفّزًا (وقت أو غروب أو حالة مستشعر).',
          'اختر إجراءً (تشغيل ضوء أو إرسال إشعار).',
          'احفظها واختبرها، ثم حسّنها.',
          'لقواعد واعية بالسياق لاحقًا، راجع [أتمتة الذكاء الاصطناعي بنموذج LLM محلي](/ar/smart-home/ai-automations-local-llm).',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'الخطوات الأربع لأول أتمتة في Home Assistant: إنشاء الأتمتة، اختيار محفّز (وقت أو غروب أو حالة مستشعر)، اختيار إجراء (تشغيل ضوء أو إرسال إشعار)، ثم الحفظ والاختبار — كل ذلك في المحرر المرئي دون الحاجة إلى برمجة.',
      },
      aiLater: {
        id: 'ai-later',
        title: 'إضافة الذكاء الاصطناعي لاحقًا',
        content:
          '**بمجرد عمل الأساسيات، أضف نموذج LLM محلي كعامل محادثة — لكن افعل ذلك بعد استقرار أجهزتك وأتمتتك.** تشرح الأدلة المرتبطة أدناه إعداد Ollama.',
        items: [
          'اربط نموذجًا محليًا عبر [تكامل Ollama](/ar/smart-home/home-assistant-ollama-integration).',
          'لإعداد Ollama واختيار النموذج، راجع [كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) (متعدد العناقيد).',
          'أضف واجهة صوتية محلية مع [دليل مساعد الصوت المحلي](/ar/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          { q: 'Raspberry Pi أم mini PC لـ Home Assistant؟', a: 'Raspberry Pi يشغّل Home Assistant بشكل جيد للاستخدام المنزلي الذكي الاعتيادي. اختر mini PC إذا أردت أيضًا تشغيل نموذج LLM محلي أو نماذج Whisper أكبر أو كشف كاميرا Frigate على نفس الصندوق، إذ تحتاج تلك إلى قدرة حسابية أكبر.' },
          { q: 'هل Home Assistant مجاني؟', a: 'نعم. Home Assistant مجاني ومفتوح المصدر. تدفع فقط للجهاز الذي يعمل عليه وأي إضافات اختيارية مثل Home Assistant Link (المعروف سابقًا باسم Home Assistant Cloud) للوصول عن بُعد: 6.50 دولارات شهريًا أو 65 دولارًا سنويًا مع تجربة 31 يومًا (السعر من موقع المزوّد، ديسمبر 2026). التحكم المحلي الأساسي لا يحتاج اشتراكًا.' },
          { q: 'هل أحتاج إلى البرمجة لاستخدام Home Assistant؟', a: 'لا. الإعدادات الشائعة ولوحات التحكم والأتمتة تُبنى عبر واجهة رسومية. تكوين YAML متاح للأتمتة المتقدمة لكنه اختياري للبداية.' },
          { q: 'هل يمكن لـ Home Assistant تشغيل الذكاء الاصطناعي؟', a: 'نعم. Home Assistant يتكامل مع Ollama ليتصرف نموذج محلي كعامل محادثة، ويدعم الصوت المحلي مع Whisper وPiper. تشغيل هذه على mini PC يبقي كل شيء محليًا. راجع دليل تكامل Ollama للإعداد.' },
          { q: 'هل يمكنني تثبيت Home Assistant على Windows أو macOS؟', a: 'نعم، لكن فقط بصيغة Home Assistant OS داخل جهاز افتراضي (VirtualBox أو VMware أو Hyper-V على Windows). امنح الجهاز الافتراضي ذاكرة لا تقل عن 2 GB ومعالجين افتراضيين وإقلاع UEFI وشبكة جسر. ويستطيع Linux أيضًا تشغيل تثبيت Container مباشرة.' },
          { q: 'ما هو Home Assistant OS؟', a: 'Home Assistant OS (HAOS) نظام تشغيل مصغّر مصمم فقط لتشغيل Home Assistant. يتضمن التطبيقات والنسخ الاحتياطية والتحديثات بنقرة واحدة، وهو نوع التثبيت الذي يوصي به Home Assistant لمعظم المستخدمين.' },
          { q: 'ما هو Home Assistant وكيف يعمل؟', a: 'Home Assistant برنامج مجاني ومفتوح المصدر يعمل على جهازك الخاص. تربط التكاملات أجهزتك، وتتحكم فيها وتؤتمتها من لوحة تحكم في المتصفح أو تطبيق Companion. تعمل الأتمتة على جهاز Home Assistant نفسه، لذا تستمر الأجهزة المحلية في العمل دون إنترنت.' },
          { q: 'ما العتاد الذي يدعمه Home Assistant وما الحد الأدنى للمتطلبات؟', a: 'Home Assistant Green وRaspberry Pi 4 أو 5 (ذاكرة 2 GB على الأقل وبطاقة microSD بسعة 32 GB أو أكثر) ولوحات ODROID وحواسيب x86-64 العامة والأجهزة الافتراضية (2 GB من الذاكرة ومعالجان افتراضيان على الأقل). تثبيت Container يحتاج Docker.' },
          { q: 'لماذا لا يفتح homeassistant.local؟', a: 'جرّب homeassistant.local:8123 ثم homeassistant ثم عنوان IP الظاهر في الموجّه. كثيرًا ما يفشل اسم .local إذا كان الحاسوب على شبكة أو VLAN أخرى، أو إذا استخدم جهاز ثانٍ الاسم نفسه.' },
          { q: 'هل يستطيع الذكاء الاصطناعي إنشاء لوحة تحكم في Home Assistant؟', a: 'جزئيًا. تستطيع الأدوات المدمجة إعداد لوحة الطاقة، لكن التوثيق لا يصف إنشاء لوحات عامة. يمكن لنموذج ذكاء اصطناعي كتابة YAML للبطاقات لتلصقه وتتحقق منه. لم يختبر PromptQuorum ذلك.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[الدليل الشامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide) — المجموعة الكاملة المحلية أولًا',
          '[ربط Ollama بـ Home Assistant](/ar/smart-home/home-assistant-ollama-integration) — إضافة عامل ذكاء اصطناعي محلي',
          '[أفضل أجهزة المنزل الذكي المحلي](/ar/smart-home/best-hardware-for-local-smart-home) — اختيار الصندوق المناسب',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) — متعدد العناقيد: تشغيل نموذج محلي',
          '[أفضل أطقم الطاقة الشمسية للشرفة 2026](/ar/balcony-solar/best-balcony-solar-kits-2026) — أضف مراقبة الطاقة الشمسية إلى إعداد Home Assistant الخاص بك',
          '[لوحة Energy في Home Assistant: دليل الإعداد الكامل (⁨2026⁩)](/ar/smart-home/home-assistant-energy-dashboard-guide) — تتبّع استهلاك الطاقة المنزلي ومراقبته بصريًا',
          '[خليفة Home Assistant Green في 2027: هل تنتظر أم تشتري الآن؟](/ar/smart-home/home-assistant-green-successor) — إذا كنت لا تزال تختار المحور، فتحقق أولاً هل سيصدر خليفة',
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-de.webp',
    title: 'Home Assistant: Vollständiger Einsteiger-Leitfaden (2026)',
    seoTitle: 'Home Assistant 2026: Lokales Smart Home einrichten',
    intro:
      'Home Assistant ist ein Local-First-Smart-Home-Hub: Installieren Sie ihn auf einem Raspberry Pi oder Mini-PC, fügen Sie Integrationen hinzu und steuern Sie lokale Geräte ohne Cloud. Dieser Einsteiger-Leitfaden behandelt Warum Home Assistant, die Installationsoptionen, erste Integrationen, das Dashboard, Ihre erste Automatisierung und wo Sie später lokale KI hinzufügen.',
    metaDescription:
      'Home-Assistant-Tutorial 2026 für Einsteiger: auf Pi, Mini-PC oder Windows/macOS/Linux-VM installieren, Integrationen und erste lokale Automatisierung.',
    twitterDescription:
      'Home Assistant Einsteiger-Leitfaden: auf einem Pi oder Mini-PC installieren, Integrationen hinzufügen, Ihre erste lokale Automatisierung bauen. Der Local-First-Hub.',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Menschen, die ihren ersten Home-Assistant-Hub einrichten',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'home assistant erste schritte',
      'home assistant einrichten',
      'home assistant installieren',
      'home assistant raspberry pi vs mini-pc',
      'home assistant einsteiger leitfaden',
    ],
    leadAnswerBlock:
      '**Home Assistant ist kostenlose, quelloffene, Local-First-Smart-Home-Software, die Sie auf einem Raspberry Pi oder Mini-PC installieren – fügen Sie Integrationen hinzu, bauen Sie ein Dashboard und steuern Sie Geräte lokal ohne Cloud.** Nutzen Sie Home Assistant OS (HAOS) auf dedizierter Hardware für den einfachsten Start.',
    quickAnswerTop: {
      de: {
        question: 'Wie fange ich mit Home Assistant an?',
        answer:
          'Installieren Sie Home Assistant OS auf einem Raspberry Pi, einem Mini-PC oder dedizierter Home-Assistant-Hardware, öffnen Sie die Weboberfläche und fügen Sie Integrationen für Ihre Geräte hinzu. Bauen Sie ein Dashboard, erstellen Sie eine erste Automatisierung und fügen Sie für lokale Geräte einen Zigbee- oder Z-Wave-Koordinator hinzu. Lokale Geräte werden lokal gesteuert, ein Cloud-Konto ist nicht erforderlich.',
        bullets: [
          'Home Assistant OS (HAOS) für die einfachste Einrichtung installieren',
          'Auf einem Raspberry Pi (Grundlagen) oder Mini-PC (Grundlagen + lokale KI) betreiben',
          'Integrationen für Ihre Geräte über die Oberfläche hinzufügen',
          'Einen Zigbee/Z-Wave-Koordinator für lokale Protokolle hinzufügen',
          'Ein Dashboard und eine erste Automatisierung bauen – alles lokal',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Warum Home Assistant', anchor: 'why-ha' },
      { label: 'Installationsoptionen', anchor: 'install' },
      { label: 'Windows, macOS & Linux', anchor: 'install-desktop' },
      { label: 'Erster Start', anchor: 'first-start' },
      { label: 'Erste Integrationen', anchor: 'integrations' },
      { label: 'Das Dashboard', anchor: 'dashboard' },
      { label: 'Ihre erste Automatisierung', anchor: 'automation' },
      { label: 'KI später hinzufügen', anchor: 'ai-later' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant ist kostenlose, quelloffene Local-First-Hub-Software, die Sie auf einem Pi oder Mini-PC installieren, um Geräte lokal ohne Cloud zu steuern.' },
      { type: 'plain-terms', content: 'Home Assistant ist die Software, die Ihr Smart Home auf Ihrer eigenen Hardware statt in einer Firmen-Cloud betreibt. Sie installieren sie auf einem kleinen Computer, verbinden Ihre Geräte und bauen Dashboards und Automatisierungen. Sie ist die Grundlage eines privaten, lokalen Smart Homes.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Home Assistant ist kostenlos, quelloffen und Local-First – der Standard für private Smart-Home-Hubs',
          'Home Assistant OS (HAOS) auf dedizierter Hardware für den einfachsten Start installieren',
          'Ein Raspberry Pi bewältigt die Grundlagen; ein Mini-PC ist besser, wenn Sie auch lokale KI wollen',
          'Integrationen über die Oberfläche hinzufügen; für übliche Geräte kein Programmieren nötig',
          'Einen Zigbee- oder Z-Wave-Koordinator (USB-Stick) für lokale Protokolle hinzufügen',
          'Ein lokales LLM-Gehirn später hinzufügen, wenn Geräte und Automatisierungen laufen',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: 'Warum Home Assistant?',
        content:
          '**Home Assistant ist die Grundlage eines lokalen Smart Homes, weil es auf Ihrer eigenen Hardware läuft, wichtige lokale Protokolle wie Zigbee, Z-Wave und Matter unterstützt und Automatisierungen offline am Laufen hält.**',
        items: [
          'Local-First: Steuerung und Automatisierungen laufen ohne die Cloud.',
          'Breite Unterstützung: Tausende Integrationen über Marken und Protokolle hinweg.',
          'Grundlage für lokale KI – siehe [Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      install: {
        id: 'install',
        title: 'Welche Installationsoption sollten Sie wählen?',
        content:
          '**Nutzen Sie Home Assistant OS (HAOS) auf dedizierter Hardware für die einfachste Einrichtung, eine Container-Installation, wenn Sie bereits einen Server betreiben, und wählen Sie einen Raspberry Pi für die Grundlagen oder einen Mini-PC, wenn Sie lokale KI wollen.** HAOS enthält Apps (früher Add-ons), die Sie wahrscheinlich brauchen werden.',
        columns: ['Installationsmethode', 'Schwierigkeit', 'Am besten für'],
        rows: [
          { 'Installationsmethode': 'HAOS auf dediziertem Gerät', 'Schwierigkeit': 'Am einfachsten', 'Am besten für': 'Die meisten; volle App-Unterstützung' },
          { 'Installationsmethode': 'HAOS auf Raspberry Pi', 'Schwierigkeit': 'Einfach', 'Am besten für': 'Grundlagen, niedriger Stromverbrauch' },
          { 'Installationsmethode': 'HAOS auf Mini-PC', 'Schwierigkeit': 'Einfach', 'Am besten für': 'Grundlagen + lokale KI' },
          { 'Installationsmethode': 'Container (Docker)', 'Schwierigkeit': 'Mittel', 'Am besten für': 'Vorhandene Heimserver/NAS' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Raspberry Pi vs. Mini-PC für Home Assistant: Ein Pi bewältigt Dashboards, Automatisierungen und Zigbee/Z-Wave bei niedrigem Stromverbrauch; ein Mini-PC bietet zusätzlich Reserven für ein lokales LLM über Ollama, größere Whisper-Sprachmodelle und Frigate-Kameraerkennung auf demselben Gerät.',
        items: [
          'Für die Hardware-Dimensionierung inklusive eines lokalen LLM siehe [beste Hardware für ein lokales Smart Home](/de/smart-home/best-hardware-for-local-smart-home).',
          'Raspberry Pi: Beschreiben Sie die Karte mit dem Raspberry Pi Imager (Other specific-purpose OS → Home automation → Home Assistant). Nutzen Sie eine microSD-Karte mit mindestens 32 GB (A2 empfohlen) und für die Installation ein Ethernet-Kabel.',
          'Der Home Assistant Installer, eine Desktop-App für Windows, macOS und Linux, die HAOS auf eine SD-Karte oder das Laufwerk eines Mini-PCs schreibt, ist in der Beta (1.0.0-beta.2, 2. Dezember 2026). Er löscht das Ziellaufwerk; PromptQuorum hat ihn nicht getestet. [Installer-Releases](https://github.com/home-assistant/installer/releases).',
          'Sicherheit: Nutzen Sie Home Assistant 2026.12.2 oder neuer, veröffentlicht am 10. Dezember 2026 gegen kritische Sicherheitslücken. [Home-Assistant-Blog](https://www.home-assistant.io/blog/).',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'Home Assistant unter Windows, macOS oder Linux installieren',
        content:
          '**Unter Windows und macOS läuft Home Assistant nur als Home Assistant OS in einer virtuellen Maschine; Linux kann HAOS oder die Container-Installation direkt ausführen.** Home Assistant OS ist ein eigens für die Heimautomatisierung gebautes Betriebssystem; ein Desktop-PC eignet sich zum Testen, aber schlecht für den 24/7-Betrieb.',
        items: [
          'Windows: Erstellen Sie in VirtualBox, VMware Workstation oder Hyper-V eine UEFI-VM mit mindestens 2 GB RAM und 2 vCPUs, binden Sie das HAOS-Datenträgerabbild ein und stellen Sie das Netzwerk auf Bridge. Hyper-V kann USB-Zigbee- oder Z-Wave-Sticks nicht an die VM durchreichen.',
          'macOS: Nutzen Sie einen Hypervisor wie VirtualBox (Apple Silicon verwendet die ARM-64-Bit-Option) mit derselben Bridge-Netzwerk-Einrichtung.',
          'Linux: Betreiben Sie HAOS in einer VM (zum Beispiel KVM) oder nutzen Sie die Container-Installation mit Docker Compose. Container enthält keine Apps (früher Add-ons), daher brauchen Thread und Z-Wave eine separate Einrichtung.',
          'Sobald die VM gestartet ist, öffnen Sie homeassistant.local in einem beliebigen Browser (falls das scheitert, mit Port :8123 oder über die IP-Adresse der VM); da die Steuerung über den Browser läuft, funktioniert es mit jedem Desktop-Betriebssystem.',
          'Für den Dauerbetrieb wählen Sie ein dediziertes Gerät – Home Assistant Green (empfohlener Preis 179 €, 4 GB RAM, 32 GB Speicher) oder einen Raspberry Pi 4 oder 5 mit mindestens 2 GB RAM –, damit der Hub weiterläuft, wenn Ihr PC schläft. Siehe [die offizielle Installationsanleitung](https://www.home-assistant.io/installation/).',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: 'Erster Start: Wie öffnen Sie Home Assistant unter homeassistant.local?',
        content:
          '**Öffnen Sie homeassistant.local im Browser eines Geräts im selben Netzwerk; lädt die Seite nicht, versuchen Sie homeassistant.local:8123 oder die IP-Adresse des Geräts.** Eine Container-Installation erreichen Sie über Port 8123 des Hosts.',
        items: [
          'Beim ersten Start erscheint „Preparing Home Assistant“; je nach Hardware und Internetverbindung kann das 20 Minuten oder länger dauern.',
          'Wählen Sie „Mein Smart Home erstellen“ und legen Sie das Besitzerkonto an. Das Konto liegt auf Ihrem eigenen Gerät; das Passwort lässt sich in Home Assistant nicht wiederherstellen, bewahren Sie es also sicher auf.',
          'Legen Sie den Standort fest oder stellen Sie stattdessen ein vorhandenes Backup wieder her.',
          'Wird homeassistant.local nicht gefunden: Prüfen Sie, ob Computer und Home Assistant im selben Netzwerk oder VLAN sind, suchen Sie die IP-Adresse im Router und reservieren Sie sie.',
          'Für den Zugriff von unterwegs nutzen Sie Home Assistant Link oder ein VPN wie Tailscale.',
        ],
      },
      integrations: {
        id: 'integrations',
        title: 'Ihre ersten Integrationen hinzufügen',
        content:
          '**Fügen Sie Integrationen über Einstellungen → Geräte & Dienste hinzu; viele Geräte werden in Ihrem Netzwerk automatisch erkannt.** Für Zigbee- oder Z-Wave-Geräte fügen Sie zuerst einen Koordinator hinzu.',
        items: [
          'Die automatische Erkennung findet viele WLAN- und Matter-Geräte selbstständig.',
          'Fügen Sie einen Zigbee-Koordinator (und die ZHA- oder Zigbee2MQTT-Integration) für Zigbee-Geräte hinzu – siehe [Smart-Home-Protokolle erklärt](/de/smart-home/smart-home-protocols-explained).',
          'Geben Sie nur die Entitäten frei, die Sie wollen, besonders bevor Sie Sprache oder KI verbinden.',
          'Seit Version 2026.11 installiert Einstellungen → Marketplace Community-Integrationen, Dashboard-Karten und Themes (er ersetzt HACS). Das Home-Assistant-Projekt testet und unterstützt diese Community-Projekte nicht.',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: 'Das Dashboard',
        content:
          '**Home Assistant erzeugt automatisch ein Dashboard, das Sie mit Karten für Ihre Geräte anpassen können.** Beginnen Sie mit dem Standard und verfeinern Sie es mit der Zeit.',
        items: [
          'Das Standard-Dashboard listet Ihre Geräte und Bereiche automatisch auf.',
          'Fügen Sie Karten für die am häufigsten genutzten Steuerungen hinzu.',
          'Erstellen Sie raumweise Ansichten, während Ihr Setup wächst.',
          'Eigenes Dashboard erstellen: Einstellungen → Dashboards → Dashboard hinzufügen, dann auf das Stiftsymbol tippen, eine Ansicht (Sections-Layout) und Karten hinzufügen. Vor YAML-Änderungen ein Backup anlegen.',
          'Home Assistant Dashboard mit KI erstellen: Die eingebauten KI-Werkzeuge können das Energie-Dashboard einrichten und Automatisierungen erklären; allgemeine Dashboards beschreibt die Dokumentation dafür nicht. Ein KI-Modell kann Karten-YAML entwerfen, das Sie in eine manuelle Karte einfügen; prüfen Sie jede Entitäts-ID. [Konfigurieren mit KI](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/).',
        ],
      },
      automation: {
        id: 'automation',
        title: 'Ihre erste Automatisierung',
        content:
          '**Erstellen Sie eine einfache Automatisierung in Einstellungen → Automatisierungen mit dem visuellen Editor – etwa ein Licht bei Sonnenuntergang einschalten.** Für übliche Regeln ist kein Programmieren nötig.',
        numberedItems: [
          'Öffnen Sie Einstellungen → Automatisierungen & Szenen → Automatisierung erstellen.',
          'Wählen Sie einen Auslöser (Zeit, Sonnenuntergang oder einen Sensorzustand).',
          'Wählen Sie eine Aktion (ein Licht einschalten, eine Benachrichtigung senden).',
          'Speichern und testen Sie sie, dann verfeinern.',
          'Für kontextbewusste Regeln später siehe [KI-Automatisierungen mit einem lokalen LLM](/de/smart-home/ai-automations-local-llm).',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'Die 4 Schritte zu Ihrer ersten Home-Assistant-Automatisierung: Automatisierung erstellen, einen Auslöser wählen (Zeit, Sonnenuntergang oder Sensorzustand), eine Aktion wählen (Licht einschalten oder Benachrichtigung senden), dann speichern und testen – alles im visuellen Editor ohne Programmierung.',
      },
      aiLater: {
        id: 'ai-later',
        title: 'KI später hinzufügen',
        content:
          '**Sobald die Grundlagen funktionieren, fügen Sie ein lokales LLM als Konversations-Agent hinzu – aber tun Sie das, nachdem Ihre Geräte und Automatisierungen stabil sind.** Die unten verlinkten Anleitungen behandeln die Ollama-Einrichtung.',
        items: [
          'Verbinden Sie ein lokales Modell über die [Ollama-Anbindung](/de/smart-home/home-assistant-ollama-integration).',
          'Für Ollama-Installation und Modellwahl siehe [Ollama installieren](/de/local-llms/how-to-install-ollama) (clusterübergreifend).',
          'Fügen Sie ein lokales Sprach-Frontend mit [dem Leitfaden zum lokalen Sprachassistenten](/de/smart-home/local-voice-assistant-smart-home) hinzu.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Raspberry Pi oder Mini-PC für Home Assistant?', a: 'Ein Raspberry Pi betreibt Home Assistant für typische Smart-Home-Nutzung gut. Wählen Sie einen Mini-PC, wenn Sie auch ein lokales LLM, größere Whisper-Modelle oder Frigate-Kameraerkennung auf demselben Gerät betreiben wollen, da diese mehr Rechenleistung brauchen.' },
          { q: 'Ist Home Assistant kostenlos?', a: 'Ja. Home Assistant ist kostenlos und quelloffen. Sie zahlen nur für die Hardware, auf der es läuft, und optionale Extras wie Home Assistant Link (früher Home Assistant Cloud) für den Fernzugriff: 7,50 € pro Monat oder 75 € pro Jahr mit 31 Tagen Testphase (Preis laut Anbieterseite, Dezember 2026). Die lokale Kernsteuerung benötigt kein Abonnement.' },
          { q: 'Muss ich programmieren, um Home Assistant zu nutzen?', a: 'Nein. Übliche Setups, Dashboards und Automatisierungen werden über eine grafische Oberfläche gebaut. YAML-Konfiguration ist für fortgeschrittene Automatisierungen verfügbar, aber für den Start optional.' },
          { q: 'Kann Home Assistant KI ausführen?', a: 'Ja. Home Assistant lässt sich mit Ollama verbinden, sodass ein lokales Modell als Konversations-Agent dienen kann, und es unterstützt lokale Sprache mit Whisper und Piper. Diese auf einem Mini-PC zu betreiben hält alles lokal. Siehe den Leitfaden zur Ollama-Anbindung für die Einrichtung.' },
          { q: 'Kann ich Home Assistant unter Windows oder macOS installieren?', a: 'Ja, aber nur als Home Assistant OS in einer virtuellen Maschine (unter Windows VirtualBox, VMware oder Hyper-V). Geben Sie der VM mindestens 2 GB RAM und 2 vCPUs, UEFI-Start und ein Bridge-Netzwerk. Linux kann außerdem die Container-Installation direkt ausführen.' },
          { q: 'Was ist Home Assistant OS?', a: 'Home Assistant OS (HAOS) ist ein minimales Betriebssystem, das nur dafür gebaut wurde, Home Assistant auszuführen. Es enthält Apps, Backups und Updates per Klick und ist die Installationsart, die Home Assistant den meisten Nutzern empfiehlt.' },
          { q: 'Was ist Home Assistant und wie funktioniert es?', a: 'Home Assistant ist kostenlose, quelloffene Software, die auf Ihrer eigenen Hardware läuft. Integrationen verbinden Ihre Geräte, die Sie über ein Dashboard im Browser oder in der Companion-App steuern und automatisieren. Automatisierungen laufen auf dem Home-Assistant-Gerät selbst, lokale Geräte funktionieren also auch ohne Internet.' },
          { q: 'Welche Hardware unterstützt Home Assistant, und was sind die Mindestanforderungen?', a: 'Home Assistant Green, Raspberry Pi 4 oder 5 (mindestens 2 GB RAM, microSD-Karte ab 32 GB), ODROID-Boards, generische x86-64-PCs und virtuelle Maschinen (mindestens 2 GB RAM und 2 vCPUs). Die Container-Installation braucht Docker.' },
          { q: 'Warum lässt sich homeassistant.local nicht öffnen?', a: 'Versuchen Sie homeassistant.local:8123, dann homeassistant und dann die IP-Adresse aus Ihrem Router. Der .local-Name scheitert oft, wenn der Computer in einem anderen Netzwerk oder VLAN ist oder ein zweites Gerät denselben Namen nutzt.' },
          { q: 'Kann KI ein Home-Assistant-Dashboard erstellen?', a: 'Teilweise. Die eingebauten KI-Werkzeuge können das Energie-Dashboard einrichten, das Erstellen allgemeiner Dashboards beschreibt die Dokumentation jedoch nicht. Ein KI-Modell kann Karten-YAML schreiben, das Sie einfügen und prüfen. PromptQuorum hat das nicht getestet.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide) – der vollständige Local-First-Stack',
          '[Ollama mit Home Assistant verbinden](/de/smart-home/home-assistant-ollama-integration) – einen lokalen KI-Agenten hinzufügen',
          '[Beste Hardware für ein lokales Smart Home](/de/smart-home/best-hardware-for-local-smart-home) – das richtige Gerät wählen',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) – clusterübergreifend: ein lokales Modell betreiben',
          '[Beste Balkonkraftwerk-Sets 2026](/de/balcony-solar/best-balcony-solar-kits-2026) — Solar-Monitoring zu Ihrem Home Assistant hinzufügen',
          '[Home Assistant Energie-Dashboard: Komplette Einrichtungsanleitung (2026)](/de/smart-home/home-assistant-energy-dashboard-guide) – Ihren Energieverbrauch erfassen und visualisieren',
          '[Home Assistant Green Nachfolger 2027: Warten oder kaufen?](/de/smart-home/home-assistant-green-successor) – wenn Sie noch einen Hub auswählen, prüfen Sie zuerst, ob ein Nachfolger kommt',
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-es.webp',
    title: 'Home Assistant: Guía Completa para Empezar (2026)',
    seoTitle: 'Home Assistant 2026: Guía Completa para Empezar',
    intro:
      'Home Assistant es un hub de smart home local-first: instálalo en una Raspberry Pi o un mini PC, añade integraciones y controla los dispositivos locales sin nube. Esta guía para empezar cubre por qué Home Assistant, las opciones de instalación, las primeras integraciones, el panel, tu primera automatización y dónde añadir IA local más adelante.',
    metaDescription:
      'Tutorial de Home Assistant 2026 para principiantes: instálalo en Pi, mini PC o VM de Windows/macOS/Linux, suma integraciones y crea tu primera automatización.',
    twitterDescription:
      'Guía para empezar con Home Assistant: instala en una Pi o mini PC, añade integraciones, crea tu primera automatización local. El hub local-first.',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Personas que configuran su primer hub de Home Assistant',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'home assistant empezar',
      'home assistant configuración',
      'instalar home assistant',
      'home assistant raspberry pi vs mini pc',
      'home assistant guía principiantes',
    ],
    leadAnswerBlock:
      '**Home Assistant es software de smart home local-first, gratuito y de código abierto que instalas en una Raspberry Pi o un mini PC: añade integraciones, crea un panel y controla dispositivos localmente sin nube.** Usa Home Assistant OS (HAOS) en hardware dedicado para el arranque más fácil.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo empiezo con Home Assistant?',
        answer:
          'Instala Home Assistant OS en una Raspberry Pi, un mini PC o hardware dedicado de Home Assistant, abre la interfaz web y añade integraciones para tus dispositivos. Crea un panel, una primera automatización y añade un coordinador Zigbee o Z-Wave para dispositivos locales. Los dispositivos locales se controlan en local, sin necesidad de cuenta en la nube.',
        bullets: [
          'Instala Home Assistant OS (HAOS) para la configuración más fácil',
          'Ejecútalo en una Raspberry Pi (básico) o un mini PC (básico + IA local)',
          'Añade integraciones para tus dispositivos desde la interfaz',
          'Añade un coordinador Zigbee/Z-Wave para protocolos locales',
          'Crea un panel y una primera automatización, todo local',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Por qué Home Assistant', anchor: 'why-ha' },
      { label: 'Opciones de instalación', anchor: 'install' },
      { label: 'Windows, macOS y Linux', anchor: 'install-desktop' },
      { label: 'Primer arranque', anchor: 'first-start' },
      { label: 'Primeras integraciones', anchor: 'integrations' },
      { label: 'El panel', anchor: 'dashboard' },
      { label: 'Tu primera automatización', anchor: 'automation' },
      { label: 'Añadir IA después', anchor: 'ai-later' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant es software de hub local-first, gratuito y de código abierto, que instalas en una Pi o mini PC para controlar dispositivos localmente sin nube.' },
      { type: 'plain-terms', content: 'Home Assistant es el software que ejecuta tu smart home en tu propio hardware en lugar de en la nube de una empresa. Lo instalas en un ordenador pequeño, conectas tus dispositivos y creas paneles y automatizaciones. Es la base de un smart home privado y local.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Home Assistant es gratuito, de código abierto y local-first: el hub de smart home privado estándar',
          'Instala Home Assistant OS (HAOS) en hardware dedicado para el arranque más fácil',
          'Una Raspberry Pi cubre lo básico; un mini PC es mejor si también quieres IA local',
          'Añade integraciones desde la interfaz; no hace falta programar para dispositivos comunes',
          'Añade un coordinador Zigbee o Z-Wave (stick USB) para protocolos locales',
          'Añade un cerebro LLM local más adelante, cuando los dispositivos y automatizaciones funcionen',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: '¿Por qué Home Assistant?',
        content:
          '**Home Assistant es la base de un smart home local porque corre en tu propio hardware, admite los principales protocolos locales, como Zigbee, Z-Wave y Matter y mantiene las automatizaciones funcionando sin conexión.**',
        items: [
          'Local-first: el control y las automatizaciones corren sin la nube.',
          'Amplio soporte: miles de integraciones entre marcas y protocolos.',
          'Base para la IA local — consulta [ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      install: {
        id: 'install',
        title: '¿Qué opción de instalación deberías elegir?',
        content:
          '**Usa Home Assistant OS (HAOS) en hardware dedicado para la configuración más simple, una instalación en contenedor si ya ejecutas un servidor, y elige una Raspberry Pi para lo básico o un mini PC si quieres IA local.** HAOS incluye las apps (antes add-ons), que probablemente querrás.',
        columns: ['Método de instalación', 'Dificultad', 'Mejor para'],
        rows: [
          { 'Método de instalación': 'HAOS en dispositivo dedicado', 'Dificultad': 'La más fácil', 'Mejor para': 'La mayoría; soporte completo de apps' },
          { 'Método de instalación': 'HAOS en Raspberry Pi', 'Dificultad': 'Fácil', 'Mejor para': 'Lo básico, bajo consumo' },
          { 'Método de instalación': 'HAOS en mini PC', 'Dificultad': 'Fácil', 'Mejor para': 'Lo básico + IA local' },
          { 'Método de instalación': 'Contenedor (Docker)', 'Dificultad': 'Moderada', 'Mejor para': 'Servidores domésticos/NAS existentes' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Raspberry Pi frente a mini PC para Home Assistant: una Pi maneja paneles, automatizaciones y Zigbee/Z-Wave con bajo consumo; un mini PC añade margen para un LLM local vía Ollama, modelos de voz Whisper más grandes y detección de cámara Frigate en el mismo equipo.',
        items: [
          'Para el dimensionado de hardware incluyendo un LLM local, consulta [mejor hardware para un smart home local](/es/smart-home/best-hardware-for-local-smart-home).',
          'Raspberry Pi: graba la tarjeta con Raspberry Pi Imager (Other specific-purpose OS → Home automation → Home Assistant). Usa una microSD de al menos 32 GB (se recomienda A2) y un cable Ethernet para la instalación.',
          'Home Assistant Installer, una app de escritorio para Windows, macOS y Linux que graba HAOS en una tarjeta SD o en el disco de un mini PC, está en beta (1.0.0-beta.2, 2 de diciembre de 2026). Borra la unidad de destino; PromptQuorum no la ha probado. [Versiones del instalador](https://github.com/home-assistant/installer/releases).',
          'Seguridad: usa Home Assistant 2026.12.2 o posterior, publicado el 10 de diciembre de 2026 para corregir vulnerabilidades críticas. [Blog de Home Assistant](https://www.home-assistant.io/blog/).',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'Instalar Home Assistant en Windows, macOS o Linux',
        content:
          '**En Windows y macOS, Home Assistant solo se ejecuta como Home Assistant OS dentro de una máquina virtual; Linux puede ejecutar HAOS o la instalación Container directamente.** Home Assistant OS es un sistema operativo creado para la domótica; un PC de escritorio sirve para probar, pero es un mal anfitrión 24/7.',
        items: [
          'Windows: crea una máquina virtual UEFI en VirtualBox, VMware Workstation o Hyper-V con al menos 2 GB de RAM y 2 vCPU, adjunta la imagen de disco de HAOS y configura la red en modo puente. Hyper-V no puede pasar adaptadores USB Zigbee o Z-Wave a la VM.',
          'macOS: usa un hipervisor como VirtualBox (Apple silicon usa la opción ARM de 64 bits) con la misma configuración de red en modo puente.',
          'Linux: ejecuta HAOS en una VM (por ejemplo KVM) o usa la instalación Container con Docker Compose. Container no incluye apps (antes add-ons), así que Thread y Z-Wave requieren una configuración aparte.',
          'Cuando la VM arranque, abre homeassistant.local en cualquier navegador (si falla, añade el puerto :8123 o usa la IP de la VM); como se controla desde el navegador, funciona en cualquier sistema operativo de escritorio.',
          'Para uso continuo, elige un dispositivo dedicado — Home Assistant Green (precio recomendado 179 € en España; en Latinoamérica, 199 USD, y los precios locales pueden variar; 4 GB de RAM, 32 GB de almacenamiento) o una Raspberry Pi 4 o 5 con al menos 2 GB de RAM — para que el hub siga funcionando cuando tu PC se suspende. Consulta [la guía oficial de instalación](https://www.home-assistant.io/installation/).',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: 'Primeros pasos: ¿cómo abrir Home Assistant en homeassistant.local?',
        content:
          '**Abre homeassistant.local en un navegador de la misma red; si no carga, prueba homeassistant.local:8123 o la dirección IP del equipo.** Una instalación Container se abre en el puerto 8123 del host.',
        items: [
          'El primer arranque muestra «Preparing Home Assistant» y puede tardar 20 minutos o más, según el hardware y la conexión.',
          'Elige «Crear mi smart home» y crea la cuenta de propietario. La cuenta está en tu propio equipo y la contraseña no se puede recuperar desde Home Assistant, así que guárdala bien.',
          'Define la ubicación de tu casa o restaura una copia de seguridad existente.',
          'Si homeassistant.local no se resuelve: comprueba que el ordenador y Home Assistant están en la misma red o VLAN, busca la IP en el router y resérvala.',
          'Para acceder desde fuera de casa usa Home Assistant Link o una VPN como Tailscale.',
        ],
      },
      integrations: {
        id: 'integrations',
        title: 'Añadir tus primeras integraciones',
        content:
          '**Añade integraciones desde Ajustes → Dispositivos y servicios; muchos dispositivos se detectan automáticamente en tu red.** Para dispositivos Zigbee o Z-Wave, añade primero un coordinador.',
        items: [
          'La detección automática encuentra muchos dispositivos Wi-Fi y Matter por sí sola.',
          'Añade un coordinador Zigbee (y la integración ZHA o Zigbee2MQTT) para dispositivos Zigbee — consulta [protocolos del smart home explicados](/es/smart-home/smart-home-protocols-explained).',
          'Expón solo las entidades que quieras, sobre todo antes de conectar voz o IA.',
          'Desde la versión 2026.11, Ajustes → Marketplace instala integraciones, tarjetas de panel y temas de la comunidad (sustituye a HACS). El proyecto Home Assistant no prueba ni da soporte a estos proyectos.',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: 'El panel',
        content:
          '**Home Assistant genera automáticamente un panel que puedes personalizar con tarjetas para tus dispositivos.** Empieza con el predeterminado y refínalo con el tiempo.',
        items: [
          'El panel predeterminado lista tus dispositivos y áreas automáticamente.',
          'Añade tarjetas para los controles que más uses.',
          'Crea vistas por habitación a medida que crece tu configuración.',
          'Para crear el tuyo: Ajustes → Paneles → Añadir panel, pulsa el icono del lápiz, añade una vista (diseño Sections) y tarjetas. Haz una copia de seguridad antes de editar YAML.',
          'IA y paneles: las herramientas de IA integradas pueden configurar el panel de Energía y explicar automatizaciones, pero la documentación no describe la creación de paneles generales. Un modelo de IA puede redactar el YAML de una tarjeta para pegarlo en una tarjeta manual; revisa cada ID de entidad. [Configurar con IA](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/).',
        ],
      },
      automation: {
        id: 'automation',
        title: 'Tu primera automatización',
        content:
          '**Crea una automatización simple en Ajustes → Automatizaciones usando el editor visual, por ejemplo encender una luz al atardecer.** No hace falta programar para reglas comunes.',
        numberedItems: [
          'Abre Ajustes → Automatizaciones y escenas → Crear automatización.',
          'Elige un disparador (tiempo, atardecer o un estado de sensor).',
          'Elige una acción (encender una luz, enviar una notificación).',
          'Guárdala y pruébala, luego refínala.',
          'Para reglas contextuales más adelante, consulta [automatizaciones con IA con un LLM local](/es/smart-home/ai-automations-local-llm).',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'Los 4 pasos para tu primera automatización de Home Assistant: crear la automatización, elegir un disparador (hora, atardecer o estado de un sensor), elegir una acción (encender una luz o enviar una notificación), y luego guardar y probar — todo en el editor visual sin necesidad de programar.',
      },
      aiLater: {
        id: 'ai-later',
        title: 'Añadir IA después',
        content:
          '**Una vez que lo básico funcione, añade un LLM local como agente de conversación, pero hazlo después de que tus dispositivos y automatizaciones sean estables.** Las guías enlazadas abajo explican la configuración de Ollama.',
        items: [
          'Conecta un modelo local mediante la [integración de Ollama](/es/smart-home/home-assistant-ollama-integration).',
          'Para la instalación de Ollama y la elección de modelo, consulta [cómo instalar Ollama](/es/local-llms/how-to-install-ollama) (entre clústeres).',
          'Añade un frontend de voz local con [la guía del asistente de voz local](/es/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Raspberry Pi o mini PC para Home Assistant?', a: 'Una Raspberry Pi ejecuta bien Home Assistant para el uso típico de smart home. Elige un mini PC si también quieres ejecutar un LLM local, modelos Whisper más grandes o detección de cámaras con Frigate en el mismo equipo, ya que necesitan más cómputo.' },
          { q: '¿Home Assistant es gratuito?', a: 'Sí. Home Assistant es gratuito y de código abierto. Solo pagas por el hardware donde corre y extras opcionales como Home Assistant Link (antes Home Assistant Cloud) para el acceso remoto: 7,50 € al mes o 75 € al año (en dólares, 6,50 USD o 65 USD), con 31 días de prueba (precio según la web del proveedor, diciembre de 2026). El control local básico no necesita suscripción.' },
          { q: '¿Necesito programar para usar Home Assistant?', a: 'No. Las configuraciones, paneles y automatizaciones comunes se crean mediante una interfaz gráfica. La configuración YAML está disponible para automatizaciones avanzadas, pero es opcional para empezar.' },
          { q: '¿Puede Home Assistant ejecutar IA?', a: 'Sí. Home Assistant se integra con Ollama para que un modelo local actúe como agente de conversación, y admite voz local con Whisper y Piper. Ejecutar esto en un mini PC mantiene todo local. Consulta la guía de la integración de Ollama para configurarlo.' },
          { q: '¿Puedo instalar Home Assistant en Windows o macOS?', a: 'Sí, pero solo como Home Assistant OS dentro de una máquina virtual (VirtualBox, VMware o Hyper-V en Windows). Dale a la VM al menos 2 GB de RAM y 2 vCPU, arranque UEFI y red en modo puente. Linux también puede ejecutar directamente la instalación Container.' },
          { q: '¿Qué es Home Assistant OS?', a: 'Home Assistant OS (HAOS) es un sistema operativo mínimo creado solo para ejecutar Home Assistant. Incluye apps, copias de seguridad y actualizaciones con un clic, y es el tipo de instalación que Home Assistant recomienda a la mayoría de usuarios.' },
          { q: '¿Qué es Home Assistant y cómo funciona?', a: 'Home Assistant es software gratuito y de código abierto que se ejecuta en tu propio hardware. Las integraciones conectan tus dispositivos y los controlas y automatizas desde un panel en el navegador o en la app Companion. Las automatizaciones se ejecutan en el propio equipo, así que los dispositivos locales siguen funcionando sin internet.' },
          { q: '¿Qué hardware admite Home Assistant y cuáles son los requisitos mínimos?', a: 'Home Assistant Green, Raspberry Pi 4 o 5 (al menos 2 GB de RAM y microSD de 32 GB o más), placas ODROID, PC x86-64 genéricos y máquinas virtuales (mínimo 2 GB de RAM y 2 vCPU). La instalación Container necesita Docker.' },
          { q: '¿Por qué no se abre homeassistant.local?', a: 'Prueba homeassistant.local:8123, luego homeassistant y después la IP que indica tu router. El nombre .local suele fallar si el ordenador está en otra red o VLAN, o si otro equipo usa el mismo nombre.' },
          { q: '¿Puede la IA crear un panel de Home Assistant?', a: 'En parte. Las herramientas de IA integradas pueden configurar el panel de Energía, pero la documentación no describe la creación de paneles generales. Un modelo de IA puede escribir el YAML de tarjetas para que lo pegues y revises. PromptQuorum no lo ha probado.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[La guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide) — el stack local-first completo',
          '[Conectar Ollama a Home Assistant](/es/smart-home/home-assistant-ollama-integration) — añadir un agente de IA local',
          '[Mejor hardware para un smart home local](/es/smart-home/best-hardware-for-local-smart-home) — elige el equipo adecuado',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) — entre clústeres: ejecutar un modelo local',
          '[Mejores kits de solar de balcón 2026](/es/balcony-solar/best-balcony-solar-kits-2026) — añade monitoreo solar a tu configuración de Home Assistant',
          '[Panel de Energía de Home Assistant: guía completa de configuración (2026)](/es/smart-home/home-assistant-energy-dashboard-guide) — visualiza y controla el consumo energético de tu hogar',
          '[Sucesor de Home Assistant Green 2027: ¿esperar o comprar?](/es/smart-home/home-assistant-green-successor) — si todavía estás eligiendo un hub, comprueba primero si va a salir un sucesor',
        ],
      },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-ko.webp',
    title: 'Home Assistant: 완전한 시작 가이드 (2026)',
    seoTitle: 'Home Assistant 2026: 로컬 스마트 홈 완전 설정',
    intro:
      'Home Assistant는 로컬 우선 스마트 홈 허브입니다. Raspberry Pi나 미니 PC에 설치하고 통합을 추가하면 클라우드 없이 로컬 기기를 로컬에서 제어할 수 있습니다. 이 시작 가이드는 Home Assistant를 선택하는 이유, 설치 옵션, 첫 번째 통합, 대시보드, 첫 번째 자동화, 나중에 로컬 AI를 추가하는 방법을 다룹니다.',
    metaDescription:
      'Home Assistant 2026 입문 튜토리얼: Pi, 미니 PC, Windows/macOS/Linux VM에 설치하고 통합을 추가해 첫 로컬 자동화를 만드는 방법을 안내합니다.',
    twitterDescription:
      'Home Assistant 시작 가이드: Pi 또는 미니 PC에 설치하고, 통합을 추가하며, 첫 번째 로컬 자동화를 구축합니다. 로컬 우선 허브.',
    readTime: '10분 분량',
    educationalLevel: 'Intermediate',
    audience: '첫 번째 Home Assistant 허브를 설정하는 사람들',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'Home Assistant 시작하기',
      'Home Assistant 설정',
      'Home Assistant 설치',
      'Home Assistant raspberry pi vs mini pc',
      'Home Assistant 초보자 가이드',
    ],
    leadAnswerBlock:
      '**Home Assistant는 Raspberry Pi나 미니 PC에 설치하는 무료 오픈 소스 로컬 우선 스마트 홈 소프트웨어입니다 — 통합을 추가하고 대시보드를 구축하여 클라우드 없이 로컬로 기기를 제어합니다.** 가장 쉬운 시작을 위해 전용 하드웨어에 Home Assistant OS(HAOS)를 사용하십시오.',
    quickAnswerTop: {
      ko: {
        question: 'Home Assistant를 어떻게 시작합니까?',
        answer:
          'Raspberry Pi, 미니 PC, 또는 전용 Home Assistant 하드웨어에 Home Assistant OS를 설치하고 웹 인터페이스를 열어 기기용 통합을 추가합니다. 대시보드를 구축하고 첫 번째 자동화를 만들며 로컬 기기를 위한 Zigbee 또는 Z-Wave 코디네이터를 추가합니다. 로컬 기기는 클라우드 계정 없이 로컬에서 제어됩니다.',
        bullets: [
          '가장 쉬운 설정을 위해 Home Assistant OS(HAOS)를 설치하십시오',
          'Raspberry Pi(기본 기능) 또는 미니 PC(기본 기능 + 로컬 AI)에서 실행하십시오',
          'UI를 통해 기기용 통합을 추가하십시오',
          '로컬 프로토콜을 위한 Zigbee/Z-Wave 코디네이터를 추가하십시오',
          '대시보드와 첫 번째 자동화를 구축하십시오 — 모두 로컬',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Home Assistant를 선택하는 이유', anchor: 'why-ha' },
      { label: '설치 옵션', anchor: 'install' },
      { label: 'Windows, macOS, Linux', anchor: 'install-desktop' },
      { label: '첫 실행', anchor: 'first-start' },
      { label: '첫 번째 통합', anchor: 'integrations' },
      { label: '대시보드', anchor: 'dashboard' },
      { label: '첫 번째 자동화', anchor: 'automation' },
      { label: '나중에 AI 추가하기', anchor: 'ai-later' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant는 Pi 또는 미니 PC에 설치하여 클라우드 없이 로컬로 기기를 제어하는 무료 오픈 소스 로컬 우선 허브 소프트웨어입니다.' },
      { type: 'plain-terms', content: 'Home Assistant는 기업 클라우드 대신 자체 하드웨어에서 스마트 홈을 실행하는 소프트웨어입니다. 소형 컴퓨터에 설치하고 기기를 연결하여 대시보드와 자동화를 구축합니다. 이것이 사설 로컬 우선 스마트 홈의 기반입니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Home Assistant는 무료, 오픈 소스, 로컬 우선입니다 — 표준적인 사설 스마트 홈 허브입니다',
          '가장 쉬운 시작을 위해 전용 하드웨어에 Home Assistant OS(HAOS)를 설치하십시오',
          'Raspberry Pi는 기본 기능을 처리합니다. 로컬 AI도 원한다면 미니 PC가 더 적합합니다',
          'UI를 통해 통합을 추가하십시오. 일반적인 기기에는 코딩이 필요 없습니다',
          '로컬 프로토콜을 위해 Zigbee 또는 Z-Wave 코디네이터(USB 스틱)를 추가하십시오',
          '기기와 자동화가 작동한 뒤에 로컬 LLM 두뇌를 추가하십시오',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: 'Home Assistant를 선택하는 이유',
        content:
          '**Home Assistant는 자체 하드웨어에서 실행되고, Zigbee, Z-Wave, Matter 같은 주요 로컬 프로토콜을 지원하며, 오프라인에서도 자동화가 작동하기 때문에 로컬 스마트 홈의 기반입니다.**',
        items: [
          '로컬 우선: 제어와 자동화가 클라우드 없이 실행됩니다.',
          '광범위한 지원: 브랜드와 프로토콜에 걸쳐 수천 개의 통합.',
          '로컬 AI의 기반 — [로컬 LLM으로 스마트 홈 실행](/ko/smart-home/local-llm-smart-home-complete-guide)을 참조하십시오.',
        ],
      },
      install: {
        id: 'install',
        title: '어떤 설치 옵션을 선택해야 합니까?',
        content:
          '**가장 간단한 설정을 위해 전용 하드웨어에 Home Assistant OS(HAOS)를 사용하고, 이미 서버를 운영 중이라면 컨테이너 설치를, 기본 기능만 원한다면 Raspberry Pi를, 로컬 AI를 원한다면 미니 PC를 선택하십시오.** HAOS에는 대개 필요하게 되는 앱(이전 애드온)이 포함되어 있습니다.',
        columns: ['설치 방법', '난이도', '최적 용도'],
        rows: [
          { '설치 방법': '전용 기기에 HAOS', '난이도': '가장 쉬움', '최적 용도': '대부분의 사용자; 전체 앱 지원' },
          { '설치 방법': 'Raspberry Pi에 HAOS', '난이도': '쉬움', '최적 용도': '기본 기능, 저전력' },
          { '설치 방법': '미니 PC에 HAOS', '난이도': '쉬움', '최적 용도': '기본 기능 + 로컬 AI' },
          { '설치 방법': '컨테이너(Docker)', '난이도': '보통', '최적 용도': '기존 홈 서버/NAS' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Home Assistant용 Raspberry Pi와 미니 PC 비교: Pi는 저전력으로 대시보드, 자동화, Zigbee/Z-Wave를 처리하고, 미니 PC는 같은 기기에서 Ollama를 통한 로컬 LLM, 더 큰 Whisper 음성 모델, Frigate 카메라 감지까지 여유롭게 처리합니다.',
        items: [
          '로컬 LLM을 포함한 하드웨어 규모 산정은 [로컬 스마트 홈을 위한 최고의 하드웨어](/ko/smart-home/best-hardware-for-local-smart-home)를 참조하십시오.',
          'Raspberry Pi: Raspberry Pi Imager로 카드를 굽습니다(Other specific-purpose OS → Home automation → Home Assistant). 32 GB 이상의 microSD 카드(A2 권장)와 설치용 이더넷 케이블을 사용하십시오.',
          'HAOS를 SD 카드나 미니 PC 드라이브에 기록하는 Windows, macOS, Linux용 데스크톱 앱 Home Assistant Installer는 베타입니다(1.0.0-beta.2, 2026년 12월 2일). 대상 드라이브는 지워지며 PromptQuorum은 테스트하지 않았습니다. [설치 프로그램 릴리스](https://github.com/home-assistant/installer/releases).',
          '보안: 2026년 12월 10일에 치명적 취약점을 수정해 배포된 Home Assistant 2026.12.2 이상을 사용하십시오. [Home Assistant 블로그](https://www.home-assistant.io/blog/).',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'Windows, macOS, Linux에 Home Assistant 설치하기',
        content:
          '**Windows와 macOS에서는 Home Assistant가 가상 머신 안의 Home Assistant OS로만 실행되며, Linux에서는 HAOS 또는 Container 설치를 직접 실행할 수 있습니다.** Home Assistant OS는 홈 오토메이션 전용으로 만든 운영체제이며, 데스크톱 PC는 테스트에는 쓸 수 있지만 24시간 운영 호스트로는 적합하지 않습니다.',
        items: [
          'Windows: VirtualBox, VMware Workstation, Hyper-V에서 RAM 2 GB 이상, 2 vCPU 이상의 UEFI 가상 머신을 만들고 HAOS 디스크 이미지를 연결한 뒤 네트워크를 브리지로 설정합니다. Hyper-V는 USB Zigbee/Z-Wave 어댑터를 가상 머신에 전달할 수 없습니다.',
          'macOS: VirtualBox 같은 하이퍼바이저를 사용하고(Apple 실리콘은 ARM 64비트 옵션 선택) 같은 브리지 네트워크 설정을 합니다.',
          'Linux: VM(예: KVM)에서 HAOS를 실행하거나 Docker Compose로 Container 설치를 사용합니다. Container에는 앱(구 애드온)이 없으므로 Thread와 Z-Wave는 별도 설정이 필요합니다.',
          'VM이 부팅되면 아무 브라우저에서 homeassistant.local을 엽니다(열리지 않으면 :8123 포트를 붙이거나 VM의 IP 주소를 사용합니다). 브라우저로 제어하므로 어떤 데스크톱 운영체제에서도 사용할 수 있습니다.',
          '상시 운영에는 전용 기기를 선택하는 것이 좋습니다. Home Assistant Green(권장 가격 199달러, 지역별 가격은 다를 수 있음, RAM 4 GB, 저장공간 32 GB) 또는 RAM 2 GB 이상의 Raspberry Pi 4/5라면 PC가 절전 모드가 되어도 허브가 계속 동작합니다. [공식 설치 가이드](https://www.home-assistant.io/installation/)를 참고하십시오. 가격은 미국 달러 기준이며 한국에서의 가격은 다를 수 있습니다.',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: '홈 어시스턴트 구축 첫 실행: homeassistant.local에서 여는 방법',
        content:
          '**같은 네트워크의 브라우저에서 homeassistant.local을 여십시오. 열리지 않으면 homeassistant.local:8123 또는 기기의 IP 주소를 시도하십시오.** Container 설치는 호스트의 8123 포트로 접속합니다.',
        items: [
          '첫 실행에는 “Preparing Home Assistant”가 표시되며 하드웨어와 인터넷 속도에 따라 20분 이상 걸릴 수 있습니다.',
          '“내 스마트 홈 만들기”를 선택해 소유자 계정을 만드십시오. 계정은 자신의 기기에 저장되며 비밀번호는 Home Assistant 안에서 복구할 수 없으므로 잘 보관하십시오.',
          '집 위치를 설정하거나 기존 백업을 복원하십시오.',
          'homeassistant.local이 연결되지 않으면 컴퓨터와 Home Assistant가 같은 네트워크(VLAN)에 있는지 확인하고, 공유기에서 IP를 찾아 고정하십시오.',
          '외부에서 접속하려면 Home Assistant Link 또는 Tailscale 같은 VPN을 사용하십시오.',
        ],
      },
      integrations: {
        id: 'integrations',
        title: '첫 번째 통합 추가하기',
        content:
          '**설정 → 기기 및 서비스를 통해 통합을 추가하십시오. 많은 기기가 네트워크에서 자동으로 검색됩니다.** Zigbee 또는 Z-Wave 기기의 경우 먼저 코디네이터를 추가하십시오.',
        items: [
          '자동 검색으로 많은 Wi-Fi 및 Matter 기기가 자동으로 발견됩니다.',
          'Zigbee 기기를 위해 Zigbee 코디네이터(및 ZHA 또는 Zigbee2MQTT 통합)를 추가하십시오 — [스마트 홈 프로토콜 설명](/ko/smart-home/smart-home-protocols-explained)을 참조하십시오.',
          '특히 음성 또는 AI를 연결하기 전에 원하는 엔티티만 노출하십시오.',
          '2026.11 버전부터 설정 → Marketplace에서 커뮤니티 통합, 대시보드 카드, 테마를 설치할 수 있습니다(HACS를 대체). Home Assistant 프로젝트는 이 커뮤니티 프로젝트를 테스트하거나 지원하지 않습니다.',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: '대시보드',
        content:
          '**Home Assistant는 기기용 카드로 맞춤 설정할 수 있는 대시보드를 자동으로 생성합니다.** 기본값으로 시작하여 시간이 지나면서 개선하십시오.',
        items: [
          '기본 대시보드는 기기와 영역을 자동으로 나열합니다.',
          '가장 많이 사용하는 컨트롤에 카드를 추가하십시오.',
          '설정이 확장됨에 따라 방별 보기를 만드십시오.',
          '직접 만들기: 설정 → 대시보드 → 대시보드 추가 후 연필 아이콘을 눌러 보기(Sections 레이아웃)와 카드를 추가합니다. YAML을 편집하기 전에 백업하십시오.',
          'AI와 대시보드: 내장 AI 도구는 에너지 대시보드를 설정하고 자동화를 설명할 수 있지만, 일반 대시보드 생성은 공식 문서에 설명되어 있지 않습니다. AI 모델이 작성한 카드 YAML을 수동 카드에 붙여 넣는 경우 모든 엔터티 ID를 확인하십시오. [AI로 설정하기](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/).',
        ],
      },
      automation: {
        id: 'automation',
        title: '첫 번째 자동화',
        content:
          '**설정 → 자동화에서 시각적 편집기를 사용하여 간단한 자동화를 만드십시오 — 예를 들어 일몰 시 조명 켜기.** 일반적인 규칙에는 코딩이 필요 없습니다.',
        numberedItems: [
          '설정 → 자동화 및 장면 → 자동화 만들기를 여십시오.',
          '트리거를 선택하십시오(시간, 일몰 또는 센서 상태).',
          '작업을 선택하십시오(조명 켜기, 알림 보내기).',
          '저장하고 테스트한 후 개선하십시오.',
          '나중에 컨텍스트 인식 규칙을 위해 [로컬 LLM으로 AI 자동화](/ko/smart-home/ai-automations-local-llm)를 참조하십시오.',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'Home Assistant 첫 자동화의 4단계: 자동화 만들기, 트리거 선택(시간, 일몰 또는 센서 상태), 작업 선택(조명 켜기 또는 알림 보내기), 그리고 저장 및 테스트 — 모두 코딩 없이 시각적 편집기에서 진행됩니다.',
      },
      aiLater: {
        id: 'ai-later',
        title: '나중에 AI 추가하기',
        content:
          '**기본 기능이 작동하면 로컬 LLM을 대화 에이전트로 추가하십시오 — 하지만 기기와 자동화가 안정된 후에 하십시오.** Ollama 설정은 아래에 연결된 가이드에서 다룹니다.',
        items: [
          '[Ollama 통합](/ko/smart-home/home-assistant-ollama-integration)을 통해 로컬 모델을 연결하십시오.',
          'Ollama 설정 및 모델 선택은 [Ollama 설치 방법](/ko/local-llms/how-to-install-ollama)(크로스 클러스터)을 참조하십시오.',
          '[로컬 음성 어시스턴트 가이드](/ko/smart-home/local-voice-assistant-smart-home)로 로컬 음성 프론트엔드를 추가하십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Home Assistant에는 Raspberry Pi 또는 미니 PC가 더 적합합니까?', a: 'Raspberry Pi는 일반적인 스마트 홈 사용에 Home Assistant를 잘 실행합니다. 같은 기기에서 로컬 LLM, 더 큰 Whisper 모델, 또는 Frigate 카메라 감지도 실행하려면 미니 PC를 선택하십시오. 그런 기능들은 더 많은 컴퓨팅 성능을 필요로 합니다.' },
          { q: 'Home Assistant는 무료입니까?', a: '네. Home Assistant는 무료 오픈 소스입니다. 실행되는 하드웨어와 원격 접속용 Home Assistant Link(이전 Home Assistant Cloud, 월 6.50달러 또는 연 65달러, 31일 체험, 2026년 12월 공식 사이트 가격) 같은 선택적 추가 기능에만 비용이 듭니다. 핵심 로컬 제어에는 구독이 필요 없습니다.' },
          { q: 'Home Assistant를 사용하려면 코딩이 필요합니까?', a: '아니오. 일반적인 설정, 대시보드, 자동화는 그래픽 인터페이스를 통해 구축됩니다. YAML 설정은 고급 자동화에 사용 가능하지만 시작할 때는 선택 사항입니다.' },
          { q: 'Home Assistant로 AI를 실행할 수 있습니까?', a: '네. Home Assistant는 로컬 모델이 대화 에이전트로 작동할 수 있도록 Ollama와 통합되며, Whisper와 Piper로 로컬 음성을 지원합니다. 미니 PC에서 이것들을 실행하면 모든 것이 로컬로 유지됩니다. 설정은 Ollama 통합 가이드를 참조하십시오.' },
          { q: 'Windows나 macOS에 Home Assistant를 설치할 수 있나요?', a: '네, 다만 가상 머신 안의 Home Assistant OS로만 가능합니다(Windows에서는 VirtualBox, VMware, Hyper-V). VM에 RAM 2 GB 이상, 2 vCPU 이상, UEFI 부팅, 브리지 네트워크를 할당해야 합니다. Linux에서는 Container 설치도 직접 실행할 수 있습니다.' },
          { q: 'Home Assistant OS란 무엇인가요?', a: 'Home Assistant OS(HAOS)는 Home Assistant를 실행하기 위해서만 만든 최소 구성의 운영체제입니다. 앱, 백업, 원클릭 업데이트를 포함하며 Home Assistant가 대부분의 사용자에게 권장하는 설치 방식입니다.' },
          { q: 'Home Assistant란 무엇이며 어떻게 작동합니까?', a: 'Home Assistant는 자신의 하드웨어에서 실행되는 무료 오픈 소스 소프트웨어입니다. 통합으로 기기를 연결하고 브라우저나 Companion 앱의 대시보드에서 제어하고 자동화합니다. 자동화는 Home Assistant 기기에서 실행되므로 로컬 기기는 인터넷 없이도 작동합니다.' },
          { q: '홈 어시스턴트 구축에 필요한 하드웨어와 최소 요구 사항은 무엇입니까?', a: 'Home Assistant Green, Raspberry Pi 4 또는 5(RAM 2 GB 이상, 32 GB 이상 microSD), ODROID 보드, 일반 x86-64 PC, 가상 머신(RAM 2 GB 이상, 2 vCPU 이상)을 지원합니다. Container 설치에는 Docker가 필요합니다.' },
          { q: 'homeassistant.local이 열리지 않는 이유는 무엇입니까?', a: 'homeassistant.local:8123, homeassistant, 공유기에 표시된 IP 주소를 차례로 시도하십시오. 컴퓨터가 다른 네트워크나 VLAN에 있거나 같은 이름의 기기가 하나 더 있으면 .local 이름이 자주 실패합니다.' },
          { q: 'AI로 Home Assistant 대시보드를 만들 수 있습니까?', a: '일부 가능합니다. 내장 AI 도구는 에너지 대시보드를 설정할 수 있지만 일반 대시보드 생성은 문서에 설명되어 있지 않습니다. AI 모델이 작성한 카드 YAML을 붙여 넣고 확인할 수 있습니다. PromptQuorum은 테스트하지 않았습니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 스마트 홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide) — 전체 로컬 우선 스택',
          '[Home Assistant에 Ollama 연결](/ko/smart-home/home-assistant-ollama-integration) — 로컬 AI 에이전트 추가',
          '[로컬 스마트 홈을 위한 최고의 하드웨어](/ko/smart-home/best-hardware-for-local-smart-home) — 올바른 기기 선택',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) — 크로스 클러스터: 로컬 모델 실행',
          '[2026 최고의 발코니 태양광 키트](/ko/balcony-solar/best-balcony-solar-kits-2026) — Home Assistant 설정에 태양광 모니터링 추가',
          '[Home Assistant Energy 대시보드: 완전 설정 가이드 (2026년)](/ko/smart-home/home-assistant-energy-dashboard-guide) — 가정의 에너지 사용량을 추적하고 시각화',
          '[Home Assistant Green 후속 모델 2027: 기다릴까, 지금 살까?](/ko/smart-home/home-assistant-green-successor) — 아직 허브를 고르는 중이라면 후속 모델이 나오는지 먼저 확인하세요',
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-fr.webp',
    title: 'Home Assistant : Guide Complet pour Débuter (2026)',
    seoTitle: 'Home Assistant 2026 : Guide Complet pour Bien Démarrer',
    intro:
      'Home Assistant est un hub de maison connectée local-first : installez-le sur une Raspberry Pi ou un mini-PC, ajoutez des intégrations et contrôlez les appareils locaux sans cloud. Ce guide de démarrage couvre pourquoi Home Assistant, les options d\'installation, les premières intégrations, le tableau de bord, votre première automatisation et où ajouter de l\'IA locale plus tard.',
    metaDescription:
      'Tutoriel Home Assistant 2026 pour débutants : installation sur Pi, mini PC ou VM Windows/macOS/Linux, intégrations et première automatisation locale.',
    twitterDescription:
      'Guide de démarrage Home Assistant : installez sur une Pi ou un mini-PC, ajoutez des intégrations, créez votre première automatisation locale. Le hub local-first.',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Personnes configurant leur premier hub Home Assistant',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'home assistant débuter',
      'home assistant configuration',
      'installer home assistant',
      'home assistant raspberry pi vs mini-pc',
      'home assistant guide débutant',
    ],
    leadAnswerBlock:
      '**Home Assistant est un logiciel de maison connectée local-first, gratuit et open source, que vous installez sur une Raspberry Pi ou un mini-PC — ajoutez des intégrations, créez un tableau de bord et contrôlez les appareils localement sans cloud.** Utilisez Home Assistant OS (HAOS) sur du matériel dédié pour le démarrage le plus facile.',
    quickAnswerTop: {
      fr: {
        question: 'Comment démarrer avec Home Assistant ?',
        answer:
          'Installez Home Assistant OS sur une Raspberry Pi, un mini-PC ou du matériel dédié Home Assistant, ouvrez l\'interface web et ajoutez des intégrations pour vos appareils. Créez un tableau de bord, une première automatisation et ajoutez un coordinateur Zigbee ou Z-Wave pour les appareils locaux. Les appareils locaux sont pilotés en local, sans compte cloud requis.',
        bullets: [
          'Installez Home Assistant OS (HAOS) pour la configuration la plus facile',
          'Exécutez-le sur une Raspberry Pi (bases) ou un mini-PC (bases + IA locale)',
          'Ajoutez des intégrations pour vos appareils depuis l\'interface',
          'Ajoutez un coordinateur Zigbee/Z-Wave pour les protocoles locaux',
          'Créez un tableau de bord et une première automatisation, tout en local',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Pourquoi Home Assistant', anchor: 'why-ha' },
      { label: 'Options d\'installation', anchor: 'install' },
      { label: 'Windows, macOS et Linux', anchor: 'install-desktop' },
      { label: 'Premier démarrage', anchor: 'first-start' },
      { label: 'Premières intégrations', anchor: 'integrations' },
      { label: 'Le tableau de bord', anchor: 'dashboard' },
      { label: 'Votre première automatisation', anchor: 'automation' },
      { label: 'Ajouter l\'IA plus tard', anchor: 'ai-later' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant est un logiciel de hub local-first, gratuit et open source, que vous installez sur une Pi ou un mini-PC pour contrôler les appareils localement sans cloud.' },
      { type: 'plain-terms', content: 'Home Assistant est le logiciel qui fait tourner votre maison connectée sur votre propre matériel plutôt que dans le cloud d\'une entreprise. Vous l\'installez sur un petit ordinateur, connectez vos appareils et créez des tableaux de bord et des automatisations. C\'est la fondation d\'une maison connectée privée et locale.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Home Assistant est gratuit, open source et local-first — le hub de maison connectée privé de référence',
          'Installez Home Assistant OS (HAOS) sur du matériel dédié pour le démarrage le plus facile',
          'Une Raspberry Pi gère les bases ; un mini-PC est meilleur si vous voulez aussi de l\'IA locale',
          'Ajoutez des intégrations depuis l\'interface ; aucune programmation pour les appareils courants',
          'Ajoutez un coordinateur Zigbee ou Z-Wave (clé USB) pour les protocoles locaux',
          'Ajoutez un cerveau LLM local plus tard, une fois appareils et automatisations en place',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: 'Pourquoi Home Assistant ?',
        content:
          '**Home Assistant est la fondation d\'une maison connectée locale car il tourne sur votre propre matériel, prend en charge les principaux protocoles locaux, comme Zigbee, Z-Wave et Matter et garde les automatisations en fonctionnement hors ligne.**',
        items: [
          'Local-first : le contrôle et les automatisations tournent sans le cloud.',
          'Large prise en charge : des milliers d\'intégrations à travers marques et protocoles.',
          'Fondation pour l\'IA locale — voir [faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      install: {
        id: 'install',
        title: 'Quelle option d\'installation choisir ?',
        content:
          '**Utilisez Home Assistant OS (HAOS) sur du matériel dédié pour la configuration la plus simple, une installation en conteneur si vous exécutez déjà un serveur, et choisissez une Raspberry Pi pour les bases ou un mini-PC si vous voulez de l\'IA locale.** HAOS inclut les applications (anciens add-ons), dont vous aurez probablement besoin.',
        columns: ['Méthode d\'installation', 'Difficulté', 'Idéal pour'],
        rows: [
          { 'Méthode d\'installation': 'HAOS sur appareil dédié', 'Difficulté': 'La plus facile', 'Idéal pour': 'La plupart ; prise en charge complète des applications' },
          { 'Méthode d\'installation': 'HAOS sur Raspberry Pi', 'Difficulté': 'Facile', 'Idéal pour': 'Les bases, faible consommation' },
          { 'Méthode d\'installation': 'HAOS sur mini-PC', 'Difficulté': 'Facile', 'Idéal pour': 'Les bases + IA locale' },
          { 'Méthode d\'installation': 'Conteneur (Docker)', 'Difficulté': 'Modérée', 'Idéal pour': 'Serveurs domestiques/NAS existants' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Raspberry Pi contre mini-PC pour Home Assistant : un Pi gère les tableaux de bord, les automatisations et Zigbee/Z-Wave à faible consommation ; un mini-PC ajoute la marge nécessaire pour un LLM local via Ollama, des modèles vocaux Whisper plus grands et la détection caméra Frigate sur le même appareil.',
        items: [
          'Pour le dimensionnement matériel incluant un LLM local, voir [meilleur matériel pour une maison connectée locale](/fr/smart-home/best-hardware-for-local-smart-home).',
          'Raspberry Pi : flashez la carte avec Raspberry Pi Imager (Other specific-purpose OS → Home automation → Home Assistant). Utilisez une microSD d\'au moins 32 Go (A2 recommandée) et un câble Ethernet pour l\'installation.',
          'Home Assistant Installer, une application de bureau pour Windows, macOS et Linux qui écrit HAOS sur une carte SD ou le disque d\'un mini-PC, est en bêta (1.0.0-beta.2, 2 décembre 2026). Elle efface le disque cible ; PromptQuorum ne l\'a pas testée. [Versions de l\'installateur](https://github.com/home-assistant/installer/releases).',
          'Sécurité : utilisez Home Assistant 2026.12.2 ou plus récent, publié le 10 décembre 2026 pour corriger des failles critiques. [Blog Home Assistant](https://www.home-assistant.io/blog/).',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'Installer Home Assistant sous Windows, macOS ou Linux',
        content:
          '**Sous Windows et macOS, Home Assistant ne fonctionne que sous forme de Home Assistant OS dans une machine virtuelle ; Linux peut exécuter HAOS ou l\'installation Container directement.** Home Assistant OS est un système d\'exploitation conçu pour la domotique ; un PC de bureau convient pour tester, mais mal pour un fonctionnement 24 h/24.',
        items: [
          'Windows : créez une machine virtuelle UEFI dans VirtualBox, VMware Workstation ou Hyper-V avec au moins 2 Go de RAM et 2 vCPU, attachez l\'image disque HAOS et configurez le réseau en mode ponté. Hyper-V ne peut pas transmettre d\'adaptateurs USB Zigbee ou Z-Wave à la VM.',
          'macOS : utilisez un hyperviseur comme VirtualBox (Apple silicon utilise l\'option ARM 64 bits) avec la même configuration réseau en mode ponté.',
          'Linux : exécutez HAOS dans une VM (par exemple KVM) ou utilisez l\'installation Container avec Docker Compose. Container n\'inclut pas les applications (anciennement add-ons), donc Thread et Z-Wave demandent une configuration séparée.',
          'Une fois la VM démarrée, ouvrez homeassistant.local dans n\'importe quel navigateur (en cas d\'échec, ajoutez le port :8123 ou utilisez l\'adresse IP de la VM) ; comme le pilotage passe par le navigateur, cela fonctionne depuis tout système de bureau.',
          'Pour un usage permanent, choisissez un appareil dédié — Home Assistant Green (prix recommandé 179 €, 4 Go de RAM, 32 Go de stockage) ou un Raspberry Pi 4 ou 5 avec au moins 2 Go de RAM — afin que le hub reste actif quand votre PC est en veille. Voir [le guide d\'installation officiel](https://www.home-assistant.io/installation/).',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: 'Premier démarrage : comment ouvrir Home Assistant sur homeassistant.local ?',
        content:
          '**Ouvrez homeassistant.local dans un navigateur du même réseau ; si la page ne charge pas, essayez homeassistant.local:8123 ou l\'adresse IP de l\'appareil.** Une installation Container s\'ouvre sur le port 8123 de l\'hôte.',
        items: [
          'Le premier démarrage affiche « Preparing Home Assistant » et peut prendre 20 minutes ou plus selon le matériel et la connexion.',
          'Choisissez « Créer ma maison connectée » et créez le compte propriétaire. Il est stocké sur votre appareil et le mot de passe ne peut pas être récupéré depuis Home Assistant : conservez-le.',
          'Indiquez l\'emplacement de votre domicile, ou restaurez une sauvegarde existante.',
          'Si homeassistant.local ne répond pas : vérifiez que l\'ordinateur et Home Assistant sont sur le même réseau ou VLAN, relevez l\'adresse IP dans le routeur et réservez-la.',
          'Pour l\'accès hors de chez vous, utilisez Home Assistant Link ou un VPN comme Tailscale.',
        ],
      },
      integrations: {
        id: 'integrations',
        title: 'Ajouter vos premières intégrations',
        content:
          '**Ajoutez des intégrations depuis Paramètres → Appareils et services ; beaucoup d\'appareils sont détectés automatiquement sur votre réseau.** Pour les appareils Zigbee ou Z-Wave, ajoutez d\'abord un coordinateur.',
        items: [
          'La détection automatique trouve seule beaucoup d\'appareils Wi-Fi et Matter.',
          'Ajoutez un coordinateur Zigbee (et l\'intégration ZHA ou Zigbee2MQTT) pour les appareils Zigbee — voir [les protocoles de la maison connectée expliqués](/fr/smart-home/smart-home-protocols-explained).',
          'N\'exposez que les entités que vous voulez, surtout avant de connecter la voix ou l\'IA.',
          'Depuis la version 2026.11, Paramètres → Marketplace installe les intégrations, cartes de tableau de bord et thèmes de la communauté (il remplace HACS). Le projet Home Assistant ne teste ni ne prend en charge ces projets.',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: 'Le tableau de bord',
        content:
          '**Home Assistant génère automatiquement un tableau de bord que vous pouvez personnaliser avec des cartes pour vos appareils.** Commencez par celui par défaut et affinez-le avec le temps.',
        items: [
          'Le tableau de bord par défaut liste automatiquement vos appareils et zones.',
          'Ajoutez des cartes pour les commandes que vous utilisez le plus.',
          'Créez des vues par pièce à mesure que votre installation grandit.',
          'Pour créer le vôtre : Paramètres → Tableaux de bord → Ajouter un tableau de bord, puis l\'icône crayon, ajoutez une vue (disposition Sections) et des cartes. Sauvegardez avant de modifier le YAML.',
          'IA et tableaux de bord : les outils d\'IA intégrés peuvent configurer le tableau de bord Énergie et expliquer les automatisations, mais la documentation ne décrit pas la création de tableaux de bord généraux. Un modèle d\'IA peut rédiger le YAML d\'une carte à coller dans une carte manuelle ; vérifiez chaque ID d\'entité. [Configurer avec l\'IA](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/).',
        ],
      },
      automation: {
        id: 'automation',
        title: 'Votre première automatisation',
        content:
          '**Créez une automatisation simple dans Paramètres → Automatisations avec l\'éditeur visuel — par exemple allumer une lumière au coucher du soleil.** Aucune programmation n\'est requise pour les règles courantes.',
        numberedItems: [
          'Ouvrez Paramètres → Automatisations et scènes → Créer une automatisation.',
          'Choisissez un déclencheur (heure, coucher du soleil ou un état de capteur).',
          'Choisissez une action (allumer une lumière, envoyer une notification).',
          'Enregistrez-la et testez-la, puis affinez.',
          'Pour des règles contextuelles plus tard, voir [automatisations IA avec un LLM local](/fr/smart-home/ai-automations-local-llm).',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'Les 4 étapes de votre première automatisation Home Assistant : créer l\'automatisation, choisir un déclencheur (heure, coucher du soleil ou état de capteur), choisir une action (allumer une lumière ou envoyer une notification), puis enregistrer et tester — le tout dans l\'éditeur visuel, sans programmation.',
      },
      aiLater: {
        id: 'ai-later',
        title: 'Ajouter l\'IA plus tard',
        content:
          '**Une fois les bases en place, ajoutez un LLM local comme agent de conversation — mais faites-le après que vos appareils et automatisations soient stables.** Les guides liés ci-dessous détaillent la configuration d\'Ollama.',
        items: [
          'Connectez un modèle local via l\'[intégration Ollama](/fr/smart-home/home-assistant-ollama-integration).',
          'Pour l\'installation d\'Ollama et le choix du modèle, voir [comment installer Ollama](/fr/local-llms/how-to-install-ollama) (inter-clusters).',
          'Ajoutez une interface vocale locale avec [le guide de l\'assistant vocal local](/fr/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Raspberry Pi ou mini-PC pour Home Assistant ?', a: 'Une Raspberry Pi fait bien tourner Home Assistant pour un usage maison connectée typique. Choisissez un mini-PC si vous voulez aussi exécuter un LLM local, des modèles Whisper plus grands ou la détection de caméras Frigate sur la même machine, car cela demande plus de puissance.' },
          { q: 'Home Assistant est-il gratuit ?', a: 'Oui. Home Assistant est gratuit et open source. Vous payez seulement le matériel sur lequel il tourne et des extras optionnels comme Home Assistant Link (anciennement Home Assistant Cloud) pour l\'accès à distance : 7,50 € par mois ou 75 € par an, avec 31 jours d\'essai (prix selon le site de l\'éditeur, décembre 2026). Le contrôle local de base ne nécessite aucun abonnement.' },
          { q: 'Dois-je programmer pour utiliser Home Assistant ?', a: 'Non. Les configurations, tableaux de bord et automatisations courants se créent via une interface graphique. La configuration YAML est disponible pour les automatisations avancées, mais optionnelle pour démarrer.' },
          { q: 'Home Assistant peut-il exécuter de l\'IA ?', a: 'Oui. Home Assistant s\'intègre à Ollama pour qu\'un modèle local serve d\'agent de conversation, et prend en charge la voix locale avec Whisper et Piper. Exécuter cela sur un mini-PC garde tout local. Voir le guide de l\'intégration Ollama pour la configuration.' },
          { q: 'Puis-je installer Home Assistant sous Windows ou macOS ?', a: 'Oui, mais uniquement sous forme de Home Assistant OS dans une machine virtuelle (VirtualBox, VMware ou Hyper-V sous Windows). Donnez à la VM au moins 2 Go de RAM et 2 vCPU, un démarrage UEFI et un réseau ponté. Linux peut aussi exécuter directement l\'installation Container.' },
          { q: 'Qu\'est-ce que Home Assistant OS ?', a: 'Home Assistant OS (HAOS) est un système d\'exploitation minimal conçu uniquement pour exécuter Home Assistant. Il inclut les applications, les sauvegardes et les mises à jour en un clic, et c\'est le type d\'installation que Home Assistant recommande à la plupart des utilisateurs.' },
          { q: 'Qu\'est-ce que Home Assistant et comment ça fonctionne ?', a: 'Home Assistant est un logiciel gratuit et open source qui tourne sur votre propre matériel. Des intégrations relient vos appareils, que vous pilotez et automatisez depuis un tableau de bord dans le navigateur ou l\'application Companion. Les automatisations s\'exécutent sur l\'appareil lui-même : les équipements locaux continuent de fonctionner sans Internet.' },
          { q: 'Quel matériel Home Assistant prend-il en charge et quelles sont les exigences minimales ?', a: 'Home Assistant Green, Raspberry Pi 4 ou 5 (au moins 2 Go de RAM, microSD de 32 Go ou plus), cartes ODROID, PC x86-64 génériques et machines virtuelles (au moins 2 Go de RAM et 2 vCPU). L\'installation Container nécessite Docker.' },
          { q: 'Pourquoi homeassistant.local ne s\'ouvre-t-il pas ?', a: 'Essayez homeassistant.local:8123, puis homeassistant, puis l\'adresse IP indiquée par votre routeur. Le nom .local échoue souvent si l\'ordinateur est sur un autre réseau ou VLAN, ou si un second appareil porte le même nom.' },
          { q: 'L\'IA peut-elle créer un tableau de bord Home Assistant ?', a: 'En partie. Les outils d\'IA intégrés peuvent configurer le tableau de bord Énergie, mais la documentation ne décrit pas la création de tableaux de bord généraux. Un modèle d\'IA peut écrire le YAML de cartes à coller et vérifier. PromptQuorum ne l\'a pas testé.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide) — le stack local-first complet',
          '[Connecter Ollama à Home Assistant](/fr/smart-home/home-assistant-ollama-integration) — ajouter un agent IA local',
          '[Meilleur matériel pour une maison connectée locale](/fr/smart-home/best-hardware-for-local-smart-home) — choisir la bonne machine',
          '[Comment installer Ollama](/fr/local-llms/how-to-install-ollama) — inter-clusters : faire tourner un modèle local',
          '[Meilleurs kits solaires de balcon 2026](/fr/balcony-solar/best-balcony-solar-kits-2026) — ajouter la surveillance solaire à votre configuration Home Assistant',
          '[Tableau de bord Énergie de Home Assistant : guide complet de configuration (2026)](/fr/smart-home/home-assistant-energy-dashboard-guide) — suivez et visualisez la consommation énergétique de votre logement',
          '[Successeur du Home Assistant Green 2027 : attendre ou acheter ?](/fr/smart-home/home-assistant-green-successor) — si vous hésitez encore sur un hub, vérifiez d\'abord si un successeur est prévu',
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-ja.webp',
    title: 'Home Assistant：完全入門ガイド（2026）',
    seoTitle: 'Home Assistant 2026 完全入門：インストールから自動化まで',
    intro:
      'Home Assistant はローカルファーストのスマートホームハブです：Raspberry Pi やミニPCにインストールし、統合を追加し、ローカル機器をクラウドなしで制御します。本入門ガイドは、なぜ Home Assistant か、インストール方法、最初の統合、ダッシュボード、最初の自動化、そして後でローカルAIをどこに追加するかを扱います。',
    metaDescription:
      'Home Assistant 2026年入門：Pi・ミニPC・Windows/macOS/LinuxのVMへのインストール、連携の追加、最初のローカル自動化まで。',
    twitterDescription:
      'Home Assistant 入門ガイド：Pi かミニPCにインストールし、統合を追加し、最初のローカル自動化を作る。ローカルファーストのハブ。',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    audience: '初めて Home Assistant ハブを構築する人',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'home assistant 始め方',
      'home assistant セットアップ',
      'home assistant インストール',
      'home assistant raspberry pi 対 ミニpc',
      'home assistant 初心者 ガイド',
    ],
    leadAnswerBlock:
      '**Home Assistant は無料・オープンソースのローカルファーストなスマートホームソフトで、Raspberry Pi やミニPCにインストールします——統合を追加し、ダッシュボードを作り、機器をクラウドなしでローカル制御します。** 最も簡単に始めるには、専用ハードウェア上の Home Assistant OS（HAOS）を使います。',
    quickAnswerTop: {
      ja: {
        question: 'Home Assistant はどう始めればいいですか？',
        answer:
          'Raspberry Pi、ミニPC、または専用の Home Assistant ハードウェアに Home Assistant OS をインストールし、Web インターフェースを開いて、機器の統合を追加します。ダッシュボードを作り、最初の自動化を作り、ローカル機器のために Zigbee か Z-Wave のコーディネーターを追加します。ローカル機器はクラウドアカウントなしでローカル制御できます。',
        bullets: [
          '最も簡単なセットアップには Home Assistant OS（HAOS）をインストール',
          'Raspberry Pi（基本）またはミニPC（基本＋ローカルAI）で動かす',
          '機器の統合を画面から追加',
          'ローカルプロトコルのために Zigbee/Z-Wave コーディネーターを追加',
          'ダッシュボードと最初の自動化を作る——すべてローカル',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'なぜ Home Assistant', anchor: 'why-ha' },
      { label: 'インストール方法', anchor: 'install' },
      { label: 'Windows・macOS・Linux', anchor: 'install-desktop' },
      { label: '初回起動', anchor: 'first-start' },
      { label: '最初の統合', anchor: 'integrations' },
      { label: 'ダッシュボード', anchor: 'dashboard' },
      { label: '最初の自動化', anchor: 'automation' },
      { label: 'AIは後で追加', anchor: 'ai-later' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant は無料・オープンソースのローカルファーストなハブソフトで、Pi かミニPCにインストールして機器をクラウドなしでローカル制御します。' },
      { type: 'plain-terms', content: 'Home Assistant は、企業のクラウドではなく自分のハードウェアでスマートホームを動かすソフトです。小型コンピューターにインストールし、機器をつなぎ、ダッシュボードと自動化を作ります。プライベートでローカルなスマートホームの土台です。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'Home Assistant は無料・オープンソース・ローカルファースト——プライベートなスマートホームハブの標準',
          '最も簡単に始めるには専用ハードウェアに Home Assistant OS（HAOS）をインストール',
          'Raspberry Pi は基本を担う；ローカルAIも欲しいならミニPCが良い',
          '統合は画面から追加；一般的な機器にプログラミングは不要',
          'ローカルプロトコルのために Zigbee または Z-Wave コーディネーター（USB スティック）を追加',
          'ローカルLLMの頭脳は、機器と自動化が動いてから追加',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: 'なぜ Home Assistant か？',
        content:
          '**Home Assistant がローカルスマートホームの土台なのは、自分のハードウェアで動き、Zigbee、Z-Wave、Matterなどの主要なローカルプロトコルに対応し、自動化をオフラインで動かし続けるからです。**',
        items: [
          'ローカルファースト：制御も自動化もクラウドなしで動く。',
          '幅広い対応：ブランドとプロトコルを横断する数千の統合。',
          'ローカルAIの土台——[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide)を参照。',
        ],
      },
      install: {
        id: 'install',
        title: 'どのインストール方法を選ぶべきか？',
        content:
          '**最もシンプルなセットアップには専用ハードウェア上の Home Assistant OS（HAOS）、すでにサーバーを動かしているならコンテナ版、基本なら Raspberry Pi、ローカルAIが欲しいならミニPCを選びましょう。** HAOS には、必要になることの多いアプリ（旧アドオン）が含まれます。',
        columns: ['インストール方法', '難易度', '最適な用途'],
        rows: [
          { 'インストール方法': '専用機器上の HAOS', '難易度': '最も簡単', '最適な用途': '大半の人；アプリを完全サポート' },
          { 'インストール方法': 'Raspberry Pi 上の HAOS', '難易度': '簡単', '最適な用途': '基本、低消費電力' },
          { 'インストール方法': 'ミニPC 上の HAOS', '難易度': '簡単', '最適な用途': '基本＋ローカルAI' },
          { 'インストール方法': 'コンテナ（Docker）', '難易度': '中程度', '最適な用途': '既存のホームサーバー/NAS' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Home Assistant 向け Raspberry Pi とミニPC の比較：Pi は低消費電力でダッシュボード、自動化、Zigbee/Z-Wave を処理し、ミニPC は同じ機器上で Ollama によるローカルLLM、より大きな Whisper 音声モデル、Frigate カメラ検出まで余裕を持って扱えます。',
        items: [
          'ローカルLLMを含むハードウェアのサイズ選びは[ローカルスマートホームに最適なハードウェア](/ja/smart-home/best-hardware-for-local-smart-home)を参照。',
          'Raspberry Pi：Raspberry Pi Imager でカードに書き込みます（Other specific-purpose OS → Home automation → Home Assistant）。32 GB以上のmicroSDカード（A2推奨）と、インストール用の有線LANケーブルを用意します。',
          'Windows・macOS・Linux向けのデスクトップアプリ Home Assistant Installer（HAOSをSDカードやミニPCのドライブに書き込む）はベータ版です（1.0.0-beta.2、2026年12月2日）。書き込み先は消去されます。PromptQuorum は検証していません。[インストーラーのリリース](https://github.com/home-assistant/installer/releases)。',
          'セキュリティ：2026年12月10日公開の Home Assistant 2026.12.2 以降を使ってください。重大な脆弱性が修正されています。[Home Assistant ブログ](https://www.home-assistant.io/blog/)。',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'Windows・macOS・LinuxにHome Assistantをインストールする',
        content:
          '**WindowsとmacOSでは、Home Assistantは仮想マシン内のHome Assistant OSとしてのみ動作し、LinuxではHAOSまたはContainerインストールを直接実行できます。** Home Assistant OSはホームオートメーション専用に作られたOSです。デスクトップPCはテストには使えますが、24時間365日の運用には向きません。',
        items: [
          'Windows：VirtualBox、VMware Workstation、Hyper-VでRAM 2 GB以上・2 vCPU以上のUEFI仮想マシンを作成し、HAOSのディスクイメージを接続して、ネットワークをブリッジに設定します。Hyper-VはUSB接続のZigbee/Z-Waveアダプターを仮想マシンに渡せません。',
          'macOS：VirtualBoxなどのハイパーバイザーを使い（Apple siliconではARM 64ビットを選択）、同じブリッジネットワーク設定にします。',
          'Linux：VM（例：KVM）でHAOSを実行するか、Docker ComposeでContainerインストールを使います。Containerにはアプリ（旧アドオン）が含まれないため、ThreadやZ-Waveは別途セットアップが必要です。',
          'VMが起動したら、任意のブラウザで homeassistant.local を開きます（開かない場合はポート :8123 を付けるか、VMのIPアドレスを使います）。操作はブラウザ経由のため、どのデスクトップOSからでも使えます。',
          '常時稼働には専用デバイスを選びましょう。Home Assistant Green（推奨価格199ドル、日本での価格は販売店により異なります。RAM 4 GB、ストレージ32 GB）または2 GB以上のRaspberry Pi 4/5なら、PCがスリープしてもハブが動き続けます。[公式インストールガイド](https://www.home-assistant.io/installation/)を参照してください。',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: '初回起動の使い方：homeassistant.local で Home Assistant を開くには？',
        content:
          '**同じネットワーク上のブラウザで homeassistant.local を開きます。表示されない場合は homeassistant.local:8123 か機器のIPアドレスを試してください。** Container版はホストのポート8123で開きます。',
        items: [
          '初回起動では「Preparing Home Assistant」と表示され、ハードウェアや回線によっては20分以上かかります。',
          '「スマートホームを作成」を選び、所有者アカウントを作ります。アカウントは自分の機器に保存され、パスワードは Home Assistant 内から復元できないため、大切に保管してください。',
          '自宅の場所を設定するか、既存のバックアップを復元します。',
          'homeassistant.local が見つからない場合：パソコンと Home Assistant が同じネットワーク（VLAN）にあるか確認し、ルーターでIPアドレスを調べて固定します。',
          '外出先からのアクセスには Home Assistant Link か、Tailscale などのVPNを使います。',
        ],
      },
      integrations: {
        id: 'integrations',
        title: '最初の統合を追加する',
        content:
          '**設定 → デバイスとサービスから統合を追加します；多くの機器はネットワーク上で自動検出されます。** Zigbee や Z-Wave 機器には、まずコーディネーターを追加します。',
        items: [
          '自動検出が多くの Wi-Fi・Matter 機器を自ら見つけます。',
          'Zigbee 機器には Zigbee コーディネーター（と ZHA または Zigbee2MQTT 統合）を追加——[スマートホームのプロトコル解説](/ja/smart-home/smart-home-protocols-explained)を参照。',
          '特に音声やAIをつなぐ前は、必要なエンティティだけを公開しましょう。',
          'バージョン2026.11からは、設定 → Marketplace でコミュニティ製の統合、ダッシュボードカード、テーマを導入できます（HACSの後継）。これらは Home Assistant プロジェクトによる検証やサポートの対象外です。',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: 'ダッシュボード',
        content:
          '**Home Assistant は機器ごとのカードでカスタマイズできるダッシュボードを自動生成します。** 既定のものから始め、時間をかけて整えていきましょう。',
        items: [
          '既定のダッシュボードは機器とエリアを自動で一覧表示します。',
          'よく使う操作のカードを追加します。',
          '設定が増えるにつれ、部屋ごとのビューを作ります。',
          '自分で作るには、設定 → ダッシュボード → ダッシュボードを追加し、鉛筆アイコンからビュー（Sectionsレイアウト）とカードを追加します。YAMLを編集する前にバックアップしてください。',
          'AIとダッシュボード：内蔵のAIツールはエネルギーダッシュボードの設定や自動化の説明ができますが、一般のダッシュボードの作成は公式ドキュメントに記載がありません。AIモデルにカードのYAMLを下書きさせて手動カードに貼り付ける場合は、エンティティIDをすべて確認してください。[AIで設定する](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/)。',
        ],
      },
      automation: {
        id: 'automation',
        title: '最初の自動化',
        content:
          '**設定 → 自動化でビジュアルエディターを使い、簡単な自動化を作りましょう——たとえば日没に点灯する照明。** 一般的なルールにプログラミングは不要です。',
        numberedItems: [
          '設定 → 自動化とシーン → 自動化を作成 を開く。',
          'トリガー（時間、日没、またはセンサーの状態）を選ぶ。',
          'アクション（照明を点ける、通知を送る）を選ぶ。',
          '保存してテストし、それから調整する。',
          '後の文脈対応ルールは[ローカルLLMによるAI自動化](/ja/smart-home/ai-automations-local-llm)を参照。',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: '初めての Home Assistant 自動化、4つのステップ：自動化を作成し、トリガー（時間、日没、またはセンサーの状態）を選び、アクション（照明を点ける、通知を送る）を選び、保存してテストする——すべてビジュアルエディターで行い、プログラミングは不要です。',
      },
      aiLater: {
        id: 'ai-later',
        title: 'AIは後で追加',
        content:
          '**基本が動いたら、ローカルLLMを会話エージェントとして追加します——ただし機器と自動化が安定した後で。** Ollama の設定は下のリンク先ガイドで扱います。',
        items: [
          'ローカルモデルを[Ollama 統合](/ja/smart-home/home-assistant-ollama-integration)で接続。',
          'Ollama のインストールとモデル選びは[Ollama のインストール方法](/ja/local-llms/how-to-install-ollama)（クラスター横断）を参照。',
          'ローカル音声フロントエンドは[ローカル音声アシスタントのガイド](/ja/smart-home/local-voice-assistant-smart-home)で追加。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'Home Assistant は Raspberry Pi とミニPCのどちらが良いですか？', a: 'Raspberry Pi は一般的なスマートホーム用途で Home Assistant をよく動かします。ローカルLLM、より大きな Whisper モデル、または Frigate のカメラ検出を同じ機器で動かしたいなら、より多くの計算が必要なのでミニPCを選びましょう。' },
          { q: 'Home Assistant は無料ですか？', a: 'はい。Home Assistant は無料・オープンソースです。費用は動かすハードウェアと、リモートアクセス用の Home Assistant Link（旧 Home Assistant Cloud、月額6.50ドルまたは年額65ドル、31日間の試用あり。2026年12月の公式サイトの価格）など任意の追加分だけです。ローカルの基本制御にサブスクは不要です。' },
          { q: 'Home Assistant を使うのにプログラミングは必要ですか？', a: 'いいえ。一般的な設定、ダッシュボード、自動化はグラフィカルな画面で作れます。高度な自動化に YAML 設定が使えますが、始めるには任意です。' },
          { q: 'Home Assistant は AI を動かせますか？', a: 'はい。Home Assistant は Ollama と連携してローカルモデルを会話エージェントにでき、Whisper と Piper でローカル音声に対応します。これらをミニPCで動かせばすべてローカルに保てます。設定は Ollama 統合のガイドを参照してください。' },
          { q: 'WindowsやmacOSにHome Assistantをインストールできますか？', a: 'はい。ただし仮想マシン内のHome Assistant OSとしてのみ可能です（WindowsではVirtualBox、VMware、Hyper-V）。VMにはRAM 2 GB以上、2 vCPU以上、UEFIブート、ブリッジネットワークを割り当ててください。LinuxではContainerインストールも直接実行できます。' },
          { q: 'Home Assistant OSとは何ですか？', a: 'Home Assistant OS（HAOS）は、Home Assistantを動かすためだけに作られた最小構成のOSです。アプリ、バックアップ、ワンクリック更新を備え、Home Assistantがほとんどのユーザーに推奨するインストール方式です。' },
          { q: 'Home Assistant（ホームアシスタント）とは？どう動きますか？', a: 'Home Assistant は自分のハードウェアで動く無料のオープンソースソフトです。統合で機器をつなぎ、ブラウザや Companion アプリのダッシュボードから操作と自動化を行います。自動化は Home Assistant の機器上で動くため、ローカル機器はインターネットがなくても動き続けます。' },
          { q: '対応ハードウェアと最低要件は？', a: 'Home Assistant Green、Raspberry Pi 4/5（RAM 2 GB以上、32 GB以上のmicroSD）、ODROIDボード、一般的なx86-64 PC、仮想マシン（RAM 2 GB以上、2 vCPU以上）に対応します。Container版には Docker が必要です。' },
          { q: 'homeassistant.local が開けないのはなぜ？', a: 'homeassistant.local:8123、次に homeassistant、次にルーターで確認したIPアドレスを試してください。パソコンが別のネットワークやVLANにある場合や、同じ名前の機器がもう1台ある場合、.local 名はよく失敗します。' },
          { q: 'AIで Home Assistant のダッシュボードを作れますか？', a: '一部可能です。内蔵のAIツールはエネルギーダッシュボードを設定できますが、一般のダッシュボード作成はドキュメントに記載がありません。AIモデルにカードのYAMLを書かせ、貼り付けて確認する方法があります。PromptQuorum は検証していません。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide) — 完全なローカルファースト構成',
          '[Ollama を Home Assistant に接続する](/ja/smart-home/home-assistant-ollama-integration) — ローカルAIエージェントを追加',
          '[ローカルスマートホームに最適なハードウェア](/ja/smart-home/best-hardware-for-local-smart-home) — 適切な機器を選ぶ',
          '[Ollama のインストール方法](/ja/local-llms/how-to-install-ollama) — クラスター横断：ローカルモデルを動かす',
          '[2026年おすすめバルコニー太陽光キット](/ja/balcony-solar/best-balcony-solar-kits-2026) — Home Assistant セットアップに太陽光モニタリングを追加',
          '[Home Assistant Energyダッシュボード：完全設定ガイド（2026年）](/ja/smart-home/home-assistant-energy-dashboard-guide) — 家庭のエネルギー使用量を追跡・可視化する',
          '[Home Assistant向けローカルAIミニPC](/ja/smart-home/best-mini-pc-home-assistant-local-ai) — Home AssistantとローカルAIを1台のミニPCで動かすときの選び方を解説したガイドです。',
          '[Home Assistant Green後継機2027：待つべきか今買うべきか](/ja/smart-home/home-assistant-green-successor) — ハブ選びの途中なら、先に後継機が出るかどうかを確認',
        ],
      },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-pt.webp',
    title: 'Home Assistant: Guia Completo para Começar (2026)',
    seoTitle: 'Home Assistant 2026: Guia Completo para Começar',
    intro:
      'O Home Assistant é um hub de casa inteligente local-first: instale-o em uma Raspberry Pi ou mini PC, adicione integrações e controle os dispositivos locais sem nuvem. Este guia para começar cobre por que o Home Assistant, as opções de instalação, as primeiras integrações, o painel, sua primeira automação e onde adicionar IA local depois.',
    metaDescription:
      'Tutorial de Home Assistant 2026 para iniciantes: instale em Pi, mini PC ou VM Windows/macOS/Linux, adicione integrações e crie sua primeira automação local.',
    twitterDescription:
      'Guia para começar com o Home Assistant: instale em uma Pi ou mini PC, adicione integrações, crie sua primeira automação local. O hub local-first.',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Pessoas configurando seu primeiro hub Home Assistant',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'home assistant começar',
      'home assistant configuração',
      'instalar home assistant',
      'home assistant raspberry pi vs mini pc',
      'home assistant guia iniciante',
    ],
    leadAnswerBlock:
      '**O Home Assistant é um software de casa inteligente local-first, gratuito e de código aberto, que você instala em uma Raspberry Pi ou mini PC — adicione integrações, crie um painel e controle dispositivos localmente sem nuvem.** Use o Home Assistant OS (HAOS) em hardware dedicado para o começo mais fácil.',
    quickAnswerTop: {
      pt: {
        question: 'Como começo com o Home Assistant?',
        answer:
          'Instale o Home Assistant OS em uma Raspberry Pi, um mini PC ou hardware dedicado do Home Assistant, abra a interface web e adicione integrações para seus dispositivos. Crie um painel, uma primeira automação e adicione um coordenador Zigbee ou Z-Wave para dispositivos locais. Os dispositivos locais são controlados localmente, sem necessidade de conta na nuvem.',
        bullets: [
          'Instale o Home Assistant OS (HAOS) para a configuração mais fácil',
          'Rode-o em uma Raspberry Pi (básico) ou mini PC (básico + IA local)',
          'Adicione integrações para seus dispositivos pela interface',
          'Adicione um coordenador Zigbee/Z-Wave para protocolos locais',
          'Crie um painel e uma primeira automação — tudo local',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Por que o Home Assistant', anchor: 'why-ha' },
      { label: 'Opções de instalação', anchor: 'install' },
      { label: 'Windows, macOS e Linux', anchor: 'install-desktop' },
      { label: 'Primeira inicialização', anchor: 'first-start' },
      { label: 'Primeiras integrações', anchor: 'integrations' },
      { label: 'O painel', anchor: 'dashboard' },
      { label: 'Sua primeira automação', anchor: 'automation' },
      { label: 'Adicionar IA depois', anchor: 'ai-later' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'O Home Assistant é um software de hub local-first, gratuito e de código aberto, que você instala em uma Pi ou mini PC para controlar dispositivos localmente sem nuvem.' },
      { type: 'plain-terms', content: 'O Home Assistant é o software que roda sua casa inteligente no seu próprio hardware em vez da nuvem de uma empresa. Você o instala em um computador pequeno, conecta seus dispositivos e cria painéis e automações. É a base de uma casa inteligente privada e local.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'O Home Assistant é gratuito, de código aberto e local-first — o hub de casa inteligente privado padrão',
          'Instale o Home Assistant OS (HAOS) em hardware dedicado para o começo mais fácil',
          'Uma Raspberry Pi dá conta do básico; um mini PC é melhor se você também quer IA local',
          'Adicione integrações pela interface; não é preciso programar para dispositivos comuns',
          'Adicione um coordenador Zigbee ou Z-Wave (pen drive USB) para protocolos locais',
          'Adicione um cérebro LLM local depois, quando dispositivos e automações já funcionarem',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: 'Por que o Home Assistant?',
        content:
          '**O Home Assistant é a base de uma casa inteligente local porque roda no seu próprio hardware, oferece suporte aos principais protocolos locais, como Zigbee, Z-Wave e Matter e mantém as automações funcionando offline.**',
        items: [
          'Local-first: o controle e as automações rodam sem a nuvem.',
          'Amplo suporte: milhares de integrações entre marcas e protocolos.',
          'Base para a IA local — veja [rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      install: {
        id: 'install',
        title: 'Qual opção de instalação você deve escolher?',
        content:
          '**Use o Home Assistant OS (HAOS) em hardware dedicado para a configuração mais simples, uma instalação em contêiner se você já roda um servidor, e escolha uma Raspberry Pi para o básico ou um mini PC se quiser IA local.** O HAOS inclui os apps (antes add-ons), que você provavelmente vai querer.',
        columns: ['Método de instalação', 'Dificuldade', 'Melhor para'],
        rows: [
          { 'Método de instalação': 'HAOS em dispositivo dedicado', 'Dificuldade': 'O mais fácil', 'Melhor para': 'A maioria; suporte completo a apps' },
          { 'Método de instalação': 'HAOS em Raspberry Pi', 'Dificuldade': 'Fácil', 'Melhor para': 'O básico, baixo consumo' },
          { 'Método de instalação': 'HAOS em mini PC', 'Dificuldade': 'Fácil', 'Melhor para': 'O básico + IA local' },
          { 'Método de instalação': 'Contêiner (Docker)', 'Dificuldade': 'Moderada', 'Melhor para': 'Servidores domésticos/NAS existentes' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Raspberry Pi vs. mini PC para o Home Assistant: um Pi cuida de painéis, automações e Zigbee/Z-Wave com baixo consumo; um mini PC acrescenta folga para um LLM local via Ollama, modelos de voz Whisper maiores e detecção de câmera Frigate na mesma máquina.',
        items: [
          'Para o dimensionamento de hardware incluindo um LLM local, veja [melhor hardware para uma casa inteligente local](/pt/smart-home/best-hardware-for-local-smart-home).',
          'Raspberry Pi: grave o cartão com o Raspberry Pi Imager (Other specific-purpose OS → Home automation → Home Assistant). Use um microSD de pelo menos 32 GB (A2 recomendado) e um cabo Ethernet na instalação.',
          'O Home Assistant Installer, um app de desktop para Windows, macOS e Linux que grava o HAOS em um cartão SD ou no disco de um mini PC, está em beta (1.0.0-beta.2, 2 de dezembro de 2026). Ele apaga a unidade de destino; o PromptQuorum não o testou. [Versões do instalador](https://github.com/home-assistant/installer/releases).',
          'Segurança: use o Home Assistant 2026.12.2 ou mais recente, lançado em 10 de dezembro de 2026 para corrigir vulnerabilidades críticas. [Blog do Home Assistant](https://www.home-assistant.io/blog/).',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: 'Instalando o Home Assistant no Windows, macOS ou Linux',
        content:
          '**No Windows e no macOS, o Home Assistant roda apenas como Home Assistant OS dentro de uma máquina virtual; o Linux pode rodar o HAOS ou a instalação Container diretamente.** O Home Assistant OS é um sistema operacional feito para automação residencial; um PC de mesa serve para testar, mas é um mau host 24/7.',
        items: [
          'Windows: crie uma máquina virtual UEFI no VirtualBox, VMware Workstation ou Hyper-V com pelo menos 2 GB de RAM e 2 vCPUs, anexe a imagem de disco do HAOS e configure a rede em modo bridge. O Hyper-V não repassa adaptadores USB Zigbee ou Z-Wave para a VM.',
          'macOS: use um hipervisor como o VirtualBox (Apple silicon usa a opção ARM de 64 bits) com a mesma configuração de rede em modo bridge.',
          'Linux: rode o HAOS em uma VM (por exemplo, KVM) ou use a instalação Container com Docker Compose. O Container não inclui apps (antes add-ons), então Thread e Z-Wave exigem configuração separada.',
          'Quando a VM iniciar, abra homeassistant.local em qualquer navegador (se falhar, acrescente a porta :8123 ou use o IP da VM); como o controle é feito pelo navegador, funciona em qualquer sistema operacional de desktop.',
          'Para uso contínuo, escolha um dispositivo dedicado — Home Assistant Green (preço recomendado US$ 199; no Brasil, os preços podem variar bastante devido a impostos de importação; 4 GB de RAM, 32 GB de armazenamento) ou um Raspberry Pi 4 ou 5 com pelo menos 2 GB de RAM — para que o hub continue funcionando quando seu PC entrar em suspensão. Veja [o guia oficial de instalação](https://www.home-assistant.io/installation/).',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: 'Como usar o Home Assistant pela primeira vez: abrir em homeassistant.local',
        content:
          '**Abra homeassistant.local em um navegador da mesma rede; se não carregar, tente homeassistant.local:8123 ou o endereço IP do aparelho.** Uma instalação Container abre na porta 8123 do host.',
        items: [
          'A primeira inicialização mostra “Preparing Home Assistant” e pode levar 20 minutos ou mais, conforme o hardware e a internet.',
          'Escolha “Criar minha casa inteligente” e crie a conta de proprietário. Ela fica no seu próprio aparelho e a senha não pode ser recuperada dentro do Home Assistant, então guarde-a bem.',
          'Defina a localização da casa ou restaure um backup existente.',
          'Se homeassistant.local não for encontrado: verifique se o computador e o Home Assistant estão na mesma rede ou VLAN, procure o IP no roteador e reserve-o.',
          'Para acesso fora de casa, use o Home Assistant Link ou uma VPN como o Tailscale.',
        ],
      },
      integrations: {
        id: 'integrations',
        title: 'Adicionar suas primeiras integrações',
        content:
          '**Adicione integrações em Configurações → Dispositivos e serviços; muitos dispositivos são detectados automaticamente na sua rede.** Para dispositivos Zigbee ou Z-Wave, adicione primeiro um coordenador.',
        items: [
          'A detecção automática encontra sozinha muitos dispositivos Wi-Fi e Matter.',
          'Adicione um coordenador Zigbee (e a integração ZHA ou Zigbee2MQTT) para dispositivos Zigbee — veja [protocolos da casa inteligente explicados](/pt/smart-home/smart-home-protocols-explained).',
          'Exponha apenas as entidades que você quer, especialmente antes de conectar voz ou IA.',
          'Desde a versão 2026.11, Configurações → Marketplace instala integrações, cartões de painel e temas da comunidade (substitui o HACS). O projeto Home Assistant não testa nem dá suporte a esses projetos.',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: 'O painel',
        content:
          '**O Home Assistant gera automaticamente um painel que você pode personalizar com cartões para seus dispositivos.** Comece pelo padrão e refine com o tempo.',
        items: [
          'O painel padrão lista seus dispositivos e áreas automaticamente.',
          'Adicione cartões para os controles que você mais usa.',
          'Crie visões por cômodo à medida que sua configuração cresce.',
          'Para criar o seu: Configurações → Painéis → Adicionar painel, toque no ícone de lápis, adicione uma visualização (layout Sections) e cartões. Faça backup antes de editar YAML.',
          'IA e painéis: as ferramentas de IA integradas podem configurar o painel de Energia e explicar automações, mas a documentação não descreve a criação de painéis gerais. Um modelo de IA pode redigir o YAML de um cartão para você colar em um cartão manual; confira cada ID de entidade. [Configurar com IA](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/).',
        ],
      },
      automation: {
        id: 'automation',
        title: 'Sua primeira automação',
        content:
          '**Crie uma automação simples em Configurações → Automações usando o editor visual, por exemplo acender uma luz ao pôr do sol.** Não é preciso programar para regras comuns.',
        numberedItems: [
          'Abra Configurações → Automações e cenas → Criar automação.',
          'Escolha um gatilho (horário, pôr do sol ou um estado de sensor).',
          'Escolha uma ação (acender uma luz, enviar uma notificação).',
          'Salve e teste, depois refine.',
          'Para regras contextuais depois, veja [automações de IA com um LLM local](/pt/smart-home/ai-automations-local-llm).',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'As 4 etapas da sua primeira automação no Home Assistant: criar a automação, escolher um gatilho (horário, pôr do sol ou estado de sensor), escolher uma ação (acender uma luz ou enviar uma notificação) e depois salvar e testar — tudo no editor visual, sem programação.',
      },
      aiLater: {
        id: 'ai-later',
        title: 'Adicionar IA depois',
        content:
          '**Quando o básico funcionar, adicione um LLM local como agente de conversa — mas faça isso depois que seus dispositivos e automações estiverem estáveis.** Os guias abaixo explicam a configuração do Ollama.',
        items: [
          'Conecte um modelo local pela [integração do Ollama](/pt/smart-home/home-assistant-ollama-integration).',
          'Para a instalação do Ollama e a escolha do modelo, veja [como instalar o Ollama](/pt/local-llms/how-to-install-ollama) (entre clusters).',
          'Adicione um front-end de voz local com [o guia do assistente de voz local](/pt/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Raspberry Pi ou mini PC para o Home Assistant?', a: 'Uma Raspberry Pi roda bem o Home Assistant para o uso típico de casa inteligente. Escolha um mini PC se você também quiser rodar um LLM local, modelos Whisper maiores ou detecção de câmeras com Frigate na mesma máquina, pois precisam de mais processamento.' },
          { q: 'O Home Assistant é gratuito?', a: 'Sim. O Home Assistant é gratuito e de código aberto. Você paga apenas pelo hardware em que roda e por extras opcionais como o Home Assistant Link (antes Home Assistant Cloud) para acesso remoto: US$ 6,50 por mês ou US$ 65 por ano, com 31 dias de teste (preço no site do fornecedor, dezembro de 2026). O controle local básico não precisa de assinatura.' },
          { q: 'Preciso programar para usar o Home Assistant?', a: 'Não. As configurações, painéis e automações comuns são criados por uma interface gráfica. A configuração YAML está disponível para automações avançadas, mas é opcional para começar.' },
          { q: 'O Home Assistant pode rodar IA?', a: 'Sim. O Home Assistant se integra ao Ollama para que um modelo local atue como agente de conversa, e suporta voz local com Whisper e Piper. Rodar isso em um mini PC mantém tudo local. Veja o guia da integração do Ollama para configurar.' },
          { q: 'Posso instalar o Home Assistant no Windows ou no macOS?', a: 'Sim, mas apenas como Home Assistant OS dentro de uma máquina virtual (VirtualBox, VMware ou Hyper-V no Windows). Dê à VM pelo menos 2 GB de RAM e 2 vCPUs, inicialização UEFI e rede em modo bridge. O Linux também pode rodar a instalação Container diretamente.' },
          { q: 'O que é o Home Assistant OS?', a: 'O Home Assistant OS (HAOS) é um sistema operacional mínimo criado apenas para rodar o Home Assistant. Inclui apps, backups e atualizações com um clique, e é o tipo de instalação que o Home Assistant recomenda para a maioria dos usuários.' },
          { q: 'O que é o Home Assistant e como funciona?', a: 'O Home Assistant é um software gratuito e de código aberto que roda no seu próprio hardware. Integrações conectam seus dispositivos, que você controla e automatiza por um painel no navegador ou no app Companion. As automações rodam no próprio aparelho, então os dispositivos locais continuam funcionando sem internet.' },
          { q: 'Qual hardware o Home Assistant suporta e quais são os requisitos mínimos?', a: 'Home Assistant Green, Raspberry Pi 4 ou 5 (pelo menos 2 GB de RAM e microSD de 32 GB ou mais), placas ODROID, PCs x86-64 genéricos e máquinas virtuais (mínimo de 2 GB de RAM e 2 vCPUs). A instalação Container exige Docker.' },
          { q: 'Por que homeassistant.local não abre?', a: 'Tente homeassistant.local:8123, depois homeassistant e então o IP mostrado no roteador. O nome .local costuma falhar quando o computador está em outra rede ou VLAN, ou quando outro aparelho usa o mesmo nome.' },
          { q: 'A IA pode criar um painel do Home Assistant?', a: 'Em parte. As ferramentas de IA integradas podem configurar o painel de Energia, mas a documentação não descreve a criação de painéis gerais. Um modelo de IA pode escrever o YAML de cartões para você colar e conferir. O PromptQuorum não testou isso.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[O guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide) — o stack local-first completo',
          '[Conectar o Ollama ao Home Assistant](/pt/smart-home/home-assistant-ollama-integration) — adicionar um agente de IA local',
          '[Melhor hardware para uma casa inteligente local](/pt/smart-home/best-hardware-for-local-smart-home) — escolha a máquina certa',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) — entre clusters: rodar um modelo local',
          '[Melhores kits de solar de varanda 2026](/pt/balcony-solar/best-balcony-solar-kits-2026) — adicione monitoramento solar à sua configuração do Home Assistant',
          '[Painel de Energia do Home Assistant: guia completo de configuração (2026)](/pt/smart-home/home-assistant-energy-dashboard-guide) — acompanhe e visualize o consumo de energia da sua casa',
          '[Sucessor do Home Assistant Green 2027: esperar ou comprar?](/pt/smart-home/home-assistant-green-successor) — se você ainda está escolhendo um hub, verifique primeiro se um sucessor está a caminho',
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Local-First Smart Home',
    designSkin: 'hub',
    heroImage: '/images/home-assistant-getting-started-overview-hero-zh.webp',
    title: 'Home Assistant：完整入门指南（2026）',
    seoTitle: 'Home Assistant 2026 完整入门指南：安装与本地自动化',
    intro:
      'Home Assistant 是一款本地优先的智能家居中枢：把它装在 Raspberry Pi 或迷你 PC 上，添加集成，并在无云端的情况下控制本地设备。本入门指南讲解为何选 Home Assistant、安装方式、首批集成、仪表盘、你的第一条自动化，以及以后在哪里添加本地 AI。',
    metaDescription:
      'Home Assistant 2026 入门教程：安装到树莓派、迷你主机或 Windows/macOS/Linux 虚拟机，添加集成并创建第一个本地自动化。',
    twitterDescription:
      'Home Assistant 入门指南：装在 Pi 或迷你 PC 上，添加集成，创建你的第一条本地自动化。本地优先中枢。',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate',
    audience: '首次搭建 Home Assistant 中枢的人',
    primaryTerm: 'Home Assistant getting started',
    targetKeywords: [
      'home assistant 入门',
      'home assistant 配置',
      '安装 home assistant',
      'home assistant raspberry pi 对 迷你pc',
      'home assistant 新手 指南',
    ],
    leadAnswerBlock:
      '**Home Assistant 是免费、开源、本地优先的智能家居软件，你把它装在 Raspberry Pi 或迷你 PC 上——添加集成、创建仪表盘，并在无云端的情况下本地控制设备。** 要最简单地起步，就在专用硬件上使用 Home Assistant OS（HAOS）。',
    quickAnswerTop: {
      zh: {
        question: '我该如何开始使用 Home Assistant？',
        answer:
          '在 Raspberry Pi、迷你 PC 或专用 Home Assistant 硬件上安装 Home Assistant OS，打开网页界面，为你的设备添加集成。创建仪表盘、第一条自动化，并为本地设备添加一个 Zigbee 或 Z-Wave 协调器。本地设备在本地控制，无需云端账户。',
        bullets: [
          '安装 Home Assistant OS（HAOS）以获得最简单的配置',
          '在 Raspberry Pi（基础）或迷你 PC（基础 + 本地 AI）上运行',
          '从界面为你的设备添加集成',
          '为本地协议添加 Zigbee/Z-Wave 协调器',
          '创建仪表盘和第一条自动化——全部本地',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '为何选 Home Assistant', anchor: 'why-ha' },
      { label: '安装方式', anchor: 'install' },
      { label: 'Windows、macOS 和 Linux', anchor: 'install-desktop' },
      { label: '首次启动', anchor: 'first-start' },
      { label: '首批集成', anchor: 'integrations' },
      { label: '仪表盘', anchor: 'dashboard' },
      { label: '你的第一条自动化', anchor: 'automation' },
      { label: '以后再加 AI', anchor: 'ai-later' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant 是免费、开源、本地优先的中枢软件，装在 Pi 或迷你 PC 上即可在无云端的情况下本地控制设备。' },
      { type: 'plain-terms', content: 'Home Assistant 是让你的智能家居运行在你自己硬件上、而非企业云端的软件。你把它装在一台小电脑上，连接设备，创建仪表盘和自动化。它是私密、本地智能家居的基础。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          'Home Assistant 免费、开源、本地优先——私密智能家居中枢的标准',
          '要最简单地起步，就在专用硬件上安装 Home Assistant OS（HAOS）',
          'Raspberry Pi 可应付基础；若还想要本地 AI，迷你 PC 更好',
          '从界面添加集成；常见设备无需编程',
          '为本地协议添加一个 Zigbee 或 Z-Wave 协调器（USB 接收器）',
          '等设备和自动化跑通后，再添加本地 LLM 大脑',
        ],
      },
      whyHa: {
        id: 'why-ha',
        title: '为何选 Home Assistant？',
        content:
          '**Home Assistant 是本地智能家居的基础，因为它运行在你自己的硬件上、支持 Zigbee、Z-Wave、Matter 等主要本地协议，并让自动化离线持续运行。**',
        items: [
          '本地优先：控制和自动化都在无云端的情况下运行。',
          '广泛支持：跨品牌和协议的数千项集成。',
          '本地 AI 的基础——参见[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide)。',
        ],
      },
      install: {
        id: 'install',
        title: '你该选择哪种安装方式？',
        content:
          '**要最简单的配置就在专用硬件上用 Home Assistant OS（HAOS）；若你已在运行服务器就用容器安装；基础用途选 Raspberry Pi，想要本地 AI 选迷你 PC。** HAOS 包含你很可能用得到的应用（原加载项）。',
        columns: ['安装方式', '难度', '最适合'],
        rows: [
          { '安装方式': '专用设备上的 HAOS', '难度': '最简单', '最适合': '多数人；完整支持应用' },
          { '安装方式': 'Raspberry Pi 上的 HAOS', '难度': '简单', '最适合': '基础、低功耗' },
          { '安装方式': '迷你 PC 上的 HAOS', '难度': '简单', '最适合': '基础 + 本地 AI' },
          { '安装方式': '容器（Docker）', '难度': '中等', '最适合': '既有的家庭服务器/NAS' },
        ],
        image: '/images/home-assistant-getting-started-pi-vs-mini-pc-en.svg',
        imageCaption: 'Home Assistant 的 Raspberry Pi 与迷你 PC 对比：Pi 以低功耗处理仪表盘、自动化和 Zigbee/Z-Wave；迷你 PC 则为通过 Ollama 运行本地 LLM、更大的 Whisper 语音模型以及 Frigate 摄像头检测预留了余量，且可在同一台设备上运行。',
        items: [
          '关于含本地 LLM 的硬件规模选择，参见[本地智能家居的最佳硬件](/zh/smart-home/best-hardware-for-local-smart-home)。',
          'Raspberry Pi：用 Raspberry Pi Imager 写卡（Other specific-purpose OS → Home automation → Home Assistant）。使用至少 32 GB 的 microSD 卡（建议 A2），安装时接网线。',
          'Home Assistant Installer 是面向 Windows、macOS 和 Linux 的桌面应用，可把 HAOS 写入 SD 卡或迷你 PC 的硬盘，目前为测试版（1.0.0-beta.2，2026 年 12 月 2 日）。它会清空目标磁盘；PromptQuorum 尚未测试。[安装器版本发布](https://github.com/home-assistant/installer/releases)。',
          '安全：请使用 2026.12.2 或更高版本的 Home Assistant，该版本于 2026 年 12 月 10 日发布，修复了严重漏洞。[Home Assistant 博客](https://www.home-assistant.io/blog/)。',
        ],
      },
      installDesktop: {
        id: 'install-desktop',
        title: '在 Windows、macOS 或 Linux 上安装 Home Assistant',
        content:
          '**在 Windows 和 macOS 上，Home Assistant 只能以 Home Assistant OS 的形式运行在虚拟机中；Linux 可以直接运行 HAOS 或 Container 安装。** Home Assistant OS 是专为家庭自动化打造的操作系统；台式机适合测试，但不适合作为 24/7 运行的主机。',
        items: [
          'Windows：在 VirtualBox、VMware Workstation 或 Hyper-V 中创建至少 2 GB 内存、2 个 vCPU 的 UEFI 虚拟机，挂载 HAOS 磁盘镜像，并将网络设置为桥接。Hyper-V 无法把 USB 的 Zigbee 或 Z-Wave 适配器直通给虚拟机。',
          'macOS：使用 VirtualBox 等虚拟化软件（Apple 芯片选择 ARM 64 位选项），网络同样设置为桥接。',
          'Linux：在虚拟机（例如 KVM）中运行 HAOS，或使用 Docker Compose 的 Container 安装。Container 不含应用（原称加载项），因此 Thread 和 Z-Wave 需要另行配置。',
          '虚拟机启动后，在任意浏览器中打开 homeassistant.local（打不开时加端口 :8123，或使用虚拟机的 IP 地址）；由于通过浏览器控制，它可在任何桌面操作系统上使用。',
          '若要长期运行，请选择专用设备——Home Assistant Green（建议售价 199 美元，4 GB 内存，32 GB 存储）或至少 2 GB 内存的 Raspberry Pi 4 或 5——这样即使电脑休眠，中枢也能持续运行。参见[官方安装指南](https://www.home-assistant.io/installation/)。',
        ],
      },
      firstStart: {
        id: 'first-start',
        title: '首次启动教程：如何通过 homeassistant.local 打开 Home Assistant？',
        content:
          '**在同一网络的浏览器中打开 homeassistant.local；打不开时试试 homeassistant.local:8123 或设备的 IP 地址。** Container 安装通过主机的 8123 端口访问。',
        items: [
          '首次启动会显示“Preparing Home Assistant”，视硬件和网络情况可能需要 20 分钟或更久。',
          '选择“创建我的智能家居”并建立所有者账户。账户保存在你自己的设备上，密码无法在 Home Assistant 内找回，请妥善保管。',
          '设置家庭位置，或改为恢复已有备份。',
          '无法解析 homeassistant.local 时：确认电脑和 Home Assistant 在同一网络或 VLAN，在路由器中查到 IP 并固定。',
          '在外访问可使用 Home Assistant Link 或 Tailscale 之类的 VPN。',
        ],
      },
      integrations: {
        id: 'integrations',
        title: '添加你的首批集成',
        content:
          '**在 设置 → 设备与服务 中添加集成；许多设备会在你的网络上被自动发现。** 对 Zigbee 或 Z-Wave 设备，先添加一个协调器。',
        items: [
          '自动发现会自行找到许多 Wi-Fi 和 Matter 设备。',
          '为 Zigbee 设备添加一个 Zigbee 协调器（以及 ZHA 或 Zigbee2MQTT 集成）——参见[智能家居协议详解](/zh/smart-home/smart-home-protocols-explained)。',
          '尤其在接入语音或 AI 之前，只暴露你想要的实体。',
          '自 2026.11 版起，可在设置 → Marketplace 安装社区集成、仪表盘卡片和主题（取代 HACS）。这些社区项目不经 Home Assistant 项目测试，也不受其支持。',
        ],
      },
      dashboard: {
        id: 'dashboard',
        title: '仪表盘',
        content:
          '**Home Assistant 会自动生成一个仪表盘，你可以用设备卡片来定制。** 从默认开始，随时间逐步打磨。',
        items: [
          '默认仪表盘会自动列出你的设备和区域。',
          '为你最常用的控制添加卡片。',
          '随着配置增长，按房间创建视图。',
          '自建仪表盘：设置 → 仪表盘 → 添加仪表盘，点击铅笔图标，添加视图（Sections 布局）和卡片。编辑 YAML 前先备份。',
          'AI 与仪表盘：内置 AI 工具可以配置能源仪表盘、解释自动化，但官方文档没有说明可以创建一般仪表盘。可让 AI 模型起草卡片 YAML，再粘贴到手动卡片中，并逐一核对实体 ID。[用 AI 配置](https://www.home-assistant.io/common-tasks/general/configuring-with-ai/)。',
        ],
      },
      automation: {
        id: 'automation',
        title: '你的第一条自动化',
        content:
          '**在 设置 → 自动化 中用可视化编辑器创建一条简单自动化，例如日落时开灯。** 常见规则无需编程。',
        numberedItems: [
          '打开 设置 → 自动化与场景 → 创建自动化。',
          '选择一个触发器（时间、日落或某个传感器状态）。',
          '选择一个动作（开灯、发送通知）。',
          '保存并测试，然后再打磨。',
          '关于以后基于情境的规则，参见[用本地LLM实现AI自动化](/zh/smart-home/ai-automations-local-llm)。',
        ],
        image: '/images/home-assistant-getting-started-automation-steps-en.svg',
        imageCaption: 'Home Assistant 首条自动化的 4 个步骤：创建自动化、选择触发器（时间、日落或传感器状态）、选择动作（开灯或发送通知），然后保存并测试——全程在可视化编辑器中完成，无需编程。',
      },
      aiLater: {
        id: 'ai-later',
        title: '以后再加 AI',
        content:
          '**等基础跑通后，再把本地 LLM 作为对话代理加入——但要在你的设备和自动化稳定之后。** Ollama 的配置见下面链接的指南。',
        items: [
          '通过 [Ollama 集成](/zh/smart-home/home-assistant-ollama-integration) 接入一个本地模型。',
          '关于 Ollama 的安装与模型选择，参见[如何安装 Ollama](/zh/local-llms/how-to-install-ollama)（跨集群）。',
          '用[本地语音助手指南](/zh/smart-home/local-voice-assistant-smart-home)添加一个本地语音前端。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Home Assistant 该用 Raspberry Pi 还是迷你 PC？', a: 'Raspberry Pi 在典型的智能家居用途中能很好地运行 Home Assistant。如果你还想在同一台机器上运行本地 LLM、更大的 Whisper 模型或 Frigate 摄像头检测，就选迷你 PC，因为它们需要更多算力。' },
          { q: 'Home Assistant 免费吗？', a: '是的。Home Assistant 免费且开源。你只为运行它的硬件以及可选附加项付费，例如用于远程访问的 Home Assistant Link（原 Home Assistant Cloud）：每月 6.50 美元或每年 65 美元，可试用 31 天（2026 年 12 月官网价格）。本地核心控制无需订阅。' },
          { q: '使用 Home Assistant 需要编程吗？', a: '不需要。常见的配置、仪表盘和自动化都通过图形界面创建。高级自动化可用 YAML 配置，但入门时是可选的。' },
          { q: 'Home Assistant 能运行 AI 吗？', a: '能。Home Assistant 与 Ollama 集成，可让本地模型充当对话代理，并通过 Whisper 和 Piper 支持本地语音。在迷你 PC 上运行这些可保持一切本地。配置参见 Ollama 集成指南。' },
          { q: '可以在 Windows 或 macOS 上安装 Home Assistant 吗？', a: '可以，但只能以 Home Assistant OS 的形式运行在虚拟机中（Windows 上可用 VirtualBox、VMware 或 Hyper-V）。请给虚拟机分配至少 2 GB 内存、2 个 vCPU、UEFI 启动和桥接网络。Linux 也可以直接运行 Container 安装。' },
          { q: '什么是 Home Assistant OS？', a: 'Home Assistant OS（HAOS）是专为运行 Home Assistant 而打造的精简操作系统。它包含应用、备份和一键更新，是 Home Assistant 向大多数用户推荐的安装方式。' },
          { q: 'Home Assistant 是什么？如何工作？', a: 'Home Assistant 是运行在你自己硬件上的免费开源软件。通过集成连接设备，在浏览器或 Companion 应用的仪表盘上控制和自动化。自动化在 Home Assistant 设备本机运行，因此本地设备断网后仍可工作。' },
          { q: 'Home Assistant 支持哪些硬件平台？安装要求是什么？', a: '支持 Home Assistant Green、Raspberry Pi 4 或 5（至少 2 GB 内存、32 GB 以上 microSD 卡）、ODROID 开发板、通用 x86-64 电脑，以及虚拟机（至少 2 GB 内存和 2 个 vCPU）。Container 安装需要 Docker。' },
          { q: '为什么打不开 homeassistant.local？', a: '依次尝试 homeassistant.local:8123、homeassistant 和路由器中显示的 IP 地址。电脑处于其他网络或 VLAN，或另有设备使用同一名称时，.local 名称常常失效。' },
          { q: 'AI 能创建 Home Assistant 仪表盘吗？', a: '部分可以。内置 AI 工具能配置能源仪表盘，但官方文档没有说明可创建一般仪表盘。可以让 AI 模型编写卡片 YAML，粘贴后自行检查。PromptQuorum 尚未测试。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide) — 完整的本地优先堆栈',
          '[把 Ollama 连接到 Home Assistant](/zh/smart-home/home-assistant-ollama-integration) — 添加本地 AI 代理',
          '[本地智能家居的最佳硬件](/zh/smart-home/best-hardware-for-local-smart-home) — 选对机器',
          '[如何安装 Ollama](/zh/local-llms/how-to-install-ollama) — 跨集群：运行本地模型',
          '[2026年最佳阳台太阳能套件](/zh/balcony-solar/best-balcony-solar-kits-2026) — 为您的 Home Assistant 添加太阳能监控',
          '[Home Assistant能源仪表盘：完整设置指南（2026年）](/zh/smart-home/home-assistant-energy-dashboard-guide) — 追踪并可视化家庭能源使用情况',
          '[Home Assistant Green 新一代 2027：该等还是现在买？](/zh/smart-home/home-assistant-green-successor) — 如果你仍在选择智能家居中枢，先确认是否有新一代产品',
        ],
      },
    },
  },
}
