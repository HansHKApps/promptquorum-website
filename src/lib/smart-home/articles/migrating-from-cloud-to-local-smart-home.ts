import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    last_full_refresh: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-en.webp',
    title: 'How to Migrate from a Cloud Smart Home to Local Control (2026)',
    seoTitle: 'Migrate Alexa to Home Assistant: Local Control (2026)',
    intro:
      'Migrating from a cloud smart home to local control means auditing your cloud dependencies, moving devices to a local hub, and retiring cloud assistants. This step-by-step guide shows how to audit, which devices can go local, when to replace versus re-pair, how to move to Home Assistant, and how to add a local voice assistant in place of Alexa or Google.',
    metaDescription:
      'Move from Alexa or Google to Home Assistant: audit cloud dependencies, keep your devices, rebuild routines and add local voice. Step by step.',
    twitterDescription:
      'Move from Alexa/Google to a local smart home: audit cloud dependencies, re-pair or replace devices, switch to Home Assistant, add local voice.',
    readTime: '12 min read',
    educationalLevel: 'Intermediate',
    audience: 'Existing cloud smart home users moving to local control',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'migrate from alexa to home assistant',
      'cloud to local smart home',
      'replace alexa with home assistant',
      'move smart home to local',
      'leave google home',
    ],
    leadAnswerBlock:
      '**Migrate by auditing your cloud dependencies, moving local-capable devices to Home Assistant (re-pairing where possible, replacing where not), and retiring Alexa or Google in favour of a local voice assistant.** Do it room by room so the home keeps working throughout.',
    quickAnswerTop: {
      en: {
        question: 'How do I migrate from a cloud smart home to local control?',
        answer:
          'List your devices and which depend on a cloud, move local-capable devices (Zigbee, Z-Wave, Matter, local Wi-Fi) onto Home Assistant by re-pairing them, replace cloud-only devices over time, and retire Alexa or Google by adding a local voice assistant. Migrate gradually, one room at a time.',
        bullets: [
          'Audit which devices depend on a vendor cloud',
          'Re-pair local-capable devices to Home Assistant',
          'Replace cloud-only devices gradually',
          'Add local voice to replace Alexa/Google',
          'Migrate room by room to avoid downtime',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Audit Cloud Dependencies', anchor: 'audit' },
      { label: 'Which Devices Can Go Local', anchor: 'which-local' },
      { label: 'Replace vs Re-pair', anchor: 'replace-repair' },
      { label: 'Move to Home Assistant', anchor: 'move-ha' },
      { label: 'Rebuild Routines', anchor: 'routines' },
      { label: 'Retire Alexa/Google', anchor: 'retire' },
      { label: 'Add Local Voice', anchor: 'local-voice' },
      { label: 'New Phone', anchor: 'new-phone' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Migrate to local by auditing cloud dependencies, re-pairing local-capable devices to Home Assistant, replacing cloud-only ones, and adding local voice.' },
      { type: 'plain-terms', content: 'Switching from a cloud smart home to a local one does not mean throwing everything out. Many devices already speak local protocols and just need re-pairing to a local hub. You replace the cloud-only ones over time and swap your cloud voice assistant for a local one.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Start by auditing which devices depend on a vendor cloud',
          'Local-capable devices (Zigbee, Z-Wave, Matter, local Wi-Fi) can re-pair to Home Assistant',
          'Replace cloud-only devices gradually rather than all at once',
          'Move control and automations onto a local Home Assistant hub',
          'Retire Alexa/Google by adding a local voice assistant',
          'Migrate room by room so the home keeps working throughout',
        ],
      },
      audit: {
        id: 'audit',
        title: 'Audit Your Cloud Dependencies',
        content:
          '**List every device and note which need a vendor cloud to function.** This tells you what can re-pair locally and what must be replaced.',
        numberedItems: [
          'Inventory your devices by room and brand.',
          'Note the protocol each uses (Zigbee, Z-Wave, Matter, Wi-Fi).',
          'Flag devices that require a cloud account for basic control.',
          'Identify which automations currently run in a vendor cloud.',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: 'Which Devices Can Go Local',
        content:
          '**Devices using Zigbee, Z-Wave, Matter, or a local Wi-Fi API can move to local control; cloud-only devices generally cannot without replacement.** Check the protocol first.',
        items: [
          'Zigbee and Z-Wave devices re-pair to a coordinator on your hub.',
          'Matter devices can commission to a local controller — see [Matter local control](/smart-home/matter-local-control-guide).',
          'Local-Wi-Fi devices with a documented local API can be controlled locally.',
          'A Matter device already set up in Apple Home or Google Home can be shared to Home Assistant without removing it first — see [the Home Assistant Matter documentation](https://www.home-assistant.io/integrations/matter/). The Matter Server app is officially supported only on Home Assistant OS.',
          'You do not always have to re-pair: a Philips Hue Bridge can stay in place and connect through the [Hue integration](https://www.home-assistant.io/integrations/hue/), which works locally.',
          'Z-Wave devices are built for one radio region and end devices cannot be switched, so check the region before reusing or buying them — see [Home Assistant on Z-Wave](https://www.home-assistant.io/docs/z-wave/).',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: 'Replace vs Re-pair',
        content:
          '**Re-pair local-capable devices to your hub; replace cloud-only devices over time as budget allows.** Prioritise replacing the highest-privacy-risk cloud devices first.',
        columns: ['Device type', 'Can go local?', 'How' ],
        rows: [
          { 'Device type': 'Zigbee/Z-Wave bulbs & sensors', 'Can go local?': 'Yes', 'How': 'Re-pair to a coordinator on the hub' },
          { 'Device type': 'Matter devices', 'Can go local?': 'Yes', 'How': 'Commission to a local controller' },
          { 'Device type': 'Local-Wi-Fi devices (local API)', 'Can go local?': 'Yes', 'How': 'Add via integration' },
          { 'Device type': 'Cloud-only cameras', 'Can go local?': 'Often no', 'How': 'Replace with local RTSP + Frigate' },
          { 'Device type': 'Cloud voice assistants', 'Can go local?': 'Replace', 'How': 'Add local voice assistant' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'Move to Home Assistant',
        content:
          '**Set up Home Assistant as your local hub and migrate devices and automations onto it.** This becomes the control plane that replaces the vendor cloud.',
        items: [
          'Install Home Assistant and add a Zigbee/Z-Wave coordinator — see [Home Assistant getting started](/smart-home/home-assistant-getting-started).',
          'Re-pair devices and rebuild automations locally.',
          'Confirm everything works offline before retiring cloud services.',
        ],
      },
      routines: {
        id: 'routines',
        title: 'Rebuild Your Alexa or Google Routines',
        content:
          '**Plan on rebuilding routines by hand: moving a device to a new hub does not bring its cloud routines with it.** Home Assistant automations are the replacement.',
        items: [
          'Before changing anything, write down each routine: what triggers it, what it does, and at what time.',
          'Rebuild one routine at a time as a Home Assistant automation and test it with the real devices.',
          'Switch off the old routine only after the new one works; delete it later.',
        ],
      },
      retire: {
        id: 'retire',
        title: 'Retire Alexa/Google',
        content:
          '**Once local control and a local voice assistant work, retire the cloud assistants and accounts.** Do this last so you keep voice control during the transition.',
        items: [
          'Verify local control covers what you used Alexa/Google for.',
          'Remove devices from the vendor apps and disable the accounts.',
          'Keep deterministic safety automations on the local hub.',
          'If you close down Alexa, delete the voice history first: in the Alexa app open Alexa Privacy and review your history — see [Amazon help](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW).',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: 'Add Local Voice',
        content:
          '**Replace cloud voice with a local assistant so you keep hands-free control without the cloud.** This is the final step of a full migration.',
        items: [
          'Build a local voice assistant with Assist + Whisper + Piper — see [the local voice assistant guide](/smart-home/local-voice-assistant-smart-home).',
          'Add a local LLM for natural-language understanding — see [running your smart home on a local LLM](/smart-home/local-llm-smart-home-complete-guide).',
          'For the full destination state, see [the complete local smart home guide](/smart-home/local-smart-home-complete-guide).',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: 'Upgrading the Phone That Runs Your Smart Home',
        content:
          '**Your devices pair to your hub, not to your phone, so a new phone does not mean re-pairing everything — you sign the new phone in again and re-grant a few permissions.** The exception is any ecosystem that ties the home to a phone-platform account.',
        items: [
          'Zigbee, Z-Wave and Thread devices stay paired to the coordinator or border router on your hub; the phone is only a remote control.',
          'Home Assistant: install the Companion app on the new phone, sign in with your Home Assistant credentials, choose a device name, and re-grant location and notification permissions — see [Companion app setup](https://companion.home-assistant.io/docs/getting_started/).',
          'Remove the old phone\'s entry under the Mobile App integration and from your Person entity, otherwise duplicate sensors and location glitches can appear — see [Companion app troubleshooting](https://companion.home-assistant.io/docs/troubleshooting/faqs).',
          'Apple Home: Matter pairings sync through iCloud Keychain, so sign in with the same Apple Account; iPhone 15 Pro or later can control Thread accessories without a hub, but a home hub such as a HomePod mini or Apple TV is still the recommended setup — see [Apple: pair and manage Matter accessories](https://support.apple.com/en-us/102135).',
          'Vendor cloud apps: sign in with the same vendor account; the devices belong to the account, not the phone.',
          'Switching from iPhone to Android is different: the Apple Home app is not available on Android, and moving a Matter device between ecosystems means generating a new pairing code in the current app or removing and re-commissioning it. A hub-based setup like Home Assistant avoids this.',
          'Keep the old phone until the new one controls everything, and do not factory-reset it before then.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Can I keep my existing devices?', a: 'Many of them, yes. Devices using Zigbee, Z-Wave, Matter, or a local Wi-Fi API can re-pair to a local hub like Home Assistant. Only cloud-only devices that require a vendor account for basic control need replacing over time.' },
          { q: 'What can\'t go local?', a: 'Cloud-only devices that depend entirely on a vendor cloud — often some cameras, doorbells, and proprietary ecosystems — generally cannot go local and need replacing with local-capable alternatives such as RTSP cameras paired with Frigate.' },
          { q: 'How long does migration take?', a: 'It varies with the size of your setup, but migrating room by room spreads the work and avoids downtime. As a rough estimate, a small setup can move its core hub and a few rooms in a weekend, then replace cloud-only devices gradually over weeks.' },
          { q: 'Do I lose voice control when I migrate?', a: 'No, if you add a local voice assistant before retiring the cloud one. A local stack of Assist, Whisper, and Piper, optionally with a local LLM, replaces Alexa or Google for hands-free control without the cloud.' },
          { q: 'Do I need to re-pair my smart home devices when I get a new phone?', a: 'Usually not. Devices are paired to your hub or home account, not to the phone, so you install the app on the new phone and sign in again. With Home Assistant you also re-grant location and notification permissions and remove the old phone\'s device entry; switching between iPhone and Android is the case that can require re-commissioning.' },
          { q: 'If I switch from Alexa to Google Home or Apple Home instead, can I keep my devices?', a: 'Often, but nothing moves on its own. A Matter device can be shared from one app to another with a setup code. Other devices work only if the new platform supports their brand, after you link that account again. Rooms and routines have to be set up again.' },
          { q: 'I am leaving Alexa for a HomePod mini 2. How do I move my devices?', a: 'HomePod mini 2 (announced October 2026, $149 in the US) is an Apple Home speaker, so devices need to support Apple Home or Matter. Add Matter devices with a setup code from their current app, then rebuild scenes and automations in the Home app. Home Assistant can bridge other devices into Apple Home with its HomeKit Bridge. Siri is still a vendor assistant, not a local one.' },
          { q: 'Do my routines transfer automatically to a new hub or assistant?', a: 'Do not count on it. Write down each routine, rebuild it in the new system, test it, and only then switch off the old one.' },
          { q: 'Can I keep using Alexa while I migrate to Home Assistant?', a: 'Yes. Home Assistant can expose devices to Alexa, either through the paid Home Assistant Link service (formerly Home Assistant Cloud) or a self-built skill, which takes considerable effort. Voice commands still go through Amazon, so treat this as a bridge, not the local end state.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant: Matter integration](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Z-Wave](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant: Philips Hue integration](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant: Alexa Smart Home skill](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant: HomeKit Bridge](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant 2026.12 release notes](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Companion app: getting started](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple: pair and manage Matter accessories](https://support.apple.com/en-us/102135)',
          '[Apple: HomePod mini 2 announcement](https://www.apple.com/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon: manage Alexa voice recordings](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Home Assistant: Getting-Started Guide](/smart-home/home-assistant-getting-started) — set up the destination hub',
          '[The Complete Guide to a Local Smart Home](/smart-home/local-smart-home-complete-guide) — the end state',
          '[Build a Fully Local Voice Assistant](/smart-home/local-voice-assistant-smart-home) — replace Alexa/Google',
          '[Matter & Local Control](/smart-home/matter-local-control-guide) — commission devices locally',
          '[Smart Home Ecosystems Compared](/smart-home/smart-home-ecosystems-compared) — choose the platform you are moving to',
        ],
      },
    },
    schemaExtras: { inLanguage: 'en' },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-ar.webp',
    title: 'كيفية الانتقال من منزل ذكي سحابي إلى التحكم المحلي (⁨2026⁩)',
    seoTitle: 'الانتقال إلى ⁨Home Assistant 2026⁩: تحكم محلي',
    intro:
      'الانتقال من منزل ذكي سحابي إلى التحكم المحلي يعني مراجعة اعتمادياتك السحابية، ونقل الأجهزة إلى مركز محلي، وإيقاف المساعدات السحابية. يوضح هذا الدليل خطوة بخطوة كيفية المراجعة، والأجهزة التي يمكن أن تصبح محلية، ومتى تستبدل مقابل إعادة الإقران، وكيفية الانتقال إلى Home Assistant، وكيفية إضافة مساعد صوتي محلي بدلًا من Alexa أو Google.',
    metaDescription:
      '4 خطوات للانتقال من Alexa وGoogle إلى Home Assistant: راجع الاعتماديات السحابية، أعِد إقران الأجهزة، أضِف صوتًا محليًا. دليل خطوة بخطوة.',
    twitterDescription:
      'الانتقال من Alexa/Google إلى منزل ذكي محلي: مراجعة الاعتماديات السحابية، وإعادة إقران الأجهزة أو استبدالها، والتحويل إلى Home Assistant، وإضافة صوت محلي.',
    readTime: '12 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'مستخدمو المنزل الذكي السحابي الحاليون الذين ينتقلون إلى التحكم المحلي',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'الانتقال من alexa إلى home assistant',
      'منزل ذكي سحابي إلى محلي',
      'استبدال alexa بـ home assistant',
      'نقل المنزل الذكي إلى محلي',
      'مغادرة google home',
    ],
    leadAnswerBlock:
      '**انتقل بمراجعة اعتمادياتك السحابية، ونقل الأجهزة القادرة على العمل محليًا إلى Home Assistant (إعادة إقران حيثما أمكن، واستبدال حيثما تعذَّر)، وإيقاف Alexa أو Google لصالح مساعد صوتي محلي.** افعل ذلك غرفةً تلو الأخرى حتى يبقى المنزل يعمل طوال الانتقال.',
    quickAnswerTop: {
      ar: {
        question: 'كيف أنتقل من منزل ذكي سحابي إلى التحكم المحلي؟',
        answer:
          'أحصِ أجهزتك وأيها يعتمد على سحابة، وانقل الأجهزة القادرة على العمل محليًا (Zigbee، Z-Wave، Matter، Wi-Fi المحلي) إلى Home Assistant بإعادة إقرانها، واستبدل الأجهزة السحابية فقط تدريجيًا، وأوقِف Alexa أو Google بإضافة مساعد صوتي محلي. انتقل تدريجيًا، غرفةً في كل مرة.',
        bullets: [
          'راجع أي الأجهزة تعتمد على سحابة مورِّد',
          'أعِد إقران الأجهزة القادرة على العمل محليًا بـ Home Assistant',
          'استبدل الأجهزة السحابية فقط تدريجيًا',
          'أضف صوتًا محليًا لاستبدال Alexa/Google',
          'انتقل غرفةً تلو الأخرى لتجنب الانقطاع',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'مراجعة الاعتماديات السحابية', anchor: 'audit' },
      { label: 'أي الأجهزة يمكن أن تصبح محلية', anchor: 'which-local' },
      { label: 'الاستبدال مقابل إعادة الإقران', anchor: 'replace-repair' },
      { label: 'الانتقال إلى Home Assistant', anchor: 'move-ha' },
      { label: 'إعادة بناء الإجراءات', anchor: 'routines' },
      { label: 'إيقاف Alexa/Google', anchor: 'retire' },
      { label: 'إضافة صوت محلي', anchor: 'local-voice' },
      { label: 'هاتف جديد', anchor: 'new-phone' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'انتقل إلى المحلي بمراجعة الاعتماديات السحابية، وإعادة إقران الأجهزة القادرة على العمل محليًا بـ Home Assistant، واستبدال السحابية فقط، وإضافة صوت محلي.' },
      { type: 'plain-terms', content: 'الانتقال من منزل ذكي سحابي إلى محلي لا يعني التخلص من كل شيء. كثير من الأجهزة تتحدث بالفعل بروتوكولات محلية وتحتاج فقط إعادة إقران بمركز محلي. تستبدل الأجهزة السحابية فقط تدريجيًا وتبدل مساعدك الصوتي السحابي بمحلي.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'ابدأ بمراجعة أي الأجهزة تعتمد على سحابة مورِّد',
          'الأجهزة القادرة على العمل محليًا (Zigbee، Z-Wave، Matter، Wi-Fi المحلي) يمكن إعادة إقرانها بـ Home Assistant',
          'استبدل الأجهزة السحابية فقط تدريجيًا لا دفعةً واحدة',
          'انقل التحكم والأتمتة إلى مركز Home Assistant المحلي',
          'أوقِف Alexa/Google بإضافة مساعد صوتي محلي',
          'انتقل غرفةً تلو الأخرى حتى يبقى المنزل يعمل طوال الانتقال',
        ],
      },
      audit: {
        id: 'audit',
        title: 'مراجعة اعتمادياتك السحابية',
        content:
          '**أحصِ كل جهاز ولاحظ أيها يحتاج سحابة مورِّد للعمل.** هذا يُخبرك بما يمكن إعادة إقرانه محليًا وما يجب استبداله.',
        numberedItems: [
          'جرِّد أجهزتك حسب الغرفة والعلامة التجارية.',
          'لاحظ البروتوكول الذي يستخدمه كل منها (Zigbee، Z-Wave، Matter، Wi-Fi).',
          'ضع علامة على الأجهزة التي تتطلب حسابًا سحابيًا للتحكم الأساسي.',
          'حدِّد الأتمتة التي تعمل حاليًا في سحابة مورِّد.',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: 'أي الأجهزة يمكن أن تصبح محلية',
        content:
          '**الأجهزة التي تستخدم Zigbee أو Z-Wave أو Matter أو واجهة برمجية محلية لـ Wi-Fi يمكن نقلها للتحكم المحلي؛ الأجهزة السحابية فقط عمومًا لا يمكن ذلك دون استبدال.** تحقق من البروتوكول أولًا.',
        items: [
          'أجهزة Zigbee وZ-Wave يُعاد إقرانها بمنسِّق على مركزك.',
          'أجهزة Matter يمكن توصيلها بمتحكم محلي — راجع [التحكم المحلي بـ Matter](/ar/smart-home/matter-local-control-guide).',
          'أجهزة Wi-Fi المحلية بواجهة برمجية محلية موثَّقة يمكن التحكم فيها محليًا.',
          'يمكن مشاركة جهاز Matter المضبوط في Apple Home أو Google Home مع Home Assistant دون حذفه أولًا — راجع [توثيق Matter في Home Assistant](https://www.home-assistant.io/integrations/matter/). ولا يُدعم تطبيق Matter Server رسميًا إلا على Home Assistant OS.',
          'لا يلزم دائمًا إعادة الإقران: يمكن أن يبقى جسر Philips Hue ويتصل عبر [تكامل Hue](https://www.home-assistant.io/integrations/hue/) الذي يعمل محليًا.',
          'أجهزة Z-Wave مصنوعة لنطاق لاسلكي إقليمي لا يمكن تغييره في الأجهزة الطرفية، فتحقق من المنطقة قبل إعادة استخدامها أو شرائها — راجع [Home Assistant حول Z-Wave](https://www.home-assistant.io/docs/z-wave/).',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: 'الاستبدال مقابل إعادة الإقران',
        content:
          '**أعِد إقران الأجهزة القادرة على العمل محليًا بمركزك؛ استبدل الأجهزة السحابية فقط تدريجيًا حسب الميزانية.** أعطِ الأولوية لاستبدال الأجهزة السحابية الأعلى خطرًا على الخصوصية.',
        columns: ['نوع الجهاز', 'يمكن أن يصبح محليًا؟', 'الطريقة'],
        rows: [
          { 'نوع الجهاز': 'مصابيح وأجهزة استشعار Zigbee/Z-Wave', 'يمكن أن يصبح محليًا؟': 'نعم', 'الطريقة': 'إعادة إقران بمنسِّق على المركز' },
          { 'نوع الجهاز': 'أجهزة Matter', 'يمكن أن يصبح محليًا؟': 'نعم', 'الطريقة': 'توصيل بمتحكم محلي' },
          { 'نوع الجهاز': 'أجهزة Wi-Fi محلية (واجهة برمجية محلية)', 'يمكن أن يصبح محليًا؟': 'نعم', 'الطريقة': 'إضافة عبر التكامل' },
          { 'نوع الجهاز': 'كاميرات سحابية فقط', 'يمكن أن يصبح محليًا؟': 'غالبًا لا', 'الطريقة': 'استبدال بـ RTSP محلي + Frigate' },
          { 'نوع الجهاز': 'مساعدات صوتية سحابية', 'يمكن أن يصبح محليًا؟': 'استبدال', 'الطريقة': 'إضافة مساعد صوتي محلي' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'الانتقال إلى Home Assistant',
        content:
          '**أعدّ Home Assistant كمركزك المحلي وانقل الأجهزة والأتمتة إليه.** يصبح هذا طبقة التحكم التي تحل محل السحابة.',
        items: [
          'ثبِّت Home Assistant وأضف منسِّق Zigbee/Z-Wave — راجع [بدء استخدام Home Assistant](/ar/smart-home/home-assistant-getting-started).',
          'أعِد إقران الأجهزة وأعِد بناء الأتمتة محليًا.',
          'تأكد من أن كل شيء يعمل دون إنترنت قبل إيقاف الخدمات السحابية.',
        ],
      },
      routines: {
        id: 'routines',
        title: 'أعد بناء إجراءات Alexa أو Google الروتينية',
        content:
          '**توقّع أن تعيد بناء الإجراءات الروتينية يدويًا: الجهاز الذي ينتقل إلى مركز جديد لا يأخذ معه إجراءاته السحابية.** وتحل محلها أتمتة Home Assistant.',
        items: [
          'قبل أي تغيير، دوّن كل إجراء: ما الذي يشغّله وماذا يفعل ومتى.',
          'أعد بناء إجراء واحد في كل مرة كأتمتة في Home Assistant واختبره على الأجهزة الفعلية.',
          'عطّل الإجراء القديم بعد أن يعمل الجديد فقط، ثم احذفه لاحقًا.',
        ],
      },
      retire: {
        id: 'retire',
        title: 'إيقاف Alexa/Google',
        content:
          '**بمجرد أن يعمل التحكم المحلي والمساعد الصوتي المحلي، أوقِف المساعدات السحابية والحسابات.** افعل هذا أخيرًا حتى تحتفظ بالتحكم الصوتي أثناء الانتقال.',
        items: [
          'تحقق من أن التحكم المحلي يغطي ما كنت تستخدم Alexa/Google من أجله.',
          'أزِل الأجهزة من تطبيقات المورِّد وأوقِف الحسابات.',
          'احتفظ بالأتمتة الأمنية الحتمية على المركز المحلي.',
          'إن كنت ستترك Alexa فاحذف سجل الصوت أولًا من إعدادات خصوصية Alexa في التطبيق — راجع [مساعدة Amazon (بالإنجليزية)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW).',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: 'إضافة صوت محلي',
        content:
          '**استبدل الصوت السحابي بمساعد محلي حتى تحتفظ بالتحكم دون اليدين بدون السحابة.** هذه هي الخطوة الأخيرة من الانتقال الكامل.',
        items: [
          'ابنِ مساعدًا صوتيًا محليًا مع Assist + Whisper + Piper — راجع [دليل المساعد الصوتي المحلي](/ar/smart-home/local-voice-assistant-smart-home).',
          'أضف نموذجًا لغويًا محليًا لفهم اللغة الطبيعية — راجع [تشغيل منزلك الذكي بنموذج لغوي محلي](/ar/smart-home/local-llm-smart-home-complete-guide).',
          'للحالة النهائية الكاملة، راجع [الدليل الشامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide).',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: 'ترقية الهاتف الذي يدير منزلك الذكي',
        content:
          '**أجهزتك مقترنة بالمحور (Hub) وليس بهاتفك، لذا لا يعني الهاتف الجديد إعادة اقتران كل شيء — تسجّل الدخول من جديد على الهاتف الجديد وتمنح بعض الأذونات مرة أخرى.** الاستثناء هو أي منظومة تربط المنزل بحساب منصة الهاتف.',
        items: [
          'تبقى أجهزة Zigbee وZ-Wave وThread مقترنة بالمنسّق (coordinator) أو موجّه الحدود (border router) في المحور؛ والهاتف مجرد جهاز تحكم عن بعد.',
          'Home Assistant: ثبّت تطبيق Companion على الهاتف الجديد، وسجّل الدخول ببيانات اعتماد Home Assistant، واختر اسمًا للجهاز، وامنح أذونات الموقع والإشعارات من جديد — راجع [إعداد تطبيق Companion](https://companion.home-assistant.io/docs/getting_started/).',
          'احذف إدخال الهاتف القديم من تكامل Mobile App ومن كيان Person الخاص بك، وإلا فقد تظهر حساسات مكررة وأخطاء في الموقع — راجع [استكشاف أخطاء تطبيق Companion](https://companion.home-assistant.io/docs/troubleshooting/faqs).',
          'Apple Home: تتم مزامنة اقترانات Matter عبر سلسلة مفاتيح iCloud، لذا سجّل الدخول بحساب Apple نفسه؛ ويستطيع iPhone 15 Pro أو أحدث التحكم في ملحقات Thread دون محور، لكن يبقى المحور المنزلي مثل HomePod mini أو Apple TV هو الإعداد الموصى به — راجع [Apple: اقتران ملحقات Matter وإدارتها](https://support.apple.com/en-us/102135).',
          'تطبيقات سحابة الشركات المصنّعة: سجّل الدخول بحساب الشركة نفسه؛ فالأجهزة تتبع الحساب وليس الهاتف.',
          'الانتقال من iPhone إلى Android مختلف: تطبيق Apple Home غير متاح على Android، ونقل جهاز Matter إلى منظومة أخرى يعني إنشاء رمز اقتران جديد من التطبيق الحالي أو حذف الجهاز وإعادة إعداده. ويتجنب إعداد قائم على محور مثل Home Assistant هذه المشكلة.',
          'احتفظ بالهاتف القديم حتى يتحكم الجديد في كل شيء، ولا تعد ضبط المصنع عليه قبل ذلك.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل يمكنني الاحتفاظ بأجهزتي الحالية؟', a: 'كثيرًا منها، نعم. الأجهزة التي تستخدم Zigbee أو Z-Wave أو Matter أو واجهة برمجية محلية لـ Wi-Fi يمكن إعادة إقرانها بمركز محلي مثل Home Assistant. الأجهزة السحابية وحدها التي تتطلب حساب مورِّد للتحكم الأساسي تحتاج الاستبدال تدريجيًا.' },
          { q: 'ما الذي لا يمكن أن يصبح محليًا؟', a: 'الأجهزة السحابية فقط التي تعتمد كليًا على سحابة مورِّد — كثيرًا بعض الكاميرات وأجراس الباب والمنظومات المملوكة — عمومًا لا يمكن أن تصبح محلية وتحتاج الاستبدال ببدائل قادرة على العمل محليًا مثل كاميرات RTSP مع Frigate.' },
          { q: 'كم يستغرق الانتقال؟', a: 'يتفاوت بحسب حجم إعدادك، لكن الانتقال غرفةً تلو الأخرى يوزع العمل ويتجنب الانقطاع. وكتقدير تقريبي يمكن في إعداد صغير نقل المركز الأساسي وبضع غرف في عطلة نهاية أسبوع، ثم تُستبدل الأجهزة السحابية فقط تدريجيًا على مدى أسابيع.' },
          { q: 'هل أفقد التحكم الصوتي عند الانتقال؟', a: 'لا، إذا أضفت مساعدًا صوتيًا محليًا قبل إيقاف السحابي. Assist وWhisper وPiper، اختياريًا مع نموذج لغوي محلي، يحلون محل Alexa أو Google للتحكم دون اليدين بدون السحابة.' },
          { q: 'هل أحتاج إلى إعادة اقتران أجهزة المنزل الذكي عند تغيير هاتفي؟', a: 'عادةً لا. الأجهزة مقترنة بالمحور أو بحساب المنزل وليس بالهاتف: تثبّت التطبيق على الهاتف الجديد وتسجّل الدخول من جديد. مع Home Assistant تمنح أيضًا أذونات الموقع والإشعارات مرة أخرى وتحذف إدخال الهاتف القديم؛ أما الانتقال بين iPhone وAndroid فقد يتطلب إعادة إعداد الأجهزة.' },
          { q: 'إذا انتقلت من Alexa إلى Google Home أو Apple Home، هل أحتفظ بأجهزتي؟', a: 'غالبًا نعم، لكن لا شيء ينتقل من تلقاء نفسه. يمكن مشاركة جهاز Matter من تطبيق إلى آخر برمز إعداد. أما الأجهزة الأخرى فتعمل فقط إذا دعمت المنصة الجديدة علامتها بعد ربط الحساب من جديد. وتحتاج الغرف والإجراءات إلى إعداد جديد.' },
          { q: 'سأترك Alexa إلى HomePod mini 2: كيف أنقل أجهزتي؟', a: 'HomePod mini 2 (أُعلن عنه في أكتوبر 2026) مكبر صوت لمنصة Apple Home، لذا يجب أن تدعم الأجهزة Apple Home أو Matter. أضف أجهزة Matter برمز من تطبيقها الحالي، ثم أعد بناء المشاهد والأتمتة في تطبيق المنزل. ويستطيع Home Assistant إيصال أجهزة أخرى إلى Apple Home عبر HomeKit Bridge. ويبقى Siri مساعدًا تابعًا للشركة لا مساعدًا محليًا.' },
          { q: 'هل تنتقل الإجراءات الروتينية تلقائيًا إلى مركز أو مساعد جديد؟', a: 'لا تعتمد على ذلك. دوّن كل إجراء وأعد بناءه في النظام الجديد واختبره ثم عطّل القديم.' },
          { q: 'هل يمكنني الاستمرار في استخدام Alexa أثناء الانتقال إلى Home Assistant؟', a: 'نعم. يستطيع Home Assistant إتاحة الأجهزة لـ Alexa إما عبر خدمة Home Assistant Link المدفوعة (Home Assistant Cloud سابقًا) أو عبر skill تبنيها بنفسك وتتطلب جهدًا كبيرًا. وتمر الأوامر الصوتية عبر Amazon، فهي جسر مؤقت لا الهدف المحلي.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Home Assistant: تكامل Matter (بالإنجليزية)](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: ‏Z-Wave (بالإنجليزية)](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant: تكامل Philips Hue (بالإنجليزية)](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant: مهارة Alexa Smart Home (بالإنجليزية)](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant: ‏HomeKit Bridge (بالإنجليزية)](https://www.home-assistant.io/integrations/homekit/)',
          '[ملاحظات إصدار Home Assistant 2026.12 (بالإنجليزية)](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[تطبيق Companion: البدء (بالإنجليزية)](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple: إقران ملحقات Matter (بالإنجليزية)](https://support.apple.com/en-us/102135)',
          '[Apple: الإعلان عن HomePod mini 2 (بالإنجليزية)](https://www.apple.com/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon: إدارة تسجيلات Alexa الصوتية (بالإنجليزية)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[Home Assistant: دليل البدء](/ar/smart-home/home-assistant-getting-started) — أعدّ المركز المستهدف',
          '[الدليل الشامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide) — الحالة النهائية',
          '[بناء مساعد صوتي محلي كامل](/ar/smart-home/local-voice-assistant-smart-home) — استبدال Alexa/Google',
          '[Matter والتحكم المحلي](/ar/smart-home/matter-local-control-guide) — توصيل الأجهزة محليًا',
          '[مقارنة منظومات المنزل الذكي](/ar/smart-home/smart-home-ecosystems-compared) — اختر المنصة التي ستنتقل إليها',
        ],
      },
    },
    schemaExtras: { inLanguage: 'ar' },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-de.webp',
    title: 'Von einem Cloud-Smart-Home zu lokaler Steuerung migrieren (2026)',
    seoTitle: 'Alexa zu Home Assistant migrieren: lokal steuern (2026)',
    intro:
      'Von einem Cloud-Smart-Home zu lokaler Steuerung zu migrieren bedeutet, Ihre Cloud-Abhängigkeiten zu prüfen, Geräte auf einen lokalen Hub zu verschieben und Cloud-Assistenten außer Dienst zu stellen. Dieser Schritt-für-Schritt-Leitfaden zeigt, wie Sie prüfen, welche Geräte lokal können, wann ersetzen statt neu koppeln, wie Sie zu Home Assistant wechseln und einen lokalen Sprachassistenten anstelle von Alexa oder Google hinzufügen.',
    metaDescription:
      'Von Alexa oder Google zu Home Assistant wechseln: Geräte behalten, Routinen neu anlegen, lokale Sprachsteuerung einrichten. Schritt für Schritt.',
    twitterDescription:
      'Von Alexa/Google zu einem lokalen Smart Home wechseln: Cloud-Abhängigkeiten prüfen, Geräte neu koppeln oder ersetzen, zu Home Assistant wechseln, lokale Sprachsteuerung hinzufügen.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Bestehende Cloud-Smart-Home-Nutzer, die zu lokaler Steuerung wechseln',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'von alexa zu home assistant migrieren',
      'cloud zu lokal smart home',
      'alexa durch home assistant ersetzen',
      'smart home auf lokal umstellen',
      'google home verlassen',
    ],
    leadAnswerBlock:
      '**Migrieren Sie, indem Sie Ihre Cloud-Abhängigkeiten prüfen, lokal-fähige Geräte zu Home Assistant verschieben (wo möglich neu koppeln, wo nicht ersetzen) und Alexa oder Google zugunsten eines lokalen Sprachassistenten außer Dienst stellen.** Tun Sie das Raum für Raum, damit das Zuhause durchgehend funktioniert.',
    quickAnswerTop: {
      de: {
        question: 'Wie migriere ich von einem Cloud-Smart-Home zu lokaler Steuerung?',
        answer:
          'Listen Sie Ihre Geräte auf und welche von einer Cloud abhängen, verschieben Sie lokal-fähige Geräte (Zigbee, Z-Wave, Matter, lokales WLAN) auf Home Assistant durch Neukopplung, ersetzen Sie nur-Cloud-Geräte mit der Zeit und stellen Sie Alexa oder Google außer Dienst, indem Sie einen lokalen Sprachassistenten hinzufügen. Migrieren Sie schrittweise, Raum für Raum.',
        bullets: [
          'Prüfen, welche Geräte von einer Hersteller-Cloud abhängen',
          'Lokal-fähige Geräte neu mit Home Assistant koppeln',
          'Nur-Cloud-Geräte schrittweise ersetzen',
          'Lokale Sprachsteuerung als Ersatz für Alexa/Google hinzufügen',
          'Raum für Raum migrieren, um Ausfälle zu vermeiden',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Cloud-Abhängigkeiten prüfen', anchor: 'audit' },
      { label: 'Welche Geräte lokal können', anchor: 'which-local' },
      { label: 'Ersetzen vs neu koppeln', anchor: 'replace-repair' },
      { label: 'Zu Home Assistant wechseln', anchor: 'move-ha' },
      { label: 'Routinen neu anlegen', anchor: 'routines' },
      { label: 'Alexa/Google außer Dienst stellen', anchor: 'retire' },
      { label: 'Lokale Sprachsteuerung hinzufügen', anchor: 'local-voice' },
      { label: 'Neues Smartphone', anchor: 'new-phone' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Migrieren Sie zu lokal, indem Sie Cloud-Abhängigkeiten prüfen, lokal-fähige Geräte neu mit Home Assistant koppeln, nur-Cloud-Geräte ersetzen und lokale Sprachsteuerung hinzufügen.' },
      { type: 'plain-terms', content: 'Von einem Cloud-Smart-Home zu einem lokalen zu wechseln bedeutet nicht, alles wegzuwerfen. Viele Geräte sprechen bereits lokale Protokolle und müssen nur neu mit einem lokalen Hub gekoppelt werden. Die nur-Cloud-Geräte ersetzen Sie mit der Zeit und tauschen Ihren Cloud-Sprachassistenten gegen einen lokalen.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Beginnen Sie mit der Prüfung, welche Geräte von einer Hersteller-Cloud abhängen',
          'Lokal-fähige Geräte (Zigbee, Z-Wave, Matter, lokales WLAN) lassen sich neu mit Home Assistant koppeln',
          'Ersetzen Sie nur-Cloud-Geräte schrittweise statt alle auf einmal',
          'Verschieben Sie Steuerung und Automatisierungen auf einen lokalen Home-Assistant-Hub',
          'Stellen Sie Alexa/Google außer Dienst, indem Sie einen lokalen Sprachassistenten hinzufügen',
          'Migrieren Sie Raum für Raum, damit das Zuhause durchgehend funktioniert',
        ],
      },
      audit: {
        id: 'audit',
        title: 'Ihre Cloud-Abhängigkeiten prüfen',
        content:
          '**Listen Sie jedes Gerät auf und notieren Sie, welche eine Hersteller-Cloud zum Funktionieren brauchen.** Das zeigt Ihnen, was lokal neu gekoppelt werden kann und was ersetzt werden muss.',
        numberedItems: [
          'Inventarisieren Sie Ihre Geräte nach Raum und Marke.',
          'Notieren Sie das Protokoll, das jedes nutzt (Zigbee, Z-Wave, Matter, WLAN).',
          'Markieren Sie Geräte, die für die Grundsteuerung ein Cloud-Konto verlangen.',
          'Ermitteln Sie, welche Automatisierungen derzeit in einer Hersteller-Cloud laufen.',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: 'Welche Geräte lokal können',
        content:
          '**Geräte mit Zigbee, Z-Wave, Matter oder einer lokalen WLAN-API können auf lokale Steuerung umziehen; nur-Cloud-Geräte können das in der Regel nicht ohne Ersatz.** Prüfen Sie zuerst das Protokoll.',
        items: [
          'Zigbee- und Z-Wave-Geräte koppeln sich neu an einen Koordinator an Ihrem Hub.',
          'Matter-Geräte lassen sich in einen lokalen Controller einbinden – siehe [Matter lokale Steuerung](/de/smart-home/matter-local-control-guide).',
          'Lokale-WLAN-Geräte mit dokumentierter lokaler API lassen sich lokal steuern.',
          'Ein Matter-Gerät, das bereits in Apple Home oder Google Home eingerichtet ist, lässt sich für Home Assistant freigeben, ohne es vorher zu entfernen – siehe die [Matter-Dokumentation von Home Assistant](https://www.home-assistant.io/integrations/matter/). Die Matter-Server-App wird offiziell nur unter Home Assistant OS unterstützt.',
          'Neu koppeln ist nicht immer nötig: Eine Philips Hue Bridge kann bleiben und über die lokal arbeitende [Hue-Integration](https://www.home-assistant.io/integrations/hue/) eingebunden werden.',
          'Z-Wave-Geräte sind für eine Funkregion gebaut, und bei Endgeräten lässt sie sich nicht umstellen. Prüfen Sie die Region vor dem Weiterverwenden oder Kaufen (Importe aus den USA funken auf anderen Frequenzen) – siehe [Home Assistant zu Z-Wave](https://www.home-assistant.io/docs/z-wave/).',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: 'Ersetzen vs neu koppeln',
        content:
          '**Koppeln Sie lokal-fähige Geräte neu an Ihren Hub; ersetzen Sie nur-Cloud-Geräte mit der Zeit, wie das Budget es erlaubt.** Ersetzen Sie zuerst die Cloud-Geräte mit dem höchsten Datenschutzrisiko.',
        columns: ['Gerätetyp', 'Kann lokal?', 'Wie'],
        rows: [
          { 'Gerätetyp': 'Zigbee/Z-Wave-Leuchtmittel & -Sensoren', 'Kann lokal?': 'Ja', 'Wie': 'Neu an einen Koordinator am Hub koppeln' },
          { 'Gerätetyp': 'Matter-Geräte', 'Kann lokal?': 'Ja', 'Wie': 'In einen lokalen Controller einbinden' },
          { 'Gerätetyp': 'Lokale-WLAN-Geräte (lokale API)', 'Kann lokal?': 'Ja', 'Wie': 'Über Integration hinzufügen' },
          { 'Gerätetyp': 'Nur-Cloud-Kameras', 'Kann lokal?': 'Oft nein', 'Wie': 'Durch lokale RTSP + Frigate ersetzen' },
          { 'Gerätetyp': 'Cloud-Sprachassistenten', 'Kann lokal?': 'Ersetzen', 'Wie': 'Lokalen Sprachassistenten hinzufügen' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'Zu Home Assistant wechseln',
        content:
          '**Richten Sie Home Assistant als Ihren lokalen Hub ein und migrieren Sie Geräte und Automatisierungen darauf.** Das wird zur Steuerungsebene, die die Hersteller-Cloud ersetzt.',
        items: [
          'Installieren Sie Home Assistant und fügen Sie einen Zigbee-/Z-Wave-Koordinator hinzu – siehe [Home Assistant: Erste Schritte](/de/smart-home/home-assistant-getting-started).',
          'Koppeln Sie Geräte neu und bauen Sie Automatisierungen lokal nach.',
          'Bestätigen Sie, dass alles offline funktioniert, bevor Sie Cloud-Dienste außer Dienst stellen.',
        ],
      },
      routines: {
        id: 'routines',
        title: 'Alexa- oder Google-Routinen neu anlegen',
        content:
          '**Planen Sie ein, Routinen von Hand neu anzulegen: Ein Gerät, das zu einem neuen Hub umzieht, nimmt seine Cloud-Routinen nicht mit.** Automatisierungen in Home Assistant ersetzen sie.',
        items: [
          'Notieren Sie vor jeder Änderung jede Routine: Auslöser, Aktionen und Uhrzeit.',
          'Bauen Sie eine Routine nach der anderen als Home-Assistant-Automatisierung nach und testen Sie sie mit den echten Geräten.',
          'Deaktivieren Sie die alte Routine erst, wenn die neue funktioniert; löschen Sie sie später.',
        ],
      },
      retire: {
        id: 'retire',
        title: 'Alexa/Google außer Dienst stellen',
        content:
          '**Sobald lokale Steuerung und ein lokaler Sprachassistent funktionieren, stellen Sie die Cloud-Assistenten und -Konten außer Dienst.** Tun Sie das zuletzt, damit Sie während des Übergangs die Sprachsteuerung behalten.',
        items: [
          'Prüfen Sie, ob die lokale Steuerung abdeckt, wofür Sie Alexa/Google genutzt haben.',
          'Entfernen Sie Geräte aus den Hersteller-Apps und deaktivieren Sie die Konten.',
          'Behalten Sie deterministische Sicherheits-Automatisierungen auf dem lokalen Hub.',
          'Wenn Sie Alexa stilllegen, löschen Sie zuerst den Sprachverlauf: in der Alexa-App unter Alexa-Datenschutz – siehe [Amazon-Hilfe (englisch)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW).',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: 'Lokale Sprachsteuerung hinzufügen',
        content:
          '**Ersetzen Sie die Cloud-Sprachsteuerung durch einen lokalen Assistenten, damit Sie freihändige Steuerung ohne die Cloud behalten.** Das ist der letzte Schritt einer vollständigen Migration.',
        items: [
          'Bauen Sie einen lokalen Sprachassistenten mit Assist + Whisper + Piper – siehe [der Leitfaden zum lokalen Sprachassistenten](/de/smart-home/local-voice-assistant-smart-home).',
          'Fügen Sie ein lokales LLM für natürlichsprachliches Verstehen hinzu – siehe [Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide).',
          'Für den vollständigen Zielzustand siehe [der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide).',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: 'Das Smartphone wechseln, das Ihr Smart Home steuert',
        content:
          '**Ihre Geräte sind mit Ihrem Hub gekoppelt, nicht mit Ihrem Smartphone – ein neues Smartphone bedeutet also nicht, alles neu zu koppeln: Sie melden sich auf dem neuen Gerät erneut an und erteilen einige Berechtigungen neu.** Die Ausnahme sind Ökosysteme, die das Zuhause an ein Konto der Smartphone-Plattform binden.',
        items: [
          'Zigbee-, Z-Wave- und Thread-Geräte bleiben mit dem Koordinator oder Border Router Ihres Hubs gekoppelt; das Smartphone ist nur eine Fernbedienung.',
          'Home Assistant: Companion-App auf dem neuen Smartphone installieren, mit Ihren Home-Assistant-Zugangsdaten anmelden, einen Gerätenamen wählen und Standort- und Benachrichtigungsberechtigungen neu erteilen – siehe [Einrichtung der Companion-App](https://companion.home-assistant.io/docs/getting_started/).',
          'Entfernen Sie den Eintrag des alten Smartphones in der Mobile-App-Integration und aus Ihrer Person-Entität, sonst können doppelte Sensoren und Standortfehler auftreten – siehe [Fehlerbehebung der Companion-App](https://companion.home-assistant.io/docs/troubleshooting/faqs).',
          'Apple Home: Matter-Kopplungen werden über den iCloud-Schlüsselbund synchronisiert, melden Sie sich daher mit demselben Apple-Account an; ein iPhone 15 Pro oder neuer kann Thread-Zubehör auch ohne Hub steuern, empfohlen bleibt aber ein Home-Hub wie HomePod mini oder Apple TV – siehe [Apple: Matter-Zubehör koppeln und verwalten](https://support.apple.com/en-us/102135).',
          'Cloud-Apps der Hersteller: mit demselben Herstellerkonto anmelden; die Geräte gehören zum Konto, nicht zum Smartphone.',
          'Der Wechsel von iPhone zu Android ist anders: Die Apple-Home-App gibt es nicht für Android, und um ein Matter-Gerät in ein anderes Ökosystem zu verschieben, erzeugen Sie in der aktuellen App einen neuen Kopplungscode oder entfernen das Gerät und nehmen es neu in Betrieb. Ein Hub-basiertes Setup wie Home Assistant vermeidet das.',
          'Behalten Sie das alte Smartphone, bis das neue alles steuert, und setzen Sie es vorher nicht auf Werkseinstellungen zurück.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Kann ich meine vorhandenen Geräte behalten?', a: 'Viele davon, ja. Geräte mit Zigbee, Z-Wave, Matter oder einer lokalen WLAN-API lassen sich neu mit einem lokalen Hub wie Home Assistant koppeln. Nur Geräte, die ausschließlich über die Cloud laufen, und für die Grundsteuerung ein Hersteller-Konto verlangen, müssen mit der Zeit ersetzt werden.' },
          { q: 'Was kann nicht lokal werden?', a: 'Nur-Cloud-Geräte, die vollständig von einer Hersteller-Cloud abhängen – oft manche Kameras, Türklingeln und proprietäre Ökosysteme – können in der Regel nicht lokal werden und müssen durch lokal-fähige Alternativen ersetzt werden, etwa RTSP-Kameras mit Frigate.' },
          { q: 'Wie lange dauert die Migration?', a: 'Das hängt von der Größe Ihres Setups ab, aber Raum für Raum zu migrieren verteilt die Arbeit und vermeidet Ausfälle. Grob geschätzt lassen sich bei kleinen Setups der Kern-Hub und ein paar Räume an einem Wochenende umziehen; die Nur-Cloud-Geräte ersetzen Sie dann über Wochen schrittweise.' },
          { q: 'Verliere ich die Sprachsteuerung bei der Migration?', a: 'Nein, wenn Sie einen lokalen Sprachassistenten hinzufügen, bevor Sie den Cloud-Assistenten außer Dienst stellen. Ein lokaler Stack aus Assist, Whisper und Piper, optional mit einem lokalen LLM, ersetzt Alexa oder Google für freihändige Steuerung ohne die Cloud.' },
          { q: 'Muss ich meine Smart-Home-Geräte bei einem neuen Smartphone neu koppeln?', a: 'In der Regel nicht. Die Geräte sind mit Ihrem Hub oder Heimkonto gekoppelt, nicht mit dem Smartphone: Sie installieren die App auf dem neuen Gerät und melden sich erneut an. Bei Home Assistant erteilen Sie außerdem Standort- und Benachrichtigungsberechtigungen neu und entfernen den Geräteeintrag des alten Smartphones; ein Wechsel zwischen iPhone und Android kann eine Neuinbetriebnahme erfordern.' },
          { q: 'Von Alexa zu Google wechseln: Kann ich meine Smart-Home-Geräte behalten?', a: 'Oft ja, aber nichts zieht von selbst um. Ein Matter-Gerät lässt sich mit einem Einrichtungscode von einer App für eine andere freigeben, etwa für Google Home oder Apple Home. Andere Geräte funktionieren nur, wenn die neue Plattform die Marke unterstützt und Sie das Konto erneut verknüpfen. Räume und Routinen richten Sie neu ein.' },
          { q: 'Ich wechsle von Alexa zum HomePod mini 2: Wie übertrage ich meine Geräte?', a: 'Der HomePod mini 2 (im Oktober 2026 vorgestellt, 169 € in Deutschland) ist ein Lautsprecher für Apple Home. Die Geräte müssen also Apple Home oder Matter unterstützen. Fügen Sie Matter-Geräte mit einem Code aus der bisherigen App hinzu und bauen Sie Szenen und Automationen in der Home-App neu. Andere Geräte kann Home Assistant per HomeKit Bridge in Apple Home bringen. Siri bleibt ein Herstellerassistent, kein lokaler.' },
          { q: 'Wie übertrage ich Einstellungen und Routinen auf einen neuen Smart Speaker?', a: 'Rechnen Sie nicht mit einer automatischen Übernahme. Notieren Sie jede Routine, legen Sie sie im neuen System an, testen Sie sie und schalten Sie erst dann die alte ab.' },
          { q: 'Kann ich Alexa während der Umstellung auf Home Assistant weiter nutzen?', a: 'Ja. Home Assistant kann Geräte für Alexa freigeben, entweder über den kostenpflichtigen Dienst Home Assistant Link (früher Home Assistant Cloud) oder über einen selbst gebauten Skill, der erheblichen Aufwand bedeutet. Sprachbefehle laufen dabei weiter über Amazon: Das ist eine Brücke, nicht das lokale Ziel.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Home Assistant: Matter-Integration (englisch)](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Z-Wave (englisch)](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant: Philips-Hue-Integration (englisch)](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant: Alexa Smart Home Skill (englisch)](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant: HomeKit Bridge (englisch)](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant 2026.12, Versionshinweise (englisch)](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Companion-App: erste Schritte (englisch)](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple: Matter-Zubehör koppeln (englisch)](https://support.apple.com/en-us/102135)',
          '[Apple: Vorstellung des HomePod mini 2](https://www.apple.com/de/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon: Alexa-Sprachaufzeichnungen verwalten (englisch)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Home Assistant: Erste Schritte](/de/smart-home/home-assistant-getting-started) – den Ziel-Hub einrichten',
          '[Der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide) – der Endzustand',
          '[Einen vollständig lokalen Sprachassistenten bauen](/de/smart-home/local-voice-assistant-smart-home) – Alexa/Google ersetzen',
          '[Matter & lokale Steuerung](/de/smart-home/matter-local-control-guide) – Geräte lokal einbinden',
          '[Smart-Home-Ökosysteme im Vergleich](/de/smart-home/smart-home-ecosystems-compared) – die Zielplattform wählen',
        ],
      },
    },
    schemaExtras: { inLanguage: 'de' },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-es.webp',
    title: 'Cómo Migrar de un Smart Home en la Nube al Control Local (2026)',
    seoTitle: 'Migrar de Alexa a Home Assistant: Control Local (2026)',
    intro:
      'Migrar de un smart home en la nube al control local significa auditar tus dependencias de la nube, mover los dispositivos a un hub local y retirar los asistentes en la nube. Esta guía paso a paso muestra cómo auditar, qué dispositivos pueden ir a local, cuándo reemplazar frente a re-emparejar, cómo pasar a Home Assistant y cómo añadir un asistente de voz local en lugar de Alexa o Google.',
    metaDescription:
      'Migra de Alexa o Google a Home Assistant: audita las dependencias de la nube, conserva tus dispositivos, rehaz las rutinas y añade voz local.',
    twitterDescription:
      'Pasa de Alexa/Google a un smart home local: audita dependencias de la nube, re-empareja o reemplaza dispositivos, cambia a Home Assistant, añade voz local.',
    readTime: '12 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Usuarios de smart home en la nube que pasan al control local',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'migrar de alexa a home assistant',
      'de nube a local smart home',
      'reemplazar alexa con home assistant',
      'pasar smart home a local',
      'dejar google home',
    ],
    leadAnswerBlock:
      '**Migra auditando tus dependencias de la nube, moviendo los dispositivos con capacidad local a Home Assistant (re-emparejando donde se pueda, reemplazando donde no) y retirando Alexa o Google en favor de un asistente de voz local.** Hazlo habitación por habitación para que la casa siga funcionando durante todo el proceso.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo migro de un smart home en la nube al control local?',
        answer:
          'Lista tus dispositivos y cuáles dependen de una nube, mueve los dispositivos con capacidad local (Zigbee, Z-Wave, Matter, Wi-Fi local) a Home Assistant re-emparejándolos, reemplaza los dispositivos solo-nube con el tiempo y retira Alexa o Google añadiendo un asistente de voz local. Migra de forma gradual, una habitación a la vez.',
        bullets: [
          'Audita qué dispositivos dependen de una nube del fabricante',
          'Re-empareja los dispositivos con capacidad local a Home Assistant',
          'Reemplaza los dispositivos solo-nube de forma gradual',
          'Añade voz local para reemplazar Alexa/Google',
          'Migra habitación por habitación para evitar caídas',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Auditar dependencias de la nube', anchor: 'audit' },
      { label: 'Qué dispositivos pueden ir a local', anchor: 'which-local' },
      { label: 'Reemplazar vs re-emparejar', anchor: 'replace-repair' },
      { label: 'Pasar a Home Assistant', anchor: 'move-ha' },
      { label: 'Recrear rutinas', anchor: 'routines' },
      { label: 'Retirar Alexa/Google', anchor: 'retire' },
      { label: 'Añadir voz local', anchor: 'local-voice' },
      { label: 'Móvil nuevo', anchor: 'new-phone' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Migra a local auditando las dependencias de la nube, re-emparejando los dispositivos con capacidad local a Home Assistant, reemplazando los solo-nube y añadiendo voz local.' },
      { type: 'plain-terms', content: 'Cambiar de un smart home en la nube a uno local no significa tirarlo todo. Muchos dispositivos ya hablan protocolos locales y solo necesitan re-emparejarse a un hub local. Reemplazas los solo-nube con el tiempo y cambias tu asistente de voz en la nube por uno local.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Empieza auditando qué dispositivos dependen de una nube del fabricante',
          'Los dispositivos con capacidad local (Zigbee, Z-Wave, Matter, Wi-Fi local) pueden re-emparejarse a Home Assistant',
          'Reemplaza los dispositivos solo-nube de forma gradual en vez de todos a la vez',
          'Mueve el control y las automatizaciones a un hub local de Home Assistant',
          'Retira Alexa/Google añadiendo un asistente de voz local',
          'Migra habitación por habitación para que la casa siga funcionando',
        ],
      },
      audit: {
        id: 'audit',
        title: 'Audita tus dependencias de la nube',
        content:
          '**Lista cada dispositivo y anota cuáles necesitan una nube del fabricante para funcionar.** Esto te dice qué puede re-emparejarse en local y qué debe reemplazarse.',
        numberedItems: [
          'Inventaria tus dispositivos por habitación y marca.',
          'Anota el protocolo que usa cada uno (Zigbee, Z-Wave, Matter, Wi-Fi).',
          'Marca los dispositivos que requieren una cuenta en la nube para el control básico.',
          'Identifica qué automatizaciones corren actualmente en una nube del fabricante.',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: 'Qué dispositivos pueden ir a local',
        content:
          '**Los dispositivos que usan Zigbee, Z-Wave, Matter o una API de Wi-Fi local pueden pasar al control local; los solo-nube en general no pueden sin reemplazo.** Comprueba primero el protocolo.',
        items: [
          'Los dispositivos Zigbee y Z-Wave se re-emparejan a un coordinador en tu hub.',
          'Los dispositivos Matter pueden vincularse a un controlador local — consulta [control local con Matter](/es/smart-home/matter-local-control-guide).',
          'Los dispositivos de Wi-Fi local con una API local documentada pueden controlarse en local.',
          'Un dispositivo Matter ya configurado en Apple Home o Google Home puede compartirse con Home Assistant sin quitarlo antes; consulta la [documentación de Matter de Home Assistant](https://www.home-assistant.io/integrations/matter/). La app Matter Server solo tiene soporte oficial en Home Assistant OS.',
          'No siempre hay que volver a emparejar: un puente Philips Hue puede quedarse y conectarse mediante la [integración de Hue](https://www.home-assistant.io/integrations/hue/), que funciona en local.',
          'Los dispositivos Z-Wave se fabrican para una región de radio que no se puede cambiar en ellos, así que comprueba la región antes de reutilizarlos o comprarlos; consulta [Home Assistant sobre Z-Wave](https://www.home-assistant.io/docs/z-wave/).',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: 'Reemplazar vs re-emparejar',
        content:
          '**Re-empareja los dispositivos con capacidad local a tu hub; reemplaza los solo-nube con el tiempo según lo permita el presupuesto.** Prioriza reemplazar primero los dispositivos en la nube de mayor riesgo de privacidad.',
        columns: ['Tipo de dispositivo', '¿Puede ir a local?', 'Cómo'],
        rows: [
          { 'Tipo de dispositivo': 'Bombillas y sensores Zigbee/Z-Wave', '¿Puede ir a local?': 'Sí', 'Cómo': 'Re-emparejar a un coordinador en el hub' },
          { 'Tipo de dispositivo': 'Dispositivos Matter', '¿Puede ir a local?': 'Sí', 'Cómo': 'Vincular a un controlador local' },
          { 'Tipo de dispositivo': 'Dispositivos de Wi-Fi local (API local)', '¿Puede ir a local?': 'Sí', 'Cómo': 'Añadir vía integración' },
          { 'Tipo de dispositivo': 'Cámaras solo-nube', '¿Puede ir a local?': 'A menudo no', 'Cómo': 'Reemplazar con RTSP local + Frigate' },
          { 'Tipo de dispositivo': 'Asistentes de voz en la nube', '¿Puede ir a local?': 'Reemplazar', 'Cómo': 'Añadir asistente de voz local' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'Pasar a Home Assistant',
        content:
          '**Configura Home Assistant como tu hub local y migra los dispositivos y automatizaciones a él.** Se convierte en el plano de control que reemplaza la nube del fabricante.',
        items: [
          'Instala Home Assistant y añade un coordinador Zigbee/Z-Wave — consulta [Home Assistant: primeros pasos](/es/smart-home/home-assistant-getting-started).',
          'Re-empareja los dispositivos y reconstruye las automatizaciones en local.',
          'Confirma que todo funciona sin conexión antes de retirar los servicios en la nube.',
        ],
      },
      routines: {
        id: 'routines',
        title: 'Vuelve a crear tus rutinas de Alexa o Google',
        content:
          '**Cuenta con rehacer las rutinas a mano: un dispositivo que pasa a un hub nuevo no se lleva sus rutinas en la nube.** Las automatizaciones de Home Assistant las sustituyen.',
        items: [
          'Antes de cambiar nada, anota cada rutina: qué la activa, qué hace y a qué hora.',
          'Recrea las rutinas una a una como automatizaciones de Home Assistant y pruébalas con los dispositivos reales.',
          'Desactiva la rutina antigua solo cuando la nueva funcione; bórrala más tarde.',
        ],
      },
      retire: {
        id: 'retire',
        title: 'Retirar Alexa/Google',
        content:
          '**Una vez que el control local y un asistente de voz local funcionen, retira los asistentes y cuentas en la nube.** Hazlo en último lugar para mantener el control por voz durante la transición.',
        items: [
          'Verifica que el control local cubra para lo que usabas Alexa/Google.',
          'Elimina los dispositivos de las apps del fabricante y desactiva las cuentas.',
          'Mantén las automatizaciones de seguridad deterministas en el hub local.',
          'Si vas a abandonar Alexa, borra antes el historial de voz en el apartado de privacidad de la app; consulta la [ayuda de Amazon (en inglés)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW).',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: 'Añadir voz local',
        content:
          '**Reemplaza la voz en la nube por un asistente local para mantener el control manos libres sin la nube.** Es el paso final de una migración completa.',
        items: [
          'Construye un asistente de voz local con Assist + Whisper + Piper — consulta [la guía del asistente de voz local](/es/smart-home/local-voice-assistant-smart-home).',
          'Añade un LLM local para la comprensión de lenguaje natural — consulta [ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide).',
          'Para el estado de destino completo, consulta [la guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide).',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: 'Cambiar el móvil que controla tu casa inteligente',
        content:
          '**Tus dispositivos están emparejados con tu hub, no con tu móvil, así que un móvil nuevo no obliga a emparejarlo todo de nuevo: solo vuelves a iniciar sesión y concedes de nuevo algunos permisos.** La excepción son los ecosistemas que vinculan la casa a una cuenta de la plataforma del móvil.',
        items: [
          'Los dispositivos Zigbee, Z-Wave y Thread siguen emparejados con el coordinador o el border router de tu hub; el móvil es solo un mando a distancia.',
          'Home Assistant: instala la app Companion en el móvil nuevo, inicia sesión con tus credenciales de Home Assistant, elige un nombre de dispositivo y concede de nuevo los permisos de ubicación y notificaciones; consulta la [configuración de la app Companion](https://companion.home-assistant.io/docs/getting_started/).',
          'Elimina la entrada del móvil antiguo en la integración Mobile App y de tu entidad Person; de lo contrario pueden aparecer sensores duplicados y errores de ubicación; consulta la [solución de problemas de la app Companion](https://companion.home-assistant.io/docs/troubleshooting/faqs).',
          'Apple Home: los emparejamientos Matter se sincronizan mediante el llavero de iCloud, así que inicia sesión con la misma cuenta de Apple; un iPhone 15 Pro o posterior puede controlar accesorios Thread sin hub, aunque lo recomendable sigue siendo un hub doméstico como un HomePod mini o Apple TV; consulta [Apple: emparejar y gestionar accesorios Matter](https://support.apple.com/en-us/102135).',
          'Apps en la nube de los fabricantes: inicia sesión con la misma cuenta; los dispositivos pertenecen a la cuenta, no al móvil.',
          'Pasar de iPhone a Android es distinto: la app Apple Home no está disponible en Android, y mover un dispositivo Matter a otro ecosistema implica generar un código de emparejamiento nuevo en la app actual o eliminarlo y volver a ponerlo en servicio. Una configuración basada en un hub, como Home Assistant, lo evita.',
          'Conserva el móvil antiguo hasta que el nuevo controle todo y no lo restablezcas de fábrica antes.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Puedo conservar mis dispositivos actuales?', a: 'Muchos de ellos, sí. Los dispositivos que usan Zigbee, Z-Wave, Matter o una API de Wi-Fi local pueden re-emparejarse a un hub local como Home Assistant. Solo los dispositivos solo-nube que requieren una cuenta del fabricante para el control básico necesitan reemplazarse con el tiempo.' },
          { q: '¿Qué no puede ir a local?', a: 'Los dispositivos solo-nube que dependen por completo de una nube del fabricante —a menudo algunas cámaras, timbres y ecosistemas propietarios— en general no pueden ir a local y necesitan reemplazarse por alternativas con capacidad local, como cámaras RTSP emparejadas con Frigate.' },
          { q: '¿Cuánto tarda la migración?', a: 'Varía con el tamaño de tu configuración, pero migrar habitación por habitación reparte el trabajo y evita caídas. Como estimación aproximada, en una instalación pequeña el hub principal y unas pocas habitaciones caben en un fin de semana, y luego puedes reemplazar los dispositivos solo-nube de forma gradual durante semanas.' },
          { q: '¿Pierdo el control por voz al migrar?', a: 'No, si añades un asistente de voz local antes de retirar el de la nube. Un stack local de Assist, Whisper y Piper, opcionalmente con un LLM local, reemplaza a Alexa o Google para el control manos libres sin la nube.' },
          { q: '¿Tengo que volver a emparejar mis dispositivos domóticos al cambiar de móvil?', a: 'Normalmente no. Los dispositivos están emparejados con tu hub o cuenta del hogar, no con el móvil: instalas la app en el móvil nuevo y vuelves a iniciar sesión. Con Home Assistant también concedes de nuevo los permisos de ubicación y notificaciones y eliminas la entrada del móvil antiguo; el cambio entre iPhone y Android es el caso que puede requerir volver a poner en servicio los dispositivos.' },
          { q: 'Si cambio de Alexa a Google Home o Apple Home, ¿puedo conservar mis dispositivos?', a: 'A menudo sí, pero nada se traslada solo. Un dispositivo Matter se puede compartir de una app a otra con un código de configuración. Los demás solo funcionan si la nueva plataforma admite su marca, tras vincular de nuevo la cuenta. Habitaciones y rutinas hay que crearlas otra vez.' },
          { q: 'Dejo Alexa por un HomePod mini 2: ¿cómo paso mis dispositivos?', a: 'El HomePod mini 2 (anunciado en octubre de 2026, 169 € en España) es un altavoz de Apple Home, así que los dispositivos deben ser compatibles con Apple Home o Matter. Añade los de Matter con un código desde su app actual y vuelve a crear escenas y automatizaciones en la app Casa. Home Assistant puede llevar otros dispositivos a Apple Home con HomeKit Bridge. Siri sigue siendo un asistente del fabricante, no local.' },
          { q: '¿Se transfieren las rutinas automáticamente a un hub o asistente nuevo?', a: 'No cuentes con ello. Anota cada rutina, créala en el sistema nuevo, pruébala y solo entonces desactiva la antigua.' },
          { q: '¿Puedo seguir usando Alexa mientras migro a Home Assistant?', a: 'Sí. Home Assistant puede exponer dispositivos a Alexa mediante el servicio de pago Home Assistant Link (antes Home Assistant Cloud) o con una skill propia, que exige bastante trabajo. Las órdenes de voz siguen pasando por Amazon: es un puente, no el destino local.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Home Assistant: integración Matter (en inglés)](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Z-Wave (en inglés)](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant: integración Philips Hue (en inglés)](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant: skill Alexa Smart Home (en inglés)](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant: HomeKit Bridge (en inglés)](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant 2026.12, notas de la versión (en inglés)](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[App Companion: primeros pasos (en inglés)](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple: emparejar accesorios Matter (en inglés)](https://support.apple.com/en-us/102135)',
          '[Apple: anuncio del HomePod mini 2](https://www.apple.com/es/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon: gestionar las grabaciones de voz de Alexa (en inglés)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Home Assistant: primeros pasos](/es/smart-home/home-assistant-getting-started) — configura el hub de destino',
          '[La guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide) — el estado final',
          '[Montar un asistente de voz totalmente local](/es/smart-home/local-voice-assistant-smart-home) — reemplazar Alexa/Google',
          '[Matter y control local](/es/smart-home/matter-local-control-guide) — vincular dispositivos en local',
          '[Ecosistemas de smart home comparados](/es/smart-home/smart-home-ecosystems-compared) — elige la plataforma de destino',
        ],
      },
    },
    schemaExtras: { inLanguage: 'es' },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-ko.webp',
    title: '클라우드 스마트홈에서 로컬 제어로 이전하는 방법 (2026)',
    seoTitle: 'Alexa에서 Home Assistant로 이전하기 (2026)',
    intro:
      '클라우드 스마트홈에서 로컬 제어로 이전한다는 것은 클라우드 의존성을 감사하고, 기기를 로컬 허브로 이동하며, 클라우드 어시스턴트를 종료하는 것을 의미합니다. 이 단계별 가이드는 감사 방법, 어떤 기기가 로컬로 전환 가능한지, 교체와 재페어링 중 어느 것이 나은지, Home Assistant로 전환하는 방법, Alexa나 Google 대신 로컬 음성 어시스턴트를 추가하는 방법을 설명합니다.',
    metaDescription:
      '클라우드 스마트홈에서 로컬 제어로 이전 2026: 의존성 감사, Home Assistant로 전환, Alexa/Google 종료, 로컬 음성 추가.',
    twitterDescription:
      'Alexa/Google에서 로컬 스마트홈으로: 클라우드 의존성 감사, 기기 재페어링 또는 교체, Home Assistant로 전환, 로컬 음성 추가.',
    readTime: '12분 분량',
    educationalLevel: 'Intermediate',
    audience: '클라우드 스마트홈 사용자로서 로컬 제어로 전환하려는 사용자',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'alexa에서 home assistant로 이전',
      '클라우드에서 로컬 스마트홈으로',
      'alexa 대신 home assistant',
      '스마트홈 로컬로 전환',
      'google home 탈출',
    ],
    leadAnswerBlock:
      '**클라우드 의존성을 감사하고, 로컬 지원 기기를 Home Assistant로 이동(가능하면 재페어링, 불가능하면 교체)하고, Alexa 또는 Google 대신 로컬 음성 어시스턴트를 도입하여 이전하십시오.** 이전 과정 내내 집이 정상 작동하도록 방 단위로 진행하십시오.',
    quickAnswerTop: {
      ko: {
        question: '클라우드 스마트홈에서 로컬 제어로 어떻게 이전합니까?',
        answer:
          '기기 목록을 작성하고 클라우드에 의존하는 기기를 파악하십시오. 로컬 지원 기기(Zigbee, Z-Wave, Matter, 로컬 Wi-Fi)를 재페어링하여 Home Assistant로 이동하고, 클라우드 전용 기기는 점진적으로 교체하며, Alexa 또는 Google을 로컬 음성 어시스턴트로 대체하십시오. 방 단위로 점진적으로 이전하십시오.',
        bullets: [
          '제조사 클라우드에 의존하는 기기를 감사하십시오',
          '로컬 지원 기기를 Home Assistant에 재페어링하십시오',
          '클라우드 전용 기기는 점진적으로 교체하십시오',
          'Alexa/Google을 대체할 로컬 음성을 추가하십시오',
          '다운타임을 피하기 위해 방 단위로 이전하십시오',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '클라우드 의존성 감사', anchor: 'audit' },
      { label: '로컬 전환 가능 기기', anchor: 'which-local' },
      { label: '교체 vs 재페어링', anchor: 'replace-repair' },
      { label: 'Home Assistant로 전환', anchor: 'move-ha' },
      { label: '루틴 다시 만들기', anchor: 'routines' },
      { label: 'Alexa/Google 종료', anchor: 'retire' },
      { label: '로컬 음성 추가', anchor: 'local-voice' },
      { label: '새 휴대폰', anchor: 'new-phone' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '클라우드 의존성을 감사하고, 로컬 지원 기기를 Home Assistant에 재페어링하고, 클라우드 전용 기기를 교체하고, 로컬 음성을 추가하여 로컬로 이전하십시오.' },
      { type: 'plain-terms', content: '클라우드 스마트홈에서 로컬로 전환하는 것이 모든 것을 버리는 것을 의미하지는 않습니다. 많은 기기가 이미 로컬 프로토콜을 지원하므로 로컬 허브에 재페어링하기만 하면 됩니다. 클라우드 전용 기기는 시간을 두고 교체하고, 클라우드 음성 어시스턴트는 로컬 어시스턴트로 교체하십시오.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '제조사 클라우드에 의존하는 기기를 감사하는 것으로 시작하십시오',
          '로컬 지원 기기(Zigbee, Z-Wave, Matter, 로컬 Wi-Fi)는 Home Assistant에 재페어링할 수 있습니다',
          '클라우드 전용 기기는 한꺼번에가 아니라 점진적으로 교체하십시오',
          '제어 및 자동화를 로컬 Home Assistant 허브로 이동하십시오',
          '로컬 음성 어시스턴트를 추가하여 Alexa/Google을 종료하십시오',
          '다운타임 방지를 위해 방 단위로 이전하십시오',
        ],
      },
      audit: {
        id: 'audit',
        title: '클라우드 의존성 감사',
        content:
          '**각 기기를 목록화하고 제조사 클라우드 없이는 작동하지 않는 기기를 표시하십시오.** 이를 통해 재페어링 가능한 기기와 교체가 필요한 기기를 파악할 수 있습니다.',
        numberedItems: [
          '기기를 방별, 브랜드별로 목록화하십시오.',
          '각 기기가 사용하는 프로토콜(Zigbee, Z-Wave, Matter, Wi-Fi)을 기록하십시오.',
          '기본 제어에 클라우드 계정이 필요한 기기를 표시하십시오.',
          '현재 제조사 클라우드에서 실행 중인 자동화를 파악하십시오.',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: '로컬 전환 가능 기기',
        content:
          '**Zigbee, Z-Wave, Matter 또는 로컬 Wi-Fi API를 사용하는 기기는 로컬 제어로 전환할 수 있습니다. 클라우드 전용 기기는 일반적으로 교체 없이는 전환이 불가능합니다.** 프로토콜을 먼저 확인하십시오.',
        items: [
          'Zigbee 및 Z-Wave 기기는 허브의 코디네이터에 재페어링하면 됩니다.',
          'Matter 기기는 로컬 컨트롤러에 연결할 수 있습니다 — [Matter 로컬 제어 가이드](/ko/smart-home/matter-local-control-guide)를 참조하십시오.',
          '문서화된 로컬 API를 가진 로컬 Wi-Fi 기기는 로컬에서 제어할 수 있습니다.',
          'Apple 홈이나 Google Home에 등록한 Matter 기기는 먼저 삭제하지 않고도 Home Assistant와 공유할 수 있습니다. [Home Assistant Matter 문서](https://www.home-assistant.io/integrations/matter/)를 참조하십시오. Matter Server 앱은 Home Assistant OS에서만 공식 지원됩니다.',
          '재페어링이 항상 필요한 것은 아닙니다. Philips Hue 브리지는 그대로 두고 로컬로 작동하는 [Hue 통합](https://www.home-assistant.io/integrations/hue/)으로 연결할 수 있습니다.',
          'Z-Wave 기기는 지역별 무선 주파수용으로 제작되며 말단 기기는 바꿀 수 없습니다. 재사용하거나 구매하기 전에 지역을 확인하십시오. [Home Assistant의 Z-Wave 설명](https://www.home-assistant.io/docs/z-wave/)을 참조하십시오.',
          '국내에서 Zigbee·Z-Wave 동글 같은 무선기기를 구매할 때는 전파법에 따른 적합성평가(KC) 표시를 확인하십시오. 다만 판매 목적 없이 개인이 사용하려고 반입하는 1대는 면제 대상입니다([전파법 시행령 별표 6의2](https://www.law.go.kr/flDownload.do?gubun=&flSeq=107844923&bylClsCd=110201), [국립전파연구원 안내](https://www.rra.go.kr/ko/license/A_a_about.do)).',
          'SwitchBot 기기 상당수는 Home Assistant의 [SwitchBot Bluetooth 통합](https://www.home-assistant.io/integrations/switchbot/)으로 Bluetooth 범위 안에서는 허브 없이 로컬 연결할 수 있습니다.',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: '교체 vs 재페어링',
        content:
          '**로컬 지원 기기는 허브에 재페어링하십시오. 클라우드 전용 기기는 예산이 허용하는 대로 점진적으로 교체하십시오.** 프라이버시 위험이 높은 클라우드 기기를 우선적으로 교체하십시오.',
        columns: ['기기 유형', '로컬 전환 가능?', '방법'],
        rows: [
          { '기기 유형': 'Zigbee/Z-Wave 전구 및 센서', '로컬 전환 가능?': '예', '방법': '허브의 코디네이터에 재페어링' },
          { '기기 유형': 'Matter 기기', '로컬 전환 가능?': '예', '방법': '로컬 컨트롤러에 연결' },
          { '기기 유형': '로컬 Wi-Fi 기기(로컬 API)', '로컬 전환 가능?': '예', '방법': '통합을 통해 추가' },
          { '기기 유형': '클라우드 전용 카메라', '로컬 전환 가능?': '대체로 불가', '방법': 'RTSP 로컬 카메라 + Frigate로 교체' },
          { '기기 유형': '클라우드 음성 어시스턴트', '로컬 전환 가능?': '교체 필요', '방법': '로컬 음성 어시스턴트로 추가' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'Home Assistant로 전환',
        content:
          '**Home Assistant를 로컬 허브로 설정하고 기기 및 자동화를 이전하십시오.** 이것이 제조사 클라우드를 대체하는 제어 플레인이 됩니다.',
        items: [
          'Home Assistant를 설치하고 Zigbee/Z-Wave 코디네이터를 추가하십시오 — [Home Assistant 시작 가이드](/ko/smart-home/home-assistant-getting-started)를 참조하십시오.',
          '기기를 재페어링하고 자동화를 로컬에서 재구성하십시오.',
          '클라우드 서비스를 종료하기 전에 인터넷 없이 모든 것이 작동하는지 확인하십시오.',
        ],
      },
      routines: {
        id: 'routines',
        title: 'Alexa 또는 Google 루틴 다시 만들기',
        content:
          '**루틴은 직접 다시 만든다고 계획하십시오. 기기를 새 허브로 옮겨도 클라우드의 루틴은 따라오지 않습니다.** Home Assistant 자동화가 이를 대신합니다.',
        items: [
          '변경하기 전에 각 루틴의 실행 조건, 동작, 시간을 적어 두십시오.',
          'Home Assistant 자동화로 하나씩 다시 만들고 실제 기기로 시험하십시오.',
          '새 자동화가 작동하는 것을 확인한 뒤에 이전 루틴을 끄고, 삭제는 나중에 하십시오.',
        ],
      },
      retire: {
        id: 'retire',
        title: 'Alexa/Google 종료',
        content:
          '**로컬 제어와 로컬 음성 어시스턴트가 작동하면 클라우드 어시스턴트와 계정을 종료하십시오.** 전환 기간 동안 음성 제어를 유지하기 위해 이 단계를 마지막에 수행하십시오.',
        items: [
          'Alexa/Google을 사용하던 기능을 로컬 제어가 모두 커버하는지 확인하십시오.',
          '제조사 앱에서 기기를 삭제하고 계정을 비활성화하십시오.',
          '안전 관련 자동화는 로컬 허브에서 결정론적으로 유지하십시오.',
          'Alexa를 정리한다면 먼저 앱의 개인정보 설정에서 음성 기록을 삭제하십시오([Amazon 도움말(영문)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)).',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: '로컬 음성 추가',
        content:
          '**클라우드 음성을 로컬 어시스턴트로 교체하여 클라우드 없이 핸즈프리 제어를 유지하십시오.** 이것이 완전한 이전의 마지막 단계입니다.',
        items: [
          'Assist + Whisper + Piper로 로컬 음성 어시스턴트를 구축하십시오 — [로컬 음성 어시스턴트 가이드](/ko/smart-home/local-voice-assistant-smart-home)를 참조하십시오.',
          '자연어 이해를 위해 로컬 LLM을 추가하십시오 — [로컬 LLM으로 스마트홈 운영](/ko/smart-home/local-llm-smart-home-complete-guide)을 참조하십시오.',
          '전체적인 최종 상태는 [로컬 스마트홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide)를 참조하십시오.',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: '스마트홈을 제어하는 휴대폰 교체하기',
        content:
          '**기기는 휴대폰이 아니라 허브와 페어링되어 있으므로, 새 휴대폰으로 바꿔도 모든 기기를 다시 페어링할 필요는 없습니다. 새 휴대폰에서 다시 로그인하고 몇 가지 권한만 다시 허용하면 됩니다.** 예외는 집을 휴대폰 플랫폼 계정에 묶어 두는 생태계입니다.',
        items: [
          'Zigbee, Z-Wave, Thread 기기는 허브의 코디네이터 또는 보더 라우터와 계속 페어링된 상태로 남습니다. 휴대폰은 리모컨일 뿐입니다.',
          'Home Assistant: 새 휴대폰에 Companion 앱을 설치하고 Home Assistant 자격 증명으로 로그인한 다음, 기기 이름을 정하고 위치 및 알림 권한을 다시 허용합니다. [Companion 앱 설정](https://companion.home-assistant.io/docs/getting_started/)을 참고하세요.',
          'Mobile App 통합과 Person 엔티티에서 이전 휴대폰 항목을 삭제하세요. 그렇지 않으면 센서가 중복되거나 위치 오류가 생길 수 있습니다. [Companion 앱 문제 해결](https://companion.home-assistant.io/docs/troubleshooting/faqs)을 참고하세요.',
          'Apple 홈: Matter 페어링은 iCloud 키체인으로 동기화되므로 같은 Apple 계정으로 로그인하세요. iPhone 15 Pro 이상은 허브 없이도 Thread 액세서리를 제어할 수 있지만, HomePod mini나 Apple TV 같은 홈 허브를 두는 것이 권장됩니다. [Apple: Matter 액세서리 페어링 및 관리](https://support.apple.com/en-us/102135)를 참고하세요.',
          '제조사 클라우드 앱: 같은 제조사 계정으로 로그인하세요. 기기는 휴대폰이 아니라 계정에 속해 있습니다.',
          'iPhone에서 Android로 바꾸는 경우는 다릅니다. Apple 홈 앱은 Android에서 사용할 수 없으며, Matter 기기를 다른 생태계로 옮기려면 현재 앱에서 새 페어링 코드를 생성하거나 기기를 삭제한 뒤 다시 등록해야 합니다. Home Assistant처럼 허브 중심으로 구성하면 이 문제를 피할 수 있습니다.',
          '새 휴대폰이 모든 것을 제어할 때까지 이전 휴대폰을 보관하고, 그 전에는 초기화하지 마세요.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '기존 기기를 그대로 사용할 수 있습니까?', a: 'Zigbee, Z-Wave, Matter 또는 로컬 Wi-Fi API를 사용하는 기기는 Home Assistant와 같은 로컬 허브에 재페어링할 수 있습니다. 기본 제어에 제조사 계정이 필요한 클라우드 전용 기기만 점진적으로 교체하면 됩니다.' },
          { q: '로컬로 전환할 수 없는 기기는 무엇입니까?', a: '제조사 클라우드에 완전히 의존하는 클라우드 전용 기기(일부 카메라, 초인종, 독점 에코시스템)는 일반적으로 로컬 전환이 불가능하며, Frigate와 함께 사용하는 RTSP 카메라와 같은 로컬 지원 대안으로 교체해야 합니다.' },
          { q: '이전하는 데 얼마나 걸립니까?', a: '설정 규모에 따라 다르지만, 방 단위로 이전하면 작업이 분산되어 다운타임을 피할 수 있습니다. 대략적인 추정으로, 소규모 구성은 메인 허브와 몇 개의 방을 주말에 이전할 수 있고, 이후 몇 주에 걸쳐 클라우드 전용 기기를 점진적으로 교체합니다.' },
          { q: '이전 후 음성 제어를 잃게 됩니까?', a: '아닙니다. 클라우드 음성 어시스턴트를 종료하기 전에 로컬 음성 어시스턴트를 추가하면 됩니다. Assist, Whisper, Piper 스택(선택적으로 로컬 LLM 포함)은 클라우드 없이 Alexa나 Google을 대체하여 핸즈프리 제어를 제공합니다.' },
          { q: '휴대폰을 바꾸면 스마트홈 기기를 다시 페어링해야 하나요?', a: '보통은 필요 없습니다. 기기는 휴대폰이 아니라 허브나 홈 계정과 페어링되어 있으므로, 새 휴대폰에 앱을 설치하고 다시 로그인하면 됩니다. Home Assistant에서는 위치 및 알림 권한을 다시 허용하고 이전 휴대폰의 기기 항목을 삭제해야 합니다. iPhone과 Android 사이를 오가는 경우에는 기기를 다시 등록해야 할 수 있습니다.' },
          { q: 'Alexa에서 Google Home이나 Apple 홈으로 바꾸면 기기를 계속 쓸 수 있습니까?', a: '대체로 가능하지만 자동으로 옮겨지지는 않습니다. Matter 기기는 설정 코드로 앱 간에 공유할 수 있습니다. 그 밖의 기기는 새 플랫폼이 해당 브랜드를 지원해야 하며 계정을 다시 연결해야 합니다. 방과 루틴은 새로 설정합니다.' },
          { q: 'Alexa를 떠나 HomePod mini 2를 쓰려고 합니다. 기기는 어떻게 옮깁니까?', a: 'HomePod mini 2(2026년 10월 발표)는 Apple 홈용 스피커이므로 기기가 Apple 홈이나 Matter를 지원해야 합니다. Matter 기기는 현재 앱에서 받은 코드로 추가하고, 장면과 자동화는 홈 앱에서 다시 만드십시오. 그 밖의 기기는 Home Assistant의 HomeKit Bridge로 Apple 홈에 연결할 수 있습니다. Siri는 제조사 어시스턴트이며 로컬 어시스턴트가 아닙니다.' },
          { q: '루틴은 새 허브나 어시스턴트로 자동 이전됩니까?', a: '자동 이전을 기대하지 마십시오. 각 루틴을 적어 두고 새 시스템에서 다시 만들어 시험한 뒤 이전 것을 끄십시오.' },
          { q: 'Home Assistant로 이전하는 동안 Alexa를 계속 쓸 수 있습니까?', a: '가능합니다. 유료 서비스인 Home Assistant Link(이전 명칭 Home Assistant Cloud)나 손이 많이 가는 자체 제작 스킬로 기기를 Alexa에 공개할 수 있습니다. 음성 명령은 여전히 Amazon을 거치므로 임시 연결일 뿐 로컬 최종 상태는 아닙니다.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Home Assistant: Matter 통합(영문)](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Z-Wave(영문)](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant: Philips Hue 통합(영문)](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant: Alexa Smart Home 스킬(영문)](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant: HomeKit Bridge(영문)](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant: SwitchBot Bluetooth 통합(영문)](https://www.home-assistant.io/integrations/switchbot/)',
          '[Home Assistant 2026.12 릴리스 노트(영문)](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[국립전파연구원: 적합성평가 제도](https://www.rra.go.kr/ko/license/A_a_about.do)',
          '[Companion 앱: 시작하기(영문)](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple: Matter 액세서리 페어링(영문)](https://support.apple.com/en-us/102135)',
          '[Apple: HomePod mini 2 발표(영문)](https://www.apple.com/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon: Alexa 음성 녹음 관리(영문)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Home Assistant 시작 가이드](/ko/smart-home/home-assistant-getting-started) — 목적지 허브 설정',
          '[로컬 스마트홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide) — 최종 상태',
          '[완전 로컬 음성 어시스턴트 구축](/ko/smart-home/local-voice-assistant-smart-home) — Alexa/Google 대체',
          '[Matter와 로컬 제어](/ko/smart-home/matter-local-control-guide) — 로컬에서 기기 연결',
          '[스마트홈 생태계 비교](/ko/smart-home/smart-home-ecosystems-compared) — 옮겨 갈 플랫폼 고르기',
        ],
      },
    },
    schemaExtras: { inLanguage: 'ko' },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-fr.webp',
    title: 'Comment Migrer d\'une Maison Connectée Cloud vers le Contrôle Local (2026)',
    seoTitle: 'Migrer d\'Alexa à Home Assistant : Contrôle Local (2026)',
    intro:
      'Migrer d\'une maison connectée cloud vers le contrôle local signifie auditer vos dépendances cloud, déplacer les appareils vers un hub local et mettre les assistants cloud hors service. Ce guide pas à pas montre comment auditer, quels appareils peuvent passer en local, quand remplacer plutôt que réappairer, comment passer à Home Assistant et comment ajouter un assistant vocal local à la place d\'Alexa ou Google.',
    metaDescription:
      'Quitter Alexa : transférez vos appareils vers Home Assistant, recréez les routines et ajoutez une commande vocale locale. Guide complet pas à pas.',
    twitterDescription:
      'Passez d\'Alexa/Google à une maison connectée locale : auditez les dépendances cloud, réappairez ou remplacez les appareils, passez à Home Assistant, ajoutez la voix locale.',
    readTime: '12 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs de maison connectée cloud passant au contrôle local',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'migrer d\'alexa à home assistant',
      'cloud vers local maison connectée',
      'remplacer alexa par home assistant',
      'passer maison connectée en local',
      'quitter google home',
    ],
    leadAnswerBlock:
      '**Migrez en auditant vos dépendances cloud, en passant les appareils à capacité locale vers Home Assistant (réappairage ou remplacement) et en remplaçant Alexa ou Google par un assistant vocal local.** Procédez pièce par pièce pour que la maison continue de fonctionner.',
    quickAnswerTop: {
      fr: {
        question: 'Comment migrer d\'une maison connectée cloud vers le contrôle local ?',
        answer:
          'Listez vos appareils et lesquels dépendent d\'un cloud, déplacez les appareils à capacité locale (Zigbee, Z-Wave, Matter, Wi-Fi local) vers Home Assistant en les réappairant, remplacez les appareils tout-cloud au fil du temps et mettez Alexa ou Google hors service en ajoutant un assistant vocal local. Migrez progressivement, une pièce à la fois.',
        bullets: [
          'Auditez quels appareils dépendent d\'un cloud du fabricant',
          'Réappairez les appareils à capacité locale à Home Assistant',
          'Remplacez les appareils tout-cloud progressivement',
          'Ajoutez la voix locale pour remplacer Alexa/Google',
          'Migrez pièce par pièce pour éviter les coupures',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Auditer les dépendances cloud', anchor: 'audit' },
      { label: 'Quels appareils peuvent passer en local', anchor: 'which-local' },
      { label: 'Remplacer vs réappairer', anchor: 'replace-repair' },
      { label: 'Passer à Home Assistant', anchor: 'move-ha' },
      { label: 'Recréer les routines', anchor: 'routines' },
      { label: 'Mettre Alexa/Google hors service', anchor: 'retire' },
      { label: 'Ajouter la voix locale', anchor: 'local-voice' },
      { label: 'Nouveau téléphone', anchor: 'new-phone' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Migrez vers le local en auditant les dépendances cloud, en réappairant les appareils à capacité locale à Home Assistant, en remplaçant les tout-cloud et en ajoutant la voix locale.' },
      { type: 'plain-terms', content: 'Passer d\'une maison connectée cloud à une maison locale ne signifie pas tout jeter. Beaucoup d\'appareils parlent déjà des protocoles locaux et ont juste besoin d\'être réappairés à un hub local. Vous remplacez les tout-cloud au fil du temps et échangez votre assistant vocal cloud contre un local.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Commencez par auditer quels appareils dépendent d\'un cloud du fabricant',
          'Les appareils à capacité locale (Zigbee, Z-Wave, Matter, Wi-Fi local) peuvent être réappairés à Home Assistant',
          'Remplacez les appareils tout-cloud progressivement plutôt que tous d\'un coup',
          'Déplacez le contrôle et les automatisations vers un hub local Home Assistant',
          'Mettez Alexa/Google hors service en ajoutant un assistant vocal local',
          'Migrez pièce par pièce pour que la maison continue de fonctionner',
        ],
      },
      audit: {
        id: 'audit',
        title: 'Auditez vos dépendances cloud',
        content:
          '**Listez chaque appareil et notez lesquels ont besoin d\'un cloud du fabricant pour fonctionner.** Cela vous indique ce qui peut être réappairé en local et ce qui doit être remplacé.',
        numberedItems: [
          'Inventoriez vos appareils par pièce et par marque.',
          'Notez le protocole utilisé par chacun (Zigbee, Z-Wave, Matter, Wi-Fi).',
          'Repérez les appareils qui exigent un compte cloud pour le contrôle de base.',
          'Identifiez quelles automatisations tournent actuellement dans un cloud du fabricant.',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: 'Quels appareils peuvent passer en local',
        content:
          '**Les appareils utilisant Zigbee, Z-Wave, Matter ou une API Wi-Fi locale peuvent passer au contrôle local ; les appareils tout-cloud ne le peuvent généralement pas sans remplacement.** Vérifiez d\'abord le protocole.',
        items: [
          'Les appareils Zigbee et Z-Wave se réappairent à un coordinateur sur votre hub.',
          'Les appareils Matter peuvent s\'appairer à un contrôleur local — voir [contrôle local avec Matter](/fr/smart-home/matter-local-control-guide).',
          'Les appareils Wi-Fi local avec une API locale documentée peuvent être contrôlés en local.',
          'Un appareil Matter déjà installé dans Apple Maison ou Google Home peut être partagé avec Home Assistant sans être retiré au préalable — voir la [documentation Matter de Home Assistant](https://www.home-assistant.io/integrations/matter/). L\'application Matter Server n\'est officiellement prise en charge que sur Home Assistant OS.',
          'Le réappairage n\'est pas toujours nécessaire : un pont Philips Hue peut rester en place et se connecter par l\'[intégration Hue](https://www.home-assistant.io/integrations/hue/), qui fonctionne en local.',
          'Les appareils Z-Wave sont conçus pour une région radio, non modifiable sur les périphériques : vérifiez la région avant d\'en réutiliser ou d\'en acheter — voir [Home Assistant et Z-Wave](https://www.home-assistant.io/docs/z-wave/).',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: 'Remplacer vs réappairer',
        content:
          '**Réappairez les appareils à capacité locale à votre hub ; remplacez les tout-cloud au fil du temps selon le budget.** Priorisez le remplacement des appareils cloud au plus haut risque de confidentialité d\'abord.',
        columns: ['Type d\'appareil', 'Peut passer en local ?', 'Comment'],
        rows: [
          { 'Type d\'appareil': 'Ampoules et capteurs Zigbee/Z-Wave', 'Peut passer en local ?': 'Oui', 'Comment': 'Réappairer à un coordinateur sur le hub' },
          { 'Type d\'appareil': 'Appareils Matter', 'Peut passer en local ?': 'Oui', 'Comment': 'Appairer à un contrôleur local' },
          { 'Type d\'appareil': 'Appareils Wi-Fi local (API locale)', 'Peut passer en local ?': 'Oui', 'Comment': 'Ajouter via intégration' },
          { 'Type d\'appareil': 'Caméras tout-cloud', 'Peut passer en local ?': 'Souvent non', 'Comment': 'Remplacer par RTSP local + Frigate' },
          { 'Type d\'appareil': 'Assistants vocaux cloud', 'Peut passer en local ?': 'Remplacer', 'Comment': 'Ajouter un assistant vocal local' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'Passer à Home Assistant',
        content:
          '**Configurez Home Assistant comme votre hub local et migrez-y les appareils et automatisations.** Cela devient le plan de contrôle qui remplace le cloud du fabricant.',
        items: [
          'Installez Home Assistant et ajoutez un coordinateur Zigbee/Z-Wave — voir [Home Assistant : premiers pas](/fr/smart-home/home-assistant-getting-started).',
          'Réappairez les appareils et reconstruisez les automatisations en local.',
          'Confirmez que tout fonctionne hors ligne avant de mettre les services cloud hors service.',
        ],
      },
      routines: {
        id: 'routines',
        title: 'Recréer vos routines Alexa ou Google',
        content:
          '**Prévoyez de recréer vos routines à la main : un appareil qui passe sur un nouveau hub n\'emporte pas ses routines cloud.** Les automatisations Home Assistant les remplacent.',
        items: [
          'Avant toute modification, notez chaque routine : déclencheur, actions et horaire.',
          'Recréez les routines une par une sous forme d\'automatisations Home Assistant et testez-les avec les vrais appareils.',
          'Désactivez l\'ancienne routine seulement quand la nouvelle fonctionne ; supprimez-la plus tard.',
        ],
      },
      retire: {
        id: 'retire',
        title: 'Mettre Alexa/Google hors service',
        content:
          '**Une fois le contrôle local et un assistant vocal local fonctionnels, mettez les assistants et comptes cloud hors service.** Faites-le en dernier pour garder le contrôle vocal pendant la transition.',
        items: [
          'Vérifiez que le contrôle local couvre ce pour quoi vous utilisiez Alexa/Google.',
          'Retirez les appareils des apps du fabricant et désactivez les comptes.',
          'Gardez les automatisations de sécurité déterministes sur le hub local.',
          'Si vous arrêtez Alexa, effacez d\'abord l\'historique vocal, dans la rubrique de confidentialité d\'Alexa de l\'application — voir l\'[aide Amazon (en anglais)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW).',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: 'Ajouter la voix locale',
        content:
          '**Remplacez la voix cloud par un assistant local pour garder le contrôle mains libres sans le cloud.** C\'est la dernière étape d\'une migration complète.',
        items: [
          'Construisez un assistant vocal local avec Assist + Whisper + Piper — voir [le guide de l\'assistant vocal local](/fr/smart-home/local-voice-assistant-smart-home).',
          'Ajoutez un LLM local pour la compréhension du langage naturel — voir [faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide).',
          'Pour l\'état de destination complet, voir [le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide).',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: 'Changer le téléphone qui pilote votre maison connectée',
        content:
          '**Vos appareils sont appairés à votre hub, pas à votre téléphone : un nouveau téléphone n\'oblige donc pas à tout réappairer — vous vous reconnectez et accordez de nouveau quelques autorisations.** L\'exception concerne les écosystèmes qui lient la maison à un compte de la plateforme du téléphone.',
        items: [
          'Les appareils Zigbee, Z-Wave et Thread restent appairés au coordinateur ou au routeur de bordure de votre hub ; le téléphone n\'est qu\'une télécommande.',
          'Home Assistant : installez l\'application Companion sur le nouveau téléphone, connectez-vous avec vos identifiants Home Assistant, choisissez un nom d\'appareil et accordez de nouveau les autorisations de localisation et de notification — voir la [configuration de l\'application Companion](https://companion.home-assistant.io/docs/getting_started/).',
          'Supprimez l\'entrée de l\'ancien téléphone dans l\'intégration Mobile App et dans votre entité Person, sinon des capteurs en double et des erreurs de localisation peuvent apparaître — voir le [dépannage de l\'application Companion](https://companion.home-assistant.io/docs/troubleshooting/faqs).',
          'Apple Maison : les appairages Matter se synchronisent via le Trousseau iCloud ; connectez-vous donc avec le même compte Apple ; un iPhone 15 Pro ou plus récent peut piloter des accessoires Thread sans hub, mais un hub domestique comme un HomePod mini ou une Apple TV reste recommandé — voir [Apple : appairer et gérer les accessoires Matter](https://support.apple.com/en-us/102135).',
          'Applications cloud des fabricants : connectez-vous avec le même compte ; les appareils appartiennent au compte, pas au téléphone.',
          'Passer d\'un iPhone à un Android est différent : l\'app Apple Maison n\'existe pas sur Android, et déplacer un appareil Matter vers un autre écosystème suppose de générer un nouveau code d\'appairage dans l\'application actuelle ou de le supprimer puis de le remettre en service. Une installation centrée sur un hub, comme Home Assistant, évite ce problème.',
          'Gardez l\'ancien téléphone jusqu\'à ce que le nouveau pilote tout, et ne le réinitialisez pas avant.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Puis-je garder mes appareils existants ?', a: 'Beaucoup d\'entre eux, oui. Les appareils utilisant Zigbee, Z-Wave, Matter ou une API Wi-Fi locale peuvent être réappairés à un hub local comme Home Assistant. Seuls les appareils tout-cloud qui exigent un compte du fabricant pour le contrôle de base doivent être remplacés au fil du temps.' },
          { q: 'Qu\'est-ce qui ne peut pas passer en local ?', a: 'Les appareils tout-cloud qui dépendent entièrement d\'un cloud du fabricant — souvent certaines caméras, sonnettes et écosystèmes propriétaires — ne peuvent généralement pas passer en local et doivent être remplacés par des alternatives à capacité locale, comme des caméras RTSP appairées avec Frigate.' },
          { q: 'Combien de temps prend la migration ?', a: 'Cela varie avec la taille de votre installation, mais migrer pièce par pièce répartit le travail et évite les coupures. À titre indicatif, une petite installation peut déplacer son hub principal et quelques pièces en un week-end, puis les appareils tout-cloud se remplacent progressivement sur des semaines.' },
          { q: 'Est-ce que je perds le contrôle vocal en migrant ?', a: 'Non, si vous ajoutez un assistant vocal local avant de mettre celui du cloud hors service. Un stack local d\'Assist, Whisper et Piper, optionnellement avec un LLM local, remplace Alexa ou Google pour le contrôle mains libres sans le cloud.' },
          { q: 'Dois-je réappairer mes appareils connectés en changeant de téléphone ?', a: 'En général non. Les appareils sont appairés à votre hub ou à votre compte domestique, pas au téléphone : vous installez l\'application sur le nouveau téléphone et vous vous reconnectez. Avec Home Assistant, vous accordez aussi de nouveau les autorisations de localisation et de notification et supprimez l\'entrée de l\'ancien téléphone ; le passage d\'un iPhone à un Android est le cas qui peut exiger une remise en service.' },
          { q: 'Passer d\'Alexa à un autre assistant vocal, est-ce compliqué ?', a: 'Pas forcément, mais rien ne se transfère tout seul. Un appareil Matter se partage d\'une application à une autre avec un code de configuration. Les autres ne fonctionnent que si la nouvelle plateforme prend en charge leur marque, après avoir relié de nouveau le compte. Pièces et routines sont à recréer.' },
          { q: 'Je quitte Alexa : comment transférer mes appareils vers le HomePod mini 2 ?', a: 'Le HomePod mini 2 (annoncé en octobre 2026, 169 € en France) est une enceinte Apple Maison : les appareils doivent être compatibles Apple Maison ou Matter. Ajoutez les appareils Matter avec un code issu de leur application actuelle, puis recréez scènes et automatisations dans l\'app Maison. Home Assistant peut exposer d\'autres appareils à Apple Maison via HomeKit Bridge. Siri reste un assistant de fabricant, pas un assistant local.' },
          { q: 'Comment passer d\'un ancien assistant vocal à un nouveau sans tout reconfigurer ?', a: 'Une partie est à refaire. Gardez le même hub, comme Home Assistant, pour les appareils et les automatisations : l\'assistant vocal devient alors une couche qu\'on peut changer. Les routines créées chez le fabricant sont à recréer.' },
          { q: 'Puis-je continuer à utiliser Alexa pendant la migration vers Home Assistant ?', a: 'Oui. Home Assistant peut exposer des appareils à Alexa, soit via le service payant Home Assistant Link (ex-Home Assistant Cloud), soit via une skill à créer soi-même, qui demande beaucoup de travail. Les commandes vocales passent toujours par Amazon : c\'est une passerelle, pas l\'objectif local.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Home Assistant : intégration Matter (en anglais)](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant : Z-Wave (en anglais)](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant : intégration Philips Hue (en anglais)](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant : skill Alexa Smart Home (en anglais)](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant : HomeKit Bridge (en anglais)](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant 2026.12, notes de version (en anglais)](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Application Companion : premiers pas (en anglais)](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple : appairer des accessoires Matter (en anglais)](https://support.apple.com/en-us/102135)',
          '[Apple : annonce du HomePod mini 2](https://www.apple.com/fr/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon : gérer les enregistrements vocaux Alexa (en anglais)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Home Assistant : premiers pas](/fr/smart-home/home-assistant-getting-started) — configurer le hub de destination',
          '[Le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide) — l\'état final',
          '[Construire un assistant vocal entièrement local](/fr/smart-home/local-voice-assistant-smart-home) — remplacer Alexa/Google',
          '[Matter et contrôle local](/fr/smart-home/matter-local-control-guide) — appairer les appareils en local',
          '[Les écosystèmes domotiques comparés](/fr/smart-home/smart-home-ecosystems-compared) — choisir la plateforme d\'arrivée',
        ],
      },
    },
    schemaExtras: { inLanguage: 'fr' },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-ja.webp',
    title: 'クラウドのスマートホームからローカル制御へ移行する方法（2026）',
    seoTitle: 'Alexa→Home Assistant移行ガイド（2026）',
    intro:
      'クラウドのスマートホームからローカル制御へ移行するとは、クラウド依存を棚卸しし、機器をローカルハブへ移し、クラウドアシスタントの利用をやめることです。本ステップバイステップのガイドは、棚卸しの方法、どの機器がローカル化できるか、交換と再ペアリングのどちらにすべきか、Home Assistant への移行方法、そして Alexa や Google の代わりにローカル音声アシスタントを追加する方法を示します。',
    metaDescription:
      'Alexa や Google から Home Assistant へ移る手順：クラウド依存の棚卸し、使える機器の引き継ぎ、定型アクションの作り直し、ローカル音声の追加を解説します。',
    twitterDescription:
      'Alexa/Google からローカルスマートホームへ：クラウド依存を棚卸しし、機器を再ペアリングまたは交換し、Home Assistant へ切り替え、ローカル音声を追加。',
    readTime: '12分で読める',
    educationalLevel: 'Intermediate',
    audience: 'ローカル制御へ移行する既存のクラウドスマートホームユーザー',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'alexa から home assistant 移行',
      'クラウドからローカル スマートホーム',
      'alexa を home assistant に置き換え',
      'スマートホーム ローカル化',
      'google home をやめる',
    ],
    leadAnswerBlock:
      '**クラウド依存を棚卸しし、ローカル対応機器を Home Assistant へ移し（可能なら再ペアリング、無理なら交換）、Alexa や Google をローカル音声アシスタントに置き換えることで移行します。** 家が一貫して機能し続けるよう、部屋ごとに進めましょう。',
    quickAnswerTop: {
      ja: {
        question: 'クラウドのスマートホームからローカル制御へどう移行しますか？',
        answer:
          '機器とそのうちどれがクラウドに依存するかを一覧にし、ローカル対応機器（Zigbee、Z-Wave、Matter、ローカル Wi-Fi）を再ペアリングして Home Assistant へ移し、クラウド専用機器を時間をかけて交換し、ローカル音声アシスタントを追加して Alexa や Google の利用をやめます。部屋ごとに、段階的に移行しましょう。',
        bullets: [
          'どの機器がメーカーのクラウドに依存するか棚卸しする',
          'ローカル対応機器を Home Assistant に再ペアリングする',
          'クラウド専用機器を段階的に交換する',
          'Alexa/Google を置き換えるローカル音声を追加する',
          'ダウンタイムを避けるため部屋ごとに移行する',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'クラウド依存を棚卸し', anchor: 'audit' },
      { label: 'どの機器がローカル化できるか', anchor: 'which-local' },
      { label: '交換 対 再ペアリング', anchor: 'replace-repair' },
      { label: 'Home Assistant へ移行', anchor: 'move-ha' },
      { label: 'ルーティンの作り直し', anchor: 'routines' },
      { label: 'Alexa/Google の利用終了', anchor: 'retire' },
      { label: 'ローカル音声を追加', anchor: 'local-voice' },
      { label: '新しいスマートフォン', anchor: 'new-phone' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '出典', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'クラウド依存を棚卸しし、ローカル対応機器を Home Assistant へ再ペアリングし、クラウド専用機器を交換し、ローカル音声を追加して、ローカルへ移行します。' },
      { type: 'plain-terms', content: 'クラウドのスマートホームからローカルへ切り替えるのは、すべてを捨てることではありません。多くの機器はすでにローカルプロトコルを話し、ローカルハブへ再ペアリングするだけで済みます。クラウド専用機器は時間をかけて交換し、クラウド音声アシスタントをローカルのものに替えます。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'まず、どの機器がメーカーのクラウドに依存するかを棚卸しする',
          'ローカル対応機器（Zigbee、Z-Wave、Matter、ローカル Wi-Fi）は Home Assistant に再ペアリングできる',
          'クラウド専用機器は一度にではなく段階的に交換する',
          '制御と自動化をローカルの Home Assistant ハブへ移す',
          'ローカル音声アシスタントを追加して Alexa/Google の利用をやめる',
          '家が一貫して機能し続けるよう、部屋ごとに移行する',
        ],
      },
      audit: {
        id: 'audit',
        title: 'クラウド依存を棚卸しする',
        content:
          '**各機器を一覧にし、どれが機能のためにメーカーのクラウドを必要とするか記録しましょう。** これで、ローカルで再ペアリングできるものと交換が必要なものが分かります。',
        numberedItems: [
          '機器を部屋とブランドごとに棚卸しします。',
          '各機器が使うプロトコル（Zigbee、Z-Wave、Matter、Wi-Fi）を記録します。',
          '基本制御にクラウドアカウントを要する機器に印を付けます。',
          '現在どの自動化がメーカーのクラウドで動いているか特定します。',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: 'どの機器がローカル化できるか',
        content:
          '**Zigbee、Z-Wave、Matter、またはローカル Wi-Fi API を使う機器はローカル制御へ移せます；クラウド専用機器は概して交換なしには移せません。** まずプロトコルを確認しましょう。',
        items: [
          'Zigbee と Z-Wave の機器はハブ上のコーディネーターへ再ペアリングします。',
          'Matter 機器はローカルコントローラーへコミッショニングできます——[Matter のローカル制御](/ja/smart-home/matter-local-control-guide)を参照。',
          '文書化されたローカル API を備えるローカル Wi-Fi 機器はローカルで制御できます。',
          'Apple ホームや Google Home に登録済みの Matter 機器は、削除せずに Home Assistant へ共有できます。[Home Assistant の Matter ドキュメント](https://www.home-assistant.io/integrations/matter/)を参照してください。Matter Server アプリの公式サポートは Home Assistant OS のみです。',
          '再ペアリングが不要な場合もあります。Philips Hue ブリッジはそのまま残し、ローカルで動く [Hue 連携](https://www.home-assistant.io/integrations/hue/)で接続できます。',
          'Z-Wave 機器は地域ごとの無線周波数向けに作られ、端末側は変更できません。流用や購入の前に対応地域を確認してください。[Home Assistant の Z-Wave 解説](https://www.home-assistant.io/docs/z-wave/)を参照。',
          '日本の場合、Zigbee や Z-Wave のドングルなど無線機器は技適マークを確認してから購入してください。マークのない機器は使用すると電波法違反になる場合があります（[総務省の Q&A](https://www.tele.soumu.go.jp/j/adm/monitoring/summary/qa/giteki_mark/)）。',
          'SwitchBot 機器の多くは Home Assistant の [SwitchBot Bluetooth 連携](https://www.home-assistant.io/integrations/switchbot/)でBluetooth の届く範囲であればハブなしにローカル接続できます。一方、公式の [Nature Remo 連携](https://www.home-assistant.io/integrations/nature_remo/)は Nature のクラウド API を使うため、完全なローカル制御にはなりません。',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: '交換 対 再ペアリング',
        content:
          '**ローカル対応機器はハブへ再ペアリングし、クラウド専用機器は予算が許す範囲で時間をかけて交換しましょう。** プライバシーリスクが最も高いクラウド機器を最初に交換することを優先します。',
        columns: ['機器の種類', 'ローカル化できるか', '方法'],
        rows: [
          { '機器の種類': 'Zigbee/Z-Wave の電球＆センサー', 'ローカル化できるか': '可', '方法': 'ハブ上のコーディネーターへ再ペアリング' },
          { '機器の種類': 'Matter 機器', 'ローカル化できるか': '可', '方法': 'ローカルコントローラーへコミッショニング' },
          { '機器の種類': 'ローカル Wi-Fi 機器（ローカル API）', 'ローカル化できるか': '可', '方法': '統合で追加' },
          { '機器の種類': 'クラウド専用カメラ', 'ローカル化できるか': 'しばしば不可', '方法': 'ローカル RTSP + Frigate で交換' },
          { '機器の種類': 'クラウド音声アシスタント', 'ローカル化できるか': '交換', '方法': 'ローカル音声アシスタントを追加' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'Home Assistant へ移行',
        content:
          '**Home Assistant をローカルハブとしてセットアップし、機器と自動化をそこへ移しましょう。** これがメーカーのクラウドを置き換える制御の中枢になります。',
        items: [
          'Home Assistant をインストールし、Zigbee/Z-Wave コーディネーターを追加します——[Home Assistant 入門](/ja/smart-home/home-assistant-getting-started)を参照。',
          '機器を再ペアリングし、自動化をローカルで作り直します。',
          'クラウドサービスの利用をやめる前に、すべてがオフラインで動くことを確認します。',
        ],
      },
      routines: {
        id: 'routines',
        title: 'Alexa・Google の定型アクションを作り直す',
        content:
          '**定型アクション（ルーティン）は手作業で作り直す前提で計画してください。機器を新しいハブへ移しても、クラウド上の定型アクションは一緒に移りません。** Home Assistant のオートメーションで置き換えます。',
        items: [
          '何かを変える前に、各定型アクションのきっかけ、動作、時刻を書き出します。',
          'Home Assistant のオートメーションとして一つずつ作り直し、実際の機器で確かめます。',
          '新しいほうが動くことを確認してから古いものを無効にし、削除は後で行います。',
        ],
      },
      retire: {
        id: 'retire',
        title: 'Alexa/Google の利用をやめる',
        content:
          '**ローカル制御とローカル音声アシスタントが動いたら、クラウドアシスタントとアカウントの利用をやめましょう。** 移行中も音声制御を保つため、これは最後に行います。',
        items: [
          'ローカル制御が、Alexa/Google で使っていたことをカバーするか確認します。',
          'メーカーのアプリから機器を削除し、アカウントを無効化します。',
          '決定論的な安全自動化はローカルハブに残します。',
          'Alexa をやめる場合は、先にアプリのプライバシー設定で音声履歴を削除してください（[Amazon ヘルプ（英語）](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)）。',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: 'ローカル音声を追加',
        content:
          '**クラウド音声をローカルアシスタントに置き換え、クラウドなしでハンズフリー制御を保ちましょう。** これは完全移行の最終ステップです。',
        items: [
          'Assist + Whisper + Piper でローカル音声アシスタントを作ります——[ローカル音声アシスタントのガイド](/ja/smart-home/local-voice-assistant-smart-home)を参照。',
          '自然言語理解のためにローカル LLM を追加します——[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide)を参照。',
          '到達すべき最終形は[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide)を参照。',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: 'スマートホームを操作するスマートフォンを買い替える',
        content:
          '**デバイスはスマートフォンではなくハブとペアリングされているため、スマートフォンを買い替えても全デバイスの再ペアリングは不要です。新しい端末で再度サインインし、いくつかの権限を許可し直すだけです。** 例外は、住まいをスマートフォンのプラットフォームのアカウントに紐づけるエコシステムです。',
        items: [
          'Zigbee、Z-Wave、Thread のデバイスは、ハブ上のコーディネーターまたはボーダールーターとペアリングされたままです。スマートフォンはリモコンにすぎません。',
          'Home Assistant：新しい端末に Companion アプリをインストールし、Home Assistant の認証情報でサインインして、デバイス名を選び、位置情報と通知の権限を許可し直します。[Companion アプリのセットアップ](https://companion.home-assistant.io/docs/getting_started/)を参照してください。',
          'Mobile App 連携と Person エンティティから古い端末のエントリを削除してください。残すとセンサーの重複や位置情報の不具合が起きることがあります。[Companion アプリのトラブルシューティング](https://companion.home-assistant.io/docs/troubleshooting/faqs)を参照してください。',
          'Apple ホーム：Matter のペアリングは iCloud キーチェーンで同期されるため、同じ Apple アカウントでサインインします。iPhone 15 Pro 以降はハブがなくても Thread アクセサリを操作できますが、HomePod mini や Apple TV などのホームハブの利用が推奨されます。[Apple：Matter アクセサリのペアリングと管理](https://support.apple.com/en-us/102135)を参照してください。',
          'メーカーのクラウドアプリ：同じメーカーアカウントでサインインします。デバイスはスマートフォンではなくアカウントに属しています。',
          'iPhone から Android への乗り換えは事情が異なります。Apple ホームアプリは Android では利用できず、Matter デバイスを別のエコシステムへ移すには、現在のアプリで新しいペアリングコードを生成するか、デバイスを削除して再度セットアップする必要があります。Home Assistant のようなハブ中心の構成なら、この問題を避けられます。',
          '新しい端末ですべてを操作できるようになるまで古い端末を手元に残し、それまでは初期化しないでください。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: '今ある機器を残せますか？', a: '多くは残せます。Zigbee、Z-Wave、Matter、またはローカル Wi-Fi API を使う機器は、Home Assistant のようなローカルハブへ再ペアリングできます。基本制御にメーカーのアカウントを要するクラウド専用機器だけは、時間をかけて交換が必要です。' },
          { q: 'ローカル化できないものは何ですか？', a: 'メーカーのクラウドに完全に依存するクラウド専用機器——しばしば一部のカメラ、ドアベル、独自エコシステム——は概してローカル化できず、Frigate と組み合わせる RTSP カメラのようなローカル対応の代替品への交換が必要です。' },
          { q: '移行にはどれくらいかかりますか？', a: '構成の規模によりますが、部屋ごとに移行すれば作業が分散し、ダウンタイムを避けられます。目安として、小規模な構成なら中心となるハブと数部屋は週末に移せます。その後クラウド専用機器を数週間かけて段階的に交換します。' },
          { q: '移行すると音声制御を失いますか？', a: 'いいえ、クラウドのものの利用をやめる前にローカル音声アシスタントを追加すれば失いません。Assist、Whisper、Piper のローカルスタック（任意でローカル LLM を加える）が、クラウドなしのハンズフリー制御で Alexa や Google を置き換えます。' },
          { q: 'スマートフォンを買い替えたら、スマートホームのデバイスを再ペアリングする必要がありますか？', a: '通常は不要です。デバイスはスマートフォンではなくハブまたはホームのアカウントとペアリングされているため、新しい端末でアプリをインストールして再度サインインします。Home Assistant では位置情報と通知の権限を許可し直し、古い端末のデバイスエントリを削除します。iPhone と Android の間で乗り換える場合は、再セットアップが必要になることがあります。' },
          { q: 'Alexa から Google Home や Apple ホームに乗り換える場合、機器はそのまま使えますか？', a: '使えることは多いですが、自動では移りません。Matter 機器はセットアップコードでアプリ間の共有ができます。その他の機器は、新しいプラットフォームがそのメーカーに対応していれば、アカウントを再連携して使います。部屋と定型アクションは作り直しです。' },
          { q: 'Alexa をやめて HomePod mini 2 にします。機器はどう移しますか？', a: 'HomePod mini 2（2026年10月発表、日本では24,800円）は Apple ホーム向けのスピーカーです。機器は Apple ホームか Matter に対応している必要があります。Matter 機器は現在のアプリで発行したコードで追加し、シーンとオートメーションをホームアプリで作り直します。その他の機器は Home Assistant の HomeKit Bridge で Apple ホームに出せます。Siri はメーカーのアシスタントで、ローカルではありません。' },
          { q: '定型アクションは新しいハブやアシスタントに自動で引き継がれますか？', a: '引き継がれる前提にしないでください。内容を書き出し、新しい環境で作り直して確認してから、古いものを無効にします。' },
          { q: 'Home Assistant への移行中も Alexa は使えますか？連携できますか？', a: '使えます。Home Assistant は、有料の Home Assistant Link（旧 Home Assistant Cloud）か、手間のかかる自作スキルで機器を Alexa に公開できます。音声は引き続き Amazon を経由するため、移行中のつなぎと考えてください。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Home Assistant：Matter 連携（英語）](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant：Z-Wave（英語）](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant：Philips Hue 連携（英語）](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant：Alexa Smart Home スキル（英語）](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant：HomeKit Bridge（英語）](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant：SwitchBot Bluetooth 連携（英語）](https://www.home-assistant.io/integrations/switchbot/)',
          '[Home Assistant：Nature Remo 連携（英語）](https://www.home-assistant.io/integrations/nature_remo/)',
          '[Home Assistant 2026.12 リリースノート（英語）](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[総務省：技適マークの Q&A](https://www.tele.soumu.go.jp/j/adm/monitoring/summary/qa/giteki_mark/)',
          '[Companion アプリ：はじめに（英語）](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple：Matter アクセサリのペアリング（英語）](https://support.apple.com/en-us/102135)',
          '[Apple：HomePod mini 2 の発表](https://www.apple.com/jp/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon：Alexa の音声録音の管理（英語）](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Home Assistant 入門](/ja/smart-home/home-assistant-getting-started) — 移行先のハブを設定する',
          '[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide) — 最終形',
          '[完全ローカルの音声アシスタントを作る](/ja/smart-home/local-voice-assistant-smart-home) — Alexa/Google を置き換える',
          '[Matter とローカル制御](/ja/smart-home/matter-local-control-guide) — 機器をローカルでコミッショニングする',
          '[スマートホームのエコシステム比較](/ja/smart-home/smart-home-ecosystems-compared) — 移行先を選ぶ',
        ],
      },
    },
    schemaExtras: { inLanguage: 'ja' },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-pt.webp',
    title: 'Como Migrar de uma Casa Inteligente na Nuvem para o Controle Local (2026)',
    seoTitle: 'Migrar da Alexa para Home Assistant: Controle Local (2026)',
    intro:
      'Migrar de uma casa inteligente na nuvem para o controle local significa auditar suas dependências da nuvem, mover os dispositivos para um hub local e aposentar os assistentes na nuvem. Este guia passo a passo mostra como auditar, quais dispositivos podem ir para o local, quando substituir em vez de reparear, como passar para o Home Assistant e como adicionar um assistente de voz local no lugar da Alexa ou do Google.',
    metaDescription:
      'Migre da nuvem para o controle local 2026: audite dependências, mova dispositivos para o Home Assistant, aposente Alexa/Google e adicione voz local.',
    twitterDescription:
      'Saia da Alexa/Google para uma casa inteligente local: audite dependências da nuvem, repareie ou substitua dispositivos, mude para o Home Assistant, adicione voz local.',
    readTime: '12 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Usuários de casa inteligente na nuvem mudando para o controle local',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      'migrar da alexa para o home assistant',
      'da nuvem para local casa inteligente',
      'substituir alexa por home assistant',
      'passar casa inteligente para local',
      'sair do google home',
    ],
    leadAnswerBlock:
      '**Migre auditando as dependências da nuvem, levando os dispositivos com capacidade local para o Home Assistant (repareando ou substituindo) e trocando a Alexa ou o Google por um assistente de voz local.** Faça isso cômodo por cômodo para a casa continuar funcionando.',
    quickAnswerTop: {
      pt: {
        question: 'Como migro de uma casa inteligente na nuvem para o controle local?',
        answer:
          'Liste seus dispositivos e quais dependem de uma nuvem, mova os dispositivos com capacidade local (Zigbee, Z-Wave, Matter, Wi-Fi local) para o Home Assistant repareando-os, substitua os dispositivos só-nuvem ao longo do tempo e aposente a Alexa ou o Google adicionando um assistente de voz local. Migre gradualmente, um cômodo de cada vez.',
        bullets: [
          'Audite quais dispositivos dependem de uma nuvem do fabricante',
          'Repareie os dispositivos com capacidade local ao Home Assistant',
          'Substitua os dispositivos só-nuvem gradualmente',
          'Adicione voz local para substituir Alexa/Google',
          'Migre cômodo por cômodo para evitar interrupções',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Auditar dependências da nuvem', anchor: 'audit' },
      { label: 'Quais dispositivos podem ir para o local', anchor: 'which-local' },
      { label: 'Substituir vs reparear', anchor: 'replace-repair' },
      { label: 'Passar para o Home Assistant', anchor: 'move-ha' },
      { label: 'Recriar rotinas', anchor: 'routines' },
      { label: 'Aposentar Alexa/Google', anchor: 'retire' },
      { label: 'Adicionar voz local', anchor: 'local-voice' },
      { label: 'Celular novo', anchor: 'new-phone' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Migre para o local auditando as dependências da nuvem, repareando os dispositivos com capacidade local ao Home Assistant, substituindo os só-nuvem e adicionando voz local.' },
      { type: 'plain-terms', content: 'Mudar de uma casa inteligente na nuvem para uma local não significa jogar tudo fora. Muitos dispositivos já falam protocolos locais e só precisam ser repareados a um hub local. Você substitui os só-nuvem ao longo do tempo e troca seu assistente de voz na nuvem por um local.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Comece auditando quais dispositivos dependem de uma nuvem do fabricante',
          'Dispositivos com capacidade local (Zigbee, Z-Wave, Matter, Wi-Fi local) podem ser repareados ao Home Assistant',
          'Substitua os dispositivos só-nuvem gradualmente em vez de todos de uma vez',
          'Mova o controle e as automações para um hub local do Home Assistant',
          'Aposente Alexa/Google adicionando um assistente de voz local',
          'Migre cômodo por cômodo para que a casa continue funcionando',
        ],
      },
      audit: {
        id: 'audit',
        title: 'Audite suas dependências da nuvem',
        content:
          '**Liste cada dispositivo e anote quais precisam de uma nuvem do fabricante para funcionar.** Isso lhe diz o que pode ser repareado localmente e o que precisa ser substituído.',
        numberedItems: [
          'Faça um inventário dos seus dispositivos por cômodo e marca.',
          'Anote o protocolo que cada um usa (Zigbee, Z-Wave, Matter, Wi-Fi).',
          'Sinalize os dispositivos que exigem uma conta na nuvem para o controle básico.',
          'Identifique quais automações rodam atualmente em uma nuvem do fabricante.',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: 'Quais dispositivos podem ir para o local',
        content:
          '**Dispositivos que usam Zigbee, Z-Wave, Matter ou uma API de Wi-Fi local podem passar para o controle local; os só-nuvem geralmente não podem sem substituição.** Verifique primeiro o protocolo.',
        items: [
          'Dispositivos Zigbee e Z-Wave são repareados a um coordenador no seu hub.',
          'Dispositivos Matter podem ser emparelhados a um controlador local — veja [controle local com Matter](/pt/smart-home/matter-local-control-guide).',
          'Dispositivos de Wi-Fi local com uma API local documentada podem ser controlados localmente.',
          'Um dispositivo Matter já configurado no Apple Casa ou no Google Home pode ser compartilhado com o Home Assistant sem ser removido antes — veja a [documentação de Matter do Home Assistant](https://www.home-assistant.io/integrations/matter/). O app Matter Server só tem suporte oficial no Home Assistant OS.',
          'Nem sempre é preciso parear de novo: uma ponte Philips Hue pode continuar e se conectar pela [integração Hue](https://www.home-assistant.io/integrations/hue/), que funciona localmente.',
          'Dispositivos Z-Wave são feitos para uma região de rádio que não pode ser trocada neles, então confira a região antes de reaproveitar ou comprar — veja [Home Assistant sobre Z-Wave](https://www.home-assistant.io/docs/z-wave/).',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: 'Substituir vs reparear',
        content:
          '**Repareie os dispositivos com capacidade local ao seu hub; substitua os só-nuvem ao longo do tempo conforme o orçamento permitir.** Priorize substituir primeiro os dispositivos na nuvem de maior risco de privacidade.',
        columns: ['Tipo de dispositivo', 'Pode ir para o local?', 'Como'],
        rows: [
          { 'Tipo de dispositivo': 'Lâmpadas e sensores Zigbee/Z-Wave', 'Pode ir para o local?': 'Sim', 'Como': 'Reparear a um coordenador no hub' },
          { 'Tipo de dispositivo': 'Dispositivos Matter', 'Pode ir para o local?': 'Sim', 'Como': 'Emparelhar a um controlador local' },
          { 'Tipo de dispositivo': 'Dispositivos de Wi-Fi local (API local)', 'Pode ir para o local?': 'Sim', 'Como': 'Adicionar via integração' },
          { 'Tipo de dispositivo': 'Câmeras só-nuvem', 'Pode ir para o local?': 'Muitas vezes não', 'Como': 'Substituir por RTSP local + Frigate' },
          { 'Tipo de dispositivo': 'Assistentes de voz na nuvem', 'Pode ir para o local?': 'Substituir', 'Como': 'Adicionar assistente de voz local' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: 'Passar para o Home Assistant',
        content:
          '**Configure o Home Assistant como seu hub local e migre os dispositivos e automações para ele.** Ele se torna o plano de controle que substitui a nuvem do fabricante.',
        items: [
          'Instale o Home Assistant e adicione um coordenador Zigbee/Z-Wave — veja [Home Assistant: primeiros passos](/pt/smart-home/home-assistant-getting-started).',
          'Repareie os dispositivos e reconstrua as automações localmente.',
          'Confirme que tudo funciona offline antes de aposentar os serviços na nuvem.',
        ],
      },
      routines: {
        id: 'routines',
        title: 'Recrie suas rotinas da Alexa ou do Google',
        content:
          '**Conte com refazer as rotinas à mão: um dispositivo que passa para um hub novo não leva junto as rotinas da nuvem.** As automações do Home Assistant as substituem.',
        items: [
          'Antes de mudar qualquer coisa, anote cada rotina: o que a dispara, o que faz e em que horário.',
          'Recrie uma rotina por vez como automação do Home Assistant e teste com os dispositivos reais.',
          'Desative a rotina antiga só depois que a nova funcionar; apague mais tarde.',
        ],
      },
      retire: {
        id: 'retire',
        title: 'Aposentar Alexa/Google',
        content:
          '**Quando o controle local e um assistente de voz local funcionarem, aposente os assistentes e contas na nuvem.** Faça isso por último para manter o controle por voz durante a transição.',
        items: [
          'Verifique se o controle local cobre aquilo para que você usava Alexa/Google.',
          'Remova os dispositivos dos apps do fabricante e desative as contas.',
          'Mantenha as automações de segurança determinísticas no hub local.',
          'Se for desativar a Alexa, apague antes o histórico de voz na área de privacidade do app — veja a [ajuda da Amazon (em inglês)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW).',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: 'Adicionar voz local',
        content:
          '**Substitua a voz na nuvem por um assistente local para manter o controle mãos-livres sem a nuvem.** É o passo final de uma migração completa.',
        items: [
          'Monte um assistente de voz local com Assist + Whisper + Piper — veja [o guia do assistente de voz local](/pt/smart-home/local-voice-assistant-smart-home).',
          'Adicione um LLM local para a compreensão de linguagem natural — veja [rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide).',
          'Para o estado de destino completo, veja [o guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide).',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: 'Trocar o celular que controla sua casa inteligente',
        content:
          '**Seus dispositivos estão pareados com o hub, não com o celular; por isso, um celular novo não exige parear tudo de novo — você entra novamente na conta e concede algumas permissões outra vez.** A exceção são os ecossistemas que prendem a casa a uma conta da plataforma do celular.',
        items: [
          'Dispositivos Zigbee, Z-Wave e Thread continuam pareados com o coordenador ou o border router do seu hub; o celular é apenas um controle remoto.',
          'Home Assistant: instale o app Companion no celular novo, entre com suas credenciais do Home Assistant, escolha um nome de dispositivo e conceda novamente as permissões de localização e notificação — veja a [configuração do app Companion](https://companion.home-assistant.io/docs/getting_started/).',
          'Remova a entrada do celular antigo na integração Mobile App e da sua entidade Person; caso contrário, podem surgir sensores duplicados e erros de localização — veja a [solução de problemas do app Companion](https://companion.home-assistant.io/docs/troubleshooting/faqs).',
          'Apple Casa: os pareamentos Matter são sincronizados pelo Chaveiro do iCloud, então entre com a mesma conta Apple; um iPhone 15 Pro ou mais novo controla acessórios Thread sem hub, mas o recomendado continua sendo um hub residencial, como um HomePod mini ou Apple TV — veja [Apple: parear e gerenciar acessórios Matter](https://support.apple.com/en-us/102135).',
          'Apps em nuvem dos fabricantes: entre com a mesma conta; os dispositivos pertencem à conta, não ao celular.',
          'Trocar de iPhone para Android é diferente: o app Apple Casa não está disponível no Android, e mover um dispositivo Matter para outro ecossistema significa gerar um novo código de pareamento no app atual ou removê-lo e recolocá-lo em operação. Uma configuração baseada em hub, como o Home Assistant, evita isso.',
          'Mantenha o celular antigo até o novo controlar tudo e não o restaure para a configuração de fábrica antes disso.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Posso manter meus dispositivos atuais?', a: 'Muitos deles, sim. Dispositivos que usam Zigbee, Z-Wave, Matter ou uma API de Wi-Fi local podem ser repareados a um hub local como o Home Assistant. Só os dispositivos só-nuvem que exigem uma conta do fabricante para o controle básico precisam ser substituídos ao longo do tempo.' },
          { q: 'O que não pode ir para o local?', a: 'Dispositivos só-nuvem que dependem inteiramente de uma nuvem do fabricante — muitas vezes algumas câmeras, campainhas e ecossistemas proprietários — geralmente não podem ir para o local e precisam ser substituídos por alternativas com capacidade local, como câmeras RTSP emparelhadas com o Frigate.' },
          { q: 'Quanto tempo leva a migração?', a: 'Varia com o tamanho da sua configuração, mas migrar cômodo por cômodo distribui o trabalho e evita interrupções. Como estimativa aproximada, numa instalação pequena o hub principal e alguns cômodos cabem em um fim de semana, e depois você substitui os dispositivos só-nuvem gradualmente ao longo de semanas.' },
          { q: 'Perco o controle por voz ao migrar?', a: 'Não, se você adicionar um assistente de voz local antes de aposentar o da nuvem. Um stack local de Assist, Whisper e Piper, opcionalmente com um LLM local, substitui a Alexa ou o Google para o controle mãos-livres sem a nuvem.' },
          { q: 'Preciso parear meus dispositivos de casa inteligente de novo ao trocar de celular?', a: 'Normalmente não. Os dispositivos estão pareados com o hub ou a conta da casa, não com o celular: você instala o app no celular novo e entra novamente. Com o Home Assistant, você também concede de novo as permissões de localização e notificação e remove a entrada do celular antigo; a troca entre iPhone e Android é o caso que pode exigir recolocar os dispositivos em operação.' },
          { q: 'Se eu trocar a Alexa pelo Google Home ou Apple Casa, posso manter meus dispositivos?', a: 'Muitas vezes sim, mas nada migra sozinho. Um dispositivo Matter pode ser compartilhado de um app para outro com um código de configuração. Os demais só funcionam se a nova plataforma suportar a marca, depois de vincular a conta de novo. Cômodos e rotinas precisam ser refeitos.' },
          { q: 'Vou trocar a Alexa por um HomePod mini 2: como passo meus dispositivos?', a: 'O HomePod mini 2 (anunciado em outubro de 2026) é uma caixa de som do Apple Casa, então os dispositivos precisam ser compatíveis com Apple Casa ou Matter. Adicione os de Matter com um código do app atual e recrie cenas e automações no app Casa. O Home Assistant pode levar outros dispositivos ao Apple Casa com o HomeKit Bridge. A Siri continua sendo um assistente do fabricante, não local.' },
          { q: 'As rotinas são transferidas automaticamente para um hub ou assistente novo?', a: 'Não conte com isso. Anote cada rotina, recrie no sistema novo, teste e só então desative a antiga.' },
          { q: 'Posso continuar usando a Alexa enquanto migro para o Home Assistant?', a: 'Sim. O Home Assistant pode expor dispositivos à Alexa pelo serviço pago Home Assistant Link (antes Home Assistant Cloud) ou por uma skill própria, que dá bastante trabalho. Os comandos de voz continuam passando pela Amazon: é uma ponte, não o destino local.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Home Assistant: integração Matter (em inglês)](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant: Z-Wave (em inglês)](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant: integração Philips Hue (em inglês)](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant: skill Alexa Smart Home (em inglês)](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant: HomeKit Bridge (em inglês)](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant 2026.12, notas da versão (em inglês)](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[App Companion: primeiros passos (em inglês)](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple: parear acessórios Matter (em inglês)](https://support.apple.com/en-us/102135)',
          '[Apple: anúncio do HomePod mini 2 (em inglês)](https://www.apple.com/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon: gerenciar gravações de voz da Alexa (em inglês)](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Home Assistant: primeiros passos](/pt/smart-home/home-assistant-getting-started) — configure o hub de destino',
          '[O guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide) — o estado final',
          '[Montar um assistente de voz totalmente local](/pt/smart-home/local-voice-assistant-smart-home) — substituir Alexa/Google',
          '[Matter e controle local](/pt/smart-home/matter-local-control-guide) — emparelhar dispositivos localmente',
          '[Ecossistemas de casa inteligente comparados](/pt/smart-home/smart-home-ecosystems-compared) — escolha a plataforma de destino',
        ],
      },
    },
    schemaExtras: { inLanguage: 'pt-BR' },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local-First Smart Home',
    heroImage: '/images/migrating-from-cloud-to-local-smart-home-overview-hero-zh.webp',
    title: '如何从云端智能家居迁移到本地控制（2026）',
    seoTitle: '从 Alexa 迁移到 Home Assistant（2026）',
    intro:
      '从云端智能家居迁移到本地控制，意味着审查你的云端依赖、把设备迁移到本地中枢，并退役云端助手。本分步指南展示如何审查、哪些设备可以本地化、何时应替换而非重新配对、如何迁移到 Home Assistant，以及如何用本地语音助手取代 Alexa 或 Google。',
    metaDescription:
      '从 Alexa 或 Google 迁移到 Home Assistant：审查云端依赖，保留可用的设备，重建日常程序，再添加本地语音控制。按房间分步进行，附常见问题解答与官方资料来源链接。',
    twitterDescription:
      '从 Alexa/Google 转向本地智能家居：审查云端依赖、重新配对或替换设备、切换到 Home Assistant、添加本地语音。',
    readTime: '阅读约12分钟',
    educationalLevel: 'Intermediate',
    audience: '转向本地控制的既有云端智能家居用户',
    primaryTerm: 'migrate cloud to local smart home',
    targetKeywords: [
      '从 alexa 迁移到 home assistant',
      '云端到本地 智能家居',
      '用 home assistant 替换 alexa',
      '智能家居 本地化',
      '离开 google home',
    ],
    leadAnswerBlock:
      '**通过审查你的云端依赖、把支持本地的设备迁移到 Home Assistant（能重新配对就重新配对，不能就替换），并用本地语音助手取代 Alexa 或 Google 来完成迁移。** 按房间逐个进行，让家在整个过程中持续可用。',
    quickAnswerTop: {
      zh: {
        question: '我该如何从云端智能家居迁移到本地控制？',
        answer:
          '列出你的设备以及其中哪些依赖云端，把支持本地的设备（Zigbee、Z-Wave、Matter、本地 Wi-Fi）通过重新配对迁移到 Home Assistant，随时间替换仅限云端的设备，并通过添加本地语音助手来退役 Alexa 或 Google。逐个房间、循序渐进地迁移。',
        bullets: [
          '审查哪些设备依赖厂商云端',
          '把支持本地的设备重新配对到 Home Assistant',
          '逐步替换仅限云端的设备',
          '添加本地语音以取代 Alexa/Google',
          '按房间迁移以避免停摆',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '审查云端依赖', anchor: 'audit' },
      { label: '哪些设备可以本地化', anchor: 'which-local' },
      { label: '替换对重新配对', anchor: 'replace-repair' },
      { label: '迁移到 Home Assistant', anchor: 'move-ha' },
      { label: '重建日常程序', anchor: 'routines' },
      { label: '退役 Alexa/Google', anchor: 'retire' },
      { label: '添加本地语音', anchor: 'local-voice' },
      { label: '更换手机', anchor: 'new-phone' },
      { label: '常见问题', anchor: 'faq' },
      { label: '资料来源', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '通过审查云端依赖、把支持本地的设备重新配对到 Home Assistant、替换仅限云端的设备并添加本地语音，迁移到本地。' },
      { type: 'plain-terms', content: '从云端智能家居切换到本地，并不意味着把一切都扔掉。许多设备已经会说本地协议，只需重新配对到本地中枢。你随时间替换仅限云端的设备，并把云端语音助手换成本地的。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          '先审查哪些设备依赖厂商云端',
          '支持本地的设备（Zigbee、Z-Wave、Matter、本地 Wi-Fi）可重新配对到 Home Assistant',
          '逐步替换仅限云端的设备，而不是一次全换',
          '把控制和自动化迁移到本地的 Home Assistant 中枢',
          '通过添加本地语音助手退役 Alexa/Google',
          '按房间迁移，让家持续可用',
        ],
      },
      audit: {
        id: 'audit',
        title: '审查你的云端依赖',
        content:
          '**列出每台设备，并记录哪些需要厂商云端才能工作。** 这会告诉你哪些可以在本地重新配对、哪些必须替换。',
        numberedItems: [
          '按房间和品牌盘点你的设备。',
          '记录每台设备使用的协议（Zigbee、Z-Wave、Matter、Wi-Fi）。',
          '标记基础控制就要求云端账户的设备。',
          '确认当前哪些自动化运行在厂商云端。',
        ],
      },
      whichLocal: {
        id: 'which-local',
        title: '哪些设备可以本地化',
        content:
          '**使用 Zigbee、Z-Wave、Matter 或本地 Wi-Fi API 的设备可以转向本地控制；仅限云端的设备通常不替换就无法本地化。** 先检查协议。',
        items: [
          'Zigbee 和 Z-Wave 设备重新配对到你中枢上的协调器。',
          'Matter 设备可配网到本地控制器——参见[Matter 本地控制](/zh/smart-home/matter-local-control-guide)。',
          '带文档化本地 API 的本地 Wi-Fi 设备可在本地控制。',
          '已在 Apple 家庭或 Google Home 中设置好的 Matter 设备，可以直接共享给 Home Assistant，无需先删除——参见 [Home Assistant 的 Matter 文档](https://www.home-assistant.io/integrations/matter/)。Matter Server 应用仅在 Home Assistant OS 上获得官方支持。',
          '并非总要重新配对：Philips Hue 网桥可以保留，通过本地运行的 [Hue 集成](https://www.home-assistant.io/integrations/hue/)接入。',
          'Z-Wave 设备按无线频段地区生产，终端设备无法切换，复用或购买前请确认地区——参见 [Home Assistant 的 Z-Wave 说明](https://www.home-assistant.io/docs/z-wave/)。',
        ],
      },
      replaceRepair: {
        id: 'replace-repair',
        title: '替换对重新配对',
        content:
          '**把支持本地的设备重新配对到你的中枢；在预算允许的情况下随时间替换仅限云端的设备。** 优先先替换隐私风险最高的云端设备。',
        columns: ['设备类型', '能否本地化？', '方式'],
        rows: [
          { '设备类型': 'Zigbee/Z-Wave 灯泡与传感器', '能否本地化？': '能', '方式': '重新配对到中枢上的协调器' },
          { '设备类型': 'Matter 设备', '能否本地化？': '能', '方式': '配网到本地控制器' },
          { '设备类型': '本地 Wi-Fi 设备（本地 API）', '能否本地化？': '能', '方式': '经由集成添加' },
          { '设备类型': '仅限云端的摄像头', '能否本地化？': '通常不能', '方式': '用本地 RTSP + Frigate 替换' },
          { '设备类型': '云端语音助手', '能否本地化？': '替换', '方式': '添加本地语音助手' },
        ],
      },
      moveHa: {
        id: 'move-ha',
        title: '迁移到 Home Assistant',
        content:
          '**把 Home Assistant 设置为你的本地中枢，并把设备和自动化迁移到它上面。** 它将成为取代厂商云端的控制中枢。',
        items: [
          '安装 Home Assistant 并添加一个 Zigbee/Z-Wave 协调器——参见[Home Assistant 入门](/zh/smart-home/home-assistant-getting-started)。',
          '重新配对设备，并在本地重建自动化。',
          '在退役云端服务之前，确认一切都能离线工作。',
        ],
      },
      routines: {
        id: 'routines',
        title: '重建你的 Alexa 或 Google 日常程序',
        content:
          '**请按需要手动重建日常程序来做计划：设备迁到新中枢时，云端的日常程序不会跟着走。** 用 Home Assistant 自动化来替代。',
        items: [
          '在改动之前，记下每个日常程序的触发条件、动作和时间。',
          '逐个用 Home Assistant 自动化重建，并用真实设备测试。',
          '新的可用之后再停用旧程序，稍后再删除。',
        ],
      },
      retire: {
        id: 'retire',
        title: '退役 Alexa/Google',
        content:
          '**一旦本地控制和本地语音助手可用，就退役云端助手和账户。** 把这一步放到最后，以便在过渡期间保留语音控制。',
        items: [
          '确认本地控制涵盖了你用 Alexa/Google 做的事。',
          '从厂商应用中移除设备，并停用账户。',
          '把确定性的安全自动化保留在本地中枢上。',
          '如果要停用 Alexa，请先在应用的隐私设置中删除语音历史——参见 [Amazon 帮助（英文）](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)。',
        ],
      },
      localVoice: {
        id: 'local-voice',
        title: '添加本地语音',
        content:
          '**用本地助手取代云端语音，从而在没有云端的情况下保留免手控制。** 这是完整迁移的最后一步。',
        items: [
          '用 Assist + Whisper + Piper 搭建本地语音助手——参见[本地语音助手指南](/zh/smart-home/local-voice-assistant-smart-home)。',
          '为自然语言理解添加本地 LLM——参见[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide)。',
          '完整的最终形态参见[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide)。',
        ],
      },
      newPhone: {
        id: 'new-phone',
        title: '更换控制智能家居的手机',
        content:
          '**设备是与中枢配对的，而不是与手机配对，因此更换手机不需要重新配对所有设备——只需在新手机上重新登录，并重新授予几项权限。** 例外是那些把家庭绑定到手机平台账号的生态系统。',
        items: [
          'Zigbee、Z-Wave 和 Thread 设备仍与中枢上的协调器或边界路由器保持配对；手机只是遥控器。',
          'Home Assistant：在新手机上安装 Companion 应用，用 Home Assistant 凭据登录，选择设备名称，并重新授予位置和通知权限——参见[Companion 应用设置](https://companion.home-assistant.io/docs/getting_started/)。',
          '请在 Mobile App 集成和 Person 实体中删除旧手机的条目，否则可能出现传感器重复和定位异常——参见[Companion 应用故障排除](https://companion.home-assistant.io/docs/troubleshooting/faqs)。',
          'Apple 家庭：Matter 配对通过 iCloud 钥匙串同步，因此请使用同一个 Apple 账户登录；iPhone 15 Pro 及更新机型即使没有中枢也能控制 Thread 配件，但仍建议使用 HomePod mini 或 Apple TV 等家庭中枢——参见[Apple：配对和管理 Matter 配件](https://support.apple.com/en-us/102135)。',
          '厂商云应用：使用同一个厂商账号登录；设备属于账号，而不是手机。',
          '从 iPhone 换到 Android 则不同：Apple 家庭应用不支持 Android，把 Matter 设备迁移到另一个生态系统，需要在当前应用中生成新的配对码，或将其删除后重新配置。像 Home Assistant 这样以中枢为核心的方案可以避免这一问题。',
          '在新手机能控制所有设备之前，请保留旧手机，并且不要提前将其恢复出厂设置。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '我能保留现有设备吗？', a: '很多都能。使用 Zigbee、Z-Wave、Matter 或本地 Wi-Fi API 的设备可以重新配对到像 Home Assistant 这样的本地中枢。只有那些基础控制就要求厂商账户的仅限云端设备，才需要随时间替换。' },
          { q: '哪些无法本地化？', a: '完全依赖厂商云端的仅限云端设备——常见的有部分摄像头、门铃和专有生态——通常无法本地化，需要替换为支持本地的替代品，例如搭配 Frigate 的 RTSP 摄像头。' },
          { q: '迁移需要多久？', a: '这取决于你配置的规模，但按房间迁移能分摊工作并避免停摆。粗略估计，小型配置可以在一个周末迁移核心中枢和几个房间，然后在数周内逐步替换仅限云端的设备。' },
          { q: '迁移时会失去语音控制吗？', a: '不会，只要你在退役云端助手之前先添加本地语音助手。由 Assist、Whisper 和 Piper 组成的本地堆栈（可选搭配本地 LLM）可在无云端的情况下取代 Alexa 或 Google 实现免手控制。' },
          { q: '换新手机后，需要重新配对智能家居设备吗？', a: '通常不需要。设备是与中枢或家庭账号配对的，而不是与手机配对：在新手机上安装应用并重新登录即可。使用 Home Assistant 时，还需要重新授予位置和通知权限，并删除旧手机的设备条目；在 iPhone 和 Android 之间换机则可能需要重新配置设备。' },
          { q: '如果改用 Google Home 或 Apple 家庭，我能保留原有设备吗？', a: '多数情况下可以，但不会自动迁移。Matter 设备可用设置代码在应用之间共享。其他设备只有在新平台支持该品牌时才能使用，需要重新关联账号。房间和日常程序要重新设置。' },
          { q: '我要从 Alexa 换到 HomePod mini 2，设备怎么迁移？', a: 'HomePod mini 2（2026 年 10 月发布，中国大陆售价 RMB 1,099）是 Apple 家庭音箱，设备需支持 Apple 家庭或 Matter。用现有应用生成的代码添加 Matter 设备，然后在“家庭”应用中重建场景和自动化。其他设备可由 Home Assistant 通过 HomeKit Bridge 接入 Apple 家庭。Siri 仍是厂商助手，并非本地助手。' },
          { q: '日常程序会自动转移到新的中枢或助手吗？', a: '不要指望自动转移。记下每个程序，在新系统中重建并测试，然后再停用旧的。' },
          { q: '迁移到 Home Assistant 期间还能继续用 Alexa 吗？', a: '可以。Home Assistant 可以通过付费的 Home Assistant Link（原 Home Assistant Cloud），或自建 skill（工作量不小），把设备开放给 Alexa。语音指令仍经由 Amazon，所以这只是过渡方案，而不是本地化的终点。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Home Assistant：Matter 集成（英文）](https://www.home-assistant.io/integrations/matter/)',
          '[Home Assistant：Z-Wave（英文）](https://www.home-assistant.io/docs/z-wave/)',
          '[Home Assistant：Philips Hue 集成（英文）](https://www.home-assistant.io/integrations/hue/)',
          '[Home Assistant：Alexa Smart Home skill（英文）](https://www.home-assistant.io/integrations/alexa.smart_home/)',
          '[Home Assistant：HomeKit Bridge（英文）](https://www.home-assistant.io/integrations/homekit/)',
          '[Home Assistant 2026.12 版本说明（英文）](https://www.home-assistant.io/blog/2026/12/02/release-202612/)',
          '[Companion 应用：入门（英文）](https://companion.home-assistant.io/docs/getting_started/)',
          '[Apple：配对 Matter 配件（英文）](https://support.apple.com/en-us/102135)',
          '[Apple：HomePod mini 2 发布（中国大陆）](https://www.apple.com.cn/newsroom/2026/10/apple-announces-the-next-generation-of-homepod-mini/)',
          '[Amazon：管理 Alexa 语音录音（英文）](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHXNJNLTRWCTBBGW)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Home Assistant 入门](/zh/smart-home/home-assistant-getting-started) — 设置目标中枢',
          '[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide) — 最终形态',
          '[搭建完全本地的语音助手](/zh/smart-home/local-voice-assistant-smart-home) — 取代 Alexa/Google',
          '[Matter 与本地控制](/zh/smart-home/matter-local-control-guide) — 在本地为设备配网',
          '[智能家居生态系统对比](/zh/smart-home/smart-home-ecosystems-compared) — 选择要迁往的平台',
        ],
      },
    },
    schemaExtras: { inLanguage: 'zh' },
  },
}
