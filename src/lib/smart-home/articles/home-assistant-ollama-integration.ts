import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'Connect Ollama to Home Assistant: Local AI Assistant (2026)',
    seoTitle: 'Ollama + Home Assistant 2026: Local AI Setup',
    intro:
      'The official Ollama integration for Home Assistant turns a model served by Ollama into a conversation agent, so you can control devices in natural language with a locally downloaded model. This guide covers prerequisites, adding the integration, choosing a model, setting up the conversation agent, controlling devices and troubleshooting.',
    metaDescription:
      'Connect Ollama to Home Assistant step by step: add the integration, pick a model, set the conversation agent, and control devices in natural language. No cloud.',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-en.webp',
    twitterDescription:
      'Connect Ollama to Home Assistant for a local AI assistant: add the integration, add a conversation agent, pick a tool-capable model, control exposed devices.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    audience: 'Home Assistant users adding a local AI conversation agent',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'home assistant ollama integration',
      'ollama home assistant',
      'home assistant local llm',
      'home assistant conversation agent ollama',
      'local ai assistant home assistant',
    ],
    leadAnswerBlock:
      '**Add Home Assistant\'s Ollama integration, enter your Ollama server URL, add a conversation agent with a model that supports tools, select Device control under AI tools, and use that agent in Assist.** With a locally downloaded model (not an Ollama cloud model), your requests are processed on your own machine, not by a cloud AI provider.',
    quickAnswerTop: {
      en: {
        question: 'How do I connect Ollama to Home Assistant?',
        answer:
          'Run Ollama on a computer that Home Assistant can reach, then add the Ollama integration (Settings → Devices & services) and enter the server URL, such as `http://YOUR-OLLAMA-IP:11434`. Select Add conversation agent, choose a model that supports tools, select Device control under AI tools, and pick this agent in your Assist assistant.',
        bullets: [
          'Run Ollama and make it reachable on your network',
          'Add the Ollama integration and enter the server URL',
          'Add a conversation agent with a tool-capable model',
          'Select Device control and check which entities are exposed',
          'Choose the Ollama agent in your Assist assistant',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'What This Gives You', anchor: 'what-this-gives' },
      { label: 'Prerequisites', anchor: 'prerequisites' },
      { label: 'Add the Integration', anchor: 'add-integration' },
      { label: 'Choose a Model', anchor: 'choose-model' },
      { label: 'Configure the Agent', anchor: 'configure-agent' },
      { label: 'Control Devices', anchor: 'control-devices' },
      { label: 'Troubleshooting', anchor: 'troubleshooting' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Add the Ollama integration in Home Assistant, add a conversation agent with a tool-capable model and Device control, and use it in Assist.' },
      { type: 'plain-terms', content: 'Home Assistant can use a local AI model as the brain of its chat and voice assistant. Ollama runs the model on your own computer, Home Assistant connects to it over your network, and you decide which devices the assistant can reach.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Home Assistant ships an official Ollama integration, so no custom component is needed',
          'Ollama runs on a machine on your LAN; give Home Assistant its address (default port 11434)',
          'Add a conversation agent and choose a model that supports tools',
          'Select Device control under AI tools: a new Ollama agent starts with no tool sets',
          'Check exposed entities: Home Assistant exposes common devices such as lights and covers automatically by default',
          'With a local model, requests stay on your network; Ollama cloud models do not run locally',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'What Connecting Ollama to Home Assistant Gives You',
        content:
          '**It gives Home Assistant a local AI conversation agent: you type or speak a request and the model maps it to actions on exposed devices.** For controlling those devices, it can take the place of a cloud voice assistant; voice also needs speech-to-text and text-to-speech.',
        items: [
          '**Natural-language control:** "turn off everything downstairs" can map to the matching entities instead of a fixed phrase.',
          '**Local processing:** a locally downloaded model runs through Ollama on your hardware. See [the local LLM smart home guide](/smart-home/local-llm-smart-home-complete-guide) for the full architecture.',
          '**Voice-ready:** pair it with a local voice pipeline, see [build a fully local voice assistant](/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Prerequisites Before You Start',
        content:
          '**You need Home Assistant running and an Ollama server it can reach over the network.** Installing Ollama is covered in a separate guide.',
        numberedItems: [
          'Home Assistant up and reachable on your LAN, with an administrator account.',
          'Ollama installed on a computer in your network, see [how to install Ollama](/local-llms/how-to-install-ollama).',
          'Ollama reachable from Home Assistant: it listens on 127.0.0.1:11434 by default, so set OLLAMA_HOST if Home Assistant runs on another machine.',
          'A model that supports tools. A missing model is fetched by Home Assistant at the moment you save the agent.',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: 'How Do You Add the Ollama Integration?',
        content:
          '**Open Settings → Devices & services, choose Add Integration, pick Ollama and type the server URL, for example `http://YOUR-OLLAMA-IP:11434`.** An API key is only needed if your Ollama server requires one. The integration then lets you add conversation agents and AI tasks.',
        columns: ['Step', 'Action', 'Result'],
        rows: [
          { 'Step': '1', 'Action': 'Settings → Devices & Services → Add Integration', 'Result': 'Integration picker opens' },
          { 'Step': '2', 'Action': 'Search "Ollama" and select it', 'Result': 'Connection dialog appears' },
          { 'Step': '3', 'Action': 'Enter the Ollama URL (`http://YOUR-OLLAMA-IP:11434`)', 'Result': 'Home Assistant connects to Ollama' },
          { 'Step': '4', 'Action': 'Select Add conversation agent, pick a model', 'Result': 'A conversation agent is created' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-en.webp',
        imageCaption: 'Add the Ollama Integration -- Home Assistant setup, 4 steps',
      },
      chooseModel: {
        id: 'choose-model',
        title: 'Which Model Should You Choose?',
        content:
          '**Start with a model that supports tools, because only those can control devices.** The integration\'s default is qwen3:4b-instruct, according to the [Home Assistant documentation](https://www.home-assistant.io/integrations/ollama/). PromptQuorum has not tested which model works best for this.',
        items: [
          'Smaller models answer faster on modest hardware but are more likely to make mistakes, so expose only the entities you need.',
          'The context window size defaults to 8192 tokens and includes your exposed entities; larger homes may need more, which uses more memory.',
          'For a smart-home shortlist, see [best local LLM models for smart home control](/smart-home/best-local-llm-models-smart-home).',
          'Keep alive defaults to -1, so the model stays loaded in memory after a message; Max history messages defaults to 20.',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: 'Configure the Conversation Agent',
        content:
          '**Select Device control for the conversation agent, then choose that agent in your Assist assistant.** The agent can only reach exposed entities as long as you do not select the Home Assistant tool set.',
        numberedItems: [
          'Open the Ollama integration and select Add conversation agent (or reconfigure an existing one).',
          'Pick a model that supports tools and select Device control under AI tools.',
          'Open Settings → Voice assistants, edit or create an assistant, and select the Ollama agent as its conversation agent.',
          'Review the exposed entities and remove anything the model should not control, such as garage doors.',
          'Save, then test from the Assist chat box before adding voice.',
          'Optional: if a small model chats poorly with AI tools selected, add a second agent with no tools for conversation and give it its own assistant.',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: 'Control Devices by Voice or Text',
        content:
          '**Once the agent is set up, type or speak a request in Assist and the model can act on exposed devices.** Matching sentence triggers are answered first. Keep safety-critical automations as plain rules, not model-driven.',
        items: [
          'Test with simple commands first ("turn on the office light"), then natural phrasing.',
          'Home Assistant exposes common devices, including covers such as garage doors, to Assist by default. Locks and alarm panels stay unexposed until you add them.',
          'Do not give a voice assistant the Home Assistant tool set: it can reach all of Home Assistant and does not ask before acting.',
          'For context-aware automations beyond direct commands, see [AI automations with a local LLM](/smart-home/ai-automations-local-llm).',
          'Start with a read-only question such as whether a light is on, then switch one harmless test device.',
          'For local voice, Home Assistant can use Whisper for speech recognition and Piper for spoken replies.',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: 'Troubleshooting Common Issues',
        content:
          '**Most problems are connectivity, model choice, AI tool settings or exposure.** Work through these in order.',
        items: [
          '**Cannot connect:** check the URL and port 11434. If Ollama runs on another machine, set OLLAMA_HOST=0.0.0.0 and keep that port off the public internet.',
          '**Slow responses:** switch to a smaller model, lower the context window or add a GPU, see [best hardware for a local smart home](/smart-home/best-hardware-for-local-smart-home).',
          '**Model ignores devices:** check that Device control is selected, the model supports tools, the entities are exposed and the Ollama agent is active.',
          '**Wrong actions:** expose fewer entities and add instructions that limit what the agent should do.',
          '**Securing the port:** a local Ollama server asks for no password by default, so use a firewall to let only the Home Assistant machine reach it.',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-en.webp',
        imageCaption: 'Troubleshooting Common Issues -- Connectivity, model choice, or exposure',
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'What is Home-LLM (acon96) and how is it different from the Ollama integration?', a: 'Home-LLM ([github.com/acon96/home-llm](https://github.com/acon96/home-llm)) is a community HACS integration with its own small models fine-tuned for Home Assistant control. It can also use Ollama or llama.cpp as a backend, and its README asks for Home Assistant 2026.5.0 or newer. The Ollama integration in this guide is the one built into Home Assistant. PromptQuorum has not tested Home-LLM.' },
          { q: 'Which model should I pick for Home Assistant?', a: 'Pick a model that supports tools. The integration\'s default is qwen3:4b-instruct. Smaller models respond faster but make more mistakes, so the right choice depends on your hardware. See the best local LLM models for smart home guide for options.' },
          { q: 'Do I need a GPU to run Ollama with Home Assistant?', a: 'No, but it helps. A small model can run on a CPU, only more slowly; a supported GPU lowers latency.' },
          { q: 'Can the model control any device in Home Assistant?', a: 'With Device control, only entities exposed to Assist. Note that Home Assistant exposes common devices automatically by default, so review the list. The separate Home Assistant tool set reaches everything and works only for administrators.' },
          { q: 'Does the Ollama integration work offline?', a: 'Yes, once a local model is downloaded: Ollama runs it on your hardware and Home Assistant talks to it over your network. Downloading models and using Ollama cloud models need internet access.' },
          { q: 'Which Home Assistant version does this guide refer to?', a: 'It follows the current [Ollama integration documentation](https://www.home-assistant.io/integrations/ollama/). Home Assistant 2026.12.2 was released on 10 December 2026 ([release notes](https://github.com/home-assistant/core/releases/tag/2026.12.2)). PromptQuorum has not tested this version.' },
          { q: 'Is there an Ollama add-on for Home Assistant?', a: 'The integration does not include the Ollama server. The official documentation asks you to install Ollama on a computer in your network and then connect the integration to its URL. Community add-ons, such as [SirUli\'s Ollama add-on](https://github.com/SirUli/homeassistant-ollama-addon), package the server for Home Assistant OS; PromptQuorum has not tested them.' },
          { q: 'Can Ollama use MCP servers in Home Assistant?', a: 'Yes. The [Model Context Protocol Client integration](https://www.home-assistant.io/integrations/mcp/) passes the tools of an MCP server to a conversation agent such as Ollama, once you select them under AI tools. The separate [Model Context Protocol integration](https://www.home-assistant.io/integrations/mcp_server/) works the other way and lets AI apps control Home Assistant.' },
          { q: 'What are Ollama AI tasks in Home Assistant?', a: 'An [AI task](https://www.home-assistant.io/integrations/ai_task/) lets an automation or script send a single job to a model, for example to describe a camera image with a model that supports images. An AI task does not use AI tools, so it cannot control devices.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Running Your Smart Home on a Local LLM](/smart-home/local-llm-smart-home-complete-guide) — the full architecture this fits into',
          '[Build a Fully Local Voice Assistant](/smart-home/local-voice-assistant-smart-home) — add hands-free voice',
          '[Best Local LLM Models for Smart Home Control](/smart-home/best-local-llm-models-smart-home) — pick the right model',
          '[How to Install Ollama](/local-llms/how-to-install-ollama) — Ollama setup',
          '[Best Local Coding Models 2026](/power-local-llm/best-local-coding-models-2026) — model depth',
          '[System Prompt vs User Prompt: What\'s the Difference](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — understand the system prompt you configure when wiring the Ollama conversation agent',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Connect Ollama to Home Assistant: Local AI Assistant (2026)',
      description: 'Connect Ollama to Home Assistant step by step: add the integration, pick a model, set the conversation agent, and control devices in natural language. No cloud.',
      url: 'https://www.promptquorum.com/smart-home/home-assistant-ollama-integration',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: 'Local AI assistant' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'ربط ⁨Ollama⁩ بـ ⁨Home Assistant⁩: مساعد ذكاء اصطناعي محلي (⁨2026⁩)',
    seoTitle: '⁨Ollama + Home Assistant 2026⁩: مساعد ذكاء اصطناعي محلي',
    intro:
      'يتضمن Home Assistant تكاملًا مدمجًا مع Ollama يحوّل نموذجًا يقدّمه Ollama إلى عامل محادثة، فتتحكم في الأجهزة بلغة طبيعية باستخدام نموذج منزَّل محليًا. يتناول هذا الدليل المتطلبات وإضافة التكامل واختيار النموذج وإعداد العامل والتحكم في الأجهزة وحل المشكلات.',
    metaDescription:
      'ربط Ollama بـ Home Assistant على المنفذ 11434: أضف التكامل، اختر نموذجًا صغيرًا يدعم function-calling، وعيّنه عامل Assist للتحكم بالأجهزة محليًا.',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-ar.webp',
    twitterDescription:
      'اربط Ollama بـ Home Assistant لاستخدام ذكاء اصطناعي محلي: أضف التكامل وأنشئ عامل محادثة واختر نموذجًا يدعم الأدوات وتحكم في الأجهزة المعروضة.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'مستخدمو Home Assistant الذين يضيفون عامل محادثة ذكاء اصطناعي محلي',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'تكامل ollama home assistant',
      'ollama home assistant',
      'home assistant نموذج llm محلي',
      'عامل محادثة ollama home assistant',
      'مساعد ذكاء اصطناعي محلي home assistant',
    ],
    leadAnswerBlock:
      '**أضف تكامل Ollama في Home Assistant، وأدخل عنوان خادمك، وأنشئ عامل محادثة بنموذج يدعم الأدوات، واختر «Device control» ضمن «AI tools»، ثم استخدم هذا العامل في Assist.** عند استخدام نموذج منزَّل محليًا (وليس نموذجًا سحابيًا من Ollama) تُعالَج طلباتك على جهازك، لا لدى مزود ذكاء اصطناعي سحابي.',
    quickAnswerTop: {
      ar: {
        question: 'كيف أربط Ollama بـ Home Assistant؟',
        answer:
          'شغّل Ollama على حاسوب يستطيع Home Assistant الوصول إليه، ثم أضف تكامل Ollama (الإعدادات ← الأجهزة والخدمات) وأدخل عنوان الخادم مثل `http://YOUR-OLLAMA-IP:11434`. اختر «Add conversation agent» ونموذجًا يدعم الأدوات، وفعّل «Device control» ضمن «AI tools»، ثم اختر هذا العامل في مساعد Assist.',
        bullets: [
          'شغّل Ollama واجعله متاحًا على شبكتك',
          'أضف تكامل Ollama وأدخل عنوان الخادم',
          'أنشئ عاملًا بنموذج يدعم الأدوات',
          'فعّل «Device control» وراجع الكيانات المعروضة',
          'اختر عامل Ollama في مساعد Assist',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'ما ستحصل عليه', anchor: 'what-this-gives' },
      { label: 'المتطلبات الأساسية', anchor: 'prerequisites' },
      { label: 'إضافة التكامل', anchor: 'add-integration' },
      { label: 'اختيار نموذج', anchor: 'choose-model' },
      { label: 'تهيئة العامل', anchor: 'configure-agent' },
      { label: 'التحكم في الأجهزة', anchor: 'control-devices' },
      { label: 'استكشاف الأخطاء', anchor: 'troubleshooting' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'أضف تكامل Ollama، وأنشئ عامل محادثة بنموذج يدعم الأدوات مع «Device control»، واستخدمه في Assist.' },
      { type: 'plain-terms', content: 'يمكن لـ Home Assistant استخدام ذكاء اصطناعي محلي عقلًا لمساعد الدردشة والصوت. يشغّل Ollama النموذج على حاسوبك، ويتصل به Home Assistant عبر شبكتك، وأنت تحدد الأجهزة التي يصل إليها المساعد.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'يأتي Home Assistant بتكامل رسمي مع Ollama دون حاجة إلى مكوّن مخصص',
          'شغّل خادم Ollama على جهاز في شبكتك وأدخل عنوانه، والمنفذ الافتراضي 11434',
          'أنشئ عامل محادثة واختر نموذجًا يدعم الأدوات',
          'فعّل «Device control» ضمن «AI tools»: يبدأ عامل Ollama الجديد دون أي مجموعة أدوات',
          'راجع العرض: يعرض Home Assistant تلقائيًا أجهزة شائعة كالأضواء والستائر',
          'مع نموذج محلي تبقى الطلبات في شبكتك؛ أما نماذج Ollama السحابية فليست محلية',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'ما يمنحك إياه ربط Ollama بـ Home Assistant',
        content:
          '**يحصل Home Assistant على عامل محادثة بذكاء اصطناعي محلي: تكتب طلبًا أو تقوله فيحوّله النموذج إلى إجراءات على الأجهزة المعروضة.** ويمكنه أن يحل محل مساعد صوتي سحابي في التحكم بهذه الأجهزة؛ أما الصوت فيحتاج أيضًا إلى تحويل الكلام إلى نص والعكس.',
        items: [
          '**التحكم بلغة طبيعية:** يمكن ربط «أطفئ كل شيء في الأسفل» بالكيانات المطابقة دون عبارة ثابتة.',
          '**معالجة محلية:** يعمل النموذج المنزَّل محليًا عبر Ollama على جهازك. راجع [دليل المنزل الذكي بنموذج LLM محلي](/ar/smart-home/local-llm-smart-home-complete-guide).',
          '**جاهز للصوت:** ادمجه مع خط صوتي محلي، راجع [بناء مساعد صوتي محلي بالكامل](/ar/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'المتطلبات الأساسية قبل البدء',
        content:
          '**تحتاج إلى Home Assistant يعمل وخادم Ollama يمكنه الوصول إليه عبر الشبكة.** تثبيت Ollama مشروح في دليل منفصل.',
        numberedItems: [
          'Home Assistant يعمل على شبكتك المحلية ولديك حساب مسؤول.',
          'Ollama مثبت على جهاز في شبكتك، راجع [كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama).',
          'Ollama متاح لـ Home Assistant: يستمع افتراضيًا على 127.0.0.1:11434، لذا اضبط OLLAMA_HOST إذا كان Home Assistant على جهاز آخر.',
          'نموذج يدعم الأدوات. إن لم يكن على الخادم، ينزّله Home Assistant عند حفظ العامل.',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: 'كيف تضيف تكامل Ollama؟',
        content:
          '**اذهب إلى الإعدادات ← الأجهزة والخدمات ← إضافة تكامل ← Ollama وأدخل عنوان الخادم مثل `http://YOUR-OLLAMA-IP:11434`.** لا تحتاج إلى مفتاح API إلا إذا طلبه خادمك. بعدها يمكنك إضافة عوامل محادثة ومهام ذكاء اصطناعي.',
        columns: ['الخطوة', 'الإجراء', 'النتيجة'],
        rows: [
          { 'الخطوة': '1', 'الإجراء': 'الإعدادات ← الأجهزة والخدمات ← إضافة تكامل', 'النتيجة': 'يفتح منتقي التكاملات' },
          { 'الخطوة': '2', 'الإجراء': 'ابحث عن "Ollama" وحدده', 'النتيجة': 'يظهر مربع حوار الاتصال' },
          { 'الخطوة': '3', 'الإجراء': 'أدخل عنوان URL لـ Ollama (`http://YOUR-OLLAMA-IP:11434`)', 'النتيجة': 'يتصل Home Assistant بـ Ollama' },
          { 'الخطوة': '4', 'الإجراء': 'اختر «Add conversation agent» ونموذجًا', 'النتيجة': 'يُنشأ عامل محادثة' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-ar.webp',
        imageCaption: 'إضافة تكامل Ollama -- إعداد Home Assistant في 4 خطوات',
      },
      chooseModel: {
        id: 'choose-model',
        title: 'أي نموذج يجب أن تختار؟',
        content:
          '**ابدأ بنموذج يدعم الأدوات، فهذه وحدها تستطيع التحكم في الأجهزة.** النموذج الافتراضي للتكامل هو qwen3:4b-instruct حسب [وثائق Home Assistant](https://www.home-assistant.io/integrations/ollama/). لم تختبر PromptQuorum أي النماذج أنسب لذلك.',
        items: [
          'النماذج الصغيرة أسرع على الأجهزة المتواضعة لكنها أكثر خطأً، فاعرض الكيانات الضرورية فقط.',
          'حجم نافذة السياق الافتراضي 8192 رمزًا ويشمل الكيانات المعروضة؛ قد تحتاج المنازل الكبيرة إلى أكثر، مما يستهلك ذاكرة أكبر.',
          'للاطلاع على قائمة مختصرة، راجع [أفضل نماذج LLM المحلية للمنزل الذكي](/ar/smart-home/best-local-llm-models-smart-home).',
          'القيمة الافتراضية لـ «Keep alive» هي ‎-1، فيبقى النموذج محمّلًا في الذاكرة بعد الرسالة؛ و«Max history messages» قيمتها 20.',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: 'تهيئة عامل المحادثة',
        content:
          '**فعّل «Device control» لعامل المحادثة ثم اختره في مساعد Assist.** لا يصل إلا إلى الكيانات المعروضة ما دمت لم تفعّل مجموعة أدوات «Home Assistant».',
        numberedItems: [
          'افتح تكامل Ollama واختر «Add conversation agent» (أو أعد ضبط عامل موجود).',
          'اختر نموذجًا يدعم الأدوات وفعّل «Device control» ضمن «AI tools».',
          'من الإعدادات ← المساعدات الصوتية، عدّل مساعدًا أو أنشئه واختر عامل Ollama.',
          'راجع الكيانات المعروضة وأزل ما لا ينبغي أن يتحكم فيه النموذج، مثل أبواب المرآب.',
          'احفظ ثم اختبر في دردشة Assist قبل إضافة الصوت.',
          'اختياري: إذا كانت محادثة نموذج صغير ضعيفة مع تفعيل الأدوات، فأنشئ عاملًا ثانيًا دون أدوات مع مساعد خاص به.',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: 'التحكم في الأجهزة بالصوت أو النص',
        content:
          '**بعد إعداد العامل، اكتب طلبًا أو قله في Assist فيمكن للنموذج التصرف في الأجهزة المعروضة.** تُجاب محفزات الجمل المطابقة أولًا. أبقِ الأتمتة المتعلقة بالسلامة قواعد ثابتة.',
        items: [
          'اختبر أوامر بسيطة أولًا («أضئ مصباح المكتب») ثم صياغة طبيعية.',
          'يعرض Home Assistant افتراضيًا على Assist أجهزة شائعة، منها أبواب المرآب (covers). أما الأقفال وأنظمة الإنذار فلا تُعرض حتى تضيفها.',
          'لا تمنح مساعدًا صوتيًا مجموعة «Home Assistant»: فهي تصل إلى كل شيء ولا تطلب تأكيدًا.',
          'لأتمتة واعية بالسياق، راجع [أتمتة الذكاء الاصطناعي مع نموذج LLM محلي](/ar/smart-home/ai-automations-local-llm).',
          'ابدأ بسؤال للقراءة فقط، مثل هل المصباح مضاء، ثم شغّل جهاز اختبار غير خطر.',
          'للصوت المحلي يمكن لـ Home Assistant استخدام Whisper للتعرف على الكلام وPiper للردود المنطوقة.',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: 'استكشاف المشكلات الشائعة وإصلاحها',
        content:
          '**معظم المشكلات في الاتصال أو النموذج أو إعداد «AI tools» أو العرض.** تعامل معها بالترتيب.',
        items: [
          '**تعذر الاتصال:** تحقق من العنوان والمنفذ 11434. إذا كان Ollama على جهاز آخر فاضبط OLLAMA_HOST=0.0.0.0 ولا تفتح المنفذ على الإنترنت.',
          '**استجابات بطيئة:** استخدم نموذجًا أصغر أو قلّص نافذة السياق أو أضف GPU، راجع [أفضل جهاز للمنزل الذكي المحلي](/ar/smart-home/best-hardware-for-local-smart-home).',
          '**النموذج يتجاهل الأجهزة:** تأكد من تفعيل «Device control» ودعم النموذج للأدوات وعرض الكيانات ونشاط عامل Ollama.',
          '**إجراءات خاطئة:** اعرض كيانات أقل وحدد في التعليمات ما يجب أن يفعله العامل.',
          '**تأمين المنفذ:** خادم Ollama المحلي لا يطلب كلمة مرور افتراضيًا، فاسمح في الجدار الناري لجهاز Home Assistant وحده.',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-ar.webp',
        imageCaption: 'حل المشكلات الشائعة -- الاتصال، اختيار النموذج، أو التعريض',
      },
      faqSection: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          { q: 'ما هو Home-LLM (acon96) وكيف يختلف عن تكامل Ollama؟', a: 'Home-LLM ([github.com/acon96/home-llm](https://github.com/acon96/home-llm)) تكامل HACS مجتمعي له نماذج صغيرة خاصة مضبوطة للتحكم في Home Assistant. ويمكنه أيضًا استخدام Ollama أو llama.cpp، ويشترط ملف README الخاص به Home Assistant 2026.5.0 أو أحدث. أما تكامل Ollama في هذا الدليل فمدمج في Home Assistant. لم تختبر PromptQuorum ‏Home-LLM.' },
          { q: 'أي نموذج يجب أن أختار لـ Home Assistant؟', a: 'نموذج يدعم الأدوات. الافتراضي في التكامل هو qwen3:4b-instruct. النماذج الصغيرة أسرع لكنها أكثر خطأً، فيعتمد الاختيار على جهازك. راجع دليل نماذج LLM المحلية للمنزل الذكي.' },
          { q: 'هل أحتاج إلى GPU لتشغيل Ollama مع Home Assistant؟', a: 'لا، لكنه يساعد. يعمل النموذج الصغير على CPU لكن ببطء أكبر؛ ويقلل GPU المدعوم زمن الاستجابة.' },
          { q: 'هل يمكن للنموذج التحكم في أي جهاز في Home Assistant؟', a: 'مع «Device control» يصل فقط إلى الكيانات المعروضة على Assist. ويعرض Home Assistant أجهزة شائعة تلقائيًا، فراجع القائمة. أما مجموعة «Home Assistant» المنفصلة فتصل إلى كل شيء ولا تعمل إلا للمسؤولين.' },
          { q: 'هل يعمل تكامل Ollama دون اتصال بالإنترنت؟', a: 'نعم، بعد تنزيل نموذج محلي: يشغّله Ollama على جهازك ويتصل به Home Assistant عبر شبكتك. أما تنزيل النماذج واستخدام نماذج Ollama السحابية فيحتاجان إلى الإنترنت.' },
          { q: 'إلى أي إصدار من Home Assistant يشير هذا الدليل؟', a: 'يتبع [الوثائق الحالية لتكامل Ollama](https://www.home-assistant.io/integrations/ollama/). صدر Home Assistant 2026.12.2 في 10 ديسمبر 2026 ([ملاحظات الإصدار](https://github.com/home-assistant/core/releases/tag/2026.12.2)). لم تختبر PromptQuorum هذا الإصدار.' },
          { q: 'هل توجد إضافة Ollama لـ Home Assistant؟', a: 'لا يتضمن التكامل خادم Ollama. تطلب الوثائق الرسمية تثبيت Ollama على حاسوب في شبكتك ثم ربط التكامل بعنوانه. توجد إضافات مجتمعية، مثل [إضافة SirUli](https://github.com/SirUli/homeassistant-ollama-addon)، تحزم الخادم لنظام Home Assistant OS؛ ولم تختبرها PromptQuorum.' },
          { q: 'هل يمكن لـ Ollama استخدام خوادم MCP في Home Assistant؟', a: 'نعم. يمرر [تكامل Model Context Protocol Client](https://www.home-assistant.io/integrations/mcp/) أدوات خادم MCP إلى عامل محادثة مثل Ollama بعد اختيارها ضمن «AI tools». أما [تكامل Model Context Protocol](https://www.home-assistant.io/integrations/mcp_server/) المنفصل فيعمل بالعكس ويتيح لتطبيقات الذكاء الاصطناعي التحكم في Home Assistant.' },
          { q: 'ما هي مهام الذكاء الاصطناعي لـ Ollama في Home Assistant؟', a: 'تتيح [مهمة الذكاء الاصطناعي](https://www.home-assistant.io/integrations/ai_task/) لأتمتة أو برنامج نصي إرسال مهمة واحدة إلى نموذج، مثل وصف صورة كاميرا بنموذج يدعم الصور. وهي لا تستخدم الأدوات، فلا يمكنها التحكم في الأجهزة.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[تشغيل منزلك الذكي على نموذج LLM محلي](/ar/smart-home/local-llm-smart-home-complete-guide) — البنية التقنية الكاملة التي يندرج فيها هذا',
          '[بناء مساعد صوتي محلي بالكامل](/ar/smart-home/local-voice-assistant-smart-home) — إضافة الصوت باليد الحرة',
          '[أفضل نماذج LLM المحلية للتحكم في المنزل الذكي](/ar/smart-home/best-local-llm-models-smart-home) — اختر النموذج المناسب',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) — إعداد Ollama',
          '[أفضل النماذج المحلية للبرمجة 2026](/ar/power-local-llm/best-local-coding-models-2026) — عمق النماذج',
          '[الفرق بين System Prompt وUser Prompt](/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — افهم الـ system prompt الذي تضبطه عند إعداد عميل محادثة Ollama',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ربط Ollama بـ Home Assistant: مساعد ذكاء اصطناعي محلي (2026)',
      description: 'ربط Ollama بـ Home Assistant خطوة بخطوة: أضف التكامل واختر نموذجًا وضبط عامل المحادثة وتحكم في الأجهزة بلغة طبيعية. بدون سحابة.',
      url: 'https://www.promptquorum.com/ar/smart-home/home-assistant-ollama-integration',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: 'مساعد ذكاء اصطناعي محلي' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'Ollama mit Home Assistant verbinden: Lokaler KI-Assistent (2026)',
    seoTitle: 'Ollama + Home Assistant 2026: Lokales KI-Setup',
    intro:
      'Home Assistant hat eine eingebaute Ollama-Integration, die ein von Ollama bereitgestelltes Modell zum Konversations-Agenten macht. So steuern Sie Geräte in natürlicher Sprache mit einem lokal geladenen Modell. Dieser Leitfaden behandelt Voraussetzungen, Einrichtung der Integration, Modellwahl, Konversations-Agent, Gerätesteuerung und Fehlerbehebung.',
    metaDescription:
      'Ollama mit Home Assistant verbinden 2026: Integration hinzufügen, Modell wählen, Konversations-Agent setzen. Geräte in natürlicher Sprache steuern.',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-de.webp',
    twitterDescription:
      'Ollama mit Home Assistant für lokale KI verbinden: Integration hinzufügen, Konversations-Agent anlegen, Modell mit Tool-Unterstützung wählen, freigegebene Geräte steuern.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Home-Assistant-Nutzer, die einen lokalen KI-Konversations-Agenten hinzufügen',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'home assistant ollama integration',
      'ollama home assistant',
      'home assistant lokales llm',
      'home assistant konversations-agent ollama',
      'lokaler ki-assistent home assistant',
    ],
    leadAnswerBlock:
      '**Fügen Sie die Ollama-Integration von Home Assistant hinzu, geben Sie die URL Ihres Ollama-Servers ein, legen Sie einen Konversations-Agenten mit einem Tool-fähigen Modell an, wählen Sie unter „AI tools“ die Option „Device control“ und nutzen Sie den Agenten in Assist.** Mit einem lokal geladenen Modell (kein Ollama-Cloud-Modell) verarbeitet diese lokale KI Ihre Anfragen auf Ihrem eigenen Rechner, nicht bei einem Cloud-KI-Anbieter.',
    quickAnswerTop: {
      de: {
        question: 'Wie verbinde ich Ollama mit Home Assistant?',
        answer:
          'Betreiben Sie Ollama auf einem Rechner, den Home Assistant erreicht, fügen Sie die Ollama-Integration hinzu (Einstellungen → Geräte & Dienste) und geben Sie die Server-URL ein, etwa `http://YOUR-OLLAMA-IP:11434`. Wählen Sie „Add conversation agent“, ein Modell mit Tool-Unterstützung und unter „AI tools“ die Option „Device control“. Stellen Sie diesen Agenten in Ihrem Assist-Assistenten ein.',
        bullets: [
          'Ollama betreiben und im Netzwerk erreichbar machen',
          'Ollama-Integration hinzufügen und Server-URL eingeben',
          'Konversations-Agenten mit Tool-fähigem Modell anlegen',
          '„Device control“ wählen und freigegebene Entitäten prüfen',
          'Den Ollama-Agenten im Assist-Assistenten einstellen',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Was Ihnen das bringt', anchor: 'what-this-gives' },
      { label: 'Voraussetzungen', anchor: 'prerequisites' },
      { label: 'Integration hinzufügen', anchor: 'add-integration' },
      { label: 'Ein Modell wählen', anchor: 'choose-model' },
      { label: 'Den Agenten konfigurieren', anchor: 'configure-agent' },
      { label: 'Geräte steuern', anchor: 'control-devices' },
      { label: 'Fehlerbehebung', anchor: 'troubleshooting' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Fügen Sie die Ollama-Integration hinzu, legen Sie einen Konversations-Agenten mit Tool-fähigem Modell und „Device control“ an und nutzen Sie ihn in Assist.' },
      { type: 'plain-terms', content: 'Home Assistant kann lokale KI als Gehirn seines Chat- und Sprachassistenten nutzen. Ollama führt das Modell auf Ihrem eigenen Rechner aus, Home Assistant verbindet sich über Ihr Netzwerk damit, und Sie legen fest, welche Geräte der Assistent erreicht.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Home Assistant bringt eine offizielle Ollama-Integration mit, eine eigene Zusatzkomponente ist nicht nötig',
          'Den Ollama-Server auf einem Rechner im Netzwerk betreiben und seine URL eingeben, Standardport 11434',
          'Konversations-Agenten anlegen und ein Modell mit Tool-Unterstützung wählen',
          'Unter „AI tools“ „Device control“ wählen: ein neuer Ollama-Agent startet ohne Tool-Sets',
          'Freigaben prüfen: Home Assistant gibt gängige Geräte wie Lichter und Abdeckungen standardmäßig automatisch frei',
          'Mit lokalem Modell bleiben Anfragen im Netzwerk; Ollama-Cloud-Modelle laufen nicht lokal',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'Was lokale KI mit Ollama in Home Assistant bringt',
        content:
          '**Home Assistant erhält einen Konversations-Agenten mit lokaler KI: Sie tippen oder sprechen eine Anfrage, und das Modell setzt sie in Aktionen auf freigegebenen Geräten um.** Für die Steuerung dieser Geräte kann er einen Cloud-Sprachassistenten ersetzen; für Sprache brauchen Sie zusätzlich Spracherkennung und Sprachausgabe.',
        items: [
          '**Steuerung in natürlicher Sprache:** „Schalte unten alles aus“ kann den passenden Entitäten zugeordnet werden, ganz ohne festen Befehlssatz.',
          '**Lokale Verarbeitung:** Ein lokal geladenes Modell läuft über Ollama auf Ihrer Hardware. Zur Architektur siehe [den Leitfaden zum Smart Home mit lokalem LLM](/de/smart-home/local-llm-smart-home-complete-guide).',
          '**Sprachbereit:** Kombinieren Sie es mit einer lokalen Sprach-Pipeline, siehe [einen vollständig lokalen Sprachassistenten bauen](/de/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Voraussetzungen, bevor Sie beginnen',
        content:
          '**Sie brauchen ein laufendes Home Assistant und einen Ollama-Server, den es im Netzwerk erreicht.** Die Ollama-Installation erklärt ein eigener Leitfaden.',
        numberedItems: [
          'Home Assistant läuft, ist im LAN erreichbar, und Sie haben ein Administratorkonto.',
          'Ollama ist auf einem Rechner im Netzwerk installiert, siehe [Ollama installieren](/de/local-llms/how-to-install-ollama).',
          'Ollama ist von Home Assistant erreichbar: Standardmäßig lauscht es auf 127.0.0.1:11434, setzen Sie also OLLAMA_HOST, wenn Home Assistant auf einem anderen Rechner läuft.',
          'Ein Modell mit Tool-Unterstützung. Fehlt es auf dem Server, lädt Home Assistant es beim Speichern des Agenten herunter.',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: 'Wie fügen Sie die Ollama-Integration hinzu?',
        content:
          '**Gehen Sie zu Einstellungen → Geräte & Dienste → Integration hinzufügen → Ollama und geben Sie die Server-URL ein, etwa `http://YOUR-OLLAMA-IP:11434`.** Ein API-Schlüssel ist nur nötig, wenn Ihr Ollama-Server einen verlangt. Danach legen Sie Konversations-Agenten und KI-Aufgaben an.',
        columns: ['Schritt', 'Aktion', 'Ergebnis'],
        rows: [
          { 'Schritt': '1', 'Aktion': 'Einstellungen → Geräte & Dienste → Integration hinzufügen', 'Ergebnis': 'Integrations-Auswahl öffnet sich' },
          { 'Schritt': '2', 'Aktion': '„Ollama" suchen und auswählen', 'Ergebnis': 'Verbindungsdialog erscheint' },
          { 'Schritt': '3', 'Aktion': 'Die Ollama-URL eingeben (`http://YOUR-OLLAMA-IP:11434`)', 'Ergebnis': 'Home Assistant verbindet sich mit Ollama' },
          { 'Schritt': '4', 'Aktion': '„Add conversation agent“ wählen, Modell festlegen', 'Ergebnis': 'Ein Konversations-Agent wird angelegt' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-de.webp',
        imageCaption: 'Die Ollama-Integration Hinzufügen -- Home-Assistant-Einrichtung in 4 Schritten',
      },
      chooseModel: {
        id: 'choose-model',
        title: 'Welches Modell sollten Sie wählen?',
        content:
          '**Beginnen Sie mit einem Modell mit Tool-Unterstützung, denn nur solche können Geräte steuern.** Der Standard der Integration ist laut [Home-Assistant-Dokumentation](https://www.home-assistant.io/integrations/ollama/) qwen3:4b-instruct. PromptQuorum hat nicht getestet, welches Modell sich dafür am besten eignet.',
        items: [
          'Kleinere Modelle antworten auf bescheidener Hardware schneller, machen aber eher Fehler; geben Sie daher nur nötige Entitäten frei.',
          'Das Kontextfenster beträgt standardmäßig 8192 Token und enthält die freigegebenen Entitäten; größere Haushalte brauchen eventuell mehr, was mehr Speicher belegt.',
          'Eine Auswahl fürs Smart Home finden Sie unter [beste lokale LLM-Modelle für die Smart-Home-Steuerung](/de/smart-home/best-local-llm-models-smart-home).',
          '„Keep alive“ steht standardmäßig auf -1, das Modell bleibt also nach einer Nachricht im Speicher; „Max history messages“ steht auf 20.',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: 'Den Konversations-Agenten konfigurieren',
        content:
          '**Wählen Sie für den Konversations-Agenten „Device control“ und stellen Sie ihn in Ihrem Assist-Assistenten ein.** Nur freigegebene Entitäten erreicht er, solange Sie nicht das Tool-Set „Home Assistant“ wählen.',
        numberedItems: [
          'Die Ollama-Integration öffnen und „Add conversation agent“ wählen (oder einen vorhandenen neu konfigurieren).',
          'Ein Modell mit Tool-Unterstützung wählen und unter „AI tools“ „Device control“ aktivieren.',
          'Unter Einstellungen → Sprachassistenten einen Assistenten bearbeiten oder anlegen und den Ollama-Agenten als Konversations-Agenten wählen.',
          'Freigegebene Entitäten prüfen und alles entfernen, was das Modell nicht steuern soll, etwa Garagentore.',
          'Speichern und im Assist-Chat testen, bevor Sie Sprache hinzufügen.',
          'Optional: Plaudert ein kleines Modell mit ausgewählten AI tools schlecht, legen Sie einen zweiten Agenten ohne Tools mit eigenem Assistenten an.',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: 'Geräte per Sprache oder Text steuern',
        content:
          '**Ist der Agent eingerichtet, tippen oder sprechen Sie eine Anfrage in Assist, und das Modell kann freigegebene Geräte steuern.** Passende Satz-Trigger werden zuerst beantwortet. Sicherheitskritische Automatisierungen bleiben besser feste Regeln.',
        items: [
          'Zuerst einfache Befehle testen („Schalte das Bürolicht ein“), dann freie Formulierungen.',
          'Home Assistant gibt gängige Geräte, auch Abdeckungen wie Garagentore, standardmäßig für Assist frei. Schlösser und Alarmanlagen bleiben gesperrt, bis Sie sie freigeben.',
          'Geben Sie einem Sprachassistenten nicht das Tool-Set „Home Assistant“: Es erreicht ganz Home Assistant und fragt vor Aktionen nicht nach.',
          'Für kontextbezogene Automatisierungen siehe [KI-Automatisierungen mit einem lokalen LLM](/de/smart-home/ai-automations-local-llm).',
          'Beginnen Sie mit einer reinen Abfrage, etwa ob ein Licht an ist, und schalten Sie dann ein harmloses Testgerät.',
          'Für lokale Sprache kann Home Assistant Whisper zur Spracherkennung und Piper für gesprochene Antworten nutzen.',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: 'Häufige Probleme beheben',
        content:
          '**Die meisten Probleme liegen an Verbindung, Modellwahl, AI-tools-Einstellung oder Freigaben.** Gehen Sie sie der Reihe nach durch.',
        items: [
          '**Keine Verbindung:** URL und Port 11434 prüfen. Läuft Ollama auf einem anderen Rechner, OLLAMA_HOST=0.0.0.0 setzen und den Port nicht ins Internet öffnen.',
          '**Langsame Antworten:** kleineres Modell wählen, Kontextfenster verkleinern oder eine GPU ergänzen, siehe [beste Hardware für ein lokales Smart Home](/de/smart-home/best-hardware-for-local-smart-home).',
          '**Modell ignoriert Geräte:** prüfen, ob „Device control“ gewählt ist, das Modell Tools unterstützt, die Entitäten freigegeben sind und der Ollama-Agent aktiv ist.',
          '**Falsche Aktionen:** weniger Entitäten freigeben und in den Anweisungen den Aufgabenbereich begrenzen.',
          '**Port absichern:** Ein lokaler Ollama-Server verlangt standardmäßig kein Passwort; lassen Sie per Firewall nur den Home-Assistant-Rechner zu.',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-de.webp',
        imageCaption: 'Fehlerbehebung Häufiger Probleme -- Konnektivität, Modellwahl oder Freigabe',
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Was ist Home-LLM (acon96) und wie unterscheidet es sich von der Ollama-Integration?', a: 'Home-LLM ([github.com/acon96/home-llm](https://github.com/acon96/home-llm)) ist eine HACS-Integration aus der Community mit eigenen kleinen Modellen, die für die Steuerung von Home Assistant feinabgestimmt sind. Sie kann auch Ollama oder llama.cpp als Backend nutzen; laut README ist Home Assistant 2026.5.0 oder neuer nötig. Die Ollama-Integration dieses Leitfadens ist in Home Assistant eingebaut. PromptQuorum hat Home-LLM nicht getestet.' },
          { q: 'Welches Modell sollte ich für Home Assistant wählen?', a: 'Wählen Sie ein Modell mit Tool-Unterstützung. Standard der Integration ist qwen3:4b-instruct. Kleinere Modelle antworten schneller, machen aber mehr Fehler, daher hängt die Wahl von Ihrer Hardware ab. Optionen nennt der Leitfaden zu lokalen LLM-Modellen fürs Smart Home.' },
          { q: 'Brauche ich eine GPU, um Ollama mit Home Assistant zu betreiben?', a: 'Nein, aber sie hilft. Ein kleines Modell läuft auch auf der CPU, nur langsamer; eine unterstützte GPU senkt die Latenz.' },
          { q: 'Kann das Modell jedes Gerät in Home Assistant steuern?', a: 'Mit „Device control“ nur für Assist freigegebene Entitäten. Home Assistant gibt gängige Geräte standardmäßig automatisch frei, prüfen Sie also die Liste. Das separate Tool-Set „Home Assistant“ erreicht alles und funktioniert nur für Administratoren.' },
          { q: 'Funktioniert die Ollama-Integration offline?', a: 'Ja, sobald ein lokales Modell geladen ist: Ollama führt es auf Ihrer Hardware aus, und Home Assistant spricht es über Ihr Netzwerk an. Für Modell-Downloads und Ollama-Cloud-Modelle ist Internet nötig.' },
          { q: 'Auf welche Home-Assistant-Version bezieht sich dieser Leitfaden?', a: 'Er folgt der aktuellen [Dokumentation der Ollama-Integration](https://www.home-assistant.io/integrations/ollama/). Home Assistant 2026.12.2 erschien am 10. Dezember 2026 ([Versionshinweise](https://github.com/home-assistant/core/releases/tag/2026.12.2)). PromptQuorum hat diese Version nicht getestet.' },
          { q: 'Gibt es ein Ollama-Add-on für Home Assistant?', a: 'Die Integration enthält den Ollama-Server nicht. Laut offizieller Dokumentation installieren Sie Ollama auf einem Rechner im Netzwerk und verbinden die Integration mit dessen URL. Community-Add-ons wie das [Ollama-Add-on von SirUli](https://github.com/SirUli/homeassistant-ollama-addon) bringen den Server auf Home Assistant OS; PromptQuorum hat sie nicht getestet.' },
          { q: 'Kann Ollama in Home Assistant MCP-Server nutzen?', a: 'Ja. Die [Integration „Model Context Protocol Client“](https://www.home-assistant.io/integrations/mcp/) reicht die Werkzeuge eines MCP-Servers an einen Konversations-Agenten wie Ollama weiter, sobald Sie sie unter „AI tools“ auswählen. Die separate [Integration „Model Context Protocol“](https://www.home-assistant.io/integrations/mcp_server/) arbeitet umgekehrt und lässt KI-Apps Home Assistant steuern.' },
          { q: 'Was sind Ollama-KI-Aufgaben in Home Assistant?', a: 'Mit einer [KI-Aufgabe](https://www.home-assistant.io/integrations/ai_task/) schickt eine Automatisierung oder ein Skript einen einzelnen Auftrag an ein Modell, etwa die Beschreibung eines Kamerabilds mit einem bildfähigen Modell. KI-Aufgaben nutzen keine AI tools und können daher keine Geräte steuern.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide) – die vollständige Architektur, in die das passt',
          '[Einen vollständig lokalen Sprachassistenten bauen](/de/smart-home/local-voice-assistant-smart-home) – freihändige Sprache hinzufügen',
          '[Beste lokale LLM-Modelle für die Smart-Home-Steuerung](/de/smart-home/best-local-llm-models-smart-home) – das richtige Modell wählen',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) – Ollama-Setup',
          '[Beste lokale Coding-Modelle 2026](/de/power-local-llm/best-local-coding-models-2026) – Modell-Tiefe',
          '[System Prompt vs. User Prompt: der Unterschied](/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) – verstehen Sie den System Prompt, den Sie beim Einrichten des Ollama-Konversations-Agenten konfigurieren',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama mit Home Assistant verbinden: Lokaler KI-Assistent (2026)',
      description: 'Ollama mit Home Assistant verbinden 2026: Integration hinzufügen, Modell wählen, Konversations-Agent setzen. Geräte in natürlicher Sprache steuern.',
      url: 'https://www.promptquorum.com/de/smart-home/home-assistant-ollama-integration',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: 'Lokaler KI-Assistent' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'Conectar Ollama a Home Assistant: Asistente de IA Local (2026)',
    seoTitle: 'Ollama + Home Assistant 2026: Configuración IA Local',
    intro:
      'Home Assistant incluye una integración de Ollama que convierte un modelo servido por Ollama en un agente de conversación, para controlar dispositivos en lenguaje natural con un modelo descargado en local. Esta guía cubre los requisitos, la integración, la elección del modelo, el agente, el control de dispositivos y la solución de problemas.',
    metaDescription:
      'Conecta Ollama a Home Assistant 2026: añade la integración, elige un modelo y controla dispositivos en lenguaje natural. Sin nube.',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-es.webp',
    twitterDescription:
      'Conecta Ollama a Home Assistant para usar IA local: añade la integración, crea un agente de conversación, elige un modelo con herramientas y controla los dispositivos expuestos.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Usuarios de Home Assistant que añaden un agente de conversación de IA local',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'integración ollama home assistant',
      'ollama home assistant',
      'home assistant llm local',
      'agente de conversación ollama home assistant',
      'asistente ia local home assistant',
    ],
    leadAnswerBlock:
      '**Añade la integración de Ollama en Home Assistant, introduce la URL de tu servidor, crea un agente de conversación con un modelo que admita herramientas, selecciona «Device control» en «AI tools» y usa ese agente en Assist.** Con un modelo descargado en local (no un modelo en la nube de Ollama), tus peticiones se procesan en tu propio equipo, no en un proveedor de IA en la nube.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo conecto Ollama a Home Assistant?',
        answer:
          'Ejecuta Ollama en un equipo accesible desde Home Assistant, añade la integración de Ollama (Ajustes → Dispositivos y servicios) e introduce la URL del servidor, por ejemplo `http://YOUR-OLLAMA-IP:11434`. Selecciona «Add conversation agent», elige un modelo que admita herramientas, marca «Device control» en «AI tools» y elige ese agente en tu asistente de Assist.',
        bullets: [
          'Ejecuta Ollama y hazlo accesible en tu red',
          'Añade la integración de Ollama e introduce la URL',
          'Crea un agente con un modelo que admita herramientas',
          'Marca «Device control» y revisa las entidades expuestas',
          'Elige el agente de Ollama en tu asistente de Assist',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Qué te da esto', anchor: 'what-this-gives' },
      { label: 'Requisitos previos', anchor: 'prerequisites' },
      { label: 'Añadir la integración', anchor: 'add-integration' },
      { label: 'Elegir un modelo', anchor: 'choose-model' },
      { label: 'Configurar el agente', anchor: 'configure-agent' },
      { label: 'Controlar dispositivos', anchor: 'control-devices' },
      { label: 'Resolución de problemas', anchor: 'troubleshooting' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Añade la integración de Ollama, crea un agente de conversación con un modelo que admita herramientas y «Device control», y úsalo en Assist.' },
      { type: 'plain-terms', content: 'Home Assistant puede usar IA local como cerebro de su asistente de chat y voz. Ollama ejecuta el modelo en tu ordenador, Home Assistant se conecta por tu red y tú decides a qué dispositivos llega el asistente.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Home Assistant incluye una integración oficial de Ollama, sin componentes personalizados',
          'Ejecuta el servidor Ollama en un equipo de tu red e introduce su URL, puerto 11434 por defecto',
          'Crea un agente de conversación y elige un modelo que admita herramientas',
          'Marca «Device control» en «AI tools»: un agente nuevo de Ollama empieza sin conjuntos de herramientas',
          'Revisa la exposición: Home Assistant expone por defecto dispositivos comunes como luces y persianas',
          'Con un modelo local las peticiones se quedan en tu red; los modelos en la nube de Ollama no son locales',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'Qué te da conectar Ollama a Home Assistant',
        content:
          '**Home Assistant gana un agente de conversación con IA local: escribes o dices una petición y el modelo la convierte en acciones sobre los dispositivos expuestos.** Para controlar esos dispositivos puede sustituir a un asistente de voz en la nube; la voz necesita además reconocimiento y síntesis de voz.',
        items: [
          '**Control en lenguaje natural:** «apaga todo abajo» puede asignarse a las entidades correspondientes sin una frase fija.',
          '**Procesamiento local:** un modelo descargado en local se ejecuta con Ollama en tu hardware. Consulta [la guía del hogar inteligente con LLM local](/es/smart-home/local-llm-smart-home-complete-guide).',
          '**Listo para voz:** combínalo con un pipeline de voz local, consulta [montar un asistente de voz totalmente local](/es/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Requisitos previos antes de empezar',
        content:
          '**Necesitas Home Assistant en marcha y un servidor Ollama accesible por la red.** La instalación de Ollama se explica en otra guía.',
        numberedItems: [
          'Home Assistant activo en tu LAN y una cuenta de administrador.',
          'Ollama instalado en un equipo de tu red, consulta [cómo instalar Ollama](/es/local-llms/how-to-install-ollama).',
          'Ollama accesible desde Home Assistant: por defecto escucha en 127.0.0.1:11434, así que define OLLAMA_HOST si Home Assistant está en otro equipo.',
          'Un modelo que admita herramientas. Si no está en el servidor, Home Assistant lo descarga al guardar el agente.',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: '¿Cómo añades la integración de Ollama?',
        content:
          '**Ve a Ajustes → Dispositivos y servicios → Añadir integración → Ollama e introduce la URL del servidor, por ejemplo `http://YOUR-OLLAMA-IP:11434`.** La clave de API solo hace falta si tu servidor la exige. Después puedes añadir agentes de conversación y tareas de IA.',
        columns: ['Paso', 'Acción', 'Resultado'],
        rows: [
          { 'Paso': '1', 'Acción': 'Ajustes → Dispositivos y servicios → Añadir integración', 'Resultado': 'Se abre el selector de integraciones' },
          { 'Paso': '2', 'Acción': 'Busca "Ollama" y selecciónalo', 'Resultado': 'Aparece el diálogo de conexión' },
          { 'Paso': '3', 'Acción': 'Introduce la URL de Ollama (`http://YOUR-OLLAMA-IP:11434`)', 'Resultado': 'Home Assistant se conecta a Ollama' },
          { 'Paso': '4', 'Acción': 'Elige «Add conversation agent» y un modelo', 'Resultado': 'Se crea un agente de conversación' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-es.webp',
        imageCaption: 'Añadir la Integración de Ollama -- Configuración de Home Assistant en 4 pasos',
      },
      chooseModel: {
        id: 'choose-model',
        title: '¿Qué modelo deberías elegir?',
        content:
          '**Empieza con un modelo que admita herramientas, porque solo esos pueden controlar dispositivos.** El predeterminado de la integración es qwen3:4b-instruct, según la [documentación de Home Assistant](https://www.home-assistant.io/integrations/ollama/). PromptQuorum no ha probado qué modelo funciona mejor para esto.',
        items: [
          'Los modelos pequeños responden antes en hardware modesto, pero se equivocan más; expón solo las entidades necesarias.',
          'La ventana de contexto es de 8192 tokens por defecto e incluye las entidades expuestas; una casa grande puede necesitar más, con más memoria.',
          'Para una selección, consulta [mejores modelos LLM locales para el hogar inteligente](/es/smart-home/best-local-llm-models-smart-home).',
          '«Keep alive» vale -1 por defecto, así que el modelo sigue cargado en memoria tras un mensaje; «Max history messages» vale 20.',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: 'Configurar el agente de conversación',
        content:
          '**Marca «Device control» en el agente de conversación y elígelo en tu asistente de Assist.** Solo alcanza las entidades expuestas mientras no actives el conjunto de herramientas «Home Assistant».',
        numberedItems: [
          'Abre la integración de Ollama y elige «Add conversation agent» (o reconfigura uno existente).',
          'Elige un modelo con herramientas y marca «Device control» en «AI tools».',
          'En Ajustes → Asistentes de voz, edita o crea un asistente y elige el agente de Ollama como agente de conversación.',
          'Revisa las entidades expuestas y quita lo que el modelo no deba controlar, como puertas de garaje.',
          'Guarda y prueba en el chat de Assist antes de añadir voz.',
          'Opcional: si un modelo pequeño conversa mal con herramientas activas, crea un segundo agente sin herramientas con su propio asistente.',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: 'Controlar dispositivos por voz o texto',
        content:
          '**Con el agente configurado, escribe o di una petición en Assist y el modelo puede actuar sobre los dispositivos expuestos.** Los disparadores de frases que coincidan responden primero. Las automatizaciones críticas para la seguridad conviene dejarlas como reglas fijas.',
        items: [
          'Prueba primero órdenes simples («enciende la luz del despacho») y luego frases naturales.',
          'Home Assistant expone por defecto dispositivos comunes, incluidas puertas de garaje (covers), a Assist. Cerraduras y alarmas no se exponen hasta que las añadas.',
          'No des a un asistente de voz el conjunto «Home Assistant»: llega a todo Home Assistant y no pide confirmación.',
          'Para automatizaciones con contexto, consulta [automatizaciones con IA con un LLM local](/es/smart-home/ai-automations-local-llm).',
          'Empieza con una consulta de solo lectura, como si una luz está encendida, y luego acciona un dispositivo de prueba inofensivo.',
          'Para voz local, Home Assistant puede usar Whisper para reconocer el habla y Piper para las respuestas habladas.',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: 'Resolver problemas comunes',
        content:
          '**La mayoría de los problemas son de conexión, modelo, ajustes de «AI tools» o exposición.** Revísalos en orden.',
        items: [
          '**No conecta:** comprueba la URL y el puerto 11434. Si Ollama está en otro equipo, define OLLAMA_HOST=0.0.0.0 y no expongas ese puerto a internet.',
          '**Respuestas lentas:** usa un modelo menor, reduce la ventana de contexto o añade una GPU, consulta [mejor hardware para un hogar inteligente local](/es/smart-home/best-hardware-for-local-smart-home).',
          '**El modelo ignora dispositivos:** revisa que «Device control» esté marcado, que el modelo admita herramientas, que las entidades estén expuestas y que el agente de Ollama esté activo.',
          '**Acciones erróneas:** expón menos entidades y limita en las instrucciones lo que debe hacer el agente.',
          '**Proteger el puerto:** un servidor Ollama local no pide contraseña por defecto; permite con un cortafuegos solo el equipo de Home Assistant.',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-es.webp',
        imageCaption: 'Solución de Problemas Comunes -- Conectividad, elección de modelo o exposición',
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Qué es Home-LLM (acon96) y en qué se diferencia de la integración de Ollama?', a: 'Home-LLM ([github.com/acon96/home-llm](https://github.com/acon96/home-llm)) es una integración HACS de la comunidad con modelos pequeños propios ajustados para controlar Home Assistant. También puede usar Ollama o llama.cpp como backend y su README pide Home Assistant 2026.5.0 o posterior. La integración de Ollama de esta guía viene incluida en Home Assistant. PromptQuorum no ha probado Home-LLM.' },
          { q: '¿Qué modelo debería elegir para Home Assistant?', a: 'Uno que admita herramientas. El predeterminado de la integración es qwen3:4b-instruct. Los modelos pequeños responden antes pero fallan más, así que depende de tu hardware. Consulta la guía de modelos LLM locales para el hogar inteligente.' },
          { q: '¿Necesito una GPU para ejecutar Ollama con Home Assistant?', a: 'No, pero ayuda. Un modelo pequeño funciona en CPU, solo que más despacio; una GPU compatible reduce la latencia.' },
          { q: '¿Puede el modelo controlar cualquier dispositivo en Home Assistant?', a: 'Con «Device control», solo las entidades expuestas a Assist. Home Assistant expone por defecto dispositivos comunes, así que revisa la lista. El conjunto «Home Assistant», aparte, llega a todo y solo funciona para administradores.' },
          { q: '¿Funciona la integración de Ollama sin conexión?', a: 'Sí, una vez descargado un modelo local: Ollama lo ejecuta en tu hardware y Home Assistant habla con él por tu red. Descargar modelos y usar modelos en la nube de Ollama requiere internet.' },
          { q: '¿A qué versión de Home Assistant se refiere esta guía?', a: 'Sigue la [documentación actual de la integración de Ollama](https://www.home-assistant.io/integrations/ollama/). Home Assistant 2026.12.2 se publicó el 10 de diciembre de 2026 ([notas de la versión](https://github.com/home-assistant/core/releases/tag/2026.12.2)). PromptQuorum no ha probado esta versión.' },
          { q: '¿Existe un complemento de Ollama para Home Assistant?', a: 'La integración no incluye el servidor Ollama. La documentación oficial pide instalar Ollama en un equipo de tu red y conectar la integración a su URL. Complementos de la comunidad, como el [de SirUli](https://github.com/SirUli/homeassistant-ollama-addon), empaquetan el servidor para Home Assistant OS; PromptQuorum no los ha probado.' },
          { q: '¿Puede Ollama usar servidores MCP en Home Assistant?', a: 'Sí. La [integración Model Context Protocol Client](https://www.home-assistant.io/integrations/mcp/) entrega las herramientas de un servidor MCP a un agente como el de Ollama, cuando las seleccionas en «AI tools». La [integración Model Context Protocol](https://www.home-assistant.io/integrations/mcp_server/), aparte, funciona al revés y deja que apps de IA controlen Home Assistant.' },
          { q: '¿Qué son las tareas de IA de Ollama en Home Assistant?', a: 'Una [tarea de IA](https://www.home-assistant.io/integrations/ai_task/) permite que una automatización o un script envíe un único encargo a un modelo, por ejemplo describir una imagen de cámara con un modelo que admita imágenes. No usa herramientas, así que no puede controlar dispositivos.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide) — la arquitectura completa en la que encaja',
          '[Montar un asistente de voz totalmente local](/es/smart-home/local-voice-assistant-smart-home) — añadir voz manos libres',
          '[Mejores modelos LLM locales para el control del smart home](/es/smart-home/best-local-llm-models-smart-home) — elige el modelo adecuado',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) — configuración de Ollama',
          '[Mejores modelos locales para programar 2026](/es/power-local-llm/best-local-coding-models-2026) — profundidad de modelos',
          '[System Prompt vs User Prompt: la diferencia](/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — comprende el system prompt que configuras al instalar el agente de conversación de Ollama',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Conectar Ollama a Home Assistant: Asistente de IA Local (2026)',
      description: 'Conecta Ollama a Home Assistant 2026: añade la integración, elige un modelo y controla dispositivos en lenguaje natural. Sin nube.',
      url: 'https://www.promptquorum.com/es/smart-home/home-assistant-ollama-integration',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: 'Asistente de IA local' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'Ollama를 Home Assistant에 연결하기: 로컬 AI 어시스턴트 (2026)',
    seoTitle: 'Ollama + Home Assistant 2026: 로컬 AI 설정',
    intro:
      'Home Assistant에는 Ollama 통합이 내장되어 있어 Ollama가 제공하는 모델을 대화 에이전트로 만들 수 있으며, 로컬에 내려받은 모델로 자연어 기기 제어가 가능합니다. 이 가이드는 전제 조건, 통합 추가, 모델 선택, 에이전트 설정, 기기 제어, 문제 해결을 다룹니다.',
    metaDescription:
      'Ollama를 Home Assistant에 단계별로 연결하기: 통합 추가, 모델 선택, 대화 에이전트 설정, 자연어로 기기 제어. 클라우드 없음.',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-ko.webp',
    twitterDescription:
      'Ollama를 Home Assistant에 연결해 로컬 AI를 사용하십시오: 통합 추가, 대화 에이전트 생성, 도구 지원 모델 선택, 노출된 기기 제어.',
    readTime: '9분 분량',
    educationalLevel: 'Intermediate',
    audience: '로컬 AI 대화 에이전트를 추가하는 Home Assistant 사용자',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'Home Assistant Ollama 통합',
      'Ollama Home Assistant',
      'Home Assistant 로컬 LLM',
      'Home Assistant 대화 에이전트 Ollama',
      '로컬 AI 어시스턴트 Home Assistant',
    ],
    leadAnswerBlock:
      '**Home Assistant의 Ollama 통합을 추가하고 서버 URL을 입력한 다음, 도구를 지원하는 모델로 대화 에이전트를 만들고 "AI tools"에서 "Device control"을 선택해 Assist에서 사용하십시오.** 로컬에 내려받은 모델(Ollama 클라우드 모델이 아닌)을 쓰면 요청은 클라우드 AI 업체가 아닌 사용자의 컴퓨터에서 처리됩니다.',
    quickAnswerTop: {
      ko: {
        question: 'Ollama를 Home Assistant에 어떻게 연결합니까?',
        answer:
          'Home Assistant가 접근할 수 있는 컴퓨터에서 Ollama를 실행한 뒤, Ollama 통합(설정 → 기기 및 서비스)을 추가하고 `http://YOUR-OLLAMA-IP:11434` 같은 서버 URL을 입력합니다. "Add conversation agent"를 선택해 도구를 지원하는 모델을 고르고 "AI tools"에서 "Device control"을 켠 다음, Assist 어시스턴트에서 이 에이전트를 지정합니다.',
        bullets: [
          'Ollama를 실행하고 네트워크에서 접근 가능하게 하십시오',
          'Ollama 통합을 추가하고 서버 URL을 입력하십시오',
          '도구를 지원하는 모델로 에이전트를 만드십시오',
          '"Device control"을 선택하고 노출 엔티티를 확인하십시오',
          'Assist 어시스턴트에서 Ollama 에이전트를 선택하십시오',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: '이것이 주는 것', anchor: 'what-this-gives' },
      { label: '전제 조건', anchor: 'prerequisites' },
      { label: '통합 추가', anchor: 'add-integration' },
      { label: '모델 선택', anchor: 'choose-model' },
      { label: '에이전트 구성', anchor: 'configure-agent' },
      { label: '기기 제어', anchor: 'control-devices' },
      { label: '문제 해결', anchor: 'troubleshooting' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ollama 통합을 추가하고, 도구를 지원하는 모델과 "Device control"로 대화 에이전트를 만들어 Assist에서 사용합니다.' },
      { type: 'plain-terms', content: 'Home Assistant는 로컬 AI를 채팅·음성 어시스턴트의 두뇌로 사용할 수 있습니다. Ollama가 사용자의 컴퓨터에서 모델을 실행하고, Home Assistant가 네트워크로 연결하며, 어시스턴트가 접근할 기기는 사용자가 정합니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Home Assistant에는 공식 Ollama 통합이 있어 별도 커스텀 구성 요소가 필요 없습니다',
          '네트워크의 컴퓨터에서 Ollama 서버를 실행하고 URL을 입력하십시오(기본 포트 11434)',
          '대화 에이전트를 추가하고 도구를 지원하는 모델을 선택하십시오',
          '"AI tools"에서 "Device control"을 선택하십시오. 새 Ollama 에이전트에는 도구 세트가 없습니다',
          '노출을 확인하십시오. Home Assistant는 조명, 커버 같은 일반 기기를 기본적으로 자동 노출합니다',
          '로컬 모델을 쓰면 요청은 네트워크 안에 머뭅니다. Ollama 클라우드 모델은 로컬이 아닙니다',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'Ollama를 Home Assistant에 연결하면 얻는 것',
        content:
          '**Home Assistant에 로컬 AI 대화 에이전트가 생깁니다. 요청을 입력하거나 말하면 모델이 노출된 기기의 동작으로 바꿉니다.** 해당 기기 제어에서는 클라우드 음성 어시스턴트를 대신할 수 있으며, 음성에는 음성 인식과 음성 합성도 필요합니다.',
        items: [
          '**자연어 제어:** "아래층 전부 꺼 줘"를 고정 문구 없이 해당 엔티티에 연결할 수 있습니다.',
          '**로컬 처리:** 로컬에 내려받은 모델이 하드웨어에서 Ollama로 실행됩니다. [로컬 LLM 스마트 홈 가이드](/ko/smart-home/local-llm-smart-home-complete-guide)를 참조하십시오.',
          '**음성 준비:** 로컬 음성 파이프라인과 결합하십시오. [완전한 로컬 음성 어시스턴트 구축](/ko/smart-home/local-voice-assistant-smart-home)을 참조하십시오.',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: '시작 전 전제 조건',
        content:
          '**실행 중인 Home Assistant와 네트워크로 접근할 수 있는 Ollama 서버가 필요합니다.** Ollama 설치는 별도 가이드에서 다룹니다.',
        numberedItems: [
          'LAN에서 실행 중인 Home Assistant와 관리자 계정.',
          '네트워크의 컴퓨터에 설치된 Ollama. [Ollama 설치 방법](/ko/local-llms/how-to-install-ollama)을 참조하십시오.',
          'Home Assistant에서 접근 가능한 Ollama. 기본적으로 127.0.0.1:11434에서 수신하므로, 다른 컴퓨터라면 OLLAMA_HOST를 설정하십시오.',
          '도구를 지원하는 모델. 서버에 없으면 에이전트를 저장할 때 Home Assistant가 내려받습니다.',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: 'Ollama 통합을 어떻게 추가합니까?',
        content:
          '**설정 → 기기 및 서비스 → 통합 추가 → Ollama로 이동해 `http://YOUR-OLLAMA-IP:11434` 같은 서버 URL을 입력하십시오.** API 키는 서버가 요구할 때만 필요합니다. 그다음 대화 에이전트와 AI 작업을 추가합니다.',
        columns: ['단계', '작업', '결과'],
        rows: [
          { '단계': '1', '작업': '설정 → 기기 및 서비스 → 통합 추가', '결과': '통합 선택기가 열립니다' },
          { '단계': '2', '작업': '"Ollama"를 검색하여 선택합니다', '결과': '연결 대화 상자가 나타납니다' },
          { '단계': '3', '작업': 'Ollama URL 입력(`http://YOUR-OLLAMA-IP:11434`)', '결과': 'Home Assistant가 Ollama에 연결됩니다' },
          { '단계': '4', '작업': '"Add conversation agent" 선택, 모델 지정', '결과': '대화 에이전트가 생성됩니다' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-ko.webp',
        imageCaption: 'Ollama 통합 추가하기 -- Home Assistant 설정, 4단계',
      },
      chooseModel: {
        id: 'choose-model',
        title: '어떤 모델을 선택해야 합니까?',
        content:
          '**도구를 지원하는 모델로 시작하십시오. 그런 모델만 기기를 제어할 수 있습니다.** [Home Assistant 문서](https://www.home-assistant.io/integrations/ollama/)에 따르면 통합의 기본값은 qwen3:4b-instruct입니다. PromptQuorum은 어떤 모델이 가장 적합한지 테스트하지 않았습니다.',
        items: [
          '작은 모델은 보통 하드웨어에서 더 빠르지만 실수가 많으므로 필요한 엔티티만 노출하십시오.',
          '컨텍스트 창 기본값은 8192토큰이며 노출 엔티티를 포함합니다. 큰 집은 더 필요할 수 있고 메모리를 더 씁니다.',
          '추천 후보는 [스마트 홈 제어를 위한 로컬 LLM 모델](/ko/smart-home/best-local-llm-models-smart-home)을 참조하십시오.',
          '"Keep alive" 기본값은 -1이라 메시지 후에도 모델이 메모리에 남으며, "Max history messages" 기본값은 20입니다.',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: '대화 에이전트 구성',
        content:
          '**대화 에이전트에 "Device control"을 선택한 뒤 Assist 어시스턴트에서 지정하십시오.** "Home Assistant" 도구 세트를 선택하지 않는 한 노출된 엔티티에만 접근합니다.',
        numberedItems: [
          'Ollama 통합을 열고 "Add conversation agent"를 선택하십시오(또는 기존 에이전트를 재설정).',
          '도구를 지원하는 모델을 고르고 "AI tools"에서 "Device control"을 선택하십시오.',
          '설정 → 음성 어시스턴트에서 어시스턴트를 편집하거나 만들고 Ollama 에이전트를 지정하십시오.',
          '노출 엔티티를 검토해 차고 문처럼 모델이 제어하면 안 되는 것을 제거하십시오.',
          '저장한 후 음성을 추가하기 전에 Assist 채팅에서 테스트하십시오.',
          '선택 사항: 도구를 켠 작은 모델이 대화를 잘 못하면, 도구 없는 두 번째 에이전트와 전용 어시스턴트를 만드십시오.',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: '음성 또는 텍스트로 기기 제어',
        content:
          '**에이전트를 설정하면 Assist에 요청을 입력하거나 말해 노출된 기기를 제어할 수 있습니다.** 일치하는 문장 트리거가 먼저 응답합니다. 안전과 관련된 자동화는 고정 규칙으로 유지하십시오.',
        items: [
          '간단한 명령("사무실 조명 켜 줘")부터 테스트한 뒤 자연스러운 표현을 시도하십시오.',
          'Home Assistant는 차고 문(covers)을 포함한 일반 기기를 기본적으로 Assist에 노출합니다. 잠금장치와 경보 패널은 직접 추가해야 노출됩니다.',
          '음성 어시스턴트에는 "Home Assistant" 도구 세트를 주지 마십시오. 전체에 접근하며 실행 전에 확인하지 않습니다.',
          '상황 인식 자동화는 [로컬 LLM으로 AI 자동화](/ko/smart-home/ai-automations-local-llm)를 참조하십시오.',
          '조명이 켜져 있는지 묻는 읽기 전용 질문부터 시작한 뒤, 위험 없는 테스트 기기 하나를 작동하십시오.',
          '로컬 음성에는 음성 인식용 Whisper와 음성 답변용 Piper를 Home Assistant에서 사용할 수 있습니다.',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: '일반적인 문제 해결',
        content:
          '**대부분의 문제는 연결, 모델, "AI tools" 설정 또는 노출에 있습니다.** 순서대로 확인하십시오.',
        items: [
          '**연결 불가:** URL과 포트 11434를 확인하십시오. 다른 컴퓨터의 Ollama라면 OLLAMA_HOST=0.0.0.0을 설정하고 포트를 인터넷에 열지 마십시오.',
          '**느린 응답:** 더 작은 모델을 쓰거나 컨텍스트 창을 줄이거나 GPU를 추가하십시오. [로컬 스마트 홈 하드웨어](/ko/smart-home/best-hardware-for-local-smart-home)를 참조하십시오.',
          '**기기를 무시함:** "Device control" 선택, 모델의 도구 지원, 엔티티 노출, Ollama 에이전트 활성 여부를 확인하십시오.',
          '**잘못된 동작:** 노출 엔티티를 줄이고 지침에서 에이전트의 역할을 제한하십시오.',
          '**포트 보호:** 로컬 Ollama 서버는 기본적으로 암호를 요구하지 않으므로, 방화벽에서 Home Assistant 컴퓨터만 허용하십시오.',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-ko.webp',
        imageCaption: '일반적인 문제 해결 -- 연결, 모델 선택, 또는 노출 설정',
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Home-LLM(acon96)이란 무엇이며 Ollama 통합과 어떻게 다릅니까?', a: 'Home-LLM([github.com/acon96/home-llm](https://github.com/acon96/home-llm))은 Home Assistant 제어용으로 파인튜닝한 자체 소형 모델을 갖춘 커뮤니티 HACS 통합입니다. Ollama나 llama.cpp를 백엔드로 쓸 수도 있으며, README는 Home Assistant 2026.5.0 이상을 요구합니다. 이 가이드의 Ollama 통합은 Home Assistant에 내장된 것입니다. PromptQuorum은 Home-LLM을 테스트하지 않았습니다.' },
          { q: 'Home Assistant에 어떤 모델을 선택해야 합니까?', a: '도구를 지원하는 모델을 선택하십시오. 통합의 기본값은 qwen3:4b-instruct입니다. 작은 모델은 빠르지만 실수가 많아 하드웨어에 따라 선택이 달라집니다. 스마트 홈용 로컬 LLM 모델 가이드를 참조하십시오.' },
          { q: 'Home Assistant에서 Ollama를 실행하려면 GPU가 필요합니까?', a: '아니오, 하지만 도움이 됩니다. 소형 모델은 CPU에서도 실행되지만 더 느리며, 지원되는 GPU는 지연을 줄입니다.' },
          { q: '모델이 Home Assistant의 모든 기기를 제어할 수 있습니까?', a: '"Device control"에서는 Assist에 노출된 엔티티만 제어합니다. Home Assistant는 일반 기기를 기본적으로 자동 노출하므로 목록을 확인하십시오. 별도의 "Home Assistant" 도구 세트는 전체에 접근하며 관리자에게만 작동합니다.' },
          { q: 'Ollama 통합은 오프라인에서 작동합니까?', a: '네, 로컬 모델을 내려받은 뒤에는 작동합니다. Ollama가 하드웨어에서 실행하고 Home Assistant가 네트워크로 통신합니다. 모델 다운로드와 Ollama 클라우드 모델에는 인터넷이 필요합니다.' },
          { q: '이 가이드는 어떤 Home Assistant 버전을 기준으로 합니까?', a: '[최신 Ollama 통합 문서](https://www.home-assistant.io/integrations/ollama/)를 따릅니다. Home Assistant 2026.12.2는 2026년 12월 10일에 출시되었습니다([릴리스 노트](https://github.com/home-assistant/core/releases/tag/2026.12.2)). PromptQuorum은 이 버전을 테스트하지 않았습니다.' },
          { q: 'Home Assistant용 Ollama 애드온이 있습니까?', a: '통합에는 Ollama 서버가 포함되지 않습니다. 공식 문서는 네트워크의 컴퓨터에 Ollama를 설치한 뒤 통합을 해당 URL에 연결하라고 안내합니다. [SirUli의 Ollama 애드온](https://github.com/SirUli/homeassistant-ollama-addon) 같은 커뮤니티 애드온은 Home Assistant OS용으로 서버를 패키징합니다. PromptQuorum은 테스트하지 않았습니다.' },
          { q: 'Ollama가 Home Assistant에서 MCP 서버를 사용할 수 있습니까?', a: '네. [Model Context Protocol Client 통합](https://www.home-assistant.io/integrations/mcp/)은 MCP 서버의 도구를 "AI tools"에서 선택하면 Ollama 같은 대화 에이전트에 전달합니다. 별도의 [Model Context Protocol 통합](https://www.home-assistant.io/integrations/mcp_server/)은 반대로 AI 앱이 Home Assistant를 제어하게 합니다.' },
          { q: 'Home Assistant의 Ollama AI 작업이란 무엇입니까?', a: '[AI 작업](https://www.home-assistant.io/integrations/ai_task/)은 자동화나 스크립트가 모델에 단일 작업을 보내는 기능으로, 예를 들어 이미지를 지원하는 모델로 카메라 화면을 설명하게 할 수 있습니다. 도구를 사용하지 않으므로 기기를 제어할 수 없습니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 LLM으로 스마트 홈 실행](/ko/smart-home/local-llm-smart-home-complete-guide) — 이것이 맞는 전체 아키텍처',
          '[완전한 로컬 음성 어시스턴트 구축](/ko/smart-home/local-voice-assistant-smart-home) — 핸즈프리 음성 추가',
          '[스마트 홈 제어를 위한 최고의 로컬 LLM 모델](/ko/smart-home/best-local-llm-models-smart-home) — 올바른 모델 선택',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) — Ollama 설정',
          '[2026년 최고의 로컬 코딩 모델](/ko/power-local-llm/best-local-coding-models-2026) — 모델 심층 정보',
          '[시스템 프롬프트 vs 사용자 프롬프트: 차이점](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Ollama 대화 에이전트를 설정할 때 구성하는 시스템 프롬프트 이해',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama를 Home Assistant에 연결하기: 로컬 AI 어시스턴트 (2026)',
      description: 'Ollama를 Home Assistant에 단계별로 연결하기: 통합 추가, 모델 선택, 대화 에이전트 설정, 자연어로 기기 제어. 클라우드 없음.',
      url: 'https://www.promptquorum.com/ko/smart-home/home-assistant-ollama-integration',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: '로컬 AI 어시스턴트' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'Connecter Ollama à Home Assistant : Assistant IA Local (2026)',
    seoTitle: 'Ollama + Home Assistant 2026 : Configuration IA Locale',
    intro:
      'Home Assistant intègre Ollama : un modèle servi par Ollama devient un agent de conversation, pour piloter vos appareils en langage naturel avec un modèle téléchargé en local. Ce guide couvre les prérequis, l\'intégration, le choix du modèle, l\'agent, le contrôle des appareils et le dépannage.',
    metaDescription:
      'Ollama + Home Assistant 2026 : ajoutez l\'intégration, choisissez un modèle, configurez l\'agent de conversation. Contrôle en langage naturel.',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-fr.webp',
    twitterDescription:
      'Connectez Ollama à Home Assistant pour une IA locale : ajoutez l\'intégration, créez un agent de conversation, choisissez un modèle gérant les outils et pilotez les appareils exposés.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs de Home Assistant ajoutant un agent de conversation IA local',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'intégration ollama home assistant',
      'ollama home assistant',
      'home assistant llm local',
      'agent de conversation ollama home assistant',
      'assistant ia local home assistant',
    ],
    leadAnswerBlock:
      '**Ajoutez l\'intégration Ollama de Home Assistant, saisissez l\'URL de votre serveur, créez un agent de conversation avec un modèle gérant les outils, sélectionnez « Device control » sous « AI tools » et utilisez cet agent dans Assist.** Avec un modèle téléchargé en local (et non un modèle cloud d\'Ollama), vos demandes sont traitées sur votre propre machine, pas chez un fournisseur d\'IA cloud.',
    quickAnswerTop: {
      fr: {
        question: 'Comment connecter Ollama à Home Assistant ?',
        answer:
          'Exécutez Ollama sur une machine joignable par Home Assistant, ajoutez l\'intégration Ollama (Paramètres → Appareils et services) et saisissez l\'URL du serveur, par exemple `http://YOUR-OLLAMA-IP:11434`. Choisissez « Add conversation agent », un modèle gérant les outils, activez « Device control » sous « AI tools », puis sélectionnez cet agent dans votre assistant Assist.',
        bullets: [
          'Exécutez Ollama et rendez-le joignable sur le réseau',
          'Ajoutez l\'intégration Ollama et saisissez l\'URL',
          'Créez un agent avec un modèle gérant les outils',
          'Activez « Device control » et vérifiez les entités exposées',
          'Choisissez l\'agent Ollama dans votre assistant Assist',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Ce que cela vous apporte', anchor: 'what-this-gives' },
      { label: 'Prérequis', anchor: 'prerequisites' },
      { label: 'Ajouter l\'intégration', anchor: 'add-integration' },
      { label: 'Choisir un modèle', anchor: 'choose-model' },
      { label: 'Configurer l\'agent', anchor: 'configure-agent' },
      { label: 'Contrôler les appareils', anchor: 'control-devices' },
      { label: 'Dépannage', anchor: 'troubleshooting' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ajoutez l\'intégration Ollama, créez un agent de conversation avec un modèle gérant les outils et « Device control », puis utilisez-le dans Assist.' },
      { type: 'plain-terms', content: 'Home Assistant peut utiliser une IA locale comme cerveau de son assistant texte et voix. Ollama exécute le modèle sur votre ordinateur, Home Assistant s\'y connecte par votre réseau, et vous décidez quels appareils l\'assistant peut atteindre.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Home Assistant inclut une intégration Ollama officielle, sans composant personnalisé',
          'Exécutez le serveur Ollama sur une machine du réseau et saisissez son URL, port 11434 par défaut',
          'Créez un agent de conversation et choisissez un modèle gérant les outils',
          'Activez « Device control » sous « AI tools » : un nouvel agent Ollama démarre sans jeu d\'outils',
          'Vérifiez l\'exposition : Home Assistant expose par défaut des appareils courants comme lampes et volets',
          'Avec un modèle local, les demandes restent sur votre réseau ; les modèles cloud d\'Ollama ne sont pas locaux',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'Ce que connecter Ollama à Home Assistant vous apporte',
        content:
          '**Home Assistant gagne un agent de conversation à IA locale : vous tapez ou dites une demande et le modèle la traduit en actions sur les appareils exposés.** Pour piloter ces appareils, il peut remplacer un assistant vocal cloud ; la voix demande en plus reconnaissance et synthèse vocales.',
        items: [
          '**Contrôle en langage naturel :** « éteins tout en bas » peut viser les bonnes entités sans phrase imposée.',
          '**Traitement local :** un modèle téléchargé en local tourne via Ollama sur votre matériel. Voir [le guide de la maison connectée avec LLM local](/fr/smart-home/local-llm-smart-home-complete-guide).',
          '**Prêt pour la voix :** associez-le à un pipeline vocal local, voir [construire un assistant vocal entièrement local](/fr/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Prérequis avant de commencer',
        content:
          '**Il vous faut Home Assistant en marche et un serveur Ollama joignable sur le réseau.** L\'installation d\'Ollama fait l\'objet d\'un guide séparé.',
        numberedItems: [
          'Home Assistant actif sur votre LAN et un compte administrateur.',
          'Ollama installé sur une machine du réseau, voir [comment installer Ollama](/fr/local-llms/how-to-install-ollama).',
          'Ollama joignable par Home Assistant : il écoute par défaut sur 127.0.0.1:11434, définissez donc OLLAMA_HOST si Home Assistant tourne ailleurs.',
          'Un modèle gérant les outils. S\'il manque sur le serveur, Home Assistant le télécharge à l\'enregistrement de l\'agent.',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: 'Comment ajouter l\'intégration Ollama ?',
        content:
          '**Allez dans Paramètres → Appareils et services → Ajouter une intégration → Ollama et saisissez l\'URL du serveur, par exemple `http://YOUR-OLLAMA-IP:11434`.** Une clé d\'API n\'est nécessaire que si votre serveur l\'exige. Vous ajoutez ensuite des agents de conversation et des tâches IA.',
        columns: ['Étape', 'Action', 'Résultat'],
        rows: [
          { 'Étape': '1', 'Action': 'Paramètres → Appareils et services → Ajouter une intégration', 'Résultat': 'Le sélecteur d\'intégrations s\'ouvre' },
          { 'Étape': '2', 'Action': 'Cherchez « Ollama » et sélectionnez-le', 'Résultat': 'La boîte de dialogue de connexion apparaît' },
          { 'Étape': '3', 'Action': 'Saisissez l\'URL Ollama (`http://YOUR-OLLAMA-IP:11434`)', 'Résultat': 'Home Assistant se connecte à Ollama' },
          { 'Étape': '4', 'Action': 'Choisir « Add conversation agent » et un modèle', 'Résultat': 'Un agent de conversation est créé' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-fr.webp',
        imageCaption: 'Ajouter l\'Intégration Ollama -- Configuration Home Assistant en 4 étapes',
      },
      chooseModel: {
        id: 'choose-model',
        title: 'Quel modèle choisir ?',
        content:
          '**Commencez par un modèle gérant les outils, car seuls ceux-là peuvent piloter des appareils.** Le modèle par défaut de l\'intégration est qwen3:4b-instruct, selon la [documentation Home Assistant](https://www.home-assistant.io/integrations/ollama/). PromptQuorum n\'a pas testé quel modèle convient le mieux.',
        items: [
          'Les petits modèles répondent plus vite sur du matériel modeste mais se trompent davantage : n\'exposez que le nécessaire.',
          'La fenêtre de contexte vaut 8192 tokens par défaut et contient les entités exposées ; une grande maison peut en demander plus, avec plus de mémoire.',
          'Pour une sélection, voir [meilleurs modèles LLM locaux pour la maison connectée](/fr/smart-home/best-local-llm-models-smart-home).',
          '« Keep alive » vaut -1 par défaut : le modèle reste chargé en mémoire après un message ; « Max history messages » vaut 20.',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: 'Configurer l\'agent de conversation',
        content:
          '**Activez « Device control » pour l\'agent de conversation, puis choisissez-le dans votre assistant Assist.** Il n\'atteint que les entités exposées tant que vous n\'activez pas le jeu d\'outils « Home Assistant ».',
        numberedItems: [
          'Ouvrez l\'intégration Ollama et choisissez « Add conversation agent » (ou reconfigurez un agent existant).',
          'Choisissez un modèle gérant les outils et activez « Device control » sous « AI tools ».',
          'Dans Paramètres → Assistants vocaux, modifiez ou créez un assistant et choisissez l\'agent Ollama.',
          'Passez en revue les entités exposées et retirez ce que le modèle ne doit pas piloter, comme les portes de garage.',
          'Enregistrez, puis testez dans le chat Assist avant d\'ajouter la voix.',
          'Facultatif : si un petit modèle discute mal avec des outils activés, créez un second agent sans outils avec son propre assistant.',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: 'Contrôler les appareils par voix ou texte',
        content:
          '**Une fois l\'agent configuré, tapez ou dites une demande dans Assist et le modèle peut agir sur les appareils exposés.** Les déclencheurs de phrase correspondants répondent en premier. Gardez les automatisations critiques pour la sécurité en règles fixes.',
        items: [
          'Testez d\'abord des commandes simples (« allume la lumière du bureau »), puis des phrases libres.',
          'Home Assistant expose par défaut à Assist des appareils courants, y compris les portes de garage (covers). Serrures et alarmes restent non exposées tant que vous ne les ajoutez pas.',
          'Ne donnez pas à un assistant vocal le jeu « Home Assistant » : il atteint tout Home Assistant et agit sans demander.',
          'Pour des automatisations contextuelles, voir [automatisations IA avec un LLM local](/fr/smart-home/ai-automations-local-llm).',
          'Commencez par une question en lecture seule, par exemple si une lampe est allumée, puis actionnez un appareil de test sans risque.',
          'Pour la voix en local, Home Assistant peut utiliser Whisper pour la reconnaissance et Piper pour les réponses parlées.',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: 'Dépanner les problèmes courants',
        content:
          '**La plupart des problèmes viennent de la connexion, du modèle, du réglage « AI tools » ou de l\'exposition.** Traitez-les dans l\'ordre.',
        items: [
          '**Connexion impossible :** vérifiez l\'URL et le port 11434. Si Ollama est ailleurs, définissez OLLAMA_HOST=0.0.0.0 et n\'ouvrez pas ce port sur internet.',
          '**Réponses lentes :** prenez un modèle plus petit, réduisez la fenêtre de contexte ou ajoutez un GPU, voir [meilleur matériel pour une maison connectée locale](/fr/smart-home/best-hardware-for-local-smart-home).',
          '**Le modèle ignore les appareils :** vérifiez « Device control », la prise en charge des outils, l\'exposition des entités et l\'agent actif.',
          '**Mauvaises actions :** exposez moins d\'entités et limitez dans les instructions ce que l\'agent doit faire.',
          '**Protéger le port :** un serveur Ollama local ne demande pas de mot de passe par défaut ; n\'autorisez au pare-feu que la machine Home Assistant.',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-fr.webp',
        imageCaption: 'Résoudre les Problèmes Courants -- Connectivité, choix du modèle ou exposition',
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Qu\'est-ce que Home-LLM (acon96) et en quoi diffère-t-il de l\'intégration Ollama ?', a: 'Home-LLM ([github.com/acon96/home-llm](https://github.com/acon96/home-llm)) est une intégration HACS communautaire avec ses propres petits modèles affinés pour piloter Home Assistant. Elle peut aussi utiliser Ollama ou llama.cpp comme backend, et son README demande Home Assistant 2026.5.0 ou plus récent. L\'intégration Ollama de ce guide est incluse dans Home Assistant. PromptQuorum n\'a pas testé Home-LLM.' },
          { q: 'Quel modèle choisir pour Home Assistant ?', a: 'Un modèle gérant les outils. Le modèle par défaut de l\'intégration est qwen3:4b-instruct. Les petits modèles répondent plus vite mais se trompent davantage : tout dépend de votre matériel. Voir le guide des modèles LLM locaux pour la maison connectée.' },
          { q: 'Ai-je besoin d\'un GPU pour exécuter Ollama avec Home Assistant ?', a: 'Non, mais cela aide. Un petit modèle tourne sur CPU, simplement plus lentement ; un GPU pris en charge réduit la latence.' },
          { q: 'Le modèle peut-il contrôler n\'importe quel appareil dans Home Assistant ?', a: 'Avec « Device control », seulement les entités exposées à Assist. Home Assistant expose par défaut des appareils courants : vérifiez la liste. Le jeu d\'outils « Home Assistant », distinct, atteint tout et ne fonctionne que pour les administrateurs.' },
          { q: 'L\'intégration Ollama fonctionne-t-elle hors ligne ?', a: 'Oui, une fois un modèle local téléchargé : Ollama l\'exécute sur votre matériel et Home Assistant lui parle par votre réseau. Télécharger des modèles et utiliser les modèles cloud d\'Ollama demande internet.' },
          { q: 'À quelle version de Home Assistant ce guide se réfère-t-il ?', a: 'Il suit la [documentation actuelle de l\'intégration Ollama](https://www.home-assistant.io/integrations/ollama/). Home Assistant 2026.12.2 est sorti le 10 décembre 2026 ([notes de version](https://github.com/home-assistant/core/releases/tag/2026.12.2)). PromptQuorum n\'a pas testé cette version.' },
          { q: 'Existe-t-il un module complémentaire Ollama pour Home Assistant ?', a: 'L\'intégration ne contient pas le serveur Ollama. La documentation officielle demande d\'installer Ollama sur une machine du réseau puis de relier l\'intégration à son URL. Des modules communautaires, comme [celui de SirUli](https://github.com/SirUli/homeassistant-ollama-addon), embarquent le serveur sur Home Assistant OS ; PromptQuorum ne les a pas testés.' },
          { q: 'Ollama peut-il utiliser des serveurs MCP dans Home Assistant ?', a: 'Oui. L\'[intégration Model Context Protocol Client](https://www.home-assistant.io/integrations/mcp/) transmet les outils d\'un serveur MCP à un agent comme Ollama, une fois sélectionnés sous « AI tools ». L\'[intégration Model Context Protocol](https://www.home-assistant.io/integrations/mcp_server/), distincte, fait l\'inverse et laisse des applications IA piloter Home Assistant.' },
          { q: 'Que sont les tâches IA d\'Ollama dans Home Assistant ?', a: 'Une [tâche IA](https://www.home-assistant.io/integrations/ai_task/) permet à une automatisation ou un script d\'envoyer un travail unique à un modèle, par exemple décrire une image de caméra avec un modèle gérant les images. Elle n\'utilise pas d\'outils et ne peut donc pas piloter d\'appareils.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide) — l\'architecture complète dans laquelle cela s\'insère',
          '[Construire un assistant vocal entièrement local](/fr/smart-home/local-voice-assistant-smart-home) — ajouter la voix mains libres',
          '[Meilleurs modèles LLM locaux pour le contrôle de la maison connectée](/fr/smart-home/best-local-llm-models-smart-home) — choisir le bon modèle',
          '[Comment installer Ollama](/fr/local-llms/how-to-install-ollama) — configuration d\'Ollama',
          '[Meilleurs modèles locaux pour coder 2026](/fr/power-local-llm/best-local-coding-models-2026) — profondeur des modèles',
          '[System Prompt vs User Prompt : la différence](/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — comprenez le system prompt que vous configurez lors de la mise en place de l\'agent de conversation Ollama',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Connecter Ollama à Home Assistant : Assistant IA Local (2026)',
      description: 'Ollama + Home Assistant 2026 : ajoutez l\'intégration, choisissez un modèle, configurez l\'agent de conversation. Contrôle en langage naturel.',
      url: 'https://www.promptquorum.com/fr/smart-home/home-assistant-ollama-integration',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: 'Assistant IA local' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'Ollama を Home Assistant に接続する：ローカルAIアシスタント（2026）',
    seoTitle: 'Ollama + Home Assistant 2026：ローカルAI設定',
    intro:
      'Home Assistant には Ollama 統合が組み込まれており、Ollama が提供するモデルを会話エージェントにできます。ローカルにダウンロードしたモデルで、機器を自然言語で制御できます。本ガイドでは前提条件、統合の追加、モデル選び、エージェント設定、機器の制御、トラブルシューティングを解説します。',
    metaDescription:
      'Ollama を Home Assistant に順を追って接続（2026）：統合を追加し、モデルを選び、会話エージェントを設定して機器を自然言語で制御。日本語で家電を完全ローカルに操作できるプライベートなAI音声制御。クラウドなし。',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-ja.webp',
    twitterDescription:
      'Ollama を Home Assistant に接続してローカルAIを利用：統合を追加し、会話エージェントを作成し、ツール対応モデルを選んで公開した機器を制御します。',
    readTime: '9分で読める',
    educationalLevel: 'Intermediate',
    audience: 'ローカルAIの会話エージェントを追加する Home Assistant ユーザー',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'home assistant ollama 統合',
      'ollama home assistant',
      'home assistant ローカルllm',
      'home assistant 会話エージェント ollama',
      'ローカルAIアシスタント home assistant',
    ],
    leadAnswerBlock:
      '**Home Assistant の Ollama 統合を追加してサーバーの URL を入力し、ツール対応モデルで会話エージェントを作成して「AI tools」の「Device control」を選び、Assist で使います。** ローカルにダウンロードしたモデル（Ollama のクラウドモデルではないもの）なら、要求はクラウドAI事業者ではなく自分のマシンで処理されます。',
    quickAnswerTop: {
      ja: {
        question: 'Ollama を Home Assistant にどう接続しますか？',
        answer:
          'Home Assistant から到達できるコンピューターで Ollama を動かし、Ollama 統合を追加して（設定 → デバイスとサービス）、`http://YOUR-OLLAMA-IP:11434` のようなサーバー URL を入力します。「Add conversation agent」を選んでツール対応モデルを指定し、「AI tools」で「Device control」を有効にして、Assist のアシスタントでこのエージェントを選びます。',
        bullets: [
          'Ollama を動かしネットワークから到達可能にする',
          'Ollama 統合を追加しサーバー URL を入力する',
          'ツール対応モデルで会話エージェントを作る',
          '「Device control」を選び公開エンティティを確認する',
          'Assist のアシスタントで Ollama エージェントを選ぶ',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'これで得られるもの', anchor: 'what-this-gives' },
      { label: '前提条件', anchor: 'prerequisites' },
      { label: '統合を追加', anchor: 'add-integration' },
      { label: 'モデルを選ぶ', anchor: 'choose-model' },
      { label: 'エージェントを設定', anchor: 'configure-agent' },
      { label: '機器を制御', anchor: 'control-devices' },
      { label: 'トラブルシューティング', anchor: 'troubleshooting' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ollama 統合を追加し、ツール対応モデルと「Device control」の会話エージェントを作って Assist で使います。' },
      { type: 'plain-terms', content: 'Home Assistant はローカルAIをチャットや音声アシスタントの頭脳として使えます。Ollama が自分のコンピューターでモデルを動かし、Home Assistant がネットワーク経由で接続します。アシスタントが扱える機器は自分で決めます。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'Home Assistant には公式の Ollama 統合があり、独自コンポーネントは不要です',
          'ネットワーク内のコンピューターで Ollama サーバーを動かし URL を入力します（既定ポート 11434）',
          '会話エージェントを追加し、ツール対応モデルを選びます',
          '「AI tools」で「Device control」を選びます。新しい Ollama エージェントにはツールセットがありません',
          '公開設定を確認します。照明やカバーなど一般的な機器は既定で自動公開されます',
          'ローカルモデルなら要求はネットワーク内にとどまります。Ollama のクラウドモデルはローカルではありません',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'Ollama を Home Assistant に接続して得られるもの',
        content:
          '**Home Assistant にローカルAIの会話エージェントが加わります。要求を入力するか話すと、モデルが公開済み機器の操作に変換します。** これらの機器の操作ではクラウド音声アシスタントの代わりになります。音声には音声認識と音声合成も必要です。',
        items: [
          '**自然言語制御：**「下の階を全部消して」を固定フレーズなしで該当エンティティに対応づけられます。',
          '**ローカル処理：** ローカルにダウンロードしたモデルが Ollama 経由で自分のハードウェア上で動きます。[ローカルLLMスマートホームガイド](/ja/smart-home/local-llm-smart-home-complete-guide)を参照。',
          '**音声対応：** ローカル音声パイプラインと組み合わせます。[完全ローカルの音声アシスタントを作る](/ja/smart-home/local-voice-assistant-smart-home)を参照。',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: '始める前の前提条件',
        content:
          '**稼働中の Home Assistant と、ネットワーク経由で到達できる Ollama サーバーが必要です。** Ollama のインストールは別のガイドで扱います。',
        numberedItems: [
          'LAN で稼働する Home Assistant と管理者アカウント。',
          'ネットワーク内のコンピューターに Ollama をインストール。[Ollama のインストール方法](/ja/local-llms/how-to-install-ollama)を参照。',
          'Home Assistant から到達できること。Ollama は既定で 127.0.0.1:11434 で待ち受けるため、別マシンなら OLLAMA_HOST を設定します。',
          'ツール対応モデル。サーバーにない場合、エージェント保存時に Home Assistant がダウンロードします。',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: 'Ollama 統合はどう追加しますか？',
        content:
          '**設定 → デバイスとサービス → 統合を追加 → Ollama と進み、`http://YOUR-OLLAMA-IP:11434` のようなサーバー URL を入力します。** API キーはサーバーが要求する場合のみ必要です。その後、会話エージェントや AI タスクを追加します。',
        columns: ['手順', '操作', '結果'],
        rows: [
          { '手順': '1', '操作': '設定 → デバイスとサービス → 統合を追加', '結果': '統合の選択画面が開く' },
          { '手順': '2', '操作': '「Ollama」を検索して選択', '結果': '接続ダイアログが表示される' },
          { '手順': '3', '操作': 'Ollama の URL を入力（`http://YOUR-OLLAMA-IP:11434`）', '結果': 'Home Assistant が Ollama に接続' },
          { '手順': '4', '操作': '「Add conversation agent」でモデルを選ぶ', '結果': '会話エージェントが作成される' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-ja.webp',
        imageCaption: 'Ollama統合を追加 -- Home Assistantセットアップ、4ステップ',
      },
      chooseModel: {
        id: 'choose-model',
        title: 'どのモデルを選ぶべきか？',
        content:
          '**まずツール対応モデルを選びます。機器を制御できるのはそのようなモデルだけです。** [Home Assistant のドキュメント](https://www.home-assistant.io/integrations/ollama/)によると、統合の既定値は qwen3:4b-instruct です。どのモデルが最適かは PromptQuorum では検証していません。',
        items: [
          '小型モデルは控えめなハードウェアでも速い一方、間違いが増えるため、必要なエンティティだけ公開します。',
          'コンテキストウィンドウの既定値は 8192 トークンで、公開エンティティも含みます。大きな家ではより多く必要になり、メモリ消費も増えます。',
          '候補は[スマートホーム制御向けローカルLLMモデル](/ja/smart-home/best-local-llm-models-smart-home)を参照。',
          '「Keep alive」の既定値は -1 で、メッセージ後もモデルはメモリに残ります。「Max history messages」の既定値は 20 です。',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: '会話エージェントを設定する',
        content:
          '**会話エージェントで「Device control」を選び、Assist のアシスタントに指定します。**「Home Assistant」ツールセットを選ばない限り、公開済みエンティティにしかアクセスしません。',
        numberedItems: [
          'Ollama 統合を開き「Add conversation agent」を選ぶ（または既存のものを再設定）。',
          'ツール対応モデルを選び、「AI tools」で「Device control」を有効にする。',
          '設定 → 音声アシスタント でアシスタントを編集または作成し、Ollama エージェントを指定する。',
          '公開エンティティを確認し、ガレージドアなど制御させたくないものを外す。',
          '保存し、音声を加える前に Assist のチャットでテストする。',
          '任意：ツールを有効にした小型モデルの会話がうまくない場合は、ツールなしの2つ目のエージェントと専用アシスタントを作ります。',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: '音声またはテキストで機器を制御',
        content:
          '**エージェントを設定したら、Assist に要求を入力するか話すと、公開済み機器を操作できます。** 一致する文トリガーが先に応答します。安全に関わる自動化は固定ルールのままにしてください。',
        items: [
          'まず簡単な命令（「書斎の照明をつけて」）を試し、その後自然な言い回しを試します。',
          'Home Assistant はガレージドア（covers）を含む一般的な機器を既定で Assist に公開します。鍵や警報パネルは追加するまで公開されません。',
          '音声アシスタントに「Home Assistant」ツールセットを与えないでください。全体にアクセスでき、実行前の確認がありません。',
          '文脈に応じた自動化は[ローカルLLMによるAI自動化](/ja/smart-home/ai-automations-local-llm)を参照。',
          '照明がついているかを尋ねる読み取りだけの質問から始め、次に危険のないテスト機器を1つ操作します。',
          'ローカル音声には、音声認識に Whisper、音声応答に Piper を Home Assistant で使えます。',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: 'よくある問題のトラブルシューティング',
        content:
          '**多くの問題は接続、モデル、「AI tools」の設定、公開設定にあります。** 順に確認してください。',
        items: [
          '**接続できない：** URL とポート 11434 を確認します。別マシンなら OLLAMA_HOST=0.0.0.0 を設定し、ポートをインターネットに公開しないでください。',
          '**応答が遅い：** 小型モデルにする、コンテキストウィンドウを減らす、GPU を追加する。[ローカルスマートホーム向けハードウェア](/ja/smart-home/best-hardware-for-local-smart-home)を参照。',
          '**機器を無視する：**「Device control」の選択、モデルのツール対応、エンティティの公開、Ollama エージェントの有効化を確認します。',
          '**誤った動作：** 公開エンティティを減らし、指示でエージェントの役割を限定します。',
          '**ポートの保護：** ローカルの Ollama サーバーは既定でパスワードを要求しないため、ファイアウォールで Home Assistant のマシンだけを許可します。',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-ja.webp',
        imageCaption: 'よくある問題のトラブルシューティング -- 接続性、モデル選択、または公開設定',
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'Home-LLM（acon96）とは何ですか？Ollama連携とどう違いますか？', a: 'Home-LLM（[github.com/acon96/home-llm](https://github.com/acon96/home-llm)）は、Home Assistant 制御用にファインチューニングした独自の小型モデルを持つコミュニティ製の HACS 統合です。Ollama や llama.cpp をバックエンドにもでき、README では Home Assistant 2026.5.0 以降が必要です。本ガイドの Ollama 統合は Home Assistant に組み込まれたものです。PromptQuorum は Home-LLM を検証していません。' },
          { q: 'Home Assistant にどのモデルを選ぶべきですか？', a: 'ツール対応モデルを選びます。統合の既定値は qwen3:4b-instruct です。小型モデルは速い一方で間違いが増えるため、ハードウェア次第です。スマートホーム向けローカルLLMモデルのガイドを参照してください。' },
          { q: 'Ollama を Home Assistant で動かすのに GPU は必要ですか？', a: 'いいえ、ただしあると役立ちます。小型モデルは CPU でも動きますが遅くなります。対応 GPU は遅延を減らします。' },
          { q: 'モデルは Home Assistant のどの機器でも制御できますか？', a: '「Device control」では Assist に公開したエンティティだけです。一般的な機器は既定で自動公開されるため、一覧を確認してください。別の「Home Assistant」ツールセットは全体にアクセスでき、管理者のみ利用できます。' },
          { q: 'Ollama 統合はオフラインで動きますか？', a: 'はい、ローカルモデルをダウンロード済みなら動きます。Ollama が自分のハードウェアで実行し、Home Assistant がネットワーク経由で通信します。モデルのダウンロードと Ollama のクラウドモデルにはインターネットが必要です。' },
          { q: 'このガイドはどのバージョンの Home Assistant を対象にしていますか？', a: '[現行の Ollama 統合ドキュメント](https://www.home-assistant.io/integrations/ollama/)に沿っています。Home Assistant 2026.12.2 は2026年12月10日にリリースされました（[リリースノート](https://github.com/home-assistant/core/releases/tag/2026.12.2)）。PromptQuorum はこのバージョンをテストしていません。' },
          { q: 'Home Assistant 用の Ollama アドオンはありますか？', a: '統合には Ollama サーバーは含まれません。公式ドキュメントでは、ネットワーク内のコンピューターに Ollama をインストールし、統合をその URL に接続するよう案内しています。 [SirUli の Ollama アドオン](https://github.com/SirUli/homeassistant-ollama-addon)のようなコミュニティ製アドオンは、サーバーを Home Assistant OS 向けにまとめています。PromptQuorum は検証していません。' },
          { q: 'Ollama は Home Assistant で MCP サーバーを使えますか？', a: 'はい。[Model Context Protocol Client 統合](https://www.home-assistant.io/integrations/mcp/)は、「AI tools」で選択すると MCP サーバーのツールを Ollama などの会話エージェントに渡します。別の [Model Context Protocol 統合](https://www.home-assistant.io/integrations/mcp_server/)は逆向きで、AIアプリが Home Assistant を制御します。' },
          { q: 'Home Assistant の Ollama AI タスクとは何ですか？', a: '[AI タスク](https://www.home-assistant.io/integrations/ai_task/)は、自動化やスクリプトがモデルに単発の処理を依頼する機能です。たとえば画像対応モデルでカメラ画像を説明させられます。ツールは使わないため、機器は制御できません。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide) — これが収まる全体構成',
          '[完全ローカルの音声アシスタントを作る](/ja/smart-home/local-voice-assistant-smart-home) — ハンズフリー音声を追加',
          '[スマートホーム制御に最適なローカルLLMモデル](/ja/smart-home/best-local-llm-models-smart-home) — 適切なモデルを選ぶ',
          '[Ollama のインストール方法](/ja/local-llms/how-to-install-ollama) — Ollama の設定',
          '[コーディングに最適なローカルモデル 2026](/ja/power-local-llm/best-local-coding-models-2026) — モデルの詳細',
          '[システムプロンプト vs ユーザープロンプト：その違い](/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Ollama会話エージェント設定時に構成するシステムプロンプトを理解する',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama を Home Assistant に接続する：ローカルAIアシスタント（2026）',
      description: 'Ollama を Home Assistant に順を追って接続（2026）：統合を追加し、モデルを選び、会話エージェントを設定して機器を自然言語で制御。日本語で家電を完全ローカルに操作できるプライベートなAI音声制御。クラウドなし。',
      url: 'https://www.promptquorum.com/ja/smart-home/home-assistant-ollama-integration',
      inLanguage: 'ja',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: 'ローカルAIアシスタント' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: 'Conectar o Ollama ao Home Assistant: Assistente de IA Local (2026)',
    seoTitle: 'Ollama + Home Assistant 2026: Configuração de IA Local',
    intro:
      'O Home Assistant tem uma integração do Ollama que transforma um modelo servido pelo Ollama em um agente de conversa, para controlar dispositivos em linguagem natural com um modelo baixado localmente. Este guia cobre pré-requisitos, integração, escolha do modelo, agente, controle de dispositivos e solução de problemas.',
    metaDescription:
      'Conecte o Ollama ao Home Assistant 2026: adicione a integração, escolha um modelo e controle dispositivos em linguagem natural.',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-pt.webp',
    twitterDescription:
      'Conecte o Ollama ao Home Assistant para usar IA local: adicione a integração, crie um agente de conversa, escolha um modelo com ferramentas e controle os dispositivos expostos.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Usuários do Home Assistant adicionando um agente de conversa de IA local',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'integração ollama home assistant',
      'ollama home assistant',
      'home assistant llm local',
      'agente de conversa ollama home assistant',
      'assistente de ia local home assistant',
    ],
    leadAnswerBlock:
      '**Adicione a integração do Ollama no Home Assistant, informe a URL do seu servidor, crie um agente de conversa com um modelo que suporte ferramentas, selecione "Device control" em "AI tools" e use esse agente no Assist.** Com um modelo baixado localmente (não um modelo em nuvem do Ollama), seus pedidos são processados na sua própria máquina, não em um provedor de IA na nuvem.',
    quickAnswerTop: {
      pt: {
        question: 'Como conecto o Ollama ao Home Assistant?',
        answer:
          'Rode o Ollama em um computador acessível pelo Home Assistant, adicione a integração do Ollama (Configurações → Dispositivos e serviços) e informe a URL do servidor, como `http://YOUR-OLLAMA-IP:11434`. Selecione "Add conversation agent", escolha um modelo que suporte ferramentas, marque "Device control" em "AI tools" e escolha esse agente no seu assistente do Assist.',
        bullets: [
          'Rode o Ollama e deixe-o acessível na rede',
          'Adicione a integração do Ollama e informe a URL',
          'Crie um agente com um modelo que suporte ferramentas',
          'Marque "Device control" e revise as entidades expostas',
          'Escolha o agente do Ollama no seu assistente do Assist',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'O que isso lhe dá', anchor: 'what-this-gives' },
      { label: 'Pré-requisitos', anchor: 'prerequisites' },
      { label: 'Adicionar a integração', anchor: 'add-integration' },
      { label: 'Escolher um modelo', anchor: 'choose-model' },
      { label: 'Configurar o agente', anchor: 'configure-agent' },
      { label: 'Controlar dispositivos', anchor: 'control-devices' },
      { label: 'Solução de problemas', anchor: 'troubleshooting' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Adicione a integração do Ollama, crie um agente de conversa com um modelo que suporte ferramentas e "Device control", e use-o no Assist.' },
      { type: 'plain-terms', content: 'O Home Assistant pode usar IA local como o cérebro do assistente de chat e voz. O Ollama roda o modelo no seu computador, o Home Assistant se conecta pela sua rede e você decide quais dispositivos o assistente alcança.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'O Home Assistant traz uma integração oficial do Ollama, sem componente personalizado',
          'Rode o servidor Ollama em uma máquina da rede e informe a URL, porta 11434 por padrão',
          'Crie um agente de conversa e escolha um modelo que suporte ferramentas',
          'Marque "Device control" em "AI tools": um agente novo do Ollama começa sem conjuntos de ferramentas',
          'Revise a exposição: o Home Assistant expõe por padrão dispositivos comuns como luzes e persianas',
          'Com um modelo local, os pedidos ficam na sua rede; modelos em nuvem do Ollama não são locais',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: 'O que conectar o Ollama ao Home Assistant lhe dá',
        content:
          '**O Home Assistant ganha um agente de conversa com IA local: você digita ou fala um pedido e o modelo o transforma em ações nos dispositivos expostos.** Para controlar esses dispositivos, ele pode substituir um assistente de voz na nuvem; a voz também exige reconhecimento e síntese de fala.',
        items: [
          '**Controle em linguagem natural:** "desligue tudo lá embaixo" pode apontar para as entidades certas sem uma frase fixa.',
          '**Processamento local:** um modelo baixado localmente roda via Ollama no seu hardware. Veja [o guia da casa inteligente com LLM local](/pt/smart-home/local-llm-smart-home-complete-guide).',
          '**Pronto para voz:** combine com um pipeline de voz local, veja [montar um assistente de voz totalmente local](/pt/smart-home/local-voice-assistant-smart-home).',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Pré-requisitos antes de começar',
        content:
          '**Você precisa do Home Assistant rodando e de um servidor Ollama acessível pela rede.** A instalação do Ollama está em um guia separado.',
        numberedItems: [
          'Home Assistant ativo na sua LAN e uma conta de administrador.',
          'Ollama instalado em uma máquina da rede, veja [como instalar o Ollama](/pt/local-llms/how-to-install-ollama).',
          'Ollama acessível pelo Home Assistant: por padrão ele escuta em 127.0.0.1:11434, então defina OLLAMA_HOST se o Home Assistant estiver em outra máquina.',
          'Um modelo que suporte ferramentas. Se não estiver no servidor, o Home Assistant o baixa ao salvar o agente.',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: 'Como você adiciona a integração do Ollama?',
        content:
          '**Vá em Configurações → Dispositivos e serviços → Adicionar integração → Ollama e informe a URL do servidor, como `http://YOUR-OLLAMA-IP:11434`.** A chave de API só é necessária se o seu servidor exigir. Depois você adiciona agentes de conversa e tarefas de IA.',
        columns: ['Passo', 'Ação', 'Resultado'],
        rows: [
          { 'Passo': '1', 'Ação': 'Configurações → Dispositivos e serviços → Adicionar integração', 'Resultado': 'O seletor de integrações abre' },
          { 'Passo': '2', 'Ação': 'Busque "Ollama" e selecione', 'Resultado': 'A caixa de diálogo de conexão aparece' },
          { 'Passo': '3', 'Ação': 'Insira a URL do Ollama (`http://YOUR-OLLAMA-IP:11434`)', 'Resultado': 'O Home Assistant se conecta ao Ollama' },
          { 'Passo': '4', 'Ação': 'Escolher "Add conversation agent" e um modelo', 'Resultado': 'Um agente de conversa é criado' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-pt.webp',
        imageCaption: 'Adicionar a Integração do Ollama -- Configuração do Home Assistant em 4 passos',
      },
      chooseModel: {
        id: 'choose-model',
        title: 'Qual modelo você deve escolher?',
        content:
          '**Comece com um modelo que suporte ferramentas, pois só eles conseguem controlar dispositivos.** O padrão da integração é o qwen3:4b-instruct, segundo a [documentação do Home Assistant](https://www.home-assistant.io/integrations/ollama/). A PromptQuorum não testou qual modelo funciona melhor para isso.',
        items: [
          'Modelos menores respondem mais rápido em hardware modesto, mas erram mais; exponha só o necessário.',
          'A janela de contexto é de 8192 tokens por padrão e inclui as entidades expostas; casas grandes podem precisar de mais, com mais memória.',
          'Para uma seleção, veja [melhores modelos LLM locais para casa inteligente](/pt/smart-home/best-local-llm-models-smart-home).',
          '"Keep alive" é -1 por padrão, então o modelo continua carregado na memória após uma mensagem; "Max history messages" é 20.',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: 'Configurar o agente de conversa',
        content:
          '**Marque "Device control" no agente de conversa e escolha-o no seu assistente do Assist.** Ele só alcança as entidades expostas enquanto você não ativar o conjunto de ferramentas "Home Assistant".',
        numberedItems: [
          'Abra a integração do Ollama e escolha "Add conversation agent" (ou reconfigure um existente).',
          'Escolha um modelo com ferramentas e marque "Device control" em "AI tools".',
          'Em Configurações → Assistentes de voz, edite ou crie um assistente e escolha o agente do Ollama.',
          'Revise as entidades expostas e remova o que o modelo não deve controlar, como portões de garagem.',
          'Salve e teste no chat do Assist antes de adicionar voz.',
          'Opcional: se um modelo pequeno conversar mal com ferramentas ativas, crie um segundo agente sem ferramentas com seu próprio assistente.',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: 'Controlar dispositivos por voz ou texto',
        content:
          '**Com o agente configurado, digite ou fale um pedido no Assist e o modelo pode agir nos dispositivos expostos.** Gatilhos de frase correspondentes respondem primeiro. Automações críticas de segurança devem continuar como regras fixas.',
        items: [
          'Teste primeiro comandos simples ("acenda a luz do escritório"), depois frases naturais.',
          'O Home Assistant expõe por padrão ao Assist dispositivos comuns, inclusive portões de garagem (covers). Fechaduras e alarmes só são expostos se você adicionar.',
          'Não dê a um assistente de voz o conjunto "Home Assistant": ele alcança todo o Home Assistant e não pede confirmação.',
          'Para automações com contexto, veja [automações de IA com um LLM local](/pt/smart-home/ai-automations-local-llm).',
          'Comece com uma pergunta somente de leitura, como se uma luz está acesa, e depois acione um dispositivo de teste inofensivo.',
          'Para voz local, o Home Assistant pode usar o Whisper para reconhecimento de fala e o Piper para respostas faladas.',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: 'Solucionar problemas comuns',
        content:
          '**A maioria dos problemas é de conexão, modelo, ajuste de "AI tools" ou exposição.** Verifique em ordem.',
        items: [
          '**Não conecta:** verifique a URL e a porta 11434. Se o Ollama estiver em outra máquina, defina OLLAMA_HOST=0.0.0.0 e não exponha a porta à internet.',
          '**Respostas lentas:** use um modelo menor, reduza a janela de contexto ou adicione uma GPU, veja [melhor hardware para uma casa inteligente local](/pt/smart-home/best-hardware-for-local-smart-home).',
          '**O modelo ignora dispositivos:** confira se "Device control" está marcado, se o modelo suporta ferramentas, se as entidades estão expostas e se o agente do Ollama está ativo.',
          '**Ações erradas:** exponha menos entidades e limite nas instruções o que o agente deve fazer.',
          '**Proteger a porta:** um servidor Ollama local não pede senha por padrão; libere no firewall apenas a máquina do Home Assistant.',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-pt.webp',
        imageCaption: 'Solução de Problemas Comuns -- Conectividade, escolha do modelo ou exposição',
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O que é o Home-LLM (acon96) e como ele difere da integração Ollama?', a: 'O Home-LLM ([github.com/acon96/home-llm](https://github.com/acon96/home-llm)) é uma integração HACS da comunidade com modelos pequenos próprios ajustados para controlar o Home Assistant. Também pode usar o Ollama ou o llama.cpp como backend, e o README pede Home Assistant 2026.5.0 ou mais recente. A integração Ollama deste guia já vem no Home Assistant. A PromptQuorum não testou o Home-LLM.' },
          { q: 'Qual modelo devo escolher para o Home Assistant?', a: 'Um que suporte ferramentas. O padrão da integração é o qwen3:4b-instruct. Modelos menores respondem mais rápido, mas erram mais, então depende do seu hardware. Veja o guia de modelos LLM locais para casa inteligente.' },
          { q: 'Preciso de uma GPU para rodar o Ollama com o Home Assistant?', a: 'Não, mas ajuda. Um modelo pequeno roda na CPU, só que mais devagar; uma GPU compatível reduz a latência.' },
          { q: 'O modelo pode controlar qualquer dispositivo no Home Assistant?', a: 'Com "Device control", apenas entidades expostas ao Assist. O Home Assistant expõe por padrão dispositivos comuns, então revise a lista. O conjunto "Home Assistant", separado, alcança tudo e só funciona para administradores.' },
          { q: 'A integração do Ollama funciona offline?', a: 'Sim, depois de baixar um modelo local: o Ollama o executa no seu hardware e o Home Assistant fala com ele pela sua rede. Baixar modelos e usar modelos em nuvem do Ollama exige internet.' },
          { q: 'A qual versão do Home Assistant este guia se refere?', a: 'Ele segue a [documentação atual da integração Ollama](https://www.home-assistant.io/integrations/ollama/). O Home Assistant 2026.12.2 foi lançado em 10 de dezembro de 2026 ([notas da versão](https://github.com/home-assistant/core/releases/tag/2026.12.2)). A PromptQuorum não testou esta versão.' },
          { q: 'Existe um complemento do Ollama para o Home Assistant?', a: 'A integração não inclui o servidor Ollama. A documentação oficial pede instalar o Ollama em uma máquina da rede e conectar a integração à URL dele. Complementos da comunidade, como o [de SirUli](https://github.com/SirUli/homeassistant-ollama-addon), empacotam o servidor para o Home Assistant OS; a PromptQuorum não os testou.' },
          { q: 'O Ollama pode usar servidores MCP no Home Assistant?', a: 'Sim. A [integração Model Context Protocol Client](https://www.home-assistant.io/integrations/mcp/) entrega as ferramentas de um servidor MCP a um agente como o do Ollama, quando selecionadas em "AI tools". A [integração Model Context Protocol](https://www.home-assistant.io/integrations/mcp_server/), separada, faz o contrário e permite que apps de IA controlem o Home Assistant.' },
          { q: 'O que são as tarefas de IA do Ollama no Home Assistant?', a: 'Uma [tarefa de IA](https://www.home-assistant.io/integrations/ai_task/) permite que uma automação ou script envie um único trabalho a um modelo, por exemplo descrever uma imagem de câmera com um modelo que aceite imagens. Ela não usa ferramentas, então não controla dispositivos.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide) — a arquitetura completa em que isso se encaixa',
          '[Montar um assistente de voz totalmente local](/pt/smart-home/local-voice-assistant-smart-home) — adicionar voz mãos-livres',
          '[Melhores modelos LLM locais para o controle da casa inteligente](/pt/smart-home/best-local-llm-models-smart-home) — escolha o modelo certo',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) — configuração do Ollama',
          '[Melhores modelos locais para programar 2026](/pt/power-local-llm/best-local-coding-models-2026) — profundidade de modelos',
          '[System Prompt vs User Prompt: a diferença](/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — entenda o system prompt que você configura ao instalar o agente de conversa do Ollama',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Conectar o Ollama ao Home Assistant: Assistente de IA Local (2026)',
      description: 'Conecte o Ollama ao Home Assistant 2026: adicione a integração, escolha um modelo e controle dispositivos em linguagem natural.',
      url: 'https://www.promptquorum.com/pt/smart-home/home-assistant-ollama-integration',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: 'Assistente de IA local' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-01-01',
    designSkin: 'hub',
    theme: 'Local AI & LLMs in the Smart Home',
    title: '把 Ollama 连接到 Home Assistant：本地 AI 助手（2026）',
    seoTitle: 'Ollama + Home Assistant 2026：本地 AI 配置',
    intro:
      'Home Assistant 内置 Ollama 集成，可把 Ollama 提供的模型变成对话代理，让你用本地下载的模型以自然语言控制设备。本指南介绍前提条件、添加集成、选择模型、设置代理、控制设备和排错。',
    metaDescription:
      '把 Ollama 逐步接入 Home Assistant（2026）：添加集成、创建对话代理、选择支持工具调用的模型，用自然语言控制已暴露的智能家居设备。使用本地下载的模型时，请求在你自己的电脑上处理，并可按需限制可控设备。',
    heroImage: '/images/home-assistant-ollama-integration-setup-steps-hero-zh.webp',
    twitterDescription:
      '把 Ollama 接入 Home Assistant 使用本地 AI：添加集成、创建对话代理、选择支持工具的模型，控制已暴露的设备。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Intermediate',
    audience: '为 Home Assistant 添加本地 AI 对话代理的用户',
    primaryTerm: 'Home Assistant Ollama integration',
    targetKeywords: [
      'home assistant ollama 集成',
      'ollama home assistant',
      'home assistant 本地llm',
      'home assistant 对话代理 ollama',
      '本地 ai 助手 home assistant',
    ],
    leadAnswerBlock:
      '**在 Home Assistant 中添加 Ollama 集成，输入服务器 URL，用支持工具的模型创建对话代理，在“AI tools”中选择“Device control”，然后在 Assist 中使用该代理。** 使用本地下载的模型（而非 Ollama 云端模型）时，请求在你自己的电脑上处理，不经过云端 AI 服务商。',
    quickAnswerTop: {
      zh: {
        question: '我该如何把 Ollama 连接到 Home Assistant？',
        answer:
          '在 Home Assistant 可访问的电脑上运行 Ollama，添加 Ollama 集成（设置 → 设备与服务）并输入服务器 URL，例如 `http://YOUR-OLLAMA-IP:11434`。选择“Add conversation agent”，挑选支持工具的模型，在“AI tools”中启用“Device control”，再在 Assist 助手中选用该代理。',
        bullets: [
          '运行 Ollama 并使其可在网络中访问',
          '添加 Ollama 集成并输入服务器 URL',
          '用支持工具的模型创建对话代理',
          '选择“Device control”并检查暴露的实体',
          '在 Assist 助手中选择 Ollama 代理',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '这能给你什么', anchor: 'what-this-gives' },
      { label: '前提条件', anchor: 'prerequisites' },
      { label: '添加集成', anchor: 'add-integration' },
      { label: '选择模型', anchor: 'choose-model' },
      { label: '配置代理', anchor: 'configure-agent' },
      { label: '控制设备', anchor: 'control-devices' },
      { label: '排错', anchor: 'troubleshooting' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '添加 Ollama 集成，用支持工具的模型和“Device control”创建对话代理，并在 Assist 中使用。' },
      { type: 'plain-terms', content: 'Home Assistant 可以把本地 AI 用作聊天和语音助手的大脑。Ollama 在你的电脑上运行模型，Home Assistant 通过网络连接它，助手能访问哪些设备由你决定。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          'Home Assistant 自带官方 Ollama 集成，无需自定义组件',
          '在网络中的电脑上运行 Ollama 服务器并输入 URL，默认端口 11434',
          '添加对话代理并选择支持工具的模型',
          '在“AI tools”中选择“Device control”：新的 Ollama 代理默认没有任何工具集',
          '检查暴露设置：灯、窗帘类设备等默认会自动暴露',
          '使用本地模型时请求留在你的网络内；Ollama 云端模型并非本地运行',
        ],
      },
      whatThisGives: {
        id: 'what-this-gives',
        title: '把 Ollama 连接到 Home Assistant 能给你什么',
        content:
          '**Home Assistant 获得一个本地 AI 对话代理：你输入或说出请求，模型把它转换为对已暴露设备的操作。** 控制这些设备时它可以替代云端语音助手；语音功能还需要语音识别和语音合成。',
        items: [
          '**自然语言控制：**“把楼下都关掉”可对应到相应实体，无需固定句式。',
          '**本地处理：** 本地下载的模型经 Ollama 在你的硬件上运行。参见[本地 LLM 智能家居指南](/zh/smart-home/local-llm-smart-home-complete-guide)。',
          '**可接语音：** 配合本地语音流水线，参见[搭建完全本地的语音助手](/zh/smart-home/local-voice-assistant-smart-home)。',
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: '开始前的前提条件',
        content:
          '**你需要运行中的 Home Assistant，以及它能通过网络访问的 Ollama 服务器。** Ollama 的安装见单独的指南。',
        numberedItems: [
          'Home Assistant 在局域网中运行，并拥有管理员账户。',
          '在网络中的电脑上安装 Ollama，参见[如何安装 Ollama](/zh/local-llms/how-to-install-ollama)。',
          'Home Assistant 能访问 Ollama：它默认监听 127.0.0.1:11434，若在另一台机器上请设置 OLLAMA_HOST。',
          '一个支持工具的模型。若服务器上没有，保存代理时 Home Assistant 会下载。',
        ],
      },
      addIntegration: {
        id: 'add-integration',
        title: '你如何添加 Ollama 集成？',
        content:
          '**进入 设置 → 设备与服务 → 添加集成 → Ollama，输入服务器 URL，例如 `http://YOUR-OLLAMA-IP:11434`。** 仅当服务器要求时才需要 API 密钥。之后即可添加对话代理和 AI 任务。',
        columns: ['步骤', '操作', '结果'],
        rows: [
          { '步骤': '1', '操作': '设置 → 设备与服务 → 添加集成', '结果': '打开集成选择器' },
          { '步骤': '2', '操作': '搜索“Ollama”并选择', '结果': '出现连接对话框' },
          { '步骤': '3', '操作': '输入 Ollama 的 URL（`http://YOUR-OLLAMA-IP:11434`）', '结果': 'Home Assistant 连接到 Ollama' },
          { '步骤': '4', '操作': '选择“Add conversation agent”并指定模型', '结果': '创建对话代理' },
        ],
        image: '/images/home-assistant-ollama-integration-setup-steps-hero-zh.webp',
        imageCaption: '添加Ollama集成 -- Home Assistant设置，共4步',
      },
      chooseModel: {
        id: 'choose-model',
        title: '你该选择哪个模型？',
        content:
          '**从支持工具的模型开始，只有这类模型能控制设备。** 根据 [Home Assistant 文档](https://www.home-assistant.io/integrations/ollama/)，该集成的默认模型是 qwen3:4b-instruct。PromptQuorum 未测试哪个模型最合适。',
        items: [
          '小模型在普通硬件上更快，但更容易出错，因此只暴露必要的实体。',
          '上下文窗口默认 8192 个 token，包含暴露的实体；大户型可能需要更多，也占用更多内存。',
          '精选清单见[智能家居控制的本地 LLM 模型](/zh/smart-home/best-local-llm-models-smart-home)。',
          '“Keep alive”默认为 -1，消息结束后模型仍保留在内存中；“Max history messages”默认为 20。',
        ],
      },
      configureAgent: {
        id: 'configure-agent',
        title: '配置对话代理',
        content:
          '**为对话代理选择“Device control”，再在 Assist 助手中选用它。** 只要不选“Home Assistant”工具集，它就只能访问已暴露的实体。',
        numberedItems: [
          '打开 Ollama 集成，选择“Add conversation agent”（或重新配置已有代理）。',
          '选择支持工具的模型，在“AI tools”中启用“Device control”。',
          '在 设置 → 语音助手 中编辑或创建助手，选择 Ollama 代理。',
          '检查已暴露的实体，移除不应由模型控制的项目，例如车库门。',
          '保存后先在 Assist 聊天框测试，再添加语音。',
          '可选：如果启用工具后小模型聊天效果差，再创建一个不带工具的第二代理，并配置单独的助手。',
        ],
      },
      controlDevices: {
        id: 'control-devices',
        title: '用语音或文本控制设备',
        content:
          '**代理设置好后，在 Assist 中输入或说出请求，模型即可操作已暴露的设备。** 匹配的句子触发器会优先响应。涉及安全的自动化应保持固定规则。',
        items: [
          '先测试简单命令（“打开书房的灯”），再用自然说法。',
          'Home Assistant 默认把常见设备（包括车库门等 cover 类实体）暴露给 Assist。门锁和报警面板需手动添加才会暴露。',
          '不要给语音助手“Home Assistant”工具集：它能访问整个系统，且执行前不会询问。',
          '情境感知自动化参见[用本地 LLM 实现 AI 自动化](/zh/smart-home/ai-automations-local-llm)。',
          '先从只读问题开始，例如某盏灯是否开着，再操作一个无风险的测试设备。',
          '本地语音方面，Home Assistant 可用 Whisper 做语音识别，用 Piper 生成语音回复。',
        ],
      },
      troubleshooting: {
        id: 'troubleshooting',
        title: '常见问题排错',
        content:
          '**多数问题出在连接、模型、“AI tools”设置或暴露上。** 按顺序排查。',
        items: [
          '**无法连接：** 检查 URL 和 11434 端口。若 Ollama 在另一台机器上，设置 OLLAMA_HOST=0.0.0.0，且不要把该端口开放到互联网。',
          '**响应缓慢：** 换更小的模型、缩小上下文窗口或加装 GPU，参见[本地智能家居硬件](/zh/smart-home/best-hardware-for-local-smart-home)。',
          '**模型忽略设备：** 确认已选“Device control”、模型支持工具、实体已暴露且 Ollama 代理处于启用状态。',
          '**动作错误：** 减少暴露的实体，并在指令中限定代理的任务。',
          '**保护端口：** 本地 Ollama 服务器默认不要求密码，请用防火墙只允许 Home Assistant 所在机器访问。',
        ],
        image: '/images/home-assistant-ollama-integration-troubleshooting-hero-zh.webp',
        imageCaption: '常见问题排查 -- 连接性、模型选择或暴露设置',
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Home-LLM（acon96）是什么？它与Ollama集成有什么区别？', a: 'Home-LLM（[github.com/acon96/home-llm](https://github.com/acon96/home-llm)）是社区开发的 HACS 集成，带有为控制 Home Assistant 微调的自有小型模型。它也可使用 Ollama 或 llama.cpp 作为后端，README 要求 Home Assistant 2026.5.0 或更高版本。本指南的 Ollama 集成是 Home Assistant 内置的。PromptQuorum 未测试 Home-LLM。' },
          { q: 'Home Assistant 该选哪个模型？', a: '选支持工具的模型。集成默认是 qwen3:4b-instruct。小模型更快但更容易出错，因此取决于你的硬件。参见智能家居本地 LLM 模型指南。' },
          { q: '在 Home Assistant 上运行 Ollama 需要 GPU 吗？', a: '不需要，但有帮助。小模型可在 CPU 上运行，只是较慢；受支持的 GPU 能降低延迟。' },
          { q: '模型能控制 Home Assistant 里的任意设备吗？', a: '使用“Device control”时只能控制暴露给 Assist 的实体。常见设备默认会自动暴露，请检查列表。另有“Home Assistant”工具集可访问全部内容，且仅对管理员有效。' },
          { q: 'Ollama 集成能离线工作吗？', a: '能，前提是已下载本地模型：Ollama 在你的硬件上运行它，Home Assistant 通过网络与之通信。下载模型和使用 Ollama 云端模型需要联网。' },
          { q: '本指南针对哪个 Home Assistant 版本？', a: '依据现行的 [Ollama 集成文档](https://www.home-assistant.io/integrations/ollama/)。Home Assistant 2026.12.2 于2026年12月10日发布（[发布说明](https://github.com/home-assistant/core/releases/tag/2026.12.2)）。PromptQuorum 未测试此版本。' },
          { q: 'Home Assistant 有 Ollama 加载项吗？', a: '该集成不包含 Ollama 服务器。官方文档要求在网络中的电脑上安装 Ollama，再让集成连接其 URL。 [SirUli 的 Ollama 加载项](https://github.com/SirUli/homeassistant-ollama-addon)等社区加载项把服务器打包到 Home Assistant OS；PromptQuorum 未测试过。' },
          { q: 'Ollama 能在 Home Assistant 中使用 MCP 服务器吗？', a: '能。[Model Context Protocol Client 集成](https://www.home-assistant.io/integrations/mcp/)会把 MCP 服务器的工具交给 Ollama 等对话代理，前提是在“AI tools”中选中。另一个 [Model Context Protocol 集成](https://www.home-assistant.io/integrations/mcp_server/)方向相反，让 AI 应用控制 Home Assistant。' },
          { q: 'Home Assistant 中的 Ollama AI 任务是什么？', a: '[AI 任务](https://www.home-assistant.io/integrations/ai_task/)让自动化或脚本向模型发送单个任务，例如用支持图像的模型描述摄像头画面。它不使用工具，因此无法控制设备。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide) — 它所归属的完整架构',
          '[搭建完全本地的语音助手](/zh/smart-home/local-voice-assistant-smart-home) — 添加免手语音',
          '[智能家居控制的最佳本地 LLM 模型](/zh/smart-home/best-local-llm-models-smart-home) — 选对模型',
          '[如何安装 Ollama](/zh/local-llms/how-to-install-ollama) — Ollama 配置',
          '[2026 编程的最佳本地模型](/zh/power-local-llm/best-local-coding-models-2026) — 模型细节',
          '[系统提示词 vs 用户提示词：了解其中区别](/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 了解配置Ollama对话代理时所设置的系统提示词',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '把 Ollama 连接到 Home Assistant：本地 AI 助手（2026）',
      description: '把 Ollama 逐步接入 Home Assistant（2026）：添加集成、创建对话代理、选择支持工具调用的模型，用自然语言控制已暴露的智能家居设备。使用本地下载的模型时，请求在你自己的电脑上处理，并可按需限制可控设备。',
      url: 'https://www.promptquorum.com/zh/smart-home/home-assistant-ollama-integration',
      inLanguage: 'zh',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-12',
      about: [{ '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Ollama' }, { '@type': 'Thing', name: '本地 AI 助手' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },
}
