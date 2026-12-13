import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-en.webp',
    title: 'Local vs Cloud Voice Assistants: Privacy, Cost & Capability (2026)',
    seoTitle: 'Local vs Cloud Voice Assistant: 2026 Privacy & Cost Guide',
    intro:
      'Local voice assistants win on privacy and need no subscription; cloud assistants still lead on out-of-box polish and broad skills. This decision guide compares a local stack (Home Assistant Assist + Whisper + a local LLM) against cloud assistants (Alexa, Google) across privacy, cost, accuracy, skills, offline operation, and effort, and says when each wins.',
    metaDescription:
      'Local vs cloud voice assistants: privacy, cost, accuracy, skills, offline, and effort compared. When a local stack wins and when cloud still leads.',
    twitterDescription:
      'Local vs cloud voice assistants: local wins on privacy and needs no subscription, cloud leads on polish and skills. When each one wins.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience: 'People deciding between local and cloud voice control',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      'local vs cloud voice assistant',
      'private voice assistant vs alexa',
      'home assistant voice vs alexa',
      'offline voice assistant comparison',
      'replace alexa privacy',
    ],
    leadAnswerBlock:
      '**A local voice assistant wins on privacy, offline operation, and needing no subscription; a cloud assistant like Alexa or Google still wins on out-of-box polish and the breadth of third-party skills.** Choose local for privacy and control, cloud for zero-effort convenience.',
    quickAnswerTop: {
      en: {
        question: 'Should I use a local or cloud voice assistant?',
        answer:
          'Use a local voice assistant (Home Assistant Assist + Whisper + Piper + a local LLM) if you want privacy, no subscriptions, and offline operation. Use a cloud assistant like Alexa or Google if you want the easiest setup and the widest third-party skills, and accept that your voice data is processed in the cloud.',
        bullets: [
          'Local: private, no fees, works offline, more setup',
          'Cloud: easiest, widest skills, polished, but cloud-processed',
          'Local accuracy depends on your Whisper model and hardware',
          'Cloud leads on broad third-party skills and zero setup',
          'Choose by privacy/control vs convenience',
        ],
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'The Two Approaches', anchor: 'two-approaches' },
      { label: 'What a Cloud Voice Assistant Is and Where Your Voice Goes', anchor: 'voice-data' },
      { label: 'The Comparison', anchor: 'comparison' },
      { label: 'The Case for Local', anchor: 'case-local' },
      { label: 'Where Cloud Still Wins', anchor: 'cloud-wins' },
      { label: 'Recommendation', anchor: 'recommendation' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Local voice assistants win on privacy, offline operation, and needing no subscription; cloud assistants win on out-of-box polish and the breadth of third-party skills.' },
      { type: 'plain-terms', content: 'A cloud voice assistant like Alexa is easy and feature-rich but sends your voice to a company server. A local voice assistant runs on your own hardware, so it is private and works offline, but you set it up yourself and it has fewer third-party "skills".' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Local (Assist + Whisper + Piper + a local LLM): private, no subscription, offline, more setup',
          'Cloud (Alexa, Google): easiest, widest third-party skills, polished, cloud-processed',
          'Local accuracy depends on your Whisper model size and microphone',
          'Cloud leads on zero setup and broad skills; local leads on privacy and no required subscription',
          'A GPU-equipped mini PC narrows the latency gap for local',
          'Choose local for privacy and control, cloud for convenience',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: 'The Two Approaches',
        content:
          '**A local assistant runs speech, understanding, and responses on your hardware; a cloud assistant runs them on a vendor server.** That single difference drives the trade-offs.',
        items: [
          '**Local:** Home Assistant Assist + Whisper (STT) + Piper (TTS) + an optional local LLM — see [build a fully local voice assistant](/smart-home/local-voice-assistant-smart-home).',
          '**Cloud:** Alexa or Google process your voice on their servers.',
          'The choice mirrors the broader local-vs-cloud decision — see [why local beats cloud](/smart-home/why-local-smart-home-beats-cloud).',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: 'What a Cloud Voice Assistant Is and Where Your Voice Goes',
        content:
          '**A cloud voice assistant recognizes and answers your request on the provider\'s servers, not on the speaker.** The speaker listens locally for the wake word; what you say after it travels to the provider.',
        items: [
          '**Alexa:** since 28 March 2025 the "Do Not Send Voice Recordings" option is gone from the few Echo models that had it; audio goes to Amazon\'s cloud ([TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)). The "Don\'t save recordings" setting deletes recordings after processing, it does not keep audio at home ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)).',
          '**Google:** Gemini for Home is replacing Google Assistant on speakers and displays, in early access; a home that switches cannot switch back ([Google Help](https://support.google.com/googlehome/answer/16618650)).',
          '**Siri:** requests are processed on the device whenever possible, some go to Apple, and Apple does not store audio unless you opt in ([Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)).',
          '**Home Assistant:** with local speech-to-text and text-to-speech, audio stays on your hardware; the optional Home Assistant Link service sends speech to the cloud ([Home Assistant](https://www.home-assistant.io/voice-pe/)).',
          '**Reduce exposure:** use the microphone mute switch, review saved recordings in the vendor app, and check which engines your Home Assistant pipeline uses.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'The Comparison',
        content:
          '**Local wins privacy, subscription-free use, and offline; cloud wins skills and effort.** Use the table to match your priority.',
        image: '/images/local-vs-cloud-voice-assistant-comparison-en.svg',
        imageCaption: 'Local vs cloud voice assistant comparison across privacy, subscription, accuracy, skills, offline, and effort: local wins 3 criteria, cloud wins 3.',
        columns: ['Criterion', 'Local (Assist + Whisper + LLM)', 'Cloud (Alexa / Google)'],
        rows: [
          { 'Criterion': 'Privacy', 'Local (Assist + Whisper + LLM)': 'On-device, private', 'Cloud (Alexa / Google)': 'Voice processed in cloud' },
          { 'Criterion': 'Subscription', 'Local (Assist + Whisper + LLM)': 'None required', 'Cloud (Alexa / Google)': 'Free basics; paid AI plans' },
          { 'Criterion': 'Accuracy', 'Local (Assist + Whisper + LLM)': 'Depends on model/hardware', 'Cloud (Alexa / Google)': 'Polished, consistent' },
          { 'Criterion': 'Skills', 'Local (Assist + Whisper + LLM)': 'Home control focus', 'Cloud (Alexa / Google)': 'Broad third-party skills' },
          { 'Criterion': 'Offline', 'Local (Assist + Whisper + LLM)': 'Works offline', 'Cloud (Alexa / Google)': 'Needs internet' },
          { 'Criterion': 'Effort', 'Local (Assist + Whisper + LLM)': 'Higher setup', 'Cloud (Alexa / Google)': 'Plug-and-play' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: 'The Privacy and Cost Case for Local',
        content:
          '**Local voice keeps recordings on your hardware and avoids subscriptions, which is the strongest reason to choose it.** It also works during internet outages.',
        items: [
          'No voice recordings sent to a vendor — see [smart home privacy risks](/smart-home/smart-home-privacy-risks).',
          'Local hardware: a [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) speaker lists at $69 (MSRP) and still needs a Home Assistant server; no subscription is required.',
          'Cloud plans: [Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence) costs $19.99 a month without Prime in the US and is included with Prime; [Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) costs $10 (Standard) or $20 (Advanced) a month in the US.',
          'Small hardware: Home Assistant reports that [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) answers in under one second on a Raspberry Pi 4 but knows only set commands, while Whisper takes around 8 seconds there and under one second on an Intel NUC.',
          'Add a local LLM for natural-language understanding — see [running your smart home on a local LLM](/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: 'Where Cloud Still Wins',
        content:
          '**Cloud assistants still win on zero-effort setup, consistent accuracy, and the breadth of third-party skills.** If you want shopping, broad app integrations, and no configuration, cloud leads.',
        items: [
          'Out-of-box setup with no hardware to manage.',
          'Wide third-party skill ecosystems beyond home control.',
          'Speech recognition run by the vendor, with no model for you to pick or tune.',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: 'Recommendation',
        content:
          '**Choose local if privacy, offline operation, or avoiding subscriptions matter; choose cloud if you want zero setup and the widest skills.** If unsure and you value privacy, start local with a mini PC.',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-en.svg',
        imageCaption: 'Local vs cloud voice assistant decision tree: privacy, no-subscription, or offline priority leads to local; zero setup and the widest skills leads to cloud; unsure but privacy-leaning users start local on a GPU-equipped mini PC.',
        items: [
          '**Privacy / offline / no fees:** local stack.',
          '**Zero setup / broadest skills:** Alexa or Google.',
          '**Unsure but privacy-leaning:** start local on a GPU-equipped mini PC — see [best mini PCs for Home Assistant + local AI](/smart-home/best-mini-pc-home-assistant-local-ai).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is local voice as good as cloud now?', a: 'For home control it can be, depending on your language, speech-to-text engine and hardware; local speech-to-text is the main limit for some languages. Cloud assistants still lead on out-of-box use and broad third-party skills.' },
          { q: 'Is a local voice assistant fully offline?', a: 'Yes, if speech-to-text, text-to-speech, the conversation agent and the devices are all local. A cloud speech service, a cloud LLM or a cloud-based device reintroduces an internet dependency, and remote access from outside the home needs connectivity.' },
          { q: 'What is the cost difference?', a: 'Local means buying hardware up front and needs no subscription. Cloud speakers have a low entry price; the paid AI tiers are Alexa+ ($19.99 a month without Prime in the US) and Google Home Premium ($10 or $20 a month). Which costs less depends on the hardware you already own and the plans you pay for anyway.' },
          { q: 'How much setup effort does local voice take?', a: 'More than a cloud assistant: you install Home Assistant, add Whisper and Piper, connect them over Wyoming, and optionally add a local LLM. It is a weekend project rather than a few taps, but it is well-documented.' },
          { q: 'What is a cloud voice assistant?', a: 'A cloud voice assistant is a voice assistant, such as Alexa, that processes your spoken request on the provider\'s servers. The speaker mainly listens for the wake word, then sends the audio over the internet for recognition and the answer.' },
          { q: 'Do smart speakers with AI assistants send my voice to the cloud?', a: 'Alexa sends requests to Amazon\'s cloud. Google speakers also rely on Google\'s servers. Siri processes requests on the device when it can and sends others to Apple. A Home Assistant setup with local speech engines keeps the audio at home.' },
          { q: 'Is a voice assistant useful during internet outages?', a: 'A cloud assistant loses most functions without internet. A fully local Home Assistant pipeline still controls local devices on your home network, but web questions, streaming and cloud-based devices stop working.' },
          { q: 'Which voice assistant processes commands locally without a subscription?', a: 'Home Assistant Assist with Speech-to-Phrase or Whisper and Piper runs on your own hardware and needs no subscription. You need a Home Assistant server plus a microphone device, for example Voice Preview Edition ($69 MSRP).' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Build a Fully Local Voice Assistant](/smart-home/local-voice-assistant-smart-home) — how to build the local stack',
          '[Why a Local Smart Home Beats the Cloud](/smart-home/why-local-smart-home-beats-cloud) — the broader local case',
          '[Local Whisper + Home Assistant](/smart-home/local-whisper-home-assistant) — local speech-to-text',
          '[Best Mini PCs for Home Assistant + Local AI](/smart-home/best-mini-pc-home-assistant-local-ai) — hardware for local voice',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Local vs Cloud Voice Assistants: Privacy, Cost & Capability (2026)',
      description: 'Local vs cloud voice assistants: privacy, cost, accuracy, skills, offline, and effort compared. When a local stack wins and when cloud still leads.',
      url: 'https://www.promptquorum.com/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Voice assistant' }, { '@type': 'Thing', name: 'Local AI' }, { '@type': 'Thing', name: 'Privacy' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-ar.webp',
    title: 'المساعدون الصوتيون المحليون مقابل السحابيون: الخصوصية والتكلفة والقدرة (⁨2026⁩)',
    seoTitle: 'مساعد صوتي محلي مقابل سحابي: الخصوصية والتكلفة ⁨2026⁩',
    intro:
      'يتفوق المساعدون الصوتيون المحليون في الخصوصية ولا يتطلبون اشتراكًا؛ بينما لا تزال المساعدات السحابية تتقدم في جاهزية الاستخدام واتساع المهارات. يقارن دليل القرار هذا بنية محلية (Home Assistant Assist + Whisper + نموذج لغوي محلي) بالمساعدات السحابية (Alexa وGoogle) في الخصوصية والتكلفة والدقة والمهارات والعمل دون إنترنت والجهد، ويوضح متى يفوز كل منهما.',
    metaDescription:
      'المحلي يفوز في الخصوصية والعمل دون إنترنت ودون اشتراك؛ والسحابي يتقدم في المهارات. مقارنة Alexa وGoogle مع Home Assistant Assist وWhisper.',
    twitterDescription:
      'مساعد صوتي محلي مقابل سحابي: المحلي يفوز في الخصوصية ولا يتطلب اشتراكًا، والسحابي يتقدم في الجاهزية والمهارات.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'الأشخاص الذين يختارون بين التحكم الصوتي المحلي والسحابي',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      'مساعد صوتي محلي مقابل سحابي',
      'مساعد صوتي خاص مقابل alexa',
      'home assistant صوت مقابل alexa',
      'مقارنة مساعد صوتي دون إنترنت',
      'استبدال alexa خصوصية',
    ],
    leadAnswerBlock:
      '**يفوز المساعد الصوتي المحلي في الخصوصية والعمل دون إنترنت وعدم الحاجة إلى اشتراك؛ بينما لا يزال المساعد السحابي مثل Alexa أو Google يفوز في جاهزية الاستخدام واتساع مهارات الطرف الثالث.** اختر المحلي للخصوصية والتحكم، والسحابي للراحة دون جهد.',
    quickAnswerTop: {
      ar: {
        question: 'هل أستخدم مساعدًا صوتيًا محليًا أم سحابيًا؟',
        answer:
          'استخدم مساعدًا صوتيًا محليًا (Home Assistant Assist + Whisper + Piper + نموذج لغوي محلي) إذا أردت الخصوصية وعدم الاشتراكات والعمل دون إنترنت. استخدم مساعدًا سحابيًا كـ Alexa أو Google إذا أردت أسهل إعداد وأوسع مهارات طرف ثالث، وقبل أن تُعالَج بيانات صوتك في السحابة.',
        bullets: [
          'محلي: خاص، بدون رسوم، يعمل دون إنترنت، إعداد أكثر',
          'سحابي: الأسهل، المهارات الأوسع، أنيق، لكن يُعالَج سحابيًا',
          'الدقة المحلية تعتمد على نموذج Whisper والأجهزة',
          'السحابة تتقدم في مهارات طرف ثالث واسعة وإعداد صفري',
          'اختر بناءً على الخصوصية/التحكم مقابل الراحة',
        ],
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'المنهجان', anchor: 'two-approaches' },
      { label: 'ما هو المساعد الصوتي السحابي وأين يذهب صوتك', anchor: 'voice-data' },
      { label: 'المقارنة', anchor: 'comparison' },
      { label: 'حجة المحلي', anchor: 'case-local' },
      { label: 'أين لا تزال السحابة تفوز', anchor: 'cloud-wins' },
      { label: 'التوصية', anchor: 'recommendation' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'يتفوق المساعدون الصوتيون المحليون في الخصوصية والعمل دون إنترنت وعدم الحاجة إلى اشتراك؛ بينما تتفوق المساعدات السحابية في جاهزية الاستخدام واتساع مهارات الطرف الثالث.' },
      { type: 'plain-terms', content: 'مساعد صوتي سحابي كـ Alexa سهل وغني بالميزات لكنه يرسل صوتك إلى خادم شركة. يعمل المساعد الصوتي المحلي على أجهزتك الخاصة، لذا هو خاص ويعمل دون إنترنت، لكنك تُعدَّه بنفسك وتوجد به مهارات أقل من طرف ثالث.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'محلي (Assist + Whisper + Piper + نموذج لغوي محلي): خاص، دون اشتراك، دون إنترنت، إعداد أكثر',
          'سحابي (Alexa، Google): الأسهل، مهارات طرف ثالث أوسع، أنيق، يُعالَج سحابيًا',
          'الدقة المحلية تعتمد على حجم نموذج Whisper والميكروفون',
          'السحابة تتقدم في الإعداد الصفري والمهارات الواسعة؛ والمحلي يتقدم في الخصوصية وعدم الحاجة إلى اشتراك',
          'جهاز كمبيوتر مصغر مزود بـ GPU يُقلِّص فجوة الكمون للمحلي',
          'اختر المحلي للخصوصية والتحكم، السحابي للراحة',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: 'المنهجان',
        content:
          '**يُشغِّل المساعد المحلي تحويل الكلام والفهم والردود على أجهزتك؛ بينما يُشغِّلها المساعد السحابي على خادم مورِّد.** هذا الفرق الواحد يُحرِّك كل المقايضات.',
        items: [
          '**محلي:** Home Assistant Assist + Whisper (STT) + Piper (TTS) + نموذج لغوي محلي اختياري — راجع [بناء مساعد صوتي محلي كامل](/ar/smart-home/local-voice-assistant-smart-home).',
          '**سحابي:** Alexa أو Google يعالجان صوتك على خوادمهما.',
          'يعكس الاختيار قرار المحلي مقابل السحابي الأوسع — راجع [لماذا المحلي يتفوق على السحابة](/ar/smart-home/why-local-smart-home-beats-cloud).',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: 'ما هو المساعد الصوتي السحابي وأين يذهب صوتك',
        content:
          '**يتعرف المساعد الصوتي السحابي على طلبك ويجيب عنه على خوادم المزوّد، لا في مكبر الصوت.** يستمع المكبر محليًا إلى كلمة التنشيط، وما تقوله بعدها يُرسل إلى المزوّد.',
        items: [
          '**Alexa:** منذ 28 مارس 2025 أُلغي خيار "Do Not Send Voice Recordings" في طرازات Echo القليلة التي كانت توفره، ويذهب الصوت إلى سحابة Amazon ([TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)). أما إعداد "Don\'t save recordings" فيحذف التسجيلات بعد معالجتها ولا يبقيها في المنزل ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)).',
          '**Google:** يحل Gemini for Home محل مساعد Google على مكبرات الصوت والشاشات، وهو في مرحلة الوصول المبكر؛ ولا يمكن للمنزل الذي ينتقل إليه العودة ([مساعدة Google](https://support.google.com/googlehome/answer/16618650)).',
          '**Siri:** تُعالَج الطلبات على الجهاز متى أمكن، ويُرسل بعضها إلى Apple، ولا تحتفظ Apple بالصوت إلا بموافقتك ([Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)).',
          '**Home Assistant:** مع تحويل الكلام إلى نص والنص إلى كلام محليًا يبقى الصوت على عتادك؛ أما خدمة Home Assistant Link الاختيارية فترسل الكلام إلى السحابة ([Home Assistant](https://www.home-assistant.io/voice-pe/)).',
          '**لتقليل الانكشاف:** استخدم مفتاح كتم الميكروفون، وراجع التسجيلات المحفوظة في تطبيق الشركة، وتحقق من المحركات التي يستخدمها مسار Home Assistant لديك.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'المقارنة',
        content:
          '**المحلي يفوز في الخصوصية وعدم الاشتراك والعمل دون إنترنت؛ والسحابي يفوز في المهارات والجهد.** استخدم الجدول لمطابقة أولويتك.',
        image: '/images/local-vs-cloud-voice-assistant-comparison-ar.svg',
        imageCaption: 'مقارنة المساعد الصوتي المحلي والسحابي في الخصوصية والاشتراك والدقة والمهارات والعمل دون إنترنت والجهد: يفوز المحلي في 3 معايير والسحابي في 3.',
        columns: ['المعيار', 'محلي (Assist + Whisper + نموذج لغوي)', 'سحابي (Alexa / Google)'],
        rows: [
          { 'المعيار': 'الخصوصية', 'محلي (Assist + Whisper + نموذج لغوي)': 'على الجهاز، خاص', 'سحابي (Alexa / Google)': 'الصوت يُعالَج في السحابة' },
          { 'المعيار': 'الاشتراك', 'محلي (Assist + Whisper + نموذج لغوي)': 'غير مطلوب', 'سحابي (Alexa / Google)': 'أساسيات مجانية؛ خطط مدفوعة' },
          { 'المعيار': 'الدقة', 'محلي (Assist + Whisper + نموذج لغوي)': 'تعتمد على النموذج/الأجهزة', 'سحابي (Alexa / Google)': 'أنيق ومتسق' },
          { 'المعيار': 'المهارات', 'محلي (Assist + Whisper + نموذج لغوي)': 'تركيز على التحكم في المنزل', 'سحابي (Alexa / Google)': 'مهارات طرف ثالث واسعة' },
          { 'المعيار': 'دون إنترنت', 'محلي (Assist + Whisper + نموذج لغوي)': 'يعمل دون إنترنت', 'سحابي (Alexa / Google)': 'يحتاج إنترنت' },
          { 'المعيار': 'الجهد', 'محلي (Assist + Whisper + نموذج لغوي)': 'إعداد أعلى', 'سحابي (Alexa / Google)': 'plug-and-play' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: 'حجة الخصوصية والتكلفة للمحلي',
        content:
          '**يحتفظ الصوت المحلي بالتسجيلات على أجهزتك ويتجنب الاشتراكات، وهذا أقوى سبب لاختياره.** كما يعمل أثناء انقطاع الإنترنت.',
        items: [
          'لا تسجيلات صوتية تُرسَل إلى مورِّد — راجع [مخاطر خصوصية المنزل الذكي](/ar/smart-home/smart-home-privacy-risks).',
          'العتاد المحلي: السعر المقترح لمكبر الصوت [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) هو ‎$69، ويحتاج أيضًا إلى خادم Home Assistant؛ ولا يتطلب اشتراكًا.',
          'الخطط السحابية: تكلف [Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence) في الولايات المتحدة ‎$19.99 شهريًا دون Prime وهي مشمولة مع Prime؛ وتكلف [Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) هناك ‎$10 (Standard) أو ‎$20 (Advanced) شهريًا.',
          'العتاد الصغير: يذكر Home Assistant أن [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) يستجيب في أقل من ثانية على Raspberry Pi 4 لكنه لا يعرف سوى أوامر محددة، بينما يستغرق Whisper نحو 8 ثوانٍ عليه وأقل من ثانية على Intel NUC.',
          'أضف نموذجًا لغويًا محليًا لفهم اللغة الطبيعية — راجع [تشغيل منزلك الذكي بنموذج لغوي محلي](/ar/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: 'أين لا تزال السحابة تفوز',
        content:
          '**لا تزال المساعدات السحابية تفوز في الإعداد بدون جهد والدقة المتسقة ووسع مهارات الطرف الثالث.** إذا أردت التسوق وتكاملات التطبيقات الواسعة وبدون إعداد، تتقدم السحابة.',
        items: [
          'إعداد فوري بدون أجهزة تُدارها.',
          'منظومات مهارات طرف ثالث واسعة تتجاوز التحكم في المنزل.',
          'تتولى الشركة المزوّدة التعرف على الكلام، فلا تحتاج إلى اختيار نموذج أو ضبطه.',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: 'التوصية',
        content:
          '**اختر المحلي إذا كانت الخصوصية أو العمل دون إنترنت أو تجنب الاشتراكات مهمة؛ واختر السحابي إذا أردت إعدادًا صفريًا وأوسع المهارات.** إذا لم تكن متأكدًا وتقدّر الخصوصية، فابدأ محليًا بجهاز كمبيوتر مصغر.',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-ar.svg',
        imageCaption: 'شجرة قرار المساعد الصوتي المحلي مقابل السحابي: الخصوصية/دون اشتراك/دون إنترنت تؤدي إلى المحلي، وإعداد صفري وأوسع المهارات يؤدي إلى السحابي، وغير المتأكدين المائلين للخصوصية يبدؤون محليًا بجهاز كمبيوتر مصغر مزود بـ GPU.',
        items: [
          '**خصوصية / دون إنترنت / بدون رسوم:** البنية المحلية.',
          '**إعداد صفري / المهارات الأوسع:** Alexa أو Google.',
          '**غير متأكد لكن تميل للخصوصية:** ابدأ محليًا على جهاز كمبيوتر مصغر مزود بـ GPU — راجع [أفضل أجهزة الكمبيوتر المصغرة لـ Home Assistant + الذكاء الاصطناعي المحلي](/ar/smart-home/best-mini-pc-home-assistant-local-ai).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل الصوت المحلي جيد مثل السحابي الآن؟', a: 'للتحكم في المنزل يمكن أن يكون كذلك، بحسب اللغة ومحرك تحويل الكلام إلى نص والعتاد؛ ففي بعض اللغات يكون التعرف المحلي هو القيد الرئيسي. ولا تزال السحابة تتقدم في الاستخدام الفوري ومهارات الطرف الثالث.' },
          { q: 'هل المساعد الصوتي المحلي يعمل بالكامل دون إنترنت؟', a: 'نعم، إذا كان تحويل الكلام إلى نص والنص إلى كلام ووكيل المحادثة والأجهزة كلها محلية. خدمة صوت سحابية أو نموذج لغوي سحابي أو جهاز يعتمد على السحابة يعيد الحاجة إلى الإنترنت، والوصول عن بُعد يحتاج اتصالًا.' },
          { q: 'ما الفرق في التكلفة؟', a: 'في المحلي تشتري العتاد مقدمًا دون اشتراك. ولمكبرات الصوت السحابية سعر دخول منخفض؛ أما مستويات الذكاء الاصطناعي المدفوعة فهي Alexa+ (‏‎$19.99 شهريًا دون Prime في الولايات المتحدة) وGoogle Home Premium (‏‎$10 أو ‎$20 شهريًا). وأيهما أرخص يتوقف على العتاد الذي تملكه والخطط التي تدفعها أصلًا.' },
          { q: 'ما جهد الإعداد للصوت المحلي؟', a: 'أكثر من المساعد السحابي: تُثبِّت Home Assistant وتُضيف Whisper وPiper وتربطهما عبر Wyoming وتضيف اختياريًا نموذجًا لغويًا محليًا. مشروع عطلة نهاية أسبوع لا بضع نقرات، لكنه موثَّق جيدًا.' },
          { q: 'ما هو المساعد الصوتي السحابي؟', a: 'هو مساعد صوتي مثل Alexa يعالج طلبك المنطوق على خوادم المزوّد. يستمع المكبر أساسًا إلى كلمة التنشيط، ثم يرسل الصوت عبر الإنترنت للتعرف عليه والرد.' },
          { q: 'هل ترسل مكبرات الصوت الذكية صوتي إلى السحابة؟', a: 'ترسل Alexa الطلبات إلى سحابة Amazon، وتعتمد مكبرات Google على خوادم Google أيضًا. ويعالج Siri الطلبات على الجهاز متى أمكن ويرسل غيرها إلى Apple. أما Home Assistant بمحركات صوت محلية فيبقي الصوت في المنزل.' },
          { q: 'هل يفيد المساعد الصوتي عند انقطاع الإنترنت؟', a: 'يفقد المساعد السحابي معظم وظائفه دون إنترنت. أما مسار Home Assistant المحلي بالكامل فيظل يتحكم في الأجهزة المحلية على شبكة منزلك، لكن أسئلة الويب والبث والأجهزة السحابية تتوقف.' },
          { q: 'ما المساعد الصوتي الذي يعالج الأوامر محليًا دون اشتراك؟', a: 'يعمل Home Assistant Assist مع Speech-to-Phrase أو Whisper وPiper على عتادك ودون اشتراك. تحتاج إلى خادم Home Assistant وجهاز بميكروفون، مثل Voice Preview Edition (السعر المقترح ‎$69).' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[بناء مساعد صوتي محلي كامل](/ar/smart-home/local-voice-assistant-smart-home) — كيفية بناء البنية المحلية',
          '[لماذا المنزل الذكي المحلي يتفوق على السحابة](/ar/smart-home/why-local-smart-home-beats-cloud) — الحجة المحلية الأوسع',
          '[Whisper المحلي + Home Assistant](/ar/smart-home/local-whisper-home-assistant) — تحويل الكلام إلى نص محليًا',
          '[أفضل أجهزة الكمبيوتر المصغرة لـ Home Assistant + الذكاء الاصطناعي المحلي](/ar/smart-home/best-mini-pc-home-assistant-local-ai) — أجهزة الصوت المحلي',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'المساعدون الصوتيون المحليون مقابل السحابيون: الخصوصية والتكلفة والقدرة (2026)',
      description: 'المحلي يفوز في الخصوصية والعمل دون إنترنت ودون اشتراك؛ والسحابي يتقدم في المهارات. مقارنة Alexa وGoogle مع Home Assistant Assist وWhisper.',
      url: 'https://www.promptquorum.com/ar/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'مساعد صوتي' }, { '@type': 'Thing', name: 'ذكاء اصطناعي محلي' }, { '@type': 'Thing', name: 'الخصوصية' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-de.webp',
    title: 'Lokale vs Cloud-Sprachassistenten: Datenschutz, Kosten & Fähigkeit (2026)',
    seoTitle: 'Lokaler vs Cloud-Sprachassistent: Datenschutz 2026',
    intro:
      'Lokale Sprachassistenten gewinnen beim Datenschutz und brauchen kein Abo; Cloud-Assistenten führen weiterhin bei der Politur ab Werk und bei der Breite der Skills. Dieser Entscheidungs-Leitfaden vergleicht einen lokalen Stack (Home Assistant Assist + Whisper + ein lokales LLM) mit Cloud-Assistenten (Alexa, Google) bei Datenschutz, Kosten, Genauigkeit, Skills, Offline-Betrieb und Aufwand und sagt, wann welcher gewinnt.',
    metaDescription:
      'Lokale vs Cloud-Sprachassistenten 2026: Datenschutz, Kosten, Genauigkeit, Skills und Offline verglichen. Wann der lokale Stack gewinnt — wann die Cloud führt.',
    twitterDescription:
      'Lokale vs. Cloud-Sprachassistenten: Lokal gewinnt beim Datenschutz und braucht kein Abo, die Cloud führt bei Politur und Skills.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Menschen, die zwischen lokaler und Cloud-Sprachsteuerung entscheiden',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      'lokaler vs cloud sprachassistent',
      'privater sprachassistent vs alexa',
      'home assistant sprache vs alexa',
      'offline sprachassistent vergleich',
      'alexa ersetzen datenschutz',
    ],
    leadAnswerBlock:
      '**Ein lokaler Sprachassistent gewinnt bei Datenschutz, Offline-Betrieb und Abo-Freiheit; ein Cloud-Assistent wie Alexa oder Google gewinnt weiterhin bei der Politur ab Werk und der Breite an Drittanbieter-Skills.** Wählen Sie lokal für Datenschutz und Kontrolle, die Cloud für Komfort ohne Aufwand.',
    quickAnswerTop: {
      de: {
        question: 'Soll ich einen lokalen oder Cloud-Sprachassistenten nutzen?',
        answer:
          'Nutzen Sie einen lokalen Sprachassistenten (Home Assistant Assist + Whisper + Piper + ein lokales LLM), wenn Sie Datenschutz, keine Abonnements und Offline-Betrieb wollen. Nutzen Sie einen Cloud-Assistenten wie Alexa oder Google, wenn Sie die einfachste Einrichtung und die breitesten Drittanbieter-Skills wollen, und akzeptieren Sie, dass Ihre Sprachdaten in der Cloud verarbeitet werden.',
        bullets: [
          'Lokal: privat, keine Gebühren, funktioniert offline, mehr Einrichtung',
          'Cloud: am einfachsten, breiteste Skills, poliert, aber cloud-verarbeitet',
          'Lokale Genauigkeit hängt von Ihrem Whisper-Modell und der Hardware ab',
          'Cloud führt bei breiten Drittanbieter-Skills und null Einrichtung',
          'Wählen Sie nach Datenschutz/Kontrolle vs Komfort',
        ],
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Die zwei Ansätze', anchor: 'two-approaches' },
      { label: 'Was ein Cloud-Sprachassistent ist und wohin Ihre Stimme geht', anchor: 'voice-data' },
      { label: 'Der Vergleich', anchor: 'comparison' },
      { label: 'Das Argument für lokal', anchor: 'case-local' },
      { label: 'Wo die Cloud noch gewinnt', anchor: 'cloud-wins' },
      { label: 'Empfehlung', anchor: 'recommendation' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Lokale Sprachassistenten gewinnen bei Datenschutz, Offline-Betrieb und Abo-Freiheit; Cloud-Assistenten gewinnen bei der Politur ab Werk und der Breite an Drittanbieter-Skills.' },
      { type: 'plain-terms', content: 'Ein Cloud-Sprachassistent wie Alexa ist einfach und funktionsreich, sendet Ihre Stimme aber an einen Firmen-Server. Ein lokaler Sprachassistent läuft auf Ihrer eigenen Hardware, ist also privat und funktioniert offline, doch Sie richten ihn selbst ein und er hat weniger Drittanbieter-„Skills".' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Lokal (Assist + Whisper + Piper + ein lokales LLM): privat, kein Abo, offline, mehr Einrichtung',
          'Cloud (Alexa, Google): am einfachsten, breiteste Drittanbieter-Skills, poliert, cloud-verarbeitet',
          'Lokale Genauigkeit hängt von Ihrer Whisper-Modellgröße und dem Mikrofon ab',
          'Die Cloud führt bei null Einrichtung und breiten Skills; lokal führt beim Datenschutz und braucht kein Abo',
          'Ein Mini-PC mit GPU verringert die Latenzlücke für lokal',
          'Wählen Sie lokal für Datenschutz und Kontrolle, Cloud für Komfort',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: 'Die zwei Ansätze',
        content:
          '**Ein lokaler Assistent führt Sprache, Verständnis und Antworten auf Ihrer Hardware aus; ein Cloud-Assistent auf einem Hersteller-Server.** Dieser eine Unterschied treibt die Kompromisse.',
        items: [
          '**Lokal:** Home Assistant Assist + Whisper (STT) + Piper (TTS) + ein optionales lokales LLM – siehe [einen vollständig lokalen Sprachassistenten bauen](/de/smart-home/local-voice-assistant-smart-home).',
          '**Cloud:** Alexa oder Google verarbeiten Ihre Stimme auf ihren Servern.',
          'Die Wahl spiegelt die größere Lokal-vs-Cloud-Entscheidung – siehe [warum lokal die Cloud schlägt](/de/smart-home/why-local-smart-home-beats-cloud).',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: 'Was ein Cloud-Sprachassistent ist und wohin Ihre Stimme geht',
        content:
          '**Ein Cloud-Sprachassistent erkennt und beantwortet Ihre Anfrage auf den Servern des Anbieters, nicht im Lautsprecher.** Der Lautsprecher lauscht lokal auf das Aktivierungswort; was Sie danach sagen, geht an den Anbieter.',
        items: [
          '**Alexa:** Seit dem 28. März 2025 ist die Option „Do Not Send Voice Recordings“ bei den wenigen Echo-Modellen, die sie hatten, entfallen; die Audiodaten gehen in Amazons Cloud ([TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)). Die Einstellung „Don\'t save recordings“ löscht Aufnahmen nach der Verarbeitung, hält sie aber nicht im Haus ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)).',
          '**Google:** Gemini for Home löst den Google Assistant auf Lautsprechern und Displays ab, derzeit im Early Access; ein umgestelltes Zuhause kann nicht zurückwechseln ([Google-Hilfe](https://support.google.com/googlehome/answer/16618650)).',
          '**Siri:** Anfragen werden nach Möglichkeit auf dem Gerät verarbeitet, manche gehen an Apple; Audio speichert Apple nur mit Ihrer Zustimmung ([Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)).',
          '**Home Assistant:** Mit lokaler Sprache-zu-Text und Text-zu-Sprache bleibt das Audio auf Ihrer Hardware; der optionale Dienst Home Assistant Link schickt Sprache in die Cloud ([Home Assistant](https://www.home-assistant.io/voice-pe/)).',
          '**Weniger preisgeben:** Nutzen Sie den Mikrofon-Stummschalter, prüfen Sie gespeicherte Aufnahmen in der Hersteller-App und kontrollieren Sie, welche Engines Ihre Home-Assistant-Pipeline nutzt.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Der Vergleich',
        content:
          '**Lokal gewinnt bei Datenschutz, Abo-Freiheit und Offline; die Cloud gewinnt bei Skills und Aufwand.** Ordnen Sie mit der Tabelle Ihre Priorität zu.',
        image: '/images/local-vs-cloud-voice-assistant-comparison-de.svg',
        imageCaption: 'Vergleich lokaler und Cloud-Sprachassistenten bei Datenschutz, Abo, Genauigkeit, Skills, Offline und Aufwand: lokal gewinnt 3 Kriterien, die Cloud 3.',
        columns: ['Kriterium', 'Lokal (Assist + Whisper + LLM)', 'Cloud (Alexa / Google)'],
        rows: [
          { 'Kriterium': 'Datenschutz', 'Lokal (Assist + Whisper + LLM)': 'Auf dem Gerät, privat', 'Cloud (Alexa / Google)': 'Stimme in der Cloud verarbeitet' },
          { 'Kriterium': 'Abo', 'Lokal (Assist + Whisper + LLM)': 'Keines nötig', 'Cloud (Alexa / Google)': 'Basis gratis; KI-Abos extra' },
          { 'Kriterium': 'Genauigkeit', 'Lokal (Assist + Whisper + LLM)': 'Hängt von Modell/Hardware ab', 'Cloud (Alexa / Google)': 'Poliert, konsistent' },
          { 'Kriterium': 'Skills', 'Lokal (Assist + Whisper + LLM)': 'Fokus auf Heimsteuerung', 'Cloud (Alexa / Google)': 'Breite Drittanbieter-Skills' },
          { 'Kriterium': 'Offline', 'Lokal (Assist + Whisper + LLM)': 'Funktioniert offline', 'Cloud (Alexa / Google)': 'Braucht Internet' },
          { 'Kriterium': 'Aufwand', 'Lokal (Assist + Whisper + LLM)': 'Höhere Einrichtung', 'Cloud (Alexa / Google)': 'Plug-and-Play' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: 'Das Datenschutz- und Kostenargument für lokal',
        content:
          '**Lokale Sprache hält Aufnahmen auf Ihrer Hardware und vermeidet Abonnements, was der stärkste Grund ist, sie zu wählen.** Sie funktioniert auch bei Internetausfällen.',
        items: [
          'Keine Sprachaufnahmen an einen Hersteller gesendet – siehe [Smart-Home-Datenschutzrisiken](/de/smart-home/smart-home-privacy-risks).',
          'Lokale Hardware: Der Lautsprecher [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) kostet laut Hersteller-UVP 59 € und braucht zusätzlich einen Home-Assistant-Server; ein Abo ist nicht nötig.',
          'Cloud-Tarife: [Alexa+](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch) kostet in Deutschland nach der Early-Access-Phase ohne Prime 22,99 € pro Monat; [Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) kostet in den USA 10 $ (Standard) oder 20 $ (Advanced) pro Monat.',
          'Kleine Hardware: Laut Home Assistant antwortet [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) auf einem Raspberry Pi 4 in unter einer Sekunde, kennt aber nur feste Befehle; Whisper braucht dort rund 8 Sekunden und auf einem Intel NUC unter eine Sekunde.',
          'Fügen Sie ein lokales LLM für natürlichsprachliches Verstehen hinzu – siehe [Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: 'Wo die Cloud noch gewinnt',
        content:
          '**Cloud-Assistenten gewinnen weiterhin bei aufwandsloser Einrichtung, konsistenter Genauigkeit und der Breite an Drittanbieter-Skills.** Wenn Sie Shopping, breite App-Integrationen und keine Konfiguration wollen, führt die Cloud.',
        items: [
          'Out-of-Box-Einrichtung ohne zu verwaltende Hardware.',
          'Breite Drittanbieter-Skill-Ökosysteme über die Heimsteuerung hinaus.',
          'Spracherkennung durch den Hersteller, ohne dass Sie ein Modell wählen oder abstimmen.',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: 'Empfehlung',
        content:
          '**Wählen Sie lokal, wenn Datenschutz, Offline-Betrieb oder Abo-Freiheit zählen; wählen Sie die Cloud, wenn Sie null Einrichtung und die breitesten Skills wollen.** Wenn Sie unsicher sind und Datenschutz schätzen, starten Sie lokal mit einem Mini-PC.',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-de.svg',
        imageCaption: 'Entscheidungsbaum lokal vs Cloud-Sprachassistent: Datenschutz/Abo-Freiheit/Offline führt zu lokal, null Einrichtung und breiteste Skills führt zu Cloud, Unentschlossene mit Datenschutzneigung starten lokal auf einem Mini-PC mit GPU.',
        items: [
          '**Datenschutz / offline / keine Gebühren:** lokaler Stack.',
          '**Null Einrichtung / breiteste Skills:** Alexa oder Google.',
          '**Unsicher, aber datenschutzorientiert:** lokal auf einem Mini-PC mit GPU starten – siehe [beste Mini-PCs für Home Assistant + lokale KI](/de/smart-home/best-mini-pc-home-assistant-local-ai).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Ist lokale Sprache inzwischen so gut wie Cloud?', a: 'Für die Heimsteuerung kann sie das sein, abhängig von Sprache, Spracherkennungs-Engine und Hardware; bei manchen Sprachen ist die lokale Spracherkennung die Hauptgrenze. Cloud-Assistenten führen weiterhin beim Betrieb ab Werk und bei breiten Drittanbieter-Skills.' },
          { q: 'Ist ein lokaler Sprachassistent vollständig offline?', a: 'Ja, wenn Sprache-zu-Text, Text-zu-Sprache, der Konversationsagent und die Geräte alle lokal sind. Ein Cloud-Sprachdienst, ein Cloud-LLM oder ein cloudbasiertes Gerät bringt die Internetabhängigkeit zurück, und der Fernzugriff von außen braucht eine Verbindung.' },
          { q: 'Was ist der Kostenunterschied?', a: 'Lokal kaufen Sie Hardware im Voraus und brauchen kein Abo. Cloud-Lautsprecher haben einen niedrigen Einstiegspreis; die bezahlten KI-Stufen sind Alexa+ (22,99 € pro Monat ohne Prime in Deutschland nach dem Early Access) und Google Home Premium (10 $ oder 20 $ pro Monat in den USA). Was günstiger ist, hängt von vorhandener Hardware und ohnehin bezahlten Abos ab.' },
          { q: 'Wie viel Einrichtungsaufwand braucht lokale Sprache?', a: 'Mehr als ein Cloud-Assistent: Sie installieren Home Assistant, fügen Whisper und Piper hinzu, verbinden sie über Wyoming und fügen optional ein lokales LLM hinzu. Es ist eher ein Wochenend-Projekt als ein paar Taps, aber gut dokumentiert.' },
          { q: 'Was ist ein Cloud-Sprachassistent?', a: 'Ein Cloud-Sprachassistent, etwa Alexa, verarbeitet Ihre gesprochene Anfrage auf den Servern des Anbieters. Der Lautsprecher lauscht vor allem auf das Aktivierungswort und schickt das Audio dann übers Internet zur Erkennung und Beantwortung.' },
          { q: 'Senden Smart-Lautsprecher mit KI-Assistenten meine Stimme in die Cloud?', a: 'Alexa schickt Anfragen in Amazons Cloud. Auch Google-Lautsprecher nutzen Googles Server. Siri verarbeitet Anfragen nach Möglichkeit auf dem Gerät und schickt andere an Apple. Ein Home-Assistant-Aufbau mit lokalen Sprach-Engines behält das Audio im Haus.' },
          { q: 'Nützt ein Sprachassistent bei einem Internetausfall?', a: 'Ein Cloud-Assistent verliert ohne Internet die meisten Funktionen. Eine vollständig lokale Home-Assistant-Pipeline steuert weiterhin lokale Geräte im Heimnetz, Web-Fragen, Streaming und cloudbasierte Geräte fallen aber aus.' },
          { q: 'Welcher Sprachassistent verarbeitet Befehle lokal und ohne Abo?', a: 'Home Assistant Assist mit Speech-to-Phrase oder Whisper und Piper läuft auf Ihrer eigenen Hardware und braucht kein Abo. Nötig sind ein Home-Assistant-Server und ein Mikrofongerät, etwa die Voice Preview Edition (59 € UVP).' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Einen vollständig lokalen Sprachassistenten bauen](/de/smart-home/local-voice-assistant-smart-home) – wie man den lokalen Stack baut',
          '[Warum ein lokales Smart Home die Cloud schlägt](/de/smart-home/why-local-smart-home-beats-cloud) – das breitere lokale Argument',
          '[Lokales Whisper + Home Assistant](/de/smart-home/local-whisper-home-assistant) – lokales Sprache-zu-Text',
          '[Beste Mini-PCs für Home Assistant + lokale KI](/de/smart-home/best-mini-pc-home-assistant-local-ai) – Hardware für lokale Sprache',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Lokale vs Cloud-Sprachassistenten: Datenschutz, Kosten & Fähigkeit (2026)',
      description: 'Lokale vs Cloud-Sprachassistenten 2026: Datenschutz, Kosten, Genauigkeit, Skills und Offline verglichen. Wann der lokale Stack gewinnt — wann die Cloud führt.',
      url: 'https://www.promptquorum.com/de/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Sprachassistent' }, { '@type': 'Thing', name: 'Lokale KI' }, { '@type': 'Thing', name: 'Datenschutz' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-es.webp',
    title: 'Asistentes de Voz Local vs Nube: Privacidad, Coste y Capacidad (2026)',
    seoTitle: 'Asistente de Voz Local vs Nube: Guía de Privacidad 2026',
    intro:
      'Los asistentes de voz locales ganan en privacidad y no requieren suscripción; los de la nube siguen liderando en acabado de fábrica y amplitud de skills. Esta guía de decisión compara un stack local (Home Assistant Assist + Whisper + un LLM local) con los asistentes en la nube (Alexa, Google) en privacidad, coste, precisión, skills, funcionamiento sin conexión y esfuerzo, y dice cuándo gana cada uno.',
    metaDescription:
      'Asistentes de voz local vs nube 2026: privacidad, coste, precisión, skills y offline comparados. Cuándo gana el stack local y cuándo sigue liderando la nube.',
    twitterDescription:
      'Asistentes de voz local vs. nube: el local gana en privacidad y no exige suscripción; la nube lidera en acabado y skills.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Personas que deciden entre control de voz local y en la nube',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      'asistente de voz local vs nube',
      'asistente de voz privado vs alexa',
      'home assistant voz vs alexa',
      'comparación asistente de voz offline',
      'reemplazar alexa privacidad',
    ],
    leadAnswerBlock:
      '**Un asistente de voz local gana en privacidad, funcionamiento sin conexión y ausencia de suscripción; un asistente en la nube como Alexa o Google sigue ganando en acabado de fábrica y en amplitud de skills de terceros.** Elige local por privacidad y control, la nube por comodidad sin esfuerzo.',
    quickAnswerTop: {
      es: {
        question: '¿Debería usar un asistente de voz local o en la nube?',
        answer:
          'Usa un asistente de voz local (Home Assistant Assist + Whisper + Piper + un LLM local) si quieres privacidad, sin suscripciones y operación sin conexión. Usa un asistente en la nube como Alexa o Google si quieres la configuración más fácil y las skills de terceros más amplias, y aceptas que tus datos de voz se procesan en la nube.',
        bullets: [
          'Local: privado, sin cuotas, funciona sin conexión, más configuración',
          'Nube: la más fácil, skills más amplias, pulida, pero procesada en la nube',
          'La precisión local depende de tu modelo Whisper y hardware',
          'La nube lidera en skills de terceros amplias y cero configuración',
          'Elige por privacidad/control vs comodidad',
        ],
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Los dos enfoques', anchor: 'two-approaches' },
      { label: 'Qué es un asistente de voz en la nube y adónde va tu voz', anchor: 'voice-data' },
      { label: 'La comparación', anchor: 'comparison' },
      { label: 'El argumento para local', anchor: 'case-local' },
      { label: 'Dónde sigue ganando la nube', anchor: 'cloud-wins' },
      { label: 'Recomendación', anchor: 'recommendation' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Los asistentes de voz locales ganan en privacidad, funcionamiento sin conexión y ausencia de suscripción; los de la nube ganan en acabado de fábrica y amplitud de skills de terceros.' },
      { type: 'plain-terms', content: 'Un asistente de voz en la nube como Alexa es fácil y rico en funciones pero envía tu voz a un servidor de empresa. Un asistente de voz local corre en tu propio hardware, así que es privado y funciona sin conexión, pero lo configuras tú y tiene menos "skills" de terceros.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Local (Assist + Whisper + Piper + un LLM local): privado, sin suscripción, sin conexión, más configuración',
          'Nube (Alexa, Google): la más fácil, skills de terceros más amplias, pulida, procesada en la nube',
          'La precisión local depende del tamaño de tu modelo Whisper y el micrófono',
          'La nube lidera en cero configuración y skills amplias; lo local lidera en privacidad y no exige suscripción',
          'Un mini PC con GPU reduce la brecha de latencia para local',
          'Elige local por privacidad y control, la nube por comodidad',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: 'Los dos enfoques',
        content:
          '**Un asistente local ejecuta voz, comprensión y respuestas en tu hardware; uno en la nube las ejecuta en un servidor del fabricante.** Esa única diferencia impulsa los compromisos.',
        items: [
          '**Local:** Home Assistant Assist + Whisper (STT) + Piper (TTS) + un LLM local opcional — consulta [montar un asistente de voz totalmente local](/es/smart-home/local-voice-assistant-smart-home).',
          '**Nube:** Alexa o Google procesan tu voz en sus servidores.',
          'La elección refleja la decisión más amplia local-vs-nube — consulta [por qué local supera a la nube](/es/smart-home/why-local-smart-home-beats-cloud).',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: 'Qué es un asistente de voz en la nube y adónde va tu voz',
        content:
          '**Un asistente de voz en la nube reconoce y responde tu petición en los servidores del proveedor, no en el altavoz.** El altavoz escucha en local la palabra de activación; lo que dices después viaja al proveedor.',
        items: [
          '**Alexa:** desde el 28 de marzo de 2025 ya no existe la opción "Do Not Send Voice Recordings" en los pocos modelos Echo que la tenían; el audio va a la nube de Amazon ([TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)). El ajuste "Don\'t save recordings" borra las grabaciones tras procesarlas, no las mantiene en casa ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)).',
          '**Google:** Gemini for Home está sustituyendo al Asistente de Google en altavoces y pantallas, en acceso anticipado; un hogar que cambia no puede volver atrás ([Ayuda de Google](https://support.google.com/googlehome/answer/16618650)).',
          '**Siri:** las peticiones se procesan en el dispositivo siempre que es posible, algunas van a Apple, y Apple no guarda audio salvo que lo autorices ([Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)).',
          '**Home Assistant:** con voz a texto y texto a voz locales, el audio se queda en tu hardware; el servicio opcional Home Assistant Link envía la voz a la nube ([Home Assistant](https://www.home-assistant.io/voice-pe/)).',
          '**Para exponer menos:** usa el interruptor de silencio del micrófono, revisa las grabaciones guardadas en la app del fabricante y comprueba qué motores usa tu pipeline de Home Assistant.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'La comparación',
        content:
          '**Lo local gana en privacidad, uso sin suscripción y sin conexión; la nube gana en skills y esfuerzo.** Usa la tabla para situar tu prioridad.',
        image: '/images/local-vs-cloud-voice-assistant-comparison-es.svg',
        imageCaption: 'Comparación de asistente de voz local vs. nube en privacidad, suscripción, precisión, skills, sin conexión y esfuerzo: local gana 3 criterios y la nube 3.',
        columns: ['Criterio', 'Local (Assist + Whisper + LLM)', 'Nube (Alexa / Google)'],
        rows: [
          { 'Criterio': 'Privacidad', 'Local (Assist + Whisper + LLM)': 'En el dispositivo, privada', 'Nube (Alexa / Google)': 'Voz procesada en la nube' },
          { 'Criterio': 'Suscripción', 'Local (Assist + Whisper + LLM)': 'No se requiere', 'Nube (Alexa / Google)': 'Básico gratis; planes de IA' },
          { 'Criterio': 'Precisión', 'Local (Assist + Whisper + LLM)': 'Depende del modelo/hardware', 'Nube (Alexa / Google)': 'Pulida, consistente' },
          { 'Criterio': 'Skills', 'Local (Assist + Whisper + LLM)': 'Enfoque en control del hogar', 'Nube (Alexa / Google)': 'Skills de terceros amplias' },
          { 'Criterio': 'Sin conexión', 'Local (Assist + Whisper + LLM)': 'Funciona sin conexión', 'Nube (Alexa / Google)': 'Necesita internet' },
          { 'Criterio': 'Esfuerzo', 'Local (Assist + Whisper + LLM)': 'Mayor configuración', 'Nube (Alexa / Google)': 'Plug-and-play' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: 'El argumento de privacidad y coste para local',
        content:
          '**La voz local mantiene las grabaciones en tu hardware y evita suscripciones, lo que es la razón más fuerte para elegirla.** También funciona durante caídas de internet.',
        items: [
          'No se envían grabaciones de voz a un fabricante — consulta [riesgos de privacidad del smart home](/es/smart-home/smart-home-privacy-risks).',
          'Hardware local: el altavoz [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) tiene un precio recomendado de 59 € y además necesita un servidor Home Assistant; no exige suscripción.',
          'Planes en la nube: [Alexa+](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch) cuesta en España 22,99 € al mes sin Prime tras el acceso anticipado; [Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) cuesta en EE. UU. 10 $ (Standard) o 20 $ (Advanced) al mes.',
          'Hardware modesto: según Home Assistant, [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) responde en menos de un segundo en una Raspberry Pi 4 pero solo conoce órdenes fijas; Whisper tarda allí unos 8 segundos y menos de uno en un Intel NUC.',
          'Añade un LLM local para la comprensión en lenguaje natural — consulta [ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: 'Dónde sigue ganando la nube',
        content:
          '**Los asistentes en la nube siguen ganando en configuración sin esfuerzo, precisión consistente y amplitud de skills de terceros.** Si quieres compras, integraciones de apps amplias y nada de configuración, la nube lidera.',
        items: [
          'Configuración de fábrica sin hardware que gestionar.',
          'Ecosistemas de skills de terceros amplios más allá del control del hogar.',
          'Reconocimiento de voz a cargo del fabricante, sin elegir ni ajustar un modelo.',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: 'Recomendación',
        content:
          '**Elige local si importan la privacidad, el funcionamiento sin conexión o evitar suscripciones; elige la nube si quieres cero configuración y las skills más amplias.** Si dudas y valoras la privacidad, empieza en local con un mini PC.',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-es.svg',
        imageCaption: 'Árbol de decisión local vs nube para asistente de voz: privacidad/sin cuotas/offline lleva a local, cero configuración y skills más amplias lleva a la nube, e indecisos con tendencia a la privacidad empiezan local en un mini PC con GPU.',
        items: [
          '**Privacidad / sin conexión / sin cuotas:** stack local.',
          '**Cero configuración / skills más amplias:** Alexa o Google.',
          '**Indeciso pero con tendencia a la privacidad:** empieza local en un mini PC con GPU — consulta [mejores mini PC para Home Assistant + IA local](/es/smart-home/best-mini-pc-home-assistant-local-ai).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Es la voz local tan buena como la nube ahora?', a: 'Para controlar el hogar puede serlo, según el idioma, el motor de voz a texto y el hardware; en algunos idiomas el reconocimiento local es el principal límite. La nube sigue liderando en uso de fábrica y skills de terceros.' },
          { q: '¿Es un asistente de voz local totalmente sin conexión?', a: 'Sí, si la voz a texto, el texto a voz, el agente de conversación y los dispositivos son locales. Un servicio de voz en la nube, un LLM en la nube o un dispositivo dependiente de la nube devuelve la dependencia de internet, y el acceso remoto desde fuera necesita conexión.' },
          { q: '¿Cuál es la diferencia de coste?', a: 'En local compras el hardware por adelantado y no necesitas suscripción. Los altavoces en la nube tienen un precio de entrada bajo; los niveles de IA de pago son Alexa+ (22,99 € al mes sin Prime en España tras el acceso anticipado) y Google Home Premium (10 $ o 20 $ al mes en EE. UU.). Cuál sale más barato depende del hardware que ya tengas y de los planes que pagues igualmente.' },
          { q: '¿Cuánto esfuerzo de configuración requiere la voz local?', a: 'Más que un asistente en la nube: instalas Home Assistant, añades Whisper y Piper, los conectas sobre Wyoming y opcionalmente añades un LLM local. Es un proyecto de fin de semana en vez de unos toques, pero está bien documentado.' },
          { q: '¿Qué es un asistente de voz en la nube?', a: 'Es un asistente de voz, como Alexa, que procesa tu petición hablada en los servidores del proveedor. El altavoz escucha sobre todo la palabra de activación y luego envía el audio por internet para reconocerlo y responder.' },
          { q: '¿Los altavoces inteligentes con IA envían mi voz a la nube?', a: 'Alexa envía las peticiones a la nube de Amazon. Los altavoces de Google también dependen de servidores de Google. Siri procesa en el dispositivo cuando puede y envía el resto a Apple. Un montaje de Home Assistant con motores de voz locales mantiene el audio en casa.' },
          { q: '¿Sirve un asistente de voz cuando se cae internet?', a: 'Un asistente en la nube pierde casi todas sus funciones sin internet. Un pipeline de Home Assistant totalmente local sigue controlando los dispositivos locales de tu red, pero las preguntas web, el streaming y los dispositivos en la nube dejan de funcionar.' },
          { q: '¿Qué asistente de voz procesa órdenes en local sin suscripción?', a: 'Home Assistant Assist con Speech-to-Phrase o Whisper y Piper funciona en tu propio hardware y no requiere suscripción. Necesitas un servidor Home Assistant y un dispositivo con micrófono, por ejemplo Voice Preview Edition (59 € de precio recomendado).' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Montar un asistente de voz totalmente local](/es/smart-home/local-voice-assistant-smart-home) — cómo construir el stack local',
          '[Por qué un smart home local supera a la nube](/es/smart-home/why-local-smart-home-beats-cloud) — el argumento local más amplio',
          '[Whisper local + Home Assistant](/es/smart-home/local-whisper-home-assistant) — voz-a-texto local',
          '[Mejores mini PC para Home Assistant + IA local](/es/smart-home/best-mini-pc-home-assistant-local-ai) — hardware para voz local',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Asistentes de Voz Local vs Nube: Privacidad, Coste y Capacidad (2026)',
      description: 'Asistentes de voz local vs nube 2026: privacidad, coste, precisión, skills y offline comparados. Cuándo gana el stack local y cuándo sigue liderando la nube.',
      url: 'https://www.promptquorum.com/es/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Asistente de voz' }, { '@type': 'Thing', name: 'IA local' }, { '@type': 'Thing', name: 'Privacidad' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-ko.webp',
    title: '로컬 vs 클라우드 음성 어시스턴트: 프라이버시, 비용, 성능 (2026)',
    seoTitle: '로컬 vs 클라우드 음성 어시스턴트: 2026 프라이버시 가이드',
    intro:
      '로컬 음성 어시스턴트는 프라이버시에서 우세하고 구독이 필요 없습니다. 클라우드 어시스턴트는 완성도와 스킬 폭에서 여전히 앞섭니다. 이 결정 가이드는 로컬 스택(Home Assistant Assist + Whisper + 로컬 LLM)과 클라우드 어시스턴트(Alexa, Google)를 프라이버시, 비용, 정확도, 스킬, 오프라인 동작, 노력 측면에서 비교하고 각각이 언제 더 나은지 설명합니다.',
    metaDescription:
      '로컬 vs 클라우드 음성 어시스턴트 2026: 프라이버시, 비용, 정확도, 스킬, 오프라인 비교. 로컬 스택과 클라우드가 각각 언제 우세한지.',
    twitterDescription:
      '로컬 vs 클라우드 음성 어시스턴트: 로컬은 프라이버시에서 우세하고 구독이 필요 없으며 클라우드는 완성도와 스킬에서 앞섭니다.',
    readTime: '8분 분량',
    educationalLevel: 'Intermediate',
    audience: '로컬과 클라우드 음성 제어 중에서 결정하는 사람들',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      '로컬 vs 클라우드 음성 어시스턴트',
      '프라이빗 음성 어시스턴트 vs alexa',
      'home assistant 음성 vs alexa',
      '오프라인 음성 어시스턴트 비교',
      'alexa 프라이버시 대체',
    ],
    leadAnswerBlock:
      '**로컬 음성 어시스턴트는 프라이버시, 오프라인 동작, 구독 불필요에서 우세합니다. Alexa나 Google과 같은 클라우드 어시스턴트는 완성도와 타사 스킬 폭에서 여전히 앞섭니다.** 프라이버시와 제어권을 원하면 로컬을, 손쉬운 편의성을 원하면 클라우드를 선택하십시오.',
    quickAnswerTop: {
      ko: {
        question: '로컬 음성 어시스턴트와 클라우드 음성 어시스턴트 중 어느 것을 사용해야 합니까?',
        answer:
          '프라이버시, 구독 없음, 오프라인 동작을 원한다면 로컬 음성 어시스턴트(Home Assistant Assist + Whisper + Piper + 로컬 LLM)를 사용하십시오. 가장 쉬운 설정과 더 광범위한 타사 스킬을 원하고 음성 데이터가 클라우드에서 처리되는 것을 수용한다면 Alexa나 Google과 같은 클라우드 어시스턴트를 사용하십시오.',
        bullets: [
          '로컬: 비공개, 구독 없음, 오프라인 동작, 더 많은 설정',
          '클라우드: 가장 쉬움, 더 광범위한 스킬, 완성도 높음, 클라우드에서 처리됨',
          '로컬 정확도는 Whisper 모델과 하드웨어에 따라 달라짐',
          '클라우드가 광범위한 타사 스킬과 제로 설정에서 앞섬',
          '프라이버시/제어 vs 편의성으로 선택하십시오',
        ],
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '두 가지 접근 방식', anchor: 'two-approaches' },
      { label: '클라우드 음성 어시스턴트란 무엇이며 목소리는 어디로 가는가', anchor: 'voice-data' },
      { label: '비교', anchor: 'comparison' },
      { label: '로컬의 논거', anchor: 'case-local' },
      { label: '클라우드가 여전히 우세한 곳', anchor: 'cloud-wins' },
      { label: '권장 사항', anchor: 'recommendation' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '로컬 음성 어시스턴트는 프라이버시, 오프라인 동작, 구독 불필요에서 우세합니다. 클라우드 어시스턴트는 완성도와 타사 스킬 폭에서 앞섭니다.' },
      { type: 'plain-terms', content: 'Alexa 같은 클라우드 음성 어시스턴트는 쉽고 기능이 풍부하지만 음성을 기업 서버로 전송합니다. 로컬 음성 어시스턴트는 직접 소유한 하드웨어에서 실행되므로 비공개이고 오프라인으로 동작하지만 직접 설정하고 타사 스킬이 더 적습니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '로컬(Assist + Whisper + Piper + 로컬 LLM): 비공개, 구독 없음, 오프라인, 더 많은 설정',
          '클라우드(Alexa, Google): 가장 쉬움, 더 광범위한 타사 스킬, 완성도 높음, 클라우드에서 처리됨',
          '로컬 정확도는 Whisper 모델 크기와 마이크에 따라 달라짐',
          '클라우드는 제로 설정과 폭넓은 스킬에서, 로컬은 프라이버시와 구독 불필요에서 앞섭니다',
          'GPU가 장착된 미니 PC는 로컬의 지연 시간 격차를 줄입니다',
          '프라이버시와 제어를 위해서는 로컬을, 편의성을 위해서는 클라우드를 선택하십시오',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: '두 가지 접근 방식',
        content:
          '**로컬 어시스턴트는 음성, 이해, 응답을 직접 소유한 하드웨어에서 실행합니다. 클라우드 어시스턴트는 제조사 서버에서 실행합니다.** 이 단 하나의 차이가 모든 트레이드오프를 만듭니다.',
        items: [
          '**로컬:** Home Assistant Assist + Whisper(STT) + Piper(TTS) + 선택적 로컬 LLM — [완전 로컬 음성 어시스턴트 구축하기](/ko/smart-home/local-voice-assistant-smart-home)를 참조하십시오.',
          '**클라우드:** Alexa 또는 Google이 서버에서 음성을 처리합니다.',
          '이 선택은 더 광범위한 로컬 vs 클라우드 결정을 반영합니다 — [로컬이 클라우드보다 나은 이유](/ko/smart-home/why-local-smart-home-beats-cloud)를 참조하십시오.',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: '클라우드 음성 어시스턴트란 무엇이며 목소리는 어디로 가는가',
        content:
          '**클라우드 음성 어시스턴트는 스피커가 아니라 업체 서버에서 요청을 인식하고 답합니다.** 스피커는 호출어를 기기에서 대기하며, 그 뒤에 하는 말은 업체로 전송됩니다.',
        items: [
          '**Alexa:** 2025년 3월 28일부터 일부 Echo 모델에 있던 "Do Not Send Voice Recordings" 옵션이 없어졌고 음성은 Amazon 클라우드로 전송됩니다([TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)). "Don\'t save recordings" 설정은 처리 후 녹음을 삭제할 뿐 음성을 집 안에 두지는 않습니다 ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)).',
          '**Google:** Gemini for Home이 스피커와 디스플레이의 Google 어시스턴트를 대체하고 있으며 조기 체험 단계입니다. 전환한 가정은 되돌릴 수 없습니다([Google 도움말](https://support.google.com/googlehome/answer/16618650)).',
          '**Siri:** 가능한 경우 기기에서 처리하고 일부는 Apple로 보내며, 동의하지 않으면 Apple은 음성을 저장하지 않습니다([Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)).',
          '**Home Assistant:** 음성 인식과 음성 합성을 로컬로 구성하면 음성은 사용자 하드웨어에 남습니다. 선택 사항인 Home Assistant Link는 음성을 클라우드로 보냅니다([Home Assistant](https://www.home-assistant.io/voice-pe/)).',
          '**노출 줄이기:** 마이크 음소거 스위치를 사용하고, 업체 앱에서 저장된 녹음을 확인하며, Home Assistant 파이프라인의 엔진을 점검하십시오.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '비교',
        content:
          '**로컬은 프라이버시, 구독 불필요, 오프라인에서 우세하고 클라우드는 스킬과 노력에서 우세합니다.** 표에서 우선순위를 확인하십시오.',
        image: '/images/local-vs-cloud-voice-assistant-comparison-ko.svg',
        imageCaption: '프라이버시, 구독, 정확도, 스킬, 오프라인, 노력으로 본 로컬 vs 클라우드 음성 어시스턴트 비교: 로컬 3개 항목, 클라우드 3개 항목에서 우세합니다.',
        columns: ['기준', '로컬(Assist + Whisper + LLM)', '클라우드(Alexa / Google)'],
        rows: [
          { '기준': '프라이버시', '로컬(Assist + Whisper + LLM)': '기기 내, 비공개', '클라우드(Alexa / Google)': '클라우드에서 처리된 음성' },
          { '기준': '구독', '로컬(Assist + Whisper + LLM)': '필요 없음', '클라우드(Alexa / Google)': '기본 무료, AI는 유료 요금제' },
          { '기준': '정확도', '로컬(Assist + Whisper + LLM)': '모델/하드웨어에 따라 달라짐', '클라우드(Alexa / Google)': '완성도 높음, 일관됨' },
          { '기준': '스킬', '로컬(Assist + Whisper + LLM)': '홈 제어에 집중', '클라우드(Alexa / Google)': '광범위한 타사 스킬' },
          { '기준': '오프라인', '로컬(Assist + Whisper + LLM)': '오프라인으로 동작', '클라우드(Alexa / Google)': '인터넷 필요' },
          { '기준': '노력', '로컬(Assist + Whisper + LLM)': '더 많은 설정', '클라우드(Alexa / Google)': '플러그앤플레이' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: '프라이버시와 비용을 위한 로컬의 논거',
        content:
          '**로컬 음성은 녹음을 직접 소유한 하드웨어에 유지하고 구독을 피할 수 있어 선택하는 가장 강력한 이유입니다.** 인터넷 장애 시에도 동작합니다.',
        items: [
          '음성 녹음이 제조사에게 전송되지 않습니다 — [스마트 홈 프라이버시 위험](/ko/smart-home/smart-home-privacy-risks)을 참조하십시오.',
          '로컬 하드웨어: [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) 스피커의 권장 소비자가는 $69이며 Home Assistant 서버가 별도로 필요합니다. 구독은 필요 없습니다.',
          '클라우드 요금제: [Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)는 미국에서 Prime 비회원 월 $19.99이며 Prime에 포함됩니다. [Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)은 미국에서 월 $10(Standard) 또는 $20(Advanced)입니다.',
          '소형 하드웨어: Home Assistant에 따르면 [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)는 Raspberry Pi 4에서 1초 미만이지만 정해진 명령만 인식합니다. Whisper는 같은 장치에서 약 8초, Intel NUC에서는 1초 미만입니다.',
          '자연어 이해를 위한 로컬 LLM 추가 — [로컬 LLM으로 스마트 홈 운영하기](/ko/smart-home/local-llm-smart-home-complete-guide)를 참조하십시오.',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: '클라우드가 여전히 우세한 곳',
        content:
          '**클라우드 어시스턴트는 노력 없는 설정, 일관된 정확도, 광범위한 타사 스킬에서 여전히 앞섭니다.** 쇼핑, 광범위한 앱 통합, 제로 설정을 원한다면 클라우드가 앞섭니다.',
        items: [
          '관리할 하드웨어 없이 기본 설정.',
          '홈 제어를 넘어선 광범위한 타사 스킬 생태계.',
          '음성 인식은 업체가 운영하므로 모델을 고르거나 조정할 필요가 없습니다.',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: '권장 사항',
        content:
          '**프라이버시, 오프라인 동작, 구독 회피가 중요하면 로컬을, 제로 설정과 가장 폭넓은 스킬을 원하면 클라우드를 선택하십시오.** 확신이 없고 프라이버시를 중시한다면 미니 PC로 로컬부터 시작하십시오.',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-ko.svg',
        imageCaption: '로컬 vs 클라우드 음성 비서 결정 트리: 프라이버시/구독 불필요/오프라인은 로컬로, 제로 설정과 가장 광범위한 스킬은 클라우드로, 프라이버시 성향이지만 미결정인 경우 GPU 장착 미니 PC로 로컬부터 시작합니다.',
        items: [
          '**프라이버시 / 오프라인 / 구독 없음:** 로컬 스택.',
          '**제로 설정 / 더 광범위한 스킬:** Alexa 또는 Google.',
          '**프라이버시 성향이지만 미결정:** GPU가 장착된 미니 PC로 로컬부터 시작하십시오 — [Home Assistant + 로컬 AI용 최고의 미니 PC](/ko/smart-home/best-mini-pc-home-assistant-local-ai)를 참조하십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '로컬 음성이 지금 클라우드만큼 좋습니까?', a: '가정 제어 용도라면 언어, 음성 인식 엔진, 하드웨어에 따라 가능합니다. 일부 언어는 로컬 음성 인식이 주요 한계입니다. 바로 쓰기 편한 점과 타사 스킬 폭에서는 클라우드가 앞섭니다.' },
          { q: '로컬 음성 어시스턴트가 완전히 오프라인으로 동작합니까?', a: '예. 음성 인식, 음성 합성, 대화 에이전트, 기기가 모두 로컬이면 가능합니다. 클라우드 음성 서비스, 클라우드 LLM, 클라우드 의존 기기를 쓰면 인터넷이 다시 필요하며 외부에서의 원격 접속에도 연결이 필요합니다.' },
          { q: '비용 차이는 어떻습니까?', a: '로컬은 하드웨어를 먼저 구매하며 구독이 필요 없습니다. 클라우드 스피커는 진입 가격이 낮고 유료 AI 등급은 Alexa+(미국 Prime 비회원 월 $19.99)와 Google Home Premium(미국 월 $10 또는 $20)입니다. 어느 쪽이 저렴한지는 이미 가진 하드웨어와 어차피 내는 요금제에 달려 있습니다.' },
          { q: '로컬 음성 설정에 얼마나 많은 노력이 필요합니까?', a: '클라우드 어시스턴트보다 더 많은 노력이 필요합니다. Home Assistant 설치, Whisper와 Piper 추가, Wyoming 위에서 연결, 선택적으로 로컬 LLM 추가가 필요합니다. 몇 번의 터치가 아닌 주말 프로젝트지만 잘 문서화되어 있습니다.' },
          { q: '클라우드 음성 어시스턴트란 무엇입니까?', a: 'Alexa처럼 말한 요청을 업체 서버에서 처리하는 음성 어시스턴트입니다. 스피커는 주로 호출어를 대기한 뒤 음성을 인터넷으로 보내 인식과 응답을 수행합니다.' },
          { q: 'AI 어시스턴트가 있는 스마트 스피커는 내 목소리를 클라우드로 보냅니까?', a: 'Alexa는 요청을 Amazon 클라우드로 보냅니다. Google 스피커도 Google 서버에 의존합니다. Siri는 가능하면 기기에서 처리하고 나머지는 Apple로 보냅니다. 로컬 음성 엔진을 쓰는 Home Assistant는 음성을 집 안에 둡니다.' },
          { q: '인터넷이 끊겨도 음성 어시스턴트가 쓸모 있습니까?', a: '클라우드 어시스턴트는 인터넷 없이는 대부분의 기능을 잃습니다. 완전 로컬 Home Assistant 파이프라인은 홈 네트워크의 로컬 기기를 계속 제어하지만 웹 질문, 스트리밍, 클라우드 기기는 동작하지 않습니다.' },
          { q: '구독 없이 명령을 로컬에서 처리하는 음성 어시스턴트는 무엇입니까?', a: 'Speech-to-Phrase 또는 Whisper와 Piper를 사용하는 Home Assistant Assist는 자신의 하드웨어에서 실행되며 구독이 필요 없습니다. Home Assistant 서버와 마이크 장치(예: Voice Preview Edition, 권장가 $69)가 필요합니다.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[완전 로컬 음성 어시스턴트 구축하기](/ko/smart-home/local-voice-assistant-smart-home) — 로컬 스택 구축 방법',
          '[로컬 스마트 홈이 클라우드보다 나은 이유](/ko/smart-home/why-local-smart-home-beats-cloud) — 더 광범위한 로컬 논거',
          '[로컬 Whisper + Home Assistant](/ko/smart-home/local-whisper-home-assistant) — 로컬 음성→텍스트',
          '[Home Assistant + 로컬 AI용 최고의 미니 PC](/ko/smart-home/best-mini-pc-home-assistant-local-ai) — 로컬 음성을 위한 하드웨어',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '로컬 vs 클라우드 음성 어시스턴트: 프라이버시, 비용, 성능 (2026)',
      description: '로컬 vs 클라우드 음성 어시스턴트 2026: 프라이버시, 비용, 정확도, 스킬, 오프라인 비교. 로컬 스택과 클라우드가 각각 언제 우세한지.',
      url: 'https://www.promptquorum.com/ko/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: '음성 어시스턴트' }, { '@type': 'Thing', name: '로컬 AI' }, { '@type': 'Thing', name: '프라이버시' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-fr.webp',
    title: 'Assistants Vocaux Local vs Cloud : Confidentialité, Coût et Capacité (2026)',
    seoTitle: 'Assistant Vocal Local vs Cloud : Guide Confidentialité 2026',
    intro:
      'Les assistants vocaux locaux gagnent sur la confidentialité et ne demandent aucun abonnement ; les assistants cloud mènent encore sur la finition et l\'étendue des skills. Ce guide compare une pile locale (Home Assistant Assist + Whisper + un LLM local) aux assistants cloud (Alexa, Google) sur la confidentialité, le coût, la précision, les skills, le hors ligne et l\'effort, et dit quand chacun gagne.',
    metaDescription:
      'Assistants vocaux local vs cloud 2026 : confidentialité, coût, précision, skills, hors ligne comparés. Local gagne en confidentialité, cloud mène en skills.',
    twitterDescription:
      'Assistant vocal local ou cloud : le local gagne sur la confidentialité et sans abonnement, le cloud mène sur la finition et les skills.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Personnes choisissant entre contrôle vocal local et cloud',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      'assistant vocal local vs cloud',
      'assistant vocal privé vs alexa',
      'home assistant voix vs alexa',
      'comparaison assistant vocal hors ligne',
      'remplacer alexa confidentialité',
    ],
    leadAnswerBlock:
      '**Un assistant vocal local gagne sur la confidentialité, le hors ligne et l\'absence d\'abonnement ; un assistant cloud comme Alexa ou Google gagne encore sur la finition et l\'étendue des skills tierces.** Choisissez le local pour la confidentialité et le contrôle, le cloud pour la commodité sans effort.',
    quickAnswerTop: {
      fr: {
        question: 'Dois-je utiliser un assistant vocal local ou cloud ?',
        answer:
          'Utilisez un assistant vocal local (Home Assistant Assist + Whisper + Piper + un LLM local) si vous voulez la confidentialité, aucun abonnement et le fonctionnement hors ligne. Utilisez un assistant cloud comme Alexa ou Google si vous voulez la configuration la plus facile et les skills tierces les plus larges, et acceptez que vos données vocales soient traitées dans le cloud.',
        bullets: [
          'Local : privé, sans frais, fonctionne hors ligne, plus de configuration',
          'Cloud : le plus facile, skills les plus larges, abouti, mais traité dans le cloud',
          'La précision locale dépend de votre modèle Whisper et de votre matériel',
          'Le cloud mène sur les skills tierces larges et zéro configuration',
          'Choisissez par confidentialité/contrôle vs commodité',
        ],
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Les deux approches', anchor: 'two-approaches' },
      { label: 'Qu\'est-ce qu\'un assistant vocal cloud et où va votre voix', anchor: 'voice-data' },
      { label: 'La comparaison', anchor: 'comparison' },
      { label: 'Les arguments pour le local', anchor: 'case-local' },
      { label: 'Où le cloud gagne encore', anchor: 'cloud-wins' },
      { label: 'Recommandation', anchor: 'recommendation' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Les assistants vocaux locaux gagnent sur la confidentialité, le hors ligne et l\'absence d\'abonnement ; les assistants cloud gagnent sur la finition et l\'étendue des skills tierces.' },
      { type: 'plain-terms', content: 'Un assistant vocal cloud comme Alexa est facile et riche en fonctions mais envoie votre voix à un serveur d\'entreprise. Un assistant vocal local tourne sur votre propre matériel, il est donc privé et fonctionne hors ligne, mais vous le configurez vous-même et il a moins de « skills » tierces.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Local (Assist + Whisper + Piper + un LLM local) : privé, sans abonnement, hors ligne, plus de configuration',
          'Cloud (Alexa, Google) : le plus facile, skills tierces les plus larges, abouti, traité dans le cloud',
          'La précision locale dépend de la taille de votre modèle Whisper et du micro',
          'Le cloud mène sur zéro configuration et skills larges ; le local mène sur la confidentialité et l\'absence d\'abonnement',
          'Un mini-PC équipé d\'un GPU réduit l\'écart de latence pour le local',
          'Choisissez le local pour la confidentialité et le contrôle, le cloud pour la commodité',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: 'Les deux approches',
        content:
          '**Un assistant local exécute la parole, la compréhension et les réponses sur votre matériel ; un assistant cloud les exécute sur un serveur du fabricant.** Cette seule différence détermine les compromis.',
        items: [
          '**Local :** Home Assistant Assist + Whisper (STT) + Piper (TTS) + un LLM local optionnel — voir [construire un assistant vocal entièrement local](/fr/smart-home/local-voice-assistant-smart-home).',
          '**Cloud :** Alexa ou Google traitent votre voix sur leurs serveurs.',
          'Le choix reflète la décision plus large local-vs-cloud — voir [pourquoi le local bat le cloud](/fr/smart-home/why-local-smart-home-beats-cloud).',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: 'Qu\'est-ce qu\'un assistant vocal cloud et où va votre voix',
        content:
          '**Un assistant vocal cloud reconnaît et traite votre demande sur les serveurs du fournisseur, pas dans l\'enceinte.** L\'enceinte écoute localement le mot d\'activation ; ce que vous dites ensuite part chez le fournisseur.',
        items: [
          '**Alexa :** depuis le 28 mars 2025, l\'option « Do Not Send Voice Recordings » a disparu des rares modèles Echo qui la proposaient ; l\'audio part dans le cloud d\'Amazon ([TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)). Le réglage « Don\'t save recordings » efface les enregistrements après traitement, sans les garder chez vous ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)).',
          '**Google :** Gemini for Home remplace l\'Assistant Google sur les enceintes et écrans, en accès anticipé ; un foyer qui bascule ne peut plus revenir en arrière ([Aide Google](https://support.google.com/googlehome/answer/16618650)).',
          '**Siri :** les demandes sont traitées sur l\'appareil quand c\'est possible, certaines vont chez Apple, et Apple ne conserve pas l\'audio sans votre accord ([Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)).',
          '**Home Assistant :** avec la reconnaissance et la synthèse vocales locales, l\'audio reste sur votre matériel ; le service optionnel Home Assistant Link envoie la voix dans le cloud ([Home Assistant](https://www.home-assistant.io/voice-pe/)).',
          '**Limiter l\'exposition :** utilisez l\'interrupteur du micro, consultez les enregistrements dans l\'application du fabricant et vérifiez les moteurs de votre pipeline Home Assistant.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'La comparaison',
        content:
          '**Le local gagne sur la confidentialité, l\'absence d\'abonnement et le hors ligne ; le cloud gagne sur les skills et l\'effort.** Le tableau permet de situer votre priorité.',
        image: '/images/local-vs-cloud-voice-assistant-comparison-fr.svg',
        imageCaption: 'Comparaison assistant vocal local ou cloud sur confidentialité, abonnement, précision, skills, hors ligne et effort : 3 critères pour chacun.',
        columns: ['Critère', 'Local (Assist + Whisper + LLM)', 'Cloud (Alexa / Google)'],
        rows: [
          { 'Critère': 'Confidentialité', 'Local (Assist + Whisper + LLM)': 'Sur l\'appareil, privée', 'Cloud (Alexa / Google)': 'Voix traitée dans le cloud' },
          { 'Critère': 'Abonnement', 'Local (Assist + Whisper + LLM)': 'Aucun requis', 'Cloud (Alexa / Google)': 'Base gratuite ; offres IA' },
          { 'Critère': 'Précision', 'Local (Assist + Whisper + LLM)': 'Dépend du modèle/matériel', 'Cloud (Alexa / Google)': 'Aboutie, cohérente' },
          { 'Critère': 'Skills', 'Local (Assist + Whisper + LLM)': 'Axé contrôle de la maison', 'Cloud (Alexa / Google)': 'Skills tierces larges' },
          { 'Critère': 'Hors ligne', 'Local (Assist + Whisper + LLM)': 'Fonctionne hors ligne', 'Cloud (Alexa / Google)': 'Nécessite internet' },
          { 'Critère': 'Effort', 'Local (Assist + Whisper + LLM)': 'Configuration plus élevée', 'Cloud (Alexa / Google)': 'Prêt à l\'emploi' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: 'Les arguments de confidentialité et de coût pour le local',
        content:
          '**La voix locale garde les enregistrements sur votre matériel et évite les abonnements, ce qui est la raison la plus forte de la choisir.** Elle fonctionne aussi pendant les coupures internet.',
        items: [
          'Aucun enregistrement vocal envoyé à un fabricant — voir [risques de confidentialité de la maison connectée](/fr/smart-home/smart-home-privacy-risks).',
          'Matériel local : l\'enceinte [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) a un prix conseillé de 59 € et nécessite en plus un serveur Home Assistant ; aucun abonnement requis.',
          'Offres cloud : [Alexa+](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch) coûte en France 22,99 € par mois sans Prime après l\'accès anticipé ; [Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) coûte aux États-Unis 10 $ (Standard) ou 20 $ (Advanced) par mois.',
          'Petit matériel : selon Home Assistant, [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) répond en moins d\'une seconde sur un Raspberry Pi 4 mais ne connaît que des commandes fixes ; Whisper y prend environ 8 secondes, et moins d\'une seconde sur un Intel NUC.',
          'Ajoutez un LLM local pour la compréhension du langage naturel — voir [faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: 'Où le cloud gagne encore',
        content:
          '**Les assistants cloud gagnent encore sur la configuration sans effort, la précision cohérente et l\'étendue des skills tierces.** Si vous voulez le shopping, de larges intégrations d\'apps et aucune configuration, le cloud mène.',
        items: [
          'Configuration prête à l\'emploi sans matériel à gérer.',
          'Larges écosystèmes de skills tierces au-delà du contrôle de la maison.',
          'Une reconnaissance vocale gérée par l\'éditeur, sans modèle à choisir ni à régler.',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: 'Recommandation',
        content:
          '**Choisissez le local si la confidentialité, le hors ligne ou l\'absence d\'abonnement comptent ; choisissez le cloud pour zéro configuration et les skills les plus larges.** En cas de doute, si la confidentialité compte, commencez en local avec un mini-PC.',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-fr.svg',
        imageCaption: 'Arbre de décision local vs cloud pour l\'assistant vocal : confidentialité/sans abonnement/hors ligne mène au local, zéro configuration et skills les plus larges mène au cloud, les indécis penchant pour la confidentialité commencent en local sur un mini-PC équipé d\'un GPU.',
        items: [
          '**Confidentialité / hors ligne / sans frais :** pile locale.',
          '**Zéro configuration / skills les plus larges :** Alexa ou Google.',
          '**Indécis mais penchant pour la confidentialité :** commencez en local sur un mini-PC équipé d\'un GPU — voir [meilleurs mini-PC pour Home Assistant + IA locale](/fr/smart-home/best-mini-pc-home-assistant-local-ai).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'La voix locale est-elle aussi bonne que le cloud désormais ?', a: 'Pour piloter la maison, c’est possible selon la langue, le moteur de reconnaissance et le matériel ; pour certaines langues, la reconnaissance locale est la principale limite. Le cloud mène encore sur la prise en main et les skills tierces.' },
          { q: 'Un assistant vocal local est-il entièrement hors ligne ?', a: 'Oui, si la reconnaissance, la synthèse, l\'agent de conversation et les appareils sont tous locaux. Un service vocal cloud, un LLM cloud ou un appareil dépendant du cloud réintroduit le besoin d\'internet, et l\'accès à distance nécessite une connexion.' },
          { q: 'Quelle est la différence de coût ?', a: 'En local, vous achetez le matériel d\'avance, sans abonnement. Les enceintes cloud ont un prix d\'entrée bas ; les niveaux IA payants sont Alexa+ (22,99 € par mois sans Prime en France après l\'accès anticipé) et Google Home Premium (10 $ ou 20 $ par mois aux États-Unis). Le moins cher dépend du matériel déjà possédé et des abonnements que vous payez de toute façon.' },
          { q: 'Combien d\'effort de configuration demande la voix locale ?', a: 'Plus qu\'un assistant cloud : vous installez Home Assistant, ajoutez Whisper et Piper, les reliez via Wyoming et ajoutez éventuellement un LLM local. C\'est un projet de week-end plutôt que quelques tapotements, mais c\'est bien documenté.' },
          { q: 'Qu\'est-ce qu\'un assistant vocal cloud ?', a: 'C\'est un assistant vocal, comme Alexa, qui traite votre demande parlée sur les serveurs du fournisseur. L\'enceinte guette surtout le mot d\'activation, puis envoie l\'audio par internet pour la reconnaissance et la réponse.' },
          { q: 'Les enceintes connectées avec IA envoient-elles ma voix dans le cloud ?', a: 'Alexa envoie les demandes au cloud d\'Amazon. Les enceintes Google s\'appuient aussi sur les serveurs de Google. Siri traite sur l\'appareil quand il le peut et envoie le reste à Apple. Une installation Home Assistant avec des moteurs vocaux locaux garde l\'audio à la maison.' },
          { q: 'Un assistant vocal est-il utile pendant une panne internet ?', a: 'Un assistant cloud perd la plupart de ses fonctions sans internet. Un pipeline Home Assistant entièrement local continue de piloter les appareils locaux de votre réseau, mais les questions web, le streaming et les appareils cloud s\'arrêtent.' },
          { q: 'Quels assistants vocaux traitent les demandes localement, sans passer par le cloud ?', a: 'Home Assistant Assist avec Speech-to-Phrase ou Whisper et Piper tourne sur votre matériel, sans abonnement. Il faut un serveur Home Assistant et un appareil avec micro, par exemple la Voice Preview Edition (59 € conseillés). Siri traite certaines demandes sur l\'appareil, mais pas toutes.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Construire un assistant vocal entièrement local](/fr/smart-home/local-voice-assistant-smart-home) — comment construire la pile locale',
          '[Pourquoi une maison connectée locale bat le cloud](/fr/smart-home/why-local-smart-home-beats-cloud) — l\'argument local plus large',
          '[Whisper local + Home Assistant](/fr/smart-home/local-whisper-home-assistant) — reconnaissance vocale locale',
          '[Meilleurs mini-PC pour Home Assistant + IA locale](/fr/smart-home/best-mini-pc-home-assistant-local-ai) — matériel pour la voix locale',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Assistants Vocaux Local vs Cloud : Confidentialité, Coût et Capacité (2026)',
      description: 'Assistants vocaux local vs cloud 2026 : confidentialité, coût, précision, skills, hors ligne comparés. Local gagne en confidentialité, cloud mène en skills.',
      url: 'https://www.promptquorum.com/fr/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Assistant vocal' }, { '@type': 'Thing', name: 'IA locale' }, { '@type': 'Thing', name: 'Confidentialité' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-ja.webp',
    title: 'ローカル対クラウドの音声アシスタント：プライバシー・コスト・能力（2026）',
    seoTitle: 'ローカル対クラウド音声アシスタント比較ガイド（2026年）',
    intro:
      'ローカル音声アシスタントはプライバシーで勝り、サブスクリプションが不要です。クラウドアシスタントは依然として既製の完成度と幅広いスキルで先行します。本ガイドは、ローカルスタック（Home Assistant Assist + Whisper + ローカル LLM）とクラウドアシスタント（Alexa、Google）を、プライバシー・コスト・精度・スキル・オフライン動作・手間で比較し、どちらが勝つかを示します。',
    metaDescription:
      'ローカル対クラウドの音声アシスタントをプライバシー・コスト・精度・スキル・オフライン動作で比較。ローカルはプライバシーとサブスク不要で勝り、クラウドは既製の完成度とスキル数で先行。選び方の判断基準を解説します。',
    twitterDescription:
      'ローカル対クラウドの音声アシスタント：ローカルはプライバシーで勝りサブスク不要、クラウドは完成度とスキルで先行します。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    audience: 'ローカルとクラウドの音声制御を選ぶ人',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      'ローカル 対 クラウド 音声アシスタント',
      'プライベート 音声アシスタント 対 alexa',
      'home assistant 音声 対 alexa',
      'オフライン 音声アシスタント 比較',
      'alexa 置き換え プライバシー',
    ],
    leadAnswerBlock:
      '**ローカル音声アシスタントはプライバシー、オフライン動作、サブスク不要の点で勝り、Alexa や Google のようなクラウドアシスタントは既製の完成度とサードパーティスキルの幅で勝ります。** プライバシーと制御ならローカル、手間のかからない利便性ならクラウドです。',
    quickAnswerTop: {
      ja: {
        question: 'ローカルとクラウド、どちらの音声アシスタントを使うべき？',
        answer:
          'プライバシー、サブスクなし、オフライン動作が欲しいならローカル音声アシスタント（Home Assistant Assist + Whisper + Piper + ローカル LLM）を使いましょう。最も簡単なセットアップと最も幅広いサードパーティスキルが欲しいなら Alexa や Google のようなクラウドアシスタントを使い、音声データがクラウドで処理されることを受け入れましょう。',
        bullets: [
          'ローカル：プライベート、料金なし、オフライン動作、手間は多い',
          'クラウド：最も簡単、スキル最多、洗練、ただしクラウド処理',
          'ローカルの精度は Whisper モデルとハードウェア次第',
          'クラウドは幅広いサードパーティスキルとゼロ設定で先行',
          'プライバシー/制御 対 利便性で選ぶ',
        ],
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: '二つのアプローチ', anchor: 'two-approaches' },
      { label: 'クラウド音声アシスタントとは何か、あなたの声はどこへ行くのか', anchor: 'voice-data' },
      { label: '比較', anchor: 'comparison' },
      { label: 'ローカルを推す理由', anchor: 'case-local' },
      { label: 'クラウドがなお勝る点', anchor: 'cloud-wins' },
      { label: '推奨', anchor: 'recommendation' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ローカル音声アシスタントはプライバシー、オフライン動作、サブスク不要の点で勝り、クラウドアシスタントは既製の完成度とサードパーティスキルの幅で勝ります。' },
      { type: 'plain-terms', content: 'Alexa のようなクラウド音声アシスタントは簡単で機能豊富ですが、あなたの音声を企業のサーバーへ送ります。ローカル音声アシスタントは自分のハードウェアで動くためプライベートでオフラインでも動きますが、自分で設定し、サードパーティの「スキル」は少なめです。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'ローカル（Assist + Whisper + Piper + ローカル LLM）：プライベート、サブスク不要、オフライン、手間は多い',
          'クラウド（Alexa、Google）：最も簡単、サードパーティスキル最多、洗練、クラウド処理',
          'ローカルの精度は Whisper のモデルサイズとマイク次第',
          'クラウドはゼロ設定と幅広いスキルで先行、ローカルはプライバシーとサブスク不要で先行',
          'GPU 搭載のミニPCがローカルのレイテンシ差を縮める',
          'プライバシーと制御ならローカル、利便性ならクラウドを選ぶ',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: '二つのアプローチ',
        content:
          '**ローカルアシスタントは音声・理解・応答を自分のハードウェアで実行し、クラウドアシスタントはメーカーのサーバーで実行します。** この一つの違いが兼ね合いを決めます。',
        items: [
          '**ローカル：** Home Assistant Assist + Whisper（STT）+ Piper（TTS）+ 任意のローカル LLM——[完全ローカルの音声アシスタントを作る](/ja/smart-home/local-voice-assistant-smart-home)を参照。',
          '**クラウド：** Alexa や Google はあなたの音声を自社サーバーで処理します。',
          'この選択はより広いローカル対クラウドの判断を映します——[なぜローカルがクラウドに勝るか](/ja/smart-home/why-local-smart-home-beats-cloud)を参照。',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: 'クラウド音声アシスタントとは何か、あなたの声はどこへ行くのか',
        content:
          '**クラウド音声アシスタントは、スピーカーではなく事業者のサーバーで認識と応答を行います。** スピーカーはウェイクワードを端末内で待ち受け、その後の発話は事業者に送られます。',
        items: [
          '**Alexa：** 2025年3月28日以降、一部の Echo にあった「Do Not Send Voice Recordings」は廃止され、音声は Amazon のクラウドに送られます（[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)）。「Don\'t save recordings」は処理後に録音を削除する設定で、音声を家の中にとどめるものではありません ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html))。',
          '**Google：** Gemini for Home がスピーカーやディスプレイの Google アシスタントを置き換えつつあり、早期アクセス中です。切り替えた家は元に戻せません（[Google ヘルプ](https://support.google.com/googlehome/answer/16618650)）。',
          '**Siri：** 可能な限り端末内で処理し、一部は Apple に送られます。同意しない限り音声は保存されません（[Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)）。',
          '**Home Assistant：** 音声認識と音声合成をローカルにすれば音声は自分の機器にとどまります。任意の Home Assistant Link は音声をクラウドに送ります（[Home Assistant](https://www.home-assistant.io/voice-pe/)）。',
          '**露出を減らすには：** マイクのミュートスイッチを使い、メーカーのアプリで録音を確認し、Home Assistant のパイプラインで使うエンジンを確認します。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '比較',
        content:
          '**ローカルはプライバシー・サブスク不要・オフラインで勝り、クラウドはスキルと手間で勝ります。** 表で自分の優先事項を対応づけましょう。',
        image: '/images/local-vs-cloud-voice-assistant-comparison-ja.svg',
        imageCaption: 'プライバシー・サブスク・精度・スキル・オフライン・手間で見るローカル対クラウド音声アシスタント比較。ローカルが3項目、クラウドが3項目で優位です。',
        columns: ['基準', 'ローカル (Assist + Whisper + LLM)', 'クラウド (Alexa / Google)'],
        rows: [
          { '基準': 'プライバシー', 'ローカル (Assist + Whisper + LLM)': '機器上、プライベート', 'クラウド (Alexa / Google)': '音声をクラウドで処理' },
          { '基準': 'サブスク', 'ローカル (Assist + Whisper + LLM)': '不要', 'クラウド (Alexa / Google)': '基本は無料、AIは有料プラン' },
          { '基準': '精度', 'ローカル (Assist + Whisper + LLM)': 'モデル/ハードウェア次第', 'クラウド (Alexa / Google)': '洗練、一貫' },
          { '基準': 'スキル', 'ローカル (Assist + Whisper + LLM)': '家庭制御が中心', 'クラウド (Alexa / Google)': '幅広いサードパーティスキル' },
          { '基準': 'オフライン', 'ローカル (Assist + Whisper + LLM)': 'オフラインで動作', 'クラウド (Alexa / Google)': 'インターネットが必要' },
          { '基準': '手間', 'ローカル (Assist + Whisper + LLM)': '設定が多い', 'クラウド (Alexa / Google)': 'プラグアンドプレイ' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: 'ローカルを推すプライバシーとコストの理由',
        content:
          '**ローカル音声は録音を自分のハードウェアに保ち、サブスクを避けます。これが選ぶ最大の理由です。** インターネット障害中も動きます。',
        items: [
          '音声録音はメーカーへ送られません——[スマートホームのプライバシーリスク](/ja/smart-home/smart-home-privacy-risks)を参照。',
          'ローカル機器：[Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) の希望小売価格は69米ドルで、別に Home Assistant サーバーが必要です。サブスクは不要です。',
          'クラウドの料金：[Alexa+](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch) は日本では早期アクセス後、Prime 非会員は月額¥3,000です。[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) は米国で Standard が月10米ドル、Advanced が月20米ドルです。',
          '小型ハードウェア：Home Assistant によると [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) は Raspberry Pi 4 で1秒未満ですが決まった命令のみです。Whisper は同機で約8秒、Intel NUC では1秒未満です。',
          '自然言語理解のためにローカル LLM を追加——[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide)を参照。',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: 'クラウドがなお勝る点',
        content:
          '**クラウドアシスタントは、手間ゼロの設定、一貫した精度、サードパーティスキルの幅で依然として勝ります。** ショッピング、幅広いアプリ連携、設定不要が欲しいならクラウドが先行します。',
        items: [
          '管理すべきハードウェアのない既製の設定。',
          '家庭制御を超えた幅広いサードパーティスキルのエコシステム。',
          '認識はメーカー側が運用し、モデルの選定や調整は不要です。',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: '推奨',
        content:
          '**プライバシー、オフライン動作、サブスク回避が重要ならローカル、ゼロ設定と最も幅広いスキルが欲しいならクラウドです。** 迷っていてプライバシーを重んじるなら、ミニPCでローカルから始めましょう。',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-ja.svg',
        imageCaption: 'ローカル対クラウド音声アシスタントの決定木。プライバシー・サブスク不要・オフラインはローカルへ、ゼロ設定と最も幅広いスキルはクラウドへ、迷うがプライバシー寄りの場合はGPU搭載ミニPCでローカルから始めます。',
        items: [
          '**プライバシー / オフライン / 料金なし：** ローカルスタック。',
          '**ゼロ設定 / 最も幅広いスキル：** Alexa か Google。',
          '**迷うがプライバシー寄り：** GPU 搭載のミニPCでローカルから始める——[Home Assistant＋ローカルAIに最適なミニPC](/ja/smart-home/best-mini-pc-home-assistant-local-ai)を参照。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'いまやローカル音声はクラウドと同じくらい良いですか？', a: '家庭内の操作なら、言語、音声認識エンジン、ハードウェア次第で可能です。言語によってはローカル音声認識が主な制約になります。すぐ使える点と幅広いサードパーティスキルではクラウドが先行します。' },
          { q: 'ローカル音声アシスタントは完全オフラインですか？', a: 'はい。音声認識、音声合成、会話エージェント、機器がすべてローカルなら可能です。クラウドの音声サービスやクラウド LLM、クラウド依存の機器を使うとインターネットが必要になり、外出先からのアクセスにも接続が要ります。' },
          { q: 'コストの差は？', a: 'ローカルは最初にハードウェアを購入し、サブスクは不要です。クラウドのスピーカーは導入価格が低く、有料の AI 枠は Alexa+（日本では早期アクセス後、Prime 非会員は月額¥3,000）と Google Home Premium（米国で月10または20米ドル）です。どちらが安いかは、手持ちの機器と元々払っているプラン次第です。' },
          { q: 'ローカル音声の設定はどれくらい手間ですか？', a: 'クラウドアシスタントより多めです：Home Assistant をインストールし、Whisper と Piper を追加し、Wyoming でつなぎ、任意でローカル LLM を加えます。数タップではなく週末プロジェクト程度ですが、よく文書化されています。' },
          { q: 'クラウド音声アシスタントとは何ですか？', a: 'Alexa のように、話しかけた内容を事業者のサーバーで処理する音声アシスタントです。スピーカーは主にウェイクワードを待ち受け、その後の音声をインターネット経由で送り、認識と応答を行います。' },
          { q: 'AI アシスタント搭載のスマートスピーカーは声をクラウドに送りますか？', a: 'Alexa はリクエストを Amazon のクラウドに送ります。Google のスピーカーも Google のサーバーを利用します。Siri は可能なら端末内で処理し、他は Apple に送ります。ローカル音声エンジンを使う Home Assistant なら音声は家にとどまります。' },
          { q: 'インターネット障害のとき音声アシスタントは役に立ちますか？', a: 'クラウドアシスタントはネットがないと大半の機能を失います。完全ローカルの Home Assistant なら家庭内ネットワークの機器は操作できますが、ウェブ検索、ストリーミング、クラウド依存の機器は使えません。' },
          { q: 'サブスクなしで命令をローカル処理する音声アシスタントはどれですか？', a: 'Speech-to-Phrase または Whisper と Piper を使う Home Assistant Assist は自分の機器で動き、サブスクは不要です。Home Assistant サーバーとマイク機器（例：Voice Preview Edition、希望小売価格69米ドル）が必要です。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[完全ローカルの音声アシスタントを作る](/ja/smart-home/local-voice-assistant-smart-home) — ローカルスタックの作り方',
          '[なぜローカルスマートホームはクラウドに勝るのか](/ja/smart-home/why-local-smart-home-beats-cloud) — より広いローカルの根拠',
          '[ローカル Whisper + Home Assistant](/ja/smart-home/local-whisper-home-assistant) — ローカル音声認識',
          '[Home Assistant＋ローカルAIに最適なミニPC](/ja/smart-home/best-mini-pc-home-assistant-local-ai) — ローカル音声向けハードウェア',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ローカル対クラウドの音声アシスタント：プライバシー・コスト・能力（2026）',
      description: 'ローカル対クラウドの音声アシスタントをプライバシー・コスト・精度・スキル・オフライン動作で比較。ローカルはプライバシーとサブスク不要で勝り、クラウドは既製の完成度とスキル数で先行。選び方の判断基準を解説します。',
      url: 'https://www.promptquorum.com/ja/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'ja',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: '音声アシスタント' }, { '@type': 'Thing', name: 'ローカルAI' }, { '@type': 'Thing', name: 'プライバシー' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-pt.webp',
    title: 'Assistentes de Voz Local vs Nuvem: Privacidade, Custo e Capacidade (2026)',
    seoTitle: 'Assistente de Voz Local vs Nuvem: Guia de Privacidade 2026',
    intro:
      'Assistentes de voz locais ganham em privacidade e não exigem assinatura; os da nuvem ainda lideram em acabamento de fábrica e amplitude de skills. Este guia de decisão compara um stack local (Home Assistant Assist + Whisper + um LLM local) com assistentes na nuvem (Alexa, Google) em privacidade, custo, precisão, skills, operação offline e esforço, e diz quando cada um ganha.',
    metaDescription:
      'Assistentes de voz local vs nuvem 2026: privacidade, custo, precisão, skills e offline comparados. Quando o stack local ganha e quando a nuvem ainda lidera.',
    twitterDescription:
      'Assistente de voz local vs nuvem: o local ganha em privacidade e não exige assinatura; a nuvem lidera em acabamento e skills.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Pessoas decidindo entre controle de voz local e na nuvem',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      'assistente de voz local vs nuvem',
      'assistente de voz privado vs alexa',
      'home assistant voz vs alexa',
      'comparação assistente de voz offline',
      'substituir alexa privacidade',
    ],
    leadAnswerBlock:
      '**Um assistente de voz local ganha em privacidade, operação offline e por não exigir assinatura; um assistente na nuvem como Alexa ou Google ainda ganha em acabamento de fábrica e na amplitude de skills de terceiros.** Escolha local por privacidade e controle, nuvem por comodidade sem esforço.',
    quickAnswerTop: {
      pt: {
        question: 'Devo usar um assistente de voz local ou na nuvem?',
        answer:
          'Use um assistente de voz local (Home Assistant Assist + Whisper + Piper + um LLM local) se você quer privacidade, sem assinaturas e operação offline. Use um assistente na nuvem como Alexa ou Google se você quer a configuração mais fácil e as skills de terceiros mais amplas, e aceita que seus dados de voz são processados na nuvem.',
        bullets: [
          'Local: privado, sem taxas, funciona offline, mais configuração',
          'Nuvem: a mais fácil, skills mais amplas, polida, mas processada na nuvem',
          'A precisão local depende do seu modelo Whisper e hardware',
          'A nuvem lidera em skills de terceiros amplas e zero configuração',
          'Escolha por privacidade/controle vs comodidade',
        ],
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'As duas abordagens', anchor: 'two-approaches' },
      { label: 'O que é um assistente de voz na nuvem e para onde vai a sua voz', anchor: 'voice-data' },
      { label: 'A comparação', anchor: 'comparison' },
      { label: 'O argumento para local', anchor: 'case-local' },
      { label: 'Onde a nuvem ainda ganha', anchor: 'cloud-wins' },
      { label: 'Recomendação', anchor: 'recommendation' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Assistentes de voz locais ganham em privacidade, operação offline e por não exigir assinatura; os da nuvem ganham em acabamento de fábrica e amplitude de skills de terceiros.' },
      { type: 'plain-terms', content: 'Um assistente de voz na nuvem como a Alexa é fácil e rico em recursos, mas envia sua voz a um servidor de empresa. Um assistente de voz local roda no seu próprio hardware, então é privado e funciona offline, mas você o configura e ele tem menos "skills" de terceiros.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Local (Assist + Whisper + Piper + um LLM local): privado, sem assinatura, offline, mais configuração',
          'Nuvem (Alexa, Google): a mais fácil, skills de terceiros mais amplas, polida, processada na nuvem',
          'A precisão local depende do tamanho do seu modelo Whisper e do microfone',
          'A nuvem lidera em zero configuração e skills amplas; o local lidera em privacidade e não exige assinatura',
          'Um mini PC com GPU reduz a diferença de latência para o local',
          'Escolha local por privacidade e controle, nuvem por comodidade',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: 'As duas abordagens',
        content:
          '**Um assistente local executa fala, compreensão e respostas no seu hardware; um na nuvem as executa em um servidor do fabricante.** Essa única diferença impulsiona os compromissos.',
        items: [
          '**Local:** Home Assistant Assist + Whisper (STT) + Piper (TTS) + um LLM local opcional — veja [montar um assistente de voz totalmente local](/pt/smart-home/local-voice-assistant-smart-home).',
          '**Nuvem:** Alexa ou Google processam sua voz nos servidores deles.',
          'A escolha espelha a decisão mais ampla local-vs-nuvem — veja [por que o local supera a nuvem](/pt/smart-home/why-local-smart-home-beats-cloud).',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: 'O que é um assistente de voz na nuvem e para onde vai a sua voz',
        content:
          '**Um assistente de voz na nuvem reconhece e responde o seu pedido nos servidores do provedor, não no alto-falante.** O alto-falante escuta localmente a palavra de ativação; o que você diz depois vai para o provedor.',
        items: [
          '**Alexa:** desde 28 de março de 2025 a opção "Do Not Send Voice Recordings" deixou de existir nos poucos modelos Echo que a tinham; o áudio vai para a nuvem da Amazon ([TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)). A configuração "Don\'t save recordings" apaga as gravações após o processamento, mas não as mantém em casa ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)).',
          '**Google:** o Gemini for Home está substituindo o Google Assistente em alto-falantes e telas, em acesso antecipado; uma casa que muda não pode voltar ([Ajuda do Google](https://support.google.com/googlehome/answer/16618650)).',
          '**Siri:** os pedidos são processados no aparelho sempre que possível, alguns vão para a Apple, e a Apple não guarda áudio sem a sua permissão ([Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)).',
          '**Home Assistant:** com reconhecimento e síntese de voz locais, o áudio fica no seu hardware; o serviço opcional Home Assistant Link envia a voz para a nuvem ([Home Assistant](https://www.home-assistant.io/voice-pe/)).',
          '**Para expor menos:** use o botão de mudo do microfone, revise as gravações no app do fabricante e confira quais motores o seu pipeline do Home Assistant usa.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'A comparação',
        content:
          '**O local ganha em privacidade, uso sem assinatura e offline; a nuvem ganha em skills e esforço.** Use a tabela para situar a sua prioridade.',
        image: '/images/local-vs-cloud-voice-assistant-comparison-pt.svg',
        imageCaption: 'Comparação de assistente de voz local vs nuvem em privacidade, assinatura, precisão, skills, offline e esforço: o local vence 3 critérios, a nuvem vence 3.',
        columns: ['Critério', 'Local (Assist + Whisper + LLM)', 'Nuvem (Alexa / Google)'],
        rows: [
          { 'Critério': 'Privacidade', 'Local (Assist + Whisper + LLM)': 'No dispositivo, privada', 'Nuvem (Alexa / Google)': 'Voz processada na nuvem' },
          { 'Critério': 'Assinatura', 'Local (Assist + Whisper + LLM)': 'Nenhuma exigida', 'Nuvem (Alexa / Google)': 'Básico grátis; planos de IA' },
          { 'Critério': 'Precisão', 'Local (Assist + Whisper + LLM)': 'Depende do modelo/hardware', 'Nuvem (Alexa / Google)': 'Polida, consistente' },
          { 'Critério': 'Skills', 'Local (Assist + Whisper + LLM)': 'Foco no controle do lar', 'Nuvem (Alexa / Google)': 'Skills de terceiros amplas' },
          { 'Critério': 'Offline', 'Local (Assist + Whisper + LLM)': 'Funciona offline', 'Nuvem (Alexa / Google)': 'Precisa de internet' },
          { 'Critério': 'Esforço', 'Local (Assist + Whisper + LLM)': 'Maior configuração', 'Nuvem (Alexa / Google)': 'Plug-and-play' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: 'O argumento de privacidade e custo para o local',
        content:
          '**A voz local mantém as gravações no seu hardware e evita assinaturas, o que é a razão mais forte para escolhê-la.** Ela também funciona durante quedas de internet.',
        items: [
          'Nenhuma gravação de voz enviada a um fabricante — veja [riscos de privacidade da casa inteligente](/pt/smart-home/smart-home-privacy-risks).',
          'Hardware local: o alto-falante [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) tem preço sugerido de US$ 69 e ainda precisa de um servidor Home Assistant; não exige assinatura.',
          'Planos na nuvem: [Alexa+](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch) custa no Brasil R$ 99,90 por mês sem Prime após o acesso antecipado; [Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) custa nos EUA US$ 10 (Standard) ou US$ 20 (Advanced) por mês.',
          'Hardware modesto: segundo o Home Assistant, o [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) responde em menos de um segundo num Raspberry Pi 4, mas só conhece comandos fixos; o Whisper leva cerca de 8 segundos ali e menos de um num Intel NUC.',
          'Adicione um LLM local para a compreensão em linguagem natural — veja [rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: 'Onde a nuvem ainda ganha',
        content:
          '**Assistentes na nuvem ainda ganham em configuração sem esforço, precisão consistente e amplitude de skills de terceiros.** Se você quer compras, integrações amplas de apps e nenhuma configuração, a nuvem lidera.',
        items: [
          'Configuração de fábrica sem hardware a gerenciar.',
          'Ecossistemas de skills de terceiros amplos além do controle do lar.',
          'Reconhecimento de voz feito pelo fabricante, sem você escolher ou ajustar um modelo.',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: 'Recomendação',
        content:
          '**Escolha local se privacidade, operação offline ou evitar assinaturas importam; escolha a nuvem se você quer zero configuração e as skills mais amplas.** Na dúvida, se você valoriza a privacidade, comece local com um mini PC.',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-pt.svg',
        imageCaption: 'Árvore de decisão local vs nuvem para assistente de voz: privacidade/sem assinatura/offline leva ao local, zero configuração e skills mais amplas leva à nuvem, e indecisos tendendo à privacidade começam local em um mini PC com GPU.',
        items: [
          '**Privacidade / offline / sem taxas:** stack local.',
          '**Zero configuração / skills mais amplas:** Alexa ou Google.',
          '**Em dúvida, mas tendendo à privacidade:** comece local em um mini PC com GPU — veja [melhores mini PCs para Home Assistant + IA local](/pt/smart-home/best-mini-pc-home-assistant-local-ai).',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'A voz local já é tão boa quanto a nuvem?', a: 'Para controlar a casa pode ser, dependendo do idioma, do motor de reconhecimento e do hardware; em alguns idiomas o reconhecimento local é o principal limite. A nuvem ainda lidera no uso de fábrica e nas skills de terceiros.' },
          { q: 'Um assistente de voz local é totalmente offline?', a: 'Sim, se o reconhecimento de voz, a síntese, o agente de conversa e os dispositivos forem todos locais. Um serviço de voz na nuvem, um LLM na nuvem ou um dispositivo dependente da nuvem traz de volta a dependência de internet, e o acesso remoto precisa de conexão.' },
          { q: 'Qual a diferença de custo?', a: 'No local você compra o hardware de uma vez e não precisa de assinatura. Alto-falantes na nuvem têm preço de entrada baixo; os níveis pagos de IA são o Alexa+ (R$ 99,90 por mês sem Prime no Brasil após o acesso antecipado) e o Google Home Premium (US$ 10 ou US$ 20 por mês nos EUA). O mais barato depende do hardware que você já tem e dos planos que paga de qualquer forma.' },
          { q: 'Quanto esforço de configuração a voz local exige?', a: 'Mais que um assistente na nuvem: você instala o Home Assistant, adiciona Whisper e Piper, conecta-os sobre Wyoming e, opcionalmente, adiciona um LLM local. É um projeto de fim de semana em vez de alguns toques, mas é bem documentado.' },
          { q: 'O que é um assistente de voz na nuvem?', a: 'É um assistente de voz, como a Alexa, que processa o seu pedido falado nos servidores do provedor. O alto-falante escuta principalmente a palavra de ativação e depois envia o áudio pela internet para reconhecimento e resposta.' },
          { q: 'Alto-falantes inteligentes com IA enviam minha voz para a nuvem?', a: 'A Alexa envia os pedidos para a nuvem da Amazon. Os alto-falantes do Google também dependem de servidores do Google. A Siri processa no aparelho quando pode e envia o restante à Apple. Um Home Assistant com motores de voz locais mantém o áudio em casa.' },
          { q: 'Um assistente de voz é útil quando a internet cai?', a: 'Um assistente na nuvem perde quase todas as funções sem internet. Um pipeline totalmente local do Home Assistant continua controlando dispositivos locais da sua rede, mas perguntas na web, streaming e dispositivos na nuvem param.' },
          { q: 'Qual assistente de voz processa comandos localmente sem assinatura?', a: 'O Home Assistant Assist com Speech-to-Phrase ou Whisper e Piper roda no seu próprio hardware e não exige assinatura. Você precisa de um servidor Home Assistant e de um aparelho com microfone, por exemplo o Voice Preview Edition (US$ 69 sugeridos).' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Montar um assistente de voz totalmente local](/pt/smart-home/local-voice-assistant-smart-home) — como construir o stack local',
          '[Por que uma casa inteligente local supera a nuvem](/pt/smart-home/why-local-smart-home-beats-cloud) — o argumento local mais amplo',
          '[Whisper local + Home Assistant](/pt/smart-home/local-whisper-home-assistant) — voz-para-texto local',
          '[Melhores mini PCs para Home Assistant + IA local](/pt/smart-home/best-mini-pc-home-assistant-local-ai) — hardware para voz local',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Assistentes de Voz Local vs Nuvem: Privacidade, Custo e Capacidade (2026)',
      description: 'Assistentes de voz local vs nuvem 2026: privacidade, custo, precisão, skills e offline comparados. Quando o stack local ganha e quando a nuvem ainda lidera.',
      url: 'https://www.promptquorum.com/pt/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Assistente de voz' }, { '@type': 'Thing', name: 'IA local' }, { '@type': 'Thing', name: 'Privacidade' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    heroImage: '/images/local-vs-cloud-voice-assistant-overview-hero-zh.webp',
    title: '本地对云端的语音助手：隐私、成本与能力（2026）',
    seoTitle: '本地 vs 云端语音助手 2026：隐私、成本与技能的选择',
    intro:
      '本地语音助手在隐私上胜出，且无需订阅；云端助手在开箱即用的成熟度和广泛技能上仍然领先。本决策指南在隐私、成本、准确度、技能、离线运行和投入上，把本地堆栈（Home Assistant Assist + Whisper + 本地 LLM）与云端助手（Alexa、Google）作比较，并说明各自何时胜出。',
    metaDescription:
      '本地对云端语音助手：从隐私、成本、准确度、技能广度和离线能力对比。本地堆栈在隐私保护和无需订阅上胜出，云端在开箱即用成熟度上领先。详解各自何时是更优选择。',
    twitterDescription:
      '本地对云端的语音助手：本地在隐私上胜出且无需订阅，云端在成熟度和技能上领先。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    audience: '在本地与云端语音控制之间做决定的人',
    primaryTerm: 'local vs cloud voice assistant',
    targetKeywords: [
      '本地 对 云端 语音助手',
      '私密语音助手 对 alexa',
      'home assistant 语音 对 alexa',
      '离线 语音助手 对比',
      '替代 alexa 隐私',
    ],
    leadAnswerBlock:
      '**本地语音助手在隐私、离线运行和无需订阅上胜出；Alexa 或 Google 这类云端助手在开箱即用的成熟度和第三方技能广度上仍然胜出。** 要隐私和掌控就选本地，要省心便利就选云端。',
    quickAnswerTop: {
      zh: {
        question: '我该用本地还是云端的语音助手？',
        answer:
          '如果你想要隐私、免订阅和离线运行，就用本地语音助手（Home Assistant Assist + Whisper + Piper + 本地 LLM）。如果你想要最简单的配置和最广泛的第三方技能，并接受你的语音数据在云端处理，就用 Alexa 或 Google 这样的云端助手。',
        bullets: [
          '本地：私密、无费用、可离线、配置更多',
          '云端：最简单、技能最广、成熟，但云端处理',
          '本地准确度取决于你的 Whisper 模型和硬件',
          '云端在广泛第三方技能和零配置上领先',
          '按隐私/掌控对便利来选择',
        ],
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '两种路径', anchor: 'two-approaches' },
      { label: '什么是云端语音助手，你的声音去了哪里', anchor: 'voice-data' },
      { label: '对比', anchor: 'comparison' },
      { label: '支持本地的理由', anchor: 'case-local' },
      { label: '云端仍胜出之处', anchor: 'cloud-wins' },
      { label: '推荐', anchor: 'recommendation' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '本地语音助手在隐私、离线运行和无需订阅上胜出；云端助手在开箱即用的成熟度和第三方技能广度上胜出。' },
      { type: 'plain-terms', content: '像 Alexa 这样的云端语音助手既简单又功能丰富，但会把你的语音发送到公司服务器。本地语音助手在你自己的硬件上运行，因此私密且可离线工作，但需要你自己配置，且第三方“技能”更少。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          '本地（Assist + Whisper + Piper + 本地 LLM）：私密、无需订阅、离线、配置更多',
          '云端（Alexa、Google）：最简单、第三方技能最广、成熟、云端处理',
          '本地准确度取决于你的 Whisper 模型大小和麦克风',
          '云端在零配置和广泛技能上领先；本地在隐私和无需订阅上领先',
          '配 GPU 的迷你 PC 可缩小本地的延迟差距',
          '要隐私和掌控就选本地，要便利就选云端',
        ],
      },
      twoApproaches: {
        id: 'two-approaches',
        title: '两种路径',
        content:
          '**本地助手在你的硬件上运行语音、理解和回应；云端助手则在厂商服务器上运行它们。** 这一个差异决定了各种取舍。',
        items: [
          '**本地：** Home Assistant Assist + Whisper（STT）+ Piper（TTS）+ 可选的本地 LLM——参见[搭建完全本地的语音助手](/zh/smart-home/local-voice-assistant-smart-home)。',
          '**云端：** Alexa 或 Google 在它们的服务器上处理你的语音。',
          '这一选择映照了更广泛的本地对云端决策——参见[为何本地胜过云端](/zh/smart-home/why-local-smart-home-beats-cloud)。',
        ],
      },
      voiceData: {
        id: 'voice-data',
        title: '什么是云端语音助手，你的声音去了哪里',
        content:
          '**云端语音助手在服务商的服务器上识别并回答请求，而不是在音箱里。** 音箱在本地监听唤醒词，之后你说的话会发送给服务商。',
        items: [
          '**Alexa：** 自 2025 年 3 月 28 日起，少数 Echo 机型原有的“Do Not Send Voice Recordings”选项已取消，音频会发往 Amazon 云端（[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)）。“Don\'t save recordings”设置是在处理后删除录音，并不会把音频留在家里 ([Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html))。',
          '**Google：** Gemini for Home 正在音箱和智能屏上取代 Google Assistant，目前为抢先体验；切换后的家庭无法切回（[Google 帮助](https://support.google.com/googlehome/answer/16618650)）。',
          '**Siri：** 请求尽可能在设备上处理，部分会发给 Apple，除非你同意，Apple 不保存音频（[Apple](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)）。',
          '**Home Assistant：** 使用本地语音识别和语音合成时，音频留在你的硬件上；可选的 Home Assistant Link 会把语音发到云端（[Home Assistant](https://www.home-assistant.io/voice-pe/)）。',
          '**减少暴露：** 使用麦克风静音开关，在厂商应用中查看已保存的录音，并检查 Home Assistant 语音流水线使用的引擎。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '对比',
        content:
          '**本地在隐私、无需订阅和离线上胜出；云端在技能和投入上胜出。** 用下表对应你的优先事项。',
        image: '/images/local-vs-cloud-voice-assistant-comparison-zh.svg',
        imageCaption: '本地与云端语音助手在隐私、订阅、准确度、技能、离线和投入上的对比：本地在3项中胜出，云端在3项中胜出。',
        columns: ['标准', '本地 (Assist + Whisper + LLM)', '云端 (Alexa / Google)'],
        rows: [
          { '标准': '隐私', '本地 (Assist + Whisper + LLM)': '设备本地，私密', '云端 (Alexa / Google)': '语音在云端处理' },
          { '标准': '订阅', '本地 (Assist + Whisper + LLM)': '无需订阅', '云端 (Alexa / Google)': '基础免费；AI 套餐另收费' },
          { '标准': '准确度', '本地 (Assist + Whisper + LLM)': '取决于模型/硬件', '云端 (Alexa / Google)': '成熟、一致' },
          { '标准': '技能', '本地 (Assist + Whisper + LLM)': '聚焦家庭控制', '云端 (Alexa / Google)': '广泛第三方技能' },
          { '标准': '离线', '本地 (Assist + Whisper + LLM)': '可离线工作', '云端 (Alexa / Google)': '需要互联网' },
          { '标准': '投入', '本地 (Assist + Whisper + LLM)': '配置更多', '云端 (Alexa / Google)': '即插即用' },
        ],
      },
      caseLocal: {
        id: 'case-local',
        title: '支持本地的隐私与成本理由',
        content:
          '**本地语音把录音留在你的硬件上并避免订阅，这是选择它的最有力理由。** 它在断网时也能工作。',
        items: [
          '没有语音录音被发送给厂商——参见[智能家居隐私风险](/zh/smart-home/smart-home-privacy-risks)。',
          '本地硬件：[Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) 音箱建议零售价为 $69，另需一台 Home Assistant 服务器；无需订阅。',
          '云端套餐：[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence) 在美国非 Prime 会员每月 $19.99，Prime 会员包含在内；[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/) 在美国每月 $10（Standard）或 $20（Advanced）。',
          '小型硬件：Home Assistant 称 [Speech-to-Phrase](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) 在 Raspberry Pi 4 上不到 1 秒，但只认识固定指令；Whisper 在该机约需 8 秒，在 Intel NUC 上不到 1 秒。',
          '为自然语言理解添加本地 LLM——参见[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide)。',
        ],
      },
      cloudWins: {
        id: 'cloud-wins',
        title: '云端仍胜出之处',
        content:
          '**云端助手在零投入配置、稳定准确度和第三方技能广度上仍然胜出。** 如果你想要购物、广泛的应用集成且无需配置，云端领先。',
        items: [
          '开箱即用，无需管理硬件。',
          '超出家庭控制范围的广泛第三方技能生态。',
          '语音识别由厂商运行，无需你挑选或调优模型。',
        ],
      },
      recommendation: {
        id: 'recommendation',
        title: '推荐',
        content:
          '**看重隐私、离线运行或不想订阅就选本地；想要零配置和最广技能就选云端。** 拿不定主意且看重隐私，就用一台迷你 PC 从本地起步。',
        image: '/images/local-vs-cloud-voice-assistant-decision-tree-zh.svg',
        imageCaption: '本地与云端语音助手决策树：隐私/免订阅/离线指向本地，零配置和最广技能指向云端，拿不定主意但偏向隐私的用户从配 GPU 的迷你 PC 本地起步。',
        items: [
          '**隐私 / 离线 / 无费用：** 本地堆栈。',
          '**零配置 / 技能最广：** Alexa 或 Google。',
          '**犹豫但偏向隐私：** 用配 GPU 的迷你 PC 从本地起步——参见[Home Assistant + 本地 AI 的最佳迷你 PC](/zh/smart-home/best-mini-pc-home-assistant-local-ai)。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '现在本地语音和云端一样好吗？', a: '用于家庭控制时可以做到，但取决于语言、语音识别引擎和硬件；部分语言的主要限制是本地语音识别。开箱即用和第三方技能广度上云端仍领先。' },
          { q: '本地语音助手是完全离线的吗？', a: '可以，前提是语音识别、语音合成、对话代理和设备全部在本地。云端语音服务、云端 LLM 或依赖云的设备会重新带来联网需求，从外面远程访问也需要网络。' },
          { q: '成本差异是什么？', a: '本地需要先购买硬件，无需订阅。云端音箱入门价格低；付费 AI 档位是 Alexa+（美国非 Prime 会员每月 $19.99）和 Google Home Premium（美国每月 $10 或 $20）。哪种更省钱取决于你已有的硬件和本来就在付的套餐。' },
          { q: '本地语音需要多少配置投入？', a: '比云端助手多：你要安装 Home Assistant、添加 Whisper 和 Piper、经由 Wyoming 连接，并可选地添加本地 LLM。它更像一个周末项目，而不是点几下，但有完善的文档。' },
          { q: '什么是云端语音助手？', a: '云端语音助手（如 Alexa）在服务商的服务器上处理你说出的请求。音箱主要监听唤醒词，然后把音频通过互联网发出去进行识别和回答。' },
          { q: '带 AI 助手的智能音箱会把我的声音发到云端吗？', a: 'Alexa 会把请求发到 Amazon 云端。Google 音箱同样依赖 Google 服务器。Siri 尽可能在设备上处理，其余发给 Apple。使用本地语音引擎的 Home Assistant 把音频留在家里。' },
          { q: '断网时语音助手还有用吗？', a: '云端助手断网后大部分功能失效。全本地的 Home Assistant 流水线仍能控制家庭网络中的本地设备，但网页问答、流媒体和依赖云的设备会停止工作。' },
          { q: '哪种语音助手能在本地处理指令且无需订阅？', a: '搭配 Speech-to-Phrase 或 Whisper 与 Piper 的 Home Assistant Assist 运行在你自己的硬件上，无需订阅。你需要一台 Home Assistant 服务器和带麦克风的设备，例如 Voice Preview Edition（建议零售价 $69）。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Alexa+](https://www.aboutamazon.com/news/devices/new-alexa-generative-artificial-intelligence)',
          '[Alexa+ international](https://www.aboutamazon.com/news/devices/alexa-plus-international-launch)',
          '[Google Home Premium](https://blog.google/products/google-nest/googe-home-premium-google-ai-pro-subscription/)',
          '[Gemini for Home](https://support.google.com/googlehome/answer/16618650)',
          '[Home Assistant Assist](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/)',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)',
          '[Apple Siri](https://www.apple.com/legal/privacy/data/en/ask-siri-dictation/)',
          '[TechCrunch](https://techcrunch.com/2025/03/15/amazons-echo-will-send-all-voice-recordings-to-the-cloud-starting-march-28)',
          '[Yahoo News](https://www.yahoo.com/news/amazon-ends-feature-that-allowed-some-echo-users-to-withhold-sending-voice-recordings-to-company-185756216.html)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[搭建完全本地的语音助手](/zh/smart-home/local-voice-assistant-smart-home) — 如何搭建本地堆栈',
          '[为何本地智能家居胜过云端](/zh/smart-home/why-local-smart-home-beats-cloud) — 更广泛的本地论据',
          '[本地 Whisper + Home Assistant](/zh/smart-home/local-whisper-home-assistant) — 本地语音转文字',
          '[Home Assistant + 本地 AI 的最佳迷你 PC](/zh/smart-home/best-mini-pc-home-assistant-local-ai) — 本地语音的硬件',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '本地对云端的语音助手：隐私、成本与能力（2026）',
      description: '本地对云端语音助手：从隐私、成本、准确度、技能广度和离线能力对比。本地堆栈在隐私保护和无需订阅上胜出，云端在开箱即用成熟度上领先。详解各自何时是更优选择。',
      url: 'https://www.promptquorum.com/zh/smart-home/local-vs-cloud-voice-assistant',
      inLanguage: 'zh',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: '语音助手' }, { '@type': 'Thing', name: '本地 AI' }, { '@type': 'Thing', name: '隐私' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },
}
