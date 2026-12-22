import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-en.webp',
    title: 'Building a GDPR-Friendly Private Smart Home (EU, 2026)',
    seoTitle: 'GDPR-Friendly Private Smart Home Guide (EU, 2026)',
    intro:
      'A local smart home keeps most processing on your own hardware in your home. That supports GDPR data minimisation and removes cloud vendors as processors for the features that run locally, but it does not make a setup compliant by itself. This EU-focused guide explains how GDPR applies to connected devices, where the household exemption ends, where cloud devices send data, what a local setup still leaves open, and a buyer checklist for a private setup.',
    metaDescription:
      'Build a private smart home with GDPR in mind: what local processing changes, where the household exemption ends, and what stays open. An EU guide.',
    twitterDescription:
      'A local smart home can support GDPR data minimisation, but cloud features, remote access and outdoor cameras can still bring duties back. An EU guide.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience: 'EU homeowners wanting a privacy-friendly smart home',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'gdpr smart home privacy',
      'private smart home eu',
      'gdpr connected devices',
      'data residency smart home',
      'local smart home gdpr',
    ],
    leadAnswerBlock:
      '**A local smart home can support GDPR principles such as data minimisation, because device, voice, and camera data can stay on hardware in your home.** Cloud features, remote access, and cameras that record public space or a neighbour\'s property can still bring GDPR duties back.',
    quickAnswerTop: {
      en: {
        question: 'Is a local smart home GDPR-friendly?',
        answer:
          'It can help, but it is not automatic. Processing device, voice, and camera data on your own hardware supports GDPR data minimisation and avoids a cloud processor for those features. Cloud features, remote access, and cameras that record public space or a neighbour\'s property can still bring GDPR duties back.',
        bullets: [
          'Local processing keeps the features that run locally off vendor servers',
          'Fewer third-party processors, not zero: updates and remote access can still involve vendors',
          'Local voice (Whisper/Piper) avoids cloud voice processing',
          'Cameras that record public space fall outside the household exemption',
          'Security (Art. 32 GDPR) stays your job on a local setup',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'GDPR and the Connected Home', anchor: 'gdpr-home' },
      { label: 'Household Exemption', anchor: 'household-exemption' },
      { label: 'Where Cloud Devices Send Data', anchor: 'cloud-data' },
      { label: 'Data Residency via Local Processing', anchor: 'residency' },
      { label: 'Local Voice and AI', anchor: 'local-voice-ai' },
        { label: 'What a Local Setup Does Not Cover', anchor: 'local-limits' },
      { label: 'EU Buyer Checklist', anchor: 'checklist' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'A local smart home can process device, voice, and camera data on your own hardware, which supports GDPR data minimisation and avoids a cloud processor for those features.' },
      { type: 'plain-terms', content: 'Sending household data to a vendor cloud involves that vendor as a processor or a controller, depending on the service. A local smart home avoids this for the features that run on your own hardware. Remote access, updates, and cloud integrations can still involve outside parties, so check each one.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Local processing keeps device, voice, and camera data on your own hardware for the features that run locally',
          'Without a cloud feature, no vendor processes that data; remote access, updates, and integrations can still involve vendors',
          'Local voice (Whisper + Piper) and a local LLM avoid cloud voice/AI processing',
          'This supports GDPR data minimisation, but it does not make a setup compliant by itself',
          'Cloud devices send personal data to vendor servers, where the vendor acts as a processor or a controller',
          'GDPR excludes purely household use, but cameras that record public space or a neighbour\'s property fall outside that exemption',
          'This guide is general information, not legal advice; ask a data-protection professional about your own situation',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'GDPR and the Connected Home',
        content:
          '**GDPR governs personal data, and a smart home generates plenty: presence, routines, voice, and video.** Where that data is processed determines who is involved and how exposed it is.',
        items: [
          'Smart home data (presence, recordings, footage) is personal data under GDPR.',
          'Cloud processing involves a vendor as processor or controller for that data.',
          'Local processing keeps that data on your hardware, with no external processor for those features.',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: 'When GDPR Applies at Home (Household Exemption)',
        content:
          '**GDPR does not apply to purely personal or household activity (Art. 2(2)(c)), but regulators read that exemption narrowly.** A camera that records beyond your own property, or a cloud service that processes data for its own purposes, brings GDPR duties back into play.',
        items: [
          'Data you process only inside your own home for private purposes can fall under the household exemption.',
          'In Ryneš (C-212/13, 11 December 2014) the CJEU held that a camera continuously recording part of a public space is not a purely household activity. That case was decided under the earlier Directive 95/46/EC; the EDPB guidelines apply the same reasoning under the GDPR.',
          'The EDPB video-device guidelines read the exemption narrowly. Their example is a camera covering a fenced garden: the exemption can apply only if the camera does not extend even partially to a public space or a neighbouring property. See [EDPB Guidelines 3/2019](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-32019-processing-personal-data-through-video_en).',
          'The Irish Data Protection Commission reported 157 complaints in 2024 about recording devices such as domestic CCTV and smart doorbells used by private individuals, and advises that cameras should not capture public footpaths, roadways, or neighbours\' homes and gardens ([DPC case study](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)).',
          'A cloud-device vendor stays bound by GDPR for its own processing (Recital 18 covers those who provide the means for household processing), and facial recognition or other biometric features trigger stricter rules; consult a data-protection professional.',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: 'Where Cloud Devices Send Data',
        content:
          '**Cloud smart home devices can transmit usage data, voice queries, and camera footage to vendor servers, sometimes outside the EU.** Depending on the service, the vendor acts as a processor or as a controller for its own purposes, and transfers outside the EU can raise further questions.',
        items: [
          'Usage and telemetry can flow to vendor analytics systems.',
          'Voice assistants can process recordings in the cloud.',
          'Camera footage can be stored on vendor servers — see [smart home privacy risks](/smart-home/smart-home-privacy-risks).',
          'Where a vendor acts as controller, you can ask for access to your data (Art. 15 GDPR) or its erasure (Art. 17); start with the contact route in the vendor\'s privacy policy.',
        ],
      },
      residency: {
        id: 'residency',
        title: 'Data Residency via Local Processing',
        content:
          '**Local processing keeps data on your own hardware by default: data processed only on-site does not leave your home unless a feature sends it out.** This supports GDPR data-minimisation and storage-limitation principles, and residency questions arise only for the parts that use the cloud.',
        items: [
          'A local hub (Home Assistant) processes automations on-site — see [the complete local smart home guide](/smart-home/local-smart-home-complete-guide).',
          'No cross-border transfer arises from processing that stays on-site; cloud features, remote access, and update checks can still send data out.',
          'You limit data collection to what your setup actually stores and set the retention period yourself.',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: 'Local Voice and AI: No Cloud Processor for Speech',
        content:
          '**Local voice and a local LLM can remove the cloud processor for your speech and home context.** Voice recordings are personal data; they become special-category biometric data under Art. 9 GDPR only when processed to uniquely identify a person.',
        items: [
          'Local Whisper and Piper keep voice processing on-device — see [build a fully local voice assistant](/smart-home/local-voice-assistant-smart-home).',
          'A local LLM via the [Ollama integration](/smart-home/home-assistant-ollama-integration) keeps natural-language processing local.',
          'For private local AI generally, see [what local LLMs are](/local-llms/what-are-local-llms) (cross-cluster).',
          'The French data-protection authority CNIL says in its 2020 white paper on voice assistants (in French) that a device in a private home that exchanges nothing with an outside server can potentially benefit from the household exemption ([CNIL, Livre blanc](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)).',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: 'What a Local Setup Does Not Cover',
        content:
          '**A local setup removes some processors, but not your own duties or every outside connection.** These points stay open.',
        items: [
          'Remote access, update checks, and cloud integrations (a voice service or a cloud backup, for example) can still send data to vendors; review each one.',
          'If GDPR applies to you, for example because a camera covers public space, Art. 32 asks for security measures appropriate to the risk. On a home network that typically includes timely updates, strong credentials, and network separation.',
          'Art. 25 requires controllers to build in data protection by design and by default; when you choose a device, check whether its defaults share data with the vendor.',
          'When device, app, and cloud service come from different companies, Art. 26 (joint controllers) and Art. 28 (processor contracts) can decide who is responsible; the vendor\'s privacy policy should name its role.',
          'Other EU rules apply alongside GDPR: ePrivacy Directive Art. 5(3) covers access to information stored on a device, the [EU Data Act](https://digital-strategy.ec.europa.eu/en/policies/data-act) has applied since 12 September 2025, and Cyber Resilience Act reporting duties for manufacturers apply from 11 September 2026, with the main obligations from 11 December 2027 ([European Commission](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en)).',
        ],
      },
      checklist: {
        id: 'checklist',
        title: 'EU Buyer Checklist',
        content:
          '**Favour local-capable devices, a local hub, and local voice/AI to keep household data on your own hardware where you can.** The table contrasts cloud and local on GDPR-relevant points.',
        columns: ['Factor', 'Cloud device', 'Local setup'],
        rows: [
          { 'Factor': 'Data location', 'Cloud device': 'Vendor data centre', 'Local setup': 'Your home, plus cloud features' },
          { 'Factor': 'Processor', 'Cloud device': 'Vendor (third party)', 'Local setup': 'None for local features' },
          { 'Factor': 'Voice data', 'Cloud device': 'Processed in cloud', 'Local setup': 'On-device (Whisper/Piper)' },
          { 'Factor': 'Typical duties', 'Cloud device': 'Processor terms, transfers', 'Local setup': 'Security, camera scope' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Are smart home devices GDPR-relevant?', a: 'Yes, for the vendors that process the data. Smart home devices generate personal data such as presence, routines, voice, and video. Cloud devices that send it to vendor servers involve a vendor as processor or controller, while your own purely household use is largely outside GDPR (Art. 2(2)(c)).' },
          { q: 'Does local mean there is no processor?', a: 'For features that run entirely on your own hardware, there is no external processor. Remote access, updates, and cloud integrations can still involve vendors, so check each connection. Local processing supports data minimisation, but it does not make a setup compliant by itself.' },
          { q: 'Is voice data a particular GDPR issue?', a: 'Voice recordings are personal data. They count as special-category biometric data under Art. 9 only when used to uniquely identify a person. Cloud assistants process recordings on vendor servers; local speech-to-text (Whisper) and text-to-speech (Piper) keep that processing on-device.' },
          { q: 'Are there EU-hosted smart home options?', a: 'A local-first setup is generally among the stronger privacy options because the features that run locally do not depend on a hosting location. For any cloud features you do use, check where the provider processes data and consult a data-protection professional for your specific needs.' },
          { q: 'Does GDPR apply to my own smart home at all?', a: 'Often not for purely private use: GDPR excludes processing by a natural person in the course of a purely personal or household activity. The exemption is read narrowly, though — it does not cover a vendor that processes your data in its cloud, and it can fall away if a camera records public space or a neighbour\'s property.' },
          { q: 'Can my doorbell or outdoor camera break GDPR?', a: 'It can. Under the CJEU\'s Ryneš ruling (decided under the earlier Directive 95/46/EC) and the EDPB\'s video-device guidelines, a camera that continuously records part of a street or a neighbour\'s property is generally not a household activity, so GDPR duties such as a legal basis, transparency, and retention limits may apply to you. Aim cameras at your own property, mask public areas where possible, and ask your national data-protection authority or a professional.' },
          { q: 'Which GDPR articles matter most for a smart home?', a: 'Mainly Art. 5 (data minimisation, storage limitation) and Art. 28 (processor agreements) once a cloud provider processes your data. A local setup with no external processor reduces these duties considerably, though it does not remove obligations that apply if you record beyond your own property.' },
          { q: 'Can I ask a smart home vendor for my data or its deletion?', a: 'Where a vendor acts as controller for your personal data, Art. 15 GDPR gives you a right of access and Art. 17 a right to erasure under the conditions set there. Start with the contact route in the vendor\'s privacy policy; if that fails, your national data-protection authority can help.' },
          { q: 'How long should camera footage be kept?', a: 'If GDPR applies to your camera, the EDPB guidelines say footage should in most cases (for example vandalism detection) be erased, ideally automatically, after a few days, and the longer the storage period (especially beyond 72 hours), the more justification is needed. A short, automatic deletion window is the safer default.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Smart Home Privacy Risks](/smart-home/smart-home-privacy-risks) — the risks GDPR-friendly setups avoid',
          '[The Complete Guide to a Local Smart Home](/smart-home/local-smart-home-complete-guide) — building the private stack',
          '[Connect Ollama to Home Assistant](/smart-home/home-assistant-ollama-integration) — local AI, no cloud processor',
          '[What Local LLMs Are](/local-llms/what-are-local-llms) — cross-cluster: private local AI',
          '[The EU Data Act and Your Smart Home (2026)](/smart-home/eu-data-act-smart-home-2027) — how the EU Data Act complements GDPR',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Building a GDPR-Friendly Private Smart Home (EU, 2026)',
      description: 'Build a private smart home with GDPR in mind: what local processing changes, where the household exemption ends, and what stays open. An EU guide.',
      url: 'https://www.promptquorum.com/smart-home/private-smart-home-gdpr',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'GDPR' }, { '@type': 'Thing', name: 'Smart home privacy' }, { '@type': 'Thing', name: 'Data residency' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [
        { '@type': 'Question', name: 'Are smart home devices GDPR-relevant?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, for the vendors that process the data. Smart home devices generate personal data such as presence, routines, voice, and video. Cloud devices that send it to vendor servers involve a vendor as processor or controller, while your own purely household use is largely outside GDPR (Art. 2(2)(c)).' } },
        { '@type': 'Question', name: 'Does local mean there is no processor?', acceptedAnswer: { '@type': 'Answer', text: 'For features that run entirely on your own hardware, there is no external processor. Remote access, updates, and cloud integrations can still involve vendors, so check each connection. Local processing supports data minimisation, but it does not make a setup compliant by itself.' } },
        { '@type': 'Question', name: 'Is voice data a particular GDPR issue?', acceptedAnswer: { '@type': 'Answer', text: 'Voice recordings are personal data. They count as special-category biometric data under Art. 9 only when used to uniquely identify a person. Cloud assistants process recordings on vendor servers; local speech-to-text (Whisper) and text-to-speech (Piper) keep that processing on-device.' } },
        { '@type': 'Question', name: 'Are there EU-hosted smart home options?', acceptedAnswer: { '@type': 'Answer', text: 'A local-first setup is generally among the stronger privacy options because the features that run locally do not depend on a hosting location. For any cloud features you do use, check where the provider processes data and consult a data-protection professional for your specific needs.' } },
        { '@type': 'Question', name: 'Does GDPR apply to my own smart home at all?', acceptedAnswer: { '@type': 'Answer', text: 'Often not for purely private use: GDPR excludes processing by a natural person in the course of a purely personal or household activity. The exemption is read narrowly, though — it does not cover a vendor that processes your data in its cloud, and it can fall away if a camera records public space or a neighbour\'s property.' } },
        { '@type': 'Question', name: 'Can my doorbell or outdoor camera break GDPR?', acceptedAnswer: { '@type': 'Answer', text: 'It can. Under the CJEU\'s Ryneš ruling (decided under the earlier Directive 95/46/EC) and the EDPB\'s video-device guidelines, a camera that continuously records part of a street or a neighbour\'s property is generally not a household activity, so GDPR duties such as a legal basis, transparency, and retention limits may apply to you. Aim cameras at your own property, mask public areas where possible, and ask your national data-protection authority or a professional.' } },
        { '@type': 'Question', name: 'Which GDPR articles matter most for a smart home?', acceptedAnswer: { '@type': 'Answer', text: 'Mainly Art. 5 (data minimisation, storage limitation) and Art. 28 (processor agreements) once a cloud provider processes your data. A local setup with no external processor reduces these duties considerably, though it does not remove obligations that apply if you record beyond your own property.' } },
        { '@type': 'Question', name: 'Can I ask a smart home vendor for my data or its deletion?', acceptedAnswer: { '@type': 'Answer', text: 'Where a vendor acts as controller for your personal data, Art. 15 GDPR gives you a right of access and Art. 17 a right to erasure under the conditions set there. Start with the contact route in the vendor\'s privacy policy; if that fails, your national data-protection authority can help.' } },
        { '@type': 'Question', name: 'How long should camera footage be kept?', acceptedAnswer: { '@type': 'Answer', text: 'If GDPR applies to your camera, the EDPB guidelines say footage should in most cases (for example vandalism detection) be erased, ideally automatically, after a few days, and the longer the storage period (especially beyond 72 hours), the more justification is needed. A short, automatic deletion window is the safer default.' } },
      ],
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-ar.webp',
    title: 'بناء منزل ذكي خاص يراعي اللائحة الأوروبية لحماية البيانات ⁨GDPR⁩ (الاتحاد الأوروبي، ⁨2026⁩)',
    seoTitle: 'منزل ذكي خاص يراعي ⁨GDPR⁩ (الاتحاد الأوروبي ⁨2026⁩)',
    intro:
      'يُبقي المنزل الذكي المحلي معظم عمليات المعالجة على أجهزتك الخاصة في منزلك. يدعم هذا مبدأ تقليل البيانات في GDPR ويُخرج مزوّدي السحابة من دور المعالج في الوظائف التي تعمل محليًا، لكنه لا يجعل الإعداد متوافقًا بحد ذاته. يشرح هذا الدليل الموجه للاتحاد الأوروبي كيف تنطبق GDPR على الأجهزة المتصلة، وأين ينتهي استثناء الاستخدام المنزلي، وأين ترسل أجهزة السحابة بياناتها، وما الذي يبقى مفتوحًا في الإعداد المحلي، مع قائمة تحقق للمشتري لإعداد خاص.',
    metaDescription:
      'المنزل الذكي الخاص وGDPR: ما الذي تغيّره المعالجة المحلية، وأين ينتهي استثناء الاستخدام المنزلي، وما يبقى مفتوحًا. دليل للاتحاد الأوروبي.',
    twitterDescription:
      'قد يدعم المنزل الذكي المحلي تقليل البيانات وفق GDPR، لكن ميزات السحابة والوصول عن بُعد والكاميرات الخارجية قد تعيد الالتزامات. دليل للاتحاد الأوروبي.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'أصحاب المنازل في الاتحاد الأوروبي الراغبون في منزل ذكي يراعي الخصوصية',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'gdpr المنزل الذكي الخصوصية',
      'منزل ذكي خاص الاتحاد الأوروبي',
      'gdpr الأجهزة المتصلة',
      'إقامة البيانات المنزل الذكي',
      'منزل ذكي محلي gdpr',
    ],
    leadAnswerBlock:
      '**يمكن للمنزل الذكي المحلي أن يدعم مبادئ GDPR مثل تقليل البيانات، لأن بيانات الأجهزة والصوت والكاميرا يمكن أن تبقى على أجهزة في منزلك.** لكن ميزات السحابة والوصول عن بُعد والكاميرات التي تسجّل مساحة عامة أو ملكية الجار قد تعيد التزامات GDPR.',
    quickAnswerTop: {
      ar: {
        question: 'هل المنزل الذكي المحلي مفيد من ناحية GDPR؟',
        answer:
          'قد يفيد، لكنه ليس تلقائيًا. معالجة بيانات الأجهزة والصوت والكاميرا على أجهزتك الخاصة تدعم تقليل البيانات وفق GDPR وتتجنب معالجًا سحابيًا لهذه الوظائف. لكن ميزات السحابة والوصول عن بُعد والكاميرات التي تسجّل مساحة عامة أو ملكية الجار قد تعيد التزامات GDPR.',
        bullets: [
          'تُبقي المعالجة المحلية الوظائف المحلية بعيدة عن خوادم الموردين',
          'معالجون خارجيون أقل، لا صفر: قد تشمل التحديثات والوصول عن بُعد موردين',
          'يتجنب الصوت المحلي (Whisper/Piper) معالجة الصوت السحابية',
          'الكاميرات التي تسجّل مساحة عامة تقع خارج استثناء الاستخدام المنزلي',
          'يبقى الأمان (المادة 32 من GDPR) مهمتك في الإعداد المحلي',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'GDPR والمنزل المتصل', anchor: 'gdpr-home' },
      { label: 'استثناء الاستخدام المنزلي', anchor: 'household-exemption' },
      { label: 'أين ترسل أجهزة السحابة بياناتها', anchor: 'cloud-data' },
      { label: 'إقامة البيانات عبر المعالجة المحلية', anchor: 'residency' },
      { label: 'الصوت والذكاء الاصطناعي المحليان', anchor: 'local-voice-ai' },
      { label: 'ما لا يغطيه الإعداد المحلي', anchor: 'local-limits' },
      { label: 'قائمة تحقق المشتري في الاتحاد الأوروبي', anchor: 'checklist' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'يمكن للمنزل الذكي المحلي معالجة بيانات الأجهزة والصوت والكاميرا على أجهزتك الخاصة، مما يدعم تقليل البيانات وفق GDPR ويتجنب معالجًا سحابيًا لهذه الوظائف.' },
      { type: 'plain-terms', content: 'إرسال بيانات منزلك إلى سحابة المورد يُدخل ذلك المورد بصفة معالج أو متحكّم بحسب الخدمة. يتجنب المنزل الذكي المحلي ذلك في الوظائف التي تعمل على أجهزتك الخاصة. قد يظل الوصول عن بُعد والتحديثات وتكاملات السحابة تشمل أطرافًا خارجية، لذا تحقق من كل منها.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'تُبقي المعالجة المحلية بيانات الأجهزة والصوت والكاميرا على أجهزتك الخاصة في الوظائف التي تعمل محليًا',
          'بدون ميزة سحابية لا يعالج أي مورد هذه البيانات؛ وقد يظل الوصول عن بُعد والتحديثات والتكاملات تشمل موردين',
          'يتجنب الصوت المحلي (Whisper + Piper) ونموذج اللغة المحلي معالجة الصوت/الذكاء الاصطناعي في السحابة',
          'يدعم هذا تقليل البيانات وفق GDPR، لكنه لا يجعل الإعداد متوافقًا بحد ذاته',
          'ترسل أجهزة السحابة البيانات الشخصية إلى خوادم الموردين، حيث يعمل المورد بصفة معالج أو متحكّم',
          'تستثني ⁨GDPR⁩ الاستخدام المنزلي البحت، لكن الكاميرات التي تسجّل مساحة عامة أو ملكية الجار تقع خارج هذا الاستثناء',
          'هذا الدليل معلومات عامة وليس استشارة قانونية؛ اسأل مختصًا في حماية البيانات عن وضعك الخاص',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'GDPR والمنزل المتصل',
        content:
          '**تحكم لائحة GDPR البيانات الشخصية، والمنزل الذكي يولّد كميات وفيرة منها: بيانات التواجد والروتين اليومي والصوت والفيديو.** يحدد المكان الذي تُعالَج فيه هذه البيانات من المشاركون في ذلك ومدى تعرضها للخطر.',
        items: [
          'تُعدّ بيانات المنزل الذكي (التواجد والتسجيلات واللقطات) بيانات شخصية بموجب GDPR.',
          'تُدخل المعالجة السحابية موردًا يكون، بحسب الخدمة، معالجًا (المادة 28 من GDPR) أو متحكّمًا بحد ذاته.',
          'تُبقي المعالجة المحلية هذه البيانات على أجهزتك، دون معالج خارجي لهذه الوظائف.',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: 'متى تنطبق ⁨GDPR⁩ داخل المنزل (استثناء الاستخدام المنزلي)',
        content:
          '**لا تنطبق ⁨GDPR⁩ على الأنشطة الشخصية أو المنزلية البحتة (المادة 2(2)(c))، لكن الجهات الرقابية تفسّر هذا الاستثناء تفسيراً ضيقاً.** كاميرا تسجّل خارج حدود ملكيتك، أو خدمة سحابية تعالج البيانات لأغراضها الخاصة، تعيدان التزامات ⁨GDPR⁩ إلى الواجهة.',
        items: [
          'البيانات التي تعالجها داخل منزلك فقط لأغراض خاصة قد تندرج تحت استثناء الاستخدام المنزلي.',
          'في قضية Ryneš (C-212/13، 11 ديسمبر 2014) قضت محكمة العدل الأوروبية (CJEU) بأن الكاميرا التي تسجّل باستمرار، ولو جزئيًا، مساحة عامة ليست نشاطًا منزليًا بحتًا. صدر الحكم في ظل التوجيه 95/46/EC، وتطبّق إرشادات EDPB المنطق نفسه على GDPR.',
          'تقرأ إرشادات EDPB بشأن أجهزة الفيديو هذا الاستثناء قراءة ضيقة. ومثالها كاميرا تغطي حديقة مسوّرة: لا ينطبق الاستثناء إلا إذا لم تمتد الكاميرا، ولو جزئيًا، إلى مساحة عامة أو ملكية مجاورة — انظر [إرشادات EDPB 3/2019](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-32019-processing-personal-data-through-video_en).',
          'أفادت هيئة حماية البيانات الأيرلندية (DPC) بتلقي 157 شكوى في 2024 بشأن أجهزة التسجيل مثل كاميرات المراقبة المنزلية وأجراس الأبواب الذكية، وتنصح بعدم تصوير الأرصفة والطرق العامة ولا منازل الجيران وحدائقهم ([دراسة حالة DPC، بالإنجليزية](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)).',
          'يبقى مصنّع الجهاز السحابي ملزمًا بـ GDPR فيما يخص معالجته الخاصة (تشمل الفقرة التمهيدية 18 من يوفّر وسائل المعالجة للأنشطة المنزلية)، وتخضع ميزات التعرف على الوجه أو غيرها من الميزات البيومترية لقواعد أشد؛ استشر مختصًا في حماية البيانات.',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: 'أين ترسل أجهزة السحابة بياناتها',
        content:
          '**قد تنقل أجهزة المنزل الذكي السحابية بيانات الاستخدام واستعلامات الصوت ولقطات الكاميرا إلى خوادم الموردين، وأحيانًا خارج الاتحاد الأوروبي.** بحسب الخدمة، يعمل المورد معالجًا أو متحكّمًا لأغراضه الخاصة، وقد يثير النقل خارج الاتحاد الأوروبي تساؤلات إضافية.',
        items: [
          'قد تتدفق بيانات الاستخدام والقياس عن بُعد إلى أنظمة تحليلات الموردين.',
          'قد تعالج المساعدات الصوتية التسجيلات في السحابة.',
          'قد تُخزَّن لقطات الكاميرا على خوادم الموردين — راجع [مخاطر الخصوصية في المنزل الذكي](/ar/smart-home/smart-home-privacy-risks).',
          'عندما يكون المورد هو المتحكّم، يمكنك طلب الاطلاع على بياناتك (المادة 15 من GDPR) أو محوها (المادة 17)؛ ابدأ بقناة الاتصال في سياسة الخصوصية لدى المورد.',
        ],
      },
      residency: {
        id: 'residency',
        title: 'إقامة البيانات عبر المعالجة المحلية',
        content:
          '**تُبقي المعالجة المحلية البيانات على أجهزتك الخاصة افتراضيًا: ما يُعالَج في الموقع فقط لا يغادر منزلك ما لم ترسله ميزة ما إلى الخارج.** يدعم هذا مبدأي تقليل البيانات وتحديد مدة التخزين في GDPR، ولا تنشأ تساؤلات الإقامة إلا في الأجزاء التي تستخدم السحابة.',
        items: [
          'يعالج المركز المحلي (Home Assistant) عمليات الأتمتة في الموقع — راجع [الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide).',
          'لا ينشأ نقل عابر للحدود من معالجة تبقى في الموقع؛ لكن ميزات السحابة والوصول عن بُعد وفحوصات التحديث قد ترسل بيانات إلى الخارج.',
          'تحصر جمع البيانات فيما يخزّنه إعدادك فعلًا، وتحدد مدة الاحتفاظ بنفسك.',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: 'الصوت والذكاء الاصطناعي المحليان: بلا معالج سحابي لكلامك',
        content:
          '**قد يزيل الصوت المحلي ونموذج اللغة المحلي المعالج السحابي لكلامك وسياق منزلك.** التسجيلات الصوتية بيانات شخصية؛ ولا تصبح بيانات بيومترية من الفئة الخاصة بموجب المادة 9 من GDPR إلا عندما تُعالَج لتحديد هوية شخص تحديدًا فريدًا.',
        items: [
          'يُبقي Whisper وPiper المحليان معالجة الصوت على الجهاز — راجع [بناء مساعد صوتي محلي بالكامل](/ar/smart-home/local-voice-assistant-smart-home).',
          'يُبقي نموذج اللغة المحلي عبر [تكامل Ollama](/ar/smart-home/home-assistant-ollama-integration) معالجة اللغة الطبيعية محلية.',
          'للاطلاع على الذكاء الاصطناعي المحلي الخاص بشكل عام، راجع [ما هي نماذج اللغة المحلية](/ar/local-llms/what-are-local-llms) (عبر المجموعات).',
          'تذكر هيئة حماية البيانات الفرنسية CNIL في كتابها الأبيض لعام 2020 عن المساعدات الصوتية (بالفرنسية) أن الجهاز الموجود في سكن خاص والذي لا يتبادل شيئًا مع خادم خارجي قد يستفيد، من حيث المبدأ، من استثناء الاستخدام المنزلي ([CNIL، الكتاب الأبيض](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)).',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: 'ما لا يغطيه الإعداد المحلي',
        content:
          '**يُزيل الإعداد المحلي بعض المعالجين، لكنه لا يُزيل التزاماتك الخاصة ولا كل الاتصالات الخارجية.** تبقى هذه النقاط مفتوحة.',
        items: [
          'قد يظل الوصول عن بُعد وفحوصات التحديث وتكاملات السحابة (مثل خدمة صوتية أو نسخ احتياطي سحابي) ترسل بيانات إلى الموردين؛ تحقق من كل منها.',
          'إذا انطبقت GDPR عليك، مثلًا لأن كاميرا تغطي مساحة عامة، فإن المادة 32 تتطلب تدابير أمنية تناسب المخاطر. وفي الشبكة المنزلية يشمل ذلك عادةً التحديثات في وقتها وبيانات اعتماد قوية وفصل الشبكات.',
          'تلزم المادة 25 المتحكّمين بحماية البيانات بحكم التصميم والإعدادات الافتراضية؛ عند اختيار جهاز، تحقق مما إذا كانت إعداداته الافتراضية تشارك البيانات مع المورد.',
          'عندما يأتي الجهاز والتطبيق والخدمة السحابية من شركات مختلفة، قد تحدد المادة 26 (المتحكّمون المشتركون) والمادة 28 (عقود المعالجين) من المسؤول عن ماذا؛ ويجب أن تذكر سياسة خصوصية المورد دوره.',
          'تنطبق قواعد أوروبية أخرى إلى جانب GDPR: تتناول المادة 5(3) من توجيه ePrivacy الوصول إلى المعلومات المخزّنة على الجهاز، و[قانون البيانات الأوروبي](https://digital-strategy.ec.europa.eu/en/policies/data-act) مطبّق منذ 12 سبتمبر 2025، وتنطبق التزامات الإبلاغ في قانون المرونة السيبرانية على المصنّعين منذ 11 سبتمبر 2026، وتسري الالتزامات الرئيسية في 11 ديسمبر 2027 ([المفوضية الأوروبية](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en)).',
        ],
      },
      checklist: {
        id: 'checklist',
        title: 'قائمة تحقق المشتري في الاتحاد الأوروبي',
        content:
          '**فضّل الأجهزة ذات القدرة المحلية والمركز المحلي والصوت/الذكاء الاصطناعي المحليين للحفاظ على بيانات منزلك على أجهزتك الخاصة قدر الإمكان.** يُقارن الجدول بين السحابة والمحلي على النقاط ذات الصلة بـ GDPR.',
        columns: ['العامل', 'جهاز السحابة', 'الإعداد المحلي'],
        rows: [
          { 'العامل': 'موقع البيانات', 'جهاز السحابة': 'مركز بيانات المورد', 'الإعداد المحلي': 'منزلك، مع ميزات السحابة' },
          { 'العامل': 'المعالج', 'جهاز السحابة': 'المورد (طرف ثالث)', 'الإعداد المحلي': 'لا يوجد في الوظائف المحلية' },
          { 'العامل': 'بيانات الصوت', 'جهاز السحابة': 'مُعالَجة في السحابة', 'الإعداد المحلي': 'على الجهاز (Whisper/Piper)' },
          { 'العامل': 'الالتزامات المعتادة', 'جهاز السحابة': 'عقد المعالج، النقل', 'الإعداد المحلي': 'الأمان، نطاق الكاميرا' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل أجهزة المنزل الذكي ذات صلة بـ GDPR؟', a: 'نعم، بالنسبة إلى الموردين الذين يعالجون البيانات. تولّد أجهزة المنزل الذكي بيانات شخصية مثل بيانات التواجد والروتين والصوت والفيديو. وأجهزة السحابة التي ترسلها إلى خوادم الموردين تُدخل موردًا بصفة معالج أو متحكّم، بينما يقع استخدامك المنزلي البحت في معظمه خارج GDPR (المادة 2(2)(c)).' },
          { q: 'هل يعني المحلي غياب المعالج؟', a: 'بالنسبة إلى الوظائف التي تعمل بالكامل على أجهزتك الخاصة لا يوجد معالج خارجي. لكن الوصول عن بُعد والتحديثات وتكاملات السحابة قد تظل تشمل موردين، لذا تحقق من كل اتصال. تدعم المعالجة المحلية تقليل البيانات، لكنها لا تجعل الإعداد متوافقًا بحد ذاتها.' },
          { q: 'هل تُمثل بيانات الصوت مشكلة خاصة في GDPR؟', a: 'التسجيلات الصوتية بيانات شخصية. وتُعدّ بيانات بيومترية من الفئة الخاصة (المادة 9) فقط عندما تُستخدم لتحديد هوية شخص تحديدًا فريدًا. تعالج المساعدات السحابية التسجيلات على خوادم الموردين؛ ويُبقي استخدام الكلام إلى نص (Whisper) والنص إلى كلام (Piper) محليًا هذه المعالجة على الجهاز.' },
          { q: 'هل توجد خيارات منزل ذكي مُستضافة في الاتحاد الأوروبي؟', a: 'يُعدّ الإعداد المحلي أولًا عمومًا من خيارات الخصوصية الأقوى، لأن الوظائف التي تعمل محليًا لا تعتمد على موقع استضافة. لأي ميزات سحابية تستخدمها، تحقق من مكان معالجة المزود للبيانات واستشر متخصصًا في حماية البيانات لاحتياجاتك الخاصة.' },
          { q: 'هل تنطبق ⁨GDPR⁩ على منزلي الذكي أصلاً؟', a: 'غالباً لا في الاستخدام الخاص البحت: تستثني ⁨GDPR⁩ المعالجة التي يجريها شخص طبيعي في سياق نشاط شخصي أو منزلي بحت. لكن الاستثناء يُفسَّر تفسيراً ضيقاً — فهو لا يشمل الشركة التي تعالج بياناتك في سحابتها، وقد يسقط إذا سجّلت كاميرا مساحة عامة أو ملكية الجار.' },
          { q: 'هل يمكن أن تخالف كاميرا الباب أو الكاميرا الخارجية GDPR؟', a: 'يمكن ذلك. وفق حكم Ryneš الصادر عن CJEU (في ظل التوجيه 95/46/EC) وإرشادات EDPB بشأن أجهزة الفيديو، فإن الكاميرا التي تسجّل باستمرار جزءًا من الشارع أو ملكية الجار ليست عادةً نشاطًا منزليًا، وقد تسري عليك التزامات GDPR مثل الأساس القانوني والشفافية ومدد الاحتفاظ. وجّه الكاميرات نحو ملكيتك، وأخفِ المناطق العامة قدر الإمكان، واسأل هيئة حماية البيانات في بلدك أو مختصًا.' },
          { q: 'ما مواد ⁨GDPR⁩ الأهم للمنزل الذكي؟', a: 'أساساً المادة 5 (تقليل البيانات، تحديد مدة التخزين) والمادة 28 (عقود المعالِج) متى عالج مزوّد سحابي بياناتك. يخفّف الإعداد المحلي دون معالج خارجي هذه الالتزامات كثيراً، لكنه لا يلغي الالتزامات التي تسري إذا سجّلت خارج حدود ملكيتك.' },
          { q: 'هل يمكنني أن أطلب من مورد المنزل الذكي بياناتي أو محوها؟', a: 'عندما يكون المورد متحكّمًا في بياناتك الشخصية، تمنحك المادة 15 من GDPR حق الاطلاع، وتمنحك المادة 17 حق المحو وفق الشروط الواردة فيها. ابدأ بقناة الاتصال في سياسة الخصوصية لديه؛ وإن لم يُجدِ ذلك فقد تساعدك هيئة حماية البيانات في بلدك.' },
          { q: 'كم ينبغي الاحتفاظ بتسجيلات الكاميرا؟', a: 'إذا انطبقت GDPR على كاميرتك، فتشير إرشادات EDPB إلى أنه في معظم الحالات (مثل رصد التخريب) ينبغي محو التسجيلات، ويفضَّل أن يتم ذلك تلقائيًا، بعد بضعة أيام، وأنه كلما طالت مدة التخزين (خصوصًا بعد 72 ساعة) لزم مزيد من التبرير. نافذة محو قصيرة وتلقائية هي الإعداد الافتراضي الأكثر أمانًا.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مخاطر الخصوصية في المنزل الذكي](/ar/smart-home/smart-home-privacy-risks) — المخاطر التي تتجنبها الإعدادات التي تراعي GDPR',
          '[الدليل الكامل للمنزل الذكي المحلي](/ar/smart-home/local-smart-home-complete-guide) — بناء المكدس الخاص',
          '[ربط Ollama بـ Home Assistant](/ar/smart-home/home-assistant-ollama-integration) — ذكاء اصطناعي محلي، بلا معالج سحابي',
          '[ما هي نماذج اللغة المحلية](/ar/local-llms/what-are-local-llms) — عبر المجموعات: ذكاء اصطناعي محلي خاص',
          '[قانون البيانات الأوروبي ومنزلك الذكي (2026)](/ar/smart-home/eu-data-act-smart-home-2027) — كيف يكمّل قانون البيانات نظام GDPR',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'بناء منزل ذكي خاص يراعي اللائحة الأوروبية لحماية البيانات GDPR (الاتحاد الأوروبي، 2026)',
      description: 'المنزل الذكي الخاص وGDPR: ما الذي تغيّره المعالجة المحلية، وأين ينتهي استثناء الاستخدام المنزلي، وما يبقى مفتوحًا. دليل للاتحاد الأوروبي.',
      url: 'https://www.promptquorum.com/ar/smart-home/private-smart-home-gdpr',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'GDPR' }, { '@type': 'Thing', name: 'خصوصية المنزل الذكي' }, { '@type': 'Thing', name: 'إقامة البيانات' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        { '@type': 'Question', name: 'هل أجهزة المنزل الذكي ذات صلة بـ GDPR؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم، بالنسبة إلى الموردين الذين يعالجون البيانات. تولّد أجهزة المنزل الذكي بيانات شخصية مثل بيانات التواجد والروتين والصوت والفيديو. وأجهزة السحابة التي ترسلها إلى خوادم الموردين تُدخل موردًا بصفة معالج أو متحكّم، بينما يقع استخدامك المنزلي البحت في معظمه خارج GDPR (المادة 2(2)(c)).' } },
        { '@type': 'Question', name: 'هل يعني المحلي غياب المعالج؟', acceptedAnswer: { '@type': 'Answer', text: 'بالنسبة إلى الوظائف التي تعمل بالكامل على أجهزتك الخاصة لا يوجد معالج خارجي. لكن الوصول عن بُعد والتحديثات وتكاملات السحابة قد تظل تشمل موردين، لذا تحقق من كل اتصال. تدعم المعالجة المحلية تقليل البيانات، لكنها لا تجعل الإعداد متوافقًا بحد ذاتها.' } },
        { '@type': 'Question', name: 'هل تُمثل بيانات الصوت مشكلة خاصة في GDPR؟', acceptedAnswer: { '@type': 'Answer', text: 'التسجيلات الصوتية بيانات شخصية. وتُعدّ بيانات بيومترية من الفئة الخاصة (المادة 9) فقط عندما تُستخدم لتحديد هوية شخص تحديدًا فريدًا. تعالج المساعدات السحابية التسجيلات على خوادم الموردين؛ ويُبقي استخدام الكلام إلى نص (Whisper) والنص إلى كلام (Piper) محليًا هذه المعالجة على الجهاز.' } },
        { '@type': 'Question', name: 'هل توجد خيارات منزل ذكي مُستضافة في الاتحاد الأوروبي؟', acceptedAnswer: { '@type': 'Answer', text: 'يُعدّ الإعداد المحلي أولًا عمومًا من خيارات الخصوصية الأقوى، لأن الوظائف التي تعمل محليًا لا تعتمد على موقع استضافة. لأي ميزات سحابية تستخدمها، تحقق من مكان معالجة المزود للبيانات واستشر متخصصًا في حماية البيانات لاحتياجاتك الخاصة.' } },
        { '@type': 'Question', name: 'هل تنطبق ⁨GDPR⁩ على منزلي الذكي أصلاً؟', acceptedAnswer: { '@type': 'Answer', text: 'غالباً لا في الاستخدام الخاص البحت: تستثني ⁨GDPR⁩ المعالجة التي يجريها شخص طبيعي في سياق نشاط شخصي أو منزلي بحت. لكن الاستثناء يُفسَّر تفسيراً ضيقاً — فهو لا يشمل الشركة التي تعالج بياناتك في سحابتها، وقد يسقط إذا سجّلت كاميرا مساحة عامة أو ملكية الجار.' } },
        { '@type': 'Question', name: 'هل يمكن أن تخالف كاميرا الباب أو الكاميرا الخارجية GDPR؟', acceptedAnswer: { '@type': 'Answer', text: 'يمكن ذلك. وفق حكم Ryneš الصادر عن CJEU (في ظل التوجيه 95/46/EC) وإرشادات EDPB بشأن أجهزة الفيديو، فإن الكاميرا التي تسجّل باستمرار جزءًا من الشارع أو ملكية الجار ليست عادةً نشاطًا منزليًا، وقد تسري عليك التزامات GDPR مثل الأساس القانوني والشفافية ومدد الاحتفاظ. وجّه الكاميرات نحو ملكيتك، وأخفِ المناطق العامة قدر الإمكان، واسأل هيئة حماية البيانات في بلدك أو مختصًا.' } },
        { '@type': 'Question', name: 'ما مواد ⁨GDPR⁩ الأهم للمنزل الذكي؟', acceptedAnswer: { '@type': 'Answer', text: 'أساساً المادة 5 (تقليل البيانات، تحديد مدة التخزين) والمادة 28 (عقود المعالِج) متى عالج مزوّد سحابي بياناتك. يخفّف الإعداد المحلي دون معالج خارجي هذه الالتزامات كثيراً، لكنه لا يلغي الالتزامات التي تسري إذا سجّلت خارج حدود ملكيتك.' } },
        { '@type': 'Question', name: 'هل يمكنني أن أطلب من مورد المنزل الذكي بياناتي أو محوها؟', acceptedAnswer: { '@type': 'Answer', text: 'عندما يكون المورد متحكّمًا في بياناتك الشخصية، تمنحك المادة 15 من GDPR حق الاطلاع، وتمنحك المادة 17 حق المحو وفق الشروط الواردة فيها. ابدأ بقناة الاتصال في سياسة الخصوصية لديه؛ وإن لم يُجدِ ذلك فقد تساعدك هيئة حماية البيانات في بلدك.' } },
        { '@type': 'Question', name: 'كم ينبغي الاحتفاظ بتسجيلات الكاميرا؟', acceptedAnswer: { '@type': 'Answer', text: 'إذا انطبقت GDPR على كاميرتك، فتشير إرشادات EDPB إلى أنه في معظم الحالات (مثل رصد التخريب) ينبغي محو التسجيلات، ويفضَّل أن يتم ذلك تلقائيًا، بعد بضعة أيام، وأنه كلما طالت مدة التخزين (خصوصًا بعد 72 ساعة) لزم مزيد من التبرير. نافذة محو قصيرة وتلقائية هي الإعداد الافتراضي الأكثر أمانًا.' } },
      ],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-de.webp',
    title: 'Ein DSGVO-freundliches privates Smart Home bauen (EU, 2026)',
    seoTitle: 'DSGVO-freundliches privates Smart Home (EU 2026)',
    intro:
      'Ein lokales Smart Home hält den Großteil der Verarbeitung auf Ihrer eigenen Hardware zu Hause. Das unterstützt die DSGVO-Datenminimierung und entfernt Cloud-Anbieter als Auftragsverarbeiter für die Funktionen, die lokal laufen – ein Setup wird dadurch aber nicht von selbst rechtskonform. Dieser EU-Leitfaden erklärt, wie die DSGVO auf vernetzte Geräte anwendbar ist, wo die Haushaltsausnahme endet, wohin Cloud-Geräte Daten senden, was ein lokales Setup offen lässt, und bietet eine Kauf-Checkliste für ein privates Setup.',
    metaDescription:
      'Datenschutz im Smart Home: Was lokale Verarbeitung ändert, wo die Haushaltsausnahme der DSGVO endet und was offen bleibt. EU-Leitfaden mit Checkliste.',
    twitterDescription:
      'Ein lokales Smart Home kann die DSGVO-Datenminimierung unterstützen, doch Cloud-Funktionen, Fernzugriff und Außenkameras können Pflichten zurückbringen. Ein EU-Leitfaden.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'EU-Haushalte, die ein datenschutzfreundliches Smart Home wollen',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'dsgvo smart home datenschutz',
      'privates smart home eu',
      'dsgvo vernetzte geräte',
      'datenresidenz smart home',
      'lokales smart home dsgvo',
    ],
    leadAnswerBlock:
      '**Ein lokales Smart Home kann DSGVO-Prinzipien wie Datenminimierung unterstützen, weil Geräte-, Sprach- und Kameradaten auf Hardware in Ihrem Zuhause bleiben können.** Cloud-Funktionen, Fernzugriff und Kameras, die öffentlichen Raum oder ein Nachbargrundstück erfassen, können DSGVO-Pflichten dennoch zurückbringen.',
    quickAnswerTop: {
      de: {
        question: 'Ist ein lokales Smart Home DSGVO-freundlich?',
        answer:
          'Es kann helfen, ist aber kein Automatismus. Wer Geräte-, Sprach- und Kameradaten auf der eigenen Hardware verarbeitet, unterstützt die DSGVO-Datenminimierung und vermeidet für diese Funktionen einen Cloud-Auftragsverarbeiter. Cloud-Funktionen, Fernzugriff und Kameras, die öffentlichen Raum oder ein Nachbargrundstück erfassen, können DSGVO-Pflichten dennoch zurückbringen.',
        bullets: [
          'Lokale Verarbeitung hält die lokal laufenden Funktionen von Hersteller-Servern fern',
          'Weniger Auftragsverarbeiter, nicht null: Updates und Fernzugriff können Hersteller einbeziehen',
          'Lokale Sprache (Whisper/Piper) vermeidet Cloud-Sprachverarbeitung',
          'Kameras, die öffentlichen Raum erfassen, fallen nicht unter die Haushaltsausnahme',
          'Sicherheit (Art. 32 DSGVO) bleibt bei einem lokalen Setup Ihre Aufgabe',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'DSGVO und das vernetzte Zuhause', anchor: 'gdpr-home' },
      { label: 'Haushaltsausnahme', anchor: 'household-exemption' },
      { label: 'Wohin Cloud-Geräte Daten senden', anchor: 'cloud-data' },
      { label: 'Datenresidenz durch lokale Verarbeitung', anchor: 'residency' },
      { label: 'Lokale Sprache und KI', anchor: 'local-voice-ai' },
      { label: 'Was ein lokales Setup nicht abdeckt', anchor: 'local-limits' },
      { label: 'EU-Käufer-Checkliste', anchor: 'checklist' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ein lokales Smart Home kann Geräte-, Sprach- und Kameradaten auf Ihrer eigenen Hardware verarbeiten, was die DSGVO-Datenminimierung unterstützt und für diese Funktionen einen Cloud-Auftragsverarbeiter vermeidet.' },
      { type: 'plain-terms', content: 'Wer Haushaltsdaten an die Cloud eines Herstellers sendet, bezieht diesen Hersteller je nach Dienst als Auftragsverarbeiter oder als Verantwortlichen ein. Ein lokales Smart Home vermeidet das für die Funktionen, die auf eigener Hardware laufen. Fernzugriff, Updates und Cloud-Integrationen können weiterhin Dritte einbeziehen – prüfen Sie jede einzelne.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Lokale Verarbeitung hält Geräte-, Sprach- und Kameradaten für die lokal laufenden Funktionen auf Ihrer eigenen Hardware',
          'Ohne Cloud-Funktion verarbeitet kein Hersteller diese Daten; Fernzugriff, Updates und Integrationen können Hersteller weiterhin einbeziehen',
          'Lokale Sprache (Whisper + Piper) und ein lokales LLM vermeiden Cloud-Sprach-/KI-Verarbeitung',
          'Das unterstützt die DSGVO-Datenminimierung, macht ein Setup aber nicht von selbst rechtskonform',
          'Cloud-Geräte senden personenbezogene Daten an Hersteller-Server, wo der Hersteller als Auftragsverarbeiter oder Verantwortlicher agiert',
          'Die DSGVO nimmt rein private Nutzung aus, doch Kameras, die öffentlichen Raum oder Nachbargrundstücke erfassen, fallen nicht unter diese Ausnahme',
          'Dieser Leitfaden ist allgemeine Information und keine Rechtsberatung; fragen Sie für Ihre eigene Situation eine Datenschutz-Fachperson',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'DSGVO und das vernetzte Zuhause',
        content:
          '**Die DSGVO regelt personenbezogene Daten, und ein Smart Home erzeugt davon reichlich: Anwesenheit, Routinen, Sprache und Video.** Wo diese Daten verarbeitet werden, bestimmt, wer beteiligt und wie exponiert sie sind.',
        items: [
          'Smart-Home-Daten (Anwesenheit, Aufnahmen, Aufzeichnungen) sind personenbezogene Daten nach der DSGVO.',
          'Cloud-Verarbeitung bezieht einen Hersteller ein, der je nach Dienst Auftragsverarbeiter (Art. 28 DSGVO) oder eigener Verantwortlicher ist.',
          'Lokale Verarbeitung hält diese Daten auf Ihrer Hardware, ohne externen Verarbeiter für diese Funktionen.',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: 'Wann die DSGVO im Zuhause gilt (Haushaltsausnahme)',
        content:
          '**Die DSGVO gilt nicht für die Verarbeitung durch natürliche Personen zu ausschließlich persönlichen oder familiären Tätigkeiten (Art. 2 Abs. 2 lit. c), doch die Aufsichtsbehörden legen diese Ausnahme eng aus.** Eine Kamera, die über Ihr eigenes Grundstück hinaus aufzeichnet, oder ein Cloud-Dienst, der Daten für eigene Zwecke verarbeitet, bringt DSGVO-Pflichten wieder ins Spiel.',
        items: [
          'Daten, die Sie nur innerhalb Ihres Zuhauses zu privaten Zwecken verarbeiten, können unter die Haushaltsausnahme fallen.',
          'Im Urteil Ryneš (C-212/13, 11. Dezember 2014) hat der EuGH entschieden, dass eine Kamera, die dauerhaft auch nur teilweise den öffentlichen Raum erfasst, keine rein familiäre Tätigkeit ist. Das Urteil erging noch zur Richtlinie 95/46/EG; die EDSA-Leitlinien übertragen die Überlegungen auf die DSGVO.',
          'Die Leitlinien des EDSA zu Videogeräten legen die Ausnahme eng aus. Ihr Beispiel ist eine Kamera, die einen eingezäunten Garten erfasst: Die Ausnahme kann nur greifen, wenn die Kamera auch nicht teilweise den öffentlichen Raum oder ein Nachbargrundstück erfasst – siehe [EDSA-Leitlinien 3/2019](https://www.edpb.europa.eu/documents/guideline/guidelines-32019-on-processing-of-personal-data-through-video-devices_de).',
          'Die irische Datenschutzbehörde (DPC) meldete für 2024 insgesamt 157 Beschwerden über Aufnahmegeräte wie private Überwachungskameras und smarte Türklingeln und rät, öffentliche Gehwege, Straßen sowie Häuser und Gärten von Nachbarn nicht zu erfassen ([DPC-Fallstudie, englisch](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)).',
          'Der Hersteller eines Cloud-Geräts bleibt für seine eigene Verarbeitung an die DSGVO gebunden (Erwägungsgrund 18 erfasst auch, wer die Mittel für die Verarbeitung zu familiären Tätigkeiten bereitstellt); Gesichtserkennung oder andere biometrische Funktionen unterliegen strengeren Regeln – wenden Sie sich an eine Datenschutz-Fachperson.',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: 'Wohin Cloud-Geräte Daten senden',
        content:
          '**Cloud-Smart-Home-Geräte können Nutzungsdaten, Sprachanfragen und Kameraaufnahmen an Hersteller-Server übertragen, manchmal außerhalb der EU.** Je nach Dienst handelt der Hersteller als Auftragsverarbeiter oder als Verantwortlicher für eigene Zwecke; Übermittlungen außerhalb der EU können weitere Fragen aufwerfen.',
        items: [
          'Nutzungs- und Telemetriedaten können in die Analysesysteme des Herstellers fließen.',
          'Sprachassistenten können Aufnahmen in der Cloud verarbeiten.',
          'Kameraaufnahmen können auf Hersteller-Servern gespeichert werden – siehe [Smart-Home-Datenschutzrisiken](/de/smart-home/smart-home-privacy-risks).',
          'Ist ein Hersteller Verantwortlicher, können Sie Auskunft über Ihre Daten (Art. 15 DSGVO) oder deren Löschung (Art. 17) verlangen; beginnen Sie mit dem Kontaktweg in der Datenschutzerklärung des Herstellers.',
        ],
      },
      residency: {
        id: 'residency',
        title: 'Datenresidenz durch lokale Verarbeitung',
        content:
          '**Lokale Verarbeitung hält Daten standardmäßig auf Ihrer eigenen Hardware: Was nur vor Ort verarbeitet wird, verlässt Ihr Zuhause nicht, es sei denn, eine Funktion sendet es hinaus.** Das unterstützt die DSGVO-Prinzipien Datenminimierung und Speicherbegrenzung; Fragen zur Datenresidenz stellen sich nur für die Teile, die die Cloud nutzen.',
        items: [
          'Ein lokaler Hub (Home Assistant) verarbeitet Automatisierungen vor Ort – siehe [der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide).',
          'Aus Verarbeitung, die vor Ort bleibt, entsteht keine grenzüberschreitende Übermittlung; Cloud-Funktionen, Fernzugriff und Update-Abfragen können dennoch Daten senden.',
          'Sie begrenzen die Datenerhebung auf das, was Ihr Setup tatsächlich speichert, und legen die Aufbewahrungsdauer selbst fest.',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: 'Lokale Sprache und KI: kein Cloud-Verarbeiter für Sprache',
        content:
          '**Lokale Sprache und ein lokales LLM können den Cloud-Verarbeiter für Ihre Sprache und Ihren Wohnkontext entfernen.** Sprachaufnahmen sind personenbezogene Daten; nach Art. 9 DSGVO werden sie nur dann zu einer besonderen Kategorie (biometrische Daten), wenn sie zur eindeutigen Identifizierung einer Person verarbeitet werden.',
        items: [
          'Lokales Whisper und Piper halten die Sprachverarbeitung auf dem Gerät – siehe [einen vollständig lokalen Sprachassistenten bauen](/de/smart-home/local-voice-assistant-smart-home).',
          'Ein lokales LLM über die [Ollama-Anbindung](/de/smart-home/home-assistant-ollama-integration) hält die natürlichsprachliche Verarbeitung lokal.',
          'Für private lokale KI allgemein siehe [was lokale LLMs sind](/de/local-llms/what-are-local-llms) (clusterübergreifend).',
          'Die französische Aufsichtsbehörde CNIL schreibt in ihrem Weißbuch zu Sprachassistenten von 2020 (auf Französisch), dass ein Gerät in einer Privatwohnung, das nichts an einen externen Server übermittelt, potenziell von der Haushaltsausnahme profitieren kann ([CNIL, Livre blanc](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)).',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: 'Was ein lokales Setup nicht abdeckt',
        content:
          '**Ein lokales Setup entfernt einige Auftragsverarbeiter, aber nicht Ihre eigenen Pflichten oder jede externe Verbindung.** Diese Punkte bleiben offen.',
        items: [
          'Fernzugriff, Update-Abfragen und Cloud-Integrationen (etwa ein Sprachdienst oder ein Cloud-Backup) können weiterhin Daten an Hersteller senden; prüfen Sie jede einzelne.',
          'Gilt die DSGVO für Sie, etwa weil eine Kamera öffentlichen Raum erfasst, verlangt Art. 32 Sicherheitsmaßnahmen, die dem Risiko angemessen sind. In einem Heimnetz gehören dazu typischerweise zeitnahe Updates, starke Zugangsdaten und Netzwerktrennung.',
          'Art. 25 verpflichtet Verantwortliche zu Datenschutz durch Technikgestaltung und durch datenschutzfreundliche Voreinstellungen; prüfen Sie bei der Gerätewahl, ob die Voreinstellungen Daten an den Hersteller weitergeben.',
          'Stammen Gerät, App und Cloud-Dienst von verschiedenen Unternehmen, können Art. 26 (gemeinsam Verantwortliche) und Art. 28 (Auftragsverarbeitung) die Zuständigkeit klären; die Datenschutzerklärung des Herstellers sollte seine Rolle nennen.',
          'Neben der DSGVO gelten weitere EU-Regeln: Art. 5 Abs. 3 der ePrivacy-Richtlinie betrifft den Zugriff auf Informationen, die auf einem Gerät gespeichert sind, der [EU Data Act](https://digital-strategy.ec.europa.eu/de/policies/data-act) gilt seit dem 12. September 2025, und die Meldepflichten des Cyber Resilience Act für Hersteller gelten ab dem 11. September 2026, die Hauptpflichten ab dem 11. Dezember 2027 ([Europäische Kommission](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_de)).',
        ],
      },
      checklist: {
        id: 'checklist',
        title: 'EU-Käufer-Checkliste',
        content:
          '**Bevorzugen Sie lokal-fähige Geräte, einen lokalen Hub und lokale Sprache/KI, um Haushaltsdaten möglichst auf Ihrer eigenen Hardware zu halten.** Die Tabelle stellt Cloud und lokal an DSGVO-relevanten Punkten gegenüber.',
        columns: ['Faktor', 'Cloud-Gerät', 'Lokales Setup'],
        rows: [
          { 'Faktor': 'Datenort', 'Cloud-Gerät': 'Hersteller-Rechenzentrum', 'Lokales Setup': 'Ihr Zuhause, plus Cloud-Funktionen' },
          { 'Faktor': 'Verarbeiter', 'Cloud-Gerät': 'Hersteller (Dritter)', 'Lokales Setup': 'Keiner bei lokalen Funktionen' },
          { 'Faktor': 'Sprachdaten', 'Cloud-Gerät': 'In der Cloud verarbeitet', 'Lokales Setup': 'Auf dem Gerät (Whisper/Piper)' },
          { 'Faktor': 'Typische Pflichten', 'Cloud-Gerät': 'Verarbeiter-Vertrag, Übermittlung', 'Lokales Setup': 'Sicherheit, Kamerabereich' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Sind Smart-Home-Geräte DSGVO-relevant?', a: 'Ja, für die Hersteller, die die Daten verarbeiten. Smart-Home-Geräte erzeugen personenbezogene Daten wie Anwesenheit, Routinen, Sprache und Video. Cloud-Geräte, die sie an Hersteller-Server senden, beziehen einen Hersteller als Auftragsverarbeiter oder Verantwortlichen ein, während Ihre rein private Nutzung weitgehend außerhalb der DSGVO liegt (Art. 2 Abs. 2 lit. c).' },
          { q: 'Bedeutet lokal, dass es keinen Verarbeiter gibt?', a: 'Bei Funktionen, die vollständig auf Ihrer eigenen Hardware laufen, gibt es keinen externen Verarbeiter. Fernzugriff, Updates und Cloud-Integrationen können weiterhin Hersteller einbeziehen – prüfen Sie jede Verbindung. Lokale Verarbeitung unterstützt die Datenminimierung, macht ein Setup aber nicht von selbst rechtskonform.' },
          { q: 'Sind Sprachdaten ein besonderes DSGVO-Thema?', a: 'Sprachaufnahmen sind personenbezogene Daten. Als besondere Kategorie (biometrische Daten, Art. 9) gelten sie nur, wenn sie zur eindeutigen Identifizierung einer Person verwendet werden. Cloud-Assistenten verarbeiten Aufnahmen auf Hersteller-Servern; lokale Sprache-zu-Text (Whisper) und Text-zu-Sprache (Piper) halten diese Verarbeitung auf dem Gerät.' },
          { q: 'Gibt es EU-gehostete Smart-Home-Optionen?', a: 'Ein Local-First-Setup gehört in der Regel zu den stärkeren Datenschutzoptionen, weil lokal laufende Funktionen nicht von einem Hosting-Ort abhängen. Prüfen Sie bei genutzten Cloud-Funktionen, wo der Anbieter Daten verarbeitet, und konsultieren Sie für Ihren konkreten Bedarf eine Datenschutz-Fachperson.' },
          { q: 'Welche DSGVO-Pflichten betreffen mein Smart Home konkret?', a: 'Relevant sind vor allem Art. 5 (Datenminimierung, Speicherbegrenzung) und Art. 28 (Auftragsverarbeitung), sobald ein Cloud-Anbieter Ihre Daten verarbeitet. Ein lokales Setup ohne externen Verarbeiter reduziert diese Pflichten erheblich, beseitigt aber keine Pflichten, die gelten, wenn Sie über das eigene Grundstück hinaus aufzeichnen.' },
          { q: 'Ist ein lokales Smart Home für Heimbüros und den deutschen Mittelstand geeignet?', a: 'Nur eingeschränkt als DSGVO-Argument. Die Haushaltsausnahme gilt nur für rein persönliche oder familiäre Tätigkeiten; wer Kameras oder Sensoren betrieblich einsetzt, etwa mit Beschäftigten oder Kunden, fällt in der Regel nicht darunter und braucht eine eigene Prüfung. Ein lokales Setup kann Auftragsverarbeitung durch Dritte vermeiden, ersetzt aber keine Datenschutzberatung.' },
          { q: 'Gilt die DSGVO überhaupt für mein eigenes Smart Home?', a: 'Bei rein privater Nutzung oft nicht: Die DSGVO nimmt die Verarbeitung durch natürliche Personen zu ausschließlich persönlichen oder familiären Tätigkeiten aus. Die Ausnahme wird jedoch eng ausgelegt – sie erfasst nicht einen Hersteller, der Ihre Daten in seiner Cloud verarbeitet, und kann entfallen, wenn eine Kamera öffentlichen Raum oder ein fremdes Grundstück aufnimmt.' },
          { q: 'Kann meine Türklingel- oder Außenkamera gegen die DSGVO verstoßen?', a: 'Das ist möglich. Nach dem EuGH-Urteil Ryneš (noch zur Richtlinie 95/46/EG ergangen) und den EDSA-Leitlinien zu Videogeräten ist eine Kamera, die dauerhaft einen Teil der Straße oder ein Nachbargrundstück aufzeichnet, in der Regel keine rein familiäre Tätigkeit; dann können DSGVO-Pflichten wie Rechtsgrundlage, Transparenz und Speicherfristen auch für Sie gelten. Richten Sie Kameras auf das eigene Grundstück, maskieren Sie öffentliche Bereiche nach Möglichkeit und fragen Sie Ihre Datenschutzaufsicht oder eine Fachperson.' },
          { q: 'Kann ich von einem Smart-Home-Hersteller meine Daten oder deren Löschung verlangen?', a: 'Ist ein Hersteller für Ihre personenbezogenen Daten Verantwortlicher, gibt Ihnen Art. 15 DSGVO ein Auskunftsrecht und Art. 17 unter den dort genannten Voraussetzungen ein Recht auf Löschung. Beginnen Sie mit dem Kontaktweg in der Datenschutzerklärung des Herstellers; hilft das nicht, kann Ihre Datenschutzaufsichtsbehörde weiterhelfen.' },
          { q: 'Wie lange sollten Kameraaufnahmen gespeichert werden?', a: 'Gilt die DSGVO für Ihre Kamera, sollen Aufnahmen laut EDSA-Leitlinien in den meisten Fällen (z. B. zur Erkennung von Vandalismus) nach wenigen Tagen, idealerweise automatisch, gelöscht werden; je länger die Speicherdauer (insbesondere über 72 Stunden), desto mehr Begründung ist nötig. Ein kurzes, automatisches Löschfenster ist die sicherere Voreinstellung.' },
          { q: 'Woran erkenne ich bei Smart-Home-Herstellern guten Datenschutz?', a: 'Prüfen Sie, ob die Datenschutzerklärung die Rolle des Herstellers (Auftragsverarbeiter oder Verantwortlicher) und den Speicherort nennt, ob sich die Geräte ohne Cloud-Konto lokal steuern lassen, ob eine Dauer für Sicherheitsupdates zugesagt wird und ob es einen Weg für Auskunft und Löschung gibt. Das ist keine Herstellerempfehlung; vergleichen Sie jeden Anbieter anhand seiner eigenen Angaben.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Smart-Home-Datenschutzrisiken](/de/smart-home/smart-home-privacy-risks) – die Risiken, die DSGVO-freundliche Setups vermeiden',
          '[Der komplette Leitfaden zum lokalen Smart Home](/de/smart-home/local-smart-home-complete-guide) – den privaten Stack bauen',
          '[Ollama mit Home Assistant verbinden](/de/smart-home/home-assistant-ollama-integration) – lokale KI, kein Cloud-Verarbeiter',
          '[Was lokale LLMs sind](/de/local-llms/what-are-local-llms) – clusterübergreifend: private lokale KI',
          '[Der EU Data Act und dein Smart Home (2026)](/de/smart-home/eu-data-act-smart-home-2027) – wie der EU Data Act die DSGVO ergänzt',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ein DSGVO-freundliches privates Smart Home bauen (EU, 2026)',
      description: 'Datenschutz im Smart Home: Was lokale Verarbeitung ändert, wo die Haushaltsausnahme der DSGVO endet und was offen bleibt. EU-Leitfaden mit Checkliste.',
      url: 'https://www.promptquorum.com/de/smart-home/private-smart-home-gdpr',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'DSGVO' }, { '@type': 'Thing', name: 'Smart-Home-Datenschutz' }, { '@type': 'Thing', name: 'Datenresidenz' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [
        { '@type': 'Question', name: 'Sind Smart-Home-Geräte DSGVO-relevant?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, für die Hersteller, die die Daten verarbeiten. Smart-Home-Geräte erzeugen personenbezogene Daten wie Anwesenheit, Routinen, Sprache und Video. Cloud-Geräte, die sie an Hersteller-Server senden, beziehen einen Hersteller als Auftragsverarbeiter oder Verantwortlichen ein, während Ihre rein private Nutzung weitgehend außerhalb der DSGVO liegt (Art. 2 Abs. 2 lit. c).' } },
        { '@type': 'Question', name: 'Bedeutet lokal, dass es keinen Verarbeiter gibt?', acceptedAnswer: { '@type': 'Answer', text: 'Bei Funktionen, die vollständig auf Ihrer eigenen Hardware laufen, gibt es keinen externen Verarbeiter. Fernzugriff, Updates und Cloud-Integrationen können weiterhin Hersteller einbeziehen – prüfen Sie jede Verbindung. Lokale Verarbeitung unterstützt die Datenminimierung, macht ein Setup aber nicht von selbst rechtskonform.' } },
        { '@type': 'Question', name: 'Sind Sprachdaten ein besonderes DSGVO-Thema?', acceptedAnswer: { '@type': 'Answer', text: 'Sprachaufnahmen sind personenbezogene Daten. Als besondere Kategorie (biometrische Daten, Art. 9) gelten sie nur, wenn sie zur eindeutigen Identifizierung einer Person verwendet werden. Cloud-Assistenten verarbeiten Aufnahmen auf Hersteller-Servern; lokale Sprache-zu-Text (Whisper) und Text-zu-Sprache (Piper) halten diese Verarbeitung auf dem Gerät.' } },
        { '@type': 'Question', name: 'Gibt es EU-gehostete Smart-Home-Optionen?', acceptedAnswer: { '@type': 'Answer', text: 'Ein Local-First-Setup gehört in der Regel zu den stärkeren Datenschutzoptionen, weil lokal laufende Funktionen nicht von einem Hosting-Ort abhängen. Prüfen Sie bei genutzten Cloud-Funktionen, wo der Anbieter Daten verarbeitet, und konsultieren Sie für Ihren konkreten Bedarf eine Datenschutz-Fachperson.' } },
        { '@type': 'Question', name: 'Welche DSGVO-Pflichten betreffen mein Smart Home konkret?', acceptedAnswer: { '@type': 'Answer', text: 'Relevant sind vor allem Art. 5 (Datenminimierung, Speicherbegrenzung) und Art. 28 (Auftragsverarbeitung), sobald ein Cloud-Anbieter Ihre Daten verarbeitet. Ein lokales Setup ohne externen Verarbeiter reduziert diese Pflichten erheblich, beseitigt aber keine Pflichten, die gelten, wenn Sie über das eigene Grundstück hinaus aufzeichnen.' } },
        { '@type': 'Question', name: 'Ist ein lokales Smart Home für Heimbüros und den deutschen Mittelstand geeignet?', acceptedAnswer: { '@type': 'Answer', text: 'Nur eingeschränkt als DSGVO-Argument. Die Haushaltsausnahme gilt nur für rein persönliche oder familiäre Tätigkeiten; wer Kameras oder Sensoren betrieblich einsetzt, etwa mit Beschäftigten oder Kunden, fällt in der Regel nicht darunter und braucht eine eigene Prüfung. Ein lokales Setup kann Auftragsverarbeitung durch Dritte vermeiden, ersetzt aber keine Datenschutzberatung.' } },
        { '@type': 'Question', name: 'Gilt die DSGVO überhaupt für mein eigenes Smart Home?', acceptedAnswer: { '@type': 'Answer', text: 'Bei rein privater Nutzung oft nicht: Die DSGVO nimmt die Verarbeitung durch natürliche Personen zu ausschließlich persönlichen oder familiären Tätigkeiten aus. Die Ausnahme wird jedoch eng ausgelegt – sie erfasst nicht einen Hersteller, der Ihre Daten in seiner Cloud verarbeitet, und kann entfallen, wenn eine Kamera öffentlichen Raum oder ein fremdes Grundstück aufnimmt.' } },
        { '@type': 'Question', name: 'Kann meine Türklingel- oder Außenkamera gegen die DSGVO verstoßen?', acceptedAnswer: { '@type': 'Answer', text: 'Das ist möglich. Nach dem EuGH-Urteil Ryneš (noch zur Richtlinie 95/46/EG ergangen) und den EDSA-Leitlinien zu Videogeräten ist eine Kamera, die dauerhaft einen Teil der Straße oder ein Nachbargrundstück aufzeichnet, in der Regel keine rein familiäre Tätigkeit; dann können DSGVO-Pflichten wie Rechtsgrundlage, Transparenz und Speicherfristen auch für Sie gelten. Richten Sie Kameras auf das eigene Grundstück, maskieren Sie öffentliche Bereiche nach Möglichkeit und fragen Sie Ihre Datenschutzaufsicht oder eine Fachperson.' } },
        { '@type': 'Question', name: 'Kann ich von einem Smart-Home-Hersteller meine Daten oder deren Löschung verlangen?', acceptedAnswer: { '@type': 'Answer', text: 'Ist ein Hersteller für Ihre personenbezogenen Daten Verantwortlicher, gibt Ihnen Art. 15 DSGVO ein Auskunftsrecht und Art. 17 unter den dort genannten Voraussetzungen ein Recht auf Löschung. Beginnen Sie mit dem Kontaktweg in der Datenschutzerklärung des Herstellers; hilft das nicht, kann Ihre Datenschutzaufsichtsbehörde weiterhelfen.' } },
        { '@type': 'Question', name: 'Wie lange sollten Kameraaufnahmen gespeichert werden?', acceptedAnswer: { '@type': 'Answer', text: 'Gilt die DSGVO für Ihre Kamera, sollen Aufnahmen laut EDSA-Leitlinien in den meisten Fällen (z. B. zur Erkennung von Vandalismus) nach wenigen Tagen, idealerweise automatisch, gelöscht werden; je länger die Speicherdauer (insbesondere über 72 Stunden), desto mehr Begründung ist nötig. Ein kurzes, automatisches Löschfenster ist die sicherere Voreinstellung.' } },
        { '@type': 'Question', name: 'Woran erkenne ich bei Smart-Home-Herstellern guten Datenschutz?', acceptedAnswer: { '@type': 'Answer', text: 'Prüfen Sie, ob die Datenschutzerklärung die Rolle des Herstellers (Auftragsverarbeiter oder Verantwortlicher) und den Speicherort nennt, ob sich die Geräte ohne Cloud-Konto lokal steuern lassen, ob eine Dauer für Sicherheitsupdates zugesagt wird und ob es einen Weg für Auskunft und Löschung gibt. Das ist keine Herstellerempfehlung; vergleichen Sie jeden Anbieter anhand seiner eigenen Angaben.' } },
      ],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-es.webp',
    title: 'Construir un Smart Home Privado Respetuoso con el RGPD (UE, 2026)',
    seoTitle: 'Smart Home Privado Respetuoso con el RGPD (UE 2026)',
    intro:
      'Un smart home local mantiene la mayor parte del procesamiento en tu propio hardware en casa. Eso apoya la minimización de datos del RGPD y elimina a los proveedores en la nube como encargados del tratamiento para las funciones que se ejecutan en local, pero no hace que una instalación cumpla la norma por sí sola. Esta guía centrada en la UE explica cómo se aplica el RGPD a los dispositivos conectados, dónde termina la exención doméstica, a dónde envían datos los dispositivos en la nube, qué deja abierto una instalación local y una lista de compra para una configuración privada.',
    metaDescription:
      'Smart home privado y RGPD: qué cambia el procesamiento local, dónde termina la exención doméstica y qué queda abierto. Guía de la UE con lista de compra.',
    twitterDescription:
      'Un smart home local puede apoyar la minimización de datos del RGPD, pero la nube, el acceso remoto y las cámaras exteriores pueden devolver obligaciones. Una guía UE.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Hogares de la UE que quieren un smart home que respete la privacidad',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'rgpd smart home privacidad',
      'smart home privado ue',
      'rgpd dispositivos conectados',
      'residencia datos smart home',
      'smart home local rgpd',
    ],
    leadAnswerBlock:
      '**Un smart home local puede apoyar la minimización de datos del RGPD, porque los datos de dispositivos, voz y cámara pueden quedarse en tu hardware.** La nube, el acceso remoto y las cámaras que graban espacio público pueden devolver obligaciones.',
    quickAnswerTop: {
      es: {
        question: '¿Ayuda un smart home local a respetar el RGPD?',
        answer:
          'Puede ayudar, pero no es automático. Procesar los datos de dispositivos, voz y cámara en tu propio hardware apoya la minimización de datos del RGPD y evita un encargado en la nube para esas funciones. Las funciones en la nube, el acceso remoto y las cámaras que graban el espacio público o la propiedad de un vecino pueden devolver obligaciones del RGPD.',
        bullets: [
          'El procesamiento local mantiene las funciones locales fuera de los servidores del fabricante',
          'Menos encargados externos, no cero: las actualizaciones y el acceso remoto pueden implicar a fabricantes',
          'La voz local (Whisper/Piper) evita el procesamiento de voz en la nube',
          'Las cámaras que graban el espacio público quedan fuera de la exención doméstica',
          'La seguridad (art. 32 RGPD) sigue siendo tu tarea en una instalación local',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'El RGPD y el hogar conectado', anchor: 'gdpr-home' },
      { label: 'Exención doméstica', anchor: 'household-exemption' },
      { label: 'A dónde envían datos los dispositivos en la nube', anchor: 'cloud-data' },
      { label: 'Residencia de datos vía procesamiento local', anchor: 'residency' },
      { label: 'Voz e IA locales', anchor: 'local-voice-ai' },
      { label: 'Lo que una instalación local no cubre', anchor: 'local-limits' },
      { label: 'Lista de compra UE', anchor: 'checklist' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Un smart home local puede procesar los datos de dispositivos, voz y cámara en tu propio hardware, lo que apoya la minimización de datos del RGPD y evita un encargado en la nube para esas funciones.' },
      { type: 'plain-terms', content: 'Enviar los datos del hogar a la nube de un fabricante implica a ese fabricante como encargado o como responsable, según el servicio. Un smart home local lo evita en las funciones que se ejecutan en tu propio hardware. El acceso remoto, las actualizaciones y las integraciones en la nube pueden seguir implicando a terceros, así que revisa cada uno.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'El procesamiento local mantiene los datos de dispositivos, voz y cámara en tu propio hardware para las funciones que se ejecutan en local',
          'Sin una función en la nube, ningún fabricante trata esos datos; el acceso remoto, las actualizaciones y las integraciones pueden seguir implicando a fabricantes',
          'La voz local (Whisper + Piper) y un LLM local evitan el procesamiento de voz/IA en la nube',
          'Esto apoya la minimización de datos del RGPD, pero no hace que una instalación cumpla la norma por sí sola',
          'Los dispositivos en la nube envían datos personales a servidores del fabricante, que actúa como encargado o como responsable',
          'El RGPD excluye el uso estrictamente doméstico, pero las cámaras que graban el espacio público o la propiedad de un vecino quedan fuera de esa exención',
          'Esta guía es información general y no asesoramiento jurídico; consulta a un profesional de la protección de datos sobre tu propia situación',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'El RGPD y el hogar conectado',
        content:
          '**El RGPD regula los datos personales, y un smart home genera muchos: presencia, rutinas, voz y vídeo.** Dónde se procesan esos datos determina quién interviene y cuán expuestos están.',
        items: [
          'Los datos del smart home (presencia, grabaciones, vídeo) son datos personales bajo el RGPD.',
          'El procesamiento en la nube implica a un fabricante que, según el servicio, es encargado del tratamiento (RGPD art. 28) o responsable por cuenta propia.',
          'El procesamiento local mantiene esos datos en tu hardware, sin encargado externo para esas funciones.',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: 'Cuándo se aplica el RGPD en casa (exención doméstica)',
        content:
          '**El RGPD no se aplica a las actividades exclusivamente personales o domésticas (art. 2.2.c), pero las autoridades interpretan esa exención de forma restrictiva.** Una cámara que graba más allá de su propiedad, o un servicio en la nube que trata datos para sus propios fines, devuelve las obligaciones del RGPD a la ecuación.',
        items: [
          'Los datos que tratas solo dentro de tu casa con fines privados pueden quedar bajo la exención doméstica.',
          'En el asunto Ryneš (C-212/13, 11 de diciembre de 2014), el TJUE declaró que una cámara que graba de forma continua, aunque sea parcialmente, un espacio público no es una actividad puramente doméstica. La sentencia se dictó bajo la Directiva 95/46/CE; las directrices del CEPD aplican el mismo razonamiento al RGPD.',
          'Las directrices del CEPD sobre dispositivos de vídeo interpretan la exención de forma restrictiva. Su ejemplo es una cámara que cubre un jardín vallado: la exención solo puede aplicarse si la cámara no alcanza, ni siquiera parcialmente, un espacio público o una propiedad vecina — véase [Directrices 3/2019 del CEPD](https://www.edpb.europa.eu/documents/guideline/guidelines-32019-on-processing-of-personal-data-through-video-devices_es).',
          'La autoridad irlandesa de protección de datos (DPC) informó de 157 reclamaciones en 2024 sobre dispositivos de grabación como el CCTV doméstico y los timbres inteligentes, y aconseja no captar aceras ni calzadas públicas ni las casas y jardines de los vecinos ([estudio de caso de la DPC, en inglés](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)).',
          'El fabricante de un dispositivo en la nube sigue sujeto al RGPD por su propio tratamiento (el considerando 18 incluye a quien proporciona los medios para el tratamiento doméstico), y el reconocimiento facial u otras funciones biométricas activan reglas más estrictas; consulta a un profesional de la protección de datos.',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: 'A dónde envían datos los dispositivos en la nube',
        content:
          '**Los dispositivos de smart home en la nube pueden transmitir datos de uso, consultas de voz y vídeo de cámaras a servidores del fabricante, a veces fuera de la UE.** Según el servicio, el fabricante actúa como encargado o como responsable por sus propios fines, y las transferencias fuera de la UE pueden plantear otras cuestiones.',
        items: [
          'El uso y la telemetría pueden fluir a los sistemas de análisis del fabricante.',
          'Los asistentes de voz pueden procesar las grabaciones en la nube.',
          'El vídeo de cámaras puede almacenarse en servidores del fabricante — consulta [riesgos de privacidad del smart home](/es/smart-home/smart-home-privacy-risks).',
          'Si el fabricante actúa como responsable, puedes pedirle acceso a tus datos (art. 15 RGPD) o su supresión (art. 17); empieza por la vía de contacto de su política de privacidad.',
        ],
      },
      residency: {
        id: 'residency',
        title: 'Residencia de datos vía procesamiento local',
        content:
          '**El procesamiento local mantiene los datos en tu propio hardware por defecto: lo que se procesa solo in situ no sale de tu casa salvo que una función lo envíe fuera.** Esto apoya los principios del RGPD de minimización y limitación del plazo de conservación; las cuestiones de residencia solo surgen en las partes que usan la nube.',
        items: [
          'Un hub local (Home Assistant) procesa las automatizaciones in situ — consulta [la guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide).',
          'El procesamiento que se queda in situ no genera transferencia transfronteriza; las funciones en la nube, el acceso remoto y las comprobaciones de actualización sí pueden enviar datos fuera.',
          'Limitas la recopilación de datos a lo que tu instalación almacena realmente y fijas tú el plazo de conservación.',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: 'Voz e IA locales: sin encargado en la nube para tu voz',
        content:
          '**La voz local y un LLM local pueden eliminar al encargado en la nube para tu habla y el contexto de tu hogar.** Las grabaciones de voz son datos personales; solo pasan a ser datos biométricos de categoría especial (art. 9 RGPD) cuando se tratan para identificar de forma única a una persona.',
        items: [
          'Whisper y Piper locales mantienen el procesamiento de voz en el dispositivo — consulta [montar un asistente de voz totalmente local](/es/smart-home/local-voice-assistant-smart-home).',
          'Un LLM local vía la [integración de Ollama](/es/smart-home/home-assistant-ollama-integration) mantiene el procesamiento de lenguaje natural local.',
          'Para IA local privada en general, consulta [qué son los LLM locales](/es/local-llms/what-are-local-llms) (entre clústeres).',
          'La autoridad francesa de protección de datos (CNIL) indica en su libro blanco de 2020 sobre asistentes de voz (en francés) que un dispositivo en un domicilio privado que no intercambia nada con un servidor externo puede, potencialmente, acogerse a la exención doméstica ([CNIL, Livre blanc](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)).',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: 'Lo que una instalación local no cubre',
        content:
          '**Una instalación local elimina algunos encargados, pero no tus propias obligaciones ni todas las conexiones externas.** Estos puntos siguen abiertos.',
        items: [
          'El acceso remoto, las comprobaciones de actualización y las integraciones en la nube (un servicio de voz o una copia de seguridad en la nube, por ejemplo) pueden seguir enviando datos a fabricantes; revisa cada uno.',
          'Si el RGPD se aplica a ti, por ejemplo porque una cámara cubre el espacio público, el art. 32 exige medidas de seguridad adecuadas al riesgo. En una red doméstica suelen incluir actualizaciones a tiempo, credenciales sólidas y separación de redes.',
          'El art. 25 exige a los responsables la protección de datos desde el diseño y por defecto; al elegir un dispositivo, comprueba si sus ajustes por defecto comparten datos con el fabricante.',
          'Cuando dispositivo, app y servicio en la nube proceden de empresas distintas, el art. 26 (corresponsables) y el art. 28 (contratos con encargados) pueden decidir quién responde de qué; la política de privacidad del fabricante debería indicar su papel.',
          'Junto al RGPD se aplican otras normas de la UE: el art. 5, apartado 3, de la Directiva ePrivacy cubre el acceso a la información almacenada en un dispositivo, la [Ley de Datos de la UE](https://digital-strategy.ec.europa.eu/es/policies/data-act) se aplica desde el 12 de septiembre de 2025, y las obligaciones de notificación de la Ley de Ciberresiliencia para fabricantes se aplican desde el 11 de septiembre de 2026, con las obligaciones principales desde el 11 de diciembre de 2027 ([Comisión Europea](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_es)).',
        ],
      },
      checklist: {
        id: 'checklist',
        title: 'Lista de compra UE',
        content:
          '**Prioriza dispositivos con capacidad local, un hub local y voz/IA locales para mantener los datos de tu hogar en tu propio hardware siempre que puedas.** La tabla contrasta nube y local en puntos relevantes para el RGPD. Otras leyes, como la LGPD (Brasil), la LFPDPPP (México) o la Ley 1581 (Colombia), tienen sus propias reglas, que pueden diferir del RGPD; consulta la norma de tu país.',
        columns: ['Factor', 'Dispositivo en la nube', 'Configuración local'],
        rows: [
          { 'Factor': 'Ubicación de datos', 'Dispositivo en la nube': 'Centro de datos del fabricante', 'Configuración local': 'Tu casa, más funciones en la nube' },
          { 'Factor': 'Encargado', 'Dispositivo en la nube': 'Fabricante (tercero)', 'Configuración local': 'Ninguno en funciones locales' },
          { 'Factor': 'Datos de voz', 'Dispositivo en la nube': 'Procesados en la nube', 'Configuración local': 'En el dispositivo (Whisper/Piper)' },
          { 'Factor': 'Obligaciones típicas', 'Dispositivo en la nube': 'Contrato de encargado, transferencias', 'Configuración local': 'Seguridad, zona de cámara' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Son los dispositivos de smart home relevantes para el RGPD?', a: 'Sí, para los fabricantes que tratan los datos. Los dispositivos de smart home generan datos personales como presencia, rutinas, voz y vídeo. Los dispositivos en la nube que los envían a servidores del fabricante implican a un fabricante como encargado o responsable, mientras que tu uso estrictamente doméstico queda en gran parte fuera del RGPD (art. 2.2.c).' },
          { q: '¿Local significa que no hay encargado?', a: 'Para las funciones que se ejecutan por completo en tu propio hardware, no hay encargado externo. El acceso remoto, las actualizaciones y las integraciones en la nube pueden seguir implicando a fabricantes, así que revisa cada conexión. El procesamiento local apoya la minimización de datos, pero no hace que una instalación cumpla la norma por sí sola.' },
          { q: '¿Son los datos de voz un problema particular del RGPD?', a: 'Las grabaciones de voz son datos personales. Cuentan como datos biométricos de categoría especial (art. 9) solo cuando se usan para identificar de forma única a una persona. Los asistentes en la nube procesan las grabaciones en servidores del fabricante; el voz-a-texto (Whisper) y el texto-a-voz (Piper) locales mantienen ese procesamiento en el dispositivo.' },
          { q: '¿Hay opciones de smart home alojadas en la UE?', a: 'Una configuración local-first suele ser una de las opciones de privacidad más sólidas porque las funciones que se ejecutan en local no dependen de un lugar de alojamiento. Si usas funciones en la nube, comprueba dónde procesa los datos el proveedor y consulta a un profesional de la protección de datos para tu caso concreto.' },
          { q: '¿Se aplica el RGPD a mi propio hogar inteligente?', a: 'A menudo no en el uso exclusivamente privado: el RGPD excluye el tratamiento realizado por una persona física en el ejercicio de actividades exclusivamente personales o domésticas. Sin embargo, la exención se interpreta de forma restrictiva: no cubre al fabricante que trata sus datos en su nube y puede desaparecer si una cámara graba el espacio público o la propiedad de un vecino.' },
          { q: '¿Puede mi timbre o mi cámara exterior infringir el RGPD?', a: 'Es posible. Según la sentencia Ryneš del TJUE (dictada bajo la Directiva 95/46/CE) y las directrices del CEPD sobre dispositivos de vídeo, una cámara que graba de forma continua parte de la calle o de la propiedad de un vecino generalmente no es una actividad doméstica, por lo que pueden aplicarse a ti obligaciones del RGPD como la base jurídica, la transparencia y los límites de conservación. Orienta las cámaras a tu propiedad, enmascara las zonas públicas cuando sea posible y consulta a tu autoridad nacional de protección de datos o a un profesional.' },
          { q: '¿Qué artículos del RGPD importan más en un hogar inteligente?', a: 'Principalmente el art. 5 (minimización de datos, limitación del plazo de conservación) y el art. 28 (encargados del tratamiento) cuando un proveedor en la nube trata sus datos. Una instalación local sin encargado externo reduce mucho estas obligaciones, aunque no elimina las que se aplican si graba fuera de su propiedad.' },
          { q: '¿Puedo pedir a un fabricante de smart home mis datos o su supresión?', a: 'Si el fabricante actúa como responsable de tus datos personales, el art. 15 del RGPD te da derecho de acceso y el art. 17 derecho de supresión en las condiciones que establece. Empieza por la vía de contacto de su política de privacidad; si no funciona, tu autoridad nacional de protección de datos puede ayudarte.' },
          { q: '¿Cuánto tiempo deben conservarse las grabaciones de una cámara?', a: 'Si el RGPD se aplica a tu cámara, las directrices del CEPD indican que, en la mayoría de los casos (por ejemplo, para detectar vandalismo), las grabaciones deberían borrarse, idealmente de forma automática, tras unos pocos días, y que cuanto más largo sea el plazo de conservación (sobre todo más allá de 72 horas), más justificación hace falta. Una ventana de borrado corta y automática es el ajuste por defecto más seguro.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Riesgos de privacidad del smart home](/es/smart-home/smart-home-privacy-risks) — los riesgos que evitan las configuraciones respetuosas con el RGPD',
          '[La guía completa del smart home local](/es/smart-home/local-smart-home-complete-guide) — construir el stack privado',
          '[Conectar Ollama a Home Assistant](/es/smart-home/home-assistant-ollama-integration) — IA local, sin encargado en la nube',
          '[Qué son los LLM locales](/es/local-llms/what-are-local-llms) — entre clústeres: IA local privada',
          '[La Ley de Datos de la UE y tu hogar inteligente (2026)](/es/smart-home/eu-data-act-smart-home-2027) — cómo la Ley de Datos complementa al RGPD',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Construir un Smart Home Privado Respetuoso con el RGPD (UE, 2026)',
      description: 'Smart home privado y RGPD: qué cambia el procesamiento local, dónde termina la exención doméstica y qué queda abierto. Guía de la UE con lista de compra.',
      url: 'https://www.promptquorum.com/es/smart-home/private-smart-home-gdpr',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'RGPD' }, { '@type': 'Thing', name: 'Privacidad del smart home' }, { '@type': 'Thing', name: 'Residencia de datos' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [
        { '@type': 'Question', name: '¿Son los dispositivos de smart home relevantes para el RGPD?', acceptedAnswer: { '@type': 'Answer', text: 'Sí, para los fabricantes que tratan los datos. Los dispositivos de smart home generan datos personales como presencia, rutinas, voz y vídeo. Los dispositivos en la nube que los envían a servidores del fabricante implican a un fabricante como encargado o responsable, mientras que tu uso estrictamente doméstico queda en gran parte fuera del RGPD (art. 2.2.c).' } },
        { '@type': 'Question', name: '¿Local significa que no hay encargado?', acceptedAnswer: { '@type': 'Answer', text: 'Para las funciones que se ejecutan por completo en tu propio hardware, no hay encargado externo. El acceso remoto, las actualizaciones y las integraciones en la nube pueden seguir implicando a fabricantes, así que revisa cada conexión. El procesamiento local apoya la minimización de datos, pero no hace que una instalación cumpla la norma por sí sola.' } },
        { '@type': 'Question', name: '¿Son los datos de voz un problema particular del RGPD?', acceptedAnswer: { '@type': 'Answer', text: 'Las grabaciones de voz son datos personales. Cuentan como datos biométricos de categoría especial (art. 9) solo cuando se usan para identificar de forma única a una persona. Los asistentes en la nube procesan las grabaciones en servidores del fabricante; el voz-a-texto (Whisper) y el texto-a-voz (Piper) locales mantienen ese procesamiento en el dispositivo.' } },
        { '@type': 'Question', name: '¿Hay opciones de smart home alojadas en la UE?', acceptedAnswer: { '@type': 'Answer', text: 'Una configuración local-first suele ser una de las opciones de privacidad más sólidas porque las funciones que se ejecutan en local no dependen de un lugar de alojamiento. Si usas funciones en la nube, comprueba dónde procesa los datos el proveedor y consulta a un profesional de la protección de datos para tu caso concreto.' } },
        { '@type': 'Question', name: '¿Se aplica el RGPD a mi propio hogar inteligente?', acceptedAnswer: { '@type': 'Answer', text: 'A menudo no en el uso exclusivamente privado: el RGPD excluye el tratamiento realizado por una persona física en el ejercicio de actividades exclusivamente personales o domésticas. Sin embargo, la exención se interpreta de forma restrictiva: no cubre al fabricante que trata sus datos en su nube y puede desaparecer si una cámara graba el espacio público o la propiedad de un vecino.' } },
        { '@type': 'Question', name: '¿Puede mi timbre o mi cámara exterior infringir el RGPD?', acceptedAnswer: { '@type': 'Answer', text: 'Es posible. Según la sentencia Ryneš del TJUE (dictada bajo la Directiva 95/46/CE) y las directrices del CEPD sobre dispositivos de vídeo, una cámara que graba de forma continua parte de la calle o de la propiedad de un vecino generalmente no es una actividad doméstica, por lo que pueden aplicarse a ti obligaciones del RGPD como la base jurídica, la transparencia y los límites de conservación. Orienta las cámaras a tu propiedad, enmascara las zonas públicas cuando sea posible y consulta a tu autoridad nacional de protección de datos o a un profesional.' } },
        { '@type': 'Question', name: '¿Qué artículos del RGPD importan más en un hogar inteligente?', acceptedAnswer: { '@type': 'Answer', text: 'Principalmente el art. 5 (minimización de datos, limitación del plazo de conservación) y el art. 28 (encargados del tratamiento) cuando un proveedor en la nube trata sus datos. Una instalación local sin encargado externo reduce mucho estas obligaciones, aunque no elimina las que se aplican si graba fuera de su propiedad.' } },
        { '@type': 'Question', name: '¿Puedo pedir a un fabricante de smart home mis datos o su supresión?', acceptedAnswer: { '@type': 'Answer', text: 'Si el fabricante actúa como responsable de tus datos personales, el art. 15 del RGPD te da derecho de acceso y el art. 17 derecho de supresión en las condiciones que establece. Empieza por la vía de contacto de su política de privacidad; si no funciona, tu autoridad nacional de protección de datos puede ayudarte.' } },
        { '@type': 'Question', name: '¿Cuánto tiempo deben conservarse las grabaciones de una cámara?', acceptedAnswer: { '@type': 'Answer', text: 'Si el RGPD se aplica a tu cámara, las directrices del CEPD indican que, en la mayoría de los casos (por ejemplo, para detectar vandalismo), las grabaciones deberían borrarse, idealmente de forma automática, tras unos pocos días, y que cuanto más largo sea el plazo de conservación (sobre todo más allá de 72 horas), más justificación hace falta. Una ventana de borrado corta y automática es el ajuste por defecto más seguro.' } },
      ],
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-ko.webp',
    title: '개인정보 보호법(PIPA)을 고려한 프라이빗 스마트홈 구축 가이드 (한국, 2026)',
    seoTitle: '개인정보 보호법 고려 스마트홈 가이드 (한국 2026)',
    intro:
      '로컬 스마트홈은 대부분의 처리를 집 안의 자신의 하드웨어에서 수행하므로 데이터 최소화를 지원하고, 로컬로 실행되는 기능에서는 클라우드 업체가 처리수탁자로 개입하지 않습니다. 다만 그것만으로 개인정보 보호법(PIPA) 준수가 보장되지는 않습니다. 이 가이드는 PIPA가 스마트 기기에 어떻게 적용될 수 있는지, 가정 내 사용의 한계는 어디인지, 클라우드 기기가 데이터를 어디로 전송하는지, 로컬 구성이 다루지 못하는 부분은 무엇인지 설명하며, 프라이빗 스마트홈 구축을 위한 체크리스트를 제공합니다.',
    metaDescription:
      '프라이빗 스마트홈과 개인정보 보호법(PIPA): 로컬 처리로 달라지는 점, 가정 내 사용의 한계, 남는 과제를 정리한 한국 가이드와 체크리스트.',
    twitterDescription:
      '로컬 스마트홈은 데이터 최소화를 지원할 수 있지만, 클라우드 기능·원격 접속·외부 카메라는 여전히 의무를 부를 수 있습니다. 한국 가이드.',
    readTime: '8분 분량',
    educationalLevel: 'Intermediate',
    audience: '개인정보 보호를 고려한 스마트홈을 원하는 한국 가정',
    primaryTerm: 'PIPA private smart home Korea',
    targetKeywords: [
      '개인정보 보호법 스마트홈 프라이버시',
      '프라이빗 스마트홈 한국',
      '개인정보 보호법 스마트 기기',
      '스마트홈 데이터 상주',
      '로컬 스마트홈 개인정보 보호법',
    ],
    leadAnswerBlock:
      '**로컬 스마트홈은 기기, 음성, 카메라 데이터를 집 안의 하드웨어에 둘 수 있어 개인정보 보호법(PIPA)의 데이터 최소화 원칙을 지원할 수 있습니다.** 다만 클라우드 기능, 원격 접속, 공용 공간이나 이웃 공간을 촬영하는 카메라는 여전히 법적 의무를 부를 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: '로컬 스마트홈은 개인정보 보호법(PIPA) 측면에서 유리합니까?',
        answer:
          '도움이 되지만 자동으로 준수되는 것은 아닙니다. 기기, 음성, 카메라 데이터를 자신의 하드웨어에서 처리하면 데이터 최소화 원칙을 지원하고 해당 기능에서 클라우드 처리수탁자를 피할 수 있습니다. 다만 클라우드 기능, 원격 접속, 공용 공간이나 이웃 공간을 촬영하는 카메라는 여전히 의무를 부를 수 있습니다.',
        bullets: [
          '로컬 처리는 로컬로 실행되는 기능을 제조사 서버에서 분리합니다',
          '외부 처리수탁자는 줄어들 뿐 0은 아닙니다: 업데이트와 원격 접속에는 제조사가 관여할 수 있습니다',
          '로컬 음성(Whisper/Piper)은 클라우드 음성 처리를 피하게 해 줍니다',
          '공용 공간을 촬영하는 카메라는 가정 내 사용으로 보기 어려울 수 있습니다',
          '보안 점검(업데이트·인증)은 로컬 구성에서도 사용자의 몫입니다',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: 'PIPA와 스마트 가전', anchor: 'gdpr-home' },
      { label: '가정 내 사용의 한계', anchor: 'household-exemption' },
      { label: '클라우드 기기의 데이터 전송 경로', anchor: 'cloud-data' },
      { label: '로컬 처리를 통한 데이터 상주', anchor: 'residency' },
      { label: '로컬 음성·AI', anchor: 'local-voice-ai' },
      { label: '로컬 구성이 다루지 못하는 부분', anchor: 'local-limits' },
      { label: '한국 체크리스트', anchor: 'checklist' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '로컬 스마트홈은 기기, 음성, 카메라 데이터를 자신의 하드웨어에서 처리할 수 있어, 개인정보 보호법(PIPA)의 데이터 최소화 원칙을 지원하고 해당 기능에서 클라우드 처리수탁자를 피합니다.' },
      { type: 'plain-terms', content: '가정 데이터를 제조사 클라우드로 전송하면 서비스에 따라 해당 제조사가 처리수탁자 또는 개인정보처리자로 개입합니다. 로컬 스마트홈은 자신의 하드웨어에서 실행되는 기능에서 이를 피합니다. 원격 접속, 업데이트, 클라우드 연동에는 여전히 외부 업체가 관여할 수 있으므로 하나씩 확인하십시오.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '로컬 처리는 로컬로 실행되는 기능의 기기, 음성, 카메라 데이터를 자신의 하드웨어에 유지합니다',
          '클라우드 기능이 없으면 그 데이터를 처리하는 제조사가 없습니다. 원격 접속, 업데이트, 연동에는 여전히 제조사가 관여할 수 있습니다',
          '로컬 음성(Whisper + Piper)과 로컬 LLM은 클라우드 음성/AI 처리를 피하게 해 줍니다',
          '이는 PIPA의 데이터 최소화 원칙을 지원하지만, 그것만으로 구성이 법을 준수하게 되는 것은 아닙니다',
          '클라우드 기기는 개인 데이터를 제조사 서버로 전송하며, 제조사는 서비스에 따라 처리수탁자 또는 개인정보처리자가 됩니다',
          '순수한 가정 내 사용과, 공용 공간이나 이웃 공간을 촬영하는 카메라는 다르게 취급될 수 있습니다',
          '이 가이드는 일반적인 정보이며 법률 자문이 아닙니다. 본인의 상황에 대해서는 개인정보보호 전문가와 상담하십시오',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'PIPA와 스마트 가전',
        content:
          '**개인정보 보호법(PIPA)은 개인 데이터를 규율하며, 스마트홈은 재실 정보, 루틴, 음성, 영상 등 많은 데이터를 생성합니다.** 해당 데이터가 처리되는 위치가 누가 개입하고 얼마나 노출되는지를 결정합니다.',
        items: [
          '스마트홈 데이터(재실, 녹음, 영상)는 PIPA 하에서 개인 데이터입니다.',
          '클라우드 처리에는 서비스에 따라 처리수탁자 또는 개인정보처리자인 제조사가 개입합니다.',
          '2026년 3월 10일 공포된 개정 개인정보 보호법(법률 제21445호)은 2026년 9월 11일부터 시행 중입니다. 뉴시스 보도에 따르면 개인정보보호위원회는 반복적이거나 중대한 위반에 대해 전체 매출액의 최대 10%까지 과징금을 부과할 수 있다고 밝혔으며, 이는 제조사 같은 사업자에게도 적용될 수 있습니다 ([국가법령정보센터](https://www.law.go.kr/법령/개인정보보호법), [뉴시스](https://www.newsis.com/view/NISX20260309_0003540588)).',
          '로컬 처리는 로컬로 실행되는 기능에서 외부 수탁자 없이 데이터를 사용자 쪽에 둡니다.',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: '가정용이라도 달라지는 경우: 사적 이용의 한계',
        content:
          '**순수하게 개인적인 가정 내 사용과 외부 공간을 촬영하는 사용은 개인정보 규율이 다르게 적용될 수 있으며, 클라우드 업체의 처리는 어느 경우에도 해당 업체의 책임으로 남습니다.** 집 밖 공용 공간이나 이웃의 공간까지 촬영하는 카메라는 가정 내 사용으로 보기 어려울 수 있습니다.',
        items: [
          '집 안에서 개인 목적으로만 처리하는 데이터와, 현관 밖·공용 공간을 촬영하는 영상은 법적 취급이 달라질 수 있습니다.',
          '도어벨·스마트 카메라가 공용 복도나 이웃 세대를 촬영하면 영상정보 관련 규정이 문제될 수 있습니다.',
          '클라우드 기기 제조사는 자체 처리에 대해 PIPA상 책임을 집니다. 얼굴 인식 등 생체정보 기능은 더 엄격한 규율 대상이 될 수 있으므로 최신 개인정보보호위원회(PIPC) 안내를 확인하거나 전문가와 상담하십시오.',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: '클라우드 기기의 데이터 전송 경로',
        content:
          '**클라우드 스마트홈 기기는 사용 데이터, 음성 쿼리, 카메라 영상을 제조사 서버로 전송할 수 있으며, 때로는 국외로 전송됩니다.** 서비스에 따라 제조사는 처리수탁자 또는 자체 목적의 개인정보처리자가 되며, 국외 이전은 추가 문제를 낳을 수 있습니다.',
        items: [
          '사용 데이터 및 텔레메트리가 제조사 분석 시스템으로 전송될 수 있습니다.',
          '음성 어시스턴트는 녹음을 클라우드에서 처리할 수 있습니다.',
          '카메라 영상이 제조사 서버에 저장될 수 있습니다 — [스마트홈 프라이버시 위험](/ko/smart-home/smart-home-privacy-risks)을 참조하십시오.',
        ],
      },
      residency: {
        id: 'residency',
        title: '로컬 처리를 통한 데이터 상주',
        content:
          '**로컬 처리는 기본적으로 데이터를 자신의 하드웨어에 유지합니다: 현장에서만 처리되는 데이터는 기능이 외부로 보내지 않는 한 집을 떠나지 않습니다.** 이는 PIPA의 최소 수집 원칙을 지원하며, 상주 문제는 클라우드를 쓰는 부분에서만 생깁니다.',
        items: [
          '로컬 허브(Home Assistant)는 현장에서 자동화를 처리합니다 — [로컬 스마트홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide)를 참조하십시오.',
          '현장에 머무는 처리에서는 국경 간 이전이 생기지 않습니다. 클라우드 기능, 원격 접속, 업데이트 확인은 데이터를 밖으로 보낼 수 있습니다.',
          '실제로 저장하는 데이터로 수집 범위를 한정하고 보관 기간도 직접 정할 수 있습니다.',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: '로컬 음성·AI: 음성에 대한 클라우드 처리수탁자 없음',
        content:
          '**로컬 음성과 로컬 LLM은 음성과 가정 맥락에 대한 클라우드 처리수탁자를 없앨 수 있습니다.** 음성 녹음은 개인정보이며, 개인정보 보호법(PIPA)상 어떤 범주로 다뤄지는지는 처리 목적과 방식에 따라 달라질 수 있으므로 최신 개인정보보호위원회(PIPC) 안내를 확인하십시오.',
        items: [
          '로컬 Whisper 및 Piper가 음성 처리를 기기에서 유지합니다 — [완전 로컬 음성 어시스턴트 구축](/ko/smart-home/local-voice-assistant-smart-home)을 참조하십시오.',
          '[Ollama 통합](/ko/smart-home/home-assistant-ollama-integration)을 통한 로컬 LLM이 자연어 처리를 로컬에서 수행합니다.',
          '일반적인 로컬 프라이빗 AI는 [로컬 LLM이란?](/ko/local-llms/what-are-local-llms)(클러스터 간)을 참조하십시오.',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: '로컬 구성이 다루지 못하는 부분',
        content:
          '**로컬 구성은 일부 외부 처리수탁자를 없애지만, 사용자 본인의 책임이나 모든 외부 연결을 없애지는 않습니다.** 다음 항목은 여전히 남습니다.',
        items: [
          '원격 접속, 업데이트 확인, 클라우드 연동(음성 서비스, 클라우드 백업 등)은 여전히 제조사로 데이터를 보낼 수 있으므로 하나씩 확인하십시오.',
          '보안은 사용자의 몫입니다. 한국인터넷진흥원(KISA)과 한국소비자원은 2026. 11. 12. 시중 IP 카메라 10개 제품을 점검한 결과 3개 제품은 사용자 인증 절차가 미비했고 6개 제품은 제조사가 보안 업데이트를 언제까지 지원하는지 알 수 없었다고 밝혔습니다 ([KISA 보도자료](https://www.kisa.or.kr/402/form?postSeq=2657)). 기기를 고를 때 업데이트 지원 기간과 인증 방식을 확인하십시오.',
          '기기를 고를 때 기본 설정이 데이터를 제조사와 공유하는지 확인하고, 앱·클라우드·기기가 서로 다른 회사 제품이라면 각 회사의 개인정보 처리방침에서 그 회사의 역할(수탁자 또는 개인정보처리자)을 확인하십시오.',
        ],
      },
      checklist: {
        id: 'checklist',
        title: '한국 체크리스트',
        content:
          '**가정 데이터를 가능한 한 자신의 하드웨어에 유지하려면 로컬 지원 기기, 로컬 허브, 로컬 음성/AI를 우선시하십시오.** 표는 PIPA 관련 항목에서 클라우드와 로컬을 대조합니다. 이 가이드는 개인정보 보호법(PIPA)과 개인정보보호위원회(PIPC)에 초점을 맞추며, 2026년 개정법은 2026년 9월 11일부터 시행 중입니다.',
        columns: ['항목', '클라우드 기기', '로컬 구성'],
        rows: [
          { '항목': '데이터 위치', '클라우드 기기': '제조사 데이터센터', '로컬 구성': '내 집, 클라우드 기능 포함' },
          { '항목': '처리수탁자', '클라우드 기기': '제조사(제3자)', '로컬 구성': '로컬 기능에는 없음' },
          { '항목': '음성 데이터', '클라우드 기기': '클라우드에서 처리', '로컬 구성': '기기 내(Whisper/Piper)' },
          { '항목': '주요 의무', '클라우드 기기': '수탁자 계약, 국외 이전', '로컬 구성': '보안, 카메라 범위' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '스마트홈 기기는 PIPA와 관련이 있습니까?', a: '네, 데이터를 처리하는 제조사에게는 관련이 있습니다. 스마트홈 기기는 재실, 루틴, 음성, 영상 등 개인 데이터를 생성하며, 클라우드 기기는 데이터를 제조사 서버로 전송해 서비스에 따라 제조사가 처리수탁자 또는 개인정보처리자로 개입합니다.' },
          { q: '로컬이면 처리수탁자가 없습니까?', a: '자신의 하드웨어에서만 실행되는 기능에는 외부 처리수탁자가 없습니다. 원격 접속, 업데이트, 클라우드 연동에는 여전히 제조사가 관여할 수 있으므로 각 연결을 확인하십시오. 로컬 처리는 데이터 최소화를 지원하지만 그것만으로 구성이 법을 준수하게 되는 것은 아닙니다.' },
          { q: '음성 데이터는 PIPA에서 특히 문제가 됩니까?', a: '음성 녹음은 개인 데이터이며, 클라우드 어시스턴트는 제조사 서버에서 이를 처리할 수 있습니다. 로컬 음성-텍스트 변환(Whisper)과 텍스트-음성 변환(Piper)을 사용하면 음성 처리가 기기 내에서 이루어져 음성에 대한 클라우드 처리수탁자를 피할 수 있습니다. 어떤 범주로 다뤄지는지는 처리 목적과 방식에 따라 달라질 수 있습니다.' },
          { q: '한국에서 호스팅되는 스마트홈 옵션이 있습니까?', a: '로컬 우선 구성은 대체로 더 강한 프라이버시 옵션입니다. 로컬로 실행되는 기능은 호스팅 위치에 의존하지 않기 때문입니다. 사용하는 클라우드 기능에 대해서는 제공자가 데이터를 어디서 처리하는지 확인하고 구체적인 필요에 맞는 개인정보보호 전문가와 상담하십시오.' },
          { q: 'PIPA는 내 집의 스마트홈에도 적용됩니까?', a: '적용 여부는 사용 방식에 따라 달라질 수 있습니다. 집 안에서 순수하게 개인적으로 쓰는 경우와 달리, 클라우드 제조사의 처리는 해당 업체의 책임이며, 공용 공간이나 이웃의 공간을 촬영하는 카메라는 별도 규율 대상이 될 수 있습니다. 정확한 적용 범위는 현행 법령과 개인정보보호위원회(PIPC) 안내를 확인하거나 전문가와 상담하십시오.' },
          { q: '현관 카메라나 도어벨이 개인정보 문제를 일으킬 수 있습니까?', a: '그럴 수 있습니다. 공용 복도·도로·이웃 세대를 지속적으로 촬영하는 카메라는 단순한 가정 내 사용으로 보기 어려울 수 있어 영상정보 관련 의무가 문제될 수 있습니다. 카메라는 본인 공간만 향하게 하고, 공용 구역은 가능한 한 마스킹하며, 최신 PIPC 안내나 전문가에게 확인하십시오.' },
          { q: '스마트홈에서 가장 중요한 개인정보 원칙은 무엇입니까?', a: '클라우드 제조사가 데이터를 처리하면 최소 수집 원칙과 수탁자 관리(위탁) 의무가 핵심입니다. 외부 처리수탁자가 없는 로컬 구성은 이러한 부담을 크게 줄이지만, 본인 공간 밖을 촬영하는 경우의 의무까지 없애지는 않습니다.' },
          { q: '스마트 카메라를 고를 때 무엇을 확인해야 합니까?', a: '한국인터넷진흥원(KISA)과 한국소비자원이 2026. 11. 12. 발표한 IP 카메라 10개 제품 점검에서는 3개 제품의 사용자 인증이 미비했고 6개 제품은 제조사가 보안 업데이트를 언제까지 지원하는지 알 수 없었습니다. 보안 업데이트 지원 기간, 사용자 인증 방식, 데이터가 제조사 서버로 나가는지 여부를 제품 설명과 개인정보 처리방침에서 확인하십시오.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[스마트홈 프라이버시 위험](/ko/smart-home/smart-home-privacy-risks) — PIPA를 고려한 구성이 방지하는 위험',
          '[로컬 스마트홈 완전 가이드](/ko/smart-home/local-smart-home-complete-guide) — 프라이빗 스택 구축',
          '[Ollama를 Home Assistant에 연결](/ko/smart-home/home-assistant-ollama-integration) — 로컬 AI, 클라우드 처리수탁자 없음',
          '[로컬 LLM이란?](/ko/local-llms/what-are-local-llms) — 클러스터 간: 로컬 프라이빗 AI',
          '[EU 데이터법과 당신의 스마트홈 (2026년)](/ko/smart-home/eu-data-act-smart-home-2027) — EU 데이터법이 GDPR을 보완하는 방식',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '개인정보 보호법(PIPA)을 고려한 프라이빗 스마트홈 구축 가이드 (한국, 2026)',
      description: '프라이빗 스마트홈과 개인정보 보호법(PIPA): 로컬 처리로 달라지는 점, 가정 내 사용의 한계, 남는 과제를 정리한 한국 가이드와 체크리스트.',
      url: 'https://www.promptquorum.com/ko/smart-home/private-smart-home-gdpr',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: '개인정보 보호법(PIPA)' }, { '@type': 'Thing', name: '스마트홈 프라이버시' }, { '@type': 'Thing', name: '데이터 상주' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        { '@type': 'Question', name: '스마트홈 기기는 PIPA와 관련이 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '네, 데이터를 처리하는 제조사에게는 관련이 있습니다. 스마트홈 기기는 재실, 루틴, 음성, 영상 등 개인 데이터를 생성하며, 클라우드 기기는 데이터를 제조사 서버로 전송해 서비스에 따라 제조사가 처리수탁자 또는 개인정보처리자로 개입합니다.' } },
        { '@type': 'Question', name: '로컬이면 처리수탁자가 없습니까?', acceptedAnswer: { '@type': 'Answer', text: '자신의 하드웨어에서만 실행되는 기능에는 외부 처리수탁자가 없습니다. 원격 접속, 업데이트, 클라우드 연동에는 여전히 제조사가 관여할 수 있으므로 각 연결을 확인하십시오. 로컬 처리는 데이터 최소화를 지원하지만 그것만으로 구성이 법을 준수하게 되는 것은 아닙니다.' } },
        { '@type': 'Question', name: '음성 데이터는 PIPA에서 특히 문제가 됩니까?', acceptedAnswer: { '@type': 'Answer', text: '음성 녹음은 개인 데이터이며, 클라우드 어시스턴트는 제조사 서버에서 이를 처리할 수 있습니다. 로컬 음성-텍스트 변환(Whisper)과 텍스트-음성 변환(Piper)을 사용하면 음성 처리가 기기 내에서 이루어져 음성에 대한 클라우드 처리수탁자를 피할 수 있습니다. 어떤 범주로 다뤄지는지는 처리 목적과 방식에 따라 달라질 수 있습니다.' } },
        { '@type': 'Question', name: '한국에서 호스팅되는 스마트홈 옵션이 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '로컬 우선 구성은 대체로 더 강한 프라이버시 옵션입니다. 로컬로 실행되는 기능은 호스팅 위치에 의존하지 않기 때문입니다. 사용하는 클라우드 기능에 대해서는 제공자가 데이터를 어디서 처리하는지 확인하고 구체적인 필요에 맞는 개인정보보호 전문가와 상담하십시오.' } },
        { '@type': 'Question', name: 'PIPA는 내 집의 스마트홈에도 적용됩니까?', acceptedAnswer: { '@type': 'Answer', text: '적용 여부는 사용 방식에 따라 달라질 수 있습니다. 집 안에서 순수하게 개인적으로 쓰는 경우와 달리, 클라우드 제조사의 처리는 해당 업체의 책임이며, 공용 공간이나 이웃의 공간을 촬영하는 카메라는 별도 규율 대상이 될 수 있습니다. 정확한 적용 범위는 현행 법령과 개인정보보호위원회(PIPC) 안내를 확인하거나 전문가와 상담하십시오.' } },
        { '@type': 'Question', name: '현관 카메라나 도어벨이 개인정보 문제를 일으킬 수 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '그럴 수 있습니다. 공용 복도·도로·이웃 세대를 지속적으로 촬영하는 카메라는 단순한 가정 내 사용으로 보기 어려울 수 있어 영상정보 관련 의무가 문제될 수 있습니다. 카메라는 본인 공간만 향하게 하고, 공용 구역은 가능한 한 마스킹하며, 최신 PIPC 안내나 전문가에게 확인하십시오.' } },
        { '@type': 'Question', name: '스마트홈에서 가장 중요한 개인정보 원칙은 무엇입니까?', acceptedAnswer: { '@type': 'Answer', text: '클라우드 제조사가 데이터를 처리하면 최소 수집 원칙과 수탁자 관리(위탁) 의무가 핵심입니다. 외부 처리수탁자가 없는 로컬 구성은 이러한 부담을 크게 줄이지만, 본인 공간 밖을 촬영하는 경우의 의무까지 없애지는 않습니다.' } },
        { '@type': 'Question', name: '스마트 카메라를 고를 때 무엇을 확인해야 합니까?', acceptedAnswer: { '@type': 'Answer', text: '한국인터넷진흥원(KISA)과 한국소비자원이 2026. 11. 12. 발표한 IP 카메라 10개 제품 점검에서는 3개 제품의 사용자 인증이 미비했고 6개 제품은 제조사가 보안 업데이트를 언제까지 지원하는지 알 수 없었습니다. 보안 업데이트 지원 기간, 사용자 인증 방식, 데이터가 제조사 서버로 나가는지 여부를 제품 설명과 개인정보 처리방침에서 확인하십시오.' } },
      ],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-fr.webp',
    title: 'Construire une maison connectée privée respectueuse du RGPD (UE, 2026)',
    seoTitle: 'Maison connectée privée respectueuse du RGPD (UE 2026)',
    intro:
      'Une maison connectée locale garde l\'essentiel du traitement sur votre propre matériel chez vous. Cela soutient la minimisation des données du RGPD et retire les fournisseurs cloud du rôle de sous-traitant pour les fonctions qui tournent en local, sans rendre une installation conforme à elle seule. Ce guide axé sur l\'UE explique comment le RGPD s\'applique aux appareils connectés, où s\'arrête l\'exception domestique, où les appareils cloud envoient les données, ce qu\'une installation locale laisse ouvert, et propose une liste d\'achat pour une configuration privée.',
    metaDescription:
      'Maison connectée privée et RGPD : ce que change le traitement local, où s\'arrête l\'exception domestique et ce qui reste ouvert. Guide UE, liste d\'achat.',
    twitterDescription:
      'Une maison connectée locale peut soutenir la minimisation des données du RGPD, mais le cloud, l\'accès à distance et les caméras extérieures peuvent ramener des obligations. Un guide UE.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Foyers de l\'UE voulant une maison connectée respectueuse de la vie privée',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'rgpd maison connectée vie privée',
      'maison connectée privée ue',
      'rgpd appareils connectés',
      'résidence données maison connectée',
      'maison connectée locale rgpd',
    ],
    leadAnswerBlock:
      '**Une maison connectée locale peut soutenir la minimisation des données du RGPD, car les données d\'appareils, de voix et de caméra peuvent rester sur votre matériel.** Le cloud, l\'accès à distance et les caméras qui filment l\'espace public peuvent ramener des obligations.',
    quickAnswerTop: {
      fr: {
        question: 'Une maison connectée locale est-elle respectueuse du RGPD ?',
        answer:
          'Cela peut aider, mais ce n\'est pas automatique. Traiter les données d\'appareils, de voix et de caméra sur votre propre matériel soutient la minimisation des données du RGPD et évite un sous-traitant cloud pour ces fonctions. Les fonctions cloud, l\'accès à distance et les caméras qui filment l\'espace public ou la propriété d\'un voisin peuvent ramener des obligations du RGPD.',
        bullets: [
          'Le traitement local tient les fonctions locales à l\'écart des serveurs du fabricant',
          'Moins de sous-traitants externes, pas zéro : mises à jour et accès à distance peuvent impliquer des fabricants',
          'La voix locale (Whisper/Piper) évite le traitement vocal cloud',
          'Les caméras qui filment l\'espace public sortent de l\'exception domestique',
          'La sécurité (art. 32 du RGPD) reste votre tâche dans une installation locale',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Le RGPD et le foyer connecté', anchor: 'gdpr-home' },
      { label: 'Exception domestique', anchor: 'household-exemption' },
      { label: 'Où les appareils cloud envoient les données', anchor: 'cloud-data' },
      { label: 'Résidence des données via traitement local', anchor: 'residency' },
      { label: 'Voix et IA locales', anchor: 'local-voice-ai' },
      { label: 'Ce qu\'une installation locale ne couvre pas', anchor: 'local-limits' },
      { label: 'Liste d\'achat UE', anchor: 'checklist' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Une maison connectée locale peut traiter les données d\'appareils, de voix et de caméra sur votre propre matériel, ce qui soutient la minimisation des données du RGPD et évite un sous-traitant cloud pour ces fonctions.' },
      { type: 'plain-terms', content: 'Envoyer les données de votre foyer au cloud d\'un fabricant implique ce fabricant comme sous-traitant ou comme responsable de traitement, selon le service. Une maison connectée locale l\'évite pour les fonctions qui tournent sur votre propre matériel. L\'accès à distance, les mises à jour et les intégrations cloud peuvent encore impliquer des tiers : vérifiez chacun.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Le traitement local garde les données d\'appareils, de voix et de caméra sur votre propre matériel pour les fonctions qui tournent en local',
          'Sans fonction cloud, aucun fabricant ne traite ces données ; l\'accès à distance, les mises à jour et les intégrations peuvent encore impliquer des fabricants',
          'La voix locale (Whisper + Piper) et un LLM local évitent le traitement vocal/IA cloud',
          'Cela soutient la minimisation des données du RGPD, mais ne rend pas une installation conforme à elle seule',
          'Les appareils cloud envoient des données personnelles à des serveurs du fabricant, qui agit comme sous-traitant ou comme responsable de traitement',
          'Le RGPD exclut l\'usage strictement domestique, mais les caméras qui filment l\'espace public ou la propriété d\'un voisin sortent de cette exception',
          'Ce guide est une information générale et non un conseil juridique ; interrogez un professionnel de la protection des données sur votre propre situation',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'Le RGPD et le foyer connecté',
        content:
          '**Le RGPD régit les données personnelles, et une maison connectée en génère beaucoup : présence, routines, voix et vidéo.** Où ces données sont traitées détermine qui intervient et à quel point elles sont exposées.',
        items: [
          'Les données de la maison connectée (présence, enregistrements, images) sont des données personnelles selon le RGPD.',
          'Le traitement cloud implique un fabricant qui, selon le service, est sous-traitant (RGPD art. 28) ou responsable de traitement pour son propre compte.',
          'Le traitement local garde ces données sur votre matériel, sans sous-traitant externe pour ces fonctions.',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: 'Quand le RGPD s\'applique chez soi (exception domestique)',
        content:
          '**Le RGPD ne s\'applique pas aux activités strictement personnelles ou domestiques (art. 2, par. 2, point c), mais les autorités interprètent cette exception de manière restrictive.** Une caméra qui filme au-delà de votre propriété, ou un service cloud qui traite des données pour ses propres finalités, réactive les obligations du RGPD.',
        items: [
          'Les données que vous traitez uniquement chez vous, à des fins privées, peuvent relever de l\'exception domestique.',
          'Dans l\'arrêt Ryneš (C-212/13, 11 décembre 2014), la CJUE a jugé qu\'une caméra qui enregistre en continu, même partiellement, l\'espace public n\'est pas une activité purement domestique. Cet arrêt a été rendu sous la directive 95/46/CE ; les lignes directrices du CEPD reprennent le même raisonnement pour le RGPD.',
          'Les lignes directrices du CEPD sur les dispositifs vidéo interprètent l\'exception de façon restrictive. Leur exemple est une caméra qui couvre un jardin clos : l\'exception ne peut s\'appliquer que si la caméra ne s\'étend pas, même partiellement, à l\'espace public ou à une propriété voisine — voir [Lignes directrices 3/2019 du CEPD](https://www.edpb.europa.eu/documents/guideline/guidelines-32019-on-processing-of-personal-data-through-video-devices_fr).',
          'L\'autorité irlandaise de protection des données (DPC) a fait état de 157 plaintes en 2024 sur des dispositifs d\'enregistrement tels que la vidéosurveillance domestique et les sonnettes connectées, et conseille de ne pas filmer les trottoirs et chaussées publics ni les maisons et jardins des voisins ([étude de cas de la DPC, en anglais](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)).',
          'Le fabricant d\'un appareil cloud reste soumis au RGPD pour son propre traitement (le considérant 18 vise aussi ceux qui fournissent les moyens du traitement domestique), et la reconnaissance faciale ou d\'autres fonctions biométriques déclenchent des règles plus strictes ; consultez un professionnel de la protection des données.',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: 'Où les appareils cloud envoient les données',
        content:
          '**Les appareils de maison connectée cloud peuvent transmettre les données d\'usage, les requêtes vocales et les images de caméra aux serveurs du fabricant, parfois hors de l\'UE.** Selon le service, le fabricant agit comme sous-traitant ou comme responsable de traitement pour ses propres finalités, et les transferts hors de l\'UE peuvent soulever d\'autres questions.',
        items: [
          'L\'usage et la télémétrie peuvent circuler vers les systèmes d\'analyse du fabricant.',
          'Les assistants vocaux peuvent traiter les enregistrements dans le cloud.',
          'Les images de caméra peuvent être stockées sur les serveurs du fabricant — voir [risques de confidentialité de la maison connectée](/fr/smart-home/smart-home-privacy-risks).',
          'Lorsqu\'un fabricant agit comme responsable de traitement, vous pouvez demander l\'accès à vos données (art. 15 du RGPD) ou leur effacement (art. 17) ; commencez par la voie de contact indiquée dans sa politique de confidentialité.',
        ],
      },
      residency: {
        id: 'residency',
        title: 'Résidence des données via traitement local',
        content:
          '**Le traitement local garde les données sur votre propre matériel par défaut : ce qui est traité uniquement sur place ne quitte pas votre foyer, sauf si une fonction l\'envoie à l\'extérieur.** Cela soutient les principes du RGPD de minimisation et de limitation de la conservation ; les questions de résidence ne se posent que pour les parties qui utilisent le cloud.',
        items: [
          'Un hub local (Home Assistant) traite les automatisations sur place — voir [le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide).',
          'Un traitement qui reste sur place ne crée pas de transfert transfrontalier ; les fonctions cloud, l\'accès à distance et les vérifications de mise à jour peuvent toutefois envoyer des données.',
          'Vous limitez la collecte à ce que votre installation stocke réellement et fixez vous-même la durée de conservation.',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: 'Voix et IA locales : pas de sous-traitant cloud pour votre voix',
        content:
          '**La voix locale et un LLM local peuvent supprimer le sous-traitant cloud pour votre parole et le contexte de votre foyer.** Les enregistrements vocaux sont des données personnelles ; ils ne deviennent des données biométriques de catégorie particulière (art. 9 du RGPD) que lorsqu\'ils sont traités pour identifier une personne de manière unique.',
        items: [
          'Whisper et Piper locaux gardent le traitement vocal sur l\'appareil — voir [construire un assistant vocal entièrement local](/fr/smart-home/local-voice-assistant-smart-home).',
          'Un LLM local via l\'[intégration Ollama](/fr/smart-home/home-assistant-ollama-integration) garde le traitement du langage naturel local.',
          'Pour l\'IA locale privée en général, voir [qu\'est-ce qu\'un LLM local](/fr/local-llms/what-are-local-llms) (inter-clusters).',
          'Dans son livre blanc de 2020 sur les assistants vocaux (en français), la CNIL invite les concepteurs à « privilégier le local au distant » et indique qu\'un appareil situé dans un domicile privé qui n\'échange rien avec un serveur extérieur peut potentiellement bénéficier de l\'exception domestique ([CNIL, Livre blanc](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)).',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: 'Ce qu\'une installation locale ne couvre pas',
        content:
          '**Une installation locale retire certains sous-traitants, mais pas vos propres obligations ni toutes les connexions externes.** Ces points restent ouverts.',
        items: [
          'L\'accès à distance, les vérifications de mise à jour et les intégrations cloud (un service vocal ou une sauvegarde cloud, par exemple) peuvent encore envoyer des données à des fabricants ; vérifiez chacun.',
          'Si le RGPD s\'applique à vous, par exemple parce qu\'une caméra couvre l\'espace public, l\'art. 32 demande des mesures de sécurité adaptées au risque. Sur un réseau domestique, cela comprend typiquement des mises à jour rapides, des identifiants solides et une séparation des réseaux.',
          'L\'art. 25 impose aux responsables de traitement la protection des données dès la conception et par défaut ; en choisissant un appareil, vérifiez si ses réglages par défaut partagent des données avec le fabricant.',
          'Lorsque l\'appareil, l\'appli et le service cloud viennent d\'entreprises différentes, l\'art. 26 (responsables conjoints) et l\'art. 28 (contrats de sous-traitance) peuvent déterminer qui est responsable de quoi ; la politique de confidentialité du fabricant devrait indiquer son rôle.',
          'D\'autres règles de l\'UE s\'appliquent en plus du RGPD : l\'art. 5, par. 3, de la directive ePrivacy couvre l\'accès aux informations stockées sur un appareil, le [Data Act de l\'UE](https://digital-strategy.ec.europa.eu/fr/policies/data-act) s\'applique depuis le 12 septembre 2025, et les obligations de notification du Cyber Resilience Act pour les fabricants s\'appliquent depuis le 11 septembre 2026, les obligations principales à partir du 11 décembre 2027 ([Commission européenne](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_fr)).',
        ],
      },
      checklist: {
        id: 'checklist',
        title: 'Liste d\'achat UE',
        content:
          '**Privilégiez les appareils à capacité locale, un hub local et la voix/IA locales pour garder les données de votre foyer sur votre propre matériel autant que possible.** Le tableau oppose cloud et local sur des points pertinents pour le RGPD.',
        columns: ['Facteur', 'Appareil cloud', 'Configuration locale'],
        rows: [
          { 'Facteur': 'Emplacement des données', 'Appareil cloud': 'Centre de données du fabricant', 'Configuration locale': 'Votre foyer, plus fonctions cloud' },
          { 'Facteur': 'Sous-traitant', 'Appareil cloud': 'Fabricant (tiers)', 'Configuration locale': 'Aucun pour les fonctions locales' },
          { 'Facteur': 'Données vocales', 'Appareil cloud': 'Traitées dans le cloud', 'Configuration locale': 'Sur l\'appareil (Whisper/Piper)' },
          { 'Facteur': 'Obligations typiques', 'Appareil cloud': 'Contrat de sous-traitance, transferts', 'Configuration locale': 'Sécurité, champ des caméras' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Les appareils de maison connectée sont-ils concernés par le RGPD ?', a: 'Oui, pour les fabricants qui traitent les données. Les appareils de maison connectée génèrent des données personnelles telles que présence, routines, voix et vidéo. Les appareils cloud qui les envoient aux serveurs du fabricant impliquent un fabricant comme sous-traitant ou responsable de traitement, tandis que votre usage strictement domestique reste en grande partie hors du RGPD (art. 2, par. 2, point c).' },
          { q: 'Local signifie-t-il qu\'il n\'y a pas de sous-traitant ?', a: 'Pour les fonctions qui tournent entièrement sur votre propre matériel, il n\'y a pas de sous-traitant externe. L\'accès à distance, les mises à jour et les intégrations cloud peuvent encore impliquer des fabricants : vérifiez chaque connexion. Le traitement local soutient la minimisation des données, mais ne rend pas une installation conforme à lui seul.' },
          { q: 'Les données vocales sont-elles un problème particulier du RGPD ?', a: 'Les enregistrements vocaux sont des données personnelles. Ils comptent comme données biométriques de catégorie particulière (art. 9) uniquement lorsqu\'ils servent à identifier une personne de manière unique. Les assistants cloud traitent les enregistrements sur les serveurs du fabricant ; la reconnaissance vocale (Whisper) et la synthèse vocale (Piper) locales gardent ce traitement sur l\'appareil.' },
          { q: 'Existe-t-il des options de maison connectée hébergées dans l\'UE ?', a: 'Une configuration local-first figure généralement parmi les options de confidentialité les plus solides, car les fonctions qui tournent en local ne dépendent pas d\'un lieu d\'hébergement. Pour toute fonction cloud que vous utilisez, vérifiez où le fournisseur traite les données et consultez un professionnel de la protection des données pour vos besoins spécifiques.' },
          { q: 'Le RGPD s\'applique-t-il vraiment à ma maison connectée ?', a: 'Souvent pas pour un usage strictement privé : le RGPD exclut le traitement effectué par une personne physique pour une activité strictement personnelle ou domestique. L\'exception est toutefois interprétée de façon restrictive — elle ne couvre pas un fabricant qui traite vos données dans son cloud, et elle peut disparaître si une caméra filme l\'espace public ou la propriété d\'un voisin.' },
          { q: 'Ma sonnette ou ma caméra extérieure peut-elle enfreindre le RGPD ?', a: 'C\'est possible. Selon l\'arrêt Ryneš de la CJUE (rendu sous la directive 95/46/CE) et les lignes directrices du CEPD sur les dispositifs vidéo, une caméra qui filme en continu une partie de la rue ou la propriété d\'un voisin n\'est en général pas une activité domestique ; des obligations telles que la base légale, la transparence et la durée de conservation peuvent alors vous incomber. Orientez les caméras vers votre propriété, masquez les zones publiques si possible et interrogez votre autorité nationale de protection des données ou un professionnel.' },
          { q: 'Quels articles du RGPD comptent le plus pour une maison connectée ?', a: 'Principalement l\'art. 5 (minimisation des données, limitation de la conservation) et l\'art. 28 (contrats de sous-traitance) dès qu\'un fournisseur cloud traite vos données. Une installation locale sans sous-traitant externe réduit nettement ces obligations, sans supprimer celles qui s\'appliquent si vous filmez au-delà de votre propriété.' },
          { q: 'Puis-je demander à un fabricant mes données ou leur effacement ?', a: 'Lorsqu\'un fabricant agit comme responsable de traitement de vos données personnelles, l\'art. 15 du RGPD vous donne un droit d\'accès et l\'art. 17 un droit à l\'effacement dans les conditions qu\'il fixe. Commencez par la voie de contact de sa politique de confidentialité ; en cas d\'échec, votre autorité nationale de protection des données peut vous aider.' },
          { q: 'Combien de temps conserver les enregistrements d\'une caméra ?', a: 'Si le RGPD s\'applique à votre caméra, les lignes directrices du CEPD indiquent que, dans la plupart des cas (par exemple pour détecter du vandalisme), les enregistrements devraient être effacés, idéalement de façon automatique, après quelques jours, et que plus la durée de conservation est longue (surtout au-delà de 72 heures), plus il faut de justification. Une fenêtre d\'effacement courte et automatique est le réglage par défaut le plus sûr.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Risques de confidentialité de la maison connectée](/fr/smart-home/smart-home-privacy-risks) — les risques que les configurations respectueuses du RGPD évitent',
          '[Le guide complet de la maison connectée locale](/fr/smart-home/local-smart-home-complete-guide) — construire le stack privé',
          '[Connecter Ollama à Home Assistant](/fr/smart-home/home-assistant-ollama-integration) — IA locale, pas de sous-traitant cloud',
          '[Qu\'est-ce qu\'un LLM local](/fr/local-llms/what-are-local-llms) — inter-clusters : IA locale privée',
          '[Le Data Act européen et votre maison connectée (2026)](/fr/smart-home/eu-data-act-smart-home-2027) — comment le Data Act complète le RGPD',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Construire une maison connectée privée respectueuse du RGPD (UE, 2026)',
      description: 'Maison connectée privée et RGPD : ce que change le traitement local, où s\'arrête l\'exception domestique et ce qui reste ouvert. Guide UE, liste d\'achat.',
      url: 'https://www.promptquorum.com/fr/smart-home/private-smart-home-gdpr',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'RGPD' }, { '@type': 'Thing', name: 'Confidentialité de la maison connectée' }, { '@type': 'Thing', name: 'Résidence des données' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: [
        { '@type': 'Question', name: 'Les appareils de maison connectée sont-ils concernés par le RGPD ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui, pour les fabricants qui traitent les données. Les appareils de maison connectée génèrent des données personnelles telles que présence, routines, voix et vidéo. Les appareils cloud qui les envoient aux serveurs du fabricant impliquent un fabricant comme sous-traitant ou responsable de traitement, tandis que votre usage strictement domestique reste en grande partie hors du RGPD (art. 2, par. 2, point c).' } },
        { '@type': 'Question', name: 'Local signifie-t-il qu\'il n\'y a pas de sous-traitant ?', acceptedAnswer: { '@type': 'Answer', text: 'Pour les fonctions qui tournent entièrement sur votre propre matériel, il n\'y a pas de sous-traitant externe. L\'accès à distance, les mises à jour et les intégrations cloud peuvent encore impliquer des fabricants : vérifiez chaque connexion. Le traitement local soutient la minimisation des données, mais ne rend pas une installation conforme à lui seul.' } },
        { '@type': 'Question', name: 'Les données vocales sont-elles un problème particulier du RGPD ?', acceptedAnswer: { '@type': 'Answer', text: 'Les enregistrements vocaux sont des données personnelles. Ils comptent comme données biométriques de catégorie particulière (art. 9) uniquement lorsqu\'ils servent à identifier une personne de manière unique. Les assistants cloud traitent les enregistrements sur les serveurs du fabricant ; la reconnaissance vocale (Whisper) et la synthèse vocale (Piper) locales gardent ce traitement sur l\'appareil.' } },
        { '@type': 'Question', name: 'Existe-t-il des options de maison connectée hébergées dans l\'UE ?', acceptedAnswer: { '@type': 'Answer', text: 'Une configuration local-first figure généralement parmi les options de confidentialité les plus solides, car les fonctions qui tournent en local ne dépendent pas d\'un lieu d\'hébergement. Pour toute fonction cloud que vous utilisez, vérifiez où le fournisseur traite les données et consultez un professionnel de la protection des données pour vos besoins spécifiques.' } },
        { '@type': 'Question', name: 'Le RGPD s\'applique-t-il vraiment à ma maison connectée ?', acceptedAnswer: { '@type': 'Answer', text: 'Souvent pas pour un usage strictement privé : le RGPD exclut le traitement effectué par une personne physique pour une activité strictement personnelle ou domestique. L\'exception est toutefois interprétée de façon restrictive — elle ne couvre pas un fabricant qui traite vos données dans son cloud, et elle peut disparaître si une caméra filme l\'espace public ou la propriété d\'un voisin.' } },
        { '@type': 'Question', name: 'Ma sonnette ou ma caméra extérieure peut-elle enfreindre le RGPD ?', acceptedAnswer: { '@type': 'Answer', text: 'C\'est possible. Selon l\'arrêt Ryneš de la CJUE (rendu sous la directive 95/46/CE) et les lignes directrices du CEPD sur les dispositifs vidéo, une caméra qui filme en continu une partie de la rue ou la propriété d\'un voisin n\'est en général pas une activité domestique ; des obligations telles que la base légale, la transparence et la durée de conservation peuvent alors vous incomber. Orientez les caméras vers votre propriété, masquez les zones publiques si possible et interrogez votre autorité nationale de protection des données ou un professionnel.' } },
        { '@type': 'Question', name: 'Quels articles du RGPD comptent le plus pour une maison connectée ?', acceptedAnswer: { '@type': 'Answer', text: 'Principalement l\'art. 5 (minimisation des données, limitation de la conservation) et l\'art. 28 (contrats de sous-traitance) dès qu\'un fournisseur cloud traite vos données. Une installation locale sans sous-traitant externe réduit nettement ces obligations, sans supprimer celles qui s\'appliquent si vous filmez au-delà de votre propriété.' } },
        { '@type': 'Question', name: 'Puis-je demander à un fabricant mes données ou leur effacement ?', acceptedAnswer: { '@type': 'Answer', text: 'Lorsqu\'un fabricant agit comme responsable de traitement de vos données personnelles, l\'art. 15 du RGPD vous donne un droit d\'accès et l\'art. 17 un droit à l\'effacement dans les conditions qu\'il fixe. Commencez par la voie de contact de sa politique de confidentialité ; en cas d\'échec, votre autorité nationale de protection des données peut vous aider.' } },
        { '@type': 'Question', name: 'Combien de temps conserver les enregistrements d\'une caméra ?', acceptedAnswer: { '@type': 'Answer', text: 'Si le RGPD s\'applique à votre caméra, les lignes directrices du CEPD indiquent que, dans la plupart des cas (par exemple pour détecter du vandalisme), les enregistrements devraient être effacés, idéalement de façon automatique, après quelques jours, et que plus la durée de conservation est longue (surtout au-delà de 72 heures), plus il faut de justification. Une fenêtre d\'effacement courte et automatique est le réglage par défaut le plus sûr.' } },
      ],
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-ja.webp',
    title: 'GDPR に配慮したプライベートなスマートホームを作る（EU・2026）',
    seoTitle: 'GDPR に配慮したプライベートスマートホーム（EU 2026）',
    intro:
      'ローカルスマートホームは、処理の大部分を自宅の自分のハードウェアで行います。これにより GDPR のデータ最小化をサポートでき、ローカルで動く機能についてはクラウド事業者が処理者として関与しなくなりますが、それだけで構成が適法になるわけではありません。本 EU 向けガイドは、GDPR が接続機器にどう適用されるか、家庭内活動の例外がどこで終わるか、クラウド機器がどこへデータを送るか、ローカル構成で残る課題は何かを説明し、プライベートな構成のための購入チェックリストを示します。',
    metaDescription:
      'GDPR に配慮したプライベートスマートホーム：ローカル処理で変わる点、家庭内活動の例外の限界、残る課題を整理した EU 向けガイドとチェックリスト。',
    twitterDescription:
      'ローカルスマートホームは GDPR のデータ最小化をサポートできますが、クラウド機能・遠隔アクセス・屋外カメラでは義務が生じ得ます。EU ガイド。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    audience: 'プライバシーに配慮したスマートホームを望む EU の世帯',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'gdpr スマートホーム プライバシー',
      'プライベート スマートホーム eu',
      'gdpr 接続機器',
      'データレジデンシー スマートホーム',
      'ローカル スマートホーム gdpr',
    ],
    leadAnswerBlock:
      '**ローカルスマートホームは、機器・音声・カメラのデータを自宅のハードウェアにとどめられるため、GDPR のデータ最小化の原則をサポートできます。** ただし、クラウド機能、遠隔アクセス、公共空間や隣家の敷地を撮影するカメラには、引き続き GDPR の義務が生じ得ます。',
    quickAnswerTop: {
      ja: {
        question: 'ローカルスマートホームは GDPR の面で有利ですか？',
        answer:
          '役立ちますが、自動的に適法になるわけではありません。機器・音声・カメラのデータを自分のハードウェアで処理すれば、GDPR のデータ最小化をサポートし、その機能についてクラウドの処理者を避けられます。ただし、クラウド機能、遠隔アクセス、公共空間や隣家の敷地を撮影するカメラには、引き続き GDPR の義務が生じ得ます。',
        bullets: [
          'ローカル処理は、ローカルで動く機能をメーカーのサーバーから切り離す',
          '外部の処理者は減るがゼロではない：アップデートや遠隔アクセスにメーカーが関わり得る',
          'ローカル音声（Whisper/Piper）はクラウド音声処理を避ける',
          '公共空間を撮影するカメラは家庭内活動の例外の対象外',
          'ローカル構成でもセキュリティ（GDPR 第32条）は自分の仕事',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'GDPR と接続された家', anchor: 'gdpr-home' },
      { label: '家庭内活動の例外', anchor: 'household-exemption' },
      { label: 'クラウド機器はどこへデータを送るか', anchor: 'cloud-data' },
      { label: 'ローカル処理によるデータレジデンシー', anchor: 'residency' },
      { label: 'ローカル音声とAI', anchor: 'local-voice-ai' },
      { label: 'ローカル構成で残る課題', anchor: 'local-limits' },
      { label: 'EU 購入チェックリスト', anchor: 'checklist' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ローカルスマートホームは機器・音声・カメラのデータを自分のハードウェアで処理でき、GDPR のデータ最小化をサポートし、その機能についてクラウドの処理者を避けられます。' },
      { type: 'plain-terms', content: '世帯のデータをメーカーのクラウドへ送ると、サービスによってそのメーカーが処理者または管理者として関与します。ローカルスマートホームは、自分のハードウェアで動く機能についてこれを避けます。遠隔アクセス、アップデート、クラウド連携には引き続き外部の事業者が関わり得るため、一つずつ確認してください。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'ローカル処理は、ローカルで動く機能について機器・音声・カメラのデータを自分のハードウェアにとどめる',
          'クラウド機能がなければ、そのデータを扱うメーカーは存在しない。遠隔アクセス、アップデート、連携にはメーカーが関わり得る',
          'ローカル音声（Whisper + Piper）とローカルLLMはクラウドの音声/AI処理を避ける',
          'これは GDPR のデータ最小化をサポートするが、それだけで構成が適法になるわけではない',
          'クラウド機器は個人データをメーカーのサーバーへ送り、メーカーはサービスにより処理者または管理者として動作する',
          'GDPR は純粋な家庭内利用を除外しますが、公共空間や隣家の敷地を撮影するカメラはその例外の対象外です',
          '本ガイドは一般的な情報であり法的助言ではありません。ご自身の状況についてはデータ保護の専門家に相談してください',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'GDPR と接続された家',
        content:
          '**GDPR は個人データを規律し、スマートホームはそれを大量に生成します：在宅、習慣、音声、映像。** そのデータがどこで処理されるかが、誰が関与しどれだけ露出するかを決めます。',
        items: [
          'スマートホームのデータ（在宅、録音、映像）は GDPR 上の個人データです。',
          'クラウド処理には、サービスにより処理者（GDPR 第28条）または独自の管理者となるメーカーが関与します。',
          'ローカル処理は、その機能についてデータを自分のハードウェアにとどめ、外部の処理者を置きません。',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: '自宅で GDPR が適用される場面（家庭内活動の例外）',
        content:
          '**GDPR は純粋に個人的または家庭内の活動には適用されません（第2条2項(c)）が、監督当局はこの例外を狭く解釈します。** 自分の敷地を超えて撮影するカメラや、事業者が自社の目的でデータを処理するクラウドサービスは、GDPR の義務を再び生じさせます。',
        items: [
          '自宅内だけで私的目的のために処理するデータは、家庭内活動の例外に当たり得ます。',
          'Ryneš 事件（C-212/13、2014年12月11日）で欧州司法裁判所（CJEU）は、公共空間を一部でも継続的に撮影するカメラは純粋な家庭内活動ではないと判断しました。この判決は旧データ保護指令（95/46/EC）の下で下されたもので、EDPB のガイドラインは同じ考え方を GDPR に当てはめています。',
          '欧州データ保護会議（EDPB）の映像機器ガイドラインは、この例外を狭く解釈します。例として、柵で囲まれた庭を撮影するカメラが挙げられ、例外が適用され得るのは、カメラが公共空間や隣接する敷地に部分的にも及ばない場合に限られます — [EDPB ガイドライン 3/2019](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-32019-processing-personal-data-through-video_en) を参照。',
          'アイルランドのデータ保護委員会（DPC）は、2024年に家庭用防犯カメラやスマートドアベルなどの録画機器について157件の苦情を受けたと報告し、公道や歩道、隣人の家や庭を撮影しないよう助言しています（[DPC の事例紹介、英語](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)）。',
          'クラウド機器のメーカーは自社の処理について引き続き GDPR の拘束を受けます（前文第18項は、家庭内活動のための処理手段を提供する者にも言及しています）。顔認識などの生体認証機能にはより厳しい規則が適用されます — データ保護の専門家に相談してください。',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: 'クラウド機器はどこへデータを送るか',
        content:
          '**クラウド型スマートホーム機器は、利用データ・音声クエリ・カメラ映像をメーカーのサーバーへ、ときに EU 外へ送信することがあります。** サービスによってメーカーは処理者、または自社目的の管理者となり、EU 域外への移転はさらに問題を生じ得ます。',
        items: [
          '利用とテレメトリは、メーカーの分析システムへ流れることがあります。',
          '音声アシスタントは、録音をクラウドで処理することがあります。',
          'カメラ映像は、メーカーのサーバーに保存されることがあります——[スマートホームのプライバシーリスク](/ja/smart-home/smart-home-privacy-risks)を参照。',
          'メーカーが管理者である場合、自分のデータへのアクセス（GDPR 第15条）や消去（第17条）を求められます。まずメーカーのプライバシーポリシーにある連絡窓口を使ってください。',
        ],
      },
      residency: {
        id: 'residency',
        title: 'ローカル処理によるデータレジデンシー',
        content:
          '**ローカル処理は標準でデータを自分のハードウェアにとどめます：現場だけで処理されるデータは、機能が外部へ送らない限り家を出ません。** これは GDPR のデータ最小化と保存制限の原則をサポートし、レジデンシーの問題はクラウドを使う部分にだけ生じます。',
        items: [
          'ローカルハブ（Home Assistant）は自動化をその場で処理します——[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide)を参照。',
          '現場にとどまる処理では越境移転は生じません。ただしクラウド機能、遠隔アクセス、アップデート確認はデータを外へ送ることがあります。',
          '実際に保存するデータに収集を絞り、保存期間も自分で決められます。',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: 'ローカル音声とAI：音声についてクラウドの処理者なし',
        content:
          '**ローカル音声とローカルLLMは、音声と住まいの文脈についてクラウドの処理者を取り除けます。** 音声録音は個人データであり、GDPR 第9条の特別な種類（生体データ）になるのは、個人を一意に識別する目的で処理される場合に限られます。',
        items: [
          'ローカルの Whisper と Piper は音声処理を機器上に保ちます——[完全ローカルの音声アシスタントを作る](/ja/smart-home/local-voice-assistant-smart-home)を参照。',
          '[Ollama 統合](/ja/smart-home/home-assistant-ollama-integration)経由のローカルLLMは自然言語処理をローカルに保ちます。',
          'プライベートなローカルAI全般は[ローカルLLMとは何か](/ja/local-llms/what-are-local-llms)（クラスター横断）を参照。',
          'フランスのデータ保護当局 CNIL は、2020年の音声アシスタントに関する白書（フランス語）で、外部サーバーと何もやり取りしない私的な住居内の機器は、家庭内活動の例外の恩恵を受け得ると述べています（[CNIL 白書](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)）。',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: 'ローカル構成で残る課題',
        content:
          '**ローカル構成は一部の処理者を取り除きますが、自分自身の義務やすべての外部接続までは取り除きません。** 次の点は残ります。',
        items: [
          '遠隔アクセス、アップデート確認、クラウド連携（音声サービスやクラウドバックアップなど）は、引き続きメーカーへデータを送ることがあります。一つずつ確認してください。',
          'GDPR が自分に適用される場合（たとえばカメラが公共空間を撮影する場合）、第32条はリスクに見合うセキュリティ措置を求めます。家庭内ネットワークでは、速やかなアップデート、強固な認証情報、ネットワークの分離などが通常含まれます。',
          '第25条は、管理者にデータ保護バイデザインとバイデフォルトを求めています。機器を選ぶ際は、初期設定がメーカーとデータを共有しないか確認してください。',
          '機器・アプリ・クラウドサービスが別々の会社のものである場合、第26条（共同管理者）と第28条（処理者との契約）が責任の所在を左右し得ます。メーカーのプライバシーポリシーにその役割が書かれているはずです。',
          'GDPR のほかにも EU の規則が並行して適用されます：ePrivacy 指令第5条3項は端末に保存された情報へのアクセスを扱い、[EU データ法](https://digital-strategy.ec.europa.eu/en/policies/data-act)は2025年9月12日から適用され、サイバーレジリエンス法のメーカー向け報告義務は2026年9月11日から、主要な義務は2027年12月11日から適用されます（[欧州委員会](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en)）。',
          '日本の事例：電子情報技術産業協会（JEITA）の「スマートホーム IoT データプライバシーガイドライン」（令和5年3月）は、家電・住設機器から集めたデータが個人情報に該当しない場合は個人情報保護法のルールは適用されないが、事業者が講ずべきプライバシー保護措置は多数あるとしています（[JEITA ガイドライン](https://home.jeita.or.jp/smarthome/pdf/smarthome-IoTdata-privacyguideline.pdf)）。住まい手向けの [JEITA リーフレット](https://home.jeita.or.jp/smarthome/pdf/security/guideline_for_customers.pdf)（2021年3月）は、ソフトウェアアップデートで品質が維持される機器を選ぶこと、機器を廃棄・譲渡・解約する前に個人情報などのデータを消すことを挙げています。',
        ],
      },
      checklist: {
        id: 'checklist',
        title: 'EU 購入チェックリスト',
        content:
          '**世帯のデータをできるだけ自分のハードウェアに保つため、ローカル対応機器、ローカルハブ、ローカル音声/AIを優先しましょう。** 表は GDPR に関連する点でクラウドとローカルを対比します。',
        columns: ['要素', 'クラウド機器', 'ローカル構成'],
        rows: [
          { '要素': 'データの所在', 'クラウド機器': 'メーカーのデータセンター', 'ローカル構成': 'あなたの家＋クラウド機能' },
          { '要素': '処理者', 'クラウド機器': 'メーカー（第三者）', 'ローカル構成': 'ローカル機能には外部なし' },
          { '要素': '音声データ', 'クラウド機器': 'クラウドで処理', 'ローカル構成': '機器上（Whisper/Piper）' },
          { '要素': '主な義務', 'クラウド機器': '処理者との契約・移転', 'ローカル構成': 'セキュリティ・撮影範囲' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'スマートホーム機器は GDPR に関係しますか？', a: 'データを処理するメーカーにとっては関係します。スマートホーム機器は在宅、習慣、音声、映像といった個人データを生成します。メーカーのサーバーへ送るクラウド機器には、処理者または管理者としてメーカーが関与し、純粋に私的な家庭内の利用は大部分が GDPR の対象外です（第2条2項(c)）。' },
          { q: 'ローカルなら処理者がいないということですか？', a: '自分のハードウェアだけで動く機能には、外部の処理者はいません。遠隔アクセス、アップデート、クラウド連携にはメーカーが関わり得るため、各接続を確認してください。ローカル処理はデータ最小化をサポートしますが、それだけで構成が適法になるわけではありません。' },
          { q: '音声データは GDPR 上とくに問題ですか？', a: '音声録音は個人データです。個人を一意に識別するために使う場合にのみ、第9条の特別な種類（生体データ）になります。クラウドアシスタントは録音をメーカーのサーバーで処理します。ローカルの音声認識（Whisper）と音声合成（Piper）を使えば、その処理を機器上に保てます。' },
          { q: 'EU でホストされるスマートホームの選択肢はありますか？', a: 'ローカルファースト構成は、ローカルで動く機能がホスティングの所在に依存しないため、一般にプライバシー面で強い選択肢の一つです。利用するクラウド機能については、提供者がどこでデータを処理するかを確認し、具体的なニーズはデータ保護の専門家に相談してください。' },
          { q: '自分のスマートホームに GDPR は適用されますか？', a: '純粋に私的な利用では適用されないことが多いです。GDPR は、自然人が純粋に個人的または家庭内の活動として行う処理を除外しています。ただし例外は狭く解釈され、クラウドでデータを処理するメーカーには及ばず、カメラが公共空間や隣家の敷地を撮影する場合は、この例外が適用されなくなることがあります。' },
          { q: 'ドアホンや屋外カメラは GDPR に違反することがありますか？', a: 'あり得ます。CJEU の Ryneš 判決（旧データ保護指令 95/46/EC の下で下された）と EDPB の映像機器ガイドラインによれば、道路の一部や隣家の敷地を継続的に撮影するカメラは通常、家庭内活動に当たらず、法的根拠・透明性・保存期間といった GDPR 上の義務が自分にも及ぶ可能性があります。カメラは自分の敷地に向け、可能なら公共エリアをマスクし、各国のデータ保護当局または専門家に確認してください。' },
          { q: 'スマートホームで特に重要な GDPR の条文は何ですか？', a: '主に第5条（データ最小化、保存制限）と第28条（処理者との契約）で、クラウド事業者がデータを処理する場合に問題となります。外部処理者のいないローカル構成はこれらの義務を大きく減らしますが、自分の敷地外を撮影する場合の義務まではなくなりません。' },
          { q: 'スマートホームのメーカーに自分のデータや削除を求められますか？', a: 'メーカーが自分の個人データの管理者である場合、GDPR 第15条はアクセス権を、第17条は所定の条件の下での消去権を与えます。まずメーカーのプライバシーポリシーにある連絡窓口を使い、解決しない場合は各国のデータ保護当局に相談してください。' },
          { q: 'カメラの映像はどれくらい保存すべきですか？', a: 'GDPR が自分のカメラに適用される場合、EDPB のガイドラインは、映像は、ほとんどの場合（たとえば破壊行為の検知が目的の場合）、数日後に、できれば自動的に消去すべきであり、保存期間が長いほど（特に72時間を超える場合）より多くの正当化が必要になるとしています。短い自動削除の期間を設定するのが、より安全な初期設定です。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[スマートホームのプライバシーリスク](/ja/smart-home/smart-home-privacy-risks) — GDPR 配慮の構成が避けるリスク',
          '[ローカルスマートホーム完全ガイド](/ja/smart-home/local-smart-home-complete-guide) — プライベートな構成を作る',
          '[Ollama を Home Assistant に接続する](/ja/smart-home/home-assistant-ollama-integration) — ローカルAI、クラウドの処理者なし',
          '[ローカルLLMとは何か](/ja/local-llms/what-are-local-llms) — クラスター横断：プライベートなローカルAI',
          '[EUデータ法とあなたのスマートホーム（2026年）](/ja/smart-home/eu-data-act-smart-home-2027) — EUデータ法がGDPRを補完する仕組み',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'GDPR に配慮したプライベートなスマートホームを作る（EU・2026）',
      description: 'GDPR に配慮したプライベートスマートホーム：ローカル処理で変わる点、家庭内活動の例外の限界、残る課題を整理した EU 向けガイドとチェックリスト。',
      url: 'https://www.promptquorum.com/ja/smart-home/private-smart-home-gdpr',
      inLanguage: 'ja',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'GDPR' }, { '@type': 'Thing', name: 'スマートホームのプライバシー' }, { '@type': 'Thing', name: 'データレジデンシー' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ja',
      mainEntity: [
        { '@type': 'Question', name: 'スマートホーム機器は GDPR に関係しますか？', acceptedAnswer: { '@type': 'Answer', text: 'データを処理するメーカーにとっては関係します。スマートホーム機器は在宅、習慣、音声、映像といった個人データを生成します。メーカーのサーバーへ送るクラウド機器には、処理者または管理者としてメーカーが関与し、純粋に私的な家庭内の利用は大部分が GDPR の対象外です（第2条2項(c)）。' } },
        { '@type': 'Question', name: 'ローカルなら処理者がいないということですか？', acceptedAnswer: { '@type': 'Answer', text: '自分のハードウェアだけで動く機能には、外部の処理者はいません。遠隔アクセス、アップデート、クラウド連携にはメーカーが関わり得るため、各接続を確認してください。ローカル処理はデータ最小化をサポートしますが、それだけで構成が適法になるわけではありません。' } },
        { '@type': 'Question', name: '音声データは GDPR 上とくに問題ですか？', acceptedAnswer: { '@type': 'Answer', text: '音声録音は個人データです。個人を一意に識別するために使う場合にのみ、第9条の特別な種類（生体データ）になります。クラウドアシスタントは録音をメーカーのサーバーで処理します。ローカルの音声認識（Whisper）と音声合成（Piper）を使えば、その処理を機器上に保てます。' } },
        { '@type': 'Question', name: 'EU でホストされるスマートホームの選択肢はありますか？', acceptedAnswer: { '@type': 'Answer', text: 'ローカルファースト構成は、ローカルで動く機能がホスティングの所在に依存しないため、一般にプライバシー面で強い選択肢の一つです。利用するクラウド機能については、提供者がどこでデータを処理するかを確認し、具体的なニーズはデータ保護の専門家に相談してください。' } },
        { '@type': 'Question', name: '自分のスマートホームに GDPR は適用されますか？', acceptedAnswer: { '@type': 'Answer', text: '純粋に私的な利用では適用されないことが多いです。GDPR は、自然人が純粋に個人的または家庭内の活動として行う処理を除外しています。ただし例外は狭く解釈され、クラウドでデータを処理するメーカーには及ばず、カメラが公共空間や隣家の敷地を撮影する場合は、この例外が適用されなくなることがあります。' } },
        { '@type': 'Question', name: 'ドアホンや屋外カメラは GDPR に違反することがありますか？', acceptedAnswer: { '@type': 'Answer', text: 'あり得ます。CJEU の Ryneš 判決（旧データ保護指令 95/46/EC の下で下された）と EDPB の映像機器ガイドラインによれば、道路の一部や隣家の敷地を継続的に撮影するカメラは通常、家庭内活動に当たらず、法的根拠・透明性・保存期間といった GDPR 上の義務が自分にも及ぶ可能性があります。カメラは自分の敷地に向け、可能なら公共エリアをマスクし、各国のデータ保護当局または専門家に確認してください。' } },
        { '@type': 'Question', name: 'スマートホームで特に重要な GDPR の条文は何ですか？', acceptedAnswer: { '@type': 'Answer', text: '主に第5条（データ最小化、保存制限）と第28条（処理者との契約）で、クラウド事業者がデータを処理する場合に問題となります。外部処理者のいないローカル構成はこれらの義務を大きく減らしますが、自分の敷地外を撮影する場合の義務まではなくなりません。' } },
        { '@type': 'Question', name: 'スマートホームのメーカーに自分のデータや削除を求められますか？', acceptedAnswer: { '@type': 'Answer', text: 'メーカーが自分の個人データの管理者である場合、GDPR 第15条はアクセス権を、第17条は所定の条件の下での消去権を与えます。まずメーカーのプライバシーポリシーにある連絡窓口を使い、解決しない場合は各国のデータ保護当局に相談してください。' } },
        { '@type': 'Question', name: 'カメラの映像はどれくらい保存すべきですか？', acceptedAnswer: { '@type': 'Answer', text: 'GDPR が自分のカメラに適用される場合、EDPB のガイドラインは、映像は、ほとんどの場合（たとえば破壊行為の検知が目的の場合）、数日後に、できれば自動的に消去すべきであり、保存期間が長いほど（特に72時間を超える場合）より多くの正当化が必要になるとしています。短い自動削除の期間を設定するのが、より安全な初期設定です。' } },
      ],
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-pt.webp',
    title: 'Construir uma Casa Inteligente Privada que Respeita o GDPR/LGPD (2026)',
    seoTitle: 'Casa Inteligente Privada que Respeita o GDPR/LGPD (2026)',
    intro:
      'Uma casa inteligente local mantém a maior parte do processamento no seu próprio hardware em casa. Isso apoia a minimização de dados e tira os provedores na nuvem do papel de operador nas funções que rodam localmente, mas não torna uma configuração conforme por si só. Este guia explica como o GDPR (na UE) e a LGPD (no Brasil) se aplicam a dispositivos conectados, onde termina a exceção doméstica, para onde os dispositivos na nuvem enviam dados, o que uma configuração local deixa em aberto, e oferece uma lista de compra para uma configuração privada.',
    metaDescription:
      'Casa inteligente privada, GDPR e LGPD: o que o processamento local muda, onde termina a exceção doméstica e o que fica em aberto. Guia com checklist.',
    twitterDescription:
      'Uma casa inteligente local pode apoiar a minimização de dados do GDPR/LGPD, mas nuvem, acesso remoto e câmeras externas podem trazer deveres de volta.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Famílias que querem uma casa inteligente que respeite a privacidade',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'lgpd casa inteligente privacidade',
      'casa inteligente privada',
      'lgpd dispositivos conectados',
      'residência de dados casa inteligente',
      'casa inteligente local lgpd',
    ],
    leadAnswerBlock:
      '**Uma casa inteligente local pode apoiar a minimização de dados do GDPR e da LGPD, porque os dados de dispositivos, voz e câmera podem ficar no seu hardware.** Nuvem, acesso remoto e câmeras que gravam espaço público podem trazer obrigações de volta.',
    quickAnswerTop: {
      pt: {
        question: 'Uma casa inteligente local respeita melhor a privacidade segundo a LGPD e o GDPR?',
        answer:
          'Pode ajudar, mas não é automático. Processar os dados de dispositivos, voz e câmera no seu próprio hardware apoia a minimização de dados — princípio presente no GDPR (UE) e na LGPD (Brasil) — e evita um operador na nuvem nessas funções. Recursos na nuvem, acesso remoto e câmeras que gravam espaço público ou a propriedade de um vizinho podem trazer as obrigações de volta.',
        bullets: [
          'O processamento local mantém as funções locais fora dos servidores do fabricante',
          'Menos operadores externos, não zero: atualizações e acesso remoto podem envolver fabricantes',
          'A voz local (Whisper/Piper) evita o processamento de voz na nuvem',
          'Câmeras que gravam espaço público ficam fora da exceção doméstica',
          'A segurança (art. 32 do GDPR) continua sendo tarefa sua numa configuração local',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'GDPR/LGPD e o lar conectado', anchor: 'gdpr-home' },
      { label: 'Exceção doméstica', anchor: 'household-exemption' },
      { label: 'Para onde os dispositivos na nuvem enviam dados', anchor: 'cloud-data' },
      { label: 'Residência de dados via processamento local', anchor: 'residency' },
      { label: 'Voz e IA locais', anchor: 'local-voice-ai' },
      { label: 'O que uma configuração local não cobre', anchor: 'local-limits' },
      { label: 'Lista de compra', anchor: 'checklist' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Uma casa inteligente local pode processar os dados de dispositivos, voz e câmera no seu próprio hardware, o que apoia a minimização de dados do GDPR/LGPD e evita um operador na nuvem nessas funções.' },
      { type: 'plain-terms', content: 'Enviar os dados do seu lar para a nuvem de um fabricante envolve esse fabricante como operador ou como controlador, conforme o serviço. Uma casa inteligente local evita isso nas funções que rodam no seu próprio hardware. Acesso remoto, atualizações e integrações na nuvem ainda podem envolver terceiros, então verifique cada um.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'O processamento local mantém os dados de dispositivos, voz e câmera no seu próprio hardware nas funções que rodam localmente',
          'Sem um recurso na nuvem, nenhum fabricante trata esses dados; acesso remoto, atualizações e integrações ainda podem envolver fabricantes',
          'A voz local (Whisper + Piper) e um LLM local evitam o processamento de voz/IA na nuvem',
          'Isso apoia a minimização de dados do GDPR/LGPD, mas não torna uma configuração conforme por si só',
          'Dispositivos na nuvem enviam dados pessoais a servidores do fabricante, que atua como operador ou como controlador',
          'O GDPR e a LGPD excluem o uso estritamente doméstico, mas câmeras que gravam espaço público ou a propriedade de um vizinho ficam fora dessa exceção',
          'Este guia é informação geral e não aconselhamento jurídico; consulte um profissional de proteção de dados sobre a sua própria situação',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'GDPR/LGPD e o lar conectado',
        content:
          '**O GDPR e a LGPD regem os dados pessoais, e uma casa inteligente gera muitos: presença, rotinas, voz e vídeo.** Onde esses dados são processados determina quem está envolvido e quão expostos eles estão.',
        items: [
          'Os dados da casa inteligente (presença, gravações, imagens) são dados pessoais sob o GDPR e a LGPD.',
          'O processamento na nuvem envolve um fabricante que, conforme o serviço, é operador (LGPD art. 5; GDPR art. 28) ou controlador por conta própria.',
          'O processamento local mantém esses dados no seu hardware, sem operador externo nessas funções.',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: 'Quando o GDPR/LGPD se aplica em casa (exceção doméstica)',
        content:
          '**O GDPR não se aplica a atividades puramente pessoais ou domésticas (art. 2º, n.º 2, alínea c), e a LGPD exclui o tratamento por pessoa natural para fins exclusivamente particulares e não econômicos (art. 4º, I), mas as autoridades leem essas exceções de forma restritiva.** Uma câmera que grava além da sua propriedade, ou um serviço em nuvem que trata dados para seus próprios fins, traz as obrigações de volta.',
        items: [
          'Dados que você trata apenas dentro de casa, para fins privados, podem ficar sob a exceção doméstica.',
          'No caso Ryneš (C-212/13, 11 de dezembro de 2014), o TJUE decidiu que uma câmera que grava continuamente, mesmo que parcialmente, um espaço público não é uma atividade puramente doméstica. A decisão foi proferida sob a Diretiva 95/46/CE; as diretrizes do CEPD aplicam o mesmo raciocínio ao GDPR.',
          'As diretrizes do CEPD sobre dispositivos de vídeo leem a exceção de forma restrita. O exemplo delas é uma câmera que cobre um jardim cercado: a exceção só pode se aplicar se a câmera não alcançar, nem parcialmente, um espaço público ou uma propriedade vizinha — veja as [Diretrizes 3/2019 do CEPD](https://www.edpb.europa.eu/documents/guideline/guidelines-32019-on-processing-of-personal-data-through-video-devices_pt).',
          'A autoridade irlandesa de proteção de dados (DPC) relatou 157 reclamações em 2024 sobre dispositivos de gravação, como CFTV doméstico e campainhas inteligentes, e aconselha a não captar calçadas e vias públicas nem as casas e jardins dos vizinhos ([estudo de caso da DPC, em inglês](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)).',
          'O fabricante de um dispositivo em nuvem continua sujeito à lei por seu próprio tratamento (o considerando 18 do GDPR alcança quem fornece os meios para o tratamento doméstico), e reconhecimento facial ou outros recursos biométricos acionam regras mais rigorosas; consulte um profissional de proteção de dados.',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: 'Para onde os dispositivos na nuvem enviam dados',
        content:
          '**Dispositivos de casa inteligente na nuvem podem transmitir dados de uso, consultas de voz e imagens de câmeras a servidores do fabricante, às vezes em outro país.** Conforme o serviço, o fabricante atua como operador ou como controlador para os próprios fins, e transferências para fora da UE podem levantar outras questões.',
        items: [
          'Uso e telemetria podem fluir para os sistemas de análise do fabricante.',
          'Assistentes de voz podem processar as gravações na nuvem.',
          'As imagens de câmeras podem ficar em servidores do fabricante — veja [riscos de privacidade da casa inteligente](/pt/smart-home/smart-home-privacy-risks).',
          'Quando o fabricante atua como controlador, você pode pedir acesso aos seus dados (art. 15 do GDPR) ou a eliminação deles (art. 17); comece pelo canal de contato da política de privacidade dele.',
        ],
      },
      residency: {
        id: 'residency',
        title: 'Residência de dados via processamento local',
        content:
          '**O processamento local mantém os dados no seu próprio hardware por padrão: o que é processado apenas no local não sai da sua casa, a menos que um recurso o envie para fora.** Isso apoia os princípios de minimização e limitação da conservação do GDPR e da LGPD; questões de residência só surgem nas partes que usam a nuvem.',
        items: [
          'Um hub local (Home Assistant) processa as automações no local — veja [o guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide).',
          'O processamento que fica no local não gera transferência internacional; recursos na nuvem, acesso remoto e verificações de atualização podem, porém, enviar dados para fora.',
          'Você limita a coleta ao que a sua configuração realmente armazena e define você mesmo o prazo de retenção.',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: 'Voz e IA locais: sem operador na nuvem para a sua fala',
        content:
          '**A voz local e um LLM local podem eliminar o operador na nuvem para a sua fala e o contexto do seu lar.** As gravações de voz são dados pessoais; só passam a ser dados biométricos de categoria especial (art. 9 do GDPR) quando tratadas para identificar uma pessoa de forma única. No Brasil, a ANPD fiscaliza a LGPD; processar localmente pode reduzir o número de operadores externos, mas não substitui a análise das obrigações aplicáveis.',
        items: [
          'Whisper e Piper locais mantêm o processamento de voz no dispositivo — veja [montar um assistente de voz totalmente local](/pt/smart-home/local-voice-assistant-smart-home).',
          'Um LLM local via a [integração do Ollama](/pt/smart-home/home-assistant-ollama-integration) mantém o processamento de linguagem natural local.',
          'Para IA local privada em geral, veja [o que são LLMs locais](/pt/local-llms/what-are-local-llms) (entre clusters).',
          'A autoridade francesa de proteção de dados (CNIL) afirma, em seu livro branco de 2020 sobre assistentes de voz (em francês), que um dispositivo em residência privada que não troca nada com um servidor externo pode, potencialmente, beneficiar-se da exceção doméstica ([CNIL, Livre blanc](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)).',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: 'O que uma configuração local não cobre',
        content:
          '**Uma configuração local elimina alguns operadores, mas não os seus próprios deveres nem todas as conexões externas.** Estes pontos continuam em aberto.',
        items: [
          'Acesso remoto, verificações de atualização e integrações na nuvem (um serviço de voz ou um backup na nuvem, por exemplo) ainda podem enviar dados a fabricantes; verifique cada um.',
          'Se o GDPR se aplica a você, por exemplo porque uma câmera cobre espaço público, o art. 32 exige medidas de segurança adequadas ao risco. Numa rede doméstica, isso costuma incluir atualizações em dia, credenciais fortes e separação de redes.',
          'O art. 25 exige dos controladores proteção de dados desde a concepção e por defeito; ao escolher um dispositivo, verifique se as configurações padrão compartilham dados com o fabricante.',
          'Quando dispositivo, app e serviço na nuvem vêm de empresas diferentes, o art. 26 (controladores conjuntos) e o art. 28 (contratos com operadores) podem definir quem responde por quê; a política de privacidade do fabricante deveria indicar o papel dele.',
          'Outras regras da UE se aplicam junto com o GDPR: o art. 5.º, n.º 3, da Diretiva ePrivacy trata do acesso a informações armazenadas num dispositivo, a [Lei de Dados da UE](https://digital-strategy.ec.europa.eu/pt/policies/data-act) se aplica desde 12 de setembro de 2025, e as obrigações de notificação do Cyber Resilience Act para fabricantes se aplicam desde 11 de setembro de 2026, com as obrigações principais a partir de 11 de dezembro de 2027 ([Comissão Europeia](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_pt)).',
        ],
      },
      checklist: {
        id: 'checklist',
        title: 'Lista de compra',
        content:
          '**Prefira dispositivos com capacidade local, um hub local e voz/IA locais para manter os dados do seu lar no seu próprio hardware sempre que possível.** A tabela contrasta nuvem e local em pontos relevantes para o GDPR e a LGPD.',
        columns: ['Fator', 'Dispositivo na nuvem', 'Configuração local'],
        rows: [
          { 'Fator': 'Localização dos dados', 'Dispositivo na nuvem': 'Data center do fabricante', 'Configuração local': 'Sua casa, mais recursos na nuvem' },
          { 'Fator': 'Operador', 'Dispositivo na nuvem': 'Fabricante (terceiro)', 'Configuração local': 'Nenhum nas funções locais' },
          { 'Fator': 'Dados de voz', 'Dispositivo na nuvem': 'Processados na nuvem', 'Configuração local': 'No dispositivo (Whisper/Piper)' },
          { 'Fator': 'Deveres típicos', 'Dispositivo na nuvem': 'Contrato com operador, transferências', 'Configuração local': 'Segurança, alcance da câmera' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Os dispositivos de casa inteligente são relevantes para a LGPD?', a: 'Sim, para os fabricantes que tratam os dados. Os dispositivos de casa inteligente geram dados pessoais como presença, rotinas, voz e vídeo. Dispositivos na nuvem que os enviam a servidores do fabricante envolvem um fabricante como operador ou controlador, enquanto o seu uso puramente doméstico fica em grande parte fora da LGPD e do GDPR.' },
          { q: 'Local significa que não há operador?', a: 'Para as funções que rodam inteiramente no seu próprio hardware, não há operador externo. Acesso remoto, atualizações e integrações na nuvem ainda podem envolver fabricantes, então verifique cada conexão. O processamento local apoia a minimização de dados, mas não torna uma configuração conforme por si só.' },
          { q: 'Os dados de voz são uma questão particular?', a: 'As gravações de voz são dados pessoais. Contam como dados biométricos de categoria especial (art. 9 do GDPR) apenas quando usadas para identificar uma pessoa de forma única. Assistentes na nuvem processam as gravações em servidores do fabricante; voz-para-texto (Whisper) e texto-para-voz (Piper) locais mantêm esse processamento no dispositivo.' },
          { q: 'Há opções de casa inteligente hospedadas localmente?', a: 'Uma configuração local-first costuma estar entre as opções de privacidade mais fortes, porque as funções que rodam localmente não dependem de um local de hospedagem. Para qualquer recurso na nuvem que você use, verifique onde o provedor processa os dados e consulte um profissional de proteção de dados para as suas necessidades.' },
          { q: 'O GDPR ou a LGPD se aplicam à minha própria casa inteligente?', a: 'Muitas vezes não, no uso exclusivamente privado: o GDPR exclui o tratamento por pessoa natural em atividades puramente pessoais ou domésticas, e a LGPD exclui o tratamento para fins exclusivamente particulares e não econômicos. A exceção, porém, é lida de forma restrita: não cobre o fabricante que trata seus dados na nuvem e pode deixar de valer se uma câmera grava espaço público ou a propriedade de um vizinho.' },
          { q: 'Minha campainha ou câmera externa pode violar o GDPR?', a: 'Pode. Segundo a decisão Ryneš do TJUE (proferida sob a Diretiva 95/46/CE) e as diretrizes do CEPD sobre dispositivos de vídeo, uma câmera que grava continuamente parte da rua ou a propriedade de um vizinho em geral não é atividade doméstica, e podem recair sobre você deveres como base legal, transparência e prazos de retenção. Aponte as câmeras para a sua propriedade, mascare áreas públicas quando possível e consulte a autoridade de proteção de dados (no Brasil, a ANPD) ou um profissional.' },
          { q: 'Quais artigos do GDPR mais importam para uma casa inteligente?', a: 'Principalmente o art. 5 (minimização de dados, limitação da conservação) e o art. 28 (operadores) quando um provedor em nuvem trata seus dados. Uma configuração local sem operador externo reduz bastante esses deveres, mas não elimina os que se aplicam se você grava fora da sua propriedade.' },
          { q: 'Posso pedir a um fabricante os meus dados ou a eliminação deles?', a: 'Quando o fabricante atua como controlador dos seus dados pessoais, o art. 15 do GDPR dá a você um direito de acesso e o art. 17 um direito de apagamento, nas condições que fixa. Comece pelo canal de contato da política de privacidade dele; se não resolver, a autoridade de proteção de dados do seu país pode ajudar.' },
          { q: 'Por quanto tempo guardar as gravações de uma câmera?', a: 'Se o GDPR se aplica à sua câmera, as diretrizes do CEPD indicam que, na maioria dos casos (por exemplo, para detectar vandalismo), as gravações devem ser apagadas, idealmente de forma automática, após poucos dias, e que quanto mais longo o prazo de conservação (sobretudo acima de 72 horas), mais justificação é necessária. Uma janela de exclusão curta e automática é a configuração padrão mais segura.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Riscos de privacidade da casa inteligente](/pt/smart-home/smart-home-privacy-risks) — os riscos que as configurações que respeitam o GDPR/LGPD evitam',
          '[O guia completo da casa inteligente local](/pt/smart-home/local-smart-home-complete-guide) — construir o stack privado',
          '[Conectar o Ollama ao Home Assistant](/pt/smart-home/home-assistant-ollama-integration) — IA local, sem operador na nuvem',
          '[O que são LLMs locais](/pt/local-llms/what-are-local-llms) — entre clusters: IA local privada',
          '[A Lei de Dados da UE e sua casa inteligente (2026)](/pt/smart-home/eu-data-act-smart-home-2027) — como a Lei de Dados complementa o RGPD',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Construir uma Casa Inteligente Privada que Respeita o GDPR/LGPD (2026)',
      description: 'Casa inteligente privada, GDPR e LGPD: o que o processamento local muda, onde termina a exceção doméstica e o que fica em aberto. Guia com checklist.',
      url: 'https://www.promptquorum.com/pt/smart-home/private-smart-home-gdpr',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'LGPD' }, { '@type': 'Thing', name: 'GDPR' }, { '@type': 'Thing', name: 'Privacidade da casa inteligente' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [
        { '@type': 'Question', name: 'Os dispositivos de casa inteligente são relevantes para a LGPD?', acceptedAnswer: { '@type': 'Answer', text: 'Sim, para os fabricantes que tratam os dados. Os dispositivos de casa inteligente geram dados pessoais como presença, rotinas, voz e vídeo. Dispositivos na nuvem que os enviam a servidores do fabricante envolvem um fabricante como operador ou controlador, enquanto o seu uso puramente doméstico fica em grande parte fora da LGPD e do GDPR.' } },
        { '@type': 'Question', name: 'Local significa que não há operador?', acceptedAnswer: { '@type': 'Answer', text: 'Para as funções que rodam inteiramente no seu próprio hardware, não há operador externo. Acesso remoto, atualizações e integrações na nuvem ainda podem envolver fabricantes, então verifique cada conexão. O processamento local apoia a minimização de dados, mas não torna uma configuração conforme por si só.' } },
        { '@type': 'Question', name: 'Os dados de voz são uma questão particular?', acceptedAnswer: { '@type': 'Answer', text: 'As gravações de voz são dados pessoais. Contam como dados biométricos de categoria especial (art. 9 do GDPR) apenas quando usadas para identificar uma pessoa de forma única. Assistentes na nuvem processam as gravações em servidores do fabricante; voz-para-texto (Whisper) e texto-para-voz (Piper) locais mantêm esse processamento no dispositivo.' } },
        { '@type': 'Question', name: 'Há opções de casa inteligente hospedadas localmente?', acceptedAnswer: { '@type': 'Answer', text: 'Uma configuração local-first costuma estar entre as opções de privacidade mais fortes, porque as funções que rodam localmente não dependem de um local de hospedagem. Para qualquer recurso na nuvem que você use, verifique onde o provedor processa os dados e consulte um profissional de proteção de dados para as suas necessidades.' } },
        { '@type': 'Question', name: 'O GDPR ou a LGPD se aplicam à minha própria casa inteligente?', acceptedAnswer: { '@type': 'Answer', text: 'Muitas vezes não, no uso exclusivamente privado: o GDPR exclui o tratamento por pessoa natural em atividades puramente pessoais ou domésticas, e a LGPD exclui o tratamento para fins exclusivamente particulares e não econômicos. A exceção, porém, é lida de forma restrita: não cobre o fabricante que trata seus dados na nuvem e pode deixar de valer se uma câmera grava espaço público ou a propriedade de um vizinho.' } },
        { '@type': 'Question', name: 'Minha campainha ou câmera externa pode violar o GDPR?', acceptedAnswer: { '@type': 'Answer', text: 'Pode. Segundo a decisão Ryneš do TJUE (proferida sob a Diretiva 95/46/CE) e as diretrizes do CEPD sobre dispositivos de vídeo, uma câmera que grava continuamente parte da rua ou a propriedade de um vizinho em geral não é atividade doméstica, e podem recair sobre você deveres como base legal, transparência e prazos de retenção. Aponte as câmeras para a sua propriedade, mascare áreas públicas quando possível e consulte a autoridade de proteção de dados (no Brasil, a ANPD) ou um profissional.' } },
        { '@type': 'Question', name: 'Quais artigos do GDPR mais importam para uma casa inteligente?', acceptedAnswer: { '@type': 'Answer', text: 'Principalmente o art. 5 (minimização de dados, limitação da conservação) e o art. 28 (operadores) quando um provedor em nuvem trata seus dados. Uma configuração local sem operador externo reduz bastante esses deveres, mas não elimina os que se aplicam se você grava fora da sua propriedade.' } },
        { '@type': 'Question', name: 'Posso pedir a um fabricante os meus dados ou a eliminação deles?', acceptedAnswer: { '@type': 'Answer', text: 'Quando o fabricante atua como controlador dos seus dados pessoais, o art. 15 do GDPR dá a você um direito de acesso e o art. 17 um direito de apagamento, nas condições que fixa. Comece pelo canal de contato da política de privacidade dele; se não resolver, a autoridade de proteção de dados do seu país pode ajudar.' } },
        { '@type': 'Question', name: 'Por quanto tempo guardar as gravações de uma câmera?', acceptedAnswer: { '@type': 'Answer', text: 'Se o GDPR se aplica à sua câmera, as diretrizes do CEPD indicam que, na maioria dos casos (por exemplo, para detectar vandalismo), as gravações devem ser apagadas, idealmente de forma automática, após poucos dias, e que quanto mais longo o prazo de conservação (sobretudo acima de 72 horas), mais justificação é necessária. Uma janela de exclusão curta e automática é a configuração padrão mais segura.' } },
      ],
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Local-First Smart Home',
    heroImage: '/images/private-smart-home-gdpr-overview-hero-zh.webp',
    title: '构建对 GDPR 友好的私密智能家居（欧盟，2026）',
    seoTitle: '对 GDPR 友好的私密智能家居（欧盟 2026）',
    intro:
      '本地智能家居把大部分处理保留在你自己家中的硬件上。这有助于 GDPR 的数据最小化，并让云厂商在本地运行的功能上不再充当处理方，但这本身并不能让配置自动合规。本面向欧盟的指南解释 GDPR 如何适用于联网设备、家庭豁免在哪里终止、云端设备把数据发往何处、本地配置仍留下哪些问题，并提供一份用于私密配置的购买清单。',
    metaDescription:
      '私密智能家居与 GDPR：本地处理带来哪些变化、家庭豁免在哪里终止、哪些问题仍然存在。面向欧盟用户的完整指南，附购买清单、常见问题解答与安全注意事项。',
    twitterDescription:
      '本地智能家居可以支持 GDPR 的数据最小化，但云端功能、远程访问和室外摄像头仍可能带来义务。一份欧盟指南。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    audience: '希望拥有对隐私友好的智能家居的欧盟家庭',
    primaryTerm: 'GDPR private smart home',
    targetKeywords: [
      'gdpr 智能家居 隐私',
      '私密 智能家居 欧盟',
      'gdpr 联网设备',
      '数据本地化 智能家居',
      '本地 智能家居 gdpr',
    ],
    leadAnswerBlock:
      '**本地智能家居可以支持 GDPR 的数据最小化等原则，因为设备、语音和摄像头数据可以留在你家中的硬件上。** 但云端功能、远程访问，以及拍摄公共空间或邻居房产的摄像头，仍可能让 GDPR 义务重新适用。',
    quickAnswerTop: {
      zh: {
        question: '本地智能家居对 GDPR 友好吗？',
        answer:
          '有帮助，但不会自动合规。在你自己的硬件上处理设备、语音和摄像头数据，有助于 GDPR 的数据最小化，并让这些功能无需云端处理方。但云端功能、远程访问，以及拍摄公共空间或邻居房产的摄像头，仍可能让 GDPR 义务重新适用。',
        bullets: [
          '本地处理让本地运行的功能不经过厂商服务器',
          '外部处理方变少而非为零：更新和远程访问仍可能涉及厂商',
          '本地语音（Whisper/Piper）避免云端语音处理',
          '拍摄公共空间的摄像头不在家庭豁免范围内',
          '本地配置下，安全（GDPR 第 32 条）仍是你的责任',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: 'GDPR 与联网之家', anchor: 'gdpr-home' },
      { label: '家庭豁免', anchor: 'household-exemption' },
      { label: '云端设备把数据发往何处', anchor: 'cloud-data' },
      { label: '通过本地处理实现数据本地化', anchor: 'residency' },
      { label: '本地语音与 AI', anchor: 'local-voice-ai' },
      { label: '本地配置没有覆盖的内容', anchor: 'local-limits' },
      { label: '欧盟购买清单', anchor: 'checklist' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '本地智能家居可以在你自己的硬件上处理设备、语音和摄像头数据，这有助于 GDPR 的数据最小化，并让这些功能无需云端处理方。' },
      { type: 'plain-terms', content: '把家庭数据发送到厂商云端，会让该厂商视服务而定成为处理方或控制方。本地智能家居在运行于你自己硬件上的功能中避免了这一点。远程访问、更新和云端集成仍可能涉及外部方，请逐一核查。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          '本地处理让本地运行的功能把设备、语音和摄像头数据留在你自己的硬件上',
          '没有云端功能，就没有厂商处理这些数据；远程访问、更新和集成仍可能涉及厂商',
          '本地语音（Whisper + Piper）和本地 LLM 避免云端语音/AI 处理',
          '这有助于 GDPR 的数据最小化，但本身并不能让配置自动合规',
          '云端设备把个人数据发往厂商服务器，厂商视服务而定充当处理方或控制方',
          'GDPR 排除纯粹的家庭使用，但拍摄公共空间或邻居房产的摄像头不在该豁免范围内',
          '本指南仅为一般性信息，不构成法律意见；就你自己的情况，请咨询数据保护专业人士',
        ],
      },
      gdprHome: {
        id: 'gdpr-home',
        title: 'GDPR 与联网之家',
        content:
          '**GDPR 规范个人数据，而智能家居会生成大量个人数据：在家情况、作息、语音和视频。** 这些数据在何处处理，决定了谁参与其中以及它们暴露程度如何。',
        items: [
          '智能家居数据（在家情况、录音、录像）在 GDPR 下属于个人数据。',
          '云端处理会涉及一个厂商，视服务而定，它是处理方（GDPR 第 28 条）或独立的控制方。',
          '本地处理让这些数据留在你的硬件上，这些功能无需外部处理方。',
        ],
      },
      householdExemption: {
        id: 'household-exemption',
        title: 'GDPR 何时适用于家庭（家庭豁免）',
        content:
          '**GDPR 不适用于纯粹的个人或家庭活动（第2条第2款(c)项），但监管机构对该豁免作狭义解释。** 拍摄范围超出自家房产的摄像头，或为自身目的处理数据的云服务，会让 GDPR 义务重新适用。',
        items: [
          '仅在自家范围内、出于私人目的处理的数据，可能属于家庭豁免。',
          '在 Ryneš 案（C-212/13，2014年12月11日）中，欧盟法院（CJEU）认定，持续拍摄哪怕只是部分公共空间的摄像头不属于纯粹的家庭活动。该案依据的是旧的 95/46/EC 指令；EDPB 指南把同样的推理适用于 GDPR。',
          '欧洲数据保护委员会（EDPB）的视频设备指南对该豁免作狭义解释。其示例是拍摄有围栏花园的摄像头：只有当摄像头连部分也未延伸到公共空间或邻居房产时，豁免才可能适用 — 参见 [EDPB 指南 3/2019](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-32019-processing-personal-data-through-video_en)。',
          '爱尔兰数据保护委员会（DPC）报告称，2024 年收到 157 起关于家用监控和智能门铃等录像设备的投诉，并建议不要拍摄公共人行道、道路，以及邻居的房屋和花园（[DPC 案例说明，英文](https://www.dataprotection.ie/en/dpc-guidance/case-studies/cctv/domestic-cctv)）。',
          '云设备厂商对其自身的处理仍受 GDPR 约束（前言第 18 条涉及为家庭活动提供处理手段的一方），而人脸识别等生物识别功能适用更严格的规则；请咨询数据保护专业人士。',
        ],
      },
      cloudData: {
        id: 'cloud-data',
        title: '云端设备把数据发往何处',
        content:
          '**云端智能家居设备可能把使用数据、语音查询和摄像头录像传输到厂商服务器，有时位于欧盟之外。** 视服务而定，厂商充当处理方，或为自身目的充当控制方，向欧盟以外传输还可能引发其他问题。',
        items: [
          '使用和遥测数据可能流向厂商的分析系统。',
          '语音助手可能在云端处理录音。',
          '摄像头录像可能存储在厂商服务器上——参见[智能家居隐私风险](/zh/smart-home/smart-home-privacy-risks)。',
          '厂商作为控制方时，你可以要求访问自己的数据（GDPR 第 15 条）或删除数据（第 17 条）；请先使用其隐私政策中的联系渠道。',
        ],
      },
      residency: {
        id: 'residency',
        title: '通过本地处理实现数据本地化',
        content:
          '**本地处理默认让数据留在你自己的硬件上：仅在本地处理的数据不会离开你家，除非某项功能把它发送出去。** 这有助于 GDPR 的数据最小化与存储限制原则，数据本地化问题只出现在使用云端的部分。',
        items: [
          '本地中枢（Home Assistant）在本地处理自动化——参见[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide)。',
          '留在本地的处理不会产生跨境传输；但云端功能、远程访问和更新检查仍可能把数据发送出去。',
          '你把数据收集限制在配置实际存储的内容上，并自行决定保存期限。',
        ],
      },
      localVoiceAi: {
        id: 'local-voice-ai',
        title: '本地语音与 AI：你的语音无需云端处理方',
        content:
          '**本地语音和本地 LLM 可以让你的话语和家庭情境无需云端处理方。** 语音录音属于个人数据；只有当其被用于唯一识别某个人时，才会成为 GDPR 第 9 条所称的特殊类别（生物识别）数据。在中国，《个人信息保护法》（PIPL）与《数据安全法》各有自己的要求；本地处理可以减少外部处理方，但不能替代对适用义务的具体判断。',
        items: [
          '本地的 Whisper 和 Piper 把语音处理保留在设备上——参见[搭建完全本地的语音助手](/zh/smart-home/local-voice-assistant-smart-home)。',
          '经由 [Ollama 集成](/zh/smart-home/home-assistant-ollama-integration)的本地 LLM 把自然语言处理保留在本地。',
          '关于私密本地 AI 总体，参见[什么是本地LLM](/zh/local-llms/what-are-local-llms)（跨集群）。',
          '法国数据保护机构 CNIL 在 2020 年关于语音助手的白皮书（法文）中指出，位于私人住所、不与外部服务器交换任何数据的设备，有可能适用家庭豁免（[CNIL 白皮书](https://www.cnil.fr/sites/cnil/files/atoms/files/cnil_livre-blanc-assistants-vocaux.pdf)）。',
        ],
      },
      localLimits: {
        id: 'local-limits',
        title: '本地配置没有覆盖的内容',
        content:
          '**本地配置去除了一些处理方，但并没有去除你自己的义务，也没有去除所有外部连接。** 以下几点依然存在。',
        items: [
          '远程访问、更新检查和云端集成（例如语音服务或云备份）仍可能把数据发送给厂商；请逐一核查。',
          '如果 GDPR 适用于你，例如摄像头拍到公共空间，第 32 条要求采取与风险相称的安全措施。在家庭网络中，这通常包括及时更新、强凭据和网络隔离。',
          '第 25 条要求控制方在设计和默认设置中落实数据保护；选购设备时，请检查其默认设置是否会与厂商共享数据。',
          '当设备、应用和云服务来自不同公司时，第 26 条（共同控制方）和第 28 条（处理方合同）可能决定各方责任；厂商的隐私政策应说明其角色。',
          '除 GDPR 外，欧盟其他规则同样适用：ePrivacy 指令第 5 条第 3 款涉及访问存储在设备上的信息，[欧盟《数据法案》](https://digital-strategy.ec.europa.eu/en/policies/data-act)自 2025 年 9 月 12 日起适用，《网络韧性法案》对制造商的报告义务自 2026 年 9 月 11 日起适用，主要义务自 2027 年 12 月 11 日起适用（[欧盟委员会](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en)）。',
        ],
      },
      checklist: {
        id: 'checklist',
        title: '欧盟购买清单',
        content:
          '**优先选择支持本地的设备、本地中枢以及本地语音/AI，尽可能把你的家庭数据留在自己的硬件上。** 下表在与 GDPR 相关的要点上对比云端与本地。',
        columns: ['因素', '云端设备', '本地配置'],
        rows: [
          { '因素': '数据所在地', '云端设备': '厂商数据中心', '本地配置': '你家，外加云端功能' },
          { '因素': '处理方', '云端设备': '厂商（第三方）', '本地配置': '本地功能无外部方' },
          { '因素': '语音数据', '云端设备': '在云端处理', '本地配置': '在设备上（Whisper/Piper）' },
          { '因素': '典型义务', '云端设备': '处理方合同、跨境传输', '本地配置': '安全、摄像头范围' },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '智能家居设备与 GDPR 相关吗？', a: '对处理数据的厂商而言相关。智能家居设备会生成在家情况、作息、语音和视频等个人数据。把数据发往厂商服务器的云端设备会涉及厂商作为处理方或控制方，而你纯粹的家庭使用在很大程度上不在 GDPR 范围内（第 2 条第 2 款(c)项）。' },
          { q: '本地是否意味着没有处理方？', a: '对完全运行在你自己硬件上的功能而言，没有外部处理方。远程访问、更新和云端集成仍可能涉及厂商，请核查每一个连接。本地处理有助于数据最小化，但本身并不能让配置自动合规。' },
          { q: '语音数据是 GDPR 上的特别问题吗？', a: '语音录音属于个人数据。只有在被用于唯一识别某个人时，才算第 9 条的特殊类别（生物识别）数据。云端助手在厂商服务器上处理录音；本地语音转文字（Whisper）和文字转语音（Piper）可把这类处理保留在设备上。' },
          { q: '有在欧盟托管的智能家居选项吗？', a: '本地优先配置通常属于更强的隐私选项，因为在本地运行的功能不依赖托管地点。对于你所使用的任何云端功能，请核查提供商在何处处理数据，并就你的具体需求咨询数据保护专业人士。' },
          { q: 'GDPR 适用于我自己的智能家居吗？', a: '纯粹私人使用时通常不适用：GDPR 排除自然人在纯粹个人或家庭活动中进行的处理。但该豁免作狭义解释——它不涵盖在云端处理您数据的厂商，且当摄像头拍到公共空间或邻居房产时可能不再适用。' },
          { q: '我的门铃或室外摄像头会违反 GDPR 吗？', a: '有可能。根据 CJEU 的 Ryneš 判决（依据旧的 95/46/EC 指令作出）和 EDPB 的视频设备指南，持续拍摄部分街道或邻居房产的摄像头通常不属于家庭活动，法律依据、透明度和保存期限等 GDPR 义务可能适用于你。请让摄像头对准自家房产，尽可能遮蔽公共区域，并咨询本国数据保护机构或专业人士。' },
          { q: '智能家居最需要关注 GDPR 的哪些条款？', a: '主要是第5条（数据最小化、存储限制）和第28条（处理者协议），前提是云服务商处理您的数据。没有外部处理者的本地部署能大幅减轻这些义务，但不会消除您在自家范围之外拍摄时适用的义务。' },
          { q: '我可以向智能家居厂商索取我的数据或要求删除吗？', a: '如果厂商是你个人数据的控制方，GDPR 第 15 条赋予你访问权，第 17 条在其规定的条件下赋予你删除权。请先使用其隐私政策中的联系渠道；若无结果，你所在国的数据保护机构可以提供帮助。' },
          { q: '摄像头录像应保存多久？', a: '如果 GDPR 适用于你的摄像头，EDPB 指南指出，在大多数情况下（例如为发现破坏行为），录像应在数天后删除，最好自动删除；保存期越长（尤其超过 72 小时），所需的理由就越充分。设置较短的自动删除期限是更稳妥的默认做法。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[智能家居隐私风险](/zh/smart-home/smart-home-privacy-risks) — 对 GDPR 友好的配置所规避的风险',
          '[本地智能家居完整指南](/zh/smart-home/local-smart-home-complete-guide) — 构建私密堆栈',
          '[把 Ollama 连接到 Home Assistant](/zh/smart-home/home-assistant-ollama-integration) — 本地 AI，无云端处理方',
          '[什么是本地LLM](/zh/local-llms/what-are-local-llms) — 跨集群：私密本地 AI',
          '[欧盟《数据法案》与你的智能家居（2026年）](/zh/smart-home/eu-data-act-smart-home-2027) — 欧盟《数据法案》如何补充GDPR',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '构建对 GDPR 友好的私密智能家居（欧盟，2026）',
      description: '私密智能家居与 GDPR：本地处理带来哪些变化、家庭豁免在哪里终止、哪些问题仍然存在。面向欧盟用户的完整指南，附购买清单、常见问题解答与安全注意事项。',
      url: 'https://www.promptquorum.com/zh/smart-home/private-smart-home-gdpr',
      inLanguage: 'zh',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-22',
      about: [{ '@type': 'Thing', name: 'GDPR' }, { '@type': 'Thing', name: '智能家居隐私' }, { '@type': 'Thing', name: '数据本地化' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'zh',
      mainEntity: [
        { '@type': 'Question', name: '智能家居设备与 GDPR 相关吗？', acceptedAnswer: { '@type': 'Answer', text: '对处理数据的厂商而言相关。智能家居设备会生成在家情况、作息、语音和视频等个人数据。把数据发往厂商服务器的云端设备会涉及厂商作为处理方或控制方，而你纯粹的家庭使用在很大程度上不在 GDPR 范围内（第 2 条第 2 款(c)项）。' } },
        { '@type': 'Question', name: '本地是否意味着没有处理方？', acceptedAnswer: { '@type': 'Answer', text: '对完全运行在你自己硬件上的功能而言，没有外部处理方。远程访问、更新和云端集成仍可能涉及厂商，请核查每一个连接。本地处理有助于数据最小化，但本身并不能让配置自动合规。' } },
        { '@type': 'Question', name: '语音数据是 GDPR 上的特别问题吗？', acceptedAnswer: { '@type': 'Answer', text: '语音录音属于个人数据。只有在被用于唯一识别某个人时，才算第 9 条的特殊类别（生物识别）数据。云端助手在厂商服务器上处理录音；本地语音转文字（Whisper）和文字转语音（Piper）可把这类处理保留在设备上。' } },
        { '@type': 'Question', name: '有在欧盟托管的智能家居选项吗？', acceptedAnswer: { '@type': 'Answer', text: '本地优先配置通常属于更强的隐私选项，因为在本地运行的功能不依赖托管地点。对于你所使用的任何云端功能，请核查提供商在何处处理数据，并就你的具体需求咨询数据保护专业人士。' } },
        { '@type': 'Question', name: 'GDPR 适用于我自己的智能家居吗？', acceptedAnswer: { '@type': 'Answer', text: '纯粹私人使用时通常不适用：GDPR 排除自然人在纯粹个人或家庭活动中进行的处理。但该豁免作狭义解释——它不涵盖在云端处理您数据的厂商，且当摄像头拍到公共空间或邻居房产时可能不再适用。' } },
        { '@type': 'Question', name: '我的门铃或室外摄像头会违反 GDPR 吗？', acceptedAnswer: { '@type': 'Answer', text: '有可能。根据 CJEU 的 Ryneš 判决（依据旧的 95/46/EC 指令作出）和 EDPB 的视频设备指南，持续拍摄部分街道或邻居房产的摄像头通常不属于家庭活动，法律依据、透明度和保存期限等 GDPR 义务可能适用于你。请让摄像头对准自家房产，尽可能遮蔽公共区域，并咨询本国数据保护机构或专业人士。' } },
        { '@type': 'Question', name: '智能家居最需要关注 GDPR 的哪些条款？', acceptedAnswer: { '@type': 'Answer', text: '主要是第5条（数据最小化、存储限制）和第28条（处理者协议），前提是云服务商处理您的数据。没有外部处理者的本地部署能大幅减轻这些义务，但不会消除您在自家范围之外拍摄时适用的义务。' } },
        { '@type': 'Question', name: '我可以向智能家居厂商索取我的数据或要求删除吗？', acceptedAnswer: { '@type': 'Answer', text: '如果厂商是你个人数据的控制方，GDPR 第 15 条赋予你访问权，第 17 条在其规定的条件下赋予你删除权。请先使用其隐私政策中的联系渠道；若无结果，你所在国的数据保护机构可以提供帮助。' } },
        { '@type': 'Question', name: '摄像头录像应保存多久？', acceptedAnswer: { '@type': 'Answer', text: '如果 GDPR 适用于你的摄像头，EDPB 指南指出，在大多数情况下（例如为发现破坏行为），录像应在数天后删除，最好自动删除；保存期越长（尤其超过 72 小时），所需的理由就越充分。设置较短的自动删除期限是更稳妥的默认做法。' } },
      ],
    },
  },
}
