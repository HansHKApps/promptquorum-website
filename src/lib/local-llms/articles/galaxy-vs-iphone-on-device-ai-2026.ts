// Slug: galaxy-vs-iphone-on-device-ai-2026
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-en.webp',
    title: 'Galaxy vs iPhone On-Device AI: Samsung Galaxy AI vs Apple Intelligence (2026)',
    seoTitle: 'Galaxy S26 vs iPhone 18 Pro: On-Device AI Compared (2026)',
    intro: 'Samsung Galaxy AI and Apple Intelligence handle the same jobs in different ways. Samsung mixes on-device and cloud features and gives you one switch that stops cloud processing for Galaxy AI. Apple runs its own models on the iPhone and sends larger requests to Private Cloud Compute. This comparison covers the Galaxy S26 family and the Galaxy Z8 foldables against current iPhones on iOS 27, including what needs a connection and what is not available in the EU or China.',
    metaDescription: 'Galaxy AI vs Apple Intelligence: Compare on-device AI features, privacy architecture, cloud fallback, and which smartphone is better for local LLM running.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12 min read',
    educationalLevel: 'Intermediate',
    audience: 'Smartphone buyers evaluating on-device AI, privacy-conscious users, developers considering platform for mobile LLM inference',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    targetKeywords: [
      'galaxy ai vs apple intelligence',
      'samsung ai vs iphone ai',
      'on device ai comparison',
      'best on device ai privacy phone',
      'iphone 18 pro vs galaxy s26 ai',
    ],
    leadAnswerBlock: '**Galaxy AI offers a switch, "Process data only on device", that blocks cloud processing for its features; Apple Intelligence has no single switch and instead moves larger requests to Private Cloud Compute, which Apple says keeps no user data. Choose Galaxy if you want that hard on-device mode or a choice of assistants. Choose iPhone if you want one privacy design applied by default. Siri AI is not available on iPhone in the EU, or in China.**',
    quickAnswerTop: {
      en: {
        question: 'Which is better: Galaxy AI or Apple Intelligence?',
        answer: 'Neither wins everywhere. Galaxy S26 and Z8 phones offer a switch that limits Galaxy AI to on-device processing, plus Gemini, Bixby and Perplexity as assistants. iPhone 15 Pro and newer offer Apple\'s own on-device models backed by Private Cloud Compute. PromptQuorum has not tested these phones side by side.',
        bullets: [
          'Galaxy AI: hybrid, with an on-device-only switch in Settings > Galaxy AI',
          'Apple Intelligence: on-device models plus Private Cloud Compute, no single switch',
          'Several Galaxy AI tools need a network connection and a Samsung account',
          'Siri AI is a beta and is not available on iPhone in the EU, or in China',
          'Own local models run on both, through third-party apps such as PocketPal AI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Galaxy AI vs Apple Intelligence: Core Differences',
        anchor: '#what-differs',
      },
      {
        label: 'Samsung On-Device AI vs Apple On-Device AI: Features',
        anchor: '#on-device-comparison',
      },
      {
        label: 'Privacy: Knox and Private Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: 'Cloud AI: What Leaves the Phone',
        anchor: '#cloud-architecture',
      },
      {
        label: 'Chips for On-Device AI',
        anchor: '#performance-chips',
      },
      {
        label: 'Which Should You Choose?',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Privacy control:** Galaxy AI has an on-device-only switch. Apple Intelligence decides per request whether to use Private Cloud Compute.',
          '**Connection:** Samsung lists network and account requirements for tools such as Photo Assist and Creative Studio.',
          '**Hardware:** Apple Intelligence needs an iPhone 15 Pro or newer. Apple\'s most advanced on-device model needs newer hardware such as iPhone 17 Pro or iPhone 18 Pro.',
          '**Region:** Siri AI is currently unavailable on iPhone and iPad in the EU, and not available in China.',
          '**Own models:** both platforms can run small local LLMs through third-party apps.',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'Galaxy AI vs Apple Intelligence: Core Differences',
        content: [
          '**Samsung combines its own features with partner assistants.** The Galaxy S26, launched on February 25, 2026, includes Now Nudge, Now Brief, Photo Assist and Creative Studio, plus Bixby, Gemini and Perplexity. The Galaxy Z Fold8 Ultra, Z Fold8 and Z Flip8 followed on July 22, 2026.',
          '**Apple builds the assistant into the system.** iOS 27 brought Siri AI, a beta with a dedicated app, onscreen awareness and actions inside apps, along with Writing Tools, Visual Intelligence and new photo tools. Apple says its model family was custom-built in collaboration with Google.',
          '**In daily use the gap is smaller than the marketing suggests.** Both summarize, rewrite, translate and edit photos. The practical differences are where a request is processed, which features your country gets and whether you want to choose the assistant.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Galaxy AI gives you a switch and a choice of assistants; Apple Intelligence gives you one built-in assistant and one privacy design.',
          },
          {
            type: 'plain-terms',
            text: 'On a Galaxy you can tell Galaxy AI to stay on the phone. On an iPhone, Apple decides when a request needs its own servers.',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'Samsung On-Device AI vs Apple On-Device AI: Features',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-en.svg',
        imageCaption: 'Where five AI jobs run on a Galaxy S26 and an iPhone 18 Pro, based on Samsung\'s and Apple\'s published information.',
        columns: [
          'Feature',
          'Galaxy S26',
          'iPhone (iOS 27)',
          'Note',
        ],
        rows: [
          {
            Feature: 'Live translation',
            'Galaxy S26': 'On-device',
            'iPhone (iOS 27)': 'Live Translation, on-device',
            Note: 'Supported languages differ',
          },
          {
            Feature: 'Image generation',
            'Galaxy S26': 'Creative Studio: network and Samsung account',
            'iPhone (iOS 27)': 'Image Playground: Private Cloud Compute',
            Note: 'Both need a connection',
          },
          {
            Feature: 'Photo editing',
            'Galaxy S26': 'Photo Assist: network and Samsung account',
            'iPhone (iOS 27)': 'Clean Up, Extend, Spatial Reframing',
            Note: 'Samsung adds a visible AI watermark',
          },
          {
            Feature: 'Context suggestions',
            'Galaxy S26': 'Now Nudge, Now Brief: account needed',
            'iPhone (iOS 27)': 'Siri AI: onscreen awareness',
            Note: 'Samsung does not state where they run',
          },
          {
            Feature: 'Assistant tasks',
            'Galaxy S26': 'Gemini, Bixby, Perplexity: network',
            'iPhone (iOS 27)': 'Siri AI: device or Private Cloud Compute',
            Note: 'Siri AI is a beta',
          },
          {
            Feature: 'Writing help',
            'Galaxy S26': 'Writing Assist; Notes summaries use cloud',
            'iPhone (iOS 27)': 'Writing Tools, across apps',
            Note: 'Check the feature\'s data notice',
          },
          {
            Feature: 'Call protection',
            'Galaxy S26': 'Scam Detection in selected countries',
            'iPhone (iOS 27)': 'Call Screening',
            Note: 'Google says Scam Detection is on-device',
          },
          {
            Feature: 'On-device-only switch',
            'Galaxy S26': 'Yes: Settings > Galaxy AI',
            'iPhone (iOS 27)': 'No single switch',
            Note: 'Galaxy switch covers Galaxy AI only',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: 'Privacy: Knox Vault and Private Cloud Compute',
        content: [
          '**Samsung:** Knox Vault is an isolated hardware area with its own processor and memory that protects items such as your PIN, biometric data and encryption keys. It protects secrets on the phone; it does not decide where an AI request is processed. That is the job of the "Process data only on device" switch.',
          '**Apple:** Private Cloud Compute handles requests that are too large for the phone. Apple states that no user data is retained after the response is returned, and it commits to publishing software images of production builds, plus part of the security-critical source code, so researchers can inspect them. These are Apple\'s design claims; PromptQuorum has not verified them.',
          '**Business use and GDPR:** neither design makes a use compliant by itself. Check the data terms of each feature, your company\'s device policy and whether personal data of others is involved. This is not legal advice.',
          '**Backups:** both vendors offer optional end-to-end encryption, Enhanced Data Protection on Samsung Cloud and Advanced Data Protection on iCloud. Both are settings you switch on, with limits by device and country.',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: 'Cloud AI: What Leaves the Phone',
        content: [
          '**Samsung:** its footnotes say Photo Assist and Creative Studio need a network connection and a Samsung account. Circle to Search and Gemini need a Google account and a connection, and Perplexity needs its own account. Samsung says basic Galaxy AI features are free, while enhanced or third-party features may carry fees.',
          '**The switch:** turning on "Process data only on device" disables cloud-based processing for Galaxy AI features, so some tools stop working. It does not replace the privacy settings of Google services such as Gemini.',
          '**Apple:** on-device models handle what they can. Server models in Private Cloud Compute cover image generation and more complex requests, including a largest model that runs on NVIDIA GPUs in Google Cloud under the same Private Cloud Compute guarantees, according to Apple. Siri AI and Image Playground have daily usage limits.',
          '**Models:** Apple\'s on-device family includes AFM 3 Core (about 3 billion parameters) and AFM 3 Core Advanced (20 billion, sparse, using roughly 1 to 4 billion per request).',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: 'Chips for On-Device AI',
        content: [
          '**Do not add these percentages up.** Each maker compares against its own predecessor, so they say nothing about which phone is faster than another. We found no independent result that shows a clear winner for running local language models, and PromptQuorum has not tested these phones.',
          '**Running your own model works on both.** Apps such as [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) run GGUF models on iPhone and Android, and MLC Chat and Private LLM are further options. Ollama has no official phone app. Memory limits the model size: see [Mobile Local LLMs](/local-llms/mobile-local-llms).',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-en.svg',
        imageCaption: 'On the Galaxy, on-device models feed features such as translation; on the iPhone, Apple\'s foundation models feed Apple Intelligence. Both can also use cloud processing.',
        columns: [
          'Metric',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            Metric: 'Phones',
            'Exynos 2600': 'S26 and S26+ in most markets',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra; S26 and S26+ in US, China, Japan',
            'Apple A20 Pro': 'iPhone 18 Pro, Pro Max, iPhone Duo',
          },
          {
            Metric: 'Process',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            Metric: 'Maker\'s AI claim',
            'Exynos 2600': 'Generative AI +113% vs Exynos 2500',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra NPU +39% vs S25 Ultra',
            'Apple A20 Pro': 'Double the AI processing of A19 Pro',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: 'Which Should You Choose?',
        content: [
          '**Choose a Galaxy S26 or Z8 phone** if you want to block cloud processing for Galaxy AI with one switch, want to pick between assistants, or want Android\'s wider app choice for experiments with local models.',
          '**Choose an iPhone 15 Pro or newer** if you want Apple\'s privacy design without settings to manage and you already live in Apple\'s ecosystem. In the EU and China, check first which features you would actually get.',
          '**Do not switch platforms for AI alone.** Features change with each update, so test the three you would use every day on the exact model and region.',
        ],
        items: [
          'On-device-only mode for Galaxy AI: Galaxy.',
          'One built-in privacy design: iPhone.',
          'Siri AI in the EU or China: not available, so compare what you do get.',
          'Local LLM experiments: either works; check RAM and app support first.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Galaxy AI better than Apple Intelligence?',
            a: 'It depends on what you use. Galaxy AI offers an on-device-only switch and several assistants. Apple Intelligence offers a system-wide assistant and Private Cloud Compute. PromptQuorum has not tested them side by side.',
          },
          {
            q: 'Is the difference between Galaxy AI and Apple Intelligence big in everyday use?',
            a: 'For summaries, rewriting and translation, both cover the basics. The bigger differences are processing location, country availability and which assistant you talk to. Try your own tasks on both before deciding.',
          },
          {
            q: 'Which phone has better on-device AI privacy?',
            a: 'Galaxy gives you more direct control through "Process data only on device". Apple applies its design by default and states that Private Cloud Compute retains no user data. Which is better depends on whether you want a hard switch or an automatic design.',
          },
          {
            q: 'Which AI features work without an internet connection?',
            a: 'Translation runs on the device on both platforms, according to Samsung and Apple. Samsung\'s image tools and Gemini need a connection. Test in airplane mode on your own phone for anything you rely on.',
          },
          {
            q: 'Does Samsung send my data to Google?',
            a: 'Features from Google, such as Gemini and Circle to Search, require a Google account and a connection, so those requests reach Google. The Galaxy AI switch does not replace Google\'s own privacy settings. Samsung does not publish where every Galaxy AI feature runs.',
          },
          {
            q: 'Can Apple read my data in Private Cloud Compute, and can anyone audit it?',
            a: 'Apple states that Private Cloud Compute retains no user data and is designed so that Apple staff cannot access it. It publishes production software images and part of the source code for researchers. That is inspection of the design, not a guarantee we have checked ourselves.',
          },
          {
            q: 'Can I turn off cloud processing in Galaxy AI?',
            a: 'Yes. Open Settings, tap Galaxy AI and turn on "Process data only on device". Cloud-dependent Galaxy AI tools then stop working. On some software versions the menu sits elsewhere.',
          },
          {
            q: 'Which iPhones support Apple Intelligence?',
            a: 'iPhone 15 Pro and 15 Pro Max, iPhone 16 and later, iPhone Air and iPhone Duo. Some advanced on-device features need newer models such as iPhone 17 Pro or iPhone 18 Pro.',
          },
          {
            q: 'Is Apple Intelligence available in the EU and China?',
            a: 'Apple Intelligence supports German, French and other European languages, but Siri AI and features that rely on it are not available on iPhone and iPad in the EU. Apple says the new features are not available in China while it works through regulatory requirements.',
          },
          {
            q: 'iPhone Duo or Galaxy Z Flip8 and Z Fold8: which has better AI features?',
            a: 'The iPhone Duo runs Apple Intelligence on the A20 Pro. The Z8 foldables run Galaxy AI with One UI 9. The platform differences above apply, so the Galaxy models keep the on-device-only switch. In the EU, the iPhone Duo does not get Siri AI.',
          },
          {
            q: 'Is the Galaxy S26 chip the same everywhere?',
            a: 'No. The S26 Ultra uses Snapdragon 8 Elite Gen 5 for Galaxy. The S26 and S26+ use Exynos 2600 in most markets and Snapdragon in the US, China and Japan.',
          },
          {
            q: 'Can I run my own local LLM on an iPhone or Galaxy?',
            a: 'Yes, with third-party apps such as PocketPal AI, which runs GGUF models on both. Ollama has no official phone app. Start with a small model and check how much memory your phone has.',
          },
          {
            q: 'Which phone is faster for on-device AI?',
            a: 'We found no independent test that settles it. Samsung and Apple publish gains against their own earlier chips, which cannot be compared with each other.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Running Local AI on the Galaxy S26](/local-llms/galaxy-s26-local-ai-on-device-2026) -- what Galaxy AI runs locally',
          '[Mobile Local LLMs](/local-llms/mobile-local-llms) -- apps and model sizes for phones',
          '[Apple On-Device AI vs Local LLMs](/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligence and your own models',
          '[HBM Memory and On-Device AI](/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- why memory matters',
          '[Local LLM Security and Privacy Checklist](/local-llms/local-llm-security-privacy-checklist) -- what to check before trusting a setup',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Apple: Siri AI release, supported devices and regions](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple: more Siri AI languages](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research: third-generation foundation models](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security: Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple: Live Translation runs on device](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple: iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple: iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom: Galaxy S26 series and footnotes](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[Samsung Support: Galaxy AI features and settings](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor: Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile: Galaxy S26 chips by region](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google: Scam Detection on Galaxy S26](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-ko.webp',
    title: '갤럭시 AI vs 애플 인텔리전스: 온디바이스 AI 완전 비교 (2026)',
    seoTitle: '갤럭시 S26 vs 아이폰 18 Pro 온디바이스 AI (2026)',
    intro: '삼성 갤럭시 AI와 애플 인텔리전스는 비슷한 일을 다른 방식으로 처리합니다. 삼성은 온디바이스 기능과 클라우드 기능을 함께 쓰며 갤럭시 AI의 클라우드 처리를 끄는 설정을 제공합니다. 애플은 아이폰에서 자체 모델을 실행하고 큰 요청은 Private Cloud Compute로 보냅니다. 이 글은 갤럭시 S26 시리즈와 Z8 폴더블을 iOS 27을 쓰는 최신 아이폰과 비교하고, 인터넷이 필요한 기능과 EU나 중국에서 쓸 수 없는 기능을 정리합니다.',
    metaDescription: 'Galaxy AI vs Apple Intelligence: 온디바이스 AI 기능, 프라이버시 아키텍처, 클라우드 폴백, 로컬 LLM 실행에 더 나은 스마트폰 비교',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12분 읽기',
    educationalLevel: 'Intermediate',
    audience: '온디바이스 AI를 평가하는 스마트폰 구매자, 프라이버시를 우려하는 사용자, 모바일 LLM 추론용 플랫폼을 고려하는 개발자',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    leadAnswerBlock: '**갤럭시 AI에는 "기기에서만 데이터 처리" 설정이 있어 해당 기능의 클라우드 처리를 막을 수 있습니다. 애플 인텔리전스에는 하나로 끄는 설정이 없고, 큰 요청은 Private Cloud Compute로 넘어갑니다. 애플은 사용자 데이터를 보관하지 않는다고 밝힙니다. 엄격한 기기 내 모드나 여러 비서를 원하면 갤럭시, 기본으로 적용되는 개인정보 설계를 원하면 아이폰이 맞습니다. Siri AI는 EU의 아이폰과 중국에서는 사용할 수 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: '갤럭시 AI와 애플 인텔리전스 중 무엇이 더 낫습니까?',
        answer: '모든 면에서 앞서는 쪽은 없습니다. 갤럭시 S26과 Z8에는 갤럭시 AI를 기기 안으로 제한하는 설정이 있고 Gemini, Bixby, Perplexity를 비서로 쓸 수 있습니다. 아이폰 15 Pro 이상은 애플 자체 모델과 Private Cloud Compute를 씁니다. PromptQuorum은 두 기기를 나란히 시험하지 않았습니다.',
        bullets: [
          '갤럭시 AI: 하이브리드 방식이며 설정 > Galaxy AI에 기기 전용 스위치가 있습니다',
          '애플 인텔리전스: 기기 내 모델과 Private Cloud Compute, 통합 스위치는 없습니다',
          '갤럭시 AI의 일부 도구는 네트워크와 삼성 계정이 필요합니다',
          'Siri AI는 베타이며 EU의 아이폰과 중국에서는 제공되지 않습니다',
          'PocketPal AI 같은 외부 앱으로 두 기기 모두 로컬 모델을 실행할 수 있습니다',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: '갤럭시 AI와 애플 인텔리전스의 핵심 차이',
        anchor: '#what-differs',
      },
      {
        label: '삼성 온디바이스 AI vs 애플 온디바이스 AI 기능',
        anchor: '#on-device-comparison',
      },
      {
        label: '개인정보: Knox와 Private Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: '클라우드 AI: 기기 밖으로 나가는 데이터',
        anchor: '#cloud-architecture',
      },
      {
        label: '온디바이스 AI용 칩',
        anchor: '#performance-chips',
      },
      {
        label: '어떤 폰을 고를까',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**개인정보 제어:** 갤럭시 AI에는 기기 전용 설정이 있습니다. 애플 인텔리전스는 요청마다 Private Cloud Compute 사용 여부를 정합니다.',
          '**연결:** 삼성은 Photo Assist, Creative Studio 같은 도구에 네트워크와 계정이 필요하다고 밝힙니다.',
          '**하드웨어:** 애플 인텔리전스는 최소 아이폰 15 Pro가 필요합니다. 가장 발전된 기기 내 모델은 아이폰 17 Pro나 18 Pro 같은 최신 기종이 필요합니다.',
          '**지역:** Siri AI는 현재 EU의 아이폰과 아이패드에서 쓸 수 없고 중국에서도 제공되지 않습니다.',
          '**내 모델:** 두 플랫폼 모두 외부 앱으로 작은 로컬 LLM을 실행할 수 있습니다.',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: '갤럭시 AI와 애플 인텔리전스의 핵심 차이',
        content: [
          '**삼성은 자체 기능에 제휴 비서를 결합합니다.** 2026년 2월 25일 공개된 갤럭시 S26은 Now Nudge, Now Brief, Photo Assist, Creative Studio와 Bixby, Gemini, Perplexity를 제공합니다. 갤럭시 Z Fold8 Ultra, Z Fold8, Z Flip8은 2026년 7월 22일에 공개됐습니다.',
          '**애플은 비서를 시스템에 넣었습니다.** iOS 27에 베타 버전 Siri AI가 들어왔으며 전용 앱, 화면 내용 인식, 앱 내 작업을 지원합니다. Writing Tools, Visual Intelligence, 새 사진 도구도 있습니다. 애플은 모델 제품군을 구글과 협력해 만들었다고 밝혔습니다.',
          '**실사용 차이는 광고에서 느껴지는 것보다 작습니다.** 두 플랫폼 모두 요약, 고쳐 쓰기, 번역, 사진 편집을 합니다. 실제 차이는 처리 위치, 거주 국가에서 제공되는 기능, 비서를 고를 수 있는지에 있습니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '갤럭시 AI는 스위치와 여러 비서를, 애플 인텔리전스는 내장 비서와 하나의 개인정보 설계를 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: '갤럭시에서는 갤럭시 AI를 폰 안에 묶어 둘 수 있습니다. 아이폰에서는 애플 시스템이 서버가 필요한 때를 정합니다.',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: '삼성 온디바이스 AI vs 애플 온디바이스 AI 기능',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-ko.svg',
        imageCaption: '삼성과 애플이 공개한 정보를 바탕으로 한, 갤럭시 S26과 아이폰 18 Pro에서 AI 작업 다섯 가지의 실행 위치입니다.',
        columns: [
          '기능',
          '갤럭시 S26',
          '아이폰 (iOS 27)',
          '참고',
        ],
        rows: [
          {
            '기능': '실시간 번역',
            '갤럭시 S26': '기기 내',
            '아이폰 (iOS 27)': 'Live Translation, 기기 내',
            '참고': '지원 언어가 다름',
          },
          {
            '기능': '이미지 생성',
            '갤럭시 S26': 'Creative Studio: 네트워크와 삼성 계정',
            '아이폰 (iOS 27)': 'Image Playground: Private Cloud Compute',
            '참고': '둘 다 연결 필요',
          },
          {
            '기능': '사진 편집',
            '갤럭시 S26': 'Photo Assist: 네트워크와 삼성 계정',
            '아이폰 (iOS 27)': 'Clean Up, Extend, Spatial Reframing',
            '참고': '삼성은 AI 워터마크 표시',
          },
          {
            '기능': '상황별 제안',
            '갤럭시 S26': 'Now Nudge, Now Brief: 계정 필요',
            '아이폰 (iOS 27)': 'Siri AI: 화면 내용 인식',
            '참고': '삼성은 처리 위치를 밝히지 않음',
          },
          {
            '기능': '비서 작업',
            '갤럭시 S26': 'Gemini, Bixby, Perplexity: 네트워크',
            '아이폰 (iOS 27)': 'Siri AI: 기기 또는 Private Cloud Compute',
            '참고': 'Siri AI는 베타',
          },
          {
            '기능': '글쓰기 도움',
            '갤럭시 S26': 'Writing Assist, 노트 요약은 클라우드',
            '아이폰 (iOS 27)': 'Writing Tools, 여러 앱에서 사용',
            '참고': '기능별 데이터 안내 확인',
          },
          {
            '기능': '통화 보호',
            '갤럭시 S26': '일부 국가에서 Scam Detection',
            '아이폰 (iOS 27)': 'Call Screening',
            '참고': '구글은 기기 내 탐지라고 설명',
          },
          {
            '기능': '기기 전용 스위치',
            '갤럭시 S26': '있음: 설정 > Galaxy AI',
            '아이폰 (iOS 27)': '통합 스위치 없음',
            '참고': '갤럭시 AI에만 적용',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: '개인정보: Knox Vault와 Private Cloud Compute',
        content: [
          '**삼성:** Knox Vault는 자체 프로세서와 메모리를 가진 격리된 하드웨어 영역으로 PIN, 생체 정보, 암호 키 등을 보호합니다. 폰 안의 비밀 정보를 지키는 장치이며 AI 요청의 처리 위치를 정하지는 않습니다. 그 역할은 "기기에서만 데이터 처리" 설정이 합니다.',
          '**애플:** 폰이 처리하기 큰 요청은 Private Cloud Compute가 맡습니다. 애플은 응답을 돌려준 뒤 사용자 데이터를 보관하지 않는다고 밝히며, 실제 운영 소프트웨어 이미지와 보안 핵심 소스 코드 일부를 연구자에게 공개하겠다고 약속합니다. 이는 애플의 설명이며 PromptQuorum은 검증하지 않았습니다.',
          '**업무 이용과 개인정보보호법:** 어떤 설계도 그 자체로 법 준수를 보장하지 않습니다. 기능별 데이터 약관, 회사의 기기 정책, 타인의 개인정보 포함 여부를 확인하십시오. 이 글은 법률 자문이 아닙니다.',
          '**백업:** 두 회사 모두 선택형 종단 간 암호화를 제공합니다. 삼성 클라우드의 Enhanced Data Protection과 iCloud의 Advanced Data Protection입니다. 직접 켜야 하며 기기와 국가에 따라 제한이 있습니다.',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: '클라우드 AI: 기기 밖으로 나가는 데이터',
        content: [
          '**삼성:** 각주에 따르면 Photo Assist와 Creative Studio는 네트워크와 삼성 계정이 필요합니다. Circle to Search와 Gemini는 구글 계정과 연결이, Perplexity는 자체 계정이 필요합니다. 삼성은 기본 갤럭시 AI 기능은 무료이고 고급 기능이나 외부 기능은 유료일 수 있다고 안내합니다.',
          '**스위치:** "기기에서만 데이터 처리"를 켜면 갤럭시 AI의 클라우드 처리가 꺼져 일부 도구가 작동하지 않습니다. Gemini 같은 구글 서비스의 개인정보 설정을 대신하지는 않습니다.',
          '**애플:** 기기 내 모델이 할 수 있는 일을 처리하고, 이미지 생성과 복잡한 요청은 Private Cloud Compute의 서버 모델이 맡습니다. 애플은 가장 큰 모델이 구글 클라우드의 NVIDIA GPU에서 같은 보호 약속 아래 실행된다고 설명합니다. Siri AI와 Image Playground에는 일일 사용 한도가 있습니다.',
          '**모델:** 기기 안에는 AFM 3 Core(약 30억 매개변수)와 AFM 3 Core Advanced(200억 희소 모델, 요청당 약 10억에서 40억 사용)가 있습니다.',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: '온디바이스 AI용 칩',
        content: [
          '**이 비율끼리는 비교할 수 없습니다.** 각 회사는 자사 이전 칩과 비교하므로 어느 폰이 더 빠른지는 알 수 없습니다. 로컬 언어 모델 실행에서 뚜렷한 승자를 보여주는 독립 결과를 찾지 못했고, PromptQuorum은 이 폰들을 시험하지 않았습니다.',
          '**직접 고른 모델은 둘 다 실행합니다.** [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) 같은 앱은 아이폰과 안드로이드에서 GGUF 모델을 실행하며 MLC Chat, Private LLM도 선택지입니다. Ollama는 공식 휴대폰 앱이 없습니다. 모델 크기는 메모리에 달려 있습니다. [모바일 로컬 LLM](/ko/local-llms/mobile-local-llms)을 참고하십시오.',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-ko.svg',
        imageCaption: '갤럭시에서는 기기 내 모델이 번역 같은 기능을 지원하고, 아이폰에서는 애플 파운데이션 모델이 애플 인텔리전스를 지원합니다. 둘 다 클라우드 처리를 함께 쓸 수 있습니다.',
        columns: [
          '항목',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            '항목': '탑재 기종',
            'Exynos 2600': '대부분 시장의 S26, S26+',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra, 미중일의 S26과 S26+',
            'Apple A20 Pro': '아이폰 18 Pro, Pro Max, iPhone Duo',
          },
          {
            '항목': '공정',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            '항목': '제조사 AI 수치',
            'Exynos 2600': '생성형 AI, Exynos 2500 대비 +113%',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra NPU, S25 Ultra 대비 +39%',
            'Apple A20 Pro': 'A19 Pro의 AI 처리 2배',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: '어떤 폰을 고를까',
        content: [
          '**갤럭시 S26 또는 Z8:** 스위치 하나로 갤럭시 AI의 클라우드 처리를 막고 싶거나, 비서를 고르고 싶거나, 안드로이드에서 로컬 모델을 실험하려면 선택하십시오.',
          '**아이폰 15 Pro 이상:** 설정을 관리하지 않고 애플의 설계를 쓰고 싶고 이미 애플 생태계를 쓰고 있다면 선택하십시오. EU와 중국에서는 실제로 쓸 수 있는 기능을 먼저 확인하십시오.',
          '**AI 때문에만 플랫폼을 바꾸지는 마십시오.** 기능은 업데이트마다 달라집니다. 매일 쓸 세 가지 기능을 해당 기종과 지역에서 직접 시험해 보십시오.',
        ],
        items: [
          '갤럭시 AI의 기기 전용 모드: 갤럭시.',
          '내장된 개인정보 설계: 아이폰.',
          'EU나 중국의 Siri AI: 사용할 수 없으므로 실제 제공 기능으로 비교하십시오.',
          '로컬 LLM 실험: 둘 다 가능하며 RAM과 앱 지원을 먼저 확인하십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '갤럭시 AI랑 애플 인텔리전스, 실사용에서 차이가 큰가요?',
            a: '요약, 고쳐 쓰기, 번역 같은 기본 작업은 둘 다 해냅니다. 차이가 두드러지는 부분은 처리 위치, 국가별 제공 여부, 사용하는 비서입니다. 본인이 자주 하는 작업으로 두 쪽을 써 보고 고르는 것이 좋습니다.',
          },
          {
            q: '갤럭시 AI가 애플 인텔리전스보다 더 낫습니까?',
            a: '용도에 따라 다릅니다. 갤럭시 AI는 기기 전용 설정과 여러 비서가, 애플 인텔리전스는 시스템 전반의 비서와 Private Cloud Compute가 특징입니다. PromptQuorum은 둘을 나란히 시험하지 않았습니다.',
          },
          {
            q: '온디바이스 AI 개인정보 보호는 어느 폰이 더 좋습니까?',
            a: '갤럭시는 기기 전용 설정으로 직접 제어할 수 있습니다. 애플은 설계를 기본 적용하며 Private Cloud Compute가 사용자 데이터를 보관하지 않는다고 밝힙니다. 확실한 스위치와 자동 방식 중 원하는 쪽을 고르면 됩니다.',
          },
          {
            q: '인터넷이 없어도 쓸 수 있는 AI 기능은 무엇입니까?',
            a: '삼성과 애플에 따르면 번역은 두 쪽 모두 기기 안에서 실행됩니다. 삼성의 이미지 도구와 Gemini는 연결이 필요합니다. 중요한 기능은 비행기 모드에서 직접 확인하십시오.',
          },
          {
            q: '삼성은 내 데이터를 구글에 보냅니까?',
            a: 'Gemini와 Circle to Search 같은 구글 기능은 구글 계정과 연결이 필요하므로 해당 요청은 구글에 전달됩니다. 갤럭시 AI 설정은 구글의 개인정보 설정을 대신하지 않습니다. 삼성은 모든 기능의 처리 위치를 공개하지는 않습니다.',
          },
          {
            q: '애플은 Private Cloud Compute의 내 데이터를 읽을 수 있습니까? 감사가 가능합니까?',
            a: '애플은 Private Cloud Compute가 데이터를 보관하지 않으며 직원이 접근할 수 없도록 설계했다고 밝힙니다. 소프트웨어 이미지와 코드 일부를 연구자에게 공개합니다. 설계를 살펴볼 수는 있지만 저희가 직접 검증하지는 않았습니다.',
          },
          {
            q: '갤럭시 AI의 클라우드 처리를 끌 수 있습니까?',
            a: '네. 설정에서 Galaxy AI를 열고 "기기에서만 데이터 처리"를 켜십시오. 클라우드에 의존하는 도구는 작동하지 않습니다. 소프트웨어 버전에 따라 메뉴 위치가 다를 수 있습니다.',
          },
          {
            q: '어떤 아이폰이 애플 인텔리전스를 지원합니까?',
            a: '아이폰 15 Pro와 15 Pro Max, 아이폰 16 이상, iPhone Air, iPhone Duo입니다. 일부 고급 기기 내 기능은 아이폰 17 Pro나 18 Pro 같은 최신 기종이 필요합니다.',
          },
          {
            q: '애플 인텔리전스는 한국, EU, 중국에서 쓸 수 있습니까?',
            a: '한국어를 지원하며 한국어 Siri AI는 2026년 10월에 추가됐습니다. EU의 아이폰과 아이패드에서는 Siri AI를 쓸 수 없습니다. 애플은 규제 요건을 처리하는 동안 중국에서는 새 기능을 제공하지 않는다고 밝혔습니다.',
          },
          {
            q: 'AI 성능은 iPhone Duo가 안드로이드 플래그십보다 낫습니까?',
            a: '직접 비교할 독립 시험은 찾지 못했습니다. iPhone Duo는 A20 Pro에서 애플 인텔리전스를, 갤럭시 Z8 폴더블은 One UI 9의 갤럭시 AI를 실행합니다. 갤럭시에는 기기 전용 설정이 있고, EU에서는 iPhone Duo에 Siri AI가 없습니다.',
          },
          {
            q: '갤럭시 S26의 칩은 모든 국가에서 같습니까?',
            a: '아닙니다. S26 Ultra는 Snapdragon 8 Elite Gen 5 for Galaxy를 씁니다. S26과 S26+는 대부분 시장에서 Exynos 2600, 미국, 중국, 일본에서는 Snapdragon을 씁니다.',
          },
          {
            q: '아이폰이나 갤럭시에서 내 로컬 LLM을 실행할 수 있습니까?',
            a: '네. PocketPal AI 같은 외부 앱은 두 기기에서 GGUF 모델을 실행합니다. Ollama는 공식 휴대폰 앱이 없습니다. 작은 모델부터 시작하고 메모리를 확인하십시오.',
          },
          {
            q: '온디바이스 AI 성능이 가장 좋은 스마트폰은 어떤 것입니까?',
            a: '결론을 내릴 독립 시험은 찾지 못했습니다. 삼성과 애플이 공개하는 수치는 자사 이전 칩 대비 향상이라 서로 비교할 수 없습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[갤럭시 S26의 로컬 AI](/ko/local-llms/galaxy-s26-local-ai-on-device-2026) -- 갤럭시 AI가 기기에서 실행하는 것',
          '[모바일 로컬 LLM](/ko/local-llms/mobile-local-llms) -- 앱과 모델 크기',
          '[애플 온디바이스 AI vs 로컬 LLM](/ko/local-llms/apple-on-device-ai-vs-local-llms) -- 애플 인텔리전스와 내 모델',
          '[HBM 메모리와 온디바이스 AI](/ko/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- 메모리가 중요한 이유',
          '[로컬 LLM 보안 및 개인정보 점검표](/ko/local-llms/local-llm-security-privacy-checklist) -- 신뢰하기 전 점검',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Apple: Siri AI 출시, 지원 기기와 지역](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple: Siri AI 지원 언어 추가](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research: 3세대 파운데이션 모델](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security: Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple: Live Translation의 기기 내 실행](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple: iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple: iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom: Galaxy S26 시리즈와 각주](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[삼성 지원: Galaxy AI 기능과 설정](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor: Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile: 지역별 Galaxy S26 칩](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google: Galaxy S26의 Scam Detection](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
  },
  es: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-es.webp',
    title: 'Galaxy vs iPhone IA en dispositivo: Samsung Galaxy AI vs Apple Intelligence (2026)',
    seoTitle: 'Galaxy S26 vs iPhone 18 Pro: IA en el dispositivo (2026)',
    intro: 'Samsung Galaxy AI y Apple Intelligence resuelven las mismas tareas de forma distinta. Samsung mezcla funciones en el dispositivo y en la nube y ofrece un ajuste que detiene la nube en Galaxy AI. Apple ejecuta sus propios modelos en el iPhone y envía las peticiones grandes a Private Cloud Compute. Esta comparativa enfrenta la gama Galaxy S26 y los plegables Z8 con los iPhone actuales con iOS 27, e indica qué necesita conexión y qué falta en la UE o en China.',
    metaDescription: 'Galaxy AI vs Apple Intelligence: funciones de IA en el dispositivo, privacidad, qué va a la nube y qué móvil sirve para ejecutar LLM locales.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Compradores de teléfonos inteligentes evaluando IA en dispositivo, usuarios conscientes de privacidad, desarrolladores considerando plataforma para inferencia LLM móvil',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    targetKeywords: [
      'galaxy ai vs apple intelligence',
      'comparacion ia en dispositivo',
      'samsung vs iphone ai',
      'galaxy s26 apple intelligence',
      'iphone ia local',
    ],
    leadAnswerBlock: '**Galaxy AI ofrece el ajuste "Procesar datos solo en el dispositivo", que bloquea el procesamiento en la nube de sus funciones. Apple Intelligence no tiene un único ajuste: las peticiones grandes van a Private Cloud Compute, que según Apple no conserva datos del usuario. Elige Galaxy si quieres ese modo estricto o varios asistentes. Elige iPhone si prefieres un diseño de privacidad aplicado por defecto. Siri AI no está disponible en el iPhone en la UE ni en China.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué es mejor: Galaxy AI o Apple Intelligence?',
        answer: 'Ninguno gana en todo. Los Galaxy S26 y Z8 ofrecen un ajuste que limita Galaxy AI al dispositivo, además de Gemini, Bixby y Perplexity como asistentes. Los iPhone 15 Pro o posteriores usan los modelos de Apple con el apoyo de Private Cloud Compute. PromptQuorum no ha probado estos teléfonos uno junto a otro.',
        bullets: [
          'Galaxy AI: híbrido, con un ajuste local en Ajustes > Galaxy AI',
          'Apple Intelligence: modelos en el dispositivo y Private Cloud Compute, sin ajuste único',
          'Varias herramientas de Galaxy AI requieren conexión y cuenta Samsung',
          'Siri AI es una beta y no está disponible en iPhone en la UE ni en China',
          'En ambos puedes ejecutar modelos locales con apps de terceros como PocketPal AI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Galaxy AI vs Apple Intelligence: diferencias básicas',
        anchor: '#what-differs',
      },
      {
        label: 'IA en el dispositivo de Samsung y Apple: funciones',
        anchor: '#on-device-comparison',
      },
      {
        label: 'Privacidad: Knox y Private Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: 'IA en la nube: qué sale del teléfono',
        anchor: '#cloud-architecture',
      },
      {
        label: 'Chips para IA en el dispositivo',
        anchor: '#performance-chips',
      },
      {
        label: '¿Cuál elegir?',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lectura relacionada',
        anchor: '#related-reading',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Control de privacidad:** Galaxy AI tiene un ajuste de solo dispositivo. Apple Intelligence decide en cada petición si usa Private Cloud Compute.',
          '**Conexión:** Samsung exige red y cuenta para herramientas como Photo Assist y Creative Studio.',
          '**Hardware:** Apple Intelligence necesita al menos un iPhone 15 Pro. El modelo local más avanzado de Apple pide hardware reciente, como iPhone 17 Pro o 18 Pro.',
          '**Región:** Siri AI no está disponible actualmente en iPhone y iPad en la UE ni en China.',
          '**Modelos propios:** ambas plataformas pueden ejecutar pequeños LLM locales con apps de terceros.',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'Galaxy AI vs Apple Intelligence: diferencias básicas',
        content: [
          '**Samsung combina sus funciones con asistentes asociados.** El Galaxy S26, presentado el 25 de febrero de 2026, incluye Now Nudge, Now Brief, Photo Assist y Creative Studio, además de Bixby, Gemini y Perplexity. Los Galaxy Z Fold8 Ultra, Z Fold8 y Z Flip8 llegaron el 22 de julio de 2026.',
          '**Apple integra el asistente en el sistema.** iOS 27 trajo Siri AI, una beta con app propia, lectura de la pantalla y acciones dentro de las apps, junto con Writing Tools, Visual Intelligence y nuevas herramientas de fotos. Apple afirma que creó sus modelos en colaboración con Google.',
          '**En el día a día la diferencia es menor de lo que sugiere la publicidad.** Ambos resumen, reescriben, traducen y editan fotos. Cambia dónde se procesa, qué funciones llegan a tu país y si quieres elegir asistente.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Galaxy AI te da un ajuste y varios asistentes; Apple Intelligence, un asistente integrado y un solo diseño de privacidad.',
          },
          {
            type: 'plain-terms',
            text: 'En un Galaxy puedes hacer que Galaxy AI no salga del teléfono. En un iPhone, Apple decide cuándo una petición necesita sus servidores.',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'IA en el dispositivo de Samsung y Apple: funciones',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-es.svg',
        imageCaption: 'Dónde se ejecutan cinco tareas de IA en un Galaxy S26 y un iPhone 18 Pro, según la información publicada por Samsung y Apple.',
        columns: [
          'Función',
          'Galaxy S26',
          'iPhone (iOS 27)',
          'Nota',
        ],
        rows: [
          {
            'Función': 'Traducción en directo',
            'Galaxy S26': 'En el dispositivo',
            'iPhone (iOS 27)': 'Live Translation, en el dispositivo',
            Nota: 'Los idiomas varían',
          },
          {
            'Función': 'Generación de imágenes',
            'Galaxy S26': 'Creative Studio: red y cuenta Samsung',
            'iPhone (iOS 27)': 'Image Playground: Private Cloud Compute',
            Nota: 'Ambos necesitan conexión',
          },
          {
            'Función': 'Edición de fotos',
            'Galaxy S26': 'Photo Assist: red y cuenta Samsung',
            'iPhone (iOS 27)': 'Clean Up, Extend, Spatial Reframing',
            Nota: 'Samsung añade una marca de agua de IA',
          },
          {
            'Función': 'Sugerencias de contexto',
            'Galaxy S26': 'Now Nudge, Now Brief: cuenta necesaria',
            'iPhone (iOS 27)': 'Siri AI: lectura de la pantalla',
            Nota: 'Samsung no dice dónde se procesan',
          },
          {
            'Función': 'Tareas del asistente',
            'Galaxy S26': 'Gemini, Bixby, Perplexity: red',
            'iPhone (iOS 27)': 'Siri AI: dispositivo o Private Cloud Compute',
            Nota: 'Siri AI es una beta',
          },
          {
            'Función': 'Ayuda de escritura',
            'Galaxy S26': 'Writing Assist; resúmenes de notas en la nube',
            'iPhone (iOS 27)': 'Writing Tools, en las apps',
            Nota: 'Revisa el aviso de la función',
          },
          {
            'Función': 'Protección de llamadas',
            'Galaxy S26': 'Scam Detection en países concretos',
            'iPhone (iOS 27)': 'Call Screening',
            Nota: 'Según Google, la detección es local',
          },
          {
            'Función': 'Ajuste solo dispositivo',
            'Galaxy S26': 'Sí: Ajustes > Galaxy AI',
            'iPhone (iOS 27)': 'No hay un ajuste único',
            Nota: 'Solo cubre Galaxy AI',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: 'Privacidad: Knox Vault y Private Cloud Compute',
        content: [
          '**Samsung:** Knox Vault es una zona de hardware aislada, con procesador y memoria propios, que protege elementos como el PIN, los datos biométricos y las claves. Guarda secretos en el teléfono, pero no decide dónde se procesa una petición de IA. Eso lo hace el ajuste "Procesar datos solo en el dispositivo".',
          '**Apple:** Private Cloud Compute atiende peticiones demasiado grandes para el teléfono. Apple afirma que no conserva datos del usuario tras responder y se compromete a publicar imágenes del software en producción y parte del código fuente crítico para que los investigadores lo examinen. Son afirmaciones de Apple; PromptQuorum no las ha verificado.',
          '**Empresas y RGPD:** ningún diseño hace que un uso cumpla por sí solo. Revisa las condiciones de cada función, tu política de dispositivos y si hay datos de terceros. Esto no es asesoramiento jurídico.',
          '**Copias de seguridad:** ambos ofrecen cifrado de extremo a extremo opcional, Enhanced Data Protection en Samsung Cloud y Advanced Data Protection en iCloud. Hay que activarlo y tiene límites por dispositivo y país.',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: 'IA en la nube: qué sale del teléfono',
        content: [
          '**Samsung:** sus notas indican que Photo Assist y Creative Studio necesitan conexión y cuenta Samsung. Circle to Search y Gemini requieren cuenta de Google y red, y Perplexity su propia cuenta. Samsung dice que las funciones básicas de Galaxy AI son gratuitas y que las avanzadas o de terceros pueden tener coste.',
          '**El ajuste:** activar "Procesar datos solo en el dispositivo" desactiva la nube en las funciones de Galaxy AI, así que algunas dejan de funcionar. No sustituye a los ajustes de privacidad de servicios de Google como Gemini.',
          '**Apple:** los modelos locales hacen lo que pueden. Los modelos de servidor de Private Cloud Compute cubren la generación de imágenes y las peticiones complejas; según Apple, el mayor corre en GPU NVIDIA en Google Cloud con las mismas garantías anunciadas. Siri AI e Image Playground tienen límites diarios.',
          '**Modelos:** en el dispositivo hay AFM 3 Core (unos 3.000 millones de parámetros) y AFM 3 Core Advanced (20.000 millones, disperso, con unos 1.000 a 4.000 millones activos por petición).',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: 'Chips para IA en el dispositivo',
        content: [
          '**No compares estos porcentajes entre sí.** Cada fabricante se mide con su chip anterior, así que no dicen qué teléfono es más rápido que otro. No hemos encontrado ningún resultado independiente con un ganador claro para modelos de lenguaje locales, y PromptQuorum no ha probado estos teléfonos.',
          '**Tus propios modelos funcionan en ambos.** Apps como [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) ejecutan modelos GGUF en iPhone y Android, y MLC Chat y Private LLM son otras opciones. Ollama no tiene app oficial para teléfonos. La memoria limita el tamaño del modelo: consulta [LLM locales en el móvil](/es/local-llms/mobile-local-llms).',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-es.svg',
        imageCaption: 'En el Galaxy, modelos locales alimentan funciones como la traducción; en el iPhone, los modelos de Apple alimentan Apple Intelligence. Ambos pueden recurrir a la nube.',
        columns: [
          'Dato',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            Dato: 'Teléfonos',
            'Exynos 2600': 'S26 y S26+ en la mayoría de mercados',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra; S26 y S26+ en EE. UU., China, Japón',
            'Apple A20 Pro': 'iPhone 18 Pro, Pro Max, iPhone Duo',
          },
          {
            Dato: 'Proceso',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            Dato: 'Cifra de IA del fabricante',
            'Exynos 2600': 'IA generativa +113% frente a Exynos 2500',
            'Snapdragon 8 Elite Gen 5': 'NPU del S26 Ultra +39% frente a S25 Ultra',
            'Apple A20 Pro': 'El doble de proceso de IA que A19 Pro',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: '¿Cuál elegir?',
        content: [
          '**Elige un Galaxy S26 o Z8** si quieres bloquear la nube de Galaxy AI con un ajuste, escoger entre asistentes o experimentar con modelos locales en Android.',
          '**Elige un iPhone 15 Pro o posterior** si quieres el diseño de privacidad de Apple sin gestionar ajustes y ya usas su ecosistema. En la UE y China, comprueba antes qué funciones tendrías.',
          '**No cambies de plataforma solo por la IA.** Las funciones cambian con cada actualización. Prueba las tres que usarías a diario en el modelo y la región exactos.',
        ],
        items: [
          'Modo solo dispositivo para Galaxy AI: Galaxy.',
          'Un diseño de privacidad integrado: iPhone.',
          'Siri AI en la UE o China: no disponible, compara lo que sí obtienes.',
          'Experimentos con LLM locales: sirven ambos; mira antes la RAM y las apps.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es Galaxy AI mejor que Apple Intelligence?',
            a: 'Depende de lo que uses. Galaxy AI ofrece un ajuste local y varios asistentes; Apple Intelligence, un asistente integrado en el sistema y Private Cloud Compute. PromptQuorum no los ha probado uno junto a otro.',
          },
          {
            q: '¿Es grande la diferencia en el uso diario?',
            a: 'Para resumir, reescribir y traducir, ambos cubren lo básico. Las mayores diferencias están en el lugar de procesamiento, la disponibilidad por país y el asistente. Prueba tus tareas en los dos.',
          },
          {
            q: '¿Qué teléfono tiene mejor privacidad en la IA del dispositivo?',
            a: 'Galaxy te da más control directo con su ajuste local. Apple aplica su diseño por defecto y afirma que Private Cloud Compute no conserva datos del usuario. Depende de si prefieres un interruptor firme o un sistema automático.',
          },
          {
            q: '¿Qué funciones de IA funcionan sin Internet?',
            a: 'Según Samsung y Apple, la traducción se ejecuta en el dispositivo en ambos. Las herramientas de imagen de Samsung y Gemini necesitan conexión. Prueba en modo avión lo que te importe.',
          },
          {
            q: '¿Samsung envía mis datos a Google?',
            a: 'Las funciones de Google como Gemini y Circle to Search piden cuenta de Google y conexión, por lo que esas peticiones llegan a Google. El ajuste de Galaxy AI no sustituye a la privacidad de Google. Samsung no publica dónde se procesa cada función.',
          },
          {
            q: '¿Puede Apple leer mis datos en Private Cloud Compute y se puede auditar?',
            a: 'Apple afirma que Private Cloud Compute no conserva datos y que está diseñado para que su personal no pueda acceder a ellos. Publica imágenes del software y parte del código para investigadores. Eso permite examinar el diseño, algo que no hemos hecho nosotros.',
          },
          {
            q: '¿Puedo desactivar la nube en Galaxy AI?',
            a: 'Sí. Abre Ajustes, toca Galaxy AI y activa "Procesar datos solo en el dispositivo". Las herramientas que dependen de la nube dejan de funcionar. En algunas versiones el menú está en otro sitio.',
          },
          {
            q: '¿Qué iPhone admiten Apple Intelligence?',
            a: 'iPhone 15 Pro y 15 Pro Max, iPhone 16 y posteriores, iPhone Air e iPhone Duo. Algunas funciones locales avanzadas requieren modelos más nuevos como iPhone 17 Pro o 18 Pro.',
          },
          {
            q: '¿Está Apple Intelligence disponible en la UE y en China?',
            a: 'Apple Intelligence admite español y otros idiomas europeos, pero Siri AI y las funciones que dependen de ella no están disponibles en iPhone y iPad en la UE. En China, Apple indica que las novedades no están disponibles mientras resuelve requisitos regulatorios.',
          },
          {
            q: 'iPhone Duo o Galaxy Z Flip8 y Z Fold8: ¿cuál tiene mejor IA?',
            a: 'El iPhone Duo usa Apple Intelligence con el A20 Pro; los plegables Z8, Galaxy AI con One UI 9. Se aplican las diferencias de plataforma, así que los Galaxy mantienen el ajuste local. En la UE, el iPhone Duo no tiene Siri AI.',
          },
          {
            q: '¿El chip del Galaxy S26 es igual en todas partes?',
            a: 'No. El S26 Ultra usa Snapdragon 8 Elite Gen 5 for Galaxy. El S26 y el S26+ llevan Exynos 2600 en la mayoría de mercados y Snapdragon en EE. UU., China y Japón.',
          },
          {
            q: '¿Puedo ejecutar mi propio LLM local en un iPhone o un Galaxy?',
            a: 'Sí, con apps de terceros como PocketPal AI, que ejecuta modelos GGUF en ambos. Ollama no tiene app móvil oficial. Empieza con un modelo pequeño y comprueba la memoria del teléfono.',
          },
          {
            q: '¿Qué teléfono es más rápido en IA local?',
            a: 'No hemos encontrado una prueba independiente que lo decida. Samsung y Apple publican mejoras frente a sus chips anteriores, que no se pueden comparar entre sí.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[IA local en el Galaxy S26](/es/local-llms/galaxy-s26-local-ai-on-device-2026) -- qué ejecuta Galaxy AI en local',
          '[LLM locales en el móvil](/es/local-llms/mobile-local-llms) -- apps y tamaños de modelos',
          '[IA local de Apple frente a LLM locales](/es/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligence y tus modelos',
          '[Memoria HBM e IA en el dispositivo](/es/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- por qué importa la memoria',
          '[Checklist de seguridad y privacidad de LLM locales](/es/local-llms/local-llm-security-privacy-checklist) -- qué revisar antes de confiar',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Apple: lanzamiento de Siri AI, dispositivos y regiones](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple: más idiomas para Siri AI](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research: modelos fundacionales de tercera generación](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security: Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple: Live Translation en el dispositivo](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple: iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple: iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom: gama Galaxy S26 y notas](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[Soporte de Samsung: funciones y ajustes de Galaxy AI](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor: Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile: chips del Galaxy S26 por región](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google: Scam Detection en el Galaxy S26](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-ja.webp',
    title: 'Galaxy vs iPhone オンデバイスAI: Samsung Galaxy AIとApple Intelligence(2026)',
    seoTitle: 'Galaxy S26対iPhone 18 Pro AI 2026',
    intro: 'Samsung Galaxy AIとApple Intelligenceは、似た作業を異なる方法でこなします。Samsungは端末処理とクラウドを組み合わせ、Galaxy AIのクラウド処理を止める設定を用意しています。AppleはiPhone上で自社モデルを動かし、大きな依頼はPrivate Cloud Computeに送ります。この記事ではGalaxy S26シリーズと折りたたみのZ8世代を、iOS 27搭載の現行iPhoneと比べ、通信が必要な機能とEUや中国で使えない機能も整理します。',
    metaDescription: 'Galaxy AI vs Apple Intelligence: オンデバイスAI機能、プライバシーアーキテクチャ、クラウドフォールバック、ローカルLLM実行に適したスマートフォンを比較。',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12分で読める',
    educationalLevel: 'Intermediate',
    audience: 'オンデバイスAIを評価するスマートフォン購入者、プライバシーを重視するユーザー、モバイルLLM推論のプラットフォームを検討する開発者',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    leadAnswerBlock: '**Galaxy AIには「データを端末内でのみ処理」という設定があり、同機能のクラウド処理を止められます。Apple Intelligenceには一括の切り替えはなく、大きな依頼はPrivate Cloud Computeに送られます。Appleは利用者のデータを保存しないと説明しています。厳格な端末内モードや複数のアシスタントが欲しい場合はGalaxy、初期設定のままのプライバシー設計を望む場合はiPhoneが向きます。Siri AIはEUのiPhoneと中国では利用できません。**',
    quickAnswerTop: {
      ja: {
        question: 'Galaxy AIとApple Intelligenceはどちらが良いですか？',
        answer: 'どちらかが全面的に優れているわけではありません。Galaxy S26とZ8はGalaxy AIを端末内に限定する設定と、Gemini、Bixby、Perplexityという複数のアシスタントを備えます。iPhone 15 Pro以降はApple独自のモデルとPrivate Cloud Computeを使います。PromptQuorumは両者を並べた実機テストを行っていません。',
        bullets: [
          'Galaxy AI：ハイブリッド型。設定 > Galaxy AIに端末内限定の切り替えがあります',
          'Apple Intelligence：端末内モデルとPrivate Cloud Compute。一括の切り替えはありません',
          'Galaxy AIの一部機能は通信とSamsungアカウントが必要です',
          'Siri AIはベータ版で、EUのiPhoneと中国では使えません',
          'PocketPal AIなどの他社アプリで、どちらでもローカルモデルを動かせます',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: 'Galaxy AIとApple Intelligenceの主な違い',
        anchor: '#what-differs',
      },
      {
        label: 'SamsungとAppleのオンデバイスAI機能',
        anchor: '#on-device-comparison',
      },
      {
        label: 'プライバシー：KnoxとPrivate Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: 'クラウドAI：端末の外に出るもの',
        anchor: '#cloud-architecture',
      },
      {
        label: 'オンデバイスAI向けチップ',
        anchor: '#performance-chips',
      },
      {
        label: 'どちらを選ぶべきか',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
      {
        label: '参考資料',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**プライバシー制御：** Galaxy AIには端末内限定の設定があります。Apple Intelligenceは依頼ごとにPrivate Cloud Computeを使うかを判断します。',
          '**通信：** SamsungはPhoto AssistやCreative Studioに通信とアカウントが必要だと明記しています。',
          '**対応端末：** Apple IntelligenceはiPhone 15 Pro以降が必要です。最も高度な端末内モデルはiPhone 17 ProやiPhone 18 Proなどの新しい機種向けです。',
          '**地域：** Siri AIは現在、EUのiPhoneとiPadでは使えず、中国でも提供されていません。',
          '**自分のモデル：** 両方とも他社アプリで小型のローカルLLMを動かせます。',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'Galaxy AIとApple Intelligenceの主な違い',
        content: [
          '**Samsungは自社機能と提携アシスタントを組み合わせます。** 2026年2月25日に発表されたGalaxy S26は、Now Nudge、Now Brief、Photo Assist、Creative Studioに加え、Bixby、Gemini、Perplexityを備えます。Galaxy Z Fold8 Ultra、Z Fold8、Z Flip8は2026年7月22日に発表されました。',
          '**Appleはアシスタントをシステムに組み込みます。** iOS 27でベータ版のSiri AIが登場し、専用アプリ、画面内容の理解、アプリ内操作に対応しました。Writing Tools、Visual Intelligence、新しい写真ツールもあります。Appleはモデル群をGoogleと協力して開発したと説明しています。',
          '**日常の使い勝手の差は、宣伝ほど大きくありません。** どちらも要約、書き換え、翻訳、写真編集ができます。違いは処理する場所、お住まいの国で使える機能、アシスタントを選べるかどうかです。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Galaxy AIは切り替え設定と複数のアシスタント、Apple Intelligenceは組み込みアシスタントと一つのプライバシー設計を提供します。',
          },
          {
            type: 'plain-terms',
            text: 'GalaxyではGalaxy AIを端末内にとどめる指定ができます。iPhoneでは、サーバーが必要かどうかをAppleの仕組みが判断します。',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'SamsungとAppleのオンデバイスAI機能',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-ja.svg',
        imageCaption: 'SamsungとAppleの公開情報に基づく、Galaxy S26とiPhone 18 ProでのAI作業5項目の実行場所。',
        columns: [
          '機能',
          'Galaxy S26',
          'iPhone（iOS 27）',
          '補足',
        ],
        rows: [
          {
            '機能': 'ライブ翻訳',
            'Galaxy S26': '端末内',
            'iPhone（iOS 27）': 'Live Translation、端末内',
            '補足': '対応言語は異なる',
          },
          {
            '機能': '画像生成',
            'Galaxy S26': 'Creative Studio：通信とSamsungアカウント',
            'iPhone（iOS 27）': 'Image Playground：Private Cloud Compute',
            '補足': 'どちらも通信が必要',
          },
          {
            '機能': '写真編集',
            'Galaxy S26': 'Photo Assist：通信とSamsungアカウント',
            'iPhone（iOS 27）': 'Clean Up、Extend、Spatial Reframing',
            '補足': 'SamsungはAIの透かしを表示',
          },
          {
            '機能': '状況に応じた提案',
            'Galaxy S26': 'Now Nudge、Now Brief：要アカウント',
            'iPhone（iOS 27）': 'Siri AI：画面の理解',
            '補足': 'Samsungは処理場所を明記していない',
          },
          {
            '機能': 'アシスタント操作',
            'Galaxy S26': 'Gemini、Bixby、Perplexity：要通信',
            'iPhone（iOS 27）': 'Siri AI：端末またはPrivate Cloud Compute',
            '補足': 'Siri AIはベータ版',
          },
          {
            '機能': '文章の支援',
            'Galaxy S26': 'Writing Assist。メモ要約はクラウド',
            'iPhone（iOS 27）': 'Writing Tools、各アプリで利用',
            '補足': '各機能のデータ説明を確認',
          },
          {
            '機能': '通話の保護',
            'Galaxy S26': '一部の国でScam Detection',
            'iPhone（iOS 27）': 'Call Screening',
            '補足': 'Googleによると検出は端末内',
          },
          {
            '機能': '端末内限定の設定',
            'Galaxy S26': 'あり：設定 > Galaxy AI',
            'iPhone（iOS 27）': '一括の切り替えなし',
            '補足': '対象はGalaxy AIのみ',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: 'プライバシー：Knox VaultとPrivate Cloud Compute',
        content: [
          '**Samsung：** Knox Vaultは専用のプロセッサーとメモリーを持つ隔離されたハードウェア領域で、PIN、生体情報、暗号鍵などを守ります。端末内の秘密を守る仕組みであり、AIの依頼をどこで処理するかは決めません。それは「データを端末内でのみ処理」の設定の役割です。',
          '**Apple：** 端末には大きすぎる依頼はPrivate Cloud Computeが処理します。Appleは応答後に利用者データを保持しないと説明し、本番ソフトウェアのイメージと、セキュリティ上重要なソースコードの一部を研究者向けに公開するとしています。これはAppleの説明であり、PromptQuorumは検証していません。',
          '**企業利用と個人情報保護：** どちらの設計も、それだけで利用を法令に適合させるものではありません。機能ごとの利用条件、社内の端末ルール、他人の個人データの有無を確認してください。これは法的助言ではありません。',
          '**バックアップ：** 両社とも任意のエンドツーエンド暗号化があります。Samsung CloudのEnhanced Data ProtectionとiCloudのAdvanced Data Protectionです。自分で有効にする必要があり、端末や国による制限があります。',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: 'クラウドAI：端末の外に出るもの',
        content: [
          '**Samsung：** 注記によると、Photo AssistとCreative Studioには通信とSamsungアカウントが必要です。Circle to SearchとGeminiはGoogleアカウントと通信、Perplexityは専用アカウントが必要です。Samsungは基本のGalaxy AI機能は無料で、拡張機能や他社機能は有料になる場合があるとしています。',
          '**切り替え設定：** 「データを端末内でのみ処理」を有効にするとGalaxy AIのクラウド処理が止まるため、使えなくなるツールがあります。Geminiなど Googleのサービス側のプライバシー設定の代わりにはなりません。',
          '**Apple：** 端末内モデルで可能な処理を行い、画像生成や複雑な依頼はPrivate Cloud Computeのサーバーモデルが担います。最大のモデルはGoogle Cloud上のNVIDIA GPUで動き、同じ保護を適用するとAppleは説明しています。Siri AIとImage Playgroundには1日の利用上限があります。',
          '**モデル：** 端末内にはAFM 3 Core（約30億パラメータ）とAFM 3 Core Advanced（200億の疎モデルで、依頼ごとに約10億から40億を使用）があります。',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: 'オンデバイスAI向けチップ',
        content: [
          '**これらの割合を互いに比べることはできません。** 各社は自社の前世代と比較しているため、端末同士の速さは分かりません。ローカル言語モデルの実行で明確な勝者を示す独立した結果は見つかりませんでした。PromptQuorumはこれらの端末をテストしていません。',
          '**自分のモデルはどちらでも動きます。** [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai)などのアプリはiPhoneとAndroidでGGUFモデルを実行でき、MLC ChatやPrivate LLMも選べます。Ollamaに公式のスマートフォン向けアプリはありません。モデルの大きさはメモリーで決まります。[モバイルでのローカルLLM](/ja/local-llms/mobile-local-llms)をご覧ください。',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-ja.svg',
        imageCaption: 'Galaxyでは端末内モデルが翻訳などの機能を支え、iPhoneではAppleの基盤モデルがApple Intelligenceを支えます。どちらもクラウド処理を併用できます。',
        columns: [
          '項目',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            '項目': '搭載機',
            'Exynos 2600': '多くの市場のS26とS26+',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra。米中日のS26とS26+',
            'Apple A20 Pro': 'iPhone 18 Pro、Pro Max、iPhone Duo',
          },
          {
            '項目': '製造プロセス',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            '項目': 'メーカー公表のAI性能',
            'Exynos 2600': '生成AIがExynos 2500比+113%',
            'Snapdragon 8 Elite Gen 5': 'S26 UltraのNPUがS25 Ultra比+39%',
            'Apple A20 Pro': 'A19 ProのAI処理の2倍',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: 'どちらを選ぶべきか',
        content: [
          '**Galaxy S26またはZ8が向く人：** 一つの設定でGalaxy AIのクラウド処理を止めたい、アシスタントを選びたい、Androidでローカルモデルを試したい方です。',
          '**iPhone 15 Pro以降が向く人：** 設定を管理せずにAppleの設計を使いたく、すでにApple製品を使っている方です。EUと中国では、実際に使える機能を事前に確認してください。',
          '**AIだけを理由に乗り換える必要はありません。** 機能は更新のたびに変わります。毎日使いたい3つの機能を、実際の機種と地域で試してください。',
        ],
        items: [
          'Galaxy AIの端末内限定モード：Galaxy。',
          '組み込みのプライバシー設計：iPhone。',
          'EUや中国でのSiri AI：使えないため、実際に使える機能で比較してください。',
          'ローカルLLMの実験：どちらでも可能。まずRAMとアプリ対応を確認してください。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Galaxy AIはApple Intelligenceより優れていますか？',
            a: '使い方によります。Galaxy AIは端末内限定の設定と複数のアシスタント、Apple Intelligenceはシステム全体のアシスタントとPrivate Cloud Computeが特徴です。PromptQuorumは両者を並べてテストしていません。',
          },
          {
            q: '日常の使い勝手に大きな差はありますか？',
            a: '要約、書き換え、翻訳の基本はどちらもこなせます。差が出やすいのは処理場所、国ごとの提供状況、アシスタントです。ご自分の作業で両方を試すことをおすすめします。',
          },
          {
            q: '端末内AIのプライバシーが優れているのはどちらのスマートフォンですか？',
            a: 'Galaxyは端末内限定の設定で直接制御できます。Appleは初期状態で設計を適用し、Private Cloud Computeは利用者データを保持しないと説明しています。明確な切り替えを望むか、自動の仕組みを望むかで選んでください。',
          },
          {
            q: 'インターネットなしで使えるAI機能はありますか？',
            a: 'SamsungとAppleによると、翻訳はどちらも端末内で実行されます。Samsungの画像ツールとGeminiは通信が必要です。大切な機能は機内モードでご確認ください。',
          },
          {
            q: 'Samsungは私のデータをGoogleに送りますか？',
            a: 'GeminiやCircle to SearchなどGoogleの機能はGoogleアカウントと通信が必要なため、依頼はGoogleに届きます。Galaxy AIの設定はGoogleのプライバシー設定の代わりになりません。Samsungは機能ごとの処理場所をすべて公表しているわけではありません。',
          },
          {
            q: 'AppleはPrivate Cloud Computeのデータを読めますか。監査はできますか？',
            a: 'AppleはPrivate Cloud Computeがデータを保持せず、社員がアクセスできない設計だと説明しています。ソフトウェアのイメージとコードの一部が研究者向けに公開されます。設計を調べることはできますが、当サイトは自ら検証していません。',
          },
          {
            q: 'Galaxy AIのクラウド処理は止められますか？',
            a: 'はい。設定を開き、Galaxy AIで「データを端末内でのみ処理」を有効にします。クラウドに依存するツールは使えなくなります。ソフトウェアの版によりメニューの場所が異なる場合があります。',
          },
          {
            q: 'Apple Intelligenceに対応するiPhoneはどれですか？',
            a: 'iPhone 15 ProとPro Max、iPhone 16以降、iPhone Air、iPhone Duoです。一部の高度な端末内機能はiPhone 17 ProやiPhone 18 Proなど新しい機種が必要です。',
          },
          {
            q: 'Apple Intelligenceは日本、EU、中国で使えますか？',
            a: '日本語に対応し、日本語のSiri AIは2026年10月に追加されました。EUではiPhoneとiPadでSiri AIが使えません。中国では規制要件への対応中として、新機能は提供されないとAppleは述べています。',
          },
          {
            q: 'iPhone DuoとGalaxy Z Flip8・Z Fold8では、どちらのAI機能が良いですか？',
            a: 'iPhone DuoはA20 ProでApple Intelligenceを、Z8シリーズはOne UI 9のGalaxy AIを使います。上記のプラットフォームの違いがそのまま当てはまり、Galaxyには端末内限定の設定があります。EUではiPhone DuoにSiri AIはありません。',
          },
          {
            q: 'Galaxy S26のチップはどの国でも同じですか？',
            a: 'いいえ。S26 UltraはSnapdragon 8 Elite Gen 5 for Galaxyです。S26とS26+は多くの市場でExynos 2600、米国、中国、日本ではSnapdragonです。',
          },
          {
            q: 'iPhoneやGalaxyで自分のローカルLLMを動かせますか？',
            a: 'はい。PocketPal AIなどの他社アプリなら、どちらでもGGUFモデルを実行できます。Ollamaに公式のスマホアプリはありません。小型モデルから始め、端末のメモリーを確認してください。',
          },
          {
            q: 'オンデバイスAIが速いのはどちらですか？',
            a: '決着をつける独立したテストは見つかりませんでした。SamsungとAppleが公表するのは自社の前世代比の向上で、互いに比較できません。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Galaxy S26でのローカルAI](/ja/local-llms/galaxy-s26-local-ai-on-device-2026) -- Galaxy AIが端末内で実行する処理',
          '[モバイルでのローカルLLM](/ja/local-llms/mobile-local-llms) -- アプリとモデルサイズ',
          '[AppleのオンデバイスAIとローカルLLM](/ja/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligenceと自分のモデル',
          '[HBMメモリーとオンデバイスAI](/ja/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- メモリーが重要な理由',
          '[ローカルLLMのセキュリティとプライバシー確認項目](/ja/local-llms/local-llm-security-privacy-checklist) -- 信頼する前の確認',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考資料',
        items: [
          '[Apple：Siri AIの提供開始、対応端末と地域](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple：Siri AIの対応言語追加](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research：第3世代の基盤モデル](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security：Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple：Live Translationは端末内で動作](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple：iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple：iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom：Galaxy S26シリーズと注記](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[Samsungサポート：Galaxy AIの機能と設定](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor：Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile：Galaxy S26の地域別チップ](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google：Galaxy S26のScam Detection](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-zh.webp',
    title: 'Galaxy对iPhone本地AI: Samsung Galaxy AI对Apple Intelligence(2026)',
    seoTitle: 'Galaxy S26对iPhone 18 Pro AI 2026',
    intro: 'Samsung Galaxy AI 与 Apple Intelligence 用不同方式完成相似的任务。Samsung 混合端侧与云端功能，并提供一个可停止 Galaxy AI 云端处理的开关。Apple 在 iPhone 上运行自家模型，把较大的请求发送到 Private Cloud Compute。本文把 Galaxy S26 系列和 Z8 折叠屏与运行 iOS 27 的现款 iPhone 进行对比，并说明哪些功能需要联网、哪些在欧盟或中国无法使用。',
    metaDescription: 'Galaxy AI对Apple Intelligence:比较本地设备AI功能、隐私架构、云端回退机制,以及哪款智能手机更适合运行本地LLM。',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '阅读约12分钟',
    educationalLevel: 'Intermediate',
    audience: '评估本地设备AI的智能手机购买者、注重隐私的用户、考虑移动LLM推理平台的开发者',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    leadAnswerBlock: '**Galaxy AI 提供“仅在设备上处理数据”开关，可阻止其功能的云端处理。Apple Intelligence 没有统一开关，较大的请求会转到 Private Cloud Compute，Apple 表示不保留用户数据。想要严格的本地模式或多个助手，选 Galaxy；想要默认生效的隐私设计，选 iPhone。Siri AI 在欧盟的 iPhone 上以及中国均不可用。**',
    quickAnswerTop: {
      zh: {
        question: 'Galaxy AI 和 Apple Intelligence 哪个更好？',
        answer: '没有哪一方全面胜出。Galaxy S26 和 Z8 提供让 Galaxy AI 只在设备上运行的开关，并可使用 Gemini、Bixby 和 Perplexity。iPhone 15 Pro 及更新机型使用 Apple 自家模型，并由 Private Cloud Compute 支持。PromptQuorum 没有将这些手机并排实测。',
        bullets: [
          'Galaxy AI：混合模式，可在“设置 > Galaxy AI”中启用仅本地开关',
          'Apple Intelligence：端侧模型加 Private Cloud Compute，没有统一开关',
          'Galaxy AI 的部分工具需要网络和 Samsung 账户',
          'Siri AI 为测试版，在欧盟的 iPhone 和中国不可用',
          '两者都能通过 PocketPal AI 等第三方应用运行本地模型',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: 'Galaxy AI 与 Apple Intelligence 的主要区别',
        anchor: '#what-differs',
      },
      {
        label: 'Samsung 与 Apple 的端侧 AI 功能',
        anchor: '#on-device-comparison',
      },
      {
        label: '隐私：Knox 与 Private Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: '云端 AI：哪些数据会离开手机',
        anchor: '#cloud-architecture',
      },
      {
        label: '端侧 AI 芯片',
        anchor: '#performance-chips',
      },
      {
        label: '应该怎么选？',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
      {
        label: '参考来源',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**隐私控制：** Galaxy AI 有仅本地开关；Apple Intelligence 按每个请求决定是否使用 Private Cloud Compute。',
          '**联网：** Samsung 注明 Photo Assist、Creative Studio 等工具需要网络和账户。',
          '**硬件：** Apple Intelligence 至少需要 iPhone 15 Pro。最先进的端侧模型需要 iPhone 17 Pro 或 iPhone 18 Pro 等更新机型。',
          '**地区：** Siri AI 目前在欧盟的 iPhone 和 iPad 上不可用，在中国也不可用。',
          '**自有模型：** 两个平台都能借助第三方应用运行小型本地 LLM。',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'Galaxy AI 与 Apple Intelligence 的主要区别',
        content: [
          '**Samsung 把自家功能与合作助手结合在一起。** Galaxy S26 于2026年2月25日发布，包含 Now Nudge、Now Brief、Photo Assist、Creative Studio，以及 Bixby、Gemini 和 Perplexity。Galaxy Z Fold8 Ultra、Z Fold8 和 Z Flip8 于2026年7月22日发布。',
          '**Apple 把助手内置到系统中。** iOS 27 带来测试版 Siri AI，具备独立应用、屏幕内容理解和应用内操作，并提供 Writing Tools、Visual Intelligence 和新的照片工具。Apple 表示其模型系列是与 Google 合作开发的。',
          '**日常使用的差距小于宣传给人的印象。** 两者都能摘要、改写、翻译和修图。真正的区别在于处理位置、你所在地区能用哪些功能，以及是否希望自选助手。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Galaxy AI 提供一个开关和多个助手；Apple Intelligence 提供内置助手和一套隐私设计。',
          },
          {
            type: 'plain-terms',
            text: '在 Galaxy 上，你可以让 Galaxy AI 只留在手机里；在 iPhone 上，由 Apple 的系统决定何时需要服务器。',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'Samsung 与 Apple 的端侧 AI 功能',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-zh.svg',
        imageCaption: '根据 Samsung 与 Apple 公开信息整理：五类 AI 任务在 Galaxy S26 和 iPhone 18 Pro 上的运行位置。',
        columns: [
          '功能',
          'Galaxy S26',
          'iPhone（iOS 27）',
          '说明',
        ],
        rows: [
          {
            '功能': '实时翻译',
            'Galaxy S26': '端侧',
            'iPhone（iOS 27）': 'Live Translation，端侧',
            '说明': '支持语言不同',
          },
          {
            '功能': '图像生成',
            'Galaxy S26': 'Creative Studio：需网络和 Samsung 账户',
            'iPhone（iOS 27）': 'Image Playground：Private Cloud Compute',
            '说明': '两者都需联网',
          },
          {
            '功能': '照片编辑',
            'Galaxy S26': 'Photo Assist：需网络和 Samsung 账户',
            'iPhone（iOS 27）': 'Clean Up、Extend、Spatial Reframing',
            '说明': 'Samsung 会添加可见 AI 水印',
          },
          {
            '功能': '情境建议',
            'Galaxy S26': 'Now Nudge、Now Brief：需账户',
            'iPhone（iOS 27）': 'Siri AI：屏幕内容理解',
            '说明': 'Samsung 未说明处理位置',
          },
          {
            '功能': '助手任务',
            'Galaxy S26': 'Gemini、Bixby、Perplexity：需网络',
            'iPhone（iOS 27）': 'Siri AI：设备或 Private Cloud Compute',
            '说明': 'Siri AI 为测试版',
          },
          {
            '功能': '写作辅助',
            'Galaxy S26': 'Writing Assist；笔记摘要走云端',
            'iPhone（iOS 27）': 'Writing Tools，跨应用使用',
            '说明': '请查看功能的数据说明',
          },
          {
            '功能': '通话防护',
            'Galaxy S26': '部分国家提供 Scam Detection',
            'iPhone（iOS 27）': 'Call Screening',
            '说明': 'Google 称检测在端侧完成',
          },
          {
            '功能': '仅本地开关',
            'Galaxy S26': '有：设置 > Galaxy AI',
            'iPhone（iOS 27）': '没有统一开关',
            '说明': '仅作用于 Galaxy AI',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: '隐私：Knox Vault 与 Private Cloud Compute',
        content: [
          '**Samsung：** Knox Vault 是带独立处理器和存储的隔离硬件区域，用于保护 PIN、生物特征和密钥等。它保护手机上的机密信息，但不决定 AI 请求在哪里处理，后者由“仅在设备上处理数据”开关控制。',
          '**Apple：** 手机处理不了的较大请求由 Private Cloud Compute 承担。Apple 表示回复返回后不保留任何用户数据，并承诺发布生产环境的软件镜像和部分关键安全源代码供研究者检查。这些是 Apple 的说法，PromptQuorum 未做验证。',
          '**企业与数据合规：** 任何一种设计本身都不能让使用自动合规。请检查每项功能的数据条款、公司设备政策，以及是否涉及他人个人信息；中国企业还应考虑《数据安全法》。本文不构成法律建议。',
          '**备份：** 两家都提供可选的端到端加密，即 Samsung Cloud 的 Enhanced Data Protection 和 iCloud 的 Advanced Data Protection。需要手动开启，且因设备和国家而有限制。',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: '云端 AI：哪些数据会离开手机',
        content: [
          '**Samsung：** 官方脚注称 Photo Assist 和 Creative Studio 需要网络和 Samsung 账户；Circle to Search 和 Gemini 需要 Google 账户和网络；Perplexity 需要自己的账户。Samsung 称 Galaxy AI 基础功能免费，增强功能或第三方功能可能收费。',
          '**开关：** 启用“仅在设备上处理数据”后，Galaxy AI 的云端处理会关闭，因此部分工具将无法使用。它不能代替 Gemini 等 Google 服务自身的隐私设置。',
          '**Apple：** 端侧模型处理力所能及的任务，Private Cloud Compute 中的服务器模型负责图像生成和更复杂的请求；Apple 称最大的模型运行在 Google Cloud 的 NVIDIA GPU 上，并适用同样的保护承诺。Siri AI 和 Image Playground 有每日使用上限。',
          '**模型：** 端侧包括 AFM 3 Core（约30亿参数）和 AFM 3 Core Advanced（200亿稀疏模型，每次请求约调用10亿到40亿参数）。',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: '端侧 AI 芯片',
        content: [
          '**这些百分比不能相互比较。** 各厂商都是与自家上一代对比，无法说明两部手机谁更快。我们没有找到能在本地语言模型运行上明确分出胜负的独立测试，PromptQuorum 也未测试过这些手机。',
          '**两者都能运行你自己的模型。** [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) 等应用可在 iPhone 和 Android 上运行 GGUF 模型，MLC Chat 和 Private LLM 也是选择。Ollama 没有官方手机应用。模型大小受内存限制，详见[手机本地 LLM](/zh/local-llms/mobile-local-llms)。',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-zh.svg',
        imageCaption: '在 Galaxy 上，端侧模型支撑翻译等功能；在 iPhone 上，Apple 基础模型支撑 Apple Intelligence。两者都可能使用云端处理。',
        columns: [
          '指标',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            '指标': '机型',
            'Exynos 2600': '多数市场的 S26 和 S26+',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra；美中日的 S26 和 S26+',
            'Apple A20 Pro': 'iPhone 18 Pro、Pro Max、iPhone Duo',
          },
          {
            '指标': '制程',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            '指标': '厂商公布的 AI 数据',
            'Exynos 2600': '生成式 AI 较 Exynos 2500 提升113%',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra 的 NPU 较 S25 Ultra 提升39%',
            'Apple A20 Pro': 'AI 处理能力为 A19 Pro 的两倍',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: '应该怎么选？',
        content: [
          '**选 Galaxy S26 或 Z8：** 如果你想用一个开关阻止 Galaxy AI 的云端处理、自由选择助手，或在 Android 上试验本地模型。',
          '**选 iPhone 15 Pro 或更新机型：** 如果你想不必管理设置就使用 Apple 的隐私设计，并且已在使用苹果生态。在欧盟和中国，请先确认实际能用哪些功能。',
          '**不要只为 AI 换平台。** 功能随每次更新变化。请在具体机型和地区上试用你每天会用的三项功能。',
        ],
        items: [
          'Galaxy AI 仅本地模式：选 Galaxy。',
          '内置统一隐私设计：选 iPhone。',
          '欧盟或中国的 Siri AI：不可用，请比较实际可得功能。',
          '本地 LLM 试验：两者都行，先看内存和应用支持。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Galaxy AI 比 Apple Intelligence 更好吗？',
            a: '取决于你的用法。Galaxy AI 有仅本地开关和多个助手；Apple Intelligence 有系统级助手和 Private Cloud Compute。PromptQuorum 没有将两者并排测试。',
          },
          {
            q: '日常使用中差别大吗？',
            a: '摘要、改写和翻译这些基础任务两者都能胜任。更明显的差别在处理位置、各地区可用性和所用助手。建议用自己的任务在两边试一试。',
          },
          {
            q: '哪款手机的端侧 AI 隐私更好？',
            a: 'Galaxy 通过本地开关给你更直接的控制；Apple 默认应用自家设计，并表示 Private Cloud Compute 不保留用户数据。取决于你想要明确的开关还是自动机制。',
          },
          {
            q: '哪些 AI 功能不联网也能用？',
            a: '据 Samsung 和 Apple 说明，两边的翻译都在设备上运行。Samsung 的图像工具和 Gemini 需要联网。重要功能请在飞行模式下自行验证。',
          },
          {
            q: 'Samsung 会把我的数据发给 Google 吗？',
            a: 'Gemini、Circle to Search 等 Google 功能需要 Google 账户和网络，因此这些请求会到达 Google。Galaxy AI 开关不能代替 Google 的隐私设置。Samsung 并未公布每项功能的处理位置。',
          },
          {
            q: 'Apple 能读取我在 Private Cloud Compute 中的数据吗？可以审计吗？',
            a: 'Apple 称 Private Cloud Compute 不保留数据，且设计上员工无法访问。它向研究者发布软件镜像和部分代码。这让设计可以被检查，但本站没有自行验证。',
          },
          {
            q: '可以关闭 Galaxy AI 的云端处理吗？',
            a: '可以。打开“设置”，进入 Galaxy AI，启用“仅在设备上处理数据”。依赖云端的工具将停止工作。部分系统版本中菜单位置不同。',
          },
          {
            q: '哪些 iPhone 支持 Apple Intelligence？',
            a: 'iPhone 15 Pro 和 Pro Max、iPhone 16 及更新机型、iPhone Air 和 iPhone Duo。部分高级端侧功能需要 iPhone 17 Pro 或 iPhone 18 Pro 等更新机型。',
          },
          {
            q: 'Apple Intelligence 在中国和欧盟能用吗？',
            a: 'Apple 表示，在处理监管要求期间，新功能在中国不可用。欧盟的 iPhone 和 iPad 上没有 Siri AI。Apple Intelligence 本身支持简体中文等多种语言，实际可用情况取决于地区。',
          },
          {
            q: 'iPhone Duo 和 Galaxy Z Flip8、Z Fold8 哪个 AI 功能更好？',
            a: 'iPhone Duo 在 A20 Pro 上运行 Apple Intelligence，Z8 折叠屏运行搭载 One UI 9 的 Galaxy AI。上述平台差异同样适用，Galaxy 机型保留仅本地开关。在欧盟，iPhone Duo 没有 Siri AI。',
          },
          {
            q: '各地区的 Galaxy S26 芯片一样吗？',
            a: '不一样。S26 Ultra 使用 Snapdragon 8 Elite Gen 5 for Galaxy。S26 和 S26+ 在多数市场用 Exynos 2600，在美国、中国和日本用 Snapdragon。',
          },
          {
            q: '能在 iPhone 或 Galaxy 上运行自己的本地 LLM 吗？',
            a: '可以，借助 PocketPal AI 等第三方应用，两者都能运行 GGUF 模型。Ollama 没有官方手机应用。先从小模型开始，并确认手机内存。',
          },
          {
            q: '哪款手机的端侧 AI 更快？',
            a: '我们没有找到能下定论的独立测试。Samsung 和 Apple 公布的是相对自家上一代芯片的提升，彼此无法比较。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Galaxy S26 上的本地 AI](/zh/local-llms/galaxy-s26-local-ai-on-device-2026) -- Galaxy AI 在本地运行什么',
          '[手机本地 LLM](/zh/local-llms/mobile-local-llms) -- 应用与模型大小',
          '[Apple 端侧 AI 与本地 LLM](/zh/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligence 与自有模型',
          '[HBM 内存与端侧 AI](/zh/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- 内存为何重要',
          '[本地 LLM 安全与隐私清单](/zh/local-llms/local-llm-security-privacy-checklist) -- 信任前应检查什么',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Apple：Siri AI 发布、支持设备与地区](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple：Siri AI 新增语言](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research：第三代基础模型](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security：Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple：Live Translation 在设备上运行](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple：iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple：iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom：Galaxy S26 系列及脚注](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[Samsung 支持：Galaxy AI 功能与设置](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor：Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile：Galaxy S26 各地区芯片](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google：Galaxy S26 的 Scam Detection](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-pt.webp',
    title: 'Galaxy vs iPhone IA em Dispositivo: Samsung Galaxy AI vs Apple Intelligence (2026)',
    seoTitle: 'Galaxy S26 vs iPhone 18 Pro: IA no aparelho (2026)',
    intro: 'O Samsung Galaxy AI e o Apple Intelligence fazem as mesmas tarefas de jeitos diferentes. A Samsung mistura recursos no aparelho e na nuvem e oferece uma opção que desliga a nuvem no Galaxy AI. A Apple roda modelos próprios no iPhone e envia pedidos maiores para o Private Cloud Compute. Este comparativo coloca a linha Galaxy S26 e os dobráveis Z8 ao lado dos iPhones atuais com iOS 27, mostrando o que precisa de conexão e o que falta na União Europeia ou na China.',
    metaDescription: 'Galaxy AI vs Apple Intelligence: recursos de IA no aparelho, privacidade, o que vai para a nuvem e qual celular serve para rodar LLMs locais.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Compradores de smartphones avaliando IA no dispositivo, usuários preocupados com privacidade, desenvolvedores considerando a plataforma para inferência de LLM móvel',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    leadAnswerBlock: '**O Galaxy AI tem a opção "Processar dados apenas no dispositivo", que bloqueia o processamento em nuvem dos seus recursos. O Apple Intelligence não tem uma opção única: pedidos maiores vão para o Private Cloud Compute, que segundo a Apple não guarda dados do usuário. Escolha o Galaxy se quiser esse modo local rígido ou vários assistentes. Escolha o iPhone se quiser um modelo de privacidade aplicado por padrão. A Siri AI não está disponível no iPhone na União Europeia nem na China.**',
    quickAnswerTop: {
      pt: {
        question: 'O que é melhor: Galaxy AI ou Apple Intelligence?',
        answer: 'Nenhum vence em tudo. Os Galaxy S26 e Z8 têm uma opção que restringe o Galaxy AI ao aparelho, além de Gemini, Bixby e Perplexity como assistentes. Os iPhone 15 Pro ou mais novos usam os modelos da Apple com apoio do Private Cloud Compute. A PromptQuorum não testou esses aparelhos lado a lado.',
        bullets: [
          'Galaxy AI: híbrido, com opção local em Configurações > Galaxy AI',
          'Apple Intelligence: modelos no aparelho e Private Cloud Compute, sem opção única',
          'Várias ferramentas do Galaxy AI exigem conexão e conta Samsung',
          'A Siri AI é beta e não está disponível no iPhone na União Europeia nem na China',
          'Os dois rodam modelos locais com apps de terceiros como o PocketPal AI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Galaxy AI vs Apple Intelligence: diferenças centrais',
        anchor: '#what-differs',
      },
      {
        label: 'IA no aparelho da Samsung e da Apple: recursos',
        anchor: '#on-device-comparison',
      },
      {
        label: 'Privacidade: Knox e Private Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: 'IA na nuvem: o que sai do celular',
        anchor: '#cloud-architecture',
      },
      {
        label: 'Chips para IA no aparelho',
        anchor: '#performance-chips',
      },
      {
        label: 'Qual escolher?',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Leitura relacionada',
        anchor: '#related-reading',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Controle de privacidade:** o Galaxy AI tem uma opção só no aparelho. O Apple Intelligence decide a cada pedido se usa o Private Cloud Compute.',
          '**Conexão:** a Samsung exige rede e conta para ferramentas como Photo Assist e Creative Studio.',
          '**Hardware:** o Apple Intelligence precisa de pelo menos um iPhone 15 Pro. O modelo local mais avançado da Apple pede hardware recente, como iPhone 17 Pro ou 18 Pro.',
          '**Região:** a Siri AI está indisponível no iPhone e no iPad na União Europeia e não é oferecida na China.',
          '**Modelos próprios:** as duas plataformas rodam pequenos LLMs locais com apps de terceiros.',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'Galaxy AI vs Apple Intelligence: diferenças centrais',
        content: [
          '**A Samsung une recursos próprios a assistentes parceiros.** O Galaxy S26, apresentado em 25 de fevereiro de 2026, traz Now Nudge, Now Brief, Photo Assist e Creative Studio, além de Bixby, Gemini e Perplexity. Os Galaxy Z Fold8 Ultra, Z Fold8 e Z Flip8 vieram em 22 de julho de 2026.',
          '**A Apple integra o assistente ao sistema.** O iOS 27 trouxe a Siri AI, uma beta com app próprio, leitura da tela e ações dentro dos apps, além de Writing Tools, Visual Intelligence e novas ferramentas de fotos. A Apple diz que criou os modelos em colaboração com o Google.',
          '**No dia a dia a diferença é menor do que a propaganda sugere.** Os dois resumem, reescrevem, traduzem e editam fotos. Muda onde o pedido é processado, quais recursos chegam ao seu país e se você quer escolher o assistente.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Galaxy AI oferece uma opção e vários assistentes; o Apple Intelligence oferece um assistente integrado e um só modelo de privacidade.',
          },
          {
            type: 'plain-terms',
            text: 'No Galaxy você pode obrigar o Galaxy AI a ficar no aparelho. No iPhone, a Apple decide quando um pedido precisa dos servidores dela.',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'IA no aparelho da Samsung e da Apple: recursos',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-pt.svg',
        imageCaption: 'Onde cinco tarefas de IA rodam em um Galaxy S26 e um iPhone 18 Pro, segundo informações publicadas pela Samsung e pela Apple.',
        columns: [
          'Recurso',
          'Galaxy S26',
          'iPhone (iOS 27)',
          'Observação',
        ],
        rows: [
          {
            Recurso: 'Tradução ao vivo',
            'Galaxy S26': 'No aparelho',
            'iPhone (iOS 27)': 'Live Translation, no aparelho',
            'Observação': 'Os idiomas variam',
          },
          {
            Recurso: 'Geração de imagens',
            'Galaxy S26': 'Creative Studio: rede e conta Samsung',
            'iPhone (iOS 27)': 'Image Playground: Private Cloud Compute',
            'Observação': 'Os dois precisam de conexão',
          },
          {
            Recurso: 'Edição de fotos',
            'Galaxy S26': 'Photo Assist: rede e conta Samsung',
            'iPhone (iOS 27)': 'Clean Up, Extend, Spatial Reframing',
            'Observação': 'A Samsung põe marca d\'água de IA',
          },
          {
            Recurso: 'Sugestões de contexto',
            'Galaxy S26': 'Now Nudge, Now Brief: exige conta',
            'iPhone (iOS 27)': 'Siri AI: leitura da tela',
            'Observação': 'A Samsung não informa onde rodam',
          },
          {
            Recurso: 'Tarefas de assistente',
            'Galaxy S26': 'Gemini, Bixby, Perplexity: rede',
            'iPhone (iOS 27)': 'Siri AI: aparelho ou Private Cloud Compute',
            'Observação': 'Siri AI é beta',
          },
          {
            Recurso: 'Ajuda na escrita',
            'Galaxy S26': 'Writing Assist; resumos de notas na nuvem',
            'iPhone (iOS 27)': 'Writing Tools, nos apps',
            'Observação': 'Veja o aviso de cada recurso',
          },
          {
            Recurso: 'Proteção de chamadas',
            'Galaxy S26': 'Scam Detection em alguns países',
            'iPhone (iOS 27)': 'Call Screening',
            'Observação': 'Segundo o Google, a detecção é local',
          },
          {
            Recurso: 'Opção só no aparelho',
            'Galaxy S26': 'Sim: Configurações > Galaxy AI',
            'iPhone (iOS 27)': 'Não há opção única',
            'Observação': 'Vale apenas para o Galaxy AI',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: 'Privacidade: Knox Vault e Private Cloud Compute',
        content: [
          '**Samsung:** o Knox Vault é uma área de hardware isolada, com processador e memória próprios, que protege itens como PIN, dados biométricos e chaves. Ele guarda segredos no aparelho, mas não decide onde um pedido de IA é processado. Quem faz isso é a opção "Processar dados apenas no dispositivo".',
          '**Apple:** o Private Cloud Compute atende pedidos grandes demais para o celular. A Apple afirma que não guarda dados do usuário depois da resposta e se compromete a publicar imagens do software em produção e parte do código-fonte crítico para pesquisadores examinarem. São afirmações da Apple; a PromptQuorum não as verificou.',
          '**Empresas e LGPD:** nenhum dos modelos torna um uso adequado por si só. Verifique os termos de cada recurso, a política de aparelhos da empresa e se há dados de terceiros. Isto não é aconselhamento jurídico; a ANPD publica orientações sobre proteção de dados.',
          '**Backups:** os dois oferecem criptografia de ponta a ponta opcional, Enhanced Data Protection no Samsung Cloud e Advanced Data Protection no iCloud. É preciso ativar, com limites por aparelho e país.',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: 'IA na nuvem: o que sai do celular',
        content: [
          '**Samsung:** as notas de rodapé dizem que Photo Assist e Creative Studio exigem conexão e conta Samsung. Circle to Search e Gemini pedem conta Google e rede, e o Perplexity uma conta própria. A Samsung afirma que os recursos básicos do Galaxy AI são gratuitos e que os avançados ou de terceiros podem ser cobrados.',
          '**A opção:** ativar "Processar dados apenas no dispositivo" desliga a nuvem nos recursos do Galaxy AI, e algumas ferramentas param de funcionar. Ela não substitui os ajustes de privacidade de serviços do Google como o Gemini.',
          '**Apple:** os modelos locais fazem o que conseguem. Modelos de servidor no Private Cloud Compute cuidam da geração de imagens e de pedidos complexos; segundo a Apple, o maior roda em GPUs NVIDIA no Google Cloud com as mesmas garantias anunciadas. Siri AI e Image Playground têm limites diários.',
          '**Modelos:** no aparelho há o AFM 3 Core (cerca de 3 bilhões de parâmetros) e o AFM 3 Core Advanced (20 bilhões, esparso, com cerca de 1 a 4 bilhões ativos por pedido).',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: 'Chips para IA no aparelho',
        content: [
          '**Não compare esses percentuais entre si.** Cada fabricante compara com o próprio chip anterior, então eles não dizem qual celular é mais rápido. Não encontramos resultado independente com um vencedor claro para modelos de linguagem locais, e a PromptQuorum não testou esses aparelhos.',
          '**Seus próprios modelos rodam nos dois.** Apps como o [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) executam modelos GGUF no iPhone e no Android, e MLC Chat e Private LLM são outras opções. O Ollama não tem app oficial para celular. A memória limita o tamanho do modelo: veja [LLMs locais no celular](/pt/local-llms/mobile-local-llms).',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-pt.svg',
        imageCaption: 'No Galaxy, modelos locais alimentam recursos como a tradução; no iPhone, os modelos da Apple alimentam o Apple Intelligence. Os dois podem recorrer à nuvem.',
        columns: [
          'Item',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            Item: 'Celulares',
            'Exynos 2600': 'S26 e S26+ na maioria dos mercados',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra; S26 e S26+ nos EUA, China, Japão',
            'Apple A20 Pro': 'iPhone 18 Pro, Pro Max, iPhone Duo',
          },
          {
            Item: 'Processo',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            Item: 'Número de IA do fabricante',
            'Exynos 2600': 'IA generativa +113% vs Exynos 2500',
            'Snapdragon 8 Elite Gen 5': 'NPU do S26 Ultra +39% vs S25 Ultra',
            'Apple A20 Pro': 'O dobro do processamento de IA do A19 Pro',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: 'Qual escolher?',
        content: [
          '**Escolha um Galaxy S26 ou Z8** se quiser bloquear a nuvem do Galaxy AI com uma opção, escolher entre assistentes ou experimentar modelos locais no Android.',
          '**Escolha um iPhone 15 Pro ou mais novo** se quiser o modelo de privacidade da Apple sem gerenciar ajustes e já usa o ecossistema dela. Na União Europeia e na China, confira antes quais recursos você teria.',
          '**Não troque de plataforma só pela IA.** Os recursos mudam a cada atualização. Teste os três que você usaria todo dia, no modelo e no país exatos.',
        ],
        items: [
          'Modo só no aparelho para o Galaxy AI: Galaxy.',
          'Um modelo de privacidade integrado: iPhone.',
          'Siri AI na União Europeia ou na China: indisponível, compare o que você recebe.',
          'Testes com LLMs locais: os dois servem; veja antes a RAM e os apps.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Galaxy AI é melhor que o Apple Intelligence?',
            a: 'Depende do seu uso. O Galaxy AI traz uma opção local e vários assistentes; o Apple Intelligence, um assistente integrado ao sistema e o Private Cloud Compute. A PromptQuorum não os testou lado a lado.',
          },
          {
            q: 'A diferença é grande no dia a dia?',
            a: 'Para resumir, reescrever e traduzir, os dois cobrem o básico. As maiores diferenças estão no local de processamento, na disponibilidade por país e no assistente. Teste suas tarefas nos dois.',
          },
          {
            q: 'Qual celular tem melhor privacidade na IA do aparelho?',
            a: 'O Galaxy dá mais controle direto com a opção local. A Apple aplica o modelo por padrão e afirma que o Private Cloud Compute não guarda dados do usuário. Depende de você preferir um botão firme ou um sistema automático.',
          },
          {
            q: 'Quais recursos de IA funcionam sem internet?',
            a: 'Segundo Samsung e Apple, a tradução roda no aparelho nos dois. As ferramentas de imagem da Samsung e o Gemini precisam de conexão. Teste em modo avião o que for importante.',
          },
          {
            q: 'A Samsung envia meus dados ao Google?',
            a: 'Recursos do Google como Gemini e Circle to Search pedem conta Google e conexão, então esses pedidos chegam ao Google. A opção do Galaxy AI não substitui a privacidade do Google. A Samsung não publica onde cada recurso é processado.',
          },
          {
            q: 'A Apple pode ler meus dados no Private Cloud Compute, e dá para auditar?',
            a: 'A Apple afirma que o Private Cloud Compute não guarda dados e foi projetado para que funcionários não tenham acesso. Ela publica imagens do software e parte do código para pesquisadores. Isso permite examinar o projeto, o que não fizemos por conta própria.',
          },
          {
            q: 'Posso desligar a nuvem no Galaxy AI?',
            a: 'Sim. Abra Configurações, toque em Galaxy AI e ative "Processar dados apenas no dispositivo". As ferramentas que dependem da nuvem param de funcionar. Em algumas versões o menu fica em outro lugar.',
          },
          {
            q: 'Quais iPhones têm Apple Intelligence?',
            a: 'iPhone 15 Pro e 15 Pro Max, iPhone 16 e posteriores, iPhone Air e iPhone Duo. Alguns recursos locais avançados exigem modelos mais novos, como iPhone 17 Pro ou 18 Pro.',
          },
          {
            q: 'O Apple Intelligence está disponível no Brasil, na Europa e na China?',
            a: 'O Apple Intelligence suporta português, e a Siri AI em português chegou em outubro de 2026. Siri AI não está disponível no iPhone e no iPad na União Europeia. Na China, a Apple informa que as novidades não são oferecidas enquanto trata de exigências regulatórias.',
          },
          {
            q: 'iPhone Duo ou Galaxy Z Flip8 e Z Fold8: qual tem IA melhor?',
            a: 'O iPhone Duo usa Apple Intelligence no A20 Pro; os dobráveis Z8 usam Galaxy AI com One UI 9. Valem as diferenças de plataforma, então os Galaxy mantêm a opção local. Na União Europeia, o iPhone Duo não tem Siri AI.',
          },
          {
            q: 'O chip do Galaxy S26 é o mesmo em todo lugar?',
            a: 'Não. O S26 Ultra usa o Snapdragon 8 Elite Gen 5 for Galaxy. S26 e S26+ usam o Exynos 2600 na maioria dos mercados e o Snapdragon nos EUA, na China e no Japão.',
          },
          {
            q: 'Posso rodar meu próprio LLM local em um iPhone ou Galaxy?',
            a: 'Sim, com apps de terceiros como o PocketPal AI, que roda modelos GGUF nos dois. O Ollama não tem app oficial para celular. Comece com um modelo pequeno e confira a memória do aparelho.',
          },
          {
            q: 'Qual celular é mais rápido em IA local?',
            a: 'Não encontramos teste independente que decida. Samsung e Apple publicam ganhos sobre os próprios chips anteriores, que não são comparáveis entre si.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[IA local no Galaxy S26](/pt/local-llms/galaxy-s26-local-ai-on-device-2026) -- o que o Galaxy AI roda no aparelho',
          '[LLMs locais no celular](/pt/local-llms/mobile-local-llms) -- apps e tamanhos de modelos',
          '[IA da Apple no aparelho vs LLMs locais](/pt/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligence e seus modelos',
          '[Memória HBM e IA no aparelho](/pt/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- por que a memória importa',
          '[Checklist de segurança e privacidade de LLMs locais](/pt/local-llms/local-llm-security-privacy-checklist) -- o que conferir antes de confiar',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Apple: lançamento da Siri AI, aparelhos e regiões](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple: mais idiomas para a Siri AI](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research: modelos fundacionais de terceira geração](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security: Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple: Live Translation no aparelho](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple: iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple: iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom: linha Galaxy S26 e notas](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[Suporte Samsung: recursos e ajustes do Galaxy AI](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor: Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile: chips do Galaxy S26 por região](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google: Scam Detection no Galaxy S26](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-ar.webp',
    title: 'Galaxy مقابل iPhone على الجهاز AI: Samsung Galaxy AI مقابل Apple Intelligence (2026)',
    seoTitle: 'Galaxy S26 مقابل iPhone 18 Pro: الذكاء على الجهاز 2026',
    intro: 'يؤدي Samsung Galaxy AI وApple Intelligence مهام متقاربة بطرق مختلفة. تجمع Samsung بين المعالجة على الجهاز والسحابة، وتوفر خيارًا يوقف المعالجة السحابية في Galaxy AI. وتشغّل Apple نماذجها على iPhone وترسل الطلبات الأكبر إلى Private Cloud Compute. تقارن هذه المقالة سلسلة Galaxy S26 وهواتف Z8 القابلة للطي بأحدث أجهزة iPhone بنظام iOS 27، وتوضح ما يحتاج إلى اتصال وما لا يتوفر في الاتحاد الأوروبي أو الصين.',
    metaDescription: 'مقارنة Galaxy S26 وiPhone 18 Pro: ما يعمل على الجهاز، وما يذهب إلى السحابة، والخصوصية، وتشغيل نماذج LLM المحلية على الهاتف.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'مشترو الهواتف الذكية الذين يقيّمون الذكاء الاصطناعي على الجهاز، والمستخدمون المهتمون بالخصوصية، والمطورون الذين يفكرون في المنصة لاستدلال LLM على الهاتف',
    primaryTerm: 'Galaxy AI مقابل Apple Intelligence',
    leadAnswerBlock: '**يوفر Galaxy AI خيار "معالجة البيانات على الجهاز فقط" الذي يمنع المعالجة السحابية لميزاته. أما Apple Intelligence فلا يملك مفتاحًا واحدًا، إذ تنتقل الطلبات الأكبر إلى Private Cloud Compute الذي تقول Apple إنه لا يحتفظ ببيانات المستخدم. اختر Galaxy إن أردت وضعًا محليًا صارمًا أو أكثر من مساعد، واختر iPhone إن أردت تصميم خصوصية يعمل افتراضيًا. ولا يتوفر Siri AI على iPhone في الاتحاد الأوروبي ولا في الصين.**',
    quickAnswerTop: {
      ar: {
        question: 'أيهما أفضل: Galaxy AI أم Apple Intelligence؟',
        answer: 'لا يتفوق أي منهما في كل شيء. توفر هواتف Galaxy S26 وZ8 خيارًا يقصر Galaxy AI على الجهاز، إضافة إلى Gemini وBixby وPerplexity. وتستخدم أجهزة iPhone 15 Pro والأحدث نماذج Apple مدعومة بـ Private Cloud Compute. لم تختبر PromptQuorum هذه الهواتف جنبًا إلى جنب.',
        bullets: [
          'Galaxy AI: هجين، مع خيار محلي فقط في الإعدادات > Galaxy AI',
          'Apple Intelligence: نماذج على الجهاز مع Private Cloud Compute دون مفتاح موحد',
          'بعض أدوات Galaxy AI تحتاج إلى شبكة وحساب Samsung',
          'Siri AI نسخة تجريبية ولا يتوفر على iPhone في الاتحاد الأوروبي ولا في الصين',
          'يمكن تشغيل نماذج محلية على الجهازين عبر تطبيقات خارجية مثل PocketPal AI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'الفروق الأساسية بين Galaxy AI وApple Intelligence',
        anchor: '#what-differs',
      },
      {
        label: 'ميزات الذكاء الاصطناعي على الجهاز لدى Samsung وApple',
        anchor: '#on-device-comparison',
      },
      {
        label: 'الخصوصية: Knox وPrivate Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: 'الذكاء الاصطناعي السحابي: ما يغادر الهاتف',
        anchor: '#cloud-architecture',
      },
      {
        label: 'شرائح الذكاء الاصطناعي على الجهاز',
        anchor: '#performance-chips',
      },
      {
        label: 'أيهما تختار؟',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**التحكم في الخصوصية:** لدى Galaxy AI خيار للعمل على الجهاز فقط، بينما يقرر Apple Intelligence لكل طلب استخدام Private Cloud Compute.',
          '**الاتصال:** تذكر Samsung أن أدوات مثل Photo Assist وCreative Studio تحتاج إلى شبكة وحساب.',
          '**العتاد:** يحتاج Apple Intelligence إلى iPhone 15 Pro على الأقل، ويتطلب أحدث نموذج على الجهاز أجهزة حديثة مثل iPhone 17 Pro أو iPhone 18 Pro.',
          '**المنطقة:** لا يتوفر Siri AI حاليًا على iPhone وiPad في الاتحاد الأوروبي، ولا في الصين.',
          '**نماذجك الخاصة:** يمكن للمنصتين تشغيل نماذج LLM محلية صغيرة عبر تطبيقات خارجية.',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'الفروق الأساسية بين Galaxy AI وApple Intelligence',
        content: [
          '**تجمع Samsung بين ميزاتها ومساعدين من شركائها.** يقدم Galaxy S26، الذي أُعلن في 25 فبراير 2026، ميزات Now Nudge وNow Brief وPhoto Assist وCreative Studio إضافة إلى Bixby وGemini وPerplexity. ثم جاءت هواتف Galaxy Z Fold8 Ultra وZ Fold8 وZ Flip8 في 22 يوليو 2026.',
          '**وتدمج Apple المساعد في النظام.** جاء iOS 27 بنسخة تجريبية من Siri AI بتطبيق مستقل وفهم لما يظهر على الشاشة وتنفيذ إجراءات داخل التطبيقات، مع Writing Tools وVisual Intelligence وأدوات صور جديدة. وتقول Apple إنها طورت نماذجها بالتعاون مع Google.',
          '**الفرق في الاستخدام اليومي أصغر مما توحي به الإعلانات.** كلاهما يلخص ويعيد الصياغة ويترجم ويحرر الصور. الاختلاف العملي في مكان المعالجة، والميزات المتاحة في بلدك، وإمكانية اختيار المساعد.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يمنحك Galaxy AI مفتاحًا وعدة مساعدين، ويمنحك Apple Intelligence مساعدًا مدمجًا وتصميم خصوصية واحدًا.',
          },
          {
            type: 'plain-terms',
            text: 'في Galaxy يمكنك إبقاء Galaxy AI داخل الهاتف، وفي iPhone يقرر نظام Apple متى يحتاج الطلب إلى خوادمها.',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'ميزات الذكاء الاصطناعي على الجهاز لدى Samsung وApple',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-ar.svg',
        imageCaption: 'أين تُنفَّذ خمس مهام ذكاء اصطناعي على Galaxy S26 وiPhone 18 Pro وفق ما نشرته Samsung وApple.',
        columns: [
          'الميزة',
          'Galaxy S26',
          'iPhone (iOS 27)',
          'ملاحظة',
        ],
        rows: [
          {
            'الميزة': 'الترجمة الفورية',
            'Galaxy S26': 'على الجهاز',
            'iPhone (iOS 27)': 'Live Translation على الجهاز',
            'ملاحظة': 'تختلف اللغات المدعومة',
          },
          {
            'الميزة': 'توليد الصور',
            'Galaxy S26': 'Creative Studio: شبكة وحساب Samsung',
            'iPhone (iOS 27)': 'Image Playground: Private Cloud Compute',
            'ملاحظة': 'كلاهما يحتاج إلى اتصال',
          },
          {
            'الميزة': 'تحرير الصور',
            'Galaxy S26': 'Photo Assist: شبكة وحساب Samsung',
            'iPhone (iOS 27)': 'Clean Up وExtend وSpatial Reframing',
            'ملاحظة': 'تضيف Samsung علامة مائية ظاهرة',
          },
          {
            'الميزة': 'اقتراحات السياق',
            'Galaxy S26': 'Now Nudge وNow Brief: يلزم حساب',
            'iPhone (iOS 27)': 'Siri AI: فهم محتوى الشاشة',
            'ملاحظة': 'لا تذكر Samsung مكان المعالجة',
          },
          {
            'الميزة': 'مهام المساعد',
            'Galaxy S26': 'Gemini وBixby وPerplexity: شبكة',
            'iPhone (iOS 27)': 'Siri AI: الجهاز أو Private Cloud Compute',
            'ملاحظة': 'Siri AI نسخة تجريبية',
          },
          {
            'الميزة': 'مساعدة الكتابة',
            'Galaxy S26': 'Writing Assist وتلخيص الملاحظات سحابي',
            'iPhone (iOS 27)': 'Writing Tools عبر التطبيقات',
            'ملاحظة': 'راجع إشعار البيانات لكل ميزة',
          },
          {
            'الميزة': 'حماية المكالمات',
            'Galaxy S26': 'Scam Detection في دول محددة',
            'iPhone (iOS 27)': 'Call Screening',
            'ملاحظة': 'تقول Google إن الكشف محلي',
          },
          {
            'الميزة': 'خيار الجهاز فقط',
            'Galaxy S26': 'نعم: الإعدادات > Galaxy AI',
            'iPhone (iOS 27)': 'لا يوجد مفتاح موحد',
            'ملاحظة': 'يشمل Galaxy AI فقط',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: 'الخصوصية: Knox Vault وPrivate Cloud Compute',
        content: [
          '**Samsung:** Knox Vault منطقة عتادية معزولة لها معالج وذاكرة خاصان، تحمي رمز PIN والبيانات الحيوية ومفاتيح التشفير. وهي تحمي الأسرار داخل الهاتف لكنها لا تحدد مكان معالجة طلب الذكاء الاصطناعي، فهذه وظيفة خيار "معالجة البيانات على الجهاز فقط".',
          '**Apple:** يتولى Private Cloud Compute الطلبات التي تفوق قدرة الهاتف. تقول Apple إنها لا تحتفظ ببيانات المستخدم بعد إعادة الرد، وتتعهد بنشر صور برمجيات الإنتاج وجزء من الشيفرة الأمنية الحساسة ليفحصها الباحثون. هذه أقوال Apple ولم تتحقق PromptQuorum منها.',
          '**الاستخدام المهني وحماية البيانات:** لا يجعل أي تصميم استخدامك ممتثلًا تلقائيًا. راجع شروط البيانات لكل ميزة وسياسة أجهزة جهتك ووجود بيانات تخص آخرين، مع مراعاة أنظمة مثل نظام حماية البيانات الشخصية السعودي. هذا ليس استشارة قانونية.',
          '**النسخ الاحتياطي:** يوفر الطرفان تشفيرًا اختياريًا من الطرف إلى الطرف: Enhanced Data Protection في Samsung Cloud وAdvanced Data Protection في iCloud. يجب تفعيله، وله قيود بحسب الجهاز والبلد.',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: 'الذكاء الاصطناعي السحابي: ما يغادر الهاتف',
        content: [
          '**Samsung:** تذكر حواشيها أن Photo Assist وCreative Studio يحتاجان إلى شبكة وحساب Samsung. ويتطلب Circle to Search وGemini حساب Google واتصالًا، ويحتاج Perplexity إلى حسابه الخاص. وتقول Samsung إن الميزات الأساسية مجانية وقد تُفرض رسوم على الميزات المتقدمة أو الخارجية.',
          '**المفتاح:** تفعيل "معالجة البيانات على الجهاز فقط" يوقف المعالجة السحابية لميزات Galaxy AI، فتتعطل بعض الأدوات. ولا يغني عن إعدادات الخصوصية في خدمات Google مثل Gemini.',
          '**Apple:** تعالج النماذج المحلية ما تستطيع، وتتولى نماذج الخوادم في Private Cloud Compute توليد الصور والطلبات المعقدة، وتقول Apple إن أكبرها يعمل على معالجات NVIDIA في Google Cloud بالضمانات المعلنة نفسها. ولـ Siri AI وImage Playground حدود استخدام يومية.',
          '**النماذج:** على الجهاز AFM 3 Core (نحو 3 مليارات معامل) وAFM 3 Core Advanced (20 مليارًا بنمط متناثر، ويستخدم نحو مليار إلى 4 مليارات لكل طلب).',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: 'شرائح الذكاء الاصطناعي على الجهاز',
        content: [
          '**لا تقارن هذه النسب ببعضها.** كل شركة تقيس مقارنة بشريحتها السابقة، فلا تدل على أي الهاتفين أسرع. لم نجد نتيجة مستقلة تحدد فائزًا واضحًا في تشغيل النماذج اللغوية المحلية، ولم تختبر PromptQuorum هذه الهواتف.',
          '**تشغيل نماذجك ممكن على الجهازين.** تشغّل تطبيقات مثل [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) نماذج GGUF على iPhone وAndroid، ومن الخيارات أيضًا MLC Chat وPrivate LLM. وليس لـ Ollama تطبيق رسمي للهواتف. وتحدد الذاكرة حجم النموذج: انظر [النماذج المحلية على الهاتف](/ar/local-llms/mobile-local-llms).',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-ar.svg',
        imageCaption: 'في Galaxy تغذي النماذج المحلية ميزات مثل الترجمة، وفي iPhone تغذي نماذج Apple الأساسية Apple Intelligence. ويمكن للاثنين استخدام السحابة.',
        columns: [
          'المعيار',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            'المعيار': 'الهواتف',
            'Exynos 2600': 'S26 وS26+ في معظم الأسواق',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra، وS26 وS26+ بأمريكا والصين واليابان',
            'Apple A20 Pro': 'iPhone 18 Pro وPro Max وiPhone Duo',
          },
          {
            'المعيار': 'دقة التصنيع',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            'المعيار': 'رقم الشركة للذكاء الاصطناعي',
            'Exynos 2600': 'الذكاء التوليدي +113% عن Exynos 2500',
            'Snapdragon 8 Elite Gen 5': 'NPU في S26 Ultra +39% عن S25 Ultra',
            'Apple A20 Pro': 'ضعف معالجة الذكاء في A19 Pro',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: 'أيهما تختار؟',
        content: [
          '**اختر Galaxy S26 أو Z8** إن أردت منع المعالجة السحابية في Galaxy AI بمفتاح واحد، أو الاختيار بين المساعدين، أو تجربة النماذج المحلية على Android.',
          '**اختر iPhone 15 Pro أو أحدث** إن أردت تصميم Apple دون إدارة إعدادات وكنت ضمن منظومتها أصلًا. وفي الاتحاد الأوروبي والصين تحقق أولًا من الميزات المتاحة فعلًا.',
          '**لا تغيّر المنصة من أجل الذكاء الاصطناعي وحده.** تتغير الميزات مع كل تحديث. جرّب الميزات الثلاث التي ستستخدمها يوميًا على الطراز والمنطقة نفسيهما.',
        ],
        items: [
          'وضع الجهاز فقط لـ Galaxy AI: اختر Galaxy.',
          'تصميم خصوصية مدمج: اختر iPhone.',
          'Siri AI في الاتحاد الأوروبي أو الصين: غير متوفر، فقارن المتاح فعلًا.',
          'تجارب النماذج المحلية: كلاهما مناسب، وتحقق أولًا من الذاكرة ودعم التطبيقات.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Galaxy AI أفضل من Apple Intelligence؟',
            a: 'يعتمد على استخدامك. يتميز Galaxy AI بخيار محلي وعدة مساعدين، ويتميز Apple Intelligence بمساعد على مستوى النظام وPrivate Cloud Compute. لم تختبرهما PromptQuorum جنبًا إلى جنب.',
          },
          {
            q: 'هل الفرق كبير في الاستخدام اليومي؟',
            a: 'في التلخيص وإعادة الصياغة والترجمة يغطي كلاهما الأساسيات. والفروق الأوضح في مكان المعالجة والتوفر بحسب البلد ونوع المساعد. جرّب مهامك على الاثنين.',
          },
          {
            q: 'أي هاتف أفضل في خصوصية الذكاء الاصطناعي على الجهاز؟',
            a: 'يمنحك Galaxy تحكمًا مباشرًا أكبر عبر الخيار المحلي. وتطبق Apple تصميمها افتراضيًا وتقول إن Private Cloud Compute لا يحتفظ ببيانات المستخدم. القرار بين مفتاح صريح ونظام تلقائي.',
          },
          {
            q: 'ما ميزات الذكاء الاصطناعي التي تعمل دون إنترنت؟',
            a: 'بحسب Samsung وApple تعمل الترجمة على الجهاز لدى الطرفين. أما أدوات الصور من Samsung وGemini فتحتاج إلى اتصال. اختبر ما يهمك في وضع الطيران.',
          },
          {
            q: 'هل ترسل Samsung بياناتي إلى Google؟',
            a: 'تتطلب ميزات Google مثل Gemini وCircle to Search حساب Google واتصالًا، فتصل هذه الطلبات إلى Google. ولا يغني مفتاح Galaxy AI عن إعدادات خصوصية Google. ولا تنشر Samsung مكان معالجة كل ميزة.',
          },
          {
            q: 'هل تستطيع Apple قراءة بياناتي في Private Cloud Compute، وهل يمكن تدقيقه؟',
            a: 'تقول Apple إن Private Cloud Compute لا يحتفظ بالبيانات وصُمم بحيث لا يصل إليها موظفوها، وتنشر صور البرمجيات وجزءًا من الشيفرة للباحثين. يتيح ذلك فحص التصميم، ولم نتحقق منه بأنفسنا.',
          },
          {
            q: 'هل يمكنني إيقاف المعالجة السحابية في Galaxy AI؟',
            a: 'نعم. افتح الإعدادات ثم Galaxy AI وفعّل "معالجة البيانات على الجهاز فقط". تتوقف الأدوات المعتمدة على السحابة. وقد يختلف مكان القائمة بين إصدارات البرنامج.',
          },
          {
            q: 'أي أجهزة iPhone تدعم Apple Intelligence؟',
            a: 'iPhone 15 Pro و15 Pro Max، وiPhone 16 والأحدث، وiPhone Air وiPhone Duo. وتتطلب بعض الميزات المتقدمة على الجهاز طرازات أحدث مثل iPhone 17 Pro أو iPhone 18 Pro.',
          },
          {
            q: 'هل يتوفر Apple Intelligence في الاتحاد الأوروبي والصين، وهل يدعم العربية؟',
            a: 'لا ترد العربية ضمن قائمة اللغات التي نشرتها Apple في سبتمبر 2026. ولا يتوفر Siri AI على iPhone وiPad في الاتحاد الأوروبي، وتقول Apple إن الميزات الجديدة غير متاحة في الصين أثناء معالجة المتطلبات التنظيمية.',
          },
          {
            q: 'iPhone Duo أم Galaxy Z Flip8 وZ Fold8: أيها أفضل في الذكاء الاصطناعي؟',
            a: 'يشغّل iPhone Duo ميزات Apple Intelligence على A20 Pro، وتشغّل هواتف Z8 ميزات Galaxy AI مع One UI 9. تنطبق فروق المنصتين السابقة، فتحتفظ هواتف Galaxy بالخيار المحلي. وفي الاتحاد الأوروبي لا يحصل iPhone Duo على Siri AI.',
          },
          {
            q: 'هل شريحة Galaxy S26 واحدة في كل الدول؟',
            a: 'لا. يستخدم S26 Ultra شريحة Snapdragon 8 Elite Gen 5 for Galaxy، ويستخدم S26 وS26+ شريحة Exynos 2600 في معظم الأسواق وSnapdragon في الولايات المتحدة والصين واليابان.',
          },
          {
            q: 'هل يمكنني تشغيل نموذج LLM محلي خاص بي على iPhone أو Galaxy؟',
            a: 'نعم، عبر تطبيقات خارجية مثل PocketPal AI التي تشغّل نماذج GGUF على الاثنين. وليس لـ Ollama تطبيق رسمي للهواتف. ابدأ بنموذج صغير وتحقق من ذاكرة الهاتف.',
          },
          {
            q: 'أي هاتف أسرع في الذكاء الاصطناعي على الجهاز؟',
            a: 'لم نجد اختبارًا مستقلًا يحسم ذلك. تنشر Samsung وApple تحسينات مقارنة بشرائحهما السابقة، ولا يمكن مقارنتها ببعضها.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[الذكاء الاصطناعي المحلي على Galaxy S26](/ar/local-llms/galaxy-s26-local-ai-on-device-2026) -- ما يشغّله Galaxy AI محليًا',
          '[النماذج المحلية على الهاتف](/ar/local-llms/mobile-local-llms) -- التطبيقات وأحجام النماذج',
          '[ذكاء Apple على الجهاز مقابل النماذج المحلية](/ar/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligence ونماذجك',
          '[ذاكرة HBM والذكاء على الجهاز](/ar/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- لماذا تهم الذاكرة',
          '[قائمة فحص أمان وخصوصية النماذج المحلية](/ar/local-llms/local-llm-security-privacy-checklist) -- ما تتحقق منه قبل الثقة',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Apple: إطلاق Siri AI والأجهزة والمناطق](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple: لغات جديدة لـ Siri AI](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research: الجيل الثالث من النماذج الأساسية](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security: Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple: ترجمة Live Translation على الجهاز](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple: iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple: iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom: سلسلة Galaxy S26 وحواشيها](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[دعم Samsung: ميزات Galaxy AI وإعداداتها](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor: Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile: شرائح Galaxy S26 بحسب المنطقة](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google: ميزة Scam Detection في Galaxy S26](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-de.webp',
    title: 'Galaxy vs iPhone On-Device AI: Samsung Galaxy AI vs Apple Intelligence (2026)',
    seoTitle: 'Galaxy S26 vs iPhone 18 Pro: On-Device-KI Vergleich (2026)',
    intro: 'Samsung Galaxy AI und Apple Intelligence erledigen ähnliche Aufgaben auf unterschiedliche Weise. Samsung mischt Funktionen auf dem Gerät und in der Cloud und bietet einen Schalter, der die Cloud-Verarbeitung für Galaxy AI stoppt. Apple nutzt eigene Modelle auf dem iPhone und schickt größere Anfragen an Private Cloud Compute. Dieser Vergleich stellt die Galaxy-S26-Reihe und die Foldables der Z8-Generation aktuellen iPhones mit iOS 27 gegenüber und zeigt, was eine Verbindung braucht und was in der EU oder in China fehlt.',
    metaDescription: 'Galaxy AI vs Apple Intelligence: KI-Funktionen auf dem Gerät, Datenschutz, was in die Cloud geht und welches Smartphone sich für lokale LLMs eignet.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Smartphone-Käufer, die On-Device-KI bewerten, datenschutzbewusste Nutzer, Entwickler, die die Plattform für mobile LLM-Inferenz in Betracht ziehen',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    leadAnswerBlock: '**Galaxy AI bietet den Schalter „Daten nur auf dem Gerät verarbeiten“, der die Cloud-Verarbeitung seiner Funktionen blockiert. Apple Intelligence hat keinen zentralen Schalter, sondern verlagert größere Anfragen an Private Cloud Compute, wo laut Apple keine Nutzerdaten gespeichert bleiben. Wählen Sie Galaxy, wenn Sie diesen strikten Gerätemodus oder mehrere Assistenten wollen. Wählen Sie das iPhone, wenn ein Datenschutzkonzept standardmäßig gelten soll. Siri AI ist auf dem iPhone in der EU und in China nicht verfügbar.**',
    quickAnswerTop: {
      de: {
        question: 'Was ist besser: Galaxy AI oder Apple Intelligence?',
        answer: 'Keines ist überall vorn. Galaxy-S26- und Z8-Geräte bieten einen Schalter, der Galaxy AI auf das Gerät beschränkt, dazu Gemini, Bixby und Perplexity als Assistenten. iPhone 15 Pro und neuere Modelle nutzen Apples eigene Modelle mit Private Cloud Compute im Rücken. PromptQuorum hat diese Geräte nicht im direkten Vergleich getestet.',
        bullets: [
          'Galaxy AI: hybrid, mit Geräte-Schalter unter Einstellungen > Galaxy AI',
          'Apple Intelligence: Modelle auf dem Gerät plus Private Cloud Compute, kein zentraler Schalter',
          'Mehrere Galaxy-AI-Werkzeuge brauchen Netzwerk und Samsung-Konto',
          'Siri AI ist eine Beta und auf dem iPhone in der EU und in China nicht verfügbar',
          'Eigene lokale Modelle laufen auf beiden über Drittanbieter-Apps wie PocketPal AI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Galaxy AI vs Apple Intelligence: die Kernunterschiede',
        anchor: '#what-differs',
      },
      {
        label: 'Samsung und Apple: KI-Funktionen auf dem Gerät',
        anchor: '#on-device-comparison',
      },
      {
        label: 'Datenschutz: Knox und Private Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: 'Cloud-KI: Was das Telefon verlässt',
        anchor: '#cloud-architecture',
      },
      {
        label: 'Chips für On-Device-KI',
        anchor: '#performance-chips',
      },
      {
        label: 'Was sollten Sie wählen?',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Literatur',
        anchor: '#related-reading',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Datenschutzkontrolle:** Galaxy AI hat einen Schalter für reine Geräteverarbeitung. Apple Intelligence entscheidet je Anfrage über Private Cloud Compute.',
          '**Verbindung:** Samsung nennt Netzwerk- und Kontopflicht für Werkzeuge wie Photo Assist und Creative Studio.',
          '**Hardware:** Apple Intelligence braucht mindestens ein iPhone 15 Pro. Apples fortschrittlichstes Modell auf dem Gerät verlangt neuere Hardware wie iPhone 17 Pro oder iPhone 18 Pro.',
          '**Region:** Siri AI ist derzeit auf iPhone und iPad in der EU nicht verfügbar und in China ebenfalls nicht.',
          '**Eigene Modelle:** Auf beiden Plattformen laufen kleine lokale LLMs über Drittanbieter-Apps.',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'Galaxy AI vs Apple Intelligence: die Kernunterschiede',
        content: [
          '**Samsung verbindet eigene Funktionen mit Partner-Assistenten.** Das Galaxy S26, vorgestellt am 25. Februar 2026, bringt Now Nudge, Now Brief, Photo Assist und Creative Studio sowie Bixby, Gemini und Perplexity mit. Galaxy Z Fold8 Ultra, Z Fold8 und Z Flip8 folgten am 22. Juli 2026.',
          '**Apple baut den Assistenten in das System ein.** Mit iOS 27 kam Siri AI, eine Beta mit eigener App, Bildschirmkontext und Aktionen in Apps, dazu Writing Tools, Visual Intelligence und neue Fotowerkzeuge. Laut Apple wurde die Modellfamilie in Zusammenarbeit mit Google entwickelt.',
          '**Im Alltag ist der Abstand kleiner, als die Werbung nahelegt.** Beide fassen zusammen, formulieren um, übersetzen und bearbeiten Fotos. Praktisch unterscheiden sie sich darin, wo verarbeitet wird, welche Funktionen Ihr Land bekommt und ob Sie den Assistenten wählen wollen.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Galaxy AI bietet einen Schalter und mehrere Assistenten; Apple Intelligence bietet einen eingebauten Assistenten und ein Datenschutzkonzept.',
          },
          {
            type: 'plain-terms',
            text: 'Beim Galaxy können Sie Galaxy AI auf dem Telefon festhalten. Beim iPhone entscheidet Apple, wann eine Anfrage eigene Server braucht.',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'Samsung und Apple: KI-Funktionen auf dem Gerät',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-de.svg',
        imageCaption: 'Wo fünf KI-Aufgaben auf Galaxy S26 und iPhone 18 Pro laufen, nach den veröffentlichten Angaben von Samsung und Apple.',
        columns: [
          'Funktion',
          'Galaxy S26',
          'iPhone (iOS 27)',
          'Hinweis',
        ],
        rows: [
          {
            Funktion: 'Live-Übersetzung',
            'Galaxy S26': 'Auf dem Gerät',
            'iPhone (iOS 27)': 'Live Translation, auf dem Gerät',
            Hinweis: 'Sprachen unterscheiden sich',
          },
          {
            Funktion: 'Bildgenerierung',
            'Galaxy S26': 'Creative Studio: Netzwerk und Samsung-Konto',
            'iPhone (iOS 27)': 'Image Playground: Private Cloud Compute',
            Hinweis: 'Beide brauchen eine Verbindung',
          },
          {
            Funktion: 'Fotobearbeitung',
            'Galaxy S26': 'Photo Assist: Netzwerk und Samsung-Konto',
            'iPhone (iOS 27)': 'Clean Up, Extend, Spatial Reframing',
            Hinweis: 'Samsung setzt ein sichtbares KI-Wasserzeichen',
          },
          {
            Funktion: 'Kontextvorschläge',
            'Galaxy S26': 'Now Nudge, Now Brief: Konto nötig',
            'iPhone (iOS 27)': 'Siri AI: Bildschirmkontext',
            Hinweis: 'Samsung nennt den Verarbeitungsort nicht',
          },
          {
            Funktion: 'Assistenzaufgaben',
            'Galaxy S26': 'Gemini, Bixby, Perplexity: Netzwerk',
            'iPhone (iOS 27)': 'Siri AI: Gerät oder Private Cloud Compute',
            Hinweis: 'Siri AI ist eine Beta',
          },
          {
            Funktion: 'Schreibhilfe',
            'Galaxy S26': 'Writing Assist; Notiz-Zusammenfassungen via Cloud',
            'iPhone (iOS 27)': 'Writing Tools, app-übergreifend',
            Hinweis: 'Datenhinweis der Funktion prüfen',
          },
          {
            Funktion: 'Anrufschutz',
            'Galaxy S26': 'Scam Detection in ausgewählten Ländern',
            'iPhone (iOS 27)': 'Call Screening',
            Hinweis: 'Laut Google läuft die Erkennung lokal',
          },
          {
            Funktion: 'Nur-Gerät-Schalter',
            'Galaxy S26': 'Ja: Einstellungen > Galaxy AI',
            'iPhone (iOS 27)': 'Kein zentraler Schalter',
            Hinweis: 'Galaxy-Schalter gilt nur für Galaxy AI',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: 'Datenschutz: Knox Vault und Private Cloud Compute',
        content: [
          '**Samsung:** Knox Vault ist ein isolierter Hardwarebereich mit eigenem Prozessor und Speicher, der unter anderem PIN, biometrische Daten und Schlüssel schützt. Er sichert Geheimnisse auf dem Gerät, legt aber nicht fest, wo eine KI-Anfrage verarbeitet wird. Dafür ist der Schalter „Daten nur auf dem Gerät verarbeiten“ zuständig.',
          '**Apple:** Private Cloud Compute übernimmt Anfragen, die für das Telefon zu groß sind. Apple erklärt, dass nach der Antwort keine Nutzerdaten gespeichert bleiben, und sagt zu, Software-Abbilder der Produktivversionen sowie Teile des sicherheitskritischen Quellcodes zur Prüfung zu veröffentlichen. Das sind Angaben von Apple; PromptQuorum hat sie nicht verifiziert.',
          '**Unternehmen und DSGVO:** Keines der Konzepte macht eine Nutzung von selbst rechtskonform. Prüfen Sie die Datenbedingungen jeder Funktion, Ihre Geräterichtlinie und ob Daten Dritter betroffen sind. Dies ist keine Rechtsberatung.',
          '**Backups:** Beide Anbieter haben eine optionale Ende-zu-Ende-Verschlüsselung, Enhanced Data Protection in der Samsung Cloud und Advanced Data Protection in iCloud. Beides müssen Sie einschalten; es gelten Grenzen nach Gerät und Land.',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: 'Cloud-KI: Was das Telefon verlässt',
        content: [
          '**Samsung:** Laut Fußnoten brauchen Photo Assist und Creative Studio Netzwerk und Samsung-Konto. Circle to Search und Gemini verlangen Google-Konto und Verbindung, Perplexity ein eigenes Konto. Samsung zufolge sind die Basisfunktionen von Galaxy AI kostenlos, erweiterte oder fremde Funktionen können kostenpflichtig sein.',
          '**Der Schalter:** „Daten nur auf dem Gerät verarbeiten“ deaktiviert die Cloud-Verarbeitung der Galaxy-AI-Funktionen, sodass manche Werkzeuge ausfallen. Die Datenschutzeinstellungen von Google-Diensten wie Gemini ersetzt er nicht.',
          '**Apple:** Die Modelle auf dem Gerät erledigen, was sie können. Servermodelle in Private Cloud Compute übernehmen Bildgenerierung und komplexere Anfragen; das größte läuft laut Apple auf NVIDIA-GPUs in der Google Cloud mit denselben Schutzzusagen. Siri AI und Image Playground haben Tageslimits.',
          '**Modelle:** Auf dem Gerät laufen AFM 3 Core (rund 3 Milliarden Parameter) und AFM 3 Core Advanced (20 Milliarden, sparse, je Anfrage etwa 1 bis 4 Milliarden aktiv).',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: 'Chips für On-Device-KI',
        content: [
          '**Vergleichen Sie diese Prozentwerte nicht untereinander.** Jeder Hersteller misst gegen den eigenen Vorgänger, daraus folgt nichts über das Tempo der Geräte zueinander. Wir haben kein unabhängiges Ergebnis gefunden, das beim Ausführen lokaler Sprachmodelle einen klaren Sieger zeigt, und PromptQuorum hat diese Telefone nicht getestet.',
          '**Eigene Modelle laufen auf beiden.** Apps wie [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) führen GGUF-Modelle auf iPhone und Android aus, MLC Chat und Private LLM sind weitere Optionen. Ollama hat keine offizielle Telefon-App. Der Arbeitsspeicher begrenzt die Modellgröße: siehe [Mobile lokale LLMs](/de/local-llms/mobile-local-llms).',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-de.svg',
        imageCaption: 'Beim Galaxy speisen Modelle auf dem Gerät Funktionen wie die Übersetzung, beim iPhone speisen Apples Foundation Models Apple Intelligence. Beide können auch in der Cloud rechnen.',
        columns: [
          'Metrik',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            Metrik: 'Telefone',
            'Exynos 2600': 'S26 und S26+ in den meisten Märkten',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra; S26 und S26+ in USA, China, Japan',
            'Apple A20 Pro': 'iPhone 18 Pro, Pro Max, iPhone Duo',
          },
          {
            Metrik: 'Fertigung',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            Metrik: 'KI-Angabe des Herstellers',
            'Exynos 2600': 'Generative KI +113% ggü. Exynos 2500',
            'Snapdragon 8 Elite Gen 5': 'NPU im S26 Ultra +39% ggü. S25 Ultra',
            'Apple A20 Pro': 'Doppelte KI-Leistung des A19 Pro',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: 'Was sollten Sie wählen?',
        content: [
          '**Wählen Sie ein Galaxy S26 oder Z8**, wenn Sie die Cloud-Verarbeitung von Galaxy AI mit einem Schalter sperren, zwischen Assistenten wählen oder mit lokalen Modellen unter Android experimentieren wollen.',
          '**Wählen Sie ein iPhone 15 Pro oder neuer**, wenn Sie Apples Datenschutzkonzept ohne eigene Einstellungen nutzen wollen und ohnehin im Apple-Ökosystem sind. In der EU und in China sollten Sie vorher prüfen, welche Funktionen Sie wirklich erhalten.',
          '**Wechseln Sie die Plattform nicht nur wegen der KI.** Funktionen ändern sich mit jedem Update. Testen Sie die drei, die Sie täglich nutzen würden, auf dem konkreten Modell in Ihrer Region.',
        ],
        items: [
          'Reiner Gerätemodus für Galaxy AI: Galaxy.',
          'Ein eingebautes Datenschutzkonzept: iPhone.',
          'Siri AI in EU oder China: nicht verfügbar, vergleichen Sie den tatsächlichen Umfang.',
          'Experimente mit lokalen LLMs: beides geht; zuerst RAM und App-Unterstützung prüfen.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Galaxy AI besser als Apple Intelligence?',
            a: 'Das hängt von Ihrer Nutzung ab. Galaxy AI bietet einen Geräte-Schalter und mehrere Assistenten, Apple Intelligence einen systemweiten Assistenten und Private Cloud Compute. PromptQuorum hat beide nicht direkt verglichen getestet.',
          },
          {
            q: 'Ist der Unterschied zwischen Galaxy AI und Apple Intelligence im Alltag groß?',
            a: 'Bei Zusammenfassungen, Umformulierungen und Übersetzungen decken beide die Grundlagen ab. Größer sind die Unterschiede bei Verarbeitungsort, Länderverfügbarkeit und Assistent. Probieren Sie Ihre Aufgaben auf beiden aus.',
          },
          {
            q: 'Welches Handy hat den besten KI-Datenschutz auf dem Gerät?',
            a: 'Das Galaxy gibt Ihnen mit „Daten nur auf dem Gerät verarbeiten“ mehr direkte Kontrolle. Apple wendet sein Konzept standardmäßig an und erklärt, dass Private Cloud Compute keine Nutzerdaten behält. Entscheidend ist, ob Sie einen festen Schalter oder ein automatisches Konzept wollen.',
          },
          {
            q: 'Welche KI-Funktionen laufen ohne Internet?',
            a: 'Die Übersetzung läuft laut Samsung und Apple auf beiden Plattformen auf dem Gerät. Samsungs Bildwerkzeuge und Gemini brauchen eine Verbindung. Prüfen Sie wichtige Funktionen im Flugmodus auf Ihrem Gerät.',
          },
          {
            q: 'Sendet Samsung meine Daten an Google?',
            a: 'Google-Funktionen wie Gemini und Circle to Search verlangen Google-Konto und Verbindung, diese Anfragen erreichen also Google. Der Galaxy-AI-Schalter ersetzt Googles Datenschutzeinstellungen nicht. Samsung veröffentlicht nicht für jede Funktion den Verarbeitungsort.',
          },
          {
            q: 'Kann Apple meine Daten in Private Cloud Compute lesen, und lässt sich das prüfen?',
            a: 'Apple erklärt, dass Private Cloud Compute keine Nutzerdaten behält und so ausgelegt ist, dass Apple-Mitarbeiter nicht darauf zugreifen können. Software-Abbilder und Teile des Quellcodes werden für Forscher veröffentlicht. Das erlaubt eine Prüfung des Konzepts, die wir nicht selbst vorgenommen haben.',
          },
          {
            q: 'Kann ich die Cloud-Verarbeitung in Galaxy AI abschalten?',
            a: 'Ja. Öffnen Sie Einstellungen, tippen Sie auf Galaxy AI und aktivieren Sie „Daten nur auf dem Gerät verarbeiten“. Cloud-abhängige Werkzeuge funktionieren dann nicht mehr. In manchen Softwareversionen liegt das Menü an anderer Stelle.',
          },
          {
            q: 'Welche iPhones unterstützen Apple Intelligence?',
            a: 'iPhone 15 Pro und 15 Pro Max, iPhone 16 und neuer, iPhone Air und iPhone Duo. Manche fortschrittlichen Funktionen auf dem Gerät brauchen neuere Modelle wie iPhone 17 Pro oder iPhone 18 Pro.',
          },
          {
            q: 'Gibt es Apple Intelligence in der EU und in China?',
            a: 'Apple Intelligence unterstützt Deutsch, Französisch und weitere europäische Sprachen, aber Siri AI und darauf aufbauende Funktionen sind auf iPhone und iPad in der EU nicht verfügbar. In China fehlen die neuen Funktionen laut Apple, solange regulatorische Anforderungen geklärt werden.',
          },
          {
            q: 'iPhone Duo oder Galaxy Z Flip8 und Z Fold8: Wer hat die besseren KI-Funktionen?',
            a: 'Das iPhone Duo nutzt Apple Intelligence auf dem A20 Pro, die Z8-Foldables Galaxy AI mit One UI 9. Es gelten die Plattformunterschiede oben, die Galaxy-Modelle behalten also den Geräte-Schalter. In der EU erhält das iPhone Duo kein Siri AI.',
          },
          {
            q: 'Hat das Galaxy S26 überall denselben Chip?',
            a: 'Nein. Das S26 Ultra nutzt Snapdragon 8 Elite Gen 5 for Galaxy. S26 und S26+ haben in den meisten Märkten den Exynos 2600, in den USA, China und Japan den Snapdragon.',
          },
          {
            q: 'Kann ich ein eigenes lokales LLM auf iPhone oder Galaxy nutzen?',
            a: 'Ja, mit Drittanbieter-Apps wie PocketPal AI, die GGUF-Modelle auf beiden ausführt. Ollama hat keine offizielle Telefon-App. Beginnen Sie mit einem kleinen Modell und prüfen Sie den Arbeitsspeicher.',
          },
          {
            q: 'Welches Handy ist bei On-Device-KI schneller?',
            a: 'Wir haben keinen unabhängigen Test gefunden, der das entscheidet. Samsung und Apple nennen Zuwächse gegenüber eigenen Vorgängerchips, die nicht untereinander vergleichbar sind.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[Lokale KI auf dem Galaxy S26](/de/local-llms/galaxy-s26-local-ai-on-device-2026) -- was Galaxy AI lokal ausführt',
          '[Mobile lokale LLMs](/de/local-llms/mobile-local-llms) -- Apps und Modellgrößen für Telefone',
          '[Apples On-Device-KI vs. lokale LLMs](/de/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligence und eigene Modelle',
          '[HBM-Speicher und On-Device-KI](/de/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- warum Speicher zählt',
          '[Checkliste Sicherheit und Datenschutz für lokale LLMs](/de/local-llms/local-llm-security-privacy-checklist) -- was Sie vorher prüfen sollten',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Apple: Start von Siri AI, Geräte und Regionen](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple: weitere Sprachen für Siri AI](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research: Foundation Models der dritten Generation](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security: Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple: Live Translation läuft auf dem Gerät](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple: iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple: iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom: Galaxy-S26-Reihe und Fußnoten](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[Samsung Support: Galaxy-AI-Funktionen und Einstellungen](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor: Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile: Chips des Galaxy S26 nach Region](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google: Scam Detection auf dem Galaxy S26](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-04-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/galaxy-vs-iphone-on-device-ai-2026-overview-hero-fr.webp',
    title: 'Galaxy vs iPhone IA sur appareil: Samsung Galaxy AI vs Apple Intelligence (2026)',
    seoTitle: 'Galaxy S26 ou iPhone 18 Pro : IA embarquée comparée (2026)',
    intro: 'Samsung Galaxy AI et Apple Intelligence remplissent les mêmes tâches de façon différente. Samsung mêle traitement sur l\'appareil et cloud, avec un réglage qui coupe le cloud pour Galaxy AI. Apple exécute ses propres modèles sur l\'iPhone et envoie les demandes plus lourdes à Private Cloud Compute. Ce comparatif oppose la gamme Galaxy S26 et les pliants Z8 aux iPhone récents sous iOS 27, en précisant ce qui exige une connexion et ce qui manque dans l\'UE ou en Chine.',
    metaDescription: 'Galaxy AI ou Apple Intelligence : IA sur l\'appareil, confidentialité, ce qui part dans le cloud et quel smartphone convient aux modèles LLM locaux.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '12 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Acheteurs de smartphones évaluant l\'IA sur appareil, utilisateurs soucieux de confidentialité, développeurs envisageant la plateforme pour l\'inférence LLM mobile',
    primaryTerm: 'Galaxy AI vs Apple Intelligence',
    leadAnswerBlock: '**Galaxy AI propose le réglage « Traiter les données uniquement sur l\'appareil », qui bloque le traitement cloud de ses fonctions. Apple Intelligence n\'a pas de réglage unique : les demandes plus lourdes partent vers Private Cloud Compute, qui selon Apple ne conserve aucune donnée utilisateur. Choisissez Galaxy pour ce mode strictement local ou pour avoir le choix entre plusieurs assistants. Choisissez l\'iPhone pour un modèle de confidentialité appliqué par défaut. Siri AI n\'est pas disponible sur iPhone dans l\'UE ni en Chine.**',
    quickAnswerTop: {
      fr: {
        question: 'Que vaut-il mieux : Galaxy AI ou Apple Intelligence ?',
        answer: 'Aucun ne l\'emporte partout. Les Galaxy S26 et Z8 proposent un réglage qui limite Galaxy AI à l\'appareil, avec Gemini, Bixby et Perplexity comme assistants. Les iPhone 15 Pro et plus récents utilisent les modèles d\'Apple, épaulés par Private Cloud Compute. PromptQuorum n\'a pas testé ces téléphones côte à côte.',
        bullets: [
          'Galaxy AI : hybride, avec un réglage local dans Paramètres > Galaxy AI',
          'Apple Intelligence : modèles embarqués et Private Cloud Compute, sans réglage unique',
          'Plusieurs outils Galaxy AI exigent une connexion et un compte Samsung',
          'Siri AI est en bêta et indisponible sur iPhone dans l\'UE et en Chine',
          'Des modèles locaux tournent sur les deux via des applications tierces comme PocketPal AI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Galaxy AI ou Apple Intelligence : les différences',
        anchor: '#what-differs',
      },
      {
        label: 'IA embarquée Samsung et Apple : les fonctions',
        anchor: '#on-device-comparison',
      },
      {
        label: 'Confidentialité : Knox et Private Cloud Compute',
        anchor: '#privacy-architecture',
      },
      {
        label: 'IA dans le cloud : ce qui quitte le téléphone',
        anchor: '#cloud-architecture',
      },
      {
        label: 'Les puces pour l\'IA embarquée',
        anchor: '#performance-chips',
      },
      {
        label: 'Lequel choisir ?',
        anchor: '#which-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Pour aller plus loin',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Contrôle des données :** Galaxy AI a un réglage 100 % appareil. Apple Intelligence décide demande par demande de recourir à Private Cloud Compute.',
          '**Connexion :** Samsung exige réseau et compte pour des outils comme Photo Assist et Creative Studio.',
          '**Matériel :** Apple Intelligence exige au moins un iPhone 15 Pro. Le modèle embarqué le plus avancé d\'Apple demande un matériel récent comme l\'iPhone 17 Pro ou 18 Pro.',
          '**Région :** Siri AI est actuellement indisponible sur iPhone et iPad dans l\'UE, et en Chine.',
          '**Modèles personnels :** les deux plateformes peuvent exécuter de petits LLM locaux via des applications tierces.',
        ],
      },
      'what-differs': {
        id: 'what-differs',
        title: 'Galaxy AI ou Apple Intelligence : les différences',
        content: [
          '**Samsung associe ses fonctions à des assistants partenaires.** Le Galaxy S26, présenté le 25 février 2026, réunit Now Nudge, Now Brief, Photo Assist et Creative Studio, ainsi que Bixby, Gemini et Perplexity. Les Galaxy Z Fold8 Ultra, Z Fold8 et Z Flip8 ont suivi le 22 juillet 2026.',
          '**Apple intègre l\'assistant au système.** iOS 27 a apporté Siri AI, une bêta avec sa propre application, la compréhension de l\'écran et des actions dans les applications, ainsi que Writing Tools, Visual Intelligence et de nouveaux outils photo. Apple indique avoir conçu ses modèles en collaboration avec Google.',
          '**Au quotidien, l\'écart est plus faible que ne le suggère la publicité.** Les deux résument, reformulent, traduisent et retouchent des photos. La différence tient au lieu de traitement, aux fonctions proposées dans votre pays et au choix de l\'assistant.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Galaxy AI offre un réglage et plusieurs assistants ; Apple Intelligence offre un assistant intégré et un seul modèle de confidentialité.',
          },
          {
            type: 'plain-terms',
            text: 'Sur un Galaxy, vous pouvez obliger Galaxy AI à rester sur le téléphone. Sur un iPhone, Apple décide quand une demande a besoin de ses serveurs.',
          },
        ],
      },
      'on-device-comparison': {
        id: 'on-device-comparison',
        title: 'IA embarquée Samsung et Apple : les fonctions',
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-feature-comparison-fr.svg',
        imageCaption: 'Où s\'exécutent cinq tâches d\'IA sur un Galaxy S26 et un iPhone 18 Pro, d\'après les informations publiées par Samsung et Apple.',
        columns: [
          'Fonction',
          'Galaxy S26',
          'iPhone (iOS 27)',
          'Remarque',
        ],
        rows: [
          {
            Fonction: 'Traduction en direct',
            'Galaxy S26': 'Sur l\'appareil',
            'iPhone (iOS 27)': 'Live Translation, sur l\'appareil',
            Remarque: 'Les langues diffèrent',
          },
          {
            Fonction: 'Génération d\'images',
            'Galaxy S26': 'Creative Studio : réseau et compte Samsung',
            'iPhone (iOS 27)': 'Image Playground : Private Cloud Compute',
            Remarque: 'Connexion requise des deux côtés',
          },
          {
            Fonction: 'Retouche photo',
            'Galaxy S26': 'Photo Assist : réseau et compte Samsung',
            'iPhone (iOS 27)': 'Clean Up, Extend, Spatial Reframing',
            Remarque: 'Samsung ajoute un filigrane IA visible',
          },
          {
            Fonction: 'Suggestions contextuelles',
            'Galaxy S26': 'Now Nudge, Now Brief : compte requis',
            'iPhone (iOS 27)': 'Siri AI : compréhension de l\'écran',
            Remarque: 'Lieu de traitement non précisé par Samsung',
          },
          {
            Fonction: 'Tâches d\'assistant',
            'Galaxy S26': 'Gemini, Bixby, Perplexity : réseau',
            'iPhone (iOS 27)': 'Siri AI : appareil ou Private Cloud Compute',
            Remarque: 'Siri AI est en bêta',
          },
          {
            Fonction: 'Aide à la rédaction',
            'Galaxy S26': 'Writing Assist ; résumés de notes via le cloud',
            'iPhone (iOS 27)': 'Writing Tools, dans les applications',
            Remarque: 'Vérifiez la notice de la fonction',
          },
          {
            Fonction: 'Protection des appels',
            'Galaxy S26': 'Scam Detection dans certains pays',
            'iPhone (iOS 27)': 'Call Screening',
            Remarque: 'Selon Google, la détection est locale',
          },
          {
            Fonction: 'Réglage 100 % local',
            'Galaxy S26': 'Oui : Paramètres > Galaxy AI',
            'iPhone (iOS 27)': 'Pas de réglage unique',
            Remarque: 'Le réglage ne couvre que Galaxy AI',
          },
        ],
      },
      'privacy-architecture': {
        id: 'privacy-architecture',
        title: 'Confidentialité : Knox Vault et Private Cloud Compute',
        content: [
          '**Samsung :** Knox Vault est une zone matérielle isolée, avec son propre processeur et sa mémoire, qui protège notamment le code PIN, les données biométriques et les clés. Elle protège des secrets sur le téléphone, sans décider où une demande d\'IA est traitée. C\'est le rôle du réglage « Traiter les données uniquement sur l\'appareil ».',
          '**Apple :** Private Cloud Compute prend en charge les demandes trop lourdes pour le téléphone. Apple affirme ne conserver aucune donnée utilisateur après la réponse et s\'engage à publier les images logicielles de production ainsi qu\'une partie du code source sensible, pour examen par des chercheurs. Ce sont les affirmations d\'Apple ; PromptQuorum ne les a pas vérifiées.',
          '**Entreprises et RGPD :** aucune de ces conceptions ne rend à elle seule un usage conforme. Vérifiez les conditions de chaque fonction, votre politique d\'appareils et la présence de données de tiers. Ceci n\'est pas un conseil juridique ; la CNIL publie des recommandations sur l\'IA.',
          '**Sauvegardes :** les deux fabricants proposent un chiffrement de bout en bout facultatif, Enhanced Data Protection sur Samsung Cloud et Advanced Data Protection sur iCloud. Il faut l\'activer, avec des limites selon l\'appareil et le pays.',
        ],
      },
      'cloud-architecture': {
        id: 'cloud-architecture',
        title: 'IA dans le cloud : ce qui quitte le téléphone',
        content: [
          '**Samsung :** ses notes précisent que Photo Assist et Creative Studio exigent une connexion et un compte Samsung. Circle to Search et Gemini demandent un compte Google et le réseau, Perplexity son propre compte. Samsung indique que les fonctions de base de Galaxy AI sont gratuites, les fonctions avancées ou tierces pouvant être payantes.',
          '**Le réglage :** « Traiter les données uniquement sur l\'appareil » désactive le traitement cloud des fonctions Galaxy AI, et certains outils cessent alors de fonctionner. Il ne remplace pas les paramètres de confidentialité des services Google comme Gemini.',
          '**Apple :** les modèles embarqués traitent ce qu\'ils peuvent. Les modèles serveur de Private Cloud Compute prennent la génération d\'images et les demandes complexes ; le plus grand tourne, selon Apple, sur des GPU NVIDIA dans Google Cloud avec les mêmes garanties annoncées. Siri AI et Image Playground ont des limites quotidiennes.',
          '**Modèles :** sur l\'appareil, AFM 3 Core (environ 3 milliards de paramètres) et AFM 3 Core Advanced (20 milliards, parcimonieux, environ 1 à 4 milliards actifs par demande).',
        ],
      },
      'performance-chips': {
        id: 'performance-chips',
        title: 'Les puces pour l\'IA embarquée',
        content: [
          '**Ne comparez pas ces pourcentages entre eux.** Chaque fabricant se mesure à sa puce précédente, cela ne dit rien de la vitesse d\'un téléphone face à l\'autre. Nous n\'avons trouvé aucun résultat indépendant désignant un vainqueur net pour les modèles de langage locaux, et PromptQuorum n\'a pas testé ces téléphones.',
          '**Vos propres modèles fonctionnent sur les deux.** Des applications comme [PocketPal AI](https://github.com/a-ghorbani/pocketpal-ai) exécutent des modèles GGUF sur iPhone et Android, MLC Chat et Private LLM sont d\'autres options. Ollama n\'a pas d\'application officielle pour téléphone. La mémoire limite la taille du modèle : voir [LLM locaux sur mobile](/fr/local-llms/mobile-local-llms).',
        ],
        image: '/images/galaxy-vs-iphone-on-device-ai-2026-onchip-architecture-fr.svg',
        imageCaption: 'Sur Galaxy, des modèles embarqués alimentent des fonctions comme la traduction ; sur iPhone, les modèles d\'Apple alimentent Apple Intelligence. Les deux peuvent aussi recourir au cloud.',
        columns: [
          'Critère',
          'Exynos 2600',
          'Snapdragon 8 Elite Gen 5',
          'Apple A20 Pro',
        ],
        rows: [
          {
            'Critère': 'Téléphones',
            'Exynos 2600': 'S26 et S26+ sur la plupart des marchés',
            'Snapdragon 8 Elite Gen 5': 'S26 Ultra ; S26 et S26+ aux USA, Chine, Japon',
            'Apple A20 Pro': 'iPhone 18 Pro, Pro Max, iPhone Duo',
          },
          {
            'Critère': 'Gravure',
            'Exynos 2600': '2nm GAA',
            'Snapdragon 8 Elite Gen 5': '3nm',
            'Apple A20 Pro': '2nm',
          },
          {
            'Critère': 'Annonce IA du fabricant',
            'Exynos 2600': 'IA générative +113% vs Exynos 2500',
            'Snapdragon 8 Elite Gen 5': 'NPU du S26 Ultra +39% vs S25 Ultra',
            'Apple A20 Pro': 'Deux fois le traitement IA de l\'A19 Pro',
          },
        ],
      },
      'which-to-choose': {
        id: 'which-to-choose',
        title: 'Lequel choisir ?',
        content: [
          '**Choisissez un Galaxy S26 ou Z8** pour bloquer le cloud de Galaxy AI avec un seul réglage, choisir entre plusieurs assistants ou expérimenter des modèles locaux sous Android.',
          '**Choisissez un iPhone 15 Pro ou plus récent** si vous voulez la conception d\'Apple sans réglages à gérer et utilisez déjà son écosystème. Dans l\'UE et en Chine, vérifiez d\'abord les fonctions réellement disponibles.',
          '**Ne changez pas de plateforme pour la seule IA.** Les fonctions évoluent à chaque mise à jour. Essayez les trois que vous utiliseriez chaque jour, sur le modèle exact et dans votre pays.',
        ],
        items: [
          'Mode 100 % local pour Galaxy AI : Galaxy.',
          'Un modèle de confidentialité intégré : iPhone.',
          'Siri AI dans l\'UE ou en Chine : indisponible, comparez ce que vous obtenez vraiment.',
          'LLM locaux : les deux conviennent ; vérifiez d\'abord la RAM et les applications.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Galaxy AI est-elle meilleure qu\'Apple Intelligence ?',
            a: 'Tout dépend de votre usage. Galaxy AI offre un réglage local et plusieurs assistants, Apple Intelligence un assistant intégré au système et Private Cloud Compute. PromptQuorum ne les a pas testés côte à côte.',
          },
          {
            q: 'La différence est-elle grande au quotidien ?',
            a: 'Pour résumer, reformuler et traduire, les deux couvrent l\'essentiel. Les écarts les plus nets concernent le lieu de traitement, la disponibilité par pays et l\'assistant. Essayez vos propres tâches sur les deux.',
          },
          {
            q: 'Quel smartphone protège le mieux les données avec l\'IA embarquée ?',
            a: 'Galaxy vous laisse un contrôle plus direct grâce au réglage local. Apple applique sa conception par défaut et affirme que Private Cloud Compute ne conserve aucune donnée utilisateur. La réponse dépend de votre préférence : un interrupteur ferme ou un système automatique.',
          },
          {
            q: 'Quelles fonctions d\'IA marchent sans Internet ?',
            a: 'Selon Samsung et Apple, la traduction s\'exécute sur l\'appareil des deux côtés. Les outils d\'image de Samsung et Gemini ont besoin d\'une connexion. Testez en mode avion les fonctions qui comptent pour vous.',
          },
          {
            q: 'Samsung envoie-t-il mes données à Google ?',
            a: 'Les fonctions de Google comme Gemini et Circle to Search demandent un compte Google et une connexion, ces demandes parviennent donc à Google. Le réglage Galaxy AI ne remplace pas les paramètres de Google. Samsung ne publie pas le lieu de traitement de chaque fonction.',
          },
          {
            q: 'Apple peut-il lire mes données dans Private Cloud Compute, et est-ce vérifiable ?',
            a: 'Apple affirme que Private Cloud Compute ne conserve aucune donnée et est conçu pour que ses employés ne puissent pas y accéder. Les images logicielles et une partie du code sont publiées pour les chercheurs. Cela permet d\'examiner la conception, ce que nous n\'avons pas fait nous-mêmes.',
          },
          {
            q: 'Puis-je désactiver le cloud dans Galaxy AI ?',
            a: 'Oui. Ouvrez les Paramètres, touchez Galaxy AI et activez « Traiter les données uniquement sur l\'appareil ». Les outils qui dépendent du cloud cessent de fonctionner. Selon la version logicielle, le menu peut être ailleurs.',
          },
          {
            q: 'Quels iPhone prennent en charge Apple Intelligence ?',
            a: 'Les iPhone 15 Pro et 15 Pro Max, les iPhone 16 et suivants, l\'iPhone Air et l\'iPhone Duo. Certaines fonctions embarquées avancées exigent un modèle plus récent comme l\'iPhone 17 Pro ou 18 Pro.',
          },
          {
            q: 'Apple Intelligence est-elle disponible en France et en Chine ?',
            a: 'Apple Intelligence prend en charge le français, mais Siri AI et les fonctions qui en dépendent sont indisponibles sur iPhone et iPad dans l\'UE, donc en France. En Chine, Apple indique que les nouveautés ne sont pas proposées tant que les exigences réglementaires sont à l\'étude.',
          },
          {
            q: 'iPhone Duo ou Galaxy Z Flip8 et Z Fold8 : quelle IA est la meilleure ?',
            a: 'L\'iPhone Duo utilise Apple Intelligence sur la puce A20 Pro, les pliants Z8 Galaxy AI avec One UI 9. Les différences de plateforme s\'appliquent, les Galaxy gardent donc leur réglage local. Dans l\'UE, l\'iPhone Duo n\'a pas Siri AI.',
          },
          {
            q: 'La puce du Galaxy S26 est-elle la même partout ?',
            a: 'Non. Le S26 Ultra utilise le Snapdragon 8 Elite Gen 5 for Galaxy. Les S26 et S26+ ont l\'Exynos 2600 sur la plupart des marchés et le Snapdragon aux États-Unis, en Chine et au Japon.',
          },
          {
            q: 'Puis-je faire tourner mon propre LLM local sur iPhone ou Galaxy ?',
            a: 'Oui, avec des applications tierces comme PocketPal AI, qui exécute des modèles GGUF sur les deux. Ollama n\'a pas d\'application mobile officielle. Commencez par un petit modèle et vérifiez la mémoire disponible.',
          },
          {
            q: 'Quel téléphone est le plus rapide pour l\'IA embarquée ?',
            a: 'Nous n\'avons trouvé aucun test indépendant qui tranche. Samsung et Apple annoncent des gains par rapport à leurs propres puces précédentes, non comparables entre eux.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[L\'IA locale sur le Galaxy S26](/fr/local-llms/galaxy-s26-local-ai-on-device-2026) -- ce que Galaxy AI exécute en local',
          '[LLM locaux sur mobile](/fr/local-llms/mobile-local-llms) -- applications et tailles de modèles',
          '[IA embarquée d\'Apple ou LLM locaux](/fr/local-llms/apple-on-device-ai-vs-local-llms) -- Apple Intelligence et vos modèles',
          '[Mémoire HBM et IA embarquée](/fr/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026) -- pourquoi la mémoire compte',
          '[Checklist sécurité et confidentialité des LLM locaux](/fr/local-llms/local-llm-security-privacy-checklist) -- à vérifier avant de faire confiance',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Apple : lancement de Siri AI, appareils et régions](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)',
          '[Apple : nouvelles langues pour Siri AI](https://www.apple.com/newsroom/2026/10/siri-ai-is-available-in-more-languages-starting-today/)',
          '[Apple Machine Learning Research : modèles de fondation de troisième génération](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Apple Security : Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/)',
          '[Apple : Live Translation sur l\'appareil](https://www.apple.com/newsroom/2025/06/apple-intelligence-gets-even-more-powerful-with-new-capabilities-across-apple-devices/)',
          '[Apple : iPhone 18 Pro](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/)',
          '[Apple : iPhone Duo](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)',
          '[Samsung Newsroom : gamme Galaxy S26 et notes](https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet)',
          '[Samsung Newsroom US: Galaxy S26 Ultra, NPU +39%](https://news.samsung.com/us/samsung-unveils-galaxy-s26-series-most-intuitive-galaxy-ai-phone-yet/)',
          '[Assistance Samsung : fonctions et réglages Galaxy AI](https://www.samsung.com/us/support/answer/ANS10000753/)',
          '[Samsung Semiconductor : Exynos 2600](https://semiconductor.samsung.com/processor/mobile-processor/exynos-2600/)',
          '[SamMobile : puces du Galaxy S26 par région](https://www.sammobile.com/news/galaxy-s26-plus-ultra-snapdragon-exynos-region-split-explained/)',
          '[9to5Google : Scam Detection sur Galaxy S26](https://9to5google.com/2026/02/25/google-messages-scam-detection-gemini/)',
        ],
      },
    },
  },
}
